import React, { useState } from 'react';
import { SaathiProvider, useSaathi } from './context/SaathiContext.tsx';
import { TopNav, type AppView } from './components/TopNav.tsx';
import { HomePage } from './components/HomePage.tsx';
import { LessonsExplorer } from './components/LessonsExplorer.tsx';
import { UpiSimulator } from './components/UpiSimulator.tsx';
import { SafetyCentre } from './components/SafetyCentre.tsx';
import { PracticeCentre } from './components/PracticeCentre.tsx';
import { QuizzesAndProgress } from './components/QuizzesAndProgress.tsx';
import { AuthView } from './components/AuthView.tsx';
import { FamilySupportView } from './components/FamilySupportView.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { VoiceAssistantDrawer } from './components/VoiceAssistantDrawer.tsx';
import type { ModuleCategoryId } from './types.ts';

const PortalShell: React.FC = () => {
  const { lessons, t, effectiveTheme } = useSaathi();

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedCategory, setSelectedCategory] = useState<ModuleCategoryId>('smartphone');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedPracticeId, setSelectedPracticeId] = useState<string | null>(null);

  const navigate = (view: AppView) => {
    setCurrentView(view);
    if (view !== 'lessons') setSelectedLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategory = (cat: ModuleCategoryId) => {
    setSelectedCategory(cat);
    setSelectedLessonId(null);
    setCurrentView('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (lessonId: string) => {
    const found = lessons.find((l) => l.id === lessonId);
    if (found) setSelectedCategory(found.category);
    setSelectedLessonId(lessonId);
    setCurrentView('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPractice = (practiceId: string) => {
    setSelectedPracticeId(practiceId);
    setCurrentView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {effectiveTheme.showScenicImage && effectiveTheme.theme.imageUrl && (
        <div
          className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
          data-testid="scenic-background-layer"
        >
          <img
            src={effectiveTheme.theme.imageUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          {effectiveTheme.theme.scrimGradient && (
            <div
              className="absolute inset-0"
              style={{ background: effectiveTheme.theme.scrimGradient }}
            />
          )}
        </div>
      )}

      <div className="relative z-10 min-h-screen flex flex-col">
        <TopNav currentView={currentView} onNavigate={navigate} />

        <main className="flex-1">
          {currentView === 'home' && (
            <HomePage
              onNavigate={navigate}
              onOpenCategory={openCategory}
              onOpenLesson={openLesson}
            />
          )}

          {currentView === 'lessons' && (
            <LessonsExplorer
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setSelectedLessonId(null);
              }}
              selectedLessonId={selectedLessonId}
              onSelectLesson={setSelectedLessonId}
              onOpenPractice={openPractice}
              onOpenUpiDemo={() => navigate('upi-demo')}
              onGoHome={() => navigate('home')}
            />
          )}

          {currentView === 'upi-demo' && (
            <UpiSimulator onBack={() => openCategory('upi')} />
          )}

          {currentView === 'safety' && (
            <SafetyCentre onGoHome={() => navigate('home')} onOpenLesson={openLesson} />
          )}

          {currentView === 'practice' && (
            <PracticeCentre
              initialPracticeId={selectedPracticeId}
              onOpenUpiDemo={() => navigate('upi-demo')}
              onGoHome={() => navigate('home')}
            />
          )}

          {currentView === 'quizzes' && (
            <QuizzesAndProgress onGoHome={() => navigate('home')} />
          )}

          {currentView === 'auth' && (
            <AuthView onGoHome={() => navigate('home')} onOpenLesson={openLesson} />
          )}

          {currentView === 'family' && (
            <FamilySupportView
              onGoHome={() => navigate('home')}
              onGoAuth={() => navigate('auth')}
              onOpenLesson={openLesson}
            />
          )}

          {currentView === 'admin' && (
            <AdminDashboard onGoHome={() => navigate('home')} />
          )}
        </main>

        <footer className="no-print bg-[var(--bg-surface)] backdrop-blur-md border-t border-[var(--border-hairline)] mt-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-slate-600 dark:text-slate-300">
            <div className="space-y-1">
              <div className="font-display font-bold text-base text-[#1E3A8A] dark:text-sky-300">
                {t('brandName')}
              </div>
              <p>
                Patient, voice-guided digital literacy for everyone. Never enter real UPI PINs, OTPs, or banking passwords anywhere online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-medium">
              <button type="button" onClick={() => navigate('lessons')} className="hover:text-[#1E3A8A] dark:hover:text-sky-300 cursor-pointer">
                {t('navLessons')}
              </button>
              <button type="button" onClick={() => navigate('upi-demo')} className="hover:text-[#1E3A8A] dark:hover:text-sky-300 cursor-pointer">
                UPI Demo
              </button>
              <button type="button" onClick={() => navigate('safety')} className="hover:text-[#1E3A8A] dark:hover:text-sky-300 cursor-pointer">
                Cyber Helpline 1930
              </button>
              <button type="button" onClick={() => navigate('family')} className="hover:text-[#1E3A8A] dark:hover:text-sky-300 cursor-pointer">
                {t('navFamily')}
              </button>
              <button type="button" onClick={() => navigate('admin')} className="hover:text-[#1E3A8A] dark:hover:text-sky-300 cursor-pointer">
                {t('navAdmin')}
              </button>
            </div>
          </div>
        </footer>

        <VoiceAssistantDrawer onOpenLesson={openLesson} />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <SaathiProvider>
      <PortalShell />
    </SaathiProvider>
  );
}
