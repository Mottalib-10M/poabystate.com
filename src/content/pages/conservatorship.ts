import { definePage } from '../../lib/page-types';
import { STATES } from '../../lib/engine/poa';
import { n } from '../../lib/blocks';
export default definePage({
  id: 'conservatorship', group: 'guardianship', order: 310, slug: 'conservatorship',
  nav: 'Conservatorship', card: 'Court-supervised control of money and property: when, how, and what it costs.',
  title: 'Conservatorship 2026: Money, Property and Court Oversight',
  description: 'Conservatorship in 2026: when a court puts someone in charge of an adult\'s money and property, how the bond and yearly accounts work, and what it costs.',
  h1: 'Conservatorship: court control of an adult’s money',
  intro: `A <strong>conservatorship</strong> puts a court-appointed conservator in charge of an adult’s money and property. ${n(STATES.filter((s) => /conservat/.test(s.g.term)).length)} states use the word in their statute, often next to guardianship of the person.`,
  resume: `The word conservatorship covers two different things depending on the state. In most states that follow the Uniform Probate Code or the newer Uniform Guardianship, Conservatorship and Other Protective Arrangements Act, a conservator manages property and a guardian handles personal decisions. In California, conservatorship is the adult proceeding for both: a conservator of the person and a conservator of the estate, plus the separate LPS conservatorship for serious mental illness. Connecticut and Tennessee also use conservatorship for adults. A conservator takes possession of assets, pays bills, invests prudently, often posts a bond, and files an inventory and periodic accountings with the court. Large transactions, like selling a house, usually need court approval. All this oversight is the reason a durable power of attorney, signed in time, is far cheaper.`,
  tool: 'route', toolDefaults: { need: 1 }, toolLocked: ['need'],
  body: (h) => `
<h2>What a conservator does</h2>
<ul><li>Files an inventory of the assets within the deadline set by the court.</li><li>Collects income and benefits, pays bills and taxes.</li><li>Invests under the prudent investor rule; keeps funds separate.</li><li>Asks court approval for sales of real estate, gifts and other major acts.</li><li>Files accountings, often yearly, and may be paid reasonable fees approved by the court.</li></ul>
<h2>Conservatorship versus guardianship</h2>
<p>Where both words exist, the conservator handles property and the guardian handles the person; one person can hold both roles. Read ${h.a('guardianship-and-conservatorship', 'guardianship and conservatorship')} for the combined process, and ${h.a('lps-conservatorship', 'LPS conservatorship')} for California’s mental health version.</p>
<h2>The bond</h2>
<p>Courts often require a surety bond equal to the liquid assets, so that the estate is protected against loss. The premium is paid yearly from the estate; the calculator includes it. Placing funds in a restricted account can reduce or replace the bond in many courts.</p>
${h.mini('valid', { title: 'Could an existing power of attorney avoid this?' })}
<h2>Avoiding conservatorship</h2>
<p>A durable financial power of attorney, a funded revocable trust, and joint or payable-on-death accounts usually make a conservatorship unnecessary. They must be put in place while the person can still sign.</p>`,
  faqs: [
    { q: 'Who can be a conservator?', a: 'The court appoints the conservator, and it may choose an adult relative, a friend, a professional fiduciary or a public agency. Many courts give weight to a person named in the protected person’s own documents or to close family. People with certain criminal convictions, a conflict of interest, or a history of financial trouble may be disqualified. The court can also require a bond before the conservator takes control of assets.' },
    { q: 'Can a conservator sell the house?', a: 'Usually only with court approval, after notice to close relatives and other interested people, who may object. The conservator often has to show that the sale serves the protected person and that the price is fair, sometimes with an appraisal. Some states allow sales under independent powers granted in the order. Check the letters of conservatorship and ask the probate clerk before signing any listing agreement.' },
    { q: 'How do you end a conservatorship?', a: 'By court order, usually when the protected person regains capacity, dies, or a less restrictive arrangement such as a power of attorney becomes enough. The protected person, the conservator or another interested person can ask the court to end it, and medical evidence of capacity often helps. The conservator then files a final accounting and hands over the remaining property before the court grants a discharge.' },
  ],
  related: ['guardianship-and-conservatorship', 'lps-conservatorship', 'guardianship', 'power-of-attorney-revocation-form'],
  sources: [['Uniform Law Commission: Guardianship, Conservatorship and Other Protective Arrangements Act', 'https://www.uniformlaws.org/committees/community-home?CommunityKey=2eba8654-8871-4905-ad38-aabbd573911c']],
});
