import type { VoiceType } from '@/store/useSettingsStore';
import apiClient, { type ApiResponse } from './client';

export interface ParagraphsDto {
  id: number;
  content: string;
  image: string;
  audio: string;
  duration: number;
  audioDelaySec: number;
  usingPrevImage: boolean;
}

export interface DocentDetailDto {
  id: number;
  pairId: number | null;
  code: string;
  title: string;
  zoneTitle: string;
  audio: string;
  duration: number;
  mapImageUrl: string;
  nextMapImageUrl: string;
  nextRealImageUrl: string;
  paragraphs: ParagraphsDto[];
}

export interface DocentDetailResDto {
  content: DocentDetailDto;
}

export interface DocentDetailReqDto {
  voiceType: VoiceType;
  langCd: string;
}

export async function postDocentDetail(tourId: string, docentId: string, params: DocentDetailReqDto) {
  const { data } = await apiClient.post<ApiResponse<DocentDetailResDto>>(`/api/tours/${tourId}/docents/${docentId}`, null, { params });
  return data.data.content;
}
