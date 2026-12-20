import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { klookEsim, legolandDiscoveryCenterTokyoTicket, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { shinagawaAquariumTicket, maxellAquaParkShinagawaTicket, sumidaAquariumTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261202-A35 (day 6, run 28 Nov 2026). Every figure is from Shinagawa
// Aquarium's own Japanese pages, read by node fetch on 28 Nov 2026: aquarium.gr.jp/price
// (10:00-17:00, entry until 16:30; adult high school and up 1,350 yen, elementary and
// junior high 600, age 4+ 300, 65+ 1,200; disability rate half; Shinagawa residents,
// workers and students 800 / 400 / 200 / 700 at the counter only), the top page and
// /access_bus (free shuttle bus from the east exit rotary stop 6 at Oimachi Station, about
// 15 minutes, schedule on a calendar; address 3-2-1 Katsushima, Shinagawa-ku).
// No Klook price is printed (Klook answers with 403).
// jtk-20261220-C01 (20 Dec 2026): re-read aquarium.gr.jp/price and the top page by node fetch (10:00–17:00,
// entry until 16:30; 1,350 / 600 / 300 / 65+ 1,200 unchanged) and aqua-park.jp/aqua/info/ for Maxell Aqua
// Park Shinagawa (adult 2,800 yen, elementary and junior high 1,300, age 4+ 800). Google's top results mix the
// two aquariums, so the first sentence separates them. First title change for this page.
const ROUTE = "/guides/attractions/shinagawa-aquarium-tickets";
const CHECKED = checkedLabel("2026-12-20");
const OFFICIAL = "https://www.aquarium.gr.jp/price";
const BUS = "https://www.aquarium.gr.jp/access_bus";
const AQUA_PARK = "https://www.aqua-park.jp/aqua/info/";

// Same-day cards under the answer: the other Shinagawa aquarium (5%), Sumida Aquarium (5%) and the Klook eSIM
// (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "The other Shinagawa aquarium",
    label: maxellAquaParkShinagawaTicket.title,
    why: "If you meant the aquarium by Shinagawa Station: Maxell Aqua Park is inside the Shinagawa Prince Hotel complex, a different building from Shinagawa Aquarium.",
    ctaLabel: "Check Maxell Aqua Park tickets →",
    url: maxellAquaParkShinagawaTicket.url,
  },
  {
    kind: "Another aquarium",
    label: sumidaAquariumTicket.title,
    why: "The aquarium at the foot of Tokyo Skytree, for a second aquarium on another day.",
    ctaLabel: "Check Sumida Aquarium tickets →",
    url: sumidaAquariumTicket.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The free shuttle from Oimachi runs to a calendar on the aquarium's site, so you want data to check it on the day.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ShinagawaAquariumTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Shinagawa Aquarium Tickets 2026"
      title="Shinagawa Aquarium Tickets 2026: ¥1,350, Hours & Free Bus"
      description="Shinagawa Aquarium tickets 2026: ¥1,350 adults, ¥600 pupils, 10:00–17:00 (entry to 16:30), free bus from Oimachi. Not Maxell Aqua Park Shinagawa (¥2,800)."
      h1={<>Shinagawa Aquarium Tickets 2026: <br />¥1,350, Hours &amp; Free Bus</>}
      subtitle="The aquarium in Katsushima, Shinagawa — not the Maxell Aqua Park by Shinagawa Station: prices, hours and the free bus."
      badges={[`Checked ${CHECKED}`, "¥1,350 adult", "Tokyo"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Which Shinagawa aquarium, and what else to book" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Shinagawa Aquarium (in Katsushima, Shinagawa-ku) is not Maxell Aqua Park Shinagawa (by Shinagawa
            Station). A Shinagawa Aquarium ticket is <strong>¥1,350 for adults</strong> (high school and up) and ¥600
            for elementary and junior high pupils, open <strong>10:00–17:00</strong> with entry until 16:30; Maxell
            Aqua Park Shinagawa is <strong>¥2,800 for adults</strong> and ¥1,300 for pupils.
          </p>
          <p className={styles.bodyText}>
            At Shinagawa Aquarium children aged 4 and over pay ¥300 and over-65s ¥1,200. A free shuttle bus runs from
            stop 6 at the east exit of Oimachi Station (about 15 minutes). Klook sells tickets for both aquariums.
            Shinagawa Aquarium and Maxell Aqua Park, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: shinagawaAquariumTicket.url, label: "Check Shinagawa Aquarium tickets on Klook →" }}
      stats={[
        { label: "Adult", value: "¥1,350" },
        { label: "Elementary / junior high", value: "¥600" },
        { label: "Hours", value: "10:00–17:00" },
        { label: "Shuttle", value: "Free from Oimachi" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> at ¥1,350 it costs about half the adult price of Maxell Aqua Park
          (¥2,800). Check the shuttle calendar, and arrive by 16:30.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is Shinagawa Aquarium?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              With a disability certificate, the holder and one companion pay half. Local residents get a discount
              at the counter only.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Answer: adult (high school and up)", "¥1,350"],
              ["Senior (65+)", "¥1,200"],
              ["Elementary and junior high", "¥600"],
              ["Child (4+)", "¥300"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Shinagawa Aquarium prices:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.
                Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Which aquarium?",
          title: "Is Shinagawa Aquarium the same as Maxell Aqua Park Shinagawa?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              No. They are two different aquariums: Shinagawa Aquarium is in a park in Katsushima, reached from
              Oimachi, and Maxell Aqua Park is by Shinagawa Station.
            </p>
          ),
          table: {
            head: ["", "Shinagawa Aquarium", "Maxell Aqua Park Shinagawa"],
            rows: [
              ["Answer: adult ticket", "¥1,350", "¥2,800"],
              ["Elementary / junior high", "¥600", "¥1,300"],
              ["Age 4+", "¥300", "¥800"],
              ["Where", "Katsushima, Shinagawa-ku (free bus from Oimachi)", "By Shinagawa Station"],
            ],
            note: (
              <>
                Last checked: 2026-12-20.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>{" "}
                and{" "}
                <a href={AQUA_PARK} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{AQUA_PARK}</a>.
              </>
            ),
          },
          ctas: [{ href: maxellAquaParkShinagawaTicket.url, label: "Maxell Aqua Park Shinagawa tickets on Klook →" }],
        },
        {
          label: "Getting there",
          title: "How do you get to Shinagawa Aquarium?",
          body: (
            <p className={styles.bodyText}>
              The aquarium is at 3-2-1 Katsushima, Shinagawa-ku. The free shuttle bus leaves from stop 6 at the east
              exit bus rotary of Oimachi Station (JR, Tokyu and Rinkai lines) and takes about 15 minutes; it does not
              run on closed days.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Shuttle schedule</a>.
            </p>
          ),
          ctas: [{ href: shinagawaAquariumTicket.url, label: "Book Shinagawa Aquarium on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "More aquariums and indoor tickets in Tokyo",
        intro: "For a second stop, or to compare with the other Shinagawa aquarium.",
        tours: [maxellAquaParkShinagawaTicket, sumidaAquariumTicket, legolandDiscoveryCenterTokyoTicket],
      }}
      links={
        <p className={styles.bodyText}>
          Compare{" "}
          <Link href="/guides/attractions/maxell-aqua-park-shinagawa-tickets" style={linkStyle}>Maxell Aqua Park Shinagawa</Link>,{" "}
          <Link href="/guides/attractions/sumida-aquarium-tickets" style={linkStyle}>Sumida Aquarium</Link> and{" "}
          <Link href="/guides/attractions/sunshine-aquarium-tickets" style={linkStyle}>Sunshine Aquarium</Link>. With
          children, the{" "}
          <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo itinerary with kids</Link>{" "}
          has more ideas.
        </p>
      }
      faq={[
        {
          q: "How much is Shinagawa Aquarium?",
          a: `¥1,350 for adults (high school and up), ¥1,200 for over-65s, ¥600 for elementary and junior high pupils and ¥300 for children aged 4 and over. Checked ${CHECKED}.`,
        },
        {
          q: "What are Shinagawa Aquarium's opening hours?",
          a: "10:00–17:00, with entry until 16:30.",
        },
        {
          q: "Is there a free bus?",
          a: "Yes. A free shuttle runs from stop 6 at the east exit of Oimachi Station, about 15 minutes; check the calendar on the official site.",
        },
        {
          q: "Is it the same as Maxell Aqua Park Shinagawa?",
          a: "No. Maxell Aqua Park is by Shinagawa Station and costs ¥2,800 for adults; Shinagawa Aquarium is in Katsushima, reached from Oimachi, and costs ¥1,350.",
        },
        {
          q: "Can I buy Shinagawa Aquarium tickets on Klook?",
          a: "Yes. Klook sells a Shinagawa Aquarium e-ticket, valid any time within opening hours on the day.",
        },
      ]}
      related={[
        { href: "/guides/attractions/maxell-aqua-park-shinagawa-tickets", title: "Maxell Aqua Park Shinagawa Tickets" },
        { href: "/guides/attractions/sumida-aquarium-tickets", title: "Sumida Aquarium Tickets" },
        { href: "/guides/attractions/sunshine-aquarium-tickets", title: "Sunshine Aquarium Tickets" },
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
      ]}
      banner={{
        title: "An aquarium in Shinagawa",
        desc: "Admission to Shinagawa Aquarium in Katsushima.",
        label: "View Shinagawa Aquarium tickets →",
      }}
    />
  );
}
