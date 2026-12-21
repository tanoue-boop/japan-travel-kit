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
  HkPassBuyRules,
  HkPassByLength,
  HkPassChooser,
  HkPassSnowRefund,
} from "../../../../components/HokkaidoRailPassExtras";
import {
  furanoBieiBluePondDayTour,
  japanWinterStayAreas,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/transport/hokkaido-rail-pass, as of 2026-12-08 (task
// jtk-20261207-TR03). Same sections, tables, FAQ (10) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Hokkaido, checked 3 Nov 2026);
// nothing added and no first-hand claims.
// Title term: JR 北海道铁路周游券. JR Hokkaido's own Simplified Chinese pages
// (jrhokkaido.co.jp/global/cn/ticket/railpass/) write "北海道铁路周游券" and
// "札幌-富良野区域铁路周游券"; jreast.co.jp/zh-CHS and jrailpass.com/zh use the same 铁路周游券
// wording. "通票" is not how JR Hokkaido names it, so it stays out of the title.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// R03 (21 Dec 2026): same blocks as the English page from components/HokkaidoRailPassExtras.tsx
// (break-even by 5 / 7 / 10 days + Klook pass button + Sapporo / Hakodate / Asahikawa hotels, the
// four-pass chooser, who can buy + 20 Oct 2026 machines, snow refunds); FAQ cut to five; H1 = title.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/hokkaido-rail-pass";
const TITLE = "JR 北海道铁路周游券 2026：5 日 ¥22,000，价格与是否划算";
const H1 = TITLE; // R03: H1 = title, same word order
const DESC =
  "JR 北海道铁路周游券价格：预购 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000。可以乘坐哪些列车、为什么不能乘新干线，以及哪些行程买了才划算。";

const CHECKED_ISO = "2026-12-21";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const PASS_5 = "¥22,000";
const PASS_7 = "¥28,000";
const PASS_10 = "¥37,000";

const PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const AREA_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const TRANSFER_URL = klookFor(newChitoseAirportTransfers.url, LOCALE);
const FURANO_TOUR_URL = klookFor(furanoBieiBluePondDayTour.url, LOCALE);
const SAPPORO_HOTELS_URL = klookFor(japanWinterStayAreas[6].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：JR 北海道官方价格表。 */
const priceRows = [
  { type: "连续 5 日", adultPre: PASS_5, adultStation: "¥23,000", childPre: "¥11,000", childStation: "¥11,500" },
  { type: "连续 7 日", adultPre: PASS_7, adultStation: "¥29,000", childPre: "¥14,000", childStation: "¥14,500" },
  { type: "连续 10 日", adultPre: PASS_10, adultStation: "¥38,000", childPre: "¥18,500", childStation: "¥19,000" },
];

/** 表 2：周游券可以使用的范围。 */
const coverageRows = [
  {
    service: "JR 北海道特急、快速与普通列车",
    allowed: "✓ 可以乘坐",
    note: "普通车厢的指定席或自由席。目前所有特急列车均为全车指定席，上车前请先领取指定席车票，无需另付费用。",
  },
  {
    service: "快速 Airport（新千岁机场 ⇄ 札幌 ⇄ 小樽）",
    allowed: "✓ 可以乘坐",
    note: "机场这一段按自由席普通票价单程 ¥1,230，因此抵达机场后即可开始使用周游券。",
  },
  {
    service: "部分 JR 北海道巴士",
    allowed: "△ 部分线路",
    note: "JR 北海道用 PDF 列出可乘坐的线路；城际巴士与临时巴士不在其内。",
  },
  {
    service: "北海道新干线（新函馆北斗及以南）",
    allowed: "✗ 不能乘坐",
    note: "JR 北海道明确排除。新函馆北斗到东京需另购车票，普通票价 ¥23,760。",
  },
  {
    service: "绿色车厢（Green Car）",
    allowed: "✗ 需另付费",
    note: "除周游券外，还要另付特急费用与绿色车厢费用。",
  },
  {
    service: "札幌地铁、有轨电车、道南渔火铁道",
    allowed: "✗ 不能乘坐",
    note: "周游券仅适用于 JR（出了 JR 检票口即不适用）。在札幌市内仍需要 Kitaca／Suica 卡或地铁一日券。",
  },
  {
    service: "SL 冬季湿原号（SL Fuyu-no-Shitsugen，冬季蒸汽火车）",
    allowed: "✗ 指定席费用另计",
    note: "JR 北海道为这班列车单独列出指定席费用。",
  },
];

/** 表 3：计算所用的普通票价，均为单程。 */
const fareRows = [
  { journey: "新千岁机场 → 札幌（快速 Airport，自由席）", fare: "¥1,230", note: "指定席 u-Seat 车厢 ¥2,230。" },
  { journey: "札幌 → 小樽（快速 Airport，自由席）", fare: "¥800", note: "指定席 ¥1,800。" },
  { journey: "札幌 → 旭川（特急 Lilac／Kamui）", fare: "¥5,440", note: "JR 北海道示范路线为 1 小时 25 分钟。" },
  { journey: "札幌 → 富良野（富良野薰衣草特急）", fare: "¥5,440", note: "仅夏季运行，约 2 小时。旭川–富良野普通列车 ¥1,380，旭川–美瑛 ¥680。" },
  { journey: "札幌 → 登别（特急北斗 Hokuto／铃兰 Suzuran）", fare: "¥4,890", note: "洞爷 ¥6,690。" },
  { journey: "札幌 → 函馆（特急北斗 Hokuto）", fare: "¥9,770", note: "单一区间中，对周游券是否划算影响最大的一段。" },
  { journey: "札幌 → 钏路（特急大空 Ozora）", fare: "¥10,320", note: "带广 ¥8,120。" },
  { journey: "札幌 → 网走（特急鄂霍次克 Okhotsk）", fare: "¥10,870", note: "冬季前往观赏流冰的路线。" },
  { journey: "札幌 → 稚内（特急宗谷 Soya）", fare: "¥14,420", note: "北海道最北端，单程就已是 5 日券价格的三分之二。" },
];

/** 表 4：四种实际行程的测算。 */
const worthRows = [
  {
    plan: "5 天：机场往返、函馆往返、旭川往返",
    normal: "¥32,880",
    pass: `${PASS_5}（5 日券）`,
    verdict: "✓ 省 ¥10,880",
    why: "¥1,230 × 2 + ¥9,770 × 2 + ¥5,440 × 2。仅函馆往返就要 ¥19,540。",
  },
  {
    plan: "7 天：机场往返、函馆往返、钏路往返、旭川往返",
    normal: "¥53,520",
    pass: `${PASS_7}（7 日券）`,
    verdict: "✓ 省 ¥25,520",
    why: "有东部和南部的长途区间时，JR 北海道铁路周游券最划算。",
  },
  {
    plan: "住札幌 4 天：机场、小樽、富良野与美瑛、旭川",
    normal: "¥29,270",
    pass: "¥11,000（札幌–富良野区域周游券）",
    verdict: "区域周游券更划算",
    why: "JR 北海道官方测算示例。5 日JR 北海道铁路周游券也划算，但区域周游券只要一半价格。",
  },
  {
    plan: "住札幌，机场加一天小樽",
    normal: "¥4,060",
    pass: `${PASS_5}（5 日券）`,
    verdict: "✗ 不必购买",
    why: "¥1,230 × 2 + ¥800 × 2。使用 IC 卡逐次支付车费即可。",
  },
];

/* 표 5 → HkPassChooser (components/HokkaidoRailPassExtras.tsx, R03). */

const buySteps = [
  {
    title: "出发前购买，或在北海道的车站购买",
    desc: `提前通过 JR-EAST Train Reservation 网站、日本境外的旅行社或 Klook 等渠道购买，比在车站购买便宜 ¥1,000（儿童 ¥500）。JR 北海道也在新千岁机场站和札幌站的指定售票处以及具备护照读取功能的售票机出售。核实日期：${CHECKED}。`,
  },
  {
    title: "带护照原件领取",
    desc: "JR 北海道要求出示有效护照，不接受日本在留卡或护照复印件。提前购买的兑换券在指定售票处或售票机兑换，大多数旅客在新千岁机场站兑换。",
  },
  {
    title: "谨慎选择开始日期，之后无法更改",
    desc: "5、7、10 日从你选择的开始日期起连续计算，JR 北海道说明开始日期无法更改。没有可自选日期的周游券。",
  },
  {
    title: "每次乘特急前先领取指定席车票",
    desc: "特急全部是指定席，上车前需要指定席车票。持周游券无需另付费用，可在售票机或售票处领取。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 北海道铁路周游券多少钱？",
    a: "成人预购连续 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000；在北海道车站购买各贵 ¥1,000，为 ¥23,000、¥29,000、¥38,000。6–11 岁儿童预购为 ¥11,000、¥14,000、¥18,500。以上为 2026 年 12 月 21 日确认的 JR 北海道官方价格。",
  },
  {
    q: "JR 北海道铁路周游券划算吗？",
    a: "行程有函馆或道东、道北长途才划算。札幌–函馆往返原价 ¥19,540，比 5 日券 ¥22,000 少 ¥2,460，加上新千岁机场列车往返正好 ¥22,000。再加旭川往返的 5 日为 ¥32,880；含网走的 7 日为 ¥45,340（周游券 ¥28,000）；环岛 10 日为 ¥82,860（周游券 ¥37,000）。不去函馆的话，¥11,000 札幌–富良野区域周游券更便宜。",
  },
  {
    q: "JR 北海道铁路周游券可以乘北海道新干线吗？",
    a: "不行。JR 北海道明确排除北海道新干线，新函馆北斗到新青森或东京需另买车票（到东京原价 ¥23,760）。JR 东日本・南北海道铁路周游券（¥40,000，6 日）和全国版 JAPAN RAIL PASS 则可以乘坐。",
  },
  {
    q: "谁可以买？2026 年 10 月起有什么变化？",
    a: "持非日本护照的人都能买，须出示护照原件（复印件、在留卡不行）。2026 年 10 月 20 日起，札幌站（5:30–23:50）和新千岁机场站（7:00–22:00）的护照读取售票机可购买周游券、领取 JR-EAST Train Reservation 的预约，并兑换当天起开具的日本旅行（NTA）电子兑换券。纸质兑换券和 JTRweb 电子票仍须到指定窗口。",
  },
  {
    q: "大雪停运可以退款吗？",
    a: "不行。JR 北海道表示开始使用后，无论任何原因（包括列车停运、延误）都不延长有效期、不退款，也不承担额外交通和住宿费。开始使用前或完全未使用时，可在指定窗口扣 10% 手续费退款（JR-EAST Train Reservation 购买为 ¥560）。",
  },
];

const tours = [
  withKlookLocale(jrHokkaidoRailPass, LOCALE, {
    title: "JR 北海道铁路周游券",
    desc: "JR 北海道铁路周游券，有连续使用和自选日期两种。从新千岁入境、只在北海道内移动而不南下本州的行程，可以比较这张周游券的价格",
  }),
  withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
    title: "札幌出发富良野、美瑛青池、四季彩之丘一日游",
    desc: "包含白金青池和四季彩之丘花田的一日游，行程内含乘坐拖拉机和薰衣草枕头手作体验",
  }),
  withKlookLocale(otaruSnowParkDayTour, LOCALE, {
    title: "小樽、白色恋人公园与雪上乐园一日游",
    desc: "一天游览小樽运河与蒸汽钟、白色恋人公园，以及雪上活动的北海道一日游",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "JR 北海道铁路周游券" }];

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

export default function ZhCnHokkaidoRailPassPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新日期：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            把 JR 北海道铁路周游券，与它替代的普通票价相比，也与住札幌时更便宜的两张区域周游券相比。
          </p>
          <div className={styles.heroBadges}>
            {[`价格核实日期：${CHECKED}`, "JR 北海道官方数据", "按实际线路测算是否划算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5 / 7 / 10 日</p>
                <p className={styles.verdictStatValue}>{PASS_5} / {PASS_7} / {PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>在车站购买</p>
                <p className={styles.verdictStatValue}>贵 ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急</p>
                <p className={styles.verdictStatValue}>可以乘坐，含指定席</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>北海道新干线</p>
                <p className={styles.verdictStatValue}>不能乘坐</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 北海道铁路周游券</strong>预购连续 5 日 <strong>{PASS_5}</strong>、7 日 <strong>{PASS_7}</strong>、10 日 <strong>{PASS_10}</strong>（车站购买贵 ¥1,000），<strong>不能乘坐北海道新干线</strong>。只有札幌–函馆往返的话，原价 <strong>¥19,540</strong>，比 5 日券少 ¥2,460；加上新千岁机场列车往返才正好 ¥22,000 持平，再加旭川往返的 5 日行程则是 ¥32,880。没有函馆或道东、道北长途的话，<strong>¥11,000 札幌–富良野区域周游券</strong>更划算。价格和票价于 {CHECKED} 在 jrhokkaido.co.jp 确认。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR 北海道铁路周游券 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                札幌–富良野区域周游券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>JR 北海道铁路周游券多少钱？</h2>
          <p className={styles.bodyText}>
            成人按连续 5、7、10 日分别为 {PASS_5}、{PASS_7}、{PASS_10}。抵达前购买，每位成人便宜 ¥1,000、每位儿童便宜 ¥500。
          </p>
          <Table head={["周游券", "成人，预购", "成人，车站购买", "儿童（6–11 岁），预购", "儿童，车站购买"]}>
            {priceRows.map((row) => (
              <tr key={row.type}>
                <td className={styles.tdProvider}>{row.type}</td>
                <td className={styles.tdPrice}>{row.adultPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.adultStation}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childStation}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            JR 北海道官方价格表，核实日期：{CHECKED}。全年出售。未满 6 岁的规定依 Klook 商品页说明：0 到 5 岁不占座位者免费。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>JR 北海道铁路周游券可以乘坐哪些列车？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            北海道新干线以外的 JR 北海道全线：特急、快速和普通列车的普通车厢指定席或自由席。买不买，通常取决于不包含的项目。
          </p>
          <Table head={["列车、服务", "周游券可用？", "说明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            适用范围依 JR 北海道周游券页面，核实日期：{CHECKED}。周游券不包含的地铁和 IC 卡，请看{" "}
            <Link href="/zh-cn/guides/transport/ic-cards-japan" style={sourceLink}>
              日本 IC 卡攻略
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新干线</span>
          <h2 className={styles.sectionTitle}>JR 北海道铁路周游券可以乘北海道新干线吗？</h2>
          <p className={styles.bodyText}>
            不能。JR 北海道明确排除<strong>北海道新干线</strong>，所以从新函馆北斗经青函隧道前往新青森和东京的区间，一律要另购车票。按 JR 北海道普通票价，新函馆北斗到东京单程 ¥23,760。
          </p>
          <p className={styles.bodyText}>
            如果从东京经陆路前来，有两种做法：单独购买这段新干线车票，在函馆开始使用北海道周游券；或比较包含北海道新干线的其他周游券价格。全国版{" "}
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>
              JAPAN RAIL PASS
            </Link>
            可以乘坐北海道新干线，JR 东日本的部分请看{" "}
            <Link href="/zh-cn/guides/transport/jr-east-pass" style={linkStyle}>
              JR东日本铁路周游券攻略
            </Link>
            。
          </p>
        </section>

        {/* R03: break-even by 5 / 7 / 10 days, Klook pass button, Sapporo / Hakodate / Asahikawa hotels */}
        <HkPassByLength locale="zh-cn" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR 北海道铁路周游券可以抵哪些原价车票？</h2>
          <p className={styles.bodyText}>
            把本来就要买的车票加起来看看。以下都是 JR 北海道的单程普通票价，已含特急指定席。JR 北海道英文票价页未列出的短途区间（例如札幌–美瑛直达）不做估算而直接略去，因此周游券看起来会比实际稍微不划算一点。
          </p>
          <Table head={["区间（单程）", "普通票价", "说明"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            票价依 JR 北海道普通车票页面，核实日期：{CHECKED}。6 到 11 岁儿童半价。
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["你的行程", "普通票价", "周游券", "结论", "计算方式"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td className={styles.tdPrice}>{row.normal}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>简单判断方法：</strong>一次札幌–函馆往返（¥19,540）就几乎等于 5 日券的价格。去一次钏路、网走或稚内也一样。如果行程两者都没有，购买前请先比较下方的区域周游券。
          </p>
          <p className={styles.bodyText}>
            付款前，请在商品页确认两件与票价无关的事：<strong>取消条件</strong>（周游券领取后无法更改开始日期），以及<strong>在哪个车站用兑换券换取周游券</strong>。晚上才抵达新千岁的话，可能要第二天早上才能领取周游券。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR 北海道铁路周游券 →
            </KlookLink>
            <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              比较札幌–富良野区域周游券 →
            </KlookLink>
          </div>
        </section>

        <HkPassChooser locale="zh-cn" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>在北海道改用 JR Pass 更好吗？</h2>
          <p className={styles.bodyText}>
            只有北海道是更长铁路旅程的一部分时才是。只在北海道内移动的话，JR 北海道铁路周游券 7 日券 {PASS_7}，全国版 JAPAN RAIL PASS 7 日券则要 <strong>¥53,000</strong>。JR Pass 包含北海道新干线区间（新函馆北斗–东京单程 ¥23,760），所以只有同时从本州经陆路过来才值得。如果坐飞机抵达新千岁，请买北海道周游券。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购买方式</span>
          <h2 className={styles.sectionTitle}>JR 北海道铁路周游券在哪里购买和领取？</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            购买资格因购票渠道略有不同。<strong>JR 北海道</strong>向所有持外国护照的旅客出售；<strong>Klook 商品页</strong>补充说明日本永久居民不符合资格。如果你持外国护照居住在日本，付款前请先确认。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR 北海道铁路周游券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 Klook 日本 eSIM →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            指定席预约、列车延误信息和兑换券都在手机上，所以抵达后马上就需要能上网。{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={sourceLink}>
              日本eSIM推荐
            </Link>
            按核实过的价格比较各个套餐。
          </p>
        </section>

        {/* R03: eligibility + 20 Oct 2026 passport-reader machines; snow cancellations and refunds */}
        <HkPassBuyRules locale="zh-cn" />
        <HkPassSnowRefund locale="zh-cn" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预约座位</span>
          <h2 className={styles.sectionTitle}>持 JR 北海道铁路周游券需要预约座位吗？</h2>
          <p className={styles.bodyText}>
            乘特急需要。JR 北海道说明特急全部是指定席，上车前需要指定席车票；持周游券免费，可在售票机或售票处领取。快速和普通列车（包括快速 Airport）无需预约。
          </p>
          <p className={styles.bodyText}>
            如果带着滑雪装备，或住在列车到不了的酒店，可以改为预订从新千岁出发的接送服务，代替快速 Airport。度假村巴士的比较请看{" "}
            <Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>
              二世谷滑雪攻略
            </Link>
            。
          </p>
          <KlookLink
            href={TRANSFER_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比较新千岁机场接送 →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日游</span>
          <h2 className={styles.sectionTitle}>富良野、美瑛和小樽，坐火车还是参加旅行团？</h2>
          <p className={styles.bodyText}>
            持周游券可搭乘列车前往旭川站、美瑛站和富良野站，但青池和美瑛周边的花田都要从车站搭车前往。札幌出发的巴士一日游可以一次预订这些景点；{" "}
            <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>
              札幌出发富良野、美瑛一日游攻略（英文）
            </Link>
            比较了冬季灯光路线、夏季薰衣草路线和坐火车的方式。小樽则不同，乘快速 Airport 只要 ¥800、车程短，不参加旅行团也很方便，请看{" "}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en" style={linkStyle}>
              小樽一日游攻略（英文）
            </Link>
            ，以及按天计算周游券的{" "}
            <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>
              北海道 7 日游
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FURANO_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              富良野、美瑛一日游 →
            </KlookLink>
            <KlookLink href={SAPPORO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              札幌站周边酒店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            两款适用范围较小的地区周游券另有攻略：旭川、美瑛和富良野请看<Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野区域铁路周游券</Link>，小樽和登别请看<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>札幌–登别区域周游券（英文）</Link>。先抵达机场的话，<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到札幌</Link>乘快速 Airport 37 分钟、¥1,230，本页所有周游券都可以乘坐。
          </p>
        </section>
        <EsimCtaBottom />

        {/* Sapporo-only HotelStayBlock moved under the break-even table as three cities (R03). */}

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="北海道铁路旅行接下来预订什么"
          intro="周游券可用于安排铁路交通，以下旅游产品则适合安排抵达后的观光行程。请打开商品页查看出行日期的最新价格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出发富良野、美瑛一日游（2026）：冬季灯光（英文）" },
            { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7日游（2027）：每日路线与周游券算法" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出发小樽一日游（英文）" },
            { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭（2027）：2/4–11 三会场免费，该订什么" },
            { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教练课与四大区域" },
            { href: "/zh-cn/guides/transport/jr-east-pass", title: "JR东日本铁路周游券 2026：5 天 ¥35,000，东北与长野新潟地区是否划算" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：新价格与是否划算" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程 2026：7天路线、札幌雪祭2/4–11、滑雪温泉" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一次函馆往返就几乎等于周游券价格</h2>
            <p className={styles.ctaBannerDesc}>
              {PASS_5} 可乘 5 天 JR 北海道列车，含指定席。只在札幌和富良野之间移动？¥11,000 的区域周游券更便宜。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR 北海道铁路周游券 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看札幌–富良野区域周游券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
