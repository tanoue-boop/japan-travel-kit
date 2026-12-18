import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

// Task jtk-20261207-A43 (day 1, run 8 Dec 2026). Every figure was read on 8 Dec 2026:
// iwatake-mountain-resort.com/winter/rates (rendered with Playwright), 2026-2027: season 18 Dec 2026-28 Mar 2027;
//   1 day adult 7,500 / child (elementary) 4,300 / senior 60+ 7,100; half day (AM to 13:00, PM from 12:00)
//   7,000 / 3,700 / 6,500; 2 days (consecutive) 13,200 / 7,300 / 12,100; online advance 1 day 6,800 / 3,900,
//   2 days 12,300 / 6,800; early-bird 1 day 5,700 / 3,600 on sale 1 Sep-13 Dec; season-in 1 day (18-25 Dec)
//   and spring 1 day (15-28 Mar) 5,500 adult & senior / 2,800 child; Kids' Ski Day (20 Dec, 17 Jan, 21 Feb,
//   21 Mar) child free; 1,000 yen deposit on the ticket, refunded on return; one preschool child free per adult;
//   sightseeing gondola round trip 3,300 / 1,700.
// iwatake-mountain-resort.com/access: free village shuttle 18 Dec 2026-28 Mar 2027 for resort users (get off at
//   "Iwatake Gondola"); Nagano-Hakuba express bus stops in front of the gondola; the Shinjuku-Hakuba highway bus
//   only calls there on the spring–autumn timetable (winter ends at Happo, re-read 2026-12-09, R08).
// alpico.co.jp Nagano-Hakuba winter timetable PDF (12 Dec 2026-26 Mar 2027) and fare PDF: Nagano Sta. East Exit
//   -> Hakuba Iwatake Mountain Resort 3,500 yen; the 8:05 (bound for Iwatake) arrives 9:40; Tsugaike-bound buses
//   stop at Iwatake Shinden (ryokan area), e.g. 8:25 -> 9:45.
const ROUTE = "/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = checkedLabel("2026-12-08");
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function HakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Hakuba Iwatake lift ticket"
      title="Hakuba Iwatake Lift Ticket Price 2026-27: Day & Online"
      description="Hakuba Iwatake lift ticket 2026-27: ¥7,500 a day for adults, ¥6,800 online in advance, ¥5,700 early bird to 13 Dec, ¥4,300 for children. Opens 18 Dec."
      h1={<>Hakuba Iwatake Lift Ticket Price 2026-27: <br />Day Pass &amp; Online Price</>}
      subtitle="What a day at Hakuba Iwatake costs in 2026-27, the online and early-bird prices, the season dates, and the bus from Nagano."
      badges={[`Checked ${CHECKED}`, "¥7,500 a day", "Opens 18 Dec"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Hakuba Iwatake one-day ticket is ¥7,500 for adults</strong> at the ticket centre, ¥4,300 for
            elementary school children and ¥7,100 for seniors aged 60 and over. Bought online in advance, it is ¥6,800
            (¥3,900 for children). The early-bird day ticket (¥5,700) is on sale only until 13 December 2026.
          </p>
          <p className={styles.bodyText}>
            The 2026-27 season runs from 18 December 2026 to 28 March 2027. From 18 to 25 December and from 15 to 28
            March the day ticket is ¥5,500. Every ticket carries a ¥1,000 deposit, refunded when you return it. Klook
            sells the day ticket with optional rental. Hakuba Iwatake, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: iwatakeLiftTicketRental.url, label: "Check the Iwatake lift ticket on Klook →" }}
      stats={[
        { label: "1 day, adult", value: "¥7,500" },
        { label: "Online in advance", value: "¥6,800" },
        { label: "Early bird (to 13 Dec)", value: "¥5,700" },
        { label: "Season-in / spring", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy before 13 December for ¥5,700; after that, booking online in advance saves
          ¥700 on the ¥7,500 window price.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Hakuba Iwatake lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Ticket-centre and online prices for 2026-27. Children are elementary school age; seniors are 60 and over
              with ID. One preschool child rides free with each adult. Two-day tickets run on consecutive days. Add a
              ¥1,000 deposit for the ticket, refunded on return in the winter season.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Child", "Senior 60+"],
            rows: [
              ["1 day", "¥7,500", "¥4,300", "¥7,100"],
              ["1 day, online in advance", "¥6,800", "¥3,900", "—"],
              ["Half day (AM or PM)", "¥7,000", "¥3,700", "¥6,500"],
              ["2 days (consecutive)", "¥13,200", "¥7,300", "¥12,100"],
              ["2 days, online in advance", "¥12,300", "¥6,800", "—"],
              ["Early bird 1 day (sale to 13 Dec)", "¥5,700", "¥3,600", "—"],
              ["Season-in / spring 1 day", "¥5,500", "¥2,800", "¥5,500"],
            ],
            note: (
              <>
                Official prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                Klook sells the day ticket, with rental as an option, at its own price.
              </>
            ),
          },
        },
        {
          label: "Season",
          title: "When does Hakuba Iwatake open?",
          body: (
            <p className={styles.bodyText}>
              The 2026-27 winter season runs from 18 December 2026 to 28 March 2027. The season-in rate covers 18-25
              December and the spring rate 15-28 March. The morning ticket runs from opening to 13:00 and the afternoon
              ticket from 12:00. On Kids&apos; Ski Day (20 Dec, 17 Jan, 21 Feb and 21 Mar) the child day ticket is free.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official price page</a>.
            </p>
          ),
          ctas: [{ href: iwatakeLiftTicketRental.url, label: "Book the Iwatake ticket on Klook →" }],
        },
        {
          label: "Access",
          title: "How do I get to Hakuba Iwatake?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From Nagano Station, the Alpico express bus to Hakuba stops in front of the Iwatake gondola. Inside Hakuba,
              a free village shuttle runs to the gondola from 18 December to 28 March for resort users.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Alpico Nagano-Hakuba bus</a>. The winter
              highway bus from Shinjuku ends at Happo and does not call at Iwatake; the{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" style={linkStyle}>Tokyo to Hakuba bus and shinkansen
              comparison</Link> has every fare and the stop for each resort.
            </p>
          ),
          table: {
            head: ["From", "Route", "Time", "Fare (adult)"],
            rows: [
              ["Nagano Station (East Exit)", "Alpico express bus to Hakuba Iwatake Mountain Resort", "8:05 → 9:40", "¥3,500"],
              ["Nagano Station (East Exit)", "Tsugaike-bound express bus to Iwatake Shinden (inns)", "e.g. 8:25 → 9:45", "¥3,500"],
              ["Hakuba Station / Happo", "Free village shuttle to the Iwatake gondola", "Shuttle timetable", "Free"],
              ["Busta Shinjuku", "Highway bus to Happo Bus Terminal (the Iwatake stop is spring–autumn only), then the village shuttle", "7:35 → Happo 12:48", "From ¥6,400 (winter)"],
            ],
            note: (
              <>
                Winter timetable 12 Dec 2026-26 Mar 2027, checked {CHECKED}.{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official access page</a>.
              </>
            ),
          },
          ctas: [{ href: naganoHakubaShuttleBus.url, label: "Book a Nagano-Hakuba transfer on Klook →" }],
        },
        {
          label: "Where to stay",
          title: "Where should I stay for Hakuba Iwatake?",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                The inns of Iwatake Shinden are at the foot of the slopes, and the Happo and Hakuba Station areas are a
                shuttle ride away with more restaurants. See{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>where to stay in Hakuba</Link> for the areas.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                  Hakuba hotels on Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  Compare Hakuba on Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Hakuba rental and other areas",
        intro: "Iwatake sits between Happo-one and Tsugaike in the Hakuba valley.",
        tours: [spicyHakubaSkiRental, naganoHakubaShuttleBus, tsugaikeLiftTicketRental],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the valley, see <Link href="/guides/attractions/hakuba-ski-tours" style={linkStyle}>Hakuba ski tours</Link>,{" "}
          <Link href="/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>Happo-one lift ticket prices</Link> and{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" style={linkStyle}>Tokyo to Hakuba</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Hakuba Iwatake lift ticket?",
          a: `A one-day adult ticket is ¥7,500 at the ticket centre and ¥6,800 online in advance in 2026-27. Children pay ¥4,300. Checked ${CHECKED}.`,
        },
        {
          q: "Is there an early-bird ticket?",
          a: "Yes. The early-bird day ticket is ¥5,700 for adults and ¥3,600 for children, on sale until 13 December 2026.",
        },
        {
          q: "When does Hakuba Iwatake open in 2026-27?",
          a: "On 18 December 2026, and the season runs to 28 March 2027. Until 25 December the day ticket is ¥5,500.",
        },
        {
          q: "Is there a deposit on the lift ticket?",
          a: "Yes, ¥1,000, refunded when you return the ticket in the winter season (not for dirty or damaged tickets).",
        },
        {
          q: "How do I get from Nagano Station to Hakuba Iwatake?",
          a: "Take the Alpico express bus from Nagano Station East Exit. The 8:05 runs to the Hakuba Iwatake Mountain Resort stop, arriving 9:40, for ¥3,500.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27" },
        { href: "/guides/attractions/tsugaike-kogen-lift-ticket", title: "Tsugaike Lift Ticket Prices" },
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "Where to Stay in Hakuba" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours" },
      ]}
      banner={{
        title: "Ski Hakuba Iwatake",
        desc: "A day ticket, rental optional.",
        label: "View the Iwatake ticket →",
      }}
    />
  );
}
