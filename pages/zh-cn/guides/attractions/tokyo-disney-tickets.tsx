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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { fujiDayTour, tokyoDisneyTripPrep, tokyoSightseeingBusTour, type KlookSameDayCard } from "../../../../lib/klook-links";
import { cnTokyoDisney } from "../../../../lib/klook-links-zh-cn";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { gygTokyoDisneyResort, gygTokyoDisneySea } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";

/**
 * Mirrors the English page (pages/guides/attractions/tokyo-disney-tickets.tsx) as of
 * 2026-11-01: same sections, tables, CTAs and Klook/GetYourGuide blocks in the same
 * order. Every rule and figure is the English page's (Tokyo Disney Resort's own,
 * read 28 Oct 2026); no figure has been added.
 */

const ROUTE = "/zh-cn/guides/attractions/tokyo-disney-tickets";
const TITLE = "东京迪士尼门票（2026）：价格、在哪买、乐园与海洋怎么选";
const DESC =
  "东京迪士尼门票 2026：成人一日票 ¥8,900 起、按日期浮动，现场不售票，两个月前 14:00 开售。官网还是 Klook、有效期多久，一页看懂。";
// 11 Nov 2026 (R08): mirrors the English page's where-to-buy, validity, Premier Access and Happy Entry
// additions — same official FAQ sources and check dates; no figure added beyond the English page.
const LAST_CHECKED_PRICES = "2026-10-28";
const LAST_CHECKED_RULES = "2026-11-11";

const LOCALE = "zh-cn" as const;
const CHECKED = dateLabel("2026-10-28", LOCALE);
const DISNEY_TICKET_URL = klookFor(cnTokyoDisney.url, LOCALE);
const GYG_SLUG = "zh-cn-tokyo-disney-tickets";

/** The published minimums, by the resort's own age bands. */
const priceRows = [
  { band: "成人", who: "18 岁及以上", price: priceLabel("From ¥8,900", LOCALE) },
  { band: "青少年", who: "12–17 岁——初中、高中年龄", price: priceLabel("From ¥7,400", LOCALE) },
  { band: "儿童", who: "4–11 岁——学龄前与小学年龄", price: priceLabel("From ¥5,300", LOCALE) },
  { band: "幼儿", who: "3 岁及以下", price: priceLabel("Free", LOCALE) },
];

/** Which passports exist, and when each one lets you through the gate. */
const ticketRows = [
  {
    ticket: "一日票",
    entry: "开园时起",
    dates: "每天",
    note: "一天进一座园区，日期与园区在购买时就固定。这是最普通的票。",
  },
  {
    ticket: "After 3 票（节假日限定）",
    entry: "15:00 起",
    dates: "节假日",
    note: "在有销售的日期，以较低票价在傍晚进入其中一座园区。",
  },
  {
    ticket: "After 5 票（工作日限定）",
    entry: "17:00 起",
    dates: "工作日",
    note: "时间最短、最便宜的入园方式，适合工作日晚上去。",
  },
  {
    ticket: "一日双园票（1-Day Park Hopper，期间限定）",
    entry: "—",
    dates: "目前未销售",
    note: "度假区 FAQ 明确表示目前没有销售；同一趟想两座园区都去，就每座园区各买一张票。",
  },
  {
    ticket: "多日票",
    entry: "—",
    dates: "不销售",
    note: "票种相关的 FAQ 表示，不销售涵盖连续两天及以上的票。",
  },
];

/** Operating hours — set per date, not a standing figure. */
const hoursRows = [
  {
    what: "开园与闭园时间",
    detail: "按日期而定。度假区把时间公布在官方运营日历上，而不是固定的营业时间；购票页面也会显示你所选日期的时间。",
  },
  {
    what: "时间提前多久公布",
    detail: "大约五个月。FAQ 表示运营时间约在五个月前于官网公告。",
  },
  {
    what: "这对买票意味着什么",
    detail: "计划入园日期的门票大约在两个月前开售，那时当天的运营时间早已公布好几个月——所以请在买票前先看运营日历，而不是买完才看。如果当天 20:00 闭园，After 5 票就只能玩三小时。",
  },
  {
    what: "提前入园（Happy Entry）",
    detail: "仅限迪士尼酒店住客。东京迪士尼乐园比一般游客早 15 分钟开始入园；东京迪士尼海洋则限梦幻泉乡酒店与观海景酒店（MiraCosta）住客，早 5 到 15 分钟。住宿期间每天（含退房日）可用，入住当天不可用；每人需要园区门票加一张专用入园券（Special Entrance Pass）。",
  },
];

/** Where to buy — first row is the recommendation. Validity from the resort's FAQ. */
const sellerRows = [
  {
    where: "推荐：官网或官方 App（tokyodisneyresort.jp）",
    best: "官网能用你的银行卡支付的人",
    validity: "购买日一年后的同一天",
    note: "可在线变更日期与年龄区分，不收手续费、次数不限（有效期内）——每次按新日期的价格结算。",
  },
  {
    where: "授权的境外在线旅行平台（如 Klook）",
    best: "无法在官网使用境外信用卡付款的游客",
    validity: "入园日一个月后的同一天",
    note: "支持境外银行卡、购票页面易于操作。官网显示售罄时值得再查一次。注意有效期较短。",
  },
  {
    where: "日本国内旅行社与便利店",
    best: "日本居民与已在日本的游客",
    validity: "入园日一个月后的同一天",
    note: "以预约兑换券形式销售。错过日期时，请在兑换券到期前联系出票处。",
  },
  {
    where: "园区入口",
    best: "无——不售票",
    validity: "—",
    note: "东京迪士尼乐园与东京迪士尼海洋现场不销售园区门票。只有迪士尼酒店住客能在酒店买当天的票。",
  },
];

/** In-park app services — first row is the recommendation. */
const accessRows = [
  {
    service: "我们的建议：先用免费的预约排队卡（Standby Pass）与入场抽选（Entry Request）",
    cost: "免费",
    what: "预约排队卡为指定游乐设施分配返回时段；入场抽选每天每个场馆可尝试一次，适用于指定的巡游、表演与角色见面。付费前先用这两项。",
  },
  {
    service: "迪士尼尊享卡（Disney Premier Access）",
    cost: "付费，按次计费，另加园区门票",
    what: "为指定设施预约时段（缩短排队），或为指定巡游与表演预约观赏区。入园后在官方 App 购买，数量有限，可能售罄。",
  },
  {
    service: "普通排队",
    cost: "门票已含",
    what: "所有设施都可以排队体验。",
  },
  {
    service: "40 周年优先卡（Priority Pass）",
    cost: "—",
    what: "免费的优先卡已于 2026 年 8 月 31 日结束。",
  },
];

/** The buying window, the sell-outs and what you can and cannot undo. */
const buyingRows = [
  {
    q: "计划入园日期的门票什么时候开售？",
    a: "每天日本时间 14:00 起，开售两个月后同一天的票——所以 3 月 1 日入园的票，在 1 月 1 日 14:00 开售。如果那个月没有对应的日期，则在下个月 1 日 14:00 开售。",
  },
  {
    q: "一次可以买几张？",
    a: "每笔订单最多十张；当天的张数达到上限后，该日期的销售可能不经预告就停止。",
  },
  {
    q: "园区入口有售票吗？",
    a: "没有。FAQ 明确表示东京迪士尼乐园与东京迪士尼海洋现场不销售园区门票。当天购买只能在官网或官方 App、而且还有名额时才行——如果售罄，就无法入园。",
  },
  {
    q: "有例外吗？",
    a: "迪士尼酒店的住客可以在酒店买当天的票。除此之外，当天购买只有官网与 App；提前购买的话，还有部分旅行社与便利店。",
  },
  {
    q: "可以取消退款吗？",
    a: "不行。因个人原因取消与退款都不受理；关于恶劣天气、地震或其他原因无法在指定日期入园的 FAQ，也指向同一条规定。",
  },
  {
    q: "那可以改日期吗？",
    a: "可以，这是唯一可以灵活调整的地方。线上购买的票可以在有效期内变更日期，指定入园日之前或之后都行，次数不限——每次变更都按新日期的价格结算。变更在官网或 App 上操作，不是在园区。",
  },
  {
    q: "所选日期售罄了，就没机会了吗？",
    a: "不一定。FAQ 表示售罄的票种可能不经预告重新开售；而当其他游客把票改到别的日期，他们改期后空出的名额会重新开放销售。稍后再查一次，往往比想象中有用。",
  },
];

const parkRows = [
  {
    park: "东京迪士尼乐园",
    style: "经典的迪士尼城堡式园区：巡游、烟花、合家同乐的设施",
    suits: "首次到访者、带年幼孩子的家庭、经典迪士尼爱好者",
    note: "去过其他迪士尼的话，园区布局会让你觉得熟悉",
  },
  {
    park: "东京迪士尼海洋",
    style: "航海与水主题；更有东京独有的特色、风格偏成人；园内供酒",
    suits: "成人、情侣、想要不一样体验的回访者",
    note: "正在庆祝 25 周年（2026 年 4 月～2027 年 3 月）",
  },
];

const whoFor = [
  {
    title: "选东京迪士尼乐园的话…",
    desc: "如果带着年幼的孩子，或这是你第一次去迪士尼。园区沿用经典的城堡式布局，有白天的巡游，重心放在合家同乐的设施——轻松、熟悉的一天。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V11l4-3 5 4 5-4 4 3v10z" />
        <path d="M12 21v-5" />
        <path d="M7 11V6l2-2 2 2v2" />
      </svg>
    ),
  },
  {
    title: "选东京迪士尼海洋的话…",
    desc: "如果你想体验其他迪士尼度假区没有的内容，而且是成人或没有带年幼的孩子。迪士尼海洋风格更偏成人，主题港湾是东京独有的，而且——和迪士尼乐园不同——园内供酒。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20" />
        <path d="M5 12V7a7 7 0 0 1 14 0v5" />
        <path d="M4 16c2 1.5 4-1.5 8 0s6-1.5 8 0" />
      </svg>
    ),
  },
  {
    title: "2026 年去？注意周年活动",
    desc: "东京迪士尼海洋正在庆祝 25 周年，期间为 2026 年 4 月到 2027 年 3 月。周年期间的热门日期人更多，而在浮动定价下，那些日期也正是贵的日期——所以请在入园日期两个月前开售时尽快预订。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 5.4 5.6.5-4.2 3.8 1.3 5.7L12 14.8 6.9 17.4l1.3-5.7L4 7.9l5.6-.5z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "先把日期与园区定下来",
    desc: "东京迪士尼的每张票都指定日期与园区，而能在一天内两座都去的一日双园票目前没有销售。两座园区就是两天、两张票。",
  },
  {
    title: "在运营日历上确认那天的时间",
    desc: "运营时间按日期而定，约五个月前公布。它决定了 After 5 票能玩一整个晚上，还是只能玩一小会儿，也决定烟花是否在你的入园时间内。",
  },
  {
    title: "两个月前的日本时间 14:00，在购票页面等候开售",
    desc: "那就是计划入园日期开售的时刻。请换算成自己所在时区记进日历——东京 14:00 是北京时间 13:00——因为每天的名额有上限，销售可能不经预告就停止。",
  },
  {
    title: "境外信用卡无法支付时，可通过 Klook 购买",
    desc: "东京迪士尼度假区官网经常拒绝或拦截境外发行的信用卡。Klook 是官方授权的销售渠道，支持境外银行卡支付，购票页面也易于操作，这也是许多境外游客选它的原因。",
  },
  {
    title: "把电子票二维码绑进官方 App",
    desc: "购票后你会拿到电子票二维码，可以绑定到东京迪士尼度假区官方 App——当天的园内功能也在那里操作。出发前先设置好。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年东京迪士尼乐园门票多少钱？",
    a: `没有单一价格：东京迪士尼度假区明确表示，园区门票按入园日期定价。官方公布的是一日票的最低价——成人（18 岁及以上）¥8,900 起、青少年（12–17 岁）¥7,400 起、儿童（4–11 岁）¥5,300 起、3 岁及以下免费——实际票价在选好日期后才会显示。查阅于 ${CHECKED}。热门日期，特别是迪士尼海洋 25 周年期间的日期，会明显高于最低价。`,
  },
  {
    q: "东京迪士尼乐园门票应该在哪里买？",
    a: "官网能用你的银行卡支付的话，就在东京迪士尼度假区官网或官方 App 买：在那里买的票有效期到购买日一年后的同一天，并可在线免手续费改日期。如果无法在官网使用境外信用卡付款，Klook 这类授权的境外在线旅行平台也卖同样的指定日期一日票，但度假区 FAQ 规定这类票的有效期较短——到入园日一个月后的同一天。两座园区入口都不售票。最后确认：2026-11-11。",
  },
  {
    q: "东京迪士尼乐园门票的有效期多久？",
    a: "在官网或官方 App 购买的园区门票，有效期到购买日一年后的同一天——不是入园日一年后。通过旅行社、便利店或境外在线旅行平台购买的票，有效期到入园日一个月后的同一天。有效期内可以改日期；过期的票即作废。最后确认：2026-11-11。",
  },
  {
    q: "迪士尼尊享卡（Premier Access）是什么？需要买吗？",
    a: "迪士尼尊享卡是园区门票以外的付费服务，可为指定设施预约时段，或为指定表演预约观赏区。入园后在东京迪士尼度假区官方 App 购买，数量有限，可能售罄。不买也可以：所有设施都能排队体验，免费的预约排队卡与入场抽选也仍然可用。免费的 40 周年优先卡已于 2026 年 8 月 31 日结束。最后确认：2026-11-11。",
  },
  {
    q: "东京迪士尼门票什么时候开售？",
    a: `每天日本时间 14:00 起，开售两个月后同一天的票——3 月 1 日入园的票在 1 月 1 日 14:00 开售——如果那个月没有对应的日期，则在下个月 1 日 14:00 开售。每笔订单最多十张，当天张数达到上限后，该日期的销售可能不经预告就停止。查阅于 ${CHECKED}。`,
  },
  {
    q: "东京迪士尼乐园门票的日期可以改吗？",
    a: `日期在购买时固定，但可以变更；不能退款。因个人原因取消与退款都不受理——关于恶劣天气、地震或其他原因无法在指定日期入园的 FAQ，也指向同一条规定。线上购买的票可以在有效期内变更日期，指定日之前或之后都行，次数不限，每次按新日期的价格结算，通过官网或 App 操作，而不是在园区。查阅于 ${CHECKED}。`,
  },
  {
    q: "所选日期售罄了，还能入园吗？",
    a: "无法在现场买票——售罄的日期不能入园。但度假区 FAQ 表示，售罄的园区门票可能不经预告重新开售；而当游客把票改到其他日期，原来的名额会在官网与官方 App 重新开放线上购买。稍后再查是值得的，授权销售渠道也值得查一查。最后确认：2026-11-11。",
  },
  {
    q: "东京迪士尼乐园和迪士尼海洋该选哪一个？",
    a: "一日票只含一座园区，所以要选。东京迪士尼乐园是经典的城堡式园区——巡游与合家同乐的设施，适合首次到访者与带年幼孩子的家庭。东京迪士尼海洋是航海主题，更有东京独有的特色，风格偏成人，园内供酒，并正在庆祝 2026 年 4 月到 2027 年 3 月的 25 周年。第一次带孩子去，选迪士尼乐园；想要与众不同，选迪士尼海洋。",
  },
];

/** The same Klook products as the English page, on the zh-CN locale path. */
const tripPrepItems = [
  withKlookLocale(tokyoDisneyTripPrep[0], LOCALE, {
    label: "舞滨周边酒店",
    ctaLabel: "在 Klook 查看舞滨酒店 →",
    why: "两座园区共用的车站，从东京站坐 JR 京叶线约 15 到 20 分钟——也是迪士尼度假区线单轨电车的起点，让一早入园或看完夜间巡游再走都变得可行。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[1], LOCALE, {
    label: "浦安／新浦安酒店",
    ctaLabel: "在 Klook 查看浦安酒店 →",
    why: "再往外一站，通常比度假区旁的房间便宜，其中许多酒店有酒店自营的免费班车到园区入口——代价是要配合班车时刻表，而不是单轨电车。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[2], LOCALE, {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "羽田的商品页把东京迪士尼度假区列在目的地之中，所以这是直达度假区的机场线路，无需先到市区车站，再拖着行李转车。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[3], LOCALE, {
    label: "成田机场利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    why: "从成田进来的话，同一家利木津巴士运营方开往东京市中心的酒店与车站停靠点，可以托运行李；预订前请确认出行当天的停靠站列表，因为目的地按线路而不同。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[4], LOCALE, {
    label: "Klook 日本流量卡（eSIM）",
    ctaLabel: "在 Klook 查看流量卡方案 →",
    why: "你的门票是绑定在东京迪士尼度假区官方 App 里的二维码，当天的园内功能也在 App 里操作——如果手机只能连酒店 Wi-Fi，入园后这些功能都用不了。",
  }),
];

/** jtk-20261203-04: same-day cards under the Klook Disney button — Maihama hotels (6.5%), Haneda limousine bus (5%), Klook eSIM (20%). */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrepItems[0], kind: "酒店", why: "两座园区共用的车站。住在这里，开园前和夜间巡游后都不必再从东京站往返 15 到 20 分钟。" },
  { ...tripPrepItems[2], kind: "机场巴士", why: "羽田的商品页把东京迪士尼度假区列在目的地之中，抵达当天就能带着托运行李直接到度假区。" },
  { ...tripPrepItems[4], kind: "eSIM", why: "门票是官方 App 里的二维码，当天园内的功能也都在 App 里使用。" },
];

const tourItems = [
  withKlookLocale(fujiDayTour, LOCALE, {
    title: "东京出发富士山一日游",
    desc: "一整天的巴士行程，前往富士山五合目、河口湖与忍野八海，当天晚上回到东京",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "东京观光巴士一日游",
    desc: "带导览的环线行程，游览皇居庭园、浅草与东京晴空塔，提供多语种语音导览",
  }),
];

const trail: Crumb[] = [
  { href: "/zh-cn/guides/attractions", label: "日本景点门票" },
  { label: "东京迪士尼门票" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function CnTokyoDisneyTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            东京迪士尼门票（2026）： <br />价格、在哪买、乐园与海洋怎么选
          </h1>
          <p className={styles.heroSubtitle}>
            门票需指定日期，价格随日期浮动，现场不售票，且不能退款。这篇攻略说明一张门票多少钱、在哪里买、计划入园日期的门票什么时候开售，
            以及该选哪一座园区。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "官方票价与规定", "两个月前开售", "境外银行卡可通过 Klook 支付"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Lead paragraph */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026 年<strong>东京迪士尼门票</strong>的成人一日票 <strong>¥8,900</strong> 起，12–17 岁
            <strong>¥7,400</strong> 起，4–11 岁 <strong>¥5,300</strong> 起（3 岁及以下免费），实际票价按入园日期而定。
            两座园区入口都不售票，需要通过东京迪士尼度假区官网或官方 App 购票。如果官网无法使用你的银行卡付款，也可以通过 Klook 等授权渠道购买。
            门票在<strong>两个月前、每天日本时间 14:00</strong>开售。
            一张票只含一个日期、一座园区：东京迪士尼乐园适合第一次去和带年幼孩子的游客，东京迪士尼海洋适合成人，并正值 25 周年（2026 年 4 月～2027 年 3 月）。
          </p>
          <p className={styles.bodyText}>
            售罄的日期无法入园，不能退款，有效期内可以不限次数改日期。票价与年龄区分查阅自度假区门票页（{CHECKED}）；有效期与园内规定查阅自官方
            FAQ（2026 年 11 月 11 日）。还在安排东京其他行程？可以对比我们的{" "}
            <Link href="/zh-cn/guides/attractions/teamlab-tokyo-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              东京 teamLab 门票对比
            </Link>
            与{" "}
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo" style={{ color: "var(--text)", fontWeight: 600 }}>
              东京必玩攻略
            </Link>
            。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日票</p>
                <p className={styles.verdictStatValue}>成人 ¥8,900 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>定价</p>
                <p className={styles.verdictStatValue}>按入园日期浮动</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开售</p>
                <p className={styles.verdictStatValue}>两个月前，日本时间 14:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>现场售票</p>
                <p className={styles.verdictStatValue}>两座园区都没有</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>结论：</strong>选好园区与日期，在运营日历上确认那天的时间，然后在两个月前开售时买下。
              没有退款，但线上购买的票可以不限次数改日期。如果官网无法使用你的境外信用卡支付，Klook 是官方授权的销售渠道，
              支持境外银行卡支付，并发送可以绑进官方 App 的二维码。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看东京迪士尼门票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
            </div>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            {/* jtk-20261203-04: same-day bookings right under the Klook Disney button. */}
            <KlookSameDayCards heading="迪士尼当天一起预订：舞滨酒店、机场利木津巴士、eSIM" cards={sameDayCards} locale="zh-cn" />
            <NextBookingBlock region="tokyo" locale="zh-cn" />
          </div>
        </div>

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo-disney" />

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>门票价格<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>2026 年东京迪士尼乐园门票多少钱？</h2>
          <p className={styles.bodyText}>
            成人 ¥8,900 起——而这个“起”字很关键。东京迪士尼度假区表示园区门票采用浮动定价、费用按入园日期而不同，
            所以公布的数字只是最低票价，并非固定票价。当天的实际票价，要在官方购票页选好日期后才会出现。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["年龄段", "适用对象", "一日票（一座园区）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.band}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后确认：{LAST_CHECKED_PRICES}</strong> · 出处：https://www.tokyodisneyresort.jp/en/ticket/index.html（票价）、
            https://faq-en.tokyodisneyresort.jp/（规定）。{" "}
            公布的最低价与年龄区分取自官方园区门票页，查阅于 {CHECKED}；浮动定价的规定来自度假区官方 FAQ 的说明。
            这里不列上限，因为度假区没有公布固定的上限——周末或迪士尼海洋 25 周年期间的日期，会明显比最低价贵。
            东京其他指定日期的门票（每项都附查阅日期）请见我们的{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景点门票价格总表（英文）
            </Link>
            。
          </p>
        </section>

        {/* Q2 — which ticket */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票种<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京迪士尼该买哪一种票？</h2>
          <p className={styles.bodyText}>
            玩一整天买一日票，只想要晚上就买晚间票，两座园区都想去就买两张票——能在一天内玩两座的一日双园票
            目前没有销售，多日票则完全不销售。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种", "入园时间", "日期", "内容"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.entry}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            票种、入园时间与一日双园票目前的状态，均来自度假区官方 FAQ 的说明，查阅于 {CHECKED}。计划入园当天有哪些票种
            在售，要看日期——期间限定的票会随度假区的活动推出或结束——所以上表是票种的大致情况，而不是固定的清单。
          </p>
        </section>

        {/* Q3 — hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>营业时间<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京迪士尼的营业时间是几点到几点？</h2>
          <p className={styles.bodyText}>
            没有固定的营业时间可以列：度假区按日期设定，并约在五个月前公布在官方运营日历上。这比门票开售还早，
            这一点很有用：购票前就能查到园区当天的开放时间。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", `度假区公布的内容（查阅于 ${CHECKED}）`].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后确认：{LAST_CHECKED_RULES}</strong> · 出处：https://faq-en.tokyodisneyresort.jp/（运营时间）、
            https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html（Happy Entry）。Happy Entry 并不保证能多玩 15 分钟：
            度假区说明，人多时酒店专用入口的入园可能需要时间。
          </p>
        </section>

        {/* Where to buy — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购买渠道<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京迪士尼乐园门票应该在哪里买？</h2>
          <p className={styles.bodyText}>
            官网能用你的银行卡支付，就在东京迪士尼度假区官网或官方 App 买——在那里买的票从购买日起有效一年。无法在官网使用境外信用卡付款的话，
            Klook 这类授权的境外销售渠道也卖同样的指定日期门票，有效期到入园日一个月后。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["购买渠道", "适合谁", "有效期至", "备注"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sellerRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后确认：{LAST_CHECKED_RULES}</strong> · 出处：
            https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/（有效期）及度假区关于园区门票的 FAQ（现场不售票、当天购买、迪士尼酒店例外）。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              官网无法用你的卡支付？在 Klook 查看 →
            </KlookLink>
          </div>
        </section>

        {/* Q4 — the booking window, sell-outs and refunds, then the CTA stack. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>开售时间<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京迪士尼门票一定要提前买吗？</h2>
          <p className={styles.bodyText}>
            是的，而且度假区已取消现场售票等其他购票方式：东京迪士尼乐园与东京迪士尼海洋现场完全不售园区门票。计划入园日期的门票会在
            <strong>两个月前、每天日本时间 14:00</strong> 开售——也就是北京时间 13:00——每天的名额有上限，售罄后
            销售可能不经预告就停止。遇到周末、日本法定节假日或迪士尼海洋 25 周年期间的日期，要在开售时立即购票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["问题", `度假区公布的内容（查阅于 ${CHECKED}）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyingRows.map((row) => (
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
            因为名额除了按天分配、也按销售渠道分配，在一个渠道售罄的日期，值得到另一个渠道查查看——而官网无法使用
            境外信用卡支付时，第三方平台也是解决办法：
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京迪士尼门票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
          </div>
        </section>

        {/* Q5 — which park */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>乐园与海洋对比<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>迪士尼乐园还是迪士尼海洋？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            一张票、一座园区——而一日双园票没有销售，所以只能选其中一座，而不是决定先去哪一座。
            喜欢经典城堡主题或带年幼的孩子，选迪士尼乐园；想体验其他地方没有的迪士尼园区，又正好赶上 25 周年，选迪士尼海洋。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["园区", "整体特点", "适用人群", "备注"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parkRows.map((row) => (
                    <tr key={row.park}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.park}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.style}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.suits}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            以上是帮你做决定的概括描述——两座园区都很大，都是整天的行程。去园区就要从城市观光中留出一整天，所以通常会
            排在行程前段：在我们的{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={{ color: "var(--text)", fontWeight: 600 }}>
              东京五天行程（英文）
            </Link>
            里，它排在第四天。
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>适合谁<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>哪一座园区适合你？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            不管选哪一座，都请先规划路线——从东京市中心前往度假区需要乘坐一段电车。我们的{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--red)", fontWeight: 600 }}>
              东京交通攻略（英文）
            </Link>{" "}
            整理了去那里会用到的电车、地铁与 IC 卡。
          </p>
        </section>

        {/* Premier Access — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>缩短排队<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>需要买迪士尼尊享卡（Premier Access）吗？</h2>
          <p className={styles.bodyText}>
            不需要。迪士尼尊享卡是入园后在官方 App 购买的付费服务，所有设施都仍然可以排队体验。免费的 40 周年优先卡已于 2026 年 8 月 31 日结束；
            免费的预约排队卡与入场抽选仍然可用。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["服务", "费用", "作用"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后确认：{LAST_CHECKED_RULES}</strong> · 出处：
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b0/、
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b8/。迪士尼尊享卡的价格按设施或表演而定，显示在 App 中；
            我们没能在度假区官方页面上读到的数字，就不写出来。
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>预订步骤<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京迪士尼门票怎么买？</h2>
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
        </section>

        {/* Klook: the stay and the days either side. */}
        <KlookTripPrep
          label="园区日的前后"
          heading="要住在东京迪士尼度假区附近吗？"
          intro="如果入园日期是周末或周年活动期间，值得住在度假区附近——度假区从东京站坐 JR 京叶线约 15 到 20 分钟，开园前要通勤一次、夜间巡游后再通勤一次。住在舞滨或再远一站，就省下了当天往返的时间。"
          items={tripPrepItems}
        />
        {/* Added 12 Nov 2026: link to the English hotel guide (no translation yet). */}
        <p className={styles.bodyText}>
          正在挑选饭店的话，
          <Link href="/guides/attractions/tokyo-disney-hotels" style={{ color: "var(--red)", fontWeight: 600 }}>
            东京迪士尼饭店指南（英文）
          </Link>
          比较了迪士尼饭店、官方饭店和合作饭店前往园区的方式、“欢乐入园”，以及开放预订的时间（迪士尼饭店为 4 个月前）。
        </p>

        {/* Foreign card / Klook explainer */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>境外信用卡<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>可以用境外信用卡买东京迪士尼门票吗？</h2>
          <p className={styles.bodyText}>
            在官网上常常不行。东京迪士尼度假区官网是主要的购票渠道，但它经常拒绝或拦截境外发行的信用卡——这是境外游客
            经常遇到的麻烦；而当你要买的东西只在两个月前的某一刻开售时，问题就更严重。
          </p>
          <p className={styles.bodyText}>
            <strong>Klook 是东京迪士尼度假区官方授权的销售渠道。</strong>它支持境外银行卡支付、购票页面易于操作，并发送可以
            绑定到东京迪士尼度假区官方 App 的电子票二维码。这个组合——支持境外卡，加上可以绑进 App 的二维码——就是它成为
            境外游客常用的购票方式的原因。如果你同时在安排东京其他行程，我们的{" "}
            <Link href="/zh-cn/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              SHIBUYA SKY 门票攻略
            </Link>{" "}
            讲的是另一个指定日期、通过第三方平台更好订的预约。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* Klook tours in the same city. */}
        <KlookTourPicks
          heading="同一座城市出发的一日游"
          intro="去园区就是一整天，所以多数人是在东京行程中安排一天去迪士尼，而不是围绕迪士尼安排整周。下面两个行程可以安排在不去园区的日子，而且和门票在同一个 Klook 账号里结算。"
          tours={tourItems}
        />

        {/* A second authorized-reseller route. */}
        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide 上的同款门票"
          intro="东京迪士尼现场不售票，所选日期一旦售罄就无法入园，所以如果某个日期在一个平台已经售罄，就只能另找渠道。GetYourGuide 也销售一日票，迪士尼乐园与迪士尼海洋都有——确定日期前，值得多开一个标签页查查看。"
          listings={[gygTokyoDisneyResort, gygTokyoDisneySea]}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京五天行程（2026）：逐日安排（英文）" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "日本乐高乐园门票（2026）：票价、营业时间与值不值得（英文）" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "吉卜力公园门票（2026）：票价、开售时间与境外购买方式（英文）" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "东京机场利木津巴士（2026）：成田与羽田的票价、时间与停靠站（英文）" },
            { href: "/guides/attractions/sanrio-puroland-tickets", title: "三丽鸥彩虹乐园门票（2026）：票价、浮动定价与预订方式（英文）" },
            { href: "/guides/attractions/fuji-q-highland-tickets", title: "富士急乐园门票（2026）：一日券票价、Q Pack 与交通方式（英文）" },
            { href: "/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "东京华纳兄弟哈利·波特影城门票（2026）：票价与预订方式（英文）" },
            { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", title: "SHIBUYA SKY（涩谷天空）门票（2026）：票价、最佳时段与预约方式" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/guides/transport/tokyo-transportation", title: "东京交通全攻略（2026）：电车、地铁与 IC 卡（英文）" },
            { href: "/zh-cn/guides/attractions", title: "日本景点门票攻略（2026）：官方票价、预约方式与一日游 →" },
            { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城门票与快速通行证（2026）：该买哪一种" },
            { href: "/guides/attractions/sumo-tokyo-tickets", title: "东京看相扑（2026）：大相扑正式比赛门票与晨练参观（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>提前确定东京迪士尼的入园日期</h2>
            <p className={styles.ctaBannerDesc}>
              现场不售票，所选日期一旦售罄就无法入园，而门票在入园日两个月前的日本时间 14:00 开售。Klook 是官方授权的销售渠道，
              接受境外信用卡，并发送可以绑定到官方 App 的二维码。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京迪士尼门票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
