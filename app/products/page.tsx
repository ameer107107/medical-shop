'use client';
import Navbar from "../components/Navbar";
import { useTranslation } from "react-i18next";
import DynamicTitle from "../components/DynamicTitle";

export default function Products() {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      < DynamicTitle title={`${t("products_title")} | Medical Shop`} />

      <h1>{t("products_coming")}</h1>
    </>
  );
}
