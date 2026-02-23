import { postChatAsk, type ChatAskTypes, type ChatListDto } from '@/services/api/chatbot';
import { useChatbotStore } from '@/store/useChatbotStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useTokenStore } from '@/store/useTokenStore';
import { useEffect, useRef, useState } from 'react';
import { useChatbot, useChatList } from './queries/chatbot';

export function useInitChatLog() {
  const getToken = useTokenStore((s) => s.getToken());
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const { refetch: getUseChatList } = useChatList();
  const { refetch: getUseChatbot } = useChatbot();
  const chatLogList = useChatbotStore((s) => s.chatLogList);
  const appendChatLog = useChatbotStore((s) => s.appendChatLog);
  const setGreeting = useChatbotStore((s) => s.setGreeting);
  const setKeywords = useChatbotStore((s) => s.setKeywords);

  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!getToken || !langCd) return;

    const runChatList = async function () {
      if (chatLogList.length > 0) return;

      try {
        const res = await getUseChatList();
        if (res.data) {
          if (res.data.length > 0) {
            res.data.map((item) => {
              appendChatLog({ role: 'user', message: item.query });
              appendChatLog({
                role: 'chatbot',
                message: item.response,
                url: item.url ? item.url : '',
                title: item.title ? item.title : 'Learn more on Samsung.com',
              });
            });
          }
        }
      } catch {
        throw new Error('Error');
      }
    };

    const runChatWords = async function () {
      try {
        const res = await getUseChatbot();
        if (res.data) {
          const result = res.data;
          if (result.greeting) setGreeting({ role: 'chatbot', message: result.greeting });
          setKeywords(res.data.keywords);
        }
      } catch {
        throw new Error('Error');
      }
    };

    const init = async function () {
      await runChatList();
      await runChatWords();
    };

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      init();
    }, 100);
  }, [appendChatLog, chatLogList.length, getToken, getUseChatList, getUseChatbot, langCd, setGreeting, setKeywords]);
}

type SendMessageParams<T extends ChatAskTypes> = T extends 'QUICKLINK'
  ? { message: string; quicklinkId?: number }
  : { message: string; quicklinkId?: never };

export function useSendMessage<T extends ChatAskTypes>(type: T) {
  const langCd = useSettingsStore((s) => s.settings.langCd);
  const setMessage = useChatbotStore((s) => s.setMessage);
  const appendChatLog = useChatbotStore((s) => s.appendChatLog);
  const setIsLoading = useChatbotStore((s) => s.setIsLoading);
  const [answer, setAnswer] = useState<string>('');

  const { refetch: getUseChatList } = useChatList();

  const sendMessage = async ({ message, quicklinkId }: SendMessageParams<T>) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || !langCd) return;

    if (type !== 'QUICKLINK') {
      appendChatLog({ role: 'user', message: trimmedMessage });
    }
    setIsLoading(true);
    setMessage('');

    try {
      const chatList: ChatListDto[] = (await getUseChatList()).data ?? [];
      const isQuicklinkDuplicate = type === 'QUICKLINK' && chatList.some((c) => c.query === trimmedMessage);

      const res = await postChatAsk({
        question: trimmedMessage,
        langCd,
        type,
        quickLinkId: type === 'QUICKLINK' ? quicklinkId : undefined,
      });

      if (res.data) {
        const { response, url, title } = res.data;

        if (!isQuicklinkDuplicate) {
          if (type === 'QUICKLINK') {
            appendChatLog({ role: 'user', message: trimmedMessage });
          }
          appendChatLog({
            role: 'chatbot',
            message: response,
            url: url ? url : '',
            title: title ? title : 'Learn more on Samsung.com',
          });
        }
        setAnswer(response);
      }
    } catch {
      appendChatLog({ role: 'error', message: '[Error] Invalid Response' });
    } finally {
      setIsLoading(false);
    }
  };

  return { answer, sendMessage };
}
