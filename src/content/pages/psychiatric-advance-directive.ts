import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'psychiatric-advance-directive', group: 'directives', order: 240, slug: 'psychiatric-advance-directive',
  nav: 'Psychiatric advance directive', card: 'Mental health treatment wishes for a future crisis, and who decides for you.',
  title: 'Psychiatric Advance Directive 2026: Crisis Plan and Agent',
  description: 'Psychiatric advance directive in 2026: what a mental health directive records, the agent who speaks in a crisis, the states with a statute and signing.',
  h1: 'Psychiatric advance directive: your plan for a mental health crisis',
  intro: `A <strong>psychiatric advance directive</strong> records the treatments you accept or refuse during a mental health crisis and names who decides. Where there is no dedicated statute, the general health care directive rules apply: two witnesses in ${n(N.hcTwoW())} of the 50 states and DC.`,
  resume: `A psychiatric advance directive, often called a PAD, is written while you are well for the time you may not be: a manic episode, a psychotic break, severe depression. It can list medications that worked and those that did not, preferred hospitals and doctors, people to call, who looks after children and pets, and whether you consent to treatments such as electroconvulsive therapy. About half the states have a separate psychiatric advance directive statute with its own form and rules, for example on whether you can revoke it during a crisis; elsewhere the general health care power of attorney and directive law covers mental health treatment. Clinicians may override a PAD in narrow cases, such as an emergency or an involuntary commitment, but studies show that a PAD reduces coercive treatment and helps teams act on your wishes.`,
  tool: 'sign', toolLink: ['Check how a health care directive is signed in your state', '/en/healthcare-directive/?doc=2'],
  body: (h) => `
<h2>What to put in a psychiatric advance directive</h2>
<ul><li>Signs that a crisis is starting, and what helps early.</li><li>Medications you consent to and refuse, with doses that worked.</li><li>Hospital and clinician preferences; facilities to avoid.</li><li>Your agent and an alternate, and people who may or may not visit or be told.</li><li>Practical matters: children, pets, rent, work.</li></ul>
<h2>Revocation during a crisis</h2>
<p>Several PAD statutes let you choose whether the directive can be revoked while you lack capacity, a so-called Ulysses clause. Where the statute allows it, saying the directive stays in force during a crisis is what makes it effective when you need it.</p>
<h2>Psychiatric advance directive and involuntary treatment</h2>
<p>A PAD does not prevent an emergency hold or a court-ordered commitment. It still guides the treatment team inside the hospital, and in California the ${h.a('lps-conservatorship', 'LPS process')} shows how holds and conservatorship work.</p>
${h.mini('route', { title: 'Do you need an agent too?', defaults: { need: 2 } })}
<h2>Signing and sharing</h2>
<p>Sign before the witnesses or notary your state requires, give copies to your agent, your psychiatrist and the hospital you would go to, and keep a wallet card that says a PAD exists. Some states run registries.</p>`,
  faqs: [
    { q: 'Can a hospital ignore my psychiatric advance directive?', a: 'Only in limited cases set by state law, such as an emergency, a court order, or treatment that conflicts with accepted practice. Outside those cases, the team should follow your written instructions and your agent. The clinician must usually document why the directive was not followed. Give copies to your psychiatrist and the hospital you would use, so the directive is in your file before a crisis.' },
    { q: 'Do I need a lawyer to write a PAD?', a: 'No. Many states publish a free form, and peer support organizations help fill it in. A lawyer can still help if your wishes are complex, such as consent to specific treatments, or if you want a clause keeping the directive in force during a crisis. Whatever route you take, follow your state’s rules for witnesses or a notary exactly, or providers may question the document.' },
    { q: 'Is a PAD the same as a crisis plan?', a: 'No. A crisis plan is a clinical tool, often written with your treatment team. A PAD is a legal document signed with formalities, which makes it binding on providers to the extent state law says. A PAD can also name an agent who speaks for you. Many people keep both: the plan for early warning signs, the PAD for treatment decisions if capacity is lost.' },
  ],
  related: ['advance-directive-form', 'medical-power-of-attorney', 'lps-conservatorship', 'healthcare-directive'],
  sources: [['SAMHSA: A practical guide to psychiatric advance directives', 'https://www.samhsa.gov/resource/dbhis/practical-guide-psychiatric-advance-directives']],
});
