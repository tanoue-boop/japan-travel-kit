import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  arimaTaikoNoYuSpa,
  rokkoHikingArimaBathingTour,
  kobeFerrisKitanoArimaRokkoDayTour,
  klookEsim,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { kobeNunobikiHerbGardensRopeway } from "../../../lib/klook-links-a35";

// Task jtk-20261203-A35 (day 7, run 28 Nov 2026). Every figure is from Taiko no Yu's own
// pages, read by node fetch on 28 Nov 2026: taikounoyu.com/howto (10:00-22:00, last entry
// 21:00; next closed day 6 January 2027 (Wed); weekday adult full-time 2,750 yen, night
// (entry from 19:30) 1,980, elementary 1,239, age 3-5 440; weekends and holidays 2,970 /
// 2,090 / 1,430 / 550; special days (26 Dec - 3 Jan, 3-5 May, 11-15 Aug) adult 3,300,
// elementary 1,430, 3-5 550; Kobe bathing tax 75 yen extra, waived for age 6 and under
// and for elementary pupils on weekdays) and /access (Arima Onsen Station, about 550 m
// on foot, or the shuttle bus; subway + Kobe Electric Railway from Sannomiya about 30 min;
// Hankyu Bus from Umeda / Osaka about 50 min). No Klook price is printed (Klook answers
// with 403).
// C01 (23 Dec 2026, first title change): GSC 24 Nov–21 Dec landed on "taikou-no-yu hot spring" and
// "arima onsen taikonoyu package with railway pass", and Klook spells it Taikounoyu, so both spellings lead the
// title. taikounoyu.com/howto re-read by node fetch on 23 Dec: every price above unchanged; 10:00–22:00 (last
// entry 21:00), opening at 9:00 from 26 Dec to 3 Jan, next closed day 6 Jan (Wed). The price page lists no
// train-and-bath set ticket of its own, so the page says so and points to Klook's package option instead.
const ROUTE = "/guides/attractions/arima-onsen-taiko-no-yu";
const CHECKED = checkedLabel("2026-12-23");
const TITLE = "Taiko-no-Yu (Taikounoyu) Arima Onsen 2026: ¥2,750 & Hours";

// Same-day cards under the answer (no prices): the Rokko hike, the Kobe ropeway and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Before the baths",
    label: rokkoHikingArimaBathingTour.title,
    why: "Walk over Mt. Rokko in the morning and finish in Arima's gold and silver water.",
    ctaLabel: "Check the Rokko hike →",
    url: rokkoHikingArimaBathingTour.url,
  },
  {
    kind: "Kobe the same day",
    label: kobeNunobikiHerbGardensRopeway.title,
    why: "Sannomiya is the change point for Arima, and the ropeway starts by Shin-Kobe.",
    ctaLabel: "Check the Nunobiki ropeway →",
    url: kobeNunobikiHerbGardensRopeway.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "For the Kobe Electric Railway and bus times on the way back from Arima at night.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.taikounoyu.com/howto";
const ACCESS = "https://www.taikounoyu.com/access";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ArimaOnsenTaikoNoYuPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Taiko-no-Yu (Taikounoyu) Arima Onsen"
      title={TITLE}
      description="Taiko-no-Yu (Taikounoyu) hot spring, Arima Onsen: adults ¥2,750 weekdays, ¥2,970 weekends (¥3,300 at New Year), open 10:00–22:00. Access from Kobe."
      h1={<>Taiko-no-Yu (Taikounoyu) Arima Onsen 2026: <br />¥2,750 &amp; Hours, Night Rate and Access</>}
      subtitle="The day spa in Arima Onsen with the town's gold and silver waters: admission by day, the night ticket, opening hours and the trip from Kobe or Osaka."
      badges={[`Checked ${CHECKED}`, "¥2,750 weekday", "Arima, Kobe"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Arima? What else to book for the day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Taiko-no-Yu (also spelled Taikounoyu) hot spring is <strong>¥2,750 for adults on weekdays</strong> and
            ¥2,970 on weekends and holidays, open <strong>10:00–22:00</strong> (last entry 21:00); entry from 19:30 is
            ¥1,980 / ¥2,090, and from 26 December to 3 January adults pay ¥3,300 (doors open at 9:00). Kobe&apos;s ¥75
            bathing tax is added; elementary pupils pay ¥1,239 (weekdays) or ¥1,430.
          </p>
          <p className={styles.bodyText}>
            The official price page lists <strong>no train-and-bath set ticket</strong>: you buy the train to Arima
            Onsen Station separately (subway and Kobe Electric Railway from Sannomiya, about 30 minutes) and walk about
            550 m or take the shuttle bus. Klook&apos;s listing adds a package option. The next closed day is 6 January
            2027. Taiko-no-Yu, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: arimaTaikoNoYuSpa.url, label: "Check Taiko no Yu tickets on Klook →" }}
      stats={[
        { label: "Adult, weekday", value: "¥2,750" },
        { label: "Adult, weekend", value: "¥2,970" },
        { label: "Hours", value: "10:00–22:00" },
        { label: "Closed", value: "6 Jan 2027" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> go on a weekday and stay the whole day, or arrive after 19:30 for the cheaper
          night ticket. Avoid 26 December – 3 January if price matters.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How Much Is Taiko-no-Yu (Taikounoyu)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Prices include consumption tax but not Kobe&apos;s ¥75 bathing tax, which is waived for children aged 6
              and under and for elementary pupils on weekdays. The night ticket is for entry from 19:30.
            </p>
          ),
          table: {
            head: ["Day", "Adult", "Adult from 19:30", "Elementary", "Age 3–5"],
            rows: [
              ["Weekdays", "¥2,750", "¥1,980", "¥1,239", "¥440"],
              ["Weekends & holidays", "¥2,970", "¥2,090", "¥1,430", "¥550"],
              ["26 Dec – 3 Jan, 3–5 May, 11–15 Aug", "¥3,300", "—", "¥1,430", "¥550"],
            ],
            note: (
              <>
                Taiko no Yu prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Klook sells the ticket at its own price, with a package option.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "When is it open and how do you get there?",
          body: (
            <p className={styles.bodyText}>
              Open 10:00–22:00, last entry 21:00; the next closed day is Wednesday 6 January 2027. From Sannomiya,
              the subway and Kobe Electric Railway take about 30 minutes to Arima Onsen Station; Hankyu buses from
              Umeda and Osaka take about 50 minutes. From the station it is about 550 m on foot, or take the
              circulating shuttle bus.{" "}
              <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>Access page</a>.
            </p>
          ),
          ctas: [{ href: arimaTaikoNoYuSpa.url, label: "Book Taiko no Yu on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Kobe and Mt. Rokko",
        intro: "Arima sits behind Mt. Rokko, so a hike over the mountain or an afternoon in Kobe pairs with the baths.",
        tours: [rokkoHikingArimaBathingTour, kobeNunobikiHerbGardensRopeway, kobeFerrisKitanoArimaRokkoDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see the{" "}
          <Link href="/guides/attractions/arima-onsen-day-trip" style={linkStyle}>Arima Onsen day trip</Link>, the{" "}
          <Link href="/guides/attractions/kobe-day-trip-from-osaka" style={linkStyle}>Kobe day trip from Osaka</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/kobe-nunobiki-herb-gardens-ropeway" style={linkStyle}>Nunobiki Herb
          Gardens &amp; Ropeway</Link>. For a city spa in Osaka itself, see{" "}
          <Link href="/guides/attractions/spa-world-osaka-tickets" style={linkStyle}>Spa World</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is Taiko-no-Yu (Taikounoyu) hot spring?",
          a: `Adults pay ¥2,750 on weekdays and ¥2,970 on weekends and holidays (¥3,300 from 26 December to 3 January), plus ¥75 bathing tax. Checked ${CHECKED}.`,
        },
        {
          q: "What are Taiko-no-Yu's opening hours?",
          a: "10:00–22:00, with last entry at 21:00; from 26 December to 3 January it opens at 9:00. The next closed day is 6 January 2027.",
        },
        {
          q: "Is there a Taiko-no-Yu package with a railway pass?",
          a: `Not on Taiko-no-Yu's own price page, which lists admission only, checked ${CHECKED}. Buy the train to Arima Onsen Station separately (or use a rail pass that covers it); Klook's Taikounoyu listing has a package option with extras.`,
        },
        {
          q: "Is there a cheaper evening ticket?",
          a: "Yes. Entry from 19:30 is ¥1,980 for adults on weekdays and ¥2,090 on weekends and holidays.",
        },
        {
          q: "How do I get to Taiko no Yu from Kobe?",
          a: "Take the subway and Kobe Electric Railway from Sannomiya to Arima Onsen Station (about 30 minutes), then walk about 550 m or take the shuttle bus.",
        },
        {
          q: "Can I buy Taiko no Yu tickets on Klook?",
          a: "Yes. Klook sells admission and a package with extra options.",
        },
      ]}
      related={[
        { href: "/guides/attractions/arima-onsen-day-trip", title: "Arima Onsen Day Trip" },
        { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "Kobe Day Trip from Osaka" },
        { href: "/guides/attractions/kobe-nunobiki-herb-gardens-ropeway", title: "Nunobiki Herb Gardens & Ropeway" },
        { href: "/guides/attractions/spa-world-osaka-tickets", title: "Spa World Osaka" },
      ]}
      banner={{
        title: "Gold and silver baths in Arima",
        desc: "Admission to Taiko no Yu, Arima Onsen.",
        label: "View Taiko no Yu tickets →",
      }}
    />
  );
}
