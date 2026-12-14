import { useState } from 'react';
import { motion } from 'framer-motion';

const parts = [
  {
    id: 'D',
    label: '1. Diameter (D)',
    color: '#F58220',
    desc: 'The cutting diameter of the tool. Determines the width of cut and affects feed rate, RPM, and material removal rate.',
    example: 'e.g. Ø6 mm',
  },
  {
    id: 'FL',
    label: '2. Flute Length (FL)',
    color: '#4A90D9',
    desc: 'The length of the cutting flutes. Determines maximum depth of cut per pass. Longer FL = deeper pockets.',
    example: 'e.g. 25 mm',
  },
  {
    id: 'OAL',
    label: '3. Overall Length (OAL)',
    color: '#C87D55',
    desc: 'Total length = Shank + Flute Length. Determines tool reach and collet grip length. OAL = Shank + FL.',
    example: 'e.g. 50 mm',
  },
];

const specialNotations = [
  { label: 'Taper Ballnose', format: 'Tip / Shank × FL × OAL', example: '1.0 / 6 × 25 × 50 mm' },
  { label: 'TCT 3F', format: 'Dia × FL × Shank Ø', example: 'Ø6 × 25 × SH6 mm' },
  { label: 'Jewellery Bit', format: 'Tip × FL × Shank Ø × OAL', example: '0.1 × 20 × 3 × 50 mm' },
];

export default function SizeNotationGuide() {
  const [active, setActive] = useState(null);

  const activePart = parts.find(p => p.id === active);

  return (
    <section id="size-guide" className="py-20 bg-[#0B192C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Technical Reference</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
            CNC Tool Size Notation Guide
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Hover or click each dimension on the diagram to understand what it means and how to order the right size.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* SVG Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#102A43]/60 border border-white/10 rounded-2xl p-6"
          >
            <svg viewBox="0 0 400 220" className="w-full" xmlns="http://www.w3.org/2000/svg">
              {/* Shank */}
              <rect x="20" y="85" width="140" height="50" rx="4"
                fill={active === 'OAL' ? '#C87D5533' : '#1e3a5f'}
                stroke={active === 'OAL' ? '#C87D55' : '#4A6080'}
                strokeWidth="1.5"
                className="cursor-pointer transition-all"
                onClick={() => setActive(active === 'OAL' ? null : 'OAL')}
              />
              <text x="90" y="115" textAnchor="middle" fill="#8899AA" fontSize="11" fontFamily="JetBrains Mono, monospace">SHANK</text>

              {/* Flute body */}
              <rect x="160" y="85" width="160" height="50" rx="2"
                fill={active === 'FL' ? '#4A90D933' : '#1a3050'}
                stroke={active === 'FL' ? '#4A90D9' : '#4A6080'}
                strokeWidth="1.5"
                className="cursor-pointer transition-all"
                onClick={() => setActive(active === 'FL' ? null : 'FL')}
              />
              {/* Flute lines */}
              {[0,1,2,3].map(i => (
                <line key={i} x1={175 + i * 35} y1="85" x2={175 + i * 35} y2="135"
                  stroke={active === 'FL' ? '#4A90D9' : '#2a4a6a'} strokeWidth="1" strokeDasharray="3 3"/>
              ))}

              {/* Tip (ballnose) */}
              <ellipse cx="320" cy="110" rx="8" ry="25"
                fill={active === 'D' ? '#F5822033' : '#1a3050'}
                stroke={active === 'D' ? '#F58220' : '#4A6080'}
                strokeWidth="1.5"
                className="cursor-pointer transition-all"
                onClick={() => setActive(active === 'D' ? null : 'D')}
              />

              {/* Diameter arrow */}
              <g
                className="cursor-pointer"
                onClick={() => setActive(active === 'D' ? null : 'D')}
              >
                <line x1="340" y1="85" x2="340" y2="135"
                  stroke={active === 'D' ? '#F58220' : '#F5822066'} strokeWidth="1.5"/>
                <line x1="335" y1="85" x2="345" y2="85"
                  stroke={active === 'D' ? '#F58220' : '#F5822066'} strokeWidth="1.5"/>
                <line x1="335" y1="135" x2="345" y2="135"
                  stroke={active === 'D' ? '#F58220' : '#F5822066'} strokeWidth="1.5"/>
                <text x="360" y="114" fill={active === 'D' ? '#F58220' : '#F5822099'}
                  fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">D</text>
              </g>

              {/* FL arrow */}
              <g
                className="cursor-pointer"
                onClick={() => setActive(active === 'FL' ? null : 'FL')}
              >
                <line x1="160" y1="150" x2="320" y2="150"
                  stroke={active === 'FL' ? '#4A90D9' : '#4A90D966'} strokeWidth="1.5"/>
                <line x1="160" y1="145" x2="160" y2="155"
                  stroke={active === 'FL' ? '#4A90D9' : '#4A90D966'} strokeWidth="1.5"/>
                <line x1="320" y1="145" x2="320" y2="155"
                  stroke={active === 'FL' ? '#4A90D9' : '#4A90D966'} strokeWidth="1.5"/>
                <text x="225" y="168" textAnchor="middle" fill={active === 'FL' ? '#4A90D9' : '#4A90D999'}
                  fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">FL</text>
              </g>

              {/* OAL arrow */}
              <g
                className="cursor-pointer"
                onClick={() => setActive(active === 'OAL' ? null : 'OAL')}
              >
                <line x1="20" y1="185" x2="320" y2="185"
                  stroke={active === 'OAL' ? '#C87D55' : '#C87D5566'} strokeWidth="1.5"/>
                <line x1="20" y1="180" x2="20" y2="190"
                  stroke={active === 'OAL' ? '#C87D55' : '#C87D5566'} strokeWidth="1.5"/>
                <line x1="320" y1="180" x2="320" y2="190"
                  stroke={active === 'OAL' ? '#C87D55' : '#C87D5566'} strokeWidth="1.5"/>
                <text x="170" y="203" textAnchor="middle" fill={active === 'OAL' ? '#C87D55' : '#C87D5599'}
                  fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">OAL</text>
              </g>

              {/* Example label */}
              <text x="200" y="25" textAnchor="middle" fill="#F58220" fontSize="13"
                fontFamily="JetBrains Mono, monospace" fontWeight="600">
                Ø6 × 25 × 50 mm
              </text>
              <text x="200" y="42" textAnchor="middle" fill="#8899AA" fontSize="10"
                fontFamily="Inter, sans-serif">
                Diameter × Flute Length × Overall Length
              </text>
              <text x="200" y="58" textAnchor="middle" fill="#4A6080" fontSize="9"
                fontFamily="Inter, sans-serif">
                Click any dimension to learn more
              </text>
            </svg>
          </motion.div>

          {/* Info panel */}
          <div className="flex flex-col gap-4">
            {/* Part selector buttons */}
            <div className="flex flex-col gap-3">
              {parts.map(p => (
                <motion.button
                  key={p.id}
                  onClick={() => setActive(active === p.id ? null : p.id)}
                  whileHover={{ x: 4 }}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                    active === p.id
                      ? 'border-opacity-100 bg-opacity-10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                  style={active === p.id ? {
                    borderColor: p.color,
                    background: p.color + '15',
                  } : {}}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    <span className="font-semibold text-white text-sm">{p.label}</span>
                    <span className="font-mono text-xs ml-auto" style={{ color: p.color }}>{p.example}</span>
                  </div>
                  {active === p.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-slate-400 text-sm mt-2 pl-6"
                    >
                      {p.desc}
                    </motion.p>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Special notations */}
            <div className="bg-[#102A43]/60 border border-white/10 rounded-xl p-4">
              <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Special Notations</div>
              <div className="flex flex-col gap-2">
                {specialNotations.map(n => (
                  <div key={n.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-slate-300 text-xs font-semibold w-32 flex-shrink-0">{n.label}</span>
                    <span className="font-mono text-xs text-orange-400">{n.format}</span>
                    <span className="font-mono text-xs text-slate-500 ml-auto">{n.example}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
