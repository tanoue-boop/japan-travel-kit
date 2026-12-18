import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  AT_HANEDA_FROM,
  AT_HANEDA_SHINJUKU,
  AT_MEET,
  AT_NIGHT,
  AT_SAME_DAY,
  INBOUND_CHECKED,
  airportTaxiSources,
  airportTaxiUrls,
} from "../../../lib/inbound-partners";
import { AirportTaxiZoneTable, FactTable, InboundCta, InboundGuideShell, InboundLink, ext, note, type Faq, type Related } from "../../../components/InboundGuide";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Haneda airport taxi fixed fares — added 11 Dec 2026 (task jtk-20261211-A48) for "haneda
 * airport taxi". Main button: Airport Taxi (airport-taxi.tokyo), a booked Alphard at
 * ¥14,700–¥19,600 by ward zone from 17 Dec 2026 (flat ¥14,700 before; task jtk-20261215-A01),
 * tolls included.
 *
 * Read on 11 Dec 2026:
 *  - Tokyo Hire-Taxi Association, taxi-tokyo.or.jp/teigaku/from.html and the 2026 chart
 *    (assets/images/teigaku/chart_busan2026.svg, rendered with Playwright — the figures are
 *    drawn, not text): Haneda ⇄ ward fixed fares, tolls extra (Shuto Expressway assumed),
 *    22:00–5:00 fixed night fares. Day / night: Chiyoda ¥7,600 / ¥9,000, Shibuya ¥8,500 /
 *    ¥10,000, Setagaya ¥8,900 / ¥10,400, Shinjuku ¥9,000 / ¥10,700, Edogawa ¥9,000 / ¥10,500,
 *    Taito ¥9,100 / ¥10,800, Sumida ¥9,100 / ¥10,700, Bunkyo ¥9,300 / ¥10,900, Nakano ¥9,900 /
 *    ¥11,700, Arakawa ¥10,400 / ¥12,200, Suginami ¥10,800 / ¥12,600, Kita ¥11,000 / ¥13,000,
 *    Adachi ¥11,100 / ¥13,100, Toshima ¥11,200 / ¥13,200, Katsushika ¥11,300 / ¥13,400,
 *    Itabashi ¥12,300 / ¥14,500, Nerima ¥12,800 / ¥15,100, Mitaka ¥13,300 / ¥15,700, Musashino
 *    ¥14,000 / ¥16,500. Wards not on the chart (Minato, Chuo, Shinagawa, Meguro, Ota, Koto)
 *    are on the meter. Only the companies on the association's list offer the fixed fare.
 *  - tokyo-haneda.com/en/access/taxi/ — the flat-rate scheme exists, tolls on top, "contact
 *    each respective taxi company".
 *  - airport-taxi.tokyo: see lib/inbound-partners.ts (23 wards in three zones from 17 Dec 2026, tolls included;
 *    Musashino / Mitaka ¥15,600; Kawasaki ¥13,000; Yokohama central ¥27,300).
 * Carried: Keikyu ¥330 to Shinagawa, Monorail ¥520, limousine bus ¥1,400 to Shinjuku, late-
 * night access bus ¥2,800 (T3 0:20–2:20) from the tokyo-airport-limousine-bus guide (7 Dec).
 */

const ROUTE = "/guides/transport/haneda-airport-taxi-fixed-fare";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const HND_TAXI_URL = "https://tokyo-haneda.com/en/access/taxi/index.html";
const TOKYO_TAXI_URL = "https://www.taxi-tokyo.or.jp/teigaku/from.html";

const TITLE = "Haneda Airport Taxi: Fixed Fares 2026 | Japan Travel Kit";
const DESCRIPTION =
  "Haneda airport taxi fixed fares: ¥7,600–¥14,000 by ward plus tolls at the stand (Shinjuku ¥9,000), or a booked car for up to 5 from ¥14,700, tolls in.";

const wardFares: [string, string, string][] = [
  ["Chiyoda (Tokyo Station, Marunouchi)", "¥7,600", "¥9,000"],
  ["Shibuya", "¥8,500", "¥10,000"],
  ["Setagaya", "¥8,900", "¥10,400"],
  ["Shinjuku", "¥9,000", "¥10,700"],
  ["Taito (Ueno, Asakusa)", "¥9,100", "¥10,800"],
  ["Sumida (Skytree)", "¥9,100", "¥10,700"],
  ["Bunkyo", "¥9,300", "¥10,900"],
  ["Nakano", "¥9,900", "¥11,700"],
  ["Toshima (Ikebukuro)", "¥11,200", "¥13,200"],
  ["Musashino (Kichijoji)", "¥14,000", "¥16,500"],
];

const faq: Faq[] = [
  {
    q: "How much is a taxi from Haneda Airport to Shinjuku?",
    a: `¥9,000 at the fixed fare (¥10,700 from 22:00 to 5:00), plus expressway tolls, with a taxi company on the Tokyo Hire-Taxi Association's fixed-fare list. A booked Airport Taxi is ${AT_HANEDA_SHINJUKU} (zone H2, from 17 Dec 2026) with tolls included. Checked ${CHECKED}.`,
  },
  {
    q: "Is there a fixed taxi fare from Haneda Airport?",
    a: "Yes, to most of Tokyo's 23 wards plus Musashino and Mitaka: ¥7,600 to Chiyoda, ¥8,500 to Shibuya, ¥9,000 to Shinjuku, up to ¥14,000 to Musashino, with tolls paid on top. Minato, Chuo, Shinagawa, Meguro, Ota and Koto are not on the chart and go on the meter.",
  },
  {
    q: "Should I book a Haneda airport taxi in advance?",
    a: `You do not have to — taxis wait at every terminal. Booking makes sense for a guaranteed large car (up to 5 people and 4 suitcases), a driver with a name board (+${AT_MEET}), a set price with tolls included, or an early pick-up from your hotel for a dawn flight.`,
  },
  {
    q: "What is the cheapest way from Haneda to central Tokyo?",
    a: "The Keikyu Line: ¥330 to Shinagawa in 11 minutes from Terminal 3. The Tokyo Monorail is ¥520 to Hamamatsucho and the limousine bus ¥1,400 to Shinjuku. A taxi only beats them per person for a group of four or more.",
  },
  {
    q: "How do I get from Haneda to Tokyo after midnight?",
    a: `A late-night access bus leaves Terminal 3 at 0:20, 1:00, 1:40 and 2:20 for Shinjuku (¥2,800). Otherwise it is a taxi: the night fixed fare to Shinjuku is ¥10,700 plus tolls, or a booked car at ${AT_HANEDA_SHINJUKU} + ${AT_NIGHT}.`,
  },
];

const related: Related[] = [
  { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "Narita Airport Taxi: Fixed Fares to Tokyo (2026)" },
  { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "Airport Taxi vs Limousine Bus vs Train in Tokyo" },
  { href: "/guides/transport/tokyo-airport-transfer", title: "Tokyo Airport Transfer Guide (2026): Narita & Haneda to the City" },
  { href: "/guides/transport/tokyo-airport-limousine-bus", title: "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026" },
  { href: "/guides/transport/narita-to-haneda-transfer", title: "Narita to Haneda Transfer: Bus & Train" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery 2026: TA-Q-BIN from ¥1,600, Same-Day" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function HanedaAirportTaxiPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Haneda Airport Taxi"
      h1={<>Haneda Airport Taxi: <br />Fixed Fares by Ward and When a Booked Car Is Worth It</>}
      subtitle="The official fixed fares from Haneda to each Tokyo ward, the night rates, and what a booked flat-rate car adds."
      badges={[`Checked ${CHECKED}`, "Tokyo Hire-Taxi Association chart", "Tolls in or out, stated"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>Quick Answer</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Taxi stand, to Shinjuku</p>
              <p className={styles.verdictStatValue}>¥9,000 + tolls</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Booked, to Shinjuku</p>
              <p className={styles.verdictStatValue}>{AT_HANEDA_SHINJUKU}, tolls in</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Cheapest</p>
              <p className={styles.verdictStatValue}>Keikyu ¥330</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            A <strong>Haneda airport taxi</strong> runs at a fixed fare to most of Tokyo: ¥7,600 to Chiyoda (Tokyo
            Station), ¥8,500 to Shibuya and ¥9,000 to Shinjuku, with expressway tolls on top and higher fixed fares from
            22:00 to 5:00 (Shinjuku ¥10,700). That is the cheapest car for two people with normal bags. A booked{" "}
            <strong>Airport Taxi</strong> costs {AT_HANEDA_FROM}–¥19,600 by ward zone with tolls included ({AT_HANEDA_SHINJUKU} to
            Shinjuku and Shibuya from 17 Dec 2026), in a Toyota Alphard for up to 5 people and 4 suitcases, and suits a family, a 4 a.m. hotel pick-up or a landing where you
            want a driver waiting. Checked {CHECKED}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-at-haneda-top"
        href={airportTaxiUrls.fromHaneda}
        label="Book a Haneda airport taxi (Airport Taxi) →"
        heading={`Haneda ⇄ Tokyo 23 wards, from ${AT_HANEDA_FROM}`}
        more={[
          { href: airportTaxiUrls.toHaneda, label: "Tokyo → Haneda" },
          { href: airportTaxiUrls.rates, label: "Rates by area" },
        ]}
      >
        Tolls and fuel included, 24 hours, English-speaking staff. Up to 5 people and 4 suitcases in an Alphard; free
        cancellation until 18:00 the day before.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Fixed fares</span>
        <h2 className={styles.sectionTitle}>How Much Is a Taxi from Haneda Airport?</h2>
        <p className={styles.bodyText}>
          <strong>¥7,600–¥14,000 by ward at the fixed fare, plus tolls.</strong> The fixed fare assumes the Shuto
          Expressway, so the tolls are added; between 22:00 and 5:00 a higher fixed fare applies. Wards close to the
          airport — Minato, Chuo, Shinagawa, Meguro, Ota and Koto — are not on the chart and go on the meter. Only taxi
          companies on the association&apos;s list run the fixed fare, so ask before you set off.
        </p>
        <FactTable
          head={["Haneda ⇄", "Fixed fare (day)", "22:00–5:00"]}
          verdict={["Shinjuku / Shibuya", "¥9,000 / ¥8,500 + tolls", "¥10,700 / ¥10,000 + tolls"]}
          rows={wardFares}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(TOKYO_TAXI_URL, "Tokyo Hire-Taxi Association, Haneda fixed fares")} (2026
          chart; tolls extra; 19 wards and cities listed); {ext(HND_TAXI_URL, "Haneda Airport, Taxi")} (flat-rate scheme,
          tolls on top).
        </p>
        <Stay22Map place="tokyoStation" />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Booked car</span>
        <h2 className={styles.sectionTitle}>When Is a Booked Haneda Airport Taxi Worth It?</h2>
        <p className={styles.bodyText}>
          <strong>When the size of the car, the time of day or the language matters more than about ¥7,000.</strong>{" "}
          At {AT_HANEDA_SHINJUKU} to Shinjuku with tolls included, a booked Alphard costs ¥7,300 more than the ¥9,000
          fixed-fare taxi before tolls. What it adds: room for 5 people and 4 suitcases, a price agreed in English before you travel, a driver
          at the arrival gate with your name if you want it, and a hotel pick-up at any hour for an early flight.
        </p>
        <AirportTaxiZoneTable airport="haneda" />
        <FactTable
          head={["Item", "Airport Taxi (booked)", "Source"]}
          rows={[
            ["Haneda ⇄ Tokyo 23 wards", `${AT_HANEDA_FROM}–¥19,600 per car by zone (table above), tolls and fuel included`, "Rates"],
            ["Haneda ⇄ Musashino / Mitaka", "¥15,600", "Rates"],
            ["Haneda ⇄ Kawasaki", "¥13,000", "Rates"],
            ["Haneda ⇄ Yokohama (central)", "¥27,300", "Rates"],
            ["22:00–5:59", `+${AT_NIGHT}`, "Rates"],
            ["Same-day booking", `+${AT_SAME_DAY}`, "Rates"],
            ["Meet and greet with a name board", `+${AT_MEET}`, "Rates"],
            ["Capacity (Alphard)", "Up to 5 people; 1–4 suitcases or 3–5 golf bags", "Order page"],
            ["Waiting", "30 min free at the airport; 10 min at a hotel", "FAQ"],
            ["Child seats", "Not provided (not required by Japanese law, per the operator)", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(airportTaxiSources.rates, "Airport Taxi, rates")};{" "}
          {ext(airportTaxiSources.home, "Airport Taxi, home and FAQ")}. The operator says its table is for reference and
          the booking form shows the actual price.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={airportTaxiUrls.toHaneda}>Book a hotel → Haneda pick-up →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Night</span>
        <h2 className={styles.sectionTitle}>Haneda Taxi After Midnight or Before Dawn</h2>
        <p className={styles.bodyText}>
          <strong>After the last trains, the choice is the late-night bus, a taxi at the night fare, or a booked
          car.</strong> The late-night access bus leaves Terminal 3 at 0:20, 1:00, 1:40 and 2:20 for Shinjuku at ¥2,800.
          A fixed-fare taxi to Shinjuku is ¥10,700 plus tolls between 22:00 and 5:00; the booked car is {AT_HANEDA_SHINJUKU} +{" "}
          {AT_NIGHT}. For a 6 a.m. departure, a booked pick-up at the hotel is the one option that does not depend on
          finding a taxi at 4 a.m. — for a 1:00–4:00 a.m. pick-up, Airport Taxi&apos;s free changes and cancellations end at
          18:00 two days before.
        </p>
        <p className={styles.bodyText} style={note}>
          Bus times and fare as read for our <Link href="/guides/transport/tokyo-airport-limousine-bus">limousine bus
          guide</Link> (7 Dec 2026). Every option side by side:{" "}
          <Link href="/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo">airport taxi vs limousine bus vs
          train</Link>.
        </p>
      </section>

      <InboundCta
        placement="a48-at-haneda-bottom"
        href={airportTaxiUrls.fromHaneda}
        label={`Book Haneda → Tokyo from ${AT_HANEDA_FROM} →`}
        heading="Travelling as a family or with big bags?"
      >
        One price per ward zone, tolls included, with the car size fixed before you land.
      </InboundCta>
    </InboundGuideShell>
  );
}
