import { definePage } from '../../lib/page-types';
import { stateFacts } from '../../lib/blocks';
import { st, signLabel, idx } from '../../lib/engine/poa';
export default definePage({
  id: 'health-care-proxy', group: 'directives', order: 230, slug: 'health-care-proxy',
  nav: 'Health care proxy', card: 'The New York and Massachusetts form: who can be your agent and who can witness.',
  title: 'Health Care Proxy 2026: New York Form, Witnesses and Agent',
  description: 'Health care proxy in 2026: the New York and Massachusetts forms, who may be the agent, the two witnesses each state requires, and when the proxy takes effect.',
  h1: 'Health care proxy: naming your health care agent',
  intro: `A <strong>health care proxy</strong> names the person who makes medical decisions when you cannot. In New York it is signed before ${signLabel(st('NY').hc.sign)}; the checker below shows the New York rule, and you can change the state.`,
  resume: `“Health care proxy” is the legal name of the medical power of attorney in New York and Massachusetts, and the everyday name for it in much of the country. New York’s proxy law, Article 29-C of the Public Health Law, is short: you appoint an agent, optionally an alternate, and may write limits or wishes; two adult witnesses sign; the agent can then make any health decision you could, including about life-sustaining treatment, once a doctor determines you lack capacity. One trap is specific to New York: unless your wishes on artificial nutrition and hydration are reasonably known, the agent cannot refuse them, so the form invites you to state them. Massachusetts follows a similar model under chapter 201D. Neither state has a living will statute, which makes the proxy the key document there.`,
  tool: 'sign', toolLink: ['Check how a health care proxy is signed in your state', '/en/healthcare-directive/?doc=2'],
  body: (h) => `
<h2>New York health care proxy at a glance</h2>
${stateFacts(h, 'NY')}
<h2>Who can be a health care proxy agent</h2>
<p>Any adult you trust. New York bars an operator, administrator or employee of a hospital or care facility where you are a patient or resident from serving, unless related to you. Name an alternate in case the first agent cannot be reached.</p>
<h2>What the agent can decide</h2>
<p>Everything you could decide, unless you limit it: treatment choices, admission and discharge, access to records, and decisions on life-sustaining treatment. The agent must follow your known wishes and religious and moral beliefs; where unknown, your best interests.</p>
<h2>Health care proxy witnesses</h2>
<p>Two adults must watch you sign; the agent and the alternate cannot be witnesses. Massachusetts uses the same two-witness rule. Other states’ rules are in the checker above.</p>
${h.mini('sign', { title: 'Compare with Massachusetts or your state', defaults: { st: idx('MA'), doc: 2 } })}
<h2>Without a proxy in New York</h2>
<p>The Family Health Care Decisions Act lets a surrogate decide in hospitals and nursing homes, in a fixed order: a court-appointed guardian, spouse or domestic partner, adult child, parent, sibling, close friend. Outside those settings, or in a dispute, the family may need an ${h.a('guardianship', 'Article 81 guardianship')}.</p>`,
  faqs: [
    { q: 'Does a New York health care proxy need a notary?', a: 'No. Two adult witnesses are enough, and the agent cannot be one of them. Each witness signs to say you appeared to sign willingly and free of pressure. A notary is not part of the New York process, though adding one does no harm if you might use the proxy in another state. Keep the original at home and give copies to your agent and doctor.' },
    { q: 'Is a health care proxy the same as a living will?', a: 'No. The proxy names a person; a living will gives written instructions. In New York the proxy carries statutory force while a living will is honored as evidence of wishes. Many people sign both, so the agent has legal authority and a written guide to follow. Make sure the two documents say the same thing, and give your agent a copy of each.' },
    { q: 'Can my proxy refuse a feeding tube?', a: 'In New York, only if your wishes about artificial nutrition and hydration are reasonably known. Write them in the proxy to remove doubt. A short sentence in the instructions section, saying whether you would want tube feeding in a terminal or permanent condition, is enough. Without it, your agent may be unable to refuse tube feeding for you, even when family members agree.' },
  ],
  related: ['medical-power-of-attorney', 'living-will', 'power-of-attorney-new-york', 'advance-directive-form'],
  sources: [['New York State Department of Health: health care proxy', 'https://www.health.ny.gov/professionals/patients/health_care_proxy/']],
});
