import React from 'react';
import Hero from '../components/Hero';
import ValueProp from '../components/ValueProp';
import Metrics from '../components/Metrics';
import Services from '../components/Services';
import Industries from '../components/Industries';
import CaseStudies from '../components/CaseStudies';
import Insights from '../components/Insights';
import Careers from '../components/Careers';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <ValueProp />
      <Metrics />
      <Services />
      <Industries />
      <CaseStudies />
      
      {/* Client Trust Section */}
      <section className="py-20 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-muted">Trusted by Global Enterprise Leaders</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale">
            {['FINANCE', 'RETAIL', 'TELECOM', 'TECH', 'HEALTH'].map(logo => (
              <span key={logo} className="text-2xl font-display font-black tracking-tighter text-brand-light">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      <Insights />
      <Careers />
      <Contact />
    </>
  );
};

export default Home;
