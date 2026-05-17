import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { ChatMessage } from '@/types';

export function getGeminiModel(): GenerativeModel {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? '');
  return genAI.getGenerativeModel({ model: 'gemini-pro' });
}

export async function sendChatMessage(
  _messages: ChatMessage[],
  _newMessage: string
): Promise<string> {
  return 'Gemini integration coming soon.';
}
