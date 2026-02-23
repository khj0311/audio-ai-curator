import { delay, http, HttpResponse } from 'msw';
import { tourDetailsMock, toursMock } from '../dummy/tours';

export const toursHandlers = [
  http.get('/api/tours', async () => {
    await delay(500);
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: toursMock,
    });
  }),
  http.post('/api/tours/:tourId', async ({ params }) => {
    await delay(300);
    const { tourId } = params as { tourId: string };
    const index = tourDetailsMock.findIndex((item) => String(item.id) === String(tourId));
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: { content: tourDetailsMock[index] },
    });
  }),
];
