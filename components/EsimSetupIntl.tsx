import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import EsimDaysTable from "./EsimDaysTable";
import EsimPriceCtas from "./EsimPriceCtas";
import { EsimCtaTop } from "./EsimCta";
import { figures } from "./EsimUnlimitedIntl";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, Disclosure, FaqList, KLOOK_REL, Related, TRAIL_BASE, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import {
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  esimProviders,
  findPlansForTrip,
  formatUsd,
  latestCheckedAt,
  siteCheapest,
  type EsimProviderId,
} from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { localGuide } from "../lib/attraction-prices-l10n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_JAPAN_DISCOUNT_URL } from "../lib/simbye";
import { JSONLD_LANG, LOCALE_PREFIX, dateLabel, pairFor, routeOf, titleOf, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/esim/how-to-set-up-esim-japan (task jtk-20261230-TR02).
 *
 * The English page's blocks in the same order: the short answer (EsimPageAnswer, its one Simbye
 * button the only CTA above the first H2, as in English), the answer paragraph, then the H2s —
 * before you fly [the 5 steps stay an H3] / how to buy online / where to buy / EsimDaysTable /
 * common mistakes / devices / where the settings are / iPad / Android tablet / dual SIM / when to
 * turn it on / what to try first / Fix 1–3 / Fix 4 APN / Fix 5 carrier lock / who to contact /
 * which eSIM / FAQ / related / closing banner. EsimPriceCtas twice and EsimCtaTop sit where the
 * English page has them; EsimDaysTable, EsimPriceCtas and EsimCtaTop render the edition's words.
 *
 * Every figure is the English page's: prices from data/esim-prices.json by its own rules (a week
 * with 3 GB / 10 GB: the cheapest fixed-data plan lasting 7+ days; the unlimited week), and its
 * check dates (checklist and where-to-buy 18 Dec 2026, airports 14 Dec 2026, steps 29 Nov 2026)
 * and source URLs. Each page file holds only its own words (SetupCopy). The screen labels are the
 * ones Apple's and Google's help pages show in that language (read 29 Dec 2026); where no such page
 * was read, the English label follows in brackets.
 */

const EN_ROUTE = "/guides/esim/how-to-set-up-esim-japan";
const BEST = "/guides/esim/best-esim-japan";

/** The English page's check dates, unchanged. */
const CHECKLIST_CHECKED = "2026-12-18";
const WHERE_CHECKED = "2026-12-18";
const AIRPORT_CHECKED = "2026-12-14";
const SETUP_CHECKED = "2026-11-29";

const fixedFor = (gb: number) => findPlansForTrip(7, gb).find((p) => !p.unlimited && !p.dailyCapGb) ?? null;
const WEEK_3GB = fixedFor(3);
const WEEK_10GB = fixedFor(10);
const WEEK_UNL = findPlansForTrip(7, 0).find((p) => p.unlimited) ?? null;
const S10 = cheapestAtLeastGb("simbye", 10);
const SIMBYE_FROM = cheapestPlan("simbye");
const CHEAPEST = siteCheapest();
const link = (id: EsimProviderId) => esimProviders.find((p) => p.id === id)?.affiliateUrl ?? "#";

export const SOURCES = {
  appleTravel: "https://support.apple.com/en-us/118227",
  appleSetup: "https://support.apple.com/en-us/118669",
  appleEid: "https://support.apple.com/en-us/108037",
  appleRoaming: "https://support.apple.com/en-us/109037",
  googleEid: "https://support.google.com/pixelphone/answer/10402530?hl=en",
  googleRoaming: "https://support.google.com/pixelphone/answer/2926415?hl=en",
  googleDual: "https://support.google.com/pixelphone/answer/9449293",
  simbyeHow: "https://simbye.com/pages/how-it-works",
  simbyeIphone: "https://simbye.com/blogs/blog/how-to-install-and-activate-esim-on-iphone-step-guide-2025",
  simbyeJapan: "https://simbye.com/products/esim-japan",
  sakura: "https://www.sakuramobile.jp/travel/esim/",
  narita: "https://www.narita-airport.jp/en/service/internet/rental/",
  haneda: "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  anyfone: "https://anyfone.jp/en/pages/japan-physical-sim",
  iij: "https://www.iij.ad.jp/en/news/pressrelease/2026/0617.html",
} as const;

const EN_MARK: Record<TranslatedLocale, string> = { ko: "(영어)", "zh-tw": "（英文）", "zh-cn": "（英文）", th: " (ภาษาอังกฤษ)" };

export function setupValues(locale: TranslatedLocale) {
  const f = figures(locale);
  const d = (iso: string) => dateLabel(iso, locale);
  const latest = latestCheckedAt();
  const planText = (p: { provider: string; name: string; priceUsd: number } | null) =>
    p ? `${formatUsd(p.priceUsd)} (${p.provider} ${f.planName(p.name)})` : "—";
  const fromLabel = (id: EsimProviderId) => {
    const p = cheapestPlan(id);
    return p ? `${formatUsd(p.priceUsd)} / ${f.planName(p.name)}` : "—";
  };
  const unlFrom = (id: EsimProviderId) => {
    const p = cheapestUnlimited(id, 1);
    return p ? `${formatUsd(p.priceUsd)} (${f.planName(p.name)})` : "—";
  };
  return {
    /** Localised date of the latest price read. */
    checked: latest ? d(latest.slice(0, 10)) : "—",
    weekRange: WEEK_3GB && WEEK_10GB ? `${formatUsd(WEEK_3GB.priceUsd)}–${formatUsd(WEEK_10GB.priceUsd)}` : null,
    week3: planText(WEEK_3GB),
    week10: planText(WEEK_10GB),
    weekUnl: planText(WEEK_UNL),
    from: CHEAPEST ? formatUsd(CHEAPEST.priceUsd) : null,
    checklistDate: d(CHECKLIST_CHECKED),
    whereDate: d(WHERE_CHECKED),
    airportDate: d(AIRPORT_CHECKED),
    setupDate: d(SETUP_CHECKED),
    /** Simbye's cheapest plan with 10 GB or more (the English short answer's plan). */
    s10: S10 ? { name: f.planName(S10.name), price: formatUsd(S10.priceUsd), withCode: formatUsd(S10.discountedUsd ?? S10.priceUsd) } : null,
    code: SIMBYE_DISCOUNT_CODE,
    simbyeFrom: SIMBYE_FROM ? formatUsd(SIMBYE_FROM.priceUsd) : null,
    airaloFrom: fromLabel("airalo"),
    esimgoFrom: fromLabel("esimgo"),
    sakuraFrom: fromLabel("sakura"),
    holaflyUnl: unlFrom("holafly"),
  };
}
export type SetupValues = ReturnType<typeof setupValues>;

/** Link to another guide: the edition's own page when there is one, else the English page with the mark. */
export type GuideLink = (enHref: string, text: string, opts?: { plain?: boolean }) => ReactNode;

type Step = { title: string; desc: ReactNode };
type ModelRow = { model: string; esim: string };

export type SetupCopy = {
  title: string;
  h1: string;
  desc: string;
  crumbs: { best: string; current: string };
  updated: (label: string) => string;
  heroSubtitle: string;
  badges: [string, string];
  shortAnswer: { label: string; text: string; simbyeCta: string; or: string; klookCta: string; airaloCta: string; best: string; note: string };
  intro: ReactNode;
  /** "Last checked:" with the edition's colon, and the separator before the source list. */
  last: string;
  checklist: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string, string, string];
    rows: { check: string; iphone: string; android: string; when: string }[];
    sources: [string, string, string, string, string, string];
  };
  ctaLeads: [string, string];
  steps: {
    label: string;
    h3: string;
    lead: string;
    headers: [string, string, string, string];
    rows: { step: string; iphone: string; android: string; time: string }[];
    sources: [string, string, string, string];
    timesNote: string;
    more: ReactNode;
  };
  buy: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  where: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string, string, string, string];
    rows: { where: string; get: string; number: string; price: string; hours: string }[];
    checkedLine: string;
    sources: [string, string, string, string, string, string];
  };
  landed: [ReactNode, ReactNode];
  mistakes: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string];
    rows: { mistake: string; fix: string }[];
    sources: [string, string, string];
    tail: string;
  };
  devices: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string];
    groups: { label: string; rows: ModelRow[]; note: string }[];
  };
  settings: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  ipad: { label: string; h2: string; lead: string; steps: Step[] };
  tablet: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  dual: { label: string; h2: string; tips: Step[] };
  activate: { label: string; h2: string; paras: [ReactNode, ReactNode] };
  trouble: { label: string; h2: string; items: Step[] };
  fixLabel: string;
  fixes: { title: string; steps: string[] }[];
  apn: { label: string; h2: string; lead: string; headers: [string, string]; providers: [string, string, string, string]; auto: string; iphone: ReactNode; android: ReactNode };
  locked: { label: string; h2: string; lead: string; steps: Step[] };
  support: { label: string; h2: string; lead: string; headers: [string, string]; channels: [string, string, string, string] };
  recommend: {
    label: string;
    h2: string;
    lead: string;
    headers: [string, string, string];
    bestFor: [string, string, string, string];
    from: (price: string) => string;
    dealCta: string;
    reviewCta: string;
    more: ReactNode;
  };
  more: ReactNode;
  faq: FaqItem[];
  /** English route and the title to show when that page has no edition (the edition's own title is used otherwise). */
  related: { en: string; title: string }[];
  banner: { title: string; desc: string; cta: string };
};

const LA = { color: "var(--accent)", fontWeight: 600 } as const;
const MUTED = { marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" } as const;
const X = { target: "_blank", rel: "noopener noreferrer" } as const;

function Sources({ items }: { items: [string, string][] }) {
  return (
    <>
      {items.map(([href, label], i) => (
        <span key={href + i}>
          {i > 0 ? ", " : ""}
          <a href={href} {...X}>
            {label}
          </a>
        </span>
      ))}
    </>
  );
}

export default function EsimSetupIntl({
  locale,
  makeCopy,
  updated,
}: {
  locale: TranslatedLocale;
  makeCopy: (v: SetupValues, G: GuideLink) => SetupCopy;
  updated: PageUpdated;
}) {
  const v = setupValues(locale);
  const G: GuideLink = (enHref, text, opts) => {
    const g = localGuide(enHref.split("#")[0], locale);
    const hash = enHref.includes("#") ? `#${enHref.split("#")[1]}` : "";
    return (
      <Link href={g.href + hash} hrefLang={g.english ? "en" : undefined} style={opts?.plain ? undefined : LA}>
        {text}
        {g.english ? EN_MARK[locale] : ""}
      </Link>
    );
  };
  const c = makeCopy(v, G);
  const route = `${LOCALE_PREFIX[locale]}${EN_ROUTE}`;
  const trail: Crumb[] = [...TRAIL_BASE[locale], { href: localGuide(BEST, locale).href, label: c.crumbs.best }, { label: c.crumbs.current }];
  const klookUrl = klookFor(klookEsim.url, locale);
  const updatedLabel = dateLabel(updated.iso, locale);
  const apnValues = ["auto", "auto", "auto", "plus.4g"];
  const recommendRows: { name: string; detail: string; href: string; internal?: boolean }[] = [
    { name: "Airalo", detail: c.recommend.from(v.airaloFrom), href: link("airalo") },
    { name: "Holafly", detail: c.recommend.from(v.holaflyUnl), href: "/guides/esim/holafly-japan-review", internal: true },
    { name: "eSIM Go", detail: c.recommend.from(v.esimgoFrom), href: link("esimgo") },
    { name: "Sakura Mobile", detail: c.recommend.from(v.sakuraFrom), href: link("sakura") },
  ];
  const related: RelatedItem[] = c.related.map((r) => {
    const pair = pairFor(r.en);
    const href = pair ? routeOf(pair, locale) : null;
    const title = pair ? titleOf(pair, locale) : null;
    return href && title ? { href, title } : { href: r.en, title: r.title + EN_MARK[locale] };
  });
  const holaflyReview = localGuide("/guides/esim/holafly-japan-review", locale);

  return (
    <>
      <Head>
        {seoTags({ route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route, headline: c.h1, description: c.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            <time dateTime={updated.iso}>{c.updated(updatedLabel)}</time>
          </p>
          <h1 className={styles.heroTitle}>{c.h1}</h1>
          <p className={styles.heroSubtitle}>{c.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {[c.updated(updatedLabel), ...c.badges].map((t) => (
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
            <span className={styles.verdictLabel}>{c.shortAnswer.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              {c.shortAnswer.text}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              {c.shortAnswer.simbyeCta}
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              {c.shortAnswer.or}{" "}
              <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} style={LA}>
                {c.shortAnswer.klookCta}
              </KlookLink>{" "}
              ·{" "}
              <a href={link("airalo")} target="_blank" rel="sponsored nofollow noopener" style={LA}>
                {c.shortAnswer.airaloCta}
              </a>{" "}
              · {G(BEST, c.shortAnswer.best)}
              <br />
              {c.shortAnswer.note}
            </p>
          </div>
        </div>

        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <p className={styles.bodyText}>{c.intro}</p>
        </section>

        {/* How do you get an eSIM for Japan before you fly? */}
        <section className={styles.comparisonSection} id="before-you-fly">
          <span className={styles.sectionLabel}>{c.checklist.label}</span>
          <h2 className={styles.sectionTitle}>{c.checklist.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.checklist.lead}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.checklist.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.checklist.rows.map((r, i) => (
                    <tr key={r.check}>
                      <td className={styles.tdProvider}>{r.check}</td>
                      <td>{i === 0 ? <strong>{r.iphone}</strong> : r.iphone}</td>
                      <td>{i === 0 ? <strong>{r.android}</strong> : r.android}</td>
                      <td>{r.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {c.last} {v.checklistDate} ·{" "}
            <Sources
              items={[
                [SOURCES.appleTravel, c.checklist.sources[0]],
                [SOURCES.appleSetup, c.checklist.sources[1]],
                [SOURCES.appleEid, c.checklist.sources[2]],
                [SOURCES.appleRoaming, c.checklist.sources[3]],
                [SOURCES.googleEid, c.checklist.sources[4]],
                [SOURCES.googleRoaming, c.checklist.sources[5]],
              ]}
            />
          </p>
        </section>

        <EsimPriceCtas placement="howto-checklist-ctas" lead={c.ctaLeads[0]} />

        {/* The 5 steps, iPhone and Android side by side */}
        <section className={styles.comparisonSection} id="setup-at-a-glance">
          <span className={styles.sectionLabel}>{c.steps.label}</span>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.35rem" }}>
            {c.steps.h3}
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.steps.lead}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.steps.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.steps.rows.map((r) => (
                    <tr key={r.step}>
                      <td className={styles.tdProvider}>{r.step}</td>
                      <td>{r.iphone}</td>
                      <td>{r.android}</td>
                      <td>{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {c.last} {v.setupDate} ·{" "}
            <Sources
              items={[
                [SOURCES.appleSetup, c.steps.sources[0]],
                [SOURCES.appleTravel, c.steps.sources[1]],
                [SOURCES.googleDual, c.steps.sources[2]],
                [SOURCES.simbyeHow, c.steps.sources[3]],
              ]}
            />{" "}
            {c.steps.timesNote} {c.steps.more}
          </p>
        </section>

        <section className={styles.bodySection} id="how-to-buy">
          <span className={styles.sectionLabel}>{c.buy.label}</span>
          <h2 className={styles.sectionTitle}>{c.buy.h2}</h2>
          <p className={styles.bodyText}>{c.buy.paras[0]}</p>
          <p className={styles.bodyText}>{c.buy.paras[1]}</p>
        </section>

        <section className={styles.comparisonSection} id="where-to-buy">
          <span className={styles.sectionLabel}>{c.where.label}</span>
          <h2 className={styles.sectionTitle}>{c.where.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.where.lead}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.where.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.where.rows.map((r, i) => (
                    <tr key={r.where}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{r.where}</strong> : r.where}</td>
                      <td>{r.get}</td>
                      <td>{r.number}</td>
                      <td>{r.price}</td>
                      <td>{r.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {c.where.checkedLine} ·{" "}
            <Sources
              items={[
                [SOURCES.simbyeJapan, c.where.sources[0]],
                [SOURCES.sakura, c.where.sources[1]],
                [SOURCES.narita, c.where.sources[2]],
                [SOURCES.haneda, c.where.sources[3]],
                [SOURCES.anyfone, c.where.sources[4]],
                [SOURCES.iij, c.where.sources[5]],
              ]}
            />
          </p>
        </section>

        <EsimPriceCtas placement="howto-where-ctas" lead={c.ctaLeads[1]} />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.landed[0]}</p>
          <p className={styles.bodyText}>{c.landed[1]}</p>
        </section>

        <EsimDaysTable />

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="common-mistakes">
          <span className={styles.sectionLabel}>{c.mistakes.label}</span>
          <h2 className={styles.sectionTitle}>{c.mistakes.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.mistakes.lead}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{c.mistakes.headers[0]}</th>
                    <th>{c.mistakes.headers[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.mistakes.rows.map((r) => (
                    <tr key={r.mistake}>
                      <td className={styles.tdProvider}>{r.mistake}</td>
                      <td>{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={MUTED}>
            {c.last} {v.setupDate} ·{" "}
            <Sources
              items={[
                [SOURCES.simbyeIphone, c.mistakes.sources[0]],
                [SOURCES.simbyeHow, c.mistakes.sources[1]],
                [SOURCES.appleTravel, c.mistakes.sources[2]],
              ]}
            />{" "}
            {c.mistakes.tail}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.devices.label}</span>
          <h2 className={styles.sectionTitle}>{c.devices.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            {c.devices.lead}
          </p>
          {c.devices.groups.map((group) => (
            <div key={group.label} style={{ marginBottom: "1.5rem" }}>
              <p className={styles.stepTitle} style={{ marginBottom: "0.5rem" }}>
                {group.label}
              </p>
              <div className={styles.tableWrap}>
                <div className={styles.tableScroll}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>{c.devices.headers[0]}</th>
                        <th>{c.devices.headers[1]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((r) => (
                        <tr key={r.model}>
                          <td className={styles.tdProvider}>{r.model}</td>
                          <td>{r.esim}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
                {group.note}
              </p>
            </div>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.settings.label}</span>
          <h2 className={styles.sectionTitle}>{c.settings.h2}</h2>
          <p className={styles.bodyText}>{c.settings.paras[0]}</p>
          <p className={styles.bodyText}>{c.settings.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>{c.ipad.label}</span>
          <h2 className={styles.sectionTitle}>{c.ipad.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {c.ipad.lead}
          </p>
          <StepCards steps={c.ipad.steps} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.tablet.label}</span>
          <h2 className={styles.sectionTitle}>{c.tablet.h2}</h2>
          <p className={styles.bodyText}>{c.tablet.paras[0]}</p>
          <p className={styles.bodyText}>{c.tablet.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>{c.dual.label}</span>
          <h2 className={styles.sectionTitle}>{c.dual.h2}</h2>
          <StepCards steps={c.dual.tips} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.activate.label}</span>
          <h2 className={styles.sectionTitle}>{c.activate.h2}</h2>
          <p className={styles.bodyText}>{c.activate.paras[0]}</p>
          <p className={styles.bodyText}>{c.activate.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>{c.trouble.label}</span>
          <h2 className={styles.sectionTitle}>{c.trouble.h2}</h2>
          <StepCards steps={c.trouble.items} />
        </section>

        {c.fixes.map((fix) => (
          <section key={fix.title} className={styles.installSection}>
            <span className={styles.sectionLabel}>{c.fixLabel}</span>
            <h2 className={styles.sectionTitle}>{fix.title}</h2>
            <div className={styles.stepsList}>
              {fix.steps.map((step, i) => (
                <div key={i} className={styles.stepCard}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div className={styles.stepBody}>
                    <p className={styles.stepDesc}>{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.apn.label}</span>
          <h2 className={styles.sectionTitle}>{c.apn.h2}</h2>
          <p className={styles.bodyText}>{c.apn.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{c.apn.headers[0]}</th>
                    <th>{c.apn.headers[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.apn.providers.map((p, i) => (
                    <tr key={p}>
                      <td className={styles.tdProvider}>{p}</td>
                      <td className={apnValues[i] === "auto" ? styles.ftSim : styles.tdPrice}>{apnValues[i] === "auto" ? c.apn.auto : apnValues[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.apn.iphone}
          </p>
          <p className={styles.bodyText}>{c.apn.android}</p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.locked.label}</span>
          <h2 className={styles.sectionTitle}>{c.locked.h2}</h2>
          <p className={styles.bodyText}>{c.locked.lead}</p>
          <StepCards steps={c.locked.steps} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.support.label}</span>
          <h2 className={styles.sectionTitle}>{c.support.h2}</h2>
          <p className={styles.bodyText}>{c.support.lead}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{c.support.headers[0]}</th>
                    <th>{c.support.headers[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {["Airalo", "eSIM Go", "Holafly", "Sakura Mobile"].map((p, i) => (
                    <tr key={p}>
                      <td className={styles.tdProvider}>{p}</td>
                      <td>{c.support.channels[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.recommend.label}</span>
          <h2 className={styles.sectionTitle}>{c.recommend.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            {c.recommend.lead}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {[...c.recommend.headers, ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recommendRows.map((r, i) => (
                    <tr key={r.name}>
                      <td className={styles.tdNetwork}>{c.recommend.bestFor[i]}</td>
                      <td className={styles.tdProvider}>{r.name}</td>
                      <td>{r.detail}</td>
                      <td>
                        {r.internal ? (
                          <Link href={holaflyReview.href} hrefLang={holaflyReview.english ? "en" : undefined} className={styles.tableBtn}>
                            {c.recommend.reviewCta}
                            {holaflyReview.english ? EN_MARK[locale] : ""}
                          </Link>
                        ) : (
                          <a href={r.href} className={styles.tableBtn} target="_blank" rel="noopener noreferrer nofollow">
                            {c.recommend.dealCta}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.recommend.more}
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.more}</p>
        </section>

        <FaqList items={c.faq} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <Link href={localGuide(BEST, locale).href} className={styles.ctaBannerBtn}>
              {c.banner.cta}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function StepCards({ steps }: { steps: Step[] }) {
  return (
    <div className={styles.stepsList}>
      {steps.map((step, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{step.title}</p>
            <p className={styles.stepDesc}>{step.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
