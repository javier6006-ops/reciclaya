import { GoogleGenAI, Type } from "@google/genai";
import { WasteCategory } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const identifyWaste = async (base64Image: string, mimeType: string): Promise<WasteCategory> => {
  const imagePart = fileToGenerativePart(base64Image, mimeType);
  const prompt = `Analiza esta imagen e identifica el residuo principal. Clasifícalo en una de las siguientes categorías: 'Plástico', 'Papel', 'Vidrio', 'Metal', 'Orgánico', o 'No reciclable'. Devuelve solo el nombre de la categoría. Si no estás seguro o no es un residuo claro, clasifícalo como 'No reciclable'.`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, {text: prompt}] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    category: {
                        type: Type.STRING,
                        enum: Object.values(WasteCategory),
                        description: "La categoría del residuo identificado."
                    }
                }
            }
        }
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);

    if (result.category && Object.values(WasteCategory).includes(result.category)) {
      return result.category as WasteCategory;
    } else {
      return WasteCategory.NO_RECICLABLE;
    }
  } catch (error) {
    console.error("Error identifying waste:", error);
    return WasteCategory.NO_RECICLABLE;
  }
};
