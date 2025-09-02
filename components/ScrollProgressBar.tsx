import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Fix: Using motion('div') to create the component to avoid potential TypeScript resolution issues with the motion.div syntax.
const MotionDiv = motion('div');

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <MotionDiv 
      className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 shadow-md"
      style={{ scaleX }}
    />
  );
}
