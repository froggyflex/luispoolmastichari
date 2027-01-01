import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HotelSite from "../components/HotelSite";
import { copy, languages, type Language } from "../content";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: rawLang } = await params;
  if (!languages.includes(rawLang as Language)) return {};
  const lang = rawLang as Language;
  const titles: Record<Language, string> = {
    en: "Studios & Family Apartments in Mastichari",
    it: "Monolocali e appartamenti a Mastichari",
    de: "Studios & Familienapartments in Mastichari",
  };
  return {
    title: titles[lang],
    description: copy[lang].hero.body,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", it: "/it", de: "/de", "x-default": "/en" },
    },
    openGraph: { locale: lang === "en" ? "en_GB" : lang === "it" ? "it_IT" : "de_DE" },
  };
}

export default async function LanguagePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  if (!languages.includes(rawLang as Language)) notFound();
  return (
    <>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=DM+Sans:wght@400;500;600&display=swap"
        precedence="fonts"
      />
      <HotelSite lang={rawLang as Language} />
    </>
  );
}
