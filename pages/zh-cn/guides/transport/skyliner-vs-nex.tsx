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
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  keiseiSkylinerUrl,
  luggageDeliveryCards,
  naritaExpressRoundTripUrl,
  skylinerVsNexSameDayCards,
  skylinerVsNexSameDayPrep,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// 简体中文 edition of /guides/transport/skyliner-vs-nex, as of 2026-12-14 (task jtk-20261214-TR02).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every fare,
// time, date and source is the English page's (keisei.co.jp, jreast.co.jp, japanrailpass.net,
// limousinebus.co.jp); nothing added. Title terms: Skyliner 和成田特快（N'EX）哪个好 and
// 成田机场到东京市区交通, as Singapore and Malaysia results write them.
// Klook ad id: data/klook-adids.json had no spare on 14 Dec 2026, so the page publishes on ?aid=119070.
// 2026-12-20 (jtk-20261220-T02): ChatGPT review #38 wording applied; title/H1, facts, links and ids unchanged.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/skyliner-vs-nex";
const TITLE = "Skyliner 和成田特快（N'EX）哪个好？成田机场到东京市区交通票价与时间（2026）";
const H1_LINE = "Skyliner 和成田特快（N'EX）哪个好？";
const H1_REST = "成田机场到东京市区，哪个更快更便宜（2026）";
const DESC =
  "Skyliner 和成田特快（N'EX）哪个好：京成 Skyliner ¥2,580，到上野 41 分钟；N'EX 到东京站 ¥3,140、53 分钟，到新宿 ¥3,330。票价、时间和停靠站一张表看清。";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const SKYLINER_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED = dateLabel(NEX_CHECKED_ISO, LOCALE);
const BUS_CHECKED = dateLabel("2026-10-22", LOCALE);
const KEISEI_TICKET_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php";
const KEISEI_DISCOUNT_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/tickets/coupon.php";
const JR_NEX_TICKETS_URL = "https://www.jreast.co.jp/en/multi/nex/tickets/";

const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

const compareRows = [
  {
    feature: "适合入住酒店的区域",
    skyliner: "上野、日暮里无需换乘；前往浅草及东京东部其他地区，只需短距离换乘",
    nex: "东京站、品川、涩谷、新宿、横滨无需换乘，持 JR Pass 可免费乘坐",
  },
  { feature: "运营商", skyliner: "京成电铁（私铁）", nex: "JR 东日本" },
  {
    feature: "成人单程票价",
    skyliner: "¥2,580（基本车费 ¥1,280＋Skyliner 特急券 ¥1,300）；使用 IC 卡支付时为 ¥2,567",
    nex: "东京 ¥3,140；品川、涩谷、新宿 ¥3,330；横滨 ¥4,480（普通车厢）",
  },
  {
    feature: "外国游客优惠",
    skyliner: "Skyliner 网上优惠车票：单程 ¥2,310，往返 ¥4,500",
    nex: "N'EX 东京往返车票：14 天内乘坐 2 次 ¥5,200（持外国护照者）",
  },
  {
    feature: "官方公布的最短乘车时间",
    skyliner: "第 2、3 航站楼 → 日暮里 36 分钟；到上野 41 分钟",
    nex: "成田机场 → 东京站 53 分钟",
  },
  {
    feature: "直达车站",
    skyliner: "只有日暮里和京成上野",
    nex: "东京、品川、涩谷、新宿；开往大船的班次另停武藏小杉、横滨、户冢、大船",
  },
  {
    feature: "班次",
    skyliner: "每小时 3 班（京成）",
    nex: "查阅的 JR 东日本页面未列出，购票时请查看时刻表",
  },
  {
    feature: "座位",
    skyliner: "全车指定席",
    nex: "指定席，另有同价的不指定座位车票，可乘坐普通车厢内的任意空位",
  },
  {
    feature: "大件行李",
    skyliner: "每节车厢均设有行李存放区（宽 1.52 米），并配有监控摄像头",
    nex: "设有大件行李存放区，无需预约，先到先用；另有行李架",
  },
  { feature: "免费 Wi-Fi", skyliner: "有（KEISEI FREE Wi-Fi）", nex: "有" },
  { feature: "电源插座", skyliner: "每个座位", nex: "每个座位" },
  {
    feature: "JR Pass",
    skyliner: "不适用，搭乘私铁需支付全额票价",
    nex: "可以搭乘，普通车厢指定席无需另付费用",
  },
  { feature: "车票开售时间", skyliner: "乘车日期前 1 个月", nex: "乘车日期前 1 个月" },
];

const alternativeRows = [
  {
    option: "京成 Skyliner",
    time: "日暮里 36 分钟，上野 41 分钟",
    fare: "¥2,580（网上优惠 ¥2,310）",
    note: "前往东京东部速度最快，保证有座位",
    checked: CHECKED,
  },
  {
    option: "成田特快（N'EX）",
    time: "到东京站最快 53 分钟",
    fare: "东京 ¥3,140，新宿、涩谷 ¥3,330；往返 ¥5,200",
    note: "唯一无需换乘直达东京西部和横滨的列车",
    checked: CHECKED,
  },
  {
    option: "京成 Access 特急",
    time: "到浅草 50 分钟",
    fare: "只需支付基本车费，无需另购 ¥1,300 的 Skyliner 特急券",
    note: "与 Skyliner 同样经由成田 Sky Access 线运行，采用普通通勤列车座席",
    checked: CHECKED,
  },
  {
    option: "机场利木津巴士",
    time: "根据时刻表，前往东京站需 1 小时 40 分钟",
    fare: "东京站 ¥3,100；新宿、涩谷 ¥3,600",
    note: "行李舱可存放 2 件行李，停靠酒店；受交通状况影响",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "上野", pick: "Skyliner", note: "终点站：从第 2、3 航站楼出发，41 分钟直达。" },
  {
    dest: "浅草",
    pick: "Access 特急（或 Skyliner＋地铁）",
    note: "搭乘京成 Access 特急，50 分钟直达浅草，无需另购 Skyliner 特急券。",
  },
  {
    dest: "东京站",
    pick: "N'EX",
    note: "53 分钟，无需换乘。京成公布的 Skyliner＋JR 乘车时间为 47 分钟，但不含在日暮里换乘的时间。",
  },
  { dest: "新宿", pick: "N'EX", note: "无需换乘，票价 ¥3,330；Skyliner 需在日暮里换乘 JR。" },
  {
    dest: "涩谷",
    pick: "N'EX",
    note: "无需换乘，票价 ¥3,330。根据京成公布的数据，Skyliner＋JR 为 64 分钟，不含换乘时间。",
  },
  {
    dest: "池袋",
    pick: "Skyliner＋JR",
    note: "N'EX 不停靠池袋站；京成公布的 Skyliner＋JR 乘车时间为 48 分钟，不含换乘时间。",
  },
  {
    dest: "横滨",
    pick: "N'EX",
    note: "开往大船的 N'EX 停靠横滨，¥4,480。Skyliner 完全比不上。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Skyliner 和 N'EX 哪个更快？",
    a: `前往 Skyliner 停靠的车站时，搭乘 Skyliner 更快：京成标注从成田机场第 2、3 航站楼到日暮里最快 36 分钟、到京成上野 41 分钟，每小时 3 班。JR 东日本的成田特快（N'EX）从成田机场到东京站最快需 53 分钟。去东京站、新宿、涩谷或横滨，N'EX 无需换乘就能到达，而 Skyliner 需在日暮里换乘 JR，换乘所需的时间可能抵消原本节省的乘车时间。于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实。`,
  },
  {
    q: "从成田机场出发，N'EX 和 Skyliner 哪个好？",
    a: `取决于你要去的车站：上野和日暮里乘 Skyliner，东京站、新宿、涩谷和横滨乘 N'EX。前往 Skyliner 停靠的这两个车站时，搭乘 Skyliner 更快：京成标注从成田第 2、3 航站楼到日暮里 36 分钟、到京成上野 41 分钟；JR 东日本标注成田特快（N'EX，常写作 NEX）从成田机场到东京站 53 分钟。去东京站、新宿、涩谷或横滨，N'EX 无需换乘就能到达，而 Skyliner 需在日暮里换乘 JR。根据京成公布的信息，搭乘 Skyliner＋JR 前往东京站需 47 分钟，不含换乘时间。JR 东日本未公布 N'EX 前往新宿或涩谷的统一乘车时间。36、41、53 分钟的乘车时间数据于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实；Skyliner＋JR 的数据于 ${CHECKED} 在京成的线路页面核实。`,
  },
  {
    q: "Skyliner 和 N'EX 哪个更便宜？",
    a: `单程票价方面，Skyliner 更便宜：到上野或日暮里 ¥2,580，通过京成的网上优惠购票，票价为 ¥2,310；N'EX 到东京站 ¥3,140，到新宿或涩谷 ¥3,330。持外国护照购买往返车票时，票价差距会缩小：京成网上往返票价为 ¥4,500，JR 东日本的 N'EX 东京往返车票 ¥5,200，可在 14 天内往返成田机场与指定东京区域内的任意 JR 车站，去程和返程各可乘坐一次。如果酒店在东京西部，Skyliner 还要加上从日暮里乘 JR 或地铁的车费，而这段 JR 车费已包含在 N'EX 车票内。票价于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实。`,
  },
  {
    q: "持 JR Pass 可以搭乘 N'EX 吗？",
    a: `可以。根据 JAPAN RAIL PASS 官方适用范围说明，JR 集团的所有特急列车均在适用范围内，成田特快是 JR 东日本的特急列车，不在例外之列。JR 东日本表示持通票者可使用普通车厢指定席，无需额外付费；不包含绿色车厢（Green Car）。Skyliner 是由私铁京成电铁运营的列车，仅凭 JR Pass 无法乘坐。自 2026 年 10 月 1 日起，普通车厢 7 日 JR Pass 在官网购买为 ¥50,000，通过海外代理商购买为 ¥53,000。于 ${CHECKED} 在 japanrailpass.net 和 jreast.co.jp 核实。`,
  },
  {
    q: "Skyliner 需要提前购票吗？",
    a: `乘车前必须持有指定席车票，因为京成 Skyliner 全车均为指定席，但不必在出发前就买。车票于乘车日期前 1 个月开售，乘车当天也可在机场车站的 Skyliner 售票柜台购买。提前在网上购票只需 ¥2,310，而非柜台票价 ¥2,580，也不用在柜台排队。Skyliner 每小时 3 班，如果某班列车的车票售罄，通常只需等待下一班。于 ${CHECKED} 核实。`,
  },
  {
    q: "去新宿乘 Skyliner 还是 N'EX？",
    a: `N'EX。新宿是 N'EX 的停靠站，普通车厢票价为 ¥3,330，无需换乘。Skyliner 的终点是上野，去新宿就要带着行李在日暮里换乘 JR。如果你持有 N'EX 东京往返车票（¥5,200），返回成田机场时，可以从与去程到达站不同的车站出发，例如从东京站而不是新宿。JR 东日本的 N'EX 页面没有公布成田到新宿的统一乘车时间，请查看所选班次的时刻表。于 ${CHECKED} 核实。`,
  },
  {
    q: "从成田机场到东京最便宜的方式是什么？",
    a: `铁路交通中，票价最低的是京成 Access 特急：它与 Skyliner 同样经由成田 Sky Access 线运行，但无需另购 ¥1,300 的 Skyliner 特急券，50 分钟直达浅草。缺点是采用普通通勤列车座席，不保证有座位，也没有专用行李存放区。如果希望确保有座位，票价最低的是 Skyliner，京成网上优惠票价为 ¥2,310。机场利木津巴士到东京站 ¥3,100、到新宿 ¥3,600（于 ${BUS_CHECKED} 核实），比两种列车都贵，但行李可以放在行李舱。`,
  },
  {
    q: "N'EX 东京往返车票可以先用于东京 → 成田机场的行程吗？",
    a: `不可以。JR 东日本规定去程必须为成田机场 → 指定东京区域，返程为指定东京区域 → 成田机场，并在 14 天内使用；不可颠倒去程和返程的使用顺序。去程的到达站与返程的出发站可以不同，所以可以在新宿下车、从东京站搭乘返程列车，也可以在指定区域内无需出站即可换乘其他 JR 列车。只能在成田机场第 1 航站楼站或第 2、3 航站楼站出示护照领取。于 ${CHECKED} 核实。`,
  },
  {
    q: "如果因航班延误而错过已预订的列车，该怎么办？",
    a: `N'EX 方面，JR 东日本表示可在发车前在线取消原有座位预订并重新预订；如果错过预订的列车，当天仍可搭乘后续班次的 N'EX，并使用任意空位，该座位的预订乘客上车后，需将座位让给对方。Skyliner 方面，查阅的京成页面没有说明错过列车的规定，请在乘车前向机场车站的 Skyliner 售票柜台咨询。两种列车的指定席均对应特定班次，因此，预订座位时应考虑航班延误的可能性，预留一些时间。于 ${CHECKED} 核实。`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "酒店",
    label: "上野、浅草周边酒店",
    ctaLabel: "查看上野酒店价格 →",
    why: "如果搭乘 Skyliner，可直接抵达东京东部：根据京成公布的信息，从成田机场第 2、3 航站楼到上野需 41 分钟。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "通票",
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看地铁通票 →",
    why: "这两种机场列车车票均不适用于东京 Metro 或都营地铁；这张通票适用于上述地铁线路，有效期为 24、48 或 72 小时。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "航班延误时，需要在到达大厅更改已订的座位，若要在线办理更改，需在乘车前能够使用手机上网。",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "东京站、丸之内周边酒店",
    ctaLabel: "在 Klook 查看酒店价格 →",
    why: "如果搭乘 N'EX，东京站是列车在市区的第一个停靠站：JR 东日本标注从成田机场到东京站最快 53 分钟，无需换乘。",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "行李配送（东京酒店 ⇔ 成田机场／羽田机场）",
    ctaLabel: "查看酒店 ⇔ 机场配送 →",
    why: "两种列车都有行李区，但在出发站和到达站上下楼梯以及换乘时，仍需自行搬运行李。从酒店寄出行李后，即可在成田机场或羽田机场领取；酒店行李收取截止时间请在商品页确认。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送指南（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "Skyliner 与 N'EX 对比" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnSkylinerVsNexPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            京成 Skyliner 开往上野，成田特快 N&apos;EX 开往东京站、新宿、涩谷和横滨。根据距离酒店最近的车站选择即可；票价、乘车时间和车票使用规则都取自两家运营商的官网。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票价，附核实日期", "按目的地比较"].map((t) => (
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
            <strong>Skyliner 和 N&apos;EX 哪个好：前往京成 Skyliner 停靠的车站，搭乘 Skyliner 更快、更便宜，从成田第 2、3 航站楼到上野 41 分钟、¥2,580（网上购票 ¥2,310）；成田特快（N&apos;EX）到东京站则是 53 分钟、¥3,140。</strong>去东京站、新宿或涩谷（无需换乘 ¥3,330，Skyliner 需在日暮里换乘 JR）、横滨（¥4,480）请乘 N&apos;EX；如果持有 JR Pass，也请选择 N&apos;EX。持 JR Pass 可以搭乘 N&apos;EX，但不能搭乘 Skyliner。持外国护照购买往返车票，Skyliner 网上往返 ¥4,500，N&apos;EX 东京往返车票 ¥5,200。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["成田 → 东京", "成人单程票价", "最短乘车时间", "直达车站", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["结论", "Skyliner，到东京比 N'EX 便宜 ¥560", "分别前往各自的停靠站时，Skyliner 更快（41 分钟 vs 53 分钟）", "上野一带：Skyliner；东京站、新宿、涩谷、横滨：N'EX", "只有 N'EX"],
                    ["京成 Skyliner", "¥2,580（网上 ¥2,310）", "到上野 41 分钟；到日暮里 36 分钟", "日暮里、京成上野", "不适用"],
                    ["成田特快（N'EX）", "东京 ¥3,140；新宿、涩谷 ¥3,330；横滨 ¥4,480", "到东京站 53 分钟", "东京、品川、涩谷、新宿、横滨", "可以搭乘，指定席无需额外付费"],
                  ].map((r, i) => (
                    <tr key={r[0]} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      {r.map((c, j) => (
                        <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={j === 0 ? undefined : { fontSize: "0.86rem" }}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最后核实：{NEX_CHECKED_ISO}，{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener">{KEISEI_DISCOUNT_URL}</a>、{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener">{JR_NEX_TICKETS_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "0.5rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 购买 Skyliner 车票 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 购买 N&apos;EX 往返车票 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="抵达当天所需的预订项目" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>结论</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>京成 Skyliner ¥2,580（网上购票 ¥2,310），从成田第 2、3 航站楼到上野最快 41 分钟；JR 成田特快（N&apos;EX，常写作 NEX）到东京站 ¥3,140、53 分钟</strong>，到新宿和涩谷无需换乘 ¥3,330。{" "}
              <strong>上野、日暮里 → Skyliner；东京站、新宿、涩谷 → N&apos;EX</strong>，持 JR Pass 可以搭乘 N&apos;EX，但不能搭乘 Skyliner。Skyliner 的相关数据来自 keisei.co.jp，N&apos;EX 的相关数据来自 jreast.co.jp，均于 {NEX_CHECKED} 核实。
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>东京东部（上野、浅草）</p>
                <p className={styles.verdictStatValue}>Skyliner，¥2,580</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>东京西部、横滨</p>
                <p className={styles.verdictStatValue}>N&apos;EX，¥3,140–4,480</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持外国护照者的往返票价</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200／Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX，无需额外支付订座费用</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              确定目的地车站后，就可以选择适合的列车。两种车票均为指定班次的指定席车票，如果提前购买，请选择适合目的地车站的车票：
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                上野一带：在 Klook 购买 Skyliner 车票 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                西部：N&apos;EX 往返车票 →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.82rem", marginTop: "0.75rem", color: "var(--text-muted)" }}>
              本页不列 Klook 价格，请在商品页面查看所选日期的价格及取消政策。也想比较巴士和出租车？{" "}
              <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田机场到东京市区交通</Link>比较了成田和羽田的所有交通方式。计划从羽田机场离境？两种列车都不到羽田，请看{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>成田到羽田交通指南（英文）</Link>中的直达巴士和直达列车。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            上车前就需要上网？成田每个航站楼都有 SIM 卡自动售货机，大多数 SIM 卡柜台营业时间为 07:00–21:00：请看{" "}
            <Link href="/zh-cn/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>成田机场 SIM 卡</Link>购买信息表中各航站楼的柜台、楼层和营业时间。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>从成田出发，Skyliner 和 N&apos;EX 哪个好？</h2>
          <p className={styles.bodyText}>
            <strong>东京东部选 Skyliner，西部和横滨选 N&apos;EX；没有哪一种列车适合所有目的地。</strong>两条线路几乎不重叠。Skyliner 沿京成电铁线路直达日暮里和京成上野，不停靠其他市区车站；N&apos;EX 经 JR 线路前往东京、品川、涩谷和新宿，开往大船的班次还会停靠武藏小杉、横滨、户冢和大船。
          </p>
          <p className={styles.bodyText}>
            所以要问的不是“哪种列车更快”，而是“哪种列车可以直达目的地车站”。如果住在新宿却选择 Skyliner，票价较低，但要拖着大行李箱在日暮里换乘；如果住在上野却选择 N&apos;EX，到东京站要多付 ¥560。如果你持有 JR Pass，乘 N&apos;EX 无需另付费用，乘 Skyliner 则要付全价，通常仅凭这一点就可以作出选择。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>逐项比较</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 逐项比较</h2>
          <p className={styles.bodyText}>
            前往上野时，Skyliner 在乘车时间和票价方面均有优势：41 分钟 ¥2,580，N&apos;EX 到东京站则是 53 分钟 ¥3,140。N&apos;EX 的优势仅体现在 Skyliner 无法直达的目的地：东京站、新宿、涩谷和横滨。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "京成 Skyliner", "成田特快（N'EX）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skyliner}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            最后核实：{SKYLINER_CHECKED_ISO}（Skyliner）和 {NEX_CHECKED_ISO}（N&apos;EX 票价与乘车时间）。资料来源：{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京成 Skyliner 票价</a>、
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Skyliner 优惠票</a>、
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR 东日本 N&apos;EX 车票</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            于 {CHECKED} 核实，两种列车的票价和乘车时间于 {NEX_CHECKED} 再次核实：Skyliner 的票价、座位和开售时间取自京成的日文车票页面和英文 FAQ，优惠票价及 36 分钟的乘车时间来自 Skyliner 优惠票页面，班次和到上野 41 分钟取自 Skyliner 介绍页面，Wi-Fi 取自 KEISEI FREE Wi-Fi 页面。N&apos;EX 票价取自 JR 东日本的 N&apos;EX 车票页面，该页面说明全年同价；儿童车费和指定席费用均为半价。53 分钟、停靠站、行李区和插座取自 N&apos;EX 介绍页面，往返车票和 Wi-Fi 取自 N&apos;EX 东京往返车票页面。JR Pass 的适用范围取自 japanrailpass.net。价格可能变动，购票时请再确认。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Skyliner 车票 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 N&apos;EX 往返车票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一天预订"
          heading="预订机场列车车票时，还需要预订什么？"
          intro="列车只能将你送到车站，抵达当天还需要安排车站附近的住宿和行李配送。页面上方的卡片已列出上野酒店、地铁通票和 eSIM。这些都可以用购买车票的同一个 Klook 账号预订。本页不列价格，请在各商品页面查看最新价格。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按目的地</span>
          <h2 className={styles.sectionTitle}>根据酒店位置，应该搭乘哪种列车？</h2>
          <p className={styles.bodyText}>
            上野和日暮里乘 Skyliner；东京站、新宿、涩谷和横滨乘 N&apos;EX。两种列车均不停靠池袋和浅草，但选择京成电铁的其他列车更划算。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["住宿区域", "乘坐", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, color: "var(--sumi)" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Skyliner＋JR 的时间和 Access 特急的时间取自京成的线路页面，均以成田机场第 2、3 航站楼为出发点计算，于 {CHECKED} 核实；京成注明不含换乘时间。JR 东日本的 N&apos;EX 页面只公布到东京站 53 分钟，因此本文未列出 N&apos;EX 前往新宿、涩谷和横滨的乘车时间。还没决定住在哪个区域？{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>东京住宿区域指南（英文）</Link>比较了各个区域。
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>其他选择</span>
          <h2 className={styles.sectionTitle}>从成田机场出发，还有哪些交通选择？Access 特急还是利木津巴士？</h2>
          <p className={styles.bodyText}>
            Access 特急是票价最低的列车（无需另购 ¥1,300 的 Skyliner 特急券，到浅草 50 分钟）；利木津巴士是唯一设有行李舱供乘客存放行李箱的交通选择（东京站 ¥3,100）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["从成田", "时间", "成人票价", "须知", "核实日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {alternativeRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            表中列车信息来自 keisei.co.jp 和 jreast.co.jp。表中的巴士信息来自运营商 limousinebus.co.jp 的线路页面，相关数据已于 {BUS_CHECKED} 核实，并收录于{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>成田和羽田机场利木津巴士票价指南（英文）</Link>，该指南列出所有线路和 2 件行李的规定。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 哪个更便宜？</h2>
          <p className={styles.bodyText}>
            <strong>单程票价方面，Skyliner 更便宜：¥2,580，网上购票 ¥2,310；N&apos;EX 到东京站 ¥3,140。</strong>Skyliner 票价是基本车费 ¥1,280 加 ¥1,300 的 Skyliner 特急券（使用 IC 卡支付时合计为 ¥2,567），儿童票价为 ¥1,290。N&apos;EX 普通车厢到东京 ¥3,140，到品川、涩谷或新宿 ¥3,330，到横滨 ¥4,480。
          </p>
          <p className={styles.bodyText}>
            购买往返车票时，两者的票价差距会缩小。京成网上往返票价为 ¥4,500（儿童 ¥2,240），只能在成田机场的两个车站兑换。JR 东日本的 N&apos;EX 东京往返车票限持外国护照者购买，¥5,200（儿童 ¥2,600）：去程和返程各可乘坐一次，14 天内有效；普通往返票价为东京 ¥6,280、新宿或涩谷 ¥6,660、横滨 ¥8,960。持此车票，在指定的东京区域内无需出站即可换乘至任意 JR 车站，因此如果酒店位于东京西部，若计入搭乘 Skyliner 后从日暮里继续前往目的地的车费，使用 ¥5,200 的 N&apos;EX 车票前往酒店，总交通费用可能更低。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以乘坐 N&apos;EX 吗？</h2>
          <p className={styles.bodyText}>
            <strong>可以。N&apos;EX 是 JR 东日本的特急列车，JAPAN RAIL PASS 可以乘坐 JR 集团所有特急列车，但不能凭此通票搭乘 Skyliner。</strong>JR Pass 官方适用范围说明页面列出了例外（NOZOMI 和 MIZUHO、GranClass，以及直通运行列车的非 JR 线路区段），成田特快不属于上述例外情况。JR 东日本表示持通票者可在售票处、指定席售票机或网上预订普通车厢指定席，无需额外付费；不包含绿色车厢（Green Car）。
          </p>
          <p className={styles.bodyText}>
            自 2026 年 10 月 1 日起，通过代理商购买的价格上调：普通车厢 7 日 JR Pass 在官网为 ¥50,000，海外代理商为 ¥53,000。是否划算取决于整个旅行行程，而不仅是机场交通这一段。{" "}
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 指南</Link>有计算工具。于 {CHECKED} 在 japanrailpass.net 和 jreast.co.jp 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>Skyliner 需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            <strong>乘车前必须持有指定席车票，但不必在出发前就买。</strong>京成 Skyliner 全车均为指定席，车票于乘车日期前 1 个月开售，乘车当天也可在机场车站的 Skyliner 售票柜台购买。每小时 3 班，如果某班列车的车票售罄，通常只需等待下一班，不必放弃 Skyliner。
          </p>
          <p className={styles.bodyText}>
            提前购票既能节省车费，也能减少排队时间：网上购票为 ¥2,310，而柜台购票为 ¥2,580，使用电子票即可免去在机场车站排队购票。N&apos;EX 也一样，车票于 1 个月前开售；如果不想提前选定班次，也可以购买同价的不指定座位车票。两者的往返车票都必须在成田机场车站领取。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新宿</span>
          <h2 className={styles.sectionTitle}>去新宿乘 Skyliner 还是 N&apos;EX？</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX：N&apos;EX 停靠新宿站，无需换乘，票价为 ¥3,330。</strong>{" "}
            Skyliner 的终点是上野，去新宿要在日暮里换乘 JR：车票更便宜，但需要额外换乘一次列车，还要带着行李换乘。涩谷也是同样的道理，N&apos;EX 同样直达，¥3,330。如果你持有外国护照，并计划在 14 天内从成田机场离境，请先比较 ¥5,200 的往返车票。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省钱</span>
          <h2 className={styles.sectionTitle}>从成田机场到东京最便宜的方式是什么？</h2>
          <p className={styles.bodyText}>
            <strong>铁路交通中，票价最低的是京成 Access 特急：与 Skyliner 同一条线路，但无需另购 ¥1,300 的 Skyliner 特急券，50 分钟直达浅草。</strong>缺点是不保证有座位，也没有专用行李存放区，在高峰时段携带大件行李箱搭乘通勤列车确实不方便。如果希望确保有座位，票价最低的是网上购票 ¥2,310 的 Skyliner。机场利木津巴士到东京站 ¥3,100、到新宿 ¥3,600，比两种列车都贵，但利木津巴士是唯一可以将行李箱存放在行李舱内的交通选择；{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>利木津巴士指南（英文）</Link>列出所有线路。列车相关数据于 {CHECKED} 核实，巴士相关数据于 {BUS_CHECKED} 核实。
          </p>
          <p className={styles.bodyText}>
            进入市区后，这两种机场列车车票均不适用于东京 Metro 或都营地铁。{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>东京地铁通票指南</Link>详细说明 24／48／72 小时通票在什么情况下更划算，无论从东京东部还是西部出发，{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>东京 3 天行程（英文）</Link>都适用。市区内该坐地铁、JR 还是用交通卡，以及每天的交通费，请看
            <Link href="/zh-cn/guides/transport/tokyo-transportation" style={linkStyle}>东京交通攻略</Link>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "成田机场出租车：前往东京的固定车费（英文）" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "东京机场出租车、利木津巴士和列车比较（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "东京机场利木津巴士：成田和羽田票价 2026（英文）" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行是否划算" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域比较 2026（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京 3 天行程 2026：预订项目及顺序（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>根据目的地车站选择并购买车票</h2>
            <p className={styles.ctaBannerDesc}>
              上野、日暮里或浅草：Skyliner。东京站、新宿、涩谷或横滨：N&apos;EX。两种车票均为指定班次的指定席车票，付款前请确认所选日期对应的取消政策。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 购买 Skyliner 车票 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                N&apos;EX 往返车票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
