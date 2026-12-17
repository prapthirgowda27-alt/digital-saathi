import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Home, KeyRound, ShieldCheck, UserCheck, Users } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import type { LanguageCode, LinkedLearnerSummary, UserProfile } from '../types.ts';
import { apiRequest } from '../utils/api.ts';

interface FamilySupportViewProps {
  onGoHome: () => void;
  onGoAuth: () => void;
  onOpenLesson: (lessonId: string) => void;
}

export const FamilySupportView: React.FC<FamilySupportViewProps> = ({
  onGoHome,
  onGoAuth,
  onOpenLesson,
}) => {
  const { user, setUser, lessons, pickText, t } = useSaathi();

  const [inviteInput, setInviteInput] = useState('');
  const [linkedLearners, setLinkedLearners] = useState<LinkedLearnerSummary[]>([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedLearnerId, setSelectedLearnerId] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0]?.id || 'sp-1');
  const [recNote, setRecNote] = useState('');
  const [helperLang, setHelperLang] = useState<LanguageCode>('en');

  const fetchLinkedLearners = useCallback(async () => {
    if (!user) return;
    try {
      const res = await apiRequest<{ learners: LinkedLearnerSummary[] }>('/api/family/learners');
      setLinkedLearners(res.learners);
      if (res.learners.length > 0 && !selectedLearnerId) {
        setSelectedLearnerId(res.learners[0].id);
        setHelperLang(res.learners[0].preferredLanguage);
      }
    } catch {
      // ignore if unlinked
    }
  }, [user, selectedLearnerId]);

  useEffect(() => {
    void fetchLinkedLearners();
  }, [fetchLinkedLearners]);

  const handleGenerateCode = async () => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await apiRequest<{ familyCode: string; user: UserProfile }>('/api/family/generate-code', {
        method: 'POST',
      });
      setUser(res.user);
      setStatusMsg(`Share this Invite Code with your trusted family member or volunteer: ${res.familyCode}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    }
  };

  const handleRevokeFamily = async () => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await apiRequest<{ user: UserProfile }>('/api/family/revoke', { method: 'POST' });
      setUser(res.user);
      setStatusMsg('All family and volunteer access links have been turned off.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    }
  };

  const handleTogglePermission = async (field: 'allowFamilyView' | 'allowFamilyRecommend', value: boolean) => {
    try {
      const res = await apiRequest<{ user: UserProfile }>('/api/profile/preferences', {
        method: 'PATCH',
        body: JSON.stringify({ [field]: value }),
      });
      setUser(res.user);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    }
  };

  const handleLinkLearner = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await apiRequest<{ user: UserProfile; linkedName: string }>('/api/family/link', {
        method: 'POST',
        body: JSON.stringify({ code: inviteInput }),
      });
      setUser(res.user);
      setInviteInput('');
      setStatusMsg(`Connected safely with learner: ${res.linkedName}`);
      await fetchLinkedLearners();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    }
  };

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLearnerId) return;
    setErrorMsg('');
    setStatusMsg('');
    try {
      await apiRequest('/api/family/recommend', {
        method: 'POST',
        body: JSON.stringify({
          learnerId: selectedLearnerId,
          lessonId: selectedLessonId,
          note: recNote,
          setLanguage: helperLang,
        }),
      });
      setRecNote('');
      setStatusMsg('Lesson recommendation and language preference saved for your learner.');
      await fetchLinkedLearners();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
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
          Family Member & Volunteer Support
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">
          Support elders with patience and respect—learners stay in full control of their privacy at all times.
        </p>
      </div>

      {!user ? (
        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-8 space-y-4">
          <div className="flex items-center gap-2 font-display text-xl font-bold text-[#0F172A] dark:text-slate-50">
            <Users className="w-6 h-6 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
            <span>Sign In Required to Connect Family or Volunteers</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
            To protect learner privacy, family linking uses a permission-based Invite Code. Please sign in with your Google Account as a Learner or Family/Volunteer helper first.
          </p>
          <button
            type="button"
            onClick={onGoAuth}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-[#0F172A] dark:text-slate-50">
              <ShieldCheck className="w-6 h-6 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
              <span>Your Privacy & Invite Code (For Learners)</span>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-3">
              <div className="text-sm text-slate-600 dark:text-slate-300">
                Share an Invite Code only with a trusted family member or volunteer. They can see only your lesson progress and never any banking information.
              </div>
              {user.familyCode ? (
                <div className="font-mono-num text-3xl font-bold text-[#1E3A8A] dark:text-sky-300 tracking-widest">
                  {user.familyCode}
                </div>
              ) : (
                <div className="text-sm font-medium text-slate-500">No active Invite Code yet.</div>
              )}
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleGenerateCode()}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>{user.familyCode ? 'Create New Invite Code' : 'Generate Invite Code'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleRevokeFamily()}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-white border border-[#FECACA] text-[#991B1B] font-semibold cursor-pointer"
                >
                  Revoke Family Access
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.allowFamilyView}
                  onChange={(e) => void handleTogglePermission('allowFamilyView', e.target.checked)}
                  className="w-5 h-5 accent-[#1E3A8A]"
                />
                <span className="font-medium text-[#0F172A] dark:text-slate-100">
                  Allow linked family/volunteers to view my lesson progress
                </span>
              </label>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.allowFamilyRecommend}
                  onChange={(e) => void handleTogglePermission('allowFamilyRecommend', e.target.checked)}
                  className="w-5 h-5 accent-[#1E3A8A]"
                />
                <span className="font-medium text-[#0F172A] dark:text-slate-100">
                  Allow linked helpers to recommend lessons & assist with language
                </span>
              </label>
            </div>

            {user.recommendedLessons.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="font-bold text-[#0F172A] dark:text-slate-100">Lessons Recommended For You</div>
                {user.recommendedLessons.slice(0, 4).map((rec, i) => {
                  const lesson = lessons.find((l) => l.id === rec.lessonId);
                  if (!lesson) return null;
                  return (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-[#1E3A8A] dark:text-sky-300">{pickText(lesson.title)}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          From {rec.recommendedBy}
                          {rec.note ? ` · "${rec.note}"` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className="min-h-[38px] px-3.5 rounded-lg bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
                      >
                        Start
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-[#0F172A] dark:text-slate-50">
              <UserCheck className="w-6 h-6 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
              <span>Assist a Family Member or Learner</span>
            </div>

            <form onSubmit={handleLinkLearner} className="flex gap-2">
              <input
                type="text"
                value={inviteInput}
                onChange={(e) => setInviteInput(e.target.value.toUpperCase())}
                placeholder="Enter 6-character Invite Code"
                className="flex-1 min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-subtle)] font-mono-num uppercase text-[#0F172A] dark:text-slate-100"
              />
              <button
                type="submit"
                className="min-h-[48px] px-5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold cursor-pointer"
              >
                Connect
              </button>
            </form>

            {statusMsg && (
              <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-sm font-semibold text-[#047857] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{statusMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm font-semibold text-[#991B1B]">
                {errorMsg}
              </div>
            )}

            {linkedLearners.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No learners connected yet. Ask your family member to generate an Invite Code on this page and enter it above.
              </p>
            ) : (
              <div className="space-y-5">
                {linkedLearners.map((learner) => (
                  <div
                    key={learner.id}
                    className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg text-[#0F172A] dark:text-slate-100">{learner.name}</span>
                      <span className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-300">
                        Language: {learner.preferredLanguage.toUpperCase()}
                      </span>
                    </div>
                    {learner.allowFamilyView ? (
                      <div className="text-sm text-slate-600 dark:text-slate-300">
                        Completed Lessons:{' '}
                        <strong className="font-mono-num text-[#1E3A8A] dark:text-sky-300">
                          {learner.completedLessons.length} / {lessons.length}
                        </strong>{' '}
                        · Badges:{' '}
                        <strong className="font-mono-num">{learner.badges.length}</strong>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Progress viewing is paused by the learner’s privacy settings.
                      </div>
                    )}
                  </div>
                ))}

                <form onSubmit={handleRecommend} className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="font-bold text-[#0F172A] dark:text-slate-100">Recommend a Lesson & Help with Language</div>
                  <select
                    value={selectedLearnerId}
                    onChange={(e) => setSelectedLearnerId(e.target.value)}
                    className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100"
                  >
                    {linkedLearners.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedLessonId}
                    onChange={(e) => setSelectedLessonId(e.target.value)}
                    className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100"
                  >
                    {lessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.category.toUpperCase()} — {pickText(l.title)}
                      </option>
                    ))}
                  </select>
                  <select
                    value={helperLang}
                    onChange={(e) => setHelperLang(e.target.value as LanguageCode)}
                    className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100"
                  >
                    <option value="en">Preferred Language: English</option>
                    <option value="hi">Preferred Language: हिन्दी (Hindi)</option>
                  </select>
                  <input
                    type="text"
                    value={recNote}
                    onChange={(e) => setRecNote(e.target.value)}
                    placeholder="Encouraging note (e.g., Let us practice this on Sunday)"
                    className="w-full min-h-[46px] px-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[48px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Save Recommendation</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
