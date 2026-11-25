import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('NC');
export default statePage({
  id: 'power-of-attorney-north-carolina', code: 'NC', order: 430, nav: 'North Carolina', card: 'Notarized under Chapter 32C, durable by default, and a health care POA with qualified witnesses.',
  title: 'Power of Attorney North Carolina 2026: Chapter 32C Rules',
  description: 'Power of attorney in North Carolina for 2026: notary under Chapter 32C, durable by default, register of deeds for real estate, and the health care POA.',
  h1: 'Power of attorney in North Carolina',
  intro: `A <strong>power of attorney in North Carolina</strong> must be signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). Since 2018 the state follows the Uniform Power of Attorney Act, so a power is durable unless it says otherwise.`,
  resume: `North Carolina replaced its old durable power of attorney chapter with Chapter 32C, the North Carolina Uniform Power of Attorney Act, effective January 1, 2018. It departs from the uniform text on one important point: the principal’s signature must be acknowledged before a notary, not merely recommended. The Act brings the usual uniform features: durability by default, a statutory short form, a list of hot powers that need express words, protection for banks and others who accept a power in good faith, and a duty for the agent to keep records. A power used for real estate must be registered with the register of deeds in the county where the land lies before a deed signed by the agent is recorded. Health care decisions are made under a separate health care power of attorney, Chapter 32A, which still uses its own witnessing rules.`,
  before: (h) => `
<h2>Registering a North Carolina power for real estate</h2>
<p>Before the agent signs a deed, the power must be registered with the register of deeds in the county of the property. Revocation of a registered power is also registered there. Banks do not require registration, but some ask for an agent’s certification.</p>
<h2>Powers that need express words</h2>
<p>Gifts, creation or change of trusts, beneficiary changes and similar acts need specific grants under Chapter 32C. The statutory short form lists them with lines to initial; a general grant of “all powers” does not cover them.</p>`,
  after: (h) => `
<h2>Health care power of attorney in North Carolina</h2>
<p>The ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. The witnesses must be “qualified”: not related within the third degree, not heirs, not creditors and not your doctor or the staff of your facility. A separate advance directive for a natural death, North Carolina’s living will, follows similar rules. Court appointments run through the clerk of superior court under Chapter 35A: see ${h.a('guardianship', 'guardianship')}.</p>`,
  faqs: [
    { q: 'Is a North Carolina power of attorney durable?', a: 'Yes, unless it says it ends on incapacity. Chapter 32C, in force since January 1, 2018, presumes durability, so the agent can keep acting after the principal loses capacity, which is usually the whole point. Powers signed before 2018 under the old chapter may follow different rules, so read older documents closely. The principal’s signature must still be acknowledged before a notary for the power to be valid.' },
    { q: 'Who hears guardianship cases in North Carolina?', a: 'The clerk of superior court in the county where the person lives hears the case under Chapter 35A. In North Carolina the clerk, not a judge, decides incompetency and guardianship matters at first instance, and a party who disagrees can appeal to a superior court judge. Contact the clerk’s office in that county for petition forms and filing steps. A valid power of attorney can often make the case unnecessary.' },
    { q: 'Do North Carolina banks have to accept a power of attorney?', a: 'Under Chapter 32C a bank may ask for an agent’s certification of facts or an opinion of counsel, but it cannot refuse a valid power without a reason the statute allows. A bank that accepts a power in good faith is protected. In practice, bring the original notarized document, offer the certification up front, and ask for any refusal in writing so you know exactly what to fix.' },
  ],
  related: ['durable-power-of-attorney', 'medical-power-of-attorney', 'guardianship', 'power-of-attorney-virginia'],
});
