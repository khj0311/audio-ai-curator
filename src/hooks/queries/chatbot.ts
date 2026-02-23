import { getChatbot, getChatList, type ChatbotResDto, type ChatListDto } from '@/services/api/chatbot';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useQuery } from '@tanstack/react-query';
import { alwaysFresh } from './presets';

export function useChatList() {
  return useQuery<ChatListDto[]>({
    queryKey: ['chatbot', 'list'],
    queryFn: () => getChatList(),
    ...alwaysFresh,
  });
}

export function useChatbot() {
  const langCd = useSettingsStore((s) => s.settings.langCd);

  return useQuery<ChatbotResDto>({
    queryKey: ['chatbot', 'keyword', langCd],
    queryFn: () => getChatbot({ langCd }),
    ...alwaysFresh,
  });
}

// export function useChatAsk() {
//   return useMutation<ChatAskResDto, unknown, ChatAskReqDto>({
//     mutationFn: (data) => postChatAsk(data),
//   });
// }

// export function useChatSend(question: string, type: ChatAskTypes, hasUrl: boolean) {
//   const langCd = useSettingsStore((s) => s.settings.langCd);
//   const query = useQuery<ChatAskResDto>({
//     queryKey: ['chatbot', 'ask'],
//     queryFn: () => postChatAsk({ question, langCd, type, hasUrl }),
//     ...alwaysFresh,
//   });

//   return query;
// }
