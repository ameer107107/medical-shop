'use client';

import { useTranslation } from 'react-i18next';
import styles from '../styles/Footer.module.css';
import React from 'react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <p>© 2025 {t('title')}. {t('rights')}</p>
    </footer>
  );
}
