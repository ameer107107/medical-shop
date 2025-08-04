'use client';

import { useEffect } from 'react';
import i18n from '../i18n';
import { useTranslation } from 'react-i18next';

export default function DirectionProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return <>{children}</>;
}