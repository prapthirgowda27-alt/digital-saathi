import type { Lesson, LocalizedText, ModuleCategoryId } from '../types.ts';

export interface CategoryMeta {
  id: ModuleCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  lessonCountLabel: LocalizedText;
}

export const MODULE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'smartphone',
    title: {
      en: 'Smartphone Basics',
      kn: 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಮೂಲಭೂತ ಅಂಶಗಳು',
      hi: 'स्मार्टफोन की बुनियादी बातें',
    },
    description: {
      en: 'Buttons, unlocking, calls, contacts, SMS, Wi-Fi, camera, and charging made simple.',
      kn: 'ಬಟನ್‌ಗಳು, ಅನ್‌ಲಾಕ್, ಕರೆಗಳು, ಸಂಪರ್ಕಗಳು, SMS, ವೈ-ಫೈ, ಕ್ಯಾಮೆರಾ ಮತ್ತು ಚಾರ್ಜಿಂಗ್ ಸರಳವಾಗಿ ಕಲಿಯಿರಿ.',
      hi: 'बटन, फोन अनलॉक, कॉल, संपर्क, SMS, वाई-फाई, कैमरा और चार्जिंग आसानी से सीखें।',
    },
    imageUrl: '/src/assets/images/module_smartphone_basics_1797416417075.jpg',
    lessonCountLabel: { en: '20 Lessons', kn: '20 ಪಾಠಗಳು', hi: '20 पाठ' },
  },
  {
    id: 'upi',
    title: {
      en: 'UPI & Digital Payments',
      kn: 'UPI ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿಗಳು',
      hi: 'UPI और डिजिटल भुगतान',
    },
    description: {
      en: 'Learn QR codes, UPI PIN safety, BHIM, Google Pay, PhonePe, Paytm, and safe demo practice.',
      kn: 'QR ಕೋಡ್, UPI ಪಿನ್ ಸುರಕ್ಷತೆ, BHIM, ಗೂಗಲ್ ಪೇ, ಫೋನ್‌ಪೇ, ಪೇಟಿಎಂ ಮತ್ತು ಡೆಮೋ ಅಭ್ಯಾಸ ಕಲಿಯಿರಿ.',
      hi: 'QR कोड, UPI पिन सुरक्षा, BHIM, गूगल पे, फोनपे, पेटीएम और सुरक्षित डेमो अभ्यास सीखें।',
    },
    imageUrl: '/src/assets/images/module_upi_safety_1797416417767.jpg',
    lessonCountLabel: { en: '16 Lessons', kn: '16 ಪಾಠಗಳು', hi: '16 पाठ' },
  },
  {
    id: 'whatsapp',
    title: {
      en: 'WhatsApp Connection',
      kn: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ',
      hi: 'व्हाट्सएप से जुड़ना',
    },
    description: {
      en: 'Send messages, voice notes, photos, and make joyful video calls with family.',
      kn: 'ಸಂದೇಶಗಳು, ಧ್ವನಿ ಸಂದೇಶಗಳು, ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ ಮತ್ತು ಕುಟುಂಬದೊಂದಿಗೆ ವೀಡಿಯೊ ಕರೆ ಮಾಡಿ.',
      hi: 'संदेश, वॉइस नोट, फोटो भेजें और परिवार के साथ वीडियो कॉल करें।',
    },
    imageUrl: '/src/assets/images/module_whatsapp_connect_1797416418085.jpg',
    lessonCountLabel: { en: '16 Lessons', kn: '16 ಪಾಠಗಳು', hi: '16 पाठ' },
  },
  {
    id: 'social',
    title: {
      en: 'YouTube, Facebook & Instagram',
      kn: 'ಯೂಟ್ಯೂಬ್, ಫೇಸ್‌ಬುಕ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್',
      hi: 'यूट्यूब, फेसबुक और इंस्टाग्राम',
    },
    description: {
      en: 'Watch helpful videos, stay connected safely, and spot fake accounts.',
      kn: 'ಉಪಯುಕ್ತ ವೀಡಿಯೊಗಳನ್ನು ನೋಡಿ, ಸುರಕ್ಷಿತವಾಗಿ ಸಂಪರ್ಕದಲ್ಲಿರಿ ಮತ್ತು ನಕಲಿ ಖಾತೆಗಳನ್ನು ಗುರುತಿಸಿ.',
      hi: 'उपयोगी वीडियो देखें, सुरक्षित रूप से जुड़ें और नकली खातों को पहचानें।',
    },
    imageUrl: '/src/assets/images/module_whatsapp_connect_1797416418085.jpg',
    lessonCountLabel: { en: '18 Lessons', kn: '18 ಪಾಠಗಳು', hi: '18 पाठ' },
  },
  {
    id: 'everyday',
    title: {
      en: 'Everyday Digital Services',
      kn: 'ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು',
      hi: 'रोज़मर्रा की डिजिटल सेवाएँ',
    },
    description: {
      en: 'Google Maps, DigiLocker, weather, train & bus booking, email, and recharges.',
      kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್, ಡಿಜಿಲಾಕರ್, ಹವಾಮಾನ, ರೈಲು ಮತ್ತು ಬಸ್ ಟಿಕೆಟ್, ಇಮೇಲ್ ಮತ್ತು ರೀಚಾರ್ಜ್.',
      hi: 'गूगल मैप्स, डिजिलॉकर, मौसम, ट्रेन और बस टिकट, ईमेल और रिचार्ज।',
    },
    imageUrl: '/src/assets/images/module_everyday_apps_1797416418766.jpg',
    lessonCountLabel: { en: '11 Lessons', kn: '11 ಪಾಠಗಳು', hi: '11 पाठ' },
  },
  {
    id: 'safety',
    title: {
      en: 'Cyber Safety & Fraud Protection',
      kn: 'ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ವಂಚನೆ ತಡೆ',
      hi: 'साइबर सुरक्षा और धोखाधड़ी से बचाव',
    },
    description: {
      en: 'Protect yourself from fake bank calls, OTP scams, suspicious links, and unknown callers.',
      kn: 'ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆಗಳು, OTP ವಂಚನೆ, ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಅಪರಿಚಿತ ಕರೆಗಳಿಂದ ಸುರಕ್ಷಿತವಾಗಿರಿ.',
      hi: 'नकली बैंक कॉल, OTP धोखाधड़ी, संदिग्ध लिंक और अनजान कॉल से सुरक्षित रहें।',
    },
    imageUrl: '/src/assets/images/module_cyber_safety_1797416418577.jpg',
    lessonCountLabel: { en: '12 Lessons', kn: '12 ಪಾಠಗಳು', hi: '12 पाठ' },
  },
];

function makeLesson(
  id: string,
  category: ModuleCategoryId,
  order: number,
  enTitle: string,
  knTitle: string,
  hiTitle: string,
  enSummary: string,
  knSummary: string,
  hiSummary: string,
  enSteps: string[],
  knSteps: string[],
  hiSteps: string[],
  opts: Partial<Lesson> = {}
): Lesson {
  return {
    id,
    category,
    order,
    title: { en: enTitle, kn: knTitle, hi: hiTitle },
    summary: { en: enSummary, kn: knSummary, hi: hiSummary },
    steps: { en: enSteps, kn: knSteps, hi: hiSteps },
    appVersion: opts.appVersion ?? '2026.1',
    lastReviewed: opts.lastReviewed ?? '2026-12-01',
    imageUrl: opts.imageUrl,
    androidTip: opts.androidTip,
    iphoneTip: opts.iphoneTip,
    practiceId: opts.practiceId,
    officialUrl: opts.officialUrl,
    isPopular: opts.isPopular,
    subGroup: opts.subGroup,
  };
}

export const SMARTPHONE_LESSONS: Lesson[] = [
  makeLesson(
    'sp-1',
    'smartphone',
    1,
    'Understanding a Smartphone',
    'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಎಂದರೇನು ಎಂದು ತಿಳಿಯಿರಿ',
    'स्मार्टफोन को समझना',
    'A smartphone is a friendly pocket computer that helps you call family, read news, pay bills, and take photos by gently touching the screen.',
    'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಒಂದು ಚಿಕ್ಕ ಕಂಪ್ಯೂಟರ್ ಇದ್ದಂತೆ. ಪರದೆಯನ್ನು ಮೆಲ್ಲನೆ ಸ್ಪರ್ಶಿಸಿ ಕರೆ ಮಾಡಬಹುದು, ಫೋಟೋ ತೆಗೆಯಬಹುದು ಮತ್ತು ಮಾಹಿತಿ ಪಡೆಯಬಹುದು.',
    'स्मार्टफोन एक छोटा कंप्यूटर है। स्क्रीन को हल्के से छूकर आप कॉल कर सकते हैं, फोटो ले सकते हैं और जानकारी पा सकते हैं।',
    [
      'Hold your phone comfortably with both hands or rest it on a table while learning.',
      'The large glass front is a touchscreen—you only need a soft tap with your fingertip, never press hard.',
      'At the top is the speaker for hearing calls, and at the bottom is the microphone for your voice.',
      'Remember: touching an icon safely opens an app, and you can always press Back or Home to return.',
    ],
    [
      'ಕಲಿಯುವಾಗ ಫೋನ್ ಅನ್ನು ಎರಡೂ ಕೈಗಳಿಂದ ಆರಾಮವಾಗಿ ಹಿಡಿಯಿರಿ ಅಥವಾ ಮೇಜಿನ ಮೇಲಿಡಿ.',
      'ಮುಂಭಾಗದ ಗಾಜಿನ ಪರದೆಯೇ ಟಚ್‌ಸ್ಕ್ರೀನ್. ಬೆರಳಿನ ತುದಿಯಿಂದ ಮೆಲ್ಲನೆ ಸ್ಪರ್ಶಿಸಿದರೆ ಸಾಕು, ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಬೇಡಿ.',
      'ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕೇಳಿಸುವ ಸ್ಪೀಕರ್ ಮತ್ತು ಕೆಳಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳುವ ಮೈಕ್ರೊಫೋನ್ ಇರುತ್ತದೆ.',
      'ಯಾವುದೇ ಐಕಾನ್ ಒತ್ತಿದರೆ ಆ ಆ್ಯಪ್ ತೆರೆಯುತ್ತದೆ. ಹಿಂದೆ ಬರಲು ಯಾವಾಗಲೂ Back ಅಥವಾ Home ಬಟನ್ ಒತ್ತಬಹುದು.',
    ],
    [
      'सीखते समय फोन को दोनों हाथों से आराम से पकड़ें या मेज़ पर रखें।',
      'सामने की कांच की स्क्रीन टचस्क्रीन है—उंगली से हल्के से छुएं, ज़ोर से न दबाएं।',
      'ऊपर की तरफ सुनने का स्पीकर और नीचे बोलने का माइक्रोफोन होता है।',
      'किसी आइकन को छूने से ऐप खुलता है, और आप हमेशा Back या Home दबाकर वापस आ सकते हैं।',
    ],
    {
      imageUrl: '/src/assets/images/module_smartphone_basics_1797416417075.jpg',
      isPopular: true,
      androidTip: {
        en: 'Most Android phones have three navigation buttons at the bottom: Back, Home, and Recent Apps.',
        kn: 'ಹೆಚ್ಚಿನ ಆಂಡ್ರಾಯ್ಡ್ ಫೋನ್‌ಗಳಲ್ಲಿ ಕೆಳಭಾಗದಲ್ಲಿ Back, Home ಮತ್ತು Recent ಎಂಬ ಮೂರು ಬಟನ್‌ಗಳಿರುತ್ತವೆ.',
        hi: 'अधिकांश एंड्रॉइड फोन में नीचे तीन बटन होते हैं: Back, Home और Recent Apps।',
      },
      iphoneTip: {
        en: 'Newer iPhones use a small bar at the bottom—swipe gently upward from the bottom edge to go Home.',
        kn: 'ಹೊಸ ಐಫೋನ್‌ಗಳಲ್ಲಿ ಕೆಳಭಾಗದಿಂದ ಮೇಲಕ್ಕೆ ಮೆಲ್ಲನೆ ಸ್ವೈಪ್ ಮಾಡಿದರೆ Home ಪರದೆಗೆ ಬರುತ್ತೀರಿ.',
        hi: 'नए आईफोन में नीचे से ऊपर हल्के से स्वाइप करके Home स्क्रीन पर जाया जाता है।',
      },
    }
  ),
  makeLesson(
    'sp-2',
    'smartphone',
    2,
    'Identifying Phone Buttons',
    'ಫೋನ್ ಬಟನ್‌ಗಳನ್ನು ಗುರುತಿಸುವುದು',
    'फोन के बटन पहचानना',
    'Learn where the Power button, Volume buttons, and Charging port are located on your phone.',
    'ಪವರ್ ಬಟನ್, ವಾಲ್ಯೂಮ್ ಬಟನ್‌ಗಳು ಮತ್ತು ಚಾರ್ಜಿಂಗ್ ಪೋರ್ಟ್ ಎಲ್ಲಿವೆ ಎಂದು ತಿಳಿಯಿರಿ.',
    'पावर बटन, वॉल्यूम बटन और चार्जिंग पोर्ट कहाँ होते हैं, यह जानें।',
    [
      'Look at the right or left edge of your phone for two long buttons: the top half makes sound louder, the bottom half makes it quieter.',
      'The single shorter button nearby is the Power button—used to wake up or lock the screen.',
      'Look at the bottom edge for the charging hole where the charger cable plugs in gently.',
    ],
    [
      'ಫೋನಿನ ಬಲ ಅಥವಾ ಎಡ ಬದಿಯಲ್ಲಿರುವ ಉದ್ದನೆಯ ಬಟನ್ ವಾಲ್ಯೂಮ್ ಬಟನ್: ಮೇಲ್ಭಾಗ ಧ್ವನಿ ಹೆಚ್ಚಿಸುತ್ತದೆ, ಕೆಳಭಾಗ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      'ಹತ್ತಿರದ ಚಿಕ್ಕ ಬಟನ್ ಪವರ್ ಬಟನ್: ಪರದೆ ಆನ್ ಮಾಡಲು ಅಥವಾ ಲಾಕ್ ಮಾಡಲು ಬಳಸುತ್ತೇವೆ.',
      'ಕೆಳಭಾಗದ ಮಧ್ಯದಲ್ಲಿ ಚಾರ್ಜರ್ ಕೇಬಲ್ ಹಾಕುವ ಜಾಗವಿರುತ್ತದೆ.',
    ],
    [
      'फोन के किनारे पर लंबे बटन वॉल्यूम के होते हैं: ऊपर का हिस्सा आवाज़ बढ़ाता है और नीचे का कम करता है।',
      'पास का छोटा बटन पावर बटन है, जिससे स्क्रीन चालू या बंद होती है।',
      'नीचे की तरफ चार्जिंग केबल लगाने की जगह होती है।',
    ],
    {
      androidTip: {
        en: 'On many Android phones, the Power button and Volume buttons are both on the right side.',
        kn: 'ಹಲವು ಆಂಡ್ರಾಯ್ಡ್ ಫೋನ್‌ಗಳಲ್ಲಿ ಪವರ್ ಮತ್ತು ವಾಲ್ಯೂಮ್ ಬಟನ್‌ಗಳು ಬಲಭಾಗದಲ್ಲೇ ಇರುತ್ತವೆ.',
        hi: 'कई एंड्रॉइड फोन में पावर और वॉल्यूम बटन दोनों दाईं ओर होते हैं।',
      },
      iphoneTip: {
        en: 'On iPhone, the Power (Side) button is on the right side and Volume buttons are on the left side.',
        kn: 'ಐಫೋನ್‌ನಲ್ಲಿ ಪವರ್ ಬಟನ್ ಬಲಭಾಗದಲ್ಲಿ ಮತ್ತು ವಾಲ್ಯೂಮ್ ಬಟನ್‌ಗಳು ಎಡಭಾಗದಲ್ಲಿ ಇರುತ್ತವೆ.',
        hi: 'आईफोन में पावर बटन दाईं ओर और वॉल्यूम बटन बाईं ओर होते हैं।',
      },
    }
  ),
  makeLesson(
    'sp-3',
    'smartphone',
    3,
    'Switching the Phone On and Off',
    'ಫೋನ್ ಅನ್ನು ಆನ್ ಮತ್ತು ಆಫ್ ಮಾಡುವುದು',
    'फोन को चालू और बंद करना',
    'Learn how to safely turn your phone on when it is off, or restart it if it feels slow.',
    'ಫೋನ್ ಆಫ್ ಆಗಿದ್ದಾಗ ಆನ್ ಮಾಡುವುದು ಹೇಗೆ ಮತ್ತು ನಿಧಾನವಾದಾಗ ಮರುಪ್ರಾರಂಭಿಸುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    'फोन बंद होने पर उसे चालू करना और धीमा होने पर रीस्टार्ट करना सीखें।',
    [
      'To turn ON an off phone, press and hold the Power button for 3 to 5 seconds until the screen lights up.',
      'To turn OFF or Restart, press and hold the Power button for 2 seconds until options appear on screen.',
      'Tap "Power Off" to shut down or "Restart" to refresh your phone.',
    ],
    [
      'ಫೋನ್ ಆನ್ ಮಾಡಲು, ಪರದೆ ಬೆಳಗುವವರೆಗೆ ಪವರ್ ಬಟನ್ ಅನ್ನು 3 ರಿಂದ 5 ಸೆಕೆಂಡ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
      'ಆಫ್ ಮಾಡಲು ಅಥವಾ ರೀಸ್ಟಾರ್ಟ್ ಮಾಡಲು, ಪರದೆಯ ಮೇಲೆ ಆಯ್ಕೆ ಬರುವವರೆಗೆ ಪವರ್ ಬಟನ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
      'ಫೋನ್ ನಿಲ್ಲಿಸಲು "Power Off" ಅಥವಾ ತಾಜಾ ಮಾಡಲು "Restart" ಒತ್ತಿರಿ.',
    ],
    [
      'फोन चालू करने के लिए स्क्रीन चमकने तक पावर बटन को 3 से 5 सेकंड दबाए रखें।',
      'बंद या रीस्टार्ट करने के लिए स्क्रीन पर विकल्प आने तक पावर बटन दबाए रखें।',
      'बंद करने के लिए "Power Off" या ताज़ा करने के लिए "Restart" चुनें।',
    ],
    {
      iphoneTip: {
        en: 'On modern iPhones, hold the Side button and either Volume button together for 2 seconds, then slide to power off.',
        kn: 'ಹೊಸ ಐಫೋನ್‌ಗಳಲ್ಲಿ ಸೈಡ್ ಬಟನ್ ಮತ್ತು ವಾಲ್ಯೂಮ್ ಬಟನ್ ಒಟ್ಟಿಗೆ ಒತ್ತಿ ಹಿಡಿದು ನಂತರ ಸ್ಲೈಡ್ ಮಾಡಿ ಆಫ್ ಮಾಡಬೇಕು.',
        hi: 'नए आईफोन में साइड बटन और वॉल्यूम बटन को एक साथ 2 सेकंड दबाकर स्लाइड करने से फोन बंद होता है।',
      },
    }
  ),
  makeLesson(
    'sp-4',
    'smartphone',
    4,
    'Unlocking the Phone',
    'ಫೋನ್ ಅನ್‌ಲಾಕ್ ಮಾಡುವುದು',
    'फोन को अनलॉक करना',
    'Wake your phone screen and unlock it comfortably using swipe, PIN, pattern, or fingerprint.',
    'ಪರದೆ ಎಬ್ಬಿಸಿ ಸ್ವೈಪ್, ಪಿನ್, ಪ್ಯಾಟರ್ನ್ ಅಥವಾ ಬೆರಳಚ್ಚು ಮೂಲಕ ಸುಲಭವಾಗಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ.',
    'स्क्रीन जगाएं और स्वाइप, पिन, पैटर्न या फिंगरप्रिंट से आसानी से अनलॉक करें।',
    [
      'Press the Power button once briefly to light up the locked screen.',
      'Slide your finger gently upward from the bottom of the screen.',
      'If asked, enter your 4 or 6-digit phone lock PIN (keep this private and written safely in a notebook at home).',
      'If fingerprint is set up, place your registered finger softly on the sensor.',
    ],
    [
      'ಲಾಕ್ ಆಗಿರುವ ಪರದೆಯನ್ನು ಬೆಳಗಿಸಲು ಪವರ್ ಬಟನ್ ಅನ್ನು ಒಮ್ಮೆ ಮೆಲ್ಲನೆ ಒತ್ತಿರಿ.',
      'ಪರದೆಯ ಕೆಳಗಿನಿಂದ ಮೇಲಕ್ಕೆ ಬೆರಳನ್ನು ಸರಿಸಿ.',
      'ಕೇಳಿದರೆ ನಿಮ್ಮ ಫೋನ್ ಅನ್‌ಲಾಕ್ ಪಿನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಇದ್ದರೆ, ಸೆನ್ಸರ್ ಮೇಲೆ ನಿಮ್ಮ ಬೆರಳನ್ನು ಮೆಲ್ಲನೆ ಇಡಿ.',
    ],
    [
      'लॉक स्क्रीन जगाने के लिए पावर बटन को एक बार हल्के से दबाएं।',
      'स्क्रीन के नीचे से ऊपर की ओर उंगली सरकाएं।',
      'पूछे जाने पर अपना फोन अनलॉक पिन दर्ज करें।',
      'यदि फिंगरप्रिंट सेट है, तो सेंसर पर अपनी उंगली रखें।',
    ]
  ),
  makeLesson(
    'sp-5',
    'smartphone',
    5,
    'Understanding the Home Screen',
    'ಹೋಮ್ ಸ್ಕ್ರೀನ್ (ಮುಖಪುಟ) ತಿಳಿಯುವುದು',
    'होम स्क्रीन को समझना',
    'Learn what the clock, battery icon, signal bars, and app icons mean on your phone home screen.',
    'ನಿಮ್ಮ ಫೋನಿನ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿರುವ ಗಡಿಯಾರ, ಬ್ಯಾಟರಿ, ಸಿಗ್ನಲ್ ಮತ್ತು ಆ್ಯಪ್ ಐಕಾನ್‌ಗಳ ಅರ್ಥವನ್ನು ತಿಳಿಯಿರಿ.',
    'होम स्क्रीन पर घड़ी, बैटरी, नेटवर्क सिग्नल और ऐप आइकन का मतलब समझें।',
    [
      'At the very top, look at the Battery icon (shows remaining charge) and Network bars (shows phone signal).',
      'Each small picture on the screen is an "App" such as Phone, Messages, Camera, or WhatsApp.',
      'Swipe left or right gently to see more pages of apps.',
    ],
    [
      'ಪರದೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬ್ಯಾಟರಿ ಚಿಹ್ನೆ (ಚಾರ್ಜ್ ಎಷ್ಟಿದೆ) ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಕಡ್ಡಿಗಳು (ಸಿಗ್ನಲ್) ಕಾಣುತ್ತವೆ.',
      'ಪರದೆಯ ಮೇಲಿರುವ ಪ್ರತಿಯೊಂದು ಚಿತ್ರವೂ ಒಂದು "ಆ್ಯಪ್" ಆಗಿದೆ (ಉದಾ: ಫೋನ್, ಮೆಸೇಜ್, ಕ್ಯಾಮೆರಾ, ವಾಟ್ಸಾಪ್).',
      'ಇನ್ನಷ್ಟು ಆ್ಯಪ್‌ಗಳನ್ನು ನೋಡಲು ಪರದೆಯನ್ನು ಎಡ ಅಥವಾ ಬಲಕ್ಕೆ ಸರಿಸಿ.',
    ],
    [
      'सबसे ऊपर बैटरी का निशान (बची हुई चार्जिंग) और नेटवर्क की लकीरें दिखती हैं।',
      'स्क्रीन पर दिखने वाला हर छोटा चित्र एक "ऐप" है—जैसे फोन, संदेश, कैमरा या व्हाट्सएप।',
      'और ऐप देखने के लिए स्क्रीन को बाईं या दाईं ओर स्लाइड करें।',
    ]
  ),
  makeLesson(
    'sp-6',
    'smartphone',
    6,
    'Using Touchscreen Gestures',
    'ಟಚ್‌ಸ್ಕ್ರೀನ್ ಬಳಸುವ ವಿಧಾನಗಳು',
    'टचस्क्रीन चलाने के तरीके',
    'Master the 4 simple finger movements: Tap, Swipe, Scroll, and Pinch to Zoom.',
    'ಟ್ಯಾಪ್ (ಒತ್ತುವುದು), ಸ್ವೈಪ್ (ಸರಿಸುವುದು), ಸ್ಕ್ರೋಲ್ ಮತ್ತು ಜೂಮ್ ಮಾಡುವ 4 ಸರಳ ಚಲನೆಗಳನ್ನು ಕಲಿಯಿರಿ.',
    'टैप, स्वाइप, स्क्रॉल और ज़ूम करने के 4 आसान तरीके सीखें।',
    [
      'Tap: Touch once gently with one finger to open an app or press a button.',
      'Scroll: Place one finger on the screen and slide up or down to read longer pages.',
      'Swipe: Slide left or right to look through photos or app pages.',
      'Zoom: Place two fingers together on a photo and spread them apart to make text or pictures bigger.',
    ],
    [
      'ಟ್ಯಾಪ್: ಆ್ಯಪ್ ತೆರೆಯಲು ಅಥವಾ ಬಟನ್ ಒತ್ತಲು ಒಂದು ಬೆರಳಿನಿಂದ ಮೆಲ್ಲನೆ ಒಮ್ಮೆ ಸ್ಪರ್ಶಿಸಿ.',
      'ಸ್ಕ್ರೋಲ್: ಉದ್ದದ ಪುಟ ಓದಲು ಬೆರಳನ್ನು ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಸಿ.',
      'ಸ್ವೈಪ್: ಫೋಟೋಗಳನ್ನು ನೋಡಲು ಎಡ ಅಥವಾ ಬಲಕ್ಕೆ ಸರಿಸಿ.',
      'ಜೂಮ್: ಚಿತ್ರವನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಎರಡು ಬೆರಳುಗಳನ್ನು ಪರದೆಯ ಮೇಲಿಟ್ಟು ಅಗಲಿಸಿ.',
    ],
    [
      'टैप: ऐप खोलने या बटन दबाने के लिए एक उंगली से हल्के से छुएं।',
      'स्क्रॉल: लंबा पेज पढ़ने के लिए उंगली को ऊपर या नीचे सरकाएं।',
      'स्वाइप: फोटो या पेज बदलने के लिए बाएं या दाएं सरकाएं।',
      'ज़ूम: फोटो को बड़ा देखने के लिए दो उंगलियों को स्क्रीन पर रखकर फैलाएं।',
    ]
  ),
  makeLesson(
    'sp-7',
    'smartphone',
    7,
    'Making Phone Calls',
    'ಫೋನ್ ಕರೆ ಮಾಡುವುದು',
    'फोन कॉल करना',
    'Call family and friends easily by choosing a saved contact or typing a phone number.',
    'ಉಳಿಸಿದ ಹೆಸರನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ಸಂಖ್ಯೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಸುಲಭವಾಗಿ ಕರೆ ಮಾಡಿ.',
    'सहेजे गए नाम को चुनकर या नंबर टाइप करके आसानी से कॉल करें।',
    [
      'Tap the green Phone icon on your home screen.',
      'To call someone saved in your phone, tap "Contacts" and tap their name, then tap the green Call button.',
      'To dial a new number, tap "Keypad", type the 10-digit mobile number, and tap the green Call button.',
      'When finished talking, always tap the red Phone button to end the call.',
    ],
    [
      'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿರುವ ಹಸಿರು ಫೋನ್ ಐಕಾನ್ ಒತ್ತಿರಿ.',
      'ಉಳಿಸಿದವರಿಗೆ ಕರೆ ಮಾಡಲು "Contacts" ಒತ್ತಿ, ಅವರ ಹೆಸರನ್ನು ಆರಿಸಿ, ಹಸಿರು ಕರೆ ಬಟನ್ ಒತ್ತಿರಿ.',
      'ಹೊಸ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಲು "Keypad" ಒತ್ತಿ, 10 ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ ಹಸಿರು ಬಟನ್ ಒತ್ತಿರಿ.',
      'ಮಾತು ಮುಗಿದ ಮೇಲೆ ಕೆಂಪು ಬಟನ್ ಒತ್ತಿ ಕರೆ ನಿಲ್ಲಿಸಿ.',
    ],
    [
      'होम स्क्रीन पर हरे रंग का फोन आइकन दबाएं।',
      'सहेजे गए व्यक्ति को कॉल करने के लिए "Contacts" पर जाएं, नाम चुनें और हरा कॉल बटन दबाएं।',
      'नया नंबर मिलाने के लिए "Keypad" दबाएं, 10 अंकों का नंबर डालें और हरा बटन दबाएं।',
      'बात पूरी होने पर लाल बटन दबाकर कॉल काटें।',
    ],
    { isPopular: true, practiceId: 'practice-call' }
  ),
  makeLesson(
    'sp-8',
    'smartphone',
    8,
    'Receiving Phone Calls',
    'ಬರುವ ಕರೆಗಳನ್ನು ಸ್ವೀಕರಿಸುವುದು',
    'आने वाली कॉल उठाना',
    'Learn how to answer or politely decline an incoming call and use the speaker button.',
    'ಕರೆ ಬಂದಾಗ ಉತ್ತರಿಸುವುದು, ನಿರಾಕರಿಸುವುದು ಮತ್ತು ಸ್ಪೀಕರ್ ಆನ್ ಮಾಡುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    'फोन की घंटी बजने पर कॉल उठाना, काटना और स्पीकर चालू करना सीखें।',
    [
      'When your phone rings, look at the name or number shown on screen.',
      'On Android, swipe up on the green Phone icon (or tap "Answer") to talk.',
      'To hear loudly without holding the phone to your ear, tap the "Speaker" icon.',
      'Never feel pressured to answer unknown international or spam callers—you can tap the red "Decline" button.',
    ],
    [
      'ಫೋನ್ ರಿಂಗ್ ಆದಾಗ ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಹೆಸರು ಅಥವಾ ಸಂಖ್ಯೆಯನ್ನು ನೋಡಿ.',
      'ಮಾತನಾಡಲು ಹಸಿರು ಫೋನ್ ಬಟನ್ ಅನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಿ (ಅಥವಾ Answer ಒತ್ತಿರಿ).',
      'ಧ್ವನಿ ಜೋರಾಗಿ ಕೇಳಲು "Speaker" ಬಟನ್ ಒತ್ತಿರಿ.',
      'ಅಪರಿಚಿತ ಅನುಮಾನಾಸ್ಪದ ಕರೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುವ ಅಗತ್ಯವಿಲ್ಲ—ಕೆಂಪು ಬಟನ್ ಒತ್ತಿ ನಿರಾಕರಿಸಬಹುದು.',
    ],
    [
      'फोन बजने पर स्क्रीन पर दिखने वाला नाम या नंबर देखें।',
      'बात करने के लिए हरे फोन आइकन को ऊपर स्लाइड करें (या Answer दबाएं)।',
      'आवाज़ तेज़ सुनने के लिए "Speaker" बटन दबाएं।',
      'अनजान संदिग्ध कॉल उठाना ज़रूरी नहीं है—आप लाल बटन दबाकर काट सकते हैं।',
    ],
    {
      iphoneTip: {
        en: 'When locked, iPhone shows "Slide to Answer". When unlocked, tap the green "Accept" button.',
        kn: 'ಐಫೋನ್ ಲಾಕ್ ಆಗಿದ್ದಾಗ "Slide to Answer" ತೋರಿಸುತ್ತದೆ, ತೆರೆದಿದ್ದಾಗ ಹಸಿರು "Accept" ಬಟನ್ ಒತ್ತಿರಿ.',
        hi: 'आईफोन लॉक होने पर "Slide to Answer" दिखता है, और खुला होने पर हरा "Accept" बटन दबाएं।',
      },
    }
  ),
  makeLesson(
    'sp-9',
    'smartphone',
    9,
    'Saving Contacts',
    'ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳನ್ನು ಉಳಿಸುವುದು',
    'संपर्क (नंबर) सहेजना',
    'Save family, doctor, and emergency phone numbers with clear names so you recognize who calls.',
    'ಕುಟುಂಬದವರು, ವೈದ್ಯರು ಮತ್ತು ತುರ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಹೆಸರಿನೊಂದಿಗೆ ಉಳಿಸಿಡಿ.',
    'परिवार, डॉक्टर और ज़रूरी नंबरों को नाम के साथ सहेजें ताकि कॉल आने पर तुरंत पहचान सकें।',
    [
      'Open the "Contacts" app (or tap the "+" icon in the Phone app).',
      'Tap "Create new contact" or "+".',
      'Type the person’s clear name (for example: "Son Rajesh" or "Dr. Sharma").',
      'Type the 10-digit phone number carefully and tap "Save".',
    ],
    [
      '"Contacts" ಆ್ಯಪ್ ತೆರೆಯಿರಿ ಅಥವಾ ಫೋನ್ ಆ್ಯಪ್‌ನಲ್ಲಿ "+" ಚಿಹ್ನೆ ಒತ್ತಿರಿ.',
      '"Create new contact" ಒತ್ತಿರಿ.',
      'ಸ್ಪಷ್ಟವಾದ ಹೆಸರು ಬರೆಯಿರಿ (ಉದಾ: "ಮಗ ರಾಜೇಶ್" ಅಥವಾ "ಡಾ. ಶರ್ಮಾ").',
      '10 ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ "Save" ಒತ್ತಿರಿ.',
    ],
    [
      '"Contacts" ऐप खोलें या फोन ऐप में "+" निशान दबाएं।',
      '"Create new contact" चुनें।',
      'स्पष्ट नाम लिखें (जैसे: "बेटा राजेश" या "डॉ. शर्मा")।',
      '10 अंकों का फोन नंबर लिखें और "Save" दबाएं।',
    ],
    { practiceId: 'practice-contact' }
  ),
  makeLesson(
    'sp-10',
    'smartphone',
    10,
    'Sending SMS Messages',
    'SMS ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸುವುದು',
    'SMS संदेश भेजना',
    'Read bank alerts and send simple text messages using the Messages app.',
    'ಬ್ಯಾಂಕ್ ಸಂದೇಶಗಳನ್ನು ಓದಿ ಮತ್ತು ಸರಳ SMS ಕಳುಹಿಸುವುದನ್ನು ಕಲಿಯಿರಿ.',
    'बैंक अलर्ट पढ़ना और साधारण टेक्स्ट संदेश भेजना सीखें।',
    [
      'Open the "Messages" app (speech bubble icon).',
      'Tap "Start chat" or the "+" / pencil icon.',
      'Choose a contact name or type the phone number.',
      'Type your short message and tap the Send arrow icon.',
    ],
    [
      '"Messages" ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      '"Start chat" ಅಥವಾ "+" ಚಿಹ್ನೆ ಒತ್ತಿರಿ.',
      'ಹೆಸರನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡಿ.',
      'ನಿಮ್ಮ ಸಂದೇಶ ಬರೆದು ಕಳುಹಿಸುವ ಬಾಣದ ಗುರುತು ಒತ್ತಿರಿ.',
    ],
    [
      '"Messages" ऐप खोलें।',
      '"Start chat" या "+" आइकन दबाएं।',
      'नाम चुनें या फोन नंबर लिखें।',
      'अपना संदेश लिखकर भेजने का तीर वाला बटन दबाएं।',
    ],
    { practiceId: 'practice-sms' }
  ),
  makeLesson(
    'sp-11',
    'smartphone',
    11,
    'Connecting to Wi-Fi',
    'ವೈ-ಫೈ (Wi-Fi) ಗೆ ಸಂಪರ್ಕಿಸುವುದು',
    'वाई-फाई (Wi-Fi) से जुड़ना',
    'Connect safely to your home or family Wi-Fi so you can watch videos without using mobile data.',
    'ಮನೆಯ ವೈ-ಫೈಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಪರ್ಕಿಸಿ ಮೊಬೈಲ್ ಡೇಟಾ ಉಳಿಸಿ.',
    'घर के वाई-फाई से सुरक्षित रूप से जुड़ें ताकि मोबाइल डेटा बचे।',
    [
      'Open "Settings" (the gear icon).',
      'Tap "Wi-Fi" (or "Network & Internet" -> "Wi-Fi").',
      'Make sure the Wi-Fi switch is turned ON.',
      'Tap your home Wi-Fi name, enter the Wi-Fi password once, and tap "Connect".',
    ],
    [
      '"Settings" (ಗಿಯರ್ ಐಕಾನ್) ತೆರೆಯಿರಿ.',
      '"Wi-Fi" ಆಯ್ಕೆಯನ್ನು ಒತ್ತಿರಿ.',
      'ವೈ-ಫೈ ಸ್ವಿಚ್ ON ಆಗಿದೆಯೇ ನೋಡಿ.',
      'ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ ಹೆಸರನ್ನು ಒತ್ತಿ, ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ "Connect" ಒತ್ತಿರಿ.',
    ],
    [
      '"Settings" (गियर आइकन) खोलें।',
      '"Wi-Fi" पर टैप करें।',
      'सुनिश्चित करें कि वाई-फाई स्विच ON है।',
      'अपने घर के वाई-फाई नाम को चुनें, पासवर्ड डालें और "Connect" दबाएं।',
    ]
  ),
  makeLesson(
    'sp-12',
    'smartphone',
    12,
    'Turning Mobile Data On and Off',
    'ಮೊಬೈಲ್ ಡೇಟಾ ಆನ್ ಮತ್ತು ಆಫ್ ಮಾಡುವುದು',
    'मोबाइल डेटा चालू और बंद करना',
    'Control your mobile internet when you step outside your home.',
    'ಮನೆಯಿಂದ ಹೊರಗೆ ಹೋದಾಗ ಮೊಬೈಲ್ ಇಂಟರ್ನೆಟ್ ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    'घर से बाहर जाते समय मोबाइल इंटरनेट को चालू या बंद करना सीखें।',
    [
      'Swipe down gently from the very top edge of your screen to open Quick Settings.',
      'Look for the "Mobile Data" (two arrows ↑↓) button.',
      'Tap it once to turn it ON (highlighted) or tap again to turn it OFF.',
    ],
    [
      'ಪರದೆಯ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಮೆಲ್ಲನೆ ಸ್ವೈಪ್ ಮಾಡಿ.',
      '"Mobile Data" (ಎರಡು ಬಾಣಗಳ ಚಿಹ್ನೆ) ಬಟನ್ ಹುಡುಕಿ.',
      'ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡಲು ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
    ],
    [
      'स्क्रीन के सबसे ऊपर से नीचे की ओर स्वाइप करें।',
      '"Mobile Data" (दो तीर वाले निशान) को ढूंढें।',
      'चालू या बंद करने के लिए उस पर एक बार टैप करें।',
    ]
  ),
  makeLesson(
    'sp-13',
    'smartphone',
    13,
    'Adjusting Volume and Brightness',
    'ಧ್ವನಿ (Volume) ಮತ್ತು ಬೆಳಕು (Brightness) ಸರಿಹೊಂದಿಸುವುದು',
    'आवाज़ और स्क्रीन की चमक बदलना',
    'Make ringtones and voices louder, and make your screen brighter outdoors or softer at night.',
    'ರಿಂಗ್‌ಟೋನ್ ಧ್ವನಿಯನ್ನು ಹೆಚ್ಚಿಸಿ ಮತ್ತು ಕಣ್ಣಿಗೆ ಹಿತವಾಗುವಂತೆ ಪರದೆಯ ಬೆಳಕನ್ನು ಸರಿಹೊಂದಿಸಿ.',
    'आवाज़ तेज़ करें और आँखों के आराम के लिए स्क्रीन की चमक कम या ज़्यादा करें।',
    [
      'Press the side Volume Up button while watching a video or during a call to hear clearly.',
      'Swipe down from the top of the screen to see the Brightness slider (sun icon).',
      'Slide the sun bar right for brighter screen in sunlight, or left for comfortable indoor viewing.',
    ],
    [
      'ವೀಡಿಯೊ ನೋಡುವಾಗ ಅಥವಾ ಕರೆ ಮಾಡುವಾಗ ಬದಿಯ ವಾಲ್ಯೂಮ್ ಹೆಚ್ಚಿಸುವ ಬಟನ್ ಒತ್ತಿರಿ.',
      'ಪರದೆಯ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ ಸೂರ್ಯನ ಚಿಹ್ನೆಯ ಬೆಳಕಿನ ಬಾರ್ ನೋಡಿ.',
      'ಬಿಸಿಲಿನಲ್ಲಿ ಬಲಕ್ಕೆ, ರಾತ್ರಿ ಎಡಕ್ಕೆ ಸರಿಸಿ.',
    ],
    [
      'वीडियो देखते समय या कॉल पर आवाज़ बढ़ाने वाला बटन दबाएं।',
      'स्क्रीन के ऊपर से नीचे स्वाइप करके चमक (सूरज का निशान) वाला स्लाइडर देखें।',
      'तेज़ रोशनी में दाईं ओर और रात में बाईं ओर सरकाएं।',
    ]
  ),
  makeLesson(
    'sp-14',
    'smartphone',
    14,
    'Using the Camera',
    'ಕ್ಯಾಮೆರಾ ಬಳಸುವುದು',
    'कैमरा चलाना',
    'Capture clear family photos and documents easily with your phone camera.',
    'ಕುಟುಂಬದವರ ಸುಂದರ ಫೋಟೋಗಳನ್ನು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸುಲಭವಾಗಿ ಸೆರೆಹಿಡಿಯಿರಿ.',
    'परिवार की तस्वीरें और ज़रूरी कागज़ात आसानी से कैमरे से खींचें।',
    [
      'Tap the Camera icon on your home screen.',
      'Point the back of your phone calmly at what you want to photograph and hold steady.',
      'Tap the large white round button at the bottom to take the photo.',
      'To take a selfie, tap the small camera-flip icon (two curved arrows).',
    ],
    [
      'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿರುವ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಒತ್ತಿರಿ.',
      'ಚಿತ್ರ ತೆಗೆಯಬೇಕಾದ ಕಡೆಗೆ ಫೋನ್ ಹಿಡಿದು ಸ್ಥಿರವಾಗಿರಿ.',
      'ಕೆಳಗಿರುವ ದೊಡ್ಡ ಬಿಳಿ ಗುಂಡು ಬಟನ್ ಒತ್ತಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
      'ಸೆಲ್ಫಿ ತೆಗೆಯಲು ಬಾಣದ ಗುರುತಿನ ಕ್ಯಾಮೆರಾ ತಿರುಗಿಸುವ ಬಟನ್ ಒತ್ತಿರಿ.',
    ],
    [
      'होम स्क्रीन पर कैमरा आइकन दबाएं।',
      'जहाँ फोटो लेनी है उधर फोन को स्थिर रखें।',
      'फोटो खींचने के लिए नीचे बड़ा गोल सफेद बटन दबाएं।',
      'सेल्फी के लिए कैमरा घुमाने वाले तीर के निशान को दबाएं।',
    ]
  ),
  makeLesson(
    'sp-15',
    'smartphone',
    15,
    'Viewing Photographs',
    'ತೆಗೆದ ಫೋಟೋಗಳನ್ನು ನೋಡುವುದು',
    'खींची गई फोटो देखना',
    'Find and enjoy all photos you took or received on WhatsApp in your Gallery or Photos app.',
    'ನೀವು ತೆಗೆದ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬಂದ ಎಲ್ಲಾ ಫೋಟೋಗಳನ್ನು ಗ್ಯಾಲರಿಯಲ್ಲಿ ನೋಡಿ.',
    'गैलरी या फोटो ऐप में अपनी और परिवार की भेजी हुई तस्वीरें देखें।',
    [
      'Open the "Photos" (Google Photos) or "Gallery" app.',
      'Tap any thumbnail picture to open it full screen.',
      'Swipe left or right to look through your photos, and pinch out with two fingers to zoom in.',
    ],
    [
      '"Photos" ಅಥವಾ "Gallery" ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      'ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಯಾವುದೇ ಫೋಟೋ ಒತ್ತಿರಿ.',
      'ಮುಂದಿನ ಫೋಟೋಗಳಿಗೆ ಎಡ/ಬಲಕ್ಕೆ ಸರಿಸಿ.',
    ],
    [
      '"Photos" या "Gallery" ऐप खोलें।',
      'बड़ा देखने के लिए किसी भी फोटो पर टैप करें।',
      'आगे की फोटो देखने के लिए बाएं या दाएं स्लाइड करें।',
    ]
  ),
  makeLesson(
    'sp-16',
    'smartphone',
    16,
    'Using the Flashlight',
    'ಟಾರ್ಚ್ (Flashlight) ಬಳಸುವುದು',
    'फ्लैशलाइट (टॉर्च) जलाना',
    'Turn your phone’s back light into a helpful torch in dark rooms or during power cuts.',
    'ಕತ್ತಲೆಯಲ್ಲಿ ಅಥವಾ ಕರೆಂಟ್ ಹೋದಾಗ ನಿಮ್ಮ ಫೋನ್ ಅನ್ನು ಟಾರ್ಚ್ ಆಗಿ ಬಳಸಿ.',
    'अंधेरे में या बिजली जाने पर अपने फोन को टॉर्च की तरह इस्तेमाल करें।',
    [
      'Swipe down from the top of your screen to open Quick Settings.',
      'Tap the "Flashlight" or "Torch" icon to turn the light ON.',
      'Remember to tap it again to turn it OFF so your battery lasts longer.',
    ],
    [
      'ಪರದೆಯ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ.',
      '"Flashlight" ಅಥವಾ "Torch" ಐಕಾನ್ ಒತ್ತಿದರೆ ಬೆಳಕು ಬರುತ್ತದೆ.',
      'ಬ್ಯಾಟರಿ ಉಳಿಸಲು ಕೆಲಸ ಮುಗಿದ ಮೇಲೆ ಮತ್ತೆ ಒತ್ತಿ ಆಫ್ ಮಾಡಿ.',
    ],
    [
      'स्क्रीन के ऊपर से नीचे की ओर स्वाइप करें।',
      'रोशनी जलाने के लिए "Flashlight" या "Torch" आइकन दबाएं।',
      'बैटरी बचाने के लिए काम के बाद इसे दोबारा दबाकर बंद कर दें।',
    ]
  ),
  makeLesson(
    'sp-17',
    'smartphone',
    17,
    'Installing Applications Safely',
    'ಆ್ಯಪ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು',
    'ऐप को सुरक्षित तरीके से डाउनलोड करना',
    'Always download apps ONLY from the official Google Play Store or Apple App Store—never from links in SMS or WhatsApp.',
    'ಆ್ಯಪ್‌ಗಳನ್ನು ಕೇವಲ ಅಧಿಕೃತ Google Play Store ಅಥವಾ Apple App Store ನಿಂದ ಮಾತ್ರ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ—SMS ಲಿಂಕ್‌ಗಳಿಂದ ಎಂದಿಗೂ ಬೇಡ.',
    'ऐप हमेशा केवल आधिकारिक Google Play Store या Apple App Store से ही डाउनलोड करें—SMS या व्हाट्सएप लिंक से कभी नहीं।',
    [
      'Open only the official "Play Store" (Android) or "App Store" (iPhone).',
      'Type the exact app name in the search bar and verify the developer name.',
      'Tap "Install" (or "Get") and wait for it to finish.',
      'SAFETY RULE: Never install an app (like AnyDesk or TeamViewer) just because a stranger on a phone call asks you to.',
    ],
    [
      'ಅಧಿಕೃತ "Play Store" ಅಥವಾ "App Store" ಮಾತ್ರ ತೆರೆಯಿರಿ.',
      'ಸರ್ಚ್ ಬಾರ್‌ನಲ್ಲಿ ಆ್ಯಪ್ ಹೆಸರು ಹುಡುಕಿ.',
      '"Install" ಒತ್ತಿ ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ ಕಾಯಿರಿ.',
      'ಸುರಕ್ಷತಾ ನಿಯಮ: ಫೋನ್ ಕರೆಯಲ್ಲಿ ಯಾರೋ ಹೇಳಿದರೆಂದು AnyDesk ಅಥವಾ ಅಪರಿಚಿತ ಆ್ಯಪ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
    ],
    [
      'केवल आधिकारिक "Play Store" या "App Store" ही खोलें।',
      'खोज बॉक्स में सही ऐप का नाम लिखें।',
      '"Install" दबाएं और पूरा होने की प्रतीक्षा करें।',
      'सुरक्षा नियम: फोन पर किसी अनजान व्यक्ति के कहने पर कभी भी AnyDesk जैसा रिमोट ऐप डाउनलोड न करें।',
    ],
    { isPopular: true }
  ),
  makeLesson(
    'sp-18',
    'smartphone',
    18,
    'Updating Applications',
    'ಆ್ಯಪ್‌ಗಳನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು',
    'ऐप्स को अपडेट रखना',
    'Keep your apps updated safely via the official store so they run smoothly and stay protected.',
    'ನಿಮ್ಮ ಆ್ಯಪ್‌ಗಳು ಚೆನ್ನಾಗಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಕೆಲಸ ಮಾಡಲು Play Store ಮೂಲಕ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.',
    'ऐप्स को सुरक्षित और तेज़ रखने के लिए Play Store या App Store से अपडेट करें।',
    [
      'Open Google Play Store (or App Store on iPhone).',
      'Tap your profile circle at the top right corner.',
      'Tap "Manage apps & device" and choose "Update available" -> "Update all" while on Wi-Fi.',
    ],
    [
      'Google Play Store ತೆರೆಯಿರಿ.',
      'ಮೇಲಿನ ಬಲ ಮೂಲೆಯಲ್ಲಿರುವ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ವೃತ್ತ ಒತ್ತಿರಿ.',
      '"Manage apps & device" ಒತ್ತಿ "Update all" ಆಯ್ಕೆಮಾಡಿ.',
    ],
    [
      'Google Play Store या App Store खोलें।',
      'ऊपर दाईं ओर अपनी प्रोफ़ाइल पर टैप करें।',
      '"Manage apps & device" में जाकर "Update all" दबाएं।',
    ]
  ),
  makeLesson(
    'sp-19',
    'smartphone',
    19,
    'Charging and Maintaining the Phone',
    'ಫೋನ್ ಚಾರ್ಜ್ ಮತ್ತು ನಿರ್ವಹಣೆ',
    'फोन चार्ज करना और देखभाल',
    'Charge your phone safely, avoid overheating, and keep your screen clean.',
    'ಫೋನ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಚಾರ್ಜ್ ಮಾಡಿ, ಹೆಚ್ಚು ಬಿಸಿಯಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
    'फोन को सुरक्षित तरीके से चार्ज करें और ज़्यादा गर्म होने से बचाएं।',
    [
      'Use the original charger that came with your phone.',
      'Avoid keeping your phone on soft pillows or under blankets while charging.',
      'Do not use the phone while it is charging if it feels warm.',
      'Wipe the screen gently with a soft dry cloth—never use water or harsh sprays.',
    ],
    [
      'ಫೋನ್ ಜೊತೆ ಬಂದ ಮೂಲ ಚಾರ್ಜರ್ ಮಾತ್ರ ಬಳಸಿ.',
      'ಚಾರ್ಜ್ ಮಾಡುವಾಗ ದಿಂಬಿನ ಕೆಳಗೆ ಅಥವಾ ಹಾಸಿಗೆಯ ಮೇಲೆ ಇಡಬೇಡಿ.',
      'ಫೋನ್ ಬಿಸಿಯಾದಾಗ ಚಾರ್ಜ್‌ನಲ್ಲಿದ್ದಾಗ ಬಳಸಬೇಡಿ.',
      'ಮೃದುವಾದ ಒಣ ಬಟ್ಟೆಯಿಂದ ಪರದೆಯನ್ನು ಒರೆಸಿ.',
    ],
    [
      'फोन के साथ आए असली चार्जर का ही उपयोग करें।',
      'चार्ज करते समय फोन को तकिए के नीचे या बिस्तर पर न रखें।',
      'चार्जिंग के दौरान फोन गर्म हो तो उपयोग न करें।',
      'स्क्रीन को मुलायम सूखे कपड़े से साफ करें।',
    ]
  ),
  makeLesson(
    'sp-20',
    'smartphone',
    20,
    'Basic Phone Settings',
    'ಮೂಲ ಫೋನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'फोन की बुनियादी सेटिंग्स',
    'Make text larger, change ringtone volume, and keep your screen awake longer in Settings.',
    'ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅಕ್ಷರಗಳನ್ನು ದೊಡ್ಡದು ಮಾಡುವುದು ಮತ್ತು ಪರದೆಯ ಸಮಯ ಹೆಚ್ಚಿಸುವುದು ಹೇಗೆ ಎಂದು ಕಲಿಯಿರಿ.',
    'सेटिंग्स में अक्षरों को बड़ा करना और स्क्रीन लॉक का समय बढ़ाना सीखें।',
    [
      'Open the "Settings" (gear) app.',
      'Tap "Display" to increase "Font size" or "Display size" so words are easier to read.',
      'In Display, set "Screen timeout" to 1 or 2 minutes so the screen does not turn off too quickly while you read.',
    ],
    [
      '"Settings" ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      '"Display" ಒತ್ತಿ "Font size" ಅನ್ನು ದೊಡ್ಡದು ಮಾಡಿ.',
      'ಓದುವಾಗ ಪರದೆ ಬೇಗ ಆಫ್ ಆಗದಿರಲು "Screen timeout" ಅನ್ನು 1-2 ನಿಮಿಷಕ್ಕೆ ಇಡಿ.',
    ],
    [
      '"Settings" ऐप खोलें।',
      '"Display" में जाकर "Font size" बड़ा करें ताकि पढ़ने में आसानी हो।',
      'पढ़ते समय स्क्रीन जल्दी बंद न हो इसके लिए "Screen timeout" 1-2 मिनट रखें।',
    ]
  ),
];

export const UPI_LESSONS: Lesson[] = [
  makeLesson(
    'upi-1',
    'upi',
    1,
    'What is Digital Payment?',
    'ಡಿಜಿಟಲ್ ಪಾವತಿ ಎಂದರೇನು?',
    'डिजिटल भुगतान क्या है?',
    'Digital payment means sending or receiving money directly between bank accounts using your phone—without needing paper cash.',
    'ಡಿಜಿಟಲ್ ಪಾವತಿ ಎಂದರೆ ನಗದು ಹಣವಿಲ್ಲದೆ ನಿಮ್ಮ ಫೋನ್ ಮೂಲಕವೇ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ನೇರವಾಗಿ ಹಣ ಕಳುಹಿಸುವುದು ಅಥವಾ ಪಡೆಯುವುದು.',
    'डिजिटल भुगतान का मतलब है नकद पैसे दिए बिना, अपने फोन से सीधे एक बैंक खाते से दूसरे बैंक खाते में पैसे भेजना या पाना।',
    [
      'Your money stays safely inside your bank account.',
      'When you pay digitally at a shop, the exact amount moves from your bank to the shop’s bank in seconds.',
      'You do not have to worry about carrying exact change.',
    ],
    [
      'ನಿಮ್ಮ ಹಣ ಸುರಕ್ಷಿತವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲೇ ಇರುತ್ತದೆ.',
      'ಅಂಗಡಿಯಲ್ಲಿ ಪಾವತಿಸಿದಾಗ ನಿಖರವಾದ ಹಣ ನಿಮ್ಮ ಬ್ಯಾಂಕಿನಿಂದ ಅವರ ಬ್ಯಾಂಕಿಗೆ ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಹೋಗುತ್ತದೆ.',
      'ಚಿಲ್ಲರೆ ಹಣದ ಚಿಂತೆ ಇರುವುದಿಲ್ಲ.',
    ],
    [
      'आपका पैसा सुरक्षित रूप से आपके बैंक खाते में ही रहता है।',
      'दुकान पर भुगतान करने पर सही राशि कुछ ही सेकंड में सीधे बैंक से बैंक में पहुँच जाती है।',
      'छुट्टे पैसों की परेशानी नहीं होती।',
    ],
    { imageUrl: '/src/assets/images/module_upi_safety_1797416417767.jpg', isPopular: true }
  ),
  makeLesson(
    'upi-2',
    'upi',
    2,
    'What is UPI?',
    'UPI ಎಂದರೇನು?',
    'UPI क्या है?',
    'UPI (Unified Payments Interface) is India’s trusted banking system that connects your bank account to apps like BHIM, Google Pay, PhonePe, and Paytm.',
    'UPI ಎಂಬುದು ಭಾರತದ ವಿಶ್ವಾಸಾರ್ಹ ಬ್ಯಾಂಕಿಂಗ್ ವ್ಯವಸ್ಥೆ. ಇದು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು BHIM, ಗೂಗಲ್ ಪೇ, ಫೋನ್‌ಪೇ, ಪೇಟಿಎಂ ಆ್ಯಪ್‌ಗಳಿಗೆ ಜೋಡಿಸುತ್ತದೆ.',
    'UPI भारत की सुरक्षित बैंकिंग प्रणाली है जो आपके बैंक खाते को BHIM, Google Pay, PhonePe और Paytm जैसे ऐप्स से जोड़ती है।',
    [
      'UPI works 24 hours a day, including Sundays and bank holidays.',
      'You can pay a vegetable seller ₹20 or pay your electricity bill easily.',
      'Always remember: UPI is regulated by NPCI and your bank.',
    ],
    [
      'UPI ದಿನದ 24 ಗಂಟೆಯೂ ಮತ್ತು ರಜಾದಿನಗಳಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      '₹20 ತರಕಾರಿ ಹಣದಿಂದ ಹಿಡಿದು ವಿದ್ಯುತ್ ಬಿಲ್‌ವರೆಗೆ ಸುಲಭವಾಗಿ ಕಟ್ಟಬಹುದು.',
      'UPI ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮತ್ತು NPCI ನಿಂದ ನಿಯಂತ್ರಿಸಲ್ಪಡುತ್ತದೆ.',
    ],
    [
      'UPI 24 घंटे और छुट्टियों के दिन भी काम करता है।',
      'आप ₹20 की सब्ज़ी से लेकर बिजली बिल तक आसानी से भर सकते हैं।',
      'UPI को NPCI और आपका बैंक सुरक्षित रखते हैं।',
    ]
  ),
  makeLesson(
    'upi-3',
    'upi',
    3,
    'What is a UPI ID?',
    'UPI ID ಎಂದರೇನು?',
    'UPI ID क्या होती है?',
    'A UPI ID is like a digital address for your bank account (for example: name@okbank) so people can pay you without knowing your bank account number.',
    'UPI ID ಎಂದರೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಡಿಜಿಟಲ್ ವಿಳಾಸದಂತೆ (ಉದಾ: name@okbank). ಖಾತೆ ಸಂಖ್ಯೆ ಹೇಳದೆಯೇ ಹಣ ಪಡೆಯಬಹುದು.',
    'UPI ID आपके बैंक खाते का एक डिजिटल पता है (जैसे: name@okbank), जिससे बिना खाता नंबर बताए पैसे मिल सकते हैं।',
    [
      'It looks like an email address with an "@" symbol in the middle.',
      'Sharing your UPI ID lets people SEND you money—it never lets anyone take money out without your PIN.',
    ],
    [
      'ಇದು ಮಧ್ಯದಲ್ಲಿ "@" ಚಿಹ್ನೆಯಿರುವ ಇಮೇಲ್ ವಿಳಾಸದಂತೆ ಕಾಣುತ್ತದೆ.',
      'ನಿಮ್ಮ UPI ID ಯಿಂದ ಬೇರೆಯವರು ನಿಮಗೆ ಹಣ ಕಳುಹಿಸಬಹುದು; ನಿಮ್ಮ ಪಿನ್ ಇಲ್ಲದೆ ಯಾರೂ ಹಣ ತೆಗೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    ],
    [
      'यह ईमेल पते जैसा दिखता है जिसमें बीच में "@" होता है।',
      'अपनी UPI ID बताने से लोग आपको पैसे भेज सकते हैं; आपके पिन के बिना कोई पैसे नहीं निकाल सकता।',
    ]
  ),
  makeLesson(
    'upi-4',
    'upi',
    4,
    'What is a QR Code?',
    'QR ಕೋಡ್ ಎಂದರೇನು?',
    'QR कोड क्या है?',
    'A QR code is a black-and-white square pattern kept at shops that holds the shopkeeper’s payment details safely.',
    'QR ಕೋಡ್ ಎಂದರೆ ಅಂಗಡಿಗಳಲ್ಲಿ ಇಟ್ಟಿರುವ ಕಪ್ಪು-ಬಿಳುಪು ಚೌಕಾಕಾರದ ಚಿತ್ರ. ಇದರಲ್ಲಿ ಅಂಗಡಿಯವರ ಪಾವತಿ ವಿವರ ಇರುತ್ತದೆ.',
    'QR कोड दुकानों पर रखा चौकोर काला-सफेद डिज़ाइन होता है जिसमें दुकानदार का भुगतान पता सुरक्षित होता है।',
    [
      'Scanning a QR code avoids typing long phone numbers or making spelling mistakes.',
      'IMPORTANT: A QR code is scanned to PAY someone. You NEVER need to scan a QR code or enter your PIN to RECEIVE money!',
    ],
    [
      'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ಉದ್ದನೆಯ ಸಂಖ್ಯೆ ಟೈಪ್ ಮಾಡುವ ತಪ್ಪು ತಪ್ಪುತ್ತದೆ.',
      'ಮುಖ್ಯ ನಿಯಮ: ಹಣ ಪಾವತಿಸಲು ಮಾತ್ರ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕು. ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಪಿನ್ ಹಾಕಬೇಡಿ!',
    ],
    [
      'QR कोड स्कैन करने से लंबा नंबर लिखने में गलती नहीं होती।',
      'ज़रूरी नियम: पैसे देने के लिए ही QR कोड स्कैन होता है। पैसे पाने के लिए कभी भी QR कोड स्कैन न करें और न पिन डालें!',
    ],
    { practiceId: 'practice-qr' }
  ),
  makeLesson(
    'upi-5',
    'upi',
    5,
    'Bank Accounts & Linked Mobile Numbers',
    'ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಲಿಂಕ್ ಆದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    'बैंक खाता और लिंक मोबाइल नंबर',
    'UPI only works with the phone number that is registered inside your bank branch.',
    'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜೋಡಣೆಯಾಗಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಲ್ಲೇ UPI ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
    'UPI केवल उसी मोबाइल नंबर से काम करता है जो आपके बैंक खाते में दर्ज है।',
    [
      'Visit your bank branch once if your current mobile number is not yet linked to your account.',
      'Keep your registered SIM card inside the same smartphone where you use UPI apps.',
    ],
    [
      'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬ್ಯಾಂಕಿಗೆ ಲಿಂಕ್ ಆಗಿಲ್ಲದಿದ್ದರೆ ಒಮ್ಮೆ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      'ಬ್ಯಾಂಕಿಗೆ ನೀಡಿದ ಸಿಮ್ ಕಾರ್ಡ್ ಅದೇ ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ನಲ್ಲಿರಬೇಕು.',
    ],
    [
      'यदि आपका नंबर बैंक से लिंक नहीं है, तो एक बार बैंक शाखा जाकर जुड़वाएं।',
      'बैंक में दर्ज सिम कार्ड उसी फोन में होना चाहिए।',
    ]
  ),
  makeLesson(
    'upi-6',
    'upi',
    6,
    'How UPI Apps Work (BHIM, Google Pay, PhonePe, Paytm)',
    'UPI ಆ್ಯಪ್‌ಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ (BHIM, Google Pay, PhonePe, Paytm)',
    'UPI ऐप्स कैसे काम करते हैं (BHIM, Google Pay, PhonePe, Paytm)',
    'All official UPI apps connect to the same bank network—only their colors and button names look slightly different.',
    'ಎಲ್ಲಾ ಅಧಿಕೃತ UPI ಆ್ಯಪ್‌ಗಳು ಒಂದೇ ಬ್ಯಾಂಕ್ ಜಾಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ—ಬಣ್ಣ ಮತ್ತು ಬಟನ್ ಹೆಸರು ಮಾತ್ರ ಸ್ವಲ್ಪ ಬೇರೆ ಇರುತ್ತದೆ.',
    'सभी आधिकारिक UPI ऐप्स एक ही बैंक प्रणाली से जुड़े होते हैं—बस रंग और बटन थोड़े अलग दिखते हैं।',
    [
      'BHIM: Official government-backed UPI app by NPCI with simple green/orange buttons like "Scan" and "Send".',
      'Google Pay (GPay): Uses "Scan any QR code" and "Pay contacts" buttons on a clean white screen.',
      'PhonePe: Purple-and-white screen with "Scan any QR", "To Mobile Number", and "Check Balance".',
      'Paytm: Blue-and-white screen with "Scan & Pay" and "To Mobile or Contact".',
    ],
    [
      'BHIM: NPCI ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ಸರಳ ಆ್ಯಪ್. ಇದರಲ್ಲಿ "Scan" ಮತ್ತು "Send" ಬಟನ್ ಸ್ಪಷ್ಟವಾಗಿರುತ್ತವೆ.',
      'Google Pay (GPay): "Scan any QR code" ಮತ್ತು "Pay contacts" ಬಟನ್‌ಗಳು ಕಾಣುತ್ತವೆ.',
      'PhonePe: ನೇರಳೆ ಬಣ್ಣದ ಪರದೆಯಲ್ಲಿ "Scan any QR" ಮತ್ತು "Check Balance" ಇರುತ್ತದೆ.',
      'Paytm: ನೀಲಿ-ಬಿಳಿ ಪರದೆಯಲ್ಲಿ "Scan & Pay" ಆಯ್ಕೆ ಇರುತ್ತದೆ.',
    ],
    [
      'BHIM: NPCI का आधिकारिक ऐप जिसमें सरल "Scan" और "Send" बटन होते हैं।',
      'Google Pay: इसमें "Scan any QR code" और "Pay contacts" विकल्प सामने दिखते हैं।',
      'PhonePe: बैंगनी स्क्रीन पर "Scan any QR" और "Check Balance" दिखता है।',
      'Paytm: नीली-सफेद स्क्रीन पर "Scan & Pay" का बटन मिलता है।',
    ]
  ),
  makeLesson(
    'upi-7',
    'upi',
    7,
    'How to Send Money Safely (DEMO Practice)',
    'ಸುರಕ್ಷಿತವಾಗಿ ಹಣ ಕಳುಹಿಸುವುದು (ಡೆಮೋ ಅಭ್ಯಾಸ)',
    'सुरक्षित तरीके से पैसे भेजना (डेमो अभ्यास)',
    'Learn the 4 careful checks before pressing Pay: Check Name, Check Amount, Enter PIN privately, and Wait for Green Tick.',
    'ಹಣ ಕಳುಹಿಸುವ ಮುನ್ನ 4 ಎಚ್ಚರಿಕೆಯ ಪರಿಶೀಲನೆಗಳು: ಹೆಸರು ನೋಡಿ, ಮೊತ್ತ ನೋಡಿ, ಪಿನ್ ರಹಸ್ಯವಾಗಿ ಹಾಕಿ, ಹಸಿರು ಸರಿ ಗುರುತು ಕಾಯಿರಿ.',
    'पैसे भेजने से पहले 4 ज़रूरी जाँच: नाम देखें, रकम जाँचें, पिन छिपाकर डालें और हरे टिक का इंतज़ार करें।',
    [
      'Open your UPI app and choose "Pay to Mobile Number" or "Scan QR".',
      'Verify the receiver’s FULL NAME shown on screen before typing the amount.',
      'Type the exact Rupees carefully (watch out for extra zeros like ₹500 vs ₹5000).',
      'Enter your 4 or 6-digit UPI PIN privately without showing anyone, then wait for confirmation.',
    ],
    [
      'ನಿಮ್ಮ UPI ಆ್ಯಪ್ ತೆರೆದು "Pay to Mobile" ಅಥವಾ "Scan QR" ಒತ್ತಿರಿ.',
      'ಹಣ ಪಡೆಯುವವರ ಪೂರ್ಣ ಹೆಸರು ಸರಿಯಿದೆಯೇ ಪರೀಕ್ಷಿಸಿ.',
      'ರೂಪಾಯಿ ಮೊತ್ತವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಟೈಪ್ ಮಾಡಿ (ಹೆಚ್ಚುವರಿ ಸೊನ್ನೆ ಬೀಳದಂತೆ ನೋಡಿ).',
      'ಯಾರಿಗೂ ಕಾಣದಂತೆ ನಿಮ್ಮ UPI ಪಿನ್ ಹಾಕಿ ಖಚಿತವಾಗುವವರೆಗೆ ಕಾಯಿರಿ.',
    ],
    [
      'अपना UPI ऐप खोलें और "Pay to Mobile" या "Scan QR" चुनें।',
      'रकम डालने से पहले पाने वाले का पूरा नाम स्क्रीन पर जाँचें।',
      'रुपये ध्यान से लिखें (गलती से ज़्यादा शून्य न लग जाएं)।',
      'किसी को दिखाए बिना अपना UPI पिन डालें और सफलता संदेश आने तक रुकें।',
    ],
    { isPopular: true, practiceId: 'practice-upi' }
  ),
  makeLesson(
    'upi-8',
    'upi',
    8,
    'How to Receive Money',
    'ಹಣ ಪಡೆಯುವುದು ಹೇಗೆ?',
    'पैसे कैसे प्राप्त करें?',
    'To receive money, you NEVER need to enter your UPI PIN or approve a payment request.',
    'ಹಣ ಪಡೆಯಲು ನೀವು ಎಂದಿಗೂ UPI ಪಿನ್ ಹಾಕಬೇಕಾಗಿಲ್ಲ ಅಥವಾ ಯಾವುದೇ ವಿನಂತಿ ಒಪ್ಪಿಕೊಳ್ಳಬೇಕಾಗಿಲ್ಲ.',
    'पैसे पाने के लिए आपको कभी भी अपना UPI पिन नहीं डालना होता है।',
    [
      'Simply give your registered mobile number or UPI ID, or show your own QR code from your profile.',
      'The sender types your amount and enters THEIR PIN on their phone.',
      'Money enters your bank account automatically and you receive a bank SMS.',
      'WARNING: If someone asks you to enter your UPI PIN "to receive a prize or refund", it is a scam!',
    ],
    [
      'ಹಣ ಕಳುಹಿಸುವವರಿಗೆ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ UPI ID ನೀಡಿ.',
      'ಅವರು ತಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಪಿನ್ ಹಾಕಿ ಕಳುಹಿಸುತ್ತಾರೆ.',
      'ಹಣ ತಾನಾಗಿಯೇ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಬರುತ್ತದೆ ಮತ್ತು SMS ಬರುತ್ತದೆ.',
      'ಎಚ್ಚರಿಕೆ: "ಹಣ ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ" ಎಂದು ಯಾರಾದರೂ ಹೇಳಿದರೆ ಅದು ಖಂಡಿತ ವಂಚನೆ!',
    ],
    [
      'भेजने वाले को केवल अपना मोबाइल नंबर या UPI ID दें।',
      'वे अपने फोन में अपना पिन डालकर पैसे भेजेंगे।',
      'पैसे अपने आप आपके बैंक खाते में आ जाएंगे और बैंक से SMS मिलेगा।',
      'चेतावनी: यदि कोई कहे कि "पैसे पाने के लिए पिन डालें", तो वह धोखाधड़ी है!',
    ]
  ),
  makeLesson(
    'upi-9',
    'upi',
    9,
    'Scanning QR Codes',
    'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದು',
    'QR कोड स्कैन करना',
    'Hold your phone steadily over a shop’s QR standee and always read the shop name aloud or carefully before paying.',
    'ಅಂಗಡಿಯ QR ಕೋಡ್ ಮೇಲೆ ಫೋನ್ ಹಿಡಿದು, ಪಾವತಿಸುವ ಮೊದಲು ಅಂಗಡಿಯವರ ಹೆಸರು ಸರಿಯಿದೆಯೇ ನೋಡಿ.',
    'दुकान के QR कोड के ऊपर फोन रखें और भुगतान से पहले दुकान का नाम ध्यान से पढ़ें।',
    [
      'Tap "Scan any QR" in your UPI app.',
      'Point the camera square cleanly over the black-and-white QR pattern.',
      'Check the shop name that appears on screen and ask the shopkeeper to confirm if unsure.',
    ],
    [
      'ಆ್ಯಪ್‌ನಲ್ಲಿ "Scan any QR" ಒತ್ತಿರಿ.',
      'QR ಕೋಡ್ ಚೌಕದ ಒಳಗೆ ಬರುವಂತೆ ಕ್ಯಾಮೆರಾ ಹಿಡಿಯಿರಿ.',
      'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಅಂಗಡಿ ಹೆಸರು ಸರಿಯಿದೆಯೇ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    ],
    [
      'ऐप में "Scan any QR" दबाएं।',
      'कैमरे के चौकोर फ्रेम को QR कोड के ऊपर लाएं।',
      'स्क्रीन पर दिखने वाला दुकान का नाम जाँचें और जरूरत हो तो दुकानदार से पूछें।',
    ],
    { practiceId: 'practice-qr' }
  ),
  makeLesson(
    'upi-10',
    'upi',
    10,
    'Checking Payment Status',
    'ಪಾವತಿ ಸ್ಥಿತಿ (Status) ಪರಿಶೀಲಿಸುವುದು',
    'भुगतान की स्थिति जाँचना',
    'Know what Green (Success), Yellow/Orange (Pending), and Red (Failed) screens mean.',
    'ಹಸಿರು (ಯಶಸ್ವಿ), ಹಳದಿ (ಬಾಕಿ/Pending), ಮತ್ತು ಕೆಂಪು (ವಿಫಲ) ಪರದೆಗಳ ಅರ್ಥವನ್ನು ತಿಳಿಯಿರಿ.',
    'हरा (सफल), पीला (लंबित/Pending) और लाल (विफल) स्क्रीन का मतलब समझें।',
    [
      'Green Checkmark ("Payment Successful"): Money left your account and reached the receiver.',
      'Yellow Clock ("Pending / Processing"): Do NOT pay again immediately! Wait 15–30 minutes or check your bank SMS.',
      'Red Cross ("Payment Failed"): No money was sent—or if deducted, the bank returns it automatically.',
    ],
    [
      'ಹಸಿರು ಸರಿ ಗುರುತು: ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ.',
      'ಹಳದಿ/ಕಿತ್ತಳೆ ಬಣ್ಣ (Pending): ತಕ್ಷಣ ಮತ್ತೆ ಪಾವತಿ ಮಾಡಬೇಡಿ! ಸ್ವಲ್ಪ ಸಮಯ ಕಾಯಿರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ SMS ನೋಡಿ.',
      'ಕೆಂಪು ಗುರುತು (Failed): ಪಾವತಿ ವಿಫಲವಾಗಿದೆ; ಹಣ ಕಡಿತಗೊಂಡಿದ್ದರೆ ಬ್ಯಾಂಕ್ ತಾನಾಗಿಯೇ ವಾಪಸ್ ನೀಡುತ್ತದೆ.',
    ],
    [
      'हरा निशान (Successful): भुगतान सफल रहा।',
      'पीला निशान (Pending): तुरंत दोबारा पैसे न भेजें! थोड़ा इंतज़ार करें या बैंक SMS देखें।',
      'लाल निशान (Failed): भुगतान असफल रहा; यदि पैसे कटे हैं तो बैंक अपने आप वापस कर देता है।',
    ]
  ),
  makeLesson(
    'upi-11',
    'upi',
    11,
    'Checking Transaction History',
    'ಹಿಂದಿನ ಪಾವತಿಗಳ ವಿವರ ನೋಡುವುದು',
    'लेन-देन का इतिहास देखना',
    'See every payment you made or received, with dates and times, inside Transaction History.',
    'ನೀವು ಮಾಡಿದ ಮತ್ತು ಪಡೆದ ಎಲ್ಲಾ ಪಾವತಿಗಳ ಪಟ್ಟಿಯನ್ನು ದಿನಾಂಕ ಸಹಿತ ನೋಡಿ.',
    'आपने कब और किसे पैसे भेजे या पाए, यह पूरी सूची देखें।',
    [
      'Scroll down on your UPI app home screen and tap "Transaction History" or "History".',
      'Tap any item to see the date, time, receiver name, and UTR/Transaction ID.',
    ],
    [
      'UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ "Transaction History" ಒತ್ತಿರಿ.',
      'ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ವಿವರ ನೋಡಲು ಯಾವುದೇ ಪಾವತಿಯನ್ನು ಒತ್ತಿರಿ.',
    ],
    [
      'UPI ऐप में नीचे जाकर "Transaction History" या "History" दबाएं।',
      'तारीख, समय और विवरण देखने के लिए किसी भी लेन-देन पर टैप करें।',
    ]
  ),
  makeLesson(
    'upi-12',
    'upi',
    12,
    'Understanding Failed Transactions',
    'ವಿಫಲವಾದ ಪಾವತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    'विफल (Failed) भुगतान को समझना',
    'Learn what to do calmly if money is deducted during a failed transaction.',
    'ಪಾವತಿ ವಿಫಲವಾಗಿ ಹಣ ಕಡಿತಗೊಂಡರೆ ಗಾಬರಿಯಾಗದೆ ಏನು ಮಾಡಬೇಕು ಎಂದು ತಿಳಿಯಿರಿ.',
    'अगर भुगतान फेल हो जाए और खाते से पैसे कट जाएं तो बिना घबराए क्या करें।',
    [
      'First, check your bank SMS and Transaction History after 15 minutes.',
      'Banks automatically refund failed UPI payments within 1 to 3 working days.',
      'If not refunded, use the "Help / Raise Dispute" button INSIDE your official UPI app—never search Google for random customer-care numbers!',
    ],
    [
      'ಮೊದಲು 15 ನಿಮಿಷ ಕಾದು ಬ್ಯಾಂಕ್ SMS ಮತ್ತು History ಪರಿಶೀಲಿಸಿ.',
      'ವಿಫಲವಾದ ಹಣ 1 ರಿಂದ 3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಬ್ಯಾಂಕಿಗೆ ವಾಪಸ್ ಬರುತ್ತದೆ.',
      'ಹಣ ಬಾರದಿದ್ದರೆ ಆ್ಯಪ್‌ನ ಒಳಗಿರುವ "Help" ಬಟನ್ ಬಳಸಿ—ಗೂಗಲ್‌ನಲ್ಲಿ ಹುಡುಕಿದ ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ!',
    ],
    [
      'पहले 15 मिनट रुककर बैंक SMS और History जाँचें।',
      'फेल हुए पैसे 1 से 3 कार्य दिवसों में अपने आप बैंक में वापस आ जाते हैं।',
      'यदि वापस न आएं, तो केवल अपने UPI ऐप के अंदर मौजूद "Help" बटन का उपयोग करें—गूगल से अनजान नंबर खोजकर कॉल न करें!',
    ]
  ),
  makeLesson(
    'upi-13',
    'upi',
    13,
    'Understanding Payment Requests (Collect Requests)',
    'ಪಾವತಿ ವಿನಂತಿಗಳನ್ನು (Collect Request) ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',
    'पेमेंट रिक्वेस्ट (Collect Request) को समझना',
    'If someone sends you a "Pay" request notification, tapping Approve and entering your PIN SENDS money out of your account.',
    'ಯಾರಾದರೂ "Pay" ವಿನಂತಿ ಕಳುಹಿಸಿದಾಗ ನೀವು Approve ಮಾಡಿ ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
    'अगर कोई आपको भुगतान का अनुरोध (Request) भेजता है, तो पिन डालने से आपके खाते से पैसे कटते हैं।',
    [
      'Always read carefully whether a notification says "Received" or "Requested you to pay".',
      'If you did not ask to buy anything, tap "Decline" immediately on unknown payment requests.',
    ],
    [
      'ನೋಟಿಫಿಕೇಶನ್‌ನಲ್ಲಿ ಹಣ "ಬಂದಿದೆ" ಎಂದಿದೆಯೋ ಅಥವಾ "ಕೇಳಿದ್ದಾರೆ" ಎಂದಿದೆಯೋ ಗಮನಿಸಿ.',
      'ನೀವು ಖರೀದಿಸದಿದ್ದರೆ ಅಪರಿಚಿತ ವಿನಂತಿಯನ್ನು ತಕ್ಷಣ "Decline" ಮಾಡಿ.',
    ],
    [
      'ध्यान से पढ़ें कि संदेश में पैसे "आए हैं" लिखा है या "मांगे गए हैं"।',
      'अगर आपने कोई सामान नहीं खरीदा है, तो अनजान रिक्वेस्ट को तुरंत "Decline" करें।',
    ]
  ),
  makeLesson(
    'upi-14',
    'upi',
    14,
    'Understanding UPI PINs',
    'UPI ಪಿನ್ ಸುರಕ್ಷತೆ ತಿಳಿಯುವುದು',
    'UPI पिन को समझना',
    'Your UPI PIN is the secret key to your bank account—never share it with anyone, including bank staff or family helpers online.',
    'UPI ಪಿನ್ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ರಹಸ್ಯ ಕೀಲಿಕೈ—ಯಾರೊಂದಿಗೂ ಇದನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    'UPI पिन आपके बैंक खाते की गुप्त चाबी है—इसे किसी के साथ भी साझा न करें।',
    [
      'A UPI PIN is 4 or 6 digits chosen by you.',
      'Never use your birth year or "1234" as a real PIN.',
      'Never share your UPI PIN on phone calls, WhatsApp, or on any learning website (including Digital Saathi!).',
    ],
    [
      'UPI ಪಿನ್ ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ 4 ಅಥವಾ 6 ಅಂಕಿಗಳ ರಹಸ್ಯ ಸಂಖ್ಯೆ.',
      'ಹುಟ್ಟಿದ ವರ್ಷ ಅಥವಾ "1234" ನಂತಹ ಸುಲಭ ಪಿನ್ ಇಡಬೇಡಿ.',
      'ಫೋನ್ ಕರೆಯಲ್ಲಿ ಅಥವಾ ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಜವಾದ ಪಿನ್ ಅನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
    ],
    [
      'UPI पिन आपके द्वारा चुना गया 4 या 6 अंकों का गुप्त कोड है।',
      'जन्म वर्ष या "1234" जैसा आसान पिन न रखें।',
      'फोन कॉल, व्हाट्सएप या किसी भी वेबसाइट (यहाँ तक कि डिजिटल साथी पर भी) अपना असली पिन कभी न डालें।',
    ]
  ),
  makeLesson(
    'upi-15',
    'upi',
    15,
    'Understanding Bank SMS Alerts',
    'ಬ್ಯಾಂಕ್ SMS ಸಂದೇಶಗಳನ್ನು ಓದುವುದು',
    'बैंक SMS अलर्ट पढ़ना',
    'Learn the difference between "Debited" (money went out) and "Credited" (money came in) in your bank SMS.',
    'ಬ್ಯಾಂಕ್ SMS ನಲ್ಲಿ "Debited" (ಹಣ ಹೋಯಿತು) ಮತ್ತು "Credited" (ಹಣ ಬಂತು) ಪದಗಳ ಅರ್ಥವನ್ನು ತಿಳಿಯಿರಿ.',
    'बैंक SMS में "Debited" (पैसे कटे) और "Credited" (पैसे आए) का मतलब समझें।',
    [
      '"Debited" means money has been SENT out of your account.',
      '"Credited" means money has ARRIVED into your account.',
      '"Available Balance" shows how much money remains in your account.',
    ],
    [
      '"Debited" ಎಂದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ (ಹೋಗಿದೆ).',
      '"Credited" ಎಂದರೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಜಮಾ ಆಗಿದೆ (ಬಂದಿದೆ).',
      '"Available Balance" ಎಂದರೆ ಖಾತೆಯಲ್ಲಿ ಉಳಿದಿರುವ ಹಣ.',
    ],
    [
      '"Debited" का मतलब है आपके खाते से पैसे निकले हैं।',
      '"Credited" का मतलब है आपके खाते में पैसे आए हैं।',
      '"Available Balance" बताता है कि खाते में कुल कितने पैसे बचे हैं।',
    ]
  ),
  makeLesson(
    'upi-16',
    'upi',
    16,
    'How to Report Suspicious Transactions',
    'ಅನುಮಾನಾಸ್ಪದ ಪಾವತಿಗಳನ್ನು ವರದಿ ಮಾಡುವುದು',
    'संदिग्ध लेन-देन की रिपोर्ट कैसे करें',
    'Act quickly if money leaves your account without your permission: call 1930 and alert your bank immediately.',
    'ನಿಮ್ಮ ಅನುಮತಿಯಿಲ್ಲದೆ ಹಣ ಕಡಿತವಾದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸಿ.',
    'बिना आपकी अनुमति के पैसे कट जाएं तो तुरंत 1930 पर कॉल करें और अपने बैंक को सूचित करें।',
    [
      'Call the National Cybercrime Helpline 1930 immediately (available 24x7 in India).',
      'Submit a report on the official portal cybercrime.gov.in.',
      'Call your bank’s official toll-free number (printed on your passbook or ATM card) to temporarily freeze your account/UPI.',
    ],
    [
      'ತಕ್ಷಣ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
      'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
      'ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಕಾರ್ಡ್ ಮೇಲಿರುವ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಾತೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಿ.',
    ],
    [
      'तुरंत राष्ट्रीय साइबर हेल्पलाइन 1930 पर कॉल करें।',
      'आधिकारिक वेबसाइट cybercrime.gov.in पर शिकायत दर्ज करें।',
      'अपनी पासबुक या कार्ड पर लिखे बैंक के आधिकारिक नंबर पर कॉल करके खाता अस्थायी रूप से ब्लॉक कराएं।',
    ],
    { officialUrl: 'https://cybercrime.gov.in' }
  ),
];
