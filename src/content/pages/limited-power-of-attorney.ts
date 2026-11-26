import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'limited-power-of-attorney', group: 'poa', order: 60, slug: 'limited-power-of-attorney',
  nav: 'Limited power of attorney', card: 'One sale, one account, one closing: how to write a narrow power and when it ends.',
  title: 'Limited Power of Attorney 2026: One Task, One Date, by State',
  description: 'Limited power of attorney in 2026: how to restrict it to one task or one date, the signing rule of your state, and when a bank or title office asks more.',
  h1: 'Limited power of attorney: authority for one task only',
  intro: `A <strong>limited power of attorney</strong> gives an agent authority for named transactions only, such as one house closing. It is signed like any power of attorney: a notary is required in ${n(N.poaNotary())} of the 50 states and DC.`,
  resume: `A limited, or special, power of attorney is the narrowest kind. Instead of handing over every financial matter, it names the job: sign the closing documents for 12 Oak Street, sell a car, deal with one bank account while the principal is overseas, or handle a single tax matter. It ends when the job is done, on the date written in the document, or on the usual events: death, revocation or, unless it is durable, incapacity. Because the authority is narrow, a third party asked to rely on it reads it closely, and any act outside the description will be refused. The cure is precise drafting: describe the property, the account or the transaction, the price range if relevant, and an end date.`,
  tool: 'sign', toolLink: ['Check who must be there when you sign in your state', '/en/does-power-of-attorney-need-to-be-notarized/?doc=1'],
  body: (h) => `
<h2>When a limited power of attorney is the right tool</h2>
<ul><li>A real estate closing you cannot attend: the title company usually supplies or approves the form, and it must be notarized and often recorded.</li><li>Selling or registering a vehicle: most motor vehicle departments publish their own ${h.a('vehicle-power-of-attorney', 'vehicle power of attorney')} form.</li><li>A tax matter: the IRS uses ${h.a('irs-2848', 'Form 2848')}, itself a limited power.</li><li>Care of a child for a few months: a ${h.a('power-of-attorney-for-minor', 'power of attorney for a minor')} delegates parental powers for a term.</li></ul>
<h2>How to write a limited power of attorney</h2>
<p>State the principal and the agent with full names and addresses; describe the transaction precisely; list what the agent may sign; set a start and end date; say whether it survives incapacity. Under the Uniform Power of Attorney Act, a limited power can still be durable, so if the closing might happen after an illness, keep the durability sentence.</p>
<h2>Limited power of attorney versus general power</h2>
<p>A ${h.a('general-power-of-attorney-form', 'general power of attorney')} covers all financial matters and is the usual estate planning document. A limited power is for convenience, not for long-term planning: if the principal loses capacity during a long illness, a limited power will not let anyone pay the rest of the bills.</p>
${h.mini('valid', { title: 'Will it still work after an illness?' })}
<h2>Ending a limited power early</h2>
<p>The principal can revoke it before the end date. Tell the agent and the third party, the title company or the bank, in writing, and use the ${h.a('power-of-attorney-revocation-form', 'revocation form')} if the power was recorded.</p>`,
  faqs: [
    { q: 'Is a special power of attorney the same as a limited one?', a: 'Yes. Special and limited are two names for the same tool: a power of attorney that covers only the acts it lists, such as selling one property or managing one account. Some lawyers and title companies prefer one label over the other, but the legal effect does not depend on the title. What matters is how clearly the document describes the task and the authority given.' },
    { q: 'Does a limited power of attorney need an end date?', a: 'Not legally, but it is wise to include one. Without a date, people can argue over whether the job was finished and whether the agent still has authority. A written end date also reassures banks, title companies and other third parties, who are more willing to rely on a document that is clearly current. You can still revoke it earlier in writing if plans change.' },
    { q: 'Can a title company refuse my limited power of attorney?', a: 'Yes. A title company can refuse a power that does not describe the property or the deal clearly, or one that was never notarized, because it must be able to record the document and insure the title. To avoid a delay at closing, send the draft to the title officer in advance, ask what wording they need, and only then sign it before a notary.' },
  ],
  related: ['general-power-of-attorney-form', 'vehicle-power-of-attorney', 'power-of-attorney-revocation-form', 'how-to-get-power-of-attorney'],
  sources: [],
});
