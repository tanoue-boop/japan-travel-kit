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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import {
  japanWinterStayAreas,
  klookEsim,
  shirakawagoLightUpTripPrep,
  shirakawagoTakayamaKanazawaDayTour,
  shirakawagoWinterLightUpTakayamaNagoyaBusTour,
  takayamaShirakawagoNagoyaDayTrip,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { shirakawagoLightUp2027NagoyaTour } from "../../../../lib/klook-links-winter-hub";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/shirakawago-winter-light-up) section by section as
// of 2026-11-26 (task-jtk-20261126-TR03): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (shirakawa-go.gr.jp, nouhibus.co.jp
// and hokutetsu.co.jp, read 16 Nov 2026); nothing is added. Title term: 白川乡点灯 — the name
// gltjp.com/zh-hans and bring-you.info/zh-hans use. In the body the event is 夜间亮灯, per the
// Simplified style sheet; 浓飞巴士, 北陆铁道 and 白川乡观光协会 as on the 简体中文 winter itinerary.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/shirakawago-winter-light-up";
const TITLE = "白川乡点灯 2027：日期、预约与夜间亮灯巴士";
const H1 = "白川乡点灯 2027：日期、预约方式与合掌村夜间亮灯行程";
const DESC =
  "白川乡点灯 2027 只有 1 月 11、17、24、31 日四个晚上，完全预约制。比较名古屋出发的白川乡合掌村夜间亮灯行程，以及高山、金泽的亮灯巴士。";

// 11 Dec 2026 (task jtk-20261211-I01): status re-read with the English page (stays and both parking
// sales sold out, agency tours listed since 2 Dec); title already leads with 白川乡点灯 2027.
const OWN = dateLabel("2026-12-11", LOCALE);
const NOHI_FARE_READ = dateLabel("2026-11-06", LOCALE);

const COACH_URL = klookFor(shirakawagoWinterLightUpTakayamaNagoyaBusTour.url, LOCALE);
const SMALL_GROUP_URL = klookFor(shirakawagoLightUp2027NagoyaTour.url, LOCALE);
const KANAZAWA_DAY_URL = klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE);
const NAGOYA_DAY_URL = klookFor(takayamaShirakawagoNagoyaDayTrip.url, LOCALE);
const TAKAYAMA_HOTELS_URL = klookFor(japanWinterStayAreas[3].url, LOCALE);
const KANAZAWA_HOTELS_URL = klookFor(japanWinterStayAreas[2].url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Table 1: dates and the five ways in. First row is the answer. */
const wayRows = [
  {
    way: "目前最便捷的方式：夜间亮灯巴士观光团（巴士公司或旅行社）",
    deck: "巴士公司观光团：部分包含观景台门票。旅行社观光团：不包含",
    status: "巴士公司的观光团已于 2026 年 10 月 13 日至 11 月 2 日按活动日期陆续开放预订（浓飞巴士不设候补，空出的座位会重新出现在预订页面）；旅行社观光团自 2026 年 12 月 2 日起列在观光协会官网",
    book: "直接向巴士公司或旅行社预订，无需通过观光协会",
  },
  {
    way: "预订村内住宿",
    deck: "含",
    status: "已满额：抽签申请已于 10 月 31 日截止，2026 年 11 月 26 日 13:00 起追加开放的客房也已售罄",
    book: "观光协会官网",
  },
  {
    way: "自驾，预约停车位（见岛停车场）",
    deck: "不含",
    status: "已售罄：第一轮，以及 2026 年 12 月 1 日 13:00 开售的第二轮（每辆 ¥7,000（1–5 人）、¥10,000（6–10 人））",
    book: "观光协会官网，信用卡付款，不可退款",
  },
  {
    way: "乘坐出租车，提前预约停车位",
    deck: "不含",
    status: "停车位预约方式与自驾相同；活动当天，村内的出租车公司不提供服务",
    book: "先预约停车位，再预约出租车",
  },
  {
    way: "未预约直接前往",
    deck: "—",
    status: "不行：当天不出售入场券，自 15:30 起，未持入场券的游客不得通过入口检查点进入村内",
    book: "—",
  },
];

/** Table 2: ways to get there, on each operator's own figures. */
const routeRows = [
  {
    option: "Klook 名古屋出发夜间亮灯巴士观光团（途中游览飞驒高山）",
    time: "商品页面标注的行程时长为 12 小时 25 分钟，从名铁巴士中心出发",
    cost: "请在商品页查看计划日期的价格",
    book: "通过 Klook 预订；配有英语工作人员；商品页面显示，四个出团日期均保证成团",
  },
  {
    option: "Klook 名古屋出发小团夜间亮灯观光游",
    time: "一整天的行程；仅游览村内，不含观景台入场券",
    cost: "请在商品页查看计划日期的价格",
    book: "通过 Klook 预订；约九人小团，提供荣或名古屋站周边酒店接送",
  },
  {
    option: "浓飞巴士高山出发夜间亮灯巴士观光团",
    time: "14:40–15:40 出发，20:20–20:45 回到高山",
    cost: "¥13,000（含合掌造民家园门票与红豆汤）、¥14,000（含温泉券）、¥16,000（含观景台入场券）",
    book: "只能在浓飞巴士官网预订，每笔订单最多 6 人；不提供候补",
  },
  {
    option: "北陆铁道金泽出发夜间亮灯巴士观光团",
    time: "金泽 14:30 → 村内 16:30–19:50 → 金泽 21:50",
    cost: "成人 ¥18,500、儿童 ¥16,500，含观景台入场券",
    book: "北陆铁道官网或电话，每笔订单最多 4 人",
  },
  {
    option: "常规高速巴士（仅白天运行）",
    time: "金泽 1 小时 15 分钟；高山约 50 分钟",
    cost: `金泽成人 ¥2,800（北陆铁道）；高山 12 月 1 日起 ¥2,900（浓飞巴士，${NOHI_FARE_READ}查询）`,
    book: "实行指定席制；但从白川乡出发的末班车于 17:30 发车，此时亮灯活动尚未结束",
  },
];

/** Table 3: where to sleep. */
const stayRows = [
  {
    base: "高山",
    why: "浓飞巴士的夜间亮灯观光团从 JR 高山站旁的巴士中心出发，结束后返回同一地点，20:45 前回来",
    watch: "亮灯活动结束后，没有返回高山的常规巴士，因此，回程需搭乘浓飞巴士的夜间亮灯观光团",
  },
  {
    base: "金泽",
    why: "北陆铁道的夜间亮灯巴士从金泽站西口出发，21:50 返回；金泽位于北陆新干线沿线",
    watch: "21:50 才回到金泽，当晚住在金泽，不建议当晚再搭乘晚班列车前往下一个目的地",
  },
  {
    base: "白川乡合掌造民宿",
    why: "唯一既包含观景台入场券，又可在观光巴士离开后继续留在村内的住宿",
    watch: "亮灯活动当晚的住宿实行抽签制（申请已截止）；中签者取消后空出的客房，将于 2026 年 11 月 26 日 13:00 起按预订先后顺序开放",
  },
  {
    base: "名古屋",
    why: "Klook 夜间亮灯巴士的出发地；位于东海道新干线沿线",
    watch: "四个住宿区域中，当天行程耗时最长",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2027 年白川乡夜间亮灯是什么时候？",
    a: `共举办四晚：2027 年 1 月 11 日（星期一，日本法定节假日）、17、24、31 日，每晚 17:30 到 19:30，在荻町聚落举行。这是白川乡观光协会公布的第 41 届夜间亮灯活动（${OWN}查询）。如果全国性强寒潮天气可能造成交通严重中断，协会可能取消活动。`,
  },
  {
    q: "白川乡夜间亮灯需要预约吗？",
    a: `需要。活动采用完全预约制，游客须将入场券挂在颈上；当天不出售入场券，自 15:30 起，未持入场券的游客不得通过入口检查点进入村内。五种参加方式是预订村内住宿、自驾前往并预约停车位、乘出租车前往并预约停车位、巴士公司的夜间亮灯观光团，以及旅行社的巴士观光团（${OWN}查询）。`,
  },
  {
    q: "参加观光团是观看夜间亮灯活动的最佳方式吗？",
    a: "对大多数游客而言，确实如此。从白川乡出发的末班常规巴士于 17:30 发车，此时亮灯活动尚未结束；村内住宿的抽签已结束；自驾前往则需要使用配备雪地轮胎的车辆。从名古屋、高山或金泽出发的夜间亮灯巴士观光团包含活动入场名额，并于当晚送你返回出发地。",
  },
  {
    q: "可以在观景台看夜间亮灯吗？",
    a: "需要观景台入场券，而这张票不单独出售。观景台入场券包含在按观景台套餐预订的村内住宿，或巴士公司的观景台观光团中，例如浓飞巴士从高山出发的 ¥16,000 套餐，或北陆铁道从金泽出发的 ¥18,500 巴士观光团。自驾前往、乘出租车前往或参加旅行社观光团的游客在村内观赏亮灯。",
  },
  {
    q: "1 月晚上的白川乡有多冷？",
    a: `观光协会公布亮灯活动期间的气温为 −10°C 到 0°C，路面结冰。协会建议准备保暖外套、防水保暖靴、防滑冰爪（套在鞋外使用）和手电筒，因为夜间步行道照明较暗（${OWN}查询）。`,
  },
  {
    q: "亮灯当天白天可以去白川乡吗？",
    a: "可以，但有限制。自驾游客无需提前预约停车位，但须在 15:00 前进入停车场、17:00 前驶离；旅游大巴须提前预约停车位，14:00 前进入停车场、16:00 前驶离。如果乘坐常规巴士，请选择 15:20 前抵达白川乡的班次。通往观景台的步行道 15:45 关闭，观景台 16:10 关闭。",
  },
  {
    q: "夜间亮灯的预约可以取消或更改吗？",
    a: "停车预约除非执行委员会取消活动，否则不能更改或退款。在出发前取消浓飞巴士的预订，需支付 ¥100 手续费，付款后不接受更改。Klook 行程请在付款前查看商品页的取消规定。",
  },
  {
    q: "有从东京出发的白川乡夜间亮灯行程吗？",
    a: "没有当天往返的观光团。请前一天乘新干线到名古屋或金泽，再从那里搭夜间亮灯巴士；经金泽的路线，请参考我们的东京到金泽攻略（英文）。",
  },
];

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "白川乡冬季夜间亮灯与飞驒高山一日巴士游（名古屋出发）",
    ctaLabel: "查看名古屋出发亮灯巴士 →",
    why: "入场采用预约制，亮灯结束后也没有离村的常规巴士，所以预订包含亮灯活动入场名额的巴士观光团，即可一次解决入场和交通安排。",
  },
  {
    label: "高山站周边酒店",
    ctaLabel: "查看高山酒店 →",
    why: "浓飞巴士自行运营的夜间亮灯观光团从高山站旁的巴士中心出发，20:20–20:45 返回出发地点，当晚下车后步行片刻即可返回酒店。",
  },
  {
    label: "金泽酒店",
    ctaLabel: "查看金泽酒店 →",
    why: "北陆铁道的夜间亮灯巴士 14:30 从金泽站西口出发，21:50 回来，因此，选择这一行程的游客应住在车站附近。",
  },
  {
    label: "北陆拱形铁路周游券（Hokuriku Arch Pass）",
    ctaLabel: "查看北陆拱形周游券 →",
    why: "如果计划乘坐铁路按东京 → 金泽 → 关西的路线旅行，可使用该周游券搭乘相应区段的新干线；前往白川乡的巴士不适用任何 JR Pass。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "因寒潮取消亮灯活动的通知、雪天巴士延误信息及入场通知均通过网络发布，而村内没有铁路车站可供咨询。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = shirakawagoLightUpTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const stayAreas = [
  withKlookLocale(japanWinterStayAreas[3], LOCALE, {
    area: "高山站",
    why: "这是本路线在山区唯一过夜的地方，也是 1 月白川乡亮灯巴士观光团的出发地：浓飞巴士总站就在车站旁，19:30 亮灯结束、乘观光巴士回到高山后，步行即可返回酒店，无需换乘。",
  }),
  withKlookLocale(japanWinterStayAreas[2], LOCALE, {
    area: "金泽",
    why: "在北陆新干线终点站金泽住两晚，前往兼六园的巴士和须提前预约的白川乡巴士均从车站前出发，这是旅行中时间最紧凑的一段。",
  }),
];

const tourPicks = [
  withKlookLocale(shirakawagoWinterLightUpTakayamaNagoyaBusTour, LOCALE, {
    title: "白川乡冬季夜间亮灯与飞驒高山一日巴士游（名古屋出发）",
    desc: "于 1 月四个亮灯活动日出团，从名古屋名铁巴士中心出发，行程时长 12 小时 25 分钟，配有英语工作人员，途中游览高山老街",
  }),
  withKlookLocale(shirakawagoLightUp2027NagoyaTour, LOCALE, {
    title: "白川乡夜间亮灯行程，2027 年四个晚上（名古屋出发）",
    desc: "于 2027 年 1 月四个亮灯活动日出团，从名古屋出发，行程时长 10 到 12 小时，仅游览村内，可选酒店接送",
  }),
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "金泽出发白川乡与高山一日巴士游",
    desc: "商品页面标注行程时长为 8 到 10 小时的拼团行程，配有持证英语导游，可选择返回金泽或在高山结束行程",
  }),
  withKlookLocale(takayamaShirakawagoNagoyaDayTrip, LOCALE, {
    title: "名古屋出发高山与白川乡一日游",
    desc: "从名古屋站出发并返回，商品页面标注行程时长约 11 小时，在白川乡和高山老街各停留约两小时",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "白川乡点灯" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.86rem" }}>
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

export default function ZhCnShirakawagoWinterLightUpPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>1 月仅举办四晚，且必须提前预约。本文整理了所有参加方式、当晚可返回的巴士行程及住宿区域。</p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "观光协会规定，附信息核实日期", "浓飞巴士与北陆铁道票价", "名古屋、高山、金泽"].map((t) => (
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
            <span className={styles.verdictLabel}>信息速览</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2027 年活动日期</p>
                <p className={styles.verdictStatValue}>1 月 11、17、24、31 日</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>亮灯时间</p>
                <p className={styles.verdictStatValue}>17:30–19:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>预约</p>
                <p className={styles.verdictStatValue}>必须预约，当天不售票</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>推荐参加方式</p>
                <p className={styles.verdictStatValue}>夜间亮灯巴士观光团</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>白川乡冬季夜间亮灯</strong>在<strong>2027 年 1 月 11、17、24、31 日四个晚上，17:30 到 19:30</strong>举行，只能提前预约入场，当天不出售入场券。村内住宿和自驾停车位（第二轮于 <strong>2026 年 12 月 1 日</strong>开售）均已<strong>售罄</strong>，现在只剩亮灯巴士观光团，从白川乡出发的末班常规巴士于 17:30 发车，此时亮灯活动尚未结束。从<strong>名古屋、高山或金泽</strong>出发的夜间亮灯巴士观光团，是最稳妥的往返交通方式。相关规定已于 {OWN}在白川乡观光协会官网核实。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                名古屋出发的亮灯观光团 →
              </KlookLink>
              <KlookLink href={TAKAYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                高山酒店 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日期与预约</span>
          <h2 className={styles.sectionTitle}>2027 年白川乡夜间亮灯是什么时候？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>2027 年 1 月 11 日（星期一，日本法定节假日）、17、24、31 日</strong>，每晚 17:30 到 19:30，在荻町举行。第 41 届夜间亮灯活动仅在上述日期举行；如果全国性强寒潮天气可能造成交通严重中断，协会可能取消当晚活动。能否进入观景台，取决于所选择的参加方式：
          </p>
          <Table
            head={["参加方式", "可上观景台？", "预约情况（2026 年 12 月 11 日）", "预订渠道"]}
            rows={wayRows.map((r) => [r.way, r.deck, r.status, r.book])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{OWN}，来自{" "}
            <a href="https://shirakawa-go.gr.jp/events/441/" target="_blank" rel="noopener">
              白川乡观光协会 2027 年夜间亮灯活动概况
            </a>
            与
            <a href="https://shirakawa-go.gr.jp/events/459/" target="_blank" rel="noopener">
              住宿抽签公告
            </a>
            。入场券仅限活动当天使用，在村内须挂在颈上。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>白川乡夜间亮灯需要预约吗？</h2>
          <p className={styles.bodyText}>
            需要，而且没有例外。协会实行<strong>完全预约制</strong>，并向预约成功的游客发放入场券：未持入场券的游客不得进入村内，<strong>当天不出售入场券</strong>。自 15:30 起，村口设置入场检查点。观景台入场券不单独发售，除非执行委员会取消活动，预约不能更改或退款（{OWN}查询）。
          </p>
          <p className={styles.bodyText}>
            <strong>现在还能订什么：</strong>只有巴士观光团。村内住宿（抽签及 11 月 26 日追加的客房）和两轮停车位（第二轮于 <strong>2026 年 12 月 1 日 13:00</strong> 开售）都已售罄。浓飞巴士高山出发的观光团不设候补，但空出的座位会重新出现在预订页面；旅行社观光团自 <strong>2026 年 12 月 2 日</strong>起列在协会官网。Klook 上从名古屋出发的亮灯观光团已公布 1 月的出团日期，请在商品页面确认你计划出行的日期。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              名古屋出发亮灯与高山 →
            </KlookLink>
            <KlookLink href={SMALL_GROUP_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              小团亮灯观光游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通方式</span>
          <h2 className={styles.sectionTitle}>参加观光团是观看夜间亮灯活动的最佳方式吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            对大多数游客而言，确实如此。常规巴士的末班车于 17:30 发车，此时亮灯活动尚未结束；夜间亮灯巴士或<strong>白川乡夜间亮灯行程</strong>包含活动入场名额，并于当晚送你返回出发地。建议选择从住宿所在城市出发的观光团。
          </p>
          <Table head={["方式", "时间", "价格", "预订"]} rows={routeRows.map((r) => [r.option, r.time, r.cost, r.book])} />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{OWN}，来自{" "}
            <a href="https://www.nouhibus.co.jp/shirakawa_lightup_2027/" target="_blank" rel="noopener">
              浓飞巴士夜间亮灯巴士
            </a>
            、
            <a href="https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/" target="_blank" rel="noopener">
              北陆铁道夜间亮灯巴士
            </a>
            与
            <a href="https://www.hokutetsu.co.jp/highway-bus/takayama/" target="_blank" rel="noopener">
              北陆铁道白川乡–高山线
            </a>
            。浓飞巴士 12 月 1 日起的高山票价 ¥2,900 于 {NOHI_FARE_READ}查询。浓飞巴士和北陆铁道在 10 月 13 日到 11 月 2 日之间按活动日期陆续开放亮灯观光团的座位预订；浓飞巴士不提供候补，因取消而空出的座位会重新开放预订。Klook 行程内容以商品页说明为准。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            应该选择哪个夜间亮灯巴士观光团？
          </h3>
          <p className={styles.bodyText}>
            <strong>住在高山：</strong>想上观景台就选浓飞巴士 B 套餐（¥16,000），需沿积雪覆盖的上坡路步行，单程约 20 分钟；如果只想游览村落及合掌造民家园，可选择 A 套餐（¥13,000）。<strong>住在金泽：</strong>北陆铁道的巴士观光团（¥18,500，含观景台），在白川乡停留约 3 小时 20 分钟。<strong>住在名古屋，或不方便使用日文预订网站：</strong>可选择支持英文预订的 Klook 巴士观光团。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              名古屋出发亮灯巴士观光团（配有英语工作人员）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>白天</span>
          <h2 className={styles.sectionTitle}>亮灯当天白天可以去白川乡吗？</h2>
          <p className={styles.bodyText}>
            可以，但要早点离开。这四天自驾游客无需提前预约停车位，但须在 <strong>15:00 前进入停车场、17:00 前驶离</strong>；旅游大巴须提前预约停车位，14:00 前进入停车场、16:00 前驶离。如果乘坐常规巴士，请选择<strong>15:20 前抵达白川乡</strong>的班次。通往观景台的步行道 15:45 关闭，观景台 16:10 关闭。协会建议预留 2 到 3 小时游览村落，并于 12:00 前完成停车（{OWN}查询）。
          </p>
          <p className={styles.bodyText}>
            其他日子白天前往的班次和巴士票价，请看我们的{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>
              高山与白川乡行程攻略（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              金泽出发的日间观光团 →
            </KlookLink>
            <KlookLink href={NAGOYA_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              名古屋出发的日间观光团 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一行程的其他预订推荐"
          heading="去白川乡看夜间亮灯要预订什么？"
          intro="夜间亮灯巴士观光团、出发城市的住宿，划算时还可加购铁路周游券，并准备上网卡。Klook 价格随日期变化，请打开商品页查看计划日期的价格。"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天气</span>
          <h2 className={styles.sectionTitle}>1 月晚上的白川乡有多冷？</h2>
          <p className={styles.bodyText}>
            根据观光协会公布的数据，亮灯活动期间的气温为 <strong>−10°C 到 0°C</strong>，路面结冰。请带保暖外套、防水保暖靴、防滑冰爪（套在鞋外使用）和手电筒，村内房屋之间的小路照明较暗。观景台禁止使用三脚架，整个村落禁止使用无人机。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            带孩子去看夜间亮灯可以吗？
          </h3>
          <p className={styles.bodyText}>
            可以，但需做好保暖措施。浓飞巴士观光团的成人与小学生票价相同，未满 6 岁且不单独占座的儿童免费；北陆铁道儿童票价 ¥16,500。前往观景台需要沿积雪覆盖的上坡路步行。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            如果活动因降雪取消怎么办？
          </h3>
          <p className={styles.bodyText}>
            停车费只有在执行委员会取消活动时才退款。浓飞巴士提醒，降雪可能导致巴士延误，缩短在村内的停留时间。Klook 商品页面列有恶劣天气应对及退款规定。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>看夜间亮灯要住在哪里？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            建议住在夜间亮灯巴士观光团的出发城市：参加浓飞巴士观光团可住在高山，参加北陆铁道观光团可住在金泽，参加 Klook 巴士观光团可住在名古屋。
          </p>
          <Table head={["住宿区域", "原因", "注意事项"]} rows={stayRows.map((r) => [r.base, r.why, r.watch])} />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{OWN}，来自{" "}
            <a href="https://shirakawa-go.gr.jp/events/441/" target="_blank" rel="noopener">
              shirakawa-go.gr.jp
            </a>
            、
            <a href="https://www.nouhibus.co.jp/shirakawa_lightup_2027/" target="_blank" rel="noopener">
              nouhibus.co.jp
            </a>
            与
            <a href="https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/" target="_blank" rel="noopener">
              hokutetsu.co.jp
            </a>
            。包含白川乡在内的金泽两日游行程请看{" "}
            <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>
              金泽两日游（英文）
            </Link>
            ，以夜间亮灯活动为主要目的的 1 月路线请看{" "}
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              日本冬季行程
            </Link>
            。
          </p>
        </section>

        <KlookStayAreas
          heading="观看夜间亮灯的住宿推荐"
          intro="房价和空房情况随日期变化，各住宿区域均附有 Klook 对应地区的酒店搜索链接。"
          areas={stayAreas}
          mapPlace="takayama"
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            入场信息、巴士接送通知和寒潮取消通知都通过网络发送。{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            从东京出发？新干线区段请看{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>
              东京到金泽攻略（英文）
            </Link>
            ，{" "}
            <Link href="/zh-cn/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              北陆拱型铁路周游券攻略
            </Link>
            则比较了东京经金泽前往大阪的行程中，七天周游券与按区间单独购票的费用。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            非活动日从高山出发的<Link href="/zh-cn/guides/transport/shirakawa-go-bus" style={linkStyle}>白川乡巴士</Link>自 2026 年 12 月 1 日起单程 ¥2,900，往金泽也是 ¥2,900。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="Klook 上的白川乡行程"
          intro="两种名古屋出发的夜间亮灯巴士观光团，以及适合其他日子的两种白天行程。行程时长、接送服务及包含项目请看各商品页。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山与白川乡攻略：从哪里出发（英文）" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金泽两日游：金泽与白川乡（英文）" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程 2026-27：北海道、雪景、滑雪与 12 天路线" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽的新干线攻略（英文）" },
            { href: "/zh-cn/guides/transport/hokuriku-arch-pass", title: "北陆拱型铁路周游券（Hokuriku Arch Pass）2026：¥35,000・7天" },
            { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "从札幌出发的北海道冬季行程" },
            { href: "/guides/attractions", title: "更多日本景点（英文）→" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>活动仅举办四晚，当天不售票</h2>
            <p className={styles.ctaBannerDesc}>选定活动日期后，预订从住宿所在城市出发的夜间亮灯巴士观光团，并准备好能够抵御 −10°C 低温的保暖衣物。</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看夜间亮灯行程 →
              </KlookLink>
              <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                金泽酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
