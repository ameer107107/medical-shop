"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../styles/Contact.module.css";
import { SiThreads } from "react-icons/si";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import DynamicTitle from "../components/DynamicTitle";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <DynamicTitle title={`${t("contact_title")} | Medical Shop`} />
      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <h1 className={styles.heading}>{t("contact_title")}</h1>
          <p className={styles.intro}>{t("contact_intro")}</p>

          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <FaEnvelope className={styles.icon} />
              <span>{t("email")}</span>
            </div>
            <div className={styles.infoItem}>
              <FaPhoneAlt className={styles.icon} />
              <span>{t("phone")}</span>
            </div>
          </div>

          <div className={styles.social}>
            <a
              href="https://www.facebook.com/share/g/1AubFtPCmj/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook className={styles.socialIcon} />
            </a>
            <a
              href="https://www.instagram.com/alhmed.sho?igsh=MWtsd2Z2dHFsMjU5NA%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className={styles.socialIcon} />
            </a>
            <a
              href="https://whatsapp.com/channel/0029VbB3Vr5GOj9rIniMaV2w"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className={styles.socialIcon} />
            </a>
            <a
              href="https://www.threads.net/@alhmed.sho"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiThreads className={styles.socialIcon} />
            </a>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
