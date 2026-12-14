import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Zap, Package, MapPin } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

const floatingCards = [
  { label: 'Copper Coated Spiral', sub: '2F & 4F Endmills', color: '#C87D55' },
  { label: 'DLC Coated Bits', sub: 'Blue-Violet Iridescent', color: '#6A5ACD' },
  { label: 'TCT Straight Endmills', sub: 'Tungsten Carbide Tipped', color: '#4A90D9' },
  { label: 'CNC Spindles & Spares', sub: 'Water & Air Cooled', color: '#F58220' },
];

const stats = [
  { icon: <Package size={16} />, val: '19', label: 'Categories' },
  { icon: <Zap size={16} />, val: '200+', label: 'mm Sizes' },
  { icon: <MapPin size={16} />, val: 'Jaipur', label: 'Ready Stock' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#0B192C] blueprint-grid">
      {/* Radial glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Animated coordinate lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F58220" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-orange-400 text-xs font-mono font-medium tracking-widest uppercase">Jaipur's CNC Tool Specialists</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading font-bold text-4xl sm:text-5xl xl:text-6xl text-white leading-tight mb-4"
            >
              Precision CNC{' '}
              <span className="shimmer">Cutting Tools</span>
              {' '}& Machine Spares
              <span className="text-orange-400"> in Jaipur</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Wood Cutting · Stone Carving · Carbide Endmills · Ballnose Cutters · CNC Machine Spares.
              All types of CNC cutting tools with <span className="text-orange-400 font-semibold">200+ size combinations</span> — ready stock in Jaipur.
            </motion.p>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              {stats.map(s => (
                <div key={s.label} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                  <span className="text-orange-400">{s.icon}</span>
                  <span className="font-heading font-bold text-white text-lg">{s.val}</span>
                  <span className="text-slate-400 text-sm">{s.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#catalog"
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/25 group">
                Explore Full Catalog
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={`https://wa.me/${CONTACT.wa}?text=Hi%20Mukesh%20ji%2C%20I%20want%20to%20request%20the%20price%20list%20from%20Dharsha%20Tools%20website.`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg">
                <MessageCircle size={18} />
                Request Price List on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right: Floating cards */}
          <div className="relative hidden lg:block h-[480px]">
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 40, x: i % 2 === 0 ? -20 : 20 }}
                animate={{
                  opacity: 1,
                  y: [0, -10, 0],
                  x: i % 2 === 0 ? 0 : 0,
                }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.3 + i * 0.1 },
                  y: { duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
                }}
                style={{
                  position: 'absolute',
                  top: `${[10, 30, 52, 72][i]}%`,
                  left: `${[5, 45, 15, 50][i]}%`,
                }}
                className="bg-[#102A43]/80 backdrop-blur-sm border rounded-xl p-4 w-52 shadow-xl"
                whileHover={{ scale: 1.05, zIndex: 10 }}
              >
                <div className="w-8 h-8 rounded-lg mb-2 flex items-center justify-center"
                  style={{ background: card.color + '22', border: `1px solid ${card.color}44` }}>
                  <div className="w-3 h-3 rounded-full" style={{ background: card.color }} />
                </div>
                <div className="text-white font-semibold text-sm leading-tight">{card.label}</div>
                <div className="text-slate-400 text-xs mt-0.5">{card.sub}</div>
                <div className="mt-2 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }} />
              </motion.div>
            ))}

            {/* Center decorative element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 opacity-20"
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" stroke="#F58220" strokeWidth="1" strokeDasharray="4 4"/>
                <circle cx="50" cy="50" r="30" stroke="#C87D55" strokeWidth="1" strokeDasharray="2 6"/>
                <circle cx="50" cy="50" r="15" stroke="#F58220" strokeWidth="1.5"/>
                <line x1="50" y1="5" x2="50" y2="95" stroke="#F58220" strokeWidth="0.5"/>
                <line x1="5" y1="50" x2="95" y2="50" stroke="#F58220" strokeWidth="0.5"/>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40"
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-orange-400" />
        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
      </motion.div>
    </section>
  );
}
