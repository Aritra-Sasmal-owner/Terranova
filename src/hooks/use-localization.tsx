"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import en from '@/lib/locales/en.json';
import bn from '@/lib/locales/bn.json';
import pa from '@/lib/locales/pa.json';
import { set } from 'zod';

type Language = 'en' | 'bn' | 'pa';

const translations: Record<Language, any> = { en, bn, pa };

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, options?: Record<string, string | number>) => string;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('terranova-language') as Language | null;
    if (savedLanguage && ['en', 'bn', 'pa'].includes(savedLanguage)) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('terranova-language', lang);
    setLanguageState(lang);
  };

  const t = (key: string, options?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let text = translations[language];
    try {
      for (const k of keys) {
        text = text[k];
      }
      if (typeof text !== 'string') {
        return key;
      }
    } catch (error) {
      return key; // Return key if translation not found
    }

    if (options) {
      Object.keys(options).forEach(optKey => {
        text = text.replace(`{{${optKey}}}`, String(options[optKey]));
      });
    }

    return text;
  };

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization() {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LanguageProvider');
  }
  return context;
}
