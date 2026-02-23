import type { ChatAskResDto } from '@/services/api/chatbot';

export const defaultChatbotMock = {
  question: 'string',
  response: "Please ask your question about the Samsung booth, and I'll be happy to assist!\\r\\nAnything else you’d like to know?",
  url: '',
  title: '',
};

export const chatbotMock: Record<string, ChatAskResDto> = {
  'Micro RGB': {
    question: 'Micro RGB',
    response: 'An advanced display technology delivering ultra-precise color control through individual RGB micro LEDs.',
    url: '',
    title: '',
  },
  'Art Store': {
    question: 'Art Store',
    response: 'A digital subscription service for Samsung TVs featuring thousands of artworks and curated collections.',
    url: '',
    title: '',
  },
  'The Frame': {
    question: 'The Frame',
    response: 'A lifestyle TV that is designed to look like a picture frame, blending art and tech by displaying artwork when not in use.',
    url: '',
    title: '',
  },
  'The Frame Pro': {
    question: 'The Frame Pro',
    response: 'A premium lifestyle TV with enhanced picture quality and refined art display performance.',
    url: '',
    title: '',
  },
  Odyssey: {
    question: 'Odyssey',
    response: 'A high-performance gaming monitor designed for immersive gameplay with ultra-fast response and vivid visuals.',
    url: '',
    title: '',
  },
  'Odyssey 3D': {
    question: 'Odyssey 3D',
    response: 'A next-generation gaming monitor delivering glasses-free 3D visuals for a deeper, more immersive gaming experience.',
    url: '',
    title: '',
  },
  OLED: {
    question: 'OLED',
    response: 'A premium display technology with self-emissive organic pixels that deliver perfect blacks and exceptional contrast.',
    url: '',
    title: '',
  },
  'The Freestyle+': {
    question: 'The Freestyle+',
    response: 'A compact, portable projector enabling flexible and immersive viewing experiences anywhere.',
    url: '',
    title: '',
  },
  'The Movingstyle': {
    question: 'The Movingstyle',
    response: 'A mobile TV solution designed for effortless movement and flexible viewing across spaces.',
    url: '',
    title: '',
  },
  'Music Studio5': {
    question: 'Music Studio5',
    response: 'A compact stereo speaker with dual tweeters and center woofer for wide, clearly separated sound.',
    url: '',
    title: '',
  },
  'Music Studio7': {
    question: 'Music Studio7',
    response: 'A high-performance audio system delivering 3.1.1-channel sound with 96kHz processing and a super tweeter.',
    url: '',
    title: '',
  },
  'AI Hybrid Cooling': {
    question: 'AI Hybrid Cooling',
    response: 'An AI-driven hybrid cooling system combining compressor and Peltier technologies for optimal performance.',
    url: 'https://www.samsung.com/us/home-appliances/bespoke/refrigerators/',
    title: 'Learn more on Samsung.com',
  },
  'Zero Clearance Fit': {
    question: 'Zero Clearance Fit',
    response: 'A design that enables built-in style installation with just minimal clearance.',
    url: '',
    title: '',
  },
  'Vibration Reduction Technology': {
    question: 'Vibration Reduction Technology',
    response: 'AI-powered vibration control that adapts to floor conditions for quieter, more stable washing.',
    url: '',
    title: '',
  },
  'Bespoke AI AirDresser': {
    question: 'Bespoke AI AirDresser',
    response: 'An AI-powered garment care system that refreshes, sanitizes, and dewrinkles clothes automatically.',
    url: '',
    title: '',
  },
  'AI Motion Wind': {
    question: 'AI Motion Wind',
    response: 'An AI-powered airflow system that adapts direction and strength using multi-pattern wind based on user activity.',
    url: '',
    title: '',
  },
  'Bespoke AI Jet Ultra': {
    question: 'Bespoke AI Jet Ultra',
    response: 'A powerful AI-powered cordless vacuum delivering intelligent cleaning with advanced suction and automatic floor detection.',
    url: 'https://www.samsung.com/us/vacuums/',
    title: 'Learn more on Samsung.com',
  },
  'Clean Station Steam+': {
    question: 'Clean Station Steam+',
    response: 'An automatic dust-emptying system using steam to maintain hygiene and reduce fine dust exposure.',
    url: 'https://www.samsung.com/us/vacuums/',
    title: 'Learn more on Samsung.com',
  },
  'Bespoke AI Jet Bot Steam': {
    question: 'Bespoke AI Jet Bot Steam',
    response: 'An AI-powered robot vacuum delivering precise navigation and deep cleaning with powerful steam mopping.',
    url: 'https://www.samsung.com/us/vacuums/',
    title: 'Learn more on Samsung.com',
  },
  'Galaxy Ring': {
    question: 'Galaxy Ring',
    response: 'A compact wearable that continuously tracks health metrics and daily activity with advanced sensors.',
    url: 'https://www.samsung.com/us/rings/galaxy-ring/buy/galaxy-ring-size-6-titanium-silver-sm-q506nzsaxar/',
    title: 'Learn more on Samsung.com',
  },
  SmartThings: {
    question: 'SmartThings',
    response: 'A connected platform that integrates and controls smart devices for seamless, personalized home living.',
    url: 'https://www.samsung.com/us/smartthings/app/',
    title: 'Learn more on Samsung.com',
  },
};
