import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Home,
  Play,
  ShieldAlert,
  Smartphone,
  Video,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { MODULE_CATEGORIES } from '../data/curriculumSmartphoneUpi.ts';
import type { Lesson, ModuleCategoryId } from '../types.ts';
import { VoiceControls } from './VoiceControls.tsx';

interface LessonsExplorerProps {
  selectedCategory: ModuleCategoryId;
  onSelectCategory: (cat: ModuleCategoryId) => void;
  selectedLessonId: string | null;
  onSelectLesson: (id: string | null) => void;
  onOpenPractice: (practiceId: string) => void;
  onOpenUpiDemo: () => void;
  onGoHome: () => void;
}

export const LessonsExplorer: React.FC<LessonsExplorerProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedLessonId,
  onSelectLesson,
  onOpenPractice,
  onOpenUpiDemo,
  onGoHome,
}) => {
  const {
    language,
    t,
    pickText,
    lessons,
    completedLessons,
    markLessonCompleted,
  } = useSaathi();

  const [socialFilter, setSocialFilter] = useState<'All' | 'YouTube' | 'Facebook' | 'Instagram'>('All');
  const [phonePlatform, setPhonePlatform] = useState<'android' | 'iphone'>('android');
  const [demoStepIndex, setDemoStepIndex] = useState(0);
  const [showVisualDemo, setShowVisualDemo] = useState(false);

  const activeCategoryMeta = MODULE_CATEGORIES.find((c) => c.id === selectedCategory) || MODULE_CATEGORIES[0];

  const categoryLessons = useMemo(() => {
    const list = lessons
      .filter((l) => l.category === selectedCategory)
      .sort((a, b) => a.order - b.order);
    if (selectedCategory === 'social' && socialFilter !== 'All') {
      return list.filter((l) => l.subGroup === socialFilter);
    }
    return list;
  }, [lessons, selectedCategory, socialFilter]);

  const activeLesson: Lesson | undefined = useMemo(
    () => lessons.find((l) => l.id === selectedLessonId),
    [lessons, selectedLessonId]
  );

  if (activeLesson) {
    const steps = activeLesson.steps[language] || activeLesson.steps.en;
    const isCompleted = completedLessons.includes(activeLesson.id);
    const catMeta = MODULE_CATEGORIES.find((c) => c.id === activeLesson.category);
    const fullSpeechText = `${pickText(activeLesson.title)}. ${pickText(activeLesson.summary)}. ${steps
      .map((s, idx) => `${idx + 1}. ${s}`)
      .join(' ')}`;

    const currentCatLessons = lessons
      .filter((l) => l.category === activeLesson.category)
      .sort((a, b) => a.order - b.order);
    const currentIdx = currentCatLessons.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = currentIdx >= 0 ? currentCatLessons[currentIdx + 1] : undefined;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectLesson(null);
                setShowVisualDemo(false);
                setDemoStepIndex(0);
              }}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-[#0F172A] dark:text-slate-100 font-semibold inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('backToLessons')}</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-[#0F172A] dark:text-slate-100 font-medium inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>{t('backHome')}</span>
            </button>
          </div>

          <div className="text-sm text-slate-500 dark:text-slate-300">
            App guide v{activeLesson.appVersion} · Reviewed {activeLesson.lastReviewed}
          </div>
        </div>

        {activeLesson.category === 'upi' && (
          <div className="p-5 rounded-xl bg-[#FEF2F2] dark:bg-red-950/60 border border-[#FECACA] dark:border-red-800 text-[#991B1B] dark:text-red-200 font-semibold flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              {t('demoNotice')} Digital Saathi never connects to any real bank or payment gateway.
            </div>
          </div>
        )}

        <article className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] overflow-hidden">
          <div className="p-6 sm:p-8 space-y-5 border-b border-[var(--border-hairline)]">
            <div className="text-sm font-semibold text-[#B45309] dark:text-amber-300">
              {catMeta ? pickText(catMeta.title) : activeLesson.category}
              {activeLesson.subGroup ? ` · ${activeLesson.subGroup}` : ''}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
              {pickText(activeLesson.title)}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {pickText(activeLesson.summary)}
            </p>

            <VoiceControls textToRead={fullSpeechText} />
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-slate-50">
                  {t('stepsHeading')}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowVisualDemo((v) => !v);
                    setDemoStepIndex(0);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 font-semibold inline-flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                  <span>{showVisualDemo ? 'Hide Step Walkthrough' : 'Watch Guided Step Walkthrough'}</span>
                </button>
              </div>

              {activeLesson.videoUrl && (
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-black">
                  <video src={activeLesson.videoUrl} controls className="w-full max-h-[360px]" />
                </div>
              )}
              {activeLesson.audioUrl && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-sm font-semibold text-[#0F172A] mb-2">Recorded Lesson Audio</p>
                  <audio src={activeLesson.audioUrl} controls className="w-full" />
                </div>
              )}

              {showVisualDemo && (
                <div className="p-6 rounded-xl bg-slate-50 border border-[#1E3A8A] space-y-4">
                  <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#1E3A8A]">
                    <span>
                      Guided Step {demoStepIndex + 1} of {steps.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDemoStepIndex((i) => (i + 1) % steps.length)}
                      className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
                    >
                      Next Step
                    </button>
                  </div>
                  <div className="p-5 rounded-xl bg-white border border-slate-200 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1E3A8A] text-white font-bold text-xl flex items-center justify-center shrink-0">
                      {demoStepIndex + 1}
                    </div>
                    <p className="text-lg font-medium text-[#0F172A]">{steps[demoStepIndex]}</p>
                  </div>
                </div>
              )}

              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li
                    key={index}
                    className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-start gap-4"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#1E3A8A] text-white font-bold flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-lg text-[#0F172A] dark:text-slate-100 pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {(activeLesson.androidTip || activeLesson.iphoneTip || activeLesson.category === 'smartphone') && (
              <div className="p-6 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-display font-bold text-lg text-[#0F172A] dark:text-slate-100">
                    <Smartphone className="w-5 h-5 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                    <span>Different Phones Look Slightly Different</span>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600">
                    <button
                      type="button"
                      onClick={() => setPhonePlatform('android')}
                      className={`min-h-[38px] px-4 py-1.5 rounded-md font-semibold text-sm cursor-pointer ${
                        phonePlatform === 'android'
                          ? 'bg-[#1E3A8A] text-white'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {t('androidTab')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhonePlatform('iphone')}
                      className={`min-h-[38px] px-4 py-1.5 rounded-md font-semibold text-sm cursor-pointer ${
                        phonePlatform === 'iphone'
                          ? 'bg-[#1E3A8A] text-white'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {t('iphoneTab')}
                    </button>
                  </div>
                </div>
                <p className="text-[#0F172A] dark:text-slate-200">
                  {phonePlatform === 'android'
                    ? activeLesson.androidTip
                      ? pickText(activeLesson.androidTip)
                      : 'On Android phones (Samsung, Redmi, Vivo, Oppo, OnePlus, Motorola), button icons may have slightly different colors, and Settings can be opened from the gear icon.'
                    : activeLesson.iphoneTip
                    ? pickText(activeLesson.iphoneTip)
                    : 'On Apple iPhones, swipe down from the top-right corner for Quick Controls (Wi-Fi, Brightness, Torch), and use the App Store for official apps.'}
                </p>
              </div>
            )}

            {activeLesson.officialUrl && (
              <div className="p-5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-[#1E3A8A]">Official Resource Link</div>
                  <p className="text-sm text-slate-700">
                    Digital Saathi only teaches you how to use services safely and never acts as a government or bank intermediary.
                  </p>
                </div>
                <a
                  href={activeLesson.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-semibold inline-flex items-center gap-2 hover:bg-[#172554] whitespace-nowrap"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                {activeLesson.practiceId && (
                  <button
                    type="button"
                    onClick={() => onOpenPractice(activeLesson.practiceId!)}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-[#D97706] text-white font-semibold inline-flex items-center gap-2 hover:bg-[#B45309] cursor-pointer"
                  >
                    <Play className="w-5 h-5" aria-hidden="true" />
                    <span>{t('tryPractice')}</span>
                  </button>
                )}

                {activeLesson.category === 'upi' && (
                  <button
                    type="button"
                    onClick={onOpenUpiDemo}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] font-semibold inline-flex items-center gap-2 hover:bg-[#FEF3C7] cursor-pointer"
                  >
                    <span>Open Safe UPI Simulator (DEMO)</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void markLessonCompleted(activeLesson.id)}
                  className={`min-h-[52px] px-7 py-3 rounded-xl font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                      : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>{isCompleted ? t('lessonCompleted') : t('markCompleted')}</span>
                </button>

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLesson(nextLesson.id);
                      setShowVisualDemo(false);
                      setDemoStepIndex(0);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[52px] px-5 py-3 rounded-xl bg-white border border-slate-300 text-[#0F172A] font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Next: {pickText(nextLesson.title)}
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-2 mb-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{t('backHome')}</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-slate-50">
            {pickText(activeCategoryMeta.title)}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">{pickText(activeCategoryMeta.description)}</p>
        </div>

        {selectedCategory === 'upi' && (
          <button
            type="button"
            onClick={onOpenUpiDemo}
            className="min-h-[52px] px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold cursor-pointer"
          >
            Launch Safe UPI Payment Simulator (DEMO)
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Learning Modules">
        {MODULE_CATEGORIES.map((cat) => {
          const active = cat.id === selectedCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat.id)}
              className={`min-h-[46px] px-5 py-2.5 rounded-xl font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100 border border-[var(--border-hairline)] hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {pickText(cat.title)}
            </button>
          );
        })}
      </div>

      {/* Social Media Sub-Filter */}
      {selectedCategory === 'social' && (
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'YouTube', 'Facebook', 'Instagram'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSocialFilter(sub)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg font-medium text-sm cursor-pointer ${
                socialFilter === sub
                  ? 'bg-[#D97706] text-white'
                  : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[#0F172A] dark:text-slate-100'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Lesson Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categoryLessons.map((lesson) => {
          const done = completedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson.id)}
              className="text-left p-6 rounded-2xl bg-[var(--bg-surface)] backdrop-blur-sm border border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span>
                    Lesson {lesson.order}
                    {lesson.subGroup ? ` · ${lesson.subGroup}` : ''}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[#047857] dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      {t('lessonCompleted')}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-slate-100 mt-2">
                  {pickText(lesson.title)}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mt-2 text-base line-clamp-2">{pickText(lesson.summary)}</p>
              </div>
              <div className="text-sm font-semibold text-[#1E3A8A] dark:text-sky-300">
                Open Step-by-Step Guide →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
