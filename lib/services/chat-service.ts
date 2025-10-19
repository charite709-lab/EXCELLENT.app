import { prisma, ensureDatabase } from '../db';
import { DEFAULT_SYSTEM_PROMPT, type ChatMessage } from '../openai/prompts/chat';
import { streamChatCompletion } from '../openai/client';

export type Roles = 'system' | 'user' | 'assistant';

export type ChatRequest = {
  userId: string;
  conversationId?: string;
  message: string;
  systemPrompt?: string;
  model?: string;
};

export type ChatResponseMeta = {
  conversationId: string;
  reply: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
};

export async function createConversationIfNeeded(userId: string, conversationId?: string) {
  await ensureDatabase();
  if (conversationId) {
    const conv = await prisma.conversation.findFirst({ where: { id: conversationId, userId } });
    if (conv) return conv.id;
  }
  const conv = await prisma.conversation.create({ data: { userId } });
  return conv.id;
}

export async function addMessage(conversationId: string, role: Roles, content: string, meta?: Partial<{ model: string; promptTokens: number; completionTokens: number; totalTokens: number; latencyMs: number }>) {
  await ensureDatabase();
  await prisma.message.create({
    data: {
      conversationId,
      role,
      content,
      model: meta?.model,
      promptTokens: meta?.promptTokens,
      completionTokens: meta?.completionTokens,
      totalTokens: meta?.totalTokens,
      latencyMs: meta?.latencyMs,
    },
  });
}

export async function* streamChatReply(req: ChatRequest): AsyncGenerator<string, ChatResponseMeta, void> {
  const conversationId = await createConversationIfNeeded(req.userId, req.conversationId);

  await addMessage(conversationId, 'user', req.message);
  const systemPrompt = req.systemPrompt ?? DEFAULT_SYSTEM_PROMPT;
  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: req.message },
  ];

  const started = Date.now();
  const { stream } = await streamChatCompletion({ messages, model: req.model });
  let reply = '';
  let meta: { model: string; promptTokens: number; completionTokens: number; totalTokens: number } | undefined;
  while (true) {
    const { value, done } = await stream.next();
    if (done) {
      meta = value as any;
      break;
    }
    const chunk = value as any;
    if (chunk?.type === 'text' && chunk.content) {
      reply += chunk.content;
      yield chunk.content;
    }
  }
  const latencyMs = Date.now() - started;
  const model = meta?.model ?? req.model ?? 'gpt-4o-mini';
  const promptTokens = meta?.promptTokens ?? 0;
  const completionTokens = meta?.completionTokens ?? 0;
  const totalTokens = meta?.totalTokens ?? promptTokens + completionTokens;

  await addMessage(conversationId, 'assistant', reply, {
    model,
    promptTokens,
    completionTokens,
    totalTokens,
    latencyMs,
  });

  return { conversationId, reply, model, promptTokens, completionTokens, totalTokens, latencyMs };
}
