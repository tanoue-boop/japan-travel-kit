import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  hiroshimaMiyajimaFerryDayTour,
  hiroshimaMiyajimaJoinDayTour,
  jrKansaiHiroshimaAreaPass,
  jrPassWholeJapan,
  kansaiHiroshimaPassTripPrep,
  klookEsim,
  osakaHiroshimaMiyajimaBulletTrainDayTrip,
  shinkansenOsakaHiroshima,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import { GYG_REL, gygLink } from "../../../lib/gyg-links";

/**
 * JR West Kansai-Hiroshima Area Pass, added 21 Nov 2026 (task-jtk-20261121-02).
 *
 * How it splits from its neighbours — this page is the pass that reaches Hiroshima:
 *  - kansai-area-pass is Kansai only (no shinkansen at all), 1–4 days
 *  - osaka-to-hiroshima-shinkansen is the train itself, all tickets compared
 *  - hiroshima-2-day-itinerary / hiroshima-miyajima-day-trip are what to do there
 *
 * Every figure below was read on 21 Nov 2026 by node fetch:
 *  - pass ¥17,000 / ¥8,500, 5 consecutive days, 0:00 to 24:00; reserved Sanyo Shinkansen
 *    Shin-Osaka ⇔ Hiroshima; reserved HARUKA, KUROSHIO, KONOTORI, KINOSAKI; JR West
 *    conventional lines; JR West Miyajima Ferry with the ¥100 visitor tax; WEST JAPAN JR
 *    BUS route buses, not expressway buses; not Hiroshima ⇔ Hakata, Tokaido or Kyushu
 *    Shinkansen; Green cars need extra tickets; foreign passport + Temporary Visitor;
 *    exchange order bought abroad, exchanged within 3 months:
 *    westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/
 *  - Kansai WIDE Area Pass ¥12,000 / ¥6,000, 5 days: .../jrwest-rail-pass/kansai_wide/
 *  - WEST QR Kansai Area Pass ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (1–4 days), no shinkansen:
 *    westjr.co.jp/global/en/ticket/westqr/kansaiarea/
 *  - HARUKA One-way Ticket, Kansai Airport → Osaka / Shin-Osaka ¥1,900, → Kyoto ¥2,700:
 *    westjr.co.jp/global/en/ticket/westqr/haruka/
 *  - Smart EX, NOZOMI / MIZUHO, regular season, adult one way (product sold from
 *    15 Sep 2026): Shin-Osaka ⇔ Hiroshima ¥10,750 reserved, ¥9,890 non-reserved;
 *    Shin-Osaka ⇔ Okayama ¥6,260 reserved: tickets.jr-odekake.net shnId=126000198
 *  - JAPAN RAIL PASS 7-day Ordinary ¥50,000 online / ¥53,000 overseas; NOZOMI / MIZUHO
 *    need a special ticket for pass holders: japanrailpass.net/en/purchase/price/ and /en/about_jrp/
 * No Klook price is printed.
 *
 * Re-read on 2 Dec 2026 (task jtk-20261202-R02), by node fetch: the JR West pass page (¥17,000 /
 * ¥8,500, 5-day, valid-train list unchanged; "Have Fun in Hiroshima Pass" package 17,500 YEN listed
 * under Special Offer), the Smart EX table (Shin-Osaka ⇔ Hiroshima ¥10,750 reserved, ¥9,890
 * non-reserved, Okayama ¥6,260) and the HARUKA One-way page (¥1,900). New: Osaka–Kyoto ordinary
 * fare ¥580 from JR West's Keihanshin fare press PDF, 別紙4 (in force 1 Apr 2025), read by pdfjs.
 * Hiroden trams and the Astram Line are not named by JR West either way; the page says only that
 * JR West's list of valid services has none but JR West trains, WEST JAPAN JR BUS route buses and
 * the JR West Miyajima Ferry.
 *
 * Split from the neighbours (R02): this page owns "Kansai + Hiroshima in 5 days" and the pass
 * queries; kansai-area-pass keeps the Kansai-only pass, jr-west-all-area-pass the 7-day pass to
 * Hakata and Kanazawa, osaka-to-hiroshima-shinkansen the train and its tickets, and the two
 * Hiroshima itineraries the days themselves. Each links here with "Kansai-Hiroshima Area Pass".
 *
 * R05 (12 Dec 2026, task jtk-20261212-R05), all by node fetch on 12 Dec:
 *  - pass page unchanged (¥17,000 / ¥8,500, 5-day, same valid/invalid lists, Have Fun in Hiroshima
 *    Pass ¥17,500). Its route map image (kansai_hiroshima_map.jpg, read as an image) marks the Sanyo
 *    Shinkansen "Including NOZOMI and MIZUHO", Iwakuni as the western end, the Kyoto Tango Railway
 *    (Toyooka–Miyazu–Fukuchiyama) and the Wakayama Electric Railway (Wakayama–Kishi) as covered lines,
 *    JR Bus Chugoku "Hiroshima Meipuru-pu and loop local buses only", and "seats must be reserved at
 *    the ticket office from the 7th booking".
 *  - Smart EX reserved PDF (smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf, p.1):
 *    Kyoto–Hiroshima ¥11,740, Shin-Osaka–Hiroshima ¥10,750.
 *  - HARUKA One-way Ticket: Kansai-airport → Osaka / Shin-Osaka ¥1,900, → Kyoto ¥2,700 (unchanged).
 *  - JR West SANYO-SHINKANSEN One-way Ticket (visitor-only, overseas agencies only): Osaka City →
 *    Hiroshima City ¥7,900; "Individual customers are not allowed to purchase or exchange more than
 *    one of the same ticket for the same use period."
 *  - Hiroshima–Miyajimaguchi ¥420: Miyajima Tourist Association access page, matching the 21–25 km
 *    band of JR West's trunk-line fare table A (きっぷのルール p.18). JR ferry ¥200 (fare image, 12/8).
 *  - Sanyo-San'in ¥23,000, Kansai WIDE ¥12,000, JAPAN RAIL PASS 7-day ¥50,000 / ¥53,000: unchanged.
 *
 * R01 (20 Dec 2026, task jtk-20261220-R01) — title and meta left alone (changed 5 times already);
 * the page gains body content instead. All re-read by node fetch / pdfjs on 20 Dec:
 *  - pass page: ¥17,000 / ¥8,500, 5-day; up to two children aged 1–5 free per adult or child pass
 *    holder, the third needs a child pass, under-1s free, infants taking a reserved seat or
 *    travelling alone need a child pass; valid / invalid lists unchanged (Tokaido Shinkansen named
 *    "Shin-Osaka ⇔ Tokyo"); Green Car needs Green and express tickets; JR-WEST ONLINE from one
 *    month before at 10:00 JST, credit card only, collect with passport (IC passport for machines);
 *    MCO / E-TICKET exchanged within 3 months; refund: price minus 10% (minimum ¥220), at exchange
 *    locations in Japan once exchanged, none after first use; "Use of 'Ekirinkun' Rent-a-Cycle
 *    allowed" linking to services-offers/ekiren/ (a 26-inch roadster for the day at designated
 *    stations in the pass area — Shin-Osaka, Okayama, Hiroshima among them — first come first served,
 *    no under-12s).
 *  - Sibling pass pages: kansai_hokuriku 7-day ¥19,000 (Sanyo Shinkansen Shin-Osaka ⇔ Okayama and
 *    Hokuriku Shinkansen Tsuruga ⇔ Joetsu-Myoko), okayama_hiroshima_yamaguchi 5-day ¥17,000 (Sanyo
 *    Shinkansen Okayama ⇔ Hakata), kansai_wide ¥12,000, sanyo_sanin ¥23,000; WEST QR Kansai Area
 *    Pass ¥2,700–¥6,700; japanrailpass.net 7-day Ordinary ¥50,000 / ¥53,000.
 *  - Smart EX reserved PDF p.1: Shin-Osaka–Hiroshima ¥10,750, Kyoto–Hiroshima ¥11,740. HARUKA
 *    One-way ¥1,900 / ¥2,700, SANYO-SHINKANSEN One-way ¥7,900, Miyajima Tourist Association
 *    ¥420 + ¥200: unchanged.
 */
const CHECKED_ISO = "2026-12-20";
const CHECKED = checkedLabel(CHECKED_ISO);

const PASS_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/";
const WIDE_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_wide/";
const AREA_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";
const SMARTEX_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=126000198&depArea=02";
const JRP_PRICE_URL = "https://japanrailpass.net/en/purchase/price/";
const JRP_ABOUT_URL = "https://japanrailpass.net/en/about_jrp/";
const FARE_PDF_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
const SMARTEX_PDF_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SANYO_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/sanyo-shinkansen/";
const MAP_URL = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_hiroshima_map.jpg";
const MIYAJIMA_ACCESS_URL = "https://www.miyajima.or.jp/new/blog/no_plan_trip/";
const FERRY_URL = "https://jr-miyajimaferry.co.jp/en/fare/";

const PASS = "¥17,000";
const SINGLE = "¥10,750";
const RETURN = "¥21,500";
const SAVING = "¥4,500";
// Shin-Osaka ⇄ Hiroshima return + one Kansai day (Osaka ⇄ Kyoto ¥580 × 2).
const RETURN_PLUS_KANSAI = "¥22,660";
const SAVING_PLUS_KANSAI = "¥5,660";
// R05: the full arrival-to-departure loop, Kansai Airport → Kyoto → Hiroshima (+ Miyajima) → Shin-Osaka
// → Kansai Airport, on the cheapest official single for each leg.
// 2,700 + 11,740 + 840 + 400 + 10,750 + 1,900 = 28,330
const LOOP = "¥28,330";
const LOOP_SAVING = "¥11,330";
// Same loop with JR West's visitor-only SANYO-SHINKANSEN One-way Tickets (¥7,900 Osaka City ⇄
// Hiroshima City) and Kyoto → Osaka on local JR (¥580): 2,700 + 580 + 7,900 + 840 + 400 + 7,900 + 1,900
const LOOP_VISITOR = "¥22,220";
const LOOP_VISITOR_SAVING = "¥5,220";
// R01: the plain Osaka → Hiroshima → Miyajima → Osaka round trip, no airport and no Kyoto.
// 10,750 × 2 + 420 × 2 + 200 × 2 = 22,740
const MIYAJIMA_RETURN = "¥22,740";
const MIYAJIMA_RETURN_SAVING = "¥5,740";

const OFFICIAL_BASE = "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/";
const HOKURIKU_URL = `${OFFICIAL_BASE}kansai_hokuriku/`;
const OHY_URL = `${OFFICIAL_BASE}okayama_hiroshima_yamaguchi/`;
const SANYO_SANIN_URL = `${OFFICIAL_BASE}sanyo_sanin/`;
const EKIRIN_URL = "https://www.westjr.co.jp/travel-information/en/services-offers/ekiren/";
const GYG_HIROSHIMA = gygLink("https://www.getyourguide.com/hiroshima-l32662/", "kansai-hiroshima-area-pass");

// (P) Price. Row 1 is the answer.
const priceRows: ReactNode[][] = [
  ["Short answer", `${PASS} adult · ¥8,500 child`, "5 consecutive days, one length only", "¥3,400 a day for an adult"],
  ["Adult (12 and over)", PASS, "5 days", "¥3,400"],
  ["Child (6–11)", "¥8,500", "5 days", "¥1,700"],
  ["Ages 1–5", "Free", "Up to two per adult or child pass holder", "The third, or one taking a reserved seat or travelling alone, needs a child pass"],
  ["Under 1", "Free", "—", "—"],
];

// (0) The loop most readers fly into, leg by leg. Row 1 is the answer.
const loopRows: ReactNode[][] = [
  [
    `Short answer: one Shin-Osaka ⇄ Hiroshima return with Miyajima (${MIYAJIMA_RETURN}) already pays; the full airport loop`,
    LOOP,
    PASS,
    `Pass ${LOOP_SAVING} cheaper`,
  ],
  ["Kansai Airport → Kyoto, HARUKA (HARUKA One-way Ticket)", "¥2,700", "Included", "Reserved seat on the pass"],
  ["Kyoto → Hiroshima, shinkansen (Smart EX, reserved)", "¥11,740", "Included", "On the pass: JR Kyoto Line to Shin-Osaka, then the Sanyo Shinkansen"],
  ["Hiroshima ⇄ Miyajimaguchi, JR Sanyo Line (¥420 × 2)", "¥840", "Included", "Local and rapid trains"],
  ["Miyajimaguchi ⇄ Miyajima, JR West ferry (¥200 × 2)", "¥400", "Included", "Miyajima Visitor Tax ¥100 still paid on boarding"],
  ["Hiroshima → Shin-Osaka, shinkansen (Smart EX, reserved)", "¥10,750", "Included", "NOZOMI and MIZUHO included"],
  ["Shin-Osaka → Kansai Airport, HARUKA (HARUKA One-way Ticket)", "¥1,900", "Included", "Reserved seat on the pass"],
  [
    "Same loop with JR West's visitor-only SANYO-SHINKANSEN One-way Tickets (¥7,900 × 2) and Kyoto → Osaka on local JR (¥580)",
    LOOP_VISITOR,
    PASS,
    `Pass ${LOOP_VISITOR_SAVING} cheaper`,
  ],
];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// (1) Pass × price × days × per day × Hiroshima. Row 1 is the answer.
const passRows: ReactNode[][] = [
  ["Short answer: Kansai and Hiroshima in one pass", `${PASS} · 5 days`, "¥3,400", "Yes, from Shin-Osaka", "The only JR West pass here that runs the shinkansen from Kansai to Hiroshima for under ¥20,000"],
  [
    "Kansai-Hiroshima Area Pass",
    `${PASS} adult · ¥8,500 child · 5 days`,
    "¥3,400",
    "Yes — Shin-Osaka ⇔ Hiroshima, NOZOMI included",
    "Reserved HARUKA, KUROSHIO, KONOTORI, KINOSAKI; JR West local lines; JR Miyajima Ferry",
  ],
  [
    <Link key="wide" href="/guides/transport/kansai-wide-area-pass" style={linkStyle}>Kansai WIDE Area Pass</Link>,
    "¥12,000 adult · ¥6,000 child · 5 days",
    "¥2,400",
    "No — the shinkansen stops at Okayama",
    "Kinosaki, Amanohashidate, Shirahama, Takamatsu and Tottori",
  ],
  [
    <Link key="khk" href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link>,
    "¥19,000 adult · ¥9,500 child · 7 days",
    "¥2,714",
    "No — Sanyo Shinkansen Shin-Osaka ⇔ Okayama only",
    "Hokuriku Shinkansen Tsuruga ⇔ Joetsu-Myoko and the THUNDERBIRD to Kanazawa",
  ],
  [
    <Link key="ohy" href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={linkStyle}>Okayama-Hiroshima-Yamaguchi Area Pass</Link>,
    "¥17,000 adult · ¥8,500 child · 5 days",
    "¥3,400",
    "Yes, but not from Kansai — Sanyo Shinkansen Okayama ⇔ Hakata",
    "For a trip that starts in Okayama or Fukuoka",
  ],
  [
    <Link key="ssap" href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link>,
    "¥23,000 adult · ¥11,500 child · 7 days",
    "¥3,286",
    "Yes — Shin-Osaka ⇔ Hakata",
    "Hakata, Matsue and Izumo in the same week",
  ],
  [
    "Kansai Area Pass (WEST QR)",
    "¥2,700 (1 day) – ¥6,700 (4 days), adult",
    "¥1,675–¥2,700",
    "No — no shinkansen at all",
    "Osaka, Kyoto, Nara, Kobe and Himeji only",
  ],
  [
    "JAPAN RAIL PASS, 7-day Ordinary",
    "¥50,000 online · ¥53,000 through an overseas agent",
    "¥7,143–¥7,571",
    "Yes, but NOZOMI and MIZUHO need a special extra ticket",
    "Tokyo and Hiroshima in the same week",
  ],
];

// (B) Buying, exchanging and refunds, as JR West's pass page states them. Row 1 is the answer.
const buyRows: ReactNode[][] = [
  ["Short answer", "Online on JR-WEST ONLINE TRAIN RESERVATION from one month before, or an exchange order from a travel agency; collect it in Japan with your passport"],
  ["Who can buy it", "Holders of a foreign passport entering Japan as a Temporary Visitor (短期滞在). One pass of the same kind per person for the same dates"],
  ["JR-WEST ONLINE TRAIN RESERVATION", "From one month before the first day, 10:00 JST; credit card only (no virtual or numberless cards); seats can then be reserved online too"],
  ["Collecting an online purchase", "Ticket machine or ticket office with the reservation number, your 4-digit ID, the same credit card and your passport (machines need an IC-chip passport)"],
  ["Exchange order (MCO or E-TICKET) from a travel agency abroad", "Exchange within 3 months of issue, in Japan, at a JR West exchange location, with your passport"],
  ["Travel agency in Japan", "Sold up to one month before the first day of use"],
  ["Refund", "Before first use only: the price minus 10% (minimum ¥220). An exchanged pass is refunded only at exchange locations in Japan; unexchanged orders at the agency that sold them"],
  ["Children", "6–11 pay ¥8,500; up to two aged 1–5 travel free per pass holder; under 1 free"],
  ["Changes", "Start date, length and pass type cannot be changed once exchanged; days are not extended for delays or cancellations"],
];

// (2) Osaka ⇄ Hiroshima on singles against the pass. Row 1 is the answer.
const breakEvenRows: ReactNode[][] = [
  ["Short answer: Shin-Osaka → Hiroshima → Miyajima → Shin-Osaka (shinkansen ¥10,750 × 2, JR ¥420 × 2, ferry ¥200 × 2)", MIYAJIMA_RETURN, PASS, `Pass ${MIYAJIMA_RETURN_SAVING} cheaper`],
  ["Shin-Osaka ⇄ Hiroshima return + one Kansai day (Osaka ⇄ Kyoto)", RETURN_PLUS_KANSAI, PASS, `Pass ${SAVING_PLUS_KANSAI} cheaper`],
  ["Shin-Osaka ⇄ Hiroshima return, reserved (Smart EX ¥10,750 × 2)", RETURN, PASS, `Pass ${SAVING} cheaper`],
  ["Same return + Osaka ⇄ Kyoto on local JR (¥580 × 2)", RETURN_PLUS_KANSAI, PASS, `Pass ${SAVING_PLUS_KANSAI} cheaper`],
  ["Same return, non-reserved (¥9,890 × 2)", "¥19,780", PASS, "Pass ¥2,780 cheaper"],
  ["Osaka ⇄ Hiroshima return only, on JR West's visitor-only SANYO-SHINKANSEN One-way Tickets (¥7,900 × 2)", "¥15,800", PASS, "Tickets ¥1,200 cheaper — but JR West allows one of the same ticket per period, and nothing else is included"],
  ["Return + HARUKA Kansai Airport ⇄ Shin-Osaka (¥1,900 × 2)", "¥25,300", PASS, "Pass ¥8,300 cheaper"],
  ["Return + HARUKA Kansai Airport ⇄ Kyoto (¥2,700 × 2)", "¥26,900", PASS, "Pass ¥9,900 cheaper"],
  ["One way only, Shin-Osaka → Hiroshima, then on west", SINGLE, PASS, "Single ¥6,250 cheaper — the pass stops at Hiroshima"],
  ["Shin-Osaka ⇄ Okayama return only (¥6,260 × 2)", "¥12,520", PASS, "Single ¥4,480 cheaper; the ¥12,000 WIDE pass is the one to price"],
];

// (3) What the pass covers, as JR West lists it. Row 1 is the answer.
const coverRows: ReactNode[][] = [
  ["Short answer", "Yes", "JR West trains from Kansai to Hiroshima, the shinkansen between Shin-Osaka and Hiroshima, the HARUKA and the JR ferry to Miyajima"],
  ["Sanyo Shinkansen, Shin-Osaka ⇔ Hiroshima", "Yes, reserved seats", "NOZOMI and MIZUHO included; book each seat before boarding; Green Car needs extra tickets"],
  ["Sanyo Shinkansen, Hiroshima ⇔ Hakata", "No", "Separate ticket"],
  ["Tokaido Shinkansen (Shin-Osaka ⇔ Kyoto / Tokyo) and Kyushu Shinkansen", "No", "From Kyoto, take the JR Kyoto Line to Shin-Osaka on the pass"],
  ["HARUKA (Kansai Airport ⇔ Osaka / Kyoto), KUROSHIO, KONOTORI, KINOSAKI", "Yes, reserved seats", "Limited expresses in the valid area"],
  ["JR West Special Rapid, Rapid and Local trains", "Yes", "Within the valid area on JR West's map; the paid \"A Seat\" costs extra"],
  ["JR West Miyajima Ferry (Miyajimaguchi ⇔ Miyajima)", "Yes", "Only the JR West ferry; the ¥100 Miyajima Visitor Tax is paid on boarding"],
  ["WEST JAPAN JR BUS route buses in the area", "Yes", "Not expressway buses"],
  ["Kyoto Tango Railway (Toyooka – Amanohashidate – Nishi-Maizuru, Miyazu – Fukuchiyama) and Wakayama Electric Railway (Wakayama – Kishi)", "Yes", "Both are drawn as covered lines on JR West's own route map for this pass"],
  ["JR Bus Chugoku in Hiroshima", "Yes, some", "Only the Hiroshima Meipuru-pu sightseeing loop and local loop buses, per JR West's map"],
  ["Hiroden trams and the Astram Line in Hiroshima", "No", "Not on JR West's list of valid services or on its route map"],
  ["Green Car (First Class) on any train", "No", "Separate Green and express tickets are needed"],
  ["Expressway buses", "No", "Only WEST JAPAN JR BUS route buses in the area"],
  ["\"Ekirin Kun\" rent-a-cycle", "Yes, at designated stations", "JR West lists it on the pass page; a bicycle for the day at stations such as Shin-Osaka, Okayama and Hiroshima, first come, first served, no under-12s"],
];

// R01: five questions, all in FAQPage. The day-trip, JR Pass, Kansai Area Pass and HARUKA questions
// that used to sit here are answered under their own H2s and in the tables above.
const faqItems = [
  {
    q: "How much is the Kansai-Hiroshima Area Pass?",
    a: `${PASS} for an adult and ¥8,500 for a child aged 6–11, for 5 consecutive days (¥3,400 a day), valid from 0:00 on the first day to 24:00 on the last. There is one length only. Up to two children aged 1–5 travel free with each pass holder. Checked on JR West's own page ${CHECKED}.`,
  },
  {
    q: "Is the Kansai-Hiroshima Area Pass worth it?",
    a: `Yes, as soon as one Osaka–Hiroshima return is in the five days. Shin-Osaka → Hiroshima → Miyajima → Shin-Osaka costs ${MIYAJIMA_RETURN} in official single fares (Smart EX ${SINGLE} each way, JR ¥420 each way to Miyajimaguchi, JR ferry ¥200 each way), so the ${PASS} pass saves ${MIYAJIMA_RETURN_SAVING}. A Kansai Airport → Kyoto → Hiroshima and Miyajima → Osaka → Kansai Airport loop is ${LOOP}, a ${LOOP_SAVING} saving. It is not worth it for a one-way trip to Hiroshima and on west, or for Okayama alone.`,
  },
  {
    q: "Can you use the Kansai-Hiroshima Area Pass on the Nozomi and from Kyoto?",
    a: "On the Nozomi, yes: reserved seats on the Sanyo Shinkansen between Shin-Osaka and Hiroshima are included, and JR West's route map marks the section \"Including NOZOMI and MIZUHO\". The Tokaido Shinkansen (Shin-Osaka ⇔ Kyoto ⇔ Tokyo) is not covered, so from Kyoto ride the JR Kyoto Line to Shin-Osaka on the pass and change there. Hiroshima ⇔ Hakata and the Kyushu Shinkansen are not covered either.",
  },
  {
    q: "Does the Kansai-Hiroshima Area Pass cover the Miyajima ferry?",
    a: "Yes. JR West lists the JR West Miyajima Ferry (Miyajimaguchi ⇔ Miyajima, ¥200 each way without the pass) as included, along with the JR Sanyo Line from Hiroshima to Miyajimaguchi (¥420). The Miyajima Visitor Tax of ¥100 is paid separately on boarding. The other operator's ferry from the same pier is not a JR West service and is not on the pass.",
  },
  {
    q: "Where do you buy and exchange the Kansai-Hiroshima Area Pass?",
    a: "On JR-WEST ONLINE TRAIN RESERVATION from one month before the first day (10:00 JST), collected at a JR West ticket machine or office with your passport, or as an exchange order from a travel agency, exchanged in Japan within 3 months of issue. Only foreign passport holders entering as a Temporary Visitor can use it. Refunds before first use cost 10% of the price (minimum ¥220).",
  },
];

// The primary query leads the title, H1 and description word for word.
// R02 (2 Dec 2026): JR West's own name first, then the price.
// R05 (12 Dec 2026): "JR West" in front, as JR West names its own rail passes; second and last re-title.
const TITLE = "JR West Kansai-Hiroshima Area Pass 2026: ¥17,000 Worth It?";
const NAME = "JR West Kansai-Hiroshima Area Pass";
const DESCRIPTION =
  "JR West Kansai-Hiroshima Area Pass 2026: ¥17,000 for 5 days vs ¥28,330 in singles for Kansai Airport–Kyoto–Hiroshima–Osaka. Shinkansen, ferry, map.";
const ROUTE = "/guides/transport/kansai-hiroshima-area-pass";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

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
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function KansaiHiroshimaAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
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
              mainEntity: faqItems.slice(0, 5).map((item) => ({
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
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: NAME, item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>{NAME}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            JR West Kansai-Hiroshima Area Pass 2026: <br />¥17,000 Worth It?
          </h1>
          <p className={styles.heroSubtitle}>
            JR West&apos;s five-day pass from Osaka and Kyoto to Hiroshima and Miyajima, priced against JR&apos;s own
            shinkansen fares, the Kansai Area Pass and the national JR Pass.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "JR West's own prices", "Break-even on official fares"].map((t) => (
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

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The <strong>JR West Kansai-Hiroshima Area Pass</strong> costs <strong>{PASS} for 5 consecutive
            days (child ¥8,500)</strong> and covers <strong>reserved Sanyo Shinkansen seats between Shin-Osaka and
            Hiroshima, NOZOMI included</strong> — but not the Tokaido Shinkansen from Kyoto, so Kyoto travellers ride
            the JR line to Shin-Osaka first. One Shin-Osaka → Hiroshima → Miyajima → Shin-Osaka round trip costs{" "}
            <strong>{MIYAJIMA_RETURN} in official single fares, so the pass is {MIYAJIMA_RETURN_SAVING} cheaper</strong>,
            and the full Kansai Airport → Kyoto → Hiroshima → Osaka → Kansai Airport loop ({LOOP}) saves{" "}
            {LOOP_SAVING}. Prices checked on JR West&apos;s and Smart EX&apos;s own pages on {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            It loses only when the trip does not come back from Hiroshima or stops at Okayama. It also beats the
            ¥53,000 7-day JR Pass (¥50,000 online) for any Kansai-plus-Hiroshima week, and the Kansai Area Pass
            (¥2,700–¥6,700) does not go to Hiroshima at all — it has no shinkansen.
          </p>
          <p className={styles.bodyText}>
            The line between this pass and the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>
              JR Kansai Area Pass
            </Link>{" "}
            is Hiroshima: stay inside Osaka, Kyoto, Nara and Kobe and the cheaper pass wins; go to Hiroshima and this
            one does. Every ticket for the train itself is compared on{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={linkStyle}>
              Osaka to Hiroshima by shinkansen
            </Link>
            , and a seven-day trip that also reaches Hakata or Kanazawa belongs to the{" "}
            <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>
              JR West All Area Pass
            </Link>
            .
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Pass, 5 days, adult</p>
                <p className={styles.verdictStatValue}>{PASS}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>KIX → Kyoto → Hiroshima → Osaka → KIX, singles</p>
                <p className={styles.verdictStatValue}>{LOOP}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Saved on that loop</p>
                <p className={styles.verdictStatValue}>{LOOP_SAVING}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Shinkansen section</p>
                <p className={styles.verdictStatValue}>Shin-Osaka ⇔ Hiroshima</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              Buy it if one Hiroshima return falls inside your five days. Start the five days on the morning you land
              at Kansai Airport and the HARUKA is covered too.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Staying a night in Hiroshima on the pass? Our{" "}
              <Link href="/guides/attractions/hiroshima-2-day-itinerary">Hiroshima 2-day itinerary</Link>{" "}
              plans the city on Day 1 and Miyajima on Day 2.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Check the pass on Klook →
              </KlookLink>
              <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Hiroshima &amp; Miyajima day tour →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* (P) Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is the Kansai-Hiroshima Area Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {PASS} for an adult and ¥8,500 for a child aged 6–11, for 5 consecutive days — one length only, from
            0:00 on the first day to 24:00 on the last. Up to two children aged 1–5 ride free with each pass holder.
          </p>
          <Table head={["Who", "Price", "Days", "Per day / note"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source> (&ldquo;Pass
            Prices&rdquo; and &ldquo;Note&rdquo;). Adult means 12 or over, child 6–11, on the day the exchange order is
            issued or the pass bought. JR West prices the pass by the date of purchase, not the date of use.
          </p>
        </section>

        {/* (1) Break-even, answer row first; the pass button sits directly under the table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Is the Kansai-Hiroshima Area Pass Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, as soon as one Osaka–Hiroshima return is in the five days: Shin-Osaka → Hiroshima → Miyajima →
            Shin-Osaka is {MIYAJIMA_RETURN} on official singles, {MIYAJIMA_RETURN_SAVING} more than the pass. The usual
            fly-in loop — Kansai Airport → Kyoto → Hiroshima and Miyajima → Shin-Osaka → Kansai Airport — is {LOOP},{" "}
            {LOOP_SAVING} saved. Even with JR West&apos;s visitor-only shinkansen tickets the same loop is {LOOP_VISITOR}.
          </p>
          <Table head={["Leg (one adult)", "Single fare", "With the pass", "Note"]} rows={loopRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={HARUKA_URL}>JR West, HARUKA One-way Ticket</Source> (¥2,700 to
            Kyoto, ¥1,900 from Shin-Osaka), <Source href={SMARTEX_PDF_URL}>Smart EX fares, reserved seats (PDF)</Source>{" "}
            (Kyoto–Hiroshima ¥11,740, Shin-Osaka–Hiroshima ¥10,750, NOZOMI / MIZUHO, regular season),{" "}
            <Source href={MIYAJIMA_ACCESS_URL}>Miyajima Tourist Association, access</Source> (JR Hiroshima–Miyajimaguchi
            ¥420), <Source href={FERRY_URL}>JR West Miyajima Ferry, fares</Source> (¥200),{" "}
            <Source href={SANYO_ONEWAY_URL}>JR West, SANYO-SHINKANSEN One-way Ticket</Source> (¥7,900 Osaka City ⇄
            Hiroshima City, foreign passport holders, sold by overseas agencies only),{" "}
            <Source href={FARE_PDF_URL}>JR West, Keihanshin fares</Source> (Osaka–Kyoto ¥580),{" "}
            <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>. The HARUKA One-way Ticket is JR
            West&apos;s visitor price; the regular fare plus reserved express charge is higher.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Buy the JR Kansai-Hiroshima Area Pass on Klook →
            </KlookLink>
            <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hiroshima &amp; Miyajima tour with the ferry →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Klook Japan eSIM for seat bookings →
            </KlookLink>
          </div>
          <HotelStayBlock
            city="hiroshima"
            as="h3"
            heading="Where should you stay in Hiroshima on the pass?"
            intro="A night in Hiroshima turns the pass's shinkansen return into two easy days — the Peace Memorial Park one day, Miyajima on the JR ferry the next."
          />
          <HotelStayBlock
            city="osaka"
            as="h3"
            mapArea={false}
            heading="And in Osaka, for the Kansai days?"
            intro="Shin-Osaka is where the pass's shinkansen starts; Umeda is one stop away on JR, and Namba is the base for food and nightlife."
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Guided Miyajima and Peace Memorial Park tours:{" "}
            <KlookLink href={hiroshimaMiyajimaJoinDayTour.url} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
              Hiroshima &amp; Miyajima day tours on Klook
            </KlookLink>{" "}
            or{" "}
            <a href={GYG_HIROSHIMA} target="_blank" rel={GYG_REL} style={linkStyle}>
              Hiroshima tours on GetYourGuide
            </a>
            .
          </p>

          <h3 className={styles.bodyText} style={{ fontWeight: 700, marginTop: "1.75rem" }}>
            Shorter trips: when does the pass stop paying?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A Shin-Osaka–Hiroshima return on Smart EX ({RETURN}) already beats it by {SAVING}. It loses on a one-way
            trip to Hiroshima that carries on west, on an Okayama-only day, and on a bare Osaka–Hiroshima return if
            you hold JR West&apos;s ¥7,900 visitor tickets.
          </p>
          <Table head={["Trip in the 5 days", "Singles", "Pass", "Result"]} rows={breakEvenRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={SMARTEX_URL}>Smart EX Service fares (JR Odekake Net)</Source>,{" "}
            <Source href={HARUKA_URL}>JR West, HARUKA One-way Ticket</Source>,{" "}
            <Source href={FARE_PDF_URL}>JR West, Keihanshin fares (Osaka–Kyoto ¥580)</Source>,{" "}
            <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>. Smart EX prices are JR&apos;s online
            fares for one adult on a NOZOMI or MIZUHO in the regular season; busy and peak dates cost more, quieter
            dates less. The ¥10,750 single is for a reserved Ordinary seat; Green Car is ¥14,410.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Buy the Kansai-Hiroshima Area Pass for your dates →
            </KlookLink>
            <KlookLink href={shinkansenOsakaHiroshima.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              One way only? Osaka → Hiroshima tickets →
            </KlookLink>
          </div>
        </section>

        {/* (2) Coverage, as JR West lists it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Coverage</span>
          <h2 className={styles.sectionTitle}>Which Trains Can You Use (Nozomi, Haruka, Miyajima Ferry)?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The NOZOMI and MIZUHO between Shin-Osaka and Hiroshima, the HARUKA from Kansai Airport and the JR West
            ferry to Miyajima are all on it, with reserved seats on the trains. Not on it: the Tokaido Shinkansen
            (Kyoto ⇔ Shin-Osaka), the shinkansen past Hiroshima to Hakata, Green Cars, expressway buses, and
            Hiroshima&apos;s Hiroden trams and Astram Line.
          </p>
          <Table head={["Service", "Covered?", "Note"]} rows={coverRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>{" "}
            (&ldquo;Valid Train Routes&rdquo;, &ldquo;Trains below cannot be used&rdquo; and the train accommodations
            table), <Source href={EKIRIN_URL}>JR West, Rent-a-Car &amp; Rent-a-Cycle</Source>. JR West also lists a
            &ldquo;Have Fun in Hiroshima Pass&rdquo; package at ¥17,500 that pairs this pass with sightseeing
            tickets.
          </p>
        </section>

        {/* Map */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Route map</span>
          <h2 className={styles.sectionTitle}>Where Is the Map of Lines the Kansai-Hiroshima Area Pass Covers?</h2>
          <p className={styles.bodyText}>
            On JR West&apos;s own pass page, under &ldquo;Valid Train Routes&rdquo; — the pass is &ldquo;valid for
            unlimited travel in the valid area on the map&rdquo;, so the map is the rule. Open the{" "}
            <Source href={MAP_URL}>official Kansai-Hiroshima Area Pass map (JR West, image)</Source> or the{" "}
            <Source href={PASS_URL}>pass page</Source>. What it shows:
          </p>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem", listStyle: "disc" }}>
            <li>Sanyo Shinkansen Shin-Osaka – Hiroshima, &ldquo;Including NOZOMI and MIZUHO&rdquo;.</li>
            <li>JR lines west to Iwakuni (past Miyajimaguchi), north to Miyoshi and Aki-Kameyama, and across to Kure.</li>
            <li>East and north: Okayama, Takamatsu, Tottori, Kinosaki Onsen, Amanohashidate, Tsuruga, Kyoto, Nara, Wakayama, Shirahama and Shingu.</li>
            <li>Non-JR lines drawn as covered: the Kyoto Tango Railway and the Wakayama Electric Railway to Kishi.</li>
            <li>The JR West Miyajima Ferry, West JR Bus, and JR Bus Chugoku only on the Hiroshima Meipuru-pu and local loop buses.</li>
            <li>
              Bicycles: the pass page links JR West&apos;s &ldquo;Ekirin Kun&rdquo; rent-a-cycle, lent for the day to pass
              holders at designated stations inside the pass area (Hiroshima, Okayama and Shin-Osaka among them).
            </li>
          </ul>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={MAP_URL}>JR West route map image</Source>,{" "}
            <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>,{" "}
            <Source href={EKIRIN_URL}>JR West, Ekirin Kun rent-a-cycle</Source>.
          </p>
        </section>

        <KlookTripPrep
          label="Book the same days"
          heading="What Should You Book for the Same Days in Hiroshima?"
          intro="The Hiroshima day the pass is bought for, data for the seat reservations and the ferry times, a room if you stay the night, and the airport train for days outside the pass. Klook prices change by date, so open a listing for the figure on your days."
          items={kansaiHiroshimaPassTripPrep.slice(1)}
        />

        <EsimCtaTop />

        {/* (3) Pass table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare passes</span>
          <h2 className={styles.sectionTitle}>Kansai-Hiroshima vs Kansai WIDE: Which Pass Should You Buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Kansai-Hiroshima whenever Hiroshima is in the plan; Kansai WIDE (¥12,000 for the same five days) when
            the trip turns back at Okayama, Kinosaki Onsen or Shirahama, because its shinkansen stops at Okayama.
            The Kansai-Hokuriku pass does not reach Hiroshima either, and the Okayama-Hiroshima-Yamaguchi pass
            starts at Okayama, not in Kansai. Details for the cheaper pass are on the{" "}
            <Link href="/guides/transport/kansai-wide-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai WIDE Area Pass</Link>{" "}
            guide.
          </p>
          <Table head={["Pass", "Price and days", "Per day (adult)", "Reaches Hiroshima?", "Also covers / pick it for"]} rows={passRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>,{" "}
            <Source href={WIDE_URL}>JR West, Kansai WIDE Area Pass</Source>,{" "}
            <Source href={HOKURIKU_URL}>JR West, Kansai-Hokuriku Area Pass</Source>,{" "}
            <Source href={OHY_URL}>JR West, Okayama-Hiroshima-Yamaguchi Area Pass</Source>,{" "}
            <Source href={AREA_URL}>JR West, Kansai Area Pass (WEST QR)</Source>,{" "}
            <Source href={SANYO_SANIN_URL}>JR West, Sanyo-San&apos;in Area Pass</Source>,{" "}
            <Source href={JRP_PRICE_URL}>JAPAN RAIL PASS prices</Source>,{" "}
            <Source href={JRP_ABOUT_URL}>JAPAN RAIL PASS conditions</Source>. JR West passes are for holders of a
            foreign passport entering Japan as a Temporary Visitor. Not covered by the Kansai-Hiroshima pass: the
            Sanyo Shinkansen Hiroshima ⇔ Hakata, the Tokaido Shinkansen Shin-Osaka ⇔ Tokyo, the Kyushu Shinkansen,
            expressway buses and Green Cars without an extra ticket.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the Kansai-Hiroshima Area Pass →
            </KlookLink>
          </div>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The shinkansen</span>
          <h2 className={styles.sectionTitle}>Does the Kansai-Hiroshima Area Pass Cover Shin-Osaka to Hiroshima by Shinkansen?</h2>
          <p className={styles.bodyText}>
            Yes — reserved seats on the Sanyo Shinkansen between Shin-Osaka and Hiroshima are included, and JR
            West&apos;s route map for the pass marks the section &ldquo;Including NOZOMI and MIZUHO&rdquo;, so the
            fastest trains are on it with no extra ticket. Reserve each seat before you board: on all-reserved
            trains there are no non-reserved seats to fall back on. The pass stops at Hiroshima, so Hakata, the
            Tokaido Shinkansen to Kyoto or Tokyo and the Kyushu Shinkansen are separate tickets — for the Nozomi all
            the way to Hakata, the 7-day{" "}
            <Link href="/guides/transport/sanyo-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Sanyo-San&apos;in Area Pass</Link>{" "}
            (¥23,000) is the JR West pass that covers it. From Kyoto, ride
            the JR Kyoto Line to Shin-Osaka on the pass and change there.
          </p>
          <p className={styles.bodyText}>
            A case over 160 cm (length + width + height) needs a reserved seat with an oversized baggage area on the
            Sanyo Shinkansen — or send it ahead with{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>
              Japan luggage delivery
            </Link>{" "}
            and ride with a day pack.
          </p>
        </section>

        {/* Day trip */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Same-day return</span>
          <h2 className={styles.sectionTitle}>Can You Use It from Osaka to Hiroshima and Back in One Day?</h2>
          <p className={styles.bodyText}>
            Yes — rides are unlimited inside the five days, so out in the morning and back at night is one normal
            day on the pass. For that single day alone it is {PASS} against {RETURN} for a Smart EX reserved return,
            but two of JR West&apos;s visitor-only SANYO-SHINKANSEN One-way Tickets (¥7,900 each, Osaka City to
            Hiroshima City, bought only from overseas agencies) come to ¥15,800 — and JR West allows one of the same
            ticket per period. Add the HARUKA, Miyajima or a second day in Kansai and the pass is the cheaper
            choice. The seat reservations themselves are unlimited; JR West&apos;s map notes that from the 7th booking
            they are made at a ticket office.
          </p>
          <p className={styles.bodyText}>
            Coming the other way, from Hiroshima to Osaka, the pass works the same in both directions. From Tokyo,
            compare it on{" "}
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" style={linkStyle}>
              Tokyo to Hiroshima by shinkansen
            </Link>
            : the Tokaido Shinkansen is not on this pass.
          </p>
        </section>

        {/* vs JR Pass */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Against the national pass</span>
          <h2 className={styles.sectionTitle}>Kansai Hiroshima Pass vs JR Pass: Which Should You Buy?</h2>
          <p className={styles.bodyText}>
            The Kansai-Hiroshima pass, unless Tokyo is in the same week. It costs {PASS} for 5 days; the 7-day
            JAPAN RAIL PASS is ¥50,000 bought on the official site and ¥53,000 through an overseas agent — almost
            three times as much — and a JR Pass holder still needs a special extra ticket for the NOZOMI and MIZUHO.
            The national pass is the one to price only if a Tokyo–Kansai shinkansen journey and Hiroshima fall
            inside one 7-day window; the{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass guide
            </Link>{" "}
            does that arithmetic.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Compare the JR Pass on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="The pass's shinkansen seats are reserved before boarding, and the Miyajima ferry times and the tide table are checked the same way — on your phone." />

        {/* Miyajima */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Miyajima</span>
          <h2 className={styles.sectionTitle}>Does the Kansai-Hiroshima Area Pass Cover the Miyajima Ferry?</h2>
          <p className={styles.bodyText}>
            Yes. JR West lists its Miyajima Ferry (Miyajimaguchi ⇔ Miyajima, ¥200 each way without the pass) as
            included, and Miyajimaguchi is on the JR Sanyo Line inside the area on JR West&apos;s map (¥420 from
            Hiroshima without it). The Miyajima Visitor Tax of ¥100 is paid separately when you board the ferry. The
            other operator&apos;s ferry from the same pier is not JR West and is not covered, so follow the JR signs.
            Both ferries&apos; fares and last boats and the ¥2,000 ropeway are compared on our{" "}
            <Link href="/guides/attractions/miyajima-ferry-and-ropeway" style={linkStyle}>
              Miyajima ferry and ropeway
            </Link>{" "}
            page. How to fit the Peace Memorial Park and the island into one day is on the{" "}
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" style={linkStyle}>
              Hiroshima and Miyajima day trip
            </Link>{" "}
            page, and the two-day version on the{" "}
            <Link href="/guides/attractions/hiroshima-2-day-itinerary" style={linkStyle}>
              Hiroshima 2 day itinerary
            </Link>
            .
          </p>
          <p className={styles.bodyText}>
            The pass handles the trains and the boat but not the day itself. A guided Hiroshima and Miyajima tour
            does the routing and the timing; one listing even starts from Osaka with the bullet train included,
            which is the alternative to buying the pass at all for a single day out.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hiroshima &amp; Miyajima with the ferry →
            </KlookLink>
            <KlookLink href={osakaHiroshimaMiyajimaBulletTrainDayTrip.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              From Osaka with the bullet train →
            </KlookLink>
          </div>
        </section>

        {/* How to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Do You Buy and Exchange the Kansai-Hiroshima Area Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Online on JR-WEST ONLINE TRAIN RESERVATION from one month before the first day, or as an exchange order
            from a travel agency that you swap for the pass in Japan within 3 months. Either way you collect it with
            your passport, and a refund before first use costs 10% (minimum ¥220).
          </p>
          <Table head={["Step or rule", "What JR West says"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={PASS_URL}>JR West, Kansai-Hiroshima Area Pass</Source>{" "}
            (&ldquo;Eligibility&rdquo;, &ldquo;Purchasing a Rail Pass&rdquo;, &ldquo;Changes&rdquo; and
            &ldquo;Refunds&rdquo;). Pick the start day around the Hiroshima trip and, ideally, the arrival at Kansai
            Airport, so the HARUKA falls inside the five days.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Buy the Kansai-Hiroshima Area Pass on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="Bookings for a Kansai and Hiroshima Week"
          intro="The pass, the Hiroshima day, and the one-way shinkansen ticket for trips that do not come back. Open a listing for the current price on your dates."
          tours={[jrKansaiHiroshimaAreaPass, hiroshimaMiyajimaFerryDayTour, hiroshimaMiyajimaJoinDayTour, osakaHiroshimaMiyajimaBulletTrainDayTrip, shinkansenOsakaHiroshima]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Going further than Hiroshima? The <Link href="/guides/transport/sanyo-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Sanyo-San&apos;in Area Pass</Link> runs the shinkansen to Hakata and adds the San&apos;in coast, and the <Link href="/guides/transport/jr-west-all-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR West All Area Pass</Link> adds Kanazawa too. For Kansai day trips only, compare the <Link href="/guides/transport/kansai-wide-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai WIDE Area Pass</Link> and the <Link href="/guides/transport/kansai-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai-San&apos;in Area Pass</Link>.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Already in Hiroshima, or starting from Okayama? The <Link href="/guides/transport/hiroshima-yamaguchi-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Hiroshima-Yamaguchi Area Pass</Link> (Mihara to Hakata) and the <Link href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Okayama-Hiroshima-Yamaguchi Area Pass</Link> (Okayama to Hakata) are the five-day passes for the western end, and the <Link href="/guides/transport/all-shikoku-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>ALL SHIKOKU Rail Pass</Link> covers the island across the bridge.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A stop in Okayama on the pass: the <Link href="/guides/attractions/betty-smith-jeans-making-experience" style={{ color: "var(--red)", fontWeight: 600 }}>Betty Smith jeans-making experience</Link> in Kurashiki, from ¥11,000.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            At Okayama, <Link href="/guides/attractions/okayama-castle-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Okayama Castle</Link> is ¥500 for ages 15 and over and free for younger children.
          </p>
        </section>
        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Kansai Hiroshima Area Pass FAQ</h2>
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
            {[
              ["/guides/attractions/kansai-area-pass", "JR Kansai Area Pass 2026: Price (1-4 Days), Map & Worth It"],
              ["/guides/transport/osaka-to-hiroshima-shinkansen", "Osaka to Hiroshima Shinkansen (2026): Time and Price"],
              ["/guides/attractions/hiroshima-miyajima-day-trip", "Hiroshima and Miyajima Day Trip (2026): Is One Day Enough?"],
              ["/guides/attractions/hiroshima-2-day-itinerary", "Hiroshima & Miyajima 2-Day Itinerary 2026 (1 Night)"],
              ["/guides/transport/jr-pass-guide", "JR Pass Price 2026: New Prices From Oct 1 & Is It Worth It?"],
              ["/guides/transport/haruka-vs-nankai-rapit", "HARUKA vs Nankai Rapi:t 2026: Fares, Time & Which to Take"],
              ["/guides/transport", "More Transport Guides →"],
            ].map(([href, title]) => (
              <Link key={href} href={href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="4" width="14" height="13" rx="3" />
                    <path d="M8 21l2-4M16 21l-2-4M5 11h14" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>One Kansai–Hiroshima loop pays for it</h2>
            <p className={styles.ctaBannerDesc}>
              {LOOP} on singles from Kansai Airport to Kyoto, Hiroshima, Miyajima and back, against {PASS} for five
              days.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Kansai-Hiroshima Area Pass →
              </KlookLink>
              <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Hiroshima &amp; Miyajima tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
