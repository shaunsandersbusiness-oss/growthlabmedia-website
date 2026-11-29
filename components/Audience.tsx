import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Audience: React.FC = () => {
  return (
    <section className="bg-brand-black text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for Contractors, Dental Practices and Businesses Like Them
          </h2>
          <p className="text-brand-silver">We take on five new businesses a quarter, so fit matters.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Fit */}
          <div className="bg-white/5 p-8 rounded-2xl border border-brand-purple/30">
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
              <span className="bg-green-500/20 text-green-400 p-2 rounded-lg mr-3">
                 <CheckCircle size={24} />
              </span>
              You're a fit if...
            </h3>
            <ul className="space-y-4">
              {[
                "You run a contracting company or a dental practice, or another local service business that wins work the same way: HVAC, plumbing, electrical, roofing, landscaping, pool installation, auto services and similar",
                "You want a calendar you can plan around, not feast-or-famine months",
                "You're in North or Central New Jersey, Staten Island, Brooklyn or Manhattan",
                "You're doing $250K or more a year",
                "You can take on more jobs or more customers right now",
                "You can commit to 90 days. It takes that long to build properly"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Not a Fit */}
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 opacity-75">
            <h3 className="text-2xl font-bold mb-6 text-gray-300 flex items-center">
              <span className="bg-red-500/20 text-red-400 p-2 rounded-lg mr-3">
                 <XCircle size={24} />
              </span>
              You're NOT a fit if...
            </h3>
            <ul className="space-y-4">
              {[
                "You want leads next week without building anything behind them",
                "You only want someone to post on social media",
                "You'd rather manage each vendor and every creative decision yourself",
                "You can't give it 90 days",
                "You're already at capacity and can't take on more work"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-gray-400">
                  <XCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link 
            to="/book"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-brand-black hover:bg-gray-200 rounded-lg font-bold text-lg transition-all"
          >
            See How This Works for Your Business
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Audience;