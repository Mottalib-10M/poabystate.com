import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('GA');
export default statePage({
  id: 'power-of-attorney-georgia', code: 'GA', order: 520, nav: 'Georgia', card: 'One witness and a notary under the 2017 uniform act, and the advance directive form.',
  title: 'Power of Attorney Georgia 2026: Witness, Notary, Form',
  description: 'Power of attorney in Georgia for 2026: one witness plus a notary under the Uniform Act, the statutory form, durability by default and the health directive.',
  h1: 'Power of attorney in Georgia',
  intro: `A <strong>power of attorney in Georgia</strong> must be signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). Since July 1, 2017 Georgia follows the Uniform Power of Attorney Act, so a power is durable unless it says otherwise.`,
  resume: `Georgia enacted the Uniform Power of Attorney Act effective July 1, 2017, codified at O.C.G.A. 10-6B, but kept a stricter signing rule than the uniform model. The principal signs; one competent adult witness who is not an agent attests; and a notary, who is neither the witness nor an agent, attests as well. Georgia’s statutory form, which banks are expected to accept, includes initials for hot powers such as gifts and trust changes. Powers signed before the Act under the old law remain valid. For health care, Georgia has used a single advance directive for health care since 2007, combining the agent and treatment preferences, signed before two witnesses. Court appointments for adults are made by the probate court, with a guardian for the person and a conservator for property under Title 29.`,
  before: (h) => `
<h2>Signing a power of attorney in Georgia</h2>
<p>Bring one adult witness who is not named as agent, and a notary who is someone else. Both attest the principal’s signature. Recording is needed only for real estate, with the clerk of superior court.</p>
<h2>Georgia’s statutory form</h2>
<p>The form in Chapter 6B lists general powers to initial and a separate section for hot powers. A third party that refuses the statutory form without a reason the Act allows can be ordered to accept it and pay fees.</p>`,
  after: (h) => `
<h2>Advance directive for health care in Georgia</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}; at most one witness may be an employee of your treating facility. The Department of Human Services publishes the form. Georgia probate courts appoint a ${h.a('guardianship-and-conservatorship', 'guardian and conservator')} when no documents exist.</p>`,
  faqs: [
    { q: 'Does a Georgia power of attorney need a witness?', a: 'Yes. Georgia requires one competent adult witness who is not an agent named in the document. A notary must also attest, and the notary cannot be the same person as the witness or serve as an agent. This is stricter than the uniform model. Arrange for both people to be present when the principal signs, so the document is complete in one sitting.' },
    { q: 'Is a Georgia power of attorney signed before 2017 still valid?', a: 'Yes. A power validly signed under Georgia’s earlier law remains effective after the Uniform Power of Attorney Act took effect on July 1, 2017, and the agent can keep using it. Some banks are more familiar with the newer statutory form, so if the principal still has capacity, signing a fresh Georgia statutory form can make dealings with institutions smoother.' },
    { q: 'Can a Georgia advance directive be notarized instead of witnessed?', a: 'No. Georgia’s advance directive for health care must be signed before two qualified witnesses, and a notary cannot replace them. Adding a notary seal does no harm, but the document is not valid without the witnesses. Read the form’s witness section carefully, because it explains who may not serve, and choose two adults who meet those conditions.' },
  ],
  related: ['durable-power-of-attorney', 'advance-directive-form', 'power-of-attorney-florida', 'power-of-attorney-north-carolina'],
});
