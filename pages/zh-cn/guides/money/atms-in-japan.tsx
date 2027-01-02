import KlookTripPrep from "../../../../components/KlookTripPrep";
import AtmsIntl, {
  ATM_SOURCES as S,
  atmsDates,
  atmsTripPrepItems,
  guideLinker,
  relatedFor,
  type AtmsCopy,
} from "../../../../components/AtmsIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";

/**
 * Simplified Chinese edition of /guides/money/atms-in-japan (task jtk-20270103-TR02). The same
 * sections, tables, figures, check dates, sources and partner links as the English page; the layout is
 * components/AtmsIntl.tsx.
 *
 * Title: "日本 ATM 取现" (ana.co.jp/zh/cn "取款", livejapan.com/zh-cn "取现"; checked 3 Jan 2027), with
 * 7-11 and 日本邮储银行 as the Simplified Chinese wise-card-japan writes them. Body names: Seven 银行、
 * 日本邮储银行、AEON 银行、Lawson 银行、E-net; a credit-card withdrawal is 信用卡取现 (预借现金).
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/atms-in-japan";
const D = atmsDates(LOCALE);
const G = guideLinker(LOCALE);
const X = { target: "_blank", rel: "noopener" } as const;

const TITLE = "日本 ATM 取现 2026：7-11、邮储银行手续费与限额";
const H1 = "日本 ATM 取现 2026：哪些 ATM 接受境外银行卡、手续费与限额";
const DESC =
  "日本 ATM 取现：7-11、邮储银行、AEON、Lawson 能否用境外卡。手续费邮储 ¥220、AEON 12 月 16 日起 ¥880，另列限额。";

const faq = [
  {
    q: "日本哪些 ATM 接受境外发行的银行卡？",
    a: `Seven 银行（7-Eleven）、日本邮储银行（邮局）、AEON 银行、Lawson 银行（Lawson）和 E-net（全家 FamilyMart），也就是便利店和邮局的 ATM 网络，而不是大型商业银行网点的 ATM。Seven 银行接受的卡组织最多：Visa、Mastercard、UnionPay（银联）、American Express、JCB、Discover 和 Diners Club，每次可取 ¥100,000，日本邮储银行、AEON 银行和 Lawson 银行则为 ¥50,000。${D.rechecked}在各运营方官网核实。`,
  },
  {
    q: "日本 ATM 手续费是多少？",
    a: `ATM 本身的手续费：日本邮储银行 ¥220（部分境外发行的卡“可能收取”），AEON 银行自 2026 年 12 月 16 日起对 Visa、Mastercard 和 UnionPay 收 ¥880（在此之前 UnionPay 为 ¥75）。Seven 银行、Lawson 银行和 E-net 没有公布金额，手续费因卡组织或发卡银行而异，会在你确认前显示在屏幕上。发卡机构的手续费另计。${D.rechecked}核实。`,
  },
  {
    q: "Wise 或 Revolut 卡能在日本 ATM 取现吗？",
    a: `可以。两者都是 Visa 或 Mastercard 借记卡，所以和其他带这些标志的卡一样，可以在 Seven 银行、日本邮储银行、AEON 银行和 Lawson 银行的 ATM 使用；没有任何运营方专门提到这两个品牌。Wise 每月 250 GBP、EUR 或 USD（400 AUD）以内免费，超出部分收 2.69%；Revolut 英国 Standard 套餐每月 £200 或 5 次以内免费，超出部分收 2%。ATM 本身的手续费另计；在屏幕上选择日元而不是本国货币，换汇就由 Wise 或 Revolut 完成。Wise 数据于${D.wise}核实，Revolut 于${D.revolut}核实。`,
  },
  {
    q: "应该取多少现金？",
    a: `到达时带 ¥10,000–¥20,000，每天的现金预算按 ¥2,000–¥8,000 计算（中等预算旅行为 ¥3,000–¥5,000），用于寺庙、市场摊位、当地公交和交通 IC 卡充值。在限额允许的范围内尽量减少取现次数：ATM 手续费按次收取，所以在日本邮储银行一次取 ¥50,000 只收一次 ¥220，分五次各取 ¥10,000 就可能收五次。这与本站“带多少日元”和“现金与银行卡”指南的数字相同。`,
  },
  {
    q: "日本 7-11 的 ATM 能用境外银行卡吗？",
    a: `可以。7-Eleven 店内的 ATM 就是 Seven 银行的 ATM，Seven 银行列出的境外发行卡组织有 Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、Discover 和 Diners Club，并注明部分带有这些标志的卡仍可能无法使用。每次限额 ¥100,000，读取磁条时为 ¥30,000；Visa 和 Mastercard 可在 00:00–24:00 使用。Seven 银行没有公布手续费金额，只说明因卡组织而异，所以请以确认前屏幕上显示的金额为准。${D.rechecked}在 sevenbank.co.jp 核实。`,
  },
  {
    q: "日本的 ATM 是 24 小时营业吗？",
    a: `E-net 标明全年无休 24 小时；Lawson 银行为 24 小时，但 3:00–4:00 之间约有 15 分钟暂停，而且只能在营业中的店内使用。Seven 银行的 Visa/PLUS 和 Mastercard/Maestro/Cirrus 为 00:00–24:00，其他卡组织夜间短暂暂停（UnionPay、JCB 和 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55）。邮局内的日本邮储银行 ATM 为周一至周六 7:00–23:00，周日和节假日 7:00–21:00，深夜不能使用。服务时间于${D.rechecked}核实。`,
  },
  {
    q: "日本 ATM 一次最多能取多少现金？",
    a: `Seven 银行每次 ¥100,000，E-net 读取 IC 芯片时为 ¥100,000；日本邮储银行、AEON 银行和 Lawson 银行每次限额都是 ¥50,000。此外还有你本国银行的每日限额，而 ATM 无法告诉你这个金额，请在出发前确认。限额于${D.rechecked}在各运营方官方页面核实（E-net 依据其自家公告）。`,
  },
  {
    q: "为什么我的取现限额只有 ¥30,000 或 ¥40,000？",
    a: `因为 ATM 读取的是磁条，而不是 IC 芯片。磁条交易时，Seven 银行每次限额降为 ¥30,000，E-net 降为 ¥40,000；读取芯片时两者都是 ¥100,000。芯片卡改用磁条读取时也会适用较低的限额，所以请分几次取现，不要以为卡被拒了。`,
  },
  {
    q: "全家的 ATM 能用境外银行卡吗？",
    a: `可以。全家（FamilyMart）的 ATM 是 E-net ATM，E-net 接受境外发行的 Visa、Mastercard、UnionPay 和 JCB 卡，全年无休 24 小时。读取 IC 芯片时每次限额 ¥100,000，读取磁条时为 ¥40,000。E-net 没有公布手续费金额：由合作银行确定，发卡机构也可能另收费用。${D.checked}核实。`,
  },
  {
    q: "ATM 会让我选择用日元还是本国货币结算吗？",
    a: `部分卡组织会。Seven 银行说明，Visa 和 Mastercard 可以选择本国货币或日元，JCB、Discover、UnionPay、American Express 和 Diners Club 则不提供。请选日元：本国货币的金额由提供这项换算的一方按其汇率换算，而不是由你的银行按其公布的汇率换算。`,
  },
  {
    q: "ATM 拒绝我的卡怎么办？",
    a: `在认定卡被锁之前，先换另一个网络的 ATM 试试：五个网络接受的卡组织和服务时间各不相同，在某台 ATM 被拒，原因往往是卡组织或时间段，而不是你的卡。如果金额较大，请调低：Seven 银行对超出限额的取现，说明是降低金额后再试一次。如果密码（PIN）被拒，Seven 银行的说明是联系发卡机构。`,
  },
];

const copy: AtmsCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本 ATM 取现" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "接受境外发行银行卡的 ATM 网络共有五个，只有其中几个公布手续费。卡组织、手续费、服务时间和限额，全部按各运营方的官方页面整理。",
  badges: ["比较 5 个 ATM 网络", `${D.rechecked}核实数据`],
  answer: {
    bold:
      "Seven 银行（7-Eleven）、日本邮储银行（邮局）、AEON 银行和 Lawson 银行的 ATM 都接受境外发行的 Visa 和 Mastercard 卡；每次可取金额以 Seven 银行最高，为 ¥100,000，其他三家为 ¥50,000。",
    rest: (
      <>
        ATM 本身每次的手续费：日本邮储银行为 <strong>¥220</strong>（“可能收取”），AEON 银行自 2026 年 12 月 16 日起对 Visa、Mastercard 和
        UnionPay 收 <strong>¥880</strong>；Seven 银行和 Lawson 银行没有公布金额，会在你确认前显示在屏幕上。四家都于{D.rechecked}在运营方官网核实，你本国银行的手续费另计。
      </>
    ),
    headers: ["ATM 网络", "每次手续费（境外发行的卡）", "每次限额", "24 小时？", "英文界面"],
    rows: [
      {
        name: "Seven 银行（7-Eleven）：首选",
        fee: "未公布；因卡组织而异，确认前显示在屏幕上",
        limit: "¥100,000（磁条 ¥30,000）",
        hours: "Visa 和 Mastercard 可以（00:00–24:00）；其他卡组织在午夜前后暂停 10–20 分钟",
        english: "有；插卡后可从包括英文在内的 12 种语言中选择",
      },
      {
        name: "日本邮储银行（邮局）",
        fee: "部分卡“可能收取”¥220（含税）",
        limit: "¥50,000",
        hours: "否；邮局为周一至周六 7:00–23:00，周日和节假日 7:00–21:00",
        english: "服务页面没有说明",
      },
      {
        name: "AEON 银行",
        fee: "2026 年 12 月 16 日起 Visa、Mastercard 和 UnionPay 收 ¥880（在此之前 UnionPay ¥75）",
        limit: "¥50,000",
        hours: "卡组织表标明 24 小时，但按所在设施的营业时间",
        english: "有；7 种语言之一",
      },
      {
        name: "Lawson 银行（Lawson）",
        fee: "未公布；因卡和发卡银行而异，显示在屏幕上",
        limit: "¥50,000（以 ¥10,000 为单位）",
        hours: "可以，3:00–4:00 之间暂停 15 分钟；按店铺营业时间",
        english: "有；日文、英文、中文、韩文",
      },
      {
        name: "E-net（全家 FamilyMart）",
        fee: "未公布；由合作银行确定",
        limit: "¥100,000（磁条 ¥40,000）",
        hours: "可以；全年无休 24 小时",
        english: "境外卡页面没有说明",
      },
    ],
    sources: (
      <>
        最后核实：{D.rechecked}。官方页面：
        <a href={S.sevenBank} {...X}>Seven 银行的卡组织与服务时间</a>、
        <a href={S.sevenBankLang} {...X}>语言与限额</a>、
        <a href={S.jpBank} {...X}>日本邮储银行</a>、
        <a href={S.aeon} {...X}>AEON 银行</a>及其
        <a href={S.aeonFaq} {...X}>ATM 常见问题</a>、
        <a href={S.lawson} {...X}>Lawson 银行</a>、
        <a href={S.enet} {...X}>E-net</a>。ATM 在银行卡和随身现金之间起什么作用，请看
        <G to="/guides/money" style={{ color: "var(--text)", fontWeight: 600 }}>日本货币与支付指南</G>。
      </>
    ),
  },
  quick: {
    label: "快速解答",
    stats: [
      ["接受卡组织最多", "Seven 银行"],
      ["全年无休 24 小时", "E-net"],
      ["公布的手续费", "日本邮储银行 ¥220；AEON 12 月 16 日起 ¥880"],
    ],
    bold: "先找 7-Eleven。",
    rest:
      "Seven 银行接受的境外卡组织最多，每次可取 ¥100,000，高于日本邮储银行、AEON 银行和 Lawson 银行的 ¥50,000，而且 Visa 和 Mastercard 全天可用。手续费会在你确认前显示在屏幕上；Seven 银行、Lawson 银行和 E-net 的金额只会出现在这个屏幕上。",
    cta: "出发前办一张 Wise 卡 →",
    note: "推广联盟链接：如果你通过此链接注册，本站可能获得推广佣金，你无需支付额外费用。",
  },
  which: {
    label: "比较",
    h2: "日本哪些 ATM 接受境外发行的银行卡？",
    intro:
      "Seven 银行（7-Eleven）、日本邮储银行、AEON 银行、Lawson 银行和 E-net（全家 FamilyMart），也就是便利店和邮局的 ATM 网络，而不是瑞穗、三菱日联（MUFG）或三井住友（SMBC）网点的 ATM。五家之中，Seven 银行接受的卡组织最多，每次可取金额也最高，为 ¥100,000。",
    headers: ["ATM 网络", "ATM 所在地点", "接受的境外卡组织", "日本方手续费", "服务时间", "每次限额"],
    rows: [
      {
        name: "Seven 银行",
        sub: "7-Eleven 店内的 ATM",
        where: "7-Eleven 店内，以及机场和购物中心；Seven 银行统计超过 28,000 台。",
        brands: "Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER、Diners Club；并注明部分带有这些标志的卡仍可能无法使用。",
        fee: "未公布金额。Seven 银行只说明手续费因境外发行卡的卡组织而异。",
        hours: "Visa/PLUS 和 Mastercard/Maestro/Cirrus 00:00–24:00。UnionPay、JCB 和 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55。",
        limit: "每次 ¥100,000；读取磁条时为 ¥30,000。",
      },
      {
        name: "日本邮储银行",
        sub: "邮局的 ATM",
        where: "全国各地邮局，以及部分便利店内的日本邮储银行 ATM。",
        brands: "“VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER”。",
        fee: "“使用部分境外发行的卡时，可能收取 ATM 使用手续费（每次 ¥220，含税）”。",
        hours: "邮局内的 ATM：周一至周六 7:00–23:00；周日、节假日、1 月 1–3 日和 12 月 31 日 7:00–21:00。便利店内的 ATM：0:05–23:55（每月第三个周一从 7:00 起）。",
        limit: "“每次取现限额为 50,000 日元”。",
      },
      {
        name: "E-net",
        sub: "全家、唐吉诃德的 ATM",
        where: "全家（FamilyMart）、唐吉诃德、Daily Yamazaki 和 Poplar 等店铺，并非每家分店都有。",
        brands: "Visa、Mastercard、UnionPay（银联）和 JCB。",
        fee: "未公布金额。手续费由合作银行确定，发卡机构也可能另收费用。",
        hours: "全年无休 24 小时。",
        limit: "读取 IC 芯片每次 ¥100,000；磁条交易为 ¥40,000。",
      },
      {
        name: "Lawson 银行",
        sub: "Lawson 店内的 ATM",
        where: "Lawson 店内、部分商业设施，以及羽田第 3 航站楼、成田第 1 和第 3 航站楼、关西和那霸等机场；但有些 Lawson 店内没有接受境外卡的 ATM。",
        brands: "Visa、Plus、JCB、UnionPay、Mastercard、Maestro 和 Cirrus。",
        fee: "未公布金额。Lawson 银行说明手续费因卡和发卡银行而异，会在你确认前显示在屏幕上。",
        hours: "24 小时，但 3:00–4:00 之间约有 15 分钟维护；而且只在 ATM 所在店铺营业时可用。",
        limit: "每次 ¥50,000，以 ¥10,000 为单位。",
      },
      {
        name: "AEON 银行",
        sub: "AEON 购物中心的 ATM",
        where: "AEON 购物中心、MINISTOP 等便利店、机场和主要车站。",
        brands: "UnionPay、Mastercard、Maestro、Cirrus、Visa、PLUS、JCB 和 Discover。",
        fee: "目前 UnionPay 每次 ¥75（含税）。2026 年 12 月 16 日起，境外发行的 Visa、Mastercard 和 UnionPay 卡每次 ¥880。",
        hours: "卡组织表中全部为 24 小时，但 AEON 的常见问题说明服务时间按设置地点的营业时间。",
        limit: "每次 ¥50,000。",
      },
    ],
    sources: (
      <>
        最后核实：{D.rechecked}。官方页面：
        <a href={S.sevenBank} {...X} style={{ fontWeight: 600 }}>Seven 银行境外发行卡</a>、
        <a href={S.jpBank} {...X} style={{ fontWeight: 600 }}>日本邮储银行境外卡 ATM 服务</a>、
        <a href={S.aeon} {...X} style={{ fontWeight: 600 }}>AEON 银行境外发行卡</a>、
        <a href={S.lawson} {...X} style={{ fontWeight: 600 }}>Lawson 银行境外卡 ATM</a>和
        <a href={S.enet} {...X} style={{ fontWeight: 600 }}>E-net 境外卡</a>。
      </>
    ),
    note: `E-net 的芯片和磁条限额来自其变更限额的自家公告，于${D.checked}首次核实。Seven 银行、Lawson 银行和 E-net 没有公布境外卡的手续费金额，所以本站不借用比价网站的数字，而是留空。手续费可能调整：ATM 会在你确认取现前在屏幕上显示费用。`,
  },
  nextStep: {
    label: "下一步",
    h2: "到达之前：手机上网和机场列车",
    intro: "如果第一段车费已经付好，手机也已经能上网查到最近的 7-Eleven，就不用在机场排队等 ATM。",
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
  fees: {
    label: "手续费",
    h2: "日本 ATM 手续费是多少？",
    lead: (
      <>
        <strong>日本邮储银行 ¥220（“可能收取”），AEON 银行自 2026 年 12 月 16 日起对 Visa、Mastercard 和 UnionPay 收 ¥880</strong>，这是运营方公布的两个金额。在此之前，AEON 对 UnionPay 卡每次收 ¥75。Seven 银行只说明手续费因境外发行卡的卡组织而异，Lawson 银行说明因卡和发卡银行而异，E-net 则说明由合作银行确定、发卡机构可能另收费用；三家都没有写出金额，所以这里也不列出。{D.rechecked}核实。想把这些手续费和兑换处汇率里包含的差价作比较，请看
        <G to="/guides/money/currency-exchange-japan">日本货币兑换：ATM 与兑换处比较</G>。
      </>
    ),
    headers: ["ATM 网络", "ATM 每次手续费（境外发行的卡）", "限额"],
    rows: [
      ["日本邮储银行", "部分卡“可能收取”¥220（含税）", "¥50,000"],
      ["AEON 银行", "目前 UnionPay ¥75；2026 年 12 月 16 日起 Visa、Mastercard 和 UnionPay ¥880", "¥50,000"],
      ["Seven 银行（7-Eleven）", "未公布；因卡组织而异，显示在屏幕上", "¥100,000（磁条 ¥30,000）"],
      ["Lawson 银行（Lawson）", "未公布；因卡和发卡银行而异，显示在屏幕上", "¥50,000"],
      ["E-net（全家 FamilyMart）", "未公布；由合作银行确定", "¥100,000（磁条 ¥40,000）"],
    ],
    sources: (
      <>
        最后核实：{D.rechecked}。资料来源：<a href={S.jpBank} {...X}>日本邮储银行</a>、<a href={S.aeon} {...X}>AEON 银行</a>、
        <a href={S.sevenBank} {...X}>Seven 银行</a>、<a href={S.lawson} {...X}>Lawson 银行</a>、<a href={S.enet} {...X}>E-net</a>。
      </>
    ),
    paras: [
      <>
        在日本取现会产生两种手续费，由不同的一方收取。第一种是上表的 ATM 手续费，会在你确认前显示在屏幕上。第二种是你本国银行的手续费：视卡而定，可能是境外 ATM 手续费、按金额计算的比例，或汇率差价。值得为此挑选银行卡的是第二种，因为整个旅程每次取现、每次刷卡都会重复收取，
        <G to="/guides/money/best-travel-card-japan">旅游银行卡比较</G>整理了各类卡的收费。使用 Revolut 卡时，这第二种费用在套餐的每月免费额度内为零，超出部分收 2%；各套餐的额度请看
        <G to="/guides/money/revolut-card-japan">Revolut 在日本</G>，两种免费额度在 7-Eleven ATM 哪个更划算，请看
        <G to="/guides/money/wise-vs-revolut-japan">Wise 和 Revolut 哪个好</G>。数据于{D.checked}核实。
      </>,
      <>
        取现次数越少，第二种手续费重复的次数也越少；而且现在用同一张卡拍卡，就能在大多数连锁店结账，在东京地铁和都营的闸机也能直接支付车费。
        <G to="/guides/money/contactless-payment-japan">日本哪里可以非接触式支付</G>列出仍需要你在这里取现的地方，
        <G to="/guides/money/cash-vs-card-japan">日本现金与银行卡对比</G>则给出每天需要的现金金额。
      </>,
    ],
  },
  hours: {
    label: "服务时间",
    h2: "日本的 ATM 是 24 小时营业吗？",
    paras: [
      "E-net 是：它对接受的境外卡标明全年无休 24 小时。Seven 银行在大多数游客持有的两个卡组织上也基本是 24 小时：Visa/PLUS 和 Mastercard/Maestro/Cirrus 为 00:00–24:00，其余卡组织夜间短暂暂停：UnionPay、JCB 和 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55。Lawson 银行同样标明 24 小时，只有 3:00–4:00 之间约 15 分钟的维护时间。",
      `让很多人措手不及的例外是日本邮储银行。邮局内的 ATM 为周一至周六 7:00–23:00，周日、节假日、1 月 1–3 日和 12 月 31 日为 7:00–21:00；便利店内的机器为 0:05–23:55，每月第三个周一从 7:00 起。因此在日本深夜取现要去便利店，而且除了 ATM 网络的服务时间，还要看店铺本身的营业时间：即使是 24 小时的网络，设在 23:00 关门的店里，23:00 也就用不了。服务时间于${D.rechecked}核实。`,
    ],
  },
  limits: {
    label: "限额",
    h2: "日本 ATM 最多能取多少现金？",
    paras: [
      "Seven 银行和 E-net（读取 IC 芯片）每次 ¥100,000，日本邮储银行、AEON 银行和 Lawson 银行每次 ¥50,000（Lawson 以 ¥10,000 为单位）。磁条交易的限额更低：Seven 银行 ¥30,000，E-net ¥40,000，所以芯片卡改用磁条读取时，就取不到表中的限额。",
      <>
        真正起作用的通常是你本国银行的每日限额，而 ATM 无法告诉你是多少。请在出发前确认这个限额，以及卡是否已开通境外取现。Seven 银行对超出限额的取现，说明只是降低金额再试一次；屏幕看起来像被拒绝，知道这一点会更安心。限额于{D.rechecked}核实。整个旅程要取几次现，取决于每天需要的现金，
        <G to="/guides/money/how-much-yen-to-bring-japan">日本旅游带多少日元现金</G>按旅行方式整理了这个数字。
      </>,
    ],
  },
  cards: {
    label: "银行卡",
    h2: "Wise 或 Revolut 卡能在日本 ATM 取现吗？",
    bold: "可以。两者都是 Visa 或 Mastercard 借记卡，所以和其他带这些标志的卡一样，可以在 Seven 银行、日本邮储银行、AEON 银行和 Lawson 银行的 ATM 使用。",
    rest: `Wise 每月 250 GBP、EUR 或 USD（400 AUD）以内免费，超出部分收 2.69%；Revolut 英国 Standard 套餐每月 £200 或 5 次以内免费，超出部分收 2%（Wise 于${D.wise}核实，Revolut 于${D.revolut}核实）。上表的 ATM 运营方手续费另计，而且没有任何运营方专门提到这两张卡。`,
    second:
      "不论用哪张卡，有两个习惯可以降低费用。屏幕出现本国货币选项时，请选日元：Seven 银行在 Visa 和 Mastercard 上提供这个选项，本国货币的金额按 ATM 一方的汇率换算，而不是 Wise 或 Revolut 的汇率。另外，取现次数少、每次金额大：ATM 手续费按次收取，免费额度则按月计算。日本 ATM 的手续费是小额固定金额，而银行卡一方的费用是每次取现都会重复的比例，所以 Wise 卡适合大多数游客。",
    cta: "出发前办一张 Wise 卡 →",
    more: (
      <>
        免费额度、超出后的费率和办卡的一次性费用因账户国家而异，所以数字放在我们核实的页面，不在这里重复：免费额度和可用的 ATM 请看
        <G to="/guides/money/wise-card-japan">Wise 卡在日本</G>，Revolut 各套餐的免费 ATM 取现请看
        <G to="/guides/money/revolut-card-japan">Revolut 在日本能用吗</G>，与英国网络银行、预付卡和免境外交易手续费信用卡的比较请看
        <G to="/guides/money/best-travel-card-japan">从澳大利亚、英国或美国出发的日本旅游银行卡推荐</G>。不论带哪张卡，都有一条规则：信用卡取现属于预借现金，通常有手续费，而且从第一天起计息。日元请用借记卡取现。
      </>
    ),
  },
  howMuch: {
    label: "取多少",
    h2: "应该取多少现金？",
    bold: "到达时带 ¥10,000–¥20,000，每天的现金预算按 ¥2,000–¥8,000 计算",
    rest: "，中等预算旅行为 ¥3,000–¥5,000，与本站“带多少日元”和“现金与银行卡”指南的数字相同。",
    paras: [
      <>
        每次取几天的用量即可，而不是整个旅程的金额，并且按 ATM 允许的最大金额取现：手续费按次而不是按金额收取，分四次各取 ¥25,000 要付四次手续费，一次取 ¥100,000 只付一次。日本的小寺庙、市场、老店和乡村公交仍以现金为主，所以问题不是要不要带现金，而是旅程中有多少开支只能用现金。
        <G to="/guides/money/cash-vs-card-japan">日本哪些地方仍需要现金</G>列出了这些场所，以及各自该用银行卡、IC 卡还是现金。
      </>,
      <>
        有三份指南可以帮你算准金额：
        <G to="/guides/money/how-much-yen-to-bring-japan">日本旅游带多少日元现金</G>列出每天的随身现金和 3、7、14 天的总额，
        <G to="/guides/money/currency-exchange-japan">日本货币兑换指南</G>说明哪里的汇率最差，
        <G to="/guides/money/japan-travel-budget">日本旅游预算</G>给出取现时可以参考的每日金额。如果出发前已经付清旅程的大部分费用，需要的现金就只是每天的花费，金额会小很多。
      </>,
    ],
  },
  seven: {
    label: "首选",
    h2: "Seven 银行 ATM（7-Eleven 店内）",
    paras: [
      "Seven 银行的 ATM 设在 7-Eleven 店内，也设在机场和购物中心，按其统计超过 28,000 台，在本页所列的网络中接受的境外卡组织最多：Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER 和 Diners Club。Seven 银行也注明，部分带有这些标志的卡仍可能无法使用，能不能用还是要看屏幕。",
      "它在金额上也最宽松：每次 ¥100,000，读取磁条时降为 ¥30,000。第一个屏幕就有英文选项，而且机器会先退卡、再出钞。Seven 银行没有公布的是手续费：只说明金额因境外发行卡的卡组织而异，所以要以确认前屏幕上显示的金额为准。",
    ],
  },
  post: {
    label: "备用选择",
    h2: "日本邮储银行 ATM",
    paras: [
      "日本邮储银行会提前告诉你价格：“使用部分境外发行的卡时，可能收取 ATM 使用手续费（每次 ¥220，含税）”。接受“VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER”，每次取现限额 ¥50,000，是 Seven 银行的一半，所以较大的金额要分两次取，手续费也会收两次。",
      "它的优势是覆盖面：邮局到处都有，包括便利店网络较少的小镇。它的局限是服务时间：邮局内为周一至周六 7:00–23:00，周日、节假日、1 月 1–3 日和 12 月 31 日为 7:00–21:00。设在便利店内的日本邮储银行 ATM 服务时间更长（0:05–23:55，每月第三个周一从 7:00 起）。",
    ],
  },
  steps: {
    label: "操作步骤",
    h2: "如何使用日本的 ATM",
    steps: [
      {
        title: "先找英文选项",
        desc: "Seven 银行和日本邮储银行的 ATM 在第一个屏幕就会出现英文选项。请在做任何操作之前先选择：英文菜单好懂得多，也能避免误选其他服务。",
      },
      {
        title: "在主菜单选择“Withdrawal（取款）”",
        desc: "选择“Withdrawal”（部分机器为“Cash advance”）。屏幕会提示你插卡；有些机器则是先插卡再选语言。请按照屏幕提示操作。",
      },
      {
        title: "输入密码（PIN）",
        desc: "日本的 ATM 会要求输入数字密码。Seven 银行的说明是密码被拒时请联系发卡机构，所以对密码有任何疑问，请在出发前处理好，不要等到站在 ATM 前。",
      },
      {
        title: "选择 JPY 并输入取现金额",
        desc: "请用日元取现。Seven 银行只在 Visa 和 Mastercard 上提供日元或本国货币的选择，JCB、Discover、UnionPay、American Express 和 Diners Club 则没有；本国货币的金额由提供这项换算的一方按其汇率换算，而不是你银行的汇率。",
      },
      {
        title: "金额被拒时，调低金额",
        desc: "Seven 银行对超出限额的取现，说明是降低金额再试一次。其限额为每次 ¥100,000，读取磁条时为 ¥30,000；日本邮储银行和 Lawson 银行每次限额 ¥50,000；E-net 读取芯片为 ¥100,000，读取磁条为 ¥40,000。",
      },
      {
        title: "取回银行卡、现金和凭条",
        desc: "Seven 银行的机器会先退卡、再出钞。想留下这次取现花了多少的记录，请保留凭条：机器会在你确认前在屏幕上显示手续费，而这是唯一一定会写出金额的地方。",
      },
    ],
  },
  tips: {
    label: "实用建议",
    h2: "在日本取现的建议",
    items: [
      "大额、少次地取现，不要小额、多次：ATM 手续费按次收取，分四次各取 ¥25,000 要付四次手续费，一次取 ¥100,000 只付一次。",
      "Seven 银行在机场和店内都设有 ATM，所以到达当天要取现，不必等到进市区找第一家便利店。",
      "想留记录请保留凭条：手续费本身会在你确认前显示在 ATM 屏幕上，而 Seven 银行、Lawson 银行和 E-net 只有在这个屏幕上才会写出金额。",
      "如果 2026 年 12 月 16 日之后要使用 AEON 银行的 ATM，请注意境外发行的 Visa、Mastercard 和 UnionPay 卡将收取新的 ¥880 手续费；同样的取现金额，7-Eleven 或邮局可能更便宜。",
      "离开城市后，ATM 会越来越少。这五个网络好用，是因为便利店密集；到了山区小镇和较小的岛屿，便利店就少了，请在离开城市之前先取好现金。",
    ],
  },
  faqHeading: "常见问题",
  faq,
  related: [
    relatedFor(LOCALE, "/guides/money/wise-vs-revolut-japan", "Wise 和 Revolut 哪个好 2026"),
    relatedFor(LOCALE, "/guides/money/revolut-card-japan", "Revolut 在日本能用吗？手续费与 ATM 2026"),
    relatedFor(LOCALE, "/guides/money/how-much-yen-to-bring-japan", "日本旅游带多少日元现金"),
    relatedFor(LOCALE, "/guides/money/cash-vs-card-japan", "日本现金与银行卡对比 2026：哪里能刷卡、哪里需要日元"),
    relatedFor(LOCALE, "/guides/money/best-travel-card-japan", "日本旅游银行卡推荐 2026"),
    relatedFor(LOCALE, "/guides/money/wise-card-japan", "Wise 卡在日本"),
    relatedFor(LOCALE, "/guides/money/currency-exchange-japan", "日本货币兑换 2026"),
    relatedFor(LOCALE, "/guides/money/japan-travel-budget", "日本旅游预算 2026"),
    relatedFor(LOCALE, "/guides/transport/ic-cards-japan", "日本交通 IC 卡 2026：Suica、PASMO 使用方法"),
    relatedFor(LOCALE, "/guides/money", "全部日本货币与支付指南 →"),
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnAtmsInJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <AtmsIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="到达前先付款"
          heading="取现之前，哪些可以先付清？"
          intro="上面的手续费都是按次收取，所以最便宜的日元，就是不用取的日元。手机上网、机场列车、东京地铁和一日游，都能在出发前在 Klook 用你的本国货币预订；机场列车请按到达的机场选择："
          items={atmsTripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "找最近的 7-Eleven、Lawson 或邮局 ATM 要查地图，每次取现花了多少要看 Wise 或 Revolut 的 App；两者都需要从入境口就能上网，而不是靠机场 Wi-Fi。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "在成田降落：旅程的第一笔车费出发前就用卡付清，不必从在航站楼 ATM 取出的第一笔 ¥10,000 里支付。",
            },
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner →",
              why: "成田的另一条线路，对号座直达日暮里和上野；提前付款，市区的 ATM 可以等到了酒店再说。",
            },
            {
              label: "JR HARUKA 机场特急车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "在关西机场降落：前往京都、新大阪和天王寺的 JR HARUKA，提前购票，不用在入境大厅的售票机前排队。",
            },
            {
              label: "东京地铁通票（24／48／72 小时）",
              ctaLabel: "查看东京地铁通票 →",
              why: "24、48 或 72 小时内不限次数乘坐东京地铁和都营，用卡付一次即可；IC 卡充值的次数也会减少，而车站售票机充值只收现金。",
            },
            {
              label: "东京出发富士山与箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "一日游是东京旅程中金额较大的单笔开支之一；提前预订就用卡支付，不会用到你取出的现金。",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
