import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'guardianship-vs-power-of-attorney', group: 'guardianship', order: 360, slug: 'guardianship-vs-power-of-attorney',
  nav: 'Guardianship vs power of attorney', card: 'Who chooses, who oversees, what it costs: the two routes compared.',
  title: 'Guardianship vs Power of Attorney 2026: Which One Fits You',
  description: 'Guardianship vs power of attorney in 2026: who picks the decision-maker, court oversight, cost and speed, which one prevails, and what to do as capacity fades.',
  h1: 'Guardianship vs power of attorney: which one fits?',
  intro: `<strong>Guardianship vs power of attorney</strong> comes down to one question: can the person still sign? If yes, a power of attorney is private and cheap; in ${n(N.durable())} of ${n(N_STATES)} jurisdictions it even stays in force through incapacity without saying so. If no, only a court can appoint a guardian.`,
  resume: `Both arrangements give one person authority to decide for another, but they are opposites in almost every respect. A power of attorney is chosen by the principal, signed in an afternoon, costs little, and works without a judge; the agent answers to the principal and, if abused, to a court only when someone complains. Guardianship is imposed by a court on a person who can no longer decide, after a petition, evaluation and hearing; it costs court fees, evaluation fees and often lawyers; it is public, supervised, reported on yearly, and the guardian may be someone the person would never have picked. A guardianship can override or suspend an existing power of attorney if the agent is failing. The practical lesson is simple: sign the documents while you can, and they will usually keep your family out of court.`,
  tool: 'route',
  body: (h) => `
<h2>Guardianship vs power of attorney side by side</h2>
${h.table(['', 'Power of attorney', 'Guardianship'], [['Who chooses', 'The principal', 'The court'], ['When possible', 'While the principal has capacity', 'After capacity is lost'], ['Court involved', 'No', 'Yes: petition, hearing, yearly reports'], ['Speed', 'A day', 'Weeks or months; emergency in days'], ['Cost', 'Notary fee, optional lawyer', 'Filing, evaluation, lawyer, bond'], ['Privacy', 'Private', 'Public court file'], ['Ends', 'Death, revocation, end date', 'Court order or death']], 'The two routes compared')}
<h2>Which one overrides the other</h2>
<p>Under the Uniform Power of Attorney Act and most state laws, an agent is accountable to a later-appointed conservator or guardian of the estate, and the court can limit or revoke the power. Courts usually leave a working power of attorney in place, because guardianship must be the least restrictive option.</p>
<h2>When a family needs guardianship even with a power of attorney</h2>
<ul><li>The power is not ${h.a('durable-power-of-attorney', 'durable')} and the principal has lost capacity.</li><li>It covers money but not health care, and no ${h.a('medical-power-of-attorney', 'health care agent')} was named.</li><li>The agent is abusing it, or relatives are in open conflict.</li><li>A bank or care facility refuses the document and time is short.</li></ul>
${h.mini('valid', { title: 'Is the existing power still valid?' })}
<h2>The decision in practice</h2>
<p>Use the calculator at the top: it asks whether the person can sign today, what is already in place and what decisions are needed, then tells you whether to sign documents now, check capacity first, or petition for ${h.a('guardianship', 'guardianship')}.</p>`,
  faqs: [
    { q: 'Can a power of attorney prevent guardianship?', a: 'Usually yes: a durable financial power and a health care proxy signed in time cover most decisions, and courts prefer them to guardianship. The key is signing while you still have capacity, because a person who has lost it cannot sign. Choose agents you trust and name backups. Guardianship may still be needed if an agent abuses the power or no one is willing to serve.' },
    { q: 'Can a guardian revoke a power of attorney?', a: 'A guardian or conservator may be given that power by the court, and in Uniform Act states the agent must account to the conservator. Courts often leave a valid power in place when the agent is doing a good job, since that respects the principal’s own choice. A relative worried about an agent can also ask the court to review the agent’s conduct and records.' },
    { q: 'Is guardianship more expensive than power of attorney?', a: 'Much more: court fees, evaluations, often a lawyer and a yearly bond and reports, against a notary fee for a power of attorney. Guardianship also costs time, with hearings, filings and court supervision that can last for years. A power of attorney costs little to sign, and lawyer help for one is usually modest. The cheapest protection is signing the documents before a crisis.' },
  ],
  related: ['guardianship', 'power-of-attorney-with-dementia', 'durable-power-of-attorney', 'how-to-get-power-of-attorney'],
  sources: [],
});
