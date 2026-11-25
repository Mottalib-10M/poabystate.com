import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'how-to-get-power-of-attorney', group: 'poa', order: 20, slug: 'how-to-get-power-of-attorney',
  nav: 'How to get power of attorney', card: 'Five steps, the state’s form and what signing costs, without a lawyer for a simple case.',
  title: 'Power of Attorney: How to Get One in 2026, Steps and Cost',
  description: 'How to get power of attorney in 2026: choose the agent, fill in your state form, sign before the right witnesses or notary, and estimate what signing costs.',
  h1: 'How to get power of attorney, step by step',
  intro: `<strong>How to get power of attorney</strong>: the person who wants help signs the document; you cannot sign it for them. In ${n(N.poaNotary())} of the ${n(N_STATES)} jurisdictions a notary is required, and the checker below gives the cost of the signing.`,
  resume: `People often ask how to “get” power of attorney over a parent, as if it were something an office issues. It is the reverse: power of attorney is given by the principal, the person whose affairs will be handled, to an agent they choose. Nobody can apply for it on someone else’s behalf, and no court is involved while the principal can still understand and sign. The steps are always the same: choose the agent and a backup, choose the powers, fill in a form that follows the state’s statute, sign it with the notary or witnesses the statute requires, then hand copies to the agent and to the banks that will rely on it. If the principal can no longer understand what they are signing, a power of attorney is no longer possible and the family must ask a court for guardianship or conservatorship instead.`,
  tool: 'diy',
  body: (h) => `
<h2>Step 1: check that the principal can still sign</h2>
<p>Capacity to sign a power of attorney means understanding what the document does, who the agent is and roughly what property is involved. A diagnosis of dementia does not by itself remove that capacity. If there is doubt, ask the doctor to examine the principal close to the signing date and note the result in the medical record; it is the best protection if a relative later challenges the document. If capacity is gone, read ${h.a('guardianship-vs-power-of-attorney', 'guardianship versus power of attorney')}.</p>
<h2>Step 2: pick the agent, a successor and the powers</h2>
<p>The agent should be someone organized and trusted with money, ideally living nearby. Naming a successor agent avoids a court case if the first agent dies or resigns. Then decide the scope: a ${h.a('general-power-of-attorney-form', 'general power')} over all financial matters, or a ${h.a('limited-power-of-attorney', 'limited power')} for one sale or one account. Health decisions go in a separate ${h.a('medical-power-of-attorney', 'medical power of attorney')} in most states.</p>
<h2>Step 3: use the state’s form</h2>
<p>${n(N.statForm())} jurisdictions print a statutory form in their code. A statutory form has one big advantage: banks in that state know it, and several statutes penalize a third party that refuses a valid statutory form without a reason. Where the state has no form, a lawyer’s draft or a careful template that follows the statute does the same job.</p>
<h2>How to get power of attorney signed correctly</h2>
<p>This is where most homemade documents fail. Some states want a notary, some two witnesses, some both, and the witnesses usually cannot be the agent or the agent’s spouse. The signing checker on the ${h.a('does-power-of-attorney-need-to-be-notarized', 'notary page')} gives your state’s rule; the cost calculator above adds what the signing will cost you.</p>
${h.mini('sign', { title: 'Your state’s signing rule' })}
<h2>Step 5: after the signing</h2>
<p>Give the original or a certified copy to the agent, keep the original somewhere the agent can reach, and bring copies to the bank, the brokerage and the pension plan: many institutions want to review the document before the day it is needed. If the agent will sign real estate deeds, the power usually has to be recorded with the county recorder where the property sits.</p>
<h2>What it costs</h2>
<p>Statutory forms are free on state websites. The notary fee is set by state law per signature, and many banks notarize free for their customers. A lawyer’s flat fee for a power of attorney and a health care directive is optional for a simple family situation and useful when there is a business, real estate in several states or tension in the family.</p>`,
  faqs: [
    { q: 'Can I get power of attorney for my mother without her signature?', a: 'No. A power of attorney can only come from the person who will be represented, so your mother must sign it herself while she understands what it does. A relative cannot sign in her place, and a doctor’s letter does not change that. If her memory or judgment has already declined too far for her to grasp the document, the family must petition the court for guardianship or conservatorship instead.' },
    { q: 'Do I need a lawyer to make a power of attorney?', a: 'No state requires one. A statutory form, filled in carefully and signed with the notary or witnesses your state demands, is fully valid on its own. Paying for advice still makes sense when the estate is large or complex, when there is a blended family, when relatives may challenge the document, or when you want custom powers such as gifting or trust changes.' },
    { q: 'How long does it take to set up a power of attorney?', a: 'It can be done in a single day. Fill in the form, then sign it in front of the notary or witnesses your state requires; many banks and shipping stores offer notary service. The slower part often comes afterwards, because banks and brokers may spend a few more days reviewing the document before they register the agent on the account and let them act.' },
    { q: 'Where do I file a power of attorney once it is signed?', a: 'Nowhere, in most cases. There is no central registry where a financial power of attorney must be filed. The main exception is real estate: when the agent will sell, buy or mortgage property, the county recorder where the land sits usually needs a recorded copy. Otherwise, keep the original in a safe place, give copies to the agent, and let each bank keep one on file.' },
  ],
  related: ['does-power-of-attorney-need-to-be-notarized', 'general-power-of-attorney-form', 'durable-power-of-attorney', 'power-of-attorney-with-dementia'],
  sources: [['Consumer Financial Protection Bureau: managing someone else’s money', 'https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/']],
});
