import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrKansaiWideAreaPass,
  jrHarukaUrl,
  klookEsim,
  kinosakiCrabLunchDayTour,
  amanohashidateIneFullDayTour,
  himejiCastleKokoenGuidedTour,
  kobeBeefHarbourKitanoDayTour,
} from "../../../lib/klook-links";
import { JRWEST_PASS_BASE, jrWestBuyRows, jrWestRuleRows } from "../../../lib/jrwest-pass-facts";

// Task jtk-20261127-A35, re-read for jtk-20261203-R03 on 3 Dec 2026 by node fetch:
// JRWEST_PASS_BASE + "kansai_wide/" — 5-day pass ¥12,000 adult / ¥6,000 child (6-11); valid: reserved seats on
//   the Sanyo Shinkansen Shin-Osaka-Okayama, reserved seats on limited expresses "HARUKA, KUROSHIO, KONOTORI,
//   SUPER HAKUTO, etc.", JR West and JR Shikoku special rapid / rapid / local trains, West Japan JR Bus local
//   routes; not valid: Tokaido Shinkansen, Sanyo Shinkansen Okayama-Hakata, Kyushu Shinkansen, expressway buses,
//   "A Seat". Excursions named: Okayama, Takamatsu, Kinosaki Onsen, Amanohashidate, Tottori, Shirahama.
// The official map (kansai_wide_map.jpg on the same site) adds: Sanyo Shinkansen "including NOZOMI and MIZUHO";
//   Kyoto Tango Railway (Fukuchiyama-Miyazu-Amanohashidate-Toyooka, Nishi-Maizuru-Miyazu), Chizu Express
//   (Kamigori-Chizu), Wakayama Electric Railway (Wakayama-Kishi); edges at Tottori, Kurashiki, Uno, Takamatsu,
//   Tsuruga, Shingu; West JR Bus Omi-Imazu-Obama.
// Other passes, same day: WEST QR Kansai Area Pass 1-4 days ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (westjr global
//   westqr/kansaiarea), HARUKA One-way Ticket Kansai-airport -> Kyoto ¥2,700 (westqr/haruka), Kansai-Hiroshima
//   ¥17,000 5 days, Kansai-San'in ¥18,000 7 days (jrwest-rail-pass pages).
// Single fares for the worked trip (adult, regular season, reserved ordinary seat, one way):
//   JR West "きっぷのルール" 2026年12月号 p.15 (jr-odekake.net ebook): Kyoto -> Kinosaki Onsen fare ¥2,640 +
//   limited express ¥2,730; Osaka -> Kinosaki Onsen (183.7 km) fare ¥3,410 + ¥2,730. The Osaka-Kinosaki fare
//   ¥3,410 also appears in JR West's 15 Oct 2026 Hanaakari press release. p.14: Kansai Airport -> Kyoto HARUKA
//   fare ¥1,860 + ¥1,730.
//   smartEX reserved-seat price table (smart-ex.jp .../service_fares_reserved.pdf, NOZOMI, regular season):
//   Shin-Osaka -> Okayama ¥6,260, Himeji -> Okayama ¥3,930.
//   Osaka -> Himeji ordinary fare ¥1,460 (JR West Keihanshin fare press PDF, as used on our kansai-area-pass page).
// No Klook price is printed.
const ROUTE = "/guides/transport/kansai-wide-area-pass";
const CHECKED = checkedLabel("2026-12-03");
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_wide/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_wide_map.jpg";
const RULES_BOOK = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KANSAI_AREA = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_ONE_WAY = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KansaiWideAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Kansai WIDE Area Pass"
      title="JR Kansai WIDE Area Pass 2026: Price, Map & Is It Worth It?"
      description="JR Kansai WIDE Area Pass 2026: ¥12,000 for 5 days, shinkansen to Okayama, HARUKA, Kinosaki, Shirahama, Takamatsu. Kansai wide pass map and when it pays."
      h1={<>JR Kansai WIDE Area Pass 2026: <br />Price, Map &amp; Is It Worth It?</>}
      subtitle="The Kansai wide pass in one page: what five days cost, how far the map reaches, which trains count, and the trip where it pays for itself twice over."
      badges={[`Checked ${CHECKED}`, "¥12,000 · 5 days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The JR Kansai WIDE Area Pass costs <strong>¥12,000 for adults and ¥6,000 for children (6–11)</strong> for
            5 consecutive days, at JR West&apos;s own price. It reaches <strong>Okayama by Sanyo Shinkansen</strong>{" "}
            (reserved seats from Shin-Osaka, Nozomi included), <strong>Kinosaki Onsen</strong> and Amanohashidate on the
            Sea of Japan side, <strong>Shirahama</strong> on the Kuroshio, and <strong>Takamatsu</strong> in Shikoku. One
            Shin-Osaka–Okayama return by shinkansen costs ¥12,520 at smartEX prices, so that ride alone covers the pass.
          </p>
          <p className={styles.bodyText}>
            The Tokaido Shinkansen (Kyoto–Shin-Osaka) and the shinkansen west of Okayama are not covered. Buy an exchange
            order from an agency such as Klook and swap it at a JR West station with your passport; Temporary Visitors
            only. JR West&apos;s pass page and map, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: jrKansaiWideAreaPass.url, label: "Check the Kansai WIDE Area Pass on Klook →" }}
      stats={[
        { label: "Adult / child (6–11)", value: "¥12,000 / ¥6,000" },
        { label: "Validity", value: "5 consecutive days" },
        { label: "Shinkansen", value: "Shin-Osaka ⇔ Okayama, reserved (Nozomi OK)" },
        { label: "Furthest points", value: "Okayama, Takamatsu, Kinosaki, Tottori, Shirahama" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy WIDE when the five days include at least one long run out of the Kansai core
          — the shinkansen to Okayama, the KONOTORI to Kinosaki Onsen or the KUROSHIO to Shirahama. For Kyoto, Osaka,
          Nara and Kobe alone, the WEST QR Kansai Area Pass (¥2,700 for one day to ¥6,700 for four) is the right pass.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Kansai WIDE Area Pass in 2026?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥12,000 for an adult and ¥6,000 for a child aged 6–11, for five consecutive days; there is no shorter or
              longer version. Ages are set on the day the exchange order is issued or the pass is bought, and up to two
              children aged 1–5 ride free with each pass holder if they do not take a reserved seat.
            </p>
          ),
          table: {
            head: ["Pass", "Adult (12+)", "Child (6–11)", "Days", "Per day, adult"],
            rows: [["Kansai WIDE Area Pass", "¥12,000", "¥6,000", "5 consecutive", "¥2,400"]],
            note: (
              <>
                Last checked: 2026-12-03. Source: {ext(OFFICIAL, "JR West, Kansai WIDE Area Pass")}. Klook sells the
                pass at its own price; open the listing for your date.
              </>
            ),
          },
          ctas: [
            { href: jrKansaiWideAreaPass.url, label: "Book the Kansai WIDE Area Pass on Klook →" },
            { href: jrHarukaUrl, label: "Only need the airport train? HARUKA tickets →" },
          ],
        },
        {
          label: "Map",
          title: "Where does the Kansai WIDE Area Pass map reach?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              West to Okayama, Kurashiki and Takamatsu, north to Kinosaki Onsen, Amanohashidate and Tottori, south to
              Shirahama and Shingu, and east to Tsuruga and Maibara. JR West&apos;s{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>official Kansai WIDE Area Pass map</a>{" "}
              draws every line; the table below lists the routes and trains on it. Reserve each seat (free) before boarding
              a reserved-only train.
            </p>
          ),
          table: {
            head: ["Route on the map", "Trains", "Covered?"],
            rows: [
              ["Shin-Osaka ⇔ Shin-Kobe ⇔ Himeji ⇔ Okayama", "Sanyo Shinkansen, incl. NOZOMI and MIZUHO", "Yes, reserved seats"],
              ["Kansai Airport ⇔ Tennoji ⇔ Shin-Osaka ⇔ Kyoto", "HARUKA limited express", "Yes, reserved seats"],
              ["Osaka ⇔ Fukuchiyama ⇔ Toyooka ⇔ Kinosaki Onsen", "KONOTORI limited express", "Yes, reserved seats"],
              ["Osaka / Kyoto ⇔ Wakayama ⇔ Shirahama ⇔ Shingu", "KUROSHIO limited express", "Yes, reserved seats"],
              ["Kamigori ⇔ Chizu ⇔ Tottori (Chizu Express)", "SUPER HAKUTO limited express", "Yes, reserved seats"],
              ["Fukuchiyama / Nishi-Maizuru ⇔ Amanohashidate ⇔ Toyooka", "Kyoto Tango Railway (on the map)", "Yes"],
              ["Okayama ⇔ Takamatsu, Okayama ⇔ Uno / Kurashiki", "JR West and JR Shikoku rapid and local trains", "Yes"],
              ["Kyoto, Osaka, Kobe, Nara, Otsu, Maibara, Tsuruga", "JR special rapid, rapid and local trains", "Yes (“A Seat” extra)"],
              ["Shin-Osaka ⇔ Kyoto ⇔ Tokyo", "Tokaido Shinkansen", "No"],
              ["Okayama ⇔ Hiroshima ⇔ Hakata", "Sanyo Shinkansen west of Okayama", "No"],
              ["West Japan JR Bus", "Local routes in the area (Omi-Imazu ⇔ Obama on the map)", "Local only, no expressway buses"],
            ],
            note: (
              <>
                Last checked: 2026-12-03. JR West lists the limited expresses as &ldquo;HARUKA, KUROSHIO, KONOTORI, SUPER
                HAKUTO, etc.&rdquo; Sources: {ext(OFFICIAL, "JR West pass page")}, {ext(MAP, "JR West pass map")}.
              </>
            ),
          },
        },
        {
          label: "Is it worth it?",
          title: "Is the Kansai WIDE Area Pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes on a five-day loop that leaves the Kansai core twice: the same trips bought one by one come to ¥25,860,
              more than twice the ¥12,000 pass. Every single price below is the cheapest official one we could confirm
              (the visitor HARUKA ticket, smartEX on the shinkansen, the local train to Himeji), so the gap is if anything
              larger at the ticket window.
            </p>
          ),
          table: {
            head: ["Day · ride (adult, one way)", "Single ticket", "Source"],
            rows: [
              ["Total for the 5-day loop vs the pass", "¥25,860 vs ¥12,000 — the pass saves ¥13,860", "—"],
              ["Day 1 · Kansai Airport → Kyoto, HARUKA", "¥2,700", "HARUKA One-way Ticket (visitors); regular reserved fare ¥3,590"],
              ["Day 2 · Kyoto → Kinosaki Onsen, limited express", "¥5,370", "Fare ¥2,640 + reserved limited express ¥2,730"],
              ["Day 3 · Kinosaki Onsen → Osaka, KONOTORI", "¥6,140", "Fare ¥3,410 + reserved limited express ¥2,730"],
              ["Day 4 · Osaka → Himeji, JR Special Rapid", "¥1,460", "Ordinary fare"],
              ["Day 4 · Himeji → Okayama, Sanyo Shinkansen", "¥3,930", "smartEX, reserved, Nozomi"],
              ["Day 5 · Okayama → Shin-Osaka, Sanyo Shinkansen", "¥6,260", "smartEX, reserved, Nozomi"],
              ["For comparison: WEST QR Kansai Area Pass, 4 days", "¥6,700", "Covers day 1 and Osaka–Himeji only; no Kinosaki limited express, no shinkansen"],
            ],
            note: (
              <>
                Last checked: 2026-12-03. Regular season, ordinary reserved seats. Sources:{" "}
                {ext(RULES_BOOK, "JR West “きっぷのルール” Dec 2026, fare tables")},{" "}
                {ext(SMARTEX, "smartEX reserved-seat prices (PDF)")}, {ext(HARUKA_ONE_WAY, "JR West HARUKA One-way Ticket")},{" "}
                {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}. Peak-season limited express charges are ¥200–¥400 higher.
              </>
            ),
          },
          ctas: [
            { href: jrKansaiWideAreaPass.url, label: "Book the Kansai WIDE Area Pass on Klook →" },
            { href: kinosakiCrabLunchDayTour.url, label: "Kinosaki Onsen crab-lunch day tour →" },
            { href: amanohashidateIneFullDayTour.url, label: "Amanohashidate & Ine day tour →" },
            { href: klookEsim.url, label: "Klook Japan eSIM for the trip →" },
          ],
        },
        {
          label: "Which pass",
          title: "Kansai Area Pass vs Kansai WIDE Area Pass: which one do I need?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The Kansai Area Pass if you stay in Kyoto, Osaka, Nara, Kobe and Himeji; the Kansai WIDE Area Pass if you
              add Okayama, Kinosaki Onsen, Shirahama or Takamatsu. The Kansai Area Pass has no shinkansen and no limited
              express except the HARUKA. For Hiroshima and Miyajima, the Kansai-Hiroshima Area Pass is the one.
            </p>
          ),
          table: {
            head: ["Pass", "Adult", "Days", "Long-distance trains", "Best for"],
            rows: [
              ["Kansai WIDE Area Pass", "¥12,000", "5", "Shinkansen Shin-Osaka–Okayama; HARUKA, KONOTORI, KUROSHIO, SUPER HAKUTO", "Kansai plus Okayama, Kinosaki, Shirahama, Takamatsu"],
              ["WEST QR Kansai Area Pass", "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700", "1 / 2 / 3 / 4", "HARUKA only; no shinkansen", "Kyoto, Osaka, Nara, Kobe, Himeji"],
              ["Kansai-Hiroshima Area Pass", "¥17,000", "5", "Shinkansen Shin-Osaka–Hiroshima; Miyajima ferry", "Adding Hiroshima and Miyajima"],
              ["Kansai-San'in Area Pass", "¥18,000", "7", "Adds the YAKUMO to Matsue and the San'in coast", "A week out to Tottori and Matsue"],
            ],
            note: (
              <>
                Last checked: 2026-12-03. Sources: {ext(KANSAI_AREA, "JR West WEST QR Kansai Area Pass")},{" "}
                {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")} and the JR-WEST RAIL PASS pages for the other two. Full
                guides: <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>,{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>,{" "}
                <Link href="/guides/transport/kansai-sanin-area-pass" style={linkStyle}>Kansai-San&apos;in Area Pass</Link>.
              </>
            ),
          },
          ctas: [
            { href: jrKansaiWideAreaPass.url, label: "Kansai WIDE Area Pass on Klook →" },
            { href: jrHarukaUrl, label: "HARUKA airport train on Klook →" },
          ],
        },
        {
          label: "Buying",
          title: "How do I buy the Kansai WIDE Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Online before you fly: an agency such as Klook sends an exchange order, which you swap for the pass at a
              JR West station with your passport within three months of issue.
            </p>
          ),
          table: {
            head: ["Where", "What you get", "Then"],
            rows: jrWestBuyRows,
            note: <>Last checked: 2026-12-03. Source: {ext(OFFICIAL, "JR West pass page, “Purchasing a Rail Pass”")}.</>,
          },
          ctas: [{ href: jrKansaiWideAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the Kansai WIDE Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Foreign passport holders entering Japan as Temporary Visitors; Japanese nationals cannot, even with residence
              abroad.
            </p>
          ),
          table: {
            head: ["Rule", "What JR West says"],
            rows: jrWestRuleRows,
            note: <>Last checked: 2026-12-03. Source: {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}.</>,
          },
        },
      ]}
      sameDay={{
        heading: "Day trips the pass gets you to",
        intro: "Guided days at places WIDE reaches from Osaka and Kyoto.",
        tours: [kinosakiCrabLunchDayTour, amanohashidateIneFullDayTour, himejiCastleKokoenGuidedTour, kobeBeefHarbourKitanoDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          The day trips WIDE is built for each have a guide:{" "}
          <Link href="/guides/attractions/kinosaki-onsen-day-trip" style={linkStyle}>Kinosaki Onsen day trip</Link>,{" "}
          <Link href="/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>Amanohashidate and Ine day trip</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/himeji-castle-day-trip" style={linkStyle}>Himeji Castle day trip</Link>. For the
          shorter pass, read our{" "}
          <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link> guide, and the{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>Kansai 5 day itinerary</Link>{" "}
          for a five-day plan the pass can carry. All of JR West in one pass is the{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR West All Area Pass</Link>. Going on
          round Shikoku? The{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" style={linkStyle}>ALL SHIKOKU Rail Pass</Link>{" "}
          covers JR Shikoku and the island&apos;s private lines; its prices change for passes sold from 1 December 2026.
          {" "}In Kobe, <Link href="/guides/attractions/kobe-suma-seaworld-tickets" style={linkStyle}>Kobe Suma Sea World</Link> is ¥2,900–3,700 for adults by season, usually 10:00–18:00.
          {" "}From Himeji, <Link href="/guides/attractions/himeji-central-park-tickets" style={linkStyle}>Himeji Central Park</Link> has a safari and rides; entry is ¥4,200–4,600 for adults by date.
        </p>
      }
      faq={[
        {
          q: "How much is the Kansai WIDE Area Pass?",
          a: `¥12,000 for adults and ¥6,000 for children aged 6 to 11, for 5 consecutive days. JR West's pass page, checked ${CHECKED}.`,
        },
        {
          q: "Is the Kansai WIDE Area Pass worth it?",
          a: "Yes if the five days include a long run: one Shin-Osaka–Okayama shinkansen return is ¥12,520 at smartEX prices, and a loop of Kansai Airport–Kyoto–Kinosaki Onsen–Osaka–Himeji–Okayama–Shin-Osaka is ¥25,860 in single tickets. For Kyoto, Osaka and Nara only, the Kansai Area Pass (¥2,700–¥6,700) is cheaper.",
        },
        {
          q: "Where is the Kansai WIDE Area Pass map?",
          a: "On JR West's Kansai WIDE Area Pass page. The area runs to Okayama, Kurashiki and Takamatsu in the west, Kinosaki Onsen, Amanohashidate and Tottori in the north, Shirahama and Shingu in the south, and Tsuruga in the east.",
        },
        {
          q: "Does the Kansai WIDE Area Pass cover the shinkansen?",
          a: "Only the Sanyo Shinkansen between Shin-Osaka and Okayama, in reserved seats, Nozomi and Mizuho included. The Tokaido Shinkansen (Shin-Osaka to Kyoto and Tokyo) and the Sanyo Shinkansen west of Okayama are not covered, so Hiroshima needs the Kansai-Hiroshima Area Pass.",
        },
        {
          q: "Does the Kansai WIDE Area Pass include the HARUKA from Kansai Airport?",
          a: "Yes. Reserved seats on the HARUKA are listed among the covered limited expresses, so the airport train can be day 1 of the five.",
        },
      ]}
      related={[
        { href: "/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass" },
        { href: "/guides/transport/kansai-thru-pass", title: "Kansai Thru Pass (discontinued) and its replacement" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR Kansai-Hiroshima Area Pass" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "Kansai-San'in Area Pass 2026: Price, Coverage & How to Buy" },
        { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "Kinosaki Onsen Day Trip" },
      ]}
      banner={{
        title: "Five days beyond the Kansai core",
        desc: "Book the exchange order before you fly, then exchange it at a JR West station with your passport.",
        label: "View the Kansai WIDE Area Pass →",
      }}
    />
  );
}
