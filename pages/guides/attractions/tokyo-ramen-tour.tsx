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
import { tokyoSubwayTicket, type KlookTour } from "../../../lib/klook-links";
import { shinYokohamaRamenMuseumTicket } from "../../../lib/klook-links-a35";
import {
  ramenAwardWinningTour,
  ramenPrivateShinjuku,
  ramenTastingTour,
  ramenTourSameDayCards,
  ramenVeganShibuya,
  tokyoFoodToursKlook,
} from "../../../lib/klook-links-p1203";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Tokyo ramen tour, added 3 Dec 2026 (task-jtk-20261203-02).
 *
 * The ramen-only, guided page: which ramen tours can be booked, where, how long, how many
 * bowls, what language, and for whom. Split by "a guide who takes you to ramen shops" from
 * shin-yokohama-ramen-museum-tickets (admission to one building), tokyo-food-tour (every
 * daytime food walk) and tokyo-night-food-tour (izakaya and bars after dark), and from
 * tokyo-cooking-class (making ramen rather than eating it).
 *
 * Tours: only listings found in the www.klook.com search index on 3 Dec 2026 (28333, 132301,
 * 101450, 103249), with the area, length, bowls, time, language and format each listing
 * states there. "Check the listing" where the index did not show a value. No Klook price.
 * No ramen tour on Klook states halal food; 103249 states vegan and vegetarian.
 *
 * Shin-Yokohama Ramen Museum, re-read 3 Dec 2026 by node fetch on raumen.co.jp/guidance/:
 * adult ¥450, elementary and junior high ¥100; weekdays 11:00–21:00, weekends and holidays
 * 10:30–21:00; junior high and older asked to order one bowl each; no seat reservations.
 */

const CHECKED = checkedLabel("2026-12-03");

const ROUTE = "/guides/attractions/tokyo-ramen-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const RAUMEN_URL = "https://www.raumen.co.jp/guidance/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type TourRow = {
  tour: KlookTour;
  name: string;
  area: string;
  time: string;
  bowls: string;
  slot: string;
  language: string;
  bestFor: string;
};

/** Ramen tours confirmed on Klook on 3 Dec 2026. The verdict row is printed above these. */
const tourRows: TourRow[] = [
  {
    tour: ramenTastingTour,
    name: "Tokyo Ramen Tasting Tour",
    area: "Three neighbourhoods, including Shibuya",
    time: "Check the listing",
    bowls: "6 mini bowls from a choice of 11, at 3 shops",
    slot: "Check the listing",
    language: "English-speaking guide",
    bestFor: "First-timers who want to try several styles",
  },
  {
    tour: ramenAwardWinningTour,
    name: "Award-Winning Ramen Restaurants Tasting Tour",
    area: "Shinjuku (meets at Shinjuku Station)",
    time: "4 hr",
    bowls: "3 award-winning shops, a different broth at each",
    slot: "Check the listing",
    language: "Chinese, English, Japanese",
    bestFor: "Ramen fans; join-in or private group",
  },
  {
    tour: ramenPrivateShinjuku,
    name: "2 Hr Private Shinjuku Ramen Experience",
    area: "Shinjuku",
    time: "2 hr",
    bowls: "Ramen at 2 shops: a heartier and a lighter bowl",
    slot: "Check the listing",
    language: "English, Japanese",
    bestFor: "Couples and families; dietary needs taken into account",
  },
  {
    tour: ramenVeganShibuya,
    name: "Shibuya Vegan Ramen Food Tour",
    area: "Shibuya (Hachiko exit)",
    time: "2 hr",
    bowls: "4 mini vegan ramen bowls",
    slot: "11:00–13:00 slot; other departures on the listing",
    language: "English-speaking guide",
    bestFor: "Vegans and vegetarians; small group",
  },
];

const faqItems = [
  {
    q: "What ramen tours can you book in Tokyo?",
    a: `Four on Klook: a tasting tour with 6 mini bowls at 3 shops in three neighbourhoods including Shibuya, a 4-hour tour of three award-winning Shinjuku shops, a private 2-hour Shinjuku tour with two bowls, and a 2-hour vegan ramen tour in Shibuya with 4 mini bowls. Listings checked ${CHECKED}.`,
  },
  {
    q: "How long is a Tokyo ramen tour?",
    a: "Two to four hours. The private Shinjuku tour and the Shibuya vegan tour each run 2 hours, and the award-winning Shinjuku tour runs 4 hours from Shinjuku Station. The tasting tour's length is shown on its Klook listing.",
  },
  {
    q: "Are there vegetarian or halal ramen tours in Tokyo?",
    a: "Vegetarian and vegan, yes: the Shibuya vegan ramen tour on Klook serves 4 mini vegan bowls and caters for vegan and vegetarian diets. None of the Klook ramen tours states halal food; the private Shinjuku tour picks shops around your dietary needs, so ask the operator before booking.",
  },
  {
    q: "Is a ramen tour or the Shin-Yokohama Ramen Museum better?",
    a: "A tour if you want a guide to explain the bowls and walk you between real shops in Shinjuku or Shibuya; the museum if you would rather go at your own pace. Museum entry is ¥450 for adults and ¥100 for elementary and junior high students, and everyone of junior high age or older is asked to order one bowl.",
  },
  {
    q: "How many bowls of ramen do you eat on a ramen tour?",
    a: "It depends on the tour: 6 mini bowls on the tasting tour, 4 mini vegan bowls in Shibuya, two bowls on the private Shinjuku tour and three shops on the award-winning Shinjuku tour. Mini bowls are why six is manageable in one outing.",
  },
];

// 41 characters + " | Japan Travel Kit" = 60.
const TITLE = "Tokyo Ramen Tour: 4 Guided Tours Compared | Japan Travel Kit";
const DESCRIPTION =
  "Tokyo ramen tour: 4 ramen food tours on Klook in Shinjuku and Shibuya, 2 to 4 hours, up to 6 mini bowls at 3 shops, English guides and a vegan option.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/shin-yokohama-ramen-museum-tickets", title: "Shin-Yokohama Ramen Museum Tickets 2026: Price & Hours" },
  { href: "/guides/attractions/tokyo-food-tour", title: "Tokyo Food and Izakaya Tours (2026): Shinjuku Bar Hopping and What to Eat" },
  { href: "/guides/attractions/tokyo-night-food-tour", title: "Tokyo Night Food Tour (2026): Omoide Yokocho, Golden Gai and the 20+ Rule" },
  { href: "/guides/attractions/tokyo-cooking-class", title: "Tokyo Cooking Class (2026): Sushi and Ramen Making — What to Expect" },
  { href: "/guides/attractions/tokyo-sushi-making-class", title: "Sushi Making Class Tokyo: Where to Book" },
  { href: "/guides/attractions/things-to-do-tokyo", title: "Things to Do in Tokyo 2026: Must-See Attractions & Prices" },
  { href: "/guides/attractions/tokyo-3-day-itinerary", title: "Tokyo 3 Day Itinerary (2026): What to Book, and in What Order" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function TokyoRamenTourPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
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
                { "@type": "ListItem", position: 4, name: "Tokyo Ramen Tour", item: URL },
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
          <span className={styles.breadCurrent}>Tokyo Ramen Tour</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Tokyo Ramen Tour: <br />4 Ramen Food Tours in Shinjuku and Shibuya
          </h1>
          <p className={styles.heroSubtitle}>
            Every guided ramen tour on Klook, compared by area, length, bowls, time of day and language — and when the
            Ramen Museum is the better day out.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Listings checked on Klook", "Museum rules from the official site"].map((t) => (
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
                <p className={styles.verdictStatValue}>2 to 4 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Bowls</p>
                <p className={styles.verdictStatValue}>Up to 6 mini bowls</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Areas</p>
                <p className={styles.verdictStatValue}>Shinjuku, Shibuya</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>Tokyo ramen tour</strong> on Klook runs <strong>2 to 4 hours</strong> and visits 2 or 3 ramen
              shops in Shinjuku or Shibuya, with up to <strong>6 mini bowls</strong>: four guided tours are bookable. The
              tasting tour serves 6 mini bowls from a choice of 11 at 3 shops, the Shinjuku tour spends 4 hours at three
              award-winning shops, and the Shibuya vegan tour serves 4 mini vegan bowls in 2 hours, all with English
              guides. Klook&apos;s prices change by date and are on each listing. Checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={ramenTastingTour.url} {...kBtn} className={styles.verdictBtn}>
                6-bowl tasting tour →
              </KlookLink>
              <KlookLink href={ramenAwardWinningTour.url} {...kBtn} className={styles.verdictBtn}>
                Shinjuku award-winning shops →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Ramen Tour in Tokyo Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>The tasting tour for the most bowls, Shinjuku for the award-winning shops, Shibuya for vegan.</strong>{" "}
            These are the four guided ramen tours found on Klook on 3 December 2026, with what each listing states about
            the area, length, bowls, time of day and language. Every one of them is about eating ramen with a guide —
            not a general food walk, an izakaya night or a museum ticket.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "Area", "Length", "Bowls included", "Time of day", "Language", "Best for", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Shinjuku or Shibuya</strong></td>
                    <td style={cell}>Shortest → 2 hr</td>
                    <td style={cell}>Most bowls → tasting tour, 6</td>
                    <td style={cell}>Fixed late-morning slot → vegan tour</td>
                    <td style={cell}>All list English</td>
                    <td style={cell}>Private → Shinjuku 2 hr</td>
                    <td style={cell}>All on Klook</td>
                  </tr>
                  {tourRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.name}</td>
                      <td style={cell}>{r.area}</td>
                      <td style={cell}>{r.time}</td>
                      <td style={cell}>{r.bowls}</td>
                      <td style={cell}>{r.slot}</td>
                      <td style={cell}>{r.language}</td>
                      <td style={cell}>{r.bestFor}</td>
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
            Last checked: 2026-12-03. Sources: each tour&apos;s Klook listing as shown in Klook&apos;s own search index
            (Klook activities 28333, 132301, 101450 and 103249). &ldquo;Check the listing&rdquo; means the listing did
            not state it. No Klook price is printed; open a listing for the price on your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoFoodToursKlook} {...kBtn} className={styles.pickCta}>
              Compare dates for every Tokyo food tour →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book with the tour" cards={ramenTourSameDayCards} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Worth it?</span>
          <h2 className={styles.sectionTitle}>Is a Ramen Tour in Tokyo Worth It?</h2>
          <p className={styles.bodyText}>
            <strong>Yes on a first visit, or if you want several styles in one go; less so if you already order ramen
            with confidence.</strong> What a tour adds is the choice of shop, the walk between them and someone to
            explain the broths — the tasting tour fits 6 mini bowls into one outing, which a single visitor ordering
            full bowls could not. If you are comfortable with a ticket machine and a queue, a bowl on your own costs
            only the bowl. For yakitori, izakaya and bars after dark instead, the{" "}
            <Link href="/guides/attractions/tokyo-night-food-tour">Tokyo night food tour</Link> guide compares the
            Shinjuku evenings; for a daytime walk across many dishes, see the{" "}
            <Link href="/guides/attractions/tokyo-food-tour">Tokyo food tour</Link> comparison.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>How Long Is a Tokyo Ramen Tour?</h2>
          <p className={styles.bodyText}>
            <strong>Two to four hours.</strong> The private Shinjuku tour and the Shibuya vegan tour each run 2 hours,
            and the award-winning Shinjuku tour runs 4 hours from Shinjuku Station. The vegan tour lists an 11:00–13:00
            slot, so it doubles as lunch; the other listings show their departure times at checkout. Shibuya and
            Shinjuku are both on the Fukutoshin Line, so a{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket">Tokyo Subway Ticket</Link> covers the ride to the
            meeting point.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ramenPrivateShinjuku.url} {...kBtn} className={styles.pickCta}>
              Private 2-hour Shinjuku tour →
            </KlookLink>
            <KlookLink href={tokyoSubwayTicket.url} {...kBtn} className={styles.pickCta}>
              Tokyo Subway Ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Diet</span>
          <h2 className={styles.sectionTitle}>Are There Vegetarian or Halal Ramen Tours?</h2>
          <p className={styles.bodyText}>
            <strong>Vegetarian and vegan, yes; halal is not stated on any Klook ramen tour.</strong> The Shibuya tour
            serves 4 mini vegan ramen bowls and says it caters for vegan and vegetarian diets, with restrictions flagged
            in advance. The private Shinjuku tour picks its two shops around your tastes and dietary needs, but its
            listing does not promise halal food, so ask the operator before booking. Most ramen broths are made with
            pork, chicken or fish, which is why a dedicated tour matters for these diets.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — Klook listings 103249 (vegan and vegetarian) and 101450 (dietary needs).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ramenVeganShibuya.url} {...kBtn} className={styles.pickCta}>
              Shibuya vegan ramen tour →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Museum</span>
          <h2 className={styles.sectionTitle}>Ramen Tour or Shin-Yokohama Ramen Museum?</h2>
          <p className={styles.bodyText}>
            <strong>A tour for a guide in Tokyo&apos;s own streets; the museum for a self-paced visit in
            Yokohama.</strong> The Shin-Yokohama Ramen Museum gathers ramen shops under one roof: entry is ¥450 for
            adults and ¥100 for elementary and junior high students, and everyone of junior high age or older is asked
            to order one bowl. There is no guide and no seat booking at the shops. Our{" "}
            <Link href="/guides/attractions/shin-yokohama-ramen-museum-tickets">Shin-Yokohama Ramen Museum tickets</Link>{" "}
            guide has the full rules; to make ramen rather than eat it, see{" "}
            <Link href="/guides/attractions/tokyo-cooking-class">Tokyo cooking classes</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Ramen tour (Klook)", "Shin-Yokohama Ramen Museum"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Guide and several shops in Tokyo</strong></td>
                    <td style={cell}><strong>Self-paced, one building</strong></td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Where</td>
                    <td style={cell}>Shinjuku or Shibuya</td>
                    <td style={cell}>Shin-Yokohama</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Time</td>
                    <td style={cell}>2 to 4 hours, at a booked start</td>
                    <td style={cell}>Weekdays 11:00–21:00; weekends and holidays 10:30–21:00</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Ramen</td>
                    <td style={cell}>Included: up to 6 mini bowls, by tour</td>
                    <td style={cell}>Paid at each shop; one bowl each from junior high age</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Entry</td>
                    <td style={cell}>On each Klook listing</td>
                    <td style={cell}>Adults ¥450; elementary and junior high ¥100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — {ext(RAUMEN_URL, "Shin-Yokohama Ramen Museum, admission guide")}; tours as in
            the comparison table above.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinYokohamaRamenMuseumTicket.url} {...kBtn} className={styles.pickCta}>
              Ramen Museum entry →
            </KlookLink>
            <KlookLink href={ramenTastingTour.url} {...kBtn} className={styles.pickCta}>
              Tokyo tasting tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>On your own</span>
          <h2 className={styles.sectionTitle}>How Do You Pick a Ramen Shop Without a Tour?</h2>
          <p className={styles.bodyText}>
            <strong>Choose by broth first, then by the queue you can live with.</strong> Ramen is usually sorted by its
            seasoning or broth — shoyu (soy), shio (salt), miso and tonkotsu (pork bone) — so decide which one you want
            before picking a street. Many shops sell tickets from a machine by the door: buy the ticket, hand it over at
            the counter, and expect a short, quiet meal rather than a long one. Lunchtime and the early evening are when
            queues are longest. If you want only one or two bowls, this costs nothing but the bowl; if you want six
            styles in an afternoon, that is what the tasting tour is for.
          </p>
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
            <h2 className={styles.ctaBannerTitle}>Several bowls, one guide</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the tour in the part of Tokyo you will already be in, and check the start time on your date.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={ramenTastingTour.url} {...kBtn} className={styles.ctaBannerBtn}>
                Ramen tasting tour →
              </KlookLink>
              <KlookLink href={tokyoFoodToursKlook} {...kBtn} className={styles.ctaBannerBtn}>
                All Tokyo food tours →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
