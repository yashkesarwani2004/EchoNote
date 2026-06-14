import { GoogleGenAI } from "@google/genai";

import { TRANSCRIPTION_PROMPT } from "@/lib/constants";

export async function transcribeAudio(params: {
  buffer: Buffer;
  mimeType: string;
}) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      { text: TRANSCRIPTION_PROMPT },
      {
        inlineData: {
          mimeType: params.mimeType,
          data: params.buffer.toString("base64"),
        },
      },
    ],
  });

  const transcript = response.text?.trim();

  if (!transcript) {
    throw new Error("Failed to generate transcript.");
  }

  return transcript;
}
