import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import BookingEsimCard from "./BookingEsimCard";
import EsimQuickLine from "./EsimQuickLine";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import {
  jrHarukaUrl,
  keiseiSkylinerUrl,
  klookEsim,
  wiseVsRevolutPayBeforeLand,
  wiseVsRevolutTripPrep,
  type KlookTripPrepItem,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../lib/next-step";
import { simbyeTrackedUrl } from "../lib/simbye";
import { wiseLink, WISE_REL, WISE_PRICING_URL } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/wise-vs-revolut-japan (task jtk-20261230-TR01).
 *
 * The English page's blocks in the same order: the answer, EsimQuickLine, the not-financial-advice
 * box, the Quick Answer box with its one Wise button (the only CTA above the first H2, as on the
 * English page), BookingEsimCard, EsimCtaTop, then the H2s — Wise or Revolut / [pay before you land,
 * H3] / next step / ATM fees / 7-Eleven / Suica and Apple Pay / when Wise / when Revolut / do I need
 * both / [trip prep, H2] / EsimCtaBottom / FAQ / stay connected / related / closing banner.
 *
 * Both KlookTripPrep blocks are rendered in the page files (check-i18n parity reads the page source).
 * The English page's <NextStepCards /> renders English only, so its moneySet (Simbye tagged
 * "wise-vs-revolut-japan", Klook eSIM, Skyliner, Haruka) is written out here with the edition's words.
 *
 * Figures, check dates and source URLs are the English page's constants, unchanged (that file keeps
 * them private and is not edited beyond hreflang). Wise links and rel come from lib/wise-links with
 * the same "wise-vs-revolut-japan" tag; Revolut stays a plain link as on the English page.
 */

export const WISE_URL = wiseLink("wise-vs-revolut-japan");
export const WISE_FEES_URL = wiseLink("wise-vs-revolut-japan", WISE_PRICING_URL);
export { WISE_REL };
export const REVOLUT_URL = "https://www.revolut.com/";
export const PLAIN_REL = "noopener noreferrer nofollow";

export const REVOLUT_JP_PLANS_URL = "https://www.revolut.com/en-JP/our-pricing-plans/";
export const REVOLUT_JP_CASH_URL = "https://help.revolut.com/en-JP/help/inactive-faqs/why-did-the-atm-charge-a-fee-for-my-cash-withdrawal/";
export const REVOLUT_JP_FX_URL = "https://help.revolut.com/en-JP/help/wealth/exchanging-money/how-much-does-it-cost-to-make-an-exchange/will-i-be-charged-for-exchanging-foreign-currencies/";
export const REVOLUT_UK_CASH_URL = "https://help.revolut.com/help/inactive-faqs/why-did-the-atm-charge-a-fee-for-my-cash-withdrawal/";
export const REVOLUT_JP_CARD_URL = "https://help.revolut.com/en-JP/help/cards/card-order/fees-for-ordering-a-card/";
export const WISE_APPLE_PAY_URL = "https://wise.com/help/articles/2935788/how-do-i-use-my-wise-card-with-apple-pay";
export const WISE_SUICA_URL = "https://wise.com/au/blog/how-to-get-a-suica-card";
export const APPLE_TRANSIT_URL = "https://support.apple.com/en-us/120474";
export const SEVEN_BANK_SERVICE_URL = "https://www.sevenbank.co.jp/intlcard/service.html";
const WISE_GB_CARD_FEES = "https://wise.com/gb/pricing/card-fees";

/** The English page's CHECKED ("29 November 2026"). */
export const CHECKED_ISO = "2026-11-29";
export const checked = (locale: TranslatedLocale) => dateLabel(CHECKED_ISO, locale);

/** Inline link style of the English page's body text. */
export const L = { fontWeight: 600 } as const;
export const LA = { color: "var(--accent)", fontWeight: 600 } as const;
export const X = { target: "_blank", rel: PLAIN_REL } as const;

/** wiseVsRevolutPayBeforeLand / wiseVsRevolutTripPrep on the edition's Klook path, in its words. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
const onLocale = (base: KlookTripPrepItem[], locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] => {
  if (words.length !== base.length) throw new Error(`expected ${base.length} items, got ${words.length}`);
  return base.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
};
export const payBeforeLandItems = (locale: TranslatedLocale, words: Words[]) => onLocale(wiseVsRevolutPayBeforeLand, locale, words);
export const tripPrepItems = (locale: TranslatedLocale, words: Words[]) => onLocale(wiseVsRevolutTripPrep, locale, words);

type Section = { label: string; h2: string };
type Point = { title: string; desc: string };
type NextCard = { kind: string; title: string; why: string; cta: string };

export type WiseVsRevolutCopy = {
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
  notAdvice: ReactNode;
  quick: { label: string; stats: [string, string][]; bottomLine: ReactNode; cta: string; more: ReactNode };
  bookingLead: string;
  /** "Last checked" label used under the tables. */
  lastChecked: string;
  compare: Section & {
    intro: ReactNode;
    caption: ReactNode;
    headers: [string, string, string];
    rows: { feature: string; wise: string; revolut: string }[];
    sources: ReactNode;
  };
  nextStep: Section & { intro: string; cards: [NextCard, NextCard, NextCard, NextCard]; note: string };
  atm: Section & {
    intro: ReactNode;
    caption: ReactNode;
    headers: [string, string, string, string, string];
    rows: { account: string; wise: string; standard: string; premium: string; metal: string }[];
    paras: [ReactNode, ReactNode];
    sources: ReactNode;
    revolutCashLabel: string;
  };
  seven: Section & { paras: [ReactNode, ReactNode] };
  phone: Section & { paras: [ReactNode, ReactNode] };
  wise: Section & { points: Point[]; cta: string };
  revolut: Section & { points: Point[]; cta: string };
  verdict: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  faqHeading: string;
  faq: FaqItem[];
  esim: Section & { para: ReactNode; cta: string };
  related: RelatedItem[];
  banner: { title: string; desc: string; wiseCta: string; revolutCta: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

function Points({ items }: { items: Point[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((point, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{point.title}</p>
            <p className={styles.stepDesc}>{point.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const CAPTION = { captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", color: "var(--text-muted)", textAlign: "left" } as const;
const LAST = { fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function WiseVsRevolutIntl({
  copy: c,
  updated,
  updatedLabel,
  payBeforeLand,
  tripPrep,
}: {
  copy: WiseVsRevolutCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's "pay before you land" <KlookTripPrep headingLevel={3}>, under the comparison table. */
  payBeforeLand: ReactNode;
  /** The page's "what to pay by card before you fly" <KlookTripPrep>, after the bottom line. */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
  const nextUrls = [
    simbyeTrackedUrl(NEXT_STEP_PLACEMENT, "wise-vs-revolut-japan"),
    klookFor(klookEsim.url, locale),
    klookFor(keiseiSkylinerUrl, locale),
    klookFor(jrHarukaUrl, locale),
  ];
  const lastLine = (revolutHref: string, revolutLabel: string) => (
    <p className={styles.bodyText} style={LAST}>
      {c.lastChecked}: {checked(locale)} ·{" "}
      <a href={WISE_GB_CARD_FEES} {...X}>wise.com/gb/pricing/card-fees</a> ·{" "}
      <a href={revolutHref} {...X}>{revolutLabel}</a>
    </p>
  );
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(c.trail, c.route) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.title, description: c.desc, updated, inLanguage: JSONLD_LANG[locale] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            <time dateTime={updated.iso}>{c.updatedPrefix(updatedLabel)}</time>
          </p>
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
        <p className={styles.bodyText}>{c.answer}</p>

        <EsimQuickLine />

        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>{c.notAdvice}</p>
        </div>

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
            <p className={styles.verdictText}>{c.quick.bottomLine}</p>
            <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
              {c.quick.cta}
            </a>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>{c.quick.more}</p>
          </div>
        </div>

        <BookingEsimCard lead={c.bookingLead} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.compare} />
          <p className={styles.bodyText}>{c.compare.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={CAPTION}>{c.compare.caption}</caption>
                <thead>
                  <tr>
                    {c.compare.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.wise}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.revolut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.compare.sources}</p>
          {lastLine(REVOLUT_JP_PLANS_URL, "revolut.com/en-JP/our-pricing-plans")}
        </section>

        {payBeforeLand}

        {/* The localized counterpart of the English page's <NextStepCards /> (lib/next-step.ts, moneySet). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <Head2 s={c.nextStep} />
          <p className={styles.bodyText}>{c.nextStep.intro}</p>
          <div className={styles.sameDayGrid}>
            {c.nextStep.cards.map((card, i) => (
              <KlookLink key={nextUrls[i]} href={nextUrls[i]} target="_blank" rel="sponsored nofollow noopener" className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            {c.nextStep.note}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.atm} />
          <p className={styles.bodyText}>{c.atm.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={CAPTION}>{c.atm.caption}</caption>
                <thead>
                  <tr>
                    {c.atm.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.atm.rows.map((row) => (
                    <tr key={row.account}>
                      <td className={styles.tdProvider}>{row.account}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.wise}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.standard}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.premium}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.metal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.atm.paras[0]}</p>
          <p className={styles.bodyText}>{c.atm.paras[1]}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.atm.sources}</p>
          {lastLine(REVOLUT_UK_CASH_URL, c.atm.revolutCashLabel)}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.seven} />
          <p className={styles.bodyText}>{c.seven.paras[0]}</p>
          <p className={styles.bodyText}>{c.seven.paras[1]}</p>
          <p className={styles.bodyText} style={LAST}>
            {c.lastChecked}: {checked(locale)} ·{" "}
            <a href={SEVEN_BANK_SERVICE_URL} {...X}>sevenbank.co.jp/intlcard/service.html</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.phone} />
          <p className={styles.bodyText}>{c.phone.paras[0]}</p>
          <p className={styles.bodyText}>{c.phone.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.wise} />
          <Points items={c.wise.points} />
          <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL} style={{ marginTop: "1.5rem", display: "inline-block" }}>
            {c.wise.cta}
          </a>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.revolut} />
          <Points items={c.revolut.points} />
          <a href={REVOLUT_URL} className={styles.pickCta} target="_blank" rel={PLAIN_REL} style={{ marginTop: "1.5rem", display: "inline-block" }}>
            {c.revolut.cta}
          </a>
        </section>

        <section className={styles.verdictSection}>
          <Head2 s={c.verdict} />
          <p className={styles.verdictText}>{c.verdict.paras[0]}</p>
          <p className={styles.verdictText}>{c.verdict.paras[1]}</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.verdict.paras[2]}</p>
        </section>

        {tripPrep}

        <EsimCtaBottom />

        <FaqList items={c.faq} heading={c.faqHeading} />

        <section className={styles.bodySection}>
          <Head2 s={c.esim} />
          <p className={styles.bodyText}>{c.esim.para}</p>
          <KlookLink
            href={klookFor(klookEsim.url, locale)}
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            {c.esim.cta}
          </KlookLink>
        </section>

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <a href={WISE_URL} className={styles.ctaBannerBtn} target="_blank" rel={WISE_REL}>
                {c.banner.wiseCta}
              </a>
              <a href={REVOLUT_URL} className={styles.ctaBannerBtn} target="_blank" rel={PLAIN_REL}>
                {c.banner.revolutCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
