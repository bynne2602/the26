import { GoogleGenAI } from "@google/genai";

// Initialize the client. 
// Note: In a real production app, never expose keys on client side without a proxy.
// For this demo environment structure, we use process.env.API_KEY as instructed.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSmartBrief = async (userIdea: string, language: 'en' | 'vi' = 'en'): Promise<string> => {
  if (!userIdea) return "";

  try {
    const model = ai.models;
    
    const prompt = `
      You are an expert creative director at a high-end design agency.
      A potential client has sent this rough idea: "${userIdea}".
      
      Please expand this into a structured, professional 150-word project brief.
      Include these sections:
      - Project Summary
      - Key Objectives
      - Suggested Creative Direction
      
      The user's selected language is: ${language === 'vi' ? 'Vietnamese' : 'English'}.
      Please generate the response in ${language === 'vi' ? 'Vietnamese' : 'English'}.
      
      Keep the tone professional, inspiring, and concise. Do not use markdown formatting like bolding, just plain text with line breaks.
    `;

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate brief. Please try again.";
  } catch (error) {
    console.error("Error generating brief:", error);
    return "Our creative AI is currently brainstorming elsewhere. Please contact us directly.";
  }
};