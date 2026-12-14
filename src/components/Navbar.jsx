import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Size Guide', href: '#size-guide' },
  { label: 'Cutting Tools (19)', href: '#catalog' },
  { label: 'Tool Finder', href: '#tool-finder' },
  { label: 'Stone & Spares', href: '#stone-spares' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="#F58220" opacity="0.15" stroke="#F58220" strokeWidth="1.5"/>
            <polygon points="18,7 29,13 29,23 18,29 7,23 7,13" fill="none" stroke="#C87D55" strokeWidth="1"/>
            <line x1="18" y1="2" x2="18" y2="34" stroke="#F58220" strokeWidth="0.8" opacity="0.4"/>
            <line x1="2" y1="10" x2="34" y2="26" stroke="#F58220" strokeWidth="0.8" opacity="0.4"/>
            <line x1="34" y1="10" x2="2" y2="26" stroke="#F58220" strokeWidth="0.8" opacity="0.4"/>
            <circle cx="18" cy="18" r="4" fill="#F58220"/>
            <circle cx="18" cy="18" r="2" fill="#0B192C"/>
          </svg>
          <div>
            <div className="font-heading font-bold text-white text-base leading-tight tracking-wide">DHARSHA TOOLS</div>
            <div className="text-[10px] text-orange-400 font-mono leading-none tracking-wider">CNC CUTTING TOOLS</div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="text-sm text-slate-300 hover:text-orange-400 transition-colors font-medium whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${CONTACT.wa}`}
            target="_blank" rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-lg"
          >
            <MessageCircle size={16} />
            WhatsApp Inquiry
          </a>
          <button className="lg:hidden text-white p-1" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-orange-500/10"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="text-slate-300 hover:text-orange-400 py-1 text-sm font-medium transition-colors">
                  {l.label}
                </a>
              ))}
              <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2 rounded-lg w-fit mt-1">
                <MessageCircle size={15} /> WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
