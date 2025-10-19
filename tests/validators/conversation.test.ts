import { describe, it, expect } from 'vitest';
import {
  createConversationSchema,
  createMessageSchema,
  updateConversationSchema,
  updateMessageSchema,
  messageRoleEnum,
  messageTypeEnum,
} from '../../lib/validators/conversation';

function isCuid(str: string) {
  // basic check for cuid format (starts with 'c' and length > 20)
  return /^c[a-z0-9]{24,}$/.test(str);
}

describe('Conversation validators', () => {
  it('validates creating a conversation', () => {
    const participantIds = ['ckq2t8k5l0000000000000001', 'ckq2t8k5l0000000000000002'];
    const input = {
      title: 'Chat',
      isGroup: true,
      participantIds,
      initialMessage: {
        role: messageRoleEnum.enum.user,
        type: messageTypeEnum.enum.TEXT,
        content: 'Hello world',
      },
    } as const;

    const parsed = createConversationSchema.parse(input);
    expect(parsed.title).toBe('Chat');
    expect(parsed.isGroup).toBe(true);
    expect(parsed.participantIds).toEqual(participantIds);
  });

  it('rejects empty participants', () => {
    expect(() => createConversationSchema.parse({ participantIds: [] })).toThrow();
  });
});

describe('Message validators', () => {
  const conversationId = 'ckq2t8k5l0000000000000009';
  const senderId = 'ckq2t8k5l0000000000000008';

  it('validates TEXT message with string content', () => {
    const input = {
      conversationId,
      senderId,
      role: messageRoleEnum.enum.user,
      type: messageTypeEnum.enum.TEXT,
      content: 'Hello',
    } as const;
    const parsed = createMessageSchema.parse(input);
    expect(parsed.content).toBe('Hello');
  });

  it('validates TEXT message with object content', () => {
    const input = {
      conversationId,
      senderId,
      role: messageRoleEnum.enum.user,
      type: messageTypeEnum.enum.TEXT,
      content: { text: 'Hello' },
    } as const;
    const parsed = createMessageSchema.parse(input);
    expect((parsed.content as any).text).toBe('Hello');
  });

  it('validates IMAGE message', () => {
    const input = {
      conversationId,
      senderId,
      role: messageRoleEnum.enum.user,
      type: messageTypeEnum.enum.IMAGE,
      content: { url: 'https://example.com/image.png' },
    } as const;
    const parsed = createMessageSchema.parse(input);
    expect((parsed.content as any).url).toContain('https://');
  });

  it('validates EVENT message', () => {
    const input = {
      conversationId,
      role: messageRoleEnum.enum.system,
      type: messageTypeEnum.enum.EVENT,
      content: { event: 'joined', data: { userId: senderId } },
    } as const;
    const parsed = createMessageSchema.parse(input);
    expect((parsed.content as any).event).toBe('joined');
  });

  it('round-trips message payloads through JSON', () => {
    const inputs = [
      {
        conversationId,
        senderId,
        role: messageRoleEnum.enum.user,
        type: messageTypeEnum.enum.TEXT,
        content: 'Hello there',
      },
      {
        conversationId,
        senderId,
        role: messageRoleEnum.enum.user,
        type: messageTypeEnum.enum.TEXT,
        content: { text: 'Hello there' },
      },
      {
        conversationId,
        role: messageRoleEnum.enum.system,
        type: messageTypeEnum.enum.EVENT,
        content: { event: 'system_notice', data: { foo: 'bar' } },
      },
    ] as const;

    for (const input of inputs) {
      const parsed = createMessageSchema.parse(input);
      const json = JSON.stringify(parsed);
      const roundTrip = JSON.parse(json);
      const parsedAgain = createMessageSchema.parse(roundTrip);
      expect(parsedAgain).toEqual(parsed);
    }
  });

  it('validates message updates', () => {
    const input = {
      id: 'ckq2t8k5l0000000000000007',
      content: { text: 'Edited' },
      metadata: { edited: true },
      isDeleted: false,
    } as const;
    const parsed = updateMessageSchema.parse(input);
    expect(isCuid(parsed.id)).toBe(true);
  });
});
