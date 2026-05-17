import { NextRequest, NextResponse } from 'next/server'
import { sendChatMessage } from '@/lib/gemini'
import { ChatMessage } from '@/types'

interface ChatRequestBody {
  messages: ChatMessage[]
  message: string
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as ChatRequestBody
    const reply = await sendChatMessage(body.messages, body.message)
    return NextResponse.json({ reply })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
