import { definePage } from '../../lib/page-types';
import { STATES, PAGE_OF } from '../../lib/engine/poa';
import { N, n } from '../../lib/blocks';
import { num } from '../../lib/fmt';
export default definePage({
  id: 'temporary-guardianship', group: 'guardianship', order: 320, slug: 'temporary-guardianship',
  nav: 'Temporary guardianship', card: 'Emergency appointments: how fast, how long in each state, and what comes next.',
  title: 'Temporary Guardianship 2026: Emergency Limits by State',
  description: 'Temporary guardianship in 2026: when a court appoints an emergency guardian within days, the maximum length set in each state, and the next steps to take.',
  h1: 'Temporary guardianship: an emergency appointment',
  intro: `A <strong>temporary guardianship</strong> lets a court appoint a guardian within days when waiting for a full hearing would cause harm. ${n(N.emergency())} jurisdictions in our data set a maximum length in the statute; pick yours for the end date.`,
  resume: `Emergencies do not wait for the weeks a full guardianship takes: a hospital needs consent to surgery, a bank account is being drained, an elderly person is about to be evicted or moved against their interest. Every state allows an emergency or temporary appointment, sometimes without prior notice to the person, on a showing of immediate risk of substantial harm and no one else with authority to act. The powers are limited to the emergency, and the appointment is short: statutes set limits ranging from a few days to several months, with extensions for cause, and require a prompt hearing if the person objects. A temporary guardianship is almost always a bridge to a full guardianship petition, which should be filed at the same time. For children, a parent can often avoid court with a power of attorney for a minor.`,
  tool: 'emerg',
  body: (h) => {
    const rows = STATES.filter((s) => s.g.emDays !== null).map((s) => [PAGE_OF[s.code] ? h.a(PAGE_OF[s.code], s.name) : s.name, `${num(s.g.emDays!)} days`, s.g.emCite ?? s.g.cite]);
    return `
<h2>Temporary guardianship limits by state</h2>
${h.table(['State', 'Maximum length', 'Statute'], rows, 'Emergency or temporary guardianship: the statutory maximum')}
<p>Where a state is not listed, its statute sets no fixed number of days or we could not confirm one: the judge sets the term in the order.</p>
<h2>What the petition must show</h2>
<ul><li>An immediate risk of substantial harm to health, safety or property.</li><li>That no one else has authority to act, such as an agent under a power of attorney.</li><li>The specific powers needed, and only those.</li></ul>
<h2>Temporary guardianship of a child</h2>
<p>For a minor whose parents are unavailable, many courts offer a temporary or standby guardianship on simpler forms. Where the parents can sign, a ${h.a('power-of-attorney-for-minor', 'power of attorney for a minor')} is faster and private.</p>
${h.mini('gcost', { title: 'What the full case may cost afterward' })}
<h2>After the emergency</h2>
<p>File the ${h.a('guardianship', 'full guardianship petition')} at once; the temporary order ends on its date unless extended. If the emergency passes, the case can be dismissed.</p>`;
  },
  faqs: [
    { q: 'How fast can a temporary guardian be appointed?', a: 'Often within a few days, sometimes the same day in an emergency, depending on the court and whether notice to the person can be delayed. The petition must show an immediate risk of substantial harm and that no one else, such as an agent under a power of attorney, can act. Call the probate court clerk to learn how emergency petitions are handled in that county.' },
    { q: 'Can the person object to a temporary guardianship?', a: 'Yes. Statutes give the person a right to a prompt hearing, often within days of asking, where the appointment can be ended or narrowed. The person can usually have a lawyer, and some courts appoint one. Evidence that the emergency has passed, or that someone already has authority under a power of attorney, can lead the judge to dissolve the order.' },
    { q: 'Can a temporary guardianship be extended?', a: 'Many statutes allow extensions for good cause, usually while the full guardianship petition is pending. The guardian or petitioner asks the court before the order expires and explains why the emergency continues. Without an extension, the temporary order simply ends on its date. To avoid a gap in authority, file the full petition at the same time as the emergency request.' },
  ],
  related: ['guardianship', 'guardianship-forms', 'power-of-attorney-for-minor', 'guardianship-medical'],
  sources: [],
});
