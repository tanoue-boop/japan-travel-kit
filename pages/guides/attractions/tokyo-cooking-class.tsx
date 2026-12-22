import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { tokyoSubwayTicket, tokyoSightseeingBusTour } from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygTokyoCookingClasses, gygTokyoRamenClasses } from "../../../lib/gyg-links";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

// CTA link — Klook affiliate redirect (tracking link, listing confirmed live 19 Oct 2026).
const TOKYO_COOKING_CLASS_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1309224&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F122869-tokyo-sushi-making-experience-japanese-cooking-class%2F";

// Class length, location, course options and language are as the Klook listing describes them,
// checked 19 Oct 2026. No price appears on this page: Klook answers automated reads of its
// product pages with HTTP 403, and class pricing varies too widely by format to generalise.
const CHECKED = "19 October 2026";

// Booking terms for the same Klook activity (122869), read on 10 Nov 2026 off its Klook-powered
// listing on LIVE JAPAN (livejapan.com, ac0122869): klook.com itself answers automated reads with 403.
const TERMS_CHECKED = "10 November 2026";

// 29 Nov 2026 (C01): title leads with "for beginners" and the 90-minute class length, the two
// things the landing queries ask. No price range: Klook still answers automated reads with 403.
const TITLE = "Tokyo Cooking Classes for Beginners 2026: Sushi in 90 Min";
const DESC =
  "Tokyo cooking classes for beginners: a sushi-making class runs 1.5 hours in English, a sushi and ramen combo 2.5–3 hours. Where to book each one.";

const typeRows = [
  {
    type: "Sushi + ramen combo",
    learn: "Seasoning sushi rice, hand-shaping nigiri, ramen broth & noodles",
    good: "First-timers wanting the two signature dishes in one session",
  },
  {
    type: "Ramen + gyoza",
    learn: "Building dashi-based broth, noodles and folding gyoza",
    good: "Anyone who came for ramen above all else",
  },
  {
    type: "Wagashi & matcha",
    learn: "Shaping seasonal sweets and whisking matcha",
    good: "Visitors after a lighter, calmer hands-on session",
  },
  {
    type: "Market-tour class",
    learn: "Shopping for ingredients first, then cooking them",
    good: "Foodies who want the buying experience too",
  },
];

const whoFor = [
  {
    title: "Book a sushi + ramen class if…",
    desc: "You want Tokyo's two most iconic dishes in one go. The popular 2.5–3 hour combo sessions walk you through seasoning sushi rice and shaping nigiri, then making a ramen broth and noodles — a complete introduction with plenty to eat at the end.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Bring the family if…",
    desc: "You're travelling with children. Many Tokyo cooking classes welcome kids — often from around age five — and the hands-on shaping and folding tends to keep younger cooks engaged. Confirm the minimum age and any kid pricing when you book.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="3" />
        <circle cx="17" cy="9" r="2" />
        <path d="M3 21v-1a6 6 0 0 1 12 0v1M15 21v-1a5 5 0 0 1 6-4.9" />
      </svg>
    ),
  },
  {
    title: "Add a market tour if…",
    desc: "You want the full from-scratch experience. Some classes start with a walk through a local market or the Tsukiji outer market to buy ingredients before cooking them. It's a longer session, but you learn what to look for as well as how to cook it.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h2l2.4 12.3a1 1 0 0 0 1 .7h7.7a1 1 0 0 0 1-.8L20 7H6" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="17" cy="20" r="1" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Pick your dish and session length",
    desc: "Decide whether you want the sushi-and-ramen combo, a ramen-and-gyoza class, a wagashi-and-matcha session, or a class that includes a market shop. Length is the thing to read off the listing rather than price: a single-dish class can be as short as 90 minutes, while a combo or market class runs two and a half to three hours. Check what you actually cook, too — some sessions are more demonstration than participation.",
  },
  {
    title: "Confirm the language",
    desc: "Many Tokyo cooking classes are taught entirely in English, but not all — check the listing and confirm before booking if English instruction matters to you. This is especially worth doing for smaller, neighbourhood studios.",
  },
  {
    title: "Choose a neighbourhood",
    desc: "Classes run all over the city, with clusters around Tsukiji, Asakusa, Shinjuku and Tsukishima. Pick one that fits your itinerary so you're not crossing town — many are an easy add-on to a day you're already spending in that area.",
  },
  {
    title: "Check dietary needs and what's included",
    desc: "Ask whether vegetarian, halal or allergy-friendly options are available, and what the price covers — usually all ingredients, equipment and the meal you cook, sometimes with an optional sake pairing. Then book your slot online in advance.",
  },
];

const faqItems = [
  {
    q: "Are cooking classes in Tokyo suitable for beginners?",
    a: "Yes. The common formats assume no cooking experience: the Shinbashi sushi-making class compared here is a 1 hour 30 minute join-in group class with English-speaking staff and two courses, maki with temari sushi or maki with nigiri. Many classes also welcome children, often from around age five; confirm the minimum age on the listing for your date.",
  },
  {
    q: "How long do cooking classes in Tokyo usually last?",
    a: "Between 1.5 and 3 hours. A single-dish class such as the Shinbashi sushi-making class runs 1 hour 30 minutes, a sushi-and-ramen combo typically runs 2.5 to 3 hours, and a class that starts with a market shop runs longer still.",
  },
  {
    q: "What can I learn in a cooking class in Tokyo?",
    a: "Usually one or two signature dishes from scratch. A sushi class covers seasoning the rice and shaping maki, nigiri or temari sushi; a combo adds ramen broth and noodles; other formats teach gyoza, or wagashi sweets with matcha. Most finish with you eating everything you made.",
  },
  {
    q: "Where can I book a sushi-making class in Tokyo?",
    a: "The Shinbashi sushi-making class compared on this page is booked on Klook, which checks out in English and takes foreign cards. Its listing shows Instant Confirmation and No cancellation (terms read on 10 November 2026), so book a date you are sure of. Open the listing for the price on your date.",
  },
  {
    q: "Are Tokyo cooking classes in English?",
    a: "Many are taught entirely in English and are designed for international visitors, but not every class is, so it's worth confirming before you book — especially for smaller neighbourhood studios. Listings usually state the language of instruction. If English matters to you, choose a class that explicitly advertises an English-speaking instructor.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tokyo-cooking-class") } });

export default function TokyoCookingClassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tokyo-cooking-class" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tokyo-cooking-class" />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
            __html: articleJsonLd({
              route: "/guides/attractions/tokyo-cooking-class",
              headline: TITLE,
              description: DESC,
              updated,
            }),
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
                { "@type": "ListItem", position: 4, name: "Tokyo Cooking Class", item: "https://www.japan-travel-kit.com/guides/attractions/tokyo-cooking-class" },
              ],
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Tokyo Cooking Class</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Tokyo Cooking Classes for Beginners (2026): <br />Sushi in 90 Minutes, Sushi + Ramen in 2.5–3 Hours
          </h1>
          <p className={styles.heroSubtitle}>
            Most Tokyo cooking classes are built for beginners: you cook from scratch with a local instructor,
            then eat what you made. A sushi class runs about 1 hour 30 minutes and a
            sushi-and-ramen combo two and a half to three hours, many with English-speaking staff.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Hands-On & Beginner-Friendly", "English Classes"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Opening answer (18 Nov 2026; reworded 29 Nov): the three landing queries in one paragraph. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              Tokyo cooking classes are built for beginners: the Tokyo Sushi Making Experience in Shinbashi runs
              1 hour 30 minutes as a join-in group with English-speaking staff, and a sushi-and-ramen combo runs
              2.5 to 3 hours.
            </strong>{" "}
            You learn to season sushi rice and shape maki, nigiri or temari sushi, then eat what you made. The
            sushi-making class is booked on Klook, where the listing shows instant confirmation and no
            cancellation; the price for your date is on the listing.
          </p>
        </section>

        <EsimCtaTop />

        {/* The questions this page is most often found for, answered before anything else. */}
        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>Are Cooking Classes in Tokyo Suitable for Beginners?</h2>
          <p className={styles.bodyText}>
            Yes. The common formats assume no cooking experience: the sushi-making listing compared here is a
            1 hour 30 minute join-in group class with English-speaking staff, with two courses, maki with
            temari sushi or maki with nigiri. Many classes also welcome children, often from around age five,
            so confirm the language and minimum age on the listing for your date (details as listed on{" "}
            {CHECKED}).
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>How Long Do Cooking Classes in Tokyo Usually Last?</h2>
          <p className={styles.bodyText}>
            Between 1.5 and 3 hours. A single-dish class such as the Shinbashi sushi-making class runs 1 hour 30
            minutes, while a sushi-and-ramen combo typically runs 2.5 to 3 hours. A class that starts with a
            market shop runs longer, so it is best kept to a morning with nothing fixed straight after.
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>What Can You Learn in a Cooking Class in Tokyo?</h2>
          <p className={styles.bodyText}>
            One or two signature dishes from scratch. A sushi class covers seasoning the rice and shaping maki,
            nigiri or temari sushi; a combo adds ramen broth and noodles, and other formats teach gyoza or
            wagashi sweets with matcha. Most of the 1.5 to 3 hours is hands-on, and the class ends with you
            eating what you made. If it is the matcha you are after rather than the cooking, a{" "}
            <Link href="/guides/attractions/tea-ceremony-japan">tea ceremony in Tokyo</Link> takes 45 to
            90 minutes and costs ¥3,500 to ¥5,720 in Asakusa, Ginza, Harajuku or a hotel tea room, where you whisk
            your own bowl; 8 of the 10 places compared there run sessions in English.
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>Where Can You Book a Sushi-Making Class in Tokyo?</h2>
          <p className={styles.bodyText}>
            The Shinbashi sushi-making class compared here is booked on Klook, which checks out in English and
            takes foreign cards. Its listing shows Instant Confirmation and No cancellation (terms read on{" "}
            {TERMS_CHECKED}), so pick a date you are sure of and open the listing for the price on your date.
            GetYourGuide lists a second set of Tokyo kitchens if your date is full. Seven sushi-only classes in
            Tsukiji, Asakusa, Shinbashi and beyond, with lengths, English and children compared, are in our{" "}
            <Link href="/guides/attractions/tokyo-sushi-making-class">sushi making class in Tokyo</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOKYO_COOKING_CLASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the sushi-making class on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Most popular</p>
                <p className={styles.verdictStatValue}>Sushi + ramen combo</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Typical length</p>
                <p className={styles.verdictStatValue}>1.5 to 3 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Format</p>
                <p className={styles.verdictStatValue}>Group, hands-on, meet on site</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Language</p>
                <p className={styles.verdictStatValue}>Often English (confirm)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> the useful thing a class gives you is a skill you can repeat at home,
              which is why the dish matters more than the venue. The sushi-making listing compared here sits in
              Shinbashi in central Tokyo, runs 1 hour 30 minutes as a join-in group with English-speaking
              staff, and offers two courses — maki and temari sushi, or maki and nigiri. Longer formats pair
              sushi with ramen or add a market shop first. Most are beginner-friendly and many welcome
              children; confirm the language and minimum age when you book. Details as listed on {CHECKED}.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              <strong>Before you book:</strong> the Klook listing for this Shinbashi sushi class shows
              &ldquo;Instant Confirmation&rdquo; and &ldquo;No cancellation&rdquo;, so pick the date you are
              sure of. Terms read on {TERMS_CHECKED}; check the terms shown at checkout, which apply to your
              booking.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TOKYO_COOKING_CLASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Browse Tokyo Cooking Classes →
              </KlookLink>
              <GygCompareButton slug="tokyo-cooking-class" listing={gygTokyoCookingClasses} />
            </div>
          </div>
        </div>

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What a Tokyo Cooking Class Is Like</h2>
          <p className={styles.bodyText}>
            A cooking class is one of the most hands-on ways to get under the skin of Japanese food — and in
            Tokyo the most sought-after format pairs sushi and ramen in a single session. You don&apos;t just
            watch; you season the rice, shape the nigiri, build a broth and pull the noodles, then sit down to
            eat everything you made.
          </p>
          <p className={styles.bodyText}>
            Length varies more than people expect, and it is the clearest signal of what you are buying. The
            sushi-only listing compared here, in Shinbashi, runs 1 hour 30 minutes; a sushi-and-ramen combo
            typically runs two and a half to three; a market-tour class adds the shopping on top. No prices
            are printed here — Klook prices change by date, so open a listing for the figure on yours,
            and the range across formats is wide enough that a quoted band would mislead
            more than it helps. Most classes are beginner-friendly, many are taught in English, and a good
            number welcome children. Checked {CHECKED}.
          </p>
        </section>

        {/* Type table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Class types</span>
          <h2 className={styles.sectionTitle}>Which Cooking Class Should You Pick?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Class type", "What you learn", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {typeRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.type}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.learn}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.good}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Formats and inclusions vary by studio and are as of 2026 — confirm the menu, length and language at
            booking. Some classes add a sake pairing or begin with a market shop.
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which suits you</span>
          <h2 className={styles.sectionTitle}>Who Each Class Is For</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to book / steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How to Book a Cooking Class</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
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

        <KlookTourPicks
          heading="Around the Class"
          intro="A class is a half-day at most, so these are the bookings that tend to go either side of it. Open a listing for the current price on your date."
          tours={[tokyoSubwayTicket, tokyoSightseeingBusTour]}
        />

        {/* Same experience, different kitchens. The Klook class and the course details
            quoted from its listing are unchanged. */}
        <GygCompare
          slug="tokyo-cooking-class"
          heading="Tokyo Cooking Classes on GetYourGuide"
          intro="A class has a kitchen's worth of seats, so popular slots go early and the language you need is not always the one on offer. GetYourGuide lists its own set of Tokyo kitchens, and separates the ramen classes from the sushi ones — handy if you have already decided which of the two you came for."
          listings={[gygTokyoCookingClasses, gygTokyoRamenClasses]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            To taste regional ramen instead of making it, the <Link href="/guides/attractions/shin-yokohama-ramen-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shin-Yokohama Ramen Museum</Link> in Yokohama is ¥450 for adults to enter.
          </p>
        </section>
        <EsimCtaBottom />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 8 Nov 2026: the same formats in Kyoto, plus wagashi. */}
            <Link href="/guides/attractions/kyoto-cooking-class" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
                  <path d="M17 11h2a2 2 0 0 1 0 4h-2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Cooking Class (2026): Sushi, Ramen, Wagashi Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tsukiji-market-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12c3-4 7-5 10-5s6 2 8 5c-2 3-5 5-8 5s-7-1-10-5z" />
                  <circle cx="16" cy="12" r="1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tsukiji Market Food Tour (2026): Hours, What to Eat and Which Tour to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3h2l2.4 12.3a1 1 0 0 0 1 .7h7.7a1 1 0 0 0 1-.8L20 7H6" />
                  <circle cx="9" cy="20" r="1" />
                  <circle cx="17" cy="20" r="1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Food &amp; Izakaya Tours (2026): Shinjuku Bar Hopping &amp; What to Eat</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tea-ceremony-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
                  <path d="M17 9h2a2 2 0 0 1 0 4h-2" />
                  <path d="M6 3c0 1-1 1-1 2M10 3c0 1-1 1-1 2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tea Ceremony in Tokyo: Best Experiences, Prices &amp; Kyoto Options</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kimono-rental-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4" />
                  <path d="M12 7v14" />
                  <path d="M8 3L5 9v8a2 2 0 0 0 2 2M16 3l3 6v8a2 2 0 0 1-2 2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kimono Rental in Japan 2026: Prices, Where to Rent &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-observation-decks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3 7h-6l3-7z" />
                  <line x1="12" y1="9" x2="12" y2="21" />
                  <line x1="6" y1="21" x2="18" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Observation Decks (2026): Shibuya Sky vs Skytree vs Tokyo Tower</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Cook your own sushi &amp; ramen</h2>
            <p className={styles.ctaBannerDesc}>
              A hands-on class is a memorable way to learn Tokyo&apos;s signature dishes — and you eat the
              results. Browse English-friendly sushi and ramen classes, check the times and prices, and book
              your slot in advance.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TOKYO_COOKING_CLASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Browse Tokyo Cooking Classes →
              </KlookLink>
              <GygCompareButton slug="tokyo-cooking-class" listing={gygTokyoCookingClasses} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
