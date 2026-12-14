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
import {
  fujiDayTour,
  naritaBusSubwayCombo,
  shinjukuNightFoodWalkingTour,
  subwayCityViewCombo,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  tokyoSubwayTicketSameDayPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/attractions/tokyo-subway-ticket, as of 2026-12-02 (task
// jtk-20261202-TR02). Same sections, tables, FAQ and Klook CTAs as the English page, in the same
// order. Every price, fare, date and source is the English page's (tokyometro.jp travel / 1day /
// regular / age pages, the 30 January 2026 price notice, the sales-location PDF, JR East's
// TOKYO Wide Pass page); nothing added and no first-hand claims.
// Title term: 东京地铁通票 — the Simplified results for the pass (pelago.com/zh, the site's own
// zh-cn related links) write it this way, next to the Latin "Tokyo Subway Ticket" that Tokyo
// Metro's Simplified Chinese page uses; "72小时" is in the title.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-subway-ticket";
const TITLE = "东京地铁通票 2026：24/48/72小时价格 ¥1,000起";
const DESC =
  "东京地铁通票 24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000（儿童半价）。乘几次才划算、购票渠道，以及不能乘坐 JR。";

const CHECKED = dateLabel("2026-12-09", LOCALE);
const LAST_CHECKED = "2026-12-09";
const PRICE_CHANGE = dateLabel("2026-03-14", LOCALE);
const OFFICIAL = "https://www.tokyometro.jp/en/ticket/travel/index.html";
const OFFICIAL_1DAY = "https://www.tokyometro.jp/en/ticket/1day/index.html";
const OFFICIAL_FARES = "https://www.tokyometro.jp/en/ticket/regular/index.html";
const PRICE_NOTICE = "https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf";
const SALES_LIST = "https://www.tokyometro.jp/ticket/value/travel/pdf/info_ticket_en.pdf";
const JR_WIDE = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";

const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const h3Style = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { pass: "24 小时券", adult: "¥1,000", child: "¥500", perDay: "每天 ¥1,000", before: "¥800" },
  { pass: "48 小时券", adult: "¥1,500", child: "¥750", perDay: "每天 ¥750", before: "¥1,200" },
  { pass: "72 小时券", adult: "¥2,000", child: "¥1,000", perDay: "每天 ¥667", before: "¥1,500" },
];

const perDayRows = [
  { rides: "2 次", short: "¥356", mid: "¥418", long: "¥504", verdict: "按次付费" },
  { rides: "3 次", short: "¥534", mid: "¥627", long: "¥756", verdict: "只有 12 公里以上的区间，72 小时券更便宜（¥756 对 ¥667）" },
  { rides: "4 次", short: "¥712", mid: "¥836", long: "¥1,008", verdict: "72 小时券更便宜；24 小时券只有 12 公里以上的区间才划算" },
  { rides: "5 次", short: "¥890", mid: "¥1,045", long: "¥1,260", verdict: "72 小时券更便宜；24 小时券从 7–11 公里区间起划算" },
  { rides: "6 次", short: "¥1,068", mid: "¥1,254", long: "¥1,512", verdict: "三种票券都更便宜" },
];

const tripLengthRows = [
  { days: "2 天", pass: "48 小时券（¥1,500）", why: "两天的地铁行程均在连续 48 小时的有效期内", href: "/guides/attractions/tokyo-2-day-itinerary", label: "东京 2 天行程（英文）" },
  { days: "3 天", pass: "72 小时券（¥2,000）", why: "每天约 ¥667，市区游览 3 天的基本选择", href: "/guides/attractions/tokyo-3-day-itinerary", label: "东京 3 天行程（英文）" },
  { days: "4 天", pass: "72 小时券（¥2,000）", why: "第 1 天开始使用，可用到第 4 天的同一时间", href: "/guides/attractions/tokyo-4-day-itinerary", label: "东京 4 天行程（英文）" },
  { days: "5 天", pass: "72 小时券 + IC 卡", why: "市区游览的 3 天用通票，近郊游的日子用 IC 卡", href: "/guides/attractions/tokyo-5-day-itinerary", label: "东京 5 天行程（英文）" },
  { days: "7 天", pass: "地铁乘得多的日子用 24 小时券 + IC 卡", why: "市区游览的行程之间穿插了近郊游，而 72 小时券在这段时间里仍持续计时", href: "/guides/attractions/tokyo-7-day-itinerary", label: "东京 7 天行程（英文）" },
];

const salesRows = [
  { where: "成田机场", detail: "第 1 航站楼 1 层到达大厅；第 2 航站楼 1 层到达大厅（A、B 区）" },
  { where: "羽田机场", detail: "第 3 航站楼 2 层：京急旅游服务中心、东京旅游服务中心羽田机场" },
  { where: "东京Metro 车站", detail: "上野、银座、新宿、东京、表参道、池袋、饭田桥、高田马场、大手町等站的定期券售票处与旅游服务中心" },
  { where: "Bic Camera／Sofmap", detail: "Bic Camera 12 家门店（池袋、有乐町、新宿、涩谷、AKIBA、晴空塔城等）与秋叶原的 3 家 Sofmap" },
  { where: "酒店与旅游服务中心", detail: "东京酒店名单，以及新宿、涩谷、浅草、银座、池袋的旅游服务中心" },
  { where: "线上", detail: "东京Metro 官方页面（实体票或二维码版），或 Klook" },
];

const compareRows = [
  {
    name: "东京地铁通票（Tokyo Subway Ticket）",
    price: "¥1,000／¥1,500／¥2,000（24／48／72 小时）",
    lines: "东京Metro 9 条线路 + 都营地铁 4 条线路全线",
    validity: "首次使用起 24、48 或 72 小时",
    who: "外国游客；居住在东京及周边 7 县以外地区的日本居民",
    where: "成田／羽田售票柜台、东京Metro 车站、Bic Camera；线上（官方或 Klook）",
  },
  {
    name: "东京Metro 24 小时车票",
    price: "¥700（儿童 ¥350）",
    lines: "仅限东京Metro，不含大江户线、浅草线、三田线、新宿线",
    validity: "首次使用起 24 小时",
    who: "任何人",
    where: "东京Metro 各站售票机（当日票）；网上商店（预购）",
  },
  {
    name: "东京Metro 与都营地铁共通一日券",
    price: "¥1,100（儿童 ¥550）",
    lines: "东京Metro 与都营地铁全线",
    validity: "一天（当日票：购票当天）",
    who: "任何人",
    where: "东京Metro 与都营地铁各站售票机",
  },
  {
    name: "Suica／PASMO，每次乘车付费",
    price: "东京Metro 每次 ¥178–¥324（成人 IC 卡）",
    lines: "东京Metro、都营、JR（山手线）与公交车",
    validity: "无固定使用时段，每次乘车按实际车费扣款",
    who: "任何人",
    where: "请看 IC 卡攻略",
  },
  {
    name: "JR 东京广域周游券",
    price: "¥16,000（儿童 ¥8,000）",
    lines: "JR 东日本线路（含山手线）与指定的合作线路；不含东京Metro 与都营",
    validity: "连续 3 天",
    who: "以 JR 东日本周游券页面的规定为准",
    where: "JR 东日本或 Klook",
  },
];

const breakEvenRows = [
  { pass: "24 小时券（¥1,000）", short: "6 次", mid: "5 次", perDay: "24 小时内 5–6 次" },
  { pass: "48 小时券（¥1,500）", short: "9 次", mid: "8 次", perDay: "每天约 4–5 次" },
  { pass: "72 小时券（¥2,000）", short: "12 次", mid: "10 次", perDay: "每天约 3–4 次" },
];

const fareRows = [
  { band: "1–6 公里", ic: "¥178", paper: "¥180", child: "¥89" },
  { band: "7–11 公里", ic: "¥209", paper: "¥210", child: "¥104" },
  { band: "12–19 公里", ic: "¥252", paper: "¥260", child: "¥126" },
  { band: "20–27 公里", ic: "¥293", paper: "¥300", child: "¥146" },
  { band: "28–40 公里", ic: "¥324", paper: "¥330", child: "¥162" },
];

const ageRows = [
  { band: "成人", ages: "12 岁以上", fare: "成人票价" },
  { band: "儿童", ages: "6–11 岁", fare: "儿童票价（半价）" },
  { band: "幼儿", ages: "1–6 岁、尚未上小学", fare: "每位成人或儿童最多可免费携带 2 名幼儿乘车；第 3 名幼儿起按儿童票价收费" },
  { band: "婴儿", ages: "未满 1 岁", fare: "免费" },
];

const whoFor = [
  {
    title: "这种情况买 72 小时券",
    desc: "如果你在东京市中心有 3 天都会频繁乘地铁，就买 72 小时券。¥2,000 折合每天约 ¥667，乘 4 次东京Metro 的短程区间就超过这个金额。按正常的游览安排出行即可划算，无需刻意增加行程。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "这种情况不必买",
    desc: "如果行程沿着 JR 山手线安排，就不必买。这张通票只能乘坐东京Metro 与都营地铁，不含 JR，而涩谷、新宿、品川、上野都是山手线车站。使用按次扣费的 IC 卡即可乘坐 JR 和地铁，也无需计算购买通票是否划算。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    ),
  },
  {
    title: "24 小时券是否划算取决于乘车次数",
    desc: "¥1,000 的 24 小时券，要在 24 小时内乘 5 次 7–11 公里的区间，或乘 6 次最短区间才划算。除非你有意横穿整个市区，否则一天很难乘这么多次。购买前请先确认路线。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "计算乘地铁的次数，而不是天数",
    desc: "有效期从首次使用起按小时计算，不按自然日计算，所以 15:00 首次进站的 24 小时券可用到第二天 15:00。抵达当天的下午和第二天上午，可以纳入同一个 24 小时有效期内。计算这段时间内乘东京Metro 与都营的次数：每次 ¥178–¥324，乘 5–6 次起 ¥1,000 的票券就划算。",
  },
  {
    title: "确认路线是否真的是地铁",
    desc: "这张通票不能乘坐包括山手线在内的 JR 与私铁。浅草、押上、银座、六本木、表参道、筑地都是地铁站；涩谷、新宿、上野、秋叶原虽然也能乘地铁到达，但同时是山手线车站，你最后可能还是乘 JR。",
  },
  {
    title: "出发前在网上购买",
    desc: "东京Metro 官方页面可以在线购买实体票，或发送到手机的二维码版。Klook 同样销售这款通票，并支持通过中文界面完成付款；所选日期的商品页面会写明是用二维码乘车，还是要领取车票，以及在哪里领取。",
  },
  {
    title: "仍然准备一张 IC 卡",
    desc: "即使有通票，乘 JR、公交车或在便利店付款时仍需要 Suica 或 PASMO。在东京，没有人仅凭地铁通票出行，同时携带通票和 IC 卡是常见做法。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年东京地铁通票多少钱？",
    a: `成人 24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000；6–11 岁儿童为 ¥500、¥750、¥1,000。东京Metro 与都营地铁于 2026 年 3 月 14 日将价格从 ¥800、¥1,200、¥1,500 调整为现价，所以写着 ¥800 的旧攻略已经过时。${CHECKED}在 tokyometro.jp 核实。`,
  },
  {
    q: "东京地铁通票 72 小时券从什么时候开始计算？",
    a: `从首次通过检票闸机时开始计算，不是购买时，也不是零点。72 小时券的有效期自首次进入东京Metro 车站时起计算，所以周一 14:00 首次使用的车票可用到周四 14:00；24 小时券与 48 小时券也一样。例外是只卖给 smartEX 与 Express 预约服务用户、载入 PASMO 的 IC 版，从购买时开始计算。${CHECKED}在 tokyometro.jp 核实。`,
  },
  {
    q: "东京地铁通票儿童票多少钱？",
    a: `成人的半价：6–11 岁（12 岁但仍在读小学也算儿童）24 小时 ¥500、48 小时 ¥750、72 小时 ¥1,000。对于尚未上小学的 1–6 岁幼儿，每位付费乘客最多可免费携带 2 名；未满 1 岁的婴儿可免费乘车。${CHECKED}在 tokyometro.jp 核实。`,
  },
  {
    q: "东京地铁通票可以乘坐 JR 吗？",
    a: "不能。通票仅适用于东京Metro 和都营地铁全线，因此 JR（包括山手线与成田特快 N'EX）、私铁与公交车都要另外付费。这些区间请用 Suica 或 PASMO 付款；如果要从东京乘 JR 去近郊游，JR 东日本另有 JR 东京广域周游券，连续 3 天 ¥16,000。",
  },
  {
    q: "可以在成田机场或羽田机场买东京地铁通票吗？",
    a: `可以。东京Metro 的销售地点清单列出了成田机场第 1、第 2 航站楼 1 层到达大厅，以及羽田机场第 3 航站楼 2 层的京急旅游服务中心与东京旅游服务中心；在日本购买时会查验护照。从机场前往市区的列车和巴士不在通票适用范围内，因此另有搭配 Skyliner 或利木津巴士的套票可供购买。${CHECKED}核实。`,
  },
];

const moreQuestions = [
  {
    q: "东京地铁乘一次多少钱？",
    a: `东京Metro 成人单程按距离计算，使用 Suica 或 PASMO 等 IC 卡为 ¥178–¥324，纸质车票为 ¥180–¥330，儿童约半价。在东京市中心短途乘坐地铁，大多属于前两个票价区间：¥178 或 ¥209。都营地铁另行定价。依据东京Metro 票价表，${CHECKED}核实。`,
  },
  {
    q: "买实体车票还是二维码版？",
    a: "东京Metro 官网两种都有销售：实体版东京地铁通票，以及购买多张时可分发到多部手机的二维码版。自 2026 年 3 月 25 日起，持二维码版通票可直接扫码进入东京Metro 和都营地铁车站，购票和乘车都在同一部手机上完成。两者的有效期和价格相同。",
  },
  {
    q: "东京地铁通票可以去东京晴空塔吗？",
    a: "可以。晴空塔就在押上站上方，东京Metro 半藏门线和都营浅草线均经过押上站，所以这段路程在通票范围内。浅草站与押上站同在浅草线上，相隔两站，浅草寺和东京晴空塔非常适合安排在使用通票的同一天游览。",
  },
  {
    q: "有更便宜的东京地铁通票吗？",
    a: `东京Metro 24 小时车票更便宜，成人 ¥700（儿童 ¥350），但只能乘坐东京Metro 的 9 条线路，不能乘坐都营的 4 条线路；大江户线、浅草线、新宿线都属于都营。东京Metro 与都营地铁共通一日券为 ¥1,100（2026 年 3 月 14 日前为 ¥900），有效期按自然日计算，而不是连续 24 小时，所以符合购买条件的游客选 ¥1,000 的东京地铁通票更划算。价格依据 tokyometro.jp，${CHECKED}核实。`,
  },
  {
    q: "东京地铁通票可以乘坐都营大江户线和浅草线吗？",
    a: "可以。官方页面写明可乘坐东京Metro 与都营地铁全线，而大江户线、浅草线、三田线、新宿线就是都营的 4 条线路。这也是与只能在东京Metro 线网使用的东京Metro 24 小时车票最大的区别。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(tokyoSubwayTicketSameDayPrep[0], LOCALE, {
    label: "东京观光巴士一日游",
    ctaLabel: "查看东京一日游 →",
    why: "由导游带你游览皇居外苑、浅草和东京晴空塔，适合不想自行规划地铁换乘路线的游客。该行程需按指定日期预订，请在启用通票前确认游览日期。",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[1], LOCALE, {
    label: "京成 Skyliner 车票",
    ctaLabel: "查看 Skyliner 车票 →",
    why: "通票不适用于机场列车。Skyliner 从成田机场开往上野，你可以在上野换乘银座线或日比谷线，首次使用通票。",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[2], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "二维码版东京地铁通票保存在手机中，因此从机场抵达大厅开始就需要能上网，而不能等到抵达酒店后再连接 Wi-Fi。",
  }),
];

const sameTripTours = [
  withKlookLocale(fujiDayTour, LOCALE, {
    title: "东京出发富士山一日游",
    desc: "乘巴士前往富士山五合目、河口湖与忍野八海，当天晚上回到东京",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, LOCALE, {
    title: "新宿夜间美食导览：回忆横丁、歌舞伎町与黄金街",
    desc: "入夜后走访回忆横丁、歌舞伎町与黄金街的 3 小时拼团步行导览，在 3 家当地餐馆品尝美食，并在黄金街居酒屋喝一杯",
  }),
];

const bundleTours = [
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "东京地铁 24 小时券 + TOKYO CITY VIEW 门票",
    desc: "24 小时地铁通票与六本木新城观景台门票的套票",
  }),
  withKlookLocale(naritaBusSubwayCombo, LOCALE, {
    title: "成田机场巴士 + 箱根周游券或东京地铁 24 小时券",
    desc: "机场利木津巴士车票与地铁通票或箱根周游券组合销售",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "东京观光巴士一日游",
    desc: "配有多语种语音讲解，游览皇居外苑、浅草与东京晴空塔的导览行程",
  }),
];

/** Same three cards as the English page's tokyoSubwayTicketSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrep[0], kind: "一日游" },
  {
    label: sameTripTours[0].title,
    kind: "近郊一日游",
    why: sameTripTours[0].desc,
    ctaLabel: "查看富士山一日游 →",
    url: sameTripTours[0].url,
  },
  {
    label: sameTripTours[1].title,
    kind: "夜间导览",
    why: sameTripTours[1].desc,
    ctaLabel: "查看新宿夜间导览 →",
    url: sameTripTours[1].url,
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京地铁通票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function ZhCnTokyoSubwayTicketPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle} style={{ fontWeight: 600 }}>2026 年 3 月 14 日起的价格、是否划算、乘几次才划算，以及与 Suica、JR 东京广域周游券的比较</p>
          <p className={styles.heroSubtitle}>
            从首次进站起 24、48 或 72 小时内，可无限次乘坐东京Metro 与都营地铁全线；2026 年 3 月涨价后，成人票价为
            ¥1,000、¥1,500 或 ¥2,000。在成田机场、羽田机场还是 Bic Camera 购买更合适，以及东京 2、3、4、5、7 天的行程该选择哪种通票。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方价格", "计算乘几次才划算"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            东京地铁通票（Tokyo Subway Ticket）是东京Metro 与都营地铁面向游客销售的地铁通票，自 2026 年 3 月 14 日起成人{" "}
            <strong>24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000</strong>（儿童 ¥500／¥750／¥1,000），涨价前为
            ¥800、¥1,200、¥1,500。72 小时券每天约 ¥667，如果每次乘坐 12 公里以上的路段（IC 卡每次 ¥252），
            <strong>每天乘坐 3 次</strong>就划算；如果乘坐短途路段（每次 ¥178），则需要 4 次。可乘坐东京Metro 9 条线路与都营地铁 4
            条线路全线，但不能乘坐 JR、私铁与公交车。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近核实日期：{LAST_CHECKED}，依据
            <a href={OFFICIAL} target="_blank" rel="noopener">东京Metro Tokyo Subway Ticket 官方页面</a>、
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026 年 1 月 30 日东京Metro 和都营地铁的票价调整公告</a>和
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">东京Metro 票价表</a>。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            在 Klook 查看东京地铁通票可预订日期 →
          </KlookLink>
        </section>

        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>24 小时</p>
                <p className={styles.verdictStatValue}>成人 ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>72 小时</p>
                <p className={styles.verdictStatValue}>成人 ¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>是否划算</p>
                <p className={styles.verdictStatValue}>72 小时券每天 3–4 次</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>能乘 JR 吗？</p>
                <p className={styles.verdictStatValue}>不能</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>要点：</strong>¥2,000 的 72 小时券每天约 ¥667，每天乘坐 4 次东京Metro 短途路段，车费就会超过这一金额，因此通常都很划算。¥1,000 的
              24 小时券需要在有效期内乘坐 5–6 次才划算，这对大多数游客来说意味着当天行程会比较紧凑。有效期自首次使用时开始计算，而非购票时。两者都不含
              JR，所以不能乘山手线。价格与车费于{CHECKED}核实。
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看东京地铁通票 →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <KlookSameDayCards heading="东京行程可一起预订的项目" cards={sameDayCards} />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>东京地铁通票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人 24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000，儿童半价。通票适用于
            <strong>东京Metro 与都营地铁全线</strong>；两者由不同的运营机构管理、分别收费，所以这一点很重要。
          </p>
          <Table head={["票券", "成人", "儿童", "日均费用", `${PRICE_CHANGE}前`, "线路", "购票渠道"]}>
            <tr>
              <td colSpan={7} style={{ fontSize: "0.9rem" }}>
                <strong>如果不确定该选哪种通票，就选择 72 小时券：</strong>¥2,000 每天约 ¥667，每天乘 4 次东京Metro 短程区间就超过这个金额。24
                小时券只有一天乘 5–6 次才划算。
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td style={{ fontSize: "0.88rem" }}>东京Metro + 都营地铁全线（不含 JR）</td>
                <td style={{ fontSize: "0.88rem" }}>成田／羽田售票柜台、东京Metro 车站、Bic Camera；线上（官方或 Klook）</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。成人与儿童价格依据
            <a href={OFFICIAL} target="_blank" rel="noopener">东京Metro Tokyo Subway Ticket 官方页面</a>；3 月 14 日调价前的价格依据
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026 年 1 月 30 日东京Metro 与都营公告</a>
            ，新价格自 2026 年 3 月 14 日起实行。日均费用为本站按天数计算所得，并非官方公布的金额。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            在 Klook 查看所选日期的东京地铁通票价格 →
          </KlookLink>

          <h3 style={h3Style}>儿童票多少钱？几岁算儿童？</h3>
          <Table head={["票价类别", "年龄", "票价"]}>
            {ageRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ages}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            年龄划分依据东京Metro 的按年龄票价页面，{CHECKED}核实。6 岁但尚未上小学，仍算幼儿。
          </p>
        </section>

        {/* 72-hour */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>72 小时</span>
          <h2 className={styles.sectionTitle}>东京地铁通票 72 小时券多少钱？</h2>
          <p className={styles.bodyText}>
            <strong>成人 ¥2,000、儿童 ¥1,000</strong>，2026 年 3 月 14 日前为 ¥1,500 和 ¥750。分摊到 3 天每天约 ¥667；相比每张 ¥1,000 的
            24 小时券，72 小时券的日均费用在三种通票中最低。
          </p>
          <p className={styles.bodyText}>
            72 小时从首次通过检票闸机起计算，不是从购买起，所以周一 14:00 首次使用的车票可用到周四 14:00。东京Metro 日文页面写明，可购买的通票数量不得超过停留天数，在日本购买时会查验护照。价格依据
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 官方页面</a>，{CHECKED}核实。
          </p>
        </section>

        {/* 24-hour destinations (C01, 9 Dec 2026), same table as the English page */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>24 小时</span>
          <h2 className={styles.sectionTitle}>东京地铁通票 24 小时能去哪些地方？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            浅草、晴空塔、上野、秋叶原、银座、筑地、六本木、涩谷、原宿、新宿等东京热门景点，几乎都在东京 Metro 或都营地铁站附近。一张 24 小时券（¥1,000）足够走完东线（浅草 → 晴空塔 → 上野 → 秋叶原）或西线（明治神宫 → 涩谷 → 新宿）；去台场的百合海鸥线和 JR 山手线不含在内。
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            要去台场的室内乐园，百合海鸥线车费需另付。距台场海滨公园站 2 分钟的{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-joypolis-tickets">东京JOYPOLIS门票</Link>：入场券 ¥1,700，通票 ¥6,000。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点","车站","线路"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>24 小时内：东线（浅草、晴空塔、上野、秋叶原）或西线（明治神宫、涩谷、新宿），晚上去银座或六本木——全程都是 Metro 和都营地铁。</strong>
                    </td>
                  </tr>
                  {[
                    ["浅草寺（浅草）", "Asakusa", "Tokyo Metro Ginza Line, Toei Asakusa Line"],
                    ["东京晴空塔", "Oshiage", "Tokyo Metro Hanzomon Line, Toei Asakusa Line"],
                    ["上野公园和博物馆", "Ueno", "Tokyo Metro Ginza / Hibiya lines"],
                    ["秋叶原", "Akihabara", "Tokyo Metro Hibiya Line"],
                    ["银座", "Ginza", "Tokyo Metro Ginza / Marunouchi / Hibiya lines"],
                    ["筑地场外市场", "Tsukiji / Tsukijishijo", "Tokyo Metro Hibiya Line / Toei Oedo Line"],
                    ["六本木新城", "Roppongi", "Tokyo Metro Hibiya Line, Toei Oedo Line"],
                    ["明治神宫和原宿", "Meiji-jingumae", "Tokyo Metro Chiyoda / Fukutoshin lines"],
                    ["涩谷十字路口", "Shibuya", "Tokyo Metro Ginza / Hanzomon / Fukutoshin lines"],
                    ["新宿", "Shinjuku / Shinjuku-sanchome", "Tokyo Metro Marunouchi Line, Toei Shinjuku / Oedo lines"],
                  ].map(([sight, station, lines]) => (
                    <tr key={sight}>
                      <td className={styles.tdProvider}>{sight}</td>
                      <td style={{ fontSize: "0.88rem" }}>{station}</td>
                      <td style={{ fontSize: "0.88rem" }}>{lines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后核实：{LAST_CHECKED}。适用线路（东京 Metro 和都营地铁全线）见{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">东京地铁通票官方页面</a>，车站和线路依据东京 Metro 与都营地铁线路图。
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>东京地铁通票划算吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            以地铁为主的行程，72 小时券大多划算；24 小时券只有在当天行程较紧凑、乘车次数较多时才划算。下表计算用 IC 卡单独乘车要乘几次，车费才会超过通票价格。
          </p>
          <Table head={["票券（成人）", "按 ¥178（1–6 公里）计算", "按 ¥209（7–11 公里）计算", "划算所需乘车次数"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            通票价格与东京Metro IC 卡车费于{CHECKED}在 tokyometro.jp 核实。次数为通票价格除以单次车费后向上取整。都营地铁另行定价，此处未采用。
          </p>

          <h3 style={h3Style}>每天乘几次，东京地铁通票才更便宜？</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            较长距离乘车 3 次，短途乘车 4 次。下表把每天的乘车次数乘以各距离区间的成人 IC 卡车费，再与 72 小时券的每天 ¥667、24 小时券的 ¥1,000 比较。
          </p>
          <Table head={["每天乘车次数", "¥178（1–6 公里）", "¥209（7–11 公里）", "¥252（12–19 公里）", "更便宜的选择"]}>
            <tr>
              <td colSpan={5} style={{ fontSize: "0.9rem" }}>
                <strong>72 小时券：每天乘 3 次 12 公里以上，或 4 次短途就划算；24 小时券：4–6 次。</strong>
              </td>
            </tr>
            {perDayRows.map((row) => (
              <tr key={row.rides}>
                <td className={styles.tdProvider}>{row.rides}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.long}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。车费依据东京Metro
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">普通车票票价页面</a>（IC 卡 1–6 公里 ¥178、7–11 公里
            ¥209、12–19 公里 ¥252）；通票价格依据
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 页面</a>。车费总额按乘车次数乘以单次车费计算。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            通过 Klook 购买东京地铁通票 →
          </KlookLink>

          <KlookTripPrep
            label="一起预订"
            heading="和东京地铁通票一起预订"
            headingLevel={3}
            intro="通票仅适用于地铁线路。机场列车、导览一日游，以及二维码版需要的上网服务，都要另外准备；一日游需按指定日期预订，出发前请在各商品页面确认能否预订和取消规定。"
            items={tripPrep}
          />

          <h3 style={h3Style}>不用通票，单次乘车要多少钱？</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            以下是东京Metro 公布的按距离单程车费。IC 卡一栏是 Suica 或 PASMO 扣费的金额，每个区间都比纸质车票便宜一点。
          </p>
          <Table head={["距离", "成人 IC 卡", "成人纸质车票", "儿童 IC 卡"]}>
            {fareRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td className={styles.tdPrice}>{row.ic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.paper}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            在东京市中心乘坐地铁，大多属于前两个票价区间，可以按每次 ¥178–¥209 估算。每天约 ¥667 的 ¥2,000 72 小时券，每天乘 4 次短途就更便宜；每次出门换乘两三次，就很容易达到。更便宜的东京Metro 24 小时车票（¥700）只能乘坐东京Metro 线网，因此只有在当天完全不乘坐都营地铁时，才值得考虑这一选项。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            车费于{CHECKED}依据东京Metro 票价表核实；成人车费含 ¥10 无障碍设施费。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            在 Klook 查看东京地铁通票可预订日期 →
          </KlookLink>
        </section>

        {/* Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>东京地铁通票、Suica、JR 东京广域周游券，该买哪一个？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            在东京市区以地铁出行为主时，选择东京地铁通票：¥2,000 可乘 3 天东京Metro 与都营。每天只乘 2–3 次，或以 JR 山手线为主的日子，Suica 或 PASMO 更划算。¥16,000 的
            <Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR 东京广域周游券
            </Link>
            用途不同，适合乘坐 JR 前往日光、轻井泽等地进行近郊游，完全不能乘坐东京Metro 与都营。
          </p>
          <Table head={["票券", "成人价格", "线路", "有效期", "购买条件", "购票渠道"]}>
            <tr>
              <td colSpan={6} style={{ fontSize: "0.9rem" }}>
                <strong>建议：</strong>2–3 天乘东京Metro + 都营 → 东京地铁通票；只乘东京Metro 的一天 → 东京Metro 24 小时车票；以 JR
                为主或乘车次数少 → Suica／PASMO；3 天内有 2 次以上乘坐 JR 的近郊游 → JR 东京广域周游券。
              </td>
            </tr>
            {compareRows.map((row) => (
              <tr key={row.name}>
                <td className={styles.tdProvider}>{row.name}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lines}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。资料来源（东京Metro）：
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket</a>、
            <a href={OFFICIAL_1DAY} target="_blank" rel="noopener">东京Metro 24 小时车票与共通一日券</a>、
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">单程车费</a>；JR 东日本：
            <a href={JR_WIDE} target="_blank" rel="noopener">JR 东京广域周游券</a>。共通一日券在 2026 年 3 月 13 日前为 ¥900。游客如何使用 Suica 与 PASMO，请看
            <Link href="/zh-cn/guides/transport/ic-cards-japan">日本 IC 卡攻略</Link>；JR 周游券是否划算，请看
            <Link href="/zh-cn/guides/transport/tokyo-wide-pass">JR 东京广域周游券攻略</Link>。
          </p>
        </section>

        {/* Itinerary length */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按行程天数</span>
          <h2 className={styles.sectionTitle}>东京 2、3、4、5、7 天行程，该买哪一种东京地铁通票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            按乘地铁的天数选择，而不是整个旅程的天数：市区 2 天选 48 小时券，3–4 天选 72 小时券；行程加入东京近郊游后，改用 72 小时券加 IC 卡。通票仅适用于地铁线路，即使你离开东京，有效期仍会继续计算。
          </p>
          <Table head={["行程天数", "票券", "原因", "每日行程"]}>
            <tr>
              <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                <strong>基本原则：</strong>2 天 → 48 小时券；3–4 天 → 72 小时券；5 天以上且有近郊游 → 市区游览日用 72 小时券（或
                24 小时券），其他日子用 IC 卡。
              </td>
            </tr>
            {tripLengthRows.map((row) => (
              <tr key={row.days}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                <td style={{ fontSize: "0.88rem" }}>
                  <Link href={row.href}>{row.label}</Link>
                </td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。价格与首次进站起算的规则依据
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 官方页面</a>；每日行程为本站的行程攻略。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <Link href="/guides/attractions/tokyo-2-day-itinerary">东京 2 天行程（英文）</Link>按一张 48 小时券规划，
            <Link href="/guides/attractions/tokyo-3-day-itinerary">东京 3 天行程（英文）</Link>按一张 72 小时券规划。
            <Link href="/guides/attractions/tokyo-4-day-itinerary">东京 4 天行程（英文）</Link>在第 1 天开始 72 小时，用到第 4 天上午；
            <Link href="/guides/attractions/tokyo-5-day-itinerary">东京 5 天行程（英文）</Link>只在市区游览日使用通票；
            <Link href="/guides/attractions/tokyo-7-day-itinerary">东京 7 天行程（英文）</Link>因为近郊游夹在中间，在地铁乘得多的日子使用 24 小时券。
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票渠道</span>
          <h2 className={styles.sectionTitle}>东京地铁通票在哪里买？机场、Bic Camera，还是 Klook 凭证？</h2>
          <p className={styles.bodyText}>
            可以在成田或羽田机场抵达大厅的售票柜台、东京Metro 定期券售票处与旅游服务中心、12 家 Bic Camera 购买，或出发前在网上购买。根据东京Metro 公布的售票点名单，在日本购买时会查验护照；官网提供实体票和可分发至多部手机的二维码版通票。
          </p>
          <Table head={["地点", "东京Metro 清单上的销售点"]}>
            <tr>
              <td colSpan={2} style={{ fontSize: "0.9rem" }}>
                <strong>最简单的方式：</strong>出发前在网上购买，或在成田机场或羽田机场抵达大厅的售票柜台凭护照购买。
              </td>
            </tr>
            {salesRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}，依据东京Metro
            <a href={SALES_LIST} target="_blank" rel="noopener">销售地点清单（PDF）</a>与
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 页面</a>。各柜台的营业时间不同，车站售票柜台的营业时间已列在售票点名单中。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            自 2026 年 3 月 25 日起，持二维码版通票可直接扫码进入东京Metro 和都营地铁车站，购票和乘车都在同一部手机上完成。通过 Klook 购买时，所选日期的商品页面会写明是用二维码乘车，还是要把凭证兑换成车票，以及在哪里兑换。东京Metro 的清单还写明，在 Bic Camera 与 Sofmap 出示东京地铁通票，免税购买家电时，还可享受最高 7% 的额外折扣，部分商品除外。
          </p>
          <p className={styles.bodyText}>
            如果乘飞机抵达东京，通票不适用于从机场前往市区的交通。东京Metro 的机场页面列出了加上这一段的套票：成田出发有京成 Skyliner & Tokyo Subway Ticket 与 Limousine & Subway Pass，羽田出发有 Limousine & Subway Pass。
            <Link href="/guides/transport/tokyo-airport-limousine-bus">东京机场利木津巴士攻略（英文）</Link>整理了套票的巴士部分（各线路票价与时刻），
            <Link href="/guides/transport/skyliner-vs-nex">Skyliner 与 N&apos;EX 比较（英文）</Link>说明哪一种机场列车更适合前往你住宿地点附近的车站，
            <Link href="/zh-cn/guides/transport/tokyo-airport-transfer">成田机场到东京交通</Link>则比较进入市区的各条路线。
          </p>
          <h3 style={h3Style}>谁可以购买东京地铁通票？</h3>
          <p className={styles.bodyText}>
            外国游客，以及居住在东京、神奈川、埼玉、千叶、茨城、栃木、群马、山梨以外地区的日本居民。外国游客在日本购买时，会查验护照以确认是短期停留，请带护照到售票柜台。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            通过 Klook 购买东京地铁通票 →
          </KlookLink>
        </section>

        <KlookTourPicks
          heading="同一趟旅程可一起预订"
          intro="两项热门日期容易售罄的东京行程：一整天的近郊游，以及新宿的夜间美食步行导览。请查看你所选日期的商品页面。"
          tours={sameTripTours}
        />

        <BookingEsimCard lead="用二维码版乘地铁？抵达前先准备好上网服务。" />

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>不包含的线路</span>
          <h2 className={styles.sectionTitle}>东京地铁通票可以乘坐 JR 吗？</h2>
          <p className={styles.bodyText}>
            不能。通票仅适用于东京Metro 和都营地铁，因此乘坐包括山手线在内的 JR 线路及私铁均需另行付费。在东京这一点影响很大：连接涩谷、新宿、品川、东京站和上野的山手线属于 JR，中央线与总武线也是 JR。西武池袋线同样是私铁，如果你已购买
            <Link href="/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets">东京哈利·波特影城门票</Link>
            ，需要特别注意：通票不适用于从池袋前往丰岛园站的西武线，但可用于乘坐从新宿前往丰岛园站的都营大江户线。丰洲也一样：持通票可乘坐有乐町线前往丰洲站，从那里步行 10 分钟到 teamLab Planets，但不能乘坐前往新丰洲的百合海鸥线；步行路线与各日期票价请看
            <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets">teamLab Planets 门票</Link>。
          </p>
          <p className={styles.bodyText}>
            只乘 JR 的区间，请用 Suica 或 PASMO 支付单程车费；该选哪一张，请看
            <Link href="/zh-cn/guides/transport/ic-cards-japan">Suica 与 PASMO 比较</Link>。很多 JR 车站附近都有步行可达的地铁站，付 JR 车费前，先用地图 App 查地铁路线。如果你的行程以山手线而不是地铁为主，
            <Link href="/zh-cn/guides/transport/tokyo-transportation">东京交通攻略</Link>说明了 JR、东京Metro 与都营如何分工。
          </p>
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>有效期</span>
          <h2 className={styles.sectionTitle}>24 小时券是从购买时还是首次使用时开始计算？</h2>
          <p className={styles.bodyText}>
            从首次使用时开始。官方页面从开始乘车的时间起计算 24、48 或 72 小时，而非从购票时起计算，也不是按自然日计算，所以 15:00 首次使用的 24 小时券可用到第二天 15:00。
          </p>
          <p className={styles.bodyText}>
            因此 72 小时券适合 4 天 3 晚的行程：例如抵达后 14:00 第一次乘地铁，就能用到第 4 天 14:00，连最后一天上午也包含在内。
            <Link href="/guides/attractions/tokyo-3-day-itinerary">东京 3 天行程（英文）</Link>示范了市区 3 天怎么安排；如果是
            <Link href="/guides/attractions/tokyo-5-day-itinerary">东京 5 天行程（英文）</Link>，请在乘坐地铁最频繁的 3 天使用通票，其他日子用 IC 卡付费。每天安排哪些景点，请看
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo">东京自由行景点</Link>。
          </p>
        </section>

        {/* Who for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>选哪一种</span>
          <h2 className={styles.sectionTitle}>该买 24、48 还是 72 小时券？</h2>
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

        {/* How to decide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>怎么决定买哪一种票？</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            东京Metro、都营与 JR 如何分工，以及什么情况下 IC 卡比通票划算，请看
            <Link href="/zh-cn/guides/transport/tokyo-transportation">东京交通费用攻略</Link>与
            <Link href="/zh-cn/guides/transport/ic-cards-japan">日本 IC 卡攻略</Link>。如果从成田或羽田入境，
            <Link href="/zh-cn/guides/transport/tokyo-airport-transfer">成田机场到东京交通</Link>攻略整理了从机场前往市区的路线，其中几种交通方式可与这款通票组合购买。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        {/* More questions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>更多问题</span>
          <h2 className={styles.sectionTitle}>东京地铁通票的其他问题</h2>
          {moreQuestions.map((item) => (
            <div key={item.q}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.25rem", marginBottom: "0.4rem" }}>
                {item.q}
              </h3>
              <p className={styles.bodyText}>{item.a}</p>
            </div>
          ))}
        </section>

        <KlookTourPicks
          heading="包含东京地铁通票的组合套票"
          intro="Klook 销售单独的通票，也有搭配机场交通或观景台的套票。如果原本就计划购买这两个项目，选择套票即可一次性完成付款。"
          tours={bundleTours}
        />
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
          通票还是观光巴士？有导游陪同的半日游费用比这张 3 天通票的价格还高，但无需自行规划路线。
          <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>
            东京观光巴士攻略（英文）
          </Link>
          从费用与自由度比较了 Hato Bus、Sky Hop Bus 与地铁。
        </p>

        <Related
          items={[
            { href: "/guides/attractions/tokyo-sightseeing-bus-tour", title: "东京观光巴士 2026：随上随下巴士与 Hato Bus 价格比较（英文）" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "东京 2 天行程（2026）：每日安排与该预订什么（英文）" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京 5 天行程（2026）：每日安排（英文）" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "东京机场利木津巴士 2026：票价、时刻与预订（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京 3 天行程（2026）：该预订什么、按什么顺序（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/zh-cn/guides/attractions/tokyo-go-kart", title: "东京卡丁车 2026：价格、国际驾照与路线" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
            { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
            { href: "/zh-cn/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 区别与怎么选" },
            { href: "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "东京哈利·波特影城门票 2026：价格、套票与购票方式" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日游（东京出发·2026）：行程怎么选、五合目看什么" },
            { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", title: "涩谷SKY门票 2026：价格、预约时间、日落时段" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>地铁 3 天，¥2,000</h2>
            <p className={styles.ctaBannerDesc}>
              如果你在东京的行程以东京Metro 与都营为主，而不是山手线，72 小时券就是最划算的选择。Klook 支持使用日本境外发行的银行卡，并可通过中文界面完成付款。
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看东京地铁通票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
