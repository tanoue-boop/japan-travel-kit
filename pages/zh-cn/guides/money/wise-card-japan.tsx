import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookLink from "../../../../components/KlookLink";
import WiseCardIntl, {
  JAPAN_POST_URL,
  JR_EAST_SUICA_URL,
  KLOOK_REL,
  LA,
  LR,
  LT,
  REVOLUT_ABROAD_URL,
  SEVEN_BANK_EN_URL,
  SEVEN_BANK_URL,
  SEVEN_ELEVEN_PAYMENT_URL,
  WISE_CARD_FEES_GB_URL,
  WISE_CONVERT_GB_JPY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_GUIDE_URL,
  X,
  inlineKlook,
  payBeforeLandItems,
  tripPrepItems,
  wiseCardDates,
  type WiseCardCopy,
} from "../../../../components/WiseCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/wise-card-japan (task jtk-20261231-TR03). The same
 * sections, tables, figures, check dates, Wise links and Klook products as the English page; the
 * layout and the source URLs are components/WiseCardIntl.tsx.
 *
 * Title: "Wise 卡在日本能用吗" with 7-11 ATM 取现 / 手续费 (the question form Singapore and Malaysia
 * readers search; wise.com/zh-cn help and Expatica zh write 取现 and 手续费; checked 30 Dec 2026).
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/wise-card-japan";
const D = wiseCardDates(LOCALE);
const K = inlineKlook(LOCALE);
const EN = "（英文）";

const TITLE = "Wise 卡在日本能用吗？7-11 ATM 取现手续费与免费额度 2026";
const H1 = "Wise 卡在日本怎么用（2026）：7-Eleven ATM 取现手续费与每月免费额度";
const DESC =
  "Wise 卡在日本：7-Eleven（Seven 银行）ATM 可以取现，每次最多 ¥100,000。每月 250 GBP/EUR/USD 以内免费，之后收 2.69%；Seven 银行可能另收手续费。";

const CARD_PAYMENT_FEE = "用日元余额付款免费；否则按中间汇率换汇，英镑约 0.40%（美元 0.36%、欧元 0.51%）";

const faq = [
  {
    q: "Wise 卡在日本能用吗？",
    a: `能用。Wise 卡在接受 Visa 的地方都可以使用，也能在 7-Eleven 店内的 Seven 银行 ATM 和日本邮储银行 ATM 提取日元，每月 250 GBP、EUR 或 USD（400 AUD）以内免费，超出部分收 2.69%。刷卡付款按中间汇率换汇，从英镑换约 0.40%，用日元余额付款则不收费。最常遇到的限制是实体 Suica 卡：JR 东日本表示只能用现金充值。${D.last}确认。`,
  },
  {
    q: "Wise 在日本的 ATM 手续费是多少？",
    a: `在每月额度以内，Wise 不收费；额度由发卡国家决定：英国卡 250 GBP、欧元区 250 EUR、美国卡 250 USD、澳大利亚 400 AUD、日本发行的卡 25,000 JPY。超出后收超出部分的 2.69%（英国、欧元区、澳大利亚），美国卡每次取现收 1.95 USD + 1.95%，日本卡收 100 JPY + 1.75%。ATM 运营方可能另收自己的手续费：日本邮储银行公布每次 ¥220（含税）。Wise 卡费用页面于${D.last}确认。`,
  },
  {
    q: "Wise 可以在 7-Eleven（Seven 银行）ATM 取现吗？",
    a: `可以。7-Eleven 店内的 Seven 银行 ATM 在 00:00–24:00 接受包括 Wise 在内的境外 Visa 和 Mastercard 卡，每次最多取现 ¥100,000（读取磁条时为 ¥30,000）。英国、欧元区和澳大利亚的卡，Wise 每月 250 GBP、EUR 或 USD（400 AUD）以内不收费，超出部分收 2.69%。Seven 银行可能每笔另收手续费，但没有公布金额；ATM 还会询问是否用你的本国货币扣款，请拒绝并用日元付款。${D.seven}确认。`,
  },
  {
    q: "可以用 Wise 卡给 Suica 充值吗？",
    a: `实体 Suica 不行：JR 东日本表示 Suica 只能用现金充值。iPhone 上的 Welcome Suica App 则不同：Wise 自己的 Suica 指南说明了如何把 Wise 卡添加到 Apple 钱包，再用 Apple Pay 为 App 充值。${D.last}确认。`,
  },
  {
    q: "在日本，Wise 和 Revolut 哪个好？",
    a: `大多数短途旅行选 Wise：Wise 不论星期几，从英镑换日元约收 0.40%，ATM 每月 250 GBP 以内免费。Revolut 英国 Standard 方案周末换汇加收 1%，免费取现为 £200 或 5 次，但超出后收 2%，低于 Wise 的 2.69%，所以经常取现的人用 Revolut 可能更省钱。Wise 数字于${D.last}确认，Revolut 于${D.revolut}确认；完整比较见本站的 Wise 和 Revolut 哪个好。`,
  },
];

const moreFaq = [
  {
    q: "在日本用 Wise，应该持有日元还是本国货币？",
    a: `两种都可以。用已持有的日元余额付款免费；${D.last}在 Wise 计算器上，账户内英镑换日元约收 0.40%（美元 0.36%、欧元 0.51%）。没有持有日元时，Wise 会在付款时换汇。提前持有日元只是在出发前锁定汇率，并不能省下换汇手续费，因为手续费在换汇时就会收取。`,
  },
  {
    q: "日本哪些 ATM 可以用 Wise 卡？",
    a: `先用 7-Eleven 店内的 Seven 银行 ATM。Seven 银行列出可使用的境外发行卡有 Visa、Mastercard（含 Maestro 和 Cirrus）、UnionPay、American Express、JCB、Discover 和 Diners Club，每次最多取现 ¥100,000（读取磁条时为 ¥30,000），Visa 和 Mastercard 在 00:00–24:00 都能取现。邮局的日本邮储银行 ATM 也接受境外发行的 Visa 和 Mastercard 卡，每次最多 ¥50,000。${D.operators}确认。`,
  },
  {
    q: "日本的 ATM 会在 Wise 之外另收手续费吗？",
    a: `可能会，而且与 Wise 收取的费用分开计算。日本邮储银行表示，境外发行的卡每次可能收取 ¥220（含税）的 ATM 使用手续费。Seven 银行表示如有手续费会按每笔交易收取，但境外卡页面没有公布金额，所以本页也不列出数字。Wise 自己的日本指南也说明了这个原则：如果看到运营方手续费，“是由 ATM 所有者收取，不是 Wise”。运营方页面于${D.operators}确认。`,
  },
  {
    q: "在日本 ATM 使用 Wise，怎样减少手续费？",
    a: "两个习惯。第一，始终选择用日元付款，而不是本国货币：拒绝动态货币转换（DCC），换汇才会由 Wise 按中间汇率处理。第二，减少取现次数、每次多取一些：这样更容易留在每月免费额度内（250 GBP、EUR 或 USD，或 400 AUD），日本运营方的每笔手续费也会分摊到更多现金上。Seven 银行每次最多可取现 ¥100,000。",
  },
];

const copy: WiseCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "Wise 卡在日本能用吗" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: (
    <>每月 250 USD、GBP 或 EUR 以内免费取现，超出后收 2.69%，日本 ATM 本身的手续费另计。以下数字全部来自 Wise 或 ATM 运营方本身。</>
  ),
  badges: [`${D.last}确认手续费`, "每月 250 以内免费", "7-Eleven ATM"],
  notAdvice: (
    <>
      <strong>本文不构成理财建议。</strong>本指南仅提供一般信息。手续费和额度可能变动，也因你的 Wise 账户注册国家而不同；使用前请在官方{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LT}>Wise 收费页面</a>确认最新内容。本页部分链接为推广联盟链接，我们可能因此获得推广佣金，你无需支付额外费用。{" "}
      <Link href="/disclaimer" hrefLang="en" style={LT}>完整免责声明{EN} →</Link>
    </>
  ),
  answer: {
    h2: "Wise 卡在日本能用吗？",
    body: (
      <>
        <strong>
          能用：ATM 每月 250 GBP、EUR 或 USD（澳大利亚卡为 400 AUD）以内免费取现，之后收超出部分的 2.69%（美国卡每次取现收 1.95 USD +
          1.95%）；刷卡付款按中间汇率换汇，从英镑约收 0.40%（美元 0.36%、欧元 0.51%），如果已经持有日元则不收费。
        </strong>{" "}
        Wise 卡可以在每一家 7-Eleven 的 Seven 银行 ATM 使用，每次最多 ¥100,000，Visa 卡 24 小时可取现；Seven 银行可能每笔另收手续费，但没有公布金额，而
        Wise 的免费额度不论用哪台 ATM 都是每月同样的 250（{D.seven}确认）。日本邮储银行 ATM 也能用（每次最多 ¥50,000），日本邮储银行每次取现另收
        ¥220（含税）；以上依据 Wise 和各运营方官方页面于{D.last}确认。JR 东日本表示实体 Suica 卡只能用现金充值，不过 Wise 自己的 Suica 指南演示了通过
        Apple Pay 用 Wise 卡为 Welcome Suica App 充值。
      </>
    ),
    cta: "申请 Wise 卡 →",
    arrivalLead: "现金和卡准备好之后，下一步是手机上网：",
  },
  seven: {
    label: "7-Eleven",
    h2: "Wise 可以在 7-Eleven（Seven 银行）ATM 取现吗？",
    intro: (
      <>
        可以。每家 7-Eleven 店内的 Seven 银行 ATM 24 小时接受 Wise 这类境外 Visa 和 Mastercard 卡，每次最多取现 ¥100,000；Wise 每月 250 GBP、EUR 或
        USD 以内不收费，超出部分收 2.69%（英国和欧元区的卡）。机器提议用你的本国货币扣款时，请选择用日元扣款。
      </>
    ),
    headers: ["在 7-Eleven ATM", "使用 Wise 卡", "来源"],
    rows: [
      ["结论", "可以用；减少次数、每次多取，并用日元付款", "Seven 银行 · Wise"],
      ["每次取现", "最多 ¥100,000（读取磁条而不是芯片时为 ¥30,000）", "Seven 银行"],
      ["营业时间", "Visa 和 Mastercard 00:00–24:00", "Seven 银行"],
      ["Seven 银行本身的手续费", "如有手续费按每笔交易收取；没有公布金额", "Seven 银行"],
      ["Wise 免费额度", "每月 250 GBP / EUR / USD（400 AUD、25,000 JPY），之后收 2.69%（英国、欧盟、澳大利亚）", "Wise 卡费用页面"],
      ["屏幕上的币种选项", "Seven 银行会提议用本国货币向 Visa 和 Mastercard 扣款；请拒绝并用日元付款", "Seven 银行"],
    ],
    sources: (
      <>
        最后确认：{D.seven} ·{" "}
        <a href={SEVEN_BANK_EN_URL} {...X} style={LA}>Seven 银行：用境外卡取现</a> ·{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 卡费用（英国）</a>。其他 ATM 和限额请看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>日本可用境外卡的 ATM{EN}</Link>。
      </>
    ),
    cta: "申请可在 7-Eleven ATM 使用的 Wise 卡 →",
  },
  where: {
    label: "可用场景",
    h2: "Wise 卡在日本哪里能用？各种用途的费用是多少？",
    intro: (
      <>接受 Visa 的地方都能用，包括 7-Eleven 和酒店，也能在 Seven 银行和日本邮储银行 ATM 取现。日常唯一的例外是实体 Suica 卡：JR 东日本只接受现金充值。</>
    ),
    headers: ["场景", "能用 Wise 卡吗？", "费用", "说明"],
    rows: [
      [
        "结论",
        "可以：接受 Visa 的地方都能用，另加 Seven 银行和日本邮储银行 ATM",
        "刷卡：约 0.4%，用日元付款免费。ATM：每月 250 GBP/EUR/USD 以内免费，之后收 2.69%",
        "常见的例外只有实体 Suica 充值：JR 东日本只收现金",
      ],
      ["便利店（7-Eleven）", "可以", CARD_PAYMENT_FEE, "7-Eleven 列出的付款方式包括 Visa 和 Mastercard（以及 Apple Pay、Google Pay）"],
      [
        "Suica 充值",
        "实体 Suica：不行（只收现金）。iPhone 的 Welcome Suica App：可以，通过 Apple Pay",
        `App 充值：${CARD_PAYMENT_FEE}`,
        "JR 东日本：充值“只能使用现金”。Wise 的 Suica 指南说明了用添加到 Apple 钱包的 Wise 卡为 App 充值的步骤",
      ],
      [
        "ATM：Seven 银行（7-Eleven）",
        "可以，每次最多 ¥100,000（读取磁条时为 ¥30,000）",
        "Wise：每月 250 GBP/EUR/USD（400 AUD）以内免费，之后收 2.69%（美国卡：1.95 USD + 1.95%）",
        "Seven 银行如有手续费按每笔收取，但没有公布金额；Visa 和 Mastercard 00:00–24:00",
      ],
      [
        "ATM：日本邮储银行（Yucho）",
        "可以，每次最多 ¥50,000",
        "同样的 Wise 免费额度，另加日本邮储银行每次 ¥220（含税）",
        "邮局 ATM 周一至周六 07:00–23:00，周日和节假日 07:00–21:00",
      ],
      [
        "电车和地铁",
        "通过 Welcome Suica App（用 Apple Pay 充值）或提前在网上购买的通票",
        CARD_PAYMENT_FEE,
        "实体 Suica 在售票机上仍然需要现金；见 Suica 一行",
      ],
      ["酒店", "可以，只要酒店接受 Visa", CARD_PAYMENT_FEE, "刷卡机提议用本国货币付款时请选日元：那个汇率由商家决定，不是 Wise"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>（以及 /us、/de、/au 版本）、
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>Wise 英镑换日元计算器</a>、
        <a href={SEVEN_ELEVEN_PAYMENT_URL} {...X} style={LA}>7-Eleven 店内付款方式</a>、
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 东日本 Suica</a>、
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Wise 的 Suica 指南</a>、
        <a href={SEVEN_BANK_URL} {...X} style={LA}>Seven 银行</a>与
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本邮储银行</a>。任何刷卡机或 ATM 提议用本国货币付款时，请选日元：另一个选项的汇率由商家决定，不是
        Wise。各城市的车票、通票和 IC 卡，请看本站的{" "}
        <Link href="/zh-cn/guides/transport/tokyo-transportation" style={LA}>东京交通攻略</Link>。
      </>
    ),
  },
  bridge: {
    para: (
      <>
        因此，对希望刷卡享受中间汇率、现金只大额取两三次的游客来说，Wise 是很好的选择；如果打算每次只取 ¥10,000，就不合适。要估算取现金额，请看{" "}
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={LA}>日本旅游带多少日元现金</Link>；要和其他卡比较，请看本站的{" "}
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={LA}>日本旅游银行卡推荐</Link>排名，或完整的{" "}
        <Link href="/guides/money" hrefLang="en" style={LA}>日本钱款与支付指南{EN}</Link>。
      </>
    ),
    note: (
      <>
        ATM 免费额度、日本 ATM 的限额和手续费、换汇手续费以及 Suica 充值规则，都于{D.last}在 Wise 和各运营方的官方页面重新确认；手机钱包支持国家列表于
        {D.wallets}确认。运营方没有公布金额的项目，本页如实注明没有公布，不自行推测。{" "}
        <a href="#wise-fees-japan" style={LA}>跳到手续费表 ↓</a>
      </>
    ),
  },
  quick: {
    label: "快速结论",
    stats: [
      ["日本能用吗？", "能用"],
      ["ATM 每月免费额度", "250 USD/GBP/EUR"],
      ["超出额度后", "2.69%"],
    ],
    text: (
      <>
        <strong>简单来说：</strong>Wise 是在日本消费最划算的方式之一：中间汇率、没有月费，每月还有免费 ATM 额度。记住两个原则：始终
        <strong>用日元付款</strong>（拒绝 DCC），并且<strong>减少次数、每次多取</strong>，因为日本运营方的手续费按每笔交易收取。
      </>
    ),
    more: (
      <>
        想和 Revolut 比较？请看本站的 <Link href="/zh-cn/guides/money/wise-vs-revolut-japan" style={{ fontWeight: 600 }}>Wise 和 Revolut 哪个好</Link>。
      </>
    ),
  },
  bookingLead: "卡准备好了？抵达前把手机上网也准备好。",
  fees: {
    label: "手续费",
    h2: "Wise 卡在日本要花多少钱？",
    intro: (
      <>换日元约 0.4%，ATM 每月前 250 GBP、EUR 或 USD 不收费，卡只收一次性费用。没有月费；在日本唯一的费用是 ATM 运营方自己的手续费。</>
    ),
    headers: ["费用项目", "Wise", "说明"],
    rows: [
      ["结论", "刷卡便宜，ATM 现金每月前 250 GBP / EUR / USD（400 AUD）免费", "日本 ATM 运营方可能每笔另收手续费"],
      ["换成日元", "英镑约 0.40%、美元 0.36%、欧元 0.51%、澳元 0.38%", "中间汇率；Wise 按币种定价换汇费（英国收费页面：“0.24% 起”）"],
      ["用日元余额付款", "免费", "Wise：用已持有的币种付款免费"],
      ["每月免费 ATM 现金", "250 GBP · 250 EUR · 250 USD · 400 AUD · 25,000 JPY", "由发卡国家决定，与取现地点无关"],
      ["超出额度后", "超出部分的 2.69%（英国、欧元区、澳大利亚）", "美国卡：每次取现 1.95 USD + 1.95%；日本卡：100 JPY + 1.75%"],
      ["日本 ATM 运营方手续费", "不是 Wise 的费用", "日本邮储银行：每次 ¥220（含税）；Seven 银行没有公布金额"],
      ["卡费", "7 GBP · 7 EUR · 9 USD · 10 AUD · 1,200 JPY，一次性", "没有月费；虚拟卡免费"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>（以及 /us、/de、/au、/jp 版本），以及 Wise 的
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>英镑换日元计算器</a>（账户之间换汇 1,000 单位）。Wise 按币种定价换汇费，大额换汇有折扣，确认前
        App 会显示确切费用。运营方手续费：
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本邮储银行</a>。和在机场柜台换现金相比如何，请看本站的{" "}
        <Link href="/zh-cn/guides/money/currency-exchange-japan" style={LA}>日元兑换哪里划算</Link>。
      </>
    ),
  },
  allowance: {
    label: "各国比较",
    h2: "Wise 在日本的 ATM 手续费是多少？",
    intro: (
      <>
        在每月额度以内不收费（250 GBP、EUR 或 USD，或 400 AUD），之后收超出部分的 2.69%（美国卡每次取现收 1.95 USD + 1.95%），日本运营方的手续费另计。要注意的是，这个额度根本不是日本定的：Wise
        按你最新一张卡的发卡国家决定额度，所以站在同一台 7-Eleven ATM 前的两位游客，条件可能不同。各国游客该先带哪张卡（包括 Starling 和 Monzo），请看{" "}
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={LA}>日本旅游银行卡推荐</Link>。
      </>
    ),
    headers: ["发卡国家", "ATM 免费取现", "超出额度的费用", "一次性卡费"],
    rows: [
      ["英国", "每月 250 GBP", "超出 250 GBP 部分的 2.69%", "7 GBP"],
      ["欧元区", "每月 250 EUR", "超出 250 EUR 部分的 2.69%", "7 EUR"],
      ["美国", "每月 250 USD", "当月超过 250 USD 后，每次取现 1.95 USD + 1.95%", "9 USD"],
      ["澳大利亚", "每月 400 AUD", "超出 400 AUD 部分的 2.69%", "10 AUD"],
      ["日本", "每月 25,000 JPY", "超出 25,000 JPY 部分收 100 JPY + 1.75%", "1,200 JPY"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：各国的 Wise 卡费用页面（wise.com/gb、/de、/us、/au 和 /jp 的 pricing/card-fees）。Wise 于 2026 年 5 月
        1 日调整了这套收费，并按最新一张卡的发卡国家（通常是账户的注册地址）决定；因此旧攻略里写的固定 1.75% 或 ¥30,000 额度，描述的是之前的规则。额度每月重置，不是每次旅行重置。{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LA}>到 Wise 确认最新数字 →</a>
      </>
    ),
  },
  atms: {
    label: "各家 ATM",
    h2: "日本哪些 ATM 接受 Wise 卡？",
    intro: (
      <>Seven 银行和日本邮储银行，也就是 Wise 在自己的日本指南中列出的两家。两者之中 Seven 银行更好找（几乎每家 7-Eleven 都有），单次可取现的金额也多一倍。</>
    ),
    headers: ["ATM", "接受境外发行的卡吗？", "每次最多取现", "运营方本身的手续费"],
    rows: [
      [
        "Seven 银行：7-Eleven 店内（推荐）",
        "接受：Visa、Mastercard（含 Maestro 和 Cirrus）、UnionPay、American Express、JCB、Discover、Diners Club",
        "每次 ¥100,000；ATM 读取磁条而不是芯片时为 ¥30,000",
        "没有公布金额：Seven 银行只说明手续费因卡组织而异，按每笔交易收取",
      ],
      [
        "日本邮储银行：邮局和部分 FamilyMart",
        "接受：Visa、PLUS、Mastercard、Maestro、Cirrus、JCB、China UnionPay、DISCOVER",
        "每次 ¥50,000",
        "日本邮储银行自己的说明：每次 ¥220（含税）",
      ],
      ["AEON 银行、Lawson、E-net 等其他便利店 ATM", "本页不作判断", "—", "已确认的官方资料没有公布"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：
        <a href={SEVEN_BANK_URL} {...X} style={LA}>Seven 银行境外卡</a>与
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本邮储银行境外卡</a>。营业时间也不同：Seven 银行的 Visa 和 Mastercard 服务为 00:00–24:00；日本邮储银行
        ATM 周一至周六 07:00–23:00、周日和节假日 07:00–21:00，设在 FamilyMart 的机器为 00:05–23:55。哪些机器在哪里、卡被拒时怎么办，请看同时介绍
        AEON 银行和 Lawson 银行的{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>日本可用境外卡的 ATM{EN}</Link>。
      </>
    ),
  },
  operator: {
    label: "另一笔费用",
    h2: "日本的 ATM 会另外收手续费吗？",
    paras: [
      <>
        会，而且是由机器而不是 Wise 收取，所以即使在 Wise 免费额度内取现，也不等于完全免费。日本邮储银行表示境外发行的卡 ATM 使用手续费为
        <strong>每次 ¥220（含税）</strong>。Seven 银行表示手续费因卡组织而异、按每笔交易收取，但境外卡页面没有公布金额，所以本页不列出数字。Wise
        在自己的日本指南中说得很清楚：如果看到运营方手续费，&ldquo;是由 ATM 所有者收取，不是 Wise&rdquo;。
      </>,
      <>
        这笔费用按交易次数而不是金额计算，所以减少次数、每次多取更划算。在 Seven 银行 ATM 取一次 ¥100,000 只付一次运营方手续费；分五次各取 ¥20,000
        就要付五次。
      </>,
      <>
        一开始就少用现金也有帮助：游客在到达大厅 ATM 排队要买的东西中，有两样根本不需要日元，因为出发前就能用卡付款。有了
        <KlookLink href={K.esim} target="_blank" rel={KLOOK_REL} style={LA}>日本 eSIM</KlookLink>，落地就能上网，不必到柜台购买；
        <KlookLink href={K.subway} target="_blank" rel={KLOOK_REL} style={LA}>东京地铁通票</KlookLink>可乘坐东京 Metro 和都营地铁，不必用现金给 IC
        卡充值。两个链接都前往 Klook，Klook 会向本站支付推广佣金，你无需支付额外费用；Klook 的价格随日期变动，所以本页不列出。
      </>,
    ],
    cta: "前往 Wise →",
  },
  wallets: {
    label: "手机支付",
    h2: "在日本可以把 Wise 卡绑定 Apple Pay 或 Google Pay 吗？",
    para: (
      <>
        大多数卡可以；Suica 是另一个问题，见下方说明。Wise 帮助中心表示，在澳大利亚、巴西、加拿大、支持的 EEA 国家、以色列、日本、马来西亚、新西兰、新加坡、美国或英国发行的卡可以添加到
        <strong>Apple Pay</strong>。<strong>Google Pay</strong> 的支持国家相近（包括英国、美国、澳大利亚、加拿大、巴西、以色列、新加坡和大部分 EEA 国家），但 Wise
        特别注明了一个例外：日本发行的卡“目前无法使用”。Wise 英国卡页面还列出了二维码付款，与 Apple Pay、Google Pay 并列。
      </>
    ),
  },
  suica: {
    label: "Suica",
    h2: "可以用 Wise 卡给 Suica 充值吗？",
    para: (
      <>
        实体 Suica 卡不行：JR 东日本表示 Suica 充值“只能使用现金”，Suica“无法使用信用卡充值”。iPhone 上的 Welcome Suica App 是例外：Wise 自己的
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Suica 指南</a>说明了把 Wise 卡添加到 Apple 钱包，再在 App 中点击“Top Up with Apple Pay”的步骤。{D.last}确认。押金、退款和充值方式请看本站的{" "}
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={LA}>日本交通 IC 卡</Link>攻略；普通银行卡感应就能通过哪些闸机，请看{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={LA}>日本非接触式支付指南{EN}</Link>。
      </>
    ),
  },
  revolut: {
    label: "正面比较",
    h2: "在日本，Wise 和 Revolut 哪个好？",
    paras: [
      <>
        刷卡和周末消费选 Wise，使用付费方案、经常在 ATM 取现选 Revolut。两张卡的收费表按方案并排比较，请看本站的{" "}
        <Link href="/zh-cn/guides/money/wise-vs-revolut-japan" style={LA}>Wise 和 Revolut 哪个好</Link>。
      </>,
      <>
        想要单一汇率、单一公开手续费、不必费心管理，选 Wise；愿意配合方案规则换取更高的 ATM 免费额度，选 Revolut。两者最大的区别在于收费的设计：Wise
        不论星期几都收同样的换汇手续费，Revolut 的额度和周末汇率则取决于你的方案等级。Revolut 各方案的 ATM 免费现金和周末加价，整理在本站的{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={LA}>在日本使用 Revolut{EN}</Link>指南中。
      </>,
    ],
    headers: ["", "Wise（英国卡）", "Revolut Standard（英国）", "现金"],
    rows: [
      ["适合谁", "大多数游客：单一公开手续费，周末不加价", "使用付费方案、经常取现的人", "小餐馆、寺庙等不收卡的地方"],
      ["每月免费 ATM 现金", "250 GBP", "£200 或 5 次，以先达到者为准", "—"],
      ["超出额度后", "超出部分的 2.69%", "2%（最低 £1）", "—"],
      ["换成日元", "从英镑约 0.40%，不分星期几", "周一至周五每月 £1,000 以内不加收；周末 1%", "兑换柜台自己的汇率"],
      ["实体 Suica 充值", "不行（只收现金）", "不行（只收现金）", "可以"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 英国卡费用</a>、
        <a href={REVOLUT_ABROAD_URL} {...X} style={LA}>Revolut：在境外使用 Revolut</a>与
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 东日本 Suica</a>。用工作日换好的日元消费，不会产生 Revolut 的周末费用。
      </>
    ),
    more: (
      <>
        这项比较内容较多，所以单独做了一页，两张收费表并排列出：
        <Link href="/zh-cn/guides/money/wise-vs-revolut-japan" style={LA}>Wise 和 Revolut 哪个好</Link>。如果想看两者与其他卡（包括境外完全不收费的卡）相比的位置，请从本站的{" "}
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={LA}>日本旅游银行卡推荐</Link>开始。
      </>
    ),
  },
  what: {
    label: "概况",
    h2: "Wise 卡是什么？",
    paras: [
      <>
        Wise（原名 TransferWise）是附带借记卡的多币种账户。它不像传统银行那样在汇率上加价，而是按中间汇率换汇（用 Wise 的话说，就是“在 Google
        上查得到的汇率”），另外收取明码标示的手续费。机场和市区兑换柜台公布的日元汇率与中间汇率相差多少，请看本站的{" "}
        <Link href="/zh-cn/guides/money/currency-exchange-japan" style={LA}>日元兑换哪里划算</Link>。
      </>,
      <>
        一个账户可以持有包括日元在内的数十种货币。你可以在出发前换好日元、从日元余额付款，也可以持有本国货币、消费时再由 Wise 换汇。这是借记卡而不是信用卡，只能用已存入的金额消费。
      </>,
    ],
  },
  how: {
    label: "使用方法",
    h2: "在日本怎么使用 Wise",
    steps: [
      {
        title: "出发前申请卡并存入资金",
        desc: "Wise 卡通过邮寄送达，请在旅行前尽早申请。把钱存入账户，如果愿意也可以提前换成日元，在出发前按中间汇率锁定汇率。",
      },
      {
        title: "持有日元，或让 Wise 自动换汇",
        desc: "你可以把钱换成日元持有在 Wise 账户中，也可以直接用其他币种消费，在付款时由 Wise 换汇。Wise 英国卡页面表示，如果你没有持有该币种，“我们会按最优汇率自动换汇”；持有日元只是让你可以提前锁定汇率。",
      },
      {
        title: "始终选择用日元（JPY）付款",
        desc: "刷卡机和 ATM 可能提议用你的本国货币代替日元付款，这就是动态货币转换（DCC），汇率由商家而不是 Wise 决定。请拒绝并用 JPY 付款，让 Wise 按中间汇率换汇。",
      },
      {
        title: "大额取现，不要小额多次",
        desc: "Seven 银行表示境外发行的卡每次可取现 ¥100,000（机器必须读取磁条时为 ¥30,000），日本邮储银行为 ¥50,000。日本运营方的手续费按每笔收取，所以一次大额取现比三次小额更便宜；而且 Wise 额度按月计算，长途和短途旅行共用同样的免费额度。",
      },
    ],
    cta: "前往 Wise →",
  },
  prosCons: {
    label: "评估",
    h2: "在日本使用 Wise 的优缺点",
    prosLabel: "优点",
    consLabel: "缺点",
    pros: [
      "中间汇率：用 Wise 的话说，就是“在 Google 上查得到的汇率”",
      "没有月费或年费，只收一次性卡费（9 USD / 7 GBP / 7 EUR / 10 AUD）",
      "每月 250 USD、GBP 或 EUR，或 400 AUD 以内 ATM 取现免费",
      "用已持有的日元余额付款列为免费",
      "可在 Seven 银行和日本邮储银行 ATM 使用：Wise 自己为日本列出的两家",
      "美国、英国、EEA、澳大利亚和其他列出国家的卡可以添加到 Apple Pay 和 Google Pay",
    ],
    cons: [
      "日本机器另收手续费：日本邮储银行公布每次 ¥220（含税）",
      "超出每月额度后收 2.69%，美国卡每次取现收 1.95 USD + 1.95%",
      "额度按月而不是按次旅行计算：两周的旅行和周末旅行一样是 250",
      "不是信用卡，没有购物保障和积分",
      "在日本发行的 Wise 卡无法使用 Google Pay",
      "需要用手机 App 设置和管理",
    ],
  },
  cash: {
    label: "别忘了现金",
    h2: "你仍然需要一些现金",
    paras: [
      <>
        即使有好用的卡，日本仍有很多地方只收现金：小餐馆、居酒屋、寺庙、神社和市场摊位常常只收现金（逐一整理的地点见{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>在日本可以只刷卡不带现金吗{EN}</Link>）。抵达时一次大额取现、作为备用现金，运营方手续费会比隔天就取一次更少。
      </>,
      <>
        在需要动用备用现金之前，最值得先解决的是离开机场的交通，因为这是少数能提前用卡支付的日本交通费之一：
        <KlookLink href={K.nex} target="_blank" rel={KLOOK_REL} style={LA}>成田特快 N&apos;EX 往返票</KlookLink>出发前就能在 Klook 购买，到达大厅的 ATM
        就成为可以选择使用、而不是非用不可的地方。此链接为推广联盟链接，价格以 Klook 为准。
      </>,
      <>
        哪些机器接受境外卡、卡被拒时怎么办，请看本站的{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LR}>日本 ATM 指南{EN}</Link>；哪些地方能刷卡，请看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>现金与刷卡指南{EN}</Link>。
      </>,
      <>
        以日元定价的通票最先体现卡的汇率差别：从新宿出发的{" "}
        <Link href="/zh-cn/guides/attractions/hakone-free-pass" style={LA}>箱根周游券</Link>和{" "}
        <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={LA}>JR 关西地区铁路周游券</Link>都以日元定价。在境外使用 Wise App 也需要手机上网，本站的{" "}
        <Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={LA}>日本最便宜 eSIM{EN}</Link>排名列出了各容量的最低价格。医疗保障需要另外购买：请看本站的{" "}
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={LA}>日本旅游保险推荐</Link>。
      </>,
    ],
  },
  faqHeading: "Wise 卡在日本：常见问题",
  faq,
  moreFaq,
  related: [
    { href: "/zh-cn/guides/money/how-much-yen-to-bring-japan", title: "日本旅游带多少日元现金？每天 ¥3,000～¥5,000" },
    { href: "/zh-cn/guides/money/wise-vs-revolut-japan", title: "Wise 和 Revolut 哪个好？日本旅游多币种卡比较 2026" },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：境外卡与手续费 2026${EN}` },
    { href: "/guides/money/cash-vs-card-japan", title: `日本用现金还是刷卡 2026：能刷卡和需要日元的地方${EN}` },
    { href: "/guides/money/revolut-card-japan", title: `在日本能用 Revolut 吗？手续费与 ATM 2026${EN}` },
  ],
  banner: {
    title: "出发前准备好 Wise 卡",
    desc: "卡通过邮寄送达，请提前申请。抵达日本就能按中间汇率消费，不必去机场兑换柜台。",
    cta: "前往 Wise →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnWiseCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="抵达前付款"
          heading="抵达前可以先用卡支付哪些费用？"
          intro="每一笔在出发前付清的预订，都能让抵达当天少用一点 ATM 免费额度，也少付一次日本机器的每笔手续费。以下六项都能在出发前通过 Klook 预订；机场交通请按你抵达的机场选择："
          items={payBeforeLandItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "冻结卡、查看每笔换汇和确认 ATM 额度都在 Wise App 中操作，所以在到达闸口就能上网，比用其他卡时更重要。",
            },
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner 车票 →",
              why: "成田到上野或日暮里，出发前先用卡付款，不必落地后在售票机用日元购买。",
            },
            {
              label: "成田机场利木津巴士",
              ctaLabel: "查看利木津巴士 →",
              why: "从成田前往东京市区各站点和酒店的巴士，车费在出发前付清。",
            },
            {
              label: "JR HARUKA 关西机场特快车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "抵达关西机场的游客：前往京都或大阪的 JR HARUKA，出发前购买，不必到 JR 售票处。",
            },
            {
              label: "东京地铁通票（24 / 48 / 72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "东京 Metro 和都营地铁 24、48 或 72 小时不限次数乘坐，不必一直用现金给 IC 卡充值。",
            },
            {
              label: "东京出发富士山与箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "固定发车时间的巴士座位本来就要提前预订，也是东京行程中金额较大的单笔费用之一，适合按看得到的汇率付款。",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="其他行前准备"
          intro="卡申请好之后，还有三项预订值得趁出发前在家完成，不必等到到达大厅："
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "Wise 卡完全通过 App 管理，出发前开通日本 eSIM，落地就能查看余额和冻结卡。",
            },
            {
              label: "成田特快 N'EX 往返票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "提前预订成田和东京之间的往返票，就是出发前先用卡付清一笔车费，不必抵达后在售票处购买。",
            },
            {
              label: "东京地铁通票（24 / 48 / 72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "境外非接触式银行卡无法通过东京 Metro 和都营地铁的闸机，所以预付的地铁通票是不需要 IC 卡余额就能乘坐的最简单方式。",
            },
          ])}
        />
      }
    />
  );
}
