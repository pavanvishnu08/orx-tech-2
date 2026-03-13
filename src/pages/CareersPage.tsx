import React from 'react';
import Careers from '../components/Careers';
import Contact from '../components/Contact';
import { motion } from 'motion/react';

const CareersPage = () => {
  return (
    <div className="pt-24">
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block"
          >
            Opportunities
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-8 leading-tight font-serif italic"
          >
            Join Our <span className="text-gradient not-italic font-display">Mission</span>
          </motion.h1>
          <p className="text-brand-muted max-w-2xl mx-auto text-xl leading-relaxed">
            Build the next generation of enterprise technology with a global team of elite experts.
          </p>
        </div>
      </section>
      <Careers />
      <Contact />
    </div>
  );
};

export default CareersPage;
