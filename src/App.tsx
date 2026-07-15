import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, ArrowRight, ShieldCheck, Ruler, 
  ShoppingBag, Check, Compass, Plus, ArrowUpRight, 
  Play, Pause, Award, HelpCircle, X
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import AmbientParticles from "./components/AmbientParticles";
import TactileCraft from "./components/TactileCraft";
import LookbookExperience from "./components/LookbookExperience";

import { PRODUCTS, BRAND_CHAPTERS } from "./data";

export default function App() {
  // Cinematic Sounds & Web Audio API
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const drone1Ref = useRef<OscillatorNode | null>(null);
  const drone2Ref = useRef<OscillatorNode | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);

  const startAmbientSynth = () => {
    if (audioContextRef.current) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = ctx;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 3.0); // slow warmth fade-in
      mainGainRef.current = gain;

      // Low Ground drone
      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // Low A0 pitch

      // Golden harmonic Fifth drone
      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(82.4, ctx.currentTime); // Low E1 pitch

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160, ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();

      drone1Ref.current = osc1;
      drone2Ref.current = osc2;
      setSoundEnabled(true);
    } catch (e) {
      console.warn("Browser AudioContext was blocked or unavailable:", e);
    }
  };

  const stopAmbientSynth = () => {
    if (mainGainRef.current && audioContextRef.current) {
      try {
        const time = audioContextRef.current.currentTime;
        mainGainRef.current.gain.linearRampToValueAtTime(0, time + 0.6);
        setTimeout(() => {
          try {
            drone1Ref.current?.stop();
            drone2Ref.current?.stop();
          } catch(err) {}
          try {
            audioContextRef.current?.close();
          } catch(err) {}
          audioContextRef.current = null;
          drone1Ref.current = null;
          drone2Ref.current = null;
          mainGainRef.current = null;
          setSoundEnabled(false);
        }, 700);
      } catch (err) {
        setSoundEnabled(false);
      }
    } else {
      setSoundEnabled(false);
    }
  };

  const triggerChime = () => {
    if (!audioContextRef.current || !soundEnabled) return;
    try {
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      const frequencies = [880, 1100, 1320, 1760]; // expensive crystal bell tones
      const targetFreq = frequencies[Math.floor(Math.random() * frequencies.length)];
      osc.frequency.setValueAtTime(targetFreq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.3);
    } catch(err) {}
  };

  const handleToggleSound = () => {
    if (soundEnabled) {
      stopAmbientSynth();
    } else {
      startAmbientSynth();
      // Delay chime slightly
      setTimeout(() => {
        triggerChime();
      }, 100);
    }
  };

  // Preloader Calibration loop
  const [preloadProgress, setPreloadProgress] = useState(0);
  const [preloadComplete, setPreloadComplete] = useState(false);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [currentFittingMessage, setCurrentFittingMessage] = useState("Calibrating structural coordinates...");

  useEffect(() => {
    if (preloadProgress < 100) {
      const ms = Math.random() * 40 + 15;
      const timer = setTimeout(() => {
        setPreloadProgress(p => {
          const next = Math.min(100, p + Math.floor(Math.random() * 6) + 1);
          if (next < 25) {
            setCurrentFittingMessage("Asymmetric structured alignment...");
          } else if (next >= 25 && next < 55) {
            setCurrentFittingMessage("Extracting slow Kyoto raw silk proteins...");
          } else if (next >= 55 && next < 85) {
            setCurrentFittingMessage("Splicing Biella cashmere double-faced fleece...");
          } else {
            setCurrentFittingMessage("Showroom coordinates calibrated. Complete.");
          }
          return next;
        });
      }, ms);
      return () => clearTimeout(timer);
    } else {
      setPreloadComplete(true);
    }
  }, [preloadProgress]);

  const handleExitPreloader = () => {
    startAmbientSynth();
    setTimeout(() => {
      triggerChime();
    }, 150);
    setPreloaderVisible(false);
  };

  // Global UX States
  const [cartCount, setCartCount] = useState(0);
  const [stylistOpen, setStylistOpen] = useState(false);
  const [selectedProductInquiry, setSelectedProductInquiry] = useState("default");
  
  // Section 3: Runway slide states
  const [activeRunwayIndex, setActiveRunwayIndex] = useState(0);
  const [is3DActive, setIs3DActive] = useState(false);
  const [tiltOffset, setTiltOffset] = useState({ x: 0, y: 0 });

  // Section 6: Boutique states
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [recentAddedItem, setRecentAddedItem] = useState<string | null>(null);

  // Section 7: Film simulation play/subtitle states
  const [isFilmPlaying, setIsFilmPlaying] = useState(false);
  const [filmProgress, setFilmProgress] = useState(0);
  const [activeSubtitle, setActiveSubtitle] = useState("");

  // Section 8: Private invite modal state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteSubmitted, setInviteSubmitted] = useState(false);

  // Active runway product details
  const activeProduct = PRODUCTS[activeRunwayIndex];

  // Mouse tilt helper for runway card (3D runway effect)
  const handle3DTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTiltOffset({ x: x * 20, y: y * -20 }); // scale limits
  };

  const handleResetTilt = () => {
    setTiltOffset({ x: 0, y: 0 });
  };

  // Chat/stylist trigger helpers
  const handleInquireProduct = (productName: string) => {
    triggerChime();
    setSelectedProductInquiry(productName);
    setStylistOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    triggerChime();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Increments cart count with a visual flash achievement
  const handleAcquireProduct = (productId: string, productName: string) => {
    triggerChime();
    setCartCount((prev) => prev + 1);
    setRecentAddedItem(productName);
    setTimeout(() => {
      setRecentAddedItem(null);
    }, 4500);
  };

  // Film simulation cycle ticking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isFilmPlaying) {
      interval = setInterval(() => {
        setFilmProgress((prev) => {
          const next = prev >= 100 ? 0 : prev + 1;
          
          // Sync subtitles to video scroll/progress states
          if (next < 25) {
            setActiveSubtitle("“Silent lines composing architectural posture...”");
          } else if (next >= 25 && next < 55) {
            setActiveSubtitle("“The native resilience of double-faced wool fleece...”");
          } else if (next >= 55 && next < 85) {
            setActiveSubtitle("“Heavy silk drapes responding directly to movement...”");
          } else {
            setActiveSubtitle("“NEBAS — Timeless luxury. Standard of the quiet code.”");
          }
          
          return next;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isFilmPlaying]);

  return (
    <div 
      className="bg-obsidian text-beige-warm font-sans selection:bg-gold selection:text-obsidian overflow-x-hidden min-h-screen bg-transition"
      style={{
        // Smooth transition of backdrops as user interacts
        backgroundColor: activeProduct ? activeProduct.backgroundColor : "#09090a"
      }}
    >
      {/* Immersive Cinematic Preloader Overlay with user sound consent */}
      <AnimatePresence>
        {preloaderVisible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[10000] bg-obsidian flex flex-col justify-between p-8 sm:p-12 overflow-hidden blueprint-grid"
          >
            {/* Luminous Sweep laser beam */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent h-1/2 w-full laser-beam pointer-events-none" />

            {/* Top Meta specs */}
            <div className="flex justify-between items-start text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.25em] text-beige-warm/30 uppercase select-none">
              <div>
                <span>NEBAS COUTURE CORE SYSTEM</span>
                <span className="block text-gold/30">CALIBRATING ORGANIC WEFTS</span>
              </div>
              <div className="text-right">
                <span>VERSION // 2026.12B</span>
                <div className="flex items-center justify-end gap-1.5 mt-1">
                  <span className="h-1 w-1 bg-gold rounded-full animate-ping" />
                  <span className="text-gold">ONLINE</span>
                </div>
              </div>
            </div>

            {/* Central Loader interface */}
            <div className="max-w-xl mx-auto text-center space-y-10 flex flex-col items-center">
              
              {/* Interlocking Rings Brand Motif */}
              <div className="flex items-center justify-center select-none">
                <svg className="h-12 w-32 text-gold animate-pulse" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="35" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
                  <circle cx="60" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
                  <circle cx="85" cy="20" r="14" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>

              <div className="space-y-4">
                <h1 className="font-serif text-5xl sm:text-7xl font-light tracking-[0.3em] text-beige-warm leading-none uppercase pl-[0.3em]">
                  NEBAS
                </h1>
                <p className="text-[9.5px] font-mono tracking-[0.5em] text-gold/60 uppercase">
                  HAUTE COUTURE ATELIER
                </p>
              </div>

              {/* Progress counter */}
              <div className="w-64 space-y-3.5">
                <div className="flex justify-between items-center text-[9px] font-mono text-beige-warm/40">
                  <span className="truncate max-w-[200px] text-left block">{currentFittingMessage}</span>
                  <span className="text-gold font-bold">{preloadProgress}%</span>
                </div>
                
                <div className="w-full bg-white/5 h-[1.5px] rounded-full overflow-hidden relative border border-white/5">
                  <div 
                    className="bg-gold h-full rounded-full transition-all duration-150 ease-out"
                    style={{ width: `${preloadProgress}%` }}
                  />
                </div>
              </div>

              {/* Action Button */}
              <div className="h-16 flex items-center justify-center">
                {preloadComplete && (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    onClick={handleExitPreloader}
                    className="px-8 py-4 bg-gold hover:bg-beige-warm text-obsidian text-[10px] font-bold uppercase tracking-[0.25em] rounded cursor-pointer transition transform active:scale-95 shadow-2xl shadow-gold/20 flex items-center gap-3"
                  >
                    <span>ENTER ATELIER SHOWROOM</span>
                    <ArrowRight className="h-3.5 w-3.5 text-obsidian" />
                  </motion.button>
                )}
              </div>

            </div>

            {/* Bottom footnote details */}
            <div className="flex flex-col sm:flex-row justify-between items-center text-[8.5px] font-mono tracking-[0.2em] text-beige-warm/25 uppercase select-none gap-3.5">
              <span>BIELLA ATELIER • TOKYO FLUIDS • EST 2024</span>
              <span className="text-gold/40">MUSIC SYSTEM INTEGRATION ENGAGED</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



      {/* Floating Gold/Beige Ambient Dust */}
      <AmbientParticles />

      {/* Header */}
      <Header 
        onOpenStylist={() => {
          setSelectedProductInquiry("default");
          setStylistOpen(true);
        }}
        onScrollToSection={scrollToSection}
        cartCount={cartCount}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />


      {/* 1. HERO SECTION (RUNWAY ENTRANCE) */}
      <section 
        id="hero" 
        className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center select-none pt-24 overflow-hidden"
      >
        {/* Soft background glow circles */}
        <div className="absolute top-[30%] left-[25%] h-[280px] w-[280px] rounded-full ambient-glow-beige pointer-events-none" />
        <div className="absolute top-[40%] right-[25%] h-[280px] w-[280px] rounded-full ambient-glow-gold pointer-events-none" />

        {/* Cinematic content wrapper */}
        <div className="relative z-20 max-w-4xl space-y-8 flex flex-col items-center">
          
          {/* Logo reveals from darkness */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Custom vector interlocking gold rings NEBAS motif from prompt image */}
            <div className="flex items-center gap-[-8px] mb-4">
              <svg className="h-10 w-28 text-gold" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="35" cy="20" r="14" stroke="currentColor" strokeWidth="2.5" className="opacity-95" />
                <circle cx="60" cy="20" r="14" stroke="currentColor" strokeWidth="2.5" className="opacity-95" />
                <circle cx="85" cy="20" r="14" stroke="currentColor" strokeWidth="2.5" className="opacity-95" />
                {/* Gold gradients */}
                <path d="M49 20C49 23 52 26 55 26" stroke="#dfd5c6" strokeWidth="2" />
                <path d="M74 20C74 23 77 26 80 26" stroke="#dfd5c6" strokeWidth="2" />
              </svg>
            </div>
            <span className="font-serif text-5xl sm:text-7xl lg:text-8.5xl font-light tracking-[0.45em] text-beige-warm ml-[0.35em] uppercase leading-none">
              NEBAS
            </span>
            <span className="text-[10px] tracking-[0.7em] text-gold/70 font-mono mt-4 uppercase pl-[0.7em] font-medium">
              Designed Beyond Trends
            </span>
          </motion.div>

          {/* Staggered text splitting */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light italic leading-tight text-beige-warm max-w-3xl"
            >
              "Designed Beyond Trends."
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.9 }}
              className="font-sans text-xs sm:text-sm text-beige-warm/50 tracking-wide max-w-xl leading-relaxed mx-auto font-light"
            >
              Luxury essentials for those who define their own standard. Immersive silhouettes, tactile organic yarns, and quiet architecture in every knit.
            </motion.p>
          </div>

          {/* Luxury Hover Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection("runway-collection")}
              className="w-full sm:w-auto px-8 py-4 bg-gold text-obsidian font-semibold text-[10.5px] uppercase tracking-widest rounded hover:bg-beige-warm hover:text-obsidian transform transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2 group shadow-2xl"
            >
              Enter Runway Show
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={() => {
                setSelectedProductInquiry("default");
                setStylistOpen(true);
              }}
              className="w-full sm:w-auto px-8 py-4 border border-white/10 bg-white/5 text-beige-warm hover:border-gold hover:text-gold text-[10.5px] font-semibold uppercase tracking-widest rounded transition duration-300 active:scale-95 cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
            >
              <Sparkles className="h-4 w-4 text-gold animate-bounce" />
              AI Couture Consultation
            </button>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer group" onClick={() => scrollToSection("brand-story")}>
          <span className="text-[9px] tracking-[0.4em] uppercase text-beige-warm/30 group-hover:text-gold transition-colors font-mono">Atelier Origin</span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-white/10 to-gold group-hover:h-12 transition-all duration-300" />
        </div>
      </section>

      {/* 2. SECTION 2 — BRAND STORY (THE ATELIER) */}
      <section 
        id="brand-story" 
        className="relative py-28 px-6 sm:px-12 bg-charcoal/20 border-t border-white/5 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Big Editorial Typography, story chapters */}
            <div className="lg:col-span-6 space-y-8">
              
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 02 — The Atelier Chapter</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide leading-tight text-beige-warm max-w-lg">
                   Quiet architecture, timeless drapes.
                </h2>
              </div>

              {/* Liquid morph chapters */}
              <div className="space-y-8">
                {BRAND_CHAPTERS.map((chap, idx) => (
                  <motion.div 
                    key={chap.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, delay: idx * 0.2 }}
                    className="space-y-3 pl-4 border-l-2 border-gold/10 hover:border-gold transition-all duration-500 py-2.5 group"
                  >
                    <div className="flex items-center gap-4 text-[9.5px] font-mono tracking-widest text-gold">
                      <span>{chap.year}</span>
                      <span className="w-8 h-[1px] bg-gold/20" />
                      <span className="uppercase text-beige-warm/40 group-hover:text-gold transition-colors">{chap.title}</span>
                    </div>
                    <h3 className="font-serif text-lg text-beige-warm leading-snug">
                      {chap.heading}
                    </h3>
                    <p className="text-xs text-beige-warm/40 leading-relaxed max-w-md font-light">
                      {chap.paragraphs[0]}
                    </p>
                  </motion.div>
                ))}
              </div>

            </div>

            {/* Right Column: Parallax Reveals under unique luxury canvas shapes */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              <div className="absolute -top-12 -left-12 h-44 w-44 rounded-full ambient-glow-beige opacity-40 pointer-events-none" />
              
              {/* Overlapping unique shape frames */}
              <motion.div 
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, margin: "-15%" }}
                initial={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.2 }}
                className="relative w-full max-w-md aspect-3/4 rounded-[40px] border border-white/5 overflow-hidden shadow-2xl bg-obsidian group"
              >
                {/* Liquid overlay highlight */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60 z-10" />

                <motion.img 
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80" 
                  alt="Haute couture model detail" 
                  className="h-full w-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                  whileHover={{ scale: 1.05 }}
                />

                <span className="absolute bottom-6 left-6 z-20 text-[9.5px] font-mono tracking-widest text-gold uppercase px-3 py-1 bg-charcoal/80 border border-white/10 rounded-full">
                  Biella Atelier Mill • Milan Fitting Room
                </span>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SECTION 3 — COLLECTION RUNWAY (THE PERFORMANCE SHIFTER) */}
      <section 
        id="runway-collection" 
        className="relative py-28 px-6 sm:px-12 bg-black/40 border-t border-white/5 overflow-hidden"
      >
        <div className="absolute top-[30%] -right-[10%] h-[300px] w-[300px] ambient-glow-gold rounded-full pointer-events-none opacity-40" />

        <div className="mx-auto max-w-7xl">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 03 — The Active Stage</span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-light tracking-wider leading-tight text-beige-warm">
               Couture Runway
            </h2>
            <p className="text-xs text-beige-warm/40 max-w-md leading-relaxed mx-auto">
              Our active collections rotate dynamically. Each piece responds with custom background spotlight values matching the designer's selected palettes.
            </p>
          </div>

          {/* Active Spotlight Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Product Selector Tabs (List details) */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-[9px] uppercase tracking-widest text-gold font-mono font-bold block mb-2">RUNWAY ROTATION</span>
              
              <div className="space-y-3.5">
                {PRODUCTS.map((prod, idx) => (
                  <button
                    key={prod.id}
                    onClick={() => {
                      setActiveRunwayIndex(idx);
                      handleResetTilt();
                    }}
                    data-cursor-label="ROTATING"
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-300 text-xs flex flex-col justify-between items-start cursor-pointer ${
                      activeRunwayIndex === idx
                        ? "bg-charcoal/80 border-gold shadow-lg shadow-black/40"
                        : "bg-obsidian/30 border-white/5 hover:border-gold-muted hover:bg-obsidian/60"
                    }`}
                  >
                    <div className="flex w-full justify-between items-center text-[10px] font-mono mb-2">
                      <span className="text-gold font-semibold uppercase">{prod.category}</span>
                      <span className="text-beige-warm/30">0{idx + 1} / 0{PRODUCTS.length}</span>
                    </div>
                    
                    <h3 className="font-serif text-lg text-beige-warm tracking-wider leading-tight mb-2">
                      {prod.name}
                    </h3>
                    
                    <div className="flex w-full justify-between items-end">
                      <span className="font-mono text-gold">${prod.price.toLocaleString()}</span>
                      <span className="text-[9.5px] text-beige-warm/40 font-mono tracking-widest uppercase">
                        {prod.colorName}
                      </span>
                    </div>

                    {/* Active highlight color pill */}
                    <div className="mt-3 flex items-center gap-1.5">
                      <span 
                        className="h-2 w-2 rounded-full border border-white/10" 
                        style={{ backgroundColor: prod.colorHex }}
                      />
                      <span className="text-[8px] font-mono text-beige-warm/40 uppercase">Atelier Signature</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Center: Beautiful interactive big 3D Tilt Card preview */}
            <div className="lg:col-span-8 flex flex-col justify-center items-center">
              
              {/* Tilt Card Wrapper */}
              <div 
                className="relative aspect-4/5 w-full max-w-sm rounded-2xl border border-white/10 bg-obsidian overflow-hidden shadow-3xl select-none group cursor-grab active:cursor-grabbing"
                onMouseMove={handle3DTilt}
                onMouseLeave={handleResetTilt}
                data-cursor-label="TILT STAGE"
                style={{
                  perspective: 1000
                }}
              >
                {/* Ambient spotlight backing */}
                <div 
                  className="absolute inset-0 z-0 opacity-40 transition-all duration-1000"
                  style={{
                    background: `radial-gradient(circle, ${activeProduct.colorHex}22 0%, rgba(0,0,0,0) 75%)`
                  }}
                />

                {/* Subtext tags overlay */}
                <div className="absolute top-4 left-4 z-20 flex flex-col items-start gap-1">
                  <span className="rounded bg-gold/90 text-obsidian text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 shadow">
                     ACTIVE ROTATION
                  </span>
                  <span className="rounded bg-charcoal/80 text-beige-warm text-[8.5px] font-serif italic py-0.5 px-2.5 border border-white/5 shadow">
                    {activeProduct.category}
                  </span>
                </div>

                {/* Tilt Container */}
                <motion.div
                  animate={{
                    rotateX: tiltOffset.y / 2,
                    rotateY: tiltOffset.x / 2,
                    scale: 1.01
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="h-full w-full relative z-10"
                >
                  <img 
                    src={activeProduct.imageUrl} 
                    alt={activeProduct.name} 
                    className="h-full w-full object-cover scale-[1.02] group-hover:scale-[1.05] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle black mask shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-80" />
                </motion.div>

                {/* Floating specifications at the bottom margin of preview */}
                <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3 p-4 bg-charcoal/70 backdrop-blur-md rounded-xl border border-white/5">
                  <div className="flex w-full justify-between items-center text-[10px] font-mono text-gold-muted border-b border-white/5 pb-2">
                    <span>NEBAS CRAFT</span>
                    <span>ORIGINAL MILL COUTURE</span>
                  </div>
                  
                  <ul className="text-[10px] text-beige-warm/40 space-y-1">
                    {activeProduct.details.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-gold" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interaction buttons */}
                  <div className="pt-2 flex gap-2 w-full">
                    <button
                      onClick={() => handleInquireProduct(activeProduct.name)}
                      data-cursor-label="INQUIRE"
                      className="flex-1 py-1.5 rounded border border-gold-muted text-[9.5px] font-mono tracking-widest text-gold hover:bg-gold hover:text-obsidian transition uppercase font-semibold text-center cursor-pointer"
                    >
                      Inquire Styling
                    </button>
                    <button
                      onClick={() => handleAcquireProduct(activeProduct.id, activeProduct.name)}
                      data-cursor-label="ACQUIRE"
                      className="py-1.5 px-3 rounded bg-beige-warm text-obsidian tracking-widest text-[9.5px] font-semibold uppercase hover:bg-gold hover:shadow-lg hover:shadow-gold/10 transition cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Acquire
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. THE CRAFT WEAVE (TACTILE AND INTENSITY SENSORY) */}
      <section id="the-craft">
        <TactileCraft />
      </section>

      {/* 5. CINEMATIC HORIZONTAL LOOKBOOK DECK */}
      <section id="lookbook">
        <LookbookExperience />
      </section>

      {/* 6. FEATURED PRODUCTS SALON (RISE FROM THE DARK COUTURES) */}
      <section 
        id="featured-pieces" 
        className="relative py-28 px-6 sm:px-12 bg-charcoal/20 border-b border-white/5"
      >
        <div className="absolute bottom-[20%] left-[-5%] h-[280px] w-[280px] rounded-full ambient-glow-beige opacity-30 pointer-events-none" />

        <div className="mx-auto max-w-7xl">
          
          {/* Section banner */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 06 — The Boutique Collections</span>
            <h2 className="font-serif text-3xl sm:text-4.5xl font-light tracking-wide leading-tight text-beige-warm">
               Boutique Garments
            </h2>
            <p className="text-xs text-beige-warm/40 font-light leading-relaxed max-w-lg mx-auto">
              Each piece is structural art, rising from darkness with delicate glass properties, custom tailoring sizing curves, and precise detail highlights.
            </p>
          </div>

          {/* Sizing added item visual flash overlay */}
          <AnimatePresence>
            {recentAddedItem && (
              <motion.div
                initial={{ opacity: 0, y: -25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -25, scale: 0.95 }}
                className="fixed top-28 left-1/2 transform -translate-x-1/2 z-40 bg-charcoal/95 border border-gold px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-3 text-xs"
              >
                <div className="h-5 w-5 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-beige-warm font-sans">
                  Acquired for fitting: <strong className="text-gold font-serif">{recentAddedItem}</strong>
                </span>
                <button
                  onClick={() => {
                    handleInquireProduct(recentAddedItem);
                  }}
                  className="text-[9.5px] font-mono uppercase text-gold underline tracking-widest pl-2 hover:text-beige-warm transition"
                >
                  Verify Size with AI
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6.5">
            {PRODUCTS.map((prod) => {
              const activeSizeValue = selectedSizes[prod.id] || "M";

              return (
                <motion.div
                  key={prod.id}
                  viewport={{ once: true, margin: "-10%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 55 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  data-cursor-label="COUTURE"
                  className="group relative flex flex-col justify-between rounded-xl border border-white/5 bg-charcoal/30 p-5 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-gold-muted"
                >
                  {/* Photo Canvas */}
                  <div className="relative aspect-3/4 rounded-lg overflow-hidden bg-obsidian border border-white/5 mb-5.5">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
                    
                    {/* Size Overlay pill on photo */}
                    <span className="absolute bottom-2.5 right-2.5 rounded bg-charcoal/90 text-gold text-[8.5px] font-mono px-2 py-0.5 border border-white/5">
                      FIT {activeSizeValue}
                    </span>
                  </div>

                  {/* Core copy */}
                  <div className="space-y-2">
                    <div className="flex w-full justify-between items-center text-[10px] font-mono tracking-widest text-gold">
                      <span>{prod.category}</span>
                      <span>SARTORIAL LOCK</span>
                    </div>

                    <h3 className="font-serif text-lg tracking-wider text-beige-warm group-hover:text-gold transition-colors duration-300">
                      {prod.name}
                    </h3>
                    
                    <p className="text-[11px] text-beige-warm/40 leading-relaxed font-light line-clamp-2">
                      {prod.description}
                    </p>
                  </div>

                  {/* Custom Sizing buttons block inside card */}
                  <div className="mt-5 pt-4 border-t border-white/5 space-y-4">
                    <div className="flex justify-between items-center font-mono text-[9px] text-beige-warm/40 font-bold">
                      <span>TAILOR SIZE SELECT:</span>
                      <span>EDIT RANGE</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {prod.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => {
                            setSelectedSizes(prev => ({ ...prev, [prod.id]: sz }));
                          }}
                          data-cursor-label="CHOOSE"
                          className={`h-6 min-w-6 px-1 rounded text-[9.5px] font-mono font-medium transition cursor-pointer flex items-center justify-center ${
                            activeSizeValue === sz
                              ? "bg-gold text-obsidian font-bold"
                              : "bg-obsidian border border-white/5 text-beige-warm/30 hover:border-gold-muted hover:text-beige-warm"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>

                    <div className="flex w-full items-center justify-between border-b border-white/5 pb-2.5 font-mono text-gold font-semibold text-xs pt-1">
                      <span>FITTING RATIO</span>
                      <span>${prod.price.toLocaleString()}</span>
                    </div>

                    {/* Quick acquire/consult links */}
                    <div className="flex gap-2 pt-1 w-full">
                      <button
                        onClick={() => handleInquireProduct(prod.name)}
                        data-cursor-label="INQUIRE"
                        className="flex-1 py-2 text-[9.5px] font-mono uppercase tracking-widest border border-gold-muted text-gold hover:bg-gold hover:text-obsidian rounded transition cursor-pointer text-center font-semibold"
                      >
                        Sizing Check
                      </button>
                      <button
                        onClick={() => handleAcquireProduct(prod.id, prod.name)}
                        data-cursor-label="ACQUIRE"
                        className="p-2 py-2 rounded bg-beige-warm hover:bg-gold text-obsidian transition cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Plus className="h-4 w-4" />
                        <span className="text-[9.5px] uppercase font-mono tracking-widest font-bold">Acquire</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. SECTION 7 — LIFESTYLE CAMPAIGN (THE FASHION FILM SOUNDTRACK) */}
      <section 
        id="lifestyle-campaign" 
        className="relative py-28 px-6 sm:px-12 bg-obsidian border-b border-white/5 overflow-hidden font-sans"
      >
        <div className="absolute top-[20%] right-[-10%] h-[300px] w-[300px] ambient-glow-beige rounded-full pointer-events-none opacity-4 transition" />

        <div className="mx-auto max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left page: Cinematic theater panel */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-mono block">Section 07 — The Ambient Film</span>
              <h2 className="font-serif text-3xl sm:text-4.5xl leading-tight text-beige-warm">
                 NEBAS Atelier Film: Vol. I
              </h2>
              
              {/* Playback Box */}
              <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl border border-white/10 bg-charcoal/80 flex flex-col justify-between p-6 shadow-3xl">
                
                {/* Visual back backdrop (Hero Suit photo is cinematic) */}
                <img 
                  src="/src/assets/images/nebas_hero_suit_1781665571572.jpg" 
                  alt="Fashion film backdrop" 
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-35 filter grayscale scale-102"
                  referrerPolicy="no-referrer"
                />

                {/* Dark fog gradients */}
                <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-obsidian/60 to-obsidian" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 to-transparent" />

                {/* Play controls overlay top */}
                <div className="relative z-10 flex w-full justify-between items-center text-[10px] font-mono tracking-wider text-gold">
                  <span>NEBAS ATELIER CHRONICLE v1</span>
                  <span>BIELLA & KYOTO CAPTURES</span>
                </div>

                {/* Subtitle center panel */}
                <div className="relative z-10 text-center py-6">
                  <AnimatePresence mode="wait">
                    {isFilmPlaying ? (
                      <motion.p
                        key={filmProgress}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.6 }}
                        className="font-serif text-[17px] sm:text-lg italic tracking-wide text-amber-200"
                      >
                        {activeSubtitle}
                      </motion.p>
                    ) : (
                      <p className="font-serif text-[17px] sm:text-lg italic tracking-wide text-beige-warm/35">
                        “Click play button to start our silent cinematic film...”
                      </p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom playback timeline tracker */}
                <div className="relative z-10 flex items-center gap-4 w-full">
                  <button
                    onClick={() => {
                      setIsFilmPlaying(!isFilmPlaying);
                      if (!isFilmPlaying && filmProgress === 0) {
                        setActiveSubtitle("“Silent lines composing architectural posture...”");
                      }
                    }}
                    data-cursor-label="ATMOS"
                    className="h-10 w-10 flex items-center justify-center rounded-full bg-gold hover:bg-beige-warm text-obsidian transition duration-300 transform active:scale-95 cursor-pointer flex-none shadow-lg"
                  >
                    {isFilmPlaying ? <Pause className="h-4.5 w-4.5 fill-obsidian" /> : <Play className="h-4.5 w-4.5 fill-obsidian ml-0.5" />}
                  </button>

                  {/* Play timeline bar */}
                  <div className="flex-1 bg-white/10 h-[2.5px] rounded-full overflow-hidden relative border border-white/5">
                    <div 
                      className="bg-gold h-full rounded-full transition-all duration-300"
                      style={{ width: `${filmProgress}%` }}
                    />
                  </div>

                  <span className="text-[9.5px] text-beige-warm/40 font-mono tracking-widest">{Math.round(filmProgress)}% TIME</span>
                </div>

              </div>
            </div>

            {/* Right page: Narrative editorial content */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] uppercase tracking-widest text-gold font-mono font-bold block mb-1">CINEMATIC DIALOGUE</span>
              
              <h3 className="font-serif text-2xl sm:text-3xl tracking-wide text-beige-warm italic leading-snug">
                “Clothing is an immersive art installation coming slowly to life.”
              </h3>
              
              <div className="space-y-4 text-xs text-beige-warm/40 leading-relaxed font-light">
                <p>
                  At NEBAS, we disregard standard retail velocity. We don’t think in seasons, but in epochs. The film explores the quiet textures of mohair and raw silk under the chiaroscuro light casting of our Biella atelier.
                </p>
                <p>
                  By watching the micro-folds capture shade and wind, we see how design achieves absolute balance—becoming unified with the physical wearer’s posture and natural sensory landscape.
                </p>
              </div>

              {/* High end credential cards list */}
              <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-gold font-serif text-lg tracking-wide">Kyoto Loom</span>
                  <p className="text-[10px] text-beige-warm/30 font-mono leading-none lowercase">100% slow handweaving</p>
                </div>
                <div className="space-y-1">
                  <span className="text-gold font-serif text-lg tracking-wide">Italian Yarn</span>
                  <p className="text-[10px] text-beige-warm/30 font-mono leading-none lowercase">virgin Biella mill fleece</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 8. SECTION 8 — FINAL CONVERSION SECTION (THE GOLD RINGS WORLD CALL) */}
      <section 
        id="final-conversion" 
        className="relative py-32 px-6 text-center select-none overflow-hidden bg-obsidian border-t border-white/5"
      >
        {/* Massive ambient backing highlight */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] ambient-glow-beige opacity-25 rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-8 flex flex-col items-center">
          
          {/* Logo returns */}
          <div className="flex flex-col items-center">
            {/* Custom vector gold rings */}
            <div className="flex items-center gap-[-8px] mb-4.5">
              <svg className="h-14 w-36 text-gold" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="35" cy="20" r="14" stroke="currentColor" strokeWidth="2" className="opacity-95" />
                <circle cx="60" cy="20" r="14" stroke="currentColor" strokeWidth="2" className="opacity-95" />
                <circle cx="85" cy="20" r="14" stroke="currentColor" strokeWidth="2" className="opacity-95" />
              </svg>
            </div>

            <span className="font-serif text-4xl sm:text-6xl tracking-[0.4em] text-beige-warm uppercase pl-[0.4em] leading-none">
              NEBAS
            </span>
            <span className="text-[9px] tracking-[0.6em] text-gold/60 font-mono uppercase mt-3 pl-[0.6em]">
              THE ATELIER HOUSE
            </span>
          </div>

          <div className="space-y-3.5">
            <h2 className="font-serif text-3xl sm:text-5xl font-light italic text-beige-warm">
              “Enter the World of NEBAS.”
            </h2>
            <p className="text-xs text-beige-warm/40 tracking-wide font-light max-w-md mx-auto leading-relaxed">
              We extend custom showroom invitations and private capsule fittings exclusively to our signed register members. Discover bespoke styling without trends.
            </p>
          </div>

          <button
            onClick={() => {
              setInviteSubmitted(false);
              setInviteEmail("");
              setShowInviteModal(true);
            }}
            data-cursor-label="JOIN VIP"
            className="px-10 py-5 bg-gold text-obsidian tracking-widest text-[11px] font-semibold uppercase hover:bg-beige-warm transition transform duration-300 shadow-2xl shadow-gold/10 cursor-pointer active:scale-95 focus:outline-none flex items-center gap-2"
          >
            Request Private Membership
            <ArrowUpRight className="h-4 w-4" />
          </button>

          {/* Luxury certification footnotes */}
          <div className="pt-8 border-t border-white/5 w-full flex items-center justify-center gap-6.5 text-[9.5px] font-mono text-beige-warm/30">
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" />
              100% Organic Fibers
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" />
              Kyoto Thread Certified
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-gold" />
              Private Atelier Lounge
            </span>
          </div>

        </div>
      </section>

      {/* footer */}
      <Footer onScrollToSection={scrollToSection} />

      {/* Floating AI Stylist Concierge Widget */}
      <ChatWidget 
        isOpen={stylistOpen} 
        setIsOpen={setStylistOpen} 
        selectedProduct={selectedProductInquiry}
        setSelectedProduct={setSelectedProductInquiry}
      />

      {/* PRIVATE MEMBERSHIP INVITATION MODAL */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-obsidian/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-charcoal border border-white/10 rounded-2xl w-full max-w-md p-8 relative overflow-hidden shadow-3xl text-center"
            >
              {/* Absolutes back glows */}
              <div className="absolute top-[10%] right-[-10%] h-[120px] w-[120px] rounded-full ambient-glow-gold opacity-40 pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setShowInviteModal(false)}
                className="absolute top-4 right-4 p-1 text-beige-warm/40 hover:text-beige-warm rounded-full hover:bg-white/5 transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col items-center space-y-6">
                
                {/* Gold Rings Icon */}
                <div className="flex items-center gap-[-4px]">
                  <svg className="h-8 w-24 text-gold" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="60" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="80" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl tracking-wider text-beige-warm">Atelier Signature Invitation</h3>
                  <p className="text-xs text-beige-warm/40 leading-relaxed font-light">
                     Submit your credentials below to request seasonal fittings, first-looks, and private salon viewings.
                  </p>
                </div>

                {!inviteSubmitted ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (inviteEmail.trim()) {
                        setInviteSubmitted(true);
                      }
                    }}
                    className="w-full space-y-3.5"
                  >
                    <input
                      required
                      type="email"
                      placeholder="e.g. yourname@domain.com"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-xs text-beige-warm placeholder-beige-warm/20 text-center focus:border-gold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-4 bg-gold hover:bg-beige-warm text-obsidian tracking-widest text-[10px] font-bold uppercase rounded cursor-pointer transition transform active:scale-95 duration-200"
                    >
                      Acknowledge Invitation
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="h-10 w-10 rounded-full border border-gold bg-gold/10 text-gold flex items-center justify-center mx-auto shadow-inner">
                      <Check className="h-5 w-5" />
                    </div>
                    
                    <div className="space-y-1">
                      <strong className="text-gold font-serif text-[15px] font-semibold tracking-wider block">Credentials Documented!</strong>
                      <p className="text-[11px] text-beige-warm/40 font-light max-w-xs mx-auto leading-relaxed">
                        A Private Client Director will evaluate your styling profile and transmit a physical coordinate invite key to <span className="text-beige-warm font-sans">{inviteEmail}</span> within 72 hours.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowInviteModal(false)}
                      className="text-[9.5px] font-mono tracking-widest uppercase text-gold underline hover:text-beige-warm transition mt-2 cursor-pointer"
                    >
                      Return to Runway
                    </button>
                  </motion.div>
                )}

                <span className="text-[8.5px] font-mono text-beige-warm/20 lowercase tracking-widest">
                  standard privacy encryption certified • ssae-18
                </span>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
