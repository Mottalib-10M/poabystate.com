import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { STATES, N_STATES, PAGE_OF, cap, signLabel } from '../../lib/engine/poa';
export default definePage({
  id: 'advance-directive-form', group: 'directives', order: 200, slug: 'advance-directive-form',
  nav: 'Advance directive form', card: 'The free official form of each state, where one exists, and how to sign it.',
  title: 'Advance Directive Form 2026: Free Official Forms by State',
  description: 'Advance directive form for 2026: where each state publishes its free official form, who may witness it, when a notary is needed and what to do once signed.',
  h1: 'Advance directive form: the official form of your state',
  intro: `An <strong>advance directive form</strong> records your treatment wishes and names a health care agent. ${n(STATES.filter((s) => s.hc.form).length)} of the 50 states and DC have an official form linked here, free and without registration.`,
  resume: `“Advance directive” is the umbrella term for the documents that speak for you when you cannot: a living will with instructions about life-sustaining treatment, a health care power of attorney or proxy naming an agent, and in some states a combined form that does both. The federal Patient Self-Determination Act requires hospitals, nursing homes and home health agencies that take Medicare or Medicaid to ask adult patients whether they have one and to give information about the state’s law, which is why many people first meet the form at admission. The best form to use is the one your state prints in its statute or publishes through its health department, attorney general or bar association: it matches the state’s wording, and doctors there recognize it. Out-of-state forms are often honored but can raise questions.`,
  tool: 'sign', toolLink: ['Check how a directive is signed in your state', '/en/healthcare-directive/?doc=2'],
  body: (h) => `
<h2>Official advance directive forms by state</h2>
${h.table(['State', 'Name of the document', 'Sign before', 'Official form'], STATES.map((s) => [PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name, cap(s.hc.doc), cap(signLabel(s.hc.sign)), s.hc.form ? h.ext(s.hc.form, 'Open the form') : 'In the statute']), 'Advance directive: official forms and signing rules')}
<h2>What an advance directive form contains</h2>
<ul><li>Appointment of a health care agent and one or two alternates.</li><li>Instructions on life-sustaining treatment, artificial nutrition and hydration, pain relief.</li><li>Organ and tissue donation choices, in many state forms.</li><li>Choice of primary physician, and sometimes burial or autopsy instructions.</li><li>Signature, date, witnesses or notary.</li></ul>
<h2>Signing the advance directive form</h2>
<p>${n(N.hcTwoW())} states require two witnesses, usually with restrictions on relatives, heirs and health care staff; ${n(N.hcNotaryOk())} allow or require a notary. A few require nothing beyond your signature.</p>
${h.mini('sign', { title: 'Your state’s signing rule for the directive', defaults: { doc: 2 } })}
<h2>After signing</h2>
<p>Give copies to your agent, your doctor and your hospital, and keep the original where it can be found quickly, not in a safe deposit box. Some states run an advance directive registry. Review the form after a diagnosis, a divorce or the death of your agent. For a mental health crisis, see the ${h.a('psychiatric-advance-directive', 'psychiatric advance directive')}.</p>`,
  faqs: [
    { q: 'Is an advance directive the same as a living will?', a: 'A living will is one kind of advance directive. The term advance directive also covers the health care power of attorney, sometimes called a health care proxy, and many state forms combine both in one document. The living will part records your treatment wishes, such as life support at the end of life. The agent part names a person to speak for you when you cannot speak for yourself.' },
    { q: 'Does an advance directive need a lawyer?', a: 'No. State forms are designed to be filled in by ordinary people without a lawyer, and hospitals often keep blank copies. What matters most is signing with the witnesses or notary your state requires, and respecting any limits on who may serve as a witness. A lawyer can still help if your wishes are unusual, your family may disagree, or you want the directive aligned with other estate documents.' },
    { q: 'Is an advance directive the same as a DNR order?', a: 'No. A do-not-resuscitate order or a POLST form is a medical order signed by a doctor or other authorized clinician, and emergency crews can follow it right away. An advance directive is your own document, stating your wishes and naming an agent. It can lead to such an order: you or your agent can ask the treating clinician to write one when your condition calls for it.' },
  ],
  related: ['living-will', 'health-care-proxy', 'healthcare-directive', 'living-will-template'],
  sources: [['Patient Self-Determination Act, 42 U.S.C. 1395cc(f)', 'https://www.govinfo.gov/link/uscode/42/1395cc'], ['CaringInfo (NHPCO): advance directive forms by state', 'https://www.caringinfo.org/planning/advance-directives/by-state/']],
});
