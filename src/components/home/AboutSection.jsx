import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedText = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#FFF5F7]">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedText>
          <p className="text-[#DC143C] text-sm tracking-[0.3em] uppercase mb-6 font-medium">
            Our Mission
          </p>
        </AnimatedText>
        
        <AnimatedText delay={0.1}>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extralight text-[#1a0a0e] leading-tight mb-16 max-w-4xl">
            We bridge the gap between
            <span className="font-normal text-[#DC143C]"> ambitious high schoolers </span>
            and the venture capital world.
          </h2>
        </AnimatedText>
        
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 mt-24">
          <AnimatedText delay={0.2}>
            <div className="space-y-6">
              <div className="w-12 h-px bg-[#DC143C]" />
              <h3 className="text-xl font-medium text-[#1a0a0e]">
                Connect to Capital
              </h3>
              <p className="text-[#1a0a0e]/60 leading-relaxed font-light">
                We connect you directly with venture capital scouts and investors who are 
                actively looking for the next big idea. Our network dramatically increases 
                your chances of securing real funding for your startup.
              </p>
            </div>
          </AnimatedText>
          
          <AnimatedText delay={0.3}>
            <div className="space-y-6">
              <div className="w-12 h-px bg-[#DC143C]" />
              <h3 className="text-xl font-medium text-[#1a0a0e]">
                Initial Funding
              </h3>
              <p className="text-[#1a0a0e]/60 leading-relaxed font-light">
                We provide up to $10,000 in initial funding to help you build your MVP, 
                validate your idea, and prepare for larger investment rounds. Consider us 
                your launchpad to the venture capital ecosystem.
              </p>
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
}