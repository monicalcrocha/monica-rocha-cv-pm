import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ui } from '@/data/ui';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('pm-language') || 'pt'; } catch { return 'pt'; }
  });
  useEffect(() => {
    try { localStorage.setItem('pm-language', language); } catch { /* storage unavailable */ }
    document.documentElement.lang = language === 'pt' ? 'pt-PT' : 'en-GB';
  }, [language]);
  const value = useMemo(() => {
    // tx: read a bilingual { pt, en } value (plain strings pass through).
    const tx = v => (v && typeof v === 'object' && !Array.isArray(v) && 'pt' in v ? v[language] : v);
    return { language, setLanguage, t: ui[language], tx };
  }, [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
