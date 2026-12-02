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
// Title term: 廣島和平紀念公園, with 原爆圓頂館 and 和平紀念資料館, as Taiwan / Hong Kong results
// (japan.travel/tw, gltjp.com/zh-hant, ana.co.jp/zh/tw) write them. Tone kept factual.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours";
const TITLE = "廣島和平紀念公園導覽與一日遊 2026：資料館門票 ¥200";
const H1 = "廣島和平紀念公園導覽（2026）：和平紀念資料館門票 ¥200、事先購票與開放時間";
const DESC =
  "廣島和平紀念公園導覽：和平紀念資料館門票 ¥200，只有 7:30–8:30 與傍晚時段需事先線上購票；公園與原爆圓頂館免費。導覽行程 2–5 小時。";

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
  { who: "成人（大學生以上）", fee: "¥200", group: "30 人以上每人 ¥160" },
  { who: "高中生", fee: "¥100", group: "20 人以上免費" },
  { who: "國中生以下", fee: "免費", group: "免費" },
  { who: "65 歲以上（出示護照）", fee: "¥100", group: "–" },
];

const hoursRows = [
  { season: "3–7 月、9–11 月", open: "7:30–19:00", reserved: "7:30–8:30 與 17:30–18:30" },
  { season: "8 月", open: "7:30–20:00（8 月 5 日與 6 日至 21:00）", reserved: "7:30–8:30 與 18:30–19:30（8 月 5 日與 6 日至 20:30）" },
  { season: "12–2 月", open: "7:30–18:00", reserved: "7:30–8:30 與 16:30–17:30" },
];

const compareRows = [
  { what: "費用", self: "資料館 ¥200；語音導覽 ¥500", tour: "Klook 上的行程價格；請確認是否包含資料館門票" },
  { what: "解說", self: "語音導覽約 70 分鐘，共 15 種語言", tour: "可以隨時發問的導遊" },
  { what: "所需時間", self: "依自己的步調", tour: "依行程 2–5 小時" },
  { what: "公園內的紀念碑", self: "自行參觀，或在固定日期參加免費志工導覽", tour: "包含在步行路線中" },
  { what: "入館排隊", self: "預先在線上購票，即可省去現場排隊購票的時間", tour: "請確認行程是否包含門票及相關購票安排" },
  { what: "適合", self: "想安靜地自行參觀的人", tour: "想聽歷史解說並提問的人" },
];

const tourRows = [
  { title: "2 小時歷史導覽", url: LIST_URL, hours: "2 小時", type: "英語導覽；新上架、評論較少" },
  { title: "原爆圓頂館與和平紀念資料館導覽", url: LIST_URL, hours: "3 小時", type: "私人團，英語或日語" },
  { title: "廣島市區 4 小時私人徒步導覽", url: WALK_URL, hours: "4 小時", type: "私人團，另含廣島城與縮景園" },
  { title: "廣島市區、和平紀念資料館與原爆圓頂館半日遊", url: HALF_DAY_URL, hours: "5 小時", type: "團體，英語與日語" },
];

const bookingRows = [
  {
    site: "結論：只有和平紀念資料館的延長開放時段",
    booking: "7:30–8:30 與傍晚時段須事先線上購票",
    fee: "資料館成人 ¥200",
    hours: "傍晚時段 17:30–18:30（9–11 月）、16:30–17:30（12–2 月）",
  },
  {
    site: "和平紀念資料館，一般開放時間",
    booking: "不需要；可在館內或線上購票",
    fee: "成人 ¥200、高中生 ¥100、國中生以下免費",
    hours: "7:30–19:00（9–11 月）、7:30–18:00（12–2 月）；12 月 30–31 日與 2 月中旬休館",
  },
  {
    site: "廣島城天守閣",
    booking: "無需購票：2026 年 3 月起關閉",
    fee: "–",
    hours: "只能從外部欣賞建築外觀",
  },
  {
    site: "廣島城二之丸（復原建築）",
    booking: "不需要",
    fee: "免費",
    hours: "9:00–16:30（10–3 月）、9:00–17:30（4–9 月）；閉館前 30 分鐘停止入場；12 月 8 日與 12 月 29–31 日休館",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "廣島的和平紀念設施中，哪些需要事先購票？",
    a: `只有廣島和平紀念資料館需要預先購票，且僅限延長開放時段：7:30 至 8:30，以及傍晚時段（9 月至 11 月 17:30–18:30、12 月至 2 月 16:30–17:30）入館須事先線上購票。一般開放時間內，可在館內購買 ¥200 的門票。${TODAY}於 hpmmuseum.jp 查核。`,
  },
  {
    q: "廣島城的導覽行程要提前多久預訂？",
    a: `廣島城沒有需要購買的門票。廣島城天守閣因安全考量已於 2026 年 3 月關閉，只能從外部欣賞建築外觀；復原的二之丸建築免費開放，10 月至 3 月為 9:00 至 16:30。包含廣島城遺址的步行導覽行程，等您確定造訪廣島的日期後再預訂即可。${TODAY}於 hiroshimacastle.jp 查核。`,
  },
  {
    q: "廣島和平紀念公園的導覽行程需要多久？",
    a: `Klook 上走訪和平紀念公園、原爆圓頂館與資料館的導覽行程為 2 至 5 小時（${CHECKED}查核）。行程內容請以商品頁面為準。`,
  },
  {
    q: "廣島和平紀念資料館門票多少錢？",
    a: `成人 ¥200，高中生 ¥100，國中生以下免費。65 歲以上長者出示護照後，票價為 ¥100。${TODAY}於資料館官網查核。`,
  },
  {
    q: "和平紀念資料館幾點開館、幾點閉館？",
    a: `全年 7:30 開館。3 月至 7 月與 9 月至 11 月 19:00 閉館，12 月至 2 月 18:00 閉館，8 月 20:00 閉館（8 月 5 日與 6 日為 21:00）。閉館前 30 分鐘停止入館。12 月 30 日、31 日與 2 月中旬休館。${TODAY}查核。`,
  },
];

/** Traditional Chinese copy per English trip-prep item, in the English order. */
const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "東京 → 廣島新幹線車票",
    ctaLabel: "查看東京 → 廣島新幹線 →",
    why: "上午抵達，才能在資料館最擁擠的時段之前進入公園。",
  },
  {
    label: "和平紀念公園周邊飯店",
    ctaLabel: "在 Klook 查看周邊飯店 →",
    why: "住在步行可達的地方，就能使用 7:30 開始、須事先購票的清晨時段；當天才抵達則趕不上這個時段。",
  },
  {
    label: "含渡輪的廣島與宮島一日遊",
    ctaLabel: "查看宮島一日遊 →",
    why: "適合安排在隔天，或當天提早出發參加：行程已包含渡輪船票。",
  },
  {
    why: "資料館的線上門票條碼會透過電子郵件寄送，也可透過網路查看現場排隊情況的即時影像，到達入口前就需要行動數據。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = hiroshimaPeaceSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(hiroshimaPeaceHalfDayTour, LOCALE, {
    title: "廣島市區、和平紀念資料館與原爆圓頂館半日遊",
    desc: "以英語和日語進行的 5 小時團體行程，與手持 Magical Trip Tour 告示牌的導遊會合",
  }),
  withKlookLocale(hiroshimaPrivateWalkingTour, LOCALE, {
    title: "廣島市區 4 小時私人徒步導覽",
    desc: "走訪原爆圓頂館、廣島城與縮景園的私人徒步行程",
  }),
  withKlookLocale(hiroshimaPeaceMiyajimaBusTour, LOCALE, {
    title: "廣島和平紀念資料館與宮島巴士一日遊",
    desc: "一天內搭巴士走訪資料館與嚴島神社，商品頁面標示，於行程開始前 24 小時取消可獲全額退款",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "廣島和平紀念公園導覽" }];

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

export default function ZhTwHiroshimaPeaceMemorialToursPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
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
            如何參觀和平紀念公園、原爆圓頂館與和平紀念資料館，跟著導遊或自行參觀都適用。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方開放時間與門票", "導覽行程與自行參觀比較", "帶孩子參觀"].map((t) => (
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
            <strong>廣島和平紀念資料館成人門票 ¥200，7:30 開館，只有 7:30–8:30 與傍晚時段（12 月至 2 月為 16:30–17:30）需要事先線上購票。</strong>一般開放時段可直接在現場購票，和平紀念公園與原爆圓頂館免費、不需購票，Klook 提供的廣島和平紀念公園導覽行程，所需時間為 <strong>2 至 5 小時</strong>。廣島城天守閣自 2026 年 3 月起關閉，因此參觀廣島城無須購票。{TODAY}於 hpmmuseum.jp 與 hiroshimacastle.jp 查核。
          </p>
          <h2 className={styles.sectionTitle}>廣島的和平紀念設施中，哪些需要事先購票？</h2>
          <p className={styles.bodyText}>
            只有和平紀念資料館，而且只限延長開放時段：7:30 至 8:30，以及傍晚時段（9 月至 11 月 17:30–18:30、12 月至 2 月 16:30–17:30）入館須事先線上購票。一般開放時間內，可在館內購買 ¥200 的門票；和平紀念公園與原爆圓頂館位於戶外，不需購票。{TODAY}於 hpmmuseum.jp 查核。
          </p>
          <h2 className={styles.sectionTitle}>廣島城的導覽行程要提前多久預訂？</h2>
          <p className={styles.bodyText}>
            廣島城本身沒有需要購買的門票。官網說明，天守閣因混凝土劣化與設施老舊，已於 2026 年 3 月關閉，只能從外部欣賞建築外觀；重建後的二之丸建築則仍免費開放參觀，10 月至 3 月為 9:00–16:30（閉館前 30 分鐘停止入場）。包含廣島城遺址的步行導覽行程，等您確定造訪廣島的日期後再預訂即可；請確認行程內容未將進入天守閣內部列為參觀項目。
          </p>
          <Table
            head={["設施", "需要事先購票？", "門票", "開放時間"]}
            rows={bookingRows.map((r) => [r.site, r.booking, r.fee, r.hours])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{LAST_CHECKED_ISO}。官方來源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（開放時間與門票）</a>
            與
            <a href="https://hiroshimacastle.jp/" target="_blank" rel="noopener noreferrer" style={LINK}>hiroshimacastle.jp</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看包含廣島城遺址的步行導覽 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>導覽行程</p>
                <p className={styles.verdictStatValue}>2–5 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>資料館成人</p>
                <p className={styles.verdictStatValue}>¥200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>開館</p>
                <p className={styles.verdictStatValue}>全年 7:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最擁擠時段</p>
                <p className={styles.verdictStatValue}>約 11:00–15:00</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>總結：</strong>不一定要參加導覽，但導遊能補充展覽說明以外的歷史背景。想聽解說、能提問，請選導遊；想安靜參觀，請選 ¥500 的語音導覽。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              要在廣島過夜嗎？
              <Link href="/guides/attractions/hiroshima-2-day-itinerary" hrefLang="en">廣島兩天行程（英文）</Link>
              把公園與資料館排在第一天、宮島排在第二天。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看導覽行程 →
              </KlookLink>
              <KlookLink href={LIST_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                在 Klook 查看所有行程 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>導遊</span>
          <h2 className={styles.sectionTitle}>參觀廣島和平紀念公園需要導遊嗎？</h2>
          <p className={styles.bodyText}>
            不需要。公園可以自由散步，資料館的展示說明也很完整，但導遊能幫您把紀念碑、原爆圓頂館與展品串連起來。以下有三種導覽方式可供選擇。
          </p>
          <ul className={styles.bodyText}>
            <li><strong>付費導遊：</strong>在 Klook 預訂，行程 2 至 5 小時。</li>
            <li><strong>資料館語音導覽：</strong>¥500，約 70 分鐘，共 15 種語言，在東館 1 樓的櫃檯租借。</li>
            <li><strong>免費志工導覽：</strong>公園導覽時間為 10:45–12:15 與 14:00–15:30，每團最多 10 人，依報到順序受理，額滿為止。導覽開始前 15 分鐘起，可至東館 1 樓的服務台報到，無法事先預約。</li>
          </ul>
          <p className={styles.bodyText}>
            志工導覽在 7 月至 9 月、發布中暑警戒警報的日子、1 月 1–3 日、8 月 6 日及 12 月 29 日不舉辦，資料館內的導覽服務目前暫停。以上是{CHECKED}查核的時程，請向資料館確認。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>該預訂哪一個廣島和平紀念公園導覽行程？</h2>
          <p className={styles.bodyText}>
            依行程所需時間選擇。2 或 3 小時的行程適合在搭車轉乘的空檔安排參觀，5 小時的行程則有足夠時間入館參觀。預訂前請確認是否包含資料館門票。以下為{CHECKED}在 Klook 查核的行程。
          </p>
          <Table
            head={["行程", "長度", "類型"]}
            rows={tourRows.map((r) => [
              <KlookLink key={r.title} href={r.url} target="_blank" rel={KLOOK_REL} style={LINK}>
                {r.title}
              </KlookLink>,
              r.hours,
              r.type,
            ])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            2 小時與 3 小時行程的連結皆導向 Klook 的資料館導覽行程列表。取消規定依行程而異，請在結帳時確認。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>參加導覽行程比自行參觀好嗎？</h2>
          <p className={styles.bodyText}>
            想深入了解歷史背景，建議參加導覽行程；想節省時間、安靜參觀，自行參觀較好。資料館門票 ¥200，自行參觀也很方便。
          </p>
          <Table head={["", "自行參觀", "導覽行程"]} rows={compareRows.map((r) => [r.what, r.self, r.tour])} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>廣島和平紀念資料館門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人 ¥200，國中生以下免費。
          </p>
          <Table
            head={["對象", "門票", `團體票價（${TODAY}查核）`]}
            rows={feeRows.map((r) => [r.who, r.fee, r.group])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{LAST_CHECKED_ISO}，來源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（開放時間與門票）</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={MUSEUM_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看資料館門票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起訂"
          heading="去廣島還要預訂什麼？"
          intro="資料館門票只是整趟旅程的一部分，以下是其他可一併安排的預訂項目。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>開放時間</span>
          <h2 className={styles.sectionTitle}>和平紀念資料館的開放時間是幾點？</h2>
          <p className={styles.bodyText}>
            全年 7:30 開館，閉館時間依季節而異，為 18:00 至 20:00。開館後的第一個小時與閉館前的最後一個小時須事先線上購票。閉館前 30 分鐘停止入館。
          </p>
          <Table
            head={["季節", "開放時間", `僅限線上購票時段（${TODAY}查核）`]}
            rows={hoursRows.map((r) => [r.season, r.open, r.reserved])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            12 月 30 日與 31 日休館，2027 年 2 月 15 日至 20 日因更換展品而休館（休館日期於{CHECKED}查核）。最後查核：{LAST_CHECKED_ISO}，來源：
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp（開放時間與門票）</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>和平紀念資料館需要事先購票嗎？</h2>
          <p className={styles.bodyText}>
            清晨與傍晚的指定時段必須事先購票。一般開放時間可自由選擇，但資料館表示，在最擁擠的約 11:00 至 15:00，購票可能需要等待很久，因此建議線上購票。
          </p>
          <ul className={styles.bodyText}>
            <li><strong>購票方式：</strong>在網路上選擇入館時段並付款，入館時出示資料館以電子郵件寄送的條碼。</li>
            <li><strong>最早可提前多久購票：</strong>依資料館 2024 年的公告，最早可於參觀日前 90 天購票。</li>
            <li><strong>線上購票的注意事項：</strong>擁擠時可能限制入館，即使已在線上購票，也不保證能在確切的時間入館，線上門票也可能在最晚入場時間前售罄。</li>
            <li><strong>最擁擠的日期：</strong>2026 年盂蘭盆節期間的 8 月 8–16 日，僅限已在線上購票的訪客入館，每小時限 1,000 人。若計畫在 8 月或連假期間前往，請事先確認是否有類似公告。</li>
            <li><strong>參觀當天：</strong>可透過資料館提供的<a href="https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=443&lang=eng" target="_blank" rel="noopener noreferrer" style={LINK}>即時影像</a>查看入口及排隊情況。</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>所需時間</span>
          <h2 className={styles.sectionTitle}>參觀廣島和平紀念資料館需要多久？</h2>
          <p className={styles.bodyText}>
            參觀資料館建議預留約 2 小時，公園則再安排 1 小時。光是語音導覽就約 70 分鐘。以上為本站估計的參觀時間，並非資料館提供的官方資訊。館內請保持安靜；大型行李不能帶入（投幣式置物櫃在東館 1 樓），可在不使用閃光燈的情況下拍照，限個人用途，禁止使用三腳架與自拍棒。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>帶孩子</span>
          <h2 className={styles.sectionTitle}>可以帶孩子參觀資料館嗎？</h2>
          <p className={styles.bodyText}>
            可以。根據已確認的官方資訊，入館並無年齡限制，資料館也為帶幼兒的家庭提供設施。但館內會直接呈現原子彈爆炸造成的傷害：官網刊登的原爆倖存者所繪畫作中，描繪了受傷及死亡的人，Klook 也有導覽行程提醒，部分影像可能讓幼童感到不安。
          </p>
          <ul className={styles.bodyText}>
            <li>國中生以下免費入館。</li>
            <li>帶學齡前兒童的訪客，可以請入口的工作人員安排優先入館。</li>
            <li>可推嬰兒車入館，服務台也提供 4 台嬰兒車供免費借用。</li>
            <li>如有哺乳需求，工作人員會引導您前往哺乳室，館內也有換尿布設施。</li>
            <li>資料館另有一個以佐佐木禎子的故事為主軸、給兒童的和平教育網站。</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>如何前往和平紀念公園？</h2>
          <p className={styles.bodyText}>
            從廣島站出發約 17 至 25 分鐘，資料館交通頁面列出的路線如下：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>路面電車，約 25 分鐘：</strong>搭 2 號或 6 號線到「原爆圓頂館前」（原爆ドーム前），或搭 1 號線到「袋町」。</li>
            <li><strong>廣島巴士 24 號，約 20 分鐘：</strong>從廣島站南口搭乘，於「和平紀念公園」（平和記念公園）下車。</li>
            <li><strong>循環巴士「Meipuru-pu」（めいぷる～ぷ），約 17 分鐘：</strong>從廣島站新幹線口搭乘，於「和平紀念公園」下車。</li>
          </ul>
          <p className={styles.bodyText}>
            前往廣島的方式，請參考
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>東京到廣島新幹線攻略（英文）</Link>
            （附火車與飛機比較表）與
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>大阪到廣島新幹線攻略（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>加上宮島</span>
          <h2 className={styles.sectionTitle}>廣島與宮島可以安排在同一天遊覽嗎？</h2>
          <p className={styles.bodyText}>
            可以，但要早點出發。先參觀公園與資料館，再搭約 10 分鐘的渡輪前往宮島。行程安排請見
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" hrefLang="en" style={LINK}>廣島與宮島一日遊攻略（英文）</Link>
            。如果不想自己安排，以下兩個行程皆包含廣島與宮島。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看資料館與宮島巴士一日遊 →
            </KlookLink>
            <KlookLink href={JOIN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看併團一日遊 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="廣島的導覽行程"
          intro="以下行程都包含和平紀念公園與原爆圓頂館。預訂前請確認集合地點及行程包含的項目。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "廣島兩天行程（英文）" },
            { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "廣島與宮島一日遊（英文）" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "東京到廣島新幹線（英文）" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到廣島新幹線（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>安排在上午參觀公園</h2>
            <p className={styles.ctaBannerDesc}>
              資料館的人潮尖峰時段約為 11:00 至 15:00，安排上午參觀，或在附近住宿一晚，行程會更加從容。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看導覽行程 →
              </KlookLink>
              <KlookLink href={PARK_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                公園周邊飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
