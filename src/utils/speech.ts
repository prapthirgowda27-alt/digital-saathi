import type { LanguageCode } from '../types.ts';

export type SpeechState = 'idle' | 'speaking' | 'paused';

const LANG_LOCALES: Record<LanguageCode, string[]> = {
  hi: ['hi-IN', 'hi'],
  en: ['en-IN', 'en-GB', 'en-US', 'en'],
};

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

function pickVoice(lang: LanguageCode): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  const candidates = LANG_LOCALES[lang];
  for (const tag of candidates) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(tag.toLowerCase().split('-')[0]));
    if (prefix) return prefix;
  }
  return null;
}

export function speakText(
  text: string,
  lang: LanguageCode,
  rate = 0.92,
  onStateChange?: (state: SpeechState) => void
): void {
  if (!isSpeechSynthesisSupported()) {
    onStateChange?.('idle');
    return;
  }
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LANG_LOCALES[lang][0];
  utterance.rate = Math.max(0.55, Math.min(1.2, rate));
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;

  utterance.onstart = () => onStateChange?.('speaking');
  utterance.onpause = () => onStateChange?.('paused');
  utterance.onresume = () => onStateChange?.('speaking');
  utterance.onend = () => onStateChange?.('idle');
  utterance.onerror = () => onStateChange?.('idle');

  window.speechSynthesis.speak(utterance);
}

export function pauseSpeech(onStateChange?: (state: SpeechState) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.pause();
    onStateChange?.('paused');
  }
}

export function resumeSpeech(onStateChange?: (state: SpeechState) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
    onStateChange?.('speaking');
  }
}

export function stopSpeech(onStateChange?: (state: SpeechState) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
  onStateChange?.('idle');
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function startListening(
  lang: LanguageCode,
  onResult: (transcript: string) => void,
  onError: (msg: string) => void,
  onEnd: () => void
): (() => void) | null {
  if (!isSpeechRecognitionSupported()) {
    onError('Voice microphone is not supported in this browser. Please type your question below.');
    onEnd();
    return null;
  }
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) {
    onEnd();
    return null;
  }
  const recognition = new Ctor();
  recognition.lang = LANG_LOCALES[lang][0];
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const first = event.results?.[0]?.[0]?.transcript;
    if (first) onResult(first);
  };
  recognition.onerror = () => {
    onError('Could not hear clearly. Please tap the microphone again or type your question.');
  };
  recognition.onend = () => {
    onEnd();
  };

  recognition.start();
  return () => recognition.stop();
}
