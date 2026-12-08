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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoTeamlabBiovortexWalkingTour,
  saganoRomanticTrainTicket,
  teamlabBiovortexKyotoTicket,
  teamlabKyotoSameDayCards,
  teamlabKyotoTripPrep,
  whereToStayKyotoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { gygKyotoEntryTickets, gygTeamlabBiovortexKyoto } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/attractions/teamlab-kyoto-tickets, added 2026-12-04
// (task jtk-20261204-TR02). Mirrors the English page section by section: lead answer, quick
// answer, same-day cards, price (with the online-vs-door H2), where, hours, booking rules, the
// four-venue comparison, trip prep, steps, FAQ (5), tour picks, stay areas, GetYourGuide, related
// guides and the closing banner. Every figure, date and source is the English page's; nothing
// first-hand. Title term: teamLab Biovortex 京都 — the form Singapore / Malaysia results use
// (enjoy-osaka-kyoto-kobe.com/zh-Hans, teamlab.art/zh-hans keeps the English name); "生物漩涡"
// did not appear as a name in any result, so it is not used. No Klook ad id: the spare list was
// empty on 4 Dec 2026.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/teamlab-kyoto-tickets";
const GYG_SLUG = "zh-cn-teamlab-kyoto-tickets";
const TITLE = "teamLab Biovortex 京都门票 ¥3,800：开放时间";
const H1 = "teamLab Biovortex 京都门票：票价与开放时间（2026）";
const DESC =
  "teamLab Biovortex 京都成人 ¥3,800（浮动票价）、4～12 岁 ¥1,800，9:00～21:00、最晚入场 19:30，京都站步行 7 分钟。";

const CHECKED_ISO = "2026-11-11";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
// 2026-12-06 (task jtk-20261206-C01): re-read teamlab.art/e/kyoto/ and /faq/kyoto/ — prices unchanged;
// closed days now include 2027-02-09; FAQ "most visits around 2.5 hours" and "on sale around the 1st of
// the month, two months before". Price H2 moved directly under the lead, as on the English page.
const RECHECKED_ISO = "2026-12-06";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/kyoto/";
const OFFICIAL_FAQ_URL = "https://www.teamlab.art/faq/kyoto/";

const TEAMLAB_URL = klookFor(teamlabBiovortexKyotoTicket.url, LOCALE);
const WALKING_TOUR_URL = klookFor(kyotoTeamlabBiovortexWalkingTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "成人（18 岁及以上）",
    price: "¥3,800",
    note: "官方公布的金额，并非固定票价。teamLab 说明成人门票采用浮动票价制，会随你选择的日期和入场时间而变化",
  },
  {
    ticket: "13～17 岁",
    price: "¥2,800",
    note: "持此类门票的游客须在入场闸机处出示身份证件",
  },
  { ticket: "4～12 岁", price: "¥1,800", note: "固定票价，不随日期变化" },
  { ticket: "3 岁及以下", price: "免费", note: "无需购票" },
  {
    ticket: "残疾人士",
    price: "¥1,900",
    note: "适用于残疾证持有人及一名陪同者，入场时需出示证件",
  },
  {
    ticket: "Flexible Pass",
    price: "¥12,000",
    note: "成人和儿童同价。只需指定日期，开放时间内随时可以入场，适合当天行程尚未确定的游客",
  },
  {
    ticket: "现场购票",
    price: "+¥200",
    note: "在现场购买的门票，teamLab 会在网上票价基础上加收 ¥200，Entrance Pass 与 Flexible Pass 都一样",
  },
];

const hoursRows = [
  { item: "开放时间", value: "9:00～21:00", note: "teamLab 公布的时间，并注明可能变动" },
  { item: "最晚入场时间", value: "19:30", note: "闭馆前一个半小时，安排晚上行程时应以这个时间为准" },
  {
    item: "停留时间",
    value: "不限",
    note: "官方 FAQ 说明入场后停留时间没有限制",
  },
  {
    item: "再次入场",
    value: "不可以",
    note: "离开后就不能再进入，建议先用餐，并预留完整的参观时间",
  },
  {
    item: "已公布的闭馆日",
    value: "2026 年 12 月 15 日（周二）、2027 年 1 月 19 日（周二）、2027 年 2 月 9 日（周二）",
    note: "按具体日期公布，并注明可能变动，请确认出行日期是否开馆，不要按每周固定闭馆日来安排",
  },
  {
    item: "Teahouse in a Sea of Light",
    value: "10:30～20:45",
    note: "最后点单 20:00；馆内品茶的空间，以 teamLab 公布的时间为准",
  },
  {
    item: "Sketch Factory（商店）",
    value: "11:00～21:00",
    note: "可以把你在 Graffiti Nature 和 Sketch Ocean 作品中画的图，做成徽章、磁贴、T 恤和帆布包",
  },
  {
    item: "一般参观时长",
    value: "约 2.5 小时",
    note: "teamLab 官方 FAQ：大多数游客的参观时间约为 2.5 小时。Klook 商品页建议 1～2 小时，建议按较长的参观时间安排行程",
  },
];

const bookingRows = [
  {
    q: "门票什么时候开售？",
    a: "大约于参观月份前两个月的 1 日开售，例如 2 月入场的门票约在 12 月 1 日开放。teamLab 官方 FAQ 提醒周末和节假日可能售罄，建议确定参观日期后尽早购票。",
  },
  {
    q: "需要指定入场时间吗？",
    a: "需要。普通的 Entrance Pass 需指定日期和入场时间购买，所以显示的票价会随你选的时段而变化。Flexible Pass 是例外：只需指定日期，开放时间内随时可以入场。",
  },
  {
    q: "可以改日期吗？",
    a: "在 teamLab 官方售票网站购买的门票可以。点击二维码门票上的「Modify ticket date」，最多可改 3 次，并须在票面时间 2 小时前完成。其他购票渠道按各自的规定，付款前请确认购票页面上的条件。",
  },
  {
    q: "票价会随日期变化吗？",
    a: "成人票会。teamLab 说明成人门票采用浮动票价制，随日期和时间而变化。¥3,800 是官方公布的金额；13～17 岁、4～12 岁和免费票种都是固定的。",
  },
  {
    q: "现场可以买票吗？",
    a: "可以，前提是该时段还没有售罄。当天可在官方售票网站或馆内的自动售票机购买。现场购买比网上贵 ¥200，如果所选日期已售罄，现场售票机同样无法购票，所以周末、节假日或晚上的时段，建议仅将现场购票作为备选方案。",
  },
  {
    q: "需要带什么？",
    a: "二维码门票；如果同行者中有 13～17 岁的人，请带身份证件，此票种会在入场闸机处核对。婴儿车不得带入馆内，须存放在行李寄存处。",
  },
];

const venueRows = [
  {
    venue: "teamLab Biovortex 京都",
    where: "南区，京都站步行 7 分钟",
    what: "四层、超过 10,000 平方米、50 多件作品，teamLab 在日本规模最大的美术馆",
    when: "9:00～21:00，最晚入场时间 19:30，指定时段入场或 Flexible Pass",
    adult: "¥3,800（浮动票价）",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "东京丰洲",
    what: "赤脚参观，涉水区水深可达成人膝盖",
    when: "白天和晚上，每 30 分钟一个入场时段",
    adult: "¥3,800 起",
  },
  {
    venue: "teamLab 无界（Borderless）",
    where: "东京麻布台 Hills",
    what: "没有固定路线、边走边看的迷宫式空间",
    when: "白天和晚上，指定时段入场或 Flexible Pass",
    adult: "¥3,400 起",
  },
  {
    venue: "teamLab 长居植物园",
    where: "大阪长居植物园",
    what: "在正常开放的植物园内，户外展出",
    when: "仅夜间开放，18:00 前不开放",
    adult: "¥1,800（浮动票价）",
  },
];

const steps = [
  {
    title: "先确认出行日期是否为已公布的闭馆日",
    desc: "这是最容易避免的错误，所以要最先确认。teamLab 公布 2026 年 12 月 15 日、2027 年 1 月 19 日和 2 月 9 日闭馆，并注明闭馆日可能变动，请在官方日历上确认你的日期，不要按每周固定闭馆来推算。",
  },
  {
    title: "比较票价前先选入场时段",
    desc: "成人票按日期和时间实行浮动票价，所以常见的 ¥3,800 是最低价格。请逐一查看与你的京都行程相符的入场时段，比较日历上显示的金额后再决定。",
  },
  {
    title: "在 Entrance Pass 和 ¥12,000 的 Flexible Pass 之间选择",
    desc: "Entrance Pass 更便宜，但入场时间固定。Flexible Pass 只指定日期，开放时间内随时可以入场；如果当天参观寺院可能耗时较长，多付的差价就值得。",
  },
  {
    title: "根据行程安排选择合适的购票渠道",
    desc: "能在二维码门票上改日期最多 3 次的是 teamLab 官方售票网站。Klook 支持通过英文购票页面完成支付，支持日本境外发行的银行卡；GetYourGuide 也销售同一家美术馆的门票，某个平台的时段售罄时很有用。",
  },
  {
    title: "先确认步行路线，再安排晚间参观",
    desc: "按 teamLab 公布的时间，美术馆距京都站八条东口步行 7 分钟，距京阪线七条站步行 11 分钟。最晚入场时间 19:30、21:00 闭馆，晚一些的时段结束后可以步行回车站，不必乘公交车穿过市区，这也是住在京都站周边的理由。",
  },
  {
    title: "寄存婴儿车，并确认身份证件规定",
    desc: "官方 FAQ 说明婴儿车不得带入馆内，须存放在行李寄存处。另外 13～17 岁要按 ¥2,800 票价入场，需在入场闸机处出示身份证件；如果门票是几周前买的，这一点很容易忘记。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab 京都门票多少钱？",
    a: `按 ${RECHECKED} 确认的 teamLab Biovortex 京都官方票价：18 岁及以上成人 ¥3,800，13～17 岁 ¥2,800，4～12 岁 ¥1,800，3 岁及以下免费；现场购票加收 ¥200。成人票价要特别注意：teamLab 说明成人门票采用浮动票价制，会随你选择的日期和入场时间而变化，¥3,800 是最低价格，不是固定票价。另有成人和儿童同价 ¥12,000 的 Flexible Pass，只需指定日期，开放时间内随时可以入场。13～17 岁需在入场闸机处出示身份证件，如果同行者中有这个年龄段的人，请携带护照。`,
  },
  {
    q: "teamLab Biovortex 京都的开放时间是几点？",
    a: `teamLab 京都开放时间为 9:00～21:00，最晚入场时间 19:30。这是 ${RECHECKED} 确认的 teamLab 官方时间，并注明可能变动。官方 FAQ 说明入场后停留时间不限，大多数游客的参观时间约为 2.5 小时，想全部看完请在 18:30 左右之前入场。已公布的闭馆日为 2026 年 12 月 15 日、2027 年 1 月 19 日和 2027 年 2 月 9 日。馆内的 Teahouse in a Sea of Light 营业时间为 10:30～20:45（最后点单 20:00），Sketch Factory 商店为 11:00～21:00。不能再次入场，请把参观安排成一段连续的时间。`,
  },
  {
    q: "网上购票和现场购票价格一样吗？",
    a: `不一样，网上便宜 ¥200。teamLab 说明在现场购买的门票会在网上票价基础上加收 ¥200，Entrance Pass 与 ¥12,000 的 Flexible Pass 都一样。想提前确保时段，也只能网上购票：当天的官方售票网站和馆内自动售票机，只有在该时段还没售罄时才有票。${RECHECKED} 在 teamLab 美术馆官方页面确认。`,
  },
  {
    q: "teamLab Biovortex 京都需要提前购票吗？",
    a: `需要。门票约于参观月份前两个月的 1 日开售，teamLab 官方 FAQ 提醒周末和节假日可能售罄（${RECHECKED} 确认）。普通 Entrance Pass 需指定日期和入场时间购买，提前购票是为了选到想要的时段，而不是为了省钱。teamLab 公布开馆后 9 个月参观人数超过 100 万人，所以周末或节假日的时段最好提前确保。在这里提早购票也不太怕行程变动：在 teamLab 官方售票网站购买的门票，可以直接在二维码门票上更改日期最多 3 次。${CHECKED} 确认。`,
  },
  {
    q: "从京都站怎么去 teamLab 京都？",
    a: `从京都站八条东口步行约 7 分钟。八条口在车站南侧，也就是新干线检票口所在的一侧；这是 ${RECHECKED} 确认的 teamLab 官方时间。乘坐京阪线的话，从七条站步行约 11 分钟。teamLab Biovortex 京都位于南区东九条东岩本町 21-5，所以可以安排在抵达当天入住前的下午，或离开当天早上把行李寄存在车站储物柜后前往。`,
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "京都与 teamLab Biovortex 徒步导览",
    kind: "导览",
    ctaLabel: "查看京都与 teamLab 徒步导览 →",
    why: "跟随导游参观西本愿寺和京都站灯光秀，行程最后一站为 teamLab Biovortex 美术馆。",
  },
  {
    label: "京都站周边酒店",
    kind: "酒店",
    ctaLabel: "查看京都站酒店 →",
    why: "最晚入场时间 19:30、21:00 闭馆；从八条东口步行 7 分钟就能回到酒店。",
  },
  {
    label: "京都一日游：伏见稻荷、岚山与清水寺",
    kind: "一日游",
    ctaLabel: "查看京都一日游 →",
    why: "白天的行程：从京都站八条口一侧出发的导览一日游，和美术馆在同一侧。",
  },
];
const sameDayCards: KlookSameDayCard[] = teamlabKyotoSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都与 teamLab Biovortex 徒步导览",
    ctaLabel: "查看京都徒步导览 →",
    why: "参观美术馆只占一天中的几个小时，这一导览行程主要安排在参观美术馆之前：游览距离不远的西本愿寺和京都站灯光秀，行程最后一站为 teamLab 美术馆。",
  },
  {
    label: "京都站周边酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    why: "最晚入场时间 19:30、21:00 闭馆，晚一些的时段结束后可以步行回去，不必乘公交车；美术馆距车站八条东口步行 7 分钟。",
  },
  {
    label: "京都经典景点巴士一日游",
    ctaLabel: "查看京都经典一日游 →",
    why: "白天的行程：清水寺、金阁寺、伏见稻荷和岚山，在导游带领下一天内游览上述景点，可以在晚上的入场时段前回到市中心。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "入场使用指定时段的二维码，改日期也要在售票网站上操作；提前准备好上网，比依赖车站 Wi-Fi 方便。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = teamlabKyotoTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(kyotoTeamlabBiovortexWalkingTour, LOCALE, {
    title: "京都与 teamLab Biovortex 徒步导览",
    desc: "游览西本愿寺和京都站灯光秀、行程最后一站为 teamLab Biovortex 美术馆的拼团徒步导览，把美术馆排在有导游带领的下午行程最后",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "京都经典景点巴士一日游",
    desc: "清水寺、金阁寺、伏见稻荷和岚山竹林，在导游带领下一天内游览上述景点",
  }),
  withKlookLocale(saganoRomanticTrainTicket, LOCALE, {
    title: "嵯峨野小火车车票",
    desc: "从小火车嵯峨站到小火车龟冈站的单程车票，结账时选择车厢和座位号",
  }),
  withKlookLocale(kyotoKimonoYumeyakata, LOCALE, {
    title: "京都和服租赁：梦馆",
    desc: "超过 500 款花色，并写明三种归还方式：当天 17:30 前返回门店归还、次日 9:00～17:00 归还（需付费），或邮寄归还（需付费）",
  }),
];

const STAY_ZH = [
  { area: "京都站", why: "观光用 100 路和 101 路公交车的起点，有地铁乌丸线，也是从关西机场出发的 HARUKA 的终点站。" },
  { area: "乌丸御池、四条", why: "地铁乌丸线和东西线唯一的换乘站，不乘公交车也能去市区东西两侧。" },
  { area: "祇园、东山", why: "从京都站可乘 100 路公交车，也有东西线三条京阪站和东山站，步行可到清水寺。" },
  { area: "岚山", why: "市营公交车和两条地铁都到不了的住宿区域，由 JR 嵯峨野线和京福岚电连接，可以在一日游人潮到来之前，步行前往竹林和渡月桥。" },
];
const stayAreas = whereToStayKyotoAreas.map((area, i) => withKlookLocale(area, LOCALE, STAY_ZH[i] ?? {}));

const gygListings = [
  {
    ...gygTeamlabBiovortexKyoto,
    title: "teamLab Biovortex 京都",
    what: "美术馆在 GetYourGuide 的商品页，销售日本最大 teamLab 美术馆的指定日期门票",
  },
  {
    ...gygKyotoEntryTickets,
    title: "京都景点门票",
    what: "京都旅游产品中的景点门票专区，这家美术馆和京都其他需购票的景点都在这里",
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "teamLab Biovortex 京都门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTeamlabKyotoTicketsPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            2026 年 12 月 6 日再次核实的官方票价、开放时间和闭馆日。teamLab 在日本规模最大的美术馆，从京都站步行 7 分钟即可抵达。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "官方票价已核实", "9:00～21:00，最晚入场 19:30", "与 Planets、无界比较"].map((t) => (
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
            <strong>teamLab 京都门票</strong>（正式名称 <strong>teamLab Biovortex 京都</strong>，teamLab Biovortex Kyoto）：18 岁及以上成人 <strong>¥3,800</strong>、13～17 岁 <strong>¥2,800</strong>、4～12 岁 <strong>¥1,800</strong>，3 岁及以下免费，现场购票加收 <strong>¥200</strong>。成人票价随日期和时段浮动，所以 ¥3,800 是最低价格；<strong>¥12,000 的 Flexible Pass</strong> 只需指定日期。开放时间 <strong>9:00～21:00（最晚入场 19:30）</strong>，大多数人参观<strong>约 2.5 小时</strong>，<strong>从京都站八条东口步行 7 分钟</strong>，门票约于参观月份前两个月的 1 日开售。以上为 teamLab 官方信息，最近核实日期 {RECHECKED_ISO}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              购买 teamLab 京都指定时段门票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            这家美术馆是 <strong>teamLab Biovortex 京都</strong>，于 <strong>2025 年 10 月 7 日</strong>在南区东九条东岩本町 21-5 开馆：teamLab 在日本规模最大的美术馆，四层、超过 10,000 平方米，展出 50 多件作品，距京都站八条东口<strong>步行 7 分钟</strong>。入场后停留时间不限，但离场后不可再次入场；已公布的闭馆日为 2026 年 12 月 15 日、2027 年 1 月 19 日和 2 月 9 日。京都馆与东京的两家 teamLab 美术馆是不同的场馆，并非把同一展览搬到京都。
          </p>
        </section>

        {/* Q1 — price, directly under the lead answer (C01, 2026-12-06) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>teamLab 京都门票多少钱？</h2>
          <p className={styles.bodyText}>
            teamLab 京都门票成人 ¥3,800（随日期和时段浮动）、13～17 岁 ¥2,800、4～12 岁 ¥1,800，3 岁及以下免费，现场购票加收 ¥200。teamLab 官方票价，{RECHECKED_ISO} 核实。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种", "票价", `说明（${RECHECKED} 核实）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最近核实日期：{RECHECKED_ISO}</strong>，来源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab Biovortex 京都官方页面</a>，页面上说明成人门票采用浮动票价制，随日期和时间而变化。表中金额取自页面内嵌的门票数据，实际付款金额以结账页面为准。其他景点的官方票价请看{" "}
            <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景点门票价格表
            </Link>
            。
          </p>

          <h2 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            网上购票和现场购票价格一样吗？
          </h2>
          <p className={styles.bodyText}>
            <strong>不一样，相差 ¥200。</strong>在现场购买的门票，teamLab 会在网上票价基础上加收 ¥200，Entrance Pass 与 Flexible Pass 都一样。当天仍可在官方售票网站或馆内自动售票机购买，但仅限该时段还没售罄时；因此提前在网上购票既省钱又更有保障。{CHECKED} 核实。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              网上购买 teamLab 京都门票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="买好 teamLab 京都门票了吗？出发前先准备好上网。" />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人／4～12 岁</p>
                <p className={styles.verdictStatValue}>¥3,800 / ¥1,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开放时间</p>
                <p className={styles.verdictStatValue}>9:00～21:00，最晚入场 19:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>京都站步行 7 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Flexible Pass</p>
                <p className={styles.verdictStatValue}>¥12,000，只指定日期</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>要点：</strong>购票时要不仅要选日期，还要选入场时段。成人票是浮动票价，出行日期在日历上显示的金额才是实际票价。如果京都的行程还可能变动，请在 teamLab 官方网站购买，通过官网购买的门票可更改参观日期 3 次。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                购买 teamLab 京都门票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="入场时段前后：前往美术馆、白天行程与住宿" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>位置</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex 京都在哪里？</h2>
          <p className={styles.bodyText}>
            地址是<strong>京都市南区东九条东岩本町 21-5</strong>；最重要的数字是<strong>7 分钟</strong>，也就是 teamLab 公布的从京都站<strong>八条东口</strong>步行的时间。八条口在车站南侧，和新干线检票口在同一侧。乘坐京阪线的话，从七条站步行约 11 分钟。
          </p>
          <p className={styles.bodyText}>
            便利的交通让游客很容易把这家美术馆安排进京都行程。京都的大多数景点都要乘公交车或换乘地铁才能到，这里则可以在抵达当天入住前的下午，或离开当天早上把行李寄存在车站储物柜后步行前往。因此对这个景点来说，<strong>住在京都站周边</strong>比平时更有优势：预约 19:00 入场的游客参观结束后，也不用赶交通工具。其他景点的公交车和两条地铁线路，请看{" "}
            <Link href="/guides/transport/kyoto-transportation" hrefLang="en" style={linkStyle}>
              京都交通攻略（英文）
            </Link>
            ；按同样的标准比较住宿区域，请看{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={linkStyle}>
              京都住宿攻略（英文）
            </Link>
            。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            地址和两个步行时间于 {CHECKED} 核实：车站步行时间取自 teamLab 官方页面，完整地址取自 Klook 的美术馆商品页。美术馆于 2025 年 10 月 7 日开馆，teamLab 称之为其在日本规模最大的美术馆：四层、超过 10,000 平方米，展出 50 多件作品。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>开放时间</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex 京都的开放时间是几点？</h2>
          <p className={styles.bodyText}>
            teamLab Biovortex 京都开放时间为 9:00～21:00，最晚入场时间 19:30，入场后停留时间不限，大多数游客的参观时间约为 2.5 小时；已公布的闭馆日为 2026 年 12 月 15 日、2027 年 1 月 19 日和 2 月 9 日。安排晚上行程时，应以最晚入场时间为准，而不是闭馆时间。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["项目", "内容", "说明"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最近核实日期：{RECHECKED_ISO}</strong>，来源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab Biovortex 京都官方页面</a>（开放时间、最晚入场时间、再次入场、闭馆日、Sketch Factory，均注明可能变动）和
            <a href={OFFICIAL_FAQ_URL} target="_blank" rel="noopener">官方 FAQ</a>（停留时间不限；大多数人约 2.5 小时；「开放时间因季节而异」）。1～2 小时是 Klook 商品页上的建议时间。已公布的 3 个闭馆日之外尚未公布，请在日历上确认出行日期。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>teamLab 京都需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            需要，但提前购票不仅是为了避免门票售罄。入场需指定时段，所以提前购票是为了选到想要的时段，而不是为了省钱。即使行程有变，更改门票日期也很方便：在 teamLab 官方网站购买的门票，最多可更改日期 3 次。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["问题", `teamLab 官方说明（${CHECKED} 核实）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            三个购票渠道的条件并不相同。teamLab 官方售票网站的二维码门票可以改日期 3 次。Klook 支持通过英文购票页面完成支付、支持日本境外发行的银行卡，并建议参观 1～2 小时。GetYourGuide 也销售同一家美术馆的门票，在某个平台的时段已售罄的日子很有用。这家美术馆公布开馆后 9 个月参观人数超过 100 万人，不建议等到当天再买。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看门票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            <KlookLink href={WALKING_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看有导游的京都行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>teamLab 京都和 teamLab 东京，哪个更好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            大多数情况下，根据自己的住宿城市选择即可。这四家是不同的美术馆，不是同一个展览在四个地方展出。京都馆的明显优势在于规模和交通便利性：四家中最大，也是唯一距新干线车站步行 7 分钟以内的一家。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["场馆", "地点", "特色", "开放时间", "成人票价"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            京都的数据于 {CHECKED} 核实；其他三家是本站{" "}
            <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Planets 攻略
            </Link>
            、
            <Link href="/zh-cn/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 无界攻略
            </Link>
            与
            <Link href="/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 长居植物园攻略
            </Link>
            中核实的金额，各自标有核实日期。四家的成人票都按日期定价，所以每个金额都是起价，不是固定票价。
          </p>
        </section>

        <KlookTripPrep
          label="当天其他安排"
          heading="参观 teamLab 前后还能安排哪些行程？"
          intro="参观美术馆只占一天中的几个小时，而且它就在车站旁边，安排在当天行程的第一站或最后一站都很方便。以下是搭配「距新干线检票口步行 7 分钟的指定时段入场」最实用的项目。"
          items={tripPrepItems}
        />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>teamLab 京都怎么购票？</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 teamLab 京都门票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            京都站附近还有两个室内景点：<Link href="/guides/attractions/kyoto-aquarium-tickets" hrefLang="en" style={linkStyle}>京都水族馆（英文）</Link>，以及梅小路公园内的<Link href="/guides/attractions/kyoto-railway-museum-tickets" hrefLang="en" style={linkStyle}>京都铁道博物馆（英文）</Link>。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="搭配 teamLab 美术馆的京都一日游"
          intro="适合安排在指定时段前后的预订：在美术馆内结束的徒步导览、带你游览原本要坐一整天公交车才能走完的四座寺院的导览一日游，以及两个京都经典体验。请打开商品页确认所选日期的余票和当前价格。"
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="晚间参观后住在哪里最方便"
          intro="最晚入场时间 19:30、21:00 闭馆，所以对这家美术馆来说，住在京都站周边最方便：步行回去只要 7 分钟。另外三个区域是为其他行程准备的选择。"
          areas={stayAreas}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide 也有销售"
          intro="购买这家美术馆的门票时，建议同时查看其他购票渠道。teamLab 按日期和入场时间销售这家美术馆的门票，所以在热门日期，重点不是哪个平台更便宜，而是哪个平台还有你想要的时段。"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福冈门票 2026：票价、时间与购票（英文）" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", title: "teamLab Borderless（无界美术馆）门票（2026）：票价、时段预约与购票渠道" },
            { href: "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets", title: "teamLab 长居植物园门票多少钱？成人 ¥1,800" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "京都必去景点（2026）：哪些景点需要提前预约，哪些可以到达后直接游览（英文）" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿（2026）：按线路和公交车比较住宿区域（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租赁（2026）：价格、店铺与包含项目（英文）" },
            { href: "/guides/transport/kyoto-transportation", title: "京都交通攻略（2026）：各景点路线与票价（英文）" },
            { href: "/zh-cn/guides/attractions/japan-attraction-ticket-prices", title: "日本景点门票价格 2026：官方票价与购票规则" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>不仅要选日期，还要选入场时段</h2>
            <p className={styles.ctaBannerDesc}>
              成人门票按日期和时间实行浮动票价，出行日期在日历上的金额才是实际票价。最晚入场时间 19:30，美术馆从京都站步行 7 分钟即可抵达，在官方网站购买的门票可以改日期 3 次。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 teamLab 京都门票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
