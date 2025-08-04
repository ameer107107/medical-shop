'use client';
import './i18n/index.ts'
import Head from "next/head";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import LatestProduct from "./components/LatestProduct";
import Why from "./components/WhyChooseUs";
import styles from "./styles/Home.module.css";
import Gallery from "./components/gallery";
import Offer from "./components/offer";
import Footer from "./components/Footer";
import { useTranslation } from "react-i18next";
import { cookies } from 'next/headers';
import DirectionProvider from './components/DirectionProvider';
import "./styles/globals.css"
export default function Home() {
  const { t } = useTranslation();
  

  return (
    <div  className={styles.container}>
      <Head>
        <title>{t("title")}</title>
      </Head>
      <Navbar />
      <Hero />
      <Features />
      <LatestProduct />
      <Why />
      <Gallery />
  
      <Footer />
    </div>
  );
}
