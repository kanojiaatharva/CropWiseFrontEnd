import { GoogleGenAI, GenerateContentResponse, Chat, Type } from "@google/genai";
import type { DiseaseAnalysis } from '../types';

// Fix: Adhere to API key guidelines. The API key must be obtained exclusively from the environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Utility to convert file to base64
const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as data URL."));
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const analyzeCropImage = async (imageFile: File, userPrompt: string): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(imageFile);
    const fullPrompt = `Analyze the provided image of a plant. ${userPrompt}. Identify any visible diseases or pests. Provide a detailed analysis including the potential disease name, a description, common causes, and actionable recommendations for treatment and prevention. Structure your response as a JSON object with keys: "disease", "description", "causes", "recommendations".`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: fullPrompt }] },
       config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            disease: { type: Type.STRING, description: "The name of the identified disease or pest." },
            description: { type: Type.STRING, description: "A detailed description of the disease/pest and its symptoms." },
            causes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Common causes or contributing factors for the disease." },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable recommendations for treatment and prevention." }
          }
        }
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error analyzing crop image:", error);
    return JSON.stringify({ error: "Failed to analyze image. The API may be unavailable or the image could not be processed." });
  }
};

export const getCropAdvisory = async (location: string, soilType: string, cropHistory: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert agricultural advisor. Based on the following details, provide a detailed crop advisory report.
      - Location: ${location}
      - Soil Type: ${soilType}
      - Previous Crop History: ${cropHistory}

      The report should include:
      1.  **Recommended Crops:** A list of 2-3 suitable crops for the next season with justification.
      2.  **Soil Management:** Specific recommendations for soil preparation and fertilization.
      3.  **Pest & Disease Prevention:** Proactive measures to mitigate common risks for the recommended crops in this region.
      4.  **Water Management:** Irrigation advice.

      Provide a concise and actionable report. Use Markdown for formatting.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error getting crop advisory:", error);
    return "Failed to generate advisory. Please check your connection and try again.";
  }
};

export const getMarketPriceAnalysis = async (crop: string, region: string): Promise<string> => {
  try {
    const prompt = `
      Provide a market price analysis for "${crop}" in the "${region}" region.
      Include the following:
      - Current average Mandi (market) price range.
      - A short-term price forecast (next 2-4 weeks).
      - Factors currently influencing the price (e.g., demand, supply, weather).

      Present the information clearly and concisely. Use Markdown for formatting.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error getting market price analysis:", error);
    return "Failed to fetch market analysis. Please try again later.";
  }
};

export const createChat = (): Chat => {
    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: 'You are AgriBot, a friendly and knowledgeable AI assistant for farmers. Answer questions related to agriculture, crop management, pests, fertilizers, and market prices. Provide clear, concise, and practical advice. If you don\'t know an answer, say so honestly. Use simple language.',
      },
    });
}