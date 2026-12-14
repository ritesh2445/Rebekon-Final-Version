import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, Search, ChevronDown } from 'lucide-react';

export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
  shortCode: string;
  rtl?: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', shortCode: 'EN' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', shortCode: 'ES' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', shortCode: 'FR' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', shortCode: 'DE' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', shortCode: 'PT' },
  { code: 'it', label: 'Italian', nativeLabel: 'Italiano', shortCode: 'IT' },
  { code: 'nl', label: 'Dutch', nativeLabel: 'Nederlands', shortCode: 'NL' },
  { code: 'ru', label: 'Russian', nativeLabel: 'Русский', shortCode: 'RU' },
  { code: 'uk', label: 'Ukrainian', nativeLabel: 'Українська', shortCode: 'UK' },
  { code: 'pl', label: 'Polish', nativeLabel: 'Polski', shortCode: 'PL' },
  { code: 'tr', label: 'Turkish', nativeLabel: 'Türkçe', shortCode: 'TR' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', shortCode: 'AR', rtl: true },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', shortCode: 'FA', rtl: true },
  { code: 'he', label: 'Hebrew', nativeLabel: 'עברית', shortCode: 'HE', rtl: true },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', shortCode: 'HI' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', shortCode: 'BN' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', shortCode: 'TA' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', shortCode: 'TE' },
  { code: 'ur', label: 'Urdu', nativeLabel: 'اردو', shortCode: 'UR', rtl: true },
  { code: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ', shortCode: 'PA' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文', shortCode: 'ZH' },
  { code: 'zh-TW', label: 'Chinese (Traditional)', nativeLabel: '繁體中文', shortCode: 'TW' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語', shortCode: 'JA' },
  { code: 'ko', label: 'Korean', nativeLabel: '한국어', shortCode: 'KO' },
  { code: 'vi', label: 'Vietnamese', nativeLabel: 'Tiếng Việt', shortCode: 'VI' },
  { code: 'th', label: 'Thai', nativeLabel: 'ไทย', shortCode: 'TH' },
  { code: 'id', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia', shortCode: 'ID' },
  { code: 'tl', label: 'Filipino / Tagalog', nativeLabel: 'Tagalog', shortCode: 'TL' },
  { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili', shortCode: 'SW' },
];

const STORAGE_KEY = 'rebekon_preferred_lang';

function setGoogTransCookie(langCode: string) {
  const host = window.location.hostname;
  if (langCode === 'en') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
    return;
  }
  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (host && host !== 'localhost' && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
  }
}

function getCookieLang(): string {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  if (match && match[1]) return match[1];
  try {
    return localStorage.getItem(STORAGE_KEY) || 'en';
  } catch {
    return 'en';
  }
}

function applyTranslationAttributes(langCode: string) {
  const html = document.documentElement;
  if (langCode === 'en') {
    delete html.dataset.translated;
    html.dataset.langCode = 'en';
    html.lang = 'en';
  } else {
    html.dataset.translated = 'true';
    html.dataset.langCode = langCode;
    html.lang = langCode;
  }
}

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [currentLang, setCurrentLang] = useState<string>(() => getCookieLang());
  const containerRef = useRef<HTMLDivElement>(null);

  const activeOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) ?? SUPPORTED_LANGUAGES[0];

  const filteredLanguages = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(
      (l) =>
        l.label.toLowerCase().includes(q) ||
        l.nativeLabel.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [search]);

  // Keep attributes synced & scrub any Google-injected top offset or banner
  useEffect(() => {
    applyTranslationAttributes(currentLang);

    const scrubGoogleChrome = () => {
      if (document.body && document.body.style.top && document.body.style.top !== '0px') {
        document.body.style.top = '0px';
      }
      if (document.documentElement.classList.contains('translated-ltr') ||
          document.documentElement.classList.contains('translated-rtl')) {
        document.documentElement.dataset.translated = 'true';
      }
    };

    scrubGoogleChrome();
    const observer = new MutationObserver(scrubGoogleChrome);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['style'],
        childList: true,
      });
    }
    return () => observer.disconnect();
  }, [currentLang]);

  // Apply saved non-English language once Google Translate widget finishes loading
  useEffect(() => {
    const saved = getCookieLang();
    if (saved && saved !== 'en') {
      applyTranslationAttributes(saved);
      let attempts = 0;
      const timer = setInterval(() => {
        attempts += 1;
        const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
        if (select) {
          if (select.value !== saved) {
            select.value = saved;
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          clearInterval(timer);
        } else if (attempts > 25) {
          clearInterval(timer);
        }
      }, 250);
      return () => clearInterval(timer);
    }
  }, []);

  // Outside click & Escape handling
  useEffect(() => {
    if (!open) {
      setSearch('');
      return;
    }
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelectLanguage = (code: string) => {
    setOpen(false);
    setCurrentLang(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // safe fallback
    }
    setGoogTransCookie(code);
    applyTranslationAttributes(code);

    const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');

    if (code === 'en') {
      if (select) {
        select.value = 'en';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      // If page was previously mutated by Google Translate, reload cleanly for pure English DOM
      if (
        document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl')
      ) {
        window.location.reload();
      }
      return;
    }

    if (select) {
      select.value = code;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      // Wait briefly for external translate script if still initializing, then trigger
      let tries = 0;
      const waitTimer = setInterval(() => {
        tries += 1;
        const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
        if (combo) {
          combo.value = code;
          combo.dispatchEvent(new Event('change', { bubbles: true }));
          clearInterval(waitTimer);
        } else if (tries >= 16) {
          clearInterval(waitTimer);
        }
      }, 200);
    }
  };

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Select site language"
        className={`inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer ${
          compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#009FE3] shrink-0" />
        <span className="font-mono">{activeOption.shortCode}</span>
        <ChevronDown
          className={`w-3 h-3 text-[#E2EEFA] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#EB008B]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full mt-3 w-72 sm:w-80 rounded-2xl bg-[#0F172A] border border-white/15 shadow-2xl overflow-hidden z-[80] text-white overscroll-contain"
          >
            <div className="p-3 border-b border-white/10 space-y-2.5 bg-[#0B1221]">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.2em]">
                <span className="text-[#009FE3]">Select Language</span>
                <span className="text-[#EB008B]">{SUPPORTED_LANGUAGES.length} Languages</span>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#009FE3] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter language..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white placeholder:text-[#E2EEFA]/60 focus:outline-none focus:border-[#EB008B]"
                />
              </div>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="max-h-72 overflow-y-auto overscroll-contain p-1.5 divide-y divide-white/5"
            >
              {filteredLanguages.length === 0 ? (
                <div className="py-6 text-center text-xs text-[#E2EEFA]">
                  No language found
                </div>
              ) : (
                filteredLanguages.map((lang) => {
                  const isActive = lang.code === currentLang;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelectLanguage(lang.code)}
                      className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#009FE3]/25 to-[#EB008B]/25 text-white'
                          : 'hover:bg-white/10 text-[#E2EEFA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-white truncate">
                          {lang.nativeLabel}
                        </div>
                        <div className="text-[11px] text-[#009FE3] truncate">
                          {lang.label}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/10 text-white">
                          {lang.shortCode}
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 text-[#EB008B]" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
