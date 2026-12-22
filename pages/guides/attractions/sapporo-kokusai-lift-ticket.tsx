import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  sapporoKokusaiSkiOtaruAquariumDayTour,
  newChitoseSapporoSharedTransfer,
  klookEsim,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { sapporoKokusaiLiftTicket, teineBusLiftTicket, shiroiKoibitoParkTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, run 28 Nov 2026). Every figure is from Sapporo Kokusai Ski Resort's own page, read by node fetch on 28 Nov 2026:
// sapporo-kokusai.jp/price/ (2026-27, counter / web: 1-day general, regular period 20 Nov 2026-31 Mar 2027,
// 7,000 / 6,700; spring 1 Apr-5 May 2027 6,500 / 6,200; senior 60+ 6,000 / 5,700; grand senior 65+ 5,700 / 5,400;
// junior and senior high school 4,000 / 3,700; elementary 2,800 / 2,500; preschool free with an IC card deposit;
// 4-hour general 6,500 / 6,200, spring 6,000 / 5,700; Sky Cabin round trip adult 3,200; IC card deposit 500 yen
// added; address 937 Jozankei, Minami-ku, Sapporo). No Klook price (403).
const ROUTE = "/guides/attractions/sapporo-kokusai-lift-ticket";
// 5 Dec 2026 (task jtk-20261205-C01): prices re-read unchanged on /price/; /access/ names the Hokkaido Chuo Bus /
// Jotetsu Bus "Kokusai Ski Resort Line" (reservation required, 20 Nov 2026-5 May 2027), with fares and times on the
// operators' own ski-bus pages: one way adult 2,200 from the Sapporo Station hotels (Keio Plaza-Tokyu REI), 1,900
// from Makomanai, 1,400 from Jozankei; 1 h 37 min from Sapporo Station; round-trip bus + 1-day lift pack 9,800.
// The top page showed the resort open 9:00-17:00 on 5 Dec; the planned opening was 20 Nov 2026.
// 22 Dec 2026 (task jtk-20261222-C01, second title change): /price/ re-read by node fetch — every 2026-27 price
// unchanged (1-day general 7,000 / web 6,700 to 31 Mar 2027). The title now leads with the official name and the
// 1-day price; the opening answers "how much is skiing in Sapporo" for this resort.
const CHECKED = checkedLabel("2026-12-05");
const PRICE_CHECKED = checkedLabel("2026-12-22");
const TITLE = "Sapporo Kokusai Lift Ticket 2026-27: 1-Day Pass ¥7,000";

// Same-day cards under the answer (no prices): the Kokusai + Otaru day tour, the airport transfer and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Day tour",
    label: sapporoKokusaiSkiOtaruAquariumDayTour.title,
    why: "Half a day on the snow at Sapporo Kokusai and half in Otaru, with the coach from Sapporo in the booking.",
    ctaLabel: "Check the Kokusai + Otaru tour →",
    url: sapporoKokusaiSkiOtaruAquariumDayTour.url,
  },
  {
    kind: "Airport transfer",
    label: newChitoseSapporoSharedTransfer.title,
    why: "The ski bus leaves from the Sapporo Station hotels — a shared transfer from New Chitose gets you there.",
    ctaLabel: "Check the Sapporo transfer →",
    url: newChitoseSapporoSharedTransfer.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The ski bus is reservation-only and the resort posts the day's lifts online — check both on your phone.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.sapporo-kokusai.jp/price/";
const HOURS = "https://www.sapporo-kokusai.jp/access/";
const BUS_URL = "https://teikan.chuo-bus.co.jp/en/ski_bus/sapporo-kokusai/";
const BUS_URL_JOTETSU = "https://www.jotetsu.co.jp/bus/ski_bus/kokusai_ski.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoKokusaiLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Sapporo Kokusai Lift Ticket"
      title={TITLE}
      description="Sapporo Kokusai lift ticket 2026-27: 1-day pass ¥7,000 for adults (¥6,700 online), 4 hours ¥6,500, season to 5 May. Ski bus from Sapporo Station ¥2,200."
      h1={<>Sapporo Kokusai Lift Ticket 2026-27: <br />1-Day Pass ¥7,000</>}
      subtitle="What a day at Sapporo Kokusai above Jozankei costs in 2026-27, by age, online against the counter, the ski bus from Sapporo and the Sky Cabin for non-skiers."
      badges={[`Checked ${CHECKED}`, "¥6,700 online", "Bus ¥2,200 from Sapporo"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Sapporo Kokusai 1-day lift pass is ¥7,000 for adults, or ¥6,700 bought online</strong>, from
            20 November 2026 to 31 March 2027, and ¥6,500 (¥6,200 online) from 1 April to 5 May 2027 (prices checked{" "}
            {PRICE_CHECKED}). With the reservation-only ski bus from the Sapporo Station hotels (¥2,200 each way, 1 hour
            37 minutes), a day of skiing from Sapporo comes to about ¥11,400 before rental. The 2026-27 season was
            scheduled to open on 20 November 2026 and the resort was open, 9:00–17:00, on 5 December.
          </p>
          <p className={styles.bodyText}>
            Elementary school children pay ¥2,800 and junior and senior high school students ¥4,000; preschool children
            ride free. Add a ¥500 deposit for the IC card, refunded when you return it. The resort is at Jozankei in
            Minami-ku, in the south of Sapporo city. Klook sells a Sapporo Kokusai lift ticket. Sapporo Kokusai and the bus
            operators, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: sapporoKokusaiLiftTicket.url, label: "Check the Sapporo Kokusai lift ticket on Klook →" }}
      underMainCta={<KlookSameDayCards heading="What else to book for a Sapporo Kokusai day" cards={SAME_DAY_CARDS} />}
      stats={[
        { label: "1 day online", value: "¥6,700" },
        { label: "1 day counter", value: "¥7,000" },
        { label: "Elementary", value: "¥2,800" },
        { label: "Season ends", value: "5 May 2027" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> one of the cheaper day tickets near Sapporo, with a long season; buy online to save
          ¥300 and bring the card back for the deposit.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Sapporo Kokusai lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Seniors aged 60 and over pay ¥6,000 (¥5,700 online), and those aged 65 and over ¥5,700 (¥5,400 online),
              with ID. A 4-hour ticket is ¥6,500 (¥6,200 online). The Sky Cabin gondola round trip is ¥3,200 for adults
              and can be ridden for sightseeing. Ride tickets are not sold online.
            </p>
          ),
          table: {
            head: ["1-day ticket", "Counter", "Online"],
            rows: [
              ["Answer: adult 1 day, main season", "¥7,000", "¥6,700"],
              ["Adult (20 Nov–31 Mar)", "¥7,000", "¥6,700"],
              ["Adult (1 Apr–5 May)", "¥6,500", "¥6,200"],
              ["Senior 60+", "¥6,000", "¥5,700"],
              ["Senior 65+", "¥5,700", "¥5,400"],
              ["Junior / senior high school", "¥4,000", "¥3,700"],
              ["Elementary school", "¥2,800", "¥2,500"],
              ["4 hours, adult", "¥6,500", "¥6,200"],
            ],
            note: (
              <>
                Last checked: 2026-12-05.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.{" "}
                Prices do not include the ¥500 IC card deposit. Klook sells the lift ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Season",
          title: "When does Sapporo Kokusai open for 2026-27?",
          body: (
            <p className={styles.bodyText}>
              The 2026-27 season was scheduled from 20 November 2026 to 5 May 2027, and the resort was open 9:00–17:00
              when checked on {CHECKED}. The regular price period runs to 31 March 2027 and the spring period from
              1 April. The resort is at 937 Jozankei, Minami-ku, Sapporo, above the Jozankei hot spring area.
            </p>
          ),
        },
        {
          label: "Bus",
          title: "Is there a bus from Sapporo to Sapporo Kokusai?",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes. Hokkaido Chuo Bus and Jotetsu Bus run the Kokusai Ski Resort Line from the Sapporo Station hotels via
              Makomanai and Jozankei, from 20 November 2026 to 5 May 2027. Seats must be reserved, and fares are one way
              only. The resort&apos;s{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>access page</a> also lists seasonal
              shuttles from Sapporo hotels.
            </p>
          ),
          table: {
            head: ["Kokusai Ski Resort Line", "Adult one way", "Time"],
            rows: [
              ["Answer: from the Sapporo Station hotels", "¥2,200", "1 h 37 min"],
              ["From Makomanai Station", "¥1,900", "—"],
              ["From Jozankei", "¥1,400", "—"],
              ["Round-trip bus + 1-day lift pack (bus operator)", "¥9,800", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-05.{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{BUS_URL}</a>{" "}·{" "}
                <a href={BUS_URL_JOTETSU} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{BUS_URL_JOTETSU}</a>.
                Stops in central Sapporo run from Keio Plaza Hotel to Sapporo Tokyu REI Hotel.
              </>
            ),
          },
          ctas: [{ href: sapporoKokusaiLiftTicket.url, label: "Book Sapporo Kokusai on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: Sapporo snow days and Otaru",
        intro: "Klook sells the other Sapporo ski days and a Kokusai day that adds the Otaru Aquarium.",
        tours: [sapporoKokusaiSkiOtaruAquariumDayTour, teineBusLiftTicket, shiroiKoibitoParkTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For the other resorts within reach of the city, see <Link href="/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>ski day trips from Sapporo</Link>.
          For the rest of the stay, see the <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>Sapporo 3-day itinerary</Link>, the{" "}
          <Link href="/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>Otaru day trip from Sapporo</Link> and{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Sapporo Kokusai lift ticket?",
          a: `A 1-day adult pass is ¥7,000 at the counter or ¥6,700 online from 20 Nov 2026 to 31 Mar 2027, and ¥6,500 (¥6,200 online) from 1 April to 5 May 2027; add a ¥500 IC card deposit. Checked ${PRICE_CHECKED}.`,
        },
        {
          q: "How much is skiing in Sapporo for a day?",
          a: "At Sapporo Kokusai, about ¥11,400 for an adult before rental: the ¥7,000 1-day lift pass plus the ¥2,200 ski bus each way from the Sapporo Station hotels. Buying the lift pass online saves ¥300.",
        },
        {
          q: "When does Sapporo Kokusai open for 2026-27?",
          a: "The season was scheduled from 20 November 2026 to 5 May 2027, with spring prices from 1 April; the resort was open 9:00–17:00 on 5 December 2026.",
        },
        {
          q: "How do I get to Sapporo Kokusai by bus?",
          a: "Reserve the Kokusai Ski Resort Line run by Hokkaido Chuo Bus and Jotetsu Bus: ¥2,200 one way for adults from the Sapporo Station hotels, about 1 hour 37 minutes. Checked 5 Dec 2026.",
        },
        {
          q: "How much is it for children, and can non-skiers ride the gondola?",
          a: "Elementary school children pay ¥2,800 (¥2,500 online); preschool children ride free but need an IC card with the deposit. Non-skiers can ride the Sky Cabin: ¥3,200 round trip for adults and ¥2,500 for elementary school children.",
        },
      ]}
      related={[
        { href: "/guides/attractions/sapporo-ski-day-trip", title: "Ski Day Trips from Sapporo" },
        { href: "/guides/attractions/sapporo-teine-lift-ticket", title: "Sapporo Teine Lift Ticket Prices" },
        { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "Otaru Day Trip from Sapporo" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "Kiroro Lift Ticket Prices" },
      ]}
      banner={{
        title: "Ski above Jozankei",
        desc: "A Sapporo Kokusai lift ticket.",
        label: "View the Sapporo Kokusai ticket →",
      }}
    />
  );
}
