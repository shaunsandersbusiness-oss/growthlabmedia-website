import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How is this different from hiring multiple agencies?",
      a: "Instead of managing 3 different vendors (video, ads, automation) who don't talk to each other, you get one integrated team. We align every stage of the funnel so your messaging, targeting, and follow-up work in perfect harmony."
    },
    {
      q: "What does '90-day implementation' mean exactly?",
      a: "It takes about 90 days to build, launch, and optimize a complete system. Month 1 is strategy and build. Month 2 is launch and data gathering. Month 3 is optimization and scaling. We don't do quick fixes; we build engines."
    },
    {
      q: "Why only 5 clients per quarter?",
      a: "Building a local growth engine requires deep attention. We write the copy, shoot the video, build the CRM, and manage the ads. To maintain our quality standards and results, we strictly limit our intake."
    },
    {
      q: "Do I need to provide the content?",
      a: "No. Our video production team handles the creative. We just need your expertise for a shoot day, and we handle the editing, scripting, and distribution."
    },
    {
      q: "What happens after the 90-day implementation?",
      a: "Most clients stay on as long-term growth partners. We switch from 'build mode' to 'scale mode', continuously optimizing ads and expanding into new territories."
    },
    {
      q: "How much does the Local Growth Engine cost?",
      a: "Pricing depends on your market, competition, and growth goals. Every system is custom-scoped during your Growth Audit. What we can tell you: most clients replace $5,500+/mo in fragmented vendor spend with one integrated investment — and see measurably better results."
    },
    {
      q: "Do you work with businesses outside NJ and NYC?",
      a: "Right now, we're focused exclusively on the NJ and NYC metro area — Bergen County to Staten Island, Saddle River to Manalapan. This hyper-local focus is what makes the system work. We know your market, your competitors, and your homeowners."
    }
  ];

  return (
    <section id="faq" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-black text-center mb-12">
          Everything You're Wondering
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-6 text-left bg-gray-50 hover:bg-gray-100 transition-colors focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-brand-black pr-8">{faq.q}</span>
                {openIndex === index ? <ChevronUp className="w-5 h-5 text-brand-purple" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;