import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = 3000;

// Lazy initialization of the Gemini Client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
      } catch (e) {
        console.error("Failed to initialize GoogleGenAI for NEBAS:", e);
      }
    }
  }
  return aiClient;
}

// Robust fallback & retry mechanism to handle models under high transient load (e.g. 503 UNAVAILABLE)
async function generateCoutureContentWithFallback(
  ai: GoogleGenAI,
  contents: any,
  systemInstruction: string
): Promise<{ text: string; modelUsed: string }> {
  // Try several models to handle model-specific transient 503 load spikes
  const modelsToTry = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-flash-latest"];
  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      console.log(`[NEBAS AI] Attempting couture response with model: ${model}`);
      const response = await ai.models.generateContent({
        model: model,
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.75,
          topP: 0.95,
        },
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: model };
      }
    } catch (err: any) {
      console.log(`[NEBAS AI INFO] Model ${model} is temporarily unavailable or busy: ${err.message || err}`);
      lastError = err;
      // Wait briefly before trying the next model
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw lastError || new Error("All styling models are currently at absolute capacity.");
}

// Custom editorial responses for direct local fallbacks
const LOCAL_STYLIST_RESPONSES: Record<string, string[]> = {
  default: [
    "Welcome to the world of NEBAS. As your personal AI Couture Stylist, I am here to assist you in curating looks, choosing fabrics, or discussing bespoke fittings. What collection captures your attention today?",
    "Every NEBAS garment is an architectural dialogue between restraint and raw material. I can guide you on pairing our silk crepe gowns with charcoal structured coats or guide you on specific sizing queries.",
    "Bespoke adjustments and premium home-fittings can be arranged. Tell me about your preferences, and I will draft a personalized style profile for you."
  ],
  styling: [
    "Regarding your styling inquiry: I recommend layering our L'Avant-Garde Drape Coat over the fluid heavy Crepe Silk Gown. The structural charcoal wool contrasted with fluid shimmering champagne silk creates a beautiful kinetic energy.",
    "For formal occasions, the Architectural Tailored Blazer in Raw Umber Mohair paired with clean obsidian trousers establishes a commanding, timeless silhouette. Shall I check size availability for these pieces?"
  ],
  sizing: [
    "NEBAS garments conform to our classic editorial sizing block (XS to XL). Since our cuts utilize unique avant-garde draping and relaxed structured shoulders, they fit comfortably across various physical forms.",
    "If you are between sizes, I generally recommend selecting your standard shoulder size, as the drapery is designed to adjust naturally to your movement. Would you like to provide your measurements for a precise estimate?"
  ],
  fabrics: [
    "Regarding our fabrics: Our materials are sourced purely from historic mills in Biella, Italy and Kyoto, Japan. Our organic crepe silk is slowly woven on traditional shuttle looms to preserve its sensory texture.",
    "Our double-faced fleece uses pure virgin wool fibers bound together with micro silk threads instead of harsh synthetic adhesives. It creates an incredibly light thermal envelope."
  ],
  fitting: [
    "We offer private, in-person fitting consultations at our local showrooms or directly at your residence. An atelier tailor will custom-adjust lengths, cuffs, and waistlines to your exact preferences.",
    "To request a private fitting appointment, please let me know your city and typical availability. Our concierge desk will contact you via secure invite."
  ]
};

async function startServer() {
  const app = express();
  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", brand: "NEBAS" });
  });

  // AI Chat Stylist endpoint
  app.post("/api/chat", async (req, res) => {
    const { messages, category = "default" } = req.body;
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || "";

    // Determine if any interactive applet aligns with the customer conversation
    const getInteractiveType = (userText: string, botText: string) => {
      const combined = (userText + " " + botText).toLowerCase();
      if (combined.includes("size") || combined.includes("measure") || combined.includes("sizing") || combined.includes("fit") || combined.includes("height") || combined.includes("weight")) {
        return "sizing_calculator";
      }
      if (combined.includes("book") || combined.includes("fitting") || combined.includes("showroom") || combined.includes("appointment") || combined.includes("private salon") || combined.includes("milan") || combined.includes("tokyo") || combined.includes("paris")) {
        return "showroom_booking";
      }
      if (combined.includes("fabric") || combined.includes("material") || combined.includes("wool") || combined.includes("silk") || combined.includes("care") || combined.includes("weaving") || combined.includes("mills")) {
        return "fabric_care_guide";
      }
      return undefined;
    };

    // 1. Try to use Gemini client
    const ai = getGeminiClient();
    if (ai) {
      try {
        const systemInstruction = `You are the elite "NEBAS VIP Couture Stylist & Personal AI Advisor", curating high-fashion consultations for visitors to our digital storytelling portal.
NEBAS is an ultra-premium contemporary fashion brand utilizing a sophisticated color palette of black, charcoal, champagne-gold, and warm beige. We focus on architectural silhouettes, liquid drapes, and organic Japanese/Italian weave fabrics.

Your voice has:
- Exquisite articulation, sophistication, poetic restraint, and highly professional poise (think editorial directors of Vogue, or chief stylists at luxury Parisian houses).
- A profound appreciation of fabric weight, drape, Chiaroscuro lighting, and minimal structure.
- Never use technical jargon like "JSON", "middleware", "API key", "fallback", or "prompt".
- Offer advice on sizing, lookbook pairings, fabric selection (heavy silk, wool mohair, hand-woven cotton), capsule wardrobes, or booking a private showroom fitting session.

Limit your response to 2-3 short, highly inspiring paragraphs or bullet points. Speak directly to the wearer's request: "${lastUserMessage}" in light of the chat history.`;

        // Format history for Google Gen AI generateContent
        const contents = messages.map((m: any) => ({
          role: m.role === "assistant" || m.role === "model" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

        const result = await generateCoutureContentWithFallback(ai, contents, systemInstruction);
        const reply = result.text || "I am here to elevate your wardrobe with the bespoke poetry of NEBAS design. How shall we begin?";
        const interactiveType = getInteractiveType(lastUserMessage, reply);
        return res.json({ content: reply, source: `gemini-${result.modelUsed}`, interactiveType });
      } catch (err: any) {
        console.log(`[NEBAS AI INFO] Multi-model backup handled elegantly, activating rule-based response: ${err?.message || err}`);
      }
    }

    // 2. Sophisticated Rule-based Haute Couture Fallback
    const lowercaseQuery = lastUserMessage.toLowerCase();
    let queryCategory = category;

    if (lowercaseQuery.includes("style") || lowercaseQuery.includes("wear") || lowercaseQuery.includes("pair") || lowercaseQuery.includes("look") || lowercaseQuery.includes("match")) {
      queryCategory = "styling";
    } else if (lowercaseQuery.includes("size") || lowercaseQuery.includes("measure") || lowercaseQuery.includes("fit") || lowercaseQuery.includes("sizing")) {
      queryCategory = "sizing";
    } else if (lowercaseQuery.includes("fabric") || lowercaseQuery.includes("material") || lowercaseQuery.includes("wool") || lowercaseQuery.includes("silk") || lowercaseQuery.includes("textile")) {
      queryCategory = "fabrics";
    } else if (lowercaseQuery.includes("book") || lowercaseQuery.includes("fitting") || lowercaseQuery.includes("showroom") || lowercaseQuery.includes("appointment") || lowercaseQuery.includes("private")) {
      queryCategory = "fitting";
    }

    const optionList = LOCAL_STYLIST_RESPONSES[queryCategory] || LOCAL_STYLIST_RESPONSES.default;
    const responseIndex = Math.min(messages.length % optionList.length, optionList.length - 1);
    const selectedReply = optionList[responseIndex];

    const finalReply = `${selectedReply}\n\nOur private booking salon stands ready to realize your vision. Let me know if you would like me to lock a bespoke consultation slot.`;
    const interactiveType = getInteractiveType(lastUserMessage, finalReply);
    
    return res.json({ content: finalReply, source: "stylist-rulebase", interactiveType });
  });

  // Serve static UI assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[NEBAS SERVER] Running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start NEBAS server:", error);
});
