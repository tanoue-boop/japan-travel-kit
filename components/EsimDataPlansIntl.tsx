import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import tools from "../styles/Tools.module.css";
import KlookLink from "./KlookLink";
import SimbyeOffer from "./SimbyeOffer";
import { EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, Disclosure, FaqList, KLOOK_REL, Related, TRAIL_BASE, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { figures } from "./EsimUnlimitedIntl";
import { allEsimPlans, cheapestAtLeastGb, cheapestPlan, formatUsd, getProvider, latestCheckedAt, type EsimPlanRow, type EsimProviderId } from "../lib/esim-prices";
import { SIMBYE_SPECS_CHECKED_AT, SPECS_CHECKED_AT } from "../lib/esim-specs";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { pageTag } from "../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL, simbyeTrackedUrl } from "../lib/simbye";
import { JSONLD_LANG, LOCALE_PREFIX, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/esim/japan-esim-data-plans (task jtk-20261225-TR02).
 *
 * The four translations carry the English page's sections, tables, figures, check dates, sources
 * and partner buttons in the same order, so the layout and every computed figure live here once
 * and each pages/<locale>/guides/esim/japan-esim-data-plans.tsx holds only its own words
 * (DataPlansCopy, built from the values in `Values`). The plan picks come from
 * data/esim-prices.json by the English page's own rule (cheapest plan on sale that covers the
 * trip at 1 GB a day, Holafly left out, daily-capped plans measured on cap × days); the provider
 * terms are the English page's reads: fair use, speed caps and start rules 29 Oct 2026
 * (SPECS_CHECKED there), tethering and phone-number clauses SPECS_CHECKED_AT, Simbye's
 * SIMBYE_SPECS_CHECKED_AT, Klook's listing data klookEsim.specsCheckedAt, and the usage figures
 * and Sakura Mobile monthly prices 9 Dec 2026 (USAGE_CHECKED_ISO). Nothing here adds a fact the
 * English page does not state.
 *
 * Partner links are the English page's: the Simbye discount link in the short answer, Simbye
 * tracked links on the plan-pick buttons, the Sakura Mobile and Airalo feed affiliate URLs, and
 * Klook eSIM on the edition's Klook locale path with klookFor(). The spare ad-id list was empty
 * on 24 Dec 2026, so the editions publish on the ?aid=119070 fallback.
 *
 * The English page's interactive EsimPlanFinder is English-only, so its section here keeps the
 * heading and the Simbye offer and points to the English finder.
 */

/** English page constants, unchanged. */
const SPECS_CHECKED = "29 Oct 2026";
export const USAGE_CHECKED_ISO = "2026-12-09";
const USAGE_SOURCES = {
  sakuraGuide: "https://www.sakuramobile.jp/blog/japan-sim/how-much-data-do-you-need-during-your-trip-to-japan/",
  netflix: "https://help.netflix.com/en/node/87",
  sakuraMonthly: "https://www.sakuramobile.jp/monthly/price/",
} as const;
const PICK_PLACEMENT = "data-plans-pick";
const EN_ROUTE = "/guides/esim/japan-esim-data-plans";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-06". */
const enToIso = (s: string) => {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${String(EN_MONTH.indexOf(m[2]) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}` : s;
};

const cheapestOf = (rows: EsimPlanRow[]) => (rows.length ? rows.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null);

/** The English page's cheapestForTrip(), unchanged. */
function cheapestForTrip(days: number, gb: number): EsimPlanRow | null {
  const rows = allEsimPlans
    .filter((p) => {
      if (p.providerId === "holafly") return false;
      if (p.days < days) return false;
      if (p.unlimited) return true;
      if (p.dailyCapGb) return p.dailyCapGb * days >= gb;
      return (p.gb ?? 0) >= gb;
    })
    .sort((a, b) => a.priceUsd - b.priceUsd || a.days - b.days);
  return rows[0] ?? null;
}

const plansOf = (id: EsimProviderId) => allEsimPlans.filter((p) => p.providerId === id);

const LIGHT_PER_DAY = 0.5;
const NORMAL_PER_DAY = 1;
const HEAVY_PER_DAY = 1.5;
const DAY_ROWS = [3, 5, 7, 10, 14, 30].map((days) => ({ days, light: days * LIGHT_PER_DAY, normal: days * NORMAL_PER_DAY, heavy: days * HEAVY_PER_DAY }));

/** Rows of the comparison and timing tables, in the English page's order. */
export type SpecKey = "simbye" | "airalo" | "esimgo" | "sakura" | "klook";
const SPEC_ORDER: SpecKey[] = ["simbye", "airalo", "esimgo", "sakura", "klook"];
const FEED_ID: Record<Exclude<SpecKey, "klook">, EsimProviderId> = { simbye: "simbye", airalo: "airalo", esimgo: "esimgo", sakura: "sakura" };
const PROVIDER_LABEL: Record<SpecKey, string> = {
  simbye: "Simbye",
  airalo: "Airalo",
  esimgo: "eSIM Go (Breeze)",
  sakura: "Sakura Mobile",
  klook: "",
};

const UNLIMITED_WORD: Record<TranslatedLocale, string> = { ko: "무제한", "zh-tw": "吃到飽", "zh-cn": "无限流量", th: "ไม่จำกัด" };

export function values(locale: TranslatedLocale) {
  const f = figures(locale);
  const planName = (name: string) => name.replace(/^Unlimited/, UNLIMITED_WORD[locale]).replace(/(\d+) days?/, (_, n: string) => f.days(n));
  const named = (p: EsimPlanRow | null) => (p ? `${p.provider} ${planName(p.name)}` : "—");
  const priced = (p: EsimPlanRow | null) => (p ? formatUsd(p.priceUsd) : "—");
  const latest = latestCheckedAt();
  const simbyePlans = plansOf("simbye");
  const simbyeGb = simbyePlans.filter((p) => !p.unlimited && p.gb).map((p) => p.gb as number);
  const simbyeMonth = cheapestOf(simbyePlans.filter((p) => !p.unlimited && p.days >= 30 && (p.gb ?? 0) >= 10));
  const unlAny = cheapestOf(allEsimPlans.filter((p) => p.unlimited && p.days >= 7 && p.providerId !== "holafly"));
  const tenPick = cheapestForTrip(10, 10);
  const monthPick = cheapestForTrip(30, 30);
  const s10 = cheapestAtLeastGb("simbye", 10);
  const from = cheapestPlan("simbye");
  const validityRange = (id: EsimProviderId) => {
    const days = plansOf(id).map((p) => p.days);
    if (!days.length) return "—";
    const min = Math.min(...days);
    const max = Math.max(...days);
    return min === max ? f.days(String(min)) : f.days(`${min}–${max}`);
  };
  return {
    days: f.days,
    network: f.network,
    planName,
    /** Localised date of the latest price read, and its ISO form for the "last checked" lines. */
    checked: latest ? dateLabel(latest.slice(0, 10), locale) : "—",
    checkedIso: latest ? latest.slice(0, 10) : "—",
    specs: dateLabel(enToIso(SPECS_CHECKED), locale),
    specsAt: dateLabel(enToIso(SPECS_CHECKED_AT), locale),
    simbyeSpecs: dateLabel(enToIso(SIMBYE_SPECS_CHECKED_AT), locale),
    klookDate: dateLabel(enToIso(klookEsim.specsCheckedAt), locale),
    usageIso: USAGE_CHECKED_ISO,
    tenPick: named(tenPick),
    tenPickPrice: priced(tenPick),
    monthPick: named(monthPick),
    unlAny: unlAny ? { provider: unlAny.provider, name: planName(unlAny.name), price: formatUsd(unlAny.priceUsd) } : null,
    simbyeFixedRange: simbyeGb.length ? `${Math.min(...simbyeGb)}–${Math.max(...simbyeGb)} GB` : "—",
    simbyeUnlimitedDays: simbyePlans.filter((p) => p.unlimited).map((p) => p.days).join(", "),
    simbyeMonth: simbyeMonth ? planName(simbyeMonth.name) : null,
    s10: s10 ? { name: planName(s10.name), price: formatUsd(s10.priceUsd), discounted: formatUsd(s10.discountedUsd ?? s10.priceUsd) } : null,
    simbyeFrom: from ? formatUsd(from.priceUsd) : "",
    code: SIMBYE_DISCOUNT_CODE,
    percent: String(SIMBYE_DISCOUNT_PERCENT),
    activation: "¥5,500",
    validity: validityRange,
    tripLabel: (days: number, gb: number) => {
      const p = cheapestForTrip(days, gb);
      return p ? `${p.provider} ${planName(p.name)} — ${formatUsd(p.priceUsd)}` : "—";
    },
  };
}
export type Values = ReturnType<typeof values>;

type SpecCopy = { data: string; tethering: string; phone: string; speed: string; starts: string; install: string };

export type DataPlansCopy = {
  title: string;
  h1: string;
  desc: string;
  crumbs: { best: string; current: string };
  eyebrow: string;
  heroSubtitle: string;
  liveBadge: string;
  badges: [string, string, string];
  /** EsimPageAnswer: label, answer, Simbye button, then Klook / Airalo text links. */
  shortAnswer: { label: string; text: string; simbyeCta: string; or: string; klookCta: string; airaloCta: string };
  answer: [ReactNode, ReactNode];
  /** KlookEsimSlot */
  alsoKlookLabel: string;
  klookCta: string;
  klookWhy: { answer: string; comparison: string; timing: string };
  answerNote: string;
  perDay: {
    label: string;
    h2: string;
    lead: ReactNode;
    detail: ReactNode;
    headers: [string, string, string, string, string];
    answerRow: [string, string, string, string];
    note: ReactNode;
    /** "Last checked: " (with the edition's colon) */
    last: string;
    /** "Source:" */
    source: string;
    /** Appended to each provider name in the source line: " official price page". */
    sourceSuffix: string;
    /** Sentence end after the source list: "." or "。". */
    end: string;
  };
  byUse: {
    label: string;
    h2: string;
    lead: ReactNode;
    headers: [string, string, string, string, string];
    answerPrefix: string;
    rows: { use: string; gb: string; week: string; fortnight: string; pick: string }[];
    note: string;
    sources: string;
    labels: [string, string];
  };
  picks: {
    simbyeLead: string;
    simbye: string;
    simbyeCta: string;
    klookLead: string;
    klook: string;
    sakuraLead: string;
    sakura: string;
    sakuraCta: string;
  };
  enough: {
    label: string;
    h2: string;
    paras: [ReactNode, ReactNode];
    headers: [string, string, string];
    answerRow: [string, string, string];
    rows: { activity: string; perHour: string; source: string }[];
    note: string;
  };
  compare: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string, string, string, string, string, string];
    klookName: string;
    noPrice: string;
    klookValidity: string;
    klookNetwork: string;
    specs: Record<SpecKey, SpecCopy>;
    note: string;
    bestLink: ReactNode;
  };
  finder: { label: string; h2: string; text: ReactNode; simbyeOffer: { label: string; text: string; cta: string } };
  allPlans: ReactNode;
  monthly: {
    label: string;
    h2: string;
    lead: ReactNode;
    headers: [string, string, string];
    answerRow: [string, string, string];
    rowPrefix: string;
    rows: { plan: string; price: string; fit: string }[];
    note: ReactNode;
    sourceLabel: string;
  };
  vs: {
    label: string;
    h2: string;
    lead: ReactNode;
    rowLabels: [string, string, string, string, string, string, string];
    pickSimbye: string;
    pickKlook: string;
    simbyeUnlimited: string;
    klookUnlimited: string;
    simbyePrice: string;
    klookPrice: string;
    note: ReactNode;
  };
  unlimited: { label: string; h2: string; paras: [ReactNode, ReactNode, ReactNode] };
  timing: { label: string; h2: string; lead: ReactNode; headers: [string, string, string, string]; note: ReactNode };
  phone: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  topUp: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  more: [ReactNode, ReactNode];
  faq: FaqItem[];
  related: RelatedItem[];
};

export const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" } as const;

/** Inline link to an English page that has no edition yet. */
export function EnLink({ href, children, accent }: { href: string; children: ReactNode; accent?: boolean }) {
  return (
    <Link href={href} hrefLang="en" className={accent ? undefined : tools.inlineLink} style={accent ? linkStyle : undefined}>
      {children}
    </Link>
  );
}

export default function EsimDataPlansIntl({
  locale,
  makeCopy,
  updated,
}: {
  locale: TranslatedLocale;
  makeCopy: (v: Values) => DataPlansCopy;
  updated: PageUpdated;
}) {
  const v = values(locale);
  const copy = makeCopy(v);
  const route = `${LOCALE_PREFIX[locale]}${EN_ROUTE}`;
  const bestRoute = `${LOCALE_PREFIX[locale]}/guides/esim/best-esim-japan`;
  const trail: Crumb[] = [...TRAIL_BASE[locale], { href: bestRoute, label: copy.crumbs.best }, { label: copy.crumbs.current }];
  const klookUrl = klookFor(klookEsim.url, locale);
  const tag = pageTag(route);

  const KlookEsimSlot = ({ why }: { why: string }) => (
    <div className={styles.pickTarget} style={{ marginTop: "1.25rem", flexWrap: "wrap", gap: "0.6rem" }}>
      <span className={styles.pickTargetLabel}>{copy.alsoKlookLabel}</span>
      <span>
        {why}{" "}
        <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}>
          {copy.klookCta}
        </KlookLink>
      </span>
    </div>
  );

  const PlanPickButtons = () => {
    const btn = { display: "inline-block", padding: "0.6rem 1rem", borderRadius: "8px", fontWeight: 700, textDecoration: "none" } as const;
    const primary = { ...btn, background: "var(--accent)", color: "#fff" };
    const secondary = { ...btn, border: "1.5px solid var(--accent)", color: "var(--accent)" };
    return (
      <div data-placement={PICK_PLACEMENT} style={{ marginTop: "1.25rem", display: "grid", gap: "0.85rem" }}>
        <p className={styles.bodyText} style={{ margin: 0 }}>
          <strong>{copy.picks.simbyeLead}</strong> {copy.picks.simbye}{" "}
          <a href={simbyeTrackedUrl(PICK_PLACEMENT, tag)} target="_blank" rel="sponsored nofollow noopener" style={primary}>
            {copy.picks.simbyeCta}
          </a>
        </p>
        <p className={styles.bodyText} style={{ margin: 0 }}>
          <strong>{copy.picks.klookLead}</strong> {copy.picks.klook}{" "}
          <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={secondary}>
            {copy.klookCta}
          </KlookLink>
        </p>
        <p className={styles.bodyText} style={{ margin: 0 }}>
          <strong>{copy.picks.sakuraLead}</strong> {copy.picks.sakura}{" "}
          <a href={getProvider("sakura").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={secondary}>
            {copy.picks.sakuraCta}
          </a>
        </p>
      </div>
    );
  };

  const UsageSources = () => (
    <>
      <a href={USAGE_SOURCES.sakuraGuide} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
        {copy.byUse.labels[0]}
      </a>
      {", "}
      <a href={USAGE_SOURCES.netflix} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
        {copy.byUse.labels[1]}
      </a>
    </>
  );

  /** Providers named in the per-day table's plan column, for its source line (as on the English page). */
  const pickSources = Array.from(
    new Set(
      [10, ...DAY_ROWS.map((r) => r.days)]
        .map((days) => cheapestForTrip(days, days * NORMAL_PER_DAY)?.providerId)
        .filter((id): id is EsimProviderId => Boolean(id)),
    ),
  ).map((id) => getProvider(id));

  const answerRowStyle = { fontWeight: 700, background: "var(--paper)" } as const;

  return (
    <>
      <Head>
        {seoTags({ route, title: copy.title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: copy.h1, description: copy.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 className={styles.heroTitle}>{copy.h1}</h1>
          <p className={styles.heroSubtitle}>{copy.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            <span className={`${tools.liveBadge} ${tools.liveBadgeOnDark}`}>
              <span className={tools.liveDot} /> {copy.liveBadge}
            </span>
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

        {/* EsimPageAnswer, in the edition's words. */}
        <div className={styles.verdictBox} data-placement="esim-page-answer">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{copy.shortAnswer.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              {copy.shortAnswer.text}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              {copy.shortAnswer.simbyeCta}
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              {copy.shortAnswer.or}{" "}
              <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                {copy.shortAnswer.klookCta}
              </KlookLink>{" "}
              ·{" "}
              <a href={getProvider("airalo").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                {copy.shortAnswer.airaloCta}
              </a>
            </p>
          </div>
        </div>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.answer[0]}</p>
          <p className={styles.bodyText}>{copy.answer[1]}</p>
          <KlookEsimSlot why={copy.klookWhy.answer} />
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            {copy.answerNote}
          </p>
        </section>

        <EsimCtaTop />

        {/* How much data do I need in Japan? */}
        <section className={styles.comparisonSection} id="how-much-data">
          <span className={styles.sectionLabel}>{copy.perDay.label}</span>
          <h2 className={styles.sectionTitle}>{copy.perDay.h2}</h2>
          <p className={styles.bodyText}>{copy.perDay.lead}</p>
          <p className={styles.bodyText}>{copy.perDay.detail}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.perDay.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={answerRowStyle}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{copy.perDay.answerRow[0]}</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{copy.perDay.answerRow[1]}</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{copy.perDay.answerRow[2]}</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{copy.perDay.answerRow[3]}</td>
                    <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{v.tripLabel(10, 10)}</td>
                  </tr>
                  {DAY_ROWS.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{v.days(String(row.days))}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.light} GB</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.normal} GB</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.heavy} GB</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{v.tripLabel(row.days, row.normal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>{copy.perDay.note}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            {copy.perDay.last}{v.checkedIso}{copy.perDay.end} {copy.perDay.source}{" "}
            {pickSources.map((p, i) => (
              <span key={p.id}>
                {i > 0 ? ", " : ""}
                <a
                  href={p.sourceUrl}
                  target="_blank"
                  rel={p.id === "simbye" ? "sponsored nofollow noopener" : "nofollow noopener noreferrer"}
                  className={tools.inlineLink}
                >
                  {p.name}
                  {copy.perDay.sourceSuffix}
                </a>
              </span>
            ))}
            {copy.perDay.end}
          </p>
        </section>

        {/* Which plan fits how you use your phone? */}
        <section className={styles.comparisonSection} id="plan-by-use">
          <span className={styles.sectionLabel}>{copy.byUse.label}</span>
          <h2 className={styles.sectionTitle}>{copy.byUse.h2}</h2>
          <p className={styles.bodyText}>{copy.byUse.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.byUse.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.byUse.rows.map((r, i) => (
                    <tr key={r.use} style={i === 0 ? answerRowStyle : {}}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>
                        {i === 0 ? `${copy.byUse.answerPrefix}${r.use}` : r.use}
                      </td>
                      <td style={{ minWidth: "110px" }}>{r.gb}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{r.week}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{r.fortnight}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{r.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.byUse.note} {copy.perDay.last}{v.usageIso}{copy.perDay.end} {copy.byUse.sources} <UsageSources />{copy.perDay.end}
          </p>
          <PlanPickButtons />
        </section>

        {/* Is 1GB a day enough in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.enough.label}</span>
          <h2 className={styles.sectionTitle}>{copy.enough.h2}</h2>
          <p className={styles.bodyText}>{copy.enough.paras[0]}</p>
          <p className={styles.bodyText}>{copy.enough.paras[1]}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.enough.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={answerRowStyle}>
                    <td className={styles.tdProvider}>{copy.enough.answerRow[0]}</td>
                    <td className={styles.tdPrice}>{copy.enough.answerRow[1]}</td>
                    <td>{copy.enough.answerRow[2]}</td>
                  </tr>
                  {copy.enough.rows.map((row) => (
                    <tr key={row.activity}>
                      <td className={styles.tdProvider}>{row.activity}</td>
                      <td className={styles.tdPrice}>{row.perHour}</td>
                      <td className={tools.tdMuted}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.enough.note} {copy.perDay.last}{v.usageIso}{copy.perDay.end} {copy.byUse.sources} <UsageSources />{copy.perDay.end}
          </p>
        </section>

        {/* Plan comparison: the six columns that decide it */}
        <section className={styles.comparisonSection} id="plan-comparison">
          <span className={styles.sectionLabel}>{copy.compare.label}</span>
          <h2 className={styles.sectionTitle}>{copy.compare.h2}</h2>
          <p className={styles.bodyText}>{copy.compare.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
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
                  {SPEC_ORDER.map((key) => {
                    const s = copy.compare.specs[key];
                    const isKlook = key === "klook";
                    return (
                      <tr key={key}>
                        <td className={styles.tdProvider} style={{ minWidth: "130px" }}>
                          {isKlook ? copy.compare.klookName : PROVIDER_LABEL[key]}
                          {isKlook ? <span className={tools.tdNote}>{copy.compare.noPrice}</span> : null}
                        </td>
                        <td style={{ fontWeight: 700, minWidth: "150px" }}>{s.data}</td>
                        <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>
                          {isKlook ? copy.compare.klookValidity : v.validity(FEED_ID[key as Exclude<SpecKey, "klook">])}
                        </td>
                        <td className={styles.tdNetwork} style={{ minWidth: "150px" }}>
                          {isKlook ? copy.compare.klookNetwork : v.network(FEED_ID[key as Exclude<SpecKey, "klook">])}
                        </td>
                        <td style={{ fontSize: "0.82rem", minWidth: "260px" }}>{s.speed}</td>
                        <td style={{ fontSize: "0.85rem", minWidth: "140px" }}>{s.tethering}</td>
                        <td style={{ fontSize: "0.85rem", minWidth: "140px" }}>{s.phone}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.compare.note} {copy.perDay.last}{v.checkedIso}{copy.perDay.end}
          </p>
          <KlookEsimSlot why={copy.klookWhy.comparison} />
          <p className={styles.bodyText} style={noteStyle}>{copy.compare.bestLink}</p>
        </section>

        {/* Plan finder (English-only tool) and the Simbye offer */}
        <section className={styles.comparisonSection} id="plan-finder">
          <span className={styles.sectionLabel}>{copy.finder.label}</span>
          <h2 className={styles.sectionTitle}>{copy.finder.h2}</h2>
          <p className={styles.bodyText}>{copy.finder.text}</p>
          <SimbyeOffer copy={copy.finder.simbyeOffer} formatPlan={v.planName} />
        </section>

        <section className={styles.bodySection} id="all-plans">
          <p className={styles.bodyText}>{copy.allPlans}</p>
        </section>

        {/* Is there a monthly eSIM for Japan? */}
        <section className={styles.comparisonSection} id="monthly">
          <span className={styles.sectionLabel}>{copy.monthly.label}</span>
          <h2 className={styles.sectionTitle}>{copy.monthly.h2}</h2>
          <p className={styles.bodyText}>{copy.monthly.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.monthly.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={answerRowStyle}>
                    <td className={styles.tdProvider}>{copy.monthly.answerRow[0]}</td>
                    <td>{copy.monthly.answerRow[1]}</td>
                    <td>{copy.monthly.answerRow[2]}</td>
                  </tr>
                  {copy.monthly.rows.map((r) => (
                    <tr key={r.plan}>
                      <td className={styles.tdProvider}>
                        {copy.monthly.rowPrefix}
                        {r.plan}
                      </td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{r.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{r.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.monthly.note} {copy.perDay.last}{v.usageIso}{copy.perDay.end}{" "}
            <a href={USAGE_SOURCES.sakuraMonthly} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              {copy.monthly.sourceLabel}
            </a>
            {copy.perDay.end}
          </p>
        </section>

        {/* Klook eSIM vs Simbye */}
        <section className={styles.comparisonSection} id="klook-vs-simbye">
          <span className={styles.sectionLabel}>{copy.vs.label}</span>
          <h2 className={styles.sectionTitle}>{copy.vs.h2}</h2>
          <p className={styles.bodyText}>{copy.vs.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Simbye</th>
                    <th>{copy.compare.klookName}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={answerRowStyle}>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[0]}</td>
                    <td>{copy.vs.pickSimbye}</td>
                    <td>{copy.vs.pickKlook}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[1]}</td>
                    <td>{v.simbyeFixedRange}</td>
                    <td>{copy.compare.specs.klook.data}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[2]}</td>
                    <td>{copy.vs.simbyeUnlimited}</td>
                    <td>{copy.vs.klookUnlimited}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[3]}</td>
                    <td>{v.network("simbye")}</td>
                    <td>{copy.compare.klookNetwork}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[4]}</td>
                    <td>{copy.compare.specs.simbye.tethering}</td>
                    <td>{copy.compare.specs.klook.tethering}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[5]}</td>
                    <td>{copy.compare.specs.simbye.phone}</td>
                    <td>{copy.compare.specs.klook.phone}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>{copy.vs.rowLabels[6]}</td>
                    <td>{copy.vs.simbyePrice}</td>
                    <td>{copy.vs.klookPrice}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            {copy.vs.note}
          </p>
          <PlanPickButtons />
        </section>

        {/* Is unlimited data worth it in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.unlimited.label}</span>
          <h2 className={styles.sectionTitle}>{copy.unlimited.h2}</h2>
          <p className={styles.bodyText}>{copy.unlimited.paras[0]}</p>
          <p className={styles.bodyText}>{copy.unlimited.paras[1]}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            {copy.unlimited.paras[2]}
          </p>
        </section>

        {/* When should I install and activate my Japan eSIM? */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{copy.timing.label}</span>
          <h2 className={styles.sectionTitle}>{copy.timing.h2}</h2>
          <p className={styles.bodyText}>{copy.timing.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {copy.timing.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SPEC_ORDER.map((key) => {
                    const s = copy.compare.specs[key];
                    const checked = key === "simbye" ? v.simbyeSpecs : key === "klook" ? v.klookDate : v.specs;
                    return (
                      <tr key={key}>
                        <td className={styles.tdProvider} style={{ minWidth: "130px" }}>
                          {key === "klook" ? copy.compare.klookName : PROVIDER_LABEL[key]}
                        </td>
                        <td style={{ fontSize: "0.82rem", minWidth: "300px" }}>{s.starts}</td>
                        <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{s.install}</td>
                        <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{checked}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>{copy.timing.note}</p>
          <KlookEsimSlot why={copy.klookWhy.timing} />
        </section>

        {/* Data-only eSIM or one with a phone number? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.phone.label}</span>
          <h2 className={styles.sectionTitle}>{copy.phone.h2}</h2>
          <p className={styles.bodyText}>{copy.phone.paras[0]}</p>
          <p className={styles.bodyText}>{copy.phone.paras[1]}</p>
        </section>

        {/* Can I top up a Japan eSIM? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{copy.topUp.label}</span>
          <h2 className={styles.sectionTitle}>{copy.topUp.h2}</h2>
          <p className={styles.bodyText}>{copy.topUp.paras[0]}</p>
          <p className={styles.bodyText}>{copy.topUp.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{copy.more[0]}</p>
          <p className={styles.bodyText}>{copy.more[1]}</p>
        </section>

        <FaqList items={copy.faq} />

        <Related items={copy.related} />
      </div>
    </>
  );
}
