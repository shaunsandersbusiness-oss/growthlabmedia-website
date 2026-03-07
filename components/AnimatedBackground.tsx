import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
      
      {/* Orb 1 - Top Left */}
      <motion.div
        className="absolute -top-[10%] -left-[10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-brand-purple/20 blur-[80px] md:blur-[120px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, 30, -50, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 2 - Bottom Right */}
      <motion.div
        className="absolute -bottom-[10%] -right-[10%] w-[250px] h-[250px] md:w-[500px] md:h-[500px] rounded-full bg-[#6D28D9]/20 blur-[80px] md:blur-[120px]"
        animate={{
          x: [0, -40, 30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 3 - Center */}
      <motion.div
        className="absolute top-[40%] left-[30%] w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full bg-[#5B21B6]/15 blur-[60px] md:blur-[100px]"
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

       {/* Orb 4 - Top Right */}
       <motion.div
        className="absolute top-[10%] right-[20%] w-[150px] h-[150px] md:w-[300px] md:h-[300px] rounded-full bg-[#4338CA]/15 blur-[50px] md:blur-[80px]"
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 50, -30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
