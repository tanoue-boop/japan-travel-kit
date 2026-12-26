import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import EsimPriceCtas from "./EsimPriceCtas";
import { seoTags } from "./IntlSeo";
import { Breadcrumb, FaqList, Related, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem, type RelatedItem } from "./IntlChrome";
import { SAFETYWING_URL, SPONSORED_REL } from "./TravelInsuranceIntl";
import { japanTravelInsuranceTripPrep, type KlookTripPrepItem } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/japan-travel-insurance (task jtk-20261227-TR01).
 *
 * The English page's sections, tables, figures, check dates and buttons in the same order (13 H2s
 * with the "Before you fly" Klook block, as on the English page); each
 * pages/<locale>/guides/money/japan-travel-insurance.tsx holds only its own words
 * (JapanTravelInsuranceCopy), like components/TravelInsuranceIntl.tsx. Nothing here adds a fact the
 * English page does not state. Partner links are the English page's: the same SafetyWing ambassador
 * link with the same data-placement per button, EsimPriceCtas with placement "insurance-esim", and
 * the same four Klook products (japanTravelInsuranceTripPrep) moved onto the edition's Klook locale
 * path with klookFor().
 */

export { SAFETYWING_URL, SPONSORED_REL };
export { PLAIN_REL } from "./TravelInsuranceIntl";

export const MOFA_NOVISA_URL = "https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html";
export const MOFA_LONGSTAY_URL = "https://www.mofa.go.jp/ca/fna/page22e_000738.html";
export const MOFA_NOMAD_URL = "https://www.mofa.go.jp/ca/fna/pagewe_000001_00046.html";
export const EMBASSY_US_URL = "https://www.us.emb-japan.go.jp/itpr_ja/travel.insurance.html";
export const MHLW_URL = "https://www.mhlw.go.jp/stf/newpage_46516.html";
export const JTA_URL = "https://www.mlit.go.jp/kankocho/en/shisaku/kokusai/traveltojapan.html";
export const JTA_SURVEY_URL = "https://www.mlit.go.jp/kankocho/news08_00002.html";
export const TMG_INSURANCE_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/insurance";
export const MHLW_SURVEY_PDF_URL = "https://www.mhlw.go.jp/content/10800000/001747450.pdf";
export const MHLW_FEE_PDF_URL = "https://www.mhlw.go.jp/content/12400000/001745822.pdf";
export const JNTO_MI_URL = "https://www.jnto.go.jp/emergency/eng/mi_guide.html";
export const JNTO_TRAVEL_INSURANCE_URL = "https://www.japan.travel/en/plan/travel-insurance-in-japan/";
export const MOFA_LIVING_PDF_URL = "https://www.mofa.go.jp/j_info/visit/visa/pdfs/guide_living_en.pdf";
export const SW_PLAN_URL = "https://safetywing.com/nomad-insurance";
export const SW_FAQ_URL = "https://safetywing.com/nomad-insurance/faq";

/** The English page's four "Before you fly" products (Klook eSIM, N'EX, Skyliner, Haruka), in the edition's words. */
export function insuranceTripPrepItems(locale: TranslatedLocale, words: Omit<KlookTripPrepItem, "url">[]): KlookTripPrepItem[] {
  return japanTravelInsuranceTripPrep.map((item, i) => ({ ...words[i], url: klookFor(item.url, locale) }));
}

type Section = { label: string; h2: string };
type Table = { headers: string[]; rows: string[][] };

export type JapanTravelInsuranceCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: ReactNode;
  badges: [string, string];
  notAdvice: ReactNode;
  quick: { label: string; answer: ReactNode; swCta: string; next: ReactNode };
  /** Who / required? / what the source says / source. */
  mandatory: Section & { intro: ReactNode; table: Table; note: ReactNode; cta: string };
  visa: Section & { paras: [ReactNode, ReactNode] };
  /** What / cost or rule / source. */
  visit: Section & { intro: ReactNode; table: Table; note: ReactNode };
  /** Step / without travel insurance / source. */
  sick: Section & { intro: ReactNode; table: Table; note: ReactNode; cta: string };
  /** Trip length and age / SafetyWing Essential / basis. */
  price: Section & { intro: ReactNode; table: Table; cta: string; note: ReactNode; after: ReactNode };
  /** Cover / suggested amount / basis / SafetyWing Essential. */
  cover: Section & { intro: ReactNode; table: Table; note: ReactNode; cta: string };
  hospitals: Section & { paras: [ReactNode, ReactNode] };
  ski: Section & { paras: [ReactNode, ReactNode] };
  timing: Section & { paras: [ReactNode, ReactNode] };
  data: Section & { para: ReactNode; lead: string };
  faqHeading: string;
  faq: FaqItem[];
  related: RelatedItem[];
};

const NOTE_STYLE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const SOURCE_CELL = { fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function SwButton({ label, placement }: { label: string; placement: string }) {
  return (
    <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn} data-placement={placement}>
      {label}
    </a>
  );
}

function SwRow({ label, placement }: { label: string; placement: string }) {
  return (
    <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
      <SwButton label={label} placement={placement} />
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

/**
 * The English page's table cell styles, column by column: "bold" = 0.88rem / 600 (Required?, price,
 * suggested amount), "text" = 0.88rem, "source" = 0.82rem muted. The first column is always tdProvider.
 */
type Col = "bold" | "text" | "source";

function DataTable({ table, cols }: { table: Table; cols: Col[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {table.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>
                <td className={styles.tdProvider}>{row[0]}</td>
                {row.slice(1).map((cell, i) => {
                  const col = cols[i];
                  const style =
                    col === "source" ? SOURCE_CELL : col === "bold" ? { fontSize: "0.88rem", fontWeight: 600 } : { fontSize: "0.88rem" };
                  return (
                    <td key={i} style={style}>
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function JapanTravelInsuranceIntl({
  copy: c,
  updated,
  updatedLabel,
  tripPrep,
}: {
  copy: JapanTravelInsuranceCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's own <KlookTripPrep> ("Before you fly"), in its language, kept in the page file like every translation. */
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
      </Head>

      <Breadcrumb trail={c.trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedText}</p>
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>{c.quick.answer}</p>
            <SwButton label={c.quick.swCta} placement="insurance-answer" />
            <p className={styles.bodyText} style={{ marginTop: "0.9rem", marginBottom: 0 }}>
              {c.quick.next}
            </p>
          </div>
        </div>

        {tripPrep}

        <section className={styles.comparisonSection}>
          <Head2 s={c.mandatory} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.mandatory.intro}</p>
          <DataTable table={c.mandatory.table} cols={["bold", "text", "source"]} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.mandatory.note}</p>
          <SwRow label={c.mandatory.cta} placement="insurance-mandatory" />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.visa} />
          <p className={styles.bodyText}>{c.visa.paras[0]}</p>
          <p className={styles.bodyText}>{c.visa.paras[1]}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.visit} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.visit.intro}</p>
          <DataTable table={c.visit.table} cols={["text", "source"]} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.visit.note}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.sick} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.sick.intro}</p>
          <DataTable table={c.sick.table} cols={["text", "source"]} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.sick.note}</p>
          <SwRow label={c.sick.cta} placement="insurance-required" />
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.price} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.price.intro}</p>
          <DataTable table={c.price.table} cols={["bold", "source"]} />
          <SwRow label={c.price.cta} placement="insurance-price" />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.price.note}</p>
          <p className={styles.bodyText}>{c.price.after}</p>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.cover} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.cover.intro}</p>
          <DataTable table={c.cover.table} cols={["bold", "text", "text"]} />
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.cover.note}</p>
          <SwRow label={c.cover.cta} placement="insurance-cover" />
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.hospitals} />
          <p className={styles.bodyText}>{c.hospitals.paras[0]}</p>
          <p className={styles.bodyText}>{c.hospitals.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.ski} />
          <p className={styles.bodyText}>{c.ski.paras[0]}</p>
          <p className={styles.bodyText}>{c.ski.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.timing} />
          <p className={styles.bodyText}>{c.timing.paras[0]}</p>
          <p className={styles.bodyText}>{c.timing.paras[1]}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.data} />
          <p className={styles.bodyText}>{c.data.para}</p>
          <EsimPriceCtas placement="insurance-esim" lead={c.data.lead} />
        </section>

        <FaqList items={c.faq} heading={c.faqHeading} />

        <Related items={c.related} />
      </div>
    </>
  );
}
