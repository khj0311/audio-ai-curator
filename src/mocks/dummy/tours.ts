import type { TourDetailDto, TourListResDto } from '@/services/api/tours';

export const toursMock: TourListResDto = {
  page: {
    pageNo: 0,
    total: 0,
    totalPages: 0,
    content: [
      {
        id: 1,
        title: 'Highlight Guide',
        type: 'MAIN',
        summary: 'A quick run through every spot',
        sortOrder: 1,
        voiceType: 'FEMALE',
        totalCount: 49,
        totalDuration: 1380,
        thumbnail: '/assets/images/Highlight Guide_thumbnail.png',
      },
      {
        id: 2,
        title: 'In-Depth Guide',
        type: 'LONG',
        summary: 'A full explanation across the exhibition',
        sortOrder: 2,
        voiceType: 'FEMALE',
        totalCount: 49,
        totalDuration: 2500,
        thumbnail: '/assets/images/In-Depth Guide_thumbnail.png',
      },
      {
        id: 3,
        title: 'New Product Spotlight',
        type: 'LONG',
        summary: 'A highlight of breakthrough products',
        sortOrder: 3,
        voiceType: 'FEMALE',
        totalCount: 29,
        totalDuration: 1574,
        thumbnail: '/assets/images/New Product Spotlight_thumbnail.png',
      },
    ],
  },
};

export const tourDetailsMock: TourDetailDto[] = [
  {
    id: 1,
    title: 'Highlight Guide',
    type: 'MAIN',
    summary: 'A quick run through every spot',
    description: null,
    defVoiceType: 'FEMALE',
    pairId: 2,
    introImageUrl: '/assets/images/Highlight Guide_introImage.png',
    introGifImageUrl: '/assets/images/Highlight Guide_introGifImage.gif',
    entranceImageUrl: '/assets/images/entranceImage.png',
    startImageUrl: '/assets/images/startImage.png',
    totalCount: 49,
    totalDuration: 1380,
    zones: [
      {
        id: 1,
        title: 'Entrance',
        docents: [{ id: 114, title: 'AI Gallery', code: '01', duration: 33 }],
      },
      {
        id: 2,
        title: 'Entertainment Companion',
        docents: [
          { id: 3, title: '20 Year No.1', code: '02', duration: 19 },
          { id: 9, title: 'Hero Highlight - Micro RGB', code: '03', duration: 81 },
        ],
      },
      {
        id: 4,
        title: 'Home Companion',
        docents: [
          { id: 81, title: 'New Kitchen Package', code: '36', duration: 66 },
          { id: 82, title: 'High Efficiency Drying /\n AI VRT+', code: '37', duration: 39 },
          { id: 83, title: 'AI Wash /\nWrinkle Care', code: '38', duration: 35 },
        ],
      },
      {
        id: 3,
        title: 'Care Companion',
        docents: [
          { id: 14, title: 'Brain Health', code: '45', duration: 15 },
          { id: 76, title: 'Security', code: '47', duration: 21 },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'In-Depth Guide',
    type: 'LONG',
    summary: 'A full explanation across the exhibition',
    description: null,
    defVoiceType: 'MALE',
    pairId: 1,
    introImageUrl: '/assets/images/In-Depth Guide_introImage.png',
    introGifImageUrl: '/assets/images/In-Depth Guide_introGifImage.gif',
    entranceImageUrl: '/assets/images/entranceImage.png',
    startImageUrl: '/assets/images/startImage.png',
    totalCount: 49,
    totalDuration: 2500,
    zones: [
      {
        id: 1,
        title: 'Entrance',
        docents: [{ id: 115, title: 'AI Gallery', code: '01', duration: 59 }],
      },
      {
        id: 2,
        title: 'Entertainment Companion',
        docents: [
          { id: 102, title: '20 Year No.1', code: '02', duration: 55 },
          { id: 110, title: 'Hero Highlight - Micro RGB', code: '03', duration: 135 },
        ],
      },
      {
        id: 4,
        title: 'Home Companion',
        docents: [
          { id: 136, title: 'New Kitchen Package', code: '36', duration: 119 },
          { id: 92, title: 'High Efficiency Drying /\n AI VRT+', code: '37', duration: 61 },
          { id: 93, title: 'AI Wash /\nWrinkle Care', code: '38', duration: 70 },
        ],
      },
      {
        id: 3,
        title: 'Care Companion',
        docents: [
          { id: 117, title: 'Brain Health', code: '45', duration: 46 },
          { id: 107, title: 'Security', code: '47', duration: 54 },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'New Product Spotlight',
    type: 'LONG',
    summary: 'A highlight of breakthrough products',
    description: null,
    defVoiceType: 'MALE',
    pairId: 1,
    introImageUrl: '/assets/images/New Product Spotlight_introImage.png',
    introGifImageUrl: '/assets/images/New Product Spotlight_introGifImage.gif',
    entranceImageUrl: '/assets/images/entranceImage.png',
    startImageUrl: '/assets/images/startImage.png',
    totalCount: 29,
    totalDuration: 1574,
    zones: [
      {
        id: 1,
        title: 'Entrance',
        docents: [{ id: 115, title: 'AI Gallery', code: '01', duration: 59 }],
      },
      {
        id: 2,
        title: 'Entertainment Companion',
        docents: [
          { id: 102, title: '20 Year No.1', code: '02', duration: 55 },
          { id: 110, title: 'Hero Highlight - Micro RGB', code: '03', duration: 135 },
        ],
      },
      {
        id: 4,
        title: 'Home Companion',
        docents: [
          { id: 92, title: 'High Efficiency Drying /\n AI VRT+', code: '37', duration: 61 },
          { id: 93, title: 'AI Wash /\nWrinkle Care', code: '38', duration: 70 },
        ],
      },
      {
        id: 3,
        title: 'Care Companion',
        docents: [
          { id: 117, title: 'Brain Health', code: '45', duration: 46 },
          { id: 107, title: 'Security', code: '47', duration: 54 },
        ],
      },
    ],
  },
];
