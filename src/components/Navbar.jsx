import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

const links = [
  { label: 'Home',            href: '#home' },
  { label: 'Size Guide',      href: '#size-guide' },
  { label: 'Tools (19)',      href: '#catalog' },
  { label: 'Tool Finder',     href: '#tool-finder' },
  { label: 'Stone & Spares',  href: '#stone-spares' },
  { label: 'Contact',         href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = links.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-2xl' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* ── Logo ── */}
        <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <polygon points="19,2 36,10.5 36,27.5 19,36 2,27.5 2,10.5"
              fill="#F58220" opacity="0.12" stroke="#F58220" strokeWidth="1.5"/>
            <polygon points="19,8 30,14 30,24 19,30 8,24 8,14"
              fill="none" stroke="#C87D55" strokeWidth="0.8" opacity="0.6"/>
            <line x1="19" y1="2"  x2="19" y2="36" stroke="#F58220" strokeWidth="0.6" opacity="0.35"/>
            <line x1="2"  y1="10.5" x2="36" y2="27.5" stroke="#F58220" strokeWidth="0.6" opacity="0.35"/>
            <line x1="36" y1="10.5" x2="2"  y2="27.5" stroke="#F58220" strokeWidth="0.6" opacity="0.35"/>
            <circle cx="19" cy="19" r="5" fill="#F58220"/>
            <circle cx="19" cy="19" r="2.5" fill="#0B192C"/>
            <circle cx="19" cy="19" r="1" fill="#F58220"/>
          </svg>
          <div>
            <div className="font-heading font-bold text-white text-[15px] leading-tight tracking-widest">DHARSHA TOOLS</div>
            <div className="text-[9px] text-orange-400 font-mono leading-none tracking-[0.2em] uppercase">CNC Cutting Tools · Jaipur</div>
          </div>
        </a>

        {/* ── Desktop links ── */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => {
            const id = l.href.slice(1);
            const isActive = active === id;
            return (
              <a key={l.href} href={l.href}
                className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive ? 'text-orange-400' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}>
                {l.label}
                {isActive && (
                  <motion.div layoutId="nav-pill"
                    className="absolute inset-0 bg-orange-500/10 border border-orange-500/20 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* ── CTAs ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a href={`tel:${CONTACT.phone1.replace(/\s/g,'')}`}
            className="hidden xl:flex items-center gap-1.5 text-slate-300 hover:text-orange-400 text-sm font-medium transition-colors px-2">
            <Phone size={14} className="text-orange-400" />
            {CONTACT.phone1}
          </a>
          <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-green-500/20">
            <MessageCircle size={15} />
            WhatsApp
          </a>
          <button className="lg:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden glass border-t border-orange-500/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="text-slate-300 hover:text-orange-400 hover:bg-white/5 py-2.5 px-3 rounded-lg text-sm font-medium transition-all">
                  {l.label}
                </a>
              ))}
              <div className="flex gap-2 mt-3 pt-3 border-t border-white/10">
                <a href={`tel:${CONTACT.phone1.replace(/\s/g,'')}`}
                  className="flex items-center gap-2 bg-orange-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl flex-1 justify-center">
                  <Phone size={14} /> Call Now
                </a>
                <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2.5 rounded-xl flex-1 justify-center">
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
