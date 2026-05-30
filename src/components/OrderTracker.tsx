import { useState } from "react";
import { Search, Loader2, Hammer, Flame, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export default function OrderTracker() {
  const [orderQuery, setOrderQuery] = useState("WW-90184-HYD");
  const [currentStep, setCurrentStep] = useState(3); // Default step 3 (Coating)
  const [isSearching, setIsSearching] = useState(false);
  const [resolvedOrder, setResolvedOrder] = useState({
    hash: "WW-90184-HYD",
    itemFamily: "Empress Panel Bedset",
    dimensions: "7.0 x 7.5 Feet",
    curationEst: "9.2% moisture index achieved",
    polishRegime: "Matte Organic Poly-rub finish"
  });

  const steps = [
    {
      id: 1,
      title: "Natural Wood Seasoning",
      detail: "Carefully matured seasoning process to ensure long-term stability and optimal humidity resistance.",
      icon: Flame
    },
    {
      id: 2,
      title: "Artisanal Frame Joinery",
      detail: "Traditional Mortise and Tenon joints assembled with structural precision.",
      icon: Hammer
    },
    {
      id: 3,
      title: "Satin Polish Coatings",
      detail: " Succive fine-grit 800 sandings followed by deep beeswax rub insulation.",
      icon: Sparkles
    },
    {
      id: 4,
      title: "Upholstery & QA Clearance",
      detail: "Final structure stress check, linen placement, and flagship clearance.",
      icon: CheckCircle2
    }
  ];

  const handleSearch = () => {
    if (!orderQuery.trim()) return;
    setIsSearching(true);

    setTimeout(() => {
      setIsSearching(false);
      const queryUpper = orderQuery.toUpperCase().trim();
      if (queryUpper.includes("HYD") || queryUpper.includes("90184")) {
        setCurrentStep(3);
        setResolvedOrder({
          hash: "WW-90184-HYD",
          itemFamily: "Empress Panel Bedset",
          dimensions: "7.0 x 7.5 Feet",
          curationEst: "8.1% moisture index achieved",
          polishRegime: "Matte Organic Poly-rub finish"
        });
      } else {
        // Mock a newly queued custom order
        setCurrentStep(1);
        setResolvedOrder({
          hash: queryUpper,
          itemFamily: "Custom Sandbox Assembly",
          dimensions: "Bespoke specifications requested",
          curationEst: "Moisture calibration currently scheduled",
          polishRegime: "Pending sand sanding trials"
        });
      }
    }, 1200);
  };

  return (
    <section id="live-track" className="py-24 bg-editorial-bg border-b border-editorial-text/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block">
            Real-time Manufacturing Pipeline
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-editorial-text tracking-tight">
            Trace Your Furniture’s <i className="font-bold">Genesis</i>
          </h2>
          <div className="w-12 h-0.5 bg-editorial-accent/60 mx-auto" />
          <p className="text-xs text-editorial-muted max-w-md mx-auto leading-relaxed font-light">
            Monitor real-time curing states and carpentry logs generated directly by our Autobahn warehouse schedules.
          </p>
        </div>

        {/* Searching Bar */}
        <div className="bg-editorial-stone/30 border border-editorial-text/15 p-6 sm:p-8 shadow-none">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-editorial-text/10 pb-6">
            <div className="space-y-1.5 flex-1 max-w-md">
              <label className="block text-[10px] uppercase tracking-widest text-editorial-text/60 font-bold">
                Enter Workshop Tracking Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="e.g. WW-90184-HYD"
                  className="w-full bg-editorial-bg border border-editorial-text/20 text-xs px-4 py-3.5 pl-10 uppercase tracking-widest font-mono text-editorial-text focus:border-editorial-text focus:outline-none"
                />
                <Search className="w-4 h-4 text-editorial-text/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            
            <button
              onClick={handleSearch}
              className="bg-editorial-text hover:bg-editorial-accent text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded-none self-end cursor-pointer"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" /> Polling...
                </>
              ) : (
                "Query Database Status"
              )}
            </button>
          </div>

          {/* Timeline Tracking visualization */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-10">
            {steps.map((step) => {
              const StepIcon = step.icon;
              const isCompleted = step.id < currentStep;
              const isActive = step.id === currentStep;

              return (
                <div
                  key={step.id}
                  className={`border-l-2 md:border-l-0 md:border-t-2 pt-4 pl-4 md:pl-0 md:pt-6 space-y-2 transition-all duration-300 relative ${
                    isCompleted
                      ? "border-emerald-700 text-editorial-text"
                      : isActive
                      ? "border-editorial-accent text-editorial-text"
                      : "border-editorial-text/10 text-editorial-text/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 flex items-center justify-center border rounded-full ${
                      isCompleted 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-700"
                        : isActive
                        ? "bg-editorial-stone text-editorial-accent border-editorial-accent"
                        : "bg-editorial-bg text-editorial-text/40 border-editorial-text/15"
                    }`}>
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold">
                       Phase 0{step.id}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold tracking-wider">{step.title}</h4>
                  <p className="text-[11px] leading-relaxed opacity-80 font-light">{step.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Database Log details */}
          <div className="mt-8 p-4 bg-editorial-bg border border-editorial-text/10 text-[11px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <span className="text-editorial-text/70 text-left">
              Active Database Spec Ref: <strong className="font-mono text-editorial-accent font-bold uppercase">{resolvedOrder.hash}</strong> •
              Selected Core: <strong className="font-semibold text-editorial-text">{resolvedOrder.itemFamily} ({resolvedOrder.dimensions})</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 font-bold uppercase rounded-none font-mono tracking-wider border border-emerald-200">
               State: {resolvedOrder.curationEst}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
