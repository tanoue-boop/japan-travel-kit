import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { nijigenNarutoTicket, nijigenGodzillaTicket, nijigenDragonQuestTicket } from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { nijigenSameDayCards } from "../../../lib/klook-links-c1224";

// Task jtk-20261129-A35 (day 3, run 28 Nov 2026). Every figure is from Nijigen no
// Mori's own English price page, read by node fetch on 28 Nov 2026:
// nijigennomori.com/en/price/ (park admission free, a ticket per attraction; advance
// timed tickets online or same-day at each attraction's desk; NARUTO & BORUTO
// Shinobi-Zato Light adult 12+ 3,300-4,100 / child 5-11 1,800-2,200 yen, Golden
// 4,800-5,600 / 3,100-3,500; Godzilla Interception Operation Light 2,800-3,600 /
// 1,800-2,200, Golden 4,800-5,600 / 3,100-3,500, on-site counter +500 yen; Dragon
// Quest Island Light 3,400-4,500 / 1,800-2,500, Golden 5,400-6,500 / 3,100-3,800;
// children must be with someone 12+; prices vary by season; park hours 10:00-20:30
// weekdays and weekends, varying by season). No Klook price is printed (403).
const ROUTE = "/guides/attractions/nijigen-no-mori-tickets";
// Re-read 9 Dec 2026 (task jtk-20261209-C01): /en/price/ same ranges and hours; /en/access/ (Japanese
// text): about 1 h from Osaka and 30 min from Kobe by car, 3 min from Awaji IC; highway bus from Umeda
// from about 1h30m (direct bus 3 round trips a day), from Sannomiya from about 45 min (direct bus 2
// round trips a day), from Shin-Kobe from about 1 h; from Tokyo by shinkansen + bus from about 4 h.
// C01 (24 Dec 2026, task jtk-20261224-C01): /en/price/ re-read — NARUTO & BORUTO Shinobi-Zato Light
// 3,300~4,100 / child 1,800~2,200, Golden 4,800~5,600 / 3,100~3,500, Godzilla and Dragon Quest unchanged,
// hours 10:00-20:30. Landing query "naruto theme park japan price", so the title leads on that name with
// the official park name in brackets (2nd and last title change).
const TITLE = "Naruto Theme Park Japan (Nijigen no Mori) Price: ¥3,300+";
const CHECKED = checkedLabel("2026-12-24");
const ACCESS_CHECKED = checkedLabel("2026-12-09");
const OFFICIAL = "https://nijigennomori.com/en/price/";
const ACCESS = "https://nijigennomori.com/en/access/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function NijigenNoMoriTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Nijigen no Mori Tickets"
      title={TITLE}
      description="Naruto Theme Park Japan is NARUTO & BORUTO Shinobi-Zato at Nijigen no Mori, Awaji Island: Light Ticket ¥3,300–4,100, Golden ¥4,800–5,600. Osaka bus 1h30m."
      h1={<>Naruto Theme Park Japan (Nijigen no Mori) 2026: <br />Shinobi-Zato Price &amp; How to Get There</>}
      subtitle="NARUTO & BORUTO Shinobi-Zato on Awaji Island: what the Light and Golden tickets cost, how to get there from Osaka or Kobe, and the hours."
      badges={[`Checked ${CHECKED}`, "Light Ticket from ¥3,300", "Free park entry"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Awaji Island? What else to book" cards={nijigenSameDayCards} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Japan&apos;s Naruto theme park is NARUTO &amp; BORUTO Shinobi-Zato at Nijigen no Mori on Awaji
            Island, about 1h30m by direct highway bus from Umeda (Osaka) or 45 minutes from Sannomiya (Kobe), and its
            Light Ticket is ¥3,300–¥4,100 for adults</strong> (12+) and ¥1,800–¥2,200 for children 5–11; the Golden
            Ticket, which adds one special mission, is ¥4,800–¥5,600. Entry to the park itself is free and each
            attraction has its own ticket: Godzilla Interception Operation starts at ¥2,800 and Dragon Quest Island at
            ¥3,400. Prices move within those ranges by season.
          </p>
          <p className={styles.bodyText}>
            By car it is about 1 hour from Osaka and 3 minutes from Awaji IC. The park is open{" "}
            <strong>10:00–20:30</strong>, with hours varying by season. Advance tickets are for a time slot and sold
            online; same-day tickets are sold at each attraction&apos;s desk. Nijigen no Mori price page, checked{" "}
            {CHECKED}; access page, checked {ACCESS_CHECKED}.
          </p>
        </>
      }
      main={{ href: nijigenNarutoTicket.url, label: "Check the NARUTO & BORUTO ticket on Klook →" }}
      stats={[
        { label: "Park entry", value: "Free" },
        { label: "NARUTO Light (adult)", value: "¥3,300–¥4,100" },
        { label: "Godzilla Light (adult)", value: "¥2,800–¥3,600" },
        { label: "Hours", value: "10:00–20:30 (seasonal)" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> pick the attractions first, then the ticket level. The Light Ticket covers
          each attraction&apos;s main experience; the Golden Ticket adds the extras.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much are Nijigen no Mori tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Adult means 12 and over; child means 5–11, and children must be accompanied by someone 12 or older.
              Each attraction also sells premium tickets with goods.
            </p>
          ),
          table: {
            head: ["Attraction", "Light (adult / child)", "Golden (adult / child)"],
            rows: [
              ["NARUTO & BORUTO Shinobi-Zato", "¥3,300–4,100 / ¥1,800–2,200", "¥4,800–5,600 / ¥3,100–3,500"],
              ["Godzilla Interception Operation", "¥2,800–3,600 / ¥1,800–2,200", "¥4,800–5,600 / ¥3,100–3,500"],
              ["Dragon Quest Island", "¥3,400–4,500 / ¥1,800–2,500", "¥5,400–6,500 / ¥3,100–3,800"],
            ],
            note: (
              <>
                Last checked: 2026-12-24. Nijigen no Mori price page.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Prices vary by season. Godzilla tickets bought at the on-site counter cost ¥500 more. Klook sells
                the tickets at its own price.
              </>
            ),
          },
        },
        {
          label: "Access",
          title: "How do I get to Nijigen no Mori on Awaji Island?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              By highway bus across the Akashi Kaikyo Bridge: about 1h30m from Umeda in Osaka and about 45 minutes
              from Sannomiya in Kobe, with direct Nijigen no Mori buses on both routes.
            </p>
          ),
          table: {
            head: ["From", "How", "Time (official, from)"],
            rows: [
              ["Umeda (Osaka) — easiest", "Direct highway bus, 3 round trips a day", "About 1h30m"],
              ["Sannomiya (Kobe)", "Direct highway bus, 2 round trips a day", "About 45 min"],
              ["Shin-Kobe", "Highway bus", "About 1 h"],
              ["By car", "Kobe-Awaji-Naruto Expressway, Awaji IC", "About 1 h from Osaka, 30 min from Kobe; 3 min from the IC"],
              ["Tokyo", "Shinkansen to Shin-Kobe + highway bus", "About 4 h"],
            ],
            note: (
              <>
                Last checked: 2026-12-09.{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Nijigen no Mori access page</a>.
                Bus operators vary by time of day; check the timetable linked there before you travel.
              </>
            ),
          },
        },
        {
          label: "What's included",
          title: "What does the NARUTO Light Ticket include?",
          body: null,
          table: {
            head: ["Ticket", "Includes"],
            rows: [
              ["Light", "Shinobi-Zato admission, the Ten-no-maki 3D maze, the Chi-no-maki mission rally and the projection mapping after dusk"],
              ["Golden", "The Light Ticket plus one special mission"],
            ],
            note: <>Nijigen no Mori price page, checked {CHECKED}.</>,
          },
          ctas: [{ href: nijigenNarutoTicket.url, label: "Book the NARUTO & BORUTO ticket on Klook →" }],
        },
        {
          label: "Godzilla",
          title: "What does the Godzilla ticket include?",
          body: (
            <p className={styles.bodyText}>
              The Godzilla Light Ticket includes the pre-theatre, one zip line ride and the Godzilla cell shooting
              game. The Golden Ticket adds the Godzilla Museum, the special-effects studio and a puzzle-solving game.
            </p>
          ),
          ctas: [{ href: nijigenGodzillaTicket.url, label: "Book the Godzilla ticket on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day at Nijigen no Mori",
        intro: "Each attraction is its own ticket, so a day here means choosing two or three of them.",
        tours: [nijigenGodzillaTicket, nijigenDragonQuestTicket],
      }}
      links={
        <p className={styles.bodyText}>
          Awaji Island lies across the strait from Kobe: see the{" "}
          <Link href="/guides/attractions/kobe-day-trip-from-osaka" style={linkStyle}>Kobe day trip from Osaka</Link>{" "}
          and{" "}
          <Link href="/guides/attractions/things-to-do-osaka" style={linkStyle}>things to do in Osaka</Link>. For
          anime in Tokyo, see the{" "}
          <Link href="/guides/attractions/akihabara-anime-tour" style={linkStyle}>Akihabara anime tour guide</Link>,
          and for the wider region the{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>Kansai 5 day itinerary</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is the Naruto theme park in Japan?",
          a: `NARUTO & BORUTO Shinobi-Zato at Nijigen no Mori sells a Light Ticket at ¥3,300–¥4,100 for adults and ¥1,800–¥2,200 for children 5–11, and a Golden Ticket at ¥4,800–¥5,600 (child ¥3,100–¥3,500). Prices vary by season. Checked ${CHECKED}.`,
        },
        {
          q: "Is Nijigen no Mori free to enter?",
          a: "Yes. Entry to the park is free; each attraction (NARUTO, Godzilla, Dragon Quest and others) has its own ticket.",
        },
        {
          q: "How much is the Godzilla attraction?",
          a: "The Light Ticket is ¥2,800–¥3,600 for adults (pre-theatre, one zip line ride, shooting game); ¥500 more at the on-site counter.",
        },
        {
          q: "What are Nijigen no Mori's hours?",
          a: "10:00–20:30 on weekdays and weekends, varying by season. Each attraction has its own last admission time.",
        },
        {
          q: "How do I get to Nijigen no Mori from Osaka or Kobe?",
          a: `By highway bus: from Umeda (Osaka) about 1h30m, with a direct Nijigen no Mori bus three round trips a day, or from Sannomiya (Kobe) about 45 minutes, two direct round trips a day. By car it is about 1 hour from Osaka and 30 minutes from Kobe, 3 minutes from Awaji IC. From Tokyo, shinkansen to Shin-Kobe plus the bus takes about 4 hours. Nijigen no Mori access page, checked ${ACCESS_CHECKED}.`,
        },
      ]}
      related={[
        { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "Kobe Day Trip from Osaka" },
        { href: "/guides/attractions/akihabara-anime-tour", title: "Akihabara Anime Tour" },
        { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka" },
        { href: "/guides/attractions/kansai-5-day-itinerary", title: "Kansai 5 Day Itinerary" },
      ]}
      banner={{
        title: "NARUTO on Awaji Island",
        desc: "The Shinobi-Zato ninja village at Nijigen no Mori.",
        label: "View the NARUTO ticket →",
      }}
    />
  );
}
