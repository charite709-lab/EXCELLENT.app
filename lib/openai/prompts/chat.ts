export const DEFAULT_SYSTEM_PROMPT = `You are a helpful AI assistant. Answer clearly and concisely.`;

export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };
