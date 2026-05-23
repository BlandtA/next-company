import "./globals.css";
import { Header } from "@/components/shared/header";
import { Zen_Kaku_Gothic_New } from "next/font/google"
import type { Metadata } from "next";

const zen = Zen_Kaku_Gothic_New({
  subsets: ['cyrillic'],
  variable: '--font-zen_Kaku_Gothic_New',
  weight: ['500', '700']
})

export const metadata: Metadata = {
  title: "МУТП города Рубцовска",
  description: "Муниципальное унитарное троллейбусное предприятие города Рубцовска",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={zen.className} lang="en">
      <body >
        <main>
          <Header />
          {children}
        </main>
      </body>
    </html>
  );
}
