import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { sapporoNoboribetsuAreaPass } from "../../../lib/klook-links-a35";
import { otaruCanalCruiseSealCarving, capeKamuiOtaruCanalCruiseDayTour, noboribetsuToyaOtaruDayTour } from "../../../lib/klook-links";
import { JRH_CHECKED_ISO, JRH_PASS_URL, jrHokkaidoBuyRows, jrHokkaidoRuleRows } from "../../../lib/jrhokkaido-pass-facts";

// Task jtk-20261127-A35. Every figure is from JR Hokkaido's rail-pass page, read by
// node fetch on 27 Nov 2026 (JRH_PASS_URL): prices, 4-day validity, the area (New
// Chitose Airport, Sapporo, Otaru, Noboribetsu; Toya excluded) and JR Hokkaido's own
// example of ¥13,380 for a Sapporo–Noboribetsu return plus a Sapporo–Otaru return.
const ROUTE = "/guides/transport/sapporo-noboribetsu-area-pass";
const CHECKED = checkedLabel(JRH_CHECKED_ISO);
// Task jtk-20261206-C01: prices, 4 days and the area re-read on 6 Dec 2026 (unchanged);
// one-way fares from JR Hokkaido's "Price list for major routes" (FARE_URL), same day:
// New Chitose Airport–Sapporo ¥1,230 non-reserved, Sapporo–Otaru ¥800 non-reserved /
// ¥1,800 reserved, Sapporo–Noboribetsu ¥4,890 by limited express (all seats reserved).
// Task jtk-20261214-C01 (CTR: "sapporo noboribetsu area pass", 8.1th, 0 clicks): title changed
// once before (Dec 6), so this is the second and last change. Pass page and price list re-read
// by node fetch on 14 Dec 2026: ¥10,000 4-day pass, ¥1,230 / ¥800 / ¥4,890 fares, unchanged.
const CHECKED_NOW = checkedLabel("2026-12-14");
const FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html";
const lastChecked = (
  <>
    Last checked: 2026-12-14.{" "}
    <a href={JRH_PASS_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>JR Hokkaido rail passes</a>
    {" · "}
    <a href={FARE_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>JR Hokkaido price list</a>
  </>
);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoNoboribetsuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Sapporo-Noboribetsu Area Pass"
      title="Sapporo-Noboribetsu Area Pass 2026: ¥10,000 for 4 Days"
      description="Sapporo-Noboribetsu Area Pass: ¥10,000 (JR Hokkaido), 4 days of trains from New Chitose Airport to Noboribetsu, Sapporo and Otaru. Pays off from ¥11,010."
      h1={<>Sapporo-Noboribetsu Area Pass 2026: <br />¥10,000 for 4 Days, Airport to Noboribetsu</>}
      subtitle="Four days of JR Hokkaido between New Chitose Airport, Sapporo, Otaru and Noboribetsu, and the fares that show when it pays."
      badges={[`Checked ${CHECKED_NOW}`, "¥10,000 · 4 days", "Non-Japanese passports"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Sapporo-Noboribetsu Area Pass costs <strong>¥10,000 for adults (¥5,000 for ages 6–11) for 4
            consecutive days</strong> of JR Hokkaido trains <strong>from New Chitose Airport to Noboribetsu</strong>,
            Sapporo and Otaru when bought before you arrive, or ¥11,000 at a JR Hokkaido station. It pays off
            with <strong>New Chitose Airport → Sapporo (¥1,230) plus one Sapporo–Noboribetsu return (¥9,780)</strong>,
            which is ¥11,010 at normal fares. Add a Sapporo–Otaru return on the rapid (¥1,600) and the four days hold
            ¥12,610 of tickets.
          </p>
          <p className={styles.bodyText}>
            It covers ordinary seats on JR Hokkaido limited express, rapid and local trains between New Chitose
            Airport, Sapporo, Otaru and Noboribetsu; every limited express is reserved-only, so get a seat ticket
            before boarding. Toya is not included, and neither are JR Hokkaido buses, the Sapporo subway or the
            streetcar. Any non-Japanese passport holder can use it. JR Hokkaido&apos;s pass page and price list,
            checked {CHECKED_NOW}.
          </p>
        </>
      }
      main={{ href: sapporoNoboribetsuAreaPass.url, label: "Check the Sapporo-Noboribetsu Area Pass on Klook →" }}
      stats={[
        { label: "Adult, bought ahead / at station", value: "¥10,000 / ¥11,000" },
        { label: "Child (6–11)", value: "¥5,000 / ¥5,500" },
        { label: "Validity", value: "4 consecutive days" },
        { label: "Pays off", value: "Airport train + Noboribetsu return = ¥11,010" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> a Noboribetsu return is ¥9,780, so adding the airport train or one Otaru trip
          in the same four days takes the normal fares past the ¥10,000 pass. For Furano and Biei, the
          Sapporo-Furano Area Pass is the matching pass; for Lake Toya, the pass does not reach.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Sapporo-Noboribetsu Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Buying before you arrive saves ¥1,000 per adult. The pre-purchase price applies to an exchange order from
              a travel agent outside Japan (Klook is one) or a booking on JR-EAST Train Reservation.
            </p>
          ),
          table: {
            head: ["Where bought", "Adult", "Child (6–11)", "Days"],
            rows: [
              ["Cheapest: before arrival (agent or JR-EAST Train Reservation)", "¥10,000", "¥5,000", "4 consecutive"],
              ["At New Chitose Airport, Sapporo or Noboribetsu Station", "¥11,000", "¥5,500", "4 consecutive"],
            ],
            note: (
              <>
                {lastChecked}. Klook sells the pass at its own price; open the listing for your date.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the Sapporo-Noboribetsu Area Pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes if Noboribetsu is in your four days: that return alone is ¥9,780, so the airport train on top
              takes normal fares past the ¥10,000 pass. Without Noboribetsu, the airport and Otaru trains come to
              only ¥2,830, and single tickets or an IC card are cheaper.
            </p>
          ),
          table: {
            head: ["Trips in the 4 days", "Normal fares (adult)", "Pass bought ahead"],
            rows: [
              ["Airport → Sapporo + Noboribetsu return", "¥1,230 + ¥9,780 = ¥11,010", "¥10,000 — saves ¥1,010"],
              ["Airport → Sapporo + Noboribetsu return + Otaru return", "¥11,010 + ¥1,600 = ¥12,610", "¥10,000 — saves ¥2,610"],
              ["JR Hokkaido's example: Noboribetsu return + Otaru return (reserved)", "¥9,780 + ¥3,600 = ¥13,380", "¥10,000 — saves ¥3,380"],
              ["Airport → Sapporo + Otaru return only", "¥1,230 + ¥1,600 = ¥2,830", "Not worth it"],
            ],
            note: (
              <>
                One-way fares: New Chitose Airport–Sapporo ¥1,230 and Sapporo–Otaru ¥800 (non-reserved rapid),
                Sapporo–Noboribetsu ¥4,890 (limited express, all seats reserved). {lastChecked}
              </>
            ),
          },
          ctas: [{ href: sapporoNoboribetsuAreaPass.url, label: "Check the pass for your dates on Klook →" }],
        },
        {
          label: "Rules",
          title: "What does the Sapporo-Noboribetsu Area Pass cover?",
          stay22: "noboribetsu",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR Hokkaido lists New Chitose Airport, Sapporo, Otaru and Noboribetsu as the places the pass connects;
              Toya is outside it.
            </p>
          ),
          table: {
            head: ["Rule", "What JR Hokkaido says"],
            rows: jrHokkaidoRuleRows,
            note: <>JR Hokkaido, rail-pass page, checked {CHECKED}.</>,
          },
        },
        {
          label: "Buying",
          title: "How do I buy the Sapporo-Noboribetsu Area Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Three routes. The first two get the lower price.
            </p>
          ),
          table: {
            head: ["Where", "Price", "Then"],
            rows: jrHokkaidoBuyRows,
            note: <>JR Hokkaido, rail-pass page, checked {CHECKED}.</>,
          },
          ctas: [{ href: sapporoNoboribetsuAreaPass.url, label: "Book the exchange order on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Otaru and Noboribetsu days to book",
        intro: "Two Otaru days for the pass's other end, and the coach day that adds Lake Toya, which the pass does not reach.",
        tours: [otaruCanalCruiseSealCarving, capeKamuiOtaruCanalCruiseDayTour, noboribetsuToyaOtaruDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          Our{" "}
          <Link href="/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>Otaru day trip from Sapporo</Link>{" "}
          covers one of the two trips in JR Hokkaido&apos;s example, and the{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>Sapporo 3 day itinerary</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>Hokkaido 7 day itinerary</Link>{" "}
          show where the pass days fit. For winter, see{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link>; for the whole island, the{" "}
          <Link href="/guides/transport/hokkaido-rail-pass" style={linkStyle}>JR Hokkaido Rail Pass</Link> (¥22,000 for 5
          days; a Sapporo–Hakodate return plus the airport train both ways breaks even).
          {" "}Near JR Noboribetsu Station, <Link href="/guides/attractions/noboribetsu-date-jidaimura-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Noboribetsu Date Jidaimura</Link> costs ¥3,300 for adults; winter entry ends at 15:00.
          {" "}At Noboribetsu Onsen, <Link href="/guides/attractions/noboribetsu-bear-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Noboribetsu Bear Park</Link> is ¥3,200 for adults (ropeway included); in Sapporo, <Link href="/guides/attractions/shiroi-koibito-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shiroi Koibito Park</Link> is ¥1,200.
          {" "}At Noboribetsu, <Link href="/guides/attractions/noboribetsu-marine-park-nixe-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Noboribetsu Marine Park Nixe</Link> is ¥3,200 for adults and ¥1,600 for ages 4–12.
        </p>
      }
      faq={[
        {
          q: "How much is the Sapporo-Noboribetsu Area Pass?",
          a: `¥10,000 for adults and ¥5,000 for children aged 6 to 11 when bought before arrival; ¥11,000 and ¥5,500 at a JR Hokkaido station. Valid 4 consecutive days. JR Hokkaido, checked ${CHECKED_NOW}.`,
        },
        {
          q: "Is the Sapporo-Noboribetsu Area Pass worth it?",
          a: "Yes if Noboribetsu is in the four days. New Chitose Airport to Sapporo (¥1,230) plus a Sapporo–Noboribetsu return (¥9,780) is ¥11,010 at normal fares, against ¥10,000 for the pass bought ahead. JR Hokkaido price list, checked 14 December 2026.",
        },
        {
          q: "Where can I buy or exchange the Sapporo-Noboribetsu Area Pass?",
          a: "Only at New Chitose Airport, Sapporo and Noboribetsu Stations. Since 20 October 2026, passport-reading ticket machines at New Chitose Airport and Sapporo Stations also sell and exchange it outside counter hours.",
        },
        {
          q: "Does the Sapporo-Noboribetsu Area Pass cover Lake Toya?",
          a: "No. JR Hokkaido states that Toya is not included in the pass area.",
        },
        {
          q: "Who can use the Sapporo-Noboribetsu Area Pass?",
          a: "Any non-Japanese passport holder. You show the passport itself when you buy or exchange the pass; a residence card or a copy is not accepted.",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-furano-area-pass", title: "JR Sapporo-Furano Area Pass 2026: ¥11,000, 4 Days, Worth It?" },
        { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass" },
        { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "Otaru Day Trip from Sapporo" },
        { href: "/guides/attractions/hokkaido-7-day-itinerary", title: "Hokkaido 7 Day Itinerary" },
      ]}
      banner={{
        title: "Noboribetsu and Otaru by train",
        desc: "Book ahead for the lower price, then collect the pass with your passport at the airport or Sapporo Station.",
        label: "View the Sapporo-Noboribetsu Area Pass →",
      }}
    />
  );
}
