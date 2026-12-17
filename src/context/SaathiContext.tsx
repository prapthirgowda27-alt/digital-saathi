import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { UI_TRANSLATIONS } from '../i18n/translations.ts';
import { ALL_INITIAL_LESSONS, INITIAL_ANNOUNCEMENTS, INITIAL_QUIZZES } from '../data/quizzesData.ts';
import type {
  BackgroundThemeId,
  LanguageCode,
  Lesson,
  LocalizedText,
  Quiz,
  SafetyAnnouncement,
  TextScale,
  UserProfile,
} from '../types.ts';
import { apiRequest } from '../utils/api.ts';
import { auth, logOutFirebase } from '../lib/firebase.ts';
import {
  DEFAULT_BACKGROUND_THEME,
  normalizeBackgroundTheme,
  resolveEffectiveThemeState,
  type EffectiveThemeState,
} from '../utils/backgrounds.ts';

interface GuestPreferences {
  language: LanguageCode;
  textScale: TextScale;
  highContrast: boolean;
  backgroundTheme: BackgroundThemeId;
  speechRate: number;
  completedLessons: string[];
  badges: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  guestName: string;
}

const GUEST_STORAGE_KEY = 'digital_saathi_guest_v1';

const DEFAULT_GUEST: GuestPreferences = {
  language: 'en',
  textScale: 'large',
  highContrast: false,
  backgroundTheme: DEFAULT_BACKGROUND_THEME,
  speechRate: 0.9,
  completedLessons: [],
  badges: [],
  quizScores: {},
  guestName: 'Friend',
};

function loadGuestPrefs(): GuestPreferences {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return DEFAULT_GUEST;
    const parsed = JSON.parse(raw) as Partial<GuestPreferences>;
    const normalizedLang: LanguageCode = parsed.language === 'hi' ? 'hi' : 'en';
    const normalizedBg = normalizeBackgroundTheme(parsed.backgroundTheme);
    return {
      ...DEFAULT_GUEST,
      ...parsed,
      language: normalizedLang,
      backgroundTheme: normalizedBg,
    };
  } catch {
    return DEFAULT_GUEST;
  }
}

interface SaathiContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
  backgroundTheme: BackgroundThemeId;
  setBackgroundTheme: (bg: BackgroundThemeId) => void;
  effectiveTheme: EffectiveThemeState;
  speechRate: number;
  setSpeechRate: (r: number) => void;
  t: (key: string) => string;
  pickText: (obj: LocalizedText) => string;
  lessons: Lesson[];
  quizzes: Quiz[];
  announcements: SafetyAnnouncement[];
  refreshCurriculum: () => Promise<void>;
  user: UserProfile | null;
  setUser: (u: UserProfile | null) => void;
  signOutUser: () => void;
  completedLessons: string[];
  badges: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  learnerName: string;
  markLessonCompleted: (lessonId: string) => Promise<void>;
  recordGuestQuizScore: (quizId: string, score: number, total: number) => void;
  assistantOpen: boolean;
  setAssistantOpen: (v: boolean) => void;
  assistantInitialQuestion: string;
  openAssistantWithQuestion: (q: string) => void;
}

const SaathiContext = createContext<SaathiContextValue | null>(null);

export const SaathiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [guest, setGuest] = useState<GuestPreferences>(loadGuestPrefs);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>(ALL_INITIAL_LESSONS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(INITIAL_QUIZZES);
  const [announcements, setAnnouncements] = useState<SafetyAnnouncement[]>(INITIAL_ANNOUNCEMENTS);
  const [translationOverrides, setTranslationOverrides] = useState<
    Record<LanguageCode, Record<string, string>>
  >({ en: {}, hi: {} });

  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInitialQuestion, setAssistantInitialQuestion] = useState('');

  const rawLanguage = user?.preferredLanguage ?? guest.language;
  const language: LanguageCode = rawLanguage === 'hi' ? 'hi' : 'en';
  const textScale = user?.textScale ?? guest.textScale;
  const highContrast = user?.highContrast ?? guest.highContrast;
  const backgroundTheme = guest.backgroundTheme;
  const effectiveTheme = resolveEffectiveThemeState(backgroundTheme, highContrast);
  const speechRate = user?.speechRate ?? guest.speechRate;

  const persistGuest = useCallback((updater: (prev: GuestPreferences) => GuestPreferences) => {
    setGuest((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const refreshCurriculum = useCallback(async () => {
    try {
      const data = await apiRequest<{
        lessons: Lesson[];
        quizzes: Quiz[];
        announcements: SafetyAnnouncement[];
        translationOverrides: Record<LanguageCode, Record<string, string>>;
      }>('/api/bootstrap');
      if (data.lessons?.length) setLessons(data.lessons);
      if (data.quizzes?.length) setQuizzes(data.quizzes);
      if (data.announcements) setAnnouncements(data.announcements);
      if (data.translationOverrides) setTranslationOverrides(data.translationOverrides);
    } catch {
      // keep initial seed data if request fails
    }
  }, []);

  useEffect(() => {
    void refreshCurriculum();
  }, [refreshCurriculum]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        return;
      }
      try {
        const res = await apiRequest<{ user: UserProfile }>('/api/auth/me');
        setUser(res.user);
      } catch {
        // Ignore transient sync error
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-normal', 'text-scale-large', 'text-scale-xlarge');
    root.classList.add(`text-scale-${textScale}`);

    if (effectiveTheme.isHighContrast) {
      root.classList.add('high-contrast');
      root.classList.remove('dark');
      root.style.removeProperty('--bg-canvas');
      root.style.removeProperty('--bg-hero');
      root.style.removeProperty('--bg-surface');
      root.style.removeProperty('--bg-subtle');
      root.style.removeProperty('--border-hairline');
      root.dataset.bgTheme = 'high-contrast';
    } else {
      root.classList.remove('high-contrast');
      root.classList.toggle('dark', effectiveTheme.isDark);
      root.style.setProperty('--bg-canvas', effectiveTheme.theme.canvasBg);
      root.style.setProperty('--bg-hero', effectiveTheme.theme.heroBg);
      root.style.setProperty('--bg-surface', effectiveTheme.theme.surfaceBg);
      root.style.setProperty('--bg-subtle', effectiveTheme.theme.subtleBg);
      root.style.setProperty('--border-hairline', effectiveTheme.theme.borderColor);
      root.dataset.bgTheme = effectiveTheme.theme.id;
    }

    root.lang = language === 'hi' ? 'hi' : 'en';
  }, [textScale, effectiveTheme, language]);

  const syncPreferencesToServer = useCallback(
    async (patch: Partial<UserProfile>) => {
      if (!auth.currentUser) return;
      try {
        const res = await apiRequest<{ user: UserProfile }>('/api/profile/preferences', {
          method: 'PATCH',
          body: JSON.stringify(patch),
        });
        setUser(res.user);
      } catch {
        // keep responsive
      }
    },
    []
  );

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      persistGuest((prev) => ({ ...prev, language: lang }));
      if (user) {
        setUser({ ...user, preferredLanguage: lang });
        void syncPreferencesToServer({ preferredLanguage: lang });
      }
    },
    [persistGuest, user, syncPreferencesToServer]
  );

  const setTextScale = useCallback(
    (scale: TextScale) => {
      persistGuest((prev) => ({ ...prev, textScale: scale }));
      if (user) {
        setUser({ ...user, textScale: scale });
        void syncPreferencesToServer({ textScale: scale });
      }
    },
    [persistGuest, user, syncPreferencesToServer]
  );

  const setHighContrast = useCallback(
    (v: boolean) => {
      persistGuest((prev) => ({ ...prev, highContrast: v }));
      if (user) {
        setUser({ ...user, highContrast: v });
        void syncPreferencesToServer({ highContrast: v });
      }
    },
    [persistGuest, user, syncPreferencesToServer]
  );

  const setBackgroundTheme = useCallback(
    (bg: BackgroundThemeId) => {
      const normalized = normalizeBackgroundTheme(bg);
      persistGuest((prev) => ({
        ...prev,
        backgroundTheme: normalized,
        highContrast: false,
      }));
      if (user && user.highContrast) {
        setUser({ ...user, highContrast: false });
        void syncPreferencesToServer({ highContrast: false });
      }
    },
    [persistGuest, user, syncPreferencesToServer]
  );

  const setSpeechRate = useCallback(
    (r: number) => {
      persistGuest((prev) => ({ ...prev, speechRate: r }));
      if (user) {
        setUser({ ...user, speechRate: r });
        void syncPreferencesToServer({ speechRate: r });
      }
    },
    [persistGuest, user, syncPreferencesToServer]
  );

  const t = useCallback(
    (key: string): string => {
      return (
        translationOverrides[language]?.[key] ??
        UI_TRANSLATIONS[language]?.[key] ??
        UI_TRANSLATIONS.en[key] ??
        key
      );
    },
    [language, translationOverrides]
  );

  const pickText = useCallback(
    (obj: LocalizedText): string => {
      return obj[language] || obj.en;
    },
    [language]
  );

  const markLessonCompleted = useCallback(
    async (lessonId: string) => {
      if (auth.currentUser) {
        try {
          const res = await apiRequest<{ user: UserProfile }>('/api/progress/complete', {
            method: 'POST',
            body: JSON.stringify({ lessonId }),
          });
          setUser(res.user);
          return;
        } catch {
          // fallback below
        }
      }
      persistGuest((prev) => {
        const completed = prev.completedLessons.includes(lessonId)
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId];
        const badges = new Set(prev.badges);
        if (completed.length >= 1) badges.add('first_step');
        if (completed.filter((id) => id.startsWith('sp-')).length >= 5) badges.add('smartphone_star');
        if (completed.filter((id) => id.startsWith('upi-')).length >= 3) badges.add('upi_guardian');
        if (completed.filter((id) => id.startsWith('sf-')).length >= 3) badges.add('cyber_shield');
        return { ...prev, completedLessons: completed, badges: Array.from(badges) };
      });
    },
    [persistGuest]
  );

  const recordGuestQuizScore = useCallback(
    (quizId: string, score: number, total: number) => {
      if (user) return;
      persistGuest((prev) => {
        const badges = new Set(prev.badges);
        badges.add('quiz_champion');
        if (quizId === 'quiz-upi') badges.add('upi_guardian');
        if (quizId === 'quiz-safety') badges.add('cyber_shield');
        return {
          ...prev,
          badges: Array.from(badges),
          quizScores: {
            ...prev.quizScores,
            [quizId]: { score, total, completedAt: new Date().toISOString() },
          },
        };
      });
    },
    [user, persistGuest]
  );

  const signOutUser = useCallback(() => {
    void logOutFirebase();
    setUser(null);
  }, []);

  const openAssistantWithQuestion = useCallback((q: string) => {
    setAssistantInitialQuestion(q);
    setAssistantOpen(true);
  }, []);

  return (
    <SaathiContext.Provider
      value={{
        language,
        setLanguage,
        textScale,
        setTextScale,
        highContrast,
        setHighContrast,
        backgroundTheme,
        setBackgroundTheme,
        effectiveTheme,
        speechRate,
        setSpeechRate,
        t,
        pickText,
        lessons,
        quizzes,
        announcements,
        refreshCurriculum,
        user,
        setUser,
        signOutUser,
        completedLessons: user?.completedLessons ?? guest.completedLessons,
        badges: user?.badges ?? guest.badges,
        quizScores: user?.quizScores ?? guest.quizScores,
        learnerName: user?.name ?? guest.guestName,
        markLessonCompleted,
        recordGuestQuizScore,
        assistantOpen,
        setAssistantOpen,
        assistantInitialQuestion,
        openAssistantWithQuestion,
      }}
    >
      {children}
    </SaathiContext.Provider>
  );
};

export function useSaathi(): SaathiContextValue {
  const ctx = useContext(SaathiContext);
  if (!ctx) throw new Error('useSaathi must be used inside SaathiProvider');
  return ctx;
}
