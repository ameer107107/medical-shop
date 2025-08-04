"use client";
import styles from '../styles/WhyChooseUs.module.css';
import { useTranslation } from 'react-i18next';

export default function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>
      <h2>{t('whyChooseUs.title')}</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>✔ {t('whyChooseUs.highQuality.title')}</h3>
          <p>{t('whyChooseUs.highQuality.description')}</p>
        </div>
        <div className={styles.card}>
          <h3>🚚 {t('whyChooseUs.fastDelivery.title')}</h3>
          <p>{t('whyChooseUs.fastDelivery.description')}</p>
        </div>
        <div className={styles.card}>
          <h3>📦 {t('whyChooseUs.securePackaging.title')}</h3>
          <p>{t('whyChooseUs.securePackaging.description')}</p>
        </div>
        <div className={styles.card}>
          <h3>🛡 {t('whyChooseUs.warranty.title')}</h3>
          <p>{t('whyChooseUs.warranty.description')}</p>
        </div>
      </div>
    </section>
  );
}
