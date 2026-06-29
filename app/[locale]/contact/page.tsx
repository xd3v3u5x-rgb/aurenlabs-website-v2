import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, Locale, locales } from "../../content";
import { DetailPage } from "../../components/MarketingPages";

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
  const page = content[locale]?.pages.contact;

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.lead,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        "zh-TW": "/zh-TW/contact",
        en: "/en/contact",
      },
    },
    openGraph: {
      title: page.title,
      description: page.lead,
      url: `/${locale}/contact`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
      images: ["/og.svg"],
    },
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return <DetailPage locale={locale} slug="contact" />;
}
