import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookStayAreas from "./KlookStayAreas";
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
import { osakaStayAreas } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/transport/osaka-transportation (task jtk-20270103-TR01).
 *
 * The English page's blocks in the same order: hero, disclosure, the answer-first paragraphs, the
 * Quick Answer box (three stats and its Suica button), then the H2s: network basics (3 cards) /
 * Midosuji Line / KlookStayAreas (Umeda, Namba, Tennoji) / day passes (5-row table, two h3 tables,
 * Osaka Metro pass button) / IC cards (Suica button) / key attractions (5-row table) / getting to and
 * from Osaka (Rapi:t button) / tips (4 steps) / EsimCtaBottom / FAQ (5) / related / banner (Suica).
 *
 * One difference in placement: the English page has two ads above its first H2 — the Quick Answer
 * Suica button and EsimCtaTop. The editions keep only the Quick Answer button there (the page's
 * main CTA) and show EsimCtaTop after the first section, following the rule set on 21 Dec 2026 that
 * a page carries at most one ad before its first H2.
 *
 * Fares, times, check dates and source URLs are the English page's (that file keeps them private
 * and is not edited beyond hreflang): FARES_CHECKED 23 Nov 2026. The Klook products are the English
 * page's, on each edition's locale path with aid=119070 — no spare Klook ad id was left for these
 * editions (data/klook-adids.json spare empty on 2 Jan 2027).
 */

/** The English page's FARES_CHECKED. */
export const faresChecked = (locale: TranslatedLocale) => dateLabel("2026-11-23", locale);

export const ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
export const DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
export const FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";

const SUICA = "https://www.klook.com/en-GB/activity/16917-suica-ic-card-tokyo/";
const METRO_PASS = "https://www.klook.com/activity/11515-osaka-metro-1-2-day-pass-osaka/";
const RAPIT = "https://www.klook.com/en-GB/activity/599-kansai-airport-namba-train-ticket-osaka/";

/** In-text link style, as on the other translated transport pages. */
export const L = { color: "var(--red)", fontWeight: 600 } as const;

export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
    {label}
  </a>
);

type Section = { label: string; h2: string };

export type OsakaTransportCopy = {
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
  /** The two answer-first paragraphs above the Quick Answer box. */
  answer: [ReactNode, ReactNode];
  quick: { label: string; stats: [string, string][]; cta: string };
  /** Osaka Metro, JR, private railways. */
  basics: Section & { cards: [{ title: string; desc: string }, { title: string; desc: string }, { title: string; desc: string }]; text: string };
  midosuji: Section & { paras: [ReactNode, ReactNode, ReactNode] };
  /** KlookStayAreas: heading, intro, and Umeda / Namba / Tennoji in osakaStayAreas order. */
  stay: { heading: string; intro: string; areas: [{ area: string; why: string }, { area: string; why: string }, { area: string; why: string }] };
  passes: Section & {
    headers: [string, string, string, string];
    /** Which to buy, Enjoy Eco weekday, weekend, Yoh-okoshi 30h, single fare. */
    rows: [string, string, string, string][];
    sources: ReactNode;
    text: ReactNode;
    compareH3: string;
    compareHeaders: [string, string, string];
    /** Who can buy, price, child price, duration, covers, Yumeshima, discounts, on sale. */
    compareRows: [string, string, string][];
    compareNote: ReactNode;
    whichH3: string;
    whichHeaders: [string, string, string];
    whichRows: [string, string, string][];
    cta: string;
  };
  ic: Section & { paras: [ReactNode, ReactNode]; cta: string };
  routes: Section & { headers: [string, string, string, string]; rows: [string, string, string, string][]; note: string };
  getting: Section & { paras: [ReactNode, ReactNode, ReactNode, ReactNode]; cta: string };
  tips: Section & { items: { title: string; desc: string }[] };
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; cta: string };
};

const ICONS = [
  <svg key="m" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
    <path d="M4 11H2v5l2 2h16l2-2v-5H4Z" />
    <circle cx="7.5" cy="16.5" r="1.5" />
    <circle cx="16.5" cy="16.5" r="1.5" />
  </svg>,
  <svg key="j" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4l3 3" />
  </svg>,
  <svg key="p" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>,
];

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const H3 = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;

function Table({ head, rows, cellClass }: { head: string[]; rows: string[][]; cellClass?: (string | undefined)[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : cellClass?.[j]}>
                    {c}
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

export default function OsakaTransportIntl({ copy: c, updated }: { copy: OsakaTransportCopy; updated: PageUpdated }) {
  const locale = c.locale;
  const suica = klookFor(SUICA, locale);
  const metroPass = klookFor(METRO_PASS, locale);
  const rapit = klookFor(RAPIT, locale);
  const updatedText = c.updatedPrefix(monthLabel(updated.iso, locale));
  const stayAreas = osakaStayAreas.map((a, i) => ({ ...a, ...c.stay.areas[i], url: klookFor(a.url, locale) }));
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

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.answer[0]}</p>
          <p className={styles.bodyText}>{c.answer[1]}</p>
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
            <KlookLink href={suica} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              {c.quick.cta}
            </KlookLink>
          </div>
        </div>

        <section className={styles.whoForSection}>
          <Head2 s={c.basics} />
          <div className={styles.whoForGrid}>
            {c.basics.cards.map((item, i) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{ICONS[i]}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            {c.basics.text}
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <Head2 s={c.midosuji} />
          {c.midosuji.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </section>

        <KlookStayAreas heading={c.stay.heading} intro={c.stay.intro} areas={stayAreas} locale={locale} mapPlace="umeda" />

        <section className={styles.comparisonSection}>
          <Head2 s={c.passes} />
          <Table head={c.passes.headers} rows={c.passes.rows} cellClass={[undefined, styles.tdPrice, styles.tdBestFor, undefined]} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            {c.passes.sources}
          </p>
          <p className={styles.bodyText}>{c.passes.text}</p>

          <h3 style={H3}>{c.passes.compareH3}</h3>
          <div style={{ marginTop: "0.5rem" }}>
            <Table head={c.passes.compareHeaders} rows={c.passes.compareRows} />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            {c.passes.compareNote}
          </p>

          <h3 style={H3}>{c.passes.whichH3}</h3>
          <div style={{ marginTop: "0.5rem" }}>
            <Table head={c.passes.whichHeaders} rows={c.passes.whichRows} cellClass={[undefined, styles.tdPrice, undefined]} />
          </div>
          <div style={{ margin: "1.5rem 0" }}>
            <KlookLink href={metroPass} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {c.passes.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.ic} />
          <p className={styles.bodyText}>{c.ic.paras[0]}</p>
          <p className={styles.bodyText}>{c.ic.paras[1]}</p>
          <div style={{ margin: "1.5rem 0" }}>
            <KlookLink href={suica} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {c.ic.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.routes} />
          <Table head={c.routes.headers} rows={c.routes.rows} cellClass={[undefined, styles.tdNetwork, styles.tdBestFor, undefined]} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-faint)" }}>
            {c.routes.note}
          </p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.getting} />
          {c.getting.paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
          <div style={{ margin: "1.5rem 0" }}>
            <KlookLink href={rapit} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              {c.getting.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <Head2 s={c.tips} />
          <div className={styles.stepsList}>
            {c.tips.items.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <KlookLink href={suica} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              {c.banner.cta}
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
