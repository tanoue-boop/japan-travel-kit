import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import YenToBringIntl, {
  CUSTOMS_URL,
  EXT,
  JNTO_CARDS_URL,
  JNTO_CASHLESS_URL,
  JNTO_CURRENCY_URL,
  JP_BANK_URL,
  L,
  LT,
  METI_URL,
  REVOLUT_FEES_URL,
  SEVEN_BANK_URL,
  WISE_FEES_UK_URL,
  yenDates,
  yenTripPrepItems,
  type YenCopy,
} from "../../../../components/YenToBringIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese edition of /guides/money/how-much-yen-to-bring-japan (task jtk-20261223-TR02).
 * The same sections, tables, figures, check dates, Wise button and Klook products as the English page;
 * the layout is components/YenToBringIntl.tsx.
 *
 * Title: "日本旅游带多少日元现金" and "换多少日元" are the Simplified Chinese phrasings (checked
 * 22 Dec 2026 for the task). Every amount stays in yen.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/how-much-yen-to-bring-japan";
const D = yenDates(LOCALE);

const TITLE = "日本旅游带多少日元现金？每天 ¥3,000～¥5,000";
const H1 = "日本旅游带多少日元现金、换多少日元？每天 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000";
const DESC =
  "日本旅游带多少日元现金、换多少日元：每天 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 周 ¥42,000～¥70,000。";

const faq = [
  {
    q: "去日本 7 天要带多少日元？",
    a: `中等预算的一周约需现金 ¥21,000～¥35,000（节省预算 ¥14,000～¥21,000，经常在餐厅用餐则 ¥35,000～¥56,000），另备抵达时用的 ¥10,000～¥20,000。住宿、便利店、连锁餐厅与新干线都用银行卡支付。7-Eleven 的 ATM 用芯片每次可取 ¥100,000（磁条为 ¥30,000），取一次就够一周；日本海关只要求申报超过 ¥1,000,000 的现金。${D.recheck}核实。`,
  },
  {
    q: "在日本每天需要多少日元现金？",
    a: `节省预算每天约 ¥2,000～¥3,000 现金，中等预算 ¥3,000～¥5,000，经常在餐厅用餐的舒适行程 ¥5,000～¥8,000。这是只收现金的场合要用的随身现金，不是一天的全部预算。住宿、便利店、连锁餐厅、百货商店与新干线票价都可以刷卡，因此在含住宿的东京中等预算一天 ¥14,030～¥20,540（价格于${D.budgetPage}核实）中，约 65～85% 可以刷卡。最低一档按 ¥420～¥490 的吧台餐厅一餐、¥200～¥800 的寺院门票、¥230 的公交车费与 ¥300～¥600 的投币式储物柜计算。`,
  },
  {
    q: "去日本 2 周要带多少日元？",
    a: `中等预算的两周约需现金 ¥42,000～¥70,000（节省预算 ¥28,000～¥42,000，经常在餐厅用餐则 ¥70,000～¥112,000），其中只有 ¥10,000～¥20,000 需要出发前准备，其余每周一次在 7-Eleven 的 ATM 取，每次可取 ¥100,000（Seven 银行，${D.today}核实）。不需要从第一天起就把两周的现金全部带在身上。`,
  },
  {
    q: "日元是出发前换好，还是到日本再取现更好？",
    a: `到日本再取现，只带抵达时用的 ¥10,000～¥20,000。兑换点的成本含在汇率里；用有免费额度的借记卡在 ATM 取现，卡片一方不收费：Wise 每月 250 GBP 以内免费，超出部分 2.69%（英国账户），Revolut Standard £200 以内免费，超出部分 2%。ATM 一方，日本邮政银行公布部分境外发行的卡每次 ¥220；Seven 银行没有公布金额，如有手续费会显示在屏幕上。以上均于${D.today}核实。`,
  },
  {
    q: "在日本可以用 Wise 取现吗？",
    a: `可以。Wise 卡可以在 7-Eleven 的 Seven 银行 ATM 与日本邮政银行 ATM 取日元。英国账户每月 250 GBP 以内不收费，超出部分收 2.69%（${D.today}核实）；其他国家的账户各有自己的额度：250 USD 或 EUR，澳大利亚为 400 AUD（${D.wise}核实）。日本 ATM 运营方自己的手续费另计：日本邮政银行对部分境外发行的卡收 ¥220。`,
  },
];

const copy: YenCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本旅游带多少日元现金" }],
  updatedPrefix: (label) => `更新于 ${label}`,
  heroSubtitle: (
    <>这里算的不是整趟旅行的花费，而是钱包里该放多少日元现金。住宿与长途交通先付清之后，这个金额会小很多。本页只使用公开价格与官方说明，并注明每一项的核实日期。</>
  ),
  badges: ["按旅行天数列出随身现金", `官方数字于${D.official}核实`],
  answer: (
    <>
      <strong>
        日本旅游带多少日元现金：中等预算的行程每天约需现金 ¥3,000～¥5,000，7 天为 ¥21,000～¥35,000，2 周为 ¥42,000～¥70,000（节省预算每天 ¥2,000～¥3,000，经常在餐厅用餐则 ¥5,000～¥8,000）。住宿、便利店、连锁餐厅与新干线票价都用银行卡支付，因此只需带 ¥10,000～¥20,000 抵达日本，用于进城的列车与第一天的花费，其余在每次可取 ¥100,000 的 7-Eleven ATM 取现（Seven 银行，{D.recheck}核实）。
      </strong>
      现金与银行卡、免税购物、保险之间的关系，整理在
      <Link href="/guides/money" hrefLang="en" style={LT}>日本的钱与支付（英文）</Link>攻略中。
    </>
  ),
  sevenDay: {
    label: "7 天",
    h2: "去日本 7 天要带多少日元？",
    para: (
      <>中等预算的一周需要现金 ¥21,000～¥35,000，另加抵达时的 ¥10,000～¥20,000；节省预算为 ¥14,000～¥21,000，经常在餐厅用餐则为 ¥35,000～¥56,000。在 7-Eleven 的 ATM 取一次（最多 ¥100,000）就够任何一档的一周，因此不需要全部在出发前换好。</>
    ),
    arrivalLead: "现金与银行卡之后，接下来需要的是手机上网：",
    headers: ["7 天行程", "日元现金", "说明"],
    rows: [
      ["结论：中等预算的一周", "现金 ¥21,000～¥35,000，抵达时另备 ¥10,000～¥20,000", "在 7-Eleven ATM 取一次即可"],
      ["节省预算的一周", "¥14,000～¥21,000", "吧台餐厅、寺院门票、公交车与储物柜"],
      ["经常在餐厅用餐的一周", "¥35,000～¥56,000", "加上可能只收现金的餐厅账单"],
      ["Seven 银行 ATM（7-Eleven）", "每次最多 ¥100,000（磁条为 ¥30,000）", "任何一档的一周都只需取一次"],
      ["日本邮政银行 ATM", "每次最多 ¥50,000；可能每次收 ¥220", "经常在餐厅用餐的一周需取两次"],
      ["日本海关", "超过 ¥1,000,000 的现金须申报", "远高于任何一周的随身现金"],
    ],
    note: (
      <>
        最后核实：{D.recheck}；
        <a href={SEVEN_BANK_URL} target="_blank" rel={EXT}>sevenbank.co.jp/intlcard/service.html</a>；
        <a href={JP_BANK_URL} target="_blank" rel={EXT}>jp-bank.japanpost.jp/en/ias/</a>；
        <a href={CUSTOMS_URL} target="_blank" rel={EXT}>customs.go.jp（FAQ 7305）</a>。每周金额为下方每日随身现金的 7 倍；住宿、城市之间的列车与已预订的门票按银行卡支付计算。
      </>
    ),
    cta: "办一张 Wise 卡，在 7-Eleven ATM 取日元 →",
  },
  tripPrep: {
    heading: "出发前付清，就不用从现金里支出的项目",
    intro:
      "每日金额的前提是大笔的日元支出已经付清。以下是通常从随身现金里支付的项目：机场列车、市内地铁、手机上网与一日游，每一项都可以在出发前用银行卡以你自己的货币支付：",
    items: [
      {
        label: "成田特快（N'EX）往返车票",
        ctaLabel: "查看 N'EX 往返票 →",
        why: "旅程的第一笔票价，也是最常用刚在机场换的现金支付的一笔。出发前订好成田往返票，抵达当天的随身现金就不必负担这笔费用。",
      },
      {
        label: "京成 Skyliner 车票",
        ctaLabel: "查看 Skyliner →",
        why: "同一个选择的上野、浅草方向：用你自己的货币购买对号座，不必从一开始带的现金里拿出 ¥2,000 左右。",
      },
      {
        label: "东京地铁通票（24／48／72 小时）",
        ctaLabel: "查看东京地铁通票 →",
        why: "短途地铁在检票口不一定能用境外发行的卡支付，IC 卡充值机收纸币与硬币。出发前买好 24、48 或 72 小时票，东京市内的乘车就完全不必从随身现金支出。",
      },
      {
        label: "Klook 日本 eSIM",
        ctaLabel: "查看 Klook eSIM →",
        why: "能上网，现金安排就不必靠猜：餐厅收不收银行卡、最近的 7-Eleven ATM 在哪里，都能用地图查，不必到处找车站 Wi-Fi。",
      },
      {
        label: "JAPAN RAIL PASS（7、14 或 21 天）",
        ctaLabel: "在 Klook 查看 JR Pass 价格 →",
        why: "在大多数日本旅行预算中，长途铁路是最大的单项支出。抵达前买好周游券，随身现金就只用于每天的花费，不用于城市之间的移动。",
      },
      {
        label: "大阪周游卡（1 日／2 日）",
        ctaLabel: "查看大阪周游卡 →",
        why: "关西的对应项目：大阪 Metro 与市营公交车不限次数乘坐，加上包含在内的设施入场，一整天的小额现金支出变成一笔银行卡付款。",
      },
      {
        label: "东京出发富士山与箱根一日游",
        ctaLabel: "查看一日游 →",
        why: "一日游是随身现金可能要负担的最大一笔支出，而固定发团班次的巴士座位本来就无法在现场购买，必须在来日本之前预订。",
      },
      {
        label: "东京晴空塔门票",
        ctaLabel: "查看晴空塔门票 →",
        why: "观景台与博物馆的门票可以提前支付；寺院与神社的门票则不行，所以下方的随身现金以寺院门票为基准，而不是观景台。",
      },
    ],
  },
  perDay: {
    label: "每天",
    h2: "在日本每天需要多少日元现金？",
    para: (
      <>节省预算每天 ¥2,000～¥3,000，中等预算 ¥3,000～¥5,000，舒适行程 ¥5,000～¥8,000。住宿与大笔支出都用银行卡，因此一天总花费中约三分之二到六分之五可以刷卡。</>
    ),
    headers: ["旅行类型", "每天的随身现金", "东京一天总花费（含住宿）", "可刷卡的比例"],
    rows: [
      ["大多数旅客的答案", "每天 ¥3,000～¥5,000，抵达时另备 ¥10,000～¥20,000", "¥14,030～¥20,540（东京中等预算的一天）", "约 65～85%"],
      ["节省预算", "¥2,000～¥3,000", "最多 ¥11,850", "约 75～85%"],
      ["中等预算", "¥3,000～¥5,000", "¥14,030～¥20,540", "约 65～85%"],
      ["舒适行程（经常在餐厅用餐）", "¥5,000～¥8,000", "¥30,110 起", "约 75～85%"],
    ],
    note: (
      <>
        最后核实：{D.today}。一天总花费依据
        <Link href="/guides/money/japan-travel-budget" hrefLang="en" style={L}>日本旅游每日预算（英文）</Link>
        的分档（运营方价格于{D.budgetPage}核实）；
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>东京旅游花费（英文）</Link>
        中 2025 年东京游客住宿、餐饮与交通每晚平均约 ¥17,960，落在中等预算的范围内。可刷卡比例＝（一天总花费－随身现金）÷ 一天总花费，四舍五入到 5%。银行卡受理：JNTO（日本国家旅游局），
        <a href={JNTO_CARDS_URL} target="_blank" rel={EXT}>japan.travel/en/plan/credit-cards/</a> 与
        <a href={JNTO_CASHLESS_URL} target="_blank" rel={EXT}>/cashless-payments-in-japan/</a>；2025 年全国无现金支付比例 58.0%（经济产业省，2026 年 3 月 31 日公布，
        <a href={METI_URL} target="_blank" rel={EXT}>meti.go.jp</a>）。
      </>
    ),
  },
  short: {
    label: "简短回答",
    h2: "去日本旅游需要多少日元？",
    para: (
      <>抵达时 ¥10,000～¥20,000，之后节省预算每天 ¥2,000～¥3,000，经常在餐厅用餐则到 ¥5,000～¥8,000；一周约 ¥14,000～¥56,000，到日本取现，而不是在出发前换好。3 天、7 天、14 天的完整表格在下方。</>
    ),
    items: [
      {
        h3: "日本旅游要带多少现金？",
        para: (
          <>
            只带抵达时用的现金：¥10,000～¥20,000 足够支付航程、进城的列车，以及银行卡或 ATM 出问题时的第一天。之后的现金在日本 ATM 取，比出发前在兑换点换更划算，各兑换点的比较见
            <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>日本换汇攻略（英文）</Link>。
          </>
        ),
      },
      {
        h3: "游客在日本一天要花多少日元？",
        para: (
          <>
            按公开价格，东京节省预算的一天不含住宿约 ¥1,570～¥1,850，大部分可以刷卡（价格于{D.prices}核实）；现金部分为 ¥2,000～¥3,000。住宿、交通与餐饮分档的东京完整预算见
            <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>东京旅游花费（英文）</Link>。
          </>
        ),
      },
      {
        h3: "在日本可以用 Wise 取现吗？",
        para: (
          <>
            可以。Wise 卡可以在 7-Eleven 的 Seven 银行 ATM 与日本邮政银行取日元，每月免费额度以内（按卡片所属国家为 250 USD、GBP、EUR 或 400 AUD）免费，超出部分 2.69%，于{D.wise}核实；各国额度见
            <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡（英文）</Link>。日本机器本身的手续费另计，见下方 ATM 表。
          </>
        ),
      },
    ],
  },
  whereNeeded: {
    label: "需要日元的地方",
    para: (
      <>
        寺院与神社的门票只能付日元（奈良东大寺 ¥800、长谷寺 ¥400、高德院与严岛神社 ¥300，都无需预约，在入口付款）；投币式储物柜（¥300～¥600，JNTO 公布的范围）、地方的市内公交车（京都成人每次统一 ¥230，自备零钱投币或刷 IC 卡）、路边摊与乡村地区则以现金作为备用，JNTO 提醒乡村地区“许多地方可能仍只收现金，连酒店也是”。酒店、便利店、百货商店与市内出租车不需要现金；JNTO 也说明成田特快与新干线票价可以刷卡，但“短途列车与地铁票价不一定能用”，这时要用的是 IC 卡，而不是现金。
      </>
    ),
    note: (
      <>官方说明与 ATM 数字于{D.official}核实；寺院门票于{D.admissions}；连锁店与运营方价格于{D.prices}。本页内容并非依据亲身经历撰写，没有来源公布的数字一律不列，也不估算。</>
    ),
  },
  quick: {
    label: "快速回答",
    sub: "每天的随身现金",
    stats: [
      ["节省预算", "每天 ¥2,000～¥3,000"],
      ["中等预算", "每天 ¥3,000～¥5,000"],
      ["经常在餐厅用餐", "每天 ¥5,000～¥8,000"],
    ],
    text: (
      <>
        <strong>带 ¥10,000～¥20,000 出发，其余在日本取现。</strong>Seven 银行每次可取 ¥100,000，两周的随身现金也只要去一两次 ATM；手续费按取现次数收取，而不是按金额，所以次数少、金额大更省钱。不要一次带着 14 天的现金，每次取一周的量。
      </>
    ),
  },
  float: {
    label: "随身现金",
    h2: "去日本 2 周要带多少现金？",
    para: (
      <>出发前带 ¥10,000～¥20,000，中等预算的两周再需 ¥42,000～¥70,000（节省预算 ¥28,000～¥42,000，经常在餐厅用餐 ¥70,000～¥112,000），在日本每次取一周的量，而不是出发前换好。其他天数见表格。这些是随身现金：用于无法用其他方式付款的地方，并假设住宿、城市之间的交通与已预订的门票都已付清。</>
    ),
    headers: ["旅行天数", "节省预算", "中等预算", "经常在餐厅用餐", "实际意味着什么"],
    rows: [
      ["每天", "¥2,000～¥3,000", "¥3,000～¥5,000", "¥5,000～¥8,000", "每天早上带在身上的金额，已提前支付的项目可从中扣除。"],
      ["3 天", "¥6,000～¥9,000", "¥9,000～¥15,000", "¥15,000～¥24,000", "任何一档取一次就够整趟旅行，第一次之后不必再去 ATM。"],
      ["7 天", "¥14,000～¥21,000", "¥21,000～¥35,000", "¥35,000～¥56,000", "任何一档都只需在 Seven 银行取一次（上限 ¥100,000）；经常在餐厅用餐时，按日本邮政银行 ¥50,000 的上限需取两次。"],
      ["14 天", "¥28,000～¥42,000", "¥42,000～¥70,000", "¥70,000～¥112,000", "不要全部带在身上。每次取一周的量，ATM 手续费按取现次数收取，而不是按金额。"],
    ],
    note: (
      <>
        每日金额的计算方式，方便你核对：一餐公开价格 ¥420～¥490 的吧台餐厅（日高屋中华荞麦面 ¥420、幸乐苑 ¥490，于{D.prices}核实）、一处 ¥200～¥800 的寺院或神社门票（{D.admissions}）、一两次京都统一 ¥230 的公交车，以及 ¥300～¥600 的投币式储物柜（JNTO，{D.official}），合计约 ¥1,250～¥2,130，再向上取整到下午不会用完的金额。较高的档位把餐费与门票加倍，再加上市场摊位、短途出租车与可能只收现金的餐厅账单。取现上限：Seven 银行每次 ¥100,000，日本邮政银行 50,000 日元，均于{D.official}核实。
      </>
    ),
  },
  cardEverywhere: {
    label: "只收现金",
    h2: "在日本到处都能刷卡吗？",
    para: (
      <>
        不能。银行卡“在全国普遍可以使用”（JNTO），但寺院门票、小餐厅、路边摊、投币式储物柜、地方公交车与乡村的店家仍要求现金或 IC 卡。JNTO 自己的建议是“随时带一些现金”。下面一览哪里需要现金、哪里刷卡就够；哪些检票口与商店可以非接触式支付，见
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={L}>日本非接触式支付（英文）</Link>：
      </>
    ),
    glanceHeaders: ["场景", "现金", "银行卡或 IC 卡"],
    glanceRows: [
      ["基本原则", "小额付款：门票、摊位、公交车、储物柜", "大额付款：酒店、新干线、商店、出租车"],
      ["寺院与神社门票", "需要：默认是现金", "没有公布"],
      ["乡村的旅馆、商店与公交车", "需要：JNTO“可能仍只收现金，连酒店也是”", "出发前向各处确认（JNTO）"],
      ["投币式储物柜", "硬币，¥300～¥600", "很多可以用 IC 卡（JNTO）"],
      ["地方市内公交车", "自备零钱（京都统一 ¥230）", "IC 卡；境外非接触式银行卡一般不行"],
      ["短途地铁与列车", "售票机或 IC 卡充值", "IC 卡；银行卡不一定能用（JNTO）"],
      ["路边摊、小型吧台餐厅", "经常需要", "因店而异"],
      ["酒店、便利店、百货商店", "不需要", "银行卡（运营方与 JNTO 公布）"],
      ["新干线与成田特快", "不需要", "银行卡（JNTO）"],
      ["市内出租车", "不需要", "银行卡、IC 卡与扫码支付（东京 km Taxi）"],
    ],
    glanceNote: (
      <>
        最后核实：{D.today}；
        <a href={JNTO_CARDS_URL} target="_blank" rel={EXT}>JNTO 信用卡</a>、
        <a href={JNTO_CASHLESS_URL} target="_blank" rel={EXT}>JNTO 无现金支付</a>。运营方各行在下方表格中注明各自的核实日期。寺院、出租车、自动售货机与市场的逐项说明见
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本现金与银行卡（英文）</Link>。
      </>
    ),
    detailIntro: <>现金各行的细节与公开金额。这张表的重点在第三列：约一半的场合有其他付款方式，其余则没有。</>,
    detailHeaders: ["需要现金的地方", "公开金额", "可以改用的付款方式"],
    detailRows: [
      [
        "寺院与神社门票",
        "在入口支付的门票",
        "本页列出的地点为 ¥200～¥800：奈良东大寺 ¥800、镰仓长谷寺 ¥400、高德院 ¥300、严岛神社 ¥300、广岛和平纪念资料馆 ¥200。",
        `没有。主要寺院与神社都没有公布入口可以用银行卡或 IC 卡，因此这是唯一一行默认是现金、而不是依据官方说明的项目。门票于${D.admissions}按各处官网核实。`,
      ],
      [
        "投币式储物柜",
        "车站与景点",
        "每个 ¥300～¥600，为 JNTO 公布的范围。",
        `很多可以用 IC 卡：JNTO 表示“许多新式设施可以用各种交通 IC 卡支付”。其他则用硬币，并提醒热门地点的储物柜很快就会用满。${D.official}核实。`,
      ],
      [
        "地方市内公交车",
        "以京都市营公交车为例",
        "京都成人每次统一 ¥230，下车时付款。",
        "交通 IC 卡，在司机旁的读卡器上刷；但境外非接触式信用卡一般不能用，付现金则须自备零钱投入票箱。",
      ],
      [
        "短途列车与地铁",
        "单次车票与 IC 卡充值",
        "东京 Metro IC 票价每次 ¥178 起；购买 IC 卡本身需押金 ¥500。",
        `IC 卡可以乘坐，JNTO 也明确指出银行卡不一定能用：“短途列车与地铁票价不一定能用”。押金 ¥500 也是 JNTO 的数字，并说明 Welcome Suica 与 TOURIST PASMO 无需押金。${D.official}核实。`,
      ],
      [
        "路边摊与市场店铺",
        "以筑地场外市场为例",
        "因店而异，没有单一答案可以列出。",
        `有时能刷卡，有时不行。筑地场外市场官方店铺介绍逐店列出付款方式，各不相同：一家刀具店列出现金、信用卡、手机支付与交通 IC 卡，一家食品店列出现金与信用卡，刷卡需满 ¥5,000。${D.prices}核实。`,
      ],
      [
        "小餐厅与餐券机吧台",
        "¥420～¥490 的一碗面",
        "日高屋中华荞麦面 ¥420、幸乐苑 ¥490，没有招牌的吧台小店也在这个公开价格范围内。",
        `没有可以引用的统一规则。JNTO 的建议最准确：“在日本，仍有许多地方需要现金”，以及“随时带一些现金”。连锁店价格于${D.prices}核实；JNTO 于${D.official}核实。`,
      ],
      [
        "乡村的住宿与设施",
        "三大城市以外",
        "因地而异，也是最可能一次用掉全部随身现金的一行。",
        `出发前确认。JNTO 提醒“许多地方，特别是乡村地区，可能仍只收现金，连酒店也是”，并请前往乡村的游客“出发前向住宿与设施确认，并准备一些现金”。${D.official}核实。`,
      ],
    ],
    sources: (
      <>来源：储物柜的价格范围、IC 卡押金 ¥500、短途票价的说明与乡村地区的现金建议，均出自 JNTO 的旅行规划页面，于{D.official}核实；寺院与博物馆门票出自各处官网，{D.admissions}；筑地与连锁餐厅的数字于{D.prices}。寺院一行没有替代方式，因为没有任何来源公布。</>
    ),
  },
  cardFine: {
    label: "刷卡就够",
    h2: "随身现金不必负担的地方",
    para: <>每日金额之所以这么低：以下五类占了一天花费的大部分，而且每一类都公布可以刷卡。</>,
    headers: ["地点", "运营方或 JNTO 公布的内容"],
    rows: [
      ["酒店", `东横 INN 表示入住或退房时可以用现金、信用卡、智能手机二维码支付、会员积分或自家住宿券与礼券付款；提前在线刷卡可减 ¥200。${D.prices}核实。`],
      ["便利店", `7-Eleven 列出信用卡、品牌借记卡与品牌预付卡、交通 IC 电子钱包、nanaco、iD、QUICPay 与乐天 Edy，以及 PayPay、Alipay+、WeChat Pay 等扫码支付 App。${D.prices}核实。`],
      ["新干线与机场特急", `JNTO：“成田特快（JR）与新干线（JR）的票价可以刷卡”。这些也是出发前就能购买的票价，因此可以完全不从随身现金支出。${D.official}核实。`],
      ["市内出租车", `东京的 km Taxi 列出 VISA、Mastercard、American Express、JCB、Diners Club 与 Saison；10 种交通 IC 卡与 iD；以及 10 种扫码支付 App。${D.prices}核实。`],
      ["百货商店与连锁店", `JNTO：“国际品牌的信用卡、借记卡与预付卡在全国普遍可以使用”。${D.official}核实。`],
    ],
    after: (
      <>
        包括寺院、出租车、自动售货机与市场摊位运营方说明的逐项整理，见
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本现金与银行卡（英文）</Link>。手机支付与找 ATM 在离开酒店 Wi-Fi 后都需要上网，请在出发前通过
        <Link href="/zh-cn/guides/esim/best-esim-japan" style={L}>日本 eSIM 推荐</Link>准备好。
      </>
    ),
  },
  cashOrCard: {
    label: "现金还是银行卡",
    h2: "日本是现金多还是刷卡多？",
    paras: [
      <>按金额计算是刷卡多，而且差距已经很明显。经济产业省公布 2025 年消费支出的无现金支付比例为 58.0%（¥162.7 万亿），2024 年修正后为 52.5%，于 2026 年 3 月 31 日公布；无现金支付中信用卡占 82.7%，扫码支付占 10.2%。</>,
      <>这个统计看不出其余 42% 在哪里。它并不是平均分布，而是集中在小型、独立、经营多年的店家，寺院门票、市场摊位、小小的面馆吧台与乡村公交车正是如此。游客一天中待在这些地方的比例比居民高，所以无现金比例会低估游客需要的现金。正确的结论不是“日本是现金国家”，而是“大额刷卡、小额付现”，这与大多数国家正好相反。</>,
    ],
  },
  getYen: {
    label: "获取日元",
    h2: "日元是出发前换好，还是到日本再取现更好？",
    para: (
      <>
        到日本再取现。带 ¥10,000～¥20,000 支付第一天，之后用借记卡在 7-Eleven 或邮局的 ATM 取现：兑换点的成本藏在汇率里，Wise 与 Revolut 则公布每月免费的 ATM 额度。如果仍想兑换现钞，
        <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>日本换汇攻略（英文）</Link>
        比较了机场与市内兑换点公布的汇率。获取日元的方式与各运营方公布的费用如下：
      </>
    ),
    headers: ["获取日元的方式", "运营方公布的内容", "上限", "核实日期"],
    rows: [
      ["大多数游客的最佳方式：在 7-Eleven ATM 用借记卡", "你的卡本身的手续费（在 Wise 或 Revolut 的免费额度内为 0），加上 ATM 屏幕显示的金额。", "Seven 银行每次 ¥100,000。", D.today],
      ["Seven 银行 ATM（7-Eleven、机场）", "没有公布金额。Seven 银行说明有手续费的交易按每次交易收取。", "每次 ¥100,000；磁条为 ¥30,000。", D.today],
      ["日本邮政银行 ATM（邮局）", "部分境外发行的卡“可能收取 ATM 使用手续费（每次 ¥220，含税）”，另加发卡行的手续费。", "每次交易 50,000 日元。", D.today],
      ["兑换点（机场、市内）", "没有另外可比较的手续费：成本含在牌价汇率中。JNTO 说明所有主要机场的入境大厅都设有兑换点。", "由兑换点决定。", D.today],
      ["Wise 卡（英国账户）", "每月 250 GBP 以内免费，超出部分 2.69%；Wise 补充“部分 ATM 运营方可能收取额外费用”。", "你账户的 ATM 上限。", D.today],
      ["Revolut 卡（英国 Standard 套餐）", "每月 £200 以内免费，之后每次取现 2%（Revolut Standard 收费表）。ATM 运营方自己的手续费另计。", "你套餐的 ATM 上限。", D.today],
    ],
    note: (
      <>
        最后核实：{D.today}。官方页面：
        <a href={SEVEN_BANK_URL} target="_blank" rel={EXT}>Seven 银行</a>、
        <a href={JP_BANK_URL} target="_blank" rel={EXT}>日本邮政银行</a>、
        <a href={JNTO_CURRENCY_URL} target="_blank" rel={EXT}>JNTO 货币</a>、
        <a href={WISE_FEES_UK_URL} target="_blank" rel={EXT}>Wise 卡费用（英国）</a>、
        <a href={REVOLUT_FEES_URL} target="_blank" rel={EXT}>Revolut Standard 收费</a>。额度因账户注册国家而不同，其他国家见
        <Link href="/guides/money/wise-vs-revolut-japan" hrefLang="en" style={L}>日本旅游 Wise 与 Revolut 比较（英文）</Link>。
      </>
    ),
    whichAtm: (
      <>
        那么用哪台 ATM：便利店或邮局的机器。JNTO 明确表示“可以在日本邮政银行与 Seven 银行的 ATM 取现”；Seven 银行在 7-Eleven 店内与机场设有超过 28,000 台机器，受理 VISA、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER 与 Diners Club，并补充带有这些标志的部分卡仍可能无法使用。各网络中只有日本邮政银行公布金额：“可能收取 ATM 使用手续费（每次 ¥220，含税）”，“单次交易取现上限为 50,000 日元”，邮局机器周一至周六 7:00～23:00、周日与节假日 7:00～21:00 营业。两者均于{D.atm}在运营方官网重新核实。
      </>
    ),
    atmHeaders: ["ATM 网络", "运营方对境外发行卡的手续费", "每次取现上限", "营业时间", "核实日期"],
    atmRows: [
      ["Seven 银行（7-Eleven）", "没有公布金额；Seven 银行说明如有手续费，按每次交易收取，并在你确认前显示在屏幕上。", "每次 ¥100,000；磁条为 ¥30,000。", "Visa 与 Mastercard 00:00～24:00。", D.atm],
      ["日本邮政银行（邮局）", "部分境外发行的卡“可能收取 ATM 使用手续费（每次 ¥220，含税）”。", "“单次交易取现上限为 50,000 日元”。", "邮局 ATM 周一至周六 7:00～23:00；周日、节假日、1 月 1～3 日与 12 月 31 日 7:00～21:00。", D.atm],
      ["E-net（全家、唐吉诃德）", "没有公布金额；由经办银行决定，发卡行可能另收手续费。", "芯片 ¥100,000；磁条 ¥40,000。", "24 小时，全年无休。", D.atmGuide],
      ["Lawson 银行（罗森）", "官网上未能确认。", "每次 ¥50,000。", "官网上未能确认。", D.atmGuide],
    ],
    atmNote: (
      <>
        来源：sevenbank.co.jp/intlcard/service.html 与 jp-bank.japanpost.jp/en/ias/（{D.atm}）；E-net 与 Lawson 银行为
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略（英文）</Link>
        核实的内容（{D.atmGuide}），该攻略也整理了受理的卡品牌与 AEON 银行的情况。除了机器的手续费，还要加上你自己银行的每日上限与手续费。
      </>
    ),
    warning: (
      <>JNTO 另有一条值得提前规划的提醒：“ATM 取现常常收费，费用可能因取现的时段而不同。并非所有 ATM 都是 24 小时。”不过机器的手续费只是费用的一半，另一半是你自己银行的手续费，而且按比例收取，整趟旅行的每次取现与每笔消费都会重复收。具备中间汇率与每月免费 ATM 额度的多币种借记卡，是出发前就能决定的部分。</>
    ),
    cta: "出发前办一张 Wise 卡 →",
    after: (
      <>
        免费额度与超出后的费用因账户注册国家而不同，因此数字整理在核实过的攻略中：额度与哪些日本 ATM 受理 Wise 卡，见
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡（英文）</Link>；五个网络的手续费、营业时间与上限，见
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略（英文）</Link>。不论带什么卡，都有一条规则：用信用卡取现属于预借现金，通常有手续费，而且从第一天起计息。日元请用借记卡取现。
      </>
    ),
  },
  workedOut: {
    label: "每天",
    h2: "每天的现金金额是怎么算的？",
    paras: [
      <>节省预算 ¥2,000～¥3,000，中等预算 ¥3,000～¥5,000，经常在餐厅用餐 ¥5,000～¥8,000。值得列出计算过程的是最低一档：¥420～¥490 的吧台餐厅一餐、一处 ¥200～¥800 的门票、一两次 ¥230 的公交车与 ¥300～¥600 的储物柜，合计 ¥1,250～¥2,130，所以 ¥2,000～¥3,000 足够应付一天，还有余裕。</>,
      <>
        这和一天的花费不是同一个数字。按公开价格，东京节省预算的一天不含住宿约 ¥1,570～¥1,850：便利店与连锁面馆的三餐、两三次 ¥178 的地铁，以及免费的东京都厅观景台，而且大部分可以刷卡。整趟旅行实际花费的逐项、分档整理见
        <Link href="/guides/money/japan-travel-budget" hrefLang="en" style={L}>日本旅游每日预算（英文）</Link>
        ；本页只讲其中必须用纸币与硬币支付的部分。价格于{D.prices}核实。
      </>,
    ],
  },
  trains: {
    label: "列车",
    h2: "坐列车可以不用现金吗？",
    paras: [
      <>长途可以；短途只能用 IC 卡。JNTO 说明成田特快与新干线票价可以刷卡，同时也说明“短途列车与地铁票价不一定能用”。Suica 或 PASMO 可以解决这个问题：JNTO 说明押金为“购买卡片时 500 日元”，并指出 Welcome Suica 与 TOURIST PASMO 无需押金。</>,
      <>
        剩下的问题在充值：IC 卡让检票口不需要现金，但大多数线路的充值机仍收硬币与纸币。解决方法有两种：出发前买好 24、48 或 72 小时的地铁车票，或者使用手机上的 IC 卡，在 App 内用银行卡充值。各城市可以用哪张 IC 卡、检票口以外还能付什么，见
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={L}>日本交通 IC 卡</Link>攻略。{D.official}核实。
      </>,
    ],
  },
  taxFree: {
    label: "2026 年 11 月 1 日起",
    h2: "免税购物现在结账时要先付更多",
    paras: [
      <>有一项变化值得在决定随身现金时考虑。自 2026 年 11 月 1 日起，免税购物与日本消费者一样按含税全额结账，10% 不再在结账时扣除，而是在机场由海关确认商品将带出境后退还。非居民护照每家店每天税前 ¥5,000 以上的门槛不变。因此购物当天要比以前先多付约 10%，之后再退回。规定于{D.taxfree}核实。</>,
      <>
        实用的结论是：购物日是刷卡日，而不是付现日。退税必须能对应到购买记录，金额也大到不适合从随身现金支付。手续、可以通过 Visit Japan Web 办理海关手续的 7 座机场，以及无法退税的情况，见
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免税购物（英文）</Link>。
      </>,
    ],
  },
  exchange: {
    label: "出发前",
    h2: "日元要在出发前换好吗？",
    paras: [
      <>出发前只换 ¥10,000～¥20,000。这足够支付航程、进城的列车，以及银行卡或 ATM 出问题时的第一天；超出的部分，等于为日本 ATM 能以更接近市场汇率提供的钱，付出兑换点的差价。JNTO 说明“所有主要机场的入境大厅都设有兑换点”，所以即使没带日元抵达，也有办法解决。{D.official}核实。</>,
      <>
        哪里的汇率最差、机场与市内兑换点实际收多少、与取现相比如何，见
        <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>日本换汇攻略（英文）</Link>。如果还在选择用哪张卡带钱，
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={L}>日本旅游银行卡推荐</Link>
        比较了决定上表每次取现成本的费用结构。
      </>,
      <>
        有一项费用是现金无法应付的：医院。JNTO 说明诊所通常只收现金，只有大型医院受理刷卡，并列出 ¥7.5 million（750 万日元）与 ¥10 million（1,000 万日元）的治疗案例。是否需要保险、没有保险的游客第一次看病要花多少，见
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>去日本需要旅游保险吗（英文）</Link>；保费与该选哪一家，见
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={L}>日本旅游保险推荐</Link>。
      </>,
    ],
  },
  esimLead: "日元准备好了？抵达前先准备手机上网。",
  tips: {
    label: "实用建议",
    h2: "在日本如何管理随身现金",
    items: [
      "尽早在便利店把 ¥10,000 纸币换开。门票、储物柜与票箱需要硬币与 ¥1,000 纸币，找不开 ¥10,000 的摊位就买不了东西。",
      "把一张 ¥10,000 纸币放在钱包以外的地方。银行卡被拒时，这一张决定了那只是不方便，还是变成麻烦。",
      "取现次数少、金额大：ATM 手续费按取现次数收取，取四次 ¥25,000 要付四次手续费，取一次 ¥100,000 只付一次。",
      "离开城市前先取现金。受理境外发行卡的五个网络都是便利店与邮局的网络，而山区小镇与小岛上的数量较少。",
      "IC 卡多充一点。短途列车、许多投币式储物柜、便利店与自动售货机都能用，IC 卡里的每一日元，都是不必在票箱前数零钱的一日元。",
    ],
  },
  faq,
  related: [
    { href: "/guides/money/tokyo-trip-cost", title: "东京旅游花费 2026：每天、5 天与 7 天合计（英文）" },
    { href: "/guides/money/wise-vs-revolut-japan", title: "日本旅游 Wise 与 Revolut 比较 2026（英文）" },
    { href: "/guides/money/revolut-card-japan", title: "在日本使用 Revolut：手续费与 ATM 2026（英文）" },
    { href: "/guides/money/currency-exchange-japan", title: "日本换汇 2026：最划算的方式（英文）" },
    { href: "/guides/money/cash-vs-card-japan", title: "日本现金与银行卡 2026（英文）" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：境外发行的卡与手续费 2026（英文）" },
    { href: "/guides/money/japan-travel-budget", title: "日本旅游预算 2026：东京旅游花费与物价（英文）" },
    { href: "/guides/money/wise-card-japan", title: "在日本使用 Wise 卡 2026：ATM 手续费与免费额度（英文）" },
    { href: "/zh-cn/guides/transport/ic-cards-japan", title: "日本交通 IC 卡 2026：Suica、PASMO 与 ICOCA" },
    { href: "/guides/money/tax-free-shopping-japan", title: "日本免税购物 2026：¥5,000 门槛与新的机场退税（英文）" },
    { href: "/guides/money", title: "日本的钱与支付攻略总览（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnHowMuchYenToBringJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <YenToBringIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          heading={copy.tripPrep.heading}
          intro={copy.tripPrep.intro}
          items={yenTripPrepItems(LOCALE, copy.tripPrep.items)}
        />
      }
    />
  );
}
