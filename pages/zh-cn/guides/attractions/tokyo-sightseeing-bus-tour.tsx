// Mirrors the English page (pages/guides/attractions/tokyo-sightseeing-bus-tour.tsx) as of
// 2026-12-22 (task jtk-20261223-TR01): same sections, tables, FAQ and Klook / GetYourGuide blocks in
// the same order, every figure unchanged (SKY HOP BUS ¥4,800 / ¥7,000, 3 routes and 19 stops from the
// operator's 1 June 2026 brochure timetable; Hato Bus English courses ¥6,300–¥15,000 and the open-top
// drive ¥2,200–¥2,400, read 14 Dec 2026). Title terms: 东京观光巴士, 哈多巴士, 一日游
// (gotokyo.org/cn, gltjp zh-hans, checked 22 Dec 2026). The open-top double-decker is 敞篷双层巴士.
// No Klook ad id of its own: the spare list in data/klook-adids.json was empty on 22 Dec 2026.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  TRAIL_BASE,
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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import type { GygListing } from "../../../../lib/gyg-links";
import {
  hatoBusAfternoonTour,
  hatoBusMorningTour,
  klookEsim,
  skyhopBusDayTicket,
  skyhopHopOnHopOffBus,
  tokyoBusTourTripPrep,
  tokyoOpenTopBusSightseeing,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour";
const TITLE = "东京观光巴士 2026：哈多巴士与敞篷双层巴士一日游比较";
const H1 = "东京观光巴士 2026：哈多巴士（Hato Bus）一日游与 SKY HOP BUS 敞篷双层巴士比较";
const DESC =
  "东京观光巴士比较：敞篷双层巴士 1 日票 ¥4,800、2 日票 ¥7,000；哈多巴士（Hato Bus）英语导览半日游与一日游 ¥6,300～¥15,000。";
const GYG_SLUG = "zh-cn-tokyo-sightseeing-bus-tour";

const CHECKED = dateLabel("2026-12-14", LOCALE);
const HATO_EN_URL = "https://www.hatobus.com/v01/en/course";
const HATO_AE301_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE301";
const HATO_AE302_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE302";
const HATO_AE305_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE305";
const HATO_AE308_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE308";
const HATO_AE301_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE301";
const HATO_AE308_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE308";
const HATO_OPENTOP_URL = "https://www.hatobus.co.jp/feature/opentopbus";
const SKYHOP_URL = "https://skyhopbus.com/";
const SKYHOP_FAQ_URL = "https://skyhopbus.com/faq/";
const SKYHOP_BUSES_URL = "https://skyhopbus.com/bus_introduction";
const SKYHOP_BROCHURE_URL = "https://skyhopbus.com/other_services/p/digital%20brochure";
const SKYHOP_NEWS_URL = "https://skyhopbus.com/news";
const METRO_URL = "https://www.tokyometro.jp/en/ticket/travel/index.html";

const gygTokyoHopOnHopOff: GygListing = {
  title: "东京随上随下巴士与巴士游",
  what: "GetYourGuide 的东京随上随下巴士分类，SKY HOP BUS 车票与敞篷观光巴士都在同一个列表中",
  url: "https://www.getyourguide.com/tokyo-l193/hop-on-hop-off-tours-tc9/",
};

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const skyhopDay = withKlookLocale(skyhopBusDayTicket, LOCALE, {
  title: "SKY HOP BUS 1 日票／2 日票（Klook）",
  desc: "可乘坐 SKY HOP BUS 全部 3 条线路的敞篷随上随下车票：红线（浅草、晴空塔）、蓝线（东京塔、台场、银座）、绿线（新宿、涩谷），在丸之内三菱大厦售票处或车上兑换",
});
const skyhopOther = withKlookLocale(skyhopHopOnHopOffBus, LOCALE, {
  title: "东京随上随下巴士（SKY HOP BUS）",
  desc: "往返浅草、台场、六本木与涩谷线路的敞篷随上随下车票",
});
const hatoMorning = withKlookLocale(hatoBusMorningTour, LOCALE, {
  title: "哈多巴士英语导览半日游（上午）",
  desc: "哈多巴士英语半日游的上午班次，可选择从东京站或新宿站出发",
});
const hatoAfternoon = withKlookLocale(hatoBusAfternoonTour, LOCALE, {
  title: "哈多巴士英语导览半日游（下午）",
  desc: "从东京站出发，由英语导游带领游览皇居、东京塔与浅草浅草寺的哈多巴士下午行程，约 18:00 回到东京站",
});
const dayBusTour = withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
  title: "东京观光巴士一日游",
  desc: "由导游带领的巴士一日游，游览皇居庭园、浅草与东京晴空塔，提供多语种语音导览",
});
const openTopLoop = withKlookLocale(tokyoOpenTopBusSightseeing, LOCALE, {
  title: "东京敞篷观光巴士（70 分钟）",
  desc: "70 分钟的敞篷观光巴士环线，途经东京站、丸之内、赤坂、明治神宫外苑、六本木、东京塔与银座，提供 6 种语言的录音讲解",
});
const subway = withKlookLocale(tokyoSubwayTicket, LOCALE);
const esim = withKlookLocale(klookEsim, LOCALE);

const TRIP_PREP_CN: Partial<KlookTripPrepItem>[] = [
  {
    label: "东京站、丸之内周边酒店",
    ctaLabel: "在 Klook 查看酒店价格 →",
    why: "哈多巴士英语行程与 SKY HOP BUS 都从东京站丸之内一侧出发，住在这一带，步行就能到达 08:20 的报到地点。",
  },
  {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看东京地铁通票 →",
    why: "巴士行程只占半天，其他日子以及下车后的晚上可以用地铁通票出行。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "离开酒店后，集合地点、SKY HOP BUS 时刻表和扫二维码收听的语音导览都要在手机上查看。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = tokyoBusTourTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_CN[i] ?? {}),
);

/** 表 1：所有巴士选项。第一行是结论。 */
const busRows = [
  {
    name: "结论：想在喜欢的地方下车 → SKY HOP BUS 1 日票；想听英语导游现场讲解 → 哈多巴士 TOKYO MORNING 或 AFTERNOON",
    price: "¥4,800／¥6,300",
    time: "乘车当天全天／约 4 小时",
    route: "3 条线路、19 个站／固定线路：皇居、东京塔、浅草",
    lang: "语音导览 7 种语言／英语导游随车",
    book: "不需要／建议提前预订",
    verdict: true,
  },
  {
    name: "SKY HOP BUS 1 日票（随上随下）",
    price: "¥4,800（儿童 ¥2,400）",
    time: "仅限乘车当天有效，不是 24 小时",
    route: "红线、蓝线、绿线 3 条线路，19 个站，可自由换乘",
    lang: "语音导览：英语、西班牙语、法语、德语、中文、韩语、日语",
    book: "不需要：可在丸之内售票处或车上购票，建议在线购票",
  },
  {
    name: "SKY HOP BUS 2 日票",
    price: "¥7,000（儿童 ¥3,500）",
    time: "连续 2 天，不是 48 小时",
    route: "同样 3 条线路",
    lang: "同样的语音导览",
    book: "不需要；在线购买的车票购买后 3 个月内可使用",
  },
  {
    name: "哈多巴士 TOKYO MORNING（AE301）",
    price: "¥6,300（儿童 ¥4,300）",
    time: "新宿 08:20 或东京站 09:00 出发，约 13:00 回到东京站",
    route: "皇居前广场、东京塔主观景台、浅草寺与仲见世",
    lang: "英语导游随车",
    book: "建议提前预订；有空位才接受现场报名。12 月 1 日至 29 日周二、周五不发团",
  },
  {
    name: "哈多巴士 TOKYO AFTERNOON（AE302）",
    price: "¥6,300（儿童 ¥4,300）",
    time: "东京站 14:00 出发，约 18:00 回到东京站",
    route: "同样三个景点",
    lang: "英语导游随车",
    book: "建议提前预订。12 月 1 日至 29 日周二、周五不发团",
  },
  {
    name: "哈多巴士 PANORAMIC TOKYO（AE308），含午餐一日游",
    price: "¥13,000（儿童 ¥7,500）",
    time: "东京站 08:20 出发，约 18:00 回到东京站",
    route: "明治神宫、皇居前广场、台场、浅草、晴空塔天望甲板",
    lang: "英语导游随车",
    book: "建议提前预订；发团至 2026 年 12 月 28 日，部分日期不发团",
  },
  {
    name: "哈多巴士 DYNAMIC TOKYO（AE305），含午餐与东京湾游船一日游",
    price: "¥15,000（儿童 ¥11,000）",
    time: "新宿 08:00 或东京站 08:40 出发，约 17:20 回到东京站",
    route: "皇居前广场、浅草、抹茶、台场、东京湾游船、东京塔",
    lang: "英语导游随车",
    book: "建议提前预订；2026 年 12 月 16 日前每周一、三、五发团，之后从 2027 年 3 月起发团",
  },
  {
    name: "哈多巴士 TOKYO Panorama Drive（敞篷观光巴士，中途不下车）",
    price: "¥2,200～¥2,400",
    time: "约 1 小时，09:00～16:30 每 30 分钟一班",
    route: "从东京站出发绕行一圈，全程在车上",
    lang: "车上多语种导览系统",
    book: "建议提前预订；运行至 2027 年 3 月 14 日",
  },
  {
    name: "Klook 其他巴士行程：东京观光巴士一日游（皇居庭园、浅草、晴空塔）",
    price: "见商品页面",
    time: "全天",
    route: "商品页面列出的固定线路",
    lang: "英语导游",
    book: "需要，指定日期",
  },
  {
    name: "Klook 其他巴士行程：70 分钟敞篷观光巴士环线",
    price: "见商品页面",
    time: "70 分钟，中途不下车",
    route: "东京站、赤坂、六本木、东京塔、银座",
    lang: "多语种录音讲解",
    book: "需要，指定日期",
  },
];

/** 表 2：SKY HOP BUS 线路（运营公司时刻表，2026 年 6 月 1 日版）。 */
const routeRows = [
  {
    route: "红线：浅草、东京晴空塔（R1～R10）",
    stops: "小传马町、两国（江户东京博物馆）、东京晴空塔站、浅草花川户、浅草田原町、上野站、上野松坂屋、秋叶原（末广町）、新日本桥",
    loop: "1 小时 30 分",
    deps: "每天 12 班：首班 09:15，末班 16:30",
    gap: "25～65 分钟",
    last: "18:00 回到丸之内；浅草花川户末班车 17:08、晴空塔 17:00",
  },
  {
    route: "蓝线：东京塔、台场、筑地、银座（B1～B6）",
    stops: "东京塔、东京王子大饭店（增上寺）、富士电视台（台场，首班与末班不停靠）、东京电讯港站、筑地／银座",
    loop: "1 小时 16 分～1 小时 22 分",
    deps: "每天 8 班：首班 09:15，末班 18:10",
    gap: "35～95 分钟",
    last: "19:26 回到丸之内（天黑后运行的班次）；东京塔末班车 18:30",
  },
  {
    route: "绿线：新宿、涩谷（G1～G6）",
    stops: "新宿御苑前站、新宿站南口、新宿三井大厦（西新宿）、涩谷区政府（前往原宿）、东京塔（7 班中有 4 班）",
    loop: "1 小时 30 分～1 小时 48 分；经东京塔 1 小时 52 分～1 小时 58 分",
    deps: "每天 7 班：首班 09:15，末班 16:45",
    gap: "30 分钟～2 小时 10 分（09:45～11:55 之间没有班次）",
    last: "18:33 回到丸之内；新宿站南口末班车 17:22、涩谷 17:50",
  },
];

/** 表 3：1 日票与 2 日票每圈的花费。 */
const ticketRows = [
  {
    ticket: "结论：一天坐 2 圈以上，或第二天也要坐",
    price: "¥4,800／¥7,000",
    valid: "乘车当天／连续 2 天",
    perLoop: "2 圈＝每圈 ¥2,400；3 圈＝每圈 ¥1,600",
    pays: "2 日票比两张 1 日票便宜 ¥2,600",
    verdict: true,
  },
  {
    ticket: "SKY HOP BUS 1 日票",
    price: "¥4,800（儿童 ¥2,400）",
    valid: "乘车当天，不是 24 小时；最后一班回到丸之内 19:26",
    perLoop: "1 圈 ¥4,800、2 圈 ¥2,400、3 圈 ¥1,600",
    pays: "坐 2 圈时每圈 ¥2,400，等于哈多巴士不下车敞篷观光巴士（¥2,200～¥2,400）的最高价，而且可以中途下车",
  },
  {
    ticket: "SKY HOP BUS 2 日票",
    price: "¥7,000（儿童 ¥3,500）",
    valid: "从第一次乘车起连续 2 天，不是 48 小时",
    perLoop: "每天 ¥3,500；2 天坐 4 圈＝每圈 ¥1,750",
    pays: "比 1 日票贵 ¥2,200；两张 1 日票需要 ¥9,600",
  },
  {
    ticket: "比较基准：哈多巴士 TOKYO Panorama Drive（A1301，敞篷观光巴士）",
    price: "¥2,200～¥2,400（儿童 ¥1,100～¥1,200）",
    valid: "从东京站出发绕行 1 小时，中途不下车",
    perLoop: "一圈 ¥2,200～¥2,400",
    pays: "只想坐一趟经过东京塔、彩虹大桥与银座，这个更便宜",
  },
];

/** 表 4：哈多巴士英语半日游与一日游，以及 12 月至 2 月的发团日。 */
const hatoRows = [
  {
    course: "结论：抵达东京后的第一个上午 → TOKYO MORNING；含午餐的一整天 → PANORAMIC TOKYO",
    length: "约 4 小时／约 9 小时 40 分",
    price: "¥6,300／¥13,000",
    times: "东京站 09:00 → 约 13:00／08:20 → 约 18:00",
    winter: "不发团的日期请查看行程日历",
    verdict: true,
  },
  {
    course: "TOKYO MORNING（AE301），半日游",
    length: "约 4 小时（新宿出发 4 小时 40 分）",
    price: "¥6,300（儿童 ¥4,300）",
    times: "新宿 08:20 或东京站 09:00 → 东京站约 13:00",
    winter: "发团至 12 月 30 日，12 月 1 日至 29 日周二、周五除外；2027 年 1 月 3 日起，1 月 4、7、11、14、19、22、26、28、31 日以及 2 月 1 日至 25 日的周一、周四不发团",
  },
  {
    course: "TOKYO AFTERNOON（AE302），半日游",
    length: "约 4 小时",
    price: "¥6,300（儿童 ¥4,300）",
    times: "东京站 14:00 → 约 18:00",
    winter: "发团日与 TOKYO MORNING 相同",
  },
  {
    course: "PANORAMIC TOKYO（AE308），含午餐一日游",
    length: "约 9 小时 40 分",
    price: "¥13,000（儿童 ¥7,500）",
    times: "东京站 08:20 或新宿 08:50 → 东京站约 18:00",
    winter: "发团至 12 月 28 日；2027 年 1 月 5 日起，1 月 12 日与 31 日不发团",
  },
  {
    course: "DYNAMIC TOKYO（AE305），含午餐与东京湾游船一日游",
    length: "约 8 小时 40 分",
    price: "¥15,000（儿童 ¥11,000）",
    times: "新宿 08:00 或东京站 08:40 → 约 17:20",
    winter: "12 月 16 日前每周一、三、五；下一期从 3 月 2 日起",
  },
  {
    course: "TOKYO Panorama Drive（A1301），敞篷观光巴士，中途不下车",
    length: "约 1 小时",
    price: "¥2,200～¥2,400",
    times: "东京站出发，09:00～16:30 每 30 分钟一班（没有 13:00 班次）",
    winter: "每天运行至 2027 年 3 月 14 日（3 月 7 日除外）；部分日期与时段停运，预订时会显示",
  },
];

/** 表 5：巴士、地铁、导游。 */
const compareRows = [
  {
    way: "由导游带领的巴士游（哈多巴士英语半日游）",
    cost: "半天 ¥6,300",
    freedom: "低：线路与时间固定",
    best: "抵达东京的第一天、还在倒时差、老年人，或想听英语讲解的人",
  },
  {
    way: "随上随下巴士（SKY HOP BUS）",
    cost: "一天 ¥4,800",
    freedom: "中：3 条环线，想在哪里下车都可以",
    best: "想逛多个区域又不想规划换乘的人；天气干爽的日子最合适",
  },
  {
    way: "东京地铁通票",
    cost: "24／48／72 小时 ¥1,000／¥1,500／¥2,000",
    freedom: "高：东京 Metro 与都营地铁全线（不含 JR），按自己的节奏出行",
    best: "第二天以后，或看得懂地铁线路图的人",
  },
  {
    way: "私人导游",
    cost: "由各导游自定，按团计价",
    freedom: "最高：自己决定线路与节奏",
    best: "可以分摊费用、想要定制行程的家庭或团体",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "SKY HOP BUS 1 日票可以用 24 小时吗？",
    a: "不可以。SKY HOP BUS 说明 ¥4,800 的 1 日票只在乘车当天有效，不是 24 小时；¥7,000 的 2 日票从第一次乘车起连续 2 天有效，不是 48 小时。建议上午就开始乘坐。",
  },
  {
    q: "东京观光巴士需要提前预订吗？",
    a: "SKY HOP BUS 不需要：丸之内售票处和车上都有售票，但运营公司建议在线购票，在线购买的车票 3 个月内可以使用。哈多巴士实际上需要：只有还有空位时才接受现场报名，而且 2026 年 12 月的英语半日游周二和周五不发团。",
  },
  {
    q: "东京随上随下巴士每条线路要多久？",
    a: "按 SKY HOP BUS 2026 年 6 月 1 日的时刻表，从丸之内出发绕行一圈，红线（浅草、晴空塔）1 小时 30 分，蓝线（东京塔、台场、银座）1 小时 16 分～1 小时 22 分，绿线（新宿、涩谷）1 小时 30 分到接近 2 小时，经过东京塔的班次更久。首班车 09:15 出发，最后一班回到丸之内的是 19:26 的蓝线。SKY HOP BUS 下雨时会提供雨衣照常运行，大雨或强风时可能停运。",
  },
  {
    q: "儿童可以乘坐东京随上随下巴士吗？",
    a: "可以。未满 6 岁坐在监护人腿上可以免费乘坐 SKY HOP BUS，需要座位的儿童 1 日票 ¥2,400。车上没有厕所，行驶中除了行李舱以外没有放行李的地方。哈多巴士英语半日游 6 至 11 岁儿童票为 ¥4,300。",
  },
  {
    q: "在东京哪里可以买随上随下巴士车票？",
    a: "三个地方：skyhopbus.com 在线购票（在线车票 3 个月内可使用）、东京站旁丸之内三菱大厦的 SKYBUS 售票处，或在 19 个站中任何一站上车时在车上购票。Klook、GetYourGuide 等第三方预订平台也销售同样的 SKY HOP BUS 车票。座位不对号，车满时需要等下一班。",
  },
];

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "东京观光巴士" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoSightseeingBusTourPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            敞篷双层随上随下巴士与哈多巴士的英语导览行程，从价格、时间、线路、语言和购票方式逐项比较，用表格整理线路，并回答冬天是否适合乘坐。
          </p>
          <div className={styles.heroBadges}>
            {[`价格与时刻表确认于 ${CHECKED}`, "运营公司公布的数字", "3 条线路、19 个站"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS 1 日票／2 日票</p>
                <p className={styles.verdictStatValue}>¥4,800／¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS 线路</p>
                <p className={styles.verdictStatValue}>3 条线路、19 个站</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>哈多巴士英语行程</p>
                <p className={styles.verdictStatValue}>¥6,300～¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>出发地</p>
                <p className={styles.verdictStatValue}>东京站丸之内</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>东京观光巴士</strong>中的敞篷双层随上随下巴士 SKY HOP BUS，成人<strong>1 日票 ¥4,800、2 日票 ¥7,000</strong>，
              3 条线路都从东京站旁的丸之内三菱大厦出发：红线（浅草、晴空塔）绕一圈<strong>1 小时 30 分</strong>，蓝线（东京塔、台场、银座）
              <strong>约 1 小时 20 分</strong>，绿线（新宿、涩谷）<strong>1 小时 30 分到接近 2 小时</strong>，首班车 09:15。另一种东京巴士游是
              <strong>哈多巴士（Hato Bus）</strong>：固定线路、英语导游随车，约 4 小时的 TOKYO MORNING 或 AFTERNOON 为<strong>¥6,300</strong>，
              含午餐的一日游为<strong>¥13,000～¥15,000</strong>。以上数字来自两家运营公司官网，确认于 {CHECKED}。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                SKY HOP BUS 1 日票／2 日票 →
              </KlookLink>
              <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                哈多巴士英语半日游 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>东京观光巴士该选哪一种？</h2>
          <p className={styles.bodyText}>
            想自己决定在哪一站下车，选 SKY HOP BUS；想听英语导游现场讲解，选哈多巴士。下表把所有选项的价格、时间、线路、语言以及是否需要提前预订放在一起比较。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "价格（成人）", "所需时间", "线路", "语言", "需要提前预订吗？"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busRows.map((row) => (
                    <tr key={row.name} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lang}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}。资料来源：
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>及其
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>常见问题</a>；哈多巴士
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>TOKYO MORNING</a>、
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>PANORAMIC TOKYO</a>行程页面与
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷观光巴士</a>页面（hatobus.co.jp；英语行程列表在
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>）。两个 Klook 行程按商品页面的说明整理，出行日期的价格请打开商品页面查看。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 车票 →
            </KlookLink>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              东京观光巴士一日游 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            其他日子：
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              东京地铁通票（24／48／72 小时）→
            </KlookLink>
            、
            <KlookLink href={esim.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              查地图和听语音导览用的日本 eSIM →
            </KlookLink>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>东京随上随下观光巴士多少钱？</h2>
          <p className={styles.bodyText}>
            <strong>1 日票 ¥4,800</strong>（儿童 ¥2,400）、<strong>2 日票 ¥7,000</strong>（儿童 ¥3,500），两种都可以乘坐 SKY HOP BUS 全部
            3 条线路。未满 6 岁坐在监护人腿上免费。15 人以上团体，以及持残疾人证者与 1 名陪同者，可享九折。
          </p>
          <p className={styles.bodyText}>
            1 日票有效至乘车当天结束，<strong>不是 24 小时</strong>，所以建议上午就开始乘坐；2 日票可连续使用 2 天，¥7,000 相当于每天 ¥3,500。
            座位不对号，车满时需要等下一班。车上没有厕所（每站停留 5～45 分钟），行驶中行李只能放在行李舱。只逛一个区域的话，坐地铁更便宜。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            1 日票还是 2 日票：坐几圈才划算？
          </h3>
          <p className={styles.bodyText}>
            一天坐两圈。坐两圈时 1 日票每圈 ¥2,400，等于哈多巴士敞篷观光巴士不下车绕行 1 小时的最高价；坐三圈则每圈 ¥1,600。2 日票比 1 日票贵
            ¥2,200，比两张 1 日票便宜 ¥2,600，确定第二天也会坐再买。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["车票", "价格（成人）", "有效期", "每圈花费", "什么情况下划算"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.perLoop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}。资料来源：
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>、
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>常见问题</a>与
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>电子手册（2026 年 6 月 1 日版）</a>；哈多巴士
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷观光巴士</a>。每圈花费为车票价格除以乘坐圈数。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 1 日票／2 日票 →
            </KlookLink>
            <KlookLink href={skyhopOther.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              其他 SKY HOP BUS 商品 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>线路</span>
          <h2 className={styles.sectionTitle}>东京随上随下巴士每条线路要多久？</h2>
          <p className={styles.bodyText}>
            按 SKY HOP BUS 官方时刻表，绕一圈<strong>红线</strong>（浅草、晴空塔、上野、秋叶原）1 小时 30 分，<strong>蓝线</strong>（东京塔、台场、银座）
            1 小时 16 分～1 小时 22 分，<strong>绿线</strong>（新宿、涩谷）1 小时 30 分到接近 2 小时。三条线路的首班车都在 09:15 从丸之内三菱大厦出发；
            红线每天 12 班、蓝线 8 班、绿线 7 班，所以班次间隔从 25 分钟到 2 小时以上不等。一张车票可以乘坐三条线路，在丸之内换乘。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["线路", "丸之内之后的主要站点", "绕一圈", "丸之内发车", "班次间隔", "末班车"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 600 }}>
                    <td className={styles.tdProvider}>
                      结论：一天坐完三条 → 红线 09:15、蓝线 11:20、绿线 13:40（全程不下车），或选两条线路并中途下车
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>共 19 个站；三条线路都在丸之内发车和回站</td>
                    <td style={{ fontSize: "0.85rem" }}>约 1 小时 16 分～2 小时</td>
                    <td style={{ fontSize: "0.85rem" }}>每天 27 班，09:15～18:10</td>
                    <td style={{ fontSize: "0.85rem" }}>25 分钟～2 小时 10 分</td>
                    <td style={{ fontSize: "0.85rem" }}>最后一班 19:26 回到丸之内（蓝线）</td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.loop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.deps}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.gap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}。时间来自 SKY HOP BUS
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>电子手册（2026 年 6 月 1 日版）</a>的时刻表，站点来自
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>。绕一圈的时间是时刻表上从发车到回站的时间，会因交通、满员和绕行而变化；绕行信息发布在 SKY HOP BUS 的
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>最新消息</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              SKY HOP BUS 1 日票／2 日票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} label="GetYourGuide 上的东京巴士游 →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            比起看时刻表，更想要导游带？
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              东京观光巴士一日游（皇居庭园、浅草、晴空塔）→
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            巴士车票不含观景台门票：晴空塔、东京塔和 SHIBUYA SKY 的费用整理在
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks" style={textLink}>东京观景台比较</Link>，晴空塔单独的票价见
            <Link href="/zh-cn/guides/attractions/tokyo-skytree-tickets" style={textLink}>东京晴空塔门票</Link>。下雨时想在台场站附近待一小时，可以参考
            <Link href="/zh-cn/guides/attractions/tokyo-joypolis-tickets" style={textLink}>东京JOYPOLIS门票</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>哈多巴士</span>
          <h2 className={styles.sectionTitle}>哈多巴士（Hato Bus）和 SKY HOP BUS 哪个更好？</h2>
          <p className={styles.bodyText}>
            抵达东京后的第一个半天想有英语导游讲解，选哈多巴士（¥6,300，约 4 小时，含东京塔主观景台门票）；想用一整天按自己的节奏游览，选 SKY HOP BUS
            （¥4,800，3 条线路，录音讲解）。哈多巴士是有车顶的巴士、走固定线路；SKY HOP BUS 是可以下车再上车的敞篷双层巴士。
          </p>
          <p className={styles.bodyText}>
            哈多巴士的英语行程：<strong>TOKYO MORNING（AE301）</strong>08:20 从新宿站东口或 09:00 从东京站丸之内南口出发，约 13:00 回到东京站；
            <strong>TOKYO AFTERNOON（AE302）</strong>14:00 从东京站出发，约 18:00 回来。两者都会停留皇居前广场（40 分钟）、东京塔主观景台（40 分钟）以及浅草寺和仲见世（60 分钟）。
            一日游 <strong>PANORAMIC TOKYO</strong>（¥13,000，含明治神宫、台场与晴空塔天望甲板）和 <strong>DYNAMIC TOKYO</strong>（¥15,000，含东京湾游船）都包含午餐。
            2026 年 12 月半日游周二和周五不发团，2027 年的行程价格仍为 ¥6,300。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            哈多巴士半日游与一日游：价格和时间对照
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["哈多巴士行程（英语）", "所需时间", "价格（成人）", "出发 → 返回", "12 月至 2 月"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hatoRows.map((row) => (
                    <tr key={row.course} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.course}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.times}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText}>
            <strong>预订前请注意：</strong>Klook 的哈多巴士商品页面写明迟到和未到场不予退款。东京站很大，请预留时间找丸之内南口。
          </p>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}，依据哈多巴士行程页面（
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>、
            <a href={HATO_AE302_URL} target="_blank" rel="noopener" style={textLink}>AE302</a>、
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>、
            <a href={HATO_AE305_URL} target="_blank" rel="noopener" style={textLink}>AE305</a>，2027 年的
            <a href={HATO_AE301_2027_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>与
            <a href={HATO_AE308_2027_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>，以及
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>敞篷观光巴士</a>）。所需时间为东京站出发至预定返回的时间。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
            <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士下午行程 →
            </KlookLink>
            <KlookLink href={openTopLoop.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              70 分钟敞篷观光巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>冬天坐东京随上随下巴士值得吗？</h2>
          <p className={styles.bodyText}>
            天气干爽晴朗、穿好防风衣物坐上层开放座位的话，值得；又冷又下雨的日子，改坐有车顶的哈多巴士。SKY HOP BUS 提醒乘客冬季需要穿保暖衣物，1 月至 3 月可能下雪。
          </p>
          <p className={styles.bodyText}>
            <strong>12 月至 2 月运行吗？</strong>运行。SKY HOP BUS 没有公布冬季时刻表或冬季停运日：2026 年 6 月 1 日版手册的时刻表就是当前时刻表，最新消息只列出临时绕行（例如 2026 年 1 月 17、18、29、30 日的红线），
            只有大雨、强风或日本气象厅发布警报时才停运。冬天蓝线 18:10 的班次（19:26 回到丸之内）会在天黑后经过东京塔和彩虹大桥。哈多巴士则会调整：英语半日游 12 月 29 日前周二和周五不发团、12 月 30 日后停团，
            2027 年 1 月 3 日恢复（部分日期不发团），2 月 1 日至 25 日周一和周四不发团；日期见上方哈多巴士表格。
          </p>
          <p className={styles.bodyText}>
            SKY HOP BUS 大多是全开放式车顶。部分为半开放式，上层前排座位有车顶和暖气；玻璃车顶的 Crystal 巴士有空调，但运营公司每天安排不同车辆，无法指定。下雨时提供雨衣照常运行，遇到打雷或突然的大雨可能暂停。
            未满 6 岁坐在腿上免费；冬天带小孩出行，可以参考
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>东京亲子行程（英文）</Link>
            ；12 月晚上的灯饰巴士游，见
            <Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en" style={linkStyle}>东京灯饰巴士游（英文）</Link>。
          </p>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}。
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>SKY HOP BUS 常见问题</a>（天气）、
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>手册</a>、
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>最新消息</a>与
            <a href={SKYHOP_BUSES_URL} target="_blank" rel="noopener" style={textLink}>车辆介绍</a>。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅行一起预订"
          heading="坐东京观光巴士时可以一起预订的项目"
          intro="出发地附近的住宿、其他日子用的通票，以及上网。Klook 价格随日期变化，请打开商品页面查看你出行日期的价格。"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>东京随上随下巴士车票在哪里买？</h2>
          <p className={styles.bodyText}>
            可以在 skyhopbus.com 在线购票、在丸之内三菱大厦的 SKYBUS 售票处购买，或在 19 个站中任何一站上车时在车上购买。SKY HOP BUS 建议在线购票，在线车票购买后
            3 个月内任何一天都能使用；Klook 和 GetYourGuide 也销售同样的车票。
          </p>
          <p className={styles.bodyText}>
            买了票并不代表有座位：先到先上，车满就要等下一班，蓝线最多可能等 1 小时 35 分，绿线上午较晚的时段要等 2 小时以上。哈多巴士则相反：有空位才接受现场报名，
            请在 hatobus.com（英语）或 Klook 选好日期和座位预订。
          </p>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED}。
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>SKY HOP BUS 常见问题</a>、
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>手册时刻表</a>与
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              通过 Klook 购买 SKY HOP BUS →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} />
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              哈多巴士上午行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>上车地点</span>
          <h2 className={styles.sectionTitle}>东京随上随下巴士从哪里出发？</h2>
          <p className={styles.bodyText}>
            从三条线路的第一站<strong>丸之内三菱大厦</strong>（千代田区丸之内 2-5）出发，从东京站丸之内一侧步行约 6 分钟。这里的 SKYBUS 丸之内售票处有售票，
            也可以从其他 18 个站上车、在车上付款。住在新宿或涩谷的话，可以从当地的绿线开始坐。
          </p>
          <p className={styles.bodyText}>
            哈多巴士英语行程从东京站丸之内南口出发（上午行程和一日游也可以从新宿站东口出发），两家运营公司的出发地步行即可到达。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士还是地铁</span>
          <h2 className={styles.sectionTitle}>观光巴士比地铁或私人导游更好吗？</h2>
          <p className={styles.bodyText}>
            只玩一天，通常是；整个行程都靠巴士，则不是。坐巴士可以听到英语讲解，或直接沿现成的环线游览。地铁每天的花费便宜得多、哪里都能去；私人导游兼顾自由和讲解，但每团费用更高。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["游览东京的方式", "费用（成人）", "自由度", "适合谁"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{row.way}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freedom}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            巴士信息最后确认于 {CHECKED}；东京地铁通票价格于 2026 年 11 月 8 日在
            <a href={METRO_URL} target="_blank" rel="noopener" style={textLink}>tokyometro.jp</a>确认。私人导游的价格由各导游自定，这里不列金额。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            常见的安排是第一天坐巴士，其余日子用
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>东京地铁通票</Link>。这几天去哪里，见
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo" style={linkStyle}>东京自由行景点</Link>、
            <Link href="/guides/attractions/tokyo-1-day-itinerary" hrefLang="en" style={linkStyle}>东京一日行程（英文）</Link>与
            <Link href="/guides/attractions/tokyo-2-day-itinerary" hrefLang="en" style={linkStyle}>东京两日行程（英文）</Link>。想在街头近距离看皇居、赤坂和涩谷，
            <Link href="/guides/attractions/tokyo-bike-tour" hrefLang="en" style={linkStyle}>东京骑行游（英文）</Link>3 小时就能游览；有驾照的话，
            <Link href="/zh-cn/guides/attractions/tokyo-go-kart" style={linkStyle}>东京卡丁车</Link>的街头卡丁车需要国际驾照。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              东京地铁通票 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的东京观光巴士"
          intro="随上随下车票、由导游带领的半日游，以及巴士一日游。请打开商品页面查看你出行日期的价格。"
          tours={[skyhopDay, hatoAfternoon, dayBusTour]}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/zh-cn/guides/attractions/tokyo-observation-decks", title: "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔比较" },
            { href: "/guides/attractions/tokyo-1-day-itinerary", title: "东京一日行程（英文）" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "东京两日行程（英文）" },
            { href: "/guides/attractions/tokyo-christmas-itinerary", title: "东京圣诞节行程（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/guides/attractions/tokyo-bike-tour", title: "东京骑行游（2026）：电动自行车、夜骑与骑行规则（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域推荐（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>自己选站下车，或由导游带着讲解</h2>
            <p className={styles.ctaBannerDesc}>
              SKY HOP BUS 一天 ¥4,800，可以乘坐 3 条线路；哈多巴士英语半日游 ¥6,300，从东京站出发。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 SKY HOP BUS →
              </KlookLink>
              <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看哈多巴士行程 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
