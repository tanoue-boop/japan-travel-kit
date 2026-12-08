// Thai edition of /guides/attractions/japan-attraction-ticket-prices (task jtk-20261208-TR03).
// Mirrors the English page block for block as of 2026-12-09 (the Dec 8 "03" rebuild): the same H2
// sections in the same order, the same tables (big tickets, advance booking, online vs counter, Tokyo
// day, 2026 increases, four city tables, passes), the same FAQ (five in FAQPage, the rest on the page) and
// the same Klook buttons. Every figure, date and source is the English page's: the city tables read
// data/attraction-prices.json through lib/attraction-prices-l10n.ts, which prints the current English
// wording for any record changed since it was translated, so no translated price can go stale.
// Nothing was re-checked or added for this edition and there are no first-hand claims.
// Title term: ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น — the wording on Google Thailand results for attraction
// ticket prices (japantravel.navitime.com attraction booking, tickadoo.com/th japan).
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.
import { Fragment, type CSSProperties, type ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  attractionPrices,
  priceRows,
  priceSummary,
  PRICE_CSV_PATH,
  PRICE_GROUP_LABELS,
  PRICE_UPDATE_POLICY,
  PRICES,
  unpricedAttractions,
  type AttractionPrice,
  type PriceGroup,
} from "../../../../lib/attraction-prices";
import {
  localGroupLabel,
  localGuide,
  localPageText,
  localUpdatePolicy,
  localizePrice,
  localizeUnpriced,
  type LocalPrice,
} from "../../../../lib/attraction-prices-l10n";
import {
  attractionPricesSameTripPrep,
  attractionsHubSameTripPrep,
  fujiHakoneDayTour,
  ghibliParkTicket,
  hakoneFreepass,
  hakoneLoopBusTour,
  hiroshimaMiyajimaMultiCityDayTour,
  jrKansaiAreaPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  kyotoStayAreas,
  nikkoCulturalDayTourUrl,
  osakaAmazingPass,
  osakaStayAreas,
  shibuyaSkyTicketUrl,
  skytreeTicket,
  teamlabBorderlessTicketUrl,
  teamlabPlanetsTicketUrl,
  tokyoDisneyOneDayPassport,
  tokyoSharedAirportTransfer,
  tokyoSubwayTicket,
  tokyoTowerTicket,
  usjStudioPassUrl,
  whereToStayTokyoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { ghibliMuseumTicket } from "../../../../lib/klook-links-a35";
import { A35_TICKET_ROUTES } from "../../../../lib/a35-ticket-pages";
import { attractionArticles } from "../../../../lib/guides-attractions";
import { transportArticles } from "../../../../lib/guides-transport";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/japan-attraction-ticket-prices";
const EN_MARK = " (ภาษาอังกฤษ)";

const S = priceSummary;
const GROUP_ORDER: PriceGroup[] = ["views", "museums", "parks", "heritage", "passes"];
const ROW_COUNT = S.count;
const FRESH = attractionPrices.filter((p) => p.checked === S.lastChecked).length;
const REVISED_2026 = S.revisedIn(2026).sort((a, b) => (a.revisedOn! < b.revisedOn! ? -1 : 1));
const WITH_HISTORY = priceRows.filter((r) => r.previousChecked);

const yen = (n: number | null) => (n === null ? "—" : `¥${n.toLocaleString("en-US")}`);
const d = (iso: string | null) => (iso ? dateLabel(iso.length === 7 ? `${iso}-01` : iso, LOCALE) : "—");
const AS_OF = d(S.lastChecked);

/** Every record with its words in Thai (figures are the English record's). */
const LOCAL: Record<string, LocalPrice> = Object.fromEntries(
  attractionPrices.map((p) => [p.id, localizePrice(p, LOCALE, priceRows.find((r) => r.id === p.id)?.previousAdult ?? null)]),
);
const nameOf = (id: string) => LOCAL[id]?.name ?? id;
const names = (list: { id: string }[]) => list.map((p) => nameOf(p.id)).join(", ");
const POLICY = localUpdatePolicy(PRICE_UPDATE_POLICY, LOCALE);

const TICKET_COUNT_ROUNDED = `${Math.floor(ROW_COUNT / 10) * 10}+`;
const TITLE = `ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026: เทียบตั๋ว ${TICKET_COUNT_ROUNDED} รายการ`;
const H1 = `ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026: เทียบตั๋ว ${ROW_COUNT} รายการตามเมือง`;
const DESC =
  "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026: Tokyo Tower ¥1,500 Shibuya Sky ¥2,700 teamLab เริ่มต้น ¥3,400 USJ เริ่มต้น ¥8,400 ดิสนีย์ เริ่มต้น ¥8,900 และที่ต้องจองล่วงหน้า";

const MAJOR_CHECKED = "2026-12-09";
const MAJOR_DATE = d(MAJOR_CHECKED);

const LINK: CSSProperties = { color: "var(--text)", fontWeight: 600 };
const ACCENT: CSSProperties = { color: "var(--accent)", fontWeight: 600 };
const muted: CSSProperties = { display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 };
const SOURCE_NOTE: CSSProperties = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" };
const BOTTOM_LINE: CSSProperties = { fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" };

/** A link to one of the site's guides: the Thai page when there is one, the English page (marked) otherwise. */
function Guide({ en, children, style, className }: { en: string; children: ReactNode; style?: CSSProperties; className?: string }) {
  const g = localGuide(en, LOCALE);
  return (
    <Link href={g.href} hrefLang={g.english ? "en" : undefined} style={style} className={className}>
      {children}
      {g.english ? EN_MARK : ""}
    </Link>
  );
}

const K = (url: string) => klookFor(url, LOCALE);

type MajorRow = {
  name: string;
  href: string;
  ticket: string;
  adult: string;
  bookAhead: string;
  sellsOut: string;
  sameDay: string;
  klookUrl: string;
  klookLabel: string;
};
const MAJOR_ROWS: MajorRow[] = [
  {
    name: "โตเกียวดิสนีย์แลนด์ / ดิสนีย์ซี",
    href: "/guides/attractions/tokyo-disney-tickets",
    ticket: "1-Day Passport 1 สวน",
    adult: "¥8,900–¥12,400 ตามวัน",
    bookAhead: "ต้องจอง เปิดขายล่วงหน้า 2 เดือน เวลา 14:00 ตามเวลาญี่ปุ่น",
    sellsOut: "อาจหมด วันยอดนิยมขายหมด ราคาสูงสุด ¥12,400 คือวันที่ 12, 19, 25 และ 26 ธันวาคม 2026",
    sameDay: "ไม่มี ไม่ขายตั๋วที่ประตูทางเข้า",
    klookUrl: K(tokyoDisneyOneDayPassport.url),
    klookLabel: "1-Day Passport ดิสนีย์",
  },
  {
    name: "Universal Studios Japan",
    href: "/guides/attractions/usj-tickets-express-pass",
    ticket: "Studio Pass 1 วัน",
    adult: "¥8,400–¥11,900 ตามวัน",
    bookAhead: "ต้องจอง มีเฉพาะตั๋วแบบระบุวัน จองได้ล่วงหน้าประมาณ 2 เดือน",
    sellsOut: "¥11,900 ในวันที่ 11–12 และ 25–30 ธันวาคม 2026 ส่วน Express Pass ขายหมดก่อน",
    sameDay: "ไม่มี มีเฉพาะตั๋วแบบระบุวัน",
    klookUrl: K(usjStudioPassUrl),
    klookLabel: "Studio Pass ของ USJ",
  },
  {
    name: "Ghibli Park",
    href: "/guides/attractions/ghibli-park-tickets",
    ticket: "O-Sanpo Day Pass Standard",
    adult: "วันธรรมดา ¥3,300 / วันเสาร์อาทิตย์ ¥3,800",
    bookAhead: "ต้องจอง เปิดขายทีละเดือนในวันที่ 10 เวลา 14:00 ตามเวลาญี่ปุ่น ล่วงหน้า 2 เดือน",
    sellsOut: "หมด วันที่ต่าง ๆ ขายหมดหลังเปิดขายแต่ละรอบ",
    sameDay: "ไม่มี ไม่ขายตั๋วในสวน",
    klookUrl: K(ghibliParkTicket.url),
    klookLabel: "ตั๋ว Ghibli Park",
  },
  {
    name: "Ghibli Museum (มิตากะ)",
    href: "/guides/attractions/ghibli-museum-tickets",
    ticket: "ตั๋วแบบระบุวันและเวลาเข้า",
    adult: "¥1,000",
    bookAhead: "ต้องจอง ผ่าน Lawson Ticket เปิดขายของเดือนถัดไปในวันที่ 10 เวลา 10:00 ตามเวลาญี่ปุ่น",
    sellsOut: "หมด",
    sameDay: "ไม่มี ไม่ขายตั๋วที่พิพิธภัณฑ์",
    klookUrl: K(ghibliMuseumTicket.url),
    klookLabel: "ตั๋ว Ghibli Museum",
  },
  {
    name: "teamLab Planets TOKYO",
    href: "/guides/attractions/teamlab-planets-tickets",
    ticket: "ระบุวันและรอบเวลา",
    adult: "เริ่มต้น ¥3,800 (ราคาเปลี่ยนตามวัน)",
    bookAhead: "ควรจอง ทันทีที่กำหนดวันเดินทางได้",
    sellsOut: "อาจหมด teamLab ระบุว่ารอบเวลาอาจขายหมด",
    sameDay: "ซื้อออนไลน์ได้เท่านั้นถ้ายังมีรอบเหลือ ไม่ขายหน้างาน",
    klookUrl: K(teamlabPlanetsTicketUrl),
    klookLabel: "ตั๋ว teamLab Planets",
  },
  {
    name: "teamLab Borderless",
    href: "/guides/attractions/teamlab-borderless-tickets",
    ticket: "ระบุวันและรอบเวลา",
    adult: "เริ่มต้น ¥3,400 (ราคาเปลี่ยนตามวัน)",
    bookAhead: "ควรจอง ทันทีที่กำหนดวันเดินทางได้",
    sellsOut: "อาจหมด teamLab ระบุว่ารอบเวลาอาจขายหมด",
    sameDay: "มี ถ้ายังไม่หมด ซื้อหน้างานมีค่าธรรมเนียมเพิ่ม ¥200",
    klookUrl: K(teamlabBorderlessTicketUrl),
    klookLabel: "ตั๋ว teamLab Borderless",
  },
  {
    name: "Shibuya Sky",
    href: "/guides/attractions/shibuya-sky-tickets",
    ticket: "รอบเข้าชมทุก 20 นาที",
    adult: "ตั๋วออนไลน์ ¥2,700 ก่อน 15:00 / ¥3,400 ตั้งแต่ 15:00",
    bookAhead: "ควรจองถ้าจะดูพระอาทิตย์ตก แต่ละวันเปิดขายล่วงหน้า 2 สัปดาห์ เวลา 00:00 ตามเวลาญี่ปุ่น",
    sellsOut: "รอบพระอาทิตย์ตกหมดก่อน รอบอื่นของวันมักไม่หมด",
    sameDay: "ที่เคาน์เตอร์ ¥3,000 / ¥3,700 ถ้าตั๋วออนไลน์หมด ที่เคาน์เตอร์ก็ไม่มีขาย",
    klookUrl: K(shibuyaSkyTicketUrl),
    klookLabel: "ตั๋ว Shibuya Sky",
  },
  {
    name: "Tokyo Skytree",
    href: "/guides/attractions/tokyo-skytree-tickets",
    ticket: "จุดชมวิวระดับ 350 ม.",
    adult: "เริ่มต้น ¥1,800",
    bookAhead: "ไม่บังคับ ซื้อออนไลน์ไม่ต้องจ่ายค่าธรรมเนียมเพิ่ม ¥500 ที่เคาน์เตอร์",
    sellsOut: "น้อยมาก",
    sameDay: "มี เคาน์เตอร์ชั้น 4 มีค่าธรรมเนียมเพิ่ม ¥500",
    klookUrl: K(skytreeTicket.url),
    klookLabel: "ตั๋ว Skytree",
  },
  {
    name: "Tokyo Tower",
    href: "/guides/attractions/tokyo-tower-tickets",
    ticket: "Main Deck (150 ม.)",
    adult: "¥1,500 (Top Deck Tour ตั๋วออนไลน์ ¥3,300 / ที่เคาน์เตอร์ ¥3,500)",
    bookAhead: "ไม่ต้อง เข้าได้เลย เปิดถึง 23:00",
    sellsOut: "ไม่หมด",
    sameDay: "มี Main Deck ซื้อหน้างานราคาเท่าเดิม ¥1,500",
    klookUrl: K(tokyoTowerTicket.url),
    klookLabel: "ตั๋ว Tokyo Tower",
  },
];

/** "จองก่อนเดินทาง": the English page's four cards, on Klook's th path. */
const BOOK_BEFORE_CARDS: KlookSameDayCard[] = [
  {
    label: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่",
    kind: "ทัวร์ 1 วัน · ออกจากโตเกียว",
    ctaLabel: "ดูทัวร์ฟูจิและฮาโกเน่ →",
    url: K(fujiHakoneDayTour.url),
    why: "ขายตามวันเหมือนดิสนีย์และ teamLab จึงจองไปพร้อมกับตั๋วแบบระบุวันด้านบนได้ในคราวเดียว",
  },
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    kind: "พาส · รถไฟใต้ดินโตเกียว",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    url: K(tokyoSubwayTicket.url),
    why: "Shibuya Sky, Skytree, Tokyo Tower และ teamLab ทั้งสองแห่งเดินทางถึงกันด้วย Tokyo Metro หรือ Toei Subway และพาสนี้ใช้กับทุกสายของทั้งสองบริษัทได้",
  },
  {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    kind: "พาส · โอซาก้า",
    ctaLabel: "ดู Osaka Amazing Pass →",
    url: K(osakaAmazingPass.url),
    why: "ใช้กับปราสาทโอซาก้า Umeda Sky Building และเรือล่องแม่น้ำได้ พร้อมรถไฟใต้ดิน แต่ใช้กับ USJ ไม่ได้ จึงเหมาะกับอีกวันหนึ่งในโอซาก้า",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    kind: "อินเทอร์เน็ตมือถือ",
    ctaLabel: "ดู eSIM บน Klook →",
    url: K(klookEsim.url),
    why: "ตั๋วดิสนีย์ USJ, Ghibli Park และ teamLab ต้องเปิด QR โค้ดบนโทรศัพท์ให้สแกนที่ประตูทางเข้า จึงต้องมีอินเทอร์เน็ตมือถือตั้งแต่วันที่เดินทางถึง",
  },
];

/** ราคาออนไลน์และราคาหน้างาน แถวแรกคือข้อสรุป (เว็บไซต์อย่างเป็นทางการ 9 ธันวาคม 2026) */
const ONLINE_VS_GATE = [
  { name: "Shibuya Sky (ผู้ใหญ่)", online: "¥2,700 / ¥3,400", gate: "¥3,000 / ¥3,700", diff: "ออนไลน์ถูกกว่า ¥300 (ก่อน 15:00 / ตั้งแต่ 15:00)" },
  { name: "Tokyo Skytree (ระดับ 350 ม.)", online: "เริ่มต้น ¥1,800", gate: "ราคาออนไลน์ + ¥500", diff: "ออนไลน์ถูกกว่า ¥500" },
  { name: "teamLab Borderless", online: "เริ่มต้น ¥3,400", gate: "ราคาออนไลน์ + ¥200", diff: "ออนไลน์ถูกกว่า ¥200" },
  { name: "Top Deck Tour ของ Tokyo Tower", online: "¥3,300", gate: "¥3,500", diff: "ออนไลน์ถูกกว่า ¥200" },
  { name: "Main Deck ของ Tokyo Tower", online: "¥1,500", gate: "¥1,500", diff: "ราคาเท่ากัน" },
  { name: "โตเกียวดิสนีย์, USJ, Ghibli Park, teamLab Planets", online: "ตั๋วแบบระบุวัน", gate: "ไม่ขายที่ประตูทางเข้า", diff: "เข้าได้ด้วยตั๋วออนไลน์เท่านั้น" },
];

const MAJOR_SOURCES = [
  { label: "tokyodisneyresort.jp", url: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { label: "store.usj.co.jp (ปฏิทินราคา)", url: "https://store.usj.co.jp/ja/jp/c/ticket" },
  { label: "ghibli-park.jp", url: "https://ghibli-park.jp/en/ticket/" },
  { label: "ghibli-museum.jp", url: "https://www.ghibli-museum.jp/en/tickets/" },
  { label: "teamlab.art (Planets)", url: "https://www.teamlab.art/e/planets/" },
  { label: "teamlab.art (Borderless)", url: "https://www.teamlab.art/e/borderless-azabudai/" },
  { label: "shibuya-scramble-square.com", url: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { label: "tokyo-skytree.jp", url: "https://en.tokyo-skytree.jp/ticket/" },
  { label: "tokyotower.co.jp", url: "https://www.tokyotower.co.jp/fee/" },
];

/** ต้องจองล่วงหน้าไหม แถวแรกคือข้อสรุป */
const PREBOOK_ROWS = [
  {
    answer: "ต้องจอง ก่อนเดินทาง",
    which: "โตเกียวดิสนีย์แลนด์และดิสนีย์ซี, Universal Studios Japan, Ghibli Park, Ghibli Museum, teamLab Planets",
    why: "ไม่ขายตั๋วที่ประตูทางเข้า หรือมีเฉพาะตั๋วแบบระบุวัน ถ้าไม่มีตั๋วของวันนั้นก็เข้าไม่ได้",
  },
  {
    answer: "ควรจอง ถ้ามีรอบเวลาที่ต้องการ",
    which: "Shibuya Sky รอบพระอาทิตย์ตก, teamLab Borderless, teamLab Biovortex Kyoto",
    why: "เป็นตั๋วแบบระบุรอบเวลาที่ผู้ดำเนินการระบุว่าอาจขายหมด โดยเฉพาะที่เกียวโตในวันเสาร์อาทิตย์และวันหยุด ตั๋ววันเดียวกันมีขายเฉพาะเมื่อยังมีรอบเหลือ",
  },
  {
    answer: "ไม่บังคับ ซื้อออนไลน์ถูกกว่า",
    which: "Tokyo Skytree (ค่าธรรมเนียมเพิ่ม ¥500 ที่เคาน์เตอร์), Shibuya Sky (ออนไลน์ถูกกว่า ¥300)",
    why: "มีตั๋ววันเดียวกันขาย แต่ซื้อที่เคาน์เตอร์แพงกว่า",
  },
  {
    answer: "ไม่ต้อง เข้าได้เลย",
    which: "Main Deck ของ Tokyo Tower และวัด ปราสาท สวน และพิพิธภัณฑ์ส่วนใหญ่ในตารางด้านล่าง",
    why: "ซื้อหน้างานราคาเท่ากัน และไม่มีรอบเวลาเข้า",
  },
];

const ANSWER = `ตรวจสอบค่าเข้าชมอย่างเป็นทางการของสถานที่ท่องเที่ยวในญี่ปุ่น ${ROW_COUNT} แห่งจากเว็บไซต์ของผู้ดำเนินการแต่ละแห่ง (${FRESH} แห่งตรวจสอบเมื่อ ${AS_OF}) ใน ${S.paidCount} แห่งที่เก็บค่าเข้า ค่ามัธยฐานของตั๋วผู้ใหญ่ราคาขั้นต่ำคือ ${yen(S.medianAdultYen)} มี ${S.mustBook.length} แห่งที่ต้องจองก่อนเดินทางถึง และ ${S.freeCount} แห่งเข้าฟรี`;
const CITE = `Japan Travel Kit, "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026", https://www.japan-travel-kit.com${ROUTE} (ตรวจสอบราคาอย่างเป็นทางการ ${d(S.firstChecked)}–${AS_OF}).`;

/** เทียบพาสกับตั๋วแยก ราคาและวันที่ตรวจสอบเหมือนฉบับภาษาอังกฤษ */
const PASS_ROWS = [
  {
    pass: "Tokyo Subway Ticket",
    href: "/guides/attractions/tokyo-subway-ticket",
    covers: "นั่ง Tokyo Metro และ Toei Subway ได้ทุกสายไม่จำกัดเที่ยวนับจากการใช้ครั้งแรก ใช้กับ JR ไม่ได้เลย จึงใช้กับสาย Yamanote ไม่ได้",
    breakEven:
      "ค่าโดยสารผู้ใหญ่ของ Tokyo Metro อยู่ที่เที่ยวละ ¥178–¥324 แบบ 24 ชม. จึงเริ่มคุ้มเมื่อนั่ง 5–6 เที่ยวภายในช่วงเวลาที่ใช้ได้ ส่วนแบบ 72 ชม. ตกวันละประมาณ ¥667 นั่งระยะสั้น 4 เที่ยวก็คุ้มแล้ว",
    price: "ผู้ใหญ่ ¥1,000 / ¥1,500 / ¥2,000 สำหรับ 24 / 48 / 72 ชม.",
    source: "ตรวจสอบข้อมูลจาก tokyometro.jp เมื่อ 19 ตุลาคม 2026",
    url: K(tokyoSubwayTicket.url),
    cta: "ดู Tokyo Subway Ticket →",
  },
  {
    pass: "Osaka Amazing Pass",
    href: "/guides/attractions/osaka-attractions-pass",
    covers:
      "นั่ง Osaka Metro รถบัสเมือง และรถไฟเอกชนในเขตเมืองโอซาก้าได้ไม่จำกัดเที่ยว และเข้าสถานที่ประมาณ 40 แห่งได้ฟรี เช่น ปราสาทโอซาก้า จุดชมวิว Umeda Sky Building สึเท็นคาคุ ชิงช้าสวรรค์ HEP FIVE และเรือล่องแม่น้ำ ใช้กับ Universal Studios Japan และไคยูคังไม่ได้",
    breakEven:
      "เริ่มคุ้มเมื่อเข้าสถานที่ที่เสียเงิน 3 แห่ง ปราสาทโอซาก้า (¥1,200) Umeda Sky Building ก่อน 15:00 (¥2,000) และ Tombori River Cruise (¥2,000) รวมราคาหน้างาน ¥5,200 เทียบกับพาส ¥3,500 ส่วนสถานที่ราคาถูก 2 แห่ง เช่น หอคอยหลักของปราสาทกับเรือโกซาบุเนะ (¥3,000) ยังไม่ถึงราคาพาสจนกว่าจะนับค่ารถไฟใต้ดินรวมด้วย",
    price: "¥3,500 (1 วัน) / ¥5,000 (2 วัน) ราคาเดียวทุกช่วงอายุ",
    source: "ตรวจสอบข้อมูลจาก osaka-amazing-pass.com/en เมื่อ 9 พฤศจิกายน 2026",
    url: K(osakaAmazingPass.url),
    cta: "ดู Osaka Amazing Pass →",
  },
  {
    pass: "Hakone Free Pass",
    href: "/guides/attractions/hakone-free-pass",
    covers:
      "รถไฟสาย Odakyu ไปกลับ และการเดินทาง 8 ประเภทรอบฮาโกเน่ ได้แก่ รถไฟ Tozan เคเบิลคาร์ กระเช้าลอยฟ้า เรือในทะเลสาบอาชิ และรถบัสที่กำหนด ที่นั่งแบบระบุที่นั่งของ Romancecar ต้องจ่ายเพิ่ม ¥1,200 และไม่มีแบบ 1 วัน",
    breakEven:
      "ถ้านั่งครบวงรอบก็คุ้มแน่นอน กระเช้าลอยฟ้าอย่างเดียว ¥2,000 และเรือในทะเลสาบ ¥1,200 ตามตารางเปรียบเทียบที่ Odakyu ประกาศ เส้นทางฮาโกเน่เดียวกันถ้าไปด้วย JR ราคา ¥9,200 เทียบกับ ¥7,100 เมื่อใช้พาส ถ้านั่งแค่ระยะสั้น 2 ช่วงยังห่างจากราคาพาสมาก",
    price: "จากชินจูกุ ¥7,100 (2 วัน) / ¥7,500 (3 วัน) จากโอดาวาระ ¥6,000 / ¥6,400",
    source: "ตรวจสอบข้อมูลจาก odakyu-global.com และ hakonenavi.jp เมื่อ 25 ตุลาคม 2026",
    url: K(hakoneFreepass.url),
    cta: "ดู Hakone Free Pass →",
  },
  {
    pass: "WEST QR Kansai Area Pass",
    href: "/guides/attractions/kansai-area-pass",
    covers:
      "รถไฟ JR West ประเภทธรรมดา ด่วน และด่วนพิเศษ (Special Rapid) รอบโอซาก้า เกียวโต โกเบ นารา และฮิเมจิ รวมถึง HARUKA จากสนามบินคันไซแบบไม่ระบุที่นั่งได้ไม่จำกัดเที่ยว และ HARUKA แบบระบุที่นั่งได้ 2 เที่ยว ใช้กับรถไฟใต้ดิน รถบัสในเมือง รถไฟเอกชน และชินคันเซ็นไม่ได้",
    breakEven:
      "ช่วงสนามบินคือส่วนที่ทำให้คุ้ม ตั้งแต่ 1 พฤศจิกายน 2026 ตั๋ว HARUKA เที่ยวเดียวราคาพิเศษไปเกียวโตราคา ¥2,700 เท่ากับพาส 1 วันพอดี การนั่ง JR เที่ยวอื่นในวันนั้นจึงเป็นส่วนที่ได้เพิ่ม",
    price: "ผู้ใหญ่ ¥2,700 (1 วัน) ถึง ¥6,700 (4 วัน) เด็กครึ่งราคา",
    source: "ตรวจสอบข้อมูลจาก westjr.co.jp เมื่อ 25 ตุลาคม 2026",
    url: K(jrKansaiAreaPass.url),
    cta: "ดู Kansai Area Pass →",
  },
];

/** ทัวร์ 1 วันเทียบกับการซื้อตั๋วเอง ไม่ระบุราคาทัวร์ (เหมือนฉบับภาษาอังกฤษ) */
const TOUR_ROWS = [
  {
    title: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่",
    covers:
      "สถานีที่ 5 ของภูเขาไฟฟูจิ คู่กับพื้นที่ภูเขาไฟของฮาโกเน่และทะเลสาบอาชิ ไปเช้าเย็นกลับจากโตเกียว สถานีที่ 5 ไม่มีค่าเข้า สิ่งที่จองคือรถบัส ซึ่งเป็นช่วงที่เดินทางเองด้วยรถไฟและรถบัสขึ้นเขาได้ยากที่สุด",
    url: K(fujiHakoneDayTour.url),
    cta: "ดูทัวร์ฟูจิและฮาโกเน่ →",
  },
  {
    title: "ทัวร์รถบัสโอวาคุดานิ ทะเลสาบอาชิ และศาลเจ้าฮาโกเน่",
    covers:
      "ทัวร์พร้อมไกด์รอบฮาโกเน่ รวมกระเช้าลอยฟ้าและเรือโจรสลัดในการจอง ซึ่งถ้าซื้อแยกคือ ¥2,000 และ ¥1,200 และเป็นเหตุผลที่มี Hakone Free Pass",
    url: K(hakoneLoopBusTour.url),
    cta: "ดูทัวร์ฮาโกเน่ →",
  },
  {
    title: "ทัวร์ 1 วัน เกียวโตและนารา: วัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนารา",
    covers:
      "วัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนารา ด้วยรถบัสภายในวันเดียวจากโอซาก้าหรือเกียวโต สวนนาราและกวางเข้าฟรีอยู่แล้ว ส่วนค่าเข้าวิหารพระใหญ่ที่วัดโทไดจิ ¥800 ในตารางโอซาก้าด้านบนเป็นรายการที่แต่ละทัวร์รวมไว้ไม่เหมือนกัน จึงควรอ่านสิ่งที่รวมในทัวร์ก่อนจอง",
    url: K(kyotoNaraKiyomizuTour.url),
    cta: "ดูทัวร์เกียวโตและนารา →",
  },
  {
    title: "ทัวร์ 1 วัน ฮิโรชิม่าและมิยาจิมะ (ออกจากฮิโรชิม่า เกียวโต หรือโอซาก้า)",
    covers:
      "ศาลเจ้าอิตสึกุชิมะและสวนอนุสรณ์สันติภาพพร้อมไกด์ภายในวันเดียว ออกจากฮิโรชิม่า เกียวโต หรือโอซาก้า ค่าเข้าชมไม่สูง ศาลเจ้า ¥300 และพิพิธภัณฑ์ ¥200 สิ่งที่จองจริง ๆ คือการเดินทางด้วยรถไฟระยะไกลและเรือข้ามฟากไปมิยาจิมะ",
    url: K(hiroshimaMiyajimaMultiCityDayTour.url),
    cta: "ดูทัวร์มิยาจิมะ →",
  },
  {
    title: "ทัวร์ 1 วัน นิกโก้จากโตเกียว",
    covers:
      "ศาลเจ้าโทโชกุ น้ำตกเคงอน และทะเลสาบชูเซนจิ ภายในวันเดียว ค่าเข้าศาลเจ้าโทโชกุสำหรับผู้ใหญ่ ¥1,600 อยู่ในตารางโตเกียวด้านบน ทัวร์ช่วยให้ไม่ต้องจัดการเรื่องรถบัสขึ้นถนนอิโรฮะซากะเอง",
    url: K(nikkoCulturalDayTourUrl),
    cta: "ดูทัวร์นิกโก้ →",
  },
];

/** 3 เรื่องที่ควรตัดสินใจก่อนจองตั๋ว */
const BEFORE_BOOKING = [
  {
    title: "เลือกย่านที่พักก่อนเลือกรอบเวลา",
    body:
      "ตั๋วแบบระบุรอบเวลาใช้ได้ดีก็ต่อเมื่อเดินทางไปทันเวลา teamLab ขายรอบเวลาทีละ 30 นาที และรอบพระอาทิตย์ตกของ Shibuya Sky คือรอบที่ขายหมด คู่มือที่พักของเราเทียบแต่ละย่านตามสายรถไฟที่ผ่าน",
    links: [
      { href: "/guides/attractions/where-to-stay-in-tokyo", label: "ที่พักในโตเกียว" },
      { href: "/guides/attractions/where-to-stay-in-osaka", label: "โอซาก้า" },
      { href: "/guides/attractions/where-to-stay-in-kyoto", label: "เกียวโต" },
    ],
    klook: [
      { label: "โรงแรมย่านชินจูกุ", url: K(whereToStayTokyoAreas[0].url) },
      { label: "โรงแรมย่านนัมบะ", url: K(osakaStayAreas[1].url) },
      { label: "โรงแรมใกล้สถานีเกียวโต", url: K(kyotoStayAreas[0].url) },
    ],
  },
  {
    title: "รู้ไว้ก่อนว่าจะเดินทางจากสนามบินเข้าเมืองอย่างไร",
    body: "วันที่เดินทางถึงคือวันที่ตั๋วที่ซื้อไว้สำหรับวันนั้นมักใช้ไม่ทันมากที่สุด รถไฟหรือรถบัสแบบไหนเหมาะกับเวลาที่เครื่องลง ดูได้ใน",
    links: [{ href: "/guides/transport/tokyo-airport-transfer", label: "คู่มือเดินทางจากสนามบินโตเกียว" }],
    klook: [{ label: "รถรับส่งแบบกลุ่ม: นาริตะหรือฮาเนดะ → โตเกียว", url: K(tokyoSharedAirportTransfer.url) }],
  },
  {
    title: "เตรียมอินเทอร์เน็ตมือถือให้พร้อมก่อนต้องเปิด QR โค้ด",
    body:
      "ตั๋วเกือบทั้งหมดในหน้านี้เป็น QR โค้ดบนโทรศัพท์ และ teamLab ทั้งสองแห่งไม่ขายอะไรที่หน้างานเลย อินเทอร์เน็ตมือถือจึงเป็นส่วนหนึ่งของการใช้ตั๋ว ไม่ใช่แค่ความสะดวก",
    links: [{ href: "/guides/esim/best-esim-japan", label: "คู่มือเลือก eSIM ญี่ปุ่น" }],
    klook: [{ label: "Klook eSIM ญี่ปุ่น", url: K(klookEsim.url) }],
  },
];

/** ตารางตามเมือง (แบ่งพื้นที่เหมือนฉบับภาษาอังกฤษ) */
type CityKey = "tokyo" | "osaka" | "kyoto" | "other";
const CITY_TABLES: { key: CityKey; label: string; h2: string; areas: string[] | null }[] = [
  {
    key: "tokyo",
    label: "โตเกียว",
    h2: "ราคาตั๋วสถานที่ท่องเที่ยวในโตเกียว (รวมฮาโกเน่ คามาคุระ นิกโก้ และฟูจิ)",
    areas: ["Tokyo", "Chiba", "Kanagawa", "Tochigi", "Yamanashi", "Yamanashi / Shizuoka"],
  },
  { key: "osaka", label: "โอซาก้า", h2: "ราคาตั๋วสถานที่ท่องเที่ยวในโอซาก้า (รวมโกเบ ฮิเมจิ และนารา)", areas: ["Osaka", "Hyogo", "Nara"] },
  { key: "kyoto", label: "เกียวโต", h2: "ราคาตั๋วสถานที่ท่องเที่ยวในเกียวโต", areas: ["Kyoto"] },
  { key: "other", label: "ภูมิภาคอื่น", h2: "ราคาตั๋วสถานที่ท่องเที่ยวในภูมิภาคอื่นของญี่ปุ่น", areas: null },
];
const NAMED_AREAS = CITY_TABLES.flatMap((c) => c.areas ?? []);
const BOOKING_ORDER: Record<string, number> = { Required: 0, Advised: 1, "Not needed": 2 };
const BOOKING_LABEL: Record<string, string> = { Required: "ต้องจองล่วงหน้า", Advised: "แนะนำให้จอง", "Not needed": "ไม่จำเป็น" };
const SAME_DAY_LABEL: Record<string, string> = { Yes: "มี", No: "ไม่มี", Limited: "มีจำกัด" };

function cityRows(city: (typeof CITY_TABLES)[number]): AttractionPrice[] {
  return attractionPrices
    .filter((p) => (city.areas ? city.areas.includes(p.area) : !NAMED_AREAS.includes(p.area)))
    .sort(
      (a, b) =>
        (BOOKING_ORDER[a.booking] ?? 3) - (BOOKING_ORDER[b.booking] ?? 3) ||
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

const ROW_TICKET_PAGE: Record<string, string> = {
  ghibliMuseum: "/guides/attractions/ghibli-museum-tickets",
  sunshineAquarium: "/guides/attractions/sunshine-aquarium-tickets",
  sumidaAquarium: "/guides/attractions/sumida-aquarium-tickets",
  tokyoNationalMuseum: "/guides/attractions/tokyo-national-museum-tickets",
  hakoneOpenAirMuseum: "/guides/attractions/hakone-open-air-museum-tickets",
  kyotoRailwayMuseum: "/guides/attractions/kyoto-railway-museum-tickets",
  toeiKyotoStudioPark: "/guides/attractions/toei-kyoto-studio-park-tickets",
  shiroiKoibitoPark: "/guides/attractions/shiroi-koibito-park-tickets",
  nijoCastle: "/guides/attractions/nijo-castle-tickets",
  kenrokuen: "/guides/attractions/kenrokuen-garden-tickets",
  kumamotoCastle: "/guides/attractions/kumamoto-castle-tickets",
  asahiyamaZoo: "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
  mtFujiPass: "/guides/transport/mt-fuji-pass",
};
const rowGuide = (p: AttractionPrice) => ROW_TICKET_PAGE[p.id] ?? p.href;

const A35_ARTICLES = (() => {
  const byHref = new Map([...attractionArticles, ...transportArticles].map((a) => [a.href, a]));
  return A35_TICKET_ROUTES.map((href) => byHref.get(href)).filter((a): a is NonNullable<typeof a> => Boolean(a));
})();
const LINKED_FROM_ROWS = new Set(attractionPrices.map(rowGuide).filter(Boolean));
const shortTitle = (title: string) => title.split(/ 20\d\d|:| \(/)[0].trim();
function a35ForCity(key: CityKey) {
  return A35_ARTICLES.filter((a) => (key === "other" ? !["tokyo", "osaka", "kyoto"].includes(a.city) : a.city === key)).filter(
    (a) => !LINKED_FROM_ROWS.has(a.href),
  );
}
const A35_EXTRA_COUNT = CITY_TABLES.reduce((n, c) => n + a35ForCity(c.key).length, 0);

/** ค่าใช้จ่ายเที่ยวโตเกียว 1 วัน (ตัวเลขเดียวกับฉบับภาษาอังกฤษ) */
const TOKYO_DAYS = [
  {
    day: "วันที่เน้นที่เที่ยวฟรี",
    plan: "จุดชมวิวศาลาว่าการกรุงโตเกียว (ฟรี) สวนชินจูกุเกียวเอ็น ¥500 พิพิธภัณฑ์แห่งชาติโตเกียว ¥1,000 Tokyo Subway Ticket 24 ชม. ¥1,000",
    total: "¥2,500",
  },
  {
    day: "หอคอยและพิพิธภัณฑ์สัตว์น้ำ",
    plan: "Tokyo Skytree เริ่มต้น ¥1,800 พิพิธภัณฑ์สัตว์น้ำสุมิดะ ¥2,700 Tokyo Tower ¥1,500 รถไฟใต้ดิน 24 ชม. ¥1,000",
    total: "เริ่มต้น ¥7,000",
  },
  {
    day: "teamLab และ Shibuya Sky",
    plan: "teamLab Planets เริ่มต้น ¥3,800 Shibuya Sky ก่อน 15:00 ¥2,700 (รอบพระอาทิตย์ตก ¥3,400) รถไฟใต้ดิน 24 ชม. ¥1,000",
    total: "เริ่มต้น ¥7,500 (รอบพระอาทิตย์ตก ¥8,200)",
  },
  {
    day: "วันเที่ยวโตเกียวดิสนีย์",
    plan: "1-Day Passport ของโตเกียวดิสนีย์แลนด์หรือดิสนีย์ซี ราคาตามวัน",
    total: "¥8,900–¥12,400 (เฉพาะตั๋ว)",
  },
];

function groupRange(group: PriceGroup): string {
  const mins = priceRows.filter((r) => r.group === group && r.adultMinYen).map((r) => r.adultMinYen as number);
  if (!mins.length) return "ฟรี";
  const sorted = [...mins].sort((a, b) => a - b);
  const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : Math.round((sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2);
  return `${yen(sorted[0])}–${yen(sorted[sorted.length - 1])} (ค่ามัธยฐาน ${yen(mid)})`;
}

const sanrioAdult = LOCAL.sanrioPuroland?.adult ?? PRICES.sanrioPuroland.adult;

const faqItems: FaqItem[] = [
  {
    q: "ค่าเข้าสถานที่ท่องเที่ยวในญี่ปุ่นปี 2026 ราคาเท่าไร?",
    a: `ตั๋วของสถานที่ยอดนิยมสำหรับผู้ใหญ่อยู่ที่ ¥1,500 ถึง ¥12,400 ได้แก่ Tokyo Tower ¥1,500 Tokyo Skytree เริ่มต้น ¥1,800 Shibuya Sky ตั๋วออนไลน์ก่อน 15:00 ¥2,700 Ghibli Park วันธรรมดา ¥3,300 teamLab Borderless เริ่มต้น ¥3,400 teamLab Planets เริ่มต้น ¥3,800 Studio Pass 1 วันของ Universal Studios Japan ¥8,400–¥11,900 ตามวัน และ 1-Day Passport ของโตเกียวดิสนีย์แลนด์หรือดิสนีย์ซี ¥8,900–¥12,400 ตามวัน (เว็บไซต์อย่างเป็นทางการ ตรวจสอบเมื่อ ${MAJOR_DATE}) ในสถานที่ที่เสียเงิน ${S.paidCount} แห่งของตารางทั้งหมดในหน้านี้ ค่ามัธยฐานของตั๋วผู้ใหญ่ราคาขั้นต่ำคือ ${yen(S.medianAdultYen)} ตรวจสอบจากเว็บไซต์ของผู้ดำเนินการแต่ละแห่ง (ล่าสุดเมื่อ ${AS_OF}) ถูกที่สุดคือ ${names(S.cheapestPaid)} ที่ ${yen(S.minPaidYen)} ส่วนที่ราคาเริ่มต้นสูงที่สุดคือ ${names(S.dearest)} ที่ ${yen(S.maxPaidYen)}${S.dearest[0]?.pricing === "variable" ? " ขึ้นไป ราคาตามวัน" : ""} แยกตามประเภท: ${GROUP_ORDER.map((g) => `${localGroupLabel(g, PRICE_GROUP_LABELS[g].label, LOCALE)} ${groupRange(g)}`).join(", ")} มี ${S.freeCount} แห่งที่ไม่เก็บค่าเข้าเลย และพิพิธภัณฑ์ สวนสัตว์ สวน และปราสาทของรัฐหลายแห่งให้เด็กเข้าฟรี`,
  },
  {
    q: "สถานที่ท่องเที่ยวไหนในญี่ปุ่นต้องจองล่วงหน้า?",
    a: "สถานที่มีชื่อ 5 แห่งต้องซื้อตั๋วก่อนเดินทางถึง ได้แก่ โตเกียวดิสนีย์แลนด์และดิสนีย์ซี (เปิดขายล่วงหน้า 2 เดือน เวลา 14:00 ตามเวลาญี่ปุ่น) Universal Studios Japan, Ghibli Park (เปิดขายทีละเดือนในวันที่ 10 เวลา 14:00 ตามเวลาญี่ปุ่น) Ghibli Museum และ teamLab Planets ซึ่งขายเฉพาะตั๋วแบบระบุวันหรือรอบเวลา และไม่ขายที่ประตูทางเข้า teamLab Borderless ควรจองทันทีที่กำหนดวันเดินทางได้ เพราะซื้อหน้างานมีค่าธรรมเนียมเพิ่ม ¥200 ส่วน Shibuya Sky ต้องจองเฉพาะรอบพระอาทิตย์ตก ล่วงหน้า 2 สัปดาห์ และ Tokyo Skytree ซื้อล่วงหน้าถูกกว่า ¥500 Tokyo Tower และวัด ปราสาท สวน และพิพิธภัณฑ์ส่วนใหญ่เข้าได้เลยในราคาเดียวกัน",
  },
  {
    q: "เที่ยวโตเกียว 1 วันมีค่าใช้จ่ายเท่าไร?",
    a: "ค่าเข้าชมรวมกับ Tokyo Subway Ticket 24 ชม. (¥1,000) อยู่ที่ประมาณ ¥2,500 สำหรับวันที่เน้นที่เที่ยวฟรี (จุดชมวิวศาลาว่าการกรุงโตเกียว สวนชินจูกุเกียวเอ็น ¥500 พิพิธภัณฑ์แห่งชาติโตเกียว ¥1,000) และ ¥7,000 ถึง ¥8,200 สำหรับวันที่มีที่เที่ยวเสียเงิน เช่น teamLab Planets (เริ่มต้น ¥3,800) และ Shibuya Sky (¥2,700 หรือ ¥3,400 สำหรับรอบพระอาทิตย์ตก) วันเที่ยวโตเกียวดิสนีย์ใช้ ¥8,900–¥12,400 สำหรับ 1-Day Passport อย่างเดียว ไม่รวมค่าอาหาร ที่พัก และค่ารถไฟไปไมฮามะ",
  },
  {
    q: "สถานที่ท่องเที่ยวไหนในญี่ปุ่นที่ตั๋วขายหมด?",
    a: "มี 3 แบบ แบบแรกคือรอบพระอาทิตย์ตกของ Shibuya Sky ซึ่งหมดก่อนหลังแต่ละวันเปิดขายล่วงหน้า 2 สัปดาห์ เวลา 00:00 ตามเวลาญี่ปุ่น แบบที่สองคือตั๋วแบบระบุรอบเวลาของ teamLab ซึ่ง teamLab เองระบุว่าอาจขายหมด โดยเฉพาะ Biovortex Kyoto ในวันเสาร์อาทิตย์และวันหยุด แบบที่สามคือตั๋ว Ghibli โดย Ghibli Park เปิดขายวันที่ของทั้งเดือนในวันที่ 10 เวลา 14:00 ตามเวลาญี่ปุ่น ล่วงหน้า 2 เดือน และ Ghibli Museum ไม่ขายตั๋วหน้างาน โตเกียวดิสนีย์และ Universal Studios Japan ขายเฉพาะตั๋วแบบระบุวัน และดิสนีย์ไม่ขายที่ประตูทางเข้า ตั๋วของวันที่คุณจะไปจึงเป็นสิทธิ์ในการเข้าสวน ส่วน Tokyo Tower และ Tokyo Skytree มีตั๋ววันเดียวกันขาย",
  },
  {
    q: "ต้องจองตั๋วสถานที่ท่องเที่ยวในญี่ปุ่นล่วงหน้าไหม?",
    a: `สำหรับสถานที่ใหญ่ ต้องจอง โตเกียวดิสนีย์แลนด์และดิสนีย์ซี, Universal Studios Japan, Ghibli Park, Ghibli Museum และ teamLab Planets ขายเฉพาะตั๋วแบบระบุวัน หรือไม่ขายที่ประตูทางเข้า จึงควรจองก่อนเดินทาง Shibuya Sky ต้องจองเฉพาะรอบพระอาทิตย์ตก และ Tokyo Skytree ซื้อล่วงหน้าถูกกว่า ¥500 จาก ${ROW_COUNT} แห่งในหน้านี้ มี ${S.mustBook.length} แห่งที่ขายเฉพาะตั๋วแบบระบุวันหรือรอบเวลาซึ่งต้องซื้อก่อนเดินทางถึง ได้แก่ ${names(S.mustBook)} ${S.noSameDay.length ? `${names(S.noSameDay)} ไม่ขายตั๋ววันเดียวกันที่ประตูทางเข้าเลย ` : ""}อีก ${attractionPrices.filter((p) => p.booking === "Advised").length} แห่งควรจอง เพราะรอบเวลาอาจขายหมดหรือซื้อออนไลน์ถูกกว่า และอีก ${S.noBooking.length} แห่งเข้าได้เลย Universal Studios Japan ก็ขายเฉพาะ Studio Pass แบบระบุวันเช่นกัน ราคาตามปฏิทินของร้านค้าอย่างเป็นทางการอยู่ที่ ¥8,400–¥11,900 ตามวัน`,
  },
  {
    q: "สถานที่ท่องเที่ยวไหนในญี่ปุ่นขึ้นราคาในปี 2026?",
    a: `ในตารางนี้มี ${REVISED_2026.length} แห่งที่ประกาศปรับค่าเข้าชมปี 2026 บนเว็บไซต์อย่างเป็นทางการของตัวเอง: ${REVISED_2026.map((r) => `${nameOf(r.id)} (${LOCAL[r.id]?.revised?.note ?? r.revisionNote} มีผลตั้งแต่ ${d(r.revisedOn)})`).join(", ")} ตารางนี้ลงเฉพาะการปรับราคาที่ผู้ดำเนินการประกาศเอง`,
  },
  {
    q: "ซื้อตั๋วสถานที่ท่องเที่ยวออนไลน์ถูกกว่าไหม?",
    a: `บางแห่งถูกกว่าใบละ ¥100 ถึง ¥500 Shibuya Sky ตั๋วออนไลน์ ${PRICES.shibuyaSky.adult} เทียบกับที่เคาน์เตอร์ ${PRICES.shibuyaSky.atDoor} (ก่อน 15:00 / ตั้งแต่ 15:00) เคาน์เตอร์ของ Tokyo Skytree มีค่าธรรมเนียมเพิ่ม ¥500 และ teamLab Borderless กับ Top Deck Tour ของ Tokyo Tower ซื้อหน้างานแพงกว่า ¥200 พิพิธภัณฑ์กลางแจ้งฮาโกเน่ซื้อออนไลน์ถูกกว่า ¥200 และตั๋วอิเล็กทรอนิกส์ของปราสาทมัตสึโมโตะถูกกว่าตั๋วกระดาษ ¥100 Main Deck ของ Tokyo Tower ราคา ${PRICES.tokyoTower.adult} ทั้งสองช่องทาง และค่าเข้าวัดกับพิพิธภัณฑ์ส่วนใหญ่ไม่มีราคาออนไลน์แยก สำหรับโตเกียวดิสนีย์ USJ, Ghibli Park และ teamLab Planets ตั๋วออนไลน์ไม่ได้ถูกกว่า แต่เป็นทางเดียวที่จะเข้าได้`,
  },
  {
    q: "ซื้อพาสหรือซื้อตั๋วสถานที่ท่องเที่ยวแยกในญี่ปุ่น แบบไหนถูกกว่า?",
    a: "ขึ้นอยู่กับพาส และพาส 4 แบบในตารางเทียบพาสมีจุดที่เริ่มคุ้มชัดเจน Tokyo Subway Ticket ใช้กับการเดินทางเท่านั้น เมื่อเทียบกับค่าโดยสาร Tokyo Metro เที่ยวละ ¥178 ถึง ¥324 แบบ 24 ชม. ราคา ¥1,000 เริ่มคุ้มเมื่อนั่ง 5–6 เที่ยวภายในช่วงเวลาที่ใช้ได้ Osaka Amazing Pass ราคา ¥3,500 เทียบกับค่าเข้าชมโดยตรง ปราสาทโอซาก้า (¥1,200) Umeda Sky Building (¥2,000) และ Tombori River Cruise (¥2,000) รวมราคาหน้างาน ¥5,200 แต่ใช้กับ Universal Studios Japan และไคยูคังไม่ได้ Hakone Free Pass 2 วัน ราคา ¥7,100 คุ้มถ้านั่งครบวงรอบ เพราะกระเช้าลอยฟ้าอย่างเดียวเที่ยวเดียว ¥2,000 ส่วน WEST QR Kansai Area Pass คุ้มหรือไม่ขึ้นอยู่กับการนั่งช่วงสนามบิน พาสที่ซื้อสำหรับวันที่เที่ยวน้อยแทบไม่เคยคุ้ม",
  },
  {
    q: "ทำไมตั๋วญี่ปุ่นใบเดียวกันจึงเห็นราคาไม่เท่ากัน?",
    a: `เพราะ ${S.variable.length} แห่งจาก ${ROW_COUNT} แห่งในหน้านี้ตั้งราคาตามวันหรือช่วงเวลาของวัน ไม่ใช่ราคาคงที่ ตารางจึงแสดงช่วงราคาหรือราคาเริ่มต้นของแห่งเหล่านั้น Day Passport ของ Sanrio Puroland ราคา ${sanrioAdult} ส่วน LEGOLAND Japan และฟูจิคิว ไฮแลนด์ราคาต่างกันหลายพันเยนตามปฏิทิน และ Shibuya Sky แพงขึ้นตั้งแต่ 15:00 สำหรับตั๋วแบบนี้ การเลื่อนวันไป 1 วันประหยัดได้มากกว่าการเทียบราคาระหว่างช่องทางซื้อ`,
  },
  {
    q: "สถานที่ท่องเที่ยวในญี่ปุ่นมีราคาเด็กไหม?",
    a: "เกือบทุกแห่งมี แต่ช่วงอายุแตกต่างกันตามสถานที่ คอลัมน์เด็กในตารางระบุช่วงอายุของแต่ละแห่ง วัดและพิพิธภัณฑ์มักแบ่งตามนักเรียนประถมและมัธยมต้น จุดชมวิวเริ่มเก็บเงินตั้งแต่อายุประมาณ 4–6 ปี และสวนสนุกนับวัยรุ่นเป็นเยาวชน สถานที่ของรัฐหลายแห่งให้เด็กอายุระดับมัธยมต้นลงไปเข้าฟรี เช่น สวนชินจูกุเกียวเอ็น พิพิธภัณฑ์เอโดะ-โตเกียว พิพิธภัณฑ์อนุสรณ์สันติภาพ ปราสาทนาโกย่า และสวนสัตว์อาซาฮิยามะ และพิพิธภัณฑ์แห่งชาติโตเกียวกับปราสาทฮิเมจิ (ตั้งแต่มีนาคม 2026) ให้ทุกคนที่อายุต่ำกว่า 18 ปีเข้าฟรี Osaka Amazing Pass ไม่มีพาสสำหรับเด็ก",
  },
  {
    q: "ราคาในหน้านี้อัปเดตแค่ไหน และนำไปใช้ต่อได้ไหม?",
    a: `ทุกแถวมีวันที่ตรวจสอบราคาและลิงก์ไปยังหน้าอย่างเป็นทางการ จาก ${ROW_COUNT} แห่ง ตรวจสอบเมื่อ ${AS_OF} จำนวน ${FRESH} แห่ง ที่เหลือใช้ค่าที่ตรวจสอบอย่างเป็นทางการครั้งล่าสุด เพราะอ่านหน้าของผู้ดำเนินการในวันนั้นไม่ได้ และระบุไว้ในแถวนั้น ${POLICY} ตารางทั้งหมดเป็นไฟล์ CSV ฟรีภายใต้สัญญาอนุญาต CC BY 4.0 โปรดอ้างอิง URL ของหน้านี้และวันที่ตรวจสอบ`,
  },
];

/** FAQPage ใส่ 5 คำถามที่หน้านี้ตั้งใจตอบ (5 ข้อเดียวกับฉบับภาษาอังกฤษ) */
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[6], faqItems[3], faqItems[2]];

const MUST_BOOK_NAMES = names(S.mustBook);

const BOOK_SAME_DAY_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "โรงแรมใกล้สถานีชินจูกุ",
    ctaLabel: "ดูโรงแรมย่านชินจูกุบน Klook →",
    why: "ตั๋วดิสนีย์ Ghibli และ teamLab ใช้ได้เฉพาะวันที่ระบุเมื่อซื้อ ที่พักคืนนั้นจึงเป็นอีกการจองที่ต้องให้ตรงวัน",
  },
  {
    label: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่",
    ctaLabel: "ดูทัวร์ฟูจิและฮาโกเน่ →",
    why: "ทัวร์รถบัสฟูจิและฮาโกเน่ขายตามวันเหมือนตั๋วแบบระบุรอบเวลา จึงจองไปพร้อมกันได้",
  },
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "Shibuya Sky, Skytree, Tokyo Tower และ teamLab ทั้งสองแห่งในโตเกียวเดินทางถึงกันด้วยรถไฟใต้ดิน แบบ 72 ชม. ใช้กับทุกสายของ Tokyo Metro และ Toei ได้",
  },
  {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ในโอซาก้าใช้กับปราสาทโอซาก้า Umeda Sky Building เรือล่องแม่น้ำ และรถไฟใต้ดินได้ ใช้กับ Universal Studios Japan ไม่ได้ ต้องซื้อตั๋วแยก",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM ญี่ปุ่น →",
    why: "ตั๋วดิสนีย์ Ghibli Park, teamLab และ USJ ที่ซื้อออนไลน์ต้องเปิด QR โค้ดบนโทรศัพท์ที่ประตูทางเข้า จึงต้องมีอินเทอร์เน็ตมือถือตั้งแต่วันที่เดินทางถึง",
  },
];
const sameDayItems: KlookTripPrepItem[] = attractionPricesSameTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, BOOK_SAME_DAY_COPY[i]),
);

const TRIP_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่",
    ctaLabel: "ดูทัวร์ฟูจิและฮาโกเน่ →",
    why: "โตเกียว: ทัวร์รถบัสฟูจิและฮาโกเน่ขายตามวันเหมือนตั๋วแบบระบุรอบเวลาด้านบน จึงจองไปพร้อมกันได้",
  },
  {
    label: "ทัวร์ 1 วัน เกียวโตและนารา: วัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนารา",
    ctaLabel: "ดูทัวร์เกียวโตและนารา →",
    why: "เกียวโตและโอซาก้า: เที่ยววัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนาราในวันเดียว เหมาะกับแผนการเดินทางในคันไซก่อนหรือหลังวันไป USJ",
  },
  {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "โอซาก้า: ใช้กับสถานที่ท่องเที่ยวในโอซาก้าและการเดินทางในเมืองของวันนั้นได้ ใช้กับ Universal Studios Japan ไม่ได้ ต้องซื้อตั๋วแยก",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM ญี่ปุ่น →",
    why: "ตั๋วแบบระบุรอบเวลาที่ซื้อออนไลน์จะได้เป็นตั๋วอิเล็กทรอนิกส์หรือ QR โค้ด และต้องเปิดบนโทรศัพท์ที่ประตูทางเข้า จึงต้องมีอินเทอร์เน็ตมือถือตั้งแต่วันที่เดินทางถึง",
  },
];
const tripItems: KlookTripPrepItem[] = attractionsHubSameTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_COPY[i]));

const NEXT_STEP = [
  {
    kind: "ทัวร์ 1 วัน จากโตเกียว",
    title: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่",
    why: "สถานีที่ 5 ของภูเขาไฟฟูจิ ฮาโกเน่ และทะเลสาบอาชิ ด้วยรถบัสภายในวันเดียว ขายตามวัน จึงควรดูวันเดินทางก่อน",
    cta: "ดูทัวร์ 1 วัน →",
    href: K(fujiHakoneDayTour.url),
  },
  {
    kind: "ตั๋วในโตเกียว",
    title: "ตั๋ว Tokyo Skytree",
    why: "ตั๋วแบบระบุเวลาสำหรับจุดชมวิวระดับ 350 ม. และเลือกชุดรวมระดับ 450 ม. ได้ในหน้าจองเดียวกัน",
    cta: "ดูตั๋ว Skytree →",
    href: K(skytreeTicket.url),
  },
  {
    kind: "ที่พักในโตเกียว",
    title: `โรงแรมย่าน${HOTEL_AREAS.shinjuku.name.th}`,
    why: HOTEL_AREAS.shinjuku.feature.th,
    cta: "ดูโรงแรมบน Klook →",
    href: hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE),
  },
  {
    kind: "ที่พักในโอซาก้า",
    title: `โรงแรมย่าน${HOTEL_AREAS.namba.name.th}`,
    why: "ที่พักสำหรับวันที่ไป USJ และใช้พาสโอซาก้า อยู่บนรถไฟใต้ดินสาย Midosuji และเป็นสถานีปลายทางของรถไฟ Rapi:t จากสนามบินคันไซ",
    cta: "ดูโรงแรมบน Klook →",
    href: hotelAreaUrl(HOTEL_AREAS.namba, LOCALE),
  },
];

/** แถวหนึ่งของตาราง ช่องที่ไม่มีข้อมูลเว้นว่างไว้ ไม่เดา */
function PriceRow({ price }: { price: AttractionPrice }) {
  const row = priceRows.find((r) => r.id === price.id)!;
  const L = LOCAL[price.id];
  const guide = rowGuide(price);
  return (
    <tr>
      <td className={styles.tdProvider}>
        {guide ? (
          <Guide en={guide} style={LINK}>
            {L.name}
          </Guide>
        ) : (
          <strong>{L.name}</strong>
        )}
        <span style={{ ...muted, fontSize: "0.78rem" }}>
          {L.ticket} · {L.area}
        </span>
      </td>
      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
        {L.adult}
        {L.atDoor && <span style={muted}>หน้างาน {L.atDoor}</span>}
        {price.pricing === "variable" && <span style={muted}>ราคาเปลี่ยนตามวันและช่วงเวลา</span>}
      </td>
      <td className={styles.tdPrice} style={{ fontWeight: 500 }}>
        {L.child ?? ""}
        {L.childAges && <span style={muted}>{L.childAges}</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        {price.sameDay ? <strong>{SAME_DAY_LABEL[price.sameDay] ?? price.sameDay}</strong> : <span style={{ color: "var(--text-muted)" }}>ไม่ได้ประกาศ</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        <strong>{BOOKING_LABEL[price.booking] ?? price.booking}</strong>
        {L.bookingNote && <span style={{ ...muted, fontSize: "0.78rem" }}>{L.bookingNote}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>{L.hours ?? ""}</td>
      <td style={{ fontSize: "0.8rem" }}>
        <span style={{ whiteSpace: "nowrap" }}>{d(price.checked)}</span>
        <a href={price.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ ...muted, textDecoration: "underline" }}>
          {L.localSource}
        </a>
        {L.revised && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            ปรับราคา {d(L.revised.date)}: {L.revised.note}
          </span>
        )}
        {row.changedOn && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            เปลี่ยนจากที่ตรวจสอบเมื่อ {d(row.previousChecked)} ({L.previousAdultLocal})
          </span>
        )}
        {L.note && <span style={muted}>{L.note}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>
        {guide && (
          <Guide en={guide} style={{ ...LINK, display: "block" }}>
            คู่มือของเรา →
          </Guide>
        )}
        {L.klook && (
          <KlookLink
            href={K(L.klook.url)}
            target="_blank"
            rel={KLOOK_REL}
            style={{ ...ACCENT, display: "block", marginTop: "0.3rem" }}
          >
            {L.klook.label} →
          </KlookLink>
        )}
      </td>
    </tr>
  );
}

function PassComparison() {
  return (
    <section id="pass-or-single-tickets" className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>พาสหรือตั๋วแยก</span>
      <h2 className={styles.sectionTitle}>ควรซื้อพาสเมืองแทนตั๋วแยกแต่ละแห่งไหม?</h2>
      <p className={styles.bodyText}>
        ควรซื้อก็ต่อเมื่อพาสใช้แทนสิ่งที่คุณต้องจ่ายอยู่แล้ว สำหรับ 3 ใน 4 แบบด้านล่าง เกณฑ์ทั้งหมดคือการเข้าสถานที่ที่เสียเงิน 2 แห่ง หรือนั่งรถไฟใต้ดินระยะสั้น 5 เที่ยวในวันเดียว พาสที่ซื้อสำหรับวันที่เที่ยวน้อย หรือวันที่เน้นสถานที่ที่พาสใช้ไม่ได้ จะแพงกว่าตั๋วแยกที่ใช้แทน
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["พาส", "ใช้กับอะไรได้", "เริ่มคุ้มเมื่อ", "ราคาอย่างเป็นทางการ", "ซื้อ"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PASS_ROWS.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>
                    <Guide en={row.href} style={LINK}>
                      {row.pass}
                    </Guide>
                  </td>
                  <td style={{ fontSize: "0.86rem" }}>{row.covers}</td>
                  <td style={{ fontSize: "0.86rem" }}>{row.breakEven}</td>
                  <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>
                    {row.price}
                    <span style={muted}>{row.source}</span>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                      {row.cta}
                    </KlookLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        ราคาพาสและค่าโดยสารที่ใช้เทียบเป็นราคาของผู้ดำเนินการเอง วันที่ตรวจสอบอยู่ในคอลัมน์ราคา คอลัมน์ซื้อลิงก์ไปที่ Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม เราไม่ระบุราคาของ Klook เพราะราคาเปลี่ยนตามวัน
      </p>
    </section>
  );
}

function DayTours() {
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>ทัวร์หรือตั๋ว</span>
      <h2 className={styles.sectionTitle}>ทัวร์ 1 วันถูกกว่าซื้อตั๋วเองไหม?</h2>
      <p className={styles.bodyText}>
        ถ้าดูแค่ค่าเข้าชม ไม่ถูกกว่า แต่นั่นไม่ใช่การเทียบที่ถูกต้อง ค่าเข้าวัด ศาลเจ้า และปราสาทในตารางตามเมืองด้านบนอยู่ที่ ¥300 ถึง ¥2,500 จึงไม่มีทัวร์พร้อมไกด์ไหนถูกกว่านั้น สิ่งที่ทัวร์ 1 วันใช้แทนคือทุกอย่างรอบ ๆ ได้แก่ ที่นั่งบนรถบัสออกจากโตเกียว เรือข้ามฟากหรือรถบัสขึ้นเขา และการจัดลำดับของวันที่ถ้าไปเองต้องเปลี่ยนรถ 4 ครั้งและดูตารางเวลา
      </p>
      <p className={styles.bodyText}>
        ดังนั้นสิ่งที่ควรอ่านในหน้าจองคือสิ่งที่รวมในทัวร์ ไม่ใช่ราคา แต่ละทัวร์ต่างกันว่าค่าเข้าวัดรวมอยู่ในการจองหรือต้องจ่ายในวันนั้น โดยค่าเข้าวิหารพระใหญ่ที่วัดโทไดจิ ¥800 เป็นตัวอย่างที่ชัดที่สุดในตารางตามเมืองด้านบน และต่างกันว่าช่วงที่ต้องเสียเงินของเส้นทาง เช่น กระเช้าลอยฟ้าฮาโกเน่ ¥2,000 และเรือในทะเลสาบอาชิ ¥1,200 รวมอยู่หรือไม่ ทัวร์ที่รวมสิ่งเหล่านี้ให้มากกว่าแค่การพาไปถึงที่หมาย
      </p>
      <ul className={styles.pickList}>
        {TOUR_ROWS.map((tour) => (
          <li key={tour.url}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{tour.title}</strong>: {tour.covers}{" "}
              <KlookLink href={tour.url} target="_blank" rel={KLOOK_REL} style={{ ...ACCENT, whiteSpace: "nowrap" }}>
                {tour.cta}
              </KlookLink>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        ลิงก์เหล่านี้ไปที่ Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม แต่ละรายการระบุสิ่งที่หน้าจองเขียนไว้ว่ารวมในทัวร์ ราคาและจำนวนที่ว่างขึ้นอยู่กับ Klook จึงควรตรวจสอบในหน้าจองตามวันที่ของคุณ
      </p>
    </section>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThJapanAttractionTicketPricesPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>{ANSWER}</p>
          <div className={styles.heroBadges}>
            {[`สถานที่ท่องเที่ยว ${ROW_COUNT} แห่ง`, "ราคาอย่างเป็นทางการเท่านั้น", `ตรวจสอบถึง ${AS_OF}`, "CSV ฟรี"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <p className={styles.bodyText} style={{ fontSize: "1.02rem" }}>
          ตั๋วสถานที่ท่องเที่ยวยอดนิยมของญี่ปุ่นในปี 2026 สำหรับผู้ใหญ่อยู่ที่ ¥1,500 ถึง ¥12,400 ตั้งแต่ Tokyo Tower (¥1,500) จนถึง 1-Day Passport ของโตเกียวดิสนีย์แลนด์หรือดิสนีย์ซี (¥8,900–¥12,400 ตามวัน) ตรวจสอบข้อมูลจากเว็บไซต์ของผู้ดำเนินการแต่ละแห่งเมื่อ {MAJOR_DATE} Tokyo Skytree เริ่มต้น ¥1,800 Shibuya Sky ¥2,700 (ตั้งแต่ 15:00 ¥3,400) Ghibli Park วันธรรมดา ¥3,300 teamLab Borderless เริ่มต้น ¥3,400 teamLab Planets เริ่มต้น ¥3,800 และ Studio Pass 1 วันของ Universal Studios Japan ¥8,400–¥11,900 ตามวัน โตเกียวดิสนีย์ USJ, Ghibli Park, Ghibli Museum และ teamLab Planets ต้องจองก่อนเดินทาง เพราะทั้ง 5 แห่งขายเฉพาะตั๋วแบบระบุวัน teamLab Borderless และรอบพระอาทิตย์ตกของ Shibuya Sky ควรจองทันทีที่กำหนดวันเดินทางได้ ส่วน Tokyo Tower และ Skytree ซื้อในวันนั้นได้ ด้านล่างเทียบราคาอย่างเป็นทางการ {ROW_COUNT} รายการตามเมือง ได้แก่ โตเกียว โอซาก้า เกียวโต และภูมิภาคอื่น พร้อมลิงก์หน้าตั๋วแยกอีก {A35_EXTRA_COUNT} หน้าใต้แต่ละเมือง ค่าใช้จ่ายรวมของทั้งทริปดูได้ใน{" "}
          <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>คู่มืองบเที่ยวญี่ปุ่น</Guide> และ{" "}
          <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>คู่มือค่าใช้จ่ายเที่ยวโตเกียว</Guide>
        </p>

        <Disclosure />

        {/* ตั๋วหลัก */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตั๋วหลัก</span>
          <h2 className={styles.sectionTitle}>ค่าเข้าสถานที่ท่องเที่ยวในญี่ปุ่นปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตั้งแต่ Tokyo Tower ¥1,500 ไปจนถึง Studio Pass ของ USJ ¥8,400–¥11,900 และ 1-Day Passport ของโตเกียวดิสนีย์ ¥8,900–¥12,400 โดยตั๋วจุดชมวิวและ teamLab อยู่ระหว่างนั้นที่ ¥1,800–¥3,800 ราคาเป็นเรื่องง่าย สิ่งที่ใช้วางแผนจริงคือ 3 คอลัมน์เรื่องการจอง ได้แก่ ต้องจองล่วงหน้าไหม ตั๋วหมดไหม และประตูทางเข้าขายตั๋ววันเดียวกันไหม
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "ผู้ใหญ่ (อย่างเป็นทางการ)", "จองล่วงหน้า?", "ตั๋วหมดไหม?", "ตั๋ววันเดียวกัน?", "จอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={BOTTOM_LINE}>
                      <strong>
                        สรุป: ที่นักเดินทางส่วนใหญ่ควรจองล่วงหน้าคือ โตเกียวดิสนีย์, Universal Studios Japan, Ghibli Park, Ghibli Museum และ teamLab Planets
                      </strong>{" "}
                      ทั้ง 5 แห่งไม่ขายตั๋วที่ประตูทางเข้า จอง teamLab Borderless และรอบพระอาทิตย์ตกของ Shibuya Sky เมื่อกำหนดวันเดินทางได้ ส่วน Tokyo Tower และ Skytree ซื้อในวันนั้น
                    </td>
                  </tr>
                  {MAJOR_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>
                        <Guide en={row.href} style={LINK}>
                          {row.name}
                        </Guide>
                        <span style={muted}>{row.ticket}</span>
                      </td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bookAhead}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sellsOut}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        <KlookLink href={row.klookUrl} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          {row.klookLabel} บน Klook →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>ตรวจสอบล่าสุด: {MAJOR_DATE}</strong> (กฎการเปิดขายของ Ghibli Park และ Ghibli Museum ตรวจสอบเมื่อ 29 พฤศจิกายน 2026 และ 11 พฤศจิกายน 2026) ช่วงราคาของดิสนีย์สำหรับ 9 ธันวาคม 2026 ถึง 6 มีนาคม 2027 และของ USJ สำหรับ 9 ธันวาคม 2026 ถึง 9 กุมภาพันธ์ 2027 มาจากปฏิทินราคาอย่างเป็นทางการของแต่ละสวน หน้าอย่างเป็นทางการ:{" "}
            {MAJOR_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {s.label}
                </a>
              </span>
            ))}
            {" "}ราคาเป็นของผู้ดำเนินการเอง คอลัมน์จองลิงก์ไปที่ Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม และเราไม่ระบุราคาของ Klook เพราะเปลี่ยนตามวัน ควรซื้อตั๋วเหล่านี้จากช่องทางซื้อไหน ดูได้ใน{" "}
            <Guide en="/guides/attractions/klook-vs-kkday-japan" className={tools.inlineLink}>Klook vs KKday</Guide>
            {" "}สถานที่อื่นทั้งหมดอยู่ในตารางด้านล่าง และใน{" "}
            <Guide en="/guides/attractions" className={tools.inlineLink}>คู่มือสถานที่ที่ต้องจองล่วงหน้า</Guide>
          </p>
        </section>

        <KlookSameDayCards
          heading="จองก่อนเดินทาง: สิ่งที่ควรจองสำหรับวันที่ตั๋วกำหนดไว้แล้ว"
          cards={BOOK_BEFORE_CARDS}
          footnote={
            <>
              การเทียบพาสกับตั๋วแยกอยู่ในหัวข้อ{" "}
              <a href="#pass-or-single-tickets" className={tools.inlineLink}>ควรซื้อพาสเมืองแทนตั๋วแยกแต่ละแห่งไหม?</a>{" "}
              ด้านล่าง ส่วนรายละเอียดของพาสรถไฟใต้ดินอยู่ใน{" "}
              <Guide en="/guides/attractions/tokyo-subway-ticket" className={tools.inlineLink}>คู่มือ Tokyo Subway Ticket</Guide>
            </>
          }
        />

        {/* ขั้นต่อไป: ฉบับภาษาไทยของ <NextStepCards /> (lib/next-step.ts) ในฉบับภาษาอังกฤษ */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นต่อไป</span>
          <h2 className={styles.sectionTitle}>จองอะไรเพิ่มสำหรับทริปเดียวกัน: ทัวร์ ตั๋ว และที่พัก</h2>
          <p className={styles.bodyText}>ตารางบอกราคาของตั๋วแต่ละใบ ด้านล่างคือรายการที่นักเดินทางมักจองพร้อมตั๋วสำหรับทริปเดียวกัน</p>
          <div className={styles.sameDayGrid}>
            {NEXT_STEP.map((card) => (
              <KlookLink key={card.href} href={card.href} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์เหล่านี้ไปที่ Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาและจำนวนที่ว่างขึ้นอยู่กับ Klook จึงควรเลือกวันเดินทางในหน้าจองเพื่อตรวจสอบ
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จองล่วงหน้าหรือไม่</span>
          <h2 className={styles.sectionTitle}>สถานที่ท่องเที่ยวไหนในญี่ปุ่นต้องจองล่วงหน้า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โตเกียวดิสนีย์, Universal Studios Japan, Ghibli Park, Ghibli Museum และ teamLab Planets ต้องจอง ควรจองก่อนเดินทาง จุดชมวิวต้องจองเฉพาะเมื่ออยากได้รอบพระอาทิตย์ตก หรืออยากเลี่ยงค่าธรรมเนียมเพิ่มที่เคาน์เตอร์ ส่วนวัด ปราสาท และพิพิธภัณฑ์ส่วนใหญ่เข้าได้เลย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จองล่วงหน้า?", "สถานที่", "เหตุผล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PREBOOK_ROWS.map((row, i) => (
                    <tr key={row.answer}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.answer}</strong> : row.answer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.which}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>ตรวจสอบล่าสุด: {MAJOR_DATE}</strong> จากหน้าอย่างเป็นทางการเดียวกับตารางด้านบน (teamLab Biovortex Kyoto:{" "}
            <a href="https://art.team-lab.cn/en/e/kyoto" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              หน้า teamLab เกียวโต
            </a>
            {" "}11 พฤศจิกายน 2026) วันเปิดขายของตั๋วแต่ละแบบอยู่ในคู่มือของแต่ละแห่ง:{" "}
            <Guide en="/guides/attractions/shibuya-sky-tickets" className={tools.inlineLink}>Shibuya Sky</Guide>,{" "}
            <Guide en="/guides/attractions/ghibli-park-tickets" className={tools.inlineLink}>Ghibli Park</Guide>,{" "}
            <Guide en="/guides/attractions/tokyo-disney-tickets" className={tools.inlineLink}>ตั๋วดิสนีย์แลนด์โตเกียว</Guide> และ{" "}
            <Guide en="/guides/attractions/usj-tickets-express-pass" className={tools.inlineLink}>USJ</Guide>{" "}
            Warner Bros. Studio Tour ที่เนริมะขายตั๋วแบบระบุวันและรอบเวลาถึงวันสิ้นสุดที่ประกาศไว้เท่านั้น จึงควรดู{" "}
            <Guide en="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={tools.inlineLink}>ตั๋ว Warner Bros. Studio Tour Tokyo</Guide>{" "}
            ก่อนกำหนดวันนั้น
          </p>
        </section>

        <section id="online-vs-gate" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ออนไลน์หรือหน้างาน</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วสถานที่ท่องเที่ยวออนไลน์ถูกกว่าไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            บางแห่งถูกกว่าใบละ ¥200 ถึง ¥500 เคาน์เตอร์ของ Tokyo Skytree มีค่าธรรมเนียมเพิ่ม ¥500 Shibuya Sky ที่เคาน์เตอร์แพงกว่า ¥300 และ teamLab Borderless กับ Top Deck Tour ของ Tokyo Tower ซื้อหน้างานแพงกว่า ¥200 สำหรับโตเกียวดิสนีย์ USJ, Ghibli Park และ teamLab Planets ตั๋วออนไลน์ไม่ใช่ทางเลือกที่ถูกกว่า แต่เป็นทางเดียว ส่วน Main Deck ของ Tokyo Tower ราคา ¥1,500 ทั้งสองช่องทาง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตั๋ว", "ออนไลน์ (อย่างเป็นทางการ)", "ที่เคาน์เตอร์", "ส่วนต่าง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={BOTTOM_LINE}>
                      <strong>สรุป: ซื้อออนไลน์ประหยัดได้มากที่สุด ¥200–¥500 สิ่งที่สำคัญคือการจองรอบเวลาให้ได้</strong>
                    </td>
                  </tr>
                  {ONLINE_VS_GATE.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.online}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.gate}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>ตรวจสอบล่าสุด: {MAJOR_DATE}</strong> จาก{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              shibuya-scramble-square.com
            </a>
            ,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyo-skytree.jp
            </a>
            ,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamlab.art
            </a>{" "}
            และ{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyotower.co.jp
            </a>
            {" "}สถานที่อื่นที่ประกาศราคาหน้างานไว้ มีราคาหน้างานอยู่ในตารางด้านล่างด้วย
          </p>
        </section>

        <KlookTripPrep
          label="จองสำหรับวันเดียวกัน"
          heading="ควรจองอะไรสำหรับวันเดียวกับที่ใช้ตั๋ว"
          intro="ตั๋วด้านบนกำหนดวันเดินทางของคุณแล้ว ด้านล่างคือส่วนอื่นของวันเดียวกันที่จองออนไลน์ได้ก่อนเดินทาง"
          items={sameDayItems}
          headingLevel={3}
        />

        <section id="tokyo-sightseeing-day-cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>1 วันในโตเกียว</span>
          <h2 className={styles.sectionTitle}>เที่ยวโตเกียว 1 วันมีค่าใช้จ่ายเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ประมาณคนละ ¥2,500 ถึง ¥8,200 สำหรับค่าเข้าชมและตั๋วรถไฟใต้ดิน 24 ชม. ขึ้นอยู่กับจำนวนที่เที่ยวเสียเงินที่ใส่ในวันนั้น วันเที่ยวโตเกียวดิสนีย์ใช้ ¥8,900–¥12,400 สำหรับ 1-Day Passport อย่างเดียว ค่าอาหารและที่พักแยกต่างหาก ซึ่งรวมไว้ใน{" "}
            <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>คู่มือค่าใช้จ่ายเที่ยวโตเกียว</Guide>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["แผนเที่ยว 1 วัน", "ตั๋ว (ผู้ใหญ่ อย่างเป็นทางการ)", "ค่าเข้าชม + รถไฟใต้ดิน"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={BOTTOM_LINE}>
                      <strong>สรุป: ตั้งงบ ¥2,500 สำหรับวันที่เน้นที่เที่ยวฟรี และ ¥7,000–¥8,200 สำหรับวันที่มีที่เที่ยวเสียเงิน</strong>{" "}
                      Tokyo Subway Ticket 24 ชม. (¥1,000) ใช้กับทุกสายของ Tokyo Metro และ Toei ระหว่างสถานที่เหล่านี้ได้
                    </td>
                  </tr>
                  {TOKYO_DAYS.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider}>{row.day}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>ตรวจสอบล่าสุด: {MAJOR_DATE}</strong> สำหรับ Tokyo Tower, Tokyo Skytree, teamLab, Shibuya Sky และโตเกียวดิสนีย์ (หน้าอย่างเป็นทางการอยู่ใต้ตารางตั๋วด้านบน) จุดชมวิวศาลาว่าการกรุงโตเกียว สวนชินจูกุเกียวเอ็น พิพิธภัณฑ์แห่งชาติโตเกียว พิพิธภัณฑ์สัตว์น้ำสุมิดะ และ Tokyo Subway Ticket มีวันที่ตรวจสอบและลิงก์อย่างเป็นทางการของตัวเองในตารางโตเกียวด้านล่าง ค่าใช้จ่ายทั้งทริปดูได้ใน{" "}
            <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>คู่มืองบเที่ยวญี่ปุ่น</Guide>{" "}
            <KlookLink href={K(tokyoSubwayTicket.url)} target="_blank" rel={KLOOK_REL} style={ACCENT}>
              Tokyo Subway Ticket บน Klook →
            </KlookLink>
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคาอย่างเป็นทางการที่ตรวจสอบ</p>
                <p className={styles.verdictStatValue}>{ROW_COUNT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ค่ามัธยฐานตั๋วผู้ใหญ่ (เสียเงิน {S.paidCount} แห่ง)</p>
                <p className={styles.verdictStatValue}>{yen(S.medianAdultYen)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ต้องจองล่วงหน้า</p>
                <p className={styles.verdictStatValue}>{S.mustBook.length}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ขึ้นราคาอย่างเป็นทางการในปี 2026</p>
                <p className={styles.verdictStatValue}>{REVISED_2026.length}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> สถานที่ท่องเที่ยวส่วนใหญ่ในญี่ปุ่นเข้าได้เลย จาก {ROW_COUNT} แห่งด้านล่าง มีเพียง {S.mustBook.length} แห่งที่ขายเฉพาะตั๋วแบบระบุวันหรือรอบเวลาซึ่งต้องซื้อล่วงหน้า ได้แก่ {MUST_BOOK_NAMES} มี {S.variable.length} แห่งที่ราคาเปลี่ยนตามวันหรือช่วงเวลาของวัน ตัวเลขในตารางจึงเป็นราคาขั้นต่ำหรือช่วงราคา ตั๋วเสียเงินที่ถูกที่สุดคือ {names(S.cheapestPaid)} ที่ {yen(S.minPaidYen)} ส่วนที่ราคาเริ่มต้นสูงที่สุดคือ {names(S.dearest)} ที่ {yen(S.maxPaidYen)} วันและเวลาที่แต่ละแห่งเปิดขายอยู่ใน{" "}
              <Guide en="/guides/attractions" style={LINK}>
                ตั๋วสถานที่ท่องเที่ยวญี่ปุ่น: ที่ไหนต้องจองล่วงหน้า
              </Guide>
            </p>
          </div>
        </div>

        <KlookTripPrep
          label="จองสำหรับทริปเดียวกัน"
          heading="ทัวร์ พาส และอินเทอร์เน็ตมือถือที่ควรจองพร้อมตั๋ว"
          intro="ถ้าคุณกำลังจองตั๋วที่ต้องซื้อล่วงหน้าในคำตอบด้านบน ด้านล่างคือส่วนอื่นของทริปเดียวกันที่จองออนไลน์ได้ก่อนเดินทาง"
          items={tripItems}
          headingLevel={3}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การปรับราคา</span>
          <h2 className={styles.sectionTitle}>ค่าเข้าสถานที่ท่องเที่ยวญี่ปุ่นที่ขึ้นราคาในปี 2026</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ในตารางนี้มี {REVISED_2026.length} แห่งที่ประกาศปรับค่าเข้าชมปี 2026 บนเว็บไซต์อย่างเป็นทางการของตัวเอง เราลงเฉพาะการปรับราคาที่ผู้ดำเนินการประกาศ ถ้าประกาศไม่ได้ระบุราคาเดิม แถวนั้นจะเขียนไว้แทนการคาดเดา วันที่หลัง {AS_OF} คือการปรับราคาที่ประกาศแล้วแต่ยังไม่มีผล
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "มีผลตั้งแต่", "สิ่งที่เปลี่ยน", "ราคาผู้ใหญ่ตอนนี้", "แหล่งที่มา"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REVISED_2026.map((r) => {
                    const L = LOCAL[r.id];
                    return (
                      <tr key={r.id}>
                        <td className={styles.tdProvider}>
                          {r.href ? (
                            <Guide en={r.href} style={LINK}>
                              {L.name}
                            </Guide>
                          ) : (
                            <strong>{L.name}</strong>
                          )}
                          <span style={muted}>{L.area}</span>
                        </td>
                        <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
                          {d(r.revisedOn)}
                          {r.revisedOn! > S.lastChecked! && <span style={muted}>ประกาศแล้ว ยังไม่มีผล</span>}
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>{L.revised?.note ?? r.revisionNote}</td>
                        <td className={styles.tdPrice}>{L.adult}</td>
                        <td style={{ fontSize: "0.8rem" }}>
                          <a href={r.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                            {L.localSource}
                          </a>
                          <span style={muted}>ตรวจสอบเมื่อ {d(r.checked)}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            เมื่อเทียบกับค่าที่เราตรวจสอบครั้งก่อน มี {WITH_HISTORY.length} แถวที่เคยตรวจสอบบนเว็บไซต์นี้มาก่อน{" "}
            {S.changed.length === 0
              ? `และไม่มีแถวใดเปลี่ยนในการตรวจสอบเมื่อ ${AS_OF} การขึ้นราคาด้านบนอยู่ในคู่มือของเราแล้ว หรือจะมีผลภายหลัง`
              : `และ ${S.changed.length} แถวเปลี่ยน (${names(S.changed)}) ซึ่งทำเครื่องหมาย "เปลี่ยนจากที่ตรวจสอบเมื่อ" ไว้ในตาราง`}{" "}
            การปรับราคาของปีก่อน ๆ ที่ผู้ดำเนินการยังประกาศไว้ (กระเช้าลอยฟ้าฮาโกเน่ ตุลาคม 2025 ปราสาทโอซาก้าและปราสาทมัตสึโมโตะ เมษายน 2025 ศาลเจ้าคาสุงะไทฉะ ตุลาคม 2024) แสดงไว้ในแถวของแต่ละแห่งด้านล่าง
          </p>
        </section>

        <div className={styles.verdictBox} style={{ marginTop: "1.5rem" }}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>ก่อนจองตั๋ว</span>
          </div>
          <div className={styles.verdictBody}>
            <ul className={styles.pickList}>
              {BEFORE_BOOKING.map((item) => (
                <li key={item.title}>
                  <span className={styles.proIcon}>▸</span>
                  <span>
                    <strong>{item.title}</strong>: {item.body}{" "}
                    {item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && ", "}
                        <Guide en={link.href} style={LINK}>
                          {link.label} →
                        </Guide>
                      </span>
                    ))}
                    {" "}
                    {item.klook.map((product, i) => (
                      <span key={product.url}>
                        {i > 0 && ", "}
                        <KlookLink href={product.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          {product.label} →
                        </KlookLink>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0.75rem 0 0" }}>
              ลิงก์ Klook ในส่วนนี้เป็นลิงก์พันธมิตร ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม เราไม่ระบุราคาของ Klook เพราะราคาเปลี่ยนตามวัน จึงควรตรวจสอบในหน้าจองตามวันเดินทางของคุณ
            </p>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีอ่านตาราง</span>
          <h2 className={styles.sectionTitle}>ราคาอย่างเป็นทางการ และวันที่ตรวจสอบแต่ละรายการ</h2>
          <p className={styles.bodyText}>
            ตัวเลขทั้งหมดเป็นราคาของผู้ดำเนินการเอง ตรวจสอบจากเว็บไซต์อย่างเป็นทางการ ได้แก่ สถานที่ วัดหรือศาลเจ้า และเมืองหรือจังหวัดที่ดูแลสถานที่ของรัฐ ไม่ใช่ราคาของช่องทางซื้ออื่น ทุกแถวระบุวันที่ตรวจสอบและลิงก์ไปยังหน้านั้น ถ้าผู้ดำเนินการไม่ได้ประกาศ หรืออ่านหน้าเว็บไม่ได้ ช่องนั้นจะเว้นว่างไว้แทนการคาดเดา {ROW_COUNT - FRESH} แถวที่ตรวจสอบซ้ำเมื่อ {AS_OF} ไม่ได้ ใช้ค่าที่ตรวจสอบอย่างเป็นทางการครั้งล่าสุดและระบุไว้
          </p>
          <p className={styles.bodyText}>
            &quot;ผู้ใหญ่&quot; คือค่าเข้าชมผู้ใหญ่ปกติ สำหรับ {S.variable.length} แห่งที่ราคาเปลี่ยนตามวัน คือช่วงราคาหรือราคาเริ่มต้นที่ผู้ดำเนินการประกาศ ค่ามัธยฐานด้านบนใช้ราคาผู้ใหญ่ขั้นต่ำของแต่ละแถวที่เสียเงิน &quot;ต้องจองล่วงหน้า&quot; หมายถึงผู้ดำเนินการขายเฉพาะตั๋วแบบระบุวันหรือรอบเวลาล่วงหน้า &quot;แนะนำให้จอง&quot; หมายถึงรอบเวลาอาจขายหมด หรือราคาออนไลน์ถูกกว่า
          </p>
        </section>

        {CITY_TABLES.map((city) => {
          const rows = cityRows(city);
          if (!rows.length) return null;
          const paid = rows.filter((r) => r.adultMinYen).map((r) => r.adultMinYen as number);
          const must = rows.filter((r) => r.booking === "Required");
          const free = rows.filter((r) => r.adultMinYen === 0 || r.adult === "Free");
          const more = a35ForCity(city.key);
          const mustList = must.map((p) => nameOf(p.id)).join(", ");
          const cheapest = rows.filter((r) => r.adultMinYen === Math.min(...paid));
          const walkUp = rows.filter((r) => r.sameDay === "Yes").length;
          return (
            <Fragment key={city.key}>
              <section id={`${city.key}-ticket-prices`} className={styles.comparisonSection}>
                <span className={styles.sectionLabel}>{city.label} · ตั๋ว {rows.length} รายการ</span>
                <h2 className={styles.sectionTitle}>{city.h2}</h2>
                <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                  {`ราคาอย่างเป็นทางการ ${rows.length} รายการ${paid.length ? ` ตั๋วผู้ใหญ่ราคาขั้นต่ำ ${yen(Math.min(...paid))} ถึง ${yen(Math.max(...paid))}` : ""}${free.length ? ` เข้าฟรี ${free.length} แห่ง` : ""} `}
                  {must.length
                    ? `${mustList} ขายเฉพาะตั๋วแบบระบุวันหรือรอบเวลา ควรจองก่อนเดินทางถึง`
                    : "ไม่มีแห่งไหนที่ต้องจองก่อนเดินทางถึง"}
                  {city.key === "osaka" && " ส่วน Universal Studios Japan ซึ่งราคาเปลี่ยนตามวันและขายเฉพาะตั๋วแบบระบุวัน อยู่ในตารางตั๋วด้านบนสุดของหน้านี้"}
                </p>
                <div className={styles.tableWrap}>
                  <div className={styles.tableScroll}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {["สถานที่", "ผู้ใหญ่ (อย่างเป็นทางการ)", "เด็ก", "ตั๋ววันเดียวกัน?", "จองล่วงหน้า?", "เวลาเปิด", "วันที่ตรวจสอบ / แหล่งที่มา", "ลิงก์"].map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={8} style={BOTTOM_LINE}>
                            <strong>
                              {`สรุป (${city.label}): ${must.length ? `ต้องจองล่วงหน้า ${must.length} แห่ง` : "ไม่มีแห่งที่ต้องจองล่วงหน้า"} ขายตั๋ววันเดียวกัน ${walkUp} แห่ง`}
                            </strong>
                            {cheapest.length > 0 && ` ค่าเข้าแบบเสียเงินที่ถูกที่สุดคือ ${names(cheapest)} ที่ ${yen(cheapest[0].adultMinYen)}`}
                            {" แห่งที่ต้องจองล่วงหน้าเรียงไว้ก่อน"}
                          </td>
                        </tr>
                        {rows.map((price) => (
                          <PriceRow key={price.id} price={price} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {more.length > 0 && (
                  <>
                    <p className={styles.bodyText} style={{ margin: "1.25rem 0 0.5rem", fontWeight: 600 }}>
                      {city.key === "other" ? "ตั๋วและพาสอื่น ๆ ทั่วญี่ปุ่น" : `ตั๋วและพาสอื่น ๆ ใน${city.label}`} (แต่ละรายการมีหน้าของตัวเอง):
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "0.5rem 1.25rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      {more.map((a) => {
                        const t = localPageText(a.href, shortTitle(a.title), a.desc, LOCALE);
                        return (
                          <li key={a.href}>
                            <Guide en={a.href} style={LINK}>
                              {t.title}
                            </Guide>
                            <span style={muted}>{t.desc}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      ราคาในหน้าเหล่านี้ตรวจสอบจากเว็บไซต์ของผู้ดำเนินการแต่ละแห่งเมื่อ 27–28 พฤศจิกายน 2026 และทุกหน้ามีลิงก์แหล่งที่มาอย่างเป็นทางการ
                    </p>
                  </>
                )}
              </section>
            </Fragment>
          );
        })}

        <PassComparison />
        <DayTours />

        <p className={styles.bodyText} style={{ fontSize: "0.85rem" }}>
          <strong>ตรวจสอบล่าสุด: {AS_OF}</strong> {POLICY} ถ้าผู้ดำเนินการเปลี่ยนราคาระหว่างการตรวจสอบแต่ละครั้ง ข้อมูลบนเว็บไซต์ของผู้ดำเนินการถูกต้อง และตารางนี้ล้าสมัย วันที่และลิงก์ในทุกแถวมีไว้ให้คุณตรวจสอบได้
        </p>

        <BookingEsimCard lead="จองตั๋วเรียบร้อยแล้ว เตรียมอินเทอร์เน็ตมือถือก่อนเดินทางถึงด้วย" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไม่มีในตาราง</span>
          <h2 className={styles.sectionTitle}>ตรวจสอบแล้ว แต่ไม่มีราคาอย่างเป็นทางการให้บันทึก</h2>
          <p className={styles.bodyText}>
            สถานที่เหล่านี้ตรวจสอบบนเว็บไซต์อย่างเป็นทางการเมื่อ {AS_OF} และไม่ได้ใส่ในตาราง แทนที่จะใช้ตัวเลขจากแหล่งอื่น
          </p>
          <div className={styles.stepsList}>
            {unpricedAttractions.map((raw, i) => {
              const item = localizeUnpriced(raw, LOCALE);
              return (
                <div key={item.id} className={styles.stepCard}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div className={styles.stepBody}>
                    <p className={styles.stepTitle}>
                      {item.href ? (
                        <Guide en={item.href} style={{ color: "var(--text)" }}>
                          {item.name} →
                        </Guide>
                      ) : (
                        item.name
                      )}{" "}
                      <span style={{ fontWeight: 400, color: "var(--text-muted)", fontSize: "0.85rem" }}>
                        ({item.area}, {item.status === "closed" ? "ปิดทำการแล้ว" : "อ่านหน้าเว็บไม่ได้"})
                      </span>
                    </p>
                    <p className={styles.stepDesc}>
                      {item.reason}{" "}
                      <a href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                        หน้าอย่างเป็นทางการ
                      </a>
                    </p>
                  </div>
                </div>
              );
            })}
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>{unpricedAttractions.length + 1}</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>
                  <Guide en="/guides/attractions/sumo-tokyo-tickets" style={{ color: "var(--text)" }}>
                    ตั๋วการแข่งขันซูโม่ (Grand Sumo) →
                  </Guide>
                </p>
                <p className={styles.stepDesc}>
                  ราคาที่นั่งต่างกันตามระดับที่นั่งและวันแข่งขัน และการขายอย่างเป็นทางการเปิดตามกำหนดการ ไม่ได้มีราคาตายตัว จึงไม่มีค่าเข้าชมเดียวให้ลงในตาราง คู่มือของเราอธิบายระดับที่นั่งไว้
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ข้อมูล</span>
          <h2 className={styles.sectionTitle}>ดาวน์โหลดและอ้างอิงข้อมูลนี้</h2>
          <p className={styles.bodyText}>
            ตารางทั้งหมด (ทุกสถานที่ ราคาผู้ใหญ่และเด็ก ช่วงอายุ ราคาหน้างาน ประเภทราคา กฎการจอง การขายตั๋ววันเดียวกัน เวลาเปิด การปรับราคาที่ประกาศ ค่าที่ตรวจสอบครั้งก่อน วันที่ตรวจสอบ และ URL แหล่งที่มา) เป็นไฟล์ CSV ฟรี:{" "}
            <a href={PRICE_CSV_PATH} className={tools.inlineLink} download>
              japan-attraction-prices.csv
            </a>{" "}
            ({ROW_COUNT} รายการ เป็นภาษาอังกฤษ) นำไปใช้ต่อได้ภายใต้สัญญาอนุญาต{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>{" "}
            โดยใส่ลิงก์กลับมาที่หน้านี้
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>อ้างอิงข้อมูลนี้</strong>
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--paper-alt, #f6f5f2)",
              border: "1px solid var(--rule)",
              borderRadius: "var(--radius-sm)",
              padding: "0.8rem 1rem",
              fontSize: "0.85rem",
              userSelect: "all",
            }}
          >
            {CITE}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ฉบับย่อ: {ANSWER}
          </p>
          <p className={styles.bodyText}>
            <strong>ตรวจสอบล่าสุด: {AS_OF}</strong> {POLICY} แถวที่ตัวเลขเปลี่ยนจะเก็บค่าที่ตรวจสอบครั้งก่อนไว้เป็นประวัติ คอลัมน์ previous_adult_price และ changed_since_previous_check ใน CSV จึงแสดงว่าอะไรเปลี่ยนและเปลี่ยนเมื่อไร ราคาอินเทอร์เน็ตมือถือที่รวบรวมแบบเดียวกันดูได้ใน{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>ตัวติดตามราคา eSIM ญี่ปุ่น</Guide>
          </p>
        </section>

        <p className={styles.bodyText}>
          ฟูจิคิว ไฮแลนด์ราคาเปลี่ยนตามวันและเข้าสวนฟรี การเทียบ Free Pass 1 วันกับการจ่ายรอบละ ¥2,000 สำหรับรถไฟเหาะใหญ่ ชุดตั๋วพร้อมรถบัส Toku-Q Pack และตารางพาสทั้งหมดอยู่ใน{" "}
          <Guide en="/guides/attractions/fuji-q-highland-tickets">คู่มือตั๋วฟูจิคิว ไฮแลนด์</Guide>
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <Related
          items={[
            { href: "/guides/attractions", title: "ตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026: ที่ไหนต้องจองล่วงหน้า และจองเมื่อไร (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "เที่ยวปราสาทฮิเมจิไปเช้าเย็นกลับ (2026): ค่าเข้าชม ¥2,500 และเวลาเดินทางจากโอซาก้าและเกียวโต (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "ตั๋วพิพิธภัณฑ์สัตว์น้ำชูราอุมิ โอกินาว่า 2026: ราคา เวลาเปิด การเดินทาง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "เที่ยวโตเกียว (2026): ที่ไหนควรจองล่วงหน้า ที่ไหนไปได้เลย (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-observation-decks", title: "จุดชมวิวโตเกียว 2026: Shibuya Sky vs Skytree vs Tokyo Tower" },
            { href: "/th/guides/attractions/tokyo-disney-tickets", title: "ตั๋วดิสนีย์แลนด์โตเกียว (2026): บัตรระบุวัน และเลือกแลนด์หรือซี" },
            { href: "/th/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี คุ้มไหม" },
            { href: "/about", title: "วิธีตรวจสอบราคาของเว็บไซต์นี้ (ภาษาอังกฤษ)" },
          ]}
        />
      </div>
    </>
  );
}
