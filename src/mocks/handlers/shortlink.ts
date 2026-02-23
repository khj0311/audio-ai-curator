import { http, HttpResponse } from 'msw';
import { shortlinkMock } from '../dummy/shortlink';

export const shortlinkHandlers = [
  http.get('/api/short-links/:code', async ({ params }) => {
    const { code } = params as { code: string };
    const data = shortlinkMock[code];

    if (data) {
      return HttpResponse.json({ code: 200, message: 'success', data });
    } else {
      return HttpResponse.json({ code: 400, message: 'Invalid Code' });
    }
  }),
];
