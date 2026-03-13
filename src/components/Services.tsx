import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Cpu, Users, ChevronRight } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-brand-accent font-bold uppercase tracking-[0.2em] text-xs mb-4"
            >
              Our Expertise
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold">Solutions for the <span className="text-gradient">Modern Enterprise</span></h2>
          </div>
          <p className="text-brand-muted max-w-sm text-lg leading-relaxed">
            We provide end-to-end digital transformation services that help you stay ahead in a rapidly evolving landscape.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Service 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass p-12 rounded-[2.5rem] group hover:border-brand-accent/30 transition-all duration-700 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-[80px] group-hover:bg-brand-accent/10 transition-all duration-700" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <Cpu className="text-brand-accent" size={32} />
              </div>
              <h3 className="text-4xl font-bold mb-6">{SERVICES[0].title}</h3>
              <p className="text-brand-muted text-lg mb-10 max-w-xl">
                {SERVICES[0].description}
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-10">
                {SERVICES[0].items.map((item, i) => (
                  <div key={item} className="flex items-center gap-3 text-brand-light/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                    {item}
                  </div>
                ))}
              </div>
              <button className="px-6 py-3 border border-black/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-accent hover:border-brand-accent transition-all">
                Explore Technology
              </button>
            </div>
          </motion.div>

          {/* Side Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-12 rounded-[2.5rem] group hover:border-brand-cyan/30 transition-all duration-700 bg-gradient-to-br from-brand-card to-brand-blue"
          >
            <div className="w-16 h-16 bg-brand-cyan/10 rounded-2xl flex items-center justify-center mb-8">
              <Users className="text-brand-cyan" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6">{SERVICES[1].title}</h3>
            <p className="text-brand-muted mb-8">
              {SERVICES[1].description}
            </p>
            <div className="space-y-4 mb-10">
              {SERVICES[1].items.slice(0, 3).map((item) => (
                <div key={item} className="flex items-center gap-3 text-brand-light/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                  {item}
                </div>
              ))}
            </div>
            <button className="text-brand-cyan font-bold uppercase tracking-widest text-xs flex items-center gap-2 group/btn">
              View Talent
              <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Bottom Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass p-10 rounded-[2.5rem] flex flex-col justify-between"
          >
            <h4 className="text-xl font-bold mb-4">Strategic Consulting</h4>
            <p className="text-brand-muted text-sm mb-6">Navigating complex digital landscapes with expert guidance and roadmap development.</p>
            <div className="h-1 w-full bg-black/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '70%' }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-brand-accent" 
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass p-10 rounded-[2.5rem] flex flex-col justify-between"
          >
            <h4 className="text-xl font-bold mb-4">AI & Automation</h4>
            <p className="text-brand-muted text-sm mb-6">Leveraging machine learning to optimize workflows and drive intelligent decision making.</p>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-card bg-brand-accent/20 flex items-center justify-center text-[10px] font-bold">AI</div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass p-10 rounded-[2.5rem] bg-brand-accent flex flex-col justify-center items-center text-center group cursor-pointer"
          >
            <h4 className="text-2xl font-bold text-white mb-2">Ready to Start?</h4>
            <p className="text-white/80 text-sm mb-6">Let's build something extraordinary together.</p>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform">
              <ChevronRight size={24} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
