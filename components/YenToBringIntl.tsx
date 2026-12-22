import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import EsimQuickLine from "./EsimQuickLine";
import BookingEsimCard from "./BookingEsimCard";
import ArrivalQuickBlock from "./ArrivalQuickBlock";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, Disclosure, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { howMuchYenTripPrep, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { wiseLink, WISE_REL, WISE_CARD_URL } from "../lib/wise-links";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/how-much-yen-to-bring-japan (task jtk-20261223-TR02).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order; each
 * pages/<locale>/guides/money/how-much-yen-to-bring-japan.tsx holds only its own words (YenCopy),
 * like components/TravelCardIntl.tsx. Nothing here adds a fact the English page does not state, and
 * no amount is converted into another currency: the yen figures are the English page's.
 *
 * Partner links are the English page's: the one Wise link built by
 * wiseLink("how-much-yen-to-bring-japan", WISE_CARD_URL) on both buttons, EsimQuickLine,
 * ArrivalQuickBlock (placement "money-esim-h2"), EsimCtaTop / EsimCtaBottom and BookingEsimCard, and
 * the eight KlookTripPrep products of howMuchYenTripPrep moved onto the edition's Klook locale path
 * with klookFor().
 */

export const WISE_CARD_CTA = wiseLink("how-much-yen-to-bring-japan", WISE_CARD_URL);
export { WISE_REL };
/** The inline link style the English page uses in its body text. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;
/** The English page's style for the "money in Japan" link in the opening answer. */
export const LT = { color: "var(--text)", fontWeight: 600 } as const;
export const EXT = "noopener noreferrer";

export const SEVEN_BANK_URL = "https://www.sevenbank.co.jp/intlcard/service.html";
export const JP_BANK_URL = "https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html";
export const CUSTOMS_URL = "https://www.customs.go.jp/english/c-answer_e/keitaibetsuso/7305_e.htm";
export const JNTO_CARDS_URL = "https://www.japan.travel/en/plan/credit-cards/";
export const JNTO_CASHLESS_URL = "https://www.japan.travel/en/plan/cashless-payments-in-japan/";
export const JNTO_CURRENCY_URL = "https://www.japan.travel/en/plan/currency/";
export const METI_URL = "https://www.meti.go.jp/press/2025/03/20260331006/20260331006.html";
export const WISE_FEES_UK_URL = "https://wise.com/gb/pricing/card-fees";
export const REVOLUT_FEES_URL = "https://www.revolut.com/legal/standard-fees/";

/** The English page's check dates, in the edition's date format. */
export function yenDates(locale: TranslatedLocale) {
  const d = (iso: string) => dateLabel(iso, locale);
  return {
    official: d("2026-10-29"),
    admissions: d("2026-10-19"),
    prices: d("2026-10-27"),
    taxfree: d("2026-10-28"),
    atm: d("2026-11-11"),
    atmGuide: d("2026-10-26"),
    wise: d("2026-10-26"),
    today: d("2026-11-20"),
    budgetPage: d("2026-10-27"),
    recheck: d("2026-12-07"),
  };
}

const NOTE = { fontSize: "0.84rem", color: "var(--text-muted)" } as const;
const H3_STYLE = { fontSize: "1.05rem", fontWeight: 700, margin: "1.25rem 0 0.4rem" } as const;
const CONCLUSION_ROW = { fontWeight: 700, background: "var(--paper)" } as const;
const FIRST_ROW = { fontWeight: 600 } as const;

type Section = { label: string; h2: string };

export type YenCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  /** The two badges after the "updated" one: floats by trip length, official figures checked. */
  badges: [string, string];
  answer: ReactNode;
  sevenDay: Section & {
    para: ReactNode;
    arrivalLead: string;
    headers: [string, string, string];
    /** [item, amount, note]; the first row is the answer row. */
    rows: [string, string, string][];
    note: ReactNode;
    cta: string;
  };
  tripPrep: { heading: string; intro: string; items: Omit<KlookTripPrepItem, "url">[] };
  perDay: Section & {
    para: ReactNode;
    headers: [string, string, string, string];
    rows: [string, string, string, string][];
    note: ReactNode;
  };
  short: Section & { para: ReactNode; items: { h3: string; para: ReactNode }[] };
  whereNeeded: { label: string; para: ReactNode; note: ReactNode };
  quick: { label: string; sub: string; stats: [string, string][]; text: ReactNode };
  float: Section & {
    para: ReactNode;
    headers: [string, string, string, string, string];
    rows: [string, string, string, string, string][];
    note: ReactNode;
  };
  cardEverywhere: Section & {
    para: ReactNode;
    glanceHeaders: [string, string, string];
    glanceRows: [string, string, string][];
    glanceNote: ReactNode;
    detailIntro: ReactNode;
    detailHeaders: [string, string, string];
    /** [where, sub, amount, instead] */
    detailRows: [string, string, string, string][];
    sources: ReactNode;
  };
  cardFine: Section & { para: ReactNode; headers: [string, string]; rows: [string, string][]; after: ReactNode };
  cashOrCard: Section & { paras: [ReactNode, ReactNode] };
  getYen: Section & {
    para: ReactNode;
    headers: [string, string, string, string];
    /** [method, charge, limit, checked]; the first row is the answer row. */
    rows: [string, string, string, string][];
    note: ReactNode;
    whichAtm: ReactNode;
    atmHeaders: [string, string, string, string, string];
    atmRows: [string, string, string, string, string][];
    atmNote: ReactNode;
    warning: ReactNode;
    cta: string;
    after: ReactNode;
  };
  workedOut: Section & { paras: [ReactNode, ReactNode] };
  trains: Section & { paras: [ReactNode, ReactNode] };
  taxFree: Section & { paras: [ReactNode, ReactNode] };
  exchange: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  esimLead: string;
  tips: Section & { items: string[] };
  faq: FaqItem[];
  related: RelatedItem[];
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

function Thead({ headers }: { headers: string[] }) {
  return (
    <thead>
      <tr>
        {headers.map((h, i) => (
          <th key={i}>{h}</th>
        ))}
      </tr>
    </thead>
  );
}

/** The English page's eight KlookTripPrep products (howMuchYenTripPrep), in the edition's words and Klook locale path. */
export function yenTripPrepItems(locale: TranslatedLocale, words: Omit<KlookTripPrepItem, "url">[]): KlookTripPrepItem[] {
  return howMuchYenTripPrep.map((item, i) => ({ ...words[i], url: klookFor(item.url, locale) }));
}

export default function YenToBringIntl({
  copy: c,
  updated,
  tripPrep,
}: {
  copy: YenCopy;
  updated: PageUpdated;
  /** The page's own <KlookTripPrep>, kept in the page file like every translation. */
  tripPrep: ReactNode;
}) {
  const updatedText = c.updatedPrefix(dateLabel(updated.iso, c.locale));
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.h1, description: c.desc, updated, inLanguage: JSONLD_LANG[c.locale] }),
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

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.answer}</p>
        </section>

        <EsimQuickLine />

        <section className={styles.comparisonSection}>
          <Head2 s={c.sevenDay} />
          <p className={styles.bodyText}>{c.sevenDay.para}</p>
          <ArrivalQuickBlock placement="money-esim-h2" lead={c.sevenDay.arrivalLead} />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.sevenDay.headers} />
                <tbody>
                  {c.sevenDay.rows.map(([item, amount, note], r) => (
                    <tr key={item} style={r === 0 ? CONCLUSION_ROW : {}}>
                      <td className={styles.tdProvider}>{item}</td>
                      <td className={styles.tdPrice}>{amount}</td>
                      <td style={{ fontSize: "0.84rem" }}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", ...NOTE }}>{c.sevenDay.note}</p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            {c.sevenDay.cta}
          </a>
        </section>

        {tripPrep}

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.perDay} />
          <p className={styles.bodyText}>{c.perDay.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.perDay.headers} />
                <tbody>
                  {c.perDay.rows.map(([style, cash, day, card], r) => (
                    <tr key={style} style={r === 0 ? FIRST_ROW : {}}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>{style}</td>
                      <td className={styles.tdPrice}>{cash}</td>
                      <td style={{ fontSize: "0.82rem" }}>{day}</td>
                      <td style={{ fontSize: "0.82rem" }}>{card}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.perDay.note}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.short} />
          <p className={styles.bodyText}>{c.short.para}</p>
          {c.short.items.map((item) => (
            <div key={item.h3}>
              <h3 style={H3_STYLE}>{item.h3}</h3>
              <p className={styles.bodyText}>{item.para}</p>
            </div>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.whereNeeded.label}</span>
          <p className={styles.bodyText}>{c.whereNeeded.para}</p>
          <p className={styles.bodyText} style={NOTE}>{c.whereNeeded.note}</p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>{c.quick.sub}</span>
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
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <Head2 s={c.float} />
          <p className={styles.bodyText}>{c.float.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.float.headers} />
                <tbody>
                  {c.float.rows.map(([trip, budget, mid, eatOut, note], r) => (
                    <tr key={trip} style={r === 0 ? FIRST_ROW : {}}>
                      <td className={styles.tdProvider} style={{ minWidth: "110px" }}>{trip}</td>
                      <td className={styles.ftEsim}>{budget}</td>
                      <td className={styles.ftSim}>{mid}</td>
                      <td className={styles.tdPrice}>{eatOut}</td>
                      <td style={{ fontSize: "0.82rem" }}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.float.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.cardEverywhere} />
          <p className={styles.bodyText}>{c.cardEverywhere.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.cardEverywhere.glanceHeaders} />
                <tbody>
                  {c.cardEverywhere.glanceRows.map(([where, cash, card]) => (
                    <tr key={where}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{where}</td>
                      <td style={{ fontSize: "0.82rem" }}>{cash}</td>
                      <td style={{ fontSize: "0.82rem" }}>{card}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.cardEverywhere.glanceNote}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.cardEverywhere.detailIntro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.cardEverywhere.detailHeaders} />
                <tbody>
                  {c.cardEverywhere.detailRows.map(([where, sub, amount, instead]) => (
                    <tr key={where}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {where}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{sub}</span>
                      </td>
                      <td style={{ fontSize: "0.82rem" }}>{amount}</td>
                      <td style={{ fontSize: "0.82rem" }}>{instead}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.cardEverywhere.sources}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.cardFine} />
          <p className={styles.bodyText}>{c.cardFine.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.cardFine.headers} />
                <tbody>
                  {c.cardFine.rows.map(([where, published]) => (
                    <tr key={where}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{where}</td>
                      <td style={{ fontSize: "0.82rem" }}>{published}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.cardFine.after}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.cashOrCard} />
          {c.cashOrCard.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.getYen} />
          <p className={styles.bodyText}>{c.getYen.para}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.getYen.headers} />
                <tbody>
                  {c.getYen.rows.map(([method, charge, limit, checked], r) => (
                    <tr key={method} style={r === 0 ? FIRST_ROW : {}}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{method}</td>
                      <td style={{ fontSize: "0.82rem" }}>{charge}</td>
                      <td style={{ fontSize: "0.82rem" }}>{limit}</td>
                      <td style={{ fontSize: "0.82rem", whiteSpace: "nowrap" }}>{checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.getYen.note}</p>
          <p className={styles.bodyText}>{c.getYen.whichAtm}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <Thead headers={c.getYen.atmHeaders} />
                <tbody>
                  {c.getYen.atmRows.map(([name, fee, cap, hours, checked]) => (
                    <tr key={name}>
                      <td className={styles.tdProvider} style={{ minWidth: "150px" }}>{name}</td>
                      <td style={{ fontSize: "0.82rem" }}>{fee}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.82rem" }}>{cap}</td>
                      <td style={{ fontSize: "0.82rem" }}>{hours}</td>
                      <td style={{ fontSize: "0.82rem", whiteSpace: "nowrap" }}>{checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.getYen.atmNote}</p>
          <p className={styles.bodyText}>{c.getYen.warning}</p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            {c.getYen.cta}
          </a>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.getYen.after}</p>
        </section>

        {[c.workedOut, c.trains, c.taxFree, c.exchange].map((s) => (
          <section key={s.h2} className={styles.bodySection}>
            <Head2 s={s} />
            {s.paras.map((p, i) => (
              <p key={i} className={styles.bodyText}>{p}</p>
            ))}
          </section>
        ))}

        <BookingEsimCard lead={c.esimLead} />

        <section className={styles.bodySection}>
          <Head2 s={c.tips} />
          <ul className={styles.bodyList}>
            {c.tips.items.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />
      </div>
    </>
  );
}
