import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Platform, CommentData } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const commentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    viral: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "50 viral, high-engagement comments."
    },
    curiosity: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "20 comments creating intrigue or asking questions."
    },
    softCTA: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "10 comments with soft calls to action."
    },
    keyboardFight: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "10 polite, professional, but firm replies to skeptics."
    },
    followUp: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "10 human-like follow-up comments."
    }
  },
  required: ["viral", "curiosity", "softCTA", "keyboardFight", "followUp"]
};

export const generateComments = async (offerType: string, platform: Platform): Promise<CommentData> => {
  const prompt = `
    You are a world-class expert social media copywriter specializing in the USA job market. 
    
    Task: Generate a set of comments for a job offer post.
    
    Context:
    - Offer Type: "${offerType}"
    - Platform: "${platform}"
    - Target Audience: Job seekers in the USA.
    
    Requirements:
    1. Tone should be perfectly adapted to ${platform} (e.g., LinkedIn is professional, TikTok is casual/trendy, Reddit is authentic/skeptical).
    2. All content must be optimized for conversions and engagement.
    3. Generate EXACTLY the following counts:
       - 50 Viral Comments (Short, punchy, relatable)
       - 20 Curiosity Comments (teasers, hooks)
       - 10 Soft CTA Comments (encouraging DMs or link clicks without being spammy)
       - 10 "Keyboard Fight Winning" Replies (Handling "is this a scam?", "fake", or rude comments with class and authority)
       - 10 Human-Like Follow-Up Comments (To bump the post later)
    
    Return the result strictly as JSON based on the schema provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: commentSchema,
        temperature: 0.7, // Slight creativity, but focused
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No content generated");
    }

    return JSON.parse(jsonText) as CommentData;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate comments. Please try again.");
  }
};