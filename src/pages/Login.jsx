import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';

const LoginPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await base44.auth.loginViaEmailPassword(
        formData.email,
        formData.password
      );
      
      // Invalidate user query to refetch
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      
      // Redirect to home or dashboard
      navigate(createPageUrl('Home'));
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0a0f] to-[#2d1520] font-['Inter'] text-white p-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-12 shadow-[0_8px_32px_rgba(0,0,0,0.37)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        <h1 className="text-center text-3xl tracking-[4px] uppercase mb-10 font-medium">
          Sign In
        </h1>
        
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label 
              htmlFor="email" 
              className="block mb-2 text-[11px] tracking-[2px] uppercase text-[#d4d4d4] font-medium"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
              required
              disabled={loading}
            />
          </div>
          
          <div className="mb-6">
            <label 
              htmlFor="password" 
              className="block mb-2 text-[11px] tracking-[2px] uppercase text-[#d4d4d4] font-medium"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
              required
              disabled={loading}
            />
            <div className="text-right mt-2.5">
              <a 
                href="#forgot" 
                className="text-[#DC143C] text-[11px] tracking-wide no-underline hover:text-[#ff1744] transition-colors"
              >
                Forgot Password?
              </a>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full px-4 py-4 mt-7 bg-[#DC143C] text-white text-xs tracking-[3px] uppercase font-semibold rounded cursor-pointer border-none hover:bg-[#ff1744] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(220,20,60,0.4)] active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>
        
        <div className="h-px bg-white/10 my-9"></div>
        
        <div className="text-center text-[11px] tracking-wide text-[#d4d4d4]">
          Don't have an account?{' '}
          <a 
            href={createPageUrl('CreateAccount')}
            className="text-[#DC143C] no-underline font-semibold hover:text-[#ff1744] transition-colors"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;