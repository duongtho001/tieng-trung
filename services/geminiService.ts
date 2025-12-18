
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getMnemonic(hanzi: string, pinyin: string, meaning: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Explain the origin or a creative mnemonic to remember the Chinese character "${hanzi}" (pinyin: ${pinyin}, meaning: ${meaning}). Keep it short and engaging for a learner.`,
        config: {
          temperature: 0.7,
        },
      });
      return response.text || "No mnemonic found.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to get mnemonic right now.";
    }
  }

  async getAiFeedback(mistakes: string[]): Promise<string> {
    if (mistakes.length === 0) return "Great job! No mistakes found.";
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I missed these words in my Chinese quiz: ${mistakes.join(', ')}. Can you give me a quick tip or connection between them to help me remember?`,
      });
      return response.text || "Keep practicing!";
    } catch (error) {
      return "Focus on the radicals of these characters to remember them better.";
    }
  }
}

export const gemini = new GeminiService();
