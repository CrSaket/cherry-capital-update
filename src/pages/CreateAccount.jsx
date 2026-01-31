import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';

const CreateAccountPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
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
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await base44.auth.register({
        email: formData.email,
        password: formData.password,
      });
      
      // Invalidate user query to refetch
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      
      // Show success message or redirect
      alert('Account created successfully! Please check your email to verify your account.');
      navigate(createPageUrl('Login'));
    } catch (err) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0a0f] to-[#2d1520] font-['Inter'] text-white p-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-12 shadow-[0_8px_32px_rgba(0,0,0,0.37)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        <h1 className="text-center text-3xl tracking-[4px] uppercase mb-10 font-medium">
          Create Account
        </h1>
        
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <label 
                htmlFor="firstName" 
                className="block mb-2 text-[11px] tracking-[2px] uppercase text-[#d4d4d4] font-medium"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
                required
                disabled={loading}
              />
            </div>
            
            <div className="flex-1">
              <label 
                htmlFor="lastName" 
                className="block mb-2 text-[11px] tracking-[2px] uppercase text-[#d4d4d4] font-medium"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
                required
                disabled={loading}
              />
            </div>
          </div>
          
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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
              required
              disabled={loading}
              minLength={6}
            />
          </div>
          
          <div className="mb-6">
            <label 
              htmlFor="confirmPassword" 
              className="block mb-2 text-[11px] tracking-[2px] uppercase text-[#d4d4d4] font-medium"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3.5 bg-white/5 border border-white/15 rounded text-white text-sm tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#DC143C] focus:bg-white/8 transition-all"
              required
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full px-4 py-4 mt-7 bg-[#DC143C] text-white text-xs tracking-[3px] uppercase font-semibold rounded cursor-pointer border-none hover:bg-[#ff1744] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(220,20,60,0.4)] active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="h-px bg-white/10 my-9"></div>
        
        <div className="text-center text-[11px] tracking-wide text-[#d4d4d4]">
          Already have an account?{' '}
          <a 
            href={createPageUrl('Login')}
            className="text-[#DC143C] no-underline font-semibold hover:text-[#ff1744] transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    </div>
  );
};

export default CreateAccountPage;