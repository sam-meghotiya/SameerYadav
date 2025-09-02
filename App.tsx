
import React, { useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { VIPAccessSection } from './components/VIPAccessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { AboutPage } from './components/AboutPage';

export default function App() {
  useEffect(() => {
    // Enable smooth scrolling for anchor links, etc.
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  if (window.location.pathname === '/about') {
    return <AboutPage />;
  }

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgressBar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <VIPAccessSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
