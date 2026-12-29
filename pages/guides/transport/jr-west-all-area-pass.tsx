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
import { kanazawaHotels, hiroshimaTwoDayStayAreas } from "../../../lib/klook-links";
import KlookLink from "../../../components/KlookLink";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Rank pass jtk-20261216-R03 (16 Dec 2026, node fetch): the All Area page again (¥26,000 /
// ¥13,000, 7 days; Tokaido and Kyushu Shinkansen the only excluded trains; WEST JAPAN JR BUS
// route buses only; seats "from the 7th booking" at a ticket office, and ticket machines
// cannot reserve seats on passes exchanged / bought at a travel agency; refund price minus
// 10%, min. ¥220; E-TICKET exchanged within 3 months; online reservations one month ahead
// from 10:00 JST). The pass map all_map.jpg (read as an image) draws the Kyoto Tango Railway
// (Fukuchiyama–Amanohashidate–Toyooka / Nishi-Maizuru), Noto Railway (Nanao–Wakuraonsen),
// Chizu Express, JR Bus Chugoku (Hiroshima Meipuru~pu, local and SUPER HAGI buses) inside the
// available area, with end stations Hakataminami, Senzaki, Sakaiminato, Shingu, Kameyama,
// Minami-Otari, Joetsumyoko, Wakuraonsen. Sibling prices on the same day: Kansai Mini ¥3,000
// (3 days), WEST QR Kansai Area Pass ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (1–4 days; the paper
// jrwest-rail-pass/kansai/ page is 404), Kansai WIDE ¥12,000 (5), Kansai-Hiroshima ¥17,000 (5),
// Kansai-Hokuriku ¥19,000 (7), Setouchi ¥22,000 (7, other/setouchi/), Sanyo-San'in ¥23,000 (7),
// SSNK ¥26,000 (7), Hokuriku Arch ¥35,000 (7). HARUKA OW ¥2,700, HOKURIKU OW ¥6,500 / ¥8,000
// and JAPAN RAIL PASS ¥50,000 / ¥53,000 unchanged on 16 Dec. The Smart EX page did not render
// on 16 Dec, so the two Sanyo Shinkansen fares keep their 8 Dec date.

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
const CHECKED_ISO = "2026-12-16";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = `${JRWEST_PASS_BASE}all/`;
const SIBLINGS = `${JRWEST_PASS_BASE}`;
const SETOUCHI = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/setouchi/";
const KANSAI_QR = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const KANSAI_WIDE = `${JRWEST_PASS_BASE}kansai_wide/`;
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

/** Right under the which-pass table: the page's own pass first, HARUKA beside it. */
const choosePrimary = (
  <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
    <KlookLink href={jrWestAllAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      Book the JR-WEST All Area Pass on Klook →
    </KlookLink>
    <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      HARUKA from Kansai Airport on Klook →
    </KlookLink>
  </div>
);

/** Then the nights and days at the two ends of the pass, the other passes and the eSIM. */
const chooseCtas = [
  { href: hiroshimaTwoDayStayAreas[0].url, label: "Hiroshima Station hotels on Klook →" },
  { href: hiroshimaTwoDayStayAreas[2].url, label: "Miyajima hotels on Klook →" },
  { href: kanazawaHotels.url, label: "Kanazawa hotels on Klook →" },
  { href: hiroshimaMiyajimaJoinDayTour.url, label: "Hiroshima & Miyajima day tour →" },
  { href: kanazawaKenrokuenHigashiChayaDayTour.url, label: "Kanazawa day tour →" },
  { href: jrSanyoSaninAreaPass.url, label: "Sanyo-San'in Area Pass on Klook →" },
  { href: jrKansaiHokurikuAreaPass.url, label: "Kansai-Hokuriku Area Pass on Klook →" },
  { href: jrKansaiHiroshimaAreaPass.url, label: "Kansai-Hiroshima Area Pass on Klook →" },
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
            The JR West All Area Pass (JR-WEST All Area Pass) costs <strong>¥26,000 for 7 consecutive days, ¥13,000
            for children aged 6–11</strong>. It covers the <strong>Sanyo Shinkansen from Shin-Osaka to Hakata (Nozomi
            and Mizuho included)</strong>, the <strong>Hokuriku Shinkansen from Tsuruga to Joetsu-Myoko</strong>, the
            HARUKA from Kansai Airport and other JR West limited expresses, and the JR Miyajima ferry (plus the ¥100
            Miyajima visitor tax). It does <strong>not cover the Tokaido Shinkansen</strong> (Shin-Osaka–Kyoto–Tokyo)
            or the Kyushu Shinkansen south of Hakata.
          </p>
          <p className={styles.bodyText}>
            A week of Kansai Airport → Kyoto → Kanazawa → Osaka → Hiroshima → Hakata costs ¥37,380 on single tickets,
            so the pass saves ¥11,380. Choose the ¥50,000 (online) 7-day JAPAN RAIL PASS only when Tokyo is in the same
            week. JR West&apos;s pass page, checked {CHECKED}.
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
          title: "What Does the JR-WEST All Area Pass Cover? (Map in Words)",
          stay22: "umeda",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>All of JR West&apos;s network from Hakata in the west to Joetsu-Myoko in the east, plus the
              railways and buses JR West draws inside the pass map.</strong> The table reads the map one direction at a
              time and names the last station the pass reaches; JR West&apos;s own map is on the{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>official pass page</a>.
            </p>
          ),
          table: {
            head: ["Direction", "End of the pass", "Trains or boats that get you there"],
            rows: [
              ["Short answer: Hakata ⇔ Hiroshima ⇔ Osaka ⇔ Kyoto ⇔ Kanazawa ⇔ Joetsu-Myoko", "Hakata (west), Joetsu-Myoko (east)", "Sanyo Shinkansen incl. Nozomi; THUNDERBIRD; Hokuriku Shinkansen"],
              ["West: Fukuoka", "Hakata (Hakataminami on the shinkansen spur)", "Sanyo Shinkansen; the Kyushu Shinkansen south of Hakata is not covered"],
              ["Hiroshima & Miyajima", "Miyajima (island pier)", "Sanyo Shinkansen to Hiroshima, JR local to Miyajimaguchi, JR West Miyajima Ferry (¥100 visitor tax extra)"],
              ["Yamaguchi & San'in coast", "Senzaki, Hagi, Izumoshi, Matsue, Sakaiminato, Tottori", "YAKUMO from Okayama and other JR West expresses; JR Bus Chugoku local buses and the SUPER HAGI bus"],
              ["North Kansai coast", "Kinosaki Onsen, Amanohashidate", "KONOTORI to Kinosaki Onsen; Kyoto Tango Railway (Fukuchiyama–Miyazu–Amanohashidate–Toyooka) drawn inside the map"],
              ["Kansai & Kii Peninsula", "Kansai Airport, Nara, Kameyama, Shingu", "HARUKA, KUROSHIO to Shirahama and Shingu, special rapid and local trains"],
              ["Hokuriku & Noto", "Wakuraonsen, Himi, Johana, Kurobe-Unazukionsen", "THUNDERBIRD to Tsuruga, Hokuriku Shinkansen; Noto Railway to Wakuraonsen drawn inside the map"],
              ["East end", "Joetsu-Myoko, Itoigawa → Minami-Otari", "Hokuriku Shinkansen Tsuruga ⇔ Joetsu-Myoko; JR Oito Line"],
              ["Outside the pass", "Tokyo, Nagoya, Kumamoto, Kagoshima", "Tokaido Shinkansen and Kyushu Shinkansen are not covered"],
            ],
            note: (
              <>
                {lastChecked([OFFICIAL_SRC])} End stations are read from the pass map on that page; JR West&apos;s text
                lists WEST JAPAN JR BUS route buses (not expressway buses) and the IR Ishikawa, Ainokaze Toyama and
                Hapi-Line Fukui through trips below.
              </>
            ),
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
              ["West Japan JR Bus", "Local routes only", "Route buses inside the pass area; not expressway buses"],
              ["JR Bus Chugoku", "Shown on the pass map", "Hiroshima Meipuru~pu sightseeing loop, local buses and the SUPER HAGI bus (Shin-Yamaguchi–Hagi)"],
              ["Kyoto Tango Railway, Noto Railway, Chizu Express", "Drawn inside the pass map", "Amanohashidate and Toyooka–Nishi-Maizuru; Nanao–Wakuraonsen; the Chizu line used by Kansai–Tottori expresses"],
              ["Third-sector links in Hokuriku", "Through trips only", "IR Ishikawa (Kanazawa–Tsubata), Ainokaze Toyama (Toyama–Takaoka), Hapi-Line Fukui (Echizen-Hanando–Fukui); getting off midway is not covered"],
              ["Tokaido Shinkansen", "No", "Shin-Osaka ⇔ Tokyo"],
              ["Kyushu Shinkansen", "No", "Hakata ⇔ Kagoshima-Chuo"],
            ],
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
        },
        {
          label: "Tokaido Shinkansen",
          title: "Does the JR-WEST All Area Pass cover the Tokaido Shinkansen?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>No. JR West lists the Tokaido Shinkansen (Shin-Osaka ⇔ Tokyo) among the trains the pass cannot
              be used on, and that includes the short Shin-Osaka ⇔ Kyoto shinkansen hop.</strong> Between Osaka and
              Kyoto, ride JR West&apos;s special rapid on the conventional line, which the pass covers; Tokyo needs a
              separate ticket or the JAPAN RAIL PASS.
            </p>
          ),
          table: {
            head: ["Leg", "Covered?", "What to ride instead"],
            rows: [
              ["Short answer: Tokaido Shinkansen anywhere (Shin-Osaka ⇔ Kyoto ⇔ Nagoya ⇔ Tokyo)", "No", "Buy a separate shinkansen ticket, or use the JAPAN RAIL PASS for a Tokyo week"],
              ["Osaka ⇔ Kyoto", "Yes, on JR West conventional trains", "Special rapid and local trains (paid “A Seat” extra)"],
              ["Kyoto ⇔ Kanazawa", "Yes", "THUNDERBIRD to Tsuruga, then the Hokuriku Shinkansen"],
              ["Tokyo ⇔ Kanazawa on the Hokuriku Shinkansen", "Only Tsuruga ⇔ Joetsu-Myoko", "Joetsu-Myoko ⇔ Tokyo is JR East; the Hokuriku Arch Pass covers Tokyo ⇔ Kanazawa ⇔ Osaka"],
              ["Hakata ⇔ Kumamoto / Kagoshima (Kyushu Shinkansen)", "No", "The Sanyo-San'in Northern Kyushu Pass adds Hakata ⇔ Kumamoto"],
            ],
            note: (
              <>
                {lastChecked([
                  OFFICIAL_SRC,
                  { href: ARCH, label: "Hokuriku Arch Pass" },
                  { href: SSNK, label: "Sanyo-San'in Northern Kyushu Pass" },
                ])}
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the JR-WEST All Area Pass worth it?",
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
                  { href: JRP_PRICE, label: "JAPAN RAIL PASS prices" },
                ])}{" "}
                The two Sanyo Shinkansen fares are from{" "}
                <Src href={SMARTEX}>JR West&apos;s Smart EX price table</Src> (NOZOMI/MIZUHO reserved, regular season),
                last checked 2026-12-08. The Osaka → Shin-Osaka hop between the Kanazawa and Hiroshima legs is not
                counted. Without Kanazawa, a week that turns back at Hiroshima fits the 5-day{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link> (¥17,000), ¥9,000 less than this pass.
              </>
            ),
          },
        },
        {
          label: "Which pass",
          title: "Which JR West Pass Should I Buy?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Match the pass to the two ends of your week: the ¥26,000 All Area Pass only pays when the week
              reaches both Hokuriku (Kanazawa) and Hiroshima or Hakata.</strong> Hakata and Kanazawa: this pass. Hakata or
              Matsue but no Kanazawa: the{" "}
              <Link href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link>.
              Kanazawa but no Hiroshima: the{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link>.
              At ¥19,000 the{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>JR West Kansai Hokuriku Area Pass</Link>{" "}
              pays once an Osaka ⇄ Kanazawa return (¥18,820 at regular fares) gets one more ride of ¥180 or more.
              Days around Kanazawa and Toyama only: the ¥7,000{" "}
              <Link href="/guides/transport/hokuriku-area-pass" style={linkStyle}>Hokuriku Area Pass</Link>, one of the
              four JR Hokuriku passes compared there. Kanazawa with Shirakawa-go and Takayama: JR Central&apos;s{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area Pass</Link>{" "}
              (¥19,800, 5 days), the one pass here that includes the Shirakawa-go buses.
              Hiroshima and back in five days: the{" "}
              <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>{" "}
              (¥17,000, NOZOMI included between Shin-Osaka and Hiroshima). Kansai, Hiroshima and Shikoku by boat: the
              Setouchi Area Pass (¥22,000). Touring Shikoku itself — Kochi, Kotohira and Tokushima as well as
              Takamatsu and Matsuyama — JR Shikoku&apos;s{" "}
              <Link href="/guides/transport/all-shikoku-rail-pass" style={linkStyle}>ALL SHIKOKU Rail Pass</Link>{" "}
              (¥15,000 for 3 days, valid from Kojima south). Arriving in Tokyo and leaving from Osaka via Kanazawa: the{" "}
              <Link href="/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link>. Kansai
              only: the{" "}
              <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link> or the{" "}
              <Link href="/guides/transport/kansai-wide-area-pass" style={linkStyle}>Kansai WIDE Area Pass</Link>.
            </p>
          ),
          table: {
            head: ["Pass", "Adult / child", "Days", "Range", "Best for"],
            rows: [
              ["Short answer: JR-WEST All Area Pass", "¥26,000 / ¥13,000", "7", "Hakata ⇔ Hiroshima ⇔ Kansai ⇔ Kanazawa ⇔ Joetsu-Myoko, San'in, Kii Peninsula", "One week reaching both Kanazawa and Hiroshima or Hakata"],
              ["Kansai Area Pass (WEST QR)", "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (adult)", "1–4", "Kansai Airport, Osaka, Kyoto, Kobe, Nara; HARUKA (2 reserved seats), no shinkansen", "Kansai only, arriving at Kansai Airport"],
              ["Kansai WIDE Area Pass", "¥12,000 / ¥6,000", "5", "Kansai, Okayama, Takamatsu, Kinosaki Onsen, Amanohashidate, Tottori, Shirahama", "Kansai plus day trips, no Hiroshima"],
              ["Sanyo-San'in Area Pass", "¥23,000 / ¥11,500", "7", "Kansai ⇔ Okayama ⇔ Hiroshima ⇔ Hakata, Tottori, Matsue, Izumo", "Hakata or Matsue, no Kanazawa"],
              ["Kansai-Hiroshima Area Pass", "¥17,000 / ¥8,500", "5", "Kansai, Okayama, Hiroshima, Miyajima ferry", "Osaka/Kyoto with Hiroshima and Miyajima"],
              ["Kansai-Hokuriku Area Pass", "¥19,000 / ¥9,500", "7", "Kansai, Okayama, Fukui, Kanazawa, Toyama", "Kanazawa, no Hiroshima"],
              ["Setouchi Area Pass", "¥22,000 / ¥11,000", "7", "Kansai ⇔ Hakata on the Sanyo Shinkansen, JR Shikoku to Takamatsu and Matsuyama, Miyajima ferry and Inland Sea boats", "Hiroshima plus Shikoku or the art islands"],
              ["Sanyo-San'in Northern Kyushu Pass", "¥26,000 / ¥13,000", "7", "Sanyo-San'in area plus Kyushu Shinkansen to Kumamoto and Nagasaki", "Hiroshima and Kyushu, no Kanazawa"],
              ["Hokuriku Arch Pass (JR East + JR West)", "¥35,000 / ¥17,500", "7", "Tokyo ⇔ Kanazawa ⇔ Kyoto ⇔ Osaka in one line", "Tokyo in, Osaka out via Kanazawa"],
            ],
            note: (
              <>
                {lastChecked([
                  OFFICIAL_SRC,
                  { href: SIBLINGS, label: "JR-WEST RAIL PASS pages" },
                  { href: KANSAI_QR, label: "WEST QR Kansai Area Pass" },
                  { href: KANSAI_WIDE, label: "Kansai WIDE Area Pass" },
                  { href: SETOUCHI, label: "Setouchi Area Pass" },
                  { href: SSNK, label: "Sanyo-San'in Northern Kyushu Pass" },
                  { href: ARCH, label: "Hokuriku Arch Pass" },
                ])}{" "}
                The Kansai Area Pass prices are for 1, 2, 3 and 4 days (child half).
              </>
            ),
          },
          afterTable: choosePrimary,
          ctas: chooseCtas,
        },
        {
          label: "Seats & refunds",
          title: "How do I reserve seats with the JR-WEST All Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Seat reservations are free and unlimited, but from the 7th booking they are made only at a JR
              ticket office.</strong> If you bought the pass online from JR West you can also reserve online; if it came
              from a travel agency such as Klook, JR West says ticket machines cannot issue its seats, so go to a ticket
              office.
            </p>
          ),
          table: {
            head: ["Question", "What JR West says"],
            rows: [
              ["Short answer: how many free seat reservations?", "Unlimited; the 7th and later at a JR ticket office only"],
              ["Pass bought on JR-WEST ONLINE TRAIN RESERVATION", "Reserve seats online, at a ticket machine or at a ticket office (the pass itself can be booked online from one month ahead, 10:00 JST)"],
              ["Pass exchanged from a travel-agency E-TICKET (Klook etc.)", "Ticket machines cannot issue reserved seats — use a JR ticket office"],
              ["All-reserved trains", "Non-reserved seating is not available, so reserve before boarding"],
              ["Green Car, GranClass, sleeper", "Separate tickets needed"],
              ["Exchange deadline", "E-TICKET must be exchanged in Japan within 3 months of issue"],
              ["Refund before first use", "Price minus 10% handling fee (minimum ¥220) at an exchange location; unexchanged orders at the agency"],
              ["Refund after the pass starts", "None, including for delays or cancelled trains"],
            ],
            note: <>{lastChecked([OFFICIAL_SRC])}</>,
          },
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
              <strong>Only foreign passport holders entering Japan as Temporary Visitors.</strong> One pass per person
              for the same dates, and the passport travels with the pass.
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
          a: "All of JR West from Hakata to Joetsu-Myoko: the Sanyo Shinkansen Shin-Osaka–Hakata (Nozomi and Mizuho included), the Hokuriku Shinkansen Tsuruga–Joetsu-Myoko, limited expresses such as the HARUKA, THUNDERBIRD, KONOTORI and YAKUMO, local trains, the Miyajima ferry and West Japan JR Bus route buses. JR West's pass map also draws the Kyoto Tango Railway to Amanohashidate and the Noto Railway to Wakuraonsen inside the area.",
        },
        {
          q: "Is the JR-WEST All Area Pass worth it?",
          a: "For a week that stays in western Japan, yes. Kansai Airport → Kyoto → Kanazawa → Osaka → Hiroshima → Hakata costs ¥37,380 on single tickets, against ¥26,000 for the pass and ¥50,000 online for the 7-day JAPAN RAIL PASS. The JR Pass is the one to buy only when Tokyo is in the same week.",
        },
        {
          q: "Does the JR-WEST All Area Pass cover the Tokaido Shinkansen?",
          a: "No. JR West lists the Tokaido Shinkansen (Shin-Osaka to Tokyo, including the Shin-Osaka–Kyoto hop) and the Kyushu Shinkansen as not usable. Between Osaka and Kyoto, ride the JR special rapid, which the pass covers. The Sanyo Shinkansen Shin-Osaka–Hakata, Nozomi and Mizuho included, is covered.",
        },
        {
          q: "How do I reserve seats with the JR-WEST All Area Pass?",
          a: "Seat reservations are free and unlimited; from the 7th booking they are made only at a JR ticket office. Passes bought on JR-WEST ONLINE TRAIN RESERVATION can reserve online too, while passes exchanged from a travel-agency E-TICKET cannot use ticket machines for seats. Refunds before first use: price minus 10% (minimum ¥220).",
        },
      ]}
      related={[
        { href: "/guides/transport/sanyo-sanin-area-pass", title: "JR West Sanyo-San'in Area Pass 2026: ¥23,000, Worth It?" },
        { href: "/guides/transport/kansai-hokuriku-area-pass", title: "Kansai Hokuriku Area Pass 2026: ¥19,000, Trains & Worth It" },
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
