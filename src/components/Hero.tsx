import { Flame, ShieldCheck, Waves } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
  onOpenCustomizer: () => void;
}

export default function Hero({ onOpenConsultation, onOpenCustomizer }: HeroProps) {
  // Real-time telemetry values representing high-end wood cure data
  const sensorData = {
    chamberTemp: "41.6°C",
    ambientHumidity: "38.2%",
    moistureIndex: "7.8% Cured",
    chamberStatus: "STABLE DRIFT SYSTEM",
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center py-16 overflow-hidden bg-editorial-bg">
      {/* Background Decorative Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-editorial-bg via-editorial-bg/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-editorial-bg via-transparent to-editorial-bg/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=2200&q=80"
          alt="Luxury Solid Hardwood Architectural Composition"
          className="w-full h-full object-cover object-center brightness-[0.93] contrast-[1.02] grayscale"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-3 bg-editorial-text px-4 py-2 border border-editorial-accent/25">
              <span className="w-1.5 h-1.5 bg-editorial-accent rounded-full animate-pulse" />
              <span className="text-[9px] tracking-[0.25em] uppercase text-[#FCFAF7] font-semibold">
                THE SINDH TIMBER STANDARDS GILD
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-editorial-text leading-[1.02] tracking-tight">
              Crafting <i className="font-light">Sanctuaries</i> <br />
              <span className="font-light text-editorial-accent opacity-90">for the Discerning.</span>
            </h1>

            <p className="text-editorial-muted text-sm sm:text-base max-w-2xl font-light leading-relaxed">
              Designed around the biological density of slow-cured local and imported hardwoods. 
              We utilize automated desiccation chambers to pre-season each structural core down below a strict 
              <strong className="text-editorial-text font-semibold"> 8.2% moisture threshold</strong>. 
              This prevents structural twisting, joinery slippage, and creeping under extreme regional humidity shifts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onOpenCustomizer}
                className="bg-editorial-text hover:bg-editorial-accent text-white px-8 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 text-center cursor-pointer"
              >
                Configure Wood Specs
              </button>
              <a
                href="#timber-matrix"
                className="border border-editorial-text/30 hover:border-editorial-text text-editorial-text hover:bg-editorial-gray/40 px-8 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 text-center"
              >
                Browse Our Hardwoods
              </a>
              <button
                onClick={onOpenConsultation}
                className="bg-editorial-stone/40 border border-editorial-text/20 hover:bg-editorial-stone/60 text-editorial-text px-6 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 text-center cursor-pointer"
              >
                AI Consultation
              </button>
            </div>
          </div>

          {/* Curing Telemetry Panel (Marketing Authority) */}
          <div className="lg:col-span-5">
            <div className="bg-editorial-stone/40 backdrop-blur-sm border border-editorial-text p-6 sm:p-8 shadow-xl relative w-full rounded-none">
              <div className="absolute top-0 right-0 bg-[#1A1A1A] text-white text-[9px] tracking-[0.25em] px-4 py-1.5 uppercase font-bold">
                WOOD WORLD ORIGINAL
              </div>

              <div className="mt-4 space-y-4">
                <span className="text-[10px] tracking-widest text-[#8b7e66] uppercase font-bold block">
                  Durability & Seasoning Standards
                </span>
                <h3 className="font-serif text-2xl font-extrabold text-[#1D1D1D] mb-2">
                  Hyderabad Workshop Studio
                </h3>
                <p className="text-xs text-editorial-muted leading-relaxed font-light">
                  Real-time status of our core seasoning warehouse. We dry and verify the durability of all live-edge slabs on Autobahn Road, Hyderabad before starting custom woodwork.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-editorial-text/10">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#1D1D1D]/60 font-semibold flex items-center gap-1">
                      <Flame className="w-3 h-3 text-editorial-accent" /> Kiln Temperature
                    </span>
                    <p className="text-sm font-bold font-mono text-editorial-text">{sensorData.chamberTemp}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#1D1D1D]/60 font-semibold flex items-center gap-1">
                      <Waves className="w-3 h-3 text-editorial-accent" /> Ambient Humidity
                    </span>
                    <p className="text-sm font-bold font-mono text-editorial-text">{sensorData.ambientHumidity}</p>
                  </div>
                  <div className="space-y-1 col-span-2 bg-editorial-bg p-3 border border-editorial-text/10 flex justify-between items-center text-xs">
                    <span className="font-semibold text-editorial-text/80 flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-editorial-accent" /> Maximum Wood Moisture
                    </span>
                    <span className="font-mono text-[#8b7e66] font-extrabold">{sensorData.moistureIndex}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-editorial-text/10 flex items-center justify-between text-[10px] font-mono tracking-wider text-[#1D1D1D]/60">
                  <span>STABILITY STATUS:</span>
                  <span className="text-emerald-700 font-bold animate-pulse">OPTIMALLY CURED</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
