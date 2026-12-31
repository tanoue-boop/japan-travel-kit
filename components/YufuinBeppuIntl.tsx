import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import BookingEsimCard from "./BookingEsimCard";
import Stay22Map from "./Stay22Map";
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
  fukuokaPrivateCharter,
  jrKyushuRailPass,
  yufuinBeppuBungoMoriTour,
  yufuinBeppuHitaTour,
  yufuinBeppuNoMoriTour,
  yufuinBeppuRopewayTour,
  yufuinHyotanOnsenTour,
  yufuinKinrinNyoirinjiTour,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/yufuin-beppu-tour-from-fukuoka (task
 * jtk-20270101-TR01).
 *
 * The English page's blocks in the same order: hero, disclosure, the answer-first lead, the Quick
 * Answer box with its two Klook buttons (the only CTAs above the first H2, as on the English page),
 * EsimCtaTop, then the H2s — one day (with the Hakata Stay22 map) / which tour (6-row table) / tour
 * or train (8-row table) / BookingEsimCard / which hell / onsen / Yufuin / season / children /
 * booking and cancelling / [KlookTripPrep, rendered by the page file because check-i18n parity
 * reads the page source] / the four one-line links / EsimCtaBottom / FAQ / [KlookTourPicks, page
 * file] / related / closing banner.
 *
 * Fares, times, check dates and the JR Kyushu source URL are the English page's constants,
 * unchanged (that file keeps them private and is not edited beyond hreflang). The Klook products
 * are the English page's, on each edition's locale path with aid=119070 — no spare Klook ad id was
 * left for these editions.
 */

/** The English page's OWN (6 Nov), LAST_CHECKED (17 Nov) and PRICE_ISO (27 Nov). */
export const own = (locale: TranslatedLocale) => dateLabel("2026-11-06", locale);
export const today = (locale: TranslatedLocale) => dateLabel("2026-11-17", locale);
export const priceDay = (locale: TranslatedLocale) => dateLabel("2026-11-27", locale);
export const YUFUIN_NO_MORI_FARE = "¥6,130";
export const YUFUIN_NET_FARE = "¥5,600";
export const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";

export const L = { color: "var(--red)", fontWeight: 600 } as const;
export const T = { color: "var(--text)", fontWeight: 600 } as const;

/** In the English tourRows order: Yufuin no Mori, ropeway, Kinrin Lake, Hyotan Onsen, Hita, Bungo-Mori. */
const TOURS = [
  yufuinBeppuNoMoriTour,
  yufuinBeppuRopewayTour,
  yufuinKinrinNyoirinjiTour,
  yufuinHyotanOnsenTour,
  yufuinBeppuHitaTour,
  yufuinBeppuBungoMoriTour,
];

type Section = { label: string; h2: string };
type TourRow = { name: string; time: string; beppu: string; extras: string; note: string };
/** `checked` is "today" (17 Nov) or "own" (6 Nov), as on the English row. */
type RouteRow = { route: string; time: string; detail: string; source: string; checked: "today" | "own" };
type HellRow = { hell: string; why: string; area: string; pick: string };

export type YufuinBeppuCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: [string, string];
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The last three badges; the first is the updated label, as on the English page. */
  badges: [string, string, string];
  lead: ReactNode;
  quick: { label: string; stats: [string, string][]; text: ReactNode; ctas: [string, string] };
  day: Section & { p1: ReactNode; p2: ReactNode };
  tours: Section & {
    intro: ReactNode;
    headers: [string, string, string, string, string, string];
    rows: TourRow[];
    note: ReactNode;
    ctas: [string, string, string];
  };
  train: Section & {
    intro: ReactNode;
    headers: [string, string, string, string];
    rows: RouteRow[];
    /** "{source}, {date}" — or "{source}，{date}" in Chinese. */
    sep: string;
    lastChecked: ReactNode;
    going: ReactNode;
    ctas: [string, string];
    note: ReactNode;
  };
  esimLead: string;
  hells: Section & { intro: ReactNode; headers: [string, string, string, string]; rows: HellRow[]; note: ReactNode };
  onsen: Section & { text: ReactNode; cta: string };
  yufuin: Section & { text: ReactNode };
  season: Section & { text: ReactNode };
  kids: Section & { text: ReactNode };
  booking: Section & { p1: ReactNode; p2: ReactNode; ctas: [string, string] };
  /** The four one-line links after the trip-prep block: SUNQ, Dazaifu pass, Harmonyland, Beppu hells. */
  lines: [ReactNode, ReactNode, ReactNode, ReactNode];
  faq: FaqItem[];
  faqHeading?: string;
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

/** `smallLast`: the date column at 0.82rem, as on the English tour and route tables. */
function Table({ headers, rows, smallLast = false }: { headers: string[]; rows: ReactNode[][]; smallLast?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, r) => (
              <tr key={r}>
                {cells.map((cell, i) =>
                  i === 0 ? (
                    <td key={i} className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                      {cell}
                    </td>
                  ) : (
                    <td key={i} style={{ fontSize: smallLast && i === cells.length - 1 ? "0.82rem" : "0.86rem" }}>
                      {cell}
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

const NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const NOTE_TIGHT = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function YufuinBeppuIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
  tourPicks,
}: {
  copy: YufuinBeppuCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's <KlookTripPrep>, after the booking section. */
  tripPrep: ReactNode;
  /** The page's <KlookTourPicks>, after the FAQ. */
  tourPicks: ReactNode;
}) {
  const locale = c.locale;
  const k = (url: string) => klookFor(url, locale);
  const noMori = k(yufuinBeppuNoMoriTour.url);
  const hyotan = k(yufuinHyotanOnsenTour.url);
  const kinrin = k(yufuinKinrinNyoirinjiTour.url);
  const ropeway = k(yufuinBeppuRopewayTour.url);
  const hita = k(yufuinBeppuHitaTour.url);
  const updatedText = c.updatedPrefix(updatedLabel);
  const dates = { today: today(locale), own: own(locale) };
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>
            {c.h1[0]} <br />
            {c.h1[1]}
          </h1>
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

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.lead}</p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            <p className={styles.verdictText}>{c.quick.text}</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={noMori} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                {c.quick.ctas[0]}
              </KlookLink>
              <KlookLink href={hyotan} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                {c.quick.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <Head2 s={c.day} />
          <p className={styles.bodyText}>{c.day.p1}</p>
          <p className={styles.bodyText}>{c.day.p2}</p>
          <Stay22Map place="hakata" locale={locale} />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.tours} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.tours.intro}</p>
          <Table
            smallLast
            headers={c.tours.headers}
            rows={c.tours.rows.map((row, i) => [
              <KlookLink key="t" href={k(TOURS[i].url)} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                {row.name}
              </KlookLink>,
              row.time,
              row.beppu,
              row.extras,
              row.note,
              dates.own,
            ])}
          />
          <p className={styles.bodyText} style={NOTE}>{c.tours.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={noMori} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.tours.ctas[0]}
            </KlookLink>
            <KlookLink href={kinrin} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.tours.ctas[1]}
            </KlookLink>
            <KlookLink href={ropeway} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.tours.ctas[2]}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.train} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.train.intro}</p>
          <Table
            smallLast
            headers={c.train.headers}
            rows={c.train.rows.map((row) => [row.route, row.time, row.detail, `${row.source}${c.train.sep}${dates[row.checked]}`])}
          />
          <p className={styles.bodyText} style={NOTE_TIGHT}>{c.train.lastChecked}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.train.going}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(jrKyushuRailPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.train.ctas[0]}
            </KlookLink>
            <KlookLink href={k(fukuokaPrivateCharter.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.train.ctas[1]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={NOTE_TIGHT}>{c.train.note}</p>
        </section>

        <BookingEsimCard lead={c.esimLead} />

        <section className={styles.comparisonSection}>
          <Head2 s={c.hells} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.hells.intro}</p>
          <Table headers={c.hells.headers} rows={c.hells.rows.map((row) => [row.hell, row.why, row.area, row.pick])} />
          <p className={styles.bodyText} style={NOTE}>{c.hells.note}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.onsen} />
          <p className={styles.bodyText}>{c.onsen.text}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hyotan} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.onsen.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.yufuin} />
          <p className={styles.bodyText}>{c.yufuin.text}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.season} />
          <p className={styles.bodyText}>{c.season.text}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.kids} />
          <p className={styles.bodyText}>{c.kids.text}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.booking} />
          <p className={styles.bodyText}>{c.booking.p1}</p>
          <p className={styles.bodyText}>{c.booking.p2}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={noMori} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.booking.ctas[0]}
            </KlookLink>
            <KlookLink href={hita} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.booking.ctas[1]}
            </KlookLink>
          </div>
        </section>

        {tripPrep}

        {c.lines.map((line, i) => (
          <section key={i} className={styles.bodySection}>
            <p className={styles.bodyText}>{line}</p>
          </section>
        ))}
        <EsimCtaBottom />

        <FaqList items={c.faq} heading={c.faqHeading} />

        {tourPicks}

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={noMori} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[0]}
              </KlookLink>
              <KlookLink href={kinrin} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
