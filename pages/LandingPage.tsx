import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import SystemExplained from '../components/SystemExplained';
import Comparison from '../components/Comparison';
import Audience from '../components/Audience';
import Results from '../components/Results';
import TeamFounder from '../components/TeamFounder';
import FAQ from '../components/FAQ';
import Explore from '../components/Explore';
import AiVideo from '../components/AiVideo';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import AnimatedBackground from '../components/AnimatedBackground';

const FadeInSection = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsVisible(latest > 600);
    });
  }, [scrollY]);

  // The space on the right is for the chat bubble, so it doesn't cover "Book Now".
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: isVisible ? 0 : 100 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-0 left-0 right-0 bg-brand-black/90 backdrop-blur-md border-t border-white/10 p-4 pr-[90px] z-50 md:hidden flex justify-between items-center"
    >
      <div className="text-xs text-white">
        <div className="font-bold">Free Growth Audit</div>
        <div className="text-brand-purpleLight">45 minutes, no obligation</div>
      </div>
      <Link
        to="/book"
        className="bg-brand-purple text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg shadow-brand-purple/20"
      >
        Book Now
      </Link>
    </motion.div>
  );
};

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-black text-white overflow-x-hidden relative">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <FadeInSection><Problem /></FadeInSection>
        <FadeInSection><SystemExplained /></FadeInSection>
        <FadeInSection><AiVideo /></FadeInSection>
        <FadeInSection><Comparison /></FadeInSection>
        <FadeInSection><Audience /></FadeInSection>
        <FadeInSection><Explore /></FadeInSection>
        <FadeInSection><Results /></FadeInSection>
        <FadeInSection><TeamFounder /></FadeInSection>
        <FadeInSection><FAQ /></FadeInSection>
        <FadeInSection><FinalCTA /></FadeInSection>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default LandingPage;
