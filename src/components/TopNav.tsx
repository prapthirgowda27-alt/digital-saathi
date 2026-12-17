import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Mic, Eye, Type, Users, Shield, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.ts';
import { BackgroundPickerDialog } from './BackgroundPicker.tsx';

export type AppView =
  | 'home'
  | 'lessons'
  | 'practice'
  | 'safety'
  | 'quizzes'
  | 'family'
  | 'admin'
  | 'auth'
  | 'upi-demo';

interface TopNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ currentView, onNavigate }) => {
  const {
    language,
    setLanguage,
    textScale,
    setTextScale,
    highContrast,
    setHighContrast,
    effectiveTheme,
    pickText,
    user,
    signOutUser,
    t,
    setAssistantOpen,
  } = useSaathi();

  const [menuOpen, setMenuOpen] = useState(false);
  const [bgPickerOpen, setBgPickerOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const primaryNav: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: t('navHome') },
    { id: 'lessons', label: t('navLessons') },
    { id: 'practice', label: t('navPractice') },
    { id: 'safety', label: t('navSafety') },
    { id: 'quizzes', label: t('navQuizzes') },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="no-print sticky top-0 z-40">
        {/* Crisp Porcelain / Theme-Aware 3-Zone Top Bar */}
        <header className="relative z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 sm:gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E3A8A] dark:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('brandName')}
            </button>

            {/* Zone 2: 5 Clean Single-Line Nav Links with Underline Active State */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
              {primaryNav.map((item) => {
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                      active
                        ? 'text-[#1E3A8A] dark:text-sky-300 border-[#D97706]'
                        : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-[#1E3A8A] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Sign In + Hamburger Menu */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {user ? (
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {user.name.split(' ')[0]}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="min-h-[40px] px-4 sm:px-5 py-2 rounded-lg bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t('navSignIn')}
                </button>
              )}

              {/* Hamburger Menu Icon + Popover */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  data-testid="hamburger-menu-button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label="Toggle Menu"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className={`min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    menuOpen
                      ? 'bg-slate-100 dark:bg-slate-800 border-[#1E3A8A] dark:border-sky-400 text-[#1E3A8A] dark:text-sky-300'
                      : 'border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    aria-label="Main Menu"
                    className="absolute right-0 mt-2 w-72 sm:w-80 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5rem)] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1 z-50"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      data-testid="menu-background-btn"
                      onClick={() => {
                        setMenuOpen(false);
                        setBgPickerOpen(true);
                      }}
                      className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-600 shrink-0 overflow-hidden flex items-center justify-center"
                          style={{ backgroundColor: effectiveTheme.theme.swatchColor }}
                          aria-hidden="true"
                        >
                          {effectiveTheme.theme.imageUrl && !effectiveTheme.isHighContrast ? (
                            <img
                              src={effectiveTheme.theme.imageUrl}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-[#D97706]" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#0F172A] dark:text-slate-100">
                            {t('screenBackgroundLabel')}
                          </div>
                          <div className="text-xs font-medium text-[#1E3A8A] dark:text-sky-300 truncate">
                            {effectiveTheme.isHighContrast
                              ? t('highContrastLabel')
                              : pickText(effectiveTheme.theme.name)}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    </button>

                    <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 my-1 pt-1 space-y-1">
                      {primaryNav.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handleNav(item.id)}
                          className={`w-full text-left min-h-[44px] px-4 py-2 rounded-xl font-semibold cursor-pointer ${
                            currentView === item.id
                              ? 'bg-[#1E3A8A] text-white'
                              : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <div className="border-t border-slate-200 dark:border-slate-700 my-1 pt-1 space-y-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleNav('family')}
                        className="w-full text-left min-h-[44px] px-4 py-2 rounded-xl font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Users className="w-4 h-4 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                        <span>{t('navFamily')}</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleNav('admin')}
                        className="w-full text-left min-h-[44px] px-4 py-2 rounded-xl font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Shield className="w-4 h-4 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                        <span>{t('navAdmin')}</span>
                      </button>
                      {user && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOpen(false);
                            signOutUser();
                          }}
                          className="w-full text-left min-h-[44px] px-4 py-2 rounded-xl font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                        >
                          Logout
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Quiet Accessibility, Language & Quick Voice Strip */}
        <div className="relative z-20 bg-slate-100/95 dark:bg-slate-800/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            {/* Segmented Language Selector */}
            <div className="flex items-center gap-1 p-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === lang.code
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Font Size Scale */}
              <div className="flex items-center gap-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5">
                <Type className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 ml-1.5" aria-hidden="true" />
                {(['normal', 'large', 'xlarge'] as const).map((sz, idx) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTextScale(sz)}
                    aria-pressed={textScale === sz}
                    className={`min-h-[32px] px-2.5 rounded font-semibold text-xs cursor-pointer ${
                      textScale === sz
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {idx === 0 ? 'A' : idx === 1 ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setHighContrast(!highContrast)}
                aria-pressed={highContrast}
                className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  highContrast
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('highContrastLabel')}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNav('family')}
                className="hidden sm:inline-flex min-h-[36px] px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                <span>{t('navFamily')}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="hidden sm:inline-flex min-h-[36px] px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
                <span>{t('navAdmin')}</span>
              </button>

              <button
                type="button"
                onClick={() => setAssistantOpen(true)}
                className="min-h-[36px] px-3.5 py-1 rounded-lg bg-[#D97706] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#B45309] whitespace-nowrap cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('btnNeedHelpSpeak')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <BackgroundPickerDialog open={bgPickerOpen} onClose={() => setBgPickerOpen(false)} />
    </>
  );
};
