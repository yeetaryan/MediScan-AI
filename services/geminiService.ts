
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeLabReport = async (base64Pdf: string): Promise<AnalysisResponse> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Act as an expert medical pathologist and patient advocate. 
    Analyze the provided lab report PDF.
    1. Extract all test results accurately.
    2. Identify values that are outside the reference range.
    3. Categorize risk as 'low', 'normal', 'medium', or 'high' based on how far the values deviate from normal.
    4. Provide a patient-friendly summary explaining what the results mean overall.
    5. Suggest non-urgent follow-up questions or lifestyle adjustments.
    
    IMPORTANT: Provide clear, structured data. Do not use overly complex jargon in the summary.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "application/pdf",
              data: base64Pdf
            }
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A simple, friendly summary of the report." },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Follow-up suggestions or questions for a doctor."
          },
          results: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                test_name: { type: Type.STRING },
                value: { type: Type.STRING },
                unit: { type: Type.STRING },
                reference_range: { type: Type.STRING },
                interpretation: { type: Type.STRING },
                risk_level: { type: Type.STRING, description: "low, normal, medium, high" }
              },
              required: ["test_name", "value", "unit", "reference_range", "interpretation", "risk_level"]
            }
          }
        },
        required: ["summary", "results", "suggestions"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Empty response from AI");
  
  return JSON.parse(text) as AnalysisResponse;
};
