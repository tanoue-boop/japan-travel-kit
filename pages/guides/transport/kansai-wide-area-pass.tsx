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
  kinosakiHotels,
  kumanoWakayamaHotels,
} from "../../../lib/klook-links";
import Stay22Map from "../../../components/Stay22Map";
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
// Task jtk-20261207-21, re-read 7 Dec 2026 by node fetch: the kansai_wide page still shows 5-day ¥12,000 / ¥6,000,
//   "Take an excursion from Kansai to Okayama, Takamatsu, Kinosaki Onsen, Amanohashidate, Tottori and Shirahama",
//   reserved seats on the Sanyo Shinkansen (Shin-Osaka-Okayama) and on "HARUKA, KUROSHIO, KONOTORI, SUPER HAKUTO, etc.".
//   westqr/kansaiarea: 1-4 days ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (child ¥1,350 / ¥2,350 / ¥2,750 / ¥3,350); HARUKA
//   non-reserved unlimited and an ordinary reserved seat twice; "You cannot use the Shinkansen". The single fares
//   above are the 3 Dec readings (FARES_CHECKED_ISO).
// Task jtk-20261222-R01, re-read 22 Dec 2026 by node fetch:
//   kansai_wide page: still 5-day ¥12,000 / ¥6,000 ("Prices are subject to change"), the same valid / not-valid train
//   lists; "Non-reserved seating is not available on trains with exclusively reserved seats"; for passes with
//   unlimited seat reservations, seats are reserved at a JR ticket office from the 7th booking.
//   "きっぷのルール" Dec 2026 p.14: Osaka -> Kyoto ¥580, Osaka -> Nara ¥840 (まほろば table), Kuroshio table
//   Kyoto -> Shirahama (39.0 + 181.3 km) fare ¥4,070 + reserved limited express ¥2,950. p.15: Osaka -> Himeji ¥1,460;
//   Kyoto -> Amanohashidate (Hashidate, via KTR Miyafuku line) fare ¥2,320 + ¥2,680, incl. KTR Fukuchiyama ->
//   Amanohashidate ¥800 + ¥950.
//   JR Shikoku Yosan line fare table (jr-shikoku.co.jp/01_trainbus/rosen/yosan.pdf): Okayama -> Takamatsu ¥1,660.
//   Title and meta description left as they were: changed twice already (R03 on 3 Dec, W21 on 7 Dec).
const ROUTE = "/guides/transport/kansai-wide-area-pass";
const CHECKED_ISO = "2026-12-22";
const CHECKED = checkedLabel(CHECKED_ISO);
const FARES_CHECKED_ISO = "2026-12-03";
const NEW_FARES_CHECKED_ISO = "2026-12-22";
const RULES_BOOK_P14 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index14.html";
const JRSHIKOKU_YOSAN = "https://www.jr-shikoku.co.jp/01_trainbus/rosen/yosan.pdf";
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
      description="JR Kansai WIDE Area Pass 2026: ¥12,000 adult, ¥6,000 child for 5 days. Station map from Okayama to Kinosaki, Shirahama and Takamatsu, and when it pays."
      h1={<>JR Kansai WIDE Area Pass 2026: <br />Price, Map &amp; Is It Worth It?</>}
      subtitle="The Kansai wide pass in one page: what five days cost, how far the map reaches, which trains count, and the trip where it pays for itself twice over."
      badges={[`Checked ${CHECKED}`, "¥12,000 · 5 days", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The JR Kansai WIDE Area Pass costs <strong>¥12,000 for adults and ¥6,000 for children (6–11)</strong> for{" "}
            <strong>5 consecutive days</strong> at JR West&apos;s own price (checked {CHECKED}); overseas agencies such
            as Klook set their own price for the exchange order. It reaches from Kyoto, Osaka, Kobe and Nara to{" "}
            <strong>Okayama by Sanyo Shinkansen</strong>, <strong>Takamatsu</strong>, <strong>Kinosaki Onsen</strong>,{" "}
            <strong>Amanohashidate</strong>, Tottori and <strong>Shirahama</strong>. It pays for itself with one long
            return trip: Osaka–Kinosaki Onsen is <strong>¥12,280</strong> and Shin-Osaka–Okayama by shinkansen{" "}
            <strong>¥12,520</strong> in single tickets.
          </p>
          <p className={styles.bodyText}>
            The shinkansen part is Shin-Osaka–Okayama only (Nozomi included). The Tokaido Shinkansen (Kyoto–Shin-Osaka)
            and the shinkansen west of Okayama are not covered, and only Temporary Visitors can use it. Buy it online
            before you fly — an exchange order from Klook or another overseas agency, or a booking on JR-WEST ONLINE TRAIN
            RESERVATION — and collect it at a JR West station with your passport.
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
          label: "Which pass",
          title: "Kansai Wide Area Pass vs Kansai Area Pass: which one?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The Kansai Area Pass if every day stays between Kyoto, Osaka, Nara, Kobe and Himeji; the Kansai WIDE Area
              Pass once a day goes to Okayama, Kinosaki Onsen, Amanohashidate, Shirahama or Takamatsu, because the Area
              Pass has no shinkansen and no limited express except the HARUKA.
            </p>
          ),
          table: {
            head: ["", "Price (adult / child)", "Days", "Area", "Shinkansen Shin-Osaka–Okayama", "HARUKA", "Best for"],
            rows: [
              ["Bottom line", "Kansai core only → Kansai Area Pass", "—", "Okayama, Kinosaki, Amanohashidate, Shirahama or Takamatsu on the plan → WIDE", "—", "—", "—"],
              ["Kansai WIDE Area Pass", "¥12,000 / ¥6,000", "5 consecutive", "Kansai plus Okayama, Takamatsu, Kinosaki Onsen, Amanohashidate, Tottori, Shirahama", "Yes, reserved seats (Nozomi included)", "Yes, reserved seats; KUROSHIO, KONOTORI, SUPER HAKUTO too", "Five days with at least one long run out of Kansai"],
              ["WEST QR Kansai Area Pass", "¥2,700 / ¥1,350 (1 day) to ¥6,700 / ¥3,350 (4 days)", "1, 2, 3 or 4", "Kyoto, Osaka, Nara, Kobe, Himeji, Wakayama", "No — “You cannot use the Shinkansen”", "Non-reserved unlimited, reserved seat twice; no other limited express", "1–4 days inside Kansai from Kansai Airport"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. Sources: {ext(OFFICIAL, "JR West, Kansai WIDE Area Pass")},{" "}
                {ext(KANSAI_AREA, "JR West, WEST QR Kansai Area Pass")}. Full guide to the shorter pass:{" "}
                <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>. For Hiroshima
                and Miyajima, the{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>; for
                Matsue and the San&apos;in coast, the{" "}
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
          label: "Price",
          title: "How much is the JR Kansai Wide Area Pass in 2026?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥12,000 for an adult and ¥6,000 for a child aged 6–11, for five consecutive days; there is no shorter or
              longer version, and JR West lists a single price for it. Ages are set on the day the exchange order is issued or the pass is bought, and up to two
              children aged 1–5 ride free with each pass holder if they do not take a reserved seat.
            </p>
          ),
          table: {
            head: ["Pass", "Adult (12+)", "Child (6–11)", "Days", "Per day, adult"],
            rows: [["Kansai WIDE Area Pass", "¥12,000", "¥6,000", "5 consecutive", "¥2,400"]],
            note: (
              <>
                Last checked: {CHECKED_ISO}. Source: {ext(OFFICIAL, "JR West, Kansai WIDE Area Pass")}. Klook sells the
                pass at its own price; open the listing for your date.
              </>
            ),
          },
          ctas: [
            { href: jrKansaiWideAreaPass.url, label: "Book the Kansai WIDE Area Pass on Klook →" },
          ],
        },
        {
          label: "Where you can go",
          title: "Where can you go with the Kansai Wide Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Every station below is inside the pass area, and the pass covers the train named. The last two columns are
              what the same trip costs without the pass: one return to Kinosaki Onsen, Okayama, Shirahama or Takamatsu
              already passes ¥12,000.
            </p>
          ),
          table: {
            head: ["Destination", "From", "Train the pass covers", "One way, single tickets (adult)", "Return"],
            rows: [
              ["Bottom line", "—", "—", "Kinosaki Onsen, Okayama, Shirahama or Takamatsu: one return costs more than the ¥12,000 pass", "—"],
              ["Kyoto", "Osaka", "JR Special Rapid", "¥580", "¥1,160"],
              ["Nara", "Osaka", "JR rapid (Yamatoji Line)", "¥840", "¥1,680"],
              ["Himeji", "Osaka", "JR Special Rapid", "¥1,460", "¥2,920"],
              ["Amanohashidate", "Kyoto", "HASHIDATE limited express (JR to Fukuchiyama, then the Kyoto Tango Railway on the pass map)", "¥2,320 + ¥2,680 = ¥5,000", "¥10,000"],
              ["Kinosaki Onsen", "Osaka", "KONOTORI limited express", "¥3,410 + ¥2,730 = ¥6,140", "¥12,280"],
              ["Okayama", "Shin-Osaka", "Sanyo Shinkansen (Nozomi included)", "¥6,260", "¥12,520"],
              ["Shirahama", "Kyoto", "KUROSHIO limited express", "¥4,070 + ¥2,950 = ¥7,020", "¥14,040"],
              ["Takamatsu", "Shin-Osaka", "Shinkansen to Okayama, then the Marine Liner rapid", "¥6,260 + ¥1,660 = ¥7,920", "¥15,840"],
            ],
            note: (
              <>
                Last checked: {NEW_FARES_CHECKED_ISO} (Kyoto, Nara, Himeji, Amanohashidate, Shirahama, Takamatsu),{" "}
                {FARES_CHECKED_ISO} (Kinosaki Onsen, shinkansen). Fare + reserved limited express charge, regular season;
                shinkansen at smartEX reserved prices. Sources:{" "}
                {ext(RULES_BOOK_P14, "JR West “きっぷのルール” Dec 2026, p.14")},{" "}
                {ext(RULES_BOOK, "p.15")}, {ext(SMARTEX, "smartEX reserved-seat prices (PDF)")},{" "}
                {ext(JRSHIKOKU_YOSAN, "JR Shikoku Yosan Line fare table (PDF)")}, {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}.
              </>
            ),
          },
          ctas: [{ href: jrKansaiWideAreaPass.url, label: "Kansai WIDE Area Pass on Klook →" }],
        },
        {
          label: "Map",
          title: "Which lines does the Kansai Wide Area Pass map cover?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              West to Okayama, Kurashiki and Takamatsu, north to Kinosaki Onsen, Amanohashidate and Tottori, south to
              Shirahama and Shingu, east to Maibara and Tsuruga. The table lists the main stations by area; JR West&apos;s{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>official Kansai WIDE Area Pass map</a> draws every line.
            </p>
          ),
          table: {
            head: ["Area", "Main stations", "Trains the pass covers"],
            rows: [
              ["Kansai core", "Kyoto, Osaka, Shin-Osaka, Kobe (Sannomiya), Nara, Otsu, Himeji", "JR special rapid, rapid and local trains (“A Seat” extra)"],
              ["Kansai Airport", "Kansai Airport, Tennoji, Shin-Osaka, Kyoto", "HARUKA limited express, reserved seats"],
              ["West: Okayama", "Shin-Osaka, Shin-Kobe, Himeji, Okayama", "Sanyo Shinkansen incl. NOZOMI and MIZUHO, reserved seats"],
              ["West: Kurashiki and Shikoku", "Okayama, Kurashiki, Uno, Takamatsu", "JR West and JR Shikoku rapid and local trains"],
              ["North: Kinosaki", "Osaka, Fukuchiyama, Toyooka, Kinosaki Onsen", "KONOTORI limited express, reserved seats"],
              ["North: Amanohashidate", "Fukuchiyama, Nishi-Maizuru, Miyazu, Amanohashidate, Toyooka", "Kyoto Tango Railway (on JR West's map)"],
              ["North: Tottori", "Kamigori, Chizu, Tottori", "SUPER HAKUTO limited express via the Chizu Express, reserved seats"],
              ["South: Shirahama", "Tennoji, Wakayama, Shirahama, Shingu", "KUROSHIO limited express, reserved seats"],
              ["East", "Maibara, Omi-Imazu, Tsuruga, Obama", "JR local trains; West Japan JR Bus local route Omi-Imazu ⇔ Obama"],
              ["Not covered", "Kyoto ⇔ Shin-Osaka ⇔ Tokyo; Okayama ⇔ Hiroshima ⇔ Hakata", "Tokaido Shinkansen; Sanyo Shinkansen west of Okayama; expressway buses"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} (pass page), map read {FARES_CHECKED_ISO}. Osaka Metro, Kintetsu, Hankyu,
                Keihan and Nankai are not on the map and need their own tickets. JR West lists the limited
                expresses as &ldquo;HARUKA, KUROSHIO, KONOTORI, SUPER HAKUTO, etc.&rdquo; Reserve each seat (free) before
                boarding a reserved-only train. Sources: {ext(OFFICIAL, "JR West pass page")}, {ext(MAP, "JR West pass map")}.
              </>
            ),
          },
        },
        {
          label: "Shinkansen",
          title: "Can you ride the shinkansen with the Kansai Wide Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, but only the Sanyo Shinkansen between Shin-Osaka and Okayama, Nozomi and Mizuho included. Kyoto to
              Shin-Osaka is the Tokaido Shinkansen, which the pass does not cover; the JR Special Rapid on the same route is
              covered.
            </p>
          ),
          table: {
            head: ["Train", "With the Kansai Wide Area Pass"],
            rows: [
              ["Bottom line", "Shinkansen Shin-Osaka ⇔ Okayama only; limited expresses and rapid trains in the area are covered"],
              ["Sanyo Shinkansen Shin-Osaka ⇔ Shin-Kobe ⇔ Himeji ⇔ Okayama", "Yes — reserved or non-reserved ordinary seats; NOZOMI and MIZUHO included"],
              ["Tokaido Shinkansen (Kyoto, Nagoya, Tokyo ⇔ Shin-Osaka)", "No"],
              ["Sanyo Shinkansen Okayama ⇔ Hiroshima ⇔ Hakata", "No — the Kansai-Hiroshima Area Pass covers it"],
              ["Limited expresses: HARUKA, KUROSHIO, KONOTORI, SUPER HAKUTO, etc.", "Yes — reserved seats included; reserve each seat before boarding"],
              ["Trains with reserved seats only", "Reserve first; non-reserved use is not possible on them"],
              ["Special Rapid, Rapid and Local (JR West and JR Shikoku, incl. the Marine Liner)", "Yes; the “A Seat” on Special Rapid trains costs extra"],
              ["Expressway buses", "No; West Japan JR Bus local routes in the area only"],
              ["Seat reservations", "Unlimited; from the 7th booking, at a JR ticket office"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}. Sources: {ext(OFFICIAL, "JR West Kansai WIDE Area Pass, valid trains")},{" "}
                {ext(MAP, "JR West pass map")}. Hiroshima and Miyajima:{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>.
              </>
            ),
          },
        },
        {
          label: "Is it worth it?",
          title: "Is the Kansai Wide Area Pass worth it for 5 days?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Only when the five days include a long run: a Kinosaki Onsen return alone just covers it, an Okayama and
              Himeji day alone does not, and a five-day loop doing both costs more than twice the pass in single tickets.
            </p>
          ),
          table: {
            head: ["Itinerary (adult, one-way tickets added up)", "Single tickets", "Pass ¥12,000"],
            rows: [
              ["Bottom line", "One long return (Kinosaki Onsen, Okayama, Shirahama or Takamatsu) or a loop through two of them", "Pass wins; Kansai core plus Himeji only → it does not"],
              ["1 · Osaka → Kinosaki Onsen → Osaka, KONOTORI both ways", "¥6,140 + ¥6,140 = ¥12,280", "Pass saves ¥280"],
              ["2 · Shin-Osaka → Okayama (shinkansen) → Himeji (shinkansen) → Osaka (JR Special Rapid)", "¥6,260 + ¥3,930 + ¥1,460 = ¥11,650", "Singles ¥350 cheaper"],
              ["3 · 5-day loop: Kansai Airport → Kyoto (HARUKA) → Kinosaki Onsen → Osaka → Himeji → Okayama → Shin-Osaka", "¥2,700 + ¥5,370 + ¥6,140 + ¥1,460 + ¥3,930 + ¥6,260 = ¥25,860", "Pass saves ¥13,860"],
              ["Fares used", "Kyoto → Kinosaki Onsen ¥2,640 + limited express ¥2,730; Osaka ⇔ Kinosaki Onsen ¥3,410 + ¥2,730; Osaka ⇔ Himeji ¥1,460", "Shinkansen at smartEX reserved prices (Shin-Osaka ⇔ Okayama ¥6,260, Himeji ⇔ Okayama ¥3,930); HARUKA One-way Ticket ¥2,700"],
            ],
            note: (
              <>
                Last checked: {FARES_CHECKED_ISO} for fares, {CHECKED_ISO} for the pass price. Regular season, ordinary
                reserved seats; peak-season limited express charges are ¥200–¥400 higher. Sources:{" "}
                {ext(RULES_BOOK, "JR West “きっぷのルール” Dec 2026, fare tables")},{" "}
                {ext(SMARTEX, "smartEX reserved-seat prices (PDF)")}, {ext(HARUKA_ONE_WAY, "JR West HARUKA One-way Ticket")},{" "}
                {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}.
              </>
            ),
          },
          ctas: [
            { href: jrHarukaUrl, label: "Day 1 from Kansai Airport: HARUKA tickets on Klook →" },
            { href: jrKansaiWideAreaPass.url, label: "Book the Kansai WIDE Area Pass on Klook →" },
            { href: kinosakiCrabLunchDayTour.url, label: "Kinosaki Onsen crab-lunch day tour →" },
            { href: amanohashidateIneFullDayTour.url, label: "Amanohashidate & Ine day tour →" },
            { href: klookEsim.url, label: "Klook Japan eSIM for the trip →" },
          ],
        },
        {
          label: "Where to stay",
          title: "Where should you stay on a Kansai Wide Area Pass trip?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              One night at the far end of the longest run: Kinosaki Onsen, Amanohashidate or Shirahama. The pass covers the
              ride out and back, so the night costs you a hotel rather than a pass day, and the long return is no longer
              crammed into one day.
            </p>
          ),
          table: {
            head: ["Overnight", "Train from Osaka or Kyoto on the pass", "One way without the pass (adult)"],
            rows: [
              ["Bottom line", "Pick the place your five days already visit", "The pass pays the ride both ways"],
              ["Kinosaki Onsen", "KONOTORI from Osaka", "¥6,140"],
              ["Amanohashidate", "HASHIDATE from Kyoto", "¥5,000"],
              ["Shirahama Onsen", "KUROSHIO from Kyoto or Shin-Osaka", "¥7,020 from Kyoto"],
            ],
            note: (
              <>
                Last checked: {NEW_FARES_CHECKED_ISO} (Amanohashidate, Shirahama), {FARES_CHECKED_ISO} (Kinosaki Onsen).
                Sources: {ext(RULES_BOOK_P14, "JR West “きっぷのルール” Dec 2026, p.14")}, {ext(RULES_BOOK, "p.15")}.
              </>
            ),
          },
          afterTable: (
            <>
              <Stay22Map place="kinosaki" />
              <Stay22Map place="amanohashidate" />
              <Stay22Map place="shirahama" />
            </>
          ),
          ctas: [
            { href: kinosakiHotels.url, label: "Kinosaki Onsen ryokan on Klook →" },
            { href: kumanoWakayamaHotels.url, label: "Shirahama and Wakayama hotels on Klook →" },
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
            note: <>Last checked: {CHECKED_ISO}. Source: {ext(OFFICIAL, "JR West pass page, “Purchasing a Rail Pass”")}.</>,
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
            note: <>Last checked: {CHECKED_ISO}. Source: {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}.</>,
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
          for a five-day plan the pass can carry. From the airport, the pass covers the HARUKA side of{" "}
          <Link href="/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA vs Nankai Rapi:t</Link> and{" "}
          <Link href="/guides/transport/kansai-airport-to-kyoto" style={linkStyle}>Kansai Airport to Kyoto</Link>; for a
          three days in the two cities only, the{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" style={linkStyle}>Osaka and Kyoto 3-day itinerary</Link>{" "}
          stays inside the Kansai core. Nara alone does not need WIDE: an{" "}
          <Link href="/guides/attractions/nara-day-trip" style={linkStyle}>Osaka to Nara day trip</Link> is ¥840
          each way on the JR Yamatoji Rapid, or ¥680 on Kintetsu from Namba. All of JR West in one pass is the{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR West All Area Pass</Link>. Going on
          round Shikoku? The{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" style={linkStyle}>ALL SHIKOKU Rail Pass</Link>{" "}
          covers JR Shikoku and the island&apos;s private lines from Kojima south: ¥15,000 for 3 days or ¥23,000 for
          7 since 1 December 2026, reserved seats included.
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
          q: "Is the Kansai Wide Area Pass worth it for 5 days?",
          a: "Yes if the five days include a long run: a Kinosaki Onsen return from Osaka is ¥12,280 in single tickets, one Shin-Osaka–Okayama shinkansen return is ¥12,520 at smartEX prices, and a loop of Kansai Airport–Kyoto–Kinosaki Onsen–Osaka–Himeji–Okayama–Shin-Osaka is ¥25,860 in single tickets. For Kyoto, Osaka and Nara only, the Kansai Area Pass (¥2,700–¥6,700) is cheaper.",
        },
        {
          q: "Where can you go with the Kansai Wide Area Pass?",
          a: "West to Okayama, Kurashiki and Takamatsu, north to Kinosaki Onsen, Amanohashidate and Tottori, south to Shirahama and Shingu, and east to Tsuruga, plus all JR in Kyoto, Osaka, Kobe and Nara. Without the pass, one way is ¥6,140 Osaka–Kinosaki Onsen, ¥5,000 Kyoto–Amanohashidate, ¥7,020 Kyoto–Shirahama and ¥7,920 Shin-Osaka–Takamatsu. JR West's pass page has the official map. Osaka Metro, Kintetsu, Hankyu, Keihan and Nankai are not included.",
        },
        {
          q: "Does the Kansai WIDE Area Pass cover the shinkansen?",
          a: "Only the Sanyo Shinkansen between Shin-Osaka and Okayama, reserved or non-reserved ordinary seats, Nozomi and Mizuho included. The Tokaido Shinkansen (Shin-Osaka to Kyoto and Tokyo) and the Sanyo Shinkansen west of Okayama are not covered, so Hiroshima needs the Kansai-Hiroshima Area Pass.",
        },
        {
          q: "Kansai Wide Area Pass or Kansai Area Pass: which one?",
          a: "The Kansai Area Pass (¥2,700 for 1 day to ¥6,700 for 4 days) if every day stays in Kyoto, Osaka, Nara, Kobe and Himeji; it has no shinkansen and no limited express except the HARUKA. The Kansai Wide Area Pass (¥12,000, 5 days) once a day goes to Okayama, Kinosaki Onsen, Amanohashidate, Shirahama or Takamatsu. Both include the HARUKA from Kansai Airport.",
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
