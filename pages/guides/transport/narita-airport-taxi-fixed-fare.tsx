import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  AT_MEET,
  AT_NARITA_FROM,
  AT_NARITA_SHINJUKU,
  AT_NIGHT,
  AT_SAME_DAY,
  INBOUND_CHECKED,
  airportTaxiSources,
  airportTaxiUrls,
} from "../../../lib/inbound-partners";
import { AirportTaxiZoneTable, FactTable, InboundCta, InboundGuideShell, InboundLink, ext, note, type Faq, type Related } from "../../../components/InboundGuide";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Narita airport taxi fixed fares — added 11 Dec 2026 (task jtk-20261211-A48) for "narita
 * airport taxi". Main button: Airport Taxi (airport-taxi.tokyo, Inbound Platform Corp.), a
 * booked Alphard with tolls included: one flat ¥22,700 for the 23 wards until 17 Dec 2026, then
 * ¥27,200 / ¥28,800 / ¥33,300 by ward zone (task jtk-20261215-A01).
 *
 * Read on 11 Dec 2026:
 *  - narita-airport.jp/en/access/taxi/ — fixed-fare taxis by zone, no reservation, tolls
 *    extra, 22:00–5:00 surcharge, Aqua-Line extra: A ¥23,500 / ¥26,500, B ¥28,000 / ¥28,000,
 *    C ¥29,000 / ¥31,000, D ¥31,500 / ¥32,500, E ¥34,000 / ¥36,000, F ¥35,500 / ¥38,500
 *    (via Keiyo Road / via Bayshore Freeway).
 *  - airport-taxi.tokyo/en/rates and /en, /en/order: see lib/inbound-partners.ts.
 * Carried: N'EX ¥3,330 to Shinjuku / Shibuya (tokyo-airport-transfer, JR East, 17 Nov), the
 * limousine bus ¥3,600 to Shinjuku and ¥3,100 to Tokyo Station, last Narita T1 → Shinjuku
 * 23:05 (tokyo-airport-limousine-bus, 7 Dec).
 */

const ROUTE = "/guides/transport/narita-airport-taxi-fixed-fare";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const NRT_TAXI_URL = "https://www.narita-airport.jp/en/access/taxi/";

const TITLE = "Narita Airport Taxi: Fixed Fares 2026 | Japan Travel Kit";
const DESCRIPTION =
  "Narita airport taxi fixed fares: ¥23,500–¥38,500 by Tokyo zone plus tolls at the stand, or a booked car from ¥27,200 with tolls included.";

const zones: { zone: string; wards: string; keiyo: string; bayshore: string }[] = [
  { zone: "A", wards: "Edogawa, Katsushika, Adachi", keiyo: "¥23,500", bayshore: "¥26,500" },
  { zone: "B", wards: "Koto, Sumida, Minato (Daiba), Shinagawa (Higashi-yashio)", keiyo: "¥28,000", bayshore: "¥28,000" },
  { zone: "C", wards: "Chuo, Chiyoda, Taito, Bunkyo, Arakawa", keiyo: "¥29,000", bayshore: "¥31,000" },
  { zone: "D", wards: "Shinjuku, Toshima, Nakano, Shibuya, Meguro, Minato, Shinagawa, Ota", keiyo: "¥31,500", bayshore: "¥32,500" },
  { zone: "E", wards: "Itabashi, Kita, Nerima", keiyo: "¥34,000", bayshore: "¥36,000" },
  { zone: "F", wards: "Setagaya, Suginami, Mitaka, Musashino", keiyo: "¥35,500", bayshore: "¥38,500" },
];

const faq: Faq[] = [
  {
    q: "How much is a taxi from Narita Airport to Tokyo?",
    a: `Narita's fixed-fare taxis charge ¥23,500–¥38,500 by Tokyo zone, plus expressway tolls and a late-night surcharge from 22:00 to 5:00 — ¥31,500 via Keiyo Road to Shinjuku or Shibuya (Zone D). Airport Taxi, booked ahead, charges ${AT_NARITA_SHINJUKU} to Shinjuku or Shibuya and ${AT_NARITA_FROM}–¥33,300 across the 23 wards from 17 Dec 2026, with tolls and fuel included. Checked ${CHECKED}.`,
  },
  {
    q: "Do I need to book a taxi at Narita Airport?",
    a: "No for the fixed-fare taxis at the stand: tell the driver before you set off that you want the fixed fare. A booked car is worth it after a late landing, for a group with several suitcases, or if you want a driver waiting with a name board.",
  },
  {
    q: "Is a Narita taxi cheaper than the train for a family?",
    a: `Not per person. Four adults on the N'EX to Shinjuku pay ¥3,330 each, ¥13,320 in total; a booked Airport Taxi to Shinjuku is ${AT_NARITA_SHINJUKU} for the car (about ¥7,200 each). The car takes you to the door with the bags, which is what you are paying for.`,
  },
  {
    q: "How many suitcases fit in a Narita airport taxi?",
    a: "Airport Taxi's Alphard takes up to 5 passengers (2–4 recommended) and 1–4 suitcases or 3–5 golf bags; for more people or bags it arranges a larger vehicle through LINE. A standard Tokyo taxi is smaller.",
  },
  {
    q: "Can I cancel a booked Narita taxi?",
    a: "Airport Taxi cancellations and changes are free until 18:00 JST the day before (two days before for pick-ups between 1:00 and 4:00 a.m.). The driver waits 30 minutes free after your booked time at the airport.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/haneda-airport-taxi-fixed-fare", title: "Haneda Airport Taxi: Fixed Fares to Tokyo (2026)" },
  { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "Airport Taxi vs Limousine Bus vs Train in Tokyo" },
  { href: "/guides/transport/tokyo-airport-transfer", title: "Tokyo Airport Transfer Guide (2026): Narita & Haneda to the City" },
  { href: "/guides/transport/skyliner-vs-nex", title: "Skyliner or N'EX: Which Is Faster and Cheaper? (2026)" },
  { href: "/guides/transport/tokyo-airport-limousine-bus", title: "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026" },
  { href: "/guides/transport/narita-to-haneda-transfer", title: "Narita to Haneda Transfer: Bus & Train" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function NaritaAirportTaxiPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Narita Airport Taxi"
      h1={<>Narita Airport Taxi: <br />Fixed Fares to Tokyo and When to Book a Car</>}
      subtitle="The airport's fixed-fare taxis by zone, a booked flat-rate car with tolls included, and what a taxi costs per person against the train."
      badges={[`Checked ${CHECKED}`, "Narita Airport's zone fares", "Tolls in or out, stated"]}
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
              <p className={styles.verdictStatLabel}>Taxi stand (fixed fare)</p>
              <p className={styles.verdictStatValue}>¥23,500–¥38,500 + tolls</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Booked, to Shinjuku</p>
              <p className={styles.verdictStatValue}>{AT_NARITA_SHINJUKU}, tolls in</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Night (22:00–)</p>
              <p className={styles.verdictStatValue}>Surcharge on both</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            A <strong>Narita airport taxi</strong> to central Tokyo costs ¥23,500–¥38,500 at the airport&apos;s fixed-fare
            stand, by zone, with expressway tolls added on top and a surcharge from 22:00 to 5:00 — Shinjuku and
            Shibuya (Zone D) are ¥31,500 via Keiyo Road. <strong>Airport Taxi</strong>, a car booked online, charges{" "}
            {AT_NARITA_FROM}–¥33,300 by ward zone ({AT_NARITA_SHINJUKU} to Shinjuku and Shibuya from 17 Dec 2026) with tolls and
            fuel included, in a Toyota Alphard for up to 5
            people and 4 suitcases (+{AT_NIGHT} from 22:00 to 5:59). For one or two people travelling light, the N&apos;EX
            or the limousine bus is far cheaper. Checked {CHECKED}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-at-narita-top"
        href={airportTaxiUrls.fromNarita}
        label="Book a Narita airport taxi (Airport Taxi) →"
        heading={`Narita → Tokyo 23 wards, from ${AT_NARITA_FROM}`}
        more={[
          { href: airportTaxiUrls.toNarita, label: "Tokyo → Narita" },
          { href: airportTaxiUrls.rates, label: "Rates by area" },
        ]}
      >
        Tolls and fuel included, 24 hours, staff in English, Chinese and Japanese. The driver waits 30 minutes free
        at the airport; free cancellation until 18:00 the day before. Pay by card, Apple Pay or Google Pay.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Fixed fares</span>
        <h2 className={styles.sectionTitle}>How Much Is a Taxi from Narita Airport to Tokyo?</h2>
        <p className={styles.bodyText}>
          <strong>¥23,500 to ¥38,500 at the stand, plus tolls — the zone decides it.</strong> Narita&apos;s fixed-fare taxis
          need no booking; tell the driver you want the fixed fare before setting off. The fares assume the expressway,
          and tolls are paid on top.
        </p>
        <FactTable
          head={["Zone", "Wards / cities", "Via Keiyo Road", "Via Bayshore Freeway"]}
          verdict={["Most hotels are Zone C or D", "¥29,000–¥32,500 + tolls", `Booked: ${AT_NARITA_SHINJUKU} to Shinjuku incl. tolls`]}
          rows={zones.map((z) => [`Zone ${z.zone}`, z.wards, z.keiyo, z.bayshore])}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(NRT_TAXI_URL, "Narita Airport, Taxi (fixed fare taxi)")}. Tolls and
          other actual charges are added; a late-night and early-morning surcharge applies from 22:00 to 5:00, and the
          Aqua-Line costs extra.
        </p>
        <Stay22Map place="tokyoStation" />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Booked car</span>
        <h2 className={styles.sectionTitle}>What Does a Booked Narita Airport Taxi Cost?</h2>
        <p className={styles.bodyText}>
          <strong>{AT_NARITA_FROM}–¥33,300 from Narita by ward zone, tolls and fuel included.</strong> To Shinjuku and
          Shibuya ({AT_NARITA_SHINJUKU}) and to Chiyoda and Chuo ({AT_NARITA_FROM}) that is below the airport&apos;s own
          Zone C and D fares before tolls are even added; Nakano (¥33,300) is above the ¥31,500 Zone D fare before tolls. The car — a Toyota Alphard, or an
          equivalent large vehicle — is waiting when you land. Airport Taxi notes its table is for reference and the
          booking form shows the actual price.
        </p>
        <AirportTaxiZoneTable airport="narita" />
        <FactTable
          head={["Item", "Airport Taxi (booked)", "Source"]}
          rows={[
            ["Narita ⇄ Tokyo 23 wards", `${AT_NARITA_FROM}–¥33,300 per car by zone (table above), tolls and fuel included`, "Rates"],
            ["Narita ⇄ Musashino / Mitaka", "¥35,100", "Rates"],
            ["Narita ⇄ Yokohama (central)", "¥40,300", "Rates"],
            ["22:00–5:59", `+${AT_NIGHT}`, "Rates"],
            ["Same-day booking", `+${AT_SAME_DAY}; online up to 5 hours before, later via LINE`, "Rates, home"],
            ["Meet at the arrival gate with a name board", `+${AT_MEET} (otherwise at the taxi / hire-car stand)`, "Rates, home"],
            ["Waiting", "30 minutes free at the airport", "FAQ"],
            ["Capacity (Alphard)", "Up to 5 people (2–4 recommended); 1–4 suitcases or 3–5 golf bags", "Order page"],
            ["Child seats", "Not provided", "FAQ"],
            ["Cancellation", "Free until 18:00 JST the day before", "Order page"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(airportTaxiSources.rates, "Airport Taxi, rates")};{" "}
          {ext(airportTaxiSources.home, "Airport Taxi, home and FAQ")}.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={airportTaxiUrls.fromNarita}>Reserve the Narita pick-up →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Per person</span>
        <h2 className={styles.sectionTitle}>Is a Taxi from Narita Worth It?</h2>
        <p className={styles.bodyText}>
          <strong>For a family or group with suitcases, or after the last train and bus — otherwise the train wins on
          price.</strong> The N&apos;EX is ¥3,330 to Shinjuku and the limousine bus ¥3,600, so four adults pay ¥13,320–¥14,400
          between them against {AT_NARITA_SHINJUKU} for a booked car to a Shinjuku door. Two adults pay ¥6,660–¥7,200 by rail or bus.
        </p>
        <FactTable
          head={["Group", "N'EX to Shinjuku", "Limousine bus to Shinjuku", "Booked car to Shinjuku"]}
          rows={[
            ["1 adult", "¥3,330", "¥3,600", AT_NARITA_SHINJUKU],
            ["2 adults", "¥6,660", "¥7,200", `${AT_NARITA_SHINJUKU} (≈ ¥14,400 each)`],
            ["4 adults", "¥13,320", "¥14,400", `${AT_NARITA_SHINJUKU} (≈ ¥7,200 each)`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Rail and bus fares as read for our <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport
          transfer</Link> (JR East, 17 Nov 2026) and <Link href="/guides/transport/tokyo-airport-limousine-bus">limousine
          bus</Link> (Airport Limousine, 7 Dec 2026) guides. The whole comparison with late-night options is in{" "}
          <Link href="/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo">airport taxi vs limousine bus vs
          train</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Late landing</span>
        <h2 className={styles.sectionTitle}>What If You Land at Narita Late at Night?</h2>
        <p className={styles.bodyText}>
          <strong>Book the car before you fly.</strong> The last limousine bus from Narita Terminal 1 to Shinjuku leaves
          at 23:05, and immigration and baggage take 60–90 minutes after an international landing (Airport
          Taxi&apos;s own estimate). A taxi from the stand then costs the zone fare plus tolls plus the 22:00–5:00
          surcharge; the booked car to Shinjuku is {AT_NARITA_SHINJUKU} + {AT_NIGHT}. The driver waits 30 minutes free from the booked
          time, so set the pick-up time with the arrival formalities in mind. To message the driver from the arrivals
          hall you need data from the moment you land: Narita&apos;s rental counters for{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan">pocket WiFi in Japan</Link> are listed with their opening
          hours, or have the router delivered to your hotel.
        </p>
      </section>

      <InboundCta
        placement="a48-at-narita-bottom"
        href={airportTaxiUrls.fromNarita}
        label={`Book Narita → Tokyo from ${AT_NARITA_FROM} →`}
        heading="Landing at Narita with luggage?"
      >
        One price per ward zone, tolls included, booked in English before you fly.
      </InboundCta>
    </InboundGuideShell>
  );
}
