import { describe, it, expect } from 'vitest';
import { STATES, N_STATES, st, signLabel, peopleNeeded, notaryRequired, stillValid, addDays, addMonths, lpsTimeline, emergencyEnd, latestFutureYear, diyCost, guardCost, mirrorTag, PAGE_OF, idx, byIdx } from '../src/lib/engine/poa';
import { getSpec, KINDS } from '../src/lib/mini-specs';

describe('data', () => {
  it('has the 50 states and DC, each with a citation and an https address', () => {
    expect(N_STATES).toBe(51);
    expect(new Set(STATES.map((s) => s.code)).size).toBe(51);
    for (const s of STATES) for (const d of [s.poa, s.hc, s.g]) { expect(d.cite.length).toBeGreaterThan(3); expect(d.url).toMatch(/^https:\/\//); }
  });
  it('never links FindLaw', () => { for (const s of STATES) for (const d of [s.poa, s.hc, s.g]) expect(d.url).not.toMatch(/findlaw/); });
  it('pages map to existing states', () => { for (const c of Object.keys(PAGE_OF)) expect(st(c).code).toBe(c); });
  it('index round-trips', () => { for (const s of STATES) expect(byIdx(idx(s.code)).code).toBe(s.code); });
});
describe('signing rules (statutes read 2026-11-25)', () => {
  it('Florida: notary and two witnesses (Fla. Stat. 709.2105)', () => {
    expect(signLabel(st('FL').poa.sign)).toBe('a notary and two witnesses');
    expect(peopleNeeded(st('FL').poa.sign)).toBe(3);
  });
  it('Washington: two witnesses or a notary, not durable by default (RCW 11.125)', () => {
    const wa = st('WA');
    expect(signLabel(wa.poa.sign)).toBe('two witnesses or a notary');
    expect(peopleNeeded(wa.poa.sign)).toBe(1);
    expect(notaryRequired(wa.poa.sign)).toBe(false);
    expect(wa.poa.durable).toBe(false);
  });
  it('Texas: notary, durable only with words', () => { expect(notaryRequired(st('TX').poa.sign)).toBe(true); expect(st('TX').poa.durable).toBe(false); });
  it('Ohio: signature alone', () => expect(signLabel(st('OH').poa.sign)).toBe('your signature alone'));
  it('Utah health care: one witness', () => expect(signLabel(st('UT').hc.sign)).toBe('one witness'));
});
describe('validity', () => {
  it('death ends every power', () => { for (const s of STATES) expect(stillValid(s, 'yes', 'death').valid).toBe(false); });
  it('silence on incapacity follows the state default', () => {
    expect(stillValid(st('FL'), 'silent', 'incapacity').valid).toBe(st('FL').poa.durable);
    expect(stillValid(st('NY'), 'silent', 'incapacity').valid).toBe(true);
    expect(stillValid(st('TX'), 'silent', 'incapacity').valid).toBe(false);
    expect(stillValid(st('TX'), 'yes', 'incapacity').valid).toBe(true);
  });
  it('divorce ends a spouse-agent only in Uniform Act states', () => {
    expect(stillValid(st('OH'), 'silent', 'divorce').valid).toBe(false);
    expect(stillValid(st('NY'), 'silent', 'divorce').valid).toBe(true);
  });
});
describe('dates and costs', () => {
  it('adds days and months across month ends', () => {
    expect(addDays('2026-12-25', 10)).toBe('2027-01-04');
    expect(addMonths('2027-01-31', 1)).toBe('2027-02-28');
  });
  it('LPS chain: 3 + 14 + 30 + 30 + 365 days', () => {
    const t = lpsTimeline('2026-01-01');
    expect(t[0].ends).toBe('2026-01-04');
    expect(t[t.length - 1].ends).toBe(addDays('2026-01-01', 442));
  });
  it('emergency end where a cap exists', () => {
    expect(emergencyEnd(st('FL'), '2026-03-01')).toBe('2026-05-30');
    expect(emergencyEnd(st('NY'), '2026-03-01')).toBeNull();
  });
  it('IRS 2848: future periods up to 3 years', () => expect(latestFutureYear(2026)).toBe(2029));
  it('cost sums', () => {
    expect(diyCost({ docs: 2, notaryFee: 10, witnessFee: 0, witnesses: 2, recording: 30, copies: 5 }).total).toBe(55);
    const g = guardCost({ filing: 300, evaluator: 500, bond: 100000, bondRate: 0.5, lawyerHours: 10, hourly: 300, annual: 200, years: 2 });
    expect(g.premium).toBe(500); expect(g.start).toBe(4300); expect(g.total).toBe(4300 + 2 * 700);
  });
  it('labels unofficial copies', () => { expect(mirrorTag('https://law.justia.com/codes/')).toBe(' (unofficial copy)'); expect(mirrorTag('https://www.azleg.gov/ars/14/05501.htm')).toBe(''); });
});
describe('calculators', () => {
  it('every kind runs on its defaults', () => {
    for (const k of KINDS()) {
      const spec = getSpec(k, 'en');
      const v: Record<string, number> = {};
      for (const i of spec.inputs) v[i.id] = i.def;
      const r = spec.run(v, {});
      expect(r.head[1]).toBeTruthy();
    }
  });
});

describe('no state chosen yet', () => {
  it('every state field starts empty (no answer until the reader chooses), remembered across pages', () => {
    for (const k of ['sign', 'valid', 'route', 'emerg', 'diy']) {
      const st = getSpec(k, 'en').inputs.find((i) => i.id === 'st')!;
      expect(st.def, k).toBe(0);
      expect(st.choisir, k).toBe('Choose your state');
      expect(st.remember, k).toBe('poabystate-st');
    }
  });
  it('no law citation in the result lines: they go in the folded sources', () => {
    const r = getSpec('route', 'en').run({ st: 5, cap: 3, has: 1, need: 3 }, {});
    expect(JSON.stringify(r.rows)).not.toMatch(/§|Code/);
    expect(r.sources).toMatch(/Cal\. Prob\. Code/);
  });
});
