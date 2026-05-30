import { useState, useEffect } from "react";
import {
  TIMBER_CORES,
  POLISH_FINISHES,
  UPHOLSTERY_TEXTILES,
  TimberCore,
  PolishFinish,
  UpholsteryTextile,
  ExchangeRate,
  PortfolioItem
} from "../types";
import { Hammer, Coins, Send, Info, FileCode2, Sliders, CheckSquare, Sparkles, ShieldCheck } from "lucide-react";

interface CustomizerPortalProps {
  activeCurrency: ExchangeRate;
  onCurrencyChange: (rate: ExchangeRate) => void;
  selectedTemplateItem: PortfolioItem | null;
  clearTemplateItem: () => void;
}

export default function CustomizerPortal({
  activeCurrency,
  onCurrencyChange,
  selectedTemplateItem,
  clearTemplateItem,
}: CustomizerPortalProps) {
  // Config state
  const [selectedWood, setSelectedWood] = useState<TimberCore>(TIMBER_CORES[0]);
  const [selectedPolish, setSelectedPolish] = useState<PolishFinish>(POLISH_FINISHES[0]);
  const [useUpholstery, setUseUpholstery] = useState(false);
  const [selectedTextile, setSelectedTextile] = useState<UpholsteryTextile>(UPHOLSTERY_TEXTILES[0]);
  const [dimensionWidth, setDimensionWidth] = useState<number>(6.5);
  const [dimensionLength, setDimensionLength] = useState<number>(7.0);
  const [customItemType, setCustomItemType] = useState<string>("Panel Bedset");
  const [jsonPayload, setJsonPayload] = useState<string>("");
  const [transmitSuccess, setTransmitSuccess] = useState(false);
  const [videoRequested, setVideoRequested] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  // Customer Management Fields
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [deliveryDistrict, setDeliveryDistrict] = useState("Hyderabad Cantonment");
  const [customNotes, setCustomNotes] = useState("");
  
  // Local Specifications Database Archive for Customer Management
  const [savedSpecs, setSavedSpecs] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("ww_saved_blueprints");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  // Sync state if selected from portfolio gallery
  useEffect(() => {
    if (selectedTemplateItem) {
      setCustomItemType(selectedTemplateItem.title);
      // Attempt to match wood
      const matchWood = TIMBER_CORES.find(w =>
        selectedTemplateItem.timbers.some(t => t.toLowerCase().includes(w.name.toLowerCase().split(" ")[1] || "sheesham"))
      );
      if (matchWood) setSelectedWood(matchWood);

      // Parse width/length approximately
      const parsedDim = selectedTemplateItem.dimensions.match(/([\d.]+)\s*x\s*([\d.]+)/);
      if (parsedDim) {
        setDimensionWidth(parseFloat(parsedDim[1]) || 6);
        setDimensionLength(parseFloat(parsedDim[2]) || 7);
      }
      if (selectedTemplateItem.title.toLowerCase().includes("bed") || selectedTemplateItem.title.toLowerCase().includes("sette")) {
        setUseUpholstery(true);
      } else {
        setUseUpholstery(false);
      }
    }
  }, [selectedTemplateItem]);

  // Calculate pricing
  const calculateFinalPriceUSD = () => {
    const baseWoodPrice = selectedWood.basePriceUSD;
    // Base surface is 40 sqft. Multiplier is based on proportional length/width
    const sqft = dimensionWidth * dimensionLength;
    const baseSqft = 40;
    const sizeFactor = sqft / baseSqft;

    let price = baseWoodPrice * sizeFactor;
    price *= selectedPolish.priceFactor;

    if (useUpholstery) {
      price += 300 * selectedTextile.priceFactor;
    }

    return Math.round(price);
  };

  const finalUSD = calculateFinalPriceUSD();

  const convertValue = (valUSD: number) => {
    return valUSD * activeCurrency.rateToUSD;
  };

  const formatPrice = (usd: number) => {
    const val = convertValue(usd);
    return `${activeCurrency.symbol} ${val.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  // Compile JSON schema to serve database
  useEffect(() => {
    const payload = {
      system_meta: {
        routing_flag: "HYDE_CENTRAL_INVENTORY",
        transaction_type: "bespoke_custom_pricing_invoice",
        compiled_date: new Date().toISOString()
      },
      client_demographics: {
        client_name: customerName || "Anonymized Design Client",
        client_contact: customerContact || "Pending Direct Contact info",
        allocated_site_district: deliveryDistrict,
        client_notes: customNotes || "No specific grain notes declared"
      },
      specifications: {
        item_family: customItemType,
        hardwood_core_id: selectedWood.id,
        hardwood_specieName: selectedWood.name,
        hardness_rating: selectedWood.hardness,
        moisture_integrity_target: "< 8.2% Dry Cured Standard",
        surface_polish_regime: selectedPolish.id,
        surface_polish_label: selectedPolish.name,
        upholstery_profile: useUpholstery ? {
          textile_id: selectedTextile.id,
          textile_name: selectedTextile.name,
          weave_origin: selectedTextile.origin,
          martindale_resilience_rating: selectedTextile.density
        } : null,
        dimensions: {
          width_ft: dimensionWidth,
          length_ft: dimensionLength,
          aggregate_surface_sqft: Math.round(dimensionWidth * dimensionLength * 100) / 100
        }
      },
      valuation_and_clearing: {
        original_base_fee_usd: finalUSD,
        preferred_clearing_currency: activeCurrency.code,
        current_multiplier_rate: activeCurrency.rateToUSD,
        converted_gross_estimate: Math.round(convertValue(finalUSD))
      }
    };
    setJsonPayload(JSON.stringify(payload, null, 2));
  }, [selectedWood, selectedPolish, useUpholstery, selectedTextile, dimensionWidth, dimensionLength, customItemType, activeCurrency, finalUSD, customerName, customerContact, deliveryDistrict, customNotes]);

  // Handle WhatsApp routing
  const handleTransmitWhatsApp = () => {
    const textMessage = 
      `🪵 *WOOD WORLD INTERIORS CENTRAL RECORD* 🪵%0A` +
      `Bespoke Custom SpecSheet Formulation%0A` +
      `----------------------------------------%0A` +
      `*Client Name:* ${customerName || "Vanguard Client"}%0A` +
      `*Contact/WhatsApp:* ${customerContact || "Not Declared"}%0A` +
      `*Delivery District:* ${deliveryDistrict}%0A` +
      `----------------------------------------%0A` +
      `*Item Target:* ${customItemType}%0A` +
      `*Timber Species:* ${selectedWood.name}%0A` +
      `*Curing Regime:* Dry Cured < 8.2% moisture%0A` +
      `*Finish Polish:* ${selectedPolish.name}%0A` +
      `*Dimensions:* ${dimensionWidth} ft x ${dimensionLength} ft%0A` +
      `${useUpholstery ? `*Upholstery:* ${selectedTextile.name} (${selectedTextile.density})%0A` : ""}` +
      `${customNotes ? `*Design Notes:* ${customNotes}%0A` : ""}` +
      `----------------------------------------%0A` +
      `*Gross Price Estimate:* ${formatPrice(finalUSD)} (${activeCurrency.code})%0A%0A` +
      `Please register this specifications card in Wood World's central order management database at Main Autobahn Road, Hyderabad.`;

    const waUrl = `https://wa.me/923390088458?text=${textMessage}`;
    window.open(waUrl, "_blank");
  };

  const handleSaveSpecToLedger = () => {
    const rawBlueprintId = `SPEC-WW-${Math.floor(10000 + Math.random() * 90000)}`;
    const newSpecObj = {
      blueprintId: rawBlueprintId,
      customerName: customerName || "Bespoke Client",
      customerContact: customerContact || "Pending Callback",
      deliveryDistrict,
      customItemType,
      selectedWoodName: selectedWood.name,
      selectedPolishName: selectedPolish.name,
      dimensions: `${dimensionWidth} c ${dimensionLength} FT`,
      priceFormatted: formatPrice(finalUSD),
      dateSaved: new Date().toLocaleDateString(),
      moistureIndex: "< 8.2% MC verified"
    };

    const updated = [newSpecObj, ...savedSpecs];
    setSavedSpecs(updated);
    localStorage.setItem("ww_saved_blueprints", JSON.stringify(updated));
    triggerMockTransmit();
  };

  const handleDeleteSavedSpec = (idToDelete: string) => {
    const filtered = savedSpecs.filter(s => s.blueprintId !== idToDelete);
    setSavedSpecs(filtered);
    localStorage.setItem("ww_saved_blueprints", JSON.stringify(filtered));
  };

  const triggerMockTransmit = () => {
    setTransmitSuccess(true);
    setTimeout(() => {
      setTransmitSuccess(false);
    }, 4500);
  };

  return (
    <section id="blueprint" className="py-24 bg-editorial-bg border-b border-editorial-text/15 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-editorial-accent animate-pulse" /> Sandbox Configuration
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-editorial-text tracking-tight">
              Craftsman’s <i className="font-bold">Sandbox</i>
            </h2>
          </div>
          <p className="text-editorial-muted text-xs sm:text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-light">
            Toggle specific wood species, adjust target dimensions in feet, select museum wax sheens, and view dynamic pricing models calibrated to PKR, USD, and Yuan formats.
          </p>
        </div>

        {selectedTemplateItem && (
          <div className="mb-8 p-4 bg-editorial-accent/15 border border-editorial-accent/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-xs text-editorial-text/90">
              <span className="font-bold text-editorial-accent uppercase block">PRE-LOADING BLUEPRINT MODEL</span>
              Currently adjusting specifications for <strong className="font-bold">{selectedTemplateItem.title}</strong>
            </div>
            <button
              onClick={clearTemplateItem}
              className="text-[10px] font-mono tracking-wider text-red-800 hover:text-red-950 border border-red-200 hover:border-red-300 bg-editorial-bg px-3 py-1.5 uppercase font-bold"
            >
              Reset to General Sandbox
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-editorial-stone/30 border border-editorial-text/10 p-6 sm:p-8 space-y-8 shadow-none">
            <div className="border-b border-editorial-text/15 pb-4 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-editorial-accent" />
              <h3 className="font-serif text-2xl font-bold text-editorial-text tracking-tight">Configure Parameters</h3>
            </div>

            {/* Config Item Family Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-widest text-[#8b7e66] font-bold">
                  1. Structural Template Type
                </label>
                <select
                  value={customItemType}
                  onChange={(e) => setCustomItemType(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-editorial-text/20 text-editorial-text text-xs font-bold p-3 uppercase tracking-wider focus:border-editorial-text focus:outline-none focus:ring-1 focus:ring-editorial-text"
                >
                  <option value="Panel Bedset">The Emperor Suite (Bed & Headboard Combo)</option>
                  <option value="Dining Room table">Imperial Solid Slab Dining Table</option>
                  <option value="Fluted Side Credenza">The Sand Fluted Console/Sideboard</option>
                  <option value="Lounge Chaise Accent">The Autobahn Signature Lounger</option>
                  <option value="Architectural Armoire Suite">High-End Custom Dressing Wardrobe</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-widest text-[#8b7e66] font-bold">
                  2. Designated Delivery District
                </label>
                <select
                  value={deliveryDistrict}
                  onChange={(e) => setDeliveryDistrict(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-editorial-text/20 text-editorial-text text-xs font-bold p-3 uppercase tracking-wider focus:border-editorial-text focus:outline-none focus:ring-1 focus:ring-editorial-text"
                >
                  <option value="Hyderabad Cantonment">Hyderabad Cantonment (VIP Delivery)</option>
                  <option value="Latifabad Latif-1">Latifabad Town (Central Sindh Residence)</option>
                  <option value="Qasimabad Gated Sectors">Qasimabad (Estate Standard)</option>
                  <option value="DHA Karachi Clifton">DHA Karachi / Clifton Mansion Delivery</option>
                  <option value="DHA Lahore Cantt">DHA Lahore Cantonment (Air conditioned Transit)</option>
                  <option value="Sector F-7 Islamabad">Sector F-7 / E-7 Islamabad Diplomatic Outpost</option>
                  <option value="International Sea Freight">Port Qasim Sea Freight (FOB Standard)</option>
                </select>
              </div>
            </div>

            {/* Client Identity Information Fields */}
            <div className="bg-editorial-bg p-4 border border-editorial-text/10 space-y-4">
              <span className="block text-[10px] uppercase tracking-widest text-[#8b7e66] font-bold border-b border-editorial-text/5 pb-1">
                3. Customer Ledger Registration Parameters
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[9px] uppercase tracking-wider text-editorial-text/60 font-semibold">Client / Firm Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Admiral Rahim"
                    className="w-full bg-[#FAF8F5] border border-editorial-text/20 text-xs px-3 py-2 text-editorial-text focus:outline-none focus:border-editorial-text placeholder-editorial-text/25"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] uppercase tracking-wider text-editorial-text/60 font-semibold">Contact / WhatsApp Number</label>
                  <input
                    type="text"
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="e.g. +92 300 1234567"
                    className="w-full bg-[#FAF8F5] border border-editorial-text/20 text-xs px-3 py-2 text-editorial-text focus:outline-none focus:border-editorial-text placeholder-editorial-text/25"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="block text-[9px] uppercase tracking-wider text-editorial-text/60 font-semibold">Bespoke Structural requests / Woodgrain preferences</label>
                <textarea
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g. Requesting dense tiger stripe patterns on the headboard slab face. Ensure wax buffing is double-applied for Hyderabad heat durability."
                  className="w-full bg-[#FAF8F5] border border-editorial-text/20 text-xs px-3 py-2 text-editorial-text focus:outline-none focus:border-editorial-text placeholder-editorial-text/25 h-16 resize-none"
                />
              </div>
            </div>

            {/* Timber Swapper Custom Control */}
            <div className="space-y-3">
              <label className="block text-[11px] uppercase tracking-widest text-editorial-text/60 font-bold">
                Hardwood Core Material Selections & Natural Woodgrain
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TIMBER_CORES.map((timber) => {
                  // Determine custom gradient simulation representing real woodgrain core tones
                  let swatchGradient = "";
                  let physicalGrainLabel = "";
                  if (timber.id === "solid_sheesham") {
                    swatchGradient = "bg-[#4a2e1e] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#5a3622] via-[#3d2314] to-[#201007]";
                    physicalGrainLabel = "Deep Red-Amber Tiger Grain";
                  } else if (timber.id === "american_walnut") {
                    swatchGradient = "bg-[#2f221c] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#32231b] via-[#211511] to-[#0f0705]";
                    physicalGrainLabel = "Espresso Walnut Swirl";
                  } else {
                    swatchGradient = "bg-[#9c7546] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#b88c56] via-[#856034] to-[#593d1a]";
                    physicalGrainLabel = "Muted Honey Oil Stripe";
                  }

                  return (
                    <button
                      key={timber.id}
                      onClick={() => setSelectedWood(timber)}
                      className={`flex flex-col text-left p-4 border transition-all rounded-none relative group ${
                        selectedWood.id === timber.id
                          ? "border-editorial-text bg-editorial-stone/65 ring-1 ring-editorial-text"
                          : "border-editorial-text/10 hover:border-editorial-text/40 bg-editorial-bg"
                      }`}
                    >
                      {/* Interactive visual wood grain simulator indicator pin */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-8 h-8 rounded-full border border-editorial-text/20 ${swatchGradient} relative overflow-hidden shrink-0`}>
                          <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(45deg,_transparent,_transparent_2px,_rgba(255,255,255,0.08)_2px,_rgba(255,255,255,0.08)_4px)]" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-bold text-editorial-text">{timber.name}</span>
                          <span className="text-[9px] text-[#8b7e66] font-medium leading-none">{physicalGrainLabel}</span>
                        </div>
                      </div>

                      <span className="text-[9px] text-editorial-accent font-mono tracking-wider italic mb-2 leading-none">{timber.scientificName}</span>
                      
                      <span className="text-[10px] text-editorial-text font-bold font-mono border-t border-editorial-text/10 pt-2 w-full mt-auto flex justify-between">
                        <span>Base Price:</span>
                        <span>{formatPrice(timber.basePriceUSD)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Surface Polish Section */}
            <div className="space-y-3">
              <label className="block text-[11px] uppercase tracking-widest text-editorial-text/60 font-bold">
                Surface Polish Lacquer Regime & Sheen Highlight
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {POLISH_FINISHES.map((finish) => {
                  let sheenVisual = "";
                  if (finish.id === "matte_rubbed") {
                    sheenVisual = "bg-editorial-gray/80 border-dashed"; // Velvet, matte profile
                  } else if (finish.id === "burnished_wax") {
                    sheenVisual = "bg-gradient-to-tr from-[#9c8e70] to-[#E5E1D8] border-[#8b7e66]/40"; // Satiny bronze sheen
                  } else {
                    sheenVisual = "bg-gradient-to-br from-white via-amber-100 to-[#1A1A1A] shimmer-gloss ring-1 ring-white/10"; // Mirror reflect shiny
                  }

                  return (
                    <button
                      key={finish.id}
                      onClick={() => setSelectedPolish(finish)}
                      className={`flex flex-col text-left p-4 border transition-all rounded-none relative ${
                        selectedPolish.id === finish.id
                          ? "border-editorial-text bg-editorial-stone/65 ring-1 ring-editorial-text"
                          : "border-editorial-text/10 hover:border-editorial-text/40 bg-editorial-bg"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-6 h-6 rounded-full border border-editorial-text/20 shrink-0 relative overflow-hidden ${sheenVisual}`}>
                          {finish.id === "mirror_polish" && (
                            <div className="absolute inset-x-0 top-1/2 h-1 bg-white/45 rotate-45 transform -translate-y-1/2" />
                          )}
                        </div>
                        <span className="font-serif font-bold text-xs text-editorial-text leading-tight">{finish.name}</span>
                      </div>
                      
                      <div className="text-[9px] text-[#8b7e66] font-medium leading-normal mb-2 mb-3 line-clamp-2 h-6">
                        {finish.description}
                      </div>

                      <div className="flex items-center justify-between text-[9px] font-mono tracking-wider font-semibold uppercase text-editorial-text/60 mt-auto border-t border-editorial-text/10 pt-2 w-full">
                        <span>Rate Factor:</span>
                        <span className="text-editorial-text font-bold">x {finish.priceFactor}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Dimension Control */}
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <label className="block text-[11px] uppercase tracking-widest text-editorial-text/60 font-bold">
                  Bespoke Dimensions Calibration (In Feet)
                </label>
                <span className="text-xs font-mono font-bold text-editorial-accent bg-editorial-stone px-2 py-1">
                  Total Area: {Math.round(dimensionWidth * dimensionLength * 100) / 100} Sq.Ft
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Width Selector */}
                <div className="space-y-2 bg-editorial-bg p-4 border border-editorial-text/10">
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-editorial-text">
                    <span>Target Width</span>
                    <span className="font-mono text-editorial-accent font-bold">{dimensionWidth} Feet</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="12"
                    step="0.5"
                    value={dimensionWidth}
                    onChange={(e) => setDimensionWidth(parseFloat(e.target.value))}
                    className="w-full h-1.5 accent-editorial-accent bg-editorial-gray cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-editorial-text/40 font-bold">
                    <span>3.0 FT (Accent)</span>
                    <span>12.0 FT (Extra Massive)</span>
                  </div>
                </div>

                {/* Length Selector */}
                <div className="space-y-2 bg-editorial-bg p-4 border border-editorial-text/10">
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-editorial-text">
                    <span>Target Length</span>
                    <span className="font-mono text-editorial-accent font-bold">{dimensionLength} Feet</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="14"
                    step="0.5"
                    value={dimensionLength}
                    onChange={(e) => setDimensionLength(parseFloat(e.target.value))}
                    className="w-full h-1.5 accent-editorial-accent bg-editorial-gray cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-editorial-text/40 font-bold">
                    <span>4.0 FT</span>
                    <span>14.0 FT (Imperial Boardroom)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Upholstery Block */}
            <div className="space-y-4 pt-2">
              <button
                onClick={() => setUseUpholstery(!useUpholstery)}
                className="flex items-center gap-3 py-1 text-left focus:outline-none group cursor-pointer"
              >
                <div className={`w-5 h-5 flex items-center justify-center border ${
                  useUpholstery ? "border-editorial-text bg-[#1A1A1A] text-white" : "border-editorial-text/20 bg-editorial-bg"
                }`}>
                  {useUpholstery && <CheckSquare className="w-4 h-4 text-white" />}
                </div>
                <span className="text-xs uppercase tracking-widest font-bold text-editorial-text/85 group-hover:text-editorial-accent transition-colors">
                  Add Premium Linen Cushion Upholstery Support
                </span>
              </button>

              {useUpholstery && (
                <div className="p-4 bg-editorial-bg border border-editorial-text/20 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {UPHOLSTERY_TEXTILES.map((textile) => (
                    <button
                      key={textile.id}
                      onClick={() => setSelectedTextile(textile)}
                      className={`p-3 text-left border transition-all ${
                        selectedTextile.id === textile.id
                          ? "border-editorial-text bg-editorial-stone/40"
                          : "border-editorial-text/10 hover:border-editorial-text/30"
                      }`}
                    >
                      <span className="block font-bold text-xs text-editorial-text">{textile.name}</span>
                      <span className="text-[9px] text-editorial-accent uppercase font-semibold block mt-0.5">{textile.tactileFeel}</span>
                      <span className="text-[8px] opacity-60 block mt-2 font-mono">{textile.density}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Value Board Output Panel */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Direct Pricing Summary */}
            <div className="bg-[#1A1A1A] text-[#FCFAF7] p-6 sm:p-8 shadow-none border border-editorial-text/30 relative rounded-none">
              <span className="text-[9px] tracking-widest text-[#8b7e66] uppercase font-bold block mb-1">
                Central Invoice Spec Draft
              </span>
              <h4 className="font-serif text-3xl font-bold tracking-tight">
                Commercial Ledger Valuation
              </h4>

              <div className="mt-6 space-y-4 border-t border-[#FCFAF7]/10 pt-4 text-xs font-sans">
                <div className="flex justify-between">
                  <span className="opacity-70">Core Timber Selected:</span>
                  <span className="font-bold text-[#8b7e66]">{selectedWood.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Configured Dimensions:</span>
                  <span className="font-semibold font-mono">{dimensionWidth} FT x {dimensionLength} FT</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Surface polish coating:</span>
                  <span className="font-semibold">{selectedPolish.name}</span>
                </div>
                {useUpholstery && (
                  <div className="flex justify-between">
                    <span className="opacity-70">Cushion Textile weave:</span>
                    <span className="font-semibold text-[#8b7e66]">{selectedTextile.name}</span>
                  </div>
                )}
                
                <div className="flex justify-between items-center pt-4 border-t border-[#FCFAF7]/10">
                  <span className="text-[10px] tracking-wider uppercase opacity-60">Estimated Blueprint Price</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-mono text-[#FCFAF7]">
                      {formatPrice(finalUSD)}
                    </span>
                    <span className="block text-[9px] opacity-50 mt-0.5 uppercase tracking-widest">
                      Converted via global currency node • {activeCurrency.code}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <button
                    onClick={handleTransmitWhatsApp}
                    className="w-full bg-[#8b7e66] hover:bg-[#7a6f59] text-white py-3 text-xs tracking-[0.18em] font-bold uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Book Specification via WhatsApp
                  </button>
                  <button
                    onClick={handleSaveSpecToLedger}
                    className="w-full bg-[#FCFAF7] hover:bg-editorial-stone/40 text-editorial-text border border-editorial-text py-3 text-xs tracking-[0.18em] font-bold uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckSquare className="w-3.5 h-3.5" /> Save Specs to Project Ledger
                  </button>
                  <button
                    onClick={triggerMockTransmit}
                    className="w-full bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 py-2 text-[9px] tracking-[0.15em] uppercase transition-colors"
                  >
                    Refresh Showroom Quotation
                  </button>
                  
                  {transmitSuccess && (
                     <div className="p-3 bg-emerald-950/45 border border-emerald-500/30 text-emerald-400 text-[9px] uppercase font-mono tracking-wider text-center">
                        ✓ Order specifications updated and verified successfully.
                     </div>
                  )}
                </div>
              </div>
            </div>

            {/* Nature Resiliency & Craftsman's Guarantee Card */}
            <div className="bg-editorial-bg border border-editorial-text/20 p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-editorial-text/10 pb-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-editorial-text flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-editorial-accent" /> Nature-Grounded Resiliency Spec
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-editorial-stone/20 p-2.5 border border-editorial-text/5">
                  <span className="text-[9px] uppercase tracking-wider text-editorial-muted font-mono block">Cure Stage</span>
                  <span className="font-bold text-editorial-text block mt-1">100% Desiccated</span>
                  <span className="text-[8px] opacity-60 font-mono">Completed ({selectedWood.curingDays} Days matured seasoning)</span>
                </div>
                <div className="bg-editorial-stone/20 p-2.5 border border-editorial-text/5">
                  <span className="text-[9px] uppercase tracking-wider text-editorial-muted font-mono block">Grain Fibers</span>
                  <span className="font-bold text-editorial-text block mt-1">Tension Relieved</span>
                  <span className="text-[8px] opacity-60 font-mono font-sans">Zero twisting tendency verified</span>
                </div>
              </div>

              {/* VIP Video Request Form (Conversion Engine) */}
              <div className="bg-editorial-stone/30 p-4 border border-editorial-accent/20 space-y-2.5">
                <h5 className="font-serif text-sm font-bold text-editorial-text leading-tight">
                  Request High-Resolution Raw Slab Preview
                </h5>
                <p className="text-[10px] text-editorial-muted leading-relaxed font-light">
                  Aman will record high-resolution video streams of currently available raw live-edge slabs of <strong>{selectedWood.name}</strong> from our Hyderabad Autobahn Road seasoning yard. Select your specific raw wood slab characteristics before master artisanal carving begins.
                </p>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVideoRequested(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Enter WhatsApp # or Email"
                    className="flex-1 bg-editorial-bg border border-editorial-text/25 text-xs px-2.5 py-2 focus:outline-none focus:border-editorial-text placeholder-editorial-text/30"
                  />
                  <button
                    type="submit"
                    className="bg-[#1A1A1A] hover:bg-[#8b7e66] text-white text-[10px] uppercase tracking-wider font-bold px-3.5 py-2 transition-colors cursor-pointer"
                  >
                    Request Footage
                  </button>
                </form>

                {videoRequested && (
                  <div className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 p-2 text-center uppercase font-mono tracking-wider animate-pulse font-bold mt-1.5">
                    ✓ Request Received • Footage Key pending dispatch
                  </div>
                )}
              </div>
            </div>

            {/* Custom Design Specifications Sheet Presentation */}
            <div className="bg-[#FAF8F5] border border-editorial-text p-6 space-y-5 shadow-none relative rounded-none">
              <div className="absolute top-0 right-0 bg-[#8b7e66] text-white text-[8px] tracking-[0.2em] px-3 py-1 uppercase font-bold">
                Spec Active Form
              </div>

              <div className="border-b border-editorial-text/10 pb-3 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-[15px] font-bold text-editorial-text tracking-wide">
                    Bespoke Design Specifications
                  </h4>
                  <p className="text-[9px] text-[#8b7e66] uppercase tracking-widest font-bold font-mono mt-0.5">
                    Wood World Interiors • Shop #1, Hica Tower
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-xs">
                {/* Left: Client & Transit Metadata */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Customer/Firm Signatory
                    </span>
                    <span className="font-serif font-bold text-editorial-text text-sm block">
                      {customerName || "Anonymized Home Owner"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Signatory WhatsApp / Call
                    </span>
                    <span className="font-mono text-editorial-text block">
                      {customerContact || "Pending Contact No."}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Delivery Transit Area
                    </span>
                    <span className="font-semibold text-editorial-text block text-[11px]">
                      {deliveryDistrict}
                    </span>
                  </div>
                </div>

                {/* Right: Sourcing Specifications */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Heritage Template Item
                    </span>
                    <span className="font-bold text-editorial-text block text-[13px] leading-tight text-editorial-accent">
                      {customItemType}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Seasoned Hardwood Spec
                    </span>
                    <span className="font-semibold text-editorial-text block">
                      {selectedWood.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-editorial-text/45 font-bold block leading-none mb-1">
                      Artisanal Lacquer Polishing
                    </span>
                    <span className="font-semibold text-editorial-text block">
                      {selectedPolish.name} <span className="text-[9px] text-editorial-accent font-normal italic font-mono uppercase tracking-wider">({selectedPolish.sheenLevel || "Matte"})</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Specs parameters row: Dimensions and optional textiles */}
              <div className="py-3 border-t border-b border-editorial-text/10 bg-editorial-stone/20 px-3.5 flex flex-wrap justify-between items-center gap-3">
                <div className="text-[11px]">
                  <span className="text-[8px] uppercase tracking-widest text-[#8b7e66] font-bold block leading-none mb-0.5">Milling Volume Ratio</span>
                  <span className="font-bold text-editorial-text font-mono">
                    {dimensionWidth} FT × {dimensionLength} FT <span className="opacity-50 text-[10px] font-normal">({(dimensionWidth * dimensionLength).toFixed(1)} Sq. Ft.)</span>
                  </span>
                </div>
                {useUpholstery && (
                  <div className="text-[11px]">
                    <span className="text-[8px] uppercase tracking-widest text-[#8b7e66] font-bold block leading-none mb-0.5">Upholstery Textile</span>
                    <span className="font-bold text-editorial-accent uppercase font-mono">
                      {selectedTextile.name}
                    </span>
                  </div>
                )}
                <div className="text-right">
                  <span className="text-[8px] uppercase tracking-widest text-[#8b7e66] font-bold block leading-none mb-0.5">Formulation Total Price</span>
                  <span className="font-bold text-sm text-editorial-text font-mono">
                    {formatPrice(finalUSD)}
                  </span>
                </div>
              </div>

              {/* Special Directives */}
              {customNotes && (
                <div className="bg-editorial-stone/10 p-3 border-l-2 border-[#8b7e66] text-xs">
                  <span className="text-[8px] uppercase tracking-wider text-editorial-accent font-bold block mb-1">Custom Woodgrain Directives:</span>
                  <p className="text-editorial-muted italic leading-relaxed text-[11px] font-light">
                    "{customNotes}"
                  </p>
                </div>
              )}

              {/* Toggle-able JSON state disclosure for developer reference */}
              <div className="pt-2 border-t border-editorial-text/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setShowRawJson(!showRawJson)}
                  className="text-[9px] text-[#8b7e66] hover:text-editorial-text font-mono uppercase tracking-wider flex items-center justify-between cursor-pointer w-full"
                >
                  <span>{showRawJson ? "[-] Hide Specification Code Payload" : "[+] Show Specification Code Payload (JSON)"}</span>
                  <span className="bg-editorial-stone font-semibold px-2 py-0.5 text-[8px] rounded uppercase text-editorial-accent">Developer Schema</span>
                </button>

                {showRawJson && (
                  <pre className="text-[9px] text-editorial-text font-mono overflow-x-auto bg-editorial-stone/40 p-4 border border-editorial-text/15 whitespace-pre-wrap leading-tight max-h-48 opacity-90">
                    {jsonPayload}
                  </pre>
                )}
              </div>
            </div>

            {/* Client Specification Ledger Dashboard (CRM Module) */}
            <div className="bg-editorial-bg border-2 border-editorial-text p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-editorial-text/15 pb-2.5">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#8b7e66] leading-none mb-1">
                    Client Design Hub
                  </span>
                  <h6 className="font-serif text-sm font-bold text-editorial-text leading-none">
                    Active Specs Portfolio ({savedSpecs.length} Saved)
                  </h6>
                </div>
                <span className="text-[8px] font-mono uppercase bg-editorial-stone px-2 py-0.5 rounded text-editorial-accent font-extrabold select-none">
                  Your Design Board
                </span>
              </div>

              {savedSpecs.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-editorial-text/15 bg-editorial-stone/15 text-editorial-muted text-[11px] leading-relaxed">
                  No specifications registered in your local ledger yet.<br />
                  Configure items and click <strong className="font-bold">"Save Specs to Project Ledger"</strong> above to record live templates in browser memory.
                </div>
              ) : (
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {savedSpecs.map((spec) => (
                    <div 
                      key={spec.blueprintId}
                      className="p-3 bg-editorial-stone/30 border border-editorial-text/10 hover:border-editorial-text/40 transition-all flex flex-col gap-2 relative"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8px] font-mono font-bold text-editorial-accent uppercase px-1.5 py-0.5 bg-editorial-bg border border-editorial-accent/25">
                            {spec.blueprintId}
                          </span>
                          <span className="text-[9px] text-editorial-muted ml-2 font-mono">
                            {spec.dateSaved}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteSavedSpec(spec.blueprintId)}
                          className="text-[9px] text-red-700 hover:text-red-950 hover:underline font-mono uppercase tracking-wider cursor-pointer"
                          title="Delete Spec Sheet"
                        >
                          [ Dismiss ]
                        </button>
                      </div>

                      <div className="text-xs text-editorial-text">
                        <strong className="font-serif font-bold block text-sm">{spec.customItemType}</strong>
                        <div className="grid grid-cols-2 gap-1.5 text-[10.5px] text-editorial-muted mt-1 font-sans">
                          <div>
                            <span className="opacity-60 block text-[8px] uppercase font-bold tracking-wider leading-none">Cured Timber:</span>
                            <span className="font-medium text-editorial-text">{spec.selectedWoodName}</span>
                          </div>
                          <div>
                            <span className="opacity-60 block text-[8px] uppercase font-bold tracking-wider leading-none">Finish:</span>
                            <span className="font-medium text-editorial-text">{spec.selectedPolishName}</span>
                          </div>
                          <div>
                            <span className="opacity-60 block text-[8px] uppercase font-bold tracking-wider leading-none">Volume Dimensions:</span>
                            <span className="font-medium text-editorial-text">{spec.dimensions}</span>
                          </div>
                          <div>
                            <span className="opacity-60 block text-[8px] uppercase font-bold tracking-wider leading-none">Site District:</span>
                            <span className="font-medium text-editorial-text leading-tight">{spec.deliveryDistrict}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-editorial-text/10 mt-1 flex justify-between items-center bg-[#1A1A1A]/5 p-2 rounded-none">
                        <div className="flex flex-col">
                          <span className="text-[8px] uppercase text-editorial-muted leading-tight">Valuation:</span>
                          <span className="text-xs font-mono font-bold text-editorial-accent">{spec.priceFormatted}</span>
                        </div>

                        <button
                          onClick={() => {
                            const specSheetMessage = 
                              `🪵 *WOOD WORLD INTERIORS CENTRAL RECORD* (Saved Spec Ref) 🪵%0A` +
                              `========================================%0A` +
                              `*Spec Sheet Ref ID:* ${spec.blueprintId}%0A` +
                              `========================================%0A` +
                              `*Client/Firm Name:* ${spec.customerName}%0A` +
                              `*Target Location:* ${spec.deliveryDistrict}%0A` +
                              `*Item Family Template:* ${spec.customItemType}%0A` +
                              `*Seasoned Timber Core:* ${spec.selectedWoodName}%0A` +
                              `*Surface Finish Regime:* ${spec.selectedPolishName}%0A` +
                              `*Volume Weight Index:* ${spec.moistureIndex}%0A` +
                              `----------------------------------------%0A` +
                              `*Bespoke Confirmed Pricing:* ${spec.priceFormatted}%0A%0A` +
                              `Please process this saved layout specification immediately for our Hyderabad, Sindh workshop floor line.`;
                            const targetUrl = `https://wa.me/923390088458?text=${specSheetMessage}`;
                            window.open(targetUrl, "_blank");
                          }}
                          className="bg-[#8b7e66] hover:bg-[#7a6f59] text-white text-[9px] uppercase tracking-wider font-extrabold px-3 py-1.5 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          Dispatch Spec &rarr;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
