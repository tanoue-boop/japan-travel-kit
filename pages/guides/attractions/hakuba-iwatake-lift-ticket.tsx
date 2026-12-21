import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import HakubaLiftNextSteps from "../../../components/HakubaLiftNextSteps";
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
// Task jtk-20261221-F01 (21 Dec 2026): /winter/rates re-read with Playwright, every price above unchanged; the
//   early-bird (sale 9/1-12/13) has ended. News 2026-12-16 "12月18日（金）～ 営業内容について": the season opened on
//   18 Dec for sightseeing only (not enough snow to ski; slopes open in stages). /winter/course_lift (updated
//   2026-12-19 07:45): every run closed. Hakuba Valley ticket 11,100 (13+) from happo-one.jp/en/ticket/ (21 Dec).
const ROUTE = "/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = checkedLabel("2026-12-21");
const NEWS = "https://iwatake-mountain-resort.com/news";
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
      description="Hakuba Iwatake lift ticket 2026-27: ¥5,500 a day to 25 Dec, then ¥6,800 online or ¥7,500 at the window; children ¥4,300. Open to 28 Mar; early bird ended."
      h1={<>Hakuba Iwatake Lift Ticket Price 2026-27: <br />Day Pass &amp; Online Price</>}
      subtitle="What a day at Hakuba Iwatake costs now, which ticket is cheapest on your dates, whether you can ski yet, and the bus from Nagano."
      badges={[`Checked ${CHECKED}`, "¥5,500 to 25 Dec", "Open until 28 Mar"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="iwatake" />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>The cheapest Hakuba Iwatake one-day ticket you can buy now is ¥5,500 for adults</strong> — the
            season-in rate for 18–25 December 2026 (¥2,800 for children). From 26 December it is <strong>¥6,800 bought
            online in advance</strong> or ¥7,500 at the ticket centre (children ¥3,900 / ¥4,300), and from 15 to 28
            March 2027 it drops back to ¥5,500. The ¥5,700 early-bird ticket ended on 13 December 2026.
          </p>
          <p className={styles.bodyText}>
            The 2026-27 season runs from 18 December 2026 to 28 March 2027, but on 21 December the resort was open for
            sightseeing only: the slopes need more snow and open in stages, announced on its site. Every ticket
            carries a ¥1,000 deposit, refunded when you return it. Klook sells the day ticket with optional rental.
            Last checked: 21 December 2026 (Hakuba Iwatake official rates page).
          </p>
        </>
      }
      main={{ href: iwatakeLiftTicketRental.url, label: "Check the Iwatake lift ticket on Klook →" }}
      stats={[
        { label: "1 day, 18–25 Dec", value: "¥5,500" },
        { label: "Online in advance (from 26 Dec)", value: "¥6,800" },
        { label: "Ticket centre", value: "¥7,500" },
        { label: "Spring (15–28 Mar)", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> until 25 December the ¥5,500 season-in ticket is the cheapest; from 26 December
          book online in advance (¥6,800, or ¥6,150 a day on the 2-day ticket) rather than paying ¥7,500 at the window.
        </>
      }
      sections={[
        {
          label: "Cheapest by date",
          title: "Which Iwatake ticket is cheapest on my dates?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              It depends on the day you ski: the season-in and spring rates beat the online price, and the online
              price beats the ticket centre for the rest of the season.
            </p>
          ),
          table: {
            head: ["Ski dates", "Cheapest adult 1-day ticket", "Child", "Instead of"],
            rows: [
              ["18–25 Dec 2026", "Season-in 1-day ¥5,500", "¥2,800", "¥7,500 window"],
              ["26 Dec 2026 – 14 Mar 2027", "Online in advance ¥6,800 (2 days ¥12,300)", "¥3,900", "¥7,500 window"],
              ["15–28 Mar 2027", "Spring 1-day ¥5,500", "¥2,800", "¥7,500 window"],
              ["Early bird (ended 13 Dec 2026)", "¥5,700 — no longer sold", "¥3,600", "—"],
            ],
            note: (
              <>
                Last checked: 21 December 2026.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>iwatake-mountain-resort.com/winter/rates</a>.
              </>
            ),
          },
        },
        {
          label: "Price",
          title: "How much is a Hakuba Iwatake lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥7,500 for an adult day at the ticket centre and ¥6,800 online in advance. Children are elementary school
              age; seniors are 60 and over with ID. One preschool child rides free with each adult. Two-day tickets run
              on consecutive days. Add a ¥1,000 deposit for the ticket, refunded on return in the winter season.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Child", "Senior 60+"],
            rows: [
              ["1 day, season-in (18–25 Dec) / spring (15–28 Mar)", "¥5,500", "¥2,800", "¥5,500"],
              ["1 day, online in advance", "¥6,800", "¥3,900", "—"],
              ["1 day, ticket centre", "¥7,500", "¥4,300", "¥7,100"],
              ["Half day (AM or PM)", "¥7,000", "¥3,700", "¥6,500"],
              ["2 days (consecutive)", "¥13,200", "¥7,300", "¥12,100"],
              ["2 days, online in advance", "¥12,300", "¥6,800", "—"],
              ["Early bird 1 day (ended 13 Dec 2026)", "¥5,700", "¥3,600", "—"],
            ],
            note: (
              <>
                Last checked: 21 December 2026.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                The Hakuba Valley ticket (¥11,100 a day for ages 13 and over) also covers Iwatake. Klook sells the day ticket, with rental as an option, at its own price.
              </>
            ),
          },
        },
        {
          label: "Season",
          title: "Is Hakuba Iwatake open for skiing now?",
          body: (
            <p className={styles.bodyText}>
              Not yet on 21 December 2026. The winter season began on 18 December for sightseeing only — the gondola,
              the views and the activities — because the runs lacked snow; the resort opens slopes in stages as snow
              falls and posts each change on its news page. The season is set to run until 28 March 2027. The morning
              ticket runs from opening to 13:00 and the afternoon ticket from 12:00. On Kids&apos; Ski Day (17 Jan, 21
              Feb and 21 Mar) the child day ticket is free.{" "}
              <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>Official opening notice</a>.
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
          a: `A one-day adult ticket is ¥5,500 from 18 to 25 December 2026, then ¥6,800 online in advance or ¥7,500 at the ticket centre, and ¥5,500 again from 15 to 28 March 2027. Children pay ¥2,800, ¥3,900 or ¥4,300. Checked ${CHECKED}.`,
        },
        {
          q: "Is there still an Iwatake early-bird ticket?",
          a: "No — the early-bird day ticket (¥5,700 for adults, ¥3,600 for children) ended on 13 December 2026. The cheapest now is the ¥5,500 season-in ticket to 25 December, then ¥6,800 online in advance.",
        },
        {
          q: "Is Hakuba Iwatake open for skiing?",
          a: "Not yet on 21 December 2026: the season began on 18 December for sightseeing only because the runs lacked snow, and slopes open in stages as snow falls. The season is set to run until 28 March 2027.",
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
