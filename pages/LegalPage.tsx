import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PrivacyControls from '../components/PrivacyControls';
import { LEGAL, type Legal } from '../content/legal';

// One template for every policy page. The words come from content/legal.ts.
const LegalPage: React.FC<{ page: Legal }> = ({ page }) => (
  <div className="min-h-screen bg-brand-black text-white overflow-x-hidden">
    <Navbar />
    <main>
      <header className="bg-hero-gradient pt-32 pb-12 md:pt-40 md:pb-14 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-brand-silver mb-6"><Link to="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span> <span className="text-white">{page.nav}</span></nav>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-4">{page.h1}</h1>
          <p className="text-sm text-brand-silver mb-5">Last updated: {page.updated}</p>
          <p className="text-lg text-gray-300 leading-relaxed">{page.intro}</p>
        </div>
      </header>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {page.controls && <PrivacyControls />}
        {page.sections.map(s => (
          <section key={s.h2}>
            <h2 className="text-2xl font-bold mb-3">{s.h2}</h2>
            {(s.body || []).map((t, i) => <p key={i} className="text-gray-300 leading-relaxed mb-3">{t}</p>)}
            {s.bullets && <ul className="space-y-3 mt-2">{s.bullets.map((b, i) => <li key={i} className="flex items-start text-gray-300"><CheckCircle className="w-5 h-5 text-brand-purpleLight mr-3 mt-0.5 flex-shrink-0" /><span>{b}</span></li>)}</ul>}
          </section>
        ))}
        <nav aria-label="Policies" className="border-t border-white/10 pt-8">
          <h2 className="text-sm uppercase tracking-wider text-brand-silver font-semibold mb-3">All policies</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {LEGAL.map(l => <li key={l.path}><Link to={l.path} className={l.path === page.path ? 'text-white font-semibold' : 'text-brand-purpleLight hover:text-white'}>{l.nav}</Link></li>)}
          </ul>
        </nav>
      </article>
    </main>
    <Footer />
  </div>
);
export default LegalPage;
