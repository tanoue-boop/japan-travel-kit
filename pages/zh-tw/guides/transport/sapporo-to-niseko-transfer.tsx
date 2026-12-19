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
// is added. Title term: 札幌到二世谷 — 二世谷 as in /zh-tw/guides/attractions/niseko-lift-ticket and
// niseko-ski-tours, and as Klook's zh-TW Niseko guide and livejapan.com/zh-tw ("新千歲機場到二世谷的
// 交通方法") write it; 新雪谷 (trip.com/tw) is given once in the hero. Resort areas stay in Latin
// (Hirafu, Annupuri, Niseko Village) as on the niseko-lift-ticket edition.
// No Klook ad id: the spare list in data/klook-adids.json was empty on 4 Dec 2026.
// 2026-12-11 (task jtk-20261211-R07): re-mirrored the English page as of 2026-12-11 — JR fares
// (¥2,240 Kutchan / ¥2,530 Niseko Station, JR Hokkaido 06.pdf), the train timetable table, the
// "Do you need to book" section, question-form H2s, the same 5 FAQ and the table cards
// (WinterSkiSameDayCards nisekoTransferTable). Nothing is added beyond the English page.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/sapporo-to-niseko-transfer";
// 2026-12-09 (jtk-20261208-04): 札幌到二世谷巴士 (GSC 1 click, position 7.0) leads the title and H1.
const TITLE = "札幌到二世谷巴士、JR 火車與接駁車比較（2026-27 票價）";
const H1 = "札幌到二世谷巴士、JR 火車與接駁車比較（2026-27 票價）";
const DESC =
  "札幌到二世谷巴士還是火車？滑雪巴士 ¥6,000、3 小時 6 分可載雪具；中央巴士到俱知安 ¥2,320 免預約；JR 經小樽轉車 ¥2,240，約 2 小時。";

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
  { kind: "纜車票＋雪具租借", label: "二世谷纜車票＋雪具送到飯店", ctaLabel: "查看纜車票與雪具租借 →", url: GEAR_URL, why: "巴士只載運旅客與行李；這項商品把纜車票和雙板或單板雪具送到你在二世谷的飯店，不必從札幌扛雪具。" },
  { kind: "飯店", label: "二世谷飯店", ctaLabel: "查看二世谷飯店 →", url: HOTELS_URL, why: "滑雪巴士和 Resort Liner 停靠比羅夫與 Niseko Village 的飯店，訂哪間飯店就決定在哪一站下車。" },
  { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 eSIM →", url: ESIM_URL, why: "一抵達新千歲機場，就能用手機查看巴士預約、豪雪通知和飯店接駁服務的聯絡電話。" },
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
    mode: "攜帶雪具的首選：二世谷滑雪巴士（中央巴士，札幌站北口發車）",
    time: "到 Hirafu 3 小時 6 分鐘，接著前往 Niseko Village 與 Annupuri",
    fare: "¥6,000（來回 ¥10,000）",
    runs: "每天 2 班（7:50、9:20），2026 年 12 月 12 日至 2027 年 3 月 22 日",
    booking: "需預約",
    skis: "可以，是開到各飯店的巴士站的滑雪巴士",
  },
  {
    mode: "Hokkaido Resort Liner（札幌各飯店發車）",
    time: "依各飯店的上車時間而定",
    fare: "¥6,000（兒童 ¥5,000）",
    runs: "每天，2026 年 12 月 2 日至 2027 年 3 月 31 日",
    booking: "需預約，僅停靠有旅客預約上下車的站點",
    skis: "雪具＋其他行李 1 件，雪板須裝入雪具袋或箱內，不可穿雪靴上車",
  },
  {
    mode: "免轉車最便宜：中央巴士高速二世谷號（札幌站前發車）",
    time: "到俱知安 2 小時 39 分鐘，到 Iroha 3 小時 12 分鐘",
    fare: "到俱知安 ¥2,320，到 Iroha ¥2,820",
    runs: "每天 3 班（8:35、10:35、13:35），全年行駛",
    booking: "不接受預約，下車時付款，可用 IC 卡",
    skis: "大件行李放行李艙，不停靠 Hirafu",
  },
  {
    mode: "最便宜：JR 列車經小樽（轉車），到俱知安站或二世谷站",
    time: "含轉車到俱知安約 2–2.5 小時；二世谷 Liner 2 小時 2 分鐘",
    fare: "到俱知安 ¥2,240，到二世谷站 ¥2,530；可使用北海道鐵路周遊券",
    runs: "小樽 → 俱知安每天 12 班，全年行駛；直達車 1 班（二世谷 Liner，札幌 17:50 發）",
    booking: "不需預約；購買紙本車票（到俱知安、二世谷不能用 IC 卡）",
    skis: "轉車時須自行搬運；下車後再搭巴士或計程車到雪場",
  },
  {
    mode: "最快：包車",
    time: "約 2–2.5 小時，雪天更久",
    fare: "每車 ¥25,000 起（機場出發）",
    runs: "可自行選擇出發時間",
    booking: "需預約",
    skis: "直接送達住宿地點",
  },
  {
    mode: "租車自駕",
    time: "約 2–2.5 小時（國道 230 號，到 Hirafu 約 92 公里）",
    fare: "每天 ¥8,000 起，油資另計",
    runs: "可自行選擇出發時間",
    booking: "需預約",
    skis: "可攜帶的行李量依車輛行李廂空間而定",
  },
];

const sapporoBusRows = [
  ["札幌站北口 → Hirafu（滑雪巴士，需預約）", "7:50、9:20（真駒內 8:30、10:00）", "10:56、12:26", "¥6,000"],
  ["Hirafu → 札幌站（滑雪巴士，需預約）", "14:39、15:59", "17:45、19:05", "¥6,000"],
  ["札幌站前 → 俱知安（高速二世谷號，免預約）", "8:35、10:35、13:35", "11:14、13:14、16:14（Iroha 11:47、13:47、16:47）", "¥2,320（到 Iroha ¥2,820）"],
];

/** JR Hokkaido, Hakodate Line, December 2026 timetable (as on the English page). */
const trainRows = [
  ["札幌 → 俱知安，直達（快速二世谷 Liner）", "17:50", "19:52", "¥2,240"],
  ["小樽 → 俱知安（在小樽轉車）", "6:13、8:06、9:36、10:59、12:24、13:49、15:36、17:46、18:43、19:30、21:35、22:30", "7:44、9:23、10:52、12:15、13:51、15:07、16:50、19:02、19:52、20:47、22:49、23:45", "從札幌 ¥2,240"],
  ["俱知安 → 札幌，直達", "6:19；二世谷 Liner 6:56（二世谷站 6:38）", "8:18；8:50", "¥2,240"],
  ["俱知安 → 小樽（轉車往札幌）", "5:19、8:01、9:34、11:46、12:55、14:09、16:21、17:44、18:32、19:28、21:40", "6:34、9:17、10:47、13:01、14:09、15:26、17:36、19:02、19:49、20:44、22:50", "到札幌 ¥2,240"],
];

const airportBusRows = [
  ["新千歲機場（國內線）→ Hirafu", "10:00、13:40、14:40、15:30", "13:33、17:13、18:13、19:03", "¥6,000"],
  ["Hirafu → 新千歲機場（國內線）", "8:00、9:00、10:00、15:30", "11:28、12:28、13:28、18:58", "¥6,000"],
];

const faqItems: FaqItem[] = [
  {
    q: "如何從札幌搭巴士前往二世谷？",
    a: `有兩種方式。需預約的二世谷滑雪巴士（中央巴士）於 7:50 與 9:20 從札幌站北口發車，3 小時 6 分鐘抵達 Hirafu，票價 ¥6,000，行駛期間為 2026 年 12 月 12 日至 2027 年 3 月 22 日；Hokkaido Resort Liner 每日提供札幌各飯店的接送服務，票價 ¥6,000。不預約的話，可搭每天 3 班的中央巴士高速二世谷號：到俱知安 2 小時 39 分鐘、¥2,320，到 Iroha ¥2,820。確認日期：${CHECKED}。`,
  },
  {
    q: "札幌到二世谷有直達火車嗎？",
    a: `每天只有 1 班：快速二世谷 Liner 17:50 從札幌發車，19:52 抵達俱知安。其他札幌到二世谷的列車都須在小樽（距札幌約 32 分鐘）轉車，小樽往俱知安每天 12 班，車程約 1 小時 15 分鐘。票價到俱知安 ¥2,240、到二世谷站 ¥2,530；不能使用 IC 卡，可使用北海道鐵路周遊券。從這兩個車站到雪場須轉搭巴士或計程車。確認日期：${CHECKED}。`,
  },
  {
    q: "札幌到二世谷的巴士需要預約嗎？",
    a: "冬季滑雪巴士與 Hokkaido Resort Liner 需要，兩者都只接受預約，Niseko United 建議至少提前 3 天預約，12 月下旬至 1 月上旬請更早。中央巴士全年行駛的高速二世谷號不接受預約：在札幌站前上車，下車時付款即可。北海道 Access Network 的取消手續費為：出發前 7–2 天 30%、前一天 40%、當天 50%。",
  },
  {
    q: "帶著雪具從札幌到二世谷，哪種方式最好？",
    a: "需預約的滑雪巴士或 Resort Liner：裝箱的雙板或單板放進行李艙，每人另可放其他行李 1 件，巴士停靠 Hirafu 與 Niseko Village 的飯店。不可穿雪靴上車。每人都有單板袋的團體搭包車較方便；搭火車的話，在小樽轉車時以及從俱知安站出發時，所有行李都要自己搬。",
  },
  {
    q: "如何從新千歲機場前往二世谷？",
    a: "搭直達滑雪巴士，僅限冬季且須事先預約：Hokkaido Resort Liner（2026 年 12 月 1 日至 2027 年 3 月 30 日每天行駛，直達班次到 Hirafu 約 2 小時 30 分鐘）或二世谷滑雪巴士（2026 年 12 月 12 日至 2027 年 3 月 22 日，國內線航廈每天 4 班）。單程都是 ¥6,000。國內線抵達請預留 45 分鐘，國際線抵達請預留 90 分鐘。",
  },
];

const tripPrepItems = [
  withKlookLocale(nisekoTransferTripPrep[0], LOCALE, {
    label: "二世谷飯店",
    ctaLabel: "查看二世谷飯店 →",
    why: "每班滑雪巴士都只停靠指定的二世谷飯店與站點，所以住宿地點決定您要預約哪一班巴士、在哪一站下車。",
  }),
  withKlookLocale(nisekoTransferTripPrep[1], LOCALE, {
    label: "Hirafu 纜車票＋札幌來回巴士",
    ctaLabel: "查看 Hirafu 纜車票＋巴士 →",
    why: "適合住在札幌、不在二世谷過夜的行程：一次預訂來回巴士與 Grand Hirafu 6 小時纜車票。",
  }),
  withKlookLocale(nisekoTransferTripPrep[2], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "12 月至 3 月，巴士預約資訊、降雪與路況通知，以及飯店接駁服務的聯絡電話，都需要透過手機確認。",
  }),
  withKlookLocale(nisekoTransferTripPrep[3], LOCALE, {
    label: "二世谷接駁巴士（新千歲機場、札幌）",
    ctaLabel: "查看二世谷接駁巴士 →",
    why: "預訂從新千歲機場或札幌出發的巴士座位，每人可在行李艙放雪具與一件行李。",
  }),
  withKlookLocale(nisekoTransferTripPrep[4], LOCALE, {
    label: "二世谷包車",
    ctaLabel: "查看包車 →",
    why: "7–14 人座車輛，依您選的時間出發，適合攜帶單板雪具袋的團體，或航班時間無法配合巴士班次的旅客。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "札幌到二世谷巴士、JR 火車與接駁車比較" }];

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

export default function ZhTwSapporoToNisekoTransferPage({ updated }: { updated: PageUpdated }) {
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
            札幌到二世谷（新雪谷）的所有巴士、經小樽的 JR 列車與包車接駁：冬季時刻表、單程票價、每日班次、預約規定，以及各種交通方式的雪具攜帶規定。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "各交通業者公布的 2026-27 冬季時刻表", "JR 票價取自 JR 北海道票價表"].map((t) => (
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
                <p className={styles.verdictStatValue}>包車約 2–2.5 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜</p>
                <p className={styles.verdictStatValue}>JR ¥2,240，經小樽約 2 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>行李較多</p>
                <p className={styles.verdictStatValue}>滑雪巴士 ¥6,000，3 小時 6 分</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>札幌到二世谷巴士</strong>搭需預約的冬季滑雪巴士（中央巴士，2026 年 12 月 12 日至 2027 年 3 月 22 日）或從札幌各飯店出發的 Hokkaido Resort Liner，到 Hirafu（比羅夫）<strong>3 小時 6 分鐘</strong>、<strong>¥6,000</strong>；搭中央巴士高速二世谷號則到俱知安 <strong>2 小時 39 分鐘</strong>、<strong>¥2,320</strong>，每天 3 班，不需預約。<strong>札幌到二世谷的 JR 列車</strong>到俱知安 <strong>¥2,240</strong>，在小樽轉車約 <strong>2 至 2.5 小時</strong>（直達的二世谷 Liner 每天 1 班，17:50 發車）。最快的是包車，門到門約 2 至 2.5 小時（Niseko United 公布的新千歲機場出發參考價為每車 ¥25,000 起）。帶著雪具和行李箱的話，請預約滑雪巴士。資料來自中央巴士、二世谷巴士、北海道 Access Network、JR 北海道與 Niseko United，確認日期：{CHECKED}。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              如果想了解的是滑雪行程與滑雪課程，而非交通方式：請見{" "}
              <Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>；纜車票價格請見{" "}
              <Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷纜車票</Link>；住哪一區請見{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                二世谷接駁巴士 →
              </KlookLink>
              <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                二世谷包車 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="nisekoTransfer" />

        <KlookSameDayCards
          heading="搭巴士去二世谷，還要預訂什麼？"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={<>住哪一區請見 <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>；雪場 1 日與多日價格請見 <Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷纜車票</Link>。</>}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>所有方式</span>
          <h2 className={styles.sectionTitle}>從札幌前往二世谷，搭巴士、JR 列車還是包車比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            多數滑雪旅客適合需預約的滑雪巴士：從札幌站到 Hirafu 各飯店的巴士站 ¥6,000，雪具放在行李艙。下表為各交通方式從札幌出發的成人單程票價，最推薦表中第一項交通方式。
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="一抵達就要用地圖和轉乘 App，先準備好網路：" />
          <SimpleTable
            head={["交通方式", "所需時間", "單程票價", "班次", "預約", "雪具與行李"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.runs, r.booking, r.skis])}
          />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11。資料來源：{ext(KOSOKU_URL, "北海道中央巴士高速二世谷號")}、{ext(SKIBUS_EN_URL, "中央巴士 千歲／札幌 ⇔ 二世谷滑雪巴士（英文）")}、{ext(SKIBUS_URL, "二世谷巴士冬季時刻表")}、{ext(LINER_SAPPORO_URL, "北海道 Access Network 札幌 ⇔ 留壽都／二世谷")}、{ext(NU_SAPPORO_URL, "Niseko United 新千歲機場／札幌出發（英文）")}與{ext(NU_URL, "前往二世谷（英文）")}、{ext(JR_FARE_URL, "JR 北海道幹線票價表")}（札幌–俱知安 93.0 公里，屬 91–100 公里區間）、{ext(JR_DOWN_URL, "JR 北海道時刻表 小樽 → 長萬部")}、{ext(JR_IC_URL, "JR 北海道 IC 卡公告（英文）")}。兒童票價：滑雪巴士 ¥3,000，Resort Liner ¥5,000，JR 為半價。包車與租車價格為 Niseko United 公布的新千歲機場出發參考價。
          </p>
          {/* jtk-20261211-R07: same table cards as the English page (component reads the locale). */}
          <WinterSkiSameDayCards page="nisekoTransferTable" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷包車 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            住宿地點決定巴士下車站：先在{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>選定區域，再到{" "}
            <Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷纜車票</Link>確認纜車票價格。使用 eSIM，抵達日本後即可，就能在手機上查看巴士預約、降雪通知與飯店接駁車電話。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>巴士</span>
          <h2 className={styles.sectionTitle}>如何從札幌搭巴士前往二世谷？</h2>
          <p className={styles.bodyText}>
            要到飯店的巴士站就預約滑雪巴士，不想預約就搭中央巴士高速二世谷號。<strong>二世谷滑雪巴士</strong>（中央巴士營運）於 7:50 與 9:20 從札幌站北口發車，停靠真駒內，3 小時 6 分鐘抵達 Hirafu，再續往 Hilton Niseko Village 與 Annupuri，單程 ¥6,000、來回 ¥10,000，行駛期間為 2026 年 12 月 12 日至 2027 年 3 月 22 日。<strong>Hokkaido Resort Liner</strong> 於 2026 年 12 月 2 日至 2027 年 3 月 31 日每日提供札幌各飯店的接送服務，同樣 ¥6,000，僅停靠有旅客預約上下車的站點。<strong>高速二世谷號</strong>全年從札幌站前發車，每天 3 班，到俱知安 ¥2,320、到 Iroha ¥2,820，下車時付款（可用 IC 卡）。這班車不停靠 Hirafu，入住 Hirafu 的旅客須在俱知安轉搭路線巴士或計程車。在 Klook 可以預訂從札幌飯店或機場出發的座位，商品名為<K href={SHUTTLE_URL}>二世谷接駁巴士</K>。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>札幌 ⇔ 二世谷巴士時刻表，2026-27 冬季</h3>
          <SimpleTable head={["路線", "發車", "抵達", "成人單程"]} rows={sapporoBusRows} />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11。資料來源：{ext(SKIBUS_URL, "二世谷巴士 2026-27 滑雪巴士與高速二世谷號時刻表")}、{ext(SKIBUS_EN_URL, "中央巴士滑雪巴士頁面（英文）")}、{ext(NU_SAPPORO_URL, "Niseko United（英文）")}。滑雪巴士透過中央巴士札幌總站（0570-200-600）預約，營運起訖日期會依積雪狀況調整。高速二世谷號冬季時刻自 2026 年 12 月 11 日起適用；週末往札幌的第一班車於 13:18 抵達。Niseko United 提醒，12 月至 3 月可能因大雪導致巴士延誤或停駛。
          </p>
          <Stay22Map place="hirafu" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>札幌到二世谷的巴士需要預約嗎？</h2>
          <p className={styles.bodyText}>
            冬季滑雪巴士與 Resort Liner 需要預約，高速二世谷號則不需要。滑雪巴士只接受預約（上車後自由入座），可打電話到中央巴士札幌總站，或使用中央巴士的英文預約表單；Resort Liner 向北海道 Access Network 預約，僅停靠有旅客預約上下車的站點。Niseko United 建議至少提前 3 天預約，12 月下旬至 1 月上旬座位最快額滿，請更早預約。Resort Liner 的取消手續費為：出發前 7–2 天 30%、前一天 40%、當天 50%，未搭乘且未取消 100%。如果也要滑一天雪，中央巴士有販售<strong>二世谷全山滑雪巴士套票（Niseko All-Mountain Ski Bus Package）</strong>：札幌或新千歲機場來回巴士加全山一日纜車票 ¥17,000（成人，12 月 12 日至 3 月 22 日）；英文表單無法預訂，請先預約來回票，付款時再告知要購買套票。高速二世谷號不需任何手續：在札幌站前上車，下車時以 IC 卡或現金付款即可。
          </p>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11。資料來源：{ext(SKIBUS_EN_URL, "中央巴士 千歲／札幌 ⇔ 二世谷滑雪巴士與套票（英文）")}、{ext(LINER_URL, "北海道 Access Network 取消規定")}、{ext(NU_SAPPORO_URL, "Niseko United（英文）")}。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>火車</span>
          <h2 className={styles.sectionTitle}>札幌到二世谷有直達火車嗎？</h2>
          <p className={styles.bodyText}>
            每天只有 1 班：快速<strong>二世谷 Liner</strong> 17:50 從札幌發車，19:52 抵達俱知安。其他<strong>札幌到二世谷的列車</strong>都須在小樽轉車：從札幌搭快速 Airport 到小樽約 32 分鐘，小樽往俱知安每天 12 班，車程約 1 小時 15 分鐘，含候車全程約 2 至 2.5 小時。成人票價到俱知安 ¥2,240、到二世谷站 ¥2,530，比巴士略便宜，但從這兩個車站到雪場都須轉搭路線巴士或計程車。搭乘 JR 北海道列車前往俱知安站或二世谷站時，無法使用 IC 卡，請購買紙本車票，或使用{" "}
            <Link href="/zh-tw/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道鐵路周遊券</Link>搭乘。大雪時請在出發前查看{ext("https://www3.jrhokkaido.co.jp/webunkou/", "JR 北海道運行資訊")}。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>札幌 ⇔ 俱知安列車時刻表，2026 年 12 月</h3>
          <SimpleTable head={["列車", "發車", "抵達", "成人票價"]} rows={trainRows} />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11。資料來源：{ext(JR_DOWN_URL, "JR 北海道時刻表 小樽 → 長萬部")}、{ext(JR_UP_URL, "長萬部 → 小樽")}、{ext(JR_FARE_URL, "JR 北海道幹線票價表")}（91–100 公里 ¥2,240、101–120 公里 ¥2,530）、{ext(JR_IC_URL, "JR 北海道 IC 卡公告（英文）")}。時刻依 2026 年 12 月時刻表，大雪時可能變動。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>機場出發</span>
          <h2 className={styles.sectionTitle}>如何從新千歲機場前往二世谷？</h2>
          <p className={styles.bodyText}>
            請直接從機場搭需預約的滑雪巴士，無須先前往札幌市區。<strong>Hokkaido Resort Liner</strong> 於 2026 年 12 月 1 日至 2027 年 3 月 30 日每天行駛，¥6,000（兒童 ¥5,000），直達班次到 Hirafu 第 1 停車場約 2 小時 30 分鐘，經留壽都的班次車程約多 10 分鐘。<strong>二世谷滑雪巴士</strong>於 2026 年 12 月 12 日至 2027 年 3 月 22 日從國內線航廈（8 號巴士乘車處）每天 4 班，¥6,000，途中會在休息站停靠。國內線抵達請預留至少 45 分鐘，國際線抵達請預留 90 分鐘，Resort Liner 明確規定，巴士不會等候遲到的旅客。想先在市區住一晚的話，機場到市區的交通請見{" "}
            <Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到札幌</Link>。
          </p>
          <SimpleTable head={["路線", "發車", "抵達", "成人單程"]} rows={airportBusRows} />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11。資料來源：{ext(SKIBUS_URL, "二世谷巴士滑雪巴士時刻表")}、{ext(LINER_URL, "北海道 Access Network 機場 ⇔ 留壽都／二世谷")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              預訂二世谷接駁巴士 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出發前預訂"
          heading="去二世谷滑雪前要先預訂什麼？"
          intro="住宿地點決定下車的巴士站，因此請先訂房，再預訂巴士座位。Klook 的價格依日期而異，請至商品頁面確認所選日期的價格。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>帶著雪具從札幌到二世谷，哪種方式最好？</h2>
          <p className={styles.bodyText}>
            需預約的滑雪巴士或 Resort Liner：雪具裝袋放在行李艙，巴士停靠 Hirafu 與 Niseko Village 的飯店，不必扛著行李穿過車站。北海道 Access Network 的 Resort Liner 每人可放雪具與其他行李 1 件，雙板與單板須裝在雪具袋或箱內，且不可穿雪靴上車。Klook 的<K href={SHUTTLE_URL}>二世谷接駁巴士</K>同樣允許雙板或單板加一件行李。中央巴士高速二世谷號的大件行李放在行李艙，但它是一般路線巴士；若每人都有單板袋和行李箱，團體旅客選擇可自行指定出發時間的<K href={CAR_URL}>包車</K>會比較方便。Niseko United 公布的機場出發包車參考價為每車 ¥25,000 起。搭火車的話，在小樽轉車時，以及從俱知安站轉搭巴士或計程車時，所有行李都要自己搬。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷包車 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪場</span>
          <h2 className={styles.sectionTitle}>搭巴士前還要準備什麼？</h2>
          <p className={styles.bodyText}>
            纜車票、雪具租借與保險。Niseko United 的一日與多日纜車票價格請見{" "}
            <Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={linkStyle}>二世谷纜車票</Link>；滑雪課程、雪具租借與札幌出發的纜車票＋巴士一日遊比較請見{" "}
            <Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>；非雪道滑雪（off-piste）、救援與雪具的保障請見{" "}
            <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。Resort Liner 也有前往留壽都的路線，請見{" "}
            <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={linkStyle}>留壽都纜車票價格（英文）</Link>；另有自札幌出發的冬季滑雪巴士開往{" "}
            <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>喜樂樂（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              二世谷飯店 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="巴士預約確認、降雪通知與飯店接駁車資訊，抵達日本前就準備好行動數據，前往二世谷。" />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/niseko-lift-ticket", title: "二世谷纜車票價格 2026-27：全山通用票 ¥13,500" },
            { href: "/guides/attractions/where-to-stay-in-niseko", title: "二世谷住宿區域（英文）" },
            { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪" },
            { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌出發滑雪一日遊" },
            { href: "/zh-tw/guides/transport/new-chitose-airport-to-sapporo", title: "新千歲機場到札幌：JR 與巴士比較" },
            { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅遊保險" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
            { href: "/guides/attractions/rusutsu-lift-ticket", title: "留壽都纜車票價格（英文）" },
            { href: "/guides/attractions/kiroro-lift-ticket", title: "喜樂樂纜車票價格（英文）" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>札幌到二世谷，雪季前先預訂</h2>
            <p className={styles.ctaBannerDesc}>
              先預訂滑雪巴士座位或包車，再訂房。12 月下旬起的冬季巴士座位很快就會額滿。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                二世谷接駁巴士 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                二世谷飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
