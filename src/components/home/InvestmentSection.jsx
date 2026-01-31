import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, Rocket, TrendingUp } from 'lucide-react';

const StageCard = ({ icon: Icon, stage, amount, description, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#DC143C]/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative p-8 md:p-12 border border-[#1a0a0e]/5 rounded-3xl hover:border-[#DC143C]/20 transition-colors duration-500">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DC143C]/10 to-[#FFB7C5]/10 flex items-center justify-center mb-8">
          <Icon className="w-6 h-6 text-[#DC143C]" />
        </div>
        
        <p className="text-[#DC143C] text-xs tracking-[0.2em] uppercase mb-3 font-medium">
          {stage}
        </p>
        
        <h3 className="text-3xl md:text-4xl font-light text-[#1a0a0e] mb-4">
          {amount}
        </h3>
        
        <p className="text-[#1a0a0e]/50 font-light leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default function InvestmentSection() {
  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: "-100px" });
  
  return (
    <section className="py-16 md:py-24 bg-[#FFF5F7]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[#DC143C] text-sm tracking-[0.3em] uppercase mb-6 font-medium">
            How We Help
          </p>
          <h2 className="text-3xl md:text-5xl font-extralight text-[#1a0a0e]">
            From idea to
            <span className="font-normal text-[#DC143C]"> investor ready</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          <StageCard
            icon={Lightbulb}
            stage="Initial Funding"
            amount="Up to $10K"
            description="Seed funding to build your MVP, validate your concept, and gain initial traction"
            delay={0.1}
          />
          
          <StageCard
            icon={Rocket}
            stage="VC Connections"
            amount="Direct Access"
            description="We connect you with venture capital scouts actively seeking promising startups"
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}