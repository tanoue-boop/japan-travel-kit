import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import HotelStayBlock from "./HotelStayBlock";
import BookingEsimCard from "./BookingEsimCard";
import EsimQuickLine from "./EsimQuickLine";
import Stay22Map from "./Stay22Map";
import WinterSkiSameDayCards from "./WinterSkiSameDayCards";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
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
  hakubaAirportShuttleBus,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  naganoHakubaShuttleBus,
  whereToStayHakubaTripPrep,
  type KlookTripPrepItem,
} from "../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../lib/klook-links-a35";
import { klookFor } from "../lib/klook-locale";
import { tripcomHotelListUrl, tripcomSub1 } from "../lib/tripcom-links";
import { agodaCityUrl } from "../lib/agoda-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/where-to-stay-in-hakuba (task jtk-20261230-TR03).
 *
 * The English page's blocks in the same order: disclosure, the Quick Answer box whose one button
 * jumps to the Stay22 map (the only affiliate-led element above the first H2, as in English), then
 * the H2s — prices / where to stay / type of stay / ski-in or shuttle / map (Stay22, lift-ticket
 * paragraph, WinterSkiSameDayCards) / HotelStayBlock / EsimCtaTop / Echoland or Happo / Goryu side /
 * when to book / EsimQuickLine / [KlookTripPrep, in the page file] / BookingEsimCard / EsimCtaBottom /
 * FAQ / related / closing banner.
 *
 * Figures, check dates, source URLs, the Stay22 address and the hotel buttons are the English
 * page's (that file keeps its constants private and is not edited beyond hreflang). Klook links go
 * to the edition's storefront through klookFor; Trip.com and Agoda carry the edition's sub id
 * ("ko-where-to-stay-in-hakuba"), as HotelStayBlock does on translated pages.
 */

export const HV_TIMETABLE_URL = "https://www.hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf";
export const HV_SHUTTLE_URL = "https://www.hakubavalley.com/en/access_en/shuttlebus_en/";
export const HAPPO_STAY_URL = "https://www.happo-one.jp/en/association/accommodation/";
export const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
export const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
export const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
export const HAPPO_TICKET_URL = "https://www.happo-one.jp/en/ticket/";
export const HAPPO_REOPEN_URL = "https://www.happo-one.jp/en/news/40159/";
export const HV_RESORTS_URL = "https://www.hakubavalley.com/en/ski_resort_info_en/";

/** The English page's check dates: CHECKED, PRIOR, NOW, PRICE_READ. */
export const dates = (locale: TranslatedLocale) => ({
  CHECKED: dateLabel("2026-11-30", locale),
  PRIOR: dateLabel("2026-11-28", locale),
  NOW: dateLabel("2026-12-18", locale),
  PRICE_READ: dateLabel("2026-12-29", locale),
});

const SLUG = "where-to-stay-in-hakuba";
export const tripcomUrl = (locale: TranslatedLocale) => tripcomHotelListUrl("hakuba", tripcomSub1(SLUG, locale));
const agodaUrl = (locale: TranslatedLocale) => agodaCityUrl("hakuba", locale, tripcomSub1(SLUG, locale));

/** Outbound source link, as the English page's ext(). */
export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

/** Inline link style for internal links in body text. */
export const L = { fontWeight: 600 } as const;

/** whereToStayHakubaTripPrep on the edition's Klook path, in its words. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
export const tripPrepItems = (locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] => {
  if (words.length !== whereToStayHakubaTripPrep.length) {
    throw new Error(`expected ${whereToStayHakubaTripPrep.length} items, got ${words.length}`);
  }
  return whereToStayHakubaTripPrep.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
};

type Section = { label: string; h2: string };

export type WhereToStayHakubaCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  desc: string;
  h1: ReactNode;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  subtitle: ReactNode;
  /** Three badges; the first ("Updated …") is built from the page date. */
  badges: [string, string, string];
  quick: { label: string; stats: [[string, string], [string, string], [string, string]]; text: ReactNode; mapCta: string };
  prices: Section & {
    intro: ReactNode;
    head: string[];
    rows: ReactNode[][];
    areaIntro: ReactNode;
    areaHead: string[];
    areaRows: ReactNode[][];
    note: ReactNode;
    tripcomCta: string;
    klookCta: string;
  };
  compare: Section & {
    intro: ReactNode;
    head: string[];
    verdict: ReactNode[];
    /** Happo, Wadano, Echoland, Goryu / Hakuba47: area, best for, to the lifts, arriving by bus. */
    rows: [string, string, string, string][];
    bookHotels: string;
    bookGoryu: string;
    note: ReactNode;
  };
  types: Section & { intro: ReactNode; head: string[]; rows: ReactNode[][]; note: ReactNode; klookCta: string; tripcomCta: string; agodaCta: string };
  ski: Section & { intro: ReactNode; head: string[]; rows: ReactNode[][]; note: ReactNode };
  map: Section & { intro: ReactNode; mapLabel: string; lift: ReactNode };
  hotelBlock: { heading: string; intro: string };
  echoland: Section & { para: ReactNode; note: ReactNode; hotelsCta: string; rentalCta: string };
  goryu: Section & { para: ReactNode; note: ReactNode; cta: string };
  booking: Section & {
    intro: ReactNode;
    availHead: string[];
    availRows: ReactNode[][];
    availNote: ReactNode;
    calHead: string[];
    calRows: ReactNode[][];
    calNote: ReactNode;
    para: ReactNode;
    paraNote: ReactNode;
    hotelsCta: string;
    naganoCta: string;
    airportCta: string;
  };
  bookingLead: string;
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; hotelsCta: string; naganoCta: string };
};

const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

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
              {head.map((h, i) => (
                <th key={i}>{h}</th>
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

export default function WhereToStayHakubaIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: WhereToStayHakubaCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's <KlookTripPrep> ("what to book with a Hakuba room"), after EsimQuickLine. */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const hotels = klookFor(hakubaHotelsUrl, locale);
  const goryu = klookFor(hakubaGoryu47LiftRental.url, locale);
  const rental = klookFor(hakubaSkiSnowboardRental.url, locale);
  const naganoBus = klookFor(naganoHakubaShuttleBus.url, locale);
  const airportBus = klookFor(hakubaAirportShuttleBus.url, locale);
  const tripcom = tripcomUrl(locale);
  const agoda = agodaUrl(locale);
  const updatedText = c.updatedPrefix(updatedLabel);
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
          <p className={styles.heroSubtitle}>{c.subtitle}</p>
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
            {/* The one affiliate-led element above the first H2 is the jump to the Stay22 map, as in English. */}
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href="#hakuba-map" className={styles.verdictBtn}>
                {c.quick.mapCta}
              </a>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <Head2 s={c.prices} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.prices.intro}</p>
          <SimpleTable head={c.prices.head} rows={c.prices.rows} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", marginBottom: "1rem" }}>{c.prices.areaIntro}</p>
          <SimpleTable head={c.prices.areaHead} rows={c.prices.areaRows} />
          <p className={styles.bodyText} style={note}>{c.prices.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="hakuba-price-table" data-product-type="hotel">
            <a href={tripcom} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              {c.prices.tripcomCta}
            </a>
            <KlookLink href={hotels} adPlacement="hakuba-price-table" {...kBtn} className={styles.pickCta}>
              {c.prices.klookCta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.compare} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.compare.intro}</p>
          <SimpleTable
            head={c.compare.head}
            rows={[
              c.compare.verdict,
              ...c.compare.rows.map((r, i) => [
                ...r,
                i === 3 ? (
                  <KlookLink key="b" href={goryu} {...kBtn}>{c.compare.bookGoryu}</KlookLink>
                ) : (
                  <KlookLink key="b" href={hotels} {...kBtn}>{c.compare.bookHotels}</KlookLink>
                ),
              ]),
            ]}
          />
          <p className={styles.bodyText} style={note}>{c.compare.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.types} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.types.intro}</p>
          <SimpleTable head={c.types.head} rows={c.types.rows} />
          <p className={styles.bodyText} style={note}>{c.types.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="hakuba-area-table" data-product-type="hotel">
            <KlookLink href={hotels} adPlacement="hakuba-area-table" {...kBtn} className={styles.pickCta}>
              {c.types.klookCta}
            </KlookLink>
            <a href={tripcom} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              {c.types.tripcomCta}
            </a>
            <a href={agoda} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.pickCta}>
              {c.types.agodaCta}
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.ski} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.ski.intro}</p>
          <SimpleTable head={c.ski.head} rows={c.ski.rows} />
          <p className={styles.bodyText} style={note}>{c.ski.note}</p>
        </section>

        <section className={styles.bodySection} id="hakuba-map">
          <Head2 s={c.map} />
          <p className={styles.bodyText}>{c.map.intro}</p>
          <Stay22Map address="Hakuba, Nagano, Japan" label={c.map.mapLabel} locale={locale} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.map.lift}</p>
          <WinterSkiSameDayCards page="hakuba" />
        </section>

        <HotelStayBlock city="hakuba" heading={c.hotelBlock.heading} intro={c.hotelBlock.intro} mapArea={false} />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <Head2 s={c.echoland} />
          <p className={styles.bodyText}>{c.echoland.para}</p>
          <p className={styles.bodyText} style={note}>{c.echoland.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hotels} {...kBtn} className={styles.pickCta}>
              {c.echoland.hotelsCta}
            </KlookLink>
            <KlookLink href={rental} {...kBtn} className={styles.pickCta}>
              {c.echoland.rentalCta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.goryu} />
          <p className={styles.bodyText}>{c.goryu.para}</p>
          <p className={styles.bodyText} style={note}>{c.goryu.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={goryu} {...kBtn} className={styles.pickCta}>
              {c.goryu.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.booking} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.booking.intro}</p>
          <SimpleTable head={c.booking.availHead} rows={c.booking.availRows} />
          <p className={styles.bodyText} style={note}>{c.booking.availNote}</p>
          <SimpleTable head={c.booking.calHead} rows={c.booking.calRows} />
          <p className={styles.bodyText} style={note}>{c.booking.calNote}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.booking.para}</p>
          <p className={styles.bodyText} style={note}>{c.booking.paraNote}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hotels} {...kBtn} className={styles.pickCta}>
              {c.booking.hotelsCta}
            </KlookLink>
            <KlookLink href={naganoBus} {...kBtn} className={styles.pickCta}>
              {c.booking.naganoCta}
            </KlookLink>
            <KlookLink href={airportBus} {...kBtn} className={styles.pickCta}>
              {c.booking.airportCta}
            </KlookLink>
          </div>
        </section>

        <EsimQuickLine />

        {tripPrep}

        <BookingEsimCard lead={c.bookingLead} />

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hotels} {...kBtn} className={styles.ctaBannerBtn}>
                {c.banner.hotelsCta}
              </KlookLink>
              <KlookLink href={naganoBus} {...kBtn} className={styles.ctaBannerBtn}>
                {c.banner.naganoCta}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
