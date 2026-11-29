import React from 'react';
import { Camera, Monitor, Settings, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeamFounder: React.FC = () => {
  return (
    <section id="founder" className="bg-brand-dark text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Team Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">One Team. Every Stage Covered.</h2>
            <p className="text-brand-silver">We don't outsource. The same team films you, runs your ads and builds your follow-up.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: "Brand Strategy", icon: <PenTool className="w-8 h-8" />, desc: "What you say and who you say it to" },
              { title: "Video Production", icon: <Camera className="w-8 h-8" />, desc: "Filmed at your business" },
              { title: "Paid Media", icon: <Monitor className="w-8 h-8" />, desc: "Meta & Google Ads" },
              { title: "Automation", icon: <Settings className="w-8 h-8" />, desc: "Follow-up & booking" }
            ].map((skill, i) => (
              <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10 text-center hover:bg-white/10 transition-colors">
                <div className="text-brand-purple mb-4 flex justify-center">{skill.icon}</div>
                <h3 className="font-bold mb-2">{skill.title}</h3>
                <p className="text-sm text-gray-400">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder Section */}
        <div className="bg-brand-black rounded-3xl p-8 md:p-12 border border-brand-purple/20 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/3">
            <div className="aspect-[3/4] bg-gray-800 rounded-2xl overflow-hidden relative group">
               <img 
                 src="https://storage.googleapis.com/msgsndr/9JxHvirqS8ttZxDOicHh/media/680bfb2040c74f068df89fd9.jpeg" 
                 alt="Shaun Sanders, founder of Growth Lab Media" loading="lazy" decoding="async" 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                 <h3 className="font-bold text-xl">Shaun Sanders</h3>
                 <p className="text-brand-purple text-sm">Founder, Growth Lab Media</p>
               </div>
            </div>
          </div>
          
          <div className="w-full md:w-2/3 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Built by Someone Who Understands <span className="text-brand-purple">Complete Systems</span></h2>
            
            <p className="text-gray-300 leading-relaxed">
              Most owners I meet are in one of three places: running on referrals and hoping, paying for leads that go nowhere, or juggling vendors and still not seeing results.
            </p>

            <p className="text-gray-300 leading-relaxed">
              That's why I built the Local Growth Engine™.
            </p>
            
            <p className="text-gray-300 leading-relaxed">
              One team that films you, runs your ads and follows up with every lead. One goal: 10-20 qualified appointments a month from people who already trust you before they call.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Based in Staten Island. We work with contractors, dental practices and other local service businesses across New Jersey and New York City, and every system is built for this market.
            </p>

            <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
              <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Staten Island Based</span>
              <span className="bg-white/10 px-4 py-2 rounded-full text-sm">GoHighLevel Certified</span>
            </div>

            <div className="pt-6">
              <Link 
                to="/book"
                className="inline-block bg-white text-brand-black font-bold px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Book Your Growth Audit
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TeamFounder;