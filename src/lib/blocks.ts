/** Shared blocks of the pages: tables and facts computed from the engine, never typed in a text. */
import { STATES, st, signLabel, cap, count, notaryRequired, PAGE_OF, RETRIEVED, idx, mirrorTag, type Doc, type Sign } from './engine/poa';
import { day, num } from './fmt';
import type { Helpers } from './page-types';

/** One row per jurisdiction for a document: state, how to sign, and the statute. */
export function allStatesTable(h: Helpers, d: Doc, caption: string) {
  const rows = STATES.map((s) => {
    const law = d === 'poa' ? s.poa : s.hc;
    const name = PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name;
    const g = d === 'poa' ? s.poa.sign : s.hc.sign;
    return [name, cap(signLabel(g)) + (d === 'poa' && !g.n && g.w === 0 ? ' (a notary is still advised)' : ''), d === 'poa' ? (s.poa.durable ? 'Yes' : 'Only if it says so') : cap(s.hc.doc), h.ext(law.url, law.cite + mirrorTag(law.url))];
  });
  return h.table(['State', 'Sign in front of', d === 'poa' ? 'Keeps working if the signer can no longer decide' : 'Document name', 'Law'], rows, caption);
}
/** Facts of one state: both documents and guardianship. */
export function stateFacts(h: Helpers, code: string) {
  const s = st(code);
  const rows: Array<[string, string]> = [
    ['Financial power of attorney: sign in front of', cap(signLabel(s.poa.sign))],
    ['Keeps working if the signer can no longer decide?', s.poa.durable ? 'Yes, unless it says otherwise (durable by default)' : 'Only if the paper says so in writing'],
    ['Uniform Power of Attorney Act', s.poa.upoaa ? `Adopted (${s.poa.upoaa})` : 'Not adopted'],
    ['Statutory form in the law', s.poa.form ? 'Yes' : 'No'],
    ['Law', h.ext(s.poa.url, s.poa.cite + mirrorTag(s.poa.url))],
    [`${cap(s.hc.doc)}: sign in front of`, cap(signLabel(s.hc.sign))],
    ['Who cannot witness the health care document', s.hc.limits],
    ['Health care law', h.ext(s.hc.url, s.hc.cite + mirrorTag(s.hc.url))],
    ['Court-appointed decision-maker', cap(s.g.term)],
    ['Read on', day(RETRIEVED)],
  ];
  return h.table(['', s.name], rows, `${s.name} at a glance`);
}
/** A comparison of a few states for one document. */
export function compareStates(h: Helpers, codes: string[], d: Doc, caption: string) {
  return h.table(['State', 'Sign in front of', d === 'poa' ? 'Keeps working if the signer can no longer decide' : 'Called'], codes.map((c) => {
    const s = st(c);
    return [PAGE_OF[c] ? h.a(PAGE_OF[c], s.name) : s.name, cap(signLabel(d === 'poa' ? s.poa.sign : s.hc.sign)), d === 'poa' ? (s.poa.durable ? 'Yes' : 'Only if it says so') : cap(s.hc.doc)];
  }), caption);
}
/** Counts used in the text: how many jurisdictions require what. */
export const N = {
  poaNotary: () => count('poa', notaryRequired),
  poaWitness: () => count('poa', (g: Sign) => g.w > 0 && !(g.or && g.n)),
  poaEither: () => count('poa', (g: Sign) => g.or),
  poaNone: () => count('poa', (g: Sign) => !g.n && g.w === 0),
  hcTwoW: () => count('hc', (g: Sign) => g.w >= 2),
  hcNotaryOk: () => count('hc', (g: Sign) => g.n),
  hcNoFormality: () => count('hc', (g: Sign) => !g.n && g.w === 0),
  durable: () => STATES.filter((s) => s.poa.durable).length,
  upoaa: () => STATES.filter((s) => s.poa.upoaa).length,
  statForm: () => STATES.filter((s) => s.poa.form).length,
  emergency: () => STATES.filter((s) => s.g.emDays !== null).length,
};
export const n = (x: number) => num(x);
/** Calculator locked on one state (state pages). */
export const lockedState = (code: string, tool = 'sign') => ({ tool, toolDefaults: { st: idx(code) }, toolLocked: ['st'] });
export const stateSources = (code: string): Array<[string, string]> => {
  const s = st(code);
  const out: Array<[string, string]> = [[`${s.name}: ${s.poa.cite} (power of attorney)${mirrorTag(s.poa.url)}`, s.poa.url], [`${s.name}: ${s.hc.cite} (${s.hc.doc})${mirrorTag(s.hc.url)}`, s.hc.url], [`${s.name}: ${s.g.cite} (${s.g.term})${mirrorTag(s.g.url)}`, s.g.url]];
  if (s.hc.form) out.push([`${s.name}: official ${s.hc.doc} form`, s.hc.form]);
  return out;
};
export type { Doc };
