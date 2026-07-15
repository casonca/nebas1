import React, { useState } from "react";
import { Scissors, ShieldCheck, Heart } from "lucide-react";

interface FiberProfile {
  name: string;
  mill: string;
  composition: string;
  washCare: string;
  brushAdvice: string;
  storageRule: string;
}

const FABRICS_DIRECTORY: Record<string, FiberProfile> = {
  silk: {
    name: "Mulberry Crepe Silk",
    mill: "Kyoto Family Looms, Japan",
    composition: "100% Organic Heavyweight Crepe",
    washCare: "Silicon-solvent dry clean only. Strictly avoid industrial chemicals or water contacts to preserve vital silk albumen.",
    brushAdvice: "Iron at cool temperatures always on reverse, sandwiched between defensive heavy linen sheets to maintain non-reflective luster.",
    storageRule: "Hang broad-shouldered padded silk hangers in zero-humid dark wardrobes. Envelop in breathable pure cotton bags."
  },
  wool: {
    name: "Double-Faced Virgin Wool",
    mill: "Biella Historical Mills, Italy",
    composition: "95% Virgin Fleece, 5% Clean Silk Thread",
    washCare: "Restorative dry clean once per season. Small spot-cleaning should be performed with local damp wool sponges.",
    brushAdvice: "Gently run soft-haired horsehair garment brushes from collar to base to elevate nap fibers and unlock virgin wool cashmere breathability.",
    storageRule: "Do not fold raw drape jackets. Rest comfortably on wide contoured cedar hangers to repel dampness and keep natural shoulder structure."
  },
  mohair: {
    name: "Hourglass Mohair Weave",
    mill: "Biella Sartorial Textile Mills, Italy",
    composition: "70% Virgin Wool, 30% Premium Kid Mohair",
    washCare: "Professional dry clean only. Air-ventilate garments freely over night out of direct solar rays to refresh natural fibers.",
    brushAdvice: "Use a specialized cashmere brush to gently maintain the dense, lustrous high-nap texture of the mohair wool blend.",
    storageRule: "Store in cool rooms with cedar wood blocks or lavender blossoms. Never store in synthetic vinyl bags."
  },
  cotton: {
    name: "Giza Technical Cotton",
    mill: "Gifu Weaving Centre, Japan",
    composition: "100% Giza Cotton with Matte Water Repellant",
    washCare: "Soft wash on cold water temperatures. Turn interior-side out and select gentle wash speed loops.",
    brushAdvice: "Hang immediately out of cycle. Iron on warm cotton setting with subtle vapor steam to straighten storm flaps.",
    storageRule: "Hang at standard room-temperature closets. To maintain wind-proof finishes, ensure garment is fully air-dried before storing."
  }
};

export default function FabricCareWidget() {
  const [selectedKey, setSelectedKey] = useState<"silk" | "wool" | "mohair" | "cotton">("silk");
  const activeFiber = FABRICS_DIRECTORY[selectedKey];

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-gold/20 bg-charcoal/90 p-4 font-sans text-beige-warm shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
        <Scissors className="h-4 w-4 text-gold" />
        <span className="text-[10px] font-mono tracking-[0.2em] text-gold uppercase font-bold">Atelier Care & Heritage Directory</span>
      </div>

      {/* Tabs Selector list */}
      <div className="mt-3.5 flex border-b border-white/5 pb-2 overflow-x-auto no-scrollbar gap-1.5">
        {(Object.keys(FABRICS_DIRECTORY) as Array<"silk" | "wool" | "mohair" | "cotton">).map((key) => {
          const isActive = selectedKey === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedKey(key)}
              className={`px-3 py-1 text-[9px] font-mono tracking-widest uppercase transition-colors rounded cursor-pointer ${
                isActive 
                  ? "bg-gold text-obsidian font-bold" 
                  : "bg-obsidian/40 text-beige-warm/40 hover:text-beige-warm/80 border border-white/5"
              }`}
            >
              {key}
            </button>
          );
        })}
      </div>

      {/* Fiber Detail presentation card */}
      <div className="mt-4.5 space-y-3 font-sans">
        <div>
          <span className="block text-[8px] font-mono tracking-widest text-[#dfd5c6]/40 uppercase">WEFT DEFINITION</span>
          <span className="block font-serif text-sm font-normal text-gold leading-tight mt-0.5">{activeFiber.name}</span>
          <span className="block text-[9px] font-mono tracking-wider text-beige-warm/60 mt-1">Origin: {activeFiber.mill} • {activeFiber.composition}</span>
        </div>

        <div className="border-t border-white/5 pt-3 space-y-3.5 text-[11px] leading-relaxed text-beige-warm/80">
          <div>
            <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-gold/80 uppercase tracking-widest font-bold mb-1">
              <ShieldCheck className="h-3 w-3 text-gold" />
              Sartorial Cleansing protocol
            </div>
            <p>{activeFiber.washCare}</p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-gold/80 uppercase tracking-widest font-bold mb-1">
              <Scissors className="h-3 w-3 text-gold" />
              Brushing & Ironing etiquette
            </div>
            <p>{activeFiber.brushAdvice}</p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-gold/80 uppercase tracking-widest font-bold mb-1">
              <Heart className="h-3 w-3 text-gold" />
              Archiving & Season storage
            </div>
            <p>{activeFiber.storageRule}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
