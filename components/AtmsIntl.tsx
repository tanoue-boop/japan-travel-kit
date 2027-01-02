import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import { atmsPayBeforeLand, jrHarukaUrl, keiseiSkylinerUrl, klookEsim, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../lib/next-step";
import { simbyeTrackedUrl } from "../lib/simbye";
import { wiseLink, WISE_CARD_URL, WISE_REL } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/atms-in-japan (task jtk-20270103-TR02).
 *
 * The English page's blocks in its order, with one change above the first H2: hero, the bold answer +
 * the five-network answer table + sources, the Quick Answer box with the Wise button (the page's main
 * CTA and the only partner block above the first H2 — the English page also has KlookTripPrep "Pay
 * before you land" and EsimCtaTop there; the one-ad rule of 21 Dec 2026 moves them below), then the
 * H2s: which ATMs accept foreign cards (network table) / [KlookTripPrep, rendered by the page file
 * because check-i18n parity reads the page source] / [next step: the English page's <NextStepCards />
 * renders English only, so its moneySet is written out here] / fees (+ EsimCtaTop) / 24 hours /
 * limits / Wise or Revolut (+ Wise button) / how much cash / Seven Bank / Japan Post Bank / how to use
 * (6 steps) / tips / EsimCtaBottom / FAQ (11, the first 5 in FAQPage as in English) / related.
 *
 * Figures, check dates and source URLs are the English page's (that file keeps them private and is not
 * edited beyond hreflang): CHECKED 26 Oct 2026, RECHECKED 5 Dec 2026, Wise 30 Nov 2026, Revolut
 * 29 Nov 2026. The six KlookTripPrep products (atmsPayBeforeLand) and the next-step products are the
 * English page's, on each edition's Klook locale path with aid=119070 (data/klook-adids.json spare
 * empty on 2 Jan 2027). Wise: wiseLink with the same "atms-in-japan" pubref.
 */

export const CHECKED_ISO = "2026-10-26";
export const RECHECKED_ISO = "2026-12-05";
export const WISE_FEES_ISO = "2026-11-30";
export const REVOLUT_FEES_ISO = "2026-11-29";

export const atmsDates = (locale: TranslatedLocale) => ({
  checked: dateLabel(CHECKED_ISO, locale),
  rechecked: dateLabel(RECHECKED_ISO, locale),
  wise: dateLabel(WISE_FEES_ISO, locale),
  revolut: dateLabel(REVOLUT_FEES_ISO, locale),
});

/** The English page's official sources. */
export const ATM_SOURCES = {
  sevenBank: "https://www.sevenbank.co.jp/intlcard/card.html",
  sevenBankLang: "https://www.sevenbank.co.jp/intlcard/service.html",
  jpBank: "https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html",
  aeon: "https://www.aeonbank.co.jp/atm/en/page02/",
  aeonFaq: "https://www.aeonbank.co.jp/atm/en/page04/",
  lawson: "https://www.lawsonbank.jp/international/en/",
  enet: "https://www.enetcom.co.jp/intl/",
} as const;

export const WISE_URL = wiseLink("atms-in-japan", WISE_CARD_URL);
export { WISE_REL };

/** atmsPayBeforeLand (6 products) on the edition's Klook path, in its words. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
export function atmsTripPrepItems(locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] {
  if (words.length !== atmsPayBeforeLand.length) throw new Error(`expected ${atmsPayBeforeLand.length} items, got ${words.length}`);
  return atmsPayBeforeLand.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
}

type Section = { label: string; h2: string };
type NextCard = { kind: string; title: string; why: string; cta: string };
type Step = { title: string; desc: string };
type AnswerRow = { name: string; fee: string; limit: string; hours: string; english: string };
type NetworkRow = { name: string; sub: string; where: string; brands: string; fee: string; hours: string; limit: string };

export type AtmsCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The last two badges; the first is the updated label, as on the English page. */
  badges: [string, string];
  answer: {
    bold: string;
    rest: ReactNode;
    headers: [string, string, string, string, string];
    /** Row 1 is the answer and is shown bold. */
    rows: AnswerRow[];
    sources: ReactNode;
  };
  quick: {
    label: string;
    stats: [[string, string], [string, string], [string, string]];
    bold: string;
    rest: string;
    cta: string;
    note: string;
  };
  which: Section & {
    intro: string;
    headers: [string, string, string, string, string, string];
    rows: NetworkRow[];
    sources: ReactNode;
    note: string;
  };
  nextStep: Section & { intro: string; cards: [NextCard, NextCard, NextCard, NextCard]; note: string };
  fees: Section & {
    lead: ReactNode;
    headers: [string, string, string];
    rows: [string, string, string][];
    sources: ReactNode;
    paras: [ReactNode, ReactNode];
  };
  hours: Section & { paras: [string, string] };
  limits: Section & { paras: [string, ReactNode] };
  cards: Section & { bold: string; rest: string; second: string; cta: string; more: ReactNode };
  howMuch: Section & { bold: string; rest: string; paras: [ReactNode, ReactNode] };
  seven: Section & { paras: [string, string] };
  post: Section & { paras: [string, string] };
  steps: Section & { steps: Step[] };
  tips: Section & { items: string[] };
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
};

/** The first FAQ_SCHEMA_COUNT questions go into FAQPage, as on the English page. */
const FAQ_SCHEMA_COUNT = 5;

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const MUTED = { color: "var(--text-muted)" } as const;

export default function AtmsIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: AtmsCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's <KlookTripPrep>, after the first H2 section (id="pay-before-you-land"). */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const nextUrls = [
    simbyeTrackedUrl(NEXT_STEP_PLACEMENT, "atms-in-japan"),
    klookFor(klookEsim.url, locale),
    klookFor(keiseiSkylinerUrl, locale),
    klookFor(jrHarukaUrl, locale),
  ];
  const updatedText = c.updatedPrefix(updatedLabel);
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq.slice(0, FAQ_SCHEMA_COUNT)) }} />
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
          <p className={styles.bodyText}>
            <strong>{c.answer.bold}</strong> {c.answer.rest}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.answer.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.answer.rows.map((row, i) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>
                        {i === 0 ? <strong>{row.name}</strong> : row.name}
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>{row.fee}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>{row.limit}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.english}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", ...MUTED }}>{c.answer.sources}</p>
        </section>

        {/* Quick Answer Box — the Wise button is the one partner link above the first H2. */}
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
            <p className={styles.verdictText}>
              <strong>{c.quick.bold}</strong> {c.quick.rest}
            </p>
            <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ display: "inline-block", marginTop: "1rem" }}>
              {c.quick.cta}
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>{c.quick.note}</p>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <Head2 s={c.which} />
          <p className={styles.bodyText}>{c.which.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.which.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.which.rows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "150px" }}>
                        {row.name}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.sub}</span>
                      </td>
                      <td style={{ fontSize: "0.82rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.brands}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.fee}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.hours}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.82rem", minWidth: "150px" }}>{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>{c.which.sources}</p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.84rem", ...MUTED }}>{c.which.note}</p>
        </section>

        <div id="pay-before-you-land">{tripPrep}</div>

        {/* The localized counterpart of the English page's <NextStepCards /> (lib/next-step.ts, moneySet). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <Head2 s={c.nextStep} />
          <p className={styles.bodyText}>{c.nextStep.intro}</p>
          <div className={styles.sameDayGrid}>
            {c.nextStep.cards.map((card, i) => (
              <KlookLink key={nextUrls[i]} href={nextUrls[i]} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", ...MUTED }}>{c.nextStep.note}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.fees} />
          <p className={styles.bodyText}>{c.fees.lead}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.fees.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.fees.rows.map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider}>{row[0]}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row[1]}</td>
                      <td className={styles.tdPrice}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", ...MUTED }}>{c.fees.sources}</p>
          <p className={styles.bodyText}>{c.fees.paras[0]}</p>
          <p className={styles.bodyText}>{c.fees.paras[1]}</p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <Head2 s={c.hours} />
          <p className={styles.bodyText}>{c.hours.paras[0]}</p>
          <p className={styles.bodyText}>{c.hours.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.limits} />
          <p className={styles.bodyText}>{c.limits.paras[0]}</p>
          <p className={styles.bodyText}>{c.limits.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.cards} />
          <p className={styles.bodyText}>
            <strong>{c.cards.bold}</strong> {c.cards.rest}
          </p>
          <p className={styles.bodyText}>{c.cards.second}</p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            {c.cards.cta}
          </a>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.cards.more}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.howMuch} />
          <p className={styles.bodyText}>
            <strong>{c.howMuch.bold}</strong> {c.howMuch.rest}
          </p>
          <p className={styles.bodyText}>{c.howMuch.paras[0]}</p>
          <p className={styles.bodyText}>{c.howMuch.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.seven} />
          <p className={styles.bodyText}>{c.seven.paras[0]}</p>
          <p className={styles.bodyText}>{c.seven.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.post} />
          <p className={styles.bodyText}>{c.post.paras[0]}</p>
          <p className={styles.bodyText}>{c.post.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.steps} />
          <div className={styles.stepsList}>
            {c.steps.steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.tips} />
          <ul className={styles.bodyList}>
            {c.tips.items.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} heading={c.faqHeading} />

        <Related items={c.related} />
      </div>
    </>
  );
}

/** Re-exported so the page files take every helper from one place. */
export { guideLinker, relatedFor, LA } from "./ContactlessPaymentIntl";
