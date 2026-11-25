import { definePage } from '../../lib/page-types';
import { STATES, PAGE_OF, cap, mirrorTag } from '../../lib/engine/poa';
export default definePage({
  id: 'guardianship', group: 'guardianship', order: 300, slug: 'guardianship',
  nav: 'Guardianship', card: 'Adult guardianship: the petition, the hearing, the cost and the less restrictive options.',
  title: 'Guardianship 2026: Adult Petition, Hearing and Cost by State',
  description: 'Guardianship of an adult in 2026: the petition, evaluation and hearing, the name each state uses, emergency orders and a cost estimate for the full case.',
  h1: 'Guardianship of an adult: how the court process works',
  intro: `<strong>Guardianship</strong> is the court appointment of someone to make decisions for an adult who can no longer make them and has no power of attorney that covers them. Each state names it and runs it under its own statute; the cost estimate below takes your county’s figures.`,
  resume: `Guardianship is the last resort of decision-making law. A judge removes some or all of an adult’s right to decide and gives it to a guardian, under court supervision, after a petition, notice, a medical or psychological evaluation, often a court visitor or appointed lawyer for the person, and a hearing. States now require courts to prefer the least restrictive option: a limited guardianship covering only what the person cannot do, or no guardianship at all if a power of attorney, a health care proxy, supported decision-making or a representative payee is enough. The guardian must report to the court every year and, when managing money, file accountings and often post a bond. In many states the person who manages property is called a conservator, and the guardian handles personal and medical matters.`,
  tool: 'gcost',
  body: (h) => `
<h2>Guardianship step by step</h2>
<ol><li>Petition to the probate or family court of the county where the person lives, usually on the court’s ${h.a('guardianship-forms', 'guardianship forms')}.</li><li>Medical or psychological evaluation describing what the person can and cannot do.</li><li>Personal notice to the person, and to close relatives.</li><li>Appointment of a lawyer, guardian ad litem or court visitor for the person.</li><li>Hearing, where the person may attend and object.</li><li>Order, letters of guardianship, bond if required, then yearly reports.</li></ol>
<h2>What each state calls it</h2>
${h.table(['State', 'Name in the statute', 'Statute'], STATES.map((s) => [PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name, cap(s.g.term), h.ext(s.g.url, s.g.cite + mirrorTag(s.g.url))]), 'Adult guardianship: name and statute of every state')}
<h2>Alternatives the court will ask about</h2>
<p>A durable ${h.a('financial-power-of-attorney', 'power of attorney')} and a ${h.a('medical-power-of-attorney', 'health care agent')} signed while the person still has capacity avoid guardianship entirely. Supported decision-making agreements, joint accounts, trusts and Social Security representative payees cover parts of the need. See ${h.a('guardianship-vs-power-of-attorney', 'guardianship versus power of attorney')}.</p>
${h.mini('route', { title: 'Is guardianship really needed?' })}
<h2>What guardianship costs</h2>
<p>Filing fees are set by the state or county, evaluations and court visitors are billed separately, a lawyer is common though not always required, and a bond premium recurs each year when the guardian manages money. The calculator above adds the figures you get from your court. Many courts let fees be paid from the person’s estate.</p>
<h2>Ending or changing a guardianship</h2>
<p>The person, the guardian or any interested party can ask the court to limit or end the guardianship when the person regains capacity or a less restrictive arrangement becomes possible.</p>`,
  faqs: [
    { q: 'How long does it take to get guardianship of a parent?', a: 'Often one to three months for an uncontested case, longer if relatives disagree. An emergency or temporary guardian can be appointed within days. Timing depends on the court’s calendar, how fast the medical report is ready, and whether everyone entitled to notice can be served. Filing complete forms and bringing the required evaluation to the first hearing helps avoid delays.' },
    { q: 'Can I get guardianship without a lawyer?', a: 'Many courts allow self-represented petitioners and publish forms and instructions. Contested cases and estates with property are hard without a lawyer. The person facing guardianship often has a right to a lawyer of their own, sometimes appointed by the court. If you go alone, use the court’s self-help center, read the local rules, and show why less restrictive options will not work.' },
    { q: 'Does a guardian have to report to the court?', a: 'Yes. Guardians file a yearly report on the person’s condition, and conservators or guardians of the estate file accountings. Reports usually describe where the person lives, their health and care, and how often the guardian visits. Accountings list money received and spent, backed by statements and receipts. Missing a deadline can lead to court sanctions or removal, so keep records all year.' },
  ],
  related: ['guardianship-vs-power-of-attorney', 'temporary-guardianship', 'guardianship-forms', 'conservatorship'],
  sources: [['Consumer Financial Protection Bureau: guides for court-appointed guardians of property', 'https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/']],
});
