import type { ReactNode } from "react";
import Head from "next/head";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
import BookingEsimCard from "./BookingEsimCard";
import HotelStayBlock from "./HotelStayBlock";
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
import {
  sushiClassAsakusa,
  sushiClassHomeKitchen,
  sushiClassMeguroChef,
  sushiClassShinbashi,
  sushiClassTamaSushiAsakusa,
  sushiClassTokyoTower,
  sushiClassTsukiji,
  tokyoCookingClassesKlook,
} from "../lib/klook-links-p1202";
import { klookEsim, tsukijiCultureFoodTour, type KlookSameDayCard } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JSONLD_LANG, dateLabel, type TranslatedLocale } from "../lib/i18n";
import { articleJsonLd } from "../lib/structured-data";
import type { PageUpdated } from "../lib/page-dates";

/**
 * The translated editions of /guides/attractions/tokyo-sushi-making-class (task jtk-20261231-TR02).
 *
 * The English page's blocks in the same order: hero, disclosure, the Quick Answer box with its two
 * Klook buttons (the only CTA above the first H2, as on the English page), EsimCtaTop, then the H2s —
 * where to book (the seven-class table) / [same-day cards] / how much (Tamasushi's price list) / kids &
 * beginners / [BookingEsimCard] / how far in advance / [HotelStayBlock Tokyo] / EsimCtaBottom / FAQ /
 * related / closing banner.
 *
 * Areas, lengths, languages, formats, Tamasushi's prices, the cancellation terms, the check date
 * (2 Dec 2026, terms read 10 Nov 2026) and the source URL are the English page's, unchanged (that file
 * is not edited beyond hreflang). The Klook products are the English page's on the edition's locale
 * path with aid=119070 — no spare Klook ad id was left for these editions. The English page has no
 * KlookTourPicks or KlookTripPrep, so the whole layout lives here.
 */

export const TAMASUSHI_URL = "https://tamasushi.co.jp/pages/experience";

/** The English page's CHECKED (2 Dec 2026) and the date the Shinbashi terms were read (10 Nov 2026). */
export const checked = (locale: TranslatedLocale) => dateLabel("2026-12-02", locale);
export const termsRead = (locale: TranslatedLocale) => dateLabel("2026-11-10", locale);

export const X = { target: "_blank", rel: "noopener noreferrer" } as const;

/** In the English page's order: Shinbashi, Tsukiji, Asakusa, Tama Sushi, Tokyo Tower, Meguro, Nerima. */
const TOURS = [
  sushiClassShinbashi,
  sushiClassTsukiji,
  sushiClassAsakusa,
  sushiClassTamaSushiAsakusa,
  sushiClassTokyoTower,
  sushiClassMeguroChef,
  sushiClassHomeKitchen,
];

type Section = { label: string; h2: string };
type ClassRow = { name: string; area: string; time: string; english: string; kids: string; format: string };
type TamaRow = { course: string; price: string; where: string; what: string };
type CardCopy = { kind: string; label: string; cta: string; why: string };

export type SushiClassCopy = {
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
  quick: { label: string; stats: [string, string][]; text: ReactNode; ctaTsukiji: string; ctaAsakusa: string };
  /** First cell of each table's summary row ("Verdict"). */
  verdict: string;
  compare: Section & {
    intro: ReactNode;
    headers: [string, string, string, string, string, string, string];
    /** The six cells after "Verdict", in the header order. */
    summary: [ReactNode, string, string, string, string, string];
    rows: ClassRow[];
    book: string;
    note: ReactNode;
  };
  /** Tsukiji class, Asakusa class, Tsukiji food tour, eSIM — the English page's four cards. */
  sameDay: { heading: string; cards: [CardCopy, CardCopy, CardCopy, CardCopy] };
  price: Section & {
    intro: ReactNode;
    headers: [string, string, string, string];
    summary: [ReactNode, string, string];
    rows: TamaRow[];
    note: ReactNode;
    cta: string;
  };
  kids: Section & { intro: ReactNode; note: ReactNode; ctaTsukiji: string; ctaTower: string };
  booking: Section & {
    intro: ReactNode;
    headers: [string, string, string];
    /** Summary row first, then Shinbashi, Tamasushi, other Klook classes. */
    rows: [ReactNode, ReactNode, ReactNode][];
    note: ReactNode;
    ctaShinbashi: string;
    ctaTama: string;
  };
  faq: FaqItem[];
  related: RelatedItem[];
  banner: { title: string; desc: string; ctaTsukiji: string; ctaAll: string };
};

function Head2({ s }: { s: Section }) {
  return (
    <>
      <span className={styles.sectionLabel}>{s.label}</span>
      <h2 className={styles.sectionTitle}>{s.h2}</h2>
    </>
  );
}

const NOTE = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const CELL = { fontSize: "0.86rem" } as const;
const PROVIDER = { fontSize: "0.88rem" } as const;
const K = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function SushiClassIntl({
  copy: c,
  updated,
  updatedLabel,
}: {
  copy: SushiClassCopy;
  updated: PageUpdated;
  updatedLabel: string;
}) {
  const locale = c.locale;
  const url = (u: string) => klookFor(u, locale);
  const tsukiji = url(sushiClassTsukiji.url);
  const asakusa = url(sushiClassAsakusa.url);
  const allClasses = url(tokyoCookingClassesKlook);
  const cardUrls = [sushiClassTsukiji.url, sushiClassAsakusa.url, tsukijiCultureFoodTour.url, klookEsim.url];
  const sameDayCards: KlookSameDayCard[] = c.sameDay.cards.map((card, i) => ({
    label: card.label,
    kind: card.kind,
    ctaLabel: card.cta,
    why: card.why,
    url: url(cardUrls[i]),
  }));
  const updatedText = c.updatedPrefix(updatedLabel);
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {c.quick.stats.map(([label, value]) => (
                <div key={label} className={styles.verdictStat}>
                  <p className={styles.verdictStatLabel}>{label}</p>
                  <p className={styles.verdictStatValue}>{value}</p>
                </div>
              ))}
            </div>
            <p className={styles.verdictText}>{c.quick.text}</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={tsukiji} {...K} className={styles.verdictBtn}>
                {c.quick.ctaTsukiji}
              </KlookLink>
              <KlookLink href={asakusa} {...K} className={styles.verdictBtn}>
                {c.quick.ctaAsakusa}
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <Head2 s={c.compare} />
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.compare.intro}</p>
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
                  <tr>
                    <td className={styles.tdProvider} style={PROVIDER}>{c.verdict}</td>
                    {c.compare.summary.map((cellText, i) => (
                      <td key={i} style={CELL}>{i === 0 ? <strong>{cellText}</strong> : cellText}</td>
                    ))}
                  </tr>
                  {c.compare.rows.map((r, i) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={PROVIDER}>{r.name}</td>
                      <td style={CELL}>{r.area}</td>
                      <td style={CELL}>{r.time}</td>
                      <td style={CELL}>{r.english}</td>
                      <td style={CELL}>{r.kids}</td>
                      <td style={CELL}>{r.format}</td>
                      <td style={CELL}>
                        <KlookLink href={url(TOURS[i].url)} {...K}>{c.compare.book}</KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.compare.note}</p>
        </section>

        <KlookSameDayCards heading={c.sameDay.heading} cards={sameDayCards} locale={locale} />

        <section className={styles.comparisonSection}>
          <Head2 s={c.price} />
          <p className={styles.bodyText}>{c.price.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.price.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={PROVIDER}>{c.verdict}</td>
                    {c.price.summary.map((cellText, i) => (
                      <td key={i} style={CELL}>{i === 0 ? <strong>{cellText}</strong> : cellText}</td>
                    ))}
                  </tr>
                  {c.price.rows.map((r) => (
                    <tr key={r.course}>
                      <td className={styles.tdProvider} style={PROVIDER}>{r.course}</td>
                      <td className={styles.tdPrice} style={CELL}>{r.price}</td>
                      <td style={CELL}>{r.where}</td>
                      <td style={CELL}>{r.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.price.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={allClasses} {...K} className={styles.pickCta}>
              {c.price.cta}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <Head2 s={c.kids} />
          <p className={styles.bodyText}>{c.kids.intro}</p>
          <p className={styles.bodyText} style={NOTE}>{c.kids.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tsukiji} {...K} className={styles.pickCta}>
              {c.kids.ctaTsukiji}
            </KlookLink>
            <KlookLink href={url(sushiClassTokyoTower.url)} {...K} className={styles.pickCta}>
              {c.kids.ctaTower}
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <Head2 s={c.booking} />
          <p className={styles.bodyText}>{c.booking.intro}</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {c.booking.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.booking.rows.map(([who, confirm, cancel], i) => (
                    <tr key={i}>
                      <td className={styles.tdProvider} style={PROVIDER}>{who}</td>
                      <td style={CELL}>{i === 0 ? <strong>{confirm}</strong> : confirm}</td>
                      <td style={CELL}>{cancel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={NOTE}>{c.booking.note}</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={url(sushiClassShinbashi.url)} {...K} className={styles.pickCta}>
              {c.booking.ctaShinbashi}
            </KlookLink>
            <KlookLink href={url(sushiClassTamaSushiAsakusa.url)} {...K} className={styles.pickCta}>
              {c.booking.ctaTama}
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" />

        <EsimCtaBottom />

        <FaqList items={c.faq} />

        <Related items={c.related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>{c.banner.title}</h2>
            <p className={styles.ctaBannerDesc}>{c.banner.desc}</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={tsukiji} {...K} className={styles.ctaBannerBtn}>
                {c.banner.ctaTsukiji}
              </KlookLink>
              <KlookLink href={allClasses} {...K} className={styles.ctaBannerBtn}>
                {c.banner.ctaAll}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
