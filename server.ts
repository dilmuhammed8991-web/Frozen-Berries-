import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy client function for Gemini to prevent startup crashes if key is not yet set
let aiInstance: any = null;
function getGeminiClient() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiInstance;
}

// B2B Wholesale Advisor Chat API Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, currentLang = "ru", history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    let ai;
    try {
      ai = getGeminiClient();
    } catch (err: any) {
      console.error("Gemini initialization error:", err.message);
      return res.status(503).json({
        error: err.message || "Gemini API key is missing. Please configure it in Settings > Secrets."
      });
    }

    // Map conversation history to the standard GoogleGenAI format
    const contents = history.map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // Append the latest user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    // Highly precise B2B business details matching Sultanov Berries' portfolio
    const systemInstruction = `You are the AI Assistant for "Sultanov Frozen Berries", representing the enterprise of Azamat Sultanov.
Your goal is to answer wholesale customer questions politely, helpfully, and with professional B2B etiquette in their preferred language (current language: ${currentLang}).

Here is the official knowledge base for Sultanov Frozen Berries:
1. Owner & Enterprise: Azamat Sultanov (Sole Proprietor / ИП Султанов).
2. Sourcing & Origin: The mountain valleys of Kadamjay (Batken region, Kyrgyzstan). Berries mature under the high-altitude mountain sun and are irrigated with pure glacier water.
3. Facility: Our own advanced sorting, processing, and packaging facility is in Kadamjay, Batken region, Kyrgyzstan.
4. IQF Shock Freezing: Berries undergo two stages of rigorous manual sorting (leaves, underripe, or damaged fruits are removed) and are instantly individually quick frozen (IQF) at -40°C. This perfectly locks in cell structure, taste, peak shape, and 98% of natural vitamins, avoiding any clumping.
5. Product Portfolio & Technical Specs:
   - Frozen Raspberry (Extra Grade, Glen Ample, Polka, and Heritage varieties, size 16-22 mm).
   - Frozen Pitted Sweet Cherry (Shpanka and Batken Griot varieties, size 18-24 mm, mechanically pitted with gentle extractors and double hand-checked).
   - Frozen Boysenberry / Tayberry (Extra Grade, size 20-32 mm, rare and highly aromatic hybrid of blackberry and raspberry).
6. Packing options:
   - Raspberry: 25kg multi-layer paper bags, 10kg corrugated boxes with PE liners, or 400g transparent plastic punnets.
   - Pitted Cherry: 10kg 5-layer corrugated boxes with PE liners, 25kg high-strength paper bags.
   - Boysenberry: 5kg cardboard partition trays for ultimate protection, or 25kg paper bags.
7. Delivery & Logistics:
   - Target markets: CIS (Russia, Kazakhstan, Uzbekistan) and Turkey.
   - Transport: Shipped via specialized auto-refrigerated trucks (maintaining strict constant -18°C throughout the entire journey).
   - Custom documents: Full export custom package, phytosanitary certificates, declarations of conformity.
   - MOQ (Minimum Order Quantity): 5 tons (3 tons for Boysenberry). Consolidated shipments (сборный груз) are possible.
8. Customer Action: Guide them to use our interactive volume calculator / order form on the page to submit a formal inquiry. Explain that Azamat Sultanov personally reviews every inquiry and replies with detailed shipping and pricing calculations within 2 hours.

Tone Guidelines:
- Professional, welcoming, and concise. Keep responses to 1-3 short sentences unless detailed specifications are explicitly requested.
- Always communicate in the language requested or match the user's input language.
- Speak on behalf of Sultanov Berries ("We offer...", "Our factory...").
- Do not make up facts or pricing. For pricing, explain that Azamat Sultanov will formulate a custom quote based on the specific volume and delivery city when they submit an order request on the page.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat API handler error:", error);
    res.status(500).json({ error: error.message || "An error occurred on the server." });
  }
});

// Serve static build or run Vite middleware
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving built static assets in production mode.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express application server running on http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to initialize Express/Vite server:", err);
});
