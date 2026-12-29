import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Language, LANGUAGE_OPTIONS, SiteContent, TRANSLATIONS } from '../data/translations';

const STORAGE_KEY = 'shegola_language';

const VALID_CODES = new Set<string>(LANGUAGE_OPTIONS.map((opt) => opt.code));

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: SiteContent;
  playingId: string | null;
  noticeForId: string | null;
  noticeText: string | null;
  speak: (id: string, text: string) => void;
  stop: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function pickVoice(voices: SpeechSynthesisVoice[], lang: Language): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;

  const meta = LANGUAGE_OPTIONS.find((opt) => opt.code === lang);
  if (!meta) return null;

  const exact = meta.speechLang.toLowerCase();
  const prefix = meta.code.toLowerCase();

  return (
    voices.find((v) => v.lang.toLowerCase() === exact) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-`)) ||
    voices.find((v) => v.lang.toLowerCase() === prefix) ||
    voices.find((v) => v.name.toLowerCase().includes(meta.voiceMatch)) ||
    null
  );
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved && VALID_CODES.has(saved) ? (saved as Language) : 'en';
  });

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [noticeForId, setNoticeForId] = useState<string | null>(null);
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const ttsSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    if (!ttsSupported) return;

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [ttsSupported]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const stop = useCallback(() => {
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setPlayingId(null);
  }, [ttsSupported]);

  const setLanguage = useCallback(
    (next: Language) => {
      stop();
      setNoticeForId(null);
      setNoticeText(null);
      setLanguageState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in private browsing modes
      }
    },
    [stop]
  );

  const speak = useCallback(
    (id: string, text: string) => {
      const content = TRANSLATIONS[language];
      const meta = LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];
      setNoticeForId(null);
      setNoticeText(null);

      if (playingId === id) {
        stop();
        return;
      }

      if (!ttsSupported) {
        setNoticeForId(id);
        setNoticeText(content.audio.unsupported);
        return;
      }

      window.speechSynthesis.cancel();

      const voices =
        voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const matchedVoice = pickVoice(voices, language);

      if (!matchedVoice) {
        setNoticeForId(id);
        setNoticeText(content.audio.noVoice);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = matchedVoice;
      utterance.lang = matchedVoice.lang || meta.speechLang;
      utterance.rate = language === 'en' ? 0.96 : 0.92;
      utterance.pitch = 1;

      utterance.onend = () => {
        if (utteranceRef.current === utterance) {
          setPlayingId(null);
          utteranceRef.current = null;
        }
      };

      utterance.onerror = () => {
        if (utteranceRef.current === utterance) {
          setPlayingId(null);
          utteranceRef.current = null;
        }
      };

      utteranceRef.current = utterance;
      setPlayingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [language, playingId, stop, ttsSupported]
  );

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
    playingId,
    noticeForId,
    noticeText,
    speak,
    stop,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
