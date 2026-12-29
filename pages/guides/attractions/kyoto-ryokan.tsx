import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import Stay22Map from "../../../components/Stay22Map";
import { EsimCtaBottom } from "../../../components/EsimCta";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import { kyotoStayAreas } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Kyoto ryokan, for the reader choosing the inn rather than the area (task jtk-20261229-01).
 * where-to-stay-in-kyoto picks the area; this page picks the ryokan (tatami room, dinner,
 * bath) and does not repeat that page's hotel areas. English only for now.
 *
 * Every fact is from the inn's own site or its own booking engine, read 29 Dec 2026. Prices
 * are for 2 adults in 1 room, 1 night, tax included as each engine states, lowest room that
 * night with dinner and breakfast. Nothing here is first-hand.
 *
 *   hiiragiya.co.jp (/access/, /room/, /faq/); go-hiiragiya.reservation.jp plans for 3 Feb,
 *     31 Mar and 3 Apr 2027: 二食付き ¥189,200 / ¥255,200 / ¥246,400 (non-member total)
 *   yuzuyaryokan.com (/access/, /rooms/, top page: no children); d-reserve hotelCode 0000000965:
 *     2-meal plans from ¥88,450 per person (date-limited official plan), check-in 15:00–18:00
 *   yoshi-ima.co.jp (top, /rooms/): Keihan Shijo / Sanjo 3 min, 16 rooms with bath, meals in
 *     the room, check-in 16:00 (last 19:00) / out 10:00; 489pro shows no price without a date
 *   izuyasu.com (/access, /faq/, /room/); 489pro-x: 2-meal plans from ¥83,940 for two (no date)
 *   kyoto-hatoya.jp (/access/, /room/, /hotspring-room/, /en); tripla engine: 3 Feb ¥34,520
 *     (dinner at the Isetan restaurant) / ¥43,120 (dinner in the hotel), 31 Mar ¥69,720,
 *     3 Apr ¥81,620
 *   hanaikada.co.jp (/access/, /faq/, /facilities/); reserve.489ban.net/client/hanaikada:
 *     3 Feb ¥27,500 pp basic plan (7.5-tatami room without bath), onsen-bath rooms sold out;
 *     31 Mar ¥27,500 pp; 3 Apr ¥28,600 pp; open-air room plans from ¥34,100 pp
 *   togetsutei.co.jp (/lg_en/, /faq/, /floor/); 489ban: no 2-meal plans on Tue/Wed Feb–Apr 2027,
 *     4 Feb ¥29,865 pp, 3 Apr cheapest left ¥100,100 pp
 *   rangetsu.jp/en (/access/, /room/, /spa/), rangetsu.rwiths.net: 3 Feb ¥49,500 pp; April–Sept
 *     stays open for booking 1 Feb
 *   dormy-hotels.com/resort/hotels/kadensho (/news/: closed 1 Dec 2026 – 20 Mar 2027 planned;
 *     /room/, /spa/, /dining/); 31 Mar ¥31,100 pp, 3 Apr ¥33,500 pp / open-air twin ¥44,500 pp;
 *     dormy-hotels.com/resort/faq/ tattoo rule
 *   kibune-fujiya.co.jp (/stay/, /faq/); 489ban: 3 Feb ¥35,000 pp, 31 Mar ¥34,200 pp, 3 Apr
 *     ¥37,500 pp
 *   hirobun.co.jp (/rooms/, /faq/, access); 489pro-x: 2-meal plans from ¥68,180 for two, February
 *     on sale on Sun, Mon, Thu–Sat in the calendar (not 3 Feb)
 *   seryo.co.jp/en (/en/access.html, /en/room.html, /hot_spring.html, /plan.html); booking engine
 *     behind a Cloudflare check, so no price
 *   city.kyoto.lg.jp/gyozai/page/0000236942.html: accommodation tax bands since 1 Mar 2026,
 *     on the room-only rate per person (meals and consumption tax excluded)
 *
 * Left out: Seikoro (no walking time on its site), Motonago (request form, no price), Onyado
 * Nono Kyoto Shichijo (no dinner), Hiroya (no online plans after 31 Jan 2027), Arashiyama
 * Benkei (booking engine unreadable), Kurama Onsen (no official site found).
 */

const CHECKED = "2026-12-29";
const OWN = checkedLabel(CHECKED);

const SLUG = "kyoto-ryokan";
const TRIPCOM = tripcomHotelListUrl("kyoto", SLUG);
const AGODA = agodaCityUrl("kyoto", "en", SLUG);
const kyotoStationHotels = kyotoStayAreas[0];
const gionHotels = kyotoStayAreas[2];

type Inn = {
  name: string;
  url: string;
  area: string;
  station: string;
  bath: string;
  price: string;
  priceNote: string;
};

const inns: Inn[] = [
  {
    name: "Hiiragiya",
    url: "https://www.hiiragiya.co.jp/",
    area: "Central (Fuyacho, Nakagyo)",
    station: "Kyoto Shiyakusho-mae (Tozai Line), about 5 min; Karasuma Oike about 7 min",
    bath: "Rooms with their own koyamaki-wood bath (groundwater, not onsen); 2 private family baths",
    price: "¥189,200",
    priceNote: "3 Feb, dinner and breakfast, non-member total",
  },
  {
    name: "Yuzuya Ryokan",
    url: "https://yuzuyaryokan.com/",
    area: "Gion, next to Yasaka Shrine",
    station: "Gion-Shijo (Keihan), about 5 min; Kyoto-Kawaramachi about 8 min",
    bath: "Room bath (unit bath in the rooms on sale); shared cypress bath with yuzu",
    price: "From ¥176,900",
    priceNote: "¥88,450 per person, date-limited plan on its own booking page",
  },
  {
    name: "Gion Yoshi-ima",
    url: "https://www.yoshi-ima.co.jp/",
    area: "Gion (Shinmonzen)",
    station: "Keihan Gion-Shijo or Sanjo, 3 min",
    bath: "Every room lists its own bath and toilet (16 rooms)",
    price: "Booking calendar only",
    priceNote: "No price shown without a date",
  },
  {
    name: "Izuyasu",
    url: "https://izuyasu.com/",
    area: "Kyoto Station (Higashinotoin)",
    station: "JR Kyoto, about 10 min",
    bath: "No room bath: 3 private family baths, first come, until 23:00",
    price: "From ¥83,940",
    priceNote: "Lowest 2-meal plan listed, before choosing a date",
  },
  {
    name: "Hatoya Zuihokaku",
    url: "https://kyoto-hatoya.jp/en",
    area: "Kyoto Station",
    station: "JR Kyoto (Karasuma central or west exit), about 5 min",
    bath: "3 special rooms with a natural onsen bath; shared onsen from its own spring",
    price: "¥43,120",
    priceNote: "3 Feb, sukiyaki dinner in the hotel; ¥34,520 with dinner at a restaurant in JR Kyoto Isetan",
  },
  {
    name: "Hanaikada",
    url: "https://www.hanaikada.co.jp/",
    area: "Arashiyama (south bank, by Togetsukyo)",
    station: "Hankyu Arashiyama, 5 min; free pickup from JR Saga-Arashiyama",
    bath: "4 rooms with an onsen bath (2 open-air); rooftop private open-air bath, ¥2,200 for 40 min",
    price: "¥55,000",
    priceNote: "3 Feb, room without bath; the onsen-bath rooms were sold out that night",
  },
  {
    name: "Togetsutei",
    url: "https://www.togetsutei.co.jp/lg_en/",
    area: "Arashiyama (south bank)",
    station: "Hankyu Arashiyama, 4 to 7 min (the inn's pages differ)",
    bath: "Open-air bath rooms (not onsen water), 1 room with onsen; private onsen bath, 45 min ¥4,400",
    price: "¥59,730",
    priceNote: "Thu 4 Feb, hinoki-bath room; no dinner plans on Tue or Wed, February to April",
  },
  {
    name: "Rangetsu",
    url: "https://rangetsu.jp/en/",
    area: "Arashiyama (north bank)",
    station: "Randen Arashiyama, about 5 min",
    bath: "Every room has its own bath (groundwater, not onsen); open-air only in the annex suite",
    price: "¥99,000",
    priceNote: "3 Feb, 34 m² standard room",
  },
  {
    name: "Kadensho",
    url: "https://dormy-hotels.com/resort/hotels/kadensho/",
    area: "Arashiyama (south bank)",
    station: "Hankyu Arashiyama, about 1 min",
    bath: "Twin rooms with a cypress open-air bath (heated tap water); 5 free private baths; onsen in the large bath",
    price: "¥62,200",
    priceNote: "31 Mar, standard double; closed for renovation 1 Dec 2026 to 20 Mar 2027 (planned)",
  },
  {
    name: "Kifune Fujiya",
    url: "https://www.kibune-fujiya.co.jp/",
    area: "Kibune, opposite the shrine's torii",
    station: "Kibune-guchi (Eizan), then Kyoto Bus 33 to Kibune, or free pickup booked ahead",
    bath: "No room bath; shared baths are spring water, not onsen",
    price: "¥70,000",
    priceNote: "3 Feb, botan-nabe (wild boar) plan, river-view room",
  },
  {
    name: "Hirobun",
    url: "https://hirobun.co.jp/",
    area: "Kibune, next to the shrine's Yui-no-yashiro",
    station: "Kibune-guchi (Eizan), then the inn's shuttle, 5 min (book ahead, 2 or more)",
    bath: "All 3 rooms have their own bath (Kurama-stone or cypress)",
    price: "From ¥68,180",
    priceNote: "February dates on sale; 3 Feb was not",
  },
  {
    name: "Seryo",
    url: "https://www.seryo.co.jp/en/",
    area: "Ohara, opposite Sanzen-in",
    station: "Ohara bus stop (Kyoto Bus), about 10 min on foot",
    bath: "2 of 9 rooms with a private open-air onsen bath; shared open-air onsen",
    price: "Booking calendar only",
    priceNote: "Its booking engine could not be read; phone +81-75-744-2301",
  },
];

const areaRows = [
  {
    area: "Gion and Higashiyama",
    inns: "Yuzuya, Gion Yoshi-ima",
    budget: "From ¥176,900 (Yuzuya)",
    getThere: "Bus 100 or 206 from Kyoto Station to Gion, or Keihan to Gion-Shijo",
    bestFor: "Evening walks in Gion and an early Kiyomizu-dera",
  },
  {
    area: "Central (Kyoto City Hall)",
    inns: "Hiiragiya",
    budget: "¥189,200",
    getThere: "Subway Karasuma Line to Karasuma Oike, change to the Tozai Line",
    bestFor: "A historic inn between both subway lines",
  },
  {
    area: "Kyoto Station",
    inns: "Izuyasu, Hatoya Zuihokaku",
    budget: "¥43,120 to ¥83,940",
    getThere: "5 to 10 min on foot from the shinkansen and the Haruka",
    bestFor: "One night before or after a train; luggage",
  },
  {
    area: "Arashiyama",
    inns: "Hanaikada, Togetsutei, Rangetsu, Kadensho",
    budget: "¥55,000 to ¥99,000",
    getThere: "JR Sagano Line to Saga-Arashiyama, Hankyu or Randen to Arashiyama",
    bestFor: "Onsen water and the bamboo grove before the crowds",
  },
  {
    area: "Kibune and Ohara",
    inns: "Kifune Fujiya, Hirobun (Kibune); Seryo (Ohara)",
    budget: "¥68,180 to ¥70,000 (Kibune)",
    getThere: "Eizan Railway to Kibune-guchi plus a pickup; Kyoto Bus to Ohara",
    bestFor: "A mountain night with hot pot in winter",
  },
];

const bathRows = [
  {
    kind: "Open-air bath in the room, onsen water",
    stays: "Hanaikada (detached room and a 10-tatami room), Seryo (2 rooms)",
    note: "Few rooms: at Hanaikada both were sold out on 3 Feb, 31 Mar and 3 Apr",
  },
  {
    kind: "Open-air bath in the room, not onsen water",
    stays: "Togetsutei (2 rooms), Kadensho (twin rooms), Rangetsu (annex suite)",
    note: "Kadensho's open-air twin was ¥89,000 for two on 3 Apr",
  },
  {
    kind: "Onsen bath in the room, indoors",
    stays: "Hatoya Zuihokaku (3 special rooms), Togetsutei (1 room), Hanaikada (stone bath room)",
    note: "Hatoya's water is from its own spring, 910 m down",
  },
  {
    kind: "Own bath in every room, not onsen",
    stays: "Hiiragiya, Gion Yoshi-ima, Rangetsu, Hirobun",
    note: "Hiiragiya and Rangetsu use groundwater",
  },
  {
    kind: "Private bath you lock for a session",
    stays: "Izuyasu (3, free, first come), Hiiragiya (2), Kadensho (5, free), Hanaikada (¥2,200 for 40 min), Togetsutei (¥4,400 for 45 min)",
    note: "The easy answer for tattoos: no one else is in the bath",
  },
];

const ruleRows = [
  { inn: "Hiiragiya", dinner: "18:00 or 19:00", checkIn: "15:00 / out 11:00", curfew: "Not stated", other: "Rooms for children are limited: ask first" },
  { inn: "Yuzuya Ryokan", dinner: "In the Isshinkyo dining room", checkIn: "15:00–18:00 / out 11:00", curfew: "Not stated", other: "No children" },
  { inn: "Gion Yoshi-ima", dinner: "In your room", checkIn: "16:00, last 19:00 / out 10:00", curfew: "Not stated", other: "" },
  { inn: "Izuyasu", dinner: "19:00, 7-course kaiseki", checkIn: "15:00, by 21:00 / out 11:00", curfew: "Door locked at 23:00", other: "Family baths until 23:00, showers only in the morning" },
  { inn: "Hatoya Zuihokaku", dinner: "Starts 17:30 to 19:00 (in-hotel plan)", checkIn: "Not stated", curfew: "Not stated", other: "Tattoos may be refused in the shared bath if visible" },
  { inn: "Hanaikada", dinner: "In your room, 17:30–19:30", checkIn: "15:00, arrive by 19:00 / out 10:00", curfew: "Not stated", other: "After 19:30 dinner is forfeited, no refund" },
  { inn: "Togetsutei", dinner: "In the dining hall", checkIn: "16:00–19:30 / out 10:00", curfew: "Not stated", other: "" },
  { inn: "Rangetsu", dinner: "17:30, 18:00 or 18:30", checkIn: "15:00, last 18:30 with dinner / out 11:00", curfew: "24:00", other: "" },
  { inn: "Kadensho", dinner: "Sittings from 17:30 or 20:00", checkIn: "15:00 / out 11:00", curfew: "Not stated", other: "No tattoos in the large bath: use the room or private baths" },
  { inn: "Kifune Fujiya", dinner: "17:30 or 18:00", checkIn: "16:00 / out 10:00", curfew: "Not stated", other: "No children under primary-school age" },
  { inn: "Hirobun", dinner: "Hot pot or kaiseki, by plan", checkIn: "15:00–17:00 / out 10:00", curfew: "Not stated", other: "No children aged 12 or under" },
  { inn: "Seryo", dinner: "Not stated", checkIn: "15:00 / out 10:00", curfew: "Not stated", other: "" },
];

const springRows = [
  { inn: "Hiiragiya", mar31: "¥255,200", apr3: "¥246,400", note: "Both on sale; ¥189,200 on 3 Feb" },
  { inn: "Hatoya Zuihokaku", mar31: "¥69,720", apr3: "¥81,620", note: "About double 3 Feb (¥34,520)" },
  { inn: "Hanaikada", mar31: "¥55,000", apr3: "¥57,200 (1 room left)", note: "Rooms with an onsen bath sold out both nights" },
  { inn: "Kadensho", mar31: "¥62,200", apr3: "¥67,000; open-air twin ¥89,000", note: "Reopens 20 Mar (planned)" },
  { inn: "Kifune Fujiya", mar31: "¥68,400", apr3: "¥75,000", note: "Both on sale" },
  { inn: "Togetsutei", mar31: "Not on sale (Wednesday)", apr3: "¥200,200, few left", note: "Cheaper room types sold out" },
  { inn: "Rangetsu", mar31: "No plans yet", apr3: "No plans yet", note: "April to September stays open for booking on 1 Feb 2027" },
  { inn: "Izuyasu, Hanaikada", mar31: "—", apr3: "—", note: "Both open bookings 6 months ahead" },
];

const taxRows = [
  { band: "Under ¥6,000", tax: "¥200" },
  { band: "¥6,000 to under ¥20,000", tax: "¥400" },
  { band: "¥20,000 to under ¥50,000", tax: "¥1,000" },
  { band: "¥50,000 to under ¥100,000", tax: "¥4,000" },
  { band: "¥100,000 and over", tax: "¥10,000" },
];

const faqItems = [
  {
    q: "How much is a ryokan in Kyoto?",
    a: `For two people with dinner and breakfast on Wednesday 3 February 2027, the inns' own booking pages ran from ¥43,120 (Hatoya Zuihokaku by Kyoto Station) and ¥55,000 (Hanaikada in Arashiyama) to ¥99,000 (Rangetsu) and ¥189,200 (Hiiragiya in central Kyoto). Kyoto's accommodation tax is added per person per night: ¥1,000 when the room-only rate is ¥20,000 to under ¥50,000 per person, ¥4,000 from ¥50,000. Read ${OWN}.`,
  },
  {
    q: "Which Kyoto ryokan have a private onsen in the room?",
    a: "Of the 12 in this guide: Hanaikada in Arashiyama (a detached room and a 10-tatami room with an open-air onsen bath), Seryo in Ohara (2 of 9 rooms with an open-air onsen bath), Hatoya Zuihokaku by Kyoto Station (3 special rooms with natural onsen) and Togetsutei (1 onsen room). Togetsutei's and Kadensho's open-air room baths are not onsen water. These rooms are few and sold out first: Hanaikada's were sold out on 3 Feb, 31 Mar and 3 Apr 2027.",
  },
  {
    q: "Which area of Kyoto is best for a ryokan?",
    a: "Gion for the evening walk and an early Kiyomizu-dera (Yuzuya is 5 minutes from Gion-Shijo, Gion Yoshi-ima 3 minutes); Arashiyama for onsen water and the bamboo grove early (Hanaikada 5 minutes from Hankyu Arashiyama); Kyoto Station for a night next to the train (Hatoya Zuihokaku 5 minutes, Izuyasu 10); Kibune or Ohara for a night in the mountains: Kibune-guchi is about 30 minutes from Demachiyanagi on the Eizan Railway, then the inn's pickup, and Ohara is about 90 minutes from Kyoto Station on the Kyoto Bus.",
  },
  {
    q: "Do Kyoto ryokan have a curfew?",
    a: "Some do. Izuyasu near Kyoto Station locks its door at 23:00 and Rangetsu in Arashiyama has a 24:00 curfew. Dinner times are fixed too: Hanaikada asks you to arrive by 19:00 and forfeits dinner after 19:30, Rangetsu's last check-in with dinner is 18:30, and Hiiragiya serves at 18:00 or 19:00.",
  },
  {
    q: "How far ahead should you book a Kyoto ryokan for cherry blossom season 2027?",
    a: "Now. On 29 December 2026 Hanaikada's onsen-bath rooms were already sold out for 31 March and 3 April 2027, and Togetsutei's cheapest room left on 3 April was ¥200,200 for two. Izuyasu and Hanaikada open bookings 6 months ahead; Rangetsu opens April to September stays on 1 February 2027. Kyoto's normal full-bloom date is 4 April.",
  },
];

const TITLE = "Kyoto Ryokan 2026: 12 by Area & Price | Japan Travel Kit";
const H1 = "Kyoto Ryokan 2026: 12 Stays by Area & Price";
const DESCRIPTION =
  "Kyoto ryokan compared: 12 inns in Gion, Kyoto Station, Arashiyama, Kibune and Ohara, ¥43,120 to ¥189,200 for two with dinner, room baths and rules.";

const ROUTE = "/guides/attractions/kyoto-ryokan";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time" },
  { href: "/guides/attractions/hakone-ryokan-private-onsen", title: "Hakone Ryokan with Private Onsen 2026: 15 by Area & Budget" },
  { href: "/guides/attractions/kyoto-tea-ceremony", title: "Kyoto Tea Ceremony 2026: Price ¥3,300–¥7,000 & Best Places" },
  { href: "/guides/attractions/kyoto-kimono-rental", title: "Kimono Rental Kyoto 2026: 8 Shops, Prices & Kyoto Station" },
  { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3 Day Itinerary" },
  { href: "/guides/attractions/japan-cherry-blossom-season", title: "Japan Cherry Blossom Season 2027: Dates, Best Spots & Tours" },
];

const cellStyle = { fontSize: "0.86rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={cellStyle}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KyotoRyokanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESCRIPTION, updated }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Kyoto Ryokan", item: URL },
              ],
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kyoto Ryokan</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Tatami, dinner and a bath, in five parts of Kyoto. Twelve inns with the price for two from each
            inn&apos;s own booking page.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "12 inns, 5 areas", "Prices for two with dinner", "Spring 2027 checked"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Lead: the answer, then the one opening CTA (the Stay22 map). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A <strong>Kyoto ryokan</strong> with dinner and breakfast cost <strong>¥43,120 to ¥189,200 for two</strong>{" "}
            on a winter weekday (Wednesday 3 February 2027, on each inn&apos;s own booking page, read {OWN}): about
            ¥55,000 to ¥99,000 in Arashiyama, ¥68,180 to ¥70,000 in Kibune, and ¥189,200 at Hiiragiya in central
            Kyoto (Yuzuya in Gion lists from ¥176,900). Cherry blossom nights cost more and the rooms with an onsen bath sell out first.
          </p>
          <p className={styles.bodyText}>
            The 12 inns below are in <strong>Gion and Higashiyama</strong>, central Kyoto, by{" "}
            <strong>Kyoto Station</strong>, in <strong>Arashiyama</strong> and in <strong>Kibune and Ohara</strong>{" "}
            in the hills to the north. Choosing the area first? Our{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link> guide compares the
            hotel areas by line and travel time.
          </p>
          <Stay22Map place="gion" />
        </section>

        {/* The list */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The list</span>
          <h2 className={styles.sectionTitle}>Which Kyoto Ryokan Fits Your Budget?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Under ¥60,000 for two with dinner: Hatoya Zuihokaku by Kyoto Station (¥43,120) or Hanaikada in
            Arashiyama (¥55,000, room without a bath). Under ¥100,000: Kifune Fujiya in Kibune (¥70,000) or Rangetsu in
            Arashiyama (¥99,000, a bath in every room). A historic inn in the centre: Hiiragiya (¥189,200). All are the
            inn&apos;s own price for Wednesday 3 February 2027 unless the note says otherwise.
          </p>
          <Table
            head={["Ryokan", "Area", "Nearest station, on foot", "Room bath", "For 2, 1 night, 2 meals", "Checked"]}
            rows={inns.map((row) => [
              <a key="n" href={row.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
                {row.name}
              </a>,
              row.area,
              row.station,
              row.bath,
              <span key="p">
                <strong>{row.price}</strong>
                <br />
                <span style={{ color: "var(--text-muted)" }}>{row.priceNote}</span>
              </span>,
              CHECKED,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}. Prices are each inn&apos;s own, for two adults in one room, consumption tax
            included as its booking page states, for the cheapest room on sale that night with dinner and breakfast;
            &quot;from&quot; is the lowest 2-meal rate the page lists before a date is chosen. Kyoto&apos;s
            accommodation tax is added per person per night, and inns with onsen water add a ¥150 bathing tax per
            person. Station times are from each inn&apos;s access page.
          </p>
        </section>

        {/* Areas */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Areas</span>
          <h2 className={styles.sectionTitle}>Which Area of Kyoto Is Best for a Ryokan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Gion for a first visit, Arashiyama for onsen water, Kyoto Station for a night next to the
            train.</strong> Yuzuya is 5 minutes from Gion-Shijo and next to Yasaka Shrine, so the Gion lanes and
            Kiyomizu-dera are a walk. Arashiyama is the one area here with onsen water in the inns&apos; baths
            (Hanaikada, Togetsutei, Kadensho), and the bamboo grove is quiet before the day trippers arrive. Kibune is
            about 30 minutes from Demachiyanagi on the Eizan Railway plus the inn&apos;s pickup, and Ohara about 90
            minutes from Kyoto Station on the Kyoto Bus (the inns&apos; own figures): a night out, not a base.
          </p>
          <Table
            head={["Area", "Ryokan in this guide", "For 2 with dinner", "Getting there", "Best for"]}
            rows={areaRows.map((r) => [r.area, r.inns, r.budget, r.getThere, r.bestFor])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}. Budgets are the prices in the table above. For hotels rather than ryokan in the
            same areas, see <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link>.
          </p>
          <Stay22Map address="Arashiyama, Kyoto, Japan" label="Arashiyama" bare />
        </section>

        {/* Compare the same dates — after the comparison sections (task jtk-20261229-01). */}
        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>Compare the Same Dates on Trip.com and Agoda</h2>
          <p className={styles.bodyText}>
            Open the Kyoto list with your dates and filter for a Japanese-style room or ryokan; check that the room
            type itself says it has its own bath or an open-air bath. Prices are each site&apos;s own and change by
            date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
              Compare Kyoto ryokan on Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.verdictBtn}>
              Compare Kyoto hotels on Agoda →
            </a>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={gionHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion hotels on Klook →
            </KlookLink>
            <KlookLink href={kyotoStationHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station hotels on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Baths */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Baths</span>
          <h2 className={styles.sectionTitle}>Which Kyoto Ryokan Have a Private Onsen or Bath?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Few Kyoto inns have onsen water in the room.</strong> Of these 12, Hanaikada (2 open-air rooms)
            and Seryo (2 of 9 rooms) have an open-air onsen bath in the room, and Hatoya Zuihokaku has 3 special rooms
            with natural onsen. Most of the rest give every room its own ordinary bath, or a private bath you lock for
            a session.
          </p>
          <Table head={["Bath", "Ryokan", "Note"]} rows={bathRows.map((r) => [r.kind, r.stays, r.note])} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}, on each inn&apos;s room and bath pages. For more inns with a bath of your own in
            the room, see our{" "}
            <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen</Link> guide.
          </p>
        </section>

        {/* Price */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Ryokan in Kyoto?</h2>
          <p className={styles.bodyText}>
            <strong>About ¥55,000 to ¥100,000 a night for two with dinner and breakfast at most of these inns, from
            ¥43,120 by Kyoto Station to ¥189,200 at Hiiragiya</strong> (Wednesday 3 February 2027). The same rooms cost
            more in spring: Hatoya Zuihokaku ¥34,520 on 3 February and ¥81,620 on Saturday 3 April; Hiiragiya ¥189,200
            and ¥246,400.
          </p>
          <p className={styles.bodyText}>
            On top of the room price, Kyoto City charges an accommodation tax per person per night. Since 1 March
            2026 it is set by the room-only rate per person, without meals or consumption tax:
          </p>
          <Table head={["Room-only rate, per person per night", "Kyoto accommodation tax"]} rows={taxRows.map((r) => [r.band, r.tax])} />
          <p className={styles.bodyText} style={noteStyle}>
            Kyoto City&apos;s own bands, read {OWN} (
            <a href="https://www.city.kyoto.lg.jp/gyozai/page/0000236942.html" target="_blank" rel="noopener noreferrer">city.kyoto.lg.jp</a>
            ). Hanaikada and Hatoya Zuihokaku also add a bathing tax of ¥150 per person for their onsen.
          </p>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Rules</span>
          <h2 className={styles.sectionTitle}>What Are the Ryokan Rules (Dinner Time, Curfew, Tattoos)?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Arrive by about 18:00 to 19:00 if dinner is included.</strong> Hanaikada forfeits dinner after
            19:30, Rangetsu&apos;s last check-in with dinner is 18:30, and Hirobun&apos;s check-in ends at 17:00. Two
            inns state a curfew: Izuyasu locks its door at 23:00 and Rangetsu at 24:00. On tattoos, Kadensho does
            not allow them in the large bath and Hatoya may refuse them if visible; a room bath or a private bath
            avoids the question.
          </p>
          <Table
            head={["Ryokan", "Dinner", "Check-in / out", "Curfew", "Also"]}
            rows={ruleRows.map((r) => [r.inn, r.dinner, r.checkIn, r.curfew, r.other || "—"])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}, on each inn&apos;s FAQ, room and plan pages. &quot;Not stated&quot; means the
            inn&apos;s own pages do not say.
          </p>
        </section>

        {/* Spring 2027 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Spring 2027</span>
          <h2 className={styles.sectionTitle}>How Far Ahead Should You Book for Spring 2027 (Cherry Blossom)?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Now, for late March and early April.</strong> Kyoto&apos;s normal full-bloom date is 4 April, and
            the first 2027 forecast puts it about 1 April (see our{" "}
            <Link href="/guides/attractions/japan-cherry-blossom-season">Japan cherry blossom season</Link> guide). On
            29 December Hanaikada&apos;s rooms with an onsen bath were already sold out for both nights below, and
            Togetsutei had only its ¥200,200 rooms left for Saturday 3 April.
          </p>
          <Table
            head={["Ryokan", "Wed 31 Mar 2027", "Sat 3 Apr 2027", "Note"]}
            rows={springRows.map((r) => [r.inn, r.mar31, r.apr3, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}. Two adults, one room, dinner and breakfast, the cheapest room on sale on each
            inn&apos;s own booking page.
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{guide.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
