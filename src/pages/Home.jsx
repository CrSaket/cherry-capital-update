import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import InvestmentSection from '@/components/home/InvestmentSection';
import FocusSection from '@/components/home/FocusSection';
import PartnershipsSection from '@/components/home/PartnershipsSection';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <AboutSection />
      <InvestmentSection />
      <FocusSection />
      <PartnershipsSection />
      <CTASection />
    </main>
  );
}