/**
 * Engine: signing rules of powers of attorney and health care directives, guardianship terms and deadlines,
 * for the 50 states and DC. Every value comes from src/data/states.json (each row cites its statute and was read
 * on RETRIEVED); every page and calculator computes from these functions, never from a figure typed in a text.
 */
import DATA from '../../data/states.json';

/** How a document must be signed: notary acknowledgment, witnesses, and whether either one is enough. */
export interface Sign { n: boolean; w: number; or: boolean }
export interface StateRow {
  code: string; name: string;
  poa: { cite: string; url: string; sign: Sign; durable: boolean; upoaa: string | null; form: boolean; note?: string };
  hc: { doc: string; cite: string; url: string; sign: Sign; limits: string; form: string | null; note?: string };
  /** Separate living-will rule, only where its statute was read (FL § 765.302, 2026-11-27). */
  lw?: { cite: string; url: string; sign: Sign; limits: string };
  g: { term: string; cite: string; url: string; emDays: number | null; emCite: string | null; note?: string };
  /** 'statute': read on the legislature's site; 'mirror': read on a public mirror of the code; 'secondary': rule from secondary sources, statute text not confirmed. */
  read: 'statute' | 'mirror' | 'secondary';
}
export const STATES = DATA.states as StateRow[];
export const RETRIEVED: string = DATA.retrieved;
export const N_STATES = STATES.length;
export const st = (code: string): StateRow => {
  const s = STATES.find((x) => x.code === code);
  if (!s) throw new Error(`Unknown state ${code}`);
  return s;
};
/** Calculators carry the state as a 1-based index in STATES. */
export const byIdx = (i: number): StateRow => STATES[Math.min(Math.max(Math.round(i), 1), STATES.length) - 1];
export const idx = (code: string) => STATES.findIndex((s) => s.code === code) + 1;

/** Documents the signing checker knows. */
export type Doc = 'poa' | 'hc';
export const signOf = (s: StateRow, d: Doc): Sign => (d === 'poa' ? s.poa.sign : s.hc.sign);

const W = (n: number) => (n === 1 ? 'one witness' : `${n === 2 ? 'two' : String(n)} witnesses`);
/** Plain-English rule: "a notary and two witnesses", "two witnesses or a notary", "your signature alone". */
export function signLabel(g: Sign): string {
  if (g.n && g.w === 0) return 'a notary';
  if (g.n && g.w > 0) return g.or ? `${W(g.w)} or a notary` : `a notary and ${W(g.w)}`;
  if (g.w > 0) return W(g.w);
  return 'your signature alone';
}
export const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
/** Minimum people in the room besides the signer, under the cheapest valid route. */
export function peopleNeeded(g: Sign): number {
  if (g.n && g.w > 0 && g.or) return 1;
  return (g.n ? 1 : 0) + g.w;
}
export const notaryRequired = (g: Sign) => g.n && !(g.or && g.w > 0);

/** Share of jurisdictions whose rule for document d satisfies a predicate. */
export const count = (d: Doc, f: (g: Sign) => boolean) => STATES.filter((s) => f(signOf(s, d))).length;

/**
 * Does a financial power of attorney still work after an event? Durable by default (UPOAA states and others) unless
 * the document says otherwise; elsewhere it must say it survives incapacity. Death and revocation end every POA.
 * In UPOAA states, divorce or annulment ends a spouse-agent's authority unless the document says otherwise (UPOAA §110).
 */
export type Event = 'none' | 'incapacity' | 'revoked' | 'death' | 'divorce';
export type Says = 'yes' | 'no' | 'silent';
export function stillValid(s: StateRow, says: Says, ev: Event): { valid: boolean; why: string } {
  if (ev === 'death') return { valid: false, why: 'Every power of attorney ends when the principal dies; the executor or administrator of the estate takes over.' };
  if (ev === 'revoked') return { valid: false, why: 'A principal who still has capacity can revoke at any time; the agent and anyone relying on the document must be told.' };
  if (ev === 'divorce') {
    if (s.poa.upoaa) return { valid: false, why: `${s.name} follows the Uniform Power of Attorney Act: divorce or annulment ends the spouse's authority as agent unless the document says otherwise.` };
    return { valid: true, why: `${s.name} has no Uniform Power of Attorney Act rule ending a spouse-agent's authority on divorce: the document stays in force until revoked, so revoke it in writing.` };
  }
  if (ev === 'incapacity') {
    if (says === 'yes') return { valid: true, why: 'The document says it survives incapacity: it keeps working, which is the whole point of a durable power.' };
    if (says === 'no') return { valid: false, why: 'The document says it ends on incapacity: from now on only a court-appointed guardian or conservator can act.' };
    return s.poa.durable
      ? { valid: true, why: `In ${s.name} a power of attorney is durable unless it says otherwise, so silence keeps it working.` }
      : { valid: false, why: `In ${s.name} a power of attorney survives incapacity only if it says so; a silent document stops working.` };
  }
  return { valid: true, why: 'The principal is alive, has capacity and has not revoked: the agent may act within the powers granted.' };
}

/** Date arithmetic on ISO days (UTC, no time zone drift). */
export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10);
}
export function addMonths(iso: string, months: number): string {
  const d = new Date(`${iso}T00:00:00Z`); const day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last)); return d.toISOString().slice(0, 10);
}
/** Day number (days since 1970-01-01) ↔ ISO, for calculators that hold a date as a number. */
export const dayNum = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86_400_000);
export const fromNum = (n: number) => new Date(n * 86_400_000).toISOString().slice(0, 10);

/** IRS Form 2848: future tax periods may be listed if they end no later than 3 years after the IRS receives the form. */
export const IRS_FUTURE_YEARS = DATA.federal.irs2848FutureYears;
export const latestFutureYear = (receivedYear: number) => receivedYear + IRS_FUTURE_YEARS;

/** California LPS holds and conservatorship (Welfare and Institutions Code), in hours or days from the start of the hold. */
export const LPS = DATA.federal.lps as Array<{ id: string; label: string; cite: string; days: number }>;
export function lpsTimeline(startIso: string): Array<{ label: string; cite: string; ends: string; days: number }> {
  let at = startIso;
  return LPS.map((x) => { at = addDays(at, x.days); return { label: x.label, cite: x.cite, ends: at, days: x.days }; });
}

/** Emergency (temporary) guardianship end date where the statute sets a maximum. */
export function emergencyEnd(s: StateRow, startIso: string): string | null {
  return s.g.emDays === null ? null : addDays(startIso, s.g.emDays);
}

/** Delegation of parental powers (power of attorney for a minor): end date from a start date and a term in months. */
export const UPC_MINOR_MONTHS = DATA.federal.upcMinorMonths;

/** Cost of a do-it-yourself signing: notary fee × notarized signatures + witnesses + recording + copies. */
export function diyCost(o: { docs: number; notaryFee: number; witnessFee: number; witnesses: number; recording: number; copies: number }) {
  const notary = o.docs * o.notaryFee;
  const wit = o.witnesses * o.witnessFee;
  return { notary, wit, total: notary + wit + o.recording + o.copies };
}
/** Guardianship cost: court fees, evaluator, bond premium (a share of the bond), lawyer hours, annual accounting. */
export function guardCost(o: { filing: number; evaluator: number; bond: number; bondRate: number; lawyerHours: number; hourly: number; annual: number; years: number }) {
  const premium = (o.bond * o.bondRate) / 100;
  const lawyer = o.lawyerHours * o.hourly;
  const start = o.filing + o.evaluator + premium + lawyer;
  return { premium, lawyer, start, total: start + o.years * (o.annual + premium) };
}

/** Public mirrors of the codes (Justia, Cornell) are not official: every link to one says so (check-droits). */
export const mirrorTag = (url: string) => (/justia\.com|cornell\.edu|casetext\.com|public\.law/.test(url) ? ' (unofficial copy)' : '');

/** States with a page of their own (and the slug of that page). */
export const PAGE_OF: Record<string, string> = DATA.pages;
