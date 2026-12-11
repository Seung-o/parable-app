import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import { dictionaries, hasLocale, locales } from "@/lib/i18n";

import "../globals.css";

const siteHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = dictionaries[lang];
  return {
    metadataBase: new URL(siteHost ? `https://${siteHost}` : "http://localhost:3000"),
    title: meta.title,
    description: meta.description,
    icons: { icon: "/icon.png", apple: "/icon.png" },
    alternates: {
      canonical: `/${lang}`,
      languages: { ko: "/ko", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: "Parable",
      description: meta.ogDescription,
      locale: meta.ogLocale,
      images: ["/icon.png"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#12110F",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
