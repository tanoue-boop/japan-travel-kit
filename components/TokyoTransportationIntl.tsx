import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookStayAreas from "./KlookStayAreas";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  KLOOK_REL,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import { tokyoStayAreas, tokyoSubwayTicket } from "../lib/klook-links";
import { klookFor, withKlookLocale } from "../lib/klook-locale";
import { JSONLD_LANG, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/tokyo-transportation (task jtk-20261215-TR02).
 *
 * The four translations carry the English page's sections, tables, figures, sources and Klook
 * buttons in the same order, so the layout lives here once and each
 * pages/<locale>/guides/transport/tokyo-transportation.tsx holds only its own words
 * (TokyoTransportationCopy). Nothing here adds a fact the English page does not state.
 *
 * Klook: the English page's Suica (16917) and Tokyo Subway Ticket (1552) listings and its three
 * Tokyo stay areas, moved onto the edition's Klook locale path with klookFor(). The spare ad-id
 * list was empty on 14 Dec 2026, so the editions publish on the ?aid=119070 fallback.
 */

/** Official sources, identical to the English page's constants. */
export const SOURCES = {
  jrFares: "https://www.jreast.co.jp/press/2025/20250801_ho03.pdf",
  jrPasses: "https://www.jreast.co.jp/2026unchin-kaitei/assets/pdf/pamphlet2.pdf",
  metroFares: "https://www.tokyometro.jp/en/ticket/regular/index.html",
  metroPasses: "https://www.tokyometro.jp/en/ticket/travel/index.html",
  toeiBusFares: "https://www.kotsu.metro.tokyo.jp/bus/fare/regular.html",
  toeiBusHowto: "https://www.kotsu.metro.tokyo.jp/eng/tips/bus_ride.html",
  taxiFares: "https://www.taxi-tokyo.or.jp/call/pricelist.html",
} as const;

/** Check dates, as on the English page. */
export const CHECKED = { last: "2026-11-27", bus: "2026-11-23", jr: "2026-11-16" } as const;

/** The English page's Suica listing (Klook 16917). */
const SUICA_EN =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F";

export const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
export const strongLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** An official-source link for the notes under each table. */
export function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

type Table = { headers: string[]; rows: string[][] };
type Section = { label: string; h2: string };

export type TokyoTransportationCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  eyebrow: (updated: string) => string;
  heroSubtitle: ReactNode;
  badges: (updated: string) => string[];
  /** `ctaSubway`: optional second button to the Tokyo Subway Ticket (5%) beside the Suica one (ko, 20 Dec 2026). */
  quick: { label: string; answer: ReactNode; stats: [string, string][]; cta: string; ctaSubway?: string };
  perDay: Section & { intro: ReactNode; table: Table; note: ReactNode };
  fares: Section & { intro: ReactNode; table: Table; note: ReactNode };
  modes: Section & { intro: ReactNode; table: Table; note: ReactNode; airport: ReactNode };
  lines: Section & { intro: ReactNode; cards: [string, string][]; after: ReactNode };
  yamanote: Section & { paras: ReactNode[] };
  metro: Section & { paras: ReactNode[] };
  bus: Section & { para: ReactNode; note: ReactNode };
  taxi: Section & { para: ReactNode; note: ReactNode };
  ic: Section & { para: ReactNode; cta: string };
  routes: Section & { intro: ReactNode; table: Table; note: ReactNode };
  stay: { heading: string; intro: string; areas: [string, string][] };
  pass: Section & { para: ReactNode; note: ReactNode; cta: string };
  tips: Section & { items: [string, string][] };
  faq: { heading: string; items: FaqItem[] };
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string };
};

const lineIcons = [
  <svg key="jr" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
    <path d="M4 11H2v5l2 2h16l2-2v-5H4Z" />
    <circle cx="7.5" cy="16.5" r="1.5" />
    <circle cx="16.5" cy="16.5" r="1.5" />
  </svg>,
  <svg key="metro" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4l3 3" />
  </svg>,
  <svg key="toei" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M3 9h18M3 15h18M9 3v18" />
  </svg>,
];

function DataTable({ table, priceCol, providerCols = [0] }: { table: Table; priceCol: number; providerCols?: number[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {table.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r}>
                {row.map((c, i) => (
                  <td
                    key={i}
                    className={providerCols.includes(i) ? styles.tdProvider : i === priceCol ? styles.tdPrice : undefined}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TokyoTransportationIntl({ copy, updated }: { copy: TokyoTransportationCopy; updated: PageUpdated }) {
  const { locale, route } = copy;
  const updatedLabel = monthLabel(updated.iso, locale);
  const suicaUrl = klookFor(SUICA_EN, locale);
  const subwayUrl = klookFor(tokyoSubwayTicket.url, locale);
  const stayAreas = tokyoStayAreas.map((a, i) =>
    withKlookLocale(a, locale, { area: copy.stay.areas[i][0], why: copy.stay.areas[i][1] }),
  );

  return (
    <>
      <Head>
        {seoTags({ route, title: copy.title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq.items) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: copy.title, description: copy.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(copy.trail, route) }} />
      </Head>

      <Breadcrumb trail={copy.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow(updatedLabel)}</p>
          <h1 className={styles.heroTitle}>{copy.h1}</h1>
          <p className={styles.heroSubtitle}>{copy.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {copy.badges(updatedLabel).map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{copy.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText} style={{ marginTop: 0 }}>
              {copy.quick.answer}
            </p>
            <div className={styles.verdictGrid} style={{ marginTop: "1rem" }}>
              {copy.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            {copy.quick.ctaSubway ? (
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={suicaUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
                  {copy.quick.cta}
                </KlookLink>
                <KlookLink href={subwayUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
                  {copy.quick.ctaSubway}
                </KlookLink>
              </div>
            ) : (
              <KlookLink href={suicaUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
                {copy.quick.cta}
              </KlookLink>
            )}
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.perDay.label}</span>
          <h2 className={styles.sectionTitle}>{copy.perDay.h2}</h2>
          <p className={styles.bodyText}>{copy.perDay.intro}</p>
          <DataTable table={copy.perDay.table} priceCol={1} />
          <p className={styles.bodyText} style={noteStyle}>
            {copy.perDay.note}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.fares.label}</span>
          <h2 className={styles.sectionTitle}>{copy.fares.h2}</h2>
          <p className={styles.bodyText}>{copy.fares.intro}</p>
          <DataTable table={copy.fares.table} priceCol={2} />
          <p className={styles.bodyText} style={noteStyle}>
            {copy.fares.note}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.modes.label}</span>
          <h2 className={styles.sectionTitle}>{copy.modes.h2}</h2>
          <p className={styles.bodyText}>{copy.modes.intro}</p>
          <DataTable table={copy.modes.table} priceCol={2} />
          <p className={styles.bodyText} style={noteStyle}>
            {copy.modes.note}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {copy.modes.airport}
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>{copy.lines.label}</span>
          <h2 className={styles.sectionTitle}>{copy.lines.h2}</h2>
          <p className={styles.bodyText}>{copy.lines.intro}</p>
          <div className={styles.whoForGrid}>
            {copy.lines.cards.map(([title, desc], i) => (
              <div key={title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{lineIcons[i]}</div>
                <p className={styles.whoForTitle}>{title}</p>
                <p className={styles.whoForDesc}>{desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            {copy.lines.after}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.yamanote.label}</span>
          <h2 className={styles.sectionTitle}>{copy.yamanote.h2}</h2>
          {copy.yamanote.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.metro.label}</span>
          <h2 className={styles.sectionTitle}>{copy.metro.h2}</h2>
          {copy.metro.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.bus.label}</span>
          <h2 className={styles.sectionTitle}>{copy.bus.h2}</h2>
          <p className={styles.bodyText}>{copy.bus.para}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {copy.bus.note}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.taxi.label}</span>
          <h2 className={styles.sectionTitle}>{copy.taxi.h2}</h2>
          <p className={styles.bodyText}>{copy.taxi.para}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {copy.taxi.note}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.ic.label}</span>
          <h2 className={styles.sectionTitle}>{copy.ic.h2}</h2>
          <p className={styles.bodyText}>{copy.ic.para}</p>
          <div style={{ margin: "1.5rem 0" }}>
            <KlookLink href={suicaUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {copy.ic.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.routes.label}</span>
          <h2 className={styles.sectionTitle}>{copy.routes.h2}</h2>
          <p className={styles.bodyText}>{copy.routes.intro}</p>
          <DataTable table={copy.routes.table} priceCol={4} providerCols={[0, 1]} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-faint)" }}>
            {copy.routes.note}
          </p>
        </section>

        <KlookStayAreas heading={copy.stay.heading} intro={copy.stay.intro} areas={stayAreas} locale={locale} mapPlace="shinjuku" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.pass.label}</span>
          <h2 className={styles.sectionTitle}>{copy.pass.h2}</h2>
          <p className={styles.bodyText}>{copy.pass.para}</p>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.pass.note}
          </p>
          <div style={{ margin: "1.5rem 0" }}>
            <KlookLink href={subwayUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {copy.pass.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>{copy.tips.label}</span>
          <h2 className={styles.sectionTitle}>{copy.tips.h2}</h2>
          <div className={styles.stepsList}>
            {copy.tips.items.map(([title, desc], i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{title}</p>
                  <p className={styles.stepDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={copy.faq.items} heading={copy.faq.heading} />

        <Related items={copy.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{copy.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{copy.banner.desc}</p>
            <KlookLink href={suicaUrl} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              {copy.banner.cta}
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
