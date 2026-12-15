import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import EsimQuickLine from "./EsimQuickLine";
import { EsimCtaBottom } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { bestTravelInsuranceTripPrep, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd, productOfferJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/best-travel-insurance-japan (task jtk-20261216-TR02).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order; each
 * pages/<locale>/guides/money/best-travel-insurance-japan.tsx holds only its own words
 * (TravelInsuranceCopy), like components/SkiInsuranceIntl.tsx. Nothing here adds a fact the English
 * page does not state. Partner links are the English page's: the same SafetyWing ambassador link
 * (data-placement="insurance-answer"), Heymondo and World Nomads plain, and the same four Klook
 * products moved onto the edition's Klook locale path with klookFor().
 */

export const SAFETYWING_URL =
  "https://safetywing.com/nomad-insurance?referenceID=26614156&utm_source=26614156&utm_medium=Ambassador";
export const HEYMONDO_URL = "https://heymondo.com/";
export const WORLDNOMADS_URL = "https://www.worldnomads.com/";
export const SPONSORED_REL = "sponsored nofollow noopener noreferrer";
export const PLAIN_REL = "noopener noreferrer nofollow";
export const SW_PLAN_URL = "https://safetywing.com/nomad-insurance";
export const SW_FAQ_URL = "https://safetywing.com/nomad-insurance/faq";
export const HEYMONDO_PLAN_URL = "https://heymondo.com/travel-insurance-international/";
export const WN_USA_URL = "https://www.worldnomads.com/usa/travel-insurance";
export const TMG_SYSTEM_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/system";
export const TMG_INSURANCE_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/insurance";
export const JNTO_URL = "https://www.jnto.go.jp/emergency/eng/mi_guide.html";
export const MOFA_URL = "https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html";
export const MHLW_URL = "https://www.mhlw.go.jp/stf/newpage_46516.html";
export const MHLW_PDF_URL = "https://www.mhlw.go.jp/content/10800000/001694667.pdf";
export const IBARAKI_URL = "https://www.pref.ibaraki.jp/hokenfukushi/iryo/iryo/isei/sentei_ryoyohi.html";

/** Official-page column of the insurer table: SafetyWing FAQ, Heymondo, World Nomads US. */
const INSURER_URLS = [SW_FAQ_URL, HEYMONDO_PLAN_URL, WN_USA_URL];
/** By-trip table, in the English page's row order: official page, SafetyWing button, ski-guide link. */
const TRIP_ROWS = [
  { url: SW_PLAN_URL, button: true },
  { url: SW_PLAN_URL, button: true },
  { url: SW_PLAN_URL, button: true },
  { url: SW_FAQ_URL, button: true, ski: true },
  { url: WORLDNOMADS_URL, button: false, ski: true },
  { url: SW_FAQ_URL, button: true },
  { url: HEYMONDO_PLAN_URL, button: false },
  { url: SW_FAQ_URL, button: false },
  { url: SW_FAQ_URL, button: false },
];

type Section = { label: string; h2: string };
type Table = { headers: string[]; rows: string[][] };

export type TravelInsuranceCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  heroSubtitle: ReactNode;
  /** Two badges after the "updated" one. */
  badges: [string, string];
  updatedPrefix: (label: string) => string;
  notAdvice: ReactNode;
  productDescription: string;
  quick: { label: string; answer: ReactNode; swCta: string };
  need: Section & { paras: [ReactNode, ReactNode] };
  /** Insurer table: 7 text columns per row (SafetyWing, Heymondo, World Nomads), then the official-page label. */
  best: Section & { intro: ReactNode; conclusion: ReactNode; headers: string[]; rows: string[][]; urlLabels: string[]; note: ReactNode; cta: string };
  /** By-trip table: who, plan, cover, price per row; the first row is the conclusion. */
  byTrip: Section & { intro: ReactNode; headers: string[]; rows: string[][]; urlLabels: string[]; skiLink: string; rowCta: string; note: ReactNode };
  cost: Section & { intro: ReactNode; table: Table; conditions: ReactNode; note: ReactNode; cta: string };
  hospital: Section & { intro: ReactNode; table: Table; note: ReactNode; cta: string };
  publicIns: Section & { para: ReactNode };
  ski: Section & { paras: [ReactNode, ReactNode]; cta: string };
  country: Section & { intro: ReactNode; headers: string[]; conclusion: [string, string]; rows: string[][]; note: ReactNode; cta: string };
  side: Section & { intro: ReactNode; table: Table; note: ReactNode; cta: string };
  more: Section & { items: FaqItem[]; after: ReactNode };
  faq: FaqItem[];
  related: RelatedItem[];
};

/** The English page's four "Next step" products (Klook eSIM, N'EX, Haruka, Fuji & Hakone day tour), in the edition's words. */
export function tripPrepItems(locale: TranslatedLocale, words: Omit<KlookTripPrepItem, "url">[]): KlookTripPrepItem[] {
  return bestTravelInsuranceTripPrep.map((item, i) => ({ ...words[i], url: klookFor(item.url, locale) }));
}

const NOTE_STYLE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const CONCLUSION_ROW = { fontWeight: 700, background: "var(--paper)" } as const;

function SwButton({ label, className = styles.verdictBtn }: { label: string; className?: string }) {
  return (
    <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={className} data-placement="insurance-answer">
      {label}
    </a>
  );
}

function SwRow({ label }: { label: string }) {
  return (
    <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
      <SwButton label={label} />
    </div>
  );
}

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

function SimpleTable({ table, priceCol, firstBold }: { table: Table; priceCol?: number; firstBold?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {table.headers.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} style={firstBold && r === 0 ? CONCLUSION_ROW : undefined}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <td key={i} className={styles.tdProvider}>{cell}</td>
                  ) : (
                    <td key={i} className={i === priceCol ? styles.tdPrice : undefined} style={{ fontSize: "0.88rem" }}>
                      {cell}
                    </td>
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

export default function TravelInsuranceIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: TravelInsuranceCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's own <KlookTripPrep>, in its language (kept in the page file like every translation). */
  tripPrep: ReactNode;
}) {
  const updatedText = c.updatedPrefix(updatedLabel);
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: c.route,
              name: "SafetyWing Nomad Insurance Essential",
              description: c.productDescription,
              brand: "SafetyWing",
              currency: "USD",
              lowPrice: 62.72,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedText}</p>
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>{c.quick.answer}</p>
            <SwButton label={c.quick.swCta} />
          </div>
        </div>

        <EsimQuickLine />

        <section className={styles.bodySection}>
          <Head2 s={c.need} />
          <p className={styles.bodyText}>{c.need.paras[0]}</p>
          <p className={styles.bodyText}>{c.need.paras[1]}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.best} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.best.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.best.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={CONCLUSION_ROW}>
                    <td colSpan={8} style={{ fontSize: "0.9rem" }}>{c.best.conclusion}</td>
                  </tr>
                  {c.best.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <td key={i} className={styles.tdProvider}>{cell}</td>
                        ) : (
                          <td key={i} className={i === 6 ? styles.tdPrice : undefined} style={{ fontSize: "0.88rem" }}>{cell}</td>
                        ),
                      )}
                      <td style={{ fontSize: "0.82rem" }}>
                        <a href={INSURER_URLS[r]} target="_blank" rel={PLAIN_REL}>{c.best.urlLabels[r]}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.best.note}</p>
          <SwRow label={c.best.cta} />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.byTrip} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.byTrip.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.byTrip.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.byTrip.rows.map(([who, pick, cover, price], r) => {
                    const meta = TRIP_ROWS[r];
                    return (
                      <tr key={r} style={r === 0 ? CONCLUSION_ROW : undefined}>
                        <td className={styles.tdProvider}>{who}</td>
                        <td style={{ fontSize: "0.88rem" }}>{pick}</td>
                        <td style={{ fontSize: "0.88rem" }}>
                          {cover}
                          {meta.ski && (
                            <>
                              {" "}
                              <Link href={`${c.route.replace(/best-travel-insurance-japan$/, "")}japan-ski-travel-insurance`}>{c.byTrip.skiLink}</Link>
                            </>
                          )}
                        </td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{price}</td>
                        <td style={{ fontSize: "0.82rem" }}>
                          <a href={meta.url} target="_blank" rel={PLAIN_REL}>{c.byTrip.urlLabels[r]}</a>
                        </td>
                        <td style={{ fontSize: "0.88rem" }}>
                          {meta.button && <SwButton label={c.byTrip.rowCta} className={styles.pickCta} />}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.byTrip.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.cost} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.cost.intro}</p>
          <SimpleTable table={c.cost.table} priceCol={3} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.cost.conditions}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{c.cost.note}</p>
          <SwRow label={c.cost.cta} />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.hospital} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.hospital.intro}</p>
          <SimpleTable table={c.hospital.table} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.hospital.note}</p>
          <SwRow label={c.hospital.cta} />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.publicIns} />
          <p className={styles.bodyText}>{c.publicIns.para}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.ski} />
          <p className={styles.bodyText}>{c.ski.paras[0]}</p>
          <p className={styles.bodyText}>{c.ski.paras[1]}</p>
          <SwRow label={c.ski.cta} />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.country} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.country.intro}</p>
          <SimpleTable table={{ headers: c.country.headers, rows: [c.country.conclusion, ...c.country.rows] }} firstBold />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.country.note}</p>
          <SwRow label={c.country.cta} />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.side} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.side.intro}</p>
          <SimpleTable table={c.side.table} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.side.note}</p>
          <SwRow label={c.side.cta} />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.more} />
          {c.more.items.map((item) => (
            <div key={item.q}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1.25rem 0 0.5rem" }}>{item.q}</h3>
              <p className={styles.bodyText}>{item.a}</p>
            </div>
          ))}
          <p className={styles.bodyText}>{c.more.after}</p>
        </section>

        <EsimCtaBottom />

        {tripPrep}

        <FaqList items={c.faq} />

        <Related items={c.related} />
      </div>
    </>
  );
}
