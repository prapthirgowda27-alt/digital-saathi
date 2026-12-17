import React, { useState } from 'react';
import { Home, LogOut, ShieldCheck, UserCheck } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import type { UserProfile } from '../types.ts';
import { apiRequest } from '../utils/api.ts';
import { signInWithGoogle } from '../lib/firebase.ts';

interface AuthViewProps {
  onGoHome: () => void;
  onOpenLesson: (lessonId: string) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onGoHome, onOpenLesson }) => {
  const { user, setUser, signOutUser, language, t, pickText, lessons } = useSaathi();

  const [roleChoice, setRoleChoice] = useState<'learner' | 'family'>('learner');
  const [consentChecked, setConsentChecked] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    if (!consentChecked) {
      setErrorMsg('Please review and accept our simple privacy promise before signing in.');
      return;
    }
    setLoading(true);
    try {
      await signInWithGoogle();
      const res = await apiRequest<{ user: UserProfile }>('/api/auth/sync', {
        method: 'POST',
        body: JSON.stringify({
          preferredLanguage: language,
          role: roleChoice,
        }),
      });
      setUser(res.user);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{t('backHome')}</span>
        </button>

        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <div className="text-sm font-semibold text-[#B45309] dark:text-amber-300 capitalize">
                {user.role === 'family'
                  ? 'Family / Volunteer Helper'
                  : user.role === 'admin'
                  ? 'Administrator'
                  : 'Digital Saathi Learner'}
              </div>
              <h1 className="font-display text-3xl font-bold text-[#0F172A] dark:text-slate-50 mt-1">{user.name}</h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{user.contact}</p>
            </div>
            <button
              type="button"
              onClick={signOutUser}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--bg-subtle)] border border-slate-300 dark:border-slate-600 text-[#0F172A] dark:text-slate-100 font-semibold inline-flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="text-sm text-slate-600 dark:text-slate-300">Lessons Completed</div>
              <div className="font-mono-num text-2xl font-bold text-[#1E3A8A] dark:text-sky-300 mt-1">
                {user.completedLessons.length}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="text-sm text-slate-600 dark:text-slate-300">Badges Earned</div>
              <div className="font-mono-num text-2xl font-bold text-[#1E3A8A] dark:text-sky-300 mt-1">
                {user.badges.length}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              <div className="text-sm text-slate-600 dark:text-slate-300">Preferred Language</div>
              <div className="text-xl font-bold text-[#0F172A] dark:text-slate-100 mt-1">
                {user.preferredLanguage === 'hi' ? 'हिन्दी (Hindi)' : 'English'}
              </div>
            </div>
          </div>

          {user.recommendedLessons.length > 0 && (
            <div className="space-y-3 pt-2">
              <h2 className="font-display text-xl font-bold text-[#0F172A] dark:text-slate-100">
                Lessons Recommended by Family / Volunteers
              </h2>
              <div className="space-y-2">
                {user.recommendedLessons.slice(0, 5).map((rec, idx) => {
                  const lesson = lessons.find((l) => l.id === rec.lessonId);
                  if (!lesson) return null;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-bold text-[#1E3A8A] dark:text-sky-300">{pickText(lesson.title)}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          Recommended by {rec.recommendedBy}
                          {rec.note ? ` · "${rec.note}"` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#1E3A8A] text-white text-sm font-semibold cursor-pointer"
                      >
                        Open Lesson
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <button
        type="button"
        onClick={onGoHome}
        className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
      >
        <Home className="w-4 h-4" aria-hidden="true" />
        <span>{t('backHome')}</span>
      </button>

      <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A8A] dark:text-sky-300">
            Welcome to Digital Saathi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Sign in with your Google Account in one tap to save your progress, badges, and language preference across devices.
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0F172A] dark:text-slate-100 mb-2">
            I am signing in as:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRoleChoice('learner')}
              className={`min-h-[48px] px-3 rounded-xl border font-semibold text-sm cursor-pointer ${
                roleChoice === 'learner'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100 border-[var(--border-hairline)]'
              }`}
            >
              Learner
            </button>
            <button
              type="button"
              onClick={() => setRoleChoice('family')}
              className={`min-h-[48px] px-3 rounded-xl border font-semibold text-sm cursor-pointer ${
                roleChoice === 'family'
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100 border-[var(--border-hairline)]'
              }`}
            >
              Family / Volunteer
            </button>
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[#1E3A8A]"
          />
          <span>
            <strong>Simple Privacy Promise:</strong> Digital Saathi stores only my name, email, chosen language, and lesson progress. It never asks for banking passwords or UPI PINs.
          </span>
        </label>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm font-semibold text-[#991B1B]">
            {errorMsg}
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={() => void handleGoogleSignIn()}
          className="w-full min-h-[54px] rounded-xl bg-[#D97706] text-white font-semibold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-[#B45309] transition-colors cursor-pointer"
        >
          <UserCheck className="w-5 h-5" aria-hidden="true" />
          <span>{loading ? 'Signing in...' : 'Sign In with Google'}</span>
        </button>

        <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-[#1E3A8A] dark:text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
          <span>You can also learn all basic lessons freely without signing in.</span>
        </div>
      </div>
    </div>
  );
};
