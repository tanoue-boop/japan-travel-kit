import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
import KlookTripPrep from "./KlookTripPrep";
import BookingEsimCard from "./BookingEsimCard";
import EsimQuickLine from "./EsimQuickLine";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  KLOOK_REL,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "./IntlChrome";
import {
  hokurikuArchPass,
  jrEastPass,
  jrKansaiAreaPass3276,
  jrKansaiMiniPass,
  jrKansaiWideAreaPass,
  jrPassSameDayCards,
  jrPassTripPrep,
  jrPassWholeJapan,
  jrTokyoWidePass,
  klookEsim,
  shinkansenTokyoKyoto,
  type KlookSameDayCard,
} from "../lib/klook-links";
import { klookFor, withKlookLocale } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel, pairFor, routeOf, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/jr-pass-guide (task jtk-20261220-TR03).
 *
 * The four translations carry the English page's sections, tables, figures, check dates,
 * sources and Klook buttons in the same order, so the layout and every computed figure live
 * here once and each pages/<locale>/guides/transport/jr-pass-guide.tsx holds only its own words
 * (JrPassCopy, built from `JrPassHelpers`). Every yen figure, fare and date is the English page's
 * (japanrailpass.net, the JR Group release of 9 April 2026, smartEX, JR East and JR West, read
 * 8 Dec 2026 and earlier as dated there); nothing is added.
 *
 * Klook buttons go onto the edition's Klook locale path with klookFor(); the spare ad-id list was
 * empty on 19 Dec 2026, so the editions publish on the ?aid=119070 fallback.
 *
 * The English page's interactive break-even calculator (components/JrPassCalculator.tsx) reads
 * data/jr-fares.json and is English throughout — station names, train names, notes — so the
 * editions keep the calculator section's text and link to the calculator on the English page,
 * marked as English, instead of rendering English UI inside a translated page.
 */

const EN_ROUTE = "/guides/transport/jr-pass-guide";
const TODAY_ISO = "2026-12-08";
const PRICE_CHECKED_ISO = "2026-12-08";
const PASS_CHECKED_ISO = "2026-10-26";
const RELEASE_URL = "https://global.jr-central.co.jp/en/news/_pdf/2026/0001.pdf";

export const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const PASS_7 = 53000;
const PASS_7_ONLINE = 50000;

/** The English page's one-way fares (smartEX reserved Ordinary, Hikari/Kodama/Sakura; JR West). */
const F = {
  kyoto: 13650,
  osaka: 14200,
  hiroshima: 18710,
  kyotoHiroshima: 11100,
  osakaHiroshima: 10220,
  kanazawa: 14400,
  kanazawaKyoto: 6500,
  kyotoOsaka: 580,
};
const GOLDEN = F.kyoto + F.kyotoOsaka + F.osaka;
const LOOP_HIROSHIMA = F.kyoto + F.kyotoOsaka + F.osakaHiroshima + F.hiroshima;
const BIG_LOOP = F.kanazawa + F.kanazawaKyoto + F.kyotoHiroshima + F.hiroshima;
const TWO_RETURNS = F.hiroshima * 2 + F.kanazawa * 2;

const ROUTE_CALCS = [
  { calc: `${yen(F.kyoto)} + ${yen(F.kyotoOsaka)} + ${yen(F.osaka)}`, fares: GOLDEN },
  { calc: `${yen(F.kyoto)} + ${yen(F.kyotoOsaka)} + ${yen(F.osakaHiroshima)} + ${yen(F.hiroshima)}`, fares: LOOP_HIROSHIMA },
  { calc: `${yen(F.kanazawa)} + ${yen(F.kanazawaKyoto)} + ${yen(F.kyoto)}`, fares: F.kanazawa + F.kanazawaKyoto + F.kyoto },
  { calc: `${yen(F.kanazawa)} + ${yen(F.kanazawaKyoto)} + ${yen(F.kyotoHiroshima)} + ${yen(F.hiroshima)}`, fares: BIG_LOOP },
  { calc: `${yen(F.hiroshima)} × 2 + ${yen(F.kanazawa)} × 2`, fares: TWO_RETURNS },
];

/** Price grid figures, both channels (agency since 1 Oct 2026 / official site). */
const PRICE_GRID = [
  { agencyA: "¥53,000", agencyC: "¥27,000", onlineA: "¥50,000", onlineC: "¥25,000" },
  { agencyA: "¥84,000", agencyC: "¥42,000", onlineA: "¥80,000", onlineC: "¥40,000" },
  { agencyA: "¥105,000", agencyC: "¥53,000", onlineA: "¥100,000", onlineC: "¥50,000" },
  { agencyA: "¥74,000", agencyC: "¥37,000", onlineA: "¥70,000", onlineC: "¥35,000" },
  { agencyA: "¥116,000", agencyC: "¥58,000", onlineA: "¥110,000", onlineC: "¥55,000" },
  { agencyA: "¥147,000", agencyC: "¥74,000", onlineA: "¥140,000", onlineC: "¥70,000" },
];

/** Before / after / official site, adult and child, in the English page's row order. */
const REVISION = [
  { before: [50000, 25000], after: [53000, 27000], online: [50000, 25000] },
  { before: [80000, 40000], after: [84000, 42000], online: [80000, 40000] },
  { before: [100000, 50000], after: [105000, 53000], online: [100000, 50000] },
  { before: [70000, 35000], after: [74000, 37000], online: [70000, 35000] },
  { before: [110000, 55000], after: [116000, 58000], online: [110000, 55000] },
  { before: [140000, 70000], after: [147000, 74000], online: [140000, 70000] },
];

const NOZOMI_PRICES = ["¥4,960", "¥4,960", "¥6,500", "¥4,960", "¥4,180"];

/** Train-pass table: price strings are figures only; words come from the copy. */
const TRAIN_PASS_HREFS = [
  "#jr-pass-price-table",
  "/guides/transport/jr-east-pass",
  "/guides/transport/hokuriku-arch-pass",
  "/guides/transport/tokyo-wide-pass",
  "/guides/transport/kansai-wide-area-pass",
  "/guides/attractions/kansai-area-pass",
];

const SOURCES = {
  price: "https://japanrailpass.net/en/purchase/price/",
  release: RELEASE_URL,
  jnto: "https://www.japan.travel/en/ca/news/price-increases-are-coming-to-the-nationwide-japan-rail-pass-2026/",
  eastPass: "https://www.jreast.co.jp/en/multi/pass/eastpass.html",
  hokurikuArch: "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html",
  tokyoWide: "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html",
  kansaiWide: "https://www.westjr.co.jp/global/en/ticket/pass/kansai_wide/",
  kansaiArea: "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/",
  online: "https://japanrailpass.net/en/purchase/online/",
  overseas: "https://japanrailpass.net/en/purchase/overseas/",
  exchange: "https://japanrailpass.net/en/exchange/",
  smartex: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf",
  hokurikuOneway: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/",
  special: "https://japanrailpass.net/en/use/special-ticket/",
};
type SourceKey = keyof typeof SOURCES;

/** The marker an edition puts after a link to an English-only page. */
const EN_MARK: Record<TranslatedLocale, string> = {
  ko: "(영어)",
  "zh-tw": "（英文）",
  "zh-cn": "（英文）",
  th: " (ภาษาอังกฤษ)",
};

const RED = { color: "var(--red)", fontWeight: 600 } as const;
const MUTED = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export type JrPassHelpers = {
  yen: (n: number) => string;
  F: typeof F;
  GOLDEN: number;
  LOOP_HIROSHIMA: number;
  BIG_LOOP: number;
  TWO_RETURNS: number;
  PASS_7: number;
  PASS_7_ONLINE: number;
  dates: { today: string; price: string; pass: string; kanazawa: string; kyotoOsaka: string; jrEast: string };
  /** A link to another guide: this edition's page when it has one, otherwise the English page, marked. */
  L: (en: string, text: ReactNode, opts?: { red?: boolean }) => ReactNode;
  /** A link that always goes to the English page, marked as English (the calculator). */
  LE: (en: string, text: ReactNode, opts?: { red?: boolean }) => ReactNode;
  /** The edition's href for an English route (no marker), for cards and FAQ link lists. */
  href: (en: string) => string;
  /** Text with the English marker appended when the edition does not have the page. */
  title: (en: string, text: string) => string;
};

type Row3 = [string, string, string];

export type JrPassCopy = {
  title: string;
  h1: ReactNode;
  desc: string;
  crumb: string;
  eyebrow: (updated: string) => string;
  heroSubtitle: string;
  badges: string[];
  lead: ReactNode;
  leadCtas: [string, string, string];
  klookNote: string;
  leadLinks: ReactNode;
  /** "Last checked: {date}. Official sources:" in this language. */
  lastChecked: (date: string) => string;
  sourceSep: string;
  sourceEnd: string;
  sourceLabels: Record<SourceKey, string>;
  answerLabel: string;

  price: {
    label: string;
    h2: string;
    p1: ReactNode;
    p2: ReactNode;
    head: [string, string, string, string, string];
    answer: string;
    rows: string[]; // six pass names, Ordinary 7/14/21, Green 7/14/21
    note: string;
  };
  trainPass: {
    h3: string;
    p: ReactNode;
    head: [string, string, string, string];
    answer: string;
    rows: { pass: string; price: string; days: string; where: string }[];
    note: string;
    ctas: [string, string, string];
    ctaNote: string;
    sameDayHeading: string;
    sameDayCards: { kind: string; label: string; why: string; ctaLabel: string; guideLabel?: string }[];
  };
  wentUp: {
    h2: string;
    p: ReactNode;
    head: [string, string, string, string, string];
    answer: string;
    car: [string, string]; // Ordinary, Green
    days: [string, string, string];
    cell: (adult: string, child: string) => string;
    note: ReactNode;
    beforeH3: string;
    beforeP: ReactNode;
    oldH3: string;
    oldP: ReactNode;
  };
  whereToBuy: {
    label: string;
    h2: string;
    p: ReactNode;
    head: Row3;
    answer: string;
    rows: { channel: string; price: string; how: string }[];
    three: ReactNode;
    ctas: [string, string, string, string];
    ctaNote: string;
  };
  worth: {
    label: string;
    h2: string;
    p: ReactNode;
    head: [string, string, string, string, string];
    answer: string;
    trips: [string, string, string, string, string];
    more: (n: string) => string;
    less: (n: string) => string;
    onlineMore: (n: string) => string;
    onlineLess: (n: string) => string;
    verdictBuy: string;
    verdictOnlineOnly: (price: string, diff: string) => string;
    verdictSingle: string;
    faresNote: ReactNode;
    itineraries: ReactNode;
    regional: ReactNode;
    cta: string;
  };
  what: { label: string; h2: string; paras: [ReactNode, ReactNode, ReactNode] };
  calc: { label: string; h2: string; p: ReactNode; link: ReactNode };
  nozomi: {
    label: string;
    h2: string;
    p: ReactNode;
    head: [string, string];
    answer: string;
    sections: [string, string, string, string, string];
    note: string;
  };
  verdict: {
    label: string;
    h2: string;
    buyLabel: string;
    buy: string[];
    skipLabel: string;
    skip: string[];
    ctas: [string, string, string, string, string];
    ctaNote: string;
  };
  cheaper: {
    label: string;
    h2: string;
    p: ReactNode;
    alternatives: { name: string; bestFor: string; desc: string }[];
    single: ReactNode;
    jrEast: ReactNode;
    gala: ReactNode;
  };
  regional: {
    label: string;
    h2: string;
    p: ReactNode;
    head: [string, string, string, string];
    rows: { pass: string; operator: string; price: string; length: string; adds: string }[];
    note: ReactNode;
    two: ReactNode;
    ctas: [string, string, string];
    ctaNote: string;
  };
  coverage: { label: string; h2: string; coveredLabel: string; covered: string[]; notLabel: string; not: string[]; ic: ReactNode };
  howTo: {
    label: string;
    h2: string;
    steps: { title: string; desc: string }[];
    ctas: [string, string];
    ctaNote: string;
  };
  esimLead: string;
  tips: { label: string; h2: string; items: { title: string; desc: string }[] };
  tripPrep: { label: string; heading: string; intro: string; items: { label: string; why: string; ctaLabel: string }[] };
  morePasses: [ReactNode, ReactNode];
  faq: { label: string; heading: string; items: { q: string; a: string; links?: { en: string; label: string }[] }[] };
  related: { en: string; title: string }[];
  banner: { title: string; desc: string; cta: string };
};

const TIP_ICONS = [
  <svg key="cal" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>,
  <svg key="arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>,
  <svg key="card" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>,
];

export function jrPassHelpers(locale: TranslatedLocale): JrPassHelpers {
  const localized = (en: string): string | null => {
    const [path, hash] = en.split("#");
    const pair = pairFor(path);
    const side = pair ? routeOf(pair, locale) : null;
    return side ? `${side}${hash ? `#${hash}` : ""}` : null;
  };
  return {
    yen,
    F,
    GOLDEN,
    LOOP_HIROSHIMA,
    BIG_LOOP,
    TWO_RETURNS,
    PASS_7,
    PASS_7_ONLINE,
    dates: {
      today: dateLabel(TODAY_ISO, locale),
      price: dateLabel(PRICE_CHECKED_ISO, locale),
      pass: dateLabel(PASS_CHECKED_ISO, locale),
      kanazawa: dateLabel("2026-11-11", locale),
      kyotoOsaka: dateLabel("2026-11-23", locale),
      jrEast: dateLabel("2026-12-07", locale),
    },
    L: (en, text, opts) => {
      const side = localized(en);
      const style = opts?.red ? RED : undefined;
      return side ? (
        <Link href={side} style={style}>
          {text}
        </Link>
      ) : (
        <Link href={en} hrefLang="en" style={style}>
          {text}
          {EN_MARK[locale]}
        </Link>
      );
    },
    LE: (en, text, opts) => (
      <Link href={en} hrefLang="en" style={opts?.red ? RED : undefined}>
        {text}
        {EN_MARK[locale]}
      </Link>
    ),
    href: (en) => localized(en) ?? en,
    title: (en, text) => (localized(en) ? text : `${text}${EN_MARK[locale]}`),
  };
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function AnswerRow({ label, span, text }: { label: string; span: number; text: string }) {
  return (
    <tr>
      <td className={styles.tdProvider}>{label}</td>
      <td colSpan={span} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
        {text}
      </td>
    </tr>
  );
}

type Props = {
  locale: TranslatedLocale;
  makeCopy: (h: JrPassHelpers) => JrPassCopy;
  updated: PageUpdated;
};

export default function JrPassGuideIntl({ locale, makeCopy, updated }: Props) {
  const h = jrPassHelpers(locale);
  const t = makeCopy(h);
  const route = `${h.href(EN_ROUTE)}`;
  const updatedLabel = monthLabel(updated.iso, locale);
  const k = (url: string) => klookFor(url, locale);

  const LastChecked = ({ keys }: { keys: SourceKey[] }) => (
    <p className={styles.bodyText} style={MUTED}>
      {t.lastChecked(h.dates.today)}{" "}
      {keys.map((key, i) => (
        <span key={key}>
          {i > 0 ? t.sourceSep : ""}
          <a href={SOURCES[key]} target="_blank" rel="noopener" style={{ color: "var(--text)", fontWeight: 600 }}>
            {t.sourceLabels[key]}
          </a>
        </span>
      ))}
      {t.sourceEnd}
    </p>
  );

  const sameDayCards: KlookSameDayCard[] = jrPassSameDayCards.map((card, i) => {
    const c = t.trainPass.sameDayCards[i];
    return withKlookLocale(card, locale, {
      kind: c.kind,
      label: c.label,
      why: c.why,
      ctaLabel: c.ctaLabel,
      ...(card.guide && c.guideLabel ? { guide: { href: h.href(card.guide.href), label: h.title(card.guide.href, c.guideLabel) } } : {}),
    });
  });
  const tripPrep = jrPassTripPrep.map((item, i) => withKlookLocale(item, locale, t.tripPrep.items[i]));

  const trail: Crumb[] = [...TRAIL_BASE[locale], { label: t.crumb }];

  const routeRows = ROUTE_CALCS.map((r, i) => {
    const diff = r.fares - PASS_7;
    const diffOnline = r.fares - PASS_7_ONLINE;
    return {
      trip: t.worth.trips[i],
      calc: r.calc,
      fares: r.fares,
      vs: diff >= 0 ? t.worth.more(yen(diff)) : t.worth.less(yen(-diff)),
      vsOnline: diffOnline >= 0 ? t.worth.onlineMore(yen(diffOnline)) : t.worth.onlineLess(yen(-diffOnline)),
      verdict:
        diff >= 0
          ? t.worth.verdictBuy
          : diffOnline >= 0
            ? t.worth.verdictOnlineOnly(yen(PASS_7_ONLINE), yen(diffOnline))
            : t.worth.verdictSingle,
      win: diffOnline >= 0,
    };
  });

  const faqForJsonLd = t.faq.items.map(({ q, a }) => ({ q, a }));

  return (
    <>
      <Head>
        {seoTags({ route, title: t.title, desc: t.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqForJsonLd) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: t.title, description: t.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{t.eyebrow(updatedLabel)}</p>
          <h1 className={styles.heroTitle}>{t.h1}</h1>
          <p className={styles.heroSubtitle}>{t.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {t.badges.map((b) => (
              <span key={b} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{t.lead}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={k(jrKansaiAreaPass3276.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.leadCtas[0]}
            </KlookLink>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.leadCtas[1]}
            </KlookLink>
            <KlookLink href={k(shinkansenTokyoKyoto.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.leadCtas[2]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.klookNote}
          </p>
          <p className={styles.bodyText}>{t.leadLinks}</p>
        </section>

        <Disclosure />

        <EsimQuickLine />

        {/* The price */}
        <section className={styles.comparisonSection} id="jr-pass-price-table">
          <span className={styles.sectionLabel}>{t.price.label}</span>
          <h2 className={styles.sectionTitle}>{t.price.h2}</h2>
          <p className={styles.bodyText}>{t.price.p1}</p>
          <p className={styles.bodyText}>{t.price.p2}</p>
          <Table head={t.price.head}>
            <AnswerRow label={t.answerLabel} span={4} text={t.price.answer} />
            {PRICE_GRID.map((p, i) => (
              <tr key={t.price.rows[i]}>
                <td className={styles.tdProvider}>{t.price.rows[i]}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{p.agencyA}</td>
                <td style={{ fontSize: "0.88rem" }}>{p.agencyC}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--accent)" }}>{p.onlineA}</td>
                <td style={{ fontSize: "0.88rem" }}>{p.onlineC}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={MUTED}>
            {t.price.note}
          </p>
          <LastChecked keys={["price", "release"]} />

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            {t.trainPass.h3}
          </h3>
          <p className={styles.bodyText}>{t.trainPass.p}</p>
          <Table head={t.trainPass.head}>
            <AnswerRow label={t.answerLabel} span={3} text={t.trainPass.answer} />
            {t.trainPass.rows.map((row, i) => {
              const target = TRAIN_PASS_HREFS[i];
              return (
                <tr key={row.pass}>
                  <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                    {target.startsWith("#") ? row.pass : <Link href={h.href(target)}>{h.title(target, row.pass)}</Link>}
                  </td>
                  <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.days}</td>
                  <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                </tr>
              );
            })}
          </Table>
          <p className={styles.bodyText} style={MUTED}>
            {t.trainPass.note}
          </p>
          <LastChecked keys={["eastPass", "hokurikuArch", "tokyoWide", "kansaiWide", "kansaiArea"]} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(jrKansaiAreaPass3276.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.trainPass.ctas[0]}
            </KlookLink>
            <KlookLink href={k(jrTokyoWidePass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.trainPass.ctas[1]}
            </KlookLink>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.trainPass.ctas[2]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.trainPass.ctaNote}
          </p>
          <KlookSameDayCards heading={t.trainPass.sameDayHeading} cards={sameDayCards} locale={locale} />

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            {t.wentUp.h2}
          </h2>
          <p className={styles.bodyText}>{t.wentUp.p}</p>
          <Table head={t.wentUp.head}>
            <AnswerRow label={t.answerLabel} span={4} text={t.wentUp.answer} />
            {REVISION.map((row, i) => (
              <tr key={i}>
                <td className={styles.tdProvider}>{t.wentUp.car[i < 3 ? 0 : 1]}</td>
                <td style={{ whiteSpace: "nowrap", fontSize: "0.88rem" }}>{t.wentUp.days[i % 3]}</td>
                <td style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{t.wentUp.cell(yen(row.before[0]), yen(row.before[1]))}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{t.wentUp.cell(yen(row.after[0]), yen(row.after[1]))}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--accent)" }}>{t.wentUp.cell(yen(row.online[0]), yen(row.online[1]))}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ ...MUTED, marginTop: "1rem" }}>
            {t.wentUp.note}
          </p>
          <LastChecked keys={["release", "price", "jnto"]} />

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            {t.wentUp.beforeH3}
          </h3>
          <p className={styles.bodyText}>{t.wentUp.beforeP}</p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            {t.wentUp.oldH3}
          </h3>
          <p className={styles.bodyText}>{t.wentUp.oldP}</p>
        </section>

        {/* Where to buy */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{t.whereToBuy.label}</span>
          <h2 className={styles.sectionTitle}>{t.whereToBuy.h2}</h2>
          <p className={styles.bodyText}>{t.whereToBuy.p}</p>
          <Table head={t.whereToBuy.head}>
            <AnswerRow label={t.answerLabel} span={2} text={t.whereToBuy.answer} />
            {t.whereToBuy.rows.map((row) => (
              <tr key={row.channel}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.channel}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.how}</td>
              </tr>
            ))}
          </Table>
          <LastChecked keys={["online", "overseas", "exchange"]} />
          <p className={styles.bodyText}>{t.whereToBuy.three}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.whereToBuy.ctas[0]}
            </KlookLink>
            <KlookLink href={k(jrKansaiWideAreaPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.whereToBuy.ctas[1]}
            </KlookLink>
            <KlookLink href={k(jrTokyoWidePass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.whereToBuy.ctas[2]}
            </KlookLink>
            <KlookLink href={k(hokurikuArchPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.whereToBuy.ctas[3]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.whereToBuy.ctaNote}
          </p>
        </section>

        <EsimCtaTop />

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{t.worth.label}</span>
          <h2 className={styles.sectionTitle}>{t.worth.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {t.worth.p}
          </p>
          <Table head={t.worth.head}>
            <AnswerRow label={t.answerLabel} span={4} text={t.worth.answer} />
            {routeRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                  {yen(row.fares)}
                  <span style={{ display: "block", fontWeight: 400, color: "var(--text-faint)", fontSize: "0.78rem" }}>{row.calc}</span>
                </td>
                <td style={{ fontSize: "0.86rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.vsOnline}</td>
                <td style={{ fontSize: "0.86rem", fontWeight: 700, color: row.win ? "var(--accent)" : "var(--text)" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <LastChecked keys={["smartex", "hokurikuOneway", "price"]} />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {t.worth.faresNote}
          </p>
          <p className={styles.bodyText}>{t.worth.itineraries}</p>
          <p className={styles.bodyText}>{t.worth.regional}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.worth.cta}
            </KlookLink>
          </div>
        </section>

        {/* What is the JR Pass */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{t.what.label}</span>
          <h2 className={styles.sectionTitle}>{t.what.h2}</h2>
          {t.what.paras.map((para, i) => (
            <p key={i} className={styles.bodyText}>
              {para}
            </p>
          ))}
        </section>

        {/* Calculator (English tool, linked) */}
        <section className={styles.comparisonSection} id="jr-pass-calculator">
          <span className={styles.sectionLabel}>{t.calc.label}</span>
          <h2 className={styles.sectionTitle}>{t.calc.h2}</h2>
          <p className={styles.bodyText}>{t.calc.p}</p>
          <p className={styles.bodyText}>{t.calc.link}</p>
        </section>

        {/* Nozomi */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{t.nozomi.label}</span>
          <h2 className={styles.sectionTitle}>{t.nozomi.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {t.nozomi.p}
          </p>
          <Table head={t.nozomi.head}>
            <AnswerRow label={t.answerLabel} span={1} text={t.nozomi.answer} />
            {t.nozomi.sections.map((section, i) => (
              <tr key={section}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{section}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{NOZOMI_PRICES[i]}</td>
              </tr>
            ))}
          </Table>
          <LastChecked keys={["special"]} />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {t.nozomi.note}
          </p>
        </section>

        {/* Buy / skip */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>{t.verdict.label}</span>
          <h2 className={styles.sectionTitle}>{t.verdict.h2}</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>{t.verdict.buyLabel}</p>
              <ul className={styles.pickList}>
                {t.verdict.buy.map((item) => (
                  <li key={item}>
                    <span className={styles.proIcon}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>{t.verdict.skipLabel}</p>
              <ul className={styles.pickList}>
                {t.verdict.skip.map((item) => (
                  <li key={item}>
                    <span className={styles.conIcon}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.verdict.ctas[0]}
            </KlookLink>
            <KlookLink href={k(jrEastPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.verdict.ctas[1]}
            </KlookLink>
            <KlookLink href={k(hokurikuArchPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.verdict.ctas[2]}
            </KlookLink>
            <KlookLink href={k(jrKansaiAreaPass3276.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.verdict.ctas[3]}
            </KlookLink>
            <KlookLink href={k(klookEsim.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.verdict.ctas[4]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.verdict.ctaNote}
          </p>
        </section>

        {/* Alternatives */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{t.cheaper.label}</span>
          <h2 className={styles.sectionTitle}>{t.cheaper.h2}</h2>
          <p className={styles.bodyText}>{t.cheaper.p}</p>
          <div className={styles.stepsList}>
            {t.cheaper.alternatives.map((alt, i) => (
              <div key={alt.name} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>
                    {alt.name} <span style={{ fontWeight: 400, color: "var(--text-faint)" }}>— {alt.bestFor}</span>
                  </p>
                  <p className={styles.stepDesc}>{alt.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {t.cheaper.single}
          </p>
          <p className={styles.bodyText}>{t.cheaper.jrEast}</p>
          <p className={styles.bodyText}>{t.cheaper.gala}</p>
        </section>

        {/* Regional passes */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{t.regional.label}</span>
          <h2 className={styles.sectionTitle}>{t.regional.h2}</h2>
          <p className={styles.bodyText}>{t.regional.p}</p>
          <Table head={t.regional.head}>
            {t.regional.rows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>
                  {row.pass}
                  <span style={{ display: "block", fontWeight: 400, color: "var(--text-faint)", fontSize: "0.8rem" }}>{row.operator}</span>
                </td>
                <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.length}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.adds}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ ...MUTED, marginTop: "1rem" }}>
            {t.regional.note}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {t.regional.two}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(jrKansaiAreaPass3276.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.regional.ctas[0]}
            </KlookLink>
            <KlookLink href={k(jrKansaiMiniPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.regional.ctas[1]}
            </KlookLink>
            <KlookLink href={k(jrKansaiWideAreaPass.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.regional.ctas[2]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.regional.ctaNote}
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>{t.coverage.label}</span>
          <h2 className={styles.sectionTitle}>{t.coverage.h2}</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>{t.coverage.coveredLabel}</p>
              <ul className={styles.pickList}>
                {t.coverage.covered.map((item) => (
                  <li key={item}>
                    <span className={styles.proIcon}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>{t.coverage.notLabel}</p>
              <ul className={styles.pickList}>
                {t.coverage.not.map((item) => (
                  <li key={item}>
                    <span className={styles.conIcon}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            {t.coverage.ic}
          </p>
        </section>

        {/* How to buy and use */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>{t.howTo.label}</span>
          <h2 className={styles.sectionTitle}>{t.howTo.h2}</h2>
          <div className={styles.stepsList}>
            {t.howTo.steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={k(jrPassWholeJapan.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.howTo.ctas[0]}
            </KlookLink>
            <KlookLink href={k(jrKansaiAreaPass3276.url)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {t.howTo.ctas[1]}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {t.howTo.ctaNote}
          </p>
        </section>

        <BookingEsimCard lead={t.esimLead} />

        {/* Tips */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>{t.tips.label}</span>
          <h2 className={styles.sectionTitle}>{t.tips.h2}</h2>
          <div className={styles.whoForGrid}>
            {t.tips.items.map((tip, i) => (
              <div key={tip.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{TIP_ICONS[i]}</div>
                <p className={styles.whoForTitle}>{tip.title}</p>
                <p className={styles.whoForDesc}>{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <KlookTripPrep label={t.tripPrep.label} heading={t.tripPrep.heading} intro={t.tripPrep.intro} items={tripPrep} locale={locale} />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{t.morePasses[0]}</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{t.morePasses[1]}</p>
        </section>

        <EsimCtaBottom />

        {/* FAQ — with the English page's link lists under three answers */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>{t.faq.label}</span>
          <h2 className={styles.sectionTitle}>{t.faq.heading}</h2>
          <div className={styles.faqList}>
            {t.faq.items.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>
                    {i + 1}. {item.q}
                  </span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>
                  {item.a}
                  {item.links && (
                    <span style={{ display: "block", marginTop: "0.5rem" }}>
                      {item.links.map((l, j) => (
                        <span key={l.en}>
                          {j > 0 ? " · " : ""}
                          <Link href={h.href(l.en)} style={RED}>
                            {h.title(l.en, l.label)}
                          </Link>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        <Related items={t.related.map((r) => ({ href: h.href(r.en), title: h.title(r.en, r.title) }))} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{t.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{t.banner.desc}</p>
            <KlookLink href={k(jrPassWholeJapan.url)} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              {t.banner.cta}
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
