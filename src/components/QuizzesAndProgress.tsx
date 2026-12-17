import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Home,
  Printer,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { BADGE_DEFINITIONS } from '../data/quizzesData.ts';
import type { LocalizedText, Quiz } from '../types.ts';
import { apiRequest } from '../utils/api.ts';
import { speakText } from '../utils/speech.ts';

interface QuizzesAndProgressProps {
  onGoHome: () => void;
}

interface GradedQuizResult {
  quizId: string;
  score: number;
  total: number;
  results: Array<{
    questionId: string;
    selectedIndex: number;
    correctIndex: number;
    isCorrect: boolean;
    explanation: LocalizedText;
  }>;
}

export const QuizzesAndProgress: React.FC<QuizzesAndProgressProps> = ({ onGoHome }) => {
  const {
    language,
    speechRate,
    t,
    pickText,
    quizzes,
    lessons,
    completedLessons,
    badges,
    quizScores,
    learnerName,
    user,
    setUser,
    recordGuestQuizScore,
  } = useSaathi();

  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [gradedResult, setGradedResult] = useState<GradedQuizResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [certName, setCertName] = useState(learnerName || 'Valued Learner');

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setAnswers({});
    setGradedResult(null);
  };

  const handleSubmitQuiz = async () => {
    if (!activeQuiz) return;
    setSubmitting(true);
    try {
      const answerArr = activeQuiz.questions.map((_, i) =>
        typeof answers[i] === 'number' ? answers[i] : -1
      );
      const res = await apiRequest<GradedQuizResult & { user?: typeof user }>('/api/quizzes/submit', {
        method: 'POST',
        body: JSON.stringify({ quizId: activeQuiz.id, answers: answerArr }),
      });
      setGradedResult(res);
      if (res.user) {
        setUser(res.user);
      } else {
        recordGuestQuizScore(activeQuiz.id, res.score, res.total);
      }
    } catch {
      let score = 0;
      const results = activeQuiz.questions.map((q, i) => {
        const sel = typeof answers[i] === 'number' ? answers[i] : -1;
        const ok = sel === q.correctIndex;
        if (ok) score += 1;
        return {
          questionId: q.id,
          selectedIndex: sel,
          correctIndex: q.correctIndex,
          isCorrect: ok,
          explanation: q.explanation,
        };
      });
      setGradedResult({ quizId: activeQuiz.id, score, total: activeQuiz.questions.length, results });
      recordGuestQuizScore(activeQuiz.id, score, activeQuiz.questions.length);
    } finally {
      setSubmitting(false);
    }
  };

  if (activeQuiz) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <button
          type="button"
          onClick={() => setActiveQuiz(null)}
          className="min-h-[44px] px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 font-semibold text-[#0F172A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          ← Back to Quizzes & Progress
        </button>

        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
              {pickText(activeQuiz.title)}
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-1">{pickText(activeQuiz.description)}</p>
          </div>

          <div className="space-y-6">
            {activeQuiz.questions.map((q, qIdx) => {
              const opts = q.options[language] || q.options.en;
              const graded = gradedResult?.results[qIdx];
              const speechLine = `${pickText(q.question)}. ${opts
                .map((o, i) => `Option ${i + 1}: ${o}`)
                .join('. ')}`;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-slate-100">
                      {qIdx + 1}. {pickText(q.question)}
                    </h2>
                    <button
                      type="button"
                      onClick={() => speakText(speechLine, language, speechRate)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#1E3A8A] dark:text-sky-300 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>Listen</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {opts.map((optText, oIdx) => {
                      const picked = answers[qIdx] === oIdx;
                      let btnStyle =
                        'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[#0F172A] dark:text-slate-100 hover:border-[#1E3A8A] dark:hover:border-sky-400';
                      if (graded) {
                        if (oIdx === graded.correctIndex) {
                          btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-semibold';
                        } else if (picked && !graded.isCorrect) {
                          btnStyle = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                        }
                      } else if (picked) {
                        btnStyle = 'bg-[#1E3A8A] border-[#1E3A8A] text-white font-semibold';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={Boolean(gradedResult)}
                          onClick={() => setAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                          className={`w-full text-left min-h-[48px] px-4 py-3 rounded-xl border-2 transition-colors cursor-pointer ${btnStyle}`}
                        >
                          {optText}
                        </button>
                      );
                    })}
                  </div>

                  {graded && (
                    <div
                      className={`p-4 rounded-xl flex items-start gap-2.5 text-sm sm:text-base ${
                        graded.isCorrect
                          ? 'bg-[#ECFDF5] text-[#047857]'
                          : 'bg-[#FEF9C3] text-[#713F12]'
                      }`}
                    >
                      {graded.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span>{pickText(graded.explanation)}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!gradedResult ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleSubmitQuiz()}
              className="min-h-[52px] px-8 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-lg cursor-pointer"
            >
              {submitting ? 'Checking...' : 'Check My Answers'}
            </button>
          ) : (
            <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-display text-2xl font-bold text-[#047857]">
                  Wonderful Effort! Score: {gradedResult.score} / {gradedResult.total}
                </div>
                <p className="text-[#065F46] mt-1">
                  Learning is all about practice. You can repeat this quiz anytime!
                </p>
              </div>
              <button
                type="button"
                onClick={() => startQuiz(activeQuiz)}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Repeat Quiz</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <div className="no-print">
        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-sm font-semibold text-[#0F172A] dark:text-slate-100 inline-flex items-center gap-2 mb-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{t('backHome')}</span>
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-slate-50">
          Quizzes, Badges & Completion Certificate
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">
          Friendly knowledge checks with audio reading—take your time and repeat anytime.
        </p>
      </div>

      {/* Quizzes Grid */}
      <section className="no-print grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {quizzes.map((quiz) => {
          const prev = quizScores[quiz.id];
          return (
            <div
              key={quiz.id}
              className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="text-sm font-semibold text-[#B45309] dark:text-amber-300">
                  {quiz.questions.length} Questions · Audio Supported
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F172A] dark:text-slate-100 mt-1">
                  {pickText(quiz.title)}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm">{pickText(quiz.description)}</p>
                {prev && (
                  <p className="mt-3 text-sm font-semibold text-[#047857] dark:text-emerald-400">
                    Last Score: {prev.score} / {prev.total}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => startQuiz(quiz)}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
              >
                {prev ? 'Practice Again' : 'Start Friendly Quiz'}
              </button>
            </div>
          );
        })}
      </section>

      {/* Achievement Badges */}
      <section className="no-print bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
          Your Achievement Badges ({badges.length} / {Object.keys(BADGE_DEFINITIONS).length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(BADGE_DEFINITIONS).map(([id, info]) => {
            const unlocked = badges.includes(id);
            return (
              <div
                key={id}
                className={`p-5 rounded-xl border ${
                  unlocked
                    ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
                    : 'bg-[var(--bg-subtle)] border-[var(--border-hairline)] text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  <Award className="w-5 h-5" aria-hidden="true" />
                  <span>{pickText(info.title)}</span>
                </div>
                <p className="text-sm mt-1.5">{pickText(info.description)}</p>
                <div className="text-xs font-semibold mt-2">
                  {unlocked ? 'Unlocked' : 'Keep learning to unlock'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Printable Completion Certificate */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
              {t('certificateTitle')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Enter your name and print or save your Digital Saathi certificate as a PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={certName}
              onChange={(e) => setCertName(e.target.value)}
              placeholder="Name on Certificate"
              className="min-h-[44px] px-4 rounded-lg border border-slate-300 dark:border-slate-600 bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100"
            />
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t('printCertificate')}</span>
            </button>
          </div>
        </div>

        <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border-4 border-[#1E3A8A] dark:border-sky-400 p-8 sm:p-12 text-center space-y-5">
          <div className="text-sm font-bold tracking-widest uppercase text-[#B45309] dark:text-amber-300">
            {t('brandName')} · Digital Literacy Portal
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-slate-50">
            {t('certificateTitle')}
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-300">This warmly recognizes</p>
          <div className="font-display text-3xl font-bold text-[#1E3A8A] dark:text-sky-300 border-b-2 border-[var(--border-hairline)] inline-block px-8 pb-2">
            {certName || 'Valued Learner'}
          </div>
          <p className="text-base sm:text-lg text-[#0F172A] dark:text-slate-100 max-w-2xl mx-auto">
            for learning smartphone skills, safe digital habits, and online confidence with patience and curiosity.
          </p>
          <div className="flex flex-wrap justify-center gap-8 pt-4 text-sm text-slate-600 dark:text-slate-300">
            <div>
              Lessons Completed:{' '}
              <strong className="text-[#0F172A] dark:text-slate-100 font-mono-num">
                {completedLessons.length} / {lessons.length}
              </strong>
            </div>
            <div>
              Badges Earned:{' '}
              <strong className="text-[#0F172A] dark:text-slate-100 font-mono-num">{badges.length}</strong>
            </div>
            <div>
              Date:{' '}
              <strong className="text-[#0F172A] dark:text-slate-100">
                {new Date().toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
