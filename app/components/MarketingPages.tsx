import Link from "next/link";
import { content, Locale, localizedPath, PageSlug } from "../content";
import { ContactForm } from "./ContactForm";
import { SiteShell } from "./SiteShell";

export function DetailPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: PageSlug;
}) {
  if (slug === "contact") {
    return <ContactPage locale={locale} />;
  }

  const copy = content[locale];
  const page = copy.pages[slug];

  return (
    <SiteShell locale={locale} currentPath={slug}>
      <main>
        <section className="detail-hero">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p>{page.lead}</p>
            <Link className="button primary" href={localizedPath(locale, "contact")}>
              {page.cta}
            </Link>
          </div>
          <div className="detail-visual" aria-label={`${page.eyebrow} module`}>
            <span>AUREN OS</span>
            <strong>{copy.nav[pageKeyFromSlug(slug)]}</strong>
            <i />
          </div>
        </section>

        <section className="detail-section section-pad">
          <div className="detail-grid">
            {page.highlights.map((item) => (
              <article className="feature-card" key={item.title}>
                <span className="card-index">{item.title.slice(0, 2)}</span>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="detail-modules section-pad">
          <div className="module-rail">
            {page.modules.map((item, index) => (
              <article className="module-row" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pilot-section compact">
          <div className="pilot-card">
            <div>
              <p className="eyebrow">Enterprise Pilot</p>
              <h2>{copy.finalCta.headline}</h2>
              <p>{copy.finalCta.body}</p>
            </div>
            <Link className="button primary light" href={localizedPath(locale, "contact")}>
              {copy.finalCta.cta}
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

function ContactPage({ locale }: { locale: Locale }) {
  const copy = content[locale];

  return (
    <SiteShell locale={locale} currentPath="contact">
      <main>
        <section className="contact-hero">
          <div>
            <p className="eyebrow">{copy.contact.eyebrow}</p>
            <h1>{copy.contact.title}</h1>
            <p>{copy.contact.lead}</p>
          </div>
          <ContactForm locale={locale} />
        </section>
      </main>
    </SiteShell>
  );
}

function pageKeyFromSlug(slug: PageSlug) {
  switch (slug) {
    case "auren-os":
      return "aurenOS";
    case "auren-os-pro":
      return "aurenOSPro";
    case "wisdom-live":
      return "wisdomLive";
    case "aiot-ecosystem":
      return "aiot";
    case "company":
      return "company";
    case "contact":
      return "contact";
  }
}
