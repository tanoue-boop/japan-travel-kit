import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrHokurikuAreaPass, jrKansaiHokurikuAreaPass } from "../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoKanazawaDayTour,
  shirakawagoGokayamaKanazawaBusTour,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35 built this page for the JR West Hokuriku Area Pass alone.
// Rank R05, 11 Dec 2026 (task jtk-20261211-R05): turned into the comparison hub for the
// three Hokuriku rail passes, because its top query was "kansai hokuriku area pass" and
// the arch-pass queries — both owned by their own pages. The single-pass detail lives on
// /guides/transport/kansai-hokuriku-area-pass and /guides/transport/hokuriku-arch-pass;
// this page links to them with exact-match anchors and keeps only what a reader needs to
// choose. Read by node fetch on 11 Dec 2026:
//   westjr.co.jp .../jrwest-rail-pass/hokuriku/         ¥7,000 / ¥3,500, 4 days, non-reserved,
//       Hokuriku Shinkansen Tsuruga⇔Kurobe-Unazukionsen.
//   westjr.co.jp .../jrwest-rail-pass/kansai_hokuriku/  ¥19,000 / ¥9,500, 7 days, reserved seats,
//       Hokuriku Shinkansen Tsuruga⇔Joetsu-Myoko, HARUKA / THUNDERBIRD; Tokaido Shinkansen excluded.
//   westjr.co.jp .../other/hokuriku-arch-pass/          ¥35,000 / ¥17,500, 7 days ("current as of
//       January 28, 2026"), Hokuriku Shinkansen Tsuruga⇔Tokyo, HARUKA / THUNDERBIRD, Narita and
//       Haneda on the map; Tokaido and Sanyo Shinkansen excluded.
//   jreast.co.jp/en/multi/pass/hokurikuarch.html        ¥35,000 / ¥17,500; Narita → Kanazawa →
//       Nagano → Narita "approximately 38,000 yen".
//   japanrailpass.net/en/purchase/price/                7-day Ordinary ¥50,000 online, ¥53,000 agency.
// Break-even sums are the ones on the two single-pass pages (kansai-hokuriku-area-pass, read
// 9 Dec 2026; hokuriku-arch-pass, read 7 Dec 2026): Kanazawa–Toyama reserved ¥3,390 (fare ¥990 +
// ¥2,400 regular season), Tokyo–Kanazawa e-ticket ¥14,400, HOKURIKU One-way Kyoto–Kanazawa ¥6,500.
// No Klook price is printed.
const ROUTE = "/guides/transport/hokuriku-area-pass";
const CHECKED_ISO = "2026-12-11";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KH_OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const ARCH_EAST = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";

/** One string for <title>, H1, og:title, the JSON-LD headline and the breadcrumb. */
const TITLE = "JR Hokuriku Pass 2026: Arch vs Kansai-Hokuriku vs Area Pass";
const DESCRIPTION =
  "JR Hokuriku pass compared: Hokuriku Area Pass ¥7,000/4 days, Kansai-Hokuriku ¥19,000/7 days, Arch Pass ¥35,000/7 days. Which to buy for your route.";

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
      subtitle="Three JR passes reach Kanazawa and Toyama. Which one fits depends on where the trip starts: Tokyo, Kansai, or already inside Hokuriku."
      badges={[`Checked ${CHECKED}`, "3 passes compared", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The <strong>Hokuriku Arch Pass costs ¥35,000 for 7 days</strong> and covers Tokyo → Kanazawa → Osaka on
            the Hokuriku Shinkansen and the THUNDERBIRD, with reserved seats. The{" "}
            <strong>Kansai-Hokuriku Area Pass costs ¥19,000 for 7 days</strong> and covers Kansai Airport, Osaka and
            Kyoto to Kanazawa and Toyama, but not Tokyo. The{" "}
            <strong>Hokuriku Area Pass costs ¥7,000 for 4 days</strong> and covers only non-reserved seats inside
            Fukui, Ishikawa and Toyama.
          </p>
          <p className={styles.bodyText}>
            Buy the Arch Pass if Tokyo is one end of the trip and Osaka the other. Buy the Kansai-Hokuriku Area Pass
            for a round trip from Kansai that includes Toyama. Buy the Hokuriku Area Pass only once you are already
            in Kanazawa. All three are for foreign passport holders entering Japan as Temporary Visitors. Prices
            from JR West and JR East, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: hokurikuArchPass.url, label: "Check the Hokuriku Arch Pass on Klook →" }}
      stats={[
        { label: "Tokyo ⇄ Kanazawa ⇄ Osaka", value: "Hokuriku Arch Pass, ¥35,000 · 7 days" },
        { label: "Kansai ⇄ Kanazawa ⇄ Toyama", value: "Kansai-Hokuriku Area Pass, ¥19,000 · 7 days" },
        { label: "Inside Hokuriku only", value: "Hokuriku Area Pass, ¥7,000 · 4 days" },
        { label: "Not on any of the three", value: "Tokaido Shinkansen, Shirakawa-go bus" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> pick by where you start. A one-way Tokyo → Kanazawa → Osaka run alone
          is ¥21,480 on single tickets, so the Arch Pass pays only with a long extra ride. A Kansai loop that adds
          Toyama is ¥21,090 on single tickets, so the Kansai-Hokuriku pass saves money. The Hokuriku Area Pass pays
          after about three shinkansen hops inside Hokuriku.
        </>
      }
      sections={[
        {
          label: "Compare",
          title: "Which Hokuriku rail pass should I buy?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Choose by the two ends of the trip. Only the Arch Pass and the JR Pass reach Tokyo, and only the
              Hokuriku Area Pass is limited to non-reserved seats.
            </p>
          ),
          table: {
            head: ["Pass", "Adult / child", "Days", "Tokyo ⇄ Kanazawa", "Kanazawa ⇄ Osaka (THUNDERBIRD via Tsuruga)", "Hokuriku Shinkansen section", "Who can buy", "Break-even guide"],
            rows: [
              [
                "The answer: Tokyo one end → Arch Pass; Kansai round trip → Kansai-Hokuriku; already in Kanazawa → Hokuriku Area Pass",
                "—",
                "—",
                "Arch Pass or JR Pass",
                "Arch Pass or Kansai-Hokuriku",
                "—",
                "Foreign passport, Temporary Visitor",
                "See each row",
              ],
              [
                "Hokuriku Arch Pass",
                "¥35,000 / ¥17,500",
                "7",
                "Yes, reserved",
                "Yes, reserved",
                "Tsuruga ⇔ Tokyo",
                "Foreign passport, Temporary Visitor",
                "Tokyo → Kanazawa → Kyoto → Osaka is ¥21,480 on single tickets, so it needs a long side trip. JR East's example: Narita → Kanazawa → Nagano → Narita is about ¥38,000",
              ],
              [
                "Kansai-Hokuriku Area Pass",
                "¥19,000 / ¥9,500",
                "7",
                "No",
                "Yes, reserved",
                "Tsuruga ⇔ Joetsu-Myoko",
                "Foreign passport, Temporary Visitor",
                "Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka is ¥21,090 on single tickets, so the pass pays. Kansai ⇄ Kanazawa only is ¥18,400, so single tickets win",
              ],
              [
                "Hokuriku Area Pass",
                "¥7,000 / ¥3,500",
                "4",
                "No",
                "No (the area starts at Tsuruga)",
                "Tsuruga ⇔ Kurobe-Unazukionsen, non-reserved",
                "Foreign passport, Temporary Visitor",
                "Kanazawa ⇄ Toyama is ¥3,390 each way on a reserved seat (regular season), so the pass pays after about three hops",
              ],
              [
                "JAPAN RAIL PASS (for comparison)",
                "¥50,000 online / ¥53,000 agency",
                "7",
                "Yes",
                "Yes",
                "Whole line",
                "Foreign passport, Temporary Visitor",
                "Worth it only if the week also includes the Tokaido Shinkansen or other long rides",
              ],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass</Src>;{" "}
                <Src href={ARCH_EAST}>JR East, Hokuriku Arch Pass</Src>;{" "}
                <Src href={KH_OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>;{" "}
                <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>;{" "}
                <Src href={JRP_PRICE}>JAPAN RAIL PASS prices</Src>. Single-ticket totals are worked out on our{" "}
                pass pages from JR West&apos;s one-way tickets and fare tables. Klook sells each pass at its own
                price; open the listing for your date.
              </>
            ),
          },
          ctas: [
            { href: hokurikuArchPass.url, label: "Hokuriku Arch Pass on Klook →" },
            { href: jrKansaiHokurikuAreaPass.url, label: "Kansai-Hokuriku Area Pass on Klook →" },
            { href: jrHokurikuAreaPass.url, label: "Hokuriku Area Pass on Klook →" },
            { href: shirakawagoKanazawaDayTour.url, label: "Shirakawa-go & Kanazawa day tour on Klook →" },
            { href: kanazawaKenrokuenHigashiChayaDayTour.url, label: "Kanazawa day tour on Klook →" },
            { href: klookEsim.url, label: "Japan eSIM on Klook →" },
          ],
        },
        {
          label: "Arch Pass",
          title: "Does the Hokuriku Arch Pass cover the Thunderbird?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes. JR West lists reserved seats on the HARUKA and THUNDERBIRD limited expresses, together with the
              Hokuriku Shinkansen from Tsuruga to Tokyo. It does not cover the Tokaido or Sanyo Shinkansen. The{" "}
              <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass price</Link>{" "}
              page works through the break-even, and the full{" "}
              <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass coverage</Link>{" "}
              table includes the airport trains.
            </p>
          ),
          table: {
            head: ["Service", "Hokuriku Arch Pass"],
            rows: [
              ["The answer: THUNDERBIRD (Osaka / Kyoto ⇔ Tsuruga)", "Yes, reserved seats"],
              ["Hokuriku Shinkansen", "Tsuruga ⇔ Tokyo, reserved seats"],
              ["HARUKA (Kansai Airport)", "Yes, reserved seats"],
              ["Narita and Haneda airports", "On the pass map"],
              ["Tokaido Shinkansen (Shin-Osaka ⇔ Tokyo)", "No"],
              ["Sanyo Shinkansen (Shin-Osaka ⇔ Hakata)", "No"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={ARCH_OFFICIAL}>JR West, Hokuriku Arch Pass, valid trains</Src>.
              </>
            ),
          },
          ctas: [{ href: hokurikuArchPass.url, label: "Book the Hokuriku Arch Pass on Klook →" }],
        },
        {
          label: "From Osaka",
          title: "Is the Kansai-Hokuriku Area Pass worth it from Osaka?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes if Toyama or another long ride is in the week. A loop from Kansai Airport via Kyoto, Kanazawa and
              Toyama back to Osaka is ¥21,090 on single tickets, compared with ¥19,000 for the pass. A plain Kansai
              ⇄ Kanazawa return costs ¥18,400 on JR West&apos;s visitor one-way tickets, so single tickets win by
              ¥600. The{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai Hokuriku Area Pass</Link>{" "}
              page has the full fare table, and the{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass route map</Link>{" "}
              section shows where it ends.
            </p>
          ),
          table: {
            head: ["Trip from Kansai (adult)", "Single tickets", "Kansai-Hokuriku Area Pass", "Result"],
            rows: [
              ["The answer: Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka", "¥21,090", "¥19,000", "Pass ¥2,090 cheaper"],
              ["Kansai Airport → Kyoto → Kanazawa → Kyoto → Kansai Airport", "¥18,400", "¥19,000", "Single tickets ¥600 cheaper"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (pass price); single-ticket fares read 2026-12-09.{" "}
                <Src href={KH_OFFICIAL}>JR West, Kansai-Hokuriku Area Pass</Src>.
              </>
            ),
          },
          ctas: [{ href: jrKansaiHokurikuAreaPass.url, label: "Book the Kansai-Hokuriku Area Pass on Klook →" }],
        },
        {
          label: "JR Pass",
          title: "Can you use the JR Pass to Kanazawa?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes. The nationwide JAPAN RAIL PASS (¥50,000 for 7 days online) covers the whole Hokuriku Shinkansen
              and the THUNDERBIRD. For Tokyo → Kanazawa → Osaka alone (¥21,480 on single tickets) it costs more
              than the Arch Pass. It is worth it only if the week also includes the Tokaido Shinkansen. Getting
              there without a pass is in{" "}
              <Link href="/guides/transport/tokyo-to-kanazawa" style={linkStyle}>Tokyo to Kanazawa</Link>.
            </p>
          ),
          table: {
            head: ["Tokyo ⇄ Kanazawa on", "Price", "Covers"],
            rows: [
              ["The answer: Hokuriku Arch Pass", "¥35,000 (7 days)", "Tokyo ⇄ Kanazawa ⇄ Osaka, no Tokaido Shinkansen"],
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
        },
        {
          label: "Hokuriku Area Pass",
          title: "What does the Hokuriku Area Pass cover?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              It costs ¥7,000 for 4 days and covers non-reserved seats only, inside Fukui, Ishikawa and Toyama.
              Trains with reserved seats only cannot be used on it, and the Hokuriku Shinkansen to Tokyo is not
              covered.
            </p>
          ),
          table: {
            head: ["Service", "Covered?", "Detail"],
            rows: [
              ["The answer: Hokuriku Shinkansen", "Yes, non-reserved", "Tsuruga ⇔ Kurobe-Unazukionsen"],
              ["Limited expresses", "Yes, non-reserved", "Not on reserved-only trains"],
              ["JR West local and rapid trains", "Yes", "Inside the pass area"],
              ["Third-sector links", "Through trips only", "IR Ishikawa (Kanazawa–Tsubata), Ainokaze Toyama (Toyama–Takaoka), Hapi-Line Fukui (Echizen-Hanando–Fukui)"],
              ["West Japan JR Bus", "Local routes only", "Not expressway buses"],
              ["Hokuriku Shinkansen to Tokyo", "No", "Kurobe-Unazukionsen ⇔ Tokyo"],
              ["Reserved seats", "No", "Separate reserved-seat tickets are required"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. <Src href={OFFICIAL}>JR West, Hokuriku Area Pass</Src>.
              </>
            ),
          },
          ctas: [{ href: jrHokurikuAreaPass.url, label: "Book the Hokuriku Area Pass on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the Hokuriku passes?",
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
        intro: "Guided days from Kanazawa, including the Shirakawa-go bus side trip that none of the three passes covers.",
        tours: [kanazawaKenrokuenHigashiChayaDayTour, shirakawagoKanazawaDayTour, shirakawagoGokayamaKanazawaBusTour],
      }}
      links={
        <p className={styles.bodyText}>
          The{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2 day itinerary</Link>{" "}
          plans the days at the far end. The{" "}
          <Link href="/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>Shirakawa-go winter light-up</Link>{" "}
          guide covers the bus side trip the passes do not include. A{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Shirakawa-go &amp; Takayama day tour</Link>{" "}
          from Kanazawa covers both in 8 to 10 hours. Going via Takayama instead, the{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area Pass</Link>{" "}
          (¥19,800, 5 days) includes the Shirakawa-go buses.
        </p>
      }
      faq={[
        {
          q: "Which Hokuriku rail pass should I buy?",
          a: `The Hokuriku Arch Pass (¥35,000, 7 days) if Tokyo is one end of the trip and Osaka the other. The Kansai-Hokuriku Area Pass (¥19,000, 7 days) for a round trip from Kansai. The Hokuriku Area Pass (¥7,000, 4 days) for non-reserved trips inside Fukui, Ishikawa and Toyama. Prices from JR West, checked ${CHECKED}.`,
        },
        {
          q: "Does the Hokuriku Arch Pass cover the Thunderbird?",
          a: "Yes. Reserved seats on the THUNDERBIRD and the HARUKA are covered, as is the Hokuriku Shinkansen between Tsuruga and Tokyo. The Tokaido and Sanyo Shinkansen are not.",
        },
        {
          q: "Is the Kansai-Hokuriku Area Pass worth it from Osaka?",
          a: "On a loop that includes Toyama, yes: Kansai Airport → Kyoto → Kanazawa → Toyama → Osaka is ¥21,090 on single tickets, against ¥19,000 for the pass. A plain Kansai ⇄ Kanazawa return is ¥18,400 on JR West's visitor one-way tickets, so single tickets are ¥600 cheaper.",
        },
        {
          q: "Can you use the JR Pass to Kanazawa?",
          a: "Yes. The JAPAN RAIL PASS (¥50,000 for 7 days online, ¥53,000 through an agency) covers the Hokuriku Shinkansen and the THUNDERBIRD. For Tokyo → Kanazawa → Osaka alone, the ¥35,000 Hokuriku Arch Pass costs less.",
        },
        {
          q: "Can I reserve seats with the Hokuriku Area Pass?",
          a: "No. The ¥7,000 Hokuriku Area Pass covers non-reserved seats only. A reserved seat needs a separate ticket, and trains with reserved seats only cannot be used on the pass alone.",
        },
      ]}
      related={[
        { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?" },
        { href: "/guides/transport/kansai-hokuriku-area-pass", title: "Kansai-Hokuriku Area Pass 2026: ¥19,000 Price, Map, Worth It" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass 2026: Price & Shirakawa-go Buses" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "Tokyo to Kanazawa" },
      ]}
      banner={{
        title: "Three passes to Hokuriku",
        desc: "Book the exchange order before you fly, then exchange it in Japan with your passport.",
        label: "View the Hokuriku Arch Pass →",
      }}
    />
  );
}
