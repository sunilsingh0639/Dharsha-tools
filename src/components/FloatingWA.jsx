import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { CONTACT } from '../data/catalogData';

export default function FloatingWA() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="bg-[#0D2137] border border-white/15 rounded-2xl p-4 w-64 shadow-2xl"
          >
            <div className="text-white font-heading font-bold text-sm mb-0.5">Chat with Mukesh ji</div>
            <div className="text-slate-400 text-xs mb-3">Dharsha Tools · Jaipur</div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Request Price List',   msg: 'Hi Mukesh ji, I want to request the price list from Dharsha Tools.' },
                { label: 'Ask About a Tool',     msg: 'Hi Mukesh ji, I want to inquire about a CNC cutting tool.' },
                { label: 'Bulk Order Inquiry',   msg: 'Hi Mukesh ji, I want to place a bulk order from Dharsha Tools.' },
              ].map(q => (
                <a key={q.label}
                  href={`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(q.msg)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="text-xs bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 text-[#25D366] px-3 py-2 rounded-xl transition-all"
                >
                  {q.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl wa-float"
        style={{ boxShadow: '0 8px 32px rgba(37,211,102,0.4)' }}
        aria-label="WhatsApp Chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
}
