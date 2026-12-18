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

// Simplified Chinese edition of /guides/attractions/hokkaido-winter-tours, as of 2026-12-10 (task
// jtk-20261209-TR03). Same sections, three tables, FAQ (8), trip prep, stay areas, tour picks and
// Klook CTAs as the English page, in the same order. Every date, fare, time and source is the English
// page's; nothing added. Place names follow the site's zh-cn sapporo-snow-festival-tours and
// hokkaido-7-day-itinerary (旭山动物园, 美瑛青池, 精灵露台, 支笏湖冰涛节, 小樽雪灯之路, 新千岁机场).
// Title term: 北海道冬季一日游 with 札幌出发 (livejapan.com/zh-cn "从札幌出发的观光巴士之旅",
// Asahikawa winter_tours listings; visit-hokkaido.jp/cn winter plans).
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hokkaido-winter-tours";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "北海道冬季一日游" }];

const OWN = dateLabel("2026-11-16", LOCALE);
const OTARU_LIGHTS = dateLabel("2026-11-06", LOCALE);

const TITLE = "北海道冬季一日游 2026-27：札幌出发旭山动物园、美瑛青池、小樽怎么选";
const DESC =
  "北海道冬季一日游比较：札幌出发去旭山动物园看企鹅散步、美瑛青池亮灯，或小樽、滑雪。附 2027 年冬季活动日期，以及跟团与坐 JR 的比较。";

type TourRow = { tour: string; where: string; length: string; season: string; who: string };

const tourRows: TourRow[] = [
  {
    tour: "拿不定主意就选这个：冬季旭山动物园 + 白须瀑布 + 青池亮灯",
    where: "旭川、美瑛（白金）",
    length: "一整天，天黑后回到札幌（以产品页面为准）",
    season: "动物园冬季开园 2026 年 11 月 11 日至 2027 年 4 月 7 日；企鹅散步 12 月下旬至 3 月中旬；青池亮灯 2026 年 10 月 22 日至 2027 年 4 月 21 日",
    who: "第一次冬天去北海道的游客；想一次订到企鹅散步与亮灯青池的人",
  },
  {
    tour: "旭山动物园、美瑛青池、精灵露台（可加购雪地摩托）",
    where: "旭川、美瑛、富良野（精灵露台）",
    length: "一整天；提供多条路线",
    season: "动物园与青池日期同上；雪地摩托是需另付费的冬季选项",
    who: "想在动物园行程中加入雪地活动的游客",
  },
  {
    tour: "小樽、白色恋人公园与雪上乐园",
    where: "小樽与札幌西侧",
    length: "一天",
    season: "积雪季节；小樽雪灯之路 2027 年 2 月 6 日至 13 日",
    who: "亲子游、在札幌的第一天；车程最短",
  },
  {
    tour: "余市与小樽步行游",
    where: "Nikka 余市蒸馏所、清酒酿酒厂、小樽运河",
    length: "全天乘坐火车和巴士，步行约 4 公里",
    season: "全年开展；冬天要走雪地",
    who: "喜欢威士忌的人；有英语服务人员陪同的小团",
  },
  {
    tour: "札幌国际滑雪场滑雪或玩雪 + 小樽",
    where: "札幌国际滑雪场与小樽",
    length: "约 10 小时",
    season: "滑雪季",
    who: "初级到高级、回程也想顺路去小樽的滑雪者",
  },
  {
    tour: "支笏湖冰涛节半日游",
    where: "千岁市支笏湖",
    length: "半天，到傍晚",
    season: "冰涛节 2027 年 1 月 30 日至 2 月 23 日，亮灯 16:30 至 20:00",
    who: "2 月在札幌、下午有空的人",
  },
];

const diyRows = [
  {
    trip: "旭山动物园",
    diy: "乘 JR 特急 Lilac 或 Kamui 到旭川 1 小时 25 分，单程 ¥5,440（全车指定席），再坐巴士 40 分钟",
    changes: "换乘 1 次（火车 → 巴士）",
    risk: "最晚入场时间 15:00；雪天列车延误会进一步缩短本就有限的动物园游览时间",
    verdict: "早点出发的话，只去动物园坐火车就可以",
  },
  {
    trip: "旭山动物园 + 青池亮灯",
    diy: "同上，再回到旭川乘普通列车到美瑛（¥680），接着坐道北巴士约 20 分钟到青池",
    changes: "换乘 3 次",
    risk: "青池在天黑后才亮灯，离美瑛站很远；回程巴士班次少，路面结冰",
    verdict: "参加一日游",
  },
  {
    trip: "小樽",
    diy: "JR 快速 Airport 35 分钟，单程 ¥800；自由席车厢用 IC 卡就能乘坐",
    changes: "无需换乘",
    risk: "低；运河从小樽站步行可达",
    verdict: "不打算去雪上乐园的话，坐火车去",
  },
  {
    trip: "支笏湖冰涛节",
    diy: "季节限定接驳巴士，或经千岁的公共巴士",
    changes: "视巴士而定",
    risk: "会场亮灯到 20:00；返程需在天黑后经过山路",
    verdict: "一日游或接驳巴士座位",
  },
];

const eventRows = [
  {
    event: "2027 札幌雪祭",
    dates: "2027 年 2 月 4 日至 11 日（大通、薄野、Tsudome）",
    note: "免费；请先订札幌住宿",
    source: `snowfes.com，${OWN}`,
  },
  {
    event: "旭山动物园企鹅散步",
    dates: "约 12 月下旬至 3 月中旬，11:00 与 14:30（3 月只有 11:00）",
    note: "有积雪才举行；开始日期在动物园社交媒体公布；可能因天气暂停",
    source: `city.asahikawa.hokkaido.jp，${OWN}`,
  },
  {
    event: "旭山动物园冬季开园",
    dates: "2026 年 11 月 11 日至 2027 年 4 月 7 日，10:30 至 15:30，最晚入场时间 15:00；12 月 30 日至 1 月 1 日休园",
    note: "成人 ¥1,000；初中生及以下免费",
    source: `city.asahikawa.hokkaido.jp，${OWN}`,
  },
  {
    event: "美瑛青池亮灯",
    dates: "2026 年 10 月 22 日至 2027 年 4 月 21 日；16:30（12 月）、17:00（1 月）、17:30（2 月）、18:00（3 月）开始，到 21:00",
    note: "冬天池面被雪覆盖；天气不好可能取消",
    source: `biei-hokkaido.jp，${OWN}`,
  },
  {
    event: "千岁支笏湖冰涛节",
    dates: "2027 年 1 月 30 日至 2 月 23 日，10:00 至 20:00，亮灯 16:30 至 20:00",
    note: "平日 ¥1,000，周末与节假日 ¥3,000（初中生及以上）",
    source: `hyoutou-special.asia，${OWN}`,
  },
  {
    event: "小樽雪灯之路",
    dates: "2027 年 2 月 6 日至 13 日",
    note: "傍晚沿运河点起烛光",
    source: `otaru.gr.jp，${OTARU_LIGHTS}`,
  },
];

const faqItems = [
  {
    q: "札幌出发的北海道冬季一日游，哪些最值得参加？",
    a: `分三类：旭山动物园加美瑛青池亮灯、小樽（搭配雪上乐园或余市蒸馏所），以及雪地活动行程，例如雪地摩托选项或札幌国际滑雪场。只参加一个的话，选冬季旭山与青池行程：企鹅散步只在约 12 月下旬至 3 月中旬举行，青池只在 2026 年 10 月 22 日至 2027 年 4 月 21 日亮灯（官方网站，核实日期：${OWN}）。`,
  },
  {
    q: "旭山动物园的企鹅散步是什么时候？",
    a: `在积雪季节，约 12 月下旬至 3 月中旬，11:00 与 14:30；3 月只有 11:00。首次企鹅散步的日期由动物园在社交媒体公布，也可能因天气或积雪情况暂停。冬季开园期间为 2026 年 11 月 11 日至 2027 年 4 月 7 日，10:30 至 15:30，12 月 30 日至 1 月 1 日休园（核实日期：${OWN}）。`,
  },
  {
    q: "冬天的青池有亮灯吗？",
    a: `有。美瑛町在 2026 年 10 月 22 日至 2027 年 4 月 21 日为青池亮灯，12 月 16:30、1 月 17:00、2 月 17:30、3 月 18:00 开始，到 21:00 结束。冬天池面被雪覆盖，看到的是被灯光照亮的树木与白雪，而不是蓝色池水；天气不好时亮灯可能取消（核实日期：${OWN}）。`,
  },
  {
    q: "冬天参加一日游还是坐火车？",
    a: "小樽（35 分钟，¥800）以及早点出发、只去旭山动物园的话，坐火车就可以。想看动物园加青池亮灯，请参加一日游：坐 JR 和巴士要换乘 3 次，青池在天黑后才亮灯、离美瑛站很远，而且路面结冰。",
  },
  {
    q: "札幌冬季一日游要多久？",
    a: "大多是一整天；札幌国际滑雪场加小樽的行程标示约 10 小时，支笏湖冰涛节则是到傍晚的半日游。预订前请在产品页面确认接送时间与返回时间。",
  },
  {
    q: "下雪导致行程延误怎么办？",
    a: "Klook 的北海道冬季产品页面提醒：下雪可能让巴士延误，景点可能调换或缩短，晚到可能错过企鹅散步。请先看产品页面上的取消与恶劣天气相关条款，并留出一天备用，不要把行程排在最后一天。",
  },
  {
    q: "2027 札幌雪祭是什么时候？",
    a: `2027 年 2 月 4 日至 11 日，在大通公园、薄野与 Tsudome 举行（snowfes.com，核实日期：${OWN}）。支笏湖冰涛节与它重叠（2027 年 1 月 30 日至 2 月 23 日），小樽雪灯之路则是 2027 年 2 月 6 日至 13 日。`,
  },
  {
    q: "参加北海道冬季一日游穿什么？",
    a: "能应对远低于零度的衣服，以及鞋底防滑的靴子。动物园提醒园内坡道积雪时很滑，而青池与支笏湖都是在一天中最冷的天黑后游览。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "冬季旭山动物园、白须瀑布与青池亮灯一日游",
    ctaLabel: "查看冬季旭山一日游 →",
    url: klookFor(asahiyamaWinterBluePondTour.url, LOCALE),
    why: "冬季限定产品，一次订好动物园、白须瀑布与青池夜间点灯。动物园最晚入场时间 15:00 之后，这段路坐火车和巴士很难衔接。",
  },
  {
    label: "札幌站周边酒店",
    ctaLabel: "查看札幌站酒店 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "札幌出发的巴士行程大多在 8:00 前于札幌站附近集合，住在步行可达的酒店，就不用在天还没亮、路面结冰的清晨赶路。",
  },
  {
    label: "北海道札幌－富良野区域周游券（4 天）",
    ctaLabel: "查看札幌－富良野周游券 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "只有不跟团、改坐 JR 去旭川或小樽时才需要：4 天内可乘坐机场、小樽与旭川方向的线路，比按区间单独购票便宜。",
  },
  {
    label: "新千岁机场拼车接送（札幌与星野度假村）",
    ctaLabel: "查看机场接送 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "带着冬季行李从新千岁机场直接坐到酒店门口，不用坐火车再走一段被踩实的积雪路面。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "巴士集合通知、下雪延误，以及动物园在社交媒体公布的企鹅散步消息，都会发到你的手机上。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function HokkaidoWinterToursZhCnPage({ updated }: { updated: PageUpdated }) {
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
            北海道冬季一日游 2026-27：<br />札幌出发订哪一个冬季行程
          </h1>
          <p className={styles.heroSubtitle}>
            对比从札幌出发的 6 种一日游：能看企鹅在雪中散步的动物园、青池夜间点灯、小樽、余市、滑雪与冰涛节，并列出每个行程依赖的冬季限定日期。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "官方冬季日期，注明核实日期", "跟团与坐火车比较表", "不列 Klook 价格，请按出行日期查看"].map((t) => (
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
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>首选</p>
                <p className={styles.verdictStatValue}>旭山动物园 + 青池亮灯</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>企鹅散步</p>
                <p className={styles.verdictStatValue}>12 月下旬至 3 月中旬，11:00 与 14:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>青池亮灯</p>
                <p className={styles.verdictStatValue}>2026 年 10 月 22 日至 2027 年 4 月 21 日</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2027 札幌雪祭</p>
                <p className={styles.verdictStatValue}>2 月 4 日至 11 日</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              札幌出发的<strong>北海道冬季一日游</strong>分三类：<strong>旭山动物园加美瑛青池亮灯</strong>、<strong>小樽或余市</strong>，以及<strong>雪地活动行程</strong>（雪地摩托选项或札幌国际滑雪场）。每一类都是一整天；滑雪加小樽的行程标示约 10 小时，支笏湖冰涛节是半日游。动物园的企鹅散步只在约 <strong>12 月下旬至 3 月中旬</strong>举行（11:00 与 14:30），青池则在 <strong>2026 年 10 月 22 日至 2027 年 4 月 21 日</strong>亮灯。如果只参加一个一日游，推荐旭山动物园与青池冬季一日游。日期依据动物园与美瑛町官方网站，核实日期：{OWN}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                冬季动物园与青池一日游 →
              </KlookLink>
              <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                动物园 + 雪地摩托选项 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>札幌出发的北海道冬季一日游，哪些最值得参加？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            冬季旭山与青池行程，因为两个亮点都只有冬天才有。小樽一日游较为轻松，坐火车也能去（见<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出发小樽一日游（英文）</Link>）；雪地活动行程适合专程来玩雪的游客。下面每一个<strong>札幌出发的北海道冬季行程</strong>都在市区集合。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "去哪里", "时长", "相关的冬季活动日期", "适合谁"].map((h) => (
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
            核实日期：{OWN}。来源：
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/news.html" target="_blank" rel="noopener">旭山动物园冬季开园公告</a>、
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">美瑛町亮灯公告</a>、
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">支笏湖冰涛节</a>。行程时长与内容依据 Klook 产品页面的说明；小樽雪灯之路日期来自 otaru.gr.jp（{OTARU_LIGHTS}）。Klook 没有公布固定价格，请按出行日期打开产品页面查看。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              冬季动物园 + 青池亮灯 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽 + 雪上乐园 →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市与小樽 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>旭山动物园</span>
          <h2 className={styles.sectionTitle}>旭山动物园的企鹅散步是什么时候？</h2>
          <p className={styles.bodyText}>
            积雪之后，约 <strong>12 月下旬至 3 月中旬</strong>，<strong>11:00 与 14:30</strong>；3 月只有 11:00。首次企鹅散步的日期由动物园在社交媒体公布，也可能因天气暂停或改变路线。冬季开园期间为 <strong>2026 年 11 月 11 日至 2027 年 4 月 7 日</strong>，10:30 至 15:30，最晚入场时间 15:00，12 月 30 日至 1 月 1 日休园。门票成人 ¥1,000，初中生及以下免费（核实日期：{OWN}）。
          </p>
          <p className={styles.bodyText}>
            <strong>预订时要注意：</strong>选 12 月下旬至 3 月中旬之间的日期，并挑 14:30 前到达的产品。Klook 的冬季产品页面提醒，下雪可能让巴士延误，晚到可能错过企鹅散步。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>美瑛</span>
          <h2 className={styles.sectionTitle}>冬天的青池有亮灯吗？</h2>
          <p className={styles.bodyText}>
            有，<strong>2026 年 10 月 22 日至 2027 年 4 月 21 日</strong>，12 月 16:30、1 月 17:00、2 月 17:30、3 月 18:00 开始，21:00 结束。冬天池面被雪覆盖，灯光照在白雪、落叶松与飘落的雪花上，而不是蓝色池水。附近的白须瀑布全年从日落亮灯到 21:00。天气不好时亮灯可能取消（biei-hokkaido.jp，核实日期：{OWN}）。
          </p>
          <p className={styles.bodyText}>
            青池距 JR 美瑛站开车或坐道北巴士约 20 分钟，所以游览动物园后再去看青池点灯，不参加巴士一日游很难安排。全年的富良野与美瑛行程比较见<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">富良野美瑛一日游攻略（英文）</Link>。改坐火车的话，<Link href="/zh-cn/guides/transport/sapporo-furano-area-pass">JR 札幌-富良野区域铁路周游券</Link>（4 天 ¥11,000，全年销售）可乘坐到旭川、美瑛与富良野；机场交通见<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo">新千岁机场到札幌</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>跟团还是坐火车</span>
          <h2 className={styles.sectionTitle}>冬天参加一日游还是坐火车？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            小樽坐火车，青池参加一日游。只去动物园的话，早点出发坐 JR 和巴士就能往返；再加上青池夜间点灯，就需要换乘 3 次，还要在天黑后走结冰的路面。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["目的地", "坐 JR 和巴士", "换乘", "冬季风险", "建议"].map((h) => (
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
            核实日期：{OWN}。来源：
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 北海道票价</a>、
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 北海道冬季线路</a>、
            <a href="https://www.biei-hokkaido.jp/ja/shirogane-blue-pond/" target="_blank" rel="noopener">美瑛青池交通</a>。以上为成人单程票价，6 至 11 岁儿童半价。小樽一整天的安排见<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出发小樽一日游攻略（英文）</Link>。
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-otaru. */}
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>付款之前</span>
          <h2 className={styles.sectionTitle}>预订冬季一日游前要确认什么？</h2>
          <p className={styles.bodyText}>
            产品页面上的三项：<strong>恶劣天气相关条款</strong>（降雪可能导致巴士延误或行程景点调整）、<strong>取消期限</strong>，以及<strong>包含内容</strong>。冬季旭山产品包含动物园门票，在动物园吃午餐则需自费。不要排在北海道的最后一天：如果因雪取消或缩短，就没有其他日子可以改。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            包含雪地摩托吗？
          </h3>
          <p className={styles.bodyText}>
            不含在价格内。旭山、青池与精灵露台产品在部分线路把雪地摩托作为需另付费的冬季选项销售；请确认你的出行日期走的是哪一条线路。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              动物园、青池与雪地摩托选项 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌国际滑雪场 + 小樽 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅行的其他预订"
          heading="北海道冬季一日游之外还要订什么"
          intro="行程本身、集合地点附近的住宿、坐火车时的周游券、机场交通与上网套餐。Klook 价格随日期变化，请按出行日期打开产品页面查看。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季活动</span>
          <h2 className={styles.sectionTitle}>札幌出发的行程能去哪些冬季活动？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2 月上旬到中旬最热闹：札幌雪祭、支笏湖冰涛节与小樽雪灯之路全部重叠，札幌的住宿最先订满。雪祭本身免费、不需要门票，所以<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">2027 札幌雪祭</Link>攻略整理的是 2027 年 2 月 4 日至 11 日前后值得预订的内容。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["活动", "日期（官方）", "备注", "来源与核实日期"].map((h) => (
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
            核实日期：{OWN}。来源：
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener">snowfes.com</a>、
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html" target="_blank" rel="noopener">旭山动物园门票</a>、
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">biei-hokkaido.jp</a>、
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">hyoutou-special.asia</a>。雪祭期间的安排见<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              支笏湖冰涛节半日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行程规划</span>
          <h2 className={styles.sectionTitle}>札幌之旅能排几个冬季一日游？</h2>
          <p className={styles.bodyText}>
            一到两个。住三晚的话，通常一天逛市区、一天去小樽、一天参加长途巴士行程；<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 日行程（英文）</Link>有完整安排。有第二个住宿区域的一周行程见<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 天行程</Link>，把这些一日游排在合适早上的五天行程见<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">北海道冬季 5 天行程（英文）</Link>，2 月改去札幌的日本全国行程见<Link href="/zh-cn/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            冬季一日游适合带孩子吗？
          </h3>
          <p className={styles.bodyText}>
            适合，但要穿够保暖衣物：动物园初中生及以下免费入园，小樽与雪上乐园行程的车程最短。旭山与青池行程时间长、天黑后才结束，更适合年龄稍大的孩子。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            穿什么？
          </h3>
          <p className={styles.bodyText}>
            能应对远低于零度的衣服，以及鞋底防滑的靴子。动物园提醒园内坡道积雪时很滑，而青池与支笏湖都是天黑后游览。
          </p>
        </section>

        <KlookStayAreas
          heading="参加札幌冬季一日游住哪里"
          intro="大部分巴士行程在札幌站或大通附近集合。房价随日期变化，所以每个区域都链接到 Klook 的酒店搜索。"
          areas={[sapporoSnowFestivalStayAreas[0], sapporoSnowFestivalStayAreas[1], sapporoSnowFestivalStayAreas[2]].map((item, i) =>
            withKlookLocale(item, LOCALE, ([
              { area: "札幌站", why: "到大通一站地铁或走有遮蔽的路，新千岁来的快速 Airport 也停这里。2 月的八天里，这比任何景观都重要，因为住在这里能在会场之间回到室内。" },
              { area: "薄野", why: "门外的街道就是冰雕会场：薄野会场沿站前通南 4 到南 6 条，亮灯到 23:00，晚上看完冰雕后步行回酒店即可，不用赶末班地铁。" },
              { area: "小樽站", why: "札幌订满时的备选，本身也是目的地：小樽坐 JR 函馆本线快速 Airport 33 到 41 分钟，同样在 2 月举办小樽雪灯之路。" },
            ] as Partial<typeof item>[])[i]),
          )}
          mapPlace="sapporoStation"
        />
        <p className={styles.bodyText}>
          大通、札幌站与薄野哪一区适合你，见<Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">札幌住宿攻略（英文）</Link>，里面把行程集合地点与雪祭会场放在一起比较。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            集合通知、下雪延误与企鹅散步公告都会发到你的手机上。
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>
            <Link href="/zh-cn/guides/esim/best-esim-japan">日本 eSIM 推荐攻略</Link>比较了其他选择。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            动物园本身的开放时间与门票，见<Link href="/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={redLink}>札幌出发旭山动物园一日游</Link>（成人 ¥1,000，儿童免费）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            冬天自由行的话，<Link href="/guides/attractions/noboribetsu-bear-park-tickets" hrefLang="en" style={redLink}>登别熊牧场（英文）</Link>开放时间 9:30 至 16:30，<Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={redLink}>白色恋人公园（英文）</Link>10:00 至 17:30。坐火车的话，<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={redLink}>札幌－登别区域周游券（英文）</Link>（提前购买 4 天 ¥10,000）可乘坐到新千岁机场、小樽与登别。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            滑雪的话，见<Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={redLink}>二世谷缆车票价格</Link>、<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>Kiroro 缆车票（英文）</Link>（12 月 12 日起 1 日 ¥9,200）与<Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={redLink}>富良野滑雪场（英文）</Link>（1 日 ¥9,000，小学生及以下免费）。星野 Tomamu 度假村见<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={redLink}>Tomamu 缆车票价格（英文）</Link>（线上 ¥9,200）与<Link href="/guides/attractions/tomamu-ice-village" hrefLang="en" style={redLink}>Tomamu 冰之村（英文）</Link>（12 月 20 日至 3 月 10 日，17:00 至 22:00，¥600）。想自己去富良野的话，<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={redLink}>札幌到富良野（英文）</Link>比较了巴士与 JR。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="札幌出发的冬季一日游"
          intro="两个旭山行程、两个小樽行程、一个滑雪行程与冰涛节。时长、接送与包含内容见各产品页面。"
          tours={[
            withKlookLocale(asahiyamaWinterBluePondTour, LOCALE, {
              title: "冬季旭山动物园、白须瀑布与青池亮灯一日游",
              desc: "札幌出发的冬季巴士行程，包含动物园门票与往返巴士，最后在天黑后到达青池；动物园午餐自费",
            }),
            withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, {
              title: "札幌出发旭山动物园、美瑛青池与精灵露台一日游",
              desc: "从札幌到旭山动物园、美瑛青池与精灵露台的一日巴士，提供多条路线，冬季可另付费加购雪地摩托",
            }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, {
              title: "小樽、白色恋人公园与雪上乐园一日游",
              desc: "把小樽运河与蒸汽钟、白色恋人公园和玩雪排在同一天的北海道一日游",
            }),
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, {
              title: "札幌出发余市与小樽步行一日游",
              desc: "有英语服务人员陪同的小团，坐火车和巴士：Nikka 余市蒸馏所、清酒酿酒厂与小樽运河游船，步行约 4 公里",
            }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, {
              title: "札幌国际滑雪场滑雪或玩雪与小樽观光",
              desc: "含札幌往返交通的 10 小时行程，分初学者与中高级等多种套餐",
            }),
            withKlookLocale(lakeShikotsuIceFestivalHalfDayTour, LOCALE, {
              title: "札幌出发支笏湖冰涛节半日游",
              desc: "冬季限定的支笏湖冰涛节，由导游带队从札幌出发的半日行程，也是北海道这一侧另一个 2 月活动",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 日行程（冬季）：雪祭、小樽与滑雪（英文）" },
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出发富良野美瑛一日游：冬季亮灯（英文）" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出发小樽一日游（2027）（英文）" },
            { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "2027 札幌雪祭" },
            { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日游 2026-27" },
            { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>只有冬天才有的一天</h2>
            <p className={styles.ctaBannerDesc}>
              在 12 月下旬至 3 月中旬之间挑一天，订好动物园与青池巴士行程，再留一天备用以防下雪。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看冬季旭山一日游 →
              </KlookLink>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                札幌站酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
