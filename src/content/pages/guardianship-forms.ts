import { definePage } from '../../lib/page-types';
import { STATES, PAGE_OF, mirrorTag } from '../../lib/engine/poa';
export default definePage({
  id: 'guardianship-forms', group: 'guardianship', order: 350, slug: 'guardianship-forms',
  nav: 'Guardianship forms', card: 'The papers a petition needs, and where each state’s courts publish them.',
  title: 'Guardianship Forms 2026: Petition Papers and Where to Find',
  description: 'Guardianship forms in 2026: the petition, doctor\'s report, notices and yearly reports every case needs, where courts publish them, and each state statute.',
  h1: 'Guardianship forms: the papers a petition needs',
  intro: `<strong>Guardianship forms</strong> are published by state courts, free, usually with instructions for people filing without a lawyer. The set below is what almost every adult case requires; the statute of your state is linked in the table.`,
  resume: `Most state judiciaries publish a packet of guardianship forms on their self-help site, and many counties add local forms. The core is the same everywhere: a petition that identifies the person, the proposed guardian, the relatives entitled to notice and the powers requested; a report from a physician or psychologist on the person’s functional abilities; notices and proof that the person and relatives were served; consent of the proposed guardian, often with a background check; an order and letters of guardianship for the judge to sign; and, afterward, the guardian’s care plan, inventory and annual reports. Using the court’s own forms avoids rejection at the clerk’s window. Where a state has no statewide set, the county probate court’s website is the place to look.`,
  tool: 'gcost', toolLink: ['Work out what a guardianship costs if you file yourself', '/en/guardianship/?hours=0'],
  body: (h) => `
<h2>Guardianship forms checklist</h2>
<ol><li><strong>Petition</strong> for appointment of guardian (and conservator, if property is involved).</li><li><strong>Physician’s or evaluator’s report</strong> on capacity, usually on a court form, dated within a set period before the hearing.</li><li><strong>Notice of hearing</strong> and proof of personal service on the person.</li><li><strong>Notice to relatives</strong> listed in the statute.</li><li><strong>Consent and qualifications</strong> of the proposed guardian; background or credit check where required.</li><li><strong>Proposed order</strong> and <strong>letters</strong>.</li><li><strong>Bond</strong> forms if the court orders one.</li><li>After appointment: <strong>care plan</strong>, <strong>inventory</strong>, <strong>annual report</strong> and <strong>accounting</strong>.</li></ol>
<h2>Guardianship statutes by state</h2>
${h.table(['State', 'Statute'], STATES.map((s) => [PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name, h.ext(s.g.url, s.g.cite + mirrorTag(s.g.url))]), 'Where each state’s guardianship rules are written')}
<h2>Forms for a minor</h2>
<p>Guardianship of a child uses a separate packet, with consent of the parents where possible. A parent who can sign may prefer a ${h.a('power-of-attorney-for-minor', 'power of attorney for a minor')}, and an emergency case may start with ${h.a('temporary-guardianship', 'temporary guardianship')}.</p>
${h.mini('route', { title: 'Before filing: is a court needed?' })}
<h2>Filing tips</h2>
<p>Call the probate clerk to ask about local forms and the filing fee, bring copies for every person to be served, and ask whether a fee waiver is available if the person’s income is low.</p>`,
  faqs: [
    { q: 'Where do I get guardianship forms?', a: 'From the self-help pages of your state court system or the probate court of the county where the person lives. They are free. Clerks can explain which forms a case needs but cannot give legal advice. Some courts also have self-help centers or legal aid programs that review forms before filing. Filing fees usually apply, though many courts waive them for people with low income.' },
    { q: 'Can I file guardianship forms online?', a: 'Many states accept electronic filing for probate cases; some require self-represented filers to come to the clerk’s office. Ask the clerk. Even with e-filing, you may still need to serve papers on the person and relatives in the way the law requires, and attend a hearing in person or by video. Keep stamped copies of everything you file, because you will refer to them later.' },
    { q: 'Do I need a doctor’s letter for guardianship?', a: 'Almost always: courts require a report from a physician or psychologist describing what the person can and cannot do. The report should cover daily tasks, decisions about money and health, and whether the condition may improve. Ask whether your court has its own form for this evaluation. Some courts also appoint their own evaluator, a visitor or a lawyer to meet the person before the hearing.' },
  ],
  related: ['guardianship', 'temporary-guardianship', 'guardianship-and-conservatorship', 'guardianship-medical'],
  sources: [],
});
