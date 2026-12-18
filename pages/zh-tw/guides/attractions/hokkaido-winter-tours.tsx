import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  asahiyamaWinterBluePondTour,
  japanWinterStayAreas,
  klookEsim,
  lakeShikotsuIceFestivalHalfDayTour,
  newChitoseSapporoSharedTransfer,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  asahiyamaBieiHighlightsTour,
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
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
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";

// Traditional Chinese edition of /guides/attractions/hokkaido-winter-tours, as of 2026-12-10 (task
// jtk-20261209-TR03). Same sections, three tables, FAQ (8), trip prep, stay areas, tour picks and
// Klook CTAs as the English page, in the same order. Every date, fare, time and source is the English
// page's; nothing added. Place names follow the site's zh-tw sapporo-snow-festival-tours and
// hokkaido-7-day-itinerary (旭山動物園, 美瑛青池, 精靈露台, 支笏湖冰濤祭, 小樽雪燈之路, 新千歲機場).
// Title term: 北海道冬季一日遊 with 札幌出發 (livejapan.com/zh-tw Asahikawa day tours,
// visit-hokkaido.jp/tw winter plans "青池點燈與企鵝散步").
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hokkaido-winter-tours";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "北海道冬季一日遊" }];

const OWN = dateLabel("2026-11-16", LOCALE);
const OTARU_LIGHTS = dateLabel("2026-11-06", LOCALE);

const TITLE = "北海道冬季一日遊 2026-27：札幌出發旭山動物園、美瑛青池、小樽行程比較";
const DESC =
  "北海道冬季一日遊比較：札幌出發去旭山動物園看企鵝散步、美瑛青池點燈，或小樽、滑雪。附 2027 年冬季活動日期，以及跟團與搭 JR 的比較。";

type TourRow = { tour: string; where: string; length: string; season: string; who: string };

const tourRows: TourRow[] = [
  {
    tour: "拿不定主意就選這個：冬季旭山動物園 + 白鬚瀑布 + 青池點燈",
    where: "旭川、美瑛（白金）",
    length: "一整天，天黑後回到札幌（以行程頁面為準）",
    season: "動物園冬季開園 2026 年 11 月 11 日至 2027 年 4 月 7 日；企鵝散步 12 月下旬至 3 月中旬；青池點燈 2026 年 10 月 22 日至 2027 年 4 月 21 日",
    who: "第一次冬天去北海道的旅客；想一次訂到企鵝散步與點燈青池的人",
  },
  {
    tour: "旭山動物園、美瑛青池、精靈露台（可加購雪上摩托車）",
    where: "旭川、美瑛、富良野（精靈露台）",
    length: "一整天；提供多條路線",
    season: "動物園與青池日期同上；雪上摩托車是需另付費的冬季選項",
    who: "想在動物園行程中加入雪地活動的旅客",
  },
  {
    tour: "小樽、白色戀人公園與雪上樂園",
    where: "小樽與札幌西側",
    length: "一天",
    season: "下雪季節；小樽雪燈之路 2027 年 2 月 6 日至 13 日",
    who: "親子旅遊、在札幌的第一天；車程最短",
  },
  {
    tour: "余市與小樽徒步導覽行程",
    where: "Nikka 余市蒸餾所、清酒釀酒廠、小樽運河",
    length: "搭火車與巴士一整天，步行約 4 公里",
    season: "全年舉辦；冬天要走雪地",
    who: "喜歡威士忌的人；有英語隨行人員陪同的小團",
  },
  {
    tour: "札幌國際滑雪場滑雪或玩雪 + 小樽",
    where: "札幌國際滑雪場與小樽",
    length: "約 10 小時",
    season: "滑雪季",
    who: "初學到進階、回程也想順道去小樽的滑雪者",
  },
  {
    tour: "支笏湖冰濤祭半日遊",
    where: "千歲市支笏湖",
    length: "半天，到傍晚",
    season: "冰濤祭 2027 年 1 月 30 日至 2 月 23 日，點燈 16:30 至 20:00",
    who: "2 月在札幌、下午有空的人",
  },
];

const diyRows = [
  {
    trip: "旭山動物園",
    diy: "搭 JR 特急 Lilac 或 Kamui 到旭川 1 小時 25 分，單程 ¥5,440（全車指定席），再搭巴士 40 分鐘",
    changes: "轉乘 1 次（火車 → 巴士）",
    risk: "最晚入場時間 15:00；降雪造成列車延誤，會讓原本就有限的動物園參觀時間更短",
    verdict: "早點出發的話，只去動物園搭火車就可以",
  },
  {
    trip: "旭山動物園 + 青池點燈",
    diy: "如上，再回到旭川搭普通列車到美瑛（¥680），接著搭道北巴士約 20 分鐘到青池",
    changes: "轉乘 3 次",
    risk: "青池在天黑後才點燈，離美瑛站很遠；回程巴士班次少，路面結冰",
    verdict: "參加一日遊",
  },
  {
    trip: "小樽",
    diy: "JR 快速 Airport 35 分鐘，單程 ¥800；自由席車廂用 IC 卡就能搭",
    changes: "不用轉車",
    risk: "低；運河從小樽站走路就到",
    verdict: "不打算去雪上樂園的話，搭火車去",
  },
  {
    trip: "支笏湖冰濤祭",
    diy: "季節限定接駁巴士，或經千歲的路線巴士",
    changes: "依巴士而定",
    risk: "會場點燈到 20:00；回程須在天黑後行經山路",
    verdict: "一日遊或接駁巴士座位",
  },
];

const eventRows = [
  {
    event: "2027 札幌雪祭",
    dates: "2027 年 2 月 4 日至 11 日（大通、薄野、Tsudome）",
    note: "免費；請先訂札幌住宿",
    source: `snowfes.com，${OWN}`,
  },
  {
    event: "旭山動物園企鵝散步",
    dates: "約 12 月下旬至 3 月中旬，11:00 與 14:30（3 月只有 11:00）",
    note: "有積雪才舉行；開始日期在動物園社群媒體公布；可能因天候暫停",
    source: `city.asahikawa.hokkaido.jp，${OWN}`,
  },
  {
    event: "旭山動物園冬季開園",
    dates: "2026 年 11 月 11 日至 2027 年 4 月 7 日，10:30 至 15:30，最晚入場時間 15:00；12 月 30 日至 1 月 1 日休園",
    note: "成人 ¥1,000；國中生以下免費",
    source: `city.asahikawa.hokkaido.jp，${OWN}`,
  },
  {
    event: "美瑛青池點燈",
    dates: "2026 年 10 月 22 日至 2027 年 4 月 21 日；16:30（12 月）、17:00（1 月）、17:30（2 月）、18:00（3 月）開始，到 21:00",
    note: "冬天池面被雪覆蓋；天候不佳可能取消",
    source: `biei-hokkaido.jp，${OWN}`,
  },
  {
    event: "千歲支笏湖冰濤祭",
    dates: "2027 年 1 月 30 日至 2 月 23 日，10:00 至 20:00，點燈 16:30 至 20:00",
    note: "平日 ¥1,000，週末與國定假日 ¥3,000（國中生以上）",
    source: `hyoutou-special.asia，${OWN}`,
  },
  {
    event: "小樽雪燈之路",
    dates: "2027 年 2 月 6 日至 13 日",
    note: "傍晚沿運河點起燭光",
    source: `otaru.gr.jp，${OTARU_LIGHTS}`,
  },
];

const faqItems = [
  {
    q: "札幌出發的北海道冬季一日遊，哪些最值得參加？",
    a: `分三種：旭山動物園加美瑛青池點燈、小樽（搭配雪上樂園或余市蒸餾所），以及雪地活動行程，例如雪上摩托車選項或札幌國際滑雪場。只參加一個的話，選冬季旭山與青池行程：企鵝散步只在約 12 月下旬至 3 月中旬舉行，青池只在 2026 年 10 月 22 日至 2027 年 4 月 21 日點燈（官方網站，確認日：${OWN}）。`,
  },
  {
    q: "旭山動物園的企鵝散步是什麼時候？",
    a: `在積雪季節，約 12 月下旬至 3 月中旬，11:00 與 14:30；3 月只有 11:00。首次企鵝散步的日期由動物園在社群媒體公布，也可能因天候或積雪狀況暫停。冬季開園期間為 2026 年 11 月 11 日至 2027 年 4 月 7 日，10:30 至 15:30，12 月 30 日至 1 月 1 日休園（確認日：${OWN}）。`,
  },
  {
    q: "冬天的青池有點燈嗎？",
    a: `有。美瑛町在 2026 年 10 月 22 日至 2027 年 4 月 21 日為青池點燈，12 月 16:30、1 月 17:00、2 月 17:30、3 月 18:00 開始，到 21:00 結束。冬天池面被雪覆蓋，看到的是被燈光照亮的樹木與白雪，而不是藍色池水；天候不佳時點燈可能取消（確認日：${OWN}）。`,
  },
  {
    q: "冬天該參加一日遊還是搭火車？",
    a: "小樽（35 分鐘，¥800）以及早點出發、只去旭山動物園的話，搭火車就可以。想看動物園加青池點燈，請參加一日遊：搭 JR 與巴士要轉乘 3 次，青池在天黑後才點燈、離美瑛站很遠，而且路面結冰。",
  },
  {
    q: "札幌冬季一日遊要多久？",
    a: "大多是一整天；札幌國際滑雪場加小樽的行程標示約 10 小時，支笏湖冰濤祭則是到傍晚的半日遊。預訂前請在行程頁面確認集合時間與回程時間。",
  },
  {
    q: "下雪導致行程延誤怎麼辦？",
    a: "Klook 的北海道冬季行程頁面提醒：下雪可能讓巴士延誤，景點可能調換或縮短，晚到可能錯過企鵝散步。請先看行程頁面上的取消與天候相關條款，並保留一天備用，不要把行程排在最後一天。",
  },
  {
    q: "2027 札幌雪祭是什麼時候？",
    a: `2027 年 2 月 4 日至 11 日，在大通公園、薄野與 Tsudome 舉行（snowfes.com，確認日：${OWN}）。支笏湖冰濤祭與它重疊（2027 年 1 月 30 日至 2 月 23 日），小樽雪燈之路則是 2027 年 2 月 6 日至 13 日。`,
  },
  {
    q: "參加北海道冬季一日遊要穿什麼？",
    a: "足以抵禦遠低於零度低溫的衣物，以及鞋底防滑的靴子。動物園提醒園內坡道積雪時很滑，而青池與支笏湖都是在一天中最冷的天黑後造訪。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "冬季旭山動物園、白鬚瀑布與青池點燈一日遊",
    ctaLabel: "查看冬季旭山一日遊 →",
    url: klookFor(asahiyamaWinterBluePondTour.url, LOCALE),
    why: "冬季限定行程，一次訂好動物園、白鬚瀑布與青池點燈。動物園最晚入場時間 15:00 之後，這段路搭火車與巴士很難銜接。",
  },
  {
    label: "札幌站周邊飯店",
    ctaLabel: "查看札幌站飯店 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "札幌出發的巴士行程大多在 8:00 前於札幌站附近集合，住在走路可到的飯店，就不用在天還沒亮、路面結冰的清晨移動。",
  },
  {
    label: "北海道札幌－富良野區域周遊券（4 天）",
    ctaLabel: "查看札幌－富良野周遊券 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "只有不跟團、改搭 JR 去旭川或小樽時才需要：4 天內可搭機場、小樽與旭川方向的路線，比按區間單獨購票便宜。",
  },
  {
    label: "新千歲機場共乘接送（札幌與星野度假村）",
    ctaLabel: "查看機場接送 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "帶著冬季行李從新千歲機場直接坐到飯店門口，不用搭火車再走一段被踩實的積雪路面。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "巴士集合通知、下雪延誤，以及動物園在社群媒體公布的企鵝散步消息，都會傳到您的手機上。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function HokkaidoWinterToursZhTwPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>
            北海道冬季一日遊 2026-27：<br />札幌出發該訂哪一個冬季行程
          </h1>
          <p className={styles.heroSubtitle}>
            比較從札幌出發的 6 種一日遊：可以看企鵝在雪中散步的動物園、青池點燈、小樽、余市、滑雪與冰濤祭，並列出每個行程依賴的冬季限定日期。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "官方公布的冬季活動日期與確認日", "跟團與搭火車比較表", "不列 Klook 價格，請以所選日期為準"].map((t) => (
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
                <p className={styles.verdictStatLabel}>第一優先</p>
                <p className={styles.verdictStatValue}>旭山動物園 + 青池點燈</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>企鵝散步</p>
                <p className={styles.verdictStatValue}>12 月下旬至 3 月中旬，11:00 與 14:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>青池點燈</p>
                <p className={styles.verdictStatValue}>2026 年 10 月 22 日至 2027 年 4 月 21 日</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2027 札幌雪祭</p>
                <p className={styles.verdictStatValue}>2 月 4 日至 11 日</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              札幌出發的<strong>北海道冬季一日遊</strong>分三種：<strong>旭山動物園加美瑛青池點燈</strong>、<strong>小樽或余市</strong>，以及<strong>雪地活動行程</strong>（雪上摩托車選項或札幌國際滑雪場）。每一種都是一整天；滑雪加小樽的行程標示約 10 小時，支笏湖冰濤祭是半日遊。動物園的企鵝散步只在約 <strong>12 月下旬至 3 月中旬</strong>舉行（11:00 與 14:30），青池則在 <strong>2026 年 10 月 22 日至 2027 年 4 月 21 日</strong>點燈。如果只參加一個行程，就選冬季旭山動物園與青池一日遊。日期依動物園與美瑛町官方網站，確認日：{OWN}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                冬季動物園與青池一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                動物園 + 雪上摩托車選項 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>札幌出發的北海道冬季一日遊，哪些最值得參加？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            冬季旭山與青池行程，因為兩個重點都只有冬天才有。小樽一日遊較輕鬆，搭火車也能去（請看<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出發小樽一日遊（英文）</Link>）；雪地活動行程適合專程來玩雪的旅客。下面每一個<strong>札幌出發的北海道冬季行程</strong>都在市區集合。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "去哪裡", "時長", "相關的冬季活動日期", "適合誰"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={thStyle}>{row.tour}</td>
                      <td style={thStyle}>{row.where}</td>
                      <td style={thStyle}>{row.length}</td>
                      <td style={thStyle}>{row.season}</td>
                      <td style={thStyle}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            確認日：{OWN}。來源：
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/news.html" target="_blank" rel="noopener">旭山動物園冬季開園公告</a>、
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">美瑛町點燈公告</a>、
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">支笏湖冰濤祭</a>。行程時長與內容依 Klook 行程頁面的說明；小樽雪燈之路日期來自 otaru.gr.jp（{OTARU_LIGHTS}）。Klook 沒有公布固定價格，請以所選日期打開行程頁面查看。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              冬季動物園 + 青池點燈 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽 + 雪上樂園 →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市與小樽 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>旭山動物園</span>
          <h2 className={styles.sectionTitle}>旭山動物園的企鵝散步是什麼時候？</h2>
          <p className={styles.bodyText}>
            積雪之後，約 <strong>12 月下旬至 3 月中旬</strong>，<strong>11:00 與 14:30</strong>；3 月只有 11:00。首次企鵝散步的日期由動物園在社群媒體公布，也可能因天候暫停或改變路線。冬季開園期間為 <strong>2026 年 11 月 11 日至 2027 年 4 月 7 日</strong>，10:30 至 15:30，最晚入場時間 15:00，12 月 30 日至 1 月 1 日休園。門票成人 ¥1,000，國中生以下免費（確認日：{OWN}）。
          </p>
          <p className={styles.bodyText}>
            <strong>預訂時要注意：</strong>選 12 月下旬至 3 月中旬之間的日期，並挑 14:30 前抵達的行程。Klook 的冬季行程頁面提醒，下雪可能讓巴士延誤，晚到可能錯過企鵝散步。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>美瑛</span>
          <h2 className={styles.sectionTitle}>冬天的青池有點燈嗎？</h2>
          <p className={styles.bodyText}>
            有，<strong>2026 年 10 月 22 日至 2027 年 4 月 21 日</strong>，12 月 16:30、1 月 17:00、2 月 17:30、3 月 18:00 開始，21:00 結束。冬天池面被雪覆蓋，燈光照在白雪、落葉松與飄落的雪花上，而不是藍色池水。附近的白鬚瀑布全年從日落點燈到 21:00。天候不佳時點燈可能取消（biei-hokkaido.jp，確認日：{OWN}）。
          </p>
          <p className={styles.bodyText}>
            青池距 JR 美瑛站開車或搭道北巴士約 20 分鐘，因此若想參觀動物園後再去看青池點燈，不參加巴士一日遊很難安排。全年的富良野與美瑛行程比較請看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">富良野美瑛一日遊攻略（英文）</Link>。改搭火車的話，<Link href="/zh-tw/guides/transport/sapporo-furano-area-pass">JR 札幌-富良野區域鐵路周遊券</Link>（4 天 ¥11,000，全年販售）可搭到旭川、美瑛與富良野；機場交通請看<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo">新千歲機場到札幌</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>跟團或搭火車</span>
          <h2 className={styles.sectionTitle}>冬天該參加一日遊還是搭火車？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            小樽搭火車，青池參加一日遊。只去動物園的話，早點出發搭 JR 與巴士就能往返；再加上青池點燈，就要在天黑後轉乘 3 次，途中還要走結冰的路面。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["目的地", "搭 JR 與巴士", "轉乘", "冬季風險", "建議"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {diyRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={thStyle}>{row.trip}</td>
                      <td style={thStyle}>{row.diy}</td>
                      <td style={thStyle}>{row.changes}</td>
                      <td style={thStyle}>{row.risk}</td>
                      <td style={thStyle}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            確認日：{OWN}。來源：
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 北海道票價</a>、
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 北海道冬季路線</a>、
            <a href="https://www.biei-hokkaido.jp/ja/shirogane-blue-pond/" target="_blank" rel="noopener">美瑛青池交通</a>。以上為成人單程票價，6 至 11 歲兒童半價。小樽一整天的安排請看<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出發小樽一日遊攻略（英文）</Link>。
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-otaru. */}
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>付款前</span>
          <h2 className={styles.sectionTitle}>預訂冬季一日遊前要確認什麼？</h2>
          <p className={styles.bodyText}>
            行程頁面上的三項：<strong>天候相關條款</strong>（下雪可能讓巴士延誤或調換景點）、<strong>取消期限</strong>，以及<strong>包含內容</strong>。冬季旭山行程包含動物園門票，在動物園吃午餐則需自費。不要排在北海道的最後一天：如果因雪取消或縮短，就沒有其他日子可以改。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            雪上摩托車有包含嗎？
          </h3>
          <p className={styles.bodyText}>
            不含在價格內。旭山、青池與精靈露台行程在部分路線把雪上摩托車當作需另付費的冬季選項販售；請確認您所選日期走的是哪一條路線。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              動物園、青池與雪上摩托車選項 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌國際滑雪場 + 小樽 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅程的其他預訂"
          heading="北海道冬季一日遊之外還要訂什麼"
          intro="行程本身、集合地點附近的住宿、搭火車時的周遊券、機場交通與行動數據。Klook 價格依日期浮動，請以您的日期打開行程頁面查看。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季活動</span>
          <h2 className={styles.sectionTitle}>札幌出發的行程能去哪些冬季活動？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2 月上旬到中旬最熱鬧：札幌雪祭、支笏湖冰濤祭與小樽雪燈之路全部重疊，札幌的住宿最先訂滿。雪祭本身免費、不需要門票，所以<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">2027 札幌雪祭</Link>攻略整理的是 2027 年 2 月 4 日至 11 日前後值得預訂的行程。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["活動", "日期（官方）", "備註", "來源與確認日"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventRows.map((row) => (
                    <tr key={row.event}>
                      <td className={styles.tdProvider} style={thStyle}>{row.event}</td>
                      <td style={thStyle}>{row.dates}</td>
                      <td style={thStyle}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            確認日：{OWN}。來源：
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener">snowfes.com</a>、
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html" target="_blank" rel="noopener">旭山動物園門票</a>、
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">biei-hokkaido.jp</a>、
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">hyoutou-special.asia</a>。雪祭期間的安排請看<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              支笏湖冰濤祭半日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行程規劃</span>
          <h2 className={styles.sectionTitle}>札幌之旅能排幾個冬季一日遊？</h2>
          <p className={styles.bodyText}>
            一到兩個。住三晚的話，通常一天逛市區、一天去小樽、一天參加長途巴士行程；<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 日行程（英文）</Link>有完整安排。安排兩個住宿地點的一週行程請看<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary">北海道 7 天行程</Link>，把這些一日遊排在合適早上的五天行程請看<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季 5 天行程（英文）</Link>，2 月改去札幌的日本全國行程請看<Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            冬季一日遊適合帶小孩嗎？
          </h3>
          <p className={styles.bodyText}>
            適合，但要穿著足夠的保暖衣物：動物園國中生以下免費入園，小樽與雪上樂園行程的車程最短。旭山與青池行程時間長、天黑後才結束，較適合年紀稍大的孩子。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            要穿什麼？
          </h3>
          <p className={styles.bodyText}>
            足以抵禦遠低於零度低溫的衣物，以及鞋底防滑的靴子。動物園提醒園內坡道積雪時很滑，而青池與支笏湖都是天黑後造訪。
          </p>
        </section>

        <KlookStayAreas
          heading="參加札幌冬季一日遊住哪裡"
          intro="大部分巴士行程在札幌站或大通附近集合。房價依日期而定，所以每個區域都連到 Klook 的飯店搜尋。"
          areas={[sapporoSnowFestivalStayAreas[0], sapporoSnowFestivalStayAreas[1], sapporoSnowFestivalStayAreas[2]].map((item, i) =>
            withKlookLocale(item, LOCALE, ([
              { area: "札幌站", why: "到大通一站地鐵或走有遮蔽的路，新千歲來的快速 Airport 也停這裡。2 月的八天裡，這比任何景觀都重要，因為這個住宿區域讓您能在會場之間回到室內。" },
              { area: "薄野", why: "門外的街道就是冰雕會場：薄野會場沿站前通南 4 到南 6 條，點燈到 23:00，晚上看完冰雕後步行回飯店即可，不用趕末班地鐵。" },
              { area: "小樽站", why: "札幌訂滿時的備案，本身也是目的地：小樽搭 JR 函館本線快速 Airport 33 到 41 分鐘，同樣在 2 月舉辦小樽雪燈之路。" },
            ] as Partial<typeof item>[])[i]),
          )}
          mapPlace="sapporoStation"
        />
        <p className={styles.bodyText}>
          大通、札幌站與薄野哪一區適合您，請看<Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">札幌住宿攻略（英文）</Link>，裡面把行程集合地點與雪祭會場放在一起比較。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            集合通知、下雪延誤與企鵝散步公告都會傳到您的手機上。
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦攻略</Link>比較了其他選擇。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            動物園本身的開放時間與門票，請看<Link href="/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={redLink}>札幌出發旭山動物園一日遊</Link>（成人 ¥1,000，兒童免費）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            冬天自由行的話，<Link href="/guides/attractions/noboribetsu-bear-park-tickets" hrefLang="en" style={redLink}>登別熊牧場（英文）</Link>開放時間 9:30 至 16:30，<Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={redLink}>白色戀人公園（英文）</Link>10:00 至 17:30。搭火車的話，<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={redLink}>札幌－登別區域周遊券（英文）</Link>（事先購買 4 天 ¥10,000）可搭到新千歲機場、小樽與登別。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            滑雪的話，請看<Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={redLink}>二世谷纜車票價格</Link>、<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>Kiroro 纜車票（英文）</Link>（12 月 12 日起 1 日 ¥9,200）與<Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={redLink}>富良野滑雪場（英文）</Link>（1 日 ¥9,000，小學生以下免費）。星野 Tomamu 度假村請看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={redLink}>Tomamu 纜車票價格（英文）</Link>（線上 ¥9,200）與<Link href="/guides/attractions/tomamu-ice-village" hrefLang="en" style={redLink}>Tomamu 冰之村（英文）</Link>（12 月 20 日至 3 月 10 日，17:00 至 22:00，¥600）。想自己去富良野的話，<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={redLink}>札幌到富良野（英文）</Link>比較了巴士與 JR。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="札幌出發的冬季一日遊"
          intro="兩個旭山行程、兩個小樽行程、一個滑雪行程與冰濤祭。時長、集合與包含內容請看各行程頁面。"
          tours={[
            withKlookLocale(asahiyamaWinterBluePondTour, LOCALE, {
              title: "冬季旭山動物園、白鬚瀑布與青池點燈一日遊",
              desc: "札幌出發的冬季巴士行程，包含動物園門票與來回巴士，最後在天黑後抵達青池；動物園午餐自費",
            }),
            withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, {
              title: "札幌出發旭山動物園、美瑛青池與精靈露台一日遊",
              desc: "從札幌到旭山動物園、美瑛青池與精靈露台的一日巴士，提供多條路線，冬季可另付費加購雪上摩托車",
            }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, {
              title: "小樽、白色戀人公園與雪上樂園一日遊",
              desc: "把小樽運河與蒸汽鐘、白色戀人公園和玩雪排在同一天的北海道一日遊",
            }),
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, {
              title: "札幌出發余市與小樽步行一日遊",
              desc: "有英語隨行人員陪同的小團，搭火車與巴士：Nikka 余市蒸餾所、清酒釀酒廠與小樽運河遊船，步行約 4 公里",
            }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, {
              title: "札幌國際滑雪場滑雪或玩雪與小樽觀光",
              desc: "含札幌來回交通的 10 小時行程，分初學者與中高級等多種方案",
            }),
            withKlookLocale(lakeShikotsuIceFestivalHalfDayTour, LOCALE, {
              title: "札幌出發支笏湖冰濤祭半日遊",
              desc: "冬季限定的支笏湖冰濤祭，由導遊帶隊從札幌出發的半日行程，也是北海道這一側另一個 2 月活動",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 日行程（冬季）：雪祭、小樽與滑雪（英文）" },
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出發富良野美瑛一日遊：冬季點燈（英文）" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出發小樽一日遊（2027）（英文）" },
            { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "2027 札幌雪祭" },
            { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日遊 2026-27" },
            { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>只有冬天才有的一天</h2>
            <p className={styles.ctaBannerDesc}>
              在 12 月下旬至 3 月中旬之間挑一天，訂好動物園與青池巴士行程，再留一天備用以防下雪。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看冬季旭山一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                札幌站飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
