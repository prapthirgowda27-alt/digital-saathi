import type { Quiz, SafetyAnnouncement } from '../types.ts';
import { SMARTPHONE_LESSONS, UPI_LESSONS } from './curriculumSmartphoneUpi.ts';
import {
  WHATSAPP_LESSONS,
  SOCIAL_LESSONS,
  EVERYDAY_LESSONS,
  SAFETY_LESSONS,
} from './curriculumConnectSafety.ts';
import type { Lesson } from '../types.ts';

export const ALL_INITIAL_LESSONS: Lesson[] = [
  ...SMARTPHONE_LESSONS,
  ...UPI_LESSONS,
  ...WHATSAPP_LESSONS,
  ...SOCIAL_LESSONS,
  ...EVERYDAY_LESSONS,
  ...SAFETY_LESSONS,
];

export const INITIAL_ANNOUNCEMENTS: SafetyAnnouncement[] = [
  {
    id: 'ann-1',
    title: {
      en: 'Alert: Beware of Fake Electricity Disconnection SMS',
      kn: 'ಎಚ್ಚರಿಕೆ: ನಕಲಿ ವಿದ್ಯುತ್ ಕಡಿತ SMS ಬಗ್ಗೆ ಜಾಗೃತಿ',
      hi: 'सावधान: नकली बिजली कटौती SMS से बचें',
    },
    message: {
      en: 'Do not call unknown mobile numbers or install screen-sharing apps mentioned in urgent SMS alerts. Always check your bill in your official app.',
      kn: 'ತುರ್ತು ವಿದ್ಯುತ್ ಕಡಿತ ಎಂದು ಬರುವ SMS ಸಂಖ್ಯೆಗಳಿಗೆ ಕರೆ ಮಾಡಬೇಡಿ ಮತ್ತು ಅಪರಿಚಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
      hi: 'बिजली कटौती वाले SMS में दिए अनजान नंबरों पर कॉल न करें और कोई भी स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।',
    },
    severity: 'warning',
    createdAt: '2026-12-10T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: {
      en: 'Official Cybercrime Helpline: Dial 1930',
      kn: 'ಅಧಿಕೃತ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ: 1930 ಗೆ ಕರೆ ಮಾಡಿ',
      hi: 'आधिकारिक साइबर हेल्पलाइन: 1930 पर कॉल करें',
    },
    message: {
      en: 'If you ever suspect online financial fraud in India, immediately call 1930 or report at cybercrime.gov.in and alert your bank.',
      kn: 'ಭಾರತದಲ್ಲಿ ಆನ್‌ಲೈನ್ ಹಣಕಾಸು ವಂಚನೆ ಅನುಮಾನ ಬಂದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      hi: 'ऑनलाइन वित्तीय धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।',
    },
    severity: 'info',
    createdAt: '2026-12-01T09:00:00Z',
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'quiz-beginner',
    category: 'beginner',
    title: {
      en: 'Friendly Beginner Check-In',
      kn: 'ಸರಳ ಆರಂಭಿಕ ರಸಪ್ರಶ್ನೆ',
      hi: 'आसान शुरुआती प्रश्नोत्तरी',
    },
    description: {
      en: 'A gentle 4-question check covering phone basics, WhatsApp, and safe habits.',
      kn: 'ಫೋನ್ ಮೂಲಭೂತ ಅಂಶಗಳು, ವಾಟ್ಸಾಪ್ ಮತ್ತು ಸುರಕ್ಷತೆಯ 4 ಸರಳ ಪ್ರಶ್ನೆಗಳು.',
      hi: 'फोन, व्हाट्सएप और सुरक्षा की 4 आसान बातें दोहराएं।',
    },
    questions: [
      {
        id: 'qb-1',
        iconHint: 'phone',
        question: {
          en: 'How should you touch your smartphone screen to open an app?',
          kn: 'ಆ್ಯಪ್ ತೆರೆಯಲು ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಪರದೆಯನ್ನು ಹೇಗೆ ಸ್ಪರ್ಶಿಸಬೇಕು?',
          hi: 'ऐप खोलने के लिए स्मार्टफोन स्क्रीन को कैसे छूना चाहिए?',
        },
        options: {
          en: ['Tap gently once with your fingertip', 'Press very hard with a fingernail', 'Hit the screen twice quickly'],
          kn: ['ಬೆರಳ ತುದಿಯಿಂದ ಮೆಲ್ಲನೆ ಒಮ್ಮೆ ಒತ್ತಿರಿ', 'ಉಗುರಿನಿಂದ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿರಿ', 'ಜೋರಾಗಿ ಎರಡು ಬಾರಿ ಬಡಿಯಿರಿ'],
          hi: ['उंगली से हल्के से एक बार छुएं', 'नाखून से ज़ोर से दबाएं', 'दो बार तेज़ी से मारें'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A gentle tap with your fingertip is all a smartphone touchscreen needs!',
          kn: 'ಬೆರಳ ತುದಿಯಿಂದ ಮೆಲ್ಲನೆ ಒಮ್ಮೆ ಸ್ಪರ್ಶಿಸಿದರೆ ಸಾಕು!',
          hi: 'स्मार्टफोन की टचस्क्रीन को बस हल्के से छूने की ज़रूरत होती है!',
        },
      },
      {
        id: 'qb-2',
        iconHint: 'mic',
        question: {
          en: 'If typing feels slow on WhatsApp, what is the easiest way to send a message?',
          kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಲು ಕಷ್ಟವಾದರೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ಸುಲಭ ದಾರಿ ಯಾವುದು?',
          hi: 'व्हाट्सएप पर टाइप करना कठिन लगे तो संदेश भेजने का सबसे आसान तरीका क्या है?',
        },
        options: {
          en: ['Use the green Microphone button to send a voice message', 'Turn off the phone', 'Send a blank photo'],
          kn: ['ಹಸಿರು ಮೈಕ್ರೊಫೋನ್ ಬಟನ್ ಒತ್ತಿ ಧ್ವನಿ ಸಂದೇಶ ಕಳುಹಿಸುವುದು', 'ಫೋನ್ ಆಫ್ ಮಾಡುವುದು', 'ಖಾಲಿ ಫೋಟೋ ಕಳುಹಿಸುವುದು'],
          hi: ['हरे माइक बटन से वॉइस संदेश भेजें', 'फोन बंद कर दें', 'खाली फोटो भेजें'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Holding the green Microphone button lets you speak naturally in your own voice!',
          kn: 'ಹಸಿರು ಮೈಕ್ರೊಫೋನ್ ಬಟನ್ ಒತ್ತಿ ಹಿಡಿದು ನಿಮ್ಮ ಧ್ವನಿಯಲ್ಲೇ ಸುಲಭವಾಗಿ ಮಾತನಾಡಬಹುದು.',
          hi: 'हरे माइक बटन को दबाकर आप अपनी आवाज़ में आसानी से संदेश भेज सकते हैं!',
        },
      },
      {
        id: 'qb-3',
        iconHint: 'shield',
        question: {
          en: 'Where should you download new smartphone apps from?',
          kn: 'ಹೊಸ ಆ್ಯಪ್‌ಗಳನ್ನು ಎಲ್ಲಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಕು?',
          hi: 'नए स्मार्टफोन ऐप कहाँ से डाउनलोड करने चाहिए?',
        },
        options: {
          en: ['Only official Google Play Store or Apple App Store', 'Links sent inside unknown SMS messages', 'Unknown WhatsApp forward files (.apk)'],
          kn: ['ಅಧಿಕೃತ Google Play Store ಅಥವಾ App Store ನಿಂದ ಮಾತ್ರ', 'ಅಪರಿಚಿತ SMS ಲಿಂಕ್‌ಗಳಿಂದ', 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬಂದ .apk ಫೈಲ್‌ಗಳಿಂದ'],
          hi: ['केवल आधिकारिक Play Store या App Store से', 'अनजान SMS लिंक से', 'व्हाट्सएप की .apk फाइलों से'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Only Google Play Store and Apple App Store check apps for safety.',
          kn: 'ಅಧಿಕೃತ Play Store ಮತ್ತು App Store ಮಾತ್ರ ಸುರಕ್ಷಿತ ಆ್ಯಪ್‌ಗಳನ್ನು ನೀಡುತ್ತವೆ.',
          hi: 'केवल आधिकारिक Play Store और App Store ही सुरक्षित ऐप देते हैं।',
        },
      },
      {
        id: 'qb-4',
        iconHint: 'lock',
        question: {
          en: 'What does "Credited" in a bank SMS mean?',
          kn: 'ಬ್ಯಾಂಕ್ SMS ನಲ್ಲಿ "Credited" ಎಂದರೆ ಏನು?',
          hi: 'बैंक SMS में "Credited" का क्या मतलब है?',
        },
        options: {
          en: ['Money arrived into your bank account', 'Money left your bank account', 'Your phone battery is full'],
          kn: ['ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹಣ ಬಂದಿದೆ', 'ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೋಗಿದೆ', 'ಫೋನ್ ಬ್ಯಾಟರಿ ಪೂರ್ಣವಾಗಿದೆ'],
          hi: ['आपके बैंक खाते में पैसे आए हैं', 'आपके खाते से पैसे कटे हैं', 'फोन की बैटरी पूरी है'],
        },
        correctIndex: 0,
        explanation: {
          en: '"Credited" means money came IN; "Debited" means money went OUT.',
          kn: '"Credited" ಎಂದರೆ ಹಣ ಬಂತು; "Debited" ಎಂದರೆ ಹಣ ಹೋಯಿತು.',
          hi: '"Credited" मतलब पैसे आए और "Debited" मतलब पैसे कटे।',
        },
      },
    ],
  },
  {
    id: 'quiz-smartphone',
    category: 'smartphone',
    title: {
      en: 'Smartphone Basics Quiz',
      kn: 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲಭೂತ ರಸಪ್ರಶ್ನೆ',
      hi: 'स्मार्टफोन बुनियादी प्रश्नोत्तरी',
    },
    description: {
      en: 'Check your comfort with buttons, Wi-Fi, camera, and settings.',
      kn: 'ಬಟನ್‌ಗಳು, ವೈ-ಫೈ, ಕ್ಯಾಮೆರಾ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಬಗ್ಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      hi: 'बटन, वाई-फाई, कैमरा और सेटिंग्स के बारे में जानें।',
    },
    questions: [
      {
        id: 'qs-1',
        iconHint: 'sun',
        question: {
          en: 'If the screen is hard to see in bright sunlight, what should you adjust?',
          kn: 'ಬಿಸಿಲಿನಲ್ಲಿ ಪರದೆ ಕಾಣದಿದ್ದರೆ ಏನನ್ನು ಸರಿಹೊಂದಿಸಬೇಕು?',
          hi: 'तेज़ धूप में स्क्रीन साफ न दिखे तो क्या बढ़ाना चाहिए?',
        },
        options: {
          en: ['Screen Brightness slider', 'Flashlight', 'Airplane Mode'],
          kn: ['ಪರದೆಯ ಬೆಳಕು (Brightness)', 'ಟಾರ್ಚ್ (Flashlight)', 'ಏರ್‌ಪ್ಲೇನ್ ಮೋಡ್'],
          hi: ['स्क्रीन की चमक (Brightness)', 'टॉर्च', 'फ्लाइट मोड'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Sliding Brightness to the right makes the screen bright and clear outdoors.',
          kn: 'ಬೆಳಕಿನ (Brightness) ಸ್ಲೈಡರ್ ಅನ್ನು ಬಲಕ್ಕೆ ಸರಿಸಿದರೆ ಪರದೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ.',
          hi: 'चमक (Brightness) बढ़ाने से धूप में भी स्क्रीन साफ दिखती है।',
        },
      },
      {
        id: 'qs-2',
        iconHint: 'wifi',
        question: {
          en: 'Which connection lets you watch videos at home without spending mobile data?',
          kn: 'ಮನೆಯಲ್ಲಿ ಮೊಬೈಲ್ ಡೇಟಾ ಖರ್ಚು ಮಾಡದೆ ವೀಡಿಯೊ ನೋಡಲು ಯಾವುದನ್ನು ಬಳಸಬಹುದು?',
          hi: 'घर पर बिना मोबाइल डेटा खर्च किए वीडियो देखने के लिए किसका उपयोग करें?',
        },
        options: {
          en: ['Home Wi-Fi', 'Flashlight', 'Bluetooth speaker'],
          kn: ['ಮನೆಯ ವೈ-ಫೈ (Wi-Fi)', 'ಟಾರ್ಚ್', 'ಬ್ಲೂಟೂತ್ ಸ್ಪೀಕರ್'],
          hi: ['घर का वाई-फाई (Wi-Fi)', 'टॉर्च', 'ब्लूटूथ स्पीकर'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Connecting to your home Wi-Fi saves your mobile data plan.',
          kn: 'ಮನೆಯ ವೈ-ಫೈ ಬಳಸುವುದರಿಂದ ಮೊಬೈಲ್ ಡೇಟಾ ಉಳಿಯುತ್ತದೆ.',
          hi: 'घर के वाई-फाई से जुड़ने पर मोबाइल डेटा बचता है।',
        },
      },
      {
        id: 'qs-3',
        iconHint: 'battery',
        question: {
          en: 'What is a safe habit when charging your smartphone?',
          kn: 'ಫೋನ್ ಚಾರ್ಜ್ ಮಾಡುವಾಗ ಯಾವುದು ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ?',
          hi: 'फोन चार्ज करते समय कौन सी आदत सुरक्षित है?',
        },
        options: {
          en: ['Place it on a hard table with the original charger', 'Keep it under your pillow', 'Cover it with a thick blanket'],
          kn: ['ಮೂಲ ಚಾರ್ಜರ್ ಬಳಸಿ ಗಟ್ಟಿಯಾದ ಮೇಜಿನ ಮೇಲಿಡುವುದು', 'ದಿಂಬಿನ ಕೆಳಗೆ ಇಡುವುದು', 'ದಪ್ಪ ಹೊದಿಕೆಯಿಂದ ಮುಚ್ಚುವುದು'],
          hi: ['असली चार्जर से मेज़ पर रखकर चार्ज करना', 'तकिए के नीचे रखना', 'कंबल से ढकना'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Charging on an open table keeps the phone cool and safe.',
          kn: 'ತೆರೆದ ಮೇಜಿನ ಮೇಲೆ ಚಾರ್ಜ್ ಮಾಡುವುದರಿಂದ ಫೋನ್ ಬಿಸಿಯಾಗುವುದಿಲ್ಲ.',
          hi: 'खुली मेज़ पर चार्ज करने से फोन गर्म नहीं होता और सुरक्षित रहता है।',
        },
      },
    ],
  },
  {
    id: 'quiz-upi',
    category: 'upi',
    title: {
      en: 'UPI Safety & Knowledge Quiz',
      kn: 'UPI ಸುರಕ್ಷತೆ ಮತ್ತು ಜ್ಞಾನ ರಸಪ್ರಶ್ನೆ',
      hi: 'UPI सुरक्षा और ज्ञान प्रश्नोत्तरी',
    },
    description: {
      en: 'Verify you know when to use a UPI PIN, how QR codes work, and how to stay safe.',
      kn: 'UPI ಪಿನ್ ಯಾವಾಗ ಹಾಕಬೇಕು ಮತ್ತು QR ಕೋಡ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ.',
      hi: 'जानें कि UPI पिन कब डालना चाहिए और QR कोड कैसे सुरक्षित रहता है।',
    },
    questions: [
      {
        id: 'qu-1',
        iconHint: 'pin',
        question: {
          en: 'When do you need to enter your UPI PIN?',
          kn: 'ನೀವು ನಿಮ್ಮ UPI ಪಿನ್ ಅನ್ನು ಯಾವಾಗ ನಮೂದಿಸಬೇಕು?',
          hi: 'आपको अपना UPI पिन कब डालना होता है?',
        },
        options: {
          en: ['ONLY when sending money out of your account', 'When receiving money from a friend', 'When checking an SMS message'],
          kn: ['ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಳುಹಿಸುವಾಗ ಮಾತ್ರ', 'ಬೇರೆಯವರಿಂದ ಹಣ ಪಡೆಯುವಾಗ', 'SMS ಓದುವಾಗ'],
          hi: ['केवल अपने खाते से पैसे भेजते समय', 'किसी से पैसे लेते समय', 'SMS पढ़ते समय'],
        },
        correctIndex: 0,
        explanation: {
          en: 'You NEVER need a UPI PIN to receive money. A PIN is only for sending money!',
          kn: 'ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಬೇಕಾಗಿಲ್ಲ. ಕಳುಹಿಸಲು ಮಾತ್ರ ಪಿನ್ ಬೇಕು!',
          hi: 'पैसे पाने के लिए पिन की कभी ज़रूरत नहीं होती। पिन केवल पैसे भेजने के लिए है!',
        },
      },
      {
        id: 'qu-2',
        iconHint: 'clock',
        question: {
          en: 'If a UPI payment shows "Pending" (Yellow), what should you do?',
          kn: 'UPI ಪಾವತಿ "Pending" (ಹಳದಿ) ಎಂದು ತೋರಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು?',
          hi: 'अगर UPI भुगतान "Pending" (पीला) दिखे तो क्या करें?',
        },
        options: {
          en: ['Wait calmly and check your bank SMS & history before paying again', 'Pay 3 more times immediately', 'Search Google for a random helpline number'],
          kn: ['ತಾಳ್ಮೆಯಿಂದ ಕಾದು ಬ್ಯಾಂಕ್ SMS ಮತ್ತು ಹಿಸ್ಟರಿ ನೋಡುವುದು', 'ತಕ್ಷಣ 3 ಬಾರಿ ಮತ್ತೆ ಪಾವತಿಸುವುದು', 'ಗೂಗಲ್‌ನಲ್ಲಿ ಅನಾಮಧೇಯ ಸಂಖ್ಯೆ ಹುಡುಕುವುದು'],
          hi: ['धैर्य से रुककर बैंक SMS और इतिहास जाँचें', 'तुरंत 3 बार दोबारा भुगतान करें', 'गूगल पर अनजान नंबर खोजें'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Waiting avoids paying twice. Pending transactions settle or refund automatically.',
          kn: 'ಕಾಯುವುದರಿಂದ ಎರಡು ಬಾರಿ ಹಣ ಕಡಿತವಾಗುವುದು ತಪ್ಪುತ್ತದೆ.',
          hi: 'रुकने से दो बार पैसे कटने से बचाव होता है।',
        },
      },
      {
        id: 'qu-3',
        iconHint: 'qr',
        question: {
          en: 'Before entering your UPI PIN at a shop, what must you always check on screen?',
          kn: 'ಅಂಗಡಿಯಲ್ಲಿ UPI ಪಿನ್ ಹಾಕುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಏನು ನೋಡಬೇಕು?',
          hi: 'दुकान पर पिन डालने से पहले स्क्रीन पर क्या जाँचना ज़रूरी है?',
        },
        options: {
          en: ['The receiver’s name and the exact Rupee amount', 'Your battery percentage', 'The weather outside'],
          kn: ['ಅಂಗಡಿಯ/ಪಡೆಯುವವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ರೂಪಾಯಿ ಮೊತ್ತ', 'ಬ್ಯಾಟರಿ ಪ್ರಮಾಣ', 'ಹವಾಮಾನ'],
          hi: ['पाने वाले का नाम और सही रुपये की रकम', 'बैटरी का स्तर', 'बाहर का मौसम'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Always confirm both the receiver’s name and the amount (no extra zero!) before typing your PIN.',
          kn: 'ಪಿನ್ ಹಾಕುವ ಮುನ್ನ ಹೆಸರು ಮತ್ತು ಮೊತ್ತ ಸರಿಯಿದೆಯೇ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
          hi: 'पिन डालने से पहले नाम और रकम (कोई अतिरिक्त शून्य तो नहीं) हमेशा जाँचें।',
        },
      },
    ],
  },
  {
    id: 'quiz-safety',
    category: 'safety',
    title: {
      en: 'Cyber Fraud Awareness Quiz',
      kn: 'ಸೈಬರ್ ವಂಚನೆ ಜಾಗೃತಿ ರಸಪ್ರಶ್ನೆ',
      hi: 'साइबर सुरक्षा प्रश्नोत्तरी',
    },
    description: {
      en: 'Practise spotting fake calls, OTP tricks, and India’s cyber helpline.',
      kn: 'ನಕಲಿ ಕರೆ, OTP ವಂಚನೆ ಮತ್ತು ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ.',
      hi: 'नकली कॉल, OTP जाल और भारतीय साइबर हेल्पलाइन के बारे में दोहराएं।',
    },
    questions: [
      {
        id: 'qsf-1',
        iconHint: 'alert',
        question: {
          en: 'What is the official toll-free National Cybercrime Helpline number in India?',
          kn: 'ಭಾರತದಲ್ಲಿ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?',
          hi: 'भारत में आधिकारिक राष्ट्रीय साइबर अपराध हेल्पलाइन नंबर क्या है?',
        },
        options: {
          en: ['1930', '9999', '1234'],
          kn: ['1930', '9999', '1234'],
          hi: ['1930', '9999', '1234'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Dial 1930 immediately or report on cybercrime.gov.in if you suspect financial cyber fraud.',
          kn: 'ಆರ್ಥಿಕ ವಂಚನೆ ಅನುಮಾನ ಬಂದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ಬಳಸಿ.',
          hi: 'वित्तीय साइबर धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।',
        },
      },
      {
        id: 'qsf-2',
        iconHint: 'shield',
        question: {
          en: 'Someone sends a WhatsApp message: "Click here to update bank KYC or account closes tonight." What should you do?',
          kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ "ಇಂದೇ KYC ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ಇಲ್ಲಿ ಒತ್ತಿ" ಎಂಬ ಲಿಂಕ್ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?',
          hi: 'व्हाट्सएप पर आए "आज ही KYC अपडेट करने के लिए लिंक दबाएं" संदेश पर क्या करें?',
        },
        options: {
          en: ['Do NOT click the link; delete it and visit your real bank if unsure', 'Click the link and enter your password', 'Forward it to 10 friends'],
          kn: ['ಲಿಂಕ್ ಒತ್ತಬೇಡಿ; ಅದನ್ನು ಡಿಲೀಟ್ ಮಾಡಿ ಮತ್ತು ಬೇಕಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಹೋಗಿ', 'ಲಿಂಕ್ ಒತ್ತಿ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ', '10 ಜನರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ'],
          hi: ['लिंक पर क्लिक न करें; इसे हटा दें और ज़रूरत हो तो बैंक शाखा जाएं', 'लिंक खोलकर पासवर्ड डालें', '10 दोस्तों को भेजें'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Banks do not update KYC through random WhatsApp links.',
          kn: 'ಬ್ಯಾಂಕ್‌ಗಳು ವಾಟ್ಸಾಪ್ ಲಿಂಕ್ ಮೂಲಕ KYC ಮಾಡುವುದಿಲ್ಲ.',
          hi: 'बैंक व्हाट्सएप लिंक से कभी KYC अपडेट नहीं करते।',
        },
      },
      {
        id: 'qsf-3',
        iconHint: 'phone',
        question: {
          en: 'If a friend’s Facebook or WhatsApp messages asking for urgent hospital money, what is the safest first step?',
          kn: 'ಸ್ನೇಹಿತರ ಖಾತೆಯಿಂದ ತುರ್ತು ಹಣ ಕೇಳಿ ಮೆಸೇಜ್ ಬಂದರೆ ಮೊದಲ ಸುರಕ್ಷಿತ ಹೆಜ್ಜೆ ಏನು?',
          hi: 'यदि किसी दोस्त के खाते से अचानक पैसे मांगने का संदेश आए तो सबसे सुरक्षित पहला कदम क्या है?',
        },
        options: {
          en: ['Call your friend directly on their phone number to verify', 'Send money immediately without calling', 'Share your OTP with them'],
          kn: ['ನಿಜವೇ ಎಂದು ತಿಳಿಯಲು ಸ್ನೇಹಿತರಿಗೆ ನೇರವಾಗಿ ಫೋನ್ ಕರೆ ಮಾಡುವುದು', 'ಕರೆ ಮಾಡದೆ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸುವುದು', 'OTP ಹಂಚಿಕೊಳ್ಳುವುದು'],
          hi: ['पहले दोस्त को उनके नंबर पर सीधे फोन करके पूछना', 'बिना पूछे तुरंत पैसे भेज देना', 'अपना OTP बताना'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Calling them directly immediately exposes impersonation scams!',
          kn: 'ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ಮಾತನಾಡಿದರೆ ಅದು ನಕಲಿ ಖಾತೆಯೇ ಎಂದು ತಕ್ಷಣ ಗೊತ್ತಾಗುತ್ತದೆ.',
          hi: 'सीधे कॉल करके पूछने से नकली खातों की धोखाधड़ी तुरंत पकड़ में आ जाती है!',
        },
      },
    ],
  },
  {
    id: 'quiz-everyday',
    category: 'everyday',
    title: {
      en: 'Everyday Apps & WhatsApp Quiz',
      kn: 'ದೈನಂದಿನ ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ವಾಟ್ಸಾಪ್ ರಸಪ್ರಶ್ನೆ',
      hi: 'रोज़मर्रा के ऐप्स और व्हाट्सएप प्रश्नोत्तरी',
    },
    description: {
      en: 'Review Google Maps, official government portals, and WhatsApp privacy.',
      kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್, ಸರ್ಕಾರಿ ಜಾಲತಾಣ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಗೌಪ್ಯತೆಯನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ.',
      hi: 'गूगल मैप्स, सरकारी पोर्टल और व्हाट्सएप सुरक्षा को दोहराएं।',
    },
    questions: [
      {
        id: 'qe-1',
        iconHint: 'map',
        question: {
          en: 'How can you recognize a genuine Government of India website?',
          kn: 'ನಿಜವಾದ ಭಾರತ ಸರ್ಕಾರದ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು?',
          hi: 'असली भारत सरकार की वेबसाइट को कैसे पहचानें?',
        },
        options: {
          en: ['The address ends with .gov.in or .nic.in', 'It promises free lottery cash', 'It asks for your UPI PIN'],
          kn: ['ವಿಳಾಸದ ಕೊನೆಯಲ್ಲಿ .gov.in ಅಥವಾ .nic.in ಇರುತ್ತದೆ', 'ಉಚಿತ ಲಾಟರಿ ಹಣ ನೀಡುತ್ತದೆ', 'UPI ಪಿನ್ ಕೇಳುತ್ತದೆ'],
          hi: ['वेबसाइट के अंत में .gov.in या .nic.in होता है', 'यह मुफ्त लॉटरी देती है', 'यह UPI पिन मांगती है'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Genuine Indian government portals end in .gov.in or .nic.in.',
          kn: 'ನಿಜವಾದ ಸರ್ಕಾರಿ ಜಾಲತಾಣಗಳು .gov.in ಅಥವಾ .nic.in ನಿಂದ ಕೊನೆಗೊಳ್ಳುತ್ತವೆ.',
          hi: 'असली सरकारी वेबसाइट के अंत में .gov.in या .nic.in लिखा होता है।',
        },
      },
      {
        id: 'qe-2',
        iconHint: 'shield',
        question: {
          en: 'To stop strangers from seeing your WhatsApp profile photo, what setting should you choose?',
          kn: 'ಅಪರಿಚಿತರು ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಪ್ರೊಫೈಲ್ ಫೋಟೋ ನೋಡದಂತೆ ಯಾವ ಆಯ್ಕೆ ಇಡಬೇಕು?',
          hi: 'अनजान लोगों से अपनी व्हाट्सएप प्रोफ़ाइल फोटो छिपाने के लिए क्या चुनें?',
        },
        options: {
          en: ['My Contacts', 'Everyone', 'Public'],
          kn: ['My Contacts (ನನ್ನ ಸಂಪರ್ಕಗಳು)', 'Everyone (ಎಲ್ಲರೂ)', 'Public'],
          hi: ['My Contacts (मेरे संपर्क)', 'Everyone (सभी)', 'Public'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Setting Profile Photo to "My Contacts" keeps strangers from copying your picture.',
          kn: '"My Contacts" ಇಡುವುದರಿಂದ ನಿಮ್ಮ ಪರಿಚಿತರಿಗೆ ಮಾತ್ರ ಫೋಟೋ ಕಾಣುತ್ತದೆ.',
          hi: '"My Contacts" रखने से केवल आपके परिचित लोग ही आपकी फोटो देख पाएंगे।',
        },
      },
    ],
  },
];

export const BADGE_DEFINITIONS: Record<
  string,
  { title: { en: string; kn: string; hi: string }; description: { en: string; kn: string; hi: string } }
> = {
  first_step: {
    title: { en: 'First Step Explorer', kn: 'ಮೊದಲ ಹೆಜ್ಜೆ ಸಾಧಕರು', hi: 'पहला कदम विजेता' },
    description: {
      en: 'Completed your very first digital literacy lesson!',
      kn: 'ನಿಮ್ಮ ಮೊದಲ ಡಿಜಿಟಲ್ ಸಾಕ್ಷರತಾ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!',
      hi: 'आपने अपना पहला डिजिटल साक्षरता पाठ पूरा किया!',
    },
  },
  smartphone_star: {
    title: { en: 'Smartphone Confident', kn: 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮಿತ್ರ', hi: 'स्मार्टफोन साथी' },
    description: {
      en: 'Completed 5 or more Smartphone Basics lessons.',
      kn: '5 ಅಥವಾ ಹೆಚ್ಚು ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
      hi: 'स्मार्टफोन के 5 या अधिक पाठ पूरे किए।',
    },
  },
  upi_guardian: {
    title: { en: 'Safe Payment Learner', kn: 'ಸುರಕ್ಷಿತ ಪಾವತಿ ಕಲಿಕಾಗಾರರು', hi: 'सुरक्षित भुगतान शिक्षार्थी' },
    description: {
      en: 'Learned safe UPI practices or passed the UPI Safety Quiz.',
      kn: 'ಸುರಕ್ಷಿತ UPI ಪಾವತಿ ಅಥವಾ UPI ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
      hi: 'सुरक्षित UPI अभ्यास या UPI प्रश्नोत्तरी पूरी की।',
    },
  },
  cyber_shield: {
    title: { en: 'Cyber Safety Shield', kn: 'ಸೈಬರ್ ಸುರಕ್ಷತಾ ಕವಚ', hi: 'साइबर सुरक्षा कवच' },
    description: {
      en: 'Completed fraud awareness lessons or safety quiz.',
      kn: 'ವಂಚನೆ ತಡೆ ಪಾಠ ಅಥವಾ ಸುರಕ್ಷತಾ ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
      hi: 'धोखाधड़ी से बचाव का पाठ या सुरक्षा प्रश्नोत्तरी पूरी की।',
    },
  },
  quiz_champion: {
    title: { en: 'Proud Quiz Achiever', kn: 'ರಸಪ್ರಶ್ನೆ ಸಾಧಕರು', hi: 'प्रश्नोत्तरी विजेता' },
    description: {
      en: 'Completed a Digital Saathi knowledge check!',
      kn: 'ಡಿಜಿಟಲ್ ಸಾಥಿ ರಸಪ್ರಶ್ನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!',
      hi: 'डिजिटल साथी की प्रश्नोत्तरी सफलतापूर्वक पूरी की!',
    },
  },
};
