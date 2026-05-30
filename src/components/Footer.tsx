import { MapPin, Phone, Mail, Clock, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white border-t border-editorial-text/25 pt-16 pb-8 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold tracking-[0.25em] text-white">
              WOOD WORLD
            </span>
            <p className="text-[10px] text-white/60 leading-relaxed max-w-xs font-light">
              Crafting solid hardwood legacies for premium homes globally. Every structural core is desiccated below 8.2% moisture index measurements to survive generational weather shifts.
            </p>
            <div className="flex items-center gap-1.5 text-editorial-accent text-[10px] uppercase tracking-widest font-bold">
              <Shield className="w-4 h-4 text-editorial-accent" /> High-End Timber Gild
            </div>
          </div>

          {/* Contact Col */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-serif font-bold text-editorial-accent">
               Autobahn Showcase Floor
            </h4>
            <div className="space-y-2.5 text-white/75 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-editorial-accent shrink-0 mt-0.5" />
                <span>Shop #1, Hica Tower, Main Autobahn Road, Hyderabad, Sindh, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-editorial-accent shrink-0" />
                <a href="tel:03390088458" className="hover:text-editorial-accent transition-colors font-semibold">
                  0339-0088458
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-editorial-accent shrink-0" />
                <a href="mailto:metawave.innovations@gmail.com" className="hover:text-editorial-accent transition-colors">
                  metawave.innovations@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Timings Col */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-serif font-bold text-editorial-accent">
               Showcase floor hours
            </h4>
            <div className="space-y-2.5 text-white/75 font-light">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-editorial-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white font-serif">Monday - Saturday</p>
                  <p className="text-[11px] opacity-70">11:00 AM - 9:00 PM (Direct Showings)</p>
                </div>
              </div>
              <p className="text-[11px] opacity-60 leading-relaxed italic pl-6">
                *Private designer showings and custom blueprint allocations are available by appointment upon showroom booking.
              </p>
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="space-y-3.5">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-serif font-bold text-editorial-accent">
               Architectural Indices
            </h4>
            <ul className="space-y-2 text-white/60 uppercase tracking-widest text-[9px] font-bold">
              <li>
                <a href="#masterpieces" className="hover:text-editorial-accent transition-colors">Portfolio showcase</a>
              </li>
              <li>
                <a href="#timber-matrix" className="hover:text-editorial-accent transition-colors">Timber matrix specs</a>
              </li>
              <li>
                <a href="#blueprint" className="hover:text-editorial-accent transition-colors">Customizer sandbox</a>
              </li>
              <li>
                <a href="#live-track" className="hover:text-editorial-accent transition-colors">Manufacturing pipeline</a>
              </li>
              <li>
                <a href="#payment-desk" className="hover:text-editorial-accent transition-colors">Pricing Ledger</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-white/40 uppercase tracking-wider">
          <span>
            © {new Date().getFullYear()} Wood World Interiors. All rights reserved globally.
          </span>
          <span className="font-mono">
            Designed to exceed physical structural thresholds • Curing Standard below 8.2% Checked
          </span>
        </div>

      </div>
    </footer>
  );
}
