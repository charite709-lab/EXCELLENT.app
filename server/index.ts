import express from 'express';
import { getRateLimiter } from '../lib/rate-limit';
import { streamChatReply } from '../lib/services/chat-service';
import { env } from '../lib/env';

const app = express();
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const { userId, conversationId, message, stream } = req.body || {};
    if (!userId || !message) {
      res.status(400).json({ error: 'Missing userId or message' });
      return;
    }

    const limiter = getRateLimiter(env.RATE_LIMIT_RPM);
    const result = limiter.check(userId);
    if (!result.ok) {
      res.status(429).set('Retry-After', String(Math.max(0, Math.ceil((result.info.resetAt - Date.now()) / 1000)))).json({ error: 'Rate limit exceeded' });
      return;
    }

    if (stream === false) {
      let reply = '';
      let meta: any;
      const gen = streamChatReply({ userId, conversationId, message });
      while (true) {
        const { value, done } = await gen.next();
        if (done) { meta = value; break; }
        reply += value;
      }
      res.json({ conversationId: meta.conversationId, reply, model: meta.model, usage: { promptTokens: meta.promptTokens, completionTokens: meta.completionTokens, totalTokens: meta.totalTokens } });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const gen = streamChatReply({ userId, conversationId, message });

    (async () => {
      try {
        for await (const chunk of gen) {
          res.write(`data: ${JSON.stringify({ delta: chunk })}\n\n`);
        }
        res.write('event: end\n');
        res.write('data: {}\n\n');
        res.end();
      } catch (err) {
        res.write('event: error\n');
        res.write(`data: ${JSON.stringify({ error: 'stream_error' })}\n\n`);
        res.end();
      }
    })();
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default app;

if (process.env.NODE_ENV !== 'test') {
  const port = process.env.PORT ? Number(process.env.PORT) : 3000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}
