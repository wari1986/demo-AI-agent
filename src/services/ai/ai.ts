import type { ChatBotAgentRequest, ChatBotAgentResponse } from '@/types';
import { apiClient } from '@/lib/http/axios';
import { useMutation, type UseMutationResult } from '@tanstack/react-query';

const fetchChatBotAgent = async ({
  messages,
  slug,
  token,
  provider,
  model,
}: ChatBotAgentRequest): Promise<ChatBotAgentResponse> => {
  const response = await apiClient.post<ChatBotAgentResponse>('/api/chat', {
    messages,
    slug,
    token,
    provider,
    model,
  });

  return response.data;
};

const useChatBotAgent = (): UseMutationResult<
  ChatBotAgentResponse,
  Error,
  ChatBotAgentRequest
> => {
  return useMutation({
    mutationFn: (payload: ChatBotAgentRequest) => fetchChatBotAgent(payload),
  });
};

export { useChatBotAgent };
