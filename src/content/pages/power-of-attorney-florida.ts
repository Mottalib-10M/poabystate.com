import { statePage } from '../../lib/state-page';
import { st, signLabel } from '../../lib/engine/poa';
const s = st('FL');
export default statePage({
  id: 'power-of-attorney-florida', code: 'FL', order: 400, nav: 'Florida', card: 'Two witnesses and a notary, no springing powers, and the superpowers that need initials.',
  title: 'Power of Attorney Florida 2026: Witnesses, Notary, Ch. 709',
  description: 'Power of attorney in Florida for 2026: two witnesses plus a notary under Chapter 709, the durability wording, powers you must initial and the surrogate form.',
  h1: 'Power of attorney in Florida',
  intro: `A <strong>power of attorney in Florida</strong> must be signed before ${signLabel(s.poa.sign)} (${s.poa.cite}). It keeps working after the signer can no longer decide only if it says so, and since 2011 it must take effect the day it is signed: it cannot be set to start later, on incapacity.`,
  resume: `Florida rewrote its power of attorney law in 2011 in the Florida Power of Attorney Act, Part II of Chapter 709, borrowing much from the Uniform Act but keeping some strict local rules. The principal signs in front of two subscribing witnesses and a notary, and the witnesses cannot simply be anyone handy at the bank: they must be present at the same time. A Florida power is durable only if it contains the durability language of section 709.2104. Several sensitive powers, the so-called superpowers, are valid only if the principal signs or initials next to each one: creating or changing a trust, making gifts, changing beneficiaries, waiving survivorship, and similar acts. Florida no longer permits springing powers for documents signed after September 30, 2011, except some military powers. Health care is handled separately by a designation of health care surrogate.`,
  before: (h) => `
<h2>Signing a power of attorney in Florida</h2>
<p>Bring two adult witnesses and a notary to one meeting; the notary may notarize the witnesses’ signatures as well. Florida has no statutory financial form, so lawyers draft from Chapter 709; banks in Florida are used to such drafts. If the agent will sell or mortgage Florida real estate, record the power with the clerk of the circuit court in that county.</p>
<h2>Big powers the principal must initial one by one</h2>
<p>Under section 709.2202, an agent may create, amend or revoke a trust, make gifts, create or change survivorship rights, change beneficiaries, waive a joint and survivor annuity, or disclaim property only if the principal signed or initialed next to that specific grant. A general sentence is not enough. Many disputes in Florida probate courts start here.</p>`,
  after: (h) => `
<h2>Health care in Florida</h2>
<p>Florida’s ${s.hc.doc} (${s.hc.cite}) is signed before ${signLabel(s.hc.sign)}; one witness must not be your spouse or a blood relative. A separate living will under section 765.302 records end-of-life wishes. Without either, Florida’s proxy statute lets a guardian, spouse, adult child, parent or sibling decide. For court cases, see ${h.a('guardianship', 'guardianship')}: Florida’s Chapter 744 is one of the most detailed in the country.</p>`,
  faqs: [
    { q: 'Does a Florida power of attorney have to be recorded?', a: 'Only if it will be used for real estate. It is then recorded in the official records of the county where the property is located, usually through the clerk’s office. Check with the clerk about fees and page format before you submit it. For bank accounts and other assets, no recording is needed, although each institution may keep a copy of the power in its own files.' },
    { q: 'Is an out-of-state power of attorney valid in Florida?', a: 'Generally yes, if it was valid under the law of the place where it was signed. Florida may still require a notarized power for real estate, and a bank can ask the agent to sign an affidavit confirming the power is still in effect. If the principal now lives in Florida, signing a new Florida power with two witnesses and a notary avoids most of these questions.' },
    { q: 'Can a Florida agent make gifts to themselves?', a: 'Only if the principal signed or initialed next to the gift power and the document allows gifts to the agent. Without both, a transfer to the agent is a breach of duty that the principal or the family can challenge. Gifts are one of the superpowers Florida protects with this rule, alongside creating or changing a trust and changing beneficiaries.' },
  ],
  related: ['durable-power-of-attorney', 'vehicle-power-of-attorney', 'medical-power-of-attorney', 'power-of-attorney-georgia'],
});
