import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block"
            >
              Success Stories
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold leading-[1.05] font-serif italic">
              Transformation <br />
              <span className="text-gradient not-italic font-display">in Action</span>
            </h2>
          </div>
          <p className="text-brand-muted max-w-sm text-lg leading-relaxed">
            Real-world examples of how we've helped global enterprises navigate complexity and achieve measurable success.
          </p>
        </div>

        <div className="space-y-32">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-3/5 w-full">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-[16/10] rounded-[3rem] overflow-hidden group cursor-pointer shadow-2xl"
                >
                  <motion.img 
                    src={`https://picsum.photos/seed/case-${idx}/1200/800`} 
                    alt={study.title} 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 1.5 }}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute top-10 left-10">
                    <div className="glass px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-light border-black/10">
                      0{idx + 1} / {study.category || 'Enterprise'}
                    </div>
                  </div>

                  <div className="absolute bottom-12 left-12 right-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-light mb-4 leading-tight">{study.title}</h3>
                    <div className="w-12 h-1 bg-brand-accent rounded-full group-hover:w-24 transition-all duration-500" />
                  </div>
                </motion.div>
              </div>

              <div className="lg:w-2/5 w-full space-y-10">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em]">The Challenge</h4>
                    <p className="text-brand-muted leading-relaxed text-lg">{study.problem}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em]">Business Outcome</h4>
                    <div className="p-8 glass rounded-3xl border-brand-accent/10 relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1 h-full bg-brand-accent" />
                      <p className="text-brand-light font-bold text-xl leading-relaxed italic">"{study.outcome}"</p>
                    </div>
                  </div>
                </div>
                
                <button className="flex items-center gap-4 text-brand-light font-bold uppercase tracking-[0.2em] text-[10px] group hover:text-brand-accent transition-colors">
                  View Case Study
                  <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all">
                    <ArrowUpRight size={16} />
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
