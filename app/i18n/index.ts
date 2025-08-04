// app/i18n.ts
'use client';

import i18n from 'i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

if (!i18n.isInitialized) {
  i18n
    .use(HttpBackend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: 'ar',
      supportedLngs: ['en', 'ar'],
      debug: false,
      detection: {
        order: ['cookie', 'localStorage', 'navigator', 'htmlTag'],
        caches: ['cookie'],
      },
      backend: {
        loadPath: '/locales/{{lng}}/translation.json',
      },
      react: {
        useSuspense: false,
      },
    });
}

export default i18n;
