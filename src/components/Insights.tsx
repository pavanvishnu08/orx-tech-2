import React from 'react';
import { motion } from 'motion/react';
import { INSIGHTS } from '../constants';
import { Calendar, ArrowRight } from 'lucide-react';

const Insights = () => {
  return (
    <section id="insights" className="py-32 relative overflow-hidden bg-brand-blue/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block"
            >
              Knowledge Hub
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold leading-[1.05] font-serif italic">
              Thought <br />
              <span className="text-gradient not-italic font-display">Leadership</span>
            </h2>
          </div>
          <button className="flex items-center gap-4 text-brand-light font-bold uppercase tracking-[0.2em] text-[10px] group hover:text-brand-accent transition-colors">
            Explore All
            <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all">
              <ArrowRight size={16} />
            </div>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {INSIGHTS.map((insight, idx) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 relative shadow-xl">
                <img 
                  src={insight.image} 
                  alt={insight.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 left-6">
                  <div className="glass px-4 py-1.5 rounded-full text-[8px] font-bold uppercase tracking-widest text-brand-light border-black/10">
                    {insight.category}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-muted text-[10px] font-bold uppercase tracking-widest">
                  <Calendar size={12} className="text-brand-accent" />
                  {insight.date}
                </div>
                <h3 className="text-2xl font-bold text-brand-light group-hover:text-brand-accent transition-colors leading-tight font-serif italic">
                  {insight.title}
                </h3>
                <p className="text-brand-muted text-sm line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  Exploring the latest trends and strategic shifts in the enterprise technology landscape.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
