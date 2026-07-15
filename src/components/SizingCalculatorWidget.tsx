import React, { useState } from "react";
import { Ruler, Sparkles, Check } from "lucide-react";
import { PRODUCTS } from "../data";

export default function SizingCalculatorWidget() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [height, setHeight] = useState<number>(170); // cm
  const [weight, setWeight] = useState<number>(65); // kg
  const [calculating, setCalculating] = useState(false);
  const [calculationStep, setCalculationStep] = useState("");
  const [result, setResult] = useState<{
    size: string;
    fitNote: string;
    drapeConfidence: string;
  } | null>(null);

  const activeProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const handleCalculate = () => {
    setCalculating(true);
    setResult(null);
    
    // Simulate haute couture digital tailoring scan
    const steps = [
      "Securing architectural coordinates...",
      "Analyzing material fluid coefficient...",
      "Calculating posture & shoulder drape...",
      "Bespoke recommendation ready."
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setCalculationStep(step);
        if (idx === steps.length - 1) {
          // Perform logic
          let recommendedSize = "M";
          if (weight < 54) {
            recommendedSize = "XS";
          } else if (weight >= 54 && weight < 66) {
            recommendedSize = "S";
          } else if (weight >= 66 && weight < 80) {
            recommendedSize = "M";
          } else if (weight >= 80 && weight < 93) {
            recommendedSize = "L";
          } else {
            recommendedSize = "XL";
          }

          // Bound size to what's available
          if (!activeProduct.sizes.includes(recommendedSize)) {
            // Find closest available size
            const idealIdx = ["XS", "S", "M", "L", "XL"].indexOf(recommendedSize);
            let fallbackSize = activeProduct.sizes[0];
            let minDiff = 10;
            activeProduct.sizes.forEach((sz) => {
              const szIdx = ["XS", "S", "M", "L", "XL"].indexOf(sz);
              const diff = Math.abs(szIdx - idealIdx);
              if (diff < minDiff) {
                minDiff = diff;
                fallbackSize = sz;
              }
            });
            recommendedSize = fallbackSize;
          }

          let fitNote = "";
          let drapeConfidence = "98%";
          if (activeProduct.category === "Outerwear") {
            fitNote = `Given the double-faced heavy fleece construction of the ${activeProduct.name}, size ${recommendedSize} grants a magnificent relaxed structured shoulder with plenty of drape comfort.`;
            drapeConfidence = "97%";
          } else if (activeProduct.category === "Couture") {
            fitNote = `For our liquid creep silk bias cut, size ${recommendedSize} yields an optimal diagonal fall across your 170cm frame, leaving an elegant hand-finished sweep.`;
            drapeConfidence = "99%";
          } else {
            fitNote = `Size ${recommendedSize} ensures our signature hourglass shoulder padding is seated securely without restriction, emphasizing timeless silhouette control.`;
            drapeConfidence = "96%";
          }

          setResult({
            size: recommendedSize,
            fitNote: fitNote,
            drapeConfidence: drapeConfidence,
          });
          setCalculating(false);
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-gold/20 bg-charcoal/90 p-4 font-sans text-beige-warm shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
        <Ruler className="h-4 w-4 text-gold" />
        <span className="text-[10px] font-mono tracking-[0.2em] text-gold uppercase font-bold">Atelier Sizing Calibrator</span>
      </div>

      {!result && !calculating && (
        <div className="mt-3.5 space-y-3">
          {/* Product Select */}
          <div>
            <label className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">Select Garment</label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full rounded border border-white/10 bg-obsidian px-2 py-1 text-xs text-beige-warm focus:border-gold/35 focus:outline-none cursor-pointer"
            >
              {PRODUCTS.map((prod) => (
                <option key={prod.id} value={prod.id} className="bg-charcoal text-beige-warm">
                  {prod.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {/* Height input */}
            <div>
              <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">
                <span>Height</span>
                <span className="text-gold font-bold">{height} cm</span>
              </div>
              <input
                type="range"
                min="145"
                max="205"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-gold bg-white/10 h-[2px] cursor-pointer"
              />
            </div>

            {/* Weight input */}
            <div>
              <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">
                <span>Weight</span>
                <span className="text-gold font-bold">{weight} kg</span>
              </div>
              <input
                type="range"
                min="40"
                max="120"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-gold bg-white/10 h-[2px] cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleCalculate}
            className="w-full mt-2 bg-gold hover:bg-beige-warm text-obsidian text-[10px] uppercase tracking-widest font-bold py-2 rounded transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="h-3 w-3" />
            Analyze Fitting Bio-Metrics
          </button>
        </div>
      )}

      {/* Calculating overlay */}
      {calculating && (
        <div className="mt-8 mb-6 flex flex-col items-center justify-center space-y-3.5 text-center">
          <div className="relative flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/20 border-t-gold" />
            <Sparkles className="absolute h-3 w-3 text-gold animate-pulse" />
          </div>
          <p className="text-[10px] font-mono tracking-widest text-gold uppercase animate-pulse">{calculationStep}</p>
        </div>
      )}

      {/* Result presentation */}
      {result && (
        <div className="mt-3.5 space-y-3">
          <div className="rounded border border-gold/10 bg-obsidian px-3.5 py-3 text-center relative overflow-hidden">
            <span className="absolute -top-1 -right-1 text-[7px] font-mono tracking-widest text-gold/20 font-extrabold uppercase">NEBAS DESIGN CERTIFIED</span>
            <span className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase">RECOMMENDED EXTRAVAGANT SIZE</span>
            <span className="block text-4xl font-serif font-light text-gold my-1.5">{result.size}</span>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-gold/15 text-[8.5px] font-mono text-gold tracking-widest uppercase">
              <Check className="h-2.5 w-2.5" />
              Fit Confidence: {result.drapeConfidence}
            </div>
          </div>

          <p className="text-[11px] text-beige-warm/80 leading-relaxed italic border-l-2 border-gold/30 pl-3">
            "{result.fitNote}"
          </p>

          <button
            onClick={() => {
              setResult(null);
            }}
            className="w-full border border-white/10 hover:border-gold/30 text-beige-warm/60 hover:text-beige-warm text-[8.5px] uppercase tracking-wider py-1.5 rounded transition cursor-pointer font-mono"
          >
            Reset Calibrator Parameters
          </button>
        </div>
      )}
    </div>
  );
}
