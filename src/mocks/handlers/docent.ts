import { delay, http, HttpResponse } from 'msw';
import { docentDetailMock } from '../dummy/docent';

export const docentHandlers = [
  http.post('/api/tours/:tourId/docents/:docentId', async ({ params }) => {
    await delay(300);
    const { tourId, docentId } = params as { tourId: string; docentId: string };

    const detail = docentDetailMock[String(tourId) as keyof typeof docentDetailMock].find(
      (docents) => String(docents.id) === String(docentId),
    );

    if (!detail) {
      return HttpResponse.json({ code: 404, message: 'docent not found', data: null }, { status: 404 });
    }

    return HttpResponse.json({ code: 200, message: 'success', data: { content: detail } });
  }),
];
