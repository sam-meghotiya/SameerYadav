import React, { useEffect } from 'react';
// Fix: Import Variants from framer-motion to explicitly type animation variant objects.
import { motion, Variants } from 'framer-motion';
import { Footer } from './Footer';
import { useInView } from '../hooks/useInView';

const MotionDiv = motion('div');
const MotionH1 = motion('h1');
const MotionP = motion('p');
const MotionH2 = motion('h2');
const MotionH3 = motion('h3');
const MotionLi = motion('li');

// Fix: Explicitly type animation variants with `Variants`. This allows TypeScript to correctly validate the `ease` property and resolves assignment errors.
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

// Fix: Explicitly type animation variants with `Variants`. This allows TypeScript to correctly validate the `ease` property and resolves assignment errors.
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// A wrapper component for sections to apply animations when they come into view
const AnimatedSection = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  return (
    <MotionDiv
      ref={ref}
      className={className}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </MotionDiv>
  );
};

export function AboutPage() {
    useEffect(() => {
    const originalTitle = document.title;
    document.title = 'About Orvantaa AI | Personalized AI Learning Platform';

    const createMetaTag = (attributes: { [key: string]: string }) => {
      const element = document.createElement('meta');
      for (const key in attributes) {
        element.setAttribute(key, attributes[key]);
      }
      document.head.appendChild(element);
      return element;
    };
    
    const description = "Learn about Orvantaa AI, the revolutionary platform offering personalized learning through a voice-first approach, measurable results, and universal accessibility. Discover our mission to transform education.";
    const keywords = "AI learning, personalized education, EdTech, Orvantaa, voice-first learning, adaptive learning, student engagement, educational technology";
    const pageUrl = window.location.href;
    
    const tags = [
      createMetaTag({ name: 'description', content: description }),
      createMetaTag({ name: 'keywords', content: keywords }),
      createMetaTag({ property: 'og:title', content: 'About Orvantaa AI | Personalized AI Learning Platform' }),
      createMetaTag({ property: 'og:description', content: description }),
      createMetaTag({ property: 'og:type', content: 'website' }),
      createMetaTag({ property: 'og:url', content: pageUrl }),
      createMetaTag({ property: 'og:site_name', content: 'Orvantaa AI' }),
      createMetaTag({ name: 'twitter:card', content: 'summary_large_image' }),
      createMetaTag({ name: 'twitter:title', content: 'About Orvantaa AI | Personalized AI Learning Platform' }),
      createMetaTag({ name: 'twitter:description', content: description }),
    ];

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Orvantaa AI",
      "url": window.location.origin,
      "logo": `${window.location.origin}/logo.png`, // Assuming a logo exists at the root
      "description": "Orvantaa AI is an EdTech platform that provides a personalized AI learning experience, adapting to individual learning styles (visual, auditory, kinesthetic) to improve student engagement and academic outcomes.",
      "knowsAbout": [
        "Personalized Learning",
        "Artificial Intelligence in Education",
        "Voice-First Technology",
        "Adaptive Learning",
        "Gamification in Education"
      ],
    };
    
    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.innerHTML = JSON.stringify(structuredData);
    document.head.appendChild(scriptTag);

    return () => {
      document.title = originalTitle;
      tags.forEach(tag => tag.remove());
      scriptTag.remove();
    };
  }, []);

  return (
    <div className="bg-black text-white min-h-screen flex flex-col antialiased">
      <main className="flex-grow container mx-auto px-6 py-24 sm:py-32">
        <MotionDiv
          className="max-w-4xl mx-auto text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <MotionH1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            ORVANTAA AI
          </MotionH1>
        </MotionDiv>

        <div className="max-w-4xl mx-auto space-y-20">
          {/* Core Values */}
          <AnimatedSection className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <MotionH3 className="font-bold text-lg text-white mb-2">#1 Personalized AI Learning</MotionH3>
                <MotionP className="text-gray-400">Adapts to individual learning styles - visual, auditory, or kinesthetic, addressing the failure of one-size-fits-all education.</MotionP>
              </MotionDiv>
              <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <MotionH3 className="font-bold text-lg text-white mb-2">#2 Measurable Results</MotionH3>
                <MotionP className="text-gray-400">91% faster problem-solving and 80% reduction in learning anxiety provide concrete evidence of effectiveness.</MotionP>
              </MotionDiv>
              <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <MotionH3 className="font-bold text-lg text-white mb-2">#3 Universal Learning</MotionH3>
                <MotionP className="text-gray-400">Multi-platform compatibility with offline capabilities and multilingual support ensures equity in education access.</MotionP>
              </MotionDiv>
            </div>
          </AnimatedSection>

          {/* Feature Framework */}
          <AnimatedSection>
            <MotionH2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">Organized Feature Framework</MotionH2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <MotionDiv variants={itemVariants} className="space-y-4">
                <MotionH3 className="font-bold text-xl text-white">Core Technology Stack</MotionH3>
                <ul className="space-y-3 text-gray-400">
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>AI-powered personalization engine that analyzes learning patterns.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Voice-first interaction with 98% accuracy across languages.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Adaptive content delivery based on individual pace and comprehension.</MotionLi>
                </ul>
              </MotionDiv>
               <MotionDiv variants={itemVariants} className="space-y-4">
                <MotionH3 className="font-bold text-xl text-white">Engagement Amplifiers</MotionH3>
                <ul className="space-y-3 text-gray-400">
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Gamification system with dynamic achievements and peer competitions.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Real-time celebration mechanisms that build confidence incrementally.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Culturally relevant motivational content.</MotionLi>
                </ul>
              </MotionDiv>
               <MotionDiv variants={itemVariants} className="space-y-4">
                <MotionH3 className="font-bold text-xl text-white">Academic Excellence Framework</MotionH3>
                <ul className="space-y-3 text-gray-400">
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Comprehensive curriculum coverage for Classes 8-12 across all major Indian boards.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Expert-validated content with 100% accuracy guarantee.</MotionLi>
                  <MotionLi variants={itemVariants} className="flex items-start"><span className="text-white/50 mr-3 mt-1">∙</span>Daily micro-assessments that prevent knowledge gaps from forming.</MotionLi>
                </ul>
              </MotionDiv>
            </div>
          </AnimatedSection>
          
           {/* Target Audience */}
          <AnimatedSection>
            <MotionH2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">Enhanced Target Audience Specificity</MotionH2>
             <div className="space-y-8">
              <MotionDiv variants={itemVariants}>
                <MotionH3 className="font-semibold text-lg text-white">Primary: Struggling Students (Classes 8-12)</MotionH3>
                <MotionP className="text-gray-400 mt-1">Students who underperform in traditional classroom settings but have the potential to excel with personalized approaches.</MotionP>
              </MotionDiv>
              <MotionDiv variants={itemVariants}>
                <MotionH3 className="font-semibold text-lg text-white">Secondary: Achievement-Oriented Parents</MotionH3>
                <MotionP className="text-gray-400 mt-1">Parents seeking measurable academic improvement for their children, particularly those frustrated with conventional tutoring methods.</MotionP>
              </MotionDiv>
              <MotionDiv variants={itemVariants}>
                <MotionH3 className="font-semibold text-lg text-white">Tertiary: Progressive Educational Institutions</MotionH3>
                <MotionP className="text-gray-400 mt-1">Schools looking to improve engagement metrics and reduce dropout rates through technology integration.</MotionP>
              </MotionDiv>
            </div>
          </AnimatedSection>

          {/* Social Proof */}
          <AnimatedSection>
            <MotionH2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">Strengthened Social Proof Strategy</MotionH2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <MotionDiv variants={itemVariants}>
                    <MotionP className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">60%</MotionP>
                    <MotionP className="text-gray-400 mt-2">improvement in student engagement</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants}>
                    <MotionP className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">45%</MotionP>
                    <MotionP className="text-gray-400 mt-2">faster concept comprehension</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants}>
                    <MotionP className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">95%</MotionP>
                    <MotionP className="text-gray-400 mt-2">satisfaction rate</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants}>
                    <MotionP className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">23%</MotionP>
                    <MotionP className="text-gray-400 mt-2">average grade improvement</MotionP>
                </MotionDiv>
            </div>
          </AnimatedSection>
          
          {/* Call to Action Framework */}
          <AnimatedSection>
            <MotionH2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">Clear Call-to-Action Framework</MotionH2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <MotionH3 className="font-bold text-lg text-white mb-2">For Students</MotionH3>
                    <MotionP className="text-gray-400">7-day free trial with immediate access to personalized learning paths.</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <MotionH3 className="font-bold text-lg text-white mb-2">For Parents</MotionH3>
                    <MotionP className="text-gray-400">Real-time progress tracking via WhatsApp with weekly performance reports.</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants} className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <MotionH3 className="font-bold text-lg text-white mb-2">For Schools</MotionH3>
                    <MotionP className="text-gray-400">Institutional packages with teacher training and analytics dashboards.</MotionP>
                </MotionDiv>
            </div>
          </AnimatedSection>

          {/* Competitive Differentiation */}
          <AnimatedSection>
            <MotionH2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12">Competitive Differentiation</MotionH2>
            <div className="space-y-6">
                <MotionDiv variants={itemVariants}>
                    <MotionH3 className="font-semibold text-lg text-white">1. Voice-First Learning</MotionH3>
                    <MotionP className="text-gray-400 mt-1">Natural conversation capabilities that support auditory learners often overlooked by text-heavy platforms.</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants}>
                    <MotionH3 className="font-semibold text-lg text-white">2. Cultural Integration</MotionH3>
                    <MotionP className="text-gray-400 mt-1">Content and motivation in local languages with culturally relevant examples.</MotionP>
                </MotionDiv>
                <MotionDiv variants={itemVariants}>
                    <MotionH3 className="font-semibold text-lg text-white">3. Holistic Development</MotionH3>
                    <MotionP className="text-gray-400 mt-1">Beyond academics to include career guidance, life skills, and leadership training.</MotionP>
                </MotionDiv>
            </div>
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </div>
  );
}