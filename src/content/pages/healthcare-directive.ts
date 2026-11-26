import { definePage } from '../../lib/page-types';
import { N, n, compareStates } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'healthcare-directive', group: 'directives', order: 210, slug: 'healthcare-directive',
  nav: 'Healthcare directive', card: 'Instructions plus an agent in one document: how the combined form works.',
  title: 'Healthcare Directive 2026: Combined Form, Agent, Witnesses',
  description: 'Healthcare directive for 2026: one document naming your agent and recording your wishes, the signing rule of every state, and who may not act as a witness.',
  h1: 'Healthcare directive: instructions and an agent in one document',
  intro: `A <strong>healthcare directive</strong> is the combined document many states now use: your treatment wishes and your health care agent in one form. It is signed before ${n(N.hcTwoW())} witnesses’ worth of formality in most of the 50 states and DC: two witnesses.`,
  resume: `The single-document healthcare directive grew out of the Uniform Health-Care Decisions Act, which several states adopted in whole or in part, and the trend to merge the living will and the health care power of attorney into one form. Minnesota calls it a health care directive, California an advance health care directive, Washington a health care directive alongside a separate power of attorney. One document has practical advantages: the agent reads the instructions in the same pages that appoint them, nothing contradicts, and the hospital needs one copy. The directive comes into play only when your attending clinician determines that you cannot make or communicate the decision at hand. Until then you decide, and you can revoke or change it.`,
  tool: 'sign', toolLink: ['Check how the healthcare directive is signed in your state', '/en/living-will/?doc=2'], toolTitle: 'How the healthcare directive is signed in your state',
  body: (h) => `
<h2>What goes in a healthcare directive</h2>
<p>Part one names your agent and alternates and says what they may decide. Part two gives instructions: the treatments you want or refuse in a terminal condition, permanent unconsciousness or advanced dementia, and your wishes on pain relief, place of death and spiritual care. Optional parts cover organ donation and the choice of physician.</p>
<h2>Healthcare directive rules in states that use the combined form</h2>
${compareStates(h, ['CA', 'MN', 'NM', 'ME', 'HI', 'WA'], 'hc', 'States with a combined healthcare directive')}
<h2>How doctors apply a healthcare directive</h2>
<p>The directive takes effect on a capacity finding by the treating clinician. The agent then makes decisions according to your instructions, or your known values where instructions are silent. A clinician who will not follow it for reasons of conscience must say so and help transfer your care.</p>
${h.mini('route', { title: 'Missing a document? See what to do', defaults: { need: 2 } })}
<h2>Healthcare directive and POLST</h2>
<p>For people already seriously ill, the directive works with a portable medical order, called POLST, MOLST or POST depending on the state, signed by a clinician. The order travels with the patient and is followed by emergency crews; the directive guides the conversation that produces it.</p>`,
  faqs: [
    { q: 'Do I need both a healthcare directive and a living will?', a: 'Not in a state with a combined form: the directive includes the living will. In states with separate documents, sign both or the one that matches your needs. The living will part speaks for your treatment choices, and the agent part covers situations the writing does not foresee. Having both pieces gives doctors clear instructions and a person to ask.' },
    { q: 'Can I write my own healthcare directive without the state form?', a: 'Many states accept any written directive that meets the signing rules. The state form is safer because clinicians recognize it. A homemade document can still work if it is clear, dated, and signed with the right witnesses or notary. You can also attach a personal letter to the state form, which keeps the familiar format while adding your own words.' },
    { q: 'How often should I update a healthcare directive?', a: 'Review it after any major event: diagnosis, divorce, death or move of your agent, or a move to another state. A quick read every few years also confirms it still matches your views. In many states divorce automatically revokes a spouse’s appointment as agent, but do not rely on that. When you change it, destroy old copies and send the new one to everyone.' },
  ],
  related: ['advance-directive-form', 'medical-power-of-attorney', 'living-will', 'health-care-proxy'],
  sources: [['Uniform Law Commission: Health-Care Decisions Act', 'https://www.uniformlaws.org/committees/community-home?CommunityKey=63ac0471-f9ed-4ec0-ac84-bea9d1e8eb23']],
});
