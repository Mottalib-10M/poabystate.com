import { definePage } from '../../lib/page-types';
import { IRS_FUTURE_YEARS, latestFutureYear } from '../../lib/engine/poa';
import { num } from '../../lib/fmt';
import { YEAR } from '../../data/site-config';
export default definePage({
  id: 'irs-2848', group: 'poa', order: 130, slug: 'irs-2848',
  nav: 'IRS Form 2848', card: 'The IRS power of attorney: who can be named, which years, and how to file it.',
  title: 'IRS 2848 Form 2026: Who Can Represent You and Which Years',
  description: 'IRS Form 2848 in 2026: who can represent you before the IRS, which tax years and future periods you can list, how to file it, and how it differs from a POA.',
  h1: 'IRS Form 2848: power of attorney before the IRS',
  intro: `<strong>IRS Form 2848</strong> lets an authorized representative act for you before the IRS. Future tax years are allowed only up to ${num(IRS_FUTURE_YEARS)} years after December 31 of the year the IRS receives the form: a form received in ${YEAR} can cover years through ${latestFutureYear(YEAR)}.`,
  resume: `Form 2848, Power of Attorney and Declaration of Representative, is the IRS’s own limited power of attorney. It authorizes a person who is allowed to practice before the IRS, such as an attorney, a certified public accountant, an enrolled agent or, in narrower cases, a family member or an unenrolled return preparer, to receive confidential tax information and to act for the taxpayer: sign agreements, argue an audit, request a payment plan. It is not the same as a family member’s general power of attorney, although the IRS will accept a general power if it is attached to a Form 2848 completed by the agent. Every tax matter must be named, with the type of tax, the form number and the years or periods, and the IRS refuses general phrases such as “all years”.`,
  tool: 'irs',
  body: (h) => `
<h2>Who can be named on Form 2848</h2>
<p>Attorneys, CPAs and enrolled agents can represent you in any matter. Enrolled actuaries and retirement plan agents only in their field. Unenrolled return preparers only for returns they prepared, and only before revenue agents and customer service. Family members (spouse, parent, child, sibling) can represent a relative. Anyone else who is only meant to see information, not to act, should use Form 8821 instead.</p>
<h2>How to list tax matters and years on IRS 2848</h2>
<p>Line 3 asks for the type of tax, the form number and the year or period. List each year or a range such as “2022 through ${latestFutureYear(YEAR)}”. Past years have no limit; future years are capped as the calculator shows. Name civil penalties separately if they are not tied to a return.</p>
<h2>Filing the form</h2>
<p>Representatives can submit Form 2848 online through the IRS Tax Pro Account or the online submission tool, or send it by fax or mail to the CAF unit for the taxpayer’s region. Processing can take several weeks; the IRS records the authorization in its Centralized Authorization File.</p>
<h2>Using a family member’s power of attorney with the IRS</h2>
<p>If a parent has signed a durable ${h.a('financial-power-of-attorney', 'financial power of attorney')}, the agent can complete Form 2848 as the taxpayer’s attorney-in-fact and attach the power, signing a declaration that it is valid under state law. If the power does not mention taxes, the IRS may refuse it.</p>
${h.mini('valid', { title: 'Is the underlying power still valid?' })}
<h2>Revoking Form 2848</h2>
<p>Write “REVOKE” across the top of a copy of the form, sign and date it, and send it where the original went, or file a new form that does not keep the old one in force. A representative can withdraw the same way by writing “WITHDRAW”.</p>`,
  faqs: [
    { q: 'Can I use Form 2848 to let my son talk to the IRS?', a: 'Yes. The IRS lets certain family members, such as a son, represent a relative on Form 2848 without being an attorney, accountant or enrolled agent; he signs the representative declaration on the form. Each tax matter, form number and year must be listed. If he only needs to receive your tax information and notices, not act for you, Form 8821 is the simpler choice.' },
    { q: 'Does Form 2848 expire?', a: 'There is no expiry date printed on it, but it only covers the tax types, forms and years listed. It ends if the taxpayer revokes it, if the representative withdraws, or if a new Form 2848 for the same matters is filed without keeping the earlier one in place. Keep a copy of the filed form and submit a fresh one when later years need attention.' },
    { q: 'Can Form 2848 be signed electronically?', a: 'Yes. The IRS accepts electronic signatures on Form 2848 when it is submitted through its online tools, and it verifies the taxpayer’s identity as part of that process. Paper forms with handwritten signatures still work and can be sent by fax or mail as the instructions explain. Whichever route you use, review every listed tax matter and period before signing, because errors delay processing.' },
  ],
  related: ['financial-power-of-attorney', 'limited-power-of-attorney', 'durable-power-of-attorney', 'how-to-get-power-of-attorney'],
  sources: [['IRS: About Form 2848, Power of Attorney and Declaration of Representative', 'https://www.irs.gov/forms-pubs/about-form-2848'], ['IRS: Instructions for Form 2848', 'https://www.irs.gov/instructions/i2848']],
});
