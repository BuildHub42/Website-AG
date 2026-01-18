
import { GoogleGenAI } from "@google/genai";

// Initialize the client. The API_KEY is guaranteed to be in process.env per the prompt/vite config.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

/**
 * Rewrites the provided text based on a user instruction.
 */
export const rewriteContent = async (currentText: string, instruction: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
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
