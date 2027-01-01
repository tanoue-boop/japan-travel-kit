import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
import BookingEsimCard from "./BookingEsimCard";
import HotelStayBlock from "./HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import { jrKansaiAreaPass3276, kyotoNaraArashiyamaTour } from "../lib/klook-links";
import { kansaiRailwayPass, osakaToKyotoSameDayCards } from "../lib/klook-links-p1202";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/osaka-to-kyoto (task jtk-20270102-TR01).
 *
 * The English page's blocks in the same order: hero, disclosure, the Quick Answer box (three stats
 * and the answer-first paragraph, no Klook button — as in English), EsimCtaTop — the only ad above
 * the first H2, as on the English page — then the H2s: compare (verdict row + 4 lines) /
 * KlookSameDayCards (5 cards) / cheapest (in-text Kansai Railway Pass link) / BookingEsimCard /
 * rail passes (verdict row + 3 rows, two Klook buttons) / arrival station / day trip (verdict row +
 * 3 rows, one Klook button) / [KlookTripPrep, rendered by the page file because check-i18n parity
 * reads the page source] / HotelStayBlock (Kyoto) / EsimCtaBottom / FAQ (5) / related / banner.
 *
 * Fares, times, check dates and source URLs are the English page's (that file keeps them private and
 * is not edited beyond hreflang): CHECKED 2 Dec 2026, the ICOCA line 31 Dec 2026 (R02). The Klook
 * products are the English page's, on each edition's locale path with aid=119070 — no spare Klook
 * ad id was left for these editions (data/klook-adids.json spare empty on 1 Jan 2027).
 */

/** The English page's CHECKED. */
export const checked = (locale: TranslatedLocale) => dateLabel("2026-12-02", locale);
/** The ICOCA ¥2,000 line on the English page, checked 31 Dec 2026 (R02). */
export const icocaChecked = (locale: TranslatedLocale) => dateLabel("2026-12-31", locale);

export const JR_FARE_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
export const KEIHAN_FARE_URL = "https://www.keihan.co.jp/traffic/station/assets/pdf/fare/010.pdf";
export const HANKYU_URL = "https://enjoy-osaka-kyoto-kobe.com/article/a/ticket-osaka-to-kyoto/";
export const GARAKU_URL = "https://www.hankyu.co.jp/kyotrain-garaku/en/service/";
export const KYOTO_TRAVEL_URL = "https://kyoto.travel/en/info/transportation/index.html";
export const JRC_URL = "https://traininfo.jr-central.co.jp/shinkansen/pc/ja/index.html";
export const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
export const KANSAI_PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

/** In-text link styles, as on the other translated transport pages. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;

export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
    {label}
  </a>
);

/** An in-text Klook link. */
export function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel={KLOOK_REL}>
      {children}
    </KlookLink>
  );
}

/** The English page's Klook products on one edition's locale path. */
export function osakaKyotoKlook(locale: TranslatedLocale) {
  return {
    railwayPass: klookFor(kansaiRailwayPass.url, locale),
    areaPass: klookFor(jrKansaiAreaPass3276.url, locale),
    dayTour: klookFor(kyotoNaraArashiyamaTour.url, locale),
  };
}

type Section = { label: string; h2: string };
type CardText = { kind: string; label: string; why: string; ctaLabel: string };
type CompareRow = { line: string; from: string; to: string; time: string; fare: string; ic: string; forWho: string };

export type OsakaKyotoCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The last two badges; the first is the updated label, as on the English page. */
  badges: [string, string];
  quick: {
    label: string;
    /** Cheapest / fastest / from Osaka Station. */
    stats: [string, string][];
    text: ReactNode;
  };
  compare: Section & {
    intro: ReactNode;
    headers: [string, string, string, string, string, string, string];
    /** The verdict row: its label, then the six cells (the first is printed bold). */
    verdict: [string, string, string, string, string, string, string];
    /** Hankyu, JR, Keihan, shinkansen. */
    rows: [CompareRow, CompareRow, CompareRow, CompareRow];
    note: ReactNode;
  };
  /** In osakaToKyotoSameDayCards order: Kansai Area Pass, Kansai Railway Pass, Osaka day tour, Kyoto bus tour, eSIM. */
  sameDay: { heading: string; cards: [CardText, CardText, CardText, CardText, CardText] };
  /** The text holds the in-text Kansai Railway Pass link (K). */
  cheapest: Section & { text: ReactNode; note: ReactNode };
  passes: Section & {
    text: ReactNode;
    headers: [string, string, string, string];
    /** The verdict row first (second cell bold), then JAPAN RAIL PASS, WEST QR Kansai Area Pass, single tickets. */
    rows: [string, string, string, string][];
    note: ReactNode;
    ctas: [string, string];
  };
  arrival: Section & { text: ReactNode; note: ReactNode };
  dayTrip: Section & {
    text: ReactNode;
    headers: [string, string, string, string];
    /** The verdict row first (second cell bold), then Osaka Station, Osaka-umeda, Yodoyabashi. */
    rows: [string, string, string, string][];
    note: ReactNode;
    cta: string;
  };
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; ctas: [string, string] };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const CELL = { fontSize: "0.86rem" } as const;
const NOTE = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** A table whose first row is the verdict row, with its second cell in bold (as in English). */
function VerdictTable({ head, rows, priceCol }: { head: string[]; rows: string[][]; priceCol?: number }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) =>
                  j === 0 ? (
                    <td key={j} className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                      {c}
                    </td>
                  ) : (
                    <td key={j} className={i > 0 && j === priceCol ? styles.tdPrice : undefined} style={CELL}>
                      {i === 0 && j === 1 ? <strong>{c}</strong> : c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function OsakaKyotoIntl({
  copy: c,
  updated,
  tripPrep,
}: {
  copy: OsakaKyotoCopy;
  updated: PageUpdated;
  /** The page's <KlookTripPrep>, after the day-trip section. */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const k = osakaKyotoKlook(locale);
  const updatedText = c.updatedPrefix(monthLabel(updated.iso, locale));
  const sameDayCards = osakaToKyotoSameDayCards.map((card, i) => ({ ...card, ...c.sameDay.cards[i], url: klookFor(card.url, locale) }));
  const compareRows = [c.compare.verdict, ...c.compare.rows.map((r) => [r.line, r.from, r.to, r.time, r.fare, r.ic, r.forWho])];
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.title, description: c.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(c.trail, c.route) }} />
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            <time dateTime={updated.iso}>{updatedText}</time>
          </p>
          <h1 className={styles.heroTitle}>{c.h1}</h1>
          <p className={styles.heroSubtitle}>{c.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {[updatedText, ...c.badges].map((t) => (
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
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            <p className={styles.verdictText}>{c.quick.text}</p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.compare} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.compare.intro}
          </p>
          <VerdictTable head={c.compare.headers} rows={compareRows} priceCol={4} />
          <p className={styles.bodyText} style={NOTE}>
            {c.compare.note}
          </p>
        </section>

        <KlookSameDayCards heading={c.sameDay.heading} cards={sameDayCards} locale={locale} />

        <section className={styles.bodySection}>
          <Head2 s={c.cheapest} />
          <p className={styles.bodyText}>{c.cheapest.text}</p>
          <p className={styles.bodyText} style={NOTE}>
            {c.cheapest.note}
          </p>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <Head2 s={c.passes} />
          <p className={styles.bodyText}>{c.passes.text}</p>
          <div style={{ marginTop: "1rem" }}>
            <VerdictTable head={c.passes.headers} rows={c.passes.rows} />
          </div>
          <p className={styles.bodyText} style={NOTE}>
            {c.passes.note}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k.areaPass} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.passes.ctas[0]}
            </KlookLink>
            <KlookLink href={k.railwayPass} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.passes.ctas[1]}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.arrival} />
          <p className={styles.bodyText}>{c.arrival.text}</p>
          <p className={styles.bodyText} style={NOTE}>
            {c.arrival.note}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.dayTrip} />
          <p className={styles.bodyText}>{c.dayTrip.text}</p>
          <div style={{ marginTop: "1rem" }}>
            <VerdictTable head={c.dayTrip.headers} rows={c.dayTrip.rows} />
          </div>
          <p className={styles.bodyText} style={NOTE}>
            {c.dayTrip.note}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k.dayTour} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.dayTrip.cta}
            </KlookLink>
          </div>
        </section>

        {tripPrep}

        <HotelStayBlock city="kyoto" locale={locale} />

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k.dayTour} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[0]}
              </KlookLink>
              <KlookLink href={k.areaPass} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
