import { GoogleGenAI } from '@google/genai';
import type { LanguageCode, Lesson } from '../src/types.ts';

export interface AssistantReply {
  answer: string;
  steps: string[];
  recommendedLessonIds: string[];
  source: 'gemini' | 'faq_fallback';
}

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'simple, warm English',
  hi: 'simple, respectful everyday Hindi (हिन्दी)',
};

function buildFallbackReply(question: string, language: LanguageCode, lessons: Lesson[]): AssistantReply {
  const q = question.toLowerCase();

  const keywordMatches: Array<{ keywords: string[]; lessonIds: string[]; reply: Record<LanguageCode, { answer: string; steps: string[] }> }> = [
    {
      keywords: ['video call', 'वीडियो', 'whatsapp call', 'grandchild', 'face'],
      lessonIds: ['wa-8', 'wa-7'],
      reply: {
        en: {
          answer: 'You can make a video call on WhatsApp in just three gentle taps.',
          steps: [
            'Open WhatsApp and tap the name of the family member you want to see.',
            'Tap the Video Camera icon at the top-right corner of the screen.',
            'Hold your phone comfortably at eye level and tap the red button when finished.',
          ],
        },
        hi: {
          answer: 'व्हाट्सएप पर वीडियो कॉल करना बहुत आसान है।',
          steps: [
            'व्हाट्सएप खोलें और परिवार के सदस्य की चैट खोलें।',
            'ऊपर दाईं ओर वीडियो कैमरा का निशान दबाएं।',
            'बात पूरी होने पर लाल बटन दबाकर कॉल काटें।',
          ],
        },
      },
    },
    {
      keywords: ['upi', 'money', 'pay', 'qr', 'pin', 'पैसे', 'भुगतान'],
      lessonIds: ['upi-7', 'upi-9', 'upi-14'],
      reply: {
        en: {
          answer: 'To send money safely with UPI, always verify the name and amount before entering your secret PIN.',
          steps: [
            'Open BHIM, Google Pay, PhonePe, or Paytm and tap Scan any QR.',
            'Confirm the shop or person’s full name shown on the screen.',
            'Enter the Rupee amount carefully and type your UPI PIN privately—never to receive money!',
          ],
        },
        hi: {
          answer: 'UPI से सुरक्षित पैसे भेजने के लिए पहले नाम और रकम की जाँच करें।',
          steps: [
            'अपना UPI ऐप खोलें और "Scan any QR" दबाएं।',
            'स्क्रीन पर दिखने वाले दुकानदार या व्यक्ति का नाम ध्यान से पढ़ें।',
            'सही रकम लिखें और छिपाकर अपना UPI पिन डालें—पैसे पाने के लिए पिन कभी न डालें!',
          ],
        },
      },
    },
    {
      keywords: ['whatsapp', 'open', 'message', 'voice', 'व्हाट्सएप'],
      lessonIds: ['wa-2', 'wa-4', 'wa-6'],
      reply: {
        en: {
          answer: 'Look for the green speech-bubble phone icon on your home screen to open WhatsApp.',
          steps: [
            'Tap the green WhatsApp icon once gently.',
            'Tap any family member’s name to open the chat.',
            'Hold the green Microphone button at the bottom right to send a voice message without typing.',
          ],
        },
        hi: {
          answer: 'होम स्क्रीन पर हरे व्हाट्सएप आइकन को दबाकर व्हाट्सएप खोलें।',
          steps: [
            'हरे व्हाट्सएप आइकन को एक बार हल्के से दबाएं।',
            'परिवार के सदस्य का नाम चुनें।',
            'बिना टाइप किए बोलने के लिए नीचे हरे माइक बटन को दबाए रखें।',
          ],
        },
      },
    },
    {
      keywords: ['fake', 'scam', 'fraud', 'otp', 'bank', 'link', 'नकली', 'धोखा', 'ठगी'],
      lessonIds: ['sf-1', 'sf-2', 'wa-16'],
      reply: {
        en: {
          answer: 'Stay calm and never share your OTP, UPI PIN, or click urgent unknown links.',
          steps: [
            'Real banks never ask for your OTP or PIN on a phone call.',
            'If a message threatens electricity cut or KYC closure, delete it and do not tap the link.',
            'If you suspect fraud in India, immediately call 1930 or visit cybercrime.gov.in.',
          ],
        },
        hi: {
          answer: 'शांत रहें और कभी भी अपना OTP या UPI पिन न बताएं, न ही संदिग्ध लिंक दबाएं।',
          steps: [
            'असली बैंक कॉल पर कभी OTP या पिन नहीं मांगते।',
            'KYC बंद होने वाले किसी भी लिंक पर क्लिक न करें।',
            'धोखाधड़ी की आशंका होने पर तुरंत 1930 पर कॉल करें।',
          ],
        },
      },
    },
    {
      keywords: ['volume', 'loud', 'sound', 'hear', 'brightness', 'आवाज़'],
      lessonIds: ['sp-13', 'sp-2'],
      reply: {
        en: {
          answer: 'You can make your phone louder using the Volume Up button on the side of your phone.',
          steps: [
            'Look at the right or left edge of your phone for the long Volume button.',
            'Press the TOP half of that button a few times while listening.',
            'You can also tap "Speaker" during a phone call to hear more clearly.',
          ],
        },
        hi: {
          answer: 'फोन के किनारे दिए गए वॉल्यूम बटन के ऊपर वाले हिस्से को दबाकर आवाज़ बढ़ाएं।',
          steps: [
            'फोन के बाएं या दाएं किनारे पर लंबा वॉल्यूम बटन देखें।',
            'उसके ऊपरी हिस्से को कुछ बार दबाएं।',
            'कॉल पर तेज़ सुनने के लिए "Speaker" बटन भी दबा सकते हैं।',
          ],
        },
      },
    },
  ];

  for (const item of keywordMatches) {
    if (item.keywords.some((kw) => q.includes(kw))) {
      return {
        ...item.reply[language],
        recommendedLessonIds: item.lessonIds,
        source: 'faq_fallback',
      };
    }
  }

  // Generic keyword search across lessons
  const matchingLessons = lessons
    .filter((l) => {
      const hay = `${l.title.en} ${l.title.hi} ${l.summary.en}`.toLowerCase();
      return q.split(/\s+/).some((word) => word.length > 2 && hay.includes(word));
    })
    .slice(0, 3);

  const recIds = matchingLessons.length > 0 ? matchingLessons.map((l) => l.id) : ['sp-1', 'upi-7', 'sf-1'];

  if (language === 'hi') {
    return {
      answer: 'आपके प्रश्न से जुड़े आसान पाठ नीचे दिए गए हैं। आइए एक-एक कदम सीखें।',
      steps: [
        'नीचे दिए गए सुझाए गए पाठ पर टैप करें।',
        'आवाज़ में सुनने के लिए "आवाज़ सुनें" बटन दबाएं।',
        'सुरक्षित अभ्यास के लिए अभ्यास केंद्र खोलें।',
      ],
      recommendedLessonIds: recIds,
      source: 'faq_fallback',
    };
  }
  return {
    answer: 'Here are the best beginner lessons to help with your question—we will go one simple step at a time.',
    steps: [
      'Tap one of the recommended lessons below.',
      'Press "Play Voice" anytime to listen instead of reading.',
      'Try the Interactive Practice Centre to build confidence safely.',
    ],
    recommendedLessonIds: recIds,
    source: 'faq_fallback',
  };
}

export async function askLearningAssistant(
  question: string,
  language: LanguageCode,
  lessons: Lesson[]
): Promise<AssistantReply> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'MY_GEMINI_API_KEY') {
    return buildFallbackReply(question, language, lessons);
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const lessonCatalog = lessons
      .slice(0, 45)
      .map((l) => `${l.id}: ${l.title.en} (${l.category})`)
      .join('\n');

    const systemInstruction = `You are Digital Saathi, a warm, patient, encouraging digital literacy companion for elderly citizens in India.
Respond strictly in ${LANGUAGE_NAMES[language]}.
Keep sentences short, calm, respectful, and free of technical jargon.
Never ask for or accept OTPs, UPI PINs, or bank passwords.
For any UPI question, remind the learner that UPI PIN is only to send money, never to receive money.
Choose 1 to 3 matching lesson IDs from the provided catalog.`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: systemInstruction,
      input: `User question: "${question}"\n\nAvailable lessons:\n${lessonCatalog}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            answer: { type: 'string', description: 'Short friendly 1-2 sentence answer in target language.' },
            steps: {
              type: 'array',
              items: { type: 'string' },
              description: '2 to 4 clear numbered step instructions in target language.',
            },
            recommendedLessonIds: {
              type: 'array',
              items: { type: 'string' },
              description: '1 to 3 relevant lesson IDs from the catalog.',
            },
          },
          required: ['answer', 'steps', 'recommendedLessonIds'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      return buildFallbackReply(question, language, lessons);
    }
    const parsed = JSON.parse(raw) as {
      answer: string;
      steps: string[];
      recommendedLessonIds: string[];
    };
    const validIds = new Set(lessons.map((l) => l.id));
    const filteredIds = (parsed.recommendedLessonIds ?? []).filter((id) => validIds.has(id)).slice(0, 3);
    return {
      answer: parsed.answer,
      steps: Array.isArray(parsed.steps) ? parsed.steps.slice(0, 5) : [],
      recommendedLessonIds: filteredIds.length > 0 ? filteredIds : ['sp-1'],
      source: 'gemini',
    };
  } catch (err) {
    console.error('Gemini assistant call failed, using FAQ fallback:', err);
    return buildFallbackReply(question, language, lessons);
  }
}
