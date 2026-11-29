import React from 'react';
import { motion } from 'framer-motion';
import { Magnet, Filter, Handshake, TrendingUp, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const SystemExplained: React.FC = () => {
  const stages = [
    {
      id: 1,
      title: "ATTRACT",
      icon: <Magnet className="w-8 h-8 text-white" />,
      desc: "We film you, your team and your work: finished jobs for a contractor, the dentist and the office for a practice, the shop floor for anyone else. People in your towns get to know you before they ever need you.",
      result: "Local people know and trust you before they call",
      outputs: "Messaging • Video Library • Social Content"
    },
    {
      id: 2,
      title: "CONVERT",
      icon: <Filter className="w-8 h-8 text-white" />,
      desc: "Ads put those videos in front of homeowners, patients and customers in the towns you want. Each service gets its own page with a simple way to request an estimate or book a visit.",
      result: "The goal: 10-20 qualified appointments a month",
      outputs: "Ad Campaigns • Landing Pages • Lead Capture"
    },
    {
      id: 3,
      title: "CLOSE",
      icon: <Handshake className="w-8 h-8 text-white" />,
      desc: "Every enquiry gets an automatic text and email reply with a link to book, day or night. Nothing sits in an inbox while you're on a job or with a customer.",
      result: "Fewer lost leads, and people arrive already sold on you",
      outputs: "Instant Follow-up • Online Booking • Lead Tracking"
    },
    {
      id: 4,
      title: "SCALE",
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      desc: "Every month you see what was spent, how many leads and appointments it produced, and what each one cost. We put more behind what works, use AI to keep up with changes in trends and your market, and adapt the plan as they shift.",
      result: "",
      outputs: "Monthly Reporting • Adapting to Trends • New Services & Towns"
    }
  ];

  return (
    <section id="system" className="bg-brand-black py-16 md:py-24 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How It Works: Four Stages, One Team
          </h2>
          <p className="text-xl text-brand-silver max-w-3xl mx-auto">
            It starts with a plan built around your customers. Then each stage feeds the next, and the same people run all four.
          </p>
        </div>

        {/* Before stage one: the plan */}
        <div className="max-w-3xl mx-auto mb-16 md:mb-20 rounded-2xl border border-brand-purple/40 bg-brand-purple/10 p-6 md:p-8 text-center">
          <div className="text-xs uppercase tracking-wider font-bold text-brand-purpleLight mb-2">First, the plan</div>
          <h3 className="text-2xl font-bold text-white mb-3">We start by understanding your customers</h3>
          <p className="text-gray-300 leading-relaxed">Before anything is filmed or any ad runs, we use AI to study who your customers are, what they are looking for and what is working in your market. From that we build your plan, your SEO, your website and your strategy. Everything in the four stages below comes out of it.</p>
        </div>

        <div className="relative">
          {/* Center Line for Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-purple via-brand-purple/50 to-transparent -translate-x-1/2 z-0"></div>

          <div className="space-y-12 lg:space-y-0 relative">
            {stages.map((stage, index) => (
              <motion.div 
                key={stage.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''} gap-8 lg:gap-16 lg:pb-24`}
              >
                {/* Content Side */}
                <div className={`flex-1 text-center ${index % 2 === 0 ? 'lg:text-left' : 'lg:text-right'}`}>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight flex items-center justify-center lg:justify-start gap-3">
                     <span className={`lg:hidden w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-sm font-bold`}>{stage.id}</span>
                     {stage.title}
                  </h3>
                  <p className="text-brand-silver text-lg leading-relaxed mb-4">
                    {stage.desc} {stage.result && <span className="block mt-2 font-bold text-brand-purpleLight">→ {stage.result}</span>}
                  </p>
                  <div className={`inline-block border border-white/10 bg-white/5 px-4 py-2 rounded-lg text-sm text-brand-purpleLight font-medium`}>
                    {stage.outputs}
                  </div>
                </div>

                {/* Icon/Node Side */}
                <div className="relative flex-shrink-0 z-10">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-brand-dark border border-brand-purple shadow-[0_0_30px_rgba(124,58,237,0.3)] flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    {stage.icon}
                  </div>
                  {/* Connector Arrow for Mobile */}
                  {index !== stages.length - 1 && (
                    <div className="lg:hidden absolute -bottom-12 left-1/2 -translate-x-1/2 text-brand-silver/30">
                      <ArrowDown size={24} />
                    </div>
                  )}
                </div>

                {/* Empty Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block"></div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-brand-silver mb-8">It's not a one-off campaign. It's a system that keeps running.</p>
            <Link 
              to="/book"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-purple hover:bg-brand-purpleLight text-white rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-brand-purple/50"
            >
              Book Your Free Growth Audit →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemExplained;