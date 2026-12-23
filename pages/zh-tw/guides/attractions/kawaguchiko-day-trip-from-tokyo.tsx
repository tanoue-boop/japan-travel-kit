import type { ReactNode } from "react";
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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  fujiPhotographyDayTour,
  fujikawaguchikoHotels,
  kawaguchikoPrivateDayTour,
  kawaguchikoYamanakakoBusTour,
  klookEsim,
  mtFujiPass,
  tokyoMtFujiHighwayBus,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";

// Mirrors the English page (/guides/attractions/kawaguchiko-day-trip-from-tokyo) section by
// section as of 2026-11-29 (task-jtk-20261129-TR03): same sections, tables, FAQ (5 in FAQPage +
// 10 more) and Klook CTAs in the same order. Every fare, time and date is the English page's
// (Fujikyu Bus, Keio, Fujikyu Railway, mtfujiropeway.jp, fujigokokisen.jp, vill.oshino.lg.jp,
// en.fujiyoshida.net and NAOJ, read 21 Oct and 17 Nov 2026); nothing is added. Title term:
// 河口湖一日遊, with 東京到河口湖 交通 — as Taiwan / Hong Kong guides write it (livejapan.com/zh-tw,
// gltjp.com/zh-hant, fun-japan.jp/hk). The Fuji Excursion is 富士回遊, its own Chinese name on
// livejapan. Busta, 富士急行線, 河口湖站, 富士山站 and 富士山全景纜車 follow the zh-tw
// fuji-q-highland-tickets page. No Klook ad id of its own: the spare list was empty on 29 Nov 2026.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo";
const TITLE = "河口湖一日遊 2026：東京到河口湖交通，巴士、富士回遊或一日遊行程";
const H1 = "河口湖一日遊（東京出發．2026）：巴士、富士回遊還是一日遊行程？";
const DESC =
  "東京到河口湖：新宿高速巴士 ¥2,200、約 1 小時 45 分，特急富士回遊 ¥4,200、1 小時 53 分，或參加一日遊行程。比較後再購買座位或預訂行程。";

/** Everything on this page except the Mt. Fuji Pass was read off its operator on this date. */
const CHECKED = dateLabel("2026-10-21", LOCALE);
/** The transport, sunset and ropeway figures re-read on 17 Nov 2026. */
const NOW = dateLabel("2026-11-17", LOCALE);
const LAST_CHECKED = "2026-11-17";
const PASS_CHECKED = dateLabel(PRICES.mtFujiPass.checked, LOCALE);

const TOUR_URL = klookFor(fujiPhotographyDayTour.url, LOCALE);
const BUS_URL = klookFor(tokyoMtFujiHighwayBus.url, LOCALE);
const LAKES_TOUR_URL = klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE);
const PASS_URL = klookFor(mtFujiPass.url, LOCALE);

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const OFFICIAL = [
  { label: "富士急巴士（新宿–河口湖線，與京王巴士共同營運）", href: "https://bus.fujikyu.co.jp/en/highway/fujisan/shinjuku-kawaguchiko/" },
  { label: "京王高速巴士購票", href: "https://www.highwaybus.com/gp/index" },
  { label: "富士急行富士回遊票價與時刻表", href: "https://www.fujikyu-railway.jp/fujikaiyuu/" },
  { label: "JR 東日本富士山介紹", href: "https://www.jreast.co.jp/en/multi/fuji/about.html" },
];

// Table 1: the three ways from Tokyo to Kawaguchiko, verdict first.
const compareRows = [
  ["結論", "最適合大多數一日遊：最便宜，每 10 至 30 分鐘一班", "以忠靈塔為主要目的，或擔心塞車時適合", "想一天走 5 個景點、不必自己看時刻表時適合"],
  ["東京 → 河口湖", "Busta新宿 → 河口湖站約 1 小時 45 分，不用轉車", "新宿 → 河口湖最快 1 小時 53 分，不用轉車（富士回遊）", "從東京指定集合地點搭乘同一輛巴士，全天依既定行程安排活動"],
  ["單程票價（成人）", "¥2,200，線上付款 ¥2,000；兒童半價", "¥4,200（車資 ¥2,580 + 特急費 ¥1,620）", "以一日遊套裝行程販售，請至行程頁面查詢出發當日的價格"],
  ["班次", "首班車 06:45；河口湖出發的末班車為 20:15", "每天單向 4 班，冬季指定日期加開 1 班；回程末班車 17:41", "每日上午出發 1 班"],
  ["需要事先購票嗎？", "需要，座位為對號入座；乘車日一個月前開賣，發車前 10 分鐘截止售票", "需要，全車指定席；一個月前 10:00 開賣", "需要；取消規定寫在行程頁上"],
  ["冬季注意", "下雪或塞車可能導致行程延誤，延誤時不予退費", "不走公路，下雪天受影響比巴士小", "行程時間固定：即使富士山被雲層遮住，巴士仍會依行程前往下一個景點"],
];

// Table 2: a weekday by the clock, bus out and Fuji Excursion back.
const itineraryRows = [
  ["結論", "07:15 搭巴士出發，上午遊湖，午餐後去忠靈塔，天黑前搭 15:12 的富士回遊回東京", "去程 ¥2,000–¥2,200，回程 ¥4,010"],
  ["07:15 → 09:00", "高速巴士，Busta新宿（4 樓，南口）→ 河口湖站", "對號座；06:45 的班次 08:30 抵達"],
  ["09:10", "搭乘紅線周遊巴士前往纜車搭乘處或大石公園，這個時段最容易看見富士山", "單次 ¥180 起；一日券 ¥1,500"],
  ["12:00", "在湖邊吃午餐，有時間的話搭遊湖船", "遊湖船成人 ¥1,000"],
  ["13:30", "從河口湖站搭富士急行線坐幾站到下吉田站", "普通列車，不需事先購票"],
  ["14:00", "新倉山淺間公園的忠靈塔，爬 398 階", "從下吉田站步行約 25 分鐘"],
  ["15:12 → 16:59", "富士回遊 36 號，下吉田 → 新宿（週末 16:58 抵達）", "¥4,010；購買去程巴士車票時，一併預訂回程列車座位"],
  ["備案", "若錯過回程列車，可從河口湖站搭乘巴士返回新宿，末班車為 20:15", "對號座，請用手機購票"],
];

// Table 3: winter, December to February.
const winterRows = [
  ["結論", "早點出發，並以 16:30 左右踏上回程為目標：12 月的日落約在 16:33–16:43", "日本國立天文台（甲府）"],
  ["日落", "11 月 15 日 16:39、12 月 15 日 16:34、1 月 15 日 16:55、2 月 15 日 17:27", "eco.mtk.nao.ac.jp"],
  ["富士山最容易看到的時候", "冬季是最清晰的季節，上午在霧氣與雲層形成前，比下午更容易看到", "japan.travel（日本政府觀光局（JNTO））"],
  ["道路", "下雪、結冰、事故或塞車可能讓巴士延誤抵達，延誤不退費，因此雪天搭乘火車較為穩妥", "bus.fujikyu.co.jp"],
  ["纜車", "2026 年 12 月 7 日至 17 日因年度檢修停駛；11 月 25 日至 26 日縮短營業時間（上山末班纜車為 15:00）；下雪或結冰可能延後開始營運或全天停駛", "mtfujiropeway.jp"],
  ["富士回遊加開班次", "93／94 號在平日 10 月 22 日至 12 月 29 日及 1 月 12 日至 2 月 26 日行駛（1 月 4 日至 8 日除外）；81／78 號在週末與假日 10 月 24 日至 2 月 28 日行駛", "fujikyu-railway.jp"],
];

const routeRows = [
  ["結論：高速巴士，Busta新宿 → 河口湖站", "標示約 1 小時 45 分", "成人 ¥2,200（線上購票 ¥2,000）；兒童 ¥1,100／¥1,000", "首選。直達不用轉車，首班車 06:45，班次是表中所有路線最多的"],
  ["火車：特急富士回遊，新宿 → 河口湖", "最快 1 小時 53 分，不用轉車", "成人 ¥4,200（車資 ¥2,580 + 特急費 ¥1,620）", "每天單向 4 班，全車指定席；停靠最靠近忠靈塔的下吉田站"],
  ["高速巴士，東京站／上野", "約 130 分鐘", "成人 ¥2,300 起", "住在丸之內或上野一帶，而不是東京西側時方便"],
  ["高速巴士，澀谷", "約 120 分鐘", "成人 ¥2,300 起", "沿途也停富士急樂園與富士山站"],
  ["高速巴士，羽田機場／品川", "約 180 分鐘", "成人 ¥2,300 起", "直接從機場出發，抵達日本當天可省去一次市區轉乘"],
  ["火車：JR 中央線到大月，再轉富士急行線", "富士急行線區間 大月 → 河口湖", "成人 ¥1,170、兒童 ¥590；特急費成人 ¥400／兒童 ¥200", "富士急行線屬於私鐵，JR Pass 僅適用至大月站，富士急行線路段須另外付費"],
];

const stopRows = [
  ["新倉山淺間公園（忠靈塔）", "官方介紹未公布入場費", "24 小時開放；季節性夜間點燈在 16:00 至 21:50 之間", "從公園入口爬 398 階；從富士急行線下吉田站步行約 25 分鐘", "en.fujiyoshida.net"],
  ["河口湖北岸的大石公園", "免費散步", "開放式公園，沒有大門", "從河口湖站搭紅線周遊巴士", "bus.fujikyu.co.jp（巴士路線）"],
  ["富士山全景纜車", "2026 年 11 月 1 日起來回成人 ¥1,200、兒童 ¥600", "2026 年 12 月 7 日至 17 日因年度檢修停駛", "山麓站在河口湖畔，從車站搭紅線巴士一站", "mtfujiropeway.jp"],
  ["河口湖遊湖船", "Appare 成人 ¥1,000／兒童 ¥500；Ensoleillé 單程 ¥1,000／¥500，來回 ¥1,800／¥900", "營運時間依季節公布，請至業者的營業時間頁面查詢預定日期的資訊", "在纜車站附近的河口湖畔上船", "fujigokokisen.jp"],
  ["忍野八海（8 處湧泉池）", "免費，只有底拔池收費：成人（國中以上）¥300、兒童 ¥150、1 歲至學齡前 ¥100", "湧泉池 24 小時可參觀；底拔池位於榛之木林資料館園區內，09:00–17:00", "從河口湖站或富士山站搭巴士，位於遠離湖邊的內陸", "vill.oshino.lg.jp"],
];

const passRows = [
  ["河口湖周遊巴士一日券", "¥1,500", "¥750", "河口湖、西湖與本栖湖周邊的紅線、綠線、藍線無限次搭乘"],
  ["河口湖周遊巴士二日券", "¥2,000", "¥1,000", "可連續兩天搭乘上述三條路線，只有住一晚時才划算"],
  ["周遊巴士單次搭乘", "¥180 起", "—", "依區間計費，不需預約；紅線是按時刻表行駛的路線巴士"],
  ["Mt. Fuji Pass 一日券", PRICES.mtFujiPass.adult, PRICES.mtFujiPass.child, "整個富士山地區的巴士與電車無限次搭乘，另含纜車與遊湖船；僅限持外國護照的旅客購買"],
];

const whoFor = [
  {
    title: "哪些情況適合搭乘高速巴士？",
    desc: `您想用最簡單的方式往返。新宿到河口湖站標示約 1 小時 45 分、不用轉車，成人 ¥2,200，線上購票 ¥2,000，東京站、澀谷、秋葉原、池袋與羽田也有班次。這是唯一即使較晚出發，仍能充分安排一日遊的交通路線。票價與時間為${CHECKED}於富士急巴士網站確認。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M3 11h18" />
        <circle cx="7.5" cy="19" r="1.5" />
        <circle cx="16.5" cy="19" r="1.5" />
      </svg>
    ),
  },
  {
    title: "哪些情況適合搭乘火車？",
    desc: `忠靈塔是您這一天的重點。忠靈塔最近的車站是下吉田站，位於富士急行線上河口湖站的前幾站，所以搭火車可以先看塔、再去湖邊，不必走回頭路。大月起的富士急行線區間成人 ¥1,170、兒童 ¥590，搭乘特急列車須另付 ¥400，而且這是 JR Pass 不適用的私鐵。${CHECKED}確認。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "哪些情況適合參加一日遊行程？",
    desc: "您不想自己安排轉乘，或者除了湖邊也想去富士山上的五合目。由導遊帶領的巴士一日遊只需預訂一次，即可安排全天行程，也免去最容易出錯的兩件事：錯過紅線巴士，以及錯過回東京的末班車。缺點是無法留在原地等待雲層散去。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l6-13 5 8 3-4 4 9z" />
        <line x1="2" y1="21" x2="22" y2="21" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "選兩、三個景點，而不是五個",
    desc: "河口湖一帶並不小。忠靈塔在離湖邊好幾站的鐵路沿線，大石公園在北岸，忍野八海則在內陸、要搭另一條巴士。選擇其中兩個景點，再安排搭乘纜車或遊湖船，就足以排滿一天的行程；想全部走完，這一天大多會花在等巴士上。",
  },
  {
    title: "先買去程座位，再決定周遊巴士要不要買一日券",
    desc: `高速巴士是對號座，所以這是第一個要買的。知道抵達時間後，再決定單次付費或買一日券：河口湖周遊巴士依區間計費，單次 ¥180 起，紅線、綠線、藍線一日券成人 ¥1,500、兒童 ¥750。搭三次以上買一日券划算，搭兩次則不划算。${CHECKED}於富士急巴士網站確認。`,
  },
  {
    title: "Mt. Fuji Pass 要另外判斷",
    desc: `Mt. Fuji Pass 一日券 ${PRICES.mtFujiPass.adult}，可無限次搭乘整個富士山地區的巴士與電車，另含纜車與遊湖船，但僅限持外國護照的旅客購買，購買時會查驗護照。如果一天只在北岸活動，¥1,500 的周遊巴士一日券加上各景點的門票通常比較便宜。周遊卡價格於${PASS_CHECKED}確認。`,
  },
  {
    title: "安排下午搭乘纜車前，先確認纜車是否正常營運",
    desc: `富士山全景纜車公布的來回票價為 2026 年 11 月 1 日起成人 ¥1,200、兒童 ¥600，並在 2026 年 12 月 7 日至 17 日因年度檢修全面停駛。不定期的檢修日也會提早結束上行末班。${CHECKED}依業者公告確認。`,
  },
  {
    title: "開始觀光前，先確定回程",
    desc: "這是許多人容易忽略、事後才後悔的行前準備。巴士與直達火車到了傍晚班次都會變少，河口湖一帶也沒有適合搭乘的深夜回東京班次。買去程時一起買回程，並把回程時間當作這一天的結束時間。",
  },
  {
    title: "做好富士山可能被雲層遮住的心理準備",
    desc: "富士山周邊的天氣多變，一年中有很多時間看不到山。沒有人能保證您看得到，所以請選擇陰天也願意去的景點：湖畔、湧泉池及忠靈塔等景點。較涼爽、乾燥的月份與一天中較早的時段，看到的機會比較高。",
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "東京到河口湖怎麼去？",
    a: `從新宿高速巴士總站（Busta新宿）搭高速巴士：富士急與京王標示到河口湖站約 1 小時 45 分、不用轉車，成人 ¥2,200，線上付款 ¥2,000，首班車 06:45。搭火車的話，特急富士回遊從新宿到河口湖最快 1 小時 53 分，單程 ¥4,200，每天 4 班。比較便宜的鐵路路線是 JR 中央線到大月，再轉富士急行線，富士急行線區間 ¥1,170。${NOW}確認。`,
  },
  {
    q: "去河口湖搭巴士還是火車比較好？",
    a: `對大多數一日遊旅客而言，巴士是首選。¥2,200 對上富士回遊的 ¥4,200，路況順暢時表定時間約快 8 分鐘，從 06:45 起每 10 至 30 分鐘從新宿發車，而火車每天只有 4 班。如果忠靈塔最重要，請搭火車，因為它停靠忠靈塔下方的下吉田站；下雪或連假塞車的日子也建議搭火車，因為不走公路。推薦的交通搭配方式為去程搭乘巴士，回程從下吉田搭 15:12 的富士回遊。${NOW}確認。`,
  },
  {
    q: "可以從東京當天來回河口湖嗎？",
    a: `可以。新宿 07:15 的巴士 09:00 抵達河口湖站，上午有時間遊湖，午餐後去忠靈塔，往新宿的巴士到 20:15 都有。請以兩、三個景點規劃，而不是五個。冬季 12 月的日落約在 16:33 至 16:43，請在那之前踏上回程。${NOW}確認。`,
  },
  {
    q: "河口湖巴士需要事先購票嗎？",
    a: `需要，請事先購票。新宿–河口湖高速巴士全車對號入座，乘車日一個月前開賣，發車前 10 分鐘截止售票，線上付款比售票櫃檯便宜 ¥200。回程出發時間將決定當天觀光行程的結束時間，所以請和去程一起購買。富士回遊火車也是全車指定席，一個月前 10:00 開賣。${NOW}確認。`,
  },
  {
    q: "富士山一日遊值得參加嗎？",
    a: `如果您想去兩個以上的景點或五合目，又不想自己安排巴士，就值得。像 Klook 的富士山攝影景點一日遊這類河口湖地區行程，一天走 5 個景點，包括忠靈塔、大石公園與忍野八海，搭大眾運輸很難做到。自己去的話，巴士單程 ¥2,200，出發時間由您決定。哪個行程去哪裡，請看我們的富士山一日遊比較。行程景點依${NOW}行程頁的標示。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "從東京到河口湖一日遊值得嗎？",
    a: "如果您想看富士山而不是登上富士山，就值得。河口湖北岸正是富士山照片的拍攝地：富士吉田上方的忠靈塔、大石公園的湖景、忍野八海的湧泉池，全都能在一天內搭大眾運輸抵達。這類一日遊行程不包含登上富士山的安排：富士 Subaru Line 五合目要沿著沒有車站的收費公路另外前往，這也是許多人選擇巴士一日遊前往五合目的原因。",
  },
  {
    q: "可以改從東京站、澀谷或羽田搭巴士嗎？",
    a: `可以。同一家業者也有從東京站與上野（約 130 分鐘，¥2,300 起）、澀谷（約 120 分鐘，¥2,300 起）、秋葉原與池袋（¥2,200 起），以及經品川的羽田機場（約 180 分鐘，¥2,300 起）出發的班次。新宿的班次遠比其他地方多。${CHECKED}於富士急巴士網站確認。`,
  },
  {
    q: "河口湖一日遊需要多久？",
    a: "需要一整天，不是半天。最快的直達交通單程也要約 1 小時 45 分，光是往返交通就需要三個半小時，尚未計入觀光時間，而湖邊各景點彼此有一段距離，在兩個景點之間移動就會占掉不少下午的時間。建議將河口湖一日遊安排為當天唯一的行程，並在離開東京前確定回程。",
  },
  {
    q: "河口湖一天可以玩什麼？",
    a: `這一帶的代表景點有五個，一天可以去兩、三個。新倉山淺間公園的忠靈塔從入口要爬 398 階，從下吉田站步行約 25 分鐘，24 小時開放，官方介紹未公布入場費。北岸的大石公園可以免費在湖邊散步。富士山全景纜車登上天上山，2026 年 11 月 1 日起來回成人 ¥1,200、兒童 ¥600。遊湖船成人 ¥1,000、兒童 ¥500。內陸的忍野八海可以免費參觀，只有位於榛之木林資料館園區內的底拔池收費，成人 ¥300、兒童 ¥150，09:00 至 17:00。全部於${CHECKED}確認。`,
  },
  {
    q: "到了河口湖之後怎麼移動？",
    a: `搭河口湖周遊巴士。共有三條以顏色區分的路線：繞河口湖北岸、經過大石公園的紅線，繞西湖的綠線，以及前往鳴澤、精進湖與本栖湖的藍線。這是按時刻表行駛的路線巴士，不需要預約。單次搭乘依區間計費，¥180 起；三條路線無限次搭乘的一日券成人 ¥1,500、兒童 ¥750，二日券為 ¥2,000 與 ¥1,000。${CHECKED}於富士急巴士網站確認。`,
  },
  {
    q: "河口湖一日遊需要買 Mt. Fuji Pass 嗎？",
    a: `通常不需要。Mt. Fuji Pass 可無限次搭乘整個富士山地區的巴士與電車，另含纜車與遊湖船，成人一日 ${PRICES.mtFujiPass.adult}、二日 ¥10,200、三日 ¥12,400，兒童半價；僅限持外國護照的旅客購買，購買時會查驗護照。如果一天只在北岸活動，¥1,500 的周遊巴士一日券加上分別購買的纜車與遊湖船門票比較便宜。要在整個富士山地區移動，或停留超過一天，周遊卡才划算。周遊卡價格於${PASS_CHECKED}確認，周遊巴士一日券價格於${CHECKED}確認。`,
  },
  {
    q: "一年中什麼時候、一天中什麼時段去最好？",
    a: "兩者都是越早越好。富士山在較涼爽、乾燥的月份比溫暖潮濕的月份更常露臉，上午也比下午更常看到，但這只是傾向，不是保證，而東京的天氣預報幾乎無法反映富士山山頂的天氣狀況。實際的做法是搭您能接受的最早班巴士，並在前一晚查看河口湖地區而不是東京的天氣預報。",
  },
  {
    q: "可以帶小孩去河口湖嗎？",
    a: `可以，景點少排一些即可。由於交通時間較長，親子旅遊安排兩個景點及午餐會較為實際，而忠靈塔的 398 階不一定每個人都適合。小孩通常最喜歡有兒童票價的兩項：2026 年 11 月 1 日起兒童 ¥600 的纜車，以及 ¥500 的遊湖船。忍野八海地勢平坦、免費、很快就能逛完。如果遊樂園更適合這一天，同一條巴士路線上就有富士急樂園，我們的富士急樂園門票攻略介紹了一日券。${CHECKED}確認。`,
  },
  {
    q: "下雨怎麼辦？要穿什麼？",
    a: "下雨就看不到富士山，所以如果可以改日期，雨天預報就是改期的充分理由，這是少數行程體驗幾乎完全取決於天氣的一日遊。如果還是要去，比較接近室內的選擇是遊湖船與北岸的美術館；天氣不好時纜車可能停駛。這裡明顯比東京冷、風也比較大，尤其是纜車上與忠靈塔階梯頂端，請依此準備衣物，並穿可以爬 398 階的鞋子。",
  },
  {
    q: "河口湖還是富士 Subaru Line 五合目？",
    a: "想欣賞富士山景色就選河口湖，想親自登上富士山就選五合目。北岸有經典的景色：忠靈塔、湖泊與湧泉池，全部都能搭大眾運輸前往。五合目位於山腰，要走公路上山，沒有鐵路車站，還得再搭班次很少的巴士，所以幾乎所有東京出發的巴士一日遊都以五合目為主。哪個行程去哪裡，請看我們的富士山一日遊比較。",
  },
];

// The "Book this trip" cards under the answer, as on the English page.
const answerCards: KlookSameDayCard[] = [
  {
    label: "東京出發富士山攝影景點一日遊",
    ctaLabel: "查看河口湖一日遊 →",
    url: TOUR_URL,
    kind: "行程",
    why: "忠靈塔、河口湖畔的大石公園與忍野八海，從東京搭乘巴士，一天即可走訪各景點，無須自行查詢巴士或火車時刻表。",
  },
  {
    label: "富士河口湖飯店",
    ctaLabel: "查看富士河口湖飯店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "飯店",
    why: "冬季約 16:40 日落，上午最容易清楚看見富士山，在湖邊住一晚，隔天早上還能再次欣賞富士山，不必侷限於巴士班次之間的觀景時間。",
  },
  {
    label: "東京–富士山高速巴士",
    ctaLabel: "查看富士山高速巴士 →",
    url: BUS_URL,
    kind: "巴士",
    why: "從東京直達河口湖站的巴士，此商品為巴士車票。建議購買去程車票時，一併購買回程車票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "巴士與富士回遊的訂位資訊、周遊巴士時刻表，以及用來決定景點造訪順序的天氣預報，都可透過手機查詢。",
  },
];

const tourPicks = [
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "東京出發河口湖與山中湖溫泉巴士一日遊",
    desc: "行程時間為 9.5 至 11 小時的併團巴士一日遊，新倉山淺間公園與大石公園之外，再加上山中湖遊船或溫泉",
  }),
  withKlookLocale(fujiPhotographyDayTour, LOCALE, {
    title: "東京出發富士山攝影景點一日遊",
    desc: "忠靈塔、河口湖畔的大石公園與忍野八海，去的是觀景點，而不是五合目",
  }),
  withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
    title: "東京出發河口湖客製化包車一日遊",
    desc: "依您挑選的景點安排、以英語導覽的北岸包車一日遊，適合想去河口湖又不想受巴士團固定行程時間限制的旅客",
  }),
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "東京–富士山高速巴士",
    desc: "從東京直達河口湖、富士急樂園與富士山站的巴士，此商品為巴士車票而不是旅遊團",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "河口湖一日遊（東京出發）" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `col-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

export default function ZhTwKawaguchikoDayTripFromTokyoPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.heroSubtitle}>從東京搭高速巴士、特急富士回遊或參加巴士一日遊前往河口湖：官方交通時刻表與票價、一日遊的詳細時間安排，以及冬季旅遊注意事項。</p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價，附查核日", "巴士 vs 火車 vs 一日遊"].map((t) => (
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
          <p className={styles.bodyText}>從新宿高速巴士總站（Busta新宿）到河口湖站的高速巴士約 1 小時 45 分，單程 ¥2,200（線上付款 ¥2,000），首班車 06:45，河口湖出發的末班車為 20:15。直通 JR 與富士急行線的特急列車「富士回遊」（Fuji Excursion）從新宿到河口湖最快 1 小時 53 分，¥4,200，每天 4 班，全車指定席。東京出發的河口湖一日遊行程一天約走 5 個景點，例如新倉山淺間公園（忠靈塔）、大石公園與忍野八海，自由行則可安排兩、三個景點。票價與時間為{NOW}於富士急巴士、京王與富士急行確認。</p>
        </section>

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <KlookSameDayCards
          heading="預訂這趟行程：一日遊或巴士、湖畔住一晚，以及行動數據"
          cards={answerCards}
          footnote={
            <>
              湖畔的旅館請看我們的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖富士山景觀溫泉旅館（英文）</Link>。
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>巴士，新宿 → 河口湖</p>
                <p className={styles.verdictStatValue}>約 1 小時 45 分，¥2,200（線上 ¥2,000）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急富士回遊</p>
                <p className={styles.verdictStatValue}>1 小時 53 分，¥4,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日遊行程</p>
                <p className={styles.verdictStatValue}>一天約 5 個景點</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>自己去</p>
                <p className={styles.verdictStatValue}>兩、三個景點，而不是五個</p>
              </div>
            </div>
            <p className={styles.verdictText}><strong>結論：</strong>從東京到河口湖一日遊，早上從新宿搭巴士出發，並同時購買回程：回程巴士最晚可搭乘 20:15 的班次，或看完忠靈塔後從下吉田搭 15:12 的富士回遊。想走 5 個景點又不想自己看時刻表，就參加一日遊行程。巴士與火車的指定席車票皆於乘車日一個月前開賣。{NOW}確認。</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看河口湖一日遊 →
              </KlookLink>
              <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                只買巴士座位 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士 vs 火車 vs 一日遊</span>
          <h2 className={styles.sectionTitle}>去河口湖搭巴士還是火車比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>對大多數旅客而言，搭乘巴士是首選：比富士回遊便宜 ¥2,000，每 10 至 30 分鐘一班。以忠靈塔為主或遇到下雪天時，火車比較好；想去的景點比巴士能排的還多時，一日遊行程比較好。持有 3 天 ¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券</Link>時，富士回遊的車資與指定席都包含在內（上車前先劃位）；河口湖來回 ¥8,400 加上 3 天內再去一趟日光（JR 新宿來回 ¥8,280）就回本。</p>
          <Table head={["", "高速巴士（新宿）", "火車（富士回遊）", "一日遊行程"]} rows={compareRows} />
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{LAST_CHECKED}。官方來源：
            {OFFICIAL.map((o, i) => (
              <span key={o.href}>
                <a href={o.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>{o.label}</a>
                {i < OFFICIAL.length - 1 ? "；" : "。"}
              </span>
            ))}
            行程景點依 Klook 富士山攝影景點一日遊的行程頁。包含五合目的行程，請看我們的<Link href="/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo" style={textLink}>富士山一日遊比較</Link>。冬天想看泡溫泉的雪猴，另一個從東京出發的選擇是<Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour" style={textLink}>地獄谷野猿公苑一日遊</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買東京–河口湖巴士 →
            </KlookLink>
            <KlookLink href={LAKES_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              或參加河口湖一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>河口湖一日遊有哪些景點？</h2>
          <p className={styles.bodyText}>河口湖是位於河口湖北岸的小鎮，您看過的富士山照片幾乎都是從這裡拍的。這裡的魅力在於隔著湖面或越過五重塔的屋頂眺望富士山，而非登上富士山。值得一去的五個地方是新倉山淺間公園的忠靈塔、大石公園的湖畔、登上天上山的富士山全景纜車、河口湖遊湖船，以及內陸的忍野八海湧泉池。</p>
          <p className={styles.bodyText}>這篇攻略只介紹東京到河口湖的交通與在湖邊的一天，介紹範圍較其他三篇相關攻略更為集中。如果您想自己遊覽整個富士山地區，例如 Mt. Fuji Pass 可搭乘哪些交通、哪些觀景點可以自己去，請看我們的<Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en">富士山自助一日遊攻略（英文）</Link>。如果您想去位於山上的富士 Subaru Line 五合目，那裡沒有火車可到，參加巴士團是合理的方式：我們的<Link href="/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo">富士山一日遊比較</Link>整理了各行程所涵蓋的景點。如果一天不夠，我們的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖溫泉旅館攻略（英文）</Link>介紹湖畔住宿。本篇攻略專門介紹當天往返的河口湖一日遊。</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>東京到河口湖怎麼去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>最直接的是從 Busta新宿出發的高速巴士，或從新宿出發的富士回遊火車，兩者都不用轉車。以下是從東京出發的所有路線、所需時間與單程票價。</p>
          <Table head={["路線", "所需時間", "單程票價", "須知"]} rows={routeRows} />
          <p className={styles.bodyText} style={noteStyle}>新宿巴士與富士回遊於 {LAST_CHECKED} 最後確認（富士急巴士與富士急行），其他巴士總站與大月–河口湖的票價於{CHECKED}確認。資訊可能變動，請在購票時確認。富士急行線是私鐵，所以 JR Pass（Japan Rail Pass）只能用到大月；我們的<Link href="/zh-tw/guides/transport/jr-pass-guide" style={textLink}>JR Pass 攻略</Link>計算了整趟旅程買周遊券是否划算。<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR 東京廣域周遊券</Link>是例外：它適用於富士急行線全線，可以用它搭富士回遊從新宿到河口湖，如果同樣的三天內還有另一趟一日遊就划算。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 東京–河口湖巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>可以從東京當天來回河口湖嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>可以，排兩、三個景點即可。下面的行程去程搭巴士，回程從下吉田搭富士回遊，所以忠靈塔排在最後，即使在冬季，也能於日落前搭乘回程列車。</p>
          <Table head={["時間（平日）", "行程", "車票／備註"]} rows={itineraryRows} />
          <p className={styles.bodyText} style={noteStyle}>最後確認：{LAST_CHECKED}。巴士時間依富士急巴士新宿–河口湖線時刻表（富士急樂園休園日部分班次停駛）；火車時間與新宿–下吉田 ¥4,010 的票價依<a href="https://www.fujikyu-railway.jp/fujikaiyuu/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>富士急行富士回遊頁面</a>（2026 年 3 月 14 日起的時刻表）。周遊巴士與遊湖船票價於{CHECKED}確認。想改成住一晚？我們的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={textLink}>河口湖溫泉旅館攻略（英文）</Link>列出從房間就能看到富士山的旅館。</p>
        </section>

        <HotelStayBlock city="kawaguchiko" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>巴士、火車還是一日遊行程？</h2>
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

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>景點</span>
          <h2 className={styles.sectionTitle}>河口湖一天可以玩什麼？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>這一帶的代表景點有五個，一天可以去兩、三個。下表所列價格與時間皆由各營運單位公布，並附上資料來源。</p>
          <Table head={["景點", "入場費", "開放時間／停止營運", "交通方式", "來源"]} rows={stopRows} />
          <p className={styles.bodyText} style={noteStyle}>五個景點都在{CHECKED}於各業者網站確認，資訊可能變動。上表的纜車票價是業者公布自 2026 年 11 月 1 日起適用的金額，出發前請確認最新票價。日本其他地方的門票價格與各自的查核日，請看我們的<Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={textLink}>日本景點門票價格表</Link>。</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>冬天去河口湖一日遊有什麼不同？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>白天短，但富士山最清楚。早點出發，把觀景點排在上午，12 月建議最晚於 16:30 左右踏上回程。</p>
          <Table head={["", "須知", "來源"]} rows={winterRows} />
          <p className={styles.bodyText} style={noteStyle}>最後確認：{LAST_CHECKED}。日落時間為山梨縣縣廳所在地甲府的資料，來自<a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2012.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>日本國立天文台日落表</a>；能見度來自<a href="https://www.japan.travel/en/spot/1329/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>日本政府觀光局（JNTO）的河口湖頁面</a>；纜車公告來自<a href="https://www.mtfujiropeway.jp/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>mtfujiropeway.jp</a>。如果您想玩雪而不是看風景，請看我們的<Link href="/zh-tw/guides/attractions/tokyo-snow-day-trip" style={textLink}>東京出發玩雪一日遊攻略</Link>。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              東京出發河口湖一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>當地交通</span>
          <h2 className={styles.sectionTitle}>周遊巴士一日券值得買嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>搭三次以上值得，兩次不值得。河口湖周遊巴士從河口湖站出發，共有三條以顏色區分的路線：紅線繞河口湖北岸，綠線繞西湖，藍線前往鳴澤、精進湖與本栖湖。這些都是按時刻表行駛的路線巴士，不需要預約。</p>
          <Table head={["種類", "成人", "兒童", "適用範圍"]} rows={passRows} />
          <p className={styles.bodyText} style={noteStyle}>周遊巴士價格於{CHECKED}在富士急巴士網站確認；Mt. Fuji Pass 價格於{PASS_CHECKED}在富士急官方周遊券網站確認。Mt. Fuji Pass 僅限持外國護照的旅客購買，購買時會查驗護照。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Mt. Fuji Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>規劃這一天</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>若打算將原本的東京市區一日行程改為河口湖一日遊，建議先了解哪些東京市區行程將因此無法安排：我們的<Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">東京三天行程（英文）</Link>列出市區三天能安排多少，結論是三天裡排一天富士山並不划算。若比起欣賞山景，您更想體驗溫泉周遊行程，<Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">箱根（英文）</Link>比較容易自己去，因為一張周遊券就涵蓋整個環線：<Link href="/zh-tw/guides/attractions/hakone-free-pass">箱根周遊券</Link>，從新宿出發 2 日 ¥7,100。若搭乘雲霄飛車才是您此行的主要目的，同一條巴士路線上河口湖站的前一站就是富士急樂園，免費入園，我們的<Link href="/zh-tw/guides/attractions/fuji-q-highland-tickets">富士急樂園門票</Link>攻略比較了一日券與按次付費。巴士訂位資訊、周遊巴士時刻表及天氣預報都需要透過手機查詢，網卡怎麼選請看<Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦</Link>。</p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>停留超過一天？比較富士急的<Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>、小田急的<Link href="/guides/transport/fuji-hakone-pass" hrefLang="en" style={linkStyle}>富士箱根周遊券（英文）</Link>（從新宿出發，含箱根與湖區），以及靜岡側的<Link href="/guides/transport/mt-fuji-shizuoka-area-pass" hrefLang="en" style={linkStyle}>Mt. Fuji-Shizuoka Area Tourist Pass Mini（英文）</Link>。</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>湖邊的兩種單項門票：<Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>富士山全景纜車（英文）</Link>（來回 ¥1,200，2026 年 12 月 7 日至 17 日停駛）與<Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>河口湖音樂盒之森美術館（英文）</Link>（平日 ¥1,800，10:00–17:30）。</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>冬季時，富士山北麓的<Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>富士天滑雪場（英文）</Link>成人一日券平日 ¥5,800、週末 ¥6,800。</p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="東京到河口湖：常見問題" />

        <KlookTourPicks
          heading="由導遊帶領的河口湖一日遊推薦"
          intro="三個從東京出發的河口湖地區一日遊，以及只買座位的巴士，適合不想自己安排轉乘的人。Klook 的價格依日期而變，請至行程頁面查詢預定出發日期的價格及集合地點。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "河口湖富士山景觀溫泉旅館（2026）：6 間旅館（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京五天行程（2026）：每天怎麼排（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "輕井澤一日遊（東京出發．2026）：新幹線 1 小時、單程 ¥5,930（英文）" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "富士山自助一日遊（東京出發．2026）：自己怎麼去（英文）" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日遊（東京出發．2026）：行程怎麼選、五合目看什麼" },
            { href: "/zh-tw/guides/attractions/tokyo-snow-day-trip", title: "東京出發滑雪一日遊、玩雪一日遊 2026-27：富士天、Yeti" },
            { href: "/zh-tw/guides/attractions/fuji-q-highland-tickets", title: "富士急樂園門票 2026：一日券價格、免費入園與優先券" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "箱根一日遊（東京出發．2026）：依時間排的行程、費用與一日遊（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（2026）：要訂什麼、照什麼順序（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點：哪些要先訂、哪些直接去" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 攻略（2026）：價格、值不值得與購買方式" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>優先預訂往返河口湖的交通車票</h2>
            <p className={styles.ctaBannerDesc}>高速巴士是對號座，回東京的最後幾班在傍晚發車，因此，應優先確認並預訂去程及回程車票。Klook 有中文介面，也接受海外信用卡。</p>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看東京–河口湖巴士車票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
