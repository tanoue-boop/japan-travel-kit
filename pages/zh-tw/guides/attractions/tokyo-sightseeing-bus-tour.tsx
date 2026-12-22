// Mirrors the English page (pages/guides/attractions/tokyo-sightseeing-bus-tour.tsx) as of
// 2026-12-22 (task jtk-20261223-TR01): same sections, tables, FAQ and Klook / GetYourGuide blocks in
// the same order, every figure unchanged (SKY HOP BUS ¥4,800 / ¥7,000, 3 routes and 19 stops from the
// operator's 1 June 2026 brochure timetable; Hato Bus English courses ¥6,300–¥15,000 and the open-top
// drive ¥2,200–¥2,400, read 14 Dec 2026). Title terms: 東京觀光巴士, 哈多巴士（Hato Bus）, 一日遊
// (gotokyo.org/tc, livejapan zh-tw, checked 22 Dec 2026). The open-top double-decker is 敞篷雙層巴士.
// No Klook ad id of its own: the spare list in data/klook-adids.json was empty on 22 Dec 2026.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  TRAIL_BASE,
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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import type { GygListing } from "../../../../lib/gyg-links";
import {
  hatoBusAfternoonTour,
  hatoBusMorningTour,
  klookEsim,
  skyhopBusDayTicket,
  skyhopHopOnHopOffBus,
  tokyoBusTourTripPrep,
  tokyoOpenTopBusSightseeing,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour";
const TITLE = "東京觀光巴士 2026：哈多巴士與敞篷雙層巴士一日遊比較";
const H1 = "東京觀光巴士 2026：哈多巴士（Hato Bus）一日遊與 SKY HOP BUS 敞篷雙層巴士比較";
const DESC =
  "東京觀光巴士比較：敞篷雙層巴士 1 日券 ¥4,800、2 日券 ¥7,000；哈多巴士（Hato Bus）英語導覽半日遊與一日遊 ¥6,300～¥15,000。";
const GYG_SLUG = "zh-tw-tokyo-sightseeing-bus-tour";

const CHECKED = dateLabel("2026-12-14", LOCALE);
const HATO_EN_URL = "https://www.hatobus.com/v01/en/course";
const HATO_AE301_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE301";
const HATO_AE302_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE302";
const HATO_AE305_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE305";
const HATO_AE308_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE308";
const HATO_AE301_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE301";
const HATO_AE308_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE308";
const HATO_OPENTOP_URL = "https://www.hatobus.co.jp/feature/opentopbus";
const SKYHOP_URL = "https://skyhopbus.com/";
const SKYHOP_FAQ_URL = "https://skyhopbus.com/faq/";
const SKYHOP_BUSES_URL = "https://skyhopbus.com/bus_introduction";
const SKYHOP_BROCHURE_URL = "https://skyhopbus.com/other_services/p/digital%20brochure";
const SKYHOP_NEWS_URL = "https://skyhopbus.com/news";
const METRO_URL = "https://www.tokyometro.jp/en/ticket/travel/index.html";

const gygTokyoHopOnHopOff: GygListing = {
  title: "東京隨上隨下巴士與巴士行程",
  what: "GetYourGuide 的東京隨上隨下巴士分類，SKY HOP BUS 車票與敞篷觀光巴士都在同一個列表",
  url: "https://www.getyourguide.com/tokyo-l193/hop-on-hop-off-tours-tc9/",
};

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const skyhopDay = withKlookLocale(skyhopBusDayTicket, LOCALE, {
  title: "SKY HOP BUS 1 日券／2 日券（Klook）",
  desc: "可搭乘 SKY HOP BUS 全部 3 條路線的敞篷隨上隨下車票：紅線（淺草、晴空塔）、藍線（東京鐵塔、台場、銀座）、綠線（新宿、澀谷），在丸之內三菱大樓售票處或車上兌換",
});
const skyhopOther = withKlookLocale(skyhopHopOnHopOffBus, LOCALE, {
  title: "東京隨上隨下巴士（SKY HOP BUS）",
  desc: "往返淺草、台場、六本木與澀谷路線的敞篷隨上隨下車票",
});
const hatoMorning = withKlookLocale(hatoBusMorningTour, LOCALE, {
  title: "哈多巴士英語導覽半日遊（上午）",
  desc: "哈多巴士英語半日遊的上午班次，可選擇從東京車站或新宿站出發",
});
const hatoAfternoon = withKlookLocale(hatoBusAfternoonTour, LOCALE, {
  title: "哈多巴士英語導覽半日遊（下午）",
  desc: "從東京車站出發，由英語導遊帶領參觀皇居、東京鐵塔與淺草淺草寺的哈多巴士下午行程，約 18:00 回到東京車站",
});
const dayBusTour = withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
  title: "東京觀光巴士一日遊",
  desc: "由導遊帶領的巴士一日遊，參觀皇居庭園、淺草與東京晴空塔，提供多語語音導覽",
});
const openTopLoop = withKlookLocale(tokyoOpenTopBusSightseeing, LOCALE, {
  title: "東京敞篷觀光巴士（70 分鐘）",
  desc: "70 分鐘的敞篷觀光巴士環線，行經東京車站、丸之內、赤坂、明治神宮外苑、六本木、東京鐵塔與銀座，提供 6 種語言的語音導覽",
});
const subway = withKlookLocale(tokyoSubwayTicket, LOCALE);
const esim = withKlookLocale(klookEsim, LOCALE);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "東京車站、丸之內周邊飯店",
    ctaLabel: "到 Klook 查看飯店價格 →",
    why: "哈多巴士英語行程與 SKY HOP BUS 都從東京車站丸之內一側出發，住在這一帶，步行即可到達 08:20 的報到地點。",
  },
  {
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    why: "巴士行程只占半天，其他日子與下車後的晚上可以用地鐵券移動。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "離開飯店後，集合地點、SKY HOP BUS 時刻表與掃 QR Code 收聽的語音導覽，都要用手機查看。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = tokyoBusTourTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

/** 表 1：所有巴士選項。第一列是結論。 */
const busRows = [
  {
    name: "結論：想在喜歡的地方下車 → SKY HOP BUS 1 日券；想聽英語導遊現場解說 → 哈多巴士 TOKYO MORNING 或 AFTERNOON",
    price: "¥4,800／¥6,300",
    time: "搭乘當天全天／約 4 小時",
    route: "3 條路線、19 個站／固定路線：皇居、東京鐵塔、淺草",
    lang: "語音導覽 7 種語言／英語導遊隨車",
    book: "不需要／建議事先購票",
    verdict: true,
  },
  {
    name: "SKY HOP BUS 1 日券（隨上隨下）",
    price: "¥4,800（兒童 ¥2,400）",
    time: "僅限搭乘當天有效，不是 24 小時",
    route: "紅線、藍線、綠線 3 條路線，19 個站，可自由換線",
    lang: "語音導覽：英語、西班牙語、法語、德語、中文、韓語、日語",
    book: "不需要：可在丸之內售票處或車上購票，建議線上購票",
  },
  {
    name: "SKY HOP BUS 2 日券",
    price: "¥7,000（兒童 ¥3,500）",
    time: "連續 2 天，不是 48 小時",
    route: "同樣 3 條路線",
    lang: "同樣的語音導覽",
    book: "不需要；線上車票購買後 3 個月內可使用",
  },
  {
    name: "哈多巴士 TOKYO MORNING（AE301）",
    price: "¥6,300（兒童 ¥4,300）",
    time: "新宿 08:20 或東京車站 09:00 出發，約 13:00 回到東京車站",
    route: "皇居前廣場、東京鐵塔主展望台、淺草寺與仲見世",
    lang: "英語導遊隨車",
    book: "建議事先購票；有空位才接受現場報名。12 月 1 日至 29 日週二、週五不出團",
  },
  {
    name: "哈多巴士 TOKYO AFTERNOON（AE302）",
    price: "¥6,300（兒童 ¥4,300）",
    time: "東京車站 14:00 出發，約 18:00 回到東京車站",
    route: "同樣三個景點",
    lang: "英語導遊隨車",
    book: "建議事先購票。12 月 1 日至 29 日週二、週五不出團",
  },
  {
    name: "哈多巴士 PANORAMIC TOKYO（AE308），含午餐一日遊",
    price: "¥13,000（兒童 ¥7,500）",
    time: "東京車站 08:20 出發，約 18:00 回到東京車站",
    route: "明治神宮、皇居前廣場、台場、淺草、晴空塔天望甲板",
    lang: "英語導遊隨車",
    book: "建議事先購票；出團至 2026 年 12 月 28 日，部分日期不出團",
  },
  {
    name: "哈多巴士 DYNAMIC TOKYO（AE305），含午餐與東京灣遊船一日遊",
    price: "¥15,000（兒童 ¥11,000）",
    time: "新宿 08:00 或東京車站 08:40 出發，約 17:20 回到東京車站",
    route: "皇居前廣場、淺草、抹茶、台場、東京灣遊船、東京鐵塔",
    lang: "英語導遊隨車",
    book: "建議事先購票；2026 年 12 月 16 日前每週一、三、五出團，之後 2027 年 3 月起出團",
  },
  {
    name: "哈多巴士 TOKYO Panorama Drive（敞篷觀光巴士，中途不下車）",
    price: "¥2,200～¥2,400",
    time: "約 1 小時，09:00～16:30 每 30 分鐘一班",
    route: "從東京車站出發繞一圈，全程在車上",
    lang: "車上多語導覽系統",
    book: "建議事先購票；行駛至 2027 年 3 月 14 日",
  },
  {
    name: "Klook 其他巴士行程：東京觀光巴士一日遊（皇居庭園、淺草、晴空塔）",
    price: "請見商品頁面",
    time: "全天",
    route: "商品頁面所列的固定路線",
    lang: "英語導遊",
    book: "需要，指定日期",
  },
  {
    name: "Klook 其他巴士行程：70 分鐘敞篷觀光巴士環線",
    price: "請見商品頁面",
    time: "70 分鐘，中途不下車",
    route: "東京車站、赤坂、六本木、東京鐵塔、銀座",
    lang: "預錄多語導覽",
    book: "需要，指定日期",
  },
];

/** 表 2：SKY HOP BUS 路線（營運公司時刻表，2026 年 6 月 1 日版）。 */
const routeRows = [
  {
    route: "紅線：淺草、東京晴空塔（R1～R10）",
    stops: "小傳馬町、兩國（江戶東京博物館）、東京晴空塔站、淺草花川戶、淺草田原町、上野站、上野松坂屋、秋葉原（末廣町）、新日本橋",
    loop: "1 小時 30 分",
    deps: "每天 12 班：首班 09:15，末班 16:30",
    gap: "25～65 分鐘",
    last: "18:00 回到丸之內；淺草花川戶末班車 17:08、晴空塔 17:00",
  },
  {
    route: "藍線：東京鐵塔、台場、築地、銀座（B1～B6）",
    stops: "東京鐵塔、東京王子大飯店（增上寺）、富士電視台（台場，首班與末班不停靠）、東京電訊港站、築地／銀座",
    loop: "1 小時 16 分～1 小時 22 分",
    deps: "每天 8 班：首班 09:15，末班 18:10",
    gap: "35～95 分鐘",
    last: "19:26 回到丸之內（天黑後行駛的班次）；東京鐵塔末班車 18:30",
  },
  {
    route: "綠線：新宿、澀谷（G1～G6）",
    stops: "新宿御苑前站、新宿站南口、新宿三井大樓（西新宿）、澀谷區公所（往原宿）、東京鐵塔（7 班中有 4 班）",
    loop: "1 小時 30 分～1 小時 48 分；經東京鐵塔 1 小時 52 分～1 小時 58 分",
    deps: "每天 7 班：首班 09:15，末班 16:45",
    gap: "30 分鐘～2 小時 10 分（09:45～11:55 之間沒有班次）",
    last: "18:33 回到丸之內；新宿站南口末班車 17:22、澀谷 17:50",
  },
];

/** 表 3：1 日券與 2 日券每圈的花費。 */
const ticketRows = [
  {
    ticket: "結論：一天搭 2 圈以上，或第二天也要搭",
    price: "¥4,800／¥7,000",
    valid: "搭乘當天／連續 2 天",
    perLoop: "2 圈＝每圈 ¥2,400；3 圈＝每圈 ¥1,600",
    pays: "2 日券比兩張 1 日券便宜 ¥2,600",
    verdict: true,
  },
  {
    ticket: "SKY HOP BUS 1 日券",
    price: "¥4,800（兒童 ¥2,400）",
    valid: "搭乘當天，不是 24 小時；最後一班回到丸之內 19:26",
    perLoop: "1 圈 ¥4,800、2 圈 ¥2,400、3 圈 ¥1,600",
    pays: "搭 2 圈時每圈 ¥2,400，等於哈多巴士不下車敞篷觀光巴士（¥2,200～¥2,400）的最高價，而且可以中途下車",
  },
  {
    ticket: "SKY HOP BUS 2 日券",
    price: "¥7,000（兒童 ¥3,500）",
    valid: "從第一次搭乘起連續 2 天，不是 48 小時",
    perLoop: "每天 ¥3,500；2 天搭 4 圈＝每圈 ¥1,750",
    pays: "比 1 日券貴 ¥2,200；兩張 1 日券要 ¥9,600",
  },
  {
    ticket: "比較基準：哈多巴士 TOKYO Panorama Drive（A1301，敞篷觀光巴士）",
    price: "¥2,200～¥2,400（兒童 ¥1,100～¥1,200）",
    valid: "從東京車站出發繞行 1 小時，中途不下車",
    perLoop: "一圈 ¥2,200～¥2,400",
    pays: "只想坐一趟經過東京鐵塔、彩虹大橋與銀座，這個比較便宜",
  },
];

/** 表 4：哈多巴士英語半日遊與一日遊，以及 12 月至 2 月的出團日。 */
const hatoRows = [
  {
    course: "結論：抵達東京後的第一個上午 → TOKYO MORNING；含午餐的一整天 → PANORAMIC TOKYO",
    length: "約 4 小時／約 9 小時 40 分",
    price: "¥6,300／¥13,000",
    times: "東京車站 09:00 → 約 13:00／08:20 → 約 18:00",
    winter: "不出團日期請查看行程日曆",
    verdict: true,
  },
  {
    course: "TOKYO MORNING（AE301），半日遊",
    length: "約 4 小時（新宿出發 4 小時 40 分）",
    price: "¥6,300（兒童 ¥4,300）",
    times: "新宿 08:20 或東京車站 09:00 → 東京車站約 13:00",
    winter: "出團至 12 月 30 日，12 月 1 日至 29 日週二、週五除外；2027 年 1 月 3 日起，1 月 4、7、11、14、19、22、26、28、31 日及 2 月 1 日至 25 日的週一、週四不出團",
  },
  {
    course: "TOKYO AFTERNOON（AE302），半日遊",
    length: "約 4 小時",
    price: "¥6,300（兒童 ¥4,300）",
    times: "東京車站 14:00 → 約 18:00",
    winter: "出團日與 TOKYO MORNING 相同",
  },
  {
    course: "PANORAMIC TOKYO（AE308），含午餐一日遊",
    length: "約 9 小時 40 分",
    price: "¥13,000（兒童 ¥7,500）",
    times: "東京車站 08:20 或新宿 08:50 → 東京車站約 18:00",
    winter: "出團至 12 月 28 日；2027 年 1 月 5 日起，1 月 12 日與 31 日不出團",
  },
  {
    course: "DYNAMIC TOKYO（AE305），含午餐與東京灣遊船一日遊",
    length: "約 8 小時 40 分",
    price: "¥15,000（兒童 ¥11,000）",
    times: "新宿 08:00 或東京車站 08:40 → 約 17:20",
    winter: "12 月 16 日前每週一、三、五；下一期 3 月 2 日起",
  },
  {
    course: "TOKYO Panorama Drive（A1301），敞篷觀光巴士，中途不下車",
    length: "約 1 小時",
    price: "¥2,200～¥2,400",
    times: "東京車站出發，09:00～16:30 每 30 分鐘一班（沒有 13:00 班次）",
    winter: "每天行駛至 2027 年 3 月 14 日（3 月 7 日除外）；部分日期與時段停駛，購票時會顯示",
  },
];

/** 表 5：巴士、地鐵、導遊。 */
const compareRows = [
  {
    way: "由導遊帶領的巴士行程（哈多巴士英語半日遊）",
    cost: "半天 ¥6,300",
    freedom: "低：路線與時間固定",
    best: "抵達東京的第一天、還在調時差、年長旅客，或想聽英語解說的人",
  },
  {
    way: "隨上隨下巴士（SKY HOP BUS）",
    cost: "一天 ¥4,800",
    freedom: "中：3 條環線，想在哪裡下車都可以",
    best: "想逛好幾個區域又不想規劃轉乘的人；天氣乾爽的日子最適合",
  },
  {
    way: "東京地鐵券",
    cost: "24／48／72 小時 ¥1,000／¥1,500／¥2,000",
    freedom: "高：東京 Metro 與都營地鐵全線（不含 JR），依自己的步調移動",
    best: "第二天以後，或看得懂地鐵路線圖的人",
  },
  {
    way: "私人導遊",
    cost: "依各導遊而定，以團計價",
    freedom: "最高：自己決定路線與步調",
    best: "可分攤費用、想要客製行程的家庭或團體",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "SKY HOP BUS 1 日券可以用 24 小時嗎？",
    a: "不行。SKY HOP BUS 說明 ¥4,800 的 1 日券只限搭乘當天有效，不是 24 小時；¥7,000 的 2 日券是從第一次搭乘起連續 2 天，不是 48 小時。建議上午就開始搭乘。",
  },
  {
    q: "東京觀光巴士需要事先購票嗎？",
    a: "SKY HOP BUS 不需要：丸之內售票處與車上都有賣票，但營運公司建議線上購票，線上車票可在 3 個月內使用。哈多巴士實際上需要：只有還有空位時才接受現場報名，而且 2026 年 12 月的英語半日遊在週二與週五不出團。",
  },
  {
    q: "東京隨上隨下巴士每條路線要多久？",
    a: "依 SKY HOP BUS 2026 年 6 月 1 日的時刻表，從丸之內出發繞一圈，紅線（淺草、晴空塔）1 小時 30 分，藍線（東京鐵塔、台場、銀座）1 小時 16 分～1 小時 22 分，綠線（新宿、澀谷）1 小時 30 分到將近 2 小時，經過東京鐵塔的班次更久。首班車 09:15 出發，最後一班回到丸之內的是 19:26 的藍線。SKY HOP BUS 下雨時會提供雨衣照常行駛，大雨或強風時可能停駛。",
  },
  {
    q: "兒童可以搭東京隨上隨下巴士嗎？",
    a: "可以。未滿 6 歲坐在監護人腿上可免費搭乘 SKY HOP BUS，需要座位的兒童 1 日券 ¥2,400。車上沒有廁所，行駛中除了行李艙以外沒有放行李的空間。哈多巴士英語半日遊 6 至 11 歲兒童票為 ¥4,300。",
  },
  {
    q: "在東京哪裡可以購買隨上隨下巴士車票？",
    a: "三個地方：skyhopbus.com 線上購票（線上車票 3 個月內可使用）、東京車站旁丸之內三菱大樓的 SKYBUS 售票處，或在 19 個站中任何一站上車時於車上購票。Klook、GetYourGuide 等平台也販售同樣的 SKY HOP BUS 車票。座位不對號，車滿時需等下一班。",
  },
];

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "東京觀光巴士" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoSightseeingBusTourPage({ updated }: { updated: PageUpdated }) {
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

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            敞篷雙層隨上隨下巴士與哈多巴士的英語導覽行程，從價格、時間、路線、語言與購票方式逐項比較，並以表格整理路線，回答冬天是否適合搭乘。
          </p>
          <div className={styles.heroBadges}>
            {[`價格與時刻表確認於 ${CHECKED}`, "營運公司公布的數字", "3 條路線、19 個站"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS 1 日券／2 日券</p>
                <p className={styles.verdictStatValue}>¥4,800／¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS 路線</p>
                <p className={styles.verdictStatValue}>3 條路線、19 個站</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>哈多巴士英語行程</p>
                <p className={styles.verdictStatValue}>¥6,300～¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>出發地</p>
                <p className={styles.verdictStatValue}>東京車站丸之內</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>東京觀光巴士</strong>之一的敞篷雙層隨上隨下巴士 SKY HOP BUS，成人<strong>1 日券 ¥4,800、2 日券 ¥7,000</strong>，
              3 條路線都從東京車站旁的丸之內三菱大樓出發：紅線（淺草、晴空塔）繞一圈<strong>1 小時 30 分</strong>，藍線（東京鐵塔、台場、銀座）
              <strong>約 1 小時 20 分</strong>，綠線（新宿、澀谷）<strong>1 小時 30 分到將近 2 小時</strong>，首班車 09:15。另一種東京巴士行程是
              <strong>哈多巴士（Hato Bus）</strong>：固定路線、英語導遊隨車，約 4 小時的 TOKYO MORNING 或 AFTERNOON 為<strong>¥6,300</strong>，
              含午餐的一日遊為<strong>¥13,000～¥15,000</strong>。以上依兩家營運公司官網，確認於 {CHECKED}。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                SKY HOP BUS 1 日券／2 日券 →
              </KlookLink>
              <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                哈多巴士英語半日遊 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>東京觀光巴士該選哪一種？</h2>
          <p className={styles.bodyText}>
            想自己決定在哪一站下車，選 SKY HOP BUS；想聽英語導遊現場解說，選哈多巴士。下表把所有選項的價格、時間、路線、語言與是否需要事先購票並列比較。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "價格（成人）", "所需時間", "路線", "語言", "需事先購票？"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busRows.map((row) => (
                    <tr key={row.name} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lang}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}。資料來源：
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>及其
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>常見問題</a>；哈多巴士
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>TOKYO MORNING</a>、
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>PANORAMIC TOKYO</a>行程頁面與
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷觀光巴士</a>頁面（hatobus.co.jp；英語行程列表在
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>）。兩個 Klook 行程依商品頁面的說明整理，出發日期的價格請開啟商品頁面查看。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 車票 →
            </KlookLink>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              東京觀光巴士一日遊 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            其他日子：
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              東京地鐵券（24／48／72 小時）→
            </KlookLink>
            、
            <KlookLink href={esim.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              查地圖與聽語音導覽用的日本 eSIM →
            </KlookLink>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>東京隨上隨下觀光巴士多少錢？</h2>
          <p className={styles.bodyText}>
            <strong>1 日券 ¥4,800</strong>（兒童 ¥2,400）、<strong>2 日券 ¥7,000</strong>（兒童 ¥3,500），兩種都可搭乘 SKY HOP BUS 全部
            3 條路線。未滿 6 歲坐在監護人腿上免費。15 人以上團體，以及持身心障礙手冊者與 1 名陪同者，可享 9 折。
          </p>
          <p className={styles.bodyText}>
            1 日券有效至搭乘當天結束，<strong>不是 24 小時</strong>，所以建議上午就開始搭；2 日券可連續使用 2 天，¥7,000 等於每天 ¥3,500。
            座位不對號，車滿時需等下一班。車上沒有廁所（每站停留 5～45 分鐘），行駛中行李只能放在行李艙。只逛一個區域的話，搭地鐵比較便宜。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            1 日券還是 2 日券：搭幾條路線才划算？
          </h3>
          <p className={styles.bodyText}>
            一天搭兩圈。搭兩圈時 1 日券每圈 ¥2,400，等於哈多巴士敞篷觀光巴士不下車繞行 1 小時的最高價；搭三圈則每圈 ¥1,600。2 日券比 1 日券貴
            ¥2,200，比兩張 1 日券便宜 ¥2,600，確定第二天也會搭再買。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["車票", "價格（成人）", "有效期間", "每圈花費", "何時划算"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.perLoop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}。資料來源：
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>、
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>常見問題</a>與
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>電子手冊（2026 年 6 月 1 日版）</a>；哈多巴士
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷觀光巴士</a>。每圈花費為車票價格除以搭乘圈數。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 1 日券／2 日券 →
            </KlookLink>
            <KlookLink href={skyhopOther.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              其他 SKY HOP BUS 商品 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路線</span>
          <h2 className={styles.sectionTitle}>東京隨上隨下巴士每條路線要多久？</h2>
          <p className={styles.bodyText}>
            依 SKY HOP BUS 官方時刻表，繞一圈<strong>紅線</strong>（淺草、晴空塔、上野、秋葉原）1 小時 30 分，<strong>藍線</strong>（東京鐵塔、台場、銀座）
            1 小時 16 分～1 小時 22 分，<strong>綠線</strong>（新宿、澀谷）1 小時 30 分到將近 2 小時。三條路線的首班車都在 09:15 從丸之內三菱大樓出發；
            紅線每天 12 班、藍線 8 班、綠線 7 班，所以班距從 25 分鐘到 2 小時以上不等。一張車票可搭三條路線，在丸之內換線。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路線", "丸之內之後的主要站點", "繞一圈", "丸之內發車", "班距", "末班車"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 600 }}>
                    <td className={styles.tdProvider}>
                      結論：一天搭完三條 → 紅線 09:15、藍線 11:20、綠線 13:40（全程不下車），或選兩條路線並中途下車
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>共 19 個站；三條路線都在丸之內發車與回站</td>
                    <td style={{ fontSize: "0.85rem" }}>約 1 小時 16 分～2 小時</td>
                    <td style={{ fontSize: "0.85rem" }}>每天 27 班，09:15～18:10</td>
                    <td style={{ fontSize: "0.85rem" }}>25 分鐘～2 小時 10 分</td>
                    <td style={{ fontSize: "0.85rem" }}>最後一班 19:26 回到丸之內（藍線）</td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.loop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.deps}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.gap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}。時間依 SKY HOP BUS
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>電子手冊（2026 年 6 月 1 日版）</a>的時刻表，站點依
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>。繞一圈的時間是時刻表上從發車到回站的時間，會因交通、車滿與繞道而改變；繞道資訊公布在 SKY HOP BUS 的
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>最新消息</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 1 日券／2 日券 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} label="GetYourGuide 的東京巴士行程 →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            比起看時刻表，更想要導遊帶？
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              東京觀光巴士一日遊（皇居庭園、淺草、晴空塔）→
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            巴士車票不含展望台門票：晴空塔、東京鐵塔與 SHIBUYA SKY 的費用整理在
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks" style={textLink}>東京展望台比較</Link>，晴空塔單獨的票價見
            <Link href="/zh-tw/guides/attractions/tokyo-skytree-tickets" style={textLink}>東京晴空塔門票</Link>。下雨時想在台場站附近待一小時，可參考
            <Link href="/zh-tw/guides/attractions/tokyo-joypolis-tickets" style={textLink}>東京JOYPOLIS門票</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>哈多巴士</span>
          <h2 className={styles.sectionTitle}>哈多巴士（Hato Bus）與 SKY HOP BUS 哪個比較好？</h2>
          <p className={styles.bodyText}>
            抵達東京後的第一個半天想有英語導遊解說，選哈多巴士（¥6,300，約 4 小時，含東京鐵塔主展望台門票）；想用一整天依自己的步調逛，選 SKY HOP BUS
            （¥4,800，3 條路線，預錄解說）。哈多巴士是有車頂的巴士、走固定路線；SKY HOP BUS 是可以下車再上車的敞篷雙層巴士。
          </p>
          <p className={styles.bodyText}>
            哈多巴士的英語行程：<strong>TOKYO MORNING（AE301）</strong>08:20 從新宿站東口或 09:00 從東京車站丸之內南口出發，約 13:00 回到東京車站；
            <strong>TOKYO AFTERNOON（AE302）</strong>14:00 從東京車站出發，約 18:00 回來。兩者都會停留皇居前廣場（40 分鐘）、東京鐵塔主展望台（40 分鐘）與淺草寺和仲見世（60 分鐘）。
            一日遊 <strong>PANORAMIC TOKYO</strong>（¥13,000，含明治神宮、台場與晴空塔天望甲板）和 <strong>DYNAMIC TOKYO</strong>（¥15,000，含東京灣遊船）都附午餐。
            2026 年 12 月半日遊週二與週五不出團，2027 年的行程價格維持 ¥6,300。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            哈多巴士半日遊與一日遊：價格與時間對照
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["哈多巴士行程（英語）", "所需時間", "價格（成人）", "出發 → 回程", "12 月至 2 月"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hatoRows.map((row) => (
                    <tr key={row.course} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.course}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.times}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText}>
            <strong>購票前請注意：</strong>Klook 的哈多巴士商品頁面註明遲到與未出現不予退款。東京車站很大，請預留時間找丸之內南口。
          </p>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}，依哈多巴士行程頁面（
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>、
            <a href={HATO_AE302_URL} target="_blank" rel="noopener" style={textLink}>AE302</a>、
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>、
            <a href={HATO_AE305_URL} target="_blank" rel="noopener" style={textLink}>AE305</a>，2027 年的
            <a href={HATO_AE301_2027_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>與
            <a href={HATO_AE308_2027_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>，以及
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷觀光巴士</a>）。所需時間為東京車站出發至預定回程的時間。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
            <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士下午行程 →
            </KlookLink>
            <KlookLink href={openTopLoop.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              70 分鐘敞篷觀光巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>冬天搭東京隨上隨下巴士值得嗎？</h2>
          <p className={styles.bodyText}>
            天氣乾爽晴朗、穿好擋風衣物坐上層開放座位的話，值得；又冷又下雨的日子，改搭有車頂的哈多巴士。SKY HOP BUS 提醒乘客冬季需穿著保暖衣物，1 月至 3 月可能下雪。
          </p>
          <p className={styles.bodyText}>
            <strong>12 月至 2 月有行駛嗎？</strong>有。SKY HOP BUS 沒有公布冬季時刻表或冬季停駛日：2026 年 6 月 1 日版手冊的時刻表就是目前的時刻表，最新消息只列出臨時繞道（例如 2026 年 1 月 17、18、29、30 日的紅線），
            只有大雨、強風或日本氣象廳發布警報時才停駛。冬天藍線 18:10 的班次（19:26 回到丸之內）會在天黑後經過東京鐵塔與彩虹大橋。哈多巴士則會調整：英語半日遊 12 月 29 日前週二與週五不出團、12 月 30 日後停團，
            2027 年 1 月 3 日恢復（部分日期不出團），2 月 1 日至 25 日週一與週四不出團；日期請見上方哈多巴士表格。
          </p>
          <p className={styles.bodyText}>
            SKY HOP BUS 大多是全開放式車頂。部分為半開放式，上層前排座位有車頂與暖氣；玻璃車頂的 Crystal 巴士有空調，但營運公司每天派不同車輛，無法指定。下雨時提供雨衣照常行駛，遇到打雷或突然的大雨可能暫停。
            未滿 6 歲坐在腿上免費；冬天帶小孩出遊，可參考
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>東京親子行程（英文）</Link>
            ；12 月晚上的燈飾巴士行程，請見
            <Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en" style={linkStyle}>東京燈飾巴士行程（英文）</Link>。
          </p>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}。
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>SKY HOP BUS 常見問題</a>（天氣）、
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>手冊</a>、
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>最新消息</a>與
            <a href={SKYHOP_BUSES_URL} target="_blank" rel="noopener" style={textLink}>車輛介紹</a>。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起購買"
          heading="搭東京觀光巴士時可以一起購買的項目"
          intro="出發地附近的住宿、其他日子用的周遊卡，以及行動數據。Klook 價格依日期而變，請開啟商品頁面查看您出發日期的價格。"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>東京隨上隨下巴士車票在哪裡買？</h2>
          <p className={styles.bodyText}>
            可在 skyhopbus.com 線上購票、在丸之內三菱大樓的 SKYBUS 售票處購買，或在 19 個站中任何一站上車時於車上購買。SKY HOP BUS 建議線上購票，線上車票購買後
            3 個月內任何一天都能使用；Klook 與 GetYourGuide 也販售同樣的車票。
          </p>
          <p className={styles.bodyText}>
            購票不代表有座位：先到先上，車滿就要等下一班，藍線最多可能等 1 小時 35 分，綠線上午較晚的時段要等 2 小時以上。哈多巴士則相反：有空位才接受現場報名，
            請在 hatobus.com（英語）或 Klook 選好日期與座位購票。
          </p>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED}。
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>SKY HOP BUS 常見問題</a>、
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>手冊時刻表</a>與
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              透過 Klook 購買 SKY HOP BUS →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} />
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>上車地點</span>
          <h2 className={styles.sectionTitle}>東京隨上隨下巴士從哪裡出發？</h2>
          <p className={styles.bodyText}>
            從三條路線的第一站<strong>丸之內三菱大樓</strong>（千代田區丸之內 2-5）出發，從東京車站丸之內一側步行約 6 分鐘。這裡的 SKYBUS 丸之內售票處有賣票，
            也可以從其他 18 個站上車、在車上付款。住在新宿或澀谷的話，可以從當地的綠線開始搭。
          </p>
          <p className={styles.bodyText}>
            哈多巴士英語行程從東京車站丸之內南口出發（上午行程與一日遊也可從新宿站東口出發），兩家營運公司的出發地步行即可往來。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士或地鐵</span>
          <h2 className={styles.sectionTitle}>觀光巴士比地鐵或私人導遊好嗎？</h2>
          <p className={styles.bodyText}>
            只玩一天，通常是；整趟旅程都靠巴士，則不是。搭巴士可以聽到英語解說，或直接沿現成的環線遊覽。地鐵每天的花費便宜得多、哪裡都能去；私人導遊兼具自由與解說，但每團費用較高。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["遊覽東京的方式", "費用（成人）", "自由度", "適合誰"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{row.way}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freedom}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            巴士資訊最後確認於 {CHECKED}；東京地鐵券價格於 2026 年 11 月 8 日在
            <a href={METRO_URL} target="_blank" rel="noopener" style={textLink}>tokyometro.jp</a>確認。私人導遊價格由各導遊自訂，這裡不列金額。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            常見的安排是第一天搭巴士，其餘日子用
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>東京地鐵券</Link>。這幾天要去哪裡，請見
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo" style={linkStyle}>東京自由行景點</Link>、
            <Link href="/guides/attractions/tokyo-1-day-itinerary" hrefLang="en" style={linkStyle}>東京一日行程（英文）</Link>與
            <Link href="/guides/attractions/tokyo-2-day-itinerary" hrefLang="en" style={linkStyle}>東京兩日行程（英文）</Link>。想在街上近距離看皇居、赤坂與澀谷，
            <Link href="/guides/attractions/tokyo-bike-tour" hrefLang="en" style={linkStyle}>東京自行車導覽（英文）</Link>3 小時就能走完；有駕照的話，
            <Link href="/zh-tw/guides/attractions/tokyo-go-kart" style={linkStyle}>東京卡丁車</Link>的街頭卡丁車需要國際駕照。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              東京地鐵券 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的東京觀光巴士"
          intro="隨上隨下車票、由導遊帶領的半日遊，以及巴士一日遊。請開啟商品頁面查看您出發日期的價格。"
          tours={[skyhopDay, hatoAfternoon, dayBusTour]}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
            { href: "/zh-tw/guides/attractions/tokyo-observation-decks", title: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較" },
            { href: "/guides/attractions/tokyo-1-day-itinerary", title: "東京一日行程（英文）" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "東京兩日行程（英文）" },
            { href: "/guides/attractions/tokyo-christmas-itinerary", title: "東京聖誕節行程（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/guides/attractions/tokyo-bike-tour", title: "東京自行車導覽（2026）：電動自行車、夜騎與交通規則（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域推薦（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>自己選站下車，或讓導遊帶著解說</h2>
            <p className={styles.ctaBannerDesc}>
              SKY HOP BUS 一天 ¥4,800，可搭 3 條路線；哈多巴士英語半日遊 ¥6,300，從東京車站出發。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 SKY HOP BUS →
              </KlookLink>
              <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看哈多巴士行程 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
