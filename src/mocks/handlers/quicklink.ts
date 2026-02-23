import { delay, http, HttpResponse } from 'msw';
import { quicklinkMock } from '../dummy/quicklink';

export const quicklinkHandlers = [
  http.get('/api/quick-links/:docentId', async ({ params }) => {
    await delay(300);
    const { docentId } = params as { docentId: string };
    const data = { links: quicklinkMock[String(docentId) as keyof typeof quicklinkMock] || [] };

    return HttpResponse.json({ code: 200, message: 'success', data });
  }),
];
