import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'power-of-attorney-with-dementia', group: 'poa', order: 120, slug: 'power-of-attorney-with-dementia',
  nav: 'Power of attorney and dementia', card: 'Can someone with dementia still sign? Capacity, timing and what to do if it is too late.',
  title: 'Power of Attorney With Dementia 2026: Capacity and Timing',
  description: 'Power of attorney with dementia in 2026: when a person with dementia can still sign, how capacity is judged, what to sign first, and when court is needed.',
  h1: 'Power of attorney with dementia: is it too late?',
  intro: `A <strong>power of attorney with dementia</strong> is valid if the person understood it when signing. A diagnosis alone does not remove capacity, and in ${n(N.durable())} of the 50 states and DC the power stays in force as the illness progresses.`,
  resume: `Families often realize the need for a power of attorney right after a diagnosis of Alzheimer’s disease or another dementia, and wonder whether it is already too late. The law asks a narrow question: at the moment of signing, did the person understand the nature of the document, what powers it gives, who the agent is and, broadly, what property is involved? People in the early and middle stages of dementia often can, especially on good days and with time to explain. A diagnosis is not a finding of incapacity. What matters is to sign as early as possible, to have the person’s capacity assessed and noted, ideally by the treating physician near the signing date, and to make sure the document is durable so that it keeps working as the illness advances.`,
  tool: 'route', toolDefaults: { need: 3 }, toolLocked: ['need'],
  body: (h) => `
<h2>Signing a power of attorney with dementia: capacity on the day</h2>
<p>Capacity for a power of attorney is usually judged like capacity for a contract, a higher bar than for a will in many states. Choose a morning or a time of day when the person is at their best, explain the document in plain words, let them say who they want as agent, and avoid having the future agent lead the conversation. A lawyer or notary who meets the person alone for a few minutes adds weight.</p>
<h2>Documenting capacity</h2>
<ul><li>A short letter or chart note from the physician stating that the person understands the nature and effect of a power of attorney.</li><li>A cognitive test score is useful context, but not a legal test.</li><li>Witnesses who are not family, who can later say the person knew what they were signing.</li></ul>
<h2>Make it durable, and add health care</h2>
<p>A power that ends on incapacity is useless here. Check that it is ${h.a('durable-power-of-attorney', 'durable')} under your state’s rule, and sign a ${h.a('medical-power-of-attorney', 'medical power of attorney')} and a ${h.a('living-will', 'living will')} at the same sitting, while capacity allows.</p>
${h.mini('valid', { title: 'Will the document keep working as dementia progresses?' })}
<h2>When it is too late</h2>
<p>If the person can no longer understand, nobody can sign for them, and a document signed anyway can be voided and expose the agent to liability. The route is a court petition for ${h.a('guardianship', 'guardianship')} or ${h.a('conservatorship', 'conservatorship')}, ideally limited to what is needed. Some states offer supported decision-making agreements for people who can still decide with help.</p>
<h2>Protecting against abuse</h2>
<p>People with dementia are frequent targets of financial exploitation, sometimes by agents. Name a successor agent, ask the agent to share account statements with another relative, and remember that banks must report suspected elder financial abuse in many states.</p>`,
  faqs: [
    { q: 'Can a person with Alzheimer’s sign a power of attorney?', a: 'Yes, if at signing they understand what the document does, what powers it gives and whom they are appointing. A diagnosis alone does not remove capacity, and early-stage patients often can sign, especially at their best time of day. Document it with a doctor’s note written near the signing date, and let the person speak with the lawyer or notary without the future agent leading.' },
    { q: 'Can a power of attorney signed before dementia be challenged later?', a: 'It can be challenged for lack of capacity or undue influence, often by a relative who disagrees with the agent’s choices. A document signed before any decline, with proper formalities, is hard to set aside. A physician’s note, independent witnesses and a lawyer who met the person alone all strengthen it. Keep a record of how the signing went in case questions arise years later.' },
    { q: 'What if my parent with dementia refuses to sign?', a: 'You cannot sign for them, and nobody else can sign in their place. If they still have capacity, the refusal is their choice; try again on a calmer day and let them pick the agent. If they lack capacity and decisions must be made, a court can appoint a guardian or conservator. Ask for an order limited to what is actually needed.' },
  ],
  related: ['durable-power-of-attorney', 'guardianship-vs-power-of-attorney', 'guardianship', 'springing-power-of-attorney'],
  sources: [['National Institute on Aging: legal and financial planning for people with dementia', 'https://www.nia.nih.gov/health/legal-and-financial-planning/legal-and-financial-planning-people-dementia']],
});
