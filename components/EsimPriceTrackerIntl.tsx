import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import tools from "../styles/Tools.module.css";
import EsimPriceTrackerTable, { TrackerBuyButton, type BuyLink, type TrackerTableText } from "./EsimPriceTrackerTable";
import BookingEsimCard from "./BookingEsimCard";
import EsimCheapTables from "./EsimCheapTables";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, TRAIL_BASE, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem } from "./IntlChrome";
import raw from "../data/esim-prices.json";
import { buildRows, median, summarize, type TrackerRow } from "../lib/esim-tracker-core";
import { getProvider } from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, LOCALE_PREFIX, dateLabel, type TranslatedLocale } from "../lib/i18n";
import {
  carriersText,
  phoneText,
  planName,
  providerName,
  rowNote,
  tetheringText,
  unpricedReason,
  updatePolicyText,
} from "../lib/esim-tracker-l10n";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/esim/japan-esim-price-tracker (task jtk-20261216-TR03).
 *
 * Every figure is computed here exactly as the English page computes it, from
 * data/esim-prices.json through lib/esim-tracker-core.js, so the editions move with the daily
 * price refresh and never carry a hand-typed price. Each pages/<locale>/guides/esim/
 * japan-esim-price-tracker.tsx holds only its own words (TrackerCopy, built from `TrackerFigures`).
 * The data file's English plan names, notes, tethering, phone and network strings are put into
 * the edition's words by lib/esim-tracker-l10n.ts.
 *
 * Buttons are the English page's: Simbye and Sakura Mobile partner links, the official site for
 * every other provider, and Klook eSIM on the edition's Klook locale path through klookFor(). The
 * spare ad-id list was empty on 15 Dec 2026, so the editions publish on the ?aid=119070 fallback.
 * The fixed airport-store and pocket WiFi figures below are the English page's constants.
 */

export const linkCls = tools.inlineLink;
const mutedNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const answerRow = { fontWeight: 700, background: "var(--paper)" } as const;
const CSV_PATH = "/data/japan-esim-prices.csv";
const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const SAKURA_SIM_URL = "https://www.sakuramobile.jp/travel/sim/";
const SAKURA_WIFI_URL = "https://www.sakuramobile.jp/travel/wifi/";
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
/** The English page's constants (sakuramobile.jp and anyfone.jp, read 7 Dec 2026). */
const SAKURA_CHECKED = "2026-12-07";
const HANEDA_CHECKED = "2026-12-06";
const WIFI_7 = 8558;
const SAKURA_ESIM_YEN: Record<number, [number, number]> = { 7: [4620, 5775], 10: [5610, 7370], 14: [6930, 9240] };
const AIRPORT = { esimFrom: 5610, gb10: 6600, unl7: 7700, sakuraEsimFrom: 1375, sakuraSimFrom: 3850 };

type TrackerData = {
  tracker: {
    updatePolicy: string;
    fx: { date: string; source: string; sourceUrl: string; perUsd: Record<string, number> };
    autoFacts: Record<string, { name: string; factsCheckedOn: string }>;
    providers: { id: string; name: string; officialUrl: string; sourceUrl: string; checkedOn: string }[];
    unpriced: {
      id: string;
      name: string;
      officialUrl: string;
      checkedOn: string;
      carriers: string | null;
      tethering: string | null;
      phoneNumber: string | null;
      reason: string;
    }[];
  };
};

const data = raw as unknown as TrackerData;
const rows: TrackerRow[] = buildRows(raw);
const sum = summarize(rows);
const fx = data.tracker.fx;
const JPY = fx.perUsd.JPY;

const usd = (n: number | null | undefined) => (n === null || n === undefined ? "—" : `$${n.toFixed(2)}`);
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const minBy = <T,>(list: T[], f: (x: T) => number) => (list.length ? list.reduce((a, b) => (f(b) < f(a) ? b : a)) : null);
const perDay = (r: TrackerRow) => r.priceUsd / r.days;
const isFixed = (r: TrackerRow) => !r.unlimited && !r.dailyCapGb;

/* ---- The English page's computations, unchanged ---- */

const PARTNER_IDS = new Set(["simbye", "sakura"]);

type ProviderLine = {
  id: string;
  name: string;
  plans: number;
  cheapest: TrackerRow;
  bestPerGb: TrackerRow | null;
  unl7: TrackerRow | null;
  carriers: string | null;
  tethering: string | null;
  phoneNumber: string | null;
  checkedOn: string | null;
  sourceUrl: string;
};
const providerLines: ProviderLine[] = Array.from(new Set(rows.map((r) => r.providerId)))
  .map((id) => {
    const mine = rows.filter((r) => r.providerId === id);
    const first = mine[0];
    const carriers = Array.from(new Set(mine.map((r) => r.carriers).filter(Boolean))).join("; ") || null;
    return {
      id,
      name: first.provider,
      plans: mine.length,
      cheapest: minBy(mine, (r) => r.priceUsd)!,
      bestPerGb: minBy(mine.filter((r) => r.perGbUsd !== null), (r) => r.perGbUsd!),
      unl7: minBy(mine.filter((r) => r.unlimited && r.days === 7), (r) => r.priceUsd),
      carriers,
      tethering: first.tethering,
      phoneNumber: first.phoneNumber,
      checkedOn: first.checkedOn,
      sourceUrl: data.tracker.providers.find((p) => p.id === id)?.sourceUrl ?? first.sourceUrl,
    };
  })
  .sort(
    (a, b) =>
      (a.bestPerGb?.perGbUsd ?? Infinity) - (b.bestPerGb?.perGbUsd ?? Infinity) ||
      (a.unl7?.priceUsd ?? Infinity) - (b.unl7?.priceUsd ?? Infinity) ||
      a.cheapest.priceUsd - b.cheapest.priceUsd
  );

const unpriced = data.tracker.unpriced;
const providersListed = providerLines.length + unpriced.length;
const nonUsd = Array.from(new Set(rows.filter((r) => r.currency !== "USD").map((r) => r.currency)));
const perGbTop = sum.cheapestPerGb;
const unl7Top = sum.cheapestUnlimited7All;
const cheapest7Fixed = minBy(rows.filter((r) => r.days === 7 && !r.unlimited), (r) => r.priceUsd);

const sizeLine = (mine: TrackerRow[]) => {
  const gb = mine.map((r) => r.perGbUsd).filter((n): n is number => n !== null);
  return { low: minBy(mine, (r) => r.priceUsd), medPrice: median(mine.map((r) => r.priceUsd)), medPerGb: median(gb) };
};
const tenGb = sizeLine(rows.filter((r) => isFixed(r) && r.gb === 10));
const fixedCount = rows.filter((r) => r.perGbUsd !== null).length;

const dayLine = (days: number[]) => {
  const unl = rows.filter((r) => days.includes(r.days) && r.unlimited);
  return { medUnl: median(unl.map((r) => r.priceUsd)), medUnlPerDay: median(unl.map(perDay)) };
};
const day7 = dayLine([7]);
const day30 = dayLine([30]);

const RECHECKED = sum.lastChecked && sum.lastChecked > "2026-12-07" ? sum.lastChecked : "2026-12-07";

const range = (list: TrackerRow[]) => {
  if (!list.length) return null;
  const p = list.map((r) => r.priceUsd);
  return { lo: Math.min(...p), hi: Math.max(...p), n: list.length };
};
const rangeLabel = (x: ReturnType<typeof range>) => (!x ? "—" : x.lo === x.hi ? usd(x.lo) : `${usd(x.lo)}–${usd(x.hi)}`);
const unlDay = (x: ReturnType<typeof range>, days: number) => (x ? `${usd(x.lo / days)}–${usd(x.hi / days)}` : "—");
const week3to10 = range(rows.filter((r) => isFixed(r) && r.days === 7 && r.gb !== null && r.gb >= 3 && r.gb <= 10));
const unl10 = range(rows.filter((r) => r.unlimited && r.days === 10));
const unl7 = range(rows.filter((r) => r.unlimited && r.days === 7));
const cheap10 = minBy(rows.filter((r) => isFixed(r) && r.gb === 10 && r.days >= 7), (r) => r.priceUsd);

const MATRIX_DAYS = [[3], [5], [7], [10], [14, 15], [30]];
const MATRIX_SIZES: ((r: TrackerRow) => boolean)[] = [
  (r) => isFixed(r) && r.gb !== null && r.gb >= 1 && r.gb <= 3,
  (r) => isFixed(r) && r.gb === 5,
  (r) => isFixed(r) && r.gb === 10,
  (r) => isFixed(r) && r.gb !== null && r.gb >= 20,
  (r) => r.unlimited,
];
const matrix = MATRIX_DAYS.map((days) => MATRIX_SIZES.map((m) => range(rows.filter((r) => days.includes(r.days) && m(r)))));

const UNIT_IDS = ["simbye", "esimgo", "airalo", "holafly", "sakura"];
type UnitLine = {
  id: string;
  name: string;
  bestPerGb: TrackerRow | null;
  unl7: TrackerRow | null;
  bestUnlPerDay: TrackerRow | null;
  cheapest: TrackerRow;
  kind: "daily" | "unlimitedOnly" | null;
  sourceUrl: string;
};
const unitLines: UnitLine[] = UNIT_IDS.map((id) => {
  const mine = rows.filter((r) => r.providerId === id);
  const line = providerLines.find((p) => p.id === id)!;
  const unl = mine.filter((r) => r.unlimited);
  return {
    id,
    name: line.name,
    bestPerGb: line.bestPerGb,
    unl7: line.unl7,
    bestUnlPerDay: minBy(unl, perDay),
    cheapest: line.cheapest,
    kind: mine.some((r) => r.dailyCapGb) ? ("daily" as const) : !line.bestPerGb ? ("unlimitedOnly" as const) : null,
    sourceUrl: line.sourceUrl,
  };
}).sort(
  (a, b) =>
    (a.bestPerGb?.perGbUsd ?? Infinity) - (b.bestPerGb?.perGbUsd ?? Infinity) ||
    (a.bestUnlPerDay ? perDay(a.bestUnlPerDay) : Infinity) - (b.bestUnlPerDay ? perDay(b.bestUnlPerDay) : Infinity)
);
const unitPerGbTop = unitLines[0];
const unitUnlDayTop = minBy(
  unitLines.filter((l) => l.bestUnlPerDay),
  (l) => perDay(l.bestUnlPerDay!)
);
const klookUnpriced = unpriced.find((p) => p.id === "klook");

const breakEvenGb = day7.medUnl !== null && tenGb.medPerGb ? Math.round(day7.medUnl / tenGb.medPerGb) : null;

const TRIP_DAYS = [3, 5, 7, 10, 14];
const covering = (days: number, match: (r: TrackerRow) => boolean) => minBy(rows.filter((r) => r.days >= days && match(r)), (r) => r.priceUsd);
const is10 = (r: TrackerRow) => isFixed(r) && r.gb !== null && r.gb >= 10;
const tripLines = TRIP_DAYS.map((days) => ({
  days,
  fixed: covering(days, is10),
  unl: covering(days, (r) => r.unlimited),
  simbyeFixed: covering(days, (r) => r.providerId === "simbye" && is10(r)),
  simbyeUnl: covering(days, (r) => r.providerId === "simbye" && r.unlimited),
  sakura: SAKURA_ESIM_YEN[days] ?? null,
}));
const trip7 = tripLines.find((t) => t.days === 7)!;
const trip14 = tripLines.find((t) => t.days === 14)!;

const PER_DAY_DAYS = [[3], [5], [7], [10], [14, 15], [30]];
const perDayLines = PER_DAY_DAYS.map((days) => {
  const unl = rows.filter((r) => r.unlimited && days.includes(r.days));
  return { days, plans: unl.length, low: minBy(unl, perDay), med: median(unl.map(perDay)) };
});
const perDay7 = perDayLines[2];
const perDay30 = perDayLines[5];

/* ---- What the copy gets ---- */

type Named = { provider: string; plan: string; price: string };

export type TrackerFigures = {
  usd: (n: number | null | undefined) => string;
  date: (iso: string) => string;
  plans: number;
  providers: number;
  providersListed: number;
  fixedCount: number;
  first: string;
  last: string;
  rechecked: string;
  firstIso: string;
  lastIso: string;
  recheckedIso: string;
  week3to10: string;
  unl7: string;
  unl7Lo: string;
  unl10: string;
  unl7PerDay: string;
  perGbTop: (Named & { perGb: string }) | null;
  medianPerGb: string;
  cheap10: (Named & { perDay7: string }) | null;
  unl7Top: { names: string[]; price: string } | null;
  cheapest7Fixed: Named | null;
  trip7Fixed: { price: string; provider: string } | null;
  trip7Unl: { price: string; provider: string } | null;
  trip14Fixed: string;
  trip14Unl: string;
  trip7Simbye: { plan: string; price: string; days: number } | null;
  perDay7Med: string;
  perDay30Low: string;
  perDay30Med: string;
  day7MedUnl: string;
  day7MedUnlPerDay: string;
  day30MedUnl: string;
  day30MedUnlPerDay: string;
  tenGbLow: string;
  tenGbMedPrice: string;
  tenGbMedPerGb: string;
  breakEvenGb: number | null;
  unitPerGbTop: { name: string; perGb: string; plan: string } | null;
  unitUnlDayTop: { name: string; perDay: string; plan: string } | null;
  wifi7Yen: string;
  wifi7Usd: string | null;
  sakuraChecked: string;
  sakuraCheckedIso: string;
  hanedaCheckedIso: string;
  airport: { esimFrom: string; gb10: string; unl7: string; sakuraEsimFrom: string; sakuraSimFrom: string };
  klookSpecs: string;
  /** klookSpecs ("6 Nov 2026") in the page's own date format. */
  klookSpecsDate: string;
  fxDate: string;
  nonUsd: string[];
  fxRates: string;
  factsAuto: string;
  factsSimbye: string;
  hasKlookUnpriced: boolean;
};

export type TrackerCopy = {
  title: string;
  desc: string;
  datasetDesc: string;
  keywords: string[];
  crumbs: { best: string; current: string };
  eyebrow: string;
  heroSubtitle: string;
  badges: string[];
  intro: [string, string, string];
  navPara: ReactNode;
  trip: {
    label: string;
    h2: string;
    para: string;
    headers: string[];
    answerLabel: string;
    answer: string;
    daysCell: (n: number) => string;
    sakuraByDate: string;
    about: (a: string, b: string) => string;
    klookCell: string;
    note: string;
    official: string;
    sakuraEsim: string;
    noteEnd: string;
  };
  bookingLead: string;
  disclosure: { label: string; text: string; link: string };
  matrix: {
    label: string;
    h2: string;
    para: ReactNode;
    first: string;
    days: string[];
    sizes: string[];
    answer: string;
    plans: (n: number) => string;
    note: string;
    official: string;
  };
  unit: {
    label: string;
    h2: string;
    para: string;
    headers: string[];
    answer: string;
    daily: string;
    unlimitedOnly: string;
    klookName: string;
    klookSub: string;
    notShown: string;
    shownOnKlook: string;
    note: string;
    official: string;
    klookTail: string;
    end: string;
  };
  perDay: {
    label: string;
    h2: string;
    para: string;
    headers: string[];
    answer: string;
    rows: string[];
    note: string;
    sakuraPage: string;
    noteEnd: string;
  };
  unlimited: { label: string; h2: string; body: ReactNode };
  monthly: { label: string; h2: string; body: ReactNode };
  wifi: { label: string; h2: string; before: string; sakuraWifi: string; after: ReactNode };
  airport: {
    label: string;
    h2: string;
    answer: string;
    headers: string[];
    answerRow: string;
    anyfoneWhere: string;
    rows: [string, string][];
    haneda: [string, string, string];
    sakura: [string, string, string];
    note: string;
    sources: string;
    anyfoneList: string;
    sakuraEsim: string;
    and: string;
    travelSim: string;
    after: ReactNode;
  };
  summary: { header: string; labels: string[]; perGb: string; unl7: string; fixed7: string };
  full: { label: string; h2: string; para: ReactNode; table: Omit<TrackerTableText, "note" | "carriers">; note: string };
  providers: {
    label: string;
    h2: string;
    headers: string[];
    noPrice: string;
    official: string;
    note: ReactNode;
  };
  method: { label: string; h2: string; items: ReactNode[] };
  dataSec: { label: string; h2: string; para: ReactNode; citeLabel: string; cite: string; short: string };
  updates: { label: string; h2: string; lead: string; after: string; para2: ReactNode };
  faq: FaqItem[];
  buy: { simbye: string; sakura: string; klook: string; official: string };
  sep: string;
  comma: string;
};

export function trackerFigures(locale: TranslatedLocale): TrackerFigures {
  const date = (iso: string) => dateLabel(iso, locale);
  const plan = (r: TrackerRow) => planName(r.plan, locale);
  const named = (r: TrackerRow | null): Named | null => (r ? { provider: r.provider, plan: plan(r), price: usd(r.priceUsd) } : null);
  return {
    usd,
    date,
    plans: sum.plans,
    providers: sum.providers,
    providersListed,
    fixedCount,
    first: sum.firstChecked ? date(sum.firstChecked) : "—",
    last: sum.lastChecked ? date(sum.lastChecked) : "—",
    rechecked: date(RECHECKED),
    firstIso: sum.firstChecked ?? "—",
    lastIso: sum.lastChecked ?? "—",
    recheckedIso: RECHECKED,
    week3to10: rangeLabel(week3to10),
    unl7: rangeLabel(unl7),
    unl7Lo: usd(unl7?.lo),
    unl10: rangeLabel(unl10),
    unl7PerDay: unlDay(unl7, 7),
    perGbTop: perGbTop ? { ...named(perGbTop)!, perGb: usd(perGbTop.perGbUsd) } : null,
    medianPerGb: usd(sum.medianPerGb),
    cheap10: cheap10 ? { ...named(cheap10)!, perDay7: usd(cheap10.priceUsd / 7) } : null,
    unl7Top: unl7Top.length ? { names: Array.from(new Set(unl7Top.map((r) => r.provider))), price: usd(unl7Top[0].priceUsd) } : null,
    cheapest7Fixed: named(cheapest7Fixed),
    trip7Fixed: trip7.fixed ? { price: usd(trip7.fixed.priceUsd), provider: trip7.fixed.provider } : null,
    trip7Unl: trip7.unl ? { price: usd(trip7.unl.priceUsd), provider: trip7.unl.provider } : null,
    trip14Fixed: trip14.fixed ? usd(trip14.fixed.priceUsd) : "—",
    trip14Unl: trip14.unl ? usd(trip14.unl.priceUsd) : "—",
    trip7Simbye: trip7.simbyeFixed ? { plan: plan(trip7.simbyeFixed), price: usd(trip7.simbyeFixed.priceUsd), days: trip7.simbyeFixed.days } : null,
    perDay7Med: usd(perDay7.med),
    perDay30Low: usd(perDay30.low ? perDay(perDay30.low) : null),
    perDay30Med: usd(perDay30.med),
    day7MedUnl: usd(day7.medUnl),
    day7MedUnlPerDay: usd(day7.medUnlPerDay),
    day30MedUnl: usd(day30.medUnl),
    day30MedUnlPerDay: usd(day30.medUnlPerDay),
    tenGbLow: usd(tenGb.low?.priceUsd),
    tenGbMedPrice: usd(tenGb.medPrice),
    tenGbMedPerGb: usd(tenGb.medPerGb),
    breakEvenGb,
    unitPerGbTop: unitPerGbTop.bestPerGb
      ? { name: unitPerGbTop.name, perGb: usd(unitPerGbTop.bestPerGb.perGbUsd), plan: plan(unitPerGbTop.bestPerGb) }
      : null,
    unitUnlDayTop: unitUnlDayTop?.bestUnlPerDay
      ? { name: unitUnlDayTop.name, perDay: usd(perDay(unitUnlDayTop.bestUnlPerDay)), plan: plan(unitUnlDayTop.bestUnlPerDay) }
      : null,
    wifi7Yen: yen(WIFI_7),
    wifi7Usd: JPY ? usd(WIFI_7 / JPY) : null,
    sakuraChecked: date(SAKURA_CHECKED),
    sakuraCheckedIso: SAKURA_CHECKED,
    hanedaCheckedIso: HANEDA_CHECKED,
    airport: {
      esimFrom: yen(AIRPORT.esimFrom),
      gb10: yen(AIRPORT.gb10),
      unl7: yen(AIRPORT.unl7),
      sakuraEsimFrom: yen(AIRPORT.sakuraEsimFrom),
      sakuraSimFrom: yen(AIRPORT.sakuraSimFrom),
    },
    klookSpecs: klookEsim.specsCheckedAt,
    klookSpecsDate: (() => {
      const m = klookEsim.specsCheckedAt.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
      const mon = m ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(m[2]) + 1 : 0;
      return m && mon ? date(`${m[3]}-${mon}-${m[1]}`) : klookEsim.specsCheckedAt;
    })(),
    fxDate: fx.date,
    nonUsd,
    fxRates: nonUsd.map((c) => `${fx.perUsd[c]} ${c}`).join(", "),
    factsAuto: date(data.tracker.autoFacts.airalo.factsCheckedOn),
    factsSimbye: date(data.tracker.autoFacts.simbye.factsCheckedOn),
    hasKlookUnpriced: Boolean(klookUnpriced),
  };
}

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
    {children}
  </a>
);

export default function EsimPriceTrackerIntl({
  locale,
  makeCopy,
  updated,
}: {
  locale: TranslatedLocale;
  makeCopy: (f: TrackerFigures) => TrackerCopy;
  updated: PageUpdated;
}) {
  const f = trackerFigures(locale);
  const copy = makeCopy(f);
  const route = `${LOCALE_PREFIX[locale]}/guides/esim/japan-esim-price-tracker`;
  const pageUrl = `${SITE_URL}${route}`;
  const trail: Crumb[] = [
    ...TRAIL_BASE[locale],
    { href: `${LOCALE_PREFIX[locale]}/guides/esim/best-esim-japan`, label: copy.crumbs.best },
    { label: copy.crumbs.current },
  ];
  const plan = (r: TrackerRow) => planName(r.plan, locale);
  const planCell = (r: TrackerRow | null) => (r ? `${usd(r.priceUsd)} · ${r.provider} ${plan(r)}` : "—");

  const links: Record<string, BuyLink> = {};
  for (const r of rows) {
    if (links[r.providerId]) continue;
    if (PARTNER_IDS.has(r.providerId)) {
      const p = getProvider(r.providerId as "simbye" | "sakura");
      links[r.providerId] = { href: p.affiliateUrl, label: r.providerId === "simbye" ? copy.buy.simbye : copy.buy.sakura, kind: "partner" };
    } else {
      links[r.providerId] = { href: r.officialUrl, label: copy.buy.official, kind: "official" };
    }
  }
  links.klook = { href: klookFor(klookEsim.url, locale), label: copy.buy.klook, kind: "klook" };

  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: copy.title,
    description: copy.datasetDesc,
    url: pageUrl,
    inLanguage: JSONLD_LANG[locale],
    keywords: copy.keywords,
    dateModified: sum.lastChecked,
    temporalCoverage: `${sum.firstChecked}/${sum.lastChecked}`,
    spatialCoverage: { "@type": "Place", name: "Japan" },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": ORGANIZATION_ID },
    variableMeasured: ["data_gb", "days", "price", "currency", "price_usd", "usd_per_gb", "carriers", "tethering", "japanese_phone_number", "checked_on", "source_url"],
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${CSV_PATH}` }],
  };

  const Th = ({ list }: { list: string[] }) => (
    <thead>
      <tr>
        {list.map((h, i) => (
          <th key={`${h}-${i}`}>{h}</th>
        ))}
      </tr>
    </thead>
  );

  return (
    <>
      <Head>
        {seoTags({ route, title: copy.title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: copy.title, description: copy.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 className={styles.heroTitle}>{copy.title}</h1>
          <p className={styles.heroSubtitle}>{copy.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {copy.badges.map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.intro.join(copy.sep)}</p>
          <p className={styles.bodyText}>{copy.navPara}</p>
        </section>

        {/* Table (0): trip length × data, cheapest of any provider next to the partners. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.trip.label}</span>
          <h2 className={styles.sectionTitle}>{copy.trip.h2}</h2>
          <p className={styles.bodyText}>{copy.trip.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={copy.trip.headers} />
                <tbody>
                  <tr style={answerRow}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.answerLabel}</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem" }}>{copy.trip.answer}</td>
                    <td>
                      <TrackerBuyButton link={links.klook} />
                    </td>
                  </tr>
                  {tripLines.map((t) => (
                    <tr key={t.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.daysCell(t.days)}</td>
                      <td className={styles.tdPrice}>{planCell(t.fixed)}</td>
                      <td className={styles.tdPrice}>{planCell(t.unl)}</td>
                      <td className={styles.tdPrice}>
                        {t.simbyeFixed ? usd(t.simbyeFixed.priceUsd) : "—"} / {t.simbyeUnl ? usd(t.simbyeUnl.priceUsd) : "—"}
                        <span className={tools.tdNote}>
                          {[t.simbyeFixed, t.simbyeUnl]
                            .filter((r): r is TrackerRow => Boolean(r))
                            .map(plan)
                            .join(" · ")}
                        </span>
                      </td>
                      <td className={styles.tdPrice}>
                        {t.sakura ? `${yen(t.sakura[0])} / ${yen(t.sakura[1])}` : copy.trip.sakuraByDate}
                        {t.sakura && JPY && <span className={tools.tdNote}>{copy.trip.about(usd(t.sakura[0] / JPY), usd(t.sakura[1] / JPY))}</span>}
                      </td>
                      <td className={tools.tdMuted}>{copy.trip.klookCell}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.trip.note}
            {copy.trip.official}
            <Ext href={providerLines.find((p) => p.id === "simbye")?.sourceUrl ?? SAKURA_ESIM_URL}>Simbye</Ext>
            {copy.comma}
            <Ext href={SAKURA_ESIM_URL}>{copy.trip.sakuraEsim}</Ext>
            {copy.trip.noteEnd}
          </p>
        </section>

        <BookingEsimCard lead={copy.bookingLead} />

        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>{copy.disclosure.label}</strong>
            {copy.disclosure.text}{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>
              {copy.disclosure.link}
            </Link>
          </p>
        </div>

        {/* Table (a): trip length × data size. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.matrix.label}</span>
          <h2 className={styles.sectionTitle}>{copy.matrix.h2}</h2>
          <p className={styles.bodyText}>{copy.matrix.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={[copy.matrix.first, ...copy.matrix.sizes]} />
                <tbody>
                  <tr style={answerRow}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.answerLabel}</td>
                    <td colSpan={MATRIX_SIZES.length} style={{ fontSize: "0.88rem" }}>{copy.matrix.answer}</td>
                  </tr>
                  {matrix.map((cells, ri) => (
                    <tr key={copy.matrix.days[ri]}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.matrix.days[ri]}</td>
                      {cells.map((c, i) => (
                        <td key={copy.matrix.sizes[i]} className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
                          {rangeLabel(c)}
                          {c && <span className={tools.tdNote}>{copy.matrix.plans(c.n)}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.matrix.note}
            {copy.matrix.official}
            {providerLines.map((p, i) => (
              <span key={p.id}>
                {i > 0 ? copy.comma : ""}
                <Ext href={p.sourceUrl}>{p.name}</Ext>
              </span>
            ))}
            {copy.unit.end}
          </p>
        </section>

        {/* Table (b): unit prices for the compared providers. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.unit.label}</span>
          <h2 className={styles.sectionTitle}>{copy.unit.h2}</h2>
          <p className={styles.bodyText}>{copy.unit.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={[...copy.unit.headers, ""]} />
                <tbody>
                  <tr style={answerRow}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.answerLabel}</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem" }}>{copy.unit.answer}</td>
                    <td>{links.simbye && <TrackerBuyButton link={links.simbye} />}</td>
                  </tr>
                  {unitLines.map((l) => (
                    <tr key={l.id}>
                      <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                        {l.name}
                        {l.kind && <span className={tools.tdNote}>{l.kind === "daily" ? copy.unit.daily : copy.unit.unlimitedOnly}</span>}
                      </td>
                      <td className={styles.tdPrice}>
                        {l.bestPerGb ? (
                          <>
                            {usd(l.bestPerGb.perGbUsd)}
                            <span className={tools.tdNote}>{plan(l.bestPerGb)}</span>
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
                        {l.unl7 ? `${usd(l.unl7.priceUsd)} (${usd(perDay(l.unl7))})` : "—"}
                      </td>
                      <td className={styles.tdPrice}>
                        {l.bestUnlPerDay ? (
                          <>
                            {usd(perDay(l.bestUnlPerDay))}
                            <span className={tools.tdNote}>{plan(l.bestUnlPerDay)}</span>
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>
                        {usd(l.cheapest.priceUsd)}
                        <span className={tools.tdNote}>{plan(l.cheapest)}</span>
                      </td>
                      <td>{links[l.id] && <TrackerBuyButton link={links[l.id]} />}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                      {copy.unit.klookName}
                      <span className={tools.tdNote}>{copy.unit.klookSub}</span>
                    </td>
                    <td className={tools.tdMuted}>{copy.unit.notShown}</td>
                    <td className={tools.tdMuted}>{copy.unit.notShown}</td>
                    <td className={tools.tdMuted}>{copy.unit.notShown}</td>
                    <td className={tools.tdMuted}>{copy.unit.shownOnKlook}</td>
                    <td>
                      <TrackerBuyButton link={links.klook} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.unit.note}
            {copy.unit.official}
            {unitLines.map((l, i) => (
              <span key={l.id}>
                {i > 0 ? copy.comma : ""}
                <Ext href={l.sourceUrl}>{l.name}</Ext>
              </span>
            ))}
            {f.hasKlookUnpriced ? copy.unit.klookTail : ""}
            {copy.unit.end}
          </p>
        </section>

        {/* R03 (17 Dec 2026): cheapest per GB and US$10 or less, the English page's two tables. */}
        <EsimCheapTables rows={rows} lastIso={sum.lastChecked ?? "—"} firstIso={sum.firstChecked ?? "—"} />

        {/* Per day. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.perDay.label}</span>
          <h2 className={styles.sectionTitle}>{copy.perDay.h2}</h2>
          <p className={styles.bodyText}>{copy.perDay.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={copy.perDay.headers} />
                <tbody>
                  <tr style={answerRow}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.answerLabel}</td>
                    <td colSpan={3} style={{ fontSize: "0.88rem" }}>{copy.perDay.answer}</td>
                  </tr>
                  {perDayLines.map((l, i) => (
                    <tr key={copy.perDay.rows[i]}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.perDay.rows[i]}</td>
                      <td className={styles.tdPrice}>
                        {l.low ? usd(perDay(l.low)) : "—"}
                        {l.low && <span className={tools.tdNote}>{`${l.low.provider} ${plan(l.low)}`}</span>}
                      </td>
                      <td className={styles.tdPrice}>{usd(l.med)}</td>
                      <td className={styles.tdNetwork}>{l.plans}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.perDay.note}
            <Ext href={SAKURA_ESIM_URL}>{copy.perDay.sakuraPage}</Ext>
            {copy.perDay.noteEnd}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.unlimited.label}</span>
          <h2 className={styles.sectionTitle}>{copy.unlimited.h2}</h2>
          <p className={styles.bodyText}>{copy.unlimited.body}</p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.monthly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.monthly.h2}</h2>
          <p className={styles.bodyText}>{copy.monthly.body}</p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.wifi.label}</span>
          <h2 className={styles.sectionTitle}>{copy.wifi.h2}</h2>
          <p className={styles.bodyText}>
            {copy.wifi.before}
            <Ext href={SAKURA_WIFI_URL}>{copy.wifi.sakuraWifi}</Ext>
            {copy.wifi.after}
          </p>
        </section>

        {/* Airport: AnyFone's airport-store list and Sakura's pickup. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.airport.label}</span>
          <h2 className={styles.sectionTitle}>{copy.airport.h2}</h2>
          <p className={styles.bodyText}>{copy.airport.answer}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={copy.airport.headers} />
                <tbody>
                  <tr style={answerRow}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.trip.answerLabel}</td>
                    <td colSpan={2} style={{ fontSize: "0.88rem" }}>{copy.airport.answerRow}</td>
                  </tr>
                  {copy.airport.rows.map(([what, price]) => (
                    <tr key={what}>
                      <td className={styles.tdProvider}>{copy.airport.anyfoneWhere}</td>
                      <td className={styles.tdNetwork}>{what}</td>
                      <td className={styles.tdPrice}>{price}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider}>{copy.airport.haneda[0]}</td>
                    <td className={styles.tdNetwork}>{copy.airport.haneda[1]}</td>
                    <td className={tools.tdMuted}>{copy.airport.haneda[2]}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.airport.sakura[0]}</td>
                    <td className={styles.tdNetwork}>{copy.airport.sakura[1]}</td>
                    <td className={styles.tdPrice}>{copy.airport.sakura[2]}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.airport.note}
            {copy.airport.sources}
            <Ext href={ANYFONE_URL}>{copy.airport.anyfoneList}</Ext>
            {copy.comma}
            <Ext href={SAKURA_ESIM_URL}>{copy.airport.sakuraEsim}</Ext>
            {copy.airport.and}
            <Ext href={SAKURA_SIM_URL}>{copy.airport.travelSim}</Ext>
            {copy.airport.after}
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{copy.summary.header}</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              {[copy.summary.perGb, copy.summary.unl7, copy.summary.fixed7, f.medianPerGb].map((v, i) => (
                <div key={copy.summary.labels[i]} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{copy.summary.labels[i]}</p>
                  <p className={styles.verdictStatValue}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.full.label}</span>
          <h2 className={styles.sectionTitle}>{copy.full.h2}</h2>
          <p className={styles.bodyText}>{copy.full.para}</p>
          <EsimPriceTrackerTable rows={rows} links={links} text={{ ...copy.full.table, note: (n) => rowNote(n, locale), carriers: (c) => carriersText(c, locale) }} />
          <p className={styles.bodyText} style={mutedNote}>
            {copy.full.note}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.providers.label}</span>
          <h2 className={styles.sectionTitle}>{copy.providers.h2}</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Th list={[...copy.providers.headers, ""]} />
                <tbody>
                  {providerLines.map((p) => (
                    <tr key={p.id}>
                      <td className={styles.tdProvider} style={{ fontWeight: 700 }}>{p.name}</td>
                      <td className={styles.tdNetwork}>{p.plans}</td>
                      <td className={styles.tdPrice}>
                        {p.bestPerGb ? (
                          <>
                            {usd(p.bestPerGb.perGbUsd)}
                            <span className={tools.tdNote}>{plan(p.bestPerGb)}</span>
                          </>
                        ) : (
                          ""
                        )}
                      </td>
                      <td className={styles.tdPrice}>{p.unl7 ? usd(p.unl7.priceUsd) : ""}</td>
                      <td className={styles.tdPrice}>
                        {usd(p.cheapest.priceUsd)}
                        <span className={tools.tdNote}>{plan(p.cheapest)}</span>
                      </td>
                      <td className={styles.tdNetwork}>{carriersText(p.carriers, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>{tetheringText(p.tethering, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>{phoneText(p.phoneNumber, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>
                        <a href={p.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ color: "var(--text-muted)" }}>
                          {p.checkedOn}
                        </a>
                      </td>
                      <td>{links[p.id] && <TrackerBuyButton link={links[p.id]} />}</td>
                    </tr>
                  ))}
                  {unpriced.map((p) => (
                    <tr key={p.id}>
                      <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                        {providerName(p.name, locale)}
                        <span className={tools.tdNote}>{copy.providers.noPrice}</span>
                      </td>
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={styles.tdNetwork}>{carriersText(p.carriers, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>{tetheringText(p.tethering, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>{phoneText(p.phoneNumber, locale) ?? ""}</td>
                      <td className={styles.tdNetwork}>
                        {p.id === "klook" ? (
                          p.checkedOn
                        ) : (
                          <a href={p.officialUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ color: "var(--text-muted)" }}>
                            {p.checkedOn}
                          </a>
                        )}
                      </td>
                      <td>
                        <TrackerBuyButton link={links[p.id] ?? { href: p.officialUrl, label: copy.buy.official, kind: "official" }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={mutedNote}>
            {copy.providers.note}
          </p>
          <ul className={styles.bodyText} style={{ fontSize: "0.85rem", paddingLeft: "1.2rem" }}>
            {unpriced.map((p) => (
              <li key={p.id} style={{ marginBottom: "0.4rem" }}>
                <strong>{providerName(p.name, locale)}:</strong> {unpricedReason(p.id, p.reason, locale)}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.method.label}</span>
          <h2 className={styles.sectionTitle}>{copy.method.h2}</h2>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
            {copy.method.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.dataSec.label}</span>
          <h2 className={styles.sectionTitle}>{copy.dataSec.h2}</h2>
          <p className={styles.bodyText}>{copy.dataSec.para}</p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>{copy.dataSec.citeLabel}</strong>
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--paper-alt, #f6f5f2)",
              border: "1px solid var(--rule)",
              borderRadius: "var(--radius-sm)",
              padding: "0.8rem 1rem",
              fontSize: "0.85rem",
              userSelect: "all",
            }}
          >
            {copy.dataSec.cite}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {copy.dataSec.short}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.updates.label}</span>
          <h2 className={styles.sectionTitle}>{copy.updates.h2}</h2>
          <p className={styles.bodyText}>
            <strong>{copy.updates.lead}</strong>
            {copy.sep}
            {updatePolicyText(data.tracker.updatePolicy, locale)}
            {copy.sep}
            {copy.updates.after}
          </p>
          <p className={styles.bodyText}>{copy.updates.para2}</p>
        </section>

        <FaqList items={copy.faq} />
      </div>
    </>
  );
}

/** Pieces the editions use inside their copy. */
export const CSV = { path: CSV_PATH, fxSource: fx.sourceUrl };
