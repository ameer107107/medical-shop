'use client';

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../styles/About.module.css";
import DynamicTitle from "../components/DynamicTitle";
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
< DynamicTitle title={`${t("about_title")} | Medical Shop`} />
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.heading}>{t('about_title')}</h1>
        <p className={styles.intro}>{t('about_intro')}</p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('our_mission')}</h2>
          <p className={styles.sectionText}>{t('our_mission_text')}</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('what_we_offer')}</h2>
          <ul className={styles.sectionList}>
            <li>{t('offer_equipment')}</li>
            <li>{t('offer_support')}</li>
            <li>{t('offer_warranty')}</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('our_vision')}</h2>
          <p className={styles.sectionText}>{t('our_vision_text')}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}