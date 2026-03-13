import React from 'react';
import { motion } from 'motion/react';
import { INDUSTRIES } from '../constants';
import * as Icons from 'lucide-react';

const Industries = () => {
  return (
    <section id="industries" className="py-32 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            Sector Expertise
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 italic font-serif">Industries We <span className="text-gradient not-italic font-display">Empower</span></h2>
          <p className="text-brand-muted text-lg leading-relaxed">
            We deliver specialized technology solutions and elite workforce strategies across the sectors that drive the global economy.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/5 border border-black/5 rounded-[2rem] overflow-hidden">
          {INDUSTRIES.map((industry, idx) => {
            const IconComponent = (Icons as any)[industry.icon];
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-deep p-12 hover:bg-brand-blue transition-all duration-500 group relative"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icons.ArrowUpRight className="text-brand-accent" size={20} />
                </div>
                
                <div className="w-14 h-14 bg-black/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent/10 transition-colors duration-500">
                  {IconComponent && <IconComponent className="text-brand-accent" size={28} />}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-accent transition-colors">{industry.name}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {industry.description}
                </p>
                
                <div className="w-0 h-0.5 bg-brand-accent group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-20 text-center">
          <button className="px-10 py-4 border border-black/10 rounded-full font-bold hover:bg-black/5 transition-all text-xs uppercase tracking-[0.2em] text-brand-light">
            Explore All Sectors
          </button>
        </div>
      </div>
    </section>
  );
};

export default Industries;
