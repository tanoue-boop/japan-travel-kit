import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import {
  jrKansaiWideAreaPass,
  klookEsim,
  kumanoKodoPrivateWalk,
  kumanoKoyaTwoDayTour,
  kumanoKuroshioTickets,
  kumanoMultiDayPilgrimage,
  kumanoNachiHayatamaTour,
  kumanoNachiNagoyaTour,
  kumanoSanzanExpressTour,
  kumanoSanzanPilgrimageTour,
  kumanoShirahamaTwoDayTour,
  kumanoWakayamaHotels,
  kumanoYunomineGuesthouse,
  osakaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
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

// Simplified Chinese edition of /guides/attractions/kumano-kodo-tour, as of 2026-12-18 (task
// jtk-20261218-TR01). Same sections, five tables, FAQ (10, five of them in FAQPage as on the English
// page), trip prep, tour picks and Klook CTAs as the English page, in the same order. Every distance,
// time, fare, date and source is the English page's (tb-kumano.jp, wakayama-kanko.or.jp,
// visitwakayama.jp, hongu.jp, town.shirahama, westjr.co.jp, Klook search index); nothing added.
// Title term: 熊野古道一日游 (Singapore / Malaysia), with 攻略 and 徒步路线 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 18 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/kumano-kodo-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "熊野古道一日游" }];

const OWN = dateLabel("2026-11-06", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);
const PRICE_DATE = dateLabel("2026-11-27", LOCALE);

const TITLE = "熊野古道一日游 2026：大阪出发一日游与两天徒步怎么选、价格";
const DESC =
  "熊野古道一日游攻略：大阪出发的导游巴士一日游 10 至 12 小时 45 分钟，Klook 约 US$75 起；或用两天徒步走完中边路。不必请导游，最经典的半日徒步路线约 7 公里。";

const tourRows = [
  {
    tour: kumanoSanzanExpressTour,
    name: "熊野三山一日游（选择熊野路线）",
    from: "大阪心斋桥",
    time: "标示约 10 小时",
    stops: "熊野本宫大社、熊野速玉大社、熊野那智大社、那智瀑布，在古道上轻松徒步",
    note: "评价中提到从发心门王子走约 7 公里，行程 7:00 至 20:00。不含门票和餐费。出发时间因路线和季节而不同",
  },
  {
    tour: kumanoSanzanPilgrimageTour,
    name: "熊野古道与熊野三山全天朝圣之旅",
    from: "大阪",
    time: "约 07:00 至 19:50 之间",
    stops: "商品页面列出那智瀑布和熊野古道",
    note: "提供多个出发时段，可在预订时选择。无法确认步行距离",
  },
  {
    tour: kumanoNachiHayatamaTour,
    name: "那智大社与速玉大社导游巴士一日游",
    from: "大阪",
    time: "12 小时 45 分钟，07:30 至 20:15",
    stops: "那智大社、那智瀑布、速玉大社",
    note: "以日语进行，配有翻译设备。在巴士上吃便当午餐。石阶很多。有最低成团人数",
  },
  {
    tour: kumanoNachiNagoyaTour,
    name: "熊野古道徒步与那智瀑布",
    from: "名古屋",
    time: "11 小时",
    stops: "熊野那智大社，在熊野古道上探索约 4 小时",
    note: "住在名古屋就选这个行程。显示可免费取消",
  },
  {
    tour: kumanoKodoPrivateWalk,
    name: "世界遗产熊野古道私人徒步之旅",
    from: "和歌山（不是大阪出发）",
    time: "6 小时至 2 天",
    stops: "可选发心门王子至本宫等路线。那智路线走大门坂和瀑布",
    note: "英语或日语导游。那智路线 11:40 在纪伊胜浦站集合。不能带行李箱",
  },
];

const routeRows = [
  {
    section: "发心门王子 → 熊野本宫大社",
    distance: "约 7 至 7.5 公里",
    time: "2 至 3 小时",
    climb: "+190 米 / −460 米",
    rating: "2",
    note: "最经典的半日路线。大部分是下坡",
  },
  {
    section: "泷尻王子 → 高原",
    distance: "3.7 公里",
    time: "约 2 小时",
    climb: "未标示",
    rating: "2.5",
    note: "距离短，但难度评级比本宫半日路线高",
  },
  {
    section: "泷尻王子 → 继樱王子",
    distance: "约 17 公里",
    time: "7 至 10 小时",
    climb: "+1,260 米 / −850 米",
    rating: "4",
    note: "想让第二天短一点，第一天就走这一段",
  },
  {
    section: "继樱王子 → 熊野本宫大社",
    distance: "约 21 公里",
    time: "8 至 11 小时",
    climb: "+850 米 / −1,360 米",
    rating: "4",
    note: "途中没有餐厅。请自备午餐",
  },
  {
    section: "近露王子 → 熊野本宫大社",
    distance: "约 24.5 公里",
    time: "9 至 12 小时",
    climb: "+1,100 米 / −1,380 米",
    rating: "4",
    note: "住在近露时的第二天。是很长的一天",
  },
  {
    section: "小云取越（从本宫一侧往小口方向）",
    distance: "约 13 公里",
    time: "4.5 至 6 小时",
    climb: "+670 米 / −690 米",
    rating: "4",
    note: "长满青苔的石阶湿了以后非常滑",
  },
  {
    section: "大门坂（往那智大社方向）",
    distance: "约 1 公里坡道",
    time: "约 30 分钟",
    climb: "石阶 267 级",
    rating: "1.5",
    note: "通往那智大社的一小段上坡",
  },
];

const compareRows = [
  {
    point: "所需时间",
    day: "从大阪出发，一天 10 至 12 小时 45 分钟",
    stay: "徒步两天，再加上往返田边的交通",
  },
  {
    point: "步行",
    day: "只走一小段。一个行程的评价提到约 7 公里",
    stay: "泷尻王子至熊野本宫大社约 38 至 40 公里",
  },
  {
    point: "能看到什么",
    day: "坐巴士最多可走遍三大神社",
    stay: "步行走古道，终点是三大神社之一的本宫",
  },
  {
    point: "规划",
    day: "预订一次，不用换乘",
    stay: "住宿、巴士时间、午餐和行李都要自己安排",
  },
  {
    point: "行李",
    day: "寄放在大阪的酒店",
    stay: "自己背着走，或至少提前 20 天预订行李运送",
  },
  {
    point: "适合谁",
    day: "关西之旅中第一次来看看的人",
    stay: "以徒步为旅行目的的人",
  },
];

const transportRows = [
  {
    route: "特急「黑潮号」，新大阪 → 纪伊田边",
    time: "约 2 小时至 2 小时 20 分钟",
    detail: "旅游局页面写 2 小时，和歌山县页面写约 2 小时 20 分钟。部分列车只开到白滨",
    source: "tb-kumano.jp, wakayama-kanko.or.jp",
  },
  {
    route: "黑潮号，天王寺 → 纪伊田边",
    time: "1 小时 45 分钟",
    detail: "从大阪南部出发时上车更快的车站",
    source: "tb-kumano.jp",
  },
  {
    route: "黑潮号，京都 → 纪伊田边",
    time: "2 小时 35 分钟",
    detail: "并非所有列车都从京都发车或开到京都",
    source: "tb-kumano.jp",
  },
  {
    route: "黑潮号，新大阪 → 白滨",
    time: "约 2 小时 10 分钟",
    detail: "Klook 的铁路页面显示，最快的列车从大阪站出发约 2 小时 23 分钟",
    source: "town.shirahama.wakayama.jp, klook.com",
  },
  {
    route: "巴士，纪伊田边站 → 泷尻",
    time: "约 40 分钟",
    detail: "中边路的起点。白滨也有巴士发车",
    source: "tb-kumano.jp, meikobus.jp",
  },
  {
    route: "巴士，纪伊田边站 → 发心门王子",
    time: "约 2 小时 30 分钟",
    detail: "半日徒步路线的起点",
    source: "wakayama-kanko.or.jp",
  },
  {
    route: "巴士，本宫大社前 → 纪伊田边",
    time: "约 2 小时",
    detail: "龙神巴士。到白滨温泉坐明光巴士的快速巴士 90 分钟",
    source: "hongu.jp",
  },
  {
    route: "巴士，本宫大社前 → 新宫站",
    time: "80 分钟",
    detail: "前往那智和纪伊胜浦方向的路线",
    source: "hongu.jp",
  },
];

const bagRows = [
  {
    option: "每天运行的行李运送服务",
    cost: "需咨询",
    rule: "只限通过 KUMANO TRAVEL 预订的两家住宿之间。至少提前 20 天预订。在田边不受理临时申请",
  },
  {
    option: "大和运输（Yamato）隔日配送",
    cost: "按尺寸 ¥940 至 ¥2,510（关西运费）",
    rule: "不用预约。第二天或之后才送到，徒步时需要的东西请自己带。寄件时大多付现金",
  },
  {
    option: "田边旅游服务中心（TANABE）",
    cost: "每件每天 ¥500",
    rule: "纪伊田边站旁，每天 9:00 至 18:00，最长一个月，不用预约",
  },
  {
    option: "JR 纪伊田边站投币式寄存柜",
    cost: "每天 ¥400 至 ¥700",
    rule: "最长 3 天，23 个，5:00 至 24:00",
  },
];

const faqItems = [
  {
    q: "熊野古道一天能走完吗？",
    a: `可以走其中一段，但走不完全程。最常见的一日徒步是发心门王子至熊野本宫大社，约 7 公里、2 至 3 小时。从大阪出发的巴士一日游约 10 至 12 小时 45 分钟，参拜神社并短程徒步。中边路主路线约 38 公里，需要两天（${OWN} 查阅）。`,
  },
  {
    q: "走熊野古道需要请导游吗？",
    a: "不需要。没有任何公开规定要求请导游，田边市熊野旅游局也为自行徒步的人公开了路线介绍和地图。有导游可以听历史讲解，也不用自己找路。旅游局建议确认导游是否持有全国通译导游资格（全国通訳案内士），或高野山、熊野地区导游资格。",
  },
  {
    q: "熊野古道中边路有多难走？",
    a: `中等到困难。旅游局把两个主要路段评为 4 分（满分 5 分），第一段累计爬升约 1,260 米，每天步行 7 至 11 小时。发心门王子至本宫评为 2 分，大部分是下坡。旅游局表示，受伤大多是在石头和树根上滑倒或摔倒（${OWN} 查阅）。`,
  },
  {
    q: "从大阪怎么去熊野古道？",
    a: `从新大阪坐特急「黑潮号」到纪伊田边，约 2 小时至 2 小时 20 分钟，再坐巴士约 40 分钟到泷尻。去发心门王子的话，从纪伊田边坐巴士约 2 小时 30 分钟。坐公共交通当天往返时间太长，请住一晚或预订巴士一日游（${OWN} 查阅）。`,
  },
  {
    q: "什么时候走熊野古道最好？",
    a: "根据和歌山县的旅游网站，春季和秋季是最受欢迎的徒步季节，这时小村庄的住宿也会先住满。6 月至 9 月，旅游局提醒注意防暑。冬季中边路也可以走，但白天短，部分巴士班次减少，部分住宿停业。",
  },
  {
    q: "可以从京都去熊野古道吗？",
    a: "可以，但这里的 Klook 行程都不从京都出发。京都至纪伊田边坐黑潮号 2 小时 35 分钟，而且并非所有列车都开到京都。可行的做法是在田边住一晚，或一早前往大阪，参加从心斋桥出发的行程。",
  },
  {
    q: "熊野古道适合带孩子走吗？",
    a: "短路段可以。旅游局的参考标准是每一岁约走 1 公里，并且比大人走得慢。它推荐大门坂和发心门王子至本宫为最容易的路段，并表示继樱王子至本宫全程不建议带年幼的孩子走。没有关于婴儿车的官方说明，旅游局也说步道崎岖，因此不建议推着婴儿车徒步。",
  },
  {
    q: "走熊野古道要穿什么？",
    a: "穿结实、已经穿惯的鞋，再搭配速干的多层衣物。旅游局建议避免棉质衣物，带雨衣和折叠伞，并给背包套上防雨罩。夏季建议穿轻薄长裤和长袖，不要穿短裤和凉鞋，这也有助于防蜱虫叮咬。请自己带水和小型照明灯。",
  },
  {
    q: "走熊野古道遇到下雨怎么办？",
    a: "通常是冒雨慢慢走。纪伊半岛是日本雨量最多的地区之一，古老的石阶湿了以后特别滑。旅游局建议恶劣天气时不要徒步，并提醒台风可能带来山洪和山体滑坡。每天早上查看天气预报，也要确认你预订的行程遇到恶劣天气时如何处理。",
  },
  {
    q: "走熊野古道可以先把行李寄走吗？",
    a: `可以。每天运行的行李运送服务只限通过 KUMANO TRAVEL 预订的住宿之间，而且要至少提前 20 天预订。大和运输的隔日配送不用预约，按关西运费根据尺寸 ¥940 至 ¥2,510。也可以把行李寄放在 田边旅游服务中心（TANABE），每件每天 ¥500（${OWN} 查阅）。`,
  },
];

// The five questions carried into FAQPage, as on the English page; the visible list keeps all ten.
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[9], faqItems[3], faqItems[2]];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "难波的酒店",
    ctaLabel: "查看难波酒店 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "熊野三山一日游在同属地铁御堂筋线的心斋桥集合，住在难波，一早出发比较方便。",
  },
  {
    label: "和歌山的酒店",
    ctaLabel: "查看和歌山酒店 →",
    url: klookFor(kumanoWakayamaHotels.url, LOCALE),
    why: "自己徒步的话，前一晚住在田边或白滨，比较容易赶上第一班巴士。",
  },
  {
    label: "J-Hoppers 熊野汤峰旅舍",
    ctaLabel: "查看汤峰旅舍 →",
    url: klookFor(kumanoYunomineGuesthouse.url, LOCALE),
    why: "汤峰温泉是两天徒步终点本宫附近的三个温泉区之一。",
  },
  {
    label: "特急「黑潮号」车票",
    ctaLabel: "查看黑潮号车票 →",
    url: klookFor(kumanoKuroshioTickets.url, LOCALE),
    why: "新大阪至纪伊田边约 2 小时至 2 小时 20 分钟，后续巴士的换乘安排取决于这班列车的到站时间。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "有流量查巴士时间和步道地图更方便，旅游局也建议徒步时带上手机。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const tdStyle = { fontSize: "0.86rem" } as const;
const smallStyle = { fontSize: "0.82rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function KumanoKodoTourZhCnPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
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
            熊野古道一日游 2026：<br />一日游与两天徒步怎么选、价格
          </h1>
          <p className={styles.heroSubtitle}>
            纪伊山地中一条有千年历史的朝圣古道。你要选的是从大阪出发、只走一小段的长途巴士一日游，还是真正徒步两天。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "官方距离，注明查阅日期", "比较 5 个行程", "一日游或住一晚"].map((t) => (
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
            从大阪出发的<strong>熊野古道一日游</strong>是有导游的巴士行程，约 <strong>10 至 12 小时 45 分钟</strong>，参拜熊野的几座大社，并在古道上短程徒步，Klook 上<strong>约 US$75 起</strong>；含两天行程的私人导游徒步之旅约 US$138（Klook 商品页面，{PRICE_DATE}；价格因日期而异）。最经典的一日路段<strong>发心门王子至熊野本宫大社约 7 公里、2 至 3 小时</strong>，大部分是下坡（田边市熊野旅游局，{RECHECKED} 查阅）。参加行程就不用自己安排交通；自己去的话，新大阪至纪伊田边坐火车约 2 小时，再坐巴士 2 小时 30 分钟到发心门，当天往返太赶。中边路全程即泷尻王子至本宫，<strong>两天约 38 公里</strong>，行李可以用大和运输（按尺寸 ¥940 至 ¥2,510）或通过 KUMANO TRAVEL 预订的住宿间运送服务先寄走。行程时长和交通依据 Klook、旅游局和和歌山县旅游网站，{OWN} 查阅。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>大阪出发一日游</p>
                <p className={styles.verdictStatValue}>10 至 12 小时 45 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>经典半日徒步</p>
                <p className={styles.verdictStatValue}>约 7 公里，2 至 3 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>泷尻王子至本宫</p>
                <p className={styles.verdictStatValue}>约 38 公里，两天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>新大阪至纪伊田边</p>
                <p className={styles.verdictStatValue}>约 2 小时至 2 小时 20 分钟</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>总结：</strong>如果是关西之旅，就预订从心斋桥出发的熊野三山一日游。如果徒步才是你来的目的，就从田边出发，安排两天。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                熊野三山一日游 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoSanzanPilgrimageTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                全天朝圣之旅 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一天的行程</span>
          <h2 className={styles.sectionTitle}>熊野古道一天能走完吗？</h2>
          <p className={styles.bodyText}>
            可以走其中一段。旅游局把发心门王子至熊野本宫大社介绍为很好的半日徒步路线：约 7 公里，2 至 3 小时，大部分是下坡。和歌山县的路线页面写 6.9 公里，不含休息约 2 小时 30 分钟。熊野三山行程的评价中描述的也是这段路，所以如果你是为了徒步而报名，请在预订前先看行程内容。
          </p>
          <p className={styles.bodyText}>
            不参加行程的话，从大阪无法当天往返。乘坐黑潮号列车，再换乘前往发心门王子的巴士，单程约 4 小时 30 分钟至 5 小时；按和歌山县引用的 2024 年 4 月时刻表，从本宫开往纪伊田边方向的末班巴士 16:40 发车。如果前一晚住在田边，就可以用一天走完泷尻王子至近露王子，再坐巴士回来。
          </p>
          <p className={styles.bodyText}>
            想排进更长的行程？它适合放在<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程（英文）</Link>里大阪的空闲日，大阪的其他景点可以看<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en">大阪必去景点攻略（英文）</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程比较</span>
          <h2 className={styles.sectionTitle}>应该预订哪个熊野古道一日游？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            想一天走遍三大神社，就选熊野三山行程。比起徒步更想看那智瀑布，就选那智与速玉巴士一日游；如果你已经在熊野地区，想在步道上有导游陪同，就选私人行程。这些行程都不从京都或白滨出发。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "出发地", "时长", "景点", "须知", "查阅日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={thStyle}>
                        <KlookLink href={klookFor(row.tour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={tdStyle}>{row.from}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.stops}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            这些内容来自搜索结果中显示的商品信息，所以不是每一栏都有资料。熊野三山一日游商品提供三条可选路线，请在套餐中选择熊野。公开的 09:30 出发时间是淡路岛路线的例子，而且运营方每年调整两次时间，请查看你出行日期的出发时间。最新价格、准确的集合地点和套餐内容，请打开各商品页面查看。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            查阅日期 {PRICE_DATE} · Klook 最低价格：熊野三山一日游约 US$75 至 86，全天朝圣之旅约 US$113，私人徒步之旅（两天行程，2 至 3 人）约 US$138。价格因日期和币种而异 · 来源：上表链接的 klook.com 商品页面。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              熊野三山行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              那智与速玉巴士一日游 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              私人徒步之旅 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>徒步路线</span>
          <h2 className={styles.sectionTitle}>熊野古道中边路有多难走？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            中等到困难。田边市熊野旅游局把两个主要路段评为 4 分（满分 5 分），5 分是给有经验的人、在陡峭难走的路上走一整天。从发心门王子出发的半日路线是 2 分。选择徒步路线时，请看爬升和步行时间，而不是公里数。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "距离", "步行时间", "上坡 / 下坡", "难度（1 至 5）", "须知", "查阅日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.section}>
                      <td className={styles.tdProvider} style={thStyle}>{row.section}</td>
                      <td style={tdStyle}>{row.distance}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.climb}</td>
                      <td style={tdStyle}>{row.rating}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            官方数字因页面而不同。旅游局在一个页面写泷尻王子至本宫约 38 公里，在建议的两天行程中写约 40 公里，和歌山县的路线页面也写约 40 公里。难度页面列出的时间较短（例如继樱王子至本宫 6.5 小时），前提是身体健康、不背行李、天气良好，且不含休息。本攻略采用路段页面中较长的时间，更适合做计划。难度评级是旅游局自己的主观估计。和歌山县的路线页面也提到岩神峠的绕行路线和最近恢复通行，徒步前请确认步道状况。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            查阅日期 {RECHECKED}（发心门王子至本宫，约 7 公里，2 至 3 小时） · https://www.tb-kumano.jp/en/kumano-kodo/suggested-walks/
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>两天徒步时，</strong>和歌山县提醒小广王子之后上下坡很陡，而且之后很长一段没有厕所。继樱王子至本宫之间没有餐厅，请向住宿设施预订一份便当。步道上的天然水没有经过检测，出发前请把水瓶装满。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日游或住一晚</span>
          <h2 className={styles.sectionTitle}>一日游和在古道上住一晚，哪个更好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果熊野古道只是关西之旅的其中一站，选一日游更好。如果徒步才是目的，住一晚更好，因为巴士一日游能走的路不多。旅游局建议两天徒步时住在近露，出发前一晚住在田边（从大阪或京都过来的话也可以住高原）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "大阪出发一日游", "住一晚、徒步两天"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.point}>
                      <td className={styles.tdProvider} style={thStyle}>{row.point}</td>
                      <td style={tdStyle}>{row.day}</td>
                      <td style={tdStyle}>{row.stay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>想住一晚又不想自己规划？</strong>Klook 上也有含一晚酒店的巴士行程。两天高野山行程把高野山与熊野古道、那智瀑布安排在一起，含 Toretore 海鲜市场（とれとれ市場）午餐和酒店餐食。两天白滨行程加上三段壁和千叠敷海岸，并以大门坂作为徒步路段。两者都不是两天的徒步行程，请在商品页面查看步行时间。第三个是本宫与那智多日游，请查看你出行日期的商品页面。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKoyaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              两天高野山与熊野行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoShirahamaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              两天白滨与那智行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoMultiDayPilgrimage.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              本宫与那智多日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>导游</span>
          <h2 className={styles.sectionTitle}>走熊野古道需要导游吗？</h2>
          <p className={styles.bodyText}>
            不需要。没有任何公开规定要求请导游，旅游局也为自行徒步的人公开了路线介绍和地图。不过旅游局认为请当地导游是充分体验徒步的最佳方式之一，并建议确认导游是否持有全国通译导游资格（全国通訳案内士），或高野山、熊野地区导游资格。想在步道上听历史讲解，可以选 Klook 的私人导游。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              预订私人导游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从大阪怎么去熊野古道？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            坐特急「黑潮号」到纪伊田边，再换乘巴士。新大阪至纪伊田边约 2 小时至 2 小时 20 分钟，坐巴士到泷尻约 40 分钟。白滨也有开往泷尻和本宫的巴士，所以也可以住在白滨。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路线", "时间", "须知", "来源与查阅日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.detail}</td>
                      <td style={smallStyle}>{row.source}, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>买哪种票？</strong>JR 西日本把黑潮号列为<Link href="/zh-cn/guides/transport/kansai-wide-area-pass">关西广域铁路周游券</Link>可以乘坐的特急列车（成人 ¥12,000，儿童 ¥6,000，5 天，指定席要在上车前预订），并把白滨列为用这张周游券可以去的地方；2026 年 12 月 3 日查阅的路线图中，黑潮号线路经过纪伊田边一直到新宫。普通的<Link href="/zh-cn/guides/attractions/kansai-area-pass">JR关西地区铁路周游券</Link>不能坐黑潮号。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKuroshioTickets.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              黑潮号车票 →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiWideAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              关西广域铁路周游券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            巴士车程均为估算时间，本宫的时间以从本宫出发计算。JR 巴士不走这些路线。这里没有列出巴士票价，请查看各运营公司的票价表。时刻表于 2026 年 9 月 19 日调整，部分往发心门王子的巴士只在 4 月至 11 月运行。安排换乘前，请在旅游局的巴士页面查看最新时刻表。
          </p>
        </section>

        <BookingEsimCard lead="在规划熊野古道的路线？出发前先准备好手机流量。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿着</span>
          <h2 className={styles.sectionTitle}>走熊野古道要穿什么？</h2>
          <p className={styles.bodyText}>
            穿结实、已经穿惯的鞋，再搭配速干的多层衣物。旅游局建议避免棉质衣物，并在出发前把鞋穿惯。带上雨衣、折叠伞和背包防雨罩。夏季建议穿轻薄长裤和长袖衬衫，不要穿短裤和凉鞋，这也有助于防蜱虫叮咬。冬季带上保暖帽和手套，可能走到天黑的日子还要带小型照明灯。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>下雨</span>
          <h2 className={styles.sectionTitle}>走熊野古道遇到下雨怎么办？</h2>
          <p className={styles.bodyText}>
            提前做好应对降雨的准备，并放慢脚步。旅游局指出纪伊半岛是日本雨量最多的地区之一，受伤大多是在石头和树根多的路上滑倒或摔倒。古老的石阶湿了以后特别滑，走大门坂这类石阶时要小心。恶劣天气时不要徒步，也要注意台风可能带来山洪和山体滑坡。请在你出行日期的商品页面查看恶劣天气的处理条款。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>季节</span>
          <h2 className={styles.sectionTitle}>什么时候走熊野古道最好？</h2>
          <p className={styles.bodyText}>
            春季和秋季，这是和歌山县旅游网站上最受欢迎的徒步季节。这时小村庄的住宿也会先住满，所以请先订住宿。中边路全年开放，但连接高野山与本宫的小边路冬季封闭。
          </p>
          <p className={styles.bodyText}>
            <strong>夏季：</strong>旅游局提醒 6 月至 9 月注意防暑，并引用 30 至 40°C 的天气预报。请早点出发，带足饮用水，并利用公共巴士缩短步行距离。{" "}
            <strong>冬季：</strong>白天最短。本宫的旅游网站提到 10 月至 5 月天黑得早，森林里更早。旅游局的提示提醒 12 月下旬至 2 月下旬会有零下气温，偶尔下雪，不过另一篇文章说半岛南部气候温和。请做好应对较低气温的准备。部分巴士班次减少，部分住宿停业。
          </p>
          <p className={styles.bodyText}>
            不论什么季节，旅游局都建议早点出发，争取在 15:00 至 17:00 之间到达，因为大多数村庄所在的山谷会最先变暗。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>亲子</span>
          <h2 className={styles.sectionTitle}>熊野古道适合带孩子走吗？</h2>
          <p className={styles.bodyText}>
            短路段可以。旅游局的参考标准是每一岁约走 1 公里，并且比大人走得慢。它推荐大门坂和发心门王子至本宫为最容易的路段，并表示继樱王子至本宫全程不建议带年幼的孩子走。带婴幼儿需要更多准备。没有关于婴儿车的官方说明，旅游局也说步道崎岖，因此不建议推着婴儿车徒步。根据旅游局 2022 年的文章，公共巴士未满 6 岁免费，6 至 11 岁半价。儿童相关规定请查看你出行日期的商品页面；对孩子来说，10 小时以上的巴士一日游才是更大的考验。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>走熊野古道可以先把行李寄走吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可以，但当天运送的服务需要提前安排。它只限通过 KUMANO TRAVEL 预订的住宿之间，而且要至少提前 20 天预订。否则，可以把行李箱寄到最后一晚的住宿，或寄存在田边。Klook 上没有这条路线的行李运送或接送商品。参加一日游的话，行李寄放在大阪的酒店；私人徒步之旅不能带行李箱。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["方式", "费用", "须知", "查阅日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bagRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={thStyle}>{row.option}</td>
                      <td style={tdStyle}>{row.cost}</td>
                      <td style={tdStyle}>{row.rule}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>走熊野古道应该住在哪里？</h2>
          <p className={styles.bodyText}>
            出发前一晚住田边；到达本宫后，住和歌山县路线页面列出的三个地区：汤峰温泉、川汤温泉或渡濑温泉。两天徒步行程中的那一晚，和歌山县推荐近露和野中一带，并说明住得离继樱王子近一些，第二天会短一点。小型旅馆可以通过旅游局的 KUMANO TRAVEL 网站预订，行李运送服务也只适用于在那里预订的住宿。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoWakayamaHotels.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 和歌山酒店 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoYunomineGuesthouse.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              汤峰旅舍 →
            </KlookLink>
          </div>
          <Stay22Map place="kumanoHongu" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订</span>
          <h2 className={styles.sectionTitle}>什么时候预订？可以取消吗？</h2>
          <p className={styles.bodyText}>
            一日游在大阪的日期确定后就可以预订。每个行程、每一天的余位不同，所以没有固定的售罄时间。两天徒步的明确期限是行李运送服务的 20 天，而春秋两季真正的限制是小村庄的住宿。
          </p>
          <p className={styles.bodyText}>
            条款因商品而不同。那智与速玉巴士一日游显示提前 24 小时可免费取消，人数不足最低成团人数时可能取消：一个页面写出发前 14 天达到 15 人，另一个页面写 20 人。名古屋出发的行程显示可免费取消。其他商品请在付款前查看你出行日期的条款。条款于 {OWN} 查阅。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 查询所选日期的行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiNagoyaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              名古屋出发行程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出发前"
          heading="去熊野古道还要预订什么？"
          intro="一日游或徒步只是其中一部分，下面这些会决定你的出发时间。你出行日期的价格请打开商品页面查看。"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            不参加行程的话，JR 东海的<Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={redLink}>伊势、熊野、和歌山地区周游券（英文）</Link>可以在 5 天内环游纪伊半岛，包括那智和本宫的巴士；南海的<Link href="/guides/transport/koyasan-world-heritage-ticket" hrefLang="en" style={redLink}>高野山世界遗产车票（英文）</Link>包括从大阪往返高野山的电车和缆车，以及高野山巴士两天乘坐，难波出发 ¥3,980。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在通往熊野的沿海路线上，白滨有集动物园、水族馆和游乐园于一身的<Link href="/guides/attractions/adventure-world-tickets" hrefLang="en" style={redLink}>白滨冒险世界（Adventure World）（英文）</Link>（一日票 ¥5,300）。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的熊野古道一日游"
          intro="大多数人会在这 4 个商品中选择。打开商品页面查看你出行日期的最新价格、集合地点和套餐选项。"
          tours={[
            withKlookLocale(kumanoSanzanExpressTour, LOCALE, {
              title: "大阪出发熊野三山一日游（选择熊野古道路线）",
              desc: "从心斋桥出发约 10 小时，前往本宫、速玉和那智，并在古道上轻松徒步。这是一个有三条路线的行程，请选择熊野；门票和餐费另付",
            }),
            withKlookLocale(kumanoSanzanPilgrimageTour, LOCALE, {
              title: "熊野古道与熊野三山全天朝圣之旅",
              desc: "从大阪出发，约 07:00 至 19:50 之间的一日行程，同一行程有多个出发时间",
            }),
            withKlookLocale(kumanoNachiHayatamaTour, LOCALE, {
              title: "大阪出发熊野那智大社、那智瀑布与速玉大社一日游",
              desc: "07:30 至 20:15，12 小时 45 分钟的巴士一日游，含便当午餐；石阶很多，请穿舒适的鞋。有最低成团人数",
            }),
            withKlookLocale(kumanoKodoPrivateWalk, LOCALE, {
              title: "世界遗产熊野古道私人徒步之旅",
              desc: "英语或日语私人导游，6 小时至 2 天。可选发心门王子至本宫，以及从纪伊胜浦站出发的那智路线；不能带行李箱",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景点（2026）（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "有马温泉一日游（2026）：从大阪或神户出发（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）（英文）" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：东京、京都、大阪（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>从大阪出发，一天走访三大神社</h2>
            <p className={styles.ctaBannerDesc}>
              有导游的巴士一日游约 10 至 12 小时 45 分钟走访熊野的神社，不用自己安排换乘。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看熊野三山行程 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看那智巴士一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
