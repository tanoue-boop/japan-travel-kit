import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import HakubaLiftNextSteps from "../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, run 28 Nov 2026). Every figure is from Hakuba Happo-one's own page, read by node fetch on 28 Nov 2026:
// happo-one.jp/en/ticket/ (2026-27 ticket window, adult 18-64 / child 6-17 / senior 65+: early season 1-18 Dec
// 2026 1-day 6,400 / 3,200 / 6,000; peak season 19 Dec 2026-22 Mar 2027 1-day 9,800 / 4,900 / 9,500, 2-day
// 19,600 / 9,800 / 19,000, half-day 8,100 / 4,050; spring 23 Mar-5 May 2027 1-day 6,400 / 3,200 / 6,000; web
// top-up 1-day peak 9,500; early bird web tickets until 30 Nov; preschool children free; two-day tickets usable on
// two non-consecutive days; Hakuba Valley Ticket adult 13+ / child 6-12: 1-day 11,100 / 6,400, 2-day 21,800 /
// 12,500, 3-day 32,200 / 18,100, 5-day 53,400 / 29,700, 10 resorts, free Hakuba Valley bus on ski days).
// No Klook price (403).
// Task jtk-20261203-C01 (3 Dec 2026, CTR): title / description / H1 / answer / FAQ only. Re-read by node fetch on
// 3 Dec 2026: happo-one.jp/en/ticket/ unchanged (peak 1-day adult 9,800, early 1-18 Dec 6,400); happo-one.jp/ticket/
// (Japanese) lists the online early-bird tickets as sold 1 Oct-30 Nov 2026 and marked 販売期間終了: My Number card
// 1-day 6,400 (Japanese ID holders) and a 2-day ticket open to anyone at 16,600. The English page no longer shows an
// early-bird banner.
// Task jtk-20261211-C02 (11 Dec 2026, CTR): happo-one.jp/en/ticket/ and /ticket/ re-read, prices unchanged (1-day
// 6,400 early / 9,800 peak / 6,400 spring; web top-up 6,200 early, 9,500 peak; half-day 8,100 / 4,050; early bird
// 1 Oct-30 Nov 販売期間終了). No night ticket or night lift on the ticket page, the lift page (happo-one.jp/gelande/lift)
// or the news (the ナイター券 page under /mobile/ticket/ is from c. 2015-16). happo-one.jp/news/40106/ (11 Dec 2026):
// the ski area stays closed for lack of snow from 12 Dec, reopening date to be announced; the gondola and Alpen Quad
// run for sightseeing. Lift hours from happo-one.jp/gelande/lift (status of 8 Dec 2026, 8:00).
// hakubavalley.com/info_en/5844/: Goryu night skiing 2025-26, 18:00-21:30, Toomi and Iimori slopes.
// Task jtk-20261221-F01 (21 Dec 2026): happo-one.jp/en/ticket/ re-read with Playwright, prices unchanged.
// happo-one.jp/news/39887/ (20 Dec 2026, "12月21日(月)～スキー場営業情報"): open runs Usagidaira, Kurobishi (No. 2
// lift side) and the Usagidaira Bunny Area, lower area closed (ride the gondola down); 初滑り料金 to 25 Dec: adult
// 6,400 / child 3,200 / senior 6,000; Bunny Area (gondola round trip) 4,100 / 2,800. Title: "& Early Bird" removed
// (factual correction; 2 earlier title changes).
// Task jtk-20261229-C01 (29 Dec 2026, CTR type F): title and H1 unchanged (changed 3 times). happo-one.jp/en/ticket/
// and /ticket/ re-read by node fetch: peak 19 Dec 2026-22 Mar 2027 1-day 9,800 / 4,900 / 9,500 (senior at the window
// only), web new 1-day 9,800, web top-up 1-day 9,500 / 4,750, half-day 8,100 / 4,050; spring 6,400. happo-one.jp/news/39887/
// (now "12月28日(月)～スキー場営業情報", 27 Dec 2026): 1-day adult 9,800 / child 4,900 / senior 9,500 from 28 Dec; open runs
// Usagidaira, Kurobishi, Panorama, Skyline and the Usagidaira Bunny Area; lower area not skiable (ride the gondola down).
// The past "¥6,400 to 25 Dec" and "early bird ended 30 Nov" left the description, the opening and the FAQ.
const ROUTE = "/guides/attractions/hakuba-happo-one-lift-ticket";
const CHECKED = checkedLabel("2026-12-29");
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/39887/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function HakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<><HakubaLiftNextSteps place="hakuba" /><WinterSkiSameDayCards page="hakuba" /></>}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Hakuba Happo-One lift pass"
      title="Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day"
      description="Happo-One lift pass now and in January 2027: 1-day ¥9,800 adult, ¥4,900 child 6–17, ¥9,500 senior; web top-up ¥9,500. Peak rate to 22 Mar. Checked 29 Dec."
      h1={<>Hakuba Happo-One Lift Pass 2026-27: <br />¥9,800/Day</>}
      subtitle="What a day at Happo-one costs now and in each season of 2026-27, the child and senior rates, what is open, and when the Hakuba Valley ticket is worth it."
      badges={[`Checked ${CHECKED}`, "¥9,800 now and in January", "Web top-up ¥9,500"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>A Happo-One 1-day lift pass is ¥9,800 for adults (18–64) now and through January</strong>, the
            peak-season price that runs to 22 March 2027. <strong>Children aged 6–17 pay ¥4,900</strong> and seniors 65
            and over ¥9,500 (at the ticket window, with photo ID); children aged 5 and under ride free.{" "}
            <strong>Online, a new 1-day web ticket is ¥9,800 and a top-up on an IC ticket you already have is
            ¥9,500</strong> (child ¥4,750). The spring rate of ¥6,400 starts on 23 March 2027. Checked 29 December 2026
            on Happo-one&apos;s ticket page and its 28 December operating notice.
          </p>
          <p className={styles.bodyText}>
            <strong>Snow status:</strong> from 28 December 2026 the Usagidaira, Kurobishi, Panorama and Skyline runs and
            the beginner Bunny Area are open; the lower slopes are not skiable yet, so you ride the gondola down (
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>official notice</a>). Happo-one lists no night
            skiing for 2026-27. If you want to ski other resorts in the valley, the Hakuba Valley ticket is ¥11,100 a day
            for adults and covers ten ski areas plus the Hakuba Valley bus. Klook sells a Happo-one package with the
            round-trip bus from Tokyo, the lift ticket and rental. Last checked: 29 December 2026 (Hakuba Happo-one
            official ticket page and notice).
          </p>
        </>
      }
      main={{ href: hakubaHapponeBusLiftRental.url, label: "Check the Happo-one package on Klook →" }}
      stats={[
        { label: "1 day, web top-up", value: "¥9,500" },
        { label: "1 day, peak", value: "¥9,800" },
        { label: "Child 6–17, peak", value: "¥4,900" },
        { label: "Valley ticket", value: "¥11,100" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> stay on the Happo-one ticket if you will ski only Happo-one; pay ¥1,300 more for the
          Valley ticket on days you plan to move to Goryu, Tsugaike or Iwatake.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Happo-One lift pass in 2026-27?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Ticket window prices. Children are aged 6–17 (junior and senior high school students show a student ID).
              Two-day tickets can be used on two days that are not consecutive. If the lifts close for weather you can
              use the ticket on another date, but there are no refunds. Web top-ups for an existing IC ticket are
              slightly cheaper (¥9,500 a day at peak).
            </p>
          ),
          table: {
            head: ["Ticket", "Adult 18–64", "Child 6–17", "Senior 65+"],
            rows: [
              ["1 day, first-ski rate (ended 25 Dec)", "¥6,400", "¥3,200", "¥6,000"],
              ["1 day, peak (to 22 Mar)", "¥9,800", "¥4,900", "¥9,500"],
              ["2 days, peak", "¥19,600", "¥9,800", "¥19,000"],
              ["Half day, peak", "¥8,100", "¥4,050", "—"],
              ["1 day, spring (from 23 Mar)", "¥6,400", "¥3,200", "¥6,000"],
              ["Bunny Area (beginners, gondola round trip)", "¥4,100", "¥2,800", "—"],
              ["Early-bird web tickets (ended 30 Nov 2026)", "2 days ¥16,600", "—", "—"],
            ],
            note: (
              <>
                Last checked: 29 December 2026.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/en/ticket/</a>.{" "}
                The Hakuba Valley ticket uses different age groups: ¥11,100 a day for ages 13 and over, ¥6,400 for ages 6–12. Klook sells its package at its own price.
              </>
            ),
          },
        },
        {
          label: "Night skiing and lift hours",
          title: "Is there night skiing at Happo-One?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              No night skiing is listed for 2026-27: Happo-one&apos;s ticket and lift pages have no night ticket and no
              evening lifts, and the main lifts stop between about 15:10 and 15:30. For skiing under lights in the valley,
              Hakuba Goryu ran night skiing on its Toomi and Iimori slopes from 18:00 to 21:30 last season — see the{" "}
              <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket" style={linkStyle}>Hakuba Goryu &amp; 47 lift pass</Link>{" "}
              guide.
            </p>
          ),
          table: {
            head: ["Lift", "First lift", "Last lift"],
            rows: [
              ["Answer: day skiing only, no night lifts", "From 8:00", "About 15:10–15:30"],
              ["Adam Gondola", "8:00", "Last up 14:00, last down 16:00"],
              ["Panorama", "8:15", "15:30"],
              ["Kokusai 3", "8:15", "15:20"],
              ["Alpen Quad", "8:30", "15:10"],
              ["Kurobishi Quad", "8:40", "15:10"],
            ],
            note: (
              <>
                Last checked: 2026-12-11.{" "}
                <a href={LIFTS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/gelande/lift</a>{" "}
                (operating times as posted on 8 Dec 2026; they change with snow and weather).
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "When are the early, peak and spring seasons?",
          stay22: "hakuba",
          body: (
            <p className={styles.bodyText}>
              The first-ski rate was set for 1 to 18 December 2026 and has been extended to 25 December; the peak price
              then runs to 22 March 2027, and the spring season from 23 March to 5 May 2027. Early-bird web tickets were
              sold from 1 October to 30 November 2026 and have ended.
              The Hakuba Valley ticket also covers the Hakuba Valley bus on the days you ski. Getting there, both the
              Shinjuku highway bus and the Nagano bus stop at Happo Bus Terminal, the Happo-one stop — the{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" style={linkStyle}>Tokyo to Hakuba bus vs shinkansen</Link>{" "}
              guide has the winter fares.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: hakubaHapponeBusLiftRental.url, label: "Book the Happo-one package on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: Hakuba transfers and rental",
        intro: "Most Hakuba trips also need the bus from Nagano or Tokyo and a rental set.",
        tours: [hakubaSkiSnowboardRental, naganoHakubaShuttleBus, hakubaGoryu47LiftRental],
      }}
      links={
        <p className={styles.bodyText}>
          For access from Tokyo and the other resorts, see <Link href="/guides/attractions/hakuba-ski-tours" style={linkStyle}>Hakuba ski tours</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>; Happo-one as one day of five is in the{" "}
          <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" style={linkStyle}>Hakuba ski itinerary</Link>. Where to sleep near the lifts:{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>where to stay in Hakuba</Link> (Happo, Wadano, Echoland or Goryu); the train and bus from Tokyo:{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" style={linkStyle}>Tokyo to Hakuba</Link>. Which Hakuba hotels are on the free Happo-one shuttle, and what they cost:{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>Hakuba hotels and accommodation</Link>. Nearby, see{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" style={linkStyle}>Nozawa Onsen ski</Link> and the{" "}
          <Link href="/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>snow monkey tour</Link>. For the next resort north, see{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>Hakuba Iwatake lift ticket prices</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>travel insurance for skiing in Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Happo-one lift ticket?",
          a: `A one-day adult ticket is ¥9,800 in the peak season, now to 22 March 2027, and ¥6,400 in spring (23 March – 5 May 2027). Children aged 6–17 pay ¥4,900 / ¥3,200 and seniors 65+ ¥9,500 / ¥6,000. A 2-day peak ticket is ¥19,600 and a half day ¥8,100. Checked ${CHECKED}.`,
        },
        {
          q: "How much is a Happo-One day pass in January 2027?",
          a: `¥9,800 for an adult (18–64), ¥4,900 for a child aged 6–17 and ¥9,500 for a senior aged 65 or over (ticket window only, with photo ID); children aged 5 and under ride free. January is in the peak season (19 December 2026 – 22 March 2027). Online, a new 1-day web ticket is also ¥9,800, and a top-up on an IC ticket you already have is ¥9,500 (child ¥4,750). Checked ${CHECKED} on happo-one.jp.`,
        },
        {
          q: "Is Happo-One open now?",
          a: "Partly. From 28 December 2026 the Usagidaira, Kurobishi, Panorama and Skyline runs and the beginner Bunny Area are open; the lower slopes are not skiable yet, so you ride the gondola down. The day ticket is ¥9,800 at peak to 22 March 2027, then ¥6,400 in spring (to 5 May 2027).",
        },
        {
          q: "Is there night skiing at Happo-One?",
          a: "No night skiing is listed for 2026-27; Happo-one's lifts stop at about 15:10–15:30. Hakuba Goryu ran night skiing from 18:00 to 21:30 on its Toomi and Iimori slopes in 2025-26, and the Hakuba Valley ticket does not cover it.",
        },
        {
          q: "What is the Hakuba Valley ticket?",
          a: "A common ticket for ten ski areas, including Happo-one, Goryu, Hakuba47, Iwatake and Tsugaike: ¥11,100 a day for ages 13 and over, with the Hakuba Valley bus included on ski days.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours" },
        { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba 47 & Goryu Lift Pass Prices 2026-27" },
        { href: "/guides/attractions/tsugaike-kogen-lift-ticket", title: "Tsugaike Lift Ticket Prices" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "Nozawa Onsen Lift Ticket Prices" },
      ]}
      banner={{
        title: "Happo-one from Tokyo in one booking",
        desc: "Bus, lift ticket and rental together.",
        label: "View the Happo-one package →",
      }}
    />
  );
}
