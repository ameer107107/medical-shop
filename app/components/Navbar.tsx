"use client";
import LanguageSwitcher from './LanguageSwitcher'; 
import styles from '../styles/Navbar.module.css';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi'; 

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'ar';
  const direction = currentLang === 'ar' ? 'rtl' : 'ltr';

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={styles.nav} style={{ direction }}>
      <div className={styles.logo}>AH</div>

      <div className={styles.menuIcon} onClick={toggleMenu}>
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>

      
      <div className={`${styles.links} ${menuOpen ? styles.active : ''}`}>
        <Link href="/" className={styles.link} onClick={() => setMenuOpen(false)}>{t('nav.home')}</Link>
        <Link href="/About" className={styles.link} onClick={() => setMenuOpen(false)}>{t('nav.about')}</Link>
        <Link href="/products" className={styles.link} onClick={() => setMenuOpen(false)}>{t('nav.products')}</Link>
        <Link href="/Contact" className={styles.link} onClick={() => setMenuOpen(false)}>{t('nav.contact')}</Link>
        <LanguageSwitcher className={styles.link} />
      </div>
    </nav>
  );
}
