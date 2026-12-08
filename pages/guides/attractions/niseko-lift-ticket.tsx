import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, 28 Nov 2026), re-read for jtk-20261203-R02 on 3 Dec 2026 by node fetch:
// niseko.ne.jp/en/lift/ — 2026-27 All Mountain Pass, counter prices. Early 28 Nov-11 Dec 2026 (not sold online);
//   Regular 12-23 Dec 2026 and 1-22 Mar 2027; Peak 24 Dec 2026-28 Feb 2027; Spring 23 Mar-4 Apr; Final 5 Apr-5 May 2027.
//   Adult 1 day 13,500 peak / 12,600 regular / 8,800 early-spring / 6,300 final; 2 days 26,500 / 24,700 / 17,300;
//   5 days 65,500 / 61,000 / 42,700; 7 days 91,500 / 85,200 / 59,600. Age 4-12: 1 day 8,100 / 7,600 / 5,300;
//   2 days 15,900 / 14,800; 5 days 39,300 / 36,600. Ages 13-15 and 65+: 11,500 / 10,700 / 7,500. 12-point 7,500;
//   50-hour 121,200 online only. Night ski 12 Dec 2026-22 Mar 2027; day tickets valid to the end of night skiing on
//   their last day; multi-day consecutive only; purchaser and user must match. Areas: Annupuri and Hirafu to 5 May,
//   Village to 4 Apr, Hanazono to 11 Apr 2027.
// hanazononiseko.com/en/winter/resort/lift-tickets — Hanazono & Hirafu ticket (counter / online): peak 1 day
//   12,500 / 11,800, regular 11,600 / 11,000; 2 days 24,500 / 22,700 (counter); 5 days 60,500 / 56,000; child 4-12
//   1 day 7,500 / 7,000, 2 days 14,700 / 13,600, 5 days 36,300 / 33,600; PM 4 hour 8,900 / 8,300 adult, 5,300 / 5,000
//   child; night pass 6,900 / 6,400 adult, 4,100 / 3,800 child (night 12 Dec-22 Mar). All Mountain online: 12,800
//   peak, 11,900 regular; 8-12 day All Mountain online only. Season pass All Mountain 184,400 counter / 175,100 online.
//   Online keycard 500 yen on first purchase, not a deposit. Under 4 free at the counter.
// grand-hirafu.jp/snow/tickets/ — same H/H and All Mountain prices; night 16:00-19:00; PM 4 hours from 12:00;
//   no All Mountain PM 4 hour or night ticket; online about 5% off.
// annupuri.info/en/lift-tickets/ — Annupuri only, adult: peak 1 day 7,800, regular 7,500; night 16:30-19:30 3,700.
//   Annupuri + Niseko Village common ticket, adult 1 day: peak 11,600, regular 11,100.
// niseko.ne.jp/en/online-liftpass/ — day passes 1-12 days, 50-hour and season pass online (not early season); save
//   5% on average; credit card only; can buy on the day; usable 15 min after purchase; collect the keycard from a
//   machine at any of the four areas. niseko.ne.jp/en/all-mountain-season-pass/ — 184,400 adult, 1,000 yen deposit
//   at the counter. No Klook price is printed (Klook answers with 403).
const ROUTE = "/guides/attractions/niseko-lift-ticket";
const CHECKED = checkedLabel("2026-12-03");
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function NisekoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="nisekoLift" />}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Niseko lift pass"
      title="Niseko United Lift Pass 2026-27: All Mountain vs One Resort"
      description="Niseko lift pass 2026-27: the Niseko United All Mountain Pass is ¥13,500 a day at peak, ¥12,600 regular; Hirafu-Hanazono ¥12,500. Kids, night, online."
      h1={<>Niseko United Lift Pass 2026-27: <br />All Mountain vs Single Resort</>}
      subtitle="Niseko lift tickets for 2026-27: the four-area All Mountain Pass against the Hirafu + Hanazono and Annupuri tickets, for one day, two, five, an afternoon or a night."
      badges={[`Checked ${CHECKED}`, "¥13,500 a day at peak", "4 linked areas"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A one-day Niseko United All Mountain Pass costs <strong>¥13,500 for an adult in peak season</strong> (24
            December 2026 to 28 February 2027) and <strong>¥12,600 in the regular season</strong> (12–23 December and
            1–22 March) at the counter. The single-resort Grand Hirafu + Hanazono ticket is ¥12,500 at peak, ¥1,000
            less, and an Annupuri-only day is ¥7,800, ¥5,700 less. Buying the All Mountain Pass online cuts the peak
            day to ¥12,800.
          </p>
          <p className={styles.bodyText}>
            Children aged 4–12 pay ¥8,100 a day at peak on the All Mountain Pass, and under-4s ride free. Early-season
            passes (28 November to 11 December 2026) are sold only at the resort. Klook sells a Hirafu and Hanazono
            lift ticket with gear delivered to your hotel. Niseko United and the resorts&apos; own pages, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: nisekoLiftTicketGearDelivery.url, label: "Check the Niseko lift ticket on Klook →" }}
      stats={[
        { label: "All Mountain, 1 day peak", value: "¥13,500" },
        { label: "All Mountain, 1 day regular", value: "¥12,600" },
        { label: "Hirafu + Hanazono, 1 day peak", value: "¥12,500" },
        { label: "Child 4–12, 1 day peak", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the All Mountain Pass costs ¥1,000 a day more than Hirafu + Hanazono and adds Niseko
          Village and Annupuri; staying in Hirafu for a short trip, the cheaper ticket covers about 60% of the terrain.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Niseko lift pass in 2026-27?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥13,500 a day for an adult All Mountain Pass at peak and ¥12,600 in the regular season, at the counter.
              Ages 13–15 and seniors over 65 pay ¥11,500 at peak. The early and spring seasons drop the day to ¥8,800
              (All Mountain) and ¥7,800 (Hirafu + Hanazono), and the final season (5 April to 5 May 2027) to ¥6,300.
              The All Mountain season pass is ¥184,400 for adults; see the{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>official season pass page</a>.
            </p>
          ),
          table: {
            head: ["Ticket (counter price)", "All Mountain, peak", "All Mountain, regular", "Hirafu + Hanazono, peak", "Hirafu + Hanazono, regular"],
            rows: [
              ["1 day, adult", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["1 day, child 4–12", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["2 days, adult", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["2 days, child 4–12", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["5 days, adult", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["5 days, child 4–12", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["Afternoon 4 hours, adult", "Not sold", "Not sold", "¥8,900", "¥8,300"],
              ["Afternoon 4 hours, child", "Not sold", "Not sold", "¥5,300", "¥5,000"],
              ["Night only, adult", "In the day pass", "In the day pass", "¥6,900", "¥6,400"],
              ["Night only, child", "In the day pass", "In the day pass", "¥4,100", "¥3,800"],
              ["50 hours, adult (online only)", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                Last checked: 2026-12-03. Online prices are about 5% lower. Grand Hirafu&apos;s counters do not sell 4–7
                day Hirafu + Hanazono tickets. Sources: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com lift tickets")}. Klook sells a Hirafu and Hanazono ticket with rental
                at its own price; check which areas the option covers.
              </>
            ),
          },
          ctas: [
            { href: nisekoLiftTicketGearDelivery.url, label: "Niseko lift ticket + gear on Klook →" },
            { href: nisekoSkiSnowboardRental.url, label: "Reserve Niseko rental →" },
            { href: nisekoResortShuttleBus.url, label: "Book the Niseko shuttle bus →" },
          ],
        },
        {
          label: "Which pass",
          title: "All Mountain Pass or single resort?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                Buy the All Mountain Pass if you want Niseko Village or Annupuri as well as Hirafu; it costs ¥1,000 a
                day more than the Hirafu + Hanazono ticket at peak. Hanazono describes its ticket as covering roughly
                60% of the total ski area. The Niseko United Shuttle between the areas accepts All Mountain passes;
                Niseko United says passes from each resort are not valid on it.
              </p>
            </>
          ),
          table: {
            head: ["Adult 1-day ticket", "Areas", "Peak", "Regular"],
            rows: [
              ["All Mountain Pass", "Hirafu, Hanazono, Village, Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu + Hanazono", "Grand Hirafu, Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri + Niseko Village", "Annupuri, Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri only", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                Last checked: 2026-12-03. Counter prices. Sources: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com lift tickets")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}.
                Getting there: <Link href="/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>Sapporo to Niseko transfer</Link>;
                which village to sleep in: <Link href="/guides/attractions/where-to-stay-in-niseko" style={linkStyle}>where to stay in Niseko</Link>;
                lessons and guided days: <Link href="/guides/attractions/niseko-ski-tours" style={linkStyle}>Niseko ski tours</Link>.
              </>
            ),
          },
          ctas: [
            { href: nisekoLiftTicketGearDelivery.url, label: "Book the Niseko lift ticket on Klook →" },
            { href: nisekoResortShuttleBus.url, label: "Airport–Niseko shuttle on Klook →" },
          ],
        },
        {
          label: "Online",
          title: "Can you buy Niseko lift tickets online?",
          body: (
            <p className={styles.bodyText}>
              Yes, for any date from 12 December: day passes of 1–12 days, the 50-hour pass and the season pass are sold online, on
              the day if you like, at about 5% less than the counter. The first online purchase adds a ¥500 keycard per
              person, which is not refunded, and payment is by credit card only. Collect the card with the QR code from a
              ticket machine at any of the four areas; the pass works 15 minutes after payment. Early-season passes and
              tickets for under-4s are counter only, and online passes cannot be cancelled.{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>Official online lift pass</a>.
            </p>
          ),
        },
        {
          label: "Night skiing",
          title: "Is night skiing included?",
          body: (
            <p className={styles.bodyText}>
              Yes, on day passes: from 12 December 2026 to 22 March 2027, an All Mountain day pass stays valid until
              night skiing ends on its last day. The All Mountain Pass has no night-only ticket. A night-only Hirafu +
              Hanazono pass (16:00–19:00) is ¥6,900 at peak, and Annupuri sells one for 16:30–19:30 at ¥3,700.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official lift page</a>.
            </p>
          ),
        },
        {
          label: "Hours and access",
          title: "When is each area open in 2026-27?",
          body: (
            <p className={styles.bodyText}>
              All four areas opened on 28 November 2026. Grand Hirafu and Annupuri are scheduled to run to 5 May 2027,
              Hanazono to 11 April and Niseko Village to 4 April. Multi-day passes run on consecutive days, and the
              person who buys the pass must be the person who uses it. Dates can change with snow.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: nisekoLiftTicketGearDelivery.url, label: "Book the Niseko lift ticket on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: gear and transfers in Niseko",
        intro: "Rental and the resort shuttle are the other bookings most Niseko trips need.",
        tours: [nisekoSkiSnowboardRental, nisekoResortShuttleBus, rusutsuLiftPassBusSapporo],
      }}
      links={
        <p className={styles.bodyText}>
          Getting there from the airport or the city: <Link href="/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>Sapporo to Niseko bus</Link>, with the winter ski bus times.{" "}
          Where to sleep near the lifts: <Link href="/guides/attractions/where-to-stay-in-niseko" style={linkStyle}>where to stay in Niseko</Link>, Hirafu, Village, Annupuri or Kutchan.{" "}
          For lessons and the four areas, see <Link href="/guides/attractions/niseko-ski-tours" style={linkStyle}>Niseko ski tours</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. Which area to ski on each day of a 3-day pass is in the 5-day{" "}
          <Link href="/guides/attractions/niseko-5-day-itinerary" style={linkStyle}>Niseko itinerary</Link>. For other winter days in Hokkaido, see{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link> and{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>ski day trips from Sapporo</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Niseko lift pass in 2026-27?",
          a: `A one-day Niseko United All Mountain Pass is ¥13,500 for adults at peak (24 Dec 2026–28 Feb 2027), ¥12,600 in the regular season and ¥8,800 in the early and spring seasons, at the counter; online is about 5% less. Checked ${CHECKED}.`,
        },
        {
          q: "Should I buy the All Mountain Pass or a single-resort ticket?",
          a: "The All Mountain Pass covers Grand Hirafu, Hanazono, Niseko Village and Annupuri for ¥13,500 a day at peak. The Hirafu + Hanazono ticket is ¥12,500 and an Annupuri-only day ¥7,800, but single-resort passes are not valid on the Niseko United Shuttle.",
        },
        {
          q: "Can you buy Niseko lift tickets online?",
          a: "Yes, except in the early season (28 Nov–11 Dec 2026). Online passes are about 5% cheaper, need a ¥500 keycard on the first purchase and are collected from a ticket machine at any of the four areas.",
        },
        {
          q: "Is night skiing included in the Niseko lift pass?",
          a: "Yes. From 12 Dec 2026 to 22 Mar 2027, All Mountain day passes are valid until night skiing ends on the last day. A Hirafu + Hanazono night-only pass is ¥6,900 at peak.",
        },
        {
          q: "How much is a Niseko lift pass for children?",
          a: "Ages 4–12 pay ¥8,100 a day at peak and ¥7,600 in the regular season on the All Mountain Pass; ages 13–15 pay ¥11,500 and ¥10,700. Children 3 and under are free at the counter.",
        },
      ]}
      related={[
        { href: "/guides/attractions/niseko-ski-tours", title: "Niseko Ski Tours" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "Rusutsu Lift Ticket Prices" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "Kiroro Lift Ticket Prices" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Ski Niseko with the gear brought to you",
        desc: "A Niseko lift ticket with door-to-door rental.",
        label: "View the Niseko lift ticket →",
      }}
    />
  );
}
