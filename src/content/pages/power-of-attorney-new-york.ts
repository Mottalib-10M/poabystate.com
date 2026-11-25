import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('NY');
export default statePage({
  id: 'power-of-attorney-new-york', code: 'NY', order: 420, nav: 'New York', card: 'The statutory short form after the 2021 reform, two witnesses plus a notary.',
  title: 'Power of Attorney New York 2026: Short Form After the Reform',
  description: 'Power of attorney in New York for 2026: the short form after the 2021 reform, a notary plus two witnesses, the agent\'s signature and health care proxy rules.',
  h1: 'Power of attorney in New York',
  intro: `A <strong>power of attorney in New York</strong> needs ${signLabel(s.poa.sign)} (${s.poa.cite}); the notary can count as one witness. Since June 13, 2021 the statutory short form only has to substantially conform to the statute.`,
  resume: `New York’s power of attorney law, in Title 15 of Article 5 of the General Obligations Law, was simplified in 2021 after years of complaints that banks rejected forms for a missing comma. The statutory short form must now only substantially conform; the separate statutory gifts rider was abolished and gift powers moved to a modifications section; and third parties must accept a valid power within ten business days or explain their refusal, with a court able to order acceptance. Execution remains formal: the principal signs and acknowledges before a notary, two witnesses who are not agents or gift recipients sign, and the agent must also sign and have that signature acknowledged before acting. A New York power is durable unless it says otherwise. Health care is separate: the health care proxy under Public Health Law Article 29-C.`,
  before: (h) => `
<h2>Power of attorney in New York: executing the short form</h2>
<ol><li>The principal fills in agents, successor agents and initials the subjects granted.</li><li>The principal signs and acknowledges before a notary.</li><li>Two witnesses sign; the notary may be one of them, but an agent or a person receiving gifts may not.</li><li>Each agent signs the agent’s signature page and acknowledges it before a notary; this can happen later.</li></ol>
<h2>Banks must answer within ten business days</h2>
<p>Under the 2021 law, a third party presented with a properly executed statutory short form must accept it or reject it in writing with reasons within ten business days, unless it asks for an affidavit or a legal opinion. Unreasonable refusal can lead to a special proceeding, and damages.</p>`,
  after: (h) => `
<h2>Health care proxy in New York</h2>
<p>The ${h.a('health-care-proxy', 'health care proxy')} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}. New York has no living will statute, so wishes are best written into the proxy. When there is no proxy and no surrogate can act, families turn to an Article 81 ${h.a('guardianship', 'guardianship')}.</p>`,
  faqs: [
    { q: 'Is a pre-2021 New York power of attorney still valid?', a: 'Yes. A power signed under the earlier law stays valid, and the agent can keep using it. The 2021 changes apply to forms signed from June 13, 2021. An older form may still carry the abolished statutory gifts rider, which remains part of that document. If a bank hesitates over an older form, ask what it needs in writing, and consider signing a new short form while you still have capacity.' },
    { q: 'Does the agent have to sign a New York power of attorney?', a: 'Yes. Each agent signs the agent’s signature page and acknowledges that signature before a notary before taking any action. This does not have to happen on the same day as the principal signs, so an agent who lives far away can sign later. Until the acknowledged signature is in place, banks and other third parties can treat the agent as having no authority. Successor agents take the same step before they act.' },
    { q: 'Can a New York power of attorney authorize gifts?', a: 'Yes. Since 2021, gift authority goes in the modifications section of the statutory short form, which replaced the old statutory gifts rider. State clearly which gifts are allowed, to whom, and any limits. Without such wording, the agent should not make gifts. A person who will receive gifts cannot serve as a witness, so choose witnesses with care. Because gifting can affect taxes and Medicaid planning, the wording deserves careful thought.' },
  ],
  related: ['health-care-proxy', 'does-power-of-attorney-need-to-be-notarized', 'guardianship', 'power-of-attorney-pennsylvania'],
});
