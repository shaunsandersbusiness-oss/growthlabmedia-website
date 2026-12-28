import { SITE, HOME, BOOK, HOME_FAQS } from './site';
import { PAGES } from './pages';
import { LEGAL } from './legal';

// What goes in the <head> for a given address: title, description, canonical address, and the structured data
// (schema.org JSON-LD) that tells search engines and AI assistants who the business is and what the page answers.
const abs = (p: string) => SITE.url + (p === '/' ? '/' : p);
const ORG_ID = SITE.url + '/#business';

const business = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url + '/',
  email: SITE.email,
  telephone: '+1-917-683-8034',
  logo: SITE.url + '/logo.png',
  image: SITE.url + '/og-image.jpg',
  slogan: SITE.tagline,
  description: SITE.summary,
  address: { '@type': 'PostalAddress', addressLocality: SITE.base.city, addressRegion: SITE.base.region, addressCountry: SITE.base.country },
  areaServed: SITE.areas.map(name => ({ '@type': 'AdministrativeArea', name })),
  founder: { '@type': 'Person', name: SITE.founder, sameAs: [SITE.founderLinkedIn] },
  sameAs: [SITE.instagram, SITE.founderLinkedIn],
  knowsAbout: SITE.services,
  makesOffer: SITE.services.map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
};
const faqLd = (faqs: { q: string; a: string }[]) => ({ '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

export function headFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = PAGES.find(p => p.path === path);
  const legal = LEGAL.find(l => l.path === path);
  const book = path === '/book' || path === '/growth-audit';
  const known = path === '/' || book || !!page || !!legal;
  const title = page ? page.title : legal ? legal.title : book ? BOOK.title : path === '/' ? HOME.title : 'Page not found | Growth Lab Media';
  const description = page ? page.description : legal ? legal.description : book ? BOOK.description : HOME.description;
  const canonical = abs(book ? '/book' : known ? path : '/'); // /growth-audit is the same page as /book
  const graph: object[] = [business, { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url + '/', name: SITE.name, publisher: { '@id': ORG_ID } }];
  if (path === '/') graph.push(faqLd(HOME_FAQS));
  if (page) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') }, { '@type': 'ListItem', position: 2, name: page.nav, item: abs(page.path) }] });
    graph.push(faqLd(page.faqs));
    if (page.kind === 'service' || page.kind === 'industry' || page.kind === 'area')
      graph.push({ '@type': 'Service', name: page.h1, description: page.description, url: abs(page.path), provider: { '@id': ORG_ID }, areaServed: (page.areas || SITE.areas).map(name => ({ '@type': 'AdministrativeArea', name })) });
    if (page.kind === 'guide' || page.kind === 'case')
      graph.push({ '@type': 'Article', headline: page.h1, description: page.description, url: abs(page.path), author: { '@type': 'Person', name: SITE.founder }, publisher: { '@id': ORG_ID } });
  }
  return { title, description, canonical, known, jsonLd: { '@context': 'https://schema.org', '@graph': graph } };
}
