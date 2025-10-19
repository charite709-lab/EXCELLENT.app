import { z } from 'zod';
import {
  createConversationSchema,
  updateConversationSchema,
  createMessageSchema,
  updateMessageSchema,
  messageRoleEnum,
  messageTypeEnum,
} from '../validators/conversation';

export type CreateConversationInput = z.infer<typeof createConversationSchema>;
export type UpdateConversationInput = z.infer<typeof updateConversationSchema>;
export type CreateMessageInput = z.infer<typeof createMessageSchema>;
export type UpdateMessageInput = z.infer<typeof updateMessageSchema>;
export type MessageRole = z.infer<typeof messageRoleEnum>;
export type MessageType = z.infer<typeof messageTypeEnum>;
