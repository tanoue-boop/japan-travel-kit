import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  furanoBieiWinterDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  sapporoFuranoAreaPass,
} from "../../../lib/klook-links";
import { furanoSkiBusLiftTicket } from "../../../lib/klook-links-a35";
import { furanoBieiWinterIlluminationTour } from "../../../lib/klook-links-winter-hokkaido";
import { furanoHotelsUrl, furanoResortShuttleBus } from "../../../lib/klook-links-hokkaido-winter-2";

/**
 * Sapporo to Furano, added 9 Dec 2026 (task jtk-20261209-02).
 *
 * The transport page for the Sapporo → Furano leg: JR by way of Takikawa or Asahikawa, Chuo
 * Bus's Kosoku Furano express bus, and the winter ski buses. Split from furano-biei-tour (which
 * coach tour to book), furano-lift-ticket (what a ski day costs) and sapporo-furano-area-pass
 * (whether the 4-day pass pays): this page answers "how do I get there".
 *
 * Read on 9 Dec 2026 (node fetch unless noted):
 *   chuo-bus.co.jp/highway/?t=173&ope=list&o=1 — 高速ふらの号: Sapporo Ekimae 8:50, 10:40, 12:10,
 *     13:40, 14:50, 17:10, 18:40 (7 a day); 8:50 → Furano Ekimae 11:27 (2 h 37 min); "about 2 h
 *     55 min" for the full route; ¥2,700 one way, ¥5,100 return; pay when you get off, IC cards
 *     accepted; toilet, 4-row reclining seats, free Wi-Fi; large bags in the trunk. No booking
 *     step on the page.
 *   jrhokkaido.co.jp/global/english/ticket/regular/ — Sapporo–Asahikawa Lilac / Kamui ¥5,440
 *     (reserved), Asahikawa–Furano local ¥1,380, Sapporo–Furano "Furano Lavender Express (Summer
 *     only)" ¥5,440.
 *   jrhokkaido.co.jp/global/english/travel/furanobiei/ — "A regular ticket for a round trip
 *     between Sapporo and Furano (via Asahikawa) costs 13,520 yen"; Sapporo-Furano Area Pass
 *     ¥11,000, 4 days.
 *   jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html (JR's winter route) —
 *     Sapporo 10:00 Lilac 11 → Asahikawa 11:25 / 11:33 local → Naka-Furano 12:34; Naka-Furano
 *     14:45 → Furano 14:56; Furano 15:38 Lavender-Bus → Shin Furano Prince Hotel 15:55; back:
 *     Furano 11:20 local → Takikawa 12:18 / 12:32 Lilac 20 → Sapporo 13:25 (2 h 05 min).
 *   jrhokkaido.co.jp/fare/pdf/02.pdf (pdfjs) — Sapporo–Takikawa fare ¥2,020 + reserved limited
 *     express ¥1,680 = ¥3,700.
 *   jrhokkaido.co.jp/global/english/ticket/railpass/ — Hokkaido Rail Pass 5 days ¥22,000.
 * Derived, and labelled "about" on the page: the via-Takikawa fare. JR Hokkaido prints no
 * single Sapporo–Furano price via Takikawa. The Lavender Express takes that route and costs
 * ¥5,440 = fare ¥3,080 + ¥2,360 limited express (101–150 km); with the limited express only
 * to Takikawa (¥1,680) the ticket is ¥3,080 + ¥1,680 = ¥4,760.
 * Carried (checked 9 Dec on new-chitose-airport-to-sapporo): Hokkaido Resort Liner from New
 * Chitose ¥6,000 to Furano, daily 1 Dec 2026 – 30 Mar 2027. Furano Ski Resort 1-day ¥9,000
 * (furano-lift-ticket, 28 Nov). Coach tours 10–11.6 hours (furano-biei-tour).
 * snowtomamu.jp/bus_26w/ — Powder Belt Liner Furano ⇔ Tomamu ¥5,500, 2 Dec 2026 – 30 Mar 2027.
 * No Klook price.
 * 15 Dec 2026 (task jtk-20261215-R01): Chuo Bus's winter timetable (updated 11 Dec) re-read —
 *   Sapporo Ekimae 8:50, 10:40, 12:50, 13:50, 15:10, 17:20 (6 a day); every bus 3 h 00 to
 *   Furano Ekimae (8:50 → 11:50); "about 2 h 55 min"; fares unchanged (¥2,700 / ¥5,100 return).
 */
const ROUTE = "/guides/transport/sapporo-to-furano";
const CHECKED = checkedLabel("2026-12-09");
const BUS_CHECKED = checkedLabel("2026-12-15");
const BUS_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_WINTER_ROUTE_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html";
const JRH_FARE_PDF = "https://www.jrhokkaido.co.jp/fare/pdf/02.pdf";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const TOMAMU_BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function SapporoToFuranoPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Sapporo to Furano"
      // 51 characters; the brand does not fit inside 60.
      title="Sapporo to Furano: Bus, JR & Winter Tours (2026-27)"
      description="Sapporo to Furano by JR (about 2 h via Takikawa) or the Chuo Bus Furano express (3 h, ¥2,700, 6 a day in winter), plus winter ski buses and day tours."
      h1={<>Sapporo to Furano: <br />Bus, JR &amp; Winter Tours (2026-27)</>}
      subtitle="Every way from Sapporo to Furano in winter — the train by Takikawa or Asahikawa, the highway bus, the ski buses and the day tours — with the operators' own times and fares."
      badges={[`Checked ${CHECKED}`, "Bus ¥2,700 · 3 h", "JR about 2 h"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            From <strong>Sapporo to Furano</strong>, JR takes <strong>about 2 hours via Takikawa</strong> (limited
            express Lilac or Kamui to Takikawa, then the local train; about ¥4,760 with a reserved seat) or about 2 hours
            45 minutes via Asahikawa (¥6,760, half of JR Hokkaido&apos;s ¥13,520 return). Chuo Bus&apos;s{" "}
            <strong>Kosoku Furano express bus</strong> leaves Sapporo Station 6 times a day on the winter timetable and reaches Furano Station in{" "}
            <strong>3 hours for ¥2,700</strong>, with no booking: you pay when you get off.
          </p>
          <p className={styles.bodyText}>
            In winter the summer-only Furano Lavender Express does not run, and skiers have direct buses instead: the
            booked Hokkaido Resort Liner from New Chitose Airport to Furano (¥6,000, daily 1 December 2026 – 30 March
            2027) and ski buses from Sapporo hotels with the lift ticket included. Operators&apos; figures, checked{" "}
            {CHECKED}.
          </p>
        </>
      }
      main={{ href: furanoResortShuttleBus.url, label: "Sapporo / airport → Furano ski bus on Klook →" }}
      stats={[
        { label: "Cheapest", value: "Highway bus, ¥2,700, 3 h" },
        { label: "Fastest", value: "JR via Takikawa, about 2 h" },
        { label: "Rail pass", value: "Area Pass ¥11,000 / 4 days" },
        { label: "Skiers, from the airport", value: "Resort Liner ¥6,000" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> take the highway bus unless you hold a JR pass — it is less than half the JR fare
          and about an hour slower. With the Sapporo-Furano Area Pass or the Hokkaido Rail Pass, take JR via
          Takikawa. With skis, book the ski bus that stops at the resort hotels.
        </>
      }
      sections={[
        {
          label: "Compare",
          title: "How do you get from Sapporo to Furano?",
          stay22: "furano",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>By the Chuo Bus express for the lowest fare, or by JR via Takikawa for the shortest time.</strong>{" "}
              The bus is ¥2,700 with no change; JR is about 2 hours with one change and costs more unless a rail pass
              covers it. Both run all winter.
            </p>
          ),
          table: {
            head: ["Way", "Time", "Fare (adult, one way)", "Frequency", "Winter"],
            rows: [
              ["Verdict", "Fastest → JR via Takikawa (about 2 h)", "Cheapest → highway bus (¥2,700)", "Most departures → bus (6 a day)", "Lavender Express is summer only"],
              ["Chuo Bus Kosoku Furano (Sapporo Station → Furano Station)", "3 h (8:50 → 11:50, winter timetable from 11 Dec)", "¥2,700 (¥5,100 return); pay on exit, IC card OK", "6 a day, 8:50–17:20", "Runs; no booking"],
              ["JR via Takikawa: Lilac / Kamui + Nemuro Line local", "About 2 h (JR's winter route: Furano 11:20 → Sapporo 13:25)", "About ¥4,760 (fare ¥3,080 + reserved seat to Takikawa ¥1,680)", "Set by the local train; check the JR timetable", "Runs"],
              ["JR via Asahikawa: Lilac / Kamui + Furano Line local", "About 2 h 45 min (Sapporo 10:00 → Asahikawa 11:25 → local)", "¥6,760 (JR Hokkaido: ¥13,520 return)", "Set by the local train; check the JR timetable", "Runs"],
              ["Furano Lavender Express (direct)", "About 2 h", "¥5,440", "Seasonal", "Does not run: summer only"],
              ["Hokkaido Resort Liner (New Chitose Airport → Furano)", "Booked ski bus to the resort hotels", "¥6,000", "Daily, 1 Dec 2026 – 30 Mar 2027", "Winter only"],
            ],
            note: (
              <>
                Last checked: 2026-12-09 (bus: 2026-12-15). {src(BUS_URL, "Chuo Bus, Kosoku Furano timetable and fares")};{" "}
                {src(JRH_FARE_URL, "JR Hokkaido, price list for major routes")};{" "}
                {src(JRH_FURANO_URL, "JR Hokkaido, Furano & Biei (¥13,520 return via Asahikawa)")};{" "}
                {src(JRH_WINTER_ROUTE_URL, "JR Hokkaido, winter route to Furano")};{" "}
                {src(JRH_FARE_PDF, "JR Hokkaido, fares and limited express charges (PDF)")}. JR Hokkaido prints no single
                via-Takikawa price: ¥3,080 is the Sapporo–Furano fare inside the Lavender Express price (¥5,440 less its
                ¥2,360 limited express charge), and ¥1,680 is the reserved limited express charge to Takikawa.
              </>
            ),
          },
          ctas: [
            { href: furanoResortShuttleBus.url, label: "Furano ski resort shuttle bus →" },
            { href: sapporoFuranoAreaPass.url, label: "Sapporo-Furano Area Pass (4 days) →" },
            { href: klookEsim.url, label: "Japan eSIM for the bus and train apps →" },
          ],
        },
        {
          label: "Bus",
          title: "Is there a direct bus from Sapporo to Furano?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes — Chuo Bus&apos;s Kosoku Furano, 6 times a day from Sapporo Station.</strong> On the winter timetable (from 11 December) the 8:50
              reaches Furano Station at 11:50 by way of Akabira and Ashibetsu; the last bus leaves at 17:20. There is
              nothing to book: board at the Sapporo Station stop, pay ¥2,700 (or tap an IC card) when you get off. The
              bus has a toilet and free Wi-Fi, and large bags go in the trunk. For a ski hotel rather than the town,
              the booked ski buses stop at the resort.
            </p>
          ),
          table: {
            head: ["Bus", "From", "To", "Fare", "Booking"],
            rows: [
              ["Answer: Kosoku Furano is the one with no booking", "Sapporo Station, 6 a day", "Furano Station, 3 h", "¥2,700", "None; pay on exit"],
              ["Hokkaido Resort Liner", "New Chitose Airport", "Furano ski hotels", "¥6,000", "Booked; daily 1 Dec – 30 Mar"],
              ["Powder Belt Liner", "Tomamu", "New Furano Prince Hotel / Furano", "¥5,500", "Booked; daily 2 Dec – 30 Mar"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(BUS_URL, "Chuo Bus, Kosoku Furano")};{" "}
                {src(TOMAMU_BUS_URL, "Hoshino Resorts Tomamu, 2026-27 winter Resort Liner")}. Resort Liner airport fare
                from our <Link href="/guides/transport/new-chitose-airport-to-sapporo" style={{ color: "var(--text-muted)" }}>New Chitose Airport guide</Link>, re-read the same day.
              </>
            ),
          },
          ctas: [
            { href: furanoResortShuttleBus.url, label: "Book the Furano ski shuttle →" },
            { href: furanoSkiBusLiftTicket.url, label: "Sapporo ⇔ Furano ski bus + lift ticket →" },
          ],
        },
        {
          label: "Rail passes",
          title: "Can you use the JR Hokkaido Pass to Furano?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes — both JR Hokkaido passes cover the train to Furano by either route, but not the bus.</strong>{" "}
              The 4-day Sapporo-Furano Area Pass (¥11,000 bought ahead) is cheaper than one return via Asahikawa
              (¥13,520) and also covers the airport train; the Hokkaido Rail Pass (5 days ¥22,000) pays only if the same
              days go further, to Hakodate or eastern Hokkaido. Tomamu is outside the Area Pass. The break-even table, the exchange counters and the bus alternatives are on our{" "}
              <Link href="/guides/transport/sapporo-furano-area-pass" style={linkStyle}>Sapporo-Furano Area Pass</Link>{" "}
              page,
              and the <Link href="/guides/transport/hokkaido-rail-pass" style={linkStyle}>JR Hokkaido Rail Pass</Link> page
              (¥22,000 for 5 days, worth it once a Sapporo–Hakodate return is added).
            </p>
          ),
          table: {
            head: ["Ticket", "Price (adult)", "Covers Sapporo → Furano?"],
            rows: [
              ["Answer: Sapporo-Furano Area Pass, 4 days", "¥11,000 ahead / ¥12,000 at a station", "Yes, JR both routes; not the bus"],
              ["Hokkaido Rail Pass, 5 days", "¥22,000", "Yes, JR both routes; not the bus"],
              ["Single JR ticket via Asahikawa", "¥6,760 (¥13,520 return)", "—"],
              ["Highway bus", "¥2,700", "No pass needed"],
            ],
            note: (
              <>
                Last checked: 2026-12-09. {src(JRH_PASS_URL, "JR Hokkaido, rail passes")};{" "}
                {src(JRH_FURANO_URL, "JR Hokkaido, Furano & Biei")}.
              </>
            ),
          },
          ctas: [
            { href: sapporoFuranoAreaPass.url, label: "Sapporo-Furano Area Pass →" },
            { href: jrHokkaidoRailPass.url, label: "Hokkaido Rail Pass →" },
          ],
        },
        {
          label: "Day trip",
          title: "Furano day trip from Sapporo in winter — tour or self-guided?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>A coach tour if you want Biei&apos;s Blue Pond light-up and Furano in one day; the train if Furano
              alone is enough.</strong> The coach tours on our{" "}
              <Link href="/guides/attractions/furano-biei-tour" style={linkStyle}>Furano and Biei tour guide</Link> take
              about 10 to 11.6 hours with about 2.5 hours on the road each way, and handle the snow driving. By JR, JR
              Hokkaido&apos;s own winter route reaches Naka-Furano (Farm Tomita) at 12:34 and Furano at 14:56, then the
              Lavender-Bus to Ningle Terrace at the New Furano Prince Hotel (17 minutes) — JR plans it with a night in
              Furano. A skier&apos;s day is the ski bus with the lift ticket; the ticket alone is ¥9,000 (see{" "}
              <Link href="/guides/attractions/furano-lift-ticket" style={linkStyle}>Furano lift ticket prices</Link>).
            </p>
          ),
          table: {
            head: ["Plan", "Time", "Best for"],
            rows: [
              ["Answer: coach tour for Furano + Biei in one day", "About 10–11.6 h, back around 20:30 on light-up tours", "Blue Pond light-up, no driving on snow"],
              ["Self-guided by JR (JR Hokkaido's winter route)", "Sapporo 10:00 → Naka-Furano 12:34 → Furano 14:56", "Farm Tomita and Ningle Terrace, with a night in Furano"],
              ["Ski bus with lift ticket", "Round trip from Sapporo", "A ski day at Furano Ski Resort"],
            ],
            note: (
              <>
                Last checked: 2026-12-09. {src(JRH_WINTER_ROUTE_URL, "JR Hokkaido, winter route to Furano")}. Tour hours
                are from the Klook listings compared in our Furano and Biei tour guide.
              </>
            ),
          },
          ctas: [
            { href: furanoBieiWinterIlluminationTour.url, label: "Furano & Biei winter illumination tour →" },
            { href: furanoBieiWinterDayTour.url, label: "Furano & Biei winter day tour →" },
            { href: furanoHotelsUrl, label: "Furano hotels →" },
          ],
        },
      ]}
      sameDay={{
        heading: "Book with the Furano leg",
        intro: "The ski bus, a winter tour, the pass and the bed — the parts of a Furano trip that sell out first in January and February.",
        tours: [furanoSkiBusLiftTicket, furanoBieiWinterIlluminationTour, jrHokkaidoRailPass],
      }}
      links={
        <p className={styles.bodyText}>
          Planning more of Hokkaido? The{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>Sapporo 3 day itinerary</Link>{" "}
          has an Asahiyama Zoo and Biei day on the same line, and the{" "}
          <Link href="/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>Hokkaido 7 day itinerary</Link>{" "}
          spends nights in Furano on its inland leg. Landing
          first? <Link href="/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>New Chitose Airport to Sapporo</Link>{" "}
          is 37 minutes on the Rapid Airport. From Furano, Tomamu and its{" "}
          <Link href="/guides/attractions/tomamu-ice-village" style={linkStyle}>Ice Village</Link> are on the Powder Belt
          Liner (¥5,500).
        </p>
      }
      faq={[
        {
          q: "How do you get from Sapporo to Furano?",
          a: `By Chuo Bus's Kosoku Furano express bus from Sapporo Station (6 a day in winter, 3 hours, ¥2,700, no booking) or by JR: about 2 hours via Takikawa (limited express to Takikawa, then the local; about ¥4,760) or about 2 hours 45 minutes via Asahikawa (¥6,760). Checked ${BUS_CHECKED}.`,
        },
        {
          q: "Is there a direct bus from Sapporo to Furano?",
          a: "Yes. The Kosoku Furano runs from Sapporo Station to Furano Station 6 times a day between 8:50 and 17:20 on the winter timetable (from 11 December), in 3 hours for ¥2,700. You pay when you get off or tap an IC card; there is no reservation. In winter, booked ski buses also run to the Furano resort hotels, including the Hokkaido Resort Liner from New Chitose Airport (¥6,000).",
        },
        {
          q: "Can you use the JR Hokkaido Pass to Furano?",
          a: "Yes. The Sapporo-Furano Area Pass (¥11,000 for 4 days bought ahead) and the Hokkaido Rail Pass (¥22,000 for 5 days) both cover JR to Furano via Takikawa or Asahikawa. Neither covers the Chuo Bus. One JR return via Asahikawa is ¥13,520, so the Area Pass pays on that trip alone.",
        },
        {
          q: "Does the Furano Lavender Express run in winter?",
          a: "No. JR Hokkaido lists the direct Furano Lavender Express (¥5,440) as summer only. From December to March, JR goes via Takikawa or Asahikawa with one change.",
        },
        {
          q: "Is a Furano day trip from Sapporo worth it in winter?",
          a: "Yes, if it is a coach tour or a ski day. Coach tours take about 10–11.6 hours and add Biei's Blue Pond light-up; the ski bus comes with the lift ticket. By train, JR Hokkaido's own winter route plans a night in Furano.",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-furano-area-pass", title: "JR Sapporo-Furano Area Pass 2026: ¥11,000, 4 Days, Worth It?" },
        { href: "/guides/attractions/furano-biei-tour", title: "Furano and Biei Tour" },
        { href: "/guides/attractions/furano-lift-ticket", title: "Furano Lift Ticket Prices 2026-27: Day Pass, Night & Bus" },
        { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass" },
        { href: "/guides/attractions/tomamu-ice-village", title: "Tomamu Ice Village 2026-27: Dates, Hours & How to Get There" },
      ]}
      banner={{
        title: "Sapporo to Furano in winter",
        desc: "The ski bus to the resort hotels, or the highway bus to town with no booking.",
        label: "View the Furano ski shuttle →",
      }}
    />
  );
}
