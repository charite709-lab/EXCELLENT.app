import { NextRequest, NextResponse } from 'next/server'
import { addMessage, getMessages } from '../../store'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  const msgs = getMessages(id)
  return NextResponse.json(msgs)
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params
  const body = await req.json()
  const content = String(body?.content ?? '')
  const result = addMessage(id, content)
  return NextResponse.json(result)
}
