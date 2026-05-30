import { useState } from "react";
import { ExchangeRate, EXCHANGE_RATES, PortfolioItem } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TimberMatrix from "./components/TimberMatrix";
import PortfolioGallery from "./components/PortfolioGallery";
import CustomizerPortal from "./components/CustomizerPortal";
import SocialFeed from "./components/SocialFeed";
import OrderTracker from "./components/OrderTracker";
import Footer from "./components/Footer";
import ConsultationBot from "./components/ConsultationBot";
import SoundscapePlayer from "./components/SoundscapePlayer";
import { CreditCard, Landmark, Check, Coins, ChevronRight, HelpCircle } from "lucide-react";

export default function App() {
  const [activeCurrency, setActiveCurrency] = useState<ExchangeRate>(EXCHANGE_RATES[0]); // Default PKR
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedTemplateItem, setSelectedTemplateItem] = useState<PortfolioItem | null>(null);

  // Trigger smooth scroll and load specification into CustomizerSandbox
  const handleSelectConfigure = (item: PortfolioItem) => {
    setSelectedTemplateItem(item);
    setTimeout(() => {
      const sandboxEl = document.getElementById("blueprint");
      if (sandboxEl) {
        sandboxEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleClearTemplateItem = () => {
    setSelectedTemplateItem(null);
  };

  // Convert USD Price base
  const convertUSD = (usdPrice: number) => {
    const val = usdPrice * activeCurrency.rateToUSD;
    return `${activeCurrency.symbol} ${val.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  return (
    <div className="min-h-screen bg-editorial-bg font-sans antialiased text-editorial-text selection:bg-editorial-accent/20 selection:text-editorial-text">
      
      {/* Navbar Assembly */}
      <Navbar
        activeCurrency={activeCurrency}
        onCurrencyChange={(curr) => setActiveCurrency(curr)}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomizer={() => {
          const sanEl = document.getElementById("blueprint");
          if (sanEl) sanEl.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Cinematic Hero Block */}
      <Hero
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomizer={() => {
          const sanEl = document.getElementById("blueprint");
          if (sanEl) sanEl.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Filterable Portfolio Gallery */}
      <PortfolioGallery
        activeCurrency={activeCurrency}
        onSelectConfigure={handleSelectConfigure}
      />

      {/* Scientific Hardwood Comparative Matrix (30% luxury info coverage) */}
      <TimberMatrix activeCurrency={activeCurrency} />

      {/* Digital Specification Sandboxing Sandbox */}
      <CustomizerPortal
        activeCurrency={activeCurrency}
        onCurrencyChange={(curr) => setActiveCurrency(curr)}
        selectedTemplateItem={selectedTemplateItem}
        clearTemplateItem={handleClearTemplateItem}
      />

      {/* Real-time manufacturing progress tracker */}
      <OrderTracker />

      {/* Multi-Currency Payment Ledger Desk (Psychological lead converter) */}
      <section id="payment-desk" className="py-24 bg-editorial-bg border-b border-editorial-text/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Payment info block */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-editorial-accent" /> International Settlement Desk
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-editorial-text leading-tight tracking-tight">
                Seamless Global <i className="font-bold">Payments Ledger</i>
              </h2>
              <p className="text-editorial-muted text-sm leading-relaxed font-light">
                To realize custom collections with international clients, we facilitate direct clearing in 
                <strong className="text-editorial-text font-semibold"> Pakistani Rupees (PKR)</strong>, 
                <strong className="text-editorial-text font-semibold"> US Dollars (USD)</strong>, and 
                <strong className="text-editorial-text font-semibold"> Chinese Yuan (CNY)</strong>.
              </p>
              
              <div className="space-y-4 pt-4 border-t border-editorial-text/15">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-editorial-stone/40 flex items-center justify-center text-editorial-text text-[10px] shrink-0 font-bold mt-1">✓</div>
                  <div>
                    <h4 className="text-xs font-bold text-editorial-text uppercase tracking-wider">Telegraphic Wire (T/T Clearing)</h4>
                    <p className="text-xs text-editorial-muted mt-0.5">Secure clearing through Standard Chartered & Bank Alfalah channels.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-editorial-stone/40 flex items-center justify-center text-editorial-text text-[10px] shrink-0 font-bold mt-1">✓</div>
                  <div>
                    <h4 className="text-xs font-bold text-editorial-text uppercase tracking-wider">No Volatility Surcharges</h4>
                    <p className="text-xs text-editorial-muted mt-0.5">Rates are locked upon signing design specifications at the Autobahn office.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Interactive invoice card */}
            <div className="lg:col-span-7 bg-editorial-stone/35 border border-editorial-text p-6 sm:p-10 shadow-lg relative rounded-none">
              <div className="absolute top-0 right-0 bg-editorial-text text-editorial-bg text-[8px] sm:text-[9px] tracking-widest px-4 py-1.5 uppercase font-bold">
                SECURE SETTLE DESK
              </div>

              <span className="text-[10px] tracking-widest text-[#8b7e66] uppercase font-bold block mb-1">
                Autobahn Showcase Invoice Ledger
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-editorial-text tracking-tight">
                Convert Standard <i className="font-bold">Estimate Quotes</i>
              </h3>

              <div className="mt-6 space-y-4">
                
                {/* Simulated quote rows with local and foreign conversions */}
                <div className="bg-editorial-bg border border-editorial-text/10 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-editorial-text uppercase tracking-wider">The Empress Bedroom Suite</h4>
                    <p className="text-[11px] text-editorial-muted font-medium">Bespoke Bedset Frame • Sheesham, Matte Rubbed finish</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono font-bold text-editorial-text">
                      {convertUSD(2850)}
                    </span>
                    <span className="block text-[8px] opacity-50 uppercase tracking-widest font-mono font-bold">
                      Base Valuation: $2,850 USD
                    </span>
                  </div>
                </div>

                <div className="bg-editorial-bg border border-editorial-text/10 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-editorial-text uppercase tracking-wider">Imperial Slab Table Assembly</h4>
                    <p className="text-[11px] text-editorial-muted font-medium">Solid walnut 3-inch top slab • Floating metallic columns</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono font-bold text-editorial-text">
                      {convertUSD(3600)}
                    </span>
                    <span className="block text-[8px] opacity-50 uppercase tracking-widest font-mono font-bold">
                      Base Valuation: $3,600 USD
                    </span>
                  </div>
                </div>

                {/* Exchange Rates Grid */}
                <div className="pt-4 border-t border-editorial-text/20">
                  <h4 className="text-[10px] uppercase tracking-widest text-editorial-accent font-bold mb-3 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-editorial-accent" /> Rigorous Settlement Conversions (Reference Rates)
                  </h4>
                  
                  <div className="grid grid-cols-3 gap-3.5 text-xs text-center font-mono">
                    <div className="bg-editorial-bg border p-3 border-editorial-text/10">
                      <span className="block text-[10px] uppercase tracking-wider text-editorial-muted font-mono">USD Indicator</span>
                      <strong className="block text-sm text-editorial-text mt-1">1.00 USD</strong>
                      <span className="block text-[8px] opacity-40 mt-0.5">Clearing Standard</span>
                    </div>
                    <div className="bg-editorial-bg border p-3 border-editorial-text/10">
                      <span className="block text-[10px] uppercase tracking-wider text-editorial-muted font-mono">PKR Rate</span>
                      <strong className="block text-sm text-editorial-text mt-1">278.00 PKR</strong>
                      <span className="block text-[8px] opacity-40 mt-0.5">Autobahn Locked</span>
                    </div>
                    <div className="bg-editorial-bg border p-3 border-editorial-text/10">
                      <span className="block text-[10px] uppercase tracking-wider text-editorial-muted font-mono">CNY/Yuan Rate</span>
                      <strong className="block text-sm text-editorial-text mt-1">7.24 CNY</strong>
                      <span className="block text-[8px] opacity-40 mt-0.5">Cross-Border peg</span>
                    </div>
                  </div>
                </div>

                {/* Submitting Desk Prompt text */}
                <div className="p-4 bg-editorial-stone/40 border border-editorial-text/15 text-[11px] leading-relaxed text-editorial-muted">
                   To initiate bank transfer settlements or obtain physical invoice documentation on behalf of your building firm, please secure your specifications draft in the customizer above and transmit directly to our Hyderabad showroom floor.
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Immersive Atmospheric Soundscape Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <SoundscapePlayer />
      </div>

      {/* Dynamic Client Instagram/Design Placements Feed */}
      <SocialFeed />

      {/* Flagship Editorial footer info */}
      <Footer />

      {/* Interactive Floating Gemini consultation chatbot */}
      <ConsultationBot
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(!consultationOpen)}
      />

    </div>
  );
}
