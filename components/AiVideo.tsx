import React from 'react';
import { Camera, Sparkles, MessageSquareReply } from 'lucide-react';

// What "AI video marketing" means, in the owner's terms: what they get, not how the tools work.
const POINTS = [
  { icon: <Camera className="w-7 h-7" />, title: 'Real video of you. AI does the busywork.', body: 'We film you, your crew or your team at your business. AI helps us edit faster and turn one shoot into many short videos and ad versions, so you are in front of local people every week without filming every week.' },
  { icon: <Sparkles className="w-7 h-7" />, title: 'Found when people ask AI who to call.', body: 'More people now ask ChatGPT, Google’s AI answers and other assistants for a contractor, a mechanic or a dentist near them. We build your website and content so those tools can read it and recommend you. One of our dental clients is already getting enquiries this way.' },
  { icon: <MessageSquareReply className="w-7 h-7" />, title: 'No lead left waiting.', body: 'Every enquiry gets an automatic text and email reply with a way to book, including outside office hours, so nothing sits in an inbox while you are on a job or with a customer.' },
];

const AiVideo: React.FC = () => (
  <section id="ai-video" className="bg-brand-dark text-white py-16 md:py-24 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="inline-block text-xs uppercase tracking-wider font-bold text-brand-purpleLight border border-brand-purple/40 rounded-full px-3 py-1 mb-4">Local AI video marketing agency</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">What “AI Video Marketing” Means for You</h2>
        <p className="text-lg md:text-xl text-brand-silver max-w-3xl mx-auto">You don’t need to learn any of it. Here is what it changes for your business.</p>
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
      <p className="text-center text-brand-silver mt-10 max-w-2xl mx-auto">The video is still you. People hire the contractor, the dentist or the shop they have seen and trust. AI helps us make more of it, faster, and get it in front of the right people.</p>
    </div>
  </section>
);
export default AiVideo;
