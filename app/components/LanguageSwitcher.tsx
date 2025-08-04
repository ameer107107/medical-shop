'use client';
import { useTranslation } from 'react-i18next';


interface LanguageSwitcherProps {
    className?: string;
  }
export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  const toggleLang = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);

    
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
      document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    }
  };

  return (
    <button onClick={toggleLang}  className={className}>
      {i18n.language === 'ar' ? 'English' : 'العربية'}
    </button>
  );
}
