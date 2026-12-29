import JwCouponNote from "./JwCouponNote";
import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import SimbyeOffer from "./SimbyeOffer";
import BookingEsimCard from "./BookingEsimCard";
import EsimVerdictBox from "./EsimVerdictBox";
import { EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  KLOOK_REL,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import {
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  type EsimProviderId,
} from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { verdictPrices } from "../lib/esim-verdict";
import { JW_ESIM_PLANS_URL, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../lib/japan-wireless";
import { JSONLD_LANG, LOCALE_PREFIX, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd, productOfferJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/esim/japan-esim-unlimited (task jtk-20261215-TR03).
 *
 * The four translations carry the English page's sections, tables, figures, check dates,
 * sources and partner buttons in the same order, so the layout and every computed figure
 * live here once and each pages/<locale>/guides/esim/japan-esim-unlimited.tsx holds only its
 * own words (EsimUnlimitedCopy, built from the figures in `Figures`). Every price comes from
 * data/esim-prices.json exactly as on the English page; the fair-use, hotspot and network terms
 * are the English page's read of 5 Dec 2026 (TERMS_CHECKED_ISO). Nothing here adds a fact the
 * English page does not state.
 *
 * Partner links are the English page's: Simbye / Airalo / eSIM Go feed affiliate URLs, the Sakura
 * Mobile idevaffiliate link, Japan Wireless with JW_REL, Ubigi's own page (no affiliate), and
 * Airalo in place of Holafly. Klook eSIM goes onto the edition's Klook locale path with
 * klookFor(); the spare ad-id list was empty on 14 Dec 2026, so the editions publish on the
 * ?aid=119070 fallback. The English page's Airalo Black Friday line (EsimPromoLine) ended on
 * 30 Nov 2026 and renders nothing, so it is not carried over.
 */

// jtk-20261223-R02: terms, Japan Wireless prices and the Netflix / Sakura Mobile data-use figures re-read
// 23 Dec 2026, as on the English page (see its TERMS_CHECKED comment).
export const TERMS_CHECKED_ISO = "2026-12-23";
const JW_READ_ISO = "2026-12-23";
const NETFLIX_URL = "https://help.netflix.com/en/node/87";
const SAKURA_GUIDE_URL = "https://www.sakuramobile.jp/blog/japan-sim/how-much-data-do-you-need-during-your-trip-to-japan/";
const ESIMGO_NETWORK = "KDDI (au) / NTT Docomo";
const UBIGI_URL = "https://cellulardata.ubigi.com/rates-and-coverage/japan-data-plans/japan-unlimited-30-days/";
const SAKURA_AFFILIATE = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
/** The English page's TERMS_SOURCES hrefs, in order; each edition supplies the labels. */
const SOURCE_HREFS = [
  "https://simbye.com/products/esim-japan",
  UBIGI_URL,
  "https://breezesim.com/products/esim-japan",
  "https://www.airalo.com/m/resources/unlimited-data-plans-fair-use-policy",
  "https://esim.holafly.com/esim-japan/",
  "https://www.sakuramobile.jp/travel/esim/",
  JW_ESIM_SRC,
];

export const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" } as const;
const altNoteStyle = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

/** "Unlimited / 7 days" or "10 GB / 30 days" in the edition's words. */
const DAYS: Record<TranslatedLocale, (n: string) => string> = {
  ko: (n) => `${n}일`,
  "zh-tw": (n) => `${n} 天`,
  "zh-cn": (n) => `${n} 天`,
  th: (n) => `${n} วัน`,
};
const UNLIMITED_WORD: Record<TranslatedLocale, string> = { ko: "무제한", "zh-tw": "吃到飽", "zh-cn": "无限流量", th: "ไม่จำกัด" };
const OTHERS: Record<TranslatedLocale, (n: string) => string> = {
  ko: (n) => ` 외 ${n}개`,
  "zh-tw": (n) => ` 等 ${Number(n) + 1} 家`,
  "zh-cn": (n) => ` 等 ${Number(n) + 1} 家`,
  th: (n) => ` และอีก ${n} เครือข่าย`,
};
const SAKURA_NET: Record<TranslatedLocale, string> = {
  ko: "au/KDDI(무제한) 또는 Docomo(하루 3 GB)",
  "zh-tw": "au/KDDI（吃到飽）或 Docomo（每天 3 GB）",
  "zh-cn": "au/KDDI（无限流量）或 Docomo（每天 3 GB）",
  th: "au/KDDI (ไม่จำกัด) หรือ Docomo (วันละ 3 GB)",
};

/** Every figure the English page prints, computed the same way, with plan names in the edition's words. */
export function figures(locale: TranslatedLocale) {
  const days = DAYS[locale];
  const planName = (name: string) =>
    name.replace(/^Unlimited/, UNLIMITED_WORD[locale]).replace(/(\d+) days?/, (_, n: string) => days(n));
  const network = (id: EsimProviderId) => {
    if (id === "sakura") return SAKURA_NET[locale];
    return getProvider(id).network.replace(/\s*\(\+(\d+) others?\)/, (_, n: string) => OTHERS[locale](n));
  };
  const withPlan = (p: { priceUsd: number; name: string } | null) => (p ? `${formatUsd(p.priceUsd)} (${planName(p.name)})` : "—");
  const unlimitedAt = (id: EsimProviderId, d: number) => {
    const plan = plansFor(id).find((p) => p.unlimited && p.days === d);
    return plan ? formatUsd(plan.priceUsd) : "—";
  };
  const perDayAt = (id: EsimProviderId, d: number) => {
    const plan = plansFor(id).find((p) => p.unlimited && p.days === d);
    return plan ? formatUsd(plan.priceUsd / d) : "—";
  };
  const usdFor7Days = (id: EsimProviderId) => {
    const plan = cheapestUnlimited(id, 7);
    return plan ? formatUsd(plan.priceUsd) : "—";
  };
  const usdAtLeast = (id: EsimProviderId, gb: number) => {
    const plan = cheapestAtLeastGb(id, gb);
    return plan ? formatUsd(plan.priceUsd) : "—";
  };
  const COMPARED: EsimProviderId[] = ["simbye", "esimgo", "airalo", "holafly", "sakura"];
  const unlimitedPlansAt = (d: number) =>
    COMPARED.flatMap((id) =>
      plansFor(id).filter((p) => p.unlimited && p.days === d).map((p) => ({ id, name: getProvider(id).name, price: p.priceUsd })),
    ).sort((a, b) => a.price - b.price);
  const unlimitedRange = (d: number) => {
    const rows = unlimitedPlansAt(d);
    if (!rows.length) return "—";
    const lo = rows[0].price;
    const hi = rows[rows.length - 1].price;
    return lo === hi ? formatUsd(lo) : `${formatUsd(lo)}–${formatUsd(hi)}`;
  };
  const perDayValues = [7, 15].flatMap((d) => unlimitedPlansAt(d).map((r) => r.price / d));
  const fixedCovering = (d: number, gb: number) =>
    COMPARED.flatMap((id) =>
      plansFor(id)
        .filter((p) => !p.unlimited && !p.dailyCapGb && p.days >= d && (p.gb ?? 0) >= gb)
        .map((p) => ({ label: `${getProvider(id).name} ${p.gb} GB / ${days(String(p.days))}`, price: p.priceUsd })),
    ).sort((a, b) => a.price - b.price)[0] ?? null;
  const cheapestFixedCovering = (d: number, gb: number) => {
    const row = fixedCovering(d, gb);
    return row ? `${row.label} — ${formatUsd(row.price)}` : "—";
  };
  /** "Simbye, $19.99" style pieces for the 7- and 30-day "unlimited or 20 GB" answer. */
  const unl7 = unlimitedPlansAt(7)[0] ?? null;
  const unl30 = unlimitedPlansAt(30)[0] ?? null;
  const fix20_7 = fixedCovering(7, 20);
  const fix10_7 = fixedCovering(7, 10);
  const fix20_30 = fixedCovering(30, 20);
  const sakura3Gb7 = plansFor("sakura").find((p) => p.dailyCapGb === 3 && p.days === 7);
  const cheapest7 = unlimitedPlansAt(7)[0];
  const latest = latestCheckedAt();
  const jw7 = jwEsim5g(7)!;
  const jw15 = jwEsim5g(15)!;
  return {
    days,
    /** "Unlimited 7 days" -> the edition's words (also used by EsimDaysTable and EsimSetupIntl). */
    planName,
    network,
    unlimitedAt,
    perDayAt,
    /** Localised date of the latest price read. */
    prices: latest ? dateLabel(latest.slice(0, 10), locale) : "—",
    pricesIso: (latest ?? "").slice(0, 10) || "—",
    terms: dateLabel(TERMS_CHECKED_ISO, locale),
    termsIso: TERMS_CHECKED_ISO,
    jwRead: dateLabel(JW_READ_ISO, locale),
    esimgoNetwork: ESIMGO_NETWORK,
    simbyeUnl: usdFor7Days("simbye"),
    simbyeUnl30: unlimitedAt("simbye", 30),
    simbyePerDay7: perDayAt("simbye", 7),
    simbye10: withPlan(cheapestAtLeastGb("simbye", 10)),
    airaloUnl: usdFor7Days("airalo"),
    airaloPerDay7: perDayAt("airalo", 7),
    airaloFrom: withPlan(cheapestPlan("airalo")),
    esimgoUnl: usdFor7Days("esimgo"),
    holaflyFrom: withPlan(cheapestPlan("holafly")),
    holafly30: withPlan(cheapestUnlimited("holafly", 30)),
    sakuraUnl: withPlan(cheapestUnlimited("sakura", 7)),
    sakuraUnl30: withPlan(cheapestUnlimited("sakura", 30)),
    sakura3Gb7: sakura3Gb7 ? formatUsd(sakura3Gb7.priceUsd) : "—",
    sakuraVerdict7: verdictPrices.sakuraTravel7DaysUnlimited,
    usdAtLeast,
    range: unlimitedRange,
    perDayRange: perDayValues.length
      ? `${formatUsd(Math.min(...perDayValues))}–${formatUsd(Math.max(...perDayValues))}`
      : "—",
    cheapest7: cheapest7 ? { name: cheapest7.name, price: formatUsd(cheapest7.price) } : null,
    /** The 7- and 30-day "unlimited or 20 GB" figures, as on the English page. */
    vs7: {
      unlName: unl7?.name ?? "—",
      unl: unl7 ? formatUsd(unl7.price) : "—",
      fix20Label: fix20_7?.label ?? "—",
      fix20: fix20_7 ? formatUsd(fix20_7.price) : "—",
      fix10Label: fix10_7?.label ?? "—",
      fix10: fix10_7 ? formatUsd(fix10_7.price) : "—",
      unl30Name: unl30?.name ?? "—",
      unl30: unl30 ? formatUsd(unl30.price) : "—",
      fix20_30: fix20_30 ? formatUsd(fix20_30.price) : "—",
      simbyeFull: "14 GB",
    },
    tripRows: [3, 5, 7, 10, 15, 30].map((d) => {
      const unl = unlimitedPlansAt(d)[0] ?? null;
      return {
        days: d,
        unl: unl ? `${unl.name} — ${formatUsd(unl.price)}` : "—",
        unlPerDay: unl ? formatUsd(unl.price / d) : "—",
        fixed10: cheapestFixedCovering(d, 10),
        fixed20: cheapestFixedCovering(d, 20),
      };
    }),
    jw7Usd: `US$${jw7.usd.toFixed(2)}`,
    jw15Usd: `US$${jw15.usd.toFixed(2)}`,
    jwPerDay: `US$${(jw7.usd / 7).toFixed(2)} / US$${(jw15.usd / 15).toFixed(2)}`,
    jw7Yen: `¥${jw7.yen.toLocaleString("en-US")}`,
  };
}
export type Figures = ReturnType<typeof figures>;

/** The English answer table's rows, in its order. */
export type RowKey = "simbye" | "klook" | "sakura" | "ubigi" | "holafly" | "airalo" | "esimgo" | "japanwireless";
const ROW_ORDER: RowKey[] = ["simbye", "klook", "sakura", "ubigi", "holafly", "airalo", "esimgo", "japanwireless"];
const FEED_ID: Partial<Record<RowKey, EsimProviderId>> = { simbye: "simbye", sakura: "sakura", holafly: "holafly", airalo: "airalo", esimgo: "esimgo" };
type RowCopy = { name: string; full: string; after: string; hotspot: string; network: string; buyLabel: string; prices?: [string, string]; perDay?: string };

type PickKey = "simbye" | "klook" | "airalo" | "esimgo" | "holafly" | "sakura";
const PICK_ORDER: PickKey[] = ["simbye", "klook", "airalo", "esimgo", "holafly", "sakura"];
const PICK_BADGE: Record<PickKey, "pickBadgeGreen" | "pickBadgeBlue" | "pickBadgeOrange"> = {
  simbye: "pickBadgeGreen",
  klook: "pickBadgeGreen",
  airalo: "pickBadgeBlue",
  esimgo: "pickBadgeBlue",
  holafly: "pickBadgeOrange",
  sakura: "pickBadgeOrange",
};
type PickCopy = { name: string; badge: string; summary: string; bestFor: string; pros: string[]; cons: string[]; cta: string; note?: string };

/** The after-the-limit table's rows, lowest daily allowance first, and their 7-day full-speed totals. */
const AFTER_ORDER: RowKey[] = ["esimgo", "simbye", "airalo", "klook", "ubigi", "holafly", "sakura", "japanwireless"];
const WEEK_GB: Partial<Record<RowKey, string>> = { esimgo: "7 GB", simbye: "14 GB", airalo: "21 GB", klook: "70 GB" };

const USAGE_CLASS = ["bad", "warn", "good", "good", "good"] as const;
const USAGE_NUMBERS = [
  ["~50 MB", "~350 MB"],
  ["~20 MB", "~140 MB"],
  ["~150 MB", "~1 GB"],
  ["~300 MB", "~2 GB"],
  ["~450 MB", "~3 GB"],
  ["~1,200 MB", "~8 GB"],
];

export type EsimUnlimitedCopy = {
  title: string;
  h1Lead: string;
  h1Sub: string;
  desc: string;
  crumbs: { best: string; current: string };
  eyebrow: (updated: string) => string;
  heroSubtitle: string;
  badges: string[];
  /** The English page's custom verdict lead, shown above the translated verdict box. */
  verdictLead: ReactNode;
  answer: [ReactNode, ReactNode];
  ctaSimbye7: string;
  ctaSimbyePerDay: string;
  ctaSimbye: string;
  ctaKlook: string;
  bookingLead: string;
  altLinks: { or: string; airalo: string; best: string; note: string };
  simbyeOffer: { label: string; text: string; cta: string };
  /** "Last checked … (what; prices …). Official pages:" pieces for the note under each table. */
  src: { last: string; detail: (what: string) => string; official: string; klook: string; labels: string[]; end: string };
  truly: {
    label: string;
    h2: string;
    intro: ReactNode;
    headers: string[];
    pick: ReactNode;
    rows: Record<RowKey, RowCopy>;
    sources: string;
    jwCta: string;
    jwNote: ReactNode;
    perDayNote: ReactNode;
    moreNote: ReactNode;
    linksNote: ReactNode;
    alsoKlookLabel: string;
    alsoKlook: string;
  };
  price: {
    label: string;
    h2: string;
    paras: [ReactNode, ReactNode, ReactNode];
    hotspotH2: string;
    hotspot: ReactNode;
    vsH2: string;
    vs: string;
    networkH2: string;
    network: string;
    lastChecked: string;
  };
  /** "What happens after the daily high-speed limit?" — H2, answer and table (jtk-20261223-R02). */
  afterLimit: {
    h2: string;
    intro: ReactNode;
    headers: [string, string, string, string, string];
    bottom: string;
    /** Plan name, full-speed and after-the-limit cells reuse truly.rows; these fill the other two. */
    noCap: string;
    no7Day: string;
    notStated: string;
    works: { airalo: string; ubigi: string };
    sources: string;
  };
  /** Official data-use figures (Netflix, Sakura Mobile) against the daily allowances (jtk-20261223-R02). */
  usage: {
    h3: string;
    intro: string;
    headers: [string, string, string, string];
    bottom: string;
    rows: { use: string; figure: string; day: string; fits: string }[];
    official: string;
    labels: [string, string];
    note: string;
  };
  need: {
    label: string;
    h2: string;
    intro: ReactNode;
    headers: [string, string, string, string];
    bottom: string;
    rows: { dailyUse: string; who: string; verdict: string; buy: string }[];
    sources: string;
    activityIntro: string;
    activityHeaders: [string, string, string];
    activities: string[];
    after: ReactNode;
  };
  picks: { label: string; h2: string; bestFor: string; pros: string; cons: string; items: Record<PickKey, PickCopy> };
  compare: {
    label: string;
    h2: string;
    headers: [string, string, string, string, string];
    rows: { feature: string; holafly: string; simbye: string; sakura: string; airalo: string }[];
    sources: string;
  };
  cost: {
    label: string;
    h2: string;
    intro: string;
    headers: [string, string, string, string, string];
    bottom: string;
    sources: string;
    simbyeCta: string;
    ruleIntro: string;
    ruleHeaders: [string, string, string];
    rules: { usage: string; rec: string; reason: string }[];
    ruleSources: string;
    after: string;
  };
  holafly: { label: string; h2: string; paras: [ReactNode, ReactNode, ReactNode, ReactNode] };
  who: { label: string; h2: string; items: { title: string; desc: string }[] };
  extra: ReactNode;
  students: ReactNode;
  faq: { heading?: string; items: FaqItem[] };
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string };
  /** JSON-LD Product description for the Simbye offer, as on the English page. */
  productDesc: string;
};

const whoIcons = [
  <svg key="video" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>,
  <svg key="work" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>,
  <svg key="upload" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>,
];

export default function EsimUnlimitedIntl({
  locale,
  makeCopy,
  updated,
}: {
  locale: TranslatedLocale;
  makeCopy: (f: Figures) => EsimUnlimitedCopy;
  updated: PageUpdated;
}) {
  const f = figures(locale);
  const copy = makeCopy(f);
  const route = `${LOCALE_PREFIX[locale]}/guides/esim/japan-esim-unlimited`;
  const bestRoute = `${LOCALE_PREFIX[locale]}/guides/esim/best-esim-japan`;
  const updatedLabel = monthLabel(updated.iso, locale);
  const klookUrl = klookFor(klookEsim.url, locale);
  const simbyeUrl = getProvider("simbye").affiliateUrl;
  const airaloUrl = getProvider("airalo").affiliateUrl;
  const trail: Crumb[] = [...TRAIL_BASE[locale], { href: bestRoute, label: copy.crumbs.best }, { label: copy.crumbs.current }];
  const h1 = `${copy.h1Lead} ${copy.h1Sub}`;
  const simbyeUnlPlan = cheapestUnlimited("simbye", 7);
  const simbyeUnlPlans = plansFor("simbye").filter((p) => p.unlimited);

  const buyHref: Record<RowKey, string> = {
    simbye: simbyeUrl,
    klook: klookUrl,
    sakura: SAKURA_AFFILIATE,
    ubigi: UBIGI_URL,
    holafly: airaloUrl,
    airalo: airaloUrl,
    esimgo: getProvider("esimgo").affiliateUrl,
    japanwireless: JW_ESIM_PLANS_URL,
  };
  const pickHref: Record<PickKey, string> = {
    simbye: simbyeUrl,
    klook: klookUrl,
    airalo: airaloUrl,
    esimgo: getProvider("esimgo").affiliateUrl,
    holafly: airaloUrl,
    sakura: SAKURA_AFFILIATE,
  };

  const SourcesLine = ({ what }: { what: string }) => (
    <p className={styles.bodyText} style={noteStyle}>
      <strong>
        {copy.src.last}: {f.termsIso}
      </strong>{" "}
      {copy.src.detail(what)} {copy.src.official}{" "}
      <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)" }}>
        {copy.src.klook}
      </KlookLink>
      {copy.src.labels.map((label, i) => (
        <span key={SOURCE_HREFS[i]}>
          {", "}
          <a href={SOURCE_HREFS[i]} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
            {label}
          </a>
        </span>
      ))}
      {copy.src.end}
    </p>
  );

  const simbyeBtn = (label: string, placement?: string) => (
    <a href={simbyeUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener" data-placement={placement}>
      {label}
    </a>
  );
  const klookBtn = (
    <KlookLink href={klookUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
      {copy.ctaKlook}
    </KlookLink>
  );
  /** Simbye (first), Klook eSIM and Japan Wireless eSIM with the JTK10 note, under a comparison table. */
  const unlimitedCtas = (placement: string) => (
    <>
      <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement={placement}>
        {simbyeBtn(copy.ctaSimbye7)}
        {klookBtn}
        <a href={JW_ESIM_PLANS_URL} className={styles.pickCta} target="_blank" rel={JW_REL}>
          {copy.truly.jwCta}
        </a>
      </div>
      <JwCouponNote locale={locale} product="esim" />
    </>
  );

  return (
    <>
      <Head>
        {seoTags({ route, title: copy.title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq.items) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: h1, description: copy.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        {simbyeUnlPlan && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: productOfferJsonLd({
                route,
                name: "Simbye Japan Unlimited eSIM",
                description: copy.productDesc,
                brand: "Simbye",
                currency: "USD",
                lowPrice: simbyeUnlPlan.priceUsd,
                highPrice: Math.max(...simbyeUnlPlans.map((p) => p.priceUsd)),
                offerCount: simbyeUnlPlans.length,
              }),
            }}
          />
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow(updatedLabel)}</p>
          <h1 className={styles.heroTitle}>
            {copy.h1Lead} <br />
            {copy.h1Sub}
          </h1>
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
        <Disclosure />

        <p className={styles.bodyText}>{copy.verdictLead}</p>
        <EsimVerdictBox route={route} locale={locale} />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.answer[0]}</p>
          <p className={styles.bodyText}>{copy.answer[1]}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="unlimited-answer">
            {klookBtn}
            {simbyeBtn(copy.ctaSimbye7)}
          </div>
        </section>

        <BookingEsimCard lead={copy.bookingLead} />

        <SimbyeOffer copy={copy.simbyeOffer} formatPlan={(name) => name.replace(/(\d+) days?/, (_, n: string) => f.days(n))} />
        <div data-placement="esim-page-answer">
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
            {copy.altLinks.or}{" "}
            <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              {copy.ctaKlook}
            </KlookLink>{" "}
            ·{" "}
            <a href={airaloUrl} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
              {copy.altLinks.airalo}
            </a>{" "}
            ·{" "}
            <Link href={bestRoute} style={linkStyle}>
              {copy.altLinks.best}
            </Link>
            <br />
            {copy.altLinks.note}
          </p>
        </div>

        <EsimCtaTop />

        {/* Answer table: price by trip length, then what each "unlimited" slows to. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.truly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.truly.h2}</h2>
          <p className={styles.bodyText}>{copy.truly.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.truly.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      {copy.truly.pick}
                      <div className={styles.pickCtaRow} style={{ marginTop: "0.6rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="unlimited-table-verdict">
                        {simbyeBtn(copy.ctaSimbye7)}
                        {klookBtn}
                      </div>
                    </td>
                  </tr>
                  {ROW_ORDER.map((key) => {
                    const row = copy.truly.rows[key];
                    const id = FEED_ID[key];
                    return (
                      <tr key={key}>
                        <td className={styles.tdProvider} style={{ minWidth: "150px" }}>{row.name}</td>
                        {[7, 15].map((d, i) => (
                          <td key={d} className={styles.tdPrice}>
                            {id ? f.unlimitedAt(id, d) : row.prices?.[i] ?? "—"}
                          </td>
                        ))}
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "110px" }}>
                          {id ? `${f.perDayAt(id, 7)} / ${f.perDayAt(id, 15)}` : row.perDay ?? "—"}
                        </td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "130px" }}>{row.network}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "130px" }}>{row.full}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "120px" }}>{row.after}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "130px" }}>{row.hotspot}</td>
                        <td style={{ fontSize: "0.82rem", minWidth: "120px" }}>
                          {key === "klook" ? (
                            <KlookLink href={buyHref[key]} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                              {row.buyLabel}
                            </KlookLink>
                          ) : (
                            <a
                              href={buyHref[key]}
                              target="_blank"
                              rel={key === "japanwireless" ? JW_REL : key === "ubigi" ? "noopener noreferrer nofollow" : "sponsored nofollow noopener"}
                              style={linkStyle}
                            >
                              {row.buyLabel}
                            </a>
                          )}
                          {key === "japanwireless" && <JwCouponNote locale={locale} product="esim" inline />}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.truly.sources} />
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="unlimited-table-below">
            {simbyeBtn(copy.ctaSimbyePerDay)}
            {klookBtn}
            <a href={JW_ESIM_PLANS_URL} className={styles.pickCta} target="_blank" rel={JW_REL}>
              {copy.truly.jwCta}
            </a>
          </div>
          <JwCouponNote locale={locale} product="esim" />
          <p className={styles.bodyText} style={noteStyle}>{copy.truly.jwNote}</p>
          <p className={styles.bodyText} style={noteStyle}>{copy.truly.perDayNote}</p>
          <p className={styles.bodyText} style={noteStyle}>{copy.truly.moreNote}</p>
          <p className={styles.bodyText} style={noteStyle}>{copy.truly.linksNote}</p>
          <div className={styles.pickTarget} style={{ marginTop: "1.25rem", flexWrap: "wrap", gap: "0.6rem" }}>
            <span className={styles.pickTargetLabel}>{copy.truly.alsoKlookLabel}</span>
            <span>
              {copy.truly.alsoKlook}{" "}
              <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={{ ...linkStyle, whiteSpace: "nowrap" }}>
                {copy.ctaKlook}
              </KlookLink>
            </span>
          </div>
        </section>

        {/* Price per day and fair use. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.price.label}</span>
          <h2 className={styles.sectionTitle}>{copy.price.h2}</h2>
          <p className={styles.bodyText}>{copy.price.paras[0]}</p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>
            {copy.afterLimit.h2}
          </h2>
          <p className={styles.bodyText}>{copy.afterLimit.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.afterLimit.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      {copy.afterLimit.bottom}
                    </td>
                  </tr>
                  {AFTER_ORDER.map((key) => {
                    const row = copy.truly.rows[key];
                    const week = WEEK_GB[key] ?? (key === "ubigi" ? copy.afterLimit.no7Day : copy.afterLimit.noCap);
                    const works =
                      key === "airalo" ? copy.afterLimit.works.airalo : key === "ubigi" ? copy.afterLimit.works.ubigi : key === "sakura" || key === "japanwireless" ? "—" : copy.afterLimit.notStated;
                    return (
                      <tr key={key}>
                        <td className={styles.tdProvider} style={{ minWidth: "150px" }}>{row.name}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "130px" }}>{row.full}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "130px" }}>{row.after}</td>
                        <td className={styles.tdPrice}>{week}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "160px" }}>{works}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.afterLimit.sources} />
          {unlimitedCtas("unlimited-after-limit")}
          {copy.price.paras.slice(1).map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>
            {copy.price.hotspotH2}
          </h2>
          <p className={styles.bodyText}>{copy.price.hotspot}</p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>
            {copy.price.vsH2}
          </h2>
          <p className={styles.bodyText}>{copy.price.vs}</p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>
            {copy.price.networkH2}
          </h2>
          <p className={styles.bodyText}>{copy.price.network}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            {copy.price.lastChecked}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap", gap: "0.6rem" }}>
            {simbyeBtn(copy.ctaSimbye)}
            {klookBtn}
          </div>
        </section>

        {/* Who needs unlimited, by daily use. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.need.label}</span>
          <h2 className={styles.sectionTitle}>{copy.need.h2}</h2>
          <p className={styles.bodyText}>{copy.need.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.need.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      {copy.need.bottom}
                    </td>
                  </tr>
                  {copy.need.rows.map((row, i) => (
                    <tr key={row.dailyUse}>
                      <td className={styles.ftFeature}>{row.dailyUse}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.who}</td>
                      <td>
                        <span
                          className={USAGE_CLASS[i] === "good" ? styles.ftWinnerEsim : styles.ftWinnerSim}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.3rem",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            padding: "0.15rem 0.55rem",
                            borderRadius: "var(--radius-sm)",
                            background: USAGE_CLASS[i] === "warn" ? "var(--paper-deep)" : undefined,
                            color: USAGE_CLASS[i] === "warn" ? "var(--text)" : undefined,
                          }}
                        >
                          {row.verdict}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.buy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.need.sources} />
          <h3 className={styles.bodyText} style={{ marginTop: "1.5rem", fontWeight: 700, fontSize: "1.05rem" }}>
            {copy.usage.h3}
          </h3>
          <p className={styles.bodyText}>{copy.usage.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.usage.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      {copy.usage.bottom}
                    </td>
                  </tr>
                  {copy.usage.rows.map((row) => (
                    <tr key={row.use}>
                      <td className={styles.tdProvider}>{row.use}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.figure}</td>
                      <td className={styles.tdPrice}>{row.day}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.fits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>
              {copy.src.last}: {f.termsIso}
            </strong>
            . {copy.usage.official}{" "}
            <a href={NETFLIX_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              {copy.usage.labels[0]}
            </a>
            ,{" "}
            <a href={SAKURA_GUIDE_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              {copy.usage.labels[1]}
            </a>
            . {copy.usage.note}
          </p>
          {unlimitedCtas("unlimited-official-use")}
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            {copy.need.activityIntro}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.need.activityHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.need.activities.map((activity, i) => (
                    <tr key={activity}>
                      <td className={styles.tdProvider}>{activity}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{USAGE_NUMBERS[i][0]}</td>
                      <td className={styles.tdPrice}>{USAGE_NUMBERS[i][1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {copy.need.after}
          </p>
        </section>

        {/* The unlimited eSIMs, ranked. */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>{copy.picks.label}</span>
          <h2 className={styles.sectionTitle}>{copy.picks.h2}</h2>
          <div className={styles.picksList}>
            {PICK_ORDER.map((key, i) => {
              const pick = copy.picks.items[key];
              return (
                <div key={key} className={styles.pickCard}>
                  <div className={styles.pickCardHeader}>
                    <div className={styles.pickRank}>
                      <span className={styles.pickNumber}>{i + 1}</span>
                      <div className={styles.pickMeta}>
                        <span className={`${styles.pickBadge} ${styles[PICK_BADGE[key]]}`}>{pick.badge}</span>
                        <span className={styles.pickName}>{pick.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.pickCardBody}>
                    <p className={styles.pickSummary}>{pick.summary}</p>
                    <div className={styles.pickTarget}>
                      <span className={styles.pickTargetLabel}>{copy.picks.bestFor}</span>
                      <span>{pick.bestFor}</span>
                    </div>
                    <div className={styles.pickGrid}>
                      <div className={styles.pickPros}>
                        <p className={styles.pickListLabel}>{copy.picks.pros}</p>
                        <ul className={styles.pickList}>
                          {pick.pros.map((p) => (
                            <li key={p}>
                              <span className={styles.proIcon}>+</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={styles.pickCons}>
                        <p className={styles.pickListLabel}>{copy.picks.cons}</p>
                        <ul className={styles.pickList}>
                          {pick.cons.map((c) => (
                            <li key={c}>
                              <span className={styles.conIcon}>−</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className={styles.pickCtaRow}>
                      {key === "klook" ? (
                        <KlookLink href={pickHref[key]} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
                          {pick.cta}
                        </KlookLink>
                      ) : (
                        <a
                          href={pickHref[key]}
                          className={styles.pickCta}
                          target="_blank"
                          rel={key === "holafly" ? "sponsored nofollow noopener" : "noopener noreferrer nofollow"}
                        >
                          {pick.cta}
                        </a>
                      )}
                    </div>
                    {pick.note && <p style={altNoteStyle}>{pick.note}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Unlimited vs a large fixed plan, side by side. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.compare.label}</span>
          <h2 className={styles.sectionTitle}>{copy.compare.h2}</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.compare.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.compare.rows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.holafly}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.simbye}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.sakura}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.airalo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.compare.sources} />
        </section>

        <SimbyeOffer copy={copy.simbyeOffer} formatPlan={(name) => name.replace(/(\d+) days?/, (_, n: string) => f.days(n))} />

        {/* Unlimited or a large fixed plan: cost by trip length, then the rule of thumb. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.cost.label}</span>
          <h2 className={styles.sectionTitle}>{copy.cost.h2}</h2>
          <p className={styles.bodyText}>{copy.cost.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.cost.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={5} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      {copy.cost.bottom}
                    </td>
                  </tr>
                  {f.tripRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.ftFeature}>{f.days(String(row.days))}</td>
                      <td className={styles.tdPrice}>{row.unl}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.unlPerDay}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.fixed10}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.fixed20}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.cost.sources} />
          {unlimitedCtas("unlimited-vs-20gb")}
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            {copy.cost.ruleIntro}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.cost.ruleHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.cost.rules.map((row) => (
                    <tr key={row.usage}>
                      <td className={styles.ftFeature}>{row.usage}</td>
                      <td className={styles.ftEsim}>{row.rec}</td>
                      <td className={styles.tdNetwork}>{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourcesLine what={copy.cost.ruleSources} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {copy.cost.after}
          </p>
        </section>

        {/* Is Holafly really unlimited. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.holafly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.holafly.h2}</h2>
          {copy.holafly.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        {/* Who should get unlimited. */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>{copy.who.label}</span>
          <h2 className={styles.sectionTitle}>{copy.who.h2}</h2>
          <div className={styles.whoForGrid}>
            {copy.who.items.map((item, i) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{whoIcons[i]}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.extra}</p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.students}</p>
        </section>

        <FaqList items={copy.faq.items} heading={copy.faq.heading} />

        <Related items={copy.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{copy.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{copy.banner.desc}</p>
            <Link href={bestRoute} className={styles.ctaBannerBtn}>
              {copy.banner.cta}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
