import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { CheckCircle, Loader2, Upload, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import CherryBlossomAnimation from '@/components/CherryBlossomAnimation';
import AnimatedButton from '@/components/AnimatedButton';

export default function Apply() {
  const [formData, setFormData] = useState({
    // Founders
    technicalWork: '',
    lookingForCofounder: '',
    cofounderEmails: '',
    founderVideo: '',
    
    // Company
    companyName: '',
    companyDescription: '',
    companyUrl: '',
    demoFile: null,
    productLink: '',
    loginCredentials: '',
    productDetails: '',
    
    // Progress
    progressStage: '',
    workDuration: '',
    techStack: '',
    hasUsers: '',
    hasRevenue: '',
    previousApplication: '',
    
    // Programs & Idea
    incubatorParticipation: '',
    whyThisIdea: '',
    competitors: '',
    
    // Business Model
    monetization: '',
    category: '',
    otherIdeas: '',
    
    // Equity & Fundraising
    legalEntity: '',
    previousInvestment: '',
    currentlyFundraising: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const formRef = useRef(null);
  const isInView = useInView(formRef, { once: true, margin: "-50px" });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      handleChange(field, file_url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Generate a unique team ID for this application
      const teamId = `team_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Parse cofounder emails if provided
      const cofounderEmailsList = formData.cofounderEmails 
        ? formData.cofounderEmails.split(',').map(email => email.trim()).filter(Boolean)
        : [];
      
      // Create the application
      await base44.entities.Application.create({
        team_id: teamId,
        is_lead_founder: true,
        cofounder_emails: cofounderEmailsList,
        ...formData
      });
      
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting application:', error);
      setIsSubmitting(false);
      alert('There was an error submitting your application. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-[#FFFBFC] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-lg"
        >
          <div className="w-20 h-20 rounded-full bg-[#DC143C]/10 flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-[#DC143C]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-[#1a0a0e] mb-4">
            Application Received
          </h2>
          <p className="text-[#1a0a0e]/60 font-light mb-8 leading-relaxed">
            Thank you for your interest in Cherry Capital. Our team will review your 
            application and reach out within 5-7 business days. We'll connect you with 
            venture capital scouts and discuss potential funding opportunities.
          </p>
          {formData.cofounderEmails && (
            <div className="mb-8 p-4 bg-[#FFB7C5]/10 border border-[#DC143C]/20 rounded-xl text-left">
              <p className="text-sm text-[#1a0a0e]/70 leading-relaxed">
                <strong className="text-[#DC143C]">Don't forget:</strong> Please remind your cofounders to 
                fill out their applications using the company name "<strong>{formData.companyName}</strong>" 
                so we can link all applications together.
              </p>
            </div>
          )}
          <Link to={createPageUrl('Home')}>
            <AnimatedButton variant="outline">
              Return Home
            </AnimatedButton>
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFBFC]">
      {/* Header with Cherry Blossoms */}
      <div className="relative bg-gradient-to-br from-[#1a0a0e] via-[#2d1219] to-[#1a0a0e] py-24 md:py-32 overflow-hidden">
        <CherryBlossomAnimation />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <Link 
            to={createPageUrl('Home')} 
            className="text-white/40 hover:text-white/60 text-sm font-light mb-8 inline-block transition-colors"
          >
            ← Back to Home
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#FFB7C5] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Application
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white mb-4">
              Apply for
              <span className="font-normal text-[#FFB7C5]"> Funding</span>
            </h1>
            <p className="text-white/50 font-light max-w-2xl mb-4">
              Get up to $10K in initial funding and direct connections to venture capital scouts. 
              We focus on high school entrepreneurs from the Dallas-Fort Worth area, but welcome 
              applications from other regions and age groups too.
            </p>
            <p className="text-white/40 text-sm font-light max-w-2xl">
              Complete the application below and our team will be in touch within 5-7 business days.
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Form */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Founders Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Founders</h2>
            </div>
            
            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                1. Who writes code, or does other technical work on your product? Was any of it done by a non-founder? *
              </Label>
              <Textarea
                required
                value={formData.technicalWork}
                onChange={(e) => handleChange('technicalWork', e.target.value)}
                className="min-h-[120px] border-[#1a0a0e]/10 focus:border-[#DC143C] focus:ring-[#DC143C]/20 rounded-xl resize-none"
                placeholder="Describe who handles technical work..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                2. Are you looking for a cofounder? *
              </Label>
              <Select value={formData.lookingForCofounder} onValueChange={(value) => handleChange('lookingForCofounder', value)} required>
                <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent className="z-[60]">
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                  <SelectItem value="have_cofounder">No, I already have a cofounder</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.lookingForCofounder === 'have_cofounder' && (
              <div className="space-y-3 p-6 bg-[#FFB7C5]/5 border border-[#DC143C]/20 rounded-xl">
                <Label className="text-[#1a0a0e]/70 font-light">
                  Cofounder Email Addresses
                </Label>
                <Input
                  value={formData.cofounderEmails}
                  onChange={(e) => handleChange('cofounderEmails', e.target.value)}
                  className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                  placeholder="email1@example.com, email2@example.com"
                />
                <div className="mt-3 p-4 bg-white rounded-lg border border-[#DC143C]/10">
                  <p className="text-sm text-[#1a0a0e]/60 leading-relaxed">
                    <strong className="text-[#DC143C]">Important:</strong> After you submit this application, 
                    please have each cofounder also fill out this application form separately using the same 
                    company name "<strong>{formData.companyName || '[Your Company Name]'}</strong>". 
                    Our system will automatically link all applications with matching company names.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                3. Please record a one-minute video introducing the founder(s) *
              </Label>
              <Input
                required
                value={formData.founderVideo}
                onChange={(e) => handleChange('founderVideo', e.target.value)}
                className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                placeholder="Enter video URL (YouTube, Loom, etc.)"
              />
            </div>
          </section>

          {/* Company Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Company</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  4. What is your company name? *
                </Label>
                <Input
                  required
                  value={formData.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                  placeholder="Company name"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  6. What is your company URL (if any)?
                </Label>
                <Input
                  type="url"
                  value={formData.companyUrl}
                  onChange={(e) => handleChange('companyUrl', e.target.value)}
                  className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                  placeholder="https://yourcompany.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                5. Describe what your company does in 50 characters or less *
              </Label>
              <Input
                required
                maxLength={50}
                value={formData.companyDescription}
                onChange={(e) => handleChange('companyDescription', e.target.value)}
                className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                placeholder="Brief one-liner description"
              />
              <p className="text-xs text-[#1a0a0e]/40">
                {formData.companyDescription.length}/50 characters
              </p>
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                7. If you have a demo, attach it
              </Label>
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  onChange={(e) => handleFileUpload(e, 'demoFile')}
                  className="hidden"
                  id="demo-upload"
                  accept="video/*,.pdf,.ppt,.pptx"
                />
                <label htmlFor="demo-upload">
                  <div className="flex items-center gap-2 px-6 py-3 border-2 border-dashed border-[#DC143C]/20 rounded-xl hover:border-[#DC143C]/40 transition-colors cursor-pointer">
                    <Upload className="w-5 h-5 text-[#DC143C]" />
                    <span className="text-sm text-[#1a0a0e]/60">
                      {formData.demoFile ? 'File uploaded' : 'Upload demo'}
                    </span>
                  </div>
                </label>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  8. Please provide a link to the product (if any)
                </Label>
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a0a0e]/40" />
                  <Input
                    type="url"
                    value={formData.productLink}
                    onChange={(e) => handleChange('productLink', e.target.value)}
                    className="h-12 pl-11 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                    placeholder="Product URL"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  9. If login credentials are required, enter them
                </Label>
                <Input
                  value={formData.loginCredentials}
                  onChange={(e) => handleChange('loginCredentials', e.target.value)}
                  className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl"
                  placeholder="username / password"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                10. What is your company going to make? Please describe your product and what it does or will do *
              </Label>
              <Textarea
                required
                value={formData.productDetails}
                onChange={(e) => handleChange('productDetails', e.target.value)}
                className="min-h-[160px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe your product in detail..."
              />
            </div>
          </section>

          {/* Progress Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Progress</h2>
            </div>
            
            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                11. How far along are you? *
              </Label>
              <Textarea
                required
                value={formData.progressStage}
                onChange={(e) => handleChange('progressStage', e.target.value)}
                className="min-h-[100px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe your current stage and progress..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                12. How long have each of you been working on this? How much of that has been full-time? *
              </Label>
              <Textarea
                required
                value={formData.workDuration}
                onChange={(e) => handleChange('workDuration', e.target.value)}
                className="min-h-[100px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe work duration and full-time commitment..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                13. What tech stack are you using or planning to use (including AI models/tools)? *
              </Label>
              <Textarea
                required
                value={formData.techStack}
                onChange={(e) => handleChange('techStack', e.target.value)}
                className="min-h-[100px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="List your technology stack..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  14. Are people using your product? *
                </Label>
                <Select value={formData.hasUsers} onValueChange={(value) => handleChange('hasUsers', value)} required>
                  <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="z-[60]">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light">
                  15. Do you have revenue? *
                </Label>
                <Select value={formData.hasRevenue} onValueChange={(value) => handleChange('hasRevenue', value)} required>
                  <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="z-[60]">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                16. If you applied before: Did anything change? If you applied with a different idea, why did you pivot and what did you learn?
              </Label>
              <Textarea
                value={formData.previousApplication}
                onChange={(e) => handleChange('previousApplication', e.target.value)}
                className="min-h-[120px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Leave blank if not applicable..."
              />
            </div>
          </section>

          {/* Programs & Idea Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Programs & Idea</h2>
            </div>
            
            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                17. Have you participated in or committed to any incubator, accelerator, or pre-accelerator? If so, explain
              </Label>
              <Textarea
                value={formData.incubatorParticipation}
                onChange={(e) => handleChange('incubatorParticipation', e.target.value)}
                className="min-h-[100px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe any program participation..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                18. Why did you pick this idea? Do you have domain expertise? How do you know people need this? *
              </Label>
              <Textarea
                required
                value={formData.whyThisIdea}
                onChange={(e) => handleChange('whyThisIdea', e.target.value)}
                className="min-h-[140px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Explain your motivation and validation..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                19. Who are your competitors? What do you understand that they don't? *
              </Label>
              <Textarea
                required
                value={formData.competitors}
                onChange={(e) => handleChange('competitors', e.target.value)}
                className="min-h-[140px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe your competitive landscape and advantage..."
              />
            </div>
          </section>

          {/* Business Model Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Business Model</h2>
            </div>
            
            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                20. How do or will you make money? How much could you make? (Estimate) *
              </Label>
              <Textarea
                required
                value={formData.monetization}
                onChange={(e) => handleChange('monetization', e.target.value)}
                className="min-h-[140px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe your business model and revenue potential..."
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                21. Which category best applies to your company? *
              </Label>
              <Select value={formData.category} onValueChange={(value) => handleChange('category', value)} required>
                <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="z-[60]">
                  <SelectItem value="ai">Artificial Intelligence</SelectItem>
                  <SelectItem value="climate">Climate Tech</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="consumer">Consumer Tech</SelectItem>
                  <SelectItem value="ecommerce">E-Commerce</SelectItem>
                  <SelectItem value="saas">Enterprise SaaS</SelectItem>
                  <SelectItem value="fintech">FinTech</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-[#1a0a0e]/70 font-light">
                22. What other ideas did you consider applying with?
              </Label>
              <Textarea
                value={formData.otherIdeas}
                onChange={(e) => handleChange('otherIdeas', e.target.value)}
                className="min-h-[100px] border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl resize-none"
                placeholder="Describe alternative ideas you considered..."
              />
            </div>
          </section>

          {/* Equity & Fundraising Section */}
          <section className="space-y-8">
            <div className="border-b border-[#DC143C]/20 pb-3">
              <h2 className="text-2xl font-light text-[#1a0a0e]">Equity & Fundraising</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light h-12 flex items-center">
                  23. Have you formed any legal entity yet? *
                </Label>
                <Select value={formData.legalEntity} onValueChange={(value) => handleChange('legalEntity', value)} required>
                  <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="z-[60]">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light h-12 flex items-center">
                  24. Have you taken any investment yet? *
                </Label>
                <Select value={formData.previousInvestment} onValueChange={(value) => handleChange('previousInvestment', value)} required>
                  <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="z-[60]">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-[#1a0a0e]/70 font-light h-12 flex items-center">
                  25. Are you currently fundraising? *
                </Label>
                <Select value={formData.currentlyFundraising} onValueChange={(value) => handleChange('currentlyFundraising', value)} required>
                  <SelectTrigger className="h-12 border-[#1a0a0e]/10 focus:border-[#DC143C] rounded-xl">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="z-[60]">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>
          
          {/* Submit */}
          <div className="pt-8 flex justify-center">
            <AnimatedButton
              type="submit"
              disabled={isSubmitting}
              className="px-16 py-5 text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                <>
                  Submit Application
                </>
              )}
            </AnimatedButton>
          </div>
        </motion.form>
      </div>
    </main>
  );
}