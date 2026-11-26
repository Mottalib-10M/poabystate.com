import { definePage } from '../../lib/page-types';
import { N, n, compareStates } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'living-will', group: 'directives', order: 220, slug: 'living-will',
  nav: 'Living will', card: 'Your written wishes on life support: what it covers, when it applies, how to sign.',
  title: 'Living Will 2026: What It Covers and Signing Rules by State',
  description: 'Living will in 2026: what it covers, how it differs from a health care power of attorney, the signing rule of every state and where to find your form.',
  h1: 'Living will: your instructions on life-sustaining treatment',
  intro: `Not a will: a <strong>living will</strong> is about medical care, not money. It tells doctors which life-sustaining treatments you want or refuse if you cannot speak for yourself. ${n(N.hcTwoW())} of the 50 states and DC ask for two witnesses when you sign it; check yours.`,
  resume: `Despite its name, a living will has nothing to do with property. It is a written instruction to doctors about medical treatment at the end of life, in situations the statute usually defines: a terminal condition, permanent unconsciousness, or in some states an end-stage condition such as advanced dementia. It answers questions such as whether to be kept on a ventilator, resuscitated, fed through a tube, or given dialysis, and how much pain relief to accept. It speaks only when two things are true: you cannot make or communicate decisions, and you are in one of the conditions it covers. Because no document can foresee every situation, most planners pair it with a health care proxy who interprets it, and many states now combine both in one advance directive form.`,
  tool: 'sign', toolDefaults: { doc: 2 }, toolLocked: ['doc'], toolTitle: 'How a living will is signed in your state',
  body: (h) => `
<h2>What a living will covers</h2>
<ul><li>Cardiopulmonary resuscitation and mechanical ventilation.</li><li>Artificial nutrition and hydration, which many states treat separately and ask you to initial.</li><li>Dialysis, antibiotics, surgery in a terminal condition.</li><li>Comfort care and pain medication, even if it may shorten life.</li><li>Organ donation, in many state forms.</li></ul>
<h2>When a living will applies</h2>
<p>It takes effect when your attending physician, often with a second physician, certifies that you are in a condition the document covers and cannot decide. Until then you decide yourself. Pregnancy clauses in several states suspend some instructions during pregnancy.</p>
<h2>Living will signing rules in large states</h2>
${compareStates(h, ['CA', 'TX', 'FL', 'NY', 'PA', 'OH'], 'hc', 'Health care directive name and signing rule in six large states')}
<p>New York and Massachusetts have no living will statute: courts there honor clear written wishes, but the document that carries legal force is the ${h.a('health-care-proxy', 'health care proxy')}.</p>
${h.mini('route', { title: 'Do the papers you have cover the health decisions?', defaults: { need: 2 } })}
<h2>Living will versus last will</h2>
<p>A last will and testament distributes property after death and goes through probate. A living will governs medical care before death and has no effect afterward. They are signed under different laws with different witnesses.</p>
<h2>Writing it well</h2>
<p>Use the ${h.a('advance-directive-form', 'official form of your state')} or a ${h.a('living-will-template', 'template that follows it')}, add a short personal statement about what matters to you, and talk it through with the person you name as agent and with your doctor. Copies go to both.</p>`,
  faqs: [
    { q: 'Does a living will need to be notarized?', a: 'Only in some states. Most ask for two adult witnesses, some accept a notary in place of witnesses, and a few require both. Many states also bar relatives, heirs or your care providers from serving as witnesses. Use the checker for your state before signing, because a directive signed with the wrong formalities may be questioned by a hospital when it matters most.' },
    { q: 'Can family override a living will?', a: 'Not legally. A valid living will records your own decision, and family members have no power to replace it with theirs. In practice, disputes still arise at the bedside, and doctors may hesitate when relatives disagree strongly. Naming a health care agent who knows your wishes, and talking with family in advance, makes it far less likely that your instructions will be ignored or delayed.' },
    { q: 'Is a living will valid if I move to another state?', a: 'Most states honor a directive that was valid in the state where it was signed. Even so, hospitals in your new state will know their own form better and accept it faster. After a move, sign a new living will on the new state’s form, follow its witness or notary rules, and give fresh copies to your doctor and agent to avoid any questions.' },
  ],
  related: ['living-will-template', 'advance-directive-form', 'health-care-proxy', 'five-wishes-documents'],
  sources: [],
});
