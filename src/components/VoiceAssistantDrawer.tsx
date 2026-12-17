import React, { useEffect, useState } from 'react';
import { BookOpen, Mic, MicOff, Send, Volume2, X } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { apiRequest } from '../utils/api.ts';
import { isSpeechRecognitionSupported, speakText, startListening } from '../utils/speech.ts';
import { VoiceControls } from './VoiceControls.tsx';

interface VoiceAssistantDrawerProps {
  onOpenLesson: (lessonId: string) => void;
}

interface AssistantResponse {
  answer: string;
  steps: string[];
  recommendedLessonIds: string[];
  source: 'gemini' | 'faq_fallback';
}

const SAMPLE_QUESTIONS = [
  'How do I make a video call?',
  'How can I send money using UPI?',
  'How do I open WhatsApp?',
  'How do I identify a fake message?',
  'How can I increase my phone volume?',
];

export const VoiceAssistantDrawer: React.FC<VoiceAssistantDrawerProps> = ({ onOpenLesson }) => {
  const {
    language,
    speechRate,
    t,
    pickText,
    lessons,
    assistantOpen,
    setAssistantOpen,
    assistantInitialQuestion,
  } = useSaathi();

  const [question, setQuestion] = useState('');
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [reply, setReply] = useState<AssistantResponse | null>(null);

  useEffect(() => {
    if (assistantInitialQuestion) {
      setQuestion(assistantInitialQuestion);
    }
  }, [assistantInitialQuestion]);

  if (!assistantOpen) return null;

  const askQuestion = async (qText: string) => {
    const clean = qText.trim();
    if (!clean) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest<AssistantResponse>('/api/assistant/ask', {
        method: 'POST',
        body: JSON.stringify({ question: clean, language }),
      });
      setReply(res);
      const spoken = `${res.answer} ${res.steps.map((s, i) => `${i + 1}. ${s}`).join(' ')}`;
      speakText(spoken, language, speechRate);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('errorGeneric'));
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceMic = () => {
    if (listening) return;
    setErrorMsg('');
    setListening(true);
    startListening(
      language,
      (transcript) => {
        setQuestion(transcript);
        void askQuestion(transcript);
      },
      (msg) => setErrorMsg(msg),
      () => setListening(false)
    );
  };

  const recLessons = (reply?.recommendedLessonIds || [])
    .map((id) => lessons.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Voice Learning Assistant"
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-100">
              Digital Saathi Voice Assistant
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Speak or type any question in English or Hindi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAssistantOpen(false)}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-300 dark:border-slate-600 flex items-center justify-center text-[#0F172A] dark:text-slate-100 cursor-pointer"
            aria-label="Close Voice Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleVoiceMic}
            className={`min-h-[56px] px-6 py-3 rounded-xl font-semibold text-lg inline-flex items-center justify-center gap-2.5 cursor-pointer ${
              listening ? 'bg-[#B91C1C] text-white' : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
            }`}
          >
            {listening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            <span>{listening ? t('listeningNow') : t('btnNeedHelpSpeak')}</span>
          </button>
          {!isSpeechRecognitionSupported() && (
            <p className="text-xs text-slate-600 dark:text-slate-300 self-center">
              Microphone speech input is unavailable in this browser—please type or tap a question below.
            </p>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void askQuestion(question);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t('assistantPlaceholder')}
            className="flex-1 min-h-[50px] px-4 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-[#0F172A] dark:text-slate-100"
          />
          <button
            type="submit"
            disabled={loading}
            className="min-h-[50px] px-5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? '...' : t('assistantSend')}</span>
          </button>
        </form>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">Tap a common question:</div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => {
                  setQuestion(sq);
                  void askQuestion(sq);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-[#0F172A] dark:text-slate-100 hover:border-[#1E3A8A] dark:hover:border-sky-400 cursor-pointer"
              >
                {sq}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm font-semibold">
            {errorMsg}
          </div>
        )}

        {reply && (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <p className="text-lg font-semibold text-[#0F172A]">{reply.answer}</p>
              <Volume2 className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-1" aria-hidden="true" />
            </div>

            {reply.steps.length > 0 && (
              <ol className="space-y-2">
                {reply.steps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[#0F172A]">
                    <span className="w-6 h-6 rounded-full bg-[#1E3A8A] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            )}

            <VoiceControls
              textToRead={`${reply.answer}. ${reply.steps.map((s, i) => `${i + 1}. ${s}`).join('. ')}`}
              compact
            />

            {recLessons.length > 0 && (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <div className="text-xs font-semibold text-slate-600">Recommended Lessons:</div>
                <div className="flex flex-wrap gap-2">
                  {recLessons.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setAssistantOpen(false);
                        onOpenLesson(l.id);
                      }}
                      className="min-h-[40px] px-4 py-2 rounded-lg bg-white border border-[#1E3A8A] text-[#1E3A8A] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>{pickText(l.title)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
