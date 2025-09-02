
import React from 'react';
// Fix: Import Variants type from framer-motion for explicit typing.
import { motion, Variants } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ImageWithFallback } from './ImageWithFallback';
import type { Testimonial } from '../types';

const MotionDiv = motion('div');
const MotionH2 = motion('h2');
const MotionP = motion('p');
const MotionBlockquote = motion('blockquote');

const testimonials: Testimonial[] = [
  {
    quote: "Orvantaa isn't just a tool; it's a partner. It anticipates my workflow in a way that feels like magic. My productivity has genuinely doubled.",
    author: "Elena Rodriguez",
    title: "Lead AI Researcher, Synthara",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    quote: "The depth of insight Orvantaa provides is unparalleled. It uncovers connections in data that I would have spent weeks searching for. It's a paradigm shift for deep learning.",
    author: "Ben Carter",
    title: "Founder & CTO, QuantumLeap",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d"
  },
  {
    quote: "I was skeptical about another AI assistant, but Orvantaa learns you. It adapts, evolves, and genuinely enhances your cognitive process. There's nothing else like it.",
    author: "Aisha Khan",
    title: "Innovation Strategist, FutureWorks",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d"
  },
];

// Fix: Explicitly type animation variants with the `Variants` type from
// framer-motion. This helps TypeScript correctly infer types for animation
// properties like `ease` and resolves the type error.
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};


function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <MotionDiv 
      variants={itemVariants}
      className="bg-white/50 backdrop-blur-md border border-black/10 p-8 rounded-3xl h-full flex flex-col shadow-lg"
      whileHover={{ y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300 } }}
    >
      <div className="flex-grow">
        <svg className="w-10 h-10 text-black/20 mb-4" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M9.352,4C4.456,4,0,8.456,0,13.352c0,4.728,3.584,8.608,8.192,9.216L8,23.36C8,23.36,8.8,24,9.6,24c2.24,0,4-1.76,4-4 l0-6.4C13.6,9.76,11.84,8,9.6,8c-0.211,0-0.42,0.016-0.627,0.048C8.6,6.056,8.32,4,9.352,4z M25.352,4 C20.456,4,16,8.456,16,13.352c0,4.728,3.584,8.608,8.192,9.216L24,23.36c0,0,0.8,0.64,1.6,0.64c2.24,0,4-1.76,4-4l0-6.4 c0-3.84-1.76-5.6-4-5.6c-0.211,0-0.42,0.016-0.627,0.048C24.6,6.056,24.32,4,25.352,4z"></path>
        </svg>
        <MotionBlockquote className="text-lg text-gray-800 leading-relaxed">
          "{testimonial.quote}"
        </MotionBlockquote>
      </div>
      <footer className="mt-8 flex items-center">
        <ImageWithFallback 
          src={testimonial.avatar} 
          alt={testimonial.author} 
          className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white/50"
        />
        <div>
          <cite className="font-bold text-black not-italic">{testimonial.author}</cite>
          <p className="text-gray-600 text-sm">{testimonial.title}</p>
        </div>
      </footer>
    </MotionDiv>
  );
}

export function TestimonialsSection() {
  const [sectionRef, sectionInView] = useInView<HTMLDivElement>(0.2);

  return (
    <section ref={sectionRef} className="py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <MotionDiv
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <MotionH2 className="text-5xl md:text-6xl text-black font-extrabold tracking-tight">
            What Our Vanguards Say
          </MotionH2>
          <MotionP className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Early pioneers are already shaping the future with Orvantaa. Here's what they've discovered.
          </MotionP>
        </MotionDiv>

        <MotionDiv
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={sectionInView ? 'visible' : 'hidden'}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}