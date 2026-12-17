import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Home,
  Lock,
  Mic,
  Phone,
  QrCode,
  RotateCcw,
  Search,
  Send,
  ShieldAlert,
  UserPlus,
  Video,
} from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { VoiceControls } from './VoiceControls.tsx';

interface PracticeCentreProps {
  initialPracticeId?: string | null;
  onOpenUpiDemo: () => void;
  onGoHome: () => void;
}

interface PracticeDef {
  id: string;
  title: string;
  goal: string;
}

const PRACTICE_LIST: PracticeDef[] = [
  { id: 'practice-call', title: '1. Making a Phone Call', goal: 'Dial 9876543210 or pick "Son Rajesh" and tap Call.' },
  { id: 'practice-contact', title: '2. Saving a Contact', goal: 'Type a name and 10-digit number, then tap Save Contact.' },
  { id: 'practice-sms', title: '3. Sending an SMS Message', goal: 'Choose a contact, type a friendly message, and tap Send.' },
  { id: 'practice-voice-note', title: '4. Sending a WhatsApp Voice Note', goal: 'Tap Start Recording, speak or wait 2 seconds, then tap Send Voice Note.' },
  { id: 'practice-video-call', title: '5. Making a Video Call', goal: 'Open Family Chat and tap the Video Camera button.' },
  { id: 'practice-youtube', title: '6. Searching for a YouTube Video', goal: 'Type or choose a topic (like "Morning Bhajans") and tap Search.' },
  { id: 'practice-qr', title: '7. Scanning a Sample QR Code', goal: 'Align the sample QR code inside the frame and verify the shop name.' },
  { id: 'practice-upi', title: '8. Completing a Simulated UPI Payment', goal: 'Practice scanning, confirming recipient, and entering DEMO PIN 1234.' },
  { id: 'practice-suspicious', title: '9. Identifying Suspicious Messages', goal: 'Sort sample SMS messages into Safe or Suspicious Scam.' },
  { id: 'practice-website', title: '10. Recognizing Fake Websites', goal: 'Inspect sample website addresses and choose the genuine one.' },
];

export const PracticeCentre: React.FC<PracticeCentreProps> = ({
  initialPracticeId,
  onOpenUpiDemo,
  onGoHome,
}) => {
  const { t } = useSaathi();
  const [activeId, setActiveId] = useState<string>(initialPracticeId || 'practice-call');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'hint'; text: string } | null>(null);

  const [dialedNumber, setDialedNumber] = useState('');
  const [callingActive, setCallingActive] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [smsText, setSmsText] = useState('');
  const [voiceRecording, setVoiceRecording] = useState<'idle' | 'recording' | 'recorded'>('idle');
  const [videoCallConnected, setVideoCallConnected] = useState(false);
  const [ytQuery, setYtQuery] = useState('');
  const [ytResultsShown, setYtResultsShown] = useState(false);
  const [qrScanned, setQrScanned] = useState(false);
  const [msgChoices, setMsgChoices] = useState<Record<number, string>>({});
  const [siteChosen, setSiteChosen] = useState<number | null>(null);

  const selectPractice = (id: string) => {
    setActiveId(id);
    setFeedback(null);
    setDialedNumber('');
    setCallingActive(false);
    setContactName('');
    setContactPhone('');
    setSmsText('');
    setVoiceRecording('idle');
    setVideoCallConnected(false);
    setYtQuery('');
    setYtResultsShown(false);
    setQrScanned(false);
    setMsgChoices({});
    setSiteChosen(null);
  };

  const activeDef = PRACTICE_LIST.find((p) => p.id === activeId) || PRACTICE_LIST[0];

  const succeed = (msg = 'Excellent! You completed this step successfully.') => {
    setFeedback({ type: 'success', text: msg });
  };

  const hint = (msg: string) => {
    setFeedback({ type: 'hint', text: msg });
  };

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
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-slate-50">
            Interactive Practice Centre
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-1">
            Practice safely at your own pace—nothing here makes real calls, sends real messages, or touches real money.
          </p>
        </div>
      </div>

      {/* Practice Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PRACTICE_LIST.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectPractice(item.id)}
              className={`text-left p-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[var(--bg-surface)] text-[#0F172A] dark:text-slate-100 border-[var(--border-hairline)] hover:border-[#1E3A8A] dark:hover:border-sky-400'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[400px] rounded-3xl border-4 border-[#0F172A] bg-white overflow-hidden shadow-sm">
            <div className="px-5 py-3 bg-[#1E3A8A] text-white text-xs font-semibold flex items-center justify-between">
              <span>SIMULATED PRACTICE PHONE</span>
              <span>SAFE SANDBOX</span>
            </div>

            <div className="p-5 min-h-[440px] flex flex-col justify-between space-y-4">
              {activeId === 'practice-call' && (
                <div className="space-y-4">
                  {callingActive ? (
                    <div className="text-center space-y-6 py-8">
                      <div className="w-20 h-20 rounded-full bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center mx-auto">
                        <Phone className="w-10 h-10" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-bold text-xl text-[#0F172A]">
                          {dialedNumber || 'Son Rajesh (Demo)'}
                        </div>
                        <div className="text-sm text-[#1E3A8A] mt-1">Simulated Call Connected</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCallingActive(false);
                          succeed('Excellent! You started and ended a simulated phone call safely.');
                        }}
                        className="min-h-[52px] px-8 py-3 rounded-full bg-[#B91C1C] text-white font-bold cursor-pointer"
                      >
                        End Call (Red Button)
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center font-mono-num text-2xl font-bold min-h-[54px] text-[#0F172A]">
                        {dialedNumber || 'Enter Number'}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', 'Del'].map((k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() =>
                              k === 'Del'
                                ? setDialedNumber((d) => d.slice(0, -1))
                                : setDialedNumber((d) => (d.length < 10 ? d + k : d))
                            }
                            className="min-h-[46px] rounded-lg bg-slate-100 font-bold text-lg text-[#0F172A] cursor-pointer"
                          >
                            {k}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (dialedNumber.length < 10) {
                              hint('Let us try tapping a full 10-digit number (for example 9876543210) or tap "Fill Demo".');
                              return;
                            }
                            setCallingActive(true);
                          }}
                          className="flex-1 min-h-[48px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
                        >
                          Call Now
                        </button>
                        <button
                          type="button"
                          onClick={() => setDialedNumber('9876543210')}
                          className="px-4 min-h-[48px] rounded-xl bg-slate-100 border border-slate-300 text-sm font-semibold text-[#0F172A] cursor-pointer"
                        >
                          Fill Demo
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {activeId === 'practice-contact' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-bold text-lg text-[#0F172A]">
                    <UserPlus className="w-5 h-5 text-[#1E3A8A]" aria-hidden="true" />
                    <span>New Contact (Practice)</span>
                  </div>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Name (e.g., Daughter Priya)"
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 bg-slate-50"
                  />
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="10-digit Phone Number"
                    className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 bg-slate-50"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (contactName.trim().length < 2) {
                        hint('Please type a clear contact name first, such as "Daughter Priya".');
                        return;
                      }
                      if (contactPhone.replace(/\D/g, '').length < 10) {
                        hint('Please enter a 10-digit phone number before saving.');
                        return;
                      }
                      succeed(`Excellent! "${contactName.trim()}" is saved in this practice phonebook.`);
                    }}
                    className="w-full min-h-[50px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
                  >
                    Save Contact
                  </button>
                </div>
              )}

              {activeId === 'practice-sms' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-slate-100 text-sm font-semibold text-[#0F172A]">
                    To: Son Rajesh (Demo Contact)
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                    Sample chat: "Hi Appa/Amma, did you reach home safely?"
                  </div>
                  <textarea
                    rows={3}
                    value={smsText}
                    onChange={(e) => setSmsText(e.target.value)}
                    placeholder="Type a short reply (e.g., Yes I reached safely)"
                    className="w-full p-3 rounded-xl border border-slate-300 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (smsText.trim().length < 2) {
                        hint('Type a short greeting in the message box first, then tap Send SMS.');
                        return;
                      }
                      succeed('Excellent! You sent your practice SMS message.');
                    }}
                    className="w-full min-h-[50px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send SMS</span>
                  </button>
                </div>
              )}

              {activeId === 'practice-voice-note' && (
                <div className="space-y-5">
                  <div className="p-3 rounded-xl bg-[#EFF6FF] text-[#1E3A8A] font-semibold">
                    WhatsApp Practice Chat · Granddaughter Ananya
                  </div>
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-4">
                    <Mic className="w-12 h-12 text-[#1E3A8A] mx-auto" aria-hidden="true" />
                    <p className="text-sm text-slate-600">
                      {voiceRecording === 'idle' && 'Tap the button below to practice recording a voice note.'}
                      {voiceRecording === 'recording' && 'Recording your voice message... Tap Stop when done.'}
                      {voiceRecording === 'recorded' && 'Voice note recorded (0:04)! Tap Send Voice Note.'}
                    </p>
                    {voiceRecording === 'idle' && (
                      <button
                        type="button"
                        onClick={() => setVoiceRecording('recording')}
                        className="w-full min-h-[50px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
                      >
                        Start Recording Voice Note
                      </button>
                    )}
                    {voiceRecording === 'recording' && (
                      <button
                        type="button"
                        onClick={() => setVoiceRecording('recorded')}
                        className="w-full min-h-[50px] rounded-xl bg-[#B91C1C] text-white font-semibold cursor-pointer"
                      >
                        Stop Recording
                      </button>
                    )}
                    {voiceRecording === 'recorded' && (
                      <button
                        type="button"
                        onClick={() => {
                          setVoiceRecording('idle');
                          succeed('Excellent! You recorded and sent a practice WhatsApp voice message.');
                        }}
                        className="w-full min-h-[50px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold cursor-pointer"
                      >
                        Send Voice Note
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeId === 'practice-video-call' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-[#EFF6FF] text-[#1E3A8A] font-semibold flex items-center justify-between">
                    <span>Family Chat</span>
                    <button
                      type="button"
                      onClick={() => {
                        setVideoCallConnected(true);
                        succeed('Excellent! You started a simulated video call. Tap End Button when finished.');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1E3A8A] text-white text-sm inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Video className="w-4 h-4" aria-hidden="true" />
                      <span>Video Call</span>
                    </button>
                  </div>

                  {videoCallConnected ? (
                    <div className="p-6 rounded-2xl bg-[#0F172A] text-white text-center space-y-4">
                      <Video className="w-12 h-12 mx-auto text-[#FBBF24]" aria-hidden="true" />
                      <div className="font-bold text-lg">Video Call Connected (Demo)</div>
                      <p className="text-sm text-slate-300">Smiling family face appears here!</p>
                      <button
                        type="button"
                        onClick={() => setVideoCallConnected(false)}
                        className="min-h-[44px] px-6 py-2 rounded-full bg-[#B91C1C] text-white font-semibold cursor-pointer"
                      >
                        End Video Call
                      </button>
                    </div>
                  ) : (
                    <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center text-slate-600">
                      Tap the <strong>Video Call</strong> camera button at the top right above!
                    </div>
                  )}
                </div>
              )}

              {activeId === 'practice-youtube' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ytQuery}
                      onChange={(e) => setYtQuery(e.target.value)}
                      placeholder="Search videos (e.g., Bhajans)"
                      className="flex-1 min-h-[46px] px-3 rounded-xl border border-slate-300"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (ytQuery.trim().length < 2) {
                          hint('Type a topic like "Bhajans" or "Gardening" first, or tap a quick suggestion below.');
                          return;
                        }
                        setYtResultsShown(true);
                        succeed(`Excellent! You searched YouTube safely for "${ytQuery.trim()}".`);
                      }}
                      className="min-h-[46px] px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Search className="w-4 h-4" aria-hidden="true" />
                      <span>Search</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Morning Bhajans', 'Simple Yoga for Seniors', 'Healthy Recipes'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setYtQuery(s)}
                        className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-[#0F172A] cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {ytResultsShown && (
                    <div className="space-y-2 pt-2">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold">
                        Result 1: {ytQuery} – Peaceful Beginner Guide (Demo)
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold">
                        Result 2: {ytQuery} – Step-by-Step Collection (Demo)
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeId === 'practice-qr' && (
                <div className="space-y-4 text-center">
                  <div className="mx-auto w-48 h-48 rounded-2xl border-4 border-dashed border-[#1E3A8A] bg-slate-50 flex flex-col items-center justify-center p-4">
                    <QrCode className="w-24 h-24 text-[#0F172A]" aria-hidden="true" />
                    <span className="text-xs font-semibold mt-2 text-[#1E3A8A]">Sample Shop QR</span>
                  </div>
                  {!qrScanned ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQrScanned(true);
                        succeed('Excellent! You scanned the sample QR code and verified "Annapurna Vegetables (DEMO)".');
                      }}
                      className="w-full min-h-[50px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
                    >
                      Scan Sample QR Code
                    </button>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold">
                      Verified Shop: Annapurna Vegetables (DEMO)
                    </div>
                  )}
                </div>
              )}

              {activeId === 'practice-upi' && (
                <div className="space-y-5 text-center py-6">
                  <ShieldAlert className="w-14 h-14 text-[#1E3A8A] mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    Full Simulated UPI Practice (DEMO)
                  </h3>
                  <p className="text-sm text-slate-600">
                    Launch our interactive BHIM, Google Pay, PhonePe & Paytm simulator with fictional shops and demo PIN 1234.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenUpiDemo}
                    className="w-full min-h-[52px] rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold cursor-pointer"
                  >
                    Open Full UPI Simulator (DEMO)
                  </button>
                </div>
              )}

              {activeId === 'practice-suspicious' && (
                <div className="space-y-3">
                  {[
                    {
                      text: 'SMS: "Congratulations! You won ₹50 Lakh lottery. Click bit.ly/win-free-cash & enter UPI PIN."',
                      isScam: true,
                    },
                    {
                      text: 'SMS from Bank: "Your A/C XX1234 is Credited with ₹2,000 pension."',
                      isScam: false,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <p className="text-sm font-medium text-[#0F172A]">{item.text}</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setMsgChoices((p) => ({ ...p, [idx]: 'safe' }));
                            if (!item.isScam) {
                              succeed('Excellent! A bank credit alert with no suspicious link is normal.');
                            } else {
                              hint('Careful! Any message promising a lottery prize and asking for your UPI PIN is a scam.');
                            }
                          }}
                          className={`flex-1 min-h-[38px] rounded-lg text-xs font-bold cursor-pointer ${
                            msgChoices[idx] === 'safe' ? 'bg-[#1E3A8A] text-white' : 'bg-white border border-slate-300'
                          }`}
                        >
                          Safe Message
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMsgChoices((p) => ({ ...p, [idx]: 'scam' }));
                            if (item.isScam) {
                              succeed('Excellent! You spotted the fake lottery scam message!');
                            } else {
                              hint('Look closer: this is just an informational bank credit alert without any link or PIN request.');
                            }
                          }}
                          className={`flex-1 min-h-[38px] rounded-lg text-xs font-bold cursor-pointer ${
                            msgChoices[idx] === 'scam' ? 'bg-[#B91C1C] text-white' : 'bg-white border border-slate-300'
                          }`}
                        >
                          Suspicious Scam
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeId === 'practice-website' && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Tap the GENUINE official Government of India website below:
                  </p>
                  {[
                    { url: 'https://www.digilocker.gov.in', genuine: true },
                    { url: 'http://free-gov-bonus-login.xyz/kyc', genuine: false },
                    { url: 'http://digilocker-prize-claim.top', genuine: false },
                  ].map((site, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSiteChosen(idx);
                        if (site.genuine) {
                          succeed('Excellent! Official Indian government portals use https:// and end in .gov.in or .nic.in.');
                        } else {
                          hint('Careful! Look at the ending (.xyz or .top) and missing "https://". Official portals end in .gov.in.');
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border font-mono-num text-xs flex items-center gap-2 cursor-pointer ${
                        siteChosen === idx
                          ? site.genuine
                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                            : 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]'
                          : 'bg-slate-50 border-slate-200 text-[#0F172A]'
                      }`}
                    >
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{site.url}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => selectPractice(activeId)}
                  className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Exercise</span>
                </button>
                <span>Practice Only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[var(--bg-surface)] backdrop-blur-sm rounded-2xl border border-[var(--border-hairline)] p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-50">{activeDef.title}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">{activeDef.goal}</p>
            <VoiceControls textToRead={`${activeDef.title}. ${activeDef.goal}`} compact />
          </div>

          {feedback && (
            <div
              className={`p-6 rounded-2xl border flex items-start gap-3 ${
                feedback.type === 'success'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                  : 'bg-[#FEF9C3] border-[#FDE047] text-[#713F12]'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="text-lg font-semibold">{feedback.text}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
