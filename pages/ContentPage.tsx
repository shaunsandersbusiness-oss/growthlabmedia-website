import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { PAGES, type Page } from '../content/pages';

const KIND: Record<Page['kind'], string> = { service: 'Services', industry: 'Who we help', area: 'Areas we serve', guide: 'Guides', case: 'Case studies' };

// One template for every service, industry, area and guide page. The words come from content/pages.ts.
const ContentPage: React.FC<{ page: Page }> = ({ page }) => {
  const related = page.related.map(path => PAGES.find(p => p.path === path)).filter(Boolean) as Page[];
  return (
    <div className="min-h-screen bg-brand-black text-white overflow-x-hidden">
      <Navbar />
      <main>
        <header className="bg-hero-gradient pt-32 pb-16 md:pt-40 md:pb-20 border-b border-white/10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="text-xs text-brand-silver mb-6">
              <Link to="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span> <span>{KIND[page.kind]}</span> <span className="mx-1">/</span> <span className="text-white">{page.nav}</span>
            </nav>
            {page.kind === 'case' && <span className="inline-block text-xs uppercase tracking-wider font-bold text-brand-purpleLight border border-brand-purple/40 rounded-full px-3 py-1 mb-4">Case study</span>}
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">{page.h1}</h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">{page.intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/book" className="inline-flex items-center justify-center bg-brand-purple hover:bg-brand-purpleLight text-white px-6 py-3 rounded-lg font-bold transition-colors">
                Book a free Growth Audit <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/#system" className="inline-flex items-center justify-center border border-white/20 hover:border-white/50 text-white px-6 py-3 rounded-lg font-semibold transition-colors">See the Local Growth Engine™</Link>
            </div>
          </div>
        </header>

        {page.kind === 'case' && page.stats && (
          <section aria-label="Results at a glance" className="bg-white text-brand-black border-b border-gray-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
              {page.facts && (
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 pb-8 mb-8 border-b border-gray-200">
                  {page.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">{k}</dt>
                      <dd className="font-semibold text-gray-900">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {page.stats.map(s => (
                  <div key={s.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-5 flex flex-col">
                    <div className="text-3xl md:text-4xl font-bold text-brand-purple leading-none mb-2">{s.value}</div>
                    <div className="font-semibold text-gray-900 leading-snug">{s.label}</div>
                    <div className="text-sm text-gray-500 mt-1">{s.note}</div>
                  </div>
                ))}
              </div>
              {page.statsNote && <p className="text-xs text-gray-500 mt-5">{page.statsNote}</p>}
            </div>
          </section>
        )}

        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-14">
          {page.sections.map(s => (
            <section key={s.h2}>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{s.h2}</h2>
              {s.body.map((t, i) => <p key={i} className="text-gray-300 leading-relaxed mb-4">{t}</p>)}
              {s.bullets && (
                <ul className="space-y-3 mt-2">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex items-start text-gray-300"><CheckCircle className="w-5 h-5 text-brand-purpleLight mr-3 mt-0.5 flex-shrink-0" /><span>{b}</span></li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Questions people ask</h2>
            <div className="space-y-4">
              {page.faqs.map(f => (
                <div key={f.q} className="border border-white/10 rounded-xl p-5 bg-white/5">
                  <h3 className="font-semibold text-white mb-2">{f.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-brand-purple/40 bg-brand-purple/10 p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">See what this looks like for your business</h2>
            <p className="text-gray-300 mb-6">The Local Growth Audit is a free 45-minute call. We look at your ads, content, CRM and follow-up, and show you where leads are being lost. No obligation.</p>
            <Link to="/book" className="inline-flex items-center justify-center bg-brand-purple hover:bg-brand-purpleLight text-white px-6 py-3 rounded-lg font-bold transition-colors">Book your Growth Audit <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </section>

          {related.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4">Related</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {related.map(r => (
                  <li key={r.path}><Link to={r.path} className="block border border-white/10 hover:border-brand-purple/60 rounded-xl p-4 transition-colors"><span className="font-semibold text-white">{r.nav}</span><span className="block text-sm text-brand-silver mt-1">{r.description}</span></Link></li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};
export default ContentPage;
