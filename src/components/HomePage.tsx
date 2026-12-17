import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Mic,
  PhoneCall,
  Play,
  Send,
  ShieldAlert,
  Smartphone,
  Users,
  Volume2,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.ts';
import { MODULE_CATEGORIES } from '../data/curriculumSmartphoneUpi.ts';
import { GOLDEN_SAFETY_RULES } from '../data/curriculumConnectSafety.ts';
import type { ModuleCategoryId } from '../types.ts';
import { speakText } from '../utils/speech.ts';
import { apiRequest } from '../utils/api.ts';
import type { AppView } from './TopNav.tsx';

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  onOpenCategory: (cat: ModuleCategoryId) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenCategory,
  onOpenLesson,
}) => {
  const {
    language,
    setLanguage,
    speechRate,
    t,
    pickText,
    lessons,
    announcements,
    completedLessons,
    badges,
    user,
    setAssistantOpen,
  } = useSaathi();

  const [helpName, setHelpName] = useState(user?.name || '');
  const [helpContact, setHelpContact] = useState(user?.contact || '');
  const [helpMessage, setHelpMessage] = useState('');
  const [helpStatus, setHelpStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');

  const popularLessons = lessons.filter((l) => l.isPopular).slice(0, 6);
  const progressPercent = Math.round((completedLessons.length / Math.max(lessons.length, 1)) * 100);
  const featuredCategories = MODULE_CATEGORIES.slice(0, 2);
  const secondaryCategories = MODULE_CATEGORIES.slice(2);

  const handleListenWelcome = () => {
    const fullWelcome = `${t('heroHeading')}. ${t('heroSubheading')}`;
    speakText(fullWelcome, language, speechRate);
  };

  const handleSubmitHelp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!helpMessage.trim()) return;
    setHelpStatus('submitting');
    try {
      await apiRequest('/api/feedback', {
        method: 'POST',
        body: JSON.stringify({
          userName: helpName || 'Guest Learner',
          contact: helpContact,
          language,
          type: 'help',
          message: helpMessage,
        }),
      });
      setHelpMessage('');
      setHelpStatus('sent');
    } catch {
      setHelpStatus('error');
    }
  };

  return (
    <div className="space-y-16 pb-16">
      {/* 1. EDITORIAL HERO + FULL-WIDTH QUICK STRIP */}
      <section className="bg-[var(--bg-hero)] backdrop-blur-md border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
          <div className="max-w-4xl flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <p className="text-sm font-semibold text-[#1E3A8A] dark:text-sky-300">
                {t('brandName')} · {t('brandTagline')}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] dark:text-slate-50 leading-[1.15]">
                {t('heroHeading')}
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {t('heroSubheading')}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('lessons')}
                  className="min-h-[54px] px-8 py-3.5 rounded-xl bg-[#D97706] text-white text-lg font-semibold hover:bg-[#B45309] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t('btnStartLearning')}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleListenWelcome}
                  className="min-h-[54px] px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 text-base font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                  <span>{t('btnListenInstructions')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('practice')}
                  className="min-h-[54px] px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-[#1E3A8A] dark:text-sky-300 text-base font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{t('btnPracticeNow')}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#1E3A8A] text-white font-semibold inline-flex items-center gap-2.5 hover:bg-[#172554] transition-colors cursor-pointer"
                >
                  <Mic className="w-5 h-5" aria-hidden="true" />
                  <span>{t('btnNeedHelpSpeak')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('lessons')}
                  className="text-sm font-semibold text-[#1E3A8A] dark:text-sky-300 hover:underline cursor-pointer"
                >
                  {t('btnExploreLessons')} →
                </button>

                <span className="text-sm text-slate-500 dark:text-slate-400">· {t('guestModeNote')}</span>
              </div>
            </div>
          </div>

          {/* 4-Column Quick Access & Status Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => onNavigate('lessons')}
              className="text-left p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Structured Curriculum</div>
              <div className="font-display text-2xl font-bold text-[#1E3A8A] dark:text-sky-300 mt-1 font-mono-num">
                {lessons.length} Lessons
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">6 beginner-friendly modules</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('upi-demo')}
              className="text-left p-5 rounded-xl bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800 hover:border-[#D97706] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#92400E] dark:text-amber-300">Risk-Free Practice</div>
              <div className="font-display text-2xl font-bold text-[#B45309] dark:text-amber-200 mt-1">
                UPI Simulator
              </div>
              <div className="text-sm text-[#78350F] dark:text-amber-100/80 mt-0.5">DEMO only · No real money</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('quizzes')}
              className="text-left p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('secProgress')}</div>
              <div className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50 mt-1 font-mono-num">
                {progressPercent}% Complete
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                {completedLessons.length} done · {badges.length} badges
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('safety')}
              className="text-left p-5 rounded-xl bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-800 hover:border-[#991B1B] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#991B1B] dark:text-red-300">India Fraud Helpline</div>
              <div className="font-display text-2xl font-bold text-[#991B1B] dark:text-red-200 mt-1 font-mono-num">
                Dial 1930
              </div>
              <div className="text-sm text-[#7F1D1D] dark:text-red-100/80 mt-0.5">Scam awareness & 8 safety rules</div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. CHOOSE YOUR LANGUAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
            {t('secChooseLanguage')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-1">{t('secChooseLanguageDesc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`text-left p-6 rounded-2xl border transition-colors cursor-pointer min-h-[108px] flex items-center justify-between gap-4 ${
                  active
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-[var(--bg-surface)] backdrop-blur-sm text-[#0F172A] dark:text-slate-100 border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400'
                }`}
              >
                <div>
                  <div className="font-display text-2xl font-bold">{lang.nativeName}</div>
                  <div className={`text-sm mt-1 ${active ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>
                    {lang.englishName} · {lang.description}
                  </div>
                </div>
                {active && <CheckCircle2 className="w-7 h-7 text-[#FBBF24] shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. START LEARNING CATEGORIES (2 Featured Horizontal Cards + 4 Compact Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
              {t('secCategories')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Begin with essential phone skills or practice safe digital payments step by step.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('upi-demo')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-[#1E3A8A] dark:text-sky-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Open Safe UPI Simulator (DEMO)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 2 Featured Module Spotlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onOpenCategory(cat.id)}
              className="group text-left bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] overflow-hidden hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors p-6 sm:p-7 flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div>
                <p className="text-xs font-semibold text-[#B45309] dark:text-amber-300">
                  {pickText(cat.lessonCountLabel)}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-100 mt-1 group-hover:text-[#1E3A8A] dark:group-hover:text-sky-300">
                  {pickText(cat.title)}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mt-2 text-base">{pickText(cat.description)}</p>
              </div>
              <div className="inline-flex items-center gap-2 text-[#1E3A8A] dark:text-sky-300 font-semibold">
                <span>{t('btnStartLearning')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>

        {/* 4 Supporting Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {secondaryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onOpenCategory(cat.id)}
              className="group text-left bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] overflow-hidden hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors p-5 flex flex-col justify-between space-y-3 cursor-pointer"
            >
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {pickText(cat.lessonCountLabel)}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-slate-100 mt-1 group-hover:text-[#1E3A8A] dark:group-hover:text-sky-300">
                  {pickText(cat.title)}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mt-1.5 text-sm line-clamp-2">{pickText(cat.description)}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm text-[#1E3A8A] dark:text-sky-300 font-semibold">
                <span>Open Module</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. POPULAR LESSONS (Clean Editorial Directory) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
            {t('secPopularLessons')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="text-[#1E3A8A] dark:text-sky-300 font-semibold hover:underline cursor-pointer"
          >
            {t('btnExploreLessons')} →
          </button>
        </div>

        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {popularLessons.map((lesson, idx) => {
            const done = completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="w-full text-left p-5 sm:p-6 hover:bg-slate-50/70 dark:hover:bg-slate-700/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono-num text-lg font-bold text-[#1E3A8A] dark:text-sky-300 w-8 shrink-0 pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                      {lesson.category} · Lesson {lesson.order}
                      {done && (
                        <span className="text-[#047857] dark:text-emerald-400 font-semibold ml-2 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {t('lessonCompleted')}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-slate-100 mt-0.5">
                      {pickText(lesson.title)}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">{pickText(lesson.summary)}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#1E3A8A] dark:text-sky-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  {t('stepsHeading')} →
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. DIGITAL SAFETY TIPS & ANNOUNCEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-[#B91C1C] dark:text-red-300 font-semibold">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                <span>{t('secSafetyTips')}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
                The 8 Golden Safety Rules
              </h2>
              <ul className="space-y-3">
                {GOLDEN_SAFETY_RULES.slice(0, 4).map((rule, i) => (
                  <li key={i} className="text-base sm:text-lg text-slate-800 dark:text-slate-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] dark:text-sky-300 shrink-0 mt-1" aria-hidden="true" />
                    <span>{pickText(rule)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('safety')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1E3A8A] text-white font-semibold hover:bg-[#172554] cursor-pointer"
                >
                  Open Digital Safety Centre
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      GOLDEN_SAFETY_RULES.map((r) => pickText(r)).join('. '),
                      language,
                      speechRate
                    )
                  }
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                  <span>{t('playAudio')}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-800">
                <div className="flex items-center gap-2 font-bold text-[#991B1B] dark:text-red-200 text-lg">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  <span>{t('cyberHelplineTitle')}</span>
                </div>
                <p className="text-[#7F1D1D] dark:text-red-100/85 mt-2 text-sm sm:text-base">{t('cyberHelplineDesc')}</p>
              </div>

              {announcements.slice(0, 2).map((ann) => (
                <div
                  key={ann.id}
                  className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                >
                  <div className="font-semibold text-[#0F172A] dark:text-slate-100">{pickText(ann.title)}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{pickText(ann.message)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. YOUR LEARNING PROGRESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1E3A8A] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 flex-1">
            <h2 className="font-display text-2xl font-bold">{t('secProgress')}</h2>
            <p className="text-slate-200">
              <span className="font-mono-num font-bold text-[#FBBF24]">
                {completedLessons.length} / {lessons.length}
              </span>{' '}
              lessons completed ({progressPercent}%) ·{' '}
              <span className="font-mono-num font-bold text-white">{badges.length}</span> badges earned
            </p>
            <div className="w-full max-w-xl h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FBBF24] transition-all"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('quizzes')}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#D97706] text-white font-semibold inline-flex items-center gap-2 hover:bg-[#B45309] cursor-pointer"
          >
            <Award className="w-5 h-5" aria-hidden="true" />
            <span>Quizzes & Certificate</span>
          </button>
        </div>
      </section>

      {/* 7. HELP & SUPPORT + 8. FAMILY / VOLUNTEER ASSISTANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
              {t('secHelpSupport')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Have a question or need extra help with a lesson? Send a note to our Digital Saathi team or talk using the voice assistant.
            </p>
            <form onSubmit={handleSubmitHelp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={helpName}
                  onChange={(e) => setHelpName(e.target.value)}
                  placeholder="Your Name"
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-[#0F172A] dark:text-slate-100"
                />
                <input
                  type="text"
                  value={helpContact}
                  onChange={(e) => setHelpContact(e.target.value)}
                  placeholder="Phone or Email (Optional)"
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-[#0F172A] dark:text-slate-100"
                />
              </div>
              <textarea
                rows={3}
                value={helpMessage}
                onChange={(e) => setHelpMessage(e.target.value)}
                placeholder="Tell us what you would like help with..."
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-[#0F172A] dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={helpStatus === 'submitting'}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1E3A8A] text-white font-semibold inline-flex items-center gap-2 hover:bg-[#172554] cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{helpStatus === 'submitting' ? 'Sending...' : 'Send Help Request'}</span>
              </button>
              {helpStatus === 'sent' && (
                <p className="text-[#047857] dark:text-emerald-400 font-semibold">{t('feedbackSuccess')}</p>
              )}
              {helpStatus === 'error' && (
                <p className="text-[#B91C1C] dark:text-red-400 font-semibold">{t('errorGeneric')}</p>
              )}
            </form>
          </div>

          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[#1E3A8A] dark:text-sky-300 font-semibold">
                <Users className="w-5 h-5" aria-hidden="true" />
                <span>{t('secFamilyAssist')}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
                Learn Together with Family or a Volunteer
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                With your permission, a trusted family member or digital literacy volunteer can view your learning progress, help choose your language, and recommend helpful lessons—while you stay in full control of your privacy.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('family')}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#D97706] text-white font-semibold hover:bg-[#B45309] transition-colors cursor-pointer"
              >
                Open Family & Volunteer Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
