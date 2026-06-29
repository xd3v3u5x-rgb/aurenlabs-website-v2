export type Locale = "zh-TW" | "en";

export type NavKey =
  | "home"
  | "aurenOS"
  | "aurenOSPro"
  | "wisdomLive"
  | "aiot"
  | "company"
  | "contact";

export type PageSlug =
  | "auren-os"
  | "auren-os-pro"
  | "wisdom-live"
  | "aiot-ecosystem"
  | "company"
  | "contact";

export type Card = {
  title: string;
  body: string;
};

export type DetailPageCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  highlights: Card[];
  modules: Card[];
  cta: string;
};

export type SiteCopy = {
  meta: {
    title: string;
    description: string;
  };
  nav: Record<NavKey, string>;
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineBottom: string;
    subheadline: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
  };
  problem: {
    eyebrow: string;
    headline: string;
    body: string;
    cards: Card[];
  };
  platform: {
    eyebrow: string;
    headline: string;
    body: string;
    capabilities: Card[];
  };
  connects: {
    eyebrow: string;
    headline: string;
    body: string;
  };
  pro: {
    eyebrow: string;
    headline: string;
    body: string;
    stats: Card[];
  };
  useCases: {
    eyebrow: string;
    headline: string;
    body: string;
    cards: Card[];
  };
  wisdom: {
    eyebrow: string;
    headline: string;
    body: string;
    steps: string[];
  };
  aiot: {
    eyebrow: string;
    headline: string;
    body: string;
    nodes: string[];
  };
  wins: {
    eyebrow: string;
    headline: string;
    items: string[];
  };
  finalCta: {
    headline: string;
    body: string;
    cta: string;
  };
  pages: Record<PageSlug, DetailPageCopy>;
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    labels: {
      name: string;
      company: string;
      jobTitle: string;
      email: string;
      phone: string;
      interest: string;
      message: string;
      preferredLanguage: string;
      submit: string;
      success: string;
    };
  };
  footer: {
    ecosystem: string;
    hierarchy: string[];
    note: string;
  };
};
