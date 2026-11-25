import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('PA');
export default statePage({
  id: 'power-of-attorney-pennsylvania', code: 'PA', order: 450, nav: 'Pennsylvania', card: 'Notary plus two witnesses, the signed notice and the agent’s acknowledgment.',
  title: 'Power of Attorney Pennsylvania 2026: Notice, Notary, Witness',
  description: 'Power of attorney in Pennsylvania for 2026: a notary and two witnesses under 20 Pa.C.S. 5601, the signed notice, the agent\'s acknowledgment, health care.',
  h1: 'Power of attorney in Pennsylvania',
  intro: `A <strong>power of attorney in Pennsylvania</strong> needs ${signLabel(s.poa.sign)} (${s.poa.cite}), plus a signed notice at the front and the agent’s signed acknowledgment before acting.`,
  resume: `Pennsylvania tightened its power of attorney law with Act 95 of 2014, effective for powers signed from January 1, 2015, after years of reports of agents emptying elderly principals’ accounts. A Pennsylvania power is valid only if it is dated and signed, acknowledged before a notary, and witnessed by two adults who are neither the agent nor the notary. It must open with a statutory notice, signed by the principal, warning in plain words what the document allows; and the agent may not act until signing an acknowledgment of the agent’s duties. The law borrowed several features from the Uniform Act, such as protection for third parties who accept a power in good faith and the requirement of express words for gifts and other hot powers, but Pennsylvania has not adopted the Uniform Act itself, and it has no statutory form.`,
  before: (h) => `
<h2>The three signatures a Pennsylvania power needs</h2>
<ol><li>The principal signs the notice at the beginning of the document.</li><li>The principal signs the power before a notary and two qualified witnesses.</li><li>The agent signs the acknowledgment of duties before acting, attached to the document.</li></ol>
<h2>Who can witness</h2>
<p>Two adults who are not the agent, not the notary and not a person signing for the principal. Pennsylvania counties record powers used for real estate with the recorder of deeds.</p>`,
  after: (h) => `
<h2>Health care power of attorney in Pennsylvania</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. A living will under section 5442 follows the same rule. Guardianship of incapacitated adults, in the orphans’ court division, is governed by Chapter 55; an emergency guardian is appointed for a very short period, which our ${h.a('temporary-guardianship', 'temporary guardianship')} page dates.</p>`,
  faqs: [
    { q: 'Can the notary be a witness to a Pennsylvania power of attorney?', a: 'No. Pennsylvania requires two adult witnesses in addition to the notary, and neither witness may be the notary or the agent. A person signing on the principal’s behalf cannot witness either. Many law offices use two staff members with no stake in the document. Arrange for both witnesses to watch the principal sign, and check that their names and signatures are legible on the page.' },
    { q: 'What happens if the agent never signed the acknowledgment?', a: 'The agent has no authority to act until the acknowledgment of duties is signed and attached to the power. Banks and other institutions will ask to see it. If the principal’s part was done correctly, the fix is simple: the agent signs the acknowledgment now and attaches it. Anything the agent did before signing may be questioned, so review those transactions carefully.' },
    { q: 'Is a Pennsylvania power of attorney durable?', a: 'Yes, unless the document says it ends on incapacity. The statutory notice the principal signs at the front of the document warns of that, so the principal knows the agent may keep acting after a loss of capacity. Read the notice slowly before signing. If you want the power to stop when you become incapacitated, the document must say so in clear words.' },
  ],
  related: ['does-power-of-attorney-need-to-be-notarized', 'financial-power-of-attorney', 'temporary-guardianship', 'power-of-attorney-new-york'],
});
