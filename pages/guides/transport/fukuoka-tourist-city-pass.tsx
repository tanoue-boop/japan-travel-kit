import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { fukuokaTouristCityPass, teamlabForestFukuokaTicket, dazaifuYanagawaTravelPass } from "../../../lib/klook-links";
import { marineWorldUminonakamichiTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261203-A35 (day 7, run 28 Nov 2026). Every figure is from Fukuoka City's
// official tourism site, read by node fetch on 28 Nov 2026 (yokanavi.com/en/tourist-city-pass/
// redirects to gofukuoka.jp/citypass.html, which nishitetsu.jp/en/ticket/ also links to):
// one-day unlimited rides on buses, trains, subways and ferries; Fukuoka City adult 2,500 yen,
// child 1,250; Fukuoka City + Dazaifu 2,800 / 1,400; not valid on the Dazaifu Liner bus
// "Tabito"; valid for one day only; only for overseas tourists on a short-stay visa, passport
// shown at the counter; digital version in an app available to visitors from South Korea,
// Taiwan and Thailand; sales points include the Tenjin and Hakata bus terminals, Fukuoka
// Airport bus terminals, Nishitetsu Fukuoka (Tenjin) Station, the subway customer centres at
// Tenjin and Hakata and the Hakata Station General Information Center; paper version: scratch
// off the date, show it to the bus driver when getting off and to station staff at the gate.
// No Klook price is printed (Klook answers with 403).
//
// C01 (4 Dec 2026): 8.6th, 47 impressions, 0 clicks ("fukuoka tourist city pass", "fukuoka
// pass"). Google's top results on 4 Dec were gofukuoka.jp (Fukuoka City's own tourism site)
// and Klook/KKday listings, leading with the pass name and the ¥2,500 price, so the title
// keeps the name first and adds coverage and "worth it". Re-read on 4 Dec 2026:
// gofukuoka.jp/citypass.html (one day of unlimited buses, trains, subways and ferries; 2,500 /
// 1,250, with Dazaifu 2,800 / 1,400; not the Dazaifu Liner "Tabito") and Fukuoka City's
// gofukuoka.jp article 9f36c597… ("Nishitetsu and Showa bus lines, the Fukuoka City Subway,
// and both JR and Nishitetsu train lines and ferries").
//
// C01 (14 Dec 2026): 7.4th, 23 impressions, 0 clicks. Title changed once before (Dec 4), so this is
// the second and last change: price first. gofukuoka.jp/citypass.html re-read by node fetch on
// 14 Dec 2026: prices unchanged; the holder discounts in the new table are from the same page.
const ROUTE = "/guides/transport/fukuoka-tourist-city-pass";
const CHECKED = checkedLabel("2026-12-14");
const CHECKED_ISO = "2026-12-14";
const OFFICIAL = "https://gofukuoka.jp/citypass.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function FukuokaTouristCityPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Fukuoka Tourist City Pass"
      title="Fukuoka Tourist City Pass: ¥2,500 a Day, ¥2,800 With Dazaifu"
      description="Fukuoka Tourist City Pass: ¥2,500 for 1 day on Fukuoka City Subway, Nishitetsu and Showa buses, JR and Nishitetsu trains and ferries; ¥2,800 adds Dazaifu."
      h1={<>Fukuoka Tourist City Pass: <br />¥2,500 a Day, ¥2,800 With Dazaifu</>}
      subtitle="Fukuoka's one-day pass for overseas visitors: what it costs, which subway, train, bus and ferry lines it covers, and when it pays."
      badges={[`Checked ${CHECKED}`, "From ¥2,500", "Subway, buses, trains, ferries"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Fukuoka Tourist City Pass is <strong>¥2,500 for adults</strong> (¥1,250 for children) for{" "}
            <strong>one day of unlimited rides</strong> in Fukuoka City on the <strong>Fukuoka City Subway</strong>,{" "}
            <strong>Nishitetsu and Showa buses</strong>, <strong>JR and Nishitetsu trains</strong> and the city ferries;
            the version that adds the Nishitetsu train to Dazaifu is <strong>¥2,800</strong> (¥1,400). It is not valid
            on the Dazaifu Liner bus &quot;Tabito&quot;. Fukuoka City (gofukuoka.jp), Last checked: {CHECKED_ISO}.
          </p>
          <p className={styles.bodyText}>
            It is worth it on a day with several rides across the city, or with a Dazaifu round trip for ¥300 more.
            Only overseas tourists on a short-stay visa can buy it, showing a passport at a counter such as Hakata
            Bus Terminal or Fukuoka Airport. Klook sells the pass.
          </p>
        </>
      }
      main={{ href: fukuokaTouristCityPass.url, label: "Check the Fukuoka Tourist City Pass on Klook →" }}
      stats={[
        { label: "Fukuoka City", value: "¥2,500" },
        { label: "+ Dazaifu", value: "¥2,800" },
        { label: "Child", value: "¥1,250 / ¥1,400" },
        { label: "Valid", value: "1 day" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> worth it on a day with several rides across the city, or with a Dazaifu trip for
          ¥300 more. Bring your passport to collect it.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Fukuoka Tourist City Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Both versions are valid for one day. Holders also get discounts at listed facilities, such as Fukuoka
              City Museum. The Dazaifu Liner bus &quot;Tabito&quot; is not covered by either version.
            </p>
          ),
          table: {
            head: ["Version", "Adult", "Child"],
            rows: [
              ["Fukuoka City", "¥2,500", "¥1,250"],
              ["Fukuoka City + Dazaifu", "¥2,800", "¥1,400"],
            ],
            note: (
              <>
                Fukuoka City tourism prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Klook sells the pass at its own price.
              </>
            ),
          },
        },
        {
          label: "Buying and using it",
          title: "Who can buy it and how do you use it?",
          body: (
            <p className={styles.bodyText}>
              The pass is only for overseas tourists staying in Japan on a short-stay visa; show your passport at the
              counter. Counters include the Nishitetsu Tenjin Expressway Bus Terminal, Hakata Bus Terminal, the
              Fukuoka Airport bus terminals, Nishitetsu Fukuoka (Tenjin) Station, the subway customer centres at
              Tenjin and Hakata, and the Hakata Station General Information Center. A digital version in an app is
              only for visitors from South Korea, Taiwan and Thailand. With the paper pass, scratch off the date, show
              it to the bus driver when you get off, and to station staff at the ticket gate.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official pass page</a>.
            </p>
          ),
          ctas: [{ href: fukuokaTouristCityPass.url, label: "Book the Fukuoka Tourist City Pass on Klook →" }],
        },
        {
          label: "Discounts",
          title: "What discounts does the Fukuoka Tourist City Pass give?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Pass holders pay less at listed city sights, such as ¥720 instead of ¥800 at Fukuoka Tower. A few examples from Fukuoka City&apos;s list:
            </p>
          ),
          table: {
            head: ["Facility", "Adult, normal", "With the pass"],
            rows: [
              ["Fukuoka Tower (admission)", "¥800", "¥720"],
              ["Fukuoka City Museum (permanent exhibition)", "¥200", "¥150"],
              ["Fukuoka Art Museum (permanent exhibition)", "¥200", "¥150"],
              ["Fukuoka Asian Art Museum (permanent exhibition)", "¥200", "¥150"],
              ["Yusentei Garden", "¥200", "¥160"],
              ["Fukuoka City Science Museum (basic exhibition)", "From ¥510", "10% off"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Fukuoka City, Tourist City Pass page</a>.
              </>
            ),
          },
          ctas: [{ href: fukuokaTouristCityPass.url, label: "Check the Fukuoka Tourist City Pass on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Fukuoka and Dazaifu",
        intro: "Use the pass to reach the city's sights; for a longer Dazaifu and Yanagawa day, Nishitetsu's own ticket pack covers the boat too.",
        tours: [teamlabForestFukuokaTicket, marineWorldUminonakamichiTicket, dazaifuYanagawaTravelPass],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see the{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" style={linkStyle}>Fukuoka 2-day itinerary</Link>,{" "}
          <Link href="/guides/attractions/teamlab-fukuoka-tickets" style={linkStyle}>teamLab Fukuoka tickets</Link>,
          the{" "}
          <Link href="/guides/transport/dazaifu-yanagawa-pass" style={linkStyle}>Dazaifu &amp; Yanagawa pass</Link>{" "}
          and, for travel beyond the city, the{" "}
          <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> and{" "}
          <Link href="/guides/transport/sunq-pass" style={linkStyle}>SUNQ Pass</Link>.
          {" "}This pass stops at the city limits: for Yufuin, Beppu or Nagasaki the 3-day <Link href="/guides/transport/jr-kyushu-rail-pass#northern-kyushu-pass" style={linkStyle}>Northern Kyushu Pass</Link> is ¥15,000 (JR Kyushu, checked 16 December 2026) and covers the reserved seat on the <Link href="/guides/transport/yufuin-no-mori-train" style={linkStyle}>Yufuin no Mori train</Link> to Yufuin.
          {" "}By the bay, <Link href="/guides/attractions/marine-world-uminonakamichi-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Marine World Fukuoka (Uminonakamichi) tickets</Link> are ¥2,500 for adults, open 10:00–17:00 in winter.
        </p>
      }
      faq={[
        {
          q: "How much is the Fukuoka Tourist City Pass?",
          a: `¥2,500 for adults and ¥1,250 for children for Fukuoka City, or ¥2,800 and ¥1,400 including Dazaifu. Checked ${CHECKED}.`,
        },
        {
          q: "Does the Fukuoka Tourist City Pass cover Dazaifu?",
          a: "Only the Fukuoka City + Dazaifu version (¥2,800 for adults). Neither version covers the Dazaifu Liner bus \"Tabito\".",
        },
        {
          q: "Who can buy the pass?",
          a: "Overseas tourists staying in Japan on a short-stay visa, who must show their passport at the sales counter.",
        },
        {
          q: "Where can I buy it?",
          a: "At counters including Hakata Bus Terminal, the Fukuoka Airport bus terminals, Nishitetsu Fukuoka (Tenjin) Station and the Hakata Station General Information Center.",
        },
        {
          q: "What does the Fukuoka Tourist City Pass cover?",
          a: `One day of unlimited rides in Fukuoka City on the Fukuoka City Subway, Nishitetsu and Showa buses, JR and Nishitetsu trains, and the city ferries; the Dazaifu version adds the Nishitetsu train to Dazaifu. The Dazaifu Liner bus "Tabito" is not covered. Fukuoka City, checked ${CHECKED}.`,
        },
      ]}
      related={[
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2-Day Itinerary" },
        { href: "/guides/transport/dazaifu-yanagawa-pass", title: "Dazaifu & Yanagawa Pass" },
        { href: "/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass" },
        { href: "/guides/transport/sunq-pass", title: "SUNQ Pass" },
      ]}
      banner={{
        title: "One day around Fukuoka",
        desc: "The Fukuoka Tourist City Pass.",
        label: "View the Fukuoka Tourist City Pass →",
      }}
    />
  );
}
