import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import { OptimizationFramework, OptimizationResponse } from '../types';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizePrompt = async (
  rawPrompt: string,
  framework: OptimizationFramework
): Promise<OptimizationResponse> => {
  
  let userContent = `原始提示词 (Raw Prompt):\n${rawPrompt}`;
  
  if (framework !== OptimizationFramework.AUTO) {
    userContent += `\n\n请强制使用 ${framework} 框架进行构建。`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userContent,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            thought_process: {
              type: Type.STRING,
              description: "Analysis of user intent and strategy selection in Chinese"
            },
            optimized_prompt: {
              type: Type.STRING,
              description: "The complete, rewritten prompt in Markdown"
            },
            enhancements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of specific improvements made in Chinese"
            }
          },
          required: ["thought_process", "optimized_prompt", "enhancements"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini 未返回任何响应。");
    }

    return JSON.parse(text) as OptimizationResponse;

  } catch (error) {
    console.error("Error optimizing prompt:", error);
    throw error;
  }
};