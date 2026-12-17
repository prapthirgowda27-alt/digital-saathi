export type LanguageCode = 'en' | 'hi';

export type TextScale = 'normal' | 'large' | 'xlarge';

export type BackgroundThemeId =
  | 'porcelain'
  | 'warm-paper'
  | 'soft-sage'
  | 'morning-sky'
  | 'evening-slate'
  | 'morning-garden'
  | 'peaceful-hills'
  | 'golden-lotus'
  | 'warm-linen';

export type UserRole = 'learner' | 'family' | 'admin';

export type ModuleCategoryId =
  | 'smartphone'
  | 'upi'
  | 'whatsapp'
  | 'social'
  | 'everyday'
  | 'safety';

export interface LocalizedText {
  en: string;
  hi: string;
  kn?: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
  kn?: string[];
}

export interface Lesson {
  id: string;
  category: ModuleCategoryId;
  order: number;
  title: LocalizedText;
  summary: LocalizedText;
  steps: LocalizedList;
  androidTip?: LocalizedText;
  iphoneTip?: LocalizedText;
  officialUrl?: string;
  imageUrl?: string;
  audioUrl?: string;
  videoUrl?: string;
  practiceId?: string;
  appVersion: string;
  lastReviewed: string;
  isPopular?: boolean;
  subGroup?: string; // e.g., 'YouTube', 'Facebook', 'Instagram', 'BHIM', 'Google Pay', 'PhonePe', 'Paytm'
}

export interface QuizQuestion {
  id: string;
  iconHint: string;
  question: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface Quiz {
  id: string;
  category: ModuleCategoryId | 'beginner';
  title: LocalizedText;
  description: LocalizedText;
  questions: QuizQuestion[];
}

export interface SafetyAnnouncement {
  id: string;
  title: LocalizedText;
  message: LocalizedText;
  severity: 'info' | 'warning';
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  contact: string;
  role: UserRole;
  preferredLanguage: LanguageCode;
  textScale: TextScale;
  highContrast: boolean;
  speechRate: number;
  completedLessons: string[];
  badges: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  familyCode?: string;
  allowFamilyView: boolean;
  allowFamilyRecommend: boolean;
  recommendedLessons: Array<{
    lessonId: string;
    recommendedBy: string;
    note?: string;
    createdAt: string;
  }>;
  linkedLearnerIds: string[];
  createdAt: string;
  lastActiveAt: string;
}

export interface LinkedLearnerSummary {
  id: string;
  name: string;
  preferredLanguage: LanguageCode;
  completedLessons: string[];
  badges: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  allowFamilyView: boolean;
  allowFamilyRecommend: boolean;
  recommendedLessons: UserProfile['recommendedLessons'];
}

export interface FeedbackItem {
  id: string;
  userId?: string;
  userName: string;
  contact?: string;
  language: LanguageCode;
  type: 'feedback' | 'help';
  message: string;
  status: 'open' | 'resolved';
  adminReply?: string;
  createdAt: string;
}

export interface AdminAnalytics {
  totalLearners: number;
  activeLearners: number;
  totalCompletedLessons: number;
  totalQuizzesAttempted: number;
  averageQuizRate: number;
  mostPopularLessons: Array<{ lessonId: string; title: string; completions: number }>;
  languageBreakdown: Record<LanguageCode, number>;
  categoryProgress: Record<ModuleCategoryId, number>;
}
