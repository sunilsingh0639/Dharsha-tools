import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send, User } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent]  = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    const msg = `Hi Mukesh ji, I'm ${form.name} (${form.phone}). ${form.message}`;
    window.open(`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-[#0B192C] blueprint-grid">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}
          className="text-center mb-12"
        >
          <div className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3">Get In Touch</div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">Contact Dharsha Tools</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Reach out for pricing, bulk orders, or technical guidance. Ready stock in Jaipur — same-day dispatch available.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* ── Left: Contact cards ── */}
          <motion.div
            initial={{ opacity:0, x:-28 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}
            className="flex flex-col gap-4"
          >
            {/* Contact person */}
            <div className="bg-gradient-to-r from-orange-500/12 via-orange-500/6 to-transparent border border-orange-500/20 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
                <User size={24} className="text-orange-400" />
              </div>
              <div>
                <div className="text-slate-400 text-[10px] font-mono uppercase tracking-widest mb-0.5">Contact Person</div>
                <div className="text-white font-heading font-bold text-xl">{CONTACT.person}</div>
                <div className="text-slate-400 text-sm">Dharsha Tools, Jaipur</div>
              </div>
            </div>

            {/* Phone buttons */}
            <div className="bg-[#102A43]/70 border border-white/10 rounded-2xl p-5">
              <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-4">Call / WhatsApp</div>
              <div className="flex flex-col gap-3">
                {[CONTACT.phone1, CONTACT.phone2].map(ph => (
                  <div key={ph} className="flex items-center gap-2">
                    <a href={`tel:${ph.replace(/\s/g,'')}`}
                      className="flex items-center gap-2 bg-orange-500 hover:bg-[#E06D0B] text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm flex-1 justify-center shadow-lg shadow-orange-500/20">
                      <Phone size={14} /> {ph}
                    </a>
                    <a href={`https://wa.me/${ph.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-4 py-2.5 rounded-xl transition-all text-sm">
                      <MessageCircle size={14} /> WA
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Email */}
            <a href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-2xl p-4 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                <Mail size={17} className="text-orange-400" />
              </div>
              <div>
                <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">Email</div>
                <div className="text-white font-semibold text-sm group-hover:text-orange-400 transition-colors">{CONTACT.email}</div>
              </div>
            </a>

            {/* Address / Map */}
            <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-3 bg-[#102A43]/70 border border-white/10 hover:border-orange-500/30 rounded-2xl p-4 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={17} className="text-orange-400" />
              </div>
              <div>
                <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-1">Address</div>
                <div className="text-white font-semibold text-sm leading-relaxed group-hover:text-orange-400 transition-colors">
                  {CONTACT.address}
                </div>
                <div className="text-orange-400 text-xs mt-1.5 font-mono flex items-center gap-1">
                  → Open in Google Maps
                </div>
              </div>
            </a>
          </motion.div>

          {/* ── Right: Inquiry form ── */}
          <motion.div
            initial={{ opacity:0, x:28 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.55 }}
            className="bg-[#102A43]/70 border border-white/10 rounded-2xl p-6"
          >
            <div className="text-white font-heading font-bold text-xl mb-1">Quick Inquiry</div>
            <p className="text-slate-400 text-sm mb-6">Your message goes directly to WhatsApp — instant response.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-slate-500 text-[10px] font-mono uppercase tracking-widest block mb-1.5">Your Name *</label>
                <input type="text" required placeholder="Enter your name"
                  value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 transition-all" />
              </div>
              <div>
                <label className="text-slate-500 text-[10px] font-mono uppercase tracking-widest block mb-1.5">Phone / WhatsApp *</label>
                <input type="tel" required placeholder="+91 XXXXX XXXXX"
                  value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 transition-all" />
              </div>
              <div>
                <label className="text-slate-500 text-[10px] font-mono uppercase tracking-widest block mb-1.5">Requirement *</label>
                <textarea required rows={4}
                  placeholder="e.g. I need 2F Spiral Copper Coated Endmill Ø6 × 25 × 50 — qty 10 pcs"
                  value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className="w-full bg-[#0B192C]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 transition-all resize-none" />
              </div>
              <button type="submit"
                className={`flex items-center justify-center gap-2 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg ${
                  sent ? 'bg-green-600 shadow-green-500/20' : 'bg-[#25D366] hover:bg-[#1ebe5d] shadow-green-500/20'
                }`}>
                <Send size={15} />
                {sent ? 'Message Sent! ✓' : 'Send via WhatsApp'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
