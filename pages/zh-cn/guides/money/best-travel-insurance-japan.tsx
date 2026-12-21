import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TravelInsuranceIntl, {
  HEYMONDO_PLAN_URL,
  HEYMONDO_URL,
  IBARAKI_URL,
  JNTO_URL,
  MHLW_PDF_URL,
  MHLW_URL,
  MOFA_URL,
  PLAIN_REL,
  SW_FAQ_URL,
  SW_PLAN_URL,
  TMG_INSURANCE_URL,
  TMG_SYSTEM_URL,
  WN_USA_URL,
  WORLDNOMADS_URL,
  tripPrepItems,
  type TravelInsuranceCopy,
} from "../../../../components/TravelInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/best-travel-insurance-japan (task jtk-20261216-TR02).
 * The same sections, tables, figures, check dates, SafetyWing link and Klook products as the English
 * page; the layout is components/TravelInsuranceIntl.tsx.
 *
 * Title: "日本旅游保险推荐" (Singapore / Malaysia). Terms: 境外医疗, 紧急救援, 行李延误.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/best-travel-insurance-japan";
const CALC = dateLabel("2026-11-09", LOCALE);
const CHK = dateLabel("2026-12-04", LOCALE);
const L = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "日本旅游保险推荐 2026：价格与保障比较";
const H1 = "日本旅游保险推荐（2026）：各家保险价格与保障比较";
const DESC =
  "日本旅游保险推荐：以游客身份入境不强制投保，但看病费用须全额自付。SafetyWing 7 天 US$15.68 起，与 Heymondo、World Nomads 比较。";

const faq = [
  {
    q: "去日本旅游需要买保险吗？",
    a: `以游客身份入境不需要，但建议购买。外务省对 74 个国家和地区的免签入境没有保险条件，但日本厚生劳动省强烈建议购买私人医疗保险；游客不在日本公共健康保险的保障范围内，JNTO 公布的住院案例为 ¥7.5 million（750 万日元）和 ¥10 million（1,000 万日元），均含回国航班。${CHK}确认。`,
  },
  {
    q: "日本旅游保险多少钱？",
    a: `SafetyWing Essential 在 10～39 岁为 7 天 US$15.68、14 天 US$31.36（60～69 岁 14 天 US$109.48），订阅制在 10～39 岁为每 4 周 US$62.72。Heymondo 和 World Nomads 不公布价格，按具体行程提供报价。各年龄段价格于${CALC}用 SafetyWing 保费计算器确认，4 周价格于${CHK}再次确认。`,
  },
  {
    q: "没有保险在日本看病要多少钱？",
    a: `没有固定金额：游客不在日本公共健康保险的保障范围内，由各医院自行定价；JNTO 公布的案例为 ¥7.5 million（自行车相撞）和 ¥10 million（心肌梗塞），均含回国航班。如果保险不含免垫付（医院直接结算）服务，可能要当场支付全额。${CHK}确认。`,
  },
  {
    q: "外国人可以使用日本的健康保险吗？",
    a: `游客不可以。东京都表示外国游客不在日本公共健康保险的保障范围内；停留超过 3 个月的外国人必须加入。游客需要的是私人旅游保险。${CHK}确认。`,
  },
  {
    q: "费用较高的日本长途旅行适合哪种旅游保险？",
    a: `能支付回国航班、并保障已预付费用的保险。JNTO 的 ¥10 million 心肌梗塞案例包括医生陪同和商务舱回国航班，所以先确认境外医疗和紧急救援（医疗转运）的额度：SafetyWing Essential 为 US$250,000 和 US$100,000，Heymondo 的境外医疗最高 US$10,000,000。已预付的机票和酒店方面，Heymondo 在首次预订后 7 天内投保，行程取消最高 US$7,000；SafetyWing Essential 没有行程取消保障。${CHK}确认。`,
  },
];

const copy: TravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本旅游保险推荐" }],
  heroSubtitle: (
    <>
      短途旅行、长期停留或滑雪旅行该买哪种保险、各要多少钱，以及日本医院可能向游客收取多少费用，全部根据各保险公司官网和日本公共机构的资料整理。
    </>
  ),
  badges: ["仅采用公布的价格", "JNTO 和厚生劳动省数据"],
  updatedPrefix: (label) => `更新于 ${label}`,
  notAdvice: (
    <>
      本文仅提供一般信息，<strong>不构成保险建议。</strong>保障内容和价格因年龄、行程天数、居住国和方案而异，投保前请阅读保单条款。SafetyWing
      链接为推广联盟链接，我们可能获得佣金，你无需支付额外费用；Heymondo 和 World Nomads 的链接不是推广联盟链接。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免责声明（英文）→</Link>
    </>
  ),
  productDescription: "总额度 US$250,000 的旅游医疗保险，每 4 周扣费；公布价格为 10～39 岁。",
  quick: {
    label: "快速回答",
    answer: (
      <>
        <strong>以游客身份入境日本不强制购买旅游保险</strong>，但游客不在日本公共健康保险的保障范围内，JNTO 公布的两笔医院账单达 ¥7.5
        million（750 万日元）和 ¥10 million（1,000 万日元）。<strong>7～14 天的行程，SafetyWing Essential 在 10～39 岁为 7 天
        US$15.68、14 天 US$31.36</strong>（60～69 岁 14 天 US$109.48），境外医疗额度 US$250,000，没有免赔额。Heymondo 和 World
        Nomads 不公布价格，按具体行程提供报价。价格于{CALC}用 SafetyWing 保费计算器确认，4 周价格（US$62.72）于{CHK}再次确认。
      </>
    ),
    swCta: "按出行日期查看 SafetyWing 保费 →",
  },
  need: {
    label: "是否必要",
    h2: "去日本旅游需要买保险吗？",
    paras: [
      <>
        入境时不强制购买，但实际出行有必要购买：外务省对 74 个国家和地区的免签入境没有保险条件，但日本厚生劳动省强烈建议购买私人医疗保险，JNTO
        也提醒没有境外旅游保险的游客可能被要求支付全部医疗费用。{CHK}确认。
      </>,
      <>
        哪些签证要求投保（长期观光停留、数字游民）、拖欠医疗费用对入境审查有什么影响、境外医疗保障额度该选多少，请看{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>去日本需要旅游保险吗（英文）</Link>。来源：
        <a href={MOFA_URL} target="_blank" rel={PLAIN_REL}>外务省 免签入境</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省</a>、
        <a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO</a>。
      </>,
    ],
  },
  best: {
    label: "保险公司比较",
    h2: "日本旅游保险推荐哪一家？",
    intro: (
      <>
        对 69 岁以下的大多数游客，推荐 SafetyWing Essential：三家中只有它公布价格，没有免赔额，几乎任何国家的居民都能购买。Heymondo
        的境外医疗额度更高，并有行程取消保障；World Nomads Explorer 保障野雪区（backcountry）。
      </>
    ),
    conclusion: (
      <>
        推荐：SafetyWing Essential。境外医疗 US$250,000 且没有免赔额，出生 14 天至 69 岁可购买，也是唯一公布价格的一家（10～39 岁 7
        天 US$15.68）。如果已预付较高的旅行费用，并需要行程取消保障，请改选 Heymondo。
      </>
    ),
    headers: ["保险公司", "境外医疗", "行程取消", "滑雪", "投保年龄", "谁能购买", "1 周（参考）", "官方页面"],
    rows: [
      ["SafetyWing Essential", "US$250,000，没有免赔额；紧急救援（医疗转运）终身 US$100,000", "未列出（Complete 方案：每次行程 US$300）", "正规雪道内；雪道外除外；不含搜救", "出生 14 天～69 岁", "几乎任何国家的居民（朝鲜、叙利亚、古巴、伊朗除外）；不保障在本国境内的旅行", "US$15.68（10～39 岁）"],
      ["Heymondo", "最高 US$10,000,000；没有免赔额", "首次预订后 7 天内投保，最高 US$7,000", "方案页面未提及滑雪；搜救最高 US$10,000", "方案页面未注明", "方案页面未注明", "不公布价格，只提供报价"],
      ["World Nomads", "美国居民：US$125,000（Standard）、US$150,000（Explorer）、US$250,000（Epic）", "美国居民：按方案 US$2,500、US$10,000、US$15,000", "所有方案都含正规雪道和雪场范围内；野雪区为 Explorer（美国方案）", "方案页面未注明", "按居住国：美国、英国、澳大利亚、加拿大各有网站", "不公布价格，只提供报价"],
    ],
    urlLabels: ["SafetyWing FAQ", "heymondo.com", "worldnomads.com（美国）"],
    note: (
      <>
        最后确认：{CHK}，依据 <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>、
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>、
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 方案页面</a>和
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 美国方案页面</a>。1 周价格的条件：{CALC}的 SafetyWing
        官方保费计算器、Essential、指定日期、10～39 岁、美元、无附加保障、不含美国保障；不是个人报价。World Nomads 的额度适用于美国居民。
      </>
    ),
    cta: "查看日本旅游的 SafetyWing 报价 →",
  },
  byTrip: {
    label: "按行程类型",
    h2: "你的日本行程适合哪种保险？",
    intro: (
      <>
        短途旅行、长期停留、亲子出行和正规雪道滑雪适合 SafetyWing Essential；已预付较高旅行费用并需要行程取消保障时，适合 Heymondo；野雪区则适合
        World Nomads Explorer。
      </>
    ),
    headers: ["你的行程", "方案", "主要保障", "价格参考", "官方页面", ""],
    rows: [
      ["大多数行程的推荐", "SafetyWing Essential", "境外医疗 US$250,000、紧急救援（医疗转运）US$100,000、没有免赔额", "14 天 US$31.36（10～39 岁）"],
      ["1～3 周的短途旅行", "SafetyWing Essential，指定日期", "5～364 天的保费一次付清；行李遗失每件 US$500", "7 天 US$15.68、14 天 US$31.36（10～39 岁）"],
      ["长期停留或数字游民", "SafetyWing Essential，订阅制", "每 28 天自动续保，最长 364 天；出国后也能投保", "每 4 周 US$62.72（10～39 岁）；Complete 每月 US$177.50（18～39 岁）"],
      ["在正规雪道进行双板或单板滑雪", "SafetyWing Essential", "保障双板和单板滑雪，雪道外除外；Essential 不含搜救", "与上方行程的保费相同（10～39 岁 14 天 US$31.36）"],
      ["野雪区或雪道外", "World Nomads Explorer", "SafetyWing 所有方案都排除雪道外，加购附加保障也一样", "不公布价格，只提供报价"],
      ["带幼儿的家庭", "SafetyWing Essential", "每位成人可为 1 名出生 14 天～9 岁的儿童免费投保，每组最多 2 名", "成人按年龄计价；上述儿童免费"],
      ["已预付较高的旅行费用（行程取消保障）", "Heymondo", "境外医疗最高 US$10,000,000；首次预订后 7 天内投保，行程取消最高 US$7,000", "不公布价格，只提供报价"],
      ["70 岁或以上", "获取报价并确认年龄上限", "SafetyWing Essential 的投保年龄上限为 69 岁", "只提供报价"],
      ["有既往病症", "以书面形式询问各保险公司", "SafetyWing 和 Heymondo 都不保障既往病症", "只提供报价"],
    ],
    urlLabels: ["safetywing.com", "safetywing.com", "safetywing.com", "SafetyWing FAQ", "worldnomads.com", "SafetyWing FAQ", "heymondo.com", "SafetyWing FAQ", "SafetyWing FAQ"],
    skiLink: "滑雪保险指南 →",
    rowCta: "查看 SafetyWing →",
    note: (
      <>
        最后确认：{CHK}，依据 <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>、
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>和
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 方案页面</a>；7 天和 14 天价格依据{CALC}的 SafetyWing
        保费计算器。World Nomads 依据其<a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>美国方案页面</a>（{CHK}）。有四种情况没有
        SafetyWing 按钮，因为 SafetyWing 不符合该需求。报价：<a href={HEYMONDO_URL} target="_blank" rel={PLAIN_REL}>Heymondo</a>、
        <a href={WORLDNOMADS_URL} target="_blank" rel={PLAIN_REL}>World Nomads</a>。
      </>
    ),
  },
  cost: {
    label: "费用",
    h2: "日本旅游保险多少钱？",
    intro: (
      <>
        SafetyWing Essential 指定日期一次付清，10～39 岁 7 天 US$15.68、14 天 US$31.36，60～69 岁 14 天 US$109.48。4 周订阅制在
        10～39 岁为 US$62.72。年龄越大价格越高；Heymondo 和 World Nomads 不公布价格。
      </>
    ),
    table: {
      headers: ["方案", "年龄", "期间", "价格"],
      rows: [
        ["SafetyWing Essential，指定日期", "10～39 岁", "7 天", "US$15.68"],
        ["SafetyWing Essential，指定日期", "10～39 岁", "14 天", "US$31.36"],
        ["SafetyWing Essential，指定日期", "40～49 岁", "14 天", "US$51.38"],
        ["SafetyWing Essential，指定日期", "50～59 岁", "14 天", "US$80.64"],
        ["SafetyWing Essential，指定日期", "60～69 岁", "14 天", "US$109.48"],
        ["SafetyWing Essential，订阅制", "10～39 岁", "4 周", "US$62.72"],
        ["SafetyWing Essential，订阅制", "40～49 岁", "4 周", "US$102.76"],
        ["SafetyWing Essential，订阅制", "50～59 岁", "4 周", "US$161.28"],
        ["SafetyWing Essential，订阅制", "60～69 岁", "4 周", "US$218.96"],
        ["SafetyWing Essential", "未满 10 岁", "4 周", "免费：每位成人 1 名，每组最多 2 名"],
        ["SafetyWing Complete", "18～39 岁", "每月，12 个月合约", "US$177.50"],
        ["Adventure Sports 附加保障", "不限", "4 周，仅限订阅制", "+US$10"],
        ["Heymondo", "不限", "不限", "不公布价格，只提供报价"],
        ["World Nomads", "不限", "不限", "不公布价格，只提供报价"],
      ],
    },
    conditions: (
      <>
        条件：SafetyWing 官方保费计算器，美元，{CALC}确认，Essential 方案、无附加保障、不含美国保障。指定日期价格对应表中天数；其他天数和你的实际报价请用
        SafetyWing 保费计算器查询。不是个人报价。
      </>
    ),
    note: (
      <>
        最后确认：{CHK}（4 周和 Complete 价格；各年龄段和指定日期价格依据{CALC}的保费计算器）。来源：
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>。
      </>
    ),
    cta: "查看你的 SafetyWing 保费 →",
  },
  hospital: {
    label: "在日本",
    h2: "没有保险在日本看病要多少钱？",
    intro: (
      <>
        没有固定金额，最高可达 ¥10 million（1,000 万日元）：JNTO 公布了自行车相撞后 ¥7.5 million、心肌梗塞后 ¥10 million 的案例，均含回国航班。游客不在日本公共健康保险的保障范围内，连门诊费用也由医院自行定价；如果保险不含免垫付服务（由保险公司直接与医院结算），就要自己付款。需要买多少境外医疗额度，请看{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>去日本需要旅游保险吗（英文）</Link>。
      </>
    ),
    table: {
      headers: ["情况", "官方资料的说明", "来源"],
      rows: [
        ["有记录的最高费用案例（住院）", "心肌梗塞 ¥10 million：手术、住院 45 天、医生陪同和商务舱回国航班", "JNTO、东京都"],
        ["因伤住院", "自行车相撞（气胸、肋骨骨折）后 ¥7.5 million：手术、住院 19 天、医生陪同和回国航班", "JNTO、东京都"],
        ["门诊（诊所或医院就诊）", "游客不在日本公共健康保险的保障范围内，每次就诊都是由医院自行定价的自费医疗；看一次病也可能很贵", "东京都、厚生劳动省的医疗机构指南"],
        ["救护车（拨打 119）", "无法选择救护车送往的医院", "JNTO"],
        ["非紧急情况呼叫救护车（茨城县）", "救护车本身不收费，但如果在非紧急情况下呼叫救护车，23 家大型医院会收取 ¥2,200～¥13,200（其中 19 家为 ¥7,700），县外游客也适用", "茨城县"],
        ["付款", "只有大型医院接受信用卡；诊所一般只收现金", "JNTO"],
        ["提供免垫付服务的保险", "保单含免垫付服务时，不需要自己向医院付款", "JNTO"],
        ["先垫付、后理赔的保险", "医院会将你视为自费患者，当场要求支付全额；很多信用卡附带的保险属于这种", "厚生劳动省的医疗机构指南"],
        ["拖欠的医疗费用", "JNTO 提醒未付款的游客以后可能被拒绝入境；厚生劳动省提醒入境审查会更严格", "JNTO、厚生劳动省"],
        ["寻找医院", "Japan Visitor Hotline，050-3816-2787，全年无休 24 小时", "JNTO"],
      ],
    },
    note: (
      <>
        最后确认：{CHK}。来源：<a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO 游客生病时的指南</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省</a>、
        <a href={MHLW_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省资助的外国游客就医医院用指南（日文 PDF）</a>、
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>东京都 医疗保险</a>、
        <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>东京都 日本的医疗制度</a>、
        <a href={IBARAKI_URL} target="_blank" rel={PLAIN_REL}>茨城县 非紧急救护车呼叫后的费用（日文）</a>。各医院自行为游客定价，所以没有统一的门诊费用可列。如果可能需要先自己付款再申请理赔，请看
        <Link href="/zh-cn/guides/money/best-travel-card-japan" style={L}>日本旅游银行卡推荐</Link>，并带些日元（
        <Link href="/guides/money/how-much-yen-to-bring-japan" hrefLang="en" style={L}>该带多少日元（英文）</Link>），保留所有收据。
      </>
    ),
    cta: "查看 SafetyWing 境外医疗保障 →",
  },
  publicIns: {
    label: "公共保险",
    h2: "外国人可以使用日本的健康保险吗？",
    para: (
      <>
        游客不可以：东京都表示来日本的外国游客不在日本公共健康保险的保障范围内，而停留超过 3 个月的外国人必须加入。游客唯一的保障是私人旅游保险；反过来，以日本为本国的人不能为日本行程购买
        SafetyWing。最后确认：{CHK}，依据 <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>东京都 日本的医疗制度</a>和
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。
      </>
    ),
  },
  ski: {
    label: "冬季",
    h2: "去日本滑雪，哪种旅游保险有保障？",
    paras: [
      <>
        SafetyWing Essential 保障正规雪道内的双板和单板滑雪，但不含雪道外和搜救；World Nomads 的所有美国方案都保障雪场范围内的滑雪，Explorer
        另外保障野雪区。Heymondo 的方案页面没有提到滑雪。雪道外规定、救援、雪场闸门（gate）使用规则和北海道亲子行程，请看{" "}
        <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={L}>日本滑雪旅游保险推荐</Link>。
      </>,
      <>
        规划行程请参考<Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={L}>二世谷滑雪行程</Link>、
        <Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>东京出发 GALA 汤泽一日游</Link>和
        <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={L}>北海道 7 日行程</Link>。
      </>,
    ],
    cta: "查看滑雪行程的 SafetyWing →",
  },
  country: {
    label: "按国家",
    h2: "按居住国，日本旅游保险在哪里买？",
    intro: (
      <>
        美国、英国、澳大利亚、加拿大和新加坡的居民都能购买 SafetyWing Essential；World Nomads 按居住国销售，美国、英国、澳大利亚和加拿大各有网站。
      </>
    ),
    headers: ["居住国", "在哪里买"],
    conclusion: ["五国都可以", "SafetyWing Essential，出生 14 天～69 岁，出发前或旅途中在网上购买"],
    rows: [
      ["美国", "美国公民可以购买 SafetyWing Essential（但不能加购美国境内保障）；World Nomads 销售境外医疗 US$125,000～US$250,000 的 Standard、Explorer、Epic 方案。"],
      ["英国", "英国居民可以购买 SafetyWing Essential；World Nomads 有英国网站，保障取决于居住国。"],
      ["澳大利亚", "澳大利亚居民可以购买 SafetyWing Essential；World Nomads 有澳大利亚网站。"],
      ["加拿大", "加拿大居民可以购买 SafetyWing Essential，但不能购买 Complete；World Nomads 有加拿大网站。"],
      ["新加坡", "新加坡居民可以购买 SafetyWing Essential；新加坡在 World Nomads 的居住国名单中，但没有单独的网站。"],
    ],
    note: (
      <>
        最后确认：{CHK}，依据 <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>（谁能购买、受制裁国家、Complete
        的居住国限制）、<a href={WORLDNOMADS_URL + "travel-insurance"} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>（国家名单）和
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 美国方案</a>。Heymondo 的方案页面没有列出销售国家。
      </>
    ),
    cta: "按居住国查看 SafetyWing →",
  },
  side: {
    label: "逐项比较",
    h2: "日本旅游保险保障哪些项目？",
    intro: (
      <>
        境外医疗（治疗和住院）、转送到医疗条件更好的医院或回国的紧急救援、行李遗失，以及部分方案的行程取消和搜救；既往病症 SafetyWing 和
        Heymondo 都不保。下表列出三家保险公司各自的项目：表中列出的是行李遗失保障，行李延误是否赔付，请看各自的保单条款。三家中只有 SafetyWing
        公布价格，而且没有免赔额。Heymondo 列出更高的境外医疗额度（US$10,000,000）和最高 US$7,000 的行程取消保障。冬季运动方面，SafetyWing
        保障正规雪道，World Nomads Explorer 保障野雪区。SafetyWing 和 Heymondo 都不保障既往病症。
      </>
    ),
    table: {
      headers: ["", "SafetyWing", "Heymondo", "World Nomads"],
      rows: [
        ["最适合", "推荐：69 岁以下的大多数行程", "行程取消保障", "野雪区滑雪（Explorer）"],
        ["境外医疗", "US$250,000（Essential），没有免赔额", "最高 US$10,000,000", "美国居民：US$125,000（Standard）～US$250,000（Epic）；其他国家因居住国而异"],
        ["紧急救援（医疗转运）", "终身 US$100,000", "含医疗转运", "按方案"],
        ["随身物品（行李遗失）", "每件 US$500，每份保单 US$3,000", "最高 US$2,500", "按方案"],
        ["行程取消", "Essential 未列出（Complete：每次行程 US$300）", "最高 US$7,000，须在首次预订后 7 天内投保", "美国居民：US$2,500（Standard）、US$10,000（Explorer）、US$15,000（Epic）"],
        ["冬季运动", "正规雪道内的双板和单板滑雪；雪道外除外", "方案页面未提及滑雪", "美国方案：所有方案都含正规雪道和雪场范围内；野雪区为 Explorer"],
        ["搜救", "Essential 不含", "旅途中失踪时最高 US$10,000", "按方案"],
        ["公布价格", "每 4 周 US$62.72，10～39 岁", "无", "无"],
        ["免赔额", "两个方案都没有", "“Heymondo 的保险没有免赔额”", "因方案而异"],
        ["COVID-19", "治疗、检测和主管部门要求的隔离，与其他疾病同样保障", "方案页面未提及", "请看保单条款"],
        ["既往病症", "不保（Essential 回溯 180 天）", "不保", "请看保单条款"],
        ["支付医院费用", "先付款后理赔；可要求医院直接结算", "24 小时援助服务通常会处理账单", "请看保单条款"],
      ],
    },
    note: (
      <>
        最后确认：SafetyWing 和 Heymondo 为{CHK}（<a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>safetywing.com</a>、
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>heymondo.com</a>）；World Nomads（美国居民）为{CHK}（
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>）。两家保险公司的比较请看
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>日本旅游 SafetyWing vs Heymondo（英文）</Link>。
      </>
    ),
    cta: "查看日本旅游的 SafetyWing 报价 →",
  },
  more: {
    label: "更多问题",
    h2: "关于日本旅游保险的其他问题",
    items: [
      {
        q: "日本旅游保险推荐哪一家？",
        a: `对大多数游客，推荐 SafetyWing Essential：境外医疗额度 US$250,000、紧急救援（医疗转运）US$100,000、没有免赔额，10～39 岁 14 天行程 US$31.36。需要行程取消保障请选 Heymondo，野雪区滑雪请选 World Nomads Explorer。${CHK}确认。`,
      },
      {
        q: "旅游保险保障攀登富士山吗？",
        a: `SafetyWing Essential 保障海拔 4,500 m 以下的徒步和登山，富士山山顶为 3,776 m，所以夏季沿登山步道攀登富士山属于保障范围。更高海拔需要 Adventure Sports 附加保障。其他保险公司请在投保前确认活动清单。${CHK}确认。`,
      },
      {
        q: "到了日本以后还能买旅游保险吗？",
        a: `可以。JNTO 表示入境日本后可购买的私人医疗保险足以保障停留期间；SafetyWing 也可以在旅途中投保。投保时已有的疾病或伤害不在保障范围内。${CHK}确认。`,
      },
      {
        q: "日本旅游最好的医疗保险是哪种？",
        a: `先看境外医疗额度和紧急救援（医疗转运）项目。SafetyWing Essential 列出治疗和住院 US$250,000、医疗转运终身 US$100,000；Heymondo 列出境外医疗最高 US$10,000,000。两者都超过 JNTO 公布的 ¥10 million 案例。${CHK}确认。`,
      },
      {
        q: "日本旅游保险保障 COVID-19 吗？",
        a: `SafetyWing 的 FAQ 表示，医疗上必要的 COVID-19 治疗和检测，以及卫生部门要求的隔离，与其他疾病同样保障；抗体检测不保。Heymondo 的方案页面没有提到 COVID-19，请在投保前询问。${CHK}确认。`,
      },
      {
        q: "只靠信用卡附带的旅游保险去日本够吗？",
        a: `请用 JNTO 公布的 ¥10 million 案例对照你信用卡的额度和医疗转运保障，并确认行程是否必须用该卡付款。厚生劳动省网站上的日本医院用指南指出，很多信用卡附带的保险是先付款后理赔，医院会要求你先付全额。各卡权益不同，没有统一的答案。${CHK}确认。`,
      },
      {
        q: "住在日本的人可以用 SafetyWing 保障日本吗？",
        a: `不可以。SafetyWing 的 FAQ 表示，旅行目的地不能是你主要居住的国家。这是给游客的保险。${CHK}确认。`,
      },
    ],
    after: (
      <>
        第一次去日本？
        <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={L}>日本初次旅行行程（英文）</Link>
        列出了每天的行程，方便确认需要保障的天数。
      </>
    ),
  },
  faq,
  related: [
    { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "日本滑雪 旅游保险推荐 2026：单板、雪道外与北海道亲子滑雪" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅游 SafetyWing vs Heymondo（英文）" },
    { href: "/zh-cn/guides/money/best-travel-card-japan", title: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选" },
    { href: "/guides/money/japan-travel-budget", title: "日本旅游预算 2026（英文）" },
    { href: "/guides/money", title: "日本货币与付款指南一览（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnBestTravelInsuranceJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="下一步"
          heading="下一步：出发前先付款的上网套餐、机场列车和一日游"
          intro="这三项可以和保险一起在出发前一次付清：用来联系援助热线、查询医院的手机上网套餐、对号入座的机场列车，以及一日游。"
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "保险公司的援助热线、JNTO 的医院搜索和理赔用照片，从抵达那一刻起都需要上网。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "抵达成田：对号入座前往东京、新宿或横滨，和保险一起在出发前付款。",
            },
            {
              label: "JR HARUKA 机场特急车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "抵达关西机场：前往京都、新大阪和天王寺的 JR 列车。Klook 商品页面注明只售给持非日本护照、盖有短期停留（Temporary Visitor）章的旅客。",
            },
            {
              label: "东京出发富士山和箱根一日游",
              ctaLabel: "查看一日游 →",
              why: "从东京出发、事先付款的一日行程。如果不可退款，也属于行程取消保障需要保护的费用。",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
