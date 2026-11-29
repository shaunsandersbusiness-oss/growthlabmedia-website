import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PAGES } from '../content/pages';

const GROUPS: [string, string, string][] = [
  ['service', 'What we do', 'Each part of the system, explained.'],
  ['industry', 'Who we help', 'How it works for your kind of business.'],
  ['area', 'Where we work', 'North and Central New Jersey and New York City.'],
];

// Home page section that links to every service, industry and area page.
const Explore: React.FC = () => (
  <section id="services" className="bg-slate-50 text-brand-black py-16 md:py-24 border-y border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Find the Part That Fits You</h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">One system, built around your trade and your towns.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {GROUPS.map(([kind, title, sub]) => (
          <div key={kind} className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
            <h3 className="text-xl font-bold mb-1">{title}</h3>
            <p className="text-sm text-gray-500 mb-5">{sub}</p>
            <ul className="divide-y divide-gray-100">
              {PAGES.filter(p => p.kind === kind).map(p => (
                <li key={p.path}>
                  <Link to={p.path} className="group flex items-center justify-between py-3 font-medium text-gray-800 hover:text-brand-purple transition-colors">
                    <span>{p.nav}</span>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-purple group-hover:translate-x-1 transition-all flex-shrink-0 ml-3" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-center mt-10 text-gray-600">
        New to all this? Start with{' '}
        <Link to="/local-business-marketing-guide" className="text-brand-purple font-semibold hover:underline">how local service businesses get more leads</Link>.
      </p>
    </div>
  </section>
);
export default Explore;
