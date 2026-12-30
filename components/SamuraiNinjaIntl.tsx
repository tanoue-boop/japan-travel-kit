import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import GygCompare, { GygCompareButton } from "./GygCompare";
import { EsimCtaBottom, EsimCtaTop } from "./EsimCta";
import { seoTags } from "./IntlSeo";
import {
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
import { gygTokyoSamuraiNinja } from "../lib/gyg-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/samurai-ninja-experience-tokyo (task
 * jtk-20261231-TR01).
 *
 * The English page's blocks in the same order: hero, disclosure, the Quick Answer box with its one
 * Klook button and the GetYourGuide button (the only CTA above the first H2, as on the English page),
 * EsimCtaTop, then the H2s — how much / where to book / kids / when to book / FAQ / [KlookTourPicks,
 * rendered by the page file because check-i18n parity reads the page source] / GetYourGuide / the
 * Edo-park and Iga paragraphs / EsimCtaBottom / related / closing banner.
 *
 * Prices, durations, age rules, check dates and source URLs are the English page's constants,
 * unchanged (that file keeps them private and is not edited beyond hreflang). The Klook product is
 * the English page's (activity 133891) on the edition's locale path with aid=119070 — no spare
 * Klook ad id was left for these editions.
 */

const SAMURAI_NINJA_EN_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1309228&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F133891-samurai-ninja-museum-tokyo-with-samurai-and-ninja-experience%2F";

export const MUSEUM_BASIC = "https://mai-ko.com/tour/tokyo-samurai-museum-with-experience-basic-ticket/";
export const MUSEUM_NINJA = "https://mai-ko.com/tour/ninja-experience-in-kyoto-family-kid-friendly/?locale=en";
export const MUSEUM_SWORD = "https://mai-ko.com/tour/samurai-sword-experience-for-adults-in-tokyo/?locale=en";
export const MUSEUM_FAMILY = "https://mai-ko.com/tour/tokyosuper-combo-samurai-and-ninja-lesson-for-kids-and-family/?locale=en";
export const MUSEUM_COMBO = "https://mai-ko.com/tour/samurai_sword_cutting_tameshigiri_experience_tokyo_samurai_museum/?locale=en";
export const MUSEUM_KIMONO = "https://mai-ko.com/tour/combo-samurai-ninja-museum-and-kimono-tea-ceremony-tokyo/?locale=en";
export const SAMURAIVE = "https://tate-school.com/samurai-sword-fight-experience01";

/** In the English page's order: Basic, Ninja, Sword, Kids & Family, Samurai & Ninja, Kimono tea, SAMURAI've. */
const SOURCE_URLS = [MUSEUM_BASIC, MUSEUM_NINJA, MUSEUM_SWORD, MUSEUM_FAMILY, MUSEUM_COMBO, MUSEUM_KIMONO, SAMURAIVE];

/** The English page's LAST_CHECKED / CHECKED, the 21 Dec museum re-read and the 22 Dec tea check. */
export const checked = (locale: TranslatedLocale) => dateLabel("2026-11-16", locale);
export const reread = (locale: TranslatedLocale) => dateLabel("2026-12-21", locale);
export const teaChecked = (locale: TranslatedLocale) => dateLabel("2026-12-22", locale);

export const L = { color: "var(--red)", fontWeight: 600 } as const;
export const X = { target: "_blank", rel: "noopener noreferrer" } as const;

type Section = { label: string; h2: string };
type CompareRow = { name: string; kind: string; price: string; time: string; age: string; english: string; where: string };
type KidsRow = { age: string; pick: string; why: string };
type Card = { title: string; desc: string };

export type SamuraiNinjaCopy = {
  locale: TranslatedLocale;
  route: string;
  title: string;
  h1: [string, string];
  desc: string;
  trail: Crumb[];
  updatedPrefix: (label: string) => string;
  heroSubtitle: string;
  /** The last two badges; the first is the updated label, as on the English page. */
  badges: [string, string];
  quick: { label: string; text: ReactNode; stats: [string, string][]; cta: string };
  compare: Section & {
    intro: ReactNode;
    headers: [string, string, string, string, string, string, string];
    rows: CompareRow[];
    /** "Last checked … Sources:" before the source links. */
    note: ReactNode;
    sourceLabels: [string, string, string, string, string, string, string];
    /** After the last source link: "." or "。". */
    end: string;
  };
  where: Section & { intro: ReactNode; cta: string; cards: [Card, Card, Card] };
  kids: Section & { intro: ReactNode; headers: [string, string, string]; rows: KidsRow[]; note: ReactNode; more: ReactNode };
  booking: Section & { intro: ReactNode; items: ReactNode[]; tea: ReactNode; access: ReactNode; cta: string };
  faq: FaqItem[];
  gyg: { heading: string; intro: string; title: string; what: string };
  outside: ReactNode;
  iga: ReactNode;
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

const ICONS = [
  <svg key="museum" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M4 21V9l8-5 8 5v12" />
    <path d="M9 21v-6h6v6" />
  </svg>,
  <svg key="sword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4l5 5-9 9-5 1 1-5z" />
    <path d="M3 21l3-3" />
  </svg>,
  <svg key="tate" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20l7-7M13 11l7-7M15 4h5v5" />
    <path d="M4 15v5h5" />
  </svg>,
];

const NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const KLOOK_REL = "sponsored nofollow noopener";
const SLUG = "samurai-ninja-experience-tokyo";

export default function SamuraiNinjaIntl({
  copy: c,
  updated,
  updatedLabel,
  tourPicks,
}: {
  copy: SamuraiNinjaCopy;
  updated: PageUpdated;
  updatedLabel: string;
  /** The page's <KlookTourPicks> ("around Asakusa, the same day"), after the FAQ. */
  tourPicks: ReactNode;
}) {
  const locale = c.locale;
  const klookUrl = klookFor(SAMURAI_NINJA_EN_URL, locale);
  const gyg = { ...gygTokyoSamuraiNinja, title: c.gyg.title, what: c.gyg.what };
  const updatedText = c.updatedPrefix(updatedLabel);
  return (
    <>
      <Head>
        {seoTags({ route: c.route, title: c.title, desc: c.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(c.faq.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>
            {c.h1[0]} <br />
            {c.h1[1]}
          </h1>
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>{c.quick.label}</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText} style={{ marginTop: 0 }}>{c.quick.text}</p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                {c.quick.cta}
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoSamuraiNinja} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.compare} />
          <p className={styles.bodyText}>{c.compare.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.compare.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.kind}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.age}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.english}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>
            {c.compare.note}{" "}
            {SOURCE_URLS.map((url, i) => (
              <span key={url}>
                <a href={url} {...X}>{c.compare.sourceLabels[i]}</a>
                {i < SOURCE_URLS.length - 1 ? " · " : ""}
              </span>
            ))}
            {c.compare.end}
          </p>
        </section>

        <section className={styles.whoForSection}>
          <Head2 s={c.where} />
          <p className={styles.bodyText}>{c.where.intro}</p>
          <div className={styles.pickCtaRow} style={{ margin: "0 0 1.25rem" }}>
            <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.where.cta}
            </KlookLink>
            <GygCompareButton slug={SLUG} listing={gygTokyoSamuraiNinja} />
          </div>
          <div className={styles.whoForGrid}>
            {c.where.cards.map((item, i) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{ICONS[i]}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <Head2 s={c.kids} />
          <p className={styles.bodyText}>{c.kids.intro}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.kids.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.kids.rows.map((row) => (
                    <tr key={row.age}>
                      <td className={styles.tdProvider}>{row.age}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.kids.note}</p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{c.kids.more}</p>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.booking} />
          <p className={styles.bodyText}>{c.booking.intro}</p>
          <ul className={styles.bodyList}>
            {c.booking.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className={styles.bodyText}>{c.booking.tea}</p>
          <p className={styles.bodyText}>{c.booking.access}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {c.booking.cta}
            </KlookLink>
          </div>
        </section>

        <FaqList items={c.faq} />

        {tourPicks}

        <GygCompare slug={SLUG} heading={c.gyg.heading} intro={c.gyg.intro} listings={[gyg]} />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.outside}</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>{c.iga}</p>
        </section>
        <EsimCtaBottom />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={klookUrl} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                {c.banner.cta}
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoSamuraiNinja} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
