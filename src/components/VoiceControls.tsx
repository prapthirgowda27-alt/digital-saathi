import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, RotateCcw, Gauge } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import {
  pauseSpeech,
  resumeSpeech,
  speakText,
  stopSpeech,
  type SpeechState,
} from '../utils/speech.ts';

interface VoiceControlsProps {
  textToRead: string;
  compact?: boolean;
  label?: string;
}

export const VoiceControls: React.FC<VoiceControlsProps> = ({
  textToRead,
  compact = false,
  label,
}) => {
  const { language, speechRate, setSpeechRate, t } = useSaathi();
  const [state, setState] = useState<SpeechState>('idle');

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [textToRead, language]);

  const handlePlayOrResume = () => {
    if (state === 'paused') {
      resumeSpeech(setState);
    } else {
      speakText(textToRead, language, speechRate, setState);
    }
  };

  const handleReplay = () => {
    speakText(textToRead, language, speechRate, setState);
  };

  const isSlow = speechRate <= 0.78;
  const toggleSpeed = () => {
    const nextRate = isSlow ? 0.94 : 0.72;
    setSpeechRate(nextRate);
    if (state === 'speaking') {
      speakText(textToRead, language, nextRate, setState);
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        compact ? '' : 'p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
      }`}
      role="group"
      aria-label={label || t('playAudio')}
    >
      {state === 'speaking' ? (
        <button
          type="button"
          onClick={() => pauseSpeech(setState)}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-semibold hover:bg-[#172554] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Pause className="w-5 h-5" aria-hidden="true" />
          <span>{t('pauseAudio')}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePlayOrResume}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-semibold hover:bg-[#172554] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {state === 'paused' ? (
            <Play className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Volume2 className="w-5 h-5" aria-hidden="true" />
          )}
          <span>{label || t('playAudio')}</span>
        </button>
      )}

      <button
        type="button"
        onClick={handleReplay}
        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        <span>{compact ? t('replayAudio') : t('repeatInstructions')}</span>
      </button>

      <button
        type="button"
        onClick={toggleSpeed}
        aria-pressed={isSlow}
        className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          isSlow
            ? 'bg-[#D97706] text-white border-[#D97706]'
            : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
        }`}
      >
        <Gauge className="w-4 h-4" aria-hidden="true" />
        <span>{isSlow ? t('normalSpeech') : t('slowerSpeech')}</span>
      </button>
    </div>
  );
};
