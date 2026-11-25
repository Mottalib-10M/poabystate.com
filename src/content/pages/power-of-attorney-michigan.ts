import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('MI');
export default statePage({
  id: 'power-of-attorney-michigan', code: 'MI', order: 500, nav: 'Michigan', card: 'The 2024 uniform act, notary or two witnesses, and the patient advocate designation.',
  title: 'Power of Attorney Michigan 2026: Uniform Act Since July 2024',
  description: 'Power of attorney in Michigan for 2026: the Uniform Act in force since July 2024, notary or two witnesses, the statutory form and patient advocate rules.',
  h1: 'Power of attorney in Michigan',
  intro: `A <strong>power of attorney in Michigan</strong> signed since July 1, 2024 falls under the Uniform Power of Attorney Act and needs ${signLabel(s.poa.sign)} (${s.poa.cite}). Health care uses a patient advocate designation instead.`,
  resume: `Michigan adopted the Uniform Power of Attorney Act in 2023, effective July 1, 2024, replacing the durable power of attorney sections of the Estates and Protected Individuals Code. A power is durable by default, may be signed before a notary or two witnesses who are not the agent, and comes with a statutory form. Powers signed before July 1, 2024 under the old law stay valid. Michigan’s health care document is unusual in name and process: the patient advocate designation, under MCL 700.5506 to 700.5515, must be accepted in writing by the patient advocate before acting, and takes effect only when the attending physician and another physician or psychologist determine that the patient cannot participate in medical decisions. Guardianship and conservatorship are handled in probate court under Article V of the same code.`,
  before: (h) => `
<h2>Michigan powers signed before July 2024</h2>
<p>A durable power signed under the old MCL 700.5501 remains valid; agents should keep the acknowledgment they signed then. New documents should follow the uniform act and its statutory form.</p>
<h2>Banks under the new act</h2>
<p>Michigan banks may ask for the agent’s certification or an opinion of counsel, then must accept or explain within the statutory period.</p>`,
  after: (h) => `
<h2>Patient advocate designation in Michigan</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}; witnesses cannot be family members, heirs, your doctor or staff of your insurer or facility. The advocate must sign an acceptance. Michigan has no living will statute, so wishes go into the designation. When no one can act, see ${h.a('guardianship', 'guardianship')}.</p>`,
  faqs: [
    { q: 'Is my old Michigan durable power of attorney still valid?', a: 'Yes. Powers properly signed before July 1, 2024 remain valid under the new act, so the agent can keep using them. Some banks may ask questions about older documents they have not seen before. If the principal still has capacity, signing the new statutory form can make dealings smoother, and it is durable by default unless the document says otherwise.' },
    { q: 'When does a Michigan patient advocate start acting?', a: 'Only after the attending physician and another physician or psychologist determine that the patient cannot participate in medical treatment decisions. The patient advocate must also have signed a written acceptance before acting. Until both steps happen, the patient makes their own choices. Keep the signed acceptance with the designation, and give copies to the doctor and hospital in advance.' },
    { q: 'Can my spouse witness my Michigan patient advocate designation?', a: 'No. A spouse cannot witness a patient advocate designation, and neither can close relatives or people who would inherit from you. Choose two adults with no family or financial tie to you, such as friends or neighbors, and have them watch you sign. Employees of your health facility may also be barred, so check before asking staff at a hospital or nursing home.' },
  ],
  related: ['durable-power-of-attorney', 'medical-power-of-attorney', 'living-will', 'power-of-attorney-ohio'],
});
