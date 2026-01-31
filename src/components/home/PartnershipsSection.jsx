import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function PartnershipsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 bg-[#FFF5F7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[#DC143C] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Partnerships
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-[#1a0a0e] mb-12">
            Backed by the Best
          </h2>
          
          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6978202b7fab76f240675c79/2ee88c4d5_a16z.png"
                alt="a16z"
                className="h-12 md:h-16 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}