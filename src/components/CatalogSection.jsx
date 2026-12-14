import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { CATALOG, FILTER_CATEGORIES } from '../data/catalogData';
import ProductModal from './ProductModal';

const coatingColors = {
  'Copper Coated': '#C87D55',
  'DLC Coated': '#6A5ACD',
  'TCT': '#4A90D9',
  'Uncoated': '#8899AA',
};

function ToolCard({ tool, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-2xl p-5 flex flex-col gap-3 cursor-pointer group transition-all duration-200 shadow-lg"
      onClick={() => onOpen(tool)}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        {/* Gradient icon */}
        <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${tool.color}22, ${tool.color}44)`, border: `1px solid ${tool.color}44` }}>
          <svg viewBox="0 0 40 40" width="28" height="28" fill="none">
            <rect x="4" y="16" width="20" height="8" rx="2" fill={tool.color} opacity="0.3"/>
            <rect x="24" y="14" width="12" height="12" rx="1" fill={tool.color} opacity="0.5"/>
            <ellipse cx="36" cy="20" rx="3" ry="6" fill={tool.color} opacity="0.8"/>
            <line x1="4" y1="18" x2="24" y2="18" stroke={tool.color} strokeWidth="0.8" opacity="0.4"/>
            <line x1="4" y1="22" x2="24" y2="22" stroke={tool.color} strokeWidth="0.8" opacity="0.4"/>
          </svg>
          <div className="absolute top-1 right-1 text-[9px] font-mono font-bold" style={{ color: tool.color }}>
            #{tool.id.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-bold text-white text-sm leading-tight group-hover:text-orange-400 transition-colors line-clamp-2">
            {tool.name}
          </h3>
          <p className="text-slate-500 text-xs mt-0.5">{tool.subtitle}</p>
        </div>
      </div>

      {/* Coatings */}
      <div className="flex flex-wrap gap-1.5">
        {tool.coating.map(c => (
          <span key={c} className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
            style={{ color: coatingColors[c] || '#fff', borderColor: (coatingColors[c] || '#fff') + '44', background: (coatingColors[c] || '#fff') + '11' }}>
            {c}
          </span>
        ))}
      </div>

      {/* Applications preview */}
      <div className="flex flex-wrap gap-1">
        {tool.applications.slice(0, 3).map(a => (
          <span key={a} className="text-[10px] bg-white/5 text-slate-400 px-2 py-0.5 rounded">{a}</span>
        ))}
        {tool.applications.length > 3 && (
          <span className="text-[10px] text-slate-500">+{tool.applications.length - 3}</span>
        )}
      </div>

      {/* Size count + CTA */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        <span className="font-mono text-xs text-slate-500">
          <span className="text-orange-400 font-semibold">{tool.sizes.length}</span> sizes
        </span>
        <button className="flex items-center gap-1 text-xs text-orange-400 font-semibold group-hover:gap-2 transition-all">
          View Sizes & Specs <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}

export default function CatalogSection() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Complete Product Range</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
            CNC Cutting Tools Catalog
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            19 categories · 200+ size combinations. Search by tool name, material, coating, or exact mm size.
          </p>
        </motion.div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder='Search by name, material (e.g. "MDF"), or size (e.g. "6 × 25")...'
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#102A43]/80 border border-white/10 focus:border-orange-500/50 rounded-xl pl-9 pr-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTER_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                filter === cat.id
                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'border-white/10 text-slate-400 hover:border-orange-500/30 hover:text-orange-400 bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="text-slate-500 text-sm mb-6 font-mono">
          Showing <span className="text-orange-400">{filtered.length}</span> of {CATALOG.length} tools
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
            <Search size={40} className="mx-auto mb-3 opacity-30" />
            <p>No tools found for "<span className="text-orange-400">{search}</span>"</p>
          </div>
        )}
      </div>

      {selectedTool && (
        <ProductModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
      )}
    </section>
  );
}
