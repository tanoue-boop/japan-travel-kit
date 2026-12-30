import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import BookingEsimCard from "./BookingEsimCard";
import FxFeeComparison from "./FxFeeComparison";
import ArrivalQuickBlock from "./ArrivalQuickBlock";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { FaqList, Related, Breadcrumb, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { currencyExchangePayBeforeLand, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { wiseLink, WISE_REL, WISE_PRICING_URL, WISE_CARD_URL, WISE_VERIFIED } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/currency-exchange-japan (task jtk-20261229-TR01).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order: the
 * answer with one Wise CTA, then ten section H2s (ATM or exchange / cost of each way / best place /
 * airport / cheaper than a counter / how much cash / which card / before you go / banks / card
 * instead of cash), the "pay before you land" KlookTripPrep (H3, rendered in the page file because
 * check-i18n parity reads the page source), the not-financial-advice box, FAQ, related guides and
 * the closing budget banner. Components as on the English page: ArrivalQuickBlock
 * (placement "money-esim-h2"), BookingEsimCard, FxFeeComparison (its words in
 * FxFeeComparisonCopy.ts), EsimCtaTop, EsimCtaBottom.
 *
 * The figures below are the English page's constants, copied unchanged (that page keeps them
 * private and its file is not edited beyond hreflang): same-day board rates of 9 Dec 2026, the
 * Revolut figures of 4 Nov 2026, the official source URLs. Wise links, rel and WISE_VERIFIED come
 * from lib/wise-links as on the English page, with the same "currency-exchange-japan" tag.
 */

// ---------------------------------------------------------------------------
// Figures — the English page's constants, unchanged.
// ---------------------------------------------------------------------------

export const WISE_URL = wiseLink("currency-exchange-japan", WISE_CARD_URL);
export const WISE_FEES_URL = wiseLink("currency-exchange-japan", WISE_PRICING_URL);
export { WISE_REL, WISE_VERIFIED };

export const CHECKED_ISO = "2026-12-09";
export const REVOLUT_CHECKED_ISO = "2026-11-04";

export const NARITA_EXCHANGE_URL = "https://www.narita-airport.jp/en/service/exchange/currency";
export const HANEDA_EXCHANGE_URL = "https://www.tokyo-haneda.com/en/service/facilities/exchange.html";
export const GPA_RATE_URL = "https://www.gpa-net.co.jp/en/passenger-service/rate/";
export const WCS_RATE_URL = "https://www.tokyo-card.co.jp/wcs/rate.php";
export const WISE_MID_URL = "https://wise.com/gb/currency-converter/usd-to-jpy-rate";
export const SEVEN_BANK_URL = "https://www.sevenbank.co.jp/intlcard/service.html";
export const JAPAN_POST_URL = "https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html";
export const REVOLUT_URL = "https://www.revolut.com/";
export const PLAIN_REL = "noopener noreferrer nofollow";

/** Same-day rates for buying yen with foreign cash (GPA 10:59, World Currency Shop 11:00, Wise mid-market). */
export const R = {
  usd: { airport: "¥156.49", city: "¥156.98", mid: "¥161.3", airportGap: "3.0%", cityGap: "2.7%" },
  eur: { airport: "¥168.85", city: "¥169.46", mid: "¥175.3", airportGap: "3.7%", cityGap: "3.3%" },
  gbp: { airport: "¥196.56", city: "¥196.75", mid: "¥210.1", airportGap: "6.4%", cityGap: "6.4%" },
} as const;
/** Range of every counter gap above. */
export const GAP_RANGE = "2.7–6.4%";

const MONTHS: Record<string, string> = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};
/** WISE_VERIFIED.checkedAt ("21 Oct 2026") as an ISO date, so each edition prints it in its own format. */
export const WISE_CHECKED_ISO = (() => {
  const [d, m, y] = WISE_VERIFIED.checkedAt.split(" ");
  return `${y}-${MONTHS[m.slice(0, 3)]}-${d.padStart(2, "0")}`;
})();
/** WISE_VERIFIED.freeAtmUk ("250 GBP/month") without the "/month", for the edition's own word order. */
export const WISE_FREE_UK = WISE_VERIFIED.freeAtmUk.replace(/\/month$/, "");

export const dl = (iso: string, locale: TranslatedLocale) => dateLabel(iso, locale);

/** Inline link style used throughout the English page. */
export const L = { color: "var(--accent)", fontWeight: 600 } as const;

/** currencyExchangePayBeforeLand (eSIM, N'EX, Skyliner, Haruka, Tokyo Subway Ticket, Fuji–Hakone tour) on the edition's Klook path. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
export const prepItems = (locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] =>
  currencyExchangePayBeforeLand.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

type Section = { label: string; h2: string };
export type OptionRow = { option: string; cost: string; hours: string; bestFor: string; conclusion?: boolean };

export type CurrencyExchangeCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  badges: [string, string, string];
  answer: ReactNode;
  answerCta: string;
  options: Section & { intro: ReactNode; arrivalLead: string; headers: [string, string, string, string]; rows: OptionRow[]; note: ReactNode };
  bookingLead: string;
  fee: Section & { intro: ReactNode };
  best: Section & { intro: ReactNode; ways: { title: string; body: string }[] };
  airport: Section & { paras: [ReactNode, ReactNode]; headers: [string, string]; rows: [string, string][]; note: ReactNode };
  cheaper: Section & { paras: [ReactNode, ReactNode, ReactNode]; cta: string; guideCta: string; guideHref: string };
  howMuch: Section & { para: ReactNode };
  cards: Section & { para: ReactNode };
  before: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  banks: Section & { paras: [ReactNode, ReactNode] };
  prepay: Section & { paras: [ReactNode, ReactNode] };
  notAdvice: ReactNode;
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string; href: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const NOTE = { marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" } as const;

export default function CurrencyExchangeIntl({
  copy: c,
  updated,
  updatedLabel,
  prep,
}: {
  copy: CurrencyExchangeCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's own <KlookTripPrep> ("pay before you land"), rendered under the card-vs-cash section. */
  prep: ReactNode;
}) {
  const locale = c.locale;
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(c.trail, c.route) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.h1, description: c.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{c.updatedPrefix(updatedLabel)}</p>
          <h1 className={styles.heroTitle}>{c.h1}</h1>
          <p className={styles.heroSubtitle}>{c.heroSubtitle}</p>
          <div className={styles.heroBadges}>
            {c.badges.map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Answer first, then the one CTA of the opening (as on the English page, F03 25 Dec 2026). */}
        <section className={styles.bodySection} style={{ marginBottom: "2rem" }}>
          <p className={styles.bodyText}>{c.answer}</p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            {c.answerCta}
          </a>
        </section>

        <section className={styles.comparisonSection} id="options">
          <Head2 s={c.options} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.options.intro}</p>
          <ArrivalQuickBlock placement="money-esim-h2" lead={c.options.arrivalLead} />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.options.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.options.rows.map((row) => (
                    <tr key={row.option} style={row.conclusion ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.options.note}</p>
        </section>

        <BookingEsimCard lead={c.bookingLead} />

        <section className={styles.comparisonSection}>
          <Head2 s={c.fee} />
          <p className={styles.bodyText}>{c.fee.intro}</p>
          <FxFeeComparison />
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.best} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.best.intro}</p>
          <div className={styles.stepsList}>
            {c.best.ways.map((item, i) => (
              <div key={item.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{item.title}</p>
                  <p className={styles.stepDesc}>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.airport} />
          <p className={styles.bodyText}>{c.airport.paras[0]}</p>
          <p className={styles.bodyText}>{c.airport.paras[1]}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.airport.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.airport.rows.map(([where, why]) => (
                    <tr key={where}>
                      <td className={styles.tdProvider}>{where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.airport.note}</p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <Head2 s={c.cheaper} />
          {c.cheaper.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL}>
              {c.cheaper.cta}
            </a>
            <Link
              href={c.cheaper.guideHref}
              hrefLang={c.cheaper.guideHref.startsWith("/guides/") ? "en" : undefined}
              className={styles.pickCtaInternal}
            >
              {c.cheaper.guideCta}
            </Link>
          </div>
        </section>

        <section className={styles.bodySection} id="how-much-yen">
          <Head2 s={c.howMuch} />
          <p className={styles.bodyText}>{c.howMuch.para}</p>
        </section>

        <section className={styles.whoForSection}>
          <Head2 s={c.cards} />
          <p className={styles.bodyText}>{c.cards.para}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.before} />
          {c.before.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.banks} />
          {c.banks.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection} id="prepay">
          <Head2 s={c.prepay} />
          {c.prepay.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <div id="pay-before-you-land">{prep}</div>

        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>{c.notAdvice}</p>
        </div>

        <EsimCtaBottom />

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
