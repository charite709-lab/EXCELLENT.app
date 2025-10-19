import OpenAI from 'openai';
import { isMockMode } from '../env';
import type { ChatMessage } from './prompts/chat';

export type StreamChunk = { type: 'text'; content: string };
export type CompletionMeta = {
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
};

export type StreamResult = {
  stream: AsyncGenerator<StreamChunk, CompletionMeta, void>;
};

function estimateTokens(text: string) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length * 1.3));
}

export async function streamChatCompletion(params: {
  messages: ChatMessage[];
  model?: string;
  temperature?: number;
}): Promise<StreamResult> {
  const model = params.model ?? 'gpt-4o-mini';

  if (isMockMode) {
    const answer = mockAnswer(params.messages);
    async function* gen(): AsyncGenerator<StreamChunk, CompletionMeta, void> {
      const parts = chunkText(answer, 12);
      for (const p of parts) {
        await sleep(5);
        yield { type: 'text', content: p };
      }
      const meta: CompletionMeta = {
        model: 'mock-gpt-4o-mini',
        promptTokens: estimateTokens(params.messages.map((m) => m.content).join(' ')),
        completionTokens: estimateTokens(answer),
        totalTokens: estimateTokens(params.messages.map((m) => m.content).join(' ')) + estimateTokens(answer),
      };
      return meta;
    }
    return { stream: gen() };
  }

  const client = new OpenAI({});
  const response = await client.chat.completions.create({
    model,
    messages: params.messages,
    temperature: params.temperature ?? 0.2,
    stream: true,
  });

  async function* gen(): AsyncGenerator<StreamChunk, CompletionMeta, void> {
    let text = '';
    let promptTokens = 0;
    let completionTokens = 0;
    for await (const event of response) {
      const content = event.choices?.[0]?.delta?.content ?? '';
      if (content) {
        text += content;
        completionTokens += estimateTokens(content);
        yield { type: 'text', content };
      }
      if (event.usage) {
        promptTokens = event.usage.prompt_tokens ?? promptTokens;
      }
    }
    const meta: CompletionMeta = {
      model,
      promptTokens,
      completionTokens,
      totalTokens: promptTokens + completionTokens,
    };
    return meta;
  }

  return { stream: gen() };
}

function chunkText(s: string, n = 20) {
  const parts: string[] = [];
  for (let i = 0; i < s.length; i += n) parts.push(s.slice(i, i + n));
  return parts;
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function mockAnswer(messages: ChatMessage[]): string {
  const last = messages.filter((m) => m.role === 'user').pop();
  if (!last) return 'Hello!';
  if (/hello|hi/i.test(last.content)) return 'Hello! How can I help you today?';
  return `You said: ${last.content}`;
}
