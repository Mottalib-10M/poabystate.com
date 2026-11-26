import { definePage } from '../../lib/page-types';
import { N, n, allStatesTable } from '../../lib/blocks';
import { N_STATES } from '../../lib/engine/poa';
export default definePage({
  id: 'does-power-of-attorney-need-to-be-notarized', group: 'poa', order: 30, slug: 'does-power-of-attorney-need-to-be-notarized',
  nav: 'Does it need a notary?', card: 'Notary, witnesses or both: the signing rule of every state, with its statute.',
  title: 'Power of Attorney Notarized? 2026 Rules by State, Witnesses',
  description: 'Does a power of attorney need to be notarized in 2026? The notary and witness rule of all 50 states and DC, who cannot witness, and when banks still ask.',
  h1: 'Does a power of attorney need to be notarized?',
  intro: `Does a <strong>power of attorney need to be notarized</strong>? For a financial power, yes in most states, and banks expect a notary stamp even where the law does not. Choose your state below to see its exact rule.`,
  resume: `The notary question has three possible answers, and they differ for a financial power of attorney and for a health care document signed the same afternoon. Some statutes require the principal’s signature to be acknowledged before a notary public; some require one or two adult witnesses; some require both; a few, such as states that adopted the Uniform Power of Attorney Act without change, require only the principal’s signature and treat notarization as a strong recommendation, because a notarized signature is presumed genuine. Even where the statute is silent, practice is not: a county recorder will not record a deed signed by an agent whose power is not notarized, and many banks refuse an unnotarized document. So the safe rule everywhere is to notarize a financial power of attorney, and to add witnesses where your state asks for them.`,
  tool: 'sign', toolDefaults: { doc: 1 }, toolLocked: ['doc'],
  body: (h) => `
<h2>Power of attorney notarized or witnessed: what each state requires</h2>
<p>The table lists, for every state, who must be present when a financial power of attorney is signed. A rule such as “two witnesses or a notary” means either route is valid on its own. “A notary and two witnesses” means both, at the same sitting.</p>
${allStatesTable(h, 'poa', 'Financial power of attorney: signing rule of every state')}
<h2>Who can be a witness</h2>
<p>Statutes that ask for witnesses usually exclude the agent, and often the agent’s spouse or relatives, and sometimes anyone who would inherit from the principal. The notary is normally allowed to act as one of the witnesses only if the statute says so; when in doubt, bring two disinterested adults in addition to the notary.</p>
<h2>Health care documents follow other rules</h2>
<p>A ${h.a('medical-power-of-attorney', 'medical power of attorney')} or ${h.a('living-will', 'living will')} is governed by the state’s health care decisions law. ${n(N.hcTwoW())} states ask for two witnesses, with stricter limits on who may sign as witness (often not a relative, an heir or an employee of the treating facility); ${n(N.hcNotaryOk())} accept or require a notary.</p>
${h.mini('sign', { title: 'Check a health care directive', defaults: { doc: 2 } })}
<h2>Remote and electronic notarization</h2>
<p>Most states now allow remote online notarization through an audio-video platform, and several allow electronic signatures on a power of attorney. The rules on witnesses do not disappear online: a state that wants two witnesses wants them on the call or in the room, so check before using an online notary service.</p>
<h2>If a power of attorney was not notarized</h2>
<p>Where the statute required a notary, an unnotarized document is generally invalid and should be signed again while the principal can still do it. Where the statute did not, it may be valid but hard to use; the agent can be asked to sign an affidavit, and the bank may still refuse. Re-signing before a notary is cheaper than a dispute.</p>`,
  faqs: [
    { q: 'Can a notary also be a witness on a power of attorney?', a: 'Only where the state statute allows it. New York, for example, lets the notary count as one of the two witnesses; elsewhere, bring witnesses who are not the notary. A notary’s main job is to confirm the signer’s identity and that the signature is voluntary, which is a different role from a witness. If the rules are unclear, using separate witnesses is the safer choice and costs little extra.' },
    { q: 'Can a family member witness a power of attorney?', a: 'Often not. Many statutes bar the agent and the agent’s spouse from witnessing, and some bar any relative or heir of the principal. The goal is a witness with nothing to gain, who can later confirm that the principal signed freely. Use neighbors, colleagues or bank staff instead. Read the witness section of your state form before the signing, because it usually lists who is disqualified.' },
    { q: 'Is an online notary valid for a power of attorney?', a: 'In states that authorize remote online notarization, yes, with an approved platform and identity checks. The session is recorded, and the notary must follow the rules of the state where they are commissioned. Witness requirements still apply and must be met on the same session. Before you rely on it, ask the bank or title company that will receive the document whether it accepts electronically notarized powers.' },
    { q: 'Does a revocation also need a notary?', a: 'No statute usually demands it, but a notarized revocation is much easier to prove if anyone questions it later. It is also required to remove a recorded power from the county land records, since the recorder generally accepts only acknowledged documents. Whatever form you use, send a copy of the revocation to the former agent and to every bank or office that relied on the old power.' },
  ],
  related: ['how-to-get-power-of-attorney', 'power-of-attorney-revocation-form', 'medical-power-of-attorney', 'general-power-of-attorney-form'],
  sources: [],
});
