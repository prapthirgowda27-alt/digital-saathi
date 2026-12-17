import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  QrCode,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { VoiceControls } from './VoiceControls.tsx';

interface UpiSimulatorProps {
  onBack: () => void;
}

type UpiAppBrand = 'BHIM' | 'Google Pay' | 'PhonePe' | 'Paytm';
type SimStep = 'home' | 'scan' | 'contacts' | 'amount' | 'pin' | 'result';

interface DemoRecipient {
  id: string;
  name: string;
  upiId: string;
  category: string;
}

const DEMO_RECIPIENTS: DemoRecipient[] = [
  { id: 'r1', name: 'Annapurna Vegetables (DEMO)', upiId: 'annapurna.demo@okaxis', category: 'Local Market Stall' },
  { id: 'r2', name: 'Lakshmi Medical Store (DEMO)', upiId: 'lakshmi.med@okicici', category: 'Pharmacy' },
  { id: 'r3', name: 'Ramesh Kirana Shop (DEMO)', upiId: 'ramesh.kirana@oksbi', category: 'Grocery' },
];

const APP_STYLES: Record<UpiAppBrand, { primary: string; label: string; scanText: string }> = {
  BHIM: { primary: '#1E3A8A', label: 'BHIM (NPCI Guide)', scanText: 'Scan & Pay (DEMO)' },
  'Google Pay': { primary: '#1D4ED8', label: 'Google Pay Guide', scanText: 'Scan any QR code (DEMO)' },
  PhonePe: { primary: '#5B21B6', label: 'PhonePe Guide', scanText: 'Scan any QR (DEMO)' },
  Paytm: { primary: '#0369A1', label: 'Paytm Guide', scanText: 'Scan & Pay (DEMO)' },
};

export const UpiSimulator: React.FC<UpiSimulatorProps> = ({ onBack }) => {
  const { t } = useSaathi();

  const [appBrand, setAppBrand] = useState<UpiAppBrand>('BHIM');
  const [step, setStep] = useState<SimStep>('home');
  const [recipient, setRecipient] = useState<DemoRecipient>(DEMO_RECIPIENTS[0]);
  const [amount, setAmount] = useState('150');
  const [demoPin, setDemoPin] = useState('');
  const [simulateOutcome, setSimulateOutcome] = useState<'success' | 'failed'>('success');
  const [pinWarning, setPinWarning] = useState('');

  const brandStyle = APP_STYLES[appBrand];

  const resetSimulator = () => {
    setStep('home');
    setDemoPin('');
    setPinWarning('');
  };

  const handleConfirmPin = () => {
    if (demoPin.length !== 4) {
      setPinWarning('Please enter the 4-digit DEMO code 1234 using the keypad.');
      return;
    }
    setPinWarning('');
    setStep('result');
  };

  const currentGuidance = (() => {
    switch (step) {
      case 'home':
        return 'Welcome to the Safe UPI Practice Screen. Choose "Scan QR Code" or "Pay Fictional Contact" to practice without using any real money.';
      case 'scan':
        return 'Point the sample scanner at the fictional Annapurna Vegetables QR code and tap "QR Scanned".';
      case 'contacts':
        return 'Choose one of the fictional shops below to practice sending a demo payment.';
      case 'amount':
        return `Always check the recipient name (${recipient.name}) and the exact Rupee amount carefully before proceeding.`;
      case 'pin':
        return 'In this DEMO only, tap 1 2 3 4 on the keypad. Never enter your real bank UPI PIN on any website!';
      case 'result':
        return simulateOutcome === 'success'
          ? 'Excellent! Your DEMO payment succeeded. Always look for the checkmark and bank SMS.'
          : 'This is a simulated DEMO failure screen. In real life, do not pay twice immediately—wait calmly and check your bank SMS.';
    }
  })();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-lg bg-[var(--bg-surface)] border border-slate-300 dark:border-slate-600 text-[#0F172A] dark:text-slate-100 font-semibold inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Lessons</span>
        </button>

        <div className="text-sm font-bold text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-4 py-2 rounded-lg">
          {t('demoNotice')}
        </div>
      </div>

      {/* App Switcher */}
      <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">
            Simulated UPI Payment Practice (DEMO)
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            Try how popular Indian UPI apps look and work using fictional shops and fictional amounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['BHIM', 'Google Pay', 'PhonePe', 'Paytm'] as UpiAppBrand[]).map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setAppBrand(brand)}
              className={`min-h-[42px] px-4 py-2 rounded-lg font-semibold text-sm cursor-pointer ${
                appBrand === brand
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100 border border-[var(--border-hairline)]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[390px] rounded-3xl border-4 border-[#0F172A] bg-white overflow-hidden shadow-sm">
            <div
              className="px-5 py-3 text-white flex items-center justify-between text-sm font-semibold"
              style={{ backgroundColor: brandStyle.primary }}
            >
              <span>{brandStyle.label}</span>
              <span className="bg-white/20 px-2 py-0.5 rounded text-xs">DEMO ONLY</span>
            </div>

            <div className="p-5 min-h-[470px] flex flex-col justify-between">
              {step === 'home' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-xs font-semibold text-slate-600">DEMO Practice Balance</div>
                    <div className="font-mono-num text-2xl font-bold text-[#1E3A8A] mt-1">
                      ₹5,000.00 (Fictional)
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('scan')}
                      className="min-h-[60px] p-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 cursor-pointer"
                      style={{ backgroundColor: brandStyle.primary }}
                    >
                      <QrCode className="w-6 h-6" aria-hidden="true" />
                      <span>{brandStyle.scanText}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep('contacts')}
                      className="min-h-[56px] p-4 rounded-xl bg-slate-100 border border-slate-300 text-[#0F172A] font-semibold text-base cursor-pointer hover:bg-slate-200"
                    >
                      Pay Fictional Shop / Contact (DEMO)
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-sm text-[#1E3A8A]">
                    <strong>Safety Reminder:</strong> A UPI PIN is ONLY used to send money, never to receive money.
                  </div>
                </div>
              )}

              {step === 'scan' && (
                <div className="space-y-5 text-center">
                  <div className="font-semibold text-lg text-[#0F172A]">
                    Sample QR Scanner (DEMO)
                  </div>
                  <div className="mx-auto w-56 h-56 rounded-2xl border-4 border-dashed border-[#1E3A8A] bg-slate-50 flex flex-col items-center justify-center p-4 gap-3">
                    <QrCode className="w-28 h-28 text-[#0F172A]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#1E3A8A]">
                      Annapurna Vegetables (DEMO)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRecipient(DEMO_RECIPIENTS[0]);
                      setStep('amount');
                    }}
                    className="w-full min-h-[52px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-lg cursor-pointer"
                  >
                    Simulate QR Scan Complete
                  </button>
                </div>
              )}

              {step === 'contacts' && (
                <div className="space-y-3">
                  <div className="font-semibold text-lg text-[#0F172A] mb-2">
                    Select Fictional Recipient (DEMO)
                  </div>
                  {DEMO_RECIPIENTS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        setRecipient(r);
                        setStep('amount');
                      }}
                      className="w-full text-left p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#1E3A8A] cursor-pointer"
                    >
                      <div className="font-bold text-[#0F172A]">{r.name}</div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {r.upiId} · {r.category}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {step === 'amount' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs text-slate-500">Paying to (DEMO Recipient)</div>
                    <div className="font-bold text-lg text-[#0F172A]">{recipient.name}</div>
                    <div className="text-xs text-slate-500">{recipient.upiId}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Enter Fictional Amount (₹)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="2000"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full min-h-[56px] px-4 text-2xl font-mono-num font-bold rounded-xl border border-slate-300 bg-white text-[#0F172A]"
                    />
                    <div className="flex gap-2 mt-2">
                      {['50', '150', '500'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAmount(preset)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-sm font-semibold cursor-pointer"
                        >
                          ₹{preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FEF9C3] border border-[#FDE047] text-sm text-[#713F12] flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Verify: You are paying <strong>₹{amount || '0'}</strong> to{' '}
                      <strong>{recipient.name}</strong>.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!amount || Number(amount) <= 0) return;
                      setDemoPin('');
                      setStep('pin');
                    }}
                    className="w-full min-h-[52px] rounded-xl text-white font-semibold text-lg cursor-pointer"
                    style={{ backgroundColor: brandStyle.primary }}
                  >
                    Proceed to Pay ₹{amount || '0'} (DEMO)
                  </button>
                </div>
              )}

              {step === 'pin' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs font-bold text-[#991B1B]">
                    DEMO PIN ONLY: Enter 1234. NEVER enter your real UPI PIN!
                  </div>

                  <div className="text-center">
                    <div className="text-sm text-slate-600">
                      Paying ₹{amount} to {recipient.name}
                    </div>
                    <div className="mt-3 flex justify-center gap-3">
                      {[0, 1, 2, 3].map((idx) => (
                        <div
                          key={idx}
                          className="w-12 h-12 rounded-xl border-2 border-[#1E3A8A] flex items-center justify-center text-2xl font-bold text-[#0F172A]"
                        >
                          {demoPin[idx] ? '•' : ''}
                        </div>
                      ))}
                    </div>
                    {pinWarning && (
                      <p className="text-xs text-[#B91C1C] font-semibold mt-2">{pinWarning}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'OK'].map(
                      (key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            if (key === 'Clear') {
                              setDemoPin('');
                            } else if (key === 'OK') {
                              handleConfirmPin();
                            } else if (demoPin.length < 4) {
                              setDemoPin((p) => p + key);
                            }
                          }}
                          className={`min-h-[46px] rounded-lg font-bold text-lg cursor-pointer ${
                            key === 'OK'
                              ? 'bg-[#1E3A8A] text-white'
                              : 'bg-slate-100 text-[#0F172A] border border-slate-200'
                          }`}
                        >
                          {key}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {step === 'result' && (
                <div className="space-y-5 text-center my-auto">
                  {simulateOutcome === 'success' ? (
                    <>
                      <CheckCircle2 className="w-16 h-16 text-[#047857] mx-auto" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-bold text-[#047857] uppercase">
                          DEMO PAYMENT SUCCESSFUL
                        </div>
                        <div className="font-mono-num text-3xl font-bold text-[#0F172A] mt-1">
                          ₹{amount}.00
                        </div>
                        <div className="text-sm text-slate-600 mt-1">
                          Paid to {recipient.name} (Simulated)
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#047857]">
                        Demo Ref ID: DEMO-987654 · No real money moved.
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-16 h-16 text-[#B91C1C] mx-auto" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-bold text-[#B91C1C] uppercase">
                          DEMO PAYMENT FAILED (SIMULATION)
                        </div>
                        <div className="font-mono-num text-2xl font-bold text-[#0F172A] mt-1">
                          ₹{amount}.00
                        </div>
                        <div className="text-sm text-slate-600 mt-2">
                          Bank server busy (simulated). Do not pay twice immediately—wait 15 minutes and check your bank SMS.
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={resetSimulator}
                    className="w-full min-h-[48px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Practice Again</span>
                  </button>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={resetSimulator}
                  className="font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  Reset Demo Screen
                </button>
                <span>Simulated · No Real Bank</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 space-y-4">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-[#0F172A] dark:text-slate-50">
              <ShieldCheck className="w-6 h-6 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
              <span>Guided Step Explanation</span>
            </div>
            <p className="text-lg text-[#0F172A] dark:text-slate-100 leading-relaxed">{currentGuidance}</p>
            <VoiceControls textToRead={currentGuidance} compact />
          </div>

          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A] dark:text-slate-50">
              Practice Outcome Mode
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Toggle between a successful receipt and a simulated failed payment so you learn how to stay calm in both situations.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSimulateOutcome('success')}
                className={`min-h-[44px] px-4 py-2 rounded-lg font-semibold text-sm cursor-pointer ${
                  simulateOutcome === 'success'
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100 border border-[var(--border-hairline)]'
                }`}
              >
                Simulate Success Screen
              </button>
              <button
                type="button"
                onClick={() => setSimulateOutcome('failed')}
                className={`min-h-[44px] px-4 py-2 rounded-lg font-semibold text-sm cursor-pointer ${
                  simulateOutcome === 'failed'
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-[var(--bg-subtle)] text-[#0F172A] dark:text-slate-100 border border-[var(--border-hairline)]'
                }`}
              >
                Simulate Failed Payment Screen
              </button>
            </div>
          </div>

          <div className="bg-[#FEF2F2] rounded-2xl border border-[#FECACA] p-6 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#991B1B]">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              <span>Important UPI Safety Rules</span>
            </div>
            <ul className="text-sm text-[#7F1D1D] space-y-1.5 list-disc pl-5">
              <li>Never enter your real UPI PIN into this or any learning website.</li>
              <li>A UPI PIN is ONLY needed to send money—never to receive money.</li>
              <li>Always confirm the receiver’s name and Rupee amount before typing your PIN.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
