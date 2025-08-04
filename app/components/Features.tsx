'use client';

import styles from '../styles/Features.module.css';
import { useTranslation } from 'react-i18next';

export default function Features() {
  const { t } = useTranslation();

  return (
    <section className={styles.features}>
      <div>🚚 {t('features.shipping')}</div>
      <div>🛡️ {t('features.quality')}</div>
      <div>🎧 {t('features.support')}</div>
    </section>
  );
}
