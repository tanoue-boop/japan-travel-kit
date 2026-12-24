import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  kamogawaSeaWorldTicket,
  hakkeijimaSeaParadiseTicket,
  enoshimaAquariumTicket,
  maxellAquaParkShinagawaTicket,
} from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { kamogawaSameDayCards } from "../../../lib/klook-links-c1224";

// Task jtk-20261201-A35 (day 5, run 28 Nov 2026). Every figure is from Kamogawa Sea
// World's own pages, read by node fetch on 28 Nov 2026: /english/price_ticket/admission/
// (adult (high school and older) 3,300 yen, elementary and junior high 2,000, infant 4+
// 1,300, over 65 3,000; all performances included), /guide/time/ (Japanese; December 2026:
// 9:00-16:00 most days, 9:00-16:30 on 27-29 and 31 Dec, 9:00-17:00 on 30 Dec; closed 2, 9
// and 15-17 Dec 2026, and 13-14, 20 and 26-28 Jan 2027; ticket sales end one hour before
// closing. The English time page labels every row "January", so the Japanese page is used)
// and /english/access/route/ (JR Wakashio limited express from Tokyo to Awa-Kamogawa, about
// 2 hours, then a free shuttle bus about 10 minutes; AQUSEA express bus from Tokyo Midtown
// Yaesu, about 2 hours). No Klook price is printed (Klook answers with 403).
// C01 (8 Dec 2026): the landing query is "kamogawa sea world show time". The daily performance
// grids on /guide/schedule/?date=YYYYMMDD were read for 1 Dec 2026–13 Jan 2027 (Ocean Stadium =
// orca, Surf Stadium = dolphins, Rocky Stadium = sea lions; no beluga performance is listed this
// winter): orca 11:00/14:00 on weekdays, 10:30/13:00/15:00 on weekends, 10:00/11:30/13:00/15:00 on
// 27–29 and 31 Dec and 1–4 and 10 Jan, five shows on 30 Dec; hours and closed days unchanged. The
// after-hours "Special Night with Orca" (event_info/16236): 17:00–17:20 on 11 December dates,
// ¥1,000 from age 4 plus ¥1,200 parking. Schedules from 14 Jan 2027 are not yet published.
const ROUTE = "/guides/attractions/kamogawa-sea-world-tickets";
const CHECKED = checkedLabel("2026-12-08");
// C01 (24 Dec 2026, task jtk-20261224-C01): admission page (adult 3,300 / 2,000 / 1,300 / 3,000) and the
// 24 Dec weekday grid re-read (dolphin 10:30/13:30/15:00, orca 11:00/14:00, sea lion 11:30/14:30). The
// landing query is "kamogawa sea world show time": question H2 now names orca and dolphin shows. Title
// unchanged — it already carries "Orca Show Times", and a word swap alone has not moved CTR.
const RECHECKED = checkedLabel("2026-12-24");
const SCHEDULE = "https://www.kamogawa-seaworld.jp/guide/schedule/";
const NIGHT = "https://www.kamogawa-seaworld.jp/event/event_info/16236/";
const TITLE = "Kamogawa Sea World Tickets 2026: ¥3,300 & Orca Show Times";
const OFFICIAL = "https://www.kamogawa-seaworld.jp/english/price_ticket/admission/";
const HOURS = "https://www.kamogawa-seaworld.jp/guide/time/";
const ACCESS = "https://www.kamogawa-seaworld.jp/english/access/route/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KamogawaSeaWorldTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="Kamogawa Sea World show times: orca 11:00 and 14:00, dolphins 10:30, 13:30, 15:00 on weekdays; more at weekends. Tickets ¥3,300 adults, all shows included."
      h1={TITLE}
      subtitle="The seaside aquarium in Kamogawa, Chiba: prices by age, orca and dolphin show times by day, the closed days this winter and the train or bus from Tokyo."
      badges={[`Checked ${CHECKED}`, "¥3,300 adult", "Chiba"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Kamogawa? What else to book" cards={kamogawaSameDayCards} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>A Kamogawa Sea World ticket is ¥3,300 for adults and includes every show: on weekdays the orca
            show is at 11:00 and 14:00 and the dolphin show at 10:30, 13:30 and 15:00</strong>; at weekends the orcas
            perform at 10:30, 13:00 and 15:00, with four or five a day over the New Year (official schedule, checked{" "}
            {CHECKED}; prices and the weekday times re-checked {RECHECKED}). Elementary and junior high school pupils pay ¥2,000, children aged 4 and up ¥1,300 and
            visitors over 65 ¥3,000.
          </p>
          <p className={styles.bodyText}>
            In December 2026 it opens <strong>9:00–16:00</strong> on most days and is{" "}
            <strong>closed on 2, 9 and 15–17 December</strong>; ticket sales end an hour before closing. Check each
            date on the{" "}
            <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>official hours page</a>. From Tokyo it is
            about 2 hours by the JR Wakashio limited express or the AQUSEA express bus. Klook sells the ticket.
            Kamogawa Sea World, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: kamogawaSeaWorldTicket.url, label: "Check Kamogawa Sea World tickets on Klook →" }}
      stats={[
        { label: "Adult", value: "¥3,300" },
        { label: "Elementary / junior high", value: "¥2,000" },
        { label: "December hours", value: "9:00–16:00" },
        { label: "From Tokyo", value: "About 2 hours" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> it is a full day from Tokyo, so check the closed days first and leave early —
          in winter the last tickets are sold at 15:00 on most days.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is Kamogawa Sea World?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Visitors over 65 may be asked for proof of age. All prices include consumption tax and every
              performance.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Adult (high school and older)", "¥3,300"],
              ["Elementary and junior high school", "¥2,000"],
              ["Infant (age 4 and up)", "¥1,300"],
              ["Over 65", "¥3,000"],
            ],
            note: (
              <>
                Kamogawa Sea World prices, checked {RECHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Show times",
          title: "What time are the orca and dolphin shows?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>On weekdays the orca show is at 11:00 and 14:00 and the dolphin show at 10:30, 13:30 and 15:00;
              at weekends the orcas perform at 10:30, 13:00 and 15:00 and the dolphins at 10:00, 12:30 and 14:30</strong>{" "}
              — the times change by day, so check the official schedule for your date (weekday grid re-read for 24
              December, {RECHECKED}). Orca shows are in Ocean Stadium, more over the New Year. The dolphin show is in
              Surf Stadium and the sea lion show in Rocky Stadium; no
              beluga performance is on the winter schedule. Shows can change or be cancelled with the weather or the
              animals&apos; condition.
            </p>
          ),
          table: {
            head: ["Dates (Dec 2026–Jan 2027)", "Orca show", "Dolphin show", "Sea lion show"],
            rows: [
              ["Weekdays (e.g. 8, 10, 18, 21–25 Dec; 6–8 Jan)", "11:00 · 14:00", "10:30 · 13:30 · 15:00", "11:30 · 14:30"],
              ["Weekends (5–6, 12–13, 19–20, 26 Dec; 5, 9, 11 Jan)", "10:30 · 13:00 · 15:00", "10:00 · 12:30 · 14:30", "11:00 · 13:30 · 15:30"],
              ["27–29, 31 Dec; 1–4, 10 Jan", "10:00 · 11:30 · 13:00 · 15:00", "9:30 · 11:00 · 12:30 · 14:30", "10:30 · 12:00 · 13:30 · 15:30"],
              ["30 Dec", "10:00 · 11:30 · 13:00 · 14:30 · 16:00", "9:30 · 11:00 · 12:30 · 14:00 · 15:00", "10:30 · 12:00 · 13:30 · 15:30"],
              ["Special Night with Orca (after closing)", "17:00–17:20 on 5–6, 12–13 and 19–25 Dec; ¥1,000 from age 4", "—", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={SCHEDULE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official performance schedule</a>{" "}
                (day by day; times from 14 January 2027 not yet published) ·{" "}
                <a href={NIGHT} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Special Night with Orca</a>{" "}
                (parking ¥1,200 extra; January–February dates 17:30–17:50).
              </>
            ),
          },
          ctas: [{ href: kamogawaSeaWorldTicket.url, label: "Book Kamogawa Sea World for your show day →" }],
        },
        {
          label: "Hours",
          title: "When is Kamogawa Sea World open?",
          body: (
            <p className={styles.bodyText}>
              December 2026: 9:00–16:00 on most days, 9:00–16:30 on 27–29 and 31 December and 9:00–17:00 on 30
              December. Closed on 2, 9 and 15–17 December, and in January 2027 on 13–14, 20 and 26–28 January.
            </p>
          ),
          table: {
            head: ["Date", "Hours"],
            rows: [
              ["1, 3–8, 10–14, 18–26 Dec", "9:00–16:00"],
              ["2, 9, 15–17 Dec", "Closed"],
              ["27–29, 31 Dec", "9:00–16:30"],
              ["30 Dec", "9:00–17:00"],
            ],
            note: <>Kamogawa Sea World opening hours (Japanese page), checked {CHECKED}.</>,
          },
        },
        {
          label: "Getting there",
          title: "How do I get to Kamogawa Sea World from Tokyo?",
          body: (
            <p className={styles.bodyText}>
              Take the JR Wakashio limited express from Tokyo Station to Awa-Kamogawa (about 2 hours), then the free
              shuttle bus (about 10 minutes; times vary by day). The AQUSEA express bus from Tokyo Midtown Yaesu
              runs to the aquarium in about 2 hours. See the{" "}
              <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>access page</a>.
            </p>
          ),
          ctas: [{ href: kamogawaSeaWorldTicket.url, label: "Book Kamogawa Sea World on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "More aquarium days from Tokyo",
        intro: "Closer to central Tokyo: aquariums in Yokohama, on the Shonan coast and at Shinagawa Station.",
        tours: [hakkeijimaSeaParadiseTicket, enoshimaAquariumTicket, maxellAquaParkShinagawaTicket],
      }}
      links={
        <p className={styles.bodyText}>
          With children, the{" "}
          <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo itinerary with kids</Link>{" "}
          has more ideas. Nearer the city, compare{" "}
          <Link href="/guides/attractions/hakkeijima-sea-paradise-tickets" style={linkStyle}>Hakkeijima Sea Paradise</Link>{" "}
          in Yokohama,{" "}
          <Link href="/guides/attractions/enoshima-aquarium-tickets" style={linkStyle}>Enoshima Aquarium</Link> and{" "}
          <Link href="/guides/attractions/maxell-aqua-park-shinagawa-tickets" style={linkStyle}>Maxell Aqua Park Shinagawa</Link>.
          {" "}On the same peninsula, <Link href="/guides/attractions/mother-farm-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Mother Farm</Link> is ¥1,800 for adults (closed 14–18 December 2026), by bus from JR Kimitsu.
          {" "}For another large aquarium near Tokyo, <Link href="/guides/attractions/aqua-world-oarai-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Aqua World Oarai</Link> is ¥2,300 for adults with free parking.
        </p>
      }
      faq={[
        {
          q: "How much is Kamogawa Sea World?",
          a: `¥3,300 for adults (high school and older), ¥2,000 for elementary and junior high pupils, ¥1,300 for children aged 4 and up and ¥3,000 for over-65s. Checked ${CHECKED}.`,
        },
        {
          q: "What time are the orca and dolphin shows at Kamogawa Sea World?",
          a: `Dolphin shows run at 10:30, 13:30 and 15:00 on weekdays and 10:00, 12:30 and 14:30 at weekends. Orca shows in December 2026: 11:00 and 14:00 on weekdays, 10:30, 13:00 and 15:00 at weekends, and four or five a day from 27 December to 4 January. On 5–6, 12–13 and 19–25 December there is also an after-hours Special Night with Orca at 17:00 (¥1,000 from age 4). Official schedule, checked ${CHECKED}.`,
        },
        {
          q: "Is Kamogawa Sea World still open in winter?",
          a: "Yes. It opens 9:00–16:00 on most December days, a little later at the end of the year, and closes on 2, 9 and 15–17 December 2026 and on 13–14, 20 and 26–28 January 2027. Ticket sales end one hour before closing.",
        },
        {
          q: "How long does it take from Tokyo?",
          a: "About 2 hours by the JR Wakashio limited express to Awa-Kamogawa plus a 10-minute free shuttle, or about 2 hours by the AQUSEA express bus.",
        },
        {
          q: "Are the shows included in the ticket?",
          a: "Yes. The admission fee includes all performances.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
        { href: "/guides/attractions/hakkeijima-sea-paradise-tickets", title: "Hakkeijima Sea Paradise Tickets" },
        { href: "/guides/attractions/enoshima-aquarium-tickets", title: "Enoshima Aquarium Tickets" },
        { href: "/guides/attractions/maxell-aqua-park-shinagawa-tickets", title: "Maxell Aqua Park Shinagawa Tickets" },
      ]}
      banner={{
        title: "Orcas and belugas on the Boso coast",
        desc: "Admission to Kamogawa Sea World, all shows included.",
        label: "View Kamogawa Sea World tickets →",
      }}
    />
  );
}
