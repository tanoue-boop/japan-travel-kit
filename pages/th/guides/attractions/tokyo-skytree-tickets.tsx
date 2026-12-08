import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygTokyoSkytree } from "../../../../lib/gyg-links";
import {
  skytreeTicket,
  skytreeFastTicket,
  skytreeAquariumCombo,
  fujiHakoneDayTour,
  tokyoSightseeingBusTour,
  skytreeTripPrep,
  skytreeSameDayCards,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import {
  CROWD_HOURS,
  GALLERIA_ADD_ON,
  DEC_SUNSET,
  HOURS_ON_CHECK,
  LOWEST,
  NAOJ_DEC_SUNSET_URL,
  ON_SITE_FEE,
  PEAK,
  SHOULDER,
  SKYTREE_CONGESTION_URL,
  SKYTREE_FAQ_URL,
  SKYTREE_PRICES_CHECKED,
  SKYTREE_TIMELINE_URL,
  SKYTREE_WEB_TICKET_URL,
  WEEKDAY,
  WEEKDAY_LOW,
  WEEKEND,
  yen,
} from "../../../../lib/skytree-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English guide (/guides/attractions/tokyo-skytree-tickets) block for block as of
// 2026-11-01, re-synced 2026-11-10 (answer-first opening, question headings, hours and
// cancellation table, three FAQs). Every figure comes from that page, lib/attraction-prices.ts
// or lib/skytree-prices.ts.

// R02 (19 Nov 2026): re-synced with the English rewrite — answer-first paragraph, weekday /
// weekend / on-the-day price table, 350 vs 450 table, Skytree vs Shibuya Sky vs Tokyo Tower
// table with official URLs, five FAQs in FAQPage and the rest under "more questions".

// R05 (29 Nov 2026): re-synced with the English rewrite — real weekday / weekend prices from the
// official web-ticket calendar (lib/skytree-prices.ts) instead of "from", the Dec 2026 – Jan 2027
// date-band table, the Fast Skytree Ticket section and Klook's "Fast Ticket" (350 m + 450 m)
// button, the official crowd-forecast table, Skytree vs Tokyo Tower prices, the rickshaw
// same-day card and the 29 Nov hours (9:00–22:00, last 21:00, sunset 16:27). Tokyo Tower
// re-read 29 Nov 2026.

const ROUTE = "/th/guides/attractions/tokyo-skytree-tickets";
// 45 characters; keeps the check-i18n term "ตั๋ว Tokyo Skytree".
// 35 by check-meta-length's count; "2026" stays in the H1 only.
// R01 (8 Dec 2026): "which ticket to buy", as on the English page; H1 now renders TITLE.
const TITLE = "ตั๋ว Tokyo Skytree ราคา 350/450 ซื้อที่ไหน";
const DESC =
  "ราคาตั๋ว Tokyo Skytree 350ม. ¥2,200/¥2,800 คอมโบ+450ม. ¥3,400/¥4,000 หน้างาน +¥500 ควรซื้อแบบไหน";

const P = PRICES.tokyoSkytree;
const CHECKED = dateLabel(P.checked, "th");
const PRICES_CHECKED = dateLabel(SKYTREE_PRICES_CHECKED, "th");

const SKYTREE_TICKET_URL = "https://en.tokyo-skytree.jp/ticket/";
const SKYTREE_HOURS_URL = "https://en.tokyo-skytree.jp/open-hours/day_hours/";
const TOKYO_TOWER_FEE_URL = "https://www.tokyotower.co.jp/fee/";
const SHIBUYA_SKY_CHECKED = dateLabel(PRICES.shibuyaSky.checked, "th");

const TICKET_URL = klookFor(skytreeTicket.url, "th");
const FAST_TICKET_URL = klookFor(skytreeFastTicket.url, "th");
const GYG_SLUG = "th-tokyo-skytree-tickets";

const plusFee = (n: number) => yen(n + ON_SITE_FEE);

const tripPrepItems = [
  withKlookLocale(skytreeTripPrep[0], "th", {
    label: "โรงแรมย่านอุเอโนะ / อาซากุสะ",
    ctaLabel: "ดูโรงแรมย่านอุเอโนะและอาซากุสะบน Klook →",
    why: "อยู่ฝั่งแม่น้ำสุมิดะเดียวกับ Tokyo Skytree อุเอโนะอยู่บนสายยามาโนเตะ จากนั้นสายกินซ่าวิ่งไปถึงอาซากุสะ และโอชิอาเกะอยู่ถัดไปอีกสองสถานีบนสายอาซากุสะ หลังชมวิวรอบค่ำจึงไม่ต้องนั่งรถไฟข้ามเมืองเพื่อกลับโรงแรม",
  }),
  withKlookLocale(skytreeTripPrep[1], "th", {
    label: "เช่ากิโมโน Kimono Yae ที่อาซากุสะ",
    ctaLabel: "ดูร้านเช่ากิโมโนที่อาซากุสะ →",
    why: "กิจกรรมช่วงกลางวันในทริปเดียวกัน ห่างไปสองสถานี ร้านอยู่ข้างประตูคามินาริมง และหน้าสินค้าระบุให้คืนชุดภายใน 17:30 จึงจัดไว้ก่อนขึ้น Skytree รอบเย็นได้พอดีโดยเวลาไม่ทับซ้อนกัน",
  }),
  withKlookLocale(skytreeTripPrep[2], "th", {
    label: "รถบัส Hop-on hop-off โตเกียว (Skyhop Bus)",
    ctaLabel: "ดูตั๋วรถบัสหลังคาเปิด →",
    why: "ตั๋วรถบัสหลังคาเปิดแบบขึ้นลงได้ไม่จำกัด ที่มีเส้นทางผ่านอาซากุสะ เหมาะซื้อถ้าวันนั้นมีทั้งวัดเซ็นโซจิและหอ แทนที่จะแวะจุดเดียวแล้วจ่ายค่ารถไฟใต้ดินทุกช่วง",
  }),
  withKlookLocale(skytreeTripPrep[3], "th", {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดูตั๋วรถไฟใต้ดิน →",
    why: "โอชิอาเกะเป็นสถานีรถไฟใต้ดินของสายฮันโซมงและสายโทเออาซากุสะ ตั๋ว Metro และ Toei แบบ 24, 48 หรือ 72 ชั่วโมงจึงใช้เดินทางไป Tokyo Skytree ได้ รวมถึงสองสถานีไปวัดเซ็นโซจิหลังจากนั้นด้วย",
  }),
];

// P01 (14 Nov 2026): the same-day cards under the main CTA, as on the English page — an Asakusa
// guided walk (6.5%), an Asakusa kimono rental (6.5%) and the Tokyo Subway Ticket (5%). The pass
// reuses the label below; the Around-the-tower block drops it so it is not listed twice.
// R02 (19 Nov 2026): fourth card, the Asakusa–Odaiba Tokyo Mizube Line cruise, as in lib/klook-links.ts.
// R05 (29 Nov 2026): fifth card (index 4), the Asakusa rickshaw. Translated by index, then rendered
// in the English order: kimono, rickshaw, subway pass, walking tour, cruise.
const sameDayCardsByIndex: KlookSameDayCard[] = [
  withKlookLocale(skytreeSameDayCards[0], "th", {"kind":"ทัวร์","label":"ทัวร์เดินเที่ยวอาซากุสะและวัดเซ็นโซจิครึ่งวัน","ctaLabel":"ดูทัวร์เดินอาซากุสะ →","why":"เดินชมคามินาริมง ถนนนากามิเสะ และวัดเซ็นโซจิกับไกด์ภาษาอังกฤษ อยู่ห่างจาก Tokyo Skytree สองสถานีบนสายอาซากุสะ"}),
  withKlookLocale(skytreeSameDayCards[1], "th", {"kind":"กิโมโน","label":"เช่ากิโมโนพร้อมทำผม (Aiwafuku อาซากุสะ สาขา 1)","ctaLabel":"ดูร้านเช่ากิโมโนอาซากุสะ →","why":"เช่า 6 ชั่วโมงรวมทำผม ร้านอยู่ที่อาซากุสะ ห่างจาก Tokyo Skytree สองสถานี"}),
  { ...withKlookLocale(skytreeSameDayCards[2], "th"), label: tripPrepItems[3].label, ctaLabel: tripPrepItems[3].ctaLabel, kind: "พาส", why: "โอชิอาเกะอยู่บนสายฮันโซมงและโทเออาซากุสะ ตั๋ว 24/48/72 ชั่วโมงจึงใช้เดินทางไปได้ทั้ง Tokyo Skytree และอาซากุสะ" },
  withKlookLocale(skytreeSameDayCards[3], "th", {
    kind: "ล่องเรือ",
    label: "ล่องเรืออาซากุสะ–โอไดบะ สาย Tokyo Mizube Line",
    ctaLabel: "ดูเรือล่องแม่น้ำสุมิดะ →",
    why: "ออกจากอาซากุสะบริเวณริมแม่น้ำฝั่งตรงข้ามหอ แล่นไปตามแม่น้ำสุมิดะจนถึงโอไดบะ เป็นเส้นทางเที่ยวต่อหลังขึ้นจุดชมวิว",
  }),
  withKlookLocale(skytreeSameDayCards[4], "th", {
    kind: "ทัวร์",
    label: "นั่งรถลากอาซากุสะ (Ebisuya)",
    ctaLabel: "ดูรถลากอาซากุสะ →",
    why: "นั่งรถลากจากประตูคามินาริมงผ่านวัดเซ็นโซจิ 30 นาทีถึง 2 ชั่วโมง ห่างจาก Tokyo Skytree สองสถานีบนสายอาซากุสะ",
  }),
  withKlookLocale(skytreeSameDayCards[5], "th", {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่น (Klook)",
    ctaLabel: "ดู eSIM ญี่ปุ่นบน Klook →",
    why: "ตั๋ว Tokyo Skytree เป็นอีตั๋วที่ระบุเวลาเข้า มีเน็ตตั้งแต่สนามบินก็เปิด QR โค้ด แผนที่ไปโอชิอาเกะ และเช็กสภาพอากาศบนมือถือได้",
  }),
];
// R01 (8 Dec 2026): the eSIM card (index 5) closes the block, as on the English page.
const sameDayCards = [1, 4, 2, 0, 3, 5].map((i) => sameDayCardsByIndex[i]);

const SKYTREE_CANCEL_URL = "https://en.tokyo-skytree.jp/ticket/cancel/";

// R01 (8 Dec 2026): ticket types side by side, the same rows as the English page.
const ticketTypeRows = [
  {
    ticket: "สรุป: Tembo Deck (350 ม.) ออนไลน์ วันธรรมดา",
    price: `${yen(WEEKDAY.deck)} (บางวัน ${yen(WEEKDAY_LOW.deck)})`,
    slot: "ระบุวันและเวลาเข้าตอนจอง",
    cancel: "เปลี่ยนไม่ได้ ยกเลิกฟรีถึง 31 วันก่อน เสีย 20% ตั้งแต่ 30 วันก่อน",
    bestFor: "มาครั้งแรกเกือบทุกคน: วิว 360° ในราคาต่ำสุด",
  },
  {
    ticket: "คอมโบ: Tembo Deck + Tembo Galleria (350 ม. + 450 ม.) ออนไลน์",
    price: `วันธรรมดา ${yen(WEEKDAY.combo)} / เสาร์–อาทิตย์ ${yen(WEEKEND.combo)}`,
    slot: "ระบุวันและเวลาเข้า",
    cancel: "กฎทางการเดียวกัน",
    bestFor: "อยากขึ้นสูงสุด 450 ม. เพิ่มแค่ +¥1,200 (ซื้อเพิ่มวันนั้น +¥1,400)",
  },
  {
    ticket: "ตั๋ววันนั้น (เคาน์เตอร์ชั้น 4 / เครื่องขายตั๋ว)",
    price: `ราคาออนไลน์ + ¥500 (350 ม. ${plusFee(WEEKDAY.deck)} / ${plusFee(WEEKEND.deck)})`,
    slot: "เฉพาะรอบที่เหลือในวันนั้น อาจต้องต่อคิว",
    cancel: "ใช้เข้าทันที",
    bestFor: "ตัดสินใจหน้างานในวันฟ้าใส",
  },
  {
    ticket: "Fast Skytree Ticket (เข้าก่อน)",
    price: "ไม่มีขาย",
    slot: "—",
    cancel: "—",
    bestFor: "เลิกขายแล้ว คำถามที่พบบ่อยทางการระบุว่าไม่มีการเข้าก่อน",
  },
  {
    ticket: "อีตั๋วจากตัวแทนขาย (Klook ฯลฯ)",
    price: "ดูที่หน้าสินค้า",
    slot: "เลือกวันและเวลาตอนชำระเงิน (เหมือนทางการ)",
    cancel: "ตามเงื่อนไขของผู้ขาย ไม่ใช่กฎ 31 วันของทางการ",
    bestFor: "หน้าชำระเงินภาษาไทยและบัตรต่างประเทศ",
  },
];
const aroundTowerItems = tripPrepItems.filter((item) => !sameDayCards.some((card) => card.url === item.url));

const tourPicks = [
  withKlookLocale(skytreeAquariumCombo, "th", {
    title: "ตั๋วคอมโบ Tokyo Skytree + Sumida Aquarium",
    desc: "ตั๋วรวมจุดชมวิวกับพิพิธภัณฑ์สัตว์น้ำในคอมเพล็กซ์ Solamachi ที่ฐานหอ",
  }),
  withKlookLocale(tokyoSightseeingBusTour, "th", {
    title: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    desc: "ทัวร์พร้อมไกด์ที่พาเที่ยวรอบสวนพระราชวังอิมพีเรียล อาซากุสะ และ Tokyo Skytree พร้อมออดิโอไกด์หลายภาษา",
  }),
  withKlookLocale(fujiHakoneDayTour, "th", {
    title: "ทัวร์ 1 วัน ภูเขาไฟฟูจิ＋ฮาโกเน่",
    desc: "สถานีที่ 5 ของภูเขาไฟฟูจิ คู่กับเขตภูเขาไฟฮาโกเน่และทะเลสาบอาชิ เป็นทริปไปกลับหนึ่งวันจากโตเกียว",
  }),
];

const NOT_SOLD = "ไม่ขายแยก";

// R05: real weekday / weekend figures from the official web-ticket calendar, as on the English page.
const priceRows = [
  {
    ticket: "สรุป: คอมโบ (350 ม. + 450 ม.) ออนไลน์ ผู้ใหญ่",
    weekday: `${yen(WEEKDAY.combo)} (บางวัน ${yen(WEEKDAY_LOW.combo)})`,
    weekend: yen(WEEKEND.combo),
    sameDay: `วันธรรมดา ${plusFee(WEEKDAY.combo)} / วันหยุด ${plusFee(WEEKEND.combo)}`,
  },
  {
    ticket: "Tembo Deck (350 ม.) — ผู้ใหญ่ (15 ปีขึ้นไป)",
    weekday: `${yen(WEEKDAY.deck)} (บางวัน ${yen(WEEKDAY_LOW.deck)})`,
    weekend: yen(WEEKEND.deck),
    sameDay: `วันธรรมดา ${plusFee(WEEKDAY.deck)} / วันหยุด ${plusFee(WEEKEND.deck)}`,
  },
  {
    ticket: "Tembo Deck (350 ม.) — เด็ก (6–14 ปี)",
    weekday: `${yen(WEEKDAY.deckChild)} (${yen(WEEKDAY_LOW.deckChild)})`,
    weekend: yen(WEEKEND.deckChild),
    sameDay: `${plusFee(WEEKDAY.deckChild)} / ${plusFee(WEEKEND.deckChild)}`,
  },
  {
    ticket: "คอมโบ 350 ม. + 450 ม. — เด็ก (6–14 ปี)",
    weekday: `${yen(WEEKDAY.comboChild)} (${yen(WEEKDAY_LOW.comboChild)})`,
    weekend: yen(WEEKEND.comboChild),
    sameDay: `${plusFee(WEEKDAY.comboChild)} / ${plusFee(WEEKEND.comboChild)}`,
  },
  {
    ticket: "วันพีค (26 ธ.ค. – 3 ม.ค., 9–10 ม.ค.) — ผู้ใหญ่",
    weekday: `${yen(PEAK.deck)} (350 ม.) / ${yen(PEAK.combo)} (คอมโบ)`,
    weekend: `${yen(PEAK.deck)} / ${yen(PEAK.combo)}`,
    sameDay: `${plusFee(PEAK.deck)} / ${plusFee(PEAK.combo)}`,
  },
  { ticket: "Tembo Galleria (450 ม.) เพิ่มที่หน้างาน — ผู้ใหญ่", weekday: NOT_SOLD, weekend: NOT_SOLD, sameDay: `${yen(GALLERIA_ADD_ON.adult)} (ไม่มีค่าธรรมเนียม)` },
  { ticket: "Tembo Galleria (450 ม.) เพิ่มที่หน้างาน — เด็ก", weekday: NOT_SOLD, weekend: NOT_SOLD, sameDay: `${yen(GALLERIA_ADD_ON.child)} (ไม่มีค่าธรรมเนียม)` },
  { ticket: "อายุไม่เกิน 5 ปี", weekday: "ฟรี", weekend: "ฟรี", sameDay: "ฟรี" },
];

// Date bands, 29 Nov 2026 – 31 Jan 2027, official web-ticket calendar read 29 Nov 2026.
const dateRows = [
  { dates: "สรุป: วันธรรมดาถูกที่สุด", deck: `${yen(WEEKDAY_LOW.deck)}–${yen(WEEKDAY.deck)}`, combo: `${yen(WEEKDAY_LOW.combo)}–${yen(WEEKDAY.combo)}` },
  { dates: "วันธรรมดาส่วนใหญ่ (จันทร์–ศุกร์)", deck: yen(WEEKDAY.deck), combo: yen(WEEKDAY.combo) },
  { dates: "9 และ 16 ธ.ค., 7 และ 12 ม.ค.", deck: yen(WEEKDAY_LOW.deck), combo: yen(WEEKDAY_LOW.combo) },
  { dates: "เสาร์ อาทิตย์ 25 ธ.ค. และ 11 ม.ค.", deck: yen(WEEKEND.deck), combo: yen(WEEKEND.combo) },
  { dates: "23–24 ธ.ค., 4–6 ม.ค.", deck: yen(SHOULDER.deck), combo: yen(SHOULDER.combo) },
  { dates: "26 ธ.ค. – 3 ม.ค., 9–10 ม.ค.", deck: yen(PEAK.deck), combo: yen(PEAK.combo) },
  { dates: "กุมภาพันธ์ 2027 (3 ก.พ. ถูกที่สุด วันศุกร์และวันหยุดแพงกว่า)", deck: `${yen(LOWEST.deck)}–${yen(WEEKEND.deck)}`, combo: `${yen(LOWEST.combo)}–${yen(WEEKEND.combo)}` },
];

const floorRows = [
  { item: "สรุป", deck: "เพียงพอสำหรับชมวิว", galleria: "คุ้มถ้าความสูงคือเป้าหมาย ให้ซื้อเป็นคอมโบ" },
  { item: "ความสูง", deck: "ชั้น 340, 345 และ 350", galleria: "ชั้น 445 และ 450 จุดสูงสุด 451.2 ม. (Sorakara Point)" },
  { item: "วิธีขึ้น", deck: "รวมอยู่ในตั๋วทุกใบ", galleria: "ขึ้น Tembo Shuttle จากชั้น 350 ต้องมีตั๋ว Tembo Deck ก่อน" },
  {
    item: "ราคาผู้ใหญ่ (ออนไลน์)",
    deck: `วันธรรมดา ${yen(WEEKDAY.deck)} / วันหยุด ${yen(WEEKEND.deck)}`,
    galleria: `+${yen(WEEKDAY.combo - WEEKDAY.deck)} ในคอมโบ (${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)}) หรือ +${yen(GALLERIA_ADD_ON.adult)} เมื่อเพิ่มในวันเข้าชม`,
  },
  { item: "วิว", deck: "จุดชมวิวกระจกรอบทิศ 360 องศาเหนือโตเกียว", galleria: "ทางเดินกระจกลาดเอียงจาก 445 ม. ขึ้นไปถึง 450 ม. กลับเข้าซ้ำไม่ได้" },
  { item: "ความหนาแน่นและการขายหมด", deck: "คนมากที่สุดช่วง 17:00–19:00 ทุกวัน ตามหน้าคาดการณ์ทางการ", galleria: "การขายเพิ่มในวันนั้นอาจหยุดชั่วคราวเมื่อคนเต็ม คอมโบรับประกันสิทธิ์เข้าไว้แล้ว" },
  { item: "ค่าธรรมเนียมในวันเข้าชม", deck: `+${yen(ON_SITE_FEE)} ต่อใบ ที่เคาน์เตอร์และเครื่องขายตั๋ว`, galleria: "ตั๋วเพิ่มไม่มีค่าธรรมเนียม" },
];

// R05: Skytree vs Tokyo Tower, price for price. Tokyo Tower from tokyotower.co.jp/fee/, read
// 29 Nov 2026 (Main Deck ¥1,500, Top Deck Tour ¥3,300 web / ¥3,500 counter), as on the English page.
const vsTowerRows = [
  { item: "สรุป", skytree: `สูงกว่า แพงกว่า ${yen(WEEKDAY.deck - 1500)} ในวันธรรมดา`, tower: "ถูกกว่า เปิดดึกกว่า ไม่ต้องจอง" },
  { item: "จุดชมวิวชั้นล่าง ผู้ใหญ่", skytree: `วันธรรมดา ${yen(WEEKDAY.deck)} / วันหยุด ${yen(WEEKEND.deck)} (350 ม.)`, tower: "Main Deck ¥1,500 (150 ม.) ทุกวัน" },
  { item: "ทั้งสองชั้น ผู้ใหญ่", skytree: `${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)} (350 ม. + 450 ม.)`, tower: "Top Deck Tour ¥3,300 บนเว็บ / ¥3,500 ที่เคาน์เตอร์ (150 ม. + 250 ม.)" },
  { item: "ซื้อในวันเข้าชม", skytree: `+${yen(ON_SITE_FEE)} ต่อใบ`, tower: "Main Deck ราคาเท่าเดิม Top Deck +¥200 ที่เคาน์เตอร์" },
  { item: "เด็ก", skytree: `${yen(WEEKDAY.deckChild)} / ${yen(WEEKEND.deckChild)} (6–14 ปี) อายุไม่เกิน 5 ปีฟรี`, tower: "มัธยมปลาย ¥1,200 ประถมและมัธยมต้น ¥900 ¥600 ตั้งแต่อายุ 4 ปี" },
  { item: "รับเข้าครั้งสุดท้าย", skytree: `${HOURS_ON_CHECK.last} (29 พ.ย. 2026 กำหนดเป็นรายวัน)`, tower: "Main Deck 22:30, Top Deck Tour 22:15" },
];

const towerRows = [
  {
    deck: "สรุป",
    price: "Skytree สำหรับความสูง Shibuya Sky สำหรับพระอาทิตย์ตกแบบกลางแจ้ง Tokyo Tower ถูกที่สุดและเปิดดึกที่สุด",
    hours: "",
    sunset: "",
  },
  {
    deck: "Tokyo Skytree (350 ม. / 450 ม.)",
    price: `${yen(WEEKDAY.deck)} / ${yen(WEEKEND.deck)} (350 ม. วันธรรมดา / วันหยุด) ${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)} (350 ม. + 450 ม.) +¥500 ในวันเข้าชม`,
    hours: `${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close} รับเข้าครั้งสุดท้าย ${HOURS_ON_CHECK.last} (29 พ.ย. 2026 เปลี่ยนตามวัน)`,
    sunset: `ในอาคารหลังกระจก พระอาทิตย์ตก ${HOURS_ON_CHECK.sunset} วันที่ 29 พ.ย. 2026`,
  },
  {
    deck: "SHIBUYA SKY (ดาดฟ้า 229 ม.)",
    price: `${PRICES.shibuyaSky.adult} ออนไลน์ (ก่อน / ตั้งแต่ 15:00)`,
    hours: "10:00–22:30 เข้าครั้งสุดท้าย 21:20",
    sunset: "กลางแจ้ง รอบพระอาทิตย์ตกอยู่ในช่วงราคาที่สูงกว่า",
  },
  {
    deck: "Tokyo Tower (150 ม. / 250 ม.)",
    price: "Main Deck ¥1,500 Top Deck Tour ¥3,300 บนเว็บ / ¥3,500 ที่เคาน์เตอร์",
    hours: "Main Deck 9:00–23:00 เข้าครั้งสุดท้าย 22:30",
    sunset: "จุดชมวิวในอาคาร เปิดดึกที่สุดในสามแห่ง",
  },
];

// Same rows as the English guide's visitRows (hours and crowd rows re-read 29 Nov 2026).
const visitRows = [
  { item: "เวลาเปิด (29 พ.ย. 2026)", detail: "9:00–22:00 (ขยายเวลาเปิด) รับเข้าครั้งสุดท้าย 21:00 ส่วนวันที่ 10 และ 19 พ.ย. เปิด 10:00–22:00 เวลาเปิดกำหนดเป็นรายวันและ \"อาจเปลี่ยนแปลงโดยไม่แจ้งล่วงหน้า\" รับเข้าครั้งสุดท้ายหนึ่งชั่วโมงก่อนปิดเสมอ" },
  { item: "เปลี่ยนวันหรือเวลา", detail: "ทำไม่ได้ ต้องยกเลิกแล้วซื้อใหม่ การเปลี่ยนระหว่างคอมโบกับตั๋ว Tembo Deck ก็เช่นกัน" },
  { item: "ค่ายกเลิก (ตั๋วออนไลน์ทางการ)", detail: "0% ถึง 31 วันก่อนเข้าชม 20% ตั้งแต่ 30 วันก่อนจนถึงเวลาเข้า 100% หลังเวลาเข้า ยกเลิกภายใน 59 นาทีหลังซื้อไม่มีค่าธรรมเนียม" },
  { item: "ซื้อในวันเข้าชม", detail: "เคาน์เตอร์ชั้น 4 และเครื่องขายตั๋ว บวก ¥500 ต่อใบ รอบเวลาที่ซื้อได้ \"ขึ้นอยู่กับแต่ละวัน\" และอาจต้องต่อคิว" },
  { item: "Tembo Galleria (450 ม.)", detail: "445–450 ม. จุดสูงสุด 451.2 ม. (Sorakara Point) ขึ้นด้วย Tembo Shuttle จากชั้น 350 การขายเพิ่มในวันนั้นอาจหยุดชั่วคราวเมื่อคนเต็ม" },
  { item: "ช่วงที่คนน้อยและคนมาก", detail: "คนน้อยที่สุดช่วง 21:00 และช่วง 10:00 ของวันอังคารถึงพฤหัสบดี คนมากที่สุดช่วง 17:00–19:00 ทุกวัน และวันเสาร์–อาทิตย์คนมากตั้งแต่ 11:00 ตามหน้าคาดการณ์ความหนาแน่นทางการ (29 พ.ย. 2026)" },
  { item: "สถานีใกล้ที่สุด", detail: "สถานี Tokyo Skytree (สาย Tobu Skytree) และสถานีโอชิอาเกะ (สายฮันโซมง ฯลฯ) จากอาซากุสะราว 5 นาที จากสถานีโตเกียวราว 20 นาที" },
];

const whoFor = [
  {
    title: "ชั้น 350 อย่างเดียวก็พอ ถ้า…",
    desc: `หากต้องการชมวิวเป็นหลัก ไม่จำเป็นต้องขึ้นชั้น 450 ชั้น 350 คือจุดชมวิวหลักที่มี 3 ชั้น และมองเห็นที่ราบคันโตทั้งผืนอยู่แล้ว ตั๋วผู้ใหญ่ที่จองออนไลน์ราคา ${yen(WEEKDAY.deck)} ในวันธรรมดาส่วนใหญ่ และ ${yen(WEEKEND.deck)} ในวันเสาร์–อาทิตย์`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h-6l3-7z" />
        <line x1="12" y1="9" x2="12" y2="21" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </svg>
    ),
  },
  {
    title: "เพิ่มชั้น 450 ถ้า…",
    desc: `คุณต้องการขึ้นไปยังจุดที่สูงที่สุด ชั้น 450 คือ Tembo Galleria ทางเดินกระจกลาดเอียงที่วนขึ้นไปถึงจุดสูงสุดที่เข้าถึงได้ของหอ คอมโบออนไลน์ราคา ${yen(WEEKDAY.combo)} ในวันธรรมดา และ ${yen(WEEKEND.combo)} ในวันเสาร์–อาทิตย์ ถ้าซื้อเพิ่มในวันเข้าชม จะต้องจ่ายเพิ่มจากตั๋ว 350 ม. อีก ¥1,400`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l8-16 8 16" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
  {
    title: "เลือกรอบค่ำ ถ้า…",
    desc: "คุณอยากชมวิวยามค่ำคืนมากกว่าวิวเส้นขอบฟ้าไกล ๆ วันที่ 29 พ.ย. 2026 จุดชมวิวเปิดถึง 22:00 และรับเข้าครั้งสุดท้าย 21:00 และหน้าคาดการณ์ความหนาแน่นทางการให้ช่วง 21:00 ของวันธรรมดาเป็นช่วงที่คนน้อยที่สุดของวัน",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "ก่อนจอง ให้เลือกว่าจะซื้อตั๋ว 350 ม. หรือตั๋วคอมโบ",
    desc: `ชั้น 450 ในคอมโบออนไลน์แพงกว่าตั๋ว 350 ม. เพียง ¥1,200 (วันธรรมดา ${yen(WEEKDAY.combo)} เทียบกับ ${yen(WEEKDAY.deck)}) น้อยกว่า ¥1,400 ที่ต้องจ่ายเมื่อเพิ่มในวันเข้าชมบนตั๋วชั้น 350 ถ้ามีโอกาสที่คุณจะอยากขึ้นทางเดินกระจก ให้ซื้อคอมโบตั้งแต่แรก`,
  },
  {
    title: "จองตั๋วแบบระบุวันทางออนไลน์",
    desc: `เว็บไซต์ตั๋วออนไลน์ทางการกำหนดราคาเป็นรายวัน: ${yen(WEEKDAY.deck)} / ${yen(WEEKDAY.combo)} ในวันธรรมดาส่วนใหญ่ ${yen(WEEKEND.deck)} / ${yen(WEEKEND.combo)} ในวันเสาร์–อาทิตย์ และ ${yen(PEAK.deck)} / ${yen(PEAK.combo)} ช่วงปีใหม่ ซื้อในวันเข้าชมที่เคาน์เตอร์ชั้น 4 หรือเครื่องขายตั๋วจะบวกค่าธรรมเนียม ¥500 ต่อตั๋วหนึ่งใบ ซึ่งเป็นเหตุผลที่ชัดที่สุดของการจองล่วงหน้า วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
  {
    title: "ถ้าใช้บัตรชำระเงินที่ออกในต่างประเทศ ให้ซื้อผ่านตัวแทนจำหน่าย",
    desc: "Klook ขายตั๋วระบุเวลาเข้าชมแบบเดียวกัน พร้อมหน้าชำระเงินภาษาไทยและ e-ticket ช่วยหลีกเลี่ยงปัญหาการชำระเงินด้วยบัตรและอุปสรรคด้านภาษาที่นักท่องเที่ยวหลายคนพบเมื่อใช้เว็บไซต์ของสถานที่ท่องเที่ยวในญี่ปุ่น และหน้าสินค้าเดียวกันก็มีคอมโบชั้น 450 ด้วย",
  },
  {
    title: "เช็กเวลาเปิดของวันที่คุณไป ไม่ใช่เวลาเปิดทั่วไป",
    desc: `Skytree ประกาศเวลาเปิดเป็นรายวัน และระบุชัดว่า "เวลาเปิดอาจเปลี่ยนแปลงโดยไม่แจ้งล่วงหน้า" โดยรับเข้าครั้งสุดท้ายหนึ่งชั่วโมงก่อนปิด วันที่ 29 พ.ย. 2026 จุดชมวิวเปิด ${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close} (ขยายเวลาเปิด) และรับเข้าครั้งสุดท้าย ${HOURS_ON_CHECK.last}`,
  },
];

// The five questions in FAQPage (task-jtk-20261129-R05), as on the English page. The older
// answers stay on the page under "คำถามเพิ่มเติม" but are not in the structured data.
const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว Tokyo Skytree ปี 2026 ราคาเท่าไร?",
    a: `ตั๋ว Tokyo Skytree ผู้ใหญ่ที่จองออนไลน์ราคา ${yen(WEEKDAY.deck)} สำหรับ Tembo Deck (350 ม.) และ ${yen(WEEKDAY.combo)} สำหรับคอมโบ Tembo Deck + Tembo Galleria (450 ม.) ในวันธรรมดาส่วนใหญ่ และ ${yen(WEEKEND.deck)} / ${yen(WEEKEND.combo)} ในวันเสาร์–อาทิตย์ ตามปฏิทินตั๋วออนไลน์ทางการของเดือนธันวาคม 2026 และมกราคม 2027 วันธรรมดาบางวันราคา ${yen(WEEKDAY_LOW.deck)} / ${yen(WEEKDAY_LOW.combo)} และช่วง 26 ธ.ค. – 3 ม.ค. ราคา ${yen(PEAK.deck)} / ${yen(PEAK.combo)} เด็กอายุ 6–14 ปีจ่ายครึ่งราคา อายุไม่เกิน 5 ปีเข้าฟรี ซื้อในวันเข้าชมที่หอจะบวก ¥500 ต่อใบ วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
  {
    q: "Tembo Galleria 450 ม. คุ้มไหม?",
    a: `คุ้มถ้าความสูงคือเหตุผลที่คุณขึ้นไป ชั้นนี้เพิ่มทางเดินกระจกลาดเอียงที่ 445–450 ม. จุดสูงสุด 451.2 ม. โดยแพงกว่า Tembo Deck อย่างเดียว ¥1,200 ในคอมโบออนไลน์ (ผู้ใหญ่วันธรรมดา ${yen(WEEKDAY.combo)} เทียบกับ ${yen(WEEKDAY.deck)}) ถ้าต้องการชมวิวเป็นหลัก จุดชมวิว 350 ม. ก็เพียงพอแล้ว ถ้ายังลังเล ให้ซื้อคอมโบ เพราะเพิ่ม 450 ม. ในวันเข้าชมราคา ¥1,400 และเว็บไซต์ทางการแจ้งว่าการขายนั้นอาจหยุดชั่วคราวเมื่อคนเต็ม วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
  {
    q: "ควรซื้อตั๋ว Tokyo Skytree ออนไลน์หรือที่หน้างาน?",
    a: `ออนไลน์ ซื้อในวันเข้าชมที่เคาน์เตอร์ชั้น 4 หรือเครื่องขายตั๋วจะบวกค่าธรรมเนียม ¥500 ต่อใบ ครอบครัวสี่คนคือ ¥2,000 และเว็บไซต์ทางการระบุว่ารอบเวลาที่ซื้อได้ในวันนั้นขึ้นอยู่กับแต่ละวัน ตั๋วระบุวันและเวลาที่จองออนไลน์ไม่ต้องเสียค่าธรรมเนียมและไม่ต้องต่อคิวที่เคาน์เตอร์ ข้อควรรู้เรื่องการเปลี่ยน: ตั๋วทางการเปลี่ยนไม่ได้ ทำได้เพียงยกเลิก ยกเลิกฟรีถึง 31 วันก่อนเข้าชม และเสีย 20% ตั้งแต่ 30 วันก่อน วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
  {
    q: "เดือนธันวาคมไป Tokyo Skytree ดูพระอาทิตย์ตกกี่โมงดี?",
    a: `รอบเข้า 15:30–16:00 ในวันธรรมดา พระอาทิตย์ตกที่โตเกียวคือ ${DEC_SUNSET.early} ในวันที่ 1–13 ธ.ค. ${DEC_SUNSET.mid} ในวันที่ 20 และ ${DEC_SUNSET.late} ในวันที่ 31 (หอดูดาวแห่งชาติญี่ปุ่น) หน้าคาดการณ์ความหนาแน่นทางการให้ช่วง 17:00–19:00 เป็นช่วงที่คนมากที่สุดทุกวัน และวันศุกร์–อาทิตย์คนมากตั้งแต่ 16:00 ช่วงที่คนน้อยที่สุดคือ 21:00 และช่วง 10:00 ของวันอังคารถึงพฤหัสบดี วันที่ 8 ธ.ค. 2026 จุดชมวิวเปิด 10:00–22:00 รับเข้าครั้งสุดท้าย 21:00 เวลาเปิดกำหนดเป็นรายวัน จึงควรเช็กของวันที่คุณไป`,
  },
  {
    q: "มี Fast Skytree Ticket หรือตั๋วเข้าก่อนไหม?",
    a: `ไม่มี คำถามที่พบบ่อยบนเว็บไซต์ทางการระบุว่า "We do not offer priority admission" (ไม่มีบริการเข้าชมก่อน) และหน้าประวัติทางการระบุว่า Fast Skytree Ticket ที่เริ่มขายให้นักท่องเที่ยวต่างชาติเมื่อ 19 กุมภาพันธ์ 2015 ปัจจุบันไม่เปิดขายแล้ว Klook ยังมีตั๋ว 350 ม. + 450 ม. ที่ใช้ชื่อ "Fast Ticket" อยู่ ให้ถือว่าเป็นตั๋วคอมโบธรรมดา วิธีไม่ต้องต่อคิวคือจองตั๋วระบุเวลาทางออนไลน์ ซึ่งไม่ต้องต่อคิวซื้อตั๋วที่ชั้น 4 และไม่เสียค่าธรรมเนียม ¥500 วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
];

const moreQuestions: FaqItem[] = [
  {
    q: "Tokyo Skytree หรือ Shibuya Sky?",
    a: `เลือก Skytree ถ้าต้องการความสูงและระยะการมองเห็น จุดชมวิว 350 ม. และ 450 ม. อยู่ในอาคารหลังกระจก ผู้ใหญ่วันธรรมดา ${yen(WEEKDAY.deck)} เลือก SHIBUYA SKY ถ้าต้องการดาดฟ้ากลางแจ้งสูง 229 ม. เหนือแยกชิบูยะตอนพระอาทิตย์ตก ราคาออนไลน์ ${PRICES.shibuyaSky.adult} ตามเวลาเข้า หากต้องเลือกเพียงแห่งเดียวสำหรับการเที่ยวครั้งแรกในวันที่อากาศแจ่มใส Skytree ให้วิวพาโนรามาที่กว้างกว่า ส่วนภาพวิวที่ผู้คนจดจำได้คือ Shibuya Sky ราคา Skytree ตรวจสอบ ${PRICES_CHECKED} ราคา Shibuya Sky ตรวจสอบ ${SHIBUYA_SKY_CHECKED}`,
  },
  {
    q: "Tokyo Skytree แพงกว่า Tokyo Tower ไหม?",
    a: `แพงกว่า Main Deck (150 ม.) ของ Tokyo Tower ราคา ¥1,500 สำหรับผู้ใหญ่ทุกวัน ส่วน Tembo Deck (350 ม.) ของ Skytree ราคาออนไลน์ ${yen(WEEKDAY.deck)} ในวันธรรมดาส่วนใหญ่ และ ${yen(WEEKEND.deck)} ในวันเสาร์–อาทิตย์ ถ้าขึ้นทั้งสองชั้น Top Deck Tour ของ Tokyo Tower ราคา ¥3,300 บนเว็บ และคอมโบของ Skytree ราคา ${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)} วันที่ตรวจสอบ ${PRICES_CHECKED}`,
  },
  {
    q: "ชั้น 350 กับชั้น 450 ต่างกันอย่างไร?",
    a: "Tembo Deck อยู่ที่ความสูง 350 ม. เป็นจุดชมวิวหลักที่มี 3 ชั้น และเป็นชั้นที่ตั๋วทุกใบรวมไว้ ชั้น 450 คือ Tembo Galleria ทางเดินผนังกระจกลาดเอียงที่วนขึ้นไปถึงจุดสูงสุดที่เข้าถึงได้ของหอ ชั้น 450 ซื้อตั๋วขึ้นเฉพาะส่วนนี้ไม่ได้ ต้องมีตั๋วชั้น 350 ก่อน ไม่ว่าจะซื้อเป็นคอมโบออนไลน์ หรือเพิ่มที่เครื่องขายตั๋วหน้างานในราคา ¥1,400 (ผู้ใหญ่)",
  },
  {
    q: "ซื้อตั๋วชั้น 450 ออนไลน์ได้ไหม?",
    a: `ซื้อเป็นตั๋วเดี่ยวไม่ได้ เว็บไซต์ทางการขายชั้น 450 เฉพาะในตั๋วคอมโบ ถ้าคุณมาพร้อมตั๋วชั้น 350 แล้วเปลี่ยนใจ ให้เพิ่มชั้น 450 ที่เครื่องขายตั๋วหน้างานในราคา ¥1,400 (ผู้ใหญ่) หรือ ¥700 (เด็ก 6–14 ปี) การซื้อคอมโบออนไลน์ถูกกว่า คือผู้ใหญ่วันธรรมดา ${yen(WEEKDAY.combo)} เทียบกับ ${yen(WEEKDAY.deck)} บวก ¥1,400 เมื่อแยกซื้อสองครั้ง วันที่ตรวจสอบ ${CHECKED}`,
  },
  {
    q: "Tokyo Skytree เปิดกี่โมง?",
    a: `เวลาเปิดของ Skytree กำหนดเป็นรายวัน ไม่ได้ตายตัวตลอดปี และเว็บไซต์ทางการระบุว่า "เวลาเปิดอาจเปลี่ยนแปลงโดยไม่แจ้งล่วงหน้า" และรับเข้าครั้งสุดท้ายหนึ่งชั่วโมงก่อนปิด วันที่ 29 พ.ย. 2026 จุดชมวิวเปิด 9:00–22:00 (ขยายเวลาเปิด) และรับเข้าครั้งสุดท้าย 21:00 ควรเช็กปฏิทินของวันที่คุณไปก่อนวางแผนช่วงเย็นไว้ที่นี่ วันที่ตรวจสอบ ${CHECKED}`,
  },
  {
    q: "มองเห็นภูเขาไฟฟูจิจาก Tokyo Skytree ไหม?",
    a: "ในวันที่ท้องฟ้าแจ่มใสสามารถมองเห็นได้ และด้วยความสูงของ Skytree จึงมีโอกาสมองเห็นได้มากที่สุดในบรรดาจุดชมวิวในเมือง ทัศนวิสัยขึ้นอยู่กับสภาพอากาศทั้งหมด และมักดีกว่าในเดือนที่อากาศเย็นและแห้ง รวมถึงช่วงเช้า แต่ไม่มีอะไรรับประกันได้ในวันที่คุณไป ซึ่งควรจำไว้ก่อนซื้อตั๋วคอมโบเพื่อวิวฟูจิโดยเฉพาะ",
  },
  {
    q: "ไป Tokyo Skytree อย่างไร?",
    a: "หอตั้งอยู่ติดกับสถานี Tokyo Skytree ของสาย Tobu Skytree และสถานีโอชิอาเกะ ซึ่งมีรถไฟใต้ดินโตเกียวเมโทรสายฮันโซมง สายโทเออาซากุสะ และสายเคเซโอชิอาเกะ โอชิอาเกะอยู่ในขอบเขตของ Tokyo Subway Ticket ถ้าคุณถือบัตรนั้นอยู่แล้ว การเดินทางมาที่นี่จึงไม่มีค่าใช้จ่ายเพิ่ม อาซากุสะอยู่ห่างไปสองสถานีบนสายอาซากุสะ จัดสองที่นี้ไว้ในบ่ายเดียวกันได้ง่าย",
  },
  {
    q: "เปลี่ยนวันหรือเวลาของตั๋ว Tokyo Skytree ได้ไหม?",
    a: `ไม่ได้ เว็บไซต์ทางการระบุว่าตั๋วที่ซื้อแล้วเปลี่ยนไม่ได้ ถ้าจะเปลี่ยนวัน เวลา หรือประเภทตั๋ว ต้องยกเลิกแล้วซื้อใหม่ ตั๋วจากร้านออนไลน์ทางการยกเลิกฟรีถึง 31 วันก่อนเข้าชม เสีย 20% ตั้งแต่ 30 วันก่อนจนถึงเวลาเข้า และยกเลิกไม่ได้หลังเวลาเข้า ยกเลิกภายใน 59 นาทีหลังซื้อไม่มีค่าธรรมเนียม ตั๋วที่ซื้อผ่านบริษัททัวร์หรือตัวแทนจำหน่ายเป็นไปตามเงื่อนไขของผู้ขายนั้น วันที่ตรวจสอบ ${CHECKED}`,
  },
  {
    q: "ตั๋วเด็กของ Tokyo Skytree ใช้กับเด็กอายุเท่าไร?",
    a: `ราคาเด็กใช้กับอายุ 6–14 ปี (นักเรียนมัธยมต้นลงมา) ผู้ที่อายุ 15 ปีขึ้นไป รวมถึงนักเรียนมัธยมปลาย ใช้ราคาผู้ใหญ่ เด็กอายุไม่เกิน 5 ปีเข้าฟรี วันที่ตรวจสอบ ${CHECKED}`,
  },
  {
    q: "Tembo Galleria (450 ม.) ขายหมดในวันนั้นได้ไหม?",
    a: `อาจหยุดขายชั่วคราวได้ ตั๋วเพิ่ม Tembo Galleria ขายที่เครื่องขายตั๋วภายใน Tembo Deck ในวันเข้าชม และเว็บไซต์ทางการแจ้งว่าอาจต้องหยุดขายเพราะจำกัดจำนวนคน ตั๋วคอมโบที่ซื้อออนไลน์รวมสิทธิ์ขึ้น 450 ม. ไว้ในรอบเวลาที่จองแล้ว วันที่ตรวจสอบ ${CHECKED}`,
  },
];

const CROWD_DAYS = ["จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา. / วันหยุด"];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว Tokyo Skytree" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoSkytreePage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "th");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG.th,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>ราคาวันธรรมดาและวันหยุดจากปฏิทินราคาทางการ จุดชมวิว 350 ม. เทียบกับ Tembo Galleria 450 ม. สิ่งที่เกิดขึ้นกับ Fast Skytree Ticket และช่วงเวลาที่หน้าคาดการณ์ความหนาแน่นทางการระบุว่าคนมากที่สุด</p>
          <div className={styles.heroBadges}>
            {["ราคาตามวันจากเว็บไซต์ทางการ", "350 ม. vs 450 ม.", "คาดการณ์ความหนาแน่น"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* R01 (8 Dec 2026): the answer in the first body paragraph, ahead of the boxes */}
        <p className={styles.bodyText}>ตั๋ว Tokyo Skytree ที่จองออนไลน์แบบระบุวันและเวลา ผู้ใหญ่ (อายุ 15 ปีขึ้นไป รวมนักเรียนมัธยมปลาย) จ่าย {yen(WEEKDAY.deck)} ในวันธรรมดาและ {yen(WEEKEND.deck)} ในวันเสาร์–อาทิตย์สำหรับ Tembo Deck (350 ม.) และ {yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)} สำหรับคอมโบ Tembo Deck + Tembo Galleria (450 ม.) ส่วนเด็กอายุ 6–14 ปี (ประถมและมัธยมต้น) จ่ายครึ่งราคา คือ {yen(WEEKDAY.deckChild)} / {yen(WEEKEND.deckChild)} และคอมโบ {yen(WEEKDAY.comboChild)} / {yen(WEEKEND.comboChild)} ตามปฏิทินตั๋วออนไลน์ทางการ (ตรวจสอบ {PRICES_CHECKED}) ถ้าซื้อในวันเข้าชมที่หอจะบวก ¥500 ต่อใบ และ Fast Skytree Ticket เลิกขายแล้ว ตั๋วที่เหมาะกับคนส่วนใหญ่คือ Tembo Deck 350 ม. จองออนไลน์สำหรับวันธรรมดา ส่วนคอมโบเลือกเมื่อการขึ้นไปยืนที่ 450 ม. คือเป้าหมายเท่านั้น</p>

        {/* R01: the ticket-type comparison, bottom line first */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เลือกตั๋ว</span>
          <h2 className={styles.sectionTitle}>ควรซื้อตั๋ว Tokyo Skytree แบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>Tembo Deck (350 ม.) จองออนไลน์สำหรับวันธรรมดา ผู้ใหญ่ {yen(WEEKDAY.deck)} เหมาะกับคนส่วนใหญ่ ตัวเลือกอื่นแพงกว่าหรือไม่ได้ให้อะไรเพิ่มจากตั๋วออนไลน์ทางการ</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตั๋ว", "ราคาผู้ใหญ่ (ทางการ)", "วันและเวลา", "เปลี่ยน / ยกเลิก", "เหมาะกับ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketTypeRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.slot}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">ปฏิทินตั๋วออนไลน์ทางการ</a>,{" "}
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>,{" "}
            <a href={SKYTREE_CANCEL_URL} target="_blank" rel="noopener">{SKYTREE_CANCEL_URL}</a>,{" "}
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a> ราคา &ldquo;เริ่มต้น ¥1,800 / เริ่มต้น ¥3,000&rdquo; บนหน้าตั๋วคือวันที่ถูกที่สุดในปฏิทิน (เฉพาะ 3 ก.พ. 2027) ส่วนวันธรรมดาในเดือนธันวาคมราคา {yen(WEEKDAY_LOW.deck)}–{yen(WEEKDAY.deck)}
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปสั้น</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 ม. ผู้ใหญ่ วันธรรมดา / วันหยุด</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.deck)} / {yen(WEEKEND.deck)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คอมโบ 350 + 450 ม.</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ซื้อในวันเข้าชม</p>
                <p className={styles.verdictStatValue}>+¥500 ต่อใบ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ตั๋วเข้าก่อน / Fast Ticket</p>
                <p className={styles.verdictStatValue}>ไม่มีให้บริการ</p>
              </div>
            </div>
            <p className={styles.verdictText}><strong>สรุป:</strong> จองตั๋วแบบระบุวันทางออนไลน์ เพราะ Tokyo Skytree เก็บค่าธรรมเนียม ¥500 ต่อใบเมื่อซื้อที่เคาน์เตอร์ในวันเข้าชม การจองล่วงหน้าจึงถูกกว่าตามจำนวนเงินที่ประกาศไว้ ไม่ใช่เรื่องดวง ถ้ามีโอกาสที่คุณจะอยากขึ้นทางเดินกระจกชั้น 450 ให้ซื้อคอมโบตั้งแต่แรก เพราะไปเพิ่มที่หน้างานภายหลังต้องจ่าย ¥1,400 แทนที่จะเป็น ¥1,200 ราคาจากปฏิทินราคาทางการ ตรวจสอบ {PRICES_CHECKED}</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                เช็กตั๋ว Tokyo Skytree บน Klook →
              </KlookLink>
              <KlookLink href={FAST_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ตั๋ว 350 ม. + 450 ม. ชื่อ &ldquo;Fast Ticket&rdquo; บน Klook →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>

        {/* R05: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTAs; the
            20% eSIM card follows. */}
        <KlookSameDayCards heading="ไป Skytree แล้วควรจองกิจกรรมอะไรเพิ่มในวันเดียวกัน?" cards={sameDayCards} />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Tokyo Skytree รวมอะไรบ้าง?</h2>
          <p className={styles.bodyText}>
            หน้านี้อธิบายประเภทตั๋ว ราคา และวิธีจองตั๋ว Tokyo Skytree ถ้ายังเลือกไม่ได้ว่าจะไปจุดชมวิวแห่งไหน{" "}
            <Link href="/th/guides/attractions/tokyo-observation-decks">บทความเปรียบเทียบจุดชมวิวในโตเกียว</Link>{" "}
            เปรียบเทียบ Skytree กับ Shibuya Sky, Tokyo Tower และจุดชมวิวฟรีที่ศาลาว่าการ Tokyo Skytree มีจุดชมวิวสองระดับความสูง โดยมีตั๋วให้เลือกตามระดับความสูง <strong>ระดับ 350 ม.</strong> คือ Tembo Deck
            จุดชมวิวที่มี 3 ชั้น และเป็นชั้นที่ตั๋วทุกใบรวมไว้ <strong>ระดับ 450 ม.</strong> คือ Tembo Galleria
            ทางเดินผนังกระจกลาดเอียงที่วนขึ้นไปถึงจุดสูงสุดที่เข้าถึงได้ของหอ และซื้อตั๋วขึ้นเฉพาะส่วนนี้ไม่ได้
          </p>
          <p className={styles.bodyText}>
            ความสับสนส่วนใหญ่เกิดจากการที่จุดชมวิวแบ่งเป็นสองระดับ และราคายังแตกต่างกันตามวิธีซื้อ ไม่ว่าจะซื้อเป็นคอมโบออนไลน์หรือซื้อแยกในวันเข้าชม ส่วนถัดไปเปรียบเทียบสองวิธีซื้อนี้
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Tokyo Skytree ปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>ผู้ใหญ่จ่าย {yen(WEEKDAY.deck)} ในวันธรรมดาส่วนใหญ่ และ {yen(WEEKEND.deck)} ในวันเสาร์–อาทิตย์ สำหรับ Tembo Deck (350 ม.) และ {yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)} สำหรับคอมโบที่รวม Tembo Galleria (450 ม.) เด็กอายุ 6–14 ปีจ่ายครึ่งราคา ซื้อที่หอต้องจ่ายเพิ่ม ¥500 ต่อใบ</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตั๋ว", "ออนไลน์ วันธรรมดา", "ออนไลน์ วันหยุด / วันนักขัตฤกษ์", "ซื้อในวันเข้าชมที่หอ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.weekday}</td>
                      <td className={styles.tdPrice}>{row.weekend}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">เว็บไซต์ตั๋วออนไลน์ทางการ (ปฏิทินราคารายวัน)</a>{" "}
            และ <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>{" "}
            ราคาเป็นของเดือนธันวาคม 2026 – มกราคม 2027 หน้าตั๋วระบุ &ldquo;เริ่มต้น ¥1,800 / เริ่มต้น ¥3,000&rdquo; ซึ่งในปฏิทินที่ตรวจสอบวันที่ 8 ธ.ค. ใช้กับวันที่ 3 ก.พ. 2027 เท่านั้น ค่าธรรมเนียม ¥500 สำหรับการซื้อหน้างานคิดต่อตั๋วหนึ่งใบ ทั้งที่เคาน์เตอร์ชั้น 4 และเครื่องขายตั๋ว ส่วนตั๋วเพิ่ม Tembo Galleria ไม่มีค่าธรรมเนียม
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            ตั๋ว Skytree วันที่คุณไปราคาเท่าไร (ธ.ค. 2026 – ก.พ. 2027)?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>วันธรรมดาถูกที่สุด จุดชมวิว 350 ม. ราคา {yen(WEEKDAY.deck)} ในวันธรรมดาส่วนใหญ่ และ {yen(WEEKDAY_LOW.deck)} ในสี่วัน เทียบกับ {yen(PEAK.deck)} ช่วง 26 ธันวาคมถึง 3 มกราคม</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["วันที่", "Tembo Deck (350 ม.) ผู้ใหญ่", "คอมโบ 350 ม. + 450 ม. ผู้ใหญ่"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateRows.map((row, i) => (
                    <tr key={row.dates} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.deck}</td>
                      <td className={styles.tdPrice}>{row.combo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_WEB_TICKET_URL}</a>{" "}
            ราคาออนไลน์แบบระบุวันและเวลา เด็ก (6–14 ปี) ครึ่งราคาผู้ใหญ่ ตั๋วเดือนกุมภาพันธ์ 2027 เปิดขายหลังวันที่ 29 พ.ย. ณ วันที่ 8 ธ.ค. ราคาตั้งแต่ {yen(LOWEST.deck)} (3 ก.พ.) ถึง {yen(WEEKEND.deck)} (เสาร์–อาทิตย์ และ 11, 23 ก.พ.)
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>ตั๋วแบบไหน</span>
          <h2 className={styles.sectionTitle}>Tembo Galleria 450 ม. คุ้มไหม? (350 vs 450)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>คุ้มเฉพาะเมื่อความสูงคือเป้าหมาย คอมโบแพงกว่า Tembo Deck อย่างเดียว ¥1,200 สำหรับผู้ใหญ่ทุกวัน ({yen(WEEKDAY.combo)} เทียบกับ {yen(WEEKDAY.deck)} ในวันธรรมดา) และพาคุณจาก 350 ม. ขึ้นไปทางเดินกระจกที่ 445–450 ม. จุดสูงสุด 451.2 ม. ถ้ายังลังเล ให้ซื้อคอมโบออนไลน์ เพราะเพิ่ม 450 ม. ในวันนั้นราคา ¥1,400 และเว็บไซต์ทางการแจ้งว่าอาจหยุดขายเมื่อคนเต็ม</p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Tembo Deck (350 ม.)", "Tembo Galleria (450 ม.)"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {floorRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.galleria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginBottom: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>{" "}
            (ตั๋วเพิ่มและหมายเหตุเรื่องจำนวนคน) ปฏิทินตั๋วออนไลน์ทางการ (ราคา) หน้าผังชั้น Tembo Galleria ทางการ (ความสูง การกลับเข้าซ้ำ) และ{" "}
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>{" "}
            (ความหนาแน่น) เว็บไซต์ทางการไม่ได้ระบุระยะเวลาชมของทั้งสองชั้น
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>เลือกตั๋วได้แล้ว?</strong> หน้าสินค้า TOKYO SKYTREE บน Klook มีทั้งตั๋วระบุเวลาเข้าชมและตั๋วคอมโบ 350 ม. ＋450 ม. ให้เลือกในหน้าเดียวกัน ชำระเงินเป็นภาษาไทยและได้ e-ticket ดูราคาและรอบเวลาของวันที่คุณไปได้ในหน้าสินค้า
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋ว TOKYO SKYTREE บน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="รอบ ๆ หอ"
          heading="กิจกรรมที่ควรจองไว้สำหรับวันที่เที่ยวย่านโอชิอาเกะ"
          intro="การขึ้นจุดชมวิวใช้เวลาหนึ่งถึงสองชั่วโมง และมีเพียงตั๋วที่กล่าวถึงข้างต้นเท่านั้นที่ต้องระบุเวลาเข้าชม รายการด้านล่างคือสิ่งที่ควรจองสำหรับช่วงบ่ายที่เหลือของวันนั้น ทั้งหมดอยู่ริมแม่น้ำสุมิดะฝั่งเดียวกับ Tokyo Skytree และจองได้ในบัญชีเดียวกับตั๋ว"
          items={aroundTowerItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วันเข้าชม</span>
          <h2 className={styles.sectionTitle}>ควรซื้อตั๋ว Skytree ออนไลน์หรือที่หน้างาน?</h2>
          <p className={styles.bodyText}>ออนไลน์ ตั๋วเดียวกันซื้อที่หอแพงกว่า ¥500 คือ {plusFee(WEEKDAY.deck)} แทน {yen(WEEKDAY.deck)} สำหรับจุดชมวิว 350 ม. ในวันธรรมดา และเว็บไซต์ทางการระบุว่ารอบเวลาที่ซื้อได้ในวันนั้นขึ้นอยู่กับแต่ละวัน และอาจต้องต่อคิวที่เคาน์เตอร์ชั้น 4 และเครื่องขายตั๋ว ตั๋วเพิ่ม Tembo Galleria ขายที่เครื่องภายใน Tembo Deck โดยไม่มีค่าธรรมเนียม แต่อาจหยุดขายเมื่อ Galleria คนเต็ม</p>
        </section>

        {/* R05: Fast Skytree Ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตั๋วด่วน</span>
          <h2 className={styles.sectionTitle}>ต้องใช้ Fast Skytree Ticket (ตั๋วเข้าก่อน) ไหม?</h2>
          <p className={styles.bodyText}>ไม่ต้อง เพราะไม่มีให้ซื้อแล้ว คำถามที่พบบ่อยบนเว็บไซต์ทางการตอบคำถาม &ldquo;Are priority admission options available?&rdquo; ว่า &ldquo;We do not offer priority admission&rdquo; (ไม่มีบริการเข้าชมก่อน) และหน้าประวัติทางการระบุว่า Fast Skytree Ticket ที่ขายให้นักท่องเที่ยวต่างชาติตั้งแต่ 19 กุมภาพันธ์ 2015 ปัจจุบันไม่เปิดขายแล้ว Klook ยังขายตั๋ว 350 ม. + 450 ม. ภายใต้ชื่อสินค้าเดิม &ldquo;Fast Ticket&rdquo; ให้ถือว่าเป็นตั๋วคอมโบ และเช็กในหน้าสินค้าว่ารวมอะไรบ้าง</p>
          <p className={styles.bodyText}>สิ่งที่ช่วยประหยัดเวลาจริงคือตั๋วระบุเวลา เมื่อจองออนไลน์จะไม่ต้องต่อคิวซื้อตั๋วที่ชั้น 4 และไม่เสียค่าธรรมเนียม ¥500 แต่ไม่ได้ช่วยเลี่ยงคนที่อยู่ข้างบน ซึ่งหน้าคาดการณ์ทางการระบุว่าหนาแน่นที่สุดช่วง 17:00–19:00 ทุกวัน และในวันเสาร์–อาทิตย์ตั้งแต่ 15:00 รอบเวลาที่เลือกจึงสำคัญกว่าประเภทตั๋ว</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_FAQ_URL} target="_blank" rel="noopener">{SKYTREE_FAQ_URL}</a>{" "}
            และ <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ช่วงเวลา</span>
          <h2 className={styles.sectionTitle}>เดือนธันวาคมไป Tokyo Skytree ดูพระอาทิตย์ตกกี่โมงดี?</h2>
          <p className={styles.bodyText}>จองรอบเข้า 15:30–16:00 ในวันธรรมดา พระอาทิตย์ตกที่โตเกียวคือ {DEC_SUNSET.early} ในวันที่ 1–13 ธ.ค. {DEC_SUNSET.mid} ในวันที่ 20 และ {DEC_SUNSET.late} ในวันที่ 31 (หอดูดาวแห่งชาติญี่ปุ่น) ส่วนหน้าคาดการณ์ความหนาแน่นทางการจะถึงช่วงพีคตั้งแต่ 17:00 วันศุกร์และเสาร์–อาทิตย์ช่วง 16:00 อยู่ในระดับสูงเป็นอันดับสองแล้ว จึงควรเลือกรอบที่เร็วกว่านั้น หรือไปหลัง 20:00 เพื่อชมวิวกลางคืน</p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={NAOJ_DEC_SUNSET_URL} target="_blank" rel="noopener">{NAOJ_DEC_SUNSET_URL}</a> (พระอาทิตย์ตก โตเกียว) และ{" "}
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a> วันที่ 8 ธ.ค. 2026 จุดชมวิวเปิด 10:00–22:00 รับเข้าครั้งสุดท้าย 21:00 (<a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">หน้าเวลาเปิดรายวันทางการ</a>)
          </p>
          <p className={styles.bodyText}>
            ช่วงที่คนน้อยที่สุดตามหน้าคาดการณ์ความหนาแน่นทางการคือ 21:00 และช่วง 10:00 ของวันอังคารถึงพฤหัสบดี ช่วงที่คนมากที่สุดคือ 17:00–19:00 ทุกวัน ซึ่งเป็นรอบพระอาทิตย์ตกและหัวค่ำ รอบ 16:00 ของวันธรรมดาทันช่วงแสงเปลี่ยนก่อนถึงช่วงพีค (หน้าเวลาเปิดรายวันทางการระบุว่าพระอาทิตย์ตก {HOURS_ON_CHECK.sunset} ในวันที่ 29 พ.ย. 2026) และวันเสาร์–อาทิตย์คนมากตั้งแต่ 11:00 ถ้าอยู่โตเกียวเพียงไม่กี่วัน{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary">แผนเที่ยวโตเกียว 2 วัน (ภาษาอังกฤษ)</Link>{" "}
            ของเราจัดให้เที่ยว Skytree และอาซากุสะในวันเดียวกัน
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", fontSize: "0.8rem", color: "var(--text-muted)", paddingTop: "0.5rem" }}>
                  เว็บไซต์ทางการ TOKYO SKYTREE (หน้าเวลาเปิด การยกเลิก คาดการณ์ความหนาแน่น การเดินทาง และผังชั้น) วันที่ตรวจสอบ {CHECKED}
                </caption>
                <thead>
                  <tr>
                    {["หัวข้อ", "ข้อมูลทางการ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visitRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            Tokyo Skytree คนเยอะที่สุดช่วงไหน?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>ช่วง 17:00–19:00 ทุกวัน หน้าคาดการณ์ทางการให้ช่วงนี้อยู่ระดับสูงสุดในวันศุกร์ถึงอาทิตย์ และระดับรองลงมาในวันจันทร์ถึงพฤหัสบดี</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เวลา", ...CROWD_DAYS].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td className={styles.tdProvider}>สรุป</td>
                    <td colSpan={7} style={{ fontSize: "0.88rem" }}>
                      คนน้อยที่สุดช่วง 21:00 และ 10:00 (อังคาร–พฤหัสบดี) คนมากที่สุด 17:00–19:00 วันเสาร์–อาทิตย์คนมากตั้งแต่ 11:00
                    </td>
                  </tr>
                  {CROWD_HOURS.map((row) => (
                    <tr key={row.hour}>
                      <td className={styles.tdProvider}>{row.hour}</td>
                      {row.levels.map((lv, i) => (
                        <td key={i} style={{ fontSize: "0.88rem", fontWeight: lv >= 5 ? 700 : undefined }}>{lv}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>{" "}
            ระดับของหน้าทางการคือ 1 (แนะนำ), 2, 3, 5, 7 (หนาแน่น) คำนวณจากความหนาแน่นในอดีต และระบุว่าช่วงปีใหม่ โกลเดนวีก และปิดเทอมฤดูใบไม้ผลิจะคนมากกว่า
          </p>
        </section>

        {/* R05: Skytree vs Tokyo Tower, price only */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบราคา</span>
          <h2 className={styles.sectionTitle}>ราคา Tokyo Tower vs Skytree: ที่ไหนถูกกว่า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>Tokyo Tower ถูกกว่า Main Deck ราคา ¥1,500 ถูกกว่าจุดชมวิว 350 ม. ของ Skytree {yen(WEEKDAY.deck - 1500)} ในวันธรรมดา ({yen(WEEKDAY.deck)}) และ {yen(WEEKEND.deck - 1500)} ในวันเสาร์–อาทิตย์ ({yen(WEEKEND.deck)}) แต่ Skytree สูงกว่าเกินสองเท่า คือ 350 ม. เทียบกับ 150 ม.</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Tokyo Skytree", "Tokyo Tower"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsTowerRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skytree}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.tower}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">ปฏิทินตั๋วออนไลน์ทางการของ Skytree</a>{" "}
            และ <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>{" "}
            ถ้าต้องการเทียบกับจุดชมวิวฟรีที่ศาลาว่าการและ Shibuya Sky ด้วย ดู{" "}
            <Link href="/th/guides/attractions/tokyo-observation-decks">เปรียบเทียบจุดชมวิวในโตเกียว</Link>{" "}
            ส่วนตั๋วของ Tokyo Tower ดู{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets">คู่มือตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบกัน</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky vs Skytree: ควรซื้อตั๋วจุดชมวิวไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Skytree คือตัวเลือกเรื่องความสูง จุดชมวิว 350 ม. ราคา {yen(WEEKDAY.deck)} ในวันธรรมดา ถ้าสิ่งที่คุณอยากได้จริง ๆ คือพระอาทิตย์ตกแบบกลางแจ้งเหนือแยกชิบูยะ{" "}
            <Link href="/th/guides/attractions/shibuya-sky-tickets">ตั๋ว Shibuya Sky</Link>{" "}
            คุ้มกว่า ถ้าอยากได้จุดชมวิวแบบเสียเงินที่ถูกที่สุดและเข้าได้ดึกที่สุด{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets">ตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link>{" "}
            เริ่มที่ ¥1,500 ถ้าอยากชม Skytree จากบนน้ำ{" "}
            <Link href="/guides/attractions/tokyo-bay-cruise">ล่องเรืออ่าวโตเกียว (ภาษาอังกฤษ)</Link>{" "}
            จากอาซากุสะไปท่าเรือฮิโนเดะราคา ¥1,000 ด้วยเรือ Tokyo Cruise
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จุดชมวิว", "ราคาผู้ใหญ่", "เวลาเปิด", "พระอาทิตย์ตกและกลางคืน"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {towerRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.deck} style={{ fontWeight: 700 }}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td colSpan={3} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      </tr>
                    ) : (
                      <tr key={row.deck}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: Skytree {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">{SKYTREE_HOURS_URL}</a>;
            Tokyo Tower {SKYTREE_PRICES_CHECKED} — <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>;
            ราคา SHIBUYA SKY {PRICES.shibuyaSky.checked} —{" "}
            <a href={PRICES.shibuyaSky.sourceUrl} target="_blank" rel="noopener">{PRICES.shibuyaSky.sourceUrl}</a>{" "}
            (เวลาเปิดจาก gotokyo.org วันที่ 14 พ.ย. 2026)
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            ยังเลือกจุดชมวิวไม่ได้?{" "}
            <Link href="/th/guides/attractions/tokyo-observation-decks">เปรียบเทียบจุดชมวิวในโตเกียว</Link>{" "}
            วางทุกแห่งเทียบกัน รวมจุดชมวิวฟรีด้วย หน้านี้เน้นเรื่องการซื้อตั๋ว Skytree
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>จองตั๋ว Tokyo Skytree อย่างไร?</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            การเดินทางมาที่นี่ไม่ยาก หอตั้งอยู่ติดกับสถานี Tokyo Skytree และสถานีโอชิอาเกะ และโอชิอาเกะเป็นสถานีรถไฟใต้ดิน
            จึงใช้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket">Tokyo Subway Ticket</Link>{" "}
            ได้ถ้าคุณมีอยู่แล้ว ส่วน{" "}
            <Link href="/guides/transport/tokyo-transportation">คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)</Link>{" "}
            อธิบายว่าเครือข่าย Metro และ Toei เชื่อมกันอย่างไร
          </p>
        </section>

        <p className={styles.bodyText}>
          ถ้ามาช่วงธันวาคมถึงกุมภาพันธ์ ดู<Link href="/th/guides/attractions/japan-winter-itinerary">แผนเที่ยวญี่ปุ่นหน้าหนาว 12 วัน</Link> ที่รวมโตเกียว คานาซาวะ ชิราคาวาโกะ และเทศกาลหิมะซัปโปโร 4–11 ก.พ. 2027
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* Older answers: on the page, not in the FAQPage structured data. */}
        <section className={styles.faqSection} style={{ paddingTop: 0 }}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>คำถามเพิ่มเติม</h3>
          <div className={styles.faqList}>
            {moreQuestions.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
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
          heading="จองไปพร้อมกับกิจกรรมอื่นของวัน"
          intro="การชมวิวที่ Skytree ใช้เวลาหนึ่งถึงสองชั่วโมง และสามารถจองกิจกรรมเหล่านี้ผ่านบัญชี Klook เดียวกับที่ใช้จองตั๋วได้ จึงจองกิจกรรมที่เหลือของวันไปพร้อมกันได้"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-bay-cruise", title: "ล่องเรืออ่าวโตเกียว (2026): Yakatabune vs Symphony เวลาและราคา (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "เช่ากิโมโนที่อาซากุสะ (2026): เวลาคืนชุด ทำผม และจุดถ่ายรูป (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-observation-decks", title: "จุดชมวิวโตเกียว 2026: Shibuya Sky vs Skytree vs Tokyo Tower" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน (2026): จองอะไร และจองตามลำดับไหน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "ตั๋ว Tokyo Tower (2026): ราคา Main Deck vs Top Deck และวิธีจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/shibuya-sky-tickets", title: "ตั๋ว Shibuya Sky (2026): ราคา รอบเวลาที่ควรไป และวิธีจอง" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: 24 ชม. ¥1,000, 48 ชม. ¥1,500, 72 ชม. ¥2,000" },
            { href: "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว (2026): เลือกทัวร์ไหน และได้เห็นอะไรจริง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/guides/attractions", title: "สิ่งที่น่าทำในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองออนไลน์ล่วงหน้า เพื่อไม่ต้องเสียค่าธรรมเนียมเพิ่มที่เคาน์เตอร์</h2>
            <p className={styles.ctaBannerDesc}>ตั๋วที่ซื้อในวันเข้าชมมีค่าธรรมเนียม ¥500 ต่อใบ ตั๋วแบบระบุวันที่จองออนไลน์ไม่ต้องเสียค่าธรรมเนียมและไม่ต้องต่อคิว และ Klook ให้ชำระเงินผ่านหน้าภาษาไทยด้วยบัตรต่างประเทศได้</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋ว Tokyo Skytree บน Klook →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
