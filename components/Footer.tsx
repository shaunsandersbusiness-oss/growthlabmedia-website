import { Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PAGES } from '../content/pages';
import { LEGAL } from '../content/legal';
import { SITE } from '../content/site';

const GROUPS: [string, string][] = [['service', 'Services'], ['industry', 'Who we help'], ['area', 'Areas we serve'], ['guide', 'Guides']];

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-12 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tighter text-white">
              GROWTH LAB <span className="text-brand-purple">MEDIA</span>
            </h2>
            <p className="text-sm text-brand-silver mt-2">
              From invisible to inevitable.
            </p>
            <a href="https://www.instagram.com/_shaunsanders/" target="_blank" rel="noreferrer" className="text-xs text-brand-purpleLight mt-2 block hover:text-white transition-colors">
              Free weekly tips on getting more local customers → Follow @_shaunsanders
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-brand-silver">
            <span>Brand Foundation</span>
            <span className="text-brand-purple">•</span>
            <span>Attention Engine</span>
            <span className="text-brand-purple">•</span>
            <span>Conversion Mechanism</span>
            <span className="text-brand-purple">•</span>
            <span>Growth Loop</span>
          </div>
        </div>

        <nav aria-label="Site" className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8 mb-8 text-sm">
          {GROUPS.map(([kind, label]) => (
            <div key={kind}>
              <h3 className="text-white font-semibold mb-3">{label}</h3>
              <ul className="space-y-2">
                {PAGES.filter(p => p.kind === kind).map(p => (
                  <li key={p.path}><Link to={p.path} className="text-brand-silver hover:text-white transition-colors">{p.nav}</Link></li>
                ))}
                {kind === 'guide' && PAGES.filter(p => p.kind === 'case').map(p => (
                  <li key={p.path}><Link to={p.path} className="text-brand-silver hover:text-white transition-colors">Case study: {p.nav}</Link></li>
                ))}
                {kind === 'guide' && <li><Link to="/book" className="text-brand-silver hover:text-white transition-colors">Free Local Growth Audit</Link></li>}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>A local AI video marketing agency based in Staten Island, NY. Serving North and Central New Jersey, Staten Island, Brooklyn and Manhattan.</p>
            <p className="mt-1">© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
            <p className="mt-1">Mailing address only, not open to visitors: {SITE.mailingAddress}</p>
            <p className="mt-2 space-x-4">
              {LEGAL.map(l => <Link key={l.path} to={l.path} className="text-brand-silver underline hover:text-white transition-colors">{l.nav}</Link>)}
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4 whitespace-nowrap md:shrink-0 md:ml-8">
            <a href={SITE.phoneHref} className="hover:text-white transition-colors">{SITE.phone}</a>
            <a href="mailto:shaun.sanders@growthlabmedia.com" className="hover:text-white transition-colors">shaun.sanders@growthlabmedia.com</a>
            <div className="flex space-x-3 border-white/10 sm:border-l sm:pl-4">
              <a href="https://www.instagram.com/_shaunsanders/" target="_blank" rel="noreferrer" className="hover:text-brand-purple transition-colors">
                <Instagram size={16} aria-label="Instagram" />
              </a>
              <a href="https://www.linkedin.com/in/shaunsanders/" target="_blank" rel="noreferrer" className="hover:text-brand-purple transition-colors">
                <Linkedin size={16} aria-label="LinkedIn" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;