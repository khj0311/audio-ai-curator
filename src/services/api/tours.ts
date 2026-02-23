import type { VoiceType } from '@/store/useSettingsStore';
import apiClient, { type ApiResponse } from './client';

export type TourType = 'MAIN' | 'SHORT' | 'LONG';
export interface TourListDto {
  id: number;
  title: string;
  type: TourType;
  summary: string;
  sortOrder: number;
  voiceType: 'MALE' | 'FEMALE';
  totalCount: number;
  totalDuration: number;
  thumbnail: string;
}

export interface TourListResDto {
  page: {
    pageNo: number;
    total: number;
    totalPages: number;
    content: TourListDto[];
  };
}

export interface TourListReqDto {
  pageNo?: number;
  paginate?: number;
  sortBy?: string;
  orderBy?: string;
  voiceType: string;
  langCd: string;
}

export async function getTours(params: TourListReqDto) {
  const { data } = await apiClient.get<ApiResponse<TourListResDto>>('/api/tours', { params });
  return data.data;
}

export interface DocentListDto {
  id: number;
  title: string;
  duration: number;
  code: string;
}
export interface ZoneListDto {
  id: number;
  title: string;
  docents: DocentListDto[];
}

export interface TourDetailDto {
  id: number;
  pairId: number | null;
  title: string;
  type: TourType;
  summary: string;
  description: string | null;
  defVoiceType: VoiceType;
  introGifImageUrl: string;
  introImageUrl: string;
  entranceImageUrl: string;
  startImageUrl: string;
  totalCount: number;
  totalDuration: number;
  zones: ZoneListDto[];
}

export interface TourDetailResDto {
  content: TourDetailDto;
}

export interface TourDetailReqDto {
  voiceType: VoiceType;
  langCd: string;
}

export async function postTourDetails(tourId: string, params: TourDetailReqDto) {
  const { data } = await apiClient.post<ApiResponse<TourDetailResDto>>(`/api/tours/${tourId}`, null, { params });
  return data.data.content;
}
