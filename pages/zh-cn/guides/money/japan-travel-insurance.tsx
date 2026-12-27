import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import JapanTravelInsuranceIntl, {
  EMBASSY_US_URL,
  JNTO_MI_URL,
  JNTO_TRAVEL_INSURANCE_URL,
  JTA_SURVEY_URL,
  JTA_URL,
  MHLW_FEE_PDF_URL,
  MHLW_SURVEY_PDF_URL,
  MHLW_URL,
  MOFA_LIVING_PDF_URL,
  MOFA_LONGSTAY_URL,
  MOFA_NOMAD_URL,
  MOFA_NOVISA_URL,
  PLAIN_REL,
  SAFETYWING_URL,
  SPONSORED_REL,
  SW_FAQ_URL,
  SW_PLAN_URL,
  TMG_INSURANCE_URL,
  insuranceTripPrepItems,
  type JapanTravelInsuranceCopy,
} from "../../../../components/JapanTravelInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/money/japan-travel-insurance (task jtk-20261227-TR01). The
 * same sections, tables, figures, check dates (22 Dec 2026), SafetyWing link and Klook products as
 * the English page; the layout is components/JapanTravelInsuranceIntl.tsx.
 *
 * Title: 去日本旅游 + 需要买旅游保险吗 + 医疗费用, checked 26 Dec 2026. "日本旅游保险推荐" stays
 * with best-travel-insurance-japan.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/money/japan-travel-insurance";
const CHK = dateLabel("2026-12-22", LOCALE);
const CALC = dateLabel("2026-12-22", LOCALE);
const LAST = dateLabel("2026-12-22", LOCALE);
const L = { color: "var(--red)", fontWeight: 700 } as const;

const TITLE = "去日本旅游需要买旅游保险吗？2026 规定与医疗费用";
const H1 = "去日本旅游需要买旅游保险吗？2026 规定、医疗费用与保费";
const DESC =
  "去日本旅游需要买旅游保险吗？以游客身份入境不强制投保，但 JNTO 强烈建议购买：没有保险的游客要自付全部医疗费用，公布的案例最高 ¥10 million（1,000 万日元）。";

const faq = [
  {
    q: "去日本旅游需要买旅游保险吗？",
    a: `以游客身份入境日本，无须购买旅游保险：外务省公布的 74 个国家和地区免签入境条件中没有保险要求。但仍然建议购买。JNTO 表示强烈建议所有赴日旅客购买旅游保险，没有保险的游客可能被收取全额医疗费用，JNTO 还公布了 ¥7.5 million（750 万日元）和 ¥10 million（1,000 万日元）的案例。${CHK}确认。`,
  },
  {
    q: "去日本旅游必须买旅游保险吗？",
    a: `免签入境的游客不必。只有部分签证强制投保：外务省要求“观光、休养目的长期停留”签证提供商业医疗旅游保险的投保证明，数字游民签证则要求 ¥10 million 以上的医疗保障。其他签证请按你申请的使领馆公布的材料清单办理。${CHK}确认。`,
  },
  {
    q: "游客在日本看病要多少钱？",
    a: `没有固定的游客价格。厚生劳动省 2025 年的调查中，84.9% 的医院对自费患者按照全国诊疗报酬点数计价，每点收费不超过 ¥10，因此仅初诊费（291 点）就约 ¥2,910，检查和药费另计；获得外国患者接收认证的医院大多每点收取超过 ¥10。JNTO 的住院案例为 ¥7.5 million 和 ¥10 million。${CHK}确认。`,
  },
  {
    q: "购买 2 周的日本旅游保险需要多少钱？",
    a: `SafetyWing Essential 的 14 天报价为 10～39 岁 US$31.36、40～49 岁 US$51.38、50～59 岁 US$80.64、60～69 岁 US$109.48，条件为固定日期 2027 年 1 月 10～23 日、不加购附加保障，于${CALC}取得报价。10～39 岁 1 周为 US$15.68，4 周为 US$62.72。`,
  },
  {
    q: "外国人到了日本以后还能买旅游保险吗？",
    a: `可以。JNTO 表示入境日本后购买的商业医疗保险，也能在停留期间提供足够保障，并有医疗费用最高保障 ¥10 million 的方案；SafetyWing 无论你是否已经出境都可以购买。保单生效前已经发生的情况不在保障范围内。${CHK}确认。`,
  },
];

const copy: JapanTravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "去日本旅游需要买旅游保险吗" }],
  updatedPrefix: (label) => `更新于 ${label}`,
  heroSubtitle: (
    <>
      日本是否要求购买旅游保险、没有保险时医疗费用可能有多高，以及购买前要确认哪些保障，全文均根据日本政府机构发布的官方信息整理。
    </>
  ),
  badges: ["外务省、厚生劳动省、观光厅和 JNTO 资料", "规定、费用与保障内容"],
  notAdvice: (
    <>
      本文仅提供一般信息，<strong>并非保险或出入境建议。</strong>请自行确认保单条款和你的签证条件。
      <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} style={{ color: "var(--text)", fontWeight: 600 }}>SafetyWing</a> 和
      Klook 链接为推广联盟链接，我们可能获得佣金，你支付的金额不变。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免责声明（英文）→</Link>
    </>
  ),
  quick: {
    label: "快速回答",
    answer: (
      <>
        <strong>不需要：以免签身份短期去日本旅游，并不强制购买旅游保险。</strong>外务省对 74 个国家和地区的免签入境没有保险条件。但 JNTO
        表示强烈建议所有赴日旅客购买旅游保险，日本驻外使领馆也表示强烈建议购买，因为没有保险的游客要支付全部费用；JNTO 公布的两起住院案例为{" "}
        <strong>¥7.5 million（750 万日元）</strong>和 <strong>¥10 million（1,000 万日元）</strong>。买 2 周约{" "}
        <strong>US$31</strong>（SafetyWing Essential，10～39 岁 US$31.36、40～49 岁 US$51.38，{CALC}报价）。
      </>
    ),
    swCta: "按出行日期查看 SafetyWing →",
    next: (
      <>
        <strong>准备挑选保单了吗？</strong>按行程类型、价格和医疗额度对比，请看{" "}
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={L}>日本旅游保险推荐 →</Link>
      </>
    ),
  },
  mandatory: {
    label: "规定",
    h2: "去日本旅游必须买旅游保险吗？",
    intro: (
      <>
        免签入境的游客不必购买，日本入境时也不查验保险。有两类签证要求强制购买旅游保险：“观光、休养目的长期停留”签证，以及要求医疗保障 ¥10
        million（1,000 万日元）以上的数字游民签证。日本驻外使领馆表示，旅游保险并非强制要求，但强烈建议购买，因为在日本就医可能非常昂贵。观光厅在机场调查了
        3,069 名旅客（2023 年 10 月至 2024 年 2 月），约 73% 已购买商业医疗保险，约 4% 在旅途中生病或受伤。
      </>
    ),
    table: {
      headers: ["你的情况", "是否强制？", "官方资料内容", "出处"],
      rows: [
        ["免签游客（多数最长 90 天）", "入境不强制，强烈建议购买", "外务省的免签名单（74 个国家和地区）没有保险条件。厚生劳动省强烈建议购买商业医疗保险。", "外务省、厚生劳动省"],
        ["“观光、休养目的长期停留”签证", "强制", "申请时需提供已购买商业医疗旅游保险的证明，且保险须涵盖停留期间的身故、受伤和疾病，申请人和同行配偶都需要提供。", "外务省"],
        ["数字游民签证（含配偶或子女）", "强制，医疗保障最低 ¥10 million", "需提供涵盖身故、伤害或疾病的保险证明，医疗保障须达到 JPY 10 million（1,000 万日元）以上。", "外务省"],
        ["以居民身份停留超过 3 个月", "改为加入日本健康保险", "停留超过 3 个月的外国人必须加入日本健康保险；参保者在窗口支付 30%。", "东京都"],
        ["仅依靠信用卡附带的旅游保险", "可以，但要确认额度", "没有规定禁止。请将信用卡附带保险的医疗保障额度和紧急转运保障与 JNTO 公布的 ¥10 million 案例进行比较，并确认是否必须用这张卡支付旅费。", "JNTO（案例金额）"],
      ],
    },
    note: (
      <>
        最后确认：{LAST}。出处：
        <a href={MOFA_NOVISA_URL} target="_blank" rel={PLAIN_REL}>外务省 免签入境</a>、
        <a href={MOFA_LONGSTAY_URL} target="_blank" rel={PLAIN_REL}>外务省 观光、休养目的长期停留</a>、
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>外务省 数字游民</a>、
        <a href={EMBASSY_US_URL} target="_blank" rel={PLAIN_REL}>日本驻美国大使馆 旅游保险</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省</a>、
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>观光厅</a>、
        <a href={JTA_SURVEY_URL} target="_blank" rel={PLAIN_REL}>观光厅 访日旅客医疗调查（2024）</a>和
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>东京都</a>。
        如果你申请的签证要求投保，SafetyWing 的 FAQ 表示无法保证其方案符合特定签证的要求，请把保单文字与领事馆的材料清单逐项核对。
      </>
    ),
    cta: "不强制但建议购买：查看 SafetyWing →",
  },
  visa: {
    label: "签证",
    h2: "办日本签证需要旅游保险吗？",
    paras: [
      <>
        只有部分签证需要。外务省要求“观光、休养目的长期停留”签证提供商业医疗旅游保险的投保证明，数字游民签证则要求 ¥10 million
        以上的医疗保障。免签游客不需要。其他签证请按你申请的使领馆公布的材料清单办理。
      </>,
      <>
        信用卡附带的保险，只要保障额度足够，也可以作为旅游保险使用。每张卡的权益不同，依靠卡片保险之前，请确认自己卡片的医疗额度、紧急转运项目，以及机票是否必须用这张卡支付。
      </>,
    ],
  },
  visit: {
    label: "医疗费用",
    h2: "游客在日本看病要多少钱？",
    intro: (
      <>
        没有固定的游客价格：由各医院自行决定，多数医院对没有保险的游客，按照全国诊疗报酬点数计价，每点收费不超过 ¥10。按这个标准，仅初诊费就约
        ¥2,910，检查、影像学检查和药费另计；获得外国患者接收认证的医院大多每点收取超过 ¥10。住院的费用则高得多：JNTO 的两起案例为 ¥7.5
        million（750 万日元）和 ¥10 million（1,000 万日元）。
      </>
    ),
    table: {
      headers: ["项目", "费用或规则", "出处"],
      rows: [
        ["要点", "没有固定的游客价格。多数医院对没有保险的游客，按照全国诊疗报酬点数计价，每点收费不超过 ¥10，因此仅初诊费就约 ¥2,910，检查、影像学检查和药费另计","厚生劳动省（2025 年调查、2026 年诊疗报酬）"],
        ["初诊费", "291 点：每点 ¥10 为 ¥2,910，每点 ¥20 为 ¥5,820", "厚生劳动省 2026 年度诊疗报酬修订"],
        ["医院如何确定自费诊疗价格", "超过 90% 按诊疗报酬点数“1 点 = X 日元”计价；5,461 家医院中 84.9% 每点收取 ¥10 以下", "厚生劳动省调查（2025 年 9 月数据）"],
        ["具备接收外国患者条件的医院", "收费更高：都道府县指定医院中超过 20%、JMIP/JIH 认证医院中约 70% 每点收取超过 ¥10", "厚生劳动省调查"],
        ["外国患者未结清的医疗费用", "每名患者中位数 ¥15,000；70.9% 在 ¥50,000 以下；最高为 ¥17,766,433（2,980 家医院中的 469 家，2025 年 9 月）", "厚生劳动省调查"],
        ["住院、手术和回国航班", "JNTO 公布的两起案例为 ¥7.5 million 和 ¥10 million", "JNTO"],
      ],
    },
    note: (
      <>
        最后确认：{LAST}。出处：
        <a href={MHLW_SURVEY_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省 外国患者接收医疗机构实况调查（2025 年度，2026 年 3 月公布，日文）</a>、
        <a href={MHLW_FEE_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省 2026 年度诊疗报酬修订（初诊费 291 点，日文）</a>和
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身体不适时的就医指南</a>。
        每次就诊的日元费用为 291 点乘以每点单价；未结清医疗费用的数据涵盖所有外国患者，包括在日居民。
      </>
    ),
  },
  sick: {
    label: "医疗费用",
    h2: "没有保险在日本生病会怎样？",
    intro: (
      <>
        全部费用由你自己承担。救护车免费，但没有海外旅游保险的游客可能在每次诊疗后被收取全额费用，JNTO 公布的两起住院案例为 ¥7.5 million 和
        ¥10 million。加入日本健康保险的居民在窗口支付 30%。
      </>
    ),
    table: {
      headers: ["步骤", "没有旅游保险时", "出处"],
      rows: [
        ["要点", "当场自行支付全部费用（100%）；如果有免垫付服务的旅游保险，窗口无需付款", "JNTO、东京都"],
        ["救护车（拨打 119）", "免费。不能选择送往哪家医院", "外务省、JNTO"],
        ["挂号时", "看病前先询问大致的医疗费用", "JNTO"],
        ["诊所或门诊", "可能在每次诊疗后被收取全额费用。加入日本健康保险的居民支付 30%，没带保险证则支付 100%", "JNTO、东京都"],
        ["付款方式", "只有大型医院接受信用卡付款，诊所一般只接受现金。药费在药店另外支付", "JNTO"],
        ["住院、手术和回国航班", "¥7.5 million（自行车碰撞，住院 19 天）和 ¥10 million（心肌梗死，45 天），两起都包含医生陪同和商务舱回国航班", "JNTO（Tokio Marine International Assistance 案例）"],
        ["怀孕和分娩", "旅游保险不保障围产期医疗，而围产期医疗费用可能很高", "JNTO"],
        ["拖欠医疗费用", "今后可能被拒绝入境日本（JNTO）；下次入境时审查可能更严格（厚生劳动省）", "JNTO、厚生劳动省"],
      ],
    },
    note: (
      <>
        最后确认：{LAST}。出处：
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身体不适时的就医指南</a>、
        <a href={JNTO_TRAVEL_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>JNTO 日本旅游保险说明</a>、
        <a href={MOFA_LIVING_PDF_URL} target="_blank" rel={PLAIN_REL}>外务省 日本生活指南（救护车）</a>、
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>东京都 医疗保险</a>和
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生劳动省</a>。
        如果可能需要先付款再理赔，请准备一些日元现金（
        <Link href="/zh-cn/guides/money/how-much-yen-to-bring-japan">日本旅游带多少日元现金</Link>）和能在日本 ATM 使用的卡（
        <Link href="/guides/money/atms-in-japan" hrefLang="en">日本 ATM 使用说明（英文）</Link>）。
      </>
    ),
    cta: "获取日本旅游的 SafetyWing 报价 →",
  },
  price: {
    label: "保费",
    h2: "购买 2 周的日本旅游保险需要多少钱？",
    intro: (
      <>
        10～39 岁买 2 周约 US$31：SafetyWing Essential 的 14 天报价为 US$31.36，40～49 岁为 US$51.38，60～69 岁为 US$109.48。以上是
        SafetyWing 试算器的报价，条件为固定日期 2027 年 1 月 10～23 日、以美元计价、不加购附加保障、不含美国地区保障；保费按天计算，行程更短或更长时按比例增减。
      </>
    ),
    table: {
      headers: ["行程天数和年龄", "SafetyWing Essential", "计算依据"],
      rows: [
        ["要点：2 周，10～39 岁", "US$31.36", "每天 US$2.24，一次付清"],
        ["2 周，40～49 岁", "US$51.38", "每天 US$3.67"],
        ["2 周，50～59 岁", "US$80.64", "每天 US$5.76"],
        ["2 周，60～69 岁", "US$109.48", "每天 US$7.82；Essential 可投保至 69 岁"],
        ["1 周，10～39 岁", "US$15.68", "固定日期，一次付清"],
        ["10 天，10～39 岁", "US$22.40", "固定日期，一次付清"],
        ["3 周，10～39 岁", "US$47.04", "固定日期，一次付清"],
        ["4 周，10～39 岁", "US$62.72", "与公布的 4 周价格相同"],
        ["最短和最长保险期限", "5 天至 364 天", "SafetyWing FAQ"],
      ],
    },
    cta: "向 SafetyWing 查询你的保费 →",
    note: (
      <>
        最后确认：{LAST}（SafetyWing 保费试算器，Essential，“指定日期一次付清（pay in full for specific dates）”）。出处：
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>和
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。实际报价取决于出行日期和年龄。
      </>
    ),
    after: (
      <>
        除了保费，还要对比保障内容。亲子出行、长期停留、滑雪旅行，或者预付预订较多的行程适合哪种保单，请看{" "}
        <Link href="/zh-cn/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
          日本旅游保险推荐
        </Link>
        ；多数读者最后在两家保险公司之间选择，两者的并列对比请看{" "}
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en">日本旅游 SafetyWing vs Heymondo（英文）</Link>。
      </>
    ),
  },
  cover: {
    label: "检查清单",
    h2: "日本旅游保险应该保障哪些项目？",
    intro: (
      <>
        医疗保障额度至少为 ¥10 million（1,000 万日元），并把紧急转运回国列为单独项目。这是外务省对数字游民签证要求的金额，也是 JNTO
        心肌梗死案例的金额。其次，如果预付了很多费用就加上行程取消保障，如果要去滑雪就确认滑雪相关条款。只在官方资料公布金额时才列出金额；最后一列是
        SafetyWing Essential 自己公布的保障内容，供对比。
      </>
    ),
    table: {
      headers: ["保障项目", "建议额度", "依据（官方资料）", "SafetyWing Essential"],
      rows: [
        ["医疗和住院（必备）", "¥10 million 以上", "外务省数字游民签证的最低额度为 ¥10 million；JNTO 的心肌梗死案例为 ¥10 million；JNTO 介绍的入境后购买方案，医疗费用最高保障 ¥10 million。", "额度 US$250,000（Essential）"],
        ["紧急转运和回国航班", "与医疗分开的单独项目", "JNTO 的两起案例（¥7.5 million 和 ¥10 million）总额都包含医生陪同和商务舱回国航班。", "终身 US$100,000"],
        ["支付医院费用", "免垫付服务或医院直接结算", "JNTO：只有大型医院接受信用卡付款，诊所一般只接受现金；有免垫付服务的保险，当天无需付款。", "先付款再理赔；可申请医院直接结算"],
        ["行程取消", "已预付且无法退款的金额", "没有官方数字。请按不可退款的酒店、行程和铁路周游券金额设定额度。", "Essential 未列出；Complete 每次行程 US$300"],
        ["行李和随身物品丢失", "单件额度高于你最贵重的物品", "没有官方数字。除了总额，还要把单件上限与手机或相机的价格对比。", "单件 US$500，每份保单 US$3,000"],
        ["双板和单板滑雪", "条款写明正规雪道内和搜救", "没有官方数字。很多保单不保雪道外和直升机滑雪；SafetyWing 不保雪道外。", "承保在正规雪道内滑雪；不承保雪道外滑雪"],
        ["既往病症和怀孕", "向保险公司取得书面确认", "JNTO 提醒旅游保险不保障围产期医疗，而围产期医疗费用可能很高。", "不保障（既往病症、孕产医疗）"],
      ],
    },
    note: (
      <>
        最后确认：{LAST}。出处：
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>外务省 数字游民</a>、
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身体不适时的就医指南</a>、
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>观光厅</a>、
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>和
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。
        要去滑雪？各保险公司对正规雪道内、雪道外和救援的条款，整理在
        <Link href="/zh-cn/guides/money/japan-ski-travel-insurance">日本滑雪保险推荐</Link>。
      </>
    ),
    cta: "查看 SafetyWing 医疗保障 →",
  },
  hospitals: {
    label: "在医院",
    h2: "外国人在日本的医院能用旅游保险吗？",
    paras: [
      <>
        可以。日本的医院和诊所都接诊外国游客，商业旅游保险的赔付方式有两种：通过免垫付服务，当天无需付款；或者你先付款，再申请理赔。JNTO
        提醒部分保险公司要求先付款；SafetyWing 采用先付款再理赔，可申请医院直接结算。
      </>,
      <>
        JNTO 的<a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>医疗机构搜索</a>
        功能可以按照服务语言和可使用的银行卡筛选医疗机构，Japan Visitor Hotline（050-3816-2787）全年 24 小时提供英语、中文和韩语服务。叫救护车请拨
        119。{CHK}确认。
      </>,
    ],
  },
  ski: {
    label: "滑雪旅行",
    h2: "日本旅游保险保滑雪吗？",
    paras: [
      <>
        大多只承保在正规雪道内滑雪。SafetyWing 的 FAQ 把双板和单板滑雪列为保障项目，但不承保雪道外滑雪，也不承保违反当地滑雪学校或主管部门指示的滑雪行为。滑雪旅行前，请确认保险条款是否涵盖以下三项：正规雪道内滑雪、雪道外滑雪和搜救。{CHK}确认。
      </>,
      <>
        要去二世谷、白马或野泽？
        <Link href="/zh-cn/guides/money/japan-ski-travel-insurance">日本滑雪保险推荐</Link>
        逐家对比了这些条款。
      </>,
    ],
  },
  timing: {
    label: "购买时机",
    h2: "外国人到了日本以后还能买旅游保险吗？",
    paras: [
      <>
        可以。JNTO 表示入境日本后购买的商业医疗保险，也能在停留期间提供足够保障，并有医疗费用最高保障 ¥10 million 的方案；SafetyWing
        无论你是否已经出境都可以购买。保单生效前已经发生的情况不在保障范围内。{CHK}确认。
      </>,
      <>
        如果需要行程取消保障，请在预订酒店和行程时就购买，因为保险只保障保单生效后发生的情况。如果不需要行程取消保障，请在出发前购买，让航班和抵达当天也处于保障范围内。
      </>,
    ],
  },
  data: {
    label: "出发之前",
    h2: "联系保险公司援助热线需要手机上网吗？",
    para: (
      <>
        需要，能上网会方便很多：SafetyWing 通过在线聊天提供客服服务，理赔也在网上申请，JNTO 的医疗机构搜索也是网页。抵达前先设置好 eSIM，抵达机场后即可使用这两项服务。
      </>
    ),
    lead: "旅途中使用的日本 eSIM：",
  },
  faqHeading: "日本旅游保险常见问题",
  faq,
  related: [
    { href: "/zh-cn/guides/money/best-travel-insurance-japan", title: "日本旅游保险推荐 2026：价格与保障比较" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅游 SafetyWing vs Heymondo（英文）" },
    { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "日本滑雪保险推荐 2026：雪道外保不保，US$62.72 起" },
    { href: "/zh-cn/guides/money/japan-travel-budget", title: "去日本旅游要多少钱？2026 日本旅游预算与每天费用" },
    { href: "/guides/money", title: "日本货币与支付指南一览（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnJapanTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="出发之前"
          heading="出发之前：手机上网与机场列车"
          intro="保险是为旅途中出问题准备的，下面这些则是为抵达当天准备的：用于联系保险公司援助热线、查询 JNTO 医疗机构信息的手机上网套餐，以及可预订指定席的机场列车。"
          items={insuranceTripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "拨打保险公司援助热线、用 JNTO 搜索医院、发送理赔用照片，从抵达那一刻起都需要手机上网。",
            },
            {
              label: "成田特快（N'EX）往返车票",
              ctaLabel: "查看 N'EX 往返票 →",
              why: "抵达成田机场后，可乘坐全车指定席列车前往东京、新宿或横滨，和保险一起在出发前付款。",
            },
            {
              label: "京成 Skyliner 车票",
              ctaLabel: "查看 Skyliner 车票 →",
              why: "如果酒店在上野、浅草一带，这是从成田出发更快的列车。",
            },
            {
              label: "JR HARUKA 机场特急车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "抵达关西机场：前往京都、新大阪和天王寺的 JR 列车。Klook 商品页面注明只售给持非日本护照、盖有短期停留（Temporary Visitor）章的旅客。",
            },
          ])}
        />
      }
    />
  );
}
