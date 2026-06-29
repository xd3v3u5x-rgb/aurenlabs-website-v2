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
  const page = content[locale]?.pages["wisdom-live"];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.lead,
    alternates: {
      canonical: `/${locale}/wisdom-live`,
      languages: {
        "zh-TW": "/zh-TW/wisdom-live",
        en: "/en/wisdom-live",
      },
    },
    openGraph: {
      title: page.title,
      description: page.lead,
      url: `/${locale}/wisdom-live`,
      locale: locale === "zh-TW" ? "zh_TW" : "en_US",
      images: ["/og.svg"],
    },
  };
}

export default async function WisdomLivePage({ params }: PageProps) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return <DetailPage locale={locale} slug="wisdom-live" />;
}
