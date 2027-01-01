import KlookTripPrep from "../../../../components/KlookTripPrep";
import ContactlessPaymentIntl, {
  SOURCES,
  WISE_REL,
  WISE_URL,
  LA,
  contactlessDates,
  guideLinker,
  relatedFor,
  tripPrepItems,
  type ContactlessCopy,
} from "../../../../components/ContactlessPaymentIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";

/**
 * Simplified Chinese edition of /guides/money/contactless-payment-japan (task jtk-20270102-TR03).
 * The same sections, tables, figures, check dates, sources and partner links as the English page;
 * the layout is components/ContactlessPaymentIntl.tsx.
 *
 * Title: "非接触式支付" with 信用卡 — the term Singapore / Malaysia readers and the zh-cn ic-cards-japan
 * and wise-card-japan editions use (Toei and Tokyo Metro pages as summarised in Chinese results;
 * triptojapan.com/zh; checked 2 Jan 2027), not 闪付. Body: 交通卡, 闸机, 充值, 东京地铁（Tokyo Metro）.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/contactless-payment-japan";
const D = contactlessDates(LOCALE);
const G = guideLinker(LOCALE);
const X = { target: "_blank", rel: "noopener" } as const;

const TITLE = "日本能用信用卡非接触式支付吗？2026 地铁、JR、便利店";
const H1 = "日本可以用信用卡非接触式支付吗？地铁、JR 与便利店 2026";
const DESC =
  "日本信用卡非接触式支付：便利店与东京地铁等 729 个车站闸机可用 Visa、Mastercard、JCB、Amex 拍卡，JR 东日本闸机不行。按地点整理。";

const faq = [
  {
    q: "日本可以用非接触式支付的银行卡吗？",
    a: `可以。便利店和大型连锁店接受非接触式支付的 Visa、Mastercard、JCB 和 American Express；7-Eleven 的付款说明页除了这 4 种，还列出 Diners Club、Discover，以及可用于非接触式支付的 Apple Pay 和 Google Pay。乘车方面，同一张卡可以通过东京地铁（Tokyo Metro）、都营和另外 9 家关东运营商共 729 个车站的闸机（2026 年 3 月 25 日起）；Visa 日本的拍卡乘车名单也列出大阪地铁、南海、JR 九州和福冈市地铁，但没有 JR 东日本。JNTO 提醒，小型商店可能只收日元现金。商店信息于 ${D.nov} 核实；铁路名单于 ${D.tap} 核实。`,
  },
  {
    q: "在日本用哪种非接触式支付银行卡最好？",
    a: `有非接触式支付标志、且不收境外交易手续费的卡都可以。手续费比卡组织更重要：7-Eleven 的付款说明页列出 Visa、Mastercard、JCB、American Express、Diners Club 和 Discover（${D.nov} 核实），东京地铁的拍卡乘车（Tap to Ride）接受信用卡、借记卡、预付卡，或绑定了卡的智能手机（${D.tap} 核实）。每次拍卡都以日元扣款，所以会加收汇率差价的卡，每坐一次就加收一次。`,
  },
  {
    q: "在日本可以用信用卡买地铁车票吗？",
    a: `在东京地铁的售票机买不到普通车票：东京地铁 FAQ 说明，售票机只能用信用卡购买铁路通票，不能购买普通车票、优惠车票，也不能给 IC 卡充值。取而代之的是，非接触式支付的信用卡本身就是车票：在东京地铁全线（成人票价，与纸质车票相同）、都营和另外 9 家关东铁路（2026 年 3 月 25 日起共 729 个车站）、大阪地铁和福冈市地铁，在闸机上拍卡即可。东京地铁通票（24/48/72 小时）出发前在网上购买，可以用信用卡付款。${D.situation} 核实。`,
  },
  {
    q: "在日本坐电车可以用 Visa 卡拍卡吗？",
    a: `地铁和大多数私铁可以，JR 东日本不行。东京地铁说明，东京地铁、都营、东急、京王、京急、小田急、小田急箱根、西武、东武、相铁和横滨港未来线这 11 家关东运营商，自 2026 年 3 月 25 日起在 54 条线路、729 个车站开始互通拍卡乘车（Tap to Ride），适用线路和车站因运营商而异。运营山手线和成田特快的 JR 东日本不在其中。东武公布的条件（${D.checked} 核实）：出发站和到达站都必须支持这项服务，仅限成人票价，一张卡限一人。东京地铁公告于 ${D.nov} 核实。东京以外，大阪地铁表示自 2024 年 10 月 29 日起全站接受非接触式支付银行卡，南海为 105 个车站中的 97 个，福冈市地铁为全部 36 个车站（每日上限 ¥640），JR 九州为福冈地区 92 个车站（运营商公布的数字，${D.checked} 核实）。`,
  },
  {
    q: "还需要 Suica 卡吗？",
    a: `坐 JR 东日本列车和大多数公交车时需要：所有运营商都接受的拍卡方式只有交通卡。游客可以购买 Welcome Suica（¥1,000–¥10,000，含购买当天 28 天有效，不可退款，JR 东日本表示不能用信用卡充值）或 TOURIST PASMO（羽田 ¥1,000–¥10,000、成田 ¥2,000，28 天有效，无押金，不可退款），也可以把 Suica 或 PASMO 添加到 Apple 钱包。PASMO PASSPORT 已停售：PASMO 表示其使用规则已于 2024 年 10 月 4 日废止。${D.nov} 核实。`,
  },
];

const copy: ContactlessCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本信用卡非接触式支付" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "Visa、Mastercard、JCB、Amex 和 Suica：在便利店哪种拍卡支付可用，哪些闸机可以用信用卡通过，以及哪些地方仍需要日元。",
  badges: ["按运营商逐一整理", "适合外国游客"],
  answer: {
    bold:
      "可以。在日本的便利店和大型连锁店可以使用非接触式支付的 Visa、Mastercard、JCB 和 American Express 银行卡；自 2026 年 3 月 25 日起，同一张卡还能通过关东 11 家铁路共 729 个车站的闸机，包括东京地铁全线和都营地铁。JR 东日本的闸机（山手线、成田特快）不能拍信用卡，东京地铁的售票机也不能用信用卡购买普通车票：在闸机上，卡本身就是车票。",
    after: "寺庙、路边摊和大多数公共巴士仍需要日元或交通卡。",
    headers: ["地点", "非接触式支付银行卡", "运营商的说明"],
    rows: [
      ["结论", "商店和东京大多数地铁闸机可用", "JR 东日本闸机、在地铁售票机购买普通车票，以及大多数寺庙、路边摊和公共巴士不可用"],
      ["便利店（7-Eleven、Lawson、FamilyMart）", "可以", "7-Eleven 列出非接触式支付可用 Visa、Mastercard、JCB、American Express、Diners Club、Discover，以及 Apple Pay 和 Google Pay；银联不支持非接触式支付"],
      ["东京地铁和都营地铁的闸机", "可以", "东京地铁全线可用拍卡乘车（Tap to Ride）（从中野站上车时除外），仅限成人票价，一张卡限一人；2026 年 3 月 25 日起关东 11 家运营商、729 个车站"],
      ["在东京地铁售票机购买地铁车票", "不可以", "在售票机用信用卡只能购买铁路通票，不能购买普通车票，也不能给 IC 卡充值。请改在闸机上拍卡"],
      ["JR 东日本闸机（山手线、中央线、成田特快）", "不可以", "JR 东日本不在 11 家运营商之内；请使用 Suica、PASMO 或纸质车票"],
      ["新干线和成田特快车票", "可以刷卡，不能拍卡进站", "JNTO：这些车费可以用银行卡支付：在售票机、售票柜台或网上付款，而不是在闸机上"],
      ["大阪地铁、南海、福冈市地铁的闸机", "可以", "大阪地铁全站、南海 105 个车站中的 97 个、福冈全部 36 个车站（运营商公布的数字，2026 年 10 月 23 日）"],
      ["百货商店、连锁餐厅、酒店", "通常可以", "JNTO：国际银行卡在全国普遍可用"],
      ["公共巴士", "大多不行", "交通卡或刚好的现金；只有 stera transit 名单上的线路可以拍银行卡"],
      ["寺庙、神社、路边摊、小餐馆", "不可以：请准备日元", "JNTO：小型商店可能只收现金；寺庙的参拜费大多为数百日元"],
    ],
    sources: (
      <>
        最后核实：{D.situation} ·{" "}
        <a href={SOURCES.tapToRide} {...X}>tokyometro.jp Tap to Ride</a> ·{" "}
        <a href={SOURCES.tokyoMetro} {...X}>东京地铁（11 家运营商、729 个车站）</a> ·{" "}
        <a href={SOURCES.tokyoMetroCardFaq} {...X}>东京地铁 FAQ（售票机）</a> ·{" "}
        <a href={SOURCES.sevenEleven} {...X}>7-Eleven 店内付款</a> ·{" "}
        <a href={SOURCES.jntoCards} {...X}>JNTO 信用卡</a>。大阪、南海和福冈各行为 {D.checked} 核实的运营商数字。
      </>
    ),
    cta: "坐 JR 东日本和公交车：在 Klook 购买 Suica →",
  },
  where: {
    h2: "在日本哪些地方可以用哪种付款方式？",
    intro: (
      <>
        商店和东京大多数地铁用非接触式支付银行卡，JR 东日本和公交车用交通卡，寺庙、路边摊和小餐馆则准备一些日元。Visa 日本的拍卡乘车名单（2026 年 5
        月）也列出大阪地铁、南海、JR 九州和福冈市地铁。下表按付款方式整理；需要多少日元，请看
        <G to="/guides/money/cash-vs-card-japan">现金与银行卡指南</G>。
      </>
    ),
    methodHeader: "付款方式",
    columns: ["便利店", "连锁店与百货商店", "电车", "公交车", "寺庙与神社", "路边摊与小餐馆"],
    rows: [
      {
        method: "结论",
        cells: [
          "拍银行卡或交通卡",
          "拍银行卡",
          "交通卡所有运营商都能用；银行卡可用于关东 11 家运营商，JR 东日本不行",
          "交通卡；银行卡仅限部分线路",
          "准备日元",
          "准备日元",
        ],
      },
      {
        method: "非接触式支付银行卡（Visa、Mastercard、JCB、Amex），或绑定该卡的 Apple Pay／Google Pay",
        cells: [
          "可以：7-Eleven 列出 Visa、Mastercard、JCB、Amex、Diners Club、Discover、Apple Pay 和 Google Pay",
          "通常可以",
          "东京地铁、都营和另外 9 家关东运营商（729 个车站）、大阪地铁、南海、福冈市地铁；JR 东日本不行",
          "部分线路：请在 stera transit 名单中确认运营商",
          "不一定：请在入口确认",
          "往往不行：JNTO 表示小型商店可能只收日元现金",
        ],
      },
      {
        method: "交通卡：Suica、PASMO、Welcome Suica、TOURIST PASMO（实体卡或 Apple／Google 钱包）",
        cells: [
          "可以：7-Eleven 列出 Suica、PASMO 和另外 7 种 IC 卡",
          "有 IC 标志的地方",
          "可以，全国 IC 卡互通网络，包括 JR 东日本",
          "可以，IC 卡区域的公交车",
          "不一定：请在入口确认",
          "有时可以",
        ],
      },
      {
        method: "现金（日元）",
        cells: ["可以（全自助收银机除外，7-Eleven）", "可以", "可以，在售票机", "可以", "可以：参拜费大多为数百日元（JNTO）", "可以"],
      },
      {
        method: "扫码支付（Alipay+、WeChat Pay、PayPay）",
        cells: ["7-Eleven 可以", "因连锁店而异", "不可以", "不可以", "不一定", "因店而异"],
      },
    ],
    sources: (
      <>
        最后核实：{D.nov}。资料来源：
        <a href={SOURCES.sevenEleven} {...X}>7-Eleven 店内付款</a>、
        <a href={SOURCES.tokyoMetro} {...X}>东京地铁（Tap to Ride，11 家运营商）</a>、
        <a href={SOURCES.stera} {...X}>stera transit 运营商名单（三井住友卡）</a>、
        <a href={SOURCES.welcomeSuica} {...X}>JR 东日本 Welcome Suica</a>、
        <a href={SOURCES.touristPasmo} {...X}>TOURIST PASMO</a>、
        <a href={SOURCES.jntoFaq} {...X}>JNTO FAQ</a>、
        <a href={SOURCES.jntoBudget} {...X}>JNTO 省钱旅行建议</a>。大阪、南海和福冈的车站数于 {D.checked} 核实。东京地铁公告与
        <a href={SOURCES.visaTransit} {...X}>Visa 日本拍卡乘车名单</a>于 {D.tap} 再次核实。
      </>
    ),
  },
  best: {
    h2: "在日本用哪种非接触式支付银行卡最好？",
    bold:
      "有非接触式支付标志、且不收境外交易手续费的卡都可以。东京地铁的拍卡乘车接受支持非接触式支付的信用卡、借记卡和预付卡，或绑定了卡的智能手机，所以手续费比卡组织更重要。",
    rest: (
      <>
        每次拍卡都以日元扣款，所以会加收汇率差价的卡，每坐一次就加收一次；各张卡的手续费请看
        <G to="/guides/money/best-travel-card-japan">日本旅游银行卡推荐</G>的比较。
      </>
    ),
  },
  nextStep: {
    label: "下一步",
    h2: "到达之前：手机上网和机场列车",
    intro: "用手机拍卡付款、给手机 Suica 充值，从入境大厅开始就需要手机上网。旅程的第一笔车费是机场列车，可以在出发前提前购票。",
    cards: [
      {
        kind: `eSIM：输入代码 ${SIMBYE_DISCOUNT_CODE} 享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `出发前提前安装 eSIM，过入境审查时地图、乘车 App 和酒店入住就能用。通过这个链接，所有套餐都会自动使用 ${SIMBYE_DISCOUNT_PERCENT}% 折扣码。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）的流量，可以和门票、机场接送在同一个 Klook 结账流程中购买。",
        cta: "查看 Klook eSIM 套餐 →",
      },
      {
        kind: "成田机场 → 东京",
        title: "京成 Skyliner 车票",
        why: "从成田到日暮里和上野最快的列车；出发前购票，到达后可以直接去站台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "关西机场 → 大阪／京都",
        title: "JR HARUKA 机场特急",
        why: "从关西机场直达天王寺、新大阪和京都，是可以在到达前先买好的车票。",
        cta: "查看 HARUKA 车票 →",
      },
    ],
    note: "以上链接前往 Klook 和 Simbye，两家会向我们支付佣金，你无需支付额外费用。价格及产品供应情况以各平台公布的信息为准，请在商品页面选择你的出行日期确认。",
  },
  subway: {
    label: "地铁车票",
    h2: "在日本可以用信用卡买地铁车票吗？",
    bold:
      "在东京地铁的售票机买不到普通车票。不过在关东 11 家铁路的 729 个车站，非接触式支付的信用卡本身就是车票，收取与纸质车票相同的成人票价，所以很少需要另外买票。",
    rest:
      "东京地铁 FAQ 说明，售票机只能用信用卡购买铁路通票，不能购买普通车票、优惠车票，也不能给 IC 卡充值；要用信用卡付车费，就在闸机上拍卡（Tap to Ride）。东京地铁还补充：不适用儿童票价，一张卡只能一人使用，在东京地铁与都营线路之间换乘可减 ¥70，从中野站上车时不能使用这项服务。",
    headers: ["车费的付款方式", "可以用信用卡吗？", "运营商的说明"],
    rows: [
      ["结论", "在闸机上直接拍卡", "东京地铁、都营和另外 9 家关东运营商（729 个车站）、大阪地铁、南海大多数车站和福冈市地铁：不需要车票"],
      ["东京地铁售票机的纸质普通车票", "不可以：用硬币或纸币", "东京地铁 FAQ：信用卡只能购买铁路通票，不能购买普通车票或优惠车票"],
      ["在售票机给 Suica／PASMO 充值", "不可以：用现金", "东京地铁 FAQ 排除 IC 卡充值；JR 东日本对 Welcome Suica 也有同样的说明"],
      ["粉色多功能售票机的铁路通票", "可以", "东京地铁 FAQ 唯一允许在售票机使用信用卡的情况"],
      ["东京地铁通票（24/48/72 小时）", "可以：出发前在网上购买", "购票时付款，到车站之前就已付清"],
    ],
    sources: (
      <>
        最后核实：{D.situation}。资料来源：
        <a href={SOURCES.tapToRide} {...X}>东京地铁 Tap to Ride（票价与条件）</a>、
        <a href={SOURCES.tokyoMetroCardFaq} {...X}>东京地铁 FAQ（售票机的信用卡）</a>、
        <a href={SOURCES.tokyoMetroTapToRide} {...X}>东京地铁车票与 Tap to Ride</a>、
        <a href={SOURCES.tokyoMetro} {...X}>东京地铁（11 家运营商、729 个车站）</a>。
      </>
    ),
  },
  visa: {
    h2: "在日本坐电车可以用 Visa 卡拍卡吗？",
    bold:
      "东京地铁、都营和另外 9 家关东铁路（729 个车站）、大阪地铁（全站）、南海（105 个车站中的 97 个）和福冈市地铁（全部 36 个车站）可以；运营山手线和成田特快的 JR 东日本不行。",
    rest: (
      <>
        这种方式只能支付成人票价，而且一张卡只限一位乘客，所以儿童仍需要交通卡。其他接受 Visa 拍卡的铁路、公交车和渡轮，三井住友卡的 stera transit
        名单统计为 46 个都道府县共 237 项（2026 年 10 月底）。各运营商的细节见下方表格；坐地铁时，可以比较每次拍卡与
        <G to="/guides/attractions/tokyo-subway-ticket">东京地铁通票</G>，JR 方面请看
        <G to="/guides/transport/tokyo-transportation">东京交通攻略</G>。
      </>
    ),
  },
  bookingLead: "用手机拍卡付款时，手机需要上网才能使用地图、车票和乘车记录。到达前先准备好手机上网。",
  bookFirst: (
    <>
      先买哪一项：先买机场交通，因为那是旅程的第一段；然后是日期无法更改的指定时段门票，因为这些时段最先售罄。买东京地铁通票还是每次拍卡，可以在确定每天坐几次之后，到
      <G to="/guides/attractions/tokyo-subway-ticket">东京地铁通票</G>页面判断。
    </>
  ),
  networks: {
    label: "各条线路",
    h2: "在东京坐电车可以拍信用卡吗？",
    intro:
      "东京地铁、都营和另外 9 家关东铁路可以：按东京地铁的数字，自 2026 年 3 月 25 日起共 54 条线路、729 个车站；JR 东日本（山手线、中央线、成田特快）不行。从车站本身看不出哪里可以，所以把交通卡留在酒店之前，请先确认要坐的是哪家运营商。",
    headers: ["线路", "闸机可以拍信用卡吗？", "运营商的说明"],
    rows: [
      ["东京地铁和都营地铁", "可以", "两者都属于 2026 年 3 月 25 日（星期三）开始互通拍卡乘车（Tap to Ride）的关东 11 家铁路运营商，覆盖 54 条线路、729 个车站。东京地铁此前还另外宣布自 2026 年春季起在自家全线提供这项服务。"],
      ["东急、京王、京急、小田急、小田急箱根、西武、东武、相铁、横滨港未来线", "可以", "同一批 11 家运营商中的其余几家。东京地铁的公告说明，适用线路和车站因运营商而异，开通时未纳入的车站将陆续增加，所以并不是每家运营商的每个闸机都已经保证可以拍卡。"],
      ["JR 东日本：山手线、中央线、京滨东北线、成田特快", "不可以", "JR 东日本不在该公告列出的 11 家运营商之内。坐 JR 东日本仍需要交通卡、纸质车票或通票，这也是本页仍花篇幅介绍 Suica 的原因。"],
      ["大阪地铁", "可以", "大阪地铁表示，2024 年 10 月 29 日起全站开始提供这项服务，并自 2025 年 3 月 4 日首班车起加入 Mastercard。"],
      ["南海：难波－关西机场、高野山、和歌山", "几乎所有车站", "南海表示，线网 105 个车站中的 97 个可以使用 Visa、Mastercard、JCB、American Express、Diners Club、Discover 和银联拍卡乘车。"],
      ["福冈市地铁", "可以，且有上限", "3 条线路、全部 36 个车站。福冈市地铁公布自 2024 年 4 月 1 日起每日上限 ¥640（儿童与残障人士票价 ¥320），自 2024 年 10 月 1 日起每月上限 ¥12,570：虽然不是一日券，但车费达到上限后不再增加。"],
      ["JR 九州福冈地区", "部分", "JR 九州列出自 2026 年 4 月 1 日起推出的非接触式支付服务在福冈地区共 92 个车站，新干线和部分干线除外。"],
      ["公共巴士、有轨电车和大多数地方线路", "通常不行", "在上述都市圈服务之外，公交车和地方线路仍以交通卡或现金为主。这正是仍值得带着交通卡的原因。"],
    ],
    rules:
      `关东的服务整体适用东武（11 家之一）公布的三项规则：出发站和到达站都必须支持这项服务；只能使用成人票价，所以儿童不能用这种方式乘车；一张卡不能为两位以上乘客付款。运营商页面于 ${D.checked} 核实。`,
    checked: (
      <>
        关东名单最后核实：{D.tap}（<a href={SOURCES.tokyoMetro} {...X}>东京地铁公告</a>）。其他接受 Visa 拍卡的铁路、公交车和渡轮，官方名单是三井住友卡的
        <a href={SOURCES.stera} {...X}>stera transit 运营商名单</a>（2026 年 10 月底 46 个都道府县共 237 项，{D.tap} 核实）和
        <a href={SOURCES.visaTransit} {...X}>Visa 日本拍卡乘车名单</a>。
      </>
    ),
  },
  suica: {
    label: "方式 1",
    h2: "还需要 Suica 卡吗？",
    paras: [
      "如果会坐 JR 东日本或公共巴士，就需要：所有运营商都接受的拍卡方式只有交通卡。不一定要实体卡：Apple 钱包里的 Suica 或 PASMO 用法相同；而绑定普通信用卡的 Apple Pay 属于银行卡付款，能用的地方不同。",
      <>
        简短回答常常漏掉两点。JR 东日本的 Welcome Suica（¥1,000–¥10,000，含购买当天 28 天有效）不能用信用卡充值，只能在售票机或 Seven 银行 ATM 用日元充值，余额也不退。TOURIST
        PASMO（羽田 ¥1,000–¥10,000、成田 ¥2,000，28 天，无押金）同样不可退款。两者都于 {D.nov} 在
        <a href={SOURCES.welcomeSuica} {...X}>JR 东日本</a>和<a href={SOURCES.touristPasmo} {...X}>PASMO</a>网站核实，所以只充值会用到的金额即可。
      </>,
      "交通卡是可充值的非接触式卡，同时是乘车票和小额支付卡。Suica 由 JR 东日本发行，PASMO 由东京地铁和各家私铁发行。两者在日本各地的电车、公交车和 IC 卡支付终端都可以互通使用，也能通过任何信用卡都无法通过的 JR 东日本闸机。",
      <>
        所有 7-Eleven、Lawson、FamilyMart、大多数自动售货机，以及越来越多的出租车和餐厅也都能用。iPhone 7 及以后的机型可以把 Suica 添加到 Apple
        钱包；PASMO 表示，在日本境外购买的 Android 手机大多不支持。押金、退款和各张卡的充值方式，请看
        <G to="/guides/transport/ic-cards-japan">日本交通卡指南：Suica、PASMO、ICOCA、TOICA 比较</G>（只介绍交通卡）。
      </>,
    ],
    cta: "在 Klook 购买 Suica →",
  },
  tap: {
    label: "方式 2",
    h2: "哪些地方拍信用卡比交通卡更方便？",
    paras: [
      "几千日元以上的消费：百货商店、酒店、餐厅和免税购物，这些地方交通卡的余额容易不够，还得排队充值。",
      "非接触式支付的 Visa 和 Mastercard 在旅游区的主要零售店、百货商店、酒店和大多数餐厅都被广泛接受。在支付终端上找非接触式支付标志（四条弧线），然后拍银行卡或手机即可。自 2026 年 3 月起，同一张卡还能坐东京大多数地铁和私铁，除了 JR 东日本，游客必须准备交通卡的最大理由已经不存在了。",
      "关于卡组织：American Express 的非接触式支付在日本商店的受理范围比 Visa 或 Mastercard 小，不过在上述铁路服务的可用卡组织名单中。如果两种卡都有，优先用 Visa。",
      <>
        比起终端，拍的是哪张卡更重要：每次拍卡都是外币交易，发卡机构的汇率差价每次都会重复收取。像
        <a href={WISE_URL} target="_blank" rel={WISE_REL} style={LA}>Wise</a>
        这样的多币种卡表示收取“the live mid-market rate, and a small, upfront fee”（实时中间汇率，加上事先显示的小额手续费）（{D.wise} 核实）；
        <G to="/guides/money/best-travel-card-japan">日本旅游银行卡推荐</G>把各种选择放在一起比较，
        <G to="/guides/money/atms-in-japan">日本 ATM 指南</G>说明同一张卡可以在哪里取出仍需要的日元；从
        <G to="/guides/money/currency-exchange-japan">日元兑换哪里划算</G>列出的同日机场和市区汇率可以看出，取现比在兑换柜台换钱划算。只想了解 Wise 卡（免费 ATM 额度、换汇手续费和可用地点），请看
        <G to="/guides/money/wise-card-japan">Wise 卡在日本能用吗：手续费与可用地点</G>。
      </>,
    ],
  },
  qr: {
    label: "方式 3",
    h2: "游客需要准备 PayPay 或扫码支付吗？",
    paras: [
      "不需要。PayPay 的完整功能仍以日本的银行账户或电话号码为前提，而 Suica 加上非接触式支付银行卡，几乎已能覆盖所有要付款的地方。",
      "日本的扫码支付（PayPay、LINE Pay、乐天 Pay、au PAY）规模非常大，大多数小餐馆、市场和本地商店至少接受其中一种。仅 PayPay 就有超过 600 万个网点可用。",
      "但和直接拍卡相比，设置过程很麻烦，而且只接受扫码支付的地方很少。除非是长期停留，否则不必准备。",
    ],
  },
  gaps: {
    label: "不能拍卡的地方",
    h2: "寺庙和小餐馆接受哪些付款方式？",
    paras: [
      `请准备日元。JNTO 的 FAQ 表示，小型商店和偏远地区的旅馆可能只收现金；其省钱旅行页面则指出，收费的寺庙和神社，参拜费大多为数百日元（两者都于 ${D.nov} 核实）。`,
      "也有寺庙和小餐馆接受交通卡、银行卡或扫码支付，但没有官方资料说明是哪些地方，所以在这些地方请把银行卡当作备用，而不是主要方式。除此之外，非接触式支付银行卡无法通过的地方还有 JR 东日本闸机和许多公共巴士。",
      "带着行李到达的那天，最容易遇到麻烦的是投币储物柜。JR 东日本表示，标有 IC 选项的储物柜可以用 Welcome Suica 同时付款和当作钥匙，所以这类储物柜用交通卡就能解决；没有该选项的储物柜需要现金。",
      `新的铁路服务也有不太明显的限制。东武公布了整个关东服务适用的条件：行程两端都必须是支持的车站，仅限成人票价，一张卡不能支付两位乘客。JR 九州也说明了同样的仅限成人规则，并补充用非接触式支付银行卡进站时，必须在设有对应闸机的车站出站（两者都于 ${D.checked} 核实）。因此，全家一起出行，或要坐到线网边缘车站的人，仍需要交通卡或纸质车票。`,
      <>
        整体的搭配是：大额消费用非接触式支付银行卡，交通和小额消费用交通卡，再带 ¥10,000–¥20,000 现金。具体需要多少现金，请看
        <G to="/guides/money/cash-vs-card-japan">日本现金与银行卡</G>。
      </>,
    ],
  },
  prepay: {
    label: "改为提前购买",
    h2: "哪些东西应该提前付款，而不是现场拍卡？",
    paras: [
      "指定座位、指定时段和可多次乘坐的通票：在闸机上拍卡只能结算车费，无法替你保留座位、保留入场时间，坐了四次之后也不会停止计费。",
      "付款问题大多已经解决，拍卡支付真正需要留意的是这一部分。下表按旅程顺序排列：先是机场，然后是市内交通，最后是每天的行程。",
    ],
    headers: ["项目", "可以拍卡或用交通卡吗？", "如何提前购买"],
    rows: [
      ["机场交通：京成 Skyliner、成田特快、利木津巴士、JR HARUKA", "机场特急的指定座位不行：那是车票，不是闸机车费", "出发前在网上购买车票或座位，到达后兑换或扫码。在闸机上拍卡可以结算车费，但买不到有放行李空间的座位。"],
      ["地铁通票：东京地铁通票、大阪周游卡（Osaka Amazing Pass）", "可以改用拍卡，但会按每一程计费", "提前购买 24／48／72 小时票或 1 日／2 日票。每天大约坐四次以上就划算，大阪周游卡还包含拍卡无法获得的景点门票。"],
      ["东京周边一日游（富士山、箱根、奈良、日光）", "不可以", "固定出发时间的巴士座位，在网上销售，旺季常常满员。没有可以拍卡付款的柜台。"],
      ["热门景点门票（晴空塔、teamLab、SHIBUYA SKY）", "现场可以，前提是还有时段", "大多采用指定时段入场。限制不在于刷卡机能不能用，而在于时段，请提前购票。"],
      ["手机上网（eSIM）", "不可以", "出发前安装。机场的 SIM 卡柜台虽然可以刷卡，但在最不想排队的到达日要排队。"],
      ["酒店房间", "可以，入住时", "改在预订时用自己的货币提前付款。在前台拍卡虽然可以，但会按发卡机构当天的汇率结算。"],
    ],
    more: (
      <>
        其中两项有专门的指南：带着行李到达当天的交通请看
        <G to="/guides/transport/tokyo-airport-limousine-bus">东京机场利木津巴士</G>，按自己的行程判断通票是否比每次拍卡划算，请看
        <G to="/guides/attractions/tokyo-subway-ticket">东京地铁通票</G>。购买链接在
        <a href="#before-you-land" style={LA}>页面上方的“到达前付款”区块</a>。
      </>
    ),
  },
  steps: {
    label: "开始使用",
    h2: "交通卡怎么购买和充值？",
    intro: "出发前把 Suica 添加到手机，或到达后购买实体卡，然后在车站售票机用日元充值。从头到尾共四步。",
    steps: [
      {
        title: "买一张交通卡，或添加到手机",
        desc: "出发前把 Suica 或 PASMO 添加到 Apple 钱包或 Google Pay；或在机场购买 Welcome Suica 或 TOURIST PASMO；或通过 Klook 购买 Suica，到达后领取。",
      },
      {
        title: "在售票机充值",
        desc: "在车站售票机或 Seven 银行 ATM 用日元充值。JR 东日本表示 Welcome Suica 不能用信用卡充值，PASMO 的 TOURIST PASMO 页面也列出在车站售票机用现金充值。",
      },
      {
        title: "拍卡坐电车和公交车",
        desc: "进站和出站时都把卡靠近 IC 读卡器。系统会自动扣除正确的车费，不需要选择目的地。",
      },
      {
        title: "在便利店和自动售货机付款",
        desc: "结账时告诉店员“Suica”，或把卡靠近读卡器。日本各地的 7-Eleven、Lawson、FamilyMart 和大多数自动售货机都能用。",
      },
    ],
    more: (
      <>
        用手机拍卡付款时，钱包、地图和车票都需要手机一直能上网，所以请在到达前准备好手机上网：大多数行程可参考
        <G to="/guides/esim/best-esim-japan">日本 eSIM 推荐</G>，流量用得多可看<G to="/guides/esim/japan-esim-unlimited">日本 eSIM 无限流量比较</G>，手机不支持 eSIM 则看
        <G to="/guides/esim/japan-airport-sim-cards">日本机场 SIM 卡指南</G>。地区通票需另外购买：
        <G to="/guides/attractions/kansai-area-pass">JR 关西地区周游券</G>是二维码车票，不是拍卡进站扣款的车费。
      </>
    ),
  },
  faqHeading: "日本非接触式支付常见问题",
  faq,
  related: [
    relatedFor(LOCALE, "/guides/money/atms-in-japan", "日本 ATM：外国银行卡与手续费 2026"),
    relatedFor(LOCALE, "/guides/money/best-travel-card-japan", "日本旅游银行卡推荐 2026"),
    relatedFor(LOCALE, "/guides/transport/ic-cards-japan", "日本交通卡 2026：Suica、PASMO 用法"),
    relatedFor(LOCALE, "/guides/attractions/tokyo-subway-ticket", "东京地铁通票 2026"),
    relatedFor(LOCALE, "/guides/transport/tokyo-airport-limousine-bus", "东京机场利木津巴士：成田和羽田票价 2026"),
    relatedFor(LOCALE, "/guides/money/cash-vs-card-japan", "日本现金与银行卡 2026：哪里能刷卡、哪里需要日元"),
    relatedFor(LOCALE, "/guides/money/tax-free-shopping-japan", "日本免税购物 2026：新的退税方式"),
    relatedFor(LOCALE, "/guides/money/wise-card-japan", "Wise 卡在日本"),
  ],
  banner: {
    title: "别忘了准备日本 eSIM",
    desc: "到达前先准备好手机上网，从机场开始就能用 Google 地图和翻译 App，不用到处找 Wi-Fi。",
    cta: "查看日本 eSIM 推荐 →",
    href: "/zh-cn/guides/esim/best-esim-japan",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnContactlessPaymentJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <ContactlessPaymentIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          heading="到达日本前可以先付哪些费用？"
          intro="拍卡支付只能结算当天的车费或商店账单，无法保留指定座位、入场时段或一日游的巴士座位，而最先售罄的正是这些。成田、羽田和关西机场的交通、东京地铁通票、热门的指定时段门票和一日游，请在出发前用自己的货币付款。"
          items={tripPrepItems(LOCALE, [
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner 车票 →",
              why: "成田：京成 Skyliner 是全车指定座位的特急，座位要和车费分开购买；在闸机上拍卡买不到座位。",
            },
            {
              label: "成田机场利木津巴士",
              ctaLabel: "查看利木津巴士 →",
              why: "从成田坐巴士：利木津巴士把行李放在行李舱，直达市中心的酒店和车站；提前买好座位，在入境大厅就少一件要处理的事。",
            },
            {
              label: "羽田机场利木津巴士",
              ctaLabel: "查看羽田巴士 →",
              why: "羽田：三个航站楼都有同样的巴士服务，第一段路程不用拖着行李箱换乘。",
            },
            {
              label: "南海特急 Rapi:t 车票",
              ctaLabel: "查看 Rapi:t 车票 →",
              why: "关西机场：前往难波的 Rapi:t 是全车指定座位的特急，和 Skyliner 一样是要购买的车票，不是拍卡进站的车费。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看东京地铁通票 →",
              why: "东京地铁和都营现在都接受非接触式支付银行卡，但每坐一程就计费一次；24、48 或 72 小时票则不再累计车费。",
            },
            {
              label: "大阪周游卡（1 日／2 日）",
              ctaLabel: "查看大阪周游卡 →",
              why: "大阪地铁自 2024 年 10 月起全站接受非接触式支付银行卡，所以买这张卡的理由是附带的景点门票，而不是乘车。",
            },
            {
              label: "SHIBUYA SKY 门票",
              ctaLabel: "查看 SHIBUYA SKY 门票 →",
              why: "指定时段入场：抢手的是日落时段，而不是付款方式；已经售罄的时段，入口的刷卡机也卖不了。",
            },
            {
              label: "东京晴空塔门票",
              ctaLabel: "查看晴空塔门票 →",
              why: "热门景点采用指定时段入场，紧缺的是时段而不是付款方式；即使刷卡机完全正常，展望台也可能售罄。",
            },
            {
              label: "东京出发富士山与箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "富士山或箱根一日游是闸机卖不了的行程：那是固定出发时间的巴士座位，要在到达日本前预订。",
            },
            {
              label: "东京站／丸之内周边酒店",
              ctaLabel: "在 Klook 查看酒店价格 →",
              why: "房费是旅程中最大的一笔开销，最值得在出发前用自己的货币付清，而不是在前台按看不到的汇率拍卡。",
            },
          ])}
        />
      }
    />
  );
}
