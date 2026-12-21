import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import Stay22Map from "../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { klookEsim, sapporoFuranoAreaPass, furanoBieiBluePondDayTour, furanoBieiIlluminationTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../lib/klook-links";
import { furanoHotelsUrl } from "../../../lib/klook-links-hokkaido-winter-2";
import { JRH_PASS_URL } from "../../../lib/jrhokkaido-pass-facts";

// Task jtk-20261127-A35. Every figure is from JR Hokkaido's rail-pass page, read by
// node fetch on 27 Nov 2026 (JRH_PASS_URL): prices, the 4-day validity, the area
// (New Chitose Airport, Sapporo, Otaru, Furano, Biei, Asahikawa; Tomamu excluded),
// and JR Hokkaido's own example of ¥13,520 for a Sapporo–Furano return via Asahikawa.
// 2 Dec 2026 (task jtk-20261202-C01, CTR): the rail-pass page re-read (unchanged; "Sales period
// Throughout the year"), and the English regular-fare page for the airport fare (¥1,230). The
// Furano Lavender Express is "Summer only" on that price list, which is why the winter return is
// the via-Asahikawa example. Title was "Sapporo-Furano Area Pass 2026: Price, Area & Is It Worth It?".
// 15 Dec 2026 (task jtk-20261215-R01, rank): all re-read by node fetch.
//   railpass/index.html — ¥11,000 / ¥5,500 pre-purchase, ¥12,000 / ¥6,000 at a station; 4 days; sold
//     all year; "Tomamu and ROYCE'Town are not included"; not JR Hokkaido Bus, streetcar or subway;
//     exchange and purchase "only at New Chitose Airport, Sapporo and Asahikawa Stations"; passport-
//     reader machines at Sapporo (5:30–23:50, 3 machines) and New Chitose Airport (7:00–22:00);
//     exchange order valid 3 months (e-ticket 90 days); Green car needs the charges.
//   pdf/e-railpass-station.pdf (pdfjs) — JR Information Desk 8:30–19:00 at New Chitose Airport and
//     Sapporo; Asahikawa 9:30–17:30.
//   ticket/regular/ — Sapporo–Asahikawa ¥5,440, Asahikawa–Biei ¥680, Asahikawa–Furano ¥1,380,
//     airport ¥1,230 (¥2,230 reserved), Sapporo–Otaru ¥800 (¥1,800 reserved); Lavender Express
//     "Summer only".
//   travel/furanobiei/ — ¥13,520 return via Asahikawa; travel/model/furano.html — JR's 4-day plan
//     ¥29,270 at normal fares, "You can save ¥18,270"; local buses not covered.
//   chuo-bus.co.jp highway t=170 (Kosoku Asahikawa) ¥2,500 / ¥4,700 return, about 2 h 05 summer,
//     2 h 25 winter; t=173 (Kosoku Furano, winter timetable updated 11 Dec) ¥2,700 / ¥5,100, 6 a
//     day, 3 h to Furano Station.
// Other sites quote ¥10,000 / ¥11,000 or ¥11,000 / ¥12,000; JR Hokkaido's own page is the one used.
// No S-Kippu row: JR Hokkaido's English fare and pass pages list no S-Kippu for this route.
const ROUTE = "/guides/transport/sapporo-furano-area-pass";
const CHECKED = checkedLabel("2026-12-15");
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/furano.html";
const JRH_COUNTERS_PDF = "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-station.pdf";
const BUS_ASAHIKAWA_URL = "https://www.chuo-bus.co.jp/highway/?t=170&ope=list&o=1";
const BUS_FURANO_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function SapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Sapporo-Furano Area Pass"
      title="JR Sapporo-Furano Area Pass 2026: ¥11,000, 4 Days, Worth It?"
      description="JR Sapporo-Furano Area Pass: ¥11,000 for 4 days bought ahead (¥12,000 at a station), sold all year. A Sapporo–Furano return via Asahikawa is ¥13,520."
      h1={<>JR Sapporo-Furano Area Pass 2026: <br />¥11,000 for 4 Days — Worth It in Winter?</>}
      subtitle="Four days of JR Hokkaido between New Chitose Airport, Sapporo, Otaru, Asahikawa, Biei and Furano — the price, the break-even sums, where to exchange it and what it does not cover."
      badges={[`Checked ${CHECKED}`, "¥11,000 · 4 days", "Non-Japanese passports"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Sapporo-Furano Area Pass costs <strong>¥11,000 for adults bought before you arrive</strong> (an
            exchange order from a travel agent outside Japan, or JR-EAST Train Reservation) and{" "}
            <strong>¥12,000 bought at a JR Hokkaido station</strong>; children aged 6–11 pay ¥5,500 and ¥6,000. It
            is valid for <strong>4 consecutive days</strong> and sold all year — these are JR Hokkaido&apos;s own
            prices, checked {CHECKED}, so lower figures such as ¥10,000 seen on other sites are not the current price.
          </p>
          <p className={styles.bodyText}>
            One Sapporo–Furano return via Asahikawa is ¥13,520 at normal fares, so a single Furano and Biei day pays
            for the pass, and the airport train both ways (¥1,230 each) takes the saving to{" "}
            <strong>¥4,980</strong>. Exchange or buy it only at New Chitose Airport, Sapporo or Asahikawa Station, with
            your passport. It covers JR trains only — not JR Hokkaido buses, the Sapporo subway or the streetcar.
          </p>
        </>
      }
      main={{ href: sapporoFuranoAreaPass.url, label: "Check the Sapporo-Furano Area Pass on Klook →" }}
      stats={[
        { label: "Adult, bought ahead / at station", value: "¥11,000 / ¥12,000" },
        { label: "Child (6–11)", value: "¥5,500 / ¥6,000" },
        { label: "Validity", value: "4 consecutive days" },
        { label: "Pays off", value: "One Sapporo–Furano return (¥13,520)" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> worth it as soon as the four days include a return to Furano or Biei, because
          that one trip costs more than the pass. If the trip also reaches Hakodate or eastern Hokkaido, look at the
          Hokkaido Rail Pass instead; for Noboribetsu and Otaru, the Sapporo-Noboribetsu Area Pass is the matching
          pass.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Sapporo-Furano Area Pass in 2026?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥11,000 for an adult bought before arrival, ¥12,000 at a station.</strong> The lower price
              applies to an exchange order from a travel agent outside Japan (Klook is one) or a booking on JR-EAST
              Train Reservation. The price did not change for winter: JR Hokkaido sells the pass throughout the year.
            </p>
          ),
          table: {
            head: ["Where bought", "Adult", "Child (6–11)", "Days"],
            rows: [
              ["Answer: buy before arrival to pay ¥11,000", "¥11,000", "¥5,500", "4 consecutive"],
              ["Before arrival (agent outside Japan or JR-EAST Train Reservation)", "¥11,000", "¥5,500", "4 consecutive"],
              ["At New Chitose Airport, Sapporo or Asahikawa Station", "¥12,000", "¥6,000", "4 consecutive"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(JRH_PASS_URL, "JR Hokkaido, rail passes")}. JR Hokkaido notes that the
                price of an exchange order bought abroad may move with the exchange rate. Klook sells the pass at its
                own price; open the listing for your date.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the Sapporo-Furano Area Pass worth it for a Furano and Biei day trip?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes — one Furano and Biei day by JR already costs more than the pass.</strong> In winter the
              train goes Sapporo → Asahikawa → Biei → Furano on the Furano Line, and JR Hokkaido prices that return at
              ¥13,520. An Asahikawa-only day (Asahiyama Zoo) is ¥10,880, ¥120 under the pass, so it needs one airport
              ride on top. The other routes and the bus are compared in{" "}
              <Link href="/guides/transport/sapporo-to-furano" style={linkStyle}>Sapporo to Furano by train and bus</Link>.
            </p>
          ),
          table: {
            head: ["Trips in the 4 days (adult)", "Normal fares", "With the pass (¥11,000 bought ahead)"],
            rows: [
              ["Answer: one Furano and Biei return pays for the pass", "¥13,520", "Saves ¥2,520"],
              ["Furano and Biei return + New Chitose Airport ⇔ Sapporo both ways", "¥15,980", "Saves ¥4,980"],
              ["Sapporo ⇔ Asahikawa return only (Lilac / Kamui)", "¥10,880", "Costs ¥120 more"],
              ["Sapporo ⇔ Asahikawa return + airport both ways", "¥13,340", "Saves ¥2,340"],
              ["JR Hokkaido's own 4-day summer plan: airport, Furano and Biei, Asahikawa, Otaru", "¥29,270", "Saves ¥18,270"],
              ["Fares used: airport ⇔ Sapporo ¥1,230; Sapporo ⇔ Otaru ¥800; Asahikawa ⇔ Biei ¥680; Asahikawa ⇔ Furano ¥1,380 (one way)", "—", "All included"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(JRH_FURANO_URL, "JR Hokkaido, Furano & Biei (¥13,520 return via Asahikawa)")};{" "}
                {src(JRH_FARE_URL, "JR Hokkaido, price list for major routes")};{" "}
                {src(JRH_MODEL_URL, "JR Hokkaido, recommended 4-day route (¥29,270)")}. Non-reserved airport fare; the
                summer plan uses the Furano Lavender Express and reserved seats.
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={sapporoFuranoAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  Book the Sapporo-Furano Area Pass on Klook →
                </KlookLink>
                <KlookLink href={furanoBieiIlluminationTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Or a Furano &amp; Biei day tour from Sapporo →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                Staying on the line saves the early start: Furano for the ski resort and Ningle Terrace, Asahikawa for
                the zoo and the Furano Line to Biei.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={furanoHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Furano hotels on Klook →
                </KlookLink>
                <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Japan eSIM for train times and seat booking →
                </KlookLink>
              </div>
              <Stay22Map address="Asahikawa Station, Asahikawa, Japan" label="Asahikawa Station" />
            </>
          ),
        },
        {
          label: "Exchange",
          title: "Where do I exchange the Sapporo-Furano Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Only at New Chitose Airport, Sapporo or Asahikawa Station.</strong> Bring every traveller&apos;s
              passport (a copy or residence card is not accepted) and the exchange order or JR-EAST Train Reservation
              number. The passport-reader machines at the airport and Sapporo work outside counter hours, but they do
              not take paper exchange orders.
            </p>
          ),
          table: {
            head: ["Where", "Hours", "What it handles"],
            rows: [
              ["Answer: New Chitose Airport, Sapporo or Asahikawa Station only", "—", "No other station exchanges or sells this pass"],
              ["New Chitose Airport Station, JR Information Desk", "8:30–19:00", "Exchange orders, JR-EAST Train Reservation pickup, purchase"],
              ["New Chitose Airport Station, passport-reader ticket machine (1, next to the JR Information Desk)", "7:00–22:00", "Purchase, JR-EAST Train Reservation pickup, Nippon Travel Agency e-ticket orders issued from 20 Oct 2026"],
              ["Sapporo Station, JR Information Desk", "8:30–19:00", "Exchange orders, JR-EAST Train Reservation pickup, purchase"],
              ["Sapporo Station, passport-reader ticket machines (2 West Concourse, 1 East Concourse)", "5:30–23:50 (JR-EAST pickup until 23:30)", "Same as the airport machine"],
              ["Asahikawa Station counter", "9:30–17:30", "Exchange orders, purchase"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(JRH_COUNTERS_PDF, "JR Hokkaido, rail pass exchange/purchase counters (PDF)")};{" "}
                {src(JRH_PASS_URL, "JR Hokkaido, how to purchase")}. An exchange order is valid for 3 months from issue
                (an e-ticket order for 90 days), and the name on it must match the passport exactly. Machines do not
                take paper exchange orders or JTRweb e-tickets.
              </>
            ),
          },
          ctas: [{ href: sapporoFuranoAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
        {
          label: "Coverage",
          title: "Does it cover buses, the subway and the Lavender Express?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>The Furano Lavender Express yes, when it runs; buses, the subway and the streetcar no.</strong>{" "}
              The pass is for JR trains only. The direct Lavender Express is summer only on JR Hokkaido&apos;s price
              list, so from December to March the pass is used on the Lilac or Kamui to Asahikawa and the Furano Line
              local train.
            </p>
          ),
          table: {
            head: ["Ride", "Covered by the pass?"],
            rows: [
              ["Answer: JR trains in the area only", "Limited express, rapid and local trains; ordinary reserved and non-reserved seats"],
              ["Furano Lavender Express, Sapporo ⇔ Furano direct", "Yes, when it runs — summer only"],
              ["Ltd. Exp. Lilac / Kamui, Sapporo ⇔ Asahikawa (winter route)", "Yes; all seats reserved, so get a seat ticket before boarding"],
              ["Furano Line local, Asahikawa ⇔ Biei ⇔ Furano", "Yes"],
              ["Rapid Airport, New Chitose Airport ⇔ Sapporo ⇔ Otaru", "Yes"],
              ["JR Hokkaido Bus", "No (only the Hokkaido Rail Pass covers some JR Hokkaido buses)"],
              ["Sapporo subway and streetcar", "No"],
              ["Local buses, e.g. Asahikawa Station ⇔ Asahiyama Zoo", "No — pay the fare"],
              ["Green Car", "No — pay the limited express and Green Car charges"],
              ["Tomamu and ROYCE' Town stations", "Outside the area — pay the extra fare"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(JRH_PASS_URL, "JR Hokkaido, rail passes")};{" "}
                {src(JRH_FARE_URL, "JR Hokkaido, price list (Lavender Express “Summer only”)")};{" "}
                {src(JRH_MODEL_URL, "JR Hokkaido, recommended route (local buses not covered)")}.
              </>
            ),
          },
        },
        {
          label: "Alternatives",
          title: "Is the highway bus cheaper than the Sapporo-Furano Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>For one Furano day, yes; for Furano plus Asahikawa, no.</strong> The Chuo Bus return to Furano is
              ¥5,100, but add the bus to Asahikawa (¥4,700 return) and the airport train both ways (¥2,460) and the
              total is ¥12,260 — more than the ¥11,000 pass, which also covers Biei and Otaru. The pass does not cover
              either bus.
            </p>
          ),
          table: {
            head: ["Option (adult)", "Price", "Time from Sapporo", "Notes"],
            rows: [
              ["Answer: pass for two JR days or more; bus for a single Furano day", "¥11,000 pass vs ¥5,100 bus return", "—", "Pass also covers the airport train"],
              ["Sapporo-Furano Area Pass, 4 days", "¥11,000 ahead / ¥12,000 at a station", "JR via Asahikawa, about 2 h 45 min to Furano", "JR trains only"],
              ["Chuo Bus Kosoku Furano, Sapporo ⇔ Furano", "¥2,700 one way / ¥5,100 return", "3 h (winter timetable, 6 a day)", "Pay on exit or IC card; pass not valid"],
              ["Chuo Bus Kosoku Asahikawa, Sapporo ⇔ Asahikawa", "¥2,500 one way / ¥4,700 return", "About 2 h 25 min in winter (2 h 05 min in summer)", "Pass not valid"],
              ["JR single tickets via Asahikawa, Sapporo ⇔ Furano", "¥6,760 one way / ¥13,520 return", "About 2 h 45 min", "—"],
              ["Hokkaido Rail Pass, 5 days", "¥22,000 ahead", "—", "All JR Hokkaido lines and some JR Hokkaido buses"],
            ],
            note: (
              <>
                Last checked: 2026-12-15. {src(BUS_FURANO_URL, "Chuo Bus, Kosoku Furano")};{" "}
                {src(BUS_ASAHIKAWA_URL, "Chuo Bus, Kosoku Asahikawa")}; {src(JRH_FURANO_URL, "JR Hokkaido, Furano & Biei")};{" "}
                {src(JRH_PASS_URL, "JR Hokkaido, rail passes")}. JR Hokkaido&apos;s English fare and pass pages list no
                S-Kippu discount ticket for this route.
              </>
            ),
          },
          ctas: [{ href: sapporoFuranoAreaPass.url, label: "Sapporo-Furano Area Pass on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Days to book on the same pass",
        intro: "Guided days from Sapporo to places on the pass line — Furano and Biei, Asahikawa, Otaru.",
        tours: [furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving],
      }}
      links={
        <p className={styles.bodyText}>
          The{" "}
          <Link href="/guides/attractions/furano-biei-tour" style={linkStyle}>Furano and Biei tour guide</Link>{" "}
          compares going by train on this pass with a coach day, and{" "}
          <Link href="/guides/transport/sapporo-to-furano" style={linkStyle}>Sapporo to Furano</Link> compares the train
          with the ¥2,700 highway bus, which the pass does not cover. Our{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>Sapporo 3 day itinerary</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>Hokkaido 7 day itinerary</Link>{" "}
          show where four pass days fit; the{" "}
          <Link href="/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={linkStyle}>Asahiyama Zoo day trip</Link>{" "}
          and the{" "}
          <Link href="/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>Otaru day trip</Link>{" "}
          are on the pass too, and so is the airport train in{" "}
          <Link href="/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>New Chitose Airport to Sapporo</Link>{" "}
          (37 minutes, ¥1,230). Going further than Asahikawa? The 5-day{" "}
          <Link href="/guides/transport/hokkaido-rail-pass" style={linkStyle}>JR Hokkaido Rail Pass</Link> is ¥22,000 and
          pays only once a Sapporo–Hakodate return (¥19,540) and the airport train are on the plan.
          {" "}In Furano, <Link href="/guides/attractions/furano-lift-ticket" style={linkStyle}>Furano Ski Resort</Link> sells a one-day adult ticket at ¥9,000 from 5 December 2026 to 22 March 2027.
        </p>
      }
      faq={[
        {
          q: "How much is the Sapporo-Furano Area Pass in 2026?",
          a: `¥11,000 for adults and ¥5,500 for children aged 6 to 11 when bought before arrival; ¥12,000 and ¥6,000 at New Chitose Airport, Sapporo or Asahikawa Station. Valid 4 consecutive days and sold all year. JR Hokkaido, checked ${CHECKED}.`,
        },
        {
          q: "Is the Sapporo-Furano Area Pass worth it for a Furano and Biei day trip?",
          a: "Yes. JR Hokkaido puts a Sapporo–Furano return via Asahikawa (passing Biei) at ¥13,520 in normal fares, more than the ¥11,000 pass; with the airport train both ways the saving is ¥4,980. For a single Furano day by highway bus (¥5,100 return) the bus is cheaper.",
        },
        {
          q: "Where do I exchange the Sapporo-Furano Area Pass?",
          a: "Only at New Chitose Airport Station or Sapporo Station (JR Information Desk 8:30–19:00, passport-reader machines 7:00–22:00 and 5:30–23:50) or Asahikawa Station (9:30–17:30). Every traveller's passport is needed.",
        },
        {
          q: "Does the Sapporo-Furano Area Pass cover buses, the subway and the Lavender Express?",
          a: "It covers the Furano Lavender Express when it runs (summer only) and JR trains in the area, but not JR Hokkaido Bus, local buses, the Sapporo subway or the streetcar. In winter use the Lilac or Kamui to Asahikawa and the Furano Line local.",
        },
        {
          q: "Can I reserve seats with the Sapporo-Furano Area Pass?",
          a: "Yes, ordinary reserved seats are included. Every JR Hokkaido limited express is reserved-only, so get a seat ticket before boarding; the Green Car needs extra charges.",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "Sapporo-Noboribetsu Area Pass 2026: ¥10,000 for 4 Days" },
        { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass" },
        { href: "/guides/attractions/furano-biei-tour", title: "Furano and Biei Tour" },
        { href: "/guides/transport/sapporo-to-furano", title: "Sapporo to Furano: Bus, JR & Winter Tours (2026-27)" },
      ]}
      banner={{
        title: "Furano and Biei by train",
        desc: "Book ahead for the lower price, then collect the pass with your passport at the airport or Sapporo Station.",
        label: "View the Sapporo-Furano Area Pass →",
      }}
    />
  );
}
