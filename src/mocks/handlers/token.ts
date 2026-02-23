import { http, HttpResponse, delay } from 'msw';

export const tokenHandlers = [
  http.get('/api/token', async () => {
    await delay(400);
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: {
        username: '6483735335654b0d99e5052fea2d148b',
        accessToken:
          'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI2NDgzNzM1MzM1NjU0YjBkOTllNTA1MmZlYTJkMTQ4YiIsImlhdCI6MTc2NDAzNDUzMSwiZXhwIjoxNzcyNjc0NTMxfQ.7GaD0PvoH_vcfK4Id8Ioin4-HwQyD-YwYgIPA8Vi5gk%22%2C%22username%22%3A%226483735335654b0d99e5052fea2d148b%22%7D',
      },
    });
  }),
];
