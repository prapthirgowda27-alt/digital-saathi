import React, { useEffect } from 'react';
import { CheckCircle2, Image as ImageIcon, Moon, Sun, X } from 'lucide-react';
import { useSaathi } from '../context/SaathiContext.tsx';
import { BACKGROUND_THEMES, type BackgroundTheme } from '../utils/backgrounds.ts';

interface BackgroundGalleryGridProps {
  onSelected?: () => void;
  compact?: boolean;
}

export const BackgroundGalleryGrid: React.FC<BackgroundGalleryGridProps> = ({
  onSelected,
  compact = false,
}) => {
  const { backgroundTheme, setBackgroundTheme, highContrast, pickText, t } = useSaathi();

  const tints = BACKGROUND_THEMES.filter((b) => b.category === 'tint');
  const scenics = BACKGROUND_THEMES.filter((b) => b.category === 'scenic');

  const renderCard = (bg: BackgroundTheme) => {
    const active = !highContrast && backgroundTheme === bg.id;
    return (
      <button
        key={bg.id}
        type="button"
        aria-pressed={active}
        onClick={() => {
          setBackgroundTheme(bg.id);
          onSelected?.();
        }}
        className={`group text-left rounded-xl border-2 transition-all overflow-hidden cursor-pointer flex flex-col ${
          active
            ? 'border-[#D97706] ring-2 ring-[#D97706]/30 bg-white dark:bg-slate-800'
            : 'border-slate-200 dark:border-slate-700 hover:border-[#1E3A8A] dark:hover:border-sky-400 bg-white dark:bg-slate-800/90'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden border-b border-slate-200 dark:border-slate-700 ${
            compact ? 'h-16' : 'h-24'
          }`}
          style={{ backgroundColor: bg.swatchColor }}
        >
          {bg.imageUrl ? (
            <img
              src={bg.imageUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {bg.isDark ? (
                <Moon className="w-6 h-6 text-amber-300" aria-hidden="true" />
              ) : (
                <Sun className="w-6 h-6 text-slate-500/70" aria-hidden="true" />
              )}
            </div>
          )}

          {active && (
            <span
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-sm"
              aria-hidden="true"
            >
              <CheckCircle2 className="w-4 h-4" />
            </span>
          )}
        </div>

        <div className="p-3.5 flex-1 flex flex-col justify-between">
          <div className="font-display font-bold text-sm sm:text-base text-[#0F172A] dark:text-slate-100">
            {pickText(bg.name)}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
            {pickText(bg.description)}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {highContrast && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-sm font-medium">
          {t('bgHighContrastNote')}
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
          <Sun className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <span>{t('bgTintGroup')}</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {tints.map(renderCard)}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#1E3A8A] dark:text-sky-300" aria-hidden="true" />
          <span>{t('bgScenicGroup')}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {scenics.map(renderCard)}
        </div>
      </div>
    </div>
  );
};

interface BackgroundPickerDialogProps {
  open: boolean;
  onClose: () => void;
}

export const BackgroundPickerDialog: React.FC<BackgroundPickerDialogProps> = ({
  open,
  onClose,
}) => {
  const { t } = useSaathi();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('secBackgrounds')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-slate-100">
              {t('secBackgrounds')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {t('secBackgroundsDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] rounded-lg border border-slate-300 dark:border-slate-600 flex items-center justify-center text-[#0F172A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            aria-label="Close Background Picker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BackgroundGalleryGrid compact />

        <div className="flex justify-end pt-2 border-t border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
