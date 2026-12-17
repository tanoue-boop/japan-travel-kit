import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../components/ThunderbirdLine";
import HotelStayBlock from "../../../components/HotelStayBlock";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrKansaiHokurikuAreaPass, jrTakayamaHokurikuAreaPass } from "../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoKanazawaDayTour,
  amanohashidateIneFullDayTour,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35 built this page from JR West's pass page.
// Rank R06, 9 Dec 2026 (task jtk-20261209-R06). Re-read by node fetch that day:
//   westjr.co.jp .../jrwest-rail-pass/kansai_hokuriku/  ¥19,000 / ¥9,500, 7 days; valid trains
//       (Hokuriku Shinkansen Tsuruga⇔Joetsu-Myoko, Sanyo Shinkansen Shin-Osaka⇔Okayama, limited
//       expresses); Have Fun sets ¥19,800 / ¥21,200 / ¥19,800; Temporary Visitor rule; exchange
//       within 3 months; JR-WEST ONLINE TRAIN RESERVATION from one month ahead, 10:00 JST.
//   westjr.co.jp .../oneway/haruka/      Kansai Airport ⇔ Kyoto ¥2,700, ⇔ Osaka/Shin-Osaka ¥1,900.
//   westjr.co.jp .../oneway/hokuriku/    Kyoto City ⇔ Kanazawa ¥6,500, ⇔ Toyama ¥7,500;
//       Osaka City ⇔ Kanazawa ¥8,000, ⇔ Toyama ¥8,500; no getting off at intermediate stations.
//   jr-odekake.net "きっぷのルール" Dec 2026, p.6 (Hokuriku Shinkansen matrix): Kanazawa–Toyama
//       fare ¥990 + reserved limited express charge ¥2,400 (regular season) = ¥3,390. The matrix
//       text is jumbled; the row was identified from Tokyo-km 450.5 (Kanazawa) / 391.9 (Toyama),
//       58.6 km falls in JR West's 51–60 km main-line band (¥990), and ¥2,400 matches JR West's
//       23 Sep 2023 press release (Kanazawa–Fukui ¥2,400, the lowest reserved band).
//   westjr.co.jp .../other/hokuriku-arch-pass/  ¥35,000 / ¥17,500 (current as of 28 Jan 2026).
//   westjr.co.jp .../jrwest-rail-pass/hokuriku/  ¥7,000 / ¥3,500, 4 days.
//   westjr.co.jp/global/en/ticket/westqr/kansaiarea/  1-day ¥2,700 … 4-day ¥6,700.
//   touristpass.jp/en/takayama_hokuriku/  ¥19,800 / ¥9,900, 5 days.
//   japanrailpass.net/en/purchase/price/  7-day ¥50,000 online, ¥53,000 through an agency.
// The Shirakawa-go bus fare (¥2,900, Nohi Bus from 1 Dec 2026) is the one read for
// /guides/transport/shirakawa-go-bus on 8 Dec 2026. No Klook price is printed.
// Rank R01, 17 Dec 2026 (task jtk-20261217-R01). Re-read by node fetch that day: the pass page
//   (¥19,000 / ¥9,500, 7 days; valid trains and "Trains below cannot be used!"; seat reservations at
//   a ticket machine or ticket office, from the 7th booking only at a JR ticket office, machines not
//   usable for passes exchanged or bought at a travel agency; refund = price minus 10%, minimum ¥220,
//   before first use; exchange order within 3 months; online from one month ahead, 10:00 JST, credit
//   card only). The footer still says "current as of August 1, 2024", so the prices are dated by the
//   day read. HOKURIKU One-way Ticket (Osaka City ⇔ Kanazawa ¥8,000), HARUKA One-way Ticket (Osaka
//   ¥1,900, Kyoto ¥2,700), Hokuriku Arch Pass ¥35,000 and JAPAN RAIL PASS ¥50,000 / ¥53,000 re-read
//   the same day. Kyoto Tango Railway, Wakayama Electric Railway and Noto Railway are not in the page
//   text but are drawn in the legend of the area map (en/assets/img/.../kansai_hokuriku_map.jpg, read
//   17 Dec 2026), which also marks the Sanyo Shinkansen "including NOZOMI and MIZUHO".
const ROUTE = "/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-17";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KIPPU_RULES_P6 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index6.html";
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const HOKURIKU_OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KANSAI_AREA_OFFICIAL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const TAKAYAMA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const NOHI_SHIRAKAWAGO = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";

/** One string for <title>, H1, og:title, the JSON-LD headline and the breadcrumb. */
const TITLE = "Kansai Hokuriku Area Pass 2026: ¥19,000, Trains & Worth It";
const DESCRIPTION =
  "Kansai Hokuriku Area Pass: ¥19,000 for 7 days (child ¥9,500). Trains covered, seat reservations, refunds, Osaka–Kanazawa break-even, vs Arch Pass.";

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

export default function KansaiHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb={TITLE}
      title={TITLE}
      description={DESCRIPTION}
      h1={TITLE}
      subtitle="JR West's 7-day pass from Kansai Airport, Osaka and Kyoto to Fukui, Kanazawa and Toyama: what it costs, where the map ends, when it beats single tickets, and how it differs from the Hokuriku Arch Pass."
      badges={[`Checked ${CHECKED}`, "¥19,000 · 7 days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Kansai Hokuriku Area Pass costs <strong>¥19,000 for adults (¥9,500 for children 6–11)</strong> for{" "}
            <strong>7 consecutive days</strong> of JR West from Kansai Airport, Osaka and Kyoto up to Fukui, Kanazawa
            and Toyama, with reserved seats on the THUNDERBIRD and on the <strong>Hokuriku Shinkansen from Tsuruga
            to Joetsu-Myoko</strong>, plus the <strong>Sanyo Shinkansen from Shin-Osaka to Okayama</strong>. An Osaka
            ⇄ Kanazawa return alone is ¥16,000 on JR West&apos;s HOKURIKU One-way Tickets, so the pass pays once you
            add the HARUKA both ways (¥19,800 in tickets) or Toyama (¥21,090 for Kansai Airport → Kyoto → Kanazawa →
            Toyama → Osaka).
          </p>
          <p className={styles.bodyText}>
            It does not reach Tokyo (the Hokuriku Shinkansen east of Joetsu-Myoko and the Tokaido Shinkansen,
            including Kyoto ⇄ Shin-Osaka, are excluded) and it does not cover the Shirakawa-go bus. Seat reservations
            are free: six at a ticket machine, then at a JR ticket office. Foreign passport holders entering as
            Temporary Visitors only. JR West&apos;s pass page, checked {CHECKED} (the page footer still dates its
            information to 1 August 2024).
          </p>
        </>
      }
      main={{ href: jrKansaiHokurikuAreaPass.url, label: "Check the Kansai-Hokuriku Area Pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥19,000 / ¥9,500" },
        { label: "Validity", value: "7 consecutive days" },
        { label: "Osaka ⇄ Kanazawa return", value: "¥16,000 on one-way tickets; ¥19,800 with the HARUKA both ways" },
        { label: "Not covered", value: "Tokyo side of the Hokuriku Shinkansen, Tokaido Shinkansen, Shirakawa-go bus" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the pass for a trip that flies into Kansai and goes up to Kanazawa and Toyama
          and back. A plain Kansai–Kanazawa return is cheaper on JR West&apos;s one-way tickets. Arriving in Tokyo and
          leaving from Osaka? Read{" "}
          <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass vs Kansai-Hokuriku Area Pass</Link>{" "}
          below. Adding Hiroshima or Hakata to the same week? The{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR West All Area Pass</Link>{" "}
          (¥26,000, 7 days) adds the Sanyo Shinkansen to Hakata for ¥7,000 more.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Kansai-Hokuriku Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥19,000 for adults and ¥9,500 for children, 7 consecutive days, the same on JR West&apos;s own site and
              through an agency. JR West also lists three bundles with prefecture sightseeing passes.
            </p>
          ),
          table: {
            head: ["Product", "Adult (12+)", "Child (6–11)", "Days"],
            rows: [
              ["The answer: Kansai-Hokuriku Area Pass", "¥19,000", "¥9,500", "7 consecutive"],
              ["Pass + Have Fun in Fukui Pass", "¥19,800", "Not listed", "7 consecutive"],
              ["Pass + Have Fun in Ishikawa Pass (3 facilities)", "¥21,200", "Not listed", "7 consecutive"],
              ["Pass + Have Fun in Toyama Pass", "¥19,800", "Not listed", "7 consecutive"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>. Klook
                sells the pass at its own price; open the listing for your date.
              </>
            ),
          },
          ctas: [{ href: jrKansaiHokurikuAreaPass.url, label: "Check the Kansai-Hokuriku Area Pass on Klook →" }],
        },
        {
          label: "Trains",
          title: "Which trains does the Kansai-Hokuriku Area Pass cover?",
          body: (
            <>
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Reserved seats on the Hokuriku Shinkansen between Tsuruga and Joetsu-Myoko (Fukui, Kanazawa,
              Shin-Takaoka, Toyama), the Sanyo Shinkansen between Shin-Osaka and Okayama, and the HARUKA, THUNDERBIRD
              and KONOTORI; not the Tokaido Shinkansen or anything into Tokyo. From Osaka or Kyoto you ride the
              THUNDERBIRD to Tsuruga and change to the shinkansen there; both legs are on the pass.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>JR West&apos;s pass page</a> shows
              the area map.
            </p>
            {/* 11 Dec 2026 (jtk-20261211-04): for one Osaka/Kyoto–Kanazawa trip without the pass. GA4 placement act-1211-thunderbird. */}
            <ThunderbirdLine />
            </>
          ),
          table: {
            head: ["Covered", "Not covered"],
            rows: [
              ["The answer: Osaka/Kyoto → Kanazawa → Toyama (THUNDERBIRD + Hokuriku Shinkansen)", "Any shinkansen into Tokyo"],
              ["Hokuriku Shinkansen Tsuruga ⇔ Joetsu-Myoko, reserved seats", "Hokuriku Shinkansen Joetsu-Myoko ⇔ Tokyo"],
              ["Sanyo Shinkansen Shin-Osaka ⇔ Okayama, reserved seats (NOZOMI and MIZUHO included)", "Sanyo Shinkansen Okayama ⇔ Hakata"],
              ["HARUKA, THUNDERBIRD, KONOTORI and other limited expresses, reserved seats", "Tokaido Shinkansen, including Kyoto ⇔ Shin-Osaka (take the JR Kyoto Line instead)"],
              ["JR West special rapid, rapid and local trains", "Special Rapid “A Seat” paid seats (charged separately)"],
              ["SUPER HAKUTO / SUPER INABA within the area", "Their Kamigori ⇔ Tottori section (separate fare)"],
              ["IR Ishikawa Kanazawa ⇔ Tsubata and Ainokaze Toyama Toyama ⇔ Takaoka, end to end only", "Getting off at any station in between on those two lines"],
              ["Hapi-Line Fukui Echizen-Hanandō ⇔ Fukui, local trains", "Hapi-Line Fukui beyond those two stations"],
              ["Kyoto Tango Railway (Fukuchiyama ⇔ Amanohashidate ⇔ Toyooka, Miyazu ⇔ Nishi-Maizuru), on the area map", "Lines drawn outside the area map"],
              ["Wakayama Electric Railway (Wakayama ⇔ Kishi) and Noto Railway (Nanao ⇔ Wakuraonsen), on the area map", "—"],
              ["West Japan JR Bus local routes in the area", "Expressway buses"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass, &ldquo;Valid trains&rdquo;, &ldquo;Trains below cannot be used&rdquo; and the area map</Src>.
              </>
            ),
          },
        },
        {
          label: "Seat reservations",
          title: "How many seat reservations can you make?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              As many as you like, free of charge, but only six at a ticket machine: from the 7th reservation you
              book at a JR ticket office. Book before boarding; trains with only reserved seats have no non-reserved
              cars.
            </p>
          ),
          table: {
            head: ["Where", "How many", "Note"],
            rows: [
              ["The answer: ticket machine, then JR ticket office", "6 at a machine; the 7th onwards at a ticket office", "Free; reserve before boarding"],
              ["Ticket vending machine", "Up to 6", "Not usable for passes exchanged or bought at a travel agency"],
              ["JR ticket office", "No limit", "The only place from the 7th booking"],
              ["Online (JR-WEST ONLINE TRAIN RESERVATION)", "Seat reservations online", "Only for passes reserved on that site"],
              ["All-reserved trains", "A reservation is required", "Non-reserved seating is not available on them"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass, &ldquo;Reserving a Reserved Seat Ticket&rdquo;</Src>.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the Kansai-Hokuriku Area Pass worth it for Osaka to Kanazawa?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Not for a bare Osaka ⇄ Kanazawa return: JR West&apos;s HOKURIKU One-way Tickets make it ¥16,000. It pays
              once the week adds the HARUKA from Kansai Airport both ways, Toyama, or Okayama. Each leg below is
              priced on JR West&apos;s visitor one-way tickets where one exists; they are cheaper than ordinary fares,
              so the comparison is the hardest one for the pass. A Kyoto ⇄ Amanohashidate day fits in the same week:
              JR West&apos;s area map draws the Kyoto Tango Railway to Amanohashidate inside the pass area.
            </p>
          ),
          table: {
            head: ["Trip (adult)", "Single tickets", "Pass", "Result"],
            rows: [
              ["The answer: Osaka → Kanazawa → Osaka (HOKURIKU One-way Ticket ×2)", "¥16,000", "¥19,000", "Singles ¥3,000 cheaper"],
              ["Kansai Airport → Osaka → Kanazawa → Osaka → Kansai Airport (+ HARUKA ¥1,900 ×2)", "¥19,800", "¥19,000", "Pass ¥800 cheaper"],
              ["Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka", "¥21,090", "¥19,000", "Pass ¥2,090 cheaper"],
              ["Kansai Airport → Kyoto, HARUKA One-way Ticket", "¥2,700", "Included", "—"],
              ["Kyoto → Kanazawa, HOKURIKU One-way Ticket (THUNDERBIRD + Hokuriku Shinkansen)", "¥6,500", "Included", "—"],
              ["Kanazawa → Toyama, Hokuriku Shinkansen reserved (fare ¥990 + charge ¥2,400, regular season)", "¥3,390", "Included", "—"],
              ["Toyama → Osaka, HOKURIKU One-way Ticket", "¥8,500", "Included", "—"],
              ["Same loop plus the HARUKA back to Kansai Airport (Osaka → KIX ¥1,900)", "¥22,990", "¥19,000", "Pass ¥3,990 cheaper"],
              ["Kansai Airport → Kyoto → Kanazawa → Kyoto → Kansai Airport", "¥18,400", "¥19,000", "Singles ¥600 cheaper"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={HARUKA_OW}>JR West, HARUKA One-way Ticket</Src>;{" "}
                <Src href={HOKURIKU_OW}>JR West, HOKURIKU One-way Ticket</Src>;{" "}
                <Src href={KIPPU_RULES_P6}>JR West, きっぷのルール (Dec 2026), Hokuriku Shinkansen fares</Src> (read
                2026-12-09). The one-way tickets do not allow getting off at intermediate stations, so a Kanazawa stop
                on a Toyama–Osaka ticket is not possible.
              </>
            ),
          },
          afterTable: (
            <>
              <HotelStayBlock
                city="kanazawa"
                as="h3"
                mapArea={false}
                heading="Where to stay in Kanazawa on the pass week"
                intro="Kanazawa Station is where the THUNDERBIRD connection and the shinkansen arrive; Kenrokuen and Higashi Chaya are a bus ride away."
              />
              <HotelStayBlock
                city="kyoto"
                as="h3"
                mapArea={false}
                heading="Where to stay in Kyoto before or after Hokuriku"
                intro="Kyoto Station has the HARUKA from Kansai Airport and the THUNDERBIRD to Tsuruga on the same platforms."
              />
            </>
          ),
          ctas: [
            { href: shirakawagoKanazawaDayTour.url, label: "Shirakawa-go & Kanazawa day tour on Klook →" },
            { href: kanazawaKenrokuenHigashiChayaDayTour.url, label: "Kanazawa day tour on Klook →" },
          ],
        },
        {
          label: "Which pass",
          title: "Kansai-Hokuriku Area Pass vs Hokuriku Arch Pass vs JR Pass: which one?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Kansai-Hokuriku if the trip starts and ends in Kansai; the Hokuriku Arch Pass (¥35,000) only if Tokyo is
              one end, because it adds the Hokuriku Shinkansen to Tokyo; the JAPAN RAIL PASS (¥50,000) when the week
              also needs the Tokaido Shinkansen. To see the Hokuriku passes side by side,{" "}
              <Link href="/guides/transport/hokuriku-area-pass" style={linkStyle}>compare Hokuriku passes</Link>; for the route
              through Takayama, see{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku vs Kansai-Hokuriku Area Pass</Link>.
            </p>
          ),
          table: {
            head: ["Pass", "Adult / child", "Days", "Tokyo ⇄ Kanazawa", "Osaka ⇄ Kanazawa", "Best for"],
            rows: [
              ["The answer: Kansai-Hokuriku Area Pass", "¥19,000 / ¥9,500", "7", "No", "Yes (THUNDERBIRD + Hokuriku Shinkansen)", "Kansai ⇔ Kanazawa and Toyama and back"],
              ["Hokuriku Arch Pass", "¥35,000 / ¥17,500", "7", "Yes", "Yes", "Tokyo ⇔ Kanazawa ⇔ Osaka in one line"],
              ["JAPAN RAIL PASS", "¥50,000 online / ¥53,000 agency", "7", "Yes", "Yes", "A week that also includes Tokyo ⇔ Osaka on the Tokaido Shinkansen"],
              ["Hokuriku Area Pass", "¥7,000 / ¥3,500", "4", "No", "No", "Days inside Fukui, Ishikawa and Toyama (non-reserved seats)"],
              ["Takayama-Hokuriku Area Tourist Pass", "¥19,800 / ¥9,900", "5", "No", "Yes, via Takayama", "Osaka or Nagoya via Takayama and the Shirakawa-go bus"],
              ["Kansai Area Pass (WEST QR)", "¥2,700 (1 day) – ¥6,700 (4 days)", "1–4", "No", "No", "Days inside Kansai: JR local trains and the HARUKA, no shinkansen"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (Kansai-Hokuriku, Arch Pass, JAPAN RAIL PASS) and 2026-12-09 (the others).{" "}
                <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>;{" "}
                <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass</Src>;{" "}
                <Src href={JRP_PRICE}>JAPAN RAIL PASS prices</Src>;{" "}
                <Src href={HOKURIKU_OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={TAKAYAMA_OFFICIAL}>Takayama-Hokuriku Area Tourist Pass</Src>;{" "}
                <Src href={KANSAI_AREA_OFFICIAL}>JR West, Kansai Area Pass</Src>.
              </>
            ),
          },
          ctas: [
            { href: jrKansaiHokurikuAreaPass.url, label: "Kansai-Hokuriku Area Pass on Klook →" },
            { href: hokurikuArchPass.url, label: "Hokuriku Arch Pass on Klook →" },
            { href: klookEsim.url, label: "Japan eSIM on Klook →" },
          ],
        },
        {
          label: "Refunds",
          title: "Can you refund the Kansai-Hokuriku Area Pass, and when must you exchange it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Only before first use, for the price minus 10% (at least ¥220). An exchange order bought outside Japan
              has to be exchanged for the pass within 3 months of issue.
            </p>
          ),
          table: {
            head: ["Situation", "Rule"],
            rows: [
              ["The answer: refund before first use", "Price minus a 10% handling fee (minimum ¥220 per pass)"],
              ["Exchange order (MCO / E-TICKET) from an agency outside Japan", "Exchange in Japan within 3 months of issue, with your passport"],
              ["Exchange order never exchanged", "Refund at the overseas agency that sold it (its own handling fee)"],
              ["Pass already exchanged", "Refund only at the ticket counter of an exchange location in Japan, not at the agency"],
              ["After first use or after expiry", "No refund"],
              ["Delays or suspended trains", "No refund, and the validity is not extended"],
              ["Start date, length, pass type", "Cannot be changed after the exchange"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "Opens one month before boarding at 10:00 JST; credit card only, no virtual cards; its own refund terms"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass, &ldquo;Refunds&rdquo; and &ldquo;Purchasing a Rail Pass&rdquo;</Src>.
              </>
            ),
          },
        },
        {
          label: "Shirakawa-go",
          title: "Can you visit Shirakawa-go with the Kansai-Hokuriku Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Not on the pass alone. It gets you to Kanazawa or Toyama, but the Shirakawa-go buses are run by Nohi Bus
              and Hokutetsu, not JR, so the bus is a separate ¥2,900 each way from Kanazawa; the times are in our{" "}
              <Link href="/guides/transport/shirakawa-go-bus" style={linkStyle}>Shirakawa-go bus guide</Link>.
            </p>
          ),
          table: {
            head: ["Way to Shirakawa-go", "Cost on top of the pass", "Note"],
            rows: [
              ["The answer: Kansai-Hokuriku pass to Kanazawa + highway bus", "¥2,900 each way", "Kanazawa ⇔ Shirakawa-go, 75–85 min, every bus seat-reserved"],
              ["Kansai-Hokuriku pass to Kanazawa + guided day tour", "Tour price", "Bus, guide and village in one booking"],
              ["Takayama-Hokuriku Area Tourist Pass instead", "¥19,800 pass, bus included", "5 days, Osaka or Nagoya via Takayama, Shirakawa-go and Kanazawa"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (pass pages) and 2026-12-08 (bus fare).{" "}
                <Src href={NOHI_SHIRAKAWAGO}>Nohi Bus, Shirakawa-go Line</Src>;{" "}
                <Src href={TAKAYAMA_OFFICIAL}>Takayama-Hokuriku Area Tourist Pass</Src>.
              </>
            ),
          },
          ctas: [
            { href: shirakawagoKanazawaDayTour.url, label: "Shirakawa-go & Kanazawa day tour on Klook →" },
            { href: shirakawagoGokayamaKanazawaBusTour.url, label: "Shirakawa-go & Gokayama tour from Kanazawa →" },
            { href: jrTakayamaHokurikuAreaPass.url, label: "Takayama-Hokuriku Area Pass (bus included) →" },
          ],
        },
        {
          label: "Buying",
          title: "How do I buy the Kansai-Hokuriku Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From Klook you receive an exchange order; the pass is printed when you exchange it in Japan with your
              passport, within 3 months of issue.
            </p>
          ),
          table: {
            head: ["Where", "What you get", "Then"],
            rows: jrWestBuyRows,
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, pass page &ldquo;Purchasing a Rail Pass&rdquo;</Src>.
              </>
            ),
          },
          ctas: [{ href: jrKansaiHokurikuAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the Kansai-Hokuriku Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Foreign passport holders entering Japan as Temporary Visitors (短期滞在) only; Japanese nationals cannot,
              even with permanent residence abroad.
            </p>
          ),
          table: {
            head: ["Rule", "What JR West says"],
            rows: jrWestRuleRows,
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>.
              </>
            ),
          },
        },
      ]}
      sameDay={{
        heading: "Kanazawa days to book with the pass",
        intro: "Guided days that start in Kanazawa, plus one on the Kyoto side that the pass also reaches.",
        tours: [kanazawaKenrokuenHigashiChayaDayTour, shirakawagoKanazawaDayTour, amanohashidateIneFullDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          Our{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2 day itinerary</Link>{" "}
          plans the days at the far end, and the{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Takayama and Shirakawa-go tour guide</Link>{" "}
          covers the side trip into the mountains. On the Kansai side, the{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>Kansai 5 day itinerary</Link>{" "}
          shows how a week splits between Kyoto, Osaka and a longer trip, and the{" "}
          <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>Kansai Area Pass</Link> covers days that
          stay in Kyoto, Osaka and Nara. Coming from Tokyo instead? Read{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" style={linkStyle}>Tokyo to Kanazawa</Link>; to travel
          Tokyo ⇄ Osaka by way of Hokuriku, the{" "}
          <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link> (¥35,000, 7
          days) adds the Hokuriku Shinkansen to Tokyo and the Narita and Haneda trains.
        </p>
      }
      faq={[
        {
          q: "How much is the Kansai-Hokuriku Area Pass?",
          a: `¥19,000 for adults and ¥9,500 for children aged 6 to 11, for 7 consecutive days. JR West's pass page, checked ${CHECKED}.`,
        },
        {
          q: "Which trains does the Kansai-Hokuriku Area Pass cover?",
          a: "Reserved seats on the Hokuriku Shinkansen between Tsuruga and Joetsu-Myoko (Fukui, Kanazawa, Toyama), the Sanyo Shinkansen between Shin-Osaka and Okayama, and limited expresses such as the HARUKA, THUNDERBIRD and KONOTORI, plus JR West local and rapid trains in the area. Not covered: the Hokuriku Shinkansen from Joetsu-Myoko to Tokyo, the Tokaido Shinkansen (including Kyoto to Shin-Osaka) and the Sanyo Shinkansen west of Okayama.",
        },
        {
          q: "Is the Kansai-Hokuriku Area Pass worth it for Osaka to Kanazawa?",
          a: "Not for a plain return: two HOKURIKU One-way Tickets (Osaka ⇄ Kanazawa) cost ¥16,000 against ¥19,000. Add the HARUKA from Kansai Airport both ways (¥19,800 in tickets) or a Toyama leg (¥21,090 for Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka) and the pass is cheaper.",
        },
        {
          q: "How many seat reservations can you make with the Kansai-Hokuriku Area Pass?",
          a: "There is no limit and they are free, but a ticket machine takes only six; from the 7th reservation you book at a JR ticket office. Ticket machines cannot be used for passes exchanged or bought at a travel agency.",
        },
        {
          q: "Kansai-Hokuriku Area Pass or Hokuriku Arch Pass?",
          a: "The Kansai-Hokuriku Area Pass (¥19,000) for a trip that starts and ends in Kansai. The Hokuriku Arch Pass (¥35,000) only when Tokyo is one end of the trip, since it adds the Hokuriku Shinkansen to Tokyo; neither covers the Tokaido Shinkansen, which needs the JAPAN RAIL PASS (¥50,000 online).",
        },
      ]}
      related={[
        { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR Hokuriku Pass 2026: Arch vs Kansai-Hokuriku vs Area Pass" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass 2026: Price & Shirakawa-go Buses" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR-WEST All Area Pass 2026: ¥26,000/7 Days, Map & Worth It" },
      ]}
      banner={{
        title: "Kansai to Kanazawa and Toyama, seven days",
        desc: "Book the exchange order before you fly, then exchange it at a JR West station with your passport.",
        label: "View the Kansai-Hokuriku Area Pass →",
      }}
    />
  );
}
