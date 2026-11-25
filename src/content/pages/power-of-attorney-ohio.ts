import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('OH');
export default statePage({
  id: 'power-of-attorney-ohio', code: 'OH', order: 440, nav: 'Ohio', card: 'Signature alone under the uniform act, notary for real estate, and a 72-hour emergency guardian.',
  title: 'Power of Attorney Ohio 2026: Signing Rules and Recording',
  description: 'Power of attorney in Ohio for 2026: what Revised Code 1337.25 requires, when a notary is needed in practice, the statutory form and the health care POA.',
  h1: 'Power of attorney in Ohio',
  intro: `A <strong>power of attorney in Ohio</strong> is valid with ${signLabel(s.poa.sign)} under ${s.poa.cite}; a notary makes the signature presumed genuine and is needed to record it for real estate. Ohio adopted the Uniform Power of Attorney Act in 2012.`,
  resume: `Ohio’s Uniform Power of Attorney Act, sections 1337.21 to 1337.64 of the Revised Code, took effect in March 2012. Like the uniform model, it requires only the principal’s signature, and an acknowledgment before a notary creates a presumption that the signature is genuine. In practice almost every Ohio power is notarized, because a power used to transfer real estate must be recorded with the county recorder, which needs an acknowledgment, and because banks are far more comfortable with a notarized document. The statutory form of section 1337.60 is free and widely used. A power is durable unless it says otherwise. Ohio keeps health care decisions in a separate durable power of attorney for health care, with a living will declaration under Chapter 2133, and handles court appointments in the probate court under Chapter 2111.`,
  before: (h) => `
<h2>Notarize an Ohio power anyway</h2>
<p>The statute does not demand it, but the county recorder does for real estate, and the presumption of genuineness protects the agent when a bank hesitates. Most Ohio banks also ask for the agent’s certification on the statutory form.</p>
<h2>The Ohio statutory form</h2>
<p>Section 1337.60 prints a form with subjects to initial and a section for hot powers such as gifts and trust changes. It ends with the agent’s duties in plain words, which every agent should read before acting.</p>`,
  after: (h) => `
<h2>Health care and guardianship in Ohio</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}; witnesses cannot be relatives, the agent, your doctor or your nursing home administrator. Ohio probate courts can appoint an emergency guardian for a very short period, then a full guardian under Chapter 2111. Ohio also allows a voluntary conservatorship for a competent adult who asks for help: see ${h.a('conservatorship', 'conservatorship')}.</p>`,
  faqs: [
    { q: 'Does an Ohio power of attorney need witnesses?', a: 'No witnesses are required for a financial power; the principal’s signature alone makes it valid. A notary acknowledgment is optional but strongly advised. It makes the signature presumed genuine, the county recorder needs it before a power can be recorded for real estate, and banks are far more comfortable with it. Health care is different: Ohio’s durable power of attorney for health care has its own signing rules.' },
    { q: 'How long does an emergency guardianship last in Ohio?', a: 'An emergency guardian appointed without notice serves for a very short period set by statute. The probate court can extend the appointment only after notice to the person and a hearing. The emergency order is meant as a bridge, so families usually file for a full guardianship under Chapter 2111 at the same time. The calculator on this page gives the exact dates for an Ohio emergency appointment.' },
    { q: 'What is a voluntary conservatorship in Ohio?', a: 'A court-supervised arrangement that a competent adult requests for help with property. Because the person chooses it, no finding of incompetence is needed, unlike a guardianship. The probate court appoints the conservator and reviews the accounts. The adult can end the arrangement by asking the court. It can suit someone who is physically frail but mentally sharp and wants formal oversight instead of, or in addition to, a power of attorney.' },
  ],
  related: ['general-power-of-attorney-form', 'temporary-guardianship', 'medical-power-of-attorney', 'power-of-attorney-pennsylvania'],
});
