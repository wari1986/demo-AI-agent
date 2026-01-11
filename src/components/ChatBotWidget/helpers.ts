import type { ChatBotAgentMessage, ChatBotAgentResponse, ChatMessage } from '@/types';

export const createMessageId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `msg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
};

export const toApiMessages = (messages: ChatMessage[]): ChatBotAgentMessage[] =>
  messages.map(({ role, content }) => ({ role, content }));

export const getReplyText = (data: ChatBotAgentResponse | null) => {
  const reply = data?.reply;
  if (typeof reply === 'string' && reply.trim().length > 0) {
    return reply;
  }
  return 'I did not get a response. Please try again in a moment.';
};
