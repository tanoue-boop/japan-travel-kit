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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  hanedaLimousineBus,
  jrPassWholeJapan,
  klookEsim,
  kyotoToTokyoArrivalStayAreas,
  kyotoToTokyoTripPrep,
  luggageDeliveryCards,
  naritaLimousineBus,
  shinkansenKyotoTokyo,
  tokyoPrivateAirportTransfer,
  tokyoSharedAirportTransfer,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/kyoto-to-tokyo-shinkansen) section by section as of
// 2026-11-27 (task jtk-20261127-TR01): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 京都到东京新干线 — the phrase Simplified Chinese results use for this route
// (ekitan.com/zh-cn "从京都到东京的新干线票价和订票方式", railmonsters, shinkansen-ticket.com/zh-hans).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen";
// C01 (4 Dec 2026): same direction as the English page — the smartEX Nozomi fare and the
// median Nozomi time first (both re-read on the English page's sources on 4 Dec 2026).
// C01 23 Dec 2026 (second and last title change on this edition): GSC landed on the question "京都到东京新干线多久"
// (9 impressions, 7.3), so the title, H1, og and JSON-LD lead with that question and answer it with the time and
// fare. 2 h 12 min and ¥13,970 are the figures the zh-tw edition re-read on 19 Dec 2026 (JR Central traininfo and
// the smartEX fare PDF, "As of April 1, 2025"). The "更新于" line now sits in the badges under the H1 only.
const TITLE = "京都到东京新干线多久？2026：约2小时12分、¥13,970";
const H1 = "京都到东京新干线多久？2026：约 2 小时 12 分、¥13,970，票价与订票方式";
const DESC =
  "京都到东京新干线：希望号 2 小时 12 分、每小时 8–12 班，指定席 ¥13,970、自由席 ¥13,320，JR Pass 另付 ¥4,960。";

const OWN_ISO = "2026-10-29";
const OWN = dateLabel(OWN_ISO, LOCALE);
const NOW = dateLabel("2026-11-11", LOCALE);
const TODAY_ISO = "2026-11-27";
const TODAY = dateLabel(TODAY_ISO, LOCALE);

const FARE_SOURCES = [
  { label: "smartEX 票价（JR东海）", href: "https://smart-ex.jp/en/product/plan/service/" },
  { label: "JR东海列车运行信息", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
  { label: "JR东海票价调整公告", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
  { label: "JAPAN RAIL PASS 希望号、瑞穗号专用附加票", href: "https://japanrailpass.net/en/use/special-ticket/" },
  { label: "JR东海超大行李说明", href: "https://global.jr-central.co.jp/en/info/oversized-baggage/" },
];

const STATION_NOZOMI = "¥14,170";
const NOZOMI_RESERVED = "¥13,970";
const HIKARI_RESERVED = "¥13,650";
const NON_RESERVED = "¥13,320";
const NOZOMI_TICKET = "¥4,960";
const JR_PASS_7 = "¥50,000";
const BAGGAGE_FEE = "¥1,000";

const SHINKANSEN_URL = klookFor(shinkansenKyotoTokyo.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const PRIVATE_TRANSFER_URL = klookFor(tokyoPrivateAirportTransfer.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const nozomiAllReservedPeriods = [
  "2026 年 4 月 24 日至 5 月 6 日（黄金周）",
  "2026 年 8 月 7 日至 16 日（盂兰盆节）",
  "2026 年 9 月 18 日至 23 日",
  "2026 年 10 月 10 日至 12 日",
  "2026 年 11 月 21 日至 23 日",
  "2026 年 12 月 25 日至 2027 年 1 月 5 日",
  "2027 年 1 月 9 日至 11 日",
  "2027 年 3 月 20 日至 22 日",
];

const trainTypeRows = [
  {
    train: "结论：乘坐希望号",
    time: "大多数车次 2 小时 12 分，不用换乘",
    count: "白天每小时 8–12 班",
    reserved: `${NOZOMI_RESERVED}（车站购票 ${STATION_NOZOMI}）`,
    nonReserved: NON_RESERVED,
    pass: `光号无需另付费用；希望号另购 ${NOZOMI_TICKET} 专用附加票`,
  },
  {
    train: "希望号",
    time: "2 小时 7 分至 2 小时 15 分",
    count: "每天 151 班；07:00–21:00 每小时 8–12 班",
    reserved: NOZOMI_RESERVED,
    nonReserved: `${NON_RESERVED}（全车指定席的高峰期没有自由席）`,
    pass: `需另付费：每次乘坐均须购买 ${NOZOMI_TICKET} 的希望号、瑞穗号专用附加票`,
  },
  {
    train: "光号",
    time: "2 小时 24 分至 2 小时 51 分",
    count: "每天 30 班；每小时 2 班",
    reserved: HIKARI_RESERVED,
    nonReserved: NON_RESERVED,
    pass: "可以使用，免费预订指定席",
  },
  {
    train: "回声号",
    time: "3 小时 38 分",
    count: "每天 12 班；每小时 1 班（08:10–19:10）",
    reserved: HIKARI_RESERVED,
    nonReserved: NON_RESERVED,
    pass: "可以使用，免费预订指定席；每站都停",
  },
];

const stationRows = [
  {
    item: "开往东京的新干线站台",
    answer: "11 号与 12 号站台",
    detail:
      "在 JR 西日本 2026 年 11 月 11 日的京都站时刻表上，开往东京的列车全部在 11 号或 12 号站台发车。你乘坐的车次在哪个站台，以电子显示屏和车票为准；JR 西日本说明站台可能在当天变更",
    source: `timetable.jr-odekake.net，${NOW}`,
  },
  {
    item: "从车站南侧街道进站",
    answer: "八条口",
    detail:
      "新干线候车大厅位于八条口（南侧）。名为“新干线中央口”的检票口通往八条口，不要与北侧在来线的“中央口”混淆，这里最容易走错",
    source: `kyoto.travel（京都市观光协会），${NOW}`,
  },
  {
    item: "从车站北侧街道进站",
    answer: "中央口（京都塔一侧）",
    detail:
      "市营公交车总站位于北侧中央口前方、京都塔下方。从这里出发，拖着行李穿过车站走到新干线检票口，需要预留几分钟",
    source: `kyoto.travel，${NOW}`,
  },
  {
    item: "从 JR 在来线（京都线、湖西线、奈良线）换乘",
    answer: "中央换乘检票口",
    detail:
      "通过“JR 线换乘（中央换乘）”检票口，无须出站即可从在来线站台换乘新干线，检票口外就有自动扶梯、电梯和多功能卫生间",
    source: `kyoto.travel，${NOW}`,
  },
  {
    item: "从地铁乌丸线过来",
    answer: "地铁南检票口 → 八条一侧",
    detail:
      "新干线候车大厅的八条一侧通道，包括大厅内侧的八条东口，都经地下通往乌丸线的南检票口",
    source: `kyoto.travel，${NOW}`,
  },
];

const bookingRows = [
  {
    item: "指定席车票开售时间",
    answer: "乘车日前 1 个月",
    detail:
      "JR东海的行李说明写明，附超大行李放置区的座位与“其他指定席一样”提前 1 个月开售；JAPAN RAIL PASS 的希望号、瑞穗号专用附加票“从乘车日前 1 个月起至乘车当天”发售",
    source: `global.jr-central.co.jp 与 japanrailpass.net，${NOW}`,
  },
  {
    item: "2026–27 年尚未到来的希望号全车指定席期间",
    answer: "2026 年 12 月 25 日至 2027 年 1 月 5 日；2027 年 1 月 9 日至 11 日；2027 年 3 月 20 日至 22 日",
    detail:
      "这些日期希望号完全没有自由席车厢，无法当天买自由席车票乘坐希望号。光号与回声号照常设有自由席，但 JR东海提醒“可能非常拥挤”",
    source: `railway.jr-central.co.jp/nozomi 与 global.jr-central.co.jp/en/nozomi，${OWN}`,
  },
  {
    item: "三边之和 160 cm 以内的行李",
    answer: "无需预约，不收费",
    detail: "可放在座位上方的行李架、脚边或车厢连接处的行李放置区",
    source: `JR东海行李说明，${NOW}`,
  },
  {
    item: "161–250 cm 的行李",
    answer: "预订附超大行李放置区的座位",
    detail: `票价与普通车厢指定席或绿色车厢指定席相同；可在售票处、指定席售票机（“附超大行李放置区的座位”）或网上预订。没有预订就上车，需付含税 ${BAGGAGE_FEE} 的费用`,
    source: `JR东海行李说明，${NOW}`,
  },
  {
    item: "超过 250 cm 的行李",
    answer: "不能带上车",
    detail: "JR东海规定三边之和超过 250 cm 的行李“不能带入车厢”，请改用快递寄送",
    source: `JR东海行李说明，${NOW}`,
  },
];

const routeRows = [
  {
    item: "京都 → 东京最短车程",
    value: "2 小时 7 分；大多数希望号 2 小时 12 分",
    detail:
      "在 JR东海 2026 年 11 月 27 日的列车时刻信息中，京都开往东京的希望号全部需要 2 小时 7 分至 2 小时 15 分，不用换乘；当天最快的是末班车希望号 64 号，21:38 → 23:45",
    source: `traininfo.jr-central.co.jp，${TODAY}`,
  },
  {
    item: "每天从京都开往东京的车次",
    value: "193 班：希望号 151、光号 30、回声号 12",
    detail:
      "JR东海 2026 年 11 月 27 日的列表，只计算直达东京的车次。即 07:00 至 21:00 每小时 8–12 班希望号、每小时 2 班光号与 1 班回声号；回声号每站都停，比希望号慢约 1 个半小时",
    source: `traininfo.jr-central.co.jp，${TODAY}`,
  },
  {
    item: "开往东京的首班车与末班车",
    value: "06:14 与 21:38（23:45 到达）",
    detail:
      "开往东京的首班车是 06:14 的希望号 230 号，末班车是 21:38 的希望号 64 号，23:45 到达东京。当晚此后发车的东行列车仅开往名古屋",
    source: `traininfo.jr-central.co.jp，${TODAY}；timetable.jr-odekake.net，${NOW}`,
  },
  {
    item: "这条线路可购买的座席类型",
    value: "普通车厢自由席、普通车厢指定席、绿色车厢（Green Car）指定席",
    detail:
      "Klook 京都到东京线路页面列出的三种车票。东海道新干线没有 Gran Class，Gran Class 是东北与北陆新干线提供的座席等级。JR东海将在这条线路上推出新的座席等级 Supreme Class，等级高于绿色车厢，但该线路的购票页面目前尚未开放预订",
    source: `klook.com 铁路页面，${OWN}`,
  },
  {
    item: "东京地区的下车站点",
    value: "依次为新横滨、品川、东京",
    detail:
      "根据 JR东海的车站列表，东行的停靠顺序为：京都、米原、岐阜羽岛、名古屋、三河安城、丰桥、滨松、挂川、静冈、新富士、三岛、热海、小田原、新横滨、品川、东京。最后三站在哪里下车需要认真选择，详见下文",
    source: `global.jr-central.co.jp 车站列表，${OWN}`,
  },
  {
    item: "改从新大阪出发",
    value: "同样的列车也往反方向行驶",
    detail:
      "从整条线路的运行时间来看，JR东海表示“从东京站到新大阪只需 2 小时 21 分”。京都是新大阪的前一站，所以从京都出发的车程仅比从大阪出发短约 15 分钟",
    source: `JR东海 Shinkansen Perfect Guide，${OWN}`,
  },
];

const priceRows = [
  {
    item: "希望号普通车厢指定席",
    price: NOZOMI_RESERVED,
    covers:
      "JR东海 smartEX 成人 1 人、单程、平常期的价格。按 smartEX 的季节规则，淡季便宜 ¥200，旺季更贵",
    source: `smart-ex.jp 票价表 "As of April 1, 2025"，${TODAY}`,
  },
  {
    item: "希望号普通车厢指定席（车站购票）",
    price: STATION_NOZOMI,
    covers:
      "JR东海东京、品川至京都希望号平常期的标准票价，在售票机或 JR 售票处购买。JR东海与 JR 西日本已宣布，自 2027 年 7 月 1 日起购买的该区间希望号指定席车票，费用将上调 ¥700；自由席费用不变",
    source: `jr-central.co.jp 2023 年 5 月 30 日与 2026 年 10 月 16 日公告，${TODAY}`,
  },
  {
    item: "光号或回声号普通车厢指定席",
    price: HIKARI_RESERVED,
    covers:
      "车程较长的车次中同类型的座席，比希望号便宜 ¥320。持有 JAPAN RAIL PASS 即可乘坐这些车次，无需另外购票",
    source: `smart-ex.jp 票价表 "As of April 1, 2025"，${NOW}`,
  },
  {
    item: "普通车厢自由席",
    price: NON_RESERVED,
    covers:
      "可乘坐任何设有自由席车厢的希望号、光号或回声号，有空位就坐。在本页下方列出的高峰期，希望号全车指定席，无法选择自由席",
    source: `smart-ex.jp 票价表 "As of April 1, 2025"，${NOW}`,
  },
  {
    item: "绿色车厢指定席",
    price: "票价高于普通车厢指定席，作为独立的座席等级销售",
    covers:
      "Klook 京都到东京线路页面出售这条线路的全部三个等级。绿色车厢更安静、更宽敞；适合观赏富士山的靠窗座位编号字母也不同，JR东海推荐的绿色车厢观景座位为 D 座，而非 E 座",
    source: `klook.com 铁路页面与 JR东海 Shinkansen Perfect Guide，${OWN}`,
  },
  {
    item: "JR Pass 持有人专用的希望号、瑞穗号附加票",
    price: `东京至京都 ${NOZOMI_TICKET}`,
    covers:
      "JAPAN RAIL PASS 持有人每次乘坐希望号都必须购买的专用附加票。JR 说明“绿色车厢、普通车厢指定席与普通车厢自由席价格相同”，并且“从乘车日前 1 个月起至乘车当天”发售",
    source: `japanrailpass.net，${OWN}`,
  },
  {
    item: "JAPAN RAIL PASS 普通车厢",
    price: `7 天 ${JR_PASS_7}、14 天 ¥80,000、21 天 ¥100,000（网上购买）`,
    covers:
      "通过海外旅行社购买兑换券则为 ¥53,000、¥84,000、¥105,000。绿色车厢网上购买为 ¥70,000、¥110,000、¥140,000，兑换券为 ¥74,000、¥116,000、¥147,000",
    source: `japanrailpass.net 官方价格页面，${OWN}`,
  },
  {
    item: "未预订超大行李对应座席",
    price: `含税 ${BAGGAGE_FEE}`,
    covers:
      "携带三边之和超过 160 cm 的行李、却没有预订附行李放置区的指定席上车时，JR 收取的费用。预订附行李放置区的座位无须额外付费，详见下文行李部分",
    source: `JR东海行李说明，${OWN}`,
  },
];

const compareRows = [
  {
    option: "提前购买普通车厢指定席车票",
    cost: `希望号 ${NOZOMI_RESERVED}，光号 ${HIKARI_RESERVED}（smartEX）`,
    gets: "在 2 小时的直达列车行程中有自己的指定座位，离开酒店前就把行李问题安排好。",
    pick: "这是首选方案，尤其适合在京都住宿的最后一天早上出发：你带着整趟旅程购买的物品，又必须赶上计划乘坐的列车。",
  },
  {
    option: "购买普通车厢自由席车票，当天直接乘车",
    cost: `${NON_RESERVED}（smartEX）`,
    gets: "抵达站台后，可乘坐任何设有自由席车厢的列车。",
    pick: "平日只带随身行李时可以这样做。下方的高峰期就不适合，因为希望号完全没有自由席车厢。",
  },
  {
    option: "用 JAPAN RAIL PASS 乘光号或回声号",
    cost: `网上购买 ${JR_PASS_7}，兑换券 ¥53,000`,
    gets: "这一程无需另付费用，到了东京还能乘山手线和成田特快。光号（根据 JR东海 11 月 27 日的时刻表，车程为 2 小时 24 分至 2 小时 51 分）与回声号（3 小时 38 分）都是直达。",
    pick: "只适合同一周已经安排了广岛、金泽或东北的行程。京都到东京单程加上东京到京都单程，远远不到 ¥50,000。",
  },
  {
    option: "JAPAN RAIL PASS 加希望号专用附加票",
    cost: `${JR_PASS_7} 加这一程的 ${NOZOMI_TICKET}`,
    gets: "在使用周游券的同时，也能乘坐速度更快的列车：约 2 小时 12 分，而光号要 2 小时 24 分至 2 小时 51 分。",
    pick: "如果抵达后需要赶飞机，或在东京已有固定时间的预约安排，值得加购。无论乘坐绿色车厢、普通车厢指定席还是自由席，JR 规定的专用附加票价格均相同。",
  },
  {
    option: "夜间巴士",
    cost: "票价仅为新干线的一小部分，车程约 7 到 8 小时",
    gets: "两座城市之间最便宜的交通方式，在车上过夜。",
    pick: "拖着装满物品的行李箱前往东京时，通常不适合选择夜间巴士。东京到京都的页面有完整比较，这里不再重复那张表。",
  },
];

const buyRows = [
  {
    way: "结论：大多数游客选 smartEX",
    price: `希望号指定席 ${NOZOMI_RESERVED}，比车站价 ${STATION_NOZOMI} 便宜 ¥200`,
    when: "提前购票，并通过座位示意图选择座席，改签免费；想在出发前付款，可以选 Klook",
    board: "二维码车票或已绑定的 IC 卡",
  },
  {
    way: "smartEX（JR东海官方网站与应用程序，有英文）",
    price: `希望号 ${NOZOMI_RESERVED}；光号或回声号 ${HIKARI_RESERVED}；自由席 ${NON_RESERVED}`,
    when: "可从乘车日前 1 年的早上 5:30 起购票（乘车日前 1 个月确定车次与座位），最迟可在发车前 4 分钟购票。发车前改签免费；退票手续费 ¥320",
    board: "用二维码车票或 IC 卡直接通过新干线检票口",
  },
  {
    way: "车站售票机或 JR 售票处",
    price: `希望号指定席 ${STATION_NOZOMI}，平常期`,
    when: "指定席车票在乘车日前 1 个月开售；JR Pass 持有人也在这里预订座位、购买希望号、瑞穗号专用附加票",
    board: "凭纸质车票通过检票口",
  },
  {
    way: "Klook（京都到东京线路页面）",
    price: "所选日期的价格以商品页面为准（本页不列出）",
    when: "出发前用中文购票；线路页面出售自由席、普通车厢指定席与绿色车厢指定席",
    board: "按照商品页面上的取票或乘车说明",
  },
];

const arrivalRows = [
  {
    station: "结论：东京站",
    forWho: "大多数游客；如果要去羽田、涩谷或台场，改在品川下车",
    why: "终点站，不用担心坐过站；品川是前一站",
    transfer: "见下面两行",
    source: `JR东海车站列表，${OWN}`,
  },
  {
    station: "东京站",
    forWho: "丸之内、银座、日本桥、浅草、上野，以及从成田出境的人",
    why: "作为终点站，无须担心坐过站。在同一座车站内即可换乘成田特快、丸之内线、山手线、中央线及京叶线，东海道新干线站台也在站内",
    transfer: "成田特快；JR 山手线、中央线、京叶线；东京地铁丸之内线",
    source: `JR东海车站列表，${OWN}`,
  },
  {
    station: "品川",
    forWho: "涩谷、目黑、台场、横滨，以及从羽田出境的人",
    why: "位于终点站前一站，可省去前往东京站的最后一段车程，并避开东京站内的人流。可在同一座车站换乘前往羽田机场的京急线，乘山手线几站就到涩谷",
    transfer: "JR 山手线；京急线往羽田机场",
    source: `JR东海车站列表，${OWN}`,
  },
  {
    station: "新横滨",
    forWho: "横滨、港未来、镰仓等东京西南方向的区域",
    why: "位于东京站前两站。如果当晚住横滨而不是东京，在这里下车就不用带着行李折返将近一小时",
    transfer: "前往横滨市区的在来线",
    source: `JR东海车站列表，${OWN}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "京都到东京新干线多久？",
    a: `乘坐速度最快的车种希望号，车程约为 2 小时 12 分，不用换乘；在 JR东海 2026 年 11 月 27 日的京都站发车时刻表中，所有希望号的车程均为 2 小时 7 分至 2 小时 15 分。光号需要 2 小时 24 分至 2 小时 51 分，每站都停的回声号需要 3 小时 38 分。白天每小时有 8–12 班希望号，另有 2 班光号与 1 班回声号；开往东京的首班车 06:14 发车，末班车 21:38 发车、23:45 到达。核实日期为 ${TODAY}；车程因车次与日期略有不同。`,
  },
  {
    q: "京都到东京新干线票价多少？",
    a: `通过 JR东海的 smartEX 购票，单程希望号指定席 ${NOZOMI_RESERVED}，光号或回声号指定席 ${HIKARI_RESERVED}，自由席 ${NON_RESERVED}；以上为成人 1 人、平常期，来自 smartEX 的票价表（"As of April 1, 2025"），核实日期为 ${TODAY}。在车站售票机或售票处购买，希望号指定席为 JR东海的标准票价 ${STATION_NOZOMI}。指定席淡季便宜 ¥200，旺季贵 ¥200–¥400。JR东海已宣布，自 2027 年 7 月 1 日起购买的东京至京都希望号指定席车票，费用将上调 ¥700；自由席不变。`,
  },
  {
    q: "从京都乘希望号可以用 JR Pass 吗？",
    a: `需要另付费用：JAPAN RAIL PASS 持有人在京都与东京之间每乘一次希望号，都要购买 ${NOZOMI_TICKET} 的希望号、瑞穗号专用附加票；光号与回声号无需另付费用，也可免费预订指定席。希望号专用附加票从乘车日前 1 个月开售，绿色车厢、普通车厢指定席及自由席所需的专用附加票价格相同（japanrailpass.net，核实日期为 ${TODAY}）。如果只考虑这一段行程，购买周游券并不划算：7 天普通车厢周游券网上购买 ${JR_PASS_7}，兑换券 ¥53,000，而 smartEX 单程票价是 ${NOZOMI_RESERVED}。同一周内还安排了广岛、金泽或东北地区的行程时，购买周游券才划算。`,
  },
  {
    q: "京都到东京新干线需要提前购票吗？",
    a: `在高峰期、带着大件行李，或在东京要赶飞机、已订好住宿时，需要提前购票；其他日期也可以购买 ${NON_RESERVED} 的自由席车票，京都每小时有 8–12 班希望号。JR东海规定的高峰期希望号全车指定席（2026–27 年剩余日期：2026 年 12 月 25 日至 2027 年 1 月 5 日；2027 年 1 月 9 日至 11 日；2027 年 3 月 20 日至 22 日）；161–250 cm 的行李需要预订附超大行李放置区的指定席，该座位无须支付额外的预订费用，未预订就上车要付 ${BAGGAGE_FEE}。车站的指定席车票在乘车日前 1 个月开售；smartEX 最早可提前 1 年提交购票申请，发车前改签免费。核实日期为 ${TODAY}。`,
  },
  {
    q: "从京都到东京，坐哪一侧能看到富士山？",
    a: `选择列车行进方向左侧的座位：普通车厢预订 E 座，绿色车厢预订 D 座。JR东海的 Shinkansen Perfect Guide 写道“想看富士山的最佳景色，普通车厢选 E 座，绿色车厢选 D 座”；每节车厢的座位编号字母都是固定的，所以从京都往东走时，这一侧的窗户在你左边。从京都前往东京时，要到行程后段才能看到富士山，途经静冈、新富士、三岛一带时可以看到，也就是全程的最后三分之一，而且常常被云遮住。核实日期为 ${OWN}。`,
  },
];

const tripPrepItems = [
  withKlookLocale(kyotoToTokyoTripPrep[0], LOCALE, {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看地铁通票 →",
    why: "新干线车票的有效范围到出站检票口为止。这张通票可在抵达后的 24、48 或 72 小时内乘坐东京地铁与都营地铁全线。",
  }),
  withKlookLocale(kyotoToTokyoTripPrep[1], LOCALE, {
    label: "东京新宿居酒屋夜间巡游",
    ctaLabel: "查看新宿夜间行程 →",
    why: "下午三四点前从京都乘坐希望号出发，天黑前就到东京；新宿离东京站或品川只有几站。3 小时的夜间拼团游包含餐饮，抵达当天晚上即可参加。",
  }),
  withKlookLocale(kyotoToTokyoTripPrep[2], LOCALE, {
    label: "东京站、丸之内周边酒店",
    ctaLabel: "在 Klook 查看酒店价格 →",
    why: "东海道新干线直接抵达东京站，住丸之内的酒店，下车后步行就能到，无需在当天行程结束后拖着行李穿越半个东京市区。",
  }),
  withKlookLocale(kyotoToTokyoTripPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
    why: "你的座位预订信息以手机上的二维码或订票记录为凭证，在品川还是东京站下车也要在车上决定，为了处理这两件事，离开京都前就需要准备好网络连接。",
  }),
  withKlookLocale(luggageDeliveryCards.kyotoToTokyo, LOCALE, {
    label: "行李配送（东京酒店 ⇔ 成田／羽田）",
    ctaLabel: "查看酒店 ⇔ 机场行李配送 →",
    why: "多数从京都前往东京的游客会在一两天后经成田机场或羽田机场离境。按行李件数预订，行李从东京酒店送到机场，最后一天观光就不用带着行李走。",
  }),
];

/** jtk-20261203-04: same-day cards under the first Klook button — Tokyo Station hotels (6.5%), Tokyo Subway Ticket (5%), luggage delivery (5%). */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrepItems[2], kind: "酒店", why: "东海道新干线的终点就在东京站内，住丸之内的酒店，带着行李从站台走过去就到。" },
  { ...tripPrepItems[0], kind: "交通券", why: "新干线车票在出站闸机就结束了。这张票 24、48 或 72 小时内可乘坐东京地铁和都营地铁全线，不含 JR 线。" },
  { ...tripPrepItems[4], kind: "行李", why: "一两天后乘飞机回国时，把行李从东京酒店送到成田或羽田，按件预订。" },
];

const stayAreas = [
  withKlookLocale(kyotoToTokyoArrivalStayAreas[0], LOCALE, {
    area: "东京站、丸之内",
    why: "东海道新干线直接抵达东京站，下车后上楼即可，不用带着行李穿过城市；回国当天，也可在同一车站的地下站台乘坐成田特快。",
  }),
  withKlookLocale(kyotoToTokyoArrivalStayAreas[1], LOCALE, {
    area: "银座",
    why: "从东京站乘坐丸之内线仅需一站即可到达；从羽田机场乘坐京急线与都营地铁的直通列车，无须换乘即可抵达东银座。如果从京都前往东京是整趟旅行的倒数第二段行程，就适合住在这里。",
  }),
  withKlookLocale(kyotoToTokyoArrivalStayAreas[2], LOCALE, {
    area: "新宿",
    why: "新宿站不设新干线站台，但从东京站乘中央线直达，也是中央线、小田急线、京王线的起点；如果计划在东京停留几天，而非仅住一晚就赶飞机，这里适合作为住宿地点。",
  }),
  withKlookLocale(kyotoToTokyoArrivalStayAreas[3], LOCALE, {
    area: "涩谷",
    why: "从终点站前一站的品川乘山手线两站就到，在抵达终点站前于品川下车，就无须从东京站折返。",
  }),
];

const tourPicks = [
  withKlookLocale(tokyoPrivateAirportTransfer, LOCALE, {
    title: "羽田、成田 ⇄ 东京包车接送",
    desc: "根据酒店地址而非车站地址预订车辆及司机服务，两个机场均提供接送服务，司机会实时关注航班动态；商品页面注明提供 24 小时服务，有 7 座与 10 座车型",
  }),
  withKlookLocale(tokyoSharedAirportTransfer, LOCALE, {
    title: "成田、羽田 → 东京拼车接送",
    desc: "适合一两位旅客按座预订的拼车接送服务，将旅客送至东京市中心的指定地址，无须包车",
  }),
  withKlookLocale(naritaLimousineBus, LOCALE, {
    title: "成田机场 – 东京利木津机场巴士",
    desc: "往返成田机场三个航站楼与东京各酒店及车站站点的利木津机场巴士，凭二维码上车，无需纸质车票",
  }),
  withKlookLocale(hanedaLimousineBus, LOCALE, {
    title: "羽田机场 – 东京利木津机场巴士",
    desc: "同一家运营商提供从羽田机场三个航站楼出发的巴士线路，目的地包括新宿、池袋与迪士尼度假区",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "京都到东京新干线" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourcesLine({ what }: { what: string }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>最后核对：{TODAY_ISO}</strong>（{what}）。官方页面：
      {FARE_SOURCES.map((s, i) => (
        <span key={s.href}>
          <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{s.label}</a>
          {i < FARE_SOURCES.length - 1 ? "、" : "。"}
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
                    style={{ fontSize: c === 0 ? "0.88rem" : c === row.length - 1 && head.length === 4 ? "0.82rem" : "0.85rem" }}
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

export default function ZhCnKyotoToTokyoShinkansenPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            从京都站出发：对比希望号、光号与回声号，以及通过 smartEX、车站和 Klook 购票的价格，并介绍如何选择东京地区的下车站点。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "smartEX 票价（注明核对日期）", "京都站 11–12 号站台", "东京、品川或新横滨"].map((t) => (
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
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>京都 → 东京</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最短车程</p>
                <p className={styles.verdictStatValue}>希望号 2 小时 12 分（最快 2 小时 7 分），不用换乘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>指定席（smartEX）</p>
                <p className={styles.verdictStatValue}>希望号 {NOZOMI_RESERVED}，光号 {HIKARI_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开往东京的末班车</p>
                <p className={styles.verdictStatValue}>21:38，23:45 到达</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass</p>
                <p className={styles.verdictStatValue}>乘坐光号无需另付费，乘坐希望号需加付 {NOZOMI_TICKET}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
<strong>京都到东京新干线约 2 小时 12 分</strong>：乘坐东海道新干线希望号（Nozomi）不用换乘（最快 2 小时 7 分），
              JR东海 smartEX 单程<strong>指定席 {NOZOMI_RESERVED}</strong>（JR东海列车时刻与 smartEX 票价表，2026 年 12 月 19 日核对），
              <strong>自由席 {NON_RESERVED}</strong>（成人、平常期；车站购票指定席
              {STATION_NOZOMI}）。07:00 至 21:00，京都站<strong>每小时有 8–12 班希望号开往东京</strong>，每天 151 班，另有每小时
              2 班光号（Hikari）与 1 班回声号（Kodama）。
            </p>
            <p className={styles.verdictText}>
              持 <strong>JAPAN RAIL PASS</strong> 乘光号与回声号无需另付费用，每次乘坐希望号均须另购一张
              <strong>{NOZOMI_TICKET}</strong> 的希望号、瑞穗号专用附加票（japanrailpass.net，{TODAY}）。列车从京都站八条口（南侧）的
              11 号与 12 号站台发车，开往东京的末班车是 21:38。本文介绍从京都前往东京的行程；反向行程请参阅
              <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>
                东京到京都交通
              </Link>
              。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看京都 → 东京新干线车票 →
              </KlookLink>
              <JbtButton route="kyotoTokyo" locale="zh-cn" />
              <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看 JAPAN RAIL PASS 价格 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* jtk-20261203-04: same-day cards under the first Klook button. */}
        <KlookSameDayCards heading="抵达东京这一端：酒店、地铁券、行李配送" cards={sameDayCards} locale={LOCALE} />

        <KlookTripPrep
          headingLevel={3}
          label="与新干线车票一起预订"
          heading="可一并预订的项目：地铁通票、东京夜间行程、酒店、eSIM"
          intro="新干线的终点站是东京站。之后几天用的地铁通票、第一晚的行程、靠近车站的酒店、途中上网用的 eSIM，以及去机场那天的行李配送，都不包含在新干线车票里。"
          items={tripPrepItems}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概览</span>
          <h2 className={styles.sectionTitle}>京都到东京的新干线，和东京到京都有什么不同？</h2>
          <p className={styles.bodyText}>
            列车和线路都一样，不同的是出发和抵达时的行程安排。从东京向西前往京都时，你通常从酒店附近的车站出发，到达唯一的终点站，列车出发约 40
            分钟后，就能在右侧看到富士山。从京都向东出发时，通常是在京都住宿的最后一天早上启程，站台在一座很大的车站的另一侧，行李比来时更多；
            抵达东京地区时有三个新干线车站可选，但通常只有一个最适合你的行程。
          </p>
          <p className={styles.bodyText}>
            所以本文围绕从京都前往东京时需要考虑的四个问题展开：<strong>在京都站从哪个检票口进站、前往哪个站台</strong>、
            <strong>退房后行李怎么处理</strong>、<strong>从京都前往东京时，富士山位于列车哪一侧</strong>，以及
            <strong>在东京、品川还是新横滨下车</strong>。买哪种车票两个方向都一样，下文会说明；新干线与巴士的对比已在东京前往京都的攻略中介绍，
            这里只放链接，不重复那张表。
          </p>
          <p className={styles.bodyText}>
            最先需要知道的一点：开往东京的末班车比很多人想象中更早。JR 西日本 2026 年 11 月 11 日的京都站时刻表显示，开往东京的
            末班车 <strong>21:38</strong> 发车，23:45 到达东京。如果出发当天在东京还要赶飞机，相比票价，末班车时间更直接地影响你的行程安排。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>列车</span>
          <h2 className={styles.sectionTitle}>京都到东京新干线要坐多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望号约 2 小时 12 分，光号 2 小时 24 分至 2 小时 51 分，回声号 3 小时 38 分，全部直达，不用换乘。下表的车程与
            班次数据涵盖 JR东海 2026 年 11 月 27 日京都站发车时刻表中所有开往东京的列车，票价是 JR东海 smartEX 成人 1 人平常期的价格，
            核实日期均为 {TODAY}。
          </p>
          <Table
            head={["车次", "京都 → 东京", "京都发车班次", "指定席（smartEX）", "自由席（smartEX）", "持 JR Pass"]}
            rows={trainTypeRows.map((r) => [r.train, r.time, r.count, r.reserved, r.nonReserved, r.pass])}
          />
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            <strong>大件行李：</strong>三边之和为 161–250 cm 的行李箱，购票时须预订“附超大行李放置区的座位”，不另收费；没有
            预订就上车，JR东海收取含税 {BAGGAGE_FEE}。160 cm 以内无需预订，超过 250 cm 不能带上车。
          </p>
          <SourcesLine what="JR东海京都站发车时刻表的车程与班次、smartEX 票价、JR Pass 专用附加票与 JR东海行李规定" />
          <p className={styles.bodyText} style={{ margin: "1rem 0" }}>
            线路的其他信息，包括首末班车与东京之前的停靠站：
          </p>
          <Table
            head={["项目", "内容", "说明", "来源与核对日期"]}
            rows={routeRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            新干线车票的基本规则，包括由两部分组成的票价、座席类型、周游券适用及不适用的车次，请看
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线攻略（英文）
            </Link>
            ；
            <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              东京到京都交通
            </Link>
            介绍这段行程的反向路线，并比较了夜间巴士与列车的价格。如果从大阪出发，
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              东京到大阪新干线票价与时间攻略（英文）
            </Link>
            列出了新大阪各座席类型的票价。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              京都 → 东京车票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>京都到东京新干线票价多少？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望号普通车厢指定席的单程票价为 <strong>{NOZOMI_RESERVED}</strong>，光号或回声号 <strong>{HIKARI_RESERVED}</strong>，
            自由席 <strong>{NON_RESERVED}</strong>。这是 JR东海 smartEX 成人 1 人平常期的价格，来自标注
            &ldquo;As of April 1, 2025&rdquo; 的票价表，并于 {TODAY} 再次核对。在车站售票机或售票处，希望号指定席为
            <strong>{STATION_NOZOMI}</strong>。下表所列适用于周游券持有人的价格，均为 japanrailpass.net 公布的官方价格。
          </p>
          <Table
            head={["车票", "价格", "说明", "来源与核对日期"]}
            rows={priceRows.map((r) => [r.item, r.price, r.covers, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            价格可能调整，购票前请再确认。smartEX 所列价格为成人 1 人的单程票价；按 smartEX 的季节规则，淡季指定席便宜 ¥200，旺季更贵。
            本页不列 Klook 价格：Klook 的价格因日期而异，请在商品页面查询所选出发日期的票价。
          </p>
          <SourcesLine what="smartEX 票价表、JR东海票价公告与 japanrailpass.net" />
          <ShinkansenWhereToBuy route="kyotoTokyo" locale="zh-cn" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>京都到东京新干线车票在哪里买？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            平常期票价最低的购票渠道是 JR东海的 smartEX：同样的希望号座席，通过 smartEX 购票为 {NOZOMI_RESERVED}，在车站购票为 {STATION_NOZOMI}。如果希望在出发前
            完成付款，可以通过 Klook 购票。车站售票机与售票处是 JR Pass 持有人预订座位的地方，也是当天购票的渠道。
          </p>
          <Table
            head={["购票渠道", "价格（成人、平常期）", "购票时间与改签", "进站方式"]}
            rows={buyRows.map((r) => [r.way, r.price, r.when, r.board])}
          />
          <SourcesLine what="smartEX 购票规则、车站票价与 JR Pass 专用附加票；Klook 座席类型来自其铁路页面，2026 年 10 月 29 日" />
          <p className={styles.bodyText}>
            上述简要说明未涉及的几点注意事项：在下文的高峰期，希望号全车指定席，日期一确定就应购票；smartEX 发车前改签免费，发车前退票
            收 ¥320；携带三边之和超过 160 cm 的行李时，须预订附超大行李放置区的座位，JR东海提供售票处、指定席售票机及网上预订渠道。各类车票的用法请看
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线攻略（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看京都 → 东京座位 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>从京都乘希望号可以用 JR Pass 吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            需要另付费用：周游券持有人每次乘希望号去东京，都要购买 <strong>{NOZOMI_TICKET}</strong> 的希望号、瑞穗号专用附加票；
            光号与回声号可以使用，也可免费预订指定席。不过只为这一程买周游券并不划算。7 天普通车厢
            <strong>JAPAN RAIL PASS</strong> 网上购买 {JR_PASS_7}，在海外买兑换券 ¥53,000，而 smartEX 希望号单程票价是
            {NOZOMI_RESERVED}，即使在两座城市之间往返，车票总价也达不到周游券的价格。是否划算取决于这一周内的其他行程，以及你在东京乘 JR 的次数。
          </p>
          <Table
            head={["选择", "费用", "票券权益", "适合的情况"]}
            rows={compareRows.map((r) => [r.option, r.cost, r.gets, r.pick])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            JR 官方明确规定：持周游券乘坐希望号或瑞穗号，须购买仅向 JAPAN RAIL PASS 持有人发售的专用附加票，并且
            &ldquo;绿色车厢、普通车厢指定席与普通车厢自由席价格相同&rdquo;。东京至京都这张车票为 <strong>{NOZOMI_TICKET}</strong>，
            &ldquo;从乘车日前 1 个月起至乘车当天&rdquo;在指定席售票机、JR 售票处与旅游服务中心发售。
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 价格攻略
            </Link>
            可帮助你根据 2026 年 10 月的价格，结合自己的行程计算费用；
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={linkStyle}>
              东京、京都、大阪 7 天行程（英文）
            </Link>
            是购买周游券通常最划算的行程安排。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS（7／14／21 天）→
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              改看单程车票价格 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>车窗风景</span>
          <h2 className={styles.sectionTitle}>从京都到东京，坐哪一侧能看到富士山？</h2>
          <p className={styles.bodyText}>
            应选择列车行进方向<strong>左侧</strong>的座位，预订时选择的座位编号字母与反向行程相同。JR东海的 Shinkansen Perfect Guide 说得很直接：
            &ldquo;想看富士山的最佳景色，普通车厢选 E 座，绿色车厢选 D 座。&rdquo;该指南并未区分左右两侧，也无须这样区分。每节车厢的座位编号字母
            都是固定的，与列车朝哪个方向开无关，所以 E 座和 D 座始终位于车厢的同一侧。从东京往西，那一侧在你右边；
            从京都往东，就在你左边。
          </p>
          <p className={styles.bodyText}>
            两个方向的行程中，看到富士山的时间也正好相反。从东京向西出发，较早就能看到富士山；从京都向东出发，则要到行程后段才能看到。按 JR东海的停靠顺序，途经
            <strong>静冈、新富士、三岛</strong>一带时，可以看到富士山；从京都出发时，这段观景路段位于全程的最后三分之一，而不是行程开始时。想睡觉的话，早点睡。
          </p>
          <p className={styles.bodyText}>
            还有一个无法通过选座解决的问题：富士山经常看不到。晴朗干燥的冬季早晨最有机会看到富士山，闷热有雾的夏季下午看到富士山的机会最小。靠窗座位值得订，
            但不值得仅仅为了能否看到取决于天气的富士山景色，而额外支付绿色车厢的费用。核实日期为 {OWN}。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>离开京都</span>
          <h2 className={styles.sectionTitle}>京都站开往东京的新干线在几号站台？</h2>
          <p className={styles.bodyText}>
            <strong>11 号或 12 号站台。</strong>在 JR 西日本 2026 年 11 月 11 日的京都站时刻表上，开往东京的列车全部在这两个
            站台之一发车。站台位于京都站<strong>八条口（南侧）</strong>的新干线专用检票口内，与北侧中央口、市营公交车总站及京都塔位于车站的相对
            两侧。选择哪个检票口，取决于你从哪里抵达车站：
          </p>
          <Table
            head={["抵达车站的方向或方式", "推荐入口", "注意事项", "来源与核对日期"]}
            rows={stationRows.map((r) => [r.item, r.answer, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            之所以需要详细说明进站路线：如果离开京都当天上午的最后一段行程位于车站北侧，例如从锦市场出发，或乘坐地铁乌丸线及大多数市营公交车前往车站，
            那么在到达检票口前，你需要穿过日本最繁忙的候车大厅之一，并步行几分钟。出发当天如果还带着行李，请提前预留这段步行时间。
          </p>
          <p className={styles.bodyText}>
            行李本身有三种处理方法：退房后将行李寄存在酒店，前往车站时再取回；带到京都站，使用投币储物柜或人工寄存服务；或通过
            宅急便服务将行李寄往东京的酒店。携带行李较多、无法用双手拿完的旅客通常会选择快递服务，这样也无须预订新干线附超大行李放置区的座位。费用与截止时间因
            酒店和柜台而异，所以本页不列出；请在前一晚问酒店前台，并确认东京的酒店可以代收。
          </p>
          <p className={styles.bodyText}>
            离开京都当天早上，在市内应乘坐哪路公交车、哪条地铁线路，以及只用半天是否值得买一日券，请看
            <Link href="/zh-cn/guides/transport/kyoto-transportation" style={linkStyle}>
              京都交通攻略
            </Link>
            与
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              京都地铁与巴士一日券攻略（英文）
            </Link>
            ；如果这趟列车是你短暂京都之旅的最后一段行程，
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>
              京都 3 天行程（英文）
            </Link>
            可以帮你安排之前几天。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>到达</span>
          <h2 className={styles.sectionTitle}>该在东京站、品川还是新横滨下车？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            选择距离住宿地点或机场最近的车站。按 JR东海的车站列表，线路依次经过<strong>新横滨、品川、东京</strong>，这三个车站中，有两个
            位于终点站东京站之前，因此，在终点站之前下车往往距离目的地更近。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["下车站", "适合的旅客", "原因", "换乘线路", "来源与核对日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {arrivalRows.map((row) => (
                    <tr key={row.station}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.station}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.forWho}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.transfer}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后核对：{OWN_ISO}</strong>（东海道新干线停靠顺序）。官方页面：
            <a href="https://global.jr-central.co.jp/en/" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              JR东海（global.jr-central.co.jp）
            </a>
            。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            另外还有一点要考虑：在终点站下车最省心，因为不用担心坐过站。如果你很累、行李很多或带着孩子，即使品川站距离目的地更近，选择在东京站下车也
            完全可以。各区域的比较请看
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>
              东京住宿区域攻略（英文）
            </Link>
            ，从东京各区域前往成田机场与羽田机场的交通方式请看
            <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              成田机场到东京市区交通攻略
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票时机</span>
          <h2 className={styles.sectionTitle}>京都到东京新干线需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            在下文所列的高峰期出行、携带三边之和超过 160 cm 的行李，或需要在东京赶飞机时，请提前购票；其他日期也可以购买 {NON_RESERVED} 的自由席车票，
            希望号每小时有 8–12 班。车站的指定席车票在乘车日前 1 个月开售，smartEX 最早可提前 1 年提交购票申请。
          </p>
          <div style={{ margin: "1rem 0" }}>
            <Table
              head={["情况", "怎么做", "详细说明", "来源与核对日期"]}
              rows={bookingRows.map((r) => [r.item, r.answer, r.detail, r.source])}
            />
          </div>
          <p className={styles.bodyText}>
            高峰期以外，当天直接乘车也可以。JR东海 2026 年 11 月 27 日的列表显示，京都开往东京<strong>每天 193 班</strong>，
            购买自由席车票后，直接乘坐下一班列车是可行的出行方式。但有八个时间段，乘坐希望号必须预订指定席：JR东海在高峰期把<strong>希望号全车改为指定席</strong>，
            在这些日期，开往东京的希望号完全不设自由席。以下是 {OWN} 在 JR东海官方页面核对的日期：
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
            JR东海的英文说明是：&ldquo;高峰期希望号不设自由席&rdquo;，&ldquo;光号、回声号、瑞穗号、樱花号与燕子号照常设有自由席&rdquo;，
            并提醒高峰期光号与回声号的自由席&ldquo;可能非常拥挤&rdquo;。因此，即使在黄金周，也有无须提前订座、当天即可乘坐的列车，只是更慢，而且可能要站着。
          </p>
          <p className={styles.bodyText}>
            即使不在上述高峰期，这段行程也有两个值得提前订座的理由，而且都与从京都前往东京的行程特点有关。从京都出发通常是旅程的最后一个早上，抵达东京后还有已预订的
            住宿或航班安排，如果耽误行程，就没有更晚的列车可以作为补救。而且你的行李比来时多，为确保有自己的指定座位，并在需要时预订附行李放置区的座位，多花几百
            日元是值得的。持有 <strong>JAPAN RAIL PASS</strong> 的话，预订指定席本身就免费，更不用犹豫。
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

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>新干线上的大件行李放哪里？</h2>
          <p className={styles.bodyText}>
            三边之和<strong>不超过 160 cm</strong> 的行李放在头顶行李架或脚边，无需预订，也不收费。超过这个尺寸，按 JR东海的
            行李说明，需要预订附超大行李放置区的指定席：三边之和<strong>在 161 至 250 cm 之间</strong>的行李，必须放在这类座位
            后方的行李空间。预订附行李放置区的座位无须额外付费，JR 说明这些车票&ldquo;与普通车厢和绿色车厢的指定席价格相同&rdquo;。
          </p>
          <p className={styles.bodyText}>
            带着超大行李却没有预订就上车，要付<strong>含税 {BAGGAGE_FEE} 的行李费</strong>。可以在售票处提出预订附超大行李放置区
            座位的需求，也可以在指定席售票机或网上预订。这项规定适用于东海道、山阳与九州新干线，因此也适用于这段行程。核实日期为 {OWN}。
          </p>
          <p className={styles.bodyText}>
            与抵达京都时相比，离开京都时更容易遇到超大行李的携带限制。大多数航空托运行李箱的三边之和在 160 cm 以内，但装有整趟旅程所购物品的行李、装入收纳袋的婴儿车、滑雪板收纳包
            或高尔夫球包，就未必符合这一尺寸限制；而且附行李放置区的座位仅设于指定席车厢，即使购买自由席车票，也必须遵守这项规定。尺寸接近上限时，用快递把大行李箱
            寄到东京，比到了检票口才发现行李不符合规定更省钱。
          </p>
        </section>

        <KlookTourPicks
          heading="从京都前往东京当天的后续行程"
          intro="从京都出发的当天行程，通常以抵达东京的酒店或机场告终，而抵达东京后的交通往往没有提前安排。以下四项交通服务均可用于抵达东京站或品川站后的行程：携带全部行李抵达时可选择包车接送，行李不多就选拼车，离境当天可选择前往两个机场的利木津机场巴士。请在商品页面查询所选出发日期的剩余名额与当前价格。"
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="抵达东京后住在哪里"
          intro="以下住宿区域的排序依据是新干线到站后二十分钟内的交通便利性，而非整个东京行程，因此与一般的东京住宿区域推荐排名不同。丸之内排第一，因为东海道新干线站台就在东京站内；涩谷也被列入推荐区域，是因为列车在终点站前会停品川。"
          areas={stayAreas}
          mapPlace="tokyoStation"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>上车前</span>
          <h2 className={styles.sectionTitle}>离开京都前需要提前准备的一件事</h2>
          <p className={styles.bodyText}>
            提前准备好网络连接，因为出行当天需要查询的信息很多。你的座位预订信息以要出示的二维码或订票记录为凭证，在京都站候车大厅内，需要借助地图确认路线，而不是靠猜测找路，
            抵达东京地区前，还需要在车上决定是在品川站还是东京站下车。出发前开通 eSIM，这些信息都可以直接通过手机查询。{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              在 Klook 查看 eSIM 方案 →
            </KlookLink>{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>
              日本 eSIM 推荐
            </Link>
            攻略对比了其他可选方案；
            <Link href="/zh-cn/guides/transport/ic-cards-japan" style={linkStyle}>
              IC 卡攻略
            </Link>
            说明了为什么 ICOCA 可以在东京刷卡进出山手线，却不能用来乘新干线。
          </p>
        </section>

        <Related
          items={[
            { href: "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间" },
            { href: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "东京出发京都一日游：交通、费用与行程（2026，英文）" },
            { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
            { href: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、周游券与新手须知（英文）" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：价格、是否划算与购买方式" },
            { href: "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen", title: "东京到名古屋新干线 2026：票价、车程时间与购票方式" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "东京到广岛新干线：车程、票价与 JR Pass（英文）" },
            { href: "/zh-cn/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公交、地铁票价与一日券整理" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域攻略（2026）：按线路与机场比较（英文）" },
            { href: "/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary", title: "东京、京都、大阪 7 天行程（2026，英文）" },
            { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
            { href: "/zh-cn", title: "简体中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>两小时车程，先定好三件事</h2>
            <p className={styles.ctaBannerDesc}>
              在离开京都当天早上之前就预订好新干线座位：确保有自己的指定座位，如有需要则预订附行李放置区的座位，再选择一班出发时间足够早的列车，无须将 21:38 的末班车
              作为备用方案。然后确定在东京地区的哪个车站下车，以及下车后的交通安排。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看京都 → 东京车票 →
              </KlookLink>
              <KlookLink href={PRIVATE_TRANSFER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京机场接送 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
