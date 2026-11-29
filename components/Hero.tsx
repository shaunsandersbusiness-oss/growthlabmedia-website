import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, TrendingUp, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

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

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              <span className="block">Booked estimates.</span><span className="block">New patients.</span><span className="text-brand-purple block">Every month.</span>
            </h1>

            <p className="text-xl md:text-2xl text-brand-silver font-light leading-relaxed max-w-2xl">
              We build and run the marketing for <span className="text-white font-medium">contractors</span>, <span className="text-white font-medium">dental practices</span> and local businesses like them in New Jersey and New York City: the video, the ads, and the follow-up that turns an enquiry into a booked appointment. One team, one system: the Local Growth Engine™.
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

            {/* Mobile-only Growth Animation */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="block lg:hidden w-full mt-10 mb-8 relative"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="flex justify-between items-start mb-8 relative z-10">
                   <div>
                     <h3 className="text-white font-bold text-lg flex items-center gap-2">
                       <BarChart3 className="w-5 h-5 text-brand-purple" />
                       The System in Motion
                     </h3>
                     <p className="text-xs text-brand-silver mt-1">Each stage builds on the last</p>
                   </div>
                </div>
                
                {/* Chart Area */}
                <div className="h-48 relative z-10 pl-2 pb-6 border-l border-b border-white/10">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                     {[...Array(5)].map((_, i) => (
                       <div key={i} className="w-full h-px bg-white border-dashed border-t border-white/20"></div>
                     ))}
                  </div>

                  <div className="absolute inset-0 flex items-end justify-between px-2 pt-4">
                     {/* Bar 1 */}
                     <div className="w-1/5 flex flex-col items-center justify-end h-full gap-2 group">
                        <motion.div 
                          initial={{ height: "5%" }}
                          whileInView={{ height: "30%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                          className="w-full bg-brand-silver/30 rounded-t transition-all group-hover:bg-brand-silver/50"
                        ></motion.div>
                        <span className="text-[10px] text-gray-500 font-bold tracking-wide">ATTRACT</span>
                     </div>

                     {/* Bar 2 */}
                     <div className="w-1/5 flex flex-col items-center justify-end h-full gap-2 group">
                        <motion.div 
                          initial={{ height: "5%" }}
                          whileInView={{ height: "50%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                          className="w-full bg-brand-purple/40 rounded-t transition-all group-hover:bg-brand-purple/60"
                        ></motion.div>
                        <span className="text-[10px] text-gray-500 font-bold tracking-wide">CONVERT</span>
                     </div>

                     {/* Bar 3 */}
                     <div className="w-1/5 flex flex-col items-center justify-end h-full gap-2 group">
                        <motion.div 
                          initial={{ height: "5%" }}
                          whileInView={{ height: "70%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                          className="w-full bg-brand-purple/70 rounded-t transition-all group-hover:bg-brand-purple/90"
                        ></motion.div>
                        <span className="text-[10px] text-gray-500 font-bold tracking-wide">CLOSE</span>
                     </div>

                     {/* Bar 4 */}
                     <div className="w-1/5 flex flex-col items-center justify-end h-full gap-2 group">
                        <motion.div 
                          initial={{ height: "5%" }}
                          whileInView={{ height: "95%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                          className="w-full bg-brand-purple rounded-t shadow-[0_0_20px_rgba(124,58,237,0.5)] relative overflow-hidden"
                        >
                           <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"></div>
                        </motion.div>
                        <span className="text-[10px] text-white font-bold tracking-wide">SCALE</span>
                     </div>
                  </div>
                </div>

                {/* Decorative BG element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/20 blur-3xl -mr-16 -mt-16"></div>
              </div>
            </motion.div>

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

          {/* Right Visual - Abstract Funnel */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
             <div className="relative w-full aspect-square max-w-[550px] mx-auto">
                {/* Center Core */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-32 h-32 bg-brand-black border border-brand-purple rounded-full flex flex-col items-center justify-center shadow-[0_0_50px_rgba(124,58,237,0.2)]">
                     <span className="text-brand-purple font-bold text-2xl">GROWTH</span>
                     <span className="text-white text-xs tracking-widest">ENGINE</span>
                  </div>
                </div>

                {/* Orbiting Elements */}
                {[0, 90, 180, 270].map((deg, i) => {
                   const labels = ["ATTRACT", "CONVERT", "CLOSE", "SCALE"];
                   const colors = ["from-blue-500", "from-purple-500", "from-pink-500", "from-indigo-500"];
                   
                   return (
                    <motion.div
                      key={i}
                      className="absolute inset-0"
                      initial={{ rotate: deg }}
                      animate={{ rotate: deg + 360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                        <div className={`w-24 h-24 rounded-xl bg-gradient-to-br ${colors[i]} to-transparent opacity-20 blur-xl`}></div>
                      </div>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className="bg-brand-dark border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-md transform -rotate-[var(--rotation)]">
                            <span className="text-white font-bold tracking-wider text-sm">{labels[i]}</span>
                         </div>
                      </div>
                    </motion.div>
                   )
                })}
                
                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full z-0 opacity-30" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="35" fill="none" stroke="url(#gradient)" strokeWidth="0.5" strokeDasharray="4 4" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#ffffff" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Dashboard Card Floater - REMOVED */}
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;