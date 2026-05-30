import { useState } from "react";
import { TIMBER_CORES, TimberCore, ExchangeRate } from "../types";
import { Hammer, History, Info, Sparkles, ShieldCheck } from "lucide-react";

interface TimberMatrixProps {
  activeCurrency: ExchangeRate;
}

export default function TimberMatrix({ activeCurrency }: TimberMatrixProps) {
  const [selectedCore, setSelectedCore] = useState<TimberCore>(TIMBER_CORES[0]);
  const [humidityShift, setHumidityShift] = useState<number>(55);
  const ordinaryWarpFactor = Math.round(Math.abs(humidityShift - 55) * 0.12 * 10) / 10;
  const woodWorldWarpFactor = Math.round(Math.abs(humidityShift - 55) * 0.015 * 10) / 10;

  const convertPrice = (usdPrice: number) => {
    const converted = usdPrice * activeCurrency.rateToUSD;
    return `${activeCurrency.symbol} ${converted.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  return (
    <section id="timber-matrix" className="py-24 bg-editorial-bg border-y border-editorial-text/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block">
              30% Science-Oriented Timber Analysis
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-editorial-text tracking-tight animate-fade-in">
              The Timber <i className="font-bold">Quality Matrix</i>
            </h2>
          </div>
          <p className="text-editorial-muted text-xs sm:text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-light">
            Every log represents decades of slow growth. Our technical matrix allows clients to compare structural densities, curing schedules, and maintenance parameters before committing to custom build specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* List Selector Table */}
          <div className="lg:col-span-7 bg-editorial-bg border border-editorial-text/20 shadow-none overflow-hidden rounded-none">
            <div className="p-6 border-b border-editorial-text/10 bg-editorial-stone/30">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-editorial-text tracking-tight">
                Hardwood Inventory Species
              </h3>
              <p className="text-xs text-editorial-muted font-medium">Select a wood species to pull full biological profiles and maintenance protocols.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-editorial-text/10 text-editorial-text/50 uppercase tracking-widest text-[10px] font-bold bg-editorial-gray/45">
                    <th className="py-4 px-6">Timber Specie</th>
                    <th className="py-4 px-4">Hardness Rank</th>
                    <th className="py-4 px-4 hidden sm:table-cell">Oven Seasoning</th>
                    <th className="py-4 px-4 text-right pr-6">Base Valuation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-editorial-text/10">
                  {TIMBER_CORES.map((timber) => (
                    <tr
                      key={timber.id}
                      onClick={() => setSelectedCore(timber)}
                      className={`cursor-pointer transition-colors duration-200 hover:bg-editorial-gray/50 ${
                        selectedCore.id === timber.id ? "bg-editorial-stone/60 font-semibold" : ""
                      }`}
                    >
                      <td className="py-5 px-6">
                        <div className="font-bold text-editorial-text text-sm">{timber.name}</div>
                        <div className="text-[10px] text-editorial-accent italic mt-0.5">{timber.scientificName}</div>
                      </td>
                      <td className="py-5 px-4">
                        <span className="inline-block bg-editorial-gray text-editorial-accent px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider">
                          {timber.hardness.split(" ")[0]} Density
                        </span>
                      </td>
                      <td className="py-5 px-4 hidden sm:table-cell font-mono text-editorial-muted mt-1">
                        {timber.curingDays} Days Seasoned
                      </td>
                      <td className="py-5 px-4 text-right pr-6 font-mono font-bold text-editorial-text">
                        {convertPrice(timber.basePriceUSD)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Specification Detail Panel */}
          <div className="lg:col-span-5 bg-editorial-stone/35 border border-editorial-text p-6 sm:p-8 shadow-none relative rounded-none">
            <div className="absolute top-0 right-0 bg-[#1A1A1A] text-white text-[9px] tracking-[0.2em] px-3.5 py-1 uppercase font-bold">
              WOOD WORLD SELECTION
            </div>

            <span className="text-[9px] tracking-widest text-[#8b7e66] uppercase font-bold block mb-1">
              Hardwood Grade and Care Spec
            </span>
            <h3 className="font-serif text-3xl font-extrabold text-editorial-text tracking-tight">
              {selectedCore.name}
            </h3>
            <p className="text-xs text-[#8b7e66] font-semibold mb-6">{selectedCore.scientificName}</p>

            <div className="space-y-5">
              
              {/* Highlight and Jargon */}
              <div className="space-y-1.5 p-4 bg-editorial-bg border-l-2 border-[#8b7e66]">
                <span className="text-[9px] font-bold text-editorial-accent uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Natural Woodgrain Highlight
                </span>
                <p className="text-xs text-editorial-muted leading-relaxed font-light">
                  {selectedCore.highlight}
                </p>
              </div>

              {/* Jargon breakdown */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[9px] font-semibold text-editorial-text/50 uppercase tracking-widest flex items-center gap-1">
                    <History className="w-3 h-3 text-editorial-accent" /> Seasoning Span
                  </span>
                  <p className="font-bold text-editorial-text font-mono">{selectedCore.curingDays} Days matured seasoning</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-semibold text-editorial-text/50 uppercase tracking-widest flex items-center gap-1">
                    <Hammer className="w-3 h-3 text-editorial-accent" /> Structural Grain
                  </span>
                  <p className="font-bold text-editorial-text">{selectedCore.grainPattern}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-semibold text-editorial-text/50 uppercase tracking-widest flex items-center gap-1">
                    <Info className="w-3 h-3 text-editorial-accent" /> Standard Finish
                  </span>
                  <p className="font-bold text-editorial-text">{selectedCore.recommendedPolish}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-semibold text-editorial-text/50 uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-editorial-accent" /> Warranty Term
                  </span>
                  <p className="font-bold text-[#8b7e66]">{selectedCore.warranty}</p>
                </div>
              </div>

              {/* Maintenance Guide */}
              <div className="pt-4 border-t border-editorial-text/10 space-y-2">
                <h4 className="font-serif text-lg font-semibold text-editorial-text tracking-tight flex items-center gap-1.5">
                  Client Care & Maintenance Protocol
                </h4>
                <p className="text-xs text-editorial-muted leading-relaxed font-light">
                  {selectedCore.careTip}
                </p>
              </div>

              {/* Climate Desiccation & Cellular Warping Simulator */}
              <div className="pt-5 border-t border-editorial-text/15 space-y-4 bg-editorial-bg p-4 border border-editorial-text/10">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif text-sm font-bold text-editorial-text">
                    Wood Seasoning Climate Lab
                  </h4>
                  <span className="text-[8px] font-mono uppercase bg-editorial-stone px-2 py-0.5 text-editorial-text font-bold">
                    Equilibrium Simulator
                  </span>
                </div>
                
                <p className="text-[10.5px] text-editorial-muted leading-relaxed font-light">
                  Sliding environmental humidity shifts highlights core stability. Unseasoned timber expands/contracts rapidly, causing physical fiber split stress.
                </p>

                {/* Humidity Slider */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-[#8b7e66] font-bold">
                    <span>Target Humidity: {humidityShift}% RH</span>
                    <span>{humidityShift < 35 ? "🏜️ High Dry Heat" : humidityShift > 75 ? "🌊 Coastal Wetness" : "🍂 Moderate Climate"}</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="95"
                    value={humidityShift}
                    onChange={(e) => setHumidityShift(parseInt(e.target.value))}
                    className="w-full h-1.5 accent-[#8b7e66] bg-editorial-stone cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-editorial-text/40 font-mono">
                    <span>15% Desert Dry</span>
                    <span>95% Monsoon Ingress</span>
                  </div>
                </div>

                {/* Physics Comparative Bars */}
                <div className="space-y-3.5 pt-2">
                  
                  {/* Ordinary wood bar */}
                  <div className="space-y-1 bg-editorial-stone/25 p-2.5 border border-red-900/10">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider">
                      <span className="text-red-900">Standard Lumber Core (18% MC)</span>
                      <span className="font-mono text-red-900">Warping Index: {ordinaryWarpFactor} mm</span>
                    </div>

                    {/* Simulated physical warp bar */}
                    <div className="relative h-6 bg-amber-900/10 border border-amber-900/20 overflow-hidden w-full transition-all duration-300">
                      <div 
                        className="absolute inset-y-0 left-0 bg-[#A08060] opacity-80 h-full transition-all duration-300"
                        style={{
                          width: "100%",
                          transform: `skewX(${ordinaryWarpFactor * 1.8}deg) scaleY(${1 - ordinaryWarpFactor * 0.04})`,
                          backgroundColor: ordinaryWarpFactor > 2.5 ? "#b91c1c" : "#855a30"
                        }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] uppercase tracking-widest text-editorial-text/80 font-bold font-mono">
                        {ordinaryWarpFactor > 2.5 ? "🔴 SEVERE CELLULAR SHEAR WARNING" : "CRITICAL EXPANSION STRESS"}
                      </span>
                    </div>
                  </div>

                  {/* Wood World Cured wood bar */}
                  <div className="space-y-1 bg-editorial-stone/25 p-2.5 border border-[#8b7e66]/20">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider">
                      <span className="text-emerald-800">Wood World Seasoned Core (&lt; 8.2% MC)</span>
                      <span className="font-mono text-emerald-800">Deflection: {woodWorldWarpFactor} mm</span>
                    </div>

                    {/* Highly stable bar */}
                    <div className="relative h-6 bg-emerald-950/10 border border-emerald-900/20 overflow-hidden w-full">
                      <div 
                        className="absolute inset-y-0 left-0 bg-editorial-accent opacity-50 h-full transition-all duration-300"
                        style={{
                          width: "100%",
                          transform: `skewX(${woodWorldWarpFactor * 0.4}deg)`,
                        }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] uppercase tracking-widest text-emerald-900 font-extrabold font-mono text-center">
                        ✓ SECURED BIOLOGICAL FIBER EQUILIBRIUM
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
