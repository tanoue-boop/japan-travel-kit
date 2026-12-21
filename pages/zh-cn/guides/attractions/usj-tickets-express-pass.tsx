import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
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
import KlookDeals from "../../../../components/KlookDeals";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygUsj, gygUsjExpressPass } from "../../../../lib/gyg-links";
import {
  jrHarukaUrl,
  jrKansaiMiniPass,
  klookEsim,
  nankaiRapitUrl,
  parkFrontHotelUsjKlook,
  kansaiAirportLimousineBus,
  usjExpressSameDayPrep,
  usjSameDayPrep,
  usjStayAreas,
  usjTripPrep,
  usjHighRateTopPrep,
  osakaSightsHighRatePrep,
  usjAfterParkPrep,
  type KlookSameDayCard,
  type KlookStayArea,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import { cnUsjExpressPass, cnUsjStudioPass } from "../../../../lib/klook-links-zh-cn";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookAddOnLine from "../../../../components/KlookAddOnLine";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English guide (pages/guides/attractions/usj-tickets-express-pass.tsx) as of
// 2026-11-01: same sections, tables, FAQ and Klook / GetYourGuide blocks in the same order.
// No figure is added here; every fact and date is the English page's own.

const ROUTE = "/zh-cn/guides/attractions/usj-tickets-express-pass";
// 14 Nov 2026 (R01): the query leads the title, H1 and meta, as on the English page.
// 16 Nov 2026 (C01): 价格・种类・怎么买 order, H1 in the same word order as the title.
// 23 Nov 2026 (C01): 40 impressions at 5.6 and still 0 clicks after the 16 Nov change, so the
// searched phrase 环球影城快速通关 价格 2026 now leads the title, H1 and meta.
const TITLE = "日本环球影城快速通关 价格 2026：4和7区别・怎么买";
const H1 = "环球影城快速通关价格 2026：快速通行证 4 和 7、怎么买";
const DESC =
  "环球影城快速通关价格2026：分快速通行证4和7，没有固定价、按入园日期浮动，约提前2个月开售且常售罄，需另买Studio Pass，官网和Klook都能买。";

const LOCALE = "zh-cn" as const;
const GYG_SLUG = "zh-cn-usj-tickets-express-pass";

const STUDIO_PASS_URL = cnUsjStudioPass.url;
const EXPRESS_PASS_URL = cnUsjExpressPass.url;
const HOTELS_URL = klookFor(usjStayAreas[0].url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const MINI_PASS_URL = klookFor(jrKansaiMiniPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const CHECKED = dateLabel("2026-10-26", LOCALE);
const CHECKED_USJ = dateLabel("2026-10-27", LOCALE);
const CHECKED_TODAY = dateLabel("2026-11-14", LOCALE);
const USE_CHECKED = dateLabel("2026-11-06", LOCALE);
const USJ_EXPRESS_URL = "https://www.usj.co.jp/web/en/us/tickets/express-pass";
const VARIANT_PRICE = "随入园日期而变——结账时显示";

const ticketRows = [
  { ticket: "一日 Studio Pass", what: "可入园一天；普通项目需正常排队", price: "成人 ¥8,400–¥11,900／儿童（4–11岁）¥5,500–¥7,400／长者（65岁以上）¥7,600–¥10,700，按日期" },
  { ticket: "1.5 日 Studio Pass", what: "第一天 15:00 起入园，第二天全天——适合抵达当天", price: "成人 ¥13,600–¥18,200／儿童 ¥8,900–¥11,300，按日期" },
  { ticket: "两日 Studio Pass", what: "可连续两天入园，平均每天的票价通常更低", price: "成人 ¥16,000–¥21,400／儿童 ¥10,500–¥13,300，按日期" },
  { ticket: "快速通行证（加购）", what: "可以在指定的几个游乐项目使用更短的快速通道。不是入园票——还需要 Studio Pass 或年卡", price: "按日期定价，采用 USJ 自 2018 年起为快速通行证引入的制度" },
];

const variantRows = [
  // First row is the answer (14 Nov 2026, R01), as on the English page.
  {
    pass: "不知道选哪种？先看这里",
    covers: "第一次来、只能在人多的日子玩一天，选快速通行证 7；入园当天游客较少或第二次来，选快速通行证 4；如果是专程为超级任天堂世界而来，选含区域入场的版本。",
    snw: "选注明包含区域入场的版本",
    price: VARIANT_PRICE,
    bestFor: "周末或节假日第一次来的多数游客：快速通行证 7",
  },
  {
    pass: "快速通行证 4",
    covers: "包含四个项目。USJ 把这一款描述为用于畅玩热门必玩项目的通行证；具体是哪四项，按版本和日期固定。",
    snw: "只有注明包含的版本才有",
    price: VARIANT_PRICE,
    bestFor: "只有一天游玩时间、第二次来，或游客较少时只想体验主要热门项目",
  },
  {
    pass: "快速通行证 7",
    covers: "包含七个项目——在这两种通行证中，这是多数第一次来的游客会选择的项目更多的版本，包含的项目同样按版本而定。",
    snw: "只有注明包含的版本才有",
    price: VARIANT_PRICE,
    bestFor: "只有一天、第一次来、人多的日子",
  },
  {
    pass: "其他数量与主题版本",
    covers: "USJ 也卖以单个项目或季节性项目组合为主的快速通行证，包含的项目各不相同，会随乐园活动推出和下架。",
    snw: "因版本而异",
    price: VARIANT_PRICE,
    bestFor: "有某个特别想玩的项目，而不是想尽量多玩几个项目",
  },
  {
    pass: "含区域入场的版本",
    covers: "部分快速通行证附带超级任天堂世界的区域指定时间入场券，可以在抵达前就确定入区时段。",
    snw: "包含——额外支付的费用主要就是为了这一入场资格",
    price: VARIANT_PRICE,
    bestFor: "专程为了超级任天堂世界而来的游客",
  },
];

const pricingRows = [
  {
    what: "快速通行证价格",
    usj: "有效快速通行证的种类和价格，因日期而异。",
    source: "Universal Express Pass 页面，usj.co.jp",
  },
  // 30 Nov 2026 (R03): the official ticket line-up's "from" prices, same figures as the English and zh-tw pages.
  {
    what: "官方起价（最低价）",
    usj: "快速通行证 4 ¥6,800～、5 ¥12,200～、7 ¥14,100～、8 ¥15,500～、Premium ¥27,600～（含税，全年龄同价）；票价根据库存情况变动。",
    source: "门票种类页，usj.co.jp（2026年11月30日查阅）",
  },
  {
    what: "这种定价方式实行多久了",
    usj: "快速通行证自 2018 年起即采用类似的需求定价制度，目前没有变更计划。",
    source: "《Pricing for Studio Passes to Change》，2026年6月30日，usj.co.jp",
  },
  {
    what: "Studio Pass 价格（你同时需要的入园票）",
    usj: "2026年7月1日起销售、适用于2026年9月1日起入园的门票，每日价格按需求重新评估。儿童和老人票价也会变动；年卡不在此列。",
    source: "《Pricing for Studio Passes to Change》，2026年6月30日，usj.co.jp",
  },
  {
    what: "USJ 官方建议",
    usj: "价格可能上涨，建议尽早购买。",
    source: "《Pricing for Studio Passes to Change》，2026年6月30日，usj.co.jp",
  },
];

const windowRows = [
  {
    q: "最早可以提前多久买？",
    a: "大约在入园日前两个月，在官方 WEB Ticket Store 和 Lawson Ticket（网站以及罗森便利店内的 Loppi 机器）开售。",
    source: "购票期间公告，2025年4月21日，usj.co.jp",
  },
  {
    q: "以前的预售期更长吗？",
    a: "有。大阪世博会期间（入园日截至2025年10月13日）放宽为三个月，USJ 表示之后会恢复为约两个月。",
    source: "购票期间公告，2025年4月21日，usj.co.jp",
  },
  {
    q: "每天卖多少张？",
    a: "每天数量有限——USJ 官方网站注明，经常会提前售罄。",
    source: "Universal Express Pass 页面，usj.co.jp",
  },
  {
    q: "可以改到别的日期吗？",
    a: "不行。提前购买的快速通行证只在票面日期有效；指定时间的设施如果迟到，既不退款，也不能改到其他时段。",
    source: "Universal Express Pass 页面，usj.co.jp",
  },
];

const needRows = [
  // First row is the answer (14 Nov 2026, R01), as on the English page.
  {
    date: "简短回答",
    verdict: "周末、节假日和寒假期间买；人少的工作日不买",
    why: "USJ 每天只卖有限数量，并说经常提前售罄，价格也按日期随需求变动。",
  },
  {
    date: "日本学校假期以外、人少的工作日",
    verdict: "通常可以不买",
    why: "普通排队的等候时间通常较短，而且入园后尽早通过官方 App 免费领取区域指定时间入场券，也最有可能还有名额。",
  },
  {
    date: "周六或周日",
    verdict: "买",
    why: "按日期定价反映的正是周末需求。这是快速通行证的一般情况，便宜的版本会最先售罄。",
  },
  {
    date: "日本法定节假日或小长假",
    verdict: "买，而且要早买",
    why: "日本本地游客与海外游客的需求叠加，每天的配额又有上限。这些日子，你想要的版本最有可能已经售罄。",
  },
  {
    date: "25 周年庆期间及寒假期间",
    verdict: "入园日期一开售就买",
    why: `2026 年是 USJ 的 25 周年，USJ 官方新闻稿也在2026年9月14日推出 Holiday Kids Free Pass，邀请全日本的儿童今冬免费入园——同样的日期会有更多家庭，于${CHECKED_USJ}查阅。`,
  },
  {
    date: "主要为超级任天堂世界而去",
    verdict: "买含区域入场的版本",
    why: "这是在抵达乐园前就能确定该区域入场时段的唯一方式。免费的方式确实存在，但那是当天在园内先到先得。",
  },
];

const buyRows = [
  {
    where: "USJ WEB Ticket Store（官方）",
    what: "该入园日期可购买的所有版本，按当天价格销售",
    opens: "入园日前约 2 个月",
    change: "只在票面日期有效（USJ）",
    note: "热门日期的门票开售时，请做好在线排队等候的准备。",
  },
  {
    where: "Lawson Ticket——网站和 Loppi 机器",
    what: "USJ 指定的另一个官方渠道",
    opens: "入园日前约 2 个月",
    change: "只在票面日期有效（USJ）",
    note: "在 USJ 2025年4月21日的购票期间公告中，与 WEB Ticket Store 并列。",
  },
  {
    where: "Klook",
    what: "单独销售的快速通行证，购票页面易于操作、支持境外信用卡支付，并提供电子票",
    opens: "以商品页显示的日期为准",
    change: "见商品页自己的取消条款",
    note: "USJ 官方指定时间入场页面注明，区域入场也可以通过特定旅行社提前获得。",
  },
  {
    where: "GetYourGuide",
    what: "单独销售的快速通行证，作为第二个购买渠道",
    opens: "以商品页显示的日期为准",
    change: "见商品页自己的取消条款",
    note: "如果第一个渠道已售罄该日期的门票，可以来这里看看——除了每天的总名额有限外，名额还会分配给不同销售渠道。",
  },
  {
    where: "当天在乐园",
    what: "入口不售票——USJ 已不在入口销售当日票",
    opens: "—",
    change: "—",
    note: "出发前先在网上买好。",
  },
];

const steps = [
  {
    title: "先确定入园日期，再购买 Studio Pass",
    desc: "这页的其他内容都以日期为准。USJ 已不在园区入口销售当日票，所以 Studio Pass 要网上购买——而它正是快速通行证不包含的入园票。",
  },
  {
    title: "判断当天是否需要购买快速通行证",
    desc: "参考上面的“买还是不买”表。人少的工作日常常不需要；周末、日本法定节假日或周年日期就需要。",
  },
  {
    title: "确认版本是否包含超级任天堂世界",
    desc: "区域入场资格属于额外权益，并非所有版本都包含。如果主要是为了超级任天堂世界而去，就买注明含区域指定时间入场券的版本。",
  },
  {
    title: "出发前先安装官方 USJ App",
    desc: `USJ 官方指定时间入场页面注明，自2026年1月5日起，必须用官方 App 领取区域指定时间入场券和 Standby Entry Ticket，而且要先在 App 中绑定入园门票。于${CHECKED_USJ}查阅。`,
  },
  {
    title: "开园前到达乐园",
    desc: "人多的日子，开门时间可能比公布的早。提前到达，才更有机会通过免费领取区域指定时间入场券的方式进入该区域——如果你买的版本不含区域入场的话。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "USJ 快速通关和 fast pass 是一回事吗？",
    a: `是的，两者指的是同一种通行证。日本环球影城付费缩短排队的票叫 Universal Express Pass（快速通行证），很多游客搜索时用的是“USJ fast pass”这个说法；USJ 官方的门票页面没有另外列出名为 Fast Pass 的商品。它分为快速通行证 4、5、7、8 和 Premium 共 5 种，只限一个日期使用，同一天还需要 Studio Pass。于${CHECKED_USJ}在 usj.co.jp 查阅。`,
  },
  {
    q: "USJ 门票一定要提前买吗？",
    a: "要。日本环球影城已停止在园区入口销售当日票，所以要在出发前网上购买。通过 Klook 这类代售平台预订，购票页面易于操作、支持境外信用卡支付，并发送入园时可扫描的电子票。",
  },
  {
    q: "2026 年的 USJ 快速通行证值得买吗？",
    a: `人多的日子，值得。2026 年是 USJ 的 25 周年——乐园官方新闻稿在2026年9月14日和9月28日发布了周年相关消息，于${CHECKED_USJ}查阅——周末或法定节假日，快速通行证能让你不必排好几个小时的普通队伍，改走更短的快速通道，含区域入场的版本还附带超级任天堂世界的入区资格。人少的淡季工作日就没那么必要：普通排队的时间最短，用 App 免费进入该区域也最有可能还有名额。`,
  },
  {
    q: "快速通行证 4 和快速通行证 7 有什么区别？",
    a: "数字代表通行证包含的项目数量——四个或七个。USJ 把快速通行证 4 描述为用于畅玩热门必玩项目的那一款，快速通行证 7 则包含更多游乐项目。实际包含的项目按版本和日期固定，超级任天堂世界的区域入场也只有注明包含的版本才有，所以购买前请确认入园当天的具体内容。",
  },
  {
    q: "没有 Studio Pass 可以只用快速通行证吗？",
    a: `不行。USJ 官方快速通行证页面写明，入园需要 Studio Pass（或年卡），快速通行证之外还需要另外的乐园入场券。快速通行证只是在你入园后缩短排队。于${CHECKED_USJ}查阅。`,
  },
  {
    q: "日本环球影城快速通行证最早可以提前多久买？",
    a: `大约在入园日前两个月。USJ 2025年4月21日的官方购票期间公告说，门票——Studio Pass、快速通行证等——约在两个月前于官方 WEB Ticket Store 和 Lawson Ticket 开售；大阪世博会期间（入园日截至2025年10月13日）曾放宽为三个月，之后恢复为约两个月。于${CHECKED_USJ}查阅。`,
  },
  {
    q: "日本环球影城快速通关怎么买？",
    a: `网上买，指定日期。USJ 2025年4月21日的官方购票期间公告把官方 WEB Ticket Store 和 Lawson Ticket 列为销售渠道，约在入园日前两个月开售；Klook 等代售平台也单独销售同样绑定日期的快速通行证，支持境外信用卡。乐园入口不售当日票，快速通行证也不是入园票，同一天还要买 Studio Pass。于${CHECKED_USJ}查阅。`,
  },
  {
    q: "USJ 快速通行证可以改日期或退款吗？",
    a: `安排行程时，请以无法改期为前提。USJ 官方快速通行证页面写明，提前购买的通行证只在票面日期有效；指定时间的设施如果迟到，不退款，也不能改到其他时段。于${CHECKED_USJ}查阅。`,
  },
  {
    q: "怎么进超级任天堂世界？",
    a: `有两种方式，都是 USJ 官方的：提前购买含区域指定时间入场券的快速通行证版本，或在入园后通过官方 USJ App 领取。USJ 的指定时间入场页面也说，自2026年1月5日起，必须用官方 App 领取区域指定时间入场券和 Standby Entry Ticket，而且要先在 App 中绑定入园门票。于${CHECKED_USJ}查阅。游客较少时可能无需领取入场券就能直接进入，但不建议以此作为行程安排的前提。`,
  },
  {
    q: "日本环球影城快速通关多少钱？",
    a: `没有固定价格。USJ 官方门票种类页标示的起价是快速通行证 4 ¥6,800、5 ¥12,200、7 ¥14,100、8 ¥15,500、Premium ¥27,600（含税、全年龄同价，2026年11月30日查阅），实际价格因入园日期和库存而变。其官方快速通行证页面说，有效快速通行证的种类和价格因日期而异；2026年6月30日关于 Studio Pass 定价的公告也说，快速通行证自 2018 年起采用需求定价制度，目前没有变更计划。当天价格会在结账时显示——定价规则于${CHECKED_USJ}查阅。`,
  },
  {
    q: "去日本环球影城住哪里好？",
    a: `想在开园时就到门口，住环球城；不需要的话，住梅田或大阪站一带。从 JR 梦咲线的环球城站步行到乐园大门约五分钟，从大阪站到乐园约 20 分钟——两个数字都是大阪观光局（Osaka Convention & Tourism Bureau）发布的，于${CHECKED}查阅。JR 西日本官方的目的地页面把环球城站列为乐园最近的车站，并形容乐园“就在旁边”。但要权衡其余几天的行程：住在梅田和大阪站一带，方便利用 JR 主要线路，而环球城的酒店集中在一小片区域，人多的日子最先订满。`,
  },
  {
    q: "从关西机场或大阪站如何前往 USJ？",
    a: `最近的车站是 JR 梦咲线（樱岛线）的环球城站，通常在西九条换乘，大阪观光局说从大阪站到乐园约 20 分钟。从关西机场没有直达列车：JR 西日本的 HARUKA 无需换乘直达天王寺、大阪、新大阪和京都——以“短期停留”身份入境的外国护照持有人可购买的优惠单程票，截至2026年10月31日，到天王寺 ¥1,300、到大阪或新大阪 ¥1,800，2026年11月1日起调整为 ¥1,600 和 ¥1,900——或坐南海 Rapi:t 到难波，最快 34 分钟，除车费外另需成人 ¥700 的特急券。之后均需乘坐大阪环状线到西九条，再换乘梦咲线。所有数字于${CHECKED}查阅。`,
  },
  {
    q: "USJ 快速通行证当天要怎么使用？",
    a: "在快速通行证入口向工作人员出示显示完整 QR 码的电子票页面。部分设施的时间印在票上，其余项目在营业时间内随时可用。指定时间迟到不退款也不能改时段，票券每人一张。依 usj.co.jp 的搜索索引内容，2026 年 11 月 6 日查阅。",
  },
  {
    q: "有哪张大阪或关西的通票包含 USJ 吗？",
    a: `乐园本身不在大阪周游卡（Osaka Amazing Pass）的范围内，也没有任何大阪地铁通票包含前往环球城的 JR 路段。铁路方面，JR 西日本官方的关西地区铁路周游券页面把 WEST QR Kansai Mini Pass 描述为“京都、日本环球影城、大阪、难波、神户、奈良 3 日无限乘坐”——成人 ¥3,000、儿童 ¥1,500，连续三天可乘坐普通、快速和新快速列车，但不能乘坐包括 HARUKA 在内的任何特急。WEST QR Kansai Area Pass 则可乘坐 HARUKA，自由席不限次数加两次指定席，一日 ¥2,700 到四日 ¥6,700。于${CHECKED}查阅。以上都不含乐园门票——入园始终需要另外购买 Studio Pass。`,
  },
];

// The FAQPage markup carries five questions, as on the English page; the visible list keeps all of them.
const FAQ_SCHEMA_QS = new Set([
  "日本环球影城快速通关多少钱？",
  "快速通行证 4 和快速通行证 7 有什么区别？",
  "日本环球影城快速通关怎么买？",
  "2026 年的 USJ 快速通行证值得买吗？",
  "USJ 快速通关和 fast pass 是一回事吗？",
]);
const faqSchemaItems = faqItems.filter((item) => FAQ_SCHEMA_QS.has(item.q));

// Same products, same order as the English usjExpressSameDayPrep — on Klook's zh-CN path.
const expressSameDayCopy: Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">[] = [
  {
    label: "The Park Front Hotel（日本环球影城官方酒店）",
    ctaLabel: "查看 The Park Front Hotel →",
    why: "就在乐园正门外的 USJ 官方酒店——使用快速通行证当天，最好早点入园。快速通行证售罄的那些人多的日子，大门旁的酒店房间也最先订满。",
  },
  {
    label: "Hotel Kintetsu Universal City",
    ctaLabel: "查看 Hotel Kintetsu Universal City →",
    why: "另一家 USJ 官方酒店，在环球城站旁边，如果入园当天 The Park Front Hotel 已订满，可以考虑这家酒店。",
  },
  {
    label: "关西机场利木津巴士（单程）",
    ctaLabel: "查看机场利木津巴士 →",
    why: "该产品包含关西机场往返日本环球影城的巴士服务，抵达当天不用拖着行李换乘火车。",
  },
  {
    label: "Klook 日本 eSIM 流量卡",
    ctaLabel: "查看 Klook eSIM 方案 →",
    why: "快速通行证和 Studio Pass 都是 QR 电子票，超级任天堂世界的区域入场也通过 USJ 官方 App 办理——在园内全都需要流量。",
  },
];
const expressSameDayPrep: KlookTripPrepItem[] = usjExpressSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, expressSameDayCopy[i]),
);

// Same products, same order as the English usjSameDayPrep — on Klook's zh-CN path.
const sameDayCopy: Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">[] = [
  {
    label: "日本环球影城周边酒店（环球城）",
    ctaLabel: "在 Klook 查看环球城酒店 →",
    why: "与我们大阪住宿攻略使用的同一个 Klook 酒店搜索。从环球城站步行到乐园大门约五分钟，适合打算开园前就到门口的早晨。",
  },
  {
    label: "大阪周游卡（1日／2日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "用在USJ 前后几天的大阪行程，而不是乐园当天：包含大阪地铁、市营巴士和 40 多处设施入场，但不含日本环球影城，也不含前往环球城的 JR。",
  },
  {
    label: "JR HARUKA 关西机场特急车票",
    ctaLabel: "查看 HARUKA 车票 →",
    why: "从关西机场直达天王寺、大阪或新大阪——USJ 行程的出发车站；Klook 商品页注明，仅限以“短期滞在（Temporary Visitor）”身份入境的非日本护照持有人购买。",
  },
  {
    label: "大阪美食导览（道顿堀小巷）",
    ctaLabel: "查看大阪美食导览 →",
    why: "适合安排在不去乐园那天的晚上：3 小时的拼团徒步导览，走进道顿堀主街以外的区域，有炸串、章鱼烧、小巷里的居酒屋和当地甜点。",
  },
  {
    label: "Klook 日本 eSIM 流量卡",
    ctaLabel: "查看 Klook eSIM 方案 →",
    why: "超级任天堂世界的区域指定时间入场通过 USJ 官方 App 办理，当天在园内使用，Studio Pass 也是电子票——两者都需要你在排队现场有流量，而不只是酒店 Wi-Fi。",
  },
];
const sameDayPrep: KlookTripPrepItem[] = usjSameDayPrep.map((item, i) => withKlookLocale(item, LOCALE, sameDayCopy[i]));

// 15 Dec 2026 (task-jtk-20261215-P01): lib/klook-links.ts usjAfterParkPrep in Simplified Chinese —
// the Shinsekai night food tour and the Absolute Osaka food tour (6.5%) and the Rapi:t (5%).
const afterParkCards: KlookSameDayCard[] = [
  withKlookLocale(usjAfterParkPrep[0], LOCALE, {
    kind: "夜间行程",
    label: "大阪新世界夜间美食之旅（当地导游）",
    ctaLabel: "查看新世界夜间美食之旅 →",
    why: "商品页标注 17:30–20:30，3 小时拼团行程，走访新世界 5 家店、15 道美食，全程英语讲解——适合抵达当天晚上，或不去乐园的那天晚上。",
  }),
  { ...sameDayPrep[3], kind: "美食之旅" },
  withKlookLocale(usjAfterParkPrep[2], LOCALE, {
    kind: "机场交通",
    label: "南海特急 Rapi:t 车票",
    ctaLabel: "查看 Rapi:t 车票 →",
    why: "关西机场到难波最快 34 分钟，全车对号入座（南海官方）——住在难波的行程，抵达日和回国日都用得上。",
  }),
];

const stayCopy: Pick<KlookStayArea, "area" | "why">[] = [
  {
    area: "环球城（Universal City）",
    why: "按大阪观光局发布的数字，从环球城站步行到乐园大门约五分钟——如果想在开园前就到达乐园门口，这正是选择住在这一区的全部理由。",
  },
  {
    area: "梅田／大阪站",
    why: "可乘坐直通梦咲线列车的出发站：观光局说从大阪站到乐园约 20 分钟，而且其余行程也方便利用 JR 主要线路——京都线、神户线、环状线，以及新大阪的新干线。",
  },
  {
    area: "天王寺",
    why: "JR 沿线住宿费用更低的选择，也是 HARUKA 从关西机场出发后的第一个市区停靠站；坐环状线到西九条换乘梦咲线，不用穿过市中心。",
  },
  {
    area: "难波",
    why: "如果大阪行程中只安排一天去乐园，可以选择住在这里：道顿堀和黑门市场步行可达，也是南海的终点站——南海表示 Rapi:t 到关西机场最快 34 分钟，回国那天很方便。",
  },
];
const stayAreas: KlookStayArea[] = usjStayAreas.map((area, i) => withKlookLocale(area, LOCALE, stayCopy[i]));

const tripPrepCopy: Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">[] = [
  {
    label: "大阪周游卡（1日／2日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "请特别注意这一项：周游卡不含日本环球影城，也不含前往环球城的 JR。它适用于大阪行程的其他日子——大阪地铁和市营巴士不限次乘坐，加上 40 多处设施入场。",
  },
  {
    label: "京都＋奈良一日游（清水寺、伏见稻荷和奈良公园）",
    ctaLabel: "查看京都奈良一日游 →",
    why: "专程飞到大阪玩主题乐园的游客，第二天很适合安排的行程：一次预订清水寺、伏见稻荷和奈良公园的游览行程，从大阪出发，路线完全不用自己规划。",
  },
  {
    label: "Klook 日本 eSIM 流量卡",
    ctaLabel: "查看 Klook eSIM 方案 →",
    why: "USJ 的指定日期 Studio Pass 是电子票，超级任天堂世界的区域指定时间入场也通过官方 App 办理，当天在园内使用——排队时才发现手机没有流量，是最糟糕的情况。",
  },
];
const tripPrep: KlookTripPrepItem[] = usjTripPrep.map((item, i) => withKlookLocale(item, LOCALE, tripPrepCopy[i]));

const trail: Crumb[] = [
  { href: "/zh-cn/guides/attractions", label: "日本景点门票" },
  { label: "日本环球影城门票与快速通行证" },
];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

// P01 (21 Nov 2026, task-jtk-20261121-P01): as on the English page, the 5% / 6.5% blocks under the
// Express Pass block and before the FAQ. Same products and order as lib/klook-links.ts.
const highRateTopPrep: KlookTripPrepItem[] = [
  withKlookLocale(usjHighRateTopPrep[0], LOCALE, {
    label: "京都・奈良一日游（清水寺・伏见稻荷・奈良公园）",
    ctaLabel: "查看京都・奈良一日游 →",
    why: "专程飞到大阪玩 USJ 的游客，第二天通常会安排这样的行程：从大阪出发，一天游览清水寺、伏见稻荷和奈良公园。",
  }),
  withKlookLocale(usjHighRateTopPrep[1], LOCALE, {
    label: "关西机场 ⇄ 大阪酒店行李配送（LuggAgent）",
    ctaLabel: "查看行李配送 →",
    why: "行李可单独在关西机场与大阪酒店之间配送，抵达或离开当天，也能不用拖着行李箱游览。预订前请确认酒店是否在服务范围内，以及交寄截止时间。",
  }),
  withKlookLocale(usjHighRateTopPrep[2], LOCALE, {
    label: "JR 西日本关西铁路周游券（1～4 天）",
    ctaLabel: "查看 JR 关西周游券 →",
    why: "根据 Klook 商品说明，可不限次数乘坐大阪、京都、神户、奈良一带的 JR 西日本普通列车和快速列车，以及从关西机场出发的 HARUKA，适合自己去京都或奈良的日子。",
  }),
];
const highRateFaqPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaSightsHighRatePrep[0], LOCALE, {
    label: "大阪城天守阁门票",
    ctaLabel: "查看大阪城门票 →",
    why: "天守阁 8 层展区和丰臣石垣馆的门票，在入口扫码入场。已有大阪周游卡就不必另买。",
  }),
  withKlookLocale(osakaSightsHighRatePrep[1], LOCALE, {
    label: "梅田蓝天大厦空中庭园展望台门票",
    ctaLabel: "查看梅田蓝天大厦门票 →",
    why: "双塔顶端 173 米的屋顶环形展望台，从大阪站步行可到，适合傍晚顺路去。大阪周游卡同样包含这里。",
  }),
  withKlookLocale(osakaSightsHighRatePrep[2], LOCALE, {
    label: "大阪城・梅田蓝天大厦・道顿堀水上观光船一日游",
    ctaLabel: "查看一日游 →",
    why: "由导游带领，一天游览大阪城、梅田展望台，并体验道顿堀水上观光船，路线不用自己安排。",
  }),
];

export default function CnUsjTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqSchemaItems) }} />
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

      {/* 16 Nov 2026 (C01): breadcrumb below the hero, as on the Shibuya Sky page, so the H1 is the
          first text Google reads for the title. */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            快速通行证 4 和快速通行证 7 分别包含哪些项目、价格为什么随日期变化，以及哪些日子只买 Studio Pass 就够了。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "快速通行证 4 vs 7", "超级任天堂世界", "买还是不买"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Breadcrumb trail={trail} />

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>环球影城快速通关（Universal Express Pass，即“fast pass”）共 5 种：快速通行证 4（¥6,800 起）、5（¥12,200 起）、7（¥14,100 起）、8（¥15,500 起）和 Premium（¥27,600 起），价格按入园日期和库存浮动。</strong>
            入园票 Studio Pass 有 3 种：一日（成人 ¥8,400–¥11,900）、1.5 日（¥13,600–¥18,200）、两日（¥16,000–¥21,400），这是 USJ 官方价格日历 2026年12月2日至2027年1月31日入园的范围，最贵是 2026年12月4–5、11–12、25–30日，最便宜是 2027年1月7日（于2026年12月2日查阅）。
            每张快速通行证仅限指定日期使用，约在入园日前 2 个月开售、每天限量、经常提前售罄，而且不是入园票——同一天还需要 Studio Pass。
            周末、日本法定节假日或寒假期间入园就买快速通行证，人少的工作日通常只买 Studio Pass 就够了（于{CHECKED_USJ}及{CHECKED_TODAY}在 usj.co.jp 查阅）。
          </p>
          <p className={styles.bodyText}>
            <strong>怎么买：</strong>通过 USJ 官方 WEB Ticket Store、Lawson Ticket 或 Klook 等代售平台在线购买指定日期的快速通行证；乐园入口不售当日票，所以要在出发前买好，并另外买同一天的 Studio Pass。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>每位游客都需要购买</p>
                <p className={styles.verdictStatValue}>Studio Pass（网上购买）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>这些日子加快速通行证</p>
                <p className={styles.verdictStatValue}>周末／节假日／周年庆期间</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>价格</p>
                <p className={styles.verdictStatValue}>Studio Pass ¥8,400–¥11,900／快速通行证 ¥6,800 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开售</p>
                <p className={styles.verdictStatValue}>约两个月前，每天限量</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>结论：</strong>先买 Studio Pass 入园，再按日期决定快速通行证。如果只有一天时间，而且赶上游客较多的日子，又想体验主要热门项目，就选快速通行证 7；入园当天游客较少，或只想玩几个最热门的项目，选快速通行证
              4；如果超级任天堂世界是这趟的重点，选含区域入场的版本。
            </p>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["usj-b1g1"]} locale="zh-cn" />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={STUDIO_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                USJ 门票（Studio Pass）→
              </KlookLink>
            </div>
            {/* A32 (27 Nov 2026): one line of 6.5% / 5% under the main ticket button, above the 0% Express Pass box. */}
            <KlookAddOnLine
              lead="同一天一起订："
              items={[
                { label: "USJ 官方酒店 The Park Front Hotel", url: klookFor(parkFrontHotelUsjKlook.url, LOCALE) },
                { label: "关西机场⇄USJ 利木津巴士", url: klookFor(kansaiAirportLimousineBus.url, LOCALE) },
              ]}
            />
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="osaka" locale="zh-cn" />
          </div>
        </div>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速通行证</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              快速通行证是加购项目，不是入园票——同一天需要另外有 Studio Pass，而且每天的配额有上限。请按入园日期，参考下方内容决定。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={EXPRESS_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                USJ 快速通行证 →
              </KlookLink>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} label="到 GetYourGuide 比较快速通行证 →" />
            </div>
          </div>
        </div>

        {/* 15 Dec 2026 (task-jtk-20261215-P01): as on the English page — 6.5% tours and the 5% Rapi:t,
            then the Simbye / Japan Wireless eSIM line. GA4 placements usj-after-park / usj-esim-top. */}
        <KlookSameDayCards heading="乐园前后的大阪夜晚与机场交通" cards={afterParkCards} adPlacement="usj-after-park" />
        <ArrivalQuickBlock simbye placement="usj-esim-top" lead="乐园里要用的流量——二维码电子票与 USJ 官方 App：" />

        {/* 14 Nov 2026 (R01), as on the English page: directly under the Express Pass box,
            the bookings that share its date. */}
        <KlookTripPrep
          label="同一天预订"
          heading="需要与快速通行证一起预订的项目"
          intro="购买快速通行证时，需要确定入园日期。在快速通行证容易售罄的热门日期，乐园大门旁的官方合作酒店也会订满——所以酒店、从关西机场出发的交通，以及使用乐园官方 App 所需的上网套餐，都值得同一天安排好。"
          items={expressSameDayPrep}
        />

        {/* 21 Nov 2026 (P01): 5% / 6.5% for the days either side of the park, under the 0% Express Pass. GA4 placement usj-highrate-top. */}
        <div data-placement="usj-highrate-top">
          <KlookTripPrep
            label="乐园前后几天"
            heading="USJ 前后几天可以一起预订的项目"
            intro="快速通行证确定入园日期后，大阪其他几天的行程也可以一起订好：京都・奈良一日游、机场与酒店之间的行李配送，以及 JR 关西铁路周游券。"
            items={highRateTopPrep}
            adPlacement="usj-highrate-top"
            headingLevel={3}
          />
        </div>

        {/* 16 Nov 2026 (C01): moved below the same-day block so the hotel and airport-bus bookings sit
            directly under the Express Pass box. */}
        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>通行证介绍<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本环球影城快速通行证是什么？</h2>
          <p className={styles.bodyText}>
            这是一种指定日期使用的额外付费服务，可以在指定游乐项目使用快速通道代替普通排队，缩短排队时间。它<strong>不是</strong>入园票：USJ
            官方快速通行证页面说明，还需另购乐园门票，所以同一天必须有 Studio Pass 或年卡。于{CHECKED_USJ}查阅。
          </p>
          <p className={styles.bodyText}>
            比较不同版本之前，还需要了解两个细节。通行证包含的项目中，有些指定使用时间，有些没有——对于未指定使用时间的项目，USJ 表示可在营业时间内随时使用——使用时在设施的快速通行证入口出示二维码。另外，通行证只适用于票面列出的项目，因此，选择哪个版本，比只看通行证包含的项目数量更重要。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种", "内容", "定价"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.ticket}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-02 — Studio Pass 价格来自 USJ 官方 WEB Ticket Store 价格日历（2026年12月2日至2027年1月31日入园，含税）；快速通行证只有各种类的“起”价——请看下方的价格部分。这段期间以外的日期价格可能不同。
          </p>
        </section>

        {/* 14 Nov 2026 (R01), as on the English page: the two questions the search terms ask outright. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>入园<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>买了快速通行证还需要 Studio Pass 吗？</h2>
          <p className={styles.bodyText}>
            需要。USJ 官方快速通行证页面说明，还需另购乐园门票，所以每位游客都需要一张与快速通行证同一日期有效的 Studio Pass（或年卡）——快速通行证只是在你入园后缩短排队。于{CHECKED_USJ}查阅。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={STUDIO_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              USJ 门票（Studio Pass）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fast pass<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>快速通行证（Express Pass）和 fast pass 有什么区别？</h2>
          <p className={styles.bodyText}>
            在日本环球影城，两者是同一样东西：USJ 付费缩短排队的票叫 <strong>Universal Express Pass</strong>，“USJ fast pass”只是很多游客搜索时用的叫法——USJ
            官方的门票页面没有另外列出名为 Fast Pass 的商品。USJ 另外两种免费缩短一天排队的方式，又是别的东西：
          </p>
          <ul className={styles.bodyList}>
            <li><strong>单人乘坐（Single Rider）：</strong>使用单独的排队通道，与同行者分开乘坐，填补空位；不是任何时候都开放。</li>
            <li><strong>区域指定时间入场券（官方 App）：</strong>可在指定时段进入超级任天堂世界，需在入园当天于园内领取——它不会缩短游乐项目的排队。</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            出自 USJ 的快速通行证、FAQ 和指定时间入场页面，于{CHECKED_USJ}及{USE_CHECKED}查阅。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>2026 年快速通行证多少钱？</h2>
          <p className={styles.bodyText}>
            日本环球影城快速通行证在 2026 年没有统一的固定价格：USJ 按入园日期和种类定价，当天的价格在结账时显示。没有统一价格是 USJ 官方的定价规则，并非本站未提供具体价格：它的快速通行证页面说，有效快速通行证的种类和价格因日期而异；2026年6月30日关于
            Studio Pass 定价的公告也说，快速通行证自 2018 年起采用需求定价制度，目前没有变更计划。因此，规划预算时可以参考定价规则，下表列出了具体规则。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["项目", "USJ 的说法", `出处（${CHECKED_USJ}查阅）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.usj}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后查阅：2026-11-30——{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 官方 Universal Express Pass 页面</a>与
            <a href="https://www.usj.co.jp/web/zh/cn/tickets" target="_blank" rel="noopener noreferrer">USJ 官方门票页</a>。
            “起价”是最低价：USJ 注明票价根据库存情况变动，WEB Ticket Store 的列表也注明价格因入园日期而异，请以你入园当天结账时的价格为准。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>选哪个版本<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>USJ 快速通行证该买哪一种（4 还是 7）？</h2>
          <p className={styles.bodyText}>
            如果是第一次来，而且赶上游客较多的日子，就选快速通行证 7；入园当天游客较少、游玩时间有限，或是第二次来只想玩几个最热门的项目，选快速通行证
            4。数字代表通行证包含的项目数量，具体项目按版本和日期固定——所以请看入园当天的具体内容，而不是票面上的数字。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["快速通行证种类", "包含内容", "超级任天堂世界入场", "官方价格", "适合谁"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variantRows.map((row, i) => (
                    <tr key={row.pass} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.snw}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后查阅：2026-11-14——{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 官方 Universal Express Pass 页面</a>。
            版本名称和区域入场规则于{CHECKED_USJ}在 usj.co.jp 查阅；USJ 官方的快速通行证列表（{CHECKED_TODAY}再次查阅）还列有 Express Pass Premium
            和几种主题版的快速通行证 4，各自只在指定的入园期间销售。具体有哪些版本，取决于入园日期，所以上表描述的是整体情况，而不是固定的商品目录。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={EXPRESS_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看快速通行证日期 →
            </KlookLink>
            <KlookLink href={klookFor(parkFrontHotelUsjKlook.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              The Park Front Hotel（USJ 官方酒店）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>买还是不买<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>USJ 快速通行证值得买吗？</h2>
          <p className={styles.bodyText}>
            周末、日本法定节假日或寒假期间，值得；人少的工作日，通常不值得。是否值得购买，几乎完全取决于入园日期，而不是游客个人的偏好。人少的工作日，通常只买 Studio Pass 就够了；周末、日本法定节假日或 25
            周年的日子，有没有快速通行证，决定了你能否玩到热门项目，而不必长时间排队。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["入园日期", "要买快速通行证吗？", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {needRows.map((row) => (
                    <tr key={row.date}>
                      <td className={styles.tdProvider}>{row.date}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后查阅：2026-10-27——{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 官方 Universal Express Pass 页面</a>
            （每日限量与售罄）及 USJ 新闻稿（25 周年活动、Holiday Kids Free Pass，于{CHECKED_USJ}查阅）。USJ 没有按日期公布人流预测，所以上表按日期类型划分，而不是按具体哪一天。
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={EXPRESS_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看快速通行证 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} label="到 GetYourGuide 比较快速通行证 →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            日期定下来之后，接着要订的有三件事——乐园大门旁的房间、从关西机场进市区的交通，以及当天使用乐园官方 App 所需的流量：
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看环球城酒店 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 HARUKA 车票 →
            </KlookLink>
            <KlookLink href={MINI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Kansai Mini Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Klook eSIM 方案 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>售罄<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>USJ 快速通行证什么时候会售罄？</h2>
          <p className={styles.bodyText}>
            当天的名额全部售完时——USJ 官方网站注明每天数量有限、经常提前售罄，所以目前没有“提前多少天就一定能买到”的保证，因此越早购买越好。预售期大约为两个月，这是最需要了解的一点。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["问题", "USJ 公布的内容", `出处（${CHECKED_USJ}查阅）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {windowRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            因此，订好机票和住宿后，应优先购买快速通行证，而不是留到最后。这时就值得再查一个购票渠道：除了每天的总名额有限外，名额还会分配给不同销售渠道，所以一个网站售罄的日期，不一定所有渠道都售罄了。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购买方式<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本环球影城快速通行证怎么买？</h2>
          <p className={styles.bodyText}>
            网上购买、指定日期，直接向 USJ 买或通过代售平台买。USJ 官方购票期间公告指定官方 WEB Ticket Store 和 Lawson Ticket
            为销售渠道，开售时间约在入园日前两个月；第三方售票平台销售的也是指定日期使用的快速通行证，购票页面操作较为便捷。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["渠道", "能买到什么", "开售时间", "改期／退款", "值得知道"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opens}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后查阅：2026-10-27——{" "}
            <a href="https://www.usj.co.jp/company/company_e/news/2025/0421/" target="_blank" rel="noopener noreferrer">USJ 购票期间公告</a>{" "}
            及{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 快速通行证页面</a>。
            销售渠道和购买期间出自 USJ 2025年4月21日的购票期间公告；通过旅行社进入超级任天堂世界的方式出自 USJ 的指定时间入场页面。两者均于{CHECKED_USJ}查阅。
            不管在哪里买，通行证都绑定日期，改期和退款都受限制——定日期之前，请先看下方常见问题中关于取消的那一题。
          </p>
          <div className={styles.stepsList} style={{ marginTop: "1.5rem" }}>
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

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>当天使用<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>USJ 快速通行证当天怎么用？</h2>
          <ul className={styles.bodyList}>
            <li><strong>指定时间的设施：</strong>部分项目的指定时间印在票上，须按指定时间前往。迟到不退款，也不能改时段。</li>
            <li><strong>无指定时间的项目：</strong>其余项目在营业时间内随时可用。</li>
            <li><strong>乘坐时：</strong>在快速通行证入口向工作人员出示显示完整 QR 码的电子票页面。</li>
            <li><strong>同一栏列出多个项目时，只能选择其中一项：</strong>同一格列出多个项目时，只能选择其中一个。</li>
            <li><strong>每人一张：</strong>票券为个人使用，同行每人都需要自己的票。</li>
            <li><strong>单人乘坐：</strong>与快速通行证无关的另一套制度：与同行者分开乘坐，用来填补空座位。部分日期与时段不能使用，请询问各设施的工作人员。</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            依 USJ 快速通行证与 FAQ 页面的搜索索引内容，2026 年 11 月 6 日查阅。时间可能变动，请以你票上的时间为准。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>超级任天堂世界<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>快速通行证包含超级任天堂世界吗？</h2>
          <p className={styles.bodyText}>
            只有版本上注明的才有。区域入场是另外的附加内容，不是每一张快速通行证都有——USJ
            官方指定时间入场页面描述了两种进入该区域的方式：提前通过特定的快速通行证或特定旅行社获得，或在入园后通过官方 USJ App 领取。
          </p>
          <p className={styles.bodyText}>
            也可以通过 App 免费领取入场券，但领取规则已经更加严格。USJ 表示，自2026年1月5日起，必须用官方 App 领取区域指定时间入场券和 Standby Entry
            Ticket：先在 App 中绑定入园门票，再选择区域、人数和时段，然后在区域入口出示二维码。于{CHECKED_USJ}查阅。这是当天先到先得，也正因如此，含区域入场的快速通行证版本，是出发前就能确定超级任天堂世界入区时段的唯一方式。出发前就安装
            App 并绑定门票——提前做好准备，就能避免排队时才发现手机无法上网。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>去日本环球影城住哪里好？</h2>
          <p className={styles.bodyText}>
            <strong>想在开园时就到门口，住环球城；不需要的话，住梅田或大阪站一带。</strong>从 JR 梦咲线的环球城站步行到乐园大门约五分钟，从大阪站到乐园约 20
            分钟——两个数字都是大阪观光局（Osaka Convention &amp; Tourism Bureau）发布的，于{CHECKED}查阅。JR
            西日本官方的乐园目的地页面把环球城站列为最近的车站，并形容乐园“就在旁边”，同日查阅。
          </p>
          <p className={styles.bodyText}>
            住在这一区的全部理由，就是可以步行到乐园。买了快速通行证的日子，你会想早点入园，而只有住在环球城，前往乐园才只需约五分钟步行。另一方面，还要考虑其他几天的行程：住在梅田和大阪站一带，方便利用
            JR 主要线路，而环球城的酒店集中在一小片区域，人多的日子最先订满。我们的{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>
              大阪住宿区域攻略（英文）
            </Link>{" "}
            按线路和机场交通比较了四个区域，{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              大阪两天行程（英文）
            </Link>{" "}
            则说明乐园那一天怎么搭配城市其他行程。
          </p>
        </section>

        <KlookStayAreas
          heading="USJ 酒店搜索：按区域查看"
          intro="还剩哪些房间、价格多少，要看日期，所以每个区域都直接链接到 Klook 该区的酒店搜索。设定 Studio Pass 的入园日期，将环球城与 JR 沿线的其他住宿区域进行比较——游客较少的工作日，区别通常在价格；周年庆期间的周末，区别通常在是否还有空房。"
          areas={stayAreas}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>从关西机场或大阪站如何前往 USJ？</h2>
          <p className={styles.bodyText}>
            USJ 在大阪西侧的此花区，最近的车站是 JR 梦咲线（樱岛线）的环球城站——通常在西九条换乘。JR
            西日本把环球城站列为乐园最近的车站，大阪观光局则说从该站步行到大门约五分钟、从大阪站到乐园约 20 分钟。两者均于{CHECKED}查阅。JR
            西日本的英文网站没有公布梦咲线段的门到门时间，所以这里不列。
          </p>
          <p className={styles.bodyText}>
            从<strong>关西机场</strong>前往市区主要有两种交通方式可选，但都不会直达乐园。JR 西日本的 HARUKA 从机场出发，无需换乘即可直达天王寺、大阪、新大阪和京都；它的优惠单程票——仅向以“短期停留”（Temporary Visitor）身份入境的外国护照持有人——截至2026年10月31日，到天王寺
            ¥1,300、到大阪或新大阪 ¥1,800，2026年11月1日起调整为 ¥1,600 和 ¥1,900，儿童半价。南海 Rapi:t 无需换乘到难波，最快 34
            分钟，除普通车费外另需特急券，成人 ¥700、儿童 ¥350——在车上购买贵 ¥300，使用无纸化购票（ticketless）方式可便宜 ¥150。JR 西日本和南海的数字均于{CHECKED}查阅。不管哪一种，之后均需乘坐大阪环状线到西九条，再换乘梦咲线。
          </p>
          <p className={styles.bodyText}>
            还有一种铁路通票值得了解：JR 西日本官方的关西地区铁路周游券页面把 <strong>WEST QR Kansai Mini Pass</strong>{" "}
            描述为“京都、日本环球影城、大阪、难波、神户、奈良 3 日无限乘坐”，票价成人 ¥3,000、儿童 ¥1,500，连续三天可乘坐普通列车，含新快速和快速。它不能乘坐任何特急，HARUKA
            也包括在内——JR 西日本表明那需要另外买票。可乘坐 HARUKA 的是 <strong>WEST QR Kansai Area Pass</strong>（自由席不限次数，加两次指定席），一日
            ¥2,700 到四日 ¥6,700。以上均于{CHECKED}查阅。两种通票都不能用于大阪地铁，也没有任何大阪地铁通票可以坐到环球城。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 HARUKA 车票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看南海 Rapi:t →
            </KlookLink>
            <KlookLink href={MINI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Kansai Mini Pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            规划路线可参考我们的{" "}
            <Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={linkStyle}>
              大阪机场交通攻略
            </Link>
            （含 HARUKA 与南海 Rapi:t 比较）、{" "}
            <Link href="/guides/transport/osaka-transportation" style={linkStyle}>
              大阪市内交通攻略（英文）
            </Link>{" "}
            的一日券选择，或{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>
              关西地区铁路周游券攻略（英文）
            </Link>{" "}
            查看上述 JR 通票的完整介绍。
          </p>
        </section>

        {/* Moved here from above the Express Pass box on 14 Nov 2026 (R01), as on the English page; unchanged. */}
        <KlookTripPrep
          label="乐园当天前后"
          heading="和 USJ 门票（Studio Pass）一起预订的项目"
          intro="Studio Pass 让你入园；游玩当天还需要安排住宿和往返大阪市区的交通，并准备上网套餐。以下五项都能用同一个 Klook 账号，和门票一起预订。"
          items={sameDayPrep}
        />

        <KlookTripPrep
          label="一起预订"
          heading="大阪之旅还要订什么？"
          intro="乐园只是其中一天。以下三项是同一趟旅行通常还需要的，特别列出第一项，是为了避免因误解适用范围而误购。"
          items={tripPrep}
        />

        {/* 21 Nov 2026 (P01): the 5% Osaka sights and a 6.5% day tour, just before the FAQ. GA4 placement usj-highrate-faq. */}
        <div data-placement="usj-highrate-faq">
          <KlookTripPrep
            label="不去乐园的日子"
            heading="不去乐园的那天，可以预订的大阪景点"
            intro="如果不买大阪周游卡（Osaka Amazing Pass），大阪城和梅田蓝天大厦都需要另外购票。也有一天走完两处的导览行程。"
            items={highRateFaqPrep}
            adPlacement="usj-highrate-faq"
          />
        </div>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿区域推荐（2026）：按线路和机场交通比较（英文）" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "大阪海游馆门票（2026）：票价、开放时间和入场时段（英文）" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必玩清单（2026）：周游卡划算与不划算的地方（英文）" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "大阪周游卡（2026）：一天 ¥3,500 值得吗？（英文）" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出发京都奈良一日游（2026）：该订哪个行程（英文）" },
            { href: "/zh-cn/guides/transport/osaka-airport-transfer", title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪两天行程（2026）：每日安排和要预订的项目（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪市内交通（2026）：地铁、电车和 IC 卡（英文）" },
            { href: "/zh-cn/guides/attractions", title: "日本景点门票攻略（2026）：官方票价、预约方式与一日游 →" },
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
            { href: "/zh-cn/guides/transport/osaka-metro-pass", title: "大阪地铁一日券 2026：Enjoy Eco Card ¥820，是否划算" },
          ]}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="通过 GetYourGuide 购买 USJ 门票和快速通行证"
          intro="快速通行证每天限量、绑定票面日期，所以你想要的那一款常常已经售罄。GetYourGuide 单独销售快速通行证——和其他地方一样，它不含乐园入场——Studio Pass 则另外销售。如果上述渠道已售罄该入园日期的门票，改行程日期之前，先来这里看看还有没有票。"
          listings={[gygUsjExpressPass, gygUsj]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在 USJ 缩短排队时间</h2>
            <p className={styles.ctaBannerDesc}>
              网上买 Studio Pass 入园，再根据入园日期购买合适的快速通行证版本——每天的配额有上限，含超级任天堂世界区域入场的版本最先售罄。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={EXPRESS_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 USJ 门票与快速通行证 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
