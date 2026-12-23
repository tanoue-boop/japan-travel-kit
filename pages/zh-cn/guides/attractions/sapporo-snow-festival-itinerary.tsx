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
// from that page; none was added for this edition. Proper nouns follow the zh-cn
// sapporo-snow-festival-tours page (大通会场、薄野会场、Tsudome 会场、小樽雪灯之路).
// The title leads with 札幌雪祭行程 so it does not compete with the tours page (札幌雪祭2027 时间).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "札幌雪祭行程" }];

const CHECKED = dateLabel("2026-12-05", LOCALE);
const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
const SUBWAY_FARE = "¥210";

type DayRow = { time: string; place: string; move: string; book: string; klook?: { label: string; url: string } };

const day1: DayRow[] = [
  {
    time: "上午",
    place: "新千岁机场 → 札幌站，把行李寄存在酒店",
    move: `JR 快速 Airport，33 分钟（特别快速）或 37 分钟，${AIRPORT_FARE}；白天每小时 6 班`,
    book: "火车不用预订。出发前要订的是送到酒店门口的机场接送",
    klook: { label: "新千岁机场接送", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
  },
  {
    time: "13:00–16:00",
    place: "白天的大通会场，从西 1 丁目走到西 11 丁目（大型雪雕在西 4、5、7、8、10 丁目，国际雪雕比赛在西 11 丁目）",
    move: `坐地铁到大通站 ${SUBWAY_FARE}，或从札幌站走过去，大部分路段在地下`,
    book: "不用，免费",
    klook: { label: "日本 eSIM", url: klookFor(klookEsim.url, LOCALE) },
  },
  {
    time: "16:30–17:30",
    place: "札幌电视塔观景台，在大通会场西 1 丁目那一端",
    move: "在会场内步行",
    book: "不用。3 楼售票处购票，成人 ¥1,200；开放到 22:00（最晚入场时间 21:50）",
  },
  {
    time: "17:30–20:00",
    place: "亮灯的大通会场（到 22:00）和晚餐",
    move: "步行",
    book: "不用",
  },
  {
    time: "20:00–22:00",
    place: "薄野会场：站前通南 4–6 条的冰雕",
    move: `坐南北线一站（${SUBWAY_FARE}）或步行几个街区`,
    book: "不用。亮灯到 23:00（2 月 11 日到 22:00）",
  },
];

const day2: DayRow[] = [
  {
    time: "上午",
    place: "札幌 → 小樽（想看雪灯之路，第 2 天要安排在 2 月 6–11 日之间）",
    move: `JR 快速 Airport 约 35 分钟，单程 ${OTARU_FARE}`,
    book: "火车不用预订，也可以改参加导览一日游",
    klook: { label: "小樽与雪上乐园一日游", url: klookFor(otaruSnowParkDayTour.url, LOCALE) },
  },
  {
    time: "11:00–16:00",
    place: "小樽运河、堺町通和午餐",
    move: "从小樽站步行",
    book: "不用",
  },
  {
    time: "傍晚",
    place: "小樽雪灯之路：小樽运河和旧手宫线（小樽艺术村、小樽 Port Square 也是会场）",
    move: "步行，运河和旧手宫线都在车站步行范围内",
    book: "不用。2027 年亮灯时间尚未公布",
  },
  {
    time: "晚上",
    place: "回札幌",
    move: `JR 约 35 分钟，${OTARU_FARE}`,
    book: "不用",
  },
];

const day3: DayRow[] = [
  {
    time: "10:00–13:00",
    place: "方案 A：Tsudome 会场，雪上滑梯和玩雪体验（开放 10:00–16:00）",
    move: "坐东丰线到荣町，再换接驳巴士或步行约 15 分钟",
    book: "入场不用预约；部分体验收费",
  },
  {
    time: "14:00–16:45",
    place: "方案 A：羊之丘展望台，克拉克博士像和雪祭资料馆",
    move: "坐东丰线到福住，再坐巴士约 10 分钟",
    book: "不用。现场购票成人 ¥1,000；最晚入场时间 16:45",
  },
  {
    time: "全天",
    place: "方案 B：去札幌手稻滑雪一天",
    move: "从札幌市区乘坐旅游团巴士",
    book: "需要。预订含装备和缆车票的行程",
    klook: { label: "手稻全包滑雪一日游", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE) },
  },
  {
    time: "晚上",
    place: "再看一次亮灯的大通，或搭飞机离开",
    move: `JR 到新千岁机场，${AIRPORT_FARE}`,
    book: "如果接着去富良野或登别，请比较区域周游券的价格",
    klook: { label: "札幌–富良野区域周游券", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
  },
];

const siteRows = [
  {
    site: "三个会场全部",
    dates: "2027 年 2 月 4 日（周四）至 11 日（周四，日本法定节假日）",
    hours: "大通、薄野随时可参观；Tsudome 10:00–16:00",
    where: "札幌市中心，Tsudome 在东区",
    entry: "免费",
  },
  {
    site: "大通会场",
    dates: "2027 年 2 月 4–11 日",
    hours: "随时可参观；亮灯到 22:00",
    where: "大通公园西 1 丁目到西 11 丁目，大通站",
    entry: "免费（西 3 丁目溜冰场收费）",
  },
  {
    site: "薄野会场",
    dates: "2027 年 2 月 4–11 日",
    hours: "随时可参观；亮灯到 23:00（最后一天 22:00）",
    where: "站前通南 4 条到南 6 条，薄野站",
    entry: "免费",
  },
  {
    site: "Tsudome 会场",
    dates: "2027 年 2 月 4–11 日",
    hours: "10:00–16:00；客流量较大时，体验项目可能提前停止接受报名",
    where: "札幌社区巨蛋 Tsudome，荣町站换接驳车或步行 15 分钟",
    entry: "免费；部分体验收费",
  },
];

const bookRows = [
  {
    when: "现在（12 月）",
    what: "雪祭期间入住的酒店",
    why: "同一座城市、固定的 8 天：大通、薄野和札幌站周边的房间没有其他替代方案。房价按日期定，把雪祭期间的房价和下一周比较，就知道雪祭期间贵了多少。",
  },
  {
    when: "大约 12 月 31 日前",
    what: "一日游（小樽、滑雪）",
    why: "2 月从北海道出发的行程可能因降雪取消，因此建议尽早预订一日游，并在还能调整时确认取消条款。",
  },
  {
    when: "出发前",
    what: "eSIM；行李多或深夜到达时再加机场接送",
    why: `火车 ${AIRPORT_FARE}、不用预订；机场接送和手机流量要提前准备。`,
  },
  {
    when: "当天",
    what: "电视塔、羊之丘、JR 车票",
    why: "全部在现场售票处或车站购买：¥1,200、¥1,000 和票价。",
  },
];

const gearRows = [
  {
    item: "防滑雪靴，或套在鞋上的防滑冰爪",
    why: "雪祭期间脚下都是压实的雪和冰",
    where: "冰爪在大通会场的雪祭官方商店、便利店和车站小卖部约 ¥1,000；官方商店免费出借手杖",
  },
  {
    item: "帽子、手套、围脖",
    why: "2 月每日最低气温平均 −6.2°C，雪雕天黑后才亮灯",
    where: "从家里带；札幌的便利店也能买到基本用品",
  },
  {
    item: "便于穿脱的分层保暖衣物",
    why: "户外每日最高气温平均 0.4°C，但地铁、地下通道和商店都有暖气",
    where: "从家里带",
  },
  {
    item: "防水外套",
    why: "平均每年 2 月降雪 116 厘米",
    where: "从家里带",
  },
  {
    item: "手机上网",
    why: "路上查地图、火车时刻和雪祭官方公告",
    where: "出发前准备好 eSIM",
  },
];

const faqItems = [
  {
    q: "2027 札幌雪祭是什么时候？",
    a: `2027 年 2 月 4 日（周四）至 11 日（周四，日本法定节假日），共 8 天。根据执行委员会第 77 届的公告和札幌观光协会的活动页面，大通、薄野、Tsudome 三个会场同期举行，免费入场。核对日期 ${CHECKED}。`,
  },
  {
    q: "札幌雪祭行程要几天？3 天够吗？",
    a: "3 天就够：第 1 天白天看大通和电视塔、晚上看亮灯的薄野；第 2 天去小樽看雪灯之路（2027 年 2 月 6–13 日）；第 3 天去 Tsudome 会场再加羊之丘，或改去滑雪。大通亮灯到 22:00、薄野到 23:00，所以市区会场一个下午加一个晚上就能看完。",
  },
  {
    q: "雪祭期间住哪里好？",
    a: "大通、薄野或札幌站周边。大通本身就是主会场；住薄野，亮灯到 23:00 的冰雕就在门口；机场往返列车在札幌站停靠，到大通只要一站地铁，大部分路段可以走地下。日期一定就预订，雪祭期间的房间是唯一没有替代方案的预订。",
  },
  {
    q: "值得顺便去小樽雪灯之路吗？",
    a: "如果有一天落在两个活动重叠的 2027 年 2 月 6–11 日，就值得。小樽从札幌坐 JR 快速 Airport 约 35 分钟、单程 ¥800，雪灯之路会点亮小樽运河和旧手宫线。2027 年的亮灯时间尚未公布。",
  },
  {
    q: "从新千岁机场怎么去雪祭会场？",
    a: "坐 JR 快速 Airport 到札幌站：最快的特别快速 33 分钟、快速 37 分钟，¥1,230，白天每小时 6 班。从札幌站到大通坐地铁一站（¥210），到薄野两站。",
  },
];

const TITLE = "札幌雪祭行程 2027：3天攻略、小樽雪灯之路";
const DESC =
  "札幌雪祭行程（2027 年 2/4–11）：大通、电视塔和薄野冰雕，小樽雪灯之路，再加 Tsudome 或滑雪的 3 天攻略。所有会场免费入场。";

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
              {["时间", "地点", "交通方式", "需要预订？", "Klook"].map((h) => (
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
          <p className={styles.eyebrow}>更新于 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            札幌雪祭行程 2027： <br />札幌和小樽 3 天攻略
          </h1>
          <p className={styles.heroSubtitle}>
            安排在雪祭期间的 3 天：白天和亮灯后的市区会场，两个活动重叠那天傍晚的小樽雪灯之路，最后一天去 Tsudome 或滑雪场。
          </p>
          <div className={styles.heroBadges}>
            {["执行委员会公布的 2027 年日期", "时间、票价和开放时间附核对日期", "什么要订、什么时候订"].map((t) => (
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
            <strong>2027 札幌雪祭</strong>于 <strong>2027 年 2 月 4 日至 11 日</strong>（共 8 天）在三个会场举行：<strong>大通</strong>（亮灯到 22:00）、<strong>薄野</strong>（亮灯到 23:00）和 <strong>Tsudome</strong>（10:00–16:00），<strong>三个会场都免费入场</strong>。这份<strong>札幌雪祭行程</strong>共 3 天：<strong>第 1 天</strong>大通、电视塔（¥1,200）和晚上的薄野冰雕；<strong>第 2 天</strong>坐 JR 35 分钟、{OTARU_FARE} 到小樽，看小樽运河和小樽雪灯之路（2027 年 2 月 6–13 日）；<strong>第 3 天</strong>Tsudome 会场和羊之丘（¥1,000），或去札幌近郊滑雪。
          </p>
          <p className={styles.bodyText}>
            酒店现在就订，一日游大约在 12 月 31 日前预订；雪祭本身不需要门票。第 2 天请安排在 2 月 6–11 日，也就是两个活动重叠的 6 天。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2/4–11 札幌酒店 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽一日游 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 1 天</span>
          <h2 className={styles.sectionTitle}>第 1 天做什么？大通、电视塔和夜晚的薄野</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            到达后坐 {AIRPORT_FARE} 的火车进札幌，下午和晚上留给两个市区会场。白天看完大通的十一个街区，亮灯时登上西 1 丁目的电视塔，再走到比大通晚一小时熄灯的薄野。
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 举办概要）</a>、{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常见问题</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">JR 北海道（快速 Airport）</a>、{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">札幌电视塔</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 2 天</span>
          <h2 className={styles.sectionTitle}>第 2 天做什么？小樽运河和小樽雪灯之路</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            小樽在札幌西边，坐 JR 快速 Airport 35 分钟、单程 {OTARU_FARE}。上午晚一点出发，逛运河和堺町通，待到傍晚，雪灯之路会点亮运河和旧手宫线。完整的步行路线请看{" "}
            <Link href="/zh-cn/guides/attractions/otaru-day-trip-from-sapporo">小樽一日游（从札幌出发）</Link>。
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp（2027 小樽雪灯之路）</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 北海道票价</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener noreferrer">JR 北海道冬季推荐路线</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>第 3 天</span>
          <h2 className={styles.sectionTitle}>第 3 天做什么？Tsudome 和羊之丘，或滑雪一天</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            方案 A 沿着地铁东丰线走：北边是有雪上滑梯的亲子会场 Tsudome，南边是羊之丘展望台和雪祭资料馆。注意羊之丘从 2027 年 4 月 1 日起因翻新休馆。方案 B 是滑雪一天；
            <Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日游</Link>比较了手稻、喜乐乐和留寿都。
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常见问题（Tsudome）</a>、{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/" target="_blank" rel="noopener noreferrer">JR 北海道周游券</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>需要买铁路周游券吗？</strong>这 3 天不需要。JR 部分是机场往返加小樽往返，票价合计 ¥4,060；4 天的札幌–富良野区域周游券在到达前购买是 ¥11,000。行程加上旭川、美瑛或富良野时，周游券才开始划算，比如{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季 5 天行程（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌出发手稻滑雪一日游 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoFuranoAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌–富良野区域周游券 →
            </KlookLink>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR 北海道铁路周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日期和会场</span>
          <h2 className={styles.sectionTitle}>2027 札幌雪祭是什么时候？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            根据执行委员会第 77 届的公告，<strong>2027 年 2 月 4 日至 11 日</strong>，共 8 天，三个会场同期举行；札幌观光协会公布的日期相同。三个会场均可免费入场，仅大通溜冰场和 Tsudome 的部分体验项目收费。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["会场", "2027 年日期", "时间／亮灯", "地点", "入场"].map((h) => (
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
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 举办概要）</a>、{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常见问题</a>、{" "}
            <a href="https://www.sapporo.travel/en/event/event-list/sapporo-snow-festival/" target="_blank" rel="noopener noreferrer">sapporo.travel</a>。
            雪祭本身和前后可以参加的行程，请看{" "}
            <Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">札幌雪祭 2027 时间、门票和跟团游</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天数</span>
          <h2 className={styles.sectionTitle}>札幌雪祭需要几天？</h2>
          <p className={styles.bodyText}>
            3 天。两个市区会场用一个下午加一个晚上，第 2 天安排小樽，第 3 天留给只在 10:00–16:00 开放的 Tsudome 或滑雪。只有 2 天就去掉第 3 天；有 4、5 天可以加上{" "}
            <Link href="/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">旭山动物园一日游</Link>或二世谷，参考{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季行程（英文）</Link>。不在雪祭期间的冬天去，
            <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 天行程（英文）</Link>把雪祭会场换成了二条市场和旭山动物园。想把雪祭放进日本全国的行程（先东京，再安排 7 天行程前往札幌和小樽，或改去金泽和京都），请看{" "}
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>雪祭期间住哪里好？</h2>
          <p className={styles.bodyText}>
            大通、薄野或札幌站周边，日期一定就预订。大通本身就是主会场；住薄野，亮灯到 23:00 的冰雕就在门口；札幌站是机场火车停靠的地方，到大通坐地铁一站，大部分路段可以走地下。各区比较请看{" "}
            <Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">札幌住宿区域指南（英文）</Link>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["什么时候", "要订什么", "原因"].map((h) => (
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
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com（2027 日期）</a>、{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">札幌电视塔</a>、{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>。酒店价格按日期变动，本页不列出。
          </p>
        </section>

        <KlookStayAreas
          heading={"雪祭期间各区酒店"}
          intro={"房价和可订客房因入住日期而异，所以每个区域都链接到 Klook 该区的酒店搜索。"}
          areas={sapporoSnowFestivalStayAreas.map((item, i) =>
            withKlookLocale(
              item,
              LOCALE,
              ([
                { area: "札幌站", why: "到大通一站地铁或走有遮挡的路，新千岁来的快速 Airport 也停这里。2 月的 8 天里，能在会场之间回到室内，比房间景观更重要。" },
                { area: "薄野", why: "门外的街道就是冰雕会场：薄野会场沿站前通南 4 到南 6 条，亮灯到 23:00，晚上看完走回酒店就行，不用赶末班地铁。" },
                { area: "小樽站", why: "札幌订满时的备选，本身也是目的地：小樽坐 JR 函馆本线快速 Airport 33 到 41 分钟，同样在 2 月举办小樽雪灯之路。" },
              ] as Partial<typeof item>[])[i],
            ),
          )}
          mapPlace="odori"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>小樽</span>
          <h2 className={styles.sectionTitle}>值得顺便去小樽雪灯之路吗？</h2>
          <p className={styles.bodyText}>
            如果行程有一天落在两个活动重叠的 <strong>2027 年 2 月 6–11 日</strong>，就值得。根据小樽观光协会的公告，小樽雪灯之路于 2027 年 2 月 6–13 日举行，点亮小樽运河和旧手宫线，小樽 Port Square 还有大型滑梯和汤类美食展。从札幌坐 JR 35 分钟、{OTARU_FARE}。2027 年的亮灯时间尚未公布。
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp</a>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>到达</span>
          <h2 className={styles.sectionTitle}>从新千岁机场怎么去？</h2>
          <p className={styles.bodyText}>
            坐 JR 快速 Airport 到札幌站：最快的特别快速 <strong>33 分钟</strong>、快速 37 分钟，<strong>{AIRPORT_FARE}</strong>，9:00–16:00 每小时 6 班。4 号车厢的指定席合计 ¥2,230。从札幌站到大通坐地铁一站（{SUBWAY_FARE}）。带滑雪板或深夜到达时，可以改订送到酒店门口的车。机场巴士和出租车的比较请看{" "}
            <Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo">新千岁机场到札幌</Link>。
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">jrhokkaido.co.jp/airport</a>、{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 北海道票价</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              新千岁机场接送 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>穿着</span>
          <h2 className={styles.sectionTitle}>去雪祭要穿什么？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            先防滑，再保暖。根据日本气象厅 1991–2020 年气候平均值，札幌 2 月每日最高气温平均 0.4°C、最低 −6.2°C，道路上覆盖着压实的积雪和冰层。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["物品", "原因", "在哪里买"].map((h) => (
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
            核对日期：{CHECKED}。官方来源：{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com 常见问题（防滑冰爪、手杖出借）</a>、{" "}
            <a href="https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412" target="_blank" rel="noopener noreferrer">日本气象厅札幌平年值</a>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading={"雪祭期间的一日游"}
          intro={"适合安排在第 2 天或第 3 天的札幌出发导览行程。价格按日期变动，请打开商品页面，选择出行日期后确认。"}
          tours={[
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "小樽、白色恋人公园与雪上乐园一日游", desc: "结合小樽运河、蒸汽时钟、白色恋人公园和玩雪的北海道一日游" }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, { title: "札幌手稻全包滑雪／单板一日游", desc: "从札幌出发、什么都不用带的手稻一日游：接送、缆车票、双板或单板、滑雪靴和滑雪服一次订好，适合初学者" }),
            withKlookLocale(sapporoJozankeiBuddhaDayTour, LOCALE, { title: "札幌、定山溪与头大佛一日游", desc: "结合定山溪峡谷、安藤忠雄设计的头大佛殿、白色恋人公园和啤酒博物馆的全天导览，适合安排在雪祭会场以外的一天" }),
          ]}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭（2027）：2/4–11 三会场免费，该订什么" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（2027）：冬季、小樽、旭山（英文）" },
            { href: "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo", title: "小樽一日游（从札幌出发）2027：JR 35 分钟 ¥800" },
            { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "北海道冬季 5 天行程（2026-27）：两条路线和费用（英文）" },
            { href: "/guides/attractions/where-to-stay-in-sapporo", title: "札幌住哪里：大通、札幌站、薄野比较（英文）" },
            { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日游 2026-27：手稻 40 分钟、喜乐乐、留寿都" },
            { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日游 2026-27：札幌出发旭山动物园、美瑛青池、小樽怎么选" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2027 年 2 月 4–11 日的 3 天</h2>
            <p className={styles.ctaBannerDesc}>
              雪祭免费。现在要订的是雪祭期间的房间和一日游。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看札幌酒店 →
              </KlookLink>
              <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看小樽一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
