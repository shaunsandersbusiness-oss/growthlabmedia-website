import React from 'react';
import { Users, PhoneMissed, Shuffle } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="bg-white text-brand-black py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-brand-black">
            Which One Sounds Like You?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Most owners we meet do great work and are stuck in one of these three spots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-gray-200 -z-0"></div>

          <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">Running on Referrals</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> Great months, then a gap in the calendar</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> No way to turn it up when you need the work</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> Growth depends on who happens to mention you</li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">Good work, unpredictable calendar</p>
          </div>

          <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <PhoneMissed className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">Paying for Leads That Go Nowhere</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> Leads that are shared, cold, or just shopping on price</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> Enquiries come in and nobody replies in time</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> You can't tell what the money actually brought in</li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">Money going out, hard to say what came back</p>
          </div>

          <div className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Shuffle className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">Juggling Vendors</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> A video company, an ads guy and software that don't talk to each other</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> You end up being the project manager</li>
              <li className="flex items-start"><span className="text-red-500 mr-2">✗</span> When results dip, everyone points at someone else</li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">Typically $5,500+/mo across three vendors</p>
          </div>

        </div>

        <div className="mt-12 md:mt-16 text-center">
          <p className="text-2xl md:text-3xl font-bold text-brand-purple mb-4">
            What if one team owned all of it, from the first video to the booked appointment?
          </p>
          <p className="text-lg text-gray-500">
            That's the Local Growth Engine™.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;