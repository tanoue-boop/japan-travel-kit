import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WiseVsRevolutIntl, {
  APPLE_TRANSIT_URL,
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_CARD_URL,
  REVOLUT_JP_CASH_URL,
  REVOLUT_JP_FX_URL,
  REVOLUT_JP_PLANS_URL,
  REVOLUT_UK_CASH_URL,
  REVOLUT_URL,
  WISE_APPLE_PAY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_URL,
  X,
  checked,
  payBeforeLandItems,
  tripPrepItems,
  type WiseVsRevolutCopy,
} from "../../../../components/WiseVsRevolutIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/wise-vs-revolut-japan (task jtk-20261230-TR01). The
 * same sections, tables, figures, check dates, Wise links and Klook products as the English page;
 * the layout and the source URLs are components/WiseVsRevolutIntl.tsx.
 *
 * Title: "Wise 和 Revolut 哪个好" with "日本旅游" and "多币种卡" (the question form readers in
 * Singapore and Malaysia search, brand names kept in Latin letters; checked 29 Dec 2026).
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/wise-vs-revolut-japan";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "Wise 和 Revolut 哪个好？日本旅游多币种卡比较 2026";
const H1 = "Wise 和 Revolut 哪个好？日本旅游多币种卡比较（2026）";
const DESC = "Wise 和 Revolut 哪个好：刷卡选 Wise，经常取现选 Revolut。超出 ATM 免费额度收 2.69% 和 2%。";

const ATM_OPERATOR_FEE = "另计。日本邮储银行表示可能收取 ¥220；Seven Bank（7-Eleven ATM）没有公布金额。";

const faq = [
  {
    q: "去日本旅游，Wise 和 Revolut 哪个好？",
    a: `刷卡和换汇选 Wise：每天都按中间汇率换汇，换汇手续费 0.24% 起，没有月费，也没有列出周末附加费。经常取现的人适合 Revolut：超出 ATM 免费额度后收 2%，低于英国和欧元区 Wise 卡的 2.69%，付费方案的免费额度也更高。如果在周一到周五、在每月限额内换汇，Revolut Standard 的换汇成本也可能比 Wise 低。${CHECKED}确认。`,
  },
  {
    q: "在日本用哪张卡在 ATM 取现，手续费更低？",
    a: `每月取现金额较少时选 Wise，较多时选 Revolut。以英国账户为例，Wise 每月 250 GBP 以内免费，超出部分收 2.69%；Revolut Standard 每月免费取现额度为 £200 或 5 次，以先达到者为准，之后收 2%，Premium（£400）和 Metal（£800）的免费额度更高。在日本开立的账户，两张卡的免费取现额度都从 ¥25,000 起，超出部分 Wise 收 ¥100 + 1.75%，Revolut 收 2%。美国的 Wise 卡超过 250 USD 后，每次取现收 1.95 USD + 1.95%。${CHECKED}确认。`,
  },
  {
    q: "Wise 或 Revolut 能在 7-Eleven 的 ATM 使用吗？",
    a: `可以。运营 7-Eleven 店内 ATM 的 Seven Bank，在 00:00–24:00 接受境外发行的 Visa 和 Mastercard，每次取现上限 ¥100,000（使用磁条交易时为 ¥30,000）。Seven Bank自己的手续费和两张卡的免费额度分开计算。ATM 询问用哪种货币扣款时，请选择日元，由 Wise 或 Revolut 换汇。${CHECKED}确认。`,
  },
  {
    q: "Revolut 周末真的会多收费吗？",
    a: `Standard 和 Plus 会。在美国东部时间周五下午 5 点到周日下午 6 点之间换汇，Standard 加收 1%，Plus 加收 0.5%，换算成日本时间是周六早上到周一早上。Premium、Metal 和 Ultra 不加收。Wise 的收费页面没有列出周末费用。如果在工作日先换好日元，周末消费会从日元余额扣款，不会发生换汇。${CHECKED}确认。`,
  },
  {
    q: "除了 Wise 或 Revolut 的费用，日本的 ATM 还会另外收费吗？",
    a: `可能会，而且两张卡的免费额度都不包括这笔费用。日本邮储银行表示，部分境外发行的卡每次可能收取 ¥220（含税）的 ATM 使用手续费。Seven Bank（7-Eleven ATM）只说明手续费因卡品牌而异，境外发行卡的页面没有公布金额。${CHECKED}确认。`,
  },
];

const copy: WiseVsRevolutCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "Wise 和 Revolut 哪个好" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: <>两张都是适合日本旅游的多币种卡，但各有优势。下面来看看如何选择。</>,
  badges: [`手续费已于${CHECKED}核实`, "ATM 免费额度比较", "周末附加费说明"],
  answer: (
    <>
      <strong>在日本刷卡付款，Wise 更划算：</strong>不论星期几，都按市场中间汇率换汇，手续费为 0.24% 起；Revolut Standard 则在周末换汇时加收
      1%。<strong>如果要取大量现金，Revolut 更便宜：</strong>Wise 每月 ATM 免费取现 250 GBP、USD 或 EUR，之后收 2.69%（英国和欧元区的卡）；Revolut
      Standard 每月免费取现额度为 £200 或 5 次，以先达到者为准，之后收 2%；对于在日本开立的账户，两张卡的免费取现额度均为 ¥25,000。日本 ATM
      运营方收取的手续费另计；以上数字于{CHECKED}在 Wise 和 Revolut 的官方收费页面确认。
    </>
  ),
  notAdvice: (
    <>
      <strong>本文不构成理财建议。</strong>本指南仅提供一般信息。手续费、额度和方案于{CHECKED}确认，可能有所变动，并因开户国家而异。使用前请查阅{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a> 和{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>{" "}
      官网的收费页面，确认最新收费标准。本页部分链接为推广联盟链接，我们可能因此获得佣金，你无需支付额外费用。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免责声明{EN} →</Link>
    </>
  ),
  quick: {
    label: "快速结论",
    stats: [
      ["刷卡和换汇", "Wise"],
      ["经常在 ATM 取现", "Revolut"],
      ["周末消费", "Wise"],
    ],
    bottomLine: (
      <>
        <strong>结论：</strong><strong>Wise</strong> 的收费规则不分工作日或周末，适合想要收费简单、周末也有消费的用户。经常取现，或能在工作日于免手续费额度内换汇（日本账户每月
        ¥300,000，英国 £1,000）的用户可以选择 <strong>Revolut</strong>。
      </>
    ),
    cta: "开立 Wise 账户 →",
    more: (
      <>
        如果还想了解其他卡，请看同时介绍 Charles Schwab、Starling 和 Monzo 的{" "}
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={L}>日本旅游银行卡推荐</Link>。只想了解 Revolut，可以看{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本能用 Revolut 吗{EN}</Link>，整理了各方案的 ATM 免费额度和周末费用。
      </>
    ),
  },
  bookingLead: "两张卡都在 App 里管理，抵达日本前请准备好手机上网服务。",
  lastChecked: "最近核实日期",
  compare: {
    label: "详细对比",
    h2: "去日本旅游，Wise 和 Revolut 哪个好？",
    intro: (
      <>
        主要刷卡消费的话选 Wise，因为工作日和周末采用相同的收费标准；能在工作日换汇或需要从 ATM 取较多现金，则选 Revolut。下表对比 Wise 与 Revolut 的免费套餐（Revolut
        Standard）；具体收费标准和额度取决于开户国家，而非日本。
      </>
    ),
    caption: <>手续费已于{CHECKED}核实。你的免费额度和限额以 App 显示为准。</>,
    headers: ["", "Wise", "Revolut（Standard）"],
    rows: [
      {
        feature: "日本旅游用卡建议",
        wise: "刷卡和周末消费更划算：工作日和周末采用相同的收费标准",
        revolut: "经常在 ATM 取现（超出额度收 2%）和在限额内工作日换汇更划算",
      },
      { feature: "月费", wise: "无", revolut: "Standard 无" },
      {
        feature: "换汇手续费",
        wise: "按中间汇率换汇，另收因币种而异的手续费：Wise 英国页面 0.24% 起，美国页面 0.23% 起。直接用账户内的日元余额消费，不收换汇手续费。",
        revolut: "周一至周五，每月 £1,000（英国）以内不另收费，之后 1%；日本账户每月 ¥300,000 以内，之后 0.5%。用日元余额消费，Revolut 不收费。",
      },
      { feature: "周末附加费", wise: "Wise 收费页面没有列出", revolut: "+1%（美国东部时间周五下午 5 点至周日下午 6 点）" },
      {
        feature: "每月 ATM 免费取现额度",
        wise: "250 GBP、250 USD 或 250 EUR；日本发行的卡为 25,000 JPY。免费额度按取现金额计算，未注明次数限制。",
        revolut: "£200 或 5 次，以先达到者为准（英国）；日本账户 ¥25,000",
      },
      {
        feature: "超出 ATM 免费额度后",
        wise: "超出部分的 2.69%（英国、欧元区）；每次取现 1.95 USD + 1.95%（美国）；超出部分 ¥100 + 1.75%（日本）",
        revolut: "2%（英国账户适用费率，最低 £1）",
      },
      {
        feature: "办卡费用",
        wise: "一次性 7 GBP、9 USD、7 EUR 或 1,200 JPY",
        revolut: "第一张 Standard 卡不收办卡费，但需支付寄送费用：日本账户普通寄送 ¥500、快递寄送 ¥2,000。下单前 App 会显示金额。",
      },
      { feature: "日本 ATM 运营方收取的手续费", wise: ATM_OPERATOR_FEE, revolut: ATM_OPERATOR_FEE },
    ],
    sources: (
      <>
        Wise 的收费数据：直接查阅{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise 收费页面</a>。Revolut 的收费数据：
        <a href={REVOLUT_JP_PLANS_URL} {...X} style={L}>日本方案</a>、
        <a href={REVOLUT_JP_FX_URL} {...X} style={L}>换汇手续费</a>和
        <a href={REVOLUT_JP_CARD_URL} {...X} style={L}>订卡费用</a>。Revolut 的收费数据于{CHECKED}读取，来自这些页面的搜索引擎索引内容，而非官网实时页面，请在
        Revolut 网站确认。Plus 周末加收 0.5%；Premium、Metal 和 Ultra 不加收。
      </>
    ),
  },
  nextStep: {
    label: "下一步",
    h2: "到达之前：手机上网和机场列车",
    intro: "两张卡都要用 App 操作，到达时手机必须能上网。下面是出发前要准备好的两件事。",
    cards: [
      {
        kind: `eSIM：输入代码 ${SIMBYE_DISCOUNT_CODE} 享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `出发前提前安装 eSIM，办理入境手续时即可使用地图和乘车 App，入住酒店时也能用。通过这个链接，所有套餐均自动应用 ${SIMBYE_DISCOUNT_PERCENT}% 优惠码。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）的上网套餐，可以和门票、机场接送在同一个 Klook 结账流程中购买。",
        cta: "查看 Klook eSIM 套餐 →",
      },
      {
        kind: "成田机场 → 东京",
        title: "京成 Skyliner 车票",
        why: "从成田机场到日暮里和上野最快的列车；出发前购票，到达后可以直接去站台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "关西机场 → 大阪／京都",
        title: "JR HARUKA 机场特快",
        why: "从关西机场直达天王寺、新大阪和京都，是可以在到达前先买好的车票。",
        cta: "查看 HARUKA 车票 →",
      },
    ],
    note: "以上链接前往 Klook 和 Simbye，两家会向我们支付佣金，你无需支付额外费用。价格及产品供应情况以各平台公布的信息为准，请在商品页面选择你的出行日期确认。",
  },
  atm: {
    label: "ATM",
    h2: "在日本用哪张卡在 ATM 取现，手续费更低？",
    intro: (
      <>
        按免费方案，每月取现金额较少时选 Wise，较多时选 Revolut。以英国账户为例，Wise 的免费取现额度高出 £50，但超出后收 2.69%，高于 Revolut 的 2%；Revolut
        付费套餐的免费取现额度则远高于 Wise。
      </>
    ),
    caption: <>每月 ATM 免费取现额度，{CHECKED}确认。超出后，Revolut 所有方案都收 2%。</>,
    headers: ["开户国家", "Wise", "Revolut Standard", "Revolut Premium", "Revolut Metal"],
    rows: [
      { account: "英国", wise: "250 GBP", standard: "£200 或 5 次", premium: "£400", metal: "£800" },
      { account: "日本", wise: "25,000 JPY", standard: "¥25,000", premium: "¥50,000", metal: "¥100,000" },
    ],
    paras: [
      <>
        以英国账户为例，两个免费方案在每月取现约 £395 时成本相同：低于这个金额 Wise 更便宜，高于这个金额 Revolut Standard 更便宜。这是根据上述收费标准得出的测算，假设
        Revolut 的 2% 只对超出部分收取，并且未计入 Revolut 最低 £1 的手续费及 5 次免费取现限制，所以如果小额取现超过 5 次，Wise 更有利。在日本开立的账户，两者免费额度都是
        ¥25,000，超出部分 Wise 收 ¥100 + 1.75%，Revolut 收 2%。
      </>,
      <>
        日本 ATM 运营方收取的手续费另计，所以不论用哪张，减少取现次数、每次多取一些都更划算。每次取现上限为 Seven Bank ¥100,000（使用磁条交易时为
        ¥30,000）、日本邮储银行 ¥50,000。哪些 ATM 网络接受境外发行的卡，请看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南{EN}</Link>；按免费额度决定取现金额，请看{" "}
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={L}>日本旅游带多少日元现金</Link>。美国、澳大利亚和日本发行的 Wise 卡的免费额度，请看{" "}
        <Link href="/zh-cn/guides/money/wise-card-japan" style={L}>在日本使用 Wise 卡</Link>。
      </>,
    ],
    sources: (
      <>
        资料来源：<a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise</a> 直接查阅；Revolut 的{" "}
        <a href={REVOLUT_UK_CASH_URL} {...X} style={L}>英国</a>和<a href={REVOLUT_JP_CASH_URL} {...X} style={L}>日本</a>取现页面，从搜索索引内容读取。均为{CHECKED}。其他国家的账户有各自的收费标准；Wise
        于2026年5月1日调整了 ATM 收费结构，较早的指南可能列出不同的数字。
      </>
    ),
    revolutCashLabel: "help.revolut.com 取现限额和手续费",
  },
  seven: {
    label: "7-Eleven",
    h2: "Wise／Revolut 能在 7-Eleven 的 ATM 使用吗？",
    paras: [
      <>可以。运营 7-Eleven 店内 ATM 的 Seven Bank，在 00:00–24:00 接受境外发行的 Visa 和 Mastercard，所以无论 Wise 或 Revolut 卡是 Visa 还是 Mastercard，均可使用。</>,
      <>
        境外发行的卡在 Seven Bank ATM 每次最多可取 ¥100,000，如果读取的是磁条而不是芯片，则为 ¥30,000。取现过程中，ATM 会询问用哪种货币扣款：在 ATM
        当场确定汇率的本国货币，或选择日元扣款，由发卡机构换汇。选择日元，就由 Wise 或 Revolut 按上表的条件换汇。Seven Bank自己的手续费和两张卡的免费额度分开计算，因卡品牌而异，确认交易前会显示在屏幕上。
      </>,
    ],
  },
  phone: {
    label: "手机支付",
    h2: "在日本，Wise 或 Revolut 能配合 Suica 或 Apple Pay 使用吗？",
    paras: [
      <>
        两张卡均支持 Apple Pay。Suica 则不确定，不应依赖这两张卡为 Suica 充值。
        <a href={WISE_APPLE_PAY_URL} {...X} style={L}>Wise 帮助中心</a>列出澳大利亚、巴西、加拿大、支持该功能的欧洲经济区（EEA）国家、以色列、日本、马来西亚、新西兰、新加坡、美国和英国发行的卡可以使用
        Apple Pay。Revolut 把日本列入 Apple Pay 支持国家，其日本帮助页面说在支付终端上应选择 Visa，而不是 iD 或 QUICPay。
      </>,
      <>
        关于 Suica，<a href={WISE_SUICA_URL} {...X} style={L}>Wise 澳大利亚的 Suica 指南</a>说可以把卡加入 Apple Pay“为手机 Suica 充值”，但也提醒“并非所有澳大利亚发行的支付卡都一定能用”。我们查阅的资料中，Revolut
        没有任何相关说明。<a href={APPLE_TRANSIT_URL} {...X} style={L}>Apple 的交通卡页面</a>说明了通过 Apple Pay 充值的方法，但没有列出可用的卡。请准备在车站售票机用日元现金充值，方法请看{" "}
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>指南。{CHECKED}确认；Revolut 的说明取自搜索索引内容。
      </>,
    ],
  },
  wise: {
    label: "选 Wise 的情况",
    h2: "Wise 更划算的情况",
    points: [
      {
        title: "工作日和周末采用相同的收费标准",
        desc: "Wise 工作日和周末都按中间汇率换汇，手续费 0.24% 起、因币种而异，收费页面也没有列出周末附加费。刷卡前不用先考虑今天星期几。",
      },
      {
        title: "周末会消费",
        desc: "Revolut Standard 周末换汇加收 1%，Plus 加收 0.5%。如果行程包括周末购物、用餐或去 ATM 取现，而且没有提前换好日元，用 Wise 就能避开这笔附加费。",
      },
      {
        title: "更看重使用简便，而非功能丰富",
        desc: "Wise 提供操作简便的多币种账户和卡：持有日元、用日元消费就可以。无需比较不同等级的套餐，也没有月费。",
      },
    ],
    cta: "前往 Wise →",
  },
  revolut: {
    label: "选 Revolut 的情况",
    h2: "Revolut 更划算的情况",
    points: [
      {
        title: "取现需求较大",
        desc: "Revolut 在免费额度用完后收 2%，英国和欧元区的 Wise 卡则是 2.69%。Premium 的免费额度是 Standard 的 2 倍，Metal 是 4 倍；以英国账户为例，Ultra 每月可达 £2,000。",
      },
      {
        title: "会在工作日换汇",
        desc: "使用 Standard 时，Revolut 周一至周五在每月限额内不另收费：日本账户 ¥300,000，英国 £1,000。工作日先换成日元，周末消费就从这笔余额扣款，不会产生需要支付周末附加费的换汇。",
      },
      {
        title: "看重 App 功能及预算管理",
        desc: "Revolut 注重 App 功能：即时消费通知、消费分析、预算设置和简便的冻结卡功能。喜欢通过 App 管理资金的用户，会觉得功能更丰富。",
      },
    ],
    cta: "前往 Revolut →",
  },
  verdict: {
    label: "结论",
    h2: "去日本需要同时办 Wise 和 Revolut 吗？",
    paras: [
      <>
        不需要。一般的日本旅行，只带 <strong>Wise</strong> 更值得推荐：每天都是中间汇率、没有月费，刷卡前也不用挑时间。如果会取大量现金、能在工作日换汇，或看重
        App 功能，只带 <strong>Revolut</strong> 也可以。
      </>,
      <>
        同时携带两张卡也是不错的选择：多一张备用卡，也能使用两家的 ATM 免费额度。不论选哪张，都需要准备一些日元，哪些地方能刷卡请看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本用现金还是刷卡{EN}</Link>。
      </>,
      <>
        不论选哪张卡，第一笔日元消费通常是出发前的预订：
        <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={LA}>teamLab Planets 门票</Link>、
        <Link href="/zh-cn/guides/attractions/shibuya-sky-tickets" style={LA}>SHIBUYA SKY（涩谷天空）门票</Link>和
        <Link href="/zh-cn/guides/attractions/usj-tickets-express-pass" style={LA}>日本环球影城快速通关</Link>热门日期都可能售罄。卡能支付的医疗费用以额度为限，请和
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={LA}>日本旅游保险推荐</Link>一起确认。
      </>,
    ],
  },
  faqHeading: "常见问题",
  faq,
  esim: {
    label: "保持网络畅通",
    h2: "到达后就能使用银行卡 App",
    para: <>余额、消费通知和冻结卡都在 Wise 和 Revolut 的 App 里操作，所以出发前先准备好手机上网。</>,
    cta: "查看 Klook eSIM →",
  },
  related: [
    { href: "/zh-cn/guides/money/wise-card-japan", title: "Wise 卡在日本能用吗？7-11 ATM 取现手续费与免费额度 2026" },
    { href: "/guides/money/revolut-card-japan", title: `在日本能用 Revolut 吗？手续费和 ATM 2026${EN}` },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：境外发行的卡和手续费 2026${EN}` },
    { href: "/zh-cn/guides/money/how-much-yen-to-bring-japan", title: "日本旅游带多少日元现金？每天 ¥3,000～¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `日本用现金还是刷卡 2026：哪里能刷卡、哪里需要日元${EN}` },
    { href: "/zh-cn/guides/money/currency-exchange-japan", title: "日元兑换哪里划算？日本机场兑换 vs ATM 取现 2026" },
  ],
  banner: {
    title: "出发前先办好卡",
    desc: "通过 App 申请的实体卡可能要好几天才能寄达。提前申请，到达日本就能按中间汇率消费。",
    wiseCta: "前往 Wise →",
    revolutCta: "前往 Revolut →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnWiseVsRevolutJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseVsRevolutIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="到达前付款"
          heading="出发前可以先用卡支付哪些费用？"
          intro="不论选哪张卡，下面的项目都能在出发前在 Klook 用本国货币预订；使用 Revolut Standard 的话请在工作日预订，这样不会占用 ATM 免费取现额度，也能避开 Revolut 收取周末附加费的时段。机场线路请按到达的机场选择："
          headingLevel={3}
          items={payBeforeLandItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 套餐 →",
              why: "两张卡都要用 App 操作：查看 Wise 余额、Revolut 免费额度或冻结卡，都需要上网，因此抵达日本时手机就要能上网。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "到达成田时，旅程的第一笔车费可以提前用卡支付，无需用在机场 ATM 提取的日元现金支付。",
            },
            {
              label: "JR HARUKA 机场特快车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "到达关西机场时，前往京都、新大阪和天王寺的 JR 列车车票可在出发前购买，把 ATM 免费取现额度留给只收现金的场合。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "东京地铁（Tokyo Metro）和都营地铁 24、48 或 72 小时无限次乘坐，刷卡付一次即可；使用 Revolut Standard 时，只需在购买时留意一次换汇时间，不必每次乘车都考虑换汇。",
            },
            {
              label: "东京出发富士山和箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "一日游是东京行程中金额较大的单笔支出之一；在工作日预订即可避开 Revolut 的周末附加费，Wise 则工作日和周末采用相同的收费标准。",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="出发前先用卡支付的项目"
          intro="不论选哪张卡，部分行程不必等到到达后才付款。出发前先付好下面的项目，就不会在周末换汇，也不会占用 ATM 免费取现额度："
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 套餐 →",
              why: "两张卡都要用 App 操作：查看 Wise 余额或 Revolut 方案页面上的免费额度都需要上网，因此抵达日本时手机就要能上网。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "周六到达成田、当天买票，就会落在 Revolut 收取周末附加费的时段。出发前在工作日预订往返票，不论用哪张卡都不会有这个问题。",
            },
            {
              label: "羽田机场利木津巴士",
              ctaLabel: "查看羽田巴士 →",
              why: "到达羽田时也是同样的做法：提前付好车费，进市区就不会占用两张卡的 ATM 免费取现额度。",
            },
            {
              label: "JR HARUKA 机场特快车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "到达关西时，机场列车已经付好，可以把 ATM 免费取现额度留给只收现金的场合。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "用一次刷卡代替多笔日元车费；使用 Revolut Standard 时，只需在购买时留意一次换汇时间。",
            },
            {
              label: "JAPAN RAIL PASS（7、14 或 21 日）",
              ctaLabel: "在 Klook 查看 JR Pass 价格 →",
              why: "一笔金额较大的支出。用 Wise 只换汇一次；使用 Revolut Standard 时请在工作日购买，并先确认方案的换汇限额。",
            },
            {
              label: "东京站／丸之内周边酒店",
              ctaLabel: "在 Klook 查看酒店价格 →",
              why: "常常是旅程中金额最大的一笔；使用 Revolut Standard 时，在工作日付款比周六晚上在酒店前台付款更划算。Wise 工作日和周末采用相同的收费标准。",
            },
          ])}
        />
      }
    />
  );
}
