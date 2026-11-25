import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('IL');
export default statePage({
  id: 'power-of-attorney-illinois', code: 'IL', order: 490, nav: 'Illinois', card: 'Statutory short forms for property and health care, each with its own witness rule.',
  title: 'Power of Attorney Illinois 2026: Short Forms and Witnesses',
  description: 'Power of attorney in Illinois for 2026: the property short form with a notary and one witness, the health care form, who cannot witness and guardianship.',
  h1: 'Power of attorney in Illinois',
  intro: `A <strong>power of attorney in Illinois</strong> for property, on the statutory short form, is signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). The health care form needs only one qualified witness.`,
  resume: `Illinois never adopted the Uniform Power of Attorney Act; its Power of Attorney Act, 755 ILCS 45, dates from 1987 and was reworked in 2011. It offers two statutory short forms, one for property and one for health care, each preceded by a long notice that the principal should read. The property form must be signed before a notary and one witness who is not the agent, a relative of the agent or the principal’s doctor or care facility owner; the notary cannot double as witness. The health care form needs one qualified adult witness. Both forms are durable unless they say otherwise. Banks in Illinois are protected when they rely in good faith on a statutory form and may ask for the agent’s certification. Court cases run through the circuit court under Article XIa of the Probate Act.`,
  before: (h) => `
<h2>Signing the Illinois property form</h2>
<ol><li>Read the notice to the principal at the top.</li><li>Strike out any category you do not grant; the form grants the rest.</li><li>Sign before a notary and one qualified witness, who signs too.</li><li>The agent signs the acceptance before acting.</li></ol>
<h2>Who cannot witness in Illinois</h2>
<p>The agent or successor agent, a relative of the principal or agent, the principal’s physician or other treating provider, and an owner or operator of the principal’s care facility.</p>`,
  after: (h) => `
<h2>Illinois health care power of attorney</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) needs ${signLabel(s.hc.sign)}, with the same disqualifications. Illinois also has a separate living will and a mental health treatment declaration, the state’s ${h.a('psychiatric-advance-directive', 'psychiatric advance directive')}.</p>`,
  faqs: [
    { q: 'Does an Illinois power of attorney need to be notarized?', a: 'The statutory short form for property does: it must be signed before a notary and one witness, and the notary cannot also act as the witness. That witness cannot be the agent, a relative of the agent, or the principal’s doctor or care facility owner. The health care form is different and needs only one qualified adult witness, with no notary required.' },
    { q: 'Can a nurse witness an Illinois health care power of attorney?', a: 'Not if she is your treating provider or a relative of one. An unrelated nurse who does not care for you can usually serve as the single qualified adult witness the health care form requires. The witness confirms that you signed willingly and appeared to understand the document. If you are in a facility, ask whether its own policies allow staff to witness.' },
    { q: 'Is the Illinois short form durable?', a: 'Yes. Both Illinois statutory short forms are durable unless the principal writes in an end date or another limit. That means the agent’s authority continues if the principal later loses capacity, which is usually the reason for signing one. If you want the power to stop at a certain time or event, state it clearly in the space the form provides for limits.' },
  ],
  related: ['medical-power-of-attorney', 'financial-power-of-attorney', 'psychiatric-advance-directive', 'power-of-attorney-michigan'],
});
