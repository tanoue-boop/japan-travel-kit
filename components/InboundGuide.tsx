import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";
import {
  AT_FARE_CHANGE_NOTE,
  AT_FARES_CHECKED,
  AT_HANEDA_SHINJUKU,
  AT_HANEDA_ZONES,
  AT_NARITA_SHINJUKU,
  AT_NARITA_ZONES,
  INBOUND_REL,
  INBOUND_VIA,
  airportTaxiSources,
} from "../lib/inbound-partners";

/**
 * Page shell and partner button for the Japan Bullet Train and Airport Taxi pages
 * (task jtk-20261211-A48): head tags and JSON-LD, breadcrumb, hero, disclosure, FAQ and
 * related cards, in the same markup the transport guides use (see
 * pages/guides/transport/narita-to-haneda-transfer.tsx).
 */

export type Faq = { q: string; a: string };
export type Related = { href: string; title: string };

const SITE = "https://www.japan-travel-kit.com";

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

type ShellProps = {
  route: string;
  title: string;
  description: string;
  crumb: string;
  h1: ReactNode;
  subtitle: string;
  badges: string[];
  updated: PageUpdated;
  faq: Faq[];
  related: Related[];
  children: ReactNode;
};

export function InboundGuideShell({ route, title, description, crumb, h1, subtitle, badges, updated, faq, related, children }: ShellProps) {
  const url = `${SITE}${route}`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={title} />
        <meta property="og:url" content={url} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route, headline: title, description, updated }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
                { "@type": "ListItem", position: 3, name: "Transport & Getting Around", item: `${SITE}/guides/transport` },
                { "@type": "ListItem", position: 4, name: crumb, item: url },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>{crumb}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{h1}</h1>
          <p className={styles.heroSubtitle}>{subtitle}</p>
          <div className={styles.heroBadges}>
            {badges.map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {children}

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faq.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                    <path d="M9 9h6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

type CtaProps = {
  /** Becomes data-placement, e.g. "a48-jbt-book-top" — its own line in the GA4 report. */
  placement: string;
  href: string;
  label: string;
  heading: string;
  children: ReactNode;
  /** Smaller secondary links from the same partner. */
  more?: { href: string; label: string }[];
};

/** The page's main partner button: the first and largest call to action on the page. */
export function InboundCta({ placement, href, label, heading, children, more }: CtaProps) {
  return (
    <div className={styles.verdictBox} data-placement={placement} style={{ marginTop: "1.5rem" }}>
      <div className={styles.verdictHeader}>
        <span className={styles.verdictLabel}>{heading}</span>
      </div>
      <div className={styles.verdictBody}>
        <div className={styles.verdictText}>{children}</div>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={href} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
            {label}
          </a>
        </div>
        {more && more.length > 0 && (
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.86rem" }}>
            {more.map((m, i) => (
              <span key={m.href}>
                {i > 0 && " · "}
                <a href={m.href} target="_blank" rel={INBOUND_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                  {m.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

/** An inline partner text link inside a paragraph. */
export function InboundLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel={INBOUND_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

/**
 * External source link. A citation of a partner's own page (japan-bullettrain.com,
 * airport-taxi.tokyo) still goes through the affiliate parameter and carries the sponsored rel,
 * so every click to the partner is attributed the same way; other sources are plain links.
 */
const PARTNER_HOST = /(^|\.)(japan-bullettrain\.com|airport-taxi\.tokyo)$/i;
export const ext = (href: string, label: string) => {
  let partner = false;
  try {
    partner = PARTNER_HOST.test(new URL(href).hostname);
  } catch {
    partner = false;
  }
  if (!partner) return <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  const [base, hash] = href.split("#");
  const url = /[?&]via=/.test(base) ? href : `${base}${base.includes("?") ? "&" : "?"}via=${INBOUND_VIA}${hash ? `#${hash}` : ""}`;
  return <a href={url} target="_blank" rel={INBOUND_REL}>{label}</a>;
};

export const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
export const cell = { fontSize: "0.86rem" } as const;

/**
 * Airport Taxi ⇄ Tokyo 23 wards zone fares from 17 Dec 2026 (task jtk-20261215-A01), with the
 * one-line change notice above (remove after 24 Dec 2026) and the source line below.
 */
export function AirportTaxiZoneTable({ airport }: { airport: "haneda" | "narita" | "both" }) {
  const sets =
    airport === "haneda"
      ? [{ name: "Haneda", zones: AT_HANEDA_ZONES }]
      : airport === "narita"
        ? [{ name: "Narita", zones: AT_NARITA_ZONES }]
        : [
            { name: "Haneda", zones: AT_HANEDA_ZONES },
            { name: "Narita", zones: AT_NARITA_ZONES },
          ];
  const verdict =
    airport === "haneda"
      ? ["Shinjuku / Shibuya (H2)", `${AT_HANEDA_SHINJUKU}`, "¥23,800"]
      : airport === "narita"
        ? ["Shinjuku / Shibuya (N2)", `${AT_NARITA_SHINJUKU}`, "¥39,200"]
        : ["Shinjuku / Shibuya", `Haneda ${AT_HANEDA_SHINJUKU} / Narita ${AT_NARITA_SHINJUKU}`, "Haneda ¥23,800 / Narita ¥39,200"];
  return (
    <>
      <p className={styles.bodyText} style={note}>{AT_FARE_CHANGE_NOTE}</p>
      <FactTable
        head={["Zone", "Tokyo wards", "Alphard", "HiAce"]}
        verdict={verdict}
        rows={sets.flatMap((s) =>
          s.zones.map((z) => [`${s.name} ${z.zone}`, z.wards.join(", "), z.alphard, z.hiace]),
        )}
      />
      <p className={styles.bodyText} style={note}>
        Fares from 17 Dec 2026 (12:00 JST), per vehicle, tax included. Source:{" "}
        {ext(airportTaxiSources.rates, "Airport Taxi")}. Last checked: {AT_FARES_CHECKED}
      </p>
    </>
  );
}

/** A simple table with a bold verdict first row, as the transport guides print them. */
export function FactTable({ head, verdict, rows }: { head: string[]; verdict?: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {verdict && (
              <tr>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                {verdict.map((v, i) => <td key={i} style={cell}><strong>{v}</strong></td>)}
              </tr>
            )}
            {rows.map((r, i) => (
              <tr key={i}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r[0]}</td>
                {r.slice(1).map((c, j) => <td key={j} style={cell}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
