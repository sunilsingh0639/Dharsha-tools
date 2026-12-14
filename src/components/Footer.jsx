import { MessageCircle, Phone, Mail } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

export default function Footer() {
  return (
    <footer className="bg-[#060F1C] border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="#F58220" opacity="0.15" stroke="#F58220" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="4" fill="#F58220"/>
                <circle cx="18" cy="18" r="2" fill="#060F1C"/>
              </svg>
              <div>
                <div className="font-heading font-bold text-white text-base">DHARSHA TOOLS</div>
                <div className="text-[10px] text-orange-400 font-mono">All Types of CNC Cutting Tools & Spare Parts</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Jaipur's trusted supplier for precision CNC cutting tools, carbide endmills, ballnose cutters, stone carving tools, and CNC machine spare parts.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-3">Quick Links</div>
            <div className="flex flex-col gap-2">
              {['#home', '#size-guide', '#catalog', '#tool-finder', '#stone-spares', '#contact'].map((href, i) => (
                <a key={href} href={href}
                  className="text-slate-500 hover:text-orange-400 text-sm transition-colors">
                  {['Home', 'Size Guide', 'Cutting Tools', 'Tool Finder', 'Stone & Spares', 'Contact'][i]}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-3">Contact</div>
            <div className="flex flex-col gap-2.5">
              <a href={`tel:${CONTACT.phone1.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-slate-500 hover:text-orange-400 text-sm transition-colors">
                <Phone size={13} /> {CONTACT.phone1}
              </a>
              <a href={`tel:${CONTACT.phone2.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-slate-500 hover:text-orange-400 text-sm transition-colors">
                <Phone size={13} /> {CONTACT.phone2}
              </a>
              <a href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 text-slate-500 hover:text-orange-400 text-sm transition-colors">
                <Mail size={13} /> {CONTACT.email}
              </a>
              <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] text-sm px-3 py-2 rounded-lg transition-all w-fit mt-1">
                <MessageCircle size={13} /> WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Dharsha Tools, Jaipur. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs font-mono">
            {CONTACT.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
