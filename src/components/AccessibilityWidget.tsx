import { useEffect, useState } from 'react';
import { Eye, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface A11yPrefs {
  fontScale: 1 | 1.125 | 1.25;
  highContrast: boolean;
  easyRead: boolean;
  reducedMotion: boolean;
}

const STORAGE_KEY = 'nvx_a11y_prefs_v1';

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 1,
  highContrast: false,
  easyRead: false,
  reducedMotion: false,
};

function applyPrefs(prefs: A11yPrefs) {
  const root = document.documentElement;
  root.style.setProperty('--nvx-font-scale', String(prefs.fontScale));
  root.classList.toggle('nvx-high-contrast', prefs.highContrast);
  root.classList.toggle('nvx-easy-read', prefs.easyRead);
  root.classList.toggle('nvx-reduced-motion', prefs.reducedMotion);
}

export function AccessibilityWidget() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [isOpen, setIsOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PREFS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PREFS;
  });

  useEffect(() => {
    applyPrefs(prefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  const handleReset = () => {
    setPrefs(DEFAULT_PREFS);
  };

  const scaleOptions: { label: string; value: A11yPrefs['fontScale']; sizeClass: string }[] = [
    { label: 'A', value: 1, sizeClass: 'text-xs' },
    { label: 'A+', value: 1.125, sizeClass: 'text-sm' },
    { label: 'A++', value: 1.25, sizeClass: 'text-base' },
  ];

  return (
    <div className="fixed bottom-3 sm:bottom-6 left-3 sm:left-6 z-[9998] font-sans select-none">
      {isOpen && (
        <div
          role="dialog"
          aria-label={isEn ? 'Accessibility options' : 'Opciones de accesibilidad'}
          className="mb-3 w-72 max-w-[calc(100vw-2rem)] nvx-panel nvx-brackets rounded-sm p-4 shadow-[0_12px_40px_rgba(0,0,0,0.92)] space-y-4"
        >
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFE066]">
              {isEn ? 'Accessibility' : 'Accesibilidad'}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={isEn ? 'Close accessibility menu' : 'Cerrar menú de accesibilidad'}
              className="text-zinc-300 hover:text-white p-1 rounded-sm cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-mono text-zinc-300">
              {isEn ? 'Text size' : 'Tamaño de texto'}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {scaleOptions.map((opt) => {
                const active = prefs.fontScale === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPrefs((p) => ({ ...p, fontScale: opt.value }))}
                    className={`px-2 py-2 rounded-sm font-mono font-bold transition-colors cursor-pointer ${opt.sizeClass} ${
                      active
                        ? 'bg-[#C5A059] text-black'
                        : 'border border-zinc-700 text-zinc-200 hover:border-[#C5A059]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 text-sm text-zinc-200">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span>{isEn ? 'High contrast' : 'Alto contraste'}</span>
              <input
                type="checkbox"
                checked={prefs.highContrast}
                onChange={(e) => setPrefs((p) => ({ ...p, highContrast: e.target.checked }))}
                className="w-4 h-4 accent-[#C5A059] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span>{isEn ? 'Easy reading' : 'Lectura simple'}</span>
              <input
                type="checkbox"
                checked={prefs.easyRead}
                onChange={(e) => setPrefs((p) => ({ ...p, easyRead: e.target.checked }))}
                className="w-4 h-4 accent-[#C5A059] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span>{isEn ? 'Reduce motion' : 'Reducir animaciones'}</span>
              <input
                type="checkbox"
                checked={prefs.reducedMotion}
                onChange={(e) => setPrefs((p) => ({ ...p, reducedMotion: e.target.checked }))}
                className="w-4 h-4 accent-[#C5A059] cursor-pointer"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-sm border border-zinc-700 hover:border-[#C5A059] text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>{isEn ? 'Reset settings' : 'Restablecer'}</span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isEn ? 'Open accessibility options' : 'Abrir opciones de accesibilidad'}
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-sm bg-[#0c0c14]/95 hover:bg-[#C5A059] border border-[#C5A059]/75 text-[#FFE066] hover:text-black font-mono text-xs font-bold uppercase tracking-wider shadow-[0_8px_28px_rgba(0,0,0,0.85)] transition-colors cursor-pointer"
      >
        <Eye size={15} />
        <span className="hidden sm:inline">{isEn ? 'Accessibility' : 'Accesibilidad'}</span>
        <span className="sm:hidden">Aa</span>
      </button>
    </div>
  );
}
