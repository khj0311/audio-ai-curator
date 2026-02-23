import type { ShortLinkResDto } from '@/services/api/shortlink';

export const shortlinkMock: { [key in string]: ShortLinkResDto } = {
  A01: {
    id: 0,
    destType: 'MAIN',
  },
  A02: {
    id: 1,
    destType: 'TOUR',
  },
  A03: {
    id: 2,
    destType: 'DOCENT',
    mainTourId: 8,
  },
  A04: {
    id: 2,
    destType: 'TOUR',
  },
  A05: {
    id: 13,
    destType: 'DOCENT',
    mainTourId: 8,
  },
};
