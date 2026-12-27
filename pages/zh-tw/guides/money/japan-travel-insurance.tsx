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
 * Traditional Chinese (Taiwan) edition of /guides/money/japan-travel-insurance (task
 * jtk-20261227-TR01). The same sections, tables, figures, check dates (22 Dec 2026), SafetyWing link
 * and Klook products as the English page; the layout is components/JapanTravelInsuranceIntl.tsx.
 *
 * Title: 日本旅遊 + 旅平險 + 需要保嗎 + 醫療費用 (Taiwanese results such as funliday call travel
 * insurance 旅平險 / 不便險), checked 26 Dec 2026. "日本旅遊保險推薦" stays with
 * best-travel-insurance-japan.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/japan-travel-insurance";
const CHK = dateLabel("2026-12-22", LOCALE);
const CALC = dateLabel("2026-12-22", LOCALE);
const LAST = dateLabel("2026-12-22", LOCALE);
const L = { color: "var(--red)", fontWeight: 700 } as const;

const TITLE = "日本旅遊旅平險需要保嗎？2026 規定與醫療費用";
const H1 = "日本旅遊旅平險需要保嗎？2026 規定、醫療費用與保費";
const DESC =
  "日本旅遊旅平險需要保嗎？以觀光身分入境不強制投保，但 JNTO 強烈建議投保：沒有保險的旅客須自付全額醫療費用，公布的案例最高 ¥10 million（1,000 萬日圓）。";

const faq = [
  {
    q: "去日本旅遊需要保旅遊保險嗎？",
    a: `以觀光客身分入境不需要：外務省對 74 個國家與地區的免簽入境沒有保險條件。但仍建議投保。JNTO 表示強烈建議所有赴日旅客投保旅遊保險，未投保的旅客可能須自行負擔全額醫療費用，JNTO 並公布了 ¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓）的案例。${CHK}確認。`,
  },
  {
    q: "去日本旅遊一定要保旅遊保險嗎？",
    a: `免簽入境的觀光客不必。只有部分簽證強制投保：外務省要求「觀光、休養目的長期停留」簽證提供商業醫療旅遊保險的投保證明，數位遊牧簽證則須有 ¥10 million 以上的醫療保障。其他簽證請依您申請的大使館或辦事處公布的文件清單辦理。${CHK}確認。`,
  },
  {
    q: "觀光客在日本看病要多少錢？",
    a: `觀光客沒有統一的收費標準。厚生勞動省 2025 年的調查中，84.9% 的醫院向自費就醫者收費時，以全國診療報酬點數為基準，每點收費不超過 ¥10，因此光是初診費（291 點）就約 ¥2,910，檢查與藥費另計；外國病患認證醫院多半每點收取超過 ¥10。JNTO 的住院案例為 ¥7.5 million 與 ¥10 million。${CHK}確認。`,
  },
  {
    q: "日本旅遊保險投保 2 週要多少錢？",
    a: `SafetyWing Essential 的 14 天報價為 10～39 歲 US$31.36、40～49 歲 US$51.38、50～59 歲 US$80.64、60～69 歲 US$109.48，條件為固定日期 2027 年 1 月 10～23 日、不加購附加保障，於${CALC}取得報價。10～39 歲 1 週為 US$15.68，4 週為 US$62.72。`,
  },
  {
    q: "外國人抵達日本後還能投保旅遊保險嗎？",
    a: `可以。JNTO 表示入境日本後投保的商業醫療保險，也能在停留期間提供足夠保障，並有醫療費用最高保障 ¥10 million 的方案；SafetyWing 無論是否已經出發，都能投保。保單生效前已發生的事故或疾病不在保障範圍內。${CHK}確認。`,
  },
];

const copy: JapanTravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本旅遊旅平險需要保嗎" }],
  updatedPrefix: (label) => `更新於 ${label}`,
  heroSubtitle: (
    <>
      日本是否要求投保旅遊保險（旅平險）、沒有保險時醫療費用可能有多高，以及投保前該確認哪些保障，本文均整理自日本政府機關的官方資訊。
    </>
  ),
  badges: ["外務省、厚生勞動省、觀光廳與 JNTO 資料", "規定、費用與保障內容"],
  notAdvice: (
    <>
      本文僅提供一般資訊，<strong>並非保險或出入境建議。</strong>請自行確認保單條款與您的簽證條件。
      <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} style={{ color: "var(--text)", fontWeight: 600 }}>SafetyWing</a> 與
      Klook 連結為聯盟連結，我們可能獲得佣金，您支付的金額不變。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免責聲明（英文）→</Link>
    </>
  ),
  quick: {
    label: "快速回答",
    answer: (
      <>
        <strong>不需要：以免簽身分短期赴日旅遊，並未強制投保旅遊保險。</strong>外務省對 74 個國家與地區的免簽入境沒有保險條件。但 JNTO
        表示強烈建議所有赴日旅客投保旅遊保險，日本的大使館也表示強烈建議投保，因為沒有保險的旅客須支付全額費用；JNTO 公布的兩起住院案例為{" "}
        <strong>¥7.5 million（750 萬日圓）</strong>與 <strong>¥10 million（1,000 萬日圓）</strong>。投保 2 週的保費約{" "}
        <strong>US$31</strong>（SafetyWing Essential，10～39 歲 US$31.36、40～49 歲 US$51.38，{CALC}報價）。
      </>
    ),
    swCta: "依旅遊日期查看 SafetyWing →",
    next: (
      <>
        <strong>準備挑選保單了嗎？</strong>依旅行類型、價格與醫療額度比較，請看{" "}
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={L}>日本旅遊保險推薦 →</Link>
      </>
    ),
  },
  mandatory: {
    label: "規定",
    h2: "去日本旅遊一定要保旅遊保險嗎？",
    intro: (
      <>
        免簽入境的觀光客不必投保，入境日本時也不會查驗是否投保。有兩類簽證規定必須投保：「觀光、休養目的長期停留」簽證，以及要求醫療保障 ¥10
        million（1,000 萬日圓）以上的數位遊牧簽證。日本的大使館表示，旅遊保險雖非強制要求，但仍強烈建議投保，因為在日本就醫可能非常昂貴。觀光廳在機場針對
        3,069 名旅客進行調查（2023 年 10 月至 2024 年 2 月），約 73% 已投保商業醫療保險，約 4% 在旅途中生病或受傷。
      </>
    ),
    table: {
      headers: ["您的情況", "是否強制？", "官方資料內容", "出處"],
      rows: [
        ["免簽觀光客（多數最長 90 天）", "入境不強制，強烈建議投保", "外務省的免簽名單（74 個國家與地區）沒有保險條件。厚生勞動省強烈建議投保商業醫療保險。", "外務省、厚生勞動省"],
        ["「觀光、休養目的長期停留」簽證", "強制", "申請時須提供涵蓋停留期間身故、傷害及疾病保障的商業醫療旅遊保險證明，申請人及同行配偶均須提出投保證明。", "外務省"],
        ["數位遊牧簽證（含配偶或子女）", "強制，醫療保障最低 ¥10 million", "須提供涵蓋身故、傷害或疾病的保險證明，醫療保障須達 JPY 10 million（1,000 萬日圓）以上。", "外務省"],
        ["以居民身分停留超過 3 個月", "須加入日本健康保險", "停留超過 3 個月的外國人必須加入日本健康保險；加保者就醫時自行負擔 30%。", "東京都"],
        ["只靠信用卡附帶的旅遊保險", "可以，但要確認額度", "沒有規定禁止。請將信用卡附帶保險的醫療保障額度及緊急後送保障，和 JNTO 的 ¥10 million 案例比較，並確認是否須以該卡支付旅費。", "JNTO（案例金額）"],
      ],
    },
    note: (
      <>
        最後確認：{LAST}。出處：
        <a href={MOFA_NOVISA_URL} target="_blank" rel={PLAIN_REL}>外務省 免簽入境</a>、
        <a href={MOFA_LONGSTAY_URL} target="_blank" rel={PLAIN_REL}>外務省 觀光、休養目的長期停留</a>、
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>外務省 數位遊牧</a>、
        <a href={EMBASSY_US_URL} target="_blank" rel={PLAIN_REL}>日本駐美大使館 旅遊保險</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省</a>、
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>觀光廳</a>、
        <a href={JTA_SURVEY_URL} target="_blank" rel={PLAIN_REL}>觀光廳 訪日旅客醫療調查（2024）</a>與
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>東京都</a>。
        如果您申請的簽證要求投保，SafetyWing 的 FAQ 表示無法保證其方案符合特定簽證的要求，請將保單條款與領事館公布的文件清單逐項比對。
      </>
    ),
    cta: "不強制但建議投保：查看 SafetyWing →",
  },
  visa: {
    label: "簽證",
    h2: "申請日本簽證需要旅遊保險嗎？",
    paras: [
      <>
        只有部分簽證需要。外務省要求「觀光、休養目的長期停留」簽證提供商業醫療旅遊保險的投保證明，數位遊牧簽證則須有 ¥10 million
        以上的醫療保障。免簽觀光客不需要。其他簽證請依您申請的大使館或辦事處公布的文件清單辦理。
      </>,
      <>
        信用卡附帶的保險，只要額度足夠也算是旅遊保險。每張卡的權益不同，依靠卡片保險之前，請確認自己卡片的醫療額度、緊急後送項目，以及機票是否須以該卡支付。
      </>,
    ],
  },
  visit: {
    label: "醫療費用",
    h2: "觀光客在日本看病要多少錢？",
    intro: (
      <>
        觀光客沒有統一的收費標準：由各醫院自行決定，多數醫院向未投保的旅客收費時，以日本全國診療報酬點數為基準，每點不超過 ¥10。以此計算，光是初診費就約
        ¥2,910，檢查、影像檢查與藥費另計；外國病患認證醫院多半每點收取超過 ¥10。住院的費用則高得多：JNTO 的兩起案例為 ¥7.5
        million（750 萬日圓）與 ¥10 million（1,000 萬日圓）。
      </>
    ),
    table: {
      headers: ["項目", "費用或規則", "出處"],
      rows: [
        ["重點", "觀光客沒有統一的收費標準。多數醫院向未投保的旅客收費時，以日本全國診療報酬點數為基準，每點不超過 ¥10，因此光是初診費就約 ¥2,910，檢查、影像檢查與藥費另計", "厚生勞動省（2025 年調查、2026 年診療報酬）"],
        ["初診費", "291 點：每點 ¥10 為 ¥2,910，每點 ¥20 為 ¥5,820", "厚生勞動省 2026 年度診療報酬修訂"],
        ["醫院如何訂定自費診療價格", "超過 90% 以診療報酬點數「1 點 = X 日圓」計價；5,461 家醫院中 84.9% 每點收取 ¥10 以下", "厚生勞動省調查（2025 年 9 月資料）"],
        ["具備外國病患受理體制的醫院", "收費較高：都道府縣指定醫院中超過 20%、JMIP／JIH 認證醫院中約 70% 每點收取超過 ¥10", "厚生勞動省調查"],
        ["外國病患欠繳的醫療費用", "每位病患的金額中位數為 ¥15,000；70.9% 在 ¥50,000 以下；最高為 ¥17,766,433（2,980 家醫院中的 469 家，2025 年 9 月）", "厚生勞動省調查"],
        ["住院、手術與返國班機", "JNTO 公布的兩起案例為 ¥7.5 million 與 ¥10 million", "JNTO"],
      ],
    },
    note: (
      <>
        最後確認：{LAST}。出處：
        <a href={MHLW_SURVEY_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省 外國病患受理醫療機構實態調查（2025 年度，2026 年 3 月公布，日文）</a>、
        <a href={MHLW_FEE_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省 2026 年度診療報酬修訂（初診費 291 點，日文）</a>與
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身體不適時的就醫指南</a>。
        每次看診的日圓金額為 291 點乘以每點單價；欠繳醫療費用的數據涵蓋所有外國病患，包含在日居民。
      </>
    ),
  },
  sick: {
    label: "醫療費用",
    h2: "沒有保險在日本生病會怎樣？",
    intro: (
      <>
        所有醫療費用均須自行負擔。救護車免費，但沒有海外旅遊保險的旅客可能在每次診療後被收取全額費用，JNTO 公布的兩起住院案例為 ¥7.5 million 與
        ¥10 million。加入日本健康保險的居民就醫時自行負擔 30%。
      </>
    ),
    table: {
      headers: ["步驟", "沒有旅遊保險時", "出處"],
      rows: [
        ["重點", "當天須自行負擔 100% 的費用；若有免墊付服務的旅遊保險，櫃台不需付款", "JNTO、東京都"],
        ["救護車（撥打 119）", "免費，但無法自行指定送往哪家醫院", "外務省、JNTO"],
        ["掛號時", "就診前先詢問預估的醫療費用", "JNTO"],
        ["診所或門診", "可能在每次診療後被收取全額費用。加入日本健康保險的居民自行負擔 30%，未攜帶日本的健康保險證，則須自行負擔 100% 的費用", "JNTO、東京都"],
        ["付款方式", "只有大型醫院接受信用卡付款，診所大多只收現金。藥費須另外在藥局支付", "JNTO"],
        ["住院、手術與返國班機", "¥7.5 million（自行車碰撞，住院 19 天）與 ¥10 million（心肌梗塞，45 天），兩起案例的費用都包含醫師陪同及搭乘商務艙返國的費用", "JNTO（Tokio Marine International Assistance 案例）"],
        ["懷孕與生產", "旅遊保險不保障周產期醫療，而周產期醫療費用可能很高", "JNTO"],
        ["欠繳醫療費用", "日後可能遭日本拒絕入境（JNTO）；下次入境時審查可能更嚴格（厚生勞動省）", "JNTO、厚生勞動省"],
      ],
    },
    note: (
      <>
        最後確認：{LAST}。出處：
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身體不適時的就醫指南</a>、
        <a href={JNTO_TRAVEL_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>JNTO 日本旅遊保險說明</a>、
        <a href={MOFA_LIVING_PDF_URL} target="_blank" rel={PLAIN_REL}>外務省 日本生活指南（救護車）</a>、
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>東京都 醫療保險</a>與
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省</a>。
        如果可能需要先自行付款，再申請理賠，請事先準備一些日圓現金（
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan">去日本要換多少日幣</Link>）與可在日本 ATM 提款的卡片（
        <Link href="/guides/money/atms-in-japan" hrefLang="en">日本 ATM 使用說明（英文）</Link>）。
      </>
    ),
    cta: "查詢 SafetyWing 的日本旅遊保費 →",
  },
  price: {
    label: "保費",
    h2: "日本旅遊保險投保 2 週要多少錢？",
    intro: (
      <>
        10～39 歲投保 2 週，保費約 US$31：SafetyWing Essential 的 14 天報價為 US$31.36，40～49 歲為 US$51.38，60～69 歲為 US$109.48。以上是
        SafetyWing 保費試算工具的報價，條件為固定日期 2027 年 1 月 10～23 日、以美元計價、不加購附加保障、不含美國地區保障；保費按天計算，旅行天數較短或較長時依比例增減。
      </>
    ),
    table: {
      headers: ["旅行天數與年齡", "SafetyWing Essential", "計算依據"],
      rows: [
        ["重點：2 週，10～39 歲", "US$31.36", "每天 US$2.24，一次付清"],
        ["2 週，40～49 歲", "US$51.38", "每天 US$3.67"],
        ["2 週，50～59 歲", "US$80.64", "每天 US$5.76"],
        ["2 週，60～69 歲", "US$109.48", "每天 US$7.82；Essential 可投保至 69 歲"],
        ["1 週，10～39 歲", "US$15.68", "固定日期，一次付清"],
        ["10 天，10～39 歲", "US$22.40", "固定日期，一次付清"],
        ["3 週，10～39 歲", "US$47.04", "固定日期，一次付清"],
        ["4 週，10～39 歲", "US$62.72", "與公布的 4 週價格相同"],
        ["最短與最長投保期間", "5 天至 364 天", "SafetyWing FAQ"],
      ],
    },
    cta: "向 SafetyWing 查詢您的保費 →",
    note: (
      <>
        最後確認：{LAST}（SafetyWing 保費試算工具，Essential，「指定日期一次付清（pay in full for specific dates）」）。出處：
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>與
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。實際報價依旅遊日期與年齡而定。
      </>
    ),
    after: (
      <>
        除了保費，也要比較保障內容。親子旅行、長期停留、滑雪旅行，或事先付款的預訂較多的行程適合哪一種保單，請看本站的{" "}
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
          日本旅遊保險推薦
        </Link>
        ；多數讀者最後會在兩家保險公司之間做選擇，兩家的比較請看{" "}
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en">日本旅遊 SafetyWing vs Heymondo（英文）</Link>。
      </>
    ),
  },
  cover: {
    label: "檢查清單",
    h2: "日本旅遊保險應該保障哪些項目？",
    intro: (
      <>
        醫療保障額度至少 ¥10 million（1,000 萬日圓），並將緊急醫療後送及返國運送列為獨立保障項目。這是外務省對數位遊牧簽證要求的金額，也是 JNTO
        心肌梗塞案例的金額。接著，如果行程有多筆預付款，應加上旅程取消保障；若要滑雪，就確認滑雪相關條款。只有在官方資料公布金額時才列出金額；最後一欄列出 SafetyWing
        Essential 公布的保障內容，供比較。
      </>
    ),
    table: {
      headers: ["保障項目", "建議額度", "依據（官方資料）", "SafetyWing Essential"],
      rows: [
        ["醫療與住院（必備）", "¥10 million 以上", "外務省數位遊牧簽證的最低額度為 ¥10 million；JNTO 的心肌梗塞案例為 ¥10 million；JNTO 介紹的入境後投保方案，醫療費用最高保障 ¥10 million。", "額度 US$250,000（Essential）"],
        ["緊急後送與返國班機", "與醫療分開的獨立項目", "JNTO 的兩起案例（¥7.5 million 與 ¥10 million）總額都包含醫師陪同及搭乘商務艙返國的費用。", "終身 US$100,000"],
        ["支付醫院費用", "免墊付服務或醫院直接請款", "JNTO：只有大型醫院接受信用卡付款，診所大多只收現金；有免墊付服務的保險，就診當天無須自行付款。", "先自行付款，再申請理賠；也可申請由醫院直接向保險公司請款"],
        ["旅程取消", "已預付且無法退款的金額", "沒有官方數字。請依不可退款的飯店、行程與鐵路周遊券金額設定額度。", "Essential 未列出；Complete 每趟 US$300"],
        ["行李與隨身物品遺失", "每件物品的理賠額度應高於您最貴重物品的價值", "沒有官方數字。除了總額，也要確認單件理賠上限是否足以涵蓋手機或相機的價格。", "每件 US$500，每份保單 US$3,000"],
        ["滑雪與單板滑雪", "條款明載雪道內滑雪與搜救", "沒有官方數字。許多保單不承保雪道外滑雪及直升機滑雪；SafetyWing 不承保雪道外滑雪。", "承保雪道內滑雪；不承保雪道外滑雪"],
        ["既有疾病與懷孕", "以書面向保險公司確認", "JNTO 提醒旅遊保險不保障周產期醫療，而周產期醫療費用可能很高。", "不承保（既有疾病、孕產醫療）"],
      ],
    },
    note: (
      <>
        最後確認：{LAST}。出處：
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>外務省 數位遊牧</a>、
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO 身體不適時的就醫指南</a>、
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>觀光廳</a>、
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>與
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。
        要滑雪或玩單板？各保險公司對雪道內滑雪、雪道外滑雪與搜救的條款，整理在本站的
        <Link href="/zh-tw/guides/money/japan-ski-travel-insurance">日本滑雪旅遊保險推薦</Link>。
      </>
    ),
    cta: "查看 SafetyWing 醫療保障 →",
  },
  hospitals: {
    label: "在醫院",
    h2: "外國人在日本的醫院能使用旅遊保險嗎？",
    paras: [
      <>
        可以。日本的醫院與診所都會為外國旅客看診，商業旅遊保險的理賠方式有兩種：透過免墊付醫療費用服務，就診當天無須自行付款；或由您先自行付款，再申請理賠。JNTO
        提醒部分保險公司要求先付款；SafetyWing 採先自行付款，再申請理賠，也可申請由醫院直接向保險公司請款。
      </>,
      <>
        JNTO 的<a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>醫療機構搜尋服務</a>
        ，可依服務語言及接受的信用卡篩選醫療機構，Japan Visitor Hotline（050-3816-2787）全年 24 小時以英文、中文與韓文提供服務。叫救護車請撥
        119。{CHK}確認。
      </>,
    ],
  },
  ski: {
    label: "滑雪旅行",
    h2: "日本旅遊保險有保滑雪嗎？",
    paras: [
      <>
        多半只承保雪道內滑雪。SafetyWing 的 FAQ 將滑雪與單板滑雪列為承保項目，但不承保雪道外滑雪，也不承保違反當地滑雪學校或主管機關指示的滑雪活動。滑雪旅行前，任何保單都請確認三項條款：雪道內滑雪、雪道外滑雪與搜救。{CHK}確認。
      </>,
      <>
        要去二世谷、白馬或野澤嗎？本站的
        <Link href="/zh-tw/guides/money/japan-ski-travel-insurance">日本滑雪旅遊保險推薦</Link>
        逐一比較了這些條款。
      </>,
    ],
  },
  timing: {
    label: "投保時機",
    h2: "外國人抵達日本後還能投保旅遊保險嗎？",
    paras: [
      <>
        可以。JNTO 表示入境日本後投保的商業醫療保險，也能在停留期間提供足夠保障，並有醫療費用最高保障 ¥10 million 的方案；SafetyWing
        無論是否已經出發，都能投保。保單生效前已發生的事故或疾病不在保障範圍內。{CHK}確認。
      </>,
      <>
        如果需要旅程取消保障，請在預訂飯店與行程時就投保，因為保險只承保保單生效後發生的事故。否則請在出發前投保，讓航班與抵達當天也在保障範圍內。
      </>,
    ],
  },
  data: {
    label: "出發之前",
    h2: "聯絡保險公司的緊急救援專線需要行動數據嗎？",
    para: (
      <>
        需要，有行動數據會方便得多：SafetyWing 透過線上即時聊天提供客服服務，理賠也在線上申請，JNTO 的醫療機構搜尋服務也是網頁。抵達前先設定好 eSIM，抵達機場後即可使用這些服務。
      </>
    ),
    lead: "旅途中使用的日本 eSIM：",
  },
  faqHeading: "日本旅遊保險常見問題",
  faq,
  related: [
    { href: "/zh-tw/guides/money/best-travel-insurance-japan", title: "日本旅遊保險推薦 2026：價格與保障比較" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅遊 SafetyWing vs Heymondo（英文）" },
    { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪 旅遊保險推薦 2026：單板、雪道外與北海道親子滑雪" },
    { href: "/zh-tw/guides/money/japan-travel-budget", title: "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理" },
    { href: "/guides/money", title: "日本金錢與付款指南一覽（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwJapanTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="出發之前"
          heading="出發之前：行動數據與機場列車"
          intro="保險是為旅途中出狀況而準備，以下這些則是為抵達當天準備：用來聯絡保險公司救援專線、使用 JNTO 醫療機構搜尋服務所需的行動數據，以及機場列車的指定席車票。"
          items={insuranceTripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "撥打保險公司救援專線、用 JNTO 搜尋醫院、傳送理賠用照片，從抵達日本的那一刻起就需要行動數據。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "抵達成田機場後，可搭乘指定席列車前往東京、新宿或橫濱，也可以在出發前與保險一併付款。",
            },
            {
              label: "京成 Skyliner 車票",
              ctaLabel: "查看 Skyliner 車票 →",
              why: "如果飯店在上野、淺草一帶，這是從成田出發較快的列車。",
            },
            {
              label: "JR HARUKA 機場特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場：前往京都、新大阪與天王寺的 JR 列車。Klook 商品頁面載明，此商品僅販售給持非日本護照，且護照上蓋有短期停留（Temporary Visitor）章的旅客。",
            },
          ])}
        />
      }
    />
  );
}
