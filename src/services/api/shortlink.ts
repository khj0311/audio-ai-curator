import apiClient, { type ApiResponse } from './client';

export type ShortLinkTypes = 'MAIN' | 'TOUR' | 'DOCENT';

export interface ShortLinkResDto {
  id: number;
  destType: ShortLinkTypes;
  mainTourId?: number;
}

export interface ShortLinkReqDto {
  code: string;
}

export async function getShortLink(code: string) {
  const { data } = await apiClient.get<ApiResponse<ShortLinkResDto>>(`/api/short-links/${code}`);
  return data.data;
}
