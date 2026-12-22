import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import KlookTripPrep from "../../../components/KlookTripPrep";
import {
  asakusaKimonoAiwafukuNo1,
  asakusaKimonoTeaCeremony,
  asakusaKimonoYae,
  asakusaTableKimonoTeaCeremony,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  shibuyaChaAnTeaCeremony,
  teaCeremonySameDayPrep,
  teaCeremonyTokyoBookBefore,
  teaCeremonyTokyoSameDayPrep,
  tokyoCasualTeaCeremony,
  tokyoMatchaKimonoTeaCeremony,
  tokyoMatchaTeaCeremonyExpert,
} from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygJapanTeaCeremonies, gygKyotoTeaCeremonies, gygTokyoTeaCeremonies } from "../../../lib/gyg-links";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

const ROUTE = "/guides/attractions/tea-ceremony-japan";

// CTA link — Klook affiliate redirect (tracking link, listing confirmed live 19 Oct 2026).
const TEA_CEREMONY_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1307860&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F160630-traditional-japanese-tea-ceremony-experience-in-kyoto%2F";

// 22 Nov 2026 (R05): the page now leads with the 8 Tokyo places. Kyoto is one section near the end
// that keeps the existing Kyoto affiliate links; the Kyoto venue tables move to a separate Kyoto page.
//
// Yen figures come only from each venue's own site, read on CHECKED: The Okura Tokyo, Hotel
// Chinzanso Tokyo (whose 7–12 guest price is now ¥155,000) and Maikoya Asakusa. Klook prices are
// never quoted; Klook rows repeat the duration and inclusions in each listing's search-indexed text.
//
// 30 Nov 2026 (R01, Bing): title and H1 match "japanese tea ceremony tokyo". Two garden tea houses
// (Hama-rikyu Nakajima no Ochaya, Rikugien Fukiage-chaya) join the table as the "traditional tea
// room" rows; tokyo-park.or.jp gives their hours and the ¥300 garden admission but no current matcha
// price (the old ¥720/¥510 page is 404 and its last archive is 2019), so no tea price is quoted.
// Kyu-Shiba-rikyu lists no tea service, so it is not in the table.
//
// 11 Dec 2026 (jtk-20261211-03, Bing): "japanese tea ceremony tokyo" leads the title, H1, og and
// crumb. Three venues with prices on their own sites join the table so Ginza, Shinjuku and Harajuku
// are covered: Chazen Ginza and Asakusa (chazen-co.jp: about 45 min, ¥3,500 shared / ¥5,000 private,
// kimono plan ¥8,000 for about 2 hours, Japanese and English), Maikoya Shinjuku (mai-ko.com: 45–60 min,
// English group, no kimono, price by date) and Chikusuian Harajuku (chikusuian.com: about 80 min
// ¥5,720, 30-min matcha ¥3,300, walk-in ¥1,600). The garden tea houses move out of the main table
// into the price table and a short paragraph. Okura, Chinzanso and Maikoya Asakusa re-read, unchanged.
//
// 22 Dec 2026 (jtk-20261222-R04, "tea ceremony tokyo"): title unchanged (changed more than twice).
// All venues re-read. Chazen Ginza has paused its kimono plan (Asakusa still ¥8,000). Hotel Chinzanso's
// dedicated tea-ceremony page gives ¥180,000 for 7–12 guests (its older activities page still says
// ¥155,000; the dedicated page is used) and an optional kimono dressing from ¥22,000. The Imperial
// Hotel's Toko-an joins the price table from the hotel's TableCheck booking page (¥5,000 tea plan,
// ¥8,000 tea-making plan; the imperialhotel.co.jp page was in maintenance that morning). New H2s:
// "Is there a free tea ceremony in Tokyo?" (Hama-rikyu / Rikugien admission and the free Thursday
// tea-house guide tour from tokyo-park.or.jp) and a numbered flow-and-manners list under "What happens".
// The 10-place table is re-sorted by published price, cheapest first, after the verdict row.
const CHECKED = "22 December 2026";
const CHECKED_ISO = "2026-12-22";
const CHECKED_SHORT = "22 Dec 2026";

const OKURA_URL = "https://theokuratokyo.jp/experiences-and-activities/tea-ceremony/";
const MAIKOYA_TOKYO_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-tokyo/";
const MAIKOYA_SHINJUKU_URL = "https://mai-ko.com/tour/tea-ceremony-at-shinjuku-casual-clothes/";
const CHAZEN_GINZA_URL = "https://www.chazen-co.jp/ginza/";
const CHAZEN_ASAKUSA_URL = "https://www.chazen-co.jp/asakusa/";
const CHIKUSUIAN_URL = "https://www.chikusuian.com/exp/harajuku/";
const CHINZANSO_URL = "https://hotel-chinzanso-tokyo.com/activities/tea-ceremony-experience/";
const IMPERIAL_TOKOAN_URL = "https://www.tablecheck.com/en/shops/imperial-tokyo-tokoan/reserve";
const HAMARIKYU_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/facility/";
const HAMARIKYU_TOP_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html";
const RIKUGIEN_URL = "https://www.tokyo-park.or.jp/park/rikugien/facility/";
const RIKUGIEN_TOP_URL = "https://www.tokyo-park.or.jp/park/rikugien/index.html";

const TITLE = "Japanese Tea Ceremony Tokyo 2026: 10 Places & Prices";
const DESCRIPTION =
  "Japanese tea ceremony Tokyo prices: ¥3,500–¥5,720 for 45–90 min in Asakusa, Ginza, Shinjuku, Harajuku; kimono ¥8,000 at Chazen. 10 places, English hosts.";

const linkStyle = { color: "var(--red)", fontWeight: 600 };

type TokyoRow = {
  area: string;
  venue: string;
  kind: string;
  kimono: string;
  english: string;
  time: string;
  price: string;
  booking: string;
  book: { label: string; href: string; klook: boolean };
};

// Row 1 is the verdict: the one Tokyo session that is beginner-friendly, includes the kimono and runs
// in English, sold on Klook with free cancellation. The other nine follow by published price, cheapest
// first (Chazen ¥3,500, The Okura ¥5,000, Chikusuian ¥5,720, Chinzanso per group), then the places
// that price by date (Maikoya Shinjuku and the Klook-only classes).
const tokyoRows: TokyoRow[] = [
  {
    area: "Asakusa",
    venue: "Best first-time pick (beginner, kimono, English): Maikoya Asakusa, near Senso-ji",
    kind: "Experience class in a tea room",
    kimono: "Included, back by 18:00",
    english: "Yes, shared group in English",
    time: "About 90 min with dressing",
    price: "By date, shown in the calendar",
    booking: "Klook or official calendar; free cancellation 24 h ahead on Klook",
    book: { label: "Check on Klook →", href: asakusaKimonoTeaCeremony.url, klook: true },
  },
  {
    area: "Ginza",
    venue: "Chazen Ginza, 1 min from Higashi-Ginza Station",
    kind: "Experience class in a four-and-a-half-mat tea room",
    kimono: "Kimono plan paused at Ginza (use Chazen Asakusa)",
    english: "Japanese or English",
    time: "About 45 min",
    price: "¥3,500 shared; ¥5,000 private (2+ guests)",
    booking: "Official form; hourly 10:00–17:00; 50% charge from 7 days before",
    book: { label: "Chazen Ginza page →", href: CHAZEN_GINZA_URL, klook: false },
  },
  {
    area: "Asakusa",
    venue: "Chazen Asakusa, 2 min from Kaminarimon",
    kind: "Experience class in a tea room",
    kimono: "Kimono plan ¥8,000 (about 2 hours, shop 5 min away, kimono back by 17:30)",
    english: "Japanese or English",
    time: "About 45 min",
    price: "¥3,500 shared; ¥5,000 private (2+ guests)",
    booking: "Official form; hourly 10:00–17:00",
    book: { label: "Chazen Asakusa page →", href: CHAZEN_ASAKUSA_URL, klook: false },
  },
  {
    area: "Toranomon",
    venue: "The Okura Tokyo, Chosho-an",
    kind: "Traditional hotel tea room",
    kimono: "No",
    english: "Not stated",
    time: "About 60 min (or 30 min, bowl and sweet only)",
    price: "¥5,000 per person, 2+ guests (30 min: ¥3,000)",
    booking: "Hotel, 7+ days ahead; Tue, Thu, Sat 12:00, 13:30, 15:00",
    book: { label: "Hotel booking page →", href: OKURA_URL, klook: false },
  },
  {
    area: "Harajuku",
    venue: "Chikusuian Harajuku, 1 min from Harajuku Station (Takeshita exit)",
    kind: "Tea ceremony lesson with an instructor, up to 6 guests",
    kimono: "No",
    english: "Book the English page (same price and length)",
    time: "About 80 min (30-min matcha plan also offered)",
    price: "¥5,720 (30-min matcha ¥3,300; walk-in bowl ¥1,600)",
    booking: "Official booking, set days and times; walk-in plan needs no booking",
    book: { label: "Chikusuian page →", href: CHIKUSUIAN_URL, klook: false },
  },
  {
    area: "Bunkyo (Mejiro)",
    venue: "Hotel Chinzanso Tokyo",
    kind: "Traditional tea houses in the hotel garden, private",
    kimono: "Optional dressing from ¥22,000 per person",
    english: "English, Chinese or Japanese",
    time: "About 1 hour",
    price: "¥90,000 per group of 1–3",
    booking: "Hotel, 10+ days ahead; weekdays 13:00–17:00",
    book: { label: "Hotel tea ceremony page →", href: CHINZANSO_URL, klook: false },
  },
  {
    area: "Shinjuku",
    venue: "Maikoya Shinjuku",
    kind: "Experience class, own clothes",
    kimono: "Not in this plan (separate kimono plan)",
    english: "Yes, shared group in English",
    time: "45–60 min",
    price: "By date, shown in the calendar",
    booking: "Official calendar; ages 7+; arrive 10 min early",
    book: { label: "Maikoya Shinjuku page →", href: MAIKOYA_SHINJUKU_URL, klook: false },
  },
  {
    area: "Shibuya",
    venue: "Cha An",
    kind: "Experience class with a tea master",
    kimono: "No",
    english: "See listing",
    time: "40–50 min",
    price: "By date on Klook",
    booking: "Klook time slot",
    book: { label: "Check on Klook →", href: shibuyaChaAnTeaCeremony.url, klook: true },
  },
  {
    area: "Meguro",
    venue: "Aeru, two stops from Shibuya",
    kind: "Experience class (Omotesenke host)",
    kimono: "No",
    english: "Yes, English-speaking host",
    time: "45 min",
    price: "By date on Klook",
    booking: "Klook time slot",
    book: { label: "Check on Klook →", href: tokyoCasualTeaCeremony.url, klook: true },
  },
  {
    area: "Toyosu",
    venue: "Private room near teamLab Planets",
    kind: "Experience class (Urasenke instructor)",
    kimono: "No",
    english: "Yes",
    time: "Shown on the listing",
    price: "By date on Klook",
    booking: "Klook time slot",
    book: { label: "Check on Klook →", href: tokyoMatchaTeaCeremonyExpert.url, klook: true },
  },
];

const tokyoPriceRows = [
  { venue: "Chazen Ginza or Asakusa", session: "About 45 minutes: lecture, stone-mill grinding, demonstration, sweet, whisk your own", price: "¥3,500 shared; ¥5,000 private (2+ guests)", note: "Tax included; Japanese or English; hourly 10:00–17:00" },
  { venue: "Chazen Asakusa, with kimono", session: "About 2 hours for two guests, dressing at a kimono shop first; kimono back by 17:30", price: "¥8,000 shared (6 and under ¥7,000); ¥9,000 private", note: "Tax included; the Ginza kimono plan is paused" },
  { venue: "Chikusuian Harajuku", session: "About 80 minutes, lesson with an instructor, two bowls and a seasonal sweet, up to 6 guests", price: "¥5,720", note: "Tax included; English via the English booking page" },
  { venue: "Chikusuian Harajuku", session: "About 30 minutes, whisk your own bowl (booking); or a 15–20 min bowl served to you (walk-in)", price: "¥3,300 (booked); ¥1,600 (walk-in)", note: "Tax included; ¥3,300 is a limited-time price, usually ¥3,500" },
  { venue: "The Okura Tokyo, Chosho-an (Toranomon)", session: "About 60 minutes, you make the tea; minimum two guests", price: "¥5,000 per person", note: "Tax and 15% service included; book 7+ days ahead" },
  { venue: "The Okura Tokyo, Chosho-an", session: "About 30 minutes, matcha and a sweet, no tea-making", price: "¥3,000 per person", note: "Bookings by phone only" },
  { venue: "Imperial Hotel Tokyo, Toko-an (Hibiya)", session: "Tea plan: matcha and a sweet, about 30 minutes for 1–5 guests", price: "¥5,000 per person (hotel guests ¥4,750)", note: "Tax included; no dress code; online until two days before, then by phone" },
  { venue: "Imperial Hotel Tokyo, Toko-an", session: "Tea ceremony experience: explanation, then you make the tea; about 60 minutes for 1–4 guests, up to 8", price: "¥8,000 per person (hotel guests ¥7,600)", note: "Tax included; bring socks, white if you have them" },
  { venue: "Hotel Chinzanso Tokyo (Bunkyo)", session: "About 1 hour, private, price per group", price: "¥90,000 for 1–3; ¥120,000 for 4–6; ¥180,000 for 7–12", note: "Tax and service included; weekdays; book 10+ days ahead; kimono dressing from ¥22,000 extra" },
  { venue: "Maikoya Asakusa / Shinjuku", session: "About 90 minutes with kimono (Asakusa); 45–60 minutes in your own clothes (Shinjuku)", price: "Varies by date", note: "Per-person price shown in the booking calendar, tax included" },
  { venue: "Klook sessions (Asakusa, Shibuya, Meguro, Toyosu)", session: "40 minutes to 1 hr 30 min", price: "Shown on each listing", note: "Prices change by date" },
  { venue: "Hama-rikyu and Rikugien garden tea houses", session: "Matcha (Rikugien: with a fresh sweet), no class", price: "Garden admission ¥300 (65+: ¥150), plus the tea set", note: "Tea-set price is posted at the tea house, not on the park pages" },
];

const tokyoTimeRows = [
  { format: "Short hands-on session — the most common", example: "Chazen, Ginza or Asakusa (45 min); Cha An, Shibuya (40–50 min); Aeru, Meguro (45 min); Maikoya Shinjuku (45–60 min)", time: "40–60 minutes" },
  { format: "Bowl and sweet only", example: "The Okura Tokyo short session; Imperial Hotel Toko-an tea plan; Chikusuian Harajuku matcha plan", time: "About 30 minutes" },
  { format: "Hotel tea room", example: "The Okura Tokyo; Imperial Hotel Toko-an (1–4 guests); Hotel Chinzanso Tokyo", time: "About 60 minutes" },
  { format: "Full lesson with an instructor", example: "Chikusuian Harajuku", time: "About 80 minutes" },
  { format: "Kimono and ceremony", example: "Maikoya Asakusa; table-style session near Senso-ji; matcha and kimono workshop", time: "About 90 minutes" },
  { format: "Kimono shop, then the tea room", example: "Chazen kimono plan, Asakusa (paused at Ginza)", time: "About 2 hours" },
];

// "Is there a free tea ceremony in Tokyo?" Row 1 is the answer; the rest are the cheapest ways in,
// each from the venue's or the park's own page (tokyo-park.or.jp gives no tea-set price).
const freeRows = [
  { place: "Answer: no free class is listed", what: "No Tokyo venue in this guide publishes a free tea ceremony; the cheapest bowl is at a city garden tea house", price: "¥300 garden admission plus the tea set", note: "No booking at the garden tea houses" },
  { place: "Hama-rikyu Gardens, Nakajima no Ochaya", what: "Matcha in the tea house on the pond island, no class", price: "Admission ¥300 (65+: ¥150; elementary age and under free), plus the tea set", note: "9:00–16:45, last order 16:30; closed 29 Dec–1 Jan" },
  { place: "Hama-rikyu Gardens, tea-house guide tour", what: "Volunteer-led tour of the garden tea houses, about 40 minutes; no tea served", price: "Free with garden admission", note: "Thursdays 11:00, 12:00, 13:00, 14:00; first 25, junior-high age and up; socks required inside" },
  { place: "Rikugien, Fukiage-chaya", what: "Matcha set with a sweet, no class", price: "Admission ¥300 (65+: ¥150), plus the tea set", note: "9:00–16:45, last order 16:30; cash or credit card" },
  { place: "Chikusuian Harajuku, walk-in", what: "A bowl and a fresh sweet served to you in the tea room, 15–20 minutes", price: "¥1,600", note: "No booking; Japanese or English" },
  { place: "The Okura Tokyo, short session", what: "Matcha and a seasonal sweet, about 30 minutes, no tea-making", price: "¥3,000", note: "By phone only" },
];

// "What happens at a Japanese tea ceremony?" — Chazen's published 45-minute programme, with the
// etiquette points each venue states. No invented detail.
const flowSteps = [
  "A short talk on tea and the room (Chazen); at Chikusuian the lesson opens with how to bow and how to look at the alcove.",
  "Grinding tea leaves into matcha on a stone mill (Chazen).",
  "The host makes a bowl in front of you, the demonstration, explaining the utensils as they go.",
  "You eat the seasonal sweet first, then drink the matcha, and look at the bowl and utensils (Chikusuian teaches how).",
  "You whisk your own bowl of matcha and drink it.",
];

const mannersPoints = [
  "Shoes come off, so wear socks: Chikusuian asks for white socks (¥300 on site), and the Imperial Hotel asks you to bring socks, white if you have them.",
  "No dress code at Chazen or the Imperial Hotel; Maikoya asks you to avoid hats, ripped jeans and sleeveless tops.",
  "Arrive 10 minutes early: Maikoya Shinjuku admits latecomers only up to 5 minutes after the start.",
  "You need not kneel the whole time: Maikoya says you need not stay in seiza and offers chairs on request, subject to availability.",
];

const steps = [
  {
    title: "Choose the area that fits your day",
    desc: "Asakusa if you want the ceremony in kimono and a walk round Senso-ji afterwards; Ginza for a 45-minute session a minute from Higashi-Ginza Station; Harajuku or Shinjuku between shopping stops; Shibuya or Meguro for a short session between other plans; Toyosu if you are already at teamLab Planets; a hotel tea room for a quieter, more formal room.",
  },
  {
    title: "Book the time slot",
    desc: `Klook sessions and Maikoya are booked by date and time in a calendar, with the price shown for your date. Chazen and Chikusuian take bookings on their own sites at fixed prices. The Imperial Hotel's Toko-an books online until two days before, then by phone; The Okura Tokyo asks for at least 7 days' notice and Hotel Chinzanso Tokyo at least 10. Checked ${CHECKED}.`,
  },
  {
    title: "Check seating and any restrictions",
    desc: "Traditional seating is seiza, kneeling on tatami. The table-style Asakusa session seats you at tables, and Maikoya provides chairs on request, subject to availability. Some kimono sessions advise against attendance during pregnancy, so read the listing.",
  },
  {
    title: "Plan the kimono return",
    desc: `Maikoya Asakusa keeps the kimono with you until 18:00 the same day, so a morning or early-afternoon slot leaves time to walk Asakusa in it. If your session has no kimono, a separate Asakusa rental shop sets its own return time. Checked ${CHECKED}.`,
  },
];

const faqItems = [
  {
    q: "How much is a tea ceremony in Tokyo?",
    a: `¥3,500 to ¥5,720 per person for a 45- to 80-minute class at the Tokyo venues that publish a price: ¥3,500 for about 45 minutes at Chazen in Ginza or Asakusa (¥5,000 private), ¥5,000 for about 60 minutes at The Okura Tokyo (two guests minimum) and ¥5,720 for about 80 minutes at Chikusuian in Harajuku. The Imperial Hotel's Toko-an charges ¥8,000 for about 60 minutes. With a kimono, Chazen Asakusa charges ¥8,000 for about 2 hours. Maikoya and the Klook sessions price by date, and Hotel Chinzanso Tokyo charges per group, from ¥90,000. Checked ${CHECKED}.`,
  },
  {
    q: "Where can you do a tea ceremony in Tokyo?",
    a: `In Asakusa (Maikoya with a kimono, Chazen by Kaminarimon), Ginza (Chazen, 1 minute from Higashi-Ginza Station), Harajuku (Chikusuian, 1 minute from Harajuku Station), Shinjuku (Maikoya, in English), Shibuya, Meguro and Toyosu, or in the hotel tea rooms of The Okura Tokyo, the Imperial Hotel and Hotel Chinzanso Tokyo. 8 of the 10 places compared here run sessions in English. For a first visit, Maikoya Asakusa includes the kimono and runs the session in English. Checked ${CHECKED}.`,
  },
  {
    q: "Is there a free tea ceremony in Tokyo?",
    a: `No venue in this guide publishes a free tea ceremony. The cheapest bowl is at the garden tea houses of Hama-rikyu and Rikugien, for the ¥300 garden admission plus the tea set, 9:00 to 16:45 with no booking; Chikusuian in Harajuku serves a walk-in bowl for ¥1,600. Hama-rikyu also runs a free volunteer tour of its tea houses on Thursdays at 11:00, 12:00, 13:00 and 14:00 (about 40 minutes, no tea served). Checked ${CHECKED}.`,
  },
  {
    q: "Do you need to book a tea ceremony in Tokyo?",
    a: `Yes, for every class: Klook and Maikoya sell time slots by date, Chazen and Chikusuian take bookings on their own sites, the Imperial Hotel books online until two days before, The Okura Tokyo asks for 7 days' notice and Hotel Chinzanso Tokyo 10 days. Only a served bowl needs no booking: Chikusuian's ¥1,600 walk-in plan and the garden tea houses at Hama-rikyu and Rikugien (9:00 to 16:45). Checked ${CHECKED}.`,
  },
  {
    q: "Should I do the tea ceremony in Tokyo or Kyoto?",
    a: "Kyoto if it is already on your route, because the tea rooms sit in the old streets of Gion and near Kinkaku-ji. Tokyo if it is not, or if you have only an afternoon: Asakusa offers the same kimono-and-ceremony format, and Ginza and Shibuya have sessions of 40 to 50 minutes.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tea-ceremony-japan") } });

function KimonoRentalCtas() {
  return (
    <>
      <KlookLink href={asakusaKimonoYae.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        Asakusa kimono rental (Kimono Yae) →
      </KlookLink>
      <KlookLink href={asakusaKimonoAiwafukuNo1.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        Kimono rental with hair styling (Aiwafuku) →
      </KlookLink>
    </>
  );
}

function LastChecked() {
  return (
    <>
      Last checked: {CHECKED_ISO}. Official pages:{" "}
      <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen Ginza</a>,{" "}
      <a href={CHAZEN_ASAKUSA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen Asakusa</a>,{" "}
      <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian Harajuku</a>,{" "}
      <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya Shinjuku</a>,{" "}
      <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>The Okura Tokyo tea ceremony</a>,{" "}
      <a href={CHINZANSO_URL} target="_blank" rel="noopener" style={linkStyle}>Hotel Chinzanso Tokyo tea ceremony</a>,{" "}
      <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>Imperial Hotel Toko-an booking</a>,{" "}
      <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya Asakusa</a>,{" "}
      <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>Hama-rikyu Gardens</a>,{" "}
      <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>Rikugien</a>.
    </>
  );
}

export default function TeaCeremonyJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tea-ceremony-japan" />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tea-ceremony-japan" />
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
            __html: articleJsonLd({
              route: "/guides/attractions/tea-ceremony-japan",
              headline: TITLE,
              updated,
            }),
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
                { "@type": "ListItem", position: 4, name: "Japanese Tea Ceremony Tokyo", item: "https://www.japan-travel-kit.com/guides/attractions/tea-ceremony-japan" },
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
          <span className={styles.breadCurrent}>Japanese Tea Ceremony Tokyo</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Japanese Tea Ceremony Tokyo 2026: <br />10 Places &amp; Prices
          </h1>
          <p className={styles.heroSubtitle}>
            Ten places for a Japanese tea ceremony in Tokyo — beginner classes in Asakusa, Ginza, Harajuku,
            Shinjuku, Shibuya, Meguro and Toyosu and two hotel tea rooms — with how long each takes, what it
            costs and which include a kimono or an English host.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "10 places compared", "Official prices"].map((t) => (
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

        {/* The answer */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A Japanese tea ceremony in Tokyo costs ¥3,500 to ¥5,720 per person for a 45- to 80-minute class at
            the venues that publish a price: ¥3,500 for about 45 minutes at Chazen, ¥5,000 for about 60 minutes at
            The Okura Tokyo and ¥5,720 for about 80 minutes at Chikusuian; a bowl without a class starts at
            ¥1,600 (Chikusuian walk-in), or ¥300 garden admission plus the tea set at Hama-rikyu. With a kimono
            it takes about 90 minutes to 2 hours (Chazen Asakusa ¥8,000), and 8 of the 10 places compared below
            run sessions in English, every class booked ahead. Checked {CHECKED} on each venue&apos;s own site.
          </p>
        </section>

        <KlookTripPrep
          label="Book before you go"
          heading="What should you book before a tea ceremony in Tokyo?"
          intro="The ceremony itself, a kimono if your session has none, a guided walk for the rest of the day, and data to find an upper-floor tea room on time. Klook prices change by date, so open a listing for the figure on yours."
          items={teaCeremonyTokyoBookBefore}
        />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Where in Tokyo</p>
                <p className={styles.verdictStatValue}>Asakusa, Ginza, Shinjuku, Harajuku, Shibuya, 2 hotels</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Length</p>
                <p className={styles.verdictStatValue}>45–60 min; 80–90 with a lesson or kimono</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price</p>
                <p className={styles.verdictStatValue}>¥3,500–¥5,720; ¥8,000 with kimono (Chazen)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>First time</p>
                <p className={styles.verdictStatValue}>Maikoya Asakusa, kimono included</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> no background is needed. Asakusa is the place for a ceremony in kimono,
              Ginza, Shibuya or Meguro for a short one, Harajuku for a full lesson, and a hotel tea room for a
              quieter room. The two things to check
              before booking are the seating, because much of it is <em>seiza</em>, kneeling, and any pregnancy
              restrictions the listing gives.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaTableKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check the Asakusa ceremony at tables →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* The 10 places */}
        <section className={styles.comparisonSection} id="tokyo-places">
          <span className={styles.sectionLabel}>10 places</span>
          <h2 className={styles.sectionTitle}>Where can you do a tea ceremony in Tokyo?</h2>
          <p className={styles.bodyText}>
            In a beginner class in Asakusa, Ginza, Harajuku, Shinjuku, Shibuya, Meguro or Toyosu, or in the
            traditional tea rooms of The Okura Tokyo and Hotel Chinzanso, booked ahead. If it is your first, book
            Maikoya Asakusa: it includes the kimono, runs in English and allows free cancellation up to 24 hours
            ahead on Klook. The table runs from the cheapest published price to the places that price by date.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "Place", "Tea room or class", "Kimono", "English", "How long", "Price guide", "How to book", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kimono}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.english}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.book.klook ? (
                          <KlookLink href={row.book.href} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                            {row.book.label}
                          </KlookLink>
                        ) : (
                          <a href={row.book.href} target="_blank" rel="noopener" style={linkStyle}>
                            {row.book.label}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> Yen prices are from each venue&apos;s own page and include tax. Klook rows repeat the
            duration, inclusions and terms each listing states, and no Klook price; &ldquo;Shown on the
            listing&rdquo; means the listing text does not give it, so confirm on the listing for your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the Asakusa kimono ceremony →
            </KlookLink>
            <KlookLink href={shibuyaChaAnTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book Cha An in Shibuya →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            <KimonoRentalCtas />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            Booking a session without a kimono and want to wear one? Rent it first in Asakusa: our{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" style={linkStyle}>Asakusa kimono rental</Link>{" "}
            guide lists the return times, which set how late your tea ceremony slot can be.
          </p>
        </section>

        {/* Free */}
        <section className={styles.comparisonSection} id="tokyo-free">
          <span className={styles.sectionLabel}>Free and cheap</span>
          <h2 className={styles.sectionTitle}>Is there a free tea ceremony in Tokyo?</h2>
          <p className={styles.bodyText}>
            No free class is published by any venue here; the cheapest bowl is at the Hama-rikyu or Rikugien
            garden tea house, for the ¥300 garden admission plus the tea set, with no booking. Hama-rikyu&apos;s
            free Thursday tea-house tour shows you the buildings, not the ceremony.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Place", "What you get", "Cost", "Hours and rules"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {freeRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO}. Official pages:{" "}
            <a href={HAMARIKYU_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>Hama-rikyu Gardens (admission, guide tours)</a>,{" "}
            <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>Nakajima no Ochaya</a>,{" "}
            <a href={RIKUGIEN_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>Rikugien (admission)</a>,{" "}
            <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>Fukiage-chaya</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian Harajuku</a>,{" "}
            <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>The Okura Tokyo</a>. The parks do not
            publish the tea-set price; it is posted at each tea house.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoCasualTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              A 45-minute class in Meguro instead →
            </KlookLink>
          </div>
        </section>

        {/* Tokyo price */}
        <section className={styles.comparisonSection} id="tokyo-price">
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How much is a tea ceremony in Tokyo?</h2>
          <p className={styles.bodyText}>
            ¥3,500 to ¥5,720 per person: ¥3,500 for a shared 45-minute session at Chazen in Ginza or Asakusa,
            ¥5,000 for about 60 minutes at The Okura Tokyo and ¥5,720 for an 80-minute lesson at Chikusuian in
            Harajuku. The Imperial Hotel&apos;s Toko-an is ¥5,000 for a bowl and sweet and ¥8,000 to make the tea
            yourself. A kimono plan is ¥8,000 at Chazen Asakusa; Hotel Chinzanso prices per private group, from
            ¥90,000, and Maikoya and the Klook sessions price by date.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Venue", "Session", "Price", "Note", "Checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoPriceRows.map((row) => (
                    <tr key={row.venue + row.session}>
                      <td className={styles.tdProvider}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.session}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED_SHORT}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> Klook prices are shown on each listing, not here.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              See the Asakusa price for your date →
            </KlookLink>
            <KlookLink href={tokyoCasualTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              See the 45-minute Meguro session →
            </KlookLink>
          </div>
        </section>

        {/* Booking */}
        <section className={styles.bodySection} id="tokyo-booking">
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do you need to book a tea ceremony in Tokyo?</h2>
          <p className={styles.bodyText}>
            Yes, every tea ceremony class in Tokyo is booked ahead: Klook and Maikoya sell time slots by date,
            Chazen and Chikusuian take bookings on their own sites, the Imperial Hotel&apos;s Toko-an books online
            until two days before (then by phone), The Okura Tokyo needs 7 days&apos; notice and
            Hotel Chinzanso Tokyo 10 days. Only a served bowl takes no booking: Chikusuian&apos;s ¥1,600 walk-in
            plan, and the garden tea houses at Hama-rikyu and Rikugien, open 9:00 to 16:45 (last order 16:30).
            Checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Chazen starts a session every hour from 10:00 to 17:00 and charges 50% from 7 days before a shared
            booking (100% the day before). The Okura Tokyo runs its 60-minute session on Tuesdays, Thursdays and
            Saturdays at 12:00, 13:30 and 15:00, so a week-long trip has three possible days. The Klook classes
            sell slots by date, with the price for your date shown before you pay.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check dates for the Asakusa kimono ceremony →
            </KlookLink>
            <KlookLink href={tokyoCasualTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check dates for the Meguro session →
            </KlookLink>
          </div>
        </section>

        {/* Kimono */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kimono</span>
          <h2 className={styles.sectionTitle}>What should you wear to a Japanese tea ceremony?</h2>
          <p className={styles.bodyText}>
            Your own clothes and clean socks, because shoes come off on tatami; a kimono is optional. Chazen sets
            no dress code, Chikusuian in Harajuku asks for white socks and sells a pair for ¥300 if you forget, and
            Chazen Asakusa&apos;s kimono plan (¥8,000, about 2 hours, paused at Ginza) dresses you at a kimono shop
            first. Checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            To wear one with the ceremony in a single booking, choose an Asakusa session that includes it. At Maikoya Asakusa your booked time is the start of dressing, the
            ceremony begins about 30 minutes later, the visit takes about 90 minutes, and the kimono stays with
            you until 18:00; guests must be 7 or older. Checked {CHECKED} on{" "}
            <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>mai-ko.com</a>.
          </p>
          <p className={styles.bodyText}>
            For Harajuku, Shinjuku, Shibuya, Meguro or a hotel tea room, none of which includes a kimono in the
            plans above, rent one first: our{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" style={linkStyle}>Asakusa kimono rental</Link>{" "}
            guide compares return times, which decide how late a ceremony slot can be, and the wider{" "}
            <Link href="/guides/attractions/kimono-rental-japan" style={linkStyle}>kimono rental in Japan</Link> guide
            shows which city is best for kimono rental, from Kyoto to Kamakura and Kanazawa. Maikoya&apos;s etiquette guide asks everyone to wear socks and to avoid hats, ripped
            jeans and sleeveless tops.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoMatchaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Matcha and kimono workshop →
            </KlookLink>
            <KimonoRentalCtas />
          </div>
        </section>

        {/* Duration */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Time</span>
          <h2 className={styles.sectionTitle}>How long is a Japanese tea ceremony?</h2>
          <p className={styles.bodyText}>
            40 to 60 minutes for the ceremony alone, and about 90 minutes with a kimono, because dressing takes the
            first half hour. The shortest in Tokyo is Cha An in Shibuya at 40 to 50 minutes.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Format", "Where in Tokyo", "How long", "Checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoTimeRows.map((row) => (
                    <tr key={row.format}>
                      <td className={styles.tdProvider}>{row.format}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.example}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED_SHORT}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shibuyaChaAnTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              40–50 minutes at Cha An, Shibuya →
            </KlookLink>
            <KlookLink href={tokyoMatchaTeaCeremonyExpert.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Urasenke instructor in Toyosu →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Same day in Tokyo"
          heading="What should you book for the same day in Tokyo?"
          intro="A Tokyo tea ceremony fills 40 minutes to an hour and a half, so the rest of the day is yours. These are the bookings that fit around it."
          items={teaCeremonyTokyoSameDayPrep}
        />

        {/* What happens */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What happens at a Japanese tea ceremony?</h2>
          <p className={styles.bodyText}>
            The host prepares a bowl of matcha, powdered green tea whisked to a froth, and you are served it with a
            seasonal sweet; at most visitor sessions you then whisk your own. The Japanese tea ceremony —{" "}
            <strong>chanoyu</strong>, or <strong>sado</strong>, &ldquo;the way of tea&rdquo; — is a practice of
            hospitality and seasonal beauty refined over centuries, and the visitor sessions in Tokyo are made for
            beginners. A typical 45-minute session at Chazen runs in this order:
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {flowSteps.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText}>
            It takes about 45 minutes at Chazen, 60 at The Okura Tokyo and the Imperial Hotel, and 80 for
            Chikusuian&apos;s full lesson. The manners each venue asks for:
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {mannersPoints.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO}. Official pages:{" "}
            <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen (programme)</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian (timetable)</a>,{" "}
            <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>Imperial Hotel Toko-an</a>,{" "}
            <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya Shinjuku</a>.
          </p>
          <p className={styles.bodyText}>
            This guide covers the ceremony itself: where, how long and how to book. For the tea, meaning Uji,
            Wazuka and grinding matcha on a stone mill, see our{" "}
            <Link href="/guides/attractions/japan-matcha-experiences" style={linkStyle}>matcha experiences guide</Link>;
            to make food rather than tea, a{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" style={linkStyle}>Tokyo cooking class for beginners</Link>{" "}
            teaches sushi in about 1.5 hours. For the rest of the city, see{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={linkStyle}>things to do in Tokyo</Link>.
          </p>
        </section>

        {/* Steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How do you book a tea ceremony in Tokyo?</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the Asakusa kimono ceremony on Klook →
            </KlookLink>
            <KlookLink href={asakusaTableKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the Asakusa ceremony at tables →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
          </div>
        </section>

        {/* Good to know */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Good to know</span>
          <h2 className={styles.sectionTitle}>Do you have to kneel at a tea ceremony?</h2>
          <p className={styles.bodyText}>
            No, not at every session. The traditional posture is seiza, kneeling on tatami, but Maikoya says you
            need not stay in it and offers chairs on request, subject to availability, and the table-style session
            near Senso-ji seats you at tables. Ask when you book. Some sessions that include a kimono advise
            against attendance during pregnancy. Checked {CHECKED}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Families</span>
          <h2 className={styles.sectionTitle}>Can children join a tea ceremony in Tokyo?</h2>
          <p className={styles.bodyText}>
            Yes, but check the minimum age on the listing: Maikoya Asakusa takes guests aged 7 and up. Hotel
            Chinzanso prices per group of up to 12, so a family books the room rather than seats. Checked{" "}
            {CHECKED}.
          </p>
        </section>

        {/* Kyoto, one section */}
        <section className={styles.bodySection} id="tokyo-or-kyoto">
          <span className={styles.sectionLabel}>Kyoto</span>
          <h2 className={styles.sectionTitle}>Doing the tea ceremony in Kyoto instead?</h2>
          <p className={styles.bodyText}>
            Book it in Kyoto if Kyoto is already on your route: the tea rooms sit in Gion, near Kiyomizu and
            Kinkaku-ji, in the streets you came to walk, and the Gion sessions on Klook include a kimono or seat
            you on chairs. The Kyoto tea rooms, their prices (¥3,300 to ¥7,000 for a shared ceremony in Kyoto city,
            ¥1,500 for a bowl of tea in Uji) and which include a kimono are compared in our{" "}
            <Link href="/guides/attractions/kyoto-tea-ceremony" style={linkStyle}>Kyoto tea ceremony price</Link> guide;
            this page stays with Tokyo.
            Pair it with a{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental" style={linkStyle}>Kyoto kimono rental</Link>, a{" "}
            <Link href="/guides/attractions/gion-night-walking-tour" style={linkStyle}>Gion night walking tour</Link>{" "}
            in the evening, or see the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>Kyoto 3 day itinerary</Link> and{" "}
            <Link href="/guides/attractions/things-to-do-kyoto" style={linkStyle}>best things to do in Kyoto</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoGionKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Gion kimono ceremony →
            </KlookLink>
            <KlookLink href={kyotoGionChairTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Gion ceremony on chairs →
            </KlookLink>
            <KlookLink href={TEA_CEREMONY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto tea ceremony near Kinkaku-ji →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygKyotoTeaCeremonies} />
          </div>
        </section>

        <KlookTripPrep
          label="Same day in Kyoto"
          heading="What should you book for the same day in Kyoto?"
          intro="A ceremony fills an hour or two, so the rest of a Kyoto day is yours to plan. These are the bookings that fit around it."
          items={teaCeremonySameDayPrep}
        />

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

        <KlookTourPicks
          heading="The Rest of a Kyoto Day"
          intro="If the ceremony is in Kyoto, it slots into a bigger day rather than filling one. Open a listing for the current price on your date."
          tours={[kyotoHighlightBusTour, kyotoNaraArashiyamaTour]}
        />

        <GygCompare
          slug="tea-ceremony-japan"
          heading="Tea Ceremonies on GetYourGuide"
          intro="A tea room seats a handful of people at a time, so these are among the first things to go in a busy week — and the venue matters more than the platform. GetYourGuide splits its listings by city, with the Japan-wide one worth using if your trip does not pass through Tokyo or Kyoto. The seating and pregnancy questions above apply whichever counter you book through."
          listings={[gygTokyoTeaCeremonies, gygKyotoTeaCeremonies, gygJapanTeaCeremonies]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/attractions/asakusa-kimono-rental" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4" />
                  <path d="M6 21V8l2-5M18 21V8l-2-5" />
                  <path d="M6 14h12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Asakusa Kimono Rental (2026): Return Times, Hair Sets and Where to Photograph</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-matcha-experiences" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
                  <path d="M17 11h2a2 2 0 0 1 0 4h-2" />
                  <path d="M6 6c0-1 1-1.5 1-2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Matcha Experiences in Japan (2026): Uji, Kyoto and Tokyo Tea Houses Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-cooking-class" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12h16" />
                  <path d="M5 12a7 7 0 0 1 14 0" />
                  <path d="M6 16h12l-1 4H7z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Cooking Class (2026): Sushi &amp; Ramen Making — What to Expect</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kimono-rental-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4" />
                  <path d="M12 7v14" />
                  <path d="M8 3L5 9v8a2 2 0 0 0 2 2M16 3l3 6v8a2 2 0 0 1-2 2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kimono Rental in Japan 2026: Prices, Best Cities &amp; How Far Ahead to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-kimono-rental" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4 4 4-3 3v11H7V10L4 7z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Kimono Rental (2026): Which Area, What&apos;s Included, When to Return</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-maiko-dinner" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Maiko Dinner (2026): Types, Gion Rules &amp; Booking</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nara-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book a tea ceremony in Tokyo</h2>
            <p className={styles.ctaBannerDesc}>
              45 to 90 minutes and ¥3,500 to ¥5,720 in Asakusa, Ginza, Shinjuku, Harajuku or a hotel tea room.
              Check the seating and the kimono return time when you book.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={asakusaKimonoTeaCeremony.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Check the Asakusa kimono tea ceremony →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygJapanTeaCeremonies} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
