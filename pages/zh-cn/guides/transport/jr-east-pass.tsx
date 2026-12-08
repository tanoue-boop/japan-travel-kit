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
import {
  galaNaebaSkiDayTripTokyo,
  jrEastPass,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  klookEsim,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task
// jtk-20261203-TR03). Same sections, tables, FAQ and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's; nothing added and no
// first-hand claims.
// 7 Dec 2026 (task jtk-20261207-R05): synced with the English rewrite — new-price title, old vs new
// pass table (Tohoku ¥30,000 / Nagano-Niigata ¥27,000), area map table, Hayabusa / N'EX section,
// eki-net break-even (¥40,780 loop) with the Klook CTA under it, 5 FAQs; the old passes were
// consecutive-day passes too, so the 'any 5 days' claim is gone.
// Title term: JR东日本铁路周游券 — JR East's own Simplified Chinese pages
// (jreast.co.jp/zh-CHS/multi/pass/eastpass.html, eastpass_t.html "JR东日本铁路周游券-东北地区-",
// eastpass_n.html "-长野、新潟地区-"), bring-you.info/zh-hans and gltjp.com/zh-hans write it this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/jr-east-pass";
const TITLE = "JR东日本铁路周游券2026：新价格¥35,000、路线图与是否划算";
const H1 = TITLE;
const DESC =
  "JR东日本铁路周游券2026年3月起改为一张新券：5天¥35,000、10天¥50,000，取代东北地区与长野新潟地区周游券。附路线图、隼号与划算计算。";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";
const OLD_TOHOKU = "¥30,000";
const OLD_NAGANO = "¥27,000";
const TOKYO_SENDAI = "¥11,430";
const SENDAI_AOMORI = "¥11,440";
const AOMORI_TOKYO = "¥17,910";
const LOOP_TOTAL = "¥40,780";
const LOOP_SAVING = "¥5,780";
const NEX = "¥3,140";
const LOOP_NEX_TOTAL = "¥47,060";
const LOOP_NEX_SAVING = "¥12,060";

const PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const EKI_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 价格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { item: "连续 5 天", adult: PASS_5, child: "¥17,500", note: "从你选择的日期开始。" },
  { item: "连续 10 天", adult: PASS_10, child: "¥25,000", note: "只比 5 天券多 ¥15,000。" },
  {
    item: "0–5 岁",
    adult: "—",
    child: "免费",
    note: "Klook 商品页说明，未满 6 岁且不占座位者免费。",
  },
  {
    item: "购买资格",
    adult: "持外国护照者",
    child: "—",
    note: "JR 东日本只向持非日本护照的旅客销售，领取时请携带护照原件。",
  },
];

/** 旧地区周游券与新周游券（第一行为结论）。 */
const areaRows = [
  {
    pass: "新 JR东日本铁路周游券（2026 年 3 月 14 日起）",
    price: `${PASS_5}（5 天）/ ${PASS_10}（10 天）`,
    covered: "JR 东日本全线——原来两个地区合为一张——加上合作铁路、JR/东武直通日光的特急和部分 JR 巴士",
    status: "✓ 销售中",
  },
  {
    pass: "JR东日本铁路周游券（东北地区）",
    price: `${OLD_TOHOKU}（5 天）/ ¥48,000（10 天）`,
    covered: "东北、秋田、山形新干线与 JR 东日本北部线路",
    status: "✗ 2026 年 3 月 13 日停售",
  },
  {
    pass: "JR东日本铁路周游券（长野、新潟地区）",
    price: `${OLD_NAGANO}（5 天）`,
    covered: "上越新干线、到上越妙高的北陆新干线、长野与新潟的线路",
    status: "✗ 2026 年 3 月 13 日停售",
  },
  {
    pass: "变化在哪里",
    price: "比旧东北 5 天券贵 ¥5,000，比旧长野新潟券贵 ¥8,000",
    covered: "以前要两张，现在一张就够；5 天内同时去东北和新潟／长野，比两张旧券合计（¥57,000）便宜",
    status: "新旧都是连续天数使用",
  },
];

/** 周游券适用的新干线（表格版路线图）。 */
const mapRows = [
  { line: "东北新干线（隼号、山彦号、那须野号）", ends: "东京 – 仙台 – 盛冈 – 新青森", on: "✓ JR 东日本全段" },
  { line: "秋田新干线（小町号）", ends: "盛冈 – 角馆 – 秋田", on: "✓ 全线" },
  { line: "山形新干线（翼号）", ends: "福岛 – 山形 – 新庄", on: "✓ 全线" },
  { line: "上越新干线（朱鹮号、谷川号）", ends: "东京 – 越后汤泽（季节性至 GALA汤泽）– 新潟", on: "✓ 全线" },
  { line: "北陆新干线（光辉号、白鹰号、浅间号）", ends: "东京 – 轻井泽 – 长野 – 上越妙高", on: "✓ 只到上越妙高，不含富山、金泽" },
  { line: "北海道新干线", ends: "新青森 – 新函馆北斗", on: "✗ JR 北海道" },
  { line: "东海道新干线", ends: "东京 – 京都 – 大阪", on: "✗ JR 东海" },
];

const coverageRows = [
  {
    service: "隼号与小町号（东北、秋田新干线）",
    allowed: "✓ 适用，东京–新青森",
    note: "全车指定席，上车前请先取得指定席券。隼号过了新青森进入 JR 北海道路段，不适用。",
  },
  {
    service: "东北、秋田、山形、上越新干线",
    allowed: "✓ 适用",
    note: "可乘 JR 东日本新干线普通车厢的指定席或自由席，仙台、盛冈、青森、秋田、山形、新潟都在周游券范围内。",
  },
  {
    service: "JR/东武直通特急：日光号、SPACIA日光号、鬼怒川号、SPACIA鬼怒川号",
    allowed: "✓ 适用",
    note: "从新宿直通日光、鬼怒川温泉的普通车厢指定席，依据 JR 东日本新闻稿。部分 JR 巴士路线也适用。",
  },
  {
    service: "北陆新干线，东京–上越妙高",
    allowed: "✓ 仅 JR 东日本区间",
    note: "轻井泽和长野适用。上越妙高以西由 JR 西日本运营，富山和金泽不适用。",
  },
  {
    service: "JR 东日本特急、急行、快速、普通列车（含 BRT）",
    allowed: "✓ 适用",
    note: "包括从成田机场出发的成田特快（N'EX）。",
  },
  {
    service: "东京单轨电车、青森铁道、IGR 岩手银河铁道、仙台机场铁道、三陆铁道、北越急行、越后心动铁道（直江津–新井）",
    allowed: "✓ 适用",
    note: "JR 东日本为这张周游券列出的合作铁路。",
  },
  {
    service: "北海道新干线（新青森–新函馆北斗）",
    allowed: "✗ 不适用",
    note: "由 JR 北海道运营。JR 东日本另外销售 JR东日本南北海道铁路周游券。",
  },
  {
    service: "东海道新干线（东京–京都–大阪）",
    allowed: "✗ 不适用",
    note: "由 JR 东海运营，JR 东日本的任何周游券都不能乘坐。",
  },
  {
    service: "绿色车厢与 GranClass",
    allowed: "✗ 需另付费",
    note: "周游券只适用普通车厢。",
  },
  {
    service: "东京Metro、都营地铁、市区公交车",
    allowed: "✗ 不适用",
    note: "市区出行请使用 IC 卡。",
  },
];

/** 按官方单程票价（普通车厢指定席、通常期）计算是否划算，第一行为结论。 */
const fareRows = [
  { journey: "5 天内东京 → 仙台 → 新青森 → 东京", fare: LOOP_TOTAL, pass: PASS_5, note: `✓ 5 天券省 ${LOOP_SAVING}` },
  { journey: "东京 → 仙台（隼号）", fare: TOKYO_SENDAI, pass: "—", note: "运费 ¥6,270 + 指定席特急费 ¥5,160" },
  { journey: "仙台 → 新青森（隼号）", fare: SENDAI_AOMORI, pass: "—", note: "运费 ¥6,600 + 特急费 ¥4,840" },
  { journey: "新青森 → 东京（隼号）", fare: AOMORI_TOKYO, pass: "—", note: "运费 ¥10,780 + 特急费 ¥7,130" },
  {
    journey: "同一路线再加成田特快往返",
    fare: LOOP_NEX_TOTAL,
    pass: PASS_5,
    note: `✓ 省 ${LOOP_NEX_SAVING}（N'EX 单程 ${NEX}，${WIDE_CHECKED}核实）`,
  },
  { journey: "只有东京 ⇄ 仙台往返", fare: "¥22,860", pass: PASS_5, note: "✗ 周游券亏 ¥12,140，买单程票即可" },
  {
    journey: "JR 东日本的示例：N'EX + 经仙台到青森的东北新干线",
    fare: `约 ${MODEL_ROUTE}`,
    pass: PASS_5,
    note: `JR 东日本给出的金额，${FIRST_READ}核实`,
  },
];

const worthRows = [
  {
    plan: "5 天内东京 → 仙台 → 青森往返",
    verdict: "✓ 购买",
    why: `三段隼号单买共 ${LOOP_TOTAL}，周游券为 ${PASS_5}；再加成田特快往返则为 ${LOOP_NEX_TOTAL}。`,
  },
  {
    plan: "只去东京 ⇄ 仙台",
    verdict: "✗ 买单程票",
    why: `往返 ${TOKYO_SENDAI} × 2 = ¥22,860，远低于 ${PASS_5}。`,
  },
  {
    plan: "10 天内东京、东北环线，再加新潟或长野",
    verdict: "✓ 购买 10 天券",
    why: `${PASS_10} 覆盖原来的两个地区；2026 年 3 月以前需要两张周游券。`,
  },
  {
    plan: "只从东京一日游到日光、轻井泽或 GALA汤泽",
    verdict: "✗ 选其他周游券",
    why: "3 天 ¥16,000 的 JR东京广域周游券就能完成这些一日游，价格不到一半。",
  },
  {
    plan: "东京到金泽",
    verdict: "✗ 选其他周游券",
    why: "周游券只到上越妙高。北陆拱形周游券（¥35,000）可乘东京–金泽–大阪。",
  },
  {
    plan: "东京加上京都、大阪",
    verdict: "✗ 选其他周游券",
    why: "不能乘东海道新干线。请比较全国版 JR Pass，或另外购买这一段车票。",
  },
];

const passRows = [
  {
    pass: "JR东日本铁路周游券",
    price: `${PASS_5}（5 天）/ ${PASS_10}（10 天）`,
    covers: "JR 东日本全线，含东北、上越、秋田、山形新干线与到上越妙高的北陆新干线",
    pick: "超出东京一日游范围，前往东北、新潟或长野",
  },
  {
    pass: "JR东京广域周游券",
    price: "¥16,000（3 天）",
    covers: "关东一带的 JR 东日本，加上到河口湖的富士急行、轻井泽与 GALA汤泽",
    pick: "住在东京，安排两三趟一日游",
  },
  {
    pass: "北陆拱形周游券",
    price: "¥35,000（7 天）",
    covers: "经北陆新干线的东京–金泽–大阪",
    pick: "从东京经金泽前往关西",
  },
  {
    pass: "JAPAN RAIL PASS（全国版）",
    price: "¥53,000 / ¥84,000 / ¥105,000（7 / 14 / 21 天）",
    covers: "全国 JR，含东海道与北海道新干线（希望号、瑞穗号需另付费）",
    pick: "同时去东日本和西日本的行程",
  },
];

const buySteps = [
  {
    title: "出发前在线购买，或到日本再买",
    desc: `JR 东日本在 JR-EAST Train Reservation、周游券范围内的 JR EAST TRAVEL SERVICE CENTER、部分车站和合作的海外旅行社销售（新闻稿，${CHECKED}核实）。Klook 等代理平台发放兑换券，在 JR 东日本主要车站兑换。`,
  },
  {
    title: "持非日本护照即可购买，在日外国居民也可以",
    desc: "持非日本护照者都能购买，JR 东日本不要求“短期滞在”身份（北陆拱形周游券则需要）。凭护照原件在 Travel Service Center 或带护照读取器的指定席售票机领取。复印件不可用。",
  },
  {
    title: "选择连续天数",
    desc: "5 天或 10 天从开始日起连续计算。旧地区周游券同样是连续天数，所以不存在可任选日期的版本。",
  },
  {
    title: "上车前预订座位",
    desc: "普通车厢指定席已包含在内。请在上车前到售票机或 JR 售票处取得指定席券，隼号等全车指定席的列车尤其要提前预订。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR东日本铁路周游券 2026 年多少钱？",
    a: "新的 JR东日本铁路周游券连续 5 天 ¥35,000（儿童 ¥17,500），连续 10 天 ¥50,000（儿童 ¥25,000），自 2026 年 3 月 14 日起销售。它取代了东北地区周游券（5 天 ¥30,000）和长野新潟地区周游券（¥27,000），两者已于 2026 年 3 月 13 日停售。2026 年 12 月 7 日核实。",
  },
  {
    q: "JR东日本铁路周游券和 JR Pass 比，划算吗？",
    a: "只在东京以北旅行的话划算。东京 → 仙台 → 新青森再回东京，单买共 ¥40,780，5 天券 ¥35,000 可省 ¥5,780（加成田特快往返则省 ¥12,060）。只有东京–仙台往返（¥22,860）则不划算。行程包括京都或大阪时才考虑 JR Pass，因为 JR东日本铁路周游券不能乘东海道新干线。",
  },
  {
    q: "JR东日本铁路周游券可以乘隼号和成田特快吗？",
    a: "可以。隼号和小町号在东京–新青森之间适用（全车指定席，请先取得座位券），成田特快是 JR 东日本的列车。新青森以北的北海道新干线和 GranClass 不适用。",
  },
  {
    q: "JR东日本铁路周游券在哪里买？",
    a: "可在 JR 东日本的 JR-EAST Train Reservation 网站、周游券范围内的 JR EAST TRAVEL SERVICE CENTER、部分车站，或合作的海外旅行社和 Klook 等代理平台购买。持非日本护照者都能购买，包括在日外国居民；领取时请携带护照原件。",
  },
  {
    q: "JR东日本铁路周游券该买东北地区还是长野新潟地区？",
    a: "两者都已停售。JR 东日本于 2026 年 3 月 13 日停售这两张地区周游券，改为一张适用 JR 东日本全线的 JR东日本铁路周游券。现在只需在 5 天券（¥35,000）和 10 天券（¥50,000）之间选择。",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR东日本铁路周游券（连续 5 天或 10 天）",
    desc: "Klook 销售的 JR 东日本统一地区周游券，适用 JR 东日本全线，含东北、上越、秋田、山形与北陆（到上越妙高）新干线，在 JR 东日本主要车站领取",
  }),
  withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
    title: "东京出发 GALA汤泽／苗场滑雪场一日游",
    desc: "冬季从东京乘包车前往汤泽一带滑雪场的一日游，预订时选择雪场",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "东京出发新干线轻井泽一日游",
    desc: "自由行产品：北陆新干线往返，商品页推荐王子购物广场、旧轻井泽银座、轻井泽塔里埃森和云场池",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "JR东日本铁路周游券 2026" }];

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

export default function ZhCnJrEastPassPage({ updated }: { updated: PageUpdated }) {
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
            自 2026 年 3 月起，整个东日本只用一张周游券。这里整理 JR 东日本的票价、周游券能用到哪里，以及什么情况下东京广域周游券或 JR Pass 更合适。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}核实价格`, "JR 东日本官方票价", "新旧周游券对比"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5 天（成人）</p>
                <p className={styles.verdictStatValue}>{PASS_5}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>10 天（成人）</p>
                <p className={styles.verdictStatValue}>{PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效天数</p>
                <p className={styles.verdictStatValue}>连续使用</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>金泽</p>
                <p className={styles.verdictStatValue}>不适用</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              新的<strong>JR东日本铁路周游券</strong>（JR EAST PASS）连续 5 天 <strong>{PASS_5}</strong>，10 天 <strong>{PASS_10}</strong>（儿童 ¥17,500 和 ¥25,000），自 2026 年 3 月 14 日起一张券适用从东京到青森、秋田、山形、新潟、长野的 JR 东日本全线。它取代了<strong>东北地区周游券（{OLD_TOHOKU}）和长野新潟地区周游券（{OLD_NAGANO}）</strong>，两者已于 2026 年 3 月 13 日停售。JR 东日本全线的普通车厢指定席和自由席都可以乘坐，包括<strong>东北、秋田、山形、上越新干线</strong>和<strong>到上越妙高为止的北陆新干线</strong>（轻井泽和长野可以，金泽不行），另外还有成田特快、东京单轨电车和 6 家合作铁路（不用周游券时成田、羽田到东京的票价，请看<Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={textLink}>成田机场到东京交通</Link>）。东海道和北海道新干线不适用。东京 → 仙台 → 新青森再回东京，单买共 <strong>{LOOP_TOTAL}</strong>，5 天券可省 {LOOP_SAVING}。这张周游券适合东北和长途出行；如果在东京安排 3 天关东一日游，¥16,000 的<Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={textLink}>JR东京广域周游券</Link>更便宜；如果要走遍全日本，则选 7 天 ¥53,000 的 JR Pass。{CHECKED}核实。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR东日本铁路周游券 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                改看 JR东京广域周游券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券 2026 年多少钱？</h2>
          <p className={styles.bodyText}>
            连续 5 天 {PASS_5}，10 天 {PASS_10}，这是 JR 东日本 2026 年 3 月 14 日为新周游券定的价格。6–11 岁儿童半价。
          </p>
          <Table head={["周游券", "成人", "儿童（6–11 岁）", "备注"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}——<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/eastpass.html</a> 与 JR 东日本 2026 年 1 月 28 日的新闻稿（<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">0128_pass_en.pdf</a>）。未满 6 岁的规定依据 Klook 商品页的说明。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>新旧对比</span>
          <h2 className={styles.sectionTitle}>2026 年有什么变化？东北、长野新潟地区周游券与新周游券对比</h2>
          <p className={styles.bodyText}>
            两张地区周游券已经取消。JR 东日本于 2026 年 3 月 13 日停售，第二天起改为一张覆盖原来两个地区的 JR东日本铁路周游券——5 天 {PASS_5}，旧的 5 天地区券分别是 {OLD_TOHOKU} 和 {OLD_NAGANO}。3 月 13 日前买的旧券在有效期内仍可使用。
          </p>
          <Table head={["周游券", "价格（成人）", "地区", "状态"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}——新周游券与停售日期依据 JR 东日本<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日的新闻稿</a>；旧价格依据 JR 东日本原来的周游券页面（jreast.co.jp/en/multi/pass/eastpass_t.html 与 eastpass_n.html，2026 年 1–2 月的存档）。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            JR东日本铁路周游券该买东北地区还是长野新潟地区？
          </h3>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            两者都买不到了，现在要选的是 <strong>5 天还是 10 天</strong>。只去一个地区（东北环线，或新潟与长野）选 5 天券；两个地区都去，或者想慢慢玩，选 10 天券，只多 ¥15,000。短途行程可能两者都不需要：4 天的<Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">东北冬季行程（英文）</Link>（仙台、藏王、银山温泉）JR 车票共 ¥25,820。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路线图</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券路线图：哪些新干线适用？</h2>
          <p className={styles.bodyText}>
            JR 东日本的新干线全部可以从头坐到尾，只有北陆新干线到上越妙高为止。可以把下表当作路线图来看：不适用的两条线属于其他 JR 公司。
          </p>
          <Table head={["新干线", "起点到终点", "能否使用"]}>
            {mapRows.map((row) => (
              <tr key={row.line}>
                <td className={styles.tdProvider}>{row.line}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.on}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}——适用范围依据 JR 东日本的<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS 页面</a>（附官方路线图）与<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日的新闻稿</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>列车</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券可以乘隼号和成田特快吗？</h2>
          <p className={styles.bodyText}>
            两者都可以。隼号和小町号在东京–新青森之间可乘普通车厢指定席，从成田机场出发的成田特快是 JR 东日本的特急，也在适用范围内。不适用的是：新青森以北的北海道新干线、绿色车厢和 GranClass，以及东海道新干线。
          </p>
          <Table head={["线路", "能否使用", "说明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}——线路、合作铁路和日光特急依据 JR 东日本的<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">新闻稿</a>。如果行程靠近适用范围的边界，请在 JR 东日本官方线路图上确认边界车站。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>金泽</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券可以乘北陆新干线到金泽吗？</h2>
          <p className={styles.bodyText}>
            只能乘一部分。JR 东日本运营北陆新干线东京到<strong>上越妙高</strong>的区间，周游券适用这一段，可以到<strong>轻井泽</strong>和<strong>长野</strong>。从上越妙高到富山和<strong>金泽</strong>属于 JR 西日本，不适用。长野以北的滑雪地区，可以参考<Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en">东京到白马交通（英文）</Link>，里面说明了周游券适用的部分（到长野的新干线，或到白马站的梓号特急）和不适用的部分（Alpico 巴士）。
          </p>
          <p className={styles.bodyText}>
            去金泽的话，<Link href="/zh-cn/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陆拱型铁路周游券</Link>（¥35,000，{ARCH_CHECKED}核实）可乘东京–金泽–大阪。我们的<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>东京到金泽新干线攻略（英文）</Link>把它与单程票和 JR Pass 做了比较。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券和 JR Pass 比，划算吗？</h2>
          <p className={styles.bodyText}>
            远到青森的行程就划算：东京 → 仙台 → 新青森再回东京，单买共 {LOOP_TOTAL}，5 天券 {PASS_5}，可省 {LOOP_SAVING}。7 天 JR Pass（官网 ¥50,000，代理商 ¥53,000）只有在行程包括京都或大阪时才更合适，因为 JR东日本铁路周游券不能乘东海道新干线。
          </p>
          <Table head={["行程", "单买票价", "周游券", "结果"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}——单程运费 + 指定席特急费，成人、通常期，依据 JR 东日本 eki-net 2026 年 3 月 14 日起购票适用的价格表（<a href={EKI_URL} target="_blank" rel="noopener noreferrer">pr_tohoku_hokkaido_hayabusa_normal.pdf</a>）。旺季每段特急费贵 ¥200–¥400，周游券会更划算一些。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 预订 JR东日本铁路周游券 →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["你的行程", "建议", "原因"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            付款前请在商品页确认两件事：<strong>取消条件</strong>，以及<strong>兑换券要在哪个车站兑换</strong>。滑雪季的新干线和东北赏枫季的周末很早就会订满，拿到周游券后请尽早预订座位。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR东日本铁路周游券 →
            </KlookLink>
            <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              比较东京广域周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券、东京广域周游券与 JR Pass 比较</h2>
          <Table head={["周游券", "价格（成人）", "适用范围", "适合谁"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            JR东日本铁路周游券于 {CHECKED}核实；东京广域周游券依据我们的<Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={textLink}>JR东京广域周游券攻略</Link>（{WIDE_CHECKED}）；2026 年 10 月 1 日起海外代理商的 JAPAN RAIL PASS 价格依据<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>JR Pass 攻略（英文）</Link>。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券在哪里买？</h2>
          <p className={styles.bodyText}>
            出发前可在 JR-EAST Train Reservation 或代理平台在线购买，到日本后也可在周游券范围内的 JR EAST TRAVEL SERVICE CENTER 和部分车站购买。需要非日本护照（在日外国居民也可以），领取时须出示护照原件。
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR东日本铁路周游券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            预订座位和兑换券都在手机上，抵达日本时就需要能上网。请参考我们的<Link href="/zh-cn/guides/esim/best-esim-japan" style={textLink}>日本eSIM推荐</Link>比较。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订座位</span>
          <h2 className={styles.sectionTitle}>JR东日本铁路周游券可以预订座位吗？</h2>
          <p className={styles.bodyText}>
            可以。普通车厢指定席已包含在周游券内，不另收费。请在上车前到指定席售票机或 JR 售票处取得指定席券。绿色车厢和 GranClass 需另付费用。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日游</span>
          <h2 className={styles.sectionTitle}>GALA汤泽和轻井泽，用周游券还是参加一日游？</h2>
          <p className={styles.bodyText}>
            两地都在 JR东日本铁路周游券范围内，但如果这是你从东京出发的唯一行程，¥16,000 的<Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={linkStyle}>JR东京广域周游券</Link>（3 天；不用周游券时轻井泽往返 ¥11,860、GALA汤泽往返 ¥14,260）或预订一日游更便宜。我们的<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>东京到 GALA汤泽交通</Link>、<Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>轻井泽一日游（英文）</Link>和<Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>日光一日游（英文）</Link>攻略比较了各种方式。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              GALA汤泽滑雪一日游 →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              新干线轻井泽一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            东北这一侧，<Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>那须野生动物园（Nasu Safari Park，英文）</Link>从那须盐原站或黑矶站乘巴士前往（成人 ¥3,200，Safari 巴士另付）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在岩手，<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>安比高原（英文）</Link>的 1 日缆车票 12 月 19 日起成人 ¥9,500，<Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>雫石（英文）</Link>为 ¥6,800。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在仙台，<Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>仙台海洋森林水族馆（英文）</Link>成人 ¥2,400，3 月 19 日前开放时间为 10:00–17:00。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在大宫，<Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>埼玉铁道博物馆（英文）</Link>前一天之前购票成人 ¥1,500，当天 ¥1,600。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="JR 东日本之旅接下来预订什么"
          intro="周游券负责列车，以下产品负责目的地的那一天。请打开商品页查看你出行日期的当前价格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "银山温泉之旅（2026–27）：一日游、冬季与煤气灯（英文）" },
            { href: "/guides/attractions/zao-snow-monsters-tour", title: "藏王树冰之旅（2026–27）：季节、缆车与一日游（英文）" },
            { href: "/zh-cn/guides/transport/hokuriku-arch-pass", title: "JR 北陆拱型铁路周游券 2026 价格 ¥35,000 是否划算" },
            { href: "/zh-cn/guides/transport/tokyo-wide-pass", title: "JR东京广域周游券 2026：价格 ¥16,000、适用范围与是否划算" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：新价格与是否划算（英文）" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽新干线（2026）：时间、价格与周游券（英文）" },
            { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "北海道铁路周游券（2026）：价格与是否划算" },
            { href: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京到GALA汤泽 2026-27：新干线时间・票价・开放日" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "东京出发轻井泽一日游（英文）" },
            { href: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour", title: "地狱谷野猿公苑（2027）：东京出发一日游与交通" },
            { href: "/guides/attractions/nikko-day-trip", title: "东京出发日光一日游（英文）" },
            { href: "/guides/transport", title: "更多日本交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一张周游券玩转东北、新潟和长野</h2>
            <p className={styles.ctaBannerDesc}>
              5 天 {PASS_5}，10 天 {PASS_10}，含新干线指定席。只从东京一日游？<Link href="/zh-cn/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>JR东京广域周游券</Link>价格不到一半。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR东日本铁路周游券 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京广域周游券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
