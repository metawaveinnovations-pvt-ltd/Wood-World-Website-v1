import { useState } from "react";
import { PORTFOLIO_ITEMS, PortfolioItem, ExchangeRate } from "../types";
import { HelpCircle, Star, Sparkles, MoveRight, Layers, Ruler } from "lucide-react";

interface PortfolioGalleryProps {
  activeCurrency: ExchangeRate;
  onSelectConfigure: (item: PortfolioItem) => void;
}

export default function PortfolioGallery({ activeCurrency, onSelectConfigure }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const convertPrice = (usdPrice: number) => {
    const converted = usdPrice * activeCurrency.rateToUSD;
    return `${activeCurrency.symbol} ${converted.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  const categories = [
    { id: "all", label: "All curated masterpieces" },
    { id: "bedroom", label: "Bedroom ensembles" },
    { id: "dining", label: "Dining suites" },
    { id: "living", label: "Living credenzas" },
    { id: "bespoke", label: "Artisanal signature" },
  ];

  const filteredItems = activeCategory === "all"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="masterpieces" className="py-24 bg-editorial-bg relative z-10 border-b border-editorial-text/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block">
              High-End Portfolio Gallery
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-editorial-text tracking-tight">
              Curated <i className="font-bold">Masterpieces</i>
            </h2>
          </div>
          <p className="text-editorial-muted text-xs sm:text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-light">
            Each composition represents over 100 hours of slow seasoning and meticulous architectural engineering. Every plank is pre-seasoned down to the strict 8.2% moisture standard to endure.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2.5 mb-12 border-b border-editorial-text/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-3 text-[10px] sm:text-xs tracking-[0.15em] uppercase font-bold transition-all duration-300 rounded-none relative ${
                activeCategory === cat.id
                  ? "text-[#FCFAF7] bg-editorial-text border border-editorial-text"
                  : "text-editorial-text hover:bg-editorial-gray border border-editorial-text/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-editorial-stone/30 border border-editorial-text/10 hover:border-editorial-text transition-all duration-500 overflow-hidden flex flex-col justify-between shadow-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-editorial-text/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Desiccation proof tag */}
                <div className="absolute bottom-4 left-4 bg-editorial-bg/95 backdrop-blur-md border border-editorial-text/20 px-3 py-1.5 text-[9px] tracking-widest uppercase font-bold text-editorial-text">
                  {item.moistureTarget}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] tracking-widest text-editorial-accent uppercase font-bold">
                    <span>{item.category} Suite</span>
                    <span className="flex items-center gap-1 font-mono">
                      <Star className="w-3.5 h-3.5 fill-editorial-accent text-editorial-accent" /> High-Class Premium
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-editorial-text leading-snug tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs text-editorial-muted leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Specific features array */}
                <div className="pt-4 border-t border-editorial-text/10 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-[10px] sm:text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-editorial-text/60">
                      <Ruler className="w-3.5 h-3.5 text-editorial-accent" />
                      <span>{item.dimensions}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold text-editorial-text/60">
                      <Layers className="w-3.5 h-3.5 text-editorial-accent" />
                      <span>{item.jointType.split(" ")[0]} joint</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase tracking-wider text-editorial-text/50">Estimated Value</span>
                      <span className="text-lg font-bold font-mono text-editorial-text">{convertPrice(item.priceUSD)}</span>
                    </div>

                    <button
                      onClick={() => onSelectConfigure(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-editorial-text hover:bg-editorial-accent text-[#FCFAF7] text-[10px] uppercase tracking-widest font-bold transition-transform cursor-pointer"
                    >
                      Configure <MoveRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
