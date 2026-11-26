import { definePage } from '../../lib/page-types';
import { N, n, compareStates } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'financial-power-of-attorney', group: 'poa', order: 50, slug: 'financial-power-of-attorney',
  nav: 'Financial power of attorney', card: 'Bank accounts, bills, taxes and property: what the agent may do and how to sign it.',
  title: 'Financial Power of Attorney 2026: Powers, Signing and Duties',
  description: 'Financial power of attorney in 2026: the powers it can grant, the big powers that need express words, how to sign it in your state and the agent\'s duties.',
  h1: 'Financial power of attorney: what the agent may do with your money',
  intro: `A <strong>financial power of attorney</strong> lets an agent pay bills, run bank accounts, file taxes and sell property for you. ${n(N.upoaa())} of the 50 states and DC follow the Uniform Power of Attorney Act; check yours below.`,
  resume: `The financial power of attorney is the document families need most often and draft most carelessly. It gives an agent authority over property and money: bank and brokerage accounts, bills, benefits, insurance claims, tax returns, real estate, business interests and lawsuits. Under the Uniform Power of Attorney Act, a short reference to a subject in the document, such as “banks and other financial institutions”, brings in a list of detailed powers written in the statute, so the document can stay short. A few powers, called hot powers, are never implied and must be written out: making gifts, changing a beneficiary, creating or changing a trust and similar acts that could shift the principal’s estate to someone else. The agent becomes a fiduciary, bound to act in the principal’s interest and to keep records.`,
  tool: 'sign', toolLink: ['Check who must be there when you sign in your state', '/en/does-power-of-attorney-need-to-be-notarized/?doc=1'],
  body: (h) => `
<h2>The powers a financial power of attorney usually grants</h2>
<ul><li>Banking: deposits, withdrawals, transfers, opening and closing accounts, safe deposit boxes.</li><li>Bills and benefits: utilities, rent, Social Security (which has its own representative payee system), pensions, insurance.</li><li>Taxes: filing returns and dealing with the IRS, which in practice needs ${h.a('irs-2848', 'IRS Form 2848')} or the power itself attached to Form 2848.</li><li>Real estate: selling, mortgaging, leasing, which requires a notarized and often recorded power.</li><li>Investments, retirement accounts, business interests and claims.</li></ul>
<h2>Duties of the agent under a financial power of attorney</h2>
<p>An agent must act in good faith, within the scope granted, in the principal’s best interest and according to the principal’s reasonable expectations. The agent keeps the principal’s money separate, keeps receipts, avoids conflicts of interest and preserves the principal’s estate plan. Using the principal’s money for the agent’s own benefit without express authority is a breach, and in many states a crime of financial exploitation of an elder.</p>
<h2>Signing rules in the largest states</h2>
${compareStates(h, ['CA', 'TX', 'FL', 'NY', 'PA', 'IL'], 'poa', 'Financial power of attorney: six large states')}
${h.mini('sign', { title: 'Your state’s rule for a financial power of attorney' })}
<h2>When a bank refuses the power of attorney</h2>
<p>States that adopted the Uniform Act limit refusals: a bank may ask for an agent’s certification, an English translation or an opinion of counsel, usually within a short deadline, but cannot insist on its own form without a reason listed in the statute. In other states, refusal is easier. Registering the document with the bank before it is needed avoids most surprises.</p>
<h2>Financial power of attorney and Social Security</h2>
<p>Social Security does not recognize powers of attorney for benefit payments. The agent must apply separately to become a representative payee. Veterans benefits work the same way with a VA fiduciary. Plan for both if the principal receives federal benefits.</p>`,
  faqs: [
    { q: 'Can the agent on a financial power of attorney pay themselves?', a: 'Only reasonable compensation if the document or state law allows it, and reimbursement of reasonable expenses. Gifts to the agent need express authority in the document. Under the Uniform Power of Attorney Act and similar laws, the agent must act in good faith, keep the principal’s money separate and keep records. Paying oneself without authority can lead to a court order to repay, and sometimes criminal charges.' },
    { q: 'Does a financial power of attorney cover health decisions?', a: 'No. Health care decisions need a separate health care power of attorney or proxy, signed under the state’s health care law. That law sets its own witness rules and lets your agent talk to doctors and see medical records. Many people sign both documents at the same time and name the same trusted person in each, though you may choose different people for money and medical care.' },
    { q: 'Can I name two agents on a financial power of attorney?', a: 'Yes. Co-agents can act together or separately as the document says. Acting separately is more practical, since one agent can sign while the other is away; acting together protects against one agent’s mistakes. If the document is silent, state law fills the gap, and the default differs between states, so say clearly which you want. Naming one agent plus a successor is a common alternative.' },
    { q: 'Is a financial power of attorney the same as a general power of attorney?', a: 'Usually yes: a general financial power covers all financial matters, such as banking, bills, taxes, investments and property. A limited power covers only the transactions listed, for example selling one car or closing one account. The labels vary between states and forms, so read the powers actually granted. Some acts, like making gifts or changing beneficiaries, often need specific authority even in a general power.' },
  ],
  related: ['general-power-of-attorney-form', 'limited-power-of-attorney', 'durable-power-of-attorney', 'irs-2848'],
  sources: [['Social Security: representative payee program', 'https://www.ssa.gov/payee/']],
});
