// Layout global, providers, fonts, metadata, gérer le thème et les langues
import "./globals.css";

import type { Metadata } from "next";
import { Caveat, Kalam, Noto_Sans } from "next/font/google";

import PageContainer from "@/components/containers/PageContainer";
import Footer from "@/components/layouts/Footer";
import QueryProvider from "@/components/providers/QueryProvider";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
});

export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Fluffic",
  description: "Rencontrez l'animal qui vous correspond",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${notoSans.variable} ${kalam.variable} ${caveat.variable} antialiased `}
      >
        <QueryProvider>
          <PageContainer>
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </PageContainer>
        </QueryProvider>
      </body>
    </html>
  );
}
