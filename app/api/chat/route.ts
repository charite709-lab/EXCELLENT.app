// Next.js-style route handler (not executed in tests but provided per ticket)
import { getRateLimiter } from '../../../lib/rate-limit';
import { streamChatReply } from '../../../lib/services/chat-service';
import { env } from '../../../lib/env';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userId: string | undefined = body.userId;
    const message: string | undefined = body.message;
    const conversationId: string | undefined = body.conversationId;
    const stream: boolean = body.stream !== false; // default true

    if (!userId || !message) {
      return new Response(JSON.stringify({ error: 'Missing userId or message' }), { status: 400 });
    }

    const limiter = getRateLimiter(env.RATE_LIMIT_RPM);
    const result = limiter.check(userId);
    if (!result.ok) {
      return new Response(JSON.stringify({ error: 'Rate limit exceeded' }), {
        status: 429,
        headers: { 'Retry-After': String(Math.max(0, Math.ceil((result.info.resetAt - Date.now()) / 1000))) },
      });
    }

    if (!stream) {
      // Non-streaming fallback
      let meta: any;
      let reply = '';
      const gen = streamChatReply({ userId, conversationId, message });
      while (true) {
        const { value, done } = await gen.next();
        if (done) { meta = value; break; }
        reply += value as string;
      }
      return new Response(JSON.stringify({ conversationId: meta.conversationId, reply, model: meta.model, usage: { promptTokens: meta.promptTokens, completionTokens: meta.completionTokens, totalTokens: meta.totalTokens } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const encoder = new TextEncoder();
    const streamRs = new ReadableStream({
      async start(controller) {
        try {
          const gen = streamChatReply({ userId, conversationId, message });
          for await (const chunk of gen) {
            controller.enqueue(encoder.encode(chunk));
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(streamRs, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
}
