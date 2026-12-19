import JwCouponNote from "./JwCouponNote";
import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import tools from "../styles/Tools.module.css";
import KlookLink from "./KlookLink";
import SimbyeOffer from "./SimbyeOffer";
import EsimUseCaseTable from "./EsimUseCaseTable";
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
import { esimPicksCopy } from "../lib/esim-picks-copy";
import { pickRows, pickSellerHref } from "../lib/esim-picks";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import {
  cheapestUnlimited,
  cheapestWithGb,
  findPlansForTrip,
  formatUsd,
  getProvider,
  latestCheckedAt,
  priceFrom,
  siteCheapest,
  type EsimPlan,
  type EsimProviderId,
} from "../lib/esim-prices";
import { JW_ESIM_5G_FIXED, JW_ESIM_PLANS_URL, JW_ESIM_RECHECKED, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../lib/japan-wireless";
import { JSONLD_LANG, LOCALE_PREFIX, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd, itemListJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/esim/best-esim-japan-reddit (task jtk-20261220-TR02).
 *
 * The four translations carry the English page's sections, tables, figures, check dates,
 * sources and partner buttons in the same order, so the layout and every computed figure live
 * here once and each pages/<locale>/guides/esim/best-esim-japan-reddit.tsx holds only its own
 * words (RedditCopy, built from `RedditFigures`). Every price is computed from
 * data/esim-prices.json exactly as on the English page; Saily and Ubigi are the English page's
 * read of 12 Dec 2026 (R02), Japan Wireless is lib/japan-wireless.ts. Nothing is quoted from
 * Reddit: the English page summarises recurring advice and links to live Reddit searches, and the
 * editions translate that summary only.
 *
 * Partner links are the English page's: the Simbye / Airalo / eSIM Go / Sakura Mobile feed
 * affiliate URLs, Japan Wireless with JW_REL, Airalo in place of Holafly, official pages for
 * Saily, Ubigi and the price sources. Klook eSIM goes onto the edition's Klook locale path with
 * klookFor(); the spare ad-id list was empty on 19 Dec 2026, so the editions publish on the
 * ?aid=119070 fallback.
 */

const SLUG = "/guides/esim/best-esim-japan-reddit";

// The English page's constants (R02, 12 Dec 2026), unchanged.
const R02_CHECKED_ISO = "2026-12-12";
const SAILY = { url: "https://saily.com/esim-japan/", gb1d7: 3.99, unl7: 26.99 };
const UBIGI = {
  url: "https://cellulardata.ubigi.com/esim-japan/",
  rulePage: "https://cellulardata.ubigi.com/rates-and-coverage/japan-data-plans/japan-unlimited-8-days/",
  gb10d7: 14,
  unl8: 25,
};
/** The other dates the English page prints, as ISO. */
const SPEC_ISO = "2026-10-22";
const SIMBYE_SPEC_ISO = "2026-11-05";
const AIRALO_NET_ISO = "2026-11-01";
const SPEED_RULES_ISO = "2026-12-07";
const KLOOK_SPECS_ISO = "2026-11-06"; // klookEsim.specsCheckedAt, "6 Nov 2026"
const PICKED_CHECKED_ISO = "2026-12-04";

const usd2 = (n: number) => `$${n.toFixed(2)}`;
const PROVIDERS: EsimProviderId[] = ["simbye", "airalo", "holafly", "esimgo", "sakura"];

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
/** Between two prices in one cell ("$1.99 (1 GB) · unlimited $19.99" on the English page). */
const CELL_SEP: Record<TranslatedLocale, string> = { ko: " · ", "zh-tw": "；", "zh-cn": "；", th: " / " };
/** Between the items of a list of names. */
export const LIST_SEP: Record<TranslatedLocale, string> = { ko: ", ", "zh-tw": "、", "zh-cn": "、", th: ", " };
const LIST_END: Record<TranslatedLocale, string> = { ko: ".", "zh-tw": "。", "zh-cn": "。", th: "" };

type Priced = { name: string; size: string; price: string };

/** Every figure the English page prints, computed the same way, with plan names in the edition's words. */
export function redditFigures(locale: TranslatedLocale) {
  const days = DAYS[locale];
  const unlWord = UNLIMITED_WORD[locale];
  const planName = (name: string) => name.replace(/^Unlimited/, unlWord).replace(/(\d+) days?$/, (_, n: string) => days(n));
  const sizeOf = (name: string) => planName(name.replace(/ \/ \d+ days?$/, ""));
  const network = (id: EsimProviderId) => {
    if (id === "sakura") return SAKURA_NET[locale];
    return getProvider(id).network.replace(/\s*\(\+(\d+) others?\)/, (_, n: string) => OTHERS[locale](n));
  };
  const planAt = (id: EsimProviderId, d: number, unlimited: boolean): EsimPlan | null => {
    const plans = getProvider(id).plans.filter((p) => p.days === d && p.unlimited === unlimited);
    return plans.length ? plans.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
  };
  const priced = (p: EsimPlan | null): Priced | null =>
    p ? { name: planName(p.name), size: sizeOf(p.name), price: formatUsd(p.priceUsd) } : null;
  const priceCell = (id: EsimProviderId, d: number) => {
    const small = planAt(id, d, false);
    const unl = planAt(id, d, true);
    const parts: string[] = [];
    if (small) parts.push(`${formatUsd(small.priceUsd)} (${sizeOf(small.name)})`);
    if (unl) parts.push(`${unlWord} ${formatUsd(unl.priceUsd)}`);
    return parts.length ? parts.join(CELL_SEP[locale]) : "—";
  };
  const cheapestUnlimitedAcross = (d: number) => {
    let best: { provider: string; plan: EsimPlan } | null = null;
    for (const id of PROVIDERS) {
      const plan = cheapestUnlimited(id, d);
      if (plan && (!best || plan.priceUsd < best.plan.priceUsd)) best = { provider: getProvider(id).name, plan };
    }
    return best ? { provider: best.provider, name: planName(best.plan.name), price: formatUsd(best.plan.priceUsd) } : null;
  };
  const allowanceFor = (d: number, gb: number) => {
    const p = findPlansForTrip(d, gb).find((x) => !x.unlimited);
    return p ? { provider: p.provider, name: planName(p.name), price: formatUsd(p.priceUsd) } : null;
  };
  const simbye7 = planAt("simbye", 7, false);
  const simbye7Unl = planAt("simbye", 7, true);
  const simbyeCheapestWeek = (["airalo", "esimgo", "holafly", "sakura"] as EsimProviderId[]).every((id) => {
    const a = planAt(id, 7, false);
    const u = planAt(id, 7, true);
    return (!a || !simbye7 || simbye7.priceUsd <= a.priceUsd) && (!u || !simbye7Unl || simbye7Unl.priceUsd <= u.priceUsd);
  });
  const unlFrom = (id: EsimProviderId) => {
    const p = cheapestUnlimited(id);
    return p ? `${formatUsd(p.priceUsd)} (${planName(p.name)})` : "—";
  };
  const oneGbAndUnlimited = (id: EsimProviderId) => {
    const gb = cheapestWithGb(id, 1);
    const unl = cheapestUnlimited(id);
    return {
      gb: gb ? formatUsd(gb.priceUsd) : null,
      unl: unl ? formatUsd(unl.priceUsd) : null,
      unlDays: unl ? planName(unl.name.replace(/^Unlimited \/ /, "")) : null,
    };
  };
  const oneGb = (["simbye", "esimgo", "airalo"] as EsimProviderId[])
    .map((id) => ({ name: getProvider(id).name, plan: cheapestWithGb(id, 1) }))
    .filter((x): x is { name: string; plan: EsimPlan } => x.plan !== null)
    .sort((a, b) => a.plan.priceUsd - b.plan.priceUsd)
    .map((x) => ({ name: x.name, price: formatUsd(x.plan.priceUsd) }));
  const cheapestPlanOf = (id: EsimProviderId) => {
    const p = getProvider(id).plans.reduce<EsimPlan | null>((a, b) => (!a || b.priceUsd < a.priceUsd ? b : a), null);
    return p ? `${formatUsd(p.priceUsd)} / ${planName(p.name)}` : "—";
  };
  const site = siteCheapest();
  const latest = (latestCheckedAt() ?? "").slice(0, 10);
  const jw7 = jwEsim5g(7);
  const jw7Fixed = JW_ESIM_5G_FIXED.find((p) => p.days === 7) ?? null;
  const unlWeek = (id: EsimProviderId) => {
    const p = planAt(id, 7, true);
    return p ? formatUsd(p.priceUsd) : null;
  };
  const d = (iso: string) => dateLabel(iso, locale);
  return {
    locale,
    days,
    planName,
    network,
    priceCell,
    sep: LIST_SEP[locale],
    unlWord,
    from: (id: EsimProviderId) => priceFrom(id),
    /** "$1.99 / 1 GB / 7 days" — English priceFromLabel in the edition's words. */
    fromLabel: cheapestPlanOf,
    /** "$19.99 (Unlimited / 7 days)" — English unlimitedFromLabel in the edition's words. */
    unlFrom,
    simbyeCheapestWeek,
    simbye7: priced(simbye7),
    simbye7Unl: simbye7Unl ? formatUsd(simbye7Unl.priceUsd) : null,
    airalo7: priced(planAt("airalo", 7, false)),
    airalo7Unl: unlWeek("airalo"),
    esimgo7: priced(planAt("esimgo", 7, false)),
    holafly7Unl: unlWeek("holafly"),
    sakura7Unl: unlWeek("sakura"),
    weekUnlimited: cheapestUnlimitedAcross(7),
    siteCheapest: site ? { provider: site.provider, name: planName(site.name), price: formatUsd(site.priceUsd) } : null,
    oneGb,
    oneGbAndUnlimited,
    trips: [
      { days: 7, gb: 7, allowance: allowanceFor(7, 7), unlimited: cheapestUnlimitedAcross(7) },
      { days: 14, gb: 14, allowance: allowanceFor(14, 14), unlimited: cheapestUnlimitedAcross(14) },
      { days: 30, gb: 30, allowance: allowanceFor(30, 30), unlimited: cheapestUnlimitedAcross(30) },
    ],
    jw7: jw7 ? usd2(jw7.usd) : null,
    jw7Fixed: jw7Fixed ? { price: usd2(jw7Fixed.usd), gb: jw7Fixed.gb } : null,
    saily: { gb1d7: usd2(SAILY.gb1d7), unl7: usd2(SAILY.unl7) },
    ubigi: { gb10d7: usd2(UBIGI.gb10d7), unl8: usd2(UBIGI.unl8) },
    dates: {
      prices: latest ? d(latest) : d(PICKED_CHECKED_ISO),
      r02: d(R02_CHECKED_ISO),
      jw: d(JW_ESIM_RECHECKED),
      klook: d(KLOOK_SPECS_ISO),
      spec: d(SPEC_ISO),
      simbyeSpec: d(SIMBYE_SPEC_ISO),
      airaloNet: d(AIRALO_NET_ISO),
      speed: d(SPEED_RULES_ISO),
    },
  };
}
export type RedditFigures = ReturnType<typeof redditFigures>;

/** Ready-made links the copy can drop into its sentences. */
export function inlineLink(href: string, text: ReactNode) {
  return (
    <Link href={href} className={tools.inlineLink}>
      {text}
    </Link>
  );
}
function ext(href: string, text: ReactNode, rel = "nofollow noopener noreferrer") {
  return (
    <a href={href} target="_blank" rel={rel} className={tools.inlineLink}>
      {text}
    </a>
  );
}
/** Official-page links the source notes use, labelled with the provider's (English) name. */
export function sourceLinks(locale: TranslatedLocale) {
  const src = (id: EsimProviderId, label?: string) => ext(getProvider(id).sourceUrl, label ?? getProvider(id).name);
  const join = (ids: EsimProviderId[]) =>
    ids.map((id, i) => (
      <span key={id}>
        {src(id)}
        {i < ids.length - 1 ? LIST_SEP[locale] : ""}
      </span>
    ));
  return {
    src,
    join,
    saily: (text: ReactNode) => ext(SAILY.url, text),
    ubigi: (text: ReactNode) => ext(UBIGI.url, text),
    ubigiRule: (text: ReactNode) => ext(UBIGI.rulePage, text),
    jw: (text: ReactNode) => ext(JW_ESIM_SRC, text),
    klook: (text: ReactNode) => (
      <KlookLink href={klookFor(klookEsim.url, locale)} target="_blank" rel={KLOOK_REL} className={tools.inlineLink}>
        {text}
      </KlookLink>
    ),
    /** The 7/15-day table's source list: the five feed providers, sponsored rel as on the English page. */
    shortlist: (["simbye", "airalo", "esimgo", "holafly", "sakura"] as EsimProviderId[]).map((id, i, all) => (
      <span key={id}>
        {ext(getProvider(id).sourceUrl, getProvider(id).name, "sponsored nofollow noopener noreferrer")}
        {i < all.length - 1 ? LIST_SEP[locale] : LIST_END[locale]}
      </span>
    )),
  };
}
export type SourceLinks = ReturnType<typeof sourceLinks>;

type Para = ReactNode;
/** Rows of the Reddit-picks table, in the English order. */
export type PickKey = "simbye" | "klook" | "japanwireless" | "sakura" | "airalo" | "ubigi" | "saily" | "holafly";
const PICK_ORDER: PickKey[] = ["simbye", "klook", "japanwireless", "sakura", "airalo", "ubigi", "saily", "holafly"];
/** Rows of the 7/15-day table (Klook is inserted after the first). */
type TableId = "simbye" | "airalo" | "esimgo" | "holafly" | "sakura";
const TABLE_ORDER: TableId[] = ["simbye", "airalo", "esimgo", "holafly", "sakura"];
/** Rows of the "truly unlimited" table, in the English order. */
type UnlKey = "japanwireless" | "holafly" | "sakura" | "klook" | "saily" | "ubigi" | "airalo" | "simbye";
const UNL_ORDER: UnlKey[] = ["japanwireless", "holafly", "sakura", "klook", "saily", "ubigi", "airalo", "simbye"];
type SpecKey = "airalo" | "holafly" | "esimgo" | "sakura" | "simbye" | "klook";
const SPEC_ORDER: SpecKey[] = ["airalo", "holafly", "esimgo", "sakura", "simbye", "klook"];
type CompareId = "airalo" | "holafly" | "esimgo" | "sakura" | "simbye";
const COMPARE_ORDER: CompareId[] = ["airalo", "holafly", "esimgo", "sakura", "simbye"];
/** The English page's live Reddit searches, in order; each edition labels them. */
const REDDIT_SEARCHES = [
  "https://www.reddit.com/r/JapanTravelTips/search/?q=esim&restrict_sr=1&sort=top",
  "https://www.reddit.com/r/JapanTravel/search/?q=esim&restrict_sr=1&sort=top",
  "https://www.reddit.com/r/JapanTravel/search/?q=pocket%20wifi%20esim&restrict_sr=1&sort=top",
  "https://www.reddit.com/r/eSIM/search/?q=japan&restrict_sr=1&sort=top",
];

export type RedditCopy = {
  title: string;
  desc: string;
  h1: string;
  crumbs: { best: string; current: string };
  itemList: { name: string; description: string };
  eyebrow: (updated: string) => string;
  heroSubtitle: Para;
  badges: (updated: string) => string[];
  intro: [Para, Para, Para];
  klookCta: string;
  picks: {
    label: string;
    h2: string;
    intro: Para;
    headers: string[];
    rows: Record<PickKey, { name: string; why: string; network?: string; price7?: string; cap: string; watch: string }>;
    note: Para;
    simbyeCta: string;
    jwCta: string;
  };
  week: {
    label: string;
    h2: string;
    intro: Para;
    headers: string[];
    rows: Record<TableId, { label: string; why: string; buy: string; phone: string; tethering: string }>;
    klook: { name: string; network: string; phone: string; tethering: string; why: string; buy: string; priceUnknown: string };
    note: Para;
    simbyeCta: string;
  };
  bookingLead: string;
  truly: {
    label: string;
    h2: string;
    intro: Para;
    headers: string[];
    rows: Record<UnlKey, { name: string; daily: string; after: string; hotspot: string; week?: string }>;
    note: Para;
  };
  phone: { label: string; h2: string; body: Para };
  klookVsAiralo: { label: string; h2: string; body: Para };
  problems: { label: string; h2: string; intro: Para; headers: string[]; rows: { problem: string; cause: string; fix: string }[]; note: Para };
  readIt: { label: string; h2: string; body: Para; searches: string[] };
  drift: { label: string; h2: string; paras: [Para, Para] };
  asked: { label: string; h2: string; items: { q: string; a: Para }[] };
  networks: { label: string; h2: string; intro: Para; cards: { carrier: string; what: string; who: string[] }[]; footnote: Para };
  trips: {
    label: string;
    h2: string;
    intro: Para;
    headers: string[];
    rows: { label: string; use: string }[];
    note: Para;
    after: [Para, Para];
    klookBox: Para;
  };
  choose: {
    label: string;
    h2: string;
    intro: Para;
    headers: string[];
    rows: Record<SpecKey, { provider: string; unlimited: string; tethering: string; phone: string }>;
    paras: [Para, Para, Para, Para];
  };
  device: { label: string; h2: string; intro: Para; steps: { title: string; desc: Para }[]; after: Para };
  airalo: { label: string; h2: string; paras: [Para, Para]; cta: string };
  holafly: { label: string; h2: string; paras: [Para, Para]; cta: string; note: Para };
  esimgo: { label: string; h2: string; paras: [Para, Para]; cta: string };
  simbye: { label: string; h2: string; body: Para; offer: { label: string; text: string; cta: string } };
  claims: { label: string; h2: string; items: { q: string; a: string }[] };
  verdict: { label: string; h2: string; paras: [Para, Para, Para, Para]; airaloCta: string };
  compare: {
    label: string;
    h2: string;
    headers: string[];
    rows: Record<CompareId, { price: string; data: string; verdict: string }>;
    klook: { name: string; data: string; network: string; verdict: string; open: string; priceUnknown: string };
    note: Para;
  };
  faq: { heading?: string; items: FaqItem[] };
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string };
};

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const strongCell = { fontWeight: 700, color: "var(--sumi)" } as const;

function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function EsimRedditIntl({
  locale,
  makeCopy,
  updated,
}: {
  locale: TranslatedLocale;
  makeCopy: (f: RedditFigures, s: SourceLinks) => RedditCopy;
  updated: PageUpdated;
}) {
  const f = redditFigures(locale);
  const s = sourceLinks(locale);
  const copy = makeCopy(f, s);
  const route = `${LOCALE_PREFIX[locale]}${SLUG}`;
  const bestRoute = `${LOCALE_PREFIX[locale]}/guides/esim/best-esim-japan`;
  const updatedLabel = monthLabel(updated.iso, locale);
  const klookUrl = klookFor(klookEsim.url, locale);
  const link = (id: EsimProviderId) => getProvider(id).affiliateUrl;
  const trail: Crumb[] = [...TRAIL_BASE[locale], { href: bestRoute, label: copy.crumbs.best }, { label: copy.crumbs.current }];
  const picksCopy = esimPicksCopy[locale];
  const feedPrice: Partial<Record<PickKey, EsimProviderId>> = { simbye: "simbye", sakura: "sakura", airalo: "airalo", holafly: "holafly" };
  const feedNet: Partial<Record<PickKey, EsimProviderId>> = feedPrice;
  const unlFeedWeek: Partial<Record<UnlKey, string | null>> = {
    holafly: f.holafly7Unl,
    sakura: f.sakura7Unl,
    airalo: f.airalo7Unl,
    simbye: f.simbye7Unl,
    japanwireless: f.jw7,
    saily: f.saily.unl7,
  };
  const klookPrice = copy.week.klook.priceUnknown;

  return (
    <>
      <Head>
        {seoTags({ route, title: copy.title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq.items) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: copy.title, description: copy.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: itemListJsonLd({
              route,
              name: copy.itemList.name,
              description: copy.itemList.description,
              items: pickRows.map(({ id, seller }) => ({
                href: seller === "klook" ? klookUrl : pickSellerHref[seller],
                title: picksCopy.rows[id].need,
              })),
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow(updatedLabel)}</p>
          <h1 className={styles.heroTitle}>{copy.h1}</h1>
          <p className={styles.heroSubtitle}>{copy.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {copy.badges(updatedLabel).map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimVerdictBox route={route} locale={locale} />

        <section className={styles.bodySection}>
          {copy.intro.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        {/* R02: the Reddit summary table — eight providers. */}
        <section className={styles.comparisonSection} id="reddit-picks">
          <span className={styles.sectionLabel}>{copy.picks.label}</span>
          <h2 className={styles.sectionTitle}>{copy.picks.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {copy.picks.intro}
          </p>
          <Table headers={copy.picks.headers}>
            {PICK_ORDER.map((key) => {
              const row = copy.picks.rows[key];
              const id = feedPrice[key];
              const netId = feedNet[key];
              const price = key === "klook" ? klookPrice : id ? f.priceCell(id, 7) : row.price7 ?? "—";
              return (
                <tr key={key}>
                  <td className={styles.tdProvider}>{row.name}</td>
                  <td>{row.why}</td>
                  <td className={styles.tdNetwork}>{netId ? f.network(netId) : row.network}</td>
                  <td className={key === "klook" ? tools.tdMuted : styles.tdPrice}>{price}</td>
                  <td>{row.cap}</td>
                  <td>{row.watch}</td>
                </tr>
              );
            })}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.picks.note}
          </p>
          <a href={link("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener" data-placement="reddit-table1-simbye">
            {copy.picks.simbyeCta}
          </a>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={klookUrl} className={styles.pickCtaInternal} target="_blank" rel={KLOOK_REL}>
              {copy.klookCta}
            </KlookLink>
            <a href={JW_ESIM_PLANS_URL} className={styles.pickCtaInternal} target="_blank" rel={JW_REL} data-placement="reddit-table1-jw">
              {copy.picks.jwCta}
            </a>
          </div>
          <JwCouponNote locale={locale} product="esim" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.week.label}</span>
          <h2 className={styles.sectionTitle}>{copy.week.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {copy.week.intro}
          </p>
          <Table headers={copy.week.headers}>
            {TABLE_ORDER.map((id, i) => {
              const row = copy.week.rows[id];
              const buyHref = id === "holafly" ? link("airalo") : link(id);
              return [
                <tr key={id}>
                  <td className={styles.tdProvider}>{row.label}</td>
                  <td className={styles.tdNetwork}>{f.network(id)}</td>
                  <td className={styles.tdPrice}>{f.priceCell(id, 7)}</td>
                  <td className={styles.tdPrice}>{f.priceCell(id, 15)}</td>
                  <td>{row.phone}</td>
                  <td>{row.tethering}</td>
                  <td>{row.why}</td>
                  <td>
                    <a href={buyHref} target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
                      {row.buy}
                    </a>
                  </td>
                </tr>,
                i === 0 ? (
                  <tr key="klook">
                    <td className={styles.tdProvider}>{copy.week.klook.name}</td>
                    <td className={styles.tdNetwork}>{copy.week.klook.network}</td>
                    <td className={tools.tdMuted}>{klookPrice}</td>
                    <td className={tools.tdMuted}>{klookPrice}</td>
                    <td>{copy.week.klook.phone}</td>
                    <td>{copy.week.klook.tethering}</td>
                    <td>{copy.week.klook.why}</td>
                    <td>
                      <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} className={tools.inlineLink}>
                        {copy.week.klook.buy}
                      </KlookLink>
                    </td>
                  </tr>
                ) : null,
              ];
            })}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.week.note}
          </p>
          <a href={link("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            {copy.week.simbyeCta}
          </a>
        </section>

        {/* The two high-rate options (Simbye, Klook eSIM) after the price tables. */}
        <BookingEsimCard lead={copy.bookingLead} />

        <section className={styles.comparisonSection} id="truly-unlimited">
          <span className={styles.sectionLabel}>{copy.truly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.truly.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {copy.truly.intro}
          </p>
          <Table headers={copy.truly.headers}>
            {UNL_ORDER.map((key) => {
              const row = copy.truly.rows[key];
              const week = key === "klook" ? klookPrice : row.week ?? unlFeedWeek[key] ?? "—";
              return (
                <tr key={key}>
                  <td className={styles.tdProvider}>{row.name}</td>
                  <td>{row.daily}</td>
                  <td>{row.after}</td>
                  <td>{row.hotspot}</td>
                  <td className={key === "klook" ? tools.tdMuted : styles.tdPrice}>{week}</td>
                </tr>
              );
            })}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.truly.note}
          </p>
        </section>

        <section className={styles.bodySection} id="phone-number">
          <span className={styles.sectionLabel}>{copy.phone.label}</span>
          <h2 className={styles.sectionTitle}>{copy.phone.h2}</h2>
          <p className={styles.bodyText}>{copy.phone.body}</p>
        </section>

        <section className={styles.bodySection} id="klook-vs-airalo">
          <span className={styles.sectionLabel}>{copy.klookVsAiralo.label}</span>
          <h2 className={styles.sectionTitle}>{copy.klookVsAiralo.h2}</h2>
          <p className={styles.bodyText}>{copy.klookVsAiralo.body}</p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={klookUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {copy.klookCta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.problems.label}</span>
          <h2 className={styles.sectionTitle}>{copy.problems.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {copy.problems.intro}
          </p>
          <Table headers={copy.problems.headers}>
            {copy.problems.rows.map((row) => (
              <tr key={row.problem}>
                <td className={styles.tdProvider}>{row.problem}</td>
                <td>{row.cause}</td>
                <td>{row.fix}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.problems.note}
          </p>
        </section>

        <EsimCtaTop />

        <EsimUseCaseTable copy={picksCopy} checkedLabel={f.dates.prices} formatPlan={f.planName} klookLocale={locale} />

        <section className={styles.bodySection} id="read-it-yourself">
          <span className={styles.sectionLabel}>{copy.readIt.label}</span>
          <h2 className={styles.sectionTitle}>{copy.readIt.h2}</h2>
          <p className={styles.bodyText}>{copy.readIt.body}</p>
          <ul className={styles.bodyList}>
            {REDDIT_SEARCHES.map((href, i) => (
              <li key={href}>
                <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {copy.readIt.searches[i]}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.drift.label}</span>
          <h2 className={styles.sectionTitle}>{copy.drift.h2}</h2>
          {copy.drift.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.asked.label}</span>
          <h2 className={styles.sectionTitle}>{copy.asked.h2}</h2>
          {copy.asked.items.map((item) => (
            <div key={item.q} style={{ marginBottom: "1.75rem" }}>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                {item.q}
              </h3>
              <p className={styles.bodyText} style={{ marginBottom: 0 }}>
                {item.a}
              </p>
            </div>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.networks.label}</span>
          <h2 className={styles.sectionTitle}>{copy.networks.h2}</h2>
          <p className={styles.bodyText}>{copy.networks.intro}</p>
          <div className={styles.stepsList}>
            {copy.networks.cards.map((card, i) => (
              <div key={card.carrier} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{card.carrier}</p>
                  <p className={styles.stepDesc}>{card.what}</p>
                  <ul className={styles.bodyList}>
                    {card.who.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            {copy.networks.footnote}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.trips.label}</span>
          <h2 className={styles.sectionTitle}>{copy.trips.h2}</h2>
          <p className={styles.bodyText}>{copy.trips.intro}</p>
          <Table headers={copy.trips.headers}>
            {f.trips.map((row, i) => (
              <tr key={row.days}>
                <td className={styles.tdProvider}>{copy.trips.rows[i].label}</td>
                <td>{copy.trips.rows[i].use}</td>
                <td style={strongCell}>~{row.gb} GB</td>
                <td className={styles.tdPrice}>
                  {row.allowance ? `${row.allowance.price} — ${row.allowance.provider} ${row.allowance.name}` : "—"}
                </td>
                <td className={row.unlimited ? styles.tdPrice : tools.tdMuted}>
                  {row.unlimited ? `${row.unlimited.price} — ${row.unlimited.provider} ${row.unlimited.name}` : "—"}
                </td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.trips.note}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {copy.trips.after[0]}
          </p>
          <p className={styles.bodyText}>{copy.trips.after[1]}</p>
          <div style={{ marginTop: "1.5rem", padding: "1.25rem", border: "1px solid var(--rule)", borderRadius: "var(--radius-sm)" }}>
            <p className={styles.bodyText} style={{ marginBottom: "0.75rem" }}>
              {copy.trips.klookBox}
            </p>
            <KlookLink href={klookUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {copy.klookCta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.choose.label}</span>
          <h2 className={styles.sectionTitle}>{copy.choose.h2}</h2>
          <p className={styles.bodyText}>{copy.choose.intro}</p>
          <Table headers={copy.choose.headers}>
            {SPEC_ORDER.map((key) => {
              const row = copy.choose.rows[key];
              return (
                <tr key={key}>
                  <td className={styles.tdProvider}>{row.provider}</td>
                  <td>{row.unlimited}</td>
                  <td>{row.tethering}</td>
                  <td>{row.phone}</td>
                </tr>
              );
            })}
          </Table>
          {copy.choose.paras.map((p, i) => (
            <p key={i} className={styles.bodyText} style={i === 0 ? { marginTop: "1rem" } : undefined}>
              {p}
            </p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.device.label}</span>
          <h2 className={styles.sectionTitle}>{copy.device.h2}</h2>
          <p className={styles.bodyText}>{copy.device.intro}</p>
          <div className={styles.stepsList}>
            {copy.device.steps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {copy.device.after}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.airalo.label}</span>
          <h2 className={styles.sectionTitle}>{copy.airalo.h2}</h2>
          <p className={styles.bodyText}>{copy.airalo.paras[0]}</p>
          <p className={styles.bodyText}>{copy.airalo.paras[1]}</p>
          <a href={link("airalo")} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            {copy.airalo.cta}
          </a>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.holafly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.holafly.h2}</h2>
          <p className={styles.bodyText}>{copy.holafly.paras[0]}</p>
          <p className={styles.bodyText}>{copy.holafly.paras[1]}</p>
          <a href={link("airalo")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            {copy.holafly.cta}
          </a>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>{copy.holafly.note}</p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.esimgo.label}</span>
          <h2 className={styles.sectionTitle}>{copy.esimgo.h2}</h2>
          <p className={styles.bodyText}>{copy.esimgo.paras[0]}</p>
          <p className={styles.bodyText}>{copy.esimgo.paras[1]}</p>
          <a href={link("esimgo")} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            {copy.esimgo.cta}
          </a>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.simbye.label}</span>
          <h2 className={styles.sectionTitle}>{copy.simbye.h2}</h2>
          <p className={styles.bodyText}>{copy.simbye.body}</p>
          <SimbyeOffer copy={copy.simbye.offer} formatPlan={f.planName} />
        </section>

        <section className={styles.bodySection} id="claim-check">
          <span className={styles.sectionLabel}>{copy.claims.label}</span>
          <h2 className={styles.sectionTitle}>{copy.claims.h2}</h2>
          <div className={styles.stepsList}>
            {copy.claims.items.map((qa, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{qa.q}</p>
                  <p className={styles.stepDesc}>{qa.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>{copy.verdict.label}</span>
          <h2 className={styles.sectionTitle}>{copy.verdict.h2}</h2>
          {copy.verdict.paras.map((p, i) => (
            <p key={i} className={styles.verdictText}>
              {p}
            </p>
          ))}
          <div className={styles.pickCtaRow}>
            <a href={link("airalo")} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              {copy.verdict.airaloCta}
            </a>
            <KlookLink href={klookUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {copy.klookCta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.compare.label}</span>
          <h2 className={styles.sectionTitle}>{copy.compare.h2}</h2>
          <Table headers={copy.compare.headers}>
            {COMPARE_ORDER.map((id) => {
              const row = copy.compare.rows[id];
              return (
                <tr key={id}>
                  <td className={styles.tdProvider}>{getProvider(id).name}</td>
                  <td className={styles.tdPrice}>{row.price}</td>
                  <td style={strongCell}>{row.data}</td>
                  <td className={styles.tdNetwork}>{f.network(id)}</td>
                  <td>{row.verdict}</td>
                </tr>
              );
            })}
            <tr>
              <td className={styles.tdProvider}>{copy.compare.klook.name}</td>
              <td className={tools.tdMuted}>{copy.compare.klook.priceUnknown}</td>
              <td style={strongCell}>{copy.compare.klook.data}</td>
              <td className={styles.tdNetwork}>{copy.compare.klook.network}</td>
              <td>
                {copy.compare.klook.verdict}{" "}
                <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                  {copy.compare.klook.open}
                </KlookLink>
              </td>
            </tr>
          </Table>
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            {copy.compare.note}
          </p>
        </section>

        <FaqList items={copy.faq.items} heading={copy.faq.heading} />

        <Related items={copy.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{copy.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{copy.banner.desc}</p>
            <a href={link("airalo")} className={styles.ctaBannerBtn} target="_blank" rel="noopener noreferrer nofollow">
              {copy.banner.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
