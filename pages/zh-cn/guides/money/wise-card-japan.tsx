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

const CARD_PAYMENT_FEE = "使用日元余额付款不收取手续费；使用其他币种付款时按中间汇率换汇，英镑约 0.40%（美元 0.36%、欧元 0.51%）";

const faq = [
  {
    q: "Wise 卡在日本能用吗？",
    a: `能用。凡是接受 Visa 的商户都可以使用 Wise 卡，也能在 7-Eleven 店内的 Seven 银行 ATM 和日本邮储银行 ATM 提取日元，每月 250 GBP、EUR 或 USD（400 AUD）以内免费，超出部分按 2.69% 收费。刷卡付款按中间汇率换汇，用英镑兑换日元的手续费约为 0.40%，用日元余额付款则不收费。最常见的使用限制是实体 Suica 卡：JR 东日本表示只能用现金充值。${D.last}确认。`,
  },
  {
    q: "Wise 在日本的 ATM 手续费是多少？",
    a: `在每月额度以内，Wise 不收费；额度由发卡国家决定：英国卡 250 GBP、欧元区 250 EUR、美国卡 250 USD、澳大利亚 400 AUD、日本发行的卡 25,000 JPY。超出部分按 2.69% 收费（英国、欧元区、澳大利亚），美国卡每次取现收 1.95 USD + 1.95%，日本发行的卡收 100 JPY + 1.75%。ATM 运营方可能另收自己的手续费：日本邮储银行公布每次 ¥220（含税）。Wise 卡费用页面于${D.last}确认。`,
  },
  {
    q: "Wise 可以在 7-Eleven（Seven 银行）ATM 取现吗？",
    a: `可以。7-Eleven 店内的 Seven 银行 ATM 在 00:00–24:00 接受包括 Wise 在内的境外 Visa 和 Mastercard 卡，每次最多取现 ¥100,000（读取磁条时为 ¥30,000）。英国、欧元区和澳大利亚的卡，Wise 每月 250 GBP、EUR 或 USD（400 AUD）以内不收费，超出部分按 2.69% 收费。Seven 银行可能每笔另收手续费，但没有公布金额；ATM 还会询问是否用你的本国货币扣款，请拒绝并用日元付款。${D.seven}确认。`,
  },
  {
    q: "可以用 Wise 卡给 Suica 充值吗？",
    a: `实体 Suica 不行：JR 东日本表示 Suica 只能用现金充值。iPhone 上的 Welcome Suica App 则不同：Wise 官方的 Suica 使用指南介绍了如何将 Wise 卡添加到 Apple 钱包，再用 Apple Pay 为 App 充值。${D.last}确认。`,
  },
  {
    q: "在日本，Wise 和 Revolut 哪个好？",
    a: `大多数短途旅行选 Wise：Wise 不论星期几，从英镑换日元约收 0.40%，ATM 每月 250 GBP 以内免费。Revolut 英国 Standard 方案周末换汇加收 1%，免费取现为 £200 或 5 次，但超出后收 2%，低于 Wise 的 2.69%，所以经常取现的人用 Revolut 可能更省钱。Wise 数字于${D.last}确认，Revolut 于${D.revolut}确认；完整比较见本站的 Wise 和 Revolut 哪个好。`,
  },
];

const moreFaq = [
  {
    q: "在日本用 Wise，应该持有日元还是本国货币？",
    a: `两种都可以。使用已有的日元余额付款不收取手续费；${D.last}在 Wise 计算器上，账户内英镑换日元约收 0.40%（美元 0.36%、欧元 0.51%）。没有持有日元时，Wise 会在付款时换汇。提前持有日元只是在出发前锁定汇率，并不能省下换汇手续费，因为手续费在换汇时就会收取。`,
  },
  {
    q: "日本哪些 ATM 可以使用 Wise 卡？",
    a: `先用 7-Eleven 店内的 Seven 银行 ATM。Seven 银行列出可使用的境外发行卡有 Visa、Mastercard（含 Maestro 和 Cirrus）、UnionPay、American Express、JCB、Discover 和 Diners Club，每次最多取现 ¥100,000（读取磁条时为 ¥30,000），Visa 和 Mastercard 在 00:00–24:00 都能取现。邮局的日本邮储银行 ATM 也接受境外发行的 Visa 和 Mastercard 卡，每次最多 ¥50,000。${D.operators}确认。`,
  },
  {
    q: "日本的 ATM 会在 Wise 之外另收手续费吗？",
    a: `可能会，而且与 Wise 收取的费用分开计算。日本邮储银行表示，使用境外发行的银行卡取现，每笔可能收取 ¥220（含税）的 ATM 使用手续费。Seven 银行表示如有手续费会按每笔交易收取，但境外卡页面没有公布金额，所以本页也不列出数字。Wise 自己的日本指南也说明了这个原则：如果看到运营方手续费，“是由 ATM 所有者收取，不是 Wise”。运营方页面于${D.operators}确认。`,
  },
  {
    q: "在日本 ATM 使用 Wise，怎样减少手续费？",
    a: "记住两个习惯。第一，始终选择用日元付款，而不是本国货币：拒绝动态货币转换（DCC），换汇才会由 Wise 按中间汇率处理。第二，减少取现次数、每次多取一些：这样更容易留在每月免费额度内（250 GBP、EUR 或 USD，或 400 AUD），日本运营方的每笔手续费也会分摊到更多现金上。Seven 银行每次最多可取现 ¥100,000。",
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
    <>每月 250 USD、GBP 或 EUR 以内免费取现，超出部分按 2.69% 收费，日本 ATM 运营方收取的手续费另计。以下数字全部来自 Wise 或 ATM 运营方本身。</>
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
          能用：ATM 每月 250 GBP、EUR 或 USD（澳大利亚卡为 400 AUD）以内免费取现，超出部分按 2.69% 收费（美国卡每次取现收 1.95 USD +
          1.95%）；刷卡付款按中间汇率换汇，用英镑兑换日元的手续费约为 0.40%（美元 0.36%、欧元 0.51%），如果使用账户中已有的日元余额付款，则不收取换汇手续费。
        </strong>{" "}
        Wise 卡可以在所有 7-Eleven 门店内的 Seven 银行 ATM 使用，每次最多 ¥100,000，Visa 卡 24 小时可取现；Seven 银行可能每笔另收手续费，但没有公布金额，而
        无论使用哪家 ATM，Wise 每月免费取现额度均为 250（{D.seven}确认）。日本邮储银行 ATM 也能用（每次最多 ¥50,000），日本邮储银行每笔取现另收
        ¥220（含税）；以上依据 Wise 和各运营方官方页面于{D.last}确认。JR 东日本表示实体 Suica 卡只能用现金充值，不过 Wise 官方的 Suica 使用指南演示了通过
        Apple Pay 用 Wise 卡为 Welcome Suica App 充值。
      </>
    ),
    cta: "申请 Wise 卡 →",
    arrivalLead: "准备好现金和银行卡后，下一步是手机上网：",
  },
  seven: {
    label: "7-Eleven",
    h2: "Wise 可以在 7-Eleven（Seven 银行）ATM 取现吗？",
    intro: (
      <>
        可以。每家 7-Eleven 店内的 Seven 银行 ATM 24 小时接受 Wise 这类境外 Visa 和 Mastercard 卡，每次最多取现 ¥100,000；Wise 每月 250 GBP、EUR 或
        USD 以内不收费，超出部分按 2.69% 收费（英国和欧元区的卡）。如果 ATM 提示以你的本国货币扣款，请选择用日元扣款。
      </>
    ),
    headers: ["在 7-Eleven ATM", "使用 Wise 卡", "来源"],
    rows: [
      ["结论", "可以用；减少取现次数，每次多取一些，并用日元付款", "Seven 银行 · Wise"],
      ["每次取现", "最多 ¥100,000（如果 ATM 通过磁条而非芯片读取银行卡，为 ¥30,000）", "Seven 银行"],
      ["营业时间", "Visa 和 Mastercard 00:00–24:00", "Seven 银行"],
      ["Seven 银行本身的手续费", "如有手续费按每笔交易收取；没有公布金额", "Seven 银行"],
      ["Wise 免费额度", "每月 250 GBP / EUR / USD（400 AUD、25,000 JPY），超出部分按 2.69% 收费（英国、欧盟、澳大利亚）", "Wise 卡费用页面"],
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
      <>凡是接受 Visa 的商户都能用，包括 7-Eleven 和酒店，也能在 Seven 银行和日本邮储银行 ATM 取现。日常消费中唯一的例外是实体 Suica 卡：JR 东日本只接受现金充值。</>
    ),
    headers: ["场景", "能用 Wise 卡吗？", "费用", "说明"],
    rows: [
      [
        "结论",
        "可以：凡是接受 Visa 的商户都能用，也可以在 Seven 银行和日本邮储银行 ATM 取现",
        "刷卡：换汇手续费约 0.4%，用日元余额付款免费。ATM：每月 250 GBP/EUR/USD 以内免费，超出部分按 2.69% 收费",
        "常见的例外只有实体 Suica 充值：JR 东日本只收现金",
      ],
      ["便利店（7-Eleven）", "可以", CARD_PAYMENT_FEE, "7-Eleven 列出的付款方式包括 Visa 和 Mastercard（以及 Apple Pay、Google Pay）"],
      [
        "Suica 充值",
        "实体 Suica：不能用 Wise 卡充值（只收现金）。iPhone 的 Welcome Suica App：可以通过 Apple Pay 用 Wise 卡充值",
        `App 充值：${CARD_PAYMENT_FEE}`,
        "JR 东日本：充值“只能使用现金”。Wise 的 Suica 指南说明了用添加到 Apple 钱包的 Wise 卡为 App 充值的步骤",
      ],
      [
        "ATM：Seven 银行（7-Eleven 店内）",
        "可以，每次最多 ¥100,000（读取磁条时为 ¥30,000）",
        "Wise：每月 250 GBP/EUR/USD（400 AUD）以内免费，超出部分按 2.69% 收费（美国卡：1.95 USD + 1.95%）",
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
      ["酒店", "可以，只要酒店接受 Visa", CARD_PAYMENT_FEE, "如果刷卡机提示以本国货币付款，请选择日元：该汇率由商家决定，而不是 Wise"],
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
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本邮储银行</a>。任何刷卡机或 ATM 提示以本国货币付款时，请选择日元：另一个选项的汇率由商家决定，而不是
        Wise。各城市的车票、通票和 IC 卡，请看本站的{" "}
        <Link href="/zh-cn/guides/transport/tokyo-transportation" style={LA}>东京交通攻略</Link>。
      </>
    ),
  },
  bridge: {
    para: (
      <>
        因此，对希望刷卡享受中间汇率、只分两三次取出较大金额现金的游客来说，Wise 是很好的选择；如果打算每次只取 ¥10,000，就不合适。要估算取现金额，请看{" "}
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
        <strong>简单来说：</strong>Wise 卡是在日本消费最划算的支付方式之一：中间汇率、没有月费，每月还有免费 ATM 额度。记住两个原则：始终
        <strong>用日元付款</strong>（拒绝 DCC），并<strong>减少取现次数，每次多取一些</strong>，因为日本 ATM 运营方的手续费按每笔交易收取。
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
      <>换日元约 0.4%，ATM 每月前 250 GBP、EUR 或 USD 不收费，卡片只收一次性开卡费。没有月费；在日本唯一的费用是 ATM 运营方自己的手续费。</>
    ),
    headers: ["费用项目", "Wise", "说明"],
    rows: [
      ["结论", "刷卡便宜，ATM 每月前 250 GBP / EUR / USD（400 AUD）免费取现", "日本 ATM 运营方可能每笔另收手续费"],
      ["换成日元", "英镑约 0.40%、美元 0.36%、欧元 0.51%、澳元 0.38%", "中间汇率；Wise 按币种定价换汇费（英国收费页面：“0.24% 起”）"],
      ["用日元余额付款", "免费", "Wise：用已持有的币种付款免费"],
      ["每月 ATM 免费取现额度", "250 GBP · 250 EUR · 250 USD · 400 AUD · 25,000 JPY", "由发卡国家决定，与取现地点无关"],
      ["超出额度后", "超出部分的 2.69%（英国、欧元区、澳大利亚）", "美国卡：每次取现 1.95 USD + 1.95%；日本发行的卡：100 JPY + 1.75%"],
      ["日本 ATM 运营方收取的手续费", "不属于 Wise 的费用", "日本邮储银行：每次 ¥220（含税）；Seven 银行没有公布金额"],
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
        在每月额度以内不收费（250 GBP、EUR 或 USD，或 400 AUD），超出部分按 2.69% 收费（美国卡每次取现收 1.95 USD + 1.95%），日本 ATM 运营方收取的手续费另计。要注意的是，这项额度并非由日本方面设定：Wise
        根据你最近一张卡的发卡国家决定额度，所以即使两位游客使用同一台 7-Eleven ATM，适用的条件也可能不同。来自不同国家的游客应该优先携带哪张卡（包括 Starling 和 Monzo），请看{" "}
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
        1 日调整了这套收费，并根据最近一张卡的发卡国家（通常是账户的注册地址）决定；因此旧攻略里写的固定 1.75% 或 ¥30,000 额度，描述的是之前的规则。额度每月重置，不是每次旅行重置。{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LA}>到 Wise 确认最新数字 →</a>
      </>
    ),
  },
  atms: {
    label: "各家 ATM",
    h2: "日本哪些 ATM 可以使用 Wise 卡？",
    intro: (
      <>Seven 银行和日本邮储银行，也就是 Wise 在自己的日本指南中列出的两家。两者之中 Seven 银行的 ATM 更容易找到（几乎每家 7-Eleven 门店内都有），单次可取现的金额也多一倍。</>
    ),
    headers: ["ATM", "是否接受境外发行的银行卡？", "每次最多取现", "运营方本身的手续费"],
    rows: [
      [
        "Seven 银行：7-Eleven 店内（推荐）",
        "接受：Visa、Mastercard（含 Maestro 和 Cirrus）、UnionPay、American Express、JCB、Discover、Diners Club",
        "每次 ¥100,000；如果 ATM 通过磁条而非芯片读取银行卡，为 ¥30,000",
        "没有公布金额：Seven 银行只说明手续费因卡组织而异，按每笔交易收取",
      ],
      [
        "日本邮储银行：邮局和部分 FamilyMart",
        "接受：Visa、PLUS、Mastercard、Maestro、Cirrus、JCB、China UnionPay、DISCOVER",
        "每次 ¥50,000",
        "日本邮储银行自己的说明：每次 ¥220（含税）",
      ],
      ["AEON 银行、Lawson、E-net 等其他便利店内的 ATM", "本页不作判断", "—", "已确认的官方资料没有公布"],
    ],
    sources: (
      <>
        <strong>最后确认：{D.last}。</strong>来源：
        <a href={SEVEN_BANK_URL} {...X} style={LA}>Seven 银行境外卡</a>与
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本邮储银行境外卡</a>。两家 ATM 的服务时间也不同：Seven 银行的 Visa 和 Mastercard 服务为 00:00–24:00；日本邮储银行
        ATM 周一至周六 07:00–23:00、周日和节假日 07:00–21:00，设在 FamilyMart 店内的 ATM 为 00:05–23:55。哪些机器在哪里、卡被拒时怎么办，请看同时介绍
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
        会。这笔费用由 ATM 运营方收取，而不是由 Wise 收取，所以即使在 Wise 免费额度内取现，也不等于完全免费。日本邮储银行表示，使用境外发行的银行卡取现，ATM 使用手续费为
        <strong>每笔 ¥220（含税）</strong>。Seven 银行表示手续费因卡组织而异、按每笔交易收取，但境外卡页面没有公布金额，所以本页不列出数字。Wise
        在自己的日本指南中说得很清楚：如果看到运营方手续费，&ldquo;是由 ATM 所有者收取，不是 Wise&rdquo;。
      </>,
      <>
        这笔费用按交易笔数计算，而不是按取现金额计算，所以减少取现次数、每次多取一些更划算。在 Seven 银行 ATM 取一次 ¥100,000 只付一次运营方手续费；分五次各取 ¥20,000
        就要付五次。
      </>,
      <>
        从一开始就减少现金使用，也能降低相关费用：游客在到达大厅排队取现，但其中有两项费用其实不需要用日元支付，因为出发前就能用卡付款。提前准备好
        <KlookLink href={K.esim} target="_blank" rel={KLOOK_REL} style={LA}>日本 eSIM</KlookLink>，抵达后就能立即上网，无需在机场柜台购买 SIM 卡；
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
        大多数卡可以；Suica 的情况则有所不同，详见下文。Wise 帮助中心表示，在澳大利亚、巴西、加拿大、支持的欧洲经济区（EEA）国家、以色列、日本、马来西亚、新西兰、新加坡、美国或英国发行的卡可以添加到
        <strong>Apple Pay</strong>。<strong>Google Pay</strong> 的支持国家相近（包括英国、美国、澳大利亚、加拿大、巴西、以色列、新加坡和大部分 EEA 国家），但 Wise
        特别注明了一个例外：日本发行的卡“目前无法使用”。Wise 英国的银行卡介绍页面还列出了二维码支付，与 Apple Pay、Google Pay 一并介绍。
      </>
    ),
  },
  suica: {
    label: "Suica",
    h2: "可以用 Wise 卡给 Suica 充值吗？",
    para: (
      <>
        实体 Suica 卡不行：JR 东日本表示 Suica 充值“只能使用现金”，Suica“无法使用信用卡充值”。iPhone 上的 Welcome Suica App 是例外：Wise 官方的
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Suica 使用指南</a>介绍了如何将 Wise 卡添加到 Apple 钱包，然后在 App 中点击“Top Up with Apple Pay”完成充值。{D.last}确认。押金、退款和充值方式请看本站的{" "}
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={LA}>日本交通 IC 卡</Link>攻略；哪些闸机支持直接刷银行卡进出站，请看{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={LA}>日本非接触式支付指南{EN}</Link>。
      </>
    ),
  },
  revolut: {
    label: "直接比较",
    h2: "在日本，Wise 和 Revolut 哪个好？",
    paras: [
      <>
        刷卡和周末消费适合选 Wise；使用付费方案且经常在 ATM 取现，适合选 Revolut。两张卡的收费表按方案并排比较，请看本站的{" "}
        <Link href="/zh-cn/guides/money/wise-vs-revolut-japan" style={LA}>Wise 和 Revolut 哪个好</Link>。
      </>,
      <>
        如果希望汇率和手续费规则简单公开，不想花精力管理，选 Wise；愿意按照方案规则安排使用方式，以获得更高的 ATM 免费取现额度，选 Revolut。两者最大的区别在于收费的设计：Wise
        不论星期几都收同样的换汇手续费，Revolut 的额度和周末汇率则取决于你的方案等级。Revolut 各方案的 ATM 免费取现额度和周末加价，整理在本站的{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={LA}>在日本使用 Revolut{EN}</Link>指南中。
      </>,
    ],
    headers: ["", "Wise（英国卡）", "Revolut Standard（英国）", "现金"],
    rows: [
      ["适合谁", "大多数游客：单一公开手续费，周末不加价", "使用付费方案、经常取现的人", "小餐馆、寺庙等不收卡的地方"],
      ["每月 ATM 免费取现额度", "250 GBP", "£200 或 5 次，以先达到者为准", "—"],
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
        由于比较内容较多，因此单独整理成一页，并排展示两张卡的收费表：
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
        Wise（原名 TransferWise）是提供借记卡的多币种账户。它不像传统银行那样在汇率中额外加收价差，而是按中间汇率换汇（按 Wise 的说法，就是“在 Google
        上查得到的汇率”），另外收取明确列出的手续费。机场和市区兑换柜台公布的日元汇率与中间汇率相差多少，请看本站的{" "}
        <Link href="/zh-cn/guides/money/currency-exchange-japan" style={LA}>日元兑换哪里划算</Link>。
      </>,
      <>
        你可以在一个账户中持有包括日元在内的数十种货币。你可以在出发前换好日元、从日元余额付款，也可以持有本国货币、消费时再由 Wise 换汇。这是借记卡而不是信用卡，只能使用账户中的余额消费。
      </>,
    ],
  },
  how: {
    label: "使用方法",
    h2: "在日本怎么使用 Wise",
    steps: [
      {
        title: "出发前申请卡并存入资金",
        desc: "Wise 卡会通过邮寄方式寄送，请在旅行前尽早申请。向账户充值，如果愿意，也可以在出发前按中间汇率兑换日元，提前锁定汇率。",
      },
      {
        title: "持有日元，或让 Wise 自动换汇",
        desc: "你可以先将资金兑换成日元，并存放在 Wise 账户中，也可以直接用其他币种消费，在付款时由 Wise 换汇。Wise 英国卡页面表示，如果你没有持有该币种，“我们会按最优汇率自动换汇”；持有日元只是让你可以提前锁定汇率。",
      },
      {
        title: "始终选择用日元（JPY）付款",
        desc: "刷卡机和 ATM 可能会提示你选择以本国货币而非日元结算，这就是动态货币转换（DCC），汇率由商家而不是 Wise 决定。请拒绝这一选项，并选择以日元（JPY）付款，让 Wise 按中间汇率换汇。",
      },
      {
        title: "大额取现，不要小额多次",
        desc: "Seven 银行表示境外发行的卡每次可取现 ¥100,000（ATM 必须通过磁条读取银行卡时为 ¥30,000），日本邮储银行为 ¥50,000。日本 ATM 运营方的手续费按每笔交易收取，所以一次大额取现比三次小额更便宜；而且 Wise 额度按月计算，长途旅行和短途旅行使用同一个月度免费额度。",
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
      "中间汇率：按 Wise 的说法，就是“在 Google 上查得到的汇率”",
      "不收取月费或年费，只收一次性开卡费（9 USD / 7 GBP / 7 EUR / 10 AUD）",
      "每月 250 USD、GBP 或 EUR，或 400 AUD 以内 ATM 取现免费",
      "使用已有的日元余额付款不收取手续费",
      "可在 Seven 银行和日本邮储银行 ATM 使用：Wise 自己为日本列出的两家",
      "美国、英国、EEA、澳大利亚及其他列出国家或地区发行的卡可以添加到 Apple Pay 和 Google Pay",
    ],
    cons: [
      "日本 ATM 运营方另收手续费：日本邮储银行公布每次 ¥220（含税）",
      "超出每月额度后收 2.69%，美国卡每次取现收 1.95 USD + 1.95%",
      "额度按月而不是按每次旅行计算：两周的旅行和周末旅行同样是 250",
      "这不是信用卡，因此没有购物保障和积分",
      "在日本发行的 Wise 卡无法使用 Google Pay",
      "需要通过手机 App 设置和管理",
    ],
  },
  cash: {
    label: "别忘了现金",
    h2: "你仍然需要一些现金",
    paras: [
      <>
        即使有方便的银行卡，日本仍有很多地方只收现金：小餐馆、居酒屋、寺庙、神社和市场摊位常常只接受现金（逐一整理的地点见{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>在日本可以只刷卡不带现金吗{EN}</Link>）。抵达后一次性取出较大金额作为备用现金，ATM 运营方收取的手续费会比隔天就取一次更少。
      </>,
      <>
        在需要动用备用现金之前，建议先安排好从机场前往市区的交通，因为这是日本少数可以提前用卡支付的交通费用之一：
        <KlookLink href={K.nex} target="_blank" rel={KLOOK_REL} style={LA}>成田特快 N&apos;EX 往返车票</KlookLink>出发前就能在 Klook 购买，到达大厅的 ATM
        就成为备用选项，而不是非用不可。此链接为推广联盟链接，价格以 Klook 为准。
      </>,
      <>
        哪些机器接受境外卡、卡被拒时怎么办，请看本站的{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LR}>日本 ATM 指南{EN}</Link>；哪些地方能刷卡，请看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>现金与刷卡指南{EN}</Link>。
      </>,
      <>
        购买以日元定价的通票时，最容易体现不同银行卡之间的汇率差异：从新宿出发的{" "}
        <Link href="/zh-cn/guides/attractions/hakone-free-pass" style={LA}>箱根周游券</Link>和{" "}
        <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={LA}>JR 关西地区铁路周游券</Link>都以日元定价。在日本使用 Wise App 也需要手机上网，本站的{" "}
        <Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={LA}>日本最便宜 eSIM{EN}</Link>排名列出了不同流量套餐的最低价格。医疗保障需要另外购买：请看本站的{" "}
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
    desc: "卡通过邮寄送达，请提前申请。抵达日本后即可用 Wise 卡按中间汇率消费，无需去机场兑换柜台。",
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
          intro="每笔在出发前完成付款的预订，都能减少抵达当天对 ATM 免费额度的消耗，也能少付一次日本 ATM 按笔收取的手续费。以下六项都能在出发前通过 Klook 预订；机场交通请按你抵达的机场选择："
          items={payBeforeLandItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "冻结卡、查看每笔换汇和确认 ATM 额度都在 Wise App 中操作，因此，对 Wise 卡来说，一抵达就能上网比其他卡更重要。",
            },
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner 车票 →",
              why: "成田到上野或日暮里，出发前先用卡付款，不必落地后在售票机用日元购买。",
            },
            {
              label: "成田机场利木津巴士",
              ctaLabel: "查看利木津巴士 →",
              why: "从成田机场开往东京市区各站点及酒店的巴士，车费在出发前付清。",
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
              why: "固定发车时间的巴士座位本来就要提前预订，也是东京行程中金额较大的单笔费用之一，适合在汇率明确时提前付款。",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="其他行前准备"
          intro="申请好银行卡后，还有三项预订值得在出发前完成，不必等到抵达机场后再处理："
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "Wise 卡的各项管理都通过 App 完成，出发前开通日本 eSIM，抵达后就可以查看余额和冻结卡片。",
            },
            {
              label: "成田特快 N'EX 往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "提前预订成田机场与东京之间的往返车票，就是出发前先用卡付清一笔车费，不必抵达后在售票处购买。",
            },
            {
              label: "东京地铁通票（24 / 48 / 72 小时）",
              ctaLabel: "查看地铁通票 →",
              why: "境外发行的非接触式银行卡无法直接刷卡通过东京 Metro 和都营地铁的闸机，所以提前购买地铁通票，无需为 IC 卡充值即可乘车，是最简单的方式。",
            },
          ])}
        />
      }
    />
  );
}
