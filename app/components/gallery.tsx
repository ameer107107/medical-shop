
"use client";
import styles from '../styles/Gallery.module.css';
import Image from "next/image";
import { useTranslation } from 'react-i18next';

export default function Gallery() {
  const { t } = useTranslation();

  return (
    <section className={styles.gallery}>
      <h2>{t('gallery.title')}</h2>
      <div className={styles.images}>
        <Image src="/n.jpeg" alt={t('gallery.medicalStoreAlt')} width={300} height={200} />
        <Image src="/s.jpeg" alt={t('gallery.equipmentAlt')} width={300} height={200} />
        <Image src="/u.jpeg" alt={t('gallery.teamAlt')} width={300} height={200}  />
      </div>
    </section>
  );
}
