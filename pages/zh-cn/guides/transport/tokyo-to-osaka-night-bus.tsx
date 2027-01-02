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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { shinkansenTokyoOsaka, type KlookSameDayCard } from "../../../../lib/klook-links";
import {
  disneyAreaOsakaNightBus,
  nightBusArrivalCards,
  nightBusSameDayCards,
  nightBusTripPrep,
  tokyoOsakaBusRoute,
  vipLinerNightBusTokyoOsaka,
} from "../../../../lib/klook-links-p1204";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-night-bus) section by section as of
// 2026-12-09 (task jtk-20261209-TR01): same sections, tables, FAQ (5) and Klook CTAs in the same
// order, including the arrival-morning block added on 9 Dec. Every fare, time, date and source is
// the English page's; nothing is added.
// Title term: 东京到大阪夜间巴士 — as Simplified Chinese results write the trip (12go.asia/cn
// "东京到大阪 巴士", Singapore / Malaysia results for 东京到大阪 夜间巴士 / 夜巴).
// Stop name: 新宿高速巴士总站（Busta 新宿）, as our zh-cn shinkansen page.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-osaka-night-bus";
const H1 = "东京到大阪夜间巴士：票价与座位对比";
const TITLE = "东京到大阪夜间巴士（夜巴）：票价、座位、WILLER 与 JR Dream 号";
const DESC =
  "东京到大阪夜间巴士约 8 至 10 小时，12 月每晚最便宜座位 ¥3,000–¥8,900（新干线 ¥13,870），6:00–7:30 抵达大阪。上下车地点、行李规定与抵达当天早上的安排。";

const CHECKED = dateLabel("2026-12-04", LOCALE);

const JRBUS_FARE_URL = "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html";
const JRBUS_TT_URL = "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf";
const JRBUS_BAG_URL = "https://www.nishinihonjrbus.co.jp/trans/express/guide/caution/";
const WILLER_SEARCH_URL = "https://travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/";
const WILLER_BAG_URL = "https://willerexpress.com/st/3/en/pc/guide/departure.php";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const VIP3_URL = "https://vipliner.biz/bus-list/vip3/?lang=ENG";
const VIP_OSAKA_URL = "https://vipliner.biz/lounge/osaka/?lang=ENG";
const VIP_NAMBA_URL = "https://vipliner.biz/lounge/namba/?lang=ENG";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const OSAKA_CASTLE_URL = "https://www.osakacastle.net/guide/";

const VIP_LINER_URL = klookFor(vipLinerNightBusTokyoOsaka.url, LOCALE);
const BUS_ROUTE_URL = klookFor(tokyoOsakaBusRoute.url, LOCALE);
const DISNEY_BUS_URL = klookFor(disneyAreaOsakaNightBus.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

/** The first morning after the bus, in the order the places open (English page, read 9 Dec 2026). */
const morningRows: { place: string; open: string; why: string; cost: string }[] = [
  {
    place: "巴士抵达",
    open: "5:59 大阪站（JR Dream 号）；6:50 新大阪、7:10 梅田、7:30 难波（VIP Liner 3 号）",
    why: "抵达时间因班次而异，请在运营公司的时刻表上确认你乘坐的班次",
    cost: "—",
  },
  {
    place: "黑门市场（难波、日本桥）",
    open: "最早的鲜鱼店 6:00（周日和法定节假日休息）；多数店铺 8:30–10:00",
    why: "趁街头还没热闹起来，用烤海鲜和水果当早餐",
    cost: "各店分别付款",
  },
  {
    place: "大阪 VIP Lounge（梅田）",
    open: "6:30–11:00（另有 13:00–23:30）",
    why: "可以洗漱、换衣服并寄存行李箱；不是 VIP Liner 乘客也可付费使用",
    cost: "休息室 1 小时＋行李寄存套餐 ¥1,500",
  },
  {
    place: "VIP villa 难波",
    open: "7:00–11:00（另有 16:00–23:00）",
    why: "在难波站点提供同样的服务",
    cost: "收费，见休息室页面",
  },
  {
    place: "黑门市场服务中心（Information Center）",
    open: "9:00–18:00，每天开放",
    why: "可以在免费休息区用餐，并有洗手间",
    cost: "免费",
  },
  {
    place: "大阪城天守阁",
    open: "9:00–18:00（最晚入场时间 17:30）；公园免费",
    why: "馆内没有投币式储物柜，售票处可代为保管行李",
    cost: "成人 ¥1,200；行李每件 ¥100（9:00–17:30）",
  },
];

type Row = { company: string; seat: string; time: string; fare: string; stops: ReactNode; booking: string };

const rows: Row[] = [
  {
    company: "JR 巴士：青春 Eco Dream 号",
    seat: "每排 4 座",
    time: "约 8 小时 30 分（东京站 21:30 → 大阪站 5:59）",
    fare: "按日期 ¥3,300–¥12,500（超早鸟价 ¥2,500–¥2,900，座位有限）",
    stops: "东京站八重洲南口、新宿高速巴士总站（Busta 新宿）→ 大阪站 JR 高速巴士总站",
    booking: "kousokubus.net，乘车日 1 个月零 1 天前的 10:00 开售",
  },
  {
    company: "JR 巴士：Grand Dream 号",
    seat: "每排 3 座，独立座位",
    time: "夜间，同上",
    fare: "按日期 ¥5,000–¥14,500",
    stops: "东京站、Busta 新宿等东京各站点 → 大阪站",
    booking: "kousokubus.net",
  },
  {
    company: "JR 巴士：Dream Relier",
    seat: "Advance（每排 3 座）或 Precious（半包间）",
    time: "夜间",
    fare: "Advance ¥11,000–¥15,000；Precious ¥15,000–¥19,000",
    stops: "东京、新宿 → 大阪站",
    booking: "kousokubus.net",
  },
  {
    company: "WILLER EXPRESS",
    seat: "每排 4 座、每排 3 座、高端 3 座",
    time: "约 8–10 小时（例：新宿 24:55 → 梅田 08:50）",
    fare: "4 座 ¥4,800–¥8,600；3 座 ¥7,000–¥8,400；最高等级座位 ¥9,400–¥14,900",
    stops: "新宿站、池袋、东京迪士尼乐园与迪士尼海洋 → WILLER 梅田巴士总站、京都",
    booking: "WILLER TRAVEL（英文）",
  },
  {
    company: "近铁巴士与西东京巴士",
    seat: "每排 3 座，带洗手间",
    time: "夜间（新宿 21:10 → 京都 5:00 起）",
    fare: "¥6,900–¥10,900",
    stops: "Busta 新宿 4 楼、东京 → 京都站八条口，再前往大阪",
    booking: "在 WILLER TRAVEL 销售",
  },
  {
    company: "低价运营公司（例：JAM JAM EXPRESS）",
    seat: "每排 4 座",
    time: "夜间（迪士尼度假区 22:20 → 梅田 6:45 起）",
    fare: "¥3,000 起",
    stops: "东京八重洲巴士总站（Bus Terminal Tokyo Yaesu）、迪士尼度假区 → 梅田、难波",
    booking: "WILLER TRAVEL；行李舱限 120 cm、10 kg",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "东京到大阪夜间巴士多少钱？",
    a: `普通座位或每排 3 座的座位，按日期单程约 ¥3,000 至 ¥15,000（半包间最高 ¥19,000）。在 WILLER TRAVEL 的搜索结果中，12 月各晚的最低票价为 ¥3,000–¥8,900；JR 每排 4 座的青春 Eco Dream 号按日期 ¥3,300–¥12,500，每排 3 座的 Grand Dream 号 ¥5,000–¥14,500。周末和法定节假日的夜晚最贵。最近核实日期：${CHECKED}。`,
  },
  {
    q: "东京到大阪夜间巴士从哪里出发？",
    a: "大多从新宿高速巴士总站（Busta 新宿，位于新宿站新南口的高速巴士总站）和东京站（JR 巴士在八重洲南口，其他巴士在东京八重洲巴士总站）出发，部分班次从池袋和东京迪士尼度假区出发。在大阪则在大阪站、梅田和难波下车。",
  },
  {
    q: "夜间巴士可以带行李箱吗？",
    a: "通常可以放一件中型行李箱。JR 巴士每人可在行李舱放一件，长＋宽＋高须在 1.5 m 以内，大型旅行箱会被拒载。WILLER EXPRESS 最多可放两件、每件 155 cm 以内，但双层巴士没有行李舱。部分低价运营公司限 120 cm、10 kg。",
  },
  {
    q: "夜间巴士几点到大阪？",
    a: "大约 6:00 至 9:00 之间。JR 从东京站 21:30 出发的首班 Dream 号 5:59 到达大阪站；VIP Liner 从 Busta 新宿 21:15 出发的班次 7:30 到达难波；WILLER 从新宿 24:55 出发的班次 08:50 到达梅田。抵达时间因班次而异，请在运营公司的时刻表上确认你乘坐的班次。最近核实日期：2026 年 12 月 9 日。",
  },
  {
    q: "坐夜间巴士到大阪后，一大早可以做什么？",
    a: "先寄存行李、吃早餐，9:00 再开始游览。梅田的大阪 VIP Lounge 6:30 开门，提供休息室 1 小时＋行李寄存套餐 ¥1,500；黑门市场最早开门的鲜鱼店 6:00 开门，多数店铺在 10:00 前开门营业；大阪城天守阁 9:00 开馆，售票处可代为保管行李，每件 ¥100。2026 年 12 月 9 日在休息室、市场和大阪城官网核实。",
  },
];

const arrivalCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusArrivalCards[0], LOCALE, {
    label: "大阪周游卡",
    kind: "周游卡 · 第一天",
    ctaLabel: "查看大阪周游卡 →",
    why: "下车后即可乘坐地铁和市营公交车，还能参观大阪城天守阁（9:00 起）和乘坐道顿堀川游船，抵达当天一张周游卡就够用。",
  }),
  withKlookLocale(nightBusArrivalCards[1], LOCALE, {
    label: "黑门市场与道顿堀小团美食游",
    kind: "游览 · 上午",
    ctaLabel: "查看黑门市场与道顿堀美食游 →",
    why: "10:00 出发，集合地点离难波站点步行不远，不用等入住，直接在市场吃早餐。",
  }),
  withKlookLocale(nightBusArrivalCards[2], LOCALE, {
    label: "大阪城与西之丸庭园徒步拼团游",
    kind: "游览 · 上午",
    ctaLabel: "查看大阪城徒步游 →",
    why: "大阪城公园在天守阁 9:00 开馆前就能进入；把行李寄存在酒店后，跟着导游走完抵达后的第一个上午。",
  }),
  withKlookLocale(nightBusArrivalCards[3], LOCALE, {
    label: "难波周边酒店",
    kind: "酒店 · 抵达当天",
    ctaLabel: "查看难波酒店 →",
    why: "VIP Liner 和多家低价巴士均在难波设有下车点；当地酒店从早上就能寄存行李，预订时可以询问能否提前入住。",
  }),
  withKlookLocale(nightBusArrivalCards[4], LOCALE, {
    label: "日本环球影城周边酒店",
    kind: "酒店 · 环球影城",
    ctaLabel: "查看环球影城周边酒店 →",
    why: "下了巴士直接去乐园：把行李箱寄存在环球城的酒店，上午就能到达入口。",
  }),
  withKlookLocale(nightBusArrivalCards[5], LOCALE, {
    label: "关东 ⇄ 关西当日行李配送",
    kind: "行李 · 5%",
    ctaLabel: "查看当日行李配送 →",
    why: "如果巴士行李舱每人限放一件行李，可以使用这项服务：11:00 前把大行李箱交给东京的酒店，当天 21:00 前送到大阪的酒店。",
  }),
  withKlookLocale(nightBusArrivalCards[6], LOCALE, {
    label: "Klook 日本 eSIM",
    kind: "上网",
    ctaLabel: "查看 Klook eSIM →",
    why: "去行李柜台、酒店和早上 6 点首班车的地图，以及前一晚巴士公司发来的乘车通知，都要用手机查看。",
  }),
];

const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusSameDayCards[0], LOCALE, {
    label: "VIP Liner 东京 – 大阪、京都夜间巴士",
    kind: "夜间巴士",
    ctaLabel: "查看 VIP Liner 夜间巴士 →",
    why: "可以用英文预订的夜间巴士：一个票价、行李舱放一件行李箱，还能省下一晚住宿费。",
  }),
  withKlookLocale(nightBusSameDayCards[1], LOCALE, {
    label: "梅田（大阪站）周边酒店",
    kind: "酒店 · 抵达当天",
    ctaLabel: "查看梅田酒店 →",
    why: "夜间巴士大约 6:00 至 9:00 到达大阪站和梅田；当地酒店可以在入住前代为保管行李。",
  }),
  withKlookLocale(nightBusSameDayCards[2], LOCALE, {
    label: "东京 → 大阪新干线车票",
    kind: "新干线",
    ctaLabel: "查看东京 → 大阪车票 →",
    why: "如果出行当天的巴士车票已售罄，乘坐希望号约 2 小时 30 分即可到达，也没有购票截止时间。",
  }),
  withKlookLocale(nightBusSameDayCards[3], LOCALE, {
    label: "Klook 日本 eSIM",
    kind: "上网",
    ctaLabel: "查看 Klook eSIM →",
    why: "Busta 新宿的乘车处编号、巴士实时位置，以及早上 6 点去酒店的路线，都要用手机查看。",
  }),
];

const tripPrep = [
  withKlookLocale(nightBusTripPrep[0], LOCALE, {
    label: "东京 → 大阪巴士车票（各家运营公司）",
    ctaLabel: "比较东京 → 大阪巴士 →",
    why: "在同一页比较多家运营公司在出行日期的日间和夜间巴士；周五和法定节假日的夜晚，便宜的座位最先售罄。",
  }),
  withKlookLocale(nightBusTripPrep[1], LOCALE, {
    label: "东京、迪士尼地区 – 大阪夜间巴士",
    ctaLabel: "查看迪士尼地区出发的夜间巴士 →",
    why: "在东京迪士尼度假区上车，东京的最后一天可以在乐园度过，不用再回市区。",
    guide: { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", label: "或改乘新干线 →" },
  }),
  withKlookLocale(nightBusTripPrep[2], LOCALE, {
    label: "梅田（大阪站）周边酒店",
    ctaLabel: "查看梅田酒店 →",
    why: "早上 6 点到达后，可以寄存行李箱并洗澡的地方。",
    guide: { href: "/guides/attractions/where-to-stay-in-osaka", label: "大阪住宿区域攻略（英文）→" },
  }),
  withKlookLocale(nightBusTripPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "巴士公司的电子车票和乘车通知通过邮件或 App 发送，上车前就需要能上网。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京到大阪夜间巴士" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoToOsakaNightBusPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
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
            从东京到大阪最便宜的方式是坐夜间巴士。整理了不同日期的票价、该订哪种座位，以及行李箱能不能带上车。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "JR 巴士与 WILLER 官方票价", "夜间 8–10 小时"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>车程</p>
                <p className={styles.verdictStatValue}>约 8–10 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>12 月最低票价</p>
                <p className={styles.verdictStatValue}>¥3,000–¥8,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>改乘新干线</p>
                <p className={styles.verdictStatValue}>¥13,870，约 2 小时 30 分</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>东京到大阪夜间巴士</strong>车程约 8 至 10 小时，大约 20:30 至 1:00 出发，6:00 至 9:00 到达大阪。在 WILLER TRAVEL
              的搜索结果中，12 月各晚的最低票价为 ¥3,000–¥8,900；JR 每排 4 座的青春 Eco Dream 号按日期 ¥3,300–¥12,500。与新干线自由席
              ¥13,870 相比，坐<strong>夜间巴士</strong>可以省下约 ¥5,000–¥10,900 和一晚住宿费。运营公司公布的价格，最近核实日期：{CHECKED}。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.6rem" }}>
              <strong>抵达：</strong>JR Dream 号 5:59 到达大阪站，VIP Liner 从 Busta 新宿 21:15 出发的班次 7:30 到达难波（你乘坐的班次请在运营公司的时刻表上确认）。
              清晨就营业的地方有：梅田的大阪 VIP Lounge（6:30 起，收费，有行李寄存套餐）、黑门市场最早开门的鲜鱼店（6:00 起），以及可代为保管行李（每件
              ¥100）的大阪城售票处（9:00 起）。<a href="#osaka-early-morning">抵达当天早上可以做什么</a>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>对比</span>
          <h2 className={styles.sectionTitle}>东京到大阪夜间巴士该订哪一家？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>想睡好就选每排 3 座，最看重价格就选每排 4 座。</strong>JR 的 Dream 号和 WILLER EXPRESS 是两大主要运营公司；出行日期对票价的影响远大于运营公司的选择，周五、法定节假日和年末的夜晚最贵。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["运营公司", "座位类型", "车程", "票价（成人、单程）", "上车 → 下车", "购票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
                    <td style={cell}><strong>注重睡眠选每排 3 座；注重价格选每排 4 座</strong></td>
                    <td style={cell}>夜间 8–10 小时</td>
                    <td style={cell}>¥3,000 起；12 月每晚最便宜座位 ¥3,000–¥8,900</td>
                    <td style={cell}>Busta 新宿或东京站 → 大阪站、梅田</td>
                    <td style={cell}>周末请提早购票；JR 在 1 个月零 1 天前开售</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.company}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.company}</td>
                      <td style={cell}>{r.seat}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.stops}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-04。资料来源：{ext(JRBUS_FARE_URL, "西日本 JR 巴士 东京 ⇔ 大阪票价")}（各座位类型当前票价）；
            {ext(JRBUS_TT_URL, "JR 巴士关东 Dream 号时刻表（PDF）")}（东京站 21:30 → 大阪站 5:59；乘车日 1 个月零 1 天前开售）；
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL 东京 → 大阪搜索")}（12 月日历和 12 月 4 日列出的班次，运营公司票价）。票价因日期而异，请在购票页面确认出行日期的票价。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 VIP Liner 夜间巴士 →
            </KlookLink>
            <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              比较东京 → 大阪巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="osaka-early-morning">
          <span className={styles.sectionLabel}>抵达当天早上</span>
          <h2 className={styles.sectionTitle}>坐夜间巴士到大阪后，一大早可以做什么？</h2>
          <p className={styles.bodyText}>
            <strong>先寄存行李，再吃早餐、散步，等景点 9:00 开门。</strong>夜间巴士在 5:59（JR，大阪站）至 7:30 左右（VIP Liner，难波）之间到达，距离下午的酒店入住时间还有好几个小时。上午可以先去能寄存行李箱的酒店或休息室，在黑门市场吃早餐，逛逛免费开放的大阪城公园，或者直接去日本环球影城。
          </p>
        </section>

        <KlookSameDayCards
          heading="早上 6–7 点到大阪？前一天先订好这些"
          cards={arrivalCards}
          adPlacement="arrival-cards"
          locale={LOCALE}
          footnote={
            <>
              抵达当天早上的安排：
              <Link href="/guides/attractions/osaka-kuromon-market-tour" style={linkStyle}>黑门市场美食游与营业时间（英文）</Link>、
              <Link href="/guides/attractions/usj-hotels" style={linkStyle}>日本环球影城周边酒店（英文）</Link>，以及按天安排的
              <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>大阪 4 天行程（英文）</Link>。
            </>
          }
        />

        <section className={styles.bodySection}>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "开放时间", "先去的理由", "费用"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
                    <td style={cell}><strong>6:30–7:00 寄存行李，9:00 起游览</strong></td>
                    <td style={cell}>寄存行李箱、吃早餐，再去大阪城或环球影城</td>
                    <td style={cell}>前一天订好能寄存行李的酒店</td>
                  </tr>
                  {morningRows.map((r) => (
                    <tr key={r.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.place}</td>
                      <td style={cell}>{r.open}</td>
                      <td style={cell}>{r.why}</td>
                      <td style={cell}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-09。{ext(VIP3_URL, "VIP Liner 3 号时刻表")}（Busta 新宿 21:15 → 难波 7:30）；
            {ext(VIP_OSAKA_URL, "大阪 VIP Lounge")}；{ext(VIP_NAMBA_URL, "VIP villa 难波")}；
            {ext(KUROMON_INFO_URL, "黑门市场服务中心")}；{ext(OSAKA_CASTLE_URL, "大阪城天守阁参观指南")}（开放时间和行李保管）；
            {ext(JRBUS_TT_URL, "JR 巴士关东 Dream 号时刻表")}。年末年初的营业时间不同；大阪城天守阁 12 月 28 日至 1 月 1 日休馆。
          </p>
          <p className={styles.bodyText}>
            难波、梅田和近郊游等其余行程，整理在
            <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>大阪 4 天行程（英文）</Link>；如果坐巴士到达当天要去乐园，可以按步行到入口的距离比较
            <Link href="/guides/attractions/usj-hotels" style={linkStyle}>日本环球影城酒店（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>东京到大阪夜间巴士多少钱？</h2>
          <p className={styles.bodyText}>
            <strong>约 ¥3,000 至 ¥15,000（半包间 ¥19,000），由日期和座位决定。</strong>在 WILLER TRAVEL 的 12 月日历上，最便宜的座位工作日夜晚为 ¥3,000，年末为 ¥8,600–¥8,900；WILLER EXPRESS 自家的每排 4 座为 ¥4,800–¥8,600，最高等级的 3 座最高 ¥14,900。JR 的票价以区间公布：每排 4 座的青春 Eco Dream 号 ¥3,300–¥12,500，每排 3 座的 Grand Dream 号 ¥5,000–¥14,500，Dream Relier 半包间座位最高 ¥19,000。所以从东京到大阪最便宜的方式，是提早购买工作日夜晚的 4 座座位；JR 超早鸟价 ¥2,500–¥2,900 座位有限，而且不能变更。
          </p>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-04。{ext(WILLER_SEARCH_URL, "WILLER TRAVEL 东京 → 大阪")}；{ext(JRBUS_FARE_URL, "西日本 JR 巴士票价表")}。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士还是新干线</span>
          <h2 className={styles.sectionTitle}>夜间巴士和新干线相比，是否划算？</h2>
          <p className={styles.bodyText}>
            <strong>从花费来看划算；但第二天的精神状态取决于你能否在车上睡好。</strong>与 ¥13,870 的新干线自由席相比，巴士可以省下约 ¥5,000–¥10,900 和一晚住宿费，但车程 8–10 小时，到大阪时商店还没开门。希望号约 2 小时 30 分，不需要提前购票。票价、车程和 JR Pass 规定见
            <Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>东京到大阪新干线</Link>。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "夜间巴士", "新干线（希望号）"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
                    <td style={cell}><strong>省下 ¥5,000–¥10,900 和一晚住宿费</strong></td>
                    <td style={cell}>节省 5 小时 30 分至 7 小时 30 分的车程时间，还能睡上一整晚</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>票价</td>
                    <td style={cell}>12 月每晚最便宜座位 ¥3,000–¥8,900</td>
                    <td style={cell}>自由席 ¥13,870；指定席 ¥14,720（smartEX ¥14,520）</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>车程</td>
                    <td style={cell}>约 8–10 小时</td>
                    <td style={cell}>约 2 小时 30 分（中位数 2 小时 27 分）</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>行李</td>
                    <td style={cell}>行李舱可放一件中型行李箱（规定因公司而异）</td>
                    <td style={cell}>三边合计超过 160 cm 的行李需预订带大件行李放置区的座位</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>购票</td>
                    <td style={cell}>需要；周末便宜座位会售罄</td>
                    <td style={cell}>自由席车厢不需要提前购票</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-04。{ext(SMARTEX_URL, "smartEX 自由席票价")}（东京–新大阪 ¥13,870）；指定席票价、车程和行李规定均于 2026 年 11 月 30 日为本站新干线攻略核实；巴士票价来自{ext(WILLER_SEARCH_URL, "WILLER TRAVEL")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              东京 → 大阪新干线车票 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="大阪之旅的其他预订推荐" cards={sameDayCards} locale={LOCALE} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出发地点</span>
          <h2 className={styles.sectionTitle}>东京到大阪夜间巴士从哪里出发？</h2>
          <p className={styles.bodyText}>
            <strong>主要是 Busta 新宿和东京站。</strong>JR 的 Dream 号从东京站八重洲南口，以及新宿站新南口的高速巴士总站 Busta 新宿出发；WILLER EXPRESS 在新宿站、池袋和东京迪士尼乐园、迪士尼海洋的站点上车；部分低价巴士使用东京八重洲巴士总站。在大阪，JR 巴士到达大阪站 JR 高速巴士总站，WILLER 的巴士到达其自营的梅田巴士总站，其他巴士则到达难波。从下车地点去酒店的交通方式见
            <Link href="/zh-cn/guides/transport/osaka-transportation" style={linkStyle}>大阪交通攻略</Link>。如果要去京都，其中很多巴士也会先停靠京都站，见
            <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都交通</Link>。
          </p>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-04。{ext(JRBUS_TT_URL, "JR 巴士关东 Dream 号时刻表")}；{ext(WILLER_SEARCH_URL, "WILLER TRAVEL 东京 → 大阪")}（各班次的上下车地点）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEY_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              迪士尼地区出发的夜间巴士 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>夜间巴士可以带行李箱吗？</h2>
          <p className={styles.bodyText}>
            <strong>通常可以放一件中型行李箱，购票前请先确认运营公司的规定。</strong>行李舱由乘客共用，各家限制不同，尺寸过大的行李箱可能无法放入行李舱。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["运营公司", "行李舱", "尺寸限制", "随身携带"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
                    <td style={cell}><strong>每人一件</strong></td>
                    <td style={cell}>长＋宽＋高 150 cm 以内</td>
                    <td style={cell}>只带小包</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JR 巴士（Dream 号）</td>
                    <td style={cell}>1 件</td>
                    <td style={cell}>三边合计 1.5 m 以内；大型旅行箱拒载</td>
                    <td style={cell}>三边合计 1 m 以内</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER EXPRESS</td>
                    <td style={cell}>最多 2 件；双层巴士没有行李舱</td>
                    <td style={cell}>每件 155 cm</td>
                    <td style={cell}>合计 10 kg 以下</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>在 WILLER 平台售票的其他巴士公司</td>
                    <td style={cell}>1 件</td>
                    <td style={cell}>JAM JAM EXPRESS：120 cm、10 kg</td>
                    <td style={cell}>因公司而异</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最近核实：2026-12-04。{ext(JRBUS_BAG_URL, "西日本 JR 巴士乘车须知")}；{ext(WILLER_BAG_URL, "WILLER EXPRESS 行李规定")}。Klook 的 VIP Liner 产品可携带一件 30 kg 以下的行李箱。
          </p>
          <p className={styles.bodyText}>
            大行李箱可以用大和运输的宅急便（TA-Q-BIN）提前寄送，价格和交寄截止时间见
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>日本行李配送攻略（英文）</Link>。
          </p>
        </section>

        <KlookTripPrep
          label="出发前预订"
          heading="坐夜间巴士去大阪前该预订什么？"
          intro="周五、法定节假日和年末的夜晚，巴士座位最先售罄；其次是早上能寄存行李的住宿和上网。Klook 价格因日期而异，请打开产品页面查看出行日期的价格。"
          items={tripPrep}
        />

        <HotelStayBlock city="osaka" areas={["umeda", "namba"]} />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2小时27分・票价14,720日元" },
            { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
            { href: "/zh-cn/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA" },
            { href: "/guides/transport/japan-luggage-delivery", title: "日本行李配送 2026：宅急便价格与截止时间（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、周游券与新手须知（英文）" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿区域 2026：难波、梅田、新大阪对比（英文）" },
            { href: "/zh-cn", title: "简体中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>坐夜间巴士从东京到大阪</h2>
            <p className={styles.ctaBannerDesc}>
              周末便宜的座位最先售罄：先买巴士车票，再订下车地点附近的酒店。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看夜间巴士 →
              </KlookLink>
              <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                所有东京 → 大阪巴士 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
