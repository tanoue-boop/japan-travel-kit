import type { ReactNode } from "react";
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
  hiroshimaPeaceHalfDayTour,
  shinkansenOsakaHiroshima,
  shinkansenTokyoHiroshima,
} from "../../../lib/klook-links";
import {
  hiroshimaOkonomiyakiOkosta,
  hiroshimaOkonomiyakiSweets,
  okonomiyakiClassSameDayCards,
} from "../../../lib/klook-links-p1205";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Hiroshima okonomiyaki cooking class, added 5 Dec 2026 (task-jtk-20261205-02).
 *
 * Which class to book, what it costs at the operator, booking lead time, English and diet
 * menus, and how it fits a Hiroshima day.
 *
 * Classes: only listings found in the www.klook.com search index on 5 Dec 2026 (117907
 * Otafuku's Hiroshima Station class, also listed as 46920; 146749 okonomiyaki and Japanese
 * sweets in Otemachi). No Klook price is printed. 146749 is run by a home-cooking instructor
 * with no operator site found, so no price is printed for it at all.
 *
 * Operator prices and rules, read 5 Dec 2026 by node fetch:
 *   otafuku.co.jp/visit/en/experience — OKOSTA, ekie, 1-2 Matsubara-cho, Minami-ku, 2 min on foot
 *     from JR Hiroshima Station. Standard Hiroshima okonomiyaki, Muslim friendly (squid and
 *     shrimp instead of pork, halal Okonomi Sauce made in its Malaysian factory), vegetarian
 *     (corn instead of pork), gluten-free (rice-flour noodles, GF sauce): 1.5 h, ¥2,500 tax
 *     incl. each. Party plans, 18:30 only, 2 h: one drink ¥3,300, all-you-can-drink ¥5,500.
 *     Slots 10:30–12:00, 13:00–14:30, 18:30–20:00. Reservation required at least three days
 *     ahead; same-day by phone only, +81-82-207-1277, 10:00–18:00. English classes available
 *     (its notes also say guidance is in Japanese). Apron and hat provided. Children in grades
 *     1–4 need one guardian each. Cancellation: 7 days before 20%, 3 days 50%, on the day 100%.
 *     Closed 31 Dec 2026 – 3 Jan 2027.
 *   otafuku.co.jp/visit/en/factory-museum/ — head office (Wood Egg, 7-4-5 Shoko Center,
 *     Nishi-ku): hot-plate class Tuesdays 11:30–13:00, ¥1,100, 2–10 people, age 6+, guided in
 *     Japanese; factory and museum tours free, weekdays, reservation required.
 */

const CHECKED = checkedLabel("2026-12-05");

const ROUTE = "/guides/attractions/hiroshima-okonomiyaki-class";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const OKOSTA_URL = "https://www.otafuku.co.jp/visit/en/experience";
const WOODEGG_URL = "https://www.otafuku.co.jp/visit/en/factory-museum/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type ClassRow = { name: string; time: string; price: string; lang: string; meet: string; book: ReactNode };

const classRows: ClassRow[] = [
  {
    name: "OKOSTA — Standard Hiroshima okonomiyaki (Otafuku)",
    time: "1.5 hr · 10:30, 13:00 or 18:30",
    price: "¥2,500",
    lang: "English classes available",
    meet: "ekie, beside JR Hiroshima Station (2 min)",
    book: <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn}>Klook</KlookLink>,
  },
  {
    name: "OKOSTA — Muslim-friendly, vegetarian or gluten-free",
    time: "1.5 hr",
    price: "¥2,500",
    lang: "English classes available",
    meet: "Same studio",
    book: ext(OKOSTA_URL, "Otafuku"),
  },
  {
    name: "OKOSTA — Dinner party plan (18:30 only)",
    time: "2 hr",
    price: "¥3,300 with 1 drink · ¥5,500 all-you-can-drink",
    lang: "English classes available",
    meet: "Same studio",
    book: ext(OKOSTA_URL, "Otafuku"),
  },
  {
    name: "Otafuku head office — hot-plate class (Wood Egg)",
    time: "1.5 hr · Tuesdays 11:30",
    price: "¥1,100",
    lang: "Japanese",
    meet: "Shoko Center, Nishi-ku (not central)",
    book: ext(WOODEGG_URL, "Otafuku"),
  },
  {
    name: "Okonomiyaki + Japanese sweets (home-cooking instructor)",
    time: "1.5 hr",
    price: "No operator site; price on the listing",
    lang: "Check the listing",
    meet: "3-3-1 Otemachi, near Peace Park",
    book: <KlookLink href={hiroshimaOkonomiyakiSweets.url} {...kBtn}>Klook</KlookLink>,
  },
];

const menuRows = [
  { menu: "Standard Hiroshima okonomiyaki", what: "Hiroshima style with pork and noodles, plus one topping: dried squid tempura, green onion, tomato & cheese, or spicy noodles", time: "1.5 hr", price: "¥2,500" },
  { menu: "Muslim friendly", what: "Squid and shrimp instead of pork; halal Okonomi Sauce from Otafuku's Malaysian factory", time: "1.5 hr", price: "¥2,500" },
  { menu: "Vegetarian", what: "Corn instead of pork; vegetarian Okonomi Sauce", time: "1.5 hr", price: "¥2,500" },
  { menu: "Gluten-free", what: "Rice-flour noodles and a gluten-free sauce", time: "1.5 hr", price: "¥2,500" },
  { menu: "Party plan, one drink (18:30)", what: "Class with one topping, appetizers and one drink", time: "2 hr", price: "¥3,300" },
  { menu: "Party plan, all you can drink (18:30)", what: "Class with one topping, appetizers and 2 hours of drinks", time: "2 hr", price: "¥5,500" },
];

const faqItems = [
  {
    q: "How much is an okonomiyaki class in Hiroshima?",
    a: `¥2,500 a person, tax included, for the 1.5-hour class at Otafuku's OKOSTA studio by Hiroshima Station; the Muslim-friendly, vegetarian and gluten-free versions cost the same. The 18:30 dinner plans are ¥3,300 with one drink and ¥5,500 with all you can drink, and Otafuku's Tuesday hot-plate class at its head office is ¥1,100. Checked ${CHECKED}.`,
  },
  {
    q: "How far ahead do you need to book?",
    a: "At least three days ahead, says Otafuku. OKOSTA takes same-day bookings by phone only (+81-82-207-1277, 10:00–18:00), and cancellation costs 20% from seven days before, 50% from three days and 100% on the day. A Klook booking follows Klook's terms on the listing.",
  },
  {
    q: "Is the okonomiyaki class in English?",
    a: "Otafuku says English classes are available at OKOSTA, and the Klook listing for the Hiroshima Station class names English and Japanese. Otafuku's booking notes also say guidance is in Japanese, so ask for English when you book. The head-office hot-plate class is guided in Japanese.",
  },
  {
    q: "Can vegetarians or Muslims join a Hiroshima okonomiyaki class?",
    a: "Yes. OKOSTA has a vegetarian menu with corn instead of pork and a vegetarian sauce, a Muslim-friendly menu with squid and shrimp and a halal Okonomi Sauce made in Otafuku's Malaysian factory, and a gluten-free menu with rice-flour noodles, all at ¥2,500.",
  },
  {
    q: "What time are the classes, and how long do they take?",
    a: "OKOSTA runs three 1.5-hour slots: 10:30–12:00, 13:00–14:30 and 18:30–20:00; the dinner party plans take 2 hours from 18:30. It closes for the New Year from 31 December 2026 to 3 January 2027.",
  },
];

// 40 characters + " | Japan Travel Kit" = 59.
const TITLE = "Hiroshima Okonomiyaki Class 2026: Prices | Japan Travel Kit";
const DESCRIPTION =
  "Hiroshima okonomiyaki class prices: Otafuku's OKOSTA by Hiroshima Station is 1.5 hours for ¥2,500, booked 3 days ahead, with vegetarian and halal menus.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "Hiroshima 2 Day Itinerary (2026): Peace Park and Miyajima" },
  { href: "/guides/attractions/hiroshima-peace-memorial-tours", title: "Hiroshima Peace Memorial Tour: Guides, Museum & Tickets" },
  { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "Hiroshima and Miyajima Day Trip (2026): Is One Day Enough?" },
  { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "Tokyo to Hiroshima Shinkansen 2026: ¥19,560, 3h47m Direct" },
  { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "Osaka to Hiroshima Shinkansen (2026): Time and Price" },
  { href: "/guides/attractions/kyoto-cooking-class", title: "Kyoto Cooking Class (2026): Sushi, Ramen, Wagashi Compared" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function HiroshimaOkonomiyakiClassPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Hiroshima Okonomiyaki Class", item: URL },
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
          <span className={styles.breadCurrent}>Hiroshima Okonomiyaki Class</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Hiroshima Okonomiyaki Cooking Class 2026: <br />Prices &amp; Booking
          </h1>
          <p className={styles.heroSubtitle}>
            The sauce maker&apos;s own studio by Hiroshima Station and the other classes compared on length, price,
            language and where they meet — plus how far ahead to book and the vegetarian and halal menus.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Operator prices", "Listings checked on Klook"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Class, per person</p>
                <p className={styles.verdictStatValue}>¥2,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Length</p>
                <p className={styles.verdictStatValue}>1.5 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Book</p>
                <p className={styles.verdictStatValue}>3 days ahead</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>Hiroshima okonomiyaki class</strong> at Otafuku&apos;s OKOSTA studio, 2 minutes on foot from JR
              Hiroshima Station, <strong>takes 1.5 hours and costs ¥2,500 a person</strong>, tax included, with
              Muslim-friendly, vegetarian and gluten-free versions at the same price. Booking is required: Otafuku asks
              for at least three days&apos; notice, takes same-day bookings by phone only, and runs three slots a day at
              10:30, 13:00 and 18:30. Klook&apos;s prices change by date and are on each listing. Checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn} className={styles.verdictBtn}>
                Hiroshima Station class (Otafuku) →
              </KlookLink>
              <KlookLink href={hiroshimaOkonomiyakiSweets.url} {...kBtn} className={styles.verdictBtn}>
                Okonomiyaki + Japanese sweets →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Hiroshima Okonomiyaki Class Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>OKOSTA by the station for most visitors; the Otemachi class to add Japanese sweets.</strong> OKOSTA
            is run by Otafuku, the Hiroshima maker of Otafuku okonomiyaki sauce, and cooks on a real
            teppan griddle. Its head-office class is cheaper but runs only on Tuesdays, in Japanese, outside the
            centre. Prices are each operator&apos;s own; the sweets class has no operator site, so its price is only on
            the listing.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Class", "Length", "Price (operator)", "Language", "Meeting point", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>OKOSTA standard: 1.5 hr</strong></td>
                    <td style={cell}><strong>¥2,500</strong></td>
                    <td style={cell}>English available</td>
                    <td style={cell}>Beside JR Hiroshima Station</td>
                    <td style={cell}>
                      <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn}>Klook</KlookLink>
                    </td>
                  </tr>
                  {classRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.name}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.price}</td>
                      <td style={cell}>{r.lang}</td>
                      <td style={cell}>{r.meet}</td>
                      <td style={cell}>{r.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(OKOSTA_URL, "Otafuku, OKOSTA at Hiroshima Station")} and{" "}
            {ext(WOODEGG_URL, "Otafuku, head office class")}. Tax included. Klook listings 117907 and 146749 as shown in
            Klook&apos;s own search index; no Klook price is printed, so open a listing for the price on your date.
          </p>
        </section>

        <KlookSameDayCards heading="Book with the class" cards={okonomiyakiClassSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is an Okonomiyaki Class in Hiroshima?</h2>
          <p className={styles.bodyText}>
            <strong>¥2,500 a person for 1.5 hours, whichever menu you pick.</strong> Every OKOSTA menu includes a paper
            apron and hat, so there is nothing to bring, and you eat what you cook straight off the griddle. The two
            18:30 party plans add appetizers and drinks and run 2 hours.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Menu", "What you cook", "Length", "Price"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Standard, with one topping, is the classic Hiroshima style</strong></td>
                    <td style={cell}>1.5 hr</td>
                    <td style={cell}><strong>¥2,500</strong></td>
                  </tr>
                  {menuRows.map((r) => (
                    <tr key={r.menu}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.menu}</td>
                      <td style={cell}>{r.what}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(OKOSTA_URL, "Otafuku, OKOSTA experience menu")}. Tax included.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn} className={styles.pickCta}>
              Check your date for the station class →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far Ahead Do You Need to Book?</h2>
          <p className={styles.bodyText}>
            <strong>At least three days ahead; on the day by phone only.</strong> OKOSTA takes bookings through its
            form or on +81-82-207-1277 (10:00–18:00), and only the phone line accepts a same-day booking. Cancelling
            costs 20% from seven days before, 50% from three days before and 100% on the day; a Klook booking follows
            Klook&apos;s own terms on the listing. The studio is closed for the New Year from 31 December 2026 to 3
            January 2027.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["How you book", "Lead time", "Cancellation"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Book 3+ days ahead and the slot is yours</strong></td>
                    <td style={cell}>Read the terms before paying</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Otafuku form</td>
                    <td style={cell}>3 days or more</td>
                    <td style={cell}>20% from 7 days, 50% from 3 days, 100% on the day</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Otafuku phone</td>
                    <td style={cell}>Up to the same day</td>
                    <td style={cell}>Same as above</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Klook</td>
                    <td style={cell}>Shown on each listing</td>
                    <td style={cell}>Klook&apos;s terms on each listing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(OKOSTA_URL, "Otafuku, OKOSTA reservations and cancellation")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn} className={styles.pickCta}>
              Book the station class on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Language &amp; diet</span>
          <h2 className={styles.sectionTitle}>Is It in English, and Can Vegetarians Join?</h2>
          <p className={styles.bodyText}>
            <strong>English classes are available, and there are vegetarian, Muslim-friendly and gluten-free menus.</strong>{" "}
            Otafuku says OKOSTA offers English classes, and the Klook listing for the station class names English and
            Japanese; Otafuku&apos;s booking notes also say guidance is in Japanese, so ask for English when you book.
            The vegetarian menu swaps pork for corn, the Muslim-friendly one uses squid and shrimp with a halal Okonomi
            Sauce from Otafuku&apos;s Malaysian factory, and the gluten-free one uses rice-flour noodles. Children in
            grades 1 to 4 of elementary school need one guardian each.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(OKOSTA_URL, "Otafuku, OKOSTA menus and notes")}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Plan the day</span>
          <h2 className={styles.sectionTitle}>Where Is the Class, and How Does It Fit a Hiroshima Day?</h2>
          <p className={styles.bodyText}>
            <strong>OKOSTA is in ekie, 2 minutes on foot from JR Hiroshima Station.</strong> That puts the 13:00 slot
            within reach of a morning shinkansen — see{" "}
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen">Tokyo to Hiroshima by shinkansen</Link> and{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen">Osaka to Hiroshima by shinkansen</Link> — and
            the 18:30 slot after a day at the museum with one of the{" "}
            <Link href="/guides/attractions/hiroshima-peace-memorial-tours">Hiroshima Peace Memorial tours</Link> or on
            a <Link href="/guides/attractions/hiroshima-miyajima-day-trip">Hiroshima and Miyajima day trip</Link>. Our{" "}
            <Link href="/guides/attractions/hiroshima-2-day-itinerary">Hiroshima 2-day itinerary</Link> already puts
            okonomiyaki in the Day 1 evening, so the dinner plan can replace that meal. The sweets class meets at 3-3-1
            Otemachi, on the Peace Park side of the city.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(OKOSTA_URL, "Otafuku, OKOSTA address and times")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoHiroshima.url} {...kBtn} className={styles.pickCta}>
              Tokyo → Hiroshima shinkansen →
            </KlookLink>
            <KlookLink href={shinkansenOsakaHiroshima.url} {...kBtn} className={styles.pickCta}>
              Osaka → Hiroshima shinkansen →
            </KlookLink>
            <KlookLink href={hiroshimaPeaceHalfDayTour.url} {...kBtn} className={styles.pickCta}>
              Peace Park half-day tour →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="hiroshima" />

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
                    <path d="M3 11h18" />
                    <path d="M5 11a7 7 0 0 0 14 0" />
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
            <h2 className={styles.ctaBannerTitle}>Cook it on the teppan, then eat it there</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the slot that fits your train, and book three days ahead.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hiroshimaOkonomiyakiOkosta.url} {...kBtn} className={styles.ctaBannerBtn}>
                Hiroshima Station class →
              </KlookLink>
              <KlookLink href={hiroshimaOkonomiyakiSweets.url} {...kBtn} className={styles.ctaBannerBtn}>
                Okonomiyaki + sweets →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
