import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, run 28 Nov 2026). Every figure is from Hakuba Tsugaike Mountain Resort's own page, read by node fetch on 28 Nov 2026:
// tsugaike.gr.jp/snow/price (2026-27, window: 1-day adult (junior high and over) 9,800, child (elementary) 7,000,
// senior 60+ 8,000, youth (junior and senior high school, student ID) 8,000; window sales 12 Dec 2026-22 Mar 2027,
// web charge from 1 Dec; 2-day 17,400 / 12,200 / 14,300, consecutive days only; morning or afternoon 7,800 / 5,500
// / 6,400; beginner area 1-day 5,900 / 4,100; first-ski and spring 1-day 8,000 / 5,600 (season start-11 Dec 2026,
// 23 Mar-5 May 2027); early-bird 1-day 6,500 / 4,600 on sale 1 Sep-30 Nov 2026; no night skiing in 2026-27;
// one preschool child free per adult; gondola Eve round trip 5,200 / 2,800). No Klook price (403).
// Task jtk-20261221-F01 (21 Dec 2026): /snow/price re-read with Playwright, prices unchanged, early bird marked as sold
// 1 Sep-30 Nov. tsugaike.gr.jp/archives/19361 (19 Dec 2026 18:00): the first-ski rate (planned 1-11 Dec) is extended
// from 12 Dec with no end date, adult 8,000 / child 5,600; open runs Hannoki upper and Tsuganomori, lifts Eve gondola,
// Hannoki high-speed pair, Tsuga No. 2 pair. Hakuba Valley ticket 11,100 (13+) from happo-one.jp/en/ticket/.
const ROUTE = "/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = checkedLabel("2026-12-21");
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const NOTICE = "https://www.tsugaike.gr.jp/archives/19361";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function TsugaikeKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Tsugaike lift ticket"
      title="Tsugaike Lift Ticket Prices 2026-27: Day Pass"
      description="Tsugaike lift ticket 2026-27: ¥8,000 a day now (first-ski rate, extended), ¥9,800 in the main season, ¥7,000 for children. Early bird ended 30 Nov."
      h1={<>Tsugaike Lift Ticket Prices 2026-27: <br />Day Pass</>}
      subtitle="What a day at Hakuba Tsugaike costs now, the extended first-ski rate, the main-season and spring prices, the beginner ticket, and what is open."
      badges={[`Checked ${CHECKED}`, "¥8,000 a day now", "No night skiing"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="tsugaike" />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>A Tsugaike one-day ticket costs ¥8,000 for adults right now</strong> (¥5,600 for elementary school
            children): Tsugaike has extended its first-ski rate from 12 December 2026 with no end date set yet, because
            only the top of the mountain is skiable. When the main-season price starts it is <strong>¥9,800 at the
            window</strong> (¥7,000 children, ¥8,000 seniors 60+), until 22 March 2027; from 23 March to 5 May it is
            ¥8,000 again. The ¥6,500 early-bird ticket ended on 30 November 2026.
          </p>
          <p className={styles.bodyText}>
            On 19 December the runs from the gondola top (upper Hannoki and Tsuganomori) were open, with three lifts
            running. A 2-day ticket is ¥17,400 (¥8,700 a day), and there is no night skiing in 2026-27. Klook sells the
            day ticket with optional gear rental. Last checked: 21 December 2026 (Tsugaike official price page and
            notice of 19 December).
          </p>
        </>
      }
      main={{ href: tsugaikeLiftTicketRental.url, label: "Check the Tsugaike lift ticket on Klook →" }}
      stats={[
        { label: "1 day now (first-ski rate)", value: "¥8,000" },
        { label: "1 day, main season", value: "¥9,800" },
        { label: "2 days (per day)", value: "¥8,700" },
        { label: "Spring (from 23 Mar)", value: "¥8,000" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> while the extended first-ski rate lasts, a day is ¥8,000; in the main season the
          2-day ticket (¥8,700 a day) or the ¥5,900 beginner-area ticket are the ways to pay less than ¥9,800.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Tsugaike lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥8,000 for an adult day while the first-ski rate lasts, then ¥9,800 at the window. Two-day tickets are
              valid for two consecutive days only. One preschool child rides free with each adult. Seniors must show
              proof of age on the day. Web tickets (top-ups) need an IC card from a previous visit, so first-time
              visitors buy at the window or through a package.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Child (elementary)", "Senior 60+"],
            rows: [
              ["1 day now — first-ski rate (extended from 12 Dec, end date not set)", "¥8,000", "¥5,600", "—"],
              ["1 day, main season (to 22 Mar)", "¥9,800", "¥7,000", "¥8,000"],
              ["2 days (consecutive)", "¥17,400", "¥12,200", "¥14,300"],
              ["Morning or afternoon", "¥7,800", "¥5,500", "¥6,400"],
              ["Beginner area, 1 day", "¥5,900", "¥4,100", "—"],
              ["1 day, spring (23 Mar – 5 May)", "¥8,000", "¥5,600", "—"],
              ["Early bird 1 day (ended 30 Nov 2026)", "¥6,500", "¥4,600", "—"],
            ],
            note: (
              <>
                Last checked: 21 December 2026.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>tsugaike.gr.jp/snow/price</a>{" "}
                and the{" "}
                <a href={NOTICE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>19 December notice</a>.{" "}
                The Hakuba Valley ticket (¥11,100 a day for ages 13 and over) also covers Tsugaike. Klook sells the lift ticket, with rental as an option, at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "When do the rates apply, and what is open now?",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              The first-ski rate was planned for 1–11 December 2026 and has been extended from 12 December until further
              notice; on 19 December the open runs were upper Hannoki and Tsuganomori from the gondola top, with the
              Eve gondola, the Hannoki high-speed pair and the Tsuga No. 2 pair lifts running, and the lower slopes closed
              for lack of snow. The main-season window price runs to 22 March 2027 and the spring rate from 23 March to
              5 May. The morning ticket runs from opening to 13:00 and the afternoon ticket from 12:00 to closing. Night
              skiing is cancelled for the 2026-27 season.{" "}
              <a href={NOTICE} target="_blank" rel="noopener" style={linkStyle}>Official notice</a>.
            </p>
          ),
          ctas: [{ href: tsugaikeLiftTicketRental.url, label: "Book the Tsugaike ticket on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: Hakuba transfers and other areas",
        intro: "Tsugaike is at the northern end of the Hakuba valley, on the same buses as the other resorts.",
        tours: [tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental],
      }}
      links={
        <p className={styles.bodyText}>
          For access from Tokyo and the other resorts, see <Link href="/guides/attractions/hakuba-ski-tours" style={linkStyle}>Hakuba ski tours</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. To sleep near Tsugaike or the other resorts, see{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>where to stay in Hakuba</Link>. For another Nagano resort, see{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" style={linkStyle}>Nozawa Onsen ski</Link>; for the next resort south, see{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>Hakuba Iwatake lift ticket prices</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Tsugaike lift ticket?",
          a: `A one-day adult ticket is ¥8,000 now (the first-ski rate, extended from 12 December 2026 until further notice), ¥9,800 at the window in the main season to 22 March 2027, and ¥8,000 again from 23 March to 5 May. Checked ${CHECKED}.`,
        },
        {
          q: "Is there still a Tsugaike early-bird ticket?",
          a: "No — the early-bird one-day ticket (¥6,500 for adults, ¥4,600 for children) ended on 30 November 2026. The cheapest full-mountain day ticket now is the ¥8,000 first-ski rate; in the main season the 2-day ticket works out at ¥8,700 a day.",
        },
        {
          q: "Is there night skiing at Tsugaike?",
          a: "No. Tsugaike says night skiing is cancelled for the 2026-27 season.",
        },
        {
          q: "Do children ski free?",
          a: "One preschool child rides free with each adult. Elementary school children pay ¥7,000 a day.",
        },
        {
          q: "Can I buy online on my first visit?",
          a: "The web tickets are top-ups for an IC card from a previous visit. First-time visitors buy at the window or through a package such as the Klook ticket.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours" },
        { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27" },
        { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba 47 & Goryu Lift Pass Prices 2026-27" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "Nozawa Onsen Ski" },
      ]}
      banner={{
        title: "Ski the north of the Hakuba valley",
        desc: "A Tsugaike day ticket, rental optional.",
        label: "View the Tsugaike ticket →",
      }}
    />
  );
}
