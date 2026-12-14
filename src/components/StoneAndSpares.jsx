import { motion } from 'framer-motion';
import { STONE_TOOLS, SPARE_PARTS, COLLETS } from '../data/catalogData';

function SectionTitle({ tag, title, light }) {
  return (
    <div className="mb-8">
      <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-2">{tag}</div>
      <h3 className={`font-heading font-bold text-2xl sm:text-3xl ${light ? 'text-[#0B192C]' : 'text-white'}`}>{title}</h3>
    </div>
  );
}

export default function StoneAndSpares() {
  return (
    <section id="stone-spares" className="py-20">
      {/* Stone Cutting Tools — dark */}
      <div className="bg-[#0B192C] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle tag="Stone Cutting" title="Stone & Granite Carving Tools" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STONE_TOOLS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-xl p-5 transition-all"
              >
                <div className="text-3xl mb-3">{t.icon}</div>
                <div className="font-heading font-bold text-white text-sm mb-1">{t.name}</div>
                <div className="text-slate-400 text-xs">{t.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CNC Spare Parts — light */}
      <div className="bg-[#F8FAFC] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle tag="Machine Parts" title="CNC Machine Spare Parts" light />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPARE_PARTS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(245,130,32,0.12)' }}
                className="bg-white border border-slate-200 hover:border-orange-300 rounded-xl p-5 transition-all shadow-sm"
              >
                <div className="text-3xl mb-3">{p.icon}</div>
                <div className="font-heading font-bold text-[#0B192C] text-sm mb-1">{p.name}</div>
                <div className="text-slate-500 text-xs">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Collets & Accessories — dark */}
      <div className="bg-[#102A43] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle tag="Toolholding" title="Collets, Chuck Nuts & Accessories" />
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {COLLETS.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ scale: 1.03 }}
                className="bg-[#0B192C]/60 border border-white/10 hover:border-orange-500/30 rounded-xl p-4 transition-all"
              >
                <div className="font-mono text-orange-400 text-xs font-bold mb-1">{c.tag}</div>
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
