import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

// Fix: Using motion('TAG') to create components to avoid potential TypeScript resolution issues with the motion.TAG syntax.
const MotionDiv = motion('div');
const MotionH2 = motion('h2');
const MotionP = motion('p');
const MotionForm = motion('form');
const MotionButton = motion('button');

export function VIPAccessSection() {
  const [sectionRef, sectionInView] = useInView<HTMLDivElement>(0.3);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string): boolean => {
    // Basic regex for email validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitted) return;

    if (!email.trim()) {
      setError('Email address is required.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitted(true);
    // In a real app, you would send the email to a server here.
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    // Clear error as soon as user starts typing again
    if (error) {
      setError('');
    }
  };

  return (
    <section ref={sectionRef} id="vip-access-section" className="relative py-32 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-white to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-white to-transparent rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <MotionDiv
          initial={{ opacity: 0, y: 40 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <MotionDiv 
            className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-2.5 h-2.5 bg-amber-500 rounded-full mr-3"></div>
            <span className="text-gray-300 text-sm tracking-wider uppercase font-medium">Exclusive Invitation</span>
            <span className="ml-2 text-amber-500">✨</span>
          </MotionDiv>

          <MotionH2 
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            VIP Early-Access
            <br />
            <span className="bg-gradient-to-b from-yellow-400 to-amber-600 bg-clip-text text-transparent">
              Invitation
            </span>
          </MotionH2>
          <MotionP 
            className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join the inner circle before it's public.
          </MotionP>
          <MotionP 
            className="text-base text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Be among the first to experience the future of AI. Limited spots available for early adopters who want to shape the next generation of intelligent systems.
          </MotionP>
        </MotionDiv>
        
        <div className="max-w-xl mx-auto h-24 flex items-start justify-center">
          {isSubmitted ? (
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center gap-3 px-6 py-4 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300"
              aria-live="polite"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Thank you! You're on the list.</span>
            </MotionDiv>
          ) : (
            <MotionForm 
              className="w-full flex flex-col sm:flex-row gap-4 items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="relative flex-grow w-full">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  aria-label="Email for early access"
                  aria-invalid={!!error}
                  aria-describedby="email-error"
                  value={email}
                  onChange={handleEmailChange}
                  className={`w-full px-6 py-4 bg-gray-900/50 border rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    error
                      ? 'border-red-500/50 focus:ring-red-500/50'
                      : 'border-white/20 focus:ring-white/50'
                  }`}
                />
                {error && (
                  <MotionP
                    id="email-error"
                    className="text-red-400 text-sm mt-2 text-left px-4"
                    role="alert"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {error}
                  </MotionP>
                )}
              </div>
              <MotionButton 
                type="submit"
                className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Access
              </MotionButton>
            </MotionForm>
          )}
        </div>
      </div>
    </section>
  );
}