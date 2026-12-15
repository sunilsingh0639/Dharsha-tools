import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { CONTACT } from '../data/catalogData';

export default function Footer() {
  return (
    <footer className="bg-[#060F1C] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="36" height="36" viewBox="0 0 38 38" fill="none">
                <polygon points="19,2 36,10.5 36,27.5 19,36 2,27.5 2,10.5"
                  fill="#F58220" opacity="0.12" stroke="#F58220" strokeWidth="1.5"/>
                <circle cx="19" cy="19" r="5" fill="#F58220"/>
                <circle cx="19" cy="19" r="2.5" fill="#060F1C"/>
                <circle cx="19" cy="19" r="1" fill="#F58220"/>
              </svg>
              <div>
                <div className="font-heading font-bold text-white text-base tracking-widest">DHARSHA TOOLS</div>
                <div className="text-[10px] text-orange-400 font-mono tracking-wider">All Types of CNC Cutting Tools & Spare Parts</div>
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs mb-4">
              Jaipur's trusted supplier for precision CNC cutting tools, carbide endmills, ballnose cutters, stone carving tools, and CNC machine spare parts.
            </p>
            <div className="flex items-center gap-2 text-slate-600 text-xs">
              <MapPin size={12} className="text-orange-500/60 flex-shrink-0" />
              <span>{CONTACT.address}</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-4">Quick Links</div>
            <div className="flex flex-col gap-2.5">
              {[
                ['#home',        'Home'],
                ['#size-guide',  'Size Guide'],
                ['#catalog',     'Cutting Tools (19)'],
                ['#tool-finder', 'Tool Finder'],
                ['#stone-spares','Stone & Spares'],
                ['#contact',     'Contact Us'],
              ].map(([href, label]) => (
                <a key={href} href={href}
                  className="text-slate-600 hover:text-orange-400 text-sm transition-colors">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-slate-500 text-[10px] font-mono uppercase tracking-widest mb-4">Contact</div>
            <div className="flex flex-col gap-3">
              <a href={`tel:${CONTACT.phone1.replace(/\s/g,'')}`}
                className="flex items-center gap-2 text-slate-600 hover:text-orange-400 text-sm transition-colors">
                <Phone size={13} className="text-orange-500/50" /> {CONTACT.phone1}
              </a>
              <a href={`tel:${CONTACT.phone2.replace(/\s/g,'')}`}
                className="flex items-center gap-2 text-slate-600 hover:text-orange-400 text-sm transition-colors">
                <Phone size={13} className="text-orange-500/50" /> {CONTACT.phone2}
              </a>
              <a href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 text-slate-600 hover:text-orange-400 text-sm transition-colors">
                <Mail size={13} className="text-orange-500/50" /> {CONTACT.email}
              </a>
              <a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] text-sm px-3 py-2 rounded-xl transition-all w-fit mt-1">
                <MessageCircle size={13} /> WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-700 text-xs">
            © {new Date().getFullYear()} Dharsha Tools, Jaipur. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs font-mono">
            Precision CNC Cutting Tools & Spare Parts
          </p>
        </div>
      </div>
    </footer>
  );
}
