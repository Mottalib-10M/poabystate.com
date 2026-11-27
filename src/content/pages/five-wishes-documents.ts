import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'five-wishes-documents', group: 'directives', order: 250, slug: 'five-wishes-documents',
  nav: 'Five Wishes documents', card: 'The plain-language directive: what it adds, and where the state form is still needed.',
  title: 'Five Wishes Documents 2026: What They Cover, Where Valid',
  description: 'Five Wishes documents in 2026: what the national form covers, the states where it meets the legal requirements, and when to use your state form instead.',
  h1: 'Five Wishes documents: the plain-language advance directive',
  intro: `<strong>Five Wishes</strong> is a widely used advance directive written in everyday language by the nonprofit Aging with Dignity. It must still be signed under your state’s rules: two witnesses in ${n(N.hcTwoW())} of the 50 states and DC.`,
  resume: `Five Wishes asks five questions instead of quoting statutes: who you want to make care decisions when you cannot; the kind of medical treatment you want or do not want; how comfortable you want to be; how you want people to treat you; and what you want your loved ones to know. The first two wishes do the legal work of a health care power of attorney and a living will; the other three are personal and spiritual, and many families value them most. The document is accepted as a legal advance directive in most states, but a few states require their own statutory form or specific wording, so residents there attach the state form. It is sold by its publisher, often in bulk through hospitals and employers; the state’s official form, by contrast, is free.`,
  tool: 'sign', toolLink: ['Check how your directive must be signed in your state', '/en/healthcare-directive/?doc=2'], toolTitle: 'How your directive must be signed',
  body: (h) => `
<h2>The five wishes</h2>
<ol><li>The person I want to make care decisions for me when I can’t.</li><li>The kind of medical treatment I want or don’t want.</li><li>How comfortable I want to be.</li><li>How I want people to treat me.</li><li>What I want my loved ones to know.</li></ol>
<h2>Five Wishes versus your state’s official form</h2>
<p>The legal core, an agent and treatment instructions, is the same. The state form uses the statute’s words, which clinicians in that state recognize and which is free. Five Wishes adds comfort, dignity and family wishes, valuable in conversations. Where a state requires its own form, use both: the ${h.a('advance-directive-form', 'state form')} for legal effect and Five Wishes for the personal part.</p>
<h2>Signing Five Wishes documents</h2>
<p>Follow the witness rules printed for your state and those of the checker above; some states require a notary.</p>
${h.mini('route', { title: 'Is an agent already named?', defaults: { need: 2 } })}
<h2>Keeping it useful</h2>
<p>Discuss it with your agent, give copies to your doctor and hospital, and review it after major changes in health or family.</p>`,
  faqs: [
    { q: 'Is Five Wishes a legal document?', a: 'Yes, in most states it meets the legal requirements for an advance directive when signed correctly, with the witnesses or notary the form calls for. A few states require their own form in addition, or add rules that Five Wishes does not cover. If you live in one of them, sign the official state directive too and keep both documents together. Give copies to your agent and your doctor.' },
    { q: 'Does Five Wishes replace a financial power of attorney?', a: 'No. It covers health care and personal wishes only, such as comfort care, who should make medical decisions, and how you want to be treated. Money and property need a separate financial power of attorney, signed under your state’s rules, often before a notary. Without one, your family may need a court conservatorship to pay bills if you lose capacity. Signing both together closes that gap.' },
    { q: 'Is Five Wishes free?', a: 'It is sold by its publisher, though many hospitals and employers hand it out. Every state’s official directive form is free and can usually be found through the state health department, the attorney general or a hospital. Price does not change legal effect; what counts is that the form you choose meets your state’s signing rules. Ask your hospital’s patient services office whether it has copies.' },
  ],
  related: ['advance-directive-form', 'living-will-template', 'living-will', 'health-care-proxy'],
  sources: [],
});
