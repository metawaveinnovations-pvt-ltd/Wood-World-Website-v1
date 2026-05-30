import { useState } from "react";
import { DollarSign, Landmark, Menu, X, Coins, MapPin } from "lucide-react";
import { EXCHANGE_RATES, ExchangeRate } from "../types";

interface NavbarProps {
  activeCurrency: ExchangeRate;
  onCurrencyChange: (rate: ExchangeRate) => void;
  onOpenConsultation: () => void;
  onOpenCustomizer: () => void;
}

export default function Navbar({
  activeCurrency,
  onCurrencyChange,
  onOpenConsultation,
  onOpenCustomizer,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F5F2ED]/95 backdrop-blur-md border-b border-editorial-text/10 shadow-none">
      {/* Editorial top line */}
      <div className="w-full bg-[#1A1A1A] py-2 px-4 md:px-8 flex justify-between items-center text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-[#FCFAF7] uppercase border-b border-[#1A1A1A]/10">
        <span className="flex items-center gap-1.5 opacity-90">
          <MapPin className="w-3.5 h-3.5 text-editorial-accent" />
          Hyderabad Showcase • Autobahn Road, Shop #1, Hica Tower
        </span>
        <span className="hidden md:inline opacity-75">Global Architectural Curations • Shipping Worldwide</span>
        <span className="hidden sm:inline font-semibold opacity-95">Flagship Contact: 0339-0088458</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo Brand Identity */}
          <a href="#" className="flex flex-col group py-2">
            <span className="text-xl sm:text-2xl font-serif font-extrabold tracking-[0.25em] text-editorial-text group-hover:text-editorial-accent transition-colors duration-300">
              WOOD WORLD
            </span>
            <span className="text-[8px] sm:text-[10px] tracking-[0.45em] text-editorial-accent font-bold -mt-1 pl-0.5">
              I N T E R I O R S
            </span>
          </a>

          {/* Desktop Links with Brass-inlay style */}
          <nav className="hidden lg:flex items-center space-x-10 text-[11px] tracking-[0.2em] uppercase font-bold text-editorial-text">
            <a href="#masterpieces" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-editorial-text hover:after:w-full after:transition-all hover:text-editorial-accent transition-colors">
              The Showcase
            </a>
            <a href="#timber-matrix" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-editorial-text hover:after:w-full after:transition-all hover:text-editorial-accent transition-colors">
              Timber Science
            </a>
            <a href="#blueprint" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-editorial-text hover:after:w-full after:transition-all hover:text-editorial-accent transition-colors">
              Craftsman Sandbox
            </a>
            <a href="#live-track" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-editorial-text hover:after:w-full after:transition-all hover:text-editorial-accent transition-colors">
              Live Pipeline
            </a>
            <a href="#payment-desk" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-editorial-text hover:after:w-full after:transition-all hover:text-editorial-accent transition-colors">
              Pricing Ledger
            </a>
          </nav>

          {/* Currency + Quick CTA Drawer */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Currency Dropdown Selector */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-4 py-2.5 text-xs tracking-wider uppercase font-bold border border-editorial-text/20 bg-[#F5F2ED] text-editorial-text hover:bg-editorial-gray hover:border-editorial-text transition-all rounded-none"
              >
                <Coins className="w-3.5 h-3.5 text-editorial-accent" />
                {activeCurrency.code} ({activeCurrency.symbol})
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#F5F2ED] border border-editorial-text/30 shadow-xl z-50 rounded-none overflow-hidden">
                  <div className="py-1">
                    {EXCHANGE_RATES.map((curr) => (
                      <button
                        key={curr.code}
                        onClick={() => {
                          onCurrencyChange(curr);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider block hover:bg-editorial-gray transition-colors ${
                          activeCurrency.code === curr.code
                            ? "text-editorial-accent bg-editorial-gray/50 font-bold"
                            : "text-editorial-text"
                        }`}
                      >
                        {curr.name} ({curr.symbol} {curr.code})
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onOpenCustomizer}
              className="bg-[#1A1A1A] hover:bg-editorial-accent text-white text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-3.5 border border-[#1A1A1A] transition-all duration-300"
            >
              Bespoke Estimate Desk
            </button>
            <button
              onClick={onOpenConsultation}
              className="border border-editorial-text/30 hover:border-editorial-text hover:bg-editorial-gray/40 text-editorial-text text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-3.5 transition-all"
            >
              AI Consultant
            </button>
          </div>

          {/* Mobile Right Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Active Currency Show in Mobile Simple */}
            <select
              value={activeCurrency.code}
              onChange={(e) => {
                const found = EXCHANGE_RATES.find(c => c.code === e.target.value);
                if (found) onCurrencyChange(found);
              }}
              className="bg-[#F5F2ED] border border-editorial-text/20 text-xs font-bold uppercase p-2 focus:outline-none text-editorial-text"
            >
              {EXCHANGE_RATES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-editorial-text focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden w-full bg-[#F5F2ED] border-b border-editorial-text/20 px-6 py-6 space-y-4 shadow-none">
          <nav className="flex flex-col space-y-3.5 text-xs font-bold uppercase tracking-widest text-editorial-text">
            <a href="#masterpieces" onClick={() => setIsOpen(false)} className="hover:text-editorial-accent transition-colors">The Showcase</a>
            <a href="#timber-matrix" onClick={() => setIsOpen(false)} className="hover:text-editorial-accent transition-colors">Timber Science</a>
            <a href="#blueprint" onClick={() => setIsOpen(false)} className="hover:text-editorial-accent transition-colors">Craftsman Sandbox</a>
            <a href="#live-track" onClick={() => setIsOpen(false)} className="hover:text-editorial-accent transition-colors">Live Pipeline</a>
            <a href="#payment-desk" onClick={() => setIsOpen(false)} className="hover:text-editorial-accent transition-colors">Pricing Ledger</a>
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-editorial-text/10">
            <button
              onClick={() => {
                onOpenCustomizer();
                setIsOpen(false);
              }}
              className="w-full text-center bg-[#1A1A1A] text-white py-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest"
            >
              Estimate Desk
            </button>
            <button
              onClick={() => {
                onOpenConsultation();
                setIsOpen(false);
              }}
              className="w-full text-center border border-editorial-text/20 text-editorial-text py-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-editorial-gray/40"
            >
              AI Consultant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
