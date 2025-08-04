// app/layout.tsx

import "../app/i18n/index.ts";
import { dir } from "i18next";

export const metadata = {
  title: 'MEDICAL-SHOP',
  icons: {
    icon: '/loggo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = "en";
  const direction = dir(lang);

  return (
    <html lang={lang} dir={direction}>
      <body>{children}</body>
    </html>
  );
}
