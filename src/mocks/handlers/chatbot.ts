import type { ChatAskReqDto } from '@/services/api/chatbot';
import { delay, http, HttpResponse } from 'msw';
import { chatbotMock, defaultChatbotMock } from '../dummy/chatbot';

const wordsMock = {
  en: {
    greeting:
      'Welcome to The First Look 2026. Ask me anything about Samsung’s exhibition.\r\n(*Chat logs are stored for service improvement, but no personal data is collected. AI Docent Chatbot can make mistakes.)',
    keywords: [
      { keyword: 'What can I experience in Care Companion zone?', sortOrder: 1 },
      { keyword: 'What can I experience in Entertainment Companion zone?', sortOrder: 2 },
      { keyword: 'What can I experience in Home Companion zone?', sortOrder: 3 },
    ],
  },
  es: {
    greeting:
      'Bienvenidos a The First Look 2026. Pregúntame lo que quieras sobre la exhibición de Samsung.\r\n(Los registros del chat se almacenan para mejorar el servicio, pero no se recopilan datos personales.)',
    keywords: [
      { keyword: '¿Qué puedo experimentar en la zona Care Companion?', sortOrder: 1 },
      { keyword: '¿Qué puedo experimentar en la zona Entertainment Companion?', sortOrder: 2 },
      { keyword: '¿Qué puedo experimentar en la zona Home Companion?', sortOrder: 3 },
    ],
  },
  fr: {
    greeting:
      'Bienvenue à The First Look 2026.Posez-moi toutes vos questions sur l’exposition de Samsung.\r\n(* Les chats sont enregistrés pour améliorer le service, sans collecte de données personnelles.)',
    keywords: [
      { keyword: 'Que puis-je découvrir dans la zone Care Companion ?', sortOrder: 1 },
      { keyword: 'Que puis-je découvrir dans la zone Entertainment Companion ?', sortOrder: 2 },
      { keyword: 'Que puis-je découvrir dans la zone Home Companion ?', sortOrder: 3 },
    ],
  },
  de: {
    greeting:
      'Willkommen bei The First Look 2026.Fragen Sie mich alles zur Samsung-Ausstellung.\r\n(* Chats werden zur Serviceverbesserung gespeichert, jedoch keine persönlichen Daten erhoben.)',
    keywords: [
      { keyword: 'Was kann ich in der Care Companion Zone erleben?', sortOrder: 1 },
      { keyword: 'Was kann ich in der Entertainment Companion Zone erleben?', sortOrder: 2 },
      { keyword: 'Was kann ich in der Home Companion Zone erleben?', sortOrder: 3 },
    ],
  },
  ko: {
    greeting:
      '안녕하세요, The First Look 2026 도슨트 챗봇입니다. Samsung 전시에 대해 무엇이든 물어보세요.\r\n(*대화 로그는 서비스 개선을 위해 저장되며, 개인정보는 수집하지 않습니다.)',
    keywords: [
      { keyword: 'Care Companion 존에서는 무엇을 경험할 수 있나요?', sortOrder: 1 },
      { keyword: 'Entertainment Companion 존에서는 무엇을 경험할 수 있나요?', sortOrder: 2 },
      { keyword: 'Home Companion 존에서는 무엇을 경험할 수 있나요?', sortOrder: 3 },
    ],
  },
};

export const chatbotHandlers = [
  http.get('/api/chats', async () => {
    await delay(400);
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: {
        // chats: [
        //   {
        //     id: 393,
        //     query: '퍼룩전시장',
        //     response:
        //       'The First Look 2026 전시 공간(Show Floor) 위치 정보는 안내되지 않았습니다. The First Look 2026 삼성 전시에 대한 질문만 답변 가능합니다. 질문을 다시 말씀해 주시겠어요?',
        //   },
        //   {
        //     id: 394,
        //     query: '퍼룩전시장',
        //     response:
        //       'The First Look 2026의 쇼 플로어 위치에 대한 정보는 제공되지 않았습니다. The First Look 2026 삼성 전시에 대한 질문만 답변 가능합니다. 질문을 다시 말씀해 주시겠어요?',
        //   },
        //   {
        //     id: 398,
        //     query: '퍼룩 일정에 대해서 알려줘',
        //     response:
        //       'عرض The First Look 2026 يُقام من 4 إلى 7 يناير 2026 في فندق Wynn في لاس فيغاس.\\r\\nمواعيد المعرض: 4 يناير 20:00–22:00، و5–7 يناير كل يوم 09:00–19:00.\\r\\nعرض The First Look: 4 يناير 19:00 في Latour Hall (حوالي 60 دقيقة).\\r\\nTech Forum: 5 يناير و6 يناير في Latour Ballroom (جلسات: 5 يناير 09:00–09:45 و16:00–16:45، 6 يناير 10:00–10:45 و13:00–13:45 و15:00–15:45).',
        //   },
        // ],
        chats: [],
      },
    });
  }),
  http.get('/api/chats/words', async ({ request }) => {
    const { searchParams } = new URL(request.url);
    const langCd = searchParams.get('langCd') || 'en';
    return HttpResponse.json({
      code: 200,
      message: 'success',
      data: langCd && wordsMock[langCd as keyof typeof wordsMock] ? wordsMock[langCd as keyof typeof wordsMock] : wordsMock['en'],
    });
  }),
  http.post('/api/chats', async ({ request }) => {
    await delay(1200);
    const body = (await request.json()) as ChatAskReqDto;
    const data = chatbotMock[body.question as keyof typeof chatbotMock] || defaultChatbotMock;

    return HttpResponse.json({
      code: 200,
      message: 'success',
      data,
    });
  }),
];
