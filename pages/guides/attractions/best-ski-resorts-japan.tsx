import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookLink from "../../../components/KlookLink";
import Stay22Button from "../../../components/Stay22Button";
import Stay22Map from "../../../components/Stay22Map";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { naganoHakubaShuttleBus, nisekoResortShuttleBus, rusutsuResortShuttleBus } from "../../../lib/klook-links";
import { INBOUND_REL, jbtUrls } from "../../../lib/inbound-partners";
import { SAFETYWING_URL } from "../../../components/SkiInsuranceIntl";

/**
 * Best ski resorts in Japan — task jtk-20261221-01 (21 Dec 2026). The site had a lift-ticket
 * page for 24 resorts, the trips (japan-ski-trip-itinerary, hakuba-5-day-ski-itinerary,
 * niseko-5-day-itinerary), the bookings (hakuba-ski-tours, niseko-ski-tours) and the beds
 * (where-to-stay-in-*), but nothing answering "which resort?" — searches such as
 * "japan ski resorts" and "fujiten vs gala yuzawa" were landing on single-resort pages.
 * This page is the chooser: one table of 16 resorts, Niseko vs Hakuba, day trips from Tokyo,
 * seasons and the cost of a day. Each row hands off to that resort's lift-ticket page.
 *
 * Every lift price is the value on our own lift-ticket page; those were re-read on the
 * official sites on these dates (no price had changed):
 *   21 Dec 2026 (task F01, Playwright): Happo-one, Goryu & Hakuba47, Tsugaike, Iwatake.
 *   21 Dec 2026 (this task): Nozawa Onsen (nozawaski.com, + the 21 Dec notice: opening postponed
 *     for lack of snow, preparing to open 28 Dec), Naeba, Myoko Suginohara (princehotels.co.jp),
 *     Lotte Arai (Playwright), Zao (zaomountainresort.com/chrage/), GALA Yuzawa (gala.co.jp,
 *     slope opening of 19 Dec postponed — 17 Dec notice; sightseeing only on 21 Dec),
 *     Hakuba Valley pass, Niseko United (niseko.ne.jp + hanazononiseko.com online prices),
 *     Rusutsu (+ 21 Dec notice "most of the skiable trails are now open"), Furano (Playwright),
 *     Kiroro (3 of 9 lifts open 21 Dec), Sapporo Teine (open 21 Dec).
 *   19 Dec 2026: Shiga Kogen, Tomamu (Tomamu's operation page also rendered 21 Dec: open).
 *   GALA rental: gala.co.jp/winter/rental/ read 21 Dec — standard ski 3-piece set ¥6,500 a day
 *     (junior high and over).
 * Travel times and fares are carried from the route pages with their own check dates:
 *   tokyo-to-hakuba (9 Dec), nozawa-onsen-ski (17 Nov), gala-yuzawa-ski-day-trip-from-tokyo
 *   (¥7,130 / 71 min, JR SKISKI ¥18,700 for a 5 Jan 2027 departure read 3 Dec), shiga-kogen
 *   lift page (19 Dec), naeba lift page, zao-snow-monsters-tour (JNTO, about 2.5 h),
 *   sapporo-to-niseko-transfer and components/ChitoseSkiResortAccess (11 Dec),
 *   sapporo-ski-day-trip (Rusutsu Express 105 min ¥3,000; Kiroro liner about 1 h 15 min),
 *   kiroro lift page (¥2,800), sapporo-to-furano (Chuo Bus 3 h ¥2,700), tomamu-ice-village
 *   (JR about 100 min) and the tomamu lift page (¥5,880).
 * No nightly hotel rate: neither the resorts nor Stay22 publish one we could cite, so none is
 * written. No Klook prices. Klook links go out as ?aid=119070 (no ad id free, spare = 0).
 * Nothing here is first-hand.
 */

const CHECKED_ISO = "2026-12-21";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/attractions/best-ski-resorts-japan";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const TITLE = "Best Ski Resorts in Japan 2026-27: 16 Compared by Price";
const DESCRIPTION =
  "Japan ski resorts compared for 2026-27: 16 adult day tickets from ¥7,500 to ¥16,700, time from Tokyo or Sapporo, seasons, Niseko vs Hakuba, where to stay.";

const SRC = {
  happo: "https://www.happo-one.jp/en/ticket/",
  goryu: "https://hakuba47.co.jp/en/lift-tickets/",
  tsugaike: "https://www.tsugaike.gr.jp/snow/price",
  iwatake: "https://iwatake-mountain-resort.com/winter/rates",
  valley: "https://www.hakubavalley.com/en/ticket_en/",
  nozawa: "https://nozawaski.com/winter/lift_price/",
  shiga: "https://www.shigakogen-ski.or.jp/english/ticket/",
  gala: "https://gala.co.jp/winter/hours-pricing/",
  galaRental: "https://gala.co.jp/winter/rental/",
  naeba: "https://www.princehotels.co.jp/ski/naeba/winter/lift/",
  lotte: "https://www.lottehotel.com/arai-resort/en/snow/ski-lift/economy-class",
  zao: "https://zaomountainresort.com/chrage/",
  niseko: "https://www.niseko.ne.jp/en/lift/",
  rusutsu: "https://rusutsu.com/en/winter-lift-tickets/",
  furano: "https://www.princehotels.co.jp/ski/furano/winter/lift/",
  tomamu: "https://www.snowtomamu.jp/winter/en/ski/ticket/",
  kiroro: "https://www.kiroro.co.jp/lift_price/",
  teine: "https://sapporo-teine.com/snow/lift-time",
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Resort = {
  name: string;
  region: string;
  /** Adult 1-day ticket in the main season, window price (online in brackets when published). */
  price: string;
  /** What is on sale on 21 Dec 2026 when it differs from the main-season price. */
  now?: string;
  season: string;
  getThere: string;
  forWho: string;
  ticket: string;
  stay: string;
};

/** Honshu. First row is the answer for a first trip from Tokyo. */
const honshu: Resort[] = [
  {
    name: "Hakuba Happo-one — first trip from Tokyo",
    region: "Hakuba, Nagano",
    price: "¥9,800 (19 Dec – 22 Mar)",
    now: "¥6,400 to 25 Dec (first-ski rate); upper runs only from 21 Dec",
    season: "From 1 Dec; spring rate to 5 May",
    getThere: "Tokyo: shinkansen to Nagano + Alpico bus, from 2 h 50 min, ¥11,750",
    forWho: "The Happo village holds most of the valley's lodgings; free Happo loop shuttle",
    ticket: "/guides/attractions/hakuba-happo-one-lift-ticket",
    stay: "/guides/attractions/where-to-stay-in-hakuba",
  },
  {
    name: "Hakuba Goryu & Hakuba47",
    region: "Hakuba, Nagano",
    price: "¥10,000 (¥9,500 online)",
    now: "Hakuba47 reopens 22 Dec",
    season: "Spring rate from 10 Mar",
    getThere: "Same as Happo-one; the Tokyo and Nagano buses stop at Hakuba Goryu",
    forWho: "Two linked areas on one ticket; night skiing every day at Goryu",
    ticket: "/guides/attractions/hakuba-goryu-47-lift-ticket",
    stay: "/guides/attractions/where-to-stay-in-hakuba",
  },
  {
    name: "Tsugaike Mountain Resort",
    region: "Hakuba, Nagano",
    price: "¥9,800 (main season, to 22 Mar)",
    now: "¥8,000 now (first-ski rate, extended)",
    season: "To 5 May (spring rate from 23 Mar)",
    getThere: "Tokyo: shinkansen + Alpico bus to Tsugaike (¥3,800)",
    forWho: "Beginners: base slope over 1,200 m wide, 8° average",
    ticket: "/guides/attractions/tsugaike-kogen-lift-ticket",
    stay: "/guides/attractions/where-to-stay-in-hakuba",
  },
  {
    name: "Hakuba Iwatake",
    region: "Hakuba, Nagano",
    price: "¥7,500 (¥6,800 online in advance), from 26 Dec",
    now: "¥5,500 to 25 Dec; sightseeing only on 21 Dec",
    season: "18 Dec – 28 Mar",
    getThere: "Same as Happo-one; the Alpico bus stops at Iwatake",
    forWho: "The cheapest day ticket of the Hakuba resorts here",
    ticket: "/guides/attractions/hakuba-iwatake-lift-ticket",
    stay: "/guides/attractions/where-to-stay-in-hakuba",
  },
  {
    name: "Nozawa Onsen",
    region: "Nagano",
    price: "¥7,800 (19 Dec – 28 Mar)",
    now: "Opening postponed for lack of snow; preparing to open 28 Dec",
    season: "To 5 May",
    getThere: "Tokyo: shinkansen to Iiyama about 1 h 45 min + 25-min Liner bus, ¥9,290",
    forWho: "Slopes above a hot-spring village with 13 donation-based public baths",
    ticket: "/guides/attractions/nozawa-onsen-lift-ticket",
    stay: "/guides/attractions/nozawa-onsen-ski",
  },
  {
    name: "Shiga Kogen",
    region: "Nagano",
    price: "¥9,500 (¥8,500 online), all 18 areas",
    season: "5 Dec – 5 May",
    getThere: "Tokyo: shinkansen to Nagano 1 h 19 min + Nagaden bus 1 h 18 min (¥3,000)",
    forWho: "18 areas on one ticket; on the bus route past the snow monkeys",
    ticket: "/guides/attractions/shiga-kogen-lift-ticket",
    stay: "/guides/attractions/nagano-2-day-itinerary",
  },
  {
    name: "GALA Yuzawa — day trip from Tokyo",
    region: "Yuzawa, Niigata",
    price: "¥8,000 (¥7,000 web)",
    now: "Slope opening (19 Dec) postponed — sightseeing only on 21 Dec",
    season: "19 Dec – 5 May (when snow allows)",
    getThere: "Tokyo: direct shinkansen to GALA Yuzawa Station, 71 min, ¥7,130",
    forWho: "A first ski day without a hotel night",
    ticket: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    stay: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
  },
  {
    name: "Naeba",
    region: "Yuzawa, Niigata",
    price: "¥9,800 (Mt. Naeba with Kagura ¥11,800)",
    season: "18 Dec – 4 Apr; Dragondola 26 Dec – 22 Mar",
    getThere: "Tokyo: about 2 h (shinkansen to Echigo-Yuzawa + about 40 min by road)",
    forWho: "Kagura by the Dragondola on the Mt. Naeba ticket; free up to elementary school",
    ticket: "/guides/attractions/naeba-lift-ticket",
    stay: "/guides/attractions/naeba-lift-ticket",
  },
  {
    name: "Lotte Arai",
    region: "Myoko, Niigata",
    price: "¥7,777 Economy (12 Dec – 21 Mar)",
    season: "12 Dec – 9 May (scheduled)",
    getThere: "Tokyo: Hokuriku Shinkansen to Joetsumyoko, then the resort shuttle for hotel guests",
    forWho: "Cheapest window day ticket of the Niigata resorts here; night skiing Fri–Sat (¥3,333)",
    ticket: "/guides/attractions/lotte-arai-lift-ticket",
    stay: "/guides/attractions/lotte-arai-lift-ticket",
  },
  {
    name: "Zao Onsen",
    region: "Yamagata",
    price: "¥8,000 (¥9,000 at peak)",
    season: "From 12 Dec to 5 May at the latest",
    getThere: "Tokyo: shinkansen to Yamagata about 2.5 h + bus 36–40 min (¥1,200)",
    forWho: "The snow monsters (ropeway ¥4,600) and an onsen town",
    ticket: "/guides/attractions/zao-onsen-lift-ticket",
    stay: "/guides/attractions/zao-snow-monsters-tour",
  },
];

/** Hokkaido. First row is the answer for the snow. */
const hokkaido: Resort[] = [
  {
    name: "Niseko United — Hokkaido snow, most English",
    region: "Niseko, Hokkaido",
    price: "¥13,500 All Mountain (24 Dec – 28 Feb; ¥12,800 online)",
    now: "¥12,600 (¥11,900 online) to 23 Dec",
    season: "From 28 Nov; Hirafu and Annupuri to 5 May",
    getThere: "New Chitose: Resort Liner about 2 h 30 min, ¥6,000. Sapporo: ski bus 3 h 6 min, ¥6,000",
    forWho: "Four linked areas on one pass; night skiing 12 Dec – 22 Mar",
    ticket: "/guides/attractions/niseko-lift-ticket",
    stay: "/guides/attractions/where-to-stay-in-niseko",
  },
  {
    name: "Rusutsu",
    region: "Hokkaido",
    price: "¥16,700 (¥13,200 online)",
    season: "Regular to 14 Mar; spring to 31 Mar",
    getThere: "Sapporo: Rusutsu Express 105 min, ¥3,000. New Chitose: ski bus ¥5,500",
    forWho: "Buy online: the app price saves ¥3,500 a day",
    ticket: "/guides/attractions/rusutsu-lift-ticket",
    stay: "/guides/attractions/rusutsu-lift-ticket",
  },
  {
    name: "Furano",
    region: "Hokkaido",
    price: "¥9,000 (5 Dec – 22 Mar)",
    season: "28 Nov – 5 May",
    getThere: "Sapporo: Chuo Bus about 3 h, ¥2,700; JR about 2 h",
    forWho: "Families — children up to elementary school ski free",
    ticket: "/guides/attractions/furano-lift-ticket",
    stay: "/guides/transport/sapporo-to-furano",
  },
  {
    name: "Tomamu",
    region: "Hokkaido",
    price: "¥9,500 (¥9,200 online)",
    season: "1 Dec – 5 Apr",
    getThere: "Sapporo: JR limited express about 100 min, ¥5,880",
    forWho: "One resort with the Ice Village; under-7s free",
    ticket: "/guides/attractions/tomamu-lift-ticket",
    stay: "/guides/attractions/tomamu-ice-village",
  },
  {
    name: "Kiroro",
    region: "Hokkaido",
    price: "¥9,200 (12 Dec – 11 Apr)",
    now: "3 of 9 lifts open on 21 Dec",
    season: "From 28 Nov; to 5 May (scheduled)",
    getThere: "Sapporo: Kiroro Sapporo Liner about 1 h 15 min, ¥2,800",
    forWho: "About 1 h 15 min from Sapporo by its own liner",
    ticket: "/guides/attractions/kiroro-lift-ticket",
    stay: "/guides/attractions/sapporo-ski-day-trip",
  },
  {
    name: "Sapporo Teine",
    region: "Sapporo, Hokkaido",
    price: "¥9,800 (¥8,800 online), 19 Dec – 7 Mar",
    season: "Open now; spring rate 8–28 Mar",
    getThere: "Sapporo: about 40 min by car; JR to Teine + 16-min bus",
    forWho: "A ski day from a Sapporo hotel; night skiing",
    ticket: "/guides/attractions/sapporo-teine-lift-ticket",
    stay: "/guides/attractions/sapporo-ski-day-trip",
  },
];

const nisekoHakubaRows = [
  { q: "Verdict", niseko: "Fly to Hokkaido for a ski-only trip", hakuba: "Stay on Honshu to add Tokyo or Kyoto without a flight" },
  { q: "Adult day ticket", niseko: "¥13,500 All Mountain at peak (24 Dec – 28 Feb), ¥12,600 regular; ¥12,800 / ¥11,900 online", hakuba: "Happo-one ¥9,800, Goryu & 47 ¥10,000; Hakuba Valley pass ¥11,100 for all 10 resorts" },
  { q: "Linked terrain", niseko: "4 areas on one pass (Hirafu, Hanazono, Village, Annupuri)", hakuba: "10 separate resorts; the Valley pass and shuttle bus join them" },
  { q: "Getting there", niseko: "New Chitose Airport + Resort Liner about 2 h 30 min, ¥6,000", hakuba: "Tokyo + shinkansen and bus from 2 h 50 min, ¥11,750; direct bus from Shinjuku 5 h 13 min" },
  { q: "Night skiing", niseko: "12 Dec – 22 Mar", hakuba: "Goryu 18:00–21:30, 19 Dec – mid/late Mar (not on the Valley pass)" },
  { q: "Season end", niseko: "Hirafu and Annupuri to 5 May", hakuba: "Happo-one and Tsugaike to 5 May; Iwatake to 28 Mar" },
  { q: "Snow on 21 Dec 2026", niseko: "Open since 28 Nov", hakuba: "Happo-one upper runs only; Hakuba47 reopens 22 Dec; Iwatake sightseeing only" },
];

const dayTripRows = [
  { resort: "GALA Yuzawa — the answer", time: "71 min direct from Tokyo Station", fare: "¥7,130 one way; JR SKISKI day package ¥18,700 (5 Jan 2027 departure)", lift: "¥8,000 (¥7,000 web)", note: "Slope opening postponed on 21 Dec — check gala.co.jp before booking" },
  { resort: "Naeba", time: "About 2 h (shinkansen + about 40 min by road)", fare: "Shinkansen to Echigo-Yuzawa; bus fare not yet announced", lift: "¥9,800", note: "Season from 18 Dec" },
  { resort: "Fujiten (snow near Mt. Fuji)", time: "Bus or tour from Shinjuku", fare: "See Tokyo snow day trip", lift: "¥5,800 weekdays, ¥6,800 weekends", note: "Opens late December; a smaller slope" },
];

const seasonRows = [
  { when: "Late Nov – mid Dec — the answer: too early to count on", what: "Niseko and Furano open 28 Nov, Tomamu 1 Dec, Shiga Kogen 5 Dec; first-ski rates (Niseko early ¥8,800, Furano ¥7,500)", note: "Openings move with the snow: on 21 Dec 2026 Nozawa Onsen and GALA Yuzawa had postponed theirs" },
  { when: "Late Dec – early Jan", what: "Regular and peak prices start: Happo-one peak from 19 Dec, Niseko peak from 24 Dec, Zao peak 26 Dec – 3 Jan", note: "Japanese New Year holidays: the busiest week for buses and beds" },
  { when: "January – February", what: "Every resort in the table is in its regular or peak price period", note: "Niseko peak to 28 Feb; Zao peak again 30 Jan – 28 Feb" },
  { when: "March", what: "Spring rates: Zao 15 Mar, Rusutsu 15 Mar, Happo-one and Niseko 23 Mar, Teine 8 Mar", note: "Cheaper; Iwatake closes 28 Mar, Rusutsu 31 Mar" },
  { when: "April – early May", what: "Open to 4–9 May at Niseko (Hirafu, Annupuri), Furano, Kiroro, Shiga, Nozawa, Happo-one, Tsugaike, GALA, Lotte Arai", note: "Spring skiing; Tomamu to 5 Apr, Naeba to 4 Apr" },
];

const costRows = [
  { trip: "GALA Yuzawa day from Tokyo — the answer", items: "Shinkansen ¥7,130 × 2 + lift ¥8,000 + ski set rental ¥6,500", total: "¥28,760 (¥27,760 with the web lift ticket)", note: "JR SKISKI ¥18,700 bundles the train and lift (rental extra)" },
  { trip: "Hakuba, one ski day from Tokyo", items: "Shinkansen + bus ¥11,750 × 2 + Happo-one ¥9,800", total: "¥33,300 + rental", note: "Each extra day: ¥9,800 (or ¥11,100 Valley pass) + rental" },
  { trip: "Niseko, one ski day from New Chitose", items: "Resort Liner ¥6,000 × 2 + All Mountain ¥13,500 (peak)", total: "¥25,500 + rental", note: "Online pass ¥12,800" },
  { trip: "Rusutsu day from Sapporo", items: "Rusutsu Express ¥3,000 × 2 + lift ¥16,700", total: "¥22,700 (¥19,200 with the online ticket)", note: "Online ticket in the Rusutsu App" },
  { trip: "Kiroro day from Sapporo", items: "Kiroro Sapporo Liner ¥2,800 × 2 + lift ¥9,200", total: "¥14,800 + rental", note: "Shortest ride of the Hokkaido resorts here" },
];

const faqItems = [
  {
    q: "Which is the best ski resort in Japan for a first trip?",
    a: `Hakuba if you are also seeing Tokyo — about 2 h 50 min by shinkansen and bus (¥11,750), with Happo-one at ¥9,800 a day and Tsugaike's wide beginner slope — or Niseko if the trip is skiing only, about 2 h 30 min from New Chitose Airport, ¥13,500 a day at peak on the All Mountain pass. Prices checked ${CHECKED}.`,
  },
  {
    q: "How much is a ski lift ticket in Japan?",
    a: `For 2026-27, an adult main-season day ticket at the 16 resorts compared here runs from ¥7,500 (Hakuba Iwatake at the window, from 26 Dec) to ¥16,700 (Rusutsu at the counter, ¥13,200 online). Most are ¥8,000–¥10,000; Niseko's All Mountain pass is ¥13,500 at peak. Checked ${CHECKED}.`,
  },
  {
    q: "Can you ski in a day trip from Tokyo?",
    a: "Yes. GALA Yuzawa has its own shinkansen station, 71 minutes from Tokyo Station (¥7,130 one way), and a ¥8,000 day ticket (¥7,000 web). On 21 December 2026 its slope opening was postponed for lack of snow, so check gala.co.jp before you book. Naeba is about 2 hours away.",
  },
  {
    q: "When is the best time to ski in Japan?",
    a: "January and February: every resort compared here is in its regular or peak price period then. Most open between late November and mid-December, but openings depend on snow (Nozawa Onsen and GALA Yuzawa postponed theirs in December 2026), and many run to early May at spring rates.",
  },
  {
    q: "Is Niseko or Hakuba cheaper?",
    a: "Hakuba's lift tickets are cheaper: Happo-one ¥9,800 a day or ¥11,100 for the whole Hakuba Valley, against ¥13,500 for Niseko's All Mountain pass at peak. Getting there costs more from Tokyo (¥11,750 one way to Hakuba) than from New Chitose Airport to Niseko (¥6,000).",
  },
];

const related = [
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary: 7 & 10 Days, Hakuba to Niseko" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/niseko-ski-tours", title: "Niseko Ski Tours (2027): Transfers, Lessons & 4 Areas" },
  { href: "/guides/attractions/where-to-stay-in-hakuba", title: "Where to Stay in Hakuba: Hakuba Accommodation 2026-27" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko" },
  { href: "/guides/transport/tokyo-to-hakuba", title: "Tokyo to Hakuba 2026-27: Bus vs Shinkansen vs Airport Bus" },
  { href: "/guides/transport/sapporo-to-niseko-transfer", title: "Sapporo to Niseko Bus vs Train vs Shuttle (2026-27 Fares)" },
  { href: "/guides/attractions/tokyo-snow-day-trip", title: "Tokyo Snow Day Trip: Open Now? Yeti Yes, Fujiten Late Dec" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan" },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function CtaRow({ children }: { children: ReactNode }) {
  return <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>{children}</div>;
}

function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {children}
    </KlookLink>
  );
}

function ResortTable({ rows }: { rows: Resort[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["Resort", "Adult 1 day (main season)", "Season 2026-27", "Getting there", "Best for", "Links"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>
                  {r.name}
                  <br />
                  <span style={{ fontWeight: 400, color: "var(--text-muted)" }}>{r.region}</span>
                </td>
                <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>
                  {r.price}
                  {r.now ? (
                    <>
                      <br />
                      <span style={{ fontWeight: 400 }}>Now: {r.now}</span>
                    </>
                  ) : null}
                </td>
                <td style={{ fontSize: "0.84rem" }}>{r.season}</td>
                <td style={{ fontSize: "0.84rem" }}>{r.getThere}</td>
                <td style={{ fontSize: "0.84rem" }}>{r.forWho}</td>
                <td style={{ fontSize: "0.84rem", whiteSpace: "nowrap" }}>
                  <Link href={r.ticket}>Lift ticket</Link>
                  <br />
                  <Link href={r.stay}>Where to stay</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.84rem" }}>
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

export default function BestSkiResortsJapanPage({ updated }: { updated: PageUpdated }) {
  const sourceNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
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
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 4, name: TITLE, item: URL },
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Sixteen Japan ski resorts in Nagano, Niigata, Yamagata and Hokkaido side by side: the 2026-27 day
            ticket, the season, the time from Tokyo or Sapporo, and who each one suits.
          </p>
          <div className={styles.heroBadges}>
            {["16 resorts, official 2026-27 prices", "Time from Tokyo / Sapporo", "Niseko vs Hakuba", "Last checked 21 Dec 2026"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>First trip</p>
                <p className={styles.verdictStatValue}>Hakuba (with Tokyo) or Niseko (ski only)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day trip from Tokyo</p>
                <p className={styles.verdictStatValue}>GALA Yuzawa, 71 min by shinkansen</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Hokkaido</p>
                <p className={styles.verdictStatValue}>Niseko or Rusutsu</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Adult day ticket</p>
                <p className={styles.verdictStatValue}>¥7,500 – ¥16,700</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The best ski resorts in Japan for a first trip are <strong>Hakuba</strong>, 2 h 50 min from Tokyo
              by shinkansen and bus (¥11,750), if you are also seeing Tokyo or Kyoto, and <strong>Niseko</strong>,
              about 2 h 30 min from New Chitose Airport, if the trip is skiing only; for a day from Tokyo it is{" "}
              <strong>GALA Yuzawa</strong>, 71 minutes by direct shinkansen (¥7,130), and for Hokkaido snow,
              Niseko or <strong>Rusutsu</strong>. An adult main-season day ticket at the 16 Japan ski resorts below
              costs <strong>¥7,500 (Hakuba Iwatake) to ¥16,700 (Rusutsu at the counter, ¥13,200 online)</strong>,
              with most between ¥8,000 and ¥10,000. Prices from each resort&apos;s own site, checked {CHECKED};
              on that day Nozawa Onsen and GALA Yuzawa had postponed their opening for lack of snow.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.6rem", marginTop: "1rem" }}>
              <Stay22Button place="hakuba" />
              <Stay22Button place="niseko" />
            </div>
          </div>
        </div>

        {/* 1. Which resort */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Ski Resort in Japan Should You Choose?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>From Tokyo, choose Hakuba for a first ski week, Tsugaike within it for beginners, Nozawa
            Onsen for a hot-spring village and Shiga Kogen for the most terrain on one ticket; in Hokkaido,
            Niseko for four linked areas and Rusutsu or Kiroro for a resort hotel.</strong> The first row of each
            table is the default pick; prices are adult window prices in the main season, with today&apos;s
            price where it differs.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>Honshu (Nagano, Niigata, Yamagata) — from Tokyo</h3>
          <ResortTable rows={honshu} />
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Hokkaido — from Sapporo or New Chitose</h3>
          <ResortTable rows={hokkaido} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(SRC.happo, "happo-one.jp")}, {ext(SRC.goryu, "hakuba47.co.jp")},{" "}
            {ext(SRC.tsugaike, "tsugaike.gr.jp")}, {ext(SRC.iwatake, "iwatake-mountain-resort.com")},{" "}
            {ext(SRC.nozawa, "nozawaski.com")}, {ext(SRC.gala, "gala.co.jp")}, {ext(SRC.naeba, "princehotels.co.jp (Naeba)")},{" "}
            {ext(SRC.lotte, "lottehotel.com (Arai)")}, {ext(SRC.zao, "zaomountainresort.com")}, {ext(SRC.niseko, "niseko.ne.jp")},{" "}
            {ext(SRC.rusutsu, "rusutsu.com")}, {ext(SRC.furano, "princehotels.co.jp (Furano)")}, {ext(SRC.kiroro, "kiroro.co.jp")}{" "}
            and {ext(SRC.teine, "sapporo-teine.com")}; Shiga Kogen ({ext(SRC.shiga, "shigakogen-ski.or.jp")}) and Tomamu
            ({ext(SRC.tomamu, "snowtomamu.jp")}) on 19 December 2026. Ended early-bird tickets are not shown. Travel
            times and fares are from our route guides (Tokyo to Hakuba, 9 Dec; Sapporo to Niseko, 11 Dec). Child,
            online and multi-day prices are on each resort&apos;s lift-ticket page.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Where to stay at the four main ski areas</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.6rem", marginTop: "0.5rem" }}>
            <Stay22Button place="hakuba" />
            <Stay22Button place="niseko" />
            <Stay22Button place="nozawa" />
            <Stay22Button place="yuzawa" />
          </div>
          <Stay22Map place="hakuba" />
          <p className={styles.bodyText} style={sourceNote}>
            Which village to book: <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>{" "}
            and <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>.
          </p>
        </section>

        {/* 2. Niseko vs Hakuba */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Niseko or Hakuba: Which Is Better?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Niseko for a ski-only trip through New Chitose, Hakuba for a trip that also takes in Tokyo or
            Kyoto.</strong> Hakuba&apos;s day tickets are cheaper (Happo-one ¥9,800; ¥11,100 for all 10 resorts)
            than Niseko&apos;s ¥13,500 All Mountain pass at peak, but Niseko&apos;s four areas are linked on one
            mountain while Hakuba&apos;s resorts are joined by shuttle bus.
          </p>
          <SimpleTable
            head={["", "Niseko", "Hakuba"]}
            rows={nisekoHakubaRows.map((r) => [r.q, r.niseko, r.hakuba])}
          />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(SRC.niseko, "niseko.ne.jp/en/lift/")}, {ext(SRC.valley, "hakubavalley.com/en/ticket_en/")},{" "}
            {ext(SRC.happo, "happo-one.jp")} and {ext(SRC.goryu, "hakuba47.co.jp")}; Goryu night skiing from
            hakubaescal.com (9 Dec). Nightly hotel rates are not published by area, so none are quoted: the buttons
            below show live prices for your dates.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.6rem", marginTop: "1rem" }}>
            <Stay22Button place="niseko" />
            <Stay22Button place="hakuba" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Planning the days: the <Link href="/guides/attractions/niseko-5-day-itinerary">Niseko itinerary</Link>, the{" "}
            <Link href="/guides/attractions/hakuba-5-day-ski-itinerary">Hakuba ski itinerary</Link> and, for both on one
            trip, the <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link>.
          </p>
        </section>

        {/* Getting there — transfers */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Hakuba and Niseko?</h2>
          <p className={styles.bodyText}>
            <strong>Hakuba: Hokuriku Shinkansen from Tokyo to Nagano (about 80 minutes, ¥8,250 reserved), then the
            Alpico bus (70 minutes, ¥3,500). Niseko: the Resort Liner from New Chitose Airport, about 2 h 30 min,
            ¥6,000.</strong> The Alpico bus is reservation-only from 12 December; every option is in{" "}
            <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link> and{" "}
            <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko</Link>.
          </p>
          <CtaRow>
            <a href={jbtUrls.tokyoNagano} target="_blank" rel={INBOUND_REL} className={styles.pickCta} data-partner="japan-bullet-train">
              Tokyo → Nagano shinkansen in English →
            </a>
            <K href={naganoHakubaShuttleBus.url}>Nagano ⇔ Hakuba shuttle →</K>
          </CtaRow>
          <CtaRow>
            <K href={nisekoResortShuttleBus.url}>New Chitose ⇔ Niseko shuttle →</K>
            <K href={rusutsuResortShuttleBus.url}>New Chitose ⇔ Rusutsu shuttle →</K>
          </CtaRow>
          <p className={styles.bodyText} style={sourceNote}>
            Japan Bullet Train sells JR tickets in English for a booking fee; shuttle listings show the price and
            the luggage allowance for your date.
          </p>
        </section>

        {/* 3. Day trips from Tokyo */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>From Tokyo</span>
          <h2 className={styles.sectionTitle}>Which Ski Resorts Can You Reach From Tokyo in a Day?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>GALA Yuzawa: 71 minutes from Tokyo Station on a direct shinkansen to its own station
            (¥7,130 one way), with a ¥8,000 day ticket.</strong> Naeba is about two hours away; for snow play near
            Mt. Fuji rather than skiing, Fujiten is the bus or tour option. On 21 December 2026 GALA&apos;s slope
            opening had been postponed for lack of snow. The direct trains, up to 7 a day on weekdays and 12 on
            weekends and holidays, are timetabled in{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">GALA Yuzawa from Tokyo</Link>.
          </p>
          <SimpleTable
            head={["Resort", "Time from Tokyo", "Train / fare", "Adult day ticket", "Note"]}
            rows={dayTripRows.map((r) => [r.resort, r.time, r.fare, r.lift, r.note])}
          />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(SRC.gala, "gala.co.jp/winter/hours-pricing/")} and{" "}
            {ext(SRC.naeba, "princehotels.co.jp (Naeba)")}; the ¥7,130 fare and JR SKISKI from{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">Tokyo to GALA Yuzawa</Link> (JR SKISKI
            read 3 Dec for a 5 Jan 2027 departure; the price varies by date); Fujiten from{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket">its lift-ticket page</Link> (16 Dec). Snow days
            without skiing: <Link href="/guides/attractions/tokyo-snow-day-trip">Tokyo snow day trip</Link>.
          </p>
          <CtaRow>
            <a href={jbtUrls.home} target="_blank" rel={INBOUND_REL} className={styles.pickCta} data-partner="japan-bullet-train">
              Book the shinkansen in English →
            </a>
            <Stay22Button place="yuzawa" />
          </CtaRow>
        </section>

        {/* 4. When */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Season</span>
          <h2 className={styles.sectionTitle}>When Is the Best Time to Ski in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>January and February: every resort in the table is in its regular or peak price period, and
            December openings depend on the snow.</strong> Most resorts open between 28 November and mid-December
            and many run to early May at spring prices; the Japanese New Year week is the busiest.
          </p>
          <SimpleTable head={["When", "What the resorts publish", "Note"]} rows={seasonRows.map((r) => [r.when, r.what, r.note])} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — season and price periods from the official pages listed under the main table;
            the postponed openings from the Nozawa Onsen (21 Dec) and GALA Yuzawa (17 Dec) notices. Snowfall totals
            are not compared here: the resorts publish them in different ways.
          </p>
        </section>

        {/* 5. Cost */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Budget</span>
          <h2 className={styles.sectionTitle}>How Much Does a Ski Day in Japan Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>A GALA Yuzawa day from Tokyo comes to ¥28,760 for an adult with return shinkansen, a day
            ticket and a ski set; a Kiroro day from Sapporo is ¥14,800 for the bus and lift.</strong> Rental is
            extra where the resort does not publish a set price.
          </p>
          <SimpleTable head={["Trip", "What is in it", "Adult total", "Note"]} rows={costRows.map((r) => [r.trip, r.items, r.total, r.note])} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — lift prices as in the main table; GALA rental from{" "}
            {ext(SRC.galaRental, "gala.co.jp/winter/rental/")} (standard ski 3-piece set, junior high and over,
            ¥6,500 a day); transport from our route guides. Totals are our sums of those official prices.
          </p>
        </section>

        {/* 6. Insurance */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Insurance</span>
          <h2 className={styles.sectionTitle}>Do You Need Travel Insurance to Ski in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — check that your policy covers skiing: many standard travel policies exclude it or
            off-piste terrain unless winter-sports cover is added.</strong> SafetyWing sells an adventure add-on;
            what each insurer covers on and off the piste is compared in{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">travel insurance for skiing in Japan</Link>.
          </p>
          <CtaRow>
            <a href={SAFETYWING_URL} target="_blank" rel="sponsored nofollow noopener noreferrer" className={styles.pickCta}>
              Check SafetyWing cover →
            </a>
          </CtaRow>
        </section>

        <EsimPriceCtas placement="best-ski-resorts-esim" lead="Lift holds for wind, bus seats and the shuttle times all arrive on your phone — mobile data for the trip:" />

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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18l6-13 5 8 3-4 4 9z" />
                    <line x1="2" y1="21" x2="22" y2="21" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book the bed first</h2>
            <p className={styles.ctaBannerDesc}>
              Ski villages fill over New Year and the February holidays; the lift ticket can wait until you know the resort.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.6rem" }}>
              <Stay22Button place="hakuba" />
              <Stay22Button place="niseko" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
