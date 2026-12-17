import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Home,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import type {
  AdminAnalytics,
  FeedbackItem,
  LanguageCode,
  Lesson,
  ModuleCategoryId,
  Quiz,
  SafetyAnnouncement,
  UserProfile,
} from '../types.ts';
import { apiRequest, getAdminToken, setAdminToken } from '../utils/api.ts';

interface AdminDashboardProps {
  onGoHome: () => void;
}

type AdminTab = 'analytics' | 'lessons' | 'quizzes' | 'announcements' | 'feedback' | 'translations';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onGoHome }) => {
  const { user, lessons, quizzes, announcements, refreshCurriculum, t } = useSaathi();

  const isFirebaseAdmin = user?.role === 'admin';
  const [adminStatus, setAdminStatus] = useState<{ configured: boolean; canClaim: boolean } | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthed, setIsAuthed] = useState(Boolean(getAdminToken()) || isFirebaseAdmin);

  const [tab, setTab] = useState<AdminTab>('analytics');
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [actionMsg, setActionMsg] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [lessonCat, setLessonCat] = useState<ModuleCategoryId>('smartphone');
  const [titleEn, setTitleEn] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [stepsEn, setStepsEn] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [appVersion, setAppVersion] = useState('2026.2');

  const [quizCat, setQuizCat] = useState<Quiz['category']>('smartphone');
  const [quizTitleEn, setQuizTitleEn] = useState('');
  const [quizDescEn, setQuizDescEn] = useState('');
  const [quizQEn, setQuizQEn] = useState('');
  const [quizOpt1, setQuizOpt1] = useState('');
  const [quizOpt2, setQuizOpt2] = useState('');
  const [quizOpt3, setQuizOpt3] = useState('');
  const [quizCorrectIdx, setQuizCorrectIdx] = useState(0);
  const [quizExpEn, setQuizExpEn] = useState('');

  const [annTitleEn, setAnnTitleEn] = useState('');
  const [annMsgEn, setAnnMsgEn] = useState('');
  const [annSeverity, setAnnSeverity] = useState<'info' | 'warning'>('warning');

  const [trLang, setTrLang] = useState<LanguageCode>('hi');
  const [trKey, setTrKey] = useState('heroHeading');
  const [trVal, setTrVal] = useState('');

  const loadOverview = useCallback(async () => {
    if (!getAdminToken() && !isFirebaseAdmin) return;
    try {
      const data = await apiRequest<{
        analytics: AdminAnalytics;
        users: UserProfile[];
        feedback: FeedbackItem[];
      }>('/api/admin/overview', { useAdminToken: true });
      setAnalytics(data.analytics);
      setUsers(data.users);
      setFeedbackList(data.feedback);
      setIsAuthed(true);
    } catch {
      if (!isFirebaseAdmin) {
        setIsAuthed(false);
        setAdminToken(null);
      }
    }
  }, [isFirebaseAdmin]);

  useEffect(() => {
    if (isFirebaseAdmin) {
      setIsAuthed(true);
    }
  }, [isFirebaseAdmin]);

  useEffect(() => {
    void (async () => {
      try {
        const st = await apiRequest<{ configured: boolean; canClaim: boolean }>('/api/auth/admin-status');
        setAdminStatus(st);
      } catch {
        setAdminStatus({ configured: false, canClaim: true });
      }
    })();
    if (getAdminToken() || isFirebaseAdmin) {
      void loadOverview();
    }
  }, [loadOverview, isFirebaseAdmin]);

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const endpoint = adminStatus?.canClaim ? '/api/auth/claim-admin' : '/api/auth/admin-login';
      const res = await apiRequest<{ token: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ passcode }),
      });
      setAdminToken(res.token);
      setIsAuthed(true);
      setPasscode('');
      await loadOverview();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    }
  };

  const handleMediaUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'image' | 'audio' | 'video'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await apiRequest<{ url: string }>('/api/admin/upload', {
          method: 'POST',
          useAdminToken: true,
          body: JSON.stringify({
            mimeType: file.type,
            fileName: file.name,
            base64Data: reader.result,
          }),
        });
        if (target === 'image') setImageUrl(res.url);
        if (target === 'audio') setAudioUrl(res.url);
        if (target === 'video') setVideoUrl(res.url);
        setActionMsg(`Uploaded ${file.name} safely.`);
      } catch (err) {
        setActionMsg(err instanceof Error ? err.message : 'Upload failed.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    const payload = {
      category: lessonCat,
      title: { en: titleEn, hi: titleHi || titleEn },
      summary: { en: summaryEn, hi: summaryEn },
      steps: {
        en: stepsEn
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      },
      imageUrl: imageUrl || undefined,
      audioUrl: audioUrl || undefined,
      videoUrl: videoUrl || undefined,
      appVersion,
    };

    try {
      if (editingId) {
        await apiRequest(`/api/admin/lessons/${editingId}`, {
          method: 'PUT',
          useAdminToken: true,
          body: JSON.stringify(payload),
        });
        setActionMsg('Lesson updated and marked reviewed today.');
      } else {
        await apiRequest('/api/admin/lessons', {
          method: 'POST',
          useAdminToken: true,
          body: JSON.stringify(payload),
        });
        setActionMsg('New lesson created and published.');
      }
      setEditingId(null);
      setTitleEn('');
      setTitleHi('');
      setSummaryEn('');
      setStepsEn('');
      setImageUrl('');
      setAudioUrl('');
      setVideoUrl('');
      await refreshCurriculum();
      await loadOverview();
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Could not save lesson.');
    }
  };

  const handleCreateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg('');
    const optionsList = [quizOpt1.trim(), quizOpt2.trim(), quizOpt3.trim()].filter(Boolean);
    if (optionsList.length < 2) {
      setActionMsg('Please enter at least 2 options for the quiz question.');
      return;
    }
    try {
      await apiRequest('/api/admin/quizzes', {
        method: 'POST',
        useAdminToken: true,
        body: JSON.stringify({
          category: quizCat,
          title: { en: quizTitleEn, hi: quizTitleEn },
          description: { en: quizDescEn || 'Friendly practice quiz', hi: quizDescEn || 'अभ्यास प्रश्नोत्तरी' },
          questions: [
            {
              iconHint: 'shield',
              question: { en: quizQEn, hi: quizQEn },
              options: { en: optionsList, hi: optionsList },
              correctIndex: Math.min(quizCorrectIdx, optionsList.length - 1),
              explanation: {
                en: quizExpEn || 'Well done! Always take your time and double-check safely.',
                hi: quizExpEn || 'अच्छा प्रयास!',
              },
            },
          ],
        }),
      });
      setQuizTitleEn('');
      setQuizDescEn('');
      setQuizQEn('');
      setQuizOpt1('');
      setQuizOpt2('');
      setQuizOpt3('');
      setQuizExpEn('');
      setActionMsg('New quiz published to learners.');
      await refreshCurriculum();
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Could not publish quiz.');
    }
  };

  const startEditLesson = (l: Lesson) => {
    setEditingId(l.id);
    setLessonCat(l.category);
    setTitleEn(l.title.en);
    setTitleHi(l.title.hi);
    setSummaryEn(l.summary.en);
    setStepsEn(l.steps.en.join('\n'));
    setImageUrl(l.imageUrl || '');
    setAudioUrl(l.audioUrl || '');
    setVideoUrl(l.videoUrl || '');
    setAppVersion(l.appVersion);
  };

  const handleDeleteLesson = async (id: string) => {
    await apiRequest(`/api/admin/lessons/${id}`, { method: 'DELETE', useAdminToken: true });
    await refreshCurriculum();
    await loadOverview();
  };

  const handleDeleteQuiz = async (id: string) => {
    await apiRequest(`/api/admin/quizzes/${id}`, { method: 'DELETE', useAdminToken: true });
    await refreshCurriculum();
    setActionMsg('Quiz deleted.');
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/api/admin/announcements', {
      method: 'POST',
      useAdminToken: true,
      body: JSON.stringify({
        title: { en: annTitleEn },
        message: { en: annMsgEn },
        severity: annSeverity,
      }),
    });
    setAnnTitleEn('');
    setAnnMsgEn('');
    await refreshCurriculum();
    setActionMsg('Safety announcement published.');
  };

  const handleResolveFeedback = async (id: string) => {
    await apiRequest(`/api/admin/feedback/${id}`, {
      method: 'PATCH',
      useAdminToken: true,
      body: JSON.stringify({ status: 'resolved' }),
    });
    await loadOverview();
  };

  const handleSaveTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/api/admin/translations', {
      method: 'PATCH',
      useAdminToken: true,
      body: JSON.stringify({ language: trLang, key: trKey, value: trVal }),
    });
    setTrVal('');
    await refreshCurriculum();
    setActionMsg('Translation override saved.');
  };

  if (!isAuthed) {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-12 space-y-6">
        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{t('backHome')}</span>
        </button>

        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5 text-[#1E3A8A] dark:text-sky-300 font-display text-2xl font-bold">
            <Lock className="w-6 h-6" aria-hidden="true" />
            <span>
              {adminStatus?.canClaim ? 'First-Run Admin Setup' : 'Administrator Sign In'}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {adminStatus?.canClaim
              ? 'No administrator passcode is set yet. Choose a strong passcode (at least 6 characters) to claim administrator access, or sign in with your Google Admin account.'
              : 'Enter your administrator passcode (or sign in via Google with your admin email) to manage lessons, quizzes, announcements, translations, and analytics.'}
          </p>

          <form onSubmit={handleAdminAuth} className="space-y-4">
            <input
              type="password"
              required
              minLength={6}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={
                adminStatus?.canClaim
                  ? 'Choose new admin passcode (min 6 chars)'
                  : 'Enter administrator passcode'
              }
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100"
            />
            {authError && (
              <p className="text-sm font-semibold text-[#B91C1C] dark:text-red-400">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full min-h-[50px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
            >
              {adminStatus?.canClaim ? 'Claim Administrator Access' : 'Open Admin Dashboard'}
            </button>
          </form>
        </div>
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
          <h1 className="font-display text-3xl font-bold text-[#0F172A] dark:text-slate-50">
            Administrator Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Manage curriculum, quizzes, media uploads, announcements, and real learner analytics.
          </p>
        </div>

        {!isFirebaseAdmin && (
          <button
            type="button"
            onClick={() => {
              setAdminToken(null);
              setIsAuthed(false);
            }}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 font-semibold text-sm text-[#0F172A] dark:text-slate-100 cursor-pointer"
          >
            Lock Admin Session
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['analytics', 'Analytics & Users'],
            ['lessons', 'Lessons & Media'],
            ['quizzes', 'Quizzes'],
            ['announcements', 'Safety Announcements'],
            ['feedback', 'Support & Feedback'],
            ['translations', 'Language Translations'],
          ] as Array<[AdminTab, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-[44px] px-5 py-2 rounded-xl font-semibold text-sm cursor-pointer ${
              tab === id
                ? 'bg-[#1E3A8A] text-white'
                : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[#0F172A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {actionMsg && (
        <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>{actionMsg}</span>
        </div>
      )}

      {tab === 'analytics' && analytics && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="text-sm text-slate-600">Registered Learners</div>
              <div className="font-mono-num text-3xl font-bold text-[#1E3A8A] mt-1">
                {analytics.totalLearners}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="text-sm text-slate-600">Active (Last 7 Days)</div>
              <div className="font-mono-num text-3xl font-bold text-[#1E3A8A] mt-1">
                {analytics.activeLearners}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="text-sm text-slate-600">Completed Lessons</div>
              <div className="font-mono-num text-3xl font-bold text-[#1E3A8A] mt-1">
                {analytics.totalCompletedLessons}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="text-sm text-slate-600">Quizzes Attempted</div>
              <div className="font-mono-num text-3xl font-bold text-[#1E3A8A] mt-1">
                {analytics.totalQuizzesAttempted}
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200">
              <div className="text-sm text-slate-600">Avg Quiz Score</div>
              <div className="font-mono-num text-3xl font-bold text-[#B45309] mt-1">
                {analytics.averageQuizRate}%
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-[#0F172A]">
                <BarChart3 className="w-5 h-5 text-[#1E3A8A]" aria-hidden="true" />
                <span>Language Preferences & Category Completions</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-600">English</div>
                  <div className="font-mono-num text-xl font-bold">{analytics.languageBreakdown.en}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-600">Hindi</div>
                  <div className="font-mono-num text-xl font-bold">{analytics.languageBreakdown.hi}</div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                {Object.entries(analytics.categoryProgress).map(([cat, count]) => (
                  <div key={cat} className="flex items-center justify-between text-sm">
                    <span className="capitalize font-medium">{cat}</span>
                    <span className="font-mono-num font-bold text-[#1E3A8A]">{count} completions</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">Most Popular Lessons</h2>
              {analytics.mostPopularLessons.length === 0 ? (
                <p className="text-sm text-slate-600">
                  Real completion metrics appear here as registered learners complete lessons.
                </p>
              ) : (
                <ul className="space-y-2">
                  {analytics.mostPopularLessons.map((item) => (
                    <li
                      key={item.lessonId}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50"
                    >
                      <span className="font-medium text-sm">{item.title}</span>
                      <span className="font-mono-num font-bold text-[#1E3A8A] text-sm">
                        {item.completions}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-[#0F172A] mb-4">
              Registered Users ({users.length})
            </h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Contact</th>
                  <th className="py-2 pr-4">Role</th>
                  <th className="py-2 pr-4">Language</th>
                  <th className="py-2 pr-4">Completed</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-slate-100">
                    <td className="py-2.5 pr-4 font-semibold">{u.name}</td>
                    <td className="py-2.5 pr-4">{u.contact}</td>
                    <td className="py-2.5 pr-4 capitalize">{u.role}</td>
                    <td className="py-2.5 pr-4 uppercase">{u.preferredLanguage}</td>
                    <td className="py-2.5 pr-4 font-mono-num">{u.completedLessons.length}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-slate-600">
                      No registered users yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveLesson}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              {editingId ? 'Edit Lesson' : 'Create New Lesson'}
            </h2>
            <select
              value={lessonCat}
              onChange={(e) => setLessonCat(e.target.value as ModuleCategoryId)}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            >
              <option value="smartphone">Smartphone Basics</option>
              <option value="upi">UPI & Payments</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="social">Social Media</option>
              <option value="everyday">Everyday Apps</option>
              <option value="safety">Cyber Safety</option>
            </select>
            <input
              type="text"
              required
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder="Title (English)"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              value={titleHi}
              onChange={(e) => setTitleHi(e.target.value)}
              placeholder="Title (Hindi - optional)"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <textarea
              rows={2}
              required
              value={summaryEn}
              onChange={(e) => setSummaryEn(e.target.value)}
              placeholder="Short friendly explanation"
              className="w-full p-3 rounded-lg border border-slate-300"
            />
            <textarea
              rows={4}
              value={stepsEn}
              onChange={(e) => setStepsEn(e.target.value)}
              placeholder="Numbered steps (one step per line)"
              className="w-full p-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              value={appVersion}
              onChange={(e) => setAppVersion(e.target.value)}
              placeholder="App Version (e.g. 2026.2)"
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            />

            <div className="space-y-2 pt-2 border-t border-slate-200 text-sm">
              <label className="block font-semibold">Upload Instructional Image (PNG/JPG)</label>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => void handleMediaUpload(e, 'image')} />
              {imageUrl && <div className="text-xs text-[#1E3A8A] truncate">Image: {imageUrl}</div>}

              <label className="block font-semibold mt-2">Upload Audio Instruction (MP3/WAV)</label>
              <input type="file" accept="audio/mpeg,audio/wav,audio/ogg" onChange={(e) => void handleMediaUpload(e, 'audio')} />
              {audioUrl && <div className="text-xs text-[#1E3A8A] truncate">Audio: {audioUrl}</div>}

              <label className="block font-semibold mt-2">Upload Demonstration Video (MP4/WEBM)</label>
              <input type="file" accept="video/mp4,video/webm" onChange={(e) => void handleMediaUpload(e, 'video')} />
              {videoUrl && <div className="text-xs text-[#1E3A8A] truncate">Video: {videoUrl}</div>}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-[48px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {editingId ? <Upload className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{editingId ? 'Save Changes' : 'Add Lesson'}</span>
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-4 rounded-xl border border-slate-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-3 max-h-[700px] overflow-y-auto">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              All Lessons ({lessons.length})
            </h2>
            {lessons.map((l) => (
              <div
                key={l.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-slate-500 uppercase">
                    {l.category} · v{l.appVersion} · Reviewed {l.lastReviewed}
                  </div>
                  <div className="font-bold text-[#0F172A]">{l.title.en}</div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditLesson(l)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteLesson(l.id)}
                    className="p-2 rounded-lg bg-white border border-[#FECACA] text-[#B91C1C] cursor-pointer"
                    aria-label="Delete lesson"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateQuiz}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Create Friendly Quiz</h2>
            <select
              value={quizCat}
              onChange={(e) => setQuizCat(e.target.value as Quiz['category'])}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            >
              <option value="smartphone">Smartphone Basics</option>
              <option value="upi">UPI & Payments</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="social">Social Media</option>
              <option value="everyday">Everyday Apps</option>
              <option value="safety">Cyber Safety</option>
              <option value="beginner">General Beginner</option>
            </select>
            <input
              type="text"
              required
              value={quizTitleEn}
              onChange={(e) => setQuizTitleEn(e.target.value)}
              placeholder="Quiz Title"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              value={quizDescEn}
              onChange={(e) => setQuizDescEn(e.target.value)}
              placeholder="Short description"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              required
              value={quizQEn}
              onChange={(e) => setQuizQEn(e.target.value)}
              placeholder="Question text"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              required
              value={quizOpt1}
              onChange={(e) => setQuizOpt1(e.target.value)}
              placeholder="Option 1"
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              required
              value={quizOpt2}
              onChange={(e) => setQuizOpt2(e.target.value)}
              placeholder="Option 2"
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            />
            <input
              type="text"
              value={quizOpt3}
              onChange={(e) => setQuizOpt3(e.target.value)}
              placeholder="Option 3 (optional)"
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            />
            <select
              value={quizCorrectIdx}
              onChange={(e) => setQuizCorrectIdx(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            >
              <option value={0}>Correct Answer: Option 1</option>
              <option value={1}>Correct Answer: Option 2</option>
              <option value={2}>Correct Answer: Option 3</option>
            </select>
            <input
              type="text"
              value={quizExpEn}
              onChange={(e) => setQuizExpEn(e.target.value)}
              placeholder="Friendly explanation shown after answering"
              className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300"
            />
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Quiz</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Published Quizzes ({quizzes.length})
            </h2>
            {quizzes.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-slate-500 uppercase">
                    {q.category} · {q.questions.length} Questions
                  </div>
                  <div className="font-bold text-[#0F172A]">{q.title.en}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDeleteQuiz(q.id)}
                  className="p-2 rounded-lg bg-white border border-[#FECACA] text-[#B91C1C] cursor-pointer"
                  aria-label="Delete quiz"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleCreateAnnouncement} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Publish Safety Announcement</h2>
            <input
              type="text"
              required
              value={annTitleEn}
              onChange={(e) => setAnnTitleEn(e.target.value)}
              placeholder="Announcement Title"
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            />
            <textarea
              rows={3}
              required
              value={annMsgEn}
              onChange={(e) => setAnnMsgEn(e.target.value)}
              placeholder="Clear safety advice..."
              className="w-full p-3 rounded-lg border border-slate-300"
            />
            <select
              value={annSeverity}
              onChange={(e) => setAnnSeverity(e.target.value as 'info' | 'warning')}
              className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
            >
              <option value="warning">Warning Alert</option>
              <option value="info">Helpful Tip</option>
            </select>
            <button type="submit" className="min-h-[46px] px-6 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer">
              Publish Announcement
            </button>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Active Announcements</h2>
            {announcements.map((ann: SafetyAnnouncement) => (
              <div key={ann.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                <div>
                  <div className="font-bold text-[#0F172A]">{ann.title.en}</div>
                  <p className="text-sm text-slate-600 mt-1">{ann.message.en}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await apiRequest(`/api/admin/announcements/${ann.id}`, { method: 'DELETE', useAdminToken: true });
                    await refreshCurriculum();
                  }}
                  className="p-2 text-[#B91C1C] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'feedback' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Learner Support Requests & Feedback ({feedbackList.length})
          </h2>
          {feedbackList.length === 0 ? (
            <p className="text-sm text-slate-600">No feedback or support requests submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {feedbackList.map((fb) => (
                <div key={fb.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {fb.userName} · {fb.contact || 'No contact'} · {fb.status.toUpperCase()}
                    </div>
                    <p className="font-medium text-[#0F172A] mt-1">{fb.message}</p>
                  </div>
                  {fb.status === 'open' && (
                    <button
                      type="button"
                      onClick={() => void handleResolveFeedback(fb.id)}
                      className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Mark Resolved</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'translations' && (
        <form onSubmit={handleSaveTranslation} className="bg-white rounded-2xl border border-slate-200 p-6 max-w-xl space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Manage UI Translations</h2>
          <select
            value={trLang}
            onChange={(e) => setTrLang(e.target.value as LanguageCode)}
            className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
          >
            <option value="hi">Hindi (hi)</option>
            <option value="en">English (en)</option>
          </select>
          <select
            value={trKey}
            onChange={(e) => setTrKey(e.target.value)}
            className="w-full min-h-[44px] px-3 rounded-lg border border-slate-300"
          >
            <option value="heroHeading">Hero Main Heading</option>
            <option value="heroSubheading">Hero Supporting Text</option>
            <option value="btnStartLearning">Start Learning Button</option>
            <option value="btnNeedHelpSpeak">Voice Help Button</option>
          </select>
          <input
            type="text"
            required
            value={trVal}
            onChange={(e) => setTrVal(e.target.value)}
            placeholder="Enter updated localized text"
            className="w-full min-h-[44px] px-4 rounded-lg border border-slate-300"
          />
          <button type="submit" className="min-h-[46px] px-6 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer">
            Save Translation
          </button>
        </form>
      )}
    </div>
  );
};
