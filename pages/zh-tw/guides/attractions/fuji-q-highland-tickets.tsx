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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  fujiHakoneDayTour,
  fujiQHighlandAdmission,
  fujiQHighlandPass,
  fujiQHighlandQPack,
  fujikawaguchikoHotels,
  fujiPhotographyDayTour,
  kawaguchikoYamanakakoBusTour,
  klookEsim,
  mtFujiPass,
  naritaLimousineBus,
  tokyoMtFujiHighwayBus,
  tokyoStayAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/fuji-q-highland-tickets) section by section as of
// 2026-11-28 (task-jtk-20261128-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (fujiq.jp and bus.fujikyu.co.jp,
// read 23 Nov 2026); nothing is added. Title terms: 富士急樂園門票 and 一日券 — the names Taiwan and
// Hong Kong results use (funtime.com.tw, colatour.com.tw, tw.trip.com, matcha-jp.com/tw,
// wingontravel.com). Ride names stay in English apart from the two whose Japanese kanji name is
// the official one (戰慄迷宮, 絕望要塞).
//
// 2 Dec 2026 (task-jtk-20261202-R01): brought in line with the English page's R01 changes — the
// price calendar (December 2026 ¥7,200–¥7,900, 12 Jan to early Feb 2027 ¥6,000), the official
// date-change and Toku-Q cancellation rules, the where-to-buy table, the Toku-Q Klook cards and the
// January 2027 hours. Figures re-read on fujiq.jp and bus.fujikyu.co.jp on 2 Dec 2026.
//
// 11 Dec 2026 (task-jtk-20261211-R03): mirrors the English R03 re-read — title order "Free Pass,
// Toku-Q Pack, price" (富士急樂園門票 kept for check-i18n), 4-column price table, new stay and
// Tokyo transport sections with tables and Klook cards, after-listings cards, the past 10 Dec
// closure removed, Q-ILLUMI 16:00–19:00 added, FAQ reordered (stay and from-Tokyo questions).
// Figures are the English page's, re-read on fujiq.jp, bus.fujikyu.co.jp, fujikyu-railway.jp and
// highlandresort.co.jp on 11 Dec 2026.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/fuji-q-highland-tickets";
const TITLE = "富士急樂園門票 2026：一日券 Free Pass、Toku-Q Pack 與價格";
const H1 = TITLE;
const DESC =
  "富士急樂園入園 ¥0，一日券 ¥6,000–¥7,900，新宿出發 Toku-Q Pack（巴士 + 一日券）¥11,100，另附官方飯店與東京交通。";

const LAST_CHECKED = "2026-12-11";
const CHECKED = dateLabel(LAST_CHECKED, LOCALE);

const OFFICIAL = {
  ticket: "https://www.fujiq.jp/en/ticket/",
  rides: "https://www.fujiq.jp/en/ticket/attraction.html",
  priority: "https://www.fujiq.jp/en/ticket/priority.html",
  tokuQ: "https://bus.fujikyu.co.jp/otoku/fujiq-beginner/",
  superTokuQ: "https://www.fujiq.jp/event/tokuQpack_2025.html",
  hours: "https://www.fujiq.jp/en/schedule/index.html",
  hotel: "https://www.fujiq.jp/en/relate/index.html",
  bus: "https://bus.fujikyu.co.jp/highway/detail/id/1",
  calendar: "https://www.fujiq.jp/ticket/OP/202612OP.pdf",
  change: "https://www.fujiq.jp/ticket/m08jja0000000fet.html",
};
const TOKYO_BUS_URL = "https://bus.fujikyu.co.jp/highway/detail/id/37";
const TRAIN_URL = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const RAIL_FARE_URL = "https://www.fujikyu-railway.jp/fare/";
const HOTEL_PERKS_URL = "https://www.highlandresort.co.jp/style/";

const QPACK_URL = klookFor(fujiQHighlandQPack.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const lastChecked = { marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// Table 1 (11 Dec 2026, R03): ticket type × what it includes × adult price × where to buy.
// Row 1 is the answer; the rest are as fujiq.jp and bus.fujikyu.co.jp list them.
const priceRows = [
  ["該買哪一種", "大型雲霄飛車 4 次以上 → 一日券（Free Pass）。1–2 次 → 免費入園後按次付費。從東京出發且不自駕 → Toku-Q Pack", "入園 ¥0 · 一日券 ¥6,000 – ¥7,900 · Super Toku-Q Pack ¥11,100", "官方網站或園內售票櫃檯；Toku-Q Pack 在官方網站或電話預約"],
  ["只入園（免費入園券）", "入園；所有遊樂設施皆須在園內售票機另外付費", "免費（¥0）", "售票櫃檯或線上"],
  ["一日券（Free Pass）", "全天無限次搭乘遊樂設施，園方公告不適用的設施除外", "依日期 ¥6,000 – ¥7,900（2026 年 12 月 ¥7,200 – ¥7,900；2027 年 1 月 12 日至 2 月初 ¥6,000）", "官方線上、園內售票櫃檯、Klook"],
  ["Toku-Q Pack（巴士 + 一日券）", "來回直達高速巴士 + 一日券，從東京、靜岡周邊 30 個以上地點及名古屋、京都、大阪出發", "依出發地而定", "富士急官方線上或富士急客服中心（巴士為指定座位）"],
  ["Super Toku-Q Pack（Busta新宿出發）", "新宿來回巴士 + 一日券 + 一項雲霄飛車優先搭乘一次（9:00 – 10:00）", "成人 ¥11,100 · 國高中生 ¥10,700 · 國小學生 ¥7,100", "富士急官方線上"],
  ["優先券（刺激型設施優先搭乘）", "縮短一項設施的等候時間；仍須另外持有一日券或搭乘券", "依設施與時段而定；各年齡同價", "3 天前 18:00 起官方線上販售，或各設施旁的售票機"],
  ["午後券", "13:00 起無限次搭乘", "依日期 ¥4,100 – ¥6,000", "官方線上或園內售票櫃檯"],
  ["Sunset★Night Pass", "營業至 19:00 以後的日期，16:00 起無限次搭乘", "¥3,700 / ¥4,000", "只在當天於園內售票櫃檯販售"],
  ["湯瑪士樂園券", "可搭湯瑪士樂園全部 12 項設施；湯瑪士樂園以外的設施另外付費", "依日期 ¥3,000 – ¥3,500", "官方線上或園內售票櫃檯"],
  ["虛擬排隊一日券（分身君）", "可用 Q-chan App 為指定設施排隊；數量有限，僅限成人至國小學生", "一日券價格 + ¥2,000", "官方線上，販售至前一天"],
  ["大型雲霄飛車搭乘一次", "FUJIYAMA、Takabisha、Eejanaika、ZOKKON、進擊的巨人 THE RIDE（Attack on Titan THE RIDE）", "¥2,000", "園內售票機"],
];

// 「從東京怎麼去富士急？」 — row 1 is the answer. Bus figures from bus.fujikyu.co.jp (id/1, id/37);
// the Fuji Excursion from fujikyu-railway.jp (fare to Fuji-Q Highland worked out from the fare table,
// as on the English page).
const transportRows = [
  ["該選哪一種", "巴士約 1 小時 40 分 · 電車 1 小時 53 – 56 分", "巴士線上 ¥2,000 · 電車 ¥4,130", "重視價格、想在樂園門口下車選巴士；連一日券一起買選 Toku-Q Pack；不想受塞車影響選電車"],
  ["高速巴士，Busta新宿 → 富士急樂園", "約 1 小時 40 分", "¥2,200（線上付款 ¥2,000）", "全車指定座位；一個月前開始販售；部分班次在休園日停駛"],
  ["高速巴士，東京站 / 上野 → 富士急樂園", "從東京站約 1 小時 50 分", "¥2,300", "須事先預約並付款"],
  ["Super Toku-Q Pack，Busta新宿（來回巴士 + 一日券）", "單程約 1 小時 40 分", "巴士與一日券合計 ¥11,100", "含一項雲霄飛車優先搭乘一次（9:00 – 10:00）；預約後不能更改日期"],
  ["富士回遊特急，新宿 → 富士急樂園站", "1 小時 53 – 56 分，不必轉車", "¥4,130（車資 ¥2,510 + 特急費 ¥1,620）", "新宿 7:30、8:30、9:30、10:30 發車（另有季節加開班次）；回程末班 17:44 從富士急樂園站發車"],
];

// Where to stay near the park, from fujiq.jp/en/relate/ and highlandresort.co.jp/style/. Row 1 is the answer.
const stayRows = [
  ["該選哪一種", "—", "想一早搭雲霄飛車選 Highland Resort Hotel & Spa；想看富士山景色、泡溫泉選河口湖的旅館"],
  ["Highland Resort Hotel & Spa（官方飯店）", "與樂園相連；高速巴士站就在飯店前", "平日開園前 15 分鐘、週末與假日開園前 30 分鐘優先入園，退房當天也適用；入住前與退房後可寄放行李；免費停車；富士山站有免費接駁車"],
  ["Highland Station Inn（官方，膠囊旅館）", "富士急樂園站步行 3 分鐘", "含一日券的方案附優先入園"],
  ["Fujisan Station Hotel（官方）", "富士山站步行 2 分鐘，搭電車到富士急樂園 3 分鐘", "依富士急公布的官方飯店住客優惠"],
  ["河口湖的旅館與飯店", "巴士與電車在富士急之後的下一站就是河口湖站", "湖景與富士山景色、溫泉；無樂園優惠"],
];

const ageRows = [
  ["成人（18–64 歲）", "¥6,000 – ¥7,900", "¥4,100 – ¥6,000"],
  ["國中、高中生", "¥5,500 – ¥7,400", "¥3,800 – ¥5,700"],
  ["國小學生", "¥4,400 – ¥5,100", "¥3,500 – ¥4,200"],
  ["幼兒（1 歲以上）", "¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
  ["長者（65 歲以上）", "¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
];

// Pay per ride, from fujiq.jp/en/ticket/attraction.html. Row 1 is the break-even.
const rideRows = [
  ["是否划算", "大型雲霄飛車 3 次 = ¥6,000", "等於一日券最便宜日期的票價；大型雲霄飛車 4 次（¥8,000）在任何日期都比一日券貴"],
  ["FUJIYAMA、Takabisha、Eejanaika、ZOKKON、Attack on Titan THE RIDE", "每次 ¥2,000", "大多數遊客專程前來搭乘的遊樂設施"],
  ["Tondemina、鐵骨番長（Tekkotsubanchou）、Nagashimasuka、富士飛行社（Fuji Airways）、Panic Rock、絕望要塞（Desperation Fortress）、3D Shooting Ride", "每次 ¥1,500", "Tentekomai（同為 ¥1,500）暫停營運至 2027 年 7 月下旬"],
  ["戰慄迷宮（Senritsu Meikyu，廢棄醫院鬼屋）", "每組 ¥4,000 / ¥8,000", "每組最多 4 人；持一日券或午後券 ¥4,000，未持券 ¥8,000；須購買指定時段的門票"],
  ["湯瑪士樂園設施", "每次 ¥500", "或購買湯瑪士樂園券 ¥3,000 – ¥3,500"],
];

// The Toku-Q Pack, the plain pass and the priority ticket side by side. Row 1 is the answer.
const compareRows = [
  ["該選哪一種", "—", "從東京搭巴士：Toku-Q Pack。已在湖區或搭火車前往：一日券。遊客較多的日期：可另外加購優先券。"],
  ["Super Toku-Q Pack（新宿高速巴士總站出發）", "成人 ¥11,100、國高中生 ¥10,700、國小學生 ¥7,100", "來回高速巴士 + 一日券 + 一項雲霄飛車優先搭乘一次（9:00–10:00 使用）"],
  ["Toku-Q Pack（其他出發地）", "依出發地而定", "來回直達巴士 + 一日券，從東京、靜岡周邊 30 個以上地點及名古屋、京都、大阪出發"],
  ["只買一日券", "依日期 ¥6,000 – ¥7,900", "無限次搭乘；不含交通"],
  ["優先券（富士急樂園的快速通關券）", "依設施與時段而定；各年齡同價", "縮短一項設施的等候時間；仍須另外持有一日券或單次搭乘券。3 天前 18:00 起線上販售"],
];

// Where to buy, as on the English page. Row 1 is the answer.
const buyRows = [
  ["在哪裡買", "日期可能變動選官方網站，想用中文結帳或要含巴士的套票選 Klook，當天才決定就到售票櫃檯", "—", "—"],
  ["富士急官方線上（fujiq.jp）", "指定日期，成人依日期 ¥6,000 – ¥7,900", "請事先購買，當天請至售票櫃檯", "不可退票；購買日起 60 天內、使用日當天 23:00 前可更改日期"],
  ["園內售票櫃檯", "與線上相同的日期別票價", "可以；Sunset★Night Pass（16:00 起）只在這裡販售", "購買後不可退票"],
  ["Toku-Q Pack（官方線上或富士急客服中心）", "巴士座位與一日券以同一日期預約，價格依出發地而定", "高速巴士套票須預約", "不可更改日期；取消手續費 10 天前至 2 天前 10%，前一天起 20%，發車後不退款"],
  ["Klook", "一日券、入園券或 Q Pack（一日券 + 巴士）", "依商品而定", "依商品而定，結帳前請確認條件"],
];

// Directly under the Toku-Q answer: Klook's Tokyo-departure bus options and a coach day tour.
const tokuQCards: KlookSameDayCard[] = [
  {
    label: "富士急樂園 Q Pack（一日券 + 高速巴士）",
    ctaLabel: "查看 Q Pack（一日券 + 巴士）→",
    url: QPACK_URL,
    kind: "一日券 + 巴士",
    why: "相當於 Toku-Q Pack 的 Klook 商品，可用中文介面預訂一日券與新宿或上野出發的來回高速巴士。",
  },
  {
    label: "東京–富士山高速巴士",
    ctaLabel: "查看富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "只預約巴士座位，適合在園內購買一日券或按次付費的旅客。巴士在河口湖之前停靠富士急樂園。",
  },
  {
    label: "東京出發富士山風景攝影一日遊",
    ctaLabel: "查看富士山一日遊 →",
    url: klookFor(fujiPhotographyDayTour.url, LOCALE),
    kind: "一日遊",
    why: "適合同行者中不搭雲霄飛車的人：從東京搭巴士遊覽新倉山淺間公園五重塔、河口湖與忍野八海。",
  },
];

const hoursRows = [
  ["簡答", "9:00 或 10:00 開園，17:00 – 19:00 閉園", "營業時間依日期而異，出發前請查看當月營業時間表"],
  ["2026 年 12 月平日（至 25 日）", "10:00 – 17:00", "Q-ILLUMI 燈飾每個營業日 16:00 – 19:00"],
  ["2026 年 12 月週末", "9:00 – 18:00", "12 月 12–13 日、19–20 日"],
  ["2026 年 12 月 26 – 30 日", "9:00 – 19:00", "12 月 31 日自 9:00 起營業至隔天 1:00"],
  ["2027 年 1 月", "1 月 1–2 日 9:00 – 19:00，之後大多 10:00 – 17:00", "1 月 13–14 日、20–21 日、27–28 日休園"],
  ["施工暫停營運的設施", "—", "Tentekomai 2026 年 10 月 5 日至 2027 年 7 月下旬（預定）；摩天輪 2026 年 11 月 9 日至 2027 年 1 月 31 日；Red Tower 暫停營運"],
];

// Under the price table: the bus bundle and bus seat, the lakes tour and a night at the lake.
const priceTableCards: KlookSameDayCard[] = [
  {
    label: "富士急樂園 Q Pack（一日券 + 高速巴士）",
    ctaLabel: "在 Klook 查看富士急 Q Pack →",
    url: QPACK_URL,
    kind: "一日券 + 巴士",
    why: "一日券加上新宿或上野出發的來回高速巴士，整合為一張電子憑證，可用中文介面結帳。",
  },
  {
    label: "東京–富士山高速巴士",
    ctaLabel: "查看富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "僅含巴士車票，適合入園後按次購票，或打算在園內購買一日券的旅客。這班巴士停靠富士急樂園與河口湖。",
  },
  {
    label: "河口湖與山中湖溫泉一日巴士遊（東京出發）",
    ctaLabel: "查看河口湖巴士一日遊 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日遊",
    why: "適合同行旅客中比起遊樂設施更喜歡欣賞湖景的人：在導遊帶領下，搭乘巴士遊覽富士山同一側的湖區。",
  },
  {
    label: "富士河口湖飯店",
    ctaLabel: "查看富士河口湖飯店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "飯店",
    why: "從新宿出發的巴士停靠富士急樂園後，下一站就是河口湖站，在湖邊住一晚，就能把一天的樂園行程延長成兩天。",
  },
];

// Under the stay table: the lake hotels and the coach tour for the next day.
const stayCards: KlookSameDayCard[] = [
  {
    label: "富士河口湖飯店",
    ctaLabel: "查看富士急與湖畔周邊飯店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "飯店",
    why: "Klook 的富士河口湖飯店頁面，可依您的日期比較樂園與河口湖周邊的客房。",
  },
  {
    label: "河口湖與山中湖溫泉一日巴士遊（東京出發）",
    ctaLabel: "查看河口湖巴士一日遊 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日遊",
    why: "住一晚的話，第二天就能留給湖區：在導遊帶領下搭巴士遊覽富士山同一側的湖區。",
  },
];

// Under the Tokyo transport table: the bus seat and the lakes tour.
const transportCards: KlookSameDayCard[] = [
  {
    label: "東京–富士山高速巴士",
    ctaLabel: "查看東京–富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "只預約巴士座位，可用中文介面預訂。巴士在河口湖站之前停靠富士急樂園。",
  },
  {
    label: "河口湖與山中湖溫泉一日巴士遊（東京出發）",
    ctaLabel: "查看河口湖巴士一日遊 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日遊",
    why: "適合同行者中比起搭乘設施更想看湖景的人：在導遊帶領下搭巴士遊覽河口湖與山中湖一整天。",
  },
];

// Under the three Klook park listings: the same-day bookings — lakes tour, hotel, bus and eSIM.
const afterListingCards: KlookSameDayCard[] = [
  {
    label: "河口湖與山中湖溫泉一日巴士遊（東京出發）",
    ctaLabel: "查看河口湖巴士一日遊 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日遊",
    why: "搭巴士遊覽這趟旅程的湖區，可安排在造訪樂園的前一天或後一天。",
  },
  {
    label: "富士河口湖飯店",
    ctaLabel: "查看富士河口湖飯店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "飯店",
    why: "在樂園附近住一晚，就能選擇附優先入園的飯店或湖景客房，也不必趕 17:44 的末班電車。",
  },
  {
    label: "東京–富士山高速巴士",
    ctaLabel: "查看東京–富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "只預約東京出發的巴士座位，適合另外購買一日券的旅客。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "優先券在 3 天前開始線上販售，虛擬排隊也要用 Q-chan App，所以當天需要一支有行動數據的手機。",
  },
];

const whoFor = [
  {
    title: "適合買 Toku-Q Pack / Q Pack 的情況",
    desc: "您從東京出發且不自駕。兩種套票皆包含一日券與來回高速巴士車票，整天行程只需購票一次，不必分三次購買，而且巴士會直接停靠樂園的巴士站，不必在車站再轉車。",
  },
  {
    title: "只買一日券的情況",
    desc: "您已在富士五湖一帶，或搭火車前往，而且會搭乘大型雲霄飛車 4 次以上。成人一日券 ¥6,000 至 ¥7,900；大型雲霄飛車每次 ¥2,000，搭 4 次就是 ¥8,000。",
  },
  {
    title: "只入園的情況",
    desc: "您此行的主要目的並非搭乘遊樂設施。富士急免費入園，可以在園內售票機按設施付費。如果是為了富士山景色、火影忍者與湯瑪士區域，或只想搭一兩項雲霄飛車，這是合適的做法。",
  },
];

const steps = [
  {
    title: "先確認入園免費，一日券則適用於遊樂設施",
    desc: `富士急官方票價頁面寫明樂園免費入園，搭乘券在園內售票機販售。所以要決定的不是要不要買門票，而是要買一日券還是按次付費。${CHECKED}確認。`,
  },
  {
    title: "確認預計入園當天的票價，而非最低票價",
    desc: `票價依日期而定：成人一日券 ¥6,000 至 ¥7,900，13:00 起可用的午後券 ¥4,100 至 ¥6,000。富士急公布每月票價表，編列預算前請先查實際前往日期的價格。${CHECKED}確認。`,
  },
  {
    title: "購買一日券前，先確認前往樂園的交通方式",
    desc: "套票與單獨購買一日券的差別在於是否包含交通。Toku-Q Pack 與 Klook 的 Q Pack 含東京出發的來回高速巴士，單買一日券則不含。如果搭火車前往（JR 到大月，再轉富士急行線到富士急樂園站），只買一日券就夠了。",
  },
  {
    title: "查看當天的營業時間與暫停營運的設施",
    desc: `營業時間依日期而異：12 月大多數平日 10:00 至 17:00，12 月週末 9:00 至 18:00，每月營業時間表也會列出各日期暫停營運的設施。Tentekomai 因施工暫停營運至 2027 年 7 月下旬。${CHECKED}確認。`,
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "2026 年富士急樂園門票多少錢？",
    a: `富士急樂園免費入園，搭乘遊樂設施才需要付費：一日券 18–64 歲成人 ¥6,000 至 ¥7,900、國高中生 ¥5,500 至 ¥7,400、國小學生 ¥4,400 至 ¥5,100、1 歲以上幼兒與 65 歲以上長者 ¥2,100 至 ¥2,600。依官方票價日曆，成人一日券 2026 年 12 月為 ¥7,200 至 ¥7,900，2027 年 1 月 12 日至 2 月初為 ¥6,000。13:00 起可用的午後券成人 ¥4,100 至 ¥6,000。大型雲霄飛車搭乘一次 ¥2,000。以上為${CHECKED}於 fujiq.jp 確認的票價。`,
  },
  {
    q: "Toku-Q Pack 是什麼？",
    a: `富士急推出的套票：往返富士急樂園的直達高速巴士加上一日券（Free Pass），從東京、靜岡周邊 30 個以上地點及名古屋、京都、大阪出發，價格依出發地而定。從新宿高速巴士總站（Busta新宿）出發的 Super Toku-Q Pack 另包含一次於 9:00 至 10:00 優先搭乘指定雲霄飛車的資格，成人 ¥11,100、國高中生 ¥10,700、國小學生 ¥7,100；巴士線上票價與一日券分開購買則需 ¥10,000 至 ¥11,900。Toku-Q Pack 在富士急官方線上網站或富士急客服中心販售。Klook 的 Q Pack 是另一種一日券加巴士的商品。${CHECKED}於 fujiq.jp 與 bus.fujikyu.co.jp 確認。`,
  },
  {
    q: "富士急樂園入園免費嗎？",
    a: `是的。官方票價頁面寫明富士急樂園免費入園（免費入園券 ¥0），遊客在園內售票機購買搭乘券。同行者中不搭設施的人可以免費入園，看看樂園與富士山景色。${CHECKED}確認。`,
  },
  {
    q: "富士急樂園附近住哪裡好？",
    a: `富士急的官方飯店 Highland Resort Hotel & Spa 與樂園相連：住客平日可在開園前 15 分鐘、週末與假日在開園前 30 分鐘優先入園（退房當天也適用），入住前與退房後可寄放行李，並可免費停車；不過搭乘設施仍須另外持有一日券或搭乘券。富士急樂園站步行 3 分鐘的 Highland Station Inn，含一日券的方案附優先入園。想看富士山景色、泡溫泉的話，可住在再往前一站的河口湖。${CHECKED}於 highlandresort.co.jp 與 fujiq.jp 確認。`,
  },
  {
    q: "從東京怎麼去富士急樂園？",
    a: `搭富士急高速巴士：從新宿高速巴士總站（Busta新宿）約 1 小時 40 分，¥2,200（線上付款 ¥2,000）；從東京站約 1 小時 50 分，¥2,300。巴士在河口湖站之前停靠樂園門前。搭電車的話，富士回遊特急從新宿直達富士急樂園站，需 1 小時 53 至 56 分，¥4,130（車資 ¥2,510 加特急費 ¥1,620），每天上午 4 班，回程末班 17:44 發車。Toku-Q Pack 則將來回巴士與一日券合為一張套票。${CHECKED}於富士急巴士與富士急行網站確認。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "富士急一日券（Free Pass）值得買嗎？還是按次付費比較好？",
    a: `先算算您打算搭乘幾次大型雲霄飛車。FUJIYAMA、Takabisha、Eejanaika、ZOKKON 與 Attack on Titan THE RIDE 每次 ¥2,000，搭乘 3 次需 ¥6,000，等於一日券的最低價；搭乘 4 次則需 ¥8,000，比任何日期的一日券（¥6,000 至 ¥7,900）都貴。搭乘 4 次以上就買一日券，只搭一兩項就按次付費。搭乘價格為${CHECKED}於 fujiq.jp 確認。`,
  },
  {
    q: "富士急樂園門票可以在哪裡事先購買？",
    a: `可在富士急官方線上售票網站或 Klook 購買。官方網站以與園內售票櫃檯相同的日期別票價販售一日券、午後券與湯瑪士樂園券，不能退票，但可在購買日起 60 天內、預約日期當天 23:00 前更改使用日期。Klook 以中文介面販售一日券、入園券與含巴士的 Q Pack。Toku-Q Pack 在富士急官方網站或富士急客服中心販售。${CHECKED}確認。`,
  },
  {
    q: "富士急樂園有快速通關券嗎？",
    a: `有，富士急稱為優先券（Priority Ticket）。可縮短其中一項指定熱門遊樂設施的等候時間，價格依設施與時段而定，各年齡同價，線上售票自使用日期前 3 天的 18:00 開始，至指定使用時段前 60 分鐘截止，數量有限。您仍需另外持有一日券或搭乘券。至於可在正式開園前入園的優先入園一日券，2026 年 12 月 1 日至 2027 年 2 月 5 日暫停販售。${CHECKED}確認。`,
  },
  {
    q: "富士急樂園的營業時間是幾點？",
    a: `依日期而異。2026 年 12 月大多數平日 10:00 至 17:00、週末 9:00 至 18:00；12 月 26 日至 30 日為 9:00 至 19:00，12 月 31 日營業至隔天 1:00。2027 年 1 月大多為 10:00 至 17:00，1 月 13 日至 28 日每週三、週四休園。富士急會公布每月營業時間表與每天暫停營運的設施。${CHECKED}於 fujiq.jp 確認。`,
  },
  {
    q: "富士急樂園有哪些代表性的雲霄飛車？",
    a: "號稱「King of Coasters」的 FUJIYAMA、四次元超級雲霄飛車 Eejanaika、號稱最陡的雲霄飛車 Takabisha，以及 ZOKKON，每次搭乘費用皆為 ¥2,000。空中雲霄飛車 Tentekomai 因興建新設施，2026 年 10 月 5 日至 2027 年 7 月下旬（預定）暫停營運。園內也有以火影忍者（NARUTO）、湯瑪士小火車與 San-X 角色為主題的區域。",
  },
  {
    q: "在富士急樂園看得到富士山嗎？",
    a: "樂園位於河口湖附近的富士山腳下，天氣晴朗時富士山就在樂園背後。和富士五湖其他地方一樣，能否看到取決於天氣，相較於盛夏，在涼爽乾燥的季節更容易看到富士山。建議選擇天氣預報為晴天的日期前往，但這並不代表一定能看到富士山。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "新宿周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "前往河口湖的高速巴士可在新宿搭乘，住在新宿的話，一早就能步行至巴士站，搭車前往樂園。",
  },
  {
    label: "河口湖與山中湖溫泉一日巴士遊（東京出發）",
    ctaLabel: "查看河口湖巴士一日遊 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    why: "同一條路線上的湖區，由導遊帶您從東京玩一天；如果湖景和雲霄飛車一樣重要，可以安排在造訪樂園的前一天或後一天。",
  },
  {
    label: "富士山與箱根一日遊（東京出發）",
    ctaLabel: "查看一日遊 →",
    url: klookFor(fujiHakoneDayTour.url, LOCALE),
    why: "從東京出發一日遊覽富士山的另一種選擇，同一輛巴士也會到箱根，適合同行旅客中不打算搭乘遊樂設施的人。",
  },
  {
    label: "成田機場利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "可放大件行李、開往東京市中心各站的機場巴士，抵達當天即可直接前往飯店，方便之後出發前往樂園；請先確認停靠站清單。",
  },
];

const parkPicks = [
  withKlookLocale(fujiQHighlandQPack, LOCALE, {
    title: "富士急樂園 Q Pack（一日券 + 高速巴士）",
    desc: "無限次搭乘的一日券加上新宿或上野出發的來回高速巴士，整天行程只需購票一次",
  }),
  withKlookLocale(fujiQHighlandPass, LOCALE, {
    title: "富士急樂園一日券（Free Pass）",
    desc: "只買一日券，適合自行前往河口湖的人",
  }),
  withKlookLocale(fujiQHighlandAdmission, LOCALE, {
    title: "富士急樂園入園券",
    desc: "只入園、不含一日券，適合為了富士山景色與主題區域前往的人",
  }),
];

const transportPicks = [
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "東京–富士山高速巴士",
    desc: "從東京直達河口湖、富士急樂園與富士山站的巴士，僅包含巴士車票，不含跟團行程",
  }),
  withKlookLocale(mtFujiPass, LOCALE, {
    title: "Mt. Fuji Pass（1、2 或 3 日）",
    desc: "富士五湖周邊巴士與電車無限次搭乘，含纜車與遊湖船，適合不跟團的自由行旅客",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "富士急樂園門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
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
              <tr key={r} style={boldFirst && r === 0 ? { fontWeight: 700 } : undefined}>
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

const checkedLine = (...urls: string[]) => `最後確認：${LAST_CHECKED}。資料來源：${urls.join("、")}`;

export default function ZhTwFujiQHighlandTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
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
            入園免費，您只需支付遊樂設施的搭乘費用。一日券、包含一日券與巴士車票的 Toku-Q Pack，或每次 ¥2,000
            的雲霄飛車單次搭乘券，哪一種比較便宜，取決於您想搭幾項設施。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價", "免費入園"].map((t) => (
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
            <strong>富士急樂園免費入園，成人一日券（Free Pass）依官方日期票價日曆為 ¥6,000 至 ¥7,900</strong>，2026 年 12 月為 ¥7,200 至 ¥7,900，2027 年 1 月 12 日至 2 月初為 ¥6,000。<strong>Toku-Q Pack 是在一日券之外加上來回直達高速巴士的套票</strong>：從 Busta新宿出發的 Super Toku-Q Pack 成人 ¥11,100，另含一次雲霄飛車優先搭乘；巴士線上票價（單程 ¥2,000）與一日券分開購買則需 ¥10,000 至 ¥11,900。不買一日券的話，大型雲霄飛車每次 ¥2,000，搭 4 次以上就是買一日券比較便宜。以上為{CHECKED}於 fujiq.jp 與 bus.fujikyu.co.jp 確認的票價。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>入園</p>
                <p className={styles.verdictStatValue}>免費</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日券（成人）</p>
                <p className={styles.verdictStatValue}>¥6,000 – ¥7,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>大型雲霄飛車一次</p>
                <p className={styles.verdictStatValue}>¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>從東京出發</p>
                <p className={styles.verdictStatValue}>Toku-Q / Q Pack（一日券 + 巴士）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>簡單說：</strong>不用買入園門票，入園是免費的。會搭乘大型雲霄飛車 4 次以上就買一日券，午餐後才抵達的話，就買午後券，或不事先購票，入園後再到售票機購買單次搭乘券。從東京出發且不自駕，請購買附來回巴士的一日券：富士急的 Toku-Q Pack 或
              Klook 的 Q Pack。以上為{CHECKED}於 fujiq.jp 確認的票價。
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看富士急 Q Pack →
            </KlookLink>
          </div>
        </div>

        <HotelStayBlock city="kawaguchiko" areas={["fujiQ", "kawaguchikoStation", "lakeKawaguchi"]} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>富士急樂園門票多少錢？</h2>
          <p className={styles.bodyText}>
            入園免費；一日券（Free Pass）成人依日期 ¥6,000 至 ¥7,900；新宿出發、含來回巴士的 Super Toku-Q Pack ¥11,100；大型雲霄飛車每次 ¥2,000。各種票券的內容與購買管道如下：
          </p>
          <Table head={["票種", "內容", "成人票價", "購買管道"]} rows={priceRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.superTokuQ, OFFICIAL.tokuQ, OFFICIAL.priority, OFFICIAL.rides)}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            各年齡的一日券與午後券票價
          </h3>
          <Table head={["年齡區分", "一日券", "午後券（13:00 起）"]} rows={ageRows} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            園方依日期訂定票價，並公布每月票價表，請確認預計造訪當天的票價。幼兒可在線上購買 QR 碼門票，或當天在售票櫃檯購買。
          </p>
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket)}
          </p>
        </section>

        <KlookSameDayCards
          heading="安排樂園這一天：附巴士的一日券、只買巴士、湖區一日遊，或在湖邊住一晚"
          cards={priceTableCards}
          footnote={
            <>
              想找能從客房欣賞富士山景色的湖畔旅館，請看{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">
                河口湖富士山景觀旅館（英文）
              </Link>
              。
            </>
          }
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>入園</span>
          <h2 className={styles.sectionTitle}>富士急入園免費嗎？</h2>
          <p className={styles.bodyText}>
            是的。富士急樂園官方票價頁面寫明樂園免費入園：免費入園券 ¥0，可在售票櫃檯或線上申請，入園後可至園內售票機購買各項遊樂設施的搭乘券，或使用一日券搭乘。這在日本大型樂園中很少見，對同行成員喜好不同的旅遊團體來說相當方便：不搭設施的人可以免費入園，欣賞富士山景色以及火影忍者、湯瑪士樂園與
            San-X 區域。{CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            樂園的主角是雲霄飛車：號稱「King of Coasters」的 FUJIYAMA、四次元的 Eejanaika、陡降的 Takabisha，以及
            ZOKKON。空中雲霄飛車 Tentekomai 因興建新設施，2026 年 10 月 5 日至 2027 年 7 月下旬（預定）暫停營運。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日券或按次付費</span>
          <h2 className={styles.sectionTitle}>富士急一日券與按次付費，哪個比較便宜？</h2>
          <p className={styles.bodyText}>
            搭乘大型雲霄飛車達 4 次以上，購買一日券比較划算：4 次 ¥2,000 共 ¥8,000，高於一日券最高價 ¥7,900；3 次是 ¥6,000，等於最低價。官方設施價目表的搭乘價格如下：
          </p>
          <Table head={["設施", "每次價格", "備註"]} rows={rideRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.rides)}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Toku-Q Pack</span>
          <h2 className={styles.sectionTitle}>Toku-Q Pack 是什麼？</h2>
          <p className={styles.bodyText}>
            Toku-Q Pack（Toku Q Pack，得Qパック）是富士急的套票，內容是往返富士急樂園的直達高速巴士加上一日券，價格依出發地而定。從新宿高速巴士總站出發的
            Super Toku-Q Pack 另包含一次於 9:00 至 10:00 優先搭乘指定雲霄飛車的資格，成人 ¥11,100。比較一下：新宿巴士線上購票（單程
            ¥2,000）再另外買一日券，依日期合計 ¥10,000 至 ¥11,900。
          </p>
          <p className={styles.bodyText}>
            Toku-Q Pack 在富士急官方線上網站或富士急客服中心販售，從東京、靜岡周邊 30 個以上地點及名古屋、京都、大阪出發。預約後不能更改使用日期，須重新預約並取消原預約；取消手續費為使用日 10
            天前至 2 天前 10%，前一天起至發車前 20%。{CHECKED}確認。
          </p>
          <KlookSameDayCards
            heading="在 Klook 預訂東京出發：一日券 + 巴士、只買巴士、富士山一日遊"
            cards={tokuQCards}
            adPlacement="tokuq-cards"
          />
          <Table head={["選項", "價格", "內容"]} rows={compareRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.superTokuQ, OFFICIAL.tokuQ, OFFICIAL.change, OFFICIAL.priority, OFFICIAL.bus)}
          </p>
          <p className={styles.bodyText}>
            優先券是樂園的快速通關券：可縮短富士急樂園指定遊樂設施（包括 FUJIYAMA、ZOKKON、Takabisha 與 Eejanaika）中其中一項的等候時間，各年齡同價，數量有限，每次最多購買
            10 張；線上售票自使用日期前 3 天的 18:00 開始，至指定使用時段前 60 分鐘截止，或當天在各設施旁的售票機購買。優先券不能取代一日券，您仍須另外持有一日券或搭乘券。{CHECKED}確認。
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>票種選擇</span>
          <h2 className={styles.sectionTitle}>Toku-Q Pack、一日券，還是什麼都不買？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>事先購票</span>
          <h2 className={styles.sectionTitle}>富士急門票可以在哪裡事先購買？</h2>
          <p className={styles.bodyText}>
            日期可能變動的話，請在富士急官方網站購買，購買日起 60 天內可更改使用日期。想用中文介面結帳，或想買一日券加巴士的套票，選
            Klook；園內售票櫃檯則以相同的日期別票價，當天販售同樣的一日券。
          </p>
          <Table head={["購買管道", "日期與票價", "當天購買", "取消或更改"]} rows={buyRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.change, OFFICIAL.tokuQ)}
          </p>
          <p className={styles.bodyText}>
            官方網站另有僅限線上的優先入園一日券與虛擬排隊一日券（販售至前一天）。官方門票購買後不能退票、不能部分取消，也不能更改人數或年齡區分。{CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            Klook 販售一日券、入園券與 Q Pack（一日券加上新宿或上野出發的來回高速巴士），可用中文介面結帳。富士急樂園一日遊也能安排在東京一週的行程中：
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en">
              東京 7 天行程（英文）
            </Link>
            把富士山之旅排在第 6 天，
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices">
              日本景點門票價格表
            </Link>
            則把富士急和其他大型樂園放在一起比較。
          </p>
        </section>

        <KlookTourPicks
          heading="Klook 上的三種富士急商品，依推薦順序"
          intro="三種票券皆適用於富士急樂園，差別在於是否包含交通與遊樂設施的搭乘費用。從東京出發選 Q Pack，搭火車前往選一日券，如果是為了景色和主題區域而不是雲霄飛車，就選入園券。"
          tours={parkPicks}
        />
        <KlookSameDayCards
          heading="同一天：湖區一日遊、在附近住一晚、巴士與行動數據"
          cards={afterListingCards}
          adPlacement="after-listings"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>富士急樂園附近住哪裡？</h2>
          <p className={styles.bodyText}>
            <strong>Highland Resort Hotel &amp; Spa</strong> 是富士急的官方飯店，與樂園相連，住客可從飯店地下樓層經住客專用入口入園：平日開園前 15 分鐘、週末與假日開園前 30 分鐘，退房當天也適用。如果比起早點入園更想要湖景與溫泉，巴士與電車的下一站就是河口湖。
          </p>
          <Table head={["住宿", "位置", "住客的樂園優惠"]} rows={stayRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(HOTEL_PERKS_URL, OFFICIAL.hotel)}
          </p>
          <p className={styles.bodyText}>
            飯店的優先入園只讓您提早進場，並不包含搭乘：仍須另外持有一日券或搭乘券，而且這段提早入園的時間只有部分設施營運。客房 15:00 起可使用，可以回房間休息後再回到樂園。飯店有湯瑪士、火影忍者與角落小夥伴主題客房；隔壁的富士山溫泉（Fujiyama Onsen）因施工暫停營業，恢復時間未定，期間飯店安排住客改至富士山飯店（Hotel Mount Fuji）泡湯。{CHECKED}確認。
          </p>
          <KlookSameDayCards
            heading="在樂園附近住一晚，隔天遊覽湖區"
            cards={stayCards}
            adPlacement="stay-cards"
          />
          <p className={styles.bodyText}>
            如果您比起一早搭乘遊樂設施，更重視景觀與溫泉，再往前一站就是河口湖，
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">
              河口湖富士山景觀旅館（英文）
            </Link>
            比較了那裡的 6 間旅館。帶孩子旅行的話，
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">
              東京親子行程（英文）
            </Link>
            介紹如何將一日遊安排在迪士尼與室內景點的行程之間。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>營業時間</span>
          <h2 className={styles.sectionTitle}>富士急樂園的營業時間是幾點？</h2>
          <p className={styles.bodyText}>
            富士急依日期在 9:00 或 10:00 開園，17:00 至 19:00 之間閉園，園方也設有休園日：2027 年 1 月 13 日至 28 日的每週三、週四。
          </p>
          <Table head={["時期", "營業時間", "備註"]} rows={hoursRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.hours)}
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>富士急樂園門票購票步驟</h2>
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

        <BookingEsimCard lead="富士急門票買好了？出發前先準備好行動數據。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從東京怎麼去富士急？</h2>
          <p className={styles.bodyText}>
            搭富士急高速巴士：從 Busta新宿約 1 小時 40 分，¥2,200（線上付款 ¥2,000），從東京站約 1 小時 50 分，¥2,300，在樂園門前下車。搭電車的話，富士回遊特急從新宿直達富士急樂園站，需 1 小時 53 至 56 分，¥4,130，不必轉車，也不受塞車影響。
          </p>
          <Table head={["路線", "所需時間", "成人單程票價", "備註"]} rows={transportRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.bus, TOKYO_BUS_URL, OFFICIAL.superTokuQ, TRAIN_URL, RAIL_FARE_URL)}
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            到富士急樂園站的電車票價，是以新宿–河口湖合計 ¥4,200，扣除富士急行票價表上大月–河口湖與大月–富士急樂園的票價差 ¥70 計算而得。富士回遊全車指定座位，一個月前的 10:00 開始販售。巴士遇到塞車時車程可能更長。
          </p>
          <KlookSameDayCards
            heading="從東京出發：只買巴士座位，或搭巴士遊湖區"
            cards={transportCards}
            adPlacement="transport-cards"
          />

          <p className={styles.bodyText}>
            正因為有這個差別，才會有含巴士的套票，而一日往返通常也是套票比較划算：巴士在樂園門口下車、回程也從那裡上車，不必配合大月站的轉乘時間。如果想保留彈性，
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={textLink}>
              富士山自由行一日遊（英文）
            </Link>
            介紹不含樂園門票的同一條路線，
            <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" hrefLang="en" style={textLink}>
              東京出發河口湖一日遊（英文）
            </Link>
            介紹再往前一站的湖區，
            <Link href="/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo" style={textLink}>
              東京出發富士山一日遊比較
            </Link>
            則適合同行者中想去五合目的人。
          </p>
        </section>

        <KlookTripPrep
          label="同日行程推薦"
          heading="前往富士急樂園當天，還有哪些行程值得預訂？"
          intro="樂園門票決定了這一天的行程，出發的住宿地點與樂園兩側的湖區，是這趟旅程需要的其他預訂。"
          items={tripPrepItems}
        />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="富士急樂園常見問題" />

        <KlookTourPicks
          heading="Q Pack 以外的交通選擇"
          intro="如果您已經有一日券，或比起雲霄飛車更想遊覽富士五湖，以下兩種選擇可滿足您的交通需求：高速巴士停靠富士急樂園與河口湖，周遊券則可在抵達後搭乘當地巴士與電車。"
          tours={transportPicks}
        />

        <p className={styles.bodyText}>
          富士急巴士的出發地新宿，也是
          <Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en">
            東京住宿區域攻略（英文）
          </Link>
          推薦給第一次去東京旅客的住宿區域。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            還想多看看樂園周邊的湖區嗎？富士急的
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>
              Mt. Fuji Pass（英文）
            </Link>
            可在 1 至 3 天內搭乘富士山周邊的巴士與電車。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            附近的河口湖畔有來回 ¥1,200 的
            <Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>
              富士山全景纜車（英文）
            </Link>
            ，以及平日 ¥1,800 的
            <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>
              河口湖音樂盒之森美術館（英文）
            </Link>
            。
          </p>
        </section>
        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "東京出發河口湖一日遊（2026）：路線、車資與一天能玩什麼（英文）" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "東京出發富士山自由行一日遊（2026）（英文）" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "東京出發富士山一日遊比較" },
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票：票價與購票方式" },
            { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", title: "環球影城快速通關 2026：種類、價錢、購買方式" },
            { href: "/zh-tw/guides/attractions/sanrio-puroland-tickets", title: "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：票價與購票方式（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京必去景點：哪些要先訂、哪些直接去" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票攻略" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一次購齊整天行程所需票券</h2>
            <p className={styles.ctaBannerDesc}>
              Q Pack 將一日券與新宿或上野出發的來回高速巴士整合為一張電子憑證，可用中文介面結帳，不必分別購買巴士車票與一日券，即可安排當天來回的行程。
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              查看富士急 Q Pack →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
