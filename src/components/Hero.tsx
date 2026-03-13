import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-main-gradient">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-accent rounded-full blur-[160px]" 
        />
        <motion.div 
          animate={{ 
            y: [0, -40, 0],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-cyan rounded-full blur-[160px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 items-center py-20">
        <div className="text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-bold uppercase tracking-widest mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            Empowering Global Enterprises
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold leading-[1.05] mb-8"
          >
            The Future of <br />
            <span className="text-gradient">Digital Intelligence</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-brand-muted max-w-xl mb-12 leading-relaxed"
          >
            We bridge the gap between complex technology and business success. Delivering elite IT talent and innovative solutions that scale with your vision.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Link 
              to="/services" 
              className="px-8 py-4 bg-brand-accent text-white font-bold rounded-sm hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] flex items-center gap-2 group"
            >
              Our Solutions
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/careers" 
              className="px-8 py-4 border border-black/10 text-brand-light font-bold rounded-sm hover:bg-black/5 transition-all"
            >
              Join the Talent
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="hidden lg:grid grid-cols-2 gap-4 perspective-1000"
        >
          <div className="space-y-4">
            <div className="glass p-8 rounded-2xl mt-12">
              <span className="text-4xl font-bold text-brand-accent mb-2 block">98%</span>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">Client Retention</p>
            </div>
            <div className="glass p-8 rounded-2xl">
              <span className="text-4xl font-bold text-brand-cyan mb-2 block">500+</span>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">Elite Experts</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="glass p-8 rounded-2xl">
              <span className="text-4xl font-bold text-brand-light mb-2 block">15+</span>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">Years Experience</p>
            </div>
            <div className="glass p-8 rounded-2xl mt-12">
              <span className="text-4xl font-bold text-brand-accent mb-2 block">24/7</span>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">Global Support</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
