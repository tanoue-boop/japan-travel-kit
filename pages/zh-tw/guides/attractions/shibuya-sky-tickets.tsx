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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookDeals from "../../../../components/KlookDeals";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { GygCompareButton } from "../../../../components/GygCompare";
import {
  fujiHakoneDayTour,
  shibuyaSkyDayTripPrep,
  shibuyaSkySameDayCards,
  shibuyaSkySameDayPrep,
  shibuyaSkyTicketUrl,
  tokyoSightseeingBusTour,
  type KlookTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { gygShibuyaSky } from "../../../../lib/gyg-links";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";

// Mirrors the English guide (/guides/attractions/shibuya-sky-tickets) block for block as of
// 2026-11-01: same sections, tables, Klook and GetYourGuide CTAs in the same places. Every
// figure is the English page's own or read from lib/attraction-prices.ts; nothing is added.
// 2026-11-11 (R09): synced with English — answer-first lead, Last checked lines, stay rule, sunset table.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/shibuya-sky-tickets";
// 2026-12-01 (R08): GSC 11/01–11/28 — 30.1 位、157 次曝光、0 點擊；著陸詞是「shibuya sky 門票」「澀谷sky 門票」
// 與「票券資訊」，繁中前幾名都是「澀谷SKY門票｜價格・預約開放時間・夕陽時段」的寫法，所以標題改成同一組詞。
// 官方票券頁 2026-12-01 重新查核：Web 成人 ¥2,700／¥3,400、窓口 ¥3,000／¥3,700、「2週間先の日付まで販売」。
// 任務定義寫「4 週前開放」，但官方與英文版、韓文版都是兩週前，本頁維持兩週。
const TITLE = "澀谷 SKY 門票 2026｜價格・預約時間・夕陽時段";
const DESC =
  "澀谷 SKY 門票：官網成人 ¥2,700／15:00後 ¥3,400，窗口 ¥3,000／¥3,700；兩週前日本時間 0:00 開放預約，夕陽最先售罄。";
const LAST_CHECKED_TICKET = "2026-12-04";

const SHIBUYA_SKY_URL = klookFor(shibuyaSkyTicketUrl, LOCALE);
const GYG_SLUG = "zh-tw-shibuya-sky-tickets";

const P = PRICES.shibuyaSky;
const CHECKED = dateLabel(P.checked, LOCALE);
const LAST_CHECKED = dateLabel("2026-11-11", LOCALE);
const OFFICIAL_URL = "https://www.shibuya-scramble-square.com/sky/ticket/";
const GOTOKYO_URL = "https://www.gotokyo.org/en/spot/1749/index.html";
const NAOJ_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1311.html";
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;

/** 2026 年每月 15 日的東京日落時間（日本國立天文台）。全部落在 ¥3,400 那一段。 */
const sunsetRows = [
  { month: "1 月", sunset: "16:50" },
  { month: "2 月", sunset: "17:22" },
  { month: "3 月", sunset: "17:48" },
  { month: "4 月", sunset: "18:14" },
  { month: "5 月", sunset: "18:39" },
  { month: "6 月", sunset: "18:58" },
  { month: "7 月", sunset: "18:57" },
  { month: "8 月", sunset: "18:31" },
  { month: "9 月", sunset: "17:49" },
  { month: "10 月", sunset: "17:06" },
  { month: "11 月", sunset: "16:35" },
  { month: "12 月", sunset: "16:29" },
];

/** 依入場時段與購買管道區分的票價。 */
const priceRows = [
  {
    ticket: "結論：想看夕陽，就在入場日兩週前的日本時間 00:00 線上預約 15:00 後的時段",
    online: "¥2,700／¥3,400",
    counter: "¥3,000／¥3,700（售罄時段不賣）",
  },
  { ticket: "成人，10:00～14:59 入場——最划算，建議線上購票", online: "¥2,700", counter: "¥3,000" },
  { ticket: "成人，15:00～21:20 入場——所有日落時段", online: "¥3,400", counter: "¥3,700" },
  {
    ticket: "兒童，6～12 歲（含仍就讀小學的 12 歲兒童）",
    online: "不在線上販售",
    counter: "¥1,200",
  },
  { ticket: "學齡前兒童（尚未就讀小學）", online: "免費", counter: "免費" },
];

/** 開放時間、最後入場與休館日——決定你付哪一段票價的部分。 */
const hoursRows = [
  { what: "開放時間", detail: "10:00～22:30" },
  { what: "最後入場", detail: "21:20" },
  { what: "停留時間限制", detail: "無——想待多久都可以；多數遊客停留約 90 分鐘" },
  { what: "交通", detail: "與澀谷站直通" },
  { what: "較便宜的時段", detail: "10:00～14:59 入場" },
  { what: "較貴的時段", detail: "15:00～21:20 入場——所有日落時段都落在這一段" },
  {
    what: "休館",
    detail: "元旦。其他日子也可能臨時休館或縮短開放時間",
  },
];

/** 開賣時間、售票櫃檯與取消規定。 */
const bookingRows = [
  {
    q: "某個日期什麼時候開賣？",
    a: "入場日兩週前的日本時間 00:00。2025 年 2 月 27 日的公告特別把開賣改在這個時間點，就是為了讓開賣時間可以預期。",
  },
  {
    q: "可以取消嗎？",
    a: "同一份公告也為官網門票加入了入場日當天前可免費取消的規定。請以你自己結帳時顯示的條款為準——售票平台有各自的規定，Klook 的商品頁標示入場前 24 小時可免費取消。",
  },
  {
    q: "現場買得到票嗎？",
    a: "買得到——14 樓售票櫃檯販售，15:00 前入場 ¥3,000、15:00 起 ¥3,700。售票櫃檯無法事先保留入場時段，所以現場購票只能當作備案，不適合當成主要購票方式。",
  },
  {
    q: "哪些票只在售票櫃檯賣？",
    a: "兒童票。6～12 歲 ¥1,200，只在當天的 14 樓售票櫃檯販售、不在線上賣——所以全家線上購票時，是先買成人票，孩子的票到現場再付。",
  },
];

const deckRows = [
  {
    deck: "澀谷 SKY",
    height: "約 229 公尺（屋頂）",
    highlight: "澀谷十字路口正上方的開放式屋頂——東京最具代表性的一張照片",
    price: `線上 ${priceLabel(P.adult, LOCALE)}（售票櫃檯 ${priceLabel(P.atDoor, LOCALE)}）`,
    area: "澀谷站",
  },
  {
    deck: "東京晴空塔",
    height: "350 公尺與 450 公尺展望台（塔高 634 公尺）",
    highlight: "高空全景視野、玻璃地板區；天氣晴朗時看得到富士山",
    price: `${priceLabel(PRICES.tokyoSkytree.adult, LOCALE)}（Floor 350）`,
    area: "押上，淺草附近",
  },
  {
    deck: "東京鐵塔",
    height: "約 150 公尺與約 250 公尺展望台（塔高 332 公尺）",
    highlight: "1958 年的復古地標；要上更高一層得參加 Top Deck Tour",
    price: `${priceLabel(PRICES.tokyoTower.adult, LOCALE)}（Main Deck）`,
    area: "芝公園／赤羽橋",
  },
  {
    deck: "東京都廳展望室",
    height: "約 202 公尺",
    highlight: "免費入場；不用門票就有超值的城市全景",
    price: priceLabel(PRICES.tochoDeck.adult, LOCALE),
    area: "新宿",
  },
];

const whoFor = [
  {
    title: "選日落時段，如果……",
    desc: "你想拍那張經典照片，而且能提早規劃。不論哪個月份，日落都落在 ¥3,400 那一段，所以你要考慮的只有「買不買得到」——而這正是最先售罄的時段。建議在日落前 30～60 分鐘入場，一次欣賞白天景色、夕陽餘暉與城市燈光亮起的夜景。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="4.2" y1="10.2" x2="5.6" y2="11.6" />
        <line x1="1" y1="18" x2="3" y2="18" />
        <line x1="21" y1="18" x2="23" y2="18" />
        <line x1="18.4" y1="11.6" x2="19.8" y2="10.2" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "選 15:00 前，如果……",
    desc: "價格比光線重要。10:00～14:59 入場是 ¥2,700，對比 ¥3,400——同一個屋頂便宜 ¥700，而且較早的時段最容易臨時買到。天氣晴朗、空氣乾燥時，白天的能見度最好，連富士山都看得見。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    ),
  },
  {
    title: "選晚間時段，如果……",
    desc: "你要看的是霓虹夜景，而日落時段已經售罄。晚間時段和日落時段同屬 ¥3,400 那一段，但通常最晚售罄；最後入場 21:20，展望台開到 22:30——當你要的日期兩週前就已開賣、黃金時段早已售罄時，這是很可靠的補救方案。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "從你要的日期往回推兩週",
    desc: "每個日期在剛好兩週前的日本時間 00:00 開賣（台北時間前一天 23:00）。在做任何事之前，先把這個時間點換算成你所在地的時間記進行事曆——日落時段的門票買不買得到，就看這一刻。",
  },
  {
    title: "先決定票價區間，再選入場時段",
    desc: "15:00 前入場 ¥2,700，15:00 起入場 ¥3,400。日落與夜景都在較貴的那一段，所以日落時段沒有較便宜的票價——先選你要的光線，再選時間。",
  },
  {
    title: "線上購票，不要到售票櫃檯買",
    desc: "不論哪一段，線上都比 14 樓售票櫃檯便宜 ¥300，而且是唯一能事先保留時段的方式。兒童票是例外：6～12 歲的票只在當天的售票櫃檯販售。",
  },
  {
    title: "持海外信用卡就用售票平台",
    desc: "自 2024 年 7 月起，許多海外發行的信用卡無法在澀谷 SKY 官網付款。Klook 接受海外信用卡、結帳流程容易操作，並標示入場前 24 小時可免費取消——面對東京多變的天氣，這是很實用的保障。",
  },
  {
    title: "日落時段請提前 30～60 分鐘到",
    desc: "預留時間完成入場手續、把隨身物品放進置物櫃（屋頂是開放式的，風很大），在光線轉變之前先站好位置。",
  },
];

// R08 (1 Dec 2026): cut to the five questions the zh-TW queries ask — price, when booking opens,
// sunset slots, same-day tickets and overseas cards. Figures re-read on the operator's ticket page.
const faqItems: FaqItem[] = [
  {
    q: "澀谷 SKY 門票多少錢？",
    a: `官網成人票 10:00～14:59 入場 ¥2,700，15:00～21:20 入場 ¥3,400；同樣的票在 14 樓售票窗口是 ¥3,000 與 ¥3,700，所以線上購票每段省 ¥300。6～12 歲兒童票 ¥1,200，只在窗口販售；學齡前兒童免費。這套票價自 2025 年 4 月 1 日入場起適用，查核日 ${LAST_CHECKED_TICKET}。`,
  },
  {
    q: "澀谷 SKY 幾點開放預約？",
    a: `每個日期在入場日剛好兩週前的日本時間 00:00 開放預約（台北時間前一天 23:00），以 20 分鐘為一個入場時段；官網只賣到兩週後的日期。Klook 商品頁標示相同的開賣時間。查核日 ${LAST_CHECKED_TICKET}。`,
  },
  {
    q: "澀谷 SKY 夕陽時段怎麼買？",
    a: "在開放預約的那一刻（兩週前日本時間 00:00）線上購買日落前 30～60 分鐘的入場時段。夕陽時段全部落在 ¥3,400 那一段，也是最先售罄的時段；東京的日落時間從 12 月中旬的 16:29 到 6 月中旬的 18:58（日本國立天文台，2026 年），所以每個月要買的時段不同。官網買不到時，再查看 Klook 的空位。",
  },
  {
    q: "澀谷 SKY 當天可以買票嗎？",
    a: "可以，14 樓售票窗口當天販售，成人 ¥3,000（15:00 前）／¥3,700（15:00 起）。但成人票在網路上售罄的時段，窗口也同樣售罄，只有在其他人取消時才會空出名額；兒童票（¥1,200）則只在當天窗口販售。夕陽時段請事先在網路上預約。",
  },
  {
    q: "可以用海外信用卡買澀谷 SKY 門票嗎？",
    a: "在官網常常不行——自 2024 年 7 月起，許多海外發行的信用卡無法在官網付款。Klook 這類售票平台接受海外信用卡、提供電子票，並標示入場前 24 小時可免費取消；自 2026 年 11 月 19 日起入場，每一位都須攜帶與預訂資料相符的護照正本。",
  },
];

// Klook "book for the same day" — the English page's items, on the zh-TW locale path.
const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(shibuyaSkySameDayPrep[0], LOCALE, {
    label: "新宿夜間美食導覽（回憶橫丁・歌舞伎町・黃金街）",
    ctaLabel: "查看新宿夜間導覽 →",
    why: "日落時段之後的夜晚，從澀谷搭山手線很快就到新宿：3 小時的併團步行導覽，走過回憶橫丁、歌舞伎町與黃金街，最後在黃金街的居酒屋喝一杯。",
  }),
  withKlookLocale(shibuyaSkySameDayPrep[1], LOCALE, {
    label: "東京市區觀光巴士一日遊",
    ctaLabel: "查看東京一日遊 →",
    why: "如果時段在晚上，白天還能看東京其他地方：由導遊帶領走訪皇居庭園、淺草與東京晴空塔的一日遊，附多語語音導覽。",
  }),
  withKlookLocale(shibuyaSkySameDayPrep[2], LOCALE, {
    label: "東京地鐵通票（24／48／72小時）",
    ctaLabel: "查看地鐵通票 →",
    why: "澀谷站有半藏門線、銀座線與副都心線，24／48／72 小時票就能涵蓋往返展望台的地鐵——但不包含山手線等 JR 路線。",
  }),
  withKlookLocale(shibuyaSkySameDayPrep[3], LOCALE, {
    label: "Klook 日本 eSIM 網卡",
    ctaLabel: "查看 Klook eSIM →",
    why: "Klook 的門票是手機上的電子票，時段也是固定的——一抵達機場就能上網，當天的憑證、地圖和天氣都能隨時查看。",
  }),
  withKlookLocale(shibuyaSkySameDayPrep[4], LOCALE, {
    label: "成田・羽田機場 ⇄ 東京 專車接送",
    ctaLabel: "查看機場接送 →",
    why: "可以直接預約接送至飯店，而不只是車站，成田、羽田兩座機場都有，司機會追蹤你的航班——抵達當天就安排了晚間時段時特別實用。",
  }),
];

// Klook "the rest of the day" — the English page's items, on the zh-TW locale path.
const dayTripPrep: KlookTripPrepItem[] = [
  withKlookLocale(shibuyaSkyDayTripPrep[0], LOCALE, {
    label: "澀谷周邊飯店",
    ctaLabel: "在 Klook 查看澀谷飯店 →",
    why: "日落時段結束時天已經黑了，山手線正是最擠的時候；住在澀谷，回程就是走路的距離，隔天早上也正好在高速巴士發車的車站旁。",
  }),
  withKlookLocale(shibuyaSkyDayTripPrep[1], LOCALE, {
    label: "澀谷酒吧巡禮導覽（3 小時）",
    ctaLabel: "查看澀谷酒吧巡禮 →",
    why: "看完日落後，接下來幾個小時很適合安排這項活動，也是屋頂上看不到的那一面澀谷——兩間酒吧，由導遊幫你點酒。",
  }),
  withKlookLocale(shibuyaSkyDayTripPrep[2], LOCALE, {
    label: "東京夜間酒吧巡禮導覽（新宿／澀谷）",
    ctaLabel: "查看夜間導覽 →",
    why: "連新宿一起走的版本，適合夜間時段：展望台晚間時段最好買，看完之後這個夜晚還有地方可去。",
  }),
  withKlookLocale(shibuyaSkyDayTripPrep[3], LOCALE, {
    label: "澀谷美食與文化半日步行導覽",
    ctaLabel: "查看美食步行導覽 →",
    why: "如果你的時段在白天，或同行有未滿 20 歲的人，這是白天、全年齡都適合的選擇——半天走訪澀谷 109、吞兵衛橫丁（のんべい横丁）與宮下公園，而不是酒吧巡禮。",
  }),
  withKlookLocale(shibuyaSkyDayTripPrep[4], LOCALE, {
    label: "東京地鐵通票（24／48／72小時）",
    ctaLabel: "查看地鐵通票 →",
    why: "澀谷站有半藏門線、銀座線與副都心線，24／48／72 小時票就能涵蓋時段前後一整天的移動——而且海外發行的感應式信用卡無法感應通過這些閘門。",
  }),
];

// P01 (14 Nov 2026): the same-day cards under the main CTA — Shibuya hotels (6.5%), the Shibuya
// go-kart (5%) and the Shinjuku night food tour (6.5%). Labels reuse the blocks below; those
// blocks drop the two items that moved up (see inTopCards).
// R08 (1 Dec 2026): the hotel card moved to the block under the price table (see priceTableCards);
// its place here is the Shibuya bar tour (6.5%), as on the English page.
const sameDayCards: KlookSameDayCard[] = [
  { ...dayTripPrep[1], kind: "夜間導覽", why: "看完夕陽或夜景時段後，就在展望台下方的街區：3 小時、兩間在地酒吧，由導遊帶路。" },
  withKlookLocale(shibuyaSkySameDayCards[1], LOCALE, {
    kind: "體驗",
    label: "澀谷街頭卡丁車（Street Kart 澀谷 Annex）",
    ctaLabel: "查看澀谷卡丁車 →",
    why: "約 1 小時的街頭卡丁車體驗，沿著一般道路行駛，途經澀谷十字路口。台灣駕照需搭配日文譯本與護照。",
  }),
  { ...withKlookLocale(shibuyaSkySameDayCards[2], LOCALE), label: sameDayPrep[0].label, ctaLabel: sameDayPrep[0].ctaLabel, kind: "夜間導覽", why: "看完展望台後的夜晚：3 小時併團步行導覽，從澀谷搭山手線很快就到。" },
];
// R08: hotel 6.5% / Tokyo Subway Ticket 5% / Klook eSIM 20%, under the price table.
const priceTableCards: KlookSameDayCard[] = [
  { ...withKlookLocale(shibuyaSkySameDayCards[0], LOCALE), label: dayTripPrep[0].label, ctaLabel: dayTripPrep[0].ctaLabel, kind: "飯店", why: "夕陽時段結束時天已經黑了；住在澀谷，走路就能回飯店。" },
  { ...sameDayPrep[2], kind: "交通票券", why: "澀谷站有銀座線、半藏門線與副都心線，24／48／72 小時票涵蓋往返展望台的地鐵；不含山手線等 JR 路線。" },
  { ...sameDayPrep[3], kind: "eSIM", why: "門票是固定入場時段的電子票，一落地就能上網，憑證、地圖和天氣都在手機上。" },
];
const notInTopCards = (item: KlookTripPrepItem) =>
  ![...sameDayCards, ...priceTableCards].some((card) => card.url === item.url);

// Klook tours in the same city — the English page's two, on the zh-TW locale path.
const tourPicks: KlookTour[] = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "東京市區觀光巴士一日遊",
    desc: "由導遊帶領走訪皇居庭園、淺草與東京晴空塔，附多語語音導覽",
  }),
  withKlookLocale(fujiHakoneDayTour, LOCALE, {
    title: "富士山＋箱根一日遊",
    desc: "富士山五合目搭配箱根火山地帶與蘆之湖，從東京出發的一日遊",
  }),
];

const trail: Crumb[] = [
  { href: "/zh-tw/guides/attractions", label: "日本景點門票" },
  { label: "澀谷 SKY 門票" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhShibuyaSkyTicketsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }}
        />
      </Head>

      {/* Hero — the H1 is the first text on the page. Google was showing the breadcrumb
          label glued to the last crumb ("日本景點門票澀谷SKY 門票") as the title (2026-11-13, R02),
          so the breadcrumb and the update line now sit below the H1. */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>
            澀谷 SKY 門票 2026（SHIBUYA SKY）： <br />價格・預約時間・夕陽時段
          </h1>
          <p className={styles.heroSubtitle}>
            東京最佳的露天觀景體驗，位於澀谷十字路口上方 229 公尺。依入場時段區分的兩種票價、兩週前開放預約的時間，以及最容易售罄的夕陽時段。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價已查核", "日落時段的開賣時間", "與晴空塔、東京鐵塔比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Breadcrumb trail={trail} />

      <div className={styles.content}>
        <Disclosure />

        {/* Lead paragraph */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>澀谷 SKY（SHIBUYA SKY）門票的官網價格是成人 10:00～14:59 入場 ¥2,700、15:00～21:20 入場 ¥3,400</strong>，當天在 14 樓售票窗口買則是 ¥3,000／¥3,700。
            澀谷 SKY 每個日期在<strong>入場日兩週前的日本時間 00:00（台北時間前一天 23:00）開放預約</strong>，以 20 分鐘為一個入場時段。
            夕陽時段全部落在 ¥3,400 那一段，而且最先售罄，所以想看夕陽就要在開放預約的那一刻購票；網路售罄的時段，當天窗口也買不到。
            2026 年 12 月東京日落為 16:28～16:37（日本國立天文台），夕陽時段約為 15:30～16:00 入場。
            澀谷 SKY 開放時間 10:00～22:30（最後入場 21:20），入場後沒有停留時間限制，多數遊客停留約 90 分鐘。
          </p>
          <p className={styles.bodyText}>
            6～12 歲兒童票 ¥1,200，只在售票櫃檯販售；學齡前兒童免費入場。可以透過營運方官網或 Klook 等售票平台購買——自
            2024 年 7 月起，許多海外發行的信用卡無法在官網付款。票價出自澀谷 Scramble Square 於 2025 年 2 月 27 日發布的票價調整公告
            （查核日 {CHECKED}）；票價與開放預約時間已於 {LAST_CHECKED_TICKET} 對照營運方票券頁重新查核，停留規定依東京都官方觀光網站（{LAST_CHECKED}）。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>票價（線上）</p>
                <p className={styles.verdictStatValue}>成人 ¥2,700／¥3,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>開放時間</p>
                <p className={styles.verdictStatValue}>10:00～22:30，最後入場 21:20</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>開賣</p>
                <p className={styles.verdictStatValue}>兩週前、日本時間 00:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最先售罄</p>
                <p className={styles.verdictStatValue}>日落時段</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>結論：</strong>線上購票（兩段都比售票櫃檯便宜 ¥300）；想看日落，就在兩週前你要的日期一開賣時立刻購票。
              如果你的卡是海外發行的，就透過 Klook 購票：接受海外信用卡，並標示入場前 24 小時可免費取消。
            </p>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["code-yearendjpatt5"]} locale="zh-tw" />
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看澀谷 SKY 門票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygShibuyaSky} />
            </div>
            {/* A32 (27 Nov 2026): what the Klook listing says before the reader picks a date (same facts as the English page). */}
            <p className={styles.bodyText} style={{ marginTop: "0.5rem", marginBottom: 0, fontSize: "0.85rem" }}>
              訂票前請注意：每個日期的門票在入場日兩週前的日本時間 00:00 才開放，更遠的日期暫時還選不了。Klook 商品頁註明，2026 年 11 月
              19 日起入場，預訂中的每一位都須攜帶與預訂資料相符的護照正本。
            </p>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="tokyo" locale="zh-tw" />
          </div>
        </div>

        {/* P01: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTA. */}
        <KlookSameDayCards heading="澀谷 SKY 同一天還能預訂什麼？" cards={sameDayCards} />

        <BookingEsimCard />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["shibuya", "shinjuku", "tokyoStation", "ueno"]} />

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人 15:00 前入場 ¥2,700、15:00 起 ¥3,400——在售票櫃檯購買而不是線上購買，每段再多 ¥300。這種依時段分成兩種票價的方式，至今仍有許多攻略寫錯：自 2025 年 4 月 1 日澀谷 Scramble Square 依入場時間拆分票價以來，
            澀谷 SKY 就不再只有一種票價。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "官網（預購）", "14 樓售票櫃檯"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.ticket}</strong> : row.ticket}</td>
                      <td className={styles.tdPrice}>{row.online}</td>
                      <td className={styles.tdPrice}>{row.counter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            票價查核日 {CHECKED}，依澀谷 Scramble Square 2025 年 2 月 27 日的公告「SHIBUYA SKY
            入場チケットの改定について」，自 2025 年 4 月 1 日入場起適用。兒童票價與僅限售票櫃檯販售的規定出自營運方的票券頁面。
            購票時請再確認——這些數字連同本指南涵蓋的其他景點，都整理在{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票價格總表
            </Link>
            ，每一項都附上查核日期。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_TICKET}</strong> · 來源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>{OFFICIAL_URL}</a>
            （營運方票券頁：Web 與窗口票價、「2週間先の日付まで販売」、兒童票只在窗口販售、網路售罄時窗口也售罄）與
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            （東京都，刊載相同票價）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 預約澀谷 SKY 門票 →
            </KlookLink>
          </div>
        </section>

        {/* R08 (1 Dec 2026): directly under the price table and its Klook button — the Tokyo hotel
            (6.5%), the Tokyo Subway Ticket (5%) and the Klook eSIM (20%), next to the 2% deck ticket. */}
        <KlookSameDayCards heading="同一天預約：東京飯店、東京地鐵通票、eSIM" cards={priceTableCards} />

        {/* Klook, directly under the price table: what the same day needs booking. */}
        <KlookTripPrep
          label="同一天要訂的"
          heading="和澀谷 SKY 門票一起預訂的項目"
          intro="參觀澀谷 SKY 大約只需要一小時。同一天通常還需要安排四件事：白天的觀光行程、市區交通、手機網路，以及從機場前往市區的交通。"
          items={sameDayPrep.filter(notInTopCards)}
        />

        {/* Q2 — hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>開放時間</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 幾點開放？最後入場是幾點？</h2>
          <p className={styles.bodyText}>
            10:00 到 22:30，最後入場 21:20。入場時間也會影響票價：14:59 是 ¥2,700 票價時段的最後入場時間，
            15:00 到截止前一律 ¥3,400——所以決定「我們幾點去？」時，在考慮拍照光線之前，得先考慮 ¥700 的價差。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "澀谷 SKY"].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最後查核：{LAST_CHECKED}</strong> · 開放時間與最後入場：
            <a href="https://www.shibuya-scramble-square.com/en/" target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com</a>
            （營運方）。停留時間限制、一般停留時間、交通與元旦休館：
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            （東京都）。屋頂是開放式的，所以遇到強風、打雷或大雨時，屋頂可能當天關閉，室內樓層則照常開放。
          </p>
          <h3 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            澀谷 SKY 要待多久？
          </h3>
          <p className={styles.bodyText}>
            預留約 90 分鐘：澀谷 SKY 入場後沒有停留時間限制，根據東京都官方觀光網站，多數遊客就是停留這麼久。
            門票只固定入場時間，所以在日落前 30～60 分鐘入場，就能一路待到城市亮燈，只要在 22:30 前離開即可。入場後不予退款。
          </p>
        </section>

        {/* Q3 — booking window, then the CTA stack */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>開賣時間</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 幾點開放預約？</h2>
          <p className={styles.bodyText}>
            澀谷 SKY 每個日期在<strong>入場日剛好兩週前的日本時間 00:00</strong> 開放預約，也就是台北時間前一天晚上 23:00；官網只賣到兩週後的日期為止。
            想看日落的話一定要事先預約，熱門日期的日落時段最先售罄，
            所以實用的原則是：你要的日期一開賣，就立刻結帳購票，而不是出發那一週才買。白天或晚間時段可選擇的空間大得多——
            但線上購票每人仍省 ¥300。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["問題", `營運方公布的內容（查核日 ${CHECKED}）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_TICKET}</strong> · 來源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>{OFFICIAL_URL}</a>
            （營運方票券頁）；Klook 的取消條款以商品頁為準。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            列出兩個販售管道，是因為一邊售罄的時段，另一邊不一定也沒了——也因為自 2024 年 7 月起，
            許多海外發行的信用卡無法在官網付款：
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看澀谷 SKY 門票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygShibuyaSky} />
          </div>
        </section>

        {/* R08 — same-day tickets (operator's ticket page, 1 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>當天購票</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 當天可以買票嗎？</h2>
          <p className={styles.bodyText}>
            可以，14 樓售票窗口當天販售成人票，15:00 前入場 ¥3,000、15:00 起 ¥3,700，比官網各貴 ¥300。
            但營運方註明：成人票在網路上售罄的入場時段，窗口也同樣售罄，當天到現場也買不到；只有其他人取消時才可能空出名額。
            6～12 歲兒童票（¥1,200）則只在當天窗口販售，即使門票售罄也照常販售。所以白天或晚間時段可以當天碰運氣，夕陽時段請事先在網路上預約。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_TICKET}</strong> · 來源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>{OFFICIAL_URL}</a>
            （「大人・中学生・高校生のチケットはWEBで完売の場合、窓口も完売となります」）。
          </p>
        </section>

        {/* Q4 — which slot */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>選時段</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 夕陽時段怎麼買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            夕陽時段要在入場日兩週前的日本時間 00:00 開放預約時，線上購買日落前 30～60 分鐘的入場時段（¥3,400）。
            如果買得到票，優先選日落時段；更看重價格就選 15:00 前；日落時段售罄就選晚間時段。東京的日落時間從 12 月中旬的 16:29
            到 6 月中旬的 18:58，所以最搶手的時段並不是一整年都同一個——但它永遠落在 ¥3,400 那一段。
          </p>
          <h3 className={styles.pickName} style={{ marginTop: "1.25rem", marginBottom: "0.6rem" }}>
            澀谷 SKY 每個月的日落時段是幾點？
          </h3>
          <p className={styles.bodyText}>
            請購買比下表日落時間早 30～60 分鐘的入場時段。這個時段最先售罄，所以請在你要的日期於兩週前日本時間 00:00
            開賣時立刻購票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["月份（15 日）", "東京日落時間", "建議入場時間"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sunsetRows.map((row) => {
                    const [h, m] = row.sunset.split(":").map(Number);
                    const start = h * 60 + m - 60;
                    const end = h * 60 + m - 30;
                    const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
                    return (
                      <tr key={row.month}>
                        <td className={styles.tdProvider}>{row.month}</td>
                        <td className={styles.tdPrice}>{row.sunset}</td>
                        <td style={{ fontSize: "0.88rem" }}>{fmt(start)}～{fmt(end)}（¥3,400 那一段）</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最後查核：{LAST_CHECKED}</strong> · 來源：2026 年東京日落時間，出自
            <a href={NAOJ_URL} target="_blank" rel="noopener" style={sourceLink}>日本國立天文台</a>
            ；其他年份相差一兩分鐘。「建議入場時間」為日落前 30～60 分鐘，是本指南的建議，並非營運方規定。
          </p>
          {/* R05 (4 Dec 2026): December sunset slot, NAOJ daily table for Tokyo, December 2026. */}
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>12 月澀谷 SKY 夕陽時段是幾點？</h2>
          <p className={styles.bodyText}>預約約 15:30～16:00 入場：2026 年 12 月東京日落在 1～13 日為 16:28，到 31 日也只到 16:37，這些入場時間全部屬於 ¥3,400（窗口 ¥3,700）時段。</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead><tr><th>日期（2026 年）</th><th>東京日落</th><th>建議預約入場</th><th>成人（官網）</th></tr></thead>
                <tbody>
                  <tr><td colSpan={4} style={{ fontSize: "0.9rem" }}><strong>結論：12 月請在入場日兩週前的日本時間 00:00 預約 15:30～16:00 入場，¥3,400。</strong></td></tr>
                  <tr><td className={styles.tdProvider}>12 月 1～13 日</td><td className={styles.tdPrice}>16:28</td><td style={{ fontSize: "0.88rem" }}>15:30–16:00</td><td className={styles.tdPrice}>¥3,400</td></tr>
                  <tr><td className={styles.tdProvider}>12 月 14～19 日</td><td className={styles.tdPrice}>16:29–16:30</td><td style={{ fontSize: "0.88rem" }}>15:30–16:00</td><td className={styles.tdPrice}>¥3,400</td></tr>
                  <tr><td className={styles.tdProvider}>12 月 20～25 日（聖誕節）</td><td className={styles.tdPrice}>16:31–16:33</td><td style={{ fontSize: "0.88rem" }}>15:35–16:00</td><td className={styles.tdPrice}>¥3,400</td></tr>
                  <tr><td className={styles.tdProvider}>12 月 26～31 日</td><td className={styles.tdPrice}>16:34–16:37</td><td style={{ fontSize: "0.88rem" }}>15:40–16:05</td><td className={styles.tdPrice}>¥3,400</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最後查核：2026-12-04</strong> · 日落：<a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" target="_blank" rel="noopener" style={{ color: "var(--text)", fontWeight: 600 }}>日本國立天文台（東京，2026 年 12 月）</a>。建議入場時間為日落前 30～60 分鐘，是本站建議而非營運方規定。1 月 1 日休館。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看你要的日期的日落時段 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygShibuyaSky} />
          </div>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            在屋頂待一小時，只是當晚行程的一部分，所以時段通常是配合當天其他安排來選的。我們把它排進了{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              東京三天行程（英文）
            </Link>
            ，也列在{" "}
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              東京自由行景點
            </Link>
            的推薦名單裡。Klook 的門票是手機上的電子票，網卡怎麼選請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              日本eSIM推薦
            </Link>
            。同一趟要排一天去舞濱的話，迪士尼也是指定日期、兩個月前開賣的票，成人一日護照依日期為 ¥8,900–¥12,400，請見{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              東京迪士尼門票價格與兒童票
            </Link>
            。
          </p>
        </section>

        {/* Klook: the evening the slot sits inside. */}
        <KlookTripPrep
          label="當天其他時間"
          heading="澀谷 SKY 這一天還要訂什麼？"
          intro="展望台本身大約一小時，所以不論你在上面選了哪個時段，前後都還有大半天或一整個晚上。以下是可配合入場時段一起預訂的行程與票券——看完之後的去處，以及涵蓋其間移動的票券。"
          items={dayTripPrep.filter(notInTopCards)}
        />

        {/* Q5 — vs other decks */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY、晴空塔、東京鐵塔——該選哪個展望台？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            澀谷 SKY 的最大優勢，是能拍到經典的十字路口照片，但它既不是東京最高的觀景台，票價也不是最便宜的——而且自 2025 年 4 月票價調整後，
            15:00 入場比東京鐵塔的 Top Deck Tour 還貴。要純粹的高度與富士山視野選晴空塔，要復古地標選東京鐵塔，
            想免費看全景就去新宿的東京都廳。晴空塔 350 公尺與 450 公尺展望台的票價與購票方式，請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-skytree-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              東京晴空塔門票攻略
            </Link>
            。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["展望台", "高度", "特色", "成人票價", "區域／最近車站"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deckRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.highlight}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.area}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            高度為概估值；每個票價都是營運方自己的價格，取自{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              我們的門票價格總表
            </Link>
            ，每一項都有各自的查核日期。四個展望台逐一、逐時段的完整比較，請見{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks" style={{ color: "var(--text)", fontWeight: 600 }}>
              東京展望台比較
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>頂樓規定</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 頂樓可以帶什麼上去？</h2>
          <ul className={styles.bodyList}>
            <li><strong>不可帶上頂樓:</strong> 包包、背包、雨傘、自拍棒。上去前先存放在 46 樓的置物櫃。</li>
            <li><strong>可以帶:</strong> 手機與可放進口袋的相機。</li>
            <li><strong>三腳架與單腳架:</strong> 只能在 46 樓室內使用，人潮較多時，工作人員可能會要求停止使用。頂樓與其他樓層禁止使用。</li>
            <li><strong>天候不佳:</strong> 天氣轉壞時頂樓可能不經預告關閉，室內樓層仍開放。購票前請看清楚你的票券條款。</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            依營運方購票 FAQ 的搜尋索引內容，2026 年 11 月 6 日查閱。規定可能變動，當天請在實際頁面再確認。
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 門票怎麼買？</h2>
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
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* Klook tours in the same city */}
        <KlookTourPicks
          heading="同一座城市出發的一日遊"
          intro="參觀澀谷 SKY 大約只需要一小時，一天裡其他時間都還空著。如果東京的某一天還沒排好，這兩個行程都能用你購買門票的同一個 Klook 帳號預訂。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/tokyo-observation-decks", title: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（2026）：要訂什麼、照什麼順序訂（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：票價、Main Deck 與 Top Deck、預訂方式（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24小時 ¥1,000、48小時 ¥1,500、72小時 ¥2,000" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/attractions", title: "日本景點門票攻略（2026）：官方票價、預約方式與一日遊 →" },
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選" },
            { href: "/guides/attractions/sumo-tokyo-tickets", title: "東京看相撲（2026）：本場所門票與晨間練習（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>搶購澀谷的日落時段門票</h2>
            <p className={styles.ctaBannerDesc}>
              不論哪個時段，線上都比售票櫃檯便宜 ¥300，每個日期在兩週前的日本時間午夜開賣。Klook 接受海外信用卡，
              並標示入場前 24 小時可免費取消——東京天氣變了也不怕。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看澀谷 SKY 門票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygShibuyaSky} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
