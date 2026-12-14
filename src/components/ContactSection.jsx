import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = e => {
    e.preventDefault();
    const msg = `Hi Mukesh ji, I'm ${form.name} (${form.phone}). ${form.message}`;
    window.open(`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-[#0B192C] blueprint-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Get In Touch</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">Contact Dharsha Tools</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Reach out for pricing, bulk orders, or technical guidance. We're based in Jaipur with ready stock.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {/* Call buttons */}
            <div className="bg-[#102A43]/70 border border-white/10 rounded-2xl p-5">
              <div className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-4">Call / WhatsApp</div>
              <div className="flex flex-col gap-3">
                {[CONTACT.phone1, CONTACT.phone2].map(ph => (
                  <div key={ph} className="flex items-center gap-3">
                    <a href={`tel:${ph.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm flex-1 justify-center">
                      <Phone size={15} /> {ph}
                    </a>
                    <a href={`https://wa.me/${ph.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm">
                      <MessageCircle size={15} /> WA
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Email */}
            <a href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-2xl p-5 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-orange-400" />
              </div>
              <div>
                <div className="text-slate-400 text-xs font-mono uppercase tracking-widest">Email</div>
                <div className="text-white font-semibold group-hover:text-orange-400 transition-colors">{CONTACT.email}</div>
              </div>
            </a>

            {/* Address + Map */}
            <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-3 bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-2xl p-5 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={18} className="text-orange-400" />
              </div>
              <div>
                <div className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-1">Address</div>
                <div className="text-white font-semibold text-sm leading-relaxed group-hover:text-orange-400 transition-colors">
                  {CONTACT.address}
                </div>
                <div className="text-orange-400 text-xs mt-1 font-mono">→ Open in Google Maps</div>
              </div>
            </a>

            {/* Contact person */}
            <div className="bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 rounded-2xl p-5">
              <div className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-1">Contact Person</div>
              <div className="text-white font-heading font-bold text-xl">{CONTACT.person}</div>
              <div className="text-slate-400 text-sm">Dharsha Tools, Jaipur</div>
            </div>
          </motion.div>

          {/* Right: Inquiry form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#102A43]/70 border border-white/10 rounded-2xl p-6"
          >
            <div className="text-white font-heading font-bold text-xl mb-1">Quick Inquiry</div>
            <p className="text-slate-400 text-sm mb-6">Fill in your details and we'll send your message directly via WhatsApp.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-slate-400 text-xs font-mono uppercase tracking-widest block mb-1.5">Your Name</label>
                <input
                  type="text" required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono uppercase tracking-widest block mb-1.5">Phone / WhatsApp</label>
                <input
                  type="tel" required
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-mono uppercase tracking-widest block mb-1.5">Message / Requirement</label>
                <textarea
                  required rows={4}
                  placeholder="e.g. I need 2F Spiral Copper Coated Endmill Ø6 × 25 × 50 — qty 10 pcs"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 focus:border-orange-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors resize-none"
                />
              </div>
              <button type="submit"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg">
                <Send size={16} /> Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
