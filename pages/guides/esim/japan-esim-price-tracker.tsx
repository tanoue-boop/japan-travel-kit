import Head from "next/head";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import EsimPriceTrackerTable, { TrackerBuyButton, type BuyLink } from "../../../components/EsimPriceTrackerTable";
import raw from "../../../data/esim-prices.json";
import { buildRows, median, summarize, type TrackerRow } from "../../../lib/esim-tracker-core";
import { formatDate, getProvider } from "../../../lib/esim-prices";
import { klookEsim } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, articleJsonLd } from "../../../lib/structured-data";
import BookingEsimCard from "../../../components/BookingEsimCard";
import EsimCheapTables from "../../../components/EsimCheapTables";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Japan eSIM price tracker — the site's primary price data, laid out to be cited.
 *
 * Every number on this page is computed from data/esim-prices.json through
 * lib/esim-tracker-core.js; the same module writes public/data/japan-esim-prices.csv in
 * prebuild. The monthly update is: re-read the providers in `tracker.providers`, edit
 * the JSON, bump `checkedOn` and `fx`. Nothing in this file needs touching.
 */

const ROUTE = "/guides/esim/japan-esim-price-tracker";
const PAGE_URL = `${SITE_URL}${ROUTE}`;
const CSV_PATH = "/data/japan-esim-prices.csv";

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

const d = (iso: string | null) => formatDate(iso);
const usd = (n: number | null | undefined) => (n === null || n === undefined ? "—" : `$${n.toFixed(2)}`);
const names = (list: TrackerRow[]) => Array.from(new Set(list.map((r) => r.provider))).join(" and ");

/** Buttons: partner links for the three providers that pay, the official site for the rest. */
const PARTNER_IDS = new Set(["simbye", "sakura"]);
const links: Record<string, BuyLink> = {};
for (const r of rows) {
  if (links[r.providerId]) continue;
  if (PARTNER_IDS.has(r.providerId)) {
    const p = getProvider(r.providerId as "simbye" | "sakura");
    links[r.providerId] = { href: p.affiliateUrl, label: `Buy ${p.name} →`, kind: "partner" };
  } else {
    links[r.providerId] = { href: r.officialUrl, label: "Official site", kind: "official" };
  }
}
links.klook = { href: klookEsim.url, label: "Check Klook →", kind: "klook" };

/** One line per provider, ordered by its lowest price per GB (unlimited-only providers last, by 7-day price). */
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
const minBy = <T,>(list: T[], f: (x: T) => number) => (list.length ? list.reduce((a, b) => (f(b) < f(a) ? b : a)) : null);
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

const ANSWER = `Lowest price per GB: ${perGbTop ? `${perGbTop.provider} ${perGbTop.plan} at ${usd(perGbTop.perGbUsd)}/GB` : "—"}. Cheapest 7-day unlimited: ${
  unl7Top.length ? `${names(unl7Top)} at ${usd(unl7Top[0].priceUsd)}` : "—"
} (checked ${d(sum.lastChecked)}).`;
const CITE = `${SITE_NAME}, "How Much Does an eSIM Cost in Japan? 2026 Price per GB & Day", ${PAGE_URL} (prices checked ${d(sum.firstChecked)}–${d(sum.lastChecked)}).`;

const rowLabel = (r: TrackerRow | null) => (r ? `${r.provider} ${r.plan} at ${usd(r.priceUsd)}` : "—");
const perDay = (r: TrackerRow) => r.priceUsd / r.days;
const isFixed = (r: TrackerRow) => !r.unlimited && !r.dailyCapGb;

/**
 * Cost by data size (R03, 22 Nov 2026): every plan with exactly that fixed allowance, or every
 * unlimited plan, with the lowest and median total, price per GB and price per day.
 */
type SizeLine = {
  label: string;
  plans: number;
  low: TrackerRow | null;
  medPrice: number | null;
  lowPerGb: number | null;
  medPerGb: number | null;
  lowPerDay: number | null;
  medPerDay: number | null;
};
const sizeLine = (label: string, mine: TrackerRow[]): SizeLine => {
  const gb = mine.map((r) => r.perGbUsd).filter((n): n is number => n !== null);
  const low = minBy(mine, (r) => r.priceUsd);
  const lowDay = minBy(mine, perDay);
  return {
    label,
    plans: mine.length,
    low,
    medPrice: median(mine.map((r) => r.priceUsd)),
    lowPerGb: gb.length ? Math.min(...gb) : null,
    medPerGb: median(gb),
    lowPerDay: lowDay ? perDay(lowDay) : null,
    medPerDay: median(mine.map(perDay)),
  };
};
const sizeLines: SizeLine[] = [
  ...[1, 3, 10, 20].map((gb) => sizeLine(`${gb} GB`, rows.filter((r) => isFixed(r) && r.gb === gb))),
  sizeLine("Unlimited", rows.filter((r) => r.unlimited)),
];
const fixedCount = rows.filter((r) => r.perGbUsd !== null).length;
const tenGb = sizeLines[2];

/**
 * Cost by trip length: plans sold for exactly that many days. 14 days also takes the 15-day
 * plans, because only a handful of providers sell a 14-day plan and most sell 15 days instead.
 */
type DayLine = {
  label: string;
  plans: number;
  low: TrackerRow | null;
  medPrice: number | null;
  lowUnl: TrackerRow | null;
  medUnl: number | null;
  medUnlPerDay: number | null;
};
const dayLines: DayLine[] = [
  { label: "5 days", days: [5] },
  { label: "7 days", days: [7] },
  { label: "10 days", days: [10] },
  { label: "14 days (14–15-day plans)", days: [14, 15] },
  { label: "30 days", days: [30] },
].map(({ label, days }) => {
  const mine = rows.filter((r) => days.includes(r.days));
  const unl = mine.filter((r) => r.unlimited);
  return {
    label,
    plans: mine.length,
    low: minBy(mine, (r) => r.priceUsd),
    medPrice: median(mine.map((r) => r.priceUsd)),
    lowUnl: minBy(unl, (r) => r.priceUsd),
    medUnl: median(unl.map((r) => r.priceUsd)),
    medUnlPerDay: median(unl.map(perDay)),
  };
});
const day7 = dayLines[1];
const day30 = dayLines[4];
const cheapestAll = sum.cheapestPlan;

/**
 * Pocket WiFi and airport SIM, as sakuramobile.jp printed them on 7 Dec 2026: Pocket WiFi
 * unlimited ¥8,558 for 7 days, tax included (travel/wifi/ price simulator; the regular ¥9,900 is
 * struck through), Travel SIM from ¥3,850 and Travel eSIM from ¥1,375, tax included
 * (travel/sim/, travel/esim/).
 */
const SAKURA_CHECKED = "2026-12-07";
const JPY = fx.perUsd.JPY;
const yenUsd = (yen: number) => `¥${yen.toLocaleString("en-US")}${JPY ? ` (about ${usd(yen / JPY)})` : ""}`;
const WIFI_7 = 8558;

/**
 * R02 (7 Dec 2026). The day of the last price read: the daily refresh writes the date into
 * data/esim-prices.json, and on 7 Dec 2026 a dry run of scripts/fetch-esim-prices.mjs re-read
 * Simbye, Sakura Mobile, Airalo and Holafly with every plan unchanged from 6 Dec.
 */
const RECHECKED = sum.lastChecked && sum.lastChecked > "2026-12-07" ? sum.lastChecked : "2026-12-07";

/**
 * Sakura Mobile Travel eSIM, tax included, from the price table on sakuramobile.jp/travel/esim/
 * (7 Dec 2026): [3 GB/day Data eSIM, Unlimited Data eSIM]. 3- and 5-day prices exist only inside the
 * Checkfront date picker, which cannot be read, so those cells say so. These differ slightly from
 * the USD rows in data/esim-prices.json, which come from Sakura's blog table.
 */
const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const SAKURA_ESIM_YEN: Record<number, [number, number]> = { 7: [4620, 5775], 10: [5610, 7370], 14: [6930, 9240] };
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

/**
 * AnyFone JAPAN's airport-store price list (anyfone.jp/en/pages/japan-physical-sim), tax included,
 * read 7 Dec 2026: from ¥3,300 (1 GB, 4 days), eSIM plans from ¥5,610, 10 GB for 20 days ¥6,600.
 */
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";

/**
 * Price ranges (R04, 30 Nov 2026). The landing queries are "how much is an eSIM in Japan", and the
 * pages above this one answer with a range for a trip, so the first sentence and table (a) give the
 * lowest–highest total for a trip length and data size, not a median.
 */
const range = (list: TrackerRow[]) => {
  if (!list.length) return null;
  const p = list.map((r) => r.priceUsd);
  return { lo: Math.min(...p), hi: Math.max(...p), n: list.length };
};
const rangeLabel = (x: ReturnType<typeof range>) =>
  !x ? "—" : x.lo === x.hi ? usd(x.lo) : `${usd(x.lo)}–${usd(x.hi)}`;
const week3to10 = range(rows.filter((r) => isFixed(r) && r.days === 7 && r.gb !== null && r.gb >= 3 && r.gb <= 10));
const unl10 = range(rows.filter((r) => r.unlimited && r.days === 10));
const unl7 = range(rows.filter((r) => r.unlimited && r.days === 7));
/** The cheapest 10 GB plan that lasts at least a week. */
const cheap10 = minBy(rows.filter((r) => isFixed(r) && r.gb === 10 && r.days >= 7), (r) => r.priceUsd);

/** Table (a): trip length × data size, lowest–highest total. */
const MATRIX_DAYS = [
  { label: "3 days", days: [3] },
  { label: "5 days", days: [5] },
  { label: "7 days", days: [7] },
  { label: "10 days", days: [10] },
  { label: "14 days (14–15-day plans)", days: [14, 15] },
  { label: "30 days", days: [30] },
];
const MATRIX_SIZES: { label: string; match: (r: TrackerRow) => boolean }[] = [
  { label: "1–3 GB", match: (r) => isFixed(r) && r.gb !== null && r.gb >= 1 && r.gb <= 3 },
  { label: "5 GB", match: (r) => isFixed(r) && r.gb === 5 },
  { label: "10 GB", match: (r) => isFixed(r) && r.gb === 10 },
  { label: "20 GB or more", match: (r) => isFixed(r) && r.gb !== null && r.gb >= 20 },
  { label: "Unlimited", match: (r) => r.unlimited },
];
const matrix = MATRIX_DAYS.map((row) => ({
  label: row.label,
  cells: MATRIX_SIZES.map((s) => range(rows.filter((r) => row.days.includes(r.days) && s.match(r)))),
}));

/**
 * Table (b): unit prices for the six providers this site compares (Simbye, Klook eSIM, eSIM Go,
 * Airalo, Holafly, Sakura Mobile). Klook shows only a from-price that names no plan
 * (lib/klook-esim-facts.ts), so its unit-price cells say so instead of carrying a number.
 */
const UNIT_IDS = ["simbye", "esimgo", "airalo", "holafly", "sakura"];
type UnitLine = {
  id: string;
  name: string;
  bestPerGb: TrackerRow | null;
  unl7: TrackerRow | null;
  bestUnlPerDay: TrackerRow | null;
  cheapest: TrackerRow;
  note: string | null;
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
    note: mine.some((r) => r.dailyCapGb) ? "Daily-allowance plans, so no price per GB" : !line.bestPerGb ? "Unlimited plans only" : null,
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
const klookUnpriced = data.tracker.unpriced.find((p) => p.id === "klook");

/**
 * Unlimited break-even: how many GB the median 7-day unlimited plan buys at the median price per GB
 * of the 10 GB plans. Above that, unlimited costs less than paying by the GB.
 */
const breakEvenGb = day7.medUnl !== null && tenGb.medPerGb ? Math.round(day7.medUnl / tenGb.medPerGb) : null;

// Split from cheapest-esim-japan (R04, 14 Nov 2026): this page owns the market price ("how much
// does it cost"), the cheapest page owns the single cheapest plan. R03 (22 Nov 2026): title and H1
// lead with the question. R04 (30 Nov 2026): the title fits 60 characters without the brand; the H1
// keeps the parentheses, and "price tracker" moves to the hero subtitle. R02 (7 Dec 2026): Google
// still showed the page under its slug ("japan esim price tracker"), so the title and the H1 are
// now one string (60 characters, the site adds no brand suffix), the Dataset name, citation and
// breadcrumb carry the same words, and "price tracker" stays only in the hero subtitle.
const TITLE = "How Much Does an eSIM Cost in Japan? 2026 Price per GB & Day";
const H1 = TITLE;
const unlDay = (x: ReturnType<typeof range>, days: number) => (x ? `${usd(x.lo / days)}–${usd(x.hi / days)}` : "—");
const DESCRIPTION = `How much does an eSIM cost in Japan? ${rangeLabel(week3to10)} for 1 week with 3–10 GB, ${rangeLabel(
  unl7
)} unlimited, from ${usd(perGbTop?.perGbUsd)}/GB. Prices by day and trip length.`;

// R02 (7 Dec 2026): the first two sentences give a week, a GB and unlimited in numbers, dated.
const INTRO = `As of ${d(RECHECKED)}, an eSIM for Japan costs ${rangeLabel(week3to10)} for one week with 3–10 GB of data and ${rangeLabel(
  unl7
)} for one week of unlimited data.`;
const INTRO_2 = `Per GB, fixed-data plans start at ${usd(perGbTop?.perGbUsd)} (median ${usd(sum.medianPerGb)} across ${fixedCount} plans), and unlimited data costs ${unlDay(
  unl7,
  7
)} a day on a 7-day plan.`;
const INTRO_3 = `The cheapest 10 GB plan that lasts a week or more is ${
  cheap10 ? `${cheap10.provider} ${cheap10.plan} at ${usd(cheap10.priceUsd)}` : "—"
}; ${sum.plans} plans from ${sum.providers} providers are priced here from their official sites (Simbye, Sakura Mobile, Airalo and Holafly re-read ${d(
  RECHECKED
)}, the others ${d(sum.firstChecked)}).`;

/**
 * Table (0), R02 (7 Dec 2026): trip length × data for the cheapest plan of any provider, Simbye,
 * Sakura Mobile and Klook eSIM. A plan counts for a trip when it lasts at least that many days.
 */
const TRIP_DAYS = [3, 5, 7, 10, 14];
const covering = (days: number, match: (r: TrackerRow) => boolean) =>
  minBy(rows.filter((r) => r.days >= days && match(r)), (r) => r.priceUsd);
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
const planCell = (r: TrackerRow | null, withProvider = true) =>
  r ? `${usd(r.priceUsd)} · ${withProvider ? `${r.provider} ` : ""}${r.plan}` : "—";

/** Per day by trip length, unlimited plans sold for exactly that many days (14 also takes 15). */
const perDayLines = [
  { label: "3 days", days: [3] },
  { label: "5 days", days: [5] },
  { label: "7 days", days: [7] },
  { label: "10 days", days: [10] },
  { label: "14–15 days", days: [14, 15] },
  { label: "30 days", days: [30] },
].map(({ label, days }) => {
  const unl = rows.filter((r) => r.unlimited && days.includes(r.days));
  const low = minBy(unl, perDay);
  return { label, plans: unl.length, low, med: median(unl.map(perDay)) };
});
const perDay7 = perDayLines.find((l) => l.label === "7 days")!;
const perDay30 = perDayLines.find((l) => l.label === "30 days")!;
const PER_DAY_ANSWER = `Unlimited data in Japan costs ${unlDay(unl7, 7)} a day on a 7-day plan (median ${usd(
  perDay7.med
)}) and from ${usd(perDay30.low ? perDay(perDay30.low) : null)} a day on a 30-day plan (median ${usd(perDay30.med)}); a 10 GB plan works out at ${
  cheap10 ? usd(cheap10.priceUsd / 7) : "—"
} a day over a one-week trip.`;

const AIRPORT_ANSWER = `At Narita and Haneda, AnyFone JAPAN's airport stores sell eSIM plans from ¥5,610 and 10 GB for 20 days at ¥6,600, tax included, against ${
  cheap10 ? `${usd(cheap10.priceUsd)} for ${cheap10.provider}'s 10 GB plan bought online` : "less online"
}. Haneda Terminal 3 has a 24-hour eSIM GATE vending machine, and Sakura Mobile hands over its Travel eSIM (from ¥1,375, tax included) at airport pickup counters if ordered ahead.`;

const UNLIMITED_ANSWER = breakEvenGb
  ? `Only if you will use more than about ${breakEvenGb} GB in a week: the median 7-day unlimited plan costs ${usd(
      day7.medUnl
    )}, the same as ${breakEvenGb} GB at the median ${usd(tenGb.medPerGb)} per GB of a 10 GB plan.`
  : `Compare the 7-day unlimited median of ${usd(day7.medUnl)} with the 10 GB median of ${usd(tenGb.medPrice)}.`;

const faqItems = [
  {
    q: "How much does an eSIM cost in Japan?",
    a: `${INTRO} ${INTRO_2} ${INTRO_3}`,
  },
  {
    q: "How much is an eSIM in Japan per day?",
    a: `${PER_DAY_ANSWER} Most unlimited plans slow down after a daily allowance: Sakura Mobile's 3 GB/day plan drops to 200 Kbps after 3 GB, and Klook's listing says its unlimited plans run at high speed up to 10 GB a day.`,
  },
  {
    q: "Is an unlimited eSIM worth it in Japan?",
    a: `${UNLIMITED_ANSWER} Unlimited plans start at ${usd(unl7?.lo)} for 7 days; Airalo applies a fair-use policy, and Klook's listing says its unlimited plans run at high speed up to 10 GB a day.`,
  },
  {
    q: "Is an eSIM cheaper than pocket WiFi in Japan?",
    a: `For one or two people, yes. Sakura Mobile's unlimited pocket WiFi is ${yenUsd(WIFI_7)} for 7 days per router, tax included, against ${usd(day7.medUnl)} for a median 7-day unlimited eSIM per person; split three ways, the router costs less per head (sakuramobile.jp, ${SAKURA_CHECKED}).`,
  },
  {
    q: "Where can you buy an eSIM at the airport in Japan, and what does it cost?",
    a: `${AIRPORT_ANSWER} Prices checked ${d(SAKURA_CHECKED)}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanEsimPriceTracker({ updated }: { updated: PageUpdated }) {
  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: TITLE,
    description: `Prices of ${sum.plans} Japan eSIM plans from ${sum.providers} providers, read from each provider's official Japan page, with data allowance, validity, price in the original currency, USD conversion, USD per GB, network, tethering, phone number, check date and source PAGE_URL for every plan.`,
    url: PAGE_URL,
    keywords: ["Japan eSIM", "eSIM prices", "price per GB", "travel eSIM", "Japan mobile data"],
    dateModified: sum.lastChecked,
    temporalCoverage: `${sum.firstChecked}/${sum.lastChecked}`,
    spatialCoverage: { "@type": "Place", name: "Japan" },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": ORGANIZATION_ID },
    variableMeasured: ["data_gb", "days", "price", "currency", "price_usd", "usd_per_gb", "carriers", "tethering", "japanese_phone_number", "checked_on", "source_url"],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${SITE_URL}${CSV_PATH}`,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        {hreflangLinks(ROUTE)}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: H1, updated }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: `${SITE_URL}/guides/esim` },
                { "@type": "ListItem", position: 4, name: "How Much Does an eSIM Cost in Japan?", item: PAGE_URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <span className={styles.breadSep}>›</span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <span className={styles.breadSep}>›</span>
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <span className={styles.breadSep}>›</span>
          <span className={styles.breadCurrent}>How Much Does an eSIM Cost in Japan?</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Prices checked {d(sum.firstChecked)}–{d(sum.lastChecked)}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Japan eSIM price tracker: {sum.plans} plans from {sum.providers} providers, each read on the
            provider&apos;s own Japan page, with the date and the link for every row.
          </p>
          <div className={styles.heroBadges}>
            {[`${sum.providers} providers priced`, `${sum.plans} plans`, "Free CSV download", "Re-checked daily or monthly"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* The answer in numbers, in the first paragraph of the body (R04, 30 Nov 2026: a range
            for a trip, as the pages ranking for "how much is an eSIM in Japan" answer). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            {INTRO} {INTRO_2} {INTRO_3}
          </p>
          <p className={styles.bodyText}>
            This page answers how much an eSIM costs; to choose a provider by network, unlimited speed limit, phone number
            and tethering, see the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan 2026 (7 plans by price &amp; network)</Link> comparison;
            for the single cheapest plan at each data size with a pick, the{" "}
            <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link>; and
            for speed caps on unlimited plans, the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>Japan eSIM unlimited data</Link> comparison.
          </p>
        </section>

        {/* Table (0), R02 (7 Dec 2026): trip length × data, cheapest of any provider next to the
            three partners, with the Simbye (25%) / Klook eSIM (20%) card directly under it. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By trip length</span>
          <h2 className={styles.sectionTitle}>How much is an eSIM in Japan for 3, 5, 7, 10 or 14 days?</h2>
          <p className={styles.bodyText}>
            For one week, the cheapest 10 GB plan is {trip7.fixed ? `${usd(trip7.fixed.priceUsd)} (${trip7.fixed.provider})` : "—"} and the
            cheapest unlimited plan {trip7.unl ? `${usd(trip7.unl.priceUsd)} (${trip7.unl.provider})` : "—"}; for two weeks,{" "}
            {trip14.fixed ? usd(trip14.fixed.priceUsd) : "—"} and {trip14.unl ? usd(trip14.unl.priceUsd) : "—"}. A plan counts for a trip when
            it lasts at least that many days, so one long plan can be the cheapest for several trip lengths.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {[
                      "Trip",
                      "Cheapest 10 GB or more",
                      "Cheapest unlimited",
                      "Simbye (10 GB / unlimited)",
                      "Sakura Mobile (3 GB a day / unlimited, tax incl.)",
                      "Klook eSIM",
                    ].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                      {`1 week: ${trip7.fixed ? usd(trip7.fixed.priceUsd) : "—"} for 10 GB, ${trip7.unl ? usd(trip7.unl.priceUsd) : "—"} unlimited. ${
                        trip7.simbyeFixed ? `Simbye's ${trip7.simbyeFixed.plan} at ${usd(trip7.simbyeFixed.priceUsd)} covers any trip up to ${trip7.simbyeFixed.days} days.` : ""
                      }`}
                    </td>
                    <td>
                      <TrackerBuyButton link={links.klook} />
                    </td>
                  </tr>
                  {tripLines.map((t) => (
                    <tr key={t.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{t.days} days</td>
                      <td className={styles.tdPrice}>{planCell(t.fixed)}</td>
                      <td className={styles.tdPrice}>{planCell(t.unl)}</td>
                      <td className={styles.tdPrice}>
                        {t.simbyeFixed ? usd(t.simbyeFixed.priceUsd) : "—"} / {t.simbyeUnl ? usd(t.simbyeUnl.priceUsd) : "—"}
                        <span className={tools.tdNote}>
                          {[t.simbyeFixed?.plan, t.simbyeUnl?.plan].filter(Boolean).join(" · ")}
                        </span>
                      </td>
                      <td className={styles.tdPrice}>
                        {t.sakura ? `${yen(t.sakura[0])} / ${yen(t.sakura[1])}` : "By date on Sakura's site"}
                        {t.sakura && JPY && (
                          <span className={tools.tdNote}>
                            about {usd(t.sakura[0] / JPY)} / {usd(t.sakura[1] / JPY)}
                          </span>
                        )}
                      </td>
                      <td className={tools.tdMuted}>Price shown on Klook after choosing days and data</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED} (Simbye, Sakura Mobile, Airalo and Holafly; other providers in the cheapest columns{" "}
            {sum.firstChecked}). Cheapest columns: every fixed plan of 10 GB or more, and every unlimited plan, that lasts at
            least the trip length, list prices before any discount code. Sakura Mobile prices are from its official price table
            (3- and 5-day prices appear only after picking dates). Klook eSIM shows its price only after days and data are chosen,
            so it is not ranked. Official pages:{" "}
            <a href={providerLines.find((p) => p.id === "simbye")?.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Simbye
            </a>
            ,{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile Travel eSIM
            </a>
            ; every other plan links to its source in the full table below. Simbye&apos;s price after the{" "}
            <Link href="/guides/esim/simbye-japan-review" className={tools.inlineLink}>Simbye discount code</Link>{" "}
            (15% off eSIM plans) is listed plan by plan in the review.
          </p>
        </section>

        {/* Simbye (25%) and Klook eSIM (20%) directly under the trip-length table (R02, 7 Dec 2026). */}
        <BookingEsimCard lead="Picked a trip length? Set your eSIM up before you fly." />

        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Simbye, Sakura Mobile and Klook pay us a commission on purchases through
            their buttons below. That changes the button, never the order: every table here is sorted by price, and the other
            providers get a plain link to their official site. The &quot;Answer&quot; row names our overall pick separately from
            the price ranking.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Table (a): trip length × data size (R04, 30 Nov 2026). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By trip length and data</span>
          <h2 className={styles.sectionTitle}>How much is a Japan eSIM by data size?</h2>
          <p className={styles.bodyText}>
            {rangeLabel(week3to10)} for a week with 3–10 GB and {rangeLabel(unl7)} for a week of unlimited data. Each cell
            below is the lowest–highest price of the plans sold for that many days with that much data; how much data a trip
            needs is in the{" "}
            <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>Japan eSIM data plans guide</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip length", ...MATRIX_SIZES.map((s) => s.label)].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer</td>
                    <td colSpan={MATRIX_SIZES.length} style={{ fontSize: "0.88rem" }}>
                      {`7 days: ${rangeLabel(week3to10)} with 3–10 GB, ${rangeLabel(unl7)} unlimited. 10 days unlimited: ${rangeLabel(
                        unl10
                      )}. Cheapest 10 GB for a week or more: ${cheap10 ? `${cheap10.provider} ${cheap10.plan}, ${usd(cheap10.priceUsd)}` : "—"}.`}
                    </td>
                  </tr>
                  {matrix.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      {row.cells.map((c, i) => (
                        <td key={MATRIX_SIZES[i].label} className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
                          {rangeLabel(c)}
                          {c && <span className={tools.tdNote}>{c.n === 1 ? "1 plan" : `${c.n} plans`}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {sum.lastChecked} (Simbye, eSIM Go, Airalo, Holafly and Sakura Mobile are read daily; the other
            providers on {sum.firstChecked}). Plans sold for exactly that many days; few providers sell a 14-day plan, so that
            row also takes the 15-day plans. Fixed-data columns leave out Sakura Mobile&apos;s 3 GB-a-day plans; unlimited
            covers every unlimited plan, whatever its speed after a daily allowance. List prices before any discount code.
            Official pages:{" "}
            {providerLines.map((p, i) => (
              <span key={p.id}>
                {i > 0 ? ", " : ""}
                <a href={p.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {p.name}
                </a>
              </span>
            ))}
            .
          </p>
        </section>

        {/* Table (b): unit prices for the six compared providers, buttons directly under it. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Per GB and per day</span>
          <h2 className={styles.sectionTitle}>How much does a Japan eSIM cost per GB?</h2>
          <p className={styles.bodyText}>
            {perGbTop ? `${perGbTop.provider} ${perGbTop.plan}, at ${usd(perGbTop.perGbUsd)} per GB,` : "—"} is the lowest of
            all {sum.plans} plans. Of the six providers below,{" "}
            {unitPerGbTop.bestPerGb
              ? `${unitPerGbTop.name} is lowest at ${usd(unitPerGbTop.bestPerGb.perGbUsd)} per GB (${unitPerGbTop.bestPerGb.plan})`
              : "—"}
            {unitUnlDayTop?.bestUnlPerDay
              ? ` and ${unitUnlDayTop.name} has the lowest unlimited price per day, ${usd(perDay(unitUnlDayTop.bestUnlPerDay))} (${unitUnlDayTop.bestUnlPerDay.plan})`
              : ""}
            .
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Provider", "Lowest price per GB", "7-day unlimited (per day)", "Lowest unlimited per day", "Cheapest plan", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                      {`Lowest per GB: ${
                        unitPerGbTop.bestPerGb ? `${unitPerGbTop.name}, ${usd(unitPerGbTop.bestPerGb.perGbUsd)} (${unitPerGbTop.bestPerGb.plan})` : "—"
                      }. Lowest unlimited per day: ${
                        unitUnlDayTop?.bestUnlPerDay
                          ? `${unitUnlDayTop.name}, ${usd(perDay(unitUnlDayTop.bestUnlPerDay))} (${unitUnlDayTop.bestUnlPerDay.plan})`
                          : "—"
                      }.`}
                    </td>
                    <td>{links.simbye && <TrackerBuyButton link={links.simbye} />}</td>
                  </tr>
                  {unitLines.map((l) => (
                    <tr key={l.id}>
                      <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                        {l.name}
                        {l.note && <span className={tools.tdNote}>{l.note}</span>}
                      </td>
                      <td className={styles.tdPrice}>
                        {l.bestPerGb ? (
                          <>
                            {usd(l.bestPerGb.perGbUsd)}
                            <span className={tools.tdNote}>{l.bestPerGb.plan}</span>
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
                            <span className={tools.tdNote}>{l.bestUnlPerDay.plan}</span>
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>
                        {usd(l.cheapest.priceUsd)}
                        <span className={tools.tdNote}>{l.cheapest.plan}</span>
                      </td>
                      <td>{links[l.id] && <TrackerBuyButton link={links[l.id]} />}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                      Klook eSIM
                      <span className={tools.tdNote}>Priced after days and data are chosen</span>
                    </td>
                    <td className={tools.tdMuted}>Not shown per plan</td>
                    <td className={tools.tdMuted}>Not shown per plan</td>
                    <td className={tools.tdMuted}>Not shown per plan</td>
                    <td className={tools.tdMuted}>Shown on Klook</td>
                    <td>
                      <TrackerBuyButton link={links.klook} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {sum.lastChecked}. Price per GB is price ÷ GB; price per day is price ÷ days. Sakura Mobile&apos;s
            3 GB-a-day plans have no single data total, so they get no price per GB. Klook eSIM shows a price only after days
            and data are chosen, so it is not ranked; its unlimited plans run at high
            speed up to 10 GB a day (listing read {klookEsim.specsCheckedAt}). Official pages:{" "}
            {unitLines.map((l, i) => (
              <span key={l.id}>
                {i > 0 ? ", " : ""}
                <a href={l.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {l.name}
                </a>
              </span>
            ))}
            {klookUnpriced ? ", and Klook eSIM through the button in its row" : ""}.
          </p>
        </section>

        {/* R03 (17 Dec 2026): cheapest per GB and US$10 or less, the same two tables as the four
            editions, with Simbye / Klook eSIM / Japan Wireless eSIM directly under them. */}
        <EsimCheapTables rows={rows} lastIso={sum.lastChecked ?? "—"} firstIso={sum.firstChecked ?? "—"} />

        {/* R02 (7 Dec 2026): per-day question, with the per-day table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Per day</span>
          <h2 className={styles.sectionTitle}>How much is an eSIM in Japan per day?</h2>
          <p className={styles.bodyText}>
            {PER_DAY_ANSWER} Most unlimited plans slow down after a daily allowance: Sakura Mobile&apos;s 3 GB/day plan drops
            to 200 Kbps after 3 GB until the next day, and Klook&apos;s listing says its unlimited plans run at high speed up to
            10 GB a day.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Unlimited plan length", "Lowest per day", "Median per day", "Plans"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer</td>
                    <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                      {`Unlimited: ${unlDay(unl7, 7)} a day for 7 days (median ${usd(perDay7.med)}); from ${usd(
                        perDay30.low ? perDay(perDay30.low) : null
                      )} a day for 30 days. Longer plans cost less per day.`}
                    </td>
                  </tr>
                  {perDayLines.map((l) => (
                    <tr key={l.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{l.label}</td>
                      <td className={styles.tdPrice}>
                        {l.low ? usd(perDay(l.low)) : "—"}
                        {l.low && <span className={tools.tdNote}>{`${l.low.provider} ${l.low.plan}`}</span>}
                      </td>
                      <td className={styles.tdPrice}>{usd(l.med)}</td>
                      <td className={styles.tdNetwork}>{l.plans}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED} (other providers {sum.firstChecked}). Price per day is the plan price ÷ its days; the 14–15
            row takes both lengths because few providers sell 14 days. Sakura Mobile&apos;s speed after the daily allowance is from{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              its Travel eSIM page
            </a>
            ; every plan links to its own source in the full table below.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Unlimited</span>
          <h2 className={styles.sectionTitle}>Is an unlimited eSIM worth it in Japan?</h2>
          <p className={styles.bodyText}>
            {UNLIMITED_ANSWER} A 10 GB plan costs from {usd(tenGb.low?.priceUsd)} by comparison. Unlimited plans for 7 days cost {rangeLabel(unl7)} (median{" "}
            {usd(day7.medUnl)}, {usd(day7.medUnlPerDay)} a day); Airalo applies a fair-use policy, and Klook&apos;s listing
            says its unlimited plans run at high speed up to 10 GB a day. This page tracks the cost of every plan; which unlimited plans slow down, after how many GB a day, and
            which allow a hotspot is in the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited eSIM for Japan</Link>{" "}
            comparison, with what each speed still allows after the daily limit and whether unlimited or 20 GB is cheaper
            for 3 to 30 days; plans for a{" "}
            <Link href="/guides/esim/japan-esim-10-days" className={tools.inlineLink}>10-day Japan eSIM</Link> and a{" "}
            <Link href="/guides/esim/japan-esim-2-weeks" className={tools.inlineLink}>Japan eSIM for 2 weeks</Link> are compared
            one by one on their own pages. Holafly sells unlimited plans only, with 1 GB of hotspot data per day
            purchased; its prices by trip length, networks and limits are in the{" "}
            <Link href="/guides/esim/holafly-japan-review" className={tools.inlineLink}>Holafly Japan review</Link>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Monthly</span>
          <h2 className={styles.sectionTitle}>Is a monthly eSIM cheaper for Japan?</h2>
          <p className={styles.bodyText}>
            Per day, yes; in total, only if you stay long enough to use it. A 30-day unlimited plan costs{" "}
            {usd(day30.medUnl)} at the median ({usd(day30.medUnlPerDay)} a day) against {usd(day7.medUnl)} for 7 days (
            {usd(day7.medUnlPerDay)} a day), so for a one- or two-week trip the plan that matches your dates costs less. The
            30-day plans here are data-only travel plans; for a contract with a Japanese number for a longer stay, see the{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>long-term stay SIM guide</Link>.
            Which 7-day plan fits which use, and why each keeps being recommended, is in the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best Japan eSIM Reddit</Link> summary.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Alternatives</span>
          <h2 className={styles.sectionTitle}>Is an eSIM cheaper than pocket WiFi in Japan?</h2>
          <p className={styles.bodyText}>
            For one or two people, yes. Sakura Mobile&apos;s unlimited pocket WiFi is {yenUsd(WIFI_7)} for 7 days per
            router, tax included, against {usd(day7.medUnl)} per person for a median 7-day unlimited eSIM; split three ways,
            the router costs less per head (
            <a href="https://www.sakuramobile.jp/travel/wifi/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile pocket WiFi
            </a>
            , checked {SAKURA_CHECKED}). Rental prices per day from other companies are in{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi Japan</Link>.
          </p>
        </section>

        {/* R02 (7 Dec 2026): airport question, AnyFone's airport-store list and Sakura's pickup. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Airport</span>
          <h2 className={styles.sectionTitle}>Where can you buy an eSIM at the airport in Japan, and what does it cost?</h2>
          <p className={styles.bodyText}>{AIRPORT_ANSWER}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "What", "Price (tax incl.)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer</td>
                    <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                      {`Bought at an airport store, eSIMs cost ¥5,610 and up; 10 GB bought online costs ${
                        cheap10 ? `${usd(cheap10.priceUsd)} (${cheap10.provider})` : "less"
                      }.`}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>AnyFone JAPAN airport stores (New Chitose, Narita, Haneda, Chubu)</td>
                    <td className={styles.tdNetwork}>eSIM or SIM: unlimited 4 days, or 3 GB for 10 days</td>
                    <td className={styles.tdPrice}>¥5,610</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>AnyFone JAPAN airport stores (New Chitose, Narita, Haneda, Chubu)</td>
                    <td className={styles.tdNetwork}>eSIM or SIM: 10 GB for 20 days</td>
                    <td className={styles.tdPrice}>¥6,600</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>AnyFone JAPAN airport stores (New Chitose, Narita, Haneda, Chubu)</td>
                    <td className={styles.tdNetwork}>eSIM or SIM: unlimited 7 days (6 GB hotspot)</td>
                    <td className={styles.tdPrice}>¥7,700</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Haneda Terminal 3, 2F arrival lobby</td>
                    <td className={styles.tdNetwork}>eSIM GATE eSIM vending machine, 24 hours</td>
                    <td className={tools.tdMuted}>Not listed</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Sakura Mobile pickup counters (order ahead)</td>
                    <td className={styles.tdNetwork}>Travel eSIM / Travel SIM card</td>
                    <td className={styles.tdPrice}>from ¥1,375 / from ¥3,850</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SAKURA_CHECKED} (Haneda vending machine 2026-12-06). Sources:{" "}
            <a href={ANYFONE_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              AnyFone JAPAN price list
            </a>
            ,{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile Travel eSIM
            </a>{" "}
            and{" "}
            <a href="https://www.sakuramobile.jp/travel/sim/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Travel SIM
            </a>
            . Counters, machines and opening hours for each terminal at Narita, Haneda and Kansai are in{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>SIM card at the airport</Link>.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Summary · computed from the data below · {d(sum.lastChecked)}</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Lowest price per GB</p>
                <p className={styles.verdictStatValue}>
                  {perGbTop ? `${perGbTop.provider} — ${usd(perGbTop.perGbUsd)}/GB (${perGbTop.plan}, ${usd(perGbTop.priceUsd)})` : "—"}
                </p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest 7-day unlimited</p>
                <p className={styles.verdictStatValue}>
                  {unl7Top.length ? `${names(unl7Top)} — ${usd(unl7Top[0].priceUsd)}` : "—"}
                </p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest 7-day fixed plan</p>
                <p className={styles.verdictStatValue}>
                  {cheapest7Fixed ? `${cheapest7Fixed.provider} ${cheapest7Fixed.plan} — ${usd(cheapest7Fixed.priceUsd)}` : "—"}
                </p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Median price per GB (all fixed plans)</p>
                <p className={styles.verdictStatValue}>{usd(sum.medianPerGb)}</p>
              </div>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By plan</span>
          <h2 className={styles.sectionTitle}>Japan eSIM Prices by Trip Length: 7, 15, 30 Days and Unlimited</h2>
          <p className={styles.bodyText}>
            Pick a trip length, then sort by any column. Plans start in price order; the unlimited view starts in price per day.
            Price per GB is left blank for unlimited plans and for daily-allowance plans, where a total has no comparable
            meaning. To decide which one to buy rather than follow the price, the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan</Link> comparison
            puts the network, phone number and tethering next to the 7-day and 15-day prices. Buying one for the first time? The
            5 steps from purchase to switching it on are in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM for Japan</Link>.
          </p>
          <EsimPriceTrackerTable rows={rows} links={links} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            The date in each row links to the official page the price was read from.{" "}
            {nonUsd.length > 0 &&
              `${nonUsd.join(" and ")} prices are converted to USD at the ECB reference rate of ${fx.date} (1 USD = ${nonUsd
                .map((c) => `${fx.perUsd[c]} ${c}`)
                .join(", ")}); the price on the provider's site is shown underneath. `}
            List prices, before any discount code. Where a provider marks a price as a sale, the note says so.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By provider</span>
          <h2 className={styles.sectionTitle}>All {providersListed} Japan eSIM Providers Checked</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Provider", "Plans", "Lowest USD/GB", "7-day unlimited", "Cheapest plan", "Network", "Tethering", "Japanese number", "Checked", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {providerLines.map((p) => (
                    <tr key={p.id}>
                      <td className={styles.tdProvider} style={{ fontWeight: 700 }}>{p.name}</td>
                      <td className={styles.tdNetwork}>{p.plans}</td>
                      <td className={styles.tdPrice}>
                        {p.bestPerGb ? (
                          <>
                            {usd(p.bestPerGb.perGbUsd)}
                            <span className={tools.tdNote}>{p.bestPerGb.plan}</span>
                          </>
                        ) : (
                          ""
                        )}
                      </td>
                      <td className={styles.tdPrice}>{p.unl7 ? usd(p.unl7.priceUsd) : ""}</td>
                      <td className={styles.tdPrice}>
                        {usd(p.cheapest.priceUsd)}
                        <span className={tools.tdNote}>{p.cheapest.plan}</span>
                      </td>
                      <td className={styles.tdNetwork}>{p.carriers ?? ""}</td>
                      <td className={styles.tdNetwork}>{p.tethering ?? ""}</td>
                      <td className={styles.tdNetwork}>{p.phoneNumber ?? ""}</td>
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
                        {p.name}
                        <span className={tools.tdNote}>No per-plan price recorded</span>
                      </td>
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={tools.tdMuted} />
                      <td className={styles.tdNetwork}>{p.carriers ?? ""}</td>
                      <td className={styles.tdNetwork}>{p.tethering ?? ""}</td>
                      <td className={styles.tdNetwork}>{p.phoneNumber ?? ""}</td>
                      <td className={styles.tdNetwork}>
                        {/* Klook's own row: its button below is the link, carrying this page's ad id. */}
                        {p.id === "klook" ? (
                          p.checkedOn
                        ) : (
                          <a href={p.officialUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ color: "var(--text-muted)" }}>
                            {p.checkedOn}
                          </a>
                        )}
                      </td>
                      <td>
                        <TrackerBuyButton link={links[p.id] ?? { href: p.officialUrl, label: "Official site", kind: "official" }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Ordered by each provider&apos;s lowest price per GB; providers that sell only unlimited plans follow, by 7-day price.
            A blank cell means the provider does not publish that fact on the page checked — it is left blank rather than
            guessed. Network, tethering and phone-number facts for Airalo, Holafly, eSIM Go, Sakura Mobile and Simbye were read
            on {d(data.tracker.autoFacts.airalo.factsCheckedOn)} ({d(data.tracker.autoFacts.simbye.factsCheckedOn)} for Simbye);
            their prices are re-read every day. The{" "}
            <Link href="/guides/esim/airalo-japan-review" className={tools.inlineLink}>
              Airalo Japan eSIM
            </Link>{" "}
            review puts Airalo&apos;s plans beside Klook eSIM, Simbye and Sakura Mobile for the same days and data, with the
            networks Airalo&apos;s Japan page lists.
          </p>
          <ul className={styles.bodyText} style={{ fontSize: "0.85rem", paddingLeft: "1.2rem" }}>
            {unpriced.map((p) => (
              <li key={p.id} style={{ marginBottom: "0.4rem" }}>
                <strong>{p.name}:</strong> {p.reason}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Method</span>
          <h2 className={styles.sectionTitle}>How the Prices Were Collected</h2>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
            <li>
              Only single-country Japan plans sold on each provider&apos;s own site. Regional Asia plans, marketplaces that resell
              other brands, and Mobal&apos;s monthly Voice + Data plans (billed per month, not for a fixed number of days) are left out.
              Maya Mobile&apos;s Japan page sells its global unlimited plans, so those are included and labelled.
            </li>
            <li>
              Airalo, Holafly, eSIM Go, Sakura Mobile and Simbye are read automatically once a day; their check date is the day of
              the last successful read. The other providers were read by hand and are re-checked on the 1st of every month.
            </li>
            <li>
              Prices are list prices in the currency the site shows. USD conversions use the European Central Bank reference rate
              of {fx.date} (<a href={fx.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>source</a>).
            </li>
            <li>Price per GB is price ÷ GB, rounded to the cent. No speed tests or experience claims: these are published prices and terms only.</li>
          </ul>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Data</span>
          <h2 className={styles.sectionTitle}>Download and Cite This Data</h2>
          <p className={styles.bodyText}>
            The full table — every plan, its original price and currency, the USD conversion and rate, price per GB, network,
            tethering, phone number, check date and source PAGE_URL — is a free CSV:{" "}
            <a href={CSV_PATH} className={tools.inlineLink} download>
              japan-esim-prices.csv
            </a>{" "}
            ({sum.plans} rows). You may reuse it under{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>{" "}
            with a link back to this page.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>Cite this data</strong>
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
            {CITE}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Short form: {ANSWER}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Updates</span>
          <h2 className={styles.sectionTitle}>Last Checked and Update Policy</h2>
          <p className={styles.bodyText}>
            <strong>Last checked: {d(sum.lastChecked)}.</strong> {data.tracker.updatePolicy} When a provider changes a price
            between checks, its site is right and this table is out of date — the date and link on every row are there so you
            can see which.
          </p>
          <p className={styles.bodyText}>
            For a pick by trip type rather than raw price, read the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan</Link>; for the lowest price at
            each data size, the <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link>;
            for how much data a trip needs, the{" "}
            <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>Japan eSIM data plans guide</Link>; and for
            fair-use limits, the <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>Japan eSIM unlimited data</Link> comparison.
            To check forum advice against these prices, see the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best eSIM for Japan reddit</Link> page.
            Weighing these prices against a{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>SIM card at the airport</Link>{" "}
            in Narita, Haneda or Kansai? That guide has each terminal&apos;s counters, vending machines and hours.
          </p>
        </section>

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>
                    {i + 1}. {item.q}
                  </span>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
