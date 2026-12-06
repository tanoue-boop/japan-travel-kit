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

// Mirrors the English page (/guides/attractions/kawaguchiko-day-trip-from-tokyo) section by
// section as of 2026-11-29 (task-jtk-20261129-TR03): same sections, tables, FAQ (5 in FAQPage +
// 10 more) and Klook CTAs in the same order. Every fare, time and date is the English page's
// (Fujikyu Bus, Keio, Fujikyu Railway, mtfujiropeway.jp, fujigokokisen.jp, vill.oshino.lg.jp,
// en.fujiyoshida.net and NAOJ, read 21 Oct and 17 Nov 2026); nothing is added. Title term:
// 河口湖一日游, with 东京到河口湖怎么去 — as Simplified Chinese guides write it (livejapan.com/zh-cn,
// bring-you.info/zh-hans, holafly zh). The Fuji Excursion is 富士回游. Busta 新宿, 富士急行线,
// 河口湖站, 富士山站 and 富士山全景缆车 follow the zh-cn fuji-q-highland-tickets page.
// No Klook ad id of its own: the spare list was empty on 29 Nov 2026.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo";
const TITLE = "河口湖一日游 2026：东京到河口湖怎么去，巴士、富士回游还是跟团";
const H1 = "河口湖一日游（东京出发，2026）：巴士、富士回游还是一日游行程？";
const DESC =
  "东京到河口湖：新宿高速巴士 ¥2,200、约 1 小时 45 分钟，特急富士回游 ¥4,200、1 小时 53 分钟，或参加一日游，比较后再预订。";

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
  { label: "富士急巴士（新宿–河口湖线，与京王巴士共同运营）", href: "https://bus.fujikyu.co.jp/en/highway/fujisan/shinjuku-kawaguchiko/" },
  { label: "京王高速巴士购票", href: "https://www.highwaybus.com/gp/index" },
  { label: "富士急行富士回游票价与时刻表", href: "https://www.fujikyu-railway.jp/fujikaiyuu/" },
  { label: "JR 东日本富士山介绍", href: "https://www.jreast.co.jp/en/multi/fuji/about.html" },
];

// Table 1: the three ways from Tokyo to Kawaguchiko, verdict first.
const compareRows = [
  ["结论", "最适合大多数一日游：最便宜，每 10 至 30 分钟一班", "以忠灵塔为主要目的，或担心堵车时适合", "想一天去 5 个景点、不用自己看时刻表时适合"],
  ["东京 → 河口湖", "Busta 新宿 → 河口湖站约 1 小时 45 分钟，无需换乘", "新宿 → 河口湖最快 1 小时 53 分钟，无需换乘（富士回游）", "从东京指定地点集合出发，全程乘坐同一辆巴士，按预定行程游览。"],
  ["单程票价（成人）", "¥2,200，在线付款 ¥2,000；儿童半价", "¥4,200（车费 ¥2,580 + 特急费 ¥1,620）", "按一日游套餐销售，具体价格请查询所选出行日期的商品页面。"],
  ["班次", "首班车 06:45；从河口湖出发的末班车为 20:15", "每天每个方向各 4 班，冬季指定日期加开 1 班；回程末班车 17:41", "早晨出发，每日一班"],
  ["需要提前购票吗？", "需要，座位为指定席；一个月前开售，至发车前 10 分钟", "需要，全车指定席；一个月前 10:00 开售", "需要；取消规定写在行程页上"],
  ["冬季注意", "下雪或道路拥堵可能导致延误，延误不予退款", "不走公路，下雪天受影响比巴士小", "行程时间固定：即使富士山被云层遮挡，旅游巴士也会按计划前往下一处景点。"],
];

// Table 2: a weekday by the clock, bus out and Fuji Excursion back.
const itineraryRows = [
  ["结论", "07:15 坐巴士出发，上午游湖，午饭后去忠灵塔，天黑前坐 15:12 的富士回游回东京", "去程 ¥2,000–¥2,200，回程 ¥4,010"],
  ["07:15 → 09:00", "高速巴士，Busta 新宿（4 楼，南口）→ 河口湖站", "指定席；06:45 的班次 08:30 到达"],
  ["09:10", "坐红线周游巴士去缆车或大石公园，这段时间最容易看到富士山", "单次 ¥180 起；一日券 ¥1,500"],
  ["12:00", "在湖边吃午饭，有时间的话坐游湖船", "游湖船成人 ¥1,000"],
  ["13:30", "从河口湖站坐富士急行线几站到下吉田站", "普通列车，无需提前购票"],
  ["14:00", "新仓山浅间公园的忠灵塔，爬 398 级台阶", "从下吉田站步行约 25 分钟"],
  ["15:12 → 16:59", "富士回游 36 号，下吉田 → 新宿（周末 16:58 到达）", "¥4,010；购买高速巴士车票时一并预订列车座位"],
  ["备选", "如果错过列车，可从河口湖站搭乘前往新宿的高速巴士，末班车为 20:15。", "指定席，请用手机购票"],
];

// Table 3: winter, December to February.
const winterRows = [
  ["结论", "早点出发，并以 16:30 左右踏上回程为目标：12 月的日落约在 16:33–16:43", "日本国立天文台（甲府）"],
  ["日落", "11 月 15 日 16:39、12 月 15 日 16:34、1 月 15 日 16:55、2 月 15 日 17:27", "eco.mtk.nao.ac.jp"],
  ["富士山最容易看到的时候", "冬季是最清晰的季节，上午在雾气与云层形成之前，比下午更容易看到", "japan.travel（日本国家旅游局）"],
  ["道路", "下雪、结冰、事故或堵车可能导致巴士晚到，晚到不退款，所以下雪天坐火车更稳妥", "bus.fujikyu.co.jp"],
  ["缆车", "2026 年 12 月 7 日至 17 日因年度检修停运；11 月 25 日至 26 日缩短运营时间（上山方向的末班缆车为 15:00）；下雪或结冰可能推迟运营时间或全天停运", "mtfujiropeway.jp"],
  ["富士回游加开班次", "93／94 号于 10 月 22 日至 12 月 29 日及 1 月 12 日至 2 月 26 日期间的工作日运行（1 月 4 日至 8 日除外）；81／78 号在周末与节假日 10 月 24 日至 2 月 28 日运行", "fujikyu-railway.jp"],
];

const routeRows = [
  ["结论：高速巴士，Busta 新宿 → 河口湖站", "标示约 1 小时 45 分钟", "成人 ¥2,200（在线购票 ¥2,000）；儿童 ¥1,100／¥1,000", "首选。直达无需换乘，首班车 06:45，班次是表中所有路线里最多的"],
  ["火车：特急富士回游，新宿 → 河口湖", "最快 1 小时 53 分钟，无需换乘", "成人 ¥4,200（车费 ¥2,580 + 特急费 ¥1,620）", "每天每个方向各 4 班，全车指定席；停靠距离忠灵塔最近的下吉田站"],
  ["高速巴士，东京站／上野", "约 130 分钟", "成人 ¥2,300 起", "住在丸之内或上野一带，而不是东京西侧时方便"],
  ["高速巴士，涩谷", "约 120 分钟", "成人 ¥2,300 起", "途中也停富士急乐园与富士山站"],
  ["高速巴士，羽田机场／品川", "约 180 分钟", "成人 ¥2,300 起", "直接从机场出发，抵达日本当天可以少一次市内换乘"],
  ["火车：JR 中央线到大月，再换乘富士急行线", "富士急行线区间 大月 → 河口湖", "成人 ¥1,170、儿童 ¥590；特急费成人 ¥400／儿童 ¥200", "富士急行线属于私营铁路，JR Pass 只能用到大月，这一段需要另外付费"],
];

const stopRows = [
  ["新仓山浅间公园（忠灵塔）", "官方介绍未公布门票价格", "24 小时开放；季节限定夜间亮灯时间为 16:00 至 21:50", "从公园入口爬 398 级台阶；从富士急行线下吉田站步行约 25 分钟", "en.fujiyoshida.net"],
  ["河口湖北岸的大石公园", "免费散步", "开放式公园，没有大门", "从河口湖站坐红线周游巴士", "bus.fujikyu.co.jp（巴士路线）"],
  ["富士山全景缆车", "2026 年 11 月 1 日起往返成人 ¥1,200、儿童 ¥600", "2026 年 12 月 7 日至 17 日因年度检修停运", "山脚站在河口湖畔，从车站坐红线巴士一站", "mtfujiropeway.jp"],
  ["河口湖游湖船", "Appare 成人 ¥1,000／儿童 ¥500；Ensoleillé 单程 ¥1,000／¥500，往返 ¥1,800／¥900", "运营时间按季节公布，具体请查询运营方官网所选出行日期的营业时间。", "在缆车站附近的河口湖畔上船", "fujigokokisen.jp"],
  ["忍野八海（8 个涌泉池）", "免费，只有底拔池收费：成人（初中及以上）¥300、儿童 ¥150、1 岁至学龄前 ¥100", "涌泉池 24 小时可参观；底拔池位于榛之木林资料馆园区内，09:00–17:00", "从河口湖站或富士山站坐巴士，位于远离湖边的内陆", "vill.oshino.lg.jp"],
];

const passRows = [
  ["河口湖周游巴士一日券", "¥1,500", "¥750", "河口湖、西湖与本栖湖周边的红线、绿线、蓝线不限次数乘坐"],
  ["河口湖周游巴士二日券", "¥2,000", "¥1,000", "连续两天乘坐同样三条线路，只有住一晚时才划算"],
  ["周游巴士单次乘坐", "¥180 起", "—", "按区间计费，无需预约；红线是按时刻表运行的线路巴士"],
  ["Mt. Fuji Pass 一日券", PRICES.mtFujiPass.adult, PRICES.mtFujiPass.child, "整个富士山地区的巴士与电车不限次数乘坐，另含缆车与游湖船；仅向持外国护照的游客发售"],
];

const whoFor = [
  {
    title: "选高速巴士的情况",
    desc: `你想用最简单的方式往返。新宿到河口湖站标示约 1 小时 45 分钟、无需换乘，成人 ¥2,200，在线购票 ¥2,000，东京站、涩谷、秋叶原、池袋与羽田也有班次。这是唯一一种即使稍晚出发，也能安排一整天游览行程的交通方式。票价与时间为${CHECKED}在富士急巴士网站确认。`,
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
    title: "选火车的情况",
    desc: `忠灵塔是你这一天的重点。忠灵塔位于下吉田站附近，下吉田站比河口湖站提前几站。，所以坐火车可以先看塔、再去湖边，不用走回头路。大月起的富士急行线区间成人 ¥1,170、儿童 ¥590，乘坐特急列车需另付 ¥400，而且这是 JR Pass 不能使用的私铁。${CHECKED}确认。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "参加一日游的情况",
    desc: "你不想自己安排换乘，或者除了湖边还想去富士山上的五合目。参加有导游带领的巴士一日游，只需一次预订即可安排全天行程。，也免去最容易出错的两件事：错过红线巴士，以及错过回东京的末班车。不过，你也无法留在原地等待云层散去。",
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
    title: "选两三个景点，而不是五个",
    desc: "河口湖一带并不小。忠灵塔在离湖边好几站的铁路沿线，大石公园在北岸，忍野八海则在内陆、要坐另一条巴士。选择其中两个景点，再安排缆车或观光游船，就足以排满一整天的行程。；想全部去完，这一天大部分时间会花在等巴士上。",
  },
  {
    title: "先买去程座位，再决定周游巴士要不要买一日券",
    desc: `高速巴士为全车指定席，因此应优先购买车票。知道到达时间之后，再决定单次付费还是买一日券：河口湖周游巴士按区间计费，单次 ¥180 起，红线、绿线、蓝线一日券成人 ¥1,500、儿童 ¥750。坐三次以上买一日券划算，坐两次则不划算。${CHECKED}在富士急巴士网站确认。`,
  },
  {
    title: "Mt. Fuji Pass 需要另外判断",
    desc: `Mt. Fuji Pass 一日券 ${PRICES.mtFujiPass.adult}，可以不限次数乘坐整个富士山地区的巴士与电车，另含缆车与游湖船，但仅向持外国护照的游客发售，购买时会查验护照。如果一天只在北岸游览，¥1,500 的周游巴士一日券加上各景点门票通常更便宜。周游卡价格于${PASS_CHECKED}确认。`,
  },
  {
    title: "将缆车安排在下午之前，请先确认当天是否正常运营。",
    desc: `富士山全景缆车公布的往返票价为 2026 年 11 月 1 日起成人 ¥1,200、儿童 ¥600，并在 2026 年 12 月 7 日至 17 日因年度检修全面停运。在不定期检修日，上山方向末班缆车的时间也会提前。${CHECKED}根据运营方公告确认。`,
  },
  {
    title: "开始游览之前，先确定回程",
    desc: "很多游客会忽略这一步，事后才感到后悔。巴士与直达火车到了傍晚班次都会减少，河口湖一带也没有适合乘坐的深夜回东京班次。买去程时一起买回程，并把回程时间当作这一天的结束时间。",
  },
  {
    title: "做好富士山可能被云层遮挡的心理准备",
    desc: "富士山周边的天气多变，一年中有很多时候看不到山。没有人能保证你看得到，所以请选择阴天也愿意去的景点：湖畔、涌泉池及忠灵塔。较凉爽、干燥的月份与一天中较早的时段，看到的机会比较高。",
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "东京到河口湖怎么去？",
    a: `从新宿高速巴士总站（Busta 新宿）坐高速巴士：富士急与京王标示到河口湖站约 1 小时 45 分钟、无需换乘，成人 ¥2,200，在线付款 ¥2,000，首班车 06:45。坐火车的话，特急富士回游从新宿到河口湖最快 1 小时 53 分钟，单程 ¥4,200，每天 4 班。更便宜的铁路路线是 JR 中央线到大月，再换乘富士急行线，富士急行线区间 ¥1,170。${NOW}确认。`,
  },
  {
    q: "去河口湖坐巴士还是火车更好？",
    a: `对于大多数当天往返的游客来说，高速巴士是首选。¥2,200 对比富士回游的 ¥4,200，路况顺畅时表定时间约快 8 分钟，从 06:45 起每 10 至 30 分钟从新宿发车，而火车每天只有 4 班。如果忠灵塔最重要，请坐火车，因为它停靠忠灵塔下方的下吉田站；下雪或节假日堵车的日子也建议坐火车，因为不走公路。比较好的组合是去程坐巴士，回程从下吉田坐 15:12 的富士回游。${NOW}确认。`,
  },
  {
    q: "可以从东京当天往返河口湖吗？",
    a: `可以。新宿 07:15 的巴士 09:00 到达河口湖站，上午有时间游湖，午饭后去忠灵塔，发往新宿的巴士一直到 20:15。请按两三个景点来规划，而不是五个。冬季 12 月的日落约在 16:33 至 16:43，请在那之前踏上回程。${NOW}确认。`,
  },
  {
    q: "河口湖巴士需要提前购票吗？",
    a: `需要，请提前购票。新宿–河口湖高速巴士全车指定席，乘车日一个月前开售，发车前 10 分钟截止，在线付款比售票柜台便宜 ¥200。返程发车时间决定当天行程何时结束，因此请在购买去程车票时一并购买返程车票。富士回游火车也是全车指定席，一个月前 10:00 开售。${NOW}确认。`,
  },
  {
    q: "富士山一日游值得参加吗？",
    a: `如果你想去两个以上的景点或五合目，又不想自己安排巴士，就值得。像 Klook 的富士山摄影景点一日游这类河口湖地区行程，一天去 5 个景点，包括忠灵塔、大石公园与忍野八海，坐公共交通很难做到。自己去的话，巴士单程 ¥2,200，出发时间由你决定。哪个行程去哪里，请看我们的富士山一日游比较。行程景点依据${NOW}行程页的标示。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "从东京去河口湖一日游值得吗？",
    a: "如果你想看富士山而不是登上富士山，就值得。河口湖北岸正是富士山照片的拍摄地：富士吉田上方的忠灵塔、大石公园的湖景、忍野八海的涌泉池，全都能在一天内坐公共交通到达。这样的一日游不包含登上富士山的路线：富士 Subaru Line 五合目要沿着没有车站的收费公路另外前往，这也是很多人选择巴士一日游前往五合目的原因。",
  },
  {
    q: "可以改从东京站、涩谷或羽田坐巴士吗？",
    a: `可以。同一家运营方也有从东京站与上野（约 130 分钟，¥2,300 起）、涩谷（约 120 分钟，¥2,300 起）、秋叶原与池袋（¥2,200 起），以及经品川的羽田机场（约 180 分钟，¥2,300 起）出发的班次。新宿的班次远比其他地方多。${CHECKED}在富士急巴士网站确认。`,
  },
  {
    q: "河口湖一日游需要多长时间？",
    a: "需要一整天，不是半天。最快的直达交通单程也要约 1 小时 45 分钟，仅往返交通就需要三个半小时，尚未计算景点游览时间，而湖边各景点之间有一段距离，在两个景点之间移动就会占掉不少下午的时间。建议当天只安排河口湖一日游，并在离开东京之前确定回程。",
  },
  {
    q: "河口湖一天可以玩什么？",
    a: `这一带的代表景点有五个，一天可以去两三个。新仓山浅间公园的忠灵塔从入口要爬 398 级台阶，从下吉田站步行约 25 分钟，24 小时开放，官方介绍未公布门票价格。大石公园位于河口湖北岸，游客可免费沿湖散步。富士山全景缆车登上天上山，2026 年 11 月 1 日起往返成人 ¥1,200、儿童 ¥600。游湖船成人 ¥1,000、儿童 ¥500。内陆的忍野八海可以免费参观，只有位于榛之木林资料馆园区内的底拔池收费，成人 ¥300、儿童 ¥150，09:00 至 17:00。全部于${CHECKED}确认。`,
  },
  {
    q: "到了河口湖之后怎么出行？",
    a: `坐河口湖周游巴士。共有三条按颜色区分的线路：绕河口湖北岸、经过大石公园的红线，绕西湖的绿线，以及前往鸣泽、精进湖与本栖湖的蓝线。这是按时刻表运行的线路巴士，无需预约。单次乘坐按区间计费，¥180 起；三条线路不限次数乘坐的一日券成人 ¥1,500、儿童 ¥750，二日券为 ¥2,000 与 ¥1,000。${CHECKED}在富士急巴士网站确认。`,
  },
  {
    q: "河口湖一日游需要买 Mt. Fuji Pass 吗？",
    a: `通常不需要。Mt. Fuji Pass 可以不限次数乘坐整个富士山地区的巴士与电车，另含缆车与游湖船，成人一日 ${PRICES.mtFujiPass.adult}、二日 ¥10,200、三日 ¥12,400，儿童半价；仅向持外国护照的游客发售，购买时会查验护照。如果一天只在北岸游览，¥1,500 的周游巴士一日券加上分别购买的缆车与游湖船门票更便宜。要在整个富士山地区移动，或停留一天以上，周游卡才划算。周游卡价格于${PASS_CHECKED}确认，周游巴士一日券价格于${CHECKED}确认。`,
  },
  {
    q: "一年中什么时候、一天中什么时段去最好？",
    a: "两者都是越早越好。富士山在较凉爽、干燥的月份比温暖潮湿的月份更常露面，上午也比下午更常看到，但这只是倾向，不是保证，而东京的天气预报几乎无法告诉你山顶的情况。实际的做法是坐你能接受的最早一班巴士，并在前一晚查看河口湖地区而不是东京的天气预报。",
  },
  {
    q: "可以带孩子去河口湖吗？",
    a: `可以，少排几个景点即可。路上时间很长，带孩子出游时，安排两个景点及午餐是比较可行的方案，而忠灵塔的 398 级台阶不一定适合每个人。孩子通常最喜欢有儿童票价的两项：2026 年 11 月 1 日起儿童 ¥600 的缆车，以及 ¥500 的游湖船。忍野八海地势平坦、免费、很快就能逛完。如果游乐园更适合这一天，同一条巴士线路上就有富士急乐园，我们的富士急乐园门票攻略介绍了一日通票。${CHECKED}确认。`,
  },
  {
    q: "下雨怎么办？要穿什么？",
    a: "下雨就看不到富士山，所以如果可以改日期，雨天预报就是改期的充分理由，这是少数游览体验几乎完全取决于天气的一日游。如果还是要去，比较接近室内的选择是游湖船与北岸的美术馆；天气不好时缆车可能停运。这里明显比东京冷、风也更大，尤其是在缆车上与忠灵塔台阶顶端，请按此准备衣服，并穿能爬 398 级台阶的鞋。",
  },
  {
    q: "河口湖还是富士 Subaru Line 五合目？",
    a: "想欣赏富士山景色，就选择河口湖；想亲自登上富士山，就选择五合目。北岸有经典的风景：忠灵塔、湖泊与涌泉池，全部都能坐公共交通前往。五合目位于山腰，要走公路上山，没有铁路车站，还要再坐班次很少的巴士，所以几乎所有东京出发的巴士一日游都以五合目为主。哪个行程去哪里，请看我们的富士山一日游比较。",
  },
];

// The "Book this trip" cards under the answer, as on the English page.
const answerCards: KlookSameDayCard[] = [
  {
    label: "东京出发富士山拍照景点一日游",
    ctaLabel: "查看河口湖一日游 →",
    url: TOUR_URL,
    kind: "行程",
    why: "忠灵塔、河口湖畔的大石公园与忍野八海，从东京乘坐巴士出发，一天内即可游览这些景点，无需自行查询巴士或列车时刻表。",
  },
  {
    label: "富士河口湖地区酒店",
    ctaLabel: "查看富士河口湖地区酒店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "酒店",
    why: "冬季约 16:40 日落，上午的富士山景观最为清晰，在湖边住一晚，第二天早上还能再看一次，而不必受当天往返巴士时刻的限制，只能观赏一次。",
  },
  {
    label: "东京–富士山高速巴士",
    ctaLabel: "查看富士山高速巴士 →",
    url: BUS_URL,
    kind: "巴士",
    why: "东京直达河口湖站的高速巴士，仅需预订车票。建议在购买去程车票时一并购买返程车票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "可通过手机查看高速巴士和富士回游的座位预订信息、周游巴士时刻表，以及用于安排景点游览顺序的天气预报。",
  },
];

const tourPicks = [
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "东京出发河口湖与山中湖温泉巴士一日游",
    desc: "行程标示 9.5 至 11 小时的拼团巴士一日游，在新仓山浅间公园与大石公园之外，再加上山中湖游船或温泉",
  }),
  withKlookLocale(fujiPhotographyDayTour, LOCALE, {
    title: "东京出发富士山拍照景点一日游",
    desc: "忠灵塔、河口湖畔的大石公园与忍野八海，去的是观景点，而不是五合目",
  }),
  withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
    title: "东京出发河口湖定制包车一日游",
    desc: "按你挑选的景点安排、英语导游讲解的北岸包车一日游，适合想去河口湖又不希望受巴士跟团行程时间限制的游客",
  }),
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "东京–富士山高速巴士",
    desc: "从东京直达河口湖、富士急乐园与富士山站的巴士，买的是座位而不是旅游团",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "河口湖一日游（东京出发）" }];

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

export default function ZhCnKawaguchikoDayTripFromTokyoPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.heroSubtitle}>从东京坐高速巴士、特急富士回游或参加巴士一日游去河口湖：官方时刻表与票价、附详细时间安排的一日游行程，以及冬季出游的注意事项。</p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "官方票价，附确认日期", "巴士 vs 火车 vs 一日游"].map((t) => (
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
          <p className={styles.bodyText}>从新宿高速巴士总站（Busta 新宿）到河口湖站的高速巴士约 1 小时 45 分钟，单程 ¥2,200（在线付款 ¥2,000），首班车 06:45，从河口湖出发的末班车为 20:15。直通 JR 及富士急行线的特急列车富士回游（Fuji Excursion）从新宿到河口湖最快 1 小时 53 分钟，¥4,200，每天 4 班，全车指定席。东京出发的河口湖一日游一天大约去 5 个景点，例如新仓山浅间公园（忠灵塔）、大石公园与忍野八海，自由行则只能安排两三个景点。票价与时间为{NOW}在富士急巴士、京王与富士急行确认。</p>
        </section>

        <KlookSameDayCards
          heading="预订这趟行程：一日游或巴士、湖畔住一晚，以及上网"
          cards={answerCards}
          footnote={
            <>
              湖畔的日式旅馆请看我们的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖富士山景观温泉旅馆（英文）</Link>。
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>巴士，新宿 → 河口湖</p>
                <p className={styles.verdictStatValue}>约 1 小时 45 分钟，¥2,200（在线 ¥2,000）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急富士回游</p>
                <p className={styles.verdictStatValue}>1 小时 53 分钟，¥4,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日游行程</p>
                <p className={styles.verdictStatValue}>一天约 5 个景点</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>自己去</p>
                <p className={styles.verdictStatValue}>两三个景点，而不是五个</p>
              </div>
            </div>
            <p className={styles.verdictText}><strong>结论：</strong>从东京去河口湖一日游，早上从新宿坐巴士出发，并同时购买回程：可乘坐最晚 20:15 出发的返程巴士，或看完忠灵塔后从下吉田坐 15:12 的富士回游。如果想游览 5 个景点，又不想自行查询时刻表，就选择跟团一日游。高速巴士与列车的指定席车票均于乘车日一个月前开售。{NOW}确认。</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看河口湖一日游 →
              </KlookLink>
              <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                只买巴士座位 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士 vs 火车 vs 一日游</span>
          <h2 className={styles.sectionTitle}>去河口湖坐巴士还是火车更好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>大多数人选巴士：比富士回游便宜 ¥2,000，每 10 至 30 分钟一班。以忠灵塔为主或遇到下雪天时，火车更好；如果想游览更多景点，而不愿受公共巴士班次限制，参加跟团一日游更合适。</p>
          <Table head={["", "高速巴士（新宿）", "火车（富士回游）", "一日游行程"]} rows={compareRows} />
          <p className={styles.bodyText} style={noteStyle}>
            最后确认：{LAST_CHECKED}。官方来源：
            {OFFICIAL.map((o, i) => (
              <span key={o.href}>
                <a href={o.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>{o.label}</a>
                {i < OFFICIAL.length - 1 ? "；" : "。"}
              </span>
            ))}
            行程景点依据 Klook 富士山摄影景点一日游的行程页。包含五合目的行程，请看我们的<Link href="/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo" style={textLink}>富士山一日游比较</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 预订东京至河口湖的高速巴士车票 →
            </KlookLink>
            <KlookLink href={LAKES_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              或参加河口湖一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>河口湖一日游可以游览哪些景点？</h2>
          <p className={styles.bodyText}>河口湖是位于河口湖北岸的小镇，你见过的富士山照片几乎都是从这里拍的。这里的魅力在于隔着湖面或越过五重塔的屋顶眺望富士山，而不是站在山上。值得一去的五个地方是新仓山浅间公园的忠灵塔、大石公园的湖畔、通往天上山的富士山全景缆车、河口湖观光游船，以及内陆的忍野八海涌泉池。</p>
          <p className={styles.bodyText}>这篇攻略只介绍东京到河口湖的交通与在湖边的一天，本文的介绍范围比另外三篇相关攻略更集中。如果你想自己游览整个富士山地区，例如持 Mt. Fuji Pass 可以乘坐哪些交通工具、哪些观景点可以自己去，请看我们的<Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en">富士山自由行一日游攻略（英文）</Link>。如果你想去位于山上的富士 Subaru Line 五合目，那里没有火车可到，参加巴士一日游是合适的选择：我们的<Link href="/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo">富士山一日游比较</Link>介绍了各条一日游路线涵盖的景点。如果一天不够，我们的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖温泉旅馆攻略（英文）</Link>介绍湖畔住宿。本文主要介绍从东京当天往返的河口湖一日游。</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>东京到河口湖怎么去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>最直接的是从 Busta 新宿出发的高速巴士，或从新宿出发的富士回游火车，两者都无需换乘。以下是从东京出发的所有路线、所需时间与单程票价。</p>
          <Table head={["路线", "所需时间", "单程票价", "须知"]} rows={routeRows} />
          <p className={styles.bodyText} style={noteStyle}>新宿巴士与富士回游于 {LAST_CHECKED} 最后确认（富士急巴士与富士急行），其他出发地点的巴士票价及大月至河口湖区间的铁路票价于{CHECKED}核实。信息可能变动，请在购票时确认。富士急行线属于私营铁路，所以 JR Pass（Japan Rail Pass）只能用到大月；我们的<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>JR Pass 攻略（英文）</Link>计算了整趟旅行买周游券是否划算。<Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={textLink}>JR 东京广域周游券</Link>是例外：它适用于富士急行线全线，可以用它坐富士回游从新宿到河口湖，如果在同一有效期的三天内还安排了另一次一日游，购买该周游券就更划算。。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 东京–河口湖巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>可以从东京当天往返河口湖吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>可以，安排两三个景点即可。下面的行程去程坐巴士，回程从下吉田坐富士回游，所以忠灵塔放在最后，冬天也能在日落前坐上火车。</p>
          <Table head={["时间（工作日）", "行程", "车票／备注"]} rows={itineraryRows} />
          <p className={styles.bodyText} style={noteStyle}>最后确认：{LAST_CHECKED}。巴士时间依据富士急巴士新宿–河口湖线时刻表（富士急乐园休园日部分班次停运）；火车时间与新宿–下吉田 ¥4,010 的票价依据<a href="https://www.fujikyu-railway.jp/fujikaiyuu/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>富士急行富士回游页面</a>（2026 年 3 月 14 日起的时刻表）。周游巴士与游湖船票价于{CHECKED}确认。想改成住一晚？我们的<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={textLink}>河口湖温泉旅馆攻略（英文）</Link>列出从房间就能看到富士山的旅馆。</p>
        </section>

        <HotelStayBlock city="kawaguchiko" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>巴士、火车还是一日游？</h2>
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
          <span className={styles.sectionLabel}>景点</span>
          <h2 className={styles.sectionTitle}>河口湖一天可以玩什么？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>这一带的代表景点有五个，一天可以去两三个。下表的票价及开放时间均由各运营方官方公布，并附上信息来源。</p>
          <Table head={["景点", "门票", "开放时间／停运", "交通方式", "来源"]} rows={stopRows} />
          <p className={styles.bodyText} style={noteStyle}>五个景点都在{CHECKED}于各运营方网站确认，信息可能变动。上表的缆车票价是运营方公布自 2026 年 11 月 1 日起适用的金额，出发前请确认最新票价。日本其他地方的门票价格与各自的确认日期，请看我们的<Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en" style={textLink}>日本景点门票价格表（英文）</Link>。</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>冬天去河口湖一日游有什么不同？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>冬季日照时间较短，但富士山景观最为清晰。早点出发，把观景点排在上午，12 月建议在 16:30 左右踏上返程。</p>
          <Table head={["", "须知", "来源"]} rows={winterRows} />
          <p className={styles.bodyText} style={noteStyle}>最后确认：{LAST_CHECKED}。日落时间为山梨县首府甲府市的数据，来自<a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2012.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>日本国立天文台日落表</a>；能见度来自<a href="https://www.japan.travel/en/spot/1329/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>日本国家旅游局的河口湖页面</a>；缆车公告来自<a href="https://www.mtfujiropeway.jp/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>mtfujiropeway.jp</a>。如果你想玩雪而不是看风景，请看我们的<Link href="/guides/attractions/tokyo-snow-day-trip" hrefLang="en" style={textLink}>东京出发玩雪一日游攻略（英文）</Link>。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              东京出发河口湖一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>当地交通</span>
          <h2 className={styles.sectionTitle}>周游巴士一日券值得买吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>坐三次以上值得，两次不值得。河口湖周游巴士从河口湖站出发，共有三条按颜色区分的线路：红线沿河口湖北岸行驶，绿线环绕西湖行驶，蓝线前往鸣泽、精进湖与本栖湖。这些线路均为按固定时刻表运行的公共巴士，无需预约。</p>
          <Table head={["种类", "成人", "儿童", "适用范围"]} rows={passRows} />
          <p className={styles.bodyText} style={noteStyle}>周游巴士价格于{CHECKED}在富士急巴士网站确认；Mt. Fuji Pass 价格于{PASS_CHECKED}在富士急官方周游卡网站确认。Mt. Fuji Pass 仅向持外国护照的游客发售，购买时会查验护照。</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Mt. Fuji Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>河口湖一日游规划步骤</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>如果计划将东京市区一日游改为河口湖一日游，请先了解因此需要舍弃哪些东京市区景点：我们的<Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">东京三天行程（英文）</Link>列出市内三天能安排多少，结论是三天里排一天富士山并不划算。如果更想体验温泉环游路线，而不是观赏富士山景色，<Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">箱根（英文）</Link>更容易自己去，因为一张周游券就涵盖整个环线：<Link href="/zh-cn/guides/attractions/hakone-free-pass">箱根周游券</Link>，从新宿出发 2 日 ¥7,100。如果此行的主要目的是体验过山车，同一条巴士线路上河口湖的前一站就是富士急乐园，免费入园，我们的<Link href="/zh-cn/guides/attractions/fuji-q-highland-tickets">富士急乐园门票</Link>攻略比较了一日通票与按次付费。</p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>停留一天以上？比较富士急的<Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>、小田急的<Link href="/guides/transport/fuji-hakone-pass" hrefLang="en" style={linkStyle}>富士箱根周游券（英文）</Link>（从新宿出发，含箱根与湖区），以及静冈一侧的<Link href="/guides/transport/mt-fuji-shizuoka-area-pass" hrefLang="en" style={linkStyle}>Mt. Fuji-Shizuoka Area Tourist Pass Mini（英文）</Link>。</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>湖边的两种单项门票：<Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>富士山全景缆车（英文）</Link>（往返 ¥1,200，2026 年 12 月 7 日至 17 日停运）与<Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>河口湖音乐盒之森美术馆（英文）</Link>（工作日 ¥1,800，10:00–17:30）。</p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>冬季时，富士山北麓的<Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>富士天滑雪场（英文）</Link>成人一日券工作日 ¥5,800、周末 ¥6,800。</p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="东京到河口湖：常见问题" />

        <KlookTourPicks
          heading="有导游带领的一日游推荐"
          intro="三款从东京出发的河口湖地区一日游，以及可单独预订的高速巴士车票，适合不想自己安排换乘的人。Klook 的价格随日期变化，请在商品页面查询所选出行日期的价格及出发地点。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "河口湖富士山景观温泉旅馆（2026）：6 家旅馆（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-wide-pass", title: "JR东京广域周游券 2026：价格 ¥16,000、适用范围与是否划算" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京五天行程（2026）：每天怎么安排（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "轻井泽一日游（东京出发，2026）：新干线 1 小时、单程 ¥5,930（英文）" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "富士山自由行一日游（东京出发，2026）：自己怎么去（英文）" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "东京出发富士山一日游 2026：价格与路线" },
            { href: "/guides/attractions/tokyo-snow-day-trip", title: "东京出发玩雪一日游（2026–27）：Yeti、富士天或 GALA（英文）" },
            { href: "/zh-cn/guides/attractions/fuji-q-highland-tickets", title: "富士急乐园门票 2026：一日通票价格、免费入园与优先券" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "箱根一日游（东京出发，2026）：按时间排的行程、费用与一日游（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京三天行程（2026）：要订什么、按什么顺序（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京必去景点 2026：11个景点门票价格与预约清单" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略（2026）：价格、是否划算与购买方式（英文）" },
            { href: "/guides/transport/tokyo-transportation", title: "东京交通攻略（2026）：电车、地铁与 IC 卡（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>优先预订决定当天行程的往返车票</h2>
            <p className={styles.ctaBannerDesc}>高速巴士是指定席，回东京的最后几班在傍晚发车，因此，应优先确定并预订往返车票。Klook 有中文界面，也接受日本境外发行的银行卡。</p>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看东京–河口湖巴士车票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
