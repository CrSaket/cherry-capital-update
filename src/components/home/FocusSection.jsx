import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Leaf, Heart, Smartphone, ShoppingBag, Plus } from 'lucide-react';

const focuses = [
  { icon: Brain, label: 'Artificial Intelligence' },
  { icon: Leaf, label: 'Climate Tech' },
  { icon: Heart, label: 'Healthcare' },
  { icon: Smartphone, label: 'Consumer Tech' },
  { icon: ShoppingBag, label: 'E-Commerce' },
  { icon: Plus, label: 'Plus more' },
];

export default function FocusSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section className="py-16 md:py-24 bg-[#FFF5F7] relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#DC143C] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFB7C5] rounded-full blur-[150px]" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[#DC143C] text-sm tracking-[0.3em] uppercase mb-6 font-medium">
            Focus Areas
          </p>
          <h2 className="text-3xl md:text-5xl font-extralight text-[#1a0a0e] max-w-3xl mx-auto">
            We support founders building the 
            <span className="font-normal text-[#DC143C]"> future</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {focuses.map((focus, index) => (
            <motion.div
              key={focus.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-2xl bg-white backdrop-blur-sm border border-[#DC143C]/10 hover:border-[#DC143C]/30 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-xl bg-[#DC143C]/10 flex items-center justify-center group-hover:bg-[#DC143C]/20 transition-colors duration-300">
                  <focus.icon className="w-8 h-8 text-[#DC143C]" />
                </div>
                <span className="text-[#1a0a0e]/80 font-light group-hover:text-[#1a0a0e] transition-colors duration-300">
                  {focus.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}