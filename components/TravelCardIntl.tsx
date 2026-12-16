import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import EsimQuickLine from "./EsimQuickLine";
import BookingEsimCard from "./BookingEsimCard";
import KlookLink from "./KlookLink";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { bestTravelCardTripPrep, jrHarukaUrl, keiseiSkylinerUrl, klookEsim, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../lib/next-step";
import { simbyeTrackedUrl } from "../lib/simbye";
import { wiseLink, WISE_REL, WISE_PRICING_URL, WISE_CARD_URL } from "../lib/wise-links";
import { JSONLD_LANG, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/best-travel-card-japan (task jtk-20261217-TR02).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order; each
 * pages/<locale>/guides/money/best-travel-card-japan.tsx holds only its own words (TravelCardCopy),
 * like components/TravelInsuranceIntl.tsx. Nothing here adds a fact the English page does not state.
 *
 * Partner links are the English page's: the same two Wise links built by wiseLink("best-travel-card-japan", …)
 * (the fees link in the disclaimer, the card link on the two buttons), Revolut plain, the next-step block's
 * Simbye link (simbyeTrackedUrl, placement "next-step", tag "best-travel-card-japan"), and the Klook eSIM,
 * Skyliner, Haruka and KlookTripPrep products moved onto the edition's Klook locale path with klookFor().
 * The English page's <NextStepCards /> renders English only, so its set (lib/next-step.ts moneySet) is
 * written out here with the edition's words.
 */

export const WISE_FEES_URL = wiseLink("best-travel-card-japan", WISE_PRICING_URL);
export const WISE_CARD_CTA = wiseLink("best-travel-card-japan", WISE_CARD_URL);
export { WISE_REL };
export const REVOLUT_URL = "https://www.revolut.com/";
export const REVOLUT_JP_FEES_URL = "https://www.revolut.com/en-JP/legal/standard-fees/";
export const PLAIN_REL = "noopener noreferrer nofollow";
/** The inline link style the English page uses in its body text. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;
/** The English page's style for the eSIM / ticket links in the cash section. */
export const LA = { color: "var(--accent)", fontWeight: 600 } as const;

const NOTE = { fontSize: "0.84rem", color: "var(--text-muted)" } as const;
const CONCLUSION_ROW = { fontWeight: 700, background: "var(--paper)" } as const;

type Section = { label: string; h2: string };
type Step = { title: string; desc: string };
type NextCard = { kind: string; title: string; why: string; cta: string };

export type TravelCardCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  /** The two badges after the "updated" one. */
  badges: [string, string];
  notAdvice: ReactNode;
  /** The answer paragraph, the four-row "travelling from" table, its check note and the Wise button. */
  answer: { para: ReactNode; headers: string[]; rows: string[][]; note: ReactNode; cta: string };
  quick: { label: string; stats: [string, string][]; rule: ReactNode };
  /** Card types: rows are [type, example, cost, paying in a shop, exchange rate, at a Japanese ATM]. */
  types: Section & { intro: ReactNode; headers: string[]; rows: string[][]; sources: ReactNode; checked: ReactNode; cta: string };
  /** Simbye, Klook eSIM, Skyliner, Haruka — the English moneySet order. */
  nextStep: Section & { intro: string; cards: [NextCard, NextCard, NextCard, NextCard]; note: string };
  esimLead: string;
  criteria: Section & { items: Step[] };
  six: Section & {
    intro: ReactNode;
    suitsLabel: string;
    cards: { name: string; q: string; a: string; suits: string; more?: ReactNode }[];
  };
  starling: Section & { paras: [ReactNode, ReactNode] };
  resident: {
    label: string;
    expats: { h2: string; intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
    students: { h2: string; paras: [ReactNode, ReactNode] };
    freelancers: { h2: string; para: ReactNode };
  };
  country: Section & {
    paras: [ReactNode, ReactNode];
    wise: { headers: string[]; rows: string[][]; note: ReactNode };
    picks: { h3: string; headers: string[]; rows: string[][] };
    us: { h3: string; intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  };
  networks: Section & { paras: [ReactNode, ReactNode] };
  debitCredit: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  avoid: Section & { headers: string[]; rows: string[][] };
  minimise: Section & { paras: [ReactNode, ReactNode]; list: string[]; after: ReactNode };
  atms: Section & { intro: ReactNode; headers: string[]; rows: string[][]; note: ReactNode };
  yen: Section & { paras: [ReactNode, ReactNode, ReactNode, ReactNode] };
  howTo: Section & { steps: Step[] };
  cash: Section & { intro: ReactNode; list: string[]; paras: [ReactNode, ReactNode, ReactNode] };
  faq: FaqItem[];
  related: RelatedItem[];
};

/** The English page's four KlookTripPrep products (eSIM, Tokyo Subway Ticket, N'EX, Fuji & Hakone), in the edition's words. */
export function tripPrepItems(locale: TranslatedLocale, words: Omit<KlookTripPrepItem, "url">[]): KlookTripPrepItem[] {
  return bestTravelCardTripPrep.map((item, i) => ({ ...words[i], url: klookFor(item.url, locale) }));
}

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

function Table({ headers, rows, firstBold, fontSize = "0.86rem", priceCol, nowrapFirst }: {
  headers: string[];
  rows: string[][];
  firstBold?: boolean;
  fontSize?: string;
  priceCol?: number;
  nowrapFirst?: boolean;
}) {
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
              <tr key={r} style={firstBold && r === 0 ? CONCLUSION_ROW : undefined}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <td key={i} className={styles.tdProvider} style={nowrapFirst ? { whiteSpace: "nowrap" } : undefined}>{cell}</td>
                  ) : i === priceCol ? (
                    <td key={i} className={styles.tdPrice}>{cell}</td>
                  ) : (
                    <td key={i} style={{ fontSize }}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Steps({ items }: { items: Step[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((item, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{item.title}</p>
            <p className={styles.stepDesc}>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TravelCardIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: TravelCardCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's own <KlookTripPrep>, in its language (kept in the page file like every translation). */
  tripPrep: ReactNode;
}) {
  const updatedText = c.updatedPrefix(updatedLabel);
  const nextUrls = [
    simbyeTrackedUrl(NEXT_STEP_PLACEMENT, "best-travel-card-japan"),
    klookFor(klookEsim.url, c.locale),
    klookFor(keiseiSkylinerUrl, c.locale),
    klookFor(jrHarukaUrl, c.locale),
  ];
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: c.route, headline: c.title, description: c.desc, updated, inLanguage: JSONLD_LANG[c.locale] }),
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
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>{c.notAdvice}</p>
        </div>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.answer.para}</p>
          <Table headers={c.answer.headers} rows={c.answer.rows} firstBold />
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", ...NOTE }}>{c.answer.note}</p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            {c.answer.cta}
          </a>
        </section>

        <EsimQuickLine />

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
            <p className={styles.verdictText}>{c.quick.rule}</p>
          </div>
        </div>
        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.types} />
          <p className={styles.bodyText}>{c.types.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.types.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.types.rows.map(([type, example, ...cells], r) => (
                    <tr key={r}>
                      <td className={styles.tdProvider}>
                        {type}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{example}</span>
                      </td>
                      {cells.map((cell, i) => (
                        <td key={i} style={{ fontSize: "0.84rem" }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.types.sources}</p>
          <p className={styles.bodyText} style={NOTE}>{c.types.checked}</p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ marginTop: "1.25rem" }}>
            {c.types.cta}
          </a>
        </section>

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

        <BookingEsimCard lead={c.esimLead} />

        <section className={styles.installSection}>
          <Head2 s={c.criteria} />
          <Steps items={c.criteria.items} />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.six} />
          <p className={styles.bodyText}>{c.six.intro}</p>
          {c.six.cards.map((card) => (
            <div key={card.name} className={styles.providerBlock}>
              <div className={styles.providerHeader}>
                <h3 className={styles.providerName}>{card.q}</h3>
                <span className={styles.providerBadge} style={{ background: "var(--sumi)" }}>
                  {card.name}
                </span>
              </div>
              <p className={styles.bodyText}>{card.a}</p>
              <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
                <strong>{c.six.suitsLabel}</strong> {card.suits}
                {card.more ? <> {card.more}</> : null}
              </p>
            </div>
          ))}
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.starling} />
          <p className={styles.bodyText}>{c.starling.paras[0]}</p>
          <p className={styles.bodyText}>{c.starling.paras[1]}</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.resident.label}</span>
          <h2 className={styles.sectionTitle}>{c.resident.expats.h2}</h2>
          <p className={styles.bodyText}>{c.resident.expats.intro}</p>
          <Table headers={c.resident.expats.headers} rows={c.resident.expats.rows} firstBold />
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.resident.expats.note}</p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2.5rem" }}>{c.resident.students.h2}</h2>
          <p className={styles.bodyText}>{c.resident.students.paras[0]}</p>
          <p className={styles.bodyText}>{c.resident.students.paras[1]}</p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2.5rem" }}>{c.resident.freelancers.h2}</h2>
          <p className={styles.bodyText}>{c.resident.freelancers.para}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.country} />
          <p className={styles.bodyText}>{c.country.paras[0]}</p>
          <p className={styles.bodyText}>{c.country.paras[1]}</p>
          <Table headers={c.country.wise.headers} rows={c.country.wise.rows} priceCol={1} nowrapFirst />
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.country.wise.note}</p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "2.5rem" }}>{c.country.picks.h3}</h3>
          <Table headers={c.country.picks.headers} rows={c.country.picks.rows} fontSize="0.84rem" nowrapFirst />

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "2.5rem" }}>{c.country.us.h3}</h3>
          <p className={styles.bodyText}>{c.country.us.intro}</p>
          <Table headers={c.country.us.headers} rows={c.country.us.rows} priceCol={1} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.country.us.note}</p>
        </section>

        {tripPrep}

        <section className={styles.bodySection}>
          <Head2 s={c.networks} />
          <p className={styles.bodyText}>{c.networks.paras[0]}</p>
          <p className={styles.bodyText}>{c.networks.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.debitCredit} />
          {c.debitCredit.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.avoid} />
          <Table headers={c.avoid.headers} rows={c.avoid.rows} fontSize="0.88rem" />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.minimise} />
          <p className={styles.bodyText}>{c.minimise.paras[0]}</p>
          <p className={styles.bodyText}>{c.minimise.paras[1]}</p>
          <ul className={styles.bodyList}>
            {c.minimise.list.map((li) => (
              <li key={li}>{li}</li>
            ))}
          </ul>
          <p className={styles.bodyText}>{c.minimise.after}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.atms} />
          <p className={styles.bodyText}>{c.atms.intro}</p>
          <Table headers={c.atms.headers} rows={c.atms.rows} fontSize="0.82rem" />
          <p className={styles.bodyText} style={{ marginTop: "1rem", ...NOTE }}>{c.atms.note}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.yen} />
          {c.yen.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.howTo} />
          <Steps items={c.howTo.steps} />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.cash} />
          <p className={styles.bodyText}>{c.cash.intro}</p>
          <ul className={styles.bodyList}>
            {c.cash.list.map((li) => (
              <li key={li}>{li}</li>
            ))}
          </ul>
          <p className={styles.bodyText}>{c.cash.paras[0]}</p>
          <p className={styles.bodyText}>{c.cash.paras[1]}</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>{c.cash.paras[2]}</p>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />
      </div>
    </>
  );
}
