import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { STONE_TOOLS, SPARE_PARTS, COLLETS, CONTACT } from '../data/catalogData';
import { STONE_IMAGES, SPARE_IMAGES } from '../data/productImages';
import ProductImage from './ProductImage';

function SectionLabel({ tag, title, light }) {
  return (
    <div className="mb-8">
      <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-2">{tag}</div>
      <h3 className={`font-heading font-bold text-2xl sm:text-3xl ${light ? 'text-[#0B192C]' : 'text-white'}`}>{title}</h3>
    </div>
  );
}

export default function StoneAndSpares() {
  return (
    <section id="stone-spares" className="py-0">

      {/* ── Stone Cutting Tools ── dark */}
      <div className="bg-[#0B192C] blueprint-grid py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}>
            <SectionLabel tag="Stone Cutting" title="Stone & Granite Carving Tools" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STONE_TOOLS.map((t, i) => (
              <motion.div key={t.name}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
                transition={{ duration:0.38, delay: i*0.08 }}
                whileHover={{ y:-5, scale:1.02 }}
                className="bg-[#102A43]/70 border border-white/10 hover:border-orange-500/25 rounded-2xl overflow-hidden transition-all group"
              >
                {/* Stone tool image */}
                <ProductImage
                  src={STONE_IMAGES[t.name]}
                  alt={`${t.name} — stone carving tool by Dharsha Tools`}
                  className="rounded-t-2xl"
                  aspectRatio="4/3"
                  bgLight={true}
                />
                <div className="p-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg mb-2"
                    style={{ background: t.color+'18', border:`1px solid ${t.color}33` }}>
                    {t.icon}
                  </div>
                  <div className="font-heading font-bold text-white text-sm mb-1 group-hover:text-orange-400 transition-colors">{t.name}</div>
                  <div className="text-slate-500 text-xs leading-relaxed">{t.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.a
            initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
            href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent('Hi Mukesh ji, I want to inquire about Stone Cutting Tools from Dharsha Tools.')}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all"
          >
            <MessageCircle size={15} /> Inquire About Stone Tools
          </motion.a>
        </div>
      </div>

      {/* ── CNC Spare Parts ── light */}
      <div className="bg-[#F8FAFC] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}>
            <SectionLabel tag="Machine Parts" title="CNC Machine Spare Parts" light />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {SPARE_PARTS.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
                transition={{ duration:0.38, delay: i*0.08 }}
                whileHover={{ y:-4, boxShadow:'0 16px 40px rgba(245,130,32,0.12)' }}
                className="bg-white border border-slate-200 hover:border-orange-300 rounded-2xl overflow-hidden transition-all shadow-sm group"
              >
                {/* Spare part image */}
                <div className="bg-slate-50">
                  <ProductImage
                    src={SPARE_IMAGES[p.name]}
                    alt={`${p.name} — CNC spare part by Dharsha Tools`}
                    className="rounded-t-2xl"
                    aspectRatio="16/9"
                    bgLight={true}
                  />
                </div>
                <div className="p-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg mb-2"
                    style={{ background: p.color+'15', border:`1px solid ${p.color}33` }}>
                    {p.icon}
                  </div>
                  <div className="font-heading font-bold text-[#0B192C] text-sm mb-1 group-hover:text-orange-600 transition-colors">{p.name}</div>
                  <div className="text-slate-500 text-xs leading-relaxed">{p.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.a
            initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
            href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent('Hi Mukesh ji, I want to inquire about CNC Spare Parts from Dharsha Tools.')}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-[#E06D0B] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-orange-500/25"
          >
            <MessageCircle size={15} /> Inquire About Spare Parts
          </motion.a>
        </div>
      </div>

      {/* ── Collets & Accessories ── dark */}
      <div className="bg-[#102A43] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}>
            <SectionLabel tag="Toolholding" title="Collets, Chuck Nuts & Accessories" />
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {COLLETS.map((c, i) => (
              <motion.div key={c.name}
                initial={{ opacity:0, scale:0.94 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
                transition={{ duration:0.35, delay: i*0.06 }}
                whileHover={{ scale:1.04, borderColor:'rgba(245,130,32,0.4)' }}
                className="bg-[#0B192C]/60 border border-white/10 rounded-xl p-4 transition-all cursor-default"
              >
                <div className="font-mono text-orange-400 text-xs font-bold mb-1.5 tracking-wider">{c.tag}</div>
                <div className="font-heading font-semibold text-white text-sm mb-1">{c.name}</div>
                <div className="text-slate-500 text-xs">{c.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
