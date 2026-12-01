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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { kyotoArrivalShinkansenPrep, shinkansenTokyoKyoto, tokyoToKyotoTripPrep } from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-kyoto) section by section as of
// 2026-12-01 (task jtk-20261201-TR02): same sections, tables, FAQ (8) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 东京到京都新干线 — the phrase Simplified Chinese results use for this route
// (ekitan.com/zh-cn "东京至京都新干线票价及订票方式", japan-bullettrain.com/zh-cn; 东京去京都 results
// lead with the same pages).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-kyoto";
const TITLE = "东京到京都新干线 2026：票价、车程时间与最便宜的方式";
const H1 = "东京去京都怎么走 2026：新干线票价、车程时间与最便宜的方式";
const DESC =
  "东京到京都新干线：希望号指定席 ¥13,970、约 2 小时 15 分，夜行巴士 ¥2,500 起，JR Pass 只走一次往返不划算。";

const CHECKED = dateLabel("2026-11-07", LOCALE);

const NOZOMI_RESERVED = "¥13,970";
const HIKARI_RESERVED = "¥13,650";
const NON_RESERVED = "¥13,320";
const NOZOMI_GREEN = "¥18,840";
const HIKARI_GREEN = "¥18,520";
const NOZOMI_TICKET = "¥4,960";
const BUS_FROM = "¥2,500";
const ROUND_TRIP_NOZOMI = "¥27,940";
const ROUND_TRIP_HIKARI = "¥27,300";

const SMARTEX_SOURCE = `smartEX 票价表（2025 年 4 月 1 日版），${CHECKED}核实`;

const SHINKANSEN_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const optionsTable = [
  {
    option: "希望号新干线",
    time: "约 2 小时 15 分",
    price: `指定席 ${NOZOMI_RESERVED}`,
    best: "大多数旅客：最快的列车，只比光号贵 ¥320",
    source: `时间：JR东海 Tours。票价：${SMARTEX_SOURCE}`,
  },
  {
    option: "光号新干线",
    time: "约 2 小时 40 分",
    price: `指定席 ${HIKARI_RESERVED}`,
    best: "持 JR Pass 的旅客，无需另付费用",
    source: `时间：JR东海 Tours。票价：${SMARTEX_SOURCE}`,
  },
  {
    option: "回声号新干线",
    time: "约 3 小时 40 分",
    price: `指定席 ${HIKARI_RESERVED}`,
    best: "很少值得选：票价与光号相同，却慢 1 小时",
    source: `时间：JR东海 Tours。票价：${SMARTEX_SOURCE}`,
  },
  {
    option: "夜行巴士，每排 4 座（Seishun Eco Dream）",
    time: "约 7–8 小时",
    price: "¥3,300–¥12,500；限量 Super Tokuwari 票价 ¥2,500–¥2,900",
    best: "票价最低，还能省下一晚住宿",
    source: `票价：西日本JR巴士，${CHECKED}核实。时间：JR巴士关东时刻表（2025 年 4 月 1 日修订）`,
  },
  {
    option: "夜行巴士，每排 3 座（Grand Dream）",
    time: "约 7–8 小时",
    price: "¥5,000–¥14,500；限量 Tokuwari 票价 ¥4,400–¥14,000",
    best: "夜间出行，座位更宽敞",
    source: `票价：西日本JR巴士，${CHECKED}核实。时间：JR巴士关东时刻表（2025 年 4 月 1 日修订）`,
  },
];

const seatTable = [
  { seat: "自由席", nozomi: NON_RESERVED, hikari: NON_RESERVED, note: "不保证有座位" },
  { seat: "普通车厢指定席", nozomi: NOZOMI_RESERVED, hikari: HIKARI_RESERVED, note: "指定列车上的固定座位" },
  { seat: "绿色车厢（Green Car）", nozomi: NOZOMI_GREEN, hikari: HIKARI_GREEN, note: "只有指定席，座位更宽" },
];

const passTable = [
  { days: "7 日", agent: "¥53,000", site: "¥50,000" },
  { days: "14 日", agent: "¥84,000", site: "¥80,000" },
  { days: "21 日", agent: "¥105,000", site: "¥100,000" },
];

const nozomiAllReservedPeriods = [
  "2026 年 11 月 21 日至 23 日",
  "2026 年 12 月 25 日至 2027 年 1 月 5 日",
  "2027 年 1 月 9 日至 11 日",
  "2027 年 3 月 20 日至 22 日",
];

const faqItems: FaqItem[] = [
  {
    q: "从东京到京都最便宜的方式是什么？",
    a: `夜行高速巴士。西日本JR巴士公布每排 4 座的 Seishun Eco Dream 限量 Super Tokuwari 票价为 ¥2,500–¥2,900，同一班车的普通票价按日期为 ¥3,300–¥12,500。${CHECKED}核实。低价票数量有限，购买后不能更改。`,
  },
  {
    q: "乘新干线去京都可以用 JR Pass 吗？",
    a: `可以乘坐光号和回声号，无需另付费用。仅凭 JR Pass 无法乘坐希望号。持票人购买专用车票即可乘坐希望号，东京到京都为 ${NOZOMI_TICKET}，每次乘坐需要 1 张，而且只能在日本境内购买。`,
  },
  {
    q: "东京到京都新干线要多久？",
    a: "根据 JR东海 Tours，希望号约 2 小时 15 分、光号约 2 小时 40 分、回声号约 3 小时 40 分。三种列车都行驶在同一条东海道新干线上，不用换乘。",
  },
  {
    q: "希望号比光号快吗？",
    a: `是的，停站更少，约快 25 分钟。smartEX 的指定席票价为希望号 ${NOZOMI_RESERVED}、光号 ${HIKARI_RESERVED}，相差 ¥320。没有专用车票时，仅凭 JR Pass 无法乘坐希望号。`,
  },
  {
    q: "从东京到京都可以坐夜行巴士吗？",
    a: "可以。JR巴士关东与西日本JR巴士运营的 Dream 号在夜间从东京站发车，第二天清晨到达京都站乌丸口。按 2025 年 4 月 1 日修订的时刻表，东京到京都约需 7 至 8 小时，到达时间为 05:16 至 07:02。时刻会调整，订票前请确认出行日期的班次。",
  },
  {
    q: "可以用日本境外发行的信用卡买新干线车票吗？",
    a: "可以，在 smartEX 购买，日本境内外都能订票。可以使用 Visa、Mastercard、JCB、American Express、Diners Club 和 Discover。信用卡必须支持 3-D Secure，借记卡或预付卡可能被发卡机构拒绝。发卡机构可能另收境外交易手续费。",
  },
  {
    q: "东京到京都新干线可以提前多久购票？",
    a: "smartEX 从乘车日 1 年前的上午 5:30 开始售票，直到发车前 4 分钟。持 JR Pass 的旅客可从列车出发 1 个月前的上午 10:00 起预约座位。",
  },
  {
    q: "东京到京都新干线票价会涨吗？",
    a: "希望号指定席会涨。JR东海与 JR西日本于 2026 年 10 月 16 日宣布，2027 年 7 月 1 日起购买的东京到京都指定席费用将上调 ¥700。自由席费用不变。绿色车厢费用从 2027 年 12 月 15 日起的乘车上调。",
  },
];

const kyotoArrivalItems = [
  withKlookLocale(kyotoArrivalShinkansenPrep[0], LOCALE, {
    label: "京都站周边酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    why: "新干线停靠京都站，下车后几分钟内就能寄放行李。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[1], LOCALE, {
    label: "四条河原町周边酒店",
    ctaLabel: "在 Klook 查看四条河原町酒店 →",
    why: "如果晚上想去餐厅和祇园，而不是第二天一早赶车，这一带是更合适的住宿区域。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[2], LOCALE, {
    label: "京都一日精华巴士游",
    ctaLabel: "查看京都巴士一日游 →",
    why: "金阁寺、伏见稻荷和岚山分散在市区不同方向，参加导览一日游就不用逐一安排换乘。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[3], LOCALE, {
    label: "京都与奈良一日游（清水寺、伏见稻荷、奈良公园）",
    ctaLabel: "查看京都与奈良一日游 →",
    why: "一次预订就能游览清水寺、伏见稻荷和奈良公园，适合乘车抵达后的第一个完整日。",
  }),
];

const tripPrepItems = [
  withKlookLocale(tokyoToKyotoTripPrep[0], LOCALE, {
    label: "东京 → 京都新干线车票",
    ctaLabel: "查看东京 → 京都车票 →",
    why: "按日期和座位等级销售，出发前就能选好列车，并定下看富士山的 E 座。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[1], LOCALE, {
    label: "京都站周边酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    why: "新干线停靠这里，夜行巴士也在这里下客，几分钟内就能寄放行李。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[2], LOCALE, {
    label: "四条河原町周边酒店",
    ctaLabel: "在 Klook 查看四条河原町酒店 →",
    why: "如果晚上想去餐厅和祇园，而不是第二天一早赶车，这一带是更合适的住宿区域。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[3], LOCALE, {
    label: "京都伏见稻荷大社小团徒步导览",
    ctaLabel: "查看伏见稻荷徒步导览 →",
    why: "从京都站乘 JR 很快就到，是最容易配合抵达时间安排的半日导览。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[4], LOCALE, {
    label: "岚山竹林清晨徒步导览",
    ctaLabel: "查看岚山徒步导览 →",
    why: "清晨出发，请安排在第一个完整日的早上，而不是列车抵达的那一天。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[5], LOCALE, {
    label: "京都一日精华巴士游",
    ctaLabel: "查看京都巴士一日游 →",
    why: "金阁寺、伏见稻荷和岚山分散在市区不同方向，参加导览一日游就不用逐一安排换乘。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[6], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
    why: "从在京都站下车那一刻起，实时地图和二维码车票都需要上网。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京去京都怎么走" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoToKyotoPage({ updated }: { updated: PageUpdated }) {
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
            该买哪种列车和座位、什么时候购票，以及到达京都前要先安排好什么。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "JR 与巴士票价（标注核实日期）", "看富士山的座位", "该预订什么"].map((t) => (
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
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>东京 → 京都</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最快</p>
                <p className={styles.verdictStatValue}>希望号，约 2 小时 15 分，{NOZOMI_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜</p>
                <p className={styles.verdictStatValue}>夜行巴士，{BUS_FROM} 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR Pass</p>
                <p className={styles.verdictStatValue}>7 日 ¥53,000：只走一次往返不划算</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>东京到京都</strong>乘希望号新干线<strong>约 2 小时 15 分</strong>，在 JR 的 smartEX 购买单程指定席为{" "}
              <strong>{NOZOMI_RESERVED}</strong>（成人、普通时期，{CHECKED}核实）。最便宜的方式是夜行高速巴士，按西日本JR巴士的限量最低票价计算
              <strong> {BUS_FROM} 起</strong>。7 日 JR Pass 通过海外代理商购买为 <strong>¥53,000</strong>，只走一次东京到京都往返并不划算，smartEX
              往返只要 {ROUND_TRIP_NOZOMI}。本页介绍从东京往西的行程；从京都站出发的回程请看{" "}
              <Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
                京都到东京新干线
              </Link>
              指南。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看东京 → 京都车票 →
              </KlookLink>
              <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 JR Pass 价格 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="与车票一起预订"
          heading="订好座位时，一并预订京都的酒店与导览"
          intro="列车终点是京都站。到达后入住的酒店，以及游览分散在市区各处景点的导览一日游，都可以在买车票时一起安排。"
          items={kyotoArrivalItems}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>从东京到京都怎么去最好？</h2>
          <p className={styles.bodyText}>
            对大多数人来说是希望号指定席：最快、不用换乘，而且只比光号贵 ¥320。持 JR Pass 请乘光号；比起一晚的睡眠更在意票价，就选夜行巴士。以下价格均为成人 1 名单程，{CHECKED}核实。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["交通方式", "时间", "价格", "适合谁", "资料来源与核实日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {optionsTable.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.ftEsim}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.tdBestFor}>{row.best}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            价格可能变动，购买前请再确认。在来线列车与租车未列入，因为无法确认这条路线的运营方公布数字。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新干线票价</span>
          <h2 className={styles.sectionTitle}>东京到京都新干线票价多少？</h2>
          <p className={styles.bodyText}>
            在 smartEX 购买，希望号指定席 <strong>{NOZOMI_RESERVED}</strong>，光号或回声号 <strong>{HIKARI_RESERVED}</strong>。指定席和绿色车厢在淡季便宜 ¥200，旺季加 ¥200，最旺季加 ¥400。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["座位", "希望号", "光号／回声号", "内容"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatTable.map((row) => (
                    <tr key={row.seat}>
                      <td className={styles.tdProvider}>{row.seat}</td>
                      <td className={styles.tdPrice}>{row.nozomi}</td>
                      <td className={styles.tdPrice}>{row.hikari}</td>
                      <td className={styles.tdBestFor}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            成人、单程、普通时期。资料来源：{SMARTEX_SOURCE}。
          </p>
          <p className={styles.bodyText}>
            在车站售票处购买会稍贵一些。以{" "}
            <Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              东京到大阪新干线
            </Link>
            为例，JR 公布的希望号指定席为 ¥14,720，smartEX 为 ¥14,520，因此到京都也请预留约 ¥200 的差价。JR 没有以可读取的表格公布东京到京都的车站票价，所以本页不列出。
          </p>
          <p className={styles.bodyText}>
            <strong>2027 年票价调整。</strong>JR东海与 JR西日本于 2026 年 10 月 16 日宣布，2027 年 7 月 1 日起购买的东京到京都希望号指定席费用将上调 ¥700。自由席不变，绿色车厢费用从 2027 年 12 月 15 日起的乘车上调。
          </p>
          <p className={styles.bodyText}>
            <strong>在 smartEX 使用日本境外发行的银行卡。</strong>smartEX 接受 Visa、Mastercard、JCB、American Express、Diners Club 和 Discover，在日本境外也能订票。信用卡必须支持 3-D Secure，借记卡或预付卡可能被拒绝。如果你的卡无法注册，Klook 也按日期和座位等级销售同一路线。新干线指南中的{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线购票方式（英文）
            </Link>
            对比表，从付款、选座和退票方面比较 smartEX、车站售票处、Klook 与 JR Pass。
          </p>
          <p className={styles.bodyText}>
            还要继续往西？{" "}
            <Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              东京到大阪新干线指南
            </Link>
            介绍下一站，{" "}
            <Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到东京新干线指南
            </Link>
            介绍回程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 选择列车和座位 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预约座位</span>
          <h2 className={styles.sectionTitle}>东京到京都新干线需要预约座位吗？</h2>
          <p className={styles.bodyText}>
            大多数日子不需要，但我们建议预约。Klook 的路线页面在 2026 年 11 月 13 日显示 433 班列车，从 06:00 到 21:31，下一班车通常不用等太久。指定席 {NOZOMI_RESERVED}，只比希望号自由席贵 ¥650，JR东海也建议想确保座位的旅客购买指定席。
          </p>
          <p className={styles.bodyText}>
            以下日期没有选择：希望号全车都是指定席，只有光号和回声号保留自由席车厢，JR东海提醒这些车厢可能非常拥挤。{CHECKED}核实：
          </p>
          <ul className={styles.bodyList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}><strong>{period}</strong></li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            其他日子，自由席车厢为希望号 1–2 号车、光号 1–5 号车、回声号 1–6 号和 13–16 号车，JR东海表示可能变动。超大行李需要购买带行李放置区的指定席，详见{" "}
            <Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到东京新干线指南
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass 规则</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以乘坐希望号吗？</h2>
          <p className={styles.bodyText}>
            仅凭 JR Pass 无法乘坐。JR 表示 JR Pass 不适用于希望号和瑞穗号的任何座位，请乘坐 JR Pass 适用的光号或回声号，这些列车预约座位也无需另付费用。
          </p>
          <p className={styles.bodyText}>
            想乘希望号，请购买持 JR Pass 旅客专用的希望号附加车票。东京或品川到京都为 <strong>{NOZOMI_TICKET}</strong>，绿色车厢、指定席和自由席同价，每次乘坐需要 1 张。乘车日 1 个月前开售，只能在日本境内的 JR 售票机、售票处和部分旅行社购买。{CHECKED}核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass 测算</span>
          <h2 className={styles.sectionTitle}>只走东京到京都，JR Pass 是否划算？</h2>
          <p className={styles.bodyText}>
            不划算，只走一次东京到京都往返并不划算。在 smartEX 买两张指定席，希望号 {ROUND_TRIP_NOZOMI}、光号 {ROUND_TRIP_HIKARI}，远低于最便宜的 JR Pass。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["普通车厢 JR Pass", "海外代理商", "官方网站"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passTable.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days}</td>
                      <td className={styles.tdPrice}>{row.agent}</td>
                      <td className={styles.tdPrice}>{row.site}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            成人价格，japanrailpass.net，{CHECKED}核实。海外代理商价格为兑换券（Exchange Order）价格。
          </p>
          <p className={styles.bodyText}>
            同一周还有更多铁路行程，例如广岛或金泽时，JR Pass 才开始划算。我们的{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 指南（英文）
            </Link>
            可以按你的路线测算是否划算。
          </p>
          <KlookLink
            href={JR_PASS_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-flex" }}
          >
            通过 Klook 购买 JR Pass →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省钱方案</span>
          <h2 className={styles.sectionTitle}>从东京去京都最便宜怎么走？</h2>
          <p className={styles.bodyText}>
            乘夜行高速巴士，<strong>{BUS_FROM} 起</strong>。这是西日本JR巴士每排 4 座 Seishun Eco Dream 的 Super Tokuwari 票价。该票价座位有限、仅限成人，购买后不能更改。同一班车的普通票价按日期为 ¥3,300–¥12,500。
          </p>
          <ul className={styles.bodyList}>
            <li><strong>运营方：</strong>JR巴士关东与西日本JR巴士，通过高速巴士网（Kousoku Bus Net）销售</li>
            <li><strong>座位：</strong>Seishun Eco Dream 每排 4 座；Grand Dream 每排 3 座，¥5,000 起（限量票价 ¥4,400）</li>
            <li><strong>日间巴士：</strong>西日本JR巴士公布 ¥2,700 起</li>
            <li><strong>开售时间：</strong>通常为乘车日 1 个月零 1 天前的 10:00</li>
          </ul>
          <p className={styles.bodyText}>
            按 2025 年 4 月 1 日修订的 JR巴士关东时刻表，巴士于 21:50 至 23:20 从东京站发车，约 7 至 8 小时后的 05:16 至 07:02 到达京都站乌丸口。酒店通常不能这么早入住，请提前想好行李寄放地点。票价于 {CHECKED} 在西日本JR巴士网站核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>车窗景色</span>
          <h2 className={styles.sectionTitle}>新干线哪一侧能看到富士山？</h2>
          <p className={styles.bodyText}>
            从东京去京都是右侧。JR东海建议<strong>普通车厢选 E 座、绿色车厢选 D 座</strong>，其富士山介绍页面也把富士山标在右侧。JR东海同时表示，受天气影响可能看不到富士山。{CHECKED}核实。要选座位字母必须购买指定席，乘自由席无法确保看到这片景色。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>到达前</span>
          <h2 className={styles.sectionTitle}>到达京都前应该先预订什么？</h2>
          <p className={styles.bodyText}>
            先订列车和第一晚的酒店，然后是有固定开始时间的导览行程。从东京乘希望号约 2 小时 15 分后到达京都，上午出发就能空出整个下午。如果乘夜行巴士到达，第一天上午的安排请轻松一些。
          </p>
          <p className={styles.bodyText}>
            选择住宿区域请看{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>
              京都住宿区域指南（英文）
            </Link>
            。{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>
              京都 3 日行程（英文）
            </Link>
            安排景点顺序，{" "}
            <Link href="/guides/transport/kyoto-transportation" style={linkStyle}>
              京都交通指南（英文）
            </Link>
            介绍巴士和电车。只有一天？本页比较交通方式，{" "}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>
              东京出发京都一日游（英文）
            </Link>
            则规划观光行程。如果两个城市共有五天，{" "}
            <Link href="/guides/attractions/japan-5-day-itinerary" style={linkStyle}>
              日本 5 日行程（英文）
            </Link>
            在东京住三晚后，于第 4 天乘这趟列车。
          </p>
        </section>

        <KlookTripPrep
          label="京都的头几天"
          heading="京都头几天要预订的项目"
          intro="同样的清单，按大多数行程需要的顺序排列：车票、酒店、导览一日游，最后是上网。"
          items={tripPrepItems}
        />

        <HotelStayBlock city="kyoto" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>出行提示</span>
          <h2 className={styles.sectionTitle}>东京到京都出行小贴士</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>京都站分南北两侧</p>
              <p className={styles.whoForDesc}>
                JR 夜行巴士停靠乌丸口，新干线检票口则在八条口。带着行李出发前，请先确认酒店在哪一侧。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>行李提前寄送</p>
              <p className={styles.whoForDesc}>
                用宅急便提前一天把大件行李从东京的酒店寄到京都，就能轻装出行，不用拖着行李箱穿过拥挤的车站。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>IC 卡不能乘新干线</p>
              <p className={styles.whoForDesc}>
                Suica 或 PASMO 不能支付新干线车费，需要另外购买新干线车票。可以在售票机、售票处购买，或出发前在线购票。
              </p>
            </div>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "东京出发京都一日游：列车、费用与行程（2026，英文）" },
            { href: "/guides/attractions/japan-5-day-itinerary", title: "日本 5 日行程：东京与京都逐日安排（2026，英文）" },
            { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线 2026：票价、车程时间与购票方式" },
            { href: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线 2026：票价、车程时间与购票方式" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽（2026）：光辉号时刻、座位与是否划算（英文）" },
            { href: "/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary", title: "东京、京都、大阪 7 日行程（2026，英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 日行程（2026）：两周逐日安排（英文）" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出发京都与奈良一日游（2026，英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：是否划算（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新干线指南 2026：车票、周游券与提示（英文）" },
            { href: "/guides/transport/kyoto-transportation", title: "京都交通（2026）：各景点路线与车费（英文）" },
            { href: "/guides/transport", title: "日本交通方式比较（英文）" },
            { href: "/guides/transport/kyoto-subway-bus-pass", title: "京都地铁巴士一日券是否划算？（2026，英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>正在规划日本铁路旅行？</h2>
            <p className={styles.ctaBannerDesc}>
              比较 JR Pass 与按区间单独购票，用 2026 年价格和实际路线示例确认 JR Pass 对你的行程是否划算。
            </p>
            <Link href="/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              阅读 JR Pass 指南（英文）→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
