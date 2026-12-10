/** Calculators of the site (RECETTE §9.3), one entry per subject. MiniSim renders them all: the full calculator at the
 *  top of each page and the mini-simulators inside the text. State field: 1-based index in STATES (engine). */
import type { MiniSpec, MiniInput } from './mini-types';
import { STATES, idx, byIdx, signOf, signLabel, cap, notaryRequired, stillValid, addDays, addMonths, latestFutureYear, IRS_FUTURE_YEARS, lpsTimeline, emergencyEnd, UPC_MINOR_MONTHS, diyCost, guardCost, RETRIEVED, PAGE_OF, type Doc, type Event, type Says } from './engine/poa';
import { usd, num, day } from './fmt';
import P from '../data/params-2026.json';

/** The site's one example character (params-2026.json, 2026-11-26): every calculator starts from these values. */
const E = P.exemple.valeurs;

const stateOpts = STATES.map((s, i) => ({ value: String(i + 1), label: s.name }));
/** State field (trame 2026-11-25): empty until the reader chooses, remembered from page to page; the 6 most
 *  populous states as quick buttons. A state page gives its own state (`locked`). */
const stateIn = (label = 'State where the paper is signed'): MiniInput => ({ id: 'st', label, def: 0, options: stateOpts, choisir: 'Choose your state', rapides: ['CA', 'TX', 'FL', 'NY', 'PA', 'IL'].map((c) => String(idx(c))), remember: 'poabystate-st' });
/** Decisive answer of 5 options or fewer: buttons, none chosen in advance (trame 2026-11-26, §17.1). */
const ask = (id: string, label: string, choisir: string, options: string[]): MiniInput => ({ id, label, def: 0, choisir, options: options.map((x, i) => ({ value: String(i + 1), label: x })) });
const DOCS: Array<{ value: string; label: string; short: string; d: Doc }> = [
  { value: '1', label: 'Financial power of attorney', short: 'financial power of attorney', d: 'poa' },
  { value: '2', label: 'Health care directive (medical)', short: 'health care directive', d: 'hc' },
];
const docIn: MiniInput = { id: 'doc', label: 'Document', def: 0, choisir: 'Which paper?', options: DOCS.map(({ value, label }) => ({ value, label })) };
const docOf = (v: number): Doc => (v === 2 ? 'hc' : 'poa');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** A date as three fields (month, day, year): MiniSim only holds numbers. */
const dateIns = (label: string, m = E.m, d = E.d, y = E.y): MiniInput[] => [
  // dateExemple (trame 2026-11-27): the example date is the reader's today, never a fixed date that has passed.
  { id: 'm', label: `${label}: month`, def: m, options: MONTHS.map((x, i) => ({ value: String(i + 1), label: x })), dateExemple: { joursAvant: 0, partie: 'm' } },
  { id: 'd', label: `${label}: day`, def: d, max: 31, dateExemple: { joursAvant: 0, partie: 'j' } },
  { id: 'y', label: `${label}: year`, def: y, options: [2026, 2027, 2028].map((x) => ({ value: String(x), label: String(x) })), dateExemple: { joursAvant: 0, partie: 'a' }, liste: true },
];
const isoOf = (v: Record<string, number>) => {
  const y = v.y || 2026; const m = Math.min(Math.max(Math.round(v.m) || 1, 1), 12);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const d = Math.min(Math.max(Math.round(v.d) || 1, 1), last);
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
};
// Law citations go in the folded « Sources » under the result, never in its lines (check-simulateurs, §17.3).
const readNote = (cite: string) => `Rule read on ${day(RETRIEVED)} in ${cite.replace(/\.$/, '')}.`;
const NOT_ADVICE = 'Not legal advice: the bank, the hospital or a lawyer in your state may ask for more.';
/** Medical papers: no bank in the caveat (testers, tour 09). */
const NOT_ADVICE_HC = 'Not legal advice: the hospital or a lawyer in your state may ask for more.';
/** One name for the health paper everywhere (testers, tour 09): « health care directive », the state's own name in brackets once. */
const hcName = (s: { name: string; hc: { doc: string } }) => `health care directive (in ${s.name}: ${s.hc.doc})`;
const HC_FORM: [string, string] = ['Get the health care form', '/en/advance-directive-form/'];
const POA_FORM: [string, string] = ['Find the form', '/en/general-power-of-attorney-form/'];
const NO_MONEY = 'Who must be present or what to do: people and steps, no amount of money';
/** « Sign now, in front of … »; when the statute asks for no one, say so (naive testers, 2026-11-26: « in front of your signature alone »). */
const signNow = (g: Parameters<typeof signLabel>[0]) => (g.n || g.w ? `Sign now, in front of ${signLabel(g)}` : 'Sign now: the law asks for no notary or witness, but banks usually want a notary');

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  sign: () => ({
    title: 'Who must be there when you sign?', cta: 'Every state’s signing rules',
    inputs: [stateIn(), docIn], lignesLibres: NO_MONEY,
    run: (v) => {
      const s = byIdx(v.st); const d = docOf(v.doc); const g = signOf(s, d);
      const law = d === 'poa' ? s.poa : s.hc;
      const rows: Array<[string, string]> = [
        ['Notary', g.n ? (g.or && g.w > 0 ? 'Optional if the witnesses sign' : 'Required') : 'Not required by the statute'],
        ['Witnesses', g.w === 0 ? 'None required' : g.or && g.n ? `${num(g.w)} (or a notary instead)` : num(g.w)],
      ];
      if (d === 'poa') rows.push(['Official form', s.poa.form ? 'Yes: a free fill-in form printed in the state’s law' : 'No official form in the law: a general form that follows this state’s law works; a lawyer or legal aid office can check it'], ...(g.w > 0 ? [['Who can be a witness', 'Adults who are not the agent (the person you give the power to) and gain nothing from the paper; ask the notary'] as [string, string]] : []), ['Still works if the signer can no longer decide?', s.poa.durable ? 'Yes, unless the document says otherwise' : 'Only if the paper says so: look for “not affected by later incapacity”']);
      else rows.push(['Its name in ' + s.name, cap(s.hc.doc)], ['Who cannot witness it', s.hc.limits.replace(/ombudsman/, 'ombudsman (the state’s nursing-home advocate)')]);
      return {
        head: [`${d === 'poa' ? 'Financial power of attorney' : 'Health care directive'} in ${s.name}: sign in front of`, cap(signLabel(g))],
        go: d === 'hc' || v.lk ? undefined : PAGE_OF[s.code] ? [`Next steps in ${s.name} →`, `/en/${PAGE_OF[s.code]}/`] : ['How to get a power of attorney signed →', '/en/how-to-get-power-of-attorney/'],
        ensuite: d === 'hc'
          ? { texte: `Get the form used in ${s.name}, then sign it in front of ${signLabel(g)} and give a copy to the doctor.`, lien: HC_FORM }
          : { texte: `${s.poa.form ? `Fill in ${s.name}’s official form, printed in its law,` : `Use a form that follows ${s.name}’s law,`} then sign it in front of ${signLabel(g)} and give a copy to the bank.`, lien: POA_FORM },
        alert: d !== 'poa' ? undefined : [!notaryRequired(g) ? 'Banks and county recorders often refuse a power of attorney without a notary seal: get one anyway if real estate or bank accounts are involved.' : '', !s.poa.durable ? 'To keep working if the signer can no longer decide, the paper must say it is “not affected by later incapacity”: the state’s law does not add it.' : ''].filter(Boolean).join(' ') || undefined,
        rows,
        note: d === 'hc' ? NOT_ADVICE_HC : NOT_ADVICE, sources: readNote(law.cite),
      };
    },
  }),
  valid: () => ({
    title: 'Already signed one? Check whether it still works', cta: 'What makes a power of attorney durable',
    inputs: [stateIn('State whose law governs the document'),
      ask('says', 'What the paper says', 'What does the paper say?', ['Keeps working if I can’t decide', 'Ends if I can’t decide', 'Says nothing / not sure']),
      ask('ev', 'What happened since?', 'What happened since it was signed?', ['Nothing yet', 'Signer can no longer decide', 'The signer cancelled it', 'The signer died', 'Signer and spouse-agent divorced'])],
    lignesLibres: NO_MONEY,
    run: (v) => {
      const s = byIdx(v.st);
      const says: Says = v.says === 1 ? 'yes' : v.says === 2 ? 'no' : 'silent';
      const ev: Event = (['none', 'incapacity', 'revoked', 'death', 'divorce'] as Event[])[(v.ev || 1) - 1];
      const r = stillValid(s, says, ev);
      return {
        head: ['Can the agent still act?', r.valid ? (ev === 'none' ? (s.poa.durable || says === 'yes' ? 'Yes, valid today' : 'Valid today; check it says “durable”') : 'Yes') : says === 'silent' && ev === 'incapacity' ? 'Probably not' : 'No'],
        alert: r.valid ? undefined : ev === 'incapacity' ? 'Without a working power of attorney, the family has to ask a court for a guardian or conservator.' : undefined,
        ensuite: ev === 'incapacity' && !r.valid ? { texte: 'Ask the probate or family court of the county where the person lives to appoint a guardian or conservator.', lien: ['How guardianship works', '/en/guardianship/'] }
          : ev === 'revoked' || (ev === 'divorce' && r.valid) ? { texte: 'Revoke it in writing and tell the agent and every bank or office that holds a copy.', lien: ['Revocation letter', '/en/power-of-attorney-revocation-form/'] }
          : ev === 'death' ? { texte: 'Only the executor named in the will or an administrator appointed by the probate court can act now.' }
          : ev === 'divorce' ? { texte: 'To keep a working paper, the signer can sign a new one that names another agent.', lien: ['How to get a power of attorney', '/en/how-to-get-power-of-attorney/'] }
          : { texte: 'Give the bank a copy and ask what certification it needs before the agent acts.' },
        rows: [['Why', r.why], ...(says === 'silent' ? [['Check the paper for', 'Words such as “not affected by later incapacity” or “durable”'] as [string, string]] : []), ['Keeps working by default here?', s.poa.durable ? 'Yes' : 'No: the paper must say so']],
        details: [['Uniform Power of Attorney Act state?', s.poa.upoaa ? `Yes (${s.poa.upoaa})` : 'No']],
        note: NOT_ADVICE, sources: readNote(s.poa.cite),
      };
    },
  }),
  route: () => ({
    title: 'Power of attorney or guardianship: which one fits?', cta: 'Guardianship and power of attorney compared',
    inputs: [stateIn('State where the person lives'),
      ask('cap', 'Can the person understand and sign a document today?', 'Can the person still understand and sign?', ['Yes, clearly', 'Not sure, good and bad days', 'No']),
      ask('has', 'Papers already signed', 'Which papers are already signed?', ['None', 'A financial power of attorney only', 'A health care directive only', 'Both']),
      ask('need', 'Decisions needed', 'Which decisions are needed?', ['Money and property', 'Health care and where to live', 'Both money and health'])],
    lignesLibres: NO_MONEY,
    run: (v) => {
      const s = byIdx(v.st);
      const money = v.need !== 2, health = v.need !== 1;
      const hasMoney = v.has === 2 || v.has === 4, hasHealth = v.has === 3 || v.has === 4;
      const gap = (money && !hasMoney) || (health && !hasHealth);
      if (!gap) return { head: ['Another paper needed?', health && !money ? 'Health: covered. Money: not covered' : 'No: your papers already cover this'], rows: [...(v.cap === 2 ? [['Good and bad days?', 'Ask the doctor to note capacity before anything new is signed'] as [string, string]] : []), ...(v.need === 2 ? [['Money decisions', 'Not covered by a health care directive: a financial power of attorney handles them'] as [string, string]] : []), ['Court needed?', 'No, while the documents cover what is needed']], ensuite: { texte: v.need === 2 ? 'Give the doctor and the hospital a copy of the health care directive, and keep the original at hand.' : v.cap === 2 ? 'Keep the signed papers at hand and ask the doctor to note capacity in the file; give the bank or the hospital a copy of the paper that covers what they decide.' : 'Give the bank a copy of the financial power of attorney and the doctor a copy of the health care directive; ask what certification they need.' }, note: NOT_ADVICE, sources: readNote(health ? s.hc.cite : s.poa.cite) };
      const needMoney = money && !hasMoney, needHealth = health && !hasHealth;
      const missing = [needMoney ? 'a financial power of attorney' : '', needHealth ? `a ${hcName(s)}` : ''].filter(Boolean).join(' and ');
      // Tour 09: « Missing » / « If the doctor says yes » unclear, the paper not named, Ohio witnesses not given (ORC 1337.12(B) read 2026-11-27).
      const papers: Array<[string, string]> = [...(needMoney ? [[v.cap === 2 ? 'Financial power of attorney, once the doctor agrees' : 'Financial power of attorney', v.cap === 2 ? signNow(s.poa.sign) : `Sign it in front of ${signLabel(s.poa.sign)}`] as [string, string]] : []), ...(needHealth ? [['Health care directive', `Sign it in front of ${signLabel(s.hc.sign)}`], ['Who cannot witness the health care directive', s.hc.limits]] as Array<[string, string]> : [])];
      const signing = { texte: v.cap === 2 ? 'Ask the doctor to see the person and note capacity on a good day, then sign the papers that same day.' : 'Get the forms, then book the signing while the person can still decide.', lien: ['How to get the papers signed', '/en/how-to-get-power-of-attorney/'] as [string, string] };
      if (v.cap === 1) return { head: [`What to do in ${s.name}`, 'Sign the papers now'], rows: [['You still need', cap(missing)], ...papers, ['Court needed?', 'No']], ensuite: signing, note: NOT_ADVICE, sources: readNote(s.poa.cite) };
      if (v.cap === 2) return { head: [`What to do in ${s.name}`, 'Ask a doctor first'], alert: 'A document signed without capacity can be set aside: ask the doctor to note capacity on the day of signing, or a lawyer to supervise.', rows: [['You still need', cap(missing)], ...papers, ['If the doctor says the person cannot decide', `Ask the court to appoint someone (${s.g.term})`]], ensuite: signing, note: NOT_ADVICE, sources: `${readNote(s.poa.cite)} Health care directive: ${s.hc.cite}. Guardianship: ${s.g.cite}.` };
      return { head: [`What to do in ${s.name}`, `Ask a court for ${s.g.term}`], alert: 'Nobody can sign a power of attorney for someone who has lost capacity: a court must appoint a decision-maker.', rows: [['Papers not signed', cap(missing)]], ensuite: { texte: `File at the probate or family court of the county where the person lives (${s.name}).`, lien: ['How guardianship works', '/en/guardianship/'] }, note: NOT_ADVICE, sources: readNote(s.g.cite) };
    },
  }),
  // Living will (tour 09: the result never said « living will »). Separate rule only where its statute was read (FL § 765.302).
  lw: () => ({
    title: 'How a living will is signed in your state', cta: 'Living will rules by state',
    inputs: [stateIn()], lignesLibres: NO_MONEY,
    run: (v) => {
      const s = byIdx(v.st); const l = s.lw;
      if (l) return {
        head: [`Living will in ${s.name}: sign in front of`, cap(signLabel(l.sign))],
        rows: [['Who can witness it', l.limits], ['Health care surrogate', 'A separate paper with its own witness rule; the living will does not ask you to name one']],
        ensuite: { texte: `Get the living will form used in ${s.name}, then sign it in front of ${signLabel(l.sign)} and give a copy to your doctor.`, lien: HC_FORM },
        note: NOT_ADVICE_HC, sources: `${readNote(l.cite)} Health care surrogate: ${s.hc.cite}.`,
      };
      return {
        head: [`Health care directive in ${s.name}: sign in front of`, cap(signLabel(s.hc.sign))],
        rows: [['Living will', `A separate living will rule for ${s.name} is not checked here: follow the witness instructions printed on the form`], ['Who cannot witness the health care directive', s.hc.limits]],
        ensuite: { texte: `Get the form used in ${s.name}, then sign it in front of the witnesses or notary it asks for and give a copy to your doctor.`, lien: HC_FORM },
        note: NOT_ADVICE_HC, sources: readNote(s.hc.cite),
      };
    },
  }),
  minor: () => ({
    title: 'When does a power of attorney for a child end?', cta: 'Power of attorney for a minor, explained',
    inputs: [...dateIns('Start'), { id: 'months', label: 'Term in months', def: UPC_MINOR_MONTHS, max: 24, help: 'Six months under the Uniform Probate Code; check your state' }],
    exemple: (v) => `Example: a ${num(v.months)}-month delegation starting ${day(isoOf(v))}`, lignesLibres: 'Dates only, no amount of money',
    run: (v) => {
      const start = isoOf(v); const end = addMonths(start, v.months || 0);
      return {
        head: ['The delegation ends on', day(end)],
        alert: v.months > UPC_MINOR_MONTHS ? `Longer than the ${num(UPC_MINOR_MONTHS)} months of the Uniform Probate Code: many states cap it at that, so check your state’s law or plan a renewal.` : undefined,
        rows: [['Starts', day(start)], ['Term', `${num(v.months)} months`]],
        ensuite: { texte: `If the child still needs it, sign a new delegation before ${day(addDays(end, -30))}.` },
        note: 'A parent can revoke the delegation at any time; it never transfers custody or ends the parent’s rights.',
      };
    },
  }),
  irs: () => ({
    title: 'Which tax years can Form 2848 cover?', cta: 'IRS Form 2848, line by line',
    inputs: [{ id: 'recv', label: 'Year the IRS receives the form', def: E.recv, options: [2026, 2027].map((x) => ({ value: String(x), label: String(x) })) },
      { id: 'from', label: 'Earliest tax year you need', def: E.from, options: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((x) => ({ value: String(x), label: String(x) })) }],
    exemple: (v) => `Example for a form received in ${v.recv} covering ${v.from} onward`, lignesLibres: 'Tax years, no amount of money',
    run: (v) => {
      const last = latestFutureYear(v.recv);
      return {
        head: ['Last calendar year you can list', String(last)],
        rows: [['Years to write on line 3', `${v.from} through ${last}`], ['Future limit', `${num(IRS_FUTURE_YEARS)} years after December 31 of the year the IRS receives the form`]],
        ensuite: { texte: `Write “${v.from} through ${last}” on line 3 of Form 2848, list each tax matter, then send the form to the IRS.` },
        note: 'Past years have no limit on Form 2848; list each year or a range, never “all years”. Source: Instructions for Form 2848, line 3.',
      };
    },
  }),
  lps: () => ({
    title: 'California LPS holds: when does each step end?', cta: 'LPS conservatorship, step by step',
    inputs: dateIns('5150 hold began'),
    exemple: (v) => `Example: a 5150 hold that began on ${day(isoOf(v))}, each step used to its maximum`, lignesLibres: 'Dates only, no amount of money',
    sansEnsuite: 'Each step is decided by the hospital or the court; no step for the family is read in the statutes behind these dates',
    run: (v) => {
      const t = lpsTimeline(isoOf(v));
      return {
        head: ['A one-year LPS conservatorship would end on', day(t[t.length - 1].ends)],
        rows: t.map((x) => [x.label, day(x.ends)] as [string, string]),
        note: 'Each step is a maximum: most people are released earlier. The temporary conservatorship can be extended while the trial is pending.',
        sources: t.map((x) => `${x.label}: ${x.cite}`).join(' · '),
      };
    },
  }),
  emerg: () => ({
    title: 'When does a temporary guardianship end?', cta: 'Temporary guardianship by state',
    inputs: [stateIn('State of the court'), ...dateIns('Order signed')],
    exemple: (v) => `Example: an emergency order signed on ${day(isoOf(v))}`, lignesLibres: 'Dates only, no amount of money',
    run: (v) => {
      const s = byIdx(v.st); const end = emergencyEnd(s, isoOf(v));
      return {
        head: [`Emergency ${s.g.term.split(' and ')[0]} in ${s.name} ends at the latest`, end ? day(end) : 'Date set by the judge'],
        rows: [['Maximum length', s.g.emDays !== null ? `${num(s.g.emDays)} days` : 'No fixed maximum found in the statute']],
        ensuite: { texte: end ? `Ask the court for a full hearing before ${day(addDays(end, -14))}.` : 'Ask the court for a full hearing as soon as possible.' },
        note: NOT_ADVICE, sources: readNote(s.g.emCite ?? s.g.cite),
      };
    },
  }),
  diy: () => ({
    title: 'What signing your documents will cost', cta: 'How to get a power of attorney',
    inputs: [stateIn(),
      { id: 'docs', label: 'Documents to notarize', def: E.docs, max: 10, help: 'Financial POA and health care directive = 2' },
      { id: 'fee', label: 'Notary fee per signature', def: E.fee, unit: '$', max: 500, help: 'Ask the notary; many banks do it free for customers' },
      { id: 'wfee', label: 'Paid witnesses, each', def: 0, unit: '$', max: 500, avance: true },
      { id: 'rec', label: 'County recording fee', def: 0, unit: '$', max: 1000, avance: true, help: 'Only if the POA will be used for real estate' },
      { id: 'copies', label: 'Certified copies', def: 0, unit: '$', max: 500, avance: true }],
    exemple: (v) => `Example: ${num(v.docs)} documents at ${usd(v.fee)} a notarized signature`,
    run: (v) => {
      const s = byIdx(v.st);
      const w = Math.max(s.poa.sign.or ? 0 : s.poa.sign.w, s.hc.sign.or && s.hc.sign.n ? 0 : s.hc.sign.w);
      const c = diyCost({ docs: v.docs, notaryFee: v.fee, witnessFee: v.wfee, witnesses: w, recording: v.rec, copies: v.copies });
      return {
        head: ['Total to sign it yourself', usd(c.total)],
        rows: [['Notary', usd(c.notary)], [`Witnesses (${num(w)} needed in ${s.name})`, usd(c.wit)], ['Recording and copies', usd(v.rec + v.copies)], ['State form', s.poa.form ? 'Free statutory form' : 'No statutory form: use a lawyer’s or a free template']],
        note: 'The forms themselves are free on state websites; a lawyer’s flat fee is extra and optional for a simple case.',
        ensuite: { texte: 'Ask your own bank first: many notarize free for customers. Then book the signing with the witnesses your state asks for.', lien: POA_FORM },
      };
    },
  }),
  gcost: () => ({
    title: 'What a guardianship can cost', cta: 'Guardianship, step by step',
    inputs: [{ id: 'filing', label: 'Court filing fee', def: E.filing, unit: '$', max: 5000, help: 'Ask the clerk: it is set by the state or the county' },
      { id: 'eval', label: 'Medical evaluation and court visitor', def: 500, unit: '$', max: 20000 },
      { id: 'hours', label: 'Lawyer hours', def: E.hours, max: 500, help: 'Zero if you file yourself (pro se)' },
      { id: 'rate', label: 'Lawyer hourly rate', def: E.rate, unit: '$', max: 2000, avance: true },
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
        ensuite: { texte: 'Ask the court clerk for the filing fee, and whether the fees can be paid from the person’s estate.', lien: ['Guardianship forms', '/en/guardianship-forms/'] },
      };
    },
  }),
};

/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(SPECS);

/** Une spec par sujet et langue, toujours le même objet (2026-11-27, défauts 34, 37 : un objet neuf à chaque rendu
 *  relançait l'effet de useMiniEtat). MiniSim la mémoïse aussi : un site qui garde son ancien getSpec reste couvert. */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  const k = `${kind}|${lang}`;
  if (!DEJA.has(k)) DEJA.set(k, f(lang));
  return DEJA.get(k)!;
}
