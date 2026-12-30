import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fredoka, Nunito } from "next/font/google";
import localFont from "next/font/local";
import { absoluteUrl, seo, site, siteUrl } from "@/lib/site";
import "./globals.css";

// Tipografia arredondada dos posts: Fredoka nos títulos, Nunito no texto.
const display = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Só os glifos de "아이구!" do logo: subconjunto da Jua (licença OFL em fonts/Jua-OFL.txt).
const korean = localFont({ src: "./fonts/jua-aigoo.woff2", variable: "--font-ko", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: seo.title,
  description: seo.description,
  applicationName: site.name,
  authors: [{ name: site.madeBy.name, url: site.madeBy.url }],
  creator: site.madeBy.name,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: absoluteUrl("/"),
    siteName: site.name,
    title: seo.shareTitle,
    description: seo.shareDescription,
  },
  twitter: { card: "summary", title: seo.shareTitle, description: seo.shareDescription },
  // Protótipo de apresentação: fora da busca até a Aigoo aprovar e o site ir para o domínio dela.
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#6622E4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${korean.variable}`}>
      <body>{children}</body>
    </html>
  );
}
