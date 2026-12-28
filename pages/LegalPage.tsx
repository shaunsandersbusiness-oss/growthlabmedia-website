import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LEGAL, type LegalPage as Legal } from '../content/legal';

// Privacy Policy and Terms. The words come from content/legal.ts.
const LegalPage: React.FC<{ page: Legal }> = ({ page }) => (
  <div className="min-h-screen bg-brand-black text-white overflow-x-hidden">
    <Navbar />
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-16 md:pt-40">
      <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-3">{page.h1}</h1>
      <p className="text-sm text-brand-silver mb-6">Last updated: {page.updated}</p>
      <p className="text-lg text-gray-300 leading-relaxed mb-12">{page.intro}</p>
      <div className="space-y-10">
        {page.sections.map(s => (
          <section key={s.h2}>
            <h2 className="text-2xl font-bold mb-3">{s.h2}</h2>
            {s.body.map((t, i) => <p key={i} className="text-gray-300 leading-relaxed mb-3">{t}</p>)}
            {s.bullets && <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed">{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
          </section>
        ))}
      </div>
      <p className="mt-12 text-gray-300">
        See also: {LEGAL.filter(l => l.path !== page.path).map(l => <Link key={l.path} to={l.path} className="text-brand-purpleLight underline hover:text-white">{l.nav}</Link>)}
      </p>
    </main>
    <Footer />
  </div>
);
export default LegalPage;
