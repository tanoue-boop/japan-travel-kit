import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import type { PageUpdated } from "../lib/page-dates";
import { articleJsonLd } from "../lib/structured-data";
import { JSONLD_LANG, monthLabel, type TranslatedLocale } from "../lib/i18n";

/**
 * Translated-edition shell for the Japan Bullet Train pages written with components/InboundGuide
 * (task jtk-20261217-TR01, first used by tokyo-to-kyoto-shinkansen-ticket-booking). InboundGuideShell
 * prints English chrome ("Home", "Verdict", "Common Questions"), so the editions use the same
 * IntlChrome parts as the other translated guides: localized breadcrumb, disclosure, FAQ and
 * related cards, hreflang via seoTags. Partner buttons (InboundCta) and source links (ext) are
 * reused from InboundGuide unchanged, so the via=masaru links stay identical to the English page.
 */

const UPDATED: Record<TranslatedLocale, (label: string) => string> = {
  ko: (l) => `${l} 업데이트`,
  "zh-tw": (l) => `${l} 更新`,
  "zh-cn": (l) => `${l} 更新`,
  th: (l) => `อัปเดต ${l}`,
};

const VERDICT: Record<TranslatedLocale, string> = {
  ko: "결론",
  "zh-tw": "結論",
  "zh-cn": "结论",
  th: "สรุป",
};

type ShellProps = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  desc: string;
  crumb: string;
  h1: ReactNode;
  subtitle: string;
  badges: string[];
  updated: PageUpdated;
  faq: FaqItem[];
  related: RelatedItem[];
  children: ReactNode;
};

export function InboundGuideIntlShell({ locale, route, title, desc, crumb, h1, subtitle, badges, updated, faq, related, children }: ShellProps) {
  const trail: Crumb[] = [...TRAIL_BASE[locale], { label: crumb }];
  const updatedLabel = UPDATED[locale](monthLabel(updated.iso, locale));
  return (
    <>
      <Head>
        {seoTags({ route, title, desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: title, description: desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}</p>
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
        <Disclosure />
        {children}
        <FaqList items={faq} />
        <Related items={related} />
      </div>
    </>
  );
}

const cell = { fontSize: "0.86rem" } as const;

/** FactTable with the verdict row labelled in the edition's language. */
export function IntlFactTable({
  locale,
  head,
  verdict,
  rows,
}: {
  locale: TranslatedLocale;
  head: string[];
  verdict?: ReactNode[];
  rows: ReactNode[][];
}) {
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
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{VERDICT[locale]}</td>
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
