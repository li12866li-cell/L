import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Standard JSON body parser
app.use(express.json());

// Initialize the official Google Gen AI SDK
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Please configure it in your Settings > Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API endpoint for Lemon Wisdom
app.post("/api/gemini/lemon", async (req, res) => {
  try {
    const ai = getAiClient();
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is missing on this container. Please head to settings inside AI Studio is set it up."
      });
    }

    const prompt = "请写一句简短、唯美、富有诗意和哲理的中文句子，关于柠檬树、自然规律、耐心生长的力量或者收获的喜悦。只返回句子本身，不要带任何多余的解释、前言或引号。字数严格控制在30字以内。";
    
    let resultText = "";
    try {
      // Aim for the specific user-requested creative model
      const gRes = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-09-2025",
        contents: prompt
      });
      resultText = gRes.text || "";
    } catch (err: any) {
      console.warn("gemini-2.5-flash-preview-09-2025 failed, falling back to gemini-3.5-flash. Error: ", err?.message || err);
      // Failover to standard highly robust basic text model
      const gRes = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });
      resultText = gRes.text || "";
    }

    // Standard raw cleansing of quotes, trim spaces
    let cleanText = resultText.trim().replace(/^["'「『"“]|["'」』”]$/g, '').trim();

    return res.json({ text: cleanText });
  } catch (error: any) {
    console.error("Gemini API Error details:", error);
    return res.status(500).json({
      error: error?.message || "Internal server error fetching your celestial lemon quote."
    });
  }
});

async function startServer() {
  // Vite Integration for development vs production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Server integrated Vite in development mode.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    // Serve production static assets compiled under dist
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Server serves production assets from dist/.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Cosmic Server] Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
