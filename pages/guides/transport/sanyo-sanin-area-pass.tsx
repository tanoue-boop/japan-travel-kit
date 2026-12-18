import type { ReactNode } from "react";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrSanyoSaninAreaPass,
  hiroshimaMiyajimaJoinDayTour,
  matsueIzumoTaishaPrivateDayTour,
  hiroshimaMiyajimaFerryDayTour,
  hiroshimaStayAreas,
  klookEsim,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35, reworked for "sanyo sanin area pass (price)" by jtk-20261205-R08 and
// for "sanyo sanin pass" by jtk-20261213-R04. Every figure was read by node fetch on 13 Dec 2026:
//  - JR West's pass page (OFFICIAL): 7-day ¥23,000 / child ¥11,500, one price for
//    JR-WEST ONLINE TRAIN RESERVATION, overseas agencies and travel agencies in Japan; reserved
//    seats on the Sanyo Shinkansen Shin-Osaka ⇔ Hakata; "Trains below cannot be used" names only
//    the Tokaido and Kyushu Shinkansen; seats at ticket machines / offices, online for passes
//    bought on JR-WEST ONLINE, ticket office from the 7th booking; online sales open one month
//    ahead at 10:00 JST. The route map (MAP, a JPG — JR West publishes no map PDF) labels the
//    Sanyo Shinkansen "Including NOZOMI and MIZUHO" and draws the Chizu Express, the Kyoto Tango
//    Railway, Takamatsu and Wakayama as covered.
//  - Sibling pass pages: kansai_hiroshima ¥17,000 (5 days), kansai_wide ¥12,000 (5), kansai_sanin
//    ¥18,000 (7), all ¥26,000 (7).
//  - Smart EX reserved PDF (SMARTEX, NOZOMI/MIZUHO, regular season, adult): Shin-Osaka–Okayama
//    ¥6,260, Shin-Osaka–Hiroshima ¥10,750, Okayama–Hiroshima ¥6,260, Okayama–Hakata ¥13,170,
//    Hiroshima–Hakata ¥9,430, Shin-Osaka–Hakata ¥15,820.
//  - SANYO-SHINKANSEN One-way Ticket (ONEWAY, visitor-only, overseas agencies): Osaka City ⇄
//    Kokura/Hakata ¥10,900, Osaka City ⇄ Hiroshima City ¥7,900.
//  - YAKUMO from Okayama, JR West "きっぷのルール" p.15 (KIPPU): Izumo-shi fare ¥4,070 + reserved
//    limited express ¥2,950; Matsue ¥3,410 + ¥2,730.
//  - HARUKA One-way Ticket Kansai Airport → Osaka / Shin-Osaka ¥1,900 (HARUKA, 12/12 R05).
//  - JAPAN RAIL PASS 7-day Ordinary ¥50,000 online / ¥53,000 via an overseas agency (JRP_PRICE);
//    NOZOMI MIZUHO Ticket Shin-Osaka–Hakata ¥4,960 (JRP_NOZOMI).
// Tottori is left out of the break-even table: its Super Hakuto / Super Inaba fares include the
// Chizu Express and no JR West table prints them. No Klook price is printed.
const ROUTE = "/guides/transport/sanyo-sanin-area-pass";
const CHECKED_ISO = "2026-12-13";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}sanyo_sanin/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/sanyo_sanin_map.jpg";
const RESERVED_ONLY_PDF = "https://www.westjr.co.jp/global/en/ticket/pass/pdf/Reserved_seats_en.pdf";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const ONEWAY = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/sanyo-shinkansen/";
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

/** Same-day cards under the break-even table: 6.5% hotel and tours on the route, 20% eSIM. */
const sanyoSaninSameDayCards: KlookSameDayCard[] = [
  {
    label: "Hotels around Hiroshima Station",
    kind: "Hotel",
    ctaLabel: "Check Hiroshima Station hotels →",
    url: hiroshimaStayAreas[0].url,
    why: "The Sanyo Shinkansen stops here and the Miyajimaguchi trains leave from here — the base for the Hiroshima nights of a pass week.",
  },
  {
    label: matsueIzumoTaishaPrivateDayTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Matsue & Izumo day →",
    url: matsueIzumoTaishaPrivateDayTour.url,
    why: "The YAKUMO from Okayama gets you to Matsue on the pass; this guided day starts at Matsue Station and takes in Izumo Taisha.",
  },
  {
    label: hiroshimaMiyajimaFerryDayTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Miyajima day tour →",
    url: hiroshimaMiyajimaFerryDayTour.url,
    why: "A guided Hiroshima and Miyajima day with the crossing inside the booking, for the day you stop on the way to Hakata.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "Seat reservations on JR-WEST ONLINE, timetables and delay notices all need data from the moment you land.",
  },
];

export default function SanyoSaninAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="JR West Sanyo-San'in Area Pass"
      title="JR West Sanyo-San'in Area Pass 2026: ¥23,000, Worth It?"
      description="JR West Sanyo-San'in Area Pass: ¥23,000 for 7 days, Nozomi and Mizuho included Shin-Osaka–Hakata. Break-even by route, vs JR Pass ¥53,000, seats and map."
      h1={<>JR West Sanyo-San&apos;in Area Pass 2026: <br />¥23,000, Worth It?</>}
      subtitle="Seven days of JR West from Kansai Airport to Hakata, with Hiroshima, Miyajima, Okayama, Matsue and Izumo on the way — the price, the routes where it pays off, and how it compares with the JR Pass."
      badges={[`Checked ${CHECKED}`, "¥23,000 · 7 days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Sanyo-San&apos;in Area Pass is <strong>JR West&apos;s 7-day rail pass at ¥23,000 for adults and ¥11,500
            for children (6–11)</strong>, the same price on JR-WEST ONLINE TRAIN RESERVATION, through an agency abroad or
            through a travel agency in Japan (JR West, checked {CHECKED}). It covers reserved seats on the{" "}
            <strong>Sanyo Shinkansen between Shin-Osaka and Hakata, Nozomi and Mizuho included</strong>, plus the YAKUMO,
            KONOTORI, HARUKA and other JR West limited expresses to the San&apos;in coast. A Shin-Osaka ⇄ Hakata return
            is ¥21,800 even on JR West&apos;s cheapest visitor-only one-way tickets, so the{" "}
            <strong>return plus one more leg</strong> — Okayama to Matsue on the YAKUMO (¥6,140), say — already costs
            more than the pass.
          </p>
          <p className={styles.bodyText}>
            On JR&apos;s own Smart EX prices the Shin-Osaka ⇄ Hakata return alone is ¥31,640, ¥8,640 over the pass, and
            a week from Kansai Airport to Matsue, Izumo, Hiroshima and Hakata is ¥37,890. The Tokaido Shinkansen to
            Kyoto or Tokyo and the Kyushu Shinkansen south of Hakata are not covered.
          </p>
        </>
      }
      main={{ href: jrSanyoSaninAreaPass.url, label: "Check the Sanyo-San'in Area Pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥23,000 / ¥11,500" },
        { label: "Validity", value: "7 consecutive days" },
        { label: "Shinkansen", value: "Sanyo, Shin-Osaka ⇔ Hakata, Nozomi and Mizuho included" },
        { label: "Pays off", value: "Shin-Osaka ⇄ Hakata return + one more leg" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the pass for a week that goes past Hiroshima — to Hakata or the San&apos;in coast.
          If you turn back at Hiroshima, the five-day Kansai-Hiroshima Area Pass (¥17,000) is the smaller one; for
          Matsue without Hiroshima, the Kansai-San&apos;in Area Pass (¥18,000); add Kanazawa and it is the All Area
          Pass (¥26,000); add Tokyo and it is the JR Pass (¥50,000 online).
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Sanyo-San'in Area Pass in 2026?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥23,000 for an adult and ¥11,500 for a child, for 7 days — the only length.</strong> JR West
              prints one price for every channel: there is no cheaper online rate and no higher price in Japan. The
              price is set by the date you buy, not the date you exchange or travel.
            </p>
          ),
          table: {
            head: ["Where you buy", "Adult (12+)", "Child (6–11)", "What you receive"],
            rows: [
              ["Short answer: any channel", "¥23,000", "¥11,500", "7 consecutive days"],
              ["JR-WEST ONLINE TRAIN RESERVATION (from one month ahead, 10:00 JST)", "¥23,000", "¥11,500", "Pick up in Japan with passport, credit card and reservation number"],
              ["Travel agency outside Japan", "¥23,000", "¥11,500", "Exchange order (MCO or E-TICKET), exchanged within 3 months"],
              ["Travel agency in Japan", "¥23,000", "¥11,500", "Up to one month before the first day"],
              ["Pass + Have Fun in Yamaguchi Pass (5 facilities)", "¥23,500", "Not listed", "7 consecutive days"],
              ["Children aged 1–5", "Free", "Up to two per pass holder", "Without their own reserved seat"],
            ],
            note: (
              <>
                {lastChecked([{ href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" }])} Klook sells the exchange
                order at its own price; open the listing for your date.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the Sanyo-San'in Area Pass worth it? Break-even by route",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes once the week reaches Hakata or the San&apos;in coast; no for a Hiroshima return.</strong>{" "}
              Single tickets below are the cheapest official ones for each leg, one adult, reserved seats. The
              San&apos;in side is reached on the YAKUMO from Okayama.
            </p>
          ),
          table: {
            head: ["Trip (adult)", "Single tickets", "Pass", "Difference"],
            rows: [
              ["Short answer: Shin-Osaka ⇄ Hakata return + Okayama → Matsue (YAKUMO)", "¥27,940 on visitor tickets / ¥37,780 on Smart EX", "¥23,000", "Pass ¥4,940–¥14,780 cheaper"],
              ["Shin-Osaka ⇄ Hakata return, Smart EX", "¥31,640", "¥23,000", "Pass ¥8,640 cheaper"],
              ["Osaka City ⇄ Hakata return, visitor-only SANYO-SHINKANSEN One-way Tickets (¥10,900 × 2)", "¥21,800", "¥23,000", "Tickets ¥1,200 cheaper — one of the same ticket per period, nothing else included"],
              ["Week loop: Kansai Airport → Shin-Osaka (HARUKA ¥1,900) → Okayama (¥6,260) → Izumo-shi and back (YAKUMO ¥7,020 × 2) → Hiroshima (¥6,260) → Hakata (¥9,430)", "¥37,890", "¥23,000", "Pass ¥14,890 cheaper"],
              ["Okayama ⇄ Hakata return, Smart EX", "¥26,340", "¥23,000", "Pass ¥3,340 cheaper"],
              ["Shin-Osaka ⇄ Izumo-shi return via Okayama (Smart EX + YAKUMO)", "¥26,560", "¥23,000", "Pass ¥3,560 cheaper; the ¥18,000 Kansai-San'in pass is cheaper still"],
              ["Shin-Osaka ⇄ Matsue return via Okayama (Smart EX + YAKUMO)", "¥24,800", "¥23,000", "Pass ¥1,800 cheaper; the ¥18,000 Kansai-San'in pass is cheaper still"],
              ["Shin-Osaka ⇄ Hiroshima return, Smart EX", "¥21,500", "¥23,000", "Singles ¥1,500 cheaper; the ¥17,000 Kansai-Hiroshima pass is cheaper still"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" },
                  { href: SMARTEX, label: "Smart EX prices, reserved, NOZOMI/MIZUHO, regular season (PDF)" },
                  { href: ONEWAY, label: "JR West, SANYO-SHINKANSEN One-way Ticket" },
                  { href: KIPPU, label: "JR West fare guide, YAKUMO table (Matsue ¥3,410 + ¥2,730, Izumo-shi ¥4,070 + ¥2,950)" },
                  { href: HARUKA, label: "JR West, HARUKA One-way Ticket" },
                ])}{" "}
                Busy and peak dates and ticket-office fares cost more than Smart EX, so these savings are the smallest
                they will be.
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={jrSanyoSaninAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Book the Sanyo-San&apos;in Area Pass on Klook →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
                Tokyo in the same week? Compare it with the nationwide pass in our{" "}
                <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass guide</Link>.
              </p>
              <KlookSameDayCards heading="Hiroshima, Matsue and Izumo on the same pass week" cards={sanyoSaninSameDayCards} />
            </>
          ),
        },
        {
          label: "Nozomi",
          title: "Can you ride the Nozomi with the Sanyo-San'in pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes, at no extra cost between Shin-Osaka and Hakata.</strong> JR West&apos;s route map for the
              pass labels the Sanyo Shinkansen &ldquo;Including NOZOMI and MIZUHO&rdquo;, and the pass page names only
              the Tokaido and Kyushu Shinkansen as lines it cannot use. The nationwide JAPAN RAIL PASS is the one that
              needs a NOZOMI MIZUHO Ticket.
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
              ["Green Car", "Extra Green and express tickets needed", "Green pass needed"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" },
                  { href: MAP, label: "JR West, route map" },
                  { href: JRP_NOZOMI, label: "JAPAN RAIL PASS, NOZOMI MIZUHO Ticket" },
                ])}
              </>
            ),
          },
        },
        {
          label: "Which pass",
          title: "Sanyo-San'in pass or JR Pass: which is cheaper?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>The Sanyo-San&apos;in pass, by ¥30,000, for any week that stays west of Kyoto.</strong> The 7-day
              JR Pass is ¥53,000 through an overseas agency (¥50,000 online) and still charges ¥4,960 each way for the
              Nozomi; it only wins when a Tokyo–Kansai shinkansen trip falls inside the same 7 days. For the same
              Shin-Osaka ⇄ Hakata return on the Nozomi:
            </p>
          ),
          table: {
            head: ["Pass", "Price, days", "Shin-Osaka ⇄ Hakata on the Nozomi", "Total for that return"],
            rows: [
              ["Short answer: Sanyo-San'in Area Pass", "¥23,000, 7", "Included", "¥23,000"],
              ["JAPAN RAIL PASS, 7-day Ordinary", "¥53,000 via an agency / ¥50,000 online, 7", "NOZOMI MIZUHO Ticket ¥4,960 × 2", "¥62,920 (¥59,920 online); ¥53,000 on Hikari and Sakura"],
              ["Kansai-Hiroshima Area Pass", "¥17,000, 5", "Shin-Osaka ⇔ Hiroshima only; Hiroshima ⇄ Hakata ¥9,430 × 2", "¥35,860"],
              ["Kansai WIDE Area Pass", "¥12,000, 5", "Shin-Osaka ⇔ Okayama only; Okayama ⇄ Hakata ¥13,170 × 2", "¥38,340"],
              ["JR-WEST All Area Pass", "¥26,000, 7", "Included, plus Tsuruga ⇔ Joetsu-Myoko", "¥26,000 — for Kanazawa in the same week"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in" },
                  { href: `${JRWEST_PASS_BASE}kansai_hiroshima/`, label: "Kansai-Hiroshima" },
                  { href: `${JRWEST_PASS_BASE}kansai_wide/`, label: "Kansai WIDE" },
                  { href: `${JRWEST_PASS_BASE}all/`, label: "All Area" },
                  { href: JRP_PRICE, label: "JAPAN RAIL PASS prices" },
                  { href: JRP_NOZOMI, label: "NOZOMI MIZUHO Ticket" },
                  { href: SMARTEX, label: "Smart EX prices (PDF)" },
                ])}
              </>
            ),
          },
        },
        {
          label: "Coverage & map",
          title: "What does the Sanyo-San'in Area Pass cover? (map)",
          stay22: "hiroshimaStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>JR West from Kansai to Hakata and the San&apos;in coast — not JR Central or JR Kyushu.</strong>{" "}
              JR West&apos;s{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>official route map (image)</a> runs from
              Hakata and Shimonoseki to Tsuruga, Kinosaki Onsen, Wakayama and Takamatsu, and draws the Chizu Express
              (the Super Hakuto route to Tottori) and the Kyoto Tango Railway as covered.
            </p>
          ),
          table: {
            head: ["Section", "Included?", "Detail"],
            rows: [
              ["Short answer", "Yes", "Sanyo Shinkansen Shin-Osaka ⇔ Hakata, San'in limited expresses, HARUKA, JR West local trains, Miyajima ferry"],
              ["Sanyo Shinkansen, Shin-Osaka ⇔ Hakata", "Yes", "Reserved and non-reserved ordinary seats, Nozomi and Mizuho included"],
              ["HARUKA, Kansai Airport ⇔ Osaka / Kyoto", "Yes", "Reserved seats"],
              ["YAKUMO, Okayama ⇔ Matsue ⇔ Izumo-shi", "Yes", "Reserved seats"],
              ["Chizu Express (Super Hakuto / Super Inaba to Tottori)", "Yes", "Drawn as covered on JR West's map"],
              ["KONOTORI and other JR West limited expresses in the area", "Yes", "Reserved seats"],
              ["JR West local, rapid and special rapid trains", "Yes", "In the valid area; the paid “A Seat” is charged separately"],
              ["JR West Miyajima Ferry", "Yes", "Miyajimaguchi ⇔ Miyajima; the ¥100 Miyajima visitor tax is paid on boarding"],
              ["West Japan JR Bus / JR Bus Chugoku", "Some routes", "Local routes, Hiroshima Meipuru-pu and the Super Hagi bus; not expressway buses"],
              ["Tokaido Shinkansen, Shin-Osaka ⇔ Kyoto / Tokyo", "No", "From Kyoto, take the JR Kyoto Line to Shin-Osaka on the pass"],
              ["Kyushu Shinkansen, Hakata ⇔ Kagoshima-Chuo", "No", "Separate ticket or a JR Kyushu pass"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, Sanyo-San'in Area Pass" },
                  { href: MAP, label: "JR West, route map (JPG)" },
                ])}{" "}
                JR West publishes the map as an image on the pass page; there is no separate map PDF.
              </>
            ),
          },
        },
        {
          label: "Buying & seats",
          title: "Where can you buy it and how do you reserve seats?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Buy it online from JR West or as an exchange order from an agency, then book seats free at a
              ticket machine or ticket office.</strong> Seats on reserved-only trains must be booked before boarding;
              if you bought on JR-WEST ONLINE TRAIN RESERVATION you can also book seats online.
            </p>
          ),
          table: {
            head: ["Step", "What JR West says"],
            rows: [
              ["Short answer", "Book each reserved seat free before boarding; from the 7th booking, only at a ticket office"],
              ...jrWestBuyRows.map((r) => [r[0], `${r[1]} — ${r[2]}`]),
              ["Reserve seats", "At a station ticket vending machine or ticket office in Japan, free of charge"],
              ["Reserve seats online", "Only for passes bought on JR-WEST ONLINE TRAIN RESERVATION"],
              ["From the 7th seat booking", "At the JR ticket office only"],
              ["Reserved-only trains", "No non-reserved seats; book first (JR West's list is a PDF)"],
              ["Large luggage on the Sanyo Shinkansen (160–250 cm)", "Reserve a seat with an oversized baggage area"],
            ],
            note: (
              <>
                {lastChecked([
                  { href: OFFICIAL, label: "JR West, “Purchasing a Rail Pass” and “Reserving a Reserved Seat Ticket”" },
                  { href: RESERVED_ONLY_PDF, label: "JR West, trains with all reserved seats (PDF)" },
                ])}
              </>
            ),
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
          starts where this one stops (see the{" "}
          <Link href="/guides/attractions/kyushu-5-day-itinerary" style={linkStyle}>Kyushu 5 day itinerary</Link>). Turning back at Hiroshima? The{" "}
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
          q: "How much is the Sanyo-San'in Area Pass in 2026?",
          a: `¥23,000 for adults and ¥11,500 for children aged 6 to 11, for 7 consecutive days — the only length. JR West lists one price whether you buy on JR-WEST ONLINE TRAIN RESERVATION, through an agency abroad or through a travel agency in Japan. Checked on JR West's pass page ${CHECKED}.`,
        },
        {
          q: "Can you ride the Nozomi with the Sanyo-San'in pass?",
          a: "Yes. JR West's route map labels the Sanyo Shinkansen between Shin-Osaka and Hakata \"Including NOZOMI and MIZUHO\", so both are included at no extra cost. The Tokaido Shinkansen (Shin-Osaka to Kyoto and Tokyo) and the Kyushu Shinkansen south of Hakata are not covered at all.",
        },
        {
          q: "Sanyo-San'in pass or JR Pass: which is cheaper?",
          a: "The Sanyo-San'in Area Pass, for any week west of Kyoto. It is ¥23,000 against ¥53,000 for the 7-day JR Pass through an overseas agency (¥50,000 online), and the JR Pass still needs a ¥4,960 NOZOMI MIZUHO Ticket each way between Shin-Osaka and Hakata. The JR Pass only makes sense if Tokyo is in the same 7 days.",
        },
        {
          q: "Is the Sanyo-San'in Area Pass worth it?",
          a: "Yes once the week reaches Hakata or the San'in coast. A Shin-Osaka–Hakata return is ¥31,640 on Smart EX (¥8,640 over the pass) and ¥21,800 on JR West's visitor-only one-way tickets; add one more leg such as Okayama to Matsue on the YAKUMO (¥6,140) and the pass is cheaper either way. A Shin-Osaka–Hiroshima return alone (¥21,500) does not pay off.",
        },
        {
          q: "Where can you buy the Sanyo-San'in Area Pass and how do you reserve seats?",
          a: "On JR-WEST ONLINE TRAIN RESERVATION from one month ahead, or as an exchange order from a travel agency, then pick it up in Japan with your passport. Seats are free: book them at a station ticket machine or ticket office (online too if you bought on JR-WEST ONLINE); from the 7th booking, only at a ticket office.",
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
