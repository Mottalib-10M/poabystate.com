import { definePage } from '../../lib/page-types';
import { N, n } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'springing-power-of-attorney', group: 'poa', order: 80, slug: 'springing-power-of-attorney',
  nav: 'Springing power of attorney', card: 'A power that starts only on incapacity: how it is triggered and why banks hesitate.',
  title: 'Springing Power of Attorney 2026: Trigger, Proof, Pitfalls',
  description: 'Springing power of attorney in 2026: how it starts on incapacity, the proof banks ask for, states that limit springing powers, and why many avoid them.',
  h1: 'Springing power of attorney: a power that waits for incapacity',
  intro: `A <strong>springing power of attorney</strong> takes effect only when the principal becomes incapacitated, usually certified by a doctor. It must still be durable, which ${n(N.durable())} of the 50 states and DC presume.`,
  resume: `The springing power of attorney appeals to people who want to keep full control while healthy: the agent has nothing in hand until a defined event happens, usually a written finding by one or two physicians that the principal can no longer manage their affairs. The price of that comfort is paid at the worst moment. On the day the family needs the agent to act, the bank asks for proof that the trigger happened, the doctor hesitates to put incapacity in writing, privacy rules slow the release of records and bills go unpaid. For these reasons many estate lawyers prefer a power that is effective at once and kept in a drawer, and Florida no longer allows new springing financial powers. Where it is allowed, the document should name who certifies, how, and authorize release of medical information for that purpose.`,
  tool: 'valid', toolLink: ['Check whether a signed power of attorney still works', '/en/durable-power-of-attorney/?says=1'],
  body: (h) => `
<h2>How a springing power of attorney is triggered</h2>
<p>The document defines the event. Under the Uniform Power of Attorney Act, if it names no one to determine incapacity, a physician or licensed psychologist can certify in writing that the principal is incapacitated, or a judge can find it. The agent then signs an affidavit or certification and attaches the medical letter when presenting the power.</p>
<h2>Springing power of attorney: the practical pitfalls</h2>
<ul><li>Delay: getting a written incapacity finding can take weeks.</li><li>Privacy: the agent needs medical records to prove the trigger, so the document should authorize their release under HIPAA.</li><li>Banks: some institutions refuse springing powers or ask for their own review.</li><li>Gradual decline: dementia rarely has a clear start date, and the trigger is argued about.</li></ul>
<h2>Durable and springing are different questions</h2>
<p>A springing power must also be ${h.a('durable-power-of-attorney', 'durable')}, or it would end at the very moment it was meant to begin. Where your state does not presume durability, the springing document needs both clauses.</p>
${h.mini('valid', { title: 'Does a springing document keep working?' })}
<h2>The usual alternative</h2>
<p>Sign an immediately effective durable power and give it to the agent only when needed, or leave it with a lawyer with instructions. The trust that makes you choose the agent is what protects you, more than the trigger does. If you want an extra check, name a monitor who receives the agent’s accounts.</p>
<h2>Springing health care documents</h2>
<p>Health care powers are springing by nature: the agent decides only when the doctor finds the patient cannot. This is why the issue rarely arises for a ${h.a('medical-power-of-attorney', 'medical power of attorney')}.</p>`,
  faqs: [
    { q: 'Who decides that a springing power of attorney has taken effect?', a: 'The person the document names, usually one or two physicians. Without such a clause, the state statute decides, often a physician’s or psychologist’s written finding; under the Uniform Power of Attorney Act a judge can also find incapacity. The agent then presents that finding with the power. Include a release of medical records under HIPAA so the agent can obtain proof of the trigger without delay.' },
    { q: 'Are springing powers of attorney allowed in Florida?', a: 'Not for financial powers signed on or after October 1, 2011, except some military powers. Earlier springing powers keep their effect. A Florida resident worried about an agent acting too soon can sign an immediately effective durable power and leave it with a lawyer until it is needed. Check the signing date on any older Florida document before relying on it.' },
    { q: 'Can a springing power of attorney be used for a one-time trip abroad?', a: 'Yes, the trigger can be a date or an event other than incapacity, such as the principal’s departure. Keep the trigger easy to prove, ideally a fixed start date, so a bank does not demand evidence of travel. Add an end date or a return event so the authority stops when it is no longer needed. A limited power covering only the trip’s tasks is often simpler.' },
  ],
  related: ['durable-power-of-attorney', 'power-of-attorney-with-dementia', 'medical-power-of-attorney', 'financial-power-of-attorney'],
  sources: [],
});
