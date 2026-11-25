/** Home (the pillar): "power of attorney" and the three routes. Every number comes from the engine. */
import type { FAQ, Helpers } from '../lib/page-types';
import { N, n, allStatesTable } from '../lib/blocks';
import { N_STATES, IRS_FUTURE_YEARS, STATES } from '../lib/engine/poa';
import { num } from '../lib/fmt';
export const VALUE = 'This site does better than the first search result because it gives, for your state and your document, exactly who must be there when you sign (witnesses, a notary, who is excluded), whether a power of attorney survives incapacity and where to find the free official form, with the law cited and dated, without selling anything.';
const noEm = () => STATES.filter((s) => s.g.emDays === null).length;
export const HOME = {
  title: 'Power of Attorney by State 2026: Who Must Sign and Witness',
  description: 'Power of attorney by state for 2026: the notary or witnesses all 50 states and DC require, whether it survives incapacity, health directives and guardianship.',
  h1: 'Power of attorney by state: who must be there when you sign',
  answer: () => `A <strong>power of attorney</strong> is valid only if it is signed the way your state requires. In ${n(N.poaNotary())} of the 50 states and DC a notary is mandatory, in ${n(N.poaNone())} the signature of the person giving the power is enough on its own, and the rest ask for witnesses. Pick your state below.`,
  resume: `A power of attorney lets you name an agent to handle money, property or health decisions for you. Every state has its own law on how to sign one, whether it keeps working once you can no longer decide, and what the health care version is called. Most states now follow the Uniform Power of Attorney Act, but each kept local twists: two witnesses and a notary in Florida, a written durability clause in Texas, a signed notice in Pennsylvania. Health care documents have their own rules, often stricter about who may witness. If nothing was signed in time, a court has to appoint a guardian or conservator, which costs far more and takes weeks. This site reads the statute of each of the 50 states and DC and turns it into one answer: who must be in the room, and what to bring.`,
  body: (h: Helpers) => `
<h2>Power of attorney signing rules in every state</h2>
<p>Two words first: the <strong>principal</strong> is the person who signs and gives the power; the <strong>agent</strong> is the person who receives it. “Two witnesses or a notary” means either route is enough; “a notary and two witnesses” means both, at the same meeting. The statute of each state sets the formalities. Three patterns dominate: a notary acknowledgment (${n(N.poaNotary())} jurisdictions require one), witnesses alone or in addition to a notary, and states that, like the Uniform Act, need only the principal’s signature (${n(N.poaNone())}). In ${n(N.poaEither())} jurisdictions you may choose between a notary and witnesses. Even where a notary is optional, banks and county recorders expect one, so the cheapest safe route is almost always to notarize.</p>
<details class="my-4 rounded-lg border border-navy-200 bg-white px-4 py-3"><summary class="cursor-pointer font-semibold text-accent-700">See the rule of all 50 states and DC</summary>${allStatesTable(h, 'poa', 'Financial power of attorney: how to sign it in each state')}</details>
<p>Click a state with a page of its own for its notice, recording and agent rules. For a step-by-step list, use the checker at the top or read ${h.a('does-power-of-attorney-need-to-be-notarized', 'does a power of attorney need to be notarized')}.</p>
<h2>Does it keep working after incapacity?</h2>
<p>A power of attorney exists for the day you cannot manage your affairs. Under the Uniform Act, adopted in ${n(N.upoaa())} jurisdictions, a power is durable unless it says otherwise. In ${n(N.durable())} of ${n(N_STATES)} jurisdictions silence means durable; in the other ${n(N_STATES - N.durable())}, the document must say in words that it is not affected by later incapacity, or it stops at the worst moment. The ${h.a('durable-power-of-attorney', 'durable power of attorney')} page explains the wording, and the ${h.a('springing-power-of-attorney', 'springing power')} page covers documents that start only on incapacity.</p>
<h2>Which power of attorney do you need?</h2>
<ul>
<li><strong>Money and property</strong>: a ${h.a('financial-power-of-attorney', 'financial power of attorney')}, general or ${h.a('limited-power-of-attorney', 'limited')} to one task such as selling a house or a ${h.a('vehicle-power-of-attorney', 'vehicle title transfer')}.</li>
<li><strong>Health care</strong>: a ${h.a('medical-power-of-attorney', 'medical power of attorney')}, called a ${h.a('health-care-proxy', 'health care proxy')} in New York and Massachusetts, a patient advocate designation in Michigan.</li>
<li><strong>End-of-life wishes</strong>: a ${h.a('living-will', 'living will')}, often combined with the agent in one ${h.a('advance-directive-form', 'advance directive form')}.</li>
<li><strong>Taxes</strong>: IRS ${h.a('irs-2848', 'Form 2848')}, which can list future tax periods up to ${num(IRS_FUTURE_YEARS)} years after the IRS receives it.</li>
<li><strong>Children</strong>: a ${h.a('power-of-attorney-for-minor', 'power of attorney for a minor')}, for a parent who will be away.</li>
</ul>
<h2>Health care documents by state</h2>
<p>Health care directives follow their own statute in every state. Two witnesses are the most common rule (${n(N.hcTwoW())} jurisdictions); ${n(N.hcNotaryOk())} accept or require a notary, and a few need no formality at all. What varies most is who may not witness: the agent nearly everywhere, often relatives, heirs and your own doctor or care facility staff.</p>
<details class="my-4 rounded-lg border border-navy-200 bg-white px-4 py-3"><summary class="cursor-pointer font-semibold text-accent-700">See the health care rule of all 50 states and DC</summary>${allStatesTable(h, 'hc', 'Health care directive: name and signing rule in each state')}</details>
<p>Read the ${h.a('healthcare-directive', 'healthcare directive')} page for what goes inside, the ${h.a('five-wishes-documents', 'Five Wishes')} page for the national form many states accept, and ${h.a('psychiatric-advance-directive', 'psychiatric advance directives')} for mental health treatment.</p>
<h2>When it is too late to sign: guardianship</h2>
<p>A person who has lost capacity cannot sign a valid power of attorney. The family must then ask a court to appoint a ${h.a('guardianship', 'guardian')} for personal decisions and a ${h.a('conservatorship', 'conservator')} for property, after a petition, a medical evaluation and a hearing. Courts can act within days in an emergency: ${n(N.emergency())} jurisdictions cap the length of a ${h.a('temporary-guardianship', 'temporary guardianship')} in the statute, and ${n(noEm())} leave it to the judge. The ${h.a('guardianship-vs-power-of-attorney', 'guardianship vs power of attorney')} comparison shows what each route costs, and ${h.a('power-of-attorney-with-dementia', 'power of attorney with dementia')} what to do while capacity is fading.</p>
<h2>Five mistakes that make banks refuse a power of attorney</h2>
<ol>
<li>Signed without the witnesses or notary your state requires, or with a witness the statute excludes.</li>
<li>No durability wording in a state where silence means the power ends on incapacity.</li>
<li>Hot powers, such as gifts, trust changes or beneficiary changes, granted only by a general clause.</li>
<li>No agent’s acknowledgment or certification where the state asks for one.</li>
<li>An old copy: banks often want the original or a certified copy, and some want it recent.</li>
</ol>
<p>The Uniform Act protects a bank that accepts a valid document in good faith and lets the agent go to court if a refusal is unreasonable. Several states now set a deadline for the answer.</p>
<h2>Doing it yourself, or with a lawyer</h2>
<p>Most states print a statutory form that anyone can fill in for free: ${n(N.statForm())} jurisdictions have a financial form in their law, and nearly all have a health care form. The ${h.a('how-to-get-power-of-attorney', 'how to get power of attorney')} guide and the ${h.a('general-power-of-attorney-form', 'general power of attorney form')} page explain each step and estimate the cost of signing. A lawyer is worth it for large estates, blended families, business interests or when capacity may be challenged.</p>
<h2>How to revoke or change it</h2>
<p>A principal who still has capacity can revoke at any time, in writing, and should tell the agent and every bank that holds a copy. Where the power was recorded for real estate, record the revocation too. The ${h.a('power-of-attorney-revocation-form', 'revocation form')} page gives the steps and a checker of whether an old document still works.</p>`,
  faqs: [
    { q: 'Which states require a power of attorney to be notarized?', a: 'The table on this page lists every jurisdiction with the rule its statute sets. Some require a notary acknowledgment, some ask for witnesses instead or as well, and some accept the principal’s signature alone. Even where a notary is optional, banks, title companies and county recorders expect one, so notarizing is the safest default wherever you live.' },
    { q: 'Is a power of attorney from another state valid?', a: 'Generally yes. Almost every state recognizes a power of attorney that was validly signed under the law of the state where it was signed, and the Uniform Act says so expressly. In practice a bank or title company may still ask for a notarized original, an agent’s certification or an opinion of counsel, so moving principals often sign a new document in their new state.' },
    { q: 'Does a power of attorney end when the principal dies?', a: 'Yes, in every state. The agent’s authority stops at the principal’s death, even if the bank has not yet heard about it. From then on, only the executor named in the will or an administrator appointed by the probate court can deal with the estate, pay debts and sell property. An agent who keeps signing after death risks personal liability.' },
    { q: 'Can I have a financial and a medical power of attorney with different agents?', a: 'Yes. They are separate documents under separate statutes, and many people pick one person for money and another for health decisions, for example a child who is good with numbers and another who lives nearby. Tell each agent about the other, give each a copy of both documents, and name a successor for each in case the first choice cannot act.' },
    { q: 'What happens if no power of attorney was signed?', a: 'For health care, most states let close relatives decide under a default surrogate law, in a fixed order. For money, there is usually no such list: a bank will not let a spouse or child use an account held in the parent’s name alone. The family must then petition the court for a guardian or conservator, which takes weeks and involves court supervision.' },
    { q: 'Who should I choose as my agent?', a: 'Choose someone you trust completely, who is organized, lives reasonably close or can act online, and will keep records separate from their own money. Many people name an adult child or a spouse, with a second person as successor. Avoid naming two agents who must always act together unless they get along well, because every bank form will then need both signatures.' },
  ] as FAQ[],
  sources: [
    ['Internal Revenue Service: About Form 2848, Power of Attorney and Declaration of Representative', 'https://www.irs.gov/forms-pubs/about-form-2848'],
    ['Consumer Financial Protection Bureau: Managing someone else’s money', 'https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/'],
    ['National Institute on Aging: Advance care planning and advance directives', 'https://www.nia.nih.gov/health/advance-care-planning/advance-care-planning-advance-directives-health-care'],
    ['Social Security Administration: Representative payee program', 'https://www.ssa.gov/payee/'],
  ] as Array<[string, string]>,
};
