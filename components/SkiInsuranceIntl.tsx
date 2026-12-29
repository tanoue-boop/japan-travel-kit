import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
import Stay22Map from "./Stay22Map";
import { EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
  Breadcrumb,
  FaqList,
  KLOOK_REL,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
  type RelatedItem,
} from "./IntlChrome";
import {
  galaNaebaSkiDayTripTokyo,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  klookEsim,
  nisekoHirafuLiftPassBusTour,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  teineAllInclusiveSkiDayTrip,
  type KlookSameDayCard,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/money/japan-ski-travel-insurance (task jtk-20261215-TR01).
 *
 * The English page is one long file of tables and paragraphs; its four translations carry the same
 * sections, tables, figures, links and buttons in the same order, so the layout lives here once and
 * each pages/<locale>/guides/money/japan-ski-travel-insurance.tsx holds only its own words
 * (SkiInsuranceCopy). Nothing here adds a fact the English page does not state.
 *
 * Partner links are the English page's: the same SafetyWing ambassador URL in every edition, and
 * the same Klook products moved onto the edition's Klook locale path with klookFor().
 */

/** The same SafetyWing ambassador link as the English page — the only approved insurance affiliate. */
export const SAFETYWING_URL =
  "https://safetywing.com/nomad-insurance?referenceID=26614156&utm_source=26614156&utm_medium=Ambassador";
export const SPONSORED_REL = "sponsored nofollow noopener noreferrer";

type Table = { headers: string[]; rows: string[][] };
type TableSection = { label: string; h2: string; intro: ReactNode; table: Table; note: ReactNode };

export type SkiInsuranceCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: string;
  desc: string;
  trail: Crumb[];
  eyebrow: string;
  heroSubtitle: ReactNode;
  badges: string[];
  notAdvice: ReactNode;
  quick: {
    label: string;
    answer: ReactNode;
    stats: [string, string][];
    swCta: string;
  };
  compare: TableSection & {
    swCta: string;
    sameDayHeading: string;
    /** Lift + rental, Happo-one package, Niseko shuttle, Klook eSIM — the English page's four cards. */
    sameDayCards: Omit<KlookSameDayCard, "url">[];
    sameDayFootnote: ReactNode;
  };
  cover: TableSection & { cta: string };
  injuries: TableSection;
  buyChecks: TableSection & { cta: string };
  country: TableSection;
  core: { label: string; h2: string; paras: ReactNode[] };
  offPiste: { label: string; h2: string; paras: ReactNode[] };
  /** R06 (29 Dec 2026): its own section with the by-plan snowboarding table. */
  snowboard: TableSection;
  family: {
    label: string;
    h2: string;
    para: ReactNode;
    table: Table;
    note: ReactNode;
    h3: string;
    listIntro: ReactNode;
    list: ReactNode[];
    plan: ReactNode;
    cta: string;
  };
  /** R06 (29 Dec 2026): buying before or after departure, the steps, and what to carry; eSIM follows it. */
  buy: TableSection & { stepsH3: string; steps: ReactNode[]; carryH3: string; carry: ReactNode[] };
  medical: TableSection;
  niseko: { label: string; h2: string; paras: ReactNode[] };
  resorts: TableSection & { after: ReactNode };
  rescue: { label: string; h2: string; intro: ReactNode; table: Table; para: ReactNode; note: ReactNode; cta: string };
  cost: TableSection & { para: ReactNode; cta: string };
  /** Hakuba day trip from Tokyo, Niseko lift pass + bus from Sapporo, Teine all-inclusive day, ski day trip from Tokyo, Niseko rental — the English page's five buttons. */
  next: { label: string; h2: string; paras: ReactNode[]; ctas: [string, string, string, string, string] };
  liftLinks: ReactNode[];
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; swCta: string; rentalCta: string };
};

const NOTE_STYLE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function DataTable({ table, priceCol }: { table: Table; priceCol?: number }) {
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
            {table.rows.map((row, r) => (
              <tr key={`${r}-${row[0]}`}>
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

function SwButton({ label }: { label: string }) {
  return (
    <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
      <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
        {label}
      </a>
    </div>
  );
}

function TableBlock({ s, priceCol, children }: { s: TableSection; priceCol?: number; children?: ReactNode }) {
  return (
    <section className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{s.intro}</p>
      <DataTable table={s.table} priceCol={priceCol} />
      <p className={styles.bodyText} style={NOTE_STYLE}>{s.note}</p>
      {children}
    </section>
  );
}

export default function SkiInsuranceIntl({
  copy: c,
  updated,
  tourPicks,
}: {
  copy: SkiInsuranceCopy;
  updated: PageUpdated;
  /** The page's own <KlookTourPicks>, in its language (kept in the page file like every translation). */
  tourPicks: ReactNode;
}) {
  const k = (url: string) => klookFor(url, c.locale);
  const RENTAL_URL = k(nisekoSkiSnowboardRental.url);
  const sameDayUrls = [nisekoLiftTicketGearDelivery.url, hakubaHapponeBusLiftRental.url, nisekoResortShuttleBus.url, klookEsim.url];
  const sameDayCards: KlookSameDayCard[] = c.compare.sameDayCards.map((card, i) => ({ ...card, url: k(sameDayUrls[i]) }));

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
          {c.eyebrow ? <p className={styles.eyebrow}>{c.eyebrow}</p> : null}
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

        {/* Quick answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText} style={{ marginTop: 0, marginBottom: "1rem" }}>{c.quick.answer}</p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            {/* R06 (29 Dec 2026): one CTA before the first H2, as on the English page — the three Klook
                buttons moved to "What to book next" and the eSIM line to after the "what to carry" list. */}
            <SwButton label={c.quick.swCta} />
          </div>
        </div>

        {/* Insurer comparison */}
        <TableBlock s={c.compare}>
          <SwButton label={c.compare.swCta} />
          <KlookSameDayCards
            heading={c.compare.sameDayHeading}
            cards={sameDayCards}
            adPlacement="ski-same-day"
            footnote={c.compare.sameDayFootnote}
          />
        </TableBlock>

        <TableBlock s={c.cover}>
          <SwButton label={c.cover.cta} />
        </TableBlock>

        <TableBlock s={c.injuries} priceCol={1} />

        <TableBlock s={c.buyChecks}>
          <SwButton label={c.buyChecks.cta} />
        </TableBlock>

        <TableBlock s={c.country} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.core.label}</span>
          <h2 className={styles.sectionTitle}>{c.core.h2}</h2>
          {c.core.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.offPiste.label}</span>
          <h2 className={styles.sectionTitle}>{c.offPiste.h2}</h2>
          {c.offPiste.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </section>

        <TableBlock s={c.snowboard} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.family.label}</span>
          <h2 className={styles.sectionTitle}>{c.family.h2}</h2>
          <p className={styles.bodyText}>{c.family.para}</p>
          <div style={{ marginTop: "1rem" }}>
            <DataTable table={c.family.table} />
          </div>
          <p className={styles.bodyText} style={NOTE_STYLE}>{c.family.note}</p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>{c.family.h3}</h3>
          <p className={styles.bodyText}>{c.family.listIntro}</p>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            {c.family.list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className={styles.bodyText}>{c.family.plan}</p>
          <SwButton label={c.family.cta} />
        </section>

        <TableBlock s={c.buy}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>{c.buy.stepsH3}</h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            {c.buy.steps.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>{c.buy.carryH3}</h3>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            {c.buy.carry.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </TableBlock>

        {/* eSIM only after the "what to carry" list (R06, 29 Dec 2026). */}
        <EsimCtaTop />

        <TableBlock s={c.medical} priceCol={1} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.niseko.label}</span>
          <h2 className={styles.sectionTitle}>{c.niseko.h2}</h2>
          {c.niseko.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
          {/* Stay22 map of Hirafu, as on the English page (task jtk-20261218-A49). */}
          <Stay22Map place="hirafu" />
        </section>

        <TableBlock s={c.resorts}>
          <p className={styles.bodyText}>{c.resorts.after}</p>
        </TableBlock>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.rescue.label}</span>
          <h2 className={styles.sectionTitle}>{c.rescue.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.rescue.intro}</p>
          <DataTable table={c.rescue.table} priceCol={2} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.rescue.para}</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{c.rescue.note}</p>
          <SwButton label={c.rescue.cta} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>{c.cost.label}</span>
          <h2 className={styles.sectionTitle}>{c.cost.h2}</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.cost.intro}</p>
          <DataTable table={c.cost.table} priceCol={1} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.cost.para}</p>
          {c.cost.note ? <p className={styles.bodyText} style={NOTE_STYLE}>{c.cost.note}</p> : null}
          <SwButton label={c.cost.cta} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>{c.next.label}</span>
          <h2 className={styles.sectionTitle}>{c.next.h2}</h2>
          {c.next.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakubaSkiResortDayTourTokyo.url)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {c.next.ctas[0]}
            </KlookLink>
            <KlookLink href={k(nisekoHirafuLiftPassBusTour.url)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {c.next.ctas[1]}
            </KlookLink>
            <KlookLink href={k(teineAllInclusiveSkiDayTrip.url)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {c.next.ctas[2]}
            </KlookLink>
            <KlookLink href={k(galaNaebaSkiDayTripTokyo.url)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {c.next.ctas[3]}
            </KlookLink>
            <KlookLink href={RENTAL_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {c.next.ctas[4]}
            </KlookLink>
          </div>
        </section>

        {c.liftLinks.map((p, i) => (
          <section key={i} className={styles.bodySection}>
            <p className={styles.bodyText}>{p}</p>
          </section>
        ))}

        <FaqList items={c.faq} />

        {tourPicks}

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.ctaBannerBtn}>
                {c.banner.swCta}
              </a>
              <KlookLink href={RENTAL_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.rentalCta}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
