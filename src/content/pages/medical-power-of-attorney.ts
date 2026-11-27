import { definePage } from '../../lib/page-types';
import { N, n, allStatesTable } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'medical-power-of-attorney', group: 'poa', order: 40, slug: 'medical-power-of-attorney',
  nav: 'Medical power of attorney', card: 'The health care agent: what the state calls it, and who must witness it.',
  title: 'Medical Power of Attorney 2026: Witness Rules in Every State',
  description: 'Medical power of attorney in 2026: what the agent can decide, its name in each state, the witness and notary rule of all 50 states and DC, and free forms.',
  h1: 'Medical power of attorney: the health care agent in each state',
  intro: `A <strong>medical power of attorney</strong> names the person who speaks to doctors when you cannot. ${n(N.hcTwoW())} of the 50 states and DC ask for two witnesses; pick your state to see its exact rule and name.`,
  resume: `The medical power of attorney goes by a different name almost everywhere: health care proxy in New York and Massachusetts, patient advocate designation in Michigan, health care surrogate designation in Florida, advance health care directive in California, where it is combined with treatment instructions. Whatever the label, it does one thing: it appoints an agent who can consent to or refuse treatment, choose doctors and facilities, and see medical records once the principal can no longer decide. It is separate from the financial power of attorney in nearly every state, signed under the health care statute and witnessed under stricter rules, because the people most likely to be present at the bedside, relatives, heirs and hospital staff, are the ones the law keeps from witnessing.`,
  tool: 'sign', toolLink: ['Check how a medical power of attorney is signed in your state', '/en/healthcare-directive/?doc=2'],
  body: (h) => `
<h2>What a medical power of attorney lets the agent decide</h2>
<p>The agent acts only when the attending physician finds that the principal lacks capacity to make the decision at hand, and only within the instructions written in the document. Typical powers are consenting to surgery, choosing between treatments, admitting the principal to a hospital or care facility, and deciding on life-sustaining treatment. Many states require explicit wording before the agent can refuse artificial nutrition and hydration, which is why statutory forms ask the principal to initial that choice.</p>
<h2>Medical power of attorney witness rules by state</h2>
${allStatesTable(h, 'hc', 'Health care directive or medical power of attorney: name and signing rule')}
<h2>Who should not witness</h2>
<p>The most common exclusions are the agent, the principal’s spouse and blood relatives, anyone entitled to inherit, the treating physician and employees of the hospital or nursing home where the principal lives. Some states require that one of two witnesses meet the strictest test while the other is free. California adds a patient advocate or ombudsman as witness for a resident of a skilled nursing facility.</p>
<h2>Medical and financial powers together</h2>
<p>A few states allow one combined document, but separate documents are easier to use: the bank does not need to read health instructions, and the hospital does not need the financial pages. The same person can be named agent in both, which avoids conflicts between two agents. For the money side, see ${h.a('financial-power-of-attorney', 'financial power of attorney')}.</p>
${h.mini('route', { title: 'Missing a document? See what to do' })}
<h2>When a medical power of attorney is not enough</h2>
<p>Without one, most states let a default surrogate decide, usually in an order fixed by statute: spouse, adult children, parents, siblings. Disagreements between equal-rank relatives, or a principal with no family, push the decision to a court. A ${h.a('guardianship-medical', 'medical guardianship')} is then the fallback, slower and public.</p>`,
  faqs: [
    { q: 'When does a medical power of attorney take effect?', a: 'In most states, when a physician determines that the principal can no longer make or communicate the health decision at hand. Until then, the principal decides and the agent has no say, even though the document is already signed. The finding can be temporary, for example during surgery or a short illness, and authority returns to the principal once they can decide again.' },
    { q: 'Can my health care agent override my living will?', a: 'Generally no. The agent must follow the instructions you wrote down. Where your living will is silent or does not fit the situation, the agent decides according to your known wishes, and if those are unknown, according to your best interests. Some forms let you give the agent extra room to interpret your instructions, so read that section carefully before signing.' },
    { q: 'Do hospitals accept a medical power of attorney from another state?', a: 'Most state laws honor an out-of-state health care directive that was valid where it was signed or that meets their own rules. Hospital staff may still want to review it, which takes time in an emergency. Carry a copy when you travel, give one to your regular doctor, and consider signing a local form if you spend long periods in another state.' },
    { q: 'Who can be my health care agent?', a: 'Any competent adult you trust can serve, with some limits that vary by state. Your treating doctor, and often an employee of the facility where you live or receive care, usually cannot act unless related to you. Choose someone calm under pressure, willing to follow your wishes rather than their own, and reachable quickly. Naming a backup agent covers the case where your first choice is unavailable.' },
  ],
  related: ['health-care-proxy', 'advance-directive-form', 'living-will', 'guardianship-medical'],
  sources: [['National Institute on Aging: advance care planning and health care directives', 'https://www.nia.nih.gov/health/advance-care-planning/advance-care-planning-advance-directives-health-care']],
});
