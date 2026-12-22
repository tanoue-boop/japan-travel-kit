// 繁體中文 edition of /guides/attractions/tokyo-observation-decks (task jtk-20261206-TR02).
// Mirrors the English page block for block as of 2026-12-06 (the 5 Dec R01 "vs" rebuild): the
// same H2 sections in the same order, the same nine tables, the same FAQ (five in FAQPage, then
// eleven more on the page) and the same Klook / GetYourGuide buttons. Every figure, date and
// source link is the English page's (official sites read 14 Nov, 21 Nov and 5 Dec 2026); nothing
// was re-checked or added for this edition and there are no first-hand claims.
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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygShibuyaSky, gygTokyoEntryTickets, gygTokyoSkytree, gygTokyoTower } from "../../../../lib/gyg-links";
import {
  observationDecksDayExtras,
  observationDecksSameDayCards,
  observationDecksSameDayPrep,
  skytreeAquariumCombo,
  subwayCityViewCombo,
  tokyoSubwayTicket,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-observation-decks";
const SLUG = "zh-tw-tokyo-observation-decks";

// Title terms checked 6 Dec 2026 (Google, Taiwan / Hong Kong wording): 東京展望台 is the generic
// term the Taiwanese guides use (uptogo.com.tw/旅遊/東京展望台, funtime.com.tw night-view guide,
// gotokyo.org/tc), with 推薦 and 比較 next to it; 澀谷 SKY and 晴空塔 as this edition already writes
// them. Title kept within 35 characters; the H1 carries all three names.
const TITLE = "東京展望台推薦2026｜澀谷 SKY、晴空塔、東京鐵塔比較";
const H1 = "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔怎麼選";
const DESC = "東京展望台比較：澀谷 SKY 線上 ¥2,700–¥3,400、晴空塔 ¥1,800 起、東京鐵塔 ¥1,500，新宿東京都廳 202 公尺免費。";

const CHECKED = dateLabel(PRICES.tochoDeck.checked, LOCALE);
const RECHECKED = dateLabel("2026-11-14", LOCALE);
const TODAY = dateLabel("2026-11-21", LOCALE);
const DEC5 = dateLabel("2026-12-05", LOCALE);
const SHIBUYA_SKY_ON_SALE_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);
const SKYTREE_DEC = "¥2,000–¥3,200";

// The English page's three Klook redirects, moved onto Klook's zh-TW path.
const SKYTREE_URL = klookFor("https://www.klook.com/en-US/activity/41352-tokyo-skytree/", LOCALE);
const TOKYO_TOWER_URL = klookFor("https://www.klook.com/en-US/activity/4911-tokyo-tower-main-observatory-ticket-tokyo/", LOCALE);
const SHIBUYA_SKY_URL = klookFor("https://www.klook.com/en-US/activity/70672-shibuya-sky-tokyo/", LOCALE);
const CITY_VIEW_URL = klookFor(subwayCityViewCombo.url, LOCALE);

const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

const PAGES = {
  skytree: "/zh-tw/guides/attractions/tokyo-skytree-tickets",
  shibuya: "/zh-tw/guides/attractions/shibuya-sky-tickets",
  tower: "/guides/attractions/tokyo-tower-tickets",
  thingsToDo: "/zh-tw/guides/attractions/things-to-do-tokyo",
  bayCruise: "/guides/attractions/tokyo-bay-cruise",
  planets: "/zh-tw/guides/attractions/teamlab-planets-tickets",
  busTour: "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour",
  threeDay: "/guides/attractions/tokyo-3-day-itinerary",
  whereToStay: "/guides/attractions/where-to-stay-in-tokyo",
};

/** 比較表（2026-12-05）。列的順序依照上方的結論。 */
const compareRows = [
  {
    deck: "SHIBUYA SKY（澀谷 SKY）",
    pick: "看夕陽、露天",
    height: "229 公尺，露天屋頂（SKY STAGE）",
    price: "線上 15:00 前 ¥2,700／15:00 起 ¥3,400（售票櫃檯 ¥3,000／¥3,700，限線上未售罄時）",
    hours: "10:00–22:30，最晚入場時間 21:20",
    sunset: "16:28–16:37：約 15:30 入場（¥3,400 價格帶）",
    open: "是：強風、雨、雪或打雷時屋頂關閉",
    book: "需要。入場日 2 週前的日本時間 00:00 開賣；線上門票售罄後，現場售票櫃檯也不再販售",
    url: SHIBUYA_SKY_URL,
    cta: "澀谷 SKY 門票 →",
  },
  {
    deck: "東京晴空塔",
    pick: "最高、雨天",
    height: "350 公尺與 450 公尺，室內",
    price: `¥1,800 起（350 公尺）；12 月依日期為 ${SKYTREE_DEC}；兩層聯票 ¥3,000 起。現場購票須加付 ¥500`,
    hours: "平日 10:00–22:00，週末 9:00 開放；最晚入場時間 21:00",
    sunset: "16:28–16:37：室內，陰天的夕陽也看得到景色",
    open: "否：隔著玻璃",
    book: "建議：現場加 ¥500；票價依日期不同",
    url: SKYTREE_URL,
    cta: "晴空塔門票 →",
  },
  {
    deck: "東京鐵塔",
    pick: "付費展望台最便宜、開到最晚",
    height: "Main Deck（主展望台）150 公尺；Top Deck（頂層展望台）250 公尺",
    price: "Main Deck ¥1,500（線上與現場同價）；Top Deck Tour 線上 ¥3,300／¥3,500",
    hours: "Main Deck 9:00–23:00，最晚入場時間 22:30",
    sunset: "16:28–16:37：最晚可於 22:30 入場，入夜後仍有充裕的參觀時間",
    open: "否：室內展望台",
    book: "Main Deck：不需要。Top Deck Tour：指定時段",
    url: TOKYO_TOWER_URL,
    cta: "東京鐵塔門票 →",
  },
  {
    deck: "東京都廳（東京都廳舍展望室）",
    pick: "免費",
    height: "202 公尺，45 樓",
    price: "免費",
    hours: "南展望室 9:30–22:00（最晚入場 21:30）；北展望室 9:30–17:30（最晚入場 17:00）",
    sunset: "16:28–16:37：南展望室天黑後仍開放",
    open: "否：室內",
    book: "無法預約；排隊約 20–30 分鐘",
    url: "",
    cta: "",
  },
  {
    deck: "六本木之丘 Tokyo City View",
    pick: "近看東京鐵塔",
    height: "52 樓，室內",
    price: "線上 ¥2,200／現場 ¥2,400（至 2027 年 2 月 14 日）",
    hours: "10:00–22:00，最晚入場時間 21:30",
    sunset: "16:28–16:37",
    open: "否：室內",
    book: "可不預約：現場售票櫃檯販售當日票",
    url: CITY_VIEW_URL,
    cta: "City View＋地鐵券 →",
  },
];

/** 澀谷 SKY 售罄時可以改去的地方——免費或較便宜的展望台，各自依官方網站。 */
const alternativeRows = [
  ["東京都廳（新宿）", "202 公尺，45 樓", "免費", "南展望室 9:30–22:00，最晚入場 21:30；每月第 1、第 3 個週二休館", "晴空塔、東京灣，天氣晴朗時可見富士山"],
  ["惠比壽花園廣場大樓 SKY LOUNGE（TOP of YEBISU）", "38–39 樓", "免費", "官方頁面未標示", "東京鐵塔、晴空塔與彩虹大橋"],
  ["文京市民中心（Bunkyo Civic Center）展望休息室", "約 105 公尺，25 樓", "免費", "9:00–20:30；工程結束後於 2026 年 11 月 30 日重新開放；2026 年 12 月 20 日與 12 月 29 日–1 月 3 日休息", "東邊是晴空塔；西邊是新宿與富士山"],
  ["東京鐵塔 Main Deck", "150 公尺", "¥1,500", "9:00–23:00，最晚入場 22:30", "最便宜的付費展望台，也是最晚入場的一座"],
  ["Tokyo City View（六本木之丘 52 樓）", "52 樓", "線上 ¥2,200／現場 ¥2,400（2026 年 11 月 13 日–2027 年 2 月 14 日）", "10:00–22:00，最晚入場 21:30", "室內；可近看東京鐵塔"],
];

/** 依旅行目的挑選。 */
const purposeRows = [
  { who: "第一次來東京", pick: "SHIBUYA SKY", why: "位於澀谷十字路口上方的露天屋頂，是多數人來看的景色。門票一開賣就購買。", url: SHIBUYA_SKY_URL, cta: "澀谷 SKY →" },
  { who: "看夕陽", pick: "SHIBUYA SKY", why: "在日落前 30 到 60 分鐘入場（11 月 15 日日落 16:35）。夕陽時段最先售罄，開賣當天就購票。", url: SHIBUYA_SKY_URL, cta: "澀谷 SKY →" },
  { who: "下雨或強風的日子", pick: "東京晴空塔", why: "室內展望台照常開放；當天在現場購票（加 ¥500），可以看了天空再決定。能見度不佳不退費。", url: SKYTREE_URL, cta: "晴空塔 →" },
  { who: "帶小孩", pick: "東京鐵塔或晴空塔", why: "東京鐵塔 Main Deck 小學生與國中生 ¥900、4 歲起 ¥600；晴空塔 6–14 歲 ¥900 起，5 歲以下免費。", url: TOKYO_TOWER_URL, cta: "東京鐵塔 →" },
  { who: "看富士山", pick: "晴空塔或東京都廳，12 月–2 月", why: "寒冷、晴朗的空氣機會最大；東京都廳指出 12 月到 2 月看得到的天數最多。沒有任何展望台能保證。", url: SKYTREE_URL, cta: "晴空塔 →" },
  { who: "預算有限", pick: "東京都廳", why: "免費、202 公尺，晴空塔與東京鐵塔都在視野內。請確認造訪當天開放的是哪一間展望室。", url: "", cta: "" },
  { who: "深夜", pick: "東京鐵塔", why: "Main Deck 最晚入場 22:30；SHIBUYA SKY 是 21:20，晴空塔是 21:00。", url: TOKYO_TOWER_URL, cta: "東京鐵塔 →" },
];

const hoursRows = [
  ["澀谷 SKY", "10:00–22:30", "21:20", "1 月 1 日；可能臨時休館"],
  ["東京晴空塔", "平日 10:00–22:00；週末與假日 9:00 開放", "21:00", "未列出休館日；營業時間依日期不同"],
  ["東京鐵塔 Main Deck", "9:00–23:00", "22:30", "未列出"],
  ["東京鐵塔 Top Deck Tour", "9:00–22:45", "22:15", "未列出"],
  ["東京都廳 南展望室", "9:30–22:00", "21:30", "每月第 1、第 3 個週二；12 月 29–31 日、1 月 2–3 日；設備檢查日"],
  ["東京都廳 北展望室", "9:30–17:30", "17:00", "每月第 2、第 4 個週一；12 月 29–31 日、1 月 2–3 日；設備檢查日"],
  ["Tokyo City View", "10:00–22:00", "21:30", "至 2027 年 2 月 14 日未列出"],
  ["文京市民中心展望休息室（免費）", "9:00–20:30", "—", "2026 年 12 月 20 日；12 月 29 日–1 月 3 日"],
];

const accessRows = [
  ["澀谷 SKY", "通常約 90 分鐘；沒有時間限制", "與澀谷站直接相連"],
  ["東京晴空塔", "350 公尺約 1 小時；兩層約 1 到 1.5 小時", "東京晴空塔站或押上站，步行 1 分鐘"],
  ["東京鐵塔", "未公布", "赤羽橋 5 分鐘、御成門 6 分鐘、神谷町 7 分鐘"],
  ["東京都廳", "未公布", "都廳前站 A4 出口，步行約 1 分鐘"],
  ["Tokyo City View", "未公布", "六本木站（日比谷線）1C 出口，步行 3 分鐘"],
];

const versusRows = [
  ["高度", "229 公尺屋頂", "350 公尺與 450 公尺展望台"],
  ["形式", "露天屋頂", "室內，隔著玻璃"],
  ["結論", "夕陽與露天", "高度、雨天，以及較便宜的平日票價"],
  ["成人門票", "線上 ¥2,700／¥3,400", "¥1,800 起（350 公尺）、¥3,000 起（兩層）"],
  ["12 月，成人", "15:00 前 ¥2,700；夕陽時段 ¥3,400", "350 公尺 平日 ¥2,000–¥2,200、週末 ¥2,800、12 月 26 日起 ¥3,200"],
  ["最晚入場時間", "21:20", "21:00"],
  ["一般停留時間", "約 90 分鐘", "1 到 1.5 小時"],
  ["富士山", "天氣晴朗時在西邊", "取決於能見度；寒冷晴朗時最佳"],
  ["天氣不佳", "屋頂可能關閉", "可能一片白茫茫；能見度不佳不退費"],
];

/** 2026 年 12 月東京，日本國立天文台表格，2026-12-05 讀取。 */
const decemberSunsetRows = [
  ["12 月 1–13 日", "16:28", "約 15:30–16:00"],
  ["12 月 14–16 日", "16:29", "約 15:30–16:00"],
  ["12 月 21 日", "16:31", "約 15:30–16:00"],
  ["12 月 25 日", "16:33", "約 15:35–16:05"],
  ["12 月 31 日", "16:37", "約 15:40–16:10"],
];

const sunsetRows = [
  ["3 月 15 日", "17:48", "約 16:50–17:20"],
  ["6 月 15 日", "18:58", "約 18:00–18:30"],
  ["9 月 15 日", "17:49", "約 16:50–17:20"],
  ["11 月 15 日", "16:35", "約 15:35–16:05"],
  ["12 月 15 日", "16:29", "約 15:30–16:00"],
];

const whoFor = [
  {
    title: "選 SHIBUYA SKY，如果……",
    desc: "您想看最具代表性的一幅東京景色。露天屋頂就在澀谷十字路口正上方，明信片般的城市景色與著名的十字路口畫面一次收進。只去一座、以拍照為主的話最適合，記得早點訂夕陽時段。",
  },
  {
    title: "選東京晴空塔，如果……",
    desc: "您想要最高、看得最遠的景色，還有玻璃地板。晴空塔的展望台位於 350 公尺與 450 公尺，可以望向城市之外；天氣晴朗時能看到富士山。追求高度與最寬廣的全景就選這裡，也很適合與淺草排在同一天。",
  },
  {
    title: "選東京鐵塔，如果……",
    desc: `您想看經典的復古地標，而且 Main Deck 就夠了。成人 ¥1,500，是三座之中最便宜的付費展望台，開放到 23:00、最晚入場 22:30，也是最晚的一座。Top Deck 是另外的導覽行程，線上 ¥3,300、售票櫃檯 ¥3,500，比白天的澀谷 SKY 門票貴，比 15:00 以後的門票略便宜。確認日期：${CHECKED}。`,
  },
  {
    title: "選東京都廳（免費），如果……",
    desc: `您想先確認付費展望台到底值不值得。新宿東京都廳的展望室位於 45 樓、202 公尺，不收費，晴空塔與東京鐵塔都在視野內。南展望室 9:30–22:00，最晚入場 21:30，每月第 1、第 3 個週二休館；北展望室 9:30–17:30，最晚入場 17:00，每月第 2、第 4 個週一休館。不妨先來這裡，把省下的門票錢用在其他旅遊體驗上。確認日期：${CHECKED}。`,
  },
];

const steps = [
  {
    title: "先決定最想從景色中得到什麼",
    desc: "想拍十字路口就選澀谷 SKY；想要最高、最遠的景色（加上玻璃地板）就選晴空塔；想看經典復古地標就選東京鐵塔；想看免費全景就選新宿的東京都廳。先確定優先順序，就能選出適合的展望台。",
  },
  {
    title: "熱門展望台請提前購買指定時段門票",
    desc: `澀谷 SKY 在入場日 2 週前的日本時間 00:00 開賣（營運業者公告，確認日期：${SHIBUYA_SKY_ON_SALE_CHECKED}），成人票線上售罄時，售票櫃檯也買不到。晴空塔線上購票也能避開 ¥500 的當日加價。東京鐵塔 Main Deck 當天買價格相同。`,
  },
  {
    title: "持外國信用卡的話，可透過代理平台購票",
    desc: "部分官方售票網站不接受日本境外發行的信用卡。Klook 接受外國信用卡、可用中文結帳，並發出可掃描的電子票券，澀谷 SKY、晴空塔與東京鐵塔都可透過 Klook 購買。",
  },
  {
    title: "配合晴朗天氣與光線安排時間",
    desc: "遠景取決於空氣是否清澈，晴空塔與東京都廳都指出，寒冷月份最適合遠眺。澀谷 SKY 以夕陽為目標；東京鐵塔與東京都廳南展望室則以天黑後的夜景為重點。",
  },
];

/** FAQPage 的五題——與英文版 FAQPage 相同的五個問題，先給答案。 */
const faqItems: FaqItem[] = [
  {
    q: "澀谷 SKY 和東京晴空塔，哪一個比較好？",
    a: `想看露天景色與夕陽選 SHIBUYA SKY：位於澀谷十字路口上方 229 公尺的屋頂，線上 15:00 前 ¥2,700、15:00 起 ¥3,400。想要高度、遇到雨天選東京晴空塔：350 公尺與 450 公尺的室內展望台，350 公尺 ¥1,800 起（12 月依日期為 ${SKYTREE_DEC}），兩層 ¥3,000 起，在塔內購票另加 ¥500。SHIBUYA SKY 的夕陽時段最先售罄，請在入場日 2 週前開賣當天購票。確認日期：${DEC5}。`,
  },
  {
    q: "東京鐵塔和晴空塔的票價，哪一個比較便宜？",
    a: `東京鐵塔。150 公尺的 Main Deck 成人每天都是 ¥1,500，線上與現場同價；東京晴空塔 350 公尺 ¥1,800 起，12 月平日 ¥2,000–¥2,200、週末 ¥2,800、12 月 26 日至 1 月 3 日 ¥3,200，在售票櫃檯購買另加 ¥500。較高的展望台方面，東京鐵塔 Top Deck Tour（250 公尺）線上 ¥3,300，晴空塔 350＋450 公尺 ¥3,000 起。確認日期：${DEC5}。`,
  },
  {
    q: "東京哪個展望台免費？",
    a: `新宿的東京都廳：45 樓有兩間 202 公尺的展望室，免費、不接受預約，官方網站指出排隊約 20–30 分鐘。南展望室 9:30–21:30 入場（每月第 1、第 3 個週二休館）；北展望室 9:30–17:00 入場（每月第 2、第 4 個週一休館）。文京區役所 25 樓展望休息室（約 105 公尺）於 2026 年 11 月 30 日重新開放，免費，9:00–20:30。確認日期：${DEC5}。`,
  },
  {
    q: "12 月澀谷 SKY 的日落是幾點？",
    a: `東京日落時間為 12 月 1–13 日 16:28、12 月 21 日 16:31、12 月 31 日 16:37（日本國立天文台）。約 15:30–16:00 進入 SHIBUYA SKY，可以看到白天、夕陽與點燈；15:00 起入場線上都是 ¥3,400，這些時段在入場日 2 週前開賣後最先售罄。確認日期：${DEC5}。`,
  },
  {
    q: "東京鐵塔的開放時間是幾點到幾點？",
    a: `東京鐵塔 Main Deck（150 公尺）開放 9:00–23:00，最晚入場 22:30，人多時可能提前。Top Deck Tour（250 公尺）9:00–22:45，最晚入場 22:15，天氣不佳時可能暫停。是東京主要展望台中開到最晚的一座。依 tokyotower.co.jp 確認，日期：${DEC5}。`,
  },
];

/** 顯示在頁面上、不放進 FAQPage 的其他問題。 */
const moreFaqItems: FaqItem[] = [
  {
    q: "2026 年東京鐵塔門票多少錢？",
    a: `Main Deck（150 公尺）成人 ¥1,500、高中生 ¥1,200、小學生與國中生 ¥900、4 歲起 ¥600，線上與售票櫃檯同價。Top Deck Tour（150 公尺與 250 公尺）成人線上 ¥3,300、售票櫃檯 ¥3,500。Main Deck 開放 9:00–23:00，最晚入場 22:30。依 tokyotower.co.jp 確認，日期：${TODAY}。`,
  },
  {
    q: "澀谷 SKY 售罄時可以改去哪裡？",
    a: `SHIBUYA SKY 成人票線上售罄時，售票櫃檯也沒有票，請改去其他地方：新宿的東京都廳免費、202 公尺，南展望室入場到 21:30；東京鐵塔 ¥1,500 的 Main Deck 不需預約，入場到 22:30；東京晴空塔當天在塔內以所選日期的票價加 ¥500 販售。確認日期：${TODAY}。`,
  },
  {
    q: "哪座展望台最適合看夕陽？",
    a: `SHIBUYA SKY：四座之中唯一的露天屋頂，天氣晴朗時西邊可見富士山，東京都的觀光網站也把日落前列為最佳時段。日落在 12 月初約 16:30、6 月下旬約 19:00，15:00 起的時段屬於線上 ¥3,400 的價格帶。免費的選擇是東京都廳，官方頁面指出富士山在西邊，南展望室天黑後仍開放。確認日期：${TODAY}。`,
  },
  {
    q: "東京最好的展望台是哪一個？",
    a: `取決於您想要什麼。東京晴空塔最高，展望台位於 350 公尺與 450 公尺，¥1,800 起；SHIBUYA SKY 是 229 公尺的露天屋頂，最適合看夕陽，線上 15:00 前 ¥2,700、15:00 起 ¥3,400；東京鐵塔 Main Deck ¥1,500，是最便宜的付費展望台，入場到 22:30；新宿的東京都廳 202 公尺，免費。確認日期：${TODAY}。`,
  },
  {
    q: "東京鐵塔和晴空塔，該去哪一個？",
    a: `想看更高的景色選晴空塔：展望台位於 350 公尺與 450 公尺，東京鐵塔則是 150 公尺的 Main Deck 與 250 公尺的 Top Deck。想要較低票價、晚一點去選東京鐵塔：Main Deck ¥1,500，最晚入場 22:30；晴空塔 ¥1,800 起，最晚入場 21:00。確認日期：${TODAY}。`,
  },
  {
    q: "東京最便宜的展望台是哪一個？",
    a: `免費的那一座：新宿的東京都廳，45 樓、202 公尺，不需要門票。付費展望台中，東京鐵塔 Main Deck 成人 ¥1,500 最便宜，其次是晴空塔 350 公尺 ¥1,800 起，再來是線上購買 15:00 前入場的澀谷 SKY ¥2,700。目前最貴的單張門票是 15:00 以後入場的澀谷 SKY ¥3,400，略高於東京鐵塔 ¥3,300 的 Top Deck Tour。確認日期：${CHECKED}。`,
  },
  {
    q: "東京最高的展望台是哪一個？",
    a: "東京晴空塔，差距很大。塔高 634 公尺，展望台位於 350 公尺（Tembo Deck（天望甲板））與 450 公尺（Tembo Galleria（天望迴廊））。遠高於澀谷 SKY 約 229 公尺的屋頂，以及東京鐵塔約 150 公尺與 250 公尺的展望台，因此晴空塔能看到東京最高、最遠的景色。",
  },
  {
    q: "從東京的展望台看得到富士山嗎？",
    a: `天氣晴朗時可以。晴空塔官方 FAQ 指出機會取決於能見度，寒冷季節的空氣或清晨造訪較有利；東京都廳指出 12 月到 2 月天數最多；東京都對 SHIBUYA SKY 的介紹指出天氣晴朗時富士山在西邊。任何日期都無法保證。確認日期：${CHECKED}。`,
  },
  {
    q: "在東京的展望台需要待多久？",
    a: `預留 1 到 2 小時。澀谷 SKY 沒有時間限制，一般停留約 90 分鐘；晴空塔官方說明 350 公尺約 1 小時、兩層約 1 到 1.5 小時。東京鐵塔與東京都廳沒有公布。確認日期：${CHECKED}。`,
  },
  {
    q: "天氣不好可以退費嗎？",
    a: `不要期待退費。澀谷 SKY 入場後屋頂關閉不退費；晴空塔門票開票後不退費，能見度不佳也不退換。天氣預報不確定時，晴空塔當天加 ¥500 販售的門票可以保留到最後再決定。代理平台有各自的條款，請在結帳時確認。確認日期：${CHECKED}。`,
  },
  {
    q: "東京哪個展望台開到最晚？",
    a: `東京鐵塔。Main Deck 開到 23:00，最晚入場 22:30；澀谷 SKY 開到 22:30，最晚入場 21:20；晴空塔、東京都廳南展望室與 Tokyo City View 開到 22:00。營業時間依日期不同，請確認造訪當天的時間。確認日期：${CHECKED}。`,
  },
];

// 比較表正下方的當日卡片：東京夜間導覽、東京地鐵券、Klook eSIM（與英文版相同的三項）。
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    kind: "夜間導覽",
    label: "東京夜間導覽：上野、秋葉原、澀谷與卡拉 OK",
    ctaLabel: "查看東京夜間導覽 →",
    why: "白天上展望台後的晚上：從上野經秋葉原到澀谷十字路口的導覽行程，依 Klook 頁面說明，各站之間的電車費用已包含在內。請對照展望台入場時段確認頁面上的集合時間。",
  },
  {
    kind: "票券",
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    why: "澀谷、押上、赤羽橋與都廳前都是地鐵站，24、48 或 72 小時券一天可以去兩座展望台。不能搭乘山手線等 JR 路線。",
  },
  {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "Klook 的門票是手機上的電子票券，這裡的每座展望台都受天氣影響。抵達機場後即可使用行動數據，當天的票券、地圖與天氣預報都能隨時查看。",
  },
];
const sameDayCards: KlookSameDayCard[] = observationDecksSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]),
);

// 卡片之後的住宿（與英文版相同，卡片已涵蓋的三項不重複列出）。
const HOTEL_COPY: Record<string, Partial<KlookTripPrepItem>> = {
  [observationDecksSameDayPrep[3].url]: {
    label: "東京晴空塔（押上）周邊飯店",
    ctaLabel: "查看押上飯店 →",
    why: "晴空塔距押上站步行 1 分鐘，住在押上或相鄰的淺草，晚間時段結束後走一小段路就能回去。",
  },
  [observationDecksSameDayPrep[4].url]: {
    label: "澀谷周邊飯店",
    ctaLabel: "查看澀谷飯店 →",
    why: "SHIBUYA SKY 就在澀谷站上方，夕陽時段結束時天已經黑了，住在澀谷回程只要幾分鐘。",
  },
  [observationDecksSameDayPrep[5].url]: {
    label: "東京鐵塔（濱松町、芝公園）周邊飯店",
    ctaLabel: "查看東京鐵塔周邊飯店 →",
    why: "東京鐵塔 Main Deck 入場到 22:30，是三座之中最晚的；濱松町也是往羽田的單軌電車車站。",
  },
};
const hotelItems: KlookTripPrepItem[] = observationDecksSameDayPrep
  .filter((item) => !observationDecksSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, HOTEL_COPY[item.url] ?? {}));

const DAY_EXTRA_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "東京一日觀光巴士之旅",
    ctaLabel: "查看東京一日遊 →",
    why: "展望台只佔一天中的 1 到 2 小時，其餘時間可以走訪街頭：有導遊帶領，走訪皇居庭園、淺草與東京晴空塔，並提供多語言語音導覽。",
  },
  {
    label: "新宿夜間美食徒步導覽",
    ctaLabel: "查看新宿夜間導覽 →",
    why: "夕陽時段之後的晚上：3 小時的併團徒步導覽，走訪回憶橫丁、歌舞伎町與黃金街，最後在黃金街的居酒屋喝一杯。",
  },
  {
    label: "私人接送：羽田或成田 ⇄ 東京",
    ctaLabel: "查看機場接送 →",
    why: "成田或羽田出發，直接送到飯店地址而不是車站，司機會追蹤航班。抵達當天就排了晚間時段時很方便。",
  },
];
const dayExtras: KlookTripPrepItem[] = observationDecksDayExtras.map((item, i) =>
  withKlookLocale(item, LOCALE, DAY_EXTRA_COPY[i]),
);

const comboTours = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "東京晴空塔＋墨田水族館套票",
    desc: "展望台與塔下同一座晴空街道（Solamachi）內的水族館組合販售",
  }),
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "東京地鐵 24 小時券＋TOKYO CITY VIEW 門票",
    desc: "24 小時地鐵券與六本木之丘展望台的組合",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "東京地鐵券（24／48／72 小時）",
    desc: "Tokyo Metro 與都營地鐵全線不限次數搭乘，抵達後領取，不必排隊購買",
  }),
];

const gygListings = [
  { ...gygShibuyaSky, what: "GetYourGuide 上的澀谷 SKY 門票，也有含屋頂時段的導覽行程" },
  { ...gygTokyoSkytree, title: "東京晴空塔", what: "GetYourGuide 上的晴空塔門票，含與不含 450 公尺 Tembo Galleria（天望迴廊）" },
  { ...gygTokyoTower, title: "東京鐵塔", what: "東京鐵塔專屬頁面上的 Main Deck 門票與 Top Deck Tour" },
];

/** 標示確認日期的表格，與英文版相同的外框。 */
function DeckTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "東京展望台比較" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoObservationDecksPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
          <p className={styles.eyebrow}>更新：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            東京各大展望台比較：線上與現場票價、高度、是否露天、多快售罄，以及免費的展望台與澀谷 SKY 售罄時的替代選擇。
          </p>
          <div className={styles.heroBadges}>
            {[`更新：${updatedLabel}`, "官方票價", "免費替代選擇"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* 開頭：先回答問題 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>簡短回答</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY、晴空塔、東京鐵塔：該選哪一個？</h2>
          <p className={styles.bodyText}>
            <strong>成人線上購票：SHIBUYA SKY 229 公尺露天屋頂 ¥2,700–¥3,400，東京晴空塔 350 公尺展望台 ¥1,800 起（12 月依日期為 {SKYTREE_DEC}），東京鐵塔 150 公尺 Main Deck ¥1,500，新宿東京都廳 202 公尺展望室免費。</strong>{" "}
            <strong>看夕陽選澀谷 SKY，想從最高處俯瞰東京，就選晴空塔（最高 450 公尺），免費選東京都廳；東京鐵塔是票價最低的付費展望台，最晚可於 22:30 入場。</strong>{" "}
            各官方網站確認日期：{DEC5}。
          </p>
          <p className={styles.bodyText}>
            這一頁用來做選擇。選好之後，
            <Link href={PAGES.skytree} style={LINK}>東京晴空塔門票</Link>、
            <Link href={PAGES.shibuya} style={LINK}>澀谷 SKY 門票</Link>（價格帶、夕陽時段、官網與 Klook 比較）與
            <Link href={PAGES.tower} style={LINK}>東京鐵塔門票指南（英文）</Link>
            有各種票種與購票方式。想把展望台和東京其他景點一起看——五個必去景點、五個免費景點，以及 teamLab 與迪士尼的票價——請看
            <Link href={PAGES.thingsToDo} style={LINK}>東京自由行景點</Link>。
          </p>
        </section>

        {/* 比較表：第一列是結論 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>展望台比較</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY、晴空塔、東京鐵塔與免費展望台怎麼比？</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["展望台", "適合", "高度", "成人票價", "開放時間", "12 月日落", "露天？", "需提前購票？", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>結論：</strong>看夕陽選 SHIBUYA SKY（門票一開賣就購買）；想從最高處賞景，或遇到下雨天，就選東京晴空塔（室內，450 公尺）；免費選東京都廳（202 公尺）；想找票價最低、最晚仍可入場的付費展望台，就選東京鐵塔（¥1,500，最晚入場 22:30）；近看東京鐵塔選 Tokyo City View（線上 ¥2,200）。
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "免費，不需門票"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：2026-12-05。資料來源：
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY 門票（營運業者）</a>、
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>SHIBUYA SKY（東京都觀光網站）</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>東京晴空塔門票</a>、
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" {...EXT}>晴空塔各日營業時間</a>、
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>東京鐵塔票價與開放時間</a>、
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>東京都廳展望室</a>、
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>、
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>2026 年 12 月東京日落時間（日本國立天文台）</a>。
            晴空塔 12 月票價取自官方線上售票日曆。票價依日期不同，請在購票時確認。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看澀谷 SKY 時段 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京晴空塔 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京鐵塔 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="參觀展望台當天，還能安排哪些行程？" cards={sameDayCards} />

        <KlookTripPrep
          label="同日行程推薦"
          heading="去東京展望台的同一天，還要預訂什麼？"
          intro="展望台大約 1 到 2 小時。上方推薦了參觀展望台後的夜間行程、往返各展望台的地鐵乘車券，以及使用電子票券所需的行動數據；若參觀行程在天黑後結束，可參考以下展望台周邊住宿。"
          items={hotelItems}
        />

        <EsimCtaTop />

        {/* 替代選擇 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>替代選擇</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 售罄時可以改去哪裡？</h2>
          <p className={styles.bodyText}>
            去新宿的東京都廳：免費、202 公尺、不接受預約，南展望室入場到 21:30。SHIBUYA SKY 成人票線上售罄時售票櫃檯也不販售，在澀谷排隊沒有意義；東京鐵塔 ¥1,500 的 Main Deck 不需預約，惠比壽花園廣場大樓的 SKY LOUNGE 是另一個面向東京鐵塔的免費選擇，文京區役所 25 樓的免費展望休息室也已於 2026 年 11 月 30 日重新開放。確認日期：{DEC5}（惠比壽：{RECHECKED}）。
          </p>
          <DeckTable head={["替代選擇", "高度／樓層", "成人票價", "開放時間", "看得到什麼"]} rows={alternativeRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：東京都廳、文京市民中心展望休息室、東京鐵塔與 Tokyo City View 為 2026-12-05；惠比壽為 2026-11-14。資料來源：
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>東京都廳</a>、
            <a href="https://www.gotokyo.org/en/spot/74/index.html" {...EXT}>東京都觀光網站的東京都廳介紹</a>、
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" {...EXT}>惠比壽花園廣場（TOP of YEBISU）</a>、
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" {...EXT}>文京市民中心展望休息室</a>、
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>東京鐵塔</a>、
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>。
            只有官方網站寫明免費入場的地點才列為免費。
          </p>
        </section>

        {/* 依旅行目的 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依旅行目的</span>
          <h2 className={styles.sectionTitle}>這次旅行該選哪個東京展望台？</h2>
          <p className={styles.bodyText}>
            第一次來或看夕陽：SHIBUYA SKY。雨天、高度或富士山：東京晴空塔。深夜或較便宜的門票：東京鐵塔。完全不想花錢：東京都廳。想從水面看城市天際線，
            <Link href={PAGES.bayCruise}>東京灣遊船（英文）</Link>從日之出棧橋到台場的水上巴士 ¥600 起，晚餐遊船 ¥13,000。在海灣同一側，
            <Link href={PAGES.planets}>teamLab Planets 門票</Link>只依日期與時段販售，請先訂好這個時段，再決定晚上的展望台。想從路面仰望東京鐵塔，
            <Link href="/zh-tw/guides/attractions/tokyo-go-kart">東京卡丁車</Link>的品川與東京灣路線會開到塔下，12 月每人 ¥14,000 起，需要國際駕照或台灣駕照日文譯本。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["如果您想要……", "去哪裡", "理由", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {purposeRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "免費"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：票價、開放時間與兒童票價為 2026-11-14（上述官方網站）。日落時間取自日本國立天文台 2026 年表格；富士山的季節取自東京都廳與晴空塔，確認日期：{CHECKED}。
          </p>
        </section>

        {/* 澀谷 SKY vs 晴空塔 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>兩大展望台比較</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 和東京晴空塔，哪一個比較好？</h2>
          <p className={styles.bodyText}>
            想看露天景色、拍十字路口上方的夕陽選 SHIBUYA SKY，線上 15:00 前 ¥2,700、15:00 起 ¥3,400。想要高度（350 公尺與 450 公尺）、較便宜的平日門票（12 月平日 350 公尺 ¥2,000–¥2,200），或天氣不確定的日子，選東京晴空塔，因為展望台在室內。確認日期：{DEC5}。
          </p>
          <DeckTable head={["", "SHIBUYA SKY", "東京晴空塔"]} rows={versusRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：高度、票價與開放時間為 2026-12-05（
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>東京晴空塔</a>；晴空塔 12 月票價取自官方線上售票日曆）；停留時間、富士山與退費規定的確認日期：{CHECKED}。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看澀谷 SKY 日期 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京晴空塔日期 →
            </KlookLink>
          </div>
        </section>

        {/* 東京鐵塔 vs 晴空塔 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>鐵塔與晴空塔</span>
          <h2 className={styles.sectionTitle}>東京鐵塔和晴空塔的票價，哪一個比較便宜？</h2>
          <p className={styles.bodyText}>
            東京鐵塔比較便宜：150 公尺的 Main Deck 成人每天都是 ¥1,500，晴空塔 350 公尺展望台 ¥1,800 起，12 月依日期為 {SKYTREE_DEC}。想要高度選晴空塔（350 公尺與 450 公尺，東京鐵塔是 150 公尺與 250 公尺）；想要票價低、晚上晚一點去選東京鐵塔，最晚入場 22:30，晴空塔是 21:00。確認日期：{DEC5}。
          </p>
          <DeckTable
            head={["成人門票", "東京鐵塔", "東京晴空塔"]}
            rows={[
              ["較便宜", "東京鐵塔，較低的展望台便宜 ¥300 到 ¥1,700", "—"],
              ["較低的展望台", "Main Deck（150 公尺）¥1,500，每天，線上或現場", "350 公尺 線上 ¥1,800 起；售票櫃檯加 ¥500"],
              ["12 月平日", "¥1,500", "¥2,000（週三）或 ¥2,200"],
              ["12 月週末", "¥1,500", "¥2,800"],
              ["12 月 26 日–1 月 3 日", "¥1,500", "¥3,200"],
              ["較高的展望台", "Top Deck Tour（150 公尺＋250 公尺）線上 ¥3,300／售票櫃檯 ¥3,500", "350＋450 公尺 線上 ¥3,000 起"],
              ["最晚入場時間", "22:30（Main Deck）", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：2026-12-05。資料來源：
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>en.tokyo-skytree.jp/ticket</a>
            ，以及晴空塔 12 月各日的官方線上售票日曆。晴空塔週末與假日票價高於平日，價差依所選日期而定。
          </p>
          <p className={styles.bodyText}>
            晴空塔高 634 公尺，是較高的建築；東京鐵塔 333 公尺，從晴空塔展望台或東京都廳望出去，東京鐵塔就是視野中的地標之一。晴空塔適合與淺草排在同一天，東京鐵塔適合與芝公園、六本木一起安排。兩座都是
            <Link href={PAGES.busTour}>東京觀光巴士</Link>（SKY HOP BUS）的停靠站：晴空塔在紅線，東京鐵塔在藍線與綠線。巴士車票不含展望台門票。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京晴空塔門票 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京鐵塔門票 →
            </KlookLink>
          </div>
        </section>

        {/* 開放時間 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>開放時間</span>
          <h2 className={styles.sectionTitle}>東京各展望台幾點關閉？最晚入場時間是幾點？</h2>
          <p className={styles.bodyText}>
            東京鐵塔 Main Deck 開到最晚，到 23:00，最晚入場 22:30。澀谷 SKY 最晚入場 21:20，晴空塔 21:00，晚上的行程要把這些時間算進去。
          </p>
          <DeckTable head={["展望台", "開放時間", "最晚入場時間", "休館日"]} rows={hoursRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            確認日期：{CHECKED}。東京都廳的休室日遇到假日時，改為下一個平日休室；天氣不佳時也可能臨時關閉。晴空塔的營業時間依日期不同，請查看造訪當天的日曆。
          </p>
        </section>

        {/* 停留時間與交通 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程規劃</span>
          <h2 className={styles.sectionTitle}>每個展望台要待多久？怎麼去？</h2>
          <p className={styles.bodyText}>
            預留 1 到 2 小時。澀谷 SKY 與晴空塔距離車站都在 1 分鐘以內，容易排進一天的其他行程。
          </p>
          <DeckTable head={["展望台", "所需時間", "最近車站"]} rows={accessRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            確認日期：{CHECKED}。「未公布」表示營運業者沒有提供數字，本頁也不估算。想把展望台排進整體行程，請看
            <Link href={PAGES.threeDay} style={LINK}>東京三天行程（英文）</Link>。
          </p>
        </section>

        {/* 澀谷 SKY 詳細 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>澀谷 SKY</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 展望台是什麼樣子？</h2>
          <p className={styles.bodyText}>
            SHIBUYA SKY 是澀谷 Scramble Square 頂樓的露天屋頂展望台 SKY STAGE，離地 229 公尺，與澀谷站直接相連；成人線上購票 15:00 前入場 ¥2,700、15:00 起 ¥3,400。開放 10:00–22:30，最晚入場 21:20，沒有時間限制，多數人停留約 90 分鐘。確認日期：{DEC5}。
          </p>
          <DeckTable
            head={["SHIBUYA SKY 展望台", "官方網站的說明"]}
            rows={[
              ["一句話", "東京主要展望台中唯一的露天屋頂：日期一開賣就購買夕陽時段"],
              ["樓層", "售票櫃檯在 14 樓；室內樓層在 45 與 46 樓；露天的 SKY STAGE 在屋頂"],
              ["景色", "正下方是十字路口與中心街；看得到東京晴空塔與東京鐵塔；天氣晴朗時西邊有富士山"],
              ["成人票價", "線上 ¥2,700（至 14:59）／¥3,400（15:00 起）；售票櫃檯 ¥3,000／¥3,700"],
              ["購票", "入場日 2 週前開賣；成人票線上售罄時，售票櫃檯也售罄"],
              ["可帶上屋頂", "手機，以及掛在脖子上或可放進口袋的小型相機、望遠鏡"],
              ["需寄放在 46 樓置物櫃", "包包、背包與小袋子；三腳架、單腳架與自拍棒；耳機；帽子；食物與飲料"],
              ["屋頂關閉的情況", "強風、雨、雪、雷雲接近、光化學煙霧或酷熱；入場後不退費"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：2026-12-05。資料來源：
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>shibuya-scramble-square.com/sky/ticket</a>
            （票價、開賣時間、屋頂規定）與
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>gotokyo.org/en/spot/1749</a>
            （高度、開放時間、停留時間、景色、退費）。
          </p>
          <p className={styles.bodyText}>
            帽子也必須寄放在置物櫃，12 月傍晚在露天屋頂上要注意這一點。營運業者的活動頁面指出，屋頂關閉時，仍可前往室內的 SKY GALLERY 參觀。這一頁比較各展望台；購票本身——確切的開賣時間、各時段，以及天氣不佳時門票如何處理——請看
            <Link href={PAGES.shibuya} style={LINK}>澀谷 SKY 門票</Link>。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看澀谷 SKY 時段 →
            </KlookLink>
            <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              到澀谷十字路口的東京夜間導覽 →
            </KlookLink>
          </div>
        </section>

        {/* 晴空塔詳細 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>東京晴空塔</span>
          <h2 className={styles.sectionTitle}>為什麼要去東京晴空塔？</h2>
          <p className={styles.bodyText}>
            東京晴空塔高 634 公尺，是日本最高的塔，有兩層展望台：350 公尺的 Tembo Deck（天望甲板）與 450 公尺的 Tembo Galleria（天望迴廊）。追求高度與遠眺就選這裡：有一段玻璃地板，天氣晴朗時可以一路望到富士山。350 公尺成人 ¥1,800 起，350＋450 公尺聯票線上 ¥3,000 起；持 350 公尺門票進去後再加購 450 公尺要 ¥1,400，因此一開始就買聯票是看兩層較便宜的方式。
          </p>
          <p className={styles.bodyText}>
            晴空塔位於淺草附近的押上，適合與淺草等東京老街區的行程安排在同一天。一般來說比澀谷 SKY 容易買到，但當天在售票櫃檯購買要加 ¥500 服務費，線上購票省錢也省時間。官方日期日曆上，2026 年 12 月與 2027 年 1 月的 350 公尺展望台多數平日 ¥2,200、週末 ¥2,800；
            <Link href={PAGES.skytree} style={LINK}>東京晴空塔門票</Link>
            有各日期的價格帶與 350 公尺、450 公尺的比較。
          </p>
        </section>

        {/* 東京鐵塔詳細 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>東京鐵塔</span>
          <h2 className={styles.sectionTitle}>2026 年東京鐵塔門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人 150 公尺 Main Deck ¥1,500，線上或售票櫃檯同價；到 250 公尺的 Top Deck Tour 線上 ¥3,300、售票櫃檯 ¥3,500（確認日期：{TODAY}）。值不值得，取決於買的是哪一種。
          </p>
          <p className={styles.bodyText}>
            東京鐵塔 1958 年開業，營運業者公布的高度為 333 公尺，是東京天際線上充滿懷舊氣息的地標，橘白相間的鋼骨結構在夜晚照亮東京市中心。Main Deck 成人 ¥1,500、高中生 ¥1,200、小學生與國中生 ¥900、4 歲起 ¥600，開放到 23:00，最晚入場 22:30。更高的一層要參加 Top Deck Tour，這是另外的導覽行程，線上 ¥3,300、售票櫃檯 ¥3,500。
          </p>
          <p className={styles.bodyText}>
            這樣的票價值得先比較一下。Top Deck Tour 比白天的澀谷 SKY 門票貴，高度只多約 20 公尺，最適合本來就是為了東京鐵塔而來的人。相對地，Main Deck 是市內最便宜的付費展望台，也是深夜仍能入場的最後一座。依 tokyotower.co.jp 確認，日期：{RECHECKED}。
          </p>
        </section>

        {/* 東京鐵塔開放時間 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>東京鐵塔開放時間</span>
          <h2 className={styles.sectionTitle}>東京鐵塔的開放時間是幾點到幾點？</h2>
          <p className={styles.bodyText}>
            東京鐵塔 Main Deck 每天 9:00–23:00 開放，最晚入場 22:30（人多時提前），Top Deck Tour 9:00–22:45，最晚入場 22:15。確認日期：{DEC5}。
          </p>
          <DeckTable
            head={["東京鐵塔", "開放時間", "最晚入場時間", "成人"]}
            rows={[
              ["東京主要展望台中最晚入場", "—", "22:30（Main Deck）", "¥1,500"],
              ["Main Deck（150 公尺）", "9:00–23:00", "22:30，人多時提前", "¥1,500"],
              ["Top Deck Tour（150 公尺＋250 公尺）", "9:00–22:45", "22:15；天氣不佳時可能暫停", "線上 ¥3,300／售票櫃檯 ¥3,500"],
              ["TOKYO DIAMOND TOUR（含休息室）", "12:00–18:00 每小時出發", "18:00 出發", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：2026-12-05。資料來源：
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>。
            票種與購票方式請看
            <Link href={PAGES.tower} style={LINK}>東京鐵塔門票指南（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京鐵塔門票 →
            </KlookLink>
          </div>
        </section>

        {/* 免費 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>免費選擇</span>
          <h2 className={styles.sectionTitle}>東京哪個展望台免費？</h2>
          <p className={styles.bodyText}>
            新宿的東京都廳免費、202 公尺；2026 年 11 月 30 日重新開放的文京區役所 25 樓展望休息室（約 105 公尺，9:00–20:30）也免費（兩者確認日期：{DEC5}），惠比壽花園廣場大樓的 SKY LOUNGE 同樣免費（確認日期：{RECHECKED}）。東京都廳不接受預約，官方頁面指出入場要排 20 到 30 分鐘。新宿的東京都廳在 45 樓、202 公尺處設有展望室，免費入場。晴空塔與東京鐵塔都看得到，這正是重點：原本可能要付錢登上的兩座塔，連同整片天際線都在眼前。東京西側的全景很好，天氣晴朗時可以看到富士山。
          </p>
          <p className={styles.bodyText}>
            要注意的是開放規則，常有人因此撲空。南展望室 9:30–22:00，最晚入場 21:30，每月第 1、第 3 個週二休館；北展望室 9:30–17:30，最晚入場 17:00，每月第 2、第 4 個週一休館。出發前請先確認造訪當天開放的是哪一間。依東京都網站確認，日期：{CHECKED}。
          </p>
        </section>

        {/* 其他展望台 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>其他展望台</span>
          <h2 className={styles.sectionTitle}>東京還有其他展望台嗎？</h2>
          <p className={styles.bodyText}>
            有。<strong>麻布台之丘</strong>沒有已確認的售票展望台。官方資訊列出的是森 JP Tower 34 樓的 Hills House Sky Room Cafe &amp; Bar，9:00–21:00，不接受預約，看得到東京鐵塔。請把它當作有景觀的咖啡廳。神谷町站 5 號出口直通。確認日期：{CHECKED}。Tokyo City View、惠比壽與文京區役所在上方的替代選擇表中。
          </p>
        </section>

        {/* 適合誰 */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>每個東京展望台適合什麼樣的人？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            選擇時請考慮自己想欣賞什麼樣的景色，而不只是比較高度。以下整理四座展望台各自適合的旅客。
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            選好展望台後，確認造訪日期：
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看澀谷 SKY 門票 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京晴空塔門票 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京鐵塔門票 →
            </KlookLink>
          </div>
        </section>

        {/* 日落 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日落</span>
          <h2 className={styles.sectionTitle}>12 月澀谷 SKY 的日落是幾點？</h2>
          <p className={styles.bodyText}>
            東京日落時間 12 月 1–13 日為 16:28，到 12 月 31 日為 16:37，因此約 15:30–16:00 進入 SHIBUYA SKY；15:00 起入場線上都是 ¥3,400，這些時段在入場日 2 週前開賣後最先售罄。確認日期：{DEC5}。
          </p>
          <DeckTable head={["2026 年 12 月", "東京日落時間", "建議進入 SHIBUYA SKY 的時間"]} rows={decemberSunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近確認：2026-12-05。資料來源：
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>日本國立天文台，東京，2026 年 12 月</a>。
            入場時間是建議，不是營運業者的規定。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>哪座展望台最適合看夕陽？</h3>
          <p className={styles.bodyText}>
            SHIBUYA SKY，四座之中唯一的露天屋頂，天氣晴朗時西邊可見富士山。在日落前 30 到 60 分鐘入場，一次就能欣賞白天景色、夕陽與城市亮燈後的夜景。東京的日落時間一年之中相差約兩個半小時，適合預訂的時段依月份而不同，但都屬於 ¥3,400 的票價區間。
          </p>
          <DeckTable head={["日期", "東京日落時間", "建議入場時間"]} rows={sunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            日落時間取自日本國立天文台 2026 年表格，確認日期：{CHECKED}。最早的日落是 12 月初約 16:28，最晚是 6 月下旬約 19:01。入場時間是本站的建議，不是營運業者的規定。各時段的細節與各日期的開賣時間，請看
            <Link href={PAGES.shibuya} style={LINK}>澀谷 SKY 門票</Link>。
          </p>
        </section>

        {/* 富士山 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山</span>
          <h2 className={styles.sectionTitle}>從哪個東京展望台看得到富士山？</h2>
          <p className={styles.bodyText}>
            晴空塔、澀谷 SKY 與東京都廳都列出天氣晴朗時看得到富士山。寒冷月份機會最大：東京都廳指出 12 月到 2 月天數最多，晴空塔指出，在寒冷季節或清晨造訪較容易看到。
          </p>
          <p className={styles.bodyText}>
            東京都官方觀光網站把晴空塔的兩層展望台與東京都廳列為富士山觀景點。東京鐵塔的官方網站未提及能看見富士山，因此本頁也不列入。任何展望台都無法保證特定日期看得到。確認日期：{CHECKED}。
          </p>
        </section>

        {/* 雨天 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天氣不佳</span>
          <h2 className={styles.sectionTitle}>澀谷 SKY 下雨怎麼辦？</h2>
          <p className={styles.bodyText}>
            天氣不佳或強風時屋頂可能關閉，入場後不退費。整個展望空間也可能因惡劣天氣關閉，出發前請先查看天氣預報。
          </p>
          <p className={styles.bodyText}>
            營運業者的活動頁面指出，屋頂關閉時，仍可前往室內的 SKY GALLERY 參觀。其他展望台方面，晴空塔門票開票後或能見度不佳時都不退費，但 4 樓售票櫃檯販售加 ¥500 的當日票，適合天氣預報不確定的時候。東京鐵塔的戶外樓梯在下雨或暴風時停止開放。東京都廳可能臨時關閉。確認日期：{CHECKED}。
          </p>
        </section>

        {/* 購票 */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>東京的展望台需要提前購票嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            澀谷 SKY 的夕陽時段需要：成人票線上售罄時，售票櫃檯也沒有票。晴空塔提前購票可以避開 ¥500 的當日加價。東京鐵塔 Main Deck 與東京都廳不需要預約。
          </p>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買澀谷 SKY 時段 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買東京晴空塔門票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="一天中的其他時間"
          heading="東京展望台前後還能安排什麼？"
          intro="展望台只佔一天中的 1 到 2 小時。以下三項涵蓋白天、夕陽時段之後的晚上，以及從機場進市區。"
          items={dayExtras}
        />
        <p className={styles.bodyText}>
          還在選住宿區域？請看
          <Link href={PAGES.whereToStay} style={LINK}>東京住宿區域比較（英文）</Link>。
        </p>

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="東京展望台常見問題" />

        <KlookTourPicks
          heading="值得一看的套票與交通票券"
          intro="兩組把展望台和其他行程搭配在一起的套票，加上往返之間的地鐵券。請打開頁面查看所選日期的價格。"
          tours={comboTours}
        />

        <GygCompare
          slug={SLUG}
          heading="同樣三座展望台在 GetYourGuide 上的頁面"
          intro="澀谷 SKY 是這裡唯一一座想要的時段真的會售罄的展望台，晴空塔與東京鐵塔也都有升級的票種，展望台比較比逐一查看容易。三座在 GetYourGuide 上都有各自的頁面。"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-illumination-tours", title: "東京燈飾 2026：日期、時間與免費的燈飾（英文）" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "東京灣遊船（2026）：屋形船與 Symphony 比較、時間與票價（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：票價、Main Deck 與 Top Deck 比較與預約方式（英文）" },
            { href: "/zh-tw/guides/attractions/shibuya-sky-tickets", title: "澀谷 SKY 門票 2026｜價格、預約時間、夕陽時段" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>預訂您的東京景色</h2>
            <p className={styles.ctaBannerDesc}>
              無論是澀谷的露天屋頂、晴空塔的最高景色，還是復古的東京鐵塔，線上購票都能節省入口的時間，並先買到想要的時段。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                澀谷 SKY →
              </KlookLink>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                東京晴空塔 →
              </KlookLink>
              <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                東京鐵塔 →
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoEntryTickets} label="三座都在 GetYourGuide →" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
