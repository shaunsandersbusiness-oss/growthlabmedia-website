import React from 'react';
import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Comparison: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6">
            One Team vs. Piecing It Together
          </h2>
          <p className="text-xl text-gray-600">
            Same budget. Very different result.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Piecemeal Approach */}
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 border-b border-gray-200 pb-4">
              Piecing It Together
            </h3>
            <ul className="space-y-4">
              {[
                "A video company that hands you footage and leaves",
                "An ads person sending clicks to a generic page",
                "Software you have to set up yourself",
                "You manage all of them",
                "Leads slip through the gaps between them",
                "Nobody answers for the result",
                "Good months and bad months"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-gray-600">
                  <X className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-gray-200 text-center font-bold text-gray-500">
              Result: Expensive, tiring, unpredictable
              <span className="block mt-2 text-sm text-red-500/80 font-normal">Typical cost: $5,500+/mo across 3 vendors and nobody accountable</span>
            </div>
          </div>

          {/* Full Funnel Approach */}
          <div className="bg-brand-black text-white p-8 rounded-3xl border border-brand-purple shadow-2xl relative overflow-hidden">
             {/* Shine effect */}
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-brand-purple blur-3xl opacity-20"></div>

            <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/20 pb-4 flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              The Local Growth Engine™
              <span className="text-xs bg-brand-purple px-2 py-1 rounded text-white whitespace-nowrap">RECOMMENDED</span>
            </h3>
            <ul className="space-y-4">
              {[
                "One team does the video, the ads and the follow-up",
                "Built to work together from day one",
                "Every enquiry gets a reply within minutes",
                "You see leads, bookings and cost every month",
                "One number to call when something's off",
                "Gets better each month it runs",
                "A calendar you can plan around"
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <Check className="w-5 h-5 text-brand-purpleLight mr-3 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-white/20 text-center font-bold text-brand-purpleLight">
              Result: Steady, measurable, yours
              <span className="block mt-2 text-sm font-normal">One investment. One team. One result.</span>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-brand-purple/5 p-8 rounded-2xl border border-brand-purple/20 text-center">
            <blockquote className="text-lg md:text-xl font-medium text-brand-dark italic mb-4">
              "15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch. The Local Growth Engine™ actually works."
            </blockquote>
            <cite className="text-brand-purple font-bold not-italic block">
              — Jaime Sanchez, Vanguard AV | Hackensack, NJ
            </cite>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link 
            to="/book" 
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-purple hover:bg-brand-purpleLight text-white rounded-lg font-bold text-lg transition-all"
          >
            Book Your Growth Audit
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Comparison;