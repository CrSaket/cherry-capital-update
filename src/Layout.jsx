import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Linkedin, Twitter } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import AnimatedButton from '@/components/AnimatedButton';

function DesktopNav({ scrolled, isHome }) {
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: hasApplication } = useQuery({
    queryKey: ['hasApplication', user?.email],
    queryFn: async () => {
      const apps = await base44.entities.Application.filter({ created_by: user.email });
      return apps.length > 0;
    },
    enabled: !!user,
  });

  const showDashboard = user?.role === 'admin' || hasApplication;

  return (
    <div className="hidden md:flex items-center gap-10">
      <Link 
        to={createPageUrl('Home')}
        className={`relative text-sm font-light transition-colors duration-300 group ${
          scrolled || !isHome ? 'text-[#1a0a0e]/60 hover:text-[#DC143C]' : 'text-white/70 hover:text-white'
        }`}
      >
        Home
        <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
          scrolled || !isHome ? 'bg-[#DC143C]' : 'bg-white'
        }`} />
      </Link>

      {showDashboard && (
        <Link 
          to={createPageUrl('Dashboard')}
          className={`relative text-sm font-light transition-colors duration-300 group ${
            scrolled || !isHome ? 'text-[#1a0a0e]/60 hover:text-[#DC143C]' : 'text-white/70 hover:text-white'
          }`}
        >
          Dashboard
          <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
            scrolled || !isHome ? 'bg-[#DC143C]' : 'bg-white'
          }`} />
        </Link>
      )}

      <Link 
        to={createPageUrl('Login')}
        className={`relative text-sm font-light transition-colors duration-300 group ${
          scrolled || !isHome ? 'text-[#1a0a0e]/60 hover:text-[#DC143C]' : 'text-white/70 hover:text-white'
        }`}
      >
        Login
        <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
          scrolled || !isHome ? 'bg-[#DC143C]' : 'bg-white'
        }`} />
      </Link>

      <Link 
        to={createPageUrl('CreateAccount')}
        className={`relative text-sm font-light transition-colors duration-300 group ${
          scrolled || !isHome ? 'text-[#1a0a0e]/60 hover:text-[#DC143C]' : 'text-white/70 hover:text-white'
        }`}
      >
        Create Account
        <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
          scrolled || !isHome ? 'bg-[#DC143C]' : 'bg-white'
        }`} />
      </Link>
      
      <Link to={createPageUrl('Apply')}>
        <AnimatedButton 
          variant={scrolled || !isHome ? "primary" : "secondary"}
          className="text-sm px-8 py-3"
        >
          Apply for Funding
        </AnimatedButton>
      </Link>
    </div>
  );
}

function MobileMenu({ mobileMenuOpen, setMobileMenuOpen }) {
  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: hasApplication } = useQuery({
    queryKey: ['hasApplication', user?.email],
    queryFn: async () => {
      const apps = await base44.entities.Application.filter({ created_by: user.email });
      return apps.length > 0;
    },
    enabled: !!user,
  });

  const showDashboard = user?.role === 'admin' || hasApplication;

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#1a0a0e]/5"
        >
          <div className="px-6 py-6 space-y-4">
            <Link 
              to={createPageUrl('Home')}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1a0a0e]/70 hover:text-[#DC143C] transition-colors py-2"
            >
              Home
            </Link>
            {showDashboard && (
              <Link 
                to={createPageUrl('Dashboard')}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[#1a0a0e]/70 hover:text-[#DC143C] transition-colors py-2"
              >
                Dashboard
              </Link>
            )}
            <Link 
              to={createPageUrl('Login')}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1a0a0e]/70 hover:text-[#DC143C] transition-colors py-2"
            >
              Login
            </Link>
            <Link 
              to={createPageUrl('CreateAccount')}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1a0a0e]/70 hover:text-[#DC143C] transition-colors py-2"
            >
              Create Account
            </Link>
            <Link 
              to={createPageUrl('Apply')}
              onClick={() => setMobileMenuOpen(false)}
            >
              <AnimatedButton className="w-full">
                Apply for Funding
              </AnimatedButton>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Layout({ children, currentPageName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = currentPageName === 'Home';
  const hideNavbar = currentPageName === 'Login' || currentPageName === 'CreateAccount';

  return (
    <div className="min-h-screen bg-[#FFFBFC]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        ::-webkit-scrollbar {
          width: 0px;
          display: none;
        }

        * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
      
      {/* Navigation - hidden on Login and Create Account pages */}
      {!hideNavbar && (
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-[#1a0a0e]/5' 
            : 'bg-black/20 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link to={createPageUrl('Home')} className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`absolute inset-0 rounded-xl blur-md transition-all duration-300 ${
                scrolled || !isHome ? 'bg-[#DC143C]/20' : 'bg-white/20'
              } group-hover:blur-lg`} />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#DC143C] via-[#FFB7C5] to-[#DC143C] opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6978202b7fab76f240675c79/9d693a129_cherrycapitallogo.jpg"
                alt="Cherry Capital"
                className="relative w-11 h-11 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xl font-light tracking-tight bg-gradient-to-r from-[#DC143C] via-[#FFB7C5] to-[#DC143C] bg-clip-text text-transparent">
              Cherry Capital
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <DesktopNav scrolled={scrolled} isHome={isHome} />
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled || !isHome ? 'text-[#1a0a0e] hover:bg-[#1a0a0e]/5' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <MobileMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </motion.nav>
      )}
      
      {/* Page Content */}
      {children}
      
      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-[#0a0506] via-[#1a0a0e] to-[#0a0506] overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#DC143C] rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFB7C5] rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            {/* Logo & Brand */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#DC143C]/20 rounded-xl blur-md group-hover:blur-lg transition-all duration-300" />
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6978202b7fab76f240675c79/9d693a129_cherrycapitallogo.jpg"
                    alt="Cherry Capital"
                    className="relative w-14 h-14 object-contain"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-light tracking-tight bg-gradient-to-r from-[#DC143C] via-[#FFB7C5] to-[#DC143C] bg-clip-text text-transparent">
                Cherry Capital
              </h3>
              
              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#DC143C]/20 hover:border-[#DC143C]/30 transition-all duration-300 group"
                >
                  <Mail className="w-4 h-4 text-white/40 group-hover:text-[#FFB7C5] transition-colors" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#DC143C]/20 hover:border-[#DC143C]/30 transition-all duration-300 group"
                >
                  <Linkedin className="w-4 h-4 text-white/40 group-hover:text-[#FFB7C5] transition-colors" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#DC143C]/20 hover:border-[#DC143C]/30 transition-all duration-300 group"
                >
                  <Twitter className="w-4 h-4 text-white/40 group-hover:text-[#FFB7C5] transition-colors" />
                </a>
              </div>
            </div>
            
            {/* Navigation Links */}
            <div className="md:col-span-2">
              <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
                Navigation
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link 
                    to={createPageUrl('Home')}
                    className="text-white/50 hover:text-[#FFB7C5] text-sm font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#FFB7C5] transition-all duration-300 group-hover:w-4" />
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to={createPageUrl('Login')}
                    className="text-white/50 hover:text-[#FFB7C5] text-sm font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#FFB7C5] transition-all duration-300 group-hover:w-4" />
                    Login
                  </Link>
                </li>
                <li>
                  <Link 
                    to={createPageUrl('CreateAccount')}
                    className="text-white/50 hover:text-[#FFB7C5] text-sm font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#FFB7C5] transition-all duration-300 group-hover:w-4" />
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link 
                    to={createPageUrl('Apply')}
                    className="text-white/50 hover:text-[#FFB7C5] text-sm font-light transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#FFB7C5] transition-all duration-300 group-hover:w-4" />
                    Apply for Funding
                  </Link>
                </li>
              </ul>
            </div>

            {/* Investment Focus */}
            <div className="md:col-span-3">
              <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
                Investment Focus
              </h3>
              <ul className="space-y-3">
                <li className="text-white/40 text-sm font-light">Artificial Intelligence</li>
                <li className="text-white/40 text-sm font-light">Climate Technology</li>
                <li className="text-white/40 text-sm font-light">Healthcare Innovation</li>
                <li className="text-white/40 text-sm font-light">Enterprise SaaS</li>
              </ul>
            </div>

            {/* Who We Serve */}
            <div className="md:col-span-3">
              <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">
                Who We Serve
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#FFB7C5] text-xs font-medium mb-1">
                    PRIMARY FOCUS
                  </div>
                  <div className="text-white text-lg font-light mb-2">
                    Dallas-Fort Worth High Schoolers
                  </div>
                  <p className="text-white/40 text-xs">
                    Also accepting applications from other regions and age groups
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#FFB7C5] text-xs font-medium mb-1">
                    INITIAL FUNDING
                  </div>
                  <div className="text-white text-2xl font-light">
                    Up to $10K
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/30 text-sm font-light">
                © 2024 Cherry Capital. All rights reserved.
              </p>
              <div className="flex items-center gap-8">
                <a href="#" className="text-white/30 hover:text-white/50 text-xs font-light transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-white/30 hover:text-white/50 text-xs font-light transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}