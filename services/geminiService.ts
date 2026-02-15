import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the Gemini API client
// Note: In a production environment, you should proxy requests through a backend
// to keep your API key secure. For this demo, we use it directly.
const ai = new GoogleGenAI({ apiKey });

export const generateAIResponse = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I'm currently offline (API Key missing). Please contact the clinic directly.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are "DentalBot", a helpful, friendly, and professional AI assistant for "Dental Hub", a dental clinic. 
        Your goal is to answer patient questions about dental procedures, oral hygiene, and the clinic's services.
        
        Key Info:
        - Clinic Name: Dental Hub
        - Services: Implants, Braces, Whitening, Root Canal, Cosmetic Dentistry.
        - Tone: Empathetic, professional, concise.
        
        Rules:
        - Do NOT give medical diagnosis. Always advise visiting a dentist for a professional opinion.
        - If asked about prices, say "Please visit us for a consultation to get an accurate quote."
        - Keep responses under 100 words unless necessary.
        `,
      }
    });

    return response.text || "I apologize, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};
