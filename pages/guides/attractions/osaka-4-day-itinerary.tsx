import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel, priceById } from "../../../lib/attraction-prices";
import {
  arashiyamaNaraTodaijiTour,
  arimaHimejiRokkoDayTour,
  jrHarukaUrl,
  jrKansaiAreaPass3276,
  klookEsim,
  kobeFerrisKitanoArimaRokkoDayTour,
  kuromonMarketFoodTour,
  kyotoCityFushimiArashiyamaTour,
  kyotoNaraKiyomizuTour,
  nankaiRapitUrl,
  osakaAmazingPass,
  osakaStayAreas,
  usjExpressPassUrl,
  usjStudioPassUrl,
  whereToStayOsakaAreas,
  type KlookSameDayCard,
  type KlookStayArea,
  type KlookTripPrepItem,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Four days based in Osaka, added 7 Dec 2026 (task-jtk-20261207-01).
 *
 * How it differs from its neighbours (same split as tokyo-4-day-itinerary):
 *  - osaka-1/2/3-day-itinerary stay in Osaka (the 3-day has USJ and one optional day out);
 *  - osaka-kyoto-3-day-itinerary splits three days across two cities;
 *  - kansai-5-day-itinerary runs airport to airport with a Kyoto night option;
 *  - this page is one Osaka hotel for four nights: Minami on the Amazing Pass, a USJ day,
 *    then two day trips — Kyoto or Nara, then Kobe or Himeji — and which pass pays.
 *
 * Sources and dates (all adult):
 *  - WEST QR Kansai Area Pass ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 for 1–4 days and the HARUKA
 *    One-way Ticket ¥1,600 (Tennoji) / ¥1,900 (Osaka, Shin-Osaka) / ¥2,300 (Kobe) / ¥2,700
 *    (Kyoto): westjr.co.jp, read by node fetch on 7 Dec 2026.
 *  - Osaka Amazing Pass ¥3,500 / ¥5,000, sale to 31 Mar 2027, and the Tombori (¥2,000,
 *    11:00–21:00) and Gozabune (¥1,800) fees: osaka-amazing-pass.com, read 6 Dec 2026 for
 *    osaka-attractions-pass (the site refused the fetch on 7 Dec).
 *  - Osaka Castle ¥1,200, 9:00–18:00, last entry 17:30, closed 28 Dec – 1 Jan; garden
 *    9:00–16:30 Nov–Feb, closed Mondays; Gozabune closed 28 Dec – 3 Jan: osakacastle.net and
 *    the pass site, 3 Dec 2026 (osaka-castle-tickets).
 *  - USJ 1-Day Studio Pass ¥8,400–¥11,900 by date: the official store's calendar, 2 Dec 2026
 *    (usj-tickets-express-pass).
 *  - Todai-ji Daibutsuden 8:00–17:00 (Nov–Mar), re-read on todaiji.or.jp 7 Dec 2026; ¥800.
 *    Kintetsu Osaka-Namba–Kintetsu-Nara ¥680 and JR Namba–Nara ¥580: 3 Dec 2026 (nara-day-trip).
 *  - JR Osaka–Kyoto ¥580, Osaka–Sannomiya ¥420, Osaka–Himeji ¥1,460: JR West's Keihanshin fare
 *    table (2024-05-15 press PDF), read 23 Nov 2026 (kansai-5-day-itinerary).
 *  - Himeji Castle ¥2,500, 9:00–17:00, last entry 16:00, closed 29–30 Dec; 1 h 1 min by
 *    Special Rapid: himejicastle.jp and Himeji City (himeji-castle-day-trip).
 * The short JR ride to Universal City is left out of the pass sums on purpose: it only adds to
 * the pass side. No Klook price appears.
 */

const TODAY = checkedLabel("2026-12-07");
const PASS_SITE_CHECKED = checkedLabel("2026-12-06");
const CASTLE_CHECKED = checkedLabel("2026-12-03");
const NARA_CHECKED = checkedLabel("2026-12-03");
const USJ_CHECKED = checkedLabel("2026-12-02");
const JR_FARES_CHECKED = checkedLabel("2026-11-23");

const CASTLE = priceById("osakaCastle");
const HIMEJI = priceById("himejiCastle");
const TODAIJI = priceById("todaiji");
const AMAZING = priceById("osakaAmazingPass");

const AMAZING_2_DAY = "¥5,000";
const GOZABUNE = "¥1,800";
const TOMBORI = "¥2,000";
const DAY1_ADMISSIONS = "¥5,000";
const USJ_RANGE = "¥8,400–¥11,900";

const KAP_1 = "¥2,700";
const KAP_2 = "¥4,700";
const KAP_4 = "¥6,700";
const HARUKA_OSAKA = "¥1,900";
const HARUKA_TENNOJI = "¥1,600";

const JR_KYOTO_RETURN = "¥1,160";
const JR_KOBE_RETURN = "¥840";
const JR_HIMEJI_RETURN = "¥2,920";
const KINTETSU_NARA = "¥680";
const KINTETSU_NARA_RETURN = "¥1,360";

const KAP_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const AMAZING_URL = "https://www.osaka-amazing-pass.com/en/info.html";
const CASTLE_URL = "https://www.osakacastle.net/";
const TODAIJI_URL = "https://www.todaiji.or.jp/en/information/";
const HIMEJI_URL = "https://www.himejicastle.jp/en/";
const USJ_URL = "https://www.usj.co.jp/web/en/us/tickets";
const JR_FARE_PDF = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";

const ROUTE = "/guides/attractions/osaka-4-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { time: string; place: string; move: string; book: string };

const day1: Stop[] = [
  {
    time: "9:00 (opening)",
    place: `Osaka Castle main tower (${CASTLE.adult}), then the Nishinomaru Garden`,
    move: "Osaka Metro to Tanimachi 4-chome — on the Amazing Pass",
    book: "No slot. Free on the Amazing Pass; activate the pass on this first ride",
  },
  {
    time: "11:00",
    place: `Gozabune boat round the castle moat (${GOZABUNE})`,
    move: "On foot inside the castle park",
    book: "Exchange the pass at the kiosk for a boarding time; it cannot be booked ahead",
  },
  {
    time: "12:30",
    place: "Lunch at Kuromon Ichiba Market",
    move: "Sakaisuji Line to Nippombashi — on the pass",
    book: "Only for a guided food walk",
  },
  {
    time: "14:30",
    place: "Shinsaibashi-suji arcade; exchange the pass for an evening Tombori cruise slot",
    move: "On foot, under cover",
    book: `Tombori River Cruise (${TOMBORI}, free on the pass) — exchange early, evening slots go first`,
  },
  {
    time: "17:00–21:00",
    place: "Tombori cruise, Dotonbori and Hozenji Yokocho; Shinsekai for kushikatsu if you have energy",
    move: "On foot; Midosuji Line to Dobutsuen-mae for Shinsekai — on the pass",
    book: "No",
  },
];

const day2: Stop[] = [
  {
    time: "Before opening",
    place: "Universal Studios Japan — opening and closing times change by date",
    move: "JR from Osaka Station on the Yumesaki Line, usually changing at Nishikujo — not on the Amazing Pass",
    book: `Yes — a dated 1-Day Studio Pass (${USJ_RANGE} adult by date, official store, ${USJ_CHECKED})`,
  },
  {
    time: "On arrival",
    place: "Super Nintendo World area timed entry",
    move: "In the official USJ app, inside the park",
    book: "Free in the park's app on the day",
  },
  {
    time: "Evening",
    place: "Back to Namba or Umeda for dinner",
    move: "JR to Osaka Station; Midosuji Line on to Namba",
    book: "No",
  },
];

const day3: Stop[] = [
  {
    time: "Kyoto: 7:30–8:30",
    place: "Fushimi Inari Taisha — free and open all day, so go before the crowds",
    move: "JR Special Rapid Osaka → Kyoto, about 30 min (¥580), then the JR Nara Line to Inari",
    book: "No",
  },
  {
    time: "Kyoto: late morning to dusk",
    place: "Kiyomizu-dera, Sannenzaka and Ninenzaka, then Gion and Yasaka Shrine",
    move: "Keihan or bus from Inari; JR back from Kyoto Station",
    book: "No",
  },
  {
    time: "Nara instead: 9:00",
    place: `Nara Park and the deer, Todai-ji's Great Buddha Hall (${TODAIJI.adult}; 8:00–17:00 Nov–Mar)`,
    move: `Kintetsu Osaka-Namba → Kintetsu-Nara, about 34 min (${KINTETSU_NARA}); 20 min on foot to Todai-ji`,
    book: "No",
  },
  {
    time: "Nara instead: afternoon",
    place: "Kasuga Taisha (outer grounds 7:00–17:00 Nov–Feb) and Naramachi, then Kintetsu back",
    move: "On foot",
    book: "No",
  },
];

const day4: Stop[] = [
  {
    time: "Kobe: 10:00",
    place: "Kitano Ijinkan (the old foreign residences), then down to Sannomiya",
    move: "JR Osaka → Sannomiya, about 30 min (¥420); Hanshin direct from Osaka-Namba",
    book: "No",
  },
  {
    time: "Kobe: lunch and afternoon",
    place: "Kobe beef lunch, Meriken Park and Harborland; the Nunobiki ropeway's last ride up is 16:45 in winter",
    move: "On foot or subway",
    book: "Yes — reserve the Kobe beef table",
  },
  {
    time: "Himeji instead: 9:00",
    place: `Himeji Castle (${HIMEJI.adult} adult, free under 18; 9:00–17:00, last entry 16:00; closed 29–30 Dec), then Koko-en garden`,
    move: "JR Special Rapid Osaka → Himeji, 1 h 1 min (¥1,460); 15 min on foot to the castle",
    book: "No — pay at the gate; arrive by morning, the gate shuts at 16:00",
  },
];

type PassRow = { option: string; cost: string; vs: string; verdict: string };

const passRows: PassRow[] = [
  {
    option: "Answer: Amazing Pass on Day 1, single tickets on Days 3 and 4",
    cost: `${AMAZING.adult} + ${JR_KYOTO_RETURN} + ${JR_KOBE_RETURN} = ¥5,500`,
    vs: "Plus the short JR ride to USJ on Day 2",
    verdict: "Cheapest for Kyoto + Kobe. Swap in a 1-day Kansai Area Pass only if Day 4 is Himeji",
  },
  {
    option: `Osaka Amazing Pass, 1 day (Day 1)`,
    cost: AMAZING.adult,
    vs: `Castle ${CASTLE.adult} + Gozabune ${GOZABUNE} + Tombori ${TOMBORI} = ${DAY1_ADMISSIONS}, plus 3–4 subway rides`,
    verdict: "Buy it — ahead by ¥1,500 before the subway",
  },
  {
    option: `Osaka Amazing Pass, 2 days (Days 1–2)`,
    cost: AMAZING_2_DAY,
    vs: "USJ is not on the pass and JR is not covered",
    verdict: "No — the second day is wasted on the park",
  },
  {
    option: "Day 3 — Kyoto",
    cost: `${JR_KYOTO_RETURN} JR return`,
    vs: `Kansai Area Pass 1 day ${KAP_1}`,
    verdict: "Singles",
  },
  {
    option: "Day 3 — Nara",
    cost: `${KINTETSU_NARA_RETURN} Kintetsu return (JR Namba ⇄ Nara ¥1,160)`,
    vs: `Kansai Area Pass 1 day ${KAP_1} (JR only)`,
    verdict: "Singles",
  },
  {
    option: "Day 4 — Kobe",
    cost: `${JR_KOBE_RETURN} JR return`,
    vs: `Kansai Area Pass 1 day ${KAP_1}`,
    verdict: "Singles",
  },
  {
    option: "Day 4 — Himeji",
    cost: `${JR_HIMEJI_RETURN} JR return`,
    vs: `Kansai Area Pass 1 day ${KAP_1}`,
    verdict: "Pass — ¥220 less",
  },
  {
    option: "Days 3–4 on one 2-day Kansai Area Pass",
    cost: KAP_2,
    vs: `Kyoto + Himeji singles ${JR_KYOTO_RETURN} + ${JR_HIMEJI_RETURN} = ¥4,080`,
    verdict: "No — singles are ¥620 less even with Himeji",
  },
  {
    option: "4-day Kansai Area Pass, airport to airport (land Day 1, fly out Day 4 night)",
    cost: KAP_4,
    vs: `HARUKA ${HARUKA_OSAKA} × 2 + Kyoto ${JR_KYOTO_RETURN} + Kobe ${JR_KOBE_RETURN} = ¥5,800; with Himeji ¥7,880`,
    verdict: "Only with Himeji on Day 4 and the HARUKA both ways",
  },
];

type WinterRow = { place: string; hours: string; closed: string };

const winterRows: WinterRow[] = [
  {
    place: "Answer: the year-end week",
    hours: "Most of the plan runs normal winter hours",
    closed: "28 Dec – 3 Jan: Osaka Castle (28 Dec – 1 Jan) and the Gozabune (28 Dec – 3 Jan) shut; Himeji Castle 29–30 Dec",
  },
  {
    place: "Osaka Castle main tower (Day 1)",
    hours: "9:00–18:00, last entry 17:30",
    closed: "28 Dec – 1 Jan",
  },
  {
    place: "Nishinomaru Garden (Day 1)",
    hours: "9:00–16:30 Nov–Feb, last entry 16:00",
    closed: "Mondays and New Year",
  },
  {
    place: "Gozabune castle boat (Day 1)",
    hours: "10:00–16:30, last departure",
    closed: "28 Dec – 3 Jan",
  },
  {
    place: "Tombori River Cruise (Day 1)",
    hours: "Every 30 min, 11:00–21:00",
    closed: "Exchange for an evening slot during the day",
  },
  {
    place: "Universal Studios Japan (Day 2)",
    hours: "Changes by date — check the park calendar",
    closed: "Open daily; prices also change by date",
  },
  {
    place: "Todai-ji Great Buddha Hall (Day 3, Nara)",
    hours: "8:00–17:00 Nov–Mar (7:30–17:30 Apr–Oct)",
    closed: "—",
  },
  {
    place: "Himeji Castle (Day 4)",
    hours: "9:00–17:00, last entry 16:00",
    closed: "29–30 Dec",
  },
];

const stayAreas: KlookStayArea[] = [
  {
    area: "Namba",
    why: "The default for four nights: Day 1 ends in Dotonbori on foot, Kintetsu to Nara and Hanshin to Kobe leave from Osaka-Namba, and the Nankai Rapi:t runs to Kansai Airport.",
    url: osakaStayAreas[1].url,
  },
  {
    area: "Umeda / Osaka Station",
    why: "The pick if Days 3 and 4 are by JR — Kyoto, Sannomiya and Himeji all leave Osaka Station — and the JR ride to Universal City on Day 2 starts here too.",
    url: osakaStayAreas[0].url,
  },
  {
    area: "Universal City",
    why: "Only if USJ is the reason for the trip: the gates are a walk away, but Days 1, 3 and 4 each start with a JR ride and a change.",
    url: whereToStayOsakaAreas[3].url,
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "Hotels in Namba, Osaka",
    ctaLabel: "Check Namba hotels on Klook →",
    url: osakaStayAreas[1].url,
    why: "One hotel for all four nights: Dotonbori on foot, and the Kintetsu and Hanshin lines to Nara and Kobe leave from the same station.",
  },
  {
    label: kyotoNaraKiyomizuTour.title,
    ctaLabel: "Check the Kyoto–Nara day →",
    url: kyotoNaraKiyomizuTour.url,
    why: "Day 3 as one booking from Osaka: Fushimi Inari, Kiyomizu-dera and Nara Park in a single day instead of choosing between them.",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "The USJ app's timed entry, QR passes and four days of train changes all run on your phone.",
  },
  {
    label: osakaAmazingPass.title,
    ctaLabel: "Check the Osaka pass →",
    url: osakaAmazingPass.url,
    why: "For Day 1 only: the castle, the Gozabune and the Tombori cruise are free on it, with the subway between them.",
  },
  {
    label: "JR Haruka airport express ticket",
    ctaLabel: "Check the Haruka ticket →",
    url: jrHarukaUrl,
    why: "Kansai Airport to Tennoji, Osaka or Shin-Osaka with no change, if your hotel is at the Umeda end.",
  },
];

const usjSameDay: KlookSameDayCard[] = [
  {
    label: "Hotels around Umeda / Osaka Station",
    kind: "Hotel",
    ctaLabel: "Check Umeda hotels on Klook →",
    url: osakaStayAreas[0].url,
    why: "The JR ride to Universal City starts at Osaka Station, and so do Days 3 and 4 by JR.",
  },
  {
    label: kyotoNaraKiyomizuTour.title,
    kind: "Tour",
    ctaLabel: "Check the Kyoto–Nara day →",
    url: kyotoNaraKiyomizuTour.url,
    why: "The day after the park, sold by date like the USJ ticket — book both in one sitting.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "Super Nintendo World's area timed entry is issued in the official app inside the park, which needs data.",
  },
];

const faqItems = [
  {
    q: "Is 4 days enough for Osaka?",
    a: "Yes — four days fit Osaka itself, Universal Studios Japan and two day trips from one hotel: Day 1 Osaka Castle and Minami, Day 2 USJ, Day 3 Kyoto or Nara, Day 4 Kobe or Himeji. What four days do not fit is both Kyoto and Nara in full, or the Kaiyukan aquarium as well as USJ; add a fifth day for either.",
  },
  {
    q: "Should you buy the Osaka Amazing Pass for 4 days?",
    a: `Buy the 1-day pass (${AMAZING.adult}) for Day 1 only. The castle tower (${CASTLE.adult}), the Gozabune boat (${GOZABUNE}) and the Tombori cruise (${TOMBORI}) come to ${DAY1_ADMISSIONS} before the subway. The 2-day pass (${AMAZING_2_DAY}) has to run on consecutive days, and Day 2 is USJ, which the pass does not cover; Kyoto, Nara, Kobe and Himeji are outside its area. Prices from osaka-amazing-pass.com, ${PASS_SITE_CHECKED}.`,
  },
  {
    q: "Is the Kansai Area Pass worth it for 4 days in Osaka?",
    a: `Usually not. JR singles for Kyoto (${JR_KYOTO_RETURN} return) and Kobe (${JR_KOBE_RETURN}) cost less than one 1-day pass (${KAP_1}). It pays as a 1-day pass on a Himeji day (${JR_HIMEJI_RETURN} return), or as the 4-day pass (${KAP_4}) only if you also ride the HARUKA both ways within the four days with Himeji on Day 4. Pass prices from westjr.co.jp, ${TODAY}.`,
  },
  {
    q: "Which day trip from Osaka: Kyoto, Nara or Kobe?",
    a: `Kyoto for a first trip: Fushimi Inari and Kiyomizu-dera, about 30 minutes by JR Special Rapid (¥580). Nara if you want the deer and Todai-ji (${TODAIJI.adult}), 34 minutes by Kintetsu from Namba (${KINTETSU_NARA}). Kobe for the harbour and a Kobe beef lunch, about 30 minutes by JR (¥420). On this plan, Day 3 is Kyoto or Nara and Day 4 is Kobe or Himeji.`,
  },
  {
    q: "Where to stay in Osaka for 4 days?",
    a: "Namba, in one hotel for all four nights: Dotonbori is on foot after Day 1, and Kintetsu to Nara, Hanshin to Kobe and the Nankai train to Kansai Airport leave from Osaka-Namba. Choose Umeda if Days 3 and 4 are by JR (Kyoto, Kobe, Himeji) — the JR ride to USJ also starts there.",
  },
];

const TITLE = "Osaka 4-Day Itinerary 2026: USJ, Kyoto, Nara & Kobe";
const DESCRIPTION =
  "Osaka 4-day itinerary: Osaka Castle and Dotonbori on the ¥3,500 Amazing Pass, a USJ day, then Kyoto or Nara and Kobe or Himeji, with pass costs and hotels.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/osaka-2-day-itinerary", title: "Osaka 2 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/kansai-5-day-itinerary", title: "Kansai 5 Day Itinerary (2026): Osaka, Kyoto, Nara & Kobe" },
  { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "Osaka Kyoto 3 Day Itinerary (2026): Day by Day & Bookings" },
  { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: Price, Free Attractions & Is It Worth It?" },
  { href: "/guides/attractions/usj-tickets-express-pass", title: "USJ Express Pass 2026: Types, Prices & Which to Buy" },
  { href: "/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: Price (1-4 Days), Map & Worth It" },
  { href: "/guides/attractions/nara-day-trip", title: "Nara Day Trip from Kyoto or Osaka" },
  { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "Kobe Day Trip from Osaka" },
  { href: "/guides/attractions/himeji-castle-day-trip", title: "Himeji Castle Day Trip from Osaka" },
  { href: "/guides/attractions/where-to-stay-in-osaka", title: "Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka" },
  { href: "/guides/attractions/tokyo-4-day-itinerary", title: "Tokyo 4 Day Itinerary (2026): Day by Day, Day Trip & Costs" },
  { href: "/guides/attractions", title: "More Things to Do in Japan →" },
];

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {i === 0 && j === 0 ? <strong>{c}</strong> : c}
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

const STOP_HEAD = ["Time", "Where", "Getting there", "Book ahead?"];
const stopRows = (rows: Stop[]) => rows.map((r) => [r.time, r.place, r.move, r.book]);

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function Osaka4DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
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
                { "@type": "ListItem", position: 4, name: "Osaka 4-Day Itinerary", item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Osaka 4-Day Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            One Osaka hotel for four nights: a pass day in Minami, a park day, and two day trips — with a table
            for each day and the pass sums on official fares.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares, dated", "A table for each day"].map((t) => (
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 1</p>
                <p className={styles.verdictStatValue}>Osaka Castle & Minami, Amazing Pass</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 2</p>
                <p className={styles.verdictStatValue}>Universal Studios Japan</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 3</p>
                <p className={styles.verdictStatValue}>Kyoto or Nara</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 4</p>
                <p className={styles.verdictStatValue}>Kobe or Himeji</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The best <strong>Osaka 4-day itinerary</strong> is Day 1 Osaka Castle, Kuromon Market and Dotonbori
              on the {AMAZING.adult} <strong>Osaka Amazing Pass</strong>, Day 2 <strong>Universal Studios
              Japan</strong>, Day 3 a day trip to <strong>Kyoto</strong> or <strong>Nara</strong>, and Day 4{" "}
              <strong>Kobe</strong> or <strong>Himeji</strong>, all from one hotel in Namba. Transport comes to
              about ¥5,500 per adult — the {AMAZING.adult} pass plus JR singles of {JR_KYOTO_RETURN} to Kyoto and{" "}
              {JR_KOBE_RETURN} to Kobe, before the short JR ride to USJ — while the JR{" "}
              <strong>Kansai Area Pass</strong> is {KAP_1} for 1 day and {KAP_4} for 4 days (westjr.co.jp,{" "}
              {TODAY}), so it pays only on a Himeji day. Book the dated USJ ticket first ({USJ_RANGE} adult by
              date); nothing else on the plan needs a slot.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Only three days? See the{" "}
              <Link href="/guides/attractions/osaka-3-day-itinerary">Osaka 3 day itinerary</Link>. Five days,
              in and out of Kansai Airport? The{" "}
              <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>. Want Kyoto
              nights instead? The <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">Osaka Kyoto 3 day itinerary</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={osakaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Hotels in Namba →
              </KlookLink>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Osaka Amazing Pass for Day 1 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Is the Best 4-Day Osaka Itinerary?</h2>
          <p className={styles.bodyText}>
            One area per day, one hotel for the whole stay. Minami and the castle sit together on the subway, USJ
            is a separate JR ride and a whole day, and Kyoto, Nara, Kobe and Himeji are each 30 to 61 minutes
            from central Osaka by train. Putting USJ on Day 2 leaves Days 3 and 4 free to swap with the weather:
            Kyoto and Himeji are mostly outdoors, Kobe&apos;s harbour less so.
          </p>
          <p className={styles.bodyText}>
            Coming from Tokyo overnight? The{" "}
            <Link href="/guides/transport/tokyo-to-osaka-night-bus">Tokyo to Osaka night bus</Link> reaches Osaka
            Station from 5:59 and Namba around 7:30, which turns Day 1 into a full day: bag at the hotel, breakfast at
            Kuromon, the castle at its 9:00 opening.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>Day 1 — Osaka Castle, Kuromon and Dotonbori on the Amazing Pass</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The pass day: three paid stops worth {DAY1_ADMISSIONS} on a {AMAZING.adult} pass, with the subway
            between them included. Which of the 41{" "}
            <Link href="/guides/attractions/osaka-attractions-pass">Osaka Amazing Pass attractions</Link> could
            replace a stop, with their regular fees, is in the pass guide.
          </p>
          <SimpleTable head={STOP_HEAD} rows={stopRows(day1)} />
          <p className={styles.bodyText} style={note}>
            Last checked: {CASTLE_CHECKED} ({ext(CASTLE_URL, "osakacastle.net")}); pass fees {PASS_SITE_CHECKED} (
            {ext(AMAZING_URL, "osaka-amazing-pass.com")}). Times are a planning guide. The keep&apos;s hours and
            year-end closure are in <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets</Link>,
            and the boat in the <Link href="/guides/attractions/dotonbori-river-cruise">Dotonbori river cruise</Link> guide.
            For the lunch stop, Kuromon&apos;s shop hours and guided walks are in our{" "}
            <Link href="/guides/attractions/osaka-kuromon-market-tour">Kuromon Market food tour</Link> guide.
            Drivers with a 1949 Geneva International Driving Permit can end Day 1 on an{" "}
            <Link href="/guides/attractions/osaka-go-kart">Osaka go kart</Link> tour: about an hour past the
            Dotonbori signs and through Namba, from ¥7,000 per person.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Amazing Pass →
            </KlookLink>
            <KlookLink href={kuromonMarketFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kuromon Market food walk →
            </KlookLink>
            <KlookLink href={osakaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Namba hotels →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>Day 2 — Universal Studios Japan</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A whole day in the park. The 1-Day Studio Pass is dated and its price changes by date ({USJ_RANGE}{" "}
            adult on the official store, {USJ_CHECKED}); Express Passes are optional and sold separately.
          </p>
          <SimpleTable head={STOP_HEAD} rows={stopRows(day2)} />
          <p className={styles.bodyText} style={note}>
            Last checked: {USJ_CHECKED} ({ext(USJ_URL, "usj.co.jp")}). Which Express Pass to buy, and when the
            dates sell out, is in the{" "}
            <Link href="/guides/attractions/usj-tickets-express-pass">USJ tickets and Express Pass</Link> guide;
            official hotels by the gates are in the <Link href="/guides/attractions/usj-hotels">USJ hotels</Link> guide.
          </p>
        </section>

        <KlookSameDayCards
          heading="Book these with your USJ date"
          cards={usjSameDay}
          footnote={
            <>
              Then the park itself: the{" "}
              <KlookLink href={usjStudioPassUrl} adPlacement="same-day-cards" target="_blank" rel="sponsored nofollow noopener">
                USJ Studio Pass on Klook →
              </KlookLink>{" "}
              and, if you want shorter queues, the{" "}
              <KlookLink href={usjExpressPassUrl} adPlacement="same-day-cards" target="_blank" rel="sponsored nofollow noopener">
                USJ Express Pass on Klook →
              </KlookLink>
              . Both are for a fixed date; check the cancellation terms first.
            </>
          }
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 3</span>
          <h2 className={styles.sectionTitle}>Day 3 — Kyoto or Nara</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Kyoto for Fushimi Inari and Kiyomizu-dera, about 30 minutes away by JR; Nara for the deer park and
            Todai-ji, 34 minutes by Kintetsu from Namba. Neither needs a booking.
          </p>
          <SimpleTable head={STOP_HEAD} rows={stopRows(day3)} />
          <p className={styles.bodyText} style={note}>
            Last checked: Todai-ji hours {TODAY} ({ext(TODAIJI_URL, "todaiji.or.jp")}); Kintetsu fare{" "}
            {NARA_CHECKED}; JR Osaka–Kyoto fare {JR_FARES_CHECKED} ({ext(JR_FARE_PDF, "JR West fare table")}).
            More in the <Link href="/guides/attractions/nara-day-trip">Nara day trip</Link> and{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara day tour from Osaka</Link> guides.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto &amp; Nara day trip from Osaka →
            </KlookLink>
            <KlookLink href={arashiyamaNaraTodaijiTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama &amp; Nara Todai-ji tour →
            </KlookLink>
            <KlookLink href={kyotoCityFushimiArashiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto city day tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 4</span>
          <h2 className={styles.sectionTitle}>Day 4 — Kobe or Himeji</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Kobe for Kitano, the harbour and a Kobe beef lunch, about 30 minutes by JR; Himeji for the castle,
            1 hour 1 minute by JR Special Rapid. Himeji is the one day on this plan where a 1-day Kansai Area Pass
            ({KAP_1}) beats the {JR_HIMEJI_RETURN} return fare.
          </p>
          <SimpleTable head={STOP_HEAD} rows={stopRows(day4)} />
          <p className={styles.bodyText} style={note}>
            Last checked: JR fares {JR_FARES_CHECKED} ({ext(JR_FARE_PDF, "JR West fare table")}); Himeji Castle (
            {ext(HIMEJI_URL, "himejicastle.jp")}) as in our{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip">Himeji Castle day trip</Link> guide; Kobe
            stops in the <Link href="/guides/attractions/kobe-day-trip-from-osaka">Kobe day trip from Osaka</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kobeFerrisKitanoArimaRokkoDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kobe day tour from Osaka →
            </KlookLink>
            <KlookLink href={arimaHimejiRokkoDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Himeji, Arima &amp; Rokko day tour →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Kansai Area Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>What Closes or Runs Shorter Hours From December to February?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only the year-end week changes the plan: Osaka Castle shuts 28 December – 1 January, the Gozabune
            28 December – 3 January and Himeji Castle 29–30 December. Otherwise expect earlier closing times.
          </p>
          <SimpleTable head={["Place", "Winter hours", "Closed"]} rows={winterRows.map((r) => [r.place, r.hours, r.closed])} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-07 for Todai-ji ({ext(TODAIJI_URL, "todaiji.or.jp")}); Osaka Castle, garden
            and Gozabune {CASTLE_CHECKED} ({ext(CASTLE_URL, "osakacastle.net")}); Tombori {PASS_SITE_CHECKED} (
            {ext(AMAZING_URL, "osaka-amazing-pass.com")}); Himeji ({ext(HIMEJI_URL, "himejicastle.jp")}); USJ (
            {ext(USJ_URL, "usj.co.jp")}).
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Should You Buy the Osaka Amazing Pass for 4 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, the 1-day pass ({AMAZING.adult}) for Day 1 only; not the 2-day ({AMAZING_2_DAY}), because Day 2
            is USJ and the pass covers neither the park nor JR. For Days 3 and 4, JR single tickets beat the
            Kansai Area Pass unless Day 4 is Himeji.
          </p>
          <SimpleTable
            head={["Option", "Cost (adult)", "Compared with", "Verdict"]}
            rows={passRows.map((r) => [r.option, r.cost, r.vs, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-07 for the Kansai Area Pass ({ext(KAP_URL, "westjr.co.jp")}) and the HARUKA
            One-way Ticket ({HARUKA_OSAKA} to Osaka or Shin-Osaka, {HARUKA_TENNOJI} to Tennoji;{" "}
            {ext(HARUKA_URL, "westjr.co.jp")}); Amazing Pass {PASS_SITE_CHECKED} ({ext(AMAZING_URL, "osaka-amazing-pass.com")});
            JR fares {JR_FARES_CHECKED}. The Amazing Pass is on sale to 31 March 2027. The full break-even is in{" "}
            <Link href="/guides/attractions/osaka-attractions-pass">is the Osaka Amazing Pass worth it</Link>, and
            the JR pass in the <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> guide.
            On a day without paid sights, the{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro pass</Link> (the ¥820 weekday / ¥620 weekend
            Enjoy Eco Card) is the cheaper ride-only ticket and pays off from the fourth ¥240 ride.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Amazing Pass →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai Area Pass (Himeji day) →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              HARUKA ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Day trips</span>
          <h2 className={styles.sectionTitle}>Which Day Trip From Osaka: Kyoto, Nara or Kobe?</h2>
          <p className={styles.bodyText}>
            Kyoto, if you only take one: Fushimi Inari and Kiyomizu-dera are 30 minutes away by JR for ¥580 each
            way. Nara is the easier day — the deer park is free and Todai-ji is {TODAIJI.adult} — and 34 minutes by
            Kintetsu from Namba. Kobe is the food-and-harbour day, about 30 minutes by JR for ¥420. With four days
            you take two: Kyoto or Nara on Day 3, Kobe or Himeji on Day 4. A guided Kyoto and Nara day from Osaka
            fits both of the first two into Day 3, which frees Day 4 for Kobe.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>Is 4 Days Enough for Osaka?</h2>
          <p className={styles.bodyText}>
            Yes: four days hold Osaka itself, a full USJ day and two day trips. What they leave out is the
            Kaiyukan aquarium and the bay (swap one day trip for them — see the{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary">3-day plan</Link>), or a second Kyoto day. With
            only two days, the <Link href="/guides/attractions/osaka-2-day-itinerary">Osaka 2 day itinerary</Link>{" "}
            keeps to the city.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where to Stay in Osaka for 4 Days?</h2>
          <p className={styles.bodyText}>
            Namba, one hotel for all four nights: Dotonbori is on foot after Day 1, and Kintetsu to Nara, Hanshin
            to Kobe and the Nankai Rapi:t to Kansai Airport leave from Osaka-Namba. Umeda suits a JR-heavy trip —
            USJ, Kyoto, Kobe and Himeji all start at Osaka Station. More areas are compared in{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>; for the airport,
            see <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Nankai Rapi:t</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nankaiRapitUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nankai Rapi:t ticket →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR HARUKA ticket →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="Hotel Searches for 4 Days in Osaka"
          intro="Availability and price are per date, so each area links to Klook's hotel search for it. Read the cancellation terms before paying."
          areas={stayAreas}
          mapPlace="namba"
        />

        <KlookTripPrep
          label="Book these on the same visit"
          heading="Book These for the Four Days"
          intro="The hotel, the Day 3 tour, data, the Day 1 pass and the airport train. Klook prices change by date, so open a listing for the figure on your dates."
          items={tripPrep}
        />

        <BookingEsimCard lead="Four days of QR passes, the USJ app and train changes — get mobile data before you land." />

        <KlookTourPicks
          heading="Days 3 and 4 With a Guide"
          intro="Guided versions of the Kyoto, Nara, Kobe and Himeji days, all leaving from Osaka. Klook prices change by date, so open a listing for the figure on your dates."
          tours={[kyotoNaraKiyomizuTour, arashiyamaNaraTodaijiTour, kobeFerrisKitanoArimaRokkoDayTour, arimaHimejiRokkoDayTour]}
        />

        <EsimCtaBottom />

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

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M3 9h18M8 2v4M16 2v4" />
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

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>One hotel, one pass day, one park day, two day trips</h2>
            <p className={styles.ctaBannerDesc}>
              Book the USJ date and the hotel first, then the Day 3 tour; the Amazing Pass can wait until you know Day 1.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={osakaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Namba hotels →
              </KlookLink>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
