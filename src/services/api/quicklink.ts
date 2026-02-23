import apiClient, { type ApiResponse } from './client';

export interface QuickLinkItem {
  id: number;
  url?: string;
  title?: string;
  keyword: string;
}

export interface QuickLinkResDto {
  links: QuickLinkItem[];
}

export interface QuickLinkReqDto {
  langCd: string;
}

export async function getQuickLink(docentId: string, params: QuickLinkReqDto) {
  const { data } = await apiClient.get<ApiResponse<QuickLinkResDto>>(`/api/quick-links/${docentId}`, { params });
  return data.data;
}
