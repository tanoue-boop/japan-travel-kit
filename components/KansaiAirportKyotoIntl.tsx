import { Fragment, type ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import ArrivalQuickBlock from "./ArrivalQuickBlock";
import KlookSameDayCards from "./KlookSameDayCards";
import KlookStayAreas from "./KlookStayAreas";
import BookingEsimCard from "./BookingEsimCard";
import JwCouponNote from "./JwCouponNote";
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
import {
  jrHarukaUrl,
  jrKansaiAreaPass3276,
  kansaiAirportKyotoSameDayCards,
  kansaiAirportLimousineBus,
  kyotoPrivateKixTransfer,
  kyotoStayAreas,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JW_MAX_DEVICES, JW_REL, jwPocketWifiUrl, jwPrice } from "../lib/japan-wireless";
import { JSONLD_LANG, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/kansai-airport-to-kyoto (task jtk-20270101-TR02).
 *
 * The English page's blocks in the same order: hero, disclosure, the Quick Answer box (three stats,
 * the answer-first paragraph, the Osaka paragraph, two Klook buttons), KlookSameDayCards,
 * ArrivalQuickBlock, EsimCtaTop — all above the first H2, exactly as on the English page — then the
 * H2s: every option (6-row table) / [KlookTripPrep, rendered by the page file because check-i18n
 * parity reads the page source] / cheapest / bus or HARUKA / bus stop / last train (with the 6-row
 * "which one fits" table) / shuttle or private car / KlookStayAreas (Kyoto Station map) /
 * BookingEsimCard + the eSIM / pocket WiFi line + the Japan Wireless line / EsimCtaBottom / FAQ (5) /
 * related / closing banner.
 *
 * Fares, times, check dates and source URLs are the English page's (that file keeps them private
 * and is not edited beyond hreflang): CHECKED 1 Dec 2026, the ICOCA price 31 Dec 2026, the Japan
 * Wireless 7-day total 14 Dec 2026 (as in components/JwPocketWifiLine.tsx, which is English-only, so
 * the same line is written per language here). The Klook products are the English page's, on each
 * edition's locale path with aid=119070 — no spare Klook ad id was left for these editions.
 */

/** The English page's CHECKED. */
export const checked = (locale: TranslatedLocale) => dateLabel("2026-12-01", locale);
/** The ICOCA ¥2,000 line on the English page, checked 31 Dec 2026 (R02). */
export const icocaChecked = (locale: TranslatedLocale) => dateLabel("2026-12-31", locale);
/** JwPocketWifiLine's CHECKED. */
const jwChecked = (locale: TranslatedLocale) => dateLabel("2026-12-14", locale);

export const HARUKA_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
export const HARUKA_TT_URL = "https://www.westjr.co.jp/global/en/timetable/pdf/haruka_timetable.pdf";
export const KIX_HARUKA_URL = "https://www.kansai-airport.or.jp/en/explorekansai/osaka/21536";
export const KIX_TRAIN_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/train";
export const BUS_URL = "https://www.kate.co.jp/en/timetable/detail/KY";
export const KIX_TAXI_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/taxi";
export const KIX_BUS_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/bus";
export const ICOCA_PRESS_URL = "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf";
export const PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

/** The source links under the first table, in the English order. */
const SOURCE_URLS = [HARUKA_URL, HARUKA_TT_URL, KIX_HARUKA_URL, KIX_TRAIN_URL, BUS_URL, KIX_BUS_URL, KIX_TAXI_URL];

/** In-text link styles, as on the other translated transport pages. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;
export const A = { color: "var(--accent)", fontWeight: 600 } as const;

export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
    {label}
  </a>
);

/** An in-text Klook link (the English page's `K`). */
export function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel={KLOOK_REL}>
      {children}
    </KlookLink>
  );
}

/** The English page's Klook products on one edition's locale path. */
export function kixKyotoKlook(locale: TranslatedLocale) {
  return {
    haruka: klookFor(jrHarukaUrl, locale),
    bus: klookFor(kansaiAirportLimousineBus.url, locale),
    pass: klookFor(jrKansaiAreaPass3276.url, locale),
    privateCar: klookFor(kyotoPrivateKixTransfer.url, locale),
    stationHotels: klookFor(kyotoStayAreas[0].url, locale),
  };
}

type Section = { label: string; h2: string };
type ModeRow = { mode: string; fare: string; time: string; service: string; bags: string; book: string };
type PickRow = { you: string; pick: string; why: string };
type CardText = { kind: string; label: string; why: string; ctaLabel: string };

export type KansaiAirportKyotoCopy = {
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
    /** Fastest / heavy luggage / last departure. */
    stats: [string, string][];
    text: ReactNode;
    osaka: ReactNode;
    ctas: [string, string];
  };
  /** In kansaiAirportKyotoSameDayCards order: private car, Kyoto Station hotels, Kansai Area Pass. */
  sameDay: { heading: string; cards: [CardText, CardText, CardText] };
  modes: Section & {
    intro: ReactNode;
    headers: [string, string, string, string, string, string];
    /** The verdict row first (rendered bold), then HARUKA, bus, Yasaka, MK, metered taxi. */
    rows: ModeRow[];
    noteLead: string;
    /** Labels for the seven source links, in SOURCE_URLS order. */
    sources: [string, string, string, string, string, string, string];
    sourceSep: string;
    noteTail: string;
    ctas: [string, string];
  };
  cheapest: Section & { text: ReactNode; ctas: [string, string] };
  busOrTrain: Section & { text: ReactNode; ctas: [string, string] };
  busStop: Section & { text: ReactNode; cta: string };
  late: Section & {
    text: ReactNode;
    h3: string;
    headers: [string, string, string];
    rows: PickRow[];
    note: ReactNode;
    ctas: [string, string];
  };
  door: Section & { text: ReactNode; cta: string };
  /** In kyotoStayAreas order: Kyoto Station, Karasuma Oike / Shijo, Gion / Higashiyama. */
  stay: { heading: string; intro: string; areas: [{ area: string; why: string }, { area: string; why: string }, { area: string; why: string }] };
  esimLead: string;
  esimNote: ReactNode;
  jw: { lead: string; body: (devices: number, price: string, date: string) => string; link: string; note: string };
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

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const NOTE = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

function Ctas({ items, className }: { items: [string, string][]; className: string }) {
  return (
    <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
      {items.map(([href, label]) => (
        <KlookLink key={label} href={href} target="_blank" rel={KLOOK_REL} className={className}>
          {label}
        </KlookLink>
      ))}
    </div>
  );
}

export default function KansaiAirportKyotoIntl({
  copy: c,
  updated,
  tripPrep,
}: {
  copy: KansaiAirportKyotoCopy;
  updated: PageUpdated;
  /** The page's <KlookTripPrep>, after the first table. */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const k = kixKyotoKlook(locale);
  const updatedText = c.updatedPrefix(monthLabel(updated.iso, locale));
  const sameDayCards = kansaiAirportKyotoSameDayCards.map((card, i) => ({ ...card, ...c.sameDay.cards[i], url: klookFor(card.url, locale) }));
  const stayAreas = kyotoStayAreas.map((a, i) => ({ ...a, ...c.stay.areas[i], url: klookFor(a.url, locale) }));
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
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              {c.quick.osaka}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={k.haruka} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                {c.quick.ctas[0]}
              </KlookLink>
              <KlookLink href={k.bus} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                {c.quick.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>

        {/* As on the English page (P01, 12 Dec 2026): same-day cards directly under the main CTA. */}
        <KlookSameDayCards heading={c.sameDay.heading} cards={sameDayCards} locale={locale} />

        {/* As on the English page (P01, 13 Dec 2026): arrival block before the first heading. */}
        <ArrivalQuickBlock simbye />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.modes} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.modes.intro}
          </p>
          <SimpleTable
            head={c.modes.headers}
            rows={c.modes.rows.map((r, i) => [i === 0 ? <strong key="v">{r.mode}</strong> : r.mode, r.fare, r.time, r.service, r.bags, r.book])}
          />
          <p className={styles.bodyText} style={NOTE}>
            {c.modes.noteLead}{" "}
            {SOURCE_URLS.map((url, i) => (
              <Fragment key={url}>
                {ext(url, c.modes.sources[i])}
                {i < SOURCE_URLS.length - 1 ? c.modes.sourceSep : ""}
              </Fragment>
            ))}
            {c.modes.noteTail}
          </p>
          <Ctas
            className={styles.pickCta}
            items={[
              [k.haruka, c.modes.ctas[0]],
              [k.bus, c.modes.ctas[1]],
            ]}
          />
        </section>

        {tripPrep}

        <section className={styles.bodySection}>
          <Head2 s={c.cheapest} />
          <p className={styles.bodyText}>{c.cheapest.text}</p>
          <Ctas
            className={styles.pickCta}
            items={[
              [k.haruka, c.cheapest.ctas[0]],
              [k.pass, c.cheapest.ctas[1]],
            ]}
          />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.busOrTrain} />
          <p className={styles.bodyText}>{c.busOrTrain.text}</p>
          <Ctas
            className={styles.pickCta}
            items={[
              [k.haruka, c.busOrTrain.ctas[0]],
              [k.bus, c.busOrTrain.ctas[1]],
            ]}
          />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.busStop} />
          <p className={styles.bodyText}>{c.busStop.text}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k.bus} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.busStop.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.late} />
          <p className={styles.bodyText}>{c.late.text}</p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            {c.late.h3}
          </h3>
          <SimpleTable head={c.late.headers} rows={c.late.rows.map((r) => [r.you, r.pick, r.why])} />
          <p className={styles.bodyText} style={NOTE}>
            {c.late.note}
          </p>
          <Ctas
            className={styles.pickCta}
            items={[
              [k.privateCar, c.late.ctas[0]],
              [k.bus, c.late.ctas[1]],
            ]}
          />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.door} />
          <p className={styles.bodyText}>{c.door.text}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k.privateCar} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.door.cta}
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas heading={c.stay.heading} intro={c.stay.intro} areas={stayAreas} locale={locale} mapPlace="kyotoStation" />

        <BookingEsimCard lead={c.esimLead} />
        <p className={styles.bodyText} style={{ fontSize: "0.86rem", margin: "-1rem 0 2rem" }}>
          {c.esimNote}
        </p>
        <p
          data-placement="r05-jw-line-kix-kyoto"
          style={{
            border: "1px solid var(--rule)",
            borderLeft: "3px solid var(--accent)",
            padding: "0.65rem 0.9rem",
            margin: "1rem 0 1.5rem",
            fontSize: "0.86rem",
            lineHeight: 1.6,
            color: "var(--text)",
          }}
        >
          <strong>{c.jw.lead}</strong> {c.jw.body(JW_MAX_DEVICES, yen(jwPrice(7)), jwChecked(locale))}{" "}
          <a href={jwPocketWifiUrl(locale)} target="_blank" rel={JW_REL} style={A}>
            {c.jw.link}
          </a>{" "}
          <span style={{ color: "var(--text-muted)" }}>{c.jw.note}</span>
          <JwCouponNote locale={locale} product="wifi" inline />
        </p>

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k.haruka} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[0]}
              </KlookLink>
              <KlookLink href={k.stationHotels} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
