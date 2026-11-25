import { definePage } from '../../lib/page-types';
import { LPS, st } from '../../lib/engine/poa';
import { num } from '../../lib/fmt';
const total = () => LPS.reduce((a, x) => a + x.days, 0);
export default definePage({
  id: 'lps-conservatorship', group: 'guardianship', order: 340, slug: 'lps-conservatorship',
  nav: 'LPS conservatorship (California)', card: 'From a 5150 hold to a one-year conservatorship: each step and its deadline.',
  title: 'LPS Conservatorship 2026: California Holds and Deadlines',
  description: 'LPS conservatorship in California for 2026: the 5150, 5250 and 30-day holds, temporary and one-year conservatorship, and the person\'s rights at each step.',
  h1: 'LPS conservatorship in California',
  intro: `An <strong>LPS conservatorship</strong> is California’s court process for an adult gravely disabled by a serious mental illness or chronic alcoholism. Used to its maximum, the chain of holds and orders below runs ${num(total())} days.`,
  resume: `The Lanterman-Petris-Short Act of 1967 governs involuntary psychiatric treatment in California. It is a ladder of short holds that can lead to a conservatorship. A peace officer or designated clinician can place a person on a 72-hour hold, known by its section number 5150, if they are a danger to self or others or gravely disabled. A 14-day certification for intensive treatment can follow, then in some counties an additional 30 days for grave disability. If the person still cannot provide for food, clothing or shelter, the county public guardian or conservatorship investigator can petition for a temporary conservatorship and then a one-year LPS conservatorship, renewable each year. LPS conservatorship differs from a probate conservatorship: it is aimed at treatment, the person has a right to a jury trial and to counsel, and the conservator can consent to psychiatric placement and medication under court-set powers.`,
  tool: 'lps',
  body: (h) => `
<h2>LPS conservatorship timeline</h2>
${h.table(['Step', 'Section', 'Maximum'], LPS.map((x) => [x.label, x.cite, `${num(x.days)} days`]), 'Holds and orders under the Lanterman-Petris-Short Act')}
<h2>Rights of the person</h2>
<ul><li>A certification review hearing for the 14-day hold, and the right to a writ of habeas corpus.</li><li>A lawyer, often the public defender, and a jury trial on the conservatorship.</li><li>Yearly review: the conservatorship ends after one year unless renewed.</li></ul>
<h2>LPS versus probate conservatorship</h2>
<p>A probate ${h.a('conservatorship', 'conservatorship')} serves adults who cannot care for themselves or their finances for reasons such as dementia; the family usually petitions. LPS serves serious mental illness; the county petitions after a hold. California’s probate statute is ${st('CA').g.cite.replace(/\.$/, '')}.</p>
${h.mini('route', { title: 'Could a directive or power of attorney help first?', defaults: { st: 5, need: 2 } })}
<h2>Planning ahead</h2>
<p>A ${h.a('psychiatric-advance-directive', 'psychiatric advance directive')} and a health care agent cannot prevent a hold but give the treatment team your wishes and a person to talk to.</p>`,
  faqs: [
    { q: 'What does gravely disabled mean under LPS?', a: 'It means a person cannot provide for basic personal needs for food, clothing or shelter because of a mental health disorder or chronic alcoholism. Recent amendments also cover a person who cannot provide for their own personal safety or necessary medical care. A diagnosis alone is not enough: the condition must actually prevent the person from meeting those needs, and the county must prove it in court.' },
    { q: 'Who becomes the LPS conservator?', a: 'Often the county public guardian, who is also the usual petitioner. The court can instead appoint a family member or another suitable person if it finds them able to handle the duties, which include arranging placement and consenting to treatment within the powers the court sets. Relatives who want to serve should tell the conservatorship investigator early and attend the hearing.' },
    { q: 'Can an LPS conservatorship last more than a year?', a: 'Only through renewal. An LPS conservatorship ends automatically after one year unless the conservator petitions to renew it. The person keeps the right to counsel and can ask for a jury trial, and the court or jury must again find that they are gravely disabled. Renewals can be repeated each year, so some conservatorships last much longer in practice.' },
  ],
  related: ['conservatorship', 'psychiatric-advance-directive', 'power-of-attorney-california', 'guardianship-and-conservatorship'],
  sources: [['California Welfare and Institutions Code, LPS Act (§ 5000 et seq.)', 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=WIC&division=5.&title=&part=1.&chapter=&article=']],
});
