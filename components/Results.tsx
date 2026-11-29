import React from 'react';
import { PAGES } from '../content/pages';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Results: React.FC = () => {
  const cases = [
    {
      industry: "Audio Visual Services – Hackensack, NJ",
      quote: "15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch. The Local Growth Engine™ actually works.",
      attribution: "— Jaime Sanchez, Vanguard AV",
      stat: "$30K",
      statLabel: "in 2 Weeks"
    },
    {
      industry: "Real Estate Investment Firm",
      quote: "Generated qualified leads from two different audiences — mobile home park owners and investors. Created conversations we couldn't have started on our own.",
      attribution: "— Private Investment Group",
      stat: "2 Audiences",
      statLabel: "One Campaign"
    }
  ];

  return (
    <section id="results" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 border border-green-500/20">
            <Check className="w-3 h-3" /> In our clients' words
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
            What Clients Have Seen
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cases.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="bg-brand-black text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  {item.industry}
                </span>
              </div>
              
              <blockquote className="italic text-gray-600 border-l-4 border-brand-silver pl-4 mb-8 flex-grow text-lg">
                "{item.quote}"
              </blockquote>

              <div className="flex items-end justify-between border-t border-gray-200 pt-6">
                 <div>
                    <cite className="text-brand-purple font-bold not-italic block text-sm md:text-base">
                      {item.attribution}
                    </cite>
                 </div>
                 <div className="text-right">
                    <div className="text-3xl md:text-4xl font-bold text-[#10B981] leading-none">{item.stat}</div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mt-1">{item.statLabel}</div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Case studies: same card for each */}
        <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {PAGES.filter(p => p.kind === 'case').map(p => (
            <Link key={p.path} to={p.path} className="group flex flex-col rounded-3xl border border-brand-purple/30 bg-brand-purple/5 hover:bg-brand-purple/10 p-8 transition-colors">
              <span className="text-xs uppercase tracking-wider font-bold text-brand-purple mb-2">Case study · {p.nav}</span>
              <span className="font-bold text-brand-black text-xl leading-snug mb-5">{p.h1.split(': ')[1]}</span>
              <span className="grid grid-cols-2 gap-4 mb-6">
                {(p.stats || []).slice(0, 2).map(s => (
                  <span key={s.label}><span className="block text-3xl font-bold text-brand-purple leading-none">{s.value}</span><span className="block text-sm text-gray-600 mt-1">{s.label}</span></span>
                ))}
              </span>
              <span className="mt-auto text-brand-purple font-semibold">Read the case study <span className="inline-block group-hover:translate-x-1 transition-transform">→</span></span>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-brand-black mb-6">Your Results Are Next</h3>
          <Link 
            to="/book" 
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-purple hover:bg-brand-purpleLight text-white rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-brand-purple/50"
          >
            Book Your Growth Audit →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Results;