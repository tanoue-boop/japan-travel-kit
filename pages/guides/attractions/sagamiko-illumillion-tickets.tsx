import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { keioMtTakaoTicket, fujiQHighlandAdmission } from "../../../lib/klook-links";
import { sagamikoMoriMoriTicket, mtFujiPanoramicRopewayTicket } from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { sagamikoSameDayCards } from "../../../lib/klook-links-c1224";

// Task jtk-20261204-A35 (day 8, run 28 Nov 2026). Every figure is from Sagamiko MORI MORI's own site (Fujikyu), read by node fetch on 28 Nov 2026:
// sagamiko-resort.jp/illumillion/summary/ (season 14 Nov 2026 - 9 May 2027, weekends and holidays only from
// 5 Apr; entry B 2,000 / C 2,400 yen adult, 1,300 / 1,700 child and senior; Free Pass 4,700 / 3,700; Night Free
// Pass from 14:00 3,000 / 3,400 adult; day visitors see the lights at no extra charge; lights from 16:00;
// rainbow lift free from 16:00; about 20 of 30 rides end at 16:00), /calender/2026-12.html (December:
// 10:00-16:00 and 16:00-20:30 on B days, 16:00-21:00 on C days; some Wednesdays and Thursdays illumination
// only from 16:00) and /illumillion/access/ (JR Sagamiko Station, Kanachu bus for Mikagi, about 8 minutes;
// name changed from Sagamiko Pleasure Forest in 2024). No Klook price is printed (Klook answers with 403).
// C01 (8 Dec 2026): summary page and /calender/index.html re-read — season, prices and December hours
// unchanged (C days 5–6, 12–13, 19–20 and 24–31 Dec to 21:00, other days to 20:30; illumination only from
// 16:00 on 2, 3, 9 and 10 Dec). The 2026-12.html calendar URL now 404s, so HOURS points at the index.
// Title leads on "Sagamiko MORI MORI" + "Illumillion 2026-27", the landing queries.
const ROUTE = "/guides/attractions/sagamiko-illumillion-tickets";
// C01 (24 Dec 2026, task jtk-20261224-C01): summary page re-read — season 14 Nov 2026 – 9 May 2027,
// entry B 2,000 / C 2,400 (child and senior 1,300 / 1,700), Free Pass 4,700, Night Free Pass 3,000 /
// 3,400 unchanged; /illumillion/access/: JR Chuo Line to Sagamiko Station, Kanachu bus for Mikagi about
// 8 min; direct highway bus from Shinjuku and Yokohama until 3 Jan. The price goes into the title (2nd
// and last title change); the old name stays in the description, H1 subtitle and FAQ.
const CHECKED = checkedLabel("2026-12-24");
const OFFICIAL = "https://www.sagamiko-resort.jp/illumillion/summary/index.html";
const HOURS = "https://www.sagamiko-resort.jp/calender/index.html";
const ACCESS = "https://www.sagamiko-resort.jp/illumillion/access/index.html";
const TITLE = "Sagamiko MORI MORI Illumillion 2026-27: ¥2,000, Dates, Hours";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SagamikoIllumillionTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="Sagamiko MORI MORI (ex-Pleasure Forest) Illumillion 2026-27: 14 Nov–9 May, entry ¥2,000–2,400, lights from 16:00. JR Chuo Line from Shinjuku + 8-min bus."
      h1={TITLE}
      subtitle="The winter light show at Sagamiko MORI MORI (formerly Sagamiko Resort Pleasure Forest), the hillside park in western Kanagawa: dates, ticket prices, December hours, and the train and bus from Tokyo."
      badges={[`Checked ${CHECKED}`, "¥2,000 entry", "Lights from 16:00"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Sagamiko? What else to book" cards={sagamikoSameDayCards} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Sagamiko MORI MORI Illumillion 2026-27 runs from 14 November 2026 to 9 May 2027, entry with the
            lights is ¥2,000 for adults (¥2,400 on high-season days), and from Shinjuku you take the JR Chuo Line to
            Sagamiko Station and the Kanachu bus for Mikagi, about 8 minutes</strong>; until 3 January a direct
            highway bus also runs from Shinjuku — see the{" "}
            <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>official access page</a>.
          </p>
          <p className={styles.bodyText}>
            The season runs from <strong>14 November 2026 to 9 May 2027</strong> (weekends and
            holidays only from 5 April), with the lights on from <strong>16:00</strong> to 20:30, or 21:00 at weekends
            and from 24 December. It is included in entry to <strong>Sagamiko MORI MORI</strong> (the park formerly
            called Sagamiko Resort Pleasure Forest): <strong>¥2,000 for adults</strong> on ordinary days and ¥2,400 on
            high-season days, ¥1,300 / ¥1,700 for children and seniors.
          </p>
          <p className={styles.bodyText}>
            The Night Free Pass (entry from 14:00 plus rides) is ¥3,000 / ¥3,400 and the all-day Free Pass ¥4,700.
            On 2, 3, 9 and 10 December only the illumination opens, from 16:00. The nearest station is JR Sagamiko on
            the Chuo Line. Klook sells admission tickets. Sagamiko MORI MORI, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: sagamikoMoriMoriTicket.url, label: "Check Sagamiko tickets on Klook →" }}
      stats={[
        { label: "Entry (adult)", value: "¥2,000–2,400" },
        { label: "Free Pass", value: "¥4,700" },
        { label: "Lights", value: "from 16:00" },
        { label: "Season ends", value: "9 May 2027" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> go after 14:00 with a Night Free Pass if you want rides as well, or simply buy entry
          and arrive around 16:00 for the lights. Most rides stop at 16:00.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much are Sagamiko MORI MORI Illumillion tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Blue days on the park calendar are ordinary (B) prices, red days are high season (C). If you enter in
              the daytime you can stay for the Illumillion at no extra charge, and the rainbow lift is free from
              16:00. Adults are junior high school age and over; children are 3 to elementary age; seniors are 65+.
            </p>
          ),
          table: {
            head: ["Ticket", "Ordinary (B)", "High season (C)"],
            rows: [
              ["Answer: entry (lights included), adult", "¥2,000", "¥2,400"],
              ["Entry, child / senior", "¥1,300", "¥1,700"],
              ["Free Pass, adult", "¥4,700", "¥4,700"],
              ["Night Free Pass (from 14:00), adult", "¥3,000", "¥3,400"],
            ],
            note: (
              <>
                Last checked: 2026-12-24.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official prices (sagamiko-resort.jp)</a>.{" "}
                Klook sells admission at its own price; check which ticket type the option includes.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "What are the Sagamiko Illumillion 2026-27 dates and hours?",
          body: (
            <p className={styles.bodyText}>
              14 November 2026 to 9 May 2027. In December 2026 the park opens 10:00–16:00 (9:30 on some Sundays and
              from 26 December) and the Illumillion runs 16:00–20:30, or to 21:00 on 5–6, 12–13 and 19–20 December
              and from 24 to 31 December. On 2, 3, 9 and 10 December only the illumination opens, from 16:00. Last
              entry is 30 minutes before closing. About 20 of the 30 rides close at 16:00, and the lights run in
              the rain. From 5 April 2027 the park opens on weekends and holidays only. From JR Sagamiko Station, the
              Kanachu bus for Mikagi takes about 8 minutes to Sagamiko MORI MORI-mae. Parking is ¥1,000–2,000.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: sagamikoMoriMoriTicket.url, label: "Book Sagamiko MORI MORI on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Mt. Takao or Mt. Fuji on the Chuo Line",
        intro: "Sagamiko is on the JR Chuo Line between Takao and Otsuki, so a morning hike or the Fuji Five Lakes fits before the lights.",
        tours: [keioMtTakaoTicket, fujiQHighlandAdmission, mtFujiPanoramicRopewayTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of a winter trip, see the <Link href="/guides/attractions/tokyo-illumination-tours" style={linkStyle}>Tokyo illumination tours</Link>, the
          <Link href="/guides/attractions/mt-takao-day-trip" style={linkStyle}>Mt. Takao day trip</Link> on the same line and the
          <Link href="/guides/attractions/japan-winter-itinerary" style={linkStyle}>Japan winter itinerary</Link>. For another light show near
          Nagoya, see <Link href="/guides/attractions/nabana-no-sato-illumination-tickets" style={linkStyle}>Nabana no Sato</Link>.
        </p>
      }
      faq={[
        {
          q: "How much are Sagamiko MORI MORI tickets for the Illumillion?",
          a: `Entry to Sagamiko MORI MORI, which includes the Illumillion, is ¥2,000 for adults on ordinary days and ¥2,400 on high-season days. The Free Pass with rides is ¥4,700. Checked ${CHECKED}.`,
        },
        {
          q: "What time do the lights come on?",
          a: "From 16:00, adjusted to sunset. In December 2026 the park closes at 20:30, or 21:00 on weekends and from 24 to 31 December.",
        },
        {
          q: "What are the Sagamiko Illumillion 2026-27 dates?",
          a: "14 November 2026 to 9 May 2027. From 5 April 2027 the park opens on weekends and holidays only, and weekdays are closed.",
        },
        {
          q: "How do I get to Sagamiko from Tokyo?",
          a: `Take the JR Chuo Line from Shinjuku to Sagamiko Station, then the Kanachu bus for Mikagi, about 8 minutes, to Sagamiko MORI MORI-mae. Until 3 January a direct highway bus also runs from Shinjuku. Official access page, checked ${CHECKED}.`,
        },
        {
          q: "Is it the same place as Sagamiko Pleasure Forest?",
          a: "Yes. The park changed its name to Sagamiko MORI MORI in 2024; the location did not change.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tokyo-illumination-tours", title: "Tokyo Illumination Tours" },
        { href: "/guides/attractions/mt-takao-day-trip", title: "Mt. Takao Day Trip" },
        { href: "/guides/attractions/fuji-q-highland-tickets", title: "Fuji-Q Highland Tickets" },
        { href: "/guides/attractions/nabana-no-sato-illumination-tickets", title: "Nabana no Sato Illumination" },
      ]}
      banner={{
        title: "Lights on the hill at Lake Sagami",
        desc: "Admission to Sagamiko MORI MORI.",
        label: "View Sagamiko tickets →",
      }}
    />
  );
}
