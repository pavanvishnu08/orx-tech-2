import React from 'react';
import { motion } from 'motion/react';
import { METRICS } from '../constants';

const Metrics = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-10 rounded-[2rem] group hover:bg-brand-accent/5 transition-all duration-500 text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-brand-light mb-4 group-hover:text-brand-accent transition-colors">
                {metric.value}<span className="text-brand-accent">{metric.suffix}</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.3em] text-brand-muted">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
