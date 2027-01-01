import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TokyoDisneyHotelsIntl, {
  ACCESS_BUS_URL,
  CANCEL_FAQ_URL,
  DEPOSIT_FAQ_URL,
  DH_PRIVILEGE_URL,
  GUIDE_URL,
  HANEDA_LINE_URL,
  HANEDA_TIMETABLE_URL,
  HAPPY_ENTRY_URL,
  HOTEL_URL,
  L,
  NARITA_LINE_URL,
  NARITA_TIMETABLE_URL,
  PRIVILEGE_URL,
  RAILWAY_URL,
  RESERVATION_URL,
  RESORT_LINE_URL,
  TICKET_URL,
  dates,
  type TokyoDisneyHotelsCopy,
} from "../../../../components/TokyoDisneyHotelsIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import {
  disneyAmbassadorHotelKlook,
  hiltonTokyoBayKlook,
  luggageDeliveryCards,
  sheratonGrandeTokyoBayKlook,
  tokyoDisneyCelebrationHotelKlook,
  tokyoDisneyHotelsTripPrep,
  tokyoDisneylandHotelKlook,
  tokyoDisneySeaMiraCostaKlook,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese (Singapore / Malaysia) edition of /guides/attractions/tokyo-disney-hotels
 * (task jtk-20270102-TR02): the same blocks, tables (16 hotels, 8 benefit rows, 9 Good Neighbor
 * Hotels, 6 Klook hotels, 13 bus stops, 7 booking rows), FAQ (5) and Klook / Trip.com / Agoda
 * buttons as the English page, in the same order; the layout is components/TokyoDisneyHotelsIntl.tsx.
 * Every figure, date and source is the English page's.
 *
 * Names follow the resort's own Simplified Chinese site (tokyodisneyresort.jp/sc/, read 2 Jan
 * 2027), with one change: that site writes 大饭店／饭店 as the generic word and in the Disney Hotel
 * names, while this page uses 酒店, the word Singapore / Malaysia readers search with (东京迪士尼
 * 乐园酒店, 迪士尼大使酒店, 东京迪士尼海洋观海景酒店, 东京迪士尼海洋梦幻泉乡酒店（豪华馆／梦幻馆）,
 * 东京迪士尼度假区玩具总动员酒店, 东京迪士尼乐祥酒店; categories 迪士尼酒店（奢华型／豪华型／舒适型／
 * 超值型）、公认酒店、好伙伴酒店、好邻居酒店, where the sc site has 公认饭店／好伙伴饭店／好邻居饭店).
 * The six Official Hotels keep their own official proper names (东京湾喜来登大饭店, 希尔顿东京湾大饭店,
 * 舞滨豪景酒店, 东京湾舞滨日航大酒店, 东京湾大仓饭店, 东京湾舞滨酒店 珐尔斯特度假村). Partner and
 * Good Neighbor Hotels stay in English as on the sc site (相铁 Grand Fresa 东京湾有明 excepted).
 * Also from the sc site: 欢乐优先入园, 迪士尼度假区巡游巴士, 迪士尼度假区线, 海滨站, 度假区大门站.
 * Title term: 东京迪士尼酒店. Klook ad id: the spare list in data/klook-adids.json was empty, so the
 * page publishes on the ?aid=119070 fallback.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-disney-hotels";
const D = dates(LOCALE);
const EN = "（英文）";

const TICKETS = "/zh-cn/guides/attractions/tokyo-disney-tickets";
const SEA_TICKETS = "/zh-cn/guides/attractions/tokyo-disneysea-tickets";
const AIRPORT = "/zh-cn/guides/transport/tokyo-airport-transfer";
const LIMO = "/guides/transport/tokyo-airport-limousine-bus";
const KIDS = "/guides/attractions/tokyo-itinerary-with-kids";
const STAY_TOKYO = "/guides/attractions/where-to-stay-in-tokyo";

const src = (...urls: string[]) => urls.join(", ");

const official = "免费接驳巴士到海滨站，再换乘迪士尼度假区线（¥300）";
const officialPerk = "提前联系酒店可在酒店购买园区门票，无欢乐优先入园";
const dlPerk = "欢乐优先入园：迪士尼乐园提早 15 分钟";
const seaPerk = "欢乐优先入园：迪士尼乐园提早 15 分钟，迪士尼海洋提早 5 至 15 分钟";

const TRIP_PREP_ZH_CN: Partial<KlookTripPrepItem>[] = [
  {
    label: "东京迪士尼度假区周边酒店",
    ctaLabel: "查看迪士尼周边酒店 →",
    why: "如果上面的酒店在你的日期已订满，可以在这里查看度假区周边的其他酒店，包括公认酒店与好伙伴酒店。",
  },
  {
    label: "东京迪士尼度假区一日护照（迪士尼乐园或迪士尼海洋）",
    ctaLabel: "查看一日护照 →",
    why: "客房不含园区门票，而且每张门票都只限一个日期、一座园区，所以你的日期一开放就尽快购买。",
  },
  {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "羽田机场的商品页面将东京迪士尼度假区列为目的地之一，你可以把行李放进巴士行李舱，直接到度假区。",
  },
  {
    label: "成田机场利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    why: "从成田机场出发，也有同一家运营公司的巴士可把行李放进行李舱。各路线的目的地不同，请查看你的日期的站点列表。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "门票二维码、迪士尼尊享卡（Disney Premier Access）与接驳巴士时间都要在手机上的官方 App 查看，所以从第一天早上就需要流量。",
  },
  {
    label: "行李寄送（东京的机场 ⇒ 东京迪士尼乐园周边酒店，当天送达）",
    ctaLabel: "查看迪士尼周边酒店寄送 →",
    why: "适合抵达当天：在机场交付行李，当天就会送到东京迪士尼乐园周边的酒店，你可以不带行李直接去园区。请在商品页面确认机场的交付时间，以及你的酒店是否在配送范围内。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: `行李寄送使用方法${EN} →` },
  },
];

const tripPrepItems: KlookTripPrepItem[] = [...tokyoDisneyHotelsTripPrep, luggageDeliveryCards.tokyoDisneyHotels].map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH_CN[i] ?? {}),
);

const tours = [
  withKlookLocale(tokyoDisneylandHotelKlook, LOCALE, {
    title: "东京迪士尼乐园酒店",
    desc: "按度假区官网，离东京迪士尼乐园入口最近的迪士尼酒店",
  }),
  withKlookLocale(tokyoDisneySeaMiraCostaKlook, LOCALE, {
    title: "东京迪士尼海洋观海景酒店",
    desc: "位于东京迪士尼海洋内的迪士尼酒店，迪士尼乐园与迪士尼海洋都可使用欢乐优先入园",
  }),
  withKlookLocale(disneyAmbassadorHotelKlook, LOCALE, {
    title: "迪士尼大使酒店",
    desc: "可乘免费直达两座园区的迪士尼度假区巡游巴士的迪士尼酒店",
  }),
  withKlookLocale(tokyoDisneyCelebrationHotelKlook, LOCALE, {
    title: "东京迪士尼乐祥酒店",
    desc: "位于新浦安的超值型迪士尼酒店，乘免费接驳巴士到园区约 20 分钟",
  }),
  withKlookLocale(hiltonTokyoBayKlook, LOCALE, {
    title: "希尔顿东京湾大饭店",
    desc: "度假区内 6 家公认酒店之一，有开往海滨站的免费接驳巴士",
  }),
  withKlookLocale(sheratonGrandeTokyoBayKlook, LOCALE, {
    title: "东京湾喜来登大饭店",
    desc: "度假区内 6 家公认酒店之一，有开往海滨站的免费接驳巴士",
  }),
];

const copy: TokyoDisneyHotelsCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "东京迪士尼酒店 2026：迪士尼、公认、好伙伴酒店 16 家",
  h1: "东京迪士尼酒店 2026：迪士尼酒店、公认酒店、好伙伴酒店 16 家比较",
  desc: "东京迪士尼酒店共 25 家（迪士尼、公认、好伙伴、好邻居酒店），按欢乐优先入园、免费接驳巴士、机场利木津巴士、开放预订日期与订金比较。",
  trail: [...TRAIL_BASE["zh-cn"], { label: "东京迪士尼酒店" }],
  updatedPrefix: (label) => `更新于 ${label}`,
  heroSubtitle:
    "度假区分四类列出的 25 家酒店：最近的 16 家每家一行（怎么去园区、谁能提早入园、哪些是机场巴士站点），另附 9 家好邻居酒店。",
  badges: ["官网的酒店分类", "羽田与成田巴士站点", "开放预订日期"],
  lead: (
    <>
      东京迪士尼度假区将 25 家<strong>东京迪士尼酒店</strong>分为四类：迪士尼酒店 6 家、度假区内的公认酒店 6 家、新浦安的好伙伴酒店 4 家，以及东京市区与千叶的好邻居酒店 9 家。只有 6 家迪士尼酒店可以使用欢乐优先入园，比其他游客早 15 分钟进入东京迪士尼乐园（入住观海景酒店与梦幻泉乡酒店还可提早 5 至 15 分钟进入迪士尼海洋）。其余 19 家提供免费接驳巴士，好邻居酒店的接驳巴士需在酒店预约。在<strong>东京迪士尼乐园附近的酒店</strong>中，去迪士尼海洋选观海景酒店，去迪士尼乐园选东京迪士尼乐园酒店，想以较低价格住在度假区内选公认酒店，预算优先则选约 15 分钟车程的好伙伴酒店。最近的 16 家中有 11 家是羽田机场利木津巴士（¥1,300）与成田机场利木津巴士（¥2,900）的停靠站。以上信息于 tokyodisneyresort.jp（{D.fresh}）与 limousinebus.co.jp（{D.own}）核对。
    </>
  ),
  quick: {
    label: "快速回答",
    stats: [
      ["综合首选", "迪士尼酒店"],
      ["以较低价格住在度假区内", "公认酒店"],
      ["迪士尼海洋 + 羽田机场", "观海景酒店"],
      ["迪士尼酒店开放预订", "提前 4 个月，日本时间 11:00"],
    ],
    text: (
      <>
        <strong>简而言之：</strong>带年幼孩子或想提早入园，选迪士尼酒店；想以较低价格住在度假区内，选公认酒店；预算优先，选乐祥酒店、新浦安或东京站周边的酒店。
      </>
    ),
    ctas: ["在 Klook 比较迪士尼周边酒店 →", "查看东京迪士尼乐园酒店 →"],
  },
  all: {
    label: "最近的 16 家酒店",
    h2: "东京迪士尼乐园附近有哪些酒店？16 家全部比较",
    intro: (
      <>
        共 16 家：位于园区内或紧邻园区的迪士尼酒店 6 家、度假区内的公认酒店 6 家，以及约 15 分钟车程外新浦安的好伙伴酒店 4 家，按度假区列出的顺序排列。距离更远的 9 家好邻居酒店另列于下方表格。巴士两栏是乘利木津巴士从第1航站楼不换乘到该酒店站点所需的分钟数。如果不确定，请看第一行。
      </>
    ),
    headers: ["酒店", "类型", "前往园区", "羽田巴士", "成田巴士", "礼遇"],
    verdict: [
      "不确定时",
      "按类型选择",
      "迪士尼海洋选观海景酒店，迪士尼乐园选东京迪士尼乐园酒店；想以较低价格住在度假区内选公认酒店；预算优先又想要直达接驳巴士选好伙伴酒店",
      "除乐祥酒店外的迪士尼酒店与公认酒店",
      "同样的 11 家",
      "只有迪士尼酒店可使用欢乐优先入园",
    ],
    rows: [
      [
        "东京迪士尼海洋梦幻泉乡酒店",
        "迪士尼酒店（奢华型：豪华馆 Grand Chateau；豪华型：梦幻馆 Fantasy Chateau）",
        "步行：位于东京迪士尼海洋内",
        "停靠，48 分钟",
        "停靠，78 分钟",
        seaPerk,
      ],
      ["东京迪士尼乐园酒店", "迪士尼酒店（豪华型）", "步行：离迪士尼乐园入口最近的酒店", "停靠，38 分钟", "停靠，68 分钟", dlPerk],
      [
        "迪士尼大使酒店",
        "迪士尼酒店（豪华型）",
        "免费直达两座园区的迪士尼度假区巡游巴士",
        "停靠，28 分钟（第一个酒店站点）",
        "停靠，58 分钟",
        dlPerk,
      ],
      ["东京迪士尼海洋观海景酒店", "迪士尼酒店（豪华型）", "步行：位于东京迪士尼海洋内", "停靠，33 分钟", "停靠，63 分钟", seaPerk],
      [
        "东京迪士尼度假区玩具总动员酒店",
        "迪士尼酒店（舒适型）",
        "从海滨站乘迪士尼度假区线（¥300）",
        "停靠，53 分钟",
        "停靠，83 分钟",
        dlPerk,
      ],
      ["东京迪士尼乐祥酒店", "迪士尼酒店（超值型）", "乘免费接驳巴士约 20 分钟", "不停靠", "不停靠", dlPerk],
      ["东京湾喜来登大饭店", "公认酒店", official, "停靠，51 分钟", "停靠，81 分钟", officialPerk],
      ["希尔顿东京湾大饭店", "公认酒店", official, "停靠，55 分钟", "停靠，85 分钟", officialPerk],
      ["舞滨豪景酒店", "公认酒店", official, "停靠，43 分钟", "停靠，73 分钟", officialPerk],
      ["东京湾舞滨日航大酒店", "公认酒店", official, "停靠，45 分钟", "停靠，75 分钟", officialPerk],
      ["东京湾大仓饭店", "公认酒店", official, "停靠，52 分钟", "停靠，82 分钟", officialPerk],
      ["东京湾舞滨酒店 珐尔斯特度假村", "公认酒店", official, "停靠，42 分钟", "停靠，72 分钟", officialPerk],
      ...["Urayasu Brighton Hotel Tokyo Bay", "Hotel Emion Tokyo Bay", "Oriental Hotel Tokyo Bay", "Mitsui Garden Hotel PRANA Tokyo Bay"].map(
        (hotel): [string, string, string, string, string, string] => [
          hotel,
          "好伙伴酒店（新浦安）",
          "免费直达两座园区的接驳巴士，约 15 分钟",
          "不停靠",
          "不停靠",
          "园区门票只能通过住宿套餐购买，无欢乐优先入园",
        ],
      ),
    ],
    note: (
      <>
        <strong>最后核对：{D.own}</strong>，来源：{src(GUIDE_URL, PRIVILEGE_URL, HAPPY_ENTRY_URL, RESORT_LINE_URL, HANEDA_TIMETABLE_URL, NARITA_TIMETABLE_URL)}。巴士所需时间依据 2026 年 12 月 8 日从第1航站楼出发的羽田 11:05 班次与成田 9:40 班次，运营公司称之为预计时间。¥300 是迪士尼度假区线的成人单程票价（儿童 ¥150）。接驳巴士所需时间会因交通状况而变化。酒店列表于 {D.fresh} 再次核对。
      </>
    ),
    ctas: ["在 Klook 查看东京迪士尼酒店 →", "在 Trip.com 查看迪士尼周边酒店 →", "在 Agoda 查看迪士尼周边酒店 →"],
    ctaNote: (
      <>
        价格与空房以各网站显示为准，并随日期变化。Trip.com 与 Agoda 会打开浦安（东京迪士尼度假区、舞滨）的酒店列表。
      </>
    ),
  },
  benefits: {
    label: "欢乐优先入园与礼遇",
    h2: "迪士尼酒店有哪些礼遇（欢乐优先入园）？",
    intro: (
      <>
        欢乐优先入园只有 6 家迪士尼酒店可以使用：比其他游客早 15 分钟进入东京迪士尼乐园，入住观海景酒店与梦幻泉乡酒店还可提早 5 至 15 分钟进入东京迪士尼海洋；即使官网已售罄，住客也能购买住宿期间的园区门票。下表按度假区为每类酒店列出的礼遇比较四种类型，不含第三方预订平台的信息。
      </>
    ),
    headers: ["礼遇", "迪士尼酒店（6 家）", "公认酒店（6 家）", "好伙伴酒店（4 家）", "好邻居酒店（9 家）"],
    rows: [
      ["简而言之", "提早入园，离园区最近", "位于度假区内，无提早入园", "直达接驳巴士约 15 分钟", "需预约接驳巴士的市区酒店"],
      [
        "数量与位置",
        "6 家：迪士尼海洋内 2 家，迪士尼乐园入口旁 1 家，乐祥酒店约 20 分钟车程",
        "度假区内 6 家",
        "新浦安 4 家",
        "新宿、江东与墨田、台场与有明、千叶与幕张共 9 家",
      ],
      [
        "欢乐优先入园（提早入园）",
        "有：6 家都可提早 15 分钟进入迪士尼乐园；观海景酒店与梦幻泉乡酒店可提早 5 至 15 分钟进入迪士尼海洋",
        "无",
        "无",
        "无",
      ],
      [
        "在酒店购买园区门票",
        "可以：住宿期间的门票，官网售罄时也能购买",
        "可以：需提前联系酒店",
        "仅限包含门票或购票资格的住宿套餐",
        "仅限包含门票或购票资格的住宿套餐",
      ],
      [
        "免费接驳巴士",
        "迪士尼大使酒店：直达的迪士尼度假区巡游巴士；乐祥酒店：接驳巴士；其余步行或乘单轨电车",
        "迪士尼度假区巡游巴士到海滨站，再换乘迪士尼度假区线（¥300）",
        "直达两座园区的巴士总站，无需预约",
        "直达两座园区的巴士总站，需在酒店预约座位",
      ],
      [
        "从 JR 舞滨站寄送行李",
        "礼遇页面未提及",
        "在欢迎中心的酒店柜台办理行李寄送",
        "在 Bon Voyage 柜台寄送，每件 ¥800",
        "礼遇页面未提及",
      ],
      [
        "专用入园口",
        "欢乐优先入园专用入口；进入迪士尼海洋的 Grand Chateau Gateway 与 Fantasy Springs Entrance",
        "无",
        "无",
        "无",
      ],
      ["机场利木津巴士站点", "6 家中 5 家（乐祥酒店除外）", "6 家全部", "无", "不是度假区路线的站点"],
    ],
    note: (
      <>
        <strong>最后核对：{D.fresh}</strong>，来源：{src(GUIDE_URL, PRIVILEGE_URL, HAPPY_ENTRY_URL, DH_PRIVILEGE_URL)}。欢乐优先入园在入住当天以外的住宿期间每天都可使用，每位 4 岁及以上的游客各发一张通行证。仍需另购园区门票，度假区也不保证你在园内多出 15 分钟。截至 2026 年 11 月 24 日，2027 年 1 月 12 日入住观海景酒店、梦幻馆与乐祥酒店的游客不能在迪士尼乐园使用欢乐优先入园。机场巴士站点依据 2026 年 12 月 8 日的时刻表。
      </>
    ),
    ctas: ["在 Klook 比较迪士尼周边酒店 →", "Trip.com →", "Agoda →"],
  },
  types: {
    label: "迪士尼、公认、好伙伴、好邻居",
    h2: "什么是好邻居酒店？四种类型有什么不同？",
    intro: (
      <>
        好邻居酒店是位于新宿、江东与墨田、台场与有明、千叶与幕张的 9 家市区酒店，提供需在酒店预约的免费接驳巴士。其余三种类型的区别在于距离与礼遇：迪士尼酒店位于园区内或紧邻园区，可以提早入园；公认酒店位于度假区内，住客乘免费接驳巴士与单轨电车前往园区；好伙伴酒店位于约 15 分钟车程外的新浦安，住客乘直达接驳巴士前往园区。
      </>
    ),
    disney: {
      h3: "迪士尼酒店（6 家）：为提早入园多花钱值得吗？",
      text: (
        <>
          如果你想在园区抢到最初的几分钟，就值得。6 家都可通过欢乐优先入园提早 15 分钟进入东京迪士尼乐园，观海景酒店与梦幻泉乡酒店还可提早 5 至 15 分钟进入迪士尼海洋。即使官网已售罄，住客也能在酒店购买住宿期间的园区门票。
        </>
      ),
      ctas: ["迪士尼酒店：观海景酒店 →", "迪士尼酒店：东京迪士尼乐园酒店 →", "羽田机场利木津巴士 →", "迪士尼 App 用的日本 eSIM →"],
    },
    official: {
      h3: "公认酒店（6 家）：能以较低价格住在度假区内吗？",
      text: (
        <>
          公认酒店位于度假区内，但不能提早入园。住客可乘免费的迪士尼度假区巡游巴士到海滨站，再乘迪士尼度假区线（成人 ¥300），在各园区门前下车。6 家都是羽田与成田机场利木津巴士的停靠站。
        </>
      ),
      ctas: ["公认酒店：希尔顿东京湾大饭店 →", "公认酒店：东京湾喜来登大饭店 →", "成田机场利木津巴士 →", "日本 eSIM →"],
    },
    partner: {
      h3: "好伙伴酒店（4 家）：新浦安离园区多远？",
      text: (
        <>
          乘直达两座园区巴士总站的免费接驳巴士约 15 分钟，无需预约，也不用换乘单轨电车。没有欢乐优先入园，在酒店只能通过住宿套餐购买园区门票。利木津巴士不停靠这里，所以从机场乘巴士到园区站点或 JR 舞滨站，再把行李以每件 ¥800 寄到酒店。
        </>
      ),
      ctas: ["好伙伴酒店：新浦安 →", "羽田机场利木津巴士 →", "日本 eSIM →"],
      note: (
        <>
          <strong>最后核对：{D.own}</strong>，来源：{src(GUIDE_URL, PRIVILEGE_URL, DH_PRIVILEGE_URL, RESORT_LINE_URL)}。
        </>
      ),
    },
    neighbor: {
      h3: "好邻居酒店（9 家）：是哪些酒店？",
      text: (
        <>
          分布在四个区域的 9 家酒店，都有直达两座园区巴士总站的免费接驳巴士。座位有限，需在前台或礼宾台预约（部分酒店也可提前电话预约）。适合在东京停留较久、只去园区一两天的行程。没有欢乐优先入园，在酒店只能通过住宿套餐购买园区门票。
        </>
      ),
      headers: ["酒店", "区域", "前往园区的接驳巴士"],
      verdict: ["全部 9 家", "新宿、江东与墨田、台场与有明、千叶与幕张", "免费，需预约，无欢乐优先入园"],
      rows: [
        ["Keio Plaza Hotel Tokyo", "新宿"],
        ["Dai-ichi Hotel Ryogoku", "江东与墨田"],
        ["Tobu Hotel Levant Tokyo", "江东与墨田"],
        ["Hotel East21 Tokyo", "江东与墨田"],
        ["Hilton Tokyo Odaiba", "台场与有明"],
        ["相铁 Grand Fresa 东京湾有明", "台场与有明"],
        ["Tokyo Bay Ariake Washington Hotel", "台场与有明"],
        ["Keisei Hotel Miramare", "千叶与幕张"],
        ["Hotel New Otani Makuhari", "千叶与幕张"],
      ].map(([hotel, area]): [string, string, string] => [hotel, area, "免费，需预约"]),
      note: (
        <>
          <strong>最后核对：{D.fresh}</strong>，来源：{src(HOTEL_URL, GUIDE_URL, PRIVILEGE_URL)}。酒店按度假区地图上的顺序排列。接驳巴士的运行时间由各酒店决定，并非每辆巴士都有好邻居酒店的标志。
        </>
      ),
      ctas: ["在 Klook 查看东京酒店 →", "在 Trip.com 查看东京酒店 →", "在 Agoda 查看东京酒店 →"],
      more: (
        <>
          如果你还在选择东京的住宿区域，
          <Link href={STAY_TOKYO} hrefLang="en" style={L}>
            东京住宿区域指南{EN}
          </Link>
          按路线与机场比较了各区域。
        </>
      ),
    },
  },
  closest: {
    label: "迪士尼海洋",
    h2: "哪家东京迪士尼酒店离迪士尼海洋最近？",
    intro: (
      <>
        是建在东京迪士尼海洋园内的观海景酒店与梦幻泉乡酒店。东京迪士尼乐园则是离入口最近的东京迪士尼乐园酒店。下表 6 家酒店可在 Klook 预订，价格随日期变化，请在 Klook 查看你的日期的价格。各日期的园区门票价格请见
        <Link href={SEA_TICKETS} style={L}>
          东京迪士尼海洋门票
        </Link>
        。
      </>
    ),
    headers: ["酒店", "类型", "前往园区的方式"],
    verdict: ["离迪士尼海洋最近", "迪士尼酒店", "观海景酒店（Klook）或梦幻泉乡酒店（度假区官网）：都在园区内"],
    rows: [
      ["东京迪士尼乐园酒店", "迪士尼酒店", "离东京迪士尼乐园入口最近的酒店"],
      ["东京迪士尼海洋观海景酒店", "迪士尼酒店", "位于东京迪士尼海洋内"],
      ["迪士尼大使酒店", "迪士尼酒店", "免费直达两座园区的接驳巴士"],
      ["东京迪士尼乐祥酒店", "迪士尼酒店（超值型）", "乘免费接驳巴士约 20 分钟"],
      ["希尔顿东京湾大饭店", "公认酒店", "乘免费接驳巴士到海滨站，再换乘迪士尼度假区线"],
      ["东京湾喜来登大饭店", "公认酒店", "乘免费接驳巴士到海滨站，再换乘迪士尼度假区线"],
    ],
    note: (
      <>
        <strong>最后核对：{D.own}</strong>，来源：{GUIDE_URL}。玩具总动员酒店与梦幻泉乡酒店没有本站登记的 Klook 页面，因此未列入表中，请在度假区官网预订这两家酒店。
      </>
    ),
    ctas: ["东京迪士尼乐园酒店 →", "迪士尼大使酒店 →", "迪士尼海洋周边酒店 →"],
    mapLabel: "东京迪士尼度假区",
  },
  airportStops: {
    label: "羽田与成田",
    h2: "从羽田机场出发，哪家迪士尼酒店最方便？",
    intro: (
      <>
        迪士尼大使酒店。它是羽田机场–东京迪士尼度假区利木津巴士的第一个酒店站点，从第1航站楼出发 28 分钟。去迪士尼海洋的话，位于园区内的观海景酒店需 33 分钟。巴士票价成人 ¥1,300（儿童 ¥650），循环停靠 5 家迪士尼酒店与全部 6 家公认酒店。成田机场巴士（¥2,900，儿童 ¥1,450）也按相同顺序停靠相同站点。
      </>
    ),
    headers: ["站点（按停靠顺序）", "类型", "从羽田第1航站楼", "从成田第1航站楼"],
    verdict: ["最方便", "迪士尼酒店", "迪士尼大使酒店 28 分钟；去迪士尼海洋选观海景酒店 33 分钟", "迪士尼大使酒店 58 分钟，观海景酒店 63 分钟"],
    rows: [
      ["东京迪士尼乐园（园区）", "园区巴士站", "25 分钟", "56 分钟"],
      ["迪士尼大使酒店", "迪士尼酒店", "28 分钟", "58 分钟"],
      ["东京迪士尼海洋（园区）", "园区巴士站", "31 分钟", "61 分钟"],
      ["东京迪士尼海洋观海景酒店", "迪士尼酒店，位于迪士尼海洋内", "33 分钟", "63 分钟"],
      ["东京迪士尼乐园酒店", "迪士尼酒店", "38 分钟", "68 分钟"],
      ["东京湾舞滨酒店 珐尔斯特度假村", "公认酒店", "42 分钟", "72 分钟"],
      ["舞滨豪景酒店", "公认酒店", "43 分钟", "73 分钟"],
      ["东京湾舞滨日航大酒店", "公认酒店", "45 分钟", "75 分钟"],
      ["东京迪士尼海洋梦幻泉乡酒店", "迪士尼酒店，位于迪士尼海洋内", "48 分钟", "78 分钟"],
      ["东京湾喜来登大饭店", "公认酒店", "51 分钟", "81 分钟"],
      ["东京湾大仓饭店", "公认酒店", "52 分钟", "82 分钟"],
      ["东京迪士尼度假区玩具总动员酒店", "迪士尼酒店", "53 分钟", "83 分钟"],
      ["希尔顿东京湾大饭店", "公认酒店", "55 分钟", "85 分钟"],
    ],
    note: (
      <>
        <strong>最后核对：{D.own}</strong>，来源：{src(HANEDA_LINE_URL, HANEDA_TIMETABLE_URL, NARITA_LINE_URL, NARITA_TIMETABLE_URL, ACCESS_BUS_URL)}。所需时间依据 2026 年 12 月 8 日的时刻表：羽田 11:05 班次于 10:50 从第3航站楼出发，成田 9:40 班次于 9:30 从第3航站楼出发。当天羽田从 7:35 起共 52 班，成田从 7:50 起共 22 班，部分班次只停靠两座园区的站点。运营公司称这些时间为预计时间；度假区的说明是从羽田约 55 至 60 分钟，从成田约 65 至 90 分钟。
      </>
    ),
    after: (
      <>
        返回羽田机场时，请在酒店上车前通过利木津巴士预约网站预约座位。在两座园区的站点，如有空位也可以在车上付现金。
        <Link href={LIMO} hrefLang="en" style={L}>
          东京机场利木津巴士指南{EN}
        </Link>
        整理了成田机场的票价（到度假区 ¥2,900）与其他路线。
      </>
    ),
    ctas: ["在 Klook 查看观海景酒店 →", "迪士尼大使酒店 →", "羽田机场利木津巴士 →", "成田机场利木津巴士 →"],
  },
  worth: {
    label: "迪士尼酒店与好伙伴酒店",
    h2: "迪士尼酒店比好伙伴酒店更值得吗？",
    text: (
      <>
        如果提早入园和步行回房间对你很重要，就值得；如果约 15 分钟的直达接驳巴士已经足够，好伙伴酒店更合适。好伙伴酒店没有欢乐优先入园，不是利木津巴士的站点，园区门票也只随住宿套餐出售，但接驳巴士直达两座园区，不用换乘单轨电车。
      </>
    ),
    text2: (
      <>
        最适合选迪士尼酒店的是带年幼孩子的家庭，以及想在园区抢到开园后第一个小时的人。6 家迪士尼酒店都可通过欢乐优先入园比其他游客早 15 分钟进入东京迪士尼乐园，观海景酒店与梦幻泉乡酒店还可提早 5 至 15 分钟进入迪士尼海洋。住宿期间每天都可使用（包括退房日），但入住当天不可使用。每位 4 岁及以上的游客（包括与大人同床的儿童）各发一张通行证，仍需另购园区门票。度假区说明不保证你在园内多出 15 分钟，因为游乐设施在园区对所有游客开放时才开始运营。12 月与 1 月各日期的东京迪士尼乐园门票价格以及可更改日期的期限，请见
        <Link href={TICKETS} style={L}>
          东京迪士尼门票
        </Link>
        指南。家庭行程请参考
        <Link href={KIDS} hrefLang="en" style={L}>
          带孩子的东京行程{EN}
        </Link>
        。以上信息于 {D.own} 核对。
      </>
    ),
    ctas: ["东京迪士尼乐园酒店 →", "观海景酒店 →"],
  },
  tickets: {
    label: "园区门票",
    h2: "东京迪士尼酒店包含园区门票吗？",
    text: (
      <>
        不包含。只预订客房不含园区门票，含门票的是度假区的度假套餐。入住酒店带来的是购票资格：迪士尼酒店住客即使遇到官网售罄，也能在酒店购买住宿期间的门票；公认酒店住客提前联系酒店即可购买；好伙伴酒店与好邻居酒店住客只能通过包含门票的住宿套餐购买。一日护照成人最低 ¥8,900，价格按日期而定（{D.ticket}）。各日期的价格请见
        <Link href={TICKETS} style={L}>
          东京迪士尼门票
        </Link>
        指南。
      </>
    ),
  },
  sameDay: {
    heading: "与东京迪士尼酒店一起预订",
    cards: [
      {
        kind: "酒店",
        label: "舞滨周边酒店",
        why: "舞滨站是两座园区共用的车站。住在这里，开园前与夜间游行结束后都不用再花 15 至 20 分钟往返东京站。",
        ctaLabel: "在 Klook 查看舞滨酒店 →",
      },
      {
        kind: "机场巴士",
        label: "羽田机场利木津巴士",
        why: "羽田机场的商品页面将东京迪士尼度假区列为目的地之一，抵达当天你可以把行李放进巴士行李舱，直接到度假区。",
        ctaLabel: "查看羽田巴士 →",
      },
      {
        kind: "eSIM",
        label: "Klook 日本 eSIM",
        why: "一日护照是东京迪士尼度假区官方 App 里的二维码，当天园内的功能也都在 App 上使用。",
        ctaLabel: "查看 Klook eSIM →",
      },
    ],
  },
  passportCta: "一日护照 →",
  official: {
    label: "公认酒店",
    h2: "东京迪士尼公认酒店值得住吗？",
    text: (
      <>
        如果你想住在度假区内、又不需要提早入园，就值得。6 家公认酒店都有开往海滨站的免费迪士尼度假区巡游巴士，住客再从那里乘迪士尼度假区线（需另付车费）即可在各园区门前下车。提前联系酒店的住客即使遇到官网售罄，也能在酒店购买住宿期间的园区门票，而且 6 家都是羽田机场利木津巴士的停靠站。如果乘火车抵达，可以在 JR 舞滨站旁的酒店柜台把行李寄送到酒店。以上信息于 {D.own} 核对。
      </>
    ),
    ctas: ["希尔顿东京湾大饭店 →", "东京湾喜来登大饭店 →"],
  },
  budget: {
    label: "预算",
    h2: "东京迪士尼乐园附近最便宜的酒店是哪家？",
    text: (
      <>
        度假区没有公布统一的房价，请按你的日期比较三个选项。度假区称东京迪士尼乐祥酒店为超值型迪士尼酒店，是“以实惠价格享受简约度假住宿”的酒店；乘免费接驳巴士到园区约 20 分钟，也可以在迪士尼乐园使用欢乐优先入园。新浦安的 4 家好伙伴酒店有约 15 分钟、无需预约的免费接驳巴士，行李可从 JR 舞滨站以每件 ¥800 寄送。如果其余行程都在东京市区，住东京站周边的酒店也可以。
      </>
    ),
    ctas: ["乐祥酒店 →", "浦安与新浦安的酒店 →"],
    mapLabel: "新浦安",
  },
  station: {
    label: "从东京市区出发",
    h2: "住在东京站周边也能去迪士尼吗？",
    text: (
      <>
        可以。乘 JR 京叶线从东京站到舞滨约 15 分钟，无需换乘，东京迪士尼乐园距离舞滨步行约 5 分钟。去迪士尼海洋的话，步行约 2 分钟到度假区大门站（Resort Gateway Station），再乘迪士尼度假区线约 9 分钟。缺点是夜间表演结束后还要乘车回去，而且没有欢乐优先入园。来源：{RAILWAY_URL}。
      </>
    ),
    cta: "东京站周边酒店 →",
    mapLabel: "东京站",
  },
  booking: {
    label: "预订",
    h2: "东京迪士尼酒店应该提前多久预订？",
    intro: (
      <>
        迪士尼酒店请在你的日期开放当天预订，即提前 4 个月的日本时间 11:00；园区门票在提前 2 个月开售时购买。先订客房，每间客房订金 ¥30,000（玩具总动员酒店与乐祥酒店为 ¥15,000），入住前 14 天起收取取消费。
      </>
    ),
    headers: ["项目", "开放时间", "备注"],
    rows: [
      ["简而言之", "先订迪士尼酒店客房（提前 4 个月，日本时间 11:00），园区门票提前 2 个月", "公认酒店与好伙伴酒店由各酒店自行决定开放日期，行程确定后即可预订"],
      [
        "迪士尼酒店客房（仅客房，官网）",
        "入住日 4 个月前的同一日期，日本时间 11:00 起",
        "当月没有同一日期时，从下个月 1 日 11:00 起（10 月 31 日入住于 7 月 1 日开放）。最多 5 晚、3 间客房",
      ],
      [
        "欢乐优先入园的日期",
        "不可使用的日期约在 4 个月前公布",
        "截至 2026 年 11 月 24 日：2027 年 1 月 12 日入住观海景酒店、梦幻馆与乐祥酒店的游客不能在迪士尼乐园使用。迪士尼海洋到 2027 年 4 月为止每天都可使用",
      ],
      [
        "订金（官网预订）",
        "预先支付，付款后预订即确认",
        "梦幻泉乡酒店、东京迪士尼乐园酒店、迪士尼大使酒店与观海景酒店每间客房每次住宿 ¥30,000，玩具总动员酒店与乐祥酒店 ¥15,000。订金抵扣房费，余额在酒店支付。逾期未付款，预订将被取消",
      ],
      [
        "取消费（每间客房）",
        "入住前 14 天起",
        "奢华型与豪华型：14 至 8 天前 ¥10,000，7 至 2 天前 ¥20,000，前一天、当天或未入住 ¥30,000。玩具总动员酒店与乐祥酒店：¥5,000／¥10,000／¥15,000。在此之前取消，订金全额退还",
      ],
      ["园区门票（一日护照）", "入园日 2 个月前的同一日期，日本时间 14:00 起", "成人最低 ¥8,900，价格按日期而定。只订客房不含门票"],
      ["公认酒店、好伙伴酒店与好邻居酒店", "由各酒店决定", "度假区未公布这些酒店的开放预订日期。行程确定后即可预订"],
    ],
    note: (
      <>
        <strong>最后核对：{D.fresh}</strong>（酒店各行），{D.ticket}（门票一行），来源：{src(RESERVATION_URL, DEPOSIT_FAQ_URL, CANCEL_FAQ_URL, HAPPY_ENTRY_URL, TICKET_URL)}。
      </>
    ),
    after: (
      <>
        以上订金与费用适用于在度假区官网预订的客房。通过其他平台预订时，以该平台的条款为准，付款前请查看你的客房显示的条款。
      </>
    ),
    ctas: ["在 Klook 查看你的日期 →", "Trip.com →", "Agoda →"],
  },
  airport: {
    label: "从机场出发",
    h2: "如何从机场前往东京迪士尼酒店？",
    text: (
      <>
        乘机场利木津巴士，或乘火车到舞滨。巴士从羽田机场 ¥1,300（儿童 ¥650），从成田机场 ¥2,900（儿童 ¥1,450），两条路线都停靠上表中的 11 家酒店；度假区的说明是从成田机场乘巴士约 65 至 90 分钟。乘火车需在东京站换乘，度假区的说明是从成田机场到舞滨约 80 分钟，从羽田机场约 50 分钟。好伙伴酒店住客可在 JR 舞滨站前的柜台以每件 ¥800 寄送行李。从成田机场到东京、从羽田机场到东京的所有火车，请见
        <Link href={AIRPORT} style={L}>
          东京机场交通指南
        </Link>
        ；其他巴士路线请见
        <Link href={LIMO} hrefLang="en" style={L}>
          东京机场利木津巴士指南{EN}
        </Link>
        。
      </>
    ),
    ctas: ["在 Klook 查看羽田机场利木津巴士 →", "成田机场利木津巴士 →"],
  },
  faq: [
    {
      q: "东京迪士尼酒店共有几家？",
      a: `分为四类，共 25 家。东京迪士尼度假区列出 6 家迪士尼酒店、度假区内的 6 家公认酒店、新浦安的 4 家好伙伴酒店，以及新宿、江东与墨田、台场与有明、千叶与幕张的 9 家好邻居酒店。只有 6 家迪士尼酒店可使用欢乐优先入园。于 ${D.fresh} 在 tokyodisneyresort.jp 核对。`,
    },
    {
      q: "东京迪士尼的好邻居酒店是什么？",
      a: `位于东京市区与千叶的 9 家酒店（例如新宿的 Keio Plaza Hotel Tokyo 与 Hilton Tokyo Odaiba），提供直达两座园区巴士总站的免费接驳巴士。座位有限，需在酒店预约。没有欢乐优先入园，在酒店只能通过住宿套餐购买园区门票。于 ${D.fresh} 在 tokyodisneyresort.jp 核对。`,
    },
    {
      q: "哪家东京迪士尼酒店离迪士尼海洋最近？",
      a: `建在园区内的两家酒店：东京迪士尼海洋观海景酒店与东京迪士尼海洋梦幻泉乡酒店。住客可通过欢乐优先入园比其他游客早 5 至 15 分钟进入迪士尼海洋，也可提早 15 分钟进入东京迪士尼乐园。于 ${D.own} 在 tokyodisneyresort.jp 核对。`,
    },
    {
      q: "从羽田机场出发，哪家迪士尼酒店最方便？",
      a: `迪士尼大使酒店。它是羽田机场–东京迪士尼度假区利木津巴士（成人 ¥1,300）的第一个酒店站点，乘 11:05 班次从第1航站楼出发 28 分钟。最适合去迪士尼海洋的观海景酒店需 33 分钟。16 家中有 11 家是这条巴士路线与 ¥2,900 成田机场巴士的站点，乐祥酒店与 4 家好伙伴酒店不是。于 ${D.own} 在 limousinebus.co.jp 核对。`,
    },
    {
      q: "东京迪士尼酒店应该提前多久预订？",
      a: `迪士尼酒店请在你的日期开放当天预订。客房在提前 4 个月的日本时间 11:00 开放预订，最多 5 晚、3 间客房，每间客房订金 ¥30,000（玩具总动员酒店与乐祥酒店为 ¥15,000）。园区门票在提前 2 个月的 14:00 开售，所以请先订客房。公认酒店、好伙伴酒店与好邻居酒店由各酒店决定预订期限。于 ${D.fresh} 在 tokyodisneyresort.jp 核对。`,
    },
  ],
  related: [
    { href: TICKETS, title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
    { href: SEA_TICKETS, title: "东京迪士尼海洋门票 2026：价格、购买方法与最便宜的日期" },
    { href: AIRPORT, title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
    { href: KIDS, title: `带孩子的东京行程：5 天（2026）${EN}` },
    { href: STAY_TOKYO, title: `东京住在哪里（2026）：按路线与机场比较住宿区域${EN}` },
    { href: LIMO, title: `东京机场利木津巴士：成田与羽田票价 2026${EN}` },
  ],
  banner: {
    title: "先订客房，再买门票",
    desc: "迪士尼酒店客房提前 4 个月开放预订，园区门票提前 2 个月开售。请先查看你的日期。",
    ctas: ["迪士尼周边酒店 →", "东京迪士尼乐园酒店 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoDisneyHotelsPage({ updated }: { updated: PageUpdated }) {
  return (
    <TokyoDisneyHotelsIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="同一天一起预订"
          heading="订了东京迪士尼酒店，还应该预订什么？"
          intro="客房只是其中一项预订，门票、机场巴士和手机流量也都是园区这一天需要准备的。请打开商品页面查看你的日期的价格。"
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="可在 Klook 预订的东京迪士尼酒店"
          intro="上表中的 6 家酒店。请打开各酒店页面查看你的日期的价格与房型。"
          tours={tours}
        />
      }
    />
  );
}
