import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Home,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { FRAUD_SCENARIOS, GOLDEN_SAFETY_RULES } from '../data/curriculumConnectSafety.ts';
import { VoiceControls } from './VoiceControls.tsx';

interface SafetyCentreProps {
  onGoHome: () => void;
  onOpenLesson: (lessonId: string) => void;
}

export const SafetyCentre: React.FC<SafetyCentreProps> = ({ onGoHome, onOpenLesson }) => {
  const { pickText, lessons, t } = useSaathi();
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});

  const safetyLessons = lessons.filter((l) => l.category === 'safety').sort((a, b) => a.order - b.order);
  const rulesText = GOLDEN_SAFETY_RULES.map((r) => pickText(r)).join(' ');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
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
            Digital Safety & Fraud Awareness Centre
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">
            Learn how to recognize scam calls, fake QR codes, and suspicious messages calmly and safely.
          </p>
        </div>
      </div>

      {/* Emergency Reporting Box */}
      <div className="bg-[#FEF2F2] rounded-2xl border border-[#FECACA] p-6 sm:p-8 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-[#991B1B] font-bold text-lg">
            <PhoneCall className="w-6 h-6" aria-hidden="true" />
            <span>{t('cyberHelplineTitle')}</span>
          </div>
          <p className="text-lg text-[#7F1D1D] leading-relaxed">{t('cyberHelplineDesc')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-white border border-[#FECACA]">
              <div className="text-xs font-semibold text-[#991B1B]">National Helpline (India)</div>
              <div className="font-mono-num text-3xl font-bold text-[#991B1B] mt-1">1930</div>
              <div className="text-xs text-[#7F1D1D] mt-1">Toll-free 24x7 financial fraud helpline</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#FECACA]">
              <div className="text-xs font-semibold text-[#991B1B]">Official Government Portal</div>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-bold text-lg text-[#1E3A8A] hover:underline"
              >
                <span>cybercrime.gov.in</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <div className="text-xs text-[#7F1D1D] mt-1">Ministry of Home Affairs portal</div>
            </div>
          </div>
        </div>

        <VoiceControls textToRead={`${t('cyberHelplineTitle')}. ${t('cyberHelplineDesc')}`} compact />
      </div>

      {/* The 8 Golden Safety Rules */}
      <section className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-7 h-7 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
              The 8 Golden Safety Rules
            </h2>
          </div>
          <VoiceControls textToRead={rulesText} compact label="Listen to All 8 Rules" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOLDEN_SAFETY_RULES.map((rule, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] dark:text-sky-300 shrink-0 mt-1" aria-hidden="true" />
              <span className="text-base sm:text-lg font-medium text-[#0F172A] dark:text-slate-100">
                {pickText(rule)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Fraud-Awareness Scenarios */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-slate-50">
            Interactive Fraud-Awareness Practice Scenarios
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Read or listen to each real-life situation and tap what you think is the safest response.
          </p>
        </div>

        <div className="space-y-6">
          {FRAUD_SCENARIOS.map((scen) => {
            const chosenIdx = selectedChoices[scen.id];
            const chosenChoice = typeof chosenIdx === 'number' ? scen.choices[chosenIdx] : undefined;

            return (
              <div
                key={scen.id}
                className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#B45309] dark:text-amber-300">
                      <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                      <span>{pickText(scen.title)}</span>
                    </div>
                    <p className="text-xl font-semibold text-[#0F172A] dark:text-slate-100">{pickText(scen.situation)}</p>
                  </div>
                  <VoiceControls
                    textToRead={`${pickText(scen.title)}. ${pickText(scen.situation)}`}
                    compact
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {scen.choices.map((choice, idx) => {
                    const isPicked = chosenIdx === idx;
                    let cardStyle =
                      'bg-[var(--bg-subtle)] border-[var(--border-hairline)] text-[#0F172A] dark:text-slate-100 hover:border-[#1E3A8A] dark:hover:border-sky-400';
                    if (isPicked) {
                      cardStyle = choice.isSafe
                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                        : 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedChoices((prev) => ({ ...prev, [scen.id]: idx }))}
                        className={`text-left p-5 rounded-xl border-2 font-medium transition-colors cursor-pointer ${cardStyle}`}
                      >
                        <div className="text-sm font-bold mb-1">Option {idx + 1}</div>
                        <div className="text-base">{pickText(choice.text)}</div>
                      </button>
                    );
                  })}
                </div>

                {chosenChoice && (
                  <div
                    className={`p-5 rounded-xl border flex items-start gap-3 ${
                      chosenChoice.isSafe
                        ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                        : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                    }`}
                  >
                    {chosenChoice.isSafe ? (
                      <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="text-base sm:text-lg font-medium">
                      {pickText(chosenChoice.feedback)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* All 12 Safety Topics */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
          All 12 Fraud Topics Explained Simply
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {safetyLessons.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => onOpenLesson(l.id)}
              className="text-left p-5 rounded-xl bg-[var(--bg-surface)] backdrop-blur-sm border border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400 transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[#B45309] dark:text-amber-300">Safety Lesson {l.order}</div>
              <div className="font-display text-lg font-bold text-[#0F172A] dark:text-slate-100 mt-1">
                {pickText(l.title)}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2">{pickText(l.summary)}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
