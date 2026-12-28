import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import JapanTravelBudgetIntl, {
  B,
  FX_URL,
  ISO,
  JRPASS_URL,
  JR_CENTRAL_URL,
  KYOTO_KOTSU_URL,
  L,
  LT,
  OSAKA_METRO_URL,
  SAPPORO_TAX_URL,
  SMARTEX_URL,
  TOKYO_METRO_URL,
  TOKYO_TAX_URL,
  dataPrepItems,
  dl,
  fareAsOf,
  sightseeingPrepItems,
  stayAreaItems,
  topPrepItems,
  transportPrepItems,
  type JapanTravelBudgetCopy,
} from "../../../../components/JapanTravelBudgetIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { PRICES } from "../../../../lib/attraction-prices";
import { localizePrice } from "../../../../lib/attraction-prices-l10n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/japan-travel-budget (task jtk-20261228-TR01). The same
 * sections, tables, figures and check dates as the English page; the figures come from B in
 * components/JapanTravelBudgetIntl.tsx. Chinese paragraphs stay on one JSX line.
 *
 * Title: "去日本旅游要多少钱" with "日本旅游预算" and "每天费用" (japantripcost zh, JAL 简体), checked
 * 27 Dec 2026. The cash question stays with how-much-yen-to-bring-japan.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/japan-travel-budget";
const d = (iso: string) => dl(iso, LOCALE);
const OWN = d(ISO.own);
const PASS = d(ISO.pass);
const FX_DATE = d(ISO.fx);
const FARE_AS_OF = fareAsOf(LOCALE);
const EN = "（英文）";
const osakaPass = localizePrice(PRICES.osakaAmazingPass, LOCALE);
const tocho = localizePrice(PRICES.tochoDeck, LOCALE);
const tokyoTower = localizePrice(PRICES.tokyoTower, LOCALE);
const skytree = localizePrice(PRICES.tokyoSkytree, LOCALE);
const shibuya = localizePrice(PRICES.shibuyaSky, LOCALE);
const planets = localizePrice(PRICES.teamlabPlanets, LOCALE);
const todaiji = localizePrice(PRICES.todaiji, LOCALE);
const ESIM_WEEK = B.esimWeek.replace(/^(\S+) \((.+), (.+) \/ (\d+) days\)$/, "$1（$2，$3／$4 天）");

const TITLE = "去日本旅游要多少钱？2026 日本旅游预算与每天费用";
const H1 = "去日本旅游要多少钱？2026 日本旅游预算、每天费用与交通费";
const DESC = `去日本旅游要多少钱？日本旅游预算含住宿每人每天费用：省钱型约 ${B.allinSave} 以内，标准型 ${B.allinMidLow}–${B.allinMidHigh}，舒适型约 ${B.allinTreat} 起，交通费、餐费和住宿税都按官方价格计算。`;

const faq = [
  {
    q: "去日本旅游每天要多少钱？",
    a: `标准型每人每天约 ${B.allinMidLow}–${B.allinMidHigh}（${B.usdMidLow}–${B.usdMidHigh}），包括住宿、餐费、市内交通和一个收费景点。省钱型住 ¥10,000 以下的房间、在连锁店吃饭，最多约 ${B.allinSave}（${B.usdSave}）；舒适型住 ¥15,000 以上的房间、吃一顿酒店餐厅套餐，约 ${B.allinTreat}（${B.usdTreat}）起。房价按东京住宿税各档的下限计算，长途列车和机票另计。美元按美联储 ${FX_DATE} 的汇率 ¥${B.fx} = US$1 换算。`,
  },
  {
    q: "日本旅游每天的交通费要预算多少？",
    a: `在同一个城市内为 ¥356–¥1,100：在东京用 IC 卡坐 2～3 次 ¥178 的地铁，或者买一张一日票。一日票分别为东京地铁 24 小时票 ¥700、大阪 Enjoy Eco Card 工作日 ¥820、札幌地铁工作日一日票 ¥830、京都地铁和公交一日票 ¥1,100。坐新干线的日子，希望号（Nozomi）指定席东京–京都另加 ¥13,970，东京–广岛另加 ¥19,560。票价于 2026 年 10 月 28 日至 11 月 16 日在各运营公司确认。`,
  },
  {
    q: "2026 年去日本旅游贵吗？",
    a: `日常开销并不高：东京地铁一次 ¥178，连锁店拉面 ¥420，吉野家牛肉饭 ¥498，东京都厅观景台免费。贵的是住宿和长途铁路：去京都的新干线 ¥13,970，JR Pass 7 日券在 2026 年 10 月涨价后为网上购买 ¥50,000、旅行社购买 ¥53,000。按 ¥${B.fx} = US$1（${FX_DATE}）换算，标准型一天 ${B.allinMidLow}–${B.allinMidHigh} 为 ${B.usdMidLow}–${B.usdMidHigh}。`,
  },
  {
    q: "去日本旅游怎么省钱？",
    a: `东京的住宿费每人控制在 ¥10,000 以下，就不用交住宿税；需要指定时段的门票在网上买（涩谷SKY 网上 ${B.shibuyaAdult}，现场 ${B.shibuyaDoor}）；市内观光的日子用通票：¥2,000 的 Tokyo Subway Ticket 72 小时票，按每次 ¥178 计算，从第 12 次乘车起比单次买票便宜；在公布价格的连锁店吃饭；用实际行程对比 JR Pass，因为东京–京都–广岛–东京一圈的票价合计，比 7 日券网上价格 ¥50,000（旅行社 ¥53,000）还低；手机上网服务在出发前购买，不要在机场柜台买。`,
  },
  {
    q: "按我的预算，JR Pass 划算吗？",
    a: `只有城际铁路行程比黄金路线环游一圈更多时才划算。JR Pass 普通车厢 7 日券网上购买 ¥50,000，通过海外旅行社购买兑换券（Exchange Order）¥53,000，价格于 ${PASS} 按 JR 集团的价目表确认。对比之下，本页所列 JR Pass 适用列车的单独购票价格为东京–京都 ¥13,970、京都–广岛 ¥11,400、广岛–东京 ¥19,080，东京–京都–广岛–东京整圈合计 ¥44,450，比 JR Pass 便宜 ¥5,550。如果行程是东京加上一两段城市间移动，按区间单独购票更便宜；如果再加上金泽、东北或北海道，JR Pass 才开始划算。票价为本站数据截至 ${FARE_AS_OF} 的取整后的参考价格。`,
  },
];

const copy: JapanTravelBudgetCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本旅游预算" }],
  updatedPrefix: (label) => `更新：${label}`,
  heroSubtitle: <>本页列出的所有日元金额均来自公开价格（运营公司公布的票价、官方门票价格、地方政府的住宿税档次），或由这些价格计算得出，计算过程也一并列出。价格于 {OWN} 确认。</>,
  badges: ["仅采用官方公布的价格", `${OWN} 确认`],
  answer: [
    <>去日本旅游贵吗？日常开销并不高。<strong>去日本旅游每人每天的预算，省钱型最多约 {B.allinSave}（{B.usdSave}），标准型 {B.allinMidLow}–{B.allinMidHigh}（{B.usdMidLow}–{B.usdMidHigh}），舒适型约 {B.allinTreat}（{B.usdTreat}）起，包括住宿、三餐、市内交通和一个收费景点。</strong>省钱型指房费低于 ¥10,000 的住宿及连锁餐厅的餐食；舒适型指房费 ¥15,000 以上的住宿及一顿酒店餐厅套餐。长途列车单独计算：东京到京都的希望号（Nozomi）指定席单程 ¥13,970。美元按美联储 H.10 公布的 {FX_DATE} 汇率 ¥{B.fx} = US$1 换算。</>,
    <>以上总额均由可自行核实的公开价格相加得出：IC 卡坐地铁一次 ¥178，日高屋拉面 ¥420，吉野家牛肉饭 ¥498，东京塔主观景台 ¥1,500，网上预订涩谷SKY {B.sightMidHigh}。房价随日期变化，所以住宿费按东京都住宿税各档的下限计算：每人每晚 ¥10,000 以下免税，¥10,000–¥15,000 为 ¥100，以上为 ¥200。</>,
    <>将住宿费与其他每日开销相加，<strong>标准型 7 晚的总费用约为 {B.weekMidLow}–{B.weekMidHigh}</strong>；如果住宿费控制在免税档次内，约 {B.weekSave} 以内。以上不含国际机票和长途列车。长途列车不是每天的开销，要单独列一项：去京都的新干线 {B.tokyoKyoto}，JR Pass 7 日券 {B.pass7Online}，只有城际铁路行程比黄金路线环游一圈更多时才划算。如果只去东京，<Link href="/guides/money/tokyo-trip-cost" hrefLang="en">东京旅游费用指南{EN}</Link>按东京都的游客调查计算；如果是第一次去日本，<Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en">第一次去日本行程{EN}</Link>提供一条 9 天的旅游路线，可根据上述每日预算计算总费用。也可以参考官方公布的旅游消费数据：日本观光厅的访日外国人消费动向调查显示，2026 年 7～9 月（初步统计结果）每位游客的旅行支出为 <strong>¥234,000</strong>，总额 2 万 2,076 亿日元。{OWN}通过 mlit.go.jp 核实。如何使用银行卡和现金付款，以及如何通过 ATM 取现，请看<Link href="/guides/money" hrefLang="en" style={LT}>日本货币与支付指南{EN}</Link>；现金部分请看<Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={LT}>去日本旅游带多少日元</Link>；按银行账户所在国家分类推荐的银行卡，请参阅<Link href="/zh-cn/guides/money/best-travel-card-japan" style={LT}>日本旅游银行卡推荐</Link>。</>,
  ],
  perDay: {
    label: "每天全部费用",
    h2: "去日本旅游每天要多少钱？",
    intro: <>标准型含住宿每人每天 {B.allinMidLow}–{B.allinMidHigh}（{B.usdMidLow}–{B.usdMidHigh}）。表中列出了每一项的金额，你可以根据自己的旅行计划调整各项预算。</>,
    headers: ["类型", "住宿费（每人每晚）", "餐费", "市内交通", "一个景点", "每天合计", "美元换算"],
    rows: [
      ["标准型：多数第一次去日本的游客适用", "¥10,100–¥15,100（¥10,000–¥15,000 的房间 + 东京住宿税 ¥100）", B.foodMid, B.transportMid, B.sightMid, `${B.allinMidLow}–${B.allinMidHigh}`, `${B.usdMidLow}–${B.usdMidHigh}`],
      ["省钱型", "¥10,000 以下（东京住宿税免税档次）", B.foodSave, B.transportSave, "¥0", `最多约 ${B.allinSave}`, `最多约 ${B.usdSave}`],
      ["舒适型", "¥15,200 起（¥15,000 以上的房间 + 东京住宿税 ¥200）", B.foodTreat, B.transportTreat, B.sightTreat, `约 ${B.allinTreat} 起`, `约 ${B.usdTreat} 起`],
    ],
    note: <>最后确认：{d(ISO.lastChecked)}（汇率、东京地铁票价）。菜单价格、东京通票和东京住宿税档次于 {OWN} 确认；门票确认日期见下方观光表。按每人计算，不含机票和长途列车。餐费：省钱型为两个饭团、连锁店拉面和牛肉饭；标准型为饭团、拉面和八盘回转寿司；舒适型为一次帝国酒店 Nadaman（なだ万）套餐。资料来源：<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>、<a href={TOKYO_TAX_URL} target="_blank" rel="noopener noreferrer">tax.metro.tokyo.lg.jp</a>、<a href={FX_URL} target="_blank" rel="noopener noreferrer">Federal Reserve H.10</a>（US$1 = ¥{B.fx}，{FX_DATE}）。各项费用明细及计算依据见下方<a href="#per-category" style={{ color: "var(--red)", fontWeight: 600 }}>每天预算明细</a>。</>,
  },
  nextStep: {
    label: "下一步",
    h2: "出发前准备：手机上网及机场交通",
    intro: "出发前即可用本国货币支付的两项费用：手机上网和机场列车。",
    cards: [
      {
        kind: `eSIM：输入代码 ${SIMBYE_DISCOUNT_CODE} 享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `出发前安装好 eSIM，办理入境手续时，地图和交通 App 就能使用，也能顺利办理酒店入住。通过这个链接，所有套餐都会自动使用 ${SIMBYE_DISCOUNT_PERCENT}% 折扣码。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）网络，可以和门票、机场接送在 Klook 上一并购买并付款。",
        cta: "查看 Klook eSIM 套餐 →",
      },
      {
        kind: "成田机场 → 东京",
        title: "京成 Skyliner 车票",
        why: "从成田到日暮里和上野最快的列车；出发前购票，抵达后可直接前往站台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "关西机场 → 大阪／京都",
        title: "JR HARUKA 机场特快",
        why: "从关西机场直达天王寺、新大阪和京都，是可以在到达前先买好的车票。",
        cta: "查看 HARUKA 车票 →",
      },
    ],
    note: "以上链接指向 Klook 和 Simbye 的网站，两家会向我们支付佣金，你无需支付额外费用。价格及产品供应情况以各平台公布的信息为准，请在商品页面选择你的出行日期确认。",
  },
  quick: {
    label: "要点",
    stats: [
      ["省钱型，每天（不含住宿）", B.daySave],
      ["标准型，每天（不含住宿）", B.dayMid],
      ["7 晚，全部费用", `${B.weekMidLow}–${B.weekMidHigh}`],
    ],
    text: <><strong>决定旅行预算的两项主要费用是住宿费和长途铁路交通费。</strong>其他开销都比人们通常预想的低：地铁一次 ¥178，连锁店拉面 ¥420，东京最好的观景台之一完全免费。</>,
  },
  tokyoOnly: {
    label: "只去东京吗？",
    text: <>本页计算的是包含长途铁路的日本全境旅行。仅在东京旅游的费用另行计算：按东京都 2025 年外国游客消费调查，列出每天金额以及 3、5、7 天合计。</>,
    cta: `东京旅游费用：每天和 5 天合计${EN} →`,
  },
  city: {
    label: "各城市",
    h2: "东京、京都、大阪、北海道的每天预算有差别吗？",
    intro: <>每天只差几百日元，主要差别在于住宿税和一日票的价格。京都对所有住宿均征收住宿税，大阪 ¥5,000 以下的房间免税，札幌从 2026 年 4 月起 ¥20,000 以下的房间每晚加 ¥300。</>,
    headers: ["城市", "住宿税（每人每晚）", "单次乘车票价", "一日票", "与东京标准型每日预算相比", "资料来源"],
    rows: [
      ["东京（上表的基准）", "¥10,000 以下 ¥0；不满 ¥15,000 为 ¥100；¥15,000 以上 ¥200", "东京地铁 1–6 公里 IC ¥178／车票 ¥180", "东京地铁 24 小时票 ¥700；Tokyo Subway Ticket 24／48／72 小时 ¥1,000／¥1,500／¥2,000", `上表中的标准型每日预算：${B.allinMidLow}–${B.allinMidHigh}。`, `tax.metro.tokyo.lg.jp ${OWN}；tokyometro.jp ${d(ISO.tokyoMetro)}`],
      ["京都", "所有住宿均征收住宿税：不满 ¥6,000 为 ¥200；不满 ¥20,000 为 ¥400；不满 ¥50,000 为 ¥1,000", "市营公交车 ¥230（统一票价）；地铁 ¥220–¥360", "地铁和公交一日票 ¥1,100；地铁专用 ¥800", "¥10,000–¥15,000 的房间每晚多 ¥300（税额 ¥400，东京为 ¥100）；东京免税的 ¥10,000 以下房间，在京都多 ¥200–¥400。一日票比东京贵。", `city.kyoto.lg.jp ${OWN}（税）、${d(ISO.kyotoKotsu)}（票价）`],
      ["大阪", "¥5,000 以下 ¥0；不满 ¥15,000 为 ¥200；不满 ¥20,000 为 ¥400；¥20,000 以上 ¥500", "3–7 公里 ¥240，例如梅田–难波", "Enjoy Eco Card 工作日 ¥820、周末 ¥620", "¥10,000–¥15,000 的房间每晚多 ¥100（税额 ¥200，东京为 ¥100）。工作日一日票和东京差不多，周末票更便宜。", `pref.osaka.lg.jp ${OWN}；subway.osakametro.co.jp ${d(ISO.osakaMetro)}`],
      ["札幌（冬季北海道）", "不满 ¥20,000 为 ¥300；不满 ¥50,000 为 ¥400；¥50,000 以上 ¥1,000（自 2026 年 4 月 1 日起札幌市税和北海道税合计）", "地铁一个区间 ¥210", "工作日一日票 ¥830；周末 Donichika 票 ¥520", "与东京 ¥100 的住宿税档次相比，每晚多缴 ¥200 住宿税，另加新千岁–札幌单程 ¥1,230。滑雪季机场列车的普通车厢经常被滑雪装备包占满，指定席 u-seat 另加 ¥1,000。", `city.sapporo.jp ${d(ISO.sapporoTax)}（税）、${d(ISO.sapporoSubway)}（地铁）；jrhokkaido.co.jp ${d(ISO.jrHokkaido)}`],
    ],
    note: <>最后确认：{d(ISO.lastChecked)}（札幌和北海道住宿税、东京地铁）。官方页面：<a href={SAPPORO_TAX_URL} target="_blank" rel="noopener noreferrer">city.sapporo.jp</a>、<a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">Kyoto City Bus &amp; Subway</a>、<a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">Osaka Metro</a>、<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">Tokyo Metro</a>。京都较高的档位（¥4,000 和 ¥10,000）列在下方住宿表中。冬季前往北海道时，公共交通不便的日子请参阅<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={L}>北海道冬季行程指南</Link>；各一日票什么时候划算，请看<Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>京都地铁和公交一日票{EN}</Link>与<Link href="/zh-cn/guides/transport/osaka-metro-pass" style={L}>大阪地铁通票</Link>指南。</>,
  },
  transport: {
    label: "每天交通费",
    h2: "日本旅游每天的交通费要预算多少？",
    intro: <>市内观光当天的交通费为 ¥356–¥1,100：乘车 2～3 次，或者一张一日票。坐新干线的日子，希望号指定席另加 ¥13,970（东京–京都）到 ¥19,560（东京–广岛），所以长途铁路应该在预算中单独列一项，而不是算进每天的开销。东京到大阪最便宜的方式是<Link href="/zh-cn/guides/transport/tokyo-to-osaka-night-bus">东京到大阪夜行巴士</Link>，夜间巴士票价约 ¥3,000 起（WILLER TRAVEL 和西日本 JR 巴士，{d(ISO.nightBus)} 确认）。</>,
    headers: ["车票", "成人票价", "资料来源"],
    rows: [
      ["结论：坐地铁和公交的市内观光日", "¥356–¥1,100：乘车 2～3 次，或者一张一日票。坐新干线的日子另加 ¥13,970–¥19,560。", "根据下列各项费用计算"],
      ["东京地铁最短区间（1–6 公里）", "IC 卡 ¥178，车票 ¥180（儿童 ¥89／¥90）", `tokyometro.jp，${d(ISO.tokyoMetro)}`],
      ["东京：24 小时票", "东京地铁 24 小时票 ¥700；Tokyo Subway Ticket ¥1,000（东京地铁 + 都营，游客专用）", `tokyometro.jp，${OWN}`],
      ["大阪地铁梅田–难波（3–7 公里）", "¥240", `subway.osakametro.co.jp，${d(ISO.osakaMetro)}`],
      ["大阪：Enjoy Eco Card（一日票）", "工作日 ¥820，周末和节假日 ¥620", `subway.osakametro.co.jp，${d(ISO.osakaMetro)}`],
      ["京都：市营公交车／地铁", "公交统一票价 ¥230；地铁按距离 ¥220–¥360", `city.kyoto.lg.jp/kotsu，${d(ISO.kyotoKotsu)}`],
      ["京都：地铁和公交一日票", "¥1,100（地铁专用 ¥800）", `city.kyoto.lg.jp/kotsu，${d(ISO.kyotoKotsu)}`],
      ["札幌地铁：单程／一日票", "一个区间 ¥210；工作日一日票 ¥830；Donichika 票 ¥520", `city.sapporo.jp，${d(ISO.sapporoSubway)}`],
      ["新干线东京–京都，希望号指定席", "¥13,970（自由席 ¥13,320）", `smart-ex.jp 的 smartEX 价目表，${d(ISO.smartex)}`],
      ["新干线东京–新大阪，希望号指定席", "车站窗口 ¥14,720", `JR 东海 2026 年 10 月 16 日公告，${d(ISO.jrCentral)} 确认`],
      ["新干线东京–广岛，希望号指定席", "¥19,560", `JR 西日本 Smart EX 页面，tickets.jr-odekake.net，${d(ISO.jrWest)}`],
      ["机场列车新千岁–札幌（快速 Airport）", "¥1,230", `jrhokkaido.co.jp，${d(ISO.jrHokkaido)}`],
      ["JAPAN RAIL PASS 普通车厢 7 日券", "网上购买 ¥50,000；兑换券（Exchange Order）¥53,000", `japanrailpass.net，${d(ISO.jrPass)}`],
    ],
    note: <>最后确认：{d(ISO.lastChecked)}（东京地铁、JR Pass）。官方页面：<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>、<a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">subway.osakametro.co.jp</a>、<a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">city.kyoto.lg.jp/kotsu</a>、<a href={SMARTEX_URL} target="_blank" rel="noopener noreferrer">smart-ex.jp</a>、<a href={JR_CENTRAL_URL} target="_blank" rel="noopener noreferrer">JR Central</a>、<a href={JRPASS_URL} target="_blank" rel="noopener noreferrer">japanrailpass.net</a>。根据 JR 东海和 JR 西日本 2026 年 10 月 16 日的公告，自 2027 年 7 月 1 日起购买的希望号车票将上调票价。各城市更多票价见<Link href="/guides/transport" hrefLang="en" style={L}>日本交通指南{EN}</Link>，完整新干线票价表见<Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={L}>新干线指南{EN}</Link>。</>,
  },
  trip: {
    label: "整趟旅行",
    h2: "去日本旅游一趟总共需要多少钱？",
    intro: <>按下一张表的公开价格，标准型 3 晚不含住宿为 {B.mid3}，7 晚为 {B.mid7}。住宿费另外加上，根据所选住宿对应的东京住宿税档次计算；这是日本旅游预算中唯一无法提前准确报价的部分。</>,
    headers: ["旅行天数", "省钱型", "标准型", "舒适型", "住宿费（按东京住宿税档次另加）"],
    rows: B.trips.map((t) => [`${t.n} 天／${t.n} 晚`, t.save, t.mid, t.treat, `免税档次：${t.free} 以下；¥100 档：${t.midBand}；¥200 档：${t.top} 起`]),
    note: <>按每人计算，每天按住宿一晚计算，不含国际机票和长途列车。三种预算类型的费用均根据下方明细表计算得出；住宿费栏目是东京住宿税各档的下限加上税额。所有数字都是 {OWN} 确认的公开价格，或本站标有日期的价格记录，来源列在各表中。如需参考与 10 天预算对应的具体旅游路线（东京、京都、大阪共 9 晚，含长途列车票价），请看<Link href="/guides/attractions/japan-10-day-itinerary" hrefLang="en">日本 10 天行程{EN}</Link>。</>,
  },
  perCategory: {
    label: "每天预算明细",
    h2: "去日本旅游每天的预算怎么分配？",
    intro: <>不含住宿，省钱型 {B.daySave}，标准型 {B.dayMid}。下表列出各项开销的明细，表格中列有各项费用的计算依据，你可以换成自己的计划。</>,
    headers: ["", "省钱型", "标准型", "舒适型"],
    rows: [
      ["餐费，三餐", `sej.co.jp、hidakaya.hiday.co.jp、yoshinoya.com、stores.kourakuen.co.jp、kurasushi.co.jp、imperialhotel.co.jp，均于 ${OWN} 确认`, `${B.foodSave}：两个饭团（每个 ¥145.80–¥196.56）、日高屋 ¥420 拉面、吉野家 ¥498 牛肉饭`, `${B.foodMid}：饭团 ¥393、幸乐苑 ¥490 拉面、藏寿司八盘（每盘 ¥110–¥145）`, `${B.foodTreat}：同样的早餐，加上一次帝国酒店 Nadaman 套餐：午餐 ¥9,000，晚餐 ¥28,000`],
      ["市内交通（东京）", `tokyometro.jp，${OWN} 确认`, `${B.transportSave}：按 IC 最低票价 ¥178 坐 2～3 次`, `${B.transportMid}：¥2,000 的 Tokyo Subway Ticket 分摊到 72 小时，或 ¥700 的东京地铁 24 小时票`, `${B.transportTreat}：东京组合票（Tokyo Combination Ticket），另含 23 区内的 JR、公交车和有轨电车`],
      ["一个收费景点", `经本站门票价格表确认的官方网站：metro.tokyo.lg.jp ${d(ISO.tocho)}、tokyotower.co.jp ${d(ISO.tokyoTower)}、Shibuya Sky ${d(ISO.shibuyaSky)}、teamLab Planets ${d(ISO.teamlabPlanets)}`, "¥0：东京都厅观景台免费，也不需要任何门票", `${B.sightMid}：东京塔主观景台 ¥1,500，或 15:00 前入场、网上预订的涩谷SKY ${B.sightMidHigh}`, `${B.sightTreat}：teamLab Planets TOKYO，按日期 ¥3,800 起`],
      ["手机上网", `本站每日核实 eSIM 价格，最近核实日期为 ${d(ISO.esim)}`, `每天 ${B.esimDay}：7 天的上网预算为 ${ESIM_WEEK}，出发前用你自己的货币购买`, `每天 ${B.esimDay}：同一套餐；这是唯一不随类型变化的项目`, `每天 ${B.esimDay}，如果到了才买，另加机场柜台的售价`],
      ["住宿费，每晚", `tax.metro.tokyo.lg.jp，${OWN} 确认。这里不列房价：具体房价以实时查询结果为准`, `${B.tokyoFreeBand} 以下：完全不征住宿税的东京档位`, "¥10,000–¥15,000：这一档东京每晚加 ¥100 住宿税", "¥15,000 以上：东京每晚加 ¥200"],
      ["每天合计，不含住宿", "上面各行合计，不含住宿费", B.daySave, B.dayMid, B.dayTreat],
      ["每天合计，含所在档次的住宿费", "上面各行加上东京住宿税各档下限的住宿费（含税）", `约 ${B.allinSave} 以内`, `约 ${B.allinMidLow}–${B.allinMidHigh}`, `约 ${B.allinTreat} 起`],
    ],
    totalRows: [5, 6],
    esimRow: 3,
    esimCta: "查看 Klook eSIM 价格 →",
    notes: [
      <>长途铁路特意没有放进这张表。东京至京都 {B.tokyoKyoto} 的新干线车费属于一次性支出，不是每天的开销；把它分摊到每一天，预算就会高估或低估，请看下方的通票计算。表中唯一的链接前往 Klook 的日本 eSIM 商品页；本页不列任何 Klook 价格，因为 Klook 的价格随日期变化。</>,
      <>旅游保险费也是不计入每日预算的一次性支出。是否必须购买、需要保障什么，请看<Link href="/zh-cn/guides/money/japan-travel-insurance">去日本旅游需要买旅游保险吗</Link>；按旅行天数和年龄的保费以及怎么选，请看<Link href="/zh-cn/guides/money/best-travel-insurance-japan">日本旅游保险推荐</Link>。作为预算项目，<Link href="/zh-cn/guides/money/japan-travel-insurance">日本旅游保险</Link> SafetyWing Essential 为 10～39 岁游客提供的两周报价为 US$31.36（{d(ISO.insurance)}）。</>,
    ],
  },
  things: {
    label: "物价速查",
    h2: "日本物价大概多少？",
    intro: <>简单来说：地铁一次 ¥178，拉面 ¥420，牛肉饭 ¥498，便利店饭团 ¥145.80 起，观景台 ¥1,500–{B.sightMidHigh}，去京都的新干线 {B.tokyoKyoto}。下面每一行都注明了价格出自哪个网站以及确认日期。</>,
    headers: ["项目", "价格", "资料来源"],
    rows: [
      ["东京地铁最短区间（1–6 公里）", `纸质车票 ¥180，IC 卡 ${B.metroIc}（儿童 ¥90／¥89）`, `tokyometro.jp，${OWN}`],
      ["东京地铁 24 小时票", B.metro24h, `tokyometro.jp，${OWN}`],
      ["东京地铁 + 都营地铁一日票", `${B.metroToei1Day}（儿童 ¥550）`, `tokyometro.jp，${OWN}`],
      ["Tokyo Subway Ticket 24／48／72 小时（游客专用）", `${B.subway.replace(/ \/ /g, "／")}，儿童半价`, `tokyometro.jp，${OWN}`],
      ["东京组合票（东京地铁、都营、JR、公交车、有轨电车）", `${B.tokyoCombination}（儿童 ¥860）`, `tokyometro.jp，${OWN}`],
      ["便利店饭团（7-Eleven）", "根据馅料不同，含税价格为 ¥145.80–¥378", `sej.co.jp，${OWN}`],
      ["连锁店拉面：日高屋拉面", `含税 ${B.hidakaya}`, `hidakaya.hiday.co.jp，${OWN}`],
      ["连锁店拉面：幸乐苑拉面", `含税 ${B.kourakuen}`, `stores.kourakuen.co.jp，${OWN}`],
      ["吉野家牛肉饭（标准份）", `堂食 ${B.gyudonIn}，打包 ${B.gyudonOut}，含税`, `yoshinoya.com，${OWN}`],
      ["回转寿司，藏寿司", "按门店定价档次，每盘 ¥110、¥115、¥125 或 ¥145 起", `kurasushi.co.jp，${OWN}`],
      ["酒店餐厅套餐（东京帝国酒店 Nadaman）", `午餐 ${B.nadamanLunch}，晚餐 ${B.nadamanDinner} 起，含服务费和税`, `imperialhotel.co.jp，${OWN}`],
      [`${tocho.name}观景台`, "免费，也不需要任何门票", `${tocho.localSource}，${d(ISO.tocho)}`],
      [`${tokyoTower.name}，${tokyoTower.ticket}`, `${tokyoTower.adult}（儿童 ${tokyoTower.child}）`, `${tokyoTower.localSource}，${d(ISO.tokyoTower)}`],
      [`${skytree.name}天望甲板（350 米）`, skytree.adult, `${skytree.localSource}，${d(ISO.tokyoSkytree)}`],
      [shibuya.name, `网上 ${shibuya.adult}，现场 ${shibuya.atDoor}`, `${shibuya.localSource}，${d(ISO.shibuyaSky)}`],
      [planets.name, `${planets.adult}（儿童 ${planets.child}）`, `${planets.localSource}，${d(ISO.teamlabPlanets)}`],
      [`${todaiji.name}${todaiji.ticket}`, `${todaiji.adult}（儿童 ${todaiji.child}）`, `${todaiji.localSource}，${d(ISO.todaiji)}`],
      ["新干线东京 → 京都，普通车厢指定席", "希望号 ¥13,970，光号或回声号 ¥13,650，自由席 ¥13,320", `smart-ex.jp 的 smartEX 价目表，${d(ISO.smartex)}`],
      ["成田特快（N'EX），成田机场 → 东京", `${B.naritaTokyo}（取整后的参考价格）`, `data/jr-fares.json，截至 ${FARE_AS_OF}`],
      ["东京住宿税（每人每晚）", "¥10,000 以下 ¥0；¥10,000 以上不满 ¥15,000 为 ¥100；¥15,000 以上 ¥200", `tax.metro.tokyo.lg.jp，${OWN}`],
    ],
    note: <>连锁店价格是各公司公布的全国菜单价格，可能会调整；两项铁路票价是本站数据的取整后的参考价格，因为 JR 东日本和 JR 东海都没有公布固定的长途票价表，而且 JR 东日本已于 2026 年 3 月 14 日调整票价。完整门票清单请看<Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={L}>日本景点门票价格</Link>表，按城市排列，<Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices#tokyo-ticket-prices" style={L}>东京</Link>、<Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices#osaka-ticket-prices" style={L}>大阪</Link>、<Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices#kyoto-ticket-prices" style={L}>京都</Link>分别列出是否出售当日门票。</>,
  },
  stay: {
    label: "住宿",
    h2: "住宿费：按住宿税档次做预算，而不是靠猜",
    intro: <>住宿费是日本旅游预算中最大的一项，其他旅游攻略大多采用估算的住宿费用。本页不这样做：东京的房价是实时搜索结果，随日期、区域和周次变化。固定的是三个地方政府规定的住宿税档次；这些档位是按游客实际支付的房价设定的，比估算出来的平均值更适合用来规划。</>,
    headers: ["城市", "免税", "其他征税档次", "资料来源"],
    rows: [
      ["东京", "¥10,000 以下", "¥10,000 以上不满 ¥15,000 为 ¥100；¥15,000 以上 ¥200。2027 年 4 月 1 日起改为按房价 3% 的固定税率征收，¥13,000 以下免税，民宿也纳入征税范围。", `tax.metro.tokyo.lg.jp，${OWN}`],
      ["京都市", "无：所有住宿均征收住宿税", "不满 ¥6,000 为 ¥200；不满 ¥20,000 为 ¥400；不满 ¥50,000 为 ¥1,000；不满 ¥100,000 为 ¥4,000；以上 ¥10,000。2026 年 3 月 1 日起实施，按住宿费（不含餐费和消费税）计算。", `city.kyoto.lg.jp，${OWN}`],
      ["大阪府", "¥5,000 以下", "不满 ¥15,000 为 ¥200；不满 ¥20,000 为 ¥400；¥20,000 以上 ¥500。2026 年 9 月 1 日起实施，之前的免税标准为 ¥7,000。", `pref.osaka.lg.jp，${OWN}`],
    ],
    after: <>可参考上表制定住宿预算。在东京，住宿费每晚控制在 ¥10,000 以下就完全不用交税，7 晚也在 ¥70,000 以下。京都没有免税选项，只需要决定哪个档位；住宿费达到 ¥20,000 时，住宿税由 ¥400 提高至 ¥1,000。大阪的免税标准是 ¥5,000，门槛较低，大多数游客的住宿都需缴纳 ¥200 以上的住宿税。各城市值得比较的区域，请看<Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en" style={L}>东京住宿区域指南{EN}</Link>。</>,
  },
  passes: {
    label: "交通",
    h2: "交通费：通票能省多少",
    intro: <>日本的市内交通便宜，长途交通不便宜，所以两者要放在预算的不同项目。东京地铁 1–6 公里纸质车票 ¥180，IC 卡 ¥178 起；去京都的新干线约 {B.tokyoKyoto}。值得算的是通票什么时候比单次买票便宜，是否划算可以直接根据票价计算得出。</>,
    headers: ["通票", "价格", "不用通票时的相同行程", "什么时候划算"],
    rows: [
      ["Tokyo Subway Ticket 72 小时", B.subway72, `按 IC 最低票价每次 ${B.metroIc} 计算，¥2,000 相当于略高于 11 次乘车的费用`, "从第 12 次乘车起比单次买票便宜；而且境外发行的非接触式支付银行卡无法通过东京地铁和都营的闸机。适用于东京地铁和都营，不能坐 JR，所以不包括山手线。"],
      ["东京地铁 24 小时票", B.metro24h, `每次 ${B.metroIc}，¥700 相当于略高于 3 次乘车的费用`, "从第 4 次乘车起划算，但只能坐东京地铁；中途换乘都营线要另外付费。"],
      ["东京地铁 + 都营一日票", B.metroToei1Day, `每次 ${B.metroIc}，¥1,100 相当于略高于 6 次乘车的费用`, "从第 7 次乘车起划算，也不用分辨哪条线属于哪家公司。"],
      ["东京组合票（Tokyo Combination Ticket）", B.tokyoCombination, "两家地铁公司、23 区内的 JR、都营公交车和都电荒川线分别买票", "四种之中唯一包含 JR 的通票，所以也是唯一能坐山手线的。"],
      [osakaPass.name, `1 日券 ${osakaPass.adult}，2 日券 ¥5,000`, "大阪地铁和市营公交车票价，加上各设施门票分别付费", osakaPass.bookingNote],
      ["JAPAN RAIL PASS 普通车厢 7 日券", `网上购买 ${B.pass7Online}，通过海外旅行社购买兑换券（Exchange Order）${B.pass7Agency}`, `东京–京都 ${B.tokyoKyoto}、京都–广岛 ${B.kyotoHiroshima}、广岛–东京 ${B.tokyoHiroshima}，合计 ${B.goldenLoop}`, `即使用 JR Pass 可乘坐的列车走完东京–京都–广岛–东京一圈，也只要 ${B.goldenLoop}，买 JR Pass 反而贵 ${B.passGap}。行程比这更密集时才划算，黄金路线本身并不划算。`],
    ],
    note: <>东京地铁和都营车票价格于 {OWN} 通过 tokyometro.jp 核实。大阪周游卡价格来自 {osakaPass.localSource}，{d(ISO.osakaPass)}。JAPAN RAIL PASS 价格来自 japanrailpass.net 上 JR 集团的价目表，{PASS} 确认；新干线票价为本站数据截至 {FARE_AS_OF} 的取整后的参考价格。你自己的路线可以用<Link href="/zh-cn/guides/transport/jr-pass-guide" style={L}>JR Pass 指南</Link>和其中的计算器试算，市内通票的细节请看<Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={L}>Tokyo Subway Ticket 指南</Link>。</>,
  },
  food: {
    label: "餐费",
    h2: "餐费：日本旅游预算中最便宜的一项",
    intro: <>日本的连锁店会公布全国价格，所以餐费是日本旅游预算中唯一可以用实际数字、而不是估算来编制的部分。按下面的价格一天三餐，最低为 {B.foodSave}，标准型餐费为 {B.foodMid}。上限取决于其中一餐，而不是三餐都贵。</>,
    headers: ["餐饮品牌", "餐品", "公布价格", "资料来源"],
    rows: [
      ["7-Eleven", "饭团，按馅料", "含税 ¥145.80–¥378", `sej.co.jp，${OWN}`],
      ["日高屋", "拉面（基本款）", `含税 ${B.hidakaya}`, `hidakaya.hiday.co.jp，${OWN}`],
      ["幸乐苑", "拉面", `含税 ${B.kourakuen}`, `stores.kourakuen.co.jp，${OWN}`],
      ["吉野家", "牛肉饭（标准份）", `堂食 ${B.gyudonIn}／打包 ${B.gyudonOut}`, `yoshinoya.com，${OWN}`],
      ["藏寿司", "回转寿司，每盘", "按门店定价档次 ¥110／¥115／¥125／¥145 起", `kurasushi.co.jp，${OWN}`],
      ["东京帝国酒店 Nadaman", "日式套餐，含服务费和税", `午餐 ${B.nadamanLunch}；晚餐 ${B.nadamanDinner} 起`, `imperialhotel.co.jp，${OWN}`],
    ],
    after: <>“在日本吃饭贵不贵”？从这张价格表中就能看出答案。最便宜和最贵的一碗拉面只差约 ¥70；连锁店晚餐和一次酒店套餐却差将近 ¥28,000。在日本吃得好花不了多少钱，真正花钱的是高档餐厅的正餐。所以整趟旅行预留一两次正式餐食的预算，其余就在公布价格的店里吃。</>,
  },
  sights: {
    label: "观光",
    h2: "观光费：现场购票产生的额外费用",
    intro: <>收费景点在预算中的比重比多数人想的小：东京性价比最高的观景台免费，收费的在 ¥1,500 到 ¥3,800 之间。真正增加开销的是没有提前购票、直接到现场买票：下面五处有三处提前预订更便宜，或者只能提前预订。</>,
    headers: ["设施", "成人", "现场购票", "预订", "资料来源"],
    samePrice: "同价",
    booking: { Required: "必须提前购票", Advised: "建议提前购票", "Not needed": "不需要" },
    after: <>免费的选择值得再说一次：位于新宿的东京都厅 45 层观景台{tocho.adult}，不需要任何门票，高 202 米。如果整趟旅行只需参观一个收费观景台，预算最多可以省下 {B.sightMidHigh}。怎么选请看<Link href="/zh-cn/guides/attractions/tokyo-observation-decks" style={L}>东京展望台指南</Link>。</>,
  },
  data: {
    label: "手机上网",
    h2: "手机上网：提前购买最省钱",
    para: <>根据每日核实的价格，5GB 一周的上网套餐为 {ESIM_WEEK}，每天约 {B.esimDay}，是整份预算中最小的一项。但它也是最容易买贵的一项，因为另一个选择是长途飞行后在到达大厅的柜台，以日元购买相同的上网服务。套餐比较请看<Link href="/zh-cn/guides/esim/best-esim-japan" style={L}>日本 eSIM 推荐</Link>或<Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={L}>最便宜的日本 eSIM{EN}</Link>。价格最后确认：{d(ISO.esim)}。</>,
    bookingLead: "预算确定了？抵达日本前先准备好上网服务。",
  },
  week: {
    label: "一周",
    h2: "去日本旅游一周要花多少钱？",
    paras: [
      <>东京 7 晚标准型全部费用约 <strong>{B.weekMidLow}–{B.weekMidHigh}</strong>；如果住东京免税档次的房间并在连锁店吃饭，约 <strong>{B.weekSave}</strong> 以内。两个数字都不含国际机票和长途列车。</>,
      <>铁路交通费只需计入实际乘坐区间的票价。东京–京都–大阪一周的行程，包含一段票价 {B.tokyoKyoto} 的新干线行程，再加一段返程或去机场的区间，远低于 JR Pass 7 日券的 {B.pass7Online}；JR Pass 适合一周内城际铁路出行更多的行程。如果你正在规划这样的一周，<Link href="/guides/attractions/tokyo-5-day-itinerary" hrefLang="en" style={L}>东京 5 天行程{EN}</Link>和<Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" hrefLang="en" style={L}>东京–京都–大阪 7 天行程{EN}</Link>列出了每天需要的预订，可结合这些预订项目计算旅行总费用。</>,
    ],
  },
  expensive: {
    label: "印象与实际价格",
    h2: "2026 年去日本旅游贵吗？",
    paras: [
      <>除了住宿和长途铁路，其他都不贵，本页的公开价格就是依据。地铁一次 ¥178，连锁店拉面 ¥420，牛肉饭 ¥498。东京最高的观景台之一免费，无需领取门票。任何地方都不需要给小费。</>,
      <>日本旅游中较贵的项目会迅速推高总开销：正式的酒店晚餐套餐 ¥28,000，7 日铁路通票 {B.pass7Online}，东京市中心住宿税最高档的房间每晚 ¥15,000 起，另加 ¥200 税。这就是本页舒适型预算的金额区间特别大的原因：类型之间的差距几乎全部来自住宿费和一餐饭。</>,
      <>也有不是任何人估算的数字：日本观光厅的访日外国人消费动向调查显示，2026 年 7～9 月每位游客的旅行支出为 ¥234,000，同比增长 6.1%，总额 2 万 2,076 亿日元。这是一整趟旅行（不限天数、不含机票）的金额，介于上表 10 天行程的标准型与舒适型预算之间。{OWN}通过 mlit.go.jp 核实。</>,
    ],
  },
  yen: {
    label: "现金",
    h2: "去日本要带多少日元？",
    paras: [
      <>所需现金比你想象的少，取现次数也更少。本页的费用可以清楚地分开：交通通票、门票、手机上网和酒店，都可以在出发前用自己的货币在网上购买；现金可用于连锁店、小餐馆、寺庙和自动售货机，也就是 {B.foodSaveLowToMidHigh} 的餐费再预留少量备用现金。按旅行类型的每天现金以及 3、7、14 天合计，请看<Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan" style={L}>去日本旅游带多少日元</Link>。</>,
      <>之所以建议减少取现次数、提高单次取现金额，是因为日本 ATM 的手续费按次收取：日本邮政银行公布每次含税 ¥220，Seven 银行没有公布金额。在哪里换钱、汇率如何，请看<Link href="/zh-cn/guides/money/currency-exchange-japan" style={L}>日本货币兑换指南</Link>；哪些 ATM 接受境外银行卡以及手续费，请看<Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南{EN}</Link>；哪些场所仍不支持银行卡支付，请看<Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>现金与银行卡对比{EN}</Link>。</>,
    ],
  },
  save: {
    label: "省钱方法",
    h2: "去日本旅游怎么省钱？",
    intro: <>六个省钱方法，每一个都有公开数字支撑：指定时段门票在网上买，用自己的行程对比 JR Pass，市内观光日用通票，选择房间的住宿税档次，在连锁店吃饭，出发前购买手机上网服务。</>,
    tips: [
      {
        title: "门票在网上买，不要在售票窗口买",
        desc: `这是唯一同时公布线上和现场价格的省钱方法。涩谷SKY 网上 ${B.shibuyaAdult}，现场 ${B.shibuyaDoor}；东京晴空塔当天柜台每张加收 ¥500 服务费；teamLab 无界现场购买每位成人贵 ¥200。数字来自各运营公司官网，确认日期见下表。`,
      },
      {
        title: "买铁路通票之前，先用自己的行程算一遍",
        desc: `JR Pass 普通车厢 7 日券网上 ${B.pass7Online}，通过海外旅行社购买兑换券（Exchange Order）${B.pass7Agency}，同一张票差 ¥3,000。再把实际要坐的区间加起来：用 JR Pass 可乘坐的列车走东京–京都–广岛–东京为 ${B.goldenLoop}，比 JR Pass 便宜。JR Pass 价格于 ${PASS} 通过 japanrailpass.net 核实。`,
      },
      {
        title: "市内观光的日子用一张通票，而不是单次买票",
        desc: `按 IC 最低票价 ¥178 计算，¥2,000 的 Tokyo Subway Ticket 72 小时票从第 12 次乘车起就比单次买票便宜，三天观光通常会乘车超过 11 次。大阪的算法不同：${B.osakaPassAdult} 的大阪周游卡是否划算主要取决于包含的设施门票，而不是乘车次数。`,
      },
      {
        title: "选房间的同时，也选住宿税档次",
        desc: "东京每晚 ¥10,000 以下完全不征住宿税，¥10,000–¥15,000 为 ¥100，以上为 ¥200；2027 年 4 月 1 日起改为 3% 的固定税率，¥13,000 以下免税。大阪 ¥5,000 以下免税。京都对所有住宿均征收住宿税，从 ¥200 起。两周的旅行，东京和京都的住宿税差额是一笔不小的开销。",
      },
      {
        title: "在公布价格的店里吃饭",
        desc: `日本的连锁店会在网上公布价格，所以本页可以引用：日高屋拉面 ¥420，吉野家牛肉饭 ¥498，7-Eleven 饭团 ¥145.80 起，藏寿司每盘 ¥110 起。按这些价格吃三餐，一天 ${B.foodSave}。均于 ${OWN} 确认。`,
      },
      {
        title: "手机上网在出发前买，不要在机场买",
        desc: `根据每日核实的价格，5GB 一周的上网套餐为 ${ESIM_WEEK}，每天约 ${B.esimDay}，在到达前用你自己的货币付清。机场到达大厅的柜台则以自行设定的日元价格销售相同的上网服务。`,
      },
    ],
  },
  hidden: {
    label: "注意",
    h2: "多数日本旅游预算漏掉的费用",
    headers: ["费用", "实际内容", "资料来源"],
    rows: [
      ["东京住宿税", "每人每晚 ¥10,000 以下不征税，¥10,000 以上不满 ¥15,000 为 ¥100，¥15,000 以上 ¥200。2027 年 4 月 1 日起改为按房价 3% 的固定税率征收，¥13,000 以下免税，民宿也纳入征税范围。", `tax.metro.tokyo.lg.jp，${OWN}`],
      ["京都市住宿税", "所有住宿均征收住宿税，没有免税档次：不满 ¥6,000 为 ¥200，¥6,000 以上不满 ¥20,000 为 ¥400，¥20,000 以上不满 ¥50,000 为 ¥1,000，¥50,000 以上不满 ¥100,000 为 ¥4,000，以上 ¥10,000。2026 年 3 月 1 日起实施，市政府把房价定义为住宿费（不含餐费和消费税）。", `city.kyoto.lg.jp，${OWN}`],
      ["大阪府住宿税", "每人每晚 ¥5,000 以下不征税，不满 ¥15,000 为 ¥200，不满 ¥20,000 为 ¥400，¥20,000 以上 ¥500。2026 年 9 月 1 日起实施；之前的免税标准为 ¥7,000。", `pref.osaka.lg.jp，${OWN}`],
      ["境外银行卡在 ATM 的手续费", "与你自己的发卡银行收取的费用分开计算。日本邮政银行说明，部分境外发行的卡每次可能收取含税 ¥220 的 ATM 使用手续费；Seven 银行没有公布金额，只说明因卡组织而异。所以少次、大额取现比多次小额便宜。", `jp-bank.japanpost.jp 和 sevenbank.co.jp，${d(ISO.atm)} 确认`],
      ["在现场买票而不是网上购票", "虽然不属于税费，但同样会增加旅行开销。涩谷SKY 柜台贵 ¥300，东京晴空塔当天柜台每张加收 ¥500 服务费，teamLab 无界现场购买每位成人贵 ¥200。", "各运营公司官网，确认日期见上方预订表"],
      ["小费", "日本没有给小费的习惯，餐厅、出租车和酒店都不需要。预算中没有这一项，这是日本实际旅行开销低于预期的少数原因之一。可能出现的是高档酒店的服务费和居酒屋的餐前小菜费（お通し，otoshi）。", `JNTO，${d(ISO.jnto)} 确认`],
    ],
    paras: [
      <>小费预算设为 0 即可。<Link href="/guides/money/tipping-in-japan" hrefLang="en" style={L}>日本小费指南{EN}</Link>根据 JNTO 官方页面，逐一说明餐厅服务费、居酒屋的“お通し”及日式旅馆的“心付け”。</>,
      <>任何预算都承担不了的，是没有保险的医疗费用：JNTO 说明没有旅游保险的游客可能需要支付全额，公布的两个案例分别为 750 万日元和 1,000 万日元。日本是否要求购买保险、保费多少，请看<Link href="/zh-cn/guides/money/japan-travel-insurance" style={L}>去日本旅游需要买旅游保险吗</Link>指南。</>,
    ],
  },
  wise: <>用 Wise 卡取现？<Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在 7-Eleven ATM 使用 Wise 卡{EN}</Link>指南说明了每月免费额度（250 英镑、欧元或美元）和 Seven 银行每次取现上限 ¥100,000。</>,
  faqHeading: "日本旅游预算常见问题",
  faq,
  related: [
    { href: "/guides/attractions/japan-5-day-itinerary", title: "日本 5 天行程：东京和京都（英文）" },
    { href: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本 9 天行程（英文）" },
    { href: "/zh-cn/guides/money/how-much-yen-to-bring-japan", title: "去日本旅游带多少日元" },
    { href: "/zh-cn/guides/money/best-travel-insurance-japan", title: "日本旅游保险推荐 2026：价格与保障比较" },
    { href: "/zh-cn/guides/money/currency-exchange-japan", title: "日元兑换哪里划算？日本机场兑换 vs ATM 取现 2026" },
    { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域对比（英文）" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京 5 天行程（英文）" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程：东京、京都、大阪（英文）" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
    { href: "/guides/money/cash-vs-card-japan", title: "在日本如何使用现金和银行卡（英文）" },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：境外银行卡与手续费（英文）" },
    { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅游保险推荐" },
    { href: "/guides/money", title: "日本货币与支付指南（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnJapanTravelBudgetPage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelBudgetIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      blocks={{
        top: (
          <KlookTripPrep
            label="到达前付款"
            heading="到达日本前就能付清的项目"
            intro="房间（Klook 酒店）、地铁通票和机场交通（交通通票）、手机上网（Klook eSIM），都可以在出发前用你自己的货币付清。Klook 的价格随日期变化，请打开各商品页查看你出行日期的金额。"
            headingLevel={3}
            items={topPrepItems(LOCALE, [
              {
                label: "东京站、丸之内周边酒店",
                ctaLabel: "在 Klook 查看酒店价格 →",
                why: "住宿费是预算中唯一随日期变化的项目，请先查询计划入住日期的房价。住在东京站周边，山手线和新干线就在酒店附近。",
              },
              {
                label: "Tokyo Subway Ticket（24／48／72 小时）",
                ctaLabel: "查看 Tokyo Subway Ticket →",
                why: "72 小时 ¥2,000，按使用 IC 卡每次乘车 ¥178 计算，从第 12 次乘车起就比逐次购票更划算；境外发行的非接触式支付银行卡也无法通过东京地铁和都营的闸机。",
              },
              {
                label: "成田特快（N'EX）往返车票",
                ctaLabel: "查看 N'EX 往返票 →",
                why: "如果抵达成田机场，机场列车是固定费用，可以在出发前付清，不用下飞机后在售票机前购买。",
              },
              {
                label: "羽田机场利木津巴士",
                ctaLabel: "查看羽田巴士 →",
                why: "如果抵达羽田机场，去东京站或新宿的利木津巴士票价固定，可直接前往酒店所在区域。",
              },
              {
                label: "Klook 日本 eSIM",
                ctaLabel: "在 Klook 查看 eSIM 套餐 →",
                why: "预算中金额最小、却最容易多花钱的一项：机场到达大厅的柜台以自行设定的日元价格销售上网套餐。",
              },
            ])}
          />
        ),
        stay: (
          <KlookStayAreas
            heading="住在哪里能节省其他旅行开销？"
            intro="住宿区域不只关系到房价，也关系到交通费：选对住宿车站，原本需要乘车的行程就能步行完成；选错了，每天早上多坐两趟车。以下是在省钱旅行中位置影响最大的区域。价格以 Klook 上对应出行日期的查询结果为准，所以本页不列出。"
            areas={stayAreaItems(LOCALE, [
              {
                area: "东京站、丸之内",
                why: "按交通费而不是房价来说最省的住宿区域：山手线和东海道、东北新干线都从这里出发，一日游不用先横穿市区。",
              },
              {
                area: "东京上野、浅草",
                why: "同样便于乘坐山手线，且房价通常最低的区域：上野是山手线车站，银座线通往浅草，从成田出发的京成 Skyliner 到这里比任何地方都快。",
              },
              {
                area: "京都站",
                why: "京都对所有住宿均征收住宿税，没有免税档次，因此住宿应优先考虑地点是否便利：方便观光的 100 路和 101 路公交车从站前广场出发，机场特快 HARUKA 也从同一车站的站台发车。",
              },
              {
                area: "京都乌丸御池、四条",
                why: "乌丸线和东西线两条地铁唯一的交汇点，住在这里，在京都观光一整天都无需乘坐公交车，而公交车正是京都唯一靠通票也解决不了的交通费。",
              },
              {
                area: "大阪梅田",
                why: "大阪每晚 ¥5,000 以下的房间免住宿税，梅田是 JR 线路的交通枢纽：京都线、神户线、大阪环状线，新大阪则是御堂筋线两站。",
              },
              {
                area: "大阪难波",
                why: "道顿堀和黑门市场步行可到，晚上完全不需要车费；去关西机场的南海电铁终点站就在下面。",
              },
            ])}
          />
        ),
        transport: (
          <KlookTripPrep
            label="提前购买交通票券"
            heading="出发前即可支付的交通费用"
            intro="三种通票，按本页讨论的顺序排列，而非按销售推广排序。请和上表的票价对比：只有按你的路线算下来更便宜时，通票才能省钱。"
            items={transportPrepItems(LOCALE, [
              {
                label: "JAPAN RAIL PASS（7、14 或 21 天）",
                ctaLabel: "在 Klook 查看 JR Pass 价格 →",
                why: "购买前先用自己的行程算一遍：JR 价目表上普通车厢 7 日券网上 ¥50,000，按本页的光号票价走东京–京都–广岛–东京合计 ¥44,450，所以只有行程比这更密集时，JR Pass 才能省钱。",
              },
              {
                label: "Tokyo Subway Ticket（24／48／72 小时）",
                ctaLabel: "查看 Tokyo Subway Ticket →",
                why: "东京预算中最便宜、可以提前确定的一项：72 小时 ¥2,000，按使用 IC 卡每次乘车 ¥178 计算，从第 12 次乘车起就比逐次购票更划算；境外发行的非接触式支付银行卡也无法通过东京地铁和都营的闸机。",
              },
              {
                label: "大阪周游卡（1 日／2 日）",
                ctaLabel: "查看大阪周游卡 →",
                why: "大阪的周游卡也可以用同样的方法计算，区别在于是否划算主要取决于景点门票，而不是乘车次数：包含 40 多处设施，所以观光的日子比只能坐地铁的通票划算。不包括日本环球影城和海游馆。",
              },
            ])}
          />
        ),
        sightseeing: (
          <KlookTripPrep
            label="一日游提前付款"
            heading="无法仅根据门票价格计算费用的一日游"
            intro="导游带队的一日游是唯一无法从门票价格推算的观光费用，因为巴士、导游服务和景点门票均包含在同一个套餐价格内，现场也没有对应的购买方式。以下是本站行程中经常安排的三个一日游。"
            items={sightseeingPrepItems(LOCALE, [
              {
                label: "东京出发富士山和箱根一日游",
                ctaLabel: "查看一日游 →",
                why: "从东京出发、整体预订比单独购买更便宜的一日游：富士山五合目和芦之湖要坐高速巴士、缆车和游船，如果不参加旅行团，就需要当天分别购票。",
              },
              {
                label: "京都和奈良一日游（清水寺、伏见稻荷、奈良公园）",
                ctaLabel: "查看京都–奈良一日游 →",
                why: "一天游览清水寺、伏见稻荷和奈良公园，从大阪或京都出发。可以和自己去的花费对比：东大寺门票 ¥800 加上车费。",
              },
              {
                label: "京都精华一日巴士游",
                ctaLabel: "查看京都巴士一日游 →",
                why: "解决京都公交车问题的方法：在导游陪同下，一天内游览金阁寺、伏见稻荷和岚山竹林，不用一路坐市营公交车、在各个景点之间查时刻表。",
              },
            ])}
          />
        ),
        data: (
          <KlookTripPrep
            label="手机上网提前付款"
            heading="到达前先买好手机上网服务"
            intro="只有一项，是本页佣金比例最高的商品，也是这里唯一没有核实价格的商品。Klook 的价格随日期变化，请打开商品页查看当前的套餐。"
            items={dataPrepItems(LOCALE, [
              {
                label: "Klook 日本 eSIM",
                ctaLabel: "在 Klook 查看 eSIM 套餐 →",
                why: "日本旅游预算中比游客预期便宜、却最容易在到达后买贵的一项：机场柜台以自行设定的日元价格销售上网套餐，eSIM 则可以在出发前用你自己的货币购买。",
              },
            ])}
          />
        ),
      }}
    />
  );
}
