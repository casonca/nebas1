import { Product, BrandChapter, LookbookSlide, FabricCraft } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "nb-01",
    name: "L'Avant-Garde Drape Coat",
    price: 3450,
    category: "Outerwear",
    description: "A masterclass in contemporary silhouettes. Tailored from premium bespoke double-faced wool fleece, this coat features an asymmetric structured overlay and elements of architectural drapery.",
    colorName: "Obsidian Charcoal",
    colorHex: "#2b2a29",
    backgroundColor: "rgba(18, 18, 20, 0.95)", // dark charcoal lighting
    imageUrl: "/src/assets/images/nebas_hero_suit_1781665571572.jpg",
    details: [
      "95% Virgin Wool, 5% Pure Silk",
      "Sartorial hand-stitched borders",
      "Asymmetric double-breasted closure",
      "Designed in Tokyo, Tailored in Milan"
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "nb-02",
    name: "Liquid Silk Champagne Gown",
    price: 4200,
    category: "Couture",
    description: "Artistry in movement. Crafted from fluid heavy crepe silk, this floor-grazing gown exhibits fine diagonal gathering that cascades into a magnificent hand-finished train.",
    colorName: "Champagne Gold",
    colorHex: "#e3cfb3",
    backgroundColor: "rgba(28, 23, 15, 0.95)", // champagne ambient light
    imageUrl: "/src/assets/images/nebas_draped_silk_1781665586539.jpg",
    details: [
      "100% Heavy Mulberry Crepe Silk",
      "Hand-draped bias cut",
      "Invisible zip closure at spinal seam",
      "Finished with hand-rolled hems"
    ],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "nb-03",
    name: "Architectural Tailored Blazer",
    price: 2150,
    category: "Sartorial",
    description: "Honoring traditional high-fashion shoulder structures. This hourglass double-breasted blazer uses an exquisite weave of wool-mohair fabric to command form and timeless elegance.",
    colorName: "Raw Umber Beige",
    colorHex: "#c5b399",
    backgroundColor: "rgba(30, 26, 21, 0.95)", // warm warm grey lighting
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80",
    details: [
      "70% Wool, 30% Kid Mohair",
      "Satin jacquard interior lining",
      "Sculpted structural shoulder padding",
      "Genuine horn-carved signature buttons"
    ],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "nb-04",
    name: "Symmetric Obsidian Trench",
    price: 2850,
    category: "Outerwear",
    description: "Defying transient weather and fleeting trends. This structured trench coat is treated with a luxurious matte water-resistant coating, featuring custom storm flaps and leather accents.",
    colorName: "Ebonized Black",
    colorHex: "#0a0a0a",
    backgroundColor: "rgba(10, 10, 10, 0.98)", // pure black darkness
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80",
    details: [
      "100% Giza Cotton with technical treatment",
      "Hand-finished calf leather belt buckles",
      "Double back-vent for structured movement",
      "Laser-etched metal hardware accents"
    ],
    sizes: ["XS", "S", "M", "L", "XL"]
  }
];

export const BRAND_CHAPTERS: BrandChapter[] = [
  {
    id: "ch-1",
    year: "EST. 2024",
    title: "Origins of Silence",
    heading: "Designing beyond the noise of transient trends.",
    paragraphs: [
      "NEBAS was born in the pursuit of architectural quietude. We believe garment design is an exercise in restraint—stripping away visual clutter until only absolute form and structural truth remain.",
      "Every curve, lapel, and spinal line is carefully debated across our ateliers, yielding clothing that doesn't demand attention, but naturally commands it."
    ],
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80"
  },
  {
    id: "ch-2",
    year: "THE ATELIER",
    title: "Sensory Honesty",
    heading: "Materials that define real luxury.",
    paragraphs: [
      "To touch our fabrics is to feel centuries of generational textile craft. We source exclusively from family-run mills in the Biella province of Italy and the historical Gifu prefecture of Japan.",
      "Our fibers are spun slowly, maintaining their organic oils and natural resilience. This meticulous cycle produces textiles that shift and shape themselves to the wearer’s body over decades."
    ],
    imageUrl: "/src/assets/images/nebas_fabric_macro_1781665599580.jpg"
  }
];

export const LOOKBOOK_SLIDES: LookbookSlide[] = [
  {
    id: "lb-01",
    title: "The Chiaroscuro Form",
    subtitle: "Autumn Winter Prelude",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&auto=format&fit=crop&q=80",
    year: "2026/27",
    layoutType: "left"
  },
  {
    id: "lb-02",
    title: "Draped Equilibrium",
    subtitle: "Structural Resonance",
    imageUrl: "/src/assets/images/nebas_draped_silk_1781665586539.jpg",
    year: "2026/27",
    layoutType: "right"
  },
  {
    id: "lb-03",
    title: "Monolithic Shadows",
    subtitle: "High Collar Silhouette",
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop&q=80",
    year: "2026/27",
    layoutType: "center"
  }
];

export const FABRIC_CRAFTS: FabricCraft[] = [
  {
    id: "fc-01",
    title: "Organic Silk Crepe Hand-Weaving",
    type: "Atelier Artistry",
    description: "Woven on non-motorized looms to avoid breaking the delicate raw silk proteins, preserving an irreplaceable granular texture and giving the cloth its heavy, sculptural drape.",
    macroUrl: "/src/assets/images/nebas_fabric_macro_1781665599580.jpg",
    properties: [
      { label: "Spin Technique", value: "S-Twist High Density" },
      { label: "Mill Location", value: "Kyoto, Japan" },
      { label: "Drape Rate", value: "Excellent Fluid Inertia" }
    ]
  },
  {
    id: "fc-02",
    title: "Sartorial Double-Faced Virgin Wool",
    type: "Textile Engineering",
    description: "Two premium layers of wool-fiber fleece bound naturally using a microscopic silk thread. Warm, incredibly structural, yet remarkably lightweight and breathable for year-round comfort.",
    macroUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
    properties: [
      { label: "Fiber Count", value: "Super 150s Fleece" },
      { label: "Mill Location", value: "Biella, Italy" },
      { label: "Thermal Rating", value: "Adaptive Microclimate" }
    ]
  }
];
