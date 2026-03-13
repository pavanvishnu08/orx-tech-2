import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const ValueProp = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-brand-blue/10">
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
              Strategic Partnership
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.05] font-serif italic">
              Empowering <br />
              <span className="text-gradient not-italic font-display">Innovation</span> <br />
              at Scale
            </h2>
            <p className="text-xl text-brand-muted leading-relaxed mb-12 max-w-lg">
              We don't just provide services; we build strategic bridges between your vision and the technology required to achieve it. Our approach combines elite engineering with deep business intelligence.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Technology Innovation", desc: "Cutting-edge solutions tailored to your unique stack." },
                { title: "Strategic Consulting", desc: "Expert guidance for complex digital roadmaps." },
                { title: "Workforce Expertise", desc: "Access to the top 1% of global IT talent." }
              ].map((item, i) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center shrink-0 group-hover:border-brand-accent transition-colors">
                    <CheckCircle2 className="text-brand-accent" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-brand-muted text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden relative group">
              <img 
                src="https://picsum.photos/seed/enterprise/800/1000" 
                alt="Enterprise Innovation" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-0 left-0 p-12 w-full">
                <div className="glass p-8 rounded-3xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-card bg-brand-accent/20 overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-light">Trusted by 500+ Experts</span>
                  </div>
                  <p className="text-sm text-brand-muted italic">"ORX Technologies has been instrumental in our digital transformation journey, providing not just talent, but true strategic vision."</p>
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent rounded-full flex flex-col items-center justify-center text-center p-4 shadow-2xl border-4 border-brand-deep z-20"
            >
              <span className="text-3xl font-black text-white leading-none">95%</span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-white/80 mt-1">Retention Rate</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
