import type { DocentDetailDto } from '@/services/api/docent';
import { highlightGuideMocks } from '../docents/highlightGuide';
import { inDepthGuideMocks } from '../docents/inDepthGuide';
import { newProductSpotlightMocks } from '../docents/newProductSpotlight';

export const docentDetailMock: Record<string, DocentDetailDto[]> = {
  1: highlightGuideMocks,
  2: inDepthGuideMocks,
  3: newProductSpotlightMocks,
};
