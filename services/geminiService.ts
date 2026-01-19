import { GoogleGenAI } from "@google/genai";

// Lazy initialization to prevent app crash on load if key is missing
let ai: GoogleGenAI | null = null;

const getClient = () => {
  if (ai) return ai;

  // Access Vite env variable
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    console.warn("Missing VITE_GEMINI_API_KEY");
    return null;
  }

  ai = new GoogleGenAI({ apiKey });
  return ai;
};

/**
 * Rewrites the provided text based on a user instruction.
 */
export const rewriteContent = async (currentText: string, instruction: string): Promise<string> => {
  try {
    const client = getClient();
    if (!client) {
      throw new Error("API Key not configured");
    }

    const response = await client.models.generateContent({
      model: 'gemini-2.0-flash-exp', // Updated model
      contents: `
        You are an expert copywriter for "Build42", a high-end tech consultancy.
        Rewrite the following text based on this instruction: "${instruction}"
        
        Original: "${currentText}"
        
        Rules:
        1. Return ONLY the rewritten text. No markdown, no quotes, no conversational filler.
        2. Maintain a professional, operational, and high-velocity tone.
      `,
    });

    return response.text?.trim() || currentText;
  } catch (error) {
    console.error("Gemini Rewrite Error:", error);
    throw new Error("Failed to generate content.");
  }
};
