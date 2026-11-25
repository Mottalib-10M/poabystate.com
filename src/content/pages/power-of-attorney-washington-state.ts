import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('WA');
export default statePage({
  id: 'power-of-attorney-washington-state', code: 'WA', order: 480, nav: 'Washington State', card: 'Notary or two qualified witnesses, and durability only if written in.',
  title: 'Power of Attorney Form Washington State 2026: RCW 11.125',
  description: 'Power of attorney form in Washington State for 2026: notary or two qualified witnesses, why durability must be written in, and the health care directive.',
  h1: 'Power of attorney form in Washington State',
  intro: `A <strong>power of attorney form in Washington State</strong> must be signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). Unlike most uniform-act states, Washington makes a power end on incapacity unless the document says otherwise.`,
  resume: `Washington adopted its own version of the Uniform Power of Attorney Act in 2016, effective January 1, 2017, as chapter 11.125 RCW. Two departures matter. First, execution: the power must be signed and dated and either acknowledged before a notary or signed by two witnesses who are not home care or facility care providers for the principal and not related to the principal or the agent by blood, marriage or state registered domestic partnership. Second, durability: a Washington power is not durable by default, so a document meant to survive incapacity must say so in words such as “this power of attorney shall not be affected by disability of the principal.” The same chapter governs health care powers of attorney, which follow the same signing rules. A separate health care directive, Washington’s living will, sits in chapter 70.122.`,
  before: (h) => `
<h2>Writing durability into a power of attorney form in Washington State</h2>
<p>Include the durability sentence near the grant of authority. Without it, the agent’s authority stops the moment the principal loses capacity, which is exactly when families need it.</p>
<h2>Qualified witnesses in Washington</h2>
<p>Choose two adults who are not related to you or to the agent and who do not provide your home or facility care. A notary instead of witnesses is simpler and is needed to record for real estate with the county auditor.</p>`,
  after: (h) => `
<h2>Health care in Washington</h2>
<p>A health care power of attorney under chapter 11.125 names an agent; the ${s.hc.doc} (${s.hc.cite}), signed before ${signLabel(s.hc.sign)}, records end-of-life wishes. Guardianship was rewritten by the 2019 uniform act, chapter 11.130, which favors ${h.a('guardianship-and-conservatorship', 'limited orders and protective arrangements')}.</p>`,
  faqs: [
    { q: 'Is a Washington State power of attorney durable automatically?', a: 'No. Unlike most uniform-act states, Washington makes a power end on incapacity unless the document says otherwise. It must state that it is not affected by the principal’s later disability or incapacity, for example: “this power of attorney shall not be affected by disability of the principal.” Without that sentence, the agent’s authority stops exactly when it is needed. Place the clause near the grant of authority.' },
    { q: 'Can my daughter witness my Washington power of attorney?', a: 'No. Witnesses cannot be related to you or to the agent by blood, marriage or state registered domestic partnership, and cannot be your home or facility care providers. A daughter is a blood relative, so she does not qualify. Use a notary instead, which is simpler and is needed to record the power for real estate, or ask two unrelated adults who meet the rules.' },
    { q: 'Does Washington have a statutory power of attorney form?', a: 'Chapter 11.125 lists the powers an agent may hold but has no fill-in statutory form. Legal aid groups and the courts publish models. Whatever model you use, make sure it says the power survives incapacity, since Washington does not presume durability. A lawyer licensed in Washington can tailor the wording for real estate, gifts or business interests if your situation is not simple.' },
  ],
  related: ['durable-power-of-attorney', 'medical-power-of-attorney', 'healthcare-directive', 'power-of-attorney-california'],
});
