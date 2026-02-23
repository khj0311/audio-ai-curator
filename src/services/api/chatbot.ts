import apiClient, { type ApiResponse } from './client';

// [GET] Chat List
export interface ChatListDto {
  id: number;
  query: string;
  response: string;
  url: string;
  title: string;
}
export interface ChatListResDto {
  chats: ChatListDto[];
}
export async function getChatList() {
  const { data } = await apiClient.get<ApiResponse<ChatListResDto>>('/api/chats');
  return data.data.chats;
}

// [GET] Greeting Message & Keywords
export interface KeywordListDto {
  keyword: string;
  sortOrder: number;
}
export interface ChatbotResDto {
  greeting: string;
  keywords: KeywordListDto[];
}
export interface ChatbotReqDto {
  langCd: string;
}
export async function getChatbot(params: ChatbotReqDto) {
  const { data } = await apiClient.get<ApiResponse<ChatbotResDto>>('/api/chats/words', { params });
  return data.data;
}

// [POST] Chat Ask
export interface ChatAskResDto {
  question: string;
  response: string;
  url: string;
  title: string;
}
export type ChatAskTypes = 'NORMAL' | 'QUICKLINK' | 'RECOMMENDED' | 'ADMIN';
export interface ChatAskReqDto {
  question: string;
  langCd: string;
  type: ChatAskTypes;
  quickLinkId?: number;
}

export async function postChatAsk(payload: ChatAskReqDto) {
  const { data } = await apiClient.post<ApiResponse<ChatAskResDto>>('/api/chats', payload);
  return data;
}
