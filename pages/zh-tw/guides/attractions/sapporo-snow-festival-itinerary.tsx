import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  sapporoJozankeiBuddhaDayTour,
  teineAllInclusiveSkiDayTrip,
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

// Mirrors the English guide (pages/guides/attractions/sapporo-snow-festival-itinerary.tsx) as of
// 18 December 2026, section for section (task jtk-20261218-TR02). Every figure, date and source comes
// from that page; none was added for this edition. Proper nouns follow the zh-tw
// sapporo-snow-festival-tours page (大通會場、薄野會場、Tsudome 會場、小樽雪燈之路).
// The title leads with 札幌雪祭行程 so it does not compete with the tours page (札幌雪祭2027 日期).

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "札幌雪祭行程" }];

const CHECKED = dateLabel("2026-12-05", LOCALE);
const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
const SUBWAY_FARE = "¥210";

type DayRow = { time: string; place: string; move: string; book: string; klook?: { label: string; url: string } };

const day1: DayRow[] = [
  {
    time: "上午",
    place: "新千歲機場 → 札幌站，把行李寄放在飯店",
    move: `JR 快速 Airport，33 分鐘（特別快速）或 37 分鐘，${AIRPORT_FARE}；白天每小時 6 班`,
    book: "一般車票無須預訂。出發前要預約的是送到飯店門口的機場接送",
    klook: { label: "新千歲機場接送", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
  },
  {
    time: "13:00–16:00",
    place: "白天的大通會場，從西 1 丁目走到西 11 丁目（大型雪雕在西 4、5、7、8、10 丁目，國際雪雕比賽在西 11 丁目）",
    move: `搭地鐵到大通站 ${SUBWAY_FARE}，或從札幌站走過去，大部分路段在地下`,
    book: "不用，免費",
    klook: { label: "日本 eSIM", url: klookFor(klookEsim.url, LOCALE) },
  },
  {
    time: "16:30–17:30",
    place: "札幌電視塔展望台，位於大通會場西 1 丁目那一端",
    move: "在會場內步行",
    book: "不用。3 樓售票櫃檯購票，成人 ¥1,200；開放到 22:00（最後入場時間 21:50）",
  },
  {
    time: "17:30–20:00",
    place: "點燈的大通會場（到 22:00）與晚餐",
    move: "步行",
    book: "不用",
  },
  {
    time: "20:00–22:00",
    place: "薄野會場：站前通南 4–6 條的冰雕",
    move: `搭南北線一站（${SUBWAY_FARE}）或步行幾個街區`,
    book: "不用。點燈到 23:00（2 月 11 日到 22:00）",
  },
];

const day2: DayRow[] = [
  {
    time: "上午",
    place: "札幌 → 小樽（想看雪燈之路，第 2 天要排在 2 月 6–11 日之間）",
    move: `JR 快速 Airport 約 35 分鐘，單程 ${OTARU_FARE}`,
    book: "火車不用預訂，也可以改參加導覽一日遊",
    klook: { label: "小樽與雪上樂園一日遊", url: klookFor(otaruSnowParkDayTour.url, LOCALE) },
  },
  {
    time: "11:00–16:00",
    place: "小樽運河、堺町通與午餐",
    move: "從小樽站步行",
    book: "不用",
  },
  {
    time: "傍晚",
    place: "小樽雪燈之路：小樽運河與舊手宮線（小樽藝術村、小樽 Port Square 也是會場）",
    move: "步行，運河和舊手宮線都在車站步行範圍內",
    book: "不用。2027 年點燈時間尚未公布",
  },
  {
    time: "晚上",
    place: "回札幌",
    move: `JR 約 35 分鐘，${OTARU_FARE}`,
    book: "不用",
  },
];

const day3: DayRow[] = [
  {
    time: "10:00–13:00",
    place: "方案 A：Tsudome 會場，雪地滑梯與玩雪體驗（開放 10:00–16:00）",
    move: "搭東豐線到榮町，再轉接駁巴士或步行約 15 分鐘",
    book: "入場不用預約；部分體驗收費",
  },
  {
    time: "14:00–16:45",
    place: "方案 A：羊之丘展望台，克拉克博士像與雪祭資料館",
    move: "搭東豐線到福住，再搭巴士約 10 分鐘",
    book: "不用。現場購票成人 ¥1,000；最後入場 16:45",
  },
  {
    time: "一整天",
    place: "方案 B：到札幌手稻滑雪一天",
    move: "從札幌市區搭行程巴士",
    book: "需要。預約含裝備與纜車票的行程",
    klook: { label: "手稻滑雪一日遊全套方案", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE) },
  },
  {
    time: "晚上",
    place: "再看一次點燈的大通，或搭機離開",
    move: `JR 到新千歲機場，${AIRPORT_FARE}`,
    book: "若接著去富良野或登別，請比較區域周遊券的價格",
    klook: { label: "札幌–富良野區域周遊券", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
  },
];

const siteRows = [
  {
    site: "三個會場全部",
    dates: "2027 年 2 月 4 日（四）至 11 日（四，國定假日）",
    hours: "大通、薄野隨時可參觀；Tsudome 10:00–16:00",
    where: "札幌市中心，Tsudome 在東區",
    entry: "免費",
  },
  {
    site: "大通會場",
    dates: "2027 年 2 月 4–11 日",
    hours: "隨時可參觀；點燈到 22:00",
    where: "大通公園西 1 丁目到西 11 丁目，大通站",
    entry: "免費（西 3 丁目溜冰場收費）",
  },
  {
    site: "薄野會場",
    dates: "2027 年 2 月 4–11 日",
    hours: "隨時可參觀；點燈到 23:00（最後一天 22:00）",
    where: "站前通南 4 條到南 6 條，薄野站",
    entry: "免費",
  },
  {
    site: "Tsudome 會場",
    dates: "2027 年 2 月 4–11 日",
    hours: "10:00–16:00；人多時體驗項目可能提前停止受理",
    where: "札幌社區巨蛋 Tsudome，榮町站轉接駁車或步行 15 分鐘",
    entry: "免費；部分體驗收費",
  },
];

const bookRows = [
  {
    when: "現在（12 月）",
    what: "雪祭期間住宿的飯店",
    why: "雪祭集中在同一座城市、舉辦期間固定為 8 天：大通、薄野與札幌站周邊的房間沒有其他替代方案。房價依日期而定，把雪祭期間的房價和下一週比較，就知道雪祭期間貴了多少。",
  },
  {
    when: "大約 12 月 31 日前",
    what: "一日遊（小樽、滑雪）",
    why: "2 月從北海道出發的行程可能因降雪取消，因此請儘早預約行程，並在還能調整時確認取消條款。",
  },
  {
    when: "出發前",
    what: "eSIM；行李多或深夜抵達時再加機場接送",
    why: `火車 ${AIRPORT_FARE}、不用預訂；機場接送和行動數據則要事先準備。`,
  },
  {
    when: "當天",
    what: "電視塔、羊之丘、JR 車票",
    why: "全部在現場售票櫃檯或車站購買：¥1,200、¥1,000 和車資。",
  },
];

const gearRows = [
  {
    item: "防滑雪靴，或套在鞋上的防滑冰爪",
    why: "雪祭期間腳下都是壓實的雪和冰",
    where: "冰爪在大通會場的雪祭官方商店、便利商店和車站販賣部約 ¥1,000；官方商店免費出借手杖",
  },
  {
    item: "帽子、手套、圍脖",
    why: "2 月每日最低氣溫平均 −6.2°C，雪雕天黑後才點燈",
    where: "從家裡帶；札幌的便利商店也買得到基本用品",
  },
  {
    item: "可以脫的多層衣物",
    why: "戶外每日最高氣溫平均 0.4°C，但地鐵、地下通道和商店都有暖氣",
    where: "從家裡帶",
  },
  {
    item: "防水外套",
    why: "平均每年 2 月降雪 116 公分",
    where: "從家裡帶",
  },
  {
    item: "手機上網",
    why: "移動中查地圖、火車時刻和雪祭官方公告",
    where: "出發前準備好 eSIM",
  },
];

const faqItems = [
  {
    q: "2027 札幌雪祭是什麼時候？",
    a: `2027 年 2 月 4 日（四）至 11 日（四，國定假日），共 8 天，依執行委員會第 77 屆的公告與札幌觀光協會的活動頁面，活動於大通、薄野、Tsudome 三個會場同期舉行，免費入場。查核日期 ${CHECKED}。`,
  },
  {
    q: "札幌雪祭行程要排幾天？3 天夠嗎？",
    a: "3 天就夠：第 1 天白天看大通和電視塔、晚上看點燈的薄野；第 2 天去小樽看雪燈之路（2027 年 2 月 6–13 日）；第 3 天去 Tsudome 會場再加羊之丘，或改去滑雪。大通點燈到 22:00、薄野到 23:00，所以市區會場一個下午加一個晚上就能看完。",
  },
  {
    q: "雪祭期間住哪裡好？",
    a: "大通、薄野或札幌站周邊。大通本身就是主會場；住薄野，點燈到 23:00 的冰雕就在門口；往返機場的 JR 列車停靠札幌站，到大通只要一站地鐵，大部分路段可走地下。日期一確定就預訂，雪祭期間的房間是唯一沒有替代方案的預訂。",
  },
  {
    q: "值得順便去小樽雪燈之路嗎？",
    a: "如果有一天落在兩個活動重疊的 2027 年 2 月 6–11 日，就值得。小樽從札幌搭 JR 快速 Airport 約 35 分鐘、單程 ¥800，雪燈之路會點亮小樽運河與舊手宮線。2027 年的點燈時間尚未公布。",
  },
  {
    q: "從新千歲機場怎麼到雪祭會場？",
    a: "搭 JR 快速 Airport 到札幌站：最快的特別快速 33 分鐘、快速 37 分鐘，¥1,230，白天每小時 6 班。從札幌站到大通搭地鐵一站（¥210），到薄野兩站。",
  },
];

const TITLE = "札幌雪祭行程 2027：3天攻略、小樽雪燈之路";
const DESC =
  "札幌雪祭行程（2027 年 2/4–11）：大通、電視塔與薄野冰雕，小樽雪燈之路，再加 Tsudome 或滑雪的 3 天攻略。全會場免費入場。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function DayTable({ rows }: { rows: DayRow[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["時間", "地點", "交通方式", "需要預訂？", "Klook"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
                <td style={{ fontSize: "0.86rem" }}>
                  {row.klook ? (
                    <KlookLink href={row.klook.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                      {row.klook.label} →
                    </KlookLink>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const sourceNote = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function SapporoSnowFestivalItineraryPage({ updated }: { updated: PageUpdated }) {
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
            札幌雪祭行程 2027： <br />札幌與小樽 3 天攻略
          </h1>
          <p className={styles.heroSubtitle}>
            排在雪祭期間的 3 天：白天和點燈後的市區會場，兩個活動重疊那晚的小樽雪燈之路，最後一天去 Tsudome 或滑雪場。
          </p>
          <div className={styles.heroBadges}>
            {["執行委員會公布的 2027 年日期", "時間、車資與開放時間附查核日期", "什麼要訂、何時訂"].map((t) => (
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
            <strong>2027 札幌雪祭</strong>於 <strong>2027 年 2 月 4 日至 11 日</strong>（共 8 天）在三個會場舉行：<strong>大通</strong>（點燈到 22:00）、<strong>薄野</strong>（點燈到 23:00）和 <strong>Tsudome</strong>（10:00–16:00），<strong>三個會場都免費入場</strong>。這份<strong>札幌雪祭行程</strong>共 3 天：<strong>第 1 天</strong>大通、電視塔（¥1,200）與晚上的薄野冰雕；<strong>第 2 天</strong>搭 JR 35 分鐘、{OTARU_FARE} 到小樽，看小樽運河與小樽雪燈之路（2027 年 2 月 6–13 日）；<strong>第 3 天</strong>Tsudome 會場與羊之丘（¥1,000），或到札幌近郊滑雪。
          </p>
          <p className={styles.bodyText}>
            飯店現在就訂，一日遊大約在 12 月 31 日前預約；雪祭本身不需要門票。第 2 天請排在 2 月 6–11 日，也就是兩個活動重疊的 6 天。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2/4–11 札幌飯店 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 1 天</span>
          <h2 className={styles.sectionTitle}>第 1 天做什麼？大通、電視塔與夜晚的薄野</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            抵達後搭 {AIRPORT_FARE} 的火車進札幌，下午和晚上留給兩個市區會場。白天看完大通的十一個街區，點燈時登上西 1 丁目的電視塔，再走到比大通晚一小時熄燈的薄野。
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 舉辦概要）</a>、{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常見問題</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">JR 北海道（快速 Airport）</a>、{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">札幌電視塔</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 2 天</span>
          <h2 className={styles.sectionTitle}>第 2 天做什麼？小樽運河與小樽雪燈之路</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            小樽在札幌西邊，搭 JR 快速 Airport 35 分鐘、單程 {OTARU_FARE}。上午晚一點出發，逛運河和堺町通，待到傍晚，雪燈之路會點亮運河與舊手宮線。完整的步行路線請看{" "}
            <Link href="/zh-tw/guides/attractions/otaru-day-trip-from-sapporo">小樽一日遊（札幌出發）</Link>。
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp（2027 小樽雪燈之路）</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 北海道車資</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener noreferrer">JR 北海道冬季推薦路線</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 3 天</span>
          <h2 className={styles.sectionTitle}>第 3 天做什麼？Tsudome 與羊之丘，或滑雪一天</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            方案 A 沿著地鐵東豐線移動：北端是有雪地滑梯的親子會場 Tsudome，南端是羊之丘展望台和雪祭資料館。請注意羊之丘從 2027 年 4 月 1 日起因整修休館。方案 B 是滑雪一天；
            <Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日遊</Link>比較了手稻、喜樂樂與留壽都。
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常見問題（Tsudome）</a>、{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/" target="_blank" rel="noopener noreferrer">JR 北海道周遊券</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>需要買鐵路周遊券嗎？</strong>這 3 天不需要。JR 的部分是機場來回加小樽來回，車資合計 ¥4,060；4 天的札幌–富良野區域周遊券在抵達前購買是 ¥11,000。行程加上旭川、美瑛或富良野時，周遊券才開始划算，例如{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季 5 天行程（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌出發手稻滑雪一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoFuranoAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌–富良野區域周遊券 →
            </KlookLink>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR 北海道鐵路周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日期與會場</span>
          <h2 className={styles.sectionTitle}>2027 札幌雪祭是什麼時候？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            依執行委員會第 77 屆的公告，<strong>2027 年 2 月 4 日至 11 日</strong>，共 8 天，活動於三個會場同期舉行；札幌觀光協會公布的日期相同。三個會場皆免費入場，但大通溜冰場與 Tsudome 的部分體驗須另外付費。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["會場", "2027 年日期", "時間／點燈", "地點", "入場"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {siteRows.map((row) => (
                    <tr key={row.site}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.site}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.entry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 舉辦概要）</a>、{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常見問題</a>、{" "}
            <a href="https://www.sapporo.travel/en/event/event-list/sapporo-snow-festival/" target="_blank" rel="noopener noreferrer">sapporo.travel</a>。
            雪祭本身與前後可參加的行程，請看{" "}
            <Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭 2027 日期、門票與旅行團</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天數</span>
          <h2 className={styles.sectionTitle}>札幌雪祭需要幾天？</h2>
          <p className={styles.bodyText}>
            3 天。兩個市區會場用一個下午加一個晚上，小樽占第 2 天，第 3 天給只在 10:00–16:00 開放的 Tsudome 或滑雪。若只有 2 天，就省略第 3 天的行程；有 4、5 天可加上{" "}
            <Link href="/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">旭山動物園一日遊</Link>或二世谷，參考{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季行程（英文）</Link>。不在雪祭期間的冬天前往，
            <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 天行程（英文）</Link>把雪祭會場換成二條市場和旭山動物園。若要把雪祭排進日本全國的行程（先東京，再用 7 天走到札幌和小樽，或改去金澤和京都），請看{" "}
            <Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季自由行</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>雪祭期間住哪裡好？</h2>
          <p className={styles.bodyText}>
            大通、薄野或札幌站周邊，日期一確定就預訂。大通本身就是主會場；住薄野，點燈到 23:00 的冰雕就在門口；札幌站是機場火車停靠的地方，到大通搭地鐵一站，大部分路段可走地下。各區比較請看{" "}
            <Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">札幌住宿區域指南（英文）</Link>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["何時", "要訂什麼", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 日期）</a>、{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">札幌電視塔</a>、{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>。飯店價格依日期變動，本頁不列出。
          </p>
        </section>

        <KlookStayAreas
          heading={"雪祭期間各區飯店"}
          intro={"房價與空房依日期而定，所以每個區域都連到 Klook 該區的飯店搜尋。"}
          areas={sapporoSnowFestivalStayAreas.map((item, i) =>
            withKlookLocale(
              item,
              LOCALE,
              ([
                { area: "札幌站", why: "到大通一站地鐵或走有遮蔽的路，新千歲來的快速 Airport 也停這裡。2 月的 8 天裡，能在會場之間回到室內，比房間景觀更重要。" },
                { area: "薄野", why: "門外的街道就是冰雕會場：薄野會場沿站前通南 4 到南 6 條，點燈到 23:00，晚上看完走回飯店即可，不用趕末班地鐵。" },
                { area: "小樽站", why: "札幌訂滿時的備案，本身也是目的地：小樽搭 JR 函館本線快速 Airport 33 到 41 分鐘，同樣在 2 月舉辦小樽雪燈之路。" },
              ] as Partial<typeof item>[])[i],
            ),
          )}
          mapPlace="odori"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>小樽</span>
          <h2 className={styles.sectionTitle}>值得順便去小樽雪燈之路嗎？</h2>
          <p className={styles.bodyText}>
            如果旅程有一天落在兩個活動重疊的 <strong>2027 年 2 月 6–11 日</strong>，就值得。依小樽觀光協會的公告，小樽雪燈之路於 2027 年 2 月 6–13 日舉行，點亮小樽運河與舊手宮線，小樽 Port Square 還有大型滑梯和湯品美食活動。從札幌搭 JR 35 分鐘、{OTARU_FARE}。2027 年的點燈時間尚未公布。
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp</a>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵達</span>
          <h2 className={styles.sectionTitle}>從新千歲機場怎麼去？</h2>
          <p className={styles.bodyText}>
            搭 JR 快速 Airport 到札幌站：最快的特別快速 <strong>33 分鐘</strong>、快速 37 分鐘，<strong>{AIRPORT_FARE}</strong>，9:00–16:00 每小時 6 班。4 號車廂的指定席合計 ¥2,230。從札幌站到大通搭地鐵一站（{SUBWAY_FARE}）。帶滑雪板或深夜抵達時，可改預約送到飯店門口的車。機場巴士與計程車的比較請看{" "}
            <Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo">新千歲機場到札幌</Link>。
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">jrhokkaido.co.jp/airport</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 北海道車資</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              新千歲機場接送 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>穿著</span>
          <h2 className={styles.sectionTitle}>去雪祭要穿什麼？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            先防滑，再保暖。依日本氣象廳 1991–2020 年平年值，札幌 2 月每日最高氣溫平均 0.4°C、最低 −6.2°C，街道上是壓實的雪和冰。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["物品", "原因", "哪裡買"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gearRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            查核日期：{CHECKED}。官方來源：{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常見問題（防滑冰爪、手杖出借）</a>、{" "}
            <a href="https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412" target="_blank" rel="noopener noreferrer">日本氣象廳札幌平年值</a>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading={"雪祭期間的一日遊"}
          intro={"適合排在第 2 天或第 3 天的札幌出發導覽行程。價格依日期變動，請依出發日期打開商品頁確認。"}
          tours={[
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "小樽、白色戀人公園與雪上樂園一日遊", desc: "結合小樽運河、蒸汽時鐘、白色戀人公園和玩雪的北海道一日遊" }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, { title: "札幌手稻滑雪／單板一日遊全套方案", desc: "從札幌出發、不必帶裝備的手稻一日遊：接送、纜車票、雙板或單板、雪靴與滑雪服一次預約，商品標示適合初學者" }),
            withKlookLocale(sapporoJozankeiBuddhaDayTour, LOCALE, { title: "札幌、定山溪與頭大佛一日遊", desc: "結合定山溪峽谷、安藤忠雄頭大佛、白色戀人公園和啤酒博物館的全日導覽，適合當作雪祭會場以外的札幌一日行程" }),
          ]}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期 2/4–11、交通、旅行團" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（2027）：冬季、小樽、旭山（英文）" },
            { href: "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo", title: "小樽一日遊（札幌出發）2027：JR 35 分鐘 ¥800" },
            { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "北海道冬季 5 天行程（2026-27）：兩條路線與費用（英文）" },
            { href: "/guides/attractions/where-to-stay-in-sapporo", title: "札幌住哪裡：大通、札幌站、薄野比較（英文）" },
            { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日遊 2026-27：手稻 40 分鐘、喜樂樂、留壽都" },
            { href: "/zh-tw/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日遊 2026-27：札幌出發旭山動物園、美瑛青池、小樽行程比較" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2027 年 2 月 4–11 日的 3 天</h2>
            <p className={styles.ctaBannerDesc}>
              雪祭免費。現在要訂的是雪祭期間的房間和一日遊。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看札幌飯店 →
              </KlookLink>
              <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看小樽一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
