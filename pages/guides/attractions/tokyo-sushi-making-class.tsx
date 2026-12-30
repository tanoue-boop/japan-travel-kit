import Head from "next/head";
import Link from "next/link";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  sushiClassAsakusa,
  sushiClassHomeKitchen,
  sushiClassMeguroChef,
  sushiClassSameDayCards,
  sushiClassShinbashi,
  sushiClassTamaSushiAsakusa,
  sushiClassTokyoTower,
  sushiClassTsukiji,
  tokyoCookingClassesKlook,
} from "../../../lib/klook-links-p1202";
import type { KlookTour } from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Sushi making class in Tokyo, added 2 Dec 2026 (task-jtk-20261202-02).
 *
 * The sushi-only page: where to book a sushi-making class, what it costs, how long, which
 * area, English and children. Split by "making sushi" from tokyo-cooking-class (every
 * format: ramen, gyoza, wagashi) and tsukiji-market-food-tour (eating, not making).
 *
 * Classes: only listings found in the www.klook.com search index on 2 Dec 2026, with the
 * area, length, language and format each listing states there (122869, 120548, 37422,
 * 154406, 133122, 103554, 103390). "Kids: yes" only where the listing says children are
 * welcome (120548). Klook's own prices are not printed.
 *
 * Operator price, read 2 Dec 2026 by node fetch: tamasushi.co.jp/pages/experience
 * (Tsukiji Tamasushi, the 1924 sushi company) — Standard ¥10,000 + tax = ¥11,000,
 * Premium ¥16,500, Luxury ¥27,500 (from 2 people), Luxury with course meal (90 min)
 * ¥38,500, tax included; Standard / Premium at Harumi-dori (Tsukiji), Tsukiji Sushikuro
 * and Ginza Inz; changes and cancellation until the day before, 50% after.
 * Terms for 122869 (instant confirmation, no cancellation) carried from tokyo-cooking-class
 * (read 10 Nov 2026 off its LIVE JAPAN listing).
 */

const CHECKED = checkedLabel("2026-12-02");

const ROUTE = "/guides/attractions/tokyo-sushi-making-class";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const TAMASUSHI_URL = "https://tamasushi.co.jp/pages/experience";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type ClassRow = { tour: KlookTour; name: string; area: string; time: string; english: string; kids: string; format: string };

/** Classes confirmed on Klook on 2 Dec 2026. The verdict row is printed above these. */
const classRows: ClassRow[] = [
  {
    tour: sushiClassShinbashi,
    name: "Tokyo Sushi Making Experience",
    area: "Shinbashi",
    time: "1 hr 30 min",
    english: "Yes — English-speaking staff",
    kids: "Check the listing",
    format: "Join-in group; maki + temari or maki + nigiri",
  },
  {
    tour: sushiClassTsukiji,
    name: "Sushi Making Class at Tsukiji",
    area: "Tsukiji Outer Market",
    time: "1 hr 30 min",
    english: "Yes — English-speaking host with a pro sushi chef",
    kids: "Yes — children welcome",
    format: "Group class at the market",
  },
  {
    tour: sushiClassAsakusa,
    name: "Sushi Making Tokyo",
    area: "Asakusa (1 min from the station)",
    time: "1 hr 40 min",
    english: "Yes — English-speaking staff",
    kids: "Check the listing",
    format: "Join-in or private group; rolls + sushi",
  },
  {
    tour: sushiClassTamaSushiAsakusa,
    name: "Tama Sushi (private)",
    area: "Asakusa",
    time: "1 hr",
    english: "Yes",
    kids: "Check the listing",
    format: "Private group, certificate included",
  },
  {
    tour: sushiClassTokyoTower,
    name: "Sushi-Making Class near Tokyo Tower",
    area: "Near Tokyo Tower",
    time: "1 hr 30 min",
    english: "Check the listing",
    kids: "Check the listing",
    format: "Nigiri + California rolls; vegan, vegetarian or halal on request",
  },
  {
    tour: sushiClassMeguroChef,
    name: "Sushi-Making with a Professional Chef",
    area: "Meguro",
    time: "2 hr",
    english: "Check the listing",
    kids: "Check the listing",
    format: "Join-in; rice, knife work, fresh wasabi, tamagoyaki",
  },
  {
    tour: sushiClassHomeKitchen,
    name: "Tokyo Home Kitchen Sushi-Making",
    area: "Nerima (local home)",
    time: "3 hr",
    english: "Check the listing",
    kids: "Check the listing",
    format: "Home kitchen, recipe book to take home",
  },
];

const tamaRows = [
  { course: "Standard", price: "¥11,000", where: "Harumi-dori (Tsukiji), Tsukiji Sushikuro, Ginza Inz", what: "Six nigiri (tuna, salmon, ikura gunkan…), fresh wasabi, tamagoyaki show" },
  { course: "Premium", price: "¥16,500", where: "Harumi-dori (Tsukiji), Tsukiji Sushikuro, Ginza Inz", what: "Standard plus a whole-fish filleting demonstration and making the sushi rice" },
  { course: "Luxury (from 2 people)", price: "¥27,500", where: "Honten Jōru, Omotesando Hills, Takanawa Gateway", what: "Seasonal nigiri and hand rolls, a chef's knife demonstration, side-by-side tasting" },
  { course: "Luxury with course meal", price: "¥38,500", where: "Honten Jōru only", what: "90 minutes, with a full course" },
];

const faqItems = [
  {
    q: "Where can I book a sushi-making class in Tokyo?",
    a: `On Klook, which lists sushi-making classes in Tsukiji, Asakusa, Shinbashi, near Tokyo Tower, Meguro and Nerima; they run 1 to 3 hours, and the Shinbashi, Tsukiji and Asakusa listings state English-speaking staff or hosts. Sushi companies also sell their own: Tsukiji Tamasushi takes bookings for its sushi experience on its website. Listings checked ${CHECKED}.`,
  },
  {
    q: "How much is a sushi class in Tokyo?",
    a: "Tsukiji Tamasushi's own price list is ¥11,000 per person for its Standard course, ¥16,500 for Premium and ¥27,500 for Luxury (from two people), tax included, or ¥38,500 with a 90-minute course meal. Prices on Klook change by date and are on each listing.",
  },
  {
    q: "Are sushi classes suitable for kids or beginners?",
    a: "For beginners, yes: the formats assume no experience and end with you eating what you made. For children, check each listing: the 90-minute Tsukiji class says children are welcome; the others do not state an age in their listings, so confirm the minimum age before booking.",
  },
  {
    q: "How far in advance should I book a sushi class in Tokyo?",
    a: "As soon as your date is fixed. The Shinbashi class on Klook shows instant confirmation and no cancellation, so a booking cannot be undone; Tsukiji Tamasushi accepts changes and cancellations until the day before and charges 50% after that.",
  },
  {
    q: "How long does a sushi-making class in Tokyo take?",
    a: "Between 1 and 3 hours. A private class at Tama Sushi in Asakusa runs 1 hour, the Shinbashi and Tsukiji classes 1 hour 30 minutes, Sushi Making Tokyo in Asakusa 1 hour 40 minutes, the Meguro chef's class 2 hours and the home-kitchen class in Nerima 3 hours.",
  },
];

// 39 characters + " | Japan Travel Kit" = 58.
const TITLE = "Sushi Making Class Tokyo: Where to Book | Japan Travel Kit";
const DESCRIPTION =
  "Sushi making class Tokyo: 1–3 hour classes in Tsukiji, Asakusa, Shinbashi and near Tokyo Tower, most with English staff, and ¥11,000–¥27,500 at Tamasushi.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/tokyo-cooking-class", title: "Tokyo Cooking Class (2026): Sushi and Ramen Making — What to Expect" },
  { href: "/guides/attractions/tsukiji-market-food-tour", title: "Tsukiji Market Food Tour (2026): Hours, What to Eat and Which Tour to Book" },
  { href: "/guides/attractions/tokyo-food-tour", title: "Tokyo Food and Izakaya Tours (2026): Shinjuku Bar Hopping and What to Eat" },
  { href: "/guides/attractions/things-to-do-tokyo", title: "Things to Do in Tokyo 2026: Must-See Attractions & Prices" },
  { href: "/guides/attractions/tokyo-3-day-itinerary", title: "Tokyo 3 Day Itinerary (2026): What to Book, and in What Order" },
  { href: "/guides/attractions/tea-ceremony-japan", title: "Japanese Tea Ceremony Tokyo 2026: 10 Places & Prices" },
  { href: "/guides/attractions/kyoto-cooking-class", title: "Kyoto Cooking Class (2026): Sushi, Ramen, Wagashi Compared" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function TokyoSushiMakingClassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Sushi Making Class in Tokyo", item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Sushi Making Class in Tokyo</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Sushi Making Class Tokyo: <br />Where to Book, Price, Areas and Kids
          </h1>
          <p className={styles.heroSubtitle}>
            Seven classes on Klook, compared by neighbourhood, length, language and whether children can join, plus a
            sushi company&apos;s own price list.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Listings checked on Klook", "Operator prices"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Length</p>
                <p className={styles.verdictStatValue}>1 to 3 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Operator price</p>
                <p className={styles.verdictStatValue}>¥11,000–¥27,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Areas</p>
                <p className={styles.verdictStatValue}>Tsukiji, Asakusa, Shinbashi</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>sushi making class in Tokyo</strong> can be booked on Klook in Tsukiji, Asakusa, Shinbashi, near
              Tokyo Tower, Meguro and Nerima: classes run 1 to 3 hours, most often 90 minutes, and the Shinbashi, Tsukiji
              and Asakusa listings state English-speaking staff or hosts. On a sushi company&apos;s own price list, Tsukiji
              Tamasushi charges <strong>¥11,000</strong> per person for its Standard course, ¥16,500 for Premium and
              ¥27,500 for Luxury, tax included. Klook&apos;s prices change by date and are on each listing. Checked{" "}
              {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={sushiClassTsukiji.url} {...kBtn} className={styles.verdictBtn}>
                Tsukiji sushi class →
              </KlookLink>
              <KlookLink href={sushiClassAsakusa.url} {...kBtn} className={styles.verdictBtn}>
                Asakusa sushi class →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Can You Book a Sushi-Making Class in Tokyo?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>On Klook, in at least six neighbourhoods.</strong> These are the classes we could confirm on Klook on
            2 December 2026, with the area, length and language each listing states. Pick by the part of Tokyo you will
            be in that day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Class", "Area", "Length", "English", "Kids", "Format", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Market morning → Tsukiji</strong></td>
                    <td style={cell}>Shortest → Tama Sushi, 1 hr</td>
                    <td style={cell}>English stated → Shinbashi, Tsukiji, Asakusa</td>
                    <td style={cell}>With children → Tsukiji</td>
                    <td style={cell}>Vegan or halal → near Tokyo Tower</td>
                    <td style={cell}>All on Klook</td>
                  </tr>
                  {classRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.name}</td>
                      <td style={cell}>{r.area}</td>
                      <td style={cell}>{r.time}</td>
                      <td style={cell}>{r.english}</td>
                      <td style={cell}>{r.kids}</td>
                      <td style={cell}>{r.format}</td>
                      <td style={cell}>
                        <KlookLink href={r.tour.url} {...kBtn}>Klook</KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02. Sources: each class&apos;s Klook listing as shown in Klook&apos;s own search index
            (area, length, language, format). &ldquo;Check the listing&rdquo; means the listing did not state it. No
            Klook price is printed; open a listing for the price on your date.
          </p>
        </section>

        <KlookSameDayCards heading="Book with the class" cards={sushiClassSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Sushi Class in Tokyo?</h2>
          <p className={styles.bodyText}>
            <strong>¥11,000 to ¥27,500 per person on Tsukiji Tamasushi&apos;s own price list.</strong> Tamasushi, a Tsukiji
            sushi company founded in 1924, publishes its experience courses with prices: the Standard course has you
            shape six nigiri, the Premium course adds watching a whole fish being filleted and making the rice, and the
            Luxury course (from two people) runs at its Omotesando Hills and Takanawa Gateway restaurants. Klook
            classes are priced per date on each listing, which is why no Klook figure appears here.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tamasushi course", "Price (tax incl.)", "Where", "What you do"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>From ¥11,000</strong></td>
                    <td style={cell}>Tsukiji or Ginza for the two cheaper courses</td>
                    <td style={cell}>Standard if you just want to make it; Premium to see the fish prepared</td>
                  </tr>
                  {tamaRows.map((r) => (
                    <tr key={r.course}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.course}</td>
                      <td className={styles.tdPrice} style={cell}>{r.price}</td>
                      <td style={cell}>{r.where}</td>
                      <td style={cell}>{r.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(TAMASUSHI_URL, "Tsukiji Tamasushi, sushi experience")} (per person, tax
            included).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoCookingClassesKlook} {...kBtn} className={styles.pickCta}>
              Compare dates for every Tokyo class →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kids & beginners</span>
          <h2 className={styles.sectionTitle}>Are Sushi Classes Suitable for Kids or Beginners?</h2>
          <p className={styles.bodyText}>
            <strong>For beginners, yes; for children, check the listing.</strong> Every class here is built for people
            who have never made sushi, and each ends with you eating what you made. Only the 90-minute Tsukiji Outer
            Market class says on its listing that children are welcome; the others do not state an age, so check the
            minimum age before you book. For a vegan, vegetarian or halal menu, the class near Tokyo Tower takes requests.
            If the group would rather eat sushi than make it, the{" "}
            <Link href="/guides/attractions/tsukiji-market-food-tour">Tsukiji market food tour</Link> is the walking
            version; for ramen, gyoza or wagashi instead, see{" "}
            <Link href="/guides/attractions/tokyo-cooking-class">Tokyo cooking classes</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — Klook listings 120548 (children welcome) and 154406 (dietary requests).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={sushiClassTsukiji.url} {...kBtn} className={styles.pickCta}>
              Tsukiji class (children welcome) →
            </KlookLink>
            <KlookLink href={sushiClassTokyoTower.url} {...kBtn} className={styles.pickCta}>
              Class near Tokyo Tower →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far in Advance Should You Book?</h2>
          <p className={styles.bodyText}>
            <strong>As soon as the date is fixed — but only when it is fixed.</strong> A class has a kitchen&apos;s worth
            of places, and the terms are strict: the Shinbashi class on Klook shows instant confirmation and no
            cancellation, so a booking cannot be undone. Tsukiji Tamasushi accepts changes to the number of people and
            cancellations until the day before, and charges 50% of the price after that.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where you book", "Confirmation", "Cancellation"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Book once the day is certain</strong></td>
                    <td style={cell}>Read the terms on the listing before paying</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Shinbashi class (Klook)</td>
                    <td style={cell}>Instant</td>
                    <td style={cell}>No cancellation (terms read 10 Nov 2026)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Tsukiji Tamasushi (own website)</td>
                    <td style={cell}>By reservation</td>
                    <td style={cell}>Free until the day before; 50% after</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Other Klook classes</td>
                    <td style={cell}>Shown on each listing</td>
                    <td style={cell}>Shown on each listing at checkout</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(TAMASUSHI_URL, "Tsukiji Tamasushi, reservations")}; Shinbashi terms as read
            for our <Link href="/guides/attractions/tokyo-cooking-class">Tokyo cooking class guide</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={sushiClassShinbashi.url} {...kBtn} className={styles.pickCta}>
              Shinbashi sushi class →
            </KlookLink>
            <KlookLink href={sushiClassTamaSushiAsakusa.url} {...kBtn} className={styles.pickCta}>
              Private class at Tama Sushi →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
                    <path d="M17 11h2a2 2 0 0 1 0 4h-2" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Make the sushi, then eat it</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the class in the part of Tokyo you will already be in, and book once the date is certain.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={sushiClassTsukiji.url} {...kBtn} className={styles.ctaBannerBtn}>
                Tsukiji sushi class →
              </KlookLink>
              <KlookLink href={tokyoCookingClassesKlook} {...kBtn} className={styles.ctaBannerBtn}>
                All Tokyo classes →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
