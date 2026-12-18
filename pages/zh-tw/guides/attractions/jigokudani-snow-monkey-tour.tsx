import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  hanedaLimousineBus,
  jigokudaniStayAreas,
  jigokudaniZenkojiPrivateDayTrip,
  jigokudaniZenkojiSukiyakiTour,
  jrEastPass,
  klookEsim,
  naritaExpressRoundTripUrl,
  nozawaSnowMonkeyZenkojiTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  snowMonkeySukiyakiTourTokyo,
  snowMonkeysZenkojiSakeNaganoTour,
} from "../../../../lib/klook-links-winter-honshu";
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

// Mirrors the English guide (pages/guides/attractions/jigokudani-snow-monkey-tour.tsx) as of 6 November 2026,
// section for section. Every figure comes from that page; none was added for this edition.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "地獄谷野猿公苑" }];

const CHECKED_ISO = "2026-11-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
// 2026-11-15（task-jtk-20261115-C01）：重新查核公苑官網的時間與票價頁、2026-09-20 票價調整公告（圖片）、
// 交通頁與首頁（12 月至 4 月網路票優先入園），與英文版及本頁數字一致，未變動。
// 2026-12-01（task-jtk-20261201-C01）：公苑官網 /guide/ 再查核：12 月 1 日起成人 ¥1,000、兒童 ¥500，網路票 ¥880／¥440，
// 冬季 11 月至 3 月 9:00–16:00，全年無休，請於閉苑 30 分鐘前抵達公苑。
const RECHECKED_ISO = "2026-12-01";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
// 2026-11-22（task-jtk-20261122-C01）：交通頁（79／38／15／41／35 分鐘）與時間頁（冬季 9:00–16:00、
// 12 月 1 日票價調整告示）再次查核，數字未變動。票價金額本身出自 11-15 查核的調整公告。
const ACCESS_ISO = "2026-11-22";
const FEES_URL = "https://jigokudani-yaenkoen.co.jp/guide/";
const ACCESS_URL = "https://jigokudani-yaenkoen.co.jp/access/";

const factRows = [
  { item: "結論", value: "成人 ¥1,000（12/1 起），冬季 9:00–16:00", note: "網路票 ¥880 且 12 月至 4 月優先入園，冬天自由行前往先買網路票" },
  { item: "12 月 1 日起的成人門票（18 歲以上）", value: "現場 ¥1,000，網路票 ¥880", note: "11 月 30 日前 ¥800。20 人以上團體 ¥840，網路票 ¥740" },
  { item: "12 月 1 日起的兒童門票（小學生至高中生）", value: "現場 ¥500，網路票 ¥440", note: "11 月 30 日前 ¥400。未滿 6 歲由監護人陪同免費；團體 ¥420，網路票 ¥380" },
  { item: "開放時間，11 月至 3 月", value: "9:00–16:00", note: "請於閉園前 30 分鐘抵達" },
  { item: "開放時間，4 月至 10 月", value: "8:30–17:00", note: "" },
  { item: "休園日", value: "無固定休園日", note: "可能因天氣、猴子的行為或天災臨時休園" },
  { item: "網路票", value: "12 月至 4 月優先入園", note: "線上購買並指定日期；12 月 1 日起比現場便宜" },
  { item: "海拔", value: "850 m", note: "冬季最低溫 −10°C，積雪超過 1 公尺" },
];

const routeRows = [
  {
    leg: "東京 → 地獄谷野猿公苑（合計）",
    how: "新幹線 + 長野電鐵 + 巴士 + 步行",
    time: "約 2 小時 50 分鐘",
    notes: "79 + 38 + 15 + 35 分鐘，不含等車。冬季 16:00 閉園，請一早出發",
  },
  {
    leg: "東京 → 長野",
    how: "北陸新幹線（Kagayaki、Hakutaka 或 Asama）",
    time: "最快 79 分鐘",
    notes: "JR EAST PASS 可搭。票價不列於此，請見下方說明",
  },
  {
    leg: "長野 → 湯田中",
    how: "長野電鐵特急列車",
    time: "38 分鐘",
    notes: "私鐵，JR 周遊券不適用",
  },
  {
    leg: "湯田中 → 雪猴公苑巴士站",
    how: "路線巴士",
    time: "15 分鐘",
    notes: "包含在長電的 SNOW MONKEY PASS（電車版）內",
  },
  {
    leg: "長野 → 雪猴公苑巴士站（替代路線）",
    how: "從長野站東口出發的急行巴士",
    time: "41 分鐘",
    notes: "取代電車與路線巴士。長電也販售巴士加門票的票券",
  },
  {
    leg: "雪猴公苑巴士站 → 公苑",
    how: "步行，走未鋪設路面的步道",
    time: "約 35 分鐘",
    notes: "冬季有雪和冰；輪椅與推車無法通行",
  },
  {
    leg: "上林溫泉停車場 → 公苑",
    how: "步行，遊步道（約 2 公里）",
    time: "約 30 分鐘",
    notes: "公苑附近的免費停車場。大致平坦，部分路段有坡",
  },
  {
    leg: "地獄谷停車場 → 公苑",
    how: "步行",
    time: "約 15 分鐘",
    notes: "每車 ¥500，但從澀溫泉上來的林道冬季封閉",
  },
];

const compareRows = [
  {
    aspect: "交通方式",
    diy: "搭新幹線到長野（最快 79 分鐘），再轉電車和巴士或急行巴士，最後步行",
    tour: "東京出發的巴士團，或自己搭新幹線到長野站參加導覽團，轉乘都由行程處理",
  },
  {
    aspect: "單程移動時間",
    diy: "不含等車，交通加步行約 2 小時 50 分鐘（79 + 38 + 15 + 35 分鐘）",
    tour: "一整天都在移動：東京出發的行程來回約 12 到 13 小時，但不必擔心錯過轉乘",
  },
  {
    aspect: "入園",
    diy: "12 月 1 日起現場 ¥1,000，或指定日期的網路票 ¥880，12 月至 4 月網路票優先入園",
    tour: "是否含門票請查看商品頁",
  },
  {
    aspect: "同一天去善光寺",
    diy: "可以，但要早點出發：善光寺在長野市區，公苑還要再往裡走 41 分鐘以上",
    tour: "Klook 有幾款地獄谷一日遊已排入善光寺；新宿出發的壽喜燒巴士團沒有",
  },
  {
    aspect: "可能出錯的地方",
    diy: "在湯田中或長野錯過巴士，以及冬季 16:00 閉園比預期更快到來",
    tour: "下雪時高速公路的路況與塞車；在公苑的停留時間固定",
  },
  {
    aspect: "適合誰",
    diy: "已持有 JR EAST PASS 的旅客，或在澀溫泉、湯田中、上林溫泉住一晚的旅客",
    tour: "從東京當天來回且不在長野過夜的旅客、第一次去的旅客，以及希望步道上有導遊的家庭",
  },
];

const faqItems = [
  {
    q: "地獄谷野猿公苑門票多少錢？2026 年門票有漲價嗎？",
    a: `依公苑的票價公告，2026 年 12 月 1 日起現場票成人（18 歲以上）¥1,000、小學到高中兒童 ¥500，網路票為 ¥880 與 ¥440。11 月 30 日前仍是 ¥800 與 ¥400。未滿 6 歲由監護人陪同免費，20 人以上團體為 ¥840 與 ¥420（網路票 ¥740 與 ¥380），沒有敬老優惠，折扣不可併用。12 月至 4 月，購買當日網路票的遊客優先入園。查核日：${RECHECKED}。`,
  },
  {
    q: "從東京去地獄谷怎麼去？",
    a: `依公苑的交通頁，東京到長野搭北陸新幹線最快 79 分鐘，轉長野電鐵特急列車到湯田中 38 分鐘，再搭 15 分鐘巴士到雪猴公苑（Snow Monkey Park）巴士站（或從長野站東口搭 41 分鐘急行巴士直達），然後步行約 35 分鐘。不算等車，單程將近三小時，而公苑冬季 16:00 閉園，所以從東京當天來回請一早出發，或把轉乘交給一日遊行程。查核日：${RECHECKED}。`,
  },
  {
    q: "地獄谷野猿公苑開放時間？冬季幾點關門？",
    a: `依公苑官網，冬季 11 月至 3 月為 9:00 到 16:00，4 月至 10 月為 8:30 到 17:00。沒有固定休園日，但公苑表示可能因天氣、猴子的行為或天災臨時休園，並請遊客在閉園前至少 30 分鐘抵達，以便準時離開。查核日：${RECHECKED}。`,
  },
  {
    q: "東京出發的地獄谷雪猴一日遊值得嗎？",
    a: "從東京當天來回，通常值得。全程有四段交通加一段步行，其中兩段是班次有限的小型業者，冬季又是 16:00 閉園，錯過一班車，損失的不只是時間，還可能看不到猴子。有些行程還加上自己很難排進同一天的善光寺。如果在澀溫泉、湯田中或上林溫泉住一晚，或已有 JR EAST PASS，自行前往既簡單又便宜。",
  },
  {
    q: "地獄谷門票需要事先預訂嗎？",
    a: "不是必要，但冬季值得先買。公苑販售指定日期的網路票，12 月至 4 月持票者優先入園，而且 2026 年 12 月 1 日起只要 ¥880，現場是 ¥1,000，所以旺季時網路票既能少排隊又比較便宜。跟團行程每日名額有限，日期確定就訂，並查看商品頁關於雪天的取消條款。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "當日線上門票、湯田中與長野的巴士時刻表，以及公苑的猴群出現預報，全都要用手機查看，而且公苑可能因天氣臨時休園。",
  },
  {
    label: "成田特快（N'EX）來回車票",
    ctaLabel: "查看 N'EX 來回車票 →",
    url: klookFor(naritaExpressRoundTripUrl, LOCALE),
    why: "它抵達東京站，也就是北陸新幹線前往長野的出發站，從成田入境的旅客可以住在第一班北上列車附近。",
  },
  {
    label: "羽田機場 – 東京利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "從羽田機場入境適用的路線，停靠站包含新宿。如果您要搭新宿出發的巴士團，這點很重要，因為它一早就從車站西側出發。",
  },
  {
    label: "JR EAST PASS（連續使用 5 天或 10 天）",
    ctaLabel: "查看 JR EAST PASS →",
    url: klookFor(jrEastPass.url, LOCALE),
    why: "涵蓋到長野的新幹線，不含之後的私鐵和巴士。在這 5 天或 10 天內安排多趟長途交通時才划算。",
  },
];

// H1 用與 title 相同的語序開頭，避免 Google 改用 slug 或徽章文字當標題。
// 2026-11-22（C01）：「一日遊」與門票金額放進 title 前段，交通的 H2 改成讀者的問法。
// 2026-12-01（C01）：CTR 0%、7.1 位。「冬季交通・門票」放進 title，冒頭改為入苑料、長野站出發的時間與冬季注意事項。
const TITLE = "地獄谷野猿公苑一日遊 2026｜冬季交通・門票 ¥1,000";
const DESC =
  "地獄谷野猿公苑一日遊：門票 ¥1,000（網路 ¥880），冬季 9:00–16:00；長野站搭巴士 41 分鐘再走 35 分鐘雪道。";

export default function JigokudaniSnowMonkeyTourPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>
更新於 {monthLabel(updated.iso, LOCALE)}
</p>
          <h1 className={styles.heroTitle}>
地獄谷野猿公苑一日遊 2026｜ <br />冬季交通、門票 ¥1,000 與長野站出發時間
</h1>
          <p className={styles.heroSubtitle}>
日本會泡溫泉的猴子棲息在長野市近郊山上的山谷裡，搭完新幹線後，還得轉搭電車和巴士，再走一段積雪的山路。這裡整理費用、時間，以及哪些情況適合跟團。
</p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "官方票價與時間，附查核日期", "跟團或自由行比較"].map((t) => (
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
            <strong>地獄谷野猿公苑</strong>入苑料 2026 年 12 月 1 日起成人 <strong>¥1,000</strong>（網路票 ¥880），冬季開放 <strong>9:00–16:00</strong>；從<strong>長野站</strong>搭急行巴士 41 分鐘到雪猴公苑巴士站，再沿積雪結冰的步道走約 35 分鐘，單程約 <strong>1 小時 20 分鐘</strong>。冬天要注意三件事：未鋪設的步道會積雪結冰、公苑請遊客在閉苑前 30 分鐘（冬季 15:30）抵達，以及從澀溫泉上來的林道冬季封閉（公苑官網，{RECHECKED} 查核）。
            <br />
            詳細交通：從東京搭北陸新幹線到長野最快 <strong>79 分鐘</strong>，轉長野電鐵特急列車 38 分鐘到湯田中、再搭 15 分鐘巴士（或從長野站搭 41 分鐘急行巴士）到雪猴公苑（Snow Monkey Park）巴士站，最後步行約 <strong>35 分鐘</strong>，不含等車單程約 2 小時 50 分鐘。門票 2026 年 12 月 1 日起成人 <strong>¥1,000</strong>、兒童 ¥500（網路票 ¥880 與 ¥440，11 月 30 日前 ¥800 與 ¥400），開放時間冬季 11 月至 3 月 <strong>9:00–16:00</strong>、4 月至 10 月 8:30–17:00，全年無休但可能因天氣臨時休園。12 月至 4 月網路票持有者優先入園；從東京當天來回又不想自己轉車，可參加 Klook 的東京出發一日遊。以上公苑數字於 {RECHECKED} 在公苑官網查核。
          </p>
        </section>

        <WinterBookingTop
          heading={"今年冬天有哪些從東京出發的賞雪猴行程可以預訂？"}
          checkedIso="2026-11-06"
          deadline={
            <>
聖誕與新年期間請在 11 月 30 日前預訂，1、2 月至少提前三週預訂。猴子泡湯主要在 12 月到 3 月，所有行程都集中在這段短暫的雪季。如果打算自由行，日期一確定就購買指定日期的線上門票：12 月至 4 月持票者優先入園，12 月 1 日起 ¥880，現場 ¥1,000。
</>
          }
          tours={[
            {
              title: "東京出發雪猴一日遊（牛肉壽喜燒午餐）",
              url: klookFor(snowMonkeySukiyakiTourTokyo.url, LOCALE),
              price: null,
              duration: "12 小時（08:00–20:00）",
              departs: "東京新宿",
            },
            {
              title: "地獄谷野猿公苑與善光寺一日遊（牛肉壽喜燒午餐）",
              url: klookFor(jigokudaniZenkojiSukiyakiTour.url, LOCALE),
              price: null,
              duration: "約 13 小時 10 分鐘",
              departs: "東京",
            },
            {
              title: "地獄谷野猿公苑與善光寺包車一日遊",
              url: klookFor(jigokudaniZenkojiPrivateDayTrip.url, LOCALE),
              price: null,
              duration: "10 小時",
              departs: "您入住的東京飯店",
            },
          ]}
        />

                <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>
快速解答
</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
12 月 1 日起門票
</p>
                <p className={styles.verdictStatValue}>
成人 ¥1,000（網路 ¥880）
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
冬季時間（11–3 月）
</p>
                <p className={styles.verdictStatValue}>9:00–16:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
東京 → 長野
</p>
                <p className={styles.verdictStatValue}>
最快 79 分鐘
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
步行前往野猿公苑
</p>
                <p className={styles.verdictStatValue}>
30–35 分鐘，冬季有雪
</p>
              </div>
            </div>
            <p className={styles.verdictText}>
<strong>重點：</strong>地獄谷野猿公苑（Snow Monkey Park）2026 年 12 月 1 日起現場票成人 ¥1,000、兒童 ¥500，網路票 ¥880 與 ¥440（11 月 30 日前 ¥800 與 ¥400），11 月至 3 月開放 9:00–16:00（4 月至 10 月 8:30–17:00）。從東京搭北陸新幹線到長野最快 79 分鐘，轉長野電鐵到湯田中 38 分鐘，再搭 15 分鐘巴士（或從長野搭 41 分鐘急行巴士），最後走約 35 分鐘冬季積雪結冰的未鋪設步道。參加賞雪猴一日遊，就不必自行處理各段轉乘，行程也常加上善光寺；自行前往比較便宜，但單程將近三小時。所有數字皆出自公苑官網，查核日：{CHECKED}。
</p>
            <KlookLink
              href={klookFor(snowMonkeySukiyakiTourTokyo.url, LOCALE)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.verdictBtn}
              style={{ marginTop: "1rem" }}
            >
在 Klook 查看雪猴行程 →
</KlookLink>
          </div>
        </div>

                <KlookTripPrep
          label={"同一趟旅程要訂的"}
          heading={"看雪猴還需要準備什麼？"}
          intro={"前往地獄谷需要準備三件事：查詢巴士與購買門票所需的網路、從機場進市區的交通，以及涵蓋新幹線段的周遊券。"}
          items={sameTripItems}
        />

        <EsimCtaTop />

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
概要
</span>
          <h2 className={styles.sectionTitle}>
地獄谷野猿公苑是什麼地方？
</h2>
          <p className={styles.bodyText}>
地獄谷野猿公苑位於長野縣北部山之內町的橫湯川溪谷，是一座野生猴子公園，1964 年開園，海拔 850 公尺，最著名的就是日本獼猴在飄雪中泡溫泉的畫面。公苑介紹冬季最低可到 −10°C、積雪超過一公尺，猴子泡湯是為了取暖，主要在 12 月到 3 月。
</p>
          <p className={styles.bodyText}>
猴子是野生的，來去自由。公苑每週公布猴群出現機率預報，也提醒有些日子猴群可能完全不下山，所以從東京花一整天過來之前請先確認。
</p>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
票價與時間
</span>
          <h2 className={styles.sectionTitle}>
門票多少錢，何時開放？
</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "官方數字", "備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {factRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.value}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
票價出自公苑 2026 年 9 月 20 日的票價調整公告；開放時間與休園出自時間與票價頁（頁面告示 12 月 1 日調整票價，表格仍列舊價）；網路票優先入園出自首頁；海拔與氣候出自英文介紹頁。票價、時間與優先入園於 {CHECKED} 在 jigokudani-yaenkoen.co.jp 查核。網路票在公苑的網路售票頁販售，長電也販售巴士加門票的版本。
</p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核日期: {RECHECKED_ISO} · {FEES_URL}
          </p>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
交通方式
</span>
          <h2 className={styles.sectionTitle}>
從東京去地獄谷怎麼去？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
<strong>從東京搭北陸新幹線到長野最快 79 分鐘，轉長野電鐵特急列車 38 分鐘到湯田中、再搭 15 分鐘巴士（或從長野站搭 41 分鐘急行巴士），最後步行約 35 分鐘，不含等車單程約 2 小時 50 分鐘。</strong>冬季 16:00 閉園，自由行旅客請一早出發，不想轉車就參加東京出發的一日遊。全程需搭乘四段交通工具，最後再步行一段步道。第一段車程很快，後三段的班次與轉乘才是這趟行程能否順利完成的關鍵。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "方式", "時間", "須知"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.how}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
時間出自公苑交通頁（{CHECKED} 查核）；票券內容出自長野電鐵的 Snow Monkey 頁面（2026 年 11 月 3 日查核）。<strong>關於票價：</strong>這裡不列新幹線、長電電車和巴士的日圓票價。JR 東日本官網沒有可供查核票價的網頁，長電的票價表只以 PDF 公布，第三方對 2026-27 急行巴士的數字又彼此不一致，請在車站或業者官網確認。<Link href="/zh-tw/guides/transport/jr-east-pass" style={{ color: "var(--text)", fontWeight: 600 }}>JR東日本鐵路周遊券攻略</Link>計算了周遊券何時比單買到長野的車票划算。
</p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核日期: {ACCESS_ISO} · {ACCESS_URL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrEastPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
在 Klook 查看 JR EAST PASS →
</KlookLink>
            <KlookLink href={klookFor(snowMonkeysZenkojiSakeNaganoTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
長野站出發導覽團 →
</KlookLink>
          </div>
        </section>

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
步行
</span>
          <h2 className={styles.sectionTitle}>
走到雪猴那裡要多久？
</h2>
          <p className={styles.bodyText}>
<strong>冬季不論走哪條路，都約 30 到 35 分鐘。</strong>公苑表示從雪猴公苑巴士站約 35 分鐘；從上林溫泉免費停車場沿約 2 公里的遊步道約 30 分鐘，路況大致平坦、部分有坡。最短的路線是從收費的地獄谷停車場（¥500）走約 15 分鐘，但只有夏季能用：從澀溫泉上來的林道冬季封閉，而且任何季節都太窄，大型車無法通行。
</p>
          <p className={styles.bodyText}>
步道未鋪裝，有坡道和階梯，公苑表示輪椅與推車無法使用。冬季步道上的積雪會被踩實，部分路段結冰。來回步行請預留一小時，再加上觀賞時間，並在冬季 16:00 閉園前至少 30 分鐘抵達入口。
</p>
        </section>

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
穿著
</span>
          <h2 className={styles.sectionTitle}>
冬天去看雪猴該怎麼穿？
</h2>
          <p className={styles.bodyText}>
<strong>雪靴，最好再加簡易冰爪。</strong>公苑建議冬季穿靴子或雪靴（其他季節穿運動鞋或登山鞋），並事先買好簡易冰爪（套在鞋底的輕便防滑釘）以確保行走安全。請依山谷的氣溫，而不是東京的氣溫來準備衣物，公苑提到冬季最低 −10°C。可操作觸控螢幕的手套、帽子和能確實拉上拉鍊或扣好的包包也不可少。
</p>
          <p className={styles.bodyText}>
入園後的規定不多，但公苑嚴格執行相關規定：不餵食、不觸摸、不近距離直視猴子的眼睛（這是敵意的表現），幼猴靠近時要走開。拍照和閃光燈都可以，但禁止無人機和自拍棒，也不可將相機湊近猴子或伸進溫泉池。狗和貓不得入園，輔助犬也一樣。
</p>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
比較
</span>
          <h2 className={styles.sectionTitle}>
雪猴行程值得跟團，還是自己去？
</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "自由行前往", "雪猴一日遊"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.aspect}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.aspect}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.diy}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
判斷方式：<strong>如果從東京當天來回、不在長野過夜，就選擇跟團。</strong>四段交通中有兩段由小型業者經營，加上公苑 16:00 閉園，一旦錯過巴士，幾乎沒有調整行程的餘裕。<strong>在澀溫泉、湯田中或上林溫泉住一晚，或已有 JR EAST PASS，就自己去。</strong>住在附近，就能趁一日遊旅客抵達前，在早上步行前往公苑。
</p>
          <p className={styles.bodyText}>
<strong>何時預訂：</strong>跟團行程每日名額有限，泡湯季只有四個月，日期一確定就訂，假期週優先。付款前請查看商品頁的取消條款，冬季行程最常因高速公路降雪而變動。
</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jigokudaniZenkojiSukiyakiTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
雪猴 + 善光寺一日遊 →
</KlookLink>
            <KlookLink href={klookFor(jigokudaniZenkojiPrivateDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
專屬包車一日遊 →
</KlookLink>
          </div>
        </section>

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
季節
</span>
          <h2 className={styles.sectionTitle}>
什麼時候看雪猴最好？
</h2>
          <p className={styles.bodyText}>
<strong>12 月到 3 月的寒冷日子。</strong>公苑表示猴子主要在這段時間泡溫泉，在最冷、積雪最多的日子最常看到。這也是公苑讓網路票持有者優先入園的時期（12 月至 4 月），也能看出哪段期間遊客較多。請早點去：冬季 16:00 關門，早上抵達，回程才有餘裕搭晚一點的巴士。
</p>
          <p className={styles.bodyText}>
冬季以外開放時間較長（4 月至 10 月 8:30–17:00），猴子也都在，但公苑表示溫暖的月份牠們不太願意泡湯，所以不太看得到泡湯畫面。如果是為了拍攝猴子泡溫泉的畫面而去，11 月和 4 月要碰運氣，夏天則不適合。
</p>
        </section>

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
順遊
</span>
          <h2 className={styles.sectionTitle}>
雪猴可以和澀溫泉或善光寺一起玩嗎？
</h2>
          <p className={styles.bodyText}>
<strong>善光寺</strong>位於長野市區，而長野正是所有前往公苑路線的轉車點，Klook 有幾款地獄谷行程會加上它。自己去的話，請排在回程，而且前提是您及早離開公苑；不要排在去程，因為去程最需要注意的是公苑的閉園時間。
</p>
          <p className={styles.bodyText}>
<strong>澀溫泉</strong>是公苑下方的老旅館街，<strong>上林溫泉</strong>就在步道起點。這兩處與其當作一日遊順遊點，更值得安排住宿一晚。如果您正在野澤溫泉滑雪，Klook 也有冬季限定行程，從野澤溫泉出發，帶您參觀雪猴和善光寺。
</p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(nozawaSnowMonkeyZenkojiTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
從野澤溫泉出發 →
</KlookLink>
          </div>
        </section>

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
冬季行程的其他部分
</span>
          <h2 className={styles.sectionTitle}>
冬季旅行中，雪猴可以和什麼搭配？
</h2>
          <p className={styles.bodyText}>
地獄谷最適合排進較長的路線，而不是單獨成行，我們的<Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>列出了 12 天的版本。以東京為住宿據點的旅客，最適合搭配的是<Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" hrefLang="en">GALA 湯澤滑雪一日遊（英文）</Link>：JR EAST PASS 兩者都涵蓋，兩天的長途行程可以共用一張周遊券。回到東京後，晚上可以安排欣賞<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">東京燈飾（英文）</Link>，比起 12 小時的行程輕鬆得多。載您到長野的北陸新幹線會繼續開往金澤，金澤是<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山與白川鄉行程（英文）</Link>常見的出發點；1 月的旅程請先確定點燈日，再排雪猴。
</p>
          <p className={styles.bodyText}>
再往北就是另一趟旅程，如果目的是雪，也可以考慮這項替代行程。滑雪客可以把這座山谷和<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷（Niseko）滑雪行程</Link>比較一下。2 月的<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭行程</Link>的日期固定在 2027 年 2 月 4–11 日，雪猴要排在前後。從札幌出發，<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">小樽一日遊（英文）</Link>是最容易順道安排的行程，<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary">北海道 7 天行程</Link>則呈現完整一週的安排。
</p>
        </section>

        <KlookStayAreas
          heading={"看雪猴要住哪裡？"}
          intro={"在公苑附近住一晚，就不用花三小時從東京趕路，早上散步就能到公苑。以下四個住宿區域從步道起點到長野站，都附 Klook 飯店連結。"}
          areas={jigokudaniStayAreas.map((item, i) => withKlookLocale(item, LOCALE, ([{ why: "步道起點的溫泉鄉：公苑附近的免費停車場和 2 公里遊步道都從這裡開始，您可以在一日遊人潮抵達前就上路。", area: "上林溫泉（上林飯店仙壽閣）" }, { why: "公苑下方的老旅館街，適合看完猴子、搭車回長野前住一晚。", area: "澀溫泉（和風之宿 MASUYA）" }, { why: "長野電鐵的終點，往雪猴公苑巴士站的 15 分鐘路線巴士從這裡出發。", area: "湯田中（Hotel Tsubakino）" }, { why: "交通選擇最多的住宿區域：東京來的新幹線、往湯田中的長電、往公苑的急行巴士和善光寺都從這裡開始。", area: "長野站" }] as Partial<typeof item>[])[i]))}
          mapPlace="yudanaka"
        />

                <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>
出發前
</span>
          <h2 className={styles.sectionTitle}>
看雪猴需要行動網路嗎？
</h2>
          <p className={styles.bodyText}>
需要，而且這趟行程對網路穩定度的要求比一般行程更高。線上門票、湯田中與長野的巴士時刻表，以及公苑的猴群出現預報，全都要用手機查看，而步道和巴士站沒有飯店 Wi-Fi。<KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>查看 Klook eSIM →</KlookLink> 或到<Link href="/zh-tw/guides/esim/best-esim-japan">日本網卡推薦攻略</Link>比較各家業者。
</p>
        </section>

        <EsimCtaBottom />

                <FaqList items={faqItems} />

        <KlookTourPicks
          heading={"Klook 的雪猴行程"}
          intro={"兩款東京出發的一日遊、一款長野站出發導覽團、一款包車一日遊，以及從野澤溫泉出發的雪季行程。請打開商品頁，查看您出發當天的價格、行程內容、導覽語言及取消規定。"}
          tours={[withKlookLocale(snowMonkeySukiyakiTourTokyo, LOCALE, { title: "東京出發雪猴一日遊（牛肉壽喜燒午餐）", desc: "從新宿出發的 12 小時巴士行程，含公苑門票與牛肉壽喜燒午餐。飯山雪屋村（かまくらの里）行程只在約 1 月下旬到 2 月下旬進行" }), withKlookLocale(jigokudaniZenkojiSukiyakiTour, LOCALE, { title: "地獄谷野猿公苑與善光寺一日遊（牛肉壽喜燒午餐）", desc: "結合雪猴公苑與長野國寶善光寺的導覽一日遊，含牛肉壽喜燒午餐" }), withKlookLocale(snowMonkeysZenkojiSakeNaganoTour, LOCALE, { title: "長野賞雪猴、善光寺與清酒一日遊", desc: "從長野站出發的導覽團，適合持 JR 周遊券搭新幹線上來的旅客：不用轉私鐵和巴士就能看雪猴、善光寺並參觀清酒酒廠" }), withKlookLocale(jigokudaniZenkojiPrivateDayTrip, LOCALE, { title: "地獄谷野猿公苑與善光寺包車一日遊", desc: "同樣造訪這兩個景點，但改採專車接送，適合家庭或想自行掌握步道步調的旅客" }), withKlookLocale(nozawaSnowMonkeyZenkojiTour, LOCALE, { title: "野澤溫泉出發冬季一日遊：賞雪猴、善光寺與清酒試飲", desc: "從野澤溫泉出發的冬季限定一日遊，適合已在長野滑雪的旅客，順路造訪善光寺並品酒" })]}
        />

                <Related items={[{ href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" }, { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算" }, { href: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京出發 GALA 湯澤滑雪一日遊 （英文）" }, { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山與白川鄉行程（2027）：該從哪裡出發 （英文）" }, { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教練課與四大區域" }, { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭行程（2027）" }, { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出發小樽一日遊（2027） （英文）" }, { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程：每日路線" }, { href: "/guides/attractions/tokyo-illumination-tours", title: "東京燈飾：日期、時間與免費景點 （英文）" }, { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "東京出發輕井澤一日遊 （英文）" }, { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤（2026） （英文）" }, { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026） （英文）" }, { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程（2026） （英文）" }, { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本 eSIM 推薦（2026）" }]} />

                <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>
趁還有名額，提早預訂冬季一日遊
</h2>
            <p className={styles.ctaBannerDesc}>
雪猴行程每日名額有限，泡湯季只有 12 月到 3 月。選好日期，確認商品頁的內容，電車、巴士的轉乘和步道路線都由導遊安排。Klook 可使用海外信用卡付款。
</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={klookFor(snowMonkeySukiyakiTourTokyo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
在 Klook 查看雪猴行程 →
</KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
