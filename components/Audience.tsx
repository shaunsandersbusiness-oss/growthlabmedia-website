import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Audience: React.FC = () => {
  return (
    <section className="bg-brand-black text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for Service Business Owners Ready for Systematic Growth
          </h2>
          <p className="text-brand-silver">We are selective because full systems require partnership.</p>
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
                "Tired of scattered marketing efforts and agency-hopping",
                "Want a predictable pipeline — not seasonal guessing games",
                "You're a local service business that serves your community (Contractors, HVAC, Roofing, Plumbing, Electrical, Landscaping, Home Services, Real Estate, Medical/Dental Practices, Law Firms, Auto Services, Salons, Gyms, and more)",
                "Located in North or Central New Jersey, Staten Island, Brooklyn, or Manhattan (Bergen, Hudson, Essex, Passaic, Morris, Union, Middlesex, Monmouth, Somerset and nearby counties)",
                "Doing $250K+ in annual revenue (or at least $20K/month)",
                "Ready to commit to 90 days — systems need time to compound"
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
                "Looking for quick-fix lead gen without building a real brand",
                "Not ready to invest in a complete growth system",
                "Prefer to manage every vendor and creative decision yourself",
                "Expecting results without giving the system 90 days to compound",
                "Just want social media posting with no strategy behind it"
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
            See How This Works for Your Trade
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Audience;