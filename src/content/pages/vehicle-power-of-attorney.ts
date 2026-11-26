import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'vehicle-power-of-attorney', group: 'poa', order: 110, slug: 'vehicle-power-of-attorney',
  nav: 'Vehicle power of attorney', card: 'Selling, titling or registering a car for someone else: the DMV form and the odometer rule.',
  title: 'Vehicle Power of Attorney 2026: DMV Forms and Odometer Rule',
  description: 'Vehicle power of attorney in 2026: when the DMV accepts an agent\'s signature on a car title, the federal odometer rule, state forms and how to sign them.',
  h1: 'Vehicle power of attorney: selling or titling a car for someone else',
  intro: `A <strong>vehicle power of attorney</strong> lets an agent sign a title, a registration or an odometer statement for the owner. Most motor vehicle departments publish their own short form; a general power signed before a notary, as ${n(N.poaNotary())} of the 50 states and DC require, is often accepted too.`,
  resume: `Car transactions are the most common reason people sign a limited power of attorney without realizing it: a dealer handling a trade-in, a buyer registering a car in another state, a child selling a parent’s car after the parent moved to assisted living. Motor vehicle departments want two things. First, a document they recognize, which is why most of them print a one-page power of attorney limited to vehicle matters, such as Texas Form VTR-271, California Form REG 260 or Florida Form HSMV 82053. Second, for vehicles subject to federal odometer disclosure, proof that the agent was given authority in a way that protects the buyer: federal rules require a secure power of attorney or the original title when the agent signs the mileage statement for the seller.`,
  tool: 'sign', toolLink: ['Check who must be there when you sign in your state', '/en/does-power-of-attorney-need-to-be-notarized/?doc=1'],
  body: (h) => `
<h2>When the DMV wants its own vehicle power of attorney form</h2>
<p>Use the department’s form whenever one exists: clerks are trained on it and it lists the vehicle by VIN, make and year. A general ${h.a('financial-power-of-attorney', 'financial power of attorney')} usually works as well if it mentions motor vehicles or grants all powers, but bring the original or a certified copy, not a photocopy.</p>
<h2>The odometer disclosure rule</h2>
<p>Under federal odometer regulations, the seller must disclose the mileage on the title when a covered vehicle changes hands. If the seller gives an agent power of attorney to make that statement, the power must be on a secure form issued by the state or the original title must be used, and the agent cannot be the buyer who signs the disclosure for themselves unless the rules for that case are met. Since 2021 vehicles of model year 2011 and newer are covered for twenty years.</p>
<h2>Vehicle power of attorney in practice</h2>
<ul><li>Dealer trade-in: the dealer’s title clerk will prepare the form; read it before signing.</li><li>Out-of-state registration: the new state’s DMV may accept the old state’s form, or ask for its own.</li><li>Parent in care: a durable general power covering vehicles lets the child sell the car without the parent present.</li><li>Deceased owner: a power of attorney ends at death; use the state’s small-estate or heirship affidavit instead.</li></ul>
${h.mini('valid', { title: 'Is the owner’s power still valid?', defaults: { ev: 1 } })}
<h2>Signing</h2>
<p>Most DMV forms must be signed by the owner, and many require notarization; some accept a signature alone. Bring identification for both the owner (copy) and the agent.</p>`,
  faqs: [
    { q: 'Can I sell my father’s car with a power of attorney?', a: 'Yes, if he is alive and the power covers vehicles or all financial matters. Bring the original or a certified copy, since a photocopy is often refused, and ask whether the DMV wants its own form. The odometer statement may need a secure form or the original title. If he has died, the power has ended and the estate or an heirship affidavit is used instead.' },
    { q: 'Does a vehicle power of attorney need to be notarized?', a: 'It depends on the state and the form. Many DMV forms require a notary, while some accept the owner’s signature alone; check the form’s signature block or the department’s instructions before signing. Even where it is optional, notarizing makes the document harder to question. Bring identification for the agent and a copy of the owner’s identification when you go to the counter.' },
    { q: 'Can the buyer act as the seller’s agent for the odometer statement?', a: 'Only under the specific federal conditions for secure powers of attorney. The odometer rules aim to stop a buyer from writing their own mileage figure, so the cases where a buyer can sign for the seller are narrow and tied to state-issued forms. In most private sales, the seller signs the title personally. If that is impossible, ask the DMV which secure form it issues.' },
  ],
  related: ['limited-power-of-attorney', 'financial-power-of-attorney', 'power-of-attorney-texas', 'power-of-attorney-florida'],
  sources: [['NHTSA: odometer disclosure requirements (49 CFR part 580)', 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-580']],
});
