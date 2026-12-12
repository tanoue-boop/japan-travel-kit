import type { ReactNode } from "react";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrSanyoSaninAreaPass, hiroshimaMiyajimaJoinDayTour, matsueIzumoTaishaPrivateDayTour, hiroshimaMiyajimaFerryDayTour } from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35, reworked for the "sanyo sanin area pass (price)" queries by
// jtk-20261205-R08. Every figure was read by node fetch on 5 Dec 2026:
//  - JR West's pass page (OFFICIAL): 7-day ¥23,000 / child ¥11,500, one price on the
//    page (no separate online or station price); reserved and non-reserved Sanyo
//    Shinkansen Shin-Osaka ⇔ Hakata with no train type excluded; "Trains below cannot
//    be used" names only the Tokaido and Kyushu Shinkansen; HARUKA, YAKUMO, KONOTORI;
//    Miyajima ferry; Have Fun in Yamaguchi set ¥23,500.
//  - Sibling pass pages under JRWEST_PASS_BASE: kansai_hiroshima ¥17,000 (5 days),
//    kansai_sanin ¥18,000 (7), all ¥26,000 (7).
//  - Smart EX table (SMARTEX), NOZOMI/MIZUHO reserved, regular season, adult:
//    Shin-Osaka–Okayama ¥6,260, Okayama–Hiroshima ¥6,260, Shin-Osaka–Hiroshima ¥10,750,
//    Hiroshima–Hakata ¥9,430, Shin-Osaka–Hakata ¥15,820.
//  - YAKUMO from Okayama, JR West "きっぷのルール" Dec 2026 issue p.15 (KIPPU): Izumo-shi
//    220.7 km fare ¥4,070 + reserved limited express ¥2,950; Matsue 188.0 km ¥3,410 + ¥2,730.
//  - HARUKA One-way Ticket Kansai Airport → Osaka / Shin-Osaka ¥1,900 (HARUKA).
//  - JAPAN RAIL PASS 7-day Ordinary ¥50,000 online / ¥53,000 via an agency (JRP_PRICE);
//    NOZOMI MIZUHO Ticket Shin-Osaka–Hakata ¥4,960 (JRP_NOZOMI).
// No Klook price is printed.
const ROUTE = "/guides/transport/sanyo-sanin-area-pass";
const CHECKED_ISO = "2026-12-05";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}sanyo_sanin/`;
const SMARTEX = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=126000198&depArea=02";
const KIPPU = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const HARUKA = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const JRP_NOZOMI = "https://japanrailpass.net/en/use/special-ticket/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" style={srcStyle}>
      {children}
    </a>
  );
}

const lastChecked = (sources: { href: string; label: string }[]) => (
  <>
    Last checked: {CHECKED_ISO} —{" "}
    {sources.map((s, i) => (
      <span key={s.href}>
        {i ? ", " : ""}
        <Src href={s.href}>{s.label}</Src>
      </span>
    ))}
    .
  </>
);

export default function SanyoSaninAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Sanyo-San'in Area Pass"
      title="JR Sanyo-San'in Area Pass 2026: 7-Day Price & Worth It"
      description="JR Sanyo-San'in Area Pass price: ¥23,000 for 7 days (child ¥11,500). Sanyo Shinkansen Shin-Osaka–Hakata incl. Nozomi, YAKUMO to Matsue, worth-it table."
      h1={<>JR Sanyo-San&apos;in Area Pass 2026: <br />7-Day Price &amp; Worth It</>}
      subtitle="Seven days of JR West from Kansai Airport to Hakata, with Hiroshima, Miyajima, Okayama, Matsue and Izumo on the way — the price, what it covers and when it pays off."
      badges={[`Checked ${CHECKED}`, "¥23,000 · 7 days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The JR Sanyo-San&apos;in Area Pass price is <strong>¥23,000 for adults and ¥11,500 for children (6–11)</strong>{" "}
            for <strong>7 consecutive days</strong>, one price on JR West&apos;s own page with no separate online or
            station rate. It gives unlimited rides on the <strong>Sanyo Shinkansen between Shin-Osaka and Hakata
            (Nozomi and Mizuho included)</strong>, the YAKUMO and other limited expresses to the San&apos;in coast, the
            HARUKA from Kansai Airport and JR West local trains in Kansai and the west.
          </p>
          <p className={styles.bodyText}>
            A week from Kansai Airport to Matsue, Izumo, Hiroshima and Hakata costs ¥37,890 on single tickets, so the
            pass saves ¥14,890; a plain Shin-Osaka–Hiroshima return (¥21,500) does not need it. The Tokaido Shinkansen to
            Kyoto or Tokyo and the Kyushu Shinkansen south of Hakata are not covered. JR West&apos;s pass page, checked{" "}
            {CHECKED}.
          </p>
        </>
      }
      main={{ href: jrSanyoSaninAreaPass.url, label: "Check the Sanyo-San'in Area Pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥23,000 / ¥11,500" },
        { label: "Validity", value: "7 consecutive days" },
        { label: "Shinkansen", value: "Sanyo, Shin-Osaka ⇔ Hakata, Nozomi included" },
        { label: "Also covered", value: "YAKUMO to Matsue & Izumo, Miyajima ferry, Kansai Airport HARUKA" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the pass for a week that goes past Hiroshima — to Hakata or the San&apos;in coast.
          If you turn back at Hiroshima, the five-day Kansai-Hiroshima Area Pass (¥17,000) is the smaller one; for
          Matsue without Hiroshima, the Kansai-San&apos;in Area Pass (¥18,000); add Kanazawa and it is the All Area
          Pass (¥26,000).
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Sanyo-San'in Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥23,000 for an adult and ¥11,500 for a child, for 7 days — the only length.</strong> JR West
              lists the same price whether you reserve on JR-WEST ONLINE TRAIN RESERVATION or buy an exchange order
              from an agency; it also sells the pass with the &ldquo;Have Fun in Yamaguchi Pass&rdquo; at ¥23,500.
            </p>
          ),
          table: {
            head: ["Product", "Adult (12+)", "Child (6–11)", "Days"],
            rows: [
              ["Short answer: Sanyo-San'in Area Pass", "¥23,000", "¥11,500", "7 consecutive"],
              ["Pass + Have Fun in Yamaguchi Pass (5 facilities)", "¥23,500", "Not listed", "7 consecutive"],
              ["Children aged 1–5", "Free", "Up to two per pass holder without their own reserved seat", "—"],
            ],
            note: (
              <>
                {lastChecked([{ href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" }])} The price is set by
                the date of purchase. Klook sells the exchange order at its own price; open the listing for your date.
              </>
            ),
          },
          ctas: [{ href: jrSanyoSaninAreaPass.url, label: "Book the Sanyo-San'in Area Pass on Klook →" }],
        },
        {
          label: "Worth it",
          title: "Is the Sanyo-San'in Area Pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes for a loop that reaches Hakata or the San&apos;in coast; no for a Hiroshima return.</strong>{" "}
              The San&apos;in side is reached by the YAKUMO from Okayama, so the loop below runs Kansai Airport → Osaka
              → Okayama → Matsue and Izumo → back to Okayama → Hiroshima → Hakata, one adult, one way each leg.
            </p>
          ),
          table: {
            head: ["Trip (adult, reserved seats)", "Single tickets", "Pass", "Result"],
            rows: [
              ["Short answer: Kansai Airport → Osaka → Matsue & Izumo → Hiroshima → Hakata", "¥37,890", "¥23,000", "Pass ¥14,890 cheaper"],
              ["Kansai Airport → Shin-Osaka, HARUKA", "¥1,900", "Included", "—"],
              ["Shin-Osaka → Okayama, Sanyo Shinkansen", "¥6,260", "Included", "—"],
              ["Okayama → Izumo-shi (via Matsue), YAKUMO", "¥7,020 (fare ¥4,070 + limited express ¥2,950)", "Included", "—"],
              ["Izumo-shi → Okayama, YAKUMO", "¥7,020", "Included", "—"],
              ["Okayama → Hiroshima, Sanyo Shinkansen", "¥6,260", "Included", "—"],
              ["Hiroshima → Hakata, Sanyo Shinkansen", "¥9,430", "Included", "—"],
              ["Shin-Osaka ⇄ Hakata return only", "¥31,640", "¥23,000", "Pass ¥8,640 cheaper"],
              ["Shin-Osaka → Hakata one way only", "¥15,820", "¥23,000", "Singles ¥7,180 cheaper"],
              ["Shin-Osaka ⇄ Hiroshima return only", "¥21,500", "¥23,000", "Singles ¥1,500 cheaper; the ¥17,000 Kansai-Hiroshima pass is cheaper still"],
              ["Shin-Osaka ⇄ Izumo-shi return via Okayama only", "¥26,560", "¥23,000", "Pass ¥3,560 cheaper; the ¥18,000 Kansai-San'in pass is cheaper still"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" },
                  { href: SMARTEX, label: "JR West, Smart EX prices (NOZOMI/MIZUHO reserved, regular season)" },
                  { href: KIPPU, label: "JR West fare guide, YAKUMO table" },
                  { href: HARUKA, label: "JR West, HARUKA One-way Ticket" },
                ])}{" "}
                Shinkansen singles are JR&apos;s own Smart EX online prices; busy and peak dates and ticket-office
                fares cost more, so the saving is the smallest it will be.
              </>
            ),
          },
        },
        {
          label: "Coverage",
          title: "What does the Sanyo-San'in Area Pass cover?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>JR West from Kansai to Hakata and the San&apos;in coast — not JR Central or JR Kyushu.</strong> On
              a reserved-only train, book the seat (free) before boarding.
            </p>
          ),
          table: {
            head: ["Section", "Included?", "Detail"],
            rows: [
              ["Short answer", "Yes", "Sanyo Shinkansen Shin-Osaka ⇔ Hakata, San'in limited expresses, HARUKA, JR West local trains, Miyajima ferry"],
              ["Sanyo Shinkansen, Shin-Osaka ⇔ Hakata", "Yes", "Reserved and non-reserved ordinary seats, Nozomi and Mizuho included; Green cars need extra tickets"],
              ["HARUKA, Kansai Airport ⇔ Osaka / Kyoto", "Yes", "Reserved seats"],
              ["YAKUMO, Okayama ⇔ Matsue ⇔ Izumo-shi", "Yes", "Reserved seats"],
              ["KONOTORI and other JR West limited expresses in the area", "Yes", "Reserved seats"],
              ["JR West local, rapid and special rapid trains", "Yes", "In the valid area; the paid “A Seat” is charged separately"],
              ["JR West Miyajima Ferry", "Yes", "Miyajimaguchi ⇔ Miyajima; the ¥100 Miyajima visitor tax is paid on boarding"],
              ["West Japan JR Bus", "Local routes only", "Not expressway buses"],
              ["Tokaido Shinkansen, Shin-Osaka ⇔ Kyoto / Tokyo", "No", "From Kyoto, take the JR Kyoto Line to Shin-Osaka on the pass"],
              ["Kyushu Shinkansen, Hakata ⇔ Kagoshima-Chuo", "No", "Separate ticket or a JR Kyushu pass"],
            ],
            note: <>{lastChecked([{ href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" }])}</>,
          },
        },
        {
          label: "Nozomi",
          title: "Can you ride Nozomi with the Sanyo-San'in pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes, at no extra cost between Shin-Osaka and Hakata.</strong> JR West lists the Sanyo Shinkansen
              on that stretch without excluding any train and names only the Tokaido and Kyushu Shinkansen as lines the
              pass cannot use. The nationwide JAPAN RAIL PASS is the one that needs a NOZOMI MIZUHO Ticket.
            </p>
          ),
          table: {
            head: ["Train, Shin-Osaka ⇔ Hakata", "Sanyo-San'in Area Pass", "JAPAN RAIL PASS"],
            rows: [
              ["Short answer", "All trains included", "Nozomi and Mizuho need a ¥4,960 ticket each way"],
              ["Nozomi", "Included", "NOZOMI MIZUHO Ticket ¥4,960"],
              ["Mizuho", "Included", "NOZOMI MIZUHO Ticket ¥4,960"],
              ["Hikari, Sakura, Kodama", "Included", "Included"],
              ["Nozomi on the Tokaido Shinkansen (Shin-Osaka ⇔ Kyoto / Tokyo)", "Not covered (JR Central line)", "NOZOMI MIZUHO Ticket"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" },
                  { href: JRP_NOZOMI, label: "JAPAN RAIL PASS, NOZOMI MIZUHO Ticket" },
                ])}
              </>
            ),
          },
        },
        {
          label: "Which pass",
          title: "Sanyo-San'in pass vs JR Pass vs Kansai-Hiroshima pass",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>The deciding question is how far the week goes.</strong> Hiroshima and back is the
              Kansai-Hiroshima pass; Hakata or the San&apos;in coast is this one; Tokyo in the same week is the JR Pass.
            </p>
          ),
          table: {
            head: ["Pass", "Adult, days", "Shinkansen reach", "Pick it for"],
            rows: [
              ["Short answer: Sanyo-San'in Area Pass", "¥23,000, 7", "Shin-Osaka ⇔ Hakata, Nozomi included", "Kansai to Hakata, Matsue or Izumo in one week"],
              ["Kansai-Hiroshima Area Pass", "¥17,000, 5", "Shin-Osaka ⇔ Hiroshima", "Kansai plus Hiroshima and Miyajima, then back"],
              ["Kansai-San'in Area Pass", "¥18,000, 7", "Shin-Osaka ⇔ Okayama", "Kansai plus Tottori or Matsue, no Hiroshima"],
              ["JR-WEST All Area Pass", "¥26,000, 7", "Shin-Osaka ⇔ Hakata, plus Tsuruga ⇔ Joetsu-Myoko", "Hakata and Kanazawa in the same week"],
              ["JAPAN RAIL PASS, 7-day Ordinary", "¥50,000 online / ¥53,000 via an agency, 7", "All JR shinkansen; Nozomi and Mizuho need an extra ticket", "Tokyo and the west in the same week"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in" },
                  { href: `${JRWEST_PASS_BASE}kansai_hiroshima/`, label: "Kansai-Hiroshima" },
                  { href: `${JRWEST_PASS_BASE}kansai_sanin/`, label: "Kansai-San'in" },
                  { href: `${JRWEST_PASS_BASE}all/`, label: "All Area" },
                  { href: JRP_PRICE, label: "JAPAN RAIL PASS prices" },
                ])}
              </>
            ),
          },
        },
        {
          label: "Buying",
          title: "How do I buy the Sanyo-San'in Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From Klook you receive an exchange order; the pass is issued when you exchange it in Japan with your
              passport.
            </p>
          ),
          table: {
            head: ["Where", "What you get", "Then"],
            rows: jrWestBuyRows,
            note: <>{lastChecked([{ href: OFFICIAL, label: "JR West, “Purchasing a Rail Pass”" }])}</>,
          },
          ctas: [{ href: jrSanyoSaninAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the Sanyo-San'in Area Pass?",
          body: null,
          table: {
            head: ["Rule", "What JR West says"],
            rows: jrWestRuleRows,
            note: <>{lastChecked([{ href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" }])}</>,
          },
        },
      ]}
      sameDay={{
        heading: "Hiroshima, Miyajima and Izumo on the same pass",
        intro: "The pass gets you to Hiroshima, onto the Miyajima ferry and up the YAKUMO to Matsue; these guided days fill the day once you are there.",
        tours: [hiroshimaMiyajimaJoinDayTour, matsueIzumoTaishaPrivateDayTour, hiroshimaMiyajimaFerryDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          For the stops on the way, see our{" "}
          <Link href="/guides/attractions/hiroshima-miyajima-day-trip" style={linkStyle}>Hiroshima and Miyajima day trip</Link>,
          the{" "}
          <Link href="/guides/attractions/hiroshima-2-day-itinerary" style={linkStyle}>Hiroshima 2 day itinerary</Link>{" "}
          and the{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" style={linkStyle}>Fukuoka 2 day itinerary</Link>{" "}
          for the Hakata end. The single-ticket fares the pass replaces are in{" "}
          <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={linkStyle}>Osaka to Hiroshima by shinkansen</Link>, and if
          Kyushu comes next, the{" "}
          <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link>{" "}
          starts where this one stops. Turning back at Hiroshima? The{" "}
          <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>JR West Kansai-Hiroshima Area Pass</Link>{" "}
          is ¥6,000 less, and it already pays for itself on a Kansai Airport → Kyoto → Hiroshima → Osaka loop. Matsue without Hiroshima? The{" "}
          <Link href="/guides/transport/kansai-sanin-area-pass" style={linkStyle}>Kansai-San&apos;in Area Pass</Link>. Adding
          Kanazawa? The{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR West All Area Pass</Link>{" "}
          covers both. Crossing to Shikoku? The{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" style={linkStyle}>ALL SHIKOKU Rail Pass</Link>{" "}
          starts at Kojima. For five days in the west only, the{" "}
          <Link href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={linkStyle}>Okayama-Hiroshima-Yamaguchi Area Pass</Link>{" "}
          is the smaller pass.
          {" "}In Matsue, <Link href="/guides/attractions/matsue-castle-tickets" style={linkStyle}>Matsue Castle</Link> costs ¥1,200 for adults, open 8:30–17:00 from October to March.
        </p>
      }
      faq={[
        {
          q: "How much is the Sanyo-San'in Area Pass?",
          a: `¥23,000 for adults and ¥11,500 for children aged 6 to 11, for 7 consecutive days — the only length. JR West lists one price, whether reserved on JR-WEST ONLINE TRAIN RESERVATION or bought as an exchange order. Checked on JR West's pass page ${CHECKED}.`,
        },
        {
          q: "Can you ride Nozomi with the Sanyo-San'in pass?",
          a: "Yes. JR West lists the Sanyo Shinkansen between Shin-Osaka and Hakata without excluding any train, so the Nozomi and Mizuho are included at no extra cost. The Tokaido Shinkansen (Shin-Osaka to Kyoto and Tokyo) and the Kyushu Shinkansen south of Hakata are not covered at all.",
        },
        {
          q: "Is the Sanyo-San'in Area Pass worth it?",
          a: "Yes if the week reaches Hakata or the San'in coast. Kansai Airport → Osaka → Matsue and Izumo → Hiroshima → Hakata costs ¥37,890 on single tickets (Smart EX shinkansen prices, regular season), against ¥23,000 for the pass — ¥14,890 saved. A Shin-Osaka–Hakata return alone (¥31,640) saves ¥8,640. A Shin-Osaka–Hiroshima return alone (¥21,500) does not pay off.",
        },
        {
          q: "Sanyo-San'in pass vs JR Pass vs Kansai-Hiroshima pass: which should I buy?",
          a: "Kansai and Hiroshima only: the Kansai-Hiroshima Area Pass (¥17,000, 5 days). Hakata or Matsue and Izumo in the week: the Sanyo-San'in Area Pass (¥23,000, 7 days). Tokyo in the same 7 days: the JAPAN RAIL PASS (¥50,000 online), which still needs a NOZOMI MIZUHO Ticket for the fastest trains.",
        },
        {
          q: "Does the pass include the Miyajima ferry and the HARUKA?",
          a: "Yes. The JR West Miyajima Ferry between Miyajimaguchi and Miyajima is included (the ¥100 Miyajima visitor tax is paid on boarding), and so are reserved seats on the HARUKA from Kansai Airport.",
        },
      ]}
      related={[
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR West Kansai-Hiroshima Area Pass 2026: ¥17,000 Worth It?" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR-WEST All Area Pass 2026: ¥26,000/7 Days, Map & Worth It" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "Kansai-San'in Area Pass 2026: Price, Coverage & How to Buy" },
        { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "Hiroshima and Miyajima Day Trip" },
      ]}
      banner={{
        title: "Kansai to Hakata in one pass",
        desc: "Book the exchange order before you fly, then exchange it at a JR West station with your passport.",
        label: "View the Sanyo-San'in Area Pass →",
      }}
    />
  );
}
