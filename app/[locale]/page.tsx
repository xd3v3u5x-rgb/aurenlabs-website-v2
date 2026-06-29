import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, Locale, locales } from "../content";
import { HomePage } from "../components/HomePage";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = content[locale];

  if (!copy) {
    return {};
  }

  return {
    title: copy.meta.title,
    description: copy.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "zh-TW": "/zh-TW",
        en: "/en",
      },
    },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      url: `/${locale}`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
    },
  };
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return <HomePage locale={locale} />;
}
