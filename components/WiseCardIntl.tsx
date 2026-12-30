import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import BookingEsimCard from "./BookingEsimCard";
import ArrivalQuickBlock from "./ArrivalQuickBlock";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import {
  klookEsim,
  naritaExpressRoundTripUrl,
  tokyoSubwayTicket,
  wiseCardPayBeforeLand,
  wiseCardTripPrep,
  type KlookTripPrepItem,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { wiseLink, WISE_REL, WISE_PRICING_URL } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/wise-card-japan (task jtk-20261231-TR03).
 *
 * The English page's blocks in the same order: the not-financial-advice box, EsimCtaTop (the only
 * partner block above the first H2, as on the English page), then the H2s — does Wise work (with
 * the Wise button and ArrivalQuickBlock "money-esim-h2") / 7-Eleven / [pay before you land] / where
 * it works / [bridge paragraph] / [Quick Answer box] / [BookingEsimCard] / fees / ATM fees by country
 * / which ATMs / the Japanese operator's fee / Apple Pay and Google Pay / Suica / Wise vs Revolut /
 * what is Wise / how to use / pros and cons / you still need cash / EsimCtaBottom / FAQ / [trip
 * prep] / related / closing banner.
 *
 * Both KlookTripPrep blocks are rendered in the page files (check-i18n parity reads the page source).
 *
 * Figures, check dates and source URLs are the English page's constants, unchanged (that file keeps
 * them private and is not edited beyond hreflang). Wise links and rel come from lib/wise-links with
 * the same "wise-card-japan" pubref. No currency is converted and no country card is added.
 */

export const WISE_URL = wiseLink("wise-card-japan");
export const WISE_FEES_URL = wiseLink("wise-card-japan", WISE_PRICING_URL);
export { WISE_REL };
export const PLAIN_REL = "noopener noreferrer nofollow";
export const KLOOK_REL = "sponsored nofollow noopener";

export const SEVEN_BANK_URL = "https://www.sevenbank.co.jp/intlcard/service.html";
export const SEVEN_BANK_EN_URL = "https://www.sevenbank.co.jp/intlcard/service2.html";
export const JAPAN_POST_URL = "https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html";
export const WISE_CARD_FEES_GB_URL = "https://wise.com/gb/pricing/card-fees";
export const WISE_CONVERT_GB_JPY_URL = "https://wise.com/gb/pricing/send-money?source=GBP&target=JPY";
export const WISE_SUICA_GUIDE_URL = "https://wise.com/sg/blog/suica-card-japan";
export const JR_EAST_SUICA_URL = "https://www.jreast.co.jp/multi/en/pass/suica.html";
export const SEVEN_ELEVEN_PAYMENT_URL = "https://www.sej.co.jp/in/en/payment/";
export const REVOLUT_ABROAD_URL = "https://www.revolut.com/blog/post/using-revolut-abroad/";

/** The English page's check dates, in the edition's date format. */
export function wiseCardDates(locale: TranslatedLocale) {
  const d = (iso: string) => dateLabel(iso, locale);
  return {
    /** LAST_CHECKED: fees, ATM limits, conversion, Suica rules. */
    last: d("2026-11-30"),
    /** CHECKED: the phone-wallet country lists. */
    wallets: d("2026-10-26"),
    /** The 7-Eleven / Seven Bank section (C01). */
    seven: d("2026-12-08"),
    /** The older ATM FAQ answers. */
    operators: d("2026-11-11"),
    /** Revolut's figures in the FAQ. */
    revolut: d("2026-11-29"),
  };
}

/** The English page's inline link styles. */
export const LA = { color: "var(--accent)", fontWeight: 600 } as const;
export const LR = { color: "var(--red)", fontWeight: 600 } as const;
export const LT = { color: "var(--text)", fontWeight: 600 } as const;
export const X = { target: "_blank", rel: PLAIN_REL } as const;

/** The three Klook products linked inline in the English body text, on the edition's Klook path. */
export const inlineKlook = (locale: TranslatedLocale) => ({
  esim: klookFor(klookEsim.url, locale),
  subway: klookFor(tokyoSubwayTicket.url, locale),
  nex: klookFor(naritaExpressRoundTripUrl, locale),
});

/** wiseCardPayBeforeLand / wiseCardTripPrep on the edition's Klook path, in its words. */
type Words = Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">;
const onLocale = (base: KlookTripPrepItem[], locale: TranslatedLocale, words: Words[]): KlookTripPrepItem[] => {
  if (words.length !== base.length) throw new Error(`expected ${base.length} items, got ${words.length}`);
  return base.map((item, i) => ({ ...item, ...words[i], url: klookFor(item.url, locale) }));
};
export const payBeforeLandItems = (locale: TranslatedLocale, words: Words[]) => onLocale(wiseCardPayBeforeLand, locale, words);
export const tripPrepItems = (locale: TranslatedLocale, words: Words[]) => onLocale(wiseCardTripPrep, locale, words);

type Section = { label: string; h2: string };
type Step = { title: string; desc: string };

export type WiseCardCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  badges: [string, string, string];
  notAdvice: ReactNode;
  answer: { h2: string; body: ReactNode; cta: string; arrivalLead: string };
  seven: Section & {
    intro: ReactNode;
    headers: [string, string, string];
    /** Row 1 is the answer and is shown bold. */
    rows: [string, string, string][];
    sources: ReactNode;
    cta: string;
  };
  where: Section & {
    intro: ReactNode;
    headers: [string, string, string, string];
    rows: [string, string, string, string][];
    sources: ReactNode;
  };
  bridge: { para: ReactNode; note: ReactNode };
  quick: { label: string; stats: [string, string][]; text: ReactNode; more: ReactNode };
  bookingLead: string;
  fees: Section & { intro: ReactNode; headers: [string, string, string]; rows: [string, string, string][]; sources: ReactNode };
  allowance: Section & { intro: ReactNode; headers: [string, string, string, string]; rows: [string, string, string, string][]; sources: ReactNode };
  atms: Section & { intro: ReactNode; headers: [string, string, string, string]; rows: [string, string, string, string][]; sources: ReactNode };
  operator: Section & { paras: [ReactNode, ReactNode, ReactNode]; cta: string };
  wallets: Section & { para: ReactNode };
  suica: Section & { para: ReactNode };
  revolut: Section & {
    paras: [ReactNode, ReactNode];
    headers: [string, string, string, string];
    rows: [string, string, string, string][];
    sources: ReactNode;
    more: ReactNode;
  };
  what: Section & { paras: [ReactNode, ReactNode] };
  how: Section & { steps: Step[]; cta: string };
  prosCons: Section & { prosLabel: string; consLabel: string; pros: string[]; cons: string[] };
  cash: Section & { paras: [ReactNode, ReactNode, ReactNode, ReactNode] };
  faqHeading: string;
  /** The five questions in FAQPage, as on the English page. */
  faq: FaqItem[];
  /** The English page's earlier questions, shown but outside FAQPage. */
  moreFaq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const NOTE = { marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" } as const;
const ANSWER_ROW = { fontWeight: 700, background: "var(--paper)" } as const;

/** A table whose first row is the answer, shown bold (the English page's verdict-first tables). */
function Table({ headers, rows, nowrapFirst = false, boldFirst = true }: { headers: string[]; rows: string[][]; nowrapFirst?: boolean; boldFirst?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row[0]}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (nowrapFirst ? { whiteSpace: "nowrap" } : undefined) : { fontSize: "0.88rem" }}
                  >
                    {boldFirst && r === 0 && c < row.length - 1 ? <strong>{cell}</strong> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function WiseCardIntl({
  copy: c,
  updated,
  updatedLabel,
  payBeforeLand,
  tripPrep,
}: {
  copy: WiseCardCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's "pay before you land" <KlookTripPrep>, after the 7-Eleven section. */
  payBeforeLand: ReactNode;
  /** The page's "rest of the pre-trip setup" <KlookTripPrep>, after the FAQ. */
  tripPrep: ReactNode;
}) {
  const locale = c.locale;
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
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>{c.notAdvice}</p>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <h2 className={styles.sectionTitle}>{c.answer.h2}</h2>
          <p className={styles.bodyText}>{c.answer.body}</p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ display: "inline-block", marginTop: "0.5rem" }}>
            {c.answer.cta}
          </a>
          <ArrivalQuickBlock placement="money-esim-h2" lead={c.answer.arrivalLead} />
        </section>

        <section className={styles.comparisonSection} id="seven-eleven">
          <Head2 s={c.seven} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.seven.intro}</p>
          <Table headers={c.seven.headers} rows={c.seven.rows} />
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>{c.seven.sources}</p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ display: "inline-block", marginTop: "0.75rem" }}>
            {c.seven.cta}
          </a>
        </section>

        {payBeforeLand}

        <section className={styles.comparisonSection} id="where-it-works">
          <Head2 s={c.where} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.where.intro}</p>
          <Table headers={c.where.headers} rows={c.where.rows} />
          <p className={styles.bodyText} style={NOTE}>{c.where.sources}</p>
        </section>

        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <p className={styles.bodyText}>{c.bridge.para}</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>{c.bridge.note}</p>
        </section>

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
            <p className={styles.verdictText}>{c.quick.text}</p>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>{c.quick.more}</p>
          </div>
        </div>

        <BookingEsimCard lead={c.bookingLead} />

        <section className={styles.comparisonSection} id="wise-fees-japan">
          <Head2 s={c.fees} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.fees.intro}</p>
          <Table headers={c.fees.headers} rows={c.fees.rows} nowrapFirst />
          <p className={styles.bodyText} style={NOTE}>{c.fees.sources}</p>
        </section>

        <section className={styles.comparisonSection} id="atm-fees">
          <Head2 s={c.allowance} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.allowance.intro}</p>
          <Table headers={c.allowance.headers} rows={c.allowance.rows} nowrapFirst boldFirst={false} />
          <p className={styles.bodyText} style={NOTE}>{c.allowance.sources}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.atms} />
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{c.atms.intro}</p>
          <Table headers={c.atms.headers} rows={c.atms.rows} boldFirst={false} />
          <p className={styles.bodyText} style={NOTE}>{c.atms.sources}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.operator} />
          <p className={styles.bodyText}>{c.operator.paras[0]}</p>
          <p className={styles.bodyText}>{c.operator.paras[1]}</p>
          <p className={styles.bodyText}>{c.operator.paras[2]}</p>
          <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL} style={{ marginTop: "0.5rem", display: "inline-block" }}>
            {c.operator.cta}
          </a>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.wallets} />
          <p className={styles.bodyText}>{c.wallets.para}</p>
        </section>

        <section className={styles.bodySection} id="suica">
          <Head2 s={c.suica} />
          <p className={styles.bodyText}>{c.suica.para}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.revolut} />
          <p className={styles.bodyText}>{c.revolut.paras[0]}</p>
          <p className={styles.bodyText}>{c.revolut.paras[1]}</p>
          <div style={{ marginTop: "1.25rem" }}>
            <Table headers={c.revolut.headers} rows={c.revolut.rows} nowrapFirst />
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.revolut.sources}</p>
          <p className={styles.bodyText}>{c.revolut.more}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.what} />
          <p className={styles.bodyText}>{c.what.paras[0]}</p>
          <p className={styles.bodyText}>{c.what.paras[1]}</p>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.how} />
          <div className={styles.stepsList}>
            {c.how.steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL} style={{ marginTop: "1.5rem", display: "inline-block" }}>
            {c.how.cta}
          </a>
        </section>

        <section className={styles.prosConsSection}>
          <Head2 s={c.prosCons} />
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>{c.prosCons.prosLabel}</p>
              <ul className={styles.pickList}>
                {c.prosCons.pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>{c.prosCons.consLabel}</p>
              <ul className={styles.pickList}>
                {c.prosCons.cons.map((p) => (
                  <li key={p}><span className={styles.conIcon}>−</span>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.cash} />
          <p className={styles.bodyText}>{c.cash.paras[0]}</p>
          <p className={styles.bodyText}>{c.cash.paras[1]}</p>
          <p className={styles.bodyText}>{c.cash.paras[2]}</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.cash.paras[3]}</p>
        </section>

        <EsimCtaBottom />

        <FaqList items={[...c.faq, ...c.moreFaq]} heading={c.faqHeading} />

        {tripPrep}

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <a href={WISE_URL} className={styles.ctaBannerBtn} target="_blank" rel={WISE_REL}>
              {c.banner.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
