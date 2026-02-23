import { audioHandlers } from './audio';
import { chatbotHandlers } from './chatbot';
import { docentHandlers } from './docent';
import { languageHandlers } from './language';
import { quicklinkHandlers } from './quicklink';
import { shortlinkHandlers } from './shortlink';
import { tokenHandlers } from './token';
import { toursHandlers } from './tours';

export const handlers = [
  ...languageHandlers,
  ...tokenHandlers,
  ...toursHandlers,
  ...docentHandlers,
  ...chatbotHandlers,
  ...shortlinkHandlers,
  ...quicklinkHandlers,
  ...audioHandlers,
];
