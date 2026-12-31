import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { hakubaHapponeBusLiftRental, hakubaExpressBusTokyo } from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, run 28 Nov 2026). Every figure is from Hakuba47's own page, read by node fetch on 28 Nov 2026:
// hakuba47.co.jp/en/lift-tickets/ (2026-27 Hakuba47 and Goryu, ticket window, child 6-12 / youth 13-22 / adult
// 23-64 / senior 65-79: 1-day 4,500 / 6,500 / 10,000 / 9,500; 2-day 8,000 / 11,500 / 18,500 / 17,500; 3-day 11,500
// / 16,500 / 26,000 / 25,000; early (before 15 Dec) and spring (after 10 Mar) 1-day 4,000 / 6,500 / 9,000; half day
// child 3,900, adult 8,500; online first purchase child / adult / senior: 1-day 4,300 / 9,500 / 9,000, 2-day 7,800
// / 17,500 / 17,000, 3-day 11,300 / 25,000 / 24,500, early-bird 1-day 3,800 / 7,500; youth tickets at the Ticket
// Center only; under 5 and 80+ free; prices include a refundable 500 yen card deposit; Hakuba47 gondola round trip
// adult 4,500). No Klook price (403).
// Task jtk-20261203-C01 (3 Dec 2026, CTR): title / description / H1 / answer / FAQ only. hakuba47.co.jp/en/lift-tickets/
// re-read by node fetch on 3 Dec 2026, every figure above unchanged (shared "Hakuba47 and Goryu" ticket).
// Task jtk-20261211-C02 (11 Dec 2026, CTR): hakuba47.co.jp/en/lift-tickets/ and /ja/lift-tickets/ re-read, window
// prices unchanged; online early-bird 1-day child 3,800 / adult 7,500 on sale until 15 Dec; online spring 1-day
// 3,800 / 8,500; online recharge 1-day 3,600 / 8,200 / 7,700. Spring starts "after Mar 10" on the English page,
// the Japanese window note says 3/15. Goryu night skiing: no 2026-27 notice yet; the latest official one is
// hakubavalley.com/info_en/5844/ (2025-26: 18:00-21:30, Toomi and Iimori slopes, Valley ticket not valid).
// Task jtk-20261221-F01 (21 Dec 2026): /en/ and /ja/lift-tickets/ re-read with Playwright, prices unchanged; the
// Japanese page gives the online early bird as "購入は12月15日まで" and the window 初滑り rate "12/15まで" — both ended.
// hakuba47.co.jp/ja/news/news-3493/ (21 Dec 2026): Hakuba47, closed for lack of snow, reopens almost fully on 22 Dec.
// Task jtk-20261231-C01 (31 Dec 2026, CTR): title / description / H1 / answer / FAQ only. hakuba47.co.jp/en/ and
// /ja/lift-tickets/ and hakubagoryu.jp/ski/pricing/lift-tickets/ (linked from hakubaescal.com) re-read by node fetch:
// window 1-day 10,000 / child 4,500, online 1-day 9,500 / child 4,300, 3 days online 25,000, early bird "購入は12月15日まで".
// Previous title: "Hakuba Goryu & 47 Lift Pass 2026-27: Day Pass ¥10,000" (12 Dec). Most impressions are on
// "hakuba 47 lift pass", so "Hakuba 47" now leads and the price moves to the start of the description.
const ROUTE = "/guides/attractions/hakuba-goryu-47-lift-ticket";
const CHECKED = checkedLabel("2026-12-31");
const NIGHT = "https://www.hakubavalley.com/info_en/5844/";
const OFFICIAL = "https://hakuba47.co.jp/en/lift-tickets/";
const HOURS = "https://hakuba47.co.jp/en/lift-tickets/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function HakubaGoryu47LiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Hakuba Goryu & 47 lift pass"
      title="Hakuba 47 & Goryu Lift Pass Prices 2026-27"
      description="Hakuba 47 & Goryu share one lift pass: 1 day ¥10,000 at the window, ¥9,500 online; child ¥4,500 (2026-27, checked 31 Dec 2026). Early bird has ended."
      h1={<>Hakuba 47 &amp; Goryu Lift Pass <br />Prices 2026-27</>}
      subtitle="What the common Hakuba47 and Goryu ticket costs now at the window and online, by age, with the multi-day, spring and night-skiing details."
      badges={[`Checked ${CHECKED}`, "¥9,500 online", "Ages 13–22 ¥6,500"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="goryu" />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Hakuba 47 and Goryu share one lift pass: 1 day is ¥10,000 for adults (23–64) at the ticket window
            or ¥9,500 online, and ¥4,500 for children aged 6–12 (¥4,300 online)</strong> — 2026-27 prices, checked{" "}
            {CHECKED} on the official sites. The early bird has ended (the ¥7,500 online day pass was sold until 15
            December 2026), so the cheapest way to buy now is online: a 3-day ticket is ¥25,000 (about ¥8,330 a day,
            usable on non-consecutive days), and after 10 March 2027 the spring day pass is ¥8,500 online. Youth aged
            13–22 pay ¥6,500 (window only, with ID) and seniors 65–79 ¥9,500.
          </p>
          <p className={styles.bodyText}>
            All prices include a ¥500 card deposit that machines at the resort refund. After a closure for lack of
            snow, Hakuba47 reopens almost fully on 22 December 2026. Goryu is the Hakuba area with night skiing
            (18:00–21:30 last season, not on the Valley ticket). Klook sells the common lift ticket with a ski or
            snowboard rental set. Prices last checked: 31 December 2026 (Hakuba47 and Goryu official lift ticket pages).
          </p>
        </>
      }
      main={{ href: hakubaGoryu47LiftRental.url, label: "Check the Hakuba47 & Goryu ticket on Klook →" }}
      stats={[
        { label: "1 day online", value: "¥9,500" },
        { label: "1 day window", value: "¥10,000" },
        { label: "Youth 13–22", value: "¥6,500" },
        { label: "Child 6–12", value: "¥4,500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the youth rate up to age 22 is the one to know; if you are under 23, buy at the window
          with your passport rather than online.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Hakuba Goryu & 47 day pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥10,000 for an adult day at the window and ¥9,500 online. Two- and three-day tickets can be used on
              non-consecutive days in the season. Deposit return machines are at Hakuba47, Goryu Escal Plaza and Iimori.
            </p>
          ),
          table: {
            head: ["Ticket", "Child 6–12", "Youth 13–22", "Adult 23–64", "Senior 65–79"],
            rows: [
              ["1 day, online (first purchase)", "¥4,300", "Window only", "¥9,500", "¥9,000"],
              ["1 day, window", "¥4,500", "¥6,500", "¥10,000", "¥9,500"],
              ["2 days, online", "¥7,800", "Window only", "¥17,500", "¥17,000"],
              ["3 days, online", "¥11,300", "Window only", "¥25,000", "¥24,500"],
              ["1 day, online, spring (after 10 Mar)", "¥3,800", "Window only", "¥8,500", "—"],
              ["1 day, window, spring", "¥4,000", "¥6,500", "¥9,000", "—"],
              ["2 days, window", "¥8,000", "¥11,500", "¥18,500", "¥17,500"],
              ["3 days, window", "¥11,500", "¥16,500", "¥26,000", "¥25,000"],
              ["1 day, online early bird (ended 15 Dec 2026)", "¥3,800", "—", "¥7,500", "—"],
            ],
            note: (
              <>
                Last checked: 21 December 2026.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>hakuba47.co.jp/en/lift-tickets/</a>.{" "}
                The window early-season rate (¥9,000) also applied only until 15 December. Prices include the refundable ¥500 card deposit. Klook sells the lift ticket with rental at its own price.
              </>
            ),
          },
        },
        {
          label: "Night skiing",
          title: "Is there night skiing at Hakuba Goryu?",
          body: (
            <p className={styles.bodyText}>
              Yes, Goryu is the Hakuba Valley area that runs night skiing: in 2025-26 it was 18:00 to 21:30 on the Toomi
              and Iimori slopes until late March, and the Hakuba Valley ticket was not valid for it. The 2026-27 night
              dates and price had not been posted on 11 December 2026.{" "}
              <a href={NIGHT} target="_blank" rel="noopener" style={linkStyle}>Hakuba Valley notice (2025-26)</a>. Happo-One
              lists no night skiing — see the{" "}
              <Link href="/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>Happo-One lift pass price</Link>{" "}
              guide.
            </p>
          ),
        },
        {
          label: "Hours and access",
          title: "When does the cheaper spring rate start?",
          stay22: "goryu",
          body: (
            <p className={styles.bodyText}>
              The spring rate starts after 10 March 2027 online (the Japanese window notice gives 15 March for the
              window price); the early-season rate and the online early bird both ended on 15 December 2026. The half-day ticket runs from opening to 13:00 or from 12:00 to
              closing. Lift cards can be recharged online for later days and for the other Hakuba Valley resorts.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: hakubaGoryu47LiftRental.url, label: "Book Hakuba47 & Goryu on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: the rest of the Hakuba valley",
        intro: "The other big Hakuba areas and the bus from Tokyo can be booked the same way.",
        tours: [hakubaHapponeBusLiftRental, tsugaikeLiftTicketRental, hakubaExpressBusTokyo],
      }}
      links={
        <p className={styles.bodyText}>
          For access from Tokyo and the other resorts, see <Link href="/guides/attractions/hakuba-ski-tours" style={linkStyle}>Hakuba ski tours</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. For a bed on the Goryu side or in Happo, see{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>where to stay in Hakuba</Link>; the Nagano bus stops at Hakuba Goryu first, as{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" style={linkStyle}>Tokyo to Hakuba</Link> explains. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Hakuba 47 & Goryu lift pass?",
          a: `The shared Hakuba 47 and Goryu day pass is ¥10,000 for adults at the window or ¥9,500 online, and ¥4,500 for children aged 6–12 (¥4,300 online); 3 days online are ¥25,000, and in spring (after 10 March 2027) a day is ¥8,500 online or ¥9,000 at the window. Checked ${CHECKED}.`,
        },
        {
          q: "Is there an early bird lift pass for Hakuba 47 and Goryu?",
          a: `Not any more — the online early-bird day pass (¥7,500 for adults, ¥3,800 for children) was sold only until 15 December 2026. The cheapest way to buy now is online: ¥9,500 for one day, or ¥25,000 for three days (about ¥8,330 a day); from 10 March 2027 the spring day pass is ¥8,500 online. Checked ${CHECKED}.`,
        },
        {
          q: "Is there night skiing at Hakuba Goryu?",
          a: "Goryu ran night skiing from 18:00 to 21:30 on the Toomi and Iimori slopes in 2025-26, not covered by the Hakuba Valley ticket; the 2026-27 night dates had not been posted on 11 December 2026.",
        },
        {
          q: "Is there one ticket for Goryu and Hakuba47?",
          a: "Yes. Hakuba47 and Hakuba Goryu sell one shared ticket that covers both linked areas; the 2-day and 3-day tickets can be used on non-consecutive days in the season. For the other Hakuba resorts as well, you need the Hakuba Valley ticket.",
        },
        {
          q: "Is there a youth discount?",
          a: "Yes. Ages 13–22 pay ¥6,500 a day, sold only at the Ticket Center with ID showing your date of birth.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours" },
        { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27" },
        { href: "/guides/attractions/tsugaike-kogen-lift-ticket", title: "Tsugaike Lift Ticket Prices" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Hakuba47 and Goryu with your gear",
        desc: "The common lift ticket and a rental set.",
        label: "View the Hakuba47 & Goryu ticket →",
      }}
    />
  );
}
