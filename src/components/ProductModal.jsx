import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Tag, Wrench } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

const coatingColors = {
  'Copper Coated': '#C87D55',
  'DLC Coated': '#6A5ACD',
  'TCT': '#4A90D9',
  'Uncoated': '#8899AA',
};

function getUniqueDiameters(sizes) {
  const diams = new Set();
  sizes.forEach(s => {
    const m = s.match(/Ø(\d+)/);
    if (m) diams.add(m[1]);
  });
  return ['All', ...Array.from(diams).sort((a, b) => +a - +b).map(d => `Ø${d}`)];
}

export default function ProductModal({ tool, onClose }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [diamFilter, setDiamFilter] = useState('All');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  if (!tool) return null;

  const diameters = getUniqueDiameters(tool.sizes);
  const filteredSizes = diamFilter === 'All'
    ? tool.sizes
    : tool.sizes.filter(s => s.includes(diamFilter));

  const waMsg = selectedSize
    ? `Hi Mukesh ji, I want to inquire about ${tool.name} - Size ${selectedSize} from Dharsha Tools website.`
    : `Hi Mukesh ji, I want to inquire about ${tool.name} from Dharsha Tools website.`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-[#0D2137] border border-white/10 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-5 border-b border-white/10 flex-shrink-0">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: tool.color + '22', border: `1px solid ${tool.color}44` }}>
                <div className="w-4 h-4 rounded-full" style={{ background: tool.color }} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-lg leading-tight">{tool.name}</h3>
                <p className="text-slate-400 text-sm">{tool.subtitle}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 transition-colors flex-shrink-0">
              <X size={20} />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto flex-1 p-5 space-y-5">
            {/* Coatings */}
            <div className="flex flex-wrap gap-2">
              {tool.coating.map(c => (
                <span key={c} className="text-xs font-mono px-2.5 py-1 rounded-full border"
                  style={{ color: coatingColors[c] || '#fff', borderColor: (coatingColors[c] || '#fff') + '44', background: (coatingColors[c] || '#fff') + '11' }}>
                  {c}
                </span>
              ))}
            </div>

            {/* Applications */}
            <div>
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
                <Wrench size={12} /> Key Applications
              </div>
              <div className="flex flex-wrap gap-2">
                {tool.applications.map(a => (
                  <span key={a} className="text-xs bg-white/5 border border-white/10 text-slate-300 px-2.5 py-1 rounded-lg">{a}</span>
                ))}
              </div>
            </div>

            {/* Diameter filter */}
            {diameters.length > 2 && (
              <div>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
                  <Tag size={12} /> Filter by Diameter
                </div>
                <div className="flex flex-wrap gap-2">
                  {diameters.map(d => (
                    <button key={d} onClick={() => setDiamFilter(d)}
                      className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        diamFilter === d
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : 'border-white/10 text-slate-400 hover:border-orange-500/40 hover:text-orange-400'
                      }`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size pills */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-slate-400 text-xs font-mono uppercase tracking-widest">
                  Available Sizes ({filteredSizes.length})
                </div>
                {selectedSize && (
                  <button onClick={() => setSelectedSize(null)} className="text-xs text-slate-500 hover:text-slate-300">
                    Clear selection
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {filteredSizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(selectedSize === s ? null : s)}
                    className={`size-pill ${selectedSize === s ? 'active' : ''}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="p-5 border-t border-white/10 flex-shrink-0">
            {selectedSize && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-slate-400 font-mono mb-3 bg-white/5 rounded-lg px-3 py-2"
              >
                Selected: <span className="text-orange-400">{tool.name} — {selectedSize}</span>
              </motion.div>
            )}
            <a
              href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(waMsg)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 rounded-xl transition-all duration-200"
            >
              <MessageCircle size={18} />
              {selectedSize ? `Get Quote for ${selectedSize}` : 'Get Quote on WhatsApp'}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
