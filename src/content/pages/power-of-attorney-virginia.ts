import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('VA');
export default statePage({
  id: 'power-of-attorney-virginia', code: 'VA', order: 470, nav: 'Virginia', card: 'Uniform act since 2010, signature alone, but a notary for any real estate use.',
  title: 'Power of Attorney Form Virginia 2026: What the Code Requires',
  description: 'Power of attorney form in Virginia for 2026: what Code 64.2-1603 requires, why a notary is used anyway, the missing statutory form, and the advance directive.',
  h1: 'Power of attorney form in Virginia',
  intro: `A <strong>power of attorney form in Virginia</strong> is valid with ${signLabel(s.poa.sign)} (${s.poa.cite}), yet nearly every one is notarized, because the acknowledgment makes it presumed genuine and is required to record it.`,
  resume: `Virginia adopted the Uniform Power of Attorney Act in 2010, codified in Chapter 16 of Title 64.2. A power must be signed by the principal, or by another person in the principal’s presence and at the principal’s direction; nothing more is required for validity. An acknowledgment before a notary creates a presumption that the signature is genuine, and the circuit court clerk will not record a power used for real estate without one. Virginia did not enact the uniform statutory form, so powers are drafted from the Code, often by an elder law attorney, or adapted from forms published by legal aid. A Virginia power is durable unless it says otherwise. Health care is handled through the advance medical directive of the Health Care Decisions Act, for which the Code itself prints a suggested form.`,
  before: (h) => `
<h2>Power of attorney form in Virginia: no statutory model</h2>
<p>Because Virginia left the uniform form out, a power must describe the powers it grants, or incorporate by reference the powers listed in sections 64.2-1622 to 64.2-1638. Gifts and trust changes need express words.</p>
<h2>Notary, then the clerk</h2>
<p>Notarize the power so banks and the circuit court clerk will rely on it. A power recorded for real estate stays in the land records; a revocation should be recorded there too.</p>`,
  after: (h) => `
<h2>Advance medical directive in Virginia</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}, and Virginia is unusual: relatives and spouses may witness. The suggested form is printed in section 54.1-2984. Without an agent, Virginia’s default surrogate list applies, and a court can appoint a ${h.a('guardianship-and-conservatorship', 'guardian and conservator')}.</p>`,
  faqs: [
    { q: 'Does a Virginia power of attorney need witnesses?', a: 'No. Only the principal’s signature is required, or a signature made by another person in the principal’s presence and at the principal’s direction. Even so, a notary is used almost always. The acknowledgment makes the signature presumed genuine, banks rely on it, and the circuit court clerk will not record a power used for real estate without one. Witnesses are optional but can help if capacity is questioned later.' },
    { q: 'Can a family member witness a Virginia advance directive?', a: 'Yes. Virginia lets any adult witness an advance medical directive, including a spouse or a blood relative, which is unusual. Many other states bar relatives, so a Virginia directive witnessed only by family could raise questions if you move or are treated elsewhere. Using unrelated adults avoids that risk. Once it is signed, give copies to your agent and your doctor.' },
    { q: 'Is a Virginia power of attorney durable?', a: 'Yes. A Virginia power is durable unless its text says it ends on incapacity. Under the uniform act Virginia adopted in 2010, the agent can keep acting after the principal loses capacity, which is when families most need the power. If you want the authority to stop at incapacity, write that in clearly. For an older document, read the wording closely before relying on it at a bank.' },
  ],
  related: ['general-power-of-attorney-form', 'advance-directive-form', 'power-of-attorney-north-carolina', 'guardianship-and-conservatorship'],
});
