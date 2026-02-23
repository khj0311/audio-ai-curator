import type { KeywordListDto } from '@/services/api/chatbot';
import { create } from 'zustand';

export type ChatRole = 'user' | 'chatbot' | 'error';

export interface ChatLogItem {
  role: ChatRole;
  message: string;
  url?: string;
  title?: string;
}

interface ChatbotStoreState {
  message: string;
  keywords: KeywordListDto[];
  chatLogList: ChatLogItem[];
  isLoading: boolean;
}

interface ChatbotStoreAction {
  setMessage: (_: string) => void;
  setGreeting: (_: ChatLogItem) => void;
  setKeywords: (_: KeywordListDto[]) => void;
  setChatLogList: (chatLogList: ChatLogItem[]) => void;
  appendChatLog: (_: ChatLogItem) => void;
  setIsLoading: (_: boolean) => void;
}

const defaultChat: ChatbotStoreState = {
  message: '',
  keywords: [],
  chatLogList: [],
  isLoading: false,
};

export const useChatbotStore = create<ChatbotStoreState & ChatbotStoreAction>((set, get) => ({
  ...defaultChat,
  setMessage: (message) => set({ message }),
  setGreeting: (chatLog) => {
    const { chatLogList } = get();
    if (chatLogList.length > 1) {
      if (chatLogList[0].role === 'chatbot') {
        set({ chatLogList: [chatLog, ...chatLogList.splice(1)] });
      } else {
        set({ chatLogList: [chatLog, ...chatLogList] });
      }
    } else {
      set({ chatLogList: [chatLog] });
    }
  },
  setKeywords: (keywords) => set({ keywords }),
  setChatLogList: (chatLogList) => set({ chatLogList }),
  appendChatLog: (chatLog) => {
    const { chatLogList } = get();
    const newChatLogList = [...chatLogList, chatLog];
    set({ chatLogList: newChatLogList });
  },
  setIsLoading: (isLoading) => set({ isLoading }),
}));
