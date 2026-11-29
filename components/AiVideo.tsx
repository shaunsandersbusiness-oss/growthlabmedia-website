import React from 'react';
import { Users, Sparkles, TrendingUp } from 'lucide-react';

// What "AI video marketing" means here, in Shaun's words: we use AI to understand a client's customers; to build the
// plan, the SEO, the website and the strategy; to create content and ads that convert into booked appointments; and to
// adapt to changes in trends and the market. Do not add other claims about how AI is used.
const POINTS = [
  { icon: <Users className="w-7 h-7" />, title: 'A plan built around your customers.', body: 'We use AI to understand the people you want more of: what they are looking for, what they ask before they call, and what makes them choose one business over another. Your plan and strategy come from that.' },
  { icon: <Sparkles className="w-7 h-7" />, title: 'Your website, SEO, content and ads, built from the plan.', body: 'Everything is created around what we learn, so it speaks to those customers directly and is made to convert into booked appointments, not just views and clicks.' },
  { icon: <TrendingUp className="w-7 h-7" />, title: 'It keeps adapting.', body: 'Trends shift and your market changes. We use AI to spot what is changing and adjust your plan, your content and your ads, so your marketing does not go stale.' },
];

const AiVideo: React.FC = () => (
  <section id="ai-video" className="bg-brand-dark text-white py-16 md:py-24 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="inline-block text-xs uppercase tracking-wider font-bold text-brand-purpleLight border border-brand-purple/40 rounded-full px-3 py-1 mb-4">Local AI video marketing agency</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">What “AI Video Marketing” Means for You</h2>
        <p className="text-lg md:text-xl text-brand-silver max-w-3xl mx-auto">We use AI to plan, build and keep adapting your marketing around your customers.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POINTS.map(p => (
          <div key={p.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <div className="text-brand-purpleLight mb-4">{p.icon}</div>
            <h3 className="text-xl font-bold mb-3 leading-snug">{p.title}</h3>
            <p className="text-gray-300 leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-brand-silver mt-10 max-w-2xl mx-auto">You don’t have to learn or manage any of it. You see the result: more of the right people booking.</p>
    </div>
  </section>
);
export default AiVideo;
