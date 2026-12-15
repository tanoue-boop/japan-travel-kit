import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import Stay22Map from "../../../../components/Stay22Map";
import { STAY22_KYOTO_MAPS } from "../../../../lib/stay22";
import {
  amanohashidateAnswerCards,
  amanohashidateIneBayScenicTour,
  amanohashidateIneChionjiTour,
  amanohashidateIneFullDayTour,
  amanohashidateIneMiyamaKyotoTour,
  amanohashidateIneMiyamaTour,
  amanohashidateIneTwoDayPass,
  amanohashidateTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/attractions/amanohashidate-ine-day-trip, added 2026-12-04
// (task jtk-20261204-TR03). Mirrors the English page section by section: quick answer, same-day
// cards, tour vs train table, hour-by-hour itinerary, worth it, tour comparison, one day, getting
// there (with the Kyoto-or-Osaka table and the 2-day pass), boat and viewpoint fares, season, rain
// and children, booking and cancellation, trip prep, FAQ (5 in FAQPage + 7 under "More questions"),
// tour picks, related guides and the closing banner. Every figure, date and source is the English
// page's; nothing first-hand. Title terms: 天橋立、伊根舟屋一日遊 — the form Taiwan / Hong Kong
// results use (Dcard "天橋立&伊根舟屋一日遊", vivianexplore.tw, enjoy-osaka-kyoto-kobe.com/zh-Hant,
// livejapan.com/zh-tw). No Klook ad id: the spare list was empty on 4 Dec 2026, so the links keep
// aid=119070.
// Re-read 15 Dec 2026 (task jtk-20261215-R05), no fare changed; added the getting-there comparison
// table (Kyoto → Amanohashidate, conclusion first) and the winter table, mirroring the English page.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/amanohashidate-ine-day-trip";
const TITLE = "天橋立、伊根舟屋一日遊 2026：京都出發跟團與自由行比較";
const H1 = "天橋立與伊根舟屋一日遊（2026）：京都出發跟團與自由行比較、列車票價";
const DESC =
  "從京都搭特急「橋立號」到天橋立 2 小時 14 分（單程 ¥4,790、來回 ¥9,580），高速巴士 ¥3,400–3,900；含伊根舟屋的一日遊行程需 9–11 小時。";

const OWN = dateLabel("2026-11-06", LOCALE);
const NOW = dateLabel("2026-12-15", LOCALE);
const LAST_CHECKED = "2026-12-15";
const RAIL_ONE_WAY = "¥4,790";
const RAIL_RETURN = "¥9,580";

const FULL_DAY_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);
const BAY_SCENIC_URL = klookFor(amanohashidateIneBayScenicTour.url, LOCALE);
const CHIONJI_URL = klookFor(amanohashidateIneChionjiTour.url, LOCALE);
const MIYAMA_URL = klookFor(amanohashidateIneMiyamaTour.url, LOCALE);
const MIYAMA_KYOTO_URL = klookFor(amanohashidateIneMiyamaKyotoTour.url, LOCALE);
const TWO_DAY_PASS_URL = klookFor(amanohashidateIneTwoDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** R05 (15 Dec 2026): Kyoto → Amanohashidate, one adult one way, conclusion first. */
const getThereRows = [
  {
    way: "推薦：特急「橋立號」（也想去伊根的話，參加一日遊）",
    time: "2 小時 14 分",
    fare: "¥4,790",
    changes: "0",
    ine: "列車只到天橋立；到伊根搭巴士還要 1 小時",
  },
  {
    way: "特急「橋立號」，京都 → 天橋立",
    time: "2 小時 14 分",
    fare: "指定席 ¥4,790（兒童 ¥2,400）",
    changes: "無",
    ine: "路線巴士 ¥400（約 1 小時），或觀光特急巴士 ¥1,200（至 2026 年 12 月 20 日）",
  },
  {
    way: "丹海高速巴士，京都站（C2 乘車處）→ 天橋立站",
    time: "2 小時 5 分（07:20 → 09:25）",
    fare: "依日期 ¥3,400～¥3,900（兒童 ¥1,800）",
    changes: "無",
    ine: "從天橋立站搭同樣的巴士",
  },
  {
    way: "特急「舞鶴號」，在西舞鶴轉車",
    time: "3 小時 1 分",
    fare: "¥3,860（兒童 ¥1,930）",
    changes: "1",
    ine: "從天橋立站搭同樣的巴士",
  },
  {
    way: "特急「城崎號」，在福知山與宮津轉車",
    time: "2 小時 53 分",
    fare: "¥3,840（兒童 ¥1,920）",
    changes: "2",
    ine: "從天橋立站搭同樣的巴士",
  },
  {
    way: "天橋立與伊根一日遊",
    time: "京都來回 9～11 小時",
    fare: "行程價格請看所選日期的商品頁",
    changes: "無",
    ine: "會：伊根舟屋，大部分方案還包含伊根灣遊覽船",
  },
];

/** R05: what runs in winter, from the operators' pages. */
const winterRows = [
  {
    place: "推薦：三處冬天都營運",
    hours: "觀景台請排在 16:00 前，遊覽船請趕上 16:00 的最後一班",
    price: "一個觀景台 + 遊覽船，成人 ¥2,000～¥2,200",
    off: "避開 2026 年 12 月 15～18 日",
  },
  {
    place: "天橋立 View Land（吊椅與單軌列車）",
    hours: "11 月 16 日至 2 月 15 日 9:00～16:30；吊椅上行末班 16:30，單軌列車上行末班 16:20",
    price: "成人 ¥1,000，小學生 ¥500（含上山的乘車費）",
    off: "2026 年 12 月 15～17 日休園；12 月 14 日與 18 日吊椅全天停駛（僅單軌列車運行）；1 月 20 日 15:00 至 1 月 21 日 11:00、2 月 17 日 15:00 至 2 月 18 日 11:00 吊椅停駛",
  },
  {
    place: "笠松公園纜車與吊椅",
    hours: "纜車 12 月與 1 月 9:00～17:00，2 月至 17:30，每 15 分鐘一班。吊椅 10:00～16:00，12 月 1 日至 1 月 5 日每天運行，之後到 2 月底只在週末與假日運行",
    price: "成人來回 ¥800，兒童來回 ¥400（纜車或吊椅擇一，同一張票）",
    off: "2026 年 12 月 18 日全園休園（纜車、吊椅與成相寺巴士）",
  },
  {
    place: "伊根灣遊覽船",
    hours: "9:00～16:00 每 30 分鐘一班，約 25 分鐘，每天營運",
    price: "成人 ¥1,200，6～12 歲 ¥600",
    off: "風浪大時可能停駛",
  },
];

const tourRows = [
  {
    url: FULL_DAY_URL,
    name: "京都天橋立與伊根舟屋一日遊",
    from: "多個城市出發，結帳時選擇出發時間",
    time: "商品頁標示 07:30～18:30",
    stops: "智恩寺、天橋立纜車、伊根舟屋",
    tickets: "纜車或單軌列車與伊根遊覽船需另外付費，除非所選方案已包含",
    lunch: "不含，可於自由活動時間自行用餐",
  },
  {
    url: BAY_SCENIC_URL,
    name: "天橋立、伊根舟屋與伊根灣一日遊",
    from: "大阪或京都出發，可在其中一個城市上車、在另一個城市下車",
    time: "10～11 小時",
    stops: "天橋立、伊根舟屋、伊根灣遊覽船",
    tickets: "其中一個方案包含兩種票券，另一個方案需向導遊購買",
    lunch: "未標示包含",
  },
  {
    url: CHIONJI_URL,
    name: "海之京都一日遊（含智恩寺）",
    from: "大阪或京都",
    time: "10.5 小時",
    stops: "天橋立、伊根舟屋、伊根灣遊覽船、智恩寺；可加選 Tango Sea Train（丹後鐵道觀光列車）",
    tickets: "依方案而異；若纜車與吊椅都停駛，退還纜車費用",
    lunch: "部分方案含當地特色餐",
  },
  {
    url: MIYAMA_URL,
    name: "含美山茅草屋之里",
    from: "大阪或京都",
    time: "9～10 小時",
    stops: "天橋立、伊根舟屋、美山",
    tickets: "請看所選日期的商品頁",
    lunch: "請看所選日期的商品頁",
  },
  {
    url: MIYAMA_KYOTO_URL,
    name: "含美山，京都出發",
    from: "商品頁標示京都出發",
    time: "10 小時",
    stops: "天橋立、伊根舟屋、美山",
    tickets: "請看所選日期的商品頁",
    lunch: "請看所選日期的商品頁",
  },
];

const officialRows = [
  {
    stop: "伊根灣遊覽船",
    price: "成人 ¥1,200，6～12 歲 ¥600；每位成人可免費帶 1 名未滿 6 歲兒童",
    hours: "9:00～16:00，每逢整點與半點出發，全年營運；約 25 分鐘",
    note: "在日出（Hide）碼頭上船。風速 10 m/s、浪高 0.8 m 或能見度低於 300 m 時可能停駛",
    source: "tankai.jp",
  },
  {
    stop: "笠松公園纜車與吊椅",
    price: "成人來回 ¥800，兒童來回 ¥400",
    hours: "纜車 3 月至 10 月 9:00～18:00，11 月與 2 月至 17:30，12 月與 1 月至 17:00。吊椅 3 月至 11 月 9:00～16:00",
    note: "1 月 6 日至 2 月底，吊椅僅週末與假日運行，10:00～16:00。纜車約 4 分鐘",
    source: "tankai.jp",
  },
  {
    stop: "天橋立 View Land",
    price: "成人 ¥1,000，小學生 ¥500",
    hours: "10 月 1 日至 11 月 15 日：9:00 起，17:00 停止售票，開放至 17:30。11 月 16 日至 2 月 15 日：9:00～16:30。無固定休園日",
    note: "從天橋立站步行約 7 分鐘。2026 年 12 月 15～17 日休園；12 月 14 日與 18 日吊椅停駛，僅單軌列車運行",
    source: "viewland.jp",
  },
];

const routeRows = [
  {
    route: "推薦：京都站 → 天橋立，特急「橋立號」",
    time: "2 小時 14 分，不用轉車",
    fare: "成人 ¥4,790，兒童 ¥2,400，指定席（參考範例）",
    source: "uminokyoto.jp",
  },
  {
    route: "京都站 → 天橋立，丹海高速巴士",
    time: "2 小時 5 分（07:20 → 09:25）；每天往返各 6 班",
    fare: "成人 ¥3,400～¥3,900（依日期），兒童 ¥1,800",
    source: "tankai.jp",
  },
  {
    route: "天橋立站 → 伊根，觀光特急巴士（2026 年 10 月 1 日～12 月 20 日）",
    time: "09:50、10:50、12:50 發車（39 分鐘後抵達日出碼頭）；伊根回程 12:30、14:30、15:50",
    fare: "單程 ¥1,200（兒童半價）；此巴士一日券 ¥1,500",
    source: "uminokyoto.jp",
  },
  {
    route: "天橋立站 → 伊根，丹海路線巴士",
    time: "約 1 小時；搭往蒲入或伊根郵便局前的班次",
    fare: "到伊根灣／日出 ¥400（兩個票價區間，各 ¥200）",
    source: "tankai.jp、uminokyoto.jp",
  },
  {
    route: "京都 → 伊根，搭列車與巴士全程",
    time: "約 3 小時（從大阪約 3.5 小時）",
    fare: "上列各段合計",
    source: "ine-kankou.jp",
  },
];

/** Table 1: tour against the two do-it-yourself routes, one adult, Kyoto return. */
const tourVsSelfRows = [
  {
    item: "推薦",
    tour: "只有一天時最適合：兩個景點加遊覽船，不必自己對照時刻表",
    bus: "自由行最便宜的方式，觀光特急巴士行駛期間（至 2026 年 12 月 20 日）適用",
    train: "自由行最有彈性的方式；適合在當地住一晚",
  },
  {
    item: "京都 → 伊根",
    tour: "同一輛巴士，途中停留天橋立",
    bus: "高速巴士 2 小時 5 分，再轉 09:50 或 10:50 的觀光特急巴士",
    train: "特急 2 小時 14 分，再搭路線巴士約 1 小時；全程約 3 小時",
  },
  {
    item: "行程所需時間",
    tour: "商品頁標示 9～11 小時（伊根灣一日遊為 07:30 至約 17:30）",
    bus: "07:20 出發，18:30 或 19:20 回到京都站",
    train: "依所選列車而定；其中約 6 小時花在交通上",
  },
  {
    item: "交通費（成人來回）",
    tour: "已包含於行程費用中，請看所選日期的商品頁",
    bus: "¥8,300～¥9,300（巴士單程 ¥3,400～¥3,900 × 2 + 觀光特急巴士一日券 ¥1,500）",
    train: "¥10,380：列車 ¥9,580（單程 ¥4,790）+ 往返伊根的路線巴士 ¥800",
  },
  {
    item: "單程轉乘次數",
    tour: "無",
    bus: "1 次（天橋立站）",
    train: "1 次（天橋立站）",
  },
  {
    item: "伊根灣遊覽船（¥1,200）",
    tour: "部分方案已包含，其他方案為加購",
    bus: "在日出碼頭付款",
    train: "在日出碼頭付款",
  },
];

/** Table 2: one day, by the clock. */
const dayPlanRows = [
  {
    time: "全天",
    self: "07:20～18:30，從京都站出發，搭高速巴士與觀光特急巴士",
    tour: "07:30 至約 17:30 回到京都站（道頓堀約 18:30）",
  },
  {
    time: "07:20",
    self: "高速巴士從京都站（C2 乘車處）發車",
    tour: "07:30 出發",
  },
  {
    time: "09:25",
    self: "抵達天橋立站。步行約 7 分鐘到 View Land，約 5 分鐘到智恩寺",
    tour: "巴士前往天橋立",
  },
  {
    time: "10:50",
    self: "搭觀光特急巴士前往伊根（另有 09:50 與 12:50 班次）",
    tour: "停留天橋立",
  },
  {
    time: "中午",
    self: "伊根：舟屋、午餐，並從日出碼頭搭 25 分鐘的伊根灣遊覽船（每 30 分鐘一班，最後一班 16:00）",
    tour: "伊根舟屋；約 13:30 搭伊根灣遊覽船",
  },
  {
    time: "14:30",
    self: "搭觀光特急巴士從伊根返回（末班車於 15:50 發車）",
    tour: "巴士返程",
  },
  {
    time: "16:20",
    self: "高速巴士從天橋立站發車，18:30 抵達京都站（下一班 17:10 → 19:20）",
    tour: "約 17:30 抵達京都站",
  },
];

/** Table 3: Kyoto or Osaka as the start. */
const fromCityRows = [
  {
    item: "推薦",
    kyoto: "比較容易：有直達列車與 07:20 的巴士",
    osaka: "搭列車或跟團；第一班巴士抵達時間太晚，來不及去伊根",
  },
  {
    item: "特急列車",
    kyoto: "橋立號，2 小時 14 分，不用轉車，¥4,790",
    osaka: "特急「鸛號」（こうのとり，Kounotori）轉橋立號，2 小時 28 分，在福知山轉車，¥5,680",
  },
  {
    item: "高速巴士",
    kyoto: "2 小時 5 分；07:20 → 09:25；¥3,400～¥3,900",
    osaka: "09:30 從阪急三番街發車 → 12:18；末班回程車於 16:45 發車；¥3,400～¥3,900",
  },
  {
    item: "搭列車與巴士到伊根",
    kyoto: "約 3 小時",
    osaka: "約 3 小時 30 分",
  },
  {
    item: "一日遊行程",
    kyoto: "提供京都出發的一日遊行程",
    osaka: "提供大阪出發的一日遊行程；伊根灣一日遊可在其中一個城市上車、在另一個城市下車",
  },
];

const SOURCES = [
  "https://www.uminokyoto.jp/feature/detail.php?spid=85",
  "https://www.tankai.jp/highwaybus/kyotoline/",
  "https://www.tankai.jp/highwaybus/osakaline/",
  "https://www.uminokyoto.jp/news/detail.php?nid=1247",
  "https://www.tankai.jp/routebus/timetable/",
  "https://www.tankai.jp/trip/ineboat/",
  "https://www.ine-kankou.jp/access",
];

/** R05: the winter table's sources. */
const WINTER_SOURCES = [
  "https://www.viewland.jp/lift_mono/",
  "https://www.amanohashidate.jp/spot/viewland/",
  "https://www.tankai.jp/trip/cable/",
  "https://www.amanohashidate.jp/blog/20261201in/",
  "https://www.tankai.jp/trip/ineboat/",
];
const ROUTEBUS_SOURCE = "https://www.tankai.jp/routebus/";
const CRAB_SOURCE = "https://www.uminokyoto.jp/feature/detail.php?spid=29";

/** The five questions in FAQPage. The rest stay on the page under "More questions". */
const faqItems: FaqItem[] = [
  {
    q: "從京都怎麼去天橋立？",
    a: `從京都站搭特急「橋立號」：2 小時 14 分，不用轉車，依地區觀光網站的參考範例，指定席單程 ¥4,790。丹海高速巴士比較便宜，速度也差不多：從京都站到天橋立站 2 小時 5 分，依日期 ¥3,400～¥3,900，每天往返各 6 班；第一班 07:20 發車，09:25 抵達。轉車 1～2 次的較便宜列車約需 3 小時，¥3,840～¥3,860。從天橋立到伊根搭丹海路線巴士還要 1 小時（¥400），所以想一天走完兩地，參加天橋立與伊根一日遊比較簡單。${NOW} 確認。`,
  },
  {
    q: "天橋立和伊根可以一天玩完嗎？",
    a: `可以。一日遊行程從京都或大阪出發，9～11 小時就能走完兩地，並搭乘伊根灣遊覽船。自由行的話，從京都搭列車與巴士單程約 3 小時。2026 年 12 月 20 日之前，觀光特急巴士於 09:50、10:50、12:50 從天橋立站開往伊根，回程 12:30、14:30、15:50（單程 ¥1,200），所以搭京都 07:20 的高速巴士去、16:20 的巴士回來，可以排滿一整天。伊根遊覽船最後一班 16:00。${NOW} 確認。`,
  },
  {
    q: "天橋立一日遊行程值得參加嗎？",
    a: `如果只有一天，值得，因為最難的是伊根：當地沒有鐵路，自由行時一整天都要配合少數幾班巴士。跟團可以不轉車走完天橋立、伊根舟屋，通常還包含伊根灣遊覽船，全程 9～11 小時；行程價格依日期而異，請看商品頁。自由行搭巴士的交通費約 ¥8,300～¥9,300，另加遊覽船 ¥1,200，適合想在任一地點多停留，或要在當地過夜的人。`,
  },
  {
    q: "伊根遊覽船搭多久？",
    a: `繞伊根灣一圈約 25 分鐘。遊覽船 9:00～16:00 每逢整點與半點從日出碼頭出發，全年每天營運，成人 ¥1,200，6～12 歲 ¥600，每位成人可免費帶 1 名未滿 6 歲兒童。個人參觀不需事先購票。風速 10 m/s、浪高 0.8 m 或能見度低於 300 m 時可能停駛。${NOW} 確認。`,
  },
  {
    q: "冬天的天橋立有哪些地方開放？",
    a: `兩個觀景台與伊根遊覽船都照常營運，只是時間縮短。View Land 11 月 16 日至 2 月 15 日 9:00～16:30 開放（¥1,000）。笠松公園纜車 12 月與 1 月 9:00～17:00 運行（來回 ¥800）；吊椅 1 月 5 日前 10:00～16:00 運行，之後到 2 月底只在週末與假日運行。伊根灣遊覽船每天 9:00～16:00 每 30 分鐘一班（¥1,200）。請避開 2026 年 12 月 15～18 日：View Land 12 月 15～17 日休園，笠松公園 12 月 18 日休園。前往伊根的觀光特急巴士行駛至 2026 年 12 月 20 日，之後自由行要搭路線巴士（¥400）前往伊根。${NOW} 確認。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "從京都去天橋立一日遊值得嗎？",
    a: `如果加上伊根，並接受一天很長，就值得。天橋立本身是一條長 3.6 km、長滿松樹的沙洲，根據 JR 西日本的資料，沙洲上有超過 5,000 棵松樹。搭配伊根約 230 間舟屋，您可以看到京都市區沒有的京都府風景。不過，這趟旅程需要花費較多時間：搭特急單程 2 小時 14 分，跟團行程則需 9～11 小時。如果在京都只有兩天，請留在市區；若有三天以上，這趟一日遊是值得安排的選項。${OWN} 確認。`,
  },
  {
    q: "從天橋立怎麼去伊根？",
    a: `2026 年 12 月 20 日之前，可在天橋立站搭 09:50、10:50 或 12:50 的觀光特急巴士（單程 ¥1,200，或此巴士一日券 ¥1,500）。一年四季都可以搭丹海路線巴士，搭往蒲入或伊根郵便局前的班次，依地區觀光網站與丹海時刻表約 1 小時，依丹海的區間上限票價，到伊根灣／日出 ¥400。回程的觀光特急巴士於 12:30、14:30、15:50 從伊根發車。${NOW} 確認。`,
  },
  {
    q: "天橋立什麼時候去最好？",
    a: `沒有哪個月份特別適合。JR 西日本介紹春天的櫻花、夏天的青松、秋天的紅葉與冬天的雪景。實際要注意的是冬季的開放時間：纜車全年運行，但 12 月與 1 月 17:00 停駛；View Land 11 月 16 日至 2 月 15 日 16:30 關閉；1 月 6 日至 2 月底，笠松公園吊椅只在週末與假日運行。依地區觀光網站，冬天也是京都沿岸的螃蟹季，從 11 月 6 日到 3 月 20 日左右。是否下雪無法事先確定，選擇冬天是為了人少與螃蟹，而不是保證能看到雪景。${NOW} 確認。`,
  },
  {
    q: "下雨天會影響行程嗎？",
    a: `大部分行程照常進行，只是觀景台的視野會受影響。下雨本身不在伊根遊覽船公布的停駛條件中：條件是風速 10 m/s、浪高 0.8 m 與能見度低於 300 m。笠松公園吊椅可能因天候或維修停駛，View Land 的吊椅也有自己公布的停駛日。各行程的退款規定不同：有一個商品頁說明，若業者因極端天候取消，可改期或全額退款；另一個則說明部分取消的行程不退款。請看您購買的商品頁上的說明。`,
  },
  {
    q: "帶小孩可以參加這個一日遊嗎？",
    a: `可以，但最需要考量的是行程時間。一天約 9～11 小時，大部分時間在巴士上。遊覽船 6～12 歲 ¥600，每位成人可免費帶 1 名未滿 6 歲兒童；纜車兒童來回 ¥400。View Land 小學生 ¥500，還有摩天輪，帶小孩時是比較輕鬆的觀景台。請先確認行程本身的規定：京都天橋立與伊根舟屋一日遊的商品頁說明，0～2 歲不佔座位可免費，2 歲起收成人價。`,
  },
  {
    q: "這些行程的取消規定是什麼？",
    a: `依行程而異，商品頁標示在活動日期前 24 或 48 小時通知可免費取消；部分美山路線的商品要求 48 小時。遲到或未出席者恕不退款，至少有一個京都出發的商品在未達最低成團人數 10 人時會取消，並提供改期或退款。以上是 ${OWN} 確認的商品頁條件，付款前請看所選日期顯示的條件。`,
  },
  {
    q: "JR 關西廣域周遊券可以到天橋立嗎？",
    a: `JR 西日本將天橋立列為這張周遊券（5 日 ¥12,000）的目的地之一，2026 年 12 月 3 日確認的周遊券地圖上，京都丹後鐵道從福知山與西舞鶴到天橋立的區間列在適用範圍內。前往伊根的路線巴士需另外付費。`,
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "京都站周邊飯店",
    kind: "飯店",
    ctaLabel: "在 Klook 查看京都站飯店 →",
    why: "07:20 的高速巴士與特急列車都從京都站出發，伊根灣一日遊也標示約 17:30 回到這裡，因此前一晚最好入住步行即可抵達京都站的飯店。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
    why: "自由行時，一整天要配合伊根的三班巴士；跟團時，則須在集合地點找到所搭乘的巴士。無論哪種方式，都需要透過手機確認資訊。",
  },
];
const sameDayCards: KlookSameDayCard[] = amanohashidateAnswerCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都站周邊飯店",
    ctaLabel: "查看京都站飯店 →",
    why: "商品頁上的行程約 7:30 出發，列車與高速巴士也從這裡發車，所以前一晚住在哪裡，決定了您要多早起床。",
  },
  {
    label: "東京 → 京都新幹線車票",
    ctaLabel: "查看東京 → 京都車票 →",
    why: "一日遊很早出發，約 17:30～18:30 才回到市區，因此若從東京出發，須於行程前一天抵達京都。",
  },
  {
    label: "JR HARUKA 關西機場特急車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "從關西機場出發，在行程前一晚直達京都站周邊的方式。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
    why: "7:30 的集合時間很早，請事先確認集合地點；自由行時，前往伊根的巴士時刻表也會需要在手機上隨時查看。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = amanohashidateTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
    title: "京都天橋立與伊根舟屋一日遊",
    desc: "併團巴士一日遊，含智恩寺、天橋立纜車與伊根舟屋周邊的自由時間，商品頁標示 07:30～18:30，伊根遊覽船為加購",
  }),
  withKlookLocale(amanohashidateIneBayScenicTour, LOCALE, {
    title: "天橋立、伊根舟屋與伊根灣一日遊",
    desc: "大阪或京都出發，可在其中一個城市上車、在另一個城市下車，另有包含纜車與伊根灣遊覽船票券的方案",
  }),
  withKlookLocale(amanohashidateIneChionjiTour, LOCALE, {
    title: "海之京都一日遊：天橋立、伊根與智恩寺",
    desc: "從大阪或京都出發的 10.5 小時行程，含伊根灣遊覽船與智恩寺，可加選 Tango Sea Train，部分方案含當地特色餐",
  }),
  withKlookLocale(amanohashidateIneMiyamaTour, LOCALE, {
    title: "天橋立、伊根舟屋與美山茅草屋之里一日遊",
    desc: "9～10 小時走訪三個景點：沙洲、舟屋與美山茅草屋之里，大阪或京都出發",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "天橋立與伊根舟屋一日遊" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwAmanohashidateIneDayTripPage({ updated }: { updated: PageUpdated }) {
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
            日本海沿岸長滿松樹的沙洲，以及整排舟屋圍繞的海灣。這趟旅程最需要留意的是最後一小時的交通，因此本篇攻略以這段交通為重點。
          </p>
          <div className={styles.heroBadges}>
            {["官方票價與時間，附確認日期", "跟團與列車比較表", "一日遊詳細時間表", "京都或大阪出發"].map((t) => (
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
            <p className={styles.verdictText}>
              <strong>從京都去天橋立，請在京都站搭特急「橋立號」（はしだて）：2 小時 14 分，不用轉車，指定席單程 {RAIL_ONE_WAY}（來回 {RAIL_RETURN}）。</strong>丹海（Tankai）高速巴士 2 小時 5 分，<strong>¥3,400～¥3,900</strong>；從天橋立到伊根，搭路線巴士還要約 1 小時（<strong>¥400</strong>）。若從京都出發的天橋立一日遊也想去伊根舟屋，天橋立與伊根一日遊行程不用轉車，<strong>9～11 小時</strong>就能走完兩地（海之京都與丹海，最近確認日期：{LAST_CHECKED}）。
            </p>
            <p className={styles.verdictText}>
              自由行的交通費，搭高速巴士與觀光特急巴士約 ¥8,300～¥9,300，搭列車與路線巴士約 ¥10,380，另加 25 分鐘的伊根灣遊覽船（伊根湾めぐり，<strong>¥1,200</strong>）。冬天兩個觀景台與遊覽船都照常營運，只是時間縮短；前往伊根的觀光特急巴士行駛至 2026 年 12 月 20 日。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                天橋立與伊根一日遊 →
              </KlookLink>
              <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                含遊覽船票券的一日遊 →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>京都出發的列車</p>
                <p className={styles.verdictStatValue}>到天橋立 2 小時 14 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日遊行程</p>
                <p className={styles.verdictStatValue}>京都或大阪出發 9～11 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>伊根灣遊覽船</p>
                <p className={styles.verdictStatValue}>¥1,200，約 25 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>自由行從京都到伊根</p>
                <p className={styles.verdictStatValue}>單程約 3 小時</p>
              </div>
            </div>
          </div>
        </div>

        {/* R05 (15 Dec 2026): "from Kyoto" answered first, with every way there in one table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從京都怎麼去天橋立？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從京都站搭特急「橋立號」：2 小時 14 分，不用轉車，單程 ¥4,790。丹海高速巴士比較便宜，¥3,400～¥3,900、2 小時 5 分，但只有天橋立與伊根一日遊能不必再搭 1 小時的當地巴士，就抵達伊根舟屋。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["京都 → 天橋立", "所需時間", "成人單程票價", "轉車次數", "能到伊根嗎？"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getThereRows.map((row, i) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.way}</strong> : row.way}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.fare}</strong> : row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.changes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.ine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。官方資料來源：
            {[SOURCES[0], SOURCES[1], ROUTEBUS_SOURCE, SOURCES[3]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            列車票價是地區觀光網站的指定席參考範例。高速巴士票價依日期區間而定，最高的區間為 12 月 25 日至 1 月 5 日。行程時間是 {OWN} 確認的 Klook 商品頁內容。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              京都出發的天橋立與伊根一日遊 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含美山茅草屋之里 →
            </KlookLink>
          </div>
          <KlookSameDayCards heading="天橋立一日遊前後的預訂" cards={sameDayCards} />
          <Stay22Map address={STAY22_KYOTO_MAPS["Kyoto Station"]} label="京都車站" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>跟團與列車</span>
          <h2 className={styles.sectionTitle}>天橋立一日遊該跟團，還是搭列車自由行？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有一天的話，請參加一日遊行程：這是不用轉車、也不必對照巴士時刻表，就能走完天橋立、伊根舟屋與伊根灣遊覽船的唯一方式。自由行搭巴士的交通費約 ¥8,300～¥9,300，適合想放慢步調，或要在當地住一晚的人。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "一日遊行程", "自由行：高速巴士 + 觀光特急巴士", "自由行：特急列車 + 路線巴士"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourVsSelfRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.tour}</strong> : row.tour}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bus}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.train}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。官方資料來源：
            {SOURCES.slice(0, 2).concat(SOURCES[3], SOURCES[5]).map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            行程時間與包含項目是 {OWN} 確認的 Klook 商品頁內容；所選日期的價格請看商品頁。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看天橋立一日遊 →
            </KlookLink>
            <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含伊根灣遊覽船的一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>天橋立與伊根一日遊行程怎麼安排？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            自由行的話，搭 07:20 從京都站發車的高速巴士，18:30 回到京都；跟團約 07:30 至 17:30。2026 年 12 月 20 日之前，有前往伊根的觀光特急巴士，不必自駕，也能自行安排一日遊行程。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["時間", "自由行（至 2026 年 12 月 20 日）", "伊根灣一日遊（商品頁）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayPlanRows.map((row, i) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.self}</strong> : row.self}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。巴士時間取自{" "}
            <a href={SOURCES[1]} target="_blank" rel="noopener noreferrer">tankai.jp</a>（2026 年 10 月 1 日修訂的時刻表）與{" "}
            <a href={SOURCES[3]} target="_blank" rel="noopener noreferrer">海之京都 DMO 公告</a>；遊覽船取自{" "}
            <a href={SOURCES[5]} target="_blank" rel="noopener noreferrer">tankai.jp</a>。跟團欄是 {OWN} 確認的伊根灣一日遊商品頁內容。12 月 20 日之後，請搭路線巴士前往伊根，並在丹海時刻表上確認平日與假日的時間。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>從京都去天橋立一日遊值得嗎？</h2>
          <p className={styles.bodyText}>
            若能空出一整天並把伊根排進行程，就值得前往。依 JR 西日本的資料，天橋立是一條長約 <strong>3.6 km</strong>、有超過 <strong>5,000 棵松樹</strong>的沙洲，伊根灣沿岸則有約 <strong>230 間舟屋</strong>。兩地的景色都與京都市區截然不同，這正是值得前往的原因。
          </p>
          <p className={styles.bodyText}>
            需要付出的是較長的交通時間。如果在京都只有兩天，請參考{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en" style={linkStyle}>京都兩天行程（英文）</Link>
            ，留在市區。有三天以上的話，可以在{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>京都三天行程（英文）</Link>
            中，將原本安排前往奈良或宇治的那一天，改為這趟一日遊。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程比較</span>
          <h2 className={styles.sectionTitle}>天橋立與伊根一日遊，該選哪一個行程？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            若想選擇最基本的行程，可先參考京都天橋立與伊根舟屋一日遊；想事先確保票券，或需要在另一個城市下車，請選伊根灣一日遊。只有在美山茅草屋之里（かやぶきの里）對您來說比在伊根的時間更重要時，才選含美山的行程。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "出發地", "行程時間", "景點", "纜車與遊覽船", "午餐", "確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tickets}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.82rem" }}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            表中內容取自搜尋結果中顯示的商品頁，因此部分欄位未提供資料，而且方案依日期而異。請看所選日期的商品頁，上面有目前價格、集合地點與您的方案包含的項目。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              京都天橋立與伊根一日遊 →
            </KlookLink>
            <KlookLink href={CHIONJI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含智恩寺的一日遊 →
            </KlookLink>
            <KlookLink href={MIYAMA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含美山的一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一天的安排</span>
          <h2 className={styles.sectionTitle}>天橋立和伊根可以一天玩完嗎？</h2>
          <p className={styles.bodyText}>
            可以，這些一日遊就是為此設計的。伊根灣一日遊的商品頁標示 7:30 出發、約 13:30 搭遊覽船，約 17:30 回到京都站或約 18:30 抵達道頓堀。自由行從京都單程約 3 小時，一天中約 6 小時花在交通上；巴士怎麼銜接，請看上面的行程表。
          </p>
          <p className={styles.bodyText}>
            安排這趟一日遊時，須留意以下三個時間：伊根遊覽船最後一班 <strong>16:00</strong>、笠松公園吊椅至 <strong>16:00</strong>，以及 View Land <strong>17:00</strong> 停止售票（11 月 16 日起 <strong>16:30</strong> 關閉）。跟團時這些時間已安排在行程中；自由行時，請依這些時間倒推安排行程。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從天橋立怎麼去伊根？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從天橋立站搭丹海路線巴士：約 1 小時，到伊根灣／日出 ¥400。前往天橋立的交通相對方便，較不便的是前往伊根的路段。伊根沒有鐵路可直達，因此須搭乘觀光特急巴士（至 2026 年 12 月 20 日），或依伊根町觀光協會的建議，搭往<strong>蒲入</strong>或<strong>伊根郵便局前</strong>的路線巴士。使用鐵路周遊券的話，{" "}
            <Link href="/zh-tw/guides/transport/kansai-wide-area-pass" style={linkStyle}>JR 關西廣域鐵路周遊券</Link>
            （5 日 ¥12,000）將天橋立列為目的地之一，JR 西日本的周遊券地圖上，前往天橋立的京都丹後鐵道也列在適用範圍內。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路線", "所需時間", "票價", "資料來源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}，{NOW}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。官方資料來源：
            {[SOURCES[0], SOURCES[1], SOURCES[3], SOURCES[4], ROUTEBUS_SOURCE, SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            天橋立從京都出發比較方便，還是從大阪？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從京都出發比較方便。京都有直達的特急列車與 07:20 的高速巴士；從大阪搭列車要在福知山轉車，第一班高速巴士 12:18 才抵達天橋立，來不及再去伊根。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "京都出發", "大阪出發"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fromCityRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.kyoto}</strong> : row.kyoto}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.osaka}</strong> : row.osaka}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。官方資料來源：
            {[SOURCES[0], SOURCES[1], SOURCES[2], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            一日遊的出發城市是 {OWN} 確認的 Klook 商品頁內容。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            如果想在巴士離開後繼續停留，或要在當地住一晚，自由行比較適合。Klook 的 2 日周遊券適合這類行程：可搭天橋立觀光船，使用笠松公園與 View Land 兩個觀景台、伊根灣遊覽船與當地巴士。從京都出發的列車看來不包含在內。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TWO_DAY_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              天橋立與伊根 2 日周遊券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            列車票價是地區觀光網站的參考範例，網站也請讀者僅作為參考。天橋立站與伊根之間的路線巴士，本攻略以約 1 小時計算，這是地區觀光網站與丹海目前時刻表上的時間。
          </p>
        </section>

        <BookingEsimCard lead="正在規劃天橋立之旅嗎？出發前先準備好行動數據。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價與時間</span>
          <h2 className={styles.sectionTitle}>遊覽船與觀景台要多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            觀景台 ¥800 或 ¥1,000，加上遊覽船 ¥1,200，如果您的行程方案不包含，成人 1 名共 ¥2,000～¥2,200。觀景台只要去一個：笠松公園或 View Land。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點", "官方票價", "營業時間", "注意事項", "資料來源與確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {officialRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}，{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>笠松公園還是 View Land？</strong>依您想看的景色與搭乘的行程巴士來選。天橋立 View Land（天橋立ビューランド）位於沙洲南側的文珠山上，是從車站可步行前往的那一個，有摩天輪與單軌列車。笠松公園在海灣對岸，要搭纜車上山。有些行程已經替您決定好，請看商品頁。個人參觀時，遊覽船與兩個觀景台都不需事先購票，兩家業者的網頁都沒有這樣要求。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>季節</span>
          <h2 className={styles.sectionTitle}>冬天的天橋立有哪些地方開放？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            兩個觀景台與伊根灣遊覽船冬天都照常營運，只是時間縮短：View Land 至 16:30，笠松公園纜車至 17:00，遊覽船最後一班 16:00。要避開的是 2026 年 12 月 15～18 日，這幾天 View Land 與笠松公園先後因工程休園。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["冬季（12 月～2 月）", "營業時間", "成人票價", "休園或停駛"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.place}</strong> : row.place}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.hours}</strong> : row.hours}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.off}</strong> : row.off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{LAST_CHECKED}。官方資料來源：
            {WINTER_SOURCES.map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            兩家業者都說明，上述日期以外，吊椅也可能因天候或維修停駛。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            冬天（12 月至 2 月）一日遊前要知道什麼？
          </h3>
          <ul className={styles.bodyText}>
            <li>
              <strong>下雪：</strong>JR 西日本介紹冬天的雪景，但是否下雪無法事先確定。請查看京都府北部（不是京都市區）的天氣預報；如果日期還能調整，請選擇可免費取消的商品。
            </li>
            <li>
              <strong>螃蟹季：</strong>依<a href={CRAB_SOURCE} target="_blank" rel="noopener noreferrer">地區觀光網站</a>，京都沿岸的松葉蟹季從 11 月 6 日到 3 月 20 日左右，所以冬天適合在伊根或天橋立吃螃蟹午餐；部分行程方案含當地海鮮餐。
            </li>
            <li>
              <strong>伊根灣遊覽船：</strong>全年每天營運，但丹海說明風浪大時可能停駛，甲板上的海風也比較冷。
            </li>
            <li>
              <strong>前往伊根的巴士：</strong>觀光特急巴士行駛至 2026 年 12 月 20 日。之後自由行要搭路線巴士（¥400，約 1 小時）前往伊根，平日與假日的時刻表不同。
            </li>
            <li>
              <strong>白天較短：</strong>觀景台 16:30～17:00 就關閉，搭 09:25 抵達的巴士時，請先遊覽天橋立；或交給一日遊行程安排順序。
            </li>
          </ul>
          <p className={styles.bodyText}>
            其他季節，JR 西日本介紹春天的櫻花、夏天的青松與秋天的紅葉，開放時間也比較晚：盛夏時 View Land 與纜車都開到 18:00。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天候與親子</span>
          <h2 className={styles.sectionTitle}>下雨怎麼辦？可以帶小孩去嗎？</h2>
          <p className={styles.bodyText}>
            <strong>下雨時，</strong>行程通常照常進行。伊根遊覽船公布的停駛條件是風速 10 m/s、浪高 0.8 m 與能見度低於 300 m，下雨不在其中。比起露天的吊椅，纜車是比較好的選擇；有一個商品頁說明，若兩者都停駛，會退還纜車費用，改為步行參觀。
          </p>
          <p className={styles.bodyText}>
            <strong>帶小孩時，</strong>兒童票價不高，但一日遊行程時間較長。遊覽船 6～12 歲 ¥600，每位成人可免費帶 1 名未滿 6 歲兒童；纜車兒童來回 ¥400，View Land 小學生 ¥500。行程的規定與這些不同：京都天橋立與伊根舟屋一日遊的商品頁，2 歲起收成人價。以上票價皆為 {OWN} 確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>預訂</span>
          <h2 className={styles.sectionTitle}>什麼時候預訂？可以取消嗎？</h2>
          <p className={styles.bodyText}>
            一確定在京都的日期就預訂，週末或旺季要更早。可預訂名額依行程與日期而定，無法預測何時額滿，所以請現在就確認所選日期，不要等到前一天。這些是併團的巴士行程，不建議等到出發當天才預訂。
          </p>
          <p className={styles.bodyText}>
            依行程而異，商品頁標示在活動日期前 <strong>24 或 48 小時</strong>通知可免費取消。遲到或未出席者恕不退款，至少有一個京都出發的商品在未達最低成團人數 10 人時可能取消。天候相關的說明也各不相同，請在付款前確認。條件為 {OWN} 確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 確認所選日期 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              京都出發的美山行程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出發前"
          heading="天橋立一日遊前後還要預訂什麼？"
          intro="行程 7:30 出發，因此前一晚的住宿安排也很重要。以下是行程本身以外要預訂的項目，請打開商品頁查看所選日期的價格。"
          items={tripPrepItems}
        />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>常見問題</h2>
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
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>更多問題</h3>
          <div className={styles.faqList}>
            {moreFaqItems.map((item, i) => (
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
          heading="Klook 上的天橋立與伊根一日遊"
          intro="大多數讀者會在這四個商品中選擇。請打開商品頁，查看所選日期的目前價格與方案內容。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-3-day-itinerary", title: "京都三天行程（2026）：每日安排與需要預訂的項目（英文）" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "京都必去景點（2026）：寺院、時段與需要預訂的項目（英文）" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿（2026）：依路線與交通時間比較最佳住宿區域（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR 關西地區鐵路周遊券 2026：1–4日價格、地圖與是否划算" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "姬路城一日遊（2026）：門票 ¥2,500，以及從大阪與京都出發的交通時間（英文）" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "有馬溫泉一日遊（2026）：從大阪或神戶出發與溫泉費用（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一日遊、同一輛巴士，無須查閱巴士時刻表</h2>
            <p className={styles.ctaBannerDesc}>
              沙洲與舟屋之間搭巴士約 1 小時。參加一日遊，從京都或大阪出發只要預訂一次。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看天橋立一日遊 →
              </KlookLink>
              <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看伊根灣一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
