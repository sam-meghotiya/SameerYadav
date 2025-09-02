

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';
import { useInView } from '../hooks/useInView';
import { useScrollPosition } from '../hooks/useScrollPosition';
import type { Feature } from '../types';

// Fix: Using motion('TAG') to create components to avoid potential TypeScript resolution issues with the motion.TAG syntax.
const MotionDiv = motion('div');
const MotionH3 = motion('h3');
const MotionP = motion('p');
const MotionH2 = motion('h2');
const MotionSpan = motion('span');

const features: Feature[] = [
    {
      title: "Your Personal AI Learning Architect.",
      description: "Orvantaa analyzes your unique learning style—visual, auditory, or kinesthetic—to build dynamic learning paths, mind maps, and notes just for you. It's not one-size-fits-all; it's one-size-fits-one.",
      icon: "🗺️",
      number: "01",
      image: "https://images.unsplash.com/photo-1634017835447-355185628234?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYWklMjBuZXR3b3JrJTIwZ2xvd2luZ3xlbnwxfHx8fDE3MTg2NTg3NjZ8MA&ixlib=rb-4.0.3&q=80&w=1080"
    },
    {
      title: "Learn by Talking, Not Just Tapping.",
      description: "Engage in natural, voice-first conversations with Orvantaa. Ask questions, practice concepts, and get instant feedback with 98% accuracy across multiple languages. It's your 24/7 AI tutor.",
      icon: "🎤",
      number: "02",
      image: "https://images.unsplash.com/photo-1620712943543-95fc69623ba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYWklMjBzb3VuZCUyMHdhdmV8ZW58MXx8fHwxNzE4NjU4ODI4fDA&ixlib=rb-4.0.3&q=80&w=1080"
    },
    {
      title: "Turn Learning into a Winning Streak.",
      description: "Master topics through adaptive quizzes, dynamic question sets, and peer competitions. Earn achievements and watch real-time celebrations that build confidence with every correct answer.",
      icon: "🏆",
      number: "03",
      image: "https://images.unsplash.com/photo-1678235254929-153765f02c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYWklMjB0cm9waHl8ZW58MXx8fHwxNzE4NjU4ODg2fDA&ixlib=rb-4.0.3&q=80&w=1080"
    },
    {
      title: "See Your Progress, Not Just Problems.",
      description: "Track your growth with concrete metrics. Experience up to 91% faster problem-solving and a significant reduction in learning anxiety. Orvantaa shows you how far you've come, not just what's next.",
      icon: "📊",
      number: "04",
      image: "https://images.unsplash.com/photo-1634002621421-a35639b7a4c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYWklMjBkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3MTg2NTg5MzN8MA&ixlib=rb-4.0.3&q=80&w=1080"
    }
];

// Animation variants for a more dynamic and staggered entrance
const rowVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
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

const imageVariants = (isEven: boolean): Variants => ({
  hidden: { opacity: 0, x: isEven ? 50 : -50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  },
});

const textContentVariants = (isEven: boolean): Variants => ({
    hidden: { opacity: 0, x: isEven ? -50 : 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1 
      }
    },
});

const textItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function FeatureRow({ feature, index }: { feature: Feature; index: number }) {
  const [cardRef, cardInView] = useInView<HTMLDivElement>(0.3);
  const isEven = index % 2 === 0;

  return (
    <MotionDiv
      ref={cardRef}
      className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
      variants={rowVariants}
      initial="hidden"
      animate={cardInView ? "visible" : "hidden"}
    >
      <MotionDiv 
        className={`space-y-8 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
        variants={textContentVariants(isEven)}
      >
        <MotionDiv
          className="flex items-center space-x-4"
          variants={textItemVariants}
        >
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center">
            <span className="text-white text-xl font-medium">{feature.number}</span>
          </div>
          <MotionDiv
            className="text-5xl"
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
          >
            {feature.icon}
          </MotionDiv>
        </MotionDiv>
        <MotionH3 
          className="text-3xl md:text-4xl lg:text-5xl text-black leading-tight tracking-tight font-bold"
          variants={textItemVariants}
        >
          {feature.title}
        </MotionH3>
        <MotionP 
          className="text-lg text-gray-600 leading-relaxed"
          variants={textItemVariants}
        >
          {feature.description}
        </MotionP>
      </MotionDiv>
      <MotionDiv 
        className={`relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
        variants={imageVariants(isEven)}
      >
        <div className="aspect-square bg-black/5 rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
          <ImageWithFallback
            src={feature.image}
            alt={feature.title}
            className="w-full h-full object-cover"
          />
        </div>
      </MotionDiv>
    </MotionDiv>
  );
}

export function FeaturesSection() {
  const scrollY = useScrollPosition();
  const [headerRef, headerInView] = useInView<HTMLDivElement>(0.2);

  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-gray-50/30 to-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <MotionDiv
          className="absolute top-1/4 -right-32 w-96 h-96 bg-gradient-to-br from-black/5 to-transparent rounded-full blur-3xl"
          style={{ y: scrollY * 0.2 }}
        />
        <MotionDiv
          className="absolute bottom-1/4 -left-32 w-96 h-96 bg-gradient-to-tr from-gray-900/5 to-transparent rounded-full blur-3xl"
          style={{ y: scrollY * -0.1 }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <MotionDiv 
          ref={headerRef}
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          <MotionDiv
            className="inline-flex items-center px-4 py-2 bg-black/5 backdrop-blur-sm border border-black/10 rounded-full mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
            <span className="text-black/70 text-sm tracking-widest uppercase font-medium">Features</span>
          </MotionDiv>

          <div className="space-y-8">
            <MotionH2 
              className="text-5xl md:text-6xl lg:text-7xl text-black tracking-tight leading-none font-extrabold"
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Beyond Traditional
              <br />
              <MotionSpan 
                className="bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={headerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Intelligence
              </MotionSpan>
            </MotionH2>
            <MotionDiv
              className="w-24 h-px bg-gradient-to-r from-transparent via-black/30 to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={headerInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            <MotionP 
              className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Experience AI that doesn't just respond—it anticipates, learns, and evolves with you through revolutionary capabilities that redefine intelligence.
            </MotionP>
          </div>
        </MotionDiv>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}