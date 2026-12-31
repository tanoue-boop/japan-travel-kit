import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import Stay22Map from "./Stay22Map";
import EsimPriceCtas from "./EsimPriceCtas";
import { GygCompareButton } from "./GygCompare";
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
  fujiCherryBlossomHakoneTour,
  fujiKawaguchikoFlowerTour,
  jrPassWholeJapan,
  kyotoCherryBlossomTour,
  kyotoNightCherryBlossomTour,
  kyotoStayAreas,
  tokyoStayAreas,
  yoshinoCherryBlossomTour,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { GygListing } from "../lib/gyg-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/japan-cherry-blossom-season (task jtk-20270101-TR03).
 *
 * The English page's blocks in the same order: hero, disclosure, the Quick Answer box (four stats and
 * the answer-first paragraph, no CTA — the English page has no ad above its first H2), then the H2s —
 * when (city table) / where (spot table) / hotels (Ueno and Gion Stay22 maps, three Klook hotel
 * buttons) / tours (five-tour table, five Klook buttons and the GetYourGuide button) / rail passes
 * (JR Pass button) / missed it (table) / EsimPriceCtas / FAQ / related / closing banner. The English
 * page has no KlookTripPrep or KlookTourPicks.
 *
 * Dates, fees, the check date (22 Dec 2026) and the source URLs are the English page's, unchanged
 * (that file keeps them private and is not edited beyond hreflang); no forecast is added. The Klook
 * products are the English page's, on each edition's locale path with aid=119070 — no spare Klook ad
 * id was left for these editions.
 */

/** The English page's CHECKED_ISO. */
export const checked = (locale: TranslatedLocale) => dateLabel("2026-12-22", locale);

export const SRC = {
  jmaBloom: "https://www.data.jma.go.jp/sakura/data/sakura003_07.html",
  jmaFull: "https://www.data.jma.go.jp/sakura/data/sakura004_07.html",
  jmc: "https://n-kishou.com/corp/news-contents/sakura/",
  gyoen: "https://policies.env.go.jp/national-garden/shinjukugyoen/english/guide/information/",
  gyoenSakura: "https://policies.env.go.jp/national-garden/shinjukugyoen/highlights/sakura/",
  ueno: "https://www.tokyo-park.or.jp/park/ueno/",
  meguro: "https://www.city.meguro.tokyo.jp/meguroplus/20230322.html",
  maruyama: "https://ja.kyoto.travel/event/single.php?event_id=4081",
  arashiyama: "https://ja.kyoto.travel/flower/sakura/single.php?flower_id=1122",
  nishinomaru: "https://osaka-info.jp/en/spot/osaka-castle-nishinomaru-garden/",
  yoshino: "https://www.town.yoshino.nara.jp/promotion/kankojoho/yoshinoyama/ohanamijoho/1413.html",
  hirosaki: "https://www.hirosakipark.jp/price.html",
  hirosakiFest: "https://www.hirosakipark.jp/sakura/",
  himeji: "https://www.himejicastle.jp/en/",
  kawaguchiko: "https://fujisan.ne.jp/news/5698/",
};

export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

const SLUG = "japan-cherry-blossom-season";

/** The English page's GetYourGuide listing (search index, 22 Dec 2026). */
const gygJapanCherryBlossom: GygListing = {
  title: "Cherry blossom experiences in Japan",
  what: "GetYourGuide's Japan cherry blossom category: guided hanami walks, Shinjuku Gyoen and Meguro River strolls and seasonal cruises",
  url: "https://www.getyourguide.com/japan-l169034/cherry-blossom-experiences-tc2507/",
};

type Section = { label: string; h2: string };

export type CherryBlossomCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The English page's four badges, in order. */
  badges: [string, string, string, string];
  quick: { label: string; stats: [string, string][]; text: ReactNode };
  /** City table: 9 rows of [city, normal bloom, normal full bloom, 2027 forecast, 2026 actual]; row 1 is the answer. */
  when: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** Spot table: 12 rows of [spot, when, admission, night, good to know]; row 1 is the short answer. */
  spots: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** Buttons: Ueno / Asakusa, Gion / Higashiyama, Kyoto Station. */
  hotels: Section & { intro: ReactNode; ctas: [string, string, string]; note: ReactNode };
  /**
   * Tour table rows in the English order: Fuji + Hakone, Fuji lakes flowers, Yoshino, Kyoto, Kyoto night —
   * each [title, what it covers, departs]. Buttons in the English order: Fuji, Yoshino, Kyoto / Kyoto night,
   * Fuji lakes flowers.
   */
  tours: Section & {
    intro: ReactNode;
    headers: [string, string, string];
    rows: string[][];
    ctas: [string, string, string, string, string];
    note: ReactNode;
  };
  pass: Section & { text: ReactNode; cta: string };
  miss: Section & { intro: ReactNode; headers: [string, string, string]; rows: string[][]; note: ReactNode };
  esimLead: string;
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

/** The English SimpleTable: first cell of the first row in bold. */
function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
            {rows.map((row, r) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.84rem" }}>
                    {r === 0 && i === 0 ? <strong>{cell}</strong> : cell}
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

function CtaRow({ children }: { children: ReactNode }) {
  return <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>{children}</div>;
}

function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
      {children}
    </KlookLink>
  );
}

const NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function CherryBlossomIntl({
  copy: c,
  updated,
  updatedLabel,
}: {
  copy: CherryBlossomCopy;
  updated: PageUpdated;
  updatedLabel: string;
}) {
  const locale = c.locale;
  const k = (url: string) => klookFor(url, locale);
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
          <p className={styles.heroSubtitle}>{c.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {c.badges.map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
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

        <section className={styles.comparisonSection}>
          <Head2 s={c.when} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.when.intro}</p>
          <SimpleTable head={c.when.headers} rows={c.when.rows} />
          <p className={styles.bodyText} style={NOTE}>{c.when.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.spots} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.spots.intro}</p>
          <SimpleTable head={c.spots.headers} rows={c.spots.rows} />
          <p className={styles.bodyText} style={NOTE}>{c.spots.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.hotels} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.hotels.intro}</p>
          <Stay22Map place="ueno" locale={locale} />
          <Stay22Map place="gion" locale={locale} />
          <CtaRow>
            <K href={k(tokyoStayAreas[2].url)}>{c.hotels.ctas[0]}</K>
            <K href={k(kyotoStayAreas[2].url)}>{c.hotels.ctas[1]}</K>
            <K href={k(kyotoStayAreas[0].url)}>{c.hotels.ctas[2]}</K>
          </CtaRow>
          <p className={styles.bodyText} style={NOTE}>{c.hotels.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.tours} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.tours.intro}</p>
          <SimpleTable head={c.tours.headers} rows={c.tours.rows} />
          <CtaRow>
            <K href={k(fujiCherryBlossomHakoneTour.url)}>{c.tours.ctas[0]}</K>
            <K href={k(yoshinoCherryBlossomTour.url)}>{c.tours.ctas[1]}</K>
            <K href={k(kyotoCherryBlossomTour.url)}>{c.tours.ctas[2]}</K>
          </CtaRow>
          <CtaRow>
            <K href={k(kyotoNightCherryBlossomTour.url)}>{c.tours.ctas[3]}</K>
            <K href={k(fujiKawaguchikoFlowerTour.url)}>{c.tours.ctas[4]}</K>
            <GygCompareButton slug={SLUG} listing={gygJapanCherryBlossom} locale={locale} />
          </CtaRow>
          <p className={styles.bodyText} style={NOTE}>{c.tours.note}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.pass} />
          <p className={styles.bodyText}>{c.pass.text}</p>
          <CtaRow>
            <K href={k(jrPassWholeJapan.url)}>{c.pass.cta}</K>
          </CtaRow>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.miss} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.miss.intro}</p>
          <SimpleTable head={c.miss.headers} rows={c.miss.rows} />
          <p className={styles.bodyText} style={NOTE}>{c.miss.note}</p>
        </section>

        <EsimPriceCtas placement="cherry-blossom-esim" lead={c.esimLead} />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
          </div>
        </div>
      </div>
    </>
  );
}
