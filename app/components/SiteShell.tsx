import Link from "next/link";
import {
  content,
  languageLabels,
  Locale,
  localizedPath,
  navItems,
} from "../content";

type Props = {
  locale: Locale;
  currentPath?: string;
  children: React.ReactNode;
};

export function SiteShell({ locale, currentPath = "", children }: Props) {
  const copy = content[locale];
  const alternateLocale: Locale = locale === "zh-TW" ? "en" : "zh-TW";

  return (
    <div className="site-shell">
      <header className="site-nav">
        <Link className="brand-mark" href={localizedPath(locale)}>
          <span className="brand-symbol">A</span>
          <span>
            <strong>AUREN Labs</strong>
            <small>AUREN OS</small>
          </span>
        </Link>
        <nav className="desktop-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.key} href={localizedPath(locale, item.href)}>
              {copy.nav[item.key]}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link
            className="language-switch"
            href={localizedPath(alternateLocale, currentPath)}
            aria-label={`Switch language to ${languageLabels[alternateLocale]}`}
          >
            <span className={locale === "zh-TW" ? "is-active" : ""}>繁中</span>
            <span className={locale === "en" ? "is-active" : ""}>EN</span>
          </Link>
          <Link className="nav-cta" href={localizedPath(locale, "contact")}>
            {copy.nav.contact}
          </Link>
        </div>
      </header>
      <nav className="mobile-links" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link key={item.key} href={localizedPath(locale, item.href)}>
            {copy.nav[item.key]}
          </Link>
        ))}
      </nav>
      {children}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link className="brand-mark footer-brand" href={localizedPath(locale)}>
              <span className="brand-symbol">A</span>
              <span>
                <strong>AUREN Labs</strong>
                <small>AUREN OS</small>
              </span>
            </Link>
            <p>{copy.footer.ecosystem}</p>
          </div>
          <div className="footer-hierarchy">
            {copy.footer.hierarchy.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <p className="footer-note">{copy.footer.note}</p>
        </div>
      </footer>
    </div>
  );
}
