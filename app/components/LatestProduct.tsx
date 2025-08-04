
"use client";
import styles from '../styles/LatestProduct.module.css';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

export default function LatestProduct() {
  const { t } = useTranslation();

  return (
    <section className={styles.latest}>
      <div className={styles.content}>
        <h2>{t('latestProduct.title')}</h2>
        <p>{t('latestProduct.description')}</p>
      </div>
      <div className={styles.image}>
        <Image src="/ww.jpeg" alt={t('latestProduct.imageAlt')} width={200} height={200} />
      </div>
    </section>
  );
}
