import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Sparkles, SendHorizontal, MessageSquare, 
  HelpCircle, Ruler, Scissors, Award, Compass, Minus
} from "lucide-react";
import { ChatMessage } from "../types";
import SizingCalculatorWidget from "./SizingCalculatorWidget";
import ShowroomBookingWidget from "./ShowroomBookingWidget";
import FabricCareWidget from "./FabricCareWidget";

interface ChatWidgetProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  selectedProduct: string;
  setSelectedProduct: (productName: string) => void;
}

export default function ChatWidget({
  isOpen,
  setIsOpen,
  selectedProduct,
  setSelectedProduct,
}: ChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome text
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome-1",
          role: "assistant",
          content: "Welcome to the NEBAS Digital Atelier. I am your Couture Concierge & Sizing Stylist.\n\nI can assist you in composing seasonal capsules, analyzing the hand-weaving of our organic Kyoto silks, or coordinating a private showroom fitting session. How may I refine your selection today?",
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  // Sync styling inquiries when selectedProduct updates
  useEffect(() => {
    if (isOpen && selectedProduct !== "default" && selectedProduct !== "") {
      const productInquiry = `I would love stylistic advice and material details regarding the "${selectedProduct}".`;
      handleSendMessage(productInquiry);
    }
  }, [selectedProduct, isOpen]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const rawText = textToSend ? textToSend.trim() : inputValue.trim();
    if (!rawText) return;

    if (!textToSend) {
      setInputValue("");
    }

    const newUserMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: rawText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsTyping(true);

    try {
      const conversationPayload = [...messages, newUserMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      // Determine category hint
      let queryCategory = "default";
      const qLower = rawText.toLowerCase();
      if (qLower.includes("pair") || qLower.includes("styling") || qLower.includes("wear")) {
        queryCategory = "styling";
      } else if (qLower.includes("size") || qLower.includes("fit") || qLower.includes("measure")) {
        queryCategory = "sizing";
      } else if (qLower.includes("fabric") || qLower.includes("silk") || qLower.includes("wool") || qLower.includes("mill")) {
        queryCategory = "fabrics";
      } else if (qLower.includes("book") || qLower.includes("appointment") || qLower.includes("showroom")) {
        queryCategory = "fitting";
      }

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: conversationPayload,
          category: queryCategory,
        }),
      });

      const data = await res.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data.content,
          timestamp: new Date(),
          interactiveType: data.interactiveType,
        },
      ]);
    } catch (err) {
      console.error("Stylist Chat API Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: "assistant",
          content: "Our private communication frequencies are momentarily saturated. Rest assured, your styling dossier is registered. What general measurements or custom modifications may we investigate next?",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
      // Reset selected product so user can re-trigger
      if (selectedProduct !== "default") {
        setSelectedProduct("default");
      }
    }
  };

  const triggerQuickPrompt = (promptText: string) => {
    handleSendMessage(promptText);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Sparkles Button */}
      {!isOpen && (
        <motion.button
          id="toggle-stylist-btn"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-charcoal to-obsidian text-gold shadow-3xl hover:border-gold hover:bg-obsidian transition-colors cursor-pointer shadow-black/80 group focus:outline-none"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="relative">
            <Sparkles className="h-6 w-6 text-gold group-hover:rotate-12 transition-transform duration-300" />
            <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-gold-dim"></span>
            </span>
          </div>
        </motion.button>
      )}

      {/* Expandable Chat Body */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="stylist-console"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="absolute bottom-0 right-0 flex h-[620px] w-[360px] sm:w-[420px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian/95 shadow-3xl shadow-black/90 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="relative border-b border-white/5 bg-charcoal px-5 py-4.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 bg-obsidian">
                    <Sparkles className="h-4.5 w-4.5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-normal tracking-wider text-beige-warm flex items-center gap-2">
                       Personal Couture Stylist
                      <span className="rounded-full bg-gold/10 px-1.5 py-0.5 text-[8px] font-mono font-medium text-gold">
                        ACTIVE
                      </span>
                    </h4>
                    <p className="text-[9px] text-beige-warm/40 font-mono tracking-widest uppercase">NEBAS Private Salon</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    id="minimize-stylist-btn"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[10px] font-mono tracking-widest text-beige-warm hover:border-gold/30 hover:bg-gold/15 hover:text-gold transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
                    onClick={() => setIsOpen(false)}
                    title="Minimize Concierge Window"
                  >
                    <Minus className="h-3.5 w-3.5 stroke-[2]" />
                    <span>Minimize</span>
                  </button>

                  <button
                    id="close-chat-btn"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-rose-950/30 bg-rose-950/10 text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-500 transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
                    onClick={() => setIsOpen(false)}
                    title="Close Stylist Console"
                  >
                    <X className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Status Ribbon */}
              <div className="mt-3.5 flex items-center justify-between rounded bg-charcoal/80 border border-white/5 px-2.5 py-1 text-[9px] font-mono text-gold/80">
                <span>Secure encryption. Sizing & fitting prioritized.</span>
                <span>NEBAS HAUTE</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto bg-gradient-to-b from-obsidian to-charcoal/40 p-5 space-y-4">
              {messages.map((msg) => {
                const isBot = msg.role === "assistant";
                return (
                  <div key={msg.id} className={`flex gap-3 ${isBot ? "" : "justify-end"}`}>
                    {isBot && (
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/10 bg-charcoal flex-none self-end">
                        <span className="font-serif text-[11px] text-gold pl-0.5">N</span>
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                        isBot
                          ? "bg-charcoal/80 border border-white/5 text-beige-warm rounded-bl-none font-sans"
                          : "bg-gold text-obsidian font-medium rounded-br-none shadow-md shadow-gold/5"
                      }`}
                    >
                      {msg.content.split("\n\n").map((para, i) => (
                        <p key={i} className={i > 0 ? "mt-2" : ""}>
                          {para}
                        </p>
                      ))}

                      {/* Dynamic interactive concierge tools */}
                      {isBot && msg.interactiveType === "sizing_calculator" && (
                        <SizingCalculatorWidget />
                      )}
                      {isBot && msg.interactiveType === "showroom_booking" && (
                        <ShowroomBookingWidget />
                      )}
                      {isBot && msg.interactiveType === "fabric_care_guide" && (
                        <FabricCareWidget />
                      )}

                      <div
                        className={`text-[8.5px] mt-2 flex justify-end font-mono ${
                          isBot ? "text-beige-warm/30" : "text-obsidian/40"
                        }`}
                      >
                        {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/10 bg-charcoal flex-none self-end">
                    <Sparkles className="h-3.5 w-3.5 text-gold animate-spin" />
                  </div>
                  <div className="max-w-[50px] rounded-xl rounded-bl-none border border-white/5 bg-charcoal/80 px-3 py-2 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="h-1 w-1 animate-bounce rounded-full bg-gold"></div>
                      <div className="h-1 w-1 animate-bounce rounded-full bg-gold delay-75"></div>
                      <div className="h-1 w-1 animate-bounce rounded-full bg-gold delay-150"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Stylist Prompts */}
            <div className="border-t border-white/5 bg-obsidian px-4 py-3">
              <p className="text-[8.5px] uppercase tracking-widest text-beige-warm/30 font-mono mb-2 px-1 font-bold">Select Stylist Topic:</p>
              <div className="flex flex-wrap gap-2 max-h-[72px] overflow-y-auto no-scrollbar">
                <button
                  onClick={() => triggerQuickPrompt("What coordinates and accessories pair beautifully with winter drape coats?")}
                  className="rounded border border-white/5 bg-charcoal/50 px-2 py-1 text-[9.5px] text-beige-warm/80 hover:border-gold-muted hover:text-gold transition duration-200 cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Scissors className="h-3 w-3 text-gold/60" />
                  Pairing Consult
                </button>
                <button
                  onClick={() => triggerQuickPrompt("How do I verify absolute sizing compatibility for NEBAS dresses and jackets?")}
                  className="rounded border border-white/5 bg-charcoal/50 px-2 py-1 text-[9.5px] text-beige-warm/80 hover:border-gold-muted hover:text-gold transition duration-200 cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Ruler className="h-3 w-3 text-gold/60" />
                  Sizing Protocol
                </button>
                <button
                  onClick={() => triggerQuickPrompt("Detail the traditional weaving mills in Kyoto and Biella where NEBAS fabrics are made.")}
                  className="rounded border border-white/5 bg-charcoal/50 px-2 py-1 text-[9.5px] text-beige-warm/80 hover:border-gold-muted hover:text-gold transition duration-200 cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Award className="h-3 w-3 text-gold/60" />
                  Weaving Heritage
                </button>
                <button
                  onClick={() => triggerQuickPrompt("Lock a private fitting salon appointment in Milan, Tokyo or Paris.")}
                  className="rounded border border-white/5 bg-charcoal/50 px-2 py-1 text-[9.5px] text-beige-warm/80 hover:border-gold-muted hover:text-gold transition duration-200 cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Compass className="h-3 w-3 text-gold/60" />
                  Private Salon Location
                </button>
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 border-t border-white/5 bg-charcoal/30 p-3"
            >
              <input
                id="stylist-input"
                type="text"
                placeholder="Inquire about draping, sizes, fabrics..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 rounded-xl border border-white/10 bg-charcoal px-3 py-2 text-xs text-beige-warm placeholder-beige-warm/20 focus:border-gold/40 focus:outline-none"
              />
              <button
                id="send-stylist-btn"
                type="submit"
                className="flex h-8.5 w-8.5 flex-none items-center justify-center rounded-xl bg-gold text-obsidian hover:bg-gold-muted transition-all cursor-pointer focus:outline-none"
                title="Send Inquiry"
              >
                <SendHorizontal className="h-4 w-4" />
              </button>
              
              <button
                id="bottom-close-stylist-btn"
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-8.5 items-center gap-1 px-3 rounded-xl border border-rose-950/40 bg-rose-950/20 text-[10px] font-mono font-bold tracking-widest text-rose-300 uppercase hover:bg-rose-900/60 hover:text-white transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
                title="Close Stylist Console"
              >
                <X className="h-3 w-3 stroke-[2.5]" />
                <span>Close</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
