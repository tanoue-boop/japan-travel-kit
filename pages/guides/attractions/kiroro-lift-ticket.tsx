import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  kiroroLiftPassShuttleFromSapporo,
  nisekoHirafuLiftPassBusTour,
  newChitoseSapporoSharedTransfer,
  klookEsim,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { teineBusLiftTicket, shiroiKoibitoParkTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261206-A35 (day 10, run 28 Nov 2026). Every figure is from Kiroro Snow World's own page, read by node fetch on 28 Nov 2026:
// kiroro.co.jp/lift_price/ (high season 12 Dec 2026-11 Apr 2027 / early and spring 28 Nov-11 Dec 2026 and
// 12 Apr-5 May 2027: 1-day adult 9,200 / 5,800, senior 65+ and youth 13-18 8,000 / 5,400, child 6-12 5,500 /
// 3,800; 4-hour adult 7,800 / 5,500; 2-day 18,400, 3-day 27,600, 5-day 46,000 adult at high season; night pass
// 3,000 adult, high season only; multi-day passes usable on non-consecutive days; 500 yen KIROCA deposit; children
// 5 and under ride free with a guardian but need a card; webstore saves up to 5%; tickets bought online from
// other websites, except partner companies, are not valid; opening 28 Nov 2026). The table heading on that page
// reads "2025-26" but every date in it is in the 2026-27 season. No Klook price (403).
const ROUTE = "/guides/attractions/kiroro-lift-ticket";
// 5 Dec 2026 (task jtk-20261205-C01): lift prices re-read unchanged; Kiroro's news gave the opening as
// 28 Nov 2026 and the site showed 5 of 9 lifts running on 5 Dec. Bus: Kiroro Sapporo Liner (Hokkaido Access
// Network, linked from Kiroro's access page), adult 2,800 one way, daily 10 Dec 2026-11 Apr 2027; journey time
// not stated. From New Chitose, Kiroro's winter access page gives no bus (JR to Otaru Chikko, then taxi).
// 22 Dec 2026 (task jtk-20261222-C01, second title change): /lift_price/ re-read by node fetch — every price
// unchanged (high season 12 Dec 2026–11 Apr 2027: 1 day 9,200, 2 days 18,400, 3 days 27,600, 5 days 46,000;
// early / spring 1 day 5,800). Landed words "kiroro ski" and "3 days pass", so the 1-day and 3-day prices lead.
const CHECKED = checkedLabel("2026-12-05");
const PRICE_CHECKED = checkedLabel("2026-12-22");
const TITLE = "Kiroro Lift Ticket 2026-27: 1 Day ¥9,200, 3 Days ¥27,600";

// Same-day cards under the answer (no prices): the airport transfer, the Teine bus + lift day and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Airport transfer",
    label: newChitoseSapporoSharedTransfer.title,
    why: "Kiroro's winter access page lists no bus from New Chitose — a shared transfer to Sapporo connects with the Kiroro bus.",
    ctaLabel: "Check the Sapporo transfer →",
    url: newChitoseSapporoSharedTransfer.url,
  },
  {
    kind: "Second ski day",
    label: teineBusLiftTicket.title,
    why: "For a second day from Sapporo on a multi-day trip: the round-trip bus and the Teine lift ticket in one booking.",
    ctaLabel: "Check Sapporo Teine →",
    url: teineBusLiftTicket.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Kiroro posts the lifts running each day on its site — check it on your phone before the bus leaves.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.kiroro.co.jp/lift_price/";
const HOURS = "https://www.kiroro.co.jp/access-winter/";
const BUS_URL = "https://www.access-n.jp/winter2026/skibus/detail/sapporo_kiroro.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KiroroLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Kiroro Lift Ticket"
      title={TITLE}
      description="Kiroro lift ticket 2026-27: 1 day ¥9,200, 2 days ¥18,400, 3 days ¥27,600 for adults from 12 Dec (1 day ¥5,800 early season). Sapporo bus ¥2,800 one way."
      h1={<>Kiroro Lift Ticket 2026-27: <br />1 Day ¥9,200, 3 Days ¥27,600</>}
      subtitle="What a day at Kiroro Snow World costs in each season of 2026-27, the multi-day and night passes, and the ski bus package from Sapporo."
      badges={[`Checked ${CHECKED}`, "¥9,200 a day", "Opens 28 Nov"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A Kiroro <strong>lift ticket is ¥9,200 for 1 day, ¥18,400 for 2 days and ¥27,600 for 3 days for adults in
            the high season</strong> (12 December 2026 to 11 April 2027), and ¥5,800 a day in the early and spring
            seasons (prices checked {PRICE_CHECKED}). Kiroro Snow World opened for 2026-27 on 28 November 2026, and the
            Kiroro Sapporo Liner bus from Sapporo costs ¥2,800 one way, daily from 10 December 2026 to 11 April 2027.
          </p>
          <p className={styles.bodyText}>
            Youth aged 13–18 and seniors over 65 pay ¥8,000 at high season, children aged 6–12 pay ¥5,500, and a
            4-hour pass is ¥7,800. Passes are loaded on a KIROCA card with a ¥500 deposit. Kiroro warns that
            passes bought online from websites other than its Webstore and partner companies are not valid. Klook sells
            a 6-hour pass with the round-trip shuttle from Sapporo as one package. Kiroro, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: kiroroLiftPassShuttleFromSapporo.url, label: "Check the Kiroro pass and shuttle on Klook →" }}
      underMainCta={<KlookSameDayCards heading="What else to book for a Kiroro ski trip" cards={SAME_DAY_CARDS} />}
      stats={[
        { label: "1 day, high season", value: "¥9,200" },
        { label: "1 day, early", value: "¥5,800" },
        { label: "4 hours", value: "¥7,800" },
        { label: "Child 6–12", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> if you are staying in Sapporo, the bus-and-pass package saves arranging the transfer;
          if you are staying at Kiroro, buy the pass from the Kiroro Webstore.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Kiroro lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Multi-day passes can be used on days that are not consecutive. The night pass (¥3,000 for adults) is sold
              in the high season only. Children aged 5 and under ride free with a guardian but still need a card. The
              Webstore is up to 5% cheaper than these counter prices.
            </p>
          ),
          table: {
            head: ["Adult pass", "High season", "Early / Spring"],
            rows: [
              ["Answer: adult 1 day", "¥9,200 (12 Dec–11 Apr)", "¥5,800"],
              ["1 day", "¥9,200", "¥5,800"],
              ["4 hours", "¥7,800", "¥5,500"],
              ["2 days", "¥18,400", "¥11,600"],
              ["3 days", "¥27,600", "¥17,400"],
              ["5 days", "¥46,000", "¥29,000"],
              ["1 day, youth 13–18 / 65+", "¥8,000", "¥5,400"],
              ["1 day, child 6–12", "¥5,500", "¥3,800"],
            ],
            note: (
              <>
                Last checked: 2026-12-05.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.{" "}
                Klook sells a 6-hour pass with the Sapporo shuttle at its own price; that pass type is not on the counter price list.
              </>
            ),
          },
        },
        {
          label: "Opening",
          title: "When does Kiroro open for 2026-27?",
          body: (
            <p className={styles.bodyText}>
              Kiroro Snow World opened on 28 November 2026, and five of its nine lifts were running when checked on{" "}
              {CHECKED}. The early season runs to 11 December, the high season from 12 December 2026 to 11 April 2027,
              and the spring season from 12 April to 5 May 2027. The night pass is sold in the high season only.
            </p>
          ),
        },
        {
          label: "Sapporo bus",
          title: "Is there a bus from Sapporo to Kiroro?",
          stay22: "kiroro",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes. The Kiroro Sapporo Liner, run by Hokkaido Access Network and linked from Kiroro&apos;s own access
              page, is ¥2,800 one way for adults and runs daily from 10 December 2026 to 11 April 2027. From New Chitose
              Airport, Kiroro&apos;s{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>winter access page</a> lists no bus: take
              JR to Otaru Chikko, then a taxi from ¥12,000 (about 40 minutes). Kiroro is in Akaigawa, Yoichi District,
              west of Sapporo.
            </p>
          ),
          table: {
            head: ["Route", "Adult fare", "Runs"],
            rows: [
              ["Answer: Kiroro Sapporo Liner, Sapporo → Kiroro", "¥2,800 one way", "Daily, 10 Dec 2026–11 Apr 2027"],
              ["New Chitose Airport → Otaru Chikko (JR) → taxi", "Taxi from ¥12,000", "Taxi about 40 min"],
            ],
            note: (
              <>
                Last checked: 2026-12-05.{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{BUS_URL}</a>{" "}·{" "}
                <a href={HOURS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{HOURS}</a>.
                The bus operator does not state a journey time.
              </>
            ),
          },
          ctas: [{ href: kiroroLiftPassShuttleFromSapporo.url, label: "Book the Kiroro pass and shuttle on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: Sapporo, Otaru and other ski areas",
        intro: "Kiroro is a day out from Sapporo, like the other resorts on these buses.",
        tours: [nisekoHirafuLiftPassBusTour, teineBusLiftTicket, shiroiKoibitoParkTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For the other resorts within reach of the city, see <Link href="/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>ski day trips from Sapporo</Link>.
          Comparing with Niseko? The <Link href="/guides/attractions/niseko-lift-ticket" style={linkStyle}>Niseko lift pass</Link> covers four areas for ¥13,500 a day for adults at peak.
          For the rest of the trip, see the <Link href="/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>Otaru day trip from Sapporo</Link>,{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link> and the{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>Sapporo 3-day itinerary</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Kiroro lift ticket?",
          a: `A 1-day pass is ¥9,200 for adults from 12 Dec 2026 to 11 Apr 2027 and ¥5,800 in the early and spring seasons. Youth 13–18 and seniors 65+ pay ¥8,000 and children 6–12 ¥5,500 at high season; children 5 and under ride free with a guardian but need a card. Checked ${PRICE_CHECKED}.`,
        },
        {
          q: "How much is a 3-day Kiroro pass?",
          a: "¥27,600 for adults in the high season (¥17,400 early and spring), with 2 days at ¥18,400 and 5 days at ¥46,000. Multi-day passes can be used on days that are not consecutive.",
        },
        {
          q: "When does Kiroro open for 2026-27?",
          a: "Kiroro Snow World opened on 28 November 2026 and is scheduled to run to 5 May 2027.",
        },
        {
          q: "How do I get from Sapporo to Kiroro by bus?",
          a: "Take the Kiroro Sapporo Liner: ¥2,800 one way for adults, daily from 10 December 2026 to 11 April 2027. Checked 5 Dec 2026.",
        },
        {
          q: "Can I buy a Kiroro pass on another website?",
          a: "Kiroro says passes bought online from websites other than its own Webstore and its partner companies are not valid. Klook sells a shuttle-and-pass package from Sapporo.",
        },
      ]}
      related={[
        { href: "/guides/attractions/sapporo-ski-day-trip", title: "Ski Day Trips from Sapporo" },
        { href: "/guides/attractions/sapporo-teine-lift-ticket", title: "Sapporo Teine Lift Ticket Prices" },
        { href: "/guides/attractions/niseko-lift-ticket", title: "Niseko Lift Pass 2026-27: All Mountain, One Resort & Night" },
        { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "Otaru Day Trip from Sapporo" },
      ]}
      banner={{
        title: "Kiroro from Sapporo in one booking",
        desc: "A 6-hour pass with the round-trip shuttle.",
        label: "View the Kiroro package →",
      }}
    />
  );
}
