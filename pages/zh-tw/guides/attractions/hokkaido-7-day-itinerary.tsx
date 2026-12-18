import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  bieiFuranoLavenderDayTour,
  furanoBieiBluePondDayTour,
  hokkaidoSevenDayStayAreas,
  jozankeiHotSpringBusTrip,
  jrHokkaidoRailPass,
  klookEsim,
  lakeShikotsuIceFestivalHalfDayTour,
  newChitoseAirportTransfers,
  nisekoResortShuttleBus,
  noboribetsuToyaNisekoDayTour,
  noboribetsuToyaOtaruDayTour,
  otaruCanalCruiseSealCarving,
  otaruShakotanYoichiCoachTour,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoFuranoBieiLavenderBusTour,
  sapporoJozankeiBuddhaDayTour,
  sapporoSnowParkHalfDayTour,
  sapporoTvTowerMoiwaSetTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  asahiyamaBieiHighlightsTour,
  furanoBieiWinterIlluminationTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";

// Mirrors the English guide (pages/guides/attractions/hokkaido-7-day-itinerary.tsx) as of 6 November 2026,
// section for section. Every figure comes from that page; none was added for this edition.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hokkaido-7-day-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "北海道7天行程" }];

const OWN_ISO = "2026-11-01";
const OWN = dateLabel(OWN_ISO, LOCALE);

const SEASON_ISO = "2026-11-06";
const SEASON = dateLabel(SEASON_ISO, LOCALE);

const FESTIVAL_CHECKED = dateLabel("2026-10-30", LOCALE);
const JMA_CHECKED = dateLabel("2026-10-28", LOCALE);

// 2026-11-15 (C01): pass prices re-read on JR Hokkaido; festival dates re-read on snowfes.com/news/948.html.
// Snow-festival dates re-read on snowfes.com on 22 Nov 2026 (task-jtk-20261122-C01).
const SNOWFES_ISO = "2026-11-22";
const RECHECK_ISO = "2026-11-15";
const RECHECK = dateLabel(RECHECK_ISO, LOCALE);

const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
// Re-read 2 Dec 2026 (R04) on JR Hokkaido's price list and pass page: the summer Lavender Express is
// ¥5,440 on the price list (not half the model page's ¥12,560), and the winter return via Asahikawa is
// half JR Hokkaido's own ¥13,520 Sapporo–Furano return.
const R04_ISO = "2026-12-02";
const R04 = dateLabel(R04_ISO, LOCALE);
const ASAHIKAWA_OW = "¥5,440";
const FURANO_OW = "¥5,440";
const FURANO_LOCAL = "¥1,380";
const FURANO_WINTER = "¥6,760";
const FURANO_WINTER_RT = "¥13,520";
const TOTAL_SUMMER = "¥16,320";
const TOTAL_WINTER = "¥17,640";
const INLAND_WINTER = "¥13,580";
const INLAND_SUMMER = "¥12,260";
const R04_SNOWFES_URL = "https://www.snowfes.com/news/948.html";
const R04_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html";
const R04_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html";
const R04_AIRPORT_URL = "https://www.jrhokkaido.co.jp/global/english/travel/airport.html";
const R04_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html";
const R04_NISEKO_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const PASS_7 = "¥28,000";
const PASS_5 = "¥22,000";
const PASS_10 = "¥37,000";
const AREA_FURANO = "¥11,000";
const AREA_NOBORIBETSU = "¥10,000";
const ZOO_ADULT = "¥1,000";
const CRUISE_DAY = "¥1,800";
const SUBWAY_DAY_PASS = "¥830";
const DONICHIKA = "¥520";
const FEB_MAX = "0.4°C";
const FEB_MIN = "−6.2°C";
const FEB_SNOW = "116 公分";
const HND_FLIGHT = "1 小時 30 分鐘";

type Stop = {
  time: string;
  place: string;
    allow: string;
  getting: string;
  booking: string;
};

type Pick = { label: string; url: string };

type Day = {
  n: number;
  label: string;
  heading: string;
  intro: string;
  stops: Stop[];
  book: ReactNode;
  picks: Pick[];
  /** Under the day's buttons (11 Dec 2026: the Tenguyama line on Day 3). */
  after?: ReactNode;
};

const baseRows = [
  {
    base: "札幌站",
    nights: "6 晚中的 4 晚",
    why: "第 1、2、3、6 晚。這條路線的每一段鐵路都從札幌站出發：新千歲來的機場快速列車、往旭川的 Lilac 和 Kamui，以及夏季的富良野薰衣草特快，到大通只要搭一站地鐵，或走地下通道。這幾晚可以一次訂或分兩次訂，通常看價格決定。",
  },
  {
    base: "富良野",
    nights: "6 晚中的 2 晚",
    why: "第 4、5 晚。住在內陸，而不是每天從札幌往返的原因：從札幌當天去美瑛和富良野是十小時的巴士行程，而不論哪個季節，住在富良野的兩個早晨都是這趟旅程最美好的時段。",
  },
  {
    base: "小樽站（替換）",
    nights: "1 晚，取代札幌一晚",
    why: "如果想看夜晚的運河，把第 3 晚換到這裡，尤其是 2 月上旬小樽雪燈之路舉行時。回札幌 ¥800、約 33 分鐘，改住這裡，交通費幾乎不會增加。",
  },
  {
    base: "二世谷（僅適用滑雪行程）",
    nights: "2 晚，取代富良野",
    why: "只適合真正以滑雪為主的一週。機場巴士從新千歲直達二世谷，也能放雪具，所以這個版本抵達當天完全不經過札幌。",
  },
];

const seasonRows = [
  {
    day: "結論",
    winter: "札幌 4 晚＋富良野 2 晚不變；第 2 天札幌雪祭（2027 年 2/4–11，免費），第 3 天小樽雪燈之路（2/6–13）",
    summer: "同樣兩個住宿地點；第 4–5 天以 7 月富良野薰衣草和美瑛山丘為主",
  },
  {
    day: "第 1 天",
    winter: "搭機抵達後，搭機場快速列車到札幌，天黑後逛大通和薄野，12 月下午四點左右就天黑了",
    summer: "搭機抵達後，搭機場快速列車到札幌，在大通公園和夏季啤酒花園享受悠長的傍晚",
  },
  {
    day: "第 2 天",
    winter: "札幌：2 月上旬看雪祭會場，其他時間去定山溪溫泉半日，下午待室內",
    summer: "札幌：黃昏時的藻岩山、頭大佛和白色戀人公園，都更適合在路面沒有結冰的季節造訪",
  },
  {
    day: "第 3 天",
    winter: "小樽，待到天黑欣賞運河的煤氣燈；2027 年 2 月 6–13 日有小樽雪燈之路",
    summer: "小樽加余市蒸餾所，或只有夏天才值得開車去的積丹半島與神威岬",
  },
  {
    day: "第 4 天",
    winter: "在企鵝散步活動期間去旭川和旭山動物園，再搭普通列車到富良野",
    summer: "夏季時段的旭川和旭山動物園，再搭普通列車經美瑛到富良野",
  },
  {
    day: "第 5 天",
    winter: "冬季的美瑛與富良野：山丘覆蓋著白雪，不再是夏季一條條色彩分明的花田，在富良野滑雪場滑雪或玩雪半天",
    summer: "富田農場和美瑛山丘，薰衣草季讓這一天成為北海道預訂人數最多的一天",
  },
  {
    day: "第 6 天",
    winter: "薰衣草特快是夏季列車，所以搭普通列車到旭川再轉 Lilac 或 Kamui 回札幌，然後去雪上樂園半日，或 2027 年 1 月 30 日到 2 月 23 日的支笏湖冰濤祭",
    summer: "回札幌，再往南前往登別和洞爺湖的長途一日遊，或在市區悠閒度過最後一個下午",
  },
  {
    day: "第 7 天",
    winter: "札幌到新千歲離開，2 月航班常延誤，別訂當天第一班航班",
    summer: "札幌到新千歲離開，留時間逛機場，機場本身就值得一逛",
  },
];

const passRows = [
  {
    leg: "結論：7 天鐵路合計 vs 7 日北海道周遊券",
    fare: `${TOTAL_SUMMER}／${TOTAL_WINTER}`,
    note: `冬季版比 7 日北海道周遊券 ${PASS_7}（抵達前購買）少 ¥10,360，所以不買 7 日券；第 3 到第 6 天用 4 日札幌–富良野區域周遊券 ${AREA_FURANO}，這四天冬季票價合計 ¥15,180。`,
  },
  {
    leg: "新千歲機場 → 札幌（第 1 天）",
    fare: AIRPORT_FARE,
    note: "機場快速列車，依列車種類 36 到 43 分鐘。不用預訂；uシート指定席加 ¥1,000。",
  },
  {
    leg: "札幌 ↔ 小樽來回（第 3 天）",
    fare: "¥1,600",
    note: `單程 ${OTARU_FARE}，最快約 33 分鐘。路線上最便宜的一段。`,
  },
  {
    leg: "札幌 → 旭川，特急指定席（第 4 天）",
    fare: ASAHIKAWA_OW,
    note: "JR 北海道票價表，特急 Lilac／Kamui 全車指定席，1 小時 25 分鐘。",
  },
  {
    leg: "旭川 → 美瑛 → 富良野，普通列車（第 4 天）",
    fare: FURANO_LOCAL,
    note: `旭川到富良野的票價出自 JR 北海道 2026 年該線公告，公告也說旭川到富良野之間不能用 IC 卡，請買票。查核日：${SEASON}。`,
  },
  {
    leg: "富良野 → 札幌，富良野薰衣草特快指定席（第 6 天，夏季）",
    fare: FURANO_OW,
    note: `JR 北海道票價表（標示「僅夏季」）。兩小時直達，只在 JR 北海道公布的 6 到 9 月日期行駛；2027 年日期待公布。`,
  },
  {
    leg: "富良野 → 旭川 → 札幌，普通列車加 Lilac 或 Kamui（第 6 天，冬季）",
    fare: FURANO_WINTER,
    note: `JR 北海道周遊券頁面公布的經旭川札幌–富良野來回 ${FURANO_WINTER_RT} 的一半。這是 JR 北海道在薰衣草特快不行駛時建議的路線。請預留整個上午，並查好普通列車的銜接時刻。`,
  },
  {
    leg: "札幌 → 新千歲機場（第 7 天）",
    fare: AIRPORT_FARE,
    note: "反方向的機場快速列車。",
  },
  {
    leg: "合計，夏季版",
    fare: TOTAL_SUMMER,
    note: "上列所有路段，不含冬季回程。",
  },
  {
    leg: "合計，冬季版",
    fare: TOTAL_WINTER,
    note: "上列所有路段，不含薰衣草特快。兩種都低於 ¥18,000。",
  },
];

const days: Day[] = [
  {
    n: 1,
    label: "第 1 天",
    heading: "第 1 天：抵達北海道，新千歲機場到札幌 36 分鐘",
    intro:
      "北海道之旅從機場而不是車站開始，第 1 天只要把機場到札幌這一段安排好。新千歲到札幌的列車白天每小時六班，依列車種類 36 到 43 分鐘，¥1,230，因此不必預約接送，也不用事先取票。抵達前值得先決定兩件事：是否預訂座位（帶著行李也能坐著，不必站在車門旁），以及走出航廈時手機能不能上網。",
    stops: [
      {
        time: "抵達後",
        place: "辦理入境、領取行李、連上網路",
        allow: "45 分鐘到 1.5 小時",
        getting: "n/a",
        booking: "出發前設定好 eSIM，不必到櫃檯領取",
      },
      {
        time: "一小時內",
        place: "新千歲機場站 → 搭機場快速列車 到札幌",
        allow: "36–43 分鐘",
        getting: `JR，成人 ${AIRPORT_FARE}；09:00 到 16:00 每小時六班`,
        booking: "不用，除非想坐 uシート指定席，加 ¥1,000，無紙化購票 ¥800",
      },
      {
        time: "傍晚前",
        place: "在札幌站附近辦入住、放行李",
        allow: "45 分鐘",
        getting: "步行；選對住宿地點的話，大部分路段可走地下通道",
        booking: "要，6 晚中有 4 晚在這裡",
      },
      {
        time: "晚上",
        place: "大通公園、札幌電視塔展望台和薄野",
        allow: "2–3 小時",
        getting: "從札幌站一站地鐵，或步行約 10 分鐘",
        booking: "公園和街道不用；展望台現場買票",
      },
    ],
    book: (
      <>
網路、住宿，以及如果 2 月攜帶託運行李，建議預訂座位，不必帶著行李站在月台。電車不用預訂，這正是這趟抵達方便的地方；預約公路接送則是行李很大或飯店不在車站旁時的選擇，要在出發前決定。第 1 天還有一項與交通無關的安排：如果中午前抵達，新千歲直達小樽最快 73 分鐘，不用換車，抵達當天下午就能好好利用，請看<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">小樽一日遊攻略（英文）</Link>了解這如何改變一週。
</>
    ),
    picks: [
      { label: "新千歲接送 →", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
      { label: "查看 Klook eSIM →", url: klookFor(klookEsim.url, LOCALE) },
      { label: "查看 JR 北海道周遊券 →", url: klookFor(jrHokkaidoRailPass.url, LOCALE) },
      { label: "電視塔加藻岩山套票 →", url: klookFor(sapporoTvTowerMoiwaSetTicket.url, LOCALE) },
    ],
  },
  {
    n: 2,
    label: "第 2 天",
    heading: "第 2 天：札幌，以及離開市區的半天",
    intro:
      "札幌人口約兩百萬、街道呈棋盤狀，市區景點不足以排滿兩天，它最適合當住宿地點，最好的第 2 天是半天在市區、半天在近郊。若在 2 月上旬造訪，另外半天就留給雪祭：雪祭於 2027 年 2 月 4–11 日在三個免費會場舉行，晚上看點燈的大通雪雕是這份行程最划算的事。其他日子，往南不到一小時的定山溪，正好滿足 2 月札幌一日真正需要的安排：在行程中段留一段室內時間。",
    stops: [
      {
        time: "上午",
        place: "大通公園、北海道廳舊本廳舍和二條市場",
        allow: "2–3 小時",
        getting: "步行加一兩站地鐵",
        booking: "不用",
      },
      {
        time: "中午",
        place: "拉麵或湯咖哩午餐，然後去札幌啤酒博物館",
        allow: "2 小時",
        getting: "東豐線，或工廠循環巴士",
        booking: "博物館不用；試飲當天付費",
      },
      {
        time: "下午",
        place: "定山溪溫泉或頭大佛，或 2027 年 2 月 4–11 日去札幌雪祭 TSUDOME 會場",
        allow: "半天",
        getting: "定山溪鐵道巴士（定鐵巴士）或預訂的巴士；TSUDOME 會場搭東豐線到榮町再轉接駁車",
        booking: "導覽半日建議預訂；雪祭會場免費，不用訂",
      },
      {
        time: "晚上",
        place: "黃昏搭藻岩山纜車，或雪祭週看點燈的大通和薄野",
        allow: "2–3 小時",
        getting: "路面電車再轉纜車；或大通一站地鐵",
        booking: "纜車現場買；雪祭不需預訂",
      },
    ],
    book: (
      <>
只要那半天的行程。依執行委員會常見問題，雪祭三個會場全免費（「全会場無料です」，查核日：{FESTIVAL_CHECKED}），所以雪祭週的錢花在住宿和一日遊而不是門票，<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>有詳細說明。其他日期請看定山溪的商品：一款是含定鐵巴士票的溫泉行程，另一款把峽谷和安藤忠雄的頭大佛、白色戀人公園排在一起。市區內唯一值得購買的票券是交通局地鐵一日券：平日 {SUBWAY_DAY_PASS}，週末與國定假日 {DONICHIKA}，單區 ¥210，搭三四次就划算。
</>
    ),
    picks: [
      { label: "定山溪與頭大佛一日 →", url: klookFor(sapporoJozankeiBuddhaDayTour.url, LOCALE) },
      { label: "含巴士定山溪溫泉一日 →", url: klookFor(jozankeiHotSpringBusTrip.url, LOCALE) },
      { label: "電視塔加藻岩山套票 →", url: klookFor(sapporoTvTowerMoiwaSetTicket.url, LOCALE) },
      { label: "查看札幌飯店 →", url: klookFor(hokkaidoSevenDayStayAreas[0].url, LOCALE) },
      { label: "札幌雪上樂園半日 →", url: klookFor(sapporoSnowParkHalfDayTour.url, LOCALE) },
      { label: "查看 Klook eSIM →", url: klookFor(klookEsim.url, LOCALE) },
    ],
  },
  {
    n: 3,
    label: "第 3 天",
    heading: "第 3 天：小樽，是否順遊余市",
    intro:
      "這是一週中花費最少又好玩的一天：機場快速列車 單程 ¥800、約 33 分鐘。小樽是適合步行、不必一直排隊的港口城市。運河與煤氣燈約需半小時，堺町通的玻璃工房和舊銀行建築要一兩小時，壽司則是專程來的理由。這天有兩個決定：要不要待到天黑，因為運河要看的是煤氣燈點亮後的景色，而不是白天；以及要不要加余市的 Nikka 蒸餾所，這是當天唯一一段預訂巴士比自己搭電車更好的路段。",
    stops: [
      {
        time: "上午",
        place: "札幌 → 小樽，再步行到運河",
        allow: "電車 40 分鐘，運河 30–45 分鐘",
        getting: `JR 機場快速列車，成人 ${OTARU_FARE}；運河在車站下坡約 10 分鐘`,
        booking: "不用，閘門可刷 IC 卡",
      },
      {
        time: "中午",
        place: "堺町通、蒸氣鐘和玻璃工房，然後吃壽司午餐",
        allow: "2–3 小時",
        getting: "從運河步行",
        booking: "週末建議訂壽司吧台；其他不用",
      },
      {
        time: "下午",
        place: "余市蒸餾所、天狗山或小樽水族館",
        allow: "2–3 小時",
        getting: "JR 到余市再走 5 分鐘，但 Nikka 官網提醒列車班次很少；其他地方搭巴士或行程",
        booking: "Nikka 導覽要，免費但要求事先預約",
      },
      {
        time: "黃昏",
        place: `小樽運河夜間遊船，或 2027 年 2 月 6–13 日的小樽雪燈之路`,
        allow: "船上 40 分鐘，加上業者要求提前的 15 分鐘",
        getting: "在中央橋登船，從車站步行一小段即可",
        booking: `熱門日期建議預訂。成人白天 ${CRUISE_DAY}、夜間 ¥2,000，小學生 ¥500`,
      },
    ],
    book: (
      <>
不是電車，而是小樽以外的那半天。Nikka 的常見問題說蒸餾所導覽免費但要求事先預約，交通頁也提醒<em>「小樽站與余市站之間班次很少」</em>：列車班次少，又要配合固定的預約時間，這正是參加導覽行程能解決的問題，所以這裡把余市行程放在前面。蒸餾所 12 月 23 日到 1 月 7 日休館。運河遊船也值得先訂：業者票價成人白天 {CRUISE_DAY}、夜間 ¥2,000，40 分鐘，天候不佳會停航。<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出發小樽一日遊（英文）</Link>攻略有這天的完整版本，也說明為什麼值得住在這裡。
</>
    ),
    picks: [
      { label: "余市與小樽步行一日 →", url: klookFor(yoichiOtaruWalkingTour.url, LOCALE) },
      { label: "神威岬加余市巴士一日 →", url: klookFor(otaruShakotanYoichiCoachTour.url, LOCALE) },
      { label: "運河遊船加手作 →", url: klookFor(otaruCanalCruiseSealCarving.url, LOCALE) },
      { label: "小樽與雪上樂園一日 →", url: klookFor(otaruSnowParkDayTour.url, LOCALE) },
      { label: "札幌–富良野區域周遊券 →", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
    ],
    // jtk-20261211-04: GA4 placement act-1211-otaru.
    after: <OtaruTenguyamaLine locale={LOCALE} />,
  },
  {
    n: 4,
    label: "第 4 天",
    heading: "第 4 天：前往內陸，旭川與旭山動物園，再搭車到富良野",
    intro:
      "從這天起，行程離開市區，轉往內陸。札幌到旭川搭特急 Lilac 或 Kamui 1 小時 25 分鐘，幾乎所有人都是為了旭山動物園而來，它是北海道除札幌以外最多人造訪的地方。之後不返回札幌，而是搭普通列車往南，經美瑛前往富良野；住在富良野，第 5 天早上就能從容出發，不必一早搭巴士。有兩件事需要注意：動物園 12 月 30 日到 1 月 1 日休園；冬季 15:30 閉園，最後入園 15:00，比一般人預想的還早。",
    stops: [
      {
        time: "一早",
        place: "札幌 → 旭川",
        allow: "1 小時 25 分鐘",
        getting: `特急 Lilac 或 Kamui，全車指定席，依 JR 北海道票價表單程 ${ASAHIKAWA_OW}`,
        booking: "要，都是全車指定席列車",
      },
      {
        time: "上午至下午",
        place: "旭山動物園",
        allow: "3–4 小時",
        getting: "旭川站前的旭川電氣軌道巴士",
        booking: `不用。成人 ${ZOO_ADULT}，國中以下免費`,
      },
      {
        time: "下午時段",
        place: "回旭川，再搭普通列車往南",
        allow: "請查詢時刻表：JR 北海道只公布美瑛至富良野車程 40 分鐘，未列出旭川段的時間",
        getting: `JR 普通列車，旭川到富良野 ${FURANO_LOCAL}。這條線不能用 IC 卡`,
        booking: "不用",
      },
      {
        time: "晚上",
        place: "到富良野辦入住，在農場附近用餐",
        allow: "當天剩餘時間",
        getting: "從車站步行或短程計程車",
        booking: "要，兩晚，而且富良野的房間比札幌少得多",
      },
    ],
    book: (
      <>
依序預訂指定席和富良野的住宿。Lilac 和 Kamui 全車指定席，所以旭川這段要預訂，這也是決定周遊券的一段：這段、第 6 天富良野回程和小樽來回加起來，已超過 4 日札幌–富良野區域周遊券的價格。動物園現場 {ZOO_ADULT}（2027 年 4 月 29 日起 ¥1,400），不用預訂，重點是時間。旭山官方頁面（查核日：{SEASON}）：冬季期間 <strong>2026 年 11 月 11 日到 2027 年 4 月 7 日</strong>，<strong>10:30–15:30，最後入園 15:00</strong>，<strong>12 月 30 日到 1 月 1 日休園</strong>。冬天來的真正理由是企鵝散步，要有足夠的雪才能開始，動物園說約 12 月下旬到 3 月中旬，11:00 和 14:30，3 月只有 11:00。2026-27 開始日期待動物園官方社群公布。
</>
    ),
    picks: [
      { label: "札幌出發旭山動物園一日 →", url: klookFor(asahiyamaBieiHighlightsTour.url, LOCALE) },
      { label: "富良野與美瑛青池一日 →", url: klookFor(furanoBieiBluePondDayTour.url, LOCALE) },
      { label: "查看富良野飯店 →", url: klookFor(hokkaidoSevenDayStayAreas[2].url, LOCALE) },
      { label: "查看 JR 北海道周遊券 →", url: klookFor(jrHokkaidoRailPass.url, LOCALE) },
    ],
  },
  {
    n: 5,
    label: "第 5 天",
    heading: "第 5 天：美瑛與富良野，行程隨季節而定",
    intro:
      "七天中，這一天在 2 月和 7 月完全不同，也是內陸住兩晚的理由。夏天是四季彩之丘色彩分明的條狀花田、富田農場的薰衣草和白金青池，這一天以自然風光為主，也是 7 月來北海道的理由。冬天同樣的山丘覆蓋白雪，更加安靜空曠，實際比想像中更好，山谷盡頭還有富良野滑雪場。無論哪個季節，安排重點都相同：這一帶以自駕為主，巴士班次很少，住在富良野才能從容安排早上的行程，而不是在巴士行程中途才抵達。",
    stops: [
      {
        time: "上午",
        place: "富田農場和富良野花田（夏季），或富良野滑雪場（冬季）",
        allow: "2–3 小時",
        getting: "夏季搭普通列車到中富良野，冬季搭度假村接駁車",
        booking: "農場不用；雪票和租借要",
      },
      {
        time: "中午",
        place: "富良野蛋包咖哩或農場餐廳午餐",
        allow: "1 小時",
        getting: "步行",
        booking: "不用",
      },
      {
        time: "下午",
        place: "美瑛：四季彩之丘、拼布山丘、白金青池",
        allow: "3–4 小時",
        getting: "普通列車到美瑛再搭路線巴士、觀光巴士、包車計程車或事先預訂的巴士",
        booking: "強烈建議事先預訂交通，這是整條路線中大眾運輸最不方便的一段",
      },
      {
        time: "晚上",
        place: "回到富良野，冬季夜空十分漆黑",
        allow: "當天剩餘時間",
        getting: "搭普通列車，或由一日遊送回",
        booking: "不用",
      },
    ],
    book: (
      <>
在美瑛當地如何移動，是這份行程中唯一真正棘手的交通問題。富田農場公布時間 9:30 到 16:30，並寫明「營業時間外不可入場」（查核日：{OWN}）；農場本身不是問題，真正的困難在於沒有車時如何往返農場、山丘和青池。可行的三個選擇是觀光巴士、包車計程車，或全部走完但放棄清晨光線的札幌出發導覽一日遊。如果在薰衣草季，請提早訂好交通：這是北海道最多人預訂的一天，各行程商品的差異主要在以下幾點：是否包含青池、富田農場，以及午餐是否含在價格內。這裡不寫花期，因為富田農場官網頁面沒有寫。
</>
    ),
    picks: [
      { label: "富良野與美瑛冬季一日 →", url: klookFor(furanoBieiWinterIlluminationTour.url, LOCALE) },
      { label: "美瑛與富良野薰衣草一日（夏季）→", url: klookFor(bieiFuranoLavenderDayTour.url, LOCALE) },
      { label: "富良野、青池與四季彩之丘 →", url: klookFor(furanoBieiBluePondDayTour.url, LOCALE) },
      { label: "富良野與美瑛跟團巴士（夏季）→", url: klookFor(sapporoFuranoBieiLavenderBusTour.url, LOCALE) },
      { label: "查看富良野飯店 →", url: klookFor(hokkaidoSevenDayStayAreas[2].url, LOCALE) },
      { label: "札幌–富良野區域周遊券 →", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
    ],
  },
  {
    n: 6,
    label: "第 6 天",
    heading: "第 6 天：返回札幌，安排最後一項主要行程",
    intro:
      "怎麼回去要看季節。夏季富良野薰衣草特快兩小時直達札幌，第 6 天早上抵達札幌後，仍有一整天可安排。這班列車只在特定季節行駛，所以 12 月到 2 月要搭普通列車到旭川再轉 Lilac 或 Kamui，整個上午就過去了。下午怎麼安排也看季節。冬天最好留在札幌附近：雪上樂園半日，或 2027 年 1 月 30 日到 2 月 23 日的支笏湖冰濤祭，16:30 起點燈，有半日導覽和單純巴士座位兩種商品。夏天則是往南去登別和洞爺湖的長途一日遊，溫泉谷加火山口湖，這一天搭巴士的時間很長，但這是不增加第二個住宿地點就能看到兩者的唯一方式。",
    stops: [
      {
        time: "上午",
        place: "富良野 → 札幌：夏季搭薰衣草特快，冬季搭普通列車再轉乘 Lilac 或 Kamui",
        allow: "2 小時",
        getting: `夏季：特急指定席，依 JR 北海道票價表單程 ${FURANO_OW}。冬季：經旭川 ${FURANO_WINTER}`,
        booking: "要",
      },
      {
        time: "下午",
        place: "滑雪或玩雪行程（冬季），或登別與洞爺湖（夏季）",
        allow: "半天到一整天",
        getting: "札幌的度假村接駁車，或跟團巴士",
        booking: "要，兩者都是有固定上車點的預訂班次",
      },
      {
        time: "晚上",
        place: "在薄野吃最後一頓晚餐，或 2 月看夜間點燈的支笏湖冰濤祭",
        allow: "2–3 小時",
        getting: "一站地鐵；或到湖邊的來回巴士座位",
        booking: "薄野不用；湖邊巴士要",
      },
      {
        time: "深夜",
        place: "整理行李，確認明天的班機",
        allow: "1 小時",
        getting: "n/a",
        booking: "n/a",
      },
    ],
    book: (
      <>
當天下午選擇的行程，以及夏季回程的薰衣草特快座位。想改成滑雪的話，<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷滑雪攻略</Link>介紹札幌出發當天來回的雪票加巴士方案。2027 年 1 月 30 日到 2 月 23 日，支笏湖冰濤祭是值得知道的替代選擇，參加下方的半日遊是最簡單的前往方式。無論預訂哪項行程，都請確認取消條款。北海道下雪時，最先受影響的就是這一天：不會關閉免費的雪祭會場，但會封閉出城的道路。
</>
    ),
    picks: [
      { label: "登別、洞爺湖與小樽一日 →", url: klookFor(noboribetsuToyaOtaruDayTour.url, LOCALE) },
      { label: "支笏湖冰濤祭 →", url: klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE) },
      { label: "札幌雪上樂園半日 →", url: klookFor(sapporoSnowParkHalfDayTour.url, LOCALE) },
      { label: "登別、洞爺湖與二世谷一日 →", url: klookFor(noboribetsuToyaNisekoDayTour.url, LOCALE) },
      { label: "札幌–富良野區域周遊券 →", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
    ],
  },
  {
    n: 7,
    label: "第 7 天",
    heading: "第 7 天：前往新千歲，以及一件別做的事",
    intro:
      "離開北海道當天最需要留意的是天氣。機場快速列車 36 到 43 分鐘、¥1,230，白天每小時六班，這段本身很簡單，但 2 月新千歲周邊的道路與航班，是這趟旅程最容易受天氣影響的部分，這正是不要訂第一班的理由。另外，新千歲是很值得早到的機場：國內線航廈內設有商店街、電影院和溫泉，多留一小時不會浪費。",
    stops: [
      {
        time: "上午",
        place: "在札幌站和大通一帶做最後的購物",
        allow: "1–2 小時",
        getting: "步行，走地下",
        booking: "不用",
      },
      {
        time: "起飛前三小時",
        place: "札幌 → 新千歲機場",
        allow: "36–43 分鐘，另加緩衝時間",
        getting: `機場快速列車，成人 ${AIRPORT_FARE}；uシート指定席加 ¥1,000`,
        booking: "不用，但有托運行李建議訂座",
      },
      {
        time: "在機場",
        place: "國內線航廈購物樓層和美食街",
        allow: "1–2 小時",
        getting: "從航廈下方的車站步行",
        booking: "不用",
      },
      {
        time: "出發",
        place: "飛往東京、大阪或下一站",
        allow: `依 JAL 的數字到羽田 ${HND_FLIGHT}`,
        getting: "n/a",
        booking: "應已訂好機票，但冬季不要訂當天第一班航班",
      },
    ],
    book: (
      <>
沒有新東西要買，這正是安排得當的最後一天。有兩件事需要確認，而不是購買。第一，eSIM 或上網方案在離開當天要還能用，2 月的航班異動通知會傳到手機，而不是在櫃檯公告；北海道和東京用的是同樣的全國電信網路，天數與價格的選法見<Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦</Link>。第二，如果在東京或大阪轉機，北海道這段要留比新幹線更多的緩衝：依 JAL 國內航線資料，羽田到札幌 {HND_FLIGHT}、每天十六班，錯過早班機還能改搭後續航班，錯過國際線轉機就不行了。
</>
    ),
    picks: [
      { label: "新千歲接送 →", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
      { label: "查看 Klook eSIM →", url: klookFor(klookEsim.url, LOCALE) },
    ],
  },
];

const hokkaidoSameTrip: KlookTripPrepItem[] = [
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "2 月的行程要隨時掌握異動通知：列車延誤、道路封閉和航班異動的通知都會先傳到手機，旭川和富良野路段更需要查看即時列車時刻。",
  },
  {
    label: "新千歲機場接送（包車與共乘）",
    ctaLabel: "查看新千歲接送 →",
    url: klookFor(newChitoseAirportTransfers.url, LOCALE),
    why: `${AIRPORT_FARE} 的機場快速列車（Rapid Airport）適合多數抵達的旅客。預約接送適合班機較晚抵達、飯店不在車站旁，或攜帶滑雪裝備的團體。`,
  },
  {
    label: "北海道札幌–富良野區域周遊券（4 天）",
    ctaLabel: "查看區域周遊券 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: `這條路線划算的周遊券：依 JR 北海道頁面連續 4 天 ${AREA_FURANO}，用在第 3 到第 6 天。`,
  },
  {
    label: "札幌站周邊飯店",
    ctaLabel: "在 Klook 查看札幌飯店 →",
    url: klookFor(hokkaidoSevenDayStayAreas[0].url, LOCALE),
    why: "6 晚中有 4 晚在這裡，這趟行程的每段鐵路都從札幌站出發。",
  },
];

const faqBase = [
  {
    q: "北海道玩 7 天夠嗎？",
    a: `足以遊遍半個北海道。7 天 6 晚可以不趕地走完札幌、小樽、旭川、美瑛和富良野，也就是本頁的路線：札幌四晚、富良野兩晚。7 天無法遊遍整個北海道。北海道大約和奧地利一樣大，東部的知床、釧路、阿寒湖在旭川之外還要四五小時，南部的函館又是另一個方向。七天行程想再加其中之一，整個星期幾乎都花在搭火車上。規劃原則是每個住宿地點住兩到三晚：兩個住宿地點能好好看西部，三個會很趕，四個就變成一路趕交通，而不是度假了。`,
  },
  {
    q: "7 天值得買北海道周遊券嗎？",
    a: `這條路線不值得，以下列出計算方式。JR 北海道官方價（查核日：${R04}）：北海道周遊券連續 5 天 ${PASS_5}、7 天 ${PASS_7}、10 天 ${PASS_10}（抵達前購買），車站購買貴 ¥1,000，沒有非連續使用的版本。看路段：機場單程 ${AIRPORT_FARE}。小樽來回 ¥1,600。札幌到旭川指定席單程 ${ASAHIKAWA_OW}。旭川到富良野普通列車 ${FURANO_LOCAL}。富良野回札幌夏季薰衣草特快 ${FURANO_OW}；冬季搭普通列車加 Lilac 或 Kamui ${FURANO_WINTER}（JR 北海道公布的經旭川來回 ${FURANO_WINTER_RT} 的一半）。合計夏季 ${TOTAL_SUMMER}、冬季 ${TOTAL_WINTER}，都低於 ¥18,000。和 ${PASS_7} 相比，買 7 日券會多花約 ¥10,000。划算的是 4 日札幌–富良野區域周遊券 ${AREA_FURANO}：光是第 4 天和第 6 天冬季就要 ${INLAND_WINTER}（夏季 ${INLAND_SUMMER}），還涵蓋新千歲、札幌、小樽和美瑛，用在第 3 到第 6 天，再加上小樽來回就划算。札幌–登別區域周遊券 ${AREA_NOBORIBETSU} 則適用於往南而不是往內陸的路線。2026 年 10 月 1 日調漲後 7 日 ¥53,000 的全國版 JR Pass，只玩北海道完全不適用。`,
  },
  {
    q: "北海道7天行程住哪裡好？",
    a: `7 天兩個住宿地點：札幌四晚、富良野兩晚。住札幌站是為了交通順暢，而不是為了景色：新千歲來的機場快速列車、往旭川的 Lilac 和 Kamui，以及夏季的薰衣草特快都從札幌站出發，到大通只要搭一站地鐵，或走地下通道，在平均最高溫 ${FEB_MAX} 的月份這比什麼都重要。第 4、5 晚的富良野常被跳過，但不該跳過：從札幌當天去美瑛和富良野是十小時巴士，住在富良野的兩個早晨則是這趟旅程最美好的時段。有兩個值得的替換：想看點燈的運河，把第 3 晚換到小樽，尤其是 2 月上旬小樽雪燈之路期間，${OTARU_FARE}、約 33 分鐘回札幌，交通費幾乎不會增加。如果這一週以滑雪為主，把富良野換成二世谷，因為機場巴士從新千歲直達，也能放雪具。`,
  },
  {
    q: "北海道冬季 7 天行程怎麼安排？可以排入札幌雪祭嗎？",
    a: `可以：冬季版同樣住札幌 4 晚、富良野 2 晚，把札幌雪祭排在第 2 天，2027 年雪祭是 2 月 4–11 日（官網 snowfes.com，查核日 ${SNOWFES_ISO}）。至於什麼時候去最好，有兩種合理的安排，是兩種截然不同的旅行。2 月是冬季版，有固定日期：依執行委員會公告，札幌雪祭 2027 年 2 月 4 到 11 日在三個免費會場舉行（查核日：${FESTIVAL_CHECKED}）；依小樽觀光協會頁面，小樽雪燈之路 2027 年 2 月 6 到 13 日（查核日：${OWN}）；旭山動物園的企鵝散步需要雪道，開始日期由動物園官方社群公布。代價是天氣：依日本氣象廳 1991–2020 年札幌平年值，2 月平均最高 ${FEB_MAX}、最低 ${FEB_MIN}、降雪 ${FEB_SNOW}（查核日：${JMA_CHECKED}）。7 月是夏季版，完全相反：富良野薰衣草、美瑛山丘、日照時間長的白天；日本其他地區悶熱時，北海道相對涼爽舒適。兩者之間，5 月有晚開的櫻花和積丹海岸，9 月下旬到 10 月有大雪山紅葉。需要審慎考慮的是 11 月，換季時景點會休館，旭山動物園也在 11 月 4 到 10 日休園；還有滿地泥濘的 4 月。`,
  },
  {
    q: "北海道7天行程交通費要多少？",
    a: `上述路線的鐵路票價每人低於 ¥18,000，多數人不是高估，就是低估這筆交通費。依 JR 北海道數字分項（查核日：${R04}）：新千歲進札幌 ${AIRPORT_FARE}、小樽來回 ¥1,600、往旭川特急指定席 ${ASAHIKAWA_OW}、旭川到富良野普通列車 ${FURANO_LOCAL}、回程夏季薰衣草特快 ${FURANO_OW} 或冬季經旭川 ${FURANO_WINTER}、回機場 ${AIRPORT_FARE}，合計夏季 ${TOTAL_SUMMER}、冬季 ${TOTAL_WINTER}。札幌市內地鐵單區 ¥210，交通局一日券平日 ${SUBWAY_DAY_PASS}、週末與國定假日 ${DONICHIKA}，搭三四次就划算。以上金額未包含、卻真正左右預算的項目是：來回機票、六晚住宿，以及大眾運輸確實不便的美瑛和余市導覽行程。這三項最值得比較，而且都依日期而定，所以本頁都不標價。`,
  },
];

// 22 Nov 2026 (task-jtk-20261122-C01): "7天6夜" and the three stops lead the title; the GSC query
// 北海道7天行程 stays verbatim at the start (check-i18n term). Snow-festival dates re-read on snowfes.com.
// R04 (2 Dec 2026): first five go to FAQPage (winter route, car, pass, Snow Festival 2027, 7 days enough).
const faqItems = [
  {
    q: "北海道7天行程冬季怎麼排？",
    a: `兩個住宿地點、六晚：札幌四晚、富良野兩晚。第 1 天新千歲到札幌（${AIRPORT_FARE}，33–43 分鐘），第 2 天札幌和雪祭或定山溪，第 3 天小樽（${OTARU_FARE}，約 33 分鐘），第 4 天到旭川看旭山動物園（1 小時 25 分鐘，${ASAHIKAWA_OW}）再搭普通列車去富良野，第 5 天雪中的美瑛和富良野，第 6 天經旭川回札幌（${FURANO_WINTER}），玩雪上樂園或支笏湖冰濤祭，第 7 天離開。依 JR 北海道官方票價（查核日：${R04}），冬季鐵路合計每人 ${TOTAL_WINTER}。冬季薰衣草特快停駛，旭山動物園 15:30 閉園（15:00 停止入園），12 月 30 日到 1 月 1 日休園。`,
  },
  {
    q: "冬天去北海道 7 天需要自駕嗎？",
    a: `不需要。這條路線每次換住宿都搭 JR：札幌到小樽 ${OTARU_FARE}，札幌到旭川搭全車指定席的 Lilac 或 Kamui 1 小時 25 分鐘，旭川到富良野普通列車 ${FURANO_LOCAL}，札幌市內搭地鐵。唯一有車會方便的是美瑛，山丘和青池散布在農田中、巴士少，參加冬季一日遊就能解決。北海道冬季道路有積雪和結冰，12 月札幌下午 4 點左右日落，第一次來不自駕損失不大。去二世谷可搭中央巴士滑雪巴士，札幌出發單程 ¥6,000，2026 年 12 月 12 日到 2027 年 3 月 21 日行駛。`,
  },
  faqBase[1],
  {
    q: "2027 札幌雪祭是什麼時候？7 天行程怎麼安排？",
    a: `2027 年 2 月 4 日（週四）到 11 日（週四，國定假日），以雪祭執行委員會公告為準（查核日：${R04}），會場為大通公園西 1–11 丁目、Tsudome 和薄野，全部免費。把第 1 天晚上和第 2 天排在雪祭，第 3 天在 2 月 6–13 日去小樽看雪燈之路，城市部分就能同時遇上兩個活動。先訂札幌飯店：日期自 2026 年 7 月就已公布，這是整趟旅行最沒有替代方案的部分。`,
  },
  ...[faqBase[0], ...faqBase.slice(2)],
];

/** R04: travel times between the cities, operator figures; first row is the answer. */
const moveRows = [
  { leg: "結論：冬季全程搭 JR", how: "機場快速 Airport、Lilac／Kamui、富良野線普通列車", time: "單趟最長 1 小時 25 分鐘（另加往富良野的普通列車）", fare: `合計 ${TOTAL_WINTER}` },
  { leg: "新千歲機場 → 札幌", how: "JR 快速 Airport（自由座，可刷 IC 卡）", time: "33–43 分鐘；9:00–16:00 每小時 6 班", fare: AIRPORT_FARE },
  { leg: "新千歲機場 → 小樽", how: "JR 快速 Airport 直達", time: "最快 73 分鐘", fare: "¥2,040" },
  { leg: "札幌 → 小樽", how: "JR 快速 Airport／普通列車", time: "約 33–35 分鐘", fare: OTARU_FARE },
  { leg: "札幌 → 旭川", how: "特急 Lilac／Kamui（全車指定席）", time: "1 小時 25 分鐘", fare: ASAHIKAWA_OW },
  { leg: "旭川站 → 旭山動物園", how: "路線巴士（JR 周遊券不含）", time: "40 分鐘", fare: "巴士車資，上車支付" },
  { leg: "旭川 → 美瑛／富良野", how: "JR 普通列車（不能用 IC 卡）", time: "富良野–美瑛 40 分鐘；請查時刻表", fare: `¥680／${FURANO_LOCAL}` },
  { leg: "札幌 → 富良野（夏季）", how: "富良野薰衣草特快（僅夏季）", time: "2 小時", fare: FURANO_OW },
  { leg: "札幌 ↔ 富良野（冬季）", how: "經旭川，Lilac／Kamui＋普通列車", time: "單程約一個上午", fare: `${FURANO_WINTER}（來回 ${FURANO_WINTER_RT}）` },
  { leg: "札幌 → 二世谷（比羅夫）", how: "中央巴士滑雪巴士，需預約", time: "7:50 → 10:56（約 3 小時）", fare: "¥6,000（來回 ¥10,000）" },
  { leg: "札幌 → 登別", how: "特急 Suzuran", time: "1 小時 20 分鐘", fare: "¥4,890" },
];

const TITLE = "北海道7天行程 2026–27冬季：札幌・小樽・旭山動物園";
const DESC =
  "北海道7天行程冬季版：札幌4晚、富良野2晚，含小樽與旭山動物園，附 JR 城市間車程表，冬季鐵路合計 ¥17,640，雪祭 2027 年 2 月 4–11 日。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function Hokkaido7DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <p className={styles.eyebrow}>
更新於 {monthLabel(updated.iso, LOCALE)}
</p>
          <h1 className={styles.heroTitle}>
北海道7天行程 2026–27冬季： <br />札幌・小樽・旭山動物園・富良野
</h1>
          <p className={styles.heroSubtitle}>
6 晚分住兩個地點，並附每日行程表，加上根據 JR 北海道票價計算的周遊券費用，以及 2 月和 7 月版本對照。
</p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "每天一張表", "業者票價，附查核日期", "冬季與夏季版本"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
                <Disclosure />

        {/* Answer first (C01, 22 Nov 2026): the opening paragraph, ahead of the booking box. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
<strong>北海道 7 天行程共 7 天 6 晚，只住兩個地方：札幌 4 晚、富良野 2 晚</strong>，路線為札幌 → 小樽（JR {OTARU_FARE}、約 33 分鐘）→ 旭川（特急 1 小時 25 分鐘）→ 美瑛・富良野 → 札幌。全程搭乘火車，每人鐵路交通費<strong>低於 ¥18,000</strong>，所以 4 日札幌–富良野區域周遊券 {AREA_FURANO} 比 7 日北海道周遊券 {PASS_7} 划算。冬季鐵路合計每人 <strong>{TOTAL_WINTER}</strong>（JR 北海道官方票價，查核日 {R04}）。冬天有三點不同：薰衣草特快停駛，第 6 天經旭川回札幌（{FURANO_WINTER}）；旭山動物園 15:30 閉園；第 2 天排在 <strong>2027 年 2 月 4–11 日</strong>的札幌雪祭（三會場免費，<a href={R04_SNOWFES_URL} target="_blank" rel="noopener noreferrer">snowfes.com</a>），小樽雪燈之路 2 月 6–13 日。只玩 5 天不去富良野見<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道 5 天冬季行程（英文）</Link>；同一間飯店住 3 天見<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 天行程（英文）</Link>。
</p>
        </section>

        <WinterBookingTop
          heading={"北海道 7 天行程有哪些一日遊需要預訂？"}
          checkedIso={SEASON_ISO}
          deadline={
            <>
如果行程恰逢 2027 年 2 月 4–11 日的札幌雪祭或 2 月 6–13 日的小樽雪燈之路，請先訂住宿。一日遊在 12 月 31 日前訂好，Nikka 余市蒸餾所則須等參觀日前四週開放預約後再訂。
</>
          }
          tours={[
            {
              title: "富良野與美瑛冬季一日遊，含點燈景點",
              url: klookFor(furanoBieiWinterIlluminationTour.url, LOCALE),
              price: null,
              duration: "約 10 小時",
              departs: "札幌",
            },
            {
              title: "札幌出發旭山動物園、美瑛青池與精靈露台一日遊",
              url: klookFor(asahiyamaBieiHighlightsTour.url, LOCALE),
              price: "約 US$55 起",
              duration: "一整天",
              departs: "札幌",
            },
            {
              title: "札幌出發余市與小樽步行一日遊",
              url: klookFor(yoichiOtaruWalkingTour.url, LOCALE),
              price: null,
              duration: "見商品頁",
              departs: "札幌",
            },
          ]}
        />

                <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>
快速解答
</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
路線
</p>
                <p className={styles.verdictStatValue}>
札幌 · 小樽 · 旭川 · 美瑛 · 富良野
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
住宿地點
</p>
                <p className={styles.verdictStatValue}>
札幌 4 晚、富良野 2 晚
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
全程鐵路交通費
</p>
                <p className={styles.verdictStatValue}>
每人低於 ¥18,000
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
需要買 7 日北海道周遊券嗎？
</p>
                <p className={styles.verdictStatValue}>
不用，4 日區域周遊券更划算
</p>
              </div>
            </div>
                        <p className={styles.verdictText}>
<strong>北海道 7 天行程建議安排 7 天 6 晚，只住兩個地方：札幌 4 晚、富良野 2 晚</strong>，路線是<strong>札幌 → 小樽（JR {OTARU_FARE}、約 33 分鐘）→ 旭川（特急 1 小時 25 分鐘）→ 美瑛・富良野 → 札幌</strong>，全程搭火車、不用開車。這條路線的鐵路交通費每人<strong>低於 ¥18,000</strong>，所以 4 日<strong>札幌–富良野區域周遊券 {AREA_FURANO}</strong> 比 {PASS_7} 的 7 日北海道周遊券划算（周遊券價格 {RECHECK} 再次查核）。冬季版把第 2 天排在 <strong>2027 年 2 月 4–11 日</strong>的<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭 2027</Link>（三會場免費），夏季版則以 7 月富良野薰衣草為主。各段距離都不遠，全程都能搭火車移動，依 JR 北海道數字：新千歲到札幌 <strong>{AIRPORT_FARE}</strong>、<strong>36 到 43 分鐘</strong>；札幌到小樽 <strong>{OTARU_FARE}</strong>、<strong>約 33 分鐘</strong>；札幌到旭川搭乘 Lilac 或 Kamui 特急的指定席 <strong>1 小時 25 分鐘</strong>；富良野回札幌夏季搭薰衣草特快<strong>兩小時</strong>，冬季搭普通列車加 Lilac 或 Kamui。唯一不方便靠大眾運輸遊覽的是<strong>美瑛</strong>；<strong>富良野</strong>在 <strong>2 月</strong>和 <strong>7 月</strong>是完全不同的景色。票價與周遊券價格查核日：{OWN}。
</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(hokkaidoSevenDayStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
查看札幌飯店 →
</KlookLink>
              <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
查看 JR 北海道周遊券 →
</KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label={"同一趟旅程要訂的"}
          heading={"北海道一週行程還要預訂什麼"}
          intro={"除了 7 天行程，還要準備三件事：用來接收天氣及班次異動通知的行動網路、機場交通，以及這條路線划算的鐵路周遊券。Klook 價格依日期而變，請打開商品頁查看出發日期的價格。"}
          items={hokkaidoSameTrip}
        />

        <EsimCtaTop />

        {/* R04 (2 Dec 2026): travel times between the cities, answer row first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>城市之間怎麼移動</span>
          <h2 className={styles.sectionTitle}>札幌、小樽、旭川、富良野之間搭車要多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>這一週搭一趟車最長 1 小時 25 分鐘</strong>，冬季全程 JR 票價 {TOTAL_WINTER}。札幌到小樽約 33 分鐘、{OTARU_FARE}；札幌到旭川 1 小時 25 分鐘、{ASAHIKAWA_OW}。只有去二世谷是巴士比火車方便。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段","方式","時間","成人單程票價"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {moveRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.how}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
最後查核：2026-12-02 — 票價見 <a href={R04_FARE_URL} target="_blank" rel="noopener noreferrer">JR 北海道票價表</a>，經旭川來回票價見 <a href={R04_PASS_URL} target="_blank" rel="noopener noreferrer">JR 北海道周遊券頁面</a>，機場時間見 <a href={R04_AIRPORT_URL} target="_blank" rel="noopener noreferrer">JR 北海道機場頁面</a>，旭川、動物園巴士和登別時間見 <a href={R04_MODEL_URL} target="_blank" rel="noopener noreferrer">JR 北海道冬季範例路線</a>，二世谷滑雪巴士見 <a href={R04_NISEKO_URL} target="_blank" rel="noopener noreferrer">niseko.ne.jp</a>。JR 北海道英文頁面沒有札幌–俱知安票價，也沒有公布旭川–富良野所需時間，因此不寫。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
<strong>北海道周遊券划算嗎？</strong>這條 7 天路線不划算：7 日券 {PASS_7}，實際票價 {TOTAL_WINTER}。完整計算見下方周遊券表和<Link href="/zh-tw/guides/transport/hokkaido-rail-pass">北海道周遊券攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoFuranoAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
札幌–富良野區域周遊券 →
</KlookLink>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
新千歲機場接送 →
</KlookLink>
            <KlookLink href={klookFor(nisekoResortShuttleBus.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
二世谷度假村巴士 →
</KlookLink>
          </div>
        </section>

        {/* R04: the winter car question. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>自駕還是搭火車</span>
          <h2 className={styles.sectionTitle}>冬天在北海道玩 7 天需要自駕嗎？</h2>
          <p className={styles.bodyText}>
<strong>不需要，這條路線每段都能搭 JR 或預約巴士。</strong>唯一有車會方便的是第 5 天的美瑛：山丘和青池散布在農田間，巴士班次少，參加札幌或富良野出發的冬季一日遊即可。1、2 月自駕要面對積雪、結冰和下午 4 點左右天黑，第一次冬天來北海道，搭火車加一兩個一日遊比較穩妥。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(furanoBieiWinterIlluminationTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
富良野與美瑛冬季一日遊 →
</KlookLink>
            <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
旭山動物園與美瑛一日遊 →
</KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看 Klook eSIM →
</KlookLink>
          </div>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
一週的架構
</span>
          <h2 className={styles.sectionTitle}>
北海道 7 天住哪裡好？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>住宿只安排兩個地點，而不是四個。</strong>規劃北海道一週行程最常見的錯誤，是像本州旅行那樣每住兩晚就換飯店，在這麼大的島上，等於整個星期幾乎都花在搭火車上。札幌住四晚、富良野住兩晚，就能從容走完以下行程，唯一值得考慮的調整是表中兩個替換方案。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["住宿地點", "晚數", "為什麼住這裡"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {baseRows.map((row) => (
                    <tr key={row.base}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.base}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.nights}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
冬季或夏季
</span>
          <h2 className={styles.sectionTitle}>
北海道冬季 7 天行程怎麼安排？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>冬季 7 天行程同樣住札幌 4 晚、富良野 2 晚，把第 2 天排在 2027 年 2 月 4–11 日的札幌雪祭，第 3 天小樽配 2 月 6–13 日的小樽雪燈之路；富良野回札幌因薰衣草特快冬季停駛，改搭普通列車到旭川再轉 Lilac 或 Kamui。</strong>下表左欄是冬季版、右欄是 7 月夏季版。</p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>2 月和 7 月，是兩種截然不同的旅行。</strong>一週的架構相同，但七天中有四天內容不同，所以分開列出。2 月有固定的活動日期可安排：<strong>札幌雪祭 2027 年 2 月 4 到 11 日</strong>、<strong>小樽雪燈之路 2027 年 2 月 6 到 13 日</strong>；代價是依日本氣象廳 1991–2020 年札幌平年值，平均最高 <strong>{FEB_MAX}</strong>、月降雪量 <strong>{FEB_SNOW}</strong>。7 月有富良野薰衣草和日照時間長的白天；日本其他地區悶熱時，北海道相對涼爽舒適。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["日期", "冬季版（12–3 月）", "夏季版（6–8 月）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.winter}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.summer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
雪祭日期出自執行委員會公告，於 {FESTIVAL_CHECKED} 為<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>札幌雪祭攻略</Link>查核；小樽雪燈之路日期出自小樽觀光協會 2027 年頁面（查核日：{OWN}），頁面寫明日期，並表示詳情確定後公布。氣溫與降雪平年值出自日本氣象廳（查核日：{JMA_CHECKED}）。需要審慎考慮的是 11 月（景點換季休館，旭山動物園 11 月 4 到 10 日也休園）和 4 月。
</p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最後查核日期：{SNOWFES_ISO}</strong>（札幌雪祭日期）· 官方：<a href="https://www.snowfes.com/" target="_blank" rel="noopener" style={{ color: "var(--text)" }}>snowfes.com</a>
          </p>
        </section>

        {/* R04: fitting the February 2027 dates into the week. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>2027 札幌雪祭</span>
          <h2 className={styles.sectionTitle}>2027 札幌雪祭是哪幾天？7 天行程怎麼排？</h2>
          <p className={styles.bodyText}>
<strong>2027 年 2 月 4 日（週四）到 11 日（週四，國定假日）</strong>，會場為大通公園西 1–11 丁目、Tsudome 和薄野，全部免費（<a href={R04_SNOWFES_URL} target="_blank" rel="noopener noreferrer">snowfes.com</a>，最後查核：2026-12-02）。2 月 4 到 9 日之間抵達，第 1、2 天就在雪祭期間，第 3 天去小樽正好遇上雪燈之路（2027 年 2 月 6–13 日），第 4 天再進內陸。雪祭夜遊見<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>，其他冬季一日遊見<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours">北海道冬季一日遊</Link>。第 4 天旭川的動物園請看<Link href="/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">旭山動物園一日遊</Link>（成人 ¥1,000，冬季開放時間 10:30–15:30）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(hokkaidoSevenDayStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看札幌飯店 →
</KlookLink>
            <KlookLink href={klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
支笏湖冰濤祭 →
</KlookLink>
          </div>
        </section>

        {/* Same-day bookings for the winter version (Nov 16 Act). */}
        <WinterSkiSameDayCards page="hokkaido7" />

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
周遊券算法
</span>
          <h2 className={styles.sectionTitle}>
7 天值得買北海道周遊券嗎？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>這條路線不適合買 7 日周遊券，4 日區域周遊券更划算。</strong>這是本頁最實用的一組數字，因此列出完整計算方式，不只給結論。下列票價都是 JR 北海道官方數字，查核日 {R04}（JR 北海道票價表和周遊券頁面）。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "成人票價", "備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
<strong>最後查核日期：{RECHECK_ISO}</strong>（周遊券價格）· 官方：<a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html" target="_blank" rel="noopener" style={{ color: "var(--text)" }}>jrhokkaido.co.jp/global/english/ticket/railpass/</a>；各路段票價查核日 {OWN} 或 {SEASON}。
</p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
最後查核：2026-12-02 — <a href={R04_FARE_URL} target="_blank" rel="noopener noreferrer">JR 北海道票價表</a>和<a href={R04_PASS_URL} target="_blank" rel="noopener noreferrer">JR 北海道周遊券頁面</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
<strong>那該買哪一張？</strong><strong>北海道周遊券</strong>抵達前購買連續 5 天 {PASS_5}、7 天 <strong>{PASS_7}</strong>、10 天 {PASS_10}，車站購買貴 ¥1,000，兒童半價，沒有非連續使用的版本，所以和低於 ¥18,000 的票價相比，買 7 日券會多花約 ¥10,000。連續 4 天 <strong>{AREA_FURANO}</strong> 的<strong>札幌–富良野區域周遊券</strong>才划算：光是第 4 天和第 6 天冬季就要 {INLAND_WINTER}（夏季 {INLAND_SUMMER}），還涵蓋新千歲、札幌、小樽和美瑛，用在第 3 到第 6 天，再加上小樽來回就划算（不含 Tomamu）。<strong>札幌–登別區域周遊券</strong> {AREA_NOBORIBETSU} 則適用於往南的路線，涵蓋新千歲、札幌、小樽和登別，不含洞爺。全國版 <strong>JR Pass</strong> 在 2026 年 10 月 1 日調漲後 7 天 ¥53,000、14 天 ¥84,000、21 天 ¥105,000，不適合只玩北海道；何時適合請看 <Link href="/guides/transport/jr-pass-guide" hrefLang="en">JR Pass 攻略（英文）</Link>。
</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看 JR 北海道周遊券 →
</KlookLink>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
新千歲接送 →
</KlookLink>
            <KlookLink href={klookFor(nisekoResortShuttleBus.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
二世谷度假村接駁 →
</KlookLink>
          </div>
        </section>

        <p className={styles.bodyText} style={{ marginBottom: "2.5rem" }}>
以下七天，每天都附一張表：時段、地點、預留時間、交通方式、是否要預訂，下方是當天的商品。如果旅程形式不同，<Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>是含 2 月北海道版本的 12 天全國路線，<Link href="/guides/attractions/japan-10-day-itinerary" hrefLang="en">日本 10 天行程（英文）</Link>和<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程（英文）</Link>走東京到京都大阪，<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>則是完全圍繞 2 月日期的版本。經東京回程的話，還可以加其他冬季行程：<Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" hrefLang="en">東京出發 GALA 湯澤滑雪（英文）</Link>滑一天雪、<Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour">地獄谷雪猴行程</Link>看泡湯的猴子，或晚上看<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">東京燈飾（英文）</Link>。本州的雪鄉則請看<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山與白川鄉行程（英文）</Link>。
</p>

                {days.map((day) => (
          <section key={day.n} className={styles.comparisonSection}>
            <span className={styles.sectionLabel}>{day.label}</span>
            <h2 className={styles.sectionTitle}>{day.heading}</h2>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{day.intro}</p>
            <div className={styles.tableWrap}>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {["時段", "地點", "預留時間", "交通方式", "要預訂嗎？"].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {day.stops.map((row) => (
                      <tr key={row.place}>
                        <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
              <strong>
第 {day.n} 天要訂什麼？
</strong> {day.book}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              {day.picks.map((pick) => (
                <KlookLink
                  key={pick.url}
                  href={pick.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={styles.pickCta}
                >
                  {pick.label}
                </KlookLink>
              ))}
            </div>
            {day.after}
          </section>
        ))}

        <p
          className={styles.bodyText}
          style={{ marginTop: "-1.5rem", marginBottom: "3.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}
        >
七張表的「預留時間」是本頁的規劃估計，不是業者數字。所有車程和票價都是業者官方：機場、小樽、旭川和富良野段出自 JR 北海道，旭山動物園 {ZOO_ADULT} 門票和冬季時間出自旭川市，運河遊船票價出自業者官網，富田農場時間出自富田農場，余市蒸餾所資訊出自 Nikka，均於 {OWN} 查核。雪祭日期和札幌地鐵一日券出自<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>札幌雪祭攻略</Link>，查核日：{FESTIVAL_CHECKED}。
</p>

                <KlookStayAreas
          heading={"依上述住宿地點搜尋飯店"}
          intro={"兩個住宿地點一週行程的四個飯店搜尋，外加兩個替換方案。北海道 2 月旺季特別明顯，還有哪些房間、多少錢要看日期，所以每個住宿地點都連到 Klook 飯店搜尋，每項說明著重於上表的交通便利性，而非景觀。"}
          areas={hokkaidoSevenDayStayAreas.map((item, i) => withKlookLocale(item, LOCALE, ([{ why: "六晚中的三到四晚，因為這條路線每個內陸和海岸行程都從這裡出發：新千歲來的機場快速列車、往旭川的 Lilac 和 Kamui，以及夏季的薰衣草特快都從札幌站出發，到大通只需搭一站地鐵，或走有遮蔽的地下步道。", area: "札幌站" }, { why: "想看點燈的運河，以及一日遊旅客離開後的小樽雪燈之路，值得住一晚而不是當天來回。依 JR 北海道數字回札幌 ¥800、約 33 分鐘，改住這裡，交通費幾乎不會增加。", area: "小樽站" }, { why: "住在這裡，就能把內陸段從十小時的巴士行程，變成兩天悠閒的旅程：能在晨光中欣賞富田農場和美瑛山丘，不必等到一日遊行程尾聲才抵達，夏季搭薰衣草特快回札幌兩小時。", area: "富良野" }, { why: "只適合以雪為主的一週：纜車就在門口，能放雪具的巴士從新千歲直達，所以滑雪版路線抵達當天不經過札幌。", area: "二世谷" }] as Partial<typeof item>[])[i]))}
          mapPlace="sapporoStation"
        />

        <p className={styles.bodyText} style={{ marginTop: "-1.5rem", marginBottom: "3rem" }}>
有一個時間提醒適用於這四處。北海道 2 月最繁忙的那一週，日期早在一年前就已公布，雪祭執行委員會在 2026 年 2 月 11 日公布了 2027 年日期，所以 2 月上旬的住宿沒有替代方案，務必先訂；札幌客滿時，首選是改住小樽。官方沒有公布住房率，所以這裡也不寫。
</p>

        <EsimCtaBottom />

                <FaqList items={faqItems} />

                <KlookTourPicks
          heading={"這條路線實際需要預訂的四天"}
          intro={"七天中有四天不必預訂，另外三天需要。以下列出不預訂就很難成行的三天：美瑛和富良野、小樽加余市，以及旭川動物園，再加上有多餘一天時往南的長途行程。"}
          tours={[withKlookLocale(furanoBieiBluePondDayTour, LOCALE, { title: "札幌出發富良野、美瑛青池與四季彩之丘一日遊", desc: "包含白金青池和四季彩之丘花田的內陸行程，含搭乘拖拉機遊園車及薰衣草枕手作體驗" }), withKlookLocale(yoichiOtaruWalkingTour, LOCALE, { title: "札幌出發余市與小樽步行一日遊", desc: "配有英語隨團人員的小團一日遊，搭電車與巴士：Nikka 余市蒸餾所、酒造和小樽運河遊船，步行約 4 公里" }), withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, { title: "札幌出發旭山動物園、美瑛青池與精靈露台一日遊", desc: "從札幌前往旭川動物園、美瑛青池和精靈露台的一日巴士，有多條路線，冬季可加購雪上摩托車" }), withKlookLocale(noboribetsuToyaOtaruDayTour, LOCALE, { title: "札幌出發登別、洞爺湖與小樽一日遊", desc: "走訪札幌南方與西方景點的跟團行程，適合多一天、又不想在大通度過第四晚的雪祭旅程" })]}
        />

                <Related items={[{ href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "北海道周遊券（2026）：價格與是否划算" }, { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教練課與四大區域" }, { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出發小樽一日遊（2027）：¥800，JR 33 分鐘 （英文）" }, { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期 2/4–11・交通・旅行團" }, { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季行程（2027）：12 天路線逐日安排" }, { href: "/zh-tw/guides/money/best-travel-insurance-japan", title: "日本旅遊保險推薦 2026：價格與保障比較" }, { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅遊保險（2027）：該保什麼" }, { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略（2026）：價格、範圍與是否划算 （英文）" }, { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本 eSIM 推薦（2026）：業者、價格與怎麼選" }]} />

                <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>
兩個住宿地點、六晚，鐵路交通費低於 ¥18,000
</h2>
            <p className={styles.ctaBannerDesc}>
鐵路段幾乎不用預訂。住宿及三天的導覽行程需要預訂，而 2 月上旬的住宿是這趟行程唯一沒有替代方案的部分。
</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(hokkaidoSevenDayStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
查看札幌飯店 →
</KlookLink>
              <KlookLink href={klookFor(hokkaidoSevenDayStayAreas[2].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
查看富良野飯店 →
</KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
