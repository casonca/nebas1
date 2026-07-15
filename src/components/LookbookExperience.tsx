import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { LOOKBOOK_SLIDES } from "../data";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function LookbookExperience() {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % LOOKBOOK_SLIDES.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + LOOKBOOK_SLIDES.length) % LOOKBOOK_SLIDES.length);
  };

  return (
    <div className="w-full text-beige-warm py-24 bg-obsidian relative overflow-hidden font-sans border-b border-white/5">
      
      {/* Decorative vertical editorial line */}
      <div className="absolute top-0 right-[15%] h-full w-[1px] bg-white/5 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 sm:px-12 relative z-10">
        
        {/* Gallery Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 05 — The Lookbook</span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-light tracking-wider leading-tight text-beige-warm">
               Cinematic Lookbook
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono text-[10.5px]">
            <span className="text-gold/60">AUTUMN / WINTER COUTURE</span>
            <div className="flex items-center gap-3">
              <button 
                onClick={prevSlide}
                className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="tracking-widest">
                {String(activeSlide + 1).padStart(2, '0')} / {String(LOOKBOOK_SLIDES.length).padStart(2, '0')}
              </span>
              <button 
                onClick={nextSlide}
                className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* The Carousel Stage */}
        <div className="relative min-h-[500px]" ref={containerRef}>
          <div className="overflow-hidden rounded-2xl bg-charcoal/30 border border-white/5 p-8 sm:p-12 shadow-3xl">
            <AnimatePresence mode="wait">
              {LOOKBOOK_SLIDES.map((slide, idx) => {
                if (idx !== activeSlide) return null;

                return (
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -80 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                  >
                    
                    {/* Unique Editorial Layout types (No repetitive structures) */}
                    
                    {/* TYPE 1: LEFT ALIGNED LAYOUT */}
                    {slide.layoutType === "left" && (
                      <>
                        <div className="md:col-span-5 space-y-6 text-left order-2 md:order-1">
                          <span className="text-[10px] uppercase tracking-widest text-gold font-mono font-bold block">{slide.year} PRELUDE</span>
                          <h3 className="font-serif text-3xl sm:text-4.5xl font-light text-beige-warm leading-tight italic">
                            "{slide.title}"
                          </h3>
                          <p className="text-xs text-beige-warm/50 leading-relaxed max-w-sm">
                            Embodying the silence of winter shapes. Minimal seams, high-collar coverage, and custom raw fiber compositions blended precisely inside our Kyoto workspace.
                          </p>
                          <div className="pt-4 border-t border-white/5 flex items-center gap-4 text-[10px] text-gold/80 font-mono tracking-wider">
                            <span>01 // ARCHITECTURAL COLLAR</span>
                            <span>02 // DOUBLE SEAM CLASP</span>
                          </div>
                        </div>

                        <div className="md:col-span-7 order-1 md:order-2">
                          <div className="relative aspect-16/10 sm:aspect-[1.5/1] w-full overflow-hidden rounded-xl shadow-2xl">
                            <motion.img
                              initial={{ scale: 1.15 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              src={slide.imageUrl}
                              alt={slide.title}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
                          </div>
                        </div>
                      </>
                    )}

                    {/* TYPE 2: RIGHT ALIGNED LAYOUT */}
                    {slide.layoutType === "right" && (
                      <>
                        <div className="md:col-span-7">
                          <div className="relative aspect-16/10 sm:aspect-[1.5/1] w-full overflow-hidden rounded-xl shadow-2xl">
                            <motion.img
                              initial={{ scale: 1.15 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              src={slide.imageUrl}
                              alt={slide.title}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
                          </div>
                        </div>

                        <div className="md:col-span-5 space-y-6 text-left md:text-right">
                          <span className="text-[10px] uppercase tracking-widest text-gold font-mono font-bold block">{slide.year} RESIDENCE</span>
                          <h3 className="font-serif text-3xl sm:text-4.5xl font-light text-beige-warm leading-tight italic">
                            "{slide.title}"
                          </h3>
                          <p className="text-xs text-beige-warm/50 leading-relaxed max-w-sm md:ml-auto">
                            Harmonizing biological geometry. Liquid crepe silk drapery that shifts organically in movement, shifting light highlights across the golden curves.
                          </p>
                          <div className="pt-4 border-t border-white/5 flex items-center justify-start md:justify-end gap-4 text-[10px] text-gold/80 font-mono tracking-wider">
                            <span>01 // DYNAMIC CREPE GOLD</span>
                            <span>02 // HAND-FINISHED DRAPING</span>
                          </div>
                        </div>
                      </>
                    )}

                    {/* TYPE 3: CENTER / SYMMETRIC LAYOUT */}
                    {slide.layoutType === "center" && (
                      <>
                        <div className="md:col-span-12 text-center space-y-6 max-w-2xl mx-auto">
                          <span className="text-[10px] uppercase tracking-widest text-gold font-mono font-bold block">{slide.year} EDITION</span>
                          <h3 className="font-serif text-3xl sm:text-5xl font-light text-beige-warm leading-tight italic">
                            "{slide.title}"
                          </h3>
                          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl shadow-2xl my-6">
                            <motion.img
                              initial={{ scale: 1.15 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              src={slide.imageUrl}
                              alt={slide.title}
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
                          </div>
                          <p className="text-xs text-beige-warm/50 leading-relaxed mx-auto max-w-lg">
                            Silent obsidian textures colliding with raw cinematic environment lighting. Structural mohair wool crafted purely to support an elegant evening presence.
                          </p>
                        </div>
                      </>
                    )}

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
