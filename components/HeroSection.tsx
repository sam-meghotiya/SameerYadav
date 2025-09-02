import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImageWithFallback } from './ImageWithFallback';

// Fix: Using motion('TAG') to create components to avoid potential TypeScript resolution issues with the motion.TAG syntax.
const MotionDiv = motion('div');
const MotionH1 = motion('h1');
const MotionSpan = motion('span');
const MotionP = motion('p');
const MotionA = motion('a');

export function HeroSection() {
  const { scrollY } = useScroll();

  // For background parallax effect
  const backgroundY = useTransform(scrollY, [0, 500], [0, 250]);

  // For content fade-out and downward movement effect
  const contentY = useTransform(scrollY, [0, 350], [0, 150]);
  const contentOpacity = useTransform(scrollY, [0, 300], [1, 0]);


  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <MotionDiv 
        className="absolute inset-0 opacity-20"
        style={{
          y: backgroundY
        }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1588333238932-00b5d607f7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBibGFjayUyMHdoaXRlfGVufDF8fHx8MTc1NjMwODE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury abstract background"
          className="w-full h-[120%] object-cover"
        />
      </MotionDiv>

      {/* Floating Geometric Elements */}
      <MotionDiv
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.2, 0.8, 0.2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <MotionDiv
        className="absolute top-1/3 right-1/4 w-1 h-8 bg-gradient-to-b from-white/40 to-transparent"
        animate={{
          y: [0, 15, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <MotionDiv
        className="absolute bottom-1/3 left-1/3 w-3 h-3 border border-white/30 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
      
      {/* Content */}
      <MotionDiv 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{
          y: contentY,
          opacity: contentOpacity
        }}
      >
        {/* Status Badge */}
        <MotionDiv 
          className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
          <span className="text-white/90 text-sm tracking-wide uppercase">Launching Soon</span>
        </MotionDiv>
        
        {/* Main Heading */}
        <MotionH1 
          className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight font-extrabold"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          The Future
          <br />
          <MotionSpan 
            className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Learns You
          </MotionSpan>
        </MotionH1>
        
        {/* Subtitle */}
        <MotionP 
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          An AI so intuitive, it understands you before you understand yourself.
        </MotionP>
        
        {/* CTA Button */}
        <MotionA
          href="#vip-access-section"
          className="group relative inline-block px-8 py-4 bg-white text-black text-lg font-semibold hover:bg-gray-100 transition-all duration-300 rounded-full overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Request Early Access</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </MotionA>
        
        {/* Scroll Indicator */}
        <MotionDiv 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <MotionDiv 
            className="flex flex-col items-center space-y-2 text-white/60"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm tracking-wide">Discover</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent"></div>
          </MotionDiv>
        </MotionDiv>
      </MotionDiv>
    </section>
  );
}