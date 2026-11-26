import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'guardianship-medical', group: 'guardianship', order: 370, slug: 'guardianship-medical',
  nav: 'Medical guardianship', card: 'When a court must appoint someone to consent to treatment, and the faster options.',
  title: 'Guardianship Medical Decisions 2026: When Court Is Needed',
  description: 'Medical guardianship in 2026: when a hospital needs a court-appointed guardian to consent to care, the surrogate laws that often avoid it, and fast options.',
  h1: 'Medical guardianship: consent to treatment through the court',
  intro: `<strong>Guardianship for medical decisions</strong> is needed when a patient cannot consent, named no health care agent, and no relative can act under the state’s surrogate law. Signing a health care directive, which ${n(N.hcTwoW())} of the 50 states and DC witness with two people, avoids it.`,
  resume: `Hospitals face this every day: an unconscious or confused patient needs a procedure, a discharge to a nursing home, or a decision about life support, and no one has authority. Most states first turn to their default surrogate statute, which ranks relatives who can decide without a court: typically spouse, adult children, parents, siblings, sometimes a close friend. A guardianship of the person, or a narrow medical guardianship limited to health decisions, becomes necessary when there is no one in that list, when relatives of equal rank disagree, when the decision is one the statute reserves to a court, or when a long-term placement requires ongoing authority. In an emergency, treatment can usually proceed under implied consent, and courts can appoint a temporary guardian within days.`,
  tool: 'route', toolDefaults: { need: 2 }, toolLocked: ['need'],
  body: (h) => `
<h2>When a medical guardianship is needed</h2>
<ul><li>No health care agent and no relative available under the surrogate statute.</li><li>Relatives disagree and the hospital ethics process fails.</li><li>A long-term nursing home placement against the person’s objection.</li><li>Treatments that state law reserves to court approval, such as some psychiatric treatments or sterilization.</li></ul>
<h2>Faster routes</h2>
<p>Default surrogate laws cover most hospital decisions without court. An ${h.a('temporary-guardianship', 'emergency guardianship')} handles urgent cases. A ${h.a('medical-power-of-attorney', 'medical power of attorney')} or ${h.a('health-care-proxy', 'health care proxy')} signed in advance makes all of this unnecessary.</p>
${h.mini('sign', { title: 'How to sign a health care directive in your state', defaults: { doc: 2 } })}
<h2>Guardianship medical powers in the order</h2>
<p>Modern statutes require the court to list the powers granted. A medical guardian may consent to treatment, choose providers, access records and decide on placement if the order says so, and must follow the person’s known wishes, including a prior ${h.a('living-will', 'living will')}.</p>
<h2>Costs and timing</h2>
<p>The petition, evaluation and hearing are the same as for any ${h.a('guardianship', 'guardianship')}; hospitals sometimes help with the physician’s report. Count weeks for a full case and days for an emergency order.</p>`,
  faqs: [
    { q: 'Can a hospital petition for guardianship of a patient?', a: 'In many states any interested person, including a hospital, can petition. Hospitals usually do so only when no family member can or will act and the patient cannot consent to needed care or a safe discharge. Before filing, social workers often look for an existing health care agent or a default surrogate. If a suitable relative is willing to serve, courts often prefer them to a stranger.' },
    { q: 'Does a medical guardian decide about life support?', a: 'Only if the court order grants that power, and the guardian must follow the patient’s known wishes. Some states require court approval for withdrawal. A living will or earlier statements to family can show what the patient wanted. When wishes are unknown, the guardian must act in the patient’s best interests, working with the medical team and, where available, the hospital ethics committee.' },
    { q: 'What is a default surrogate?', a: 'A relative or friend the state statute authorizes to make health decisions for a patient without a court order, in a fixed priority order. A typical list starts with a spouse, then adult children, parents and siblings. Not every state has such a law, and some limit what a surrogate may decide, such as ending life support. Naming a health care agent in advance avoids relying on the list.' },
  ],
  related: ['medical-power-of-attorney', 'temporary-guardianship', 'guardianship', 'health-care-proxy'],
  sources: [],
});
