import React from 'react';
import { Instagram, CalendarCheck, UserPlus, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-brand-black to-[#2e1065] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready for a Calendar You Can Plan Around?
        </h2>
        <p className="text-xl text-brand-silver mb-12 max-w-2xl mx-auto">
          We take on five new businesses per quarter. It starts with a free 45-minute look at your marketing.
          </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Option 1: Quick Question */}
          <a 
            href="mailto:shaun.sanders@growthlabmedia.com"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-8 rounded-2xl border border-white/10 transition-all group"
          >
            <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Quick Question?</h3>
            <p className="text-sm text-gray-300 mb-6">Not ready for a call? Email us, or call or text (917) 683-8034, and we'll answer it straight.</p>
            <span className="text-brand-purpleLight font-bold text-sm">Send a Message &rarr;</span>
          </a>

          {/* Option 2: Audit - Primary */}
          <Link 
            to="/book"
            className="bg-brand-purple hover:bg-brand-purpleLight p-8 rounded-2xl border border-brand-purple shadow-xl transform md:-translate-y-4 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-white/20 px-3 py-1 rounded-bl-lg text-xs font-bold">MOST POPULAR</div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <CalendarCheck className="w-6 h-6 text-brand-purple" />
            </div>
            <h3 className="text-xl font-bold mb-2">Local Growth Audit</h3>
            <p className="text-sm text-purple-100 mb-6">A free 45-minute call. We look at how you get work today and show you where leads are being lost.</p>
            <span className="bg-white text-brand-purple px-6 py-2 rounded-full font-bold text-sm">Book Your Growth Audit &rarr;</span>
          </Link>

          {/* Option 3: Follow */}
          <a 
            href="https://www.instagram.com/_shaunsanders/"
            target="_blank"
            rel="noreferrer"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm p-8 rounded-2xl border border-white/10 transition-all group"
          >
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Free Tips</h3>
            <p className="text-sm text-gray-300 mb-6">Weekly breakdowns on getting more local customers. Learn before you invest.</p>
            <span className="text-brand-purpleLight font-bold text-sm">Follow Us &rarr;</span>
          </a>
        </div>

        <div className="mt-12 text-sm text-brand-silver">
          Five new businesses per quarter • Built in 90 days • No obligation on the audit
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;