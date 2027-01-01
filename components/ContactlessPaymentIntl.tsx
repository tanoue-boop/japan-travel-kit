import type { CSSProperties, ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import BookingEsimCard from "./BookingEsimCard";
import KlookLink from "./KlookLink";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import { contactlessTripPrep, jrHarukaUrl, keiseiSkylinerUrl, klookEsim, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../lib/next-step";
import { simbyeTrackedUrl } from "../lib/simbye";
import { wiseLink, WISE_CARD_URL, WISE_REL } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, pairFor, routeOf, titleOf, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/contactless-payment-japan (task jtk-20270102-TR03).
 *
 * The English page's blocks in the same order: hero, disclosure, EsimCtaTop (the only partner block
 * above the first H2, as in English), the bold answer + the Yes/No table by place + the Suica button,
 * then the H2s: which payment works where (5 × 6 table) / which contactless card works best /
 * [next step: the English page's <NextStepCards /> renders English only, so its moneySet is written
 * out here, as in components/TravelCardIntl.tsx] / can I buy a subway ticket by card / can you tap a
 * Visa on trains / [KlookTripPrep, rendered by the page file because check-i18n parity reads the page
 * source] / [BookingEsimCard + which to book first] / network by network / do I still need Suica (+
 * Suica button) / where a card beats an IC card / PayPay / temples and small restaurants / prepay
 * table / how to get and top up an IC card / EsimCtaBottom (insurance) / FAQ (5) / related / banner.
 *
 * Figures, check dates and source URLs are the English page's constants, unchanged (that file keeps
 * them private and is not edited beyond hreflang): CHECKED 23 Oct 2026, CHECKED_NOV 12 Nov 2026,
 * TAP_CHECKED 28 Nov 2026, SITUATION_CHECKED 7 Dec 2026. The Suica listing, the ten KlookTripPrep
 * products and the next-step products are the English page's, on each edition's Klook locale path
 * with aid=119070 (data/klook-adids.json spare empty on 1 Jan 2027). Wise: wiseLink with the same
 * "contactless-payment-japan" pubref.
 */

export const CHECKED_ISO = "2026-10-23";
export const CHECKED_NOV_ISO = "2026-11-12";
export const TAP_CHECKED_ISO = "2026-11-28";
export const SITUATION_CHECKED_ISO = "2026-12-07";
/** WISE_VERIFIED.checkedAt ("21 Oct 2026") in lib/wise-links.ts. */
export const WISE_CHECKED_ISO = "2026-10-21";

export const contactlessDates = (locale: TranslatedLocale) => ({
  checked: dateLabel(CHECKED_ISO, locale),
  nov: dateLabel(CHECKED_NOV_ISO, locale),
  tap: dateLabel(TAP_CHECKED_ISO, locale),
  situation: dateLabel(SITUATION_CHECKED_ISO, locale),
  wise: dateLabel(WISE_CHECKED_ISO, locale),
});

/** The English page's official sources. */
export const SOURCES = {
  sevenEleven: "https://www.sej.co.jp/in/en/payment/",
  tokyoMetro: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  jntoFaq: "https://www.japan.travel/en/plan/faq/",
  jntoBudget: "https://www.japan.travel/en/plan/tips-for-budget-travels/",
  tokyoMetroCardFaq: "https://ssl.tokyometro.jp/support/faq_answer?lang=en&faqno=OpenFAQ-001730",
  tokyoMetroTapToRide: "https://www.tokyometro.jp/lang_en/ticket/index.html",
  tapToRide: "https://www.tokyometro.jp/en/ticket/tap-to-ride/index.html",
  jntoCards: "https://www.japan.travel/en/plan/credit-cards/",
  visaTransit: "https://www.visa.co.jp/pay-with-visa/featured-technologies/contactless/merchants-transit.html",
} as const;

/** The English page's Klook Suica listing (its SUICA_URL), before it moves to the edition's path. */
const SUICA_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F";

export const WISE_URL = wiseLink("contactless-payment-japan", WISE_CARD_URL);
export { WISE_REL };

/** The English page's in-text link style. */
export const LA = { color: "var(--accent)", fontWeight: 600 } as const;

const EN_MARK: Record<TranslatedLocale, string> = {
  ko: "(영어)",
  "zh-tw": "（英文）",
  "zh-cn": "（英文）",
  th: " (ภาษาอังกฤษ)",
};

/** The edition's own page for an English route, or null when that edition has none. */
function localRoute(enRoute: string, locale: TranslatedLocale): string | null {
  const pair = pairFor(enRoute);
  return pair ? routeOf(pair, locale) : null;
}

/**
 * An in-text link to another guide: the edition's own page when there is one, otherwise the English
 * page with hrefLang="en" and the English mark after the text.
 */
export function guideLinker(locale: TranslatedLocale) {
  return function G({ to, children, style = LA }: { to: string; children: ReactNode; style?: CSSProperties }) {
    const local = localRoute(to, locale);
    if (local) {
      return (
        <Link href={local} style={style}>
          {children}
        </Link>
      );
    }
    return (
      <Link href={to} hrefLang="en" style={style}>
        {children}
        {EN_MARK[locale]}
      </Link>
    );
  };
}

/** A related card: the edition's page under its own title, or the English page with the English mark. */
export function relatedFor(locale: TranslatedLocale, enRoute: string, enTitle: string): RelatedItem {
  const pair = pairFor(enRoute);
  const local = pair ? routeOf(pair, locale) : null;
  const title = pair ? titleOf(pair, locale) : null;
  if (local && title) return { href: local, title };
  return { href: enRoute, title: `${enTitle}${EN_MARK[locale]}` };
}

/** contactlessTripPrep (10 products) on the edition's Klook path, in its words. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
export function tripPrepItems(locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] {
  if (words.length !== contactlessTripPrep.length) throw new Error(`expected ${contactlessTripPrep.length} items, got ${words.length}`);
  return contactlessTripPrep.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
}

type Section = { label?: string; h2: string };
type Row3 = [string, string, string];
type NextCard = { kind: string; title: string; why: string; cta: string };
type Step = { title: string; desc: string };

export type ContactlessCopy = {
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
    /** The bold answer sentence and the line after it. */
    bold: string;
    after: string;
    headers: Row3;
    /** Row 1 is the answer and is shown bold. */
    rows: Row3[];
    sources: ReactNode;
    cta: string;
  };
  where: Section & {
    intro: ReactNode;
    methodHeader: string;
    columns: [string, string, string, string, string, string];
    /** Row 1 is the bottom line and is shown bold. */
    rows: { method: string; cells: [string, string, string, string, string, string] }[];
    sources: ReactNode;
  };
  best: Section & { bold: string; rest: ReactNode };
  nextStep: Section & { label: string; intro: string; cards: [NextCard, NextCard, NextCard, NextCard]; note: string };
  subway: Section & { label: string; bold: string; rest: string; headers: Row3; rows: Row3[]; sources: ReactNode };
  visa: Section & { bold: string; rest: ReactNode };
  bookingLead: string;
  bookFirst: ReactNode;
  networks: Section & { label: string; intro: string; headers: Row3; rows: Row3[]; rules: string; checked: ReactNode };
  suica: Section & { label: string; paras: [ReactNode, ReactNode, ReactNode, ReactNode]; cta: string };
  tap: Section & { label: string; paras: [ReactNode, ReactNode, ReactNode, ReactNode] };
  qr: Section & { label: string; paras: [string, string, string] };
  gaps: Section & { label: string; paras: [string, string, string, string, ReactNode] };
  prepay: Section & { label: string; paras: [string, string]; headers: Row3; rows: Row3[]; more: ReactNode };
  steps: Section & { label: string; intro: string; steps: Step[]; more: ReactNode };
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string; href: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      {s.label && <span className={styles.sectionLabel}>{s.label}</span>}
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const MUTED = { color: "var(--text-muted)" } as const;
const CONCLUSION_ROW = { fontWeight: 700, background: "var(--paper)" } as const;

export default function ContactlessPaymentIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: ContactlessCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's <KlookTripPrep>, after the Visa-on-trains section (id="before-you-land"). */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const suica = klookFor(SUICA_URL, locale);
  const nextUrls = [
    simbyeTrackedUrl(NEXT_STEP_PLACEMENT, "contactless-payment-japan"),
    klookFor(klookEsim.url, locale),
    klookFor(keiseiSkylinerUrl, locale),
    klookFor(jrHarukaUrl, locale),
  ];
  const updatedText = c.updatedPrefix(updatedLabel);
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
        <Disclosure />

        <EsimCtaTop />

        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <p className={styles.bodyText}>
            <strong>{c.answer.bold}</strong> {c.answer.after}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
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
                    <tr key={row[0]} style={i === 0 ? CONCLUSION_ROW : undefined}>
                      <td className={styles.tdProvider}>{row[0]}</td>
                      <td className={styles.tdPrice}>{row[1]}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", ...MUTED }}>{c.answer.sources}</p>
          <KlookLink href={suica} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            {c.answer.cta}
          </KlookLink>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>{c.where.h2}</h2>
          <p className={styles.bodyText}>{c.where.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{c.where.methodHeader}</th>
                    {c.where.columns.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.where.rows.map((row, r) => (
                    <tr key={row.method}>
                      <td className={styles.tdProvider}>{r === 0 ? <strong>{row.method}</strong> : row.method}</td>
                      {row.cells.map((cell, i) => (
                        <td key={i} style={{ fontSize: "0.85rem" }}>
                          {r === 0 ? <strong>{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", ...MUTED }}>{c.where.sources}</p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>{c.best.h2}</h2>
          <p className={styles.bodyText}>
            <strong>{c.best.bold}</strong> {c.best.rest}
          </p>
        </section>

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
          <Head2 s={c.subway} />
          <p className={styles.bodyText}>
            <strong>{c.subway.bold}</strong> {c.subway.rest}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.subway.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.subway.rows.map((row, i) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row[0]}</strong> : row[0]}</td>
                      <td className={styles.tdPrice}>{i === 0 ? <strong>{row[1]}</strong> : row[1]}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", ...MUTED }}>{c.subway.sources}</p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>{c.visa.h2}</h2>
          <p className={styles.bodyText}>
            <strong>{c.visa.bold}</strong> {c.visa.rest}
          </p>
        </section>

        <div id="before-you-land" />
        {tripPrep}
        <BookingEsimCard lead={c.bookingLead} />
        <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>{c.bookFirst}</p>

        <section className={styles.comparisonSection}>
          <Head2 s={c.networks} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.networks.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.networks.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.networks.rows.map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider}>{row[0]}</td>
                      <td className={styles.tdPrice}>{row[1]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", ...MUTED }}>{c.networks.rules}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem", ...MUTED }}>{c.networks.checked}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.suica} />
          {c.suica.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
          <KlookLink href={suica} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            {c.suica.cta}
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.tap} />
          {c.tap.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.qr} />
          {c.qr.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.gaps} />
          {c.gaps.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection} id="prepay">
          <Head2 s={c.prepay} />
          <p className={styles.bodyText}>{c.prepay.paras[0]}</p>
          <p className={styles.bodyText}>{c.prepay.paras[1]}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.prepay.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.prepay.rows.map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider}>{row[0]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row[1]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", ...MUTED }}>{c.prepay.more}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.steps} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.steps.intro}</p>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.steps.more}</p>
        </section>

        <EsimCtaBottom insurance />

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
