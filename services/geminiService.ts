
import { GoogleGenAI, Type } from "@google/genai";
import { TarotCard, CardState, ReadingResponse, SpreadContext } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function getTarotReading(spread: CardState[], context: SpreadContext): Promise<ReadingResponse> {
  const cardsInfo = spread.map((s, i) => {
    const pos = context.positions[i] || `Card ${i + 1}`;
    return `${pos}: ${s.card.name} (${s.isReversed ? 'Reversed' : 'Upright'})`;
  }).join(", ");
  
  const prompt = `Perform a high-end, editorial tarot reading for a ${context.name} ritual.
  The cards drawn are: ${cardsInfo}.
  
  The tone must be:
  - Professional, grounded, and emotionally intelligent.
  - Minimalist and intentional, like a high-end luxury book imprint.
  - Crucially: Incorporate the "Reversed" meanings. Reversed cards often indicate internal energy, shadow traits, or internal resistance.
  - Address each card position (${context.positions.join(", ")}) specifically in the interpretation.

  Provide a summary of the overall energy, an interpretation for each specific card tied to its position, and a final piece of advice.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          cards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                interpretation: { type: Type.STRING },
                orientation: { type: Type.STRING, enum: ['upright', 'reversed'] },
                positionName: { type: Type.STRING }
              },
              required: ["id", "interpretation", "orientation"]
            }
          },
          advice: { type: Type.STRING }
        },
        required: ["summary", "cards", "advice"]
      }
    }
  });

  try {
    const text = response.text || "{}";
    const data = JSON.parse(text) as ReadingResponse;
    // Map back the IDs carefully to match our drawn cards order
    data.cards = data.cards.map((item, idx) => ({
      ...item,
      id: spread[idx]?.card.id || item.id,
      positionName: context.positions[idx] || item.positionName
    }));
    return data;
  } catch (e) {
    console.error("Failed to parse reading response", e);
    throw new Error("The oracle is silent today.");
  }
}
