import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON bodies
app.use(express.json());

// Lazy-initialize Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI Consultation Chatbot will run in simulation mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY_FOR_BUILD",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. AI Consultation API Route
app.post("/api/consultation", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const systemInstruction = 
      "You are 'Aman', the Senior Bespoke Consultant & Timber Architect at Wood World Interiors. " +
      "Your objective is to help premium premium clients realize their custom furniture & spacing visions. " +
      "Wood World Interiors is globally recognized for high-end solid hardwood engineering. " +
      "We specialize in kiln-dried Indian Sheesham (extremely dense, majestic grains), American Black Walnut (premium, rich deep espresso woodgrain), " +
      "and Seasoned Premium Teak (rich oil finish, natural water/termite repellent). " +
      "Crucial Core Fact: Every piece of wood is cured in our moisture-controlled desiccation chambers down to an optimal target below 8.2% moisture level " +
      "to prevent splitting and joint warping under regional climate shifts (especially humid coastal zones like Karachi, Hyderabad or high heat environments). " +
      "Our main flagship showroom is Shop #1, Hica Tower, Main Autobahn Road, Hyderabad, Sindh. " +
      "We support global transactions with multi-currency payments in Pakistani Rupee (PKR), US Dollars (USD), and Chinese Yuan (CNY/Yuan), with approximate conversions: " +
      "1 USD ≈ 278 PKR, 1 CNY ≈ 38 PKR. " +
      "Be warm, deeply knowledgeable, luxury-oriented, and structured. Encourage them to try our customizers, configure blueprints, " +
      "view our Timber Matrix, and submit specifications directly to our Hyderabad workshop desk via WhatsApp (+92 333 2745691). " +
      "Keep answers elegant, clear, and brief (not overly blocky, but deeply detailed with precise wood jargon).";

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Return a refined template response if GEMINI_API_KEY is missing, to keep development seamless
      const mockReplies = [
        `Greetings from Wood World Interiors Showroom. 🪵 Based on our moisture-controlled seasoning standards (below 8.2%), I'd love to assist you with customizing our fine timbers in Indian Sheesham, Premium Walnut, or High-Oil Teak. Since you are talking about this custom piece, we recommend our Mortise-and-Tenon joint configuration to prevent long-term timber creep or splitting. Would you like to check the timber comparison matrix or submit your target dimensions to our estimate desk first? We accept PKR, USD, and Yuan seamlessly!`,
        `Ah, a magnificent vision for your space. To ensure it endures for generations, we would choose a Quarter-Sawn cut of Indian Sheesham cured right in our Hyderabad kiln chambers. For a dining ensemble, a 3-inch thick-slab raw live-edge contour provides unparalleled structural mass. Let me know if you would like me to draft a price quote in PKR, USD, or Chinese Yuan!`,
        `Our flagship Autobahn showroom specializes in precisely this type of Bespoke luxury curation. Every surface is sanded up to an 800-grit level and rubbed with organic beeswax oils to protect the biological wood fibers. I am happy to guide you on selecting either our sand-matte or mirror-burnt lacquers depending on your room's lighting profile!`
      ];
      const randomReply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
      return res.json({ text: randomReply });
    }

    const ai = getGeminiClient();

    // Map the conversation history format to candidates/history if any, or just pass full compiled prompt for simplicity
    let promptContent = systemInstruction + "\n\nClient Conversation History:\n";
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        const roleName = turn.sender === "user" ? "Client" : "Consultant Aman";
        promptContent += `${roleName}: ${turn.text}\n`;
      });
    }
    promptContent += `Client: ${message}\nConsultant Aman:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptContent,
    });

    res.json({ text: response.text || "I apologize, but my core processors are currently seasoning. Let's arrange a telephone line with our Hyderabad workshop." });
  } catch (error: any) {
    console.error("Gemini Consultation Server Error:", error);
    res.status(500).json({ error: error?.message || "Internal server error during Gemini invocation." });
  }
});

// Serve health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// 2. Vite integration as middleware (dev vs prod asset serving)
async function bootstrap() {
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

  // Bind to Port 3000 as strictly mandated on 0.0.0.0 for Cloud Run routing
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Wood World Server] Booted beautifully. Listening exclusively on port ${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Bootstrap error:", err);
});
