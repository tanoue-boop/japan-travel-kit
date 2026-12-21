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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujitenSnowFunOishiParkTour,
  galaYuzawaLiftTicket,
  hanedaLimousineBus,
  klookEsim,
  tokyoStayAreas,
  yetiBeginnerLessonSnowFunTour,
  yetiDestinationUrl,
  yetiOnsenFullDayTour,
  yetiSkiDayTrip,
  yetiSnowDayTripFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Traditional Chinese edition of /guides/attractions/tokyo-snow-day-trip, as of 2026-12-13 (task
// jtk-20261213-TR02). Same sections, tables, FAQ and Klook CTAs in the same places as the English page;
// every date, price and source is the English page's (resort sites read 11 and 16 Nov 2026, GALA 1 Nov
// 2026). Nothing is added and there are no first-hand claims.
// Title terms: 東京出發滑雪一日遊 and 玩雪一日遊 (Taiwan / Hong Kong searches, from the task). Resort names
// follow the existing zh-tw pages (Yeti, 富士天滑雪場, GALA湯澤), with the English name on first use.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-snow-day-trip";
const TITLE = "東京出發滑雪一日遊、玩雪一日遊 2026-27：富士天、Yeti";
const H1 = "東京出發滑雪一日遊、玩雪一日遊 2026-27：富士天、Yeti、GALA湯澤比較";
const DESC =
  "東京出發玩雪一日遊：Yeti 已開放，新宿搭巴士 2 小時 30 分；富士天預計 12 月下旬，GALA湯澤延後開放滑雪道（目前只能玩雪、滑雪橇）。比較滑雪一日遊。";

const OWN = dateLabel("2026-11-11", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);

const FUJITEN_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const YETI_URL = klookFor(yetiSnowDayTripFromTokyo.url, LOCALE);
const YETI_LESSON_URL = klookFor(yetiBeginnerLessonSnowFunTour.url, LOCALE);
const YETI_ONSEN_URL = klookFor(yetiOnsenFullDayTour.url, LOCALE);
const YETI_SKI_URL = klookFor(yetiSkiDayTrip.url, LOCALE);
const YETI_ALL_URL = klookFor(yetiDestinationUrl, LOCALE);
const GALA_LIFT_URL = klookFor(galaYuzawaLiftTicket.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const placeRows = [
  [
    "富士山 Yeti 滑雪場（Fujiyama Snow Resort Yeti）",
    "靜岡縣富士山二合目（海拔 1,300–1,450 公尺）",
    "從新宿搭 Yeti 直達巴士 2 小時 30 分（12 月 5 日起，車資含 1 日纜車票），或參加一日遊",
    "雪橇專用滑道（預計 12 月上旬）與玩雪區（預計 12 月下旬），旁邊設有兒童遊戲室",
    "確認時 2026–27 雪季已開放；11 月 16 日 9:00–22:00，15:30 起夜間滑雪",
  ],
  [
    "富士天滑雪場（Fujiten Snow Resort）",
    "山梨縣鳴澤村，富士山北側",
    "搭火車到河口湖站，再搭計程車約 20 分鐘或雪季付費接駁車；或參加一日遊",
    "兒童玩雪區 Chibikko Ai Land，可租雪橇",
    "滑雪道預計 2026 年 12 月下旬開放，至 2027 年 4 月上旬；目前只有富士山展望纜車營運（12 月 5 日起）",
  ],
  [
    "GALA湯澤（GALA Yuzawa）",
    "新潟縣越後湯澤",
    "從東京站搭新幹線，最快班次 71 分鐘；車站就在滑雪場內",
    "Yukiasobi Park 玩雪公園：雪橇滑道與免費玩雪區",
    "原定 12 月 19 日開放的滑雪道因積雪不足延後（日期未定）；目前玩雪、雪橇 8:10–16:00（12 月 21 日）",
  ],
];

const tourRows = [
  { kind: "玩雪＋富士山觀光", tour: "富士天＆大石公園", from: "東京", length: "11 小時", note: "先在大石公園看河口湖對岸的富士山，再到富士天玩雪", url: FUJITEN_URL },
  { kind: "玩雪或滑雪（選擇方案）", tour: "Yeti 一日遊", from: "東京站、新宿", length: "11 小時", note: "可選滑雪、單板滑雪、雪橇或只含接駁的方案；下雨不取消", url: YETI_URL },
  { kind: "初學者滑雪體驗", tour: "Yeti 初學者課程＆玩雪", from: "東京（請看商品頁）", length: "一整天", note: "含交通、含雪衣雪褲的裝備租借與教練；初學者方案不含纜車票；不含安全帽與護目鏡", url: YETI_LESSON_URL },
  { kind: "玩雪＋溫泉", tour: "Yeti＆溫泉", from: "東京", length: "07:30–18:30", note: "玩雪或滑雪後泡 木之花之湯（Konohana no Yu）溫泉；3 至 69 歲；24 小時前可免費取消", url: YETI_ONSEN_URL },
  { kind: "滑雪一日", tour: "Yeti 滑雪一日遊", from: "東京", length: "一整天", note: "含纜車票與滑雪裝備；只有團體滑雪課，沒有單板滑雪課", url: YETI_SKI_URL },
];

const gearRows = [
  ["雪衣（上衣與褲子）", "可租借：成人 S–5L、兒童 80–160；人多的日子部分尺寸可能已租完", "可租借：1 日套組成人 ¥5,000、兒童 ¥3,000；80 公分至 4L", "Yeti 初學者一日遊的租借已包含"],
  ["手套與帽子", "不出租（商店有販售）", "不出租", "請替每個孩子準備防水手套；毛線手套濕了就很難繼續玩雪橇"],
  ["護目鏡或太陽眼鏡", "不出租（商店有販售）", "太陽眼鏡不出租", "晴天時雪地反光很強"],
  ["雪橇", "只能用塑膠雪橇，限雪橇專用滑道；滑雪道禁止使用", "Chibikko Ai Land 每台 ¥800；不可使用金屬或木製雪橇", "Yeti 一日遊有販售雪橇方案"],
  ["鞋子", "雙板與單板套組含滑雪靴", "雙板與單板套組含滑雪靴", "只玩雪的話，從住處穿防水靴出發"],
  ["身分證件", "—", "租借需要證件（駕照或電話號碼）", "請攜帶護照"],
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "Yeti、富士天、GALA湯澤 2026–27 雪季什麼時候開放？",
    a: `Yeti 已經開放：2026 年 11 月 16 日開放時間為 9:00–22:00，15:30 起夜間滑雪，不過雪橇滑道預計 12 月上旬、玩雪區預計 12 月下旬開放。富士天預計 2026 年 12 月下旬開放。GALA湯澤原定 12 月 19 日開放滑雪道，因積雪不足延後（新日期未定），12 月 21 日只營運纜車與玩雪區、雪橇滑道（8:10–16:00）。以上為各滑雪場官網資訊，2026 年 12 月 21 日確認。`,
  },
  {
    q: "從東京出發，一日遊可以去哪裡看雪？",
    a: `富士山山麓。東京出發的一日遊會去的玩雪地點是富士山 Yeti 滑雪場（靜岡縣）與富士天滑雪場（山梨縣），從新宿搭 Yeti 直達巴士 2 小時 30 分。如果想正式滑雪，GALA湯澤從東京站搭新幹線最快班次 71 分鐘。${OWN}確認。`,
  },
  {
    q: "不滑雪也可以玩雪嗎？",
    a: "可以。Yeti 有雪橇專用滑道（預計 12 月上旬開放）與玩雪區（預計 12 月下旬），富士天有兒童玩雪區 Chibikko Ai Land，雪橇租借 ¥800。Yeti 的滑雪道禁止使用雪橇。Klook 上的 Yeti 一日遊有販售雪橇方案，富士天＆大石公園一日遊則是以玩雪為主的行程。",
  },
  {
    q: "第一次去，Yeti 和富士天哪個比較適合？",
    a: "想要最早開放、交通最簡單，選 Yeti：秋天就開放，直達巴士從新宿出發。想在同一天看富士山景色並順道觀光，選富士天：Klook 一日遊會搭配河口湖的大石公園。富士天預計 2026 年 12 月下旬開放。",
  },
  {
    q: "東京出發的玩雪一日遊適合帶小孩嗎？",
    a: "適合，但要先做準備。Yeti 的玩雪區旁有兒童室，3 歲起收兒童費用；富士天有兒童玩雪區 Chibikko Ai Land。Klook 的 Yeti＆溫泉一日遊接受 3 至 69 歲參加。兩個滑雪場都不出租手套和帽子，請從家裡帶去。",
  },
  {
    q: "玩雪一日遊要穿什麼？",
    a: "防水外套與防水褲（兩個滑雪場都可租借）、防水手套與帽子（兩個滑雪場都不出租）、保暖襪與防水靴。晴天時太陽眼鏡或護目鏡很有用。Yeti 的商店有販售手套、帽子與護目鏡。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "東京出發富士山 Yeti 滑雪場一日遊",
    ctaLabel: "查看 Yeti 一日遊 →",
    url: YETI_URL,
    why: "從東京站或新宿搭巴士出發，有滑雪、單板滑雪、雪橇與只含接駁的方案。Yeti 在 11 月 16 日已經開放，是雪季初期日期唯一能預訂的玩雪一日遊。",
  },
  {
    label: "新宿周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "玩雪一日遊與 Yeti 直達巴士都在早上從新宿出發，帶小孩一早出發時，住車站附近最方便。",
  },
  {
    label: "羽田機場利木津巴士",
    ctaLabel: "查看羽田利木津巴士 →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "羽田機場利木津巴士的商品頁目的地包含新宿，抵達當天就能直接到玩雪一日遊出發的車站。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "山路會因降雪封閉，一日遊的延誤通知或滑雪場開放時間的變更，都是傳到手機，而不是貼在公告欄。",
  },
];

const tourPicks = [
  withKlookLocale(fujitenSnowFunOishiParkTour, LOCALE, {
    title: "富士天＆大石公園玩雪一日遊（欣賞富士山景）",
    desc: "從東京出發的 11 小時行程：先在大石公園看河口湖對岸的富士山，再到富士天滑雪場玩雪",
  }),
  withKlookLocale(yetiSnowDayTripFromTokyo, LOCALE, {
    title: "東京出發富士山 Yeti 滑雪場一日遊",
    desc: "從東京站或新宿搭巴士的 11 小時行程，可選滑雪、單板滑雪、雪橇或只含接駁的方案",
  }),
  withKlookLocale(yetiBeginnerLessonSnowFunTour, LOCALE, {
    title: "東京出發 Yeti 初學者課程＆玩雪",
    desc: "適合初次體驗雪地的一日方案，含交通、含雪衣雪褲的雙板或單板租借與教練；初學者方案不含纜車票",
  }),
  withKlookLocale(yetiOnsenFullDayTour, LOCALE, {
    title: "富士 Yeti 滑雪場＆溫泉一日遊",
    desc: "在 Yeti 玩雪或滑雪後泡 木之花之湯溫泉，東京出發 07:30–18:30，3 至 69 歲可參加",
  }),
  withKlookLocale(yetiSkiDayTrip, LOCALE, {
    title: "富士山二合目 Yeti 滑雪一日遊",
    desc: "纜車票、滑雪裝備與東京出發的巴士一次預訂，含團體滑雪課（沒有單板滑雪課）",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京出發玩雪一日遊" }];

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.85rem" }}>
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

export default function ZhTwTokyoSnowDayTripPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
            比起滑雪更想看雪的人適合的東京出發一日遊：雪橇、第一次嘗試滑雪、帶小小孩，以及富士山景色。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "2026–27 開放日期", "不滑雪也能玩", "小孩與服裝"].map((t) => (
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
            <strong>2026–27 年東京出發的玩雪一日遊</strong>，目的地是富士山或新潟。
            <strong>富士山 Yeti 滑雪場（Fujiyama Snow Resort Yeti）已經開放</strong>（2026 年 11 月 16 日開放 9:00–22:00），12 月 5
            日起從新宿搭 Yeti 直達巴士 2 小時 30 分；<strong>富士天滑雪場（Fujiten Snow Resort）預計 2026 年 12 月下旬開放</strong>；
            <strong>GALA湯澤（GALA Yuzawa）原定 12 月 19 日開放的滑雪道因積雪不足延後</strong>（新日期未定，12 月 21 日只能玩雪、滑雪橇），從東京站搭最快的新幹線 71 分鐘（GALA 官網 11 月
            1 日的資料；官網頁首則寫 77 分鐘）。不滑雪只想玩雪橇的話，Yeti 的雪橇滑道預計 12 月上旬開放，富士天有 Chibikko Ai Land
            玩雪區，因此玩雪一日遊最適合 12 月下旬以後參加。開放日期依各滑雪場官網，{RECHECKED}確認。
          </p>
        </section>

        <KlookTripPrep
          label="預訂這趟行程"
          heading="預訂您的玩雪一日遊"
          intro="一日遊、新宿出發地附近的住宿、機場巴士與行動數據。Klook 價格依日期而不同，請打開商品頁查看您出發日期的價格。"
          items={tripPrepItems}
          headingLevel={3}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>去哪裡</p>
                <p className={styles.verdictStatValue}>富士山的 Yeti 或富士天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>從新宿出發</p>
                <p className={styles.verdictStatValue}>Yeti 直達巴士 2 小時 30 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>不滑雪</p>
                <p className={styles.verdictStatValue}>雪橇滑道與玩雪區</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>玩雪開始</p>
                <p className={styles.verdictStatValue}>12 月起（預定日期見下方）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>東京出發玩雪一日遊</strong>，一般是搭巴士參加到富士山雪地的一日遊：<strong>富士山 Yeti 滑雪場</strong>或
              <strong>富士天滑雪場</strong>。從新宿搭 Yeti 直達巴士 <strong>2 小時 30 分</strong>，東京出發的一日遊從出發到返回約{" "}
              <strong>11 小時</strong>。不需要會滑雪：兩處都有雪橇與玩雪區，選擇含雪衣與裝備租借的一日遊，就能空手前往。想正式滑雪，
              請改搭新幹線到 <strong>GALA湯澤</strong>，從東京站最快班次 71 分鐘。依各滑雪場官網，{OWN}確認。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                富士天玩雪＋富士山景 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                東京出發 Yeti 一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>去哪裡</span>
          <h2 className={styles.sectionTitle}>從東京出發，一日遊可以去哪裡看雪？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>富士山的 Yeti 或富士天，或新潟的 GALA湯澤。</strong>Yeti 與富士天都是從東京出發的玩雪一日遊目的地，兩處都有可以玩雪橇的區域。GALA
            湯澤則是設有專屬新幹線車站的滑雪場。
          </p>
          <Table head={["地點", "位置", "從東京怎麼去", "玩雪區", "2026–27 雪季"]} rows={placeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Yeti 資料來自 yeti-resort.com（首頁、園區介紹、常見問題、直達巴士頁面），富士天資料來自 fujiten.net（首頁、開放時間與費用、常見問題、交通），皆於{OWN}確認。GALA湯澤的雪季日期與火車時間來自 gala.co.jp，2026 年 11 月 1 日確認；玩雪公園來自 gala.co.jp，{OWN}確認。降雪與天氣可能改變所有日期，請在出發當週查看滑雪場官網。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後確認：2026-11-16　https://www.yeti-resort.com/、https://fujiten.net/、https://gala.co.jp/winter/
          </p>
          <Stay22Map place="tokyoStation" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>不滑雪也可以</span>
          <h2 className={styles.sectionTitle}>不滑雪也可以玩雪嗎？</h2>
          <p className={styles.bodyText}>
            <strong>可以，三處都可以。</strong>Yeti 有雪橇專用滑道與獨立的玩雪區，旁邊設有兒童遊戲室；那裡只能使用一般塑膠雪橇，滑雪道禁止使用雪橇。富士天的兒童玩雪區
            Chibikko Ai Land 雪橇租借每台 ¥800。GALA湯澤位於中央區山腳的 Yukiasobi Park 玩雪公園，有雪橇滑道與免費玩雪區。
          </p>
          <p className={styles.bodyText}>
            參加一日遊時，請選擇符合目的的方案：Yeti 一日遊除了滑雪與單板滑雪方案，也有雪橇方案；富士天一日遊是順道觀光、以玩雪為主的行程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Yeti 雪橇方案 →
            </KlookLink>
            <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              富士天玩雪一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>第一次去，Yeti 和富士天哪個比較適合？</h2>
          <p className={styles.bodyText}>
            <strong>想讓行程最簡單就選 Yeti，想看富士山景色並順道觀光選富士天。</strong>Yeti 最早開放，位於富士山山腰海拔 1,300–1,450
            公尺，有從新宿出發的自營直達巴士，也有東京站與新宿出發的一日遊。4 條雪道（A 至 D），另有雪橇專用滑道，範圍不大，第一次去也不容易迷路。富士天從北側面對富士山，有觀景吊椅；Klook
            一日遊會搭配河口湖的大石公園，在那裡可以看到隔著湖面眺望富士山的經典景色。
          </p>
          <p className={styles.bodyText}>
            山頂是否看得清楚無法保證：無論在哪個滑雪場、哪一天，富士山山頂都可能被雲遮住。如果目的是滑雪而不是看雪，請看{" "}
            <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              東京到 GALA湯澤攻略
            </Link>
            ，內容包括東京站出發的直達新幹線、JR Pass 使用規則，以及 GALA 的纜車票與裝備租借價格。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日遊</span>
          <h2 className={styles.sectionTitle}>富士天玩雪一日遊還是 Yeti 一日遊：東京出發該訂哪一個？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>依照您想體驗的內容選擇：</strong>只玩雪、第一次上滑雪課、結束後泡溫泉，或在路上順道觀光富士山。
          </p>
          <Table
            head={["類型", "行程", "出發地", "時間", "商品頁說明", ""]}
            rows={tourRows.map((row) => [
              row.kind,
              row.tour,
              row.from,
              row.length,
              row.note,
              <KlookLink key="cta" href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                查看日期 →
              </KlookLink>,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            資料來自各 Klook 商品頁，{OWN}確認。Klook 價格依日期與方案而變動，因此不列出價格。集合地點、方案內容與取消期限依各商品而定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ALL_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 上所有 Yeti 行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>什麼時候去</span>
          <h2 className={styles.sectionTitle}>東京近郊的雪季什麼時候開始？</h2>
          <p className={styles.bodyText}>
            <strong>Yeti 秋天就開放，但玩雪要等到 12 月。</strong>{OWN}確認時，Yeti 已開放雪季初期的雪道（當天 9:00–18:00）。雪橇專用滑道預計 12
            月上旬開放，玩雪區預計 12 月下旬。富士天預計 2026 年 12 月下旬開放，至 2027 年 4 月上旬。GALA湯澤原定 12 月 19 日開放的滑雪道已延後，新日期確定後公布（2026 年 12 月 21 日確認）。
          </p>
          <p className={styles.bodyText}>
            <strong>最佳時期：</strong>想玩雪橇的話，是所有玩雪區預計都已開放的 12 月下旬至 2 月。新宿出發的 Yeti 直達巴士 12 月 5
            日起行駛。如果行程固定在週末或年末年始，日期一確定就預訂一日遊，不要等天氣預報，預訂時也請確認商品的取消期限。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>自由行</span>
          <h2 className={styles.sectionTitle}>不參加一日遊要怎麼去？</h2>
          <p className={styles.bodyText}>
            <strong>Yeti：</strong>從新宿站搭滑雪場的直達巴士（2 小時 30 分，12 月 5 日起，車資含 1 日纜車票），或從御殿場站、三島站、裾野站搭路線巴士。
            <strong>富士天：</strong>搭火車到河口湖站，再搭計程車約 20 分鐘，或搭雪季行駛的付費接駁車。帶小孩的話參加一日遊比較簡單，因為裝備在滑雪場就能準備好，巴士也會等您。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>穿什麼</span>
          <h2 className={styles.sectionTitle}>玩雪一日遊要穿什麼？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>雪衣用租的，手套和帽子自己帶。</strong>兩個滑雪場都出租成人與兒童尺寸的外套和褲子，但都不出租手套和帽子。
          </p>
          <Table head={["物品", "Yeti", "富士天", "建議"]} rows={gearRows} />
          <p className={styles.bodyText} style={noteStyle}>
            資料來自 yeti-resort.com（常見問題、園區介紹）與 fujiten.net（租借頁面），{OWN}確認。富士天的 1 日租借費用為滑雪場官方定價；Yeti
            的價格請看 Yeti 的租借頁面。兩處在人多的日子租借數量都有限。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>帶小孩</span>
          <h2 className={styles.sectionTitle}>玩雪一日遊適合帶小孩嗎？</h2>
          <p className={styles.bodyText}>
            <strong>適合，玩雪區本來就是為小孩設計的。</strong>Yeti 3 歲起收兒童費用，玩雪區旁有兒童室，裝備租借中心內設有尿布更換台；免費兒童活動已結束，預計推出給幼兒的付費課程。富士天的
            Chibikko Ai Land 是兒童玩雪區。Klook 的 Yeti＆溫泉一日遊接受 3 至 69 歲參加。11 小時對小小孩來說很長，請準備點心與替換衣物。更多親子行程請看{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              東京親子行程（英文）
            </Link>
            。一日遊從東京站或新宿出發，全家帶著大行李剛落地的話，先看{" "}
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              成田機場到東京怎麼去
            </Link>
            ：N&apos;EX 直達東京車站最快 53 分鐘、¥3,140，4 人搭車的每人分攤也一起列出。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天氣與取消</span>
          <h2 className={styles.sectionTitle}>下雨或下大雪時會怎樣？</h2>
          <p className={styles.bodyText}>
            <strong>一日遊通常照常出發。</strong>Yeti 一日遊的商品頁寫明下雨不取消，接送時間可能因交通與天氣而變動。Yeti＆溫泉一日遊可在 24
            小時前免費取消。各商品的取消期限不同，付款前請先確認。如果不只玩雪，還打算滑雪或單板滑雪，請先確認保單有寫明這些活動：{" "}
            <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>
              日本滑雪與單板滑雪旅遊保險攻略
            </Link>{" "}
            整理了滑雪道內的保障、安全帽與救援費用。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ONSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Yeti＆溫泉一日遊 →
            </KlookLink>
            <KlookLink href={YETI_LESSON_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              初學者課程＆玩雪 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>規劃冬季旅行</span>
          <h2 className={styles.sectionTitle}>玩雪一日遊怎麼排進冬季行程？</h2>
          <p className={styles.bodyText}>
            這是以東京為據點的一天行程；如果想欣賞一日遊到不了的地區的深厚積雪，{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en" style={linkStyle}>
              東北冬季行程（英文）
            </Link>{" "}
            用 4 天走仙台、藏王樹冰與銀山溫泉。{" "}
            <Link href="/zh-tw/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              日本冬季行程
            </Link>{" "}
            將玩雪一日遊安排進較長的旅行行程；如果重點不是雪，{" "}
            <Link href="/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>
              富士山一日遊攻略
            </Link>{" "}
            與{" "}
            <Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              河口湖一日遊攻略
            </Link>{" "}
            介紹了湖畔一帶的觀光行程。留在市區的日子，{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-go-kart" style={linkStyle}>
              東京卡丁車
            </Link>{" "}
            12 月到 2 月也照常營業（每人 ¥5,000 起），卡丁車沒有車頂，要穿得比玩雪那天更保暖。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_LIFT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              GALA湯澤纜車票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="一日遊的接送通知、滑雪場開放時間與道路封閉消息，都會傳到您的手機。請在出發前準備好行動數據。" />

        <p className={styles.bodyText}>
          富士天從河口湖站前往，和遊樂園同樣位於富士急沿線；想在富士山一帶的行程加入遊樂設施，請看{" "}
          <Link href="/zh-tw/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
            富士急樂園門票攻略
          </Link>
          。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            從東京出發較長的滑雪旅行，白馬的{" "}
            <Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>
              八方尾根
            </Link>{" "}
            成人 1 日券旺季 ¥9,800，12 月 19 日之前 ¥6,400。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026–27 年東京近郊成人纜車票價格：{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>
              富士天滑雪場（英文）
            </Link>{" "}
            平日 1 日 ¥5,800；{" "}
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={linkStyle}>
              輕井澤王子大飯店滑雪場（英文）
            </Link>{" "}
            目前 ¥8,000，12 月 19 日起 ¥10,000；{" "}
            <Link href="/guides/attractions/naeba-lift-ticket" hrefLang="en" style={linkStyle}>
              苗場纜車票（英文）
            </Link>{" "}
            ¥9,800。輕井澤王子就在輕井澤站旁，滑雪場與 Outlet 可以排進同一趟{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              東京出發輕井澤一日遊（英文）
            </Link>
            ：搭北陸新幹線約 1 小時，單程 ¥5,930。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="Klook 上的東京出發玩雪一日遊"
          intro="玩雪、第一次上課、溫泉或富士山景色。所需時間、集合地點與包含內容請看各商品頁。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京到GALA湯澤 2026-27：新幹線時間・票價・開放日" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "東京出發富士山一日遊" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "東京親子行程（英文）" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在富士山玩雪，回東京吃晚餐</h2>
            <p className={styles.ctaBannerDesc}>在富士天一邊欣賞富士山一邊玩雪，或參加有雪橇方案的 Yeti 一日遊。</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                富士天玩雪一日遊 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Yeti 一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
