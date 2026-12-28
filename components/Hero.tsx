import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroCalendar from './HeroCalendar';
import RotatingWord from './RotatingWord';

const Hero: React.FC = () => {
  const locations = [
    { county: "Bergen County", towns: "Saddle River • Ridgewood • Paramus" },
    { county: "Essex County", towns: "Short Hills • Montclair • Livingston" },
    { county: "Union County", towns: "Summit" },
    { county: "Passaic County", towns: "Wayne • Clifton" },
    { county: "Monmouth County", towns: "Manalapan • Marlboro • Freehold" },
    { county: "Staten Island", towns: "Home base" },
    { county: "Brooklyn", towns: "Bay Ridge • Bensonhurst • Dyker Heights" },
    { county: "Manhattan", towns: "New York City" },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-hero-gradient">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-purple rounded-full blur-[120px] opacity-20 animate-pulse"></div>

      {/* Inline styles for carousel animation */}
      <style>{`
        @keyframes scroll-counties {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-counties {
          animation: scroll-counties 35s linear infinite;
          display: flex;
          gap: 16px;
          width: max-content;
        }
        .county-mask {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 md:space-y-8"
          >
            <div className="inline-flex items-center space-x-2 border border-brand-silver/30 rounded-full px-4 py-1.5 bg-white/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-ping"></span>
              <span className="text-brand-silver text-xs md:text-sm font-medium tracking-wide">
                Local AI video marketing agency · NJ & NYC
              </span>
            </div>

            {/* Sized to the column so the longest rotating line, "Booked appointments.", stays on one line and the page doesn't jump. */}
            <h1 className="text-[length:min(2.25rem,calc((100vw_-_2rem)/10.7))] sm:text-5xl lg:text-[length:min(3.75rem,calc((min(100vw,80rem)_-_6rem)/21.4))] font-bold leading-[1.1] tracking-tight text-white">
              <span className="block">Booked <RotatingWord words={['estimates.', 'appointments.', 'jobs.']} /></span><span className="block">New <RotatingWord words={['clients.', 'patients.', 'customers.']} /></span><span className="text-brand-purple block">Every month.</span>
            </h1>

            <p className="text-xl md:text-2xl text-brand-silver font-light leading-relaxed max-w-2xl">
              We build and run the marketing for <span className="text-white font-medium">contractors</span>, <span className="text-white font-medium">dental practices</span> and <span className="text-white font-medium">local businesses like them</span> in New Jersey and New York City: the video, the ads, and the follow-up that turns an enquiry into a booked appointment. One team, one system: the Local Growth Engine™.
            </p>

            <p className="text-sm md:text-base text-brand-silver max-w-xl">
              <span className="text-white font-medium">Not a contractor or a dentist?</span> The same system works for HVAC companies, pool installers, auto shops and other local service businesses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/book"
                className="inline-flex items-center justify-center whitespace-nowrap px-7 py-4 bg-brand-purple hover:bg-brand-purpleLight text-white rounded-lg font-bold text-lg transition-all shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_6px_25px_rgba(124,58,237,0.6)] group"
              >
                Book Your Free Growth Audit
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="#system" 
                className="inline-flex items-center justify-center whitespace-nowrap px-7 py-4 border border-white/40 hover:border-white hover:bg-white/5 text-white rounded-lg font-semibold text-lg transition-all"
              >
                See How It Works
              </a>
            </div>

            {/* On phones and tablets the calendar sits here, under the buttons */}
            <div className="block lg:hidden w-full pt-6 pb-2">
              <HeroCalendar />
            </div>

            {/* Trust Bar */}
            <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
              <div className="flex flex-wrap gap-4 text-xs md:text-sm text-brand-silver font-medium">
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-brand-purple mr-2" />
                  5 new clients per quarter
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-brand-purple mr-2" />
                  North & Central NJ, NYC
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-brand-purple mr-2" />
                  Built in 90 days
                </div>
              </div>
            </div>

            {/* County Carousel Section */}
            <div className="mt-8">
              <p className="text-center text-sm text-gray-400 mb-4">Working with owners across:</p>
              
              <div className="relative w-full max-w-xl mx-auto overflow-hidden h-[50px] county-mask">
                <div className="animate-scroll-counties">
                  {[...locations, ...locations].map((loc, i) => (
                    <div 
                      key={i} 
                      className="flex items-center whitespace-nowrap px-5 py-2.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 backdrop-blur-md text-sm text-white"
                    >
                      <span className="font-semibold mr-2">{loc.county}</span>
                      <span className="text-brand-purple mr-2">•</span>
                      <span className="font-normal opacity-90 text-brand-silver">{loc.towns}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right: a week's calendar filling up */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <HeroCalendar />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;