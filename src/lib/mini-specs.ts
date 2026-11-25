/** Calculators of the site (RECETTE §9.3), one entry per subject. MiniSim renders them all: the full calculator at the
 *  top of each page and the mini-simulators inside the text. State field: 1-based index in STATES (engine). */
import type { MiniSpec, MiniInput } from './mini-types';
import { STATES, byIdx, signOf, signLabel, cap, peopleNeeded, notaryRequired, stillValid, addDays, addMonths, latestFutureYear, IRS_FUTURE_YEARS, lpsTimeline, emergencyEnd, UPC_MINOR_MONTHS, diyCost, guardCost, RETRIEVED, PAGE_OF, type Doc, type Event, type Says } from './engine/poa';
import { usd, num, day } from './fmt';

const stateOpts = STATES.map((s, i) => ({ value: String(i + 1), label: s.name }));
const stateIn = (def = 5, label = 'State where the paper is signed'): MiniInput => ({ id: 'st', label, def, options: def ? stateOpts : [{ value: '0', label: 'Choose your state' }, ...stateOpts] });
// No state chosen yet: a general answer instead of another state's rule (naive testers, 2026-11-25).
const pickFirst = (health: boolean) => health
  ? { head: ['Most states want two witnesses, but each state differs', 'Pick your state above'] as [string, string], rows: [['Why it matters', 'Each state sets its own rule for health care directives: witnesses, a notary, or either'], ['Safe default', 'Two adult witnesses who are not the agent or a relative; many states accept a notary instead']] as Array<[string, string]> }
  : { head: ['Most states want a notary, but each state differs', 'Pick your state above'] as [string, string], rows: [['Why it matters', 'Each state sets its own rule for powers of attorney: a notary, witnesses, or both'], ['Safe default', 'Banks almost always expect a notary stamp, so plan for one'], ['Who can be a witness', 'Adults who are not the agent and gain nothing from the paper']] as Array<[string, string]> };
const DOCS: Array<{ value: string; label: string; short: string; d: Doc }> = [
  { value: '1', label: 'Financial power of attorney', short: 'financial power of attorney', d: 'poa' },
  { value: '2', label: 'Health care directive (medical)', short: 'health care directive', d: 'hc' },
];
const docIn: MiniInput = { id: 'doc', label: 'Document', def: 1, options: DOCS.map(({ value, label }) => ({ value, label })) };
const docOf = (v: number): Doc => (v === 2 ? 'hc' : 'poa');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** A date as three fields (month, day, year): MiniSim only holds numbers. */
const dateIns = (label: string, m = 12, d = 1, y = 2026): MiniInput[] => [
  { id: 'm', label: `${label}: month`, def: m, options: MONTHS.map((x, i) => ({ value: String(i + 1), label: x })) },
  { id: 'd', label: `${label}: day`, def: d, max: 31 },
  { id: 'y', label: `${label}: year`, def: y, options: [2026, 2027, 2028].map((x) => ({ value: String(x), label: String(x) })) },
];
const isoOf = (v: Record<string, number>) => {
  const y = v.y || 2026; const m = Math.min(Math.max(Math.round(v.m) || 1, 1), 12);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const d = Math.min(Math.max(Math.round(v.d) || 1, 1), last);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
};
const readNote = (cite: string) => `Rule read on ${day(RETRIEVED)} in ${cite.replace(/\.$/, '')}. Not legal advice: the clerk, the bank or a lawyer in your state may ask for more.`;

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  sign: () => ({
    title: 'Who must be there when you sign?', cta: 'Every state’s signing rules',
    inputs: [stateIn(0), docIn],
    exemple: (v) => !v.st ? 'No state chosen yet' : v.lk ? `Rules for ${byIdx(v.st).name}, ${DOCS[(v.doc || 1) - 1].short}` : `Example: ${byIdx(v.st).name}, ${DOCS[(v.doc || 1) - 1].short}. Not your state? Pick yours above`,
    run: (v, touched) => {
      if (!v.st) return pickFirst(v.doc === 2);
      const s = byIdx(v.st); const d = docOf(v.doc); const g = signOf(s, d);
      const law = d === 'poa' ? s.poa : s.hc;
      const rows: Array<[string, string]> = [
        ['Notary', g.n ? (g.or && g.w > 0 ? 'Optional if the witnesses sign' : 'Required') : 'Not required by the statute'],
        ['Witnesses', g.w === 0 ? 'None required' : g.or && g.n ? `${num(g.w)} (or a notary instead)` : num(g.w)],
        ['People needed besides the signer', g.or && g.n && g.w > 0 ? `1 notary, or ${num(g.w)} witnesses` : g.n && g.w > 0 ? `${num(peopleNeeded(g))} (1 notary + ${num(g.w)} witness${g.w > 1 ? 'es' : ''})` : num(peopleNeeded(g))],
      ];
      if (d === 'poa') rows.push(['Official form', s.poa.form ? 'Yes: a free fill-in form printed in the state’s law' : 'None in the law: a lawyer or a legal aid office writes one'], ['Who can be a witness', 'Adults who are not the agent and gain nothing from the paper; ask the notary'], ['Still works if the signer can no longer decide?', s.poa.durable ? 'Yes, unless the document says otherwise' : 'Only if the paper says so: look for “not affected by later incapacity”']);
      else rows.push(['Name in this state', cap(s.hc.doc)], ['Who cannot witness', s.hc.limits.replace(/ombudsman/, 'ombudsman (the state’s nursing-home advocate)')]);
      return {
        head: [`${touched?.st || v.lk ? '' : 'Example state. '}${d === 'poa' ? 'Financial power of attorney' : 'Health care directive'} in ${s.name}: sign in front of`, cap(signLabel(g))],
        go: v.lk ? undefined : PAGE_OF[s.code] ? [`Next steps in ${s.name} →`, `/en/${PAGE_OF[s.code]}/`] : ['Next steps: get the form and book the signing →', '/en/how-to-get-power-of-attorney/'],
        alert: d === 'poa' && !notaryRequired(g) ? 'Banks and county recorders often refuse a power of attorney without a notary seal: get one anyway if real estate or bank accounts are involved.' : undefined,
        rows,
        note: readNote(law.cite),
      };
    },
  }),
  valid: () => ({
    title: 'Already signed one? Check whether it still works', cta: 'What makes a power of attorney durable',
    inputs: [stateIn(0, 'State whose law governs the document'),
      { id: 'says', label: 'What the paper says', def: 3, options: [{ value: '1', label: 'Keeps working if I can’t decide' }, { value: '2', label: 'Ends if I can’t decide' }, { value: '3', label: 'Says nothing / not sure' }] },
      { id: 'ev', label: 'What happened since?', def: 1, options: [{ value: '1', label: 'Nothing yet' }, { value: '2', label: 'Signer can no longer decide' }, { value: '3', label: 'The signer cancelled it' }, { value: '4', label: 'The signer died' }, { value: '5', label: 'Signer and spouse-agent divorced' }] }],
    exemple: (v) => `${v.lk ? 'Rules for' : 'Example:'} ${v.st ? byIdx(v.st).name : 'no state chosen yet'}, a paper that ${['', 'says it keeps working', 'says it ends', 'you are not sure about'][v.says || 3]}, ${['', 'nothing has happened yet', 'after the signer can no longer decide', 'after the signer cancelled it', 'after the signer died', 'after a divorce from the spouse-agent'][v.ev || 1]}`,
    run: (v) => {
      const s = byIdx(v.st);
      const says: Says = v.says === 1 ? 'yes' : v.says === 2 ? 'no' : 'silent';
      const ev: Event = (['none', 'incapacity', 'revoked', 'death', 'divorce'] as Event[])[(v.ev || 1) - 1];
      if (!v.st) return { head: ['Can the agent still act?', 'Choose the state above'], rows: [['Why', 'Whether a paper keeps working after the signer can no longer decide depends on the state’s law and on the paper’s wording'], ['Check the paper for', 'Words such as “not affected by later incapacity” or “durable”']] };
      const r = stillValid(s, says, ev);
      return {
        head: ['Can the agent still act?', r.valid ? (ev === 'none' ? (s.poa.durable || says === 'yes' ? 'Yes, valid today' : 'Valid today; check it says “durable”') : 'Yes') : says === 'silent' && ev === 'incapacity' ? 'Probably not' : 'No'],
        alert: r.valid ? undefined : ev === 'incapacity' ? 'Without a working power of attorney, the family has to ask a court for a guardian or conservator.' : undefined,
        go: !r.valid && ev === 'incapacity' ? ['How guardianship works →', '/en/guardianship/'] : undefined,
        rows: [['Why', r.why], ...(says === 'silent' ? [['Check the paper for', 'Words such as “not affected by later incapacity” or “durable”'] as [string, string]] : []), ['Keeps working by default here?', s.poa.durable ? 'Yes' : 'No: the paper must say so'], ['Uniform Power of Attorney Act state?', s.poa.upoaa ? `Yes (${s.poa.upoaa})` : 'No']],
        note: readNote(s.poa.cite),
      };
    },
  }),
  route: () => ({
    title: 'Power of attorney or guardianship: which one fits?', cta: 'Guardianship and power of attorney compared',
    inputs: [stateIn(0, 'State where the person lives'),
      { id: 'cap', label: 'Can the person understand and sign a document today?', def: 2, options: [{ value: '1', label: 'Yes, clearly' }, { value: '2', label: 'Not sure, good and bad days' }, { value: '3', label: 'No' }] },
      { id: 'has', label: 'Papers already signed', def: 1, options: [{ value: '1', label: 'None' }, { value: '2', label: 'A financial power of attorney only' }, { value: '3', label: 'A health care directive only' }, { value: '4', label: 'Both' }] },
      { id: 'need', label: 'Decisions needed', def: 3, options: [{ value: '1', label: 'Money and property' }, { value: '2', label: 'Health care and where to live' }, { value: '3', label: 'Both money and health' }] }],
    exemple: (v) => `${v.lk ? 'Rules for ' + byIdx(v.st).name + ', a' : 'Example: a'} loved one with ${['', 'clear capacity', 'good and bad days', 'no capacity left'][v.cap || 2]} and ${['', 'no papers signed', 'only a financial power of attorney', 'only a health care directive', 'both papers signed'][v.has || 1]}`,
    run: (v, touched) => {
      const ex = !touched || !Object.keys(touched).length;
      if (!v.st && v.cap === 3) return { head: [ex ? 'Example answer: what to do' : 'What to do', 'Ask a court to appoint someone'], alert: 'Nobody can sign a power of attorney for someone who has lost capacity: a court must appoint a decision-maker. Choose the state above for its name and law.', go: ['How guardianship works →', '/en/guardianship/'], rows: [] };
      const s = byIdx(v.st || 1); const pick = !v.st;
      const money = v.need !== 2, health = v.need !== 1;
      const hasMoney = v.has === 2 || v.has === 4, hasHealth = v.has === 3 || v.has === 4;
      const gap = (money && !hasMoney) || (health && !hasHealth);
      if (!gap) return { head: [ex ? 'Example answer: another paper needed?' : 'Another paper needed?', 'No: your papers already cover this'], rows: [...(v.cap === 2 ? [['Good and bad days?', 'Ask the doctor to note capacity before anything new is signed'] as [string, string]] : []), ...(v.need === 2 ? [['Money decisions', 'Not covered by a health paper: a financial power of attorney handles them'] as [string, string]] : []), ['Next step', v.need === 2 ? 'Give the doctor and the hospital a copy of the health care paper, and keep the original at hand.' : v.cap === 2 ? 'Keep the signed papers at hand and ask the doctor to note capacity in the file; give the bank or the hospital a copy of the paper that covers what they decide.' : 'Give the bank a copy of the financial power and the doctor a copy of the health care directive; ask what certification they need.'], ['Court needed?', 'No, while the documents cover what is needed']], note: pick ? undefined : readNote(health ? s.hc.cite : s.poa.cite) };
      const missing = [money && !hasMoney ? 'a financial power of attorney' : '', health && !hasHealth ? (pick ? 'a health care power of attorney' : `${/^[aeiou]/i.test(s.hc.doc) ? 'an' : 'a'} ${s.hc.doc}`) : ''].filter(Boolean).join(' and ');
      if (v.cap === 1) return { head: [ex ? 'Example answer: what to do' : 'What to do', 'Sign a power of attorney now'], rows: pick ? [['Missing', cap(missing)], ['Signing rule', 'Choose the state above to see who must be there'], ['Court needed?', 'No']] : [['Missing', cap(missing)], ['Signing rule (financial power of attorney)', cap(signLabel(s.poa.sign))], ['Signing rule (health care)', cap(signLabel(s.hc.sign))], ['Court needed?', 'No']], note: pick ? undefined : readNote(s.poa.cite) };
      if (v.cap === 2) return { head: [ex ? 'Example answer: what to do' : 'What to do', 'Ask a doctor first'], alert: 'A document signed without capacity can be set aside: ask the doctor to note capacity on the day of signing, or a lawyer to supervise.', rows: [['Missing', cap(missing)], ['If the doctor says yes', pick ? 'Sign now, in front of the people your state requires (choose it above)' : `Sign now, in front of ${signLabel(s.poa.sign)}`], ['If not', pick ? 'Ask the court to appoint someone (guardianship)' : `Ask the court to appoint someone (${s.g.term})`]], note: pick ? undefined : readNote(s.g.cite) };
      return { head: [ex ? 'Example answer: what to do' : 'What to do', `Ask a court for ${s.g.term}`], alert: 'Nobody can sign a power of attorney for someone who has lost capacity: a court must appoint a decision-maker.', go: ['How guardianship works →', '/en/guardianship/'], rows: [['Missing', cap(missing)], ['Court', `Probate or family court of the county where the person lives (${s.name})`], ['Law', s.g.cite]], note: readNote(s.g.cite) };
    },
  }),
  minor: () => ({
    title: 'When does a power of attorney for a child end?', cta: 'Power of attorney for a minor, explained',
    inputs: [...dateIns('Start', 12, 1), { id: 'months', label: 'Term in months', def: UPC_MINOR_MONTHS, max: 24, help: 'Six months under the Uniform Probate Code; check your state' }],
    exemple: (v) => `Example: a ${num(v.months)}-month delegation starting ${day(isoOf(v))}`,
    run: (v) => {
      const start = isoOf(v); const end = addMonths(start, v.months || 0);
      return {
        head: ['The delegation ends on', day(end)],
        alert: v.months > UPC_MINOR_MONTHS ? `Longer than the ${num(UPC_MINOR_MONTHS)} months of the Uniform Probate Code: many states cap it at that, so check your state’s law or plan a renewal.` : undefined,
        rows: [['Starts', day(start)], ['Term', `${num(v.months)} months`], ['Renewal reminder', day(addDays(end, -30))]],
        note: 'A parent can revoke the delegation at any time; it never transfers custody or ends the parent’s rights.',
      };
    },
  }),
  irs: () => ({
    title: 'Which tax years can Form 2848 cover?', cta: 'IRS Form 2848, line by line',
    inputs: [{ id: 'recv', label: 'Year the IRS receives the form', def: 2026, options: [2026, 2027].map((x) => ({ value: String(x), label: String(x) })) },
      { id: 'from', label: 'Earliest tax year you need', def: 2022, options: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((x) => ({ value: String(x), label: String(x) })) }],
    exemple: (v) => `Example for a form received in ${v.recv} covering ${v.from} onward`,
    run: (v) => {
      const last = latestFutureYear(v.recv);
      return {
        head: ['Last calendar year you can list', String(last)],
        rows: [['Years to write on line 3', `${v.from} through ${last}`], ['Number of years', num(last - v.from + 1)], ['Future limit', `${num(IRS_FUTURE_YEARS)} years after the IRS receives the form`]],
        note: 'Past years have no limit on Form 2848; list each year or a range, never “all years”. Source: Instructions for Form 2848, line 3.',
      };
    },
  }),
  lps: () => ({
    title: 'California LPS holds: when does each step end?', cta: 'LPS conservatorship, step by step',
    inputs: dateIns('5150 hold began', 12, 1),
    exemple: (v) => `Example: a 5150 hold that began on ${day(isoOf(v))}, each step used to its maximum`,
    run: (v) => {
      const t = lpsTimeline(isoOf(v));
      return {
        head: ['A one-year LPS conservatorship would end on', day(t[t.length - 1].ends)],
        rows: t.map((x) => [`${x.label} (${x.cite})`, day(x.ends)] as [string, string]),
        note: 'Each step is a maximum: most people are released earlier. The temporary conservatorship can be extended while the trial is pending.',
      };
    },
  }),
  emerg: () => ({
    title: 'When does a temporary guardianship end?', cta: 'Temporary guardianship by state',
    inputs: [stateIn(5, 'State of the court'), ...dateIns('Order signed', 12, 1)],
    exemple: (v) => `Example: an emergency order signed in ${byIdx(v.st).name} on ${day(isoOf(v))}`,
    run: (v) => {
      const s = byIdx(v.st); const end = emergencyEnd(s, isoOf(v));
      return {
        head: [`Emergency ${s.g.term.split(' and ')[0]} in ${s.name} ends at the latest`, end ? day(end) : 'Date set by the judge'],
        rows: [['Maximum length', s.g.emDays !== null ? `${num(s.g.emDays)} days` : 'No fixed maximum found in the statute'], ['Law', s.g.emCite ?? s.g.cite], ['Ask for a hearing by', end ? day(addDays(end, -14)) : 'As soon as possible']],
        note: readNote(s.g.emCite ?? s.g.cite),
      };
    },
  }),
  diy: () => ({
    title: 'What signing your documents will cost', cta: 'How to get a power of attorney',
    inputs: [stateIn(),
      { id: 'docs', label: 'Documents to notarize', def: 2, max: 10, help: 'Financial POA and health care directive = 2' },
      { id: 'fee', label: 'Notary fee per signature', def: 10, unit: '$', max: 500, help: 'Ask the notary; many banks do it free for customers' },
      { id: 'wfee', label: 'Paid witnesses, each', def: 0, unit: '$', max: 500, avance: true },
      { id: 'rec', label: 'County recording fee', def: 0, unit: '$', max: 1000, avance: true, help: 'Only if the POA will be used for real estate' },
      { id: 'copies', label: 'Certified copies', def: 0, unit: '$', max: 500, avance: true }],
    exemple: (v) => `Example: ${num(v.docs)} documents at ${usd(v.fee)} a notarized signature in ${byIdx(v.st).name}`,
    run: (v) => {
      const s = byIdx(v.st);
      const w = Math.max(s.poa.sign.or ? 0 : s.poa.sign.w, s.hc.sign.or && s.hc.sign.n ? 0 : s.hc.sign.w);
      const c = diyCost({ docs: v.docs, notaryFee: v.fee, witnessFee: v.wfee, witnesses: w, recording: v.rec, copies: v.copies });
      return {
        head: ['Total to sign it yourself', usd(c.total)],
        rows: [['Notary', usd(c.notary)], [`Witnesses (${num(w)} needed in ${s.name})`, usd(c.wit)], ['Recording and copies', usd(v.rec + v.copies)], ['State form', s.poa.form ? 'Free statutory form' : 'No statutory form: use a lawyer’s or a free template']],
        note: 'The forms themselves are free on state websites; a lawyer’s flat fee is extra and optional for a simple case.',
      };
    },
  }),
  gcost: () => ({
    title: 'What a guardianship can cost', cta: 'Guardianship, step by step',
    inputs: [{ id: 'filing', label: 'Court filing fee', def: 300, unit: '$', max: 5000, help: 'Ask the clerk: it is set by the state or the county' },
      { id: 'eval', label: 'Medical evaluation and court visitor', def: 500, unit: '$', max: 20000 },
      { id: 'hours', label: 'Lawyer hours', def: 10, max: 500, help: 'Zero if you file yourself (pro se)' },
      { id: 'rate', label: 'Lawyer hourly rate', def: 300, unit: '$', max: 2000, avance: true },
      { id: 'bond', label: 'Bond set by the judge', def: 0, unit: '$', max: 10_000_000, avance: true, help: 'Usually only when the guardian manages money' },
      { id: 'bondRate', label: 'Bond premium, % a year', def: 1, unit: '%', max: 20, decimals: 1, avance: true },
      { id: 'annual', label: 'Yearly accounting and reports', def: 200, unit: '$', max: 20000, avance: true },
      { id: 'years', label: 'Years it lasts after the first', def: 3, max: 60, avance: true }],
    exemple: (v) => `Example: ${num(v.hours)} lawyer hours at ${usd(v.rate)} and a ${usd(v.filing)} filing fee`,
    run: (v) => {
      const c = guardCost({ filing: v.filing, evaluator: v.eval, bond: v.bond, bondRate: v.bondRate, lawyerHours: v.hours, hourly: v.rate, annual: v.annual, years: v.years });
      return {
        head: ['Cost to open the guardianship', usd(c.start)],
        alert: c.lawyer > c.start / 2 ? 'The lawyer is most of the bill: ask the court whether the fees can be paid from the person’s estate.' : undefined,
        rows: [['Lawyer', usd(c.lawyer)], ['Bond premium, first year', usd(c.premium)], [`Total with ${num(v.years)} more years`, usd(c.total)]],
        note: 'Every amount is yours to enter: filing fees and evaluator costs are set county by county.',
      };
    },
  }),
};

export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs: no calculator “${kind}”`);
  return f(lang);
}
export const KINDS = Object.keys(SPECS);
