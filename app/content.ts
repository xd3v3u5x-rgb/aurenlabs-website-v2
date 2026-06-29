import { englishContent } from "../content/en/site";
import { traditionalChineseContent } from "../content/zh-TW/site";
import type { Locale, NavKey, PageSlug, SiteCopy } from "../content/types";

export type { Locale, NavKey, PageSlug, SiteCopy } from "../content/types";

export const locales: Locale[] = ["zh-TW", "en"];

export const languageLabels: Record<Locale, string> = {
  "zh-TW": "繁中",
  en: "EN",
};

export const navItems: { key: NavKey; href: string }[] = [
  { key: "home", href: "" },
  { key: "aurenOS", href: "auren-os" },
  { key: "aurenOSPro", href: "auren-os-pro" },
  { key: "wisdomLive", href: "wisdom-live" },
  { key: "aiot", href: "aiot-ecosystem" },
  { key: "company", href: "company" },
  { key: "contact", href: "contact" },
];

export const pages: { slug: PageSlug; key: NavKey }[] = [
  { slug: "auren-os", key: "aurenOS" },
  { slug: "auren-os-pro", key: "aurenOSPro" },
  { slug: "wisdom-live", key: "wisdomLive" },
  { slug: "aiot-ecosystem", key: "aiot" },
  { slug: "company", key: "company" },
  { slug: "contact", key: "contact" },
];

export const interestAreas = [
  "AUREN OS PRO",
  "Wisdom Live",
  "AI Agent",
  "Workflow Automation",
  "Knowledge Management",
  "AIoT / Strategic Partnership",
  "Other",
];

export const content: Record<Locale, SiteCopy> = {
  "zh-TW": traditionalChineseContent,
  en: englishContent,
};

export function localizedPath(locale: Locale, path = "") {
  return path ? `/${locale}/${path}` : `/${locale}`;
}
