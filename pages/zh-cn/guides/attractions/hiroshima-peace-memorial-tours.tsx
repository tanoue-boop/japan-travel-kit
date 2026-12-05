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
import {
  hiroshimaMiyajimaJoinDayTour,
  hiroshimaPeaceHalfDayTour,
  hiroshimaPeaceMiyajimaBusTour,
  hiroshimaPeaceMuseumTicket,
  hiroshimaPeaceSameDayPrep,
  hiroshimaPeaceToursListUrl,
  hiroshimaPrivateWalkingTour,
  hiroshimaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/hiroshima-peace-memorial-tours) section by section
// as of 2026-11-29 (task-jtk-20261129-TR01): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (hpmmuseum.jp,
// hiroshimacastle.jp, dive-hiroshima.com, Klook listings read 5 Nov 2026); nothing is added.
// Title term: 广岛和平纪念公园 with 和平纪念资料馆门票, as Simplified Chinese results
// (gltjp.com/zh-hans, dive-hiroshima.com/cn, matcha-jp.com/cn) write them; the Dome is
// 原爆圆顶馆. Tone kept factual.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours";
const TITLE = "广岛和平纪念公园导览 2026：和平纪念资料馆门票 ¥200";
const H1 = "广岛和平纪念公园导览（2026）：和平纪念资料馆门票 ¥200、提前购票与开放时间";
const DESC =
  "广岛和平纪念公园导览：和平纪念资料馆门票 ¥200，只有 7:30–8:30 和傍晚时段需要提前在线购票；公园和原爆圆顶馆免费。导览团 2–5 小时。";

const CHECKED = "2026 年 11 月 5 日";
const TODAY = "2026 年 11 月 29 日";
const LAST_CHECKED_ISO = "2026-11-29";
const MUSEUM_URL = "https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=47&lang=eng";
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const HALF_DAY_URL = klookFor(hiroshimaPeaceHalfDayTour.url, LOCALE);
const WALK_URL = klookFor(hiroshimaPrivateWalkingTour.url, LOCALE);
const BUS_URL = klookFor(hiroshimaPeaceMiyajimaBusTour.url, LOCALE);
const JOIN_URL = klookFor(hiroshimaMiyajimaJoinDayTour.url, LOCALE);
const MUSEUM_TICKET_URL = klookFor(hiroshimaPeaceMuseumTicket.url, LOCALE);
const LIST_URL = klookFor(hiroshimaPeaceToursListUrl, LOCALE);
const PARK_HOTELS_URL = klookFor(hiroshimaStayAreas[1].url, LOCALE);

const feeRows = [
  { who: "成人（大学生及以上）", fee: "¥200", group: "30 人及以上每人 ¥160" },
  { who: "高中生", fee: "¥100", group: "20 人及以上免费" },
  { who: "初中生及以下", fee: "免费", group: "免费" },
  { who: "65 岁及以上（出示护照）", fee: "¥100", group: "–" },
];

const hoursRows = [
  { season: "3–7 月、9–11 月", open: "7:30–19:00", reserved: "7:30–8:30 和 17:30–18:30" },
  { season: "8 月", open: "7:30–20:00（8 月 5 日和 6 日开放至 21:00）", reserved: "7:30–8:30 和 18:30–19:30（8 月 5 日和 6 日至 20:30）" },
  { season: "12–2 月", open: "7:30–18:00", reserved: "7:30–8:30 和 16:30–17:30" },
];

const compareRows = [
  { what: "费用", self: "资料馆 ¥200；语音导览 ¥500", tour: "Klook 上的导览团价格；请确认是否包含资料馆门票" },
  { what: "讲解", self: "语音导览约 70 分钟，共 15 种语言", tour: "可向导游提问" },
  { what: "所需时间", self: "按自己的节奏", tour: "2–5 小时，视具体行程而定" },
  { what: "公园里的纪念碑", self: "自行参观，或在指定日期参加免费志愿者导览", tour: "包含在徒步导览路线中" },
  { what: "入馆排队", self: "购买在线门票就不用排队买票", tour: "请确认导览团的门票安排" },
  { what: "适合", self: "想安静、独自参观的人", tour: "想听历史讲解并提问的人" },
];

const tourRows = [
  { title: "2 小时历史导览", url: LIST_URL, hours: "2 小时", type: "英语导览；新上线的行程，评价较少" },
  { title: "原爆圆顶馆与和平纪念资料馆导览", url: LIST_URL, hours: "3 小时", type: "私人导览团，提供英语或日语讲解" },
  { title: "广岛市区 4 小时私人徒步导览", url: WALK_URL, hours: "4 小时", type: "私人导览团，行程还包括广岛城和缩景园" },
  { title: "广岛市区、和平纪念资料馆与原爆圆顶馆半日游", url: HALF_DAY_URL, hours: "5 小时", type: "团体游，提供英语和日语讲解" },
];

const bookingRows = [
  {
    site: "结论：只有和平纪念资料馆的延长开放时段",
    booking: "7:30–8:30 和傍晚时段必须提前在线购票",
    fee: "资料馆成人票价 ¥200",
    hours: "傍晚时段 17:30–18:30（9–11 月）、16:30–17:30（12–2 月）",
  },
  {
    site: "和平纪念资料馆（常规开放时段）",
    booking: "不需要；可在馆内或在线购票",
    fee: "成人 ¥200、高中生 ¥100、初中生及以下免费",
    hours: "7:30–19:00（9–11 月）、7:30–18:00（12–2 月）；12 月 30–31 日和 2 月中旬闭馆",
  },
  {
    site: "广岛城天守阁",
    booking: "无须购票：自 2026 年 3 月起关闭",
    fee: "–",
    hours: "只能从外部参观",
  },
  {
    site: "广岛城二之丸（复原建筑）",
    booking: "不需要",
    fee: "免费",
    hours: "9:00–16:30（10–3 月）、9:00–17:30（4–9 月）；闭馆前 30 分钟停止入场；12 月 8 日和 12 月 29–31 日闭馆",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "广岛的和平纪念设施中，哪些需要提前购票？",
    a: `只有广岛和平纪念资料馆，而且只限延长开放时段：7:30 至 8:30，以及傍晚时段（9 月至 11 月 17:30–18:30、12 月至 2 月 16:30–17:30）入馆需要提前在线购票。常规开放时间内，可以在馆内购买 ¥200 的门票。${TODAY}在 hpmmuseum.jp 核查。`,
  },
  {
    q: "广岛城的导览团要提前多久预订？",
    a: `广岛城目前无须购票。出于安全考虑，广岛城天守阁已于 2026 年 3 月关闭，只能从外部参观；复原后的二之丸建筑免费开放，10 月至 3 月为 9:00 至 16:30。包含广岛城遗址的徒步导览团，确定广岛行程日期后再预订即可。${TODAY}在 hiroshimacastle.jp 核查。`,
  },
  {
    q: "广岛和平纪念公园导览团需要多长时间？",
    a: `Klook 上参观和平纪念公园、原爆圆顶馆和资料馆的导览团行程时长为 2 至 5 小时（${CHECKED}核查）。包含内容请以产品页面为准。`,
  },
  {
    q: "广岛和平纪念资料馆门票多少钱？",
    a: `成人 ¥200，高中生 ¥100，初中生及以下免费。65 岁及以上出示护照为 ¥100。${TODAY}在资料馆官网核查。`,
  },
  {
    q: "和平纪念资料馆几点开馆、几点闭馆？",
    a: `全年 7:30 开馆。3 月至 7 月和 9 月至 11 月 19:00 闭馆，12 月至 2 月 18:00 闭馆，8 月 20:00 闭馆（8 月 5 日和 6 日延长至 21:00）。闭馆前 30 分钟停止入馆。12 月 30 日、31 日和 2 月中旬闭馆。${TODAY}核查。`,
  },
];

/** Simplified Chinese copy per English trip-prep item, in the English order. */
const TRIP_PREP_CN: Partial<KlookTripPrepItem>[] = [
  {
    label: "东京 → 广岛新干线车票",
    ctaLabel: "查看东京 → 广岛新干线 →",
    why: "上午抵达广岛，便可在资料馆最拥挤的时段之前进入公园。",
  },
  {
    label: "和平纪念公园周边酒店",
    ctaLabel: "在 Klook 查看周边酒店 →",
    why: "入住步行即可到达资料馆的酒店，便可参观 7:30 开始、须提前购票的早间时段；如果当天才抵达广岛，就赶不上这一时段。",
  },
  {
    label: "含渡轮船票的广岛与宫岛一日游",
    ctaLabel: "查看宫岛一日游 →",
    why: "适合安排在第二天，或当天更早出发的行程：行程费用已包含渡轮船票。",
  },
  {
    why: "资料馆会通过电子邮件发送在线门票的条形码，也可以在网上通过实时画面查看排队情况，因此在抵达资料馆入口前就需要能上网。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = hiroshimaPeaceSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_CN[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(hiroshimaPeaceHalfDayTour, LOCALE, {
    title: "广岛市区、和平纪念资料馆与原爆圆顶馆半日游",
    desc: "提供英语和日语讲解的 5 小时团体导览，与手持“Magical Trip Tour”标识牌的导游会合",
  }),
  withKlookLocale(hiroshimaPrivateWalkingTour, LOCALE, {
    title: "广岛市区 4 小时私人徒步导览",
    desc: "参观原爆圆顶馆、广岛城和缩景园的私人徒步导览",
  }),
  withKlookLocale(hiroshimaPeaceMiyajimaBusTour, LOCALE, {
    title: "广岛和平纪念资料馆与宫岛巴士一日游",
    desc: "乘坐巴士在一天内参观资料馆和严岛神社，产品页面注明，提前至少 24 小时取消可获全额退款",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "广岛和平纪念公园导览" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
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

export default function ZhCnHiroshimaPeaceMemorialToursPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            和平纪念公园、原爆圆顶馆及和平纪念资料馆参观攻略，跟团参观与自行参观均适用。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方开放时间与门票", "跟团参观与自行参观对比", "带孩子参观"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>广岛和平纪念资料馆成人门票 ¥200，7:30 开馆，仅在 7:30–8:30 和傍晚时段（12 月至 2 月为 16:30–17:30）参观时，才需要提前在线购票。</strong>常规开放时间内可以在馆内购票，和平纪念公园和原爆圆顶馆免费，不需要购票，Klook 上的广岛和平纪念公园导览团行程时长为 <strong>2 至 5 小时</strong>。广岛城天守阁自 2026 年 3 月起关闭，因此目前无须购买广岛城门票。以上信息于 {TODAY}通过 hpmmuseum.jp 和 hiroshimacastle.jp 核实。
          </p>
          <h2 className={styles.sectionTitle}>广岛的和平纪念设施中，哪些需要提前购票？</h2>
          <p className={styles.bodyText}>
            只有和平纪念资料馆，而且只限延长开放时段：7:30 至 8:30，以及傍晚时段（9 月至 11 月 17:30–18:30、12 月至 2 月 16:30–17:30）入馆需要提前在线购票。常规开放时间内，可以在馆内购买 ¥200 的门票；和平纪念公园和原爆圆顶馆均为室外景点，无须购票。{TODAY}在 hpmmuseum.jp 核查。
          </p>
          <h2 className={styles.sectionTitle}>广岛城的导览团要提前多久预订？</h2>
          <p className={styles.bodyText}>
            广岛城目前无须购票。官网说明，天守阁因混凝土老化和设施陈旧，已于 2026 年 3 月关闭，只能从外部参观；复原后的二之丸建筑仍免费开放，10 月至 3 月为 9:00–16:30（闭馆前 30 分钟停止入场）。包含广岛城遗址的徒步导览团，确定广岛行程日期后再预订即可；请确认行程中未安排进入天守阁内部参观。
          </p>
          <Table
            head={["设施", "需要提前购票吗？", "门票", "开放时间"]}
            rows={bookingRows.map((r) => [r.site, r.booking, r.fee, r.hours])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED_ISO}。官方来源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（开放时间与门票）</a>
            和
            <a href="https://hiroshimacastle.jp/" target="_blank" rel="noopener noreferrer" style={LINK}>hiroshimacastle.jp</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看包含广岛城遗址的徒步导览团 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>导览团</p>
                <p className={styles.verdictStatValue}>2–5 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>资料馆成人票价</p>
                <p className={styles.verdictStatValue}>¥200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开馆</p>
                <p className={styles.verdictStatValue}>全年 7:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最拥挤时段</p>
                <p className={styles.verdictStatValue}>约 11:00–15:00</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>总结：</strong>不请导游也能参观，但导游可以补充展品说明之外的背景知识。想听讲解并向导游提问，可以选择导览团；想安静地自行参观，可以选择 ¥500 的语音导览。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              如果计划在广岛过夜，可参考
              <Link href="/guides/attractions/hiroshima-2-day-itinerary" hrefLang="en">广岛两日游行程（英文）</Link>
              ：第一天参观公园和资料馆，第二天前往宫岛。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看导览团 →
              </KlookLink>
              <KlookLink href={LIST_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                在 Klook 查看全部导览团 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>导游</span>
          <h2 className={styles.sectionTitle}>参观广岛和平纪念公园需要导游吗？</h2>
          <p className={styles.bodyText}>
            不需要。公园可以自由参观，资料馆的展示说明也很完整，但导游可以帮助你理解纪念碑、原爆圆顶馆与馆内展品之间的联系。听取讲解有三种方式。
          </p>
          <ul className={styles.bodyText}>
            <li><strong>付费导览团：</strong>在 Klook 预订，2 至 5 小时。</li>
            <li><strong>资料馆语音导览：</strong>¥500，约 70 分钟，共 15 种语言，可在东馆 1 楼的柜台租用。</li>
            <li><strong>免费志愿者导览：</strong>公园导览时间为 10:45–12:15 和 14:00–15:30，每次最多 10 人，先到先得。导览开始前 15 分钟开放登记，请前往东馆 1 楼的服务台办理，不能提前预约。</li>
          </ul>
          <p className={styles.bodyText}>
            志愿者导览在 7 月至 9 月、发布中暑警戒警报的当天、1 月 1–3 日、8 月 6 日和 12 月 29 日不举行，资料馆内部的导览目前暂停。以上是{CHECKED}核查的安排，请向资料馆确认。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>导览团</span>
          <h2 className={styles.sectionTitle}>广岛和平纪念公园导览团怎么选？</h2>
          <p className={styles.bodyText}>
            按时长选择。2 或 3 小时的导览团适合利用列车换乘间隙参观，5 小时则有时间进入资料馆参观。预订前请确认是否包含资料馆门票。以下是{CHECKED}在 Klook 核查的产品。
          </p>
          <Table
            head={["导览团", "时长", "类型"]}
            rows={tourRows.map((r) => [
              <KlookLink key={r.title} href={r.url} target="_blank" rel={KLOOK_REL} style={LINK}>
                {r.title}
              </KlookLink>,
              r.hours,
              r.type,
            ])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            2 小时和 3 小时导览团的链接均指向 Klook 的资料馆导览团列表页。取消政策因行程而异，请在付款时确认。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>参加导览团比自行参观更好吗？</h2>
          <p className={styles.bodyText}>
            想深入了解历史背景，参加导览团更合适；想节省时间、安静参观，自行参观更合适。资料馆门票为 ¥200，自行参观也很方便。
          </p>
          <Table head={["", "自行参观", "导览团"]} rows={compareRows.map((r) => [r.what, r.self, r.tour])} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>广岛和平纪念资料馆门票多少钱？</h2>
          <p className={styles.bodyText}>
            成人 ¥200，初中生及以下免费。
          </p>
          <Table
            head={["对象", "门票", `团体票价（${TODAY}核查）`]}
            rows={feeRows.map((r) => [r.who, r.fee, r.group])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED_ISO}，来源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（开放时间与门票）</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={MUSEUM_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看资料馆门票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一行程还可预订的项目"
          heading="去广岛还需要预订什么？"
          intro="资料馆门票只是整个行程的一小部分，以下是旅行中还需要安排的项目。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>开放时间</span>
          <h2 className={styles.sectionTitle}>和平纪念资料馆几点开馆？</h2>
          <p className={styles.bodyText}>
            全年 7:30 开馆，根据季节不同，闭馆时间在 18:00 至 20:00 之间。开馆后第一个小时和闭馆前最后一个小时需要提前在线购票。闭馆前 30 分钟停止入馆。
          </p>
          <Table
            head={["季节", "开放时间", `须提前在线购票的时段（${TODAY}核查）`]}
            rows={hoursRows.map((r) => [r.season, r.open, r.reserved])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            12 月 30 日和 31 日闭馆，2027 年 2 月 15 日至 20 日因更换展览闭馆（闭馆日期已于 {CHECKED}核实）。最近核实日期：{LAST_CHECKED_ISO}，来源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（开放时间与门票）</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>和平纪念资料馆需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            清晨和傍晚的指定时段必须提前购票。常规开放时段可自行选择是否提前购票，但资料馆表示，在约 11:00 至 15:00 的客流高峰时段，现场购票可能需要长时间排队，因此建议在线购票。
          </p>
          <ul className={styles.bodyText}>
            <li><strong>购票方式：</strong>在网上选择入馆时段并付款，入馆时出示资料馆通过电子邮件发送的条形码。</li>
            <li><strong>可提前多久购票：</strong>根据资料馆 2024 年的公告，最多可提前 90 天购票。</li>
            <li><strong>在线门票的限制：</strong>拥挤时可能限制入馆，在线门票不保证确切的入馆时间，在线门票也可能在最晚入馆时间之前售罄。</li>
            <li><strong>最拥挤的日期：</strong>2026 年日本盂兰盆节期间（8 月 8–16 日），只能凭在线门票入馆，每小时限 1,000 人。8 月或节假日前往之前，请确认是否有类似公告。</li>
            <li><strong>参观当天：</strong>可通过资料馆的<a href="https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=443&lang=eng" target="_blank" rel="noopener noreferrer" style={LINK}>实时画面</a>查看入口及排队情况。</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>所需时间</span>
          <h2 className={styles.sectionTitle}>参观广岛和平纪念资料馆需要多长时间？</h2>
          <p className={styles.bodyText}>
            参观资料馆请预留约 2 小时，参观公园则另需约 1 小时。仅听完语音导览就需要约 70 分钟。以上为本站估算的参观时间，并非资料馆公布的时间。馆内请保持安静；大件行李不能带入（东馆 1 楼设有投币式储物柜），可以拍摄供个人使用的照片，但不得使用闪光灯，禁止使用三脚架和自拍杆。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>带孩子</span>
          <h2 className={styles.sectionTitle}>可以带孩子参观资料馆吗？</h2>
          <p className={styles.bodyText}>
            可以。经核实的官方资料未规定最低参观年龄，资料馆也为带幼儿的家庭提供设施。但馆内会直接展示原子弹爆炸造成的伤害：官网刊登的原爆幸存者画作中描绘了受伤者和遇难者，Klook 上也有一项导览行程提醒，部分画面可能会让幼儿感到不安。
          </p>
          <ul className={styles.bodyText}>
            <li>初中生及以下免费入馆。</li>
            <li>携带学龄前儿童的游客，可向入口处的工作人员申请优先入馆。</li>
            <li>可推婴儿车入馆，服务台还免费出借 4 辆婴儿车。</li>
            <li>如有需要，可请工作人员带你前往哺乳室，馆内也有换尿布设施。</li>
            <li>资料馆另有一个以佐佐木祯子的故事为主线、面向儿童的和平教育网站。</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎么去和平纪念公园？</h2>
          <p className={styles.bodyText}>
            从广岛站出发，车程约为 17 至 25 分钟，资料馆交通页面列出的路线如下：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>路面电车，约 25 分钟：</strong>乘坐 2 路或 6 路有轨电车，在“原爆圆顶馆前”（原爆ドーム前）下车，或乘坐 1 路有轨电车，在“袋町”下车。</li>
            <li><strong>广岛巴士 24 路，约 20 分钟：</strong>从南口上车，到“和平纪念公园”（平和記念公園）下车。</li>
            <li><strong>广岛观光循环巴士“Meipuru-pu”（めいぷる～ぷ），约 17 分钟：</strong>从新干线口上车，到“和平纪念公园”下车。</li>
          </ul>
          <p className={styles.bodyText}>
            前往广岛的方式，请参考
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>东京到广岛新干线攻略（英文）</Link>
            （附火车与飞机比较表）和
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>大阪到广岛新干线攻略（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>搭配宫岛一日游</span>
          <h2 className={styles.sectionTitle}>广岛和宫岛可以安排在同一天游览吗？</h2>
          <p className={styles.bodyText}>
            可以，但要早点出发。先参观公园和资料馆，再乘约 10 分钟的渡轮去宫岛。行程安排见
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" hrefLang="en" style={LINK}>广岛与宫岛一日游攻略（英文）</Link>
            。如果不想自行安排行程，以下两个导览团均包含这两个目的地。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看和平纪念资料馆与宫岛巴士一日游 →
            </KlookLink>
            <KlookLink href={JOIN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看拼团一日游 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="广岛的导览团"
          intro="以下行程均包含和平纪念公园和原爆圆顶馆。预订前请确认集合地点和包含项目。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "广岛两天行程（英文）" },
            { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "广岛与宫岛一日游（英文）" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "东京到广岛新干线（英文）" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到广岛新干线（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区周游券 2026 价格：1日¥2,700～4日¥6,700" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>建议上午参观和平纪念公园</h2>
            <p className={styles.ctaBannerDesc}>
              资料馆的客流高峰约为 11:00 至 15:00，安排在上午参观或提前在附近住宿一晚会更方便。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看导览团 →
              </KlookLink>
              <KlookLink href={PARK_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                公园周边酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
