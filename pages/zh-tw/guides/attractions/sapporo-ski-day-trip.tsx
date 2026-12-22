import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  japanWinterStayAreas,
  kiroroLiftPassShuttleFromSapporo,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  nisekoHirafuLiftPassBusTour,
  otaruAsarigawaSkiDayTour,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSkiSnowboardListUrl,
  sapporoTeineDestinationUrl,
  teineAllInclusiveSkiDayTrip,
  teineChineseLessonDayTour,
  teineNightSkiingTour,
  teinePrivateSkiDayWithTransfer,
  teinePrivateSkiLessons,
  teineSharedBusTransfer,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Traditional Chinese edition of /guides/attractions/sapporo-ski-day-trip, as of 2026-12-17 (task
// jtk-20261217-TR03). Same sections, three tables, FAQ (5), trip prep, tour picks and Klook CTAs as the
// English page, in the same order. Every date, price, time and source is the English page's
// (sapporo-teine.com, kiroro.co.jp, rusutsu.com, the Klook Kiroro listing); nothing added. Resort names
// follow the site's zh-tw otaru-day-trip-from-sapporo and japan-ski-travel-insurance (札幌手稻、喜樂樂、
// 留壽都、札幌國際滑雪場).
// Title term: 札幌滑雪一日遊, with 札幌出發 and 攻略 in the body (Taiwan / Hong Kong searches).
// Klook ad id: the spare list in data/klook-adids.json was empty on 16 Dec 2026, so the page publishes
// on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/sapporo-ski-day-trip";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "札幌滑雪一日遊" }];

const OWN = dateLabel("2026-11-10", LOCALE);
/** Season dates, access times and 1-day prices re-read on the three resort sites. */
const REREAD = dateLabel("2026-11-15", LOCALE);
/** Teine opening date, access time and regular 1-day price re-read on sapporo-teine.com. */
const TEINE_REREAD = dateLabel("2026-11-22", LOCALE);

const TITLE = "札幌滑雪一日遊 2026-27：手稻 40 分鐘、喜樂樂、留壽都";
const H1 = "札幌滑雪一日遊 2026-27：手稻 40 分鐘、喜樂樂、留壽都行程比較";
const DESC =
  "札幌滑雪一日遊攻略：札幌手稻距市區 40 分鐘，已於 2026 年 11 月 22 日開放；喜樂樂（Kiroro）與留壽都（巴士 105 分鐘）11 月 28 日開放。可在 Klook 預約札幌出發的滑雪一日遊。";

const resortRows = [
  {
    resort: "札幌手稻（Sapporo Teine）",
    time: "從札幌市中心開車約 40 分鐘；從札幌站搭計程車約 45 分鐘",
    opens: "2026 年 11 月 22 日起開放",
    lift: "售票櫃檯 ¥9,800、線上購票 ¥8,800（成人，12 月 19 日～3 月 7 日）；兒童 4～12 歲 ¥6,500／¥5,500",
    night: "有：奧林匹亞區（Olympia），16:00～20:00，2026 年 12 月 5 日～2027 年 3 月 28 日",
    source: "sapporo-teine.com",
  },
  {
    resort: "喜樂樂（Kiroro）",
    time: "Klook 的 6 小時套裝行程標示札幌站 7:00 出發 → 喜樂樂 8:15 抵達",
    opens: "2026 年 11 月 28 日",
    lift: "成人 ¥9,200、兒童 6～12 歲 ¥5,500（旺季，2026 年 12 月 12 日～2027 年 4 月 11 日）",
    night: "Center Express 纜車運行至 19:00，至 3 月 31 日為止",
    source: "kiroro.co.jp；Klook 商品頁",
  },
  {
    resort: "留壽都（Rusutsu）",
    time: "搭 RUSUTSU EXPRESS 巴士 105 分鐘（單程 ¥3,000）",
    opens: "2026 年 11 月 28 日（預定）",
    lift: "售票櫃檯 ¥16,700、線上購票 ¥13,200（成人，2026 年 12 月 19 日～2027 年 3 月 14 日）；兒童 4～12 歲 ¥8,300／¥6,400",
    night: "有：16:00～20:00，12 月中旬～2027 年 3 月 30 日",
    source: "rusutsu.com",
  },
];

const tourRows = [
  { type: "只含巴士", what: "滑雪巴士的座位；纜車票自行購買，裝備自備或租借", fits: "自備裝備的滑雪者", url: klookFor(teineSharedBusTransfer.url, LOCALE), label: "手稻滑雪巴士" },
  { type: "纜車票＋巴士", what: "來回巴士與 6 小時纜車票一次預約", fits: "想滑喜樂樂粉雪，或當天往返二世谷", url: klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE), label: "喜樂樂纜車票＋巴士" },
  { type: "全包（含租借）", what: "接送、纜車票、雙板或單板、滑雪靴與滑雪服", fits: "沒有帶裝備的旅客、第一次滑雪", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE), label: "手稻全包" },
  { type: "含團體滑雪課程", what: "接駁車、裝備、纜車票，以及中文教練的課程", fits: "想上團體課的初學者", url: klookFor(teineChineseLessonDayTour.url, LOCALE), label: "手稻含課程" },
  { type: "私人滑雪課程", what: "一整天的私人教練，可選含接送或不含接送", fits: "親子旅客、第一天學滑雪", url: klookFor(teinePrivateSkiDayWithTransfer.url, LOCALE), label: "手稻一日私人教練課程" },
  { type: "夜間滑雪", what: "傍晚到手稻，含接送、租借與纜車票", fits: "白天先在市區觀光", url: klookFor(teineNightSkiingTour.url, LOCALE), label: "手稻夜滑行程" },
  { type: "滑雪＋觀光", what: "半天在雪場、半天在小樽", fits: "同行者有人滑雪、有人不滑雪", url: klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE), label: "札幌國際＋小樽" },
];

const seasonRows = [
  { resort: "札幌手稻", open: "2026 年 11 月 22 日（已開放）", close: "2027 年 5 月 5 日（3 月 29 日起只開放 Highland 區）", note: "一般季 12 月 19 日～3 月 7 日" },
  { resort: "喜樂樂", open: "2026 年 11 月 28 日", close: "2027 年 5 月 5 日", note: "旺季 12 月 12 日～4 月 11 日" },
  { resort: "留壽都", open: "2026 年 11 月 28 日（預定）", close: "2027 年 3 月 31 日", note: "一般季 12 月 19 日～3 月 14 日" },
];

const faqItems = [
  {
    q: "可以從札幌出發滑雪一日遊嗎？",
    a: `可以。札幌手稻從札幌市中心開車約 40 分鐘；依 Klook 套裝行程的時刻（札幌站 7:00 出發、喜樂樂 8:15 抵達），喜樂樂約 1 小時 15 分鐘；留壽都搭 RUSUTSU EXPRESS 巴士 105 分鐘。手稻已於 2026 年 11 月 22 日開放，喜樂樂與留壽都於 2026 年 11 月 28 日開放（各雪場官網，手稻確認日 ${TEINE_REREAD}，喜樂樂與留壽都確認日 ${REREAD}）。行程會把巴士、纜車票，以及全包型行程的租借與滑雪服一起包含在內。`,
  },
  {
    q: "離札幌最近的滑雪場是哪裡？",
    a: `札幌手稻。依雪場官方資料，從札幌市中心開車約 40 分鐘，從 JR 札幌站搭計程車約 45 分鐘（確認日 ${TEINE_REREAD}）。一般季（2026 年 12 月 19 日～2027 年 3 月 7 日）成人 1 日纜車票在售票櫃檯為 ¥9,800，線上購票為 ¥8,800。`,
  },
  {
    q: "札幌的滑雪季什麼時候開始（2026-27）？",
    a: `札幌手稻於 2026 年 11 月 22 日開放，比原本預定晚一天；喜樂樂與留壽都於 2026 年 11 月 28 日開放（留壽都標示為預定）。開放雪道最多的一般季，喜樂樂從 12 月 12 日開始，手稻與留壽都從 12 月 19 日開始。依各雪場官網，確認日 ${REREAD}；開放日期會依降雪狀況而定。`,
  },
  {
    q: "手稻、喜樂樂、留壽都，一日遊選哪個好？",
    a: "想縮短交通時間、想夜間滑雪，選手稻；想到車程約 1 小時 15 分鐘的雪場滑雪、並透過套裝行程一次預訂纜車票及巴士車票，選喜樂樂；若想前往規模最大的滑雪場，選留壽都，但纜車票較貴（一般季售票櫃檯 ¥16,700），單程也要 105 分鐘。",
  },
  {
    q: "札幌滑雪一日遊包含租借與滑雪課程嗎？",
    a: "部分行程包含。手稻全包行程含接送、纜車票、雙板或單板、滑雪靴與滑雪服；另有加上團體課或私人課程的行程。只含巴士、以及纜車票＋巴士的套裝不含租借，請在商品頁確認包含項目。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "札幌站周邊飯店",
    ctaLabel: "在 Klook 查看札幌飯店 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "本頁所有滑雪行程與巴士都在清晨從札幌市中心出發，住在集合地點附近，7:00 或 8:00 出發就比較輕鬆。",
  },
  {
    label: "新千歲機場往札幌、星野度假村共乘接送",
    ctaLabel: "查看機場接送 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "從新千歲機場前往市區、可攜帶行李的接駁服務，出發前先訂好，不必到入境大廳再買。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "纜車會因強風停駛，巴士會因下雪延誤；透過手機即可接收行程業者的通知，並查詢滑雪場的纜車運行狀況，不必前往公告欄查看。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const sourceStyle = { marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoSkiDayTripZhTwPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新於 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            從札幌的飯店當天就能往返的三座雪場：交通時間、官方纜車票價格、夜間滑雪、雪季日期與行程種類。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "官方纜車票價格，標示確認日", "夜間滑雪", "行程比較"].map((t) => (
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
                <p className={styles.verdictStatLabel}>最近</p>
                <p className={styles.verdictStatValue}>札幌手稻，約 40 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手稻 1 日纜車票</p>
                <p className={styles.verdictStatValue}>售票櫃檯 ¥9,800／線上 ¥8,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>較遠</p>
                <p className={styles.verdictStatValue}>喜樂樂（約 1 小時 15 分）、留壽都（105 分鐘）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>雪季開放</p>
                <p className={styles.verdictStatValue}>手稻 11/22 已開放、喜樂樂與留壽都 2026/11/28</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>札幌滑雪一日遊</strong>的話，<strong>札幌手稻（Sapporo Teine）</strong>從札幌市中心<strong>開車約 40 分鐘</strong>，已於 <strong>2026 年 11 月 22 日</strong>開始 2026-27 雪季營運；<strong>喜樂樂（Kiroro）</strong>（依滑雪套裝行程的交通時刻表，車程約 1 小時 15 分鐘）與<strong>留壽都（Rusutsu）</strong>（搭 RUSUTSU EXPRESS 巴士 <strong>105 分鐘</strong>）於 <strong>2026 年 11 月 28 日</strong>開放。冬季主要雪季的成人 1 日纜車票，手稻售票櫃檯 ¥9,800（線上 ¥8,800），喜樂樂 ¥9,200，留壽都售票櫃檯 ¥16,700（手稻確認日 {TEINE_REREAD}，喜樂樂與留壽都確認日 {REREAD}）。<strong>手稻全包行程</strong>包含接送、纜車票、租借與滑雪服，無須自備滑雪裝備即可參加。從札幌當天往返二世谷也可以，但車程較長，另有專門的指南。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                手稻全包一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                喜樂樂纜車票＋巴士 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪場</span>
          <h2 className={styles.sectionTitle}>離札幌最近的滑雪場是哪裡？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>札幌手稻</strong>，從市中心開車約 40 分鐘。三座雪場中，也只有手稻能用夜間纜車票，從札幌市區飯店輕鬆安排一個晚上的滑雪。喜樂樂與留壽都的交通時間較長，留壽都的纜車票是三座中最貴的。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["雪場", "從札幌出發", "開放日（2026-27）", "1 日纜車票（2026–27）", "夜間滑雪", "來源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resortRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.opens}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.lift}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            依各雪場官網的纜車票與交通頁面，確認日 {REREAD}。手稻的 1 日券可使用到夜間滑雪結束。喜樂樂官方交通頁面沒有列出從札幌出發的所需時間，因此喜樂樂的時間採用 Klook 套裝行程商品頁上的時刻；喜樂樂的價格表標題仍寫 2025-26，但所列日期為 2026–27。雪季初期與春季的價格較低，請看下方的雪季表。
          </p>
          <p className={styles.bodyText} style={sourceStyle}>
            最後確認：2026-11-22（手稻）、https://sapporo-teine.com/snow/access、https://sapporo-teine.com/snow/lift-time、2026-11-15（喜樂樂、留壽都）、https://www.kiroro.co.jp/lift_price/、https://rusutsu.com/en/winter-lift-tickets/、https://rusutsu.com/en/access-shuttle-bus-sapporo/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>札幌出發滑雪一日遊</span>
          <h2 className={styles.sectionTitle}>從札幌出發，可以當天往返滑雪嗎？</h2>
          <p className={styles.bodyText}>
            <strong>三座都可以。</strong>手稻最近：開車約 40 分鐘，或搭 JR 到手稻站，再轉乘 JR 北海道巴士 16 分鐘。喜樂樂的 Klook 套裝行程 7:00 從札幌站出發，8:15 抵達雪場。留壽都的 RUSUTSU EXPRESS 8:00 從札幌市中心出發，9:45～10:05 抵達，16:40～17:00 從雪場出發，18:45 回到札幌；運行期間為 2026 年 11 月 28 日～2027 年 3 月 31 日，須在前一天 15:00 前線上預約。
          </p>
          <p className={styles.bodyText}>
            從札幌當天往返<strong>二世谷</strong>，也有纜車票＋巴士的套裝行程，但車程較長。住在雪場、滑雪課程與二世谷四個區域，請看<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷滑雪行程指南</Link>；滑雪巴士與中央巴士的冬季時刻，請看<Link href="/zh-tw/guides/transport/sapporo-to-niseko-transfer">札幌到二世谷巴士</Link>指南。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(nisekoHirafuLiftPassBusTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌出發二世谷纜車票＋巴士 →
            </KlookLink>
          </div>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>札幌手稻滑雪行程</span>
          <h2 className={styles.sectionTitle}>札幌滑雪行程包含租借與滑雪課程嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>有些包含，有些不包含。</strong>手稻全包行程把接送、纜車票、雙板或單板、滑雪靴與滑雪服一起包含在內；含滑雪課程的行程另有教練指導。只含巴士、以及纜車票＋巴士的套裝，租借須自行安排。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["類型", "行程包含項目", "適合", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.type}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            依各 Klook 商品頁，確認日 {OWN}。Klook 的價格依日期變動，因此不列出價格。集合地點、課程語言、年齡限制，以及纜車因強風停駛時如何處理，依各商品頁而定。不含接送的私人課程（手稻、藻岩山或盤溪）要求自行安排租借，並在上課前投保意外險。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teinePrivateSkiLessons.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              手稻私人滑雪課程 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoSkiSnowboardListUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 上所有札幌滑雪行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>手稻、喜樂樂、留壽都，選哪一個？</h2>
          <p className={styles.bodyText}>
            時間不多、第一次滑雪，或想在市區度過下午後於燈光下滑雪，選<strong>手稻</strong>。想去車程約 1 小時 15 分鐘的雪場，並用一個套裝訂好巴士與 6 小時纜車票，選<strong>喜樂樂</strong>。想安排一整天的行程，選<strong>留壽都</strong>，但售票櫃檯價格最貴（一般季成人 ¥16,700，線上 ¥13,200），巴士單程也要 105 分鐘。親子旅客的話，手稻一般季的兒童票（4～12 歲）在售票櫃檯為 ¥6,500，3 歲以下免費搭乘纜車。
          </p>
          <p className={styles.bodyText}>
            同行者有人滑雪、有人不滑雪：札幌國際滑雪場與小樽的一日遊同時安排滑雪場活動及運河小鎮觀光，位於小樽的朝里川雪場則是這一帶交通時間最短的滑雪選擇。小樽的觀光部分，請看<Link href="/zh-tw/guides/attractions/otaru-day-trip-from-sapporo">小樽一日遊指南</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌國際滑雪＋小樽 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽朝里川滑雪一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>夜間滑雪</span>
          <h2 className={styles.sectionTitle}>手稻的夜間滑雪值得去嗎？</h2>
          <p className={styles.bodyText}>
            <strong>白天先在札幌觀光的話，值得。</strong>手稻的夜間滑雪在奧林匹亞區開放，時間 <strong>16:00～20:00</strong>（最後一班纜車 19:40），期間為 2026 年 12 月 5 日～2027 年 3 月 28 日。成人夜間票在售票櫃檯 ¥3,900、線上 ¥2,900，兒童 ¥2,800／¥1,800。夜間纜車票僅適用於山下的奧林匹亞區：山上的 Highland 區不提供夜間滑雪服務。留壽都 12 月中旬起也有 16:00～20:00 的夜間滑雪，但單程 105 分鐘，晚上的行程會很長。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineNightSkiingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              手稻夜間滑雪行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪季</span>
          <h2 className={styles.sectionTitle}>札幌的滑雪季什麼時候開始？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>11 月下旬。</strong>手稻於 2026 年 11 月 22 日開放，喜樂樂與留壽都於 11 月 28 日開放。雪季初期價格較低，但開放的雪道較少；一般季從 12 月中旬開始。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["雪場", "開放", "結束", "旺季價格期間"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.close}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            sapporo-teine.com、kiroro.co.jp、rusutsu.com，確認日 {REREAD}。開放日期依降雪狀況而定。雪季初期成人 1 日券：手稻 ¥9,400／線上 ¥8,400（至 12 月 18 日），喜樂樂 ¥5,800（至 12 月 11 日），留壽都售票處 ¥7,900（至 12 月 11 日）。
          </p>
          <p className={styles.bodyText} style={sourceStyle}>
            最後確認：2026-11-22（手稻）、https://sapporo-teine.com/snow/、2026-11-15（喜樂樂、留壽都）、https://www.kiroro.co.jp/operating_hours/、https://rusutsu.com/en/winter-lift-tickets/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>什麼時候預約？遇到強風怎麼辦？</h2>
          <p className={styles.bodyText}>
            最晚在前一天預約。RUSUTSU EXPRESS 的預約在前一天 15:00 截止，手稻的線上纜車票比售票櫃檯便宜 ¥1,000。若您的旅遊日期正逢 2 月的札幌雪祭，請先訂好札幌的飯店；日期請看<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭指南</Link>，<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-itinerary">札幌雪祭 3 天行程</Link>則將滑雪安排在第 3 天。強風的日子，山上的纜車可能停駛，手稻也註明營運時間會因天候變動；行程是否退費或改期依各商品頁而定，選日期前請先閱讀取消條款。
          </p>
          <p className={styles.bodyText}>
            <strong>保險：</strong>參加部分滑雪課程前，須自行投保意外險，而一般旅遊保險可能未將滑雪活動納入保障範圍。本站的<Link href="/zh-tw/guides/money/japan-ski-travel-insurance">日本滑雪旅遊保險</Link>指南整理了要確認的項目，也包括北海道親子滑雪需要的保障。
          </p>
        </section>

        <KlookTripPrep
          label="與行程一起預約"
          heading="建議與滑雪行程一併預訂的項目"
          intro="集合地點附近的住宿、機場接送與行動數據。Klook 的價格依日期變動，請打開商品頁查看所選日期的價格。"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿著</span>
          <h2 className={styles.sectionTitle}>沒有滑雪裝備該穿什麼？</h2>
          <p className={styles.bodyText}>
            預約包含滑雪服的行程：手稻全包一日遊列出雙板或單板、滑雪靴與滑雪服。請自備手套、帽子、有的話帶護目鏡，以及穿在裡面的保暖衣物。纜車票＋巴士的套裝不含租借，請在雪場租借，或選擇全包行程。
          </p>
        </section>

        <BookingEsimCard lead="集合通知、纜車運行狀況與巴士時刻都會傳到您的手機。抵達日本前先準備好行動數據。" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026-27 纜車票價格：<Link href="/guides/attractions/sapporo-teine-lift-ticket" hrefLang="en" style={redLink}>札幌手稻（英文）</Link>線上 ¥8,800，<Link href="/guides/attractions/sapporo-kokusai-lift-ticket" hrefLang="en" style={redLink}>札幌國際滑雪場纜車票（英文）</Link>線上 ¥6,700，<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>喜樂樂纜車票（英文）</Link>¥9,200，<Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={redLink}>留壽都（英文）</Link>線上 ¥13,200，皆為主要雪季成人 1 日的價格。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的札幌滑雪一日遊"
          intro="手稻的白天與夜間行程、私人一日課程，以及喜樂樂纜車票＋巴士套裝。包含項目與集合地點請看各商品頁。"
          tours={[
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "札幌手稻全包滑雪／單板一日遊",
              desc: "從札幌出發、不必帶裝備的手稻一日遊：接送、纜車票、雙板或單板、滑雪靴與滑雪服一次預約，商品標示適合初學者",
            }),
            withKlookLocale(teineNightSkiingTour, LOCALE, {
              title: "札幌出發札幌手稻夜間滑雪行程",
              desc: "傍晚到手稻滑雪，含接送、租借與纜車票，適合白天先在市區觀光的旅客",
            }),
            withKlookLocale(teinePrivateSkiDayWithTransfer, LOCALE, {
              title: "札幌手稻私人滑雪一日（含接送）",
              desc: "在手稻跟著私人教練滑一整天，含札幌來回接送，適合第一天學滑雪或親子旅客",
            }),
            withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
              title: "喜樂樂 6 小時纜車票＋札幌來回接駁",
              desc: "從札幌出發的喜樂樂粉雪一日遊：滑雪巴士來回與 6 小時纜車票一次預約",
            }),
          ]}
        />

        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", justifyContent: "center" }}>
          <KlookLink href={klookFor(sapporoTeineDestinationUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Klook 上的札幌手稻全部商品 →
          </KlookLink>
        </div>

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪行程（2027）：接送、滑雪課程與四個區域" },
            { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "2027 札幌雪祭" },
            { href: "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo", title: "小樽一日遊（札幌出發）" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
            { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
            { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅遊保險" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪旅行行程（英文）" },
            { href: "/guides/attractions", title: "更多日本景點 →（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>從札幌 40 分鐘到纜車站</h2>
            <p className={styles.ctaBannerDesc}>
              選擇全包的手稻行程，或含纜車票與巴士的喜樂樂行程。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                手稻全包一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                喜樂樂纜車票＋巴士 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
