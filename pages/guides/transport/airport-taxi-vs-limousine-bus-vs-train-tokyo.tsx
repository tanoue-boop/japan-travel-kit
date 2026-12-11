import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { AT_HANEDA_23, AT_NARITA_23, AT_NIGHT, INBOUND_CHECKED, airportTaxiSources, airportTaxiUrls } from "../../../lib/inbound-partners";
import { hanedaLimousineBus, keiseiSkylinerUrl, naritaExpressRoundTripUrl, naritaLimousineBus } from "../../../lib/klook-links";
import { FactTable, InboundCta, InboundGuideShell, ext, note, type Faq, type Related } from "../../../components/InboundGuide";

/**
 * Airport taxi vs limousine bus vs train, Tokyo — added 11 Dec 2026 (task jtk-20261211-A48),
 * for families, travellers with big luggage and late arrivals. Main button: Airport Taxi.
 *
 * Klook links: no new ad id (task rule). The N'EX and Skyliner links are the existing tracking
 * URLs from lib/klook-links.ts (aff_adid 1264853 / 1264854, also on tokyo-airport-transfer);
 * the limousine-bus links are the existing ?aid=119070 product links. They are plain <a>, not
 * KlookLink, so the URLs go out exactly as stored — this page has no entry in
 * data/klook-adids.json, and KlookLink would otherwise turn the two redirect links into the
 * un-labelled ?aid= form.
 *
 * Figures carried from the site's own transport guides, each read on the operators' sites:
 *  - tokyo-airport-transfer (17 Nov 2026): N'EX ¥3,140 Tokyo / ¥3,330 Shinjuku, from 53 min;
 *    Skyliner ¥2,580, 41 min to Keisei-Ueno; last Skyliner 23:00 weekdays / 22:40 weekends
 *    (28 Oct); Keikyu ¥330, 11 min to Shinagawa; Monorail ¥520, 13 min to Hamamatsucho.
 *  - tokyo-airport-limousine-bus (7 Dec 2026): Narita T1 → Shinjuku ¥3,600, 1 h 20–1 h 45,
 *    last 23:05; Haneda T3 → Shinjuku ¥1,400, 40–55 min, last 23:40; late-night access bus
 *    T3 0:20–2:20, ¥2,800; two pieces of hold luggage per person.
 * Read on 11 Dec 2026: Narita fixed-fare taxi zones (narita-airport.jp), Haneda fixed fares
 * (Tokyo Hire-Taxi Association 2026 chart), Airport Taxi rates (lib/inbound-partners.ts).
 */

const ROUTE = "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const NRT_TAXI_URL = "https://www.narita-airport.jp/en/access/taxi/";
const TOKYO_TAXI_URL = "https://www.taxi-tokyo.or.jp/teigaku/from.html";

const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

const TITLE = "Airport Taxi vs Limousine Bus vs Train | Japan Travel Kit";
const DESCRIPTION =
  "Airport taxi vs limousine bus vs train in Tokyo: per-person costs for families, suitcase rules and the last departures from Narita and Haneda at night.";

const faq: Faq[] = [
  {
    q: "Is a taxi or the train better from Narita for a family of four?",
    a: `On price, the train: four N'EX tickets to Shinjuku are ¥13,320 and four limousine-bus tickets ¥14,400, against ${AT_NARITA_23} for a booked car (tolls included) or ¥31,500 plus tolls at the fixed-fare stand. The car is worth the extra with small children, four large suitcases or a hotel far from a station. Checked ${CHECKED}.`,
  },
  {
    q: "Is the limousine bus good with lots of luggage?",
    a: "Yes — it is the cheapest way to arrive with big bags, because they go in the hold (two pieces per person) and the bus stops at hotels and main stations. On a train you carry them through stations, stairs and transfers in central Tokyo.",
  },
  {
    q: "What if my flight lands in Tokyo after 10 p.m.?",
    a: `From Narita, the last limousine bus to Shinjuku leaves Terminal 1 at 23:05 and the last Skyliner at 23:00 on weekdays (22:40 at weekends). From Haneda, the late-night access bus runs at 0:20, 1:00, 1:40 and 2:20 (¥2,800). After that it is a taxi with the night surcharge, or a car booked in advance (${AT_NARITA_23} from Narita, ${AT_HANEDA_23} from Haneda, +${AT_NIGHT} from 22:00).`,
  },
  {
    q: "Is a taxi from Haneda expensive?",
    a: `Less than from Narita: the fixed fare is ¥8,500 to Shibuya and ¥9,000 to Shinjuku plus tolls, or ${AT_HANEDA_23} booked with tolls included. For two people with light bags, the Keikyu Line (¥330 to Shinagawa) is far cheaper.`,
  },
];

const related: Related[] = [
  { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "Narita Airport Taxi: Fixed Fares to Tokyo (2026)" },
  { href: "/guides/transport/haneda-airport-taxi-fixed-fare", title: "Haneda Airport Taxi: Fixed Fares to Tokyo (2026)" },
  { href: "/guides/transport/tokyo-airport-transfer", title: "Tokyo Airport Transfer Guide (2026): Narita & Haneda to the City" },
  { href: "/guides/transport/tokyo-airport-limousine-bus", title: "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026" },
  { href: "/guides/transport/skyliner-vs-nex", title: "Skyliner or N'EX: Which Is Faster and Cheaper? (2026)" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery 2026: TA-Q-BIN from ¥1,600, Same-Day" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function AirportTaxiVsBusVsTrainPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Taxi vs Bus vs Train"
      h1={<>Airport Taxi vs Limousine Bus vs Train: <br />Narita and Haneda for Families, Big Bags and Late Arrivals</>}
      subtitle="What each option costs for one, two and four people, how it handles suitcases, and what still runs after a late landing."
      badges={[`Checked ${CHECKED}`, "Operators' own fares", "Per-person maths"]}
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
              <p className={styles.verdictStatLabel}>Travelling light</p>
              <p className={styles.verdictStatValue}>Train</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Suitcases, 1–2 people</p>
              <p className={styles.verdictStatValue}>Limousine bus</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Family / late night</p>
              <p className={styles.verdictStatValue}>Booked taxi</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>Airport taxi vs limousine bus vs train</strong> comes down to group size, bags and the clock. Alone or
            as a couple with light bags, the train is cheapest (Keikyu ¥330 from Haneda; Skyliner ¥2,580 or N&apos;EX
            ¥3,140–¥3,330 from Narita). With suitcases, the limousine bus puts them in the hold and stops at your hotel
            or station (¥3,600 Narita–Shinjuku, ¥1,400 from Haneda). For a family of four with big bags, or a landing
            after the last bus, a car booked ahead — {AT_NARITA_23} from Narita and {AT_HANEDA_23} from Haneda to any of
            the 23 wards, tolls included — costs about ¥5,675 or ¥3,675 a head. Checked {CHECKED}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-at-compare-top"
        href={airportTaxiUrls.home}
        label="Book a flat-rate airport taxi (Airport Taxi) →"
        heading="For families, big bags and late landings"
        more={[
          { href: airportTaxiUrls.fromNarita, label: `From Narita, ${AT_NARITA_23}` },
          { href: airportTaxiUrls.fromHaneda, label: `From Haneda, ${AT_HANEDA_23}` },
        ]}
      >
        One price per car to any of Tokyo&apos;s 23 wards, tolls included, in an Alphard for up to 5 people and 4
        suitcases. 24 hours; the driver waits 30 minutes free; free cancellation until 18:00 the day before.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Narita</span>
        <h2 className={styles.sectionTitle}>Narita to Tokyo: Taxi vs Bus vs Train</h2>
        <p className={styles.bodyText}>
          <strong>The train is fastest to a station, the bus easiest with bags, the car the only door-to-door
          option.</strong> Fares are per adult except the car, which is per vehicle.
        </p>
        <FactTable
          head={["Option", "Fare", "Time", "Luggage", "Last departure"]}
          verdict={["Bus with bags; car for 4", "Train from ¥2,580", "Train 41–53 min", "Bus holds 2 per person", "Booked car any hour"]}
          rows={[
            ["Keisei Skyliner", "¥2,580", "41 min to Keisei-Ueno", "You carry it", "23:00 weekdays, 22:40 weekends"],
            ["Narita Express (N'EX)", "¥3,140 Tokyo; ¥3,330 Shinjuku", "From 53 min to Tokyo", "Racks in the car", "—"],
            ["Airport Limousine Bus", "¥3,600 Shinjuku; ¥3,100 Tokyo Station", "1 h 20–1 h 45 to Shinjuku", "Hold, 2 pieces each", "23:05 T1 → Shinjuku"],
            ["Fixed-fare taxi (stand)", "¥23,500–¥38,500 by zone + tolls", "Traffic", "Boot of a taxi", "Any hour (+ night surcharge)"],
            ["Airport Taxi (booked)", `${AT_NARITA_23} per car, tolls in`, "Traffic", "Alphard: 1–4 suitcases", `Any hour (+${AT_NIGHT} 22:00–5:59)`],
          ]}
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", gap: "0.5rem", flexWrap: "wrap" }}>
          <a href={keiseiSkylinerUrl} {...kBtn} className={styles.pickCta}>Skyliner ticket (Klook) →</a>
          <a href={naritaExpressRoundTripUrl} {...kBtn} className={styles.pickCta}>N&apos;EX round trip (Klook) →</a>
          <a href={naritaLimousineBus.url} {...kBtn} className={styles.pickCta}>Narita limousine bus (Klook) →</a>
        </div>
        <p className={styles.bodyText} style={note}>
          Taxi zones: {ext(NRT_TAXI_URL, "Narita Airport, Taxi")} (read {INBOUND_CHECKED}); booked car:{" "}
          {ext(airportTaxiSources.rates, "Airport Taxi, rates")} ({INBOUND_CHECKED}). Rail and bus fares as read for our{" "}
          <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer</Link> and{" "}
          <Link href="/guides/transport/tokyo-airport-limousine-bus">limousine bus</Link> guides.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Haneda</span>
        <h2 className={styles.sectionTitle}>Haneda to Tokyo: Taxi vs Bus vs Train</h2>
        <p className={styles.bodyText}>
          <strong>Haneda is close enough that a taxi is a fair option for two, and the train costs a few hundred
          yen.</strong>
        </p>
        <FactTable
          head={["Option", "Fare", "Time", "Luggage", "Late night"]}
          verdict={["Train for light bags", "Keikyu ¥330", "11 min to Shinagawa", "Bus or car with suitcases", "Night bus or car"]}
          rows={[
            ["Keikyu Airport Line", "¥330 to Shinagawa", "11 min from T3", "You carry it", "—"],
            ["Tokyo Monorail", "¥520 to Hamamatsucho", "13 min", "You carry it", "—"],
            ["Airport Limousine Bus", "¥1,400 to Shinjuku", "40–55 min", "Hold, 2 pieces each", "Last 23:40; night bus 0:20–2:20, ¥2,800"],
            ["Fixed-fare taxi (stand)", "¥7,600–¥14,000 by ward + tolls (Shinjuku ¥9,000)", "Traffic", "Boot of a taxi", "Night fixed fare (Shinjuku ¥10,700)"],
            ["Airport Taxi (booked)", `${AT_HANEDA_23} per car, tolls in`, "Traffic", "Alphard: 1–4 suitcases", `+${AT_NIGHT} 22:00–5:59`],
          ]}
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={hanedaLimousineBus.url} {...kBtn} className={styles.pickCta}>Haneda limousine bus (Klook) →</a>
        </div>
        <p className={styles.bodyText} style={note}>
          Taxi fixed fares: {ext(TOKYO_TAXI_URL, "Tokyo Hire-Taxi Association, Haneda fixed fares")} (2026 chart, read{" "}
          {INBOUND_CHECKED}). Rail and bus fares as read for our airport guides (Keikyu and Monorail 25 Oct, Airport
          Limousine 7 Dec 2026).
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Families</span>
        <h2 className={styles.sectionTitle}>Which Is Cheapest for a Family of Four?</h2>
        <p className={styles.bodyText}>
          <strong>Still the train or bus, by about ¥8,300–¥9,400 from Narita — but the booked car takes the whole family
          and four suitcases to the door.</strong> From Haneda the gap is small enough that the car often wins on
          comfort alone. Child fares on the train and bus are half, which widens the gap for families with children.
        </p>
        <FactTable
          head={["4 adults to Shinjuku", "Total", "Per person"]}
          rows={[
            ["Narita: N'EX", "¥13,320", "¥3,330"],
            ["Narita: limousine bus", "¥14,400", "¥3,600"],
            ["Narita: booked Airport Taxi", AT_NARITA_23, "≈ ¥5,675"],
            ["Narita: fixed-fare taxi (Zone D, Keiyo Road)", "¥31,500 + tolls", "≈ ¥7,875 + tolls"],
            ["Haneda: limousine bus", "¥5,600", "¥1,400"],
            ["Haneda: fixed-fare taxi", "¥9,000 + tolls", "≈ ¥2,250 + tolls"],
            ["Haneda: booked Airport Taxi", AT_HANEDA_23, "≈ ¥3,675"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          A standard Tokyo taxi seats four with limited boot space; Airport Taxi&apos;s Alphard takes up to 5 people
          (2–4 recommended) and 1–4 suitcases, and it does not provide child seats.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Late landing</span>
        <h2 className={styles.sectionTitle}>What Runs After a Late Landing?</h2>
        <p className={styles.bodyText}>
          <strong>From Narita, very little after 23:00; from Haneda, a night bus until 2:20.</strong> Airport Taxi
          allows 60–90 minutes from an international landing to the exit, so a 22:00 touchdown at Narita can miss the 23:05 bus.
          The fixed-fare taxis at both airports add a night surcharge from 22:00; a booked car adds {AT_NIGHT} and is
          waiting when you come out. For the details by airport, see{" "}
          <Link href="/guides/transport/narita-airport-taxi-fixed-fare">Narita airport taxi</Link> and{" "}
          <Link href="/guides/transport/haneda-airport-taxi-fixed-fare">Haneda airport taxi</Link>.
        </p>
      </section>

      <InboundCta
        placement="a48-at-compare-bottom"
        href={airportTaxiUrls.home}
        label="Check your airport taxi price →"
        heading="Arriving with family or late?"
      >
        Enter the pick-up and drop-off to see the price for your address, tolls included, before you fly.
      </InboundCta>
    </InboundGuideShell>
  );
}
