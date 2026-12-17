import type { BackgroundThemeId, LocalizedText } from '../types.ts';

export type BackgroundCategory = 'tint' | 'scenic';

export interface BackgroundTheme {
  id: BackgroundThemeId;
  category: BackgroundCategory;
  name: LocalizedText;
  description: LocalizedText;
  canvasBg: string;
  heroBg: string;
  surfaceBg: string;
  subtleBg: string;
  borderColor: string;
  swatchColor: string;
  isDark: boolean;
  imageUrl?: string;
  scrimGradient?: string;
}

export const DEFAULT_BACKGROUND_THEME: BackgroundThemeId = 'porcelain';

export const BACKGROUND_THEMES: BackgroundTheme[] = [
  {
    id: 'porcelain',
    category: 'tint',
    name: { en: 'Crisp Porcelain', hi: 'स्वच्छ श्वेत' },
    description: {
      en: 'Clean daylight canvas with crisp cards',
      hi: 'साफ़ दिन के उजाले जैसा बैकग्राउंड',
    },
    canvasBg: '#F8FAFC',
    heroBg: '#FFFFFF',
    surfaceBg: '#FFFFFF',
    subtleBg: '#F1F5F9',
    borderColor: '#E2E8F0',
    swatchColor: '#F8FAFC',
    isDark: false,
  },
  {
    id: 'warm-paper',
    category: 'tint',
    name: { en: 'Warm Paper', hi: 'गुनगुना कागज़' },
    description: {
      en: 'Soft cream tint that reduces bright glare',
      hi: 'आँखों के आराम के लिए हल्का क्रीम रंग',
    },
    canvasBg: '#FAF3E6',
    heroBg: 'rgba(255, 252, 245, 0.88)',
    surfaceBg: '#FFFDF8',
    subtleBg: '#F3EBD8',
    borderColor: '#E5D8C0',
    swatchColor: '#F6E9D2',
    isDark: false,
  },
  {
    id: 'soft-sage',
    category: 'tint',
    name: { en: 'Soft Sage', hi: 'हल्का हरा' },
    description: {
      en: 'Calming pale green wash for gentle focus',
      hi: 'शांत हल्का हरा बैकग्राउंड',
    },
    canvasBg: '#ECF4EE',
    heroBg: 'rgba(248, 252, 249, 0.88)',
    surfaceBg: '#FAFCFA',
    subtleBg: '#E1EDE4',
    borderColor: '#C9DDD0',
    swatchColor: '#D5E8DA',
    isDark: false,
  },
  {
    id: 'morning-sky',
    category: 'tint',
    name: { en: 'Morning Sky', hi: 'सुबह का आकाश' },
    description: {
      en: 'Cool pastel sky backdrop for easy reading',
      hi: 'शांत हल्का नीला आसमानी रंग',
    },
    canvasBg: '#ECF3FC',
    heroBg: 'rgba(249, 252, 255, 0.88)',
    surfaceBg: '#FAFCFF',
    subtleBg: '#DFEBFA',
    borderColor: '#C6DBF4',
    swatchColor: '#D5E7FB',
    isDark: false,
  },
  {
    id: 'evening-slate',
    category: 'tint',
    name: { en: 'Evening Slate', hi: 'शाम की स्लेट' },
    description: {
      en: 'Low-glare dark theme for comfortable night reading',
      hi: 'रात में पढ़ने के लिए आरामदायक डार्क मोड',
    },
    canvasBg: '#0F172A',
    heroBg: 'rgba(30, 41, 59, 0.94)',
    surfaceBg: '#1E293B',
    subtleBg: '#273549',
    borderColor: '#334155',
    swatchColor: '#0F172A',
    isDark: true,
  },
  {
    id: 'morning-garden',
    category: 'scenic',
    name: { en: 'Morning Garden', hi: 'सुबह का बगीचा' },
    description: {
      en: 'Watercolor courtyard with jasmine in morning sun',
      hi: 'बगीचे और चमेली के फूलों की शांत पृष्ठभूमि',
    },
    canvasBg: '#F4F2EA',
    heroBg: 'rgba(255, 255, 255, 0.82)',
    surfaceBg: 'rgba(255, 255, 255, 0.94)',
    subtleBg: 'rgba(246, 248, 244, 0.92)',
    borderColor: '#D7DFD2',
    swatchColor: '#D9E5D2',
    isDark: false,
    imageUrl: '/src/assets/images/bg_morning_garden_1797434193497.jpg',
    scrimGradient:
      'linear-gradient(180deg, rgba(252, 251, 247, 0.68) 0%, rgba(252, 251, 247, 0.48) 45%, rgba(247, 245, 238, 0.72) 100%)',
  },
  {
    id: 'peaceful-hills',
    category: 'scenic',
    name: { en: 'Peaceful Hills', hi: 'शांत पहाड़ियाँ' },
    description: {
      en: 'Misty dawn mountains in soft pastel light',
      hi: 'सुबह की धुंध भरी शांत पहाड़ियाँ',
    },
    canvasBg: '#ECF2F8',
    heroBg: 'rgba(255, 255, 255, 0.82)',
    surfaceBg: 'rgba(255, 255, 255, 0.94)',
    subtleBg: 'rgba(241, 245, 249, 0.92)',
    borderColor: '#CBD5E1',
    swatchColor: '#C8D9EA',
    isDark: false,
    imageUrl: '/src/assets/images/bg_peaceful_hills_1797434194304.jpg',
    scrimGradient:
      'linear-gradient(180deg, rgba(246, 249, 253, 0.68) 0%, rgba(246, 249, 253, 0.46) 45%, rgba(241, 246, 251, 0.74) 100%)',
  },
  {
    id: 'golden-lotus',
    category: 'scenic',
    name: { en: 'Golden Lotus', hi: 'सुनहरा कमल' },
    description: {
      en: 'Calm lotus pond bathed in warm morning glow',
      hi: 'सुनहरी सुबह की रोशनी में शांत कमल ताल',
    },
    canvasBg: '#F6F2EA',
    heroBg: 'rgba(255, 255, 255, 0.84)',
    surfaceBg: 'rgba(255, 255, 255, 0.94)',
    subtleBg: 'rgba(250, 247, 240, 0.92)',
    borderColor: '#E1D8C8',
    swatchColor: '#EBD9C8',
    isDark: false,
    imageUrl: '/src/assets/images/bg_golden_lotus_1797434194146.jpg',
    scrimGradient:
      'linear-gradient(180deg, rgba(252, 249, 243, 0.72) 0%, rgba(252, 249, 243, 0.52) 45%, rgba(248, 244, 236, 0.76) 100%)',
  },
  {
    id: 'warm-linen',
    category: 'scenic',
    name: { en: 'Warm Linen', hi: 'खादी और धूप' },
    description: {
      en: 'Handloom cream cotton with soft leaf shadow',
      hi: 'सूरज की नरम रोशनी के साथ खादी बनावट',
    },
    canvasBg: '#F4EEE3',
    heroBg: 'rgba(255, 253, 249, 0.84)',
    surfaceBg: 'rgba(255, 253, 249, 0.94)',
    subtleBg: 'rgba(247, 242, 232, 0.92)',
    borderColor: '#E0D4BF',
    swatchColor: '#E7DCC9',
    isDark: false,
    imageUrl: '/src/assets/images/bg_warm_linen_1797434194066.jpg',
    scrimGradient:
      'linear-gradient(180deg, rgba(251, 247, 239, 0.68) 0%, rgba(251, 247, 239, 0.48) 45%, rgba(246, 240, 229, 0.74) 100%)',
  },
];

const VALID_THEME_IDS = new Set<BackgroundThemeId>(BACKGROUND_THEMES.map((t) => t.id));

export function normalizeBackgroundTheme(value?: string | null): BackgroundThemeId {
  if (value && VALID_THEME_IDS.has(value as BackgroundThemeId)) {
    return value as BackgroundThemeId;
  }
  return DEFAULT_BACKGROUND_THEME;
}

export function getBackgroundTheme(id: BackgroundThemeId): BackgroundTheme {
  return BACKGROUND_THEMES.find((t) => t.id === id) ?? BACKGROUND_THEMES[0];
}

export interface EffectiveThemeState {
  theme: BackgroundTheme;
  isDark: boolean;
  isHighContrast: boolean;
  showScenicImage: boolean;
}

export function resolveEffectiveThemeState(
  themeId: BackgroundThemeId,
  highContrast: boolean
): EffectiveThemeState {
  const theme = getBackgroundTheme(themeId);
  if (highContrast) {
    return {
      theme: BACKGROUND_THEMES[0],
      isDark: false,
      isHighContrast: true,
      showScenicImage: false,
    };
  }
  return {
    theme,
    isDark: theme.isDark,
    isHighContrast: false,
    showScenicImage: Boolean(theme.imageUrl),
  };
}
