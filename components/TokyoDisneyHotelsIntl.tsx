import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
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
  disneyAmbassadorHotelKlook,
  hanedaLimousineBus,
  hiltonTokyoBayKlook,
  klookEsim,
  naritaLimousineBus,
  sheratonGrandeTokyoBayKlook,
  tokyoDisneyCelebrationHotelKlook,
  tokyoDisneylandHotelKlook,
  tokyoDisneyOneDayPassport,
  tokyoDisneyResortHotels,
  tokyoDisneySameDayCards,
  tokyoDisneySeaHotels,
  tokyoDisneySeaMiraCostaKlook,
  tokyoDisneyStayAreas,
  tokyoStayAreas,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { tripcomHotelListUrl } from "../lib/tripcom-links";
import { agodaCityUrl } from "../lib/agoda-links";
import { JSONLD_LANG, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/tokyo-disney-hotels (task jtk-20270102-TR02).
 *
 * The English page's blocks in the same order: hero, disclosure, the lead paragraph, the Quick
 * Answer box (four stats, the "in short" line and the same two Klook buttons as in English),
 * EsimCtaTop, then the H2s: all 16 hotels (verdict row + 16 rows, Klook / Trip.com / Agoda) /
 * benefits by type (8 rows) / the four types (four H3s with the English buttons, the Good Neighbor
 * table) / closest to DisneySea (verdict row + 6 Klook hotels, map) / Haneda and Narita (verdict
 * row + 13 stops) / Disney vs Partner / park tickets / KlookSameDayCards (3) + the 1-Day Passport
 * button / [KlookTripPrep, rendered by the page file because check-i18n parity reads the page
 * source] / Official Hotels / budget (map) / Tokyo Station (map) / booking (7 rows) / airport /
 * EsimCtaBottom / FAQ (5) / [KlookTourPicks, from the page file for the same reason] / related /
 * banner.
 *
 * Figures, dates and source URLs are the English page's (that file keeps them private and is not
 * edited beyond hreflang): CHECKED 8 Dec 2026, the hotel list and benefits re-read 17 Dec 2026, the
 * park ticket price dated 4 Dec 2026. The Klook products are the English page's, on each edition's
 * locale path with aid=119070 — no spare Klook ad id was left for these editions
 * (data/klook-adids.json spare empty on 1 Jan 2027). Trip.com and Agoda open on the same Urayasu /
 * Tokyo lists as in English.
 */

const SLUG = "tokyo-disney-hotels";

/** The English page's CHECKED_ISO / CHECKED_NEW / TICKET_DATE. */
export const CHECKED_ISO = "2026-12-08";
export const CHECKED_NEW = "2026-12-17";
export const TICKET_ISO = "2026-12-04";
export const dates = (locale: TranslatedLocale) => ({
  own: dateLabel(CHECKED_ISO, locale),
  fresh: dateLabel(CHECKED_NEW, locale),
  ticket: dateLabel(TICKET_ISO, locale),
});

export const DEPOSIT_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba04601fdf7431bafb3f8/";
export const CANCEL_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/683f07a462d50744b85c27ea/";
export const HANEDA_LINE_URL = "https://www.limousinebus.co.jp/en/line/detail/Haneda-TDR/";
export const HANEDA_TIMETABLE_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Haneda-TDR/";
export const NARITA_LINE_URL = "https://www.limousinebus.co.jp/en/line/detail/Narita-TDR/";
export const NARITA_TIMETABLE_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Narita-TDR/";
export const RESORT_LINE_URL = "https://www.tokyodisneyresort.jp/en/tdr/resortline/index.html";
export const GUIDE_URL = "https://www.tokyodisneyresort.jp/en/hotel/guide.html";
export const HOTEL_URL = "https://www.tokyodisneyresort.jp/en/hotel.html";
export const PRIVILEGE_URL = "https://www.tokyodisneyresort.jp/en/hotel/hotel_privilege.html";
export const HAPPY_ENTRY_URL = "https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html";
export const DH_PRIVILEGE_URL = "https://www.tokyodisneyresort.jp/en/hotel/dh/privilege_dh.html";
export const RESERVATION_URL = "https://www.tokyodisneyresort.jp/en/hotel/topics/info/operation/reservation.html";
export const TICKET_URL = "https://www.tokyodisneyresort.jp/en/ticket/index.html";
export const ACCESS_BUS_URL = "https://www.tokyodisneyresort.jp/en/tdr/access/bus.html";
export const RAILWAY_URL = "https://www.tokyodisneyresort.jp/en/tdr/access/railway.html";

/** In-text link style, as on the other translated attraction pages. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;

/** The English page's Klook products on one edition's locale path. */
export function disneyHotelsKlook(locale: TranslatedLocale) {
  return {
    resortHotels: klookFor(tokyoDisneyResortHotels.url, locale),
    disneylandHotel: klookFor(tokyoDisneylandHotelKlook.url, locale),
    miraCosta: klookFor(tokyoDisneySeaMiraCostaKlook.url, locale),
    ambassador: klookFor(disneyAmbassadorHotelKlook.url, locale),
    celebration: klookFor(tokyoDisneyCelebrationHotelKlook.url, locale),
    hilton: klookFor(hiltonTokyoBayKlook.url, locale),
    sheraton: klookFor(sheratonGrandeTokyoBayKlook.url, locale),
    seaHotels: klookFor(tokyoDisneySeaHotels.url, locale),
    shinUrayasu: klookFor(tokyoDisneyStayAreas[1].url, locale),
    tokyoStation: klookFor(tokyoStayAreas[1].url, locale),
    haneda: klookFor(hanedaLimousineBus.url, locale),
    narita: klookFor(naritaLimousineBus.url, locale),
    esim: klookFor(klookEsim.url, locale),
    passport: klookFor(tokyoDisneyOneDayPassport.url, locale),
  };
}

type Section = { label: string; h2: string };
type CardText = { kind: string; label: string; why: string; ctaLabel: string };
type Row3 = [string, string, string];
type Row4 = [string, string, string, string];
type Row5 = [string, string, string, string, string];
type Row6 = [string, string, string, string, string, string];

export type TokyoDisneyHotelsCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The last three badges; the first is the updated label, as on the English page. */
  badges: [string, string, string];
  /** The lead paragraph above the Quick Answer box. */
  lead: ReactNode;
  quick: {
    label: string;
    /** Best overall / inside the resort for less / DisneySea + Haneda / rooms open. */
    stats: [string, string][];
    text: ReactNode;
    /** Resort-area hotels, Tokyo Disneyland Hotel. */
    ctas: [string, string];
  };
  all: Section & {
    intro: ReactNode;
    headers: Row6;
    verdict: Row6;
    /** 16 rows, in the English allHotels order. */
    rows: Row6[];
    note: ReactNode;
    /** Klook, Trip.com, Agoda. */
    ctas: [string, string, string];
    ctaNote: ReactNode;
  };
  benefits: Section & {
    intro: ReactNode;
    headers: Row5;
    /** 8 rows, in the English benefitRows order. */
    rows: Row5[];
    note: ReactNode;
    ctas: [string, string, string];
  };
  types: Section & {
    intro: ReactNode;
    /** MiraCosta, Tokyo Disneyland Hotel, Haneda bus, eSIM. */
    disney: { h3: string; text: ReactNode; ctas: Row4 };
    /** Hilton, Sheraton, Narita bus, eSIM. */
    official: { h3: string; text: ReactNode; ctas: Row4 };
    /** Shin-Urayasu hotels, Haneda bus, eSIM. */
    partner: { h3: string; text: ReactNode; ctas: Row3; note: ReactNode };
    neighbor: {
      h3: string;
      text: ReactNode;
      headers: Row3;
      verdict: Row3;
      /** 9 rows, in the resort's map order. */
      rows: Row3[];
      note: ReactNode;
      /** Tokyo hotels on Klook, Trip.com, Agoda. */
      ctas: Row3;
      more: ReactNode;
    };
  };
  closest: Section & {
    intro: ReactNode;
    headers: Row3;
    verdict: Row3;
    /** Tokyo Disneyland Hotel, MiraCosta, Ambassador, Celebration, Hilton, Sheraton: [name, type, getting there]. */
    rows: Row3[];
    note: ReactNode;
    /** Tokyo Disneyland Hotel, Ambassador, hotels near DisneySea. */
    ctas: Row3;
    mapLabel: string;
  };
  airportStops: Section & {
    intro: ReactNode;
    headers: Row4;
    verdict: Row4;
    /** 13 stops, in loop order. */
    rows: Row4[];
    note: ReactNode;
    after: ReactNode;
    /** MiraCosta, Ambassador, Haneda bus, Narita bus. */
    ctas: Row4;
  };
  worth: Section & { text: ReactNode; text2: ReactNode; ctas: [string, string] };
  tickets: Section & { text: ReactNode };
  /** In tokyoDisneySameDayCards order: Maihama hotels, Haneda bus, eSIM. */
  sameDay: { heading: string; cards: [CardText, CardText, CardText] };
  passportCta: string;
  official: Section & { text: ReactNode; ctas: [string, string] };
  budget: Section & { text: ReactNode; ctas: [string, string]; mapLabel: string };
  station: Section & { text: ReactNode; cta: string; mapLabel: string };
  booking: Section & {
    intro: ReactNode;
    headers: Row3;
    /** 7 rows, in the English bookingRows order. */
    rows: Row3[];
    note: ReactNode;
    after: ReactNode;
    ctas: Row3;
  };
  airport: Section & { text: ReactNode; ctas: [string, string] };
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

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
      {children}
    </h3>
  );
}

const CELL = { fontSize: "0.86rem" } as const;
const FIRST = { fontSize: "0.88rem" } as const;
const small = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ctaRow = { marginTop: "1rem" } as const;

/** A table whose first column is the row label; rows may hold links. */
function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
                    <td key={j} className={styles.tdProvider} style={FIRST}>
                      {c}
                    </td>
                  ) : (
                    <td key={j} style={CELL}>
                      {c}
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

function K({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <KlookLink href={href} target="_blank" rel={KLOOK_REL} className={primary ? styles.verdictBtn : styles.pickCta}>
      {children}
    </KlookLink>
  );
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {children}
    </a>
  );
}

export default function TokyoDisneyHotelsIntl({
  copy: c,
  updated,
  tripPrep,
  tourPicks,
}: {
  copy: TokyoDisneyHotelsCopy;
  updated: PageUpdated;
  /** The page's <KlookTripPrep>, after the same-day cards and the 1-Day Passport button. */
  tripPrep: ReactNode;
  /** The page's <KlookTourPicks>, after the FAQ. */
  tourPicks: ReactNode;
}) {
  const locale = c.locale;
  const k = disneyHotelsKlook(locale);
  const tripcomUrayasu = tripcomHotelListUrl("urayasu", SLUG);
  const agodaUrayasu = agodaCityUrl("urayasu", locale, SLUG);
  const tripcomTokyo = tripcomHotelListUrl("tokyo", SLUG);
  const agodaTokyo = agodaCityUrl("tokyo", locale, SLUG);
  const updatedText = c.updatedPrefix(monthLabel(updated.iso, locale));
  const sameDayCards = tokyoDisneySameDayCards.map((card, i) => ({ ...card, ...c.sameDay.cards[i], url: klookFor(card.url, locale) }));
  const closestUrls = [k.disneylandHotel, k.miraCosta, k.ambassador, k.celebration, k.hilton, k.sheraton];
  const closestRows: ReactNode[][] = [
    c.closest.verdict,
    ...c.closest.rows.map(([name, type, getting], i) => [
      <KlookLink key={name} href={closestUrls[i]} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
        {name}
      </KlookLink>,
      type,
      getting,
    ]),
  ];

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
            <div className={styles.pickCtaRow} style={ctaRow}>
              <K href={k.resortHotels} primary>
                {c.quick.ctas[0]}
              </K>
              <K href={k.disneylandHotel} primary>
                {c.quick.ctas[1]}
              </K>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* All 16 hotels */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.all} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.all.intro}
          </p>
          <Table head={c.all.headers} rows={[c.all.verdict, ...c.all.rows]} />
          <p className={styles.bodyText} style={small}>
            {c.all.note}
          </p>
          <div data-placement="tokyo-disney-hotels-table" data-product-type="hotel" style={{ marginTop: "1rem" }}>
            <div className={styles.pickCtaRow}>
              <K href={k.resortHotels} primary>
                {c.all.ctas[0]}
              </K>
              <Ext href={tripcomUrayasu}>{c.all.ctas[1]}</Ext>
              <Ext href={agodaUrayasu}>{c.all.ctas[2]}</Ext>
            </div>
            <p className={styles.bodyText} style={small}>
              {c.all.ctaNote}
            </p>
          </div>
        </section>

        {/* Benefits by type */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.benefits} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.benefits.intro}
          </p>
          <Table head={c.benefits.headers} rows={c.benefits.rows} />
          <p className={styles.bodyText} style={small}>
            {c.benefits.note}
          </p>
          <div data-placement="tokyo-disney-hotels-benefits" data-product-type="hotel" className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.resortHotels} primary>
              {c.benefits.ctas[0]}
            </K>
            <Ext href={tripcomUrayasu}>{c.benefits.ctas[1]}</Ext>
            <Ext href={agodaUrayasu}>{c.benefits.ctas[2]}</Ext>
          </div>
        </section>

        {/* The four types */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.types} />
          <p className={styles.bodyText}>{c.types.intro}</p>

          <H3>{c.types.disney.h3}</H3>
          <p className={styles.bodyText}>{c.types.disney.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.miraCosta}>{c.types.disney.ctas[0]}</K>
            <K href={k.disneylandHotel}>{c.types.disney.ctas[1]}</K>
            <K href={k.haneda}>{c.types.disney.ctas[2]}</K>
            <K href={k.esim}>{c.types.disney.ctas[3]}</K>
          </div>

          <H3>{c.types.official.h3}</H3>
          <p className={styles.bodyText}>{c.types.official.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.hilton}>{c.types.official.ctas[0]}</K>
            <K href={k.sheraton}>{c.types.official.ctas[1]}</K>
            <K href={k.narita}>{c.types.official.ctas[2]}</K>
            <K href={k.esim}>{c.types.official.ctas[3]}</K>
          </div>

          <H3>{c.types.partner.h3}</H3>
          <p className={styles.bodyText}>{c.types.partner.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.shinUrayasu}>{c.types.partner.ctas[0]}</K>
            <K href={k.haneda}>{c.types.partner.ctas[1]}</K>
            <K href={k.esim}>{c.types.partner.ctas[2]}</K>
          </div>
          <p className={styles.bodyText} style={small}>
            {c.types.partner.note}
          </p>

          <H3>{c.types.neighbor.h3}</H3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.types.neighbor.text}
          </p>
          <Table head={c.types.neighbor.headers} rows={[c.types.neighbor.verdict, ...c.types.neighbor.rows]} />
          <p className={styles.bodyText} style={small}>
            {c.types.neighbor.note}
          </p>
          <div data-placement="tokyo-disney-hotels-good-neighbor" data-product-type="hotel" className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.tokyoStation} primary>
              {c.types.neighbor.ctas[0]}
            </K>
            <Ext href={tripcomTokyo}>{c.types.neighbor.ctas[1]}</Ext>
            <Ext href={agodaTokyo}>{c.types.neighbor.ctas[2]}</Ext>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.types.neighbor.more}
          </p>
        </section>

        {/* Closest to DisneySea */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.closest} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.closest.intro}
          </p>
          <Table head={c.closest.headers} rows={closestRows} />
          <p className={styles.bodyText} style={small}>
            {c.closest.note}
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.disneylandHotel}>{c.closest.ctas[0]}</K>
            <K href={k.ambassador}>{c.closest.ctas[1]}</K>
            <K href={k.seaHotels}>{c.closest.ctas[2]}</K>
          </div>
          <Stay22Map address="Tokyo Disney Resort, Urayasu, Japan" label={c.closest.mapLabel} locale={locale} />
        </section>

        {/* Haneda and Narita */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.airportStops} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.airportStops.intro}
          </p>
          <Table head={c.airportStops.headers} rows={[c.airportStops.verdict, ...c.airportStops.rows]} />
          <p className={styles.bodyText} style={small}>
            {c.airportStops.note}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.airportStops.after}
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.miraCosta}>{c.airportStops.ctas[0]}</K>
            <K href={k.ambassador}>{c.airportStops.ctas[1]}</K>
            <K href={k.haneda}>{c.airportStops.ctas[2]}</K>
            <K href={k.narita}>{c.airportStops.ctas[3]}</K>
          </div>
        </section>

        {/* Disney vs Partner */}
        <section className={styles.bodySection}>
          <Head2 s={c.worth} />
          <p className={styles.bodyText}>{c.worth.text}</p>
          <p className={styles.bodyText}>{c.worth.text2}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.disneylandHotel}>{c.worth.ctas[0]}</K>
            <K href={k.miraCosta}>{c.worth.ctas[1]}</K>
          </div>
        </section>

        {/* Park tickets */}
        <section className={styles.bodySection}>
          <Head2 s={c.tickets} />
          <p className={styles.bodyText}>{c.tickets.text}</p>
        </section>

        <KlookSameDayCards heading={c.sameDay.heading} cards={sameDayCards} locale={locale} />

        <div className={styles.pickCtaRow} style={ctaRow}>
          <K href={k.passport}>{c.passportCta}</K>
        </div>

        {tripPrep}

        {/* Official Hotels */}
        <section className={styles.bodySection}>
          <Head2 s={c.official} />
          <p className={styles.bodyText}>{c.official.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.hilton}>{c.official.ctas[0]}</K>
            <K href={k.sheraton}>{c.official.ctas[1]}</K>
          </div>
        </section>

        {/* Budget */}
        <section className={styles.bodySection}>
          <Head2 s={c.budget} />
          <p className={styles.bodyText}>{c.budget.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.celebration}>{c.budget.ctas[0]}</K>
            <K href={k.shinUrayasu}>{c.budget.ctas[1]}</K>
          </div>
          <Stay22Map address="Shin-Urayasu, Urayasu, Japan" label={c.budget.mapLabel} locale={locale} />
        </section>

        {/* Tokyo Station */}
        <section className={styles.bodySection}>
          <Head2 s={c.station} />
          <p className={styles.bodyText}>{c.station.text}</p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.tokyoStation}>{c.station.cta}</K>
          </div>
          <Stay22Map address="Tokyo Station, Tokyo, Japan" label={c.station.mapLabel} locale={locale} />
        </section>

        {/* Booking */}
        <section className={styles.comparisonSection}>
          <Head2 s={c.booking} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.booking.intro}
          </p>
          <Table head={c.booking.headers} rows={c.booking.rows} />
          <p className={styles.bodyText} style={small}>
            {c.booking.note}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.booking.after}
          </p>
          <div data-placement="tokyo-disney-hotels-booking" data-product-type="hotel" className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.resortHotels} primary>
              {c.booking.ctas[0]}
            </K>
            <Ext href={tripcomUrayasu}>{c.booking.ctas[1]}</Ext>
            <Ext href={agodaUrayasu}>{c.booking.ctas[2]}</Ext>
          </div>
        </section>

        {/* From the airport */}
        <section className={styles.bodySection}>
          <Head2 s={c.airport} />
          <p className={styles.bodyText}>{c.airport.text}</p>
          <div data-placement="tokyo-disney-hotels-airport" data-product-type="transfer" className={styles.pickCtaRow} style={ctaRow}>
            <K href={k.haneda} primary>
              {c.airport.ctas[0]}
            </K>
            <K href={k.narita}>{c.airport.ctas[1]}</K>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        {tourPicks}

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k.resortHotels} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[0]}
              </KlookLink>
              <KlookLink href={k.disneylandHotel} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.ctas[1]}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
