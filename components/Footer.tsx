import { Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PAGES } from '../content/pages';
import { SITE } from '../content/site';
import { LEGAL } from '../content/legal';
import { usePrefs, setPaused } from '../lib/prefs';

// Short names for the row of policy links.
const SHORT: Record<string, string> = { '/privacy': 'Privacy', '/terms': 'Terms', '/cookies': 'Cookies', '/privacy-choices': 'Your Privacy Choices', '/refunds': 'Refunds', '/dpa': 'DPA' };
const GROUPS: [string, string][] = [['service', 'Services'], ['industry', 'Who we help'], ['area', 'Areas we serve'], ['guide', 'Guides']];

const Footer: React.FC = () => {
  const { paused } = usePrefs();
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

        <nav aria-label="Policies" className="border-t border-white/10 pt-6 mb-6 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-xs text-brand-silver">
          {LEGAL.map(l => <Link key={l.path} to={l.path} className="hover:text-white transition-colors">{SHORT[l.path] || l.nav}</Link>)}
          <Link to="/cookies#settings" className="hover:text-white transition-colors">Cookie settings</Link>
          <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="hover:text-white transition-colors underline-offset-2 hover:underline">{paused ? 'Play animations' : 'Pause animations'}</button>
        </nav>
        <p className="text-[11px] leading-relaxed text-gray-500 mb-6 max-w-4xl">Results shown on this site are examples from specific clients and are not a guarantee. Your results will depend on your market, offer, budget and other factors. See our <Link to="/terms" className="underline hover:text-white">Terms</Link>.</p>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>A local AI video marketing agency based in Staten Island, NY. Serving North and Central New Jersey, Staten Island, Brooklyn and Manhattan.</p>
            <p className="mt-1">© {new Date().getFullYear()} Growth Lab Media. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            <a href={SITE.phoneHref} className="hover:text-white transition-colors">{SITE.phone}</a>
            <a href="mailto:hello@growthlabmedia.com" className="hover:text-white transition-colors">hello@growthlabmedia.com</a>
            <div className="flex space-x-3 border-l border-white/10 pl-4 ml-4">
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