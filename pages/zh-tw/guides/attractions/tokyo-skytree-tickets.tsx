// 繁體中文 edition of /guides/attractions/tokyo-skytree-tickets. Mirrors the English page
// block for block as of 2026-11-01 (same sections, tables, Klook / GetYourGuide CTAs and
// blocks in the same order); every figure comes from the English page or from
// lib/attraction-prices.ts — nothing was re-checked or added for this edition.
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
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const ROUTE = "/zh-tw/guides/attractions/tokyo-skytree-tickets";
// Re-synced with the English guide on 2026-11-10 (answer-first opening, question headings,
// hours and cancellation table, three FAQs). Figures from lib/attraction-prices.ts and
// en.tokyo-skytree.jp, read 10 Nov 2026.
// R02 (19 Nov 2026): re-synced with the English rewrite — answer-first paragraph, weekday /
// weekend / on-the-day price table, 350 vs 450 table, Skytree vs Shibuya Sky vs Tokyo Tower
// table, five-question FAQPage. Figures are the English page's (en.tokyo-skytree.jp/ticket/,
// /open-hours/day_hours/ and tokyotower.co.jp/fee/, read 19 Nov 2026).
// R05 (2026-11-29): re-synced with the English rewrite — real weekday / weekend / peak prices
// from the official web-ticket calendar (lib/skytree-prices.ts, shared with the English page),
// date-band table, Fast Skytree Ticket section (none on sale, no priority admission), official
// crowd-forecast table, Skytree vs Tokyo Tower price table, second Klook button
// (skytreeFastTicket), rickshaw same-day card, FAQPage reset to the English five questions.
// Hours for 29 Nov 2026 (9:00–22:00, last 21:00, sunset 16:27); Tokyo Tower read 29 Nov 2026.
// R01 (2026-12-08): "which ticket to buy", as on the English page — ticket-type table, February
// prices, December sunset (NAOJ), eSIM same-day card; H1 now renders TITLE.
const TITLE = "東京晴空塔門票2026｜350與450價格比較・哪裡買";
const DESC = `東京晴空塔門票價格：350公尺平日${yen(WEEKDAY.deck)}／假日${yen(WEEKEND.deck)}，350＋450聯票${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}，現場加${yen(ON_SITE_FEE)}。用表格比較該買哪一種票。`;

const LOCALE = "zh-tw" as const;
const P = PRICES.tokyoSkytree;
const CHECKED = dateLabel(P.checked, LOCALE);
const FREE = priceLabel("Free", LOCALE);
const SHIBUYA_SKY_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);
const SHIBUYA_SKY_ADULT = priceLabel(PRICES.shibuyaSky.adult, LOCALE);

const SKYTREE_URL = klookFor(skytreeTicket.url, LOCALE);
const SKYTREE_FAST_URL = klookFor(skytreeFastTicket.url, LOCALE);
const SKYTREE_TICKET_URL = "https://en.tokyo-skytree.jp/ticket/";
const SKYTREE_HOURS_URL = "https://en.tokyo-skytree.jp/open-hours/day_hours/";
const TOKYO_TOWER_FEE_URL = "https://www.tokyotower.co.jp/fee/";

const plusFee = (n: number) => yen(n + ON_SITE_FEE);

// R05: real per-date figures from the official web-ticket calendar, as on the English page.
const priceRows = [
  {
    ticket: "結論：350＋450 公尺聯票線上購買，成人",
    weekday: `${yen(WEEKDAY.combo)}（部分日期 ${yen(WEEKDAY_LOW.combo)}）`,
    weekend: yen(WEEKEND.combo),
    sameDay: `平日 ${plusFee(WEEKDAY.combo)}／週末 ${plusFee(WEEKEND.combo)}`,
  },
  {
    ticket: "天望甲板（350 公尺）— 成人（15 歲以上）",
    weekday: `${yen(WEEKDAY.deck)}（部分日期 ${yen(WEEKDAY_LOW.deck)}）`,
    weekend: yen(WEEKEND.deck),
    sameDay: `平日 ${plusFee(WEEKDAY.deck)}／週末 ${plusFee(WEEKEND.deck)}`,
  },
  {
    ticket: "天望甲板（350 公尺）— 兒童（6～14 歲）",
    weekday: `${yen(WEEKDAY.deckChild)}（${yen(WEEKDAY_LOW.deckChild)}）`,
    weekend: yen(WEEKEND.deckChild),
    sameDay: `${plusFee(WEEKDAY.deckChild)}／${plusFee(WEEKEND.deckChild)}`,
  },
  {
    ticket: "350 公尺＋450 公尺聯票 — 兒童（6～14 歲）",
    weekday: `${yen(WEEKDAY.comboChild)}（${yen(WEEKDAY_LOW.comboChild)}）`,
    weekend: yen(WEEKEND.comboChild),
    sameDay: `${plusFee(WEEKDAY.comboChild)}／${plusFee(WEEKEND.comboChild)}`,
  },
  {
    ticket: "旺季日期（12/26～1/3、1/9～1/10）— 成人",
    weekday: `${yen(PEAK.deck)}（350 公尺）／${yen(PEAK.combo)}（聯票）`,
    weekend: `${yen(PEAK.deck)}／${yen(PEAK.combo)}`,
    sameDay: `${plusFee(PEAK.deck)}／${plusFee(PEAK.combo)}`,
  },
  { ticket: "現場加購天望迴廊（450 公尺）— 成人", weekday: "不單獨販售", weekend: "不單獨販售", sameDay: `${yen(GALLERIA_ADD_ON.adult)}（無服務費）` },
  { ticket: "現場加購天望迴廊（450 公尺）— 兒童", weekday: "不單獨販售", weekend: "不單獨販售", sameDay: `${yen(GALLERIA_ADD_ON.child)}（無服務費）` },
  { ticket: "5 歲以下", weekday: FREE, weekend: FREE, sameDay: FREE },
];

// Date bands, 29 Nov 2026 – 31 Jan 2027, official web-ticket calendar read 29 Nov 2026.
const dateRows = [
  { dates: "結論：平日最便宜", deck: `${yen(WEEKDAY_LOW.deck)}～${yen(WEEKDAY.deck)}`, combo: `${yen(WEEKDAY_LOW.combo)}～${yen(WEEKDAY.combo)}` },
  { dates: "大部分平日（週一～週五）", deck: yen(WEEKDAY.deck), combo: yen(WEEKDAY.combo) },
  { dates: "12 月 9 日、16 日，1 月 7 日、12 日", deck: yen(WEEKDAY_LOW.deck), combo: yen(WEEKDAY_LOW.combo) },
  { dates: "週六、週日、12 月 25 日、1 月 11 日", deck: yen(WEEKEND.deck), combo: yen(WEEKEND.combo) },
  { dates: "12 月 23～24 日、1 月 4～6 日", deck: yen(SHOULDER.deck), combo: yen(SHOULDER.combo) },
  { dates: "12 月 26 日～1 月 3 日、1 月 9～10 日", deck: yen(PEAK.deck), combo: yen(PEAK.combo) },
  { dates: "2027 年 2 月（2 月 3 日最便宜；週五與假日較貴）", deck: `${yen(LOWEST.deck)}～${yen(WEEKEND.deck)}`, combo: `${yen(LOWEST.combo)}～${yen(WEEKEND.combo)}` },
];

const floorRows = [
  { item: "結論", deck: "看景色就夠了", galleria: "想登得更高才值得；請買聯票" },
  { item: "高度", deck: "340、345、350 樓層", galleria: "445、450 樓層；最高點 451.2 公尺（Sorakara Point）" },
  { item: "怎麼進去", deck: "所有門票都包含", galleria: "從 350 樓層搭天望迴廊專用電梯；須先有天望甲板門票" },
  {
    item: "成人票價（線上）",
    deck: `平日 ${yen(WEEKDAY.deck)}／週末 ${yen(WEEKEND.deck)}`,
    galleria: `聯票多 ${yen(WEEKDAY.combo - WEEKDAY.deck)}（${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}），或當天加購 ${yen(GALLERIA_ADD_ON.adult)}`,
  },
  { item: "景色", deck: "360 度玻璃展望台俯瞰東京", galleria: "從 445 公尺爬升到 450 公尺的傾斜玻璃迴廊；不可再入場" },
  { item: "人潮與售罄", deck: "依官方人潮預測，每天 17:00–19:00 最擁擠", galleria: "當天加購可能因人數限制暫停販售；聯票已保留入場" },
  { item: "當天服務費", deck: `櫃檯與售票機每張加 ${yen(ON_SITE_FEE)}`, galleria: "加購不收服務費" },
];

// R05: Skytree vs Tokyo Tower, price for price — the English page's vsTowerRows (Tokyo Tower
// from tokyotower.co.jp/fee/, read 29 Nov 2026).
const vsTowerRows = [
  { item: "結論", skytree: "較高，平日貴 ¥700", tower: "較便宜、開得較晚、不必預約" },
  { item: "下層展望台，成人", skytree: `平日 ${yen(WEEKDAY.deck)}／週末 ${yen(WEEKEND.deck)}（350 公尺）`, tower: "Main Deck（150 公尺）¥1,500，不分日期" },
  { item: "上下兩層，成人", skytree: `${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}（350 公尺＋450 公尺）`, tower: "Top Deck Tour（150 公尺＋250 公尺）網路 ¥3,300／櫃檯 ¥3,500" },
  { item: "當天購買", skytree: `每張加 ${yen(ON_SITE_FEE)}`, tower: "Main Deck 同價；Top Deck 櫃檯加 ¥200" },
  { item: "兒童", skytree: `${yen(WEEKDAY.deckChild)}／${yen(WEEKEND.deckChild)}（6～14 歲）；5 歲以下免費`, tower: "高中生 ¥1,200；國小、國中生 ¥900；4 歲起 ¥600" },
  { item: "最後入場", skytree: `${HOURS_ON_CHECK.last}（2026 年 11 月 29 日；依日期而定）`, tower: "Main Deck 22:30，Top Deck Tour 22:15" },
];

const towerRows = [
  {
    deck: "結論",
    price: "想登高就選晴空塔，想在露天觀景台看夕陽就選澀谷SKY，要最便宜、開最晚選東京鐵塔",
    hours: "",
    sunset: "",
  },
  {
    deck: "東京晴空塔（350 公尺／450 公尺）",
    price: `${yen(WEEKDAY.deck)}／${yen(WEEKEND.deck)}（350 公尺，平日／週末）；${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}（350＋450 公尺）；當天另加 ${yen(ON_SITE_FEE)}`,
    hours: `${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}，最後入場 ${HOURS_ON_CHECK.last}（2026 年 11 月 29 日；依日期而異）`,
    sunset: `室內、隔著玻璃；2026 年 11 月 29 日日落 ${HOURS_ON_CHECK.sunset}`,
  },
  {
    deck: "SHIBUYA SKY（229 公尺屋頂）",
    price: `線上 ${SHIBUYA_SKY_ADULT}（15:00 前／15:00 起）`,
    hours: "10:00–22:30，最後入場 21:20",
    sunset: "露天；日落時段屬於較高的票價",
  },
  {
    deck: "東京鐵塔（150 公尺／250 公尺）",
    price: "Main Deck ¥1,500；Top Deck Tour 網路 ¥3,300／櫃檯 ¥3,500",
    hours: "Main Deck 9:00–23:00，最後入場 22:30",
    sunset: "室內展望台；三者中開到最晚",
  },
];

// Same rows as the English guide's visitRows (en.tokyo-skytree.jp, 10 Nov 2026; hours and
// crowd row updated 29 Nov 2026).
const visitRows = [
  { item: "營業時間（2026 年 11 月 29 日）", detail: "9:00–22:00（延長營業），最後入場 21:00；11 月 10 日與 19 日為 10:00–22:00。營業時間按日期公布，可能未經通知變更；最後入場一律為關門前 1 小時。" },
  { item: "更改日期或時段", detail: "不行。須取消後重新購買；聯票與 350 公尺門票之間互換也一樣。" },
  { item: "取消手續費（官方線上票）", detail: "參觀日 31 天前以前 0%，30 天前起至入場時間 20%，入場時間後 100%。購買後 59 分鐘內取消免手續費。" },
  { item: "當天現場購票", detail: `4 樓售票櫃檯與售票機，每張加 ${yen(ON_SITE_FEE)}。可買到的時段依當天而定，可能需要排隊。` },
  { item: "天望迴廊（450 公尺）", detail: "445–450 公尺，最高點 451.2 公尺（Sorakara Point）。由 350 公尺搭天望迴廊專用電梯上去；當天加購可能因人數限制暫停販售。" },
  { item: "人少與人多的時段", detail: "21:00 以及週二至週四的 10:00 最空；每天 17:00–19:00 最擁擠，週末則從 11:00 起就人多——依官方人潮預測頁（2026 年 11 月 29 日）。" },
  { item: "最近車站", detail: "東京晴空塔站（東武晴空塔線）、押上站（半藏門線等）。從淺草約 5 分鐘，從東京站約 20 分鐘。" },
];

const whoFor = [
  {
    title: "只買 350 公尺就夠了，如果…",
    desc: `如果只是想欣賞東京全景，就不需要加購。350 公尺是三層樓的主展望台，光是在這裡，就能將整片關東平原盡收眼底。成人線上購票，大部分平日 ${yen(WEEKDAY.deck)}、週末 ${yen(WEEKEND.deck)}。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h-6l3-7z" />
        <line x1="12" y1="9" x2="12" y2="21" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </svg>
    ),
  },
  {
    title: "加買 450 公尺，如果…",
    desc: `你特別想登上更高處。450 公尺是 Tembo Galleria（天望迴廊），沿著玻璃牆面向上延伸的空中迴廊，通往塔內最高的參觀樓層。線上聯票平日 ${yen(WEEKDAY.combo)}、週末 ${yen(WEEKEND.combo)}；當天在 350 公尺票上加購，要再付 ${yen(GALLERIA_ADD_ON.adult)}。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l8-16 8 16" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
  {
    title: "選晚一點的時段，如果…",
    desc: "比起遠方的地平線，你更想看夜景。2026 年 11 月 29 日展望台營業到 22:00，最後入場 21:00；官方人潮預測把平日 21:00 這個時段列為一天中最空的時段。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "訂票前先決定只買 350 公尺還是買聯票",
    desc: `線上聯票裡的 450 公尺只多 ¥1,200（平日 ${yen(WEEKDAY.combo)} 對 ${yen(WEEKDAY.deck)}），比當天在 350 公尺票上加購的 ${yen(GALLERIA_ADD_ON.adult)} 便宜。只要有一點可能想上天望迴廊，就一開始買聯票。`,
  },
  {
    title: "線上訂指定日期的票",
    desc: `官方購票網站按日期定價：大部分平日 ${yen(WEEKDAY.deck)}／${yen(WEEKDAY.combo)}，週末 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}，新年期間 ${yen(PEAK.deck)}／${yen(PEAK.combo)}。當天在 4 樓售票櫃檯或售票機購票，每張票需額外支付 ${yen(ON_SITE_FEE)} 服務費——這就是提前購票最直接的好處。查核日 2026 年 12 月 8 日。`,
  },
  {
    title: "如果使用海外發行的信用卡，就透過售票平台購票",
    desc: "Klook 賣的是同一張指定時段入場券，結帳介面有中文、拿到的是電子票，可以避開許多旅客在日本景點官網購票時遇到的信用卡付款與語言問題。同一個商品頁也有 350 公尺＋450 公尺聯票。",
  },
  {
    title: "查詢造訪當天的營業時間，不要只看一般時間",
    desc: `晴空塔的營業時間依日期公布，官網也明確註明「營業時間可能未經公告即變更」，最後入場是閉館前一小時。2026 年 11 月 29 日展望台的時間是 ${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}（延長營業），最後入場 ${HOURS_ON_CHECK.last}。`,
  },
];

// The five questions in FAQPage (R05, as on the English page). The older answers stay on the
// page under 更多問題 but are not in the structured data.
const faqItems: FaqItem[] = [
  {
    q: "2026 年東京晴空塔門票多少錢？",
    a: `依官方購票網站 2026 年 12 月與 2027 年 1 月的日期票價，成人線上購票在大部分平日為天望甲板（350 公尺）${yen(WEEKDAY.deck)}、天望甲板＋天望迴廊（450 公尺）聯票 ${yen(WEEKDAY.combo)}，週末為 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}。少數平日為 ${yen(WEEKDAY_LOW.deck)}／${yen(WEEKDAY_LOW.combo)}，12 月 26 日～1 月 3 日為 ${yen(PEAK.deck)}／${yen(PEAK.combo)}。6～14 歲兒童半價，5 歲以下免費。當天在塔內購票每張加 ${yen(ON_SITE_FEE)}。查核日 2026 年 12 月 8 日。`,
  },
  {
    q: "450 公尺天望迴廊值得去嗎？",
    a: `如果登塔的目的就是想站得更高，就值得：它多了一段 445–450 公尺的傾斜玻璃空中迴廊，最高點 451.2 公尺，線上聯票只比單買天望甲板多 ¥1,200（成人平日 ${yen(WEEKDAY.combo)} 對 ${yen(WEEKDAY.deck)}）。如果重點是景色，350 公尺的天望甲板就已足夠。拿不定主意就買聯票：當天加購 450 公尺要 ${yen(GALLERIA_ADD_ON.adult)}，而且官網表示這項販售可能因人數限制暫停。查核日 2026 年 12 月 8 日。`,
  },
  {
    q: "東京晴空塔門票該線上買還是現場買？",
    a: `線上買。當天在 4 樓售票櫃檯或售票機購票，每張票加收 ${yen(ON_SITE_FEE)} 服務費——一家四口合計就是 ¥2,000——而官網也說明當天能買到的時段依當天而定。線上訂指定日期與時段的門票，可同時省掉服務費與櫃檯排隊。請注意更改規定：官方門票無法更改，只能取消；參觀日 31 天前以前取消免費，30 天前起收 20%。查核日 2026 年 12 月 8 日。`,
  },
  {
    q: "12 月想在東京晴空塔看日落，幾點去最好？",
    a: `平日 15:30～16:00 入場。東京 12 月 1～13 日的日落是 ${DEC_SUNSET.early}、20 日 ${DEC_SUNSET.mid}、31 日 ${DEC_SUNSET.late}（日本國立天文台），官方人潮預測把每天 17:00–19:00 列為最擁擠，週五與週末從 16:00 起就人多；最空的是 21:00，以及週二至週四的 10:00。2026 年 12 月 8 日展望台營業 10:00–22:00、最後入場 21:00；營業時間按日期公布，請查詢造訪當天的時間。`,
  },
  {
    q: "東京晴空塔有 Fast Skytree Ticket 或優先入場嗎？",
    a: `沒有。官方 FAQ 寫明「We do not offer priority admission」（不提供優先入場），官方沿革頁也註明 2015 年 2 月 19 日起針對外國旅客推出的 Fast Skytree Ticket 目前已無法購買。Klook 仍以「Fast Ticket」名稱販售 350 公尺＋450 公尺門票，請把它當作一般聯票。想少排隊，就線上訂指定時段的門票，可以避開 4 樓售票隊伍與 ${yen(ON_SITE_FEE)} 服務費。查核日 2026 年 12 月 8 日。`,
  },
];

const moreQuestions: FaqItem[] = [
  {
    q: "東京晴空塔和澀谷SKY 該選哪一個？",
    a: `要高度與視野範圍選晴空塔——350 公尺與 450 公尺的室內玻璃展望台，成人平日 ${yen(WEEKDAY.deck)}。要在澀谷十字路口上方 229 公尺的露天屋頂看夕陽選 SHIBUYA SKY，線上 ${SHIBUYA_SKY_ADULT}，依入場時間而定。第一次造訪、天氣晴朗只選一個的話，晴空塔的全景更遼闊；想拍出大家一眼就認得的澀谷景色，就選澀谷SKY。晴空塔票價查核日 2026 年 12 月 8 日；澀谷SKY ${SHIBUYA_SKY_CHECKED}。`,
  },
  {
    q: "東京晴空塔比東京鐵塔貴嗎？",
    a: `是的。東京鐵塔 Main Deck（150 公尺）成人不分日期 ¥1,500；晴空塔天望甲板（350 公尺）線上購票大部分平日 ${yen(WEEKDAY.deck)}、週末 ${yen(WEEKEND.deck)}。兩座塔的上層展望台方面，東京鐵塔 Top Deck Tour 網路 ¥3,300，晴空塔聯票 ${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}。查核日 2026 年 12 月 8 日。`,
  },
  {
    q: "350 公尺和 450 公尺差在哪裡？",
    a: "350 公尺的 Tembo Deck（天望甲板）是主要觀景區，共分為三層，所有門票都包含。450 公尺是 Tembo Galleria（天望迴廊），沿著玻璃牆面向上延伸的空中迴廊，通往塔內最高的參觀樓層。不能只買 450 公尺的門票：必須先持有 350 公尺的門票，可以在線上購買聯票，或在現場售票機加購（成人 ¥1,400）。",
  },
  {
    q: "450 公尺的票可以線上買嗎？",
    a: `不能單買。官方網站只把 450 公尺放在聯票裡賣；如果已購買 350 公尺門票，到現場才決定加購 450 公尺，就在館內售票機加購，成人 ¥1,400、6～14 歲兒童 ¥700。在線上購買聯票比較划算——成人平日 ${yen(WEEKDAY.combo)}，分兩次買則是 ${yen(WEEKDAY.deck)} 再加 ¥1,400。查核日 ${CHECKED}。`,
  },
  {
    q: "東京晴空塔的營業時間是？",
    a: `東京晴空塔的營業時間依日期公布，並非全年固定，官網也註明「營業時間可能未經公告即變更」，最後入場是閉館前一小時。2026 年 11 月 29 日展望台的時間是 9:00–22:00（延長營業），最後入場 21:00。如果打算在這裡待到晚上，請先查詢造訪當天的營業時間。查核日 ${CHECKED}。`,
  },
  {
    q: "在東京晴空塔看得到富士山嗎？",
    a: "天氣好的時候看得到——而且憑著高度，在東京各展望台中，看到富士山的機率最高。能見度完全看天氣，涼爽乾燥的月份和一天中較早的時段通常比較好。任何一天都沒有保證，如果你是為了眺望富士山而購買聯票，這點值得先記住。",
  },
  {
    q: "東京晴空塔怎麼去？",
    a: "東京晴空塔就位於東武晴空塔線的「東京晴空塔站」和「押上站」上方；押上站有東京地下鐵半藏門線、都營淺草線與京成押上線。押上在東京地鐵通票的範圍內，所以如果已經持有這張通票，搭地鐵前往就不用另外付費。搭淺草線到淺草只有兩站，兩個地方很容易排在同一個下午。",
  },
  {
    q: "東京晴空塔門票可以改日期或時段嗎？",
    a: `不行。官網說明已購買的門票無法更改，要換日期、時段或票種，必須取消後重新購買。官方線上票在參觀日 31 天前以前取消免手續費，30 天前起至入場時間收 20%，入場時間後無法取消；購買後 59 分鐘內取消也不收費。透過旅行社或售票平台買的票，依該賣家的規定處理。查核日 ${CHECKED}。`,
  },
  {
    q: "東京晴空塔兒童票適用幾歲？",
    a: `兒童票適用 6～14 歲（國中生以下）。15 歲起（含高中生）為成人票，5 歲以下免費。查核日 ${CHECKED}。`,
  },
  {
    q: "450 公尺天望迴廊當天會賣完嗎？",
    a: `可能暫停販售。天望迴廊加購票在當天於 350 公尺天望甲板內的售票機販售，官網提醒可能因人數限制而暫停販售。線上買的聯票，已在你預約的時段含 450 公尺入場。查核日 ${CHECKED}。`,
  },
];

// The English page's Around-the-tower block, same four products in the same order.
const tripPrepItems = [
  withKlookLocale(skytreeTripPrep[0], LOCALE, {
    label: "上野／淺草周邊飯店",
    ctaLabel: "在 Klook 查看上野與淺草的飯店 →",
    why: "與晴空塔同在隅田川這一側：上野在山手線上，銀座線從上野通到淺草，押上再搭淺草線兩站就到——晚上看完夜景後，不必橫跨整個東京回飯店。",
  }),
  withKlookLocale(skytreeTripPrep[1], LOCALE, {
    label: "淺草 Kimono Yae 和服租借",
    ctaLabel: "查看淺草和服租借 →",
    why: "同一趟行程的白天部分，只隔兩站：店就在雷門旁邊，商品頁要求 17:30 前歸還——剛好可以安排在晚上登晴空塔之前，兩個行程不會互相衝突。",
  }),
  withKlookLocale(skytreeTripPrep[2], LOCALE, {
    label: "東京隨上隨下觀光巴士（Skyhop Bus）",
    ctaLabel: "查看露天巴士票 →",
    why: "露天雙層觀光巴士的隨上隨下車票，路線包含淺草——如果這一天同時安排淺草寺和晴空塔，會比每段路程分別付地鐵車資更划算。",
  }),
  withKlookLocale(skytreeTripPrep[3], LOCALE, {
    label: "東京地鐵通票（24／48／72小時）",
    ctaLabel: "查看地鐵通票 →",
    why: "押上是半藏門線與都營淺草線的地鐵站，所以 24、48 或 72 小時的東京地鐵與都營通票本身就涵蓋去晴空塔的車程——之後去淺草寺的兩站也包含在內。",
  }),
];

// P01 (14 Nov 2026) / R05 (29 Nov 2026): the same-day cards under the main CTA, as on the
// English page. Translated in the array's index order; rendered in the English order
// [1, 4, 2, 0, 3] — kimono, rickshaw, subway pass, walking tour, cruise — with the eSIM card
// directly after. The pass reuses the label below; the Around-the-tower block drops it so it
// is not listed twice.
const sameDayCardsByIndex: KlookSameDayCard[] = [
  withKlookLocale(skytreeSameDayCards[0], "zh-tw", {"kind":"導覽","label":"淺草、淺草寺半日徒步導覽","ctaLabel":"查看淺草步行導覽 →","why":"由英語導遊帶你走訪雷門、仲見世商店街與淺草寺；從晴空塔搭淺草線兩站就到。"}),
  withKlookLocale(skytreeSameDayCards[1], "zh-tw", {"kind":"和服","label":"和服租借＋髮型設計（愛和服 淺草1號店）","ctaLabel":"查看淺草和服租借 →","why":"租借 6 小時，含髮型設計，店家位於淺草，從晴空塔搭車只要兩站。"}),
  { ...withKlookLocale(skytreeSameDayCards[2], "zh-tw"), label: tripPrepItems[3].label, ctaLabel: tripPrepItems[3].ctaLabel, kind: "票券", why: "押上站有半藏門線與都營淺草線，24／48／72 小時票就能往返晴空塔與淺草。" },
  withKlookLocale(skytreeSameDayCards[3], "zh-tw", {"kind":"遊船","label":"淺草－台場 東京水邊線遊船","ctaLabel":"查看隅田川遊船 →","why":"從晴空塔對岸的淺草出發，沿隅田川一路開到台場——參觀完展望台後可以接著安排的行程。"}),
  withKlookLocale(skytreeSameDayCards[4], "zh-tw", {"kind":"導覽","label":"淺草人力車（えびす屋）","ctaLabel":"查看淺草人力車 →","why":"從雷門出發、繞經淺草寺，30 分鐘到 2 小時；從晴空塔搭淺草線兩站就到。"}),
  withKlookLocale(skytreeSameDayCards[5], "zh-tw", {"kind":"eSIM","label":"日本 eSIM（Klook）","ctaLabel":"查看 Klook 日本 eSIM →","why":"晴空塔門票是指定入場時段的電子票。從機場起就有網路，QR 碼、到押上的地圖與天氣都能在手機上確認。"}),
];
const sameDayCards: KlookSameDayCard[] = [1, 4, 2, 0, 3, 5].map((i) => sameDayCardsByIndex[i]);

const SKYTREE_CANCEL_URL = "https://en.tokyo-skytree.jp/ticket/cancel/";

// R01 (2026-12-08): ticket types side by side, the same rows as the English page.
const ticketTypeRows = [
  {
    ticket: "結論：天望甲板（350 公尺），線上，平日",
    price: `${yen(WEEKDAY.deck)}（少數日期 ${yen(WEEKDAY_LOW.deck)}）`,
    slot: "訂票時指定日期與入場時段",
    cancel: "不可更改；31 天前以前免費取消，30 天前起 20%",
    bestFor: "大多數初次造訪：用最少的錢看 360° 景色",
  },
  {
    ticket: "聯票：天望甲板＋天望迴廊（350＋450 公尺），線上",
    price: `平日 ${yen(WEEKDAY.combo)}／週末 ${yen(WEEKEND.combo)}`,
    slot: "指定日期與入場時段",
    cancel: "同官方規定",
    bestFor: "以高度為目的；450 公尺只加 ¥1,200（當天加購為 ¥1,400）",
  },
  {
    ticket: "當日票（4 樓櫃檯、售票機）",
    price: `線上票價＋${yen(ON_SITE_FEE)}（350 公尺 ${plusFee(WEEKDAY.deck)}／${plusFee(WEEKEND.deck)}）`,
    slot: "只剩當天剩餘時段；可能要排隊",
    cancel: "當場入場用",
    bestFor: "晴天臨時決定",
  },
  {
    ticket: "Fast Skytree Ticket（優先入場）",
    price: "已停售",
    slot: "—",
    cancel: "—",
    bestFor: "已停售；官方 FAQ 表示沒有優先入場",
  },
  {
    ticket: "代售電子票（Klook 等）",
    price: "請看商品頁",
    slot: "結帳時選日期與時段（與官方相同）",
    cancel: "依代售商規定，不是官方的 31 天規定",
    bestFor: "中文結帳介面、海外信用卡",
  },
];
const aroundTowerItems = tripPrepItems.filter((item) => !sameDayCards.some((card) => card.url === item.url));

const tourPicks = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "東京晴空塔＋墨田水族館套票",
    desc: "展望台加上位於塔下晴空街道商場內的水族館，一張票就能搞定",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "東京觀光巴士一日遊",
    desc: "有導覽的巴士行程，繞行皇居外苑、淺草與東京晴空塔，附多語言語音導覽",
  }),
  withKlookLocale(fujiHakoneDayTour, LOCALE, {
    title: "富士山＋箱根一日遊",
    desc: "富士山五合目搭配箱根火山區與蘆之湖，從東京出發一天來回",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京晴空塔門票" }];

const CROWD_DAYS = ["時段", "週一", "週二", "週三", "週四", "週五", "週六", "週日／假日"];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTokyoSkytreePage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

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
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            官方日期行事曆上的平日與週末票價、350 公尺天望甲板與 450 公尺天望迴廊的比較、Fast Skytree Ticket
            現在的狀況，以及官方人潮預測中最擁擠的時段。
          </p>
          <div className={styles.heroBadges}>
            {["官方日期票價", "350 公尺 vs 450 公尺", "人潮預測"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* R01 (2026-12-08): the answer in the first body paragraph, ahead of the boxes */}
        <p className={styles.bodyText}>
          東京晴空塔門票在官網線上指定日期與時段購買，成人（15 歲以上，含高中生）天望甲板（350 公尺）平日{" "}
          {yen(WEEKDAY.deck)}、週末 {yen(WEEKEND.deck)}，天望甲板＋天望迴廊（450 公尺）聯票 {yen(WEEKDAY.combo)}／
          {yen(WEEKEND.combo)}；6～14 歲（國小、國中生）半價，為 {yen(WEEKDAY.deckChild)}／{yen(WEEKEND.deckChild)}、聯票{" "}
          {yen(WEEKDAY.comboChild)}／{yen(WEEKEND.comboChild)}（官方購票網站行事曆，2026 年 12 月 8 日查核）。當天在塔內購票每張多付{" "}
          {yen(ON_SITE_FEE)}，Fast Skytree Ticket 也已停售。大多數人最適合的是平日的 350 公尺天望甲板線上票；只有想站上
          450 公尺本身就是目的時，才選聯票。
        </p>

        {/* R01: the ticket-type comparison, bottom line first */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>選票</span>
          <h2 className={styles.sectionTitle}>東京晴空塔門票該買哪一種？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            平日線上購買天望甲板（350 公尺）、成人 {yen(WEEKDAY.deck)}，適合大多數人；其他選項不是更貴，就是沒有比官方線上票多出什麼。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "成人票價（官方）", "日期與時段", "更改／取消", "適合誰"].map((h) => (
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
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">官方購票網站行事曆</a>、
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>、
            <a href={SKYTREE_CANCEL_URL} target="_blank" rel="noopener">{SKYTREE_CANCEL_URL}</a>、
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>。門票頁的「¥1,800 起／¥3,000
            起」是行事曆上最便宜的日期（只有 2027 年 2 月 3 日）；12 月平日為 {yen(WEEKDAY_LOW.deck)}～{yen(WEEKDAY.deck)}。
          </p>
        </section>
        <p className={styles.bodyText}>
          還不確定要不要選晴空塔？
          <Link href="/zh-tw/guides/attractions/tokyo-observation-decks">澀谷SKY 與晴空塔比較</Link>
          把它和澀谷SKY 的露天屋頂、東京鐵塔與新宿的免費展望台並排比較。晴空塔附近的淺草也有
          <Link href="/zh-tw/guides/attractions/tokyo-go-kart">東京卡丁車</Link>
          門市，45 分鐘至 1 小時的路線每人 ¥5,000 起，是東京最便宜的卡丁車路線。
        </p>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 公尺，成人，平日／週末</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.deck)}／{yen(WEEKEND.deck)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350＋450 公尺聯票</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>當天購票</p>
                <p className={styles.verdictStatValue}>每張加 {yen(ON_SITE_FEE)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>優先入場／Fast Ticket</p>
                <p className={styles.verdictStatValue}>未提供</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>結論：</strong>線上訂指定日期的票。晴空塔在當天售票櫃檯每張票收 {yen(ON_SITE_FEE)} 服務費，
              因此提前訂票可省下官方明確標示的費用。只要你有可能想登上 450 公尺的天望迴廊，
              一開始就買聯票——之後到現場再加購要 {yen(GALLERIA_ADD_ON.adult)}，而不是 ¥1,200。票價取自官方日期行事曆，2026 年 12 月 8 日查核。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看東京晴空塔門票 →
              </KlookLink>
              <KlookLink href={SKYTREE_FAST_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                Klook 的 350＋450 公尺「Fast Ticket」商品 →
              </KlookLink>
              <GygCompareButton slug="zh-tw-tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>

        {/* R05: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTAs; the
            20% eSIM card follows. */}
        <KlookSameDayCards heading="晴空塔同一天還能預訂什麼？" cards={sameDayCards} />

        <BookingEsimCard />

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概覽</span>
          <h2 className={styles.sectionTitle}>東京晴空塔門票包含什麼？</h2>
          <p className={styles.bodyText}>
            這一頁介紹晴空塔的門票種類、票價與購票方式；如果還沒決定要去哪一座展望台，
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks">東京展望台比較</Link>
            把晴空塔和澀谷SKY、東京鐵塔、免費的都廳展望室並排比較。東京晴空塔提供兩種不同高度的展望台門票。<strong>350 公尺</strong>的 Tembo Deck（天望甲板）是分為三層的主要觀景區，
            所有門票都包含。<strong>450 公尺</strong>是 Tembo Galleria（天望迴廊），沿著玻璃牆面向上延伸的空中迴廊，
            通往塔內最高的參觀樓層——而且不能單獨購票入場。
          </p>
          <p className={styles.bodyText}>
            最容易搞混的，就是這兩個展望台該怎麼買票：票價會因為在線上一起購買或當天分開購買而不同。
            以下並列比較這兩種購票方式。
          </p>
        </section>

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>2026 年東京晴空塔門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人天望甲板（350 公尺）大部分平日 {yen(WEEKDAY.deck)}、週末 {yen(WEEKEND.deck)}，加上天望迴廊（450 公尺）的聯票{" "}
            {yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}；6～14 歲兒童半價。在塔內購票每張加 {yen(ON_SITE_FEE)}。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "線上・平日", "線上・週末／假日", "當天在塔內購買"].map((h) => (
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
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">官方購票網站（日期行事曆）</a>{" "}
            與 <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>。票價適用於
            2026 年 12 月～2027 年 1 月；門票頁列的「¥1,800 起／¥3,000 起」，在 12 月 8 日查核的行事曆上只適用於 2027 年 2 月 3 日。
            {yen(ON_SITE_FEE)} 現場服務費按每張票計算，4 樓售票櫃檯與售票機都適用；天望迴廊加購票不收服務費。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            造訪日期的晴空塔門票多少錢（2026 年 12 月～2027 年 2 月）？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            平日最便宜：大部分平日 350 公尺為 {yen(WEEKDAY.deck)}，其中四天為 {yen(WEEKDAY_LOW.deck)}；12 月 26 日～1 月 3 日則為{" "}
            {yen(PEAK.deck)}。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["日期", "天望甲板（350 公尺），成人", "350＋450 公尺聯票，成人"].map((h) => (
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
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_WEB_TICKET_URL}</a>。
            線上指定日期與時段購買；6～14 歲兒童為成人半價。2027 年 2 月在 11 月 29 日後開賣，12 月 8 日查核時從 2 月 3 日的 {yen(LOWEST.deck)} 到週末與 2 月 11、23 日的 {yen(WEEKEND.deck)}。
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>哪一種票</span>
          <h2 className={styles.sectionTitle}>450 公尺天望迴廊值得去嗎？（350 vs 450）</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有特別想登上更高的地方，才值得多花這筆錢。不論哪一天，成人聯票都比只買天望甲板多 ¥1,200（平日{" "}
            {yen(WEEKDAY.combo)} 對 {yen(WEEKDAY.deck)}），從 350 公尺再往上到 445–450 公尺的玻璃迴廊，最高點 451.2 公尺。
            如果拿不定主意，就在線上購買聯票——當天再加購 450 公尺要 {yen(GALLERIA_ADD_ON.adult)}，而且官網表示這項販售可能因人數限制暫停。
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "天望甲板（350 公尺）", "天望迴廊（450 公尺）"].map((h) => (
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
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>
            （加購與人數限制說明）、官方購票網站日期行事曆（票價）、官方天望迴廊樓層介紹頁（高度、不可再入場）與{" "}
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>
            （人潮）。官網沒有公布兩個展望台的參觀所需時間。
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

        {/* Booking CTA — after the price table and the which-ticket choice */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>選好票了嗎？</strong>Klook 的 TOKYO SKYTREE 商品頁同時有指定時段入場券與 350 公尺＋450 公尺聯票，
              中文結帳、電子票。實際價格與可選時段，請在商品頁確認。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 TOKYO SKYTREE 門票 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Around the tower */}
        <KlookTripPrep
          label="晴空塔周邊"
          heading="押上周邊還有哪些行程要先預訂"
          intro="一個展望台時段大約一到兩小時，其中只有前面提到的門票需要指定入場時間。以下是當天下午可一起安排、建議提前預訂的行程——這些行程都和晴空塔在隅田川同一側，也能和門票用同一個帳號預訂。"
          items={aroundTowerItems}
        />

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>當天</span>
          <h2 className={styles.sectionTitle}>晴空塔門票該線上買還是現場買？</h2>
          <p className={styles.bodyText}>
            線上買：同一張票在塔內購買要多付 {yen(ON_SITE_FEE)}——平日 350 公尺是 {plusFee(WEEKDAY.deck)} 而不是{" "}
            {yen(WEEKDAY.deck)}——而且官網說明當天能買到的時段依當天而定，4 樓售票櫃檯與售票機可能要排隊。
            450 公尺天望迴廊加購票在天望甲板內的售票機販售、不收服務費，但天望迴廊人數已滿時可能暫停販售。
          </p>
        </section>

        {/* R05: Fast Skytree Ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fast Ticket</span>
          <h2 className={styles.sectionTitle}>需要買 Fast Skytree Ticket（優先入場）嗎？</h2>
          <p className={styles.bodyText}>
            不需要——因為根本買不到。官方 FAQ 對「是否提供優先入場？」的回答是「We do not offer priority
            admission」（不提供優先入場），官方沿革頁也註明 2015 年 2 月 19 日起針對外國旅客販售的 Fast Skytree
            Ticket 目前已無法購買。Klook 仍沿用舊的「Fast Ticket」商品名稱販售 350 公尺＋450 公尺門票；請把它當作聯票，
            並在商品頁確認包含的內容。
          </p>
          <p className={styles.bodyText}>
            真正能省時間的是指定時段門票本身：線上預訂，就能避開 4 樓的購票隊伍與 {yen(ON_SITE_FEE)} 服務費。
            但它避不開展望台上的人潮——官方預測每天 17:00 到 19:00 最擁擠，週末則從 15:00 起——所以選哪個時段，比選哪種票更重要。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_FAQ_URL} target="_blank" rel="noopener">{SKYTREE_FAQ_URL}</a>{" "}
            與 <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>。
          </p>
        </section>

        {/* Best time */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>時段</span>
          <h2 className={styles.sectionTitle}>12 月想在東京晴空塔看日落，幾點去最好？</h2>
          <p className={styles.bodyText}>
            預約平日 15:30～16:00 入場：東京 12 月 1～13 日的日落是 {DEC_SUNSET.early}、20 日 {DEC_SUNSET.mid}、31 日{" "}
            {DEC_SUNSET.late}（日本國立天文台），而官方人潮預測要到 17:00 才達到尖峰。週五與週末的 16:00 已是第二高的擁擠等級，
            請選更早的時段，或 20:00 以後去看夜景。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={NAOJ_DEC_SUNSET_URL} target="_blank" rel="noopener">{NAOJ_DEC_SUNSET_URL}</a>（東京日落）、
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>。2026 年 12 月 8 日展望台營業
            10:00–22:00，最後入場 21:00（<a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">官方每日營業時間</a>）。
          </p>
          <p className={styles.bodyText}>
            官方人潮預測中最空的時段是 21:00，以及週二至週四的 10:00；最擁擠的是每天 17:00–19:00，日落與傍晚的時段都在這時候額滿。
            平日 16:00 的時段可以在尖峰前看到天色變化——官方每日營業時間頁顯示 2026 年 11 月 29 日的日落是{" "}
            {HOURS_ON_CHECK.sunset}——週末則從 11:00 起就比較擁擠。想把晴空塔排進東京行程，可以看{" "}
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo">東京必做清單</Link>{" "}
            裡還有哪些需要預約時段的景點；同一趟要去迪士尼的話，
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets">東京迪士尼門票</Link>
            一樣是指定日期票，而且門口不賣票。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", fontSize: "0.8rem", color: "var(--text-muted)", paddingTop: "0.5rem" }}>
                  TOKYO SKYTREE 官方網站（營業時間、取消、擁擠預測、交通與樓層介紹頁），查核日 {CHECKED}。
                </caption>
                <thead>
                  <tr>
                    {["項目", "官方資訊"].map((h) => (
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
            東京晴空塔什麼時候最擁擠？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            每天 17:00 到 19:00：官方預測在週五至週日把這段時間列為最高等級，週一至週四則是次高等級。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {CROWD_DAYS.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td className={styles.tdProvider}>結論</td>
                    <td colSpan={7} style={{ fontSize: "0.88rem" }}>
                      21:00 與 10:00（週二～週四）最空；17:00–19:00 最擁擠；週末從 11:00 起人多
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
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>。
            官方等級分為 1（推薦）、2、3、5、7（擁擠），依過去的擁擠狀況製作；官方也指出新年、黃金週與春假期間人更多。
          </p>
        </section>

        {/* R05: Skytree vs Tokyo Tower, price only */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格比較</span>
          <h2 className={styles.sectionTitle}>東京鐵塔 vs 晴空塔票價：哪個便宜？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            東京鐵塔：Main Deck ¥1,500，比晴空塔平日的 350 公尺天望甲板（{yen(WEEKDAY.deck)}）便宜 {yen(WEEKDAY.deck - 1500)}，
            比週末（{yen(WEEKEND.deck)}）便宜 {yen(WEEKEND.deck - 1500)}。晴空塔的高度則是兩倍以上——350 公尺對 150 公尺。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "東京晴空塔", "東京鐵塔"].map((h) => (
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
            最後確認：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">晴空塔官方購票網站日期行事曆</a>{" "}
            與 <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>。連免費的都廳展望室與澀谷SKY
            一起比較，請看
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks">東京展望台比較</Link>；
            東京鐵塔本身的門票，請看
            <Link href="/guides/attractions/tokyo-tower-tickets">東京鐵塔門票指南（英文）</Link>。
          </p>
        </section>

        {/* vs other decks */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>澀谷SKY vs 晴空塔：該買哪一個展望台？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            晴空塔是「高度」的選擇，350 公尺天望甲板平日 {yen(WEEKDAY.deck)}。如果真正想在俯瞰澀谷十字路口的露天觀景台欣賞夕陽，
            <Link href="/zh-tw/guides/attractions/shibuya-sky-tickets">澀谷 SKY 門票</Link>
            更值得；如果想要最便宜的付費展望台、最晚的入場時間，
            <Link href="/guides/attractions/tokyo-tower-tickets">東京鐵塔門票（英文）</Link>
            ¥1,500 起。想從水上看晴空塔，
            <Link href="/guides/attractions/tokyo-bay-cruise">東京灣遊船（英文）</Link>
            從淺草到日之出棧橋搭 Tokyo Cruise 水上巴士是 ¥1,000。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["展望台", "成人票價", "營業時間", "夕陽與夜景"].map((h) => (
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
            最後確認：晴空塔 {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">{SKYTREE_HOURS_URL}</a>；
            東京鐵塔 {SKYTREE_PRICES_CHECKED} — <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>；
            SHIBUYA SKY 票價 {PRICES.shibuyaSky.checked} —{" "}
            <a href={PRICES.shibuyaSky.sourceUrl} target="_blank" rel="noopener">{PRICES.shibuyaSky.sourceUrl}</a>
            （營業時間取自 gotokyo.org，2026年11月14日）。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            還在挑展望台？
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks">東京展望台比較</Link>
            把所有展望台並排比較，包括免費的——這一頁只講怎麼買晴空塔門票。
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>東京晴空塔門票怎麼訂？</h2>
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
            交通方面最簡單：東京晴空塔就位於東京晴空塔站與押上站上方，而押上是地鐵站——所以如果你帶著
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket">東京地鐵券</Link>，
            前往晴空塔的地鐵也包含在內。東京地下鐵與都營兩個路網怎麼搭配，請看我們的
            <Link href="/zh-tw/guides/transport/tokyo-transportation">東京交通指南</Link>。
            在東京搭地鐵、查詢路線時，都需要用手機上網，網卡的選法見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本eSIM推薦</Link>（Klook 網卡與 6 家價格比較）。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* The older answers, kept on the page but outside the FAQPage JSON-LD (as on the English page). */}
        <section className={styles.faqSection} style={{ paddingTop: 0 }}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>更多問題</h3>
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
          heading="和這一天的其他行程一起訂"
          intro="一個晴空塔時段大約一到兩小時。以下商品可以和門票透過同一個 Klook 帳號預訂，這一天其餘的行程可以在同一次結帳中訂好。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-bay-cruise", title: "東京灣遊船（2026）：屋形船與 Symphony 比較、時間與票價（英文）" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "淺草和服租借（2026）：歸還時間、髮型與拍照地點（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-observation-decks", title: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（2026）：要訂什麼、照什麼順序訂（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：票價、Main Deck 與 Top Deck 比較與預約方式（英文）" },
            { href: "/zh-tw/guides/attractions/shibuya-sky-tickets", title: "澀谷 SKY 門票 2026｜價格・預約時間・夕陽時段" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "東京哈利波特影城門票 2026：價格、套票與購票方式" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日遊（東京出發．2026）：行程怎麼選、五合目看什麼" },
            { href: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour", title: "地獄谷野猿公苑一日遊 2026：東京出發雪猴交通・門票 ¥1,000" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票攻略 →" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>提前線上訂票，省下現場購票服務費</h2>
            <p className={styles.ctaBannerDesc}>
              當天購票每人要另加 {yen(ON_SITE_FEE)} 服務費。線上預訂指定日期的門票，既能省下這筆費用，也不用在現場排隊購票——
              而 Klook 的結帳介面有中文，用海外發行的信用卡也能付款。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看東京晴空塔門票 →
              </KlookLink>
              <GygCompareButton slug="zh-tw-tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
