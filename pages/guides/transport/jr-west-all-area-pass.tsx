import type { ReactNode } from "react";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrWestAllAreaPass, jrKansaiHokurikuAreaPass } from "../../../lib/klook-links-a35";
import {
  hiroshimaMiyajimaJoinDayTour,
  kanazawaKenrokuenHigashiChayaDayTour,
  amanohashidateIneFullDayTour,
  jrSanyoSaninAreaPass,
  jrKansaiHiroshimaAreaPass,
  jrHarukaUrl,
  klookEsim,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35 built the page. Rank pass jtk-20261208-R07: every figure below
// was re-read by node fetch on 8 Dec 2026.
//  - JR West pass page (OFFICIAL; westjr.co.jp/global/en/ticket/pass/all/ redirects here):
//    7-day ¥26,000 / child ¥13,000; Sanyo Shinkansen Shin-Osaka ⇔ Hakata and Hokuriku
//    Shinkansen Tsuruga ⇔ Joetsu-Myoko, reserved and non-reserved, no train type excluded;
//    "Trains below cannot be used" lists only the Tokaido and Kyushu Shinkansen; HARUKA,
//    THUNDERBIRD, KUROSHIO, KONOTORI, YAKUMO; IR Ishikawa / Ainokaze / Hapi-Line through
//    trips; Miyajima ferry; WEST JAPAN JR BUS local routes; rules and buying blocks.
//  - Sibling pages: sanyo_sanin ¥23,000 / ¥11,500 (7), kansai_hiroshima ¥17,000 / ¥8,500 (5),
//    kansai_hokuriku ¥19,000 / ¥9,500 (7), other/hokuriku-arch-pass ¥35,000 / ¥17,500 (7),
//    other/ssnk (Sanyo-San'in Northern Kyushu Pass) ¥26,000 / ¥13,000 (7; Kyushu Shinkansen
//    Hakata ⇔ Kumamoto and Nishi-Kyushu Takeo-Onsen ⇔ Nagasaki, no Hokuriku).
//  - HOKURIKU One-way Ticket (visitor discount): Kyoto City → Kanazawa ¥6,500, Osaka City →
//    Kanazawa ¥8,000. HARUKA One-way Ticket: Kansai Airport → Kyoto ¥2,700.
//  - Smart EX table (SMARTEX), NOZOMI/MIZUHO reserved, regular season: Shin-Osaka–Hiroshima
//    ¥10,750, Hiroshima–Hakata ¥9,430, Shin-Osaka–Hakata ¥15,820.
//  - japanrailpass.net price page: 7-day Ordinary ¥50,000 online / ¥53,000 via an overseas
//    agency; NOZOMI and MIZUHO need a special ticket for pass holders.
// No Klook price is printed.
const ROUTE = "/guides/transport/jr-west-all-area-pass";
const CHECKED_ISO = "2026-12-08";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}all/`;
const SIBLINGS = `${JRWEST_PASS_BASE}`;
const ARCH = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const SSNK = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/ssnk/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const SMARTEX = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=126000198&depArea=02";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";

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

const OFFICIAL_SRC = { href: OFFICIAL, label: "JR West, JR-WEST All Area Pass" };

const chooseCtas = [
  { href: jrWestAllAreaPass.url, label: "JR-WEST All Area Pass on Klook →" },
  { href: jrSanyoSaninAreaPass.url, label: "Sanyo-San'in Area Pass on Klook →" },
  { href: jrKansaiHokurikuAreaPass.url, label: "Kansai-Hokuriku Area Pass on Klook →" },
  { href: jrKansaiHiroshimaAreaPass.url, label: "Kansai-Hiroshima Area Pass on Klook →" },
  { href: jrHarukaUrl, label: "HARUKA from Kansai Airport on Klook →" },
  { href: klookEsim.url, label: "Japan eSIM on Klook →" },
];

export default function JrWestAllAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="JR-WEST All Area Pass"
      title="JR-WEST All Area Pass 2026: ¥26,000/7 Days, Map & Worth It"
      description="JR-WEST All Area Pass price: ¥26,000 for 7 days (child ¥13,000). Map of what it covers from Hakata to Kanazawa, Nozomi included, worth it vs the JR Pass."
      h1="JR-WEST All Area Pass 2026: ¥26,000/7 Days, Map & Worth It"
      subtitle="One seven-day JR West pass from Hakata through Hiroshima and Kansai up to Kanazawa and Toyama — the price, the map of what it covers, the break-even maths and which JR West pass to buy instead."
      badges={[`Checked ${CHECKED}`, "7 consecutive days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The JR-WEST All Area Pass costs <strong>¥26,000 for adults and ¥13,000 for children (6–11) for 7
            consecutive days</strong>. It covers JR West from Hakata through Hiroshima and Kansai to Kanazawa and
            Toyama: the <strong>Sanyo Shinkansen Shin-Osaka–Hakata with Nozomi and Mizuho included</strong>, the{" "}
            <strong>Hokuriku Shinkansen Tsuruga–Joetsu-Myoko</strong>, the HARUKA, THUNDERBIRD and other limited
            expresses.
          </p>
          <p className={styles.bodyText}>
            A week of Kansai Airport → Kyoto → Kanazawa → Osaka → Hiroshima → Hakata costs ¥37,380 on single tickets,
            so the pass saves ¥11,380. Choose the ¥50,000 (online) 7-day JAPAN RAIL PASS only when Tokyo is in the same
            week, because the All Area Pass does not cover the Tokaido Shinkansen to Tokyo. JR West&apos;s pass page,
            checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: jrWestAllAreaPass.url, label: "Check the JR-WEST All Area Pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥26,000 / ¥13,000" },
        { label: "Validity", value: "7 consecutive days" },
        { label: "Shinkansen covered", value: "Sanyo (Shin-Osaka–Hakata, Nozomi incl.), Hokuriku (Tsuruga–Joetsu-Myoko)" },
        { label: "Not covered", value: "Tokaido Shinkansen to Tokyo, Kyushu Shinkansen" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy it for a week that reaches both ends of JR West — Hiroshima or Hakata on
          one side, Kanazawa or Toyama on the other. One end only: the{" "}
          <Link href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link>{" "}
          (¥23,000, Nozomi to Hakata included) or the Kansai-Hokuriku Area Pass (¥19,000). Tokyo in the same week:
          the JAPAN RAIL PASS.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the JR-WEST All Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥26,000 for an adult and ¥13,000 for a child, for 7 consecutive days — the only length.</strong>{" "}
              JR West shows one price whether you reserve on JR-WEST ONLINE TRAIN RESERVATION or buy an exchange order
              from an agency, and the price is set by the purchase date, not the date you use it.
            </p>
          ),
          table: {
            head: ["Pass", "Adult (12+)", "Child (6–11)", "Days"],
            rows: [
              ["Short answer: JR-WEST All Area Pass", "¥26,000", "¥13,000", "7 consecutive"],
              ["Children aged 1–5", "Free", "Up to two per pass holder without their own reserved seat", "—"],
              ["Refund before first use", "Price minus 10% (min. ¥220)", "Same rule", "None once started"],
            ],
            note: (
              <>
                {lastChecked([OFFICIAL_SRC])} Klook sells the exchange order at its own price; open the listing for
                your date.
              </>
            ),
          },
          ctas: [{ href: jrWestAllAreaPass.url, label: "Book the JR-WEST All Area Pass on Klook →" }],
        },
        {
          label: "Map",
          title: "What does the All Area Pass cover (map)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>All of JR West&apos;s rail network: Hakata to Kansai on the Sanyo Shinkansen, Kansai to Kanazawa
              and Toyama via Tsuruga, plus the San&apos;in coast and Wakayama.</strong> The table runs the map from west
              to east; JR West&apos;s own map is on the{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>official pass page</a>.
            </p>
          ),
          table: {
            head: ["Area on the map", "Main stops", "How the pass gets you there"],
            rows: [
              ["Short answer: Hakata ⇔ Kansai ⇔ Kanazawa / Toyama in one pass", "Hakata, Hiroshima, Okayama, Osaka, Kyoto, Kanazawa, Toyama", "Sanyo Shinkansen, THUNDERBIRD, Hokuriku Shinkansen"],
              ["Fukuoka (west end)", "Hakata (Kokura on the way)", "Sanyo Shinkansen; Kyushu Shinkansen south of Hakata not covered"],
              ["Hiroshima & Yamaguchi", "Hiroshima, Miyajima, Shin-Yamaguchi", "Sanyo Shinkansen, JR Miyajima Ferry"],
              ["San'in coast", "Tottori, Matsue, Izumo, Hagi", "YAKUMO from Okayama and other limited expresses"],
              ["Okayama & Himeji", "Okayama, Himeji", "Sanyo Shinkansen and local lines"],
              ["Kansai", "Kansai Airport, Osaka, Kyoto, Nara, Kobe, Kinosaki Onsen, Shirahama", "HARUKA, KONOTORI, KUROSHIO, local and special rapid trains"],
              ["Hokuriku (east end)", "Tsuruga, Fukui, Kanazawa, Toyama", "THUNDERBIRD to Tsuruga, Hokuriku Shinkansen Tsuruga ⇔ Joetsu-Myoko"],
              ["Outside the map", "Tokyo, Nagoya, Kumamoto, Kagoshima", "Tokaido and Kyushu Shinkansen are not covered"],
            ],
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
        },
        {
          label: "Trains",
          title: "Which trains does it cover — is the Nozomi included?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes: JR West does not exclude any train type on the Sanyo Shinkansen, so the Nozomi and Mizuho
              are covered between Shin-Osaka and Hakata.</strong> Seats can be reserved or non-reserved; on an
              all-reserved train, reserve a seat (free) before boarding.
            </p>
          ),
          table: {
            head: ["Service", "Covered?", "Detail"],
            rows: [
              ["Short answer: Sanyo Shinkansen incl. Nozomi & Mizuho", "Yes", "Shin-Osaka ⇔ Hakata, reserved and non-reserved seats"],
              ["Hokuriku Shinkansen", "Yes", "Tsuruga ⇔ Joetsu-Myoko, reserved and non-reserved; GranClass and Green cars need extra tickets"],
              ["Limited expresses", "Yes", "Reserved seats on the HARUKA, THUNDERBIRD, KUROSHIO, KONOTORI, YAKUMO and others"],
              ["JR West local, rapid and special rapid trains", "Yes", "Paid “A Seat” cars are charged separately"],
              ["JR West Miyajima Ferry", "Yes", "Miyajimaguchi ⇔ Miyajima; the ¥100 Miyajima visitor tax is paid on boarding"],
              ["West Japan JR Bus", "Local routes only", "Not expressway buses"],
              ["Third-sector links in Hokuriku", "Through trips only", "IR Ishikawa (Kanazawa–Tsubata), Ainokaze Toyama (Toyama–Takaoka), Hapi-Line Fukui (Echizen-Hanando–Fukui); getting off midway is not covered"],
              ["Tokaido Shinkansen", "No", "Shin-Osaka ⇔ Tokyo"],
              ["Kyushu Shinkansen", "No", "Hakata ⇔ Kagoshima-Chuo"],
            ],
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
        },
        {
          label: "Worth it",
          title: "Is it worth it vs the JR Pass?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                <strong>Yes for a west-only week that reaches both Kanazawa and Hiroshima or Hakata: it is ¥11,380
                under single tickets and ¥24,000 under the online JAPAN RAIL PASS.</strong> The single tickets below
                are the cheapest a visitor can buy — JR West&apos;s HARUKA and HOKURIKU One-way Tickets for visitors and
                Smart EX online shinkansen prices — so the saving is the smallest it will be.
              </p>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                The national pass costs ¥50,000 online (¥53,000 through an overseas agency) for 7 days and needs a
                separate special ticket for the Nozomi and Mizuho; the All Area Pass includes them. The JR Pass wins
                only when the same week adds Tokyo, Nagoya or Kyushu south of Hakata — see the{" "}
                <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass price guide</Link>.
              </p>
            </>
          ),
          table: {
            head: ["Trip (adult, one way each leg)", "Single tickets", "All Area Pass", "Result"],
            rows: [
              ["Short answer: Kansai Airport → Kyoto → Kanazawa → Osaka → Hiroshima → Hakata", "¥37,380", "¥26,000", "Pass ¥11,380 cheaper"],
              ["Kansai Airport → Kyoto, HARUKA One-way Ticket", "¥2,700", "Included", "—"],
              ["Kyoto → Kanazawa, HOKURIKU One-way Ticket (THUNDERBIRD + Hokuriku Shinkansen)", "¥6,500", "Included", "—"],
              ["Kanazawa → Osaka, HOKURIKU One-way Ticket", "¥8,000", "Included", "—"],
              ["Shin-Osaka → Hiroshima, Sanyo Shinkansen (Smart EX)", "¥10,750", "Included", "—"],
              ["Hiroshima → Hakata, Sanyo Shinkansen (Smart EX)", "¥9,430", "Included", "—"],
              ["Same week on a 7-day JAPAN RAIL PASS", "¥50,000 online / ¥53,000 agency", "¥26,000", "All Area ¥24,000 cheaper; JR Pass also needs the Nozomi special ticket"],
              ["Shin-Osaka ⇄ Hakata return only", "¥31,640", "¥26,000", "Pass ¥5,640 cheaper; the ¥23,000 Sanyo-San'in pass is cheaper still"],
              ["Kansai Airport → Kyoto → Kanazawa → Osaka only", "¥17,200", "¥26,000", "Singles ¥8,800 cheaper"],
            ],
            note: (
              <>
                {lastChecked([
                  OFFICIAL_SRC,
                  { href: HARUKA_OW, label: "JR West, HARUKA One-way Ticket" },
                  { href: HOKURIKU_OW, label: "JR West, HOKURIKU One-way Ticket" },
                  { href: SMARTEX, label: "JR West, Smart EX prices (NOZOMI/MIZUHO reserved, regular season)" },
                  { href: JRP_PRICE, label: "JAPAN RAIL PASS prices" },
                ])}{" "}
                The Osaka → Shin-Osaka hop between the Kanazawa and Hiroshima legs is not counted.
              </>
            ),
          },
        },
        {
          label: "Which pass",
          title: "Which JR West pass should I buy?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Match the pass to the two ends of your week.</strong> Hakata and Kanazawa: this pass. Hakata or
              Matsue but no Kanazawa: the{" "}
              <Link href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link>.
              Kanazawa but no Hiroshima: the{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link>.
              Hiroshima and back in five days: the{" "}
              <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>{" "}
              (¥17,000, NOZOMI included between Shin-Osaka and Hiroshima). Arriving in Tokyo and leaving from Osaka via Kanazawa: the{" "}
              <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link>. Kansai
              only: the{" "}
              <Link href="/guides/transport/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link> or the{" "}
              <Link href="/guides/transport/kansai-wide-area-pass" style={linkStyle}>Kansai WIDE Area Pass</Link>.
            </p>
          ),
          table: {
            head: ["Pass", "Adult / child", "Days", "Range"],
            rows: [
              ["Short answer: Hakata and Kanazawa in one week → JR-WEST All Area Pass", "¥26,000 / ¥13,000", "7", "Hakata, Hiroshima, San'in, Kansai, Kanazawa, Toyama"],
              ["Sanyo-San'in Area Pass", "¥23,000 / ¥11,500", "7", "Hakata, Hiroshima, Okayama, Tottori, Matsue, Kansai — no Hokuriku"],
              ["Sanyo-San'in Northern Kyushu Pass", "¥26,000 / ¥13,000", "7", "As above plus Kyushu Shinkansen to Kumamoto and Nagasaki — no Hokuriku"],
              ["Kansai-Hokuriku Area Pass", "¥19,000 / ¥9,500", "7", "Kansai, Fukui, Kanazawa, Toyama, Okayama — no Hiroshima"],
              ["Kansai-Hiroshima Area Pass", "¥17,000 / ¥8,500", "5", "Kansai, Okayama, Hiroshima, Miyajima ferry — no Hakata"],
              ["Hokuriku Arch Pass (JR East + JR West)", "¥35,000 / ¥17,500", "7", "Tokyo ⇔ Kanazawa ⇔ Kyoto ⇔ Osaka in one line"],
            ],
            note: (
              <>
                {lastChecked([
                  OFFICIAL_SRC,
                  { href: SIBLINGS, label: "JR-WEST RAIL PASS pages" },
                  { href: SSNK, label: "Sanyo-San'in Northern Kyushu Pass" },
                  { href: ARCH, label: "Hokuriku Arch Pass" },
                ])}
              </>
            ),
          },
          ctas: chooseCtas,
        },
        {
          label: "Buying",
          title: "How do I buy the JR-WEST All Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Buy an exchange order from an agency such as Klook, or reserve on JR-WEST ONLINE TRAIN
              RESERVATION from one month ahead.</strong> Either way, the pass itself is issued in Japan against your
              passport.
            </p>
          ),
          table: {
            head: ["Where", "What you get", "Then"],
            rows: jrWestBuyRows,
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
          ctas: [{ href: jrWestAllAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the JR-WEST All Area Pass, and what are the rules?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Only foreign passport holders entering Japan as Temporary Visitors.</strong> Seat reservations
              are free; from the seventh, they are made at a JR ticket office.
            </p>
          ),
          table: {
            head: ["Rule", "What JR West says"],
            rows: jrWestRuleRows,
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
        },
      ]}
      sameDay={{
        heading: "Book alongside the pass",
        intro:
          "Three guided days at the two ends and the middle of the pass area — each starts at a station the pass reaches.",
        tours: [hiroshimaMiyajimaJoinDayTour, kanazawaKenrokuenHigashiChayaDayTour, amanohashidateIneFullDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          Planning the route first? Our{" "}
          <Link href="/guides/attractions/hiroshima-2-day-itinerary" style={linkStyle}>Hiroshima 2 day itinerary</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2 day itinerary</Link>{" "}
          cover the two ends of the pass, the{" "}
          <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={linkStyle}>Osaka to Hiroshima shinkansen</Link>{" "}
          guide has the times, and the{" "}
          <Link href="/guides/attractions/japan-14-day-itinerary" style={linkStyle}>Japan 14 day itinerary</Link>{" "}
          shows where a seven-day regional pass fits inside a longer trip.
          {" "}Along the way, <Link href="/guides/attractions/matsue-castle-tickets" style={linkStyle}>Matsue Castle</Link> is ¥1,200 for adults and <Link href="/guides/attractions/okayama-castle-tickets" style={linkStyle}>Okayama Castle</Link> ¥500 (¥800 with Korakuen Garden).
        </p>
      }
      faq={[
        {
          q: "How much is the JR-WEST All Area Pass?",
          a: `¥26,000 for adults and ¥13,000 for children aged 6 to 11, for 7 consecutive days — the only length. Children aged 1–5 ride free without their own reserved seat. JR West's pass page, checked ${CHECKED}.`,
        },
        {
          q: "What does the JR-WEST All Area Pass cover?",
          a: "All of JR West: the Sanyo Shinkansen from Shin-Osaka to Hakata (Nozomi and Mizuho included), the Hokuriku Shinkansen from Tsuruga to Joetsu-Myoko, limited expresses such as the HARUKA, THUNDERBIRD and YAKUMO, local trains, the Miyajima ferry and West Japan JR Bus local routes. Not the Tokaido Shinkansen to Tokyo or the Kyushu Shinkansen.",
        },
        {
          q: "Is the JR-WEST All Area Pass worth it vs the JR Pass?",
          a: "For a week that stays in western Japan, yes. Kansai Airport → Kyoto → Kanazawa → Osaka → Hiroshima → Hakata costs ¥37,380 on single tickets, against ¥26,000 for the pass and ¥50,000 online for the 7-day JAPAN RAIL PASS. The JR Pass is the one to buy only when Tokyo is in the same week.",
        },
        {
          q: "Which JR West pass should I buy?",
          a: "Hakata and Kanazawa in one week: the All Area Pass (¥26,000). Hakata or Matsue without Kanazawa: the Sanyo-San'in Area Pass (¥23,000). Kanazawa without Hiroshima: the Kansai-Hokuriku Area Pass (¥19,000). Hiroshima and back: the 5-day Kansai-Hiroshima Area Pass (¥17,000). Tokyo to Osaka via Kanazawa: the Hokuriku Arch Pass (¥35,000).",
        },
        {
          q: "Can I ride the Nozomi with the JR-WEST All Area Pass?",
          a: "Yes. JR West does not exclude any train type on the Sanyo Shinkansen between Shin-Osaka and Hakata, so the Nozomi and Mizuho are covered, reserved or non-reserved. The Tokaido Shinkansen between Shin-Osaka and Tokyo is not covered at all.",
        },
      ]}
      related={[
        { href: "/guides/transport/sanyo-sanin-area-pass", title: "JR West Sanyo-San'in Area Pass 2026: ¥23,000, Worth It?" },
        { href: "/guides/transport/kansai-hokuriku-area-pass", title: "Kansai-Hokuriku Area Pass 2026: ¥19,000 Price, Map, Worth It" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR West Kansai-Hiroshima Area Pass 2026: ¥17,000 Worth It?" },
        { href: "/guides/transport/jr-pass-guide", title: "JR Pass Price 2026: Is It Worth It?" },
      ]}
      banner={{
        title: "Seven days, both shinkansen lines",
        desc: "Book the exchange order before you fly, then swap it for the pass at a JR West station with your passport.",
        label: "View the JR-WEST All Area Pass →",
      }}
    />
  );
}
