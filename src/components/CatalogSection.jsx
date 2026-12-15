import { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { CATALOG, FILTER_CATEGORIES } from '../data/catalogData';
import { TOOL_IMAGES } from '../data/productImages';
import ProductModal from './ProductModal';
import ProductImage from './ProductImage';

const coatingColors = {
  'Copper Coated': '#C87D55',
  'DLC Coated':    '#6A5ACD',
  'TCT':           '#4A90D9',
  'Uncoated':      '#8899AA',
};

/* ── 3D tilt card ── */
function TiltCard({ children, className, onClick }) {
  const ref = useRef(null);

  const handleMove = e => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(4px)`;
    el.style.boxShadow = `${-x * 12}px ${y * 12}px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(245,130,32,0.15)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    el.style.boxShadow = '';
  };

  return (
    <div ref={ref} className={`tilt-card ${className}`}
      onMouseMove={handleMove} onMouseLeave={handleLeave} onClick={onClick}>
      {children}
    </div>
  );
}

function ToolCard({ tool, index, onOpen }) {
  const isDLC = tool.coating.includes('DLC Coated');
  const imgSrc = TOOL_IMAGES[tool.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.38, delay: (index % 8) * 0.05 }}
    >
      <TiltCard
        className="bg-[#102A43]/80 border border-white/10 hover:border-orange-500/30 rounded-2xl overflow-hidden flex flex-col gap-0 cursor-pointer group h-full"
        onClick={() => onOpen(tool)}
      >
        {/* Product image — white bg so carbide tool photos display correctly */}
        <div className="relative border-b border-slate-200/10">
          <ProductImage
            src={imgSrc}
            alt={`${tool.name} — CNC cutting tool by Dharsha Tools Jaipur`}
            tool={tool}
            className="rounded-t-2xl"
            aspectRatio="4/3"
            bgLight={true}
          />
          {/* ID badge */}
          <div className="absolute top-2 left-2 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded"
            style={{ background: tool.color + 'cc', color: '#fff' }}>
            #{String(tool.id).padStart(2,'0')}
          </div>
          {/* DLC shimmer bar */}
          {isDLC && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ background: 'linear-gradient(90deg,#4D41D6,#00C6FF,#C87D55)' }} />
          )}
        </div>

        {/* Card body */}
        <div className="p-4 flex flex-col gap-2.5 flex-1">
          {/* Name + subtitle */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm leading-snug group-hover:text-orange-400 transition-colors line-clamp-2">
              {tool.name}
            </h3>
            <p className="text-slate-500 text-[11px] mt-0.5 leading-tight">{tool.subtitle}</p>
          </div>

          {/* Coatings */}
          <div className="flex flex-wrap gap-1.5">
            {tool.coating.map(c => (
              <span key={c} className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
                style={{
                  color: coatingColors[c] || '#fff',
                  borderColor: (coatingColors[c] || '#fff') + '44',
                  background: (coatingColors[c] || '#fff') + '11',
                }}>
                {c}
              </span>
            ))}
          </div>

          {/* Applications */}
          <div className="flex flex-wrap gap-1">
            {tool.applications.slice(0, 3).map(a => (
              <span key={a} className="text-[10px] bg-white/5 text-slate-400 px-2 py-0.5 rounded-md">{a}</span>
            ))}
            {tool.applications.length > 3 && (
              <span className="text-[10px] text-slate-600">+{tool.applications.length - 3}</span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto pt-2.5 border-t border-white/[0.06]">
            <span className="font-mono text-xs text-slate-500">
              <span className="text-orange-400 font-bold">{tool.sizes.length}</span> sizes
            </span>
            <span className="flex items-center gap-1 text-xs text-orange-400 font-semibold group-hover:gap-2 transition-all">
              View Specs <ChevronRight size={13} />
            </span>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function CatalogSection() {
  const [search, setSearch]           = useState('');
  const [filter, setFilter]           = useState('all');
  const [selectedTool, setSelectedTool] = useState(null);

  const filtered = useMemo(() => {
    let list = CATALOG;
    if (filter !== 'all') list = list.filter(t => t.category === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.applications.some(a => a.toLowerCase().includes(q)) ||
        t.sizes.some(s => s.toLowerCase().includes(q)) ||
        t.coating.some(c => c.toLowerCase().includes(q))
      );
    }
    return list;
  }, [search, filter]);

  return (
    <section id="catalog" className="py-20 bg-[#0B192C] blueprint-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Complete Product Range</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
            CNC Cutting Tools Catalog
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            19 categories · 200+ size combinations. Search by tool name, material, coating, or exact mm size.
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-5 max-w-2xl mx-auto">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <SlidersHorizontal size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600" />
          <input
            type="text"
            placeholder='Search by name, material ("MDF", "Acrylic"), coating, or size ("6 × 25")…'
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#102A43]/80 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-slate-600 transition-all"
          />
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTER_CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                filter === cat.id
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'border-white/10 text-slate-400 hover:border-orange-500/30 hover:text-orange-400 bg-white/[0.04]'
              }`}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Count */}
        <div className="text-slate-600 text-xs mb-5 font-mono text-center">
          Showing <span className="text-orange-400 font-bold">{filtered.length}</span> of {CATALOG.length} tools
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={i} onOpen={setSelectedTool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500">
            <Search size={36} className="mx-auto mb-3 opacity-25" />
            <p className="text-sm">No tools found for "<span className="text-orange-400">{search}</span>"</p>
          </div>
        )}
      </div>

      {selectedTool && (
        <ProductModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </section>
  );
}
