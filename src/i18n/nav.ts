import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/pages';
import type { Group } from '../lib/page-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Power of attorney by state', method: 'How we read the laws', about: 'About', widget: 'Embed the signing checker', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
export const GROUPS: Array<{ id: Group; label: string }> = [
  { id: 'poa', label: 'Power of attorney' },
  { id: 'states', label: 'Power of attorney by state' },
  { id: 'directives', label: 'Advance directives' },
  { id: 'guardianship', label: 'Guardianship' },
];
export const label = (id: string, _lang?: Locale) => CORE[id] ?? pageById(id)?.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id) });
const inMenu = (g: Group, lang: Locale): NavLink[] => PAGES.filter((p) => p.group === g).map((p) => link(p.id, lang));
/** Top menu by situation (trame 2026-11-25, REPORT-SITES.md): the reader's situation, not our page types; at most
 *  7 links each, a `sub` line on each. Short labels: check-layout refuses a header too full at 1,024 px. */
const SITUATIONS: Array<{ label: string; sub: string; ids: string[] }> = [
  { label: 'Sign one now', sub: 'You can still decide: who signs, the notary, the form', ids: ['how-to-get-power-of-attorney', 'does-power-of-attorney-need-to-be-notarized', 'financial-power-of-attorney', 'durable-power-of-attorney', 'medical-power-of-attorney', 'general-power-of-attorney-form', 'springing-power-of-attorney'] },
  { label: 'Medical wishes', sub: 'Write down your care choices and who speaks for you', ids: ['living-will', 'healthcare-directive', 'health-care-proxy', 'advance-directive-form', 'living-will-template', 'five-wishes-documents', 'psychiatric-advance-directive'] },
  { label: 'Parent can’t decide', sub: 'A loved one has dementia or can no longer sign', ids: ['power-of-attorney-with-dementia', 'guardianship-vs-power-of-attorney', 'guardianship', 'guardianship-and-conservatorship', 'conservatorship', 'temporary-guardianship', 'guardianship-medical'] },
  { label: 'Other cases', sub: 'A child, a car, taxes, one task, or cancelling', ids: ['power-of-attorney-for-minor', 'vehicle-power-of-attorney', 'irs-2848', 'limited-power-of-attorney', 'power-of-attorney-revocation-form', 'guardianship-forms', 'lps-conservatorship'] },
];
export function navCategories(lang: Locale): Array<NavCategory & { sub: string }> {
  return SITUATIONS.map((x) => ({ label: x.label, sub: x.sub, links: x.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
}
/** « Your state » in the menu: leads to that state's page. */
export const navChoix = (lang: Locale) => ({ label: 'Your state', choisir: 'State pages', options: [...inMenu('states', lang)].sort((a, b) => a.label.localeCompare(b.label)) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...GROUPS.map((g) => ({ label: g.label, links: inMenu(g.id, lang) })).filter((c) => c.links.length),
  { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
export const popularLinks = (lang: Locale): NavLink[] => ['does-power-of-attorney-need-to-be-notarized', 'durable-power-of-attorney', 'medical-power-of-attorney', 'living-will', 'guardianship-vs-power-of-attorney'].filter((id) => pageById(id)).map((id) => link(id, lang));
