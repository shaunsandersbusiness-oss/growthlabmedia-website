import React from 'react';
import { Video, BarChart2, Cpu } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="bg-white text-brand-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-black">
            Tired of Piecing Together Your Marketing?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stop hiring three vendors who don't talk to each other. The Local Growth Engine™ handles attraction, conversion, closing, and scaling — one system, one team, one result.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting dashed line for desktop */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-gray-200 -z-0"></div>

          {/* Problem 1 */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Video className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">The Video Agency</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> Makes cool content but doesn't run ads
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> You're left figuring out distribution
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> No connection to actual revenue
              </li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">~$3,000/mo with zero lead tracking</p>
          </div>

          {/* Problem 2 */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <BarChart2 className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">The Ads Guy</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> Runs campaigns but has no content strategy
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> Sends traffic to generic landing pages
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> No CRM or follow-up system in place
              </li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">~$2,000/mo sending traffic to a generic page</p>
          </div>

          {/* Problem 3 */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative z-10 group">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Cpu className="w-8 h-8 text-gray-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-center">The Automation Tool</h3>
            <ul className="space-y-3 text-gray-600 text-sm mb-6">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> Great technology without a strategy
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> You have to do all the setup yourself
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span> Totally disconnected from marketing
              </li>
            </ul>
            <p className="text-center text-xs text-gray-400 italic">$500/mo you're paying to set up yourself</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-2xl md:text-3xl font-bold text-brand-purple mb-4">
            What if one team owned the entire pipeline — and every stage fed the next?
          </p>
          <p className="text-lg text-gray-500">
            That's the Local Growth Engine™. Not tactics. A complete, integrated system.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;