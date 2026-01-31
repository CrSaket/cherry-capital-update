import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight } from 'lucide-react';
import AnimatedButton from '@/components/AnimatedButton';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section className="py-16 md:py-24 bg-[#FFF5F7]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extralight text-[#1a0a0e] leading-tight mb-8">
            Ready to
            <span className="font-normal text-[#DC143C]"> launch </span>
            your startup?
          </h2>
          
          <p className="text-[#1a0a0e]/50 text-lg font-light max-w-2xl mx-auto mb-6">
            Based in the Dallas-Fort Worth area? We're especially looking for ambitious 
            high school founders like you. We also accept applications from other regions 
            and age groups.
          </p>
          
          <p className="text-[#1a0a0e]/50 text-base font-light max-w-2xl mx-auto mb-12">
            Get funding up to $10K and direct connections to venture capital scouts.
          </p>
          
          <Link to={createPageUrl('Apply')}>
            <AnimatedButton className="inline-flex items-center gap-3">
              Apply for Funding
              <ArrowRight className="w-5 h-5" />
            </AnimatedButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}