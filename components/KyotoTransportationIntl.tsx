import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import EsimQuickLine from "./EsimQuickLine";
import BookingEsimCard from "./BookingEsimCard";
import KlookStayAreas from "./KlookStayAreas";
import KlookLink from "./KlookLink";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  KLOOK_REL,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import {
  jrKansaiAreaPass,
  kyotoStayAreas,
  kyotoTransportTripPrep,
  kyotoTransportationArrivalPrep,
  type KlookTripPrepItem,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/kyoto-transportation (task jtk-20261229-TR02).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order: the
 * fares-and-payment answer with its table, the route answer, "book before you land" (KlookTripPrep,
 * H3), the arrival links, EsimQuickLine, then the same H2s — routes from Kyoto Station, cost of each
 * mode, is the bus free, how city buses work, crowded buses, the subway, ICOCA, the bus day pass,
 * "book for the same day" (KlookTripPrep), where to stay (KlookStayAreas), getting here from Tokyo or
 * Kansai Airport, other tips, FAQ, related guides and the eSIM banner. Both KlookTripPrep blocks are
 * rendered in the page files because check-i18n parity reads the page source.
 *
 * The figures below are the English page's constants, copied unchanged (that page keeps them private
 * and its file is not edited beyond hreflang): check dates 5 Nov, 21 Nov and 11 Dec 2026, the Klook
 * products (Suica 16917, Kyoto Subway & Bus 118071, HARUKA 18400, JR Pass 1420, jrKansaiAreaPass),
 * and the Kyoto City Transportation Bureau source URLs.
 */

// ---------------------------------------------------------------------------
// Figures and sources — the English page's constants, unchanged.
// ---------------------------------------------------------------------------

/** Route table rows JR Sagano Line / Emmachi / Tofukuji, and Keihan / Randen fares. */
export const CHECKED_ISO = "2026-11-05";
/** WEST QR HARUKA, ICOCA and the day-pass rules. */
export const PASS_CHECKED_ISO = "2026-11-21";
/** City bus, EX bus, subway, Fushimi Inari and Kiyomizu-dera rows, payment rules. */
export const RECHECKED_ISO = "2026-12-11";

export const dl = (iso: string, locale: TranslatedLocale) => dateLabel(iso, locale);

export const KOTSU = "https://www.city.kyoto.lg.jp/kotsu/page/";
export const OFFICIAL_REL = "noopener noreferrer";
export const SRC = {
  busFares: `${KOTSU}0000240682.html`,
  subwayFares: `${KOTSU}0000240757.html`,
  howToRideBusEn: "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/bus/howtoride_bus_1_0.html",
  residentFare: `${KOTSU}0000351261.html`,
  howToRide: `${KOTSU}0000324695.html`,
  dayPass: `${KOTSU}0000028378.html`,
  busDayPassWithdrawn: `${KOTSU}0000028337.html`,
  fareBusJa: "https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_bus.html",
  fareTikaJa: "https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_tika.html",
  limitedExpressJa: "https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/bus/limited_express.html",
  jrOdekake: "https://www.jr-odekake.net/",
  kyotoTravel: "https://kyoto.travel/en/",
  inari: "https://inari.jp/en/access/",
  kiyomizu: "https://www.kiyomizudera.or.jp/access/",
} as const;

const PASS_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1266287&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F118071-kyoto-city-subway-and-bus-ticket%2F";
const SUICA_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F";
const HARUKA_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265372&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18400-jr-haruka-airport-express-train-tickets-osaka%2F";
const JR_PASS_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F";

/** Inline link style used throughout the English page. */
export const L = { color: "var(--text)", fontWeight: 600 } as const;
const NOTE = { fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const CAPTION = { captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", textAlign: "left", color: "var(--text-muted)" } as const;
const H3 = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;

type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
/** kyotoTransportationArrivalPrep (Kyoto day tour, Kansai Area Pass, HARUKA, eSIM) on the edition's Klook path. */
export const arrivalItems = (locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] =>
  kyotoTransportationArrivalPrep.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
/** kyotoTransportTripPrep (bus day, Fushimi Inari walk, Arashiyama tour, two hotel areas, shinkansen, eSIM). */
export const sameDayItems = (locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] =>
  kyotoTransportTripPrep.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

type Section = { label: string; h2: string };
type Tip = { title: string; desc: string };
export type RouteRow = { to: string; route: string; time: string; fare: string };
export type FareRow = { mode: string; useFor: string; adult: string; child: string; ic: string };

export type KyotoTransportationCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  badges: [string, string, string];
  answer: ReactNode;
  /** First row is the answer row, as on the English page. */
  pay: { headers: [string, string, string]; rows: [string, string, string][]; note: ReactNode };
  routeAnswer: ReactNode;
  gettingTo: ReactNode;
  routes: Section & {
    intro: ReactNode;
    caption: ReactNode;
    headers: [string, string, string, string];
    verdict: string;
    rows: RouteRow[];
    note: ReactNode;
    more: ReactNode;
  };
  quick: { label: string; stats: [[string, string], [string, string], [string, string]]; cta: string };
  fares: Section & {
    intro: ReactNode;
    caption: ReactNode;
    headers: [string, string, string, string, string];
    rows: FareRow[];
    note: ReactNode;
    carH3: string;
    carPara: ReactNode;
  };
  busFree: Section & { para: ReactNode; howMuchH3: string; howMuchPara: ReactNode; touristH3: string; touristPara: ReactNode };
  cityBus: Section & { intro: ReactNode; tips: Tip[] };
  crowds: Section & { intro: ReactNode; tips: Tip[] };
  subway: Section & { intro: ReactNode; lines: [Tip, Tip, Tip] };
  icoca: Section & { paras: [ReactNode, ReactNode]; cta: string };
  dayPass: Section & { para: ReactNode; note: ReactNode; more: ReactNode; passCta: string; kansaiCta: string };
  stay: { heading: string; intro: string; areas: { area: string; why: string }[] };
  gettingHere: Section & { para: ReactNode; harukaCta: string; jrPassCta: string };
  bookingLead: string;
  tips: Section & { items: Tip[] };
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string; href: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

function Steps({ items }: { items: Tip[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((tip, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{tip.title}</p>
            <p className={styles.stepDesc}>{tip.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const TRAIN_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="14" rx="3" />
    <line x1="4" y1="10" x2="20" y2="10" />
    <path d="M7 21l2-4" /><path d="M17 21l-2-4" />
    <line x1="7" y1="21" x2="17" y2="21" />
  </svg>
);
const TRANSFER_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9" />
    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
    <polyline points="7 23 3 19 7 15" />
    <path d="M21 13v2a4 4 0 0 1-4 4H3" />
  </svg>
);
const SUBWAY_ICONS = [TRAIN_ICON, TRAIN_ICON, TRANSFER_ICON];
const TIP_ICON = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export default function KyotoTransportationIntl({
  copy: c,
  updated,
  updatedLabel,
  prepArrival,
  prepSameDay,
}: {
  copy: KyotoTransportationCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's own "book before you land" <KlookTripPrep> (H3), under the route answer. */
  prepArrival: ReactNode;
  /** The page's own "book for the same day" <KlookTripPrep>, after the day-pass section. */
  prepSameDay: ReactNode;
}) {
  const locale = c.locale;
  const stayAreas = kyotoStayAreas.map((area, i) => ({ ...area, ...c.stay.areas[i], url: klookFor(area.url, locale) }));
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.h1, description: c.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(c.trail, c.route) }} />
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{c.updatedPrefix(updatedLabel)}</p>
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

        {/* Answer first: fares and payment (as on the English page, C02 11 Dec 2026). */}
        <p className={styles.bodyText}>{c.answer}</p>
        <div className={styles.tableWrap}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {c.pay.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.pay.rows.map(([what, bus, subway]) => (
                  <tr key={what}>
                    <td className={styles.tdProvider}>{what}</td>
                    <td>{bus}</td>
                    <td>{subway}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={styles.bodyText} style={NOTE}>{c.pay.note}</p>
        <p className={styles.bodyText}>{c.routeAnswer}</p>
        {prepArrival}
        <p className={styles.bodyText}>{c.gettingTo}</p>

        <EsimQuickLine />

        <section className={styles.comparisonSection} id="routes">
          <Head2 s={c.routes} />
          <p className={styles.bodyText}>{c.routes.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={CAPTION}>{c.routes.caption}</caption>
                <thead>
                  <tr>
                    {c.routes.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontWeight: 700, color: "var(--sumi)" }}>{c.routes.verdict}</td>
                  </tr>
                  {c.routes.rows.map((row) => (
                    <tr key={row.to}>
                      <td className={styles.tdProvider}>{row.to}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>{c.routes.note}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.routes.more}</p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            <KlookLink href={klookFor(SUICA_URL, locale)} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              {c.quick.cta}
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.fares} />
          <p className={styles.bodyText}>{c.fares.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={CAPTION}>{c.fares.caption}</caption>
                <thead>
                  <tr>
                    {c.fares.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.fares.rows.map((row) => (
                    <tr key={row.mode}>
                      <td className={styles.tdProvider}>{row.mode}</td>
                      <td className={styles.tdBestFor}>{row.useFor}</td>
                      <td className={styles.tdPrice}>{row.adult}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.ic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.fares.note}</p>
          <h3 style={H3}>{c.fares.carH3}</h3>
          <p className={styles.bodyText}>{c.fares.carPara}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.busFree} />
          <p className={styles.bodyText}>{c.busFree.para}</p>
          <h3 style={H3}>{c.busFree.howMuchH3}</h3>
          <p className={styles.bodyText}>{c.busFree.howMuchPara}</p>
          <h3 style={H3}>{c.busFree.touristH3}</h3>
          <p className={styles.bodyText}>{c.busFree.touristPara}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.cityBus} />
          <p className={styles.bodyText}>{c.cityBus.intro}</p>
          <Steps items={c.cityBus.tips} />
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.crowds} />
          <p className={styles.bodyText}>{c.crowds.intro}</p>
          <Steps items={c.crowds.tips} />
        </section>

        <section className={styles.whoForSection}>
          <Head2 s={c.subway} />
          <p className={styles.bodyText}>{c.subway.intro}</p>
          <div className={styles.whoForGrid}>
            {c.subway.lines.map((line, i) => (
              <div key={line.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{SUBWAY_ICONS[i]}</div>
                <p className={styles.whoForTitle}>{line.title}</p>
                <p className={styles.whoForDesc}>{line.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.icoca} />
          <p className={styles.bodyText}>{c.icoca.paras[0]}</p>
          <p className={styles.bodyText}>{c.icoca.paras[1]}</p>
          <KlookLink href={klookFor(SUICA_URL, locale)} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            {c.icoca.cta}
          </KlookLink>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.dayPass} />
          <p className={styles.bodyText}>{c.dayPass.para}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{c.dayPass.note}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.dayPass.more}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={klookFor(PASS_URL, locale)} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {c.dayPass.passCta}
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiAreaPass.url, locale)} className={styles.pickCtaInternal} target="_blank" rel={KLOOK_REL}>
              {c.dayPass.kansaiCta}
            </KlookLink>
          </div>
        </section>

        {prepSameDay}

        <KlookStayAreas heading={c.stay.heading} intro={c.stay.intro} areas={stayAreas} mapPlace="kyotoStation" />

        <section className={styles.installSection}>
          <Head2 s={c.gettingHere} />
          <p className={styles.bodyText}>{c.gettingHere.para}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={klookFor(HARUKA_URL, locale)} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {c.gettingHere.harukaCta}
            </KlookLink>
            <KlookLink href={klookFor(JR_PASS_URL, locale)} className={styles.pickCtaInternal} target="_blank" rel={KLOOK_REL}>
              {c.gettingHere.jrPassCta}
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead={c.bookingLead} />

        <section className={styles.whoForSection}>
          <Head2 s={c.tips} />
          <div className={styles.whoForGrid}>
            {c.tips.items.map((tip) => (
              <div key={tip.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{TIP_ICON}</div>
                <p className={styles.whoForTitle}>{tip.title}</p>
                <p className={styles.whoForDesc}>{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} heading={c.faqHeading} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <Link href={c.banner.href} className={styles.ctaBannerBtn}>
              {c.banner.cta}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
