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
    feature: "酒店在这附近就乘",
    skyliner: "上野、日暮里无需换乘；浅草和东京东部其他地区再换乘一小段",
    nex: "东京站、品川、涩谷、新宿、横滨无需换乘，持 JR Pass 可免费乘坐",
  },
  { feature: "运营商", skyliner: "京成电铁（私营铁路）", nex: "JR 东日本" },
  {
    feature: "成人单程票价",
    skyliner: "¥2,580（票价 ¥1,280＋Liner 券 ¥1,300）；使用 IC 卡 ¥2,567",
    nex: "东京 ¥3,140；品川、涩谷、新宿 ¥3,330；横滨 ¥4,480（普通车厢）",
  },
  {
    feature: "外国游客优惠",
    skyliner: "网上购票的 Skyliner 优惠票：单程 ¥2,310，往返 ¥4,500",
    nex: "N'EX 东京往返车票：14 天内乘坐 2 次 ¥5,200（持外国护照者）",
  },
  {
    feature: "官方公布的最短时间",
    skyliner: "第 2·3 航站楼 → 日暮里 36 分钟；到上野 41 分钟",
    nex: "成田机场 → 东京站 53 分钟",
  },
  {
    feature: "无需换乘可到",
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
    nex: "指定席，另有同价的自由席车票，可坐普通车厢的任何空位",
  },
  {
    feature: "大件行李",
    skyliner: "每节车厢都有行李区（宽 1.52 米），装有摄像头",
    nex: "大件行李区，无需预约、先到先用；另有行李架",
  },
  { feature: "免费 Wi-Fi", skyliner: "有（KEISEI FREE Wi-Fi）", nex: "有" },
  { feature: "电源插座", skyliner: "每个座位", nex: "每个座位" },
  {
    feature: "JR Pass",
    skyliner: "不能乘坐，私营铁路需付全价",
    nex: "可以乘坐，普通车厢指定席无需另付费用",
  },
  { feature: "开始售票", skyliner: "乘车日前 1 个月", nex: "乘车日前 1 个月" },
];

const alternativeRows = [
  {
    option: "京成 Skyliner",
    time: "日暮里 36 分钟，上野 41 分钟",
    fare: "¥2,580（网上优惠 ¥2,310）",
    note: "到东京东部最快，保证有座位",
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
    fare: "只需基本票价，无需 ¥1,300 Liner 券",
    note: "与 Skyliner 同为成田 Sky Access 线，普通通勤车厢座位",
    checked: CHECKED,
  },
  {
    option: "机场利木津巴士",
    time: "时刻表上到东京站 1 小时 40 分钟",
    fare: "东京站 ¥3,100；新宿、涩谷 ¥3,600",
    note: "行李舱可放 2 件行李，停靠酒店；受交通状况影响",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "上野", pick: "Skyliner", note: "终点站：从第 2·3 航站楼 41 分钟，无需换乘。" },
  {
    dest: "浅草",
    pick: "Access 特急（或 Skyliner＋地铁）",
    note: "京成 Access 特急无需换乘 50 分钟到浅草，也不用付 Liner 券。",
  },
  {
    dest: "东京站",
    pick: "N'EX",
    note: "53 分钟，无需换乘。京成标注 Skyliner＋JR 为 47 分钟，但不含在日暮里换乘的时间。",
  },
  { dest: "新宿", pick: "N'EX", note: "直达停靠，¥3,330；Skyliner 需在日暮里换乘 JR。" },
  {
    dest: "涩谷",
    pick: "N'EX",
    note: "直达停靠，¥3,330。按京成的数字，Skyliner＋JR 为 64 分钟，不含换乘时间。",
  },
  {
    dest: "池袋",
    pick: "Skyliner＋JR",
    note: "N'EX 不停池袋；京成标注 Skyliner＋JR 为 48 分钟，不含换乘时间。",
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
    a: `到 Skyliner 自己的停靠站是 Skyliner 更快：京成标注从成田机场第 2·3 航站楼到日暮里最快 36 分钟、到京成上野 41 分钟，每小时 3 班。JR 东日本最快的成田特快（N'EX）从成田机场到东京站 53 分钟。去东京站、新宿、涩谷或横滨，N'EX 无需换乘就能到达，而 Skyliner 需在日暮里换乘 JR，节省的时间可能在换乘时就没有了。于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实。`,
  },
  {
    q: "从成田机场出发，N'EX 和 Skyliner 哪个好？",
    a: `取决于你要去的车站：上野和日暮里乘 Skyliner，东京站、新宿、涩谷和横滨乘 N'EX。到 Skyliner 的两个停靠站，Skyliner 更快：京成标注从成田第 2·3 航站楼到日暮里 36 分钟、到京成上野 41 分钟；JR 东日本标注成田特快（N'EX，常写作 NEX）从成田机场到东京站 53 分钟。去东京站、新宿、涩谷或横滨，N'EX 无需换乘就能到达，而 Skyliner 需在日暮里换乘 JR。京成自己标注的 Skyliner＋JR 到东京站为 47 分钟，不含换乘时间。JR 东日本没有公布 N'EX 到新宿或涩谷的单一时间。36、41、53 分钟的数字于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实；Skyliner＋JR 的数字于 ${CHECKED} 在京成的线路页面核实。`,
  },
  {
    q: "Skyliner 和 N'EX 哪个更便宜？",
    a: `单程是 Skyliner 更便宜：到上野或日暮里 ¥2,580，用京成的网上优惠为 ¥2,310；N'EX 到东京站 ¥3,140，到新宿或涩谷 ¥3,330。持外国护照买往返，差距会缩小：京成网上往返 ¥4,500，JR 东日本的 N'EX 东京往返车票 ¥5,200，可在 14 天内去程和回程各乘一次，往返其东京区域内的任何 JR 车站。如果酒店在东京西部，Skyliner 还要加上从日暮里乘 JR 或地铁的票价，而这段票价已经包含在 N'EX 车票里。票价于 ${NEX_CHECKED} 在 keisei.co.jp 和 jreast.co.jp 核实。`,
  },
  {
    q: "JR Pass 可以乘坐 N'EX 吗？",
    a: `可以。JAPAN RAIL PASS 的适用范围页面列出 JR 集团所有特急列车，成田特快是 JR 东日本的特急列车，不在例外之列。JR 东日本表示持通票者可免费使用普通车厢指定席；绿色车厢不包含在内。Skyliner 是私营铁路京成的列车，仅凭 JR Pass 无法乘坐。自 2026 年 10 月 1 日起，7 日普通车厢 JR Pass 在官网购买为 ¥50,000，通过海外代理商购买为 ¥53,000。于 ${CHECKED} 在 japanrailpass.net 和 jreast.co.jp 核实。`,
  },
  {
    q: "Skyliner 需要提前购票吗？",
    a: `上车前需要座位车票，因为京成的 Skyliner 是全车指定席，但不必在出发前就买。座位在乘车日前 1 个月开售，当天京成也在机场车站的 Skyliner 售票柜台出售。提前购票可以用网上价 ¥2,310 代替 ¥2,580，也不用在柜台排队。Skyliner 每小时 3 班，某班售罄通常只需等下一班。于 ${CHECKED} 核实。`,
  },
  {
    q: "去新宿乘 Skyliner 还是 N'EX？",
    a: `N'EX。新宿是 N'EX 的停靠站，普通车厢无需换乘 ¥3,330。Skyliner 的终点是上野，去新宿就要带着行李在日暮里换乘 JR。如果你持有 N'EX 东京往返车票（¥5,200），回成田的那一程可以从不同车站出发，例如从东京站而不是新宿。JR 东日本的 N'EX 页面没有公布成田到新宿的单一时间，请查看你那班列车的时刻表。于 ${CHECKED} 核实。`,
  },
  {
    q: "从成田机场到东京最便宜的方式是什么？",
    a: `铁路是京成 Access 特急：它与 Skyliner 走同一条成田 Sky Access 线，但不用付 ¥1,300 的 Liner 券，无需换乘 50 分钟到浅草。代价是普通通勤车厢座位，不保证有座位，也没有专用行李区。如果要保证有座位，最便宜的是用京成网上优惠 ¥2,310 的 Skyliner。机场利木津巴士到东京站 ¥3,100、到新宿 ¥3,600（于 ${BUS_CHECKED} 核实），比两种列车都贵，但行李可以放在行李舱。`,
  },
  {
    q: "N'EX 东京往返车票可以先乘东京 → 成田吗？",
    a: `不可以。JR 东日本规定第一程必须是成田机场 → 东京区域，第二程是东京区域 → 成田机场，并在 14 天内使用；不能反过来。两个车站不必相同，所以可以在新宿下车、从东京站出发回程，也可以在区域内不出检票口换乘其他 JR 列车。只能在成田机场第 1 航站楼站或第 2·3 航站楼站出示护照领取。于 ${CHECKED} 核实。`,
  },
  {
    q: "航班延误、错过预订的列车怎么办？",
    a: `N'EX 方面，JR 东日本表示可在发车前在网上取消并重新预订座位；如果错过预订的列车，当天仍可乘坐之后的 N'EX 坐任何空位，该座位的持票人到来时需让座。Skyliner 方面，查阅的京成页面没有说明错过列车的规定，请在上车前向机场车站的 Skyliner 柜台询问。两条线路的指定席都对应特定班次，因此航班可能延误是订座时预留一些时间的主要原因。于 ${CHECKED} 核实。`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "酒店",
    label: "上野、浅草周边酒店",
    ctaLabel: "查看上野酒店价格 →",
    why: "如果你乘 Skyliner，它通往的就是东京这一侧：京成标注从成田机场第 2·3 航站楼到上野 41 分钟。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "通票",
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看地铁通票 →",
    why: "两种机场车票都不能乘坐东京 Metro 或都营地铁；这张通票可以，有效期 24、48 或 72 小时。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "航班延误时，需要在到达大厅更改已订的座位，而在网上更改需要在上车前就有上网套餐。",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "东京站、丸之内周边酒店",
    ctaLabel: "在 Klook 查看酒店价格 →",
    why: "如果你乘 N'EX，这是它的第一个停靠站：JR 东日本标注从成田机场到东京站最快 53 分钟，无需换乘。",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "行李配送（东京酒店 ⇔ 成田／羽田）",
    ctaLabel: "查看酒店 ⇔ 机场配送 →",
    why: "两种列车都有行李区，但起点和终点的楼梯与换乘还得自己搬行李。从酒店寄出，行李箱会在成田或羽田等你；酒店的收件截止时间请在商品页确认。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送指南（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "Skyliner 和 N'EX 比较" }];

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
            京成 Skyliner 开往上野，成田特快 N&apos;EX 开往东京站、新宿、涩谷和横滨。按酒店最近的车站来选即可；票价、时间和车票规定都取自两家运营商的官网。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票价，标注核实日期", "按目的地比较"].map((t) => (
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
            <strong>Skyliner 和 N&apos;EX 哪个好：到京成 Skyliner 自己的停靠站，Skyliner 又快又便宜，从成田第 2·3 航站楼到上野 41 分钟、¥2,580（网上购票 ¥2,310）；成田特快（N&apos;EX）到东京站则是 53 分钟、¥3,140。</strong>去东京站、新宿或涩谷（无需换乘 ¥3,330，Skyliner 需在日暮里换乘 JR）、横滨（¥4,480），或者持有 JR Pass 时，请乘 N&apos;EX；JR Pass 可以乘坐 N&apos;EX，但不能乘坐 Skyliner。持外国护照买往返，Skyliner 网上往返 ¥4,500，N&apos;EX 东京往返车票 ¥5,200。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["成田 → 东京", "成人单程票价", "最短时间", "无需换乘可到", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["结论", "Skyliner，到东京比 N'EX 便宜 ¥560", "到自己的停靠站是 Skyliner（41 分钟 vs 53 分钟）", "上野一带：Skyliner；东京站、新宿、涩谷、横滨：N'EX", "只有 N'EX"],
                    ["京成 Skyliner", "¥2,580（网上 ¥2,310）", "到上野 41 分钟；到日暮里 36 分钟", "日暮里、京成上野", "不能乘坐"],
                    ["成田特快（N'EX）", "东京 ¥3,140；新宿、涩谷 ¥3,330；横滨 ¥4,480", "到东京站 53 分钟", "东京、品川、涩谷、新宿、横滨", "可以乘坐，指定席免费"],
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

        <KlookSameDayCards heading="抵达当天一起预订" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>结论</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>京成 Skyliner ¥2,580（网上购票 ¥2,310），从成田第 2·3 航站楼到上野最快 41 分钟；JR 成田特快（N&apos;EX，常写作 NEX）到东京站 ¥3,140、53 分钟</strong>，到新宿和涩谷无需换乘 ¥3,330。{" "}
              <strong>上野、日暮里 → Skyliner；东京站、新宿、涩谷 → N&apos;EX</strong>，JR Pass 可以乘坐 N&apos;EX，但不能乘坐 Skyliner。Skyliner 的数字取自 keisei.co.jp，N&apos;EX 的数字取自 jreast.co.jp，均于 {NEX_CHECKED} 核实。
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
                <p className={styles.verdictStatLabel}>往返，持外国护照</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200／Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX，免费订座</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              知道要去哪个车站，就能决定乘哪一班。两种车票都是特定班次的座位车票，如果提前购买，请选择与你的车站对应的那一种：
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
              本页不列 Klook 价格，请在商品页查看所选日期的金额和取消规定。也想比较巴士和出租车？{" "}
              <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田机场到东京市区交通</Link>比较了成田和羽田的所有交通方式。要从羽田出发离开？两种列车都不到羽田，请看{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>成田到羽田交通指南（英文）</Link>中的直达巴士和直通列车。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            上车前就需要上网？成田每个航站楼都有 SIM 卡自动售卖机，大多数 SIM 卡柜台营业时间为 07:00–21:00：请看{" "}
            <Link href="/zh-cn/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>成田机场 SIM 卡</Link>表格中各航站楼的柜台、楼层和营业时间。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>从成田出发，Skyliner 和 N&apos;EX 哪个好？</h2>
          <p className={styles.bodyText}>
            <strong>东京东部选 Skyliner，西部和横滨选 N&apos;EX；没有哪一种在所有地方都更好。</strong>两条线路几乎不重叠。Skyliner 在京成自己的线路上直达日暮里和京成上野，不去其他地方；N&apos;EX 走 JR 线路到东京、品川、涩谷和新宿，开往大船的班次继续到武藏小杉、横滨、户冢和大船。
          </p>
          <p className={styles.bodyText}>
            所以要问的不是“哪班车更快”，而是“哪班车无需换乘就到我的车站”。住新宿却乘 Skyliner，票价较低，但要拖着大行李箱在日暮里换乘；住上野却乘 N&apos;EX，到东京站要多付 ¥560。如果你持有 JR Pass，乘 N&apos;EX 无需另付费用，乘 Skyliner 则要付全价，通常这样就能决定。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>逐项比较</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 逐项比较</h2>
          <p className={styles.bodyText}>
            到上野为止，Skyliner 在时间和票价上都更有优势：41 分钟 ¥2,580，N&apos;EX 到东京站则是 53 分钟 ¥3,140。N&apos;EX 更有优势的只有 Skyliner 无法无需换乘直达的地方：东京站、新宿、涩谷和横滨。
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
            最后核实：{SKYLINER_CHECKED_ISO}（Skyliner）和 {NEX_CHECKED_ISO}（N&apos;EX 票价与时间）。资料来源：{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京成 Skyliner 票价</a>、
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Skyliner 优惠票</a>、
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR 东日本 N&apos;EX 车票</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            于 {CHECKED} 核实，两种列车的票价和时间于 {NEX_CHECKED} 再次核实：Skyliner 的票价、座位和开售时间取自京成的日文车票页面和英文 FAQ，优惠和 36 分钟取自 Skyliner 优惠票页面，班次和到上野 41 分钟取自 Skyliner 介绍页面，Wi-Fi 取自 KEISEI FREE Wi-Fi 页面。N&apos;EX 票价取自 JR 东日本的 N&apos;EX 车票页面，该页面说明全年同价；儿童的票价和指定席费用为半价。53 分钟、停靠站、行李区和插座取自 N&apos;EX 介绍页面，往返车票和 Wi-Fi 取自 N&apos;EX 东京往返车票页面。JR Pass 的适用范围取自 japanrailpass.net。价格可能变动，购票时请再确认。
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
          heading="乘机场列车时还要预订什么？"
          intro="列车只把你送到车站；抵达当天剩下的是车站附近的住宿，以及寄送行李箱的方式。上野酒店、地铁通票和 eSIM 在页面上方的卡片中。这些都可以用购买车票的同一个 Klook 账号预订。本页不列价格，请在各商品页查看当前金额。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按目的地</span>
          <h2 className={styles.sectionTitle}>按酒店位置应该乘哪一班？</h2>
          <p className={styles.bodyText}>
            上野和日暮里乘 Skyliner；东京站、新宿、涩谷和横滨乘 N&apos;EX。池袋和浅草两种列车都不停，但更便宜的京成选项更划算。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["住在附近", "乘坐", "原因"].map((h) => (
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
            Skyliner＋JR 的时间和 Access 特急的时间取自京成的线路页面，从成田机场第 2·3 航站楼出发计算，于 {CHECKED} 核实；京成注明不含换乘时间。JR 东日本的 N&apos;EX 页面只公布到东京站 53 分钟，因此新宿、涩谷和横滨不列 N&apos;EX 时间。还没决定住哪个区域？{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>东京住宿区域指南（英文）</Link>比较了各个区域。
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>其他选择</span>
          <h2 className={styles.sectionTitle}>成田还有哪些交通方式：Access 特急还是利木津巴士？</h2>
          <p className={styles.bodyText}>
            Access 特急是最便宜的列车（无需 ¥1,300 Liner 券，到浅草 50 分钟）；利木津巴士是唯一能把行李箱放进行李舱的选择（东京站 ¥3,100）。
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
            列车各行取自 keisei.co.jp 和 jreast.co.jp。巴士一行取自运营商 limousinebus.co.jp 的线路页面，是为{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>成田和羽田机场利木津巴士票价指南（英文）</Link>于 {BUS_CHECKED} 核实的数字，该指南列出所有线路和 2 件行李的规定。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 哪个更便宜？</h2>
          <p className={styles.bodyText}>
            <strong>单程是 Skyliner：¥2,580，网上购票 ¥2,310；N&apos;EX 到东京站 ¥3,140。</strong>Skyliner 票价是基本票价 ¥1,280 加 ¥1,300 的 Liner 券（基本票价用 IC 卡支付为 ¥2,567），儿童 ¥1,290。N&apos;EX 普通车厢到东京 ¥3,140，到品川、涩谷或新宿 ¥3,330，到横滨 ¥4,480。
          </p>
          <p className={styles.bodyText}>
            买往返差距会缩小。京成网上往返 ¥4,500（儿童 ¥2,240），只能在两个机场车站兑换。JR 东日本的 N&apos;EX 东京往返车票限持外国护照者购买，¥5,200（儿童 ¥2,600）：去程和回程各一次，14 天内有效；普通往返票价为东京 ¥6,280、新宿或涩谷 ¥6,660、横滨 ¥8,960。由于这张票在其东京区域内不出检票口就能到任何 JR 车站，酒店在西部时，加上 Skyliner 从日暮里起的票价后，¥5,200 的 N&apos;EX 车票到酒店的总花费可能更便宜。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以乘坐 N&apos;EX 吗？</h2>
          <p className={styles.bodyText}>
            <strong>可以。N&apos;EX 是 JR 东日本的特急列车，JAPAN RAIL PASS 可以乘坐 JR 集团所有特急列车；Skyliner 不能乘坐。</strong>通票自己的适用范围页面列出了例外（NOZOMI 和 MIZUHO、GranClass，以及直通列车的非 JR 区段），成田特快不在其中。JR 东日本表示持通票者可在售票处、指定席售票机或网上免费预订普通车厢指定席；绿色车厢不包含在内。
          </p>
          <p className={styles.bodyText}>
            自 2026 年 10 月 1 日起，通过代理商购买的价格上调：7 日普通车厢 JR Pass 在官网为 ¥50,000，海外代理商为 ¥53,000。是否划算要看整个行程，而不只是机场这一段。{" "}
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 指南</Link>有计算工具。于 {CHECKED} 在 japanrailpass.net 和 jreast.co.jp 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>Skyliner 需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            <strong>上车前需要座位车票，但不必在出发前就买。</strong>京成的 Skyliner 是全车指定席，座位在乘车日前 1 个月开售，当天也在机场车站的 Skyliner 售票柜台出售。每小时 3 班，某班售罄通常只需等下一班，不必放弃 Skyliner。
          </p>
          <p className={styles.bodyText}>
            提前购票实际换来的是价格和排队时间：网上 ¥2,310 而不是柜台的 ¥2,580，用电子票而不用在到达车站排队。N&apos;EX 也一样，座位 1 个月前开售；如果不想固定班次，也有同价的自由席车票。两者的往返车票都必须在成田机场车站领取。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新宿</span>
          <h2 className={styles.sectionTitle}>去新宿乘 Skyliner 还是 N&apos;EX？</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX：新宿是它的停靠站，无需换乘 ¥3,330。</strong>{" "}
            Skyliner 的终点是上野，去新宿要在日暮里换乘 JR：车票更便宜，但要多乘一班车，还要带着行李换乘。涩谷也是同样的道理，N&apos;EX 同样直达，¥3,330。如果你持外国护照、14 天内会从成田离开，请先比较 ¥5,200 的往返车票。于 {CHECKED} 核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省钱</span>
          <h2 className={styles.sectionTitle}>从成田机场到东京最便宜的方式是什么？</h2>
          <p className={styles.bodyText}>
            <strong>铁路是京成 Access 特急：与 Skyliner 同一条线路但不用付 ¥1,300 的 Liner 券，无需换乘 50 分钟到浅草。</strong>代价是没有保证座位和行李区，高峰时段的通勤列车带着大行李箱确实不方便。如果要保证有座位，最便宜的是网上购票 ¥2,310 的 Skyliner。机场利木津巴士到东京站 ¥3,100、到新宿 ¥3,600，比两种列车都贵，但它是唯一能把行李交出去的选择；{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>利木津巴士指南（英文）</Link>列出所有线路。列车数字于 {CHECKED} 核实，巴士数字于 {BUS_CHECKED} 核实。
          </p>
          <p className={styles.bodyText}>
            进入市区后，两种机场车票都不能乘坐东京 Metro 或都营地铁。{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>东京地铁通票指南</Link>算出 24／48／72 小时通票什么时候划算，{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>东京 3 天行程（英文）</Link>从东京东部或西部出发都适用。市区内该坐地铁、JR 还是用交通卡，以及每天的交通费，请看
            <Link href="/zh-cn/guides/transport/tokyo-transportation" style={linkStyle}>东京交通攻略</Link>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "成田机场出租车：到东京的定额车费（英文）" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "东京机场出租车、利木津巴士和列车比较（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "东京机场利木津巴士：成田和羽田票价 2026（英文）" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行是否划算" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域比较 2026（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京 3 天行程 2026：预订什么、按什么顺序（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>按你的车站购买对应的列车车票</h2>
            <p className={styles.ctaBannerDesc}>
              上野、日暮里或浅草：Skyliner。东京站、新宿、涩谷或横滨：N&apos;EX。两种都是特定班次的座位车票，付款前请确认所选日期的取消规定。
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
