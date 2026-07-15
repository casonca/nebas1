import React from "react";
import { ArrowUp, Award, Shield, Check } from "lucide-react";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-white/5 bg-obsidian px-6 py-20 text-beige-warm/60 font-sans">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-2">
              <span className="font-serif text-2xl font-light tracking-[0.3em] text-beige-warm uppercase pl-[0.3em]">
                NEBAS
              </span>
              <p className="text-[8px] text-gold tracking-widest font-mono font-medium uppercase">
                Designed Beyond Trends.
              </p>
            </div>
            <p className="text-xs text-beige-warm/40 leading-relaxed max-w-xs">
              Honoring contemporary quietude, generational textile mastery, and physical silhouette poetry. We craft garments to be worn over decades, adapting to forms, stories, and times.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <h5 className="font-serif text-[13px] tracking-wider text-beige-warm uppercase">Directories</h5>
            <ul className="space-y-3 text-xs">
              <li>
                <button
                  onClick={() => onScrollToSection("brand-story")}
                  className="hover:text-gold text-left transition-colors duration-300 cursor-pointer"
                >
                  The Atelier
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection("runway-collection")}
                  className="hover:text-gold text-left transition-colors duration-300 cursor-pointer"
                >
                  Runway Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection("the-craft")}
                  className="hover:text-gold text-left transition-colors duration-300 cursor-pointer"
                >
                  Fabric & Weaving
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection("lookbook")}
                  className="hover:text-gold text-left transition-colors duration-300 cursor-pointer"
                >
                  Seasonal Lookbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection("featured-pieces")}
                  className="hover:text-gold text-left transition-colors duration-300 cursor-pointer text-gold/90 font-medium"
                >
                  Boutique Collection
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-6">
            <h5 className="font-serif text-[13px] tracking-wider text-beige-warm uppercase">Global Ateliers</h5>
            <ul className="space-y-4.5 text-xs text-beige-warm/40 leading-relaxed">
              <li>
                <strong className="text-beige-warm block font-medium">Kyoto Atelier & Loom Desk</strong>
                <span className="block mt-1">Historically certified Gifu loom workspace, Kyoto Prefecture</span>
              </li>
              <li>
                <strong className="text-beige-warm block font-medium">Biella Studio & Mill Office</strong>
                <span className="block mt-1">Strada della Lana, Biella Province, Italy</span>
              </li>
              <li>
                <strong className="text-beige-warm block font-medium">Digital Salon / Concierge</strong>
                <span className="block mt-1 text-gold/80 font-mono text-[10px]">concierge@nebas-couture.com</span>
              </li>
            </ul>
          </div>

          {/* Sizing & Authenticity Badge */}
          <div className="md:col-span-3 space-y-6">
            <h5 className="font-serif text-[13px] tracking-wider text-beige-warm uppercase">Couture Standards</h5>
            <div className="rounded-xl border border-white/5 bg-charcoal/40 p-5 space-y-3.5 text-xs">
              <div className="flex items-center gap-2.5 text-beige-warm font-medium">
                <Shield className="h-4 w-4 text-gold" />
                <span className="tracking-wide">Generational Guarantee</span>
              </div>
              <p className="text-[11px] text-beige-warm/30 leading-relaxed">
                All garments carry a serial NFC identifier weave, certifying their individual production line, organic thread content, and mill origin. Included with custom alterations at any physical salon.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Disclaimers */}
        <div className="border-t border-white/5 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] text-beige-warm/30">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {currentYear} NEBAS Haute Couture. All rights reserved.</p>
            <p className="max-w-2xl text-[9px] text-beige-warm/20 leading-relaxed">
              Design Statement: Treat the website as an interactive fashion film showcasing raw luxury aesthetics. All product designs represent standard artisan structures.
            </p>
          </div>
          <button
            onClick={() => onScrollToSection("hero")}
            className="flex items-center gap-2 rounded bg-charcoal border border-white/5 px-4 py-2.5 hover:border-gold-muted hover:text-gold transition cursor-pointer font-mono text-[9px] tracking-widest uppercase font-semibold"
          >
            Sursum (Top)
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
