import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Layers, Lightbulb } from 'lucide-react';
import { TOOL_FINDER } from '../data/catalogData';

const tips = [
  'Use single flute for acrylic — prevents heat buildup and melting.',
  'Compression bits give clean top & bottom finish on plywood.',
  'DLC coating extends tool life 3–5× on aluminium & non-ferrous metals.',
  'Taper ballnose gives finest 3D detail — smaller tip = finer finish.',
  'Always match RPM to diameter: smaller Ø = higher RPM.',
];

export default function ToolFinderMatrix() {
  const [active, setActive] = useState(null);

  return (
    <section id="tool-finder" className="py-20 bg-[#102A43]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Selection Guide</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
            Pick the Right Cutter
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Select your material to find the best tool, cut character, and ideal use case.
          </p>
        </motion.div>

        {/* Material filter buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {TOOL_FINDER.map((item, i) => (
            <motion.button
              key={item.material}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setActive(active === i ? null : i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 text-center ${
                active === i
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-[#0B192C]/60 border-white/10 text-slate-400 hover:border-orange-500/30 hover:text-orange-400'
              }`}
            >
              {item.material}
            </motion.button>
          ))}
        </div>

        {/* Detail card */}
        <AnimatePresence mode="wait">
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0B192C]/80 border border-orange-500/20 rounded-2xl p-6 mb-8 grid sm:grid-cols-3 gap-6"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-mono uppercase tracking-widest mb-1">
                  <Target size={12} /> Best Tool
                </div>
                <div className="text-white font-heading font-bold text-lg">{TOOL_FINDER[active].bestTool}</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-mono uppercase tracking-widest mb-1">
                  <Layers size={12} /> Cut Character
                </div>
                <div className="text-white font-semibold">{TOOL_FINDER[active].cut}</div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-mono uppercase tracking-widest mb-1">
                  <Lightbulb size={12} /> Best Use
                </div>
                <div className="text-slate-300">{TOOL_FINDER[active].use}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pro tips banner */}
        <div className="bg-gradient-to-r from-orange-500/10 to-copper-500/10 border border-orange-500/20 rounded-2xl p-5">
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
            <Lightbulb size={14} /> Pro Machinist Quick Tips
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {tips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                <p className="text-slate-400 text-sm">{tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
