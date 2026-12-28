import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import CurrencyExchangeIntl, {
  CHECKED_ISO,
  GAP_RANGE,
  GPA_RATE_URL,
  HANEDA_EXCHANGE_URL,
  JAPAN_POST_URL,
  L,
  NARITA_EXCHANGE_URL,
  PLAIN_REL,
  R,
  REVOLUT_CHECKED_ISO,
  REVOLUT_URL,
  SEVEN_BANK_URL,
  WCS_RATE_URL,
  WISE_CHECKED_ISO,
  WISE_FEES_URL,
  WISE_FREE_UK,
  WISE_MID_URL,
  WISE_REL,
  WISE_URL,
  WISE_VERIFIED,
  dl,
  prepItems,
  type CurrencyExchangeCopy,
} from "../../../../components/CurrencyExchangeIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/currency-exchange-japan (task jtk-20261229-TR01).
 * The same sections, tables, figures, check dates, Wise links and Klook products as the English
 * page; the layout and the figures are components/CurrencyExchangeIntl.tsx.
 *
 * Title: "日元兑换" with "日本换钱", "机场兑换" and "ATM 取现" (tsunagujapan 简体, extrabux; checked
 * 28 Dec 2026). The amount question stays with how-much-yen-to-bring-japan (日本旅游带多少日元现金);
 * this page is where and how to get yen.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/currency-exchange-japan";
const CHECKED = dl(CHECKED_ISO, LOCALE);
const REV = dl(REVOLUT_CHECKED_ISO, LOCALE);
const WISE_CHK = dl(WISE_CHECKED_ISO, LOCALE);
const DAY = "12月9日";
const EN = "（英文）";
const X = { target: "_blank", rel: PLAIN_REL } as const;

const TITLE = "日元兑换哪里划算？日本机场兑换 vs ATM 取现 2026";
const H1 = "日本换钱哪里划算？日元兑换：机场兑换与 ATM 取现手续费对比 2026";
const DESC = `日元兑换 2026：${DAY} $1 在成田机场换 ${R.usd.airport}，中间汇率 ${R.usd.mid}。在日本换钱，用 Wise 卡在 ATM 取现更划算。`;

const faq = [
  {
    q: "在日本哪里换钱最划算？",
    a: `用 Wise 或 Revolut 这类按中间汇率换汇的卡，在 7-Eleven（Seven 银行）或日本邮政银行 ATM 取现。2026年12月9日，兑换点 $1 换 ${R.usd.airport}（成田机场 GPA）或 ${R.usd.city}（东京 World Currency Shop），同一天上午 Wise 汇率换算器的中间汇率为 ${R.usd.mid}，兑换点少给 2.7–3.0%。日本邮政银行对境外发行的银行卡每次取现最多收取 ¥220；Seven 银行没有公布单一的手续费金额。`,
  },
  {
    q: "在日本机场换日元更便宜吗？",
    a: `和市区几乎没有区别，而且两者都比 ATM 贵。2026年12月9日，成田 GPA 柜台 $1 换 ${R.usd.airport}，东京 World Currency Shop 换 ${R.usd.city}，相差 0.3%，$1,000 约差 ¥490。欧元相差 0.4%，英镑相差 0.1%，而两家兑换点按币种不同都比中间汇率低 2.7–6.4%。`,
  },
  {
    q: "晚上能在日本机场换钱吗？",
    a: "羽田可以：羽田机场官网列出第 3 航站楼到达大厅（2F）的日本空港大厦外币兑换处（Japan Airport Terminal Foreign Currency Exchange）24 小时营业，但即使是 24 小时柜台，深夜也会短暂暂停进行维护。成田第 1 航站楼北翼 1F 的 GPA 柜台营业时间为 07:00–22:00，第 2 航站楼主楼的自动兑换机在 00:00–24:00 可用（2026年12月9日确认）。Seven 银行 ATM 24 小时接受 Visa 和 Mastercard。",
  },
  {
    q: "在日本 7-Eleven ATM 用境外银行卡一次能取多少？",
    a: "Seven 银行说明，境外发行银行卡每次取现上限为 ¥100,000，磁条交易为 ¥30,000，Visa 和 Mastercard 可在 00:00–24:00 使用。如有手续费，每笔交易收取一次，但没有公布单一金额。日本邮政银行 ATM 每笔交易上限为 ¥50,000，每次可能收取 ¥220（含税）手续费。两者都在2026年12月9日确认；发卡行自己的限额和手续费另计。",
  },
  {
    q: "去日本之前要先换好日元吗？",
    a: "只需要先换 ¥10,000–¥20,000 作为抵达后最初几个小时的备用金，其余在 7-Eleven 或日本邮政银行 ATM 取现。兑换点的成本包含在汇率里，2026年12月9日成田和东京都比中间汇率低 2.7–6.4%；用按中间汇率换汇的卡在 ATM 取现，只需支付卡的手续费和 ATM 手续费。机场列车、周游券、一日游和 eSIM 都可以在出发前刷卡付款，备用金还能再少一些。",
  },
];

const copy: CurrencyExchangeCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本换钱哪里划算" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: <>整理12月9日机场和市区兑换点的汇率、银行自己公布的 ATM 限额与手续费，以及抵达前就能付款、让你少换一些日元的项目。</>,
  badges: [`${CHECKED}确认`, "各种方式对比", "手续费计算工具"],
  answer: (
    <>
      <strong>
        在日本换钱最划算的方式不是兑换点，而是用 Wise 这类按中间汇率换汇的卡，在 7-Eleven（Seven 银行）或日本邮政银行 ATM 取现：2026年12月9日，现金 $1 在成田机场的
        GPA 柜台换 {R.usd.airport}，在东京的 World Currency Shop 换 {R.usd.city}，分别比中间汇率 {R.usd.mid} 低 {R.usd.airportGap} 和{" "}
        {R.usd.cityGap}；ATM 取现的成本则是卡本身的手续费，加上日本邮政银行每次最多 ¥220。
      </strong>{" "}
      市区兑换点比机场划算的幅度，美元只有约 0.3%（$1,000 约 ¥490），英镑 0.1%，而英镑在两处都比中间汇率低 6.4%。在 ATM 上请选择按日元扣款：如果选择以本币结算（DCC），会按 ATM
      运营方的汇率换算，而不是发卡机构的汇率。Wise 卡按中间汇率换汇（{DAY} $1 为 {R.usd.mid}），可以在下面的 7-Eleven 和日本邮政银行 ATM 取现。
    </>
  ),
  answerCta: "申请 Wise 卡 →",
  options: {
    label: "各种方式对比",
    h2: "在日本用 ATM 取现好，还是去兑换点换钱好？",
    intro: (
      <>
        用按中间汇率换汇的卡在 ATM 取现更好：2026年{DAY}兑换点的成本包含在汇率内，为 {GAP_RANGE}；ATM 取现的成本则是卡公布的手续费加上 ATM 本身的手续费。ATM
        会公布限额和手续费；兑换点通过汇率收取成本，GPA 和 World Currency Shop 每天公布汇率。
      </>
    ),
    arrivalLead: "准备好现金和银行卡之后，接下来需要的是移动数据：",
    headers: ["获得日元的方式", "成本（手续费与汇率）", "时间", "适合谁"],
    rows: [
      {
        option: "结论",
        conclusion: true,
        cost: `ATM＋中间汇率卡：卡本身的手续费加上 ATM 手续费（适用时日本邮政银行 ¥220）。任何兑换点：汇率内含 ${GAP_RANGE}（${DAY}）。`,
        hours: "7-Eleven ATM 24 小时接受 Visa 和 Mastercard",
        bestFor: "所有人：大部分在 ATM 取现，兑换点只换少量备用金",
      },
      {
        option: "在 7-Eleven／日本邮政银行 ATM 使用 Wise 或 Revolut 卡",
        cost: `中间汇率（${DAY} Wise 为 $1 兑 ${R.usd.mid}）加上卡的手续费。Wise 英国：每月 250 GBP 以内免费，超过收 2.69%。Revolut 英国 Standard：每月 £200 或 5 次以内，超过收 2%（Revolut 公布的数字，${REV}）。`,
        hours: "与下面的 ATM 相同",
        bestFor: "出发前能办好卡的人：任何金额都是成本最低",
      },
      {
        option: "Seven 银行 ATM（7-Eleven），任何境外银行卡",
        cost: "如有手续费则每次取现收取，Seven 银行没有公布单一金额。卡按发卡机构自己的汇率换算：请选择日元，不要选择以本币结算（DCC）。每次取现上限 ¥100,000（磁条为 ¥30,000）。",
        hours: "Visa 和 Mastercard 00:00–24:00；超过 28,000 台，包括成田、羽田和关西机场",
        bestFor: "晚上抵达，以及在邮局营业时间以外取现的人",
      },
      {
        option: "日本邮政银行 ATM",
        cost: "境外发行的银行卡每次可能收取 ¥220（含税）。每笔交易上限 ¥50,000。",
        hours: "邮局 ATM：周一至周六 7:00–23:00，周日和节假日 7:00–21:00（因机器而异）",
        bestFor: "邮局比 7-Eleven 更近的乡村地区",
      },
      {
        option: "市区兑换点（东京 World Currency Shop）",
        cost: `$1 兑 ${R.usd.city}，比中间汇率低 ${R.usd.cityGap}（${DAY} 11:00）。不另收手续费，成本就在汇率里。周末和节假日不更新汇率。`,
        hours: "营业时间因门店而异",
        bestFor: "兑换手头已有的本币纸币",
      },
      {
        option: "机场兑换柜台（成田 GPA；羽田第 3 航站楼）",
        cost: `GPA $1 兑 ${R.usd.airport}，比中间汇率低 ${R.usd.airportGap}（${DAY} 10:59）。GPA 表示不收手续费；成田和羽田的其他运营方只在柜台公布汇率。`,
        hours: "成田第 1 航站楼 1F GPA 07:00–22:00；羽田第 3 航站楼 2F 到达大厅（日本空港大厦）24 小时",
        bestFor: "抵达时备用的 ¥10,000–¥20,000，以防银行卡在 ATM 无法使用",
      },
    ],
    note: (
      <>
        最后确认：{CHECKED}。同一天其他币种的兑换点汇率（{DAY}，约 11:00）：欧元在 GPA 成田为 {R.eur.airport}，World Currency Shop 为 {R.eur.city}，中间汇率{" "}
        {R.eur.mid}（分别低 {R.eur.airportGap} 和 {R.eur.cityGap}）；英镑为 {R.gbp.airport} 和 {R.gbp.city}，中间汇率 {R.gbp.mid}（分别低{" "}
        {R.gbp.airportGap} 和 {R.gbp.cityGap}）。两家都表示公布的汇率仅供参考，请在柜台确认。资料来源：
        <a href={GPA_RATE_URL} {...X}>GPA 今日汇率</a>、
        <a href={WCS_RATE_URL} {...X}>World Currency Shop 汇率</a>、
        <a href={WISE_MID_URL} {...X}>Wise 中间汇率</a>、
        <a href={NARITA_EXCHANGE_URL} {...X}>成田机场外币兑换</a>、
        <a href={HANEDA_EXCHANGE_URL} {...X}>羽田机场外币兑换</a>、
        <a href={SEVEN_BANK_URL} {...X}>Seven 银行</a>、
        <a href={JAPAN_POST_URL} {...X}>日本邮政银行</a>和
        <a href={WISE_URL} target="_blank" rel={WISE_REL}>Wise 卡</a>。Revolut 的数字来自本站的
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本使用 Revolut 卡{EN}</Link>（{REV}确认）。哪些 ATM 接受境外银行卡、在哪里，请看
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略{EN}</Link>；带哪张卡，请看
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={L}>日本旅游银行卡推荐</Link>。
      </>
    ),
  },
  bookingLead: "换钱计划确定后，抵达前也先准备好移动数据。",
  fee: {
    label: "手续费对比",
    h2: "每种获得日元的方式，实际成本是多少？",
    intro: (
      <>
        兑换点的成本为兑换金额的 2.7–6.4%，这是 GPA 和 World Currency Shop 在2026年12月9日美元、欧元、英镑汇率呈现的范围；ATM 的成本则是卡公布的手续费。下面的工具不按当天的汇率，而是按一般公开的手续费（2026年9月）计算：输入要兑换的
        USD、EUR 或 GBP 金额，就能看到每种方式换到多少日元，以及有多少被手续费和汇差吃掉。
      </>
    ),
  },
  best: {
    label: "推荐排名",
    h2: "在日本哪里换钱最划算？",
    intro: (
      <>
        用不收境外交易手续费的卡，在 7-Eleven 或日本邮政银行 ATM 取现：这是游客能用的方式中最接近中间汇率的组合，而2026年12月9日最划算的兑换点，美元仍比中间汇率低{" "}
        {R.usd.cityGap}。其次是预先充值 Wise 或 Revolut 卡，任何兑换点都是最后的选择。
      </>
    ),
    ways: [
      {
        title: "ATM 取现（汇率最好）",
        body: "在日本 ATM 取出日元时由银行卡换汇，所以只要卡按中间汇率换汇，成本就是卡公布的手续费加上 ATM 本身的手续费，而不是 2.7–6.4% 的汇差。接受境外银行卡的两大网络是 Seven 银行（设在 7-Eleven 内，超过 28,000 台，Visa 和 Mastercard 00:00–24:00，每次取现 ¥100,000）和日本邮政银行（每笔交易 ¥50,000，每次可能收取 ¥220）。",
      },
      {
        title: "Wise／Revolut（预先充值的卡）",
        body: "出发前在 Wise 或 Revolut 账户里换成日元，汇率就先按中间汇率加上卡本身的手续费确定，之后同一张卡可以在商店付款，也能在上面的 ATM 取现。免费额度因套餐和账户所在国家而异，所以手续费数字整理在 Wise 和 Revolut 的攻略中，这里不重复。",
      },
      {
        title: "兑换点（最后的选择）",
        body: `银行、邮局和有资质的外币兑换点（本国和日本都是）都能兑换现金，但成本包含在汇率里。2026年12月9日，成田 GPA $1 换 ${R.usd.airport}，东京 World Currency Shop 换 ${R.usd.city}，比中间汇率 ${R.usd.mid} 低 ${R.usd.airportGap} 和 ${R.usd.cityGap}；英镑两处都低约 6.4%。机场和市区只差 0.1–0.4%，所以兑换点不论在哪里，成本结构都一样：只用来换少量备用金。`,
      },
    ],
  },
  airport: {
    label: "应避开的地方",
    h2: "在日本机场可以换钱吗？",
    paras: [
      <>
        可以。成田和羽田都有人工兑换柜台和自动兑换机，羽田第 3 航站楼到达大厅的柜台 24 小时营业；成本就是汇率，2026年12月9日成田 GPA 门店的汇率为 $1 兑{" "}
        {R.usd.airport}，比中间汇率低 {R.usd.airportGap}。
      </>,
      <>
        成田机场官网列出 GPA、千叶银行、京叶银行和 Travelex（第 1 航站楼北翼 1F 的 GPA 营业时间为 07:00–22:00，第 2 航站楼主楼的自动兑换机为 00:00–24:00）。羽田机场官网列出日本空港大厦外币兑换处、Travelex
        和 Shinhan Bank Japan，并说明即使是 24 小时柜台，深夜也会短暂暂停进行维护（两者都在{CHECKED}确认）。Seven 银行列出成田、羽田、关西、新千岁、中部、福冈和那霸机场的
        ATM，用来获得第一笔日元更便宜。酒店前台和“免手续费”兑换点也一样，通过报出的汇率收取成本。
      </>,
    ],
    headers: ["地点", "为什么要避开"],
    rows: [
      ["机场兑换柜台", "成田 GPA 美元比中间汇率低 3.0%，英镑低 6.4%（2026年12月9日），成本包含在汇率里"],
      ["酒店前台", "酒店自己定汇率；交出现金之前先问汇率，并和中间汇率比较"],
      ["“免手续费”兑换点", "没有手续费项目不代表没有成本：汇差就在汇率里"],
      ["百货商店兑换处", "和兑换点一样的方式，成本包含在公布的汇率里"],
      ["日本的外资银行 ATM", "国际网络手续费差别很大；请改用 7-Eleven 或日本邮政银行"],
    ],
    note: <>2026年12月9日机场和市区兑换点只差 0.1–0.4%；真正的差距在任何兑换点与使用中间汇率卡的 ATM 之间。</>,
  },
  cheaper: {
    label: "比兑换点更便宜",
    h2: "怎样换日元，成本才会比兑换点低？",
    paras: [
      <>让成本看得见：使用按公开汇率换汇、手续费单独列出的卡，并把现金取现控制在卡的免费 ATM 额度内。</>,
      <>
        兑换点的成本藏在汇率里，所以看不出自己付了多少。Wise 在费用页面说明采用“{WISE_VERIFIED.rateClaim}”（实时中间汇率，以及事先列明的少量手续费），汇率里没有隐藏的加价（{WISE_CHK}确认）。
      </>,
      <>
        仍然需要的现金，关键在卡的免费 ATM 额度，而额度取决于账户注册的国家：Wise 英国卡页面显示每月 {WISE_FREE_UK} 以内免费取现，超出部分收取{" "}
        {WISE_VERIFIED.overAtmFeeUk}（{WISE_CHK}确认）。出发前请在 App 里确认你所在国家的额度，并在额度内一次取较大的金额。各国额度、Seven 银行和日本邮政银行的限额，以及
        Suica 充值规则，整理在
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡{EN}</Link>攻略的表格里。
      </>,
    ],
    cta: "申请 Wise 卡 →",
    guideCta: "看 Wise 卡攻略（英文）→",
    guideHref: "/guides/money/wise-card-japan",
  },
  howMuch: {
    label: "规划",
    h2: "去日本需要多少现金？",
    para: (
      <>
        抵达时约 ¥10,000–¥20,000，之后中等预算每天 ¥3,000–¥5,000 现金（节省预算 ¥2,000–¥3,000，经常在餐厅用餐则 ¥5,000–¥8,000），从 ATM 分次补充，而不是一次全部换好。每天的表格、3 天、7 天、14
        天的合计，以及仍然需要现金的地方，请看
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={L}>日本旅游带多少日元现金</Link>；逐项计算的东京旅费，请看
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>东京旅费攻略{EN}</Link>。
      </>
    ),
  },
  cards: {
    label: "推荐银行卡",
    h2: "在日本获得日元，用哪张卡最好？",
    para: (
      <>
        按中间汇率换汇、手续费单独列出的卡：Wise 英国卡每月 {WISE_FREE_UK} 以内免费取现，超出收取 {WISE_VERIFIED.overAtmFeeUk}（{WISE_CHK}确认），日本 ATM
        本身的手续费另计：日本邮政银行每次可能收取 ¥220（含税），Seven 银行没有公布单一金额（两者都在{CHECKED}确认）。各张卡的手续费和每月额度对比，请看
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={L}>日本旅游银行卡推荐</Link>；各张卡的详细内容请看
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡{EN}</Link>和
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本使用 Revolut 卡{EN}</Link>。
      </>
    ),
  },
  before: {
    label: "策略",
    h2: "去日本之前要先换日元吗？",
    paras: [
      <>
        只换少量备用金 ¥10,000 至 ¥20,000，目的只是抵达后第一个小时不用急着找 ATM。出发前把大部分钱换好，等于全部都要付兑换点的汇差（2026年12月9日在日本为
        2.7–6.4%；请把本国兑换点的汇率和中间汇率比较），而成田、羽田和关西机场的 7-Eleven ATM 一抵达就能取日元。按旅行天数估算备用金，请看
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={L}>日本旅游带多少日元现金</Link>。
      </>,
      <>
        这笔备用金用来支付找到 ATM 之前的第一笔消费；如果机场列车、地铁通票和 eSIM 已经
        <a href="#pay-before-you-land" style={L}>在抵达前付款</a>，需要的就更少。其余请在 7-Eleven（Seven 银行）ATM 取现，全日本超过 28,000 处，Visa 和 Mastercard
        00:00–24:00 可用，或者使用日本邮政银行 ATM。
      </>,
      <>请少次、大额取现：日本邮政银行的手续费按次收取（适用时 ¥220），所以取一次 ¥50,000 和取一次 ¥10,000 的 ATM 手续费相同。</>,
    ],
  },
  banks: {
    label: "银行",
    h2: "可以在日本的银行换钱吗？",
    paras: [
      <>
        部分银行可以，但在日本，银行柜台不像在很多国家那样方便。最容易找到的地方是机场：成田机场官网除了 GPA 和 Travelex，还列出千叶银行和京叶银行的兑换柜台，羽田机场官网则列出
        Shinhan Bank Japan（{CHECKED}确认）。在市区，并不是每家分行都办理外币现金，去之前请先确认银行的分行列表。
      </>,
      <>如果是取现而不是换汇，重要的银行是 7-Eleven 里的 Seven 银行和邮局的日本邮政银行，也就是上表列出的、可以使用境外银行卡的两大网络。</>,
    ],
  },
  prepay: {
    label: "减少换汇金额",
    h2: "刷卡付款的话，还需要换日元吗？",
    paras: [
      <>
        需要的比想象中少：便利店、连锁餐厅、百货商店、酒店和大部分交通票都能刷卡，机场列车、周游券、一日游和 eSIM 也能
        <a href="#pay-before-you-land" style={L}>在抵达前付款</a>。换来的日元只需支付小餐馆、寺庙门票、市场摊位、投币储物柜和 IC 卡充值。各个地方能不能刷卡，请看
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本现金与银行卡对比{EN}</Link>；IC 卡怎么充值，请看
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>攻略。
      </>,
      <>
        打算大量购物吗？从2026年11月1日起，商店收取含 10% 消费税的全额，出境时经海关确认后才退税，所以税款要先用日元或银行卡垫付。退税方式、每家店 ¥5,000 的最低金额，以及在机场哪里办理，请看
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免税购物攻略{EN}</Link>。
      </>,
    ],
  },
  notAdvice: (
    <>
      <strong>本文不构成理财建议。</strong>本攻略仅提供一般信息。银行卡手续费和 ATM、换汇的免费额度以 2026 年为准，可能变化，并且取决于账户注册的国家（Wise
      于2026年5月1日调整了 ATM 手续费结构）。使用前请务必在官方
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>和
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>
      费用页面确认最新信息。
    </>
  ),
  faqHeading: "常见问题",
  faq,
  related: [
    { href: "/zh-cn/guides/money/how-much-yen-to-bring-japan", title: "日本旅游带多少日元现金？每天 ¥3,000～¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `日本现金与银行卡对比 2026：哪里能刷卡、哪里要现金${EN}` },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：境外银行卡与手续费 2026${EN}` },
    { href: "/guides/money/tokyo-trip-cost", title: `东京旅费 2026：每天、5 天和 7 天合计${EN}` },
    { href: "/guides/money", title: `日本钱与支付攻略一览${EN}` },
  ],
  banner: {
    title: "正在规划日本旅游预算吗？",
    desc: "按预算档次整理日本旅游的全部费用：住宿、餐饮、交通和观光。",
    cta: "看去日本旅游要多少钱 →",
    href: "/zh-cn/guides/money/japan-travel-budget",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnCurrencyExchangeJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <CurrencyExchangeIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prep={
        <KlookTripPrep
          label="抵达前付款"
          heading="换钱之前，哪些可以先付款？"
          intro="下面每一项都能在出发前在 Klook 用你的货币预订，所以不会用到在兑换点被扣 2.7–6.4% 汇差换来的日元。机场交通请按抵达的机场选择："
          headingLevel={3}
          items={prepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "在 Klook 看 eSIM 方案 →",
              why: "找最近的 7-Eleven ATM、查看兑换点公布的汇率、打开 Wise 或 Revolut App，从到达口开始都需要移动数据。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "在成田抵达：旅程的第一笔票价用你的货币付款，而不是用在到达大厅柜台换来的日元。",
            },
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner 车票 →",
              why: "成田的另一条线路，坐指定席到日暮里和上野，同样可以在出发前刷卡付款。",
            },
            {
              label: "JR HARUKA 机场特急车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "在关西机场抵达：前往京都、新大阪和天王寺的 JR HARUKA 可以提前购买，不用换钱后再去 JR 售票处买票。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "24、48 或 72 小时内不限次数乘坐东京 Metro 和都营地铁，一次刷卡付款，需要用现金给 IC 卡充值的次数就少了。",
            },
            {
              label: "东京出发富士山与箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "一日游是东京旅行中金额较大的单笔支出之一；提前订好，就用银行卡支付，不用动换来的现金。",
            },
          ])}
        />
      }
    />
  );
}
