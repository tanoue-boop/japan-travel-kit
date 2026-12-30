import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket } from "../../../lib/klook-links-a35";
import { shigaKogenLiftTicket, shigaKogenHotelsUrl } from "../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

// Task jtk-20261207-A43 (day 1, run 8 Dec 2026). Every figure was read on 8 Dec 2026:
// shigakogen-ski.or.jp/ticket/ (rendered with Playwright; node fetch gets 403): 2026-27 window prices for the
//   all-area ticket (18 areas): 1 day adult 9,500 / student (13-18) 6,500 / child (0-12) 4,000 / senior 60+ 8,000;
//   2 days 18,500 / 12,500 / 7,500 / 15,500; 3 days 27,500 / 18,500 / 11,000 / 23,000; 5 days 45,500;
//   4-hour 7,500 / 5,500 / 3,000 / 7,000; 2-10 day tickets need not be consecutive; early season (5-18 Dec 2026)
//   and spring (1 Apr-5 May 2027) 1 day 7,500 / 5,500 / 3,000 / 7,000; season 5 Dec 2026-5 May 2027;
//   lifts 8:30-16:30; one preschool child free per paying adult; Kids' Ski Day (third Sunday Dec-Apr:
//   20 Dec, 17 Jan, 21 Feb, 21 Mar, 18 Apr) child 1-day free; no key-ticket deposit.
// shigakogen-ski.or.jp/access/: Tokyo-Nagano Hokuriku Shinkansen 1h19m; Nagano East Exit direct Nagaden bus,
//   or Nagaden train to Yudanaka and the local bus.
// nagadenbus.co.jp winter express PDF (sigakogen-express2026.pdf), 5 Dec 2026-5 Apr 2027: Nagano Sta. East Exit
//   -> Shiga Kogen Yamanoeki 3,000 yen; daily departures 9:10, 10:30, 11:15, 13:10, 13:20, 14:30, 17:05
//   (+8:15 Saturdays 19 Dec-20 Mar); 9:10 -> Yamanoeki 10:28 (1h18m); Okushiga Kogen Hotel also 3,000 yen.
// Task jtk-20261219-C01 (19 Dec 2026), rendered with Playwright that day: window prices above unchanged
//   (shigakogen-ski.or.jp/ticket/ and /english/ticket/). Online prices (/ticket/online.html and
//   /english/ticket/online.html), 2026-27: 1 day 8,500 / 6,000 / 3,500 / 7,500; 2 days 16,500 / 11,500 /
//   6,500 / 14,500; 3 days 24,500 / 17,000 / 9,500 / 21,500; 5 days 40,500 / 28,000 / 15,500 / 35,500;
//   early season / spring 1 day 7,500 / 5,500 / 3,000 / 7,000 (same as the window). Online sells multi-day,
//   early/spring, opening-festival and pack tickets only; 4-hour and point tickets are window only. QR code
//   to collect the key ticket at a SKIOSK or a ticket window, or "Direct In" onto a key ticket you already
//   have. Sellers (/purchase/): asoview!, WAmazing, official LINE CRAFT, Rakuten Travel (1-5 and 10 days).
// Task jtk-20261230-C01 (30 Dec 2026), rendered with Playwright that day (.c01-1230tmp/pw.mjs):
//   /english/ticket/ and /english/ticket/online.html — every window, online, 4-hour and early/spring price in
//   the table below unchanged. Title changed to the top landing query ("lift ticket prices").
const ROUTE = "/guides/attractions/shiga-kogen-lift-ticket";
const CHECKED = checkedLabel("2026-12-30");
const TITLE = "Shiga Kogen Lift Ticket Prices 2026-27";
const OFFICIAL = "https://www.shigakogen-ski.or.jp/english/ticket/";
const ONLINE = "https://www.shigakogen-ski.or.jp/english/ticket/online.html";
const PURCHASE = "https://www.shigakogen-ski.or.jp/purchase/";
const ACCESS = "https://www.shigakogen-ski.or.jp/access/";
const BUS = "http://www.nagadenbus.co.jp/express/winter/shigakogen/";
const TRIPCOM = tripcomHotelListUrl("yamanouchi", "shiga-kogen-lift-ticket");

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ShigaKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="1-day lift ticket ¥9,500 at the window, ¥8,500 online, child ¥4,000 (2026-27, checked 30 Dec 2026). One pass covers all 18 Shiga Kogen ski areas."
      h1={<>Shiga Kogen Lift Ticket Prices 2026-27</>}
      subtitle="What a day at Shiga Kogen costs in 2026-27 at the window and online, the multi-day and early-season rates, where to buy, and how to get there from Nagano."
      badges={[`Checked ${CHECKED}`, "¥9,500 window", "¥8,500 online", "18 ski areas"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Shiga Kogen 1-day lift ticket is ¥9,500 at the window, ¥8,500 online, and ¥4,000 for a child</strong>{" "}
            (2026-27 adult and child window prices, checked {CHECKED}). Children aged 12 and under pay ¥3,500 online,
            students aged 13-18 ¥6,500 (¥6,000 online) and seniors 60+ ¥8,000 (¥7,500); the one ticket covers the 45
            lifts and gondolas of all 18 Shiga Kogen ski areas. The 2026-27 season runs from 5 December 2026 to 5 May
            2027, and the lifts run 8:30-16:30.
          </p>
          <p className={styles.bodyText}>
            Online passes are sold through asoview!, WAmazing, the official LINE shop (CRAFT) and Rakuten Travel; you
            collect the key ticket with a QR code at a SKIOSK machine or a ticket window. From 5 to 18 December and
            from 1 April to 5 May 2027, the adult day ticket is ¥7,500 either way. Two- to ten-day tickets do not have
            to be used on consecutive days. Shiga Kogen Ropeway Association, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: shigaKogenLiftTicket.url, label: "Check the Shiga Kogen ticket on Klook →" }}
      stats={[
        { label: "1 day, adult (window)", value: "¥9,500" },
        { label: "1 day, adult (online)", value: "¥8,500" },
        { label: "1 day, child (window)", value: "¥4,000" },
        { label: "Early / spring", value: "¥7,500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy online and save ¥1,000 a day; one pass covers all 18 areas. For a week, a
          5-day pass (¥40,500 online, ¥45,500 at the window) can be spread over non-consecutive days.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Shiga Kogen lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The all-area pass costs ¥1,000 less a day online than at the window. Students are ages 13-18 with a
              student ID; children are 12 and under; seniors are 60 and over with ID. One preschool child rides free
              with each paying adult. There is no deposit on the key ticket, which you can keep and top up online next
              time. The 4-hour pass is sold at the window only.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Student", "Child", "Senior 60+"],
            rows: [
              ["Cheapest: 1 day, online", "¥8,500", "¥6,000", "¥3,500", "¥7,500"],
              ["2 days, online", "¥16,500", "¥11,500", "¥6,500", "¥14,500"],
              ["5 days, online", "¥40,500", "¥28,000", "¥15,500", "¥35,500"],
              ["1 day, window", "¥9,500", "¥6,500", "¥4,000", "¥8,000"],
              ["2 days, window", "¥18,500", "¥12,500", "¥7,500", "¥15,500"],
              ["3 days, window", "¥27,500", "¥18,500", "¥11,000", "¥23,000"],
              ["5 days, window", "¥45,500", "¥30,500", "¥18,000", "¥38,000"],
              ["4 hours, window only", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
              ["1 day, early season / spring (window or online)", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
            ],
            note: (
              <>
                Last checked: 2026-12-30.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Window prices</a>{" · "}
                <a href={ONLINE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Online prices</a>{" · "}
                <a href={PURCHASE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Where to buy online</a>.{" "}
                Klook sells the all-area ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Season",
          title: "When is the Shiga Kogen ski season?",
          body: (
            <p className={styles.bodyText}>
              The 2026-27 season runs from 5 December 2026 to 5 May 2027. The early-season rate applies from 5 to 18
              December and the spring rate from 1 April to 5 May; both are consecutive-day tickets only. Lifts run
              8:30-16:30, varying with weather and area. On Kids&apos; Ski Day (20 Dec, 17 Jan, 21 Feb, 21 Mar and 18
              Apr), the child day ticket is free.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official ticket page</a>.
            </p>
          ),
          ctas: [{ href: shigaKogenLiftTicket.url, label: "Book the Shiga Kogen ticket on Klook →" }],
        },
        {
          label: "Access",
          title: "How do I get to Shiga Kogen?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Take the Hokuriku Shinkansen to Nagano, then the Nagaden express bus from the East Exit straight to the
              ski areas. The bus runs daily in winter; Nagano Station East Exit is the only boarding stop.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Nagaden bus timetable</a>.
            </p>
          ),
          table: {
            head: ["From", "Route", "Time", "Fare (adult)"],
            rows: [
              ["Tokyo", "Hokuriku Shinkansen to Nagano", "1 h 19 min", "Check JR East"],
              ["Nagano Station (East Exit)", "Nagaden express bus to Shiga Kogen Yamanoeki", "About 1 h 18 min (9:10 → 10:28)", "¥3,000"],
              ["Nagano Station (East Exit)", "Same bus on to Okushiga Kogen Hotel", "About 1 h 50 min", "¥3,000"],
              ["Nagano Station", "Nagaden train to Yudanaka, then the local bus", "Change at Yudanaka", "Check Nagaden"],
            ],
            note: (
              <>
                Winter express timetable 5 Dec 2026-5 Apr 2027: daily departures at 9:10, 10:30, 11:15, 13:10, 13:20,
                14:30 and 17:05, plus 8:15 on Saturdays from 19 Dec. Checked 8 December 2026.{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official access page</a>.
              </>
            ),
          },
        },
        {
          label: "Where to stay",
          title: "Where should I stay for Shiga Kogen?",
          stay22: "shigaKogen",
          body: (
            <>
              <p className={styles.bodyText}>
                The hotels sit beside the slopes in Yamanouchi town, around Ichinose, Yakebitai (the Prince hotels),
                Okushiga and Hasuike. Yudanaka and Shibu Onsen lower down are closer to the snow monkeys but need the bus
                up every day.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={shigaKogenHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                  Shiga Kogen hotels on Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  Compare Yamanouchi on Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: snow monkeys and Nozawa Onsen",
        intro: "Jigokudani's snow monkeys are below Shiga Kogen on the same road, and Nozawa Onsen is the next resort north.",
        tours: [snowMonkeysZenkojiSakeNaganoTour, snowMonkeySukiyakiTourTokyo, nozawaOnsenLiftTicket],
      }}
      links={
        <p className={styles.bodyText}>
          To plan the week, see the <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link> and the{" "}
          <Link href="/guides/attractions/nagano-2-day-itinerary" style={linkStyle}>2-day Nagano itinerary</Link>. For the monkeys on the way, see the{" "}
          <Link href="/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>snow monkey tour guide</Link>; for the next resort, see{" "}
          <Link href="/guides/attractions/nozawa-onsen-lift-ticket" style={linkStyle}>Nozawa Onsen lift ticket prices</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Shiga Kogen lift ticket?",
          a: `A 1-day lift ticket is ¥9,500 at the window, ¥8,500 online, and ¥4,000 for a child (2026-27, checked ${CHECKED}). Children pay ¥3,500 online, students aged 13-18 ¥6,500 (¥6,000 online) and seniors ¥8,000 (¥7,500); one ticket covers all 18 ski areas.`,
        },
        {
          q: "Is it cheaper to buy Shiga Kogen lift tickets online?",
          a: "Yes, by ¥1,000 a day for adults (¥8,500 against ¥9,500), sold through asoview!, WAmazing, the official LINE shop and Rakuten Travel; collect the key ticket with the QR code at a SKIOSK or ticket window. Early-season and spring tickets cost the same either way.",
        },
        {
          q: "Does one ticket cover all of Shiga Kogen?",
          a: "Yes. The all-area pass covers the 45 lifts and gondolas of all 18 Shiga Kogen ski areas.",
        },
        {
          q: "Do multi-day tickets have to be used on consecutive days?",
          a: "No. The 2- to 10-day tickets can be used on non-consecutive days within the 2026-27 season. The early-season and spring tickets are the exception: they are consecutive days only.",
        },
        {
          q: "How do I get from Nagano Station to Shiga Kogen?",
          a: "Take the Nagaden express bus from Nagano Station East Exit. It reaches Shiga Kogen Yamanoeki in about 1 hour 18 minutes and costs ¥3,000; in winter it runs daily from 5 December 2026 to 5 April 2027.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "Nozawa Onsen Lift Ticket Prices" },
        { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Snow Monkey Tour" },
        { href: "/guides/attractions/hakuba-iwatake-lift-ticket", title: "Hakuba Iwatake Lift Ticket Prices" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Ski all 18 Shiga Kogen areas",
        desc: "One all-area ticket, booked before the day.",
        label: "View the Shiga Kogen ticket →",
      }}
    />
  );
}
