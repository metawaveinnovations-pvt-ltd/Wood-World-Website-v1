export interface TimberCore {
  id: string;
  name: string;
  scientificName: string;
  hardness: string;
  grainPattern: string;
  warranty: string;
  basePriceUSD: number;
  origin: string;
  curingDays: number;
  highlight: string;
  careTip: string;
  recommendedPolish: string;
}

export interface PolishFinish {
  id: string;
  name: string;
  description: string;
  sheenLevel: string;
  durability: string;
  priceFactor: number;
}

export interface UpholsteryTextile {
  id: string;
  name: string;
  origin: string;
  density: string;
  tactileFeel: string;
  priceFactor: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "bedroom" | "dining" | "living" | "bespoke";
  image: string;
  description: string;
  moistureTarget: string;
  timbers: string[];
  dimensions: string;
  jointType: string;
  priceUSD: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export interface ExchangeRate {
  code: string;
  symbol: string;
  name: string;
  rateToUSD: number;
}

export const TIMBER_CORES: TimberCore[] = [
  {
    id: "solid_sheesham",
    name: "Indian Sheesham",
    scientificName: "Premium Sindh Rosewood (Golden-Amber)",
    hardness: "Extra High Density Hardwood",
    grainPattern: "Intense, Interlocking Multi-toned",
    warranty: "Guaranteed Generational (25+ Years)",
    basePriceUSD: 1450,
    origin: "Sindh River Basin Woodlands",
    curingDays: 120,
    highlight: "Naturally resistant to wood-boring creep. Perfect for solid structural framing.",
    careTip: "An annual application of organic gold wax maintains its warm amber undertone.",
    recommendedPolish: "Matte Polyurethane Hand-Rubbed"
  },
  {
    id: "american_walnut",
    name: "American Black Walnut",
    scientificName: "High-Grade Dark Walnut (Cocoa Espresso)",
    hardness: "High-Density Lustrous Fine Wood",
    grainPattern: "Straight, Swirling Burled Accents",
    warranty: "Lifetime Structural Integrity",
    basePriceUSD: 2100,
    origin: "Appalachian Sustainable Reserves",
    curingDays: 95,
    highlight: "Unrivaled deep cocoa hues. Slices beautifully for live-edge artistic panels.",
    careTip: "Keep away from humid high-alkali floor solutions to prevent surface discoloration.",
    recommendedPolish: "Organic Beeswax Satin Rub"
  },
  {
    id: "premium_teak",
    name: "Seasoned Premium Teak",
    scientificName: "Super-Grade Seasoned Teak (Waterproof Gold)",
    hardness: "High Oil Content Weatherproof Hardwood",
    grainPattern: "Uniform, Muted Striped Gold",
    warranty: "30 Years Water & Insect Immunity",
    basePriceUSD: 2450,
    origin: "Acreage Wet Fields",
    curingDays: 150,
    highlight: "Dense natural oil repels moisture perfectly. Does not contract or swell.",
    careTip: "Best wiped clean with simple lint-free dry wool cloths. Avoid volatile alcohols.",
    recommendedPolish: "High-Gloss Mirror Polish"
  }
];

export const POLISH_FINISHES: PolishFinish[] = [
  {
    id: "matte_rubbed",
    name: "Matte Organic Poly-rub",
    description: "Sanded to 800-grit success to feel the organic grains and ridges without a heavy layer of plastic coating.",
    sheenLevel: "No Sheen (Pure Matte)",
    durability: "Excellent Scratch Resistance",
    priceFactor: 1.0
  },
  {
    id: "burnished_wax",
    name: "Burnished Natural Satin Wax",
    description: "Multi-layered beeswax infused heat-rub. Gives an elegant old-world museum sheen that ages beautifully.",
    sheenLevel: "Satin Elegance (15% Sheen)",
    durability: "Medium (Requires annual re-waxing)",
    priceFactor: 1.15
  },
  {
    id: "mirror_polish",
    name: "High-Gloss Premium Lacquer",
    description: "Baked mirror glaze providing dramatic highlights. Deepens the biological three-dimensional contrast of the wood grains.",
    sheenLevel: "Glass Mirror (90% Sheen)",
    durability: "Ultra Durable & Spill Proof",
    priceFactor: 1.25
  }
];

export const UPHOLSTERY_TEXTILES: UpholsteryTextile[] = [
  {
    id: "boucle_ivory",
    name: "Oatmeal Ivory Bouclé",
    origin: "Belgian Fine Weaves",
    density: "Heavy Commercial Grade (80k Martindale)",
    tactileFeel: "Soft Cozy Loop Texture",
    priceFactor: 1.0
  },
  {
    id: "velvet_emerald",
    name: "Imperial Emerald Velvet",
    origin: "Italian Milan Looms",
    density: "Plush High Density (100k Martindale)",
    tactileFeel: "Sheared Silk Satin Pile",
    priceFactor: 1.2
  },
  {
    id: "linen_coarse",
    name: "Stonewashed Slate Linen",
    origin: "French Normandy Fibers",
    density: "Light Breathable (40k Martindale)",
    tactileFeel: "Organic Casual Flax Slub",
    priceFactor: 1.1
  }
];

export const EXCHANGE_RATES: ExchangeRate[] = [
  { code: "PKR", symbol: "Rs.", name: "Pakistani Rupee", rateToUSD: 278 },
  { code: "USD", symbol: "$", name: "US Dollar", rateToUSD: 1 },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan", rateToUSD: 7.24 }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "portfolio-bedset-01",
    title: "The Emperor Panel Suite",
    category: "bedroom",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    description: "An absolute masterclass in bedroom luxury and craft. Built from seasoned Sheesham frames with floating shadow lines, padded cushion backboard, and customized dual side niches.",
    moistureTarget: "< 8.2% moisture seasoned",
    timbers: ["Indian Sheesham", "Ash Wood Accent"],
    dimensions: "7.5 x 8.0 Feet (Height: 4.5 ft)",
    jointType: "Hidden Mortise-and-Tenon Corner Anchoring",
    priceUSD: 2850
  },
  {
    id: "portfolio-dining-01",
    title: "The Imperial Hand-Rubbed slab Table",
    category: "dining",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
    description: "Crafted from a solid massive slab of American Black Walnut. Exposes gorgeous burling contours on raw live edges, mounted on double-pedestal timber columns.",
    moistureTarget: "< 7.5% Appalachian standard",
    timbers: ["American Black Walnut"],
    dimensions: "8.0 x 3.5 Feet (Thick: 3.2 Inches)",
    jointType: "Through-Tenon Jointing with Oak Dowels",
    priceUSD: 3600
  },
  {
    id: "portfolio-console-01",
    title: "The Fluted Satin Console Sideboard",
    category: "living",
    image: "https://images.unsplash.com/photo-1601084881623-cef5a7de343a?auto=format&fit=crop&w=1200&q=80",
    description: "Highly intricate multi-column fluted front drawers. Complete with inner dust panels, soft German slow-close runners, and floating metallic leg joints.",
    moistureTarget: "< 8.0% humidity resistant",
    timbers: ["American Black Walnut", "French Ash Wood"],
    dimensions: "6.5 x 1.8 Feet (Height: 2.8 ft)",
    jointType: "Mitred Box Joint & Doweled Drawer Runners",
    priceUSD: 1950
  },
  {
    id: "portfolio-lounge-01",
    title: "The Royal Autobahn Accent Settee",
    category: "bespoke",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
    description: "An editorial statement lounger featuring hand-carved solid Teak contours, upholstered in fine Oatmeal Bouclé, designed for the physical weight and luxury appeal of signature libraries.",
    moistureTarget: "< 8.5% seasoned teak base",
    timbers: ["Seasoned Premium Teak"],
    dimensions: "5.5 x 2.4 Feet (Height: 3.0 ft)",
    jointType: "Hand-Carved Bridle Joint & Webbed Support",
    priceUSD: 1650
  },
  {
    id: "portfolio-wardrobe-01",
    title: "The High-End Architectural Armoire",
    category: "bedroom",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
    description: "Floor-to-ceiling customized cabinetry suite featuring integrated warm sensory LEDs, leather-lined drawer beds, and multi-paned clear walnut frame doors.",
    moistureTarget: "< 7.9% internal casing stability",
    timbers: ["American Black Walnut", "Seasoned Premium Teak"],
    dimensions: "8.0 x 6.5 Feet (Depth: 2.2 ft)",
    jointType: "Scribe Joinery with Anchored Metal Brackets",
    priceUSD: 4900
  },
  {
    id: "portfolio-credenza-02",
    title: "The Hyderabad Guild Dining Sideboard",
    category: "dining",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
    description: "Custom brass inlay running along biological woodgrain lines. Built with massive Sheesham frame cores to carry heavy glasswares without deflection.",
    moistureTarget: "< 8.1% showroom grade",
    timbers: ["Indian Sheesham"],
    dimensions: "7.0 x 1.9 Feet (Height: 3.2 ft)",
    jointType: "Mortise Stub-Tenon Framework with Brass Anchors",
    priceUSD: 2300
  }
];
