import type { CSSProperties, ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import BookingEsimCard from "./BookingEsimCard";
import Stay22Map from "./Stay22Map";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { FaqList, Related, Breadcrumb, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { PRICES, type AttractionPrice } from "../lib/attraction-prices";
import { localizePrice } from "../lib/attraction-prices-l10n";
import { findPlansForTrip, formatUsd, latestCheckedAt } from "../lib/esim-prices";
import fares from "../data/jr-fares.json";
import {
  budgetDataPrep,
  budgetSightseeingPrep,
  budgetStayAreas,
  budgetTopPrep,
  budgetTransportPrep,
  jrHarukaUrl,
  keiseiSkylinerUrl,
  klookEsim,
  type KlookStayArea,
  type KlookTripPrepItem,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../lib/next-step";
import { simbyeTrackedUrl } from "../lib/simbye";
import { JSONLD_LANG, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/japan-travel-budget (task jtk-20261228-TR01).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order (18 section
 * H2s plus the next-step block and the Klook / stay blocks, as on the English page). Every figure is
 * computed here from the same constants and data the English page uses — PRICES (lib/attraction-prices),
 * data/jr-fares.json, findPlansForTrip / formatUsd (lib/esim-prices) — and exported as B, so the four
 * editions cannot quote a different number from the English page or from each other. Each
 * pages/<locale>/guides/money/japan-travel-budget.tsx holds only its own words (JapanTravelBudgetCopy)
 * and its own <KlookTripPrep> / <KlookStayAreas> blocks (check-i18n parity reads the page source).
 *
 * Partner links are the English page's: the four KlookTripPrep lists (budgetTopPrep,
 * budgetTransportPrep, budgetSightseeingPrep, budgetDataPrep) and budgetStayAreas moved onto the
 * edition's Klook locale path with klookFor(); the English <NextStepCards /> set (lib/next-step.ts
 * moneySet: Simbye with tag "japan-travel-budget", Klook eSIM, Skyliner, Haruka) written out in the
 * edition's words, because NextStepCards renders English only; Stay22Map at tokyoStation; EsimCtaTop,
 * EsimCtaBottom and BookingEsimCard as on the English page. No Klook price appears, as on the English page.
 */

// ---------------------------------------------------------------------------
// Figures — the English page's constants and arithmetic, unchanged.
// ---------------------------------------------------------------------------

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const round10 = (n: number) => Math.round(n / 10) * 10;
const round100 = (n: number) => Math.round(n / 100) * 100;

const tokyoKyoto = fares.segments.find((s) => s.id === "tokyo-kyoto")!;
const kyotoHiroshima = fares.segments.find((s) => s.id === "kyoto-hiroshima")!;
const tokyoHiroshima = fares.segments.find((s) => s.id === "tokyo-hiroshima")!;
const naritaTokyo = fares.segments.find((s) => s.id === "narita-tokyo")!;
const GOLDEN_LOOP = tokyoKyoto.fareYen + kyotoHiroshima.fareYen + tokyoHiroshima.fareYen;
const JR_PASS_7_ONLINE = 50000;
const JR_PASS_7_AGENCY = 53000;

const esimWeek = findPlansForTrip(7, 5)[0] ?? null;

const METRO_IC = 178;
const METRO_24H = 700;
const METRO_TOEI_1DAY = 1100;
const TOKYO_COMBINATION = 1720;
const SUBWAY_TICKET_24 = 1000;
const SUBWAY_TICKET_48 = 1500;
const SUBWAY_TICKET_72 = 2000;

const ONIGIRI_LOW = 145.8;
const ONIGIRI_HANDROLLED = 196.56;
const HIDAKAYA_RAMEN = 420;
const KOURAKUEN_RAMEN = 490;
const GYUDON_IN = 498;
const GYUDON_OUT = 489;
const KURA_PLATE_LOW = 110;
const KURA_PLATE_HIGH = 145;
const NADAMAN_LUNCH_LOW = 9000;
const NADAMAN_LUNCH_HIGH = 15500;
const NADAMAN_DINNER = 28000;

const FOOD_SAVE_LOW = ONIGIRI_LOW * 2 + HIDAKAYA_RAMEN + GYUDON_IN;
const FOOD_SAVE_HIGH = ONIGIRI_HANDROLLED * 2 + HIDAKAYA_RAMEN + GYUDON_IN;
const FOOD_MID_LOW = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + KURA_PLATE_LOW * 8;
const FOOD_MID_HIGH = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + KURA_PLATE_HIGH * 8;
const FOOD_TREAT_LOW = ONIGIRI_HANDROLLED * 2 + NADAMAN_LUNCH_LOW;
const FOOD_TREAT_HIGH = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + NADAMAN_DINNER;

const TRANSPORT_SAVE_LOW = METRO_IC * 2;
const TRANSPORT_SAVE_HIGH = METRO_IC * 3;
const TRANSPORT_MID_LOW = Math.round(SUBWAY_TICKET_72 / 3);
const TRANSPORT_MID_HIGH = METRO_24H;
const TRANSPORT_TREAT = TOKYO_COMBINATION;

const SIGHT_SAVE = 0;
const SIGHT_MID_LOW = 1500;
const SIGHT_MID_HIGH = Number(PRICES.shibuyaSky.adult.split(" / ")[0].replace(/[^\d]/g, ""));
const SIGHT_TREAT = 3800;

const DAY_SAVE_LOW = FOOD_SAVE_LOW + TRANSPORT_SAVE_LOW + SIGHT_SAVE;
const DAY_SAVE_HIGH = FOOD_SAVE_HIGH + TRANSPORT_SAVE_HIGH + SIGHT_SAVE;
const DAY_MID_LOW = FOOD_MID_LOW + TRANSPORT_MID_LOW + SIGHT_MID_LOW;
const DAY_MID_HIGH = FOOD_MID_HIGH + TRANSPORT_MID_HIGH + SIGHT_MID_HIGH;
const DAY_TREAT_LOW = FOOD_TREAT_LOW + TRANSPORT_TREAT + SIGHT_TREAT;
const DAY_TREAT_HIGH = FOOD_TREAT_HIGH + TRANSPORT_TREAT + SIGHT_TREAT;

const TOKYO_FREE_BAND = 10000;
const TOKYO_MID_BAND_LOW = 10100;
const TOKYO_MID_BAND_HIGH = 15100;
const TOKYO_TOP_BAND = 15200;

const FX_YEN_PER_USD = 158.23;
const usd = (n: number) => `US$${Math.round(n / FX_YEN_PER_USD).toLocaleString("en-US")}`;

const ALLIN_SAVE_CEILING = round10(DAY_SAVE_HIGH + TOKYO_FREE_BAND);
const ALLIN_MID_LOW = round10(DAY_MID_LOW + TOKYO_MID_BAND_LOW);
const ALLIN_MID_HIGH = round10(DAY_MID_HIGH + TOKYO_MID_BAND_HIGH);
const ALLIN_TREAT_FLOOR = round10(DAY_TREAT_LOW + TOKYO_TOP_BAND);

const WEEK_MID_LOW = round100(DAY_MID_LOW * 7 + TOKYO_MID_BAND_LOW * 7);
const WEEK_MID_HIGH = round100(DAY_MID_HIGH * 7 + TOKYO_MID_BAND_HIGH * 7);
const WEEK_SAVE_CEILING = round100(DAY_SAVE_HIGH * 7 + TOKYO_FREE_BAND * 7);

/** Every figure the copy quotes, formatted exactly as the English page prints it. */
export const B = {
  fx: String(FX_YEN_PER_USD),
  allinSave: yen(ALLIN_SAVE_CEILING),
  allinMidLow: yen(ALLIN_MID_LOW),
  allinMidHigh: yen(ALLIN_MID_HIGH),
  allinTreat: yen(ALLIN_TREAT_FLOOR),
  usdSave: usd(ALLIN_SAVE_CEILING),
  usdMidLow: usd(ALLIN_MID_LOW),
  usdMidHigh: usd(ALLIN_MID_HIGH),
  usdTreat: usd(ALLIN_TREAT_FLOOR),
  foodSave: `${yen(round10(FOOD_SAVE_LOW))}–${yen(round10(FOOD_SAVE_HIGH))}`,
  foodMid: `${yen(round10(FOOD_MID_LOW))}–${yen(round10(FOOD_MID_HIGH))}`,
  foodTreat: `${yen(round10(FOOD_TREAT_LOW))}–${yen(round10(FOOD_TREAT_HIGH))}`,
  /** The cash section's food line: the saving bottom to the standard top. */
  foodSaveLowToMidHigh: `${yen(round10(FOOD_SAVE_LOW))}–${yen(round10(FOOD_MID_HIGH))}`,
  transportSave: `${yen(TRANSPORT_SAVE_LOW)}–${yen(TRANSPORT_SAVE_HIGH)}`,
  transportMid: `${yen(TRANSPORT_MID_LOW)}–${yen(TRANSPORT_MID_HIGH)}`,
  transportTreat: yen(TRANSPORT_TREAT),
  sightMid: `${yen(SIGHT_MID_LOW)}–${yen(SIGHT_MID_HIGH)}`,
  sightMidHigh: yen(SIGHT_MID_HIGH),
  sightTreat: `${yen(SIGHT_TREAT)}+`,
  daySave: `${yen(round10(DAY_SAVE_LOW))}–${yen(round10(DAY_SAVE_HIGH))}`,
  dayMid: `${yen(round10(DAY_MID_LOW))}–${yen(round10(DAY_MID_HIGH))}`,
  dayTreat: `${yen(round10(DAY_TREAT_LOW))}–${yen(round10(DAY_TREAT_HIGH))}`,
  weekMidLow: yen(WEEK_MID_LOW),
  weekMidHigh: yen(WEEK_MID_HIGH),
  weekSave: yen(WEEK_SAVE_CEILING),
  mid3: `${yen(round100(DAY_MID_LOW * 3))}–${yen(round100(DAY_MID_HIGH * 3))}`,
  mid7: `${yen(round100(DAY_MID_LOW * 7))}–${yen(round100(DAY_MID_HIGH * 7))}`,
  tokyoKyoto: yen(tokyoKyoto.fareYen),
  kyotoHiroshima: yen(kyotoHiroshima.fareYen),
  tokyoHiroshima: yen(tokyoHiroshima.fareYen),
  naritaTokyo: yen(naritaTokyo.fareYen),
  goldenLoop: yen(GOLDEN_LOOP),
  passGap: yen(JR_PASS_7_ONLINE - GOLDEN_LOOP),
  pass7Online: yen(JR_PASS_7_ONLINE),
  pass7Agency: yen(JR_PASS_7_AGENCY),
  metroIc: yen(METRO_IC),
  metro24h: yen(METRO_24H),
  metroToei1Day: yen(METRO_TOEI_1DAY),
  tokyoCombination: yen(TOKYO_COMBINATION),
  subway: `${yen(SUBWAY_TICKET_24)} / ${yen(SUBWAY_TICKET_48)} / ${yen(SUBWAY_TICKET_72)}`,
  subway72: yen(SUBWAY_TICKET_72),
  hidakaya: yen(HIDAKAYA_RAMEN),
  kourakuen: yen(KOURAKUEN_RAMEN),
  gyudonIn: yen(GYUDON_IN),
  gyudonOut: yen(GYUDON_OUT),
  nadamanLunch: `${yen(NADAMAN_LUNCH_LOW)}–${yen(NADAMAN_LUNCH_HIGH)}`,
  nadamanDinner: yen(NADAMAN_DINNER),
  tokyoFreeBand: yen(TOKYO_FREE_BAND),
  /** The eSIM line: "$x.xx (Provider, plan)" for a week on 5 GB, and the per-day figure. */
  esimWeek: esimWeek ? `${formatUsd(esimWeek.priceUsd)} (${esimWeek.provider}, ${esimWeek.name})` : "—",
  esimDay: esimWeek ? formatUsd(Math.round((esimWeek.priceUsd / 7) * 100) / 100) : "—",
  /** 3, 7, 10 and 14 days: the three tier totals before the room, and the room at each Tokyo band. */
  trips: [3, 7, 10, 14].map((n) => ({
    n,
    save: `${yen(round100(DAY_SAVE_LOW * n))}–${yen(round100(DAY_SAVE_HIGH * n))}`,
    mid: `${yen(round100(DAY_MID_LOW * n))}–${yen(round100(DAY_MID_HIGH * n))}`,
    treat: `${yen(round100(DAY_TREAT_LOW * n))}–${yen(round100(DAY_TREAT_HIGH * n))}`,
    free: yen(TOKYO_FREE_BAND * n),
    midBand: `${yen(TOKYO_MID_BAND_LOW * n)}–${yen(TOKYO_MID_BAND_HIGH * n)}`,
    top: yen(TOKYO_TOP_BAND * n),
  })),
  shibuyaAdult: PRICES.shibuyaSky.adult,
  shibuyaDoor: PRICES.shibuyaSky.atDoor ?? "",
  skytreeAdult: PRICES.tokyoSkytree.adult,
  tokyoTowerAdult: PRICES.tokyoTower.adult,
  tokyoTowerChild: PRICES.tokyoTower.child ?? "",
  teamlabPlanetsAdult: PRICES.teamlabPlanets.adult,
  teamlabPlanetsChild: PRICES.teamlabPlanets.child ?? "",
  todaijiAdult: PRICES.todaiji.adult,
  todaijiChild: PRICES.todaiji.child ?? "",
  osakaPassAdult: PRICES.osakaAmazingPass.adult,
} as const;

/** ISO dates behind every "read on" label of the English page. */
export const ISO = {
  own: "2026-10-27",
  pass: "2026-10-26",
  fx: "2026-11-06",
  lastChecked: "2026-11-16",
  tokyoMetro: "2026-11-16",
  osakaMetro: "2026-11-11",
  kyotoKotsu: "2026-11-15",
  sapporoSubway: "2026-10-30",
  sapporoTax: "2026-11-16",
  jrHokkaido: "2026-11-01",
  smartex: "2026-11-07",
  jrCentral: "2026-11-12",
  jrWest: "2026-10-28",
  jrPass: "2026-11-16",
  jrRelease: "2026-10-16",
  atm: "2026-10-26",
  jnto: "2026-11-14",
  nightBus: "2026-12-04",
  insurance: "2026-12-22",
  tocho: PRICES.tochoDeck.checked,
  tokyoTower: PRICES.tokyoTower.checked,
  shibuyaSky: PRICES.shibuyaSky.checked,
  teamlabPlanets: PRICES.teamlabPlanets.checked,
  tokyoSkytree: PRICES.tokyoSkytree.checked,
  todaiji: PRICES.todaiji.checked,
  osakaPass: PRICES.osakaAmazingPass.checked,
  /** The daily eSIM price check (pricesCheckedLabel on the English page). */
  esim: (latestCheckedAt() ?? "").slice(0, 10),
} as const;

/** "2026-09" (data/jr-fares.json asOf) in the edition's month format. */
export const fareAsOf = (locale: TranslatedLocale) => monthLabel(`${fares.asOf}-01`, locale);

/** A date label, or "—" for a missing date (the eSIM check before its first run). */
export const dl = (iso: string, locale: TranslatedLocale) => (iso ? dateLabel(iso, locale) : "—");

export const FX_URL = "https://www.federalreserve.gov/releases/h10/current/";
export const TOKYO_METRO_URL = "https://www.tokyometro.jp/en/ticket/regular/index.html";
export const TOKYO_TAX_URL = "https://www.tax.metro.tokyo.lg.jp/";
export const SAPPORO_TAX_URL = "https://www.city.sapporo.jp/citytax/shukuhakuzei/index.html";
export const KYOTO_KOTSU_URL = "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/";
export const OSAKA_METRO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
export const SMARTEX_URL = "https://smart-ex.jp/en/";
export const JR_CENTRAL_URL = "https://global.jr-central.co.jp/en/";
export const JRPASS_URL = "https://www.japanrailpass.net/en/";

/** The inline link styles the English page uses. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;
export const LT = { color: "var(--text)", fontWeight: 600 } as const;

// ---------------------------------------------------------------------------
// Klook lists in the edition's words, on the edition's Klook locale path.
// ---------------------------------------------------------------------------

type Words = Omit<KlookTripPrepItem, "url">;
const localize = (list: KlookTripPrepItem[], locale: TranslatedLocale, words: Words[]) =>
  list.map((item, i) => ({ ...words[i], url: klookFor(item.url, locale) }));

/** budgetTopPrep: Tokyo Station hotels, Tokyo Subway Ticket, N'EX, Haneda limousine, eSIM. */
export const topPrepItems = (locale: TranslatedLocale, words: Words[]) => localize(budgetTopPrep, locale, words);
/** budgetTransportPrep: JR Pass, Tokyo Subway Ticket, Osaka Amazing Pass. */
export const transportPrepItems = (locale: TranslatedLocale, words: Words[]) => localize(budgetTransportPrep, locale, words);
/** budgetSightseeingPrep: Fuji & Hakone, Kyoto & Nara, Kyoto highlights. */
export const sightseeingPrepItems = (locale: TranslatedLocale, words: Words[]) => localize(budgetSightseeingPrep, locale, words);
/** budgetDataPrep: Klook eSIM. */
export const dataPrepItems = (locale: TranslatedLocale, words: Words[]) => localize(budgetDataPrep, locale, words);
/** budgetStayAreas: Tokyo Station, Ueno/Asakusa, Kyoto Station, Karasuma Oike, Umeda, Namba. */
export const stayAreaItems = (locale: TranslatedLocale, words: Omit<KlookStayArea, "url">[]): KlookStayArea[] =>
  budgetStayAreas.map((a, i) => ({ ...words[i], url: klookFor(a.url, locale) }));

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

type Section = { label: string; h2: string };
type NextCard = { kind: string; title: string; why: string; cta: string };
type Tip = { title: string; desc: string };
export type BookingWords = Record<AttractionPrice["booking"], string>;

export type JapanTravelBudgetCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: ReactNode;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  /** "Official prices only", "Checked …" — after the "updated" badge. */
  badges: [string, string];
  answer: [ReactNode, ReactNode, ReactNode];
  /** Style / room / food / transport / one sight / total / in US$ — three rows, the first the answer. */
  perDay: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  nextStep: Section & { intro: string; cards: [NextCard, NextCard, NextCard, NextCard]; note: string };
  quick: { label: string; stats: [[string, string], [string, string], [string, string]]; text: ReactNode };
  tokyoOnly: { label: string; text: ReactNode; cta: string };
  /** City / tax / single ride / day pass / against Tokyo / read off. */
  city: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** Ticket / adult fare / read off — first row the answer. */
  transport: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** Trip length / saving / standard / comfort / room — one row per B.trips entry. */
  trip: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** [item, source, saving, standard, comfort]; rows whose item is in totals are bold; esimRow gets the Klook eSIM link. */
  perCategory: Section & {
    intro: ReactNode;
    headers: string[];
    rows: string[][];
    totalRows: number[];
    esimRow: number;
    esimCta: string;
    notes: [ReactNode, ReactNode];
  };
  /** What / what it costs / read off. */
  things: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** City / untaxed / bands above / read off. */
  stay: Section & { intro: ReactNode; headers: string[]; rows: string[][]; after: ReactNode };
  /** Pass / price / without it / when it pays. */
  passes: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  /** Where / what / published price / read off. */
  food: Section & { intro: ReactNode; headers: string[]; rows: string[][]; after: ReactNode };
  /** Venue / adult / at the door / booking / read off — rows built from PRICES here. */
  sights: Section & { intro: ReactNode; headers: string[]; samePrice: string; booking: BookingWords; after: ReactNode };
  data: Section & { para: ReactNode; bookingLead: string };
  week: Section & { paras: [ReactNode, ReactNode] };
  expensive: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  yen: Section & { paras: [ReactNode, ReactNode] };
  save: Section & { intro: ReactNode; tips: Tip[] };
  /** Cost / what it actually is / read off. */
  hidden: Section & { headers: string[]; rows: string[][]; paras: [ReactNode, ReactNode] };
  wise: ReactNode;
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
};

/** The page's own Klook blocks, rendered in the page file (check-i18n parity reads the page source). */
export type BudgetBlocks = { top: ReactNode; stay: ReactNode; transport: ReactNode; sightseeing: ReactNode; data: ReactNode };

const BOOK_AHEAD: AttractionPrice[] = [
  PRICES.shibuyaSky,
  PRICES.tokyoSkytree,
  PRICES.teamlabBorderless,
  PRICES.teamlabPlanets,
  PRICES.tokyoTower,
];

const NOTE = { marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" } as const;
const SOURCE_CELL = { fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const ANSWER_ROW = { fontWeight: 700, background: "var(--paper)" } as const;

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

/** Per-column cell styles, as on the English page. "price" = tdPrice; "src" = the muted source column. */
type Col = "text" | "small" | "nowrap" | "price" | "priceNowrap" | "src" | "bold";

const CELL: Record<Col, { className?: string; style?: CSSProperties }> = {
  text: { style: { fontSize: "0.86rem" } },
  small: { style: { fontSize: "0.84rem" } },
  nowrap: { style: { fontSize: "0.84rem", whiteSpace: "nowrap" } },
  price: { className: styles.tdPrice, style: { fontSize: "0.86rem" } },
  priceNowrap: { className: styles.tdPrice, style: { whiteSpace: "nowrap" } },
  src: { style: SOURCE_CELL },
  bold: { style: { fontWeight: 600, color: "var(--sumi)", whiteSpace: "nowrap" } },
};

function Table({ headers, rows, cols, answerFirst }: { headers: string[]; rows: string[][]; cols: Col[]; answerFirst?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} style={answerFirst && r === 0 ? ANSWER_ROW : undefined}>
                <td className={styles.tdProvider}>{row[0]}</td>
                {row.slice(1).map((cell, i) => (
                  <td key={i} className={CELL[cols[i]].className} style={CELL[cols[i]].style}>
                    {cell}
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

export default function JapanTravelBudgetIntl({
  copy: c,
  updated,
  updatedLabel,
  blocks,
}: {
  copy: JapanTravelBudgetCopy;
  updated: PageUpdated;
  updatedLabel: string;
  blocks: BudgetBlocks;
}) {
  const updatedText = c.updatedPrefix(updatedLabel);
  const locale = c.locale;
  const nextUrls = [
    simbyeTrackedUrl(NEXT_STEP_PLACEMENT, "japan-travel-budget"),
    klookFor(klookEsim.url, locale),
    klookFor(keiseiSkylinerUrl, locale),
    klookFor(jrHarukaUrl, locale),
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
          <p className={styles.eyebrow}>{updatedText}</p>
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
        <section className={styles.bodySection}>
          {c.answer.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.comparisonSection} data-placement="per-day-budget-table">
          <Head2 s={c.perDay} />
          <p className={styles.bodyText}>{c.perDay.intro}</p>
          <Table
            headers={c.perDay.headers}
            rows={c.perDay.rows}
            cols={["small", "nowrap", "nowrap", "nowrap", "priceNowrap", "nowrap"]}
            answerFirst
          />
          <p className={styles.bodyText} style={NOTE}>{c.perDay.note}</p>
        </section>

        {/* The localized counterpart of the English page's <NextStepCards /> (lib/next-step.ts, moneySet). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <Head2 s={c.nextStep} />
          <p className={styles.bodyText}>{c.nextStep.intro}</p>
          <div className={styles.sameDayGrid}>
            {c.nextStep.cards.map((card, i) => (
              <KlookLink key={nextUrls[i]} href={nextUrls[i]} target="_blank" rel="sponsored nofollow noopener" className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            {c.nextStep.note}
          </p>
        </section>

        {blocks.top}

        <Stay22Map place="tokyoStation" locale={locale} />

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
            <p className={styles.verdictText}>{c.quick.text}</p>
          </div>
        </div>

        <aside className={styles.verdictBox} data-placement="tokyo-only-box">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.tokyoOnly.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>{c.tokyoOnly.text}</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" className={styles.verdictBtn}>
                {c.tokyoOnly.cta}
              </Link>
            </div>
          </div>
        </aside>

        <EsimCtaTop />

        <section className={styles.comparisonSection} data-placement="city-budget-table">
          <Head2 s={c.city} />
          <p className={styles.bodyText}>{c.city.intro}</p>
          <Table headers={c.city.headers} rows={c.city.rows} cols={["small", "small", "small", "small", "src"]} answerFirst />
          <p className={styles.bodyText} style={NOTE}>{c.city.note}</p>
        </section>

        <section className={styles.comparisonSection} data-placement="daily-transport-table">
          <Head2 s={c.transport} />
          <p className={styles.bodyText}>{c.transport.intro}</p>
          <Table headers={c.transport.headers} rows={c.transport.rows} cols={["price", "src"]} answerFirst />
          <p className={styles.bodyText} style={NOTE}>{c.transport.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.trip} />
          <p className={styles.bodyText}>{c.trip.intro}</p>
          <Table headers={c.trip.headers} rows={c.trip.rows} cols={["priceNowrap", "bold", "nowrap", "small"]} />
          <p className={styles.bodyText} style={NOTE}>{c.trip.note}</p>
        </section>

        <section className={styles.comparisonSection} id="per-category">
          <Head2 s={c.perCategory} />
          <p className={styles.bodyText}>{c.perCategory.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.perCategory.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.perCategory.rows.map(([item, source, save, mid, treat], r) => (
                    <tr key={r} style={c.perCategory.totalRows.includes(r) ? ANSWER_ROW : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {item}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{source}</span>
                        {r === c.perCategory.esimRow && (
                          <KlookLink
                            href={klookFor(klookEsim.url, locale)}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            style={{ display: "block", marginTop: "0.35rem", color: "var(--accent)", fontWeight: 600, fontSize: "0.8rem" }}
                          >
                            {c.perCategory.esimCta}
                          </KlookLink>
                        )}
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>{save}</td>
                      <td style={{ fontSize: "0.84rem" }}>{mid}</td>
                      <td style={{ fontSize: "0.84rem" }}>{treat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.perCategory.notes[0]}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>{c.perCategory.notes[1]}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.things} />
          <p className={styles.bodyText}>{c.things.intro}</p>
          <Table headers={c.things.headers} rows={c.things.rows} cols={["price", "src"]} />
          <p className={styles.bodyText} style={NOTE}>{c.things.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.stay} />
          <p className={styles.bodyText}>{c.stay.intro}</p>
          <Table headers={c.stay.headers} rows={c.stay.rows} cols={["price", "text", "src"]} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.stay.after}</p>
        </section>

        {blocks.stay}

        <section className={styles.comparisonSection}>
          <Head2 s={c.passes} />
          <p className={styles.bodyText}>{c.passes.intro}</p>
          <Table headers={c.passes.headers} rows={c.passes.rows} cols={["price", "small", "small"]} />
          <p className={styles.bodyText} style={NOTE}>{c.passes.note}</p>
        </section>

        {blocks.transport}

        <section className={styles.comparisonSection}>
          <Head2 s={c.food} />
          <p className={styles.bodyText}>{c.food.intro}</p>
          <Table headers={c.food.headers} rows={c.food.rows} cols={["text", "price", "src"]} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.food.after}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.sights} />
          <p className={styles.bodyText}>{c.sights.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.sights.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BOOK_AHEAD.map((p) => {
                    const row = localizePrice(p, locale);
                    return (
                      <tr key={p.id}>
                        <td className={styles.tdProvider}>
                          {row.name}
                          <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.ticket}</span>
                        </td>
                        <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                        <td style={{ fontSize: "0.84rem" }}>{row.atDoor ?? c.sights.samePrice}</td>
                        <td style={{ fontSize: "0.84rem" }}>
                          <strong>{c.sights.booking[p.booking]}</strong> {row.bookingNote}
                        </td>
                        <td style={SOURCE_CELL}>
                          {row.localSource}, {dl(p.checked, locale)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.sights.after}</p>
        </section>

        {blocks.sightseeing}

        <section className={styles.bodySection}>
          <Head2 s={c.data} />
          <p className={styles.bodyText}>{c.data.para}</p>
        </section>

        <BookingEsimCard lead={c.data.bookingLead} />

        {blocks.data}

        <section className={styles.bodySection}>
          <Head2 s={c.week} />
          <p className={styles.bodyText}>{c.week.paras[0]}</p>
          <p className={styles.bodyText}>{c.week.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.expensive} />
          {c.expensive.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.yen} />
          <p className={styles.bodyText}>{c.yen.paras[0]}</p>
          <p className={styles.bodyText}>{c.yen.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.save} />
          <p className={styles.bodyText}>{c.save.intro}</p>
          <div className={styles.stepsList}>
            {c.save.tips.map((tip, i) => (
              <div key={tip.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.hidden} />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.hidden.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.hidden.rows.map(([cost, detail, source], r) => (
                    <tr key={r}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{detail}</td>
                      <td style={SOURCE_CELL}>{source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.hidden.paras[0]}</p>
          <p className={styles.bodyText}>{c.hidden.paras[1]}</p>
        </section>

        <EsimCtaBottom />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.wise}</p>
        </section>

        <FaqList items={c.faq} heading={c.faqHeading} />

        <Related items={c.related} />
      </div>
    </>
  );
}
