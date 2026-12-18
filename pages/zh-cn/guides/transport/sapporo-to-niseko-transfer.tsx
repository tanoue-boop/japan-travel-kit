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
import {
  hokkaidoPrivateCarCharterNiseko,
  japanWinterStayAreas,
  klookEsim,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoTransferTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (/guides/transport/sapporo-to-niseko-transfer) section by section as of
// 2026-12-04 (task jtk-20261204-TR01): same sections, three tables, FAQ (5) and Klook CTAs in the
// same order. Every fare, time, date and source is the English page's (checked 3 Dec 2026); nothing
// is added. Title term: 札幌到二世谷 — 二世谷 as in /zh-cn/guides/attractions/niseko-lift-ticket and
// niseko-ski-tours, and as Klook's zh-CN listing writes the transfer ("札幌市区往返二世谷滑雪场");
// 新雪谷 is given once in the hero. Resort areas stay in Latin (Hirafu, Annupuri, Niseko Village)
// as on the niseko-lift-ticket edition.
// No Klook ad id: the spare list in data/klook-adids.json was empty on 4 Dec 2026.
// Updated to mirror the English page as of 2026-12-11 (task jtk-20261211-R07): JR fares ¥2,240 /
// ¥2,530 from JR Hokkaido's trunk-line table, the train timetable table, the "Do you need to book"
// section, question-form H2s, the new FAQ (5) and the same-day cards under the main table.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/sapporo-to-niseko-transfer";
const TITLE = "札幌到二世谷巴士、火车与接驳车比较（2026-27 票价）";
const H1 = "札幌到二世谷巴士、火车与接驳车比较（2026-27 冬季票价）";
const CRUMB = "札幌到二世谷巴士、火车与接驳车比较";
const DESC =
  "札幌到二世谷巴士还是火车？滑雪巴士 ¥6,000、3 小时 6 分可放雪具；中央巴士到俱知安 ¥2,320 无需预约；JR 经小樽 ¥2,240，约 2 小时。";

const CHECKED = dateLabel("2026-12-11", LOCALE);

const SKIBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const KOSOKU_URL = "https://www.chuo-bus.co.jp/highway/?t=26&ope=list&o=1";
const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const LINER_SAPPORO_URL = "https://www.access-n.jp/winter2026/skibus/detail/sapporo_rusutsu_niseko.html";
const NU_URL = "https://www.niseko.ne.jp/en/getting-to-niseko/";
const NU_SAPPORO_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const JR_IC_URL = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/ic_card_202408_en.pdf";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/fare/pdf/06.pdf";
const JR_DOWN_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2851";
const JR_UP_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2850";
const SKIBUS_EN_URL = "https://teikan.chuo-bus.co.jp/en/course/7768";

const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);
const CAR_URL = klookFor(hokkaidoPrivateCarCharterNiseko.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HOTELS_URL = klookFor(japanWinterStayAreas[7].url, LOCALE);
const GEAR_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);

// Same-day cards under the shuttle CTA, as on the English page (task-jtk-20261207-04): lift ticket
// with gear delivery (131157), Niseko hotels, eSIM. Live in Klook's search index on 7 Dec 2026. No price.
const sameDayCards: KlookSameDayCard[] = [
  { kind: "缆车票＋雪具租赁", label: "二世谷缆车票＋雪具送到酒店", ctaLabel: "查看缆车票与雪具租赁 →", url: GEAR_URL, why: "巴士载人和行李；这款商品把缆车票和双板或单板雪具送到你在二世谷的酒店，无需从札幌携带雪具。" },
  { kind: "酒店", label: "二世谷酒店", ctaLabel: "查看二世谷酒店 →", url: HOTELS_URL, why: "滑雪巴士和 Resort Liner 停靠比罗夫与 新雪谷村（Niseko Village）的酒店，下车站点取决于你预订的酒店。" },
  { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 eSIM →", url: ESIM_URL, why: "从抵达新千岁机场起，就能用手机查看巴士预约、暴雪通知及酒店接驳车联系电话。" },
];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel={KLOOK_REL} style={linkStyle}>{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

type ModeRow = { mode: string; time: string; fare: string; runs: string; booking: string; skis: string };

const modeRows: ModeRow[] = [
  {
    mode: "携带雪具的首选：二世谷滑雪巴士（中央巴士，札幌站北口发车）",
    time: "到 Hirafu 3 小时 6 分钟，之后继续开往 Niseko Village 与 Annupuri",
    fare: "¥6,000（往返 ¥10,000）",
    runs: "每天 2 班（7:50、9:20），2026 年 12 月 12 日至 2027 年 3 月 22 日",
    booking: "需预约",
    skis: "可以，是开到各酒店停靠站的滑雪巴士",
  },
  {
    mode: "Hokkaido Resort Liner（札幌各酒店发车）",
    time: "视酒店上车时间而定",
    fare: "¥6,000（儿童 ¥5,000）",
    runs: "每天，2026 年 12 月 2 日至 2027 年 3 月 31 日",
    booking: "需预约，只停靠已预约的站点",
    skis: "滑雪装备＋其他行李 1 件，雪板须装袋或装箱，不能穿雪靴上车",
  },
  {
    mode: "无需换乘中最便宜：中央巴士高速二世谷号（札幌站前发车）",
    time: "到俱知安 2 小时 39 分钟，到 Iroha 3 小时 12 分钟",
    fare: "到俱知安 ¥2,320，到 Iroha ¥2,820",
    runs: "每天 3 班（8:35、10:35、13:35），全年运行",
    booking: "不接受预约，下车时付款，可用 IC 卡",
    skis: "大件行李放行李舱，不停靠 Hirafu",
  },
  {
    mode: "最便宜：JR 列车，经小樽换乘到俱知安站或二世谷站",
    time: "到俱知安含换乘约 2–2.5 小时；二世谷 Liner 2 小时 02 分钟",
    fare: "到俱知安 ¥2,240，到二世谷站 ¥2,530；可使用北海道铁路周游券",
    runs: "小樽 → 俱知安每天 12 班，全年运行；直达 1 班（二世谷 Liner，札幌 17:50 发）",
    booking: "无需预约；购买纸质车票（到俱知安、二世谷不能用 IC 卡）",
    skis: "换乘时需自行搬运行李；之后坐巴士或出租车到雪场",
  },
  {
    mode: "最快：包车",
    time: "约 2–2.5 小时，雪天更久",
    fare: "每车 ¥25,000 起（机场出发）",
    runs: "可自行选择出发时间",
    booking: "需预约",
    skis: "直达住宿地点门口",
  },
  {
    mode: "租车自驾",
    time: "约 2–2.5 小时（国道 230 号，到 Hirafu 约 92 公里）",
    fare: "每天 ¥8,000 起，油费另计",
    runs: "可自行选择出发时间",
    booking: "需预约",
    skis: "可携带的行李量取决于车辆后备箱空间",
  },
];

const sapporoBusRows = [
  ["札幌站北口 → Hirafu（滑雪巴士，需预约）", "7:50、9:20（真驹内 8:30、10:00）", "10:56、12:26", "¥6,000"],
  ["Hirafu → 札幌站（滑雪巴士，需预约）", "14:39、15:59", "17:45、19:05", "¥6,000"],
  ["札幌站前 → 俱知安（高速二世谷号，无需预约）", "8:35、10:35、13:35", "11:14、13:14、16:14（Iroha 11:47、13:47、16:47）", "¥2,320（到 Iroha ¥2,820）"],
];

/** JR Hokkaido, Hakodate Line, December 2026 timetable. Sapporo → Otaru is about 32 min by Rapid Airport. */
const trainRows = [
  ["札幌 → 俱知安，直达（快速二世谷 Liner）", "17:50", "19:52", "¥2,240"],
  ["小樽 → 俱知安（在小樽换乘）", "6:13、8:06、9:36、10:59、12:24、13:49、15:36、17:46、18:43、19:30、21:35、22:30", "7:44、9:23、10:52、12:15、13:51、15:07、16:50、19:02、19:52、20:47、22:49、23:45", "札幌出发 ¥2,240"],
  ["俱知安 → 札幌，直达", "6:19；二世谷 Liner 6:56（二世谷站 6:38）", "8:18；8:50", "¥2,240"],
  ["俱知安 → 小樽（换乘前往札幌）", "5:19、8:01、9:34、11:46、12:55、14:09、16:21、17:44、18:32、19:28、21:40", "6:34、9:17、10:47、13:01、14:09、15:26、17:36、19:02、19:49、20:44、22:50", "到札幌 ¥2,240"],
];

const airportBusRows = [
  ["新千岁机场（国内线）→ Hirafu", "10:00、13:40、14:40、15:30", "13:33、17:13、18:13、19:03", "¥6,000"],
  ["Hirafu → 新千岁机场（国内线）", "8:00、9:00、10:00、15:30", "11:28、12:28、13:28、18:58", "¥6,000"],
];

const faqItems: FaqItem[] = [
  {
    q: "从札幌坐巴士到二世谷怎么走？",
    a: `有两种方式。需预约的二世谷滑雪巴士（中央巴士）于 7:50 和 9:20 从札幌站北口发车，3 小时 6 分钟到达 Hirafu，票价 ¥6,000，运行时间为 2026 年 12 月 12 日至 2027 年 3 月 22 日；Hokkaido Resort Liner 每天到札幌各指定酒店接送乘客，票价 ¥6,000。不预约的话，可乘每天 3 班的中央巴士高速二世谷号：到俱知安 2 小时 39 分钟、¥2,320，到 Iroha ¥2,820。确认日期：${CHECKED}。`,
  },
  {
    q: "札幌到二世谷有直达火车吗？",
    a: `每天 1 班：快速二世谷 Liner 于 17:50 从札幌发车，19:52 到达俱知安。其他札幌到二世谷的列车都须在小樽换乘（从札幌约 32 分钟），小樽每天有 12 班列车开往俱知安，约需 1 小时 15 分钟。票价到俱知安 ¥2,240，到二世谷站 ¥2,530；不能使用 IC 卡，可使用北海道铁路周游券。从这两个车站前往雪场需换乘巴士或出租车。确认日期：${CHECKED}。`,
  },
  {
    q: "札幌到二世谷的巴士需要预约吗？",
    a: "冬季滑雪巴士和 Hokkaido Resort Liner 需要，两者都只接受预约乘车，Niseko United 建议至少提前 3 天预约，12 月下旬至 1 月上旬请更早。中央巴士全年运行的高速二世谷号不接受预约：在札幌站前上车，下车时付款。北海道 Access Network 的取消费用为出发前 7–2 天 30%、前一天 40%、当天 50%。",
  },
  {
    q: "带着滑雪装备从札幌去二世谷，哪种方式最好？",
    a: "需预约的滑雪巴士或 Resort Liner：装箱的双板或单板与每人另 1 件行李放在行李舱，巴士停靠 Hirafu 和 Niseko Village 的酒店。不能穿雪靴上车。每人都带单板雪具袋的团体选择包车更方便；坐火车的话，在小樽换乘时以及从俱知安站出发时都要自己搬运所有行李。",
  },
  {
    q: "从新千岁机场怎么去二世谷？",
    a: "坐直达滑雪巴士，仅限冬季，需提前预约：Hokkaido Resort Liner（2026 年 12 月 1 日至 2027 年 3 月 30 日每天运行，直达班次到 Hirafu 约 2 小时 30 分钟）或二世谷滑雪巴士（2026 年 12 月 12 日至 2027 年 3 月 22 日，国内线航站楼每天 4 班）。单程都是 ¥6,000。国内线到达请预留 45 分钟，国际线到达请预留 90 分钟。",
  },
];

const tripPrepItems = [
  withKlookLocale(nisekoTransferTripPrep[0], LOCALE, {
    label: "二世谷酒店",
    ctaLabel: "查看二世谷酒店 →",
    why: "每班滑雪巴士都只停靠指定的二世谷酒店和站点，所以住在哪里决定了你要预约哪一班巴士、在哪一站下车。",
  }),
  withKlookLocale(nisekoTransferTripPrep[1], LOCALE, {
    label: "Hirafu 缆车票＋札幌往返巴士",
    ctaLabel: "查看 Hirafu 缆车票＋巴士 →",
    why: "适合住在札幌、不在二世谷过夜的行程：一次预订往返巴士和 Grand Hirafu 6 小时缆车票。",
  }),
  withKlookLocale(nisekoTransferTripPrep[2], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "12 月至 3 月，巴士预约确认、降雪与道路通知、酒店接驳车电话，全都要在手机上查看。",
  }),
  withKlookLocale(nisekoTransferTripPrep[3], LOCALE, {
    label: "二世谷接驳巴士（新千岁机场、札幌）",
    ctaLabel: "查看二世谷接驳巴士 →",
    why: "预订从新千岁机场或札幌出发的巴士座位，每人可在行李舱放滑雪装备和一件行李。",
  }),
  withKlookLocale(nisekoTransferTripPrep[4], LOCALE, {
    label: "二世谷包车",
    ctaLabel: "查看包车 →",
    why: "7–14 座车辆，按你选的时间出发，适合携带单板滑雪装备的团体游客，或航班时间与巴士班次无法衔接的旅客。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: CRUMB }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function ZhCnSapporoToNisekoTransferPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            札幌到二世谷（新雪谷）的所有巴士、经小樽的 JR 列车和包车接驳：冬季时刻、单程票价、每天班次、预约规定，以及各种交通方式的雪具携带规定。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "运营公司公布的 2026-27 冬季时刻表", "JR 票价依据 JR 北海道票价表"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最快</p>
                <p className={styles.verdictStatValue}>包车约 2–2.5 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜</p>
                <p className={styles.verdictStatValue}>JR ¥2,240，经小樽约 2 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>行李多</p>
                <p className={styles.verdictStatValue}>滑雪巴士 ¥6,000，3 小时 6 分</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>札幌到二世谷巴士</strong>：需预约的冬季滑雪巴士（中央巴士，2026 年 12 月 12 日至 2027 年 3 月 22 日）或从札幌各酒店出发的 Hokkaido Resort Liner 到 Hirafu（比罗夫）<strong>3 小时 6 分钟</strong>、<strong>¥6,000</strong>；中央巴士高速二世谷号到俱知安 <strong>2 小时 39 分钟</strong>、<strong>¥2,320</strong>，每天 3 班，无需预约。<strong>札幌到二世谷火车</strong>到俱知安 <strong>¥2,240</strong>，在小樽换乘约需 <strong>2 至 2.5 小时</strong>（直达的二世谷 Liner 每天 1 班，17:50 发车）；最快的是包车，门到门约 2 至 2.5 小时（Niseko United 公布的新千岁机场出发参考价为每车 ¥25,000 起）。携带雪具和行李箱的话，请预约滑雪巴士。资料来自中央巴士、二世谷巴士、北海道 Access Network、JR 北海道与 Niseko United，确认日期：{CHECKED}。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              想了解的是滑雪行程和滑雪课程，而非交通方式？请看{" "}
              <Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>；缆车票价格请看{" "}
              <Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷缆车票</Link>；不知道住哪个区域？请参阅{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                二世谷接驳巴士 →
              </KlookLink>
              <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                二世谷包车 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="nisekoTransfer" />

        <KlookSameDayCards
          heading="坐巴士去二世谷，还要预订什么？"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={<>住哪一区请见 <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>；雪场 1 日与多日价格请见 <Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷缆车票</Link>。</>}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>所有方式</span>
          <h2 className={styles.sectionTitle}>从札幌到二世谷，坐巴士、火车还是包车最合适？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            大多数滑雪旅客适合需预约的滑雪巴士：从札幌站到 Hirafu 各酒店停靠站 ¥6,000，滑雪装备放在行李舱。下表为各交通方式从札幌出发的成人单程票价，推荐第一项。
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="一落地就要用地图和换乘 App，先准备好流量：" />
          <SimpleTable
            head={["交通方式", "所需时间", "单程票价", "班次", "预约", "滑雪装备与行李"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.runs, r.booking, r.skis])}
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11。资料来源：{ext(KOSOKU_URL, "北海道中央巴士高速二世谷号")}、{ext(SKIBUS_EN_URL, "中央巴士千岁／札幌 ⇔ 二世谷滑雪巴士（英文）")}、{ext(SKIBUS_URL, "二世谷巴士冬季时刻表")}、{ext(LINER_SAPPORO_URL, "北海道 Access Network 札幌 ⇔ 留寿都／二世谷")}、{ext(NU_SAPPORO_URL, "Niseko United 新千岁机场／札幌出发（英文）")}与{ext(NU_URL, "前往二世谷（英文）")}、{ext(JR_FARE_URL, "JR 北海道干线票价表")}（札幌–俱知安 93.0 公里，属 91–100 公里区间）、{ext(JR_DOWN_URL, "JR 北海道时刻表 小樽 → 长万部")}、{ext(JR_IC_URL, "JR 北海道 IC 卡公告（英文）")}。儿童票价：滑雪巴士 ¥3,000，Resort Liner ¥5,000，JR 为半价。包车和租车价格为 Niseko United 公布的新千岁机场出发参考价。
          </p>
          <WinterSkiSameDayCards page="nisekoTransferTable" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷包车 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            下车站点取决于住宿地点：先在{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>选好区域，再到{" "}
            <Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷缆车票</Link>确认缆车票价格。有了 eSIM，从抵达日本起就能在手机上查看巴士预约、降雪通知和酒店接驳车电话。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>巴士</span>
          <h2 className={styles.sectionTitle}>从札幌坐巴士到二世谷怎么走？</h2>
          <p className={styles.bodyText}>
            要到酒店站就预约滑雪巴士，不想预约就乘中央巴士高速二世谷号。<strong>二世谷滑雪巴士</strong>（中央巴士运营）于 7:50 和 9:20 从札幌站北口发车，停靠真驹内，3 小时 6 分钟到达 Hirafu，再继续开往 Hilton Niseko Village 和 Annupuri，单程 ¥6,000、往返 ¥10,000，运行时间为 2026 年 12 月 12 日至 2027 年 3 月 22 日。<strong>Hokkaido Resort Liner</strong> 于 2026 年 12 月 2 日至 2027 年 3 月 31 日每天到札幌各指定酒店接送乘客，同样 ¥6,000，只停靠已预约的站点。<strong>高速二世谷号</strong>全年从札幌站前发车，每天 3 班，到俱知安 ¥2,320、到 Iroha ¥2,820，下车时付款（可用 IC 卡）。这班车不停靠 Hirafu，住在 Hirafu 的旅客须在俱知安换乘公共巴士或出租车。在 Klook 可以预订从札幌酒店或机场出发的座位，商品名为<K href={SHUTTLE_URL}>二世谷接驳巴士</K>。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>札幌 ⇔ 二世谷巴士时刻，2026-27 冬季</h3>
          <SimpleTable head={["线路", "发车", "到达", "成人单程"]} rows={sapporoBusRows} />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11。资料来源：{ext(SKIBUS_URL, "二世谷巴士 2026-27 滑雪巴士与高速二世谷号时刻表")}、{ext(SKIBUS_EN_URL, "中央巴士滑雪巴士页面（英文）")}、{ext(NU_SAPPORO_URL, "Niseko United（英文）")}。滑雪巴士通过中央巴士札幌总站（0570-200-600）预约，运营起止日期将根据积雪情况调整。高速二世谷号冬季时刻自 2026 年 12 月 11 日起适用；周末开往札幌的第一班车于 13:18 到达。Niseko United 提醒，12 月至 3 月可能因大雪导致巴士延误或停运。
          </p>
          <Stay22Map place="hirafu" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>札幌到二世谷的巴士需要预约吗？</h2>
          <p className={styles.bodyText}>
            冬季滑雪巴士和 Resort Liner 需要预约，高速二世谷号不需要。滑雪巴士只接受预约乘车（上车后不对号入座），可致电中央巴士札幌总站或通过中央巴士的英文表单预约；Resort Liner 通过北海道 Access Network 预约，只停靠已预约的站点。Niseko United 建议至少提前 3 天预约，12 月下旬至 1 月上旬座位最快订满，请更早预约。Resort Liner 的取消费用为出发前 7–2 天 30%、前一天 40%、当天 50%，未乘车且未取消 100%。如果还要滑雪一天，中央巴士有<strong>二世谷全山滑雪巴士套票（Niseko All-Mountain Ski Bus Package）</strong>：札幌或新千岁机场往返巴士加全山一日缆车票，¥17,000（成人，12 月 12 日至 3 月 22 日）；英文表单无法预订该套票，请先预订往返车票，付款时再申请套票。高速二世谷号无需任何手续：在札幌站前上车，下车时用 IC 卡或现金付款。
          </p>
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11。资料来源：{ext(SKIBUS_EN_URL, "中央巴士千岁／札幌 ⇔ 二世谷滑雪巴士与套票（英文）")}、{ext(LINER_URL, "北海道 Access Network 取消规定")}、{ext(NU_SAPPORO_URL, "Niseko United（英文）")}。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>火车</span>
          <h2 className={styles.sectionTitle}>札幌到二世谷有直达火车吗？</h2>
          <p className={styles.bodyText}>
            每天 1 班：快速<strong>二世谷 Liner</strong> 于 17:50 从札幌发车，19:52 到达俱知安。其他<strong>札幌到二世谷火车</strong>都须在小樽换乘：从札幌乘快速 Airport 到小樽约 32 分钟，小樽每天有 12 班列车开往俱知安，约需 1 小时 15 分钟，含候车时间全程约 2 至 2.5 小时。成人票价到俱知安 ¥2,240、到二世谷站 ¥2,530，比巴士略便宜，但从这两个车站前往雪场还需换乘当地巴士或出租车。乘坐 JR 北海道列车前往俱知安或二世谷时，不能使用 IC 卡，请购买纸质车票，或使用{" "}
            <Link href="/zh-cn/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道铁路周游券</Link>乘坐。大雪时请在出发前查看{ext("https://www3.jrhokkaido.co.jp/webunkou/", "JR 北海道运行信息")}。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>札幌 ⇔ 俱知安列车时刻，2026 年 12 月</h3>
          <SimpleTable head={["列车", "发车", "到达", "成人票价"]} rows={trainRows} />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11。资料来源：{ext(JR_DOWN_URL, "JR 北海道时刻表 小樽 → 长万部")}、{ext(JR_UP_URL, "长万部 → 小樽")}、{ext(JR_FARE_URL, "JR 北海道干线票价表")}（91–100 公里 ¥2,240，101–120 公里 ¥2,530）、{ext(JR_IC_URL, "JR 北海道 IC 卡公告（英文）")}。时刻依据 2026 年 12 月时刻表，大雪时可能变更。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>机场出发</span>
          <h2 className={styles.sectionTitle}>从新千岁机场怎么去二世谷？</h2>
          <p className={styles.bodyText}>
            请直接从机场坐预约好的滑雪巴士，无需先到札幌市区。<strong>Hokkaido Resort Liner</strong> 于 2026 年 12 月 1 日至 2027 年 3 月 30 日每天运行，¥6,000（儿童 ¥5,000），直达班次到 Hirafu 第 1 停车场约 2 小时 30 分钟，经由留寿都的班次约需多花 10 分钟。<strong>二世谷滑雪巴士</strong>于 2026 年 12 月 12 日至 2027 年 3 月 22 日从国内线航站楼（8 号巴士乘车处）每天 4 班，¥6,000，途中会在休息站停靠。国内线到达请预留至少 45 分钟，国际线到达请预留 90 分钟，Resort Liner 明确规定，巴士不会等候迟到的乘客。想先在市区住一晚的话，机场到市区的交通请看{" "}
            <Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到札幌</Link>。
          </p>
          <SimpleTable head={["线路", "发车", "到达", "成人单程"]} rows={airportBusRows} />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11。资料来源：{ext(SKIBUS_URL, "二世谷巴士滑雪巴士时刻表")}、{ext(LINER_URL, "北海道 Access Network 机场 ⇔ 留寿都／二世谷")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              预订二世谷接驳巴士 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出发前预订"
          heading="去二世谷滑雪前要先预订什么？"
          intro="住在哪里决定在哪个巴士站下车，所以请先订酒店，再预订座位。Klook 的价格随日期变化，请在商品详情页查询所选出行日期的价格。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>带着滑雪装备从札幌去二世谷，哪种方式最好？</h2>
          <p className={styles.bodyText}>
            需预约的滑雪巴士或 Resort Liner：滑雪装备装袋放在行李舱，巴士停靠 Hirafu 和 Niseko Village 的酒店，不用在车站搬运行李。北海道 Access Network 的 Resort Liner 每人可放滑雪装备和其他行李 1 件，双板和单板须装在雪具袋或箱内，且不能穿雪靴上车。Klook 的<K href={SHUTTLE_URL}>二世谷接驳巴士</K>同样允许双板或单板加一件行李。中央巴士高速二世谷号的大件行李放在行李舱，但它是普通公共巴士；如果每位乘客都携带单板雪具袋和行李箱，团体旅客选择可自行安排出发时间的<K href={CAR_URL}>包车</K>会更方便。Niseko United 公布的机场出发包车参考价为每车 ¥25,000 起。坐火车的话，在小樽换乘时所有行李都要自己搬，从俱知安站前往巴士或出租车时也一样。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷包车 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪场</span>
          <h2 className={styles.sectionTitle}>坐巴士前还要准备什么？</h2>
          <p className={styles.bodyText}>
            缆车票、滑雪装备租赁和保险。Niseko United 的一日和多日缆车票价格请看{" "}
            <Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷缆车票</Link>；滑雪课程、装备租赁和札幌出发的缆车票＋巴士一日游比较请看{" "}
            <Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>；规定雪道以外滑雪、救援和滑雪装备的保障请看{" "}
            <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。Resort Liner 也有前往留寿都的巴士线路，请看{" "}
            <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={linkStyle}>留寿都缆车票价格（英文）</Link>；另有从札幌出发的冬季滑雪巴士开往{" "}
            <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>喜乐乐（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷酒店 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="巴士预约确认、降雪通知和酒店接驳车信息，抵达日本前就准备好上网方式，前往二世谷。" />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/niseko-lift-ticket", title: "二世谷缆车票 2026-27：全山通票与单一雪场通票对比" },
            { href: "/guides/attractions/where-to-stay-in-niseko", title: "二世谷住宿区域（英文）" },
            { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪" },
            { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌出发滑雪一日游" },
            { href: "/zh-cn/guides/transport/new-chitose-airport-to-sapporo", title: "新千岁机场到札幌：JR 与巴士比较" },
            { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅游保险" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
            { href: "/guides/attractions/rusutsu-lift-ticket", title: "留寿都缆车票价格（英文）" },
            { href: "/guides/attractions/kiroro-lift-ticket", title: "喜乐乐缆车票价格（英文）" },
            { href: "/zh-cn", title: "全部简体中文攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>札幌到二世谷，雪季前先预订</h2>
            <p className={styles.ctaBannerDesc}>
              先预订滑雪巴士座位或包车，再订酒店。冬季巴士车票从 12 月下旬起很快订满。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                二世谷接驳巴士 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                二世谷酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
