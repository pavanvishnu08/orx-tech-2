import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-brand-blue/5">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block"
            >
              Get in Touch
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.05] font-serif italic">
              Let's Build the <br />
              <span className="text-gradient not-italic font-display">Future</span> Together
            </h2>
            <p className="text-xl text-brand-muted leading-relaxed mb-12 max-w-lg">
              Ready to accelerate your digital journey? Our experts are here to help you design the future of your enterprise.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Email Us</p>
                    <p className="text-sm font-bold">solutions@orx.tech</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Call Us</p>
                    <p className="text-sm font-bold">+1 (800) ORX-TECH</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Visit Us</p>
                  <p className="text-sm font-bold leading-relaxed">123 Enterprise Plaza, Tech District<br />New York, NY 10001</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-[3rem] border-black/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent" />
            
            <form className="space-y-8 relative z-10">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-black/5 border border-black/10 rounded-2xl px-6 py-4 text-brand-light focus:outline-none focus:border-brand-accent focus:bg-black/10 transition-all placeholder:text-black/40"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com"
                    className="w-full bg-black/5 border border-black/10 rounded-2xl px-6 py-4 text-brand-light focus:outline-none focus:border-brand-accent focus:bg-black/10 transition-all placeholder:text-black/40"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted ml-1">Company</label>
                <input 
                  type="text" 
                  placeholder="Enterprise Inc."
                  className="w-full bg-black/5 border border-black/10 rounded-2xl px-6 py-4 text-brand-light focus:outline-none focus:border-brand-accent focus:bg-black/10 transition-all placeholder:text-black/40"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-black/5 border border-black/10 rounded-2xl px-6 py-4 text-brand-light focus:outline-none focus:border-brand-accent focus:bg-black/10 transition-all placeholder:text-black/40 resize-none"
                />
              </div>
              <button 
                type="button"
                className="w-full py-5 bg-brand-accent text-white font-bold rounded-2xl hover:bg-brand-accent-hover transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] flex items-center justify-center gap-3 group"
              >
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
