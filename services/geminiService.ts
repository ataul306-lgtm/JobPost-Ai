import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Platform, CommentData } from "../types";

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
      description: "10 polite, professional, but strong replies to skeptics."
    },
    followUp: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "10 human-like follow-up comments."
    }
  },
  required: ["viral", "curiosity", "softCTA", "keyboardFight", "followUp"]
};

export const generateComments = async (offerType: string, platform: Platform, apiKey?: string): Promise<CommentData> => {
  // Use provided key or fallback to environment variable
  const finalApiKey = apiKey || process.env.API_KEY;

  if (!finalApiKey) {
    throw new Error("API Key is missing. Please enter your Gemini API Key.");
  }

  // Initialize client dynamically with the specific key
  const ai = new GoogleGenAI({ apiKey: finalApiKey });

  const prompt = `
    You are a world-class expert social media copywriter specializing in the USA job market. 
    
    Task: Generate a set of high-conversion comments for a job offer post.
    
    Context:
    - Offer Type: "${offerType}"
    - Platform: "${platform}"
    - Target Audience: Job seekers in the USA (United States).
    - Goal: Drive engagement and conversions (applications/DMs) while handling skepticism professionally.
    
    Requirements:
    1. Tone should be perfectly adapted to ${platform}:
       - LinkedIn: Professional, encouragement-focused.
       - TikTok/Instagram/YouTube: Visual, trendy, using relevant emojis.
       - Reddit: Authentic, skeptical but interested.
       - Facebook: Community-focused, relatable.
    2. All content must be optimized for USA job-post conversions (American English idioms and spelling).
    3. Generate EXACTLY the following counts and styles:
    
       - **50 Viral Comments**: Short, punchy, relatable, and high-energy. Things people say to boost the algorithm or express excitement.
       - **20 Curiosity Comments**: Teasers, hooks, questions that make others want to click "See more" or DM.
       - **10 Soft CTA Comments**: Gentle nudges. "How do I apply?", "Sent you a DM", "Is this still open?".
       - **10 'Keyboard Fight Winning' Replies**: Polite, professional, but STRONG. These are replies to skeptics or haters. They must shut down negativity with class and facts.
       - **10 Human-Like Follow-Up Comments**: Comments to bump the post 2-3 days later. "Just checking DMs now!", "Still looking for 2 more people!", etc.
    
    Return the result strictly as JSON based on the schema provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: commentSchema,
        temperature: 0.75, // Slightly higher for viral variety
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No content generated");
    }

    return JSON.parse(jsonText) as CommentData;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate comments. Please check your API key and try again.");
  }
};