import { NextResponse } from 'next/server'
import { getConversations } from './store'

export async function GET() {
  const convs = getConversations()
  return NextResponse.json(convs)
}
