import apiClient, { type ApiResponse } from './client';

export interface DocentAudioPlayResDto {
  recordId: number;
}

export interface DocentAudioPlayReqDto {
  tourId: string;
  zoneId: string;
  docentId: string;
}

export async function postDocentAudioPlay(params: DocentAudioPlayReqDto) {
  const { data } = await apiClient.post<ApiResponse<DocentAudioPlayResDto>>('/api/dashboards/docent-plays/start', params);

  return data.data;
}
