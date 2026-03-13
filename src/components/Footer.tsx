import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-blue pt-24 pb-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tighter text-brand-light">ORX <span className="text-brand-accent">TECHNOLOGIES</span></span>
            </Link>
            <p className="text-brand-muted text-sm max-w-xs leading-relaxed mb-8">
              Global technology consulting and workforce solutions partner for enterprise companies. Accelerating digital transformation through innovation and elite talent.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-brand-light/50 hover:text-brand-accent hover:border-brand-accent transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-brand-light/50 hover:text-brand-accent hover:border-brand-accent transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-brand-light/50 hover:text-brand-accent hover:border-brand-accent transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-brand-light font-bold mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><Link to="/" className="hover:text-brand-accent transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Our Team</Link></li>
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Partners</Link></li>
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Newsroom</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-light font-bold mb-6 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><Link to="/services" className="hover:text-brand-accent transition-colors">Tech Solutions</Link></li>
              <li><Link to="/services" className="hover:text-brand-accent transition-colors">Workforce</Link></li>
              <li><Link to="/services" className="hover:text-brand-accent transition-colors">Consulting</Link></li>
              <li><Link to="/services" className="hover:text-brand-accent transition-colors">AI & Data</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-light font-bold mb-6 uppercase tracking-widest text-xs">Industries</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><Link to="/industries" className="hover:text-brand-accent transition-colors">Finance</Link></li>
              <li><Link to="/industries" className="hover:text-brand-accent transition-colors">Healthcare</Link></li>
              <li><Link to="/industries" className="hover:text-brand-accent transition-colors">Retail</Link></li>
              <li><Link to="/industries" className="hover:text-brand-accent transition-colors">Public Sector</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-light font-bold mb-6 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><Link to="/#contact" className="hover:text-brand-accent transition-colors">Contact</Link></li>
              <li><Link to="/careers" className="hover:text-brand-accent transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Privacy</Link></li>
              <li><Link to="/" className="hover:text-brand-accent transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brand-light/30 text-xs">
            © 2024 ORX Technologies. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-brand-light/30 hover:text-brand-accent transition-colors text-xs font-bold uppercase tracking-widest"
          >
            Back to Top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
