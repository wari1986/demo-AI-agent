type ChatBotAgentMessage = {
  role: 'assistant' | 'user';
  content: string;
};

type ChatBotAgentRequest = {
  messages: ChatBotAgentMessage[];
  slug: string;
  token?: string | null;
  provider?: string;
  model?: string;
};

type ChatBotAgentResponse = {
  reply?: string | null;
};

export type { ChatBotAgentMessage, ChatBotAgentRequest, ChatBotAgentResponse };
