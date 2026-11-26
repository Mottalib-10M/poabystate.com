import { definePage } from '../../lib/page-types';
import { STATES, N_STATES } from '../../lib/engine/poa';
import { n } from '../../lib/blocks';
export default definePage({
  id: 'living-will-template', group: 'directives', order: 260, slug: 'living-will-template',
  nav: 'Living will template', card: 'A clause-by-clause outline that follows the state statutes, free.',
  title: 'Living Will Template 2026: Clauses That Hold Up, Outline',
  description: 'Living will template for 2026: the clauses a valid living will contains, the choices on life support and comfort care, and the signing rule of each state.',
  h1: 'Living will template: the clauses a valid one needs',
  intro: `A <strong>living will template</strong> is only as good as its match with your state’s statute. ${n(STATES.filter((s) => s.hc.form).length)} of the 50 states and DC publish an official form we link; elsewhere, the outline below follows the common statutory model.`,
  resume: `Generic living will templates abound, many behind an e-mail sign-up. A template is fine if it contains what your state’s statute expects and is signed the way the statute says. The parts that matter are: a clear statement that you are of sound mind and signing voluntarily; the conditions in which the instructions apply; your choice for each treatment, ideally initialed; a statement about artificial nutrition and hydration, which several states treat separately; your wishes on pain relief; optional organ donation; and the signature block with the witness statements the statute requires, including the declarations that the witnesses are not relatives, heirs or care providers where your state demands it. Missing witness declarations are the commonest reason a homemade document is questioned.`,
  tool: 'sign', toolLink: ['Check the witness rule for your state', '/en/living-will/?doc=2'],
  body: (h) => `
<h2>Living will template, clause by clause</h2>
<ol><li><strong>Declaration.</strong> “I, [name], being of sound mind, willfully and voluntarily make this declaration.”</li><li><strong>When it applies.</strong> “If my attending physician and a second physician determine that I have a terminal condition or am permanently unconscious, and I cannot make my own decisions…”</li><li><strong>Treatment choices.</strong> For resuscitation, ventilation, dialysis, antibiotics: “I want / I do not want”, initialed.</li><li><strong>Nutrition and hydration.</strong> A separate, initialed choice.</li><li><strong>Comfort.</strong> “I want medication to relieve pain even if it may hasten death.”</li><li><strong>Other wishes.</strong> Place of care, religious practices, organ donation.</li><li><strong>Agent.</strong> If your state combines documents, the appointment of a health care agent.</li><li><strong>Signature and witnesses</strong>, with each witness’s statement of eligibility, or the notary block.</li></ol>
<h2>Why the state form usually wins</h2>
<p>The official form of your state carries the statute’s exact words and witness declarations, is free, and is familiar to local hospitals. Start from it on the ${h.a('advance-directive-form', 'advance directive form page')} and add personal wishes in the space provided.</p>
${h.mini('sign', { title: 'Witness rule to print on your template', defaults: { doc: 2 } })}
<h2>Common mistakes</h2>
<ul><li>A witness who is a relative or will inherit.</li><li>No date, or pages not initialed.</li><li>Contradictions between the template and an older directive: revoke the old one in writing.</li><li>Keeping the only copy in a safe deposit box.</li></ul>`,
  faqs: [
    { q: 'Can I handwrite my own living will?', a: 'Many states accept a handwritten directive as long as it meets the same signing rules as a printed one, including any witnesses or notary the statute requires. The weakness is practical: clinicians may struggle to read it or to match its wording to real treatment choices in an emergency. A typed state form, completed and signed correctly, is easier to apply quickly at the bedside.' },
    { q: 'Do online living will templates work in every state?', a: 'Only if the template follows your state’s statute and is signed the way that statute requires. Many generic forms leave out witness declarations or use wording that does not match local law. Before signing, compare the witness section with your state’s rules, check who is barred from witnessing, and confirm whether a notary is needed. Your state health department or bar association often publishes a free form.' },
    { q: 'Should my living will mention dementia?', a: 'Yes, if it matters to you. Standard forms usually address terminal illness and permanent unconsciousness, and they may say little about a long decline in memory and judgment. Writing down your wishes for advanced dementia, such as views on tube feeding, hospital transfers or antibiotics, closes a common gap. Discuss these wishes with your agent and your doctor so they understand how you want them applied.' },
  ],
  related: ['living-will', 'advance-directive-form', 'five-wishes-documents', 'healthcare-directive'],
  sources: [],
});
