import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "../styles/BestEsimJapan.module.css";
import EsimRelatedCard from "./EsimRelatedCard";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

const SITE = "https://www.japan-travel-kit.com";

export type FaqItem = { q: string; a: string };

/**
 * Shell of the four "Japan + another country" eSIM pages (A42): head tags and JSON-LD,
 * breadcrumb, hero, the affiliate disclosure, then the page's own sections, the FAQ and
 * the related cards. Each page writes its answer and tables as children.
 */
export default function SilkroamGuideLayout({
  route,
  title,
  description,
  crumb,
  eyebrow,
  subtitle,
  badges,
  faq,
  related,
  updated,
  children,
  disclosure,
}: {
  route: string;
  title: string;
  description: string;
  crumb: string;
  eyebrow: string;
  subtitle: string;
  badges: string[];
  faq: FaqItem[];
  related: { href: string; label: string }[];
  updated: PageUpdated;
  children: ReactNode;
  /** The disclosure sentence(s) before "Full disclaimer →"; defaults to the SilkRoam pages' text. Added for japan-wireless-review (A46). */
  disclosure?: ReactNode;
}) {
  const url = `${SITE}${route}`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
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
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route, headline: title, description, updated }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.slice(0, 5).map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: `${SITE}/guides/esim` },
                { "@type": "ListItem", position: 4, name: crumb, item: url },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>{crumb}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.heroTitle}>{title}</h1>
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
            <strong>Affiliate disclosure:</strong>{" "}
            {disclosure ?? (
              <>
                SilkRoam, Airalo and Klook are affiliate partners of this site. We earn a commission if you buy through
                the links on this page, at no extra cost to you, and readers who use our SilkRoam link get up to 10% off
                eligible plans. This page is written from each provider&apos;s published plans and terms, not from a trip
                or a speed test of our own.
              </>
            )}{" "}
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
              <EsimRelatedCard key={r.href} href={r.href}>{r.label}</EsimRelatedCard>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

/** A plain comparison table in the eSIM pages' table style. */
export function SilkTable({ head, rows, note }: { head: string[]; rows: ReactNode[][]; note?: ReactNode }) {
  return (
    <>
      <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} className={j === 0 ? styles.tdProvider : undefined}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {note && (
        <p className={styles.bodyText} style={{ marginTop: "0.8rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
          {note}
        </p>
      )}
    </>
  );
}
