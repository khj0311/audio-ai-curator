import { publicClient, type ApiResponse } from './client';

export type TokenResponse = ApiResponse<{
  username: string;
  accessToken: string;
}>;

export async function getAccessToken() {
  const { data } = await publicClient.get<TokenResponse>('/api/token');
  return data;
}
