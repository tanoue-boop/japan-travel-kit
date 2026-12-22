import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TravelCardIntl, {
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_FEES_URL,
  REVOLUT_URL,
  WISE_FEES_URL,
  WISE_REL,
  tripPrepItems,
  type TravelCardCopy,
} from "../../../../components/TravelCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/best-travel-card-japan (task jtk-20261217-TR02).
 * The same sections, tables, figures, check dates, Wise links and Klook products as the English
 * page; the layout is components/TravelCardIntl.tsx.
 *
 * Title: "日本旅游 银行卡 推荐" is the Singapore / Malaysia phrasing (checked when the task was
 * written), with 手续费 and 汇率 in the body. No card is added that the English page does not name.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/best-travel-card-japan";
const CHK = dateLabel("2026-11-10", LOCALE);
const D7 = dateLabel("2026-12-07", LOCALE);
const N30 = dateLabel("2026-11-30", LOCALE);

const TITLE = "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选";
const H1 = "日本旅游银行卡推荐（2026）：从澳大利亚、英国、美国出发该带哪张卡？";
const DESC =
  "日本旅游银行卡推荐 2026：多数人选 Wise（ATM 每月免费取现 400 AUD、250 GBP 或 250 USD），英国选 Starling，美国再加一张免境外交易手续费的信用卡。";

const faq = [
  {
    q: "2026 年日本旅游银行卡推荐：哪张卡最合适？",
    a: "对大多数游客而言，Wise 是首选：按市场中间汇率（mid-market rate）换汇，ATM 取现在澳大利亚账户每月 400 AUD、英国 250 GBP、美国 250 USD 以内免费。从英国出发，Starling 对境外消费和取现不收取 Starling 自身的手续费（每日现金提取上限为 £300）；从美国出发，再加一张免境外交易手续费的信用卡，用来支付酒店和铁路周游券。每台刷卡机都用日元结账。日本 ATM 本身的手续费（日本邮政银行对部分境外发行的卡每次 ¥220）另计。2026年12月7日在 wise.com、starlingbank.com、jp-bank.japanpost.jp 重新核实。",
  },
  {
    q: "从澳大利亚去日本旅游，哪张卡最合适？",
    a: "Wise：澳大利亚账户每月可免费取现 400 AUD，是 Wise 公布的免费额度中最高的，超出部分收 2.69%，卡片一次性 10 AUD。再带一张不同卡组织、免国际交易手续费的澳大利亚卡备用，并在每台刷卡机用日元而不是澳元结账。2026年12月7日在 wise.com/au/pricing/card-fees 核实。",
  },
  {
    q: "住在日本的外国人，有哪些评价好的多币种卡？",
    a: "有日本地址的人，Wise 和 Revolut 都公布了日本居民的手续费，两者每月都可免费取现 25,000 JPY。Wise 日本卡费用 1,200 JPY，没有境外交易手续费，超出额度后收 100 JPY + 1.75%；Revolut 的免费 Standard 套餐超出额度后收 2%，每月换汇超过 300,000 JPY 的部分收 0.5%（周末 1%）。2026年11月30日在 wise.com/jp 和 revolut.com/en-JP 核实；Revolut 的 ¥25,000 和 2% 于2026年12月7日重新核实。",
  },
  {
    q: "Starling 卡在日本能用吗？",
    a: `能。Starling Bank 对个人活期账户表示"在境外消费和取现，我们不收任何手续费"，并使用 Mastercard 汇率，取现上限为每天等值 £300 的当地货币。日本的 ATM 运营商仍可能另行收取手续费（日本邮政银行公布部分境外发行的卡每次含税 ¥220），刷卡机询问时请选日元而不是英镑。${CHK}在 starlingbank.com 核实。`,
  },
  {
    q: "日本 ATM 对外国卡收多少手续费？",
    a: `取决于机器，两家主要运营商中只有一家公布了金额。日本邮政银行表示"使用部分境外发行的卡时，可能收取 ATM 使用手续费（每次 ¥220，含税）"，每笔交易上限 ¥50,000。7-Eleven 店内的 Seven 银行只表示"境外发行卡的手续费因卡品牌而异"，按笔收取；每次取现上限 ¥100,000，如果机器必须读取磁条则为 ¥30,000。日本 ATM 运营商收取的手续费与发卡机构收取的手续费分开计算。${CHK}核实。`,
  },
];

const copy: TravelCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本旅游银行卡推荐" }],
  updatedPrefix: (label) => `更新：${label}`,
  heroSubtitle: (
    <>
      日本仍有不少地方只收现金，所以适合日本旅行的卡，是按真实汇率换汇、ATM 免费取现额度又符合行程的卡。以下每一项手续费都来自发卡机构或银行的官方页面，于{CHK}核实。
    </>
  ),
  badges: ["美国、英国、澳大利亚、加拿大、新加坡、马来西亚", "澳大利亚、英国、美国的答案于2026年12月7日核实"],
  notAdvice: (
    <>
      <strong>本文不构成财务建议。</strong>本文仅为一般信息。卡片手续费和 ATM、换汇的免费额度以 2026 年为准，可能变动，并取决于开户国家（Wise 于 2026 年 5 月 1 日调整了 ATM 手续费结构）。使用前请在官方{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>{" "}
      和{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>{" "}
      手续费页面确认最新内容。
    </>
  ),
  answer: {
    para: (
      <>
        <strong>
          2026 年日本旅游银行卡推荐：对大多数游客而言，Wise 是首选。它按市场中间汇率换汇，ATM 取现在澳大利亚账户每月 400 AUD、英国 250 GBP、美国 250 USD 以内免费。从英国出发，Starling 对境外消费和取现不收取 Starling 自身的手续费（每日现金提取上限为 £300）；从美国出发，除了 Wise，再带一张免境外交易手续费的信用卡，例如 Chase Sapphire Preferred（年费 $95），用来支付酒店和铁路周游券。
        </strong>{" "}
        在刷卡机或 ATM 上进行交易时，请一律选择日元（JPY）：日本 ATM 运营商收取的手续费（日本邮政银行对部分境外发行的卡每次 ¥220）与发卡机构收取的手续费分开计算。Wise、Starling 和日本邮政银行的数字于2026年12月7日重新核实。单张卡的详情请看{" "}
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>Wise 卡在日本（英文）</Link>和{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>Revolut 在日本（英文）</Link>（Revolut 那篇整理了各套餐的 ATM 免费额度），两张卡的详细对比请参阅{" "}
        <Link href="/guides/money/wise-vs-revolut-japan" hrefLang="en" style={L}>日本旅游 Wise vs Revolut（英文）</Link>。支付电车和巴士票价的交通卡（Suica、PASMO、ICOCA）请看{" "}
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>。卡片与现金、ATM、退税购物之间的关系，整理在{" "}
        <Link href="/guides/money" hrefLang="en" style={L}>日本的货币与付款（英文）</Link>。
      </>
    ),
    headers: ["出发地", "优先带的卡", "ATM 免费取现", "卡片费用"],
    rows: [
      ["通用建议：所有出发地", "先带 Wise，再带一张不同卡组织的卡（Visa + Mastercard）", "开户国家的免费额度内免费；日本 ATM 本身的手续费另计", "每台刷卡机都用日元（JPY）结账"],
      ["澳大利亚", "Wise", "每月 400 AUD，超出部分收 2.69%", "一次性 10 AUD"],
      ["英国", "Starling 或 Monzo（Wise 作为备用卡）", "Starling：不收 Starling 手续费，每天最多 £300；Wise：每月 250 GBP，超出后 2.69%", "Starling：免费；Wise：7 GBP"],
      ["美国", "Wise + 免境外交易手续费的信用卡", "Wise：每月 250 USD，超出后每次取现 1.95 USD + 1.95%", "Wise：一次性 9 USD"],
    ],
    note: (
      <>
        最后核实：{D7}；https://wise.com/au/pricing/card-fees、https://wise.com/gb/pricing/card-fees、https://wise.com/us/pricing/card-fees、https://www.starlingbank.com/travel/、https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html。表中各项费用均不包含日本 ATM 运营商收取的手续费。
      </>
    ),
    cta: "出发前办一张 Wise 卡 →",
  },
  quick: {
    label: "快速解答",
    stats: [
      ["适合多数游客", "Wise"],
      ["从美国出发", "Wise + 免境外交易手续费信用卡"],
      ["从英国出发", "Monzo／Starling"],
    ],
    rule: (
      <>
        <strong>基本原则：</strong>在刷卡机上一律用<strong>日元（JPY）</strong>结账，不要接受动态货币转换（DCC）。另外一定要带些现金：许多餐厅、寺庙和本地小店仍只收现金。
      </>
    ),
  },
  types: {
    label: "种类比较",
    h2: "借记卡、预付卡还是信用卡：日本旅行适合哪一种卡？",
    intro: (
      <>
        多币种借记卡：多数人选 Wise，在英国有账户的人选 Monzo 或 Starling。这些卡同时具备市场中间汇率和 ATM 免费取现额度，而日本是旅途中仍需要取现的国家。免境外交易手续费的信用卡适合作为备用卡，而不是主要用卡：用信用卡在 ATM 取现属于信用卡取现。
      </>
    ),
    headers: ["卡片种类", "卡片费用", "在商店刷卡", "汇率", "在日本 ATM"],
    rows: [
      ["多币种借记卡", "Wise", "一次性卡费：9 USD、7 GBP、7 EUR、10 AUD，加拿大免费。没有月费或年费。", "在境外用卡本身不收费。换成其他货币时收换汇手续费，Wise 公布的费率为“低至 0.24%”。", "市场中间汇率。Wise：\"我们只使用市场中间汇率，也就是你在 Google 上能查到的汇率\"。", "开户国家的每月免费额度内免费，超出部分收 2.69%（美国卡每次取现 1.95 USD + 1.95%）。日本机器本身的手续费另计。"],
      ["数字银行借记卡（英国）", "Monzo", "免费活期账户没有卡费。", "\"你可以用 Monzo 卡在任何地方以任何货币付款，不收手续费。\"", "\"我们直接采用 Mastercard 的汇率为你结算\"。", "欧洲经济区（EEA）以外：\"每 30 天 £200 以内免手续费（之后 3%）\"。日本 ATM 运营商本身的手续费仍会收取。"],
      ["数字银行借记卡（英国）", "Starling", "个人活期账户没有卡费。", "\"在境外消费和取现，我们不收任何手续费\"。", "\"我们使用 Mastercard 的汇率\"。", "不收 Starling 手续费，每天取现上限为等值 £300 的当地货币。日本 ATM 运营商本身的手续费仍会收取。"],
      ["旅行预付卡", "出发前充值", "由发卡机构决定。", "由发卡机构决定。", "汇率在充值时锁定，而不是消费时；无论之后日元怎么变动，你接受的都是充值当天的汇率。", "由发卡机构决定，另加日本 ATM 运营商手续费。"],
      ["免境外交易手续费的信用卡", "下方的美国卡", "下方核实的 3 张卡年费 0～95 USD。", "各发卡机构均明确表示不收取境外交易手续费。", "卡组织的汇率。表明不收境外交易手续费的发卡机构不会另加自己的换汇手续费。", "用信用卡取现属于信用卡取现：通常会收信用卡取现手续费，并从第一天起计息。日元现金请用借记卡提取。"],
      ["普通银行卡", "平时用的卡", "通常没有。", "请查看你自己卡的条款：大多数银行卡都会收取境外交易手续费，免收该费用的银行卡属于少数。", "请查看你自己卡的条款。", "请查看你自己卡的条款，另加日本 ATM 运营商手续费。"],
    ],
    sources: (
      <>
        来源（均于{CHK}核实）：Wise 的美国、英国、欧元区、澳大利亚、加拿大卡片手续费页面和英国收费页面；Monzo 的手续费说明；Starling 的活期账户页面；美国 3 家发卡机构的卡片页面。本表未列出 Revolut 或 Charles Schwab 的费用数据，使用前请在 revolut.com 和 schwab.com 确认。
      </>
    ),
    checked: <>最后核实：{CHK}；https://wise.com/gb/pricing/card-fees、https://www.starlingbank.com/current-account/、monzo.com</>,
    cta: "开设 Wise 账户 →",
  },
  nextStep: {
    label: "下一步",
    h2: "到达之前：手机上网和机场列车",
    intro: "卡片 App、盗刷提醒和 3-D Secure 验证码，在日本都需要手机能上网。出发前先准备好手机上网和机场列车。",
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
        title: "JR HARUKA 机场特快",
        why: "从关西机场直达天王寺、新大阪和京都，是可以在到达前先买好的车票。",
        cta: "查看 HARUKA 车票 →",
      },
    ],
    note: "以上链接前往 Klook 和 Simbye，两家会向我们支付佣金，你无需支付额外费用。价格及产品供应情况以各平台公布的信息为准，请在商品页面选择你的出行日期确认。",
  },
  esimLead: "选好卡了吗？到达前先准备好手机上网。",
  criteria: {
    label: "选卡要点",
    h2: "挑选日本旅行用卡时要看什么",
    items: [
      {
        title: "不收境外交易手续费",
        desc: "普通卡可能在每笔日元消费上加收一定比例。出发前请在自己卡的条款中查找\"境外交易手续费（foreign transaction fee）\"；本页表格中的卡都表明不收这项费用，或公布了实际收取的换汇手续费。",
      },
      {
        title: "市场中间汇率或卡组织汇率",
        desc: "Wise 按市场中间汇率换汇；Monzo 和 Starling 直接采用 Mastercard 汇率。在卡组织汇率之上另加差价的卡，即使账单上没有手续费项目，每笔日元交易都会产生额外费用。",
      },
      {
        title: "符合行程的 ATM 免费取现额度",
        desc: "日本的小餐馆、神社和乡村巴士仍使用现金。先查看以你本国货币计算的每月 ATM 免费额度，再另外查看日本机器每次收取的手续费。",
      },
      {
        title: "芯片、PIN 码和第二个卡组织",
        desc: "Seven 银行用磁条取现上限 ¥30,000，用芯片则为 ¥100,000，所以芯片卡很重要。带一张 Visa 和一张 Mastercard，而不是两张同一卡组织的卡，一张被拒时还有另一张可用。",
      },
    ],
  },
  six: {
    label: "6 张卡比较",
    h2: "哪些旅行卡在日本能用？各适合哪些人？",
    intro: <>六张卡在日本都能用，区别在于各自适合的条件。数字均来自各发卡机构的页面，于{CHK}核实。</>,
    suitsLabel: "适合：",
    cards: [
      {
        name: "Wise",
        q: "Wise 卡在日本能用吗？",
        a: "能：Seven 银行和日本邮政银行的 ATM，以及接受刷卡的商店终端都能用。按市场中间汇率换汇，换汇手续费低至 0.24%，ATM 取现在开户国家的额度内免费：每月 250 USD、250 GBP 或 250 EUR，澳大利亚 400 AUD，加拿大 100 CAD，新加坡 100 SGD。",
        suits: "多数游客，特别是来自美国、欧元区和澳大利亚的游客。",
        more: (
          <>
            详情：<Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>Wise 卡在日本：ATM 手续费与免费额度（英文）</Link>。
          </>
        ),
      },
      {
        name: "Revolut",
        q: "Revolut 在日本能用吗？",
        a: "能，在接受其卡组织的 ATM 和终端上作为借记卡使用。ATM 免费额度和换汇合理使用上限取决于套餐和开户国家，所以这里不列数字；请在 App 的套餐页面或 revolut.com 查看你的额度。",
        suits: "已经有 Revolut 套餐、也清楚自己额度的游客。",
        more: (
          <>
            详情：<Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>Revolut 卡在日本：套餐、周末与 ATM（英文）</Link>。
          </>
        ),
      },
      {
        name: "Monzo",
        q: "Monzo 在日本能用吗？",
        a: "能。Monzo 表示可以\"用 Monzo 卡以任何货币付款，不收手续费\"，并采用 Mastercard 汇率。欧洲经济区（EEA）以外的取现每 30 天 £200 以内免费，之后收 3%。",
        suits: "想要境外刷卡免手续费的英国居民。",
      },
      {
        name: "Starling",
        q: "Starling Bank 在日本适合谁？",
        a: "能用。Starling 表示在境外消费和取现\"我们不收任何手续费\"，并使用 Mastercard 汇率。取现上限为每天等值 £300 的当地货币；日本 ATM 本身的手续费另计。",
        suits: "除了刷卡，也想免手续费取现的英国居民。",
      },
      {
        name: "Charles Schwab Investor Checking",
        q: "Charles Schwab 在日本能用吗？",
        a: "这是美国的借记卡；请把卡上的卡组织标志，和下方 ATM 表中 Seven 银行与日本邮政银行列出的品牌对照。这里不引用它的 ATM 手续费条款，出国使用前请在 schwab.com 确认。",
        suits: "已经在 Schwab 开户的美国居民。",
      },
      {
        name: "免境外交易手续费的美国信用卡",
        q: "在日本用哪张美国信用卡最好？",
        a: "Capital One VentureOne（年费 $0）、Capital One Venture（$95）和 Chase Sapphire Preferred（$95）都表明在美国境外消费不收境外交易手续费。请用来消费，不要取现：用信用卡在 ATM 取现属于信用卡取现。",
        suits: "要支付酒店、铁路周游券和大额预订的美国游客。",
      },
    ],
  },
  starling: {
    label: "Starling",
    h2: "Starling 卡在日本能用吗？",
    paras: [
      <>
        能。Starling Bank 对个人活期账户表示&ldquo;在境外消费和取现，我们不收任何手续费&rdquo;，并使用 Mastercard 汇率，取现上限为每天等值 £300 的当地货币。
      </>,
      <>
        日本的 ATM 运营商仍可能另行收取手续费（日本邮政银行公布部分境外发行的卡每次含税 ¥220），刷卡机或 ATM 同时显示两种货币时，请按日元而不是英镑。和 Wise 相比，Starling 适合已经有账户的英国居民；Wise 适合想提前持有日元、或希望使用免费取现额度明确公布的银行卡的人。{CHK}在 starlingbank.com 核实。
      </>,
    ],
  },
  resident: {
    label: "住在日本",
    expats: {
      h2: "住在日本的外国人，有哪些评价好的多币种卡？",
      intro: (
        <>
          对有日本地址的外国人来说，公布了日本居民手续费的多币种卡是 Wise 和 Revolut，两者每月都可免费取现 25,000 JPY。Wise 日本卡费用 1,200 JPY，没有境外交易手续费，超出额度后收 100 JPY + 1.75%；Revolut 的免费 Standard 套餐超出额度后收 2%，每月换汇超过 300,000 JPY 的部分收 0.5%（周末 1%）。
        </>
      ),
      headers: ["日本居民账户", "Wise（日本）", "Revolut Standard（日本）"],
      rows: [
        ["结论：用日本地址办的卡", "Wise：办卡 1,200 JPY，没有订阅费", "Revolut Standard：免费套餐"],
        ["在境外或用其他货币付款", "没有境外交易手续费（海外事務手数料）；收换汇手续费", "在任意连续一个月内进行换汇 300,000 JPY 以内不另收费，超出部分 0.5%；周末 1%"],
        ["每月 ATM 免费取现", "25,000 JPY", "25,000 JPY"],
        ["超出免费额度的 ATM 取现", "100 JPY + 超出部分的 1.75%", "取现金额的 2%"],
        ["ATM 运营商本身的手续费", "可能另外收取", "可能另外收取"],
      ],
      note: (
        <>
          最后核实：{N30}；https://wise.com/jp/pricing/card-fees、
          <a href={REVOLUT_JP_FEES_URL} target="_blank" rel={PLAIN_REL}>{REVOLUT_JP_FEES_URL}</a>、help.revolut.com/en-JP。25,000 JPY 是日本账户的额度；在其他国家注册的卡，仍适用下方国家表中该国的额度。本文没有使用排名网站或评分：&ldquo;评价好&rdquo;是搜索时的用词，答案是公布了日本手续费的这两张卡。
        </>
      ),
    },
    students: {
      h2: "在日本留学，有哪些评价好的多币种卡？",
      paras: [
        <>
          在日本就读、有日本地址的学生，可以办同样的 Wise 日本卡（1,200 JPY，每月 25,000 JPY 的 ATM 免费取现）或 Revolut 的免费 Standard 套餐（25,000 JPY 以内免费，之后 2%）；保留本国银行账户的短期交换生，请使用下方国家表中的本国卡，例如每月 250 USD、250 GBP 或 250 EUR 的 Wise。
        </>,
        <>
          还需要在日本办手机号码的学生，SIM 卡部分请看{" "}
          <Link href="/guides/esim/japan-sim-card-for-students" hrefLang="en" style={L}>外国学生在日本用的 SIM 卡（英文）</Link>。
        </>,
      ],
    },
    freelancers: {
      h2: "在日本的自由职业者，有哪些评价好的多币种卡？",
      para: (
        <>
          住在日本的自由职业者，适用和外国居民相同的 Wise 日本卡条件：每月 25,000 JPY 的 ATM 免费取现，之后 100 JPY + 1.75%；Wise 另有面向公司的商业账户。开户前请在 wise.com/jp 确认哪种账户适合你的开票方式。
        </>
      ),
    },
  },
  country: {
    label: "按国家",
    h2: "从澳大利亚、英国或美国去日本旅游，哪张卡最合适？",
    paras: [
      <>
        从澳大利亚和美国出发选 Wise：ATM 免费取现分别是每月 400 AUD 和 250 USD，澳大利亚的额度是 Wise 公布的最高额度。从英国出发，先用英国的 数字银行 Monzo 或 Starling，再把 Wise 作为备用卡，因为 Monzo 表明境外刷卡不收手续费，Starling 表明境外消费和取现不收取自身的手续费。
      </>,
      <>
        推荐的银行卡因账户注册国家而异，是因为 Wise 的 ATM 免费额度取决于账户注册的国家，而非你实际所在的国家。加拿大账户每月 100 CAD，澳大利亚账户的免费取现额度是加拿大账户的四倍。新加坡账户为 100 SGD，马来西亚账户不仅看金额，也看取现次数：每月 2 次、1,000 MYR 以内免费。
      </>,
    ],
    wise: {
      headers: ["账户所在国家", "Wise 卡费", "ATM 免费取现", "超出之后"],
      rows: [
        ["美国", "9 USD", "每月 250 USD", "超过 250 USD 后每次取现 1.95 USD + 1.95%"],
        ["英国", "7 GBP", "每月 250 GBP", "超过 250 GBP 部分的 2.69%"],
        ["欧元区", "7 EUR", "每月 250 EUR", "超过 250 EUR 部分的 2.69%"],
        ["澳大利亚", "10 AUD", "每月 400 AUD", "超过 400 AUD 部分的 2.69%"],
        ["加拿大", "免费", "每月 100 CAD", "2.69 CAD + 超过 100 CAD 部分的 2.69%"],
        ["新加坡", "8.50 SGD", "每月 100 SGD", "超过 100 SGD 部分的 1.75%"],
        ["马来西亚", "13.70 MYR", "每月 2 次，最多 1,000 MYR", "第 3 次起每次 5 MYR；超过 1,000 MYR 部分的 1.75%"],
      ],
      note: <>wise.com/us、/gb、/de、/au、/ca、/sg、/my 的 pricing/card-fees，于{CHK}核实。日本 ATM 运营商的手续费不包含在上述任何数字中。</>,
    },
    picks: {
      h3: "按开户国家，先用哪张卡",
      headers: ["国家", "第一张卡", "原因", "第二张备用卡"],
      rows: [
        ["美国", "Wise", "一次性 9 USD 的卡，按市场中间汇率每月免手续费取现 250 USD。", "酒店和大额预订用免境外交易手续费的 Visa 或 Mastercard 信用卡。"],
        ["英国", "Monzo 或 Starling", "Monzo 表明境外刷卡免手续费，欧洲经济区（EEA）以外每 30 天 £200 以内取现免费（之后 3%）；Starling 表明境外消费和取现不收取自身的手续费，每日现金提取上限为 £300。", "Wise：在 数字银行的额度之外，再多每月 250 GBP 的 ATM 免费额度。"],
        ["澳大利亚", "Wise", "五个国家中最宽松的额度：每月 400 AUD 免费，超出部分 2.69%，卡费 10 AUD。", "免国际交易手续费的澳大利亚信用卡，请查看你自己卡的条款。"],
        ["加拿大", "Wise，但取现要谨慎", "卡免费，但加拿大的额度是五国中最少的：每月 100 CAD，之后 2.69 CAD + 2.69%。", "能刷卡的都用免境外交易手续费的加拿大信用卡支付，以节省免费取现额度。"],
        ["欧元区", "Wise", "每月 250 EUR 免费，超出部分 2.69%，卡费 7 EUR。", "另一个卡组织的第二张卡：一张 Visa 加一张 Mastercard，而不是两张同一卡组织的卡。"],
        ["新加坡", "Wise，刷卡比取现更合适", "卡费 8.50 SGD；现金每月只有 100 SGD 免费，之后收超出部分的 1.75%。", "大额预订用不收外币手续费的新加坡卡，请查看你自己卡的条款。"],
        ["马来西亚", "Wise，分两次大额取现", "卡费 13.70 MYR；每月 2 次、1,000 MYR 以内免费，之后每次 5 MYR，所以次数少、金额大的取现方式最合适。", "另一个卡组织的第二张卡备用。"],
      ],
    },
    us: {
      h3: "免境外交易手续费的美国信用卡",
      intro: (
        <>
          这里只列三张，而且只写发卡机构自己公布的内容：年费和境外交易手续费的说明。开卡奖励和积分价值每个月都在变，也不是决定一张卡是否值得带去日本刷卡的因素。
        </>
      ),
      headers: ["卡片", "年费", "发卡机构对境外交易手续费的说明"],
      rows: [
        ["Capital One VentureOne Rewards", "$0", "\"在美国境外消费时，你无需支付交易手续费。\""],
        ["Capital One Venture Rewards", "$95", "\"无境外交易手续费\"。"],
        ["Chase Sapphire Preferred", "年费 $95", "\"在美国境外用卡消费时，你无需支付任何境外交易手续费。\""],
      ],
      note: <>capitalone.com 和 creditcards.chase.com 的卡片页面，于{CHK}核实。年费和条款会变动，申请前请在发卡机构页面确认。</>,
    },
  },
  networks: {
    label: "卡组织",
    h2: "在日本用 Visa 还是 Mastercard 更好？",
    paras: [
      <>
        两者没有明显优劣，游客实际会用的两大日本 ATM 都接受。与其带两张同一品牌的卡，不如各带一张；这才是对旅途有实际影响的选择。
      </>,
      <>
        Seven 银行表示其 ATM 接受境外发行的 Visa（含 PLUS）、Mastercard（含 Maestro 和 Cirrus）、银联（UnionPay）、美国运通（American Express）、JCB、Discover 和 Diners Club。日本邮政银行列出 VISA、PLUS、Mastercard、Maestro、Cirrus、JCB、银联（China UnionPay）和 DISCOVER。JCB 是日本本国的卡组织，所以两份清单里都有，日本各地的刷卡机上也都能看到；American Express 在 Seven 银行的清单里，却不在日本邮政银行的清单里，这是不要只带一张 Amex 来日本的具体理由。两份清单均于{CHK}核实。
      </>,
    ],
  },
  debitCredit: {
    label: "借记卡还是信用卡",
    h2: "在日本该用借记卡还是信用卡？",
    paras: [
      <>
        两种都用，各有用途：多币种借记卡用于取现和日常消费，免境外交易手续费的信用卡用于酒店、铁路周游券，以及金额大到需要购物保障的消费。不该做的是用信用卡在 ATM 提取日元：那属于信用卡取现，通常会收信用卡取现手续费，并从第一天起计息。
      </>,
      <>
        旅行预付卡夹在两者之间，并不好用。汇率在充值时就锁定，而不是消费时，所以整个旅程都只能接受当天的汇率；日元变动后也无法撤回。
      </>,
      <>
        打算依靠信用卡附带的旅行保险吗？许多卡附带的保险是先付款后理赔，日本医院会先要求付清全额；请查看卡的医疗额度，或在出发前比较{" "}
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={L}>日本旅游保险推荐</Link>。
      </>,
    ],
  },
  avoid: {
    label: "注意",
    h2: "应避免的卡和付款方式",
    headers: ["卡／方式", "避免的原因"],
    rows: [
      ["收境外交易手续费的卡", "每笔日元消费都会收费，ATM 取现通常也会。作为备用卡可以，不适合每天使用。"],
      ["旅行预付卡", "汇率在充值时锁定，而不是消费时，手续费也由各发卡机构决定；购买前请和按市场中间汇率换汇的卡比较。"],
      ["用本国货币结账（DCC）", "这不是卡，却是最常见、也最容易避免的费用：刷卡机或 ATM 的汇率取代了你卡的汇率。请一律选日元。"],
    ],
  },
  minimise: {
    label: "降低手续费",
    h2: "在日本用哪张卡最能降低手续费？",
    paras: [
      <>
        用一张按市场中间汇率换汇、并有每月 ATM 免费额度的卡，也就是 Wise，或你已有账户的英国 数字银行卡，再配合两个习惯：一律用日元结账，以及减少取现次数，集中提取现金。
      </>,
      <>
        第二个习惯背后的计算是：取现有两种手续费，收取方式不同。你卡的手续费是超出每月额度部分的百分比，与取现次数无关；日本机器的手续费按笔收取（日本邮政银行公布每次含税 ¥220），只和次数有关。Seven 银行单次可取现 ¥100,000，这是准备一周现金最省钱的方法。
      </>,
    ],
    list: [
      "使用不收境外交易手续费的 Visa 或 Mastercard 卡，并另带一张不同卡组织的卡",
      "在每台刷卡机都用日元结账（见下方 DCC 部分）",
      "减少 ATM 取现次数，集中提取现金，总额控制在每月免费额度内",
      "出发前能用本国货币预先付款的项目先付清，就完全不会产生日元换汇",
    ],
    after: (
      <>
        要决定每次取多少，可参考{" "}
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={L}>日本旅游带多少日元现金</Link>，按旅行天数算出现金预算，再对照卡的免费额度安排 ATM 取现次数。
      </>
    ),
  },
  atms: {
    label: "日本 ATM",
    h2: "日本 ATM 会对外国卡收手续费吗？",
    intro: (
      <>
        会，而且与发卡机构收取的手续费分开计算。日本邮政银行公布了金额：每次含税 ¥220；Seven 银行只表示手续费因卡品牌而异，境外发行卡页面没有列出金额，所以下表也没有它的数字。
      </>
    ),
    headers: ["ATM", "表明接受的卡", "本身的手续费", "每次取现上限", "营业时间"],
    rows: [
      ["Seven 银行：7-Eleven 店内", "Visa（含 PLUS）、Mastercard（含 Maestro 和 Cirrus）、UnionPay、American Express、JCB、Discover、Diners Club", "未公布金额。Seven 银行只表示\"境外发行卡的手续费因卡品牌而异\"，按笔收取。", "每次取现 ¥100,000；如果机器读取的是磁条而不是芯片，则为 ¥30,000", "Visa 和 Mastercard 00:00–24:00；UnionPay、JCB、Discover 00:10–23:50；American Express 00:05–23:50"],
      ["日本邮政银行：邮局、分行、部分全家便利店", "VISA、PLUS、Mastercard、Maestro、Cirrus、JCB、China UnionPay、DISCOVER", "\"使用部分境外发行的卡时，可能收取 ATM 使用手续费（每次 ¥220，含税）。\"", "每笔交易 ¥50,000", "邮局和分行周一至周六 7:00–23:00，周日和节假日 7:00–21:00；全家的机器 0:05–23:55"],
    ],
    note: (
      <>
        sevenbank.co.jp 和 jp-bank.japanpost.jp 的境外发行卡页面，于{CHK}核实。AEON 购物中心内的永旺银行（AEON Bank）ATM 是第三个网络，未列入本表。机器位置请看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南（英文）</Link>；ATM 取现与机场、市区兑换处的比较请看{" "}
        <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>日本换汇（英文）</Link>。
      </>
    ),
  },
  yen: {
    label: "用日元结账",
    h2: "该用日元还是本国货币结账？",
    paras: [
      <>
        一律用日元。日本的刷卡机或 ATM 提出改用你的本国货币收费时，那就是动态货币转换（DCC），汇率由商家或 ATM 运营商决定，而不是你的卡；等于把你自己选择的汇率，换成了你没有选择的汇率。
      </>,
      <>
        实际操作时，键盘上会出现两个按钮，一个显示日元金额，一个显示美元、英镑或欧元金额。请选择日元选项。ATM 在出钞前也会显示同样的选择：拒绝换汇、取日元，让你的卡按你当初选这张卡时看重的汇率换汇。
      </>,
      <>
        <strong>计算示例（数字仅作说明，并非实际汇率）：</strong>一笔 ¥10,000 的账单。选择日元结算，交易金额即为 ¥10,000，由你的卡按自己的汇率换算：Wise 是市场中间汇率，Monzo 或 Starling 是 Mastercard 汇率。本国货币按钮则显示一个固定金额，例如以美元或英镑计 70.00，用的是刷卡机运营商选定的汇率。如果你的卡 App 会把同样的 ¥10,000 换算成 67.00，相差的 3.00（约 4.5%）就是接受换汇的成本。在收银台看不到卡换算的金额，所以规则每次都一样：按日元按钮。在非接触式支付的刷卡机上感应刷卡时也一样，可以使用非接触式支付的地方（包括电车）请看{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={L}>日本的非接触式支付（英文）</Link>。
      </>,
      <>
        从 2026 年 11 月 1 日起，购物时用日元结账更加重要，因为{" "}
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免税购物已改为退税制（英文）</Link>：在收银台先付 10% 消费税，出境时经海关确认后才能退回；如果商店提供这种方式，退税款将退回付款时使用的银行卡。
      </>,
    ],
  },
  howTo: {
    label: "实用建议",
    h2: "在日本怎么用旅行卡",
    steps: [
      {
        title: "出发前办好卡并存入资金",
        desc: "通过手机 App 申请的银行卡通过邮寄送达，请在出发前提早申请，并在出发前存入资金。Wise 可以在账户中持有日元，提前按市场中间汇率换好。",
      },
      {
        title: "一律用日元（JPY）结账",
        desc: "在刷卡机和 ATM 上，可能会出现日元或本国货币的选择（动态货币转换，DCC）。请一律选日元：DCC 的汇率由商家或 ATM 运营商决定，而不是你的卡。",
      },
      {
        title: "现金到 7-Eleven 或邮局 ATM 提取",
        desc: "7-Eleven 店内的 Seven 银行 ATM 对 Visa 和 Mastercard 24 小时服务，芯片卡每次可取现 ¥100,000。邮局的日本邮政银行 ATM 周一至周六 7:00–23:00 服务，每笔交易上限 ¥50,000。",
      },
      {
        title: "带一张备用卡和一些应急现金",
        desc: "另带一张不同卡组织的卡（一张 Visa 加一张 Mastercard），再带一些日元现金，以备不收卡的地方使用。",
      },
    ],
  },
  cash: {
    label: "现金还是刷卡",
    h2: "在日本还需要现金吗？",
    intro: <>需要，即使在 2026 年也一样。日本在无现金化方面已有很大进展，但很多情况仍离不开现金：</>,
    list: [
      "多数小餐馆、拉面店和居酒屋只收现金",
      "寺庙门票、神社香火钱和自动售货机需要硬币和纸币",
      "许多乡村地区和小镇能刷卡的地方有限",
      "部分经济型住宿和民宿仍偏好现金",
    ],
    paras: [
      <>
        实用做法：到达后在 7-Eleven 或邮局 ATM 提取 ¥20,000–¥30,000，作为随身的备用现金，需要时再补。酒店、连锁餐厅和便利店用旅行卡，其他都用现金。
      </>,
      <>
        哪里能刷卡、哪里不能，完整整理请看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本现金与刷卡指南（英文）</Link>。
      </>,
      <>
        出发前的准备清单中，有些是旅行卡解决不了的。上网请先看{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan" style={LA}>日本eSIM推荐</Link>，几个人共用的话可以看{" "}
        <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={LA}>日本随身 WiFi 租赁</Link>。要先用卡付款的门票，可参考东京的{" "}
        <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={LA}>teamLab Planets 门票</Link>和大阪的{" "}
        <Link href="/zh-cn/guides/attractions/usj-tickets-express-pass" style={LA}>日本环球影城快速通关</Link>。
      </>,
    ],
  },
  faq,
  related: [
    { href: "/guides/money/wise-vs-revolut-japan", title: "日本旅游 Wise vs Revolut 2026（英文）" },
    { href: "/zh-cn/guides/money/best-travel-insurance-japan", title: "日本旅游保险推荐 2026：价格与保障比较" },
    { href: "/guides/money/wise-card-japan", title: "Wise 卡在日本 2026：ATM 手续费与免费额度（英文）" },
    { href: "/guides/money/cash-vs-card-japan", title: "日本现金与刷卡 2026（英文）" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：外国卡与手续费 2026（英文）" },
    { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
    { href: "/guides/money", title: "日本货币与付款指南一览（英文）" },
    { href: "/guides/money/contactless-payment-japan", title: "日本的非接触式支付：地铁、JR 与商店（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnBestTravelCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={dateLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          heading="出发前可以先用卡预订什么？"
          intro="凡是有固定日元价格和日期的都可以：手机上网、交通周游券、机场列车、一日游。每一项先用本国货币付清，旅途中就少一次换汇，也少一次在柜台遇到动态货币转换（DCC）的提示。"
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "旅途中最便宜的流量，是不必在机场柜台用日元买的流量；手机能上网，才能在感应刷卡前确认刷卡机的汇率，或拒绝动态货币转换（DCC）的提示。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看东京地铁通票 →",
              why: "东京 Metro 和都营地铁的检票闸机不接受外国的非接触式支付卡，所以这笔票价原本要用在 ATM 取出的现金支付；有了 24、48 或 72 小时票，就不必每次乘车都计费。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "机场列车是少数可以在出发前用卡购买、不必到达后去售票处买的日本交通票，能把旅程中第一笔、也是最大的一笔交通费从换汇问题中拿掉。",
            },
            {
              label: "东京出发富士山和箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "富士山或箱根一日游是一笔大额消费，而不是一整天的小额消费；出发前用卡付清，整天只需换汇一次，而不是十几次。",
            },
          ])}
        />
      }
    />
  );
}
