import { motion } from 'framer-motion';
import { WHY_US } from '../data/catalogData';

export default function TrustStrip() {
  return (
    <div className="trust-strip py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-orange-500/20 transition-all"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="font-heading font-bold text-white text-sm">{item.title}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
