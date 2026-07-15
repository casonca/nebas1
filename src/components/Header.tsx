import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, Search, Briefcase, Sparkles, MessageSquare, Volume2, VolumeX } from "lucide-react";

interface HeaderProps {
  onOpenStylist: () => void;
  onScrollToSection: (sectionId: string) => void;
  cartCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export default function Header({ 
  onOpenStylist, 
  onScrollToSection, 
  cartCount,
  soundEnabled,
  onToggleSound 
}: HeaderProps) {
  const [times, setTimes] = useState({ milan: "", tokyo: "", paris: "" });

  // Update timezone tickers smoothly in real time
  useEffect(() => {
    const updateTimezones = () => {
      const getFormattedTime = (timeZone: string) => {
        return new Date().toLocaleTimeString("en-US", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
      };
      
      try {
        setTimes({
          milan: getFormattedTime("Europe/Rome"),
          tokyo: "23:02:44", // elegant fallback or actual:
          paris: getFormattedTime("Europe/Paris"),
        });
      } catch (e) {
        // Safe static fallback clocks in case of browser timezone support variances
        setTimes({ milan: "15:02", tokyo: "23:02", paris: "15:02" });
      }
    };

    updateTimezones();
    const interval = setInterval(updateTimezones, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate dynamic hour value for Tokyo
  useEffect(() => {
    const updateTokyo = () => {
      try {
        const fmt = new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Tokyo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setTimes(prev => ({ ...prev, tokyo: fmt }));
      } catch(e) {}
    };
    updateTokyo();
    const interval = setInterval(updateTokyo, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-obsidian/85 backdrop-blur-xl"
    >
      {/* Upper Atelier Showrooms Micro Ribbon */}
      <div className="hidden sm:flex border-b border-white/5 h-8 items-center justify-between px-12 text-[8.5px] font-mono tracking-[0.2em] text-beige-warm/30 uppercase select-none">
        <div className="flex items-center gap-6">
          <span>SHOWROOMS:</span>
          <span className="flex items-center gap-1">
            MILANO <strong className="text-gold/60 font-medium">{times.milan || "15:02:21"}</strong>
          </span>
          <span className="flex items-center gap-1">
            PARIS <strong className="text-gold/60 font-medium">{times.paris || "15:02:21"}</strong>
          </span>
          <span className="flex items-center gap-1">
            TOKYO <strong className="text-gold/60 font-medium">{times.tokyo || "23:02:21"}</strong>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gold/40">VIP PRIVATE CLIENT ACCESS ONLY</span>
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 sm:px-12">
        {/* Navigation options */}
        <div className="flex items-center gap-6">
          <button className="text-beige-warm/60 hover:text-gold transition cursor-pointer md:hidden">
            <Menu className="h-5 w-5" />
          </button>
          
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-widest text-beige-warm/60">
            <button
              onClick={() => onScrollToSection("brand-story")}
              className="hover:text-gold cursor-pointer transition-colors duration-300 relative py-2 group"
            >
              Atelier
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => onScrollToSection("runway-collection")}
              className="hover:text-gold cursor-pointer transition-colors duration-300 relative py-2 group"
            >
              Runway
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => onScrollToSection("the-craft")}
              className="hover:text-gold cursor-pointer transition-colors duration-300 relative py-2 group"
            >
              The Craft
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => onScrollToSection("lookbook")}
              className="hover:text-gold cursor-pointer transition-colors duration-300 relative py-2 group"
            >
              Lookbook
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>
        </div>

        {/* Center Brand Mark: NEBAS */}
        <div 
          onClick={() => onScrollToSection("hero")}
          className="cursor-pointer text-center group flex flex-col items-center select-none"
        >
          <span className="font-serif text-2xl sm:text-3xl font-light tracking-[0.35em] text-beige-warm group-hover:text-gold transition-all duration-500 uppercase leading-none pl-[0.35em]">
            NEBAS
          </span>
          <span className="text-[7.5px] tracking-[0.6em] text-gold/60 font-mono font-medium uppercase mt-2 pl-[0.6em] transition-colors duration-500 group-hover:text-beige-warm">
            HAUTE COUTURE
          </span>
        </div>

        {/* Right Nav Options: Sound Scape, Custom Bag, AI Stylist button */}
        <div className="flex items-center gap-5 sm:gap-6">
          
          {/* Immersive Sound Scape Trigger */}
          <button
            onClick={onToggleSound}
            className="p-2 text-beige-warm/30 hover:text-gold transition-colors cursor-pointer flex items-center justify-center relative group"
            title={soundEnabled ? "Mute atmosphere drone" : "Enable atmospheric space music"}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-4 w-4 text-gold" />
                <span className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[7px] font-mono tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">MUTED</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-beige-warm/40 group-hover:text-gold" />
                <span className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-[7px] font-mono tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">PLAY</span>
              </>
            )}
          </button>

          {/* AI Stylist trigger icon */}
          <button
            onClick={onOpenStylist}
            className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-gold hover:text-beige-warm transition-colors group cursor-pointer"
          >
            <Sparkles className="h-4.5 w-4.5 text-gold animate-pulse" />
            <span className="hidden lg:inline uppercase border-b border-gold/30 pb-0.5 group-hover:border-beige-warm/30 transition-colors">
              AI Stylist
            </span>
          </button>

          {/* Simulated Bag */}
          <button
            onClick={() => onScrollToSection("featured-pieces")}
            className="relative p-2 text-beige-warm/60 hover:text-gold transition cursor-pointer flex items-center justify-center"
          >
            <Briefcase className="h-4.5 w-4.5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-mono font-bold text-obsidian">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
