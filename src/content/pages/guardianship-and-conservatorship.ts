import { definePage } from '../../lib/page-types';
import { STATES, cap } from '../../lib/engine/poa';
import { n } from '../../lib/blocks';
export default definePage({
  id: 'guardianship-and-conservatorship', group: 'guardianship', order: 330, slug: 'guardianship-and-conservatorship',
  nav: 'Guardianship and conservatorship', card: 'Person and property: how states split the two roles, and the uniform act behind it.',
  title: 'Guardianship and Conservatorship 2026: Person vs Property',
  description: 'Guardianship and conservatorship in 2026: how states split decisions on the person and the property, the uniform act behind it, and what each role does.',
  h1: 'Guardianship and conservatorship: the person and the property',
  intro: `<strong>Guardianship and conservatorship</strong> split one protective case in two: decisions about the person, and management of property. ${n(STATES.filter((s) => / and /.test(s.g.term)).length)} states name both roles in their statute.`,
  resume: `The split between guardian and conservator comes from the Uniform Probate Code and its successor, the 2017 Uniform Guardianship, Conservatorship and Other Protective Arrangements Act. The guardian decides where the person lives, consents to medical care, arranges services and stays in contact; the conservator takes charge of money and property and accounts for it. The same person can hold both roles, or the court can appoint a relative as guardian and a professional fiduciary as conservator. Other states use different words for the same split, such as guardian of the person and guardian of the estate or property, while California uses conservator for both and Louisiana uses interdiction and curatorship. Whatever the label, modern statutes require a person-centered plan, the least restrictive order, and limits written into the order.`,
  tool: 'route', toolLink: ['Check whether a power of attorney or a court fits your family', '/en/guardianship-vs-power-of-attorney/?need=3'],
  body: (h) => `
<h2>Guardianship and conservatorship: who does what</h2>
${h.table(['', 'Guardian (person)', 'Conservator (property)'], [['Decides', 'Residence, health care, services, contacts', 'Bank accounts, bills, investments, real estate'], ['Reports', 'Yearly report on condition and plan', 'Inventory and accountings'], ['Bond', 'Rare', 'Common'], ['Court approval', 'Moves to a facility, some treatments', 'Sales of real estate, gifts']], 'The two roles side by side')}
<h2>States that name both roles</h2>
<p>${STATES.filter((s) => / and /.test(s.g.term)).map((s) => s.name).join(', ')}.</p>
<h2>Other names</h2>
<p>${STATES.filter((s) => !/ and /.test(s.g.term)).map((s) => `${s.name}: ${s.g.term}`).join('; ')}.</p>
${h.mini('gcost', { title: 'Cost of opening both roles' })}
<h2>Less restrictive protective arrangements</h2>
<p>The 2017 uniform act lets courts order a single transaction or protection without a full appointment, for instance to sell one property or stop an exploiter. A durable ${h.a('durable-power-of-attorney', 'power of attorney')} signed in time remains the cheapest protection.</p>
<p>${cap('the process')} is described step by step on the ${h.a('guardianship', 'guardianship')} page; the property side on ${h.a('conservatorship', 'conservatorship')}.</p>`,
  faqs: [
    { q: 'Can one person be both guardian and conservator?', a: 'Yes, and it is common in family cases, where an adult child often handles both personal care and money. Courts may split the roles when the estate is large or the family disagrees. Splitting them adds a check, since each fiduciary sees part of the picture. The court can also pick a professional for the finances while a relative remains guardian of the person.' },
    { q: 'Is a guardian of the estate the same as a conservator?', a: 'Yes in substance: both manage property under court supervision. The name depends on the state statute, so one state says guardian of the estate where its neighbor says conservator. Whatever the title, the role usually includes an inventory, prudent investing and regular accountings. A guardian of the person, by contrast, decides about care and living arrangements, not property, and may be a different individual.' },
    { q: 'What is a protective arrangement instead of conservatorship?', a: 'A narrower court order under the 2017 uniform act, such as approving one transaction, without appointing a conservator for everything. For example, a court might authorize the sale of a house or set up a trust for one need, then close the case. It leaves the person with more control over the rest of their affairs. Not every state has adopted this act, so check with the probate court.' },
  ],
  related: ['conservatorship', 'guardianship', 'guardianship-forms', 'guardianship-vs-power-of-attorney'],
  sources: [],
});
