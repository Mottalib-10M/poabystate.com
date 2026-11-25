import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('AZ');
export default statePage({
  id: 'power-of-attorney-arizona', code: 'AZ', order: 510, nav: 'Arizona', card: 'A notary and one witness for both documents, and free forms from the Attorney General.',
  title: 'Power of Attorney Arizona 2026: Notary Plus One Witness',
  description: 'Power of attorney in Arizona for 2026: a notary plus one witness under A.R.S. 14-5501, the durability wording, free state forms and the health care POA.',
  h1: 'Power of attorney in Arizona',
  intro: `A <strong>power of attorney in Arizona</strong> needs ${signLabel(s.poa.sign)} (${s.poa.cite}), and stays in force after incapacity only if it says so. The Attorney General publishes free forms for both documents.`,
  resume: `Arizona never adopted the Uniform Power of Attorney Act; its rules sit in A.R.S. 14-5501 to 14-5507 of the probate code. A valid power must be in writing, signed by the principal in front of a notary and one adult witness who is not the agent, the agent’s spouse or child, and the notary cannot be the witness. A power is durable only if it contains words such as “this power of attorney is not affected by subsequent disability or incapacity of the principal.” The agent must keep records, and the law forbids an agent from making gifts to themselves unless the document allows it. The Arizona Attorney General’s Life Care Planning packet includes free financial power of attorney, health care power of attorney, mental health power of attorney and living will forms, and Arizona keeps a free advance directive registry run by the Secretary of State.`,
  before: (h) => `
<h2>Arizona’s witness and notary in one meeting</h2>
<p>The witness must watch the principal sign and sign too; the notary then acknowledges. The witness cannot be the agent, the agent’s spouse or child, or the notary.</p>
<h2>Free forms and the registry</h2>
<p>Use the Attorney General’s Life Care Planning packet; once signed, the health care documents can be stored in the Secretary of State’s advance directive registry so hospitals can retrieve them.</p>`,
  after: (h) => `
<h2>Health care power of attorney in Arizona</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. Arizona also recognizes a mental health care power of attorney, its form of ${h.a('psychiatric-advance-directive', 'psychiatric advance directive')}. Without documents, the probate court appoints a guardian and conservator under Title 14; an emergency order has a statutory limit shown on ${h.a('temporary-guardianship', 'temporary guardianship')}.</p>`,
  faqs: [
    { q: 'Can a family member witness an Arizona power of attorney?', a: 'Not the agent, the agent’s spouse or the agent’s child. Other adults can witness, as long as they are not also the notary, because Arizona requires the notary and the witness to be different people. The witness watches the principal sign and then signs as well, so choose someone who can be found later if the document is ever questioned by a bank or a court.' },
    { q: 'Where do I get free Arizona power of attorney forms?', a: 'From the Arizona Attorney General’s Life Care Planning page. The packet includes free financial power of attorney, health care power of attorney, mental health power of attorney and living will forms. Read the instructions with each form, sign before the notary and the witness the law requires, and consider filing health documents with the free advance directive registry run by the Secretary of State.' },
    { q: 'Is an Arizona power of attorney durable?', a: 'Only if it says so. Arizona does not presume durability, so the document must state that it is not affected by the principal’s later disability or incapacity. Without those words, the agent’s authority stops when the principal loses capacity, which is usually exactly when it is needed most. Check that the sentence appears in any form you use, including older documents signed years ago.' },
  ],
  related: ['durable-power-of-attorney', 'psychiatric-advance-directive', 'medical-power-of-attorney', 'power-of-attorney-california'],
});
