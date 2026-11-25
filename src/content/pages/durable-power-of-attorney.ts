import { definePage } from '../../lib/page-types';
import { N, n, allStatesTable } from '../../lib/blocks';
import { N_STATES, STATES } from '../../lib/engine/poa';
const mustSay = () => STATES.filter((s) => !s.poa.durable).map((s) => s.name).join(', ');
export default definePage({
  id: 'durable-power-of-attorney', group: 'poa', order: 10, slug: 'durable-power-of-attorney',
  nav: 'Durable power of attorney', card: 'Does it survive dementia or a coma? The default rule of each state.',
  title: 'Durable Power of Attorney 2026: Rules in All 50 States',
  description: 'A durable power of attorney keeps working after the principal loses capacity. Which states make every POA durable by default and which need the words, 2026.',
  h1: 'Durable power of attorney: when it keeps working after incapacity',
  intro: `A <strong>durable power of attorney</strong> is one that survives the principal’s loss of capacity. In ${n(N.durable())} of the ${n(N_STATES)} jurisdictions it is durable unless it says otherwise; elsewhere the document must say so in words.`,
  resume: `The word “durable” answers one question: what happens to the agent’s authority the day the person who signed can no longer understand their own affairs. Under the old common law, an agent’s power died with the principal’s capacity, which is precisely the moment a family needs it most. Every state has since changed that rule, but in two different ways. States that adopted the Uniform Power of Attorney Act, and a few others, presume that every power of attorney is durable, so a document that says nothing keeps working. The remaining states still require a sentence such as “this power of attorney shall not be affected by subsequent disability or incapacity of the principal”. A document signed in one state and used in another is judged by the law of the state where it was signed, which is why the checker asks for that state.`,
  tool: 'valid',
  body: (h) => `
<h2>How a durable power of attorney differs from an ordinary one</h2>
<p>An ordinary, or non-durable, power of attorney is a tool for a moment: a buyer abroad who lets a friend sign closing papers, a soldier deployed for a year. It ends when the principal dies, revokes it, or loses capacity. A durable power of attorney removes only the third cause. Death still ends it, and revocation still ends it while the principal has capacity to revoke. What changes is that dementia, a stroke or a coma no longer cancel the agent’s authority. That is why estate planners almost always draft financial powers as durable: the document is meant for the day the principal cannot act.</p>
<h2>States where the words are still required</h2>
<p>Where the statute does not presume durability, a document without the durability sentence stops working on incapacity, and the family has to ask a court for a conservator. The states in our data that still require the words are: ${mustSay() || 'none'}. In those states, read the signed document and look for the sentence before relying on it.</p>
${allStatesTable(h, 'poa', 'Durable by default, and how to sign, in every state')}
<h2>Durable is not the same as springing</h2>
<p>Durability says when the power ends; a ${h.a('springing-power-of-attorney', 'springing power of attorney')} changes when it begins. A durable power can take effect at signing (the usual choice) or only when a doctor certifies incapacity. Some states, Florida among them since 2011, no longer allow new springing financial powers at all.</p>
${h.mini('valid', { title: 'Check a document after a divorce or a death' })}
<h2>What the agent of a durable power can and cannot do</h2>
<p>The agent can do what the document lists, and under the Uniform Act some acts need express words: making gifts, changing beneficiary designations, creating or amending a trust, or waiving survivorship rights. An agent must act in good faith, within the authority granted, keep records and keep the principal’s money separate. A durable power never lets the agent make health care decisions unless it is also a ${h.a('medical-power-of-attorney', 'health care power of attorney')}, which most states treat as a separate document with its own signing rule.</p>
<h2>If the document turns out not to be durable</h2>
<p>When the principal has already lost capacity and the document is not durable, nobody can repair it by signing a new one. The route is a court petition for ${h.a('conservatorship', 'conservatorship')} or guardianship of the estate, which takes weeks and costs filing and evaluation fees. That is the practical case for checking the wording while the principal can still sign a replacement.</p>`,
  faqs: [
    { q: 'Does a durable power of attorney end at death?', a: 'Yes. Every power of attorney ends when the principal dies, durable or not, and the agent’s authority ends with it. From that moment the executor named in the will, or an administrator appointed by the probate court, handles the estate. An agent who learns of the death should stop using the power, gather the account records, and pass them to the executor or administrator.' },
    { q: 'Can a durable power of attorney be revoked?', a: 'Yes, as long as the principal still has the capacity to revoke. A written revocation, notice to the agent and notice to banks and others who hold a copy are the safe steps. Signing the revocation before a notary helps prove it later. Ask the agent to return the original, and if the power was recorded for real estate, record the revocation in the same county office.' },
    { q: 'Is a durable power of attorney valid in another state?', a: 'Most states accept a power of attorney that was valid under the law of the place where it was signed, and the Uniform Power of Attorney Act states this rule clearly. Banks may still ask for an affidavit from the agent, or for their own form, before acting on it. If you move, consider signing a new power on your new state’s form to avoid delays.' },
    { q: 'What words make a power of attorney durable?', a: 'Typical wording is “This power of attorney shall not be affected by subsequent disability or incapacity of the principal, or by lapse of time.” In states that presume durability, no words are needed unless you want it to end on incapacity. Including the sentence anyway does no harm and reassures banks. A power that starts only on incapacity is a springing power, which needs its own wording.' },
  ],
  related: ['springing-power-of-attorney', 'power-of-attorney-with-dementia', 'financial-power-of-attorney', 'guardianship-vs-power-of-attorney'],
  sources: [['Uniform Law Commission: Power of Attorney Act', 'https://www.uniformlaws.org/committees/community-home?CommunityKey=b1975254-8370-4a7c-947f-e5af0d6cb07c']],
});
