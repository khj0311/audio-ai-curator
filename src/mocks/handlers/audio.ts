import { delay, http, HttpResponse } from 'msw';

export const audioHandlers = [
  http.post('/api/dashboards/docent-plays/start', async () => {
    await delay(300);
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: {
        recordId: 4,
      },
    });
  }),
];
