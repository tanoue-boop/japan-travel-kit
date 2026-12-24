import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import Stay22Map from "../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrTakayamaHokurikuAreaPass } from "../../../lib/klook-links-a35";
import {
  takayamaShirakawagoOneDayBusTour,
  shirakawagoTakayamaKanazawaDayTour,
  shirakawagoLightUpTakayamaDayTour,
  kanazawaHotels,
  takayamaHotelsUrl,
} from "../../../lib/klook-links";

// Task jtk-20261127-A35 built this page from JR Central's tourist-pass site.
// Rank R01, 24 Dec 2026 (task jtk-20261224-R01). Re-read by node fetch that day:
//   touristpass.jp/en/takayama_hokuriku/  ¥19,800 / ¥9,900 (6–11), 5 consecutive days; JR lines
//       Nagoya–Toyama (Tokaido/Takayama lines), Tsuruga–Kyoto–Osaka City (Hokuriku/Kosei/Tokaido
//       lines), Osaka City–Kansai Airport (Hanwa/Kansai-airport lines); Hokuriku Shinkansen
//       Toyama–Tsuruga non-reserved; six free reserved seats; Nohi / Hokutetsu / Meitetsu / Toyama
//       Chitetsu / Kaetsuno / Iruka Kotsu buses "with some exceptions; reservations required …
//       call the Bus Reservation Center"; Kyoto–Shin-Osaka Tokaido Shinkansen not covered; Hida
//       all-reserved 25 Dec 2026 – 5 Jan 2027. Route map routemap_en.jpg read the same day: Kosei
//       Line Kyoto–Omi-Imazu–Tsuruga, Tokaido Line Nagoya–Gifu, Osaka City inset incl. Universal-City
//       and JR Namba, Shirakawa-go reached only by the bus lines.
//   nouhibus.co.jp/route_bus/shirakawago_en/  from 1 Dec 2026: Takayama → Shirakawa-go ¥2,900,
//       → Toyama ¥3,900, → Kanazawa ¥4,400, → Takaoka ¥3,400; Shirakawa-go → Toyama ¥2,400,
//       → Kanazawa ¥2,900, → Takaoka ¥2,200; "R…Reservation required (Except R are non-reserved)";
//       Takayama 7:50 → Kanazawa 10:05 through bus; reservation phone numbers.
//   hokutetsu.co.jp/highway-bus/shirakawa  seat-reserved line, sales from one month before, 076-234-0123.
//   railway.jr-central.co.jp/ticketless/  Hida reserved charge Nagoya–Takayama ¥2,730 (regular
//       season, charge only). JR Central prints no Nagoya–Takayama basic fare, so that row is
//       written as a break-even fare.
//   westjr.co.jp oneway/hokuriku/  Osaka City ⇔ Kanazawa ¥8,000, ⇔ Toyama ¥8,500 (foreign passport);
//   oneway/haruka/  Osaka ⇔ Kansai Airport ¥1,900; kansai_hokuriku ¥19,000 (7 days); hokuriku ¥7,000
//   (4 days); japanrailpass.net 7-day ¥50,000 online / ¥53,000 through an agency.
// No Klook price is printed.
const ROUTE = "/guides/transport/takayama-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-24";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const NOHI = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/shirakawa";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const JRC_TICKETLESS = "https://railway.jr-central.co.jp/ticketless/";
const JRW_PASS = "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";

/** One string for <title>, H1, og:title, the JSON-LD headline and the breadcrumb. */
const TITLE = "Takayama-Hokuriku Area Pass 2026: Price, Coverage & Worth It";
const DESCRIPTION =
  "Takayama-Hokuriku Area Pass: ¥19,800 for 5 days with the Shirakawa-go buses. JR and bus coverage, Kanazawa to Takayama, bus booking and when it's worth it.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={srcStyle}>{label}</a>
);

export default function TakayamaHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb={TITLE}
      title={TITLE}
      description={DESCRIPTION}
      h1={TITLE}
      subtitle="JR Central's Takayama-Hokuriku Area Tourist Pass: five days from Osaka or Nagoya through Takayama, Shirakawa-go and Gokayama to Kanazawa and Toyama — trains and buses on one pass."
      badges={[`Checked ${CHECKED}`, "¥19,800 · 5 days", "Shirakawa-go buses included", "Pays from ¥19,800 of tickets"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Takayama-Hokuriku Area Tourist Pass costs <strong>¥19,800 (child ¥9,900) for 5 consecutive
            days</strong> and, unlike the JR West Hokuriku passes, <strong>includes the buses between Takayama,
            Shirakawa-go and Kanazawa or Toyama</strong> (most need a seat reservation). It is worth it once your
            separate tickets top ¥19,800: an <strong>Osaka → Kanazawa → Shirakawa-go → Takayama → Toyama → Osaka
            loop costs ¥26,200</strong> on JR West&apos;s visitor one-way tickets and the bus fares, so the pass
            saves ¥6,400, while the Shirakawa-go buses alone (¥5,800) do not come close.
          </p>
          <p className={styles.bodyText}>
            The JR side runs from Nagoya to Toyama via Takayama on the Hida, from Tsuruga to Kyoto, Osaka and
            Kansai Airport, and on the Hokuriku Shinkansen between Toyama and Tsuruga, with six free reserved
            seats. The Tokaido Shinkansen between Kyoto and Shin-Osaka is not covered. From JR Central&apos;s pass
            page, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: jrTakayamaHokurikuAreaPass.url, label: "Check the Takayama-Hokuriku pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥19,800 / ¥9,900" },
        { label: "Validity", value: "5 consecutive days" },
        { label: "Worth it from", value: "Osaka loop via Shirakawa-go: ¥26,200 in tickets" },
        { label: "Buses", value: "Takayama ⇔ Shirakawa-go ⇔ Kanazawa / Toyama / Shin-Takaoka" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy it when Shirakawa-go sits between two long JR legs — Osaka or Nagoya at
          one end, Kanazawa or Toyama at the other. For Kanazawa and Toyama without the mountain side, JR
          West&apos;s Kansai-Hokuriku Area Pass (¥19,000, 7 days) gives two more days for less; see{" "}
          <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass vs Takayama-Hokuriku</Link>.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Takayama-Hokuriku Area Tourist Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥19,800 for adults and ¥9,900 for children aged 6 to 11, one length only: 5 consecutive
              days.</strong> Children under 6 are not in JR Central&apos;s price list; the child fare starts at 6.
            </p>
          ),
          table: {
            head: ["Pass", "Adult", "Child (6–11)", "Days"],
            rows: [
              ["The answer: Takayama-Hokuriku Area Tourist Pass", "¥19,800", "¥9,900", "5 consecutive"],
              ["Free reserved seats (JR limited express, Hokuriku Shinkansen)", "Up to 6", "Up to 6", "Within the 5 days"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "touristpass.jp/en/takayama_hokuriku/")} (JR Central).
                Klook sells the pass at its own price; open the listing for your date.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the Takayama-Hokuriku pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes on a loop from Osaka (or Nagoya to Osaka) that rides the Shirakawa-go buses; no for a
              bus-only trip or a plain Osaka ⇄ Kanazawa return.</strong> The rows below use the cheapest tickets a
              visitor can buy without the pass: JR West&apos;s HOKURIKU and HARUKA One-way Tickets (foreign
              passport holders) and Nohi Bus&apos;s fares from 1 December 2026.
            </p>
          ),
          table: {
            head: ["Trip in 5 days", "Separate tickets", "Pass", "Verdict"],
            rows: [
              ["The answer: Osaka → Kanazawa → Shirakawa-go → Takayama → Toyama → Osaka", "¥26,200 (¥8,000 + ¥2,900 + ¥2,900 + ¥3,900 + ¥8,500)", "¥19,800", "Pass ¥6,400 cheaper"],
              ["Same loop from and back to Kansai Airport (+ HARUKA ¥1,900 × 2)", "¥30,000", "¥19,800", "Pass ¥10,200 cheaper"],
              ["Nagoya → Takayama → Shirakawa-go → Kanazawa → Osaka", "¥16,530 (Hida charge ¥2,730 + buses ¥5,800 + ¥8,000) + the Nagoya–Takayama basic fare", "¥19,800", "Pass cheaper once that fare is over ¥3,270"],
              ["Osaka ⇄ Kanazawa return only", "¥16,000 (HOKURIKU One-way × 2)", "¥19,800", "Tickets ¥3,800 cheaper"],
              ["Takayama → Shirakawa-go → Kanazawa, buses only", "¥5,800", "¥19,800", "Tickets ¥14,000 cheaper"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(HOKURIKU_OW, "JR West HOKURIKU One-way Ticket")} (Osaka City ⇔
                Kanazawa ¥8,000, ⇔ Toyama ¥8,500), {ext(HARUKA_OW, "HARUKA One-way Ticket")} (Osaka ¥1,900),{" "}
                {ext(NOHI, "Nohi Bus fares")} (Takayama → Shirakawa-go ¥2,900, → Toyama ¥3,900; Shirakawa-go →
                Kanazawa ¥2,900), {ext(JRC_TICKETLESS, "JR Central ticketless Hida charge")} (Nagoya–Takayama
                ¥2,730, regular season; JR Central does not print the basic fare) and{" "}
                {ext(OFFICIAL, "touristpass.jp")}. The Takayama → Toyama row uses the bus fare; the Hida over the
                same section is also covered.
              </>
            ),
          },
          ctas: [{ href: jrTakayamaHokurikuAreaPass.url, label: "Book the Takayama-Hokuriku pass on Klook →" }],
        },
        {
          label: "Coverage",
          title: "What does the Takayama-Hokuriku pass cover (map and routes)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Two JR lines joined by buses through Shirakawa-go:</strong> Nagoya → Gifu → Takayama →
              Toyama on the east, Toyama → Kanazawa → Tsuruga → Kyoto → Osaka → Kansai Airport on the west, and
              the Nohi and partner buses across the middle. JR Central&apos;s map routes Kyoto–Tsuruga over the
              Kosei Line, and its Osaka inset includes the Loop Line, Universal-City and JR Namba. Sights off the
              mapped lines can cost extra.
            </p>
          ),
          table: {
            head: ["Service", "Section", "Seats"],
            rows: [
              ["The answer: JR + Shirakawa-go buses", "Nagoya ⇔ Takayama ⇔ Toyama ⇔ Kanazawa ⇔ Kyoto ⇔ Osaka ⇔ Kansai Airport, plus Takayama ⇔ Shirakawa-go ⇔ Kanazawa / Toyama", "Reserved seats free up to 6 times"],
              ["JR Takayama Line (Limited Express Hida)", "Nagoya ⇔ Gifu ⇔ Takayama ⇔ Toyama", "All seats reserved-only 25 Dec 2026 – 5 Jan 2027; get the free seat ticket first"],
              ["Hokuriku Shinkansen", "Toyama ⇔ Kanazawa ⇔ Tsuruga", "Non-reserved; reserved seats count toward the 6"],
              ["JR Hokuriku / Kosei / Tokaido lines (THUNDERBIRD section)", "Tsuruga ⇔ Kyoto ⇔ stations within Osaka City", "Non-reserved; reserved seats count toward the 6"],
              ["JR Hanwa / Kansai-airport lines", "Osaka City ⇔ Kansai Airport", "Non-reserved; reserved seats count toward the 6"],
              ["Nohi / Hokutetsu / Meitetsu / Toyama Chitetsu buses", "Takayama ⇔ Shirakawa-go ⇔ Kanazawa / Toyama", "Reservations required, with some exceptions"],
              ["Nohi / Kaetsuno / Iruka Kotsu buses; Kaetsuno World Heritage Bus", "Takayama ⇔ Shirakawa-go ⇔ Shin-Takaoka; Shirakawa-go ⇔ Shin-Takaoka", "Reservations required, with some exceptions"],
              ["Not covered: Tokaido Shinkansen", "Kyoto ⇔ Shin-Osaka (named as excluded); Nagoya ⇔ Kyoto is not on the map", "Fare and charge payable"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "touristpass.jp/en/takayama_hokuriku/")}, text and the
                &ldquo;Available routes&rdquo; map (JR Central). Pass holders get 10% off the Kurobe Gorge Railway
                fare from Unazuki; Toyama to Unazuki is not in the pass.
              </>
            ),
          },
        },
        {
          label: "Kanazawa ⇄ Takayama",
          title: "Can you go from Kanazawa to Takayama with the pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes, two ways, both covered: the bus via Shirakawa-go (the through bus takes about 2 hours
              15 minutes and is ¥4,400 without the pass), or JR via Toyama</strong> — the Hokuriku Shinkansen to
              Toyama, then the Hida to Takayama. The bus is the only covered way to stop at Shirakawa-go on the way.
            </p>
          ),
          table: {
            head: ["Route", "Covered?", "Without the pass", "Booking"],
            rows: [
              ["The answer: bus Kanazawa ⇔ Shirakawa-go ⇔ Takayama", "Yes", "¥4,400 through; ¥2,900 + ¥2,900 with a stop", "Seat reservation by phone"],
              ["JR Kanazawa → Toyama (Hokuriku Shinkansen) → Takayama (Hida)", "Yes", "—", "Free reserved seats (count toward the 6)"],
              ["Takayama → Shirakawa-go → Toyama by bus", "Yes", "¥3,900 (¥2,900 + ¥2,400 with a stop)", "Seat reservation by phone"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(NOHI, "Nohi Bus fares and timetable")} (through bus Takayama 7:50
                → Kanazawa 10:05) and {ext(OFFICIAL, "touristpass.jp")}. Every bus time and both directions are on
                our{" "}
                <Link href="/guides/transport/shirakawa-go-bus" style={linkStyle}>Shirakawa-go bus timetable</Link>.
              </>
            ),
          },
        },
        {
          label: "Bus booking",
          title: "Do you need to reserve the Shirakawa-go bus with the pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes for almost every bus.</strong> JR Central says the pass buses need reservations
              &ldquo;with some exceptions&rdquo; and that pass holders book through the bus reservation centres by
              phone; Nohi Bus marks most Takayama–Shirakawa-go–Kanazawa/Toyama runs &ldquo;R&rdquo; (reservation
              required), and Hokutetsu&apos;s Kanazawa line is seat-reserved, with sales opening one month before
              the travel date. Book the bus first, then fit the trains around it.
            </p>
          ),
          table: {
            head: ["Line", "Who to call", "Notes"],
            rows: [
              ["The answer: reserve before the day", "The operator of your bus", "The pass is the ticket, the reservation is the seat"],
              ["Takayama ⇔ Shirakawa-go (Nohi Bus)", "Nohi Bus Reservation Center 0577-32-1688, 9:00–17:00", "A few runs are non-reserved"],
              ["Shirakawa-go ⇔ Kanazawa (Hokutetsu)", "Hokutetsu 076-234-0123", "Seat-reserved; sales from one month ahead"],
              ["Shirakawa-go ⇔ Toyama (Toyama Chitetsu)", "076-433-4890, 8:30–19:00", "—"],
              ["Shirakawa-go ⇔ Shin-Takaoka (Kaetsuno)", "0766-22-4890", "—"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(NOHI, "nouhibus.co.jp")} (reservation centres and &ldquo;R&rdquo;
                marks), {ext(HOKUTETSU, "hokutetsu.co.jp")} and {ext(OFFICIAL, "touristpass.jp")}. Shirakawa-go&apos;s
                light-up evenings use separate tour buses that the pass does not cover; see the{" "}
                <Link href="/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>Shirakawa-go winter light-up</Link>{" "}
                guide.
              </>
            ),
          },
        },
        {
          label: "Where to stay",
          title: "Where to stay on the pass: Takayama, Shirakawa-go and Kanazawa?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>One night by Takayama Station and one by Kanazawa Station fits the five days:</strong> the
              Shirakawa-go buses leave from the Takayama bus terminal and from Kanazawa Station West Exit, and the
              Hida and the Hokuriku Shinkansen from the stations themselves. The maps show hotels around each station with live prices.
            </p>
          ),
          afterTable: (
            <>
              <Stay22Map place="takayama" />
              <Stay22Map place="kanazawa" />
            </>
          ),
          ctas: [
            { href: takayamaHotelsUrl, label: "Takayama hotels on Klook →" },
            { href: kanazawaHotels.url, label: "Kanazawa hotels on Klook →" },
          ],
        },
        {
          label: "Which pass",
          title: "Takayama-Hokuriku pass vs Kansai-Hokuriku, Hokuriku Area and JR Pass",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The bus lines are the difference. Without Shirakawa-go or Takayama, a JR West pass is the cheaper fit;
              the{" "}
              <Link href="/guides/transport/hokuriku-area-pass" style={linkStyle}>JR Hokuriku pass</Link> guide
              compares all four Hokuriku passes.
            </p>
          ),
          table: {
            head: ["Pass", "Adult", "Days", "Shirakawa-go buses"],
            rows: [
              ["Takayama-Hokuriku Area Tourist Pass (JR Central)", "¥19,800", "5", "Included"],
              ["Kansai-Hokuriku Area Pass (JR West)", "¥19,000", "7", "Not included"],
              ["Hokuriku Area Pass (JR West)", "¥7,000", "4", "Not included"],
              ["JAPAN RAIL PASS, ordinary", "¥50,000 online / ¥53,000 via an agency", "7", "Not included"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "touristpass.jp")}, {ext(JRW_PASS, "JR West pass pages")}{" "}
                and {ext(JRP_PRICE, "japanrailpass.net")}.
              </>
            ),
          },
        },
        {
          label: "Buying",
          title: "How do I buy the Takayama-Hokuriku Area Tourist Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR Central lists three ways. Buying on Klook is the &ldquo;travel agent outside Japan&rdquo; route: you
              receive an exchange order and collect the pass at an exchange location in Japan.
            </p>
          ),
          table: {
            head: ["Where", "How it works"],
            rows: [
              ["Online", "JR-WEST ONLINE TRAIN RESERVATION, from one month before boarding (10:00 JST); collect at a pickup location"],
              ["Travel agent outside Japan (e.g. Klook)", "Exchange order, exchanged in Japan at an exchange location"],
              ["At a station", "Ticket offices listed by JR Central"],
            ],
            note: <>Last checked: {CHECKED} — {ext(OFFICIAL, "touristpass.jp")} (JR Central).</>,
          },
          ctas: [{ href: jrTakayamaHokurikuAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Shirakawa-go tours instead of the bus",
        intro: "A guided day from Takayama, the Kanazawa departure that ends in Takayama, and the light-up evening the pass does not cover.",
        tours: [takayamaShirakawagoOneDayBusTour, shirakawagoTakayamaKanazawaDayTour, shirakawagoLightUpTakayamaDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          Our{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Takayama and Shirakawa-go tour guide</Link>{" "}
          compares the pass with a guided day. For the far end, see the{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2 day itinerary</Link>; arriving
          from Tokyo,{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" style={linkStyle}>Tokyo to Kanazawa</Link>; starting in Nagoya, the{" "}
          <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2 day itinerary</Link>{" "}
          and{" "}
          <Link href="/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>Tokyo to Nagoya by shinkansen</Link>.
          {" "}On a three-day trip the pass rarely pays on its own — the <Link href="/guides/attractions/takayama-3-day-itinerary" style={linkStyle}>Takayama itinerary 3 days</Link> page works the sums for both routes, and the{" "}
          <Link href="/guides/attractions/hokuriku-winter-itinerary" style={linkStyle}>Hokuriku winter itinerary</Link> runs Tokyo to Osaka via Kanazawa.
          {" "}For the mountains, the Shinhotaka Ropeway from Shin-Hotaka Onsen is ¥3,800 return for adults and ¥1,900 for children, and it is open in December on the winter timetable (<Link href="/guides/attractions/shinhotaka-ropeway-tickets" style={linkStyle}>Shinhotaka Ropeway price and winter hours</Link>).
        </p>
      }
      faq={[
        {
          q: "How much is the Takayama-Hokuriku Area Tourist Pass?",
          a: `¥19,800 for adults and ¥9,900 for children aged 6 to 11, for 5 consecutive days, with up to six free reserved seats on JR limited expresses and the Hokuriku Shinkansen. JR Central's touristpass.jp, checked ${CHECKED}.`,
        },
        {
          q: "Is the Takayama-Hokuriku pass worth it?",
          a: "On a loop with the Shirakawa-go buses, yes: Osaka → Kanazawa → Shirakawa-go → Takayama → Toyama → Osaka costs ¥26,200 on JR West's visitor one-way tickets and Nohi Bus fares, ¥6,400 more than the pass, and ¥30,000 from and back to Kansai Airport. For an Osaka ⇄ Kanazawa return (¥16,000) or the buses alone (¥5,800), separate tickets are cheaper.",
        },
        {
          q: "Can you go from Kanazawa to Takayama with the Takayama-Hokuriku pass?",
          a: "Yes. The bus via Shirakawa-go is covered (the through bus takes about 2 hours 15 minutes; ¥4,400 without the pass), and so is JR via Toyama: the Hokuriku Shinkansen to Toyama, then the Limited Express Hida to Takayama.",
        },
        {
          q: "Do you need to reserve the Shirakawa-go bus with the pass?",
          a: "Yes for almost every run. JR Central says the pass buses need reservations with some exceptions, made through the bus reservation centres by phone (Nohi Bus 0577-32-1688; Hokutetsu 076-234-0123 for Kanazawa). Hokutetsu's Kanazawa line is seat-reserved, with sales from one month ahead.",
        },
        {
          q: "Does the Takayama-Hokuriku pass cover the Tokaido Shinkansen?",
          a: "No. The Tokaido Shinkansen between Kyoto and Shin-Osaka is named as not covered, and Nagoya to Kyoto is not on the pass map, so the pass works as Nagoya in and Osaka out (or the reverse), or as a loop from Osaka through Kanazawa.",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "Takayama and Shirakawa-go Tour" },
        { href: "/guides/transport/kansai-hokuriku-area-pass", title: "Kansai Hokuriku Area Pass 2026: ¥19,000, Trains & Worth It" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR Hokuriku Pass 2026: Which of 4 Passes to Buy (Area, Arch)" },
        { href: "/guides/transport/shirakawa-go-bus", title: "Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare" },
      ]}
      banner={{
        title: "Takayama, Shirakawa-go and Kanazawa on one pass",
        desc: "Book the exchange order before you fly, then collect the pass at an exchange location in Japan.",
        label: "View the Takayama-Hokuriku pass →",
      }}
    />
  );
}
