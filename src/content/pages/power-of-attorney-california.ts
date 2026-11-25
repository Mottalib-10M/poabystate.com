import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('CA');
export default statePage({
  id: 'power-of-attorney-california', code: 'CA', order: 410, nav: 'California', card: 'The Uniform Statutory Form, notary or two witnesses, and the advance health care directive.',
  title: 'CA Power of Attorney Form 2026: Statutory Form, Notary Rule',
  description: 'California power of attorney form for 2026: the statutory form of Probate Code 4401, a notary or two witnesses, durability and the health care directive.',
  h1: 'California power of attorney form',
  intro: `A <strong>CA power of attorney form</strong> is valid when signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). The free Uniform Statutory Form in Probate Code section 4401 is the usual choice; durability needs the wording of section 4124.`,
  resume: `California’s Power of Attorney Law, in Division 4.5 of the Probate Code, gives two routes. The Uniform Statutory Form Power of Attorney, printed in section 4401, lets the principal initial subjects such as real property, banking, retirement plans and tax matters, and it already says it is durable. A custom power drafted by a lawyer works too, but must contain durability language if it is to survive incapacity. Either way, the principal signs before a notary or before two adult witnesses; for real estate the county recorder will insist on a notary acknowledgment. California keeps health care entirely separate: the advance health care directive of Probate Code sections 4670 and following names an agent and records instructions in one document, with stricter witness rules, and a skilled nursing facility resident needs the long-term care ombudsman as one witness.`,
  before: (h) => `
<h2>Using the CA power of attorney form</h2>
<p>Initial each subject you grant, or the line granting all of them; strike nothing out. Name a successor agent. The form includes a section for special instructions, where you can limit gifts or add powers. Recording is needed only for real estate, with the recorder of the county where the property sits.</p>
<h2>Notary or witnesses in California</h2>
<p>California accepts either. Witnesses must be adults and cannot be the agent; in practice a notary is the safer choice because banks, title companies and recorders expect it.</p>`,
  after: (h) => `
<h2>Advance health care directive in California</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. Witnesses cannot be your agent or your health care provider, and one must be neither related to you nor an heir. The Attorney General publishes the form free. When nobody holds authority, California uses ${h.a('conservatorship', 'conservatorship')} of the person or estate, and for serious mental illness the ${h.a('lps-conservatorship', 'LPS conservatorship')}.</p>`,
  faqs: [
    { q: 'Where can I get a California power of attorney form for free?', a: 'The Uniform Statutory Form is printed in Probate Code section 4401, and courts, legal aid offices and law libraries publish copies. No account or payment is needed. The form lets you initial the subjects you want to grant, such as real property, banking or tax matters, and it already states that it is durable. Sign it before a notary or two adult witnesses.' },
    { q: 'Does a California power of attorney need to be recorded?', a: 'Only when it will be used for real estate. It is then recorded with the county recorder where the property is located, and the recorder accepts it only with a notary acknowledgment. For banking, investments or tax matters, no recording is needed; the agent simply presents the document to the institution. Keep the original safe, since some institutions want to see it.' },
    { q: 'Can a California agent sign for a medical decision?', a: 'Not under a financial power of attorney. Health care decisions in California require a separate advance health care directive, which names an agent and records treatment wishes in one document under Probate Code sections 4670 and following. It has stricter witness rules, and a resident of a skilled nursing facility needs the long-term care ombudsman as one witness. The same person can be named in both documents.' },
  ],
  related: ['general-power-of-attorney-form', 'lps-conservatorship', 'advance-directive-form', 'power-of-attorney-arizona'],
});
