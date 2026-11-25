/** Builder of the state pages: facts and comparison tables from the engine, prose written for each state. */
import { definePage, type PageDef, type FAQ, type Helpers } from './page-types';
import { stateFacts, compareStates, lockedState, stateSources } from './blocks';
import { st, idx, signLabel, mirrorTag } from './engine/poa';
export const NEIGHBORS: Record<string, string[]> = {
  FL: ['GA', 'AL'], TX: ['OK', 'LA', 'NM', 'AR'], VA: ['MD', 'NC', 'WV', 'KY', 'TN', 'DC'], WA: ['OR', 'ID'], CA: ['OR', 'NV', 'AZ'],
  NY: ['NJ', 'CT', 'PA', 'MA', 'VT'], NC: ['VA', 'SC', 'GA', 'TN'], OH: ['PA', 'MI', 'IN', 'KY', 'WV'], PA: ['NY', 'NJ', 'OH', 'MD', 'DE', 'WV'],
  IL: ['WI', 'IN', 'IA', 'MO', 'KY'], MI: ['OH', 'IN', 'WI'], AZ: ['CA', 'NV', 'UT', 'NM'], GA: ['FL', 'AL', 'TN', 'NC', 'SC'],
};
interface StateOpts { id: string; code: string; order: number; nav: string; card: string; title: string; description: string; h1: string; intro: string; resume: string;
  /** Prose sections, written for this state only. */
  before: (h: Helpers) => string; after: (h: Helpers) => string; faqs: FAQ[]; related: string[]; extraSources?: Array<[string, string]> }
export function statePage(o: StateOpts): PageDef {
  const s = st(o.code);
  return definePage({
    id: o.id, group: 'states', order: o.order, slug: o.id, nav: o.nav, card: o.card, title: o.title, description: o.description, h1: o.h1, intro: o.intro, resume: o.resume,
    ...lockedState(o.code), toolTitle: `Who must be there when you sign in ${s.name}?`,
    body: (h) => `<h2>Next steps in ${s.name}</h2>
<ol><li><strong>Get the form.</strong> ${s.poa.form ? `${s.name} prints a free statutory form in its law (${h.ext(s.poa.url, s.poa.cite + mirrorTag(s.poa.url))}); courts and legal aid offices publish copies.` : `${s.name} has no fill-in form in its law: a lawyer or a legal aid office drafts one from ${s.poa.cite}.`}</li><li><strong>Book the signing.</strong> Bring ${signLabel(s.poa.sign)}${!s.poa.sign.n ? ', and a notary anyway if banks or real estate are involved' : ''}. Many notaries can bring witnesses; ask when you book.</li><li><strong>Hand out copies.</strong> Keep the original safe, give the agent a copy, and show it to the banks before it is needed.</li></ol>
${o.before(h)}
<h2>${s.name} rules at a glance</h2>
${stateFacts(h, o.code)}
${o.after(h)}
${h.mini('valid', { title: `Already signed one in ${s.name}? Check whether it still works`, defaults: { st: idx(o.code) }, locked: ['st'] })}
<h2>${s.name} compared with its neighbors</h2>
${compareStates(h, [o.code, ...(NEIGHBORS[o.code] ?? [])], 'poa', `Financial power of attorney: ${s.name} and nearby states`)}`,
    faqs: o.faqs, related: o.related, sources: [...stateSources(o.code), ...(o.extraSources ?? [])],
  });
}
