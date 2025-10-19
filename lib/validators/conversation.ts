import { z } from 'zod';

// Enums mirroring Prisma enums
export const messageRoleEnum = z.enum(['system', 'user', 'assistant']);
export const messageTypeEnum = z.enum(['TEXT', 'IMAGE', 'EVENT']);

const textContentSchema = z.object({ text: z.string().min(1) });
const imageContentSchema = z.object({ url: z.string().url(), alt: z.string().optional() });
const eventContentSchema = z.object({ event: z.string().min(1), data: z.record(z.any()).optional() });

export const messageContentSchemas = {
  TEXT: textContentSchema,
  IMAGE: imageContentSchema,
  EVENT: eventContentSchema,
} as const;

export type TextContent = z.infer<typeof textContentSchema>;
export type ImageContent = z.infer<typeof imageContentSchema>;
export type EventContent = z.infer<typeof eventContentSchema>;

export const createMessageBaseSchema = z.object({
  conversationId: z.string().cuid(),
  senderId: z.string().cuid().optional(),
  role: messageRoleEnum,
  type: messageTypeEnum,
  content: z.union([z.string(), z.record(z.any())]),
  metadata: z.record(z.any()).optional(),
});

export const createMessageSchema = createMessageBaseSchema.superRefine((val, ctx) => {
  switch (val.type) {
    case 'TEXT': {
      const c = typeof val.content === 'string' ? { text: val.content } : val.content;
      const r = textContentSchema.safeParse(c);
      if (!r.success) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invalid TEXT content. Expected { text: string } or string.' });
      }
      break;
    }
    case 'IMAGE': {
      const r = imageContentSchema.safeParse(val.content);
      if (!r.success) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invalid IMAGE content. Expected { url: string, alt?: string }.' });
      break;
    }
    case 'EVENT': {
      const r = eventContentSchema.safeParse(val.content);
      if (!r.success) ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invalid EVENT content. Expected { event: string, data?: object }.' });
      break;
    }
  }
});

export const updateMessageSchema = z.object({
  id: z.string().cuid(),
  content: z.union([textContentSchema, imageContentSchema, eventContentSchema]).optional(),
  metadata: z.record(z.any()).nullable().optional(),
  isDeleted: z.boolean().optional(),
});

export const createConversationSchema = z.object({
  title: z.string().min(1).optional(),
  isGroup: z.boolean().default(false).optional(),
  participantIds: z.array(z.string().cuid()).min(1),
  initialMessage: z
    .object({ role: messageRoleEnum, type: messageTypeEnum, content: z.union([z.string(), z.record(z.any())]) })
    .optional(),
});

export const updateConversationSchema = z.object({
  id: z.string().cuid(),
  title: z.string().min(1).nullable().optional(),
  titleGenerated: z.boolean().optional(),
  isDeleted: z.boolean().optional(),
});

export const conversationIdParamSchema = z.object({ id: z.string().cuid() });

export const paginationSchema = z.object({
  cursor: z.string().cuid().nullable().optional(),
  limit: z.number().int().min(1).max(100).default(20),
});

export function normalizeMessageContent(type: z.infer<typeof messageTypeEnum>, content: unknown) {
  if (type === 'TEXT') {
    return typeof content === 'string' ? { text: content } : content;
  }
  return content;
}
