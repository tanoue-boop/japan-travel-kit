import Head from "next/head";
import Link from "next/link";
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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriDaytimeFoodTour,
  jrPassWholeJapan,
  kantoKansaiLuggageDelivery,
  klookEsim,
  luggageDeliveryCards,
  osakaAmazingPass,
  shinkansenTokyoOsaka,
  tokyoOsakaArrivalPrep,
  tokyoOsakaArrivalStayAreas,
  tokyoOsakaFareTablePrep,
  tokyoOsakaSameDayPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-shinkansen) section by section as of
// 2026-11-27 (task jtk-20261127-TR02): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 東京到大阪新幹線 — the route as Taiwan / Hong Kong results write it (ekitan.com/zh-tw
// "大阪至東京新幹線票價及訂票方式" and its Tokyo → Osaka counterpart, japan-bullettrain.com/zh-tw).
// 2026-11-30 (task jtk-20261130-R05): re-synced with the English page — lead "希望號 2 小時 27 分,
// ¥14,720", EX Hayatoku row (¥12,490 / ¥12,980), booking table with ticket / change / oversized-bag
// columns, shinkansen vs night bus vs flight table, Mt Fuji as its own H2, same-day block under the
// first Klook button. Sources and dates are the English page's.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen";
// 2026-12-18 (task jtk-20261218-R04, rank for 東京到大阪 / 東京到大阪新幹線票價 / 東京大阪新幹線 時間): first title change
// (git log: title unchanged since creation on 27 Nov). Same numbers as the ko page (jtk-20261218-R03, re-read 18 Dec):
// smartEX reserved / Green PDFs, JR Central train info for Fri 18 Dec (Nozomi 140 trains each way, 141–150 min, median 147;
// Hikari 168–186 / 159–186 min; Kodama 222–234 / 234 min), global.jr-central.co.jp/en/nozomi/ (sales from 10:00 one month
// before), Supreme Class (JR Central / JR West release 17 Jun 2026, 000045683.pdf: Car 10 ¥42,390, Car 7 ¥60,790 smartEX).
// Flight time: ANA domestic timetable 25 Oct 2026–31 Jan 2027 (as of 25 Aug 2026), Haneda → Itami 1h10m (e.g. NH17 09:00–10:10).
const TITLE = "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分";
const H1 = "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分，大阪到東京同價";
const DESC =
  "東京到大阪新幹線票價：希望號指定席 ¥14,720，約 2 小時 27 分，比飛機與夜間巴士更省事。大阪到東京同票價，乘車 1 個月前 10:00 開賣。";

const OWN_ISO = "2026-11-30";
const OWN = dateLabel(OWN_ISO, LOCALE);
const RECHECK_ISO = "2026-12-18";
const RECHECK = dateLabel(RECHECK_ISO, LOCALE);
const EARLIER = dateLabel("2026-11-21", LOCALE);
const SUPREME_10 = "¥42,390";
const SUPREME_7 = "¥60,790";

const WINDOW_NOZOMI = "¥14,720";
const WINDOW_HIKARI = "¥14,400";
const SMART_NOZOMI = "¥14,520";
const SMART_HIKARI = "¥14,200";
const NON_RESERVED = "¥13,870";
const NOZOMI_TICKET = "¥4,960";
const JR_PASS_ONLINE = "¥50,000";
const JR_PASS_ORDER = "¥53,000";
const HAYATOKU7 = "¥12,490";
const HAYATOKU21 = "¥12,980";

const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const LUGGAGE_URL = klookFor(kantoKansaiLuggageDelivery.url, LOCALE);
const AMAZING_PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const FOOD_TOUR_URL = klookFor(dotonboriDaytimeFoodTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/** Only the periods still ahead on the date this page was checked. */
const nozomiAllReservedPeriods = [
  "2026 年 12 月 25 日–2027 年 1 月 5 日",
  "2027 年 1 月 9–11 日",
  "2027 年 3 月 20–22 日",
];

const fareRows = [
  {
    train: "結論：希望號指定席（大阪到東京同票價）",
    time: "約 2 小時 27 分（2 小時 21 分至 2 小時 30 分）",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI}（smartEX ${SMART_NOZOMI}）`,
    green: "¥19,590（smartEX ¥19,390）",
    pass: `只持周遊卡不能搭乘（須另購 ${NOZOMI_TICKET} 車票）`,
  },
  {
    train: "希望號：車程最短，建議優先預訂",
    time: "一般 2 小時 27 分，最快 2 小時 21 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI}（smartEX ${SMART_NOZOMI}）`,
    green: "¥19,590（smartEX ¥19,390）",
    pass: `須另購 ${NOZOMI_TICKET} 的專用車票方可搭乘`,
  },
  {
    train: "smartEX 早鳥優惠票：最低票價",
    time: "適用於上述列車",
    nonReserved: "—",
    reserved: `光號或回聲號 ${HAYATOKU7}（EX 早特 7，提前 7 天預訂）；希望號 ${HAYATOKU21}（EX 早特 21，提前 21 天預訂）`,
    green: "—",
    pass: "不可（另外購票）",
  },
  {
    train: "光號：JR Pass 可搭的列車",
    time: "2 小時 48 分至 3 小時 06 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}）`,
    green: "¥19,270（smartEX ¥19,070）",
    pass: "可以",
  },
  {
    train: "回聲號（每站皆停）",
    time: "3 小時 42 分至 3 小時 54 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}）`,
    green: "¥19,270（smartEX ¥19,070）",
    pass: "可以",
  },
];

/** JR Central train info, Friday 18 December 2026 (both directions, every train in the departure lists). */
const speedRows = [
  {
    train: "結論：希望號最快（兩個方向車程相同）",
    west: "約 2 小時 27 分（2 小時 21 分至 2 小時 30 分）",
    east: "約 2 小時 27 分（2 小時 21 分至 2 小時 30 分）",
    count: "140 班／140 班",
    fare: `指定席 ${WINDOW_NOZOMI}，自由席 ${NON_RESERVED}，綠色車廂 ¥19,590`,
  },
  {
    train: "希望號",
    west: "2 小時 21 分至 2 小時 30 分，首班 06:00、末班 21:30",
    east: "2 小時 21 分至 2 小時 30 分，首班 06:00、末班 21:24",
    count: "140 班／140 班",
    fare: `指定席 ${WINDOW_NOZOMI}（smartEX ${SMART_NOZOMI}），持 JR Pass 須另購 ${NOZOMI_TICKET} 車票`,
  },
  {
    train: "光號（JR Pass 可搭乘）",
    west: "2 小時 48 分至 3 小時 06 分",
    east: "2 小時 39 分至 3 小時 06 分",
    count: "28 班／30 班",
    fare: `指定席 ${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}），自由席 ${NON_RESERVED}，綠色車廂 ¥19,270`,
  },
  {
    train: "回聲號（每站皆停，JR Pass 可搭乘）",
    west: "3 小時 42 分至 3 小時 54 分",
    east: "3 小時 54 分",
    count: "11 班／12 班",
    fare: `指定席 ${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}），自由席 ${NON_RESERVED}，綠色車廂 ¥19,270`,
  },
];

const frequencyRows = [
  {
    item: "希望號，東京 ⇄ 新大阪",
    value: "每個方向每天 140 班，2 小時 21 分至 2 小時 30 分",
    detail: "2026 年 12 月 18 日（週五）從東京站開往新大阪與從新大阪開往東京的所有希望號；兩個方向的中位數都是 2 小時 27 分，不用轉車。2026 年 11 月 30 日（週一）東京出發為 103 班，週五與週末班次較多",
    source: "JR東海時刻表資料",
  },
  {
    item: "全線班次",
    value: "每小時最多 18 班",
    detail: "錯過一班車，通常不必久等",
    source: "global.jr-central.co.jp",
  },
];

const passRows = [
  {
    item: "東京–大阪來回一趟",
    answer: "買單程車票，不買周遊卡",
    cost: `透過 smartEX 購買兩張希望號指定席車票，合計 ¥29,040，最便宜的 7 日周遊卡為 ${JR_PASS_ONLINE}`,
  },
  {
    item: "7 日普通車 JR Pass",
    answer: "2026 年 10 月 1 日起的價格",
    cost: `官方網站售價 ${JR_PASS_ONLINE}，海外旅行社販售的兌換券為 ${JR_PASS_ORDER}`,
  },
  {
    item: "光號與回聲號",
    answer: "持周遊卡即可搭乘",
    cost: "普通車指定席與自由席都不必另付費用",
  },
  {
    item: "希望號",
    answer: "只持周遊卡不能搭乘",
    cost: `東京–新大阪每搭一次 ${NOZOMI_TICKET}，指定席、自由席及綠色車廂的加購票價相同（綠色車廂限綠色車廂版 JR Pass 持有者）`,
  },
  {
    item: "周遊卡划算的情況",
    answer: "7 天內搭乘 4 段以上的長途列車",
    cost: "以 smartEX 價格計算，搭乘 4 趟希望號單程列車的總票價才會超過 ¥50,000，因此，還需安排前往廣島、金澤或東北的行程",
  },
];

const bookingRows = [
  {
    route: "smartEX（JR 官方網站與 App）：首選",
    price: `希望號指定席 ${SMART_NOZOMI}（各指定席票價均比車站購票便宜 ¥200），EX 早特 ${HAYATOKU7} 起`,
    ticket: "不必取票：出示手機上的 QR Code 電子車票，或使用已綁定的 IC 卡，即可直接通過驗票閘門",
    cancel: "購票後 3 個月內，最晚可於發車前 4 分鐘免費變更訂位，次數不限。退票手續費 ¥320。EX 早特 21 不能變更（需退票後重訂）",
    bag: "可以：訂位時選擇「附超大件行李放置區的座位（Seat with oversized baggage area）」",
  },
  {
    route: "車站售票機或售票櫃檯",
    price: `車站價格：希望號 ${WINDOW_NOZOMI}，光號指定席 ${WINDOW_HIKARI}`,
    ticket: "在東京車站或 JR 車站當場取得紙本車票",
    cancel: `在 JR 售票櫃檯辦理。JR Pass 持有者也可在此購買 ${NOZOMI_TICKET} 的希望號專用車票`,
    bag: "可以：向站務人員提出預約需求，或在指定席售票機選擇",
  },
  {
    route: "Klook 電子票（東京 → 大阪鐵路頁面）",
    price: "結帳時依所選日期顯示票價",
    ticket: "以電子郵件寄送 QR Code。Klook 路線頁面說明東京–大阪區段不必取票即可直接上車",
    cancel: "依 Klook 的變更與退票規定辦理，相關條款將於付款前顯示",
    bag: "Klook 路線頁面沒有說明。這種座位請在 smartEX 或車站預訂",
  },
  {
    route: "JR Pass（7 日普通車）",
    price: `線上 ${JR_PASS_ONLINE}，海外旅行社 ${JR_PASS_ORDER}；希望號每次另付 ${NOZOMI_TICKET}`,
    ticket: "使用 JR Pass 周遊卡搭乘。光號與回聲號的座位可在車站或線上免費劃位",
    cancel: "只有在同一個 7 天期間內還安排前往廣島、金澤或東北的行程時才划算，請參考上方的 JR Pass 表格",
    bag: "可以：在售票櫃檯或 JAPAN RAIL PASS Reservation 劃位",
  },
];

const altRows = [
  {
    option: "結論：新幹線希望號（市中心之間最快、不必往返機場）",
    time: "約 2 小時 27 分（東京站 → 新大阪，不用轉車）",
    cost: `指定席 ${WINDOW_NOZOMI}，自由席 ${NON_RESERVED}`,
    centre: "最省錢是夜間巴士 ¥3,300 起（約 8 小時 30 分）；飛機表定約 1 小時 10 分，但要另加機場往返與報到時間",
    source: `smart-ex.jp 與 JR東海，${RECHECK}`,
  },
  {
    option: "新幹線（希望號）：市中心之間最快",
    time: "一般 2 小時 27 分，最快 2 小時 21 分",
    cost: `指定席 ${WINDOW_NOZOMI}，自由席 ${NON_RESERVED}，7 天前預訂的早鳥票 ${HAYATOKU7} 起（光號或回聲號）`,
    centre: "東京車站直達新大阪，再搭御堂筋線兩站就到梅田",
    source: `smart-ex.jp 與 JR東海，${OWN}`,
  },
  {
    option: "JR 夜間高速巴士（Dream 號）",
    time: "夜間約 8 小時 30 分（東京車站 21:30 → 大阪車站 5:59）",
    cost: "4 排座 ¥3,300–¥12,500（青春 Eco Dream），3 排座 ¥5,000–¥14,500（Grandream），依日期而異",
    centre: "東京車站八重洲南口或新宿高速巴士總站（Busta 新宿）→大阪車站 JR 高速巴士總站。可省一晚住宿",
    source: `西日本 JR 巴士票價表，${OWN}；JR 巴士關東時刻表（2025 年 4 月修訂）`,
  },
  {
    option: "飛機：羽田機場 → 伊丹機場或關西機場",
    time: "羽田 → 伊丹表定約 1 小時 10 分（例：NH17 09:00 → 10:10）",
    cost: "ANA 票價頁面顯示來回 ¥18,824 起（2027 年 1 月出發的航班），依日期而異",
    centre: "需加上前往羽田的電車、機場報到，以及從伊丹或關西到大阪市區的巴士或電車",
    source: `ana.co.jp 票價 ${OWN}；ANA 國內線時刻表（2026/10/25–2027/1/31）${RECHECK}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "東京到大阪新幹線票價多少？",
    a: `希望號普通車指定席的車站購票單程票價為 ${WINDOW_NOZOMI}，在 JR 的 smartEX 購買 ${SMART_NOZOMI}。光號與回聲號指定席 ${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}），各列車種類的自由席票價均為 ${NON_RESERVED}。最便宜的官方票價是 smartEX 的 EX 早特 7：提前 7 天預訂光號或回聲號，票價為 ${HAYATOKU7}（希望號為 EX 早特 21，${HAYATOKU21}）。優惠座位數量有限，旺季不適用日期不販售。一般指定席票價以平常期票價為基準，於旺季加價 ¥200、最旺季加價 ¥400，離峰期減價 ¥200。於 ${OWN} 在 smartEX 與 JR東海官方網頁查核。`,
  },
  {
    q: "東京到大阪怎麼去最快？",
    a: `市中心之間最快的是東海道新幹線希望號：東京站到新大阪約 2 小時 27 分（2 小時 21 分至 2 小時 30 分），不用轉車，指定席 ${WINDOW_NOZOMI}。飛機羽田 → 伊丹表定約 1 小時 10 分（ANA 時刻表），但要另加前往羽田、報到，以及從機場到市區的時間；最便宜的是 JR 夜間巴士 ¥3,300 起，車程約 8 小時 30 分。${RECHECK} 查核。`,
  },
  {
    q: "希望號、光號、回聲號要多久？",
    a: `東京–新大阪希望號 2 小時 21 分至 2 小時 30 分，光號 2 小時 39 分至 3 小時 06 分，每站皆停的回聲號 3 小時 42 分至 3 小時 54 分（2026 年 12 月 18 日兩個方向的時刻表）。自由席三種列車都是 ${NON_RESERVED}，指定席希望號 ${WINDOW_NOZOMI}、光號與回聲號 ${WINDOW_HIKARI}。JR Pass 可直接搭光號與回聲號，搭希望號要另購 ${NOZOMI_TICKET} 車票。${RECHECK} 在 JR東海列車資訊查核。`,
  },
  {
    q: "大阪到東京新幹線怎麼買？",
    a: `與東京到大阪相同：在 JR 的 smartEX（網站或 App）訂新大阪 → 東京，希望號指定席 ${SMART_NOZOMI}，或在新大阪站售票機、售票櫃檯以 ${WINDOW_NOZOMI} 購買；票價與車程（約 2 小時 27 分）兩個方向相同。指定席於乘車 1 個月前 10:00 開賣，2026 年 12 月 18 日（週五）新大阪發往東京的希望號共 140 班，06:00 至 21:24。${RECHECK} 在 smartEX 票價表與 JR東海查核。`,
  },
  {
    q: "東京到大阪買 JR Pass 划算嗎？",
    a: `若行程僅限於東京與大阪之間，購買 JR Pass 並不划算。透過 smartEX 購買兩張希望號指定席車票，合計 ¥29,040，7 日普通車周遊卡線上購買 ${JR_PASS_ONLINE}，海外旅行社 ${JR_PASS_ORDER}（2026 年 10 月 1 日起的價格）。而且周遊卡搭希望號每次都要另購 ${NOZOMI_TICKET} 的車票，僅於日本國內的 JR 車站販售。同一週還要去廣島、金澤或東北，才開始划算。於 ${OWN} 在 japanrailpass.net 查核。`,
  },
];

const topPrep = [
  withKlookLocale(tokyoOsakaSameDayPrep[0], LOCALE, {
    label: "梅田、大阪車站周邊飯店",
    ctaLabel: "在 Klook 查看大阪車站周邊飯店 →",
    why: "從新大阪搭乘御堂筋線到梅田只需兩站，下車後很快就能抵達飯店。請預訂搭乘新幹線當晚的住宿。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[1], LOCALE, {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "抵達新大阪後，即可使用大阪地鐵與市營巴士，同一天也能用來參觀大阪城與搭乘遊船。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[2], LOCALE, {
    label: "當日行李配送（東京地區飯店 → 大阪地區飯店）",
    ctaLabel: "查看當日行李配送 →",
    why: "在東海道新幹線上，長、寬、高合計 161 至 250 公分的行李，須預約附超大件行李放置區的指定席。從飯店寄出行李後，即可在大阪領取。請在商品頁確認兩間飯店都在服務範圍內。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "smartEX 的 QR Code 電子車票、訂位變更及誤點通知都可在手機上查看，抵達東京車站前就需要行動數據。",
  }),
];

/** jtk-20261204-04: Umeda hotels (6.5%), Osaka Amazing Pass (5%), eSIM (20%) as same-day cards. */
const sameDayCards: KlookSameDayCard[] = [
  { ...topPrep[0], kind: "飯店" },
  { ...topPrep[1], kind: "交通券" },
  { ...topPrep[3], kind: "eSIM" },
];

const fareTablePrep = [
  withKlookLocale(tokyoOsakaFareTablePrep[0], LOCALE, {
    label: "大阪城、梅田藍天大廈與道頓堀遊船一日遊",
    ctaLabel: "查看大阪一日遊 →",
    why: "一天的導覽行程包含大阪城、梅田展望台與道頓堀遊船，適合抵達隔天早上，或從東京搭早班希望號的那天。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[1], LOCALE, {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "抵達新大阪後，即可使用大阪地鐵與市營巴士，同一天也能用來參觀大阪城與搭乘遊船。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[2], LOCALE, {
    label: "日本環球影城周邊飯店（環球城）",
    ctaLabel: "在 Klook 查看環球城飯店 →",
    why: "如果前往大阪的主要目的就是造訪日本環球影城，從環球城站步行約 5 分鐘就到園區入口，請把同一晚的房間和座位一起訂好。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "smartEX 變更、QR Code 電子車票與誤點通知都會傳到手機上，抵達東京車站前就需要行動數據。",
  }),
];

const arrivalPrep = [
  withKlookLocale(tokyoOsakaArrivalPrep[0], LOCALE, {
    label: "道頓堀白天美食導覽",
    ctaLabel: "查看美食導覽 →",
    why: "行程時間為 11:00 至 14:00，約在 08:00 前從東京搭車出發，即可趕上行程，下午還有時間。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[1], LOCALE, {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "抵達新大阪後，即可使用大阪地鐵與市營巴士，同一天也能用來參觀大阪城與搭乘遊船。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[2], LOCALE, {
    label: "梅田、大阪車站周邊飯店",
    ctaLabel: "在 Klook 查看大阪車站周邊飯店 →",
    why: "一併預訂住宿與新幹線車票，要搭的車次和抵達當晚的住宿一次就能確定。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "變更 smartEX 座位或查看誤點通知都在手機上進行，抵達東京車站前就需要行動數據。",
  }),
  withKlookLocale(luggageDeliveryCards.tokyoToOsakaFlyHome, LOCALE, {
    label: "行李配送（大阪、京都飯店 ⇔ 關西機場）",
    ctaLabel: "查看飯店 → 關西機場配送 →",
    why: "如果從關西機場搭機返國，最後一天早上和移動日的做法相同：先將行李從大阪或京都的飯店寄出，再於關西機場領取。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "行李配送使用方式（英文）" },
  }),
];

const stayAreas = [
  withKlookLocale(tokyoOsakaArrivalStayAreas[0], LOCALE, {
    area: "大阪梅田",
    why: "從新大阪搭御堂筋線兩站，與大阪車站相連；回程也搭火車的話，是較方便的住宿區域。",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[1], LOCALE, {
    area: "大阪難波",
    why: "從新大阪搭同一班御堂筋線列車直達，走路可到道頓堀，也是前往關西機場的南海電鐵列車的起站。",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[2], LOCALE, {
    area: "大阪天王寺",
    why: "御堂筋線常用區段的終點；如果從關西機場出境，JR 關空特急 HARUKA 停靠天王寺站。",
  }),
];

const tourPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "大阪道頓堀白天美食導覽",
    desc: "11:00 至 14:00、2 至 10 人、3 小時的併團徒步導覽，包含串炸、章魚燒、居酒屋季節午餐套餐與在地甜點",
  }),
  withKlookLocale(osakaAmazingPass, LOCALE, {
    title: "大阪周遊卡（1 日／2 日）",
    desc: "可不限次數搭乘大阪地鐵與市營巴士，並可免費參觀 40 多處設施的電子周遊卡",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京到大阪新幹線" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function LastChecked({ date, sources }: { date: string; sources: { label: string; href?: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>最後查核：{date}</strong>。{" "}
      {sources.map((s, i) => (
        <span key={s.label}>
          {i > 0 ? "、" : ""}
          {s.href ? (
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </span>
      ))}
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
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
                    className={c === 0 ? styles.tdProvider : c === 1 ? styles.tdPrice : undefined}
                    style={{ fontSize: c === 0 ? "0.88rem" : "0.85rem" }}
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

export default function ZhTwTokyoToOsakaShinkansenPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            希望號、光號與回聲號各座位等級的票價，新幹線要坐多久，JR Pass 划不划算，以及在哪裡購票。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "JR 官方票價（標註查詢日）", "JR Pass 回本點", "購票方式比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
<strong>東京到大阪</strong>搭<strong>東海道新幹線希望號</strong>約 <strong>2 小時 27 分</strong>（2 小時 21 分至 2 小時 30
            分，不用轉車），<strong>東京到大阪新幹線票價</strong>為指定席單程 <strong>{WINDOW_NOZOMI}</strong>（JR 的 smartEX {SMART_NOZOMI}），自由席{" "}
            {NON_RESERVED}。飛機羽田 → 伊丹表定約 1 小時 10 分，但加上往返機場與報到後並不比新幹線快；最便宜的 JR 夜間巴士 ¥3,300 起，車程約 8 小時
            30 分。<strong>大阪到東京票價與車程相同</strong>，指定席於乘車 1 個月前 10:00 開賣；最便宜的官方車票是 smartEX 的 EX 早特 7（提前 7
            天預訂光號或回聲號 {HAYATOKU7}，希望號 EX 早特 21 為 {HAYATOKU21}）。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：2026-12-18（smartEX 指定席票價表、JR東海列車資訊兩個方向、ANA 國內線時刻表、
            <a href="https://global.jr-central.co.jp/en/nozomi/" target="_blank" rel="noopener noreferrer">
              JR東海希望號說明（10:00 開賣）
            </a>
            ）。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>希望號指定席票價</p>
                <p className={styles.verdictStatValue}>{WINDOW_NOZOMI}，smartEX {SMART_NOZOMI}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>希望號車程</p>
                <p className={styles.verdictStatValue}>一般 2 小時 27 分，最快 2 小時 21 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜的車票</p>
                <p className={styles.verdictStatValue}>7 天前預訂 {HAYATOKU7}，自由席 {NON_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass 搭希望號</p>
                <p className={styles.verdictStatValue}>需另購 {NOZOMI_TICKET} 車票</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>簡單來說：</strong>除非同一週還要去廣島、金澤或東北，否則去程與回程各買一張希望號指定席車票。smartEX 兩張單程票{" "}
              ¥29,040，最便宜的 7 日周遊卡則是 {JR_PASS_ONLINE}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看東京 → 大阪車票 →
              </KlookLink>
              <JbtButton route="tokyoOsaka" locale="zh-tw" />
            </div>
          </div>
        </div>

        {/* jtk-20261218-R04: the shinkansen / flight / night bus comparison moved up as the answer to 東京到大阪. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>新幹線、飛機與夜間巴士比較</span>
          <h2 className={styles.sectionTitle}>東京到大阪怎麼去最快？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            市中心之間最快的是新幹線希望號：從東京車站到新大阪約 2 小時 27 分，指定席 {WINDOW_NOZOMI}，出發及抵達時都無須往返機場。飛機羽田 → 伊丹表定約
            1 小時 10 分，但需另計前往羽田、報到，以及從伊丹或關西機場前往大阪市區的時間；最便宜的是 ¥3,300 起、約 8 小時 30 分的 JR 夜間巴士。
          </p>
          <Table
            head={["選項", "時間", "費用（成人 1 名、單程）", "市中心之間的交通", "資料來源與查核日"]}
            rows={altRows.map((r) => [r.option, r.time, r.cost, r.centre, r.source])}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "smartEX 服務說明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "西日本 JR 巴士 東京 ⇔ 大阪票價", href: "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html" },
              { label: "JR 巴士關東 Dream 號時刻表（PDF）", href: "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf" },
              { label: "ANA 東京 → 大阪航班", href: "https://www.ana.co.jp/en-jp/flights-from-tokyo-to-osaka" },
              {
                label: "ANA 國內線時刻表 2026/10/25–2027/1/31（PDF）",
                href: "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_osaka_20261025_20270131.pdf",
              },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            巴士票價由營運業者依日期訂定，車程以 JR 巴士關東時刻表中東京車站 → 大阪車站最早的班次為準（票價於 {OWN} 查核）。飛行時間為 ANA
            時刻表上的表定時間；ANA 的票價為該頁面顯示的過去 48 小時內查詢到的來回票價，並非保證價格。夜間巴士的比較請見
            <Link href="/zh-tw/guides/transport/tokyo-to-osaka-night-bus" style={linkStyle}>
              東京到大阪夜行巴士
            </Link>
            。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            途中想在京都停留嗎？
            <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              東京到京都交通
            </Link>
            比較了這一段的巴士與火車，
            <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到東京新幹線攻略
            </Link>
            則介紹回程。其他路段請看
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新幹線購票方式（英文）
            </Link>
            的表格，比較 smartEX、車站購票、Klook 與 JR Pass 等購票方式，以及大件行李座位的規定。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            從東京到大阪途中可以在名古屋下車嗎？
          </h3>
          <p className={styles.bodyText}>
            可以，但須持有搭乘距離超過 100 公里的普通乘車券：JR東海允許在起點與終點之間的車站中途下車（出站後再進站），但不得折返搭乘。持新幹線特急券中途出站後，不得使用同一張特急券繼續搭乘，因此，請分別購買東京
            → 名古屋及名古屋 → 新大阪的特急券；smartEX 則不能中途下車，出站後，尚未搭乘的區段即告失效。規定於 2026 年 11 月 13 日在 JR東海的
            <a href="https://global.jr-central.co.jp/en/tickets/type/stopovers.html" target="_blank" rel="noopener">
              中途下車說明頁
            </a>
            與 smart-ex.jp 查核。在名古屋怎麼安排這一天，請見
            <Link href="/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              東京到名古屋新幹線指南
            </Link>
            。
          </p>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>東京到大阪新幹線票價多少？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望號指定席單程 {WINDOW_NOZOMI}，smartEX {SMART_NOZOMI}（成人 1 名、平常期），smartEX 早鳥優惠票最低為 {HAYATOKU7}。三種列車的自由席票價均為{" "}
            {NON_RESERVED}，不隨季節變動；一般指定席票價於旺季加價 ¥200、最旺季加價 ¥400，離峰期減價 ¥200，EX 早特在適用日期內均採相同票價。下表票價也適用於大阪到東京。
          </p>
          <Table
            head={["車種", "東京 → 新大阪", "自由席", "指定席（車站／smartEX）", "綠色車廂", "可用 JR Pass？"]}
            rows={fareRows.map((r) => [r.train, r.time, r.nonReserved, r.reserved, r.green, r.pass])}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "JR東海 東海道新幹線", href: "https://global.jr-central.co.jp/en/" },
              { label: "JR東海與 JR西日本新聞稿，2026 年 10 月 16 日（車站票價）", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "smartEX 指定席票價（PDF）", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "smartEX 服務說明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "EX 早特 7", href: "https://smart-ex.jp/en/product/hayatoku7/" },
              { label: "EX 早特 21", href: "https://smart-ex.jp/en/product/hayatoku21/" },
              { label: "JR東海列車資訊", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            車程是 JR東海時刻表資料中，2026 年 12 月 18 日東京到新大阪最快與最慢的班次。光號與綠色車廂的車站價格是依 JR東海新聞稿的費用表計算，各比
            smartEX 價格高 ¥200。EX 早特優惠適用的座位數量有限，從 1 個月前開始販售，旺季不適用日期（黃金週、日本盂蘭盆節、年末年初）不販售。Klook
            的價格依日期變動，因此本頁不列出。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            2026 年的新座位：自 2026 年 10 月 1 日起，東海道、山陽新幹線部分列車（2026 年 10 月時每天約 12 班，上下行合計）設有比綠色車廂更高等級的包廂{" "}
            <strong>Supreme Class Cabin</strong>（7 號車 1 至 2 人、10 號車 1 人），東京–新大阪希望號平常期 smartEX 價格為 10 號車 {SUPREME_10}、7 號車{" "}
            {SUPREME_7}。不能在 1 年前預約，於乘車 1 個月前 10:00 開賣（
            <a href="https://jr-central.co.jp/news/release/_pdf/000045683.pdf" target="_blank" rel="noopener noreferrer">
              JR東海與 JR西日本 2026 年 6 月 17 日新聞稿
            </a>
            、
            <a href="https://smart-ex.jp/en/reservation/reserve_smart/supremeclass/" target="_blank" rel="noopener noreferrer">
              smartEX Supreme Class
            </a>
            ，{RECHECK} 查核）。
          </p>
          <ShinkansenWhereToBuy route="tokyoOsaka" locale="zh-tw" />
          {/* jtk-20261218-R04: Japan Bullet Train (¥1,000 per booking) as the main button beside Klook, same-day cards under it. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <JbtButton route="tokyoOsaka" locale="zh-tw" />
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 東京 → 大阪車票 →
            </KlookLink>
          </div>
          {/* jtk-20261204-04 (moved here 18 Dec): Umeda hotels 6.5%, Osaka Amazing Pass 5%, eSIM 20%. */}
          <KlookSameDayCards heading="可與新幹線車票一併預訂的項目" cards={sameDayCards} locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>大阪 → 東京</span>
          <h2 className={styles.sectionTitle}>大阪到東京新幹線怎麼買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            買法與東京到大阪相同，票價也相同：在 JR 的 smartEX（網站或 App）訂新大阪 → 東京，希望號指定席 {SMART_NOZOMI}，或在新大阪站的售票機、售票櫃檯以{" "}
            {WINDOW_NOZOMI} 購買，自由席 {NON_RESERVED}。車程同樣約 2 小時 27 分（2 小時 21 分至 2 小時 30 分）。大阪的新幹線車站是新大阪站，而不是大阪站，從梅田搭御堂筋線兩站即可抵達。
          </p>
          <Table
            head={["方向", "希望號指定席（車站／smartEX）", "自由席", "希望號車程", "希望號首班、末班（12 月 18 日）"]}
            rows={[
              ["結論：兩個方向同票價、同車程", `${WINDOW_NOZOMI}／${SMART_NOZOMI}`, NON_RESERVED, "約 2 小時 27 分", "06:00 至晚上 9 點多"],
              ["東京 → 新大阪", `${WINDOW_NOZOMI}／${SMART_NOZOMI}`, NON_RESERVED, "2 小時 21 分至 2 小時 30 分", "06:00、21:30"],
              ["新大阪 → 東京", `${WINDOW_NOZOMI}／${SMART_NOZOMI}`, NON_RESERVED, "2 小時 21 分至 2 小時 30 分", "06:00、21:24"],
            ]}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "smartEX 指定席票價（PDF）", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "JR東海列車資訊（2026 年 12 月 18 日時刻表，兩個方向）", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
              { label: "JR東海希望號說明（乘車 1 個月前 10:00 開賣）", href: "https://global.jr-central.co.jp/en/nozomi/" },
            ]}
          />
          <p className={styles.bodyText}>
            指定席於乘車 1 個月前（前一個月的同一天）10:00 起在車站與線上同時開賣。smartEX 可在 1 年前的 5:30 起申請，但 1 年前預約的座位數有限，車次與座位在 1
            個月前 8:00 之後確定並以電子郵件通知。一般日期每小時最多 18 班，當天買自由席也能搭；{nozomiAllReservedPeriods.join("、")} 希望號全車指定席，請先訂位。末班車時間依星期而異，請查看搭乘日期的時刻表。從大阪出發途經京都的回程，可參考
            <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到東京新幹線攻略
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <JbtButton route="tokyoOsaka" locale="zh-tw" />
          </div>
        </section>

        <KlookTripPrep
          headingLevel={3}
          label="抵達大阪當天"
          heading="抵達大阪當天要預訂的項目"
          intro="搭乘新幹線只占當天行程的 2 小時。離開東京前先安排好其餘部分的四個項目：第一天的導覽行程、市區周遊卡、若以樂園為主要目的地，可預訂環球影城入口附近的住宿，以及手機的行動數據。"
          items={fareTablePrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>車程</span>
          <h2 className={styles.sectionTitle}>希望號、光號、回聲號要多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望號約 2 小時 27 分最快，光號 2 小時 39 分至 3 小時 06 分，每站皆停的回聲號 3 小時 42 分至 3 小時 54 分。三種列車的自由席都是 {NON_RESERVED}，指定席希望號貴
            ¥320，三種列車都不用轉車就能往返東京與新大阪。
          </p>
          <Table
            head={["車種", "東京 → 新大阪", "新大阪 → 東京", "每天班次（下行／上行）", "票價（車站）"]}
            rows={speedRows.map((r) => [r.train, r.west, r.east, r.count, r.fare])}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "JR東海列車資訊（2026 年 12 月 18 日時刻表，兩個方向）", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
              { label: "smartEX 指定席票價（PDF）", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "JR東海與 JR西日本新聞稿（車站票價）", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
            ]}
          />
          <Table
            head={["項目", "班次與車程", "資料說明", "資料來源"]}
            rows={frequencyRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            班次與車程為 2026 年 12 月 18 日（週五）JR東海時刻表資料中東京站與新大阪站出發的全部列車。根據同一份資料，2026 年 11 月 21 日（週六）的希望號共有 160 班，所以週末與假日班次較多。行李規定與新幹線整體介紹，請見{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新幹線新手指南（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>東京到大阪買 JR Pass 划算嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只來回一趟並不划算：透過 smartEX 購買兩張希望號指定席車票，合計 ¥29,040，最便宜的 7 日周遊卡是 {JR_PASS_ONLINE}。周遊卡可搭光號與回聲號，但每次搭希望號都要另購{" "}
            {NOZOMI_TICKET} 的車票，而且僅於日本國內的 JR 車站販售，乘車 1 個月前開始發售。
          </p>
          <Table
            head={["問題", "答案", "費用"]}
            rows={passRows.map((r) => [r.item, r.answer, r.cost])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "japanrailpass.net 價格", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "japanrailpass.net 希望號與瑞穗號車票", href: "https://japanrailpass.net/en/use/special-ticket/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            14 日與 21 日普通車周遊卡線上 ¥80,000、¥100,000，旅行社 ¥84,000、¥105,000。
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 價格指南
            </Link>
            整理了 2026 年 10 月的漲價，並可依您預計搭乘的路段計算划算與否。想經由金澤前往大阪嗎？
            <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              北陸拱型鐵路周遊券（Hokuriku Arch Pass）
            </Link>
            可在 7 天內搭北陸新幹線與雷鳥號從東京到大阪，但不能搭東海道新幹線。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS（7／14／21 日）→
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              或在 Klook 買單程票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>東京到大阪新幹線怎麼訂票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            若希望以最低票價購買指定席、免費變更訂位，並使用無須取票的 QR Code 電子車票，可使用 smartEX；若已在日本並打算當天出發，可到車站購票；若想與其他行程一併結帳，可透過
            Klook 購票。smartEX 的車票自乘車日 1 年前的 5:30 起開賣，至發車前 4 分鐘截止，座位在 1 個月前的 8:00 後確定。
          </p>
          <Table
            head={["購票管道", "價格", "車票與取票", "變更與退票", "超大件行李座位"]}
            rows={bookingRows.map((r) => [r.route, r.price, r.ticket, r.cancel, r.bag])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "smartEX 服務說明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "smartEX 超大件行李", href: "https://smart-ex.jp/en/entraining/oversized-baggage/" },
              { label: "JR東海 超大件行李", href: "https://global.jr-central.co.jp/en/info/oversized-baggage/" },
              { label: "JR東海與 JR西日本新聞稿（車站票價）", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "japanrailpass.net 希望號與瑞穗號車票", href: "https://japanrailpass.net/en/use/special-ticket/" },
              { label: "Klook 東京 → 大阪鐵路頁面（規定顯示在結帳頁面）" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 選擇車次與座位等級 →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            東京到大阪新幹線需要先劃位嗎？
          </h3>
          <p className={styles.bodyText}>
            一般日期無須提前劃位，但以下期間必須劃位：這些期間希望號全車都是指定席，當天也無法購買希望號自由席車票，早班列車的車票最先售罄。光號與回聲號仍有自由席車廂，但 JR
            提醒可能非常擁擠。於 {EARLIER} 在 JR東海網站查核。
          </p>
          <ul className={styles.pickList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}>
                <span className={styles.proIcon}>▸</span>
                <span><strong>{period}</strong></span>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            其他日期只有三種情況需要先劃位：三邊合計 161 至 250 公分的行李，需要附超大件行李放置區的指定席（未預約這類座位便上車，需支付 ¥1,000，超過 250
            公分的行李不能帶上車）；有必須配合固定時間的轉乘行程；或想看富士山。自由席車廂無法預約上述兩類座位。行李規定於 {OWN} 在 JR東海的
            <a href="https://global.jr-central.co.jp/en/info/oversized-baggage/" target="_blank" rel="noopener noreferrer">
              超大件行李說明頁
            </a>
            查核。
          </p>
          <p className={styles.bodyText}>
            如果主要需要解決的是行李搬運問題，而非座位問題，可以讓行李另外運送：Klook 提供的 LuggAgent 當日行李配送服務，會把行李從東京地區的飯店送到大阪地區的飯店。訂購前請在商品頁確認兩間飯店都在服務範圍內，以及當天早上的行李收件截止時間。較慢但較便宜的是大和運輸的宅急便（TA-Q-BIN），各尺寸價格請見
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>
              日本行李配送（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={LUGGAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              東京 → 大阪當日行李配送 →
            </KlookLink>
          </div>

        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山座位</span>
          <h2 className={styles.sectionTitle}>從東京到大阪，坐在哪一側可以看到富士山？</h2>
          <p className={styles.bodyText}>
            列車往西行駛時的右側：普通車選 <strong>E 座</strong>，綠色車廂選 <strong>D 座</strong>，這是 JR東海官方指南推薦的座位。可在 smartEX
            的座位圖上選擇，或在售票櫃檯指定；能否看到富士山取決於天氣，JR東海也提醒可能看不到富士山。於 {EARLIER} 在
            <a href="https://global.jr-central.co.jp/en/goldenroute/shinkansen/" target="_blank" rel="noopener noreferrer">
              JR東海 Shinkansen Perfect Guide
            </a>
            查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票價調整</span>
          <h2 className={styles.sectionTitle}>東京到大阪新幹線票價會漲嗎？</h2>
          <p className={styles.bodyText}>
            會，自 2027 年起調漲。JR東海與 JR西日本於 2026 年 10 月 16 日宣布，自 <strong>2027 年 7 月 1 日起購買的希望號指定席車票</strong>將調漲，東京到新大阪從{" "}
            {WINDOW_NOZOMI} 調為 <strong>¥15,420</strong>。綠色車廂自 2027 年 12 月 15 日起搭乘的車票，從 ¥19,590 調為 <strong>¥23,290</strong>。自由席費用不變，在這些日期前購票的行程不受影響。新聞稿僅列出於車站購票的票價，沒有
            smartEX 價格。{EARLIER} 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵達</span>
          <h2 className={styles.sectionTitle}>搭新幹線抵達後，大阪住哪裡好？</h2>
          <p className={styles.bodyText}>
            梅田或難波，兩個地區皆可從新大阪搭乘御堂筋線抵達。新幹線不停靠大阪車站，所以最後這段地鐵每趟都少不了；前往梅田只需兩站，前往難波則再多搭幾站，皆可搭乘同一條地鐵路線直達。各區比較請見
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>
              大阪住宿區域指南（英文）
            </Link>
            。如果上午就抵達，價格為 {PRICES.osakaAmazingPass.adult} 的大阪周遊卡 1 日券可用於搭乘地鐵及參觀景點（營運單位價格，於{" "}
            {dateLabel(PRICES.osakaAmazingPass.checked, LOCALE)} 查核）；
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              大阪周遊卡回本計算表（英文）
            </Link>
            有詳細計算，
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              大阪 2 天行程（英文）
            </Link>
            則安排之後的行程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              大阪周遊卡 →
            </KlookLink>
            <KlookLink href={FOOD_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              道頓堀美食導覽 →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="御堂筋線沿線的大阪飯店"
          intro="這三個地區皆可從新大阪搭乘御堂筋線抵達，因此，選擇住宿地區時，應以後續行程為考量，而非前往住宿地區的交通方式。"
          areas={stayAreas}
          mapPlace="umeda"
        />

        <KlookTripPrep
          label="和新幹線一起安排"
          heading="抵達當天要預訂的項目"
          intro="當天的 JR 列車行程已安排妥當。其餘需要準備的是：抵達後的午餐、市區交通、住宿、手機的行動數據，以及若從關西機場搭機返國，最後一天早上的行李配送。"
          items={arrivalPrep}
        />

        <KlookTourPicks
          heading="抵達第一天下午可以預訂的行程"
          intro="若於中午前後抵達大阪，這兩項活動即可充實當天的行程。可預訂日期與最新價格請至商品頁確認。"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出發前</span>
          <h2 className={styles.sectionTitle}>搭車前的必備項目</h2>
          <p className={styles.bodyText}>
            行動數據。smartEX 變更、QR Code 電子車票與誤點通知都在手機上，一走出新大阪車站就需要查看地圖。{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>
              日本 eSIM 推薦攻略
            </Link>
            比較了其他選擇。
          </p>
        </section>

        <Related
          items={[
            { href: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本行程（2026）：9 天每日安排（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新幹線指南 2026：車票、周遊卡與新手須知（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-to-kyoto", title: "東京到京都新幹線 2026：票價、車程時間與最便宜的方式" },
            { href: "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到東京新幹線 2026：票價、車程時間與購票方式" },
            { href: "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen", title: "東京到名古屋新幹線 2026：票價、車程時間與購票方式" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：10 月 1 日新價格與值不值得" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先預訂新幹線車票，再安排大阪的行程</h2>
            <p className={styles.ctaBannerDesc}>
              想看富士山可選 E 座，攜帶大型行李時請預約附行李放置區的指定席，持 JR Pass 就搭光號。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看東京 → 大阪車票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
