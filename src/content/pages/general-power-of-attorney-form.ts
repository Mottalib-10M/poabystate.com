import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { STATES, PAGE_OF, cap, signLabel } from '../../lib/engine/poa';
export default definePage({
  id: 'general-power-of-attorney-form', group: 'poa', order: 70, slug: 'general-power-of-attorney-form',
  nav: 'General power of attorney form', card: 'Which states print a statutory form, and what any form must contain.',
  title: 'General Power of Attorney Form 2026: Statutory Forms, States',
  description: 'General power of attorney form for 2026: which states print a free statutory form, what each section grants, how to sign it and what a DIY signing costs.',
  h1: 'General power of attorney form: the statutory form of your state',
  intro: `A <strong>general power of attorney form</strong> hands an agent all your financial affairs. ${n(N.statForm())} states print their own statutory form in the code: use it where it exists, because banks there know it.`,
  resume: `A general power of attorney covers every financial matter the principal could handle personally: banking, real estate, taxes, investments, benefits, claims and business. The cleanest way to write one is the statutory form of your state, a form printed in the statute with a list of subjects the principal initials. It costs nothing, it is written in the words the law uses, and in states that adopted the Uniform Power of Attorney Act a person who refuses a properly signed statutory form can be ordered to accept it and pay the agent’s legal fees. Where no statutory form exists, a general form must still name the agent, list the powers or refer to the statutory subjects, say whether it is durable and when it takes effect, and be signed before the notary or witnesses your state demands.`,
  tool: 'diy', toolLink: ['Work out what signing your form will cost', '/en/how-to-get-power-of-attorney/?docs=1'],
  body: (h) => {
    const withForm = STATES.filter((s) => s.poa.form).map((s) => (PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name));
    return `
<h2>States with a statutory general power of attorney form</h2>
<p>${withForm.join(', ')}. In these states the form is in the code itself; the state bar, the attorney general or the courts often publish a fillable copy.</p>
<h2>What every general power of attorney form must contain</h2>
<ul><li>Full names and addresses of the principal, the agent and a successor agent.</li><li>The powers: initials next to each subject, or a sentence granting all powers the statute lists.</li><li>The hot powers, written out if wanted: gifts, trusts, beneficiary changes.</li><li>Whether the power is durable and when it starts.</li><li>Compensation of the agent, if any.</li><li>The signature block with the notary acknowledgment and the witness lines your state needs.</li></ul>
<h2>Signing rules for a general power of attorney form</h2>
${h.table(['State', 'Sign before'], STATES.filter((s) => s.poa.form).map((s) => [s.name, cap(signLabel(s.poa.sign))]), 'States with a statutory form, and how it is signed')}
${h.mini('sign', { title: 'How your form must be signed' })}
<h2>Online templates</h2>
<p>Free templates from legal-forms sites are generic: they are not tied to your state, and some ask for an e-mail or a subscription before the download. Compare any template with your state’s statute, or start from the statutory form, which is free and needs no account.</p>`;
  },
  faqs: [
    { q: 'Is a general power of attorney still valid when I am incapacitated?', a: 'Only if it is durable. A non-durable power ends when the principal loses capacity, which is exactly when the family usually needs it. Most general forms today include the durability sentence, and many states presume durability anyway. Read the form before signing and look for wording that says the power survives disability or incapacity. If it is missing, ask whether your state presumes durability.' },
    { q: 'Can I modify a statutory power of attorney form?', a: 'Yes, by adding special instructions in the space provided. You can limit powers, grant specific ones such as gifts, or name successor agents. Striking out the statutory language can make banks hesitate, so add rather than delete. Banks often rely on the familiar statutory wording when deciding whether to accept a form. Keep added instructions short and clear, and initial any page you write on by hand.' },
    { q: 'Do I file the general power of attorney with a court?', a: 'No. It is a private document that stays with you or your agent until it is needed. Recording with the county is needed only for real estate transactions, where the deed office wants the power on file before it accepts a deed the agent signs. Keep the signed original in a safe place, give copies to your agent, and tell your bank where the original is.' },
  ],
  related: ['financial-power-of-attorney', 'limited-power-of-attorney', 'how-to-get-power-of-attorney', 'does-power-of-attorney-need-to-be-notarized'],
  sources: [],
});
