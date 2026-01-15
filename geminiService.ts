
import { GoogleGenAI } from "@google/genai";

// Fixed: Always use the named parameter for apiKey and rely exclusively on process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCameraFeed = async (imageUrl: string, location: string) => {
  try {
    // Fetch image as blob for processing
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const reader = new FileReader();
    
    const base64Data = await new Promise<string>((resolve) => {
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.readAsDataURL(blob);
    });

    const result = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Data,
            },
          },
          {
            text: `Act as a professional security analyst. Describe what you see in this security camera feed from the ${location}. Mention any potential risks or notable objects. Be concise.`,
          },
        ],
      },
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    // Fixed: The GenerateContentResponse features a .text property, not a method
    return result.text || "Unable to analyze feed at this time.";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "Analysis service unavailable. Check your API configuration.";
  }
};
