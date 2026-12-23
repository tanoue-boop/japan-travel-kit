import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import Stay22Map from "../../../components/Stay22Map";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrHokurikuAreaPass,
  jrKansaiHokurikuAreaPass,
  jrTakayamaHokurikuAreaPass,
} from "../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaHotels,
  kanazawaKenrokuenHigashiChayaDayTour,
  shirakawagoKanazawaDayTour,
  shirakawagoGokayamaKanazawaBusTour,
  toyamaHotels,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35 built this page for the JR West Hokuriku Area Pass alone.
// Rank R05, 11 Dec 2026 (task jtk-20261211-R05): turned into the comparison hub for the
// Hokuriku rail passes.
// Rank R01, 23 Dec 2026 (task jtk-20261223-R01): aimed at "jr hokuriku pass" / "jr hokuriku area
// pass" / "hokuriku area pass". Four passes in one table (Takayama-Hokuriku added), a by-route
// table, the Hokuriku Area Pass price / shinkansen / where-to-buy answers. The Kansai-Hokuriku
// and Arch details stay on their own pages (one comparison row and one linking sentence each
// here), so "kansai hokuriku area pass" lands on /guides/transport/kansai-hokuriku-area-pass.
// Title changed once before (50ff7dbc, 11 Dec); this is the 2nd and last change.
// Re-read by node fetch on 23 Dec 2026:
//   westjr.co.jp .../jrwest-rail-pass/hokuriku/         ¥7,000 / ¥3,500, 4 days; non-reserved seats on the
//       Hokuriku Shinkansen Tsuruga⇔Kurobe-Unazukionsen and limited expresses; not on all-reserved
//       trains; buy online via JR-WEST ONLINE TRAIN RESERVATION (card in advance, or pay at the station
//       in cash or by card), as an exchange order abroad (exchange within 3 months), or from a travel
//       agency in Japan (up to 1 month ahead). Footer: "current as of August 1, 2024".
//   westjr.co.jp .../jrwest-rail-pass/kansai_hokuriku/  ¥19,000 / ¥9,500, 7 days.
//   westjr.co.jp .../other/hokuriku-arch-pass/          ¥35,000 / ¥17,500, 7 days; reserved seats
//       on the Hokuriku Shinkansen Tsuruga⇔Tokyo; online purchase by credit card only.
//   jreast.co.jp/en/multi/pass/hokurikuarch.html        ¥35,000 / ¥17,500; Narita → Kanazawa →
//       Nagano → Narita "approximately 38,000 yen".
//   touristpass.jp/en/takayama_hokuriku/                ¥19,800 / ¥9,900, 5 days; 6 free reserved
//       seats; Hida all-reserved 25 Dec 2026 – 5 Jan 2027; Toyama–Tsuruga shinkansen non-reserved.
//   japanrailpass.net/en/purchase/price/                7-day Ordinary ¥50,000 online, ¥53,000 agency.
// Single-ticket sums are the ones read for the single-pass pages: Tokyo–Kanazawa e-ticket ¥14,400
// (e5489, 7 Dec), HOKURIKU One-way Kyoto–Kanazawa ¥6,500 / Osaka–Kanazawa ¥8,000 (9 and 17 Dec),
// Kyoto–Osaka ¥580, Kanazawa–Toyama reserved ¥3,390 (jr-odekake, 9 Dec), Kansai loop ¥21,090
// (9 Dec), Hida ticketless reserved charge Nagoya–Takayama ¥2,730 (JR Central, 29 Nov; the basic
// fare is not printed by JR Central), Nohi bus ¥2,900 each way Takayama–Shirakawa-go–Kanazawa
// (8 Dec). No Klook price is printed.
const ROUTE = "/guides/transport/hokuriku-area-pass";
const CHECKED_ISO = "2026-12-23";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KH_OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const ARCH_EAST = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const TAKA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";

/** One string for <title>, H1, og:title, the JSON-LD headline and the breadcrumb. */
const TITLE = "JR Hokuriku Pass 2026: Which of 4 Passes to Buy (Area, Arch)";
const DESCRIPTION =
  "JR Hokuriku pass guide: 4 passes compared. JR Hokuriku Area Pass ¥7,000/4 days, Arch Pass ¥35,000/7 days, Kansai and Takayama passes ¥19,000–¥19,800.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

function Src({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" style={srcStyle}>
      {children}
    </a>
  );
}

export default function HokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb={TITLE}
      title={TITLE}
      description={DESCRIPTION}
      h1={TITLE}
      subtitle="Four JR passes reach Kanazawa and Toyama. Which one fits depends on where the trip starts: Tokyo, Osaka, Nagoya, or already inside Hokuriku."
      badges={[`Checked ${CHECKED}`, "4 passes compared", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            There are four JR Hokuriku passes. Going Tokyo ⇄ Osaka by way of Kanazawa, buy the{" "}
            <strong>Hokuriku Arch Pass (¥35,000, 7 days)</strong>; for a round trip from Osaka or Kyoto, JR
            West&apos;s Kansai and Hokuriku pass (¥19,000, 7 days); and for trips only around Kanazawa, Toyama and
            Fukui, the <strong>JR Hokuriku Area Pass (¥7,000, 4 days, non-reserved seats)</strong>. Starting from
            Nagoya through Takayama and Shirakawa-go, JR Central&apos;s Takayama-Hokuriku pass is ¥19,800 for 5 days
            and includes the Shirakawa-go buses.
          </p>
          <p className={styles.bodyText}>
            All four are for foreign passport holders entering Japan as Temporary Visitors, and none covers the
            Tokaido Shinkansen between Tokyo and Osaka. Prices from JR West, JR East and JR Central, checked{" "}
            {CHECKED}.
          </p>
        </>
      }
      main={{ href: jrHokurikuAreaPass.url, label: "Check the Hokuriku Area Pass on Klook →" }}
      underMainCta={
        <div style={{ margin: "1.25rem 0" }}>
          <p className={styles.bodyText}>
            <strong>Where to stay on a JR Hokuriku pass:</strong> Kanazawa is the base for all four passes, and
            Toyama is one shinkansen stop further east (Kanazawa ⇄ Toyama, ¥3,390 with a reserved seat on single
            tickets).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={kanazawaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotels in Kanazawa on Klook →
            </KlookLink>
            <KlookLink href={toyamaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotels in Toyama on Klook →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </div>
      }
      stats={[
        { label: "Tokyo ⇄ Kanazawa ⇄ Osaka", value: "Hokuriku Arch Pass, ¥35,000 · 7 days" },
        { label: "Round trip from Osaka / Kyoto", value: "Kansai-Hokuriku, ¥19,000 · 7 days" },
        { label: "Nagoya → Takayama → Kanazawa", value: "Takayama-Hokuriku, ¥19,800 · 5 days" },
        { label: "Inside Hokuriku only", value: "Hokuriku Area Pass, ¥7,000 · 4 days" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> pick by where you start. A one-way Tokyo → Kanazawa → Osaka run alone is
          ¥21,480 on single tickets, so the Arch Pass pays only with long extra rides. A Kansai loop that adds
          Toyama is ¥21,090 on single tickets against ¥19,000. The Hokuriku Area Pass pays after three
          Kanazawa ⇄ Toyama rides.
        </>
      }
      sections={[
        {
          label: "Compare",
          title: "Which JR Hokuriku pass should you buy?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Choose by the two ends of the trip. Only the Arch Pass (and the nationwide JR Pass) reaches Tokyo, and
              only the Hokuriku Area Pass is limited to non-reserved seats.
            </p>
          ),
          table: {
            head: ["Pass", "Adult / child (6–11)", "Days", "Tokyo or Osaka to Kanazawa included?", "Hokuriku Shinkansen", "Seats", "For"],
            rows: [
              [
                "The answer: Tokyo one end → Arch; Osaka round trip → Kansai-Hokuriku; Nagoya via Takayama → Takayama-Hokuriku; already in Kanazawa → Hokuriku Area Pass",
                "—",
                "—",
                "—",
                "—",
                "—",
                "—",
              ],
              [
                "Hokuriku Arch Pass (JR West / JR East)",
                "¥35,000 / ¥17,500",
                "7",
                "Both: Tokyo and Osaka",
                "Tsuruga ⇔ Tokyo",
                "Reserved",
                "Tokyo → Kanazawa → Kyoto / Osaka, one way",
              ],
              [
                "Kansai-Hokuriku Area Pass (JR West)",
                "¥19,000 / ¥9,500",
                "7",
                "Osaka only",
                "Tsuruga ⇔ Joetsu-Myoko",
                "Reserved",
                "Round trip from Kansai Airport, Osaka or Kyoto",
              ],
              [
                "Takayama-Hokuriku Area Tourist Pass (JR Central)",
                "¥19,800 / ¥9,900",
                "5",
                "Osaka and Nagoya (via Takayama)",
                "Toyama ⇔ Tsuruga, non-reserved",
                "6 free reserved seats",
                "Nagoya → Takayama → Shirakawa-go (bus) → Kanazawa",
              ],
              [
                "Hokuriku Area Pass (JR West)",
                "¥7,000 / ¥3,500",
                "4",
                "No",
                "Tsuruga ⇔ Kurobe-Unazukionsen, non-reserved",
                "Non-reserved only",
                "Day trips from a Kanazawa or Toyama base",
              ],
              [
                "JAPAN RAIL PASS (for reference)",
                "¥50,000 / ¥25,000 online",
                "7",
                "Both",
                "Whole line",
                "Reserved",
                "Weeks that also use the Tokaido Shinkansen",
              ],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass</Src>;{" "}
                <Src href={ARCH_EAST}>JR East, Hokuriku Arch Pass</Src>;{" "}
                <Src href={KH_OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>;{" "}
                <Src href={TAKA_OFFICIAL}>JR Central, Takayama-Hokuriku Area Tourist Pass</Src>;{" "}
                <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={JRP_PRICE}>JAPAN RAIL PASS prices</Src>. Klook sells each pass at its own price; open
                the listing for your date.
              </>
            ),
          },
          ctas: [
            { href: jrHokurikuAreaPass.url, label: "Hokuriku Area Pass on Klook →" },
            { href: hokurikuArchPass.url, label: "Hokuriku Arch Pass on Klook →" },
            { href: jrKansaiHokurikuAreaPass.url, label: "Kansai-Hokuriku Area Pass on Klook →" },
            { href: jrTakayamaHokurikuAreaPass.url, label: "Takayama-Hokuriku pass on Klook →" },
          ],
        },
        {
          label: "By route",
          title: "Which JR Hokuriku pass is cheapest for your route?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              On a straight Tokyo → Kanazawa → Osaka run, single tickets beat the Arch Pass. A Kansai loop with
              Toyama and a Kanazawa base with several Toyama rides are where the passes save money. The full
              single-ticket sums for one-way Hokuriku trips are on{" "}
              <Link href="/guides/transport/tokyo-to-kanazawa" style={linkStyle}>Tokyo to Kanazawa</Link>.
            </p>
          ),
          table: {
            head: ["Trip (adult)", "Single tickets", "Pass", "Result"],
            rows: [
              [
                "The answer: Kanazawa ⇄ Toyama and back, twice (4 rides, reserved seats)",
                "¥13,560 (4 × ¥3,390)",
                "Hokuriku Area Pass ¥7,000",
                "Pass ¥6,560 cheaper; two rides (¥6,780) is not enough",
              ],
              [
                "Tokyo → Kanazawa → Kyoto → Osaka",
                "¥21,480 (¥14,400 + ¥6,500 + ¥580)",
                "Hokuriku Arch Pass ¥35,000",
                "Single tickets ¥13,520 cheaper; JR East's example Narita → Kanazawa → Nagano → Narita is about ¥38,000",
              ],
              [
                "Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka",
                "¥21,090",
                "Kansai-Hokuriku Area Pass ¥19,000",
                "Pass ¥2,090 cheaper",
              ],
              [
                "Nagoya → Takayama → Shirakawa-go → Kanazawa → Osaka",
                "¥16,530 (Hida charge ¥2,730 + buses ¥2,900 + ¥2,900 + Osaka ⇄ Kanazawa ¥8,000) + the Nagoya–Takayama basic fare",
                "Takayama-Hokuriku pass ¥19,800",
                "Pass is cheaper if that basic fare is over ¥3,270",
              ],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (pass prices). Single tickets: Tokyo–Kanazawa e-ticket read 2026-12-07,
                JR West HOKURIKU One-way Ticket and Kanazawa–Toyama fare read 2026-12-09 / 2026-12-17, Hida
                ticketless reserved charge read 2026-11-29 (JR Central does not print the basic fare), Nohi Bus
                fares from 1 Dec 2026 read 2026-12-08. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={ARCH_EAST}>JR East, Hokuriku Arch Pass</Src>;{" "}
                <Src href={TAKA_OFFICIAL}>JR Central, Takayama-Hokuriku pass</Src>.
              </>
            ),
          },
        },
        {
          label: "Price",
          title: "How much is the JR Hokuriku Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥7,000 for adults and ¥3,500 for children aged 6 to 11, for 4 consecutive days. Seat reservations are
              not included, and the price is the same online, through an agency abroad or at a station.
            </p>
          ),
          table: {
            head: ["Hokuriku Area Pass", "Price", "Detail"],
            rows: [
              ["The answer: adult (12 and over), 4 days", "¥7,000", "Unlimited non-reserved rides in Fukui, Ishikawa and Toyama"],
              ["Child (6–11)", "¥3,500", "Age when the exchange order is issued or the pass is bought"],
              ["Children 1–5", "Free", "Up to two per pass holder; the third needs a child pass"],
              ["Reserved seats", "Not included", "Buy a separate express ticket at a JR West station"],
              ["Refund before first use", "Price minus 10% (min. ¥220)", "Only at exchange locations once exchanged"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src> (the page footer
                still reads &quot;current as of August 1, 2024&quot;).
              </>
            ),
          },
          ctas: [{ href: jrHokurikuAreaPass.url, label: "Book the Hokuriku Area Pass on Klook →" }],
        },
        {
          label: "Shinkansen",
          title: "Does the Hokuriku Area Pass cover the shinkansen?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, but only non-reserved seats on the Hokuriku Shinkansen between Tsuruga and Kurobe-Unazukionsen
              (Fukui, Kanazawa, Shin-Takaoka and Toyama). The shinkansen east of Kurobe-Unazukionsen to Nagano and
              Tokyo is not covered, and neither is the{" "}
              <Link href="/guides/transport/shirakawa-go-bus" style={linkStyle}>Shirakawa-go bus</Link>.
            </p>
          ),
          table: {
            head: ["Service", "Covered?", "Detail"],
            rows: [
              ["The answer: Hokuriku Shinkansen", "Yes, non-reserved", "Tsuruga ⇔ Kurobe-Unazukionsen"],
              ["Hokuriku Shinkansen to Nagano / Tokyo", "No", "Kurobe-Unazukionsen ⇔ Tokyo"],
              ["Limited expresses", "Yes, non-reserved", "Not on trains with reserved seats only"],
              ["JR West local and rapid trains", "Yes", "Inside the pass area"],
              ["Third-sector links", "Through trips only", "IR Ishikawa (Kanazawa–Tsubata), Ainokaze Toyama (Toyama–Takaoka), Hapi-Line Fukui (Echizen-Hanando–Fukui)"],
              ["West Japan JR Bus", "Local routes only", "Not expressway buses"],
              ["Shirakawa-go buses (Nohi, Hokutetsu)", "No", "Covered by the Takayama-Hokuriku pass instead"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={TAKA_OFFICIAL}>JR Central, Takayama-Hokuriku pass</Src>.
              </>
            ),
          },
        },
        {
          label: "Arch vs JR Pass",
          title: "Is the Hokuriku Arch Pass worth it vs a JR Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Against the JR Pass, yes: ¥35,000 against ¥50,000 for the same 7 days, if the week does not need the
              Tokaido Shinkansen. Against single tickets it only pays with long extra rides, and the{" "}
              <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link> page works
              through those routes and the Tokaido comparison.
            </p>
          ),
          table: {
            head: ["Tokyo ⇄ Kanazawa on", "Price", "Covers"],
            rows: [
              ["The answer: Hokuriku Arch Pass", "¥35,000 (7 days)", "Tokyo ⇄ Kanazawa ⇄ Osaka, no Tokaido or Sanyo Shinkansen"],
              ["JAPAN RAIL PASS", "¥50,000 online / ¥53,000 agency (7 days)", "All JR, including the Tokaido Shinkansen"],
              ["Single e-ticket Tokyo → Kanazawa", "¥14,400 one way (regular season)", "One ride"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (pass prices); e-ticket fare read 2026-12-07.{" "}
                <Src href={JRP_PRICE}>JAPAN RAIL PASS prices</Src>; <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass</Src>.
              </>
            ),
          },
          ctas: [{ href: hokurikuArchPass.url, label: "Book the Hokuriku Arch Pass on Klook →" }],
        },
        {
          label: "Buy",
          title: "Where can you buy a JR Hokuriku pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Online on JR-WEST ONLINE TRAIN RESERVATION from one month before the first day, as an exchange order
              from a travel agency outside Japan, or from a travel agency in Japan. Every route ends at a JR station
              in Japan, where you collect the pass with your passport.
            </p>
          ),
          table: {
            head: ["Where", "How it works", "Note"],
            rows: [
              [
                "The answer: JR-WEST ONLINE TRAIN RESERVATION",
                "Book from one month ahead (10:00 JST); collect at a ticket machine or office",
                "Hokuriku Area Pass: card in advance or pay at the station. Arch Pass: card only. A machine needs a passport with an IC chip",
              ],
              ["Travel agency outside Japan (exchange order)", "Buy an MCO or e-ticket, exchange it in Japan with your passport", "Exchange within 3 months of issue"],
              ["Travel agency in Japan", "Buy over the counter", "Up to 1 month before the first day"],
              ["Takayama-Hokuriku pass", "Same JR-WEST site, an agency abroad, or a station ticket office", "Sold by JR Central"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass</Src>;{" "}
                <Src href={TAKA_OFFICIAL}>JR Central, Takayama-Hokuriku pass</Src>.
              </>
            ),
          },
          ctas: [{ href: jrHokurikuAreaPass.url, label: "Hokuriku Area Pass exchange order on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use a JR Hokuriku pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Foreign passport holders entering Japan as Temporary Visitors. The JR West rules below apply to all
              its rail passes. The Hokuriku Area Pass is non-reserved, so its seat-reservation rule does not apply.
            </p>
          ),
          table: {
            head: ["Rule", "What JR West says"],
            rows: jrWestRuleRows,
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>.
              </>
            ),
          },
        },
      ]}
      sameDay={{
        heading: "Kanazawa days to book with the pass",
        intro: "Guided days from Kanazawa, including the Shirakawa-go bus side trip that the Hokuriku Area Pass does not cover.",
        tours: [kanazawaKenrokuenHigashiChayaDayTour, shirakawagoKanazawaDayTour, shirakawagoGokayamaKanazawaBusTour],
      }}
      links={
        <p className={styles.bodyText}>
          The{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2 day itinerary</Link>{" "}
          plans the days at the far end. The{" "}
          <Link href="/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>Shirakawa-go winter light-up</Link>{" "}
          guide covers the bus side trip the Hokuriku Area Pass does not include, and a{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Shirakawa-go &amp; Takayama day tour</Link>{" "}
          from Kanazawa covers both in 8 to 10 hours. Coming from Osaka or Kyoto, the{" "}
          <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai Hokuriku Area Pass</Link>{" "}
          page has its trains, seat rules and break-even. Going via Takayama, the{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area Pass</Link>{" "}
          includes the Shirakawa-go buses. Adding Hiroshima or Hakata, the{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR-WEST All Area Pass</Link>{" "}
          (¥26,000, 7 days) also reaches Kanazawa.
        </p>
      }
      faq={[
        {
          q: "Which JR Hokuriku pass should I buy?",
          a: `The Hokuriku Arch Pass (¥35,000, 7 days) if Tokyo is one end of the trip and Osaka the other. The Kansai-Hokuriku Area Pass (¥19,000, 7 days) for a round trip from Kansai. The Takayama-Hokuriku Area Tourist Pass (¥19,800, 5 days) from Nagoya via Takayama and Shirakawa-go. The Hokuriku Area Pass (¥7,000, 4 days) for non-reserved trips inside Fukui, Ishikawa and Toyama. Checked ${CHECKED}.`,
        },
        {
          q: "How much is the JR Hokuriku Area Pass?",
          a: "¥7,000 for adults and ¥3,500 for children aged 6 to 11, for 4 consecutive days of non-reserved rides in Fukui, Ishikawa and Toyama. It pays after three Kanazawa ⇄ Toyama rides (¥3,390 each with a reserved seat on single tickets).",
        },
        {
          q: "Does the Hokuriku Area Pass cover the shinkansen?",
          a: "Yes, non-reserved seats on the Hokuriku Shinkansen between Tsuruga and Kurobe-Unazukionsen, which includes Fukui, Kanazawa and Toyama. It does not cover the shinkansen to Nagano or Tokyo.",
        },
        {
          q: "Can I reserve seats with the Hokuriku Area Pass?",
          a: "No. The ¥7,000 Hokuriku Area Pass covers non-reserved seats only. A reserved seat needs a separate express ticket from a JR West station, and trains with reserved seats only cannot be used on the pass alone.",
        },
        {
          q: "Where can I buy a JR Hokuriku pass?",
          a: "On JR-WEST ONLINE TRAIN RESERVATION from one month before the first day, as an exchange order from a travel agency outside Japan (exchange it within 3 months), or from a travel agency in Japan. You collect the pass at a JR station with your passport.",
        },
      ]}
      related={[
        { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?" },
        { href: "/guides/transport/kansai-hokuriku-area-pass", title: "Kansai Hokuriku Area Pass 2026: ¥19,000, Trains & Worth It" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass 2026: Price & Shirakawa-go Buses" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "Tokyo to Kanazawa" },
      ]}
      banner={{
        title: "Four passes to Hokuriku",
        desc: "Book the exchange order before you fly, then exchange it in Japan with your passport.",
        label: "View the Hokuriku Area Pass →",
      }}
    />
  );
}
