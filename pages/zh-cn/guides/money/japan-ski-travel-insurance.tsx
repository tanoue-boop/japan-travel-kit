import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import SkiInsuranceIntl, { type SkiInsuranceCopy } from "../../../../components/SkiInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";
import { withKlookLocale } from "../../../../lib/klook-locale";
import {
  galaNaebaSkiDayTripTokyo,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  hakubaSkiSnowboardRental,
  karuizawaSkiSnowDayTour,
  nisekoHirafuLiftPassBusTour,
  nisekoSkiSnowboardRental,
  spicyHakubaSkiRental,
  teineAllInclusiveSkiDayTrip,
} from "../../../../lib/klook-links";

/**
 * Simplified Chinese edition (readers in Singapore and Malaysia) of /guides/money/japan-ski-travel-insurance.
 * The same sections, tables, figures, check dates, SafetyWing link and Klook products as the English page
 * (rewritten 13 Dec 2026, R05) and the Korean edition; the layout is components/SkiInsuranceIntl.tsx.
 *
 * Title keeps the exact phrase "日本滑雪 旅游保险". Insurance terms: 境外医疗, 紧急救援 / 紧急医疗转运,
 * 搜索与救援, 附加保障, 免赔额. Off-piste is 雪道外, backcountry 野雪区, on-piste 正规雪道内.
 * R06 (29 Dec 2026): three-sentence quick answer, snowboarding by-plan table, new "buy after departure" section
 * (table, steps, what to carry), FAQ 1/2 updated and the cost FAQ replaced by buying after arrival; Klook quick CTAs
 * and the "book on the same trip" block removed (its CTAs moved into next.ctas).
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/japan-ski-travel-insurance";

const R06 = dateLabel("2026-12-29", LOCALE);
const SW = dateLabel("2026-12-13", LOCALE);
const R02 = dateLabel("2026-12-06", LOCALE);
const R05 = dateLabel("2026-12-13", LOCALE);
const LAST = dateLabel("2026-11-28", LOCALE);
const R04 = dateLabel("2026-11-20", LOCALE);
const CHECKED = dateLabel("2026-10-25", LOCALE);
const CAA_URL = "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_074";
const JNTO_MEDICAL_URL = "https://www.jnto.go.jp/emergency/eng/mi_guide.html";

const L = { color: "var(--red)", fontWeight: 600 } as const;

// C01 23 Dec 2026 (first title change on this edition): GSC landed on "滑雪 保险" and "日本滑雪保險推薦", so the
// title, H1, og and JSON-LD lead with 日本滑雪保险推荐 (Simplified), then the answer readers search for — whether
// snowboarding and off-piste are covered — and the lowest published price. Figures are the page's own (insurer
// pages read 13 Dec 2026). The "更新于" line now shows only in the badges under the H1, not above it.
const TITLE = "日本滑雪保险推荐 2026：雪道外保不保，US$62.72 起";
const H1 = TITLE;
const DESC =
  "日本滑雪保险推荐：普通旅游险不一定保滑雪。比较 SafetyWing、World Nomads、Heymondo 对单板、雪道外和搜索救援的保障。";

const faq = [
  {
    q: "日本滑雪保险推荐哪一种？普通旅游保险保滑雪吗？",
    a: `适合日本滑雪的旅游保险，应写明有标示雪道上的双板与单板滑雪，并且紧急医疗转运保额至少 US$100,000；JNTO 公布的治疗加回国航班案例分别为 ¥7.5 million（750 万日元）和 ¥10 million（1,000 万日元）。SafetyWing Nomad Insurance Essential（4 周 US$62.72，10～39 岁）把正规雪道内的双板与单板滑雪列为基本保障，含终身限额 US$100,000 的紧急医疗转运，但不保雪道外、直升机滑雪和搜索与救援。雪场边界内的雪道外滑雪，World Nomads 面向美国居民的 Standard 计划有明确写出；野雪区（backcountry）闸门之外，则是 Explorer 计划。${R06}确认。`,
  },
  {
    q: "在日本玩单板滑雪受伤，旅游保险会赔吗？",
    a: `在有标示的雪道上，凡是写明单板滑雪的计划都会赔：SafetyWing Essential 和 World Nomads 把单板滑雪与双板滑雪按同样条件列入，须按项目要求佩戴头盔。在地形公园里滑，两家就不同了：SafetyWing 的单板跳跃和特技动作需要每 28 天 US$10 的 Adventure Sports Add-On（只限订阅制计划），World Nomads 则把地形公园放在 Explorer 计划。雪场边界内的雪道外，只有 World Nomads Standard 和 Explorer 写明；野雪区只有 Explorer 写明。Heymondo 境外旅行计划的页面没有写明单板滑雪。澳大利亚、新加坡和英国销售的许多保单，把它作为投保时选择的冬季运动附加保障来销售。${R06}确认。`,
  },
  {
    q: "在日本滑雪道外（off-piste）或野雪区，保险会保吗？",
    a: `只有部分计划会保。World Nomads 面向美国居民的 Standard 计划承保雪场边界内雪道外的双板与单板滑雪；野雪区（雪场边界外）以及直升机或雪地车接送，只有 Explorer 和 Epic 计划写明。SafetyWing 所有计划都不保雪道外，加购 US$10 的 Adventure Sports Add-On 后，雪道外和直升机滑雪仍在除外范围内。二世谷 Niseko 的野雪区只能经由雪场的闸门进入；从关闭的闸门或绳索下方出去，就违反了二世谷规则（Niseko Rules），在边界外获救最少要付 ¥100,000。保险公司资料${SW}确认，二世谷规则${LAST}确认。`,
  },
  {
    q: "北海道亲子滑雪，选哪种滑雪保险比较好？",
    a: `如果全家只在有标示的雪道上滑，选 SafetyWing Nomad Insurance Essential：每位成人可免费为 1 名出生 14 天至 9 岁的儿童投保（每组最多 2 名），所以 2 名成人加 2 名年幼子女只需付 2 名成人的保费，10～39 岁每人 4 周 US$62.72 起。它承保正规雪道内的双板与单板滑雪，但不保搜索与救援和雪道外，而且团体成员只能在投保时加入。如果有青少年子女会从野雪区闸门出去，World Nomads 面向美国居民的家庭计划可承保 1～2 名 69 岁或以下的成人和最多 7 名未满 25 岁的受抚养子女，野雪区则要选 Explorer 计划。保险公司资料${SW}确认。`,
  },
  {
    q: "已经到了日本，还能买滑雪保险吗？",
    a: `可以，本文比较的三家都可以，但保障不一定立即生效。SafetyWing 表示无论你是否已在境外，都可以随时投保，Essential 的保障在你离开本国后开始。World Nomads 面向美国居民的计划，在投保后第二天当地时间 12:01 a.m. 生效，所以请至少在第一天滑雪的前一天投保。Heymondo 要求勾选“Already abroad”，并从投保起有 72 小时的等待期。所有附加保障和每位家庭成员都请在投保时加入：SafetyWing 不能在已生效的保单上加入附加保障。${R06}确认。`,
  },
];

const copy: SkiInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本滑雪 旅游保险" }],
  eyebrow: "",
  heroSubtitle: (
    <>
      正规雪道内的滑雪，几乎所有保单都列为基本保障。但在二世谷 Niseko 或白马 Hakuba 只要穿过一道闸门，你就超出了所有普通保单的保障范围，并需承担雪场公示的 ¥100,000 救援费用。
    </>
  ),
  badges: [],
  notAdvice: (
    <>
      <strong>本文不是保险建议。</strong>本文是根据各保险公司在{CHECKED}自行公布的保单条款和保障说明页面整理的一般资讯。保障内容和价格会因年龄、居住国家、旅行时长和计划而不同，条款措辞也会变动。投保前请阅读你的报价所附的保单条款，有疑问的地方请以书面方式确认。本页部分链接为联盟链接，包括SafetyWing和 Klook 的链接，我们可能会获得少量佣金，但你支付的金额不变。<Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整声明（英文）→</Link>
    </>
  ),
  quick: {
    label: "快速结论",
    answer: (
      <>
<strong>日本滑雪保险推荐</strong>：应写明有标示雪道上的双板与单板滑雪，并且<strong>紧急医疗转运保额至少 US$100,000</strong>——JNTO 公布的治疗加回国航班案例为<strong>¥7.5 million（750 万日元）和 ¥10 million（1,000 万日元）</strong>。<strong>SafetyWing Nomad Insurance Essential</strong>（<strong>4 周 US$62.72</strong>，10～39 岁）把正规雪道内的双板与单板滑雪列为基本保障，离开本国后也可以投保，但不保雪道外、直升机滑雪和搜索与救援（{R06}确认）。雪场边界内的雪道外滑雪，<strong>World Nomads</strong>面向美国居民的 Standard 计划有明确写出，紧急救援保额为<strong>US$400,000</strong>；野雪区闸门之外只有其 Explorer 计划写明，而在二世谷野雪区获救，<strong>最少要付 ¥100,000</strong>。
      </>
    ),
    stats: [
      ["正规雪道内的双板与单板滑雪", "有保障，须佩戴头盔"],
      ["雪道外与野雪区", "取决于计划，而不是附加保障"],
      ["二世谷野雪区救援", "¥100,000 起，自行负担"],
      ["明确承保滑雪的最低价保单", "4 周 US$62.72"],
    ],
    swCta: "查看 SafetyWing 报价 →",
  },
  compare: {
    label: "保险公司比较",
    h2: "日本滑雪 旅游保险，哪一家比较好？",
    intro: (
      <>
        如果只在正规雪道内滑，SafetyWing Essential 是有公开价格（4 周 US$62.72）、并把双板与单板滑雪写明为基本保障的计划中最便宜的一个。雪场边界内的雪道外滑雪选 World Nomads Standard，野雪区闸门之外选 World Nomads Explorer。表中每一格都是保险公司自行公布的措辞或数字，页面上没有提到的项目，我们也照实写明。
      </>
    ),
    table: {
      headers: ["计划", "滑雪：基本保障还是附加保障", "雪道外、野雪区、直升机滑雪", "搜索与救援、紧急救援", "滑雪装备（自有、租借）", "缆车票", "年龄"],
      rows: [
        ["结论", "SafetyWing 和 World Nomads 为基本保障；Heymondo 的境外旅行计划页面没有写明滑雪。", "只有 World Nomads 写明：Standard 为雪场边界内，Explorer 包括野雪区。", "只有 Heymondo 写明搜索与救援限额；SafetyWing Essential 没有。", "只有 World Nomads 写明装备限额（US$1,000～3,000）。", "只有 World Nomads Explorer 和 Epic 写明缆车票退款。", "SafetyWing Essential 至 69 岁；Heymondo 在 29 天以内的旅行至 69 岁。"],
        ["SafetyWing Nomad Insurance Essential", "基本保障：双板与单板滑雪在承保活动清单内，须按项目要求佩戴头盔。跳跃和特技动作需要每 28 天 US$10 的 Adventure Sports Add-On（只限订阅制计划）。", "除外：“雪道外及／或违反当地滑雪学校或当地主管机构指引的情况不予承保”。加购附加保障后，雪道外和直升机滑雪仍然除外。", "不保搜索与救援，包括直升机救援。送往最近合适医院的紧急医疗转运，终身限额 US$100,000。", "没有单独的滑雪装备项目。托运行李遗失每个保险期间 US$3,000，每件 US$500。", "保障说明中没有列出。", "投保时出生 14 天至 69 岁。每位成人可免费为 1 名出生 14 天至 9 岁的儿童投保（每组 2 名）。"],
        ["SafetyWing Nomad Insurance Complete", "基本保障：运动项目不需附加保障即可承保；职业和高风险活动除外。", "常见问题中没有提到。在雪场以外进行冬季运动时的搜索与救援不予承保。", "在认可的滑雪场或类似冬季运动度假区的搜索与救援，包含在紧急救援保障内；常见问题中没有写明单独限额。", "行李遗失每件 US$500，终身 US$6,000；没有单独的滑雪装备项目。", "常见问题中没有列出。", "未满 64 岁可投保，须投保满 12 个月。"],
        ["World Nomads Standard（美国居民）", "基本保障：所有计划都承保双板滑雪（包括直升机滑雪和短板滑雪）与单板滑雪。", "雪场边界内的正规雪道内与雪道外；活动清单中也有“heli”。边界外的野雪区，以及前往野雪区的直升机或雪地车接送，不在此计划内。", "紧急救援最高 US$400,000，紧急医疗最高 US$125,000。", "背包、电子产品和装备最高 US$1,000。无人看管的装备和使用中的损坏不予承保。", "否：缆车票退款只限 Explorer 和 Epic。", "家庭计划：投保时 1～2 名 69 岁或以下的成人，最多 7 名未满 25 岁的受抚养子女。"],
        ["World Nomads Explorer（美国居民）", "在 Standard 之外，加上特技动作、自由式、跳跃、竞速和地形公园。", "野雪区、雪场边界外和高山滑雪登山，以及直升机和雪地车接送。", "紧急救援最高 US$500,000，紧急医疗最高 US$150,000（Epic：US$700,000／US$250,000）。", "最高 US$2,000（Epic：US$3,000）。", "是：雪场至少 50% 的雪道连续关闭至少 8 小时，可按行程中断（Trip Interruption）保障获得退款。", "与 Standard 相同；70 岁或以上的旅客须选另一款产品 Silver Nomads。"],
        ["Heymondo 境外旅行（单次）", "没有写明。基本清单中有滑雪场内的雪橇，Adventure sports 附加保障清单中没有高山滑降滑雪。", "计划页面没有提到，因此请当作未确认，而不是有保障。", "旅行中迷途时的搜索与救援最高 US$10,000；境外医疗最高 US$10,000,000。", "行李最高 US$2,500；没有单独的滑雪装备项目。", "计划页面没有列出。", "29 天以内的旅行至 69 岁；30 天或以上至 49 岁。"],
        ["Heymondo 年度计划（美国居民，与 Gallagher 合作）", "基本保障：高山滑降滑雪、越野滑雪和单板滑雪列在承保活动中。", "计划页面没有提到。", "在本人能力范围内的活动中，有组织的搜索与救援一次最高 US$5,000；境外医疗最高 US$100,000。", "行李被盗和损坏最高 US$2,000；没有单独的滑雪装备项目。", "计划页面没有列出。", "计划页面没有写明。"],
      ],
    },
    note: (
      <>
        最后确认：{R05}（World Nomads 家庭计划的年龄条件为{R02}）。来源：SafetyWing 常见问题（https://safetywing.com/nomad-insurance/faq）与保障说明（https://safetywing.com/nomad-insurance/policy）、World Nomads 双板与单板滑雪页面（https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance）与家庭计划页面（https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family）、Heymondo 境外旅行计划（https://heymondo.com/travel-insurance-international/）与美国年度计划（https://heymondo.com/usa/gallagher/annual-travel-insurance/）。World Nomads 的数字以美国居民为准。保障内容因居住国家和条款版本而异，请以你的报价所附的保单条款为准。
      </>
    ),
    swCta: "查看 SafetyWing 滑雪保险报价 →",
    sameDayHeading: "选好保险后，同一天要订的缆车票、滑雪装备租赁和交通",
    sameDayCards: [
      { kind: "缆车票＋滑雪装备租赁", label: "二世谷缆车票＋装备送到住处", ctaLabel: "查看二世谷缆车票＋滑雪装备租赁 →", why: "比罗夫 Hirafu 与花园 Hanazono 通用缆车票，加双板或单板滑雪装备；前一天给店家打电话，就会把装备送到你在二世谷的住处。" },
      { kind: "巴士＋缆车＋租赁", label: "白马八方尾根：东京往返巴士＋缆车票＋装备租赁", ctaLabel: "查看八方尾根套票 →", why: "东京往返巴士、八方尾根缆车票以及双板或单板滑雪装备，可一次性预订。" },
      { kind: "机场接送", label: "新千岁机场–二世谷接驳巴士", ctaLabel: "查看二世谷接驳 →", why: "新千岁机场与二世谷之间的直达巴士，可携带滑雪装备及每人 1 件行李。" },
      { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 Klook eSIM →", why: "缆车因强风停运、列车延误或集合地点变更等通知，都会在当天早上发送到手机上。" },
    ],
    sameDayFootnote: (
      <>
        各雪场的缆车票价格，请看<Link href="/zh-cn/guides/attractions/niseko-lift-ticket">二世谷</Link>、<Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en">留寿都 Rusutsu（英文）</Link>和<Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket">白马八方尾根</Link>的缆车票指南。
      </>
    ),
  },
  cover: {
    label: "保障清单",
    h2: "日本滑雪 旅游保险应该保障哪些项目？",
    intro: (
      <>
        保单应承保双板与单板滑雪时的治疗费用和紧急医疗转运，并写明对雪道外、直升机救援、滑雪装备和缆车票的规定。SafetyWing Essential 承保正规雪道内的治疗和转运，但不保雪道外和搜索与救援。缆车票退款和因天气关闭雪道，保障说明中都没有列出，因此无论选哪一家，都请先确认能否获得赔付。
      </>
    ),
    table: {
      headers: ["保障项目", "SafetyWing Essential", "SafetyWing Complete", "无论哪家保单都要问的问题"],
      rows: [
        ["结论", "承保正规雪道内双板与单板滑雪的治疗费用和紧急医疗转运。不保搜索与救援，也不保雪道外。", "增加在认可滑雪场的搜索与救援。这是 12 个月的计划，不是单次旅行计划。", "是否写明滑雪？雪道外的界线划在哪里？救援是否为单独的保障项目？"],
        ["在日本的治疗与紧急救援", "适用于有标示雪道上的双板与单板滑雪。送往最近合适医院的转运，终身限额 US$100,000。", "有保障，并在紧急救援保障内增加认可滑雪场的搜索与救援。", "是否有免现金（医院直接结算）服务？JNTO 指出诊所一般只收现金，没有保险可能要支付全额。"],
        ["正规雪道内的双板与单板滑雪", "有保障。两者都在承保活动清单内，须按项目要求佩戴头盔等安全装备。", "有保障。运动项目不需附加保障即可承保；职业和高风险活动除外。", "是基本保障，还是要付费的冬季运动附加保障？许多本国保单是附加保障（见下一个表）。"],
        ["单板公园：跳跃与特技动作", "只有加购每 28 天 US$10 的 Adventure Sports Add-On 才有保障，这项附加保障写明了双板与单板跳跃、滑雪飞行（ski-flying）和双板与单板特技动作。只限订阅制计划，固定日期计划不可加购。", "运动项目不需附加保障即可承保；职业和高风险活动除外。", "是否写明跳跃、铁杆和地形公园，还是只保“休闲”滑行？"],
        ["投保后再加滑雪保障", "不可以：已生效的保单不能加入或移除附加保障。须终止原保单，另买一份含附加保障的新保单。", "运动项目不需附加保障。", "冬季运动是否必须在报价时就选？好几家澳大利亚和英国保单是这样（见下一个表）。"],
        ["雪场边界内的雪道外", "除外：“雪道外不予承保”。US$10 的 Adventure Sports Add-On 仍把雪道外列在除外清单中。", "请查看保单条款。", "“雪道外”是指有标示的雪道以外，还是雪场边界以外？两者是不同的界线。"],
        ["野雪区（经由雪场闸门）", "除外：雪道外是指标示区域以外，或违反滑雪学校或主管机构指引的情况。", "请查看保单条款。在雪场以外进行冬季运动时的搜索与救援不予承保。", "是否必须有向导同行？雪场已关闭的闸门，是否算作“违反当地指引”？"],
        ["直升机救援、搜索与救援", "不予承保。除外条款写明了“包括直升机空中转运服务在内”的搜索与救援。送往医院的紧急医疗转运，终身最高 US$100,000。", "在认可的滑雪场或类似冬季运动度假区有保障。海上和在雪场以外进行冬季运动时不予承保。", "搜索与救援是否为独立的保障项目，并有别于紧急医疗转运的单独限额？"],
        ["双板、单板或租借装备遗失、被盗", "没有单独的滑雪装备项目。托运行李遗失每个保险期间 US$3,000，每件 US$500。", "请查看保单条款。", "是否有滑雪装备限额？租借装备和无人看管的装备是否也有保障？"],
        ["受伤后未使用的缆车票或滑雪课程", "保障说明中没有列出。请查看保单条款。", "请查看保单条款。", "是否列出未使用的缆车票、装备租借和课程按比例退款？"],
        ["因恶劣天气关闭雪道或缆车", "保障说明中没有列出。请查看保单条款。", "请查看保单条款。", "雪道关闭（雪量不足或天气）是否为列明的保障项目？从哪一天起适用？"],
      ],
    },
    note: (
      <>
        最后确认：{R02}。来源：SafetyWing Essential 保障说明（https://safetywing.com/nomad-insurance/policy）与常见问题（https://safetywing.com/nomad-insurance/faq）。保障内容因居住国家和条款版本而异，请以你的报价所附的保单条款为准。
      </>
    ),
    cta: "查看 SafetyWing 的滑雪保障 →",
  },
  injuries: {
    label: "受伤与费用",
    h2: "在日本雪场常见哪些受伤？费用多少？",
    intro: (
      <>
        根据日本消费者厅公布、引用全国滑雪安全对策协议会 2022/23 雪季报告的资料，日本雪场的受伤约 80% 是自己摔倒造成的。双板滑雪最常见的是腿部扭伤，单板滑雪最常见的是手臂或肩部骨折。大额费用是回国航班（JNTO 案例 ¥7.5～10 million，即 750 万～1,000 万日元）和正规雪道外的救援（二世谷 ¥100,000 起），这两项需要不同的保障项目。
      </>
    ),
    table: {
      headers: ["情况", "公开数字", "保险需要的保障"],
      rows: [
        ["结论", "每 10 起受伤中约有 8 起是自己摔倒；在 JNTO 的案例中，含回国航班的费用为 ¥7.5～10 million", "治疗费用加至少 US$100,000 的紧急医疗转运；如果离开有标示的雪道，还需要单独的救援保障。"],
        ["双板滑雪：自己摔倒", "自己摔倒造成的受伤中，扭伤占 58.1%，腿部占 74.0%", "膝部和腿部受伤属于治疗费用理赔。也请确认回国后的门诊和物理治疗是否有保障。"],
        ["单板滑雪：自己摔倒", "自己摔倒造成的受伤中，骨折占 45.8%，手臂和肩部占 69.8%", "手腕或锁骨骨折往往需要拍 X 光、打石膏和改航班。除治疗费用外，也请确认行程中断保障。"],
        ["摔倒时头部受伤", "单板滑雪 10.9%，双板滑雪 5.9%", "SafetyWing 不承保因未使用头盔等适当安全装备而产生的费用。租单板时请一起租头盔。"],
        ["住院治疗与回国航班（JNTO 案例）", "¥7.5 million（肋骨骨折，19 天）／¥10 million（心肌梗死，45 天）", "诊所一般只收现金；有免现金（医院直接结算）服务，就不必当场付款。"],
        ["二世谷边界外的救援", "最少 ¥100,000", "这不是医疗费用，需要写明搜索与救援的保障。SafetyWing Essential 不保搜索与救援。"],
        ["白马八方尾根的巡逻队救援", "每名救援人员每小时 ¥20,000，每辆雪地车每小时 ¥50,000", "依据八方尾根的使用条款；同样是救援费用，而不是治疗费用。"],
        ["县政府直升机救援（埼玉县山区）", "每 5 分钟 ¥8,000；过去平均救援时间约 1 小时（约 ¥96,000）", "长野县（白马、野泽温泉 Nozawa Onsen、志贺高原）目前不向个人收取消防和警察的救援费用；民间救援队另行收费。"],
      ],
    },
    note: (
      <>
        最后确认：{R05}（八方尾根使用条款与长野县的回复为{R04}）。来源：消费者厅 2023 年 12 月 26 日公告（引用全国滑雪安全对策协议会 2022/2023 雪季报告，{CAA_URL}）、JNTO（{JNTO_MEDICAL_URL}，案例来源为 Tokio Marine International Assistance）、https://www.niseko.ne.jp/en/niseko-rules/、八方尾根使用条款（happo-one.jp，2020 年 11 月 21 日施行）、https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html、https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html。百分比是参与雪场所报告的受伤中的比例，不是受伤的概率。
      </>
    ),
  },
  buyChecks: {
    label: "投保前确认",
    h2: "投保日本滑雪保险前，要确认什么？",
    intro: (
      <>
        付款前请先确认五项除外条件：雪道外、野雪区闸门、直升机滑雪、饮酒和头盔。在 SafetyWing，这五项都可能成为滑雪理赔被拒的理由：雪道外和直升机滑雪即使加购 US$10 的附加保障也仍然除外，而在饮酒状态下或未使用适当安全装备时受伤，基本计划也不予承保。
      </>
    ),
    table: {
      headers: ["确认项目", "在日本为什么重要", "SafetyWing Essential 的条款措辞"],
      rows: [
        ["结论", "写明双板或单板滑雪、定义雪道外、写明救援保障、附加保障在投保时选好、佩戴头盔、没有饮酒。", "正规雪道内的双板与单板滑雪为基本保障；雪道外、直升机滑雪和搜索与救援除外。"],
        ["滑雪是基本保障还是附加保障？", "澳大利亚、新加坡和英国的许多保单，把冬季运动作为投保时必须选择的选项来销售。", "基本保障：双板与单板滑雪在承保清单内。跳跃和特技动作需要每 28 天 US$10 的附加保障（只限订阅制计划）。"],
        ["雪道外从哪里开始算？", "日本树林间的粉雪路线，往往在雪场内，却在有标示的雪道以外。", "雪道外是“标示区域以外，或违反滑雪学校或主管机构指引的情况”，即使加购附加保障也仍然除外。"],
        ["野雪区闸门与关闭区域", "二世谷、白马和野泽温泉只允许经由闸门进入野雪区；从关闭的闸门出去或钻过绳索，都违反雪场规则。", "违反滑雪学校或当地主管机构指引的滑雪除外。"],
        ["直升机滑雪与雪地车滑雪", "在北海道和长野，以有向导带领的一日游形式销售。", "直升机滑雪即使加购附加保障也仍然除外。World Nomads 在 Explorer 计划中写明了直升机和雪地车接送。"],
        ["饮酒", "滑雪后的聚饮（après-ski）是二世谷或白马夜晚的一部分。", "因醉酒或受药物影响而导致的受伤除外。"],
        ["头盔与安全装备", "二世谷规则要求所有进入野雪区的人佩戴头盔并携带雪崩信标。", "须按活动要求佩戴“例如头盔”等安全装备；因未使用适当安全装备而产生的费用除外。"],
        ["是否写明搜索与救援保障", "二世谷对野雪区救援收取 ¥100,000 起，埼玉县的直升机救援每 5 分钟收取 ¥8,000。", "Essential：除外，包括直升机。Complete：在认可的滑雪场有保障，在雪场以外进行冬季运动时不予承保。"],
        ["你的居住国家", "同一品牌在不同国家销售不同的保单；上面 World Nomads 的滑雪数字以美国居民为准。", "全球销售同一份保单；请阅读你的报价所附的保障说明。"],
      ],
    },
    note: (
      <>
        最后确认：{R05}。来源：https://safetywing.com/nomad-insurance/policy、https://safetywing.com/nomad-insurance/faq、https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance、https://www.niseko.ne.jp/en/niseko-rules/、https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html。澳大利亚、新加坡、英国和美国的保单如何销售滑雪保障，请看下方按国家整理的表。
      </>
    ),
    cta: "查看 SafetyWing 的滑雪条款 →",
  },
  country: {
    label: "按国家",
    h2: "在本国买的旅游保险，能保日本滑雪吗？",
    intro: (
      <>
        没有附加保障的话，往往不能。下表中澳大利亚、新加坡和英国的保单，都把双板与单板滑雪作为投保时必须选择的单独冬季运动选项来销售，而且大多把雪道外限制在雪场边界内，或直接除外。
      </>
    ),
    table: {
      headers: ["国家", "保险公司与选项", "滑雪保障的销售方式", "雪道外"],
      rows: [
        ["结论", "澳大利亚、新加坡、英国：付费附加保障。美国：因计划而异。", "双板与单板滑雪通常是单独的冬季运动选项，须在投保时加入，而不是之后再加。", "通常除外，或只在雪场边界内有保障。"],
        ["澳大利亚", "Allianz Partners Australia — Snow Pack", "“普通保单不承保你参与雪上运动活动。”Snow Pack 是 Comprehensive、Multi Trip 和 Domestic 计划的选项，增加雪上运动装备、受伤后未使用的缆车票、租借和课程，以及因雪量不足导致缆车停运超过 24 小时的保障。", "除外：“涉及前往雪道外或野雪区”的活动。保障只限雪场边界内有标示且开放的雪坡。"],
        ["澳大利亚", "Fast Cover — Snow Sports Plus", "“你必须在报价时选择雪上运动”，否则“你将没有保障”。增加自有装备、受伤后预付的缆车票，以及整个雪场缆车停运超过 24 小时的保障。", "雪道外、野雪区、雪地车滑雪和直升机滑雪，只有在专业雪上运动教练陪同时才有保障。"],
        ["新加坡", "MSIG TravelEasy Flex — Adventurous Activities Cover", "冬季运动除非由可选的 Adventurous Activities Cover（第 33 条）承保，否则除外。包括双板与单板在内的运动装备是单独的保障项目，但使用期间除外。", "除外：双板与单板滑雪只有在不是雪道外、未压雪或无巡逻区域时才有保障。"],
        ["英国", "Post Office — Winter sports cover", "“冬季运动保障是双板与单板滑雪旅行的必备附加保障”，需额外付费，包括自有或租借装备、滑雪通票、雪道关闭和雪崩保障。", "“只要在雪场边界内且在认可的区域”就有保障。"],
        ["英国", "Staysure — Optional Winter Sports Cover", "可选，需另付保费，且只有在 Validation Certificate 上列明时才适用；Basic 年度计划不可加购。增加滑雪装备、滑雪套装、租借、雪道关闭和雪崩项目。", "只限雪场范围内；雪崩风险等级 3 或以上的区域除外。"],
        ["美国", "World Nomads（美国居民）", "Standard 计划包括双板与单板滑雪。缆车票退款和雪道关闭保障只限 Explorer 和 Epic 计划。", "Standard 为雪场边界内的正规雪道内与雪道外；Explorer 或以上包括野雪区和直升机或雪地车接送。"],
        ["美国", "Allianz Travel Insurance（美国）", "其滑雪页面列出的是除外条款，而不是附加保障；双板和单板只有在托运给运输公司期间才有保障，天气暖和导致积雪融化不予承保。", "除外：在有标示的雪道以外，或在直升机接送的区域进行双板或单板滑雪。"],
      ],
    },
    note: (
      <>
        最后确认：{R04}。来源：allianz.com.au/travel-insurance/ski-snow-cover.html、fastcover.com.au/travel-insurance-for-skiing-and-snowboarding 及其 Snow Sports PDS 页面、MSIG TravelEasy Flex 保单条款（msig.com.sg/sites/msig_sg/files/downloads/traveleasy_flex_policy.pdf）、postoffice.co.uk/travel-insurance/ski-winter-sports、Staysure Signature 保单条款（2026 年 7 月，cms-public.staysure.co.uk）、worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance、allianztravelinsurance.com/travel/planning/travel-insurance-for-ski-vacation.htm。保费按每次旅行报价，因此没有列出价格。措辞因计划和条款版本而异。
      </>
    ),
  },
  core: {
    label: "关键区别",
    h2: "旅游保险能保日本滑雪吗？",
    paras: [
      <>
        如果是在有标示的雪道上滑，有保障的情况比你想象的多，通常不需要另外购买升级。SafetyWing 的 Nomad Insurance 把<strong>双板滑雪</strong>和<strong>单板滑雪</strong>都列入承保活动清单，也包括溜冰、雪橇和海拔 4,500 m 以下的攀冰。World Nomads 销售的所有计划都包括双板与单板滑雪。因此要确认的不是“滑雪有没有保障”，而是<strong>哪一种滑雪有保障</strong>。
      </>,
      <>
        有三个容易忽略的条件，而且都写在保险公司自己的措辞里，不是评测者的意见。<strong>正规雪道内</strong>：SafetyWing 的清单写明双板与单板滑雪“在雪道外不予承保”。<strong>佩戴头盔</strong>：条款要求按项目要求佩戴头盔等适当安全装备，未使用适当安全装备的事故不予承保。<strong>遵守当地指引</strong>：承保清单不包括“违反当地滑雪学校或当地主管机构指引”的滑雪；在日本，这指的不是笼统的鲁莽行为，而是巡逻队和闸门制度。
      </>,
      <>
        第三个条件在实际中最重要，因为日本的雪场会公布规则，并每天开关闸门。在二世谷钻过绳索出去，并不是理赔人员可以酌情认定的模糊情形，而是留下违反雪场公开规则的记录，这条除外条款正是为这种情况而设。整趟旅行的保障，请看<Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={L}>日本旅游保险推荐指南</Link>；日本是否要求购买旅游保险，请看<Link href="/zh-cn/guides/money/japan-travel-insurance" style={L}>日本旅游保险投保要求</Link>。如果从东京当天往返，请看<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>东京到 GALA 汤泽怎么去</Link>；如果是玩雪而不是滑雪，请看<Link href="/zh-cn/guides/attractions/tokyo-snow-day-trip" style={L}>东京出发玩雪一日游</Link>指南。如果住在札幌，<Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip" style={L}>札幌滑雪一日游</Link>指南比较了手稻 Teine、喜乐乐 Kiroro 和留寿都。
      </>,
    ],
  },
  offPiste: {
    label: "除外条件",
    h2: "在日本滑雪道外或野雪区，保险会保吗？",
    paras: [
      <>
        雪场边界内的雪道外滑雪，World Nomads 面向美国居民的 Standard 计划有保障；雪场闸门外的野雪区，只有 Explorer 和 Epic 计划有保障。SafetyWing 所有计划都不保雪道外，加购附加保障也一样（两者都在{SW}确认）。雪场内的关闭区域也一样：越过关闭的绳索或闸门滑雪，属于“违反当地滑雪学校或当地主管机构指引”的滑雪，SafetyWing 不予承保。
      </>,
      <>
        与其区分“正规雪道内还是雪道外”，不如以<strong>雪场边界内还是边界外</strong>来判断更准确。这正是公布了滑雪相关措辞的两家保险公司实际划下的界线，而且两家的界线并不相同。
      </>,
      <>
        <strong>SafetyWing 所有计划都不保雪道外。</strong>承保清单写明双板与单板滑雪“在雪道外不予承保”；许多人以为可以解决这个问题的 Adventure Sports Add-On，其自身的除外清单中也明确保留了<strong>直升机滑雪</strong>和<strong>雪道外的双板与单板滑雪</strong>。US$10 增加的是自由式、跳跃、滑雪飞行和特技动作，并不包括绳索外的树林路线。
      </>,
      <>
        <strong>World Nomads 按计划区分。</strong>在其公布的活动清单中，包括 Standard 在内的所有计划都承保“雪场边界内的正规雪道内或雪道外”的双板与单板滑雪，而“野雪区／雪场边界外／高山滑雪登山”和“直升机／雪地车”接送，只有<strong>Explorer</strong>计划写明。因此，日本雪场周边的野雪（sidecountry），也就是经由闸门进入、吸引人专程飞往北海道的滑雪地形，并不是投保后再勾选的项目，而是投保时就要选好的计划。
      </>,
      <>
        <strong>Heymondo</strong>要看你在哪里投保。与 Gallagher 合作、面向美国居民的年度计划写明了高山滑降滑雪和单板滑雪，并承保一次有组织的搜索与救援，最高 US$5,000。境外旅行计划的页面，仅凭公开措辞无法判断：基本保障中有滑雪场内的雪橇，Adventure sports 附加保障清单中有漂流、溪降、水深 20 m 以内的潜水、8 m 以内的抱石和 5,000 m 以内的徒步，但两边都没有高山滑降滑雪。这不等于除外，我们在这里也没有写成除外，但如果是日本滑雪旅行，就属于付款前必须先取得确认的情况。两家保险的其他差别，整理在<Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>SafetyWing 与 Heymondo 比较（英文）</Link>。
      </>,
    ],
  },
  snowboard: {
    label: "单板滑雪者",
    h2: "旅游保险能保日本单板滑雪吗？",
    intro: (
      <>
        有保障：在有标示的雪道上，只要保单写明，单板滑雪与双板滑雪同样对待，SafetyWing Essential 在 10～39 岁为 4 周 US$62.72 起。各计划的差别在于单板滑雪者在日本实际会做的三件事：地形公园（跳台和铁杆）、雪场内树林间的粉雪，以及野雪区闸门。表中每一格都是保险公司自己的措辞，{R06}确认。
      </>
    ),
    table: {
      headers: ["计划", "有标示雪道上的单板滑雪", "公园：跳跃、特技动作、地形公园", "雪场边界内的雪道外", "野雪区闸门、直升机或雪地车"],
      rows: [
        ["结论", "下列计划中，凡是写明单板滑雪的都有保障。", "SafetyWing 只有加购 US$10 的附加保障才有；World Nomads 只限 Explorer。", "只有 World Nomads Standard 和 Explorer 写明，限雪场边界内。", "只有 World Nomads Explorer 写明野雪区，包括直升机或雪地车接送。"],
        ["SafetyWing Essential", "有保障：单板滑雪在承保活动清单内，须按项目要求佩戴头盔。", "基本计划不保。", "除外：“雪道外不予承保”；只承保经认证的正式路线。", "除外，而且包括直升机在内的搜索与救援也除外。"],
        ["SafetyWing Essential＋Adventure Sports Add-On", "有保障。", "写明双板与单板跳跃，以及双板与单板特技动作。每 28 天 US$10，只限订阅制计划。", "仍然除外：雪道外在这项附加保障自身的除外清单中。", "仍然除外，直升机滑雪也一样。"],
        ["World Nomads Standard（美国居民）", "有保障：“dry slope, heli, and on piste”。", "Standard 不保；地形公园、跳跃和自由式属于 Explorer 的活动。", "承保“雪场边界内的雪道外”。", "Standard 不保。"],
        ["World Nomads Explorer（美国居民）", "有保障。", "有保障：特技动作、自由式、跳跃，以及在雪场内的地形公园滑行。", "有保障。", "有保障：野雪区、雪场边界外，以及直升机或雪地车接送。"],
        ["Heymondo 境外旅行", "没有写明：基本清单只写了滑雪场内的雪橇。请以书面方式确认单板滑雪有保障。", "没有写明。", "计划页面没有提到。", "没有提到；旅行中迷途时的搜索与救援最高 US$10,000。"],
        ["Heymondo 年度计划（美国居民，与 Gallagher 合作）", "有保障：单板滑雪列在承保活动中。", "计划页面没有写明。", "计划页面没有提到。", "没有提到；在本人能力范围内的活动中，搜索与救援一次最高 US$5,000。"],
      ],
    },
    note: (
      <>
        最后确认：{R06}。来源：https://safetywing.com/nomad-insurance/faq 与 https://safetywing.com/nomad-insurance/policy、https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance、https://heymondo.com/travel-insurance-international/ 与 https://heymondo.com/usa/gallagher/annual-travel-insurance/。World Nomads 和 Heymondo 年度计划的数字以美国居民为准。
      </>
    ),
  },
  family: {
    label: "家庭",
    h2: "北海道亲子滑雪，选哪种旅游保险比较好？",
    para: (
      <>
        如果全家在二世谷、留寿都、手稻有标示的雪道上滑，推荐可免费为年幼子女投保的 SafetyWing Nomad Insurance Essential：每位成人可免费为 1 名出生 14 天至 9 岁的儿童投保，每组最多 2 名。所有成员在正规雪道内的双板与单板滑雪都有保障，但不保搜索与救援和雪道外。因此 2 名成人加 2 名未满 10 岁子女的家庭，只需付 2 名成人的保费，10～39 岁每人 4 周 US$62.72 起。如果有青少年子女会从二世谷或白马的野雪区闸门出去，World Nomads 面向美国居民的家庭计划（野雪区为 Explorer）可在一份计划内承保 1～2 名 69 岁或以下的成人和最多 7 名未满 25 岁的受抚养子女。{SW}确认。
      </>
    ),
    table: {
      headers: ["北海道亲子滑雪", "儿童", "有保障的滑雪", "救援"],
      rows: [
        ["结论", "SafetyWing Essential 免费附带未满 10 岁的儿童；World Nomads 的美国家庭计划最多可加入 7 名未满 25 岁的子女。", "两者都是正规雪道内；野雪区只有 World Nomads Explorer。", "SafetyWing Essential 不保搜索与救援；二世谷对野雪区救援收取 ¥100,000 起。"],
        ["SafetyWing Nomad Insurance Essential", "每位成人可免费为 1 名出生 14 天至 9 岁的儿童投保，每组最多 2 名；年龄更大的子女按其年龄的价格付费。所有人都请在投保时加入。", "有标示雪道上的双板与单板滑雪，须佩戴头盔；雪道外除外。", "不予承保；送往医院的紧急医疗转运终身最高 US$100,000。"],
        ["World Nomads 家庭计划（美国居民）", "投保时 1～2 名 69 岁或以下的成人，以及同行的最多 7 名未满 25 岁的受抚养子女。", "Standard：雪场边界内的正规雪道内与雪道外。Explorer：野雪区和地形公园。", "紧急救援最高 US$400,000（Standard）或 US$500,000（Explorer）。"],
        ["Heymondo 境外旅行", "计划页面没有写明儿童费率；29 天以内的旅行至 69 岁。", "计划页面没有写明滑雪；如果是滑雪旅行，投保前请以书面方式确认。", "旅行中迷途时的搜索与救援最高 US$10,000。"],
      ],
    },
    note: (
      <>
        最后确认：{R02}。来源：https://safetywing.com/nomad-insurance/faq、https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family、https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance、https://heymondo.com/travel-insurance-international/。
      </>
    ),
    h3: "北海道亲子滑雪：要确认的事项",
    listIntro: <>为子女和同行者付款前要确认的五件事：</>,
    list: [
      <>
        <strong>年龄。</strong>第三名子女或 10 岁以上的子女，须按其年龄段的正常价格付费。
      </>,
      <>
        <strong>一次全部投保。</strong>SafetyWing 说明团体成员只能在投保时加入，所以请把全家放在同一份保单里一次投保，不要之后再加入子女。
      </>,
      <>
        <strong>每个人都戴头盔。</strong>保单要求按项目要求佩戴头盔等安全装备。租滑雪装备时，请一起租儿童头盔。
      </>,
      <>
        <strong>如果家长住院。</strong>Essential 的旅行保障包括本人住院时子女回国的交通费。二世谷规则规定，小学生没有年长者陪同，不得进入野雪区。
      </>,
      <>
        <strong>最近的医院。</strong>JNTO 的医疗机构搜索可按北海道、语言（包括英语）、骨科或儿科等科室，以及 24 小时急诊来筛选。请在第一天滑雪前，把住宿雪场附近的搜索结果记下来。
      </>,
    ],
    plan: (
      <>
        行程规划请参考<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪行程</Link>、<Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日游</Link>和<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日行程</Link>指南。来源：SafetyWing 常见问题（https://safetywing.com/nomad-insurance/faq）、二世谷规则（https://www.niseko.ne.jp/en/niseko-rules/）、JNTO（{JNTO_MEDICAL_URL}）。最后确认：{LAST}。
      </>
    ),
    cta: "查看 SafetyWing 家庭旅游保险 →",
  },
  buy: {
    label: "如何投保",
    h2: "已经出发去日本，还能买滑雪保险吗？",
    intro: (
      <>
        可以——SafetyWing、World Nomads 和 Heymondo 都向已在境外的旅客销售，但生效时间不同：SafetyWing Essential 在你离开本国后开始，World Nomads 面向美国居民的计划在投保后第二天 12:01 a.m. 生效，Heymondo 则在 72 小时的等待期之后生效。{R06}确认。
      </>
    ),
    table: {
      headers: ["保险公司", "已在境外还能投保吗？", "保障何时开始", "之后不能更改的事项"],
      rows: [
        ["结论", "三家都向已离开本国的旅客销售。", "SafetyWing 在你离开本国时；World Nomads 在第二天；Heymondo 在投保 72 小时后。", "附加保障、家庭成员和计划等级，都请在投保时选好。"],
        ["SafetyWing Nomad Insurance", "可以：“无论你是否已在境外，都可以随时投保”（Essential 和 Complete）。", "Essential 的保障在你离开本国后才开始。", "已生效的保单不能加入或移除附加保障——须终止原保单，另买一份新保单。团体成员只能在投保时加入。"],
        ["World Nomads（美国居民）", "可以：可在网上“随时、在世界任何地方”投保，包括旅行开始后。", "投保后第二天当地时间 12:01 a.m.——所以请至少在第一天滑雪的前一天投保。", "滑雪页面没有写明；如果打算从野雪区闸门出去，请在投保时选 Explorer。"],
        ["Heymondo", "可以：在日期栏勾选“Already abroad”。", "从投保起有 72 小时的等待期，之后保障才生效。", "保单买下后不能更改旅行日期。"],
      ],
    },
    note: (
      <>
        最后确认：{R06}。来源：https://safetywing.com/nomad-insurance/faq、https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance、Heymondo 帮助中心 &quot;Extending your policy and other FAQs&quot;（helpdesk.heymondo.com）。在保单生效之前就已开始的状况属于既有病症，不予承保。
      </>
    ),
    stepsH3: "日本滑雪保险的投保步骤",
    steps: [
      <>
        <strong>先决定要在哪里滑。</strong>只在有标示的雪道、地形公园，还是野雪区闸门——上面的单板滑雪表列出了各自需要哪一种计划。
      </>,
      <>
        <strong>在第一天滑雪前投保。</strong>最简单是在搭飞机前投保；如果在日本投保，World Nomads 至少要提前一天，Heymondo 要提前三天。
      </>,
      <>
        <strong>所有项目都在投保时加入。</strong>家庭成员、Adventure Sports Add-On 或 Explorer 计划——SafetyWing 不能在已生效的保单上加入附加保障。
      </>,
      <>
        <strong>阅读你的报价所附的保障说明</strong>，确认雪道外的界线和搜索与救援保障。
      </>,
    ],
    carryH3: "上山要带的东西",
    carry: [
      <>
        <strong>保单号码和保险公司的救援热线号码</strong>，存在手机里，也写在纸上。
      </>,
      <>
        <strong>头盔。</strong>SafetyWing 要求按项目要求佩戴头盔等安全装备，未使用适当安全装备而受伤不予承保。
      </>,
      <>
        <strong>119 和 JNTO 的 Japan Visitor Hotline（050-3816-2787）</strong>，24 小时，提供英语、中文和韩语服务。
      </>,
      <>
        <strong>看诊用的现金。</strong>JNTO 指出多数诊所只收现金，除非你的保险公司安排免现金服务。
      </>,
      <>
        <strong>有移动数据的手机</strong>，用来接收缆车停运通知、使用雪场 App，以及在雪道上打电话给保险公司。
      </>,
    ],
  },
  medical: {
    label: "受伤时",
    h2: "在日本看病要多少钱？该打哪个电话？",
    intro: (
      <>
        叫救护车请拨 119。JNTO 举出的旅客案例（含手术、住院和回国航班）为 ¥7.5 million（750 万日元）和 ¥10 million（1,000 万日元）。诊所一般只收现金，没有旅游保险的旅客可能要支付全额。没有保险时生病会依次发生什么，以及日本是否要求购买旅游保险，整理在<Link href="/zh-cn/guides/money/japan-travel-insurance">去日本旅游需要买旅游保险吗</Link>。
      </>
    ),
    table: {
      headers: ["项目", "号码或数字", "JNTO 的说明"],
      rows: [
        ["结论", "叫救护车拨 119", "救护车与消防为 119，警察为 110；没有保险的旅客可能要支付全额医疗费。"],
        ["救护车与消防", "119", "有人病重或受重伤时。不能选择送往哪一家医院。"],
        ["警察", "110", "交通事故，以及抢劫或袭击等犯罪。"],
        ["Japan Visitor Hotline（JNTO）", "050-3816-2787，全年无休 24 小时", "英语、中文、韩语。处理生病等紧急情况，并介绍可用外语就诊的医疗机构。"],
        ["寻找可用英语的医院", "JNTO 医疗机构搜索", "可按都道府县（北海道、长野、新潟等）、语言、骨科等科室，以及 24 小时急诊筛选。可以的话请先打电话。"],
        ["支付医疗费", "多数诊所只收现金", "只有大型医院接受信用卡；有含免现金服务的旅游保险，就不必当场付款。"],
        ["案例：自行车相撞后肋骨骨折", "¥7.5 million", "手术、住院 19 天、主治医生，以及搭商务舱回美国的航班。"],
        ["案例：心肌梗死", "¥10 million", "手术、住院 45 天、主治医生，以及搭商务舱回新加坡的航班。"],
      ],
    },
    note: (
      <>
        最后确认：{LAST}。来源：JNTO &quot;For safe travels in Japan — Guide for when you are feeling ill&quot;（{JNTO_MEDICAL_URL}）。两个费用案例的来源标注为 Tokio Marine International Assistance。这是案例而不是价目表，实际费用因伤情和医院而异。
      </>
    ),
  },
  niseko: {
    label: "二世谷",
    h2: "在二世谷滑雪需要滑雪保险吗？",
    paras: [
      <>
        如果只在有标示的雪道上滑，写明滑雪的保单就能承保治疗费用。保障缺口会在二世谷显现出来：由各雪场自行制定的二世谷规则，对边界外的救援收取<strong>最少 ¥100,000</strong>，钻过绳索出去还可能被没收缆车票。SafetyWing Essential 不保包括直升机在内的搜索与救援，所以如果你会从野雪区闸门出去，就需要在活动清单中写明野雪区的计划。二世谷规则{LAST}确认，SafetyWing 措辞{SW}确认。
      </>,
      <>
        旺季最先售罄的是滑雪课程、交通和缆车票。四个区域和交通方式，请看<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪行程</Link>。长野也一样，请参考<Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">白马滑雪行程（英文）</Link>（山谷中的各雪场与从长野站出发的巴士）和<Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">野泽温泉滑雪（英文）</Link>（温泉村上方的一座山）指南；<Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en">日本滑雪行程（英文）</Link>则说明 7 天或 10 天的滑雪旅行在各地住几晚。
      </>,
    ],
  },
  resorts: {
    label: "雪场规则",
    h2: "二世谷、白马、野泽温泉和汤泽的雪道外规则是什么？",
    intro: (
      <>
        以下所有地区都只允许经由指定闸门进入野雪区，或完全不允许，并把钻过绳索出去视为违规。由于保单不承保“违反当地滑雪学校或当地主管机构指引”的滑雪，这些规则对保险也很重要。
      </>
    ),
    table: {
      headers: ["雪场", "闸门与边界外规则", "处罚", "救援费用"],
      rows: [
        ["结论", "只经由指定闸门离开标示区域，绝不钻过绳索。", "可能被没收或暂停缆车票，并被要求离开。", "在所有公布了规则的地区，边界外的救援费用都由你自行负担。"],
        ["二世谷联合 Niseko United（比罗夫、二世谷村、安努普利、花园）", "“进入野雪区时务必经由闸门，不要钻过边界绳索。”闸门关闭时禁止进入野雪区；小学生只可在年长者陪同下进入。", "可没收缆车票并拒绝再次售票。", "野雪区的搜索与救援收取“最少 ¥100,000”。"],
        ["白马山谷", "野雪区闸门只设在 ABLE 白马五龙、八方尾根、栂池、白马乘鞍和白马 Cortina；禁止从爷岳、鹿岛枪、佐野坂、白马 47 和岩岳进入。须提交登山申请表。", "暂停缆车票，并被要求离开雪场。", "出动民间救援队时，费用由获救者负担。八方尾根的使用条款规定，巡逻队救援每名救援人员每小时 ¥20,000，每辆雪地车每小时 ¥50,000。"],
        ["野泽温泉", "只可经由 Yamabiko 区域顶部的进入闸门前往野雪区；钻过绳索“严格禁止”。", "可能没收缆车票、被逐出雪场或拒绝入场。", "救援经由村协议会和警察进行，并“会产生救援费用”；没有公布金额。"],
        ["汤泽：GALA 汤泽", "没有野雪区闸门。禁止进入的区域因雪崩和迷途风险禁止滑雪；不要越过标杆或围网。", "现有页面没有写明。", "现有页面没有写明。"],
        ["汤泽：苗场 Naeba（王子）", "只可经由指定闸门离开管理区域，并须向巡逻队提交登山计划书。", "可能收回缆车票；进入禁止区域不予退款。", "所有搜索与救援费用由获救者负担；没有公布金额。"],
      ],
    },
    note: (
      <>
        最后确认：{R04}（二世谷规则于{LAST}再次确认）。来源：https://www.niseko.ne.jp/en/niseko-rules/、https://www.hakubavalley.com/en/safetytips_en/backcountry/、https://www.hakubavalley.com/info_en/5863/、八方尾根使用条款（happo-one.jp，2020 年 11 月 21 日施行）、https://en.nozawaski.com/the-mountain/moutain-info/to-all-back-country-skiers-and-snowborders/、https://gala.co.jp/winter/course/、https://www.princehotels.co.jp/ski/naeba/winter/coursemap/safety.html。
      </>
    ),
    after: (
      <>
        如果要规划雪场本身，请看<Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">白马滑雪行程（英文）</Link>、<Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">野泽温泉滑雪（英文）</Link>和<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">GALA 汤泽一日游</Link>指南。
      </>
    ),
  },
  rescue: {
    label: "日本的情况",
    h2: "在日本，山区救援费用由谁支付？",
    intro: (
      <>
        这是境外旅游保险比较中几乎不会提到的部分，也是在日本雪道外除外条款比你想象的更重要的原因。日本的救援并非处处免费，而且雪场自行公布了收费金额。
      </>
    ),
    table: {
      headers: ["项目", "公布的规则", "费用", "为什么重要"],
      rows: [
        ["二世谷野雪区闸门", "务必经由闸门；绝不钻过边界绳索；绝不进入禁止区域", "可没收缆车票，并可能被禁止使用雪场", "二世谷规则不是建议，而是各雪场自行公布的规则。第 1 条就是闸门；情况被判断为危险时闸门会关闭，关闭时出去是禁止的。"],
        ["二世谷野雪区救援", "边界外的救援费用由你支付", "最少 ¥100,000", "这是公布的最低金额，不是估算；而且正是普通保单的雪道外除外条款不会赔付的费用。"],
        ["野雪区的头盔与信标", "所有进入野雪区的人应佩戴头盔并携带雪崩信标", "—", "SafetyWing 的条款要求按活动佩戴头盔等适当安全装备，并不承保未使用适当安全装备的事故。雪场规则和保单规则方向一致。"],
        ["野雪区的儿童", "小学生没有年长者陪同，不得进入野雪区", "—", "这是雪场规则，而不是家长自行判断的事，带家人去比罗夫之前值得先了解。"],
        ["长野县公共直升机救援（白马、野泽温泉、志贺高原）", "县政府目前不向个人收取消防和警察的地面或直升机救援费用", "县政府收费 ¥0（目前）", "根据长野县 2026 年 1 月 20 日公布的回复，这项安排不分国籍，县政府也已开始研究费用分担。民间救援队和雪场巡逻队另行收费。"],
        ["埼玉县直升机救援", "在指定山区按条例收费", "每飞行 5 分钟 ¥8,000", "2024 年 4 月 1 日由 ¥5,000 调高。县政府表示过去平均救援时间约 1 小时，即约 ¥96,000。这说明不能默认“在日本救援是免费的”。"],
      ],
    },
    para: (
      <>
        把两者放在一起看，结论很清楚：真正金额大且真的会收费的那一项费用，也就是在绳索外获救的费用，正是 SafetyWing Essential 计划明确表示不予承保的费用，而 World Nomads 只把它放在最贵的计划里。SafetyWing 的<strong>Complete 计划</strong>承保在认可滑雪场的搜索与救援，但在海上以及“在雪场以外进行冬季运动时”不予承保，并且须投保满 12 个月。
      </>
    ),
    note: (
      <>
        二世谷规则与 ¥100,000 的最低救援费用，以各雪场的规则页面 niseko.ne.jp 为准。埼玉县每 5 分钟 ¥8,000 的直升机收费和平均 1 小时，以埼玉县的条例说明页面为准，2024 年 4 月 1 日由 ¥5,000 调高的内容也在同一页面。长野县不向个人收费，以县政府 2026 年 1 月 20 日公布的回复为准。最后确认：{LAST}（https://www.niseko.ne.jp/en/niseko-rules/、https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html）、{R04}（https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html）。
      </>
    ),
    cta: "比较 SafetyWing 的计划 →",
  },
  cost: {
    label: "保费",
    h2: "日本滑雪保险要多少钱？",
    intro: (
      <>
        SafetyWing Essential 在 10～39 岁为 4 周 US$62.72，承保正规雪道内的双板与单板滑雪，每位成人可免费为 1 名出生 14 天至 9 岁的儿童投保。跳跃和特技动作每 28 天另加 US$10。World Nomads 和 Heymondo 不公布定价，而是按年龄、日期和居住国家逐次报价。最后确认：{R05}，https://safetywing.com/nomad-insurance/faq。
      </>
    ),
    table: {
      headers: ["计划", "公开价格", "保障内容", "适合的情况"],
      rows: [
        ["SafetyWing Nomad Insurance Essential", "4 周 US$62.72，10～39 岁", "承保清单中有正规雪道内的双板与单板滑雪，总限额 US$250,000，终身 US$100,000 的紧急救援，没有免赔额。", "只在绳索内滑的 1～2 周滑雪旅行。这是写明滑雪的保单中价格最低的。"],
        ["Essential＋Adventure Sports Add-On", "每 28 天 +US$10，只限订阅制计划", "增加自由式、跳跃、滑雪飞行和特技动作。雪道外和直升机滑雪仍然除外。", "使用订阅制计划、在公园里滑的人。固定日期计划不能加购，也不会增加野雪区保障。"],
        ["SafetyWing Nomad Insurance Complete", "每月 US$177.50，18～39 岁，须投保满 12 个月", "年度医疗限额 US$1,500,000，运动项目不需附加保障即可承保，并承保在认可滑雪场的搜索与救援。", "本来就需要一整年健康保障的人。须投保满 12 个月，不适合单次滑雪旅行。"],
        ["World Nomads Standard／Explorer", "按年龄和日期逐次报价", "紧急医疗 US$125,000／US$150,000，装备 US$1,000／US$2,000，也是三家中唯一有雪道外措辞的。", "日期确定的短途旅行。如果打算从野雪区闸门出去，选 Explorer 计划。"],
        ["Heymondo", "逐次报价，没有公开价格", "境外医疗最高 US$10,000,000，并写明 US$10,000 的搜索与救援保障。", "如果你更看重医疗限额和救援保障，而不是有没有公开的滑雪条款。但请先以书面方式确认滑雪有保障。"],
      ],
    },
    note: null,
    para: (
      <>
        表中五款方案有两款没有定价，并不是遗漏。World Nomads 和 Heymondo 都按年龄和日期逐次报价，所以唯一可靠的数字是你自己报价中的金额。公开的两个数字是 10～39 岁 SafetyWing Essential 的<strong>4 周 US$62.72</strong>，以及 18～39 岁 Complete 的<strong>每月 US$177.50</strong>。Complete 须投保满 12 个月，所以不能为了一次旅行单独买它的雪场搜索与救援条款。价格{SW}确认。保险在冬季旅行总费用中占多少，请看<Link href="/zh-cn/guides/money/japan-travel-budget" style={L}>日本旅行费用指南</Link>。
      </>
    ),
    cta: "查看 SafetyWing 报价 →",
  },
  next: {
    label: "投保之后",
    h2: "接下来要订的：滑雪行程与滑雪装备租赁",
    paras: [
      <>
        选好保障后，值得在出发前预订的是<strong>滑雪装备租赁</strong>，以及如果你住在东京而不是雪场，还有<strong>一日游</strong>。先订装备租赁，是因为它能解决一个实际的保险问题：没有哪份保单会充分承保双板和单板。SafetyWing 根本没有冬季运动装备项目，World Nomads 的装备限额为 US$1,000～US$3,000，而且无人看管的装备除外。把自己的装备带到日本，就要付超重行李费，还要搬运保障不足的行李。在白马或二世谷提前订好装备，两个问题都能避免，第一天早上 08:00 也不必在租赁店门前排队。
      </>,
      <>
        一日游请在商品页面确认以下三点，而不是只看价格：<strong>日期是否在营运季节内</strong>（汤泽和白马的一日游只在冬季营运，各雪场的开季和闭季相差可达数周）、<strong>缆车票和滑雪装备租赁是包含在套餐内还是另外付费</strong>，以及<strong>免费取消的截止时间</strong>。取消截止时间对雪相关商品比在日本预订的任何东西都重要：即使在一月，天气暖和的那一周也真的会关闭雪道。
      </>,
    ],
    ctas: ["东京出发白马一日游 →", "札幌出发二世谷缆车票＋巴士 →", "手稻全包式滑雪一日游 →", "东京出发滑雪一日游 →", "二世谷滑雪装备租赁 →"],
  },
  liftLinks: [
    <>
      各雪场的缆车票价格，请看<Link href="/zh-cn/guides/attractions/niseko-lift-ticket" style={L}>二世谷缆车票价格</Link>、<Link href="/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket" style={L}>白马 47 与五龙</Link>（现场售票处 1 日 ¥10,000）和<Link href="/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket" style={L}>栂池</Link>（1 日 ¥9,800）。
    </>,
    <>
      缆车票价格还可以参考<Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={L}>石打丸山（英文）</Link>（现场售票处 1 日 ¥8,500）、<Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={L}>神立（英文）</Link>（平日 ¥5,800）、<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={L}>安比高原 APPI（英文）</Link>（¥9,500）和<Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={L}>轻井泽王子酒店滑雪场（英文）</Link>（主要雪季 ¥10,000）。
    </>,
  ],
  faq,
  related: [
    { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日游 2026-27：手稻、喜乐乐、留寿都行程" },
    { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪行程：交通、课程与四个区域" },
    { href: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京到 GALA 汤泽：新干线直达、时间与票价" },
    { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 日行程" },
    { href: "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出发小樽一日游" },
    { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期、免费入场与行程" },
    { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季 12 天行程" },
    { href: "/zh-cn/guides/money/best-travel-insurance-japan", title: "日本旅游保险推荐 2026：价格与保障比较" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅行 SafetyWing 与 Heymondo 比较（英文）" },
    { href: "/zh-cn/guides/money/japan-travel-budget", title: "去日本旅游要多少钱？2026 日本旅游预算与每天费用" },
    { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "东京出发轻井泽一日游（英文）" },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选" },
    { href: "/guides/money", title: "日本货币与支付指南（英文）" },
  ],
  banner: {
    title: "一道闸门，决定你需要哪种保险",
    desc: "在绳索内滑，只要戴好头盔、有正规雪道内的保障就足够，保费也便宜。穿过野雪区闸门，你就超出了所有普通保单的保障范围，并需承担雪场公示的 ¥100,000 救援费用。请在投保前就决定这趟旅行要怎么滑，而不是坐缆车到了山顶才决定。",
    swCta: "查看 SafetyWing 报价 →",
    rentalCta: "查看滑雪装备租赁 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnJapanSkiTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  const label = monthLabel(updated.iso, LOCALE);
  return (
    <SkiInsuranceIntl
      copy={{ ...copy, eyebrow: "", badges: [`更新于 ${label}`, "依据保险公司公开条款", "雪道外的界线"] }}
      updated={updated}
      tourPicks={
        <KlookTourPicks
          heading="选好保险后，要预订的滑雪行程与滑雪装备租赁"
          intro="适合短途冬季行程的东京出发一日游，以及在白马和二世谷出发前预订、不必在 08:00 排队的滑雪装备租赁。请在商品页面确认所选日期是否可订、当前价格，以及套餐是否包含缆车票。"
          tours={[
            withKlookLocale(nisekoHirafuLiftPassBusTour, LOCALE, {
              title: "札幌出发二世谷 Grand Hirafu 滑雪行程（含 6 小时缆车票及巴士接送）",
              desc: "在 Grand Hirafu 滑雪六小时，札幌市区往返巴士和缆车票一次订好，可在市区多个地点上车",
            }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "札幌手稻全包式双板或单板滑雪一日游",
              desc: "从札幌出发、不必自带装备的手稻一日游：接送、缆车票、双板或单板、雪靴和滑雪服一次订好，商品标明适合初学者",
            }),
            withKlookLocale(hakubaSkiResortDayTourTokyo, LOCALE, {
              title: "东京出发长野白马滑雪场一日游",
              desc: "从东京前往白马山谷的一日游，可从 4 座滑雪场中选择，预订费用包含缆车票及装备租赁",
            }),
            withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
              title: "白马八方尾根：东京往返巴士＋缆车票＋滑雪装备租赁",
              desc: "包含八方尾根缆车及吊椅通用票、双板或单板装备套装，以及东京往返巴士",
            }),
            withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
              title: "东京出发 GALA 汤泽／苗场滑雪场一日游",
              desc: "冬季从东京出发、包车前往汤泽地区滑雪场的一日游，预订时选择雪场",
            }),
            withKlookLocale(karuizawaSkiSnowDayTour, LOCALE, {
              title: "东京出发轻井泽滑雪及玩雪一日游",
              desc: "搭往返巴士前往轻井泽滑雪场，在雪上约五小时，在王子滑雪场 10 月下旬开放后的雪季营运",
            }),
            withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
              title: "二世谷双板与单板装备租赁（Rhythm，Hirafu）",
              desc: "出发前预订双板或单板滑雪装备、滑雪靴及滑雪服，在二世谷缆车山脚的 Hirafu 领取装备",
            }),
            withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
              title: "白马滑雪及单板装备租赁（1～7 天）",
              desc: "白马村的滑雪装备租赁套餐，按天数计价，可提前预订，不必当天早上排队",
            }),
            withKlookLocale(spicyHakubaSkiRental, LOCALE, {
              title: "Spicy 双板及单板滑雪装备套装租赁（长野白马）",
              desc: "提前预订 Spicy 在八方、岩岳、栂池、Echoland 与和田野各店的双板及单板滑雪装备套装",
            }),
          ]}
        />
      }
    />
  );
}
