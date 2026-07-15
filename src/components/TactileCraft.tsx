import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FABRIC_CRAFTS } from "../data";
import { Sparkles, ZoomIn, Compass, Landmark, Scissors } from "lucide-react";

export default function TactileCraft() {
  const [activeCraftIndex, setActiveCraftIndex] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const activeCraft = FABRIC_CRAFTS[activeCraftIndex];

  // Handle cursor positioning within the canvas to create a luxurious lens tracking highlight
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  return (
    <div className="w-full text-beige-warm py-20 px-6 sm:px-12 bg-charcoal/30 border-y border-white/5 relative overflow-hidden">
      
      {/* Background spotlights */}
      <div className="absolute top-[20%] left-[-10%] h-[350px] w-[350px] ambient-glow-beige pointer-events-none rounded-full" />
      <div className="absolute bottom-[10%] right-[-10%] h-[350px] w-[350px] ambient-glow-gold pointer-events-none rounded-full" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Section title */}
        <div className="text-center sm:text-left mb-16 space-y-3 max-w-xl">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 04 — The Techne</span>
          <h2 className="font-serif text-3xl sm:text-4.5xl font-light tracking-wider leading-tight text-beige-warm">
             The Tactile Craft
          </h2>
          <p className="text-xs text-beige-warm/40 leading-relaxed font-sans">
            Our fabrics don't just dress the body—they communicate with it. Experience macro weave details and organic Italian and Japanese fiber mechanics.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center sm:justify-start gap-4 mb-10 border-b border-white/5 pb-4 font-serif">
          {FABRIC_CRAFTS.map((craft, idx) => (
            <button
              key={craft.id}
              onClick={() => {
                setActiveCraftIndex(idx);
                setZoomScale(1);
              }}
              className={`pb-3 text-sm tracking-wider uppercase transition-all relative cursor-pointer ${
                activeCraftIndex === idx 
                  ? "text-gold font-medium" 
                  : "text-beige-warm/30 hover:text-beige-warm/60"
              }`}
            >
              {craft.title.split(" ")[0]} Weave
              {activeCraftIndex === idx && (
                <motion.div
                  layoutId="activeCraftLine"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tactile Split Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive magnifying lens image box */}
          <div className="md:col-span-12 lg:col-span-6 space-y-4">
            <span className="text-[9px] uppercase tracking-widest text-gold/60 font-mono flex items-center gap-2">
              <ZoomIn className="h-3.5 w-3.5" />
              Interactive Tactile Lens (Hover mouse to magnify threads)
            </span>
            
            {/* The canvas/container card */}
            <div 
              className="relative aspect-4/3 w-full rounded-2xl border border-white/10 bg-obsidian overflow-hidden cursor-crosshair group shadow-2xl"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => {
                setIsHovered(true);
                setZoomScale(1.85);
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setZoomScale(1);
              }}
            >
              {/* Underlying Image */}
              <motion.img
                src={activeCraft.macroUrl}
                alt={activeCraft.title}
                className="h-full w-full object-cover select-none"
                referrerPolicy="no-referrer"
                animate={{
                  scale: zoomScale,
                  transformOrigin: isHovered ? `${zoomPosition.x}% ${zoomPosition.y}%` : "50% 50%"
                }}
                transition={{ type: "tween", ease: "easeOut", duration: 0.25 }}
              />

              {/* Dynamic glass magnifying circle frame (only show on hover) */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute pointer-events-none border border-gold/40 rounded-full h-[140px] w-[140px] bg-white/5 backdrop-blur-sm flex items-center justify-center shadow-3xl"
                    style={{
                      left: `calc(${zoomPosition.x}% - 70px)`,
                      top: `calc(${zoomPosition.y}% - 70px)`
                    }}
                  >
                    <div className="h-full w-full rounded-full border-[3px] border-obsidian/30 flex items-center justify-center relative">
                      <div className="text-[8px] font-mono tracking-widest text-gold uppercase bg-obsidian/80 px-1.5 py-0.5 rounded-full border border-white/5">
                        {Math.round(zoomScale * 100)}%
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Gold light sweeps */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-gold-muted/5 to-transparent opacity-70" />
            </div>

            <p className="text-[10px] text-beige-warm/30 font-mono italic text-center sm:text-left">
              *The above weaves represent actual raw textiles manufactured for NEBAS at accredited mills.
            </p>
          </div>

          {/* Right: Technical info and stats sheets */}
          <div className="md:col-span-12 lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-[9.5px] uppercase tracking-widest text-gold font-mono bg-gold/10 px-2.5 py-0.5 rounded border border-gold/10 inline-block">
                {activeCraft.type}
              </span>
              <h3 className="font-serif text-2xl sm:text-3.5xl font-light text-beige-warm leading-tight">
                {activeCraft.title}
              </h3>
              <p className="text-xs text-beige-warm/50 leading-relaxed font-sans">
                {activeCraft.description}
              </p>
            </div>

            {/* Properties List */}
            <div className="border-t border-white/5 pt-6 space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest text-beige-warm font-mono font-bold">Textile Analysis</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeCraft.properties.map((prop, idx) => (
                  <div key={idx} className="bg-obsidian/50 rounded-xl border border-white/5 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[8.5px] uppercase tracking-widest text-gold/60 font-mono">
                      {idx === 0 && <Scissors className="h-3 w-3" />}
                      {idx === 1 && <Landmark className="h-3 w-3" />}
                      {idx === 2 && <Compass className="h-3 w-3" />}
                      <span>{prop.label}</span>
                    </div>
                    <span className="block font-serif text-[15px] font-light text-beige-warm">{prop.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote of custom drape */}
            <div className="rounded-xl border border-gold/10 bg-gold/5 p-4.5 text-xs italic font-serif text-beige-warm/80">
              "We allow the raw materials to negotiate their own silhouettes. Each stitch honors the native elasticity of Italian wool and Gifu silk, ensuring garments fit organic physical movement."
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
