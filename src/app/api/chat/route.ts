import { NextRequest, NextResponse } from "next/server";
import { sendMessage } from "@/lib/gemini";
import { ChatRequest, ChatResponse } from "@/types";

// Lightweight rate-limit: max 20 requests per IP per minute (in-memory, resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;

  entry.count++;
  return true;
}

export async function POST(req: NextRequest): Promise<NextResponse<ChatResponse>> {
  // ── Rate limiting ──────────────────────────────────────────────────────
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "anonymous";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { reply: "", error: "Rate limit exceeded. Please wait a moment." },
      { status: 429 }
    );
  }

  // ── Parse + validate body ──────────────────────────────────────────────
  let body: ChatRequest;
  try {
    body = (await req.json()) as ChatRequest;
  } catch {
    return NextResponse.json(
      { reply: "", error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const { message, history } = body;

  if (!message || typeof message !== "string" || message.trim().length === 0) {
    return NextResponse.json(
      { reply: "", error: "Message must be a non-empty string." },
      { status: 400 }
    );
  }

  if (message.length > 1000) {
    return NextResponse.json(
      { reply: "", error: "Message too long (max 1000 characters)." },
      { status: 400 }
    );
  }

  // ── Call Gemini ────────────────────────────────────────────────────────
  try {
    const reply = await sendMessage(message.trim(), history ?? []);
    return NextResponse.json({ reply }, { status: 200 });
  } catch (err: unknown) {
    console.error("[/api/chat] Gemini error:", err);
    return NextResponse.json(
      { reply: "", error: "AI service temporarily unavailable. Please try again." },
      { status: 502 }
    );
  }
}

// Block other HTTP methods
export function GET(): NextResponse {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405 });
}
