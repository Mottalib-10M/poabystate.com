import { definePage } from '../../lib/page-types';
import { UPC_MINOR_MONTHS } from '../../lib/engine/poa';
import { num } from '../../lib/fmt';
export default definePage({
  id: 'power-of-attorney-for-minor', group: 'poa', order: 100, slug: 'power-of-attorney-for-minor',
  nav: 'Power of attorney for a minor', card: 'Letting a relative care for your child: what it covers and how long it lasts.',
  title: 'Power of Attorney for Minor 2026: Term, Limits and Signing',
  description: 'Power of attorney for a minor in 2026: how a parent delegates authority over a child, how long it can last, what it cannot do and how to sign it by state.',
  h1: 'Power of attorney for a minor child',
  intro: `A <strong>power of attorney for a minor</strong> lets a parent delegate care of a child, school and medical consents, to another adult for a limited time: ${num(UPC_MINOR_MONTHS)} months under the Uniform Probate Code, with state variations.`,
  resume: `Parents who travel for work, serve overseas, face a hospital stay or send a teenager to live with grandparents need someone else to enroll the child in school, consent to a doctor’s visit and sign a field-trip form. A delegation of parental powers, usually called a power of attorney for a minor, does this without a court. It does not transfer custody, does not end the parent’s rights, and can be revoked by the parent at any time. Most states limit its length; the Uniform Probate Code, on which many statutes draw, allows six months, and states that follow other models allow up to a year or renewals. The parent cannot delegate the power to consent to the child’s marriage or adoption, and a parent whose rights are restricted by a court order cannot delegate what they do not hold.`,
  tool: 'minor',
  body: (h) => `
<h2>What the power of attorney for a minor covers</h2>
<ul><li>School: enrollment, records, meetings and permissions.</li><li>Health: consent to routine and emergency care, insurance cards.</li><li>Daily life: travel, activities, a driver’s permit where the state allows.</li></ul>
<p>It does not cover consent to marriage, adoption or termination of parental rights, and in many states it does not let the caregiver change the child’s residence out of state without the parent.</p>
<h2>How long the delegation lasts</h2>
<p>The calculator above gives the end date and a reminder date. If you need longer than your state allows, sign a new delegation before the end, or, for a long absence, ask the court for a ${h.a('temporary-guardianship', 'temporary guardianship')} of the child, which a school or hospital may also prefer.</p>
<h2>How to sign a power of attorney for a minor</h2>
<p>Most states want the parent’s signature acknowledged before a notary. Where both parents have legal custody, both should sign or the non-signing parent should be notified. Military families have a federal option: a power of attorney prepared by a military legal assistance office is valid in every state under federal law.</p>
${h.mini('sign', { title: 'Notary rule in your state' })}
<h2>Caregiver affidavits</h2>
<p>Several states have a caregiver’s authorization affidavit, signed by the relative rather than the parent, that allows school enrollment and medical consent when a parent cannot be reached. It is useful when the parent is absent, but it is weaker than a delegation signed by the parent.</p>`,
  faqs: [
    { q: 'Does a power of attorney for a minor give the caregiver custody?', a: 'No. The parent keeps legal custody and all parental rights, and can revoke the delegation at any time. The caregiver only gains the day-to-day authority the document lists, such as school enrollment or consent to routine medical care. Only a court can change custody, so families facing a long absence or a dispute between parents should look at guardianship or a custody order instead.' },
    { q: 'Can a grandparent enroll a grandchild in school with a power of attorney?', a: 'Usually yes. Most schools accept a notarized delegation of parental powers that names the grandparent and covers education decisions. Some states also offer a caregiver affidavit that relatives can sign to enroll a child. Call the school district office before the first day, ask which document it wants, and bring proof of address along with the child’s records.' },
    { q: 'Can I renew a power of attorney for my child?', a: 'In states that limit the term, a new delegation can usually be signed when the old one ends. Check your statute for any cap on renewals, because some states restrict how many times a parent may extend it. Each renewal is a fresh document, signed with the same formalities as the first, and the parent should give updated copies to the school and doctor.' },
  ],
  related: ['temporary-guardianship', 'limited-power-of-attorney', 'guardianship-forms', 'how-to-get-power-of-attorney'],
  sources: [],
});
