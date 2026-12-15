import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Star } from 'lucide-react';
import { CONTACT, STATS } from '../data/catalogData';
import heroImg from '../assets/hero.png';

/* ── Count-up hook ── */
function useCountUp(target, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = ts => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setVal(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return val;
}

function StatCard({ stat, started }) {
  const val = useCountUp(stat.val, 1600, started);
  return (
    <div className="flex flex-col items-center gap-0.5 px-4 py-3 bg-white/5 border border-white/10 rounded-xl min-w-[90px]">
      <span className="font-heading font-bold text-2xl text-white leading-none">
        {val}{stat.suffix}
      </span>
      <span className="text-slate-400 text-[11px] text-center leading-tight">{stat.label}</span>
    </div>
  );
}

const trustBadges = [
  { icon: <ShieldCheck size={14} />, label: 'Genuine Carbide' },
  { icon: <Truck size={14} />,       label: 'Jaipur Ready Stock' },
  { icon: <Star size={14} />,        label: '8+ Years Trusted' },
];

export default function Hero() {
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsStarted(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#0B192C] blueprint-grid">
      {/* Radial glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Animated SVG grid overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F58220" strokeWidth="0.6"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
        {/* Crosshair accents */}
        <circle cx="15%" cy="25%" r="40" fill="none" stroke="#F58220" strokeWidth="0.4" strokeDasharray="3 5" opacity="0.5"/>
        <circle cx="85%" cy="70%" r="60" fill="none" stroke="#C87D55" strokeWidth="0.4" strokeDasharray="2 6" opacity="0.4"/>
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">

          {/* ── Left: Copy ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/25 rounded-full px-4 py-1.5 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-orange-400 text-xs font-mono font-medium tracking-widest uppercase">
                Jaipur's CNC Tool Specialists
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading font-bold text-4xl sm:text-5xl xl:text-[3.4rem] text-white leading-[1.1] mb-5"
            >
              Precision CNC{' '}
              <span className="shimmer">Cutting Tools</span>
              <br />& Machine Spares
              <span className="text-orange-400"> in Jaipur</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-6 max-w-lg"
            >
              Wood Cutting · Stone Carving · Carbide Endmills · Ballnose Cutters · CNC Machine Spares.
              <span className="text-orange-400 font-semibold"> 200+ size combinations</span> — ready stock.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap gap-2 mb-7"
            >
              {trustBadges.map(b => (
                <span key={b.label}
                  className="flex items-center gap-1.5 text-xs text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <span className="text-orange-400">{b.icon}</span>
                  {b.label}
                </span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              ref={statsRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {STATS.map(s => <StatCard key={s.label} stat={s} started={statsStarted} />)}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#catalog"
                className="flex items-center gap-2 bg-orange-500 hover:bg-[#E06D0B] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/30 group">
                Explore Full Catalog
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent('Hi Mukesh ji, I want to request the price list from Dharsha Tools website.')}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-500/20">
                <MessageCircle size={17} />
                Request Price List
              </a>
            </motion.div>
          </div>

          {/* ── Right: Hero image + floating badges ── */}
          <div className="relative hidden lg:flex items-center justify-center h-[520px]">
            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-3xl"
              style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(245,130,32,0.18) 0%, transparent 70%)' }} />

            {/* Hero product image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-[380px] h-[380px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(245,130,32,0.15)' }}
            >
              <img src={heroImg} alt="CNC Cutting Tools — Dharsha Tools Jaipur"
                className="w-full h-full object-cover" />
              <div className="absolute inset-0 scan-lines pointer-events-none" />
              {/* Bottom gradient overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0B192C] to-transparent" />
            </motion.div>

            {/* Floating badge: Copper Coated */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
              transition={{ opacity: { delay: 0.6, duration: 0.5 }, y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } }}
              className="absolute top-[12%] left-0 bg-[#102A43]/90 backdrop-blur-sm border border-[#C87D55]/30 rounded-xl px-4 py-3 shadow-xl z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#C87D55]" />
                <span className="text-white text-xs font-semibold">Copper Coated</span>
              </div>
              <div className="text-slate-400 text-[10px] mt-0.5 font-mono">2F & 4F Spiral Endmills</div>
            </motion.div>

            {/* Floating badge: DLC */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ opacity: { delay: 0.75, duration: 0.5 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 } }}
              className="absolute top-[30%] right-0 bg-[#102A43]/90 backdrop-blur-sm border border-[#6A5ACD]/30 rounded-xl px-4 py-3 shadow-xl z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg,#4D41D6,#00C6FF)' }} />
                <span className="dlc-shimmer text-xs font-semibold">DLC Coated</span>
              </div>
              <div className="text-slate-400 text-[10px] mt-0.5 font-mono">Iridescent Blue-Violet</div>
            </motion.div>

            {/* Floating badge: TCT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: [0, -7, 0] }}
              transition={{ opacity: { delay: 0.9, duration: 0.5 }, y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.2 } }}
              className="absolute bottom-[18%] left-[5%] bg-[#102A43]/90 backdrop-blur-sm border border-[#4A90D9]/30 rounded-xl px-4 py-3 shadow-xl z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#4A90D9]" />
                <span className="text-white text-xs font-semibold">TCT Endmills</span>
              </div>
              <div className="text-slate-400 text-[10px] mt-0.5 font-mono">Tungsten Carbide Tipped</div>
            </motion.div>

            {/* Rotating crosshair */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] opacity-[0.07] pointer-events-none"
            >
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" stroke="#F58220" strokeWidth="0.5" strokeDasharray="3 5"/>
                <circle cx="50" cy="50" r="35" stroke="#C87D55" strokeWidth="0.4" strokeDasharray="2 7"/>
                <line x1="50" y1="2"  x2="50" y2="98" stroke="#F58220" strokeWidth="0.4"/>
                <line x1="2"  y1="50" x2="98" y2="50" stroke="#F58220" strokeWidth="0.4"/>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-30"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-orange-400" />
        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
      </motion.div>
    </section>
  );
}
