
"use client";
import styles from "../styles/Hero.module.css";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>
          {t('hero.titlePart1')}<br />
          {t('hero.titlePart2')}
        </h1>
        <button>
          <Link className={styles.a} href="/products">
            {t('hero.exploreButton')}
          </Link>
        </button>
      </div>
      <div className={styles.image}>
        <Image src="/l.jpeg" alt={t('hero.imageAlt')} width={400} height={300} />
      </div>
    </section>
  );
}
