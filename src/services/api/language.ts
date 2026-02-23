import apiClient, { type ApiResponse } from './client';

export interface LanguageItemDto {
  id: number;
  code: string;
  korean: string;
  english: string;
  localName: string;
  countryCode: string;
  isMajor: boolean;
  priority: number;
  sortOrder: number;
  isActive: boolean;
}

export interface LanguageListDto {
  items: LanguageItemDto[];
}

export async function getLanguages() {
  const { data } = await apiClient.get<ApiResponse<LanguageItemDto[]>>('/api/commons/languages');
  return data.data;
}
