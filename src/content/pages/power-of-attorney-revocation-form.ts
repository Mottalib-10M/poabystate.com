import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'power-of-attorney-revocation-form', group: 'poa', order: 90, slug: 'power-of-attorney-revocation-form',
  nav: 'Revoking a power of attorney', card: 'The revocation letter, who must receive it, and when a recorded power must be cleared.',
  title: 'Power of Attorney Revocation Form 2026: How to Revoke It',
  description: 'Power of attorney revocation form for 2026: how to revoke in writing, who must be told, recording for real estate, and whether an old document still works.',
  h1: 'Power of attorney revocation: how to cancel it properly',
  intro: `A <strong>power of attorney revocation form</strong> is a signed statement that ends the agent’s authority. The principal must still have capacity to sign it; a notary is not demanded by most statutes, but in ${n(N.poaNotary())} of the 50 states and DC the original needed one, and so should the revocation.`,
  resume: `Revoking a power of attorney takes more than tearing up the original. Copies are in the agent’s hands, at the bank, with the brokerage or recorded with the county, and each of these holders may keep relying on the document until it learns that it was revoked. Most state laws protect a third party who acts in good faith without knowledge of the revocation, so the burden is on the principal to spread the news. The safe sequence is: sign a written revocation that identifies the original document by date and agent; have it notarized; deliver it to the agent with a request to return the original and copies; send it to every institution that has seen the power; and, if the power was recorded to sell or mortgage real estate, record the revocation in the same county.`,
  tool: 'valid', toolDefaults: { ev: 3 }, toolLocked: ['ev'],
  body: (h) => `
<h2>What a revocation form says</h2>
<ul><li>The principal’s full name and address.</li><li>The power being revoked: its date, the agent’s name and, if recorded, the book and page or instrument number.</li><li>A plain statement: “I revoke this power of attorney and all authority granted under it.”</li><li>Whether a new power of attorney replaces it.</li><li>The date, signature and notary acknowledgment.</li></ul>
<h2>Who must receive the power of attorney revocation</h2>
<p>The agent, every successor agent, and every bank, broker, insurer, pension plan, care facility and government office that has a copy. Send it by a method that leaves a trace: certified mail or a signed receipt. For real estate, record it with the county recorder of each county where the original was recorded.</p>
<h2>Events that end a power without a form</h2>
<p>Death of the principal, an end date or completed task written in the document, a court order, and, in states that follow the Uniform Power of Attorney Act, divorce or annulment when the agent is the spouse, unless the document says otherwise. A non-durable power also ends on incapacity. The calculator above tests each of these events in your state.</p>
${h.mini('valid', { title: 'Does a divorce end it in your state?', defaults: { ev: 5 } })}
<h2>When the agent will not give the power back</h2>
<p>The revocation is effective once the principal signs it; the agent does not have to agree. If the agent keeps acting, notify institutions immediately, ask the bank to freeze the agent’s access, and, if money is missing, contact adult protective services or the police. Courts can order an accounting under the state’s power of attorney statute.</p>
<h2>Revoking after the principal lost capacity</h2>
<p>A principal without capacity cannot revoke. A family member who believes the agent is abusing the power can petition the court, which may suspend the agent or appoint a ${h.a('conservatorship', 'conservator')} with power to revoke.</p>`,
  faqs: [
    { q: 'Does a new power of attorney automatically revoke the old one?', a: 'Not always. Under the Uniform Power of Attorney Act, a new power does not revoke an earlier one unless it says so. Both may stay in force, leaving two agents able to act. To avoid confusion, write a clear revocation clause into the new document. Then send a separate notice to the old agent and to every institution that holds a copy of the earlier power.' },
    { q: 'Can I revoke a power of attorney by phone?', a: 'A spoken revocation may be valid in some situations, but it is very hard to prove later. A bank that never hears of it can keep relying on the power in good faith. Put the revocation in writing, sign it before a notary, and deliver it to the agent and to every institution holding a copy. Certified mail or a signed receipt gives you proof of delivery.' },
    { q: 'How do I remove a recorded power of attorney from land records?', a: 'Record the signed and notarized revocation with the same county recorder where the original power was recorded. Identify the original by its date, the agent’s name and its book and page or instrument number. If the power was recorded in more than one county, record the revocation in each. Fees are set by the county per page, so call the recorder first, and keep a recorded copy.' },
  ],
  related: ['durable-power-of-attorney', 'does-power-of-attorney-need-to-be-notarized', 'limited-power-of-attorney', 'conservatorship'],
  sources: [],
});
