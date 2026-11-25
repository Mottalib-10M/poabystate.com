import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('TX');
export default statePage({
  id: 'power-of-attorney-texas', code: 'TX', order: 460, nav: 'Texas', card: 'Notarized, durable only with the statutory words, and recorded for real estate.',
  title: 'Power of Attorney Texas 2026: Statutory Durable Form, Notary',
  description: 'Power of attorney in Texas for 2026: the statutory durable form, the notary acknowledgment, the durability wording, county recording and the medical POA.',
  h1: 'Power of attorney in Texas',
  intro: `A <strong>power of attorney in Texas</strong> must be acknowledged before ${signLabel(s.poa.sign)} (${s.poa.cite}), and it survives incapacity only if it contains the durability words of the statute. The free statutory durable form already includes them.`,
  resume: `Texas law on powers of attorney sits in Title 2, Subtitle P of the Estates Code, chapters 751 to 752. A durable power of attorney must be in writing, signed by an adult principal, acknowledged before a notary, and contain words showing it is not affected by later disability or incapacity, or that it becomes effective on incapacity. In 2017 Texas adopted parts of the Uniform Power of Attorney Act: rules on acceptance by third parties, an agent’s certification, and hot powers that need express grants. The statutory durable power of attorney form in section 752.051 lets the principal strike out powers not granted, an inverted logic that confuses many readers. A power used for real property must be recorded with the county clerk, and Texas requires that within 30 days after it is used for such a transaction. Health care decisions use the separate medical power of attorney of the Health and Safety Code.`,
  before: (h) => `
<h2>Strike out, don’t initial</h2>
<p>On the Texas statutory form, the principal grants everything listed unless a power is crossed out, and may initial the line granting all powers instead. Read every line before signing. Gifts, trusts and beneficiary changes are granted only in the special instructions.</p>
<h2>Recording in Texas</h2>
<p>A power used to sign a deed or deed of trust is recorded in the county where the land lies. A bank may also ask for the agent’s certification under section 751.203.</p>`,
  after: (h) => `
<h2>Medical power of attorney in Texas</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. The Health and Human Services Commission publishes the form free, along with the directive to physicians, Texas’ living will. Without them, a guardian under Title 3 of the Estates Code may be needed: see ${h.a('guardianship', 'guardianship')} and ${h.a('temporary-guardianship', 'temporary guardianship')}.</p>`,
  faqs: [
    { q: 'Does a Texas power of attorney expire?', a: 'Not unless it says so. It ends on the principal’s death, on revocation, on the end date written in it, or when its purpose is accomplished. If it lacks the statutory durability words, it also ends on the principal’s incapacity. A principal who wants a time limit should write it in clearly. Once a power ends, the agent should stop acting and stop presenting the document to banks.' },
    { q: 'Can a Texas agent be paid?', a: 'Yes, in general. An agent is entitled to reimbursement of reasonable expenses and to reasonable compensation unless the document says otherwise. A principal who wants a relative to serve for free should write that in. An agent who takes pay should keep records of time and expenses, because an agent must be able to account for what was done with the principal’s money.' },
    { q: 'Who can witness a Texas medical power of attorney?', a: 'Two adults, one of whom must not be the agent, a relative, an heir, your doctor or staff of your facility. A notary may replace the two witnesses. The Health and Human Services Commission publishes the form free, with the signing choices printed on it. Many people pick the notary route because it avoids later questions about whether a witness was qualified.' },
  ],
  related: ['durable-power-of-attorney', 'vehicle-power-of-attorney', 'medical-power-of-attorney', 'power-of-attorney-arizona'],
});
