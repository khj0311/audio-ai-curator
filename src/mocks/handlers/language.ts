import { delay, http, HttpResponse } from 'msw';
import { languageMock as data } from '../dummy/language';

export const languageHandlers = [
  http.get('/api/commons/languages', async () => {
    await delay(400);
    return HttpResponse.json({ code: 200, message: 'success', data });
  }),
];
