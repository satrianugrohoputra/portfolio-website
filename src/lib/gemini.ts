import {
  GoogleGenerativeAI,
  HarmBlockThreshold,
  HarmCategory,
} from "@google/generative-ai";
import { ChatRole } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? "");

const SYSTEM_INSTRUCTION = `You are an intelligent portfolio assistant for a software engineer's personal website.
Your role is to answer questions about the engineer's projects, skills, experience, and background
in a helpful, concise, and professional manner. Keep answers under 150 words unless asked for more detail.
Do not answer questions unrelated to the engineer's portfolio or professional topics.`;

const safetySettings = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
];

export interface GeminiHistoryEntry {
  role: ChatRole;
  parts: string;
}

/**
 * Send a message to Gemini and get a streamed or full text response.
 * @param message  - The user's current message.
 * @param history  - Previous conversation turns for context.
 */
export async function sendMessage(
  message: string,
  history: GeminiHistoryEntry[] = []
): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
    safetySettings,
  });

  const chat = model.startChat({
    history: history.map((h) => ({
      role: h.role,
      parts: [{ text: h.parts }],
    })),
    generationConfig: {
      maxOutputTokens: 512,
      temperature: 0.7,
    },
  });

  const result = await chat.sendMessage(message);
  const response = result.response;
  return response.text();
}
