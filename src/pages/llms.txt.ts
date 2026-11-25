/** llms.txt (RECETTE §21), generated from the page registry. */
import { PAGES } from '../lib/pages';
import { SITE_URL, LAST_UPDATED, SITE_NAMES } from '../data/site-config';
import { route } from '../i18n/routes';
import { GROUPS } from '../i18n/nav';
import { N_STATES, RETRIEVED } from '../lib/engine/poa';
export function GET() {
  const lines = [
    `# ${SITE_NAMES.en}`, '',
    `> How to sign a power of attorney and a health care directive in each of the ${N_STATES} US jurisdictions (50 states and DC): notary, witnesses, who may not witness, whether the power survives incapacity, and the guardianship that applies when nothing was signed, each read in the statute on ${RETRIEVED}. Free calculators: signing checker, validity check, guardianship or POA route, cost estimates, emergency guardianship dates, IRS Form 2848 periods. Independent site published by Radif Partners, not a law firm; no legal advice. Last updated ${LAST_UPDATED}.`, '',
    ...GROUPS.flatMap((g) => [`## ${g.label}`, ...PAGES.filter((p) => p.group === g.id).map((p) => `- [${p.nav}](${SITE_URL}${route(p.id, 'en')}): ${p.card}`), '']),
    '## About', `- [How we read the laws](${SITE_URL}${route('method', 'en')})`, `- [About](${SITE_URL}${route('about', 'en')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
