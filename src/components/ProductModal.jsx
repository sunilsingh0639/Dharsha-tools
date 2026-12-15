import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Tag, Wrench, Copy, Check } from 'lucide-react';
import { CONTACT } from '../data/catalogData';
import { TOOL_IMAGES } from '../data/productImages';
import ToolIllustration from './ToolIllustration';
import ProductImage from './ProductImage';

const coatingColors = {
  'Copper Coated': '#C87D55',
  'DLC Coated':    '#6A5ACD',
  'TCT':           '#4A90D9',
  'Uncoated':      '#8899AA',
};

function getUniqueDiameters(sizes) {
  const diams = new Set();
  sizes.forEach(s => { const m = s.match(/Ø(\d+)/); if (m) diams.add(m[1]); });
  return ['All', ...Array.from(diams).sort((a,b) => +a - +b).map(d => `Ø${d}`)];
}

export default function ProductModal({ tool, onClose }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [diamFilter,   setDiamFilter]   = useState('All');
  const [copied,       setCopied]       = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  if (!tool) return null;

  const isDLC = tool.coating.includes('DLC Coated');
  const imgSrc = TOOL_IMAGES[tool.id];
  const diameters = getUniqueDiameters(tool.sizes);
  const filteredSizes = diamFilter === 'All'
    ? tool.sizes
    : tool.sizes.filter(s => s.includes(diamFilter));

  const waMsg = selectedSize
    ? `Hi Mukesh ji, I want to inquire about ${tool.name} - Size ${selectedSize} from Dharsha Tools website.`
    : `Hi Mukesh ji, I want to inquire about ${tool.name} from Dharsha Tools website.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedSize || tool.name);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)' }}
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0, scale: 0.97 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="bg-[#0D2137] border border-white/10 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-2xl max-h-[92vh] overflow-hidden flex flex-col"
          style={{ boxShadow: '0 40px 100px rgba(0,0,0,0.6)' }}
        >
          {/* ── Header: image + meta ── */}
          <div className="relative flex-shrink-0 overflow-hidden">
            {/* DLC shimmer bar */}
            {isDLC && (
              <div className="absolute top-0 left-0 right-0 h-0.5 z-10"
                style={{ background: 'linear-gradient(90deg,#4D41D6,#00C6FF,#C87D55)' }} />
            )}

            {/* Product image strip */}
            <div className="relative"
              style={{
                background: isDLC
                  ? 'linear-gradient(135deg,rgba(77,65,214,0.18),rgba(0,198,255,0.10),rgba(11,25,44,0.95))'
                  : `linear-gradient(135deg,${tool.color}12,rgba(11,25,44,0.98))`,
              }}
            >
              <ProductImage
                src={imgSrc}
                alt={`${tool.name} — CNC cutting tool by Dharsha Tools Jaipur`}
                tool={tool}
                aspectRatio="16/7"
                bgLight={true}
              />
              {/* Gradient overlay so text below is readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137] via-[#0D2137]/30 to-transparent pointer-events-none" />
            </div>

            {/* Meta row overlaid at bottom of image */}
            <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
              <div className="flex items-end gap-3">
                {/* Small SVG icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mb-0.5"
                  style={{
                    background: isDLC ? 'rgba(77,65,214,0.35)' : `${tool.color}30`,
                    border: isDLC ? '1px solid rgba(77,65,214,0.5)' : `1px solid ${tool.color}55`,
                    backdropFilter: 'blur(8px)',
                  }}>
                  <ToolIllustration category={tool.category} color={tool.color} coating={tool.coating} size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-[9px] text-slate-400">#{String(tool.id).padStart(2,'0')}</span>
                    {tool.coating.map(c => (
                      <span key={c} className="text-[9px] font-mono px-1.5 py-0.5 rounded-full border"
                        style={{ color: coatingColors[c]||'#fff', borderColor:(coatingColors[c]||'#fff')+'55', background:(coatingColors[c]||'#fff')+'18', backdropFilter:'blur(4px)' }}>
                        {c}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-heading font-bold text-white text-base leading-tight drop-shadow-lg">{tool.name}</h3>
                  <p className="text-slate-300 text-xs mt-0.5 drop-shadow">{tool.subtitle}</p>
                </div>
              </div>
              <button onClick={onClose}
                className="text-slate-300 hover:text-white p-1.5 rounded-lg hover:bg-white/15 transition-all flex-shrink-0 mb-0.5"
                style={{ backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.3)' }}>
                <X size={17} />
              </button>
            </div>
          </div>

          {/* ── Body ── */}
          <div className="overflow-y-auto flex-1 p-5 space-y-5">

            {/* Applications */}
            <div>
              <div className="flex items-center gap-2 text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-2.5">
                <Wrench size={11} /> Key Applications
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
                <div className="flex items-center gap-2 text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-2.5">
                  <Tag size={11} /> Filter by Diameter
                </div>
                <div className="flex flex-wrap gap-2">
                  {diameters.map(d => (
                    <button key={d} onClick={() => { setDiamFilter(d); setSelectedSize(null); }}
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
              <div className="flex items-center justify-between mb-2.5">
                <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                  Available Sizes ({filteredSizes.length})
                </div>
                {selectedSize && (
                  <button onClick={() => setSelectedSize(null)}
                    className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors">
                    Clear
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

          {/* ── Footer ── */}
          <div className="p-5 border-t border-white/10 flex-shrink-0 space-y-3">
            {selectedSize && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-2.5"
              >
                <span className="text-xs font-mono text-orange-400">
                  {tool.name} — <span className="font-bold">{selectedSize}</span>
                </span>
                <button onClick={handleCopy}
                  className="text-slate-500 hover:text-orange-400 transition-colors p-1">
                  {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
              </motion.div>
            )}

            <a href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(waMsg)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-500/20">
              <MessageCircle size={17} />
              {selectedSize ? `Get Quote for ${selectedSize}` : 'Get Quote on WhatsApp'}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
