import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import CherryBlossomAnimation from '../CherryBlossomAnimation';

export default function HeroSection() {
  const scrollToContent = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a0a0e] via-[#2d1219] to-[#1a0a0e]">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a0a0e]/50" />
      
      {/* Cherry Blossom Animation */}
      <CherryBlossomAnimation />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-8"
          >
            <span className="text-[#FFB7C5] text-sm md:text-base tracking-[0.4em] uppercase font-light">
              Connecting Founders to Opportunity
            </span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight max-w-4xl mx-auto leading-tight">
            Empowering
            <span className="font-normal bg-gradient-to-r from-[#DC143C] via-[#FFB7C5] to-[#DC143C] bg-clip-text text-transparent"> high school </span>
            entrepreneurs
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-white/60 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-8"
          >
            We connect ambitious young founders from the Dallas-Fort Worth area 
            to venture capital scouts and provide funding up to $10K 
            to turn your ideas into reality.
          </motion.p>
          
          <motion.button
            onClick={scrollToContent}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-4 text-white/40 hover:text-[#FFB7C5] transition-colors duration-500"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-6 h-6" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}