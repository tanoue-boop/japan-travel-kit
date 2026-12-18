import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, 28 Nov 2026), re-read for jtk-20261203-R02 on 3 Dec 2026 and for
// jtk-20261211-R04 on 11 Dec 2026, all by node fetch:
// niseko.ne.jp/en/lift/ — 2026-27 All Mountain Pass, counter prices. Early 28 Nov-11 Dec 2026 (not sold online);
//   Regular 12-23 Dec 2026 and 1-22 Mar 2027; Peak 24 Dec 2026-28 Feb 2027; Spring 23 Mar-4 Apr; Final 5 Apr-5 May 2027.
//   Adult 1 day 13,500 peak / 12,600 regular / 8,800 early-spring / 6,300 final; 6 days 78,500 / 73,100 / 51,200;
//   7 days 91,500 / 85,200 / 59,600. Age 4-12: 1 day 8,100 / 7,600 / 5,300 / 3,800; 6 days 47,100 / 43,900 / 30,700.
//   Ages 13-15 and 65+: 11,500 / 10,700 / 7,500. 12-point 7,500; 50-hour 121,200 online only. Night ski 12 Dec 2026-
//   22 Mar 2027; day tickets valid to the end of night skiing on their last day; multi-day consecutive only;
//   purchaser and user must match. Areas: Annupuri and Hirafu to 5 May, Village to 4 Apr, Hanazono to 11 Apr 2027.
// hanazononiseko.com/en/winter/resort/lift-tickets (11 Dec) — Hanazono & Hirafu ticket, counter / online. Peak: 1 day
//   12,500 / 11,800; 6 days 72,500 / 68,800; child 1 day 7,500 / 7,100, 6 days 43,500 / 41,300; PM 4 hour 8,900 /
//   8,400; night 6,900 / 6,200 adult, 4,100 / 3,600 child. Regular: 1 day 11,600 / 11,000; 6 days 67,100 / 63,700;
//   child 7,000 / 6,600 and 40,300 / 38,200; night 6,400 / 5,700, child 3,800 / 3,400. Early & spring 1 day 7,800,
//   6 days 44,300; final 1 day 5,300, 6 days 31,800. All Mountain online: 1 day 12,800 peak / 11,900 regular; 6 days
//   74,500 / 69,400; child 6 days 44,700. 8-12 day All Mountain online only. Season pass All Mountain 184,400 /
//   175,100 online, child 110,600; Hanazono & Hirafu 181,700. Keycard 500 yen on the first online purchase.
// hanazononiseko.com/en/winter/resort/lift-tickets-black-pass — Hanazono Black Pass: adult 150,000 peak, 130,000
//   regular, 100,000 early/spring; 13-15 and 65+ 120,000 / 100,000 / 80,000; child 90,000 / 70,000 / 50,000.
//   First 20 passes a day, Hanazono 308 counter from 7:00, not online; priority gates on all Hanazono lifts; Lift #1
//   from 7:30; includes a 1-day All Mountain Pass; no refunds. Sales 7 Dec 2026-11 Apr 2027.
// en.grand-hirafu.jp/news/hirafu_fast_pass/ (24 Nov 2026) — HIRAFU FAST PASS: 300,000 yen for up to 4 people,
//   +75,000 per person for a 5th and 6th; 10 groups a day; 18 Dec 2026-22 Mar 2027; priority lanes on all Grand Hirafu
//   lifts and gondolas, All Mountain 1-day pass, high-grade rental, a parking space at the King Gondola; no
//   cancellation. en.grand-hirafu.jp/snow/tickets/ — night 16:00-19:00; online about 5% off; 4-7 day H/H tickets not
//   sold at Hirafu's counters.
// annupuri.info/en/lift-tickets/ — Annupuri only: adult 1 day 7,800 peak / 7,500 regular, child 4,900 / 4,700;
//   6 days 41,300 / 40,000, child 25,900 / 25,200; night 16:30-19:30 3,700. Annupuri + Niseko Village common ticket,
//   adult 1 day 11,600 peak / 11,100 regular, child 7,000 / 6,700; 1-2 days at the counter, 1-7 days online.
//   No Niseko Village-only day ticket on the pages read.
// niseko.ne.jp/en/mountain-collective/ — 2 free All Mountain days, then 50% off additional days, collected in
//   resort only. niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/ — Ikon Pass days
//   by tier, friends & family 25% off a 1-day All Mountain pass; night passes are single-resort only, 16:00-19:00 at
//   Hirafu, Hanazono and Niseko Village, 16:30-19:30 at Annupuri; lost online card reissued for 3,500 yen.
// No Klook price is printed (Klook answers with 403).
const ROUTE = "/guides/attractions/niseko-lift-ticket";
const CHECKED = checkedLabel("2026-12-11");
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const FAST = "https://en.grand-hirafu.jp/news/hirafu_fast_pass/";
const BLACK = "https://hanazononiseko.com/en/winter/resort/lift-tickets-black-pass";
const COLLECTIVE = "https://www.niseko.ne.jp/en/mountain-collective/";
const GUIDE = "https://www.niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/";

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
      crumb="Niseko Lift Pass 2026-27"
      title="Niseko Lift Pass 2026-27: All Mountain, One Resort & Night"
      description="Niseko lift pass 2026-27: the All Mountain Pass is ¥13,500 a day at peak (¥12,800 online), 6 days ¥78,500; Hirafu + Hanazono ¥12,500; night ¥6,900."
      h1={<>Niseko Lift Pass 2026-27: <br />All Mountain, One Resort &amp; Night</>}
      subtitle="Every Niseko lift pass for 2026-27 by price: the four-area All Mountain Pass, the Hirafu + Hanazono and Annupuri tickets, night skiing, the season pass and the two new fast passes."
      badges={[`Checked ${CHECKED}`, "¥13,500 a day at peak", "4 linked areas"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A one-day Niseko United All Mountain Pass costs <strong>¥13,500 for an adult in peak season</strong> (24
            December 2026 to 28 February 2027) and <strong>¥12,600 in the regular season</strong> at the counter, and a
            6-day All Mountain Pass is ¥78,500 at peak. The single-resort Grand Hirafu + Hanazono ticket is ¥12,500 a
            day at peak, and its night-only pass (16:00–19:00) is ¥6,900. Buying the All Mountain Pass online cuts the
            peak day to ¥12,800.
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
        { label: "All Mountain, 6 days peak", value: "¥78,500" },
        { label: "Hirafu + Hanazono, 1 day peak", value: "¥12,500" },
        { label: "Night only, Hirafu + Hanazono", value: "¥6,900" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the All Mountain Pass costs ¥1,000 a day more than Hirafu + Hanazono and adds Niseko
          Village and Annupuri; buy it online for about 5% off. Staying in Hirafu for a short trip, the cheaper ticket
          covers about 60% of the terrain.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Niseko lift pass in 2026-27?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥13,500 a day for an adult All Mountain Pass at peak, ¥78,500 for 6 days, at the counter; online the same
              passes are ¥12,800 and ¥74,500. Grand Hirafu and Hanazono share one ticket, and Niseko Village has no
              Village-only day pass: it is sold with Annupuri or inside the All Mountain Pass. Peak prices below
              (24 December 2026 to 28 February 2027).
            </p>
          ),
          table: {
            head: ["Ticket (peak, counter)", "Adult, 1 day", "Child 4–12, 1 day", "Adult, 6 days", "Child 4–12, 6 days"],
            rows: [
              ["Best value: All Mountain, bought online", "¥12,800", "¥7,600", "¥74,500", "¥44,700"],
              ["All Mountain Pass (all 4 areas)", "¥13,500", "¥8,100", "¥78,500", "¥47,100"],
              ["Grand Hirafu + Hanazono (one shared ticket)", "¥12,500", "¥7,500", "¥72,500", "¥43,500"],
              ["Niseko Village (Annupuri + Village ticket)", "¥11,600", "¥7,000", "Online only", "Online only"],
              ["Annupuri only", "¥7,800", "¥4,900", "¥41,300", "¥25,900"],
              ["Night only, Hirafu + Hanazono (16:00–19:00)", "¥6,900", "¥4,100", "—", "—"],
              ["Night only, Annupuri (16:30–19:30)", "¥3,700", "—", "—", "—"],
              ["All Mountain season pass", "¥184,400 (season)", "¥110,600 (season)", "—", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-11. Children 3 and under are free. The Annupuri + Village ticket is sold for 1–2 days
                at the counter and 1–7 days online. Grand Hirafu&apos;s counters do not sell 4–7 day Hirafu + Hanazono
                tickets; Hanazono&apos;s counter does. Sources: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com lift tickets")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")},{" "}
                {ext(SEASON, "season pass")}.
              </>
            ),
          },
          afterTable: <WinterSkiSameDayCards page="nisekoLiftTable" />,
        },
        {
          label: "Seasons",
          title: "How much is a Niseko lift pass in the regular, early and spring seasons?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The regular season (12–23 December 2026 and 1–22 March 2027) is ¥12,600 a day on the All Mountain Pass;
              the early and spring seasons drop it to ¥8,800 and the final season (5 April to 5 May 2027) to ¥6,300.
              Ages 13–15 and seniors over 65 pay ¥11,500 at peak.
            </p>
          ),
          table: {
            head: ["Ticket (counter)", "Peak", "Regular", "Early & spring", "Final"],
            rows: [
              ["All Mountain, 1 day, adult", "¥13,500", "¥12,600", "¥8,800", "¥6,300"],
              ["All Mountain, 1 day, child 4–12", "¥8,100", "¥7,600", "¥5,300", "¥3,800"],
              ["All Mountain, 6 days, adult", "¥78,500", "¥73,100", "¥51,200", "—"],
              ["All Mountain, 6 days, child 4–12", "¥47,100", "¥43,900", "¥30,700", "—"],
              ["Hirafu + Hanazono, 1 day, adult", "¥12,500", "¥11,600", "¥7,800", "¥5,300"],
              ["Hirafu + Hanazono, 1 day, child 4–12", "¥7,500", "¥7,000", "¥4,700", "¥3,600"],
              ["Hirafu + Hanazono, 6 days, adult", "¥72,500", "¥67,100", "¥44,300", "¥31,800"],
              ["Hirafu + Hanazono, afternoon 4 hours, adult", "¥8,900", "¥8,300", "¥5,800", "¥5,000"],
              ["Night only, Hirafu + Hanazono, adult", "¥6,900", "¥6,400", "—", "—"],
              ["50 hours, All Mountain (online only)", "¥121,200", "¥121,200", "¥121,200", "¥121,200"],
            ],
            note: (
              <>
                Last checked: 2026-12-11. The All Mountain Pass has no afternoon or night-only ticket. Sources:{" "}
                {ext(OFFICIAL, "niseko.ne.jp/en/lift/")}, {ext(HANAZONO, "hanazononiseko.com lift tickets")}.
              </>
            ),
          },
          ctas: [
            { href: nisekoLiftTicketGearDelivery.url, label: "Niseko lift ticket + gear on Klook →" },
            { href: nisekoSkiSnowboardRental.url, label: "Reserve Niseko rental →" },
          ],
        },
        {
          label: "Which pass",
          title: "Is the Niseko All Mountain Pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, if you will ski Niseko Village or Annupuri on any day: the All Mountain Pass is ¥1,000 a day more than
              Hirafu + Hanazono at peak (¥6,000 over 6 days) and adds the other two areas and the free Niseko United
              Shuttle between them. Hanazono says its shared ticket covers roughly 60% of the ski area, so a short stay
              in Hirafu that never leaves Hirafu and Hanazono is cheaper on that ticket.
            </p>
          ),
          table: {
            head: ["Adult 1-day ticket", "Areas", "Peak", "Regular"],
            rows: [
              ["All Mountain Pass", "Hirafu, Hanazono, Village, Annupuri + shuttle", "¥13,500", "¥12,600"],
              ["Hirafu + Hanazono", "Grand Hirafu, Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri + Niseko Village", "Annupuri, Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri only", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                Last checked: 2026-12-11. Counter prices. Niseko United says single-resort passes are not valid on the
                Niseko United Shuttle. Sources: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com lift tickets")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}.
                Getting there: <Link href="/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>Sapporo to Niseko bus or train</Link>;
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
          label: "Where to buy",
          title: "Where is the cheapest place to buy Niseko lift passes?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              On the official Niseko United online shop: passes are about 5% below the counter (¥12,800 instead of
              ¥13,500 for a peak day) and can be bought on the day, usable 15 minutes after payment. The first purchase
              adds a non-refundable ¥500 keycard, payment is by credit card only, and online passes cannot be cancelled.
              Mountain Collective holders get two free All Mountain days at Niseko.{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>Official online lift pass</a>.
            </p>
          ),
          table: {
            head: ["Where you buy", "All Mountain, adult, 1 day peak", "Conditions"],
            rows: [
              ["Cheapest: Niseko United online shop", "¥12,800", "From 12 Dec; ¥500 keycard on first purchase; card only; no refunds"],
              ["Resort ticket counter", "¥13,500", "Only place to buy early-season passes and free under-4 tickets"],
              ["8–12 day All Mountain", "Online only", "Peak 8 days ¥99,200; not sold at counters"],
              ["Mountain Collective Pass", "2 days free", "Then 50% off extra days; collected at any of the 4 bases"],
              ["Ikon Pass", "Days by Ikon tier", "Friends & family: 25% off a 1-day All Mountain pass"],
              ["Klook (Hirafu + Hanazono with rental)", "See Klook", "Gear delivered to your Niseko hotel; check the areas covered"],
            ],
            note: (
              <>
                Last checked: 2026-12-11. Sources: {ext(ONLINE, "niseko.ne.jp/en/online-liftpass/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com lift tickets")}, {ext(COLLECTIVE, "Mountain Collective at Niseko")},{" "}
                {ext(GUIDE, "Niseko United lift pass guide")}. A lost online card is reissued at a counter for ¥3,500.
              </>
            ),
          },
          ctas: [{ href: nisekoLiftTicketGearDelivery.url, label: "Check the Niseko lift ticket + gear on Klook →" }],
        },
        {
          label: "Fast pass",
          title: "Does Niseko have a fast pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, two for 2026-27, both with a 1-day All Mountain Pass included: the HIRAFU FAST PASS is ¥300,000 for a
              group of up to four (10 groups a day, 18 December 2026 to 22 March 2027) with priority lanes on every Grand
              Hirafu lift and gondola, and the Hanazono Black Pass is ¥150,000 per adult at peak (first 20 a day) with
              priority gates at Hanazono and Lift #1 from 7:30. Neither can be cancelled.
            </p>
          ),
          table: {
            head: ["Fast pass", "Price", "Limit and sales", "Includes"],
            rows: [
              ["HIRAFU FAST PASS (Grand Hirafu)", "¥300,000 for up to 4; +¥75,000 per extra person (max 6)", "10 groups a day; booked on the Grand Hirafu site", "Priority lanes, All Mountain 1-day pass, high-grade rental, parking at King Gondola"],
              ["Hanazono Black Pass, adult", "¥150,000 peak / ¥130,000 regular / ¥100,000 early & spring", "First 20 a day; Hanazono 308 counter from 7:00; not online", "Priority gates on all Hanazono lifts, Lift #1 from 7:30, All Mountain 1-day pass"],
              ["Hanazono Black Pass, child 4–12", "¥90,000 peak / ¥70,000 regular / ¥50,000 early & spring", "Same", "Same"],
            ],
            note: (
              <>
                Last checked: 2026-12-11. Sources: {ext(FAST, "en.grand-hirafu.jp HIRAFU FAST PASS")},{" "}
                {ext(BLACK, "hanazononiseko.com Black Pass")}. Ski school lessons at Grand Hirafu also use designated lanes.
              </>
            ),
          },
        },
        {
          label: "Night skiing",
          title: "Can you ski Niseko at night?",
          body: (
            <p className={styles.bodyText}>
              Yes, from 12 December 2026 to 22 March 2027: an All Mountain day pass stays valid until night skiing ends
              on its last day, so night skiing is included. Night-only passes are single-resort: Hirafu + Hanazono
              16:00–19:00 is ¥6,900 at peak and ¥6,400 in the regular season (¥6,200 and ¥5,700 online), Annupuri
              16:30–19:30 is ¥3,700, and Niseko Village also runs 16:00–19:00.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official lift page</a>,{" "}
              <a href={GUIDE} target="_blank" rel="noopener" style={linkStyle}>Niseko United lift pass guide</a>.
            </p>
          ),
        },
        {
          label: "Hours and access",
          title: "When is each Niseko area open in 2026-27?",
          stay22: "hirafu",
          body: (
            <p className={styles.bodyText}>
              All four areas opened on 28 November 2026. Grand Hirafu and Annupuri are scheduled to run to 5 May 2027,
              Hanazono to 11 April and Niseko Village to 4 April. Multi-day passes run on consecutive days, and the
              person who buys the pass must be the person who uses it. Dates can change with snow.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: nisekoResortShuttleBus.url, label: "Book the Niseko shuttle bus →" }],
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
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. Which area to ski on each day of a multi-day pass is in the 5-day{" "}
          <Link href="/guides/attractions/niseko-5-day-itinerary" style={linkStyle}>Niseko itinerary</Link>. For other winter days in Hokkaido, see{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link> and{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>ski day trips from Sapporo</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Niseko lift pass in 2026-27?",
          a: `A one-day Niseko United All Mountain Pass is ¥13,500 for adults at peak (24 Dec 2026–28 Feb 2027), ¥12,600 in the regular season and ¥8,800 in the early and spring seasons, at the counter; 6 days is ¥78,500 at peak. Online is about 5% less. Checked ${CHECKED}.`,
        },
        {
          q: "Is the Niseko All Mountain Pass worth it?",
          a: "Yes if you will ski Niseko Village or Annupuri: it is ¥1,000 a day more than the Hirafu + Hanazono ticket at peak (¥13,500 against ¥12,500) and includes the Niseko United Shuttle between the four areas. Hirafu + Hanazono covers about 60% of the terrain.",
        },
        {
          q: "Where is the cheapest place to buy Niseko lift passes?",
          a: "The official Niseko United online shop, about 5% below the counter (¥12,800 for a peak All Mountain day), with a ¥500 keycard on the first purchase. Early-season passes are counter only; Mountain Collective holders get two free All Mountain days.",
        },
        {
          q: "Does Niseko have a fast pass?",
          a: "Yes. The HIRAFU FAST PASS is ¥300,000 for up to four people, 10 groups a day from 18 Dec 2026 to 22 Mar 2027; the Hanazono Black Pass is ¥150,000 per adult at peak, first 20 a day. Both include a 1-day All Mountain Pass.",
        },
        {
          q: "Can you ski Niseko at night?",
          a: "Yes, from 12 Dec 2026 to 22 Mar 2027. All Mountain day passes are valid until night skiing ends; a Hirafu + Hanazono night-only pass (16:00–19:00) is ¥6,900 at peak and Annupuri's (16:30–19:30) is ¥3,700.",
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
