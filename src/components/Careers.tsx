import React from 'react';
import { motion } from 'motion/react';
import { JOBS } from '../constants';
import { MapPin, Clock, ArrowRight, Upload } from 'lucide-react';

const Careers = () => {
  return (
    <section id="careers" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block"
            >
              Careers
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.05] font-serif italic">
              Join the <br />
              <span className="text-gradient not-italic font-display">Elite Force</span>
            </h2>
            <p className="text-xl text-brand-muted leading-relaxed mb-12 max-w-lg">
              We are always looking for elite technology professionals and strategic consultants who are passionate about driving enterprise success.
            </p>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center shrink-0 group-hover:border-brand-accent transition-colors">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Innovation-First Culture</h4>
                  <p className="text-brand-muted text-sm">Work on projects that define the next decade of technology.</p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center shrink-0 group-hover:border-brand-accent transition-colors">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Global Collaboration</h4>
                  <p className="text-brand-muted text-sm">Join a network of elite experts across 15+ countries.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button className="px-10 py-5 bg-brand-accent text-white font-bold rounded-2xl hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                View Openings
              </button>
              <button className="flex items-center gap-3 text-brand-light font-bold uppercase tracking-[0.2em] text-[10px] px-8 py-5 border border-black/10 rounded-2xl hover:bg-black/5 transition-all group">
                <Upload size={16} className="group-hover:-translate-y-1 transition-transform" />
                Drop Resume
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-muted mb-8 ml-2">Featured Roles</div>
            {JOBS.map((job, i) => (
              <motion.div 
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[2rem] flex items-center justify-between group hover:bg-brand-accent/5 transition-all duration-500 cursor-pointer border-black/5"
              >
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-brand-light group-hover:text-brand-accent transition-colors font-serif italic">{job.title}</h4>
                  <div className="flex items-center gap-6 text-[10px] text-brand-muted font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2"><MapPin size={12} className="text-brand-accent" /> {job.location}</span>
                    <span className="flex items-center gap-2"><Clock size={12} className="text-brand-accent" /> {job.type}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-light group-hover:bg-brand-accent group-hover:text-white transition-all">
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
