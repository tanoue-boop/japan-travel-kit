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
  ghibliParkNagoyaBusTour,
  ghibliParkTicket,
  jrPassWholeJapan,
  klookEsim,
  legolandJapanHotelPackage,
  legolandJapanTicket,
  nagoyaArrivalShinkansenPrep,
  nagoyaParkStayAreas,
  shinkansenTokyoNagoya,
  shoryudoHighwayBusPass,
  takayamaShirakawagoNagoyaDayTrip,
  shirakawagoTakayamaOldTownDayTour,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import fares from "../../../../data/jr-fares.json";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-nagoya-shinkansen) section by section as of
// 2026-11-28 (task jtk-20261127-TR03): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 东京到名古屋新干线 — the route as Simplified Chinese results write it (ekitan.com/zh-cn
// "从东京到名古屋的新干线票价和订票方式").

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen";
// 24 Dec 2026 (task jtk-20261224-C01): the landing query is "东京到名古屋新干线多久", so title = H1 =
// og:title = headline open with that question, keeping the time and fare (2nd and last title change).
// Figures unchanged from the 6 Dec check (JR Central train info, smartEX PDF).
const TITLE = "东京到名古屋新干线多久？最快93分钟・¥11,100（2026）";
const H1 = TITLE;
const DESC =
  "东京到名古屋新干线多久：希望号直达最快 93 分钟，多数 1 小时 33–41 分，smartEX 指定席单程 ¥11,100；JR Pass 可乘光号。";

const OWN_ISO = "2026-10-28";
const OWN = dateLabel(OWN_ISO, LOCALE);
const PARKS = dateLabel("2026-10-26", LOCALE);
// 2026-12-06 (task jtk-20261206-C01): merged time-and-price first H2, smartEX non-reserved ¥10,560, as English.
const LAST_CHECKED = "2026-12-06";
const SMART_EX_NON_RESERVED = "¥10,560";
const SMART_EX_NON_RESERVED_PDF_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const CHECKED = dateLabel(LAST_CHECKED, LOCALE);

const tokyoNagoya = fares.segments.find((s) => s.id === "tokyo-nagoya")!;
const WINDOW_FARE = `¥${tokyoNagoya.fareYen.toLocaleString("en-US")}`;
const FARE_AS_OF = monthLabel(`${fares.asOf}-01`, LOCALE);

const SMART_EX_NOZOMI = "¥11,100";
const SMART_EX_HIKARI = "¥10,890";
const NOZOMI_TICKET = "¥4,180";
const JR_PASS_7 = "¥50,000";
const KINTETSU_PASS_1 = "¥1,900";

const JRC_TRAININFO_URL = "https://traininfo.jr-central.co.jp/shinkansen/pc/en/ti04.html?station=1&bound=2";
const SMART_EX_PDF_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const NOZOMI_FASTEST = "1 小时 33 分";
const NOZOMI_RANGE = "1 小时 33 分至 1 小时 41 分";
const HIKARI_RANGE = "1 小时 41 分至 1 小时 59 分";
const KODAMA_RANGE = "2 小时 36 分至 2 小时 46 分";
const NOZOMI_PER_DAY = 119;
const NOZOMI_FASTEST_MIN = "93 分钟";

const SHINKANSEN_URL = klookFor(shinkansenTokyoNagoya.url, LOCALE);
const GHIBLI_TOUR_URL = klookFor(ghibliParkNagoyaBusTour.url, LOCALE);
const GHIBLI_TICKET_URL = klookFor(ghibliParkTicket.url, LOCALE);
const LEGOLAND_URL = klookFor(legolandJapanTicket.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const SHORYUDO_URL = klookFor(shoryudoHighwayBusPass.url, LOCALE);
const SHIRAKAWAGO_URL = klookFor(takayamaShirakawagoNagoyaDayTrip.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const answerRows = [
  {
    train: "希望号 NOZOMI（最快）",
    time: `${NOZOMI_RANGE}，直达`,
    fare: SMART_EX_NOZOMI,
    note: `每天有 ${NOZOMI_PER_DAY} 班列车从东京出发并停靠名古屋，首班车 06:00。仅凭 JR Pass 无法乘坐`,
  },
  {
    train: "光号 HIKARI",
    time: `${HIKARI_RANGE}，直达`,
    fare: SMART_EX_HIKARI,
    note: "每天从东京出发 30 班。可持 JAPAN RAIL PASS 乘坐",
  },
  {
    train: "回声号 KODAMA",
    time: `${KODAMA_RANGE}，直达`,
    fare: SMART_EX_HIKARI,
    note: "每天从东京出发 29 班，各站停靠",
  },
  {
    train: "任一列车，自由席",
    time: "与所乘列车相同",
    fare: SMART_EX_NON_RESERVED,
    note: "smartEX 自由席票价。2026 年 12 月 25 日至 2027 年 1 月 5 日希望号没有自由席",
  },
];

/** The eight 2026–27 periods JR Central lists, as the English page prints them. */
const nozomiAllReservedPeriods = [
  "2026 年 4 月 24 日–5 月 6 日（黄金周）",
  "2026 年 8 月 7–16 日（盂兰盆节）",
  "2026 年 9 月 18–23 日",
  "2026 年 10 月 10–12 日",
  "2026 年 11 月 21–23 日",
  "2026 年 12 月 25 日–2027 年 1 月 5 日",
  "2027 年 1 月 9–11 日",
  "2027 年 3 月 20–22 日",
];

const routeRows = [
  {
    item: "东京 → 名古屋最快车程",
    value: `希望号 ${NOZOMI_FASTEST}`,
    detail: `直达，不用换乘。大部分希望号需 1 小时 35 分至 1 小时 40 分，核实当日的全部车程范围是 ${NOZOMI_RANGE}`,
    source: `JR东海列车信息，${CHECKED}`,
  },
  {
    item: "从东京出发、停靠名古屋的希望号",
    value: `每天 ${NOZOMI_PER_DAY} 班，首班车 06:00`,
    detail: "每班希望号都停靠名古屋。大部分时段每隔几分钟就有一班，因此规划行程时，主要需要确认车票适用的车次，而不是时刻表",
    source: `JR东海列车信息，${CHECKED}`,
  },
  {
    item: "可使用 JR Pass 的列车（光号）",
    value: `${HIKARI_RANGE}，不用换乘`,
    detail: "仅凭 JAPAN RAIL PASS 无法乘坐希望号，但可以乘坐从东京直达名古屋的光号，每天从东京出发 30 班。车程仅增加几分钟，而不是一小时，因此这是东海道新干线上最适合周游券持有人乘坐的区间",
    source: `JR东海列车信息，${CHECKED}`,
  },
  {
    item: "回声号（各站停靠）",
    value: KODAMA_RANGE,
    detail: "各站停靠的列车，每天从东京出发 29 班。可持周游券乘坐，但只有前往沿途小站时才值得选择该列车",
    source: `JR东海列车信息，${CHECKED}`,
  },
  {
    item: "该区间可购买的座席类别",
    value: "普通车厢自由席、普通车厢指定席、绿色车厢指定席",
    detail: "Klook 线路页面列出的三种车票。东海道新干线不设 Gran Class，该类车厢设于东北新干线和北陆新干线",
    source: `klook.com 铁路页面，${OWN}`,
  },
  {
    item: "从品川站上车",
    value: "车票适用规则相同，希望号附加车票价格也相同",
    detail: "东海道新干线的希望号都会在离开东京站几分钟后停靠品川，JR 对周游券持有人购买的希望号附加车票，在“东京／品川–名古屋”区间实行统一票价。住在东京南部或西部的话，从品川上车即可",
    source: `japanrailpass.net，${OWN}`,
  },
];

const priceRows = [
  {
    item: "东京 → 名古屋单程，普通车厢指定席（希望号、瑞穗号）",
    price: SMART_EX_NOZOMI,
    covers: "JR 的 smartEX 在线价格，1 名成人、平常期、最快的列车。大多数乘客付的就是这个价格",
    source: `smart-ex.jp smartEX 票价表，${OWN}`,
  },
  {
    item: "光号、回声号、樱花号、燕子号的同等座位",
    price: SMART_EX_HIKARI,
    covers: "根据同一份 smartEX 票价表，乘坐希望号以外的列车可节省 ¥210。这个区间乘坐较慢的列车大约多花 15 分钟",
    source: `smart-ex.jp smartEX 票价表，${OWN}`,
  },
  {
    item: "东京 → 名古屋，车站售票处",
    price: `约 ${WINDOW_FARE}`,
    covers: "基本车费加上光号指定席特急费用。光号是 JAPAN RAIL PASS 不必另付费用就能乘坐的列车",
    source: `本站截至 ${FARE_AS_OF} 的 JR 票价数据。该价格为四舍五入后的参考值，并非运营方公布的正式票价`,
  },
  {
    item: "周游券持有人专用的希望号、瑞穗号附加车票",
    price: `${NOZOMI_TICKET}，东京或品川–名古屋`,
    covers:
      "JAPAN RAIL PASS 持有人每次乘坐希望号都要购买的专用车票。JR 说明“绿色车厢车票、普通车厢指定席车票与普通车厢自由席车票价格相同”",
    source: `japanrailpass.net，${OWN}`,
  },
  {
    item: "JAPAN RAIL PASS 普通车厢",
    price: `在线购买 7 日 ${JR_PASS_7}、14 日 ¥80,000、21 日 ¥100,000`,
    covers: "向海外旅行社购买的兑换券为 ¥53,000、¥84,000、¥105,000。绿色车厢周游券的网上售价分别为 ¥70,000、¥110,000、¥140,000，兑换券 ¥74,000、¥116,000、¥147,000",
    source: `JR 集团官方价格表，${OWN}`,
  },
  {
    item: "近铁周游券 KINTETSU RAIL PASS（伊势区间）",
    price: `1 日 ${KINTETSU_PASS_1}、2 日 ¥3,700、5 日 ¥4,900、5 日 Plus ¥6,700`,
    covers: "近铁面向外国游客推出的专用周游券。从近铁名古屋到伊势的线路由近铁运营，近铁与 JR 是不同的铁路公司，不适用 JR 发行的周游券",
    source: `kintetsu.co.jp 英文周游券页面，${OWN}`,
  },
];

const compareRows = [
  {
    option: "去程和返程分别购买希望号指定席车票",
    cost: `smartEX 单程 ${SMART_EX_NOZOMI}`,
    gets: `最快的直达列车（最快 ${NOZOMI_FASTEST}），不用换乘，无需另行购票或作其他交通安排。`,
    pick: "首选。单程两张约 ¥22,200，7 日周游券官方网站 ¥50,000、旅行社 ¥53,000，如果只往返东京和名古屋，购买周游券远不划算。",
  },
  {
    option: "JAPAN RAIL PASS 7 日普通车厢，乘坐光号",
    cost: `在线购买 ${JR_PASS_7}`,
    gets: "可乘坐全国 JR 线路，东京–名古屋乘坐光号同样直达，不用换乘。",
    pick: "仅在同一周还计划前往京都、金泽、广岛或东北地区时选择该周游券。名古屋是东海道新干线沿线用周游券几乎不多花时间的城市，最适合作为周游券行程的中途停留站。",
  },
  {
    option: "JAPAN RAIL PASS ＋ 希望号附加车票",
    cost: `${JR_PASS_7}，每程另付 ${NOZOMI_TICKET}`,
    gets: "持周游券并购买附加车票，即可乘坐最快的列车，但这个区间光号只慢约 15 分钟。",
    pick: "在该区间通常不值得购买附加车票。相当于额外支付 ¥4,180，以节省 15 分钟车程。建议在车程相差 1 小时 15 分的东京–广岛区间购买希望号附加车票。",
  },
  {
    option: "普通车厢自由席",
    cost: "比指定席票价低，差额为指定席费用",
    gets: "到达车站后即可搭乘下一班列车。但在下文列出的 8 个旺季期间，希望号全车都是指定席。",
    pick: `非旺季、行李不多时。仅东京出发的希望号每天就有 ${NOZOMI_PER_DAY} 班，这种乘车方式切实可行；每天只有 30 班的线路就不行。`,
  },
  {
    option: "升龙道高速巴士周游券",
    cost: "请在商品页面查看所选出行日期对应的价格",
    gets: "面向外国游客，可从名古屋出发，在 3 天或 5 天内乘坐中部地区的高速巴士，并包含机场交通车票。",
    pick: "该周游券不适用于东京至名古屋的这一段行程。如果抵达名古屋后不只去一个乐园，还计划前往高山、白川乡和伊势，则应选择该周游券。",
  },
  {
    option: "名古屋出发的一日游",
    cost: "请在商品页面查看所选出行日期对应的价格",
    gets: "一次预订即可游览白川乡与高山老街，或吉卜力公园与爱知航空博物馆。",
    pick: "先预订新干线车票，再选择一日游行程。参加一日游最省事，无需自行安排 Linimo 换乘及需要提前预约的山区巴士。",
  },
];

const fromNagoyaRows = [
  {
    place: "吉卜力公园（长久手）",
    how: "从名古屋站的名铁巴士中心乘坐直达巴士，或乘坐地铁东山线至藤丘站，再换乘 Linimo",
    time: "直达巴士 40 分钟",
    cost: "巴士票价为成人 ¥1,200、儿童 ¥600；从藤丘站乘坐 Linimo 的票价为成人 ¥400、儿童 ¥200",
    source: `名铁巴士与 Linimo 官方网站，${PARKS}`,
  },
  {
    place: "日本乐高乐园（LEGOLAND® Japan，金城埠头）",
    how: "在新干线抵达的名古屋站内换乘青波线（Aonami Line）",
    time: "24 分钟，15.2 公里",
    cost: "成人 ¥360、儿童 ¥180",
    source: `aonamiline.co.jp，${PARKS}`,
  },
  {
    place: "高山与白川乡",
    how: "往返名古屋站名铁巴士中心和高山浓飞巴士中心的浓飞巴士，或名古屋站出发的一日游",
    time: "到高山 2 小时 45 分；一日游行程标注的往返总时长约为 11 小时",
    cost: "巴士需预约。一日游价格请看商品页",
    source: `nouhibus.co.jp，${OWN}`,
  },
  {
    place: "伊势（伊势神宫）",
    how: "从近铁名古屋站乘坐近铁列车。近铁是不同于 JR 的铁路公司，车站就在 JR 名古屋站旁",
    time: "约 1 小时 15 分。根据近铁岛风号的时刻表，列车于 10:25 从近铁名古屋站发车，11:40 抵达伊势市站，11:42 抵达宇治山田站",
    cost: `不适用 JR 发行的周游券。近铁周游券 1 日券 ${KINTETSU_PASS_1}`,
    source: `kintetsu.co.jp，${OWN}`,
  },
  {
    place: "京都、大阪及东海道新干线沿线其他目的地",
    how: "在同一站台搭乘继续向西行驶的列车",
    time: "名古屋大约位于东京–新大阪的三分之一处",
    cost: "适用与本页相同的车票规则",
    source: `本指南，${OWN}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "东京到名古屋新干线多久、票价多少？",
    a: `乘坐希望号最快 ${NOZOMI_FASTEST_MIN}，指定席单程 ${SMART_EX_NOZOMI}。根据 JR东海列车信息，直达的希望号车程为 ${NOZOMI_RANGE}；JR smartEX 成人普通车厢指定席单程 ${SMART_EX_NOZOMI}（光号・回声号 ${SMART_EX_HIKARI}，自由席 ${SMART_EX_NON_RESERVED}）。${CHECKED}核对。`,
  },
  {
    q: "东京到名古屋新干线自由席多少钱？",
    a: `根据 smartEX 自由席票价表，成人单程 ${SMART_EX_NON_RESERVED}，比希望号指定席便宜 ¥540。在 JR东海公布的希望号全车指定席期间（下一次为 2026 年 12 月 25 日至 2027 年 1 月 5 日），自由席车票只能乘坐光号和回声号。`,
  },
  {
    q: "希望号、光号、回声号该乘坐哪一种？",
    a: `单独购票时选择希望号，持周游券时选择光号，只有去途中小站时才乘坐回声号。希望号 ${NOZOMI_RANGE}，指定席 ${SMART_EX_NOZOMI}；光号 ${HIKARI_RANGE}，${SMART_EX_HIKARI}，同样直达不用换乘；回声号 ${KODAMA_RANGE}。持 JAPAN RAIL PASS 可乘坐光号和回声号，但仅凭周游券无法乘坐希望号。在该区间，这一限制仅使周游券持有人的乘车时间增加几分钟。`,
  },
  {
    q: "东京到名古屋买 JR Pass 划算吗？",
    a: `只往返一次不划算，但如果你本来就要买周游券，名古屋是最划算的中途停留地。7 日普通车厢 JAPAN RAIL PASS 在线购买 ${JR_PASS_7}，向海外旅行社购买的兑换券 ¥53,000；往返名古屋的两张指定席车票按 JR 的 smartEX 价格计算约 ¥22,200，从票价来看，购买周游券完全不划算。但从乘车时间来看，情况则不同：光号从东京直达名古屋，周游券持有人只多花几分钟（JR东海时刻表上光号 ${HIKARI_RANGE}，希望号 ${NOZOMI_RANGE}），而广岛区间要多花 1 小时 15 分。所以如果你已经购买了用于前往京都、金泽或广岛的周游券，加上名古屋几乎不增加成本。希望号附加车票在长途区间值得购买，但在该区间无需额外支付 ${NOZOMI_TICKET} 购买。周游券价格均来自 japanrailpass.net，${OWN} 核对。`,
  },
  {
    q: "需要提前订座吗？",
    a: `通常不需要。根据 JR东海时刻表，仅东京出发的希望号每天就有 ${NOZOMI_PER_DAY} 班，在日本的城际铁路中，这是一条适合直接到站乘车的线路。但在以下 8 个期间内，乘坐希望号必须提前订座。JR东海官方页面列出了希望号全车实行指定席、不设自由席的期间：${nozomiAllReservedPeriods.join("；")}。JR东海说明在这些期间，希望号以外的光号、回声号、瑞穗号、樱花号与燕子号“照常设置自由席”，因此可选择无需提前订座的较慢列车。指定席车票于列车从始发站出发之日前 1 个月的 10:00 开售。持周游券乘坐适用列车时可免费预订指定席，因此没有理由不提前订座。${OWN} 核对。`,
  },
];

const topPrep = [
  withKlookLocale(nagoyaArrivalShinkansenPrep[0], LOCALE, {
    label: "名古屋站周边酒店",
    ctaLabel: "在 Klook 查看名古屋酒店 →",
    why: "名古屋站可搭乘新干线和地铁，住在这里的话，前往乐园或高山时，无需穿过整个市区。",
  }),
  withKlookLocale(nagoyaArrivalShinkansenPrep[1], LOCALE, {
    label: "吉卜力公园门票",
    ctaLabel: "查看吉卜力公园门票 →",
    why: "购买门票时需选择吉卜力大仓库的入场时段，建议与新干线车票一并预订，不要等到游览当天再购买。",
  }),
  withKlookLocale(nagoyaArrivalShinkansenPrep[2], LOCALE, {
    label: "日本乐高乐园（LEGOLAND® Japan）门票",
    ctaLabel: "查看乐高乐园门票 →",
    why: "一日票采用手机二维码电子票形式，同一个商品页也能选择名古屋 SEA LIFE 水族馆套票与快速通行证。",
  }),
  withKlookLocale(nagoyaArrivalShinkansenPrep[3], LOCALE, {
    label: "名古屋出发吉卜力公园与爱知航空博物馆巴士一日游",
    ctaLabel: "查看名古屋出发巴士一日游 →",
    why: "不想自己安排 Linimo 换乘的话，可以参加从名古屋出发的拼团巴士一日游。",
  }),
];

const tourPicks = [
  withKlookLocale(ghibliParkNagoyaBusTour, LOCALE, {
    title: "名古屋出发吉卜力公园与爱知航空博物馆巴士一日游",
    desc: "从名古屋出发的拼团巴士一日游，行程涵盖吉卜力公园和爱知航空博物馆，无需自行安排 Linimo 换乘",
  }),
  withKlookLocale(takayamaShirakawagoNagoyaDayTrip, LOCALE, {
    title: "名古屋出发高山与白川乡一日游",
    desc: "从名古屋站出发，行程标注的往返总时长约为 11 小时，白川乡与高山老街各停留约 2 小时",
  }),
  withKlookLocale(shirakawagoTakayamaOldTownDayTour, LOCALE, {
    title: "白川乡与高山老街一日游（可加购飞驒牛午餐）",
    desc: "另一个名古屋出发、去同样两地的一日游，飞驒牛午餐可额外购买，不包含在基本团费内",
  }),
  withKlookLocale(legolandJapanHotelPackage, LOCALE, {
    title: "LEGOLAND® Japan 乐高乐园酒店住宿",
    desc: "在乐园入口旁的度假酒店主题客房住宿一晚，含早餐。乐园开放时间为 10:00–17:00，可分两个上午游玩",
  }),
];

const stayAreas = [
  withKlookLocale(nagoyaParkStayAreas[0], LOCALE, {
    area: "名古屋站",
    why: "前往两个乐园的交通都从这里出发：乘坐东山线到藤丘换乘 Linimo，或乘坐青波线到金城埠头（青波线公布的车程为 24 分钟，票价为 ¥360）。东海道新干线也停靠该站。",
  }),
  withKlookLocale(nagoyaParkStayAreas[1], LOCALE, {
    area: "吉卜力公园周边（长久手、濑户）",
    why: "该区域位于市区之外，可选择 Linimo 沿线的酒店。要赶上午 9 点吉卜力大仓库入场时间的话就选这里，乐园就在爱·地球博纪念公园站 2 号出口外。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京到名古屋新干线" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function LastChecked({ date, sources }: { date: string; sources: { label: string; href?: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>最后核对：{date}</strong>。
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

export default function ZhCnTokyoToNagoyaShinkansenPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            东京到名古屋新干线多久？希望号直达最快 {NOZOMI_FASTEST}，多数为 {NOZOMI_RANGE}；smartEX 指定席单程 {SMART_EX_NOZOMI}（JR东海与 smart-ex.jp，{CHECKED}核对）。直达的希望号每隔几分钟一班，持周游券乘光号也只多花几分钟。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "smartEX 与 JR 集团官方票价（注明核对日期）", "JR Pass 是否划算", "从名古屋出发的旅游目的地"].map((t) => (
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
            <span className={styles.verdictLabel}>先说结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最快车程</p>
                <p className={styles.verdictStatValue}>{NOZOMI_FASTEST}（希望号），不用换乘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>普通车厢指定席</p>
                <p className={styles.verdictStatValue}>单程 {SMART_EX_NOZOMI}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR Pass（光号）</p>
                <p className={styles.verdictStatValue}>可以乘坐，{HIKARI_RANGE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>东京出发的希望号（每天）</p>
                <p className={styles.verdictStatValue}>{NOZOMI_PER_DAY} 班，首班车 06:00</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              从东京乘坐<strong>新干线</strong>希望号直达名古屋，最快只需{" "}
              <strong>{NOZOMI_FASTEST_MIN}（{NOZOMI_FASTEST}）</strong>。通过 JR 的 smartEX 购买普通车厢指定席车票，单程票价为 <strong>{SMART_EX_NOZOMI}</strong>。
              仅凭 JAPAN RAIL PASS 无法乘坐希望号，但可乘坐同样直达名古屋的光号，车程 <strong>{HIKARI_RANGE}</strong>。不使用周游券时，票价为{" "}
              {SMART_EX_HIKARI}。数据来自 JR东海与 smart-ex.jp，{CHECKED}核对。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看东京 → 名古屋车票 →
              </KlookLink>
              <JbtButton route="tokyoNagoya" locale="zh-cn" />
              <KlookLink href={GHIBLI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                名古屋出发吉卜力公园一日游 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>简短回答</span>
          <h2 className={styles.sectionTitle}>东京到名古屋新干线多久、票价多少？</h2>
          <p className={styles.bodyText}>
            <strong>直达的希望号最快 {NOZOMI_FASTEST_MIN}，指定席单程 {SMART_EX_NOZOMI}</strong>（几乎所有希望号都是 {NOZOMI_RANGE}，smartEX 成人一般期票价）。
          </p>
          <p className={styles.bodyText}>
            JR东海的时刻表显示，平日从东京出发、停靠名古屋的希望号共 {NOZOMI_PER_DAY} 班，首班车 06:00。光号需 {HIKARI_RANGE}、{SMART_EX_HIKARI}，各站停靠的回声号需 {KODAMA_RANGE}，自由席不分车种为 {SMART_EX_NON_RESERVED}。希望号往返为 ¥22,200，不到 7 日 JAPAN RAIL PASS（{JR_PASS_7}）的一半。smartEX 旺季加 ¥200（最旺季加 ¥400），淡季减 ¥200。
          </p>
          <Table
            head={["列车", "东京 → 名古屋车程", "指定席（smartEX）", "备注"]}
            rows={answerRows.map((r) => [r.train, r.time, r.fare, r.note])}
          />
          <LastChecked
            date={LAST_CHECKED}
            sources={[
              { label: "JR东海列车信息（东京，西行方向）", href: JRC_TRAININFO_URL },
              { label: "smartEX 指定席票价表（smart-ex.jp）", href: SMART_EX_PDF_URL },
              { label: "smartEX 自由席票价表", href: SMART_EX_NON_RESERVED_PDF_URL },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            要在名古屋过夜的话，
            <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>
              名古屋两日行程指南（英文）
            </Link>
            介绍抵达后的两天游览安排，
            <Link href="/guides/attractions/nagoya-castle-tickets" style={linkStyle}>
              名古屋城门票指南（英文）
            </Link>
            则介绍大多数游客在名古屋市区安排的半日游览行程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              购买东京 → 名古屋车票 →
            </KlookLink>
          </div>
          <ShinkansenWhereToBuy route="tokyoNagoya" locale="zh-cn" />
        </section>

        <KlookTripPrep
          headingLevel={3}
          label="与新干线车票同时预订"
          heading="和车票一起预订的名古屋行程"
          intro="乘坐新干线可抵达名古屋站。此外还需安排车站附近的住宿，并购买指定日期和入场时段的乐园门票，建议购买车票时一起定好。"
          items={topPrep}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>为什么名古屋往往被游客忽略</h2>
          <p className={styles.bodyText}>
            因为大多数游客只把名古屋视为乘火车前往京都时途经的一座城市。从时刻表来看，名古屋大约位于东海道新干线东京到新大阪的三分之一处，是日本乘坐长途列车最轻松的区间：希望号最快{" "}
            <strong>{NOZOMI_FASTEST}</strong>，不用换乘，仅东京出发的希望号每天就有 {NOZOMI_PER_DAY} 班。
          </p>
          <p className={styles.bodyText}>
            这一区间的车票选择也是整条线路中最简单的，原因如下。在其他东海道新干线、山阳新干线区间，仅凭 <strong>JAPAN RAIL PASS</strong>
            无法乘坐希望号，因此只能在额外购票和乘坐较慢的列车之间作出选择。东京到名古屋是例外：<strong>光号</strong>同样直达，持周游券乘坐也无需换乘，车程仅增加约 15 分钟。
            这一区间也可购买 {NOZOMI_TICKET} 的希望号附加车票，但通常没有必要购买。
          </p>
          <p className={styles.bodyText}>
            真正需要规划的是抵达之后。与其说名古屋是一座观光城市，不如说它是前往四个旅游目的地的交通枢纽：乘坐 Linimo 去吉卜力公园、乘坐青波线前往乐高乐园、经山区公路前往白川乡和高山，以及乘坐
            JR 周游券不能使用的铁路去伊势神宫。前往这些目的地的交通服务分别由不同运营方提供，票价也各不相同，其中两处还有各自的预约规定。这些是本次旅行中最值得提前了解的事项，下文将逐一介绍。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>列车</span>
          <h2 className={styles.sectionTitle}>希望号、光号、回声号车程比较</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            最快 {NOZOMI_FASTEST}，直达。以下各项数据均注明来源和核实日期，也说明了为什么在这个区间，持周游券乘车的行程与购买普通车票的行程几乎没有差别。
          </p>
          <Table
            head={["项目", "内容", "说明", "出处与核对日期"]}
            rows={routeRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            新干线车票的基本知识（票价的两部分构成、座席类别及周游券的适用列车）请看
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线指南（英文）
            </Link>
            ；
            <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              东京到京都交通指南
            </Link>
            介绍同一线路继续前行 40 分钟的区间；
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" style={linkStyle}>
              东京到广岛新干线（英文）
            </Link>
            则介绍周游券使用限制对行程影响较大的区间。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              东京 → 名古屋车票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>东京到名古屋的各类车票及周游券价格</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望号普通车厢指定席单程 {SMART_EX_NOZOMI}，光号或回声号的同等座席票价为 {SMART_EX_HIKARI}。两者均为 JR 的网上购票价格，已于 {OWN}
            根据 smart-ex.jp 公布的 smartEX 票价表核实（1 名成人、平常期）。需要说明的是，JR东海未公布固定的车站购票价格表。因此，下表中的车站购票价格为本站经四舍五入后得出的参考价格，并已注明。
          </p>
          <Table
            head={["车票", "价格", "内容", "出处与核对日期"]}
            rows={priceRows.map((r) => [r.item, r.price, r.covers, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            价格可能变动，购买前请再确认。车站售票处的票价是 JR Pass 可乘坐列车（东海道新干线、山阳新干线为光号、樱花号、回声号）平常期单程的基本票价加指定席特急费用（普通车厢），为四舍五入的参考值。smartEX
            的网上购票价格与车站购票价格不同；旺季与淡季的指定席费用会上下浮动几百日元。本页不列出 Klook 价格，因为 Klook 价格按日期变化，请在商品页面查看所选出行日期对应的价格。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>东京到名古屋买 JR Pass 划算吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果只在东京和名古屋之间往返，则不划算。去程和返程各一张指定席车票，按 JR 的 smartEX 价格计算约 ¥22,200，7 日普通车厢周游券在线购买 {JR_PASS_7}，在海外购买的兑换券
            ¥53,000。但如果原本就计划使用周游券，并将名古屋<em>加入</em>行程，名古屋是沿线最划算的城市，因为持周游券几乎不多花时间。
          </p>
          <Table
            head={["选项", "费用", "车票包含的权益", "适合的情况"]}
            rows={compareRows.map((r) => [r.option, r.cost, r.gets, r.pick])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            JR 的官方规定明确指出：持周游券乘坐希望号或瑞穗号，需另购仅向 JAPAN RAIL PASS 持有人销售的专用车票，而且“绿色车厢车票、普通车厢指定席车票与普通车厢自由席车票价格相同”。东京或品川到名古屋这张车票为{" "}
            <strong>{NOZOMI_TICKET}</strong>，这是 JR 所公布的六个区间中价格最低的附加车票，也是最没有必要购买的。
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 指南
            </Link>
            可以按你自己的行程计算是否划算，
            <Link href="/guides/transport/tokyo-to-kanazawa" style={linkStyle}>
              东京到金泽指南（英文）
            </Link>
            则介绍经中部地区从北面前往白川乡的另一条旅行路线。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS（7/14/21 日）→
            </KlookLink>
            <KlookLink href={SHORYUDO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              升龙道高速巴士周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>订座</span>
          <h2 className={styles.sectionTitle}>需要提前订座吗？</h2>
          <p className={styles.bodyText}>
            一年中的大部分时间都无需提前订座。根据 JR东海时刻表，东京出发的希望号每天 {NOZOMI_PER_DAY} 班，在日本的城际铁路中，这是一条适合直接到站搭乘下一班列车的线路。不过，以下 8 个期间必须提前预订希望号的座席。JR东海在下列旺季期间将
            <strong>希望号全车座席设为指定席</strong>，这些期间前往名古屋的希望号列车不设自由席。于 {OWN} 在 JR东海官方页面核对：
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
            该区间可选择光号作为替代列车。JR东海说明在同样的期间，希望号以外的列车，包括光号、回声号、瑞穗号、樱花号与燕子号，“照常设置自由席”，而光号从东京直达名古屋。因此即使在黄金周期间，也有无需提前订座即可乘坐的列车，只是多花约 15 分钟。
          </p>
          <p className={styles.bodyText}>
            如需提前订座，各类列车的指定席车票开售时间均相同：指定席车票于列车从始发站出发之日前 <strong>1 个月的 10:00</strong>
            开售，例如 4 月 1 日出发的列车从 3 月 1 日 10:00 开售。持<strong>JAPAN RAIL PASS</strong>
            乘坐适用列车时，可免费预订指定席，在该区间无需额外付费。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              选择车次与座位等级 →
            </KlookLink>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>从名古屋出发</span>
          <h2 className={styles.sectionTitle}>名古屋值得停留吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            名古屋值得作为住宿区域，主要原因是下表所列目的地的交通便利性，而非市区本身。从东京出发交通不便或无法当天往返的四个目的地，从名古屋站出发都很方便，其中两条交通线路的乘车地点就在新干线抵达的同一座车站内。
          </p>
          <Table
            head={["目的地", "交通方式", "所需时间", "费用", "出处与核对日期"]}
            rows={fromNagoyaRows.map((r) => [r.place, r.how, r.time, r.cost, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            前往其中两处目的地时，提前了解当地预约规定比预订新干线车票更重要。吉卜力公园实行指定日期和入场时段的门票制度，两个月前开售，吉卜力大仓库实行指定时段入场；开售日程、两种门票类别与官方价格请看
            <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>
              吉卜力公园门票指南（英文）
            </Link>
            。乐高乐园的门票价格随游览日期变化，
            <Link href="/guides/attractions/legoland-japan-tickets" style={linkStyle}>
              乐高乐园门票指南（英文）
            </Link>
            有说明。前往北部山区的部分巴士班次需要提前预约，
            <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>
              高山与白川乡指南（英文）
            </Link>
            整理了各班次的相关信息。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GHIBLI_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              吉卜力公园门票 →
            </KlookLink>
            <KlookLink href={LEGOLAND_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              LEGOLAND® Japan 乐高乐园门票 →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            从东京去大阪的途中可以在名古屋停留吗？
          </h3>
          <p className={styles.bodyText}>
            持乘车距离超过 100 公里的乘车券（基本车费）即可中途下车。JR东海允许在起点与终点之间的车站中途下车（出站后再进站），但不能走回头路。新干线特急券不适用中途下车规则，因此需要分别购买东京 → 名古屋和名古屋 →
            新大阪的特急券。smartEX 车票不适用中途下车规则，出站后，未乘坐区间的车票即失效。以上规定于 2026 年 11 月 13 日在 JR东海的
            <a href="https://global.jr-central.co.jp/en/tickets/type/stopovers.html" target="_blank" rel="noopener">
              中途下车说明页面
            </a>
            与 smart-ex.jp 核对。到新大阪的票价请看
            <Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              东京到大阪新干线指南
            </Link>
            。如果计划在名古屋停留半天，
            <Link href="/guides/attractions/nagoya-castle-tickets" style={linkStyle}>
              名古屋城门票指南（英文）
            </Link>
            介绍了名古屋城的门票价格、开放时间，以及天守阁不对外开放的情况。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>携带超大件行李有哪些规定？</h2>
          <p className={styles.bodyText}>
            携带三边长度之和<strong>超过 160 厘米</strong>的行李时，必须提前预订相应座席。根据 JR东海的行李规定，三边长度之和为<strong>161 至 250 厘米</strong>
            的行李属于超大件行李，必须将行李放在设有超大件行李放置区的座席后方。预订此类座席无需支付额外费用，JR 说明车票“与普通车厢、绿色车厢指定席同价”。
          </p>
          <p className={styles.bodyText}>
            带着超大件行李却没有预约就上车，要付<strong>¥1,000（含税）的行李手续费</strong>。{OWN}
            核对。可在车站售票处、指定席自动售票机或网上预订带超大件行李放置区的座席。实际上，大多数用于航空托运的行李箱三边长度之和均在 160 厘米以下，所以这条规定针对的是滑雪板包、高尔夫球包、超大行李箱与装入收纳袋的婴儿车。带超大件行李放置区的座席仅设于指定席车厢，因此购买自由席车票也必须遵守这项规定。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>当天往返或过夜</span>
          <h2 className={styles.sectionTitle}>可以从东京出发，当天往返吉卜力公园吗？</h2>
          <p className={styles.bodyText}>
            可以，但实际行程比想象中更加紧凑。新干线希望号单程约 <strong>1 小时 35 分</strong>，根据运营方公布的信息，从名古屋站巴士中心乘坐名铁直达巴士需{" "}
            <strong>40 分钟</strong>。因此，不计园内游览时间，仅往返交通就需要远超 4 个半小时。
          </p>
          <p className={styles.bodyText}>
            真正的限制不是距离，而是门票。
            <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>
              吉卜力公园门票（英文）
            </Link>
            须按指定日期和入场时段预订。吉卜力大仓库实行指定时段入场，上午时段最先售罄。如果从东京出发，想赶上吉卜力大仓库上午 9 点的入场时段，就得在 06:00
            前上车；而且名铁直达巴士在乐园闭园日停运，闭园日包括星期二。在名古屋或 Linimo 沿线的长久手酒店住一晚，这样就能将原本需要天亮前出发的行程，变为正常的早晨出发安排。
          </p>
          <p className={styles.bodyText}>
            前往白川乡的行程则更加紧凑。从名古屋还需乘坐 2 小时 45 分的巴士，且必须提前预约。从东京出发当天往返，根本无法充分游览。如果此次旅行的目的地是其中任意一处，请安排一晚住宿；如果不想自己规划当地交通，名古屋站出发的一日游正是为了解决交通换乘不便的问题而设置的。2027 年 1 月 11、17、24、31 日四晚的夜间亮灯也有名古屋出发的巴士团，日期与预约方式见<Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up">白川乡点灯 2027</Link>。
          </p>
        </section>

        <KlookTourPicks
          heading="从名古屋出发的一日行程"
          intro="四个行程都从名古屋站或附近出发：无需自行安排 Linimo 换乘的吉卜力公园一日游、单独购买乐园门票的选项，以及两种白川乡与高山一日游，一次预订即可安排原本需要两次巴士换乘的山区行程。请在商品页面查看所选出行日期的可预订情况及当前价格。"
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="在名古屋过夜，住在哪里比较方便？"
          intro="可选择以下两个住宿区域，具体选择取决于上表所列行程安排：如果名古屋只是长途铁路行程中的一站，且计划当天往返乐园，就住车站周边；如果此行的目的是赶上吉卜力大仓库上午 9 点的入场时段，就住 Linimo 沿线。"
          areas={stayAreas}
          mapPlace="nagoyaStation"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>上车前</span>
          <h2 className={styles.sectionTitle}>乘车前别忘了准备的一件事</h2>
          <p className={styles.bodyText}>
            手机上网。抵达名古屋站后的各项行程安排都需要使用手机：吉卜力公园门票为注明入场时间的二维码电子票，需要根据实际抵达时间查询名铁巴士和浓飞巴士的时刻表，在藤丘站换乘
            Linimo 时，有地图指引就很方便，没有地图则会比较麻烦。出发前开通 eSIM，即可直接通过手机查询上述信息。{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>
              日本 eSIM 推荐指南
            </Link>
            对比了其他 eSIM 服务，
            <Link href="/zh-cn/guides/transport/ic-cards-japan" style={linkStyle}>
              IC 卡指南
            </Link>
            则说明下了新干线之后，如何使用 IC 卡通过名古屋地铁、青波线和名铁的检票闸机。
          </p>
        </section>

        <Related
          items={[
            { href: "/guides/attractions/nagoya-2-day-itinerary", title: "名古屋两日行程（2026）：吉卜力公园或乐高乐园（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2小时27分・票价14,720日元" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "吉卜力公园门票 2026：购买方式、价格与开售日（英文）" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "乐高乐园门票（2026）：按日期的价格（英文）" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山与白川乡一日游（2026）：出发班次与费用（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新干线指南 2026：车票、周游券与首次乘车攻略（英文）" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：价格、是否划算与购买方式" },
            { href: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线 2026：票价、车程时间与购票方式" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "东京到广岛新干线：车程、票价与 JR Pass（英文）" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽（2026）：光辉号车程、座位与周游券（英文）" },
            { href: "/zh-cn", title: "简体中文指南总览 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一个半小时的车程，接下来规划真正重要的游览行程</h2>
            <p className={styles.ctaBannerDesc}>
              单独购票时选择希望号，持周游券时预订光号的指定席。在该区间，两种列车的车程相差约 15 分钟。接下来，根据前往名古屋的旅行目的，确定吉卜力公园的入场时间，或预订前往北部山区的巴士。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京 → 名古屋车票 →
              </KlookLink>
              <KlookLink href={SHIRAKAWAGO_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看白川乡一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
