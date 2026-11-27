/** Where the link under a mini-simulator leads: the page that carries the full calculator of that kind. */
import { ROUTES, route } from '../i18n/routes';
const HOME_OF: Record<string, string> = {
  sign: 'home', valid: 'durable-power-of-attorney', route: 'guardianship-vs-power-of-attorney',
  minor: 'power-of-attorney-for-minor', irs: 'irs-2848', lps: 'lps-conservatorship', emerg: 'temporary-guardianship',
  diy: 'how-to-get-power-of-attorney', gcost: 'guardianship', lw: 'living-will',
};
export function miniHref(kind: string, here: string): string {
  const id = HOME_OF[kind];
  const target = id && ROUTES.some((r) => r.id === id) ? route(id, 'en') : route('home', 'en');
  return target === here ? '#calculator' : target;
}
