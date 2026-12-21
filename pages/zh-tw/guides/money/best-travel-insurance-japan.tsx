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
 * Traditional Chinese edition of /guides/money/best-travel-insurance-japan (task jtk-20261216-TR02).
 * The same sections, tables, figures, check dates, SafetyWing link and Klook products as the English
 * page; the layout is components/TravelInsuranceIntl.tsx.
 *
 * Title: "日本旅遊保險推薦" (Taiwan / Hong Kong). Taiwan's everyday terms 旅平險 and 不便險 appear once
 * each, as definitions; no Taiwanese insurer or product is added. Terms: 海外醫療, 緊急救援, 行李延誤.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/best-travel-insurance-japan";
const CALC = dateLabel("2026-11-09", LOCALE);
const CHK = dateLabel("2026-12-04", LOCALE);
const L = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "日本旅遊保險推薦 2026：價格與保障比較";
const H1 = "日本旅遊保險推薦（2026）：各家保險價格與保障比較";
const DESC =
  "日本旅遊保險推薦：觀光入境不強制投保，但看病費用須全額自付。SafetyWing 7 天 US$15.68 起，與 Heymondo 等比較。";

const faq = [
  {
    q: "去日本旅遊需要保險嗎？",
    a: `觀光入境不強制投保，但建議投保。外務省對 74 個國家與地區的免簽入境沒有保險條件，但日本厚生勞動省強烈建議投保商業醫療保險；旅客不在日本公共健康保險的保障範圍內，JNTO 公布的住院案例為 ¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓），均含返國班機。${CHK}確認。`,
  },
  {
    q: "日本旅遊保險要多少錢？",
    a: `SafetyWing Essential 在 10～39 歲為 7 天 US$15.68、14 天 US$31.36（60～69 歲 14 天 US$109.48），訂閱制在 10～39 歲為每 4 週 US$62.72。Heymondo 與 World Nomads 不公布價格，依個別行程提供報價。各年齡層價格於${CALC}以 SafetyWing 試算器確認，4 週價格於${CHK}再次確認。`,
  },
  {
    q: "沒有保險在日本看病要多少錢？",
    a: `沒有固定金額：旅客不在日本公共健康保險的保障範圍內，由各醫院自行定價；JNTO 公布的案例為 ¥7.5 million（自行車相撞）與 ¥10 million（心肌梗塞），均含返國班機。保險不含免墊付（由醫院直接向保險公司請款）服務時，可能當場被要求支付全額。${CHK}確認。`,
  },
  {
    q: "外國人可以使用日本的健康保險嗎？",
    a: `觀光客不行。東京都表示外國旅客不在日本公共健康保險的保障範圍內；停留超過 3 個月的外國人必須加入。旅客需要的是商業旅遊保險。${CHK}確認。`,
  },
  {
    q: "花費較高的日本長途旅行，適合哪種旅遊保險？",
    a: `能支付返國班機、並保障已預付費用的保險。JNTO 的 ¥10 million 心肌梗塞案例包含醫師陪同與商務艙返國班機，因此請先確認海外醫療與緊急後送的額度：SafetyWing Essential 為 US$250,000 與 US$100,000，Heymondo 的海外醫療最高 US$10,000,000。已預付的機票與飯店方面，Heymondo 在首次預訂後 7 天內投保，旅程取消最高 US$7,000；SafetyWing Essential 沒有旅程取消保障。${CHK}確認。`,
  },
];

const copy: TravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本旅遊保險推薦" }],
  heroSubtitle: (
    <>
      短期旅行、長期停留或滑雪旅行該買哪一種保險、各要多少錢，以及日本的醫院可能向旅客收多少費用，全部依各保險公司官網與日本公部門資料整理。
    </>
  ),
  badges: ["僅採用公布的價格", "JNTO 與厚生勞動省數據"],
  updatedPrefix: (label) => `更新於 ${label}`,
  notAdvice: (
    <>
      本文僅提供一般資訊，<strong>並非保險建議。</strong>保障內容與價格依年齡、旅行天數、居住國與方案而不同，投保前請閱讀保單條款。SafetyWing
      連結為聯盟連結，我們可能獲得佣金，您支付的金額不變；Heymondo 與 World Nomads 的連結則不是聯盟連結。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免責聲明（英文）→</Link>
    </>
  ),
  productDescription: "總額度 US$250,000 的旅遊醫療保險，每 4 週扣款；公布價格為 10～39 歲。",
  quick: {
    label: "快速回答",
    answer: (
      <>
        <strong>以觀光目的入境日本，並未強制投保旅遊保險</strong>，但旅客不在日本公共健康保險的保障範圍內，JNTO 公布的兩筆醫院帳單達 ¥7.5
        million（750 萬日圓）與 ¥10 million（1,000 萬日圓）。<strong>7～14 天的旅行，SafetyWing Essential 在 10～39 歲為 7 天
        US$15.68、14 天 US$31.36</strong>（60～69 歲 14 天 US$109.48），海外醫療額度 US$250,000，沒有自負額。Heymondo 與 World
        Nomads 不公布價格，依個別行程提供報價。價格於{CALC}以 SafetyWing 試算器確認，4 週價格（US$62.72）於{CHK}再次確認。
      </>
    ),
    swCta: "依旅遊日期查看 SafetyWing 保費 →",
  },
  need: {
    label: "是否必要",
    h2: "去日本旅遊需要保險嗎？",
    paras: [
      <>
        入境時不強制投保，但實際旅遊時有必要投保：外務省對 74 個國家與地區的免簽入境沒有保險條件，但日本厚生勞動省強烈建議投保商業醫療保險，JNTO
        也提醒沒有海外旅遊保險的旅客可能被要求支付全額醫療費用。{CHK}確認。
      </>,
      <>
        哪些簽證要求投保（觀光長期停留、數位遊牧）、積欠醫療費用對入境審查有什麼影響、海外醫療要買多少額度，請看{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>去日本需要旅遊保險嗎（英文）</Link>。出處：
        <a href={MOFA_URL} target="_blank" rel={PLAIN_REL}>外務省 免簽入境</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省</a>、
        <a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO</a>。
      </>,
    ],
  },
  best: {
    label: "保險公司比較",
    h2: "日本旅遊保險推薦哪一家？",
    intro: (
      <>
        對 69 歲以下的大多數旅客，推薦 SafetyWing Essential：三家中只有它公布價格，沒有自負額，幾乎任何國家的居民都能投保。Heymondo
        的海外醫療額度較高並有旅程取消保障；World Nomads Explorer 保障野雪區（backcountry）。
      </>
    ),
    conclusion: (
      <>
        推薦：SafetyWing Essential。海外醫療 US$250,000 且沒有自負額，出生 14 天至 69 歲可投保，也是唯一公布價格的一家（10～39 歲 7
        天 US$15.68）。若已預付高額旅遊費用且需要旅程取消保障，請改選 Heymondo。
      </>
    ),
    headers: ["保險公司", "海外醫療", "旅程取消", "滑雪", "投保年齡", "誰能投保", "1 週（參考）", "官方頁面"],
    rows: [
      ["SafetyWing Essential", "US$250,000，沒有自負額；緊急救援（醫療後送）終身 US$100,000", "未列出（Complete 方案：每趟 US$300）", "壓雪道內；雪道外除外；不含搜索救援", "出生 14 天～69 歲", "幾乎任何國家的居民（北韓、敘利亞、古巴、伊朗除外）；不保障在本國境內的旅程", "US$15.68（10～39 歲）"],
      ["Heymondo", "最高 US$10,000,000；沒有自負額", "首次預訂後 7 天內投保，最高 US$7,000", "方案頁面未提及滑雪；搜索救援最高 US$10,000", "方案頁面未載明", "方案頁面未載明", "不公布價格，僅報價"],
      ["World Nomads", "美國居民：US$125,000（Standard）、US$150,000（Explorer）、US$250,000（Epic）", "美國居民：依方案 US$2,500、US$10,000、US$15,000", "所有方案皆含壓雪道與雪場範圍內；野雪區為 Explorer（美國方案）", "方案頁面未載明", "依居住國：美國、英國、澳洲、加拿大各有網站", "不公布價格，僅報價"],
    ],
    urlLabels: ["SafetyWing FAQ", "heymondo.com", "worldnomads.com（美國）"],
    note: (
      <>
        最後確認：{CHK}，依據 <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>、
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>、
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 方案頁面</a>與
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 美國方案頁面</a>。1 週價格的條件：{CALC}的 SafetyWing
        官方試算器、Essential、指定日期、10～39 歲、美元、無附加保障、不含美國保障；並非個人報價。World Nomads 的額度為美國居民適用。
      </>
    ),
    cta: "查看日本旅遊的 SafetyWing 報價 →",
  },
  byTrip: {
    label: "依旅行類型",
    h2: "您的日本旅行適合哪一種保險？",
    intro: (
      <>
        短期旅行、長期停留、親子旅行與壓雪道滑雪適合 SafetyWing Essential；已預付高額旅遊費用且需要旅程取消保障時，適合 Heymondo；野雪區則適合
        World Nomads Explorer。
      </>
    ),
    headers: ["您的旅行", "方案", "主要保障", "價格參考", "官方頁面", ""],
    rows: [
      ["大多數旅行的推薦", "SafetyWing Essential", "海外醫療 US$250,000、緊急後送 US$100,000、沒有自負額", "14 天 US$31.36（10～39 歲）"],
      ["1～3 週的短期旅行", "SafetyWing Essential，指定日期", "5～364 天的保費一次付清；行李遺失每件 US$500", "7 天 US$15.68、14 天 US$31.36（10～39 歲）"],
      ["長期停留或數位遊牧", "SafetyWing Essential，訂閱制", "每 28 天自動續保，最長 364 天；出國後也能投保", "每 4 週 US$62.72（10～39 歲）；Complete 每月 US$177.50（18～39 歲）"],
      ["在壓雪道進行雙板或單板滑雪", "SafetyWing Essential", "保障雙板與單板滑雪，雪道外除外；Essential 不含搜索救援", "與上方旅行的保費相同（10～39 歲 14 天 US$31.36）"],
      ["野雪區或雪道外", "World Nomads Explorer", "SafetyWing 所有方案都排除雪道外，加購附加保障也一樣", "不公布價格，僅報價"],
      ["帶幼兒的家庭", "SafetyWing Essential", "每位成人可讓 1 名出生 14 天～9 歲的兒童免費納入保障，每組最多 2 名", "成人依年齡計價；上述兒童免費"],
      ["已預付高額旅遊費用（旅程取消保障）", "Heymondo", "海外醫療最高 US$10,000,000；首次預訂後 7 天內投保，旅程取消最高 US$7,000", "不公布價格，僅報價"],
      ["70 歲以上", "取得報價並確認年齡上限", "SafetyWing Essential 的投保年齡上限為 69 歲", "僅報價"],
      ["有既往症", "以書面詢問各保險公司", "SafetyWing 與 Heymondo 都不保障既往症", "僅報價"],
    ],
    urlLabels: ["safetywing.com", "safetywing.com", "safetywing.com", "SafetyWing FAQ", "worldnomads.com", "SafetyWing FAQ", "heymondo.com", "SafetyWing FAQ", "SafetyWing FAQ"],
    skiLink: "滑雪保險指南 →",
    rowCta: "查看 SafetyWing →",
    note: (
      <>
        最後確認：{CHK}，依據 <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>、
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>與
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 方案頁面</a>；7 天與 14 天價格依{CALC}的 SafetyWing
        試算器。World Nomads 依其<a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>美國方案頁面</a>（{CHK}）。有四種情況沒有 SafetyWing
        按鈕，因為 SafetyWing 不符合該需求。報價：<a href={HEYMONDO_URL} target="_blank" rel={PLAIN_REL}>Heymondo</a>、
        <a href={WORLDNOMADS_URL} target="_blank" rel={PLAIN_REL}>World Nomads</a>。
      </>
    ),
  },
  cost: {
    label: "費用",
    h2: "日本旅遊保險要多少錢？",
    intro: (
      <>
        SafetyWing Essential 指定日期一次付清，10～39 歲 7 天 US$15.68、14 天 US$31.36，60～69 歲 14 天 US$109.48。4 週訂閱制在
        10～39 歲為 US$62.72。年齡越高價格越高；Heymondo 與 World Nomads 不公布價格。
      </>
    ),
    table: {
      headers: ["方案", "年齡", "期間", "價格"],
      rows: [
        ["SafetyWing Essential，指定日期", "10～39 歲", "7 天", "US$15.68"],
        ["SafetyWing Essential，指定日期", "10～39 歲", "14 天", "US$31.36"],
        ["SafetyWing Essential，指定日期", "40～49 歲", "14 天", "US$51.38"],
        ["SafetyWing Essential，指定日期", "50～59 歲", "14 天", "US$80.64"],
        ["SafetyWing Essential，指定日期", "60～69 歲", "14 天", "US$109.48"],
        ["SafetyWing Essential，訂閱制", "10～39 歲", "4 週", "US$62.72"],
        ["SafetyWing Essential，訂閱制", "40～49 歲", "4 週", "US$102.76"],
        ["SafetyWing Essential，訂閱制", "50～59 歲", "4 週", "US$161.28"],
        ["SafetyWing Essential，訂閱制", "60～69 歲", "4 週", "US$218.96"],
        ["SafetyWing Essential", "未滿 10 歲", "4 週", "免費：每位成人 1 名，每組最多 2 名"],
        ["SafetyWing Complete", "18～39 歲", "每月，12 個月合約", "US$177.50"],
        ["Adventure Sports 附加保障", "不限", "4 週，僅限訂閱制", "+US$10"],
        ["Heymondo", "不限", "不限", "不公布價格，僅報價"],
        ["World Nomads", "不限", "不限", "不公布價格，僅報價"],
      ],
    },
    conditions: (
      <>
        條件：SafetyWing 官方價格試算器，美元，{CALC}確認，Essential 方案、無附加保障、不含美國保障。指定日期價格為表中天數；其他天數與您的實際報價請用
        SafetyWing 試算器查詢。並非個人報價。
      </>
    ),
    note: (
      <>
        最後確認：{CHK}（4 週與 Complete 價格；各年齡層與指定日期價格依{CALC}的試算器）。出處：
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>。
      </>
    ),
    cta: "查看您的 SafetyWing 保費 →",
  },
  hospital: {
    label: "在日本",
    h2: "沒有保險在日本看病要多少錢？",
    intro: (
      <>
        沒有固定金額，最高可達 ¥10 million（1,000 萬日圓）：JNTO 公布自行車相撞後 ¥7.5 million、心肌梗塞後 ¥10 million 的案例，均含返國班機。旅客不在日本公共健康保險的保障範圍內，連門診費用也由醫院自行訂定；保險不含免墊付醫療費用服務時，須自行付款。需要買多少海外醫療額度，請看{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>去日本需要旅遊保險嗎（英文）</Link>。
      </>
    ),
    table: {
      headers: ["情況", "官方資料的說明", "出處"],
      rows: [
        ["有紀錄的最高費用案例（住院）", "心肌梗塞 ¥10 million：手術、住院 45 天、醫師陪同與商務艙返國班機", "JNTO、東京都"],
        ["因傷住院", "自行車相撞（氣胸、肋骨骨折）後 ¥7.5 million：手術、住院 19 天、醫師陪同與返國班機", "JNTO、東京都"],
        ["門診（診所或醫院看診）", "旅客不在日本公共健康保險的保障範圍內，每次看診都是由醫院自行定價的自費醫療；看一次診也可能很貴", "東京都、厚生勞動省的醫療院所指南"],
        ["救護車（撥 119）", "無法選擇救護車送往的醫院", "JNTO"],
        ["非緊急情況叫救護車（茨城縣）", "救護車本身不收費，但若在非緊急情況下叫救護車，23 家大型醫院會收取 ¥2,200～¥13,200（其中 19 家為 ¥7,700），縣外旅客也適用", "茨城縣"],
        ["付款", "只有大型醫院接受信用卡；診所大多只收現金", "JNTO"],
        ["提供免墊付醫療費用服務的保險", "保單含免墊付醫療費用服務時，不需要自己付錢給醫院", "JNTO"],
        ["先付款後申請理賠的保險", "醫院把您視為自費病患，當場要求支付全額；許多信用卡附帶的保險屬於這種", "厚生勞動省的醫療院所指南"],
        ["積欠的醫療費用", "JNTO 提醒未付款的旅客日後可能被拒絕入境；厚生勞動省提醒入境審查會更嚴格", "JNTO、厚生勞動省"],
        ["尋找醫院", "Japan Visitor Hotline，050-3816-2787，全年無休 24 小時", "JNTO"],
      ],
    },
    note: (
      <>
        最後確認：{CHK}。出處：<a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO 旅客生病時的指南</a>、
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省</a>、
        <a href={MHLW_PDF_URL} target="_blank" rel={PLAIN_REL}>厚生勞動省補助的外國旅客就醫醫院用指南（日文 PDF）</a>、
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>東京都 醫療保險</a>、
        <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>東京都 日本的醫療制度</a>、
        <a href={IBARAKI_URL} target="_blank" rel={PLAIN_REL}>茨城縣 非緊急救護車呼叫後的費用（日文）</a>。各醫院自行為旅客定價，因此沒有統一的門診費用可列。若可能需要先自行付款再申請理賠，請看
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={L}>日本旅遊信用卡推薦</Link>，並帶些日圓（
        <Link href="/guides/money/how-much-yen-to-bring-japan" hrefLang="en" style={L}>該帶多少日圓（英文）</Link>），保留所有收據。
      </>
    ),
    cta: "查看 SafetyWing 海外醫療保障 →",
  },
  publicIns: {
    label: "公共保險",
    h2: "外國人可以使用日本的健康保險嗎？",
    para: (
      <>
        觀光客不行：東京都表示來日本的外國旅客不在日本公共健康保險的保障範圍內，而停留超過 3 個月的外國人必須加入。旅客只能靠商業旅遊保險取得保障；反過來說，以日本為本國的人不能為日本行程投保
        SafetyWing。最後確認：{CHK}，依據 <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>東京都 日本的醫療制度</a>與
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>。
      </>
    ),
  },
  ski: {
    label: "冬季",
    h2: "去日本滑雪，哪種旅遊保險有保障？",
    paras: [
      <>
        SafetyWing Essential 保障壓雪道內的滑雪與單板，但不含雪道外與搜索救援；World Nomads 的所有美國方案都保障雪場範圍內的滑雪，Explorer
        另保障野雪區。Heymondo 的方案頁面未提及滑雪。雪道外規定、救援、雪場閘門（gate）使用規則與北海道親子旅行，請看{" "}
        <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={L}>日本滑雪旅遊保險推薦</Link>。
      </>,
      <>
        規劃行程請參考<Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={L}>二世谷滑雪指南</Link>、
        <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>東京出發 GALA 湯澤一日遊</Link>與
        <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={L}>北海道 7 天行程</Link>。
      </>,
    ],
    cta: "查看滑雪旅行的 SafetyWing →",
  },
  country: {
    label: "依國家",
    h2: "依居住國，日本旅遊保險去哪裡買？",
    intro: (
      <>
        美國、英國、澳洲、加拿大與新加坡的居民都能投保 SafetyWing Essential；World Nomads 依居住國販售，美國、英國、澳洲與加拿大各有網站。
      </>
    ),
    headers: ["居住國", "去哪裡買"],
    conclusion: ["五國皆可", "SafetyWing Essential，出生 14 天～69 歲，出發前或旅途中線上投保"],
    rows: [
      ["美國", "美國公民可投保 SafetyWing Essential（但不能加購美國境內保障）；World Nomads 販售海外醫療 US$125,000～US$250,000 的 Standard、Explorer、Epic 方案。"],
      ["英國", "英國居民可投保 SafetyWing Essential；World Nomads 有英國網站，保障依居住國而定。"],
      ["澳洲", "澳洲居民可投保 SafetyWing Essential；World Nomads 有澳洲網站。"],
      ["加拿大", "加拿大居民可投保 SafetyWing Essential，但不能投保 Complete；World Nomads 有加拿大網站。"],
      ["新加坡", "新加坡居民可投保 SafetyWing Essential；新加坡在 World Nomads 的居住國清單中，但沒有獨立網站。"],
    ],
    note: (
      <>
        最後確認：{CHK}，依據 <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>（誰能投保、受制裁國家、Complete
        的居住國限制）、<a href={WORLDNOMADS_URL + "travel-insurance"} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>（國家清單）與
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 美國方案</a>。Heymondo 的方案頁面沒有列出販售國家。
      </>
    ),
    cta: "依居住國查看 SafetyWing →",
  },
  side: {
    label: "逐項比較",
    h2: "日本旅遊保險保障哪些項目？",
    intro: (
      <>
        海外醫療（治療與住院）、轉送至醫療條件更完善的醫院或返國的緊急救援、行李遺失，以及部分方案的旅程取消與搜索救援；既往症 SafetyWing 與
        Heymondo 都不保。台灣常說的「旅平險」（旅行平安保險）以意外與海外醫療為主，「不便險」則指班機延誤、行李延誤等旅遊不便的保障；下表比較的是三家保險公司各自列出的項目。三家中只有
        SafetyWing 公布價格，且沒有自負額。Heymondo 列出較高的海外醫療額度（US$10,000,000）與最高 US$7,000 的旅程取消保障。冬季運動方面，SafetyWing
        保障壓雪道，World Nomads Explorer 保障野雪區。SafetyWing 與 Heymondo 都不保障既往症。
      </>
    ),
    table: {
      headers: ["", "SafetyWing", "Heymondo", "World Nomads"],
      rows: [
        ["最適合", "推薦：69 歲以下的大多數旅行", "旅程取消保障", "野雪區滑雪（Explorer）"],
        ["海外醫療", "US$250,000（Essential），沒有自負額", "最高 US$10,000,000", "美國居民：US$125,000（Standard）～US$250,000（Epic）；其他國家依居住國"],
        ["緊急救援（醫療後送）", "終身 US$100,000", "含醫療轉送", "依方案"],
        ["隨身物品（行李遺失）", "每件 US$500，每份保單 US$3,000", "最高 US$2,500", "依方案"],
        ["旅程取消", "Essential 未列出（Complete：每趟 US$300）", "最高 US$7,000，須於首次預訂後 7 天內投保", "美國居民：US$2,500（Standard）、US$10,000（Explorer）、US$15,000（Epic）"],
        ["冬季運動", "壓雪道內的滑雪與單板；雪道外除外", "方案頁面未提及滑雪", "美國方案：所有方案皆含壓雪道與雪場範圍內；野雪區為 Explorer"],
        ["搜索救援", "Essential 不含", "旅途中失蹤時最高 US$10,000", "依方案"],
        ["公布價格", "每 4 週 US$62.72，10～39 歲", "無", "無"],
        ["自負額", "兩種方案都沒有", "「Heymondo 的保險沒有自負額」", "依方案而定"],
        ["COVID-19", "治療、檢測與主管機關要求的隔離，與其他疾病同樣保障", "方案頁面未提及", "請看保單條款"],
        ["既往症", "不保（Essential 回溯 180 天）", "不保", "請看保單條款"],
        ["支付醫院費用", "先付款後申請理賠；可要求醫院直接請款", "24 小時救援服務通常會處理帳單", "請看保單條款"],
      ],
    },
    note: (
      <>
        最後確認：SafetyWing 與 Heymondo 為{CHK}（<a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>safetywing.com</a>、
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>heymondo.com</a>）；World Nomads（美國居民）為{CHK}（
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>）。兩家保險公司的比較請看
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>日本旅遊 SafetyWing vs Heymondo（英文）</Link>。
      </>
    ),
    cta: "查看日本旅遊的 SafetyWing 報價 →",
  },
  more: {
    label: "更多問題",
    h2: "關於日本旅遊保險的其他問題",
    items: [
      {
        q: "日本旅遊保險推薦哪一家？",
        a: `對大多數旅客，推薦 SafetyWing Essential：海外醫療額度 US$250,000、緊急後送 US$100,000、沒有自負額，10～39 歲 14 天旅行 US$31.36。需要旅程取消保障請選 Heymondo，野雪區滑雪請選 World Nomads Explorer。${CHK}確認。`,
      },
      {
        q: "旅遊保險保障攀登富士山嗎？",
        a: `SafetyWing Essential 保障海拔 4,500 m 以下的健行與登山，富士山山頂為 3,776 m，因此夏季沿登山步道攀登富士山，屬於保障範圍。更高海拔需要 Adventure Sports 附加保障。其他保險公司請在投保前確認活動清單。${CHK}確認。`,
      },
      {
        q: "抵達日本後還能買旅遊保險嗎？",
        a: `可以。JNTO 表示入境日本後可購買的商業醫療保險，足以保障停留期間；SafetyWing 也可以在旅途中投保。投保時已有的病症或傷害不在保障範圍內。${CHK}確認。`,
      },
      {
        q: "日本旅遊最好的醫療保險是哪一種？",
        a: `先看海外醫療額度與緊急後送項目。SafetyWing Essential 列出治療與住院 US$250,000、緊急後送終身 US$100,000；Heymondo 列出海外醫療最高 US$10,000,000。兩者都超過 JNTO 公布的 ¥10 million 案例。${CHK}確認。`,
      },
      {
        q: "日本旅遊保險保障 COVID-19 嗎？",
        a: `SafetyWing 的 FAQ 表示，醫療上必要的 COVID-19 治療與檢測，以及衛生主管機關要求的隔離，與其他疾病同樣保障；抗體檢測不保。Heymondo 的方案頁面未提及 COVID-19，請在投保前詢問。${CHK}確認。`,
      },
      {
        q: "只靠信用卡附帶的旅遊保險去日本夠嗎？",
        a: `請用 JNTO 公布的 ¥10 million 案例對照您信用卡的額度與緊急後送保障，並確認行程是否必須用該卡付款。厚生勞動省網站上的日本醫院用指南指出，許多信用卡附帶的保險是先付款後申請理賠，醫院會要求您先付全額。各卡權益不同，沒有統一的答案。${CHK}確認。`,
      },
      {
        q: "住在日本的人可以用 SafetyWing 保障日本嗎？",
        a: `不行。SafetyWing 的 FAQ 表示，旅遊目的地不能是您主要居住的國家。這是給旅客的保險。${CHK}確認。`,
      },
    ],
    after: (
      <>
        第一次去日本？
        <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={L}>日本初次旅行行程（英文）</Link>
        列出了每天的行程，方便確認需要保障的天數。
      </>
    ),
  },
  faq,
  related: [
    { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪 旅遊保險推薦 2026：單板、雪道外與北海道親子滑雪" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅遊 SafetyWing vs Heymondo（英文）" },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選" },
    { href: "/guides/money/japan-travel-budget", title: "日本旅遊預算 2026（英文）" },
    { href: "/guides/money", title: "日本金錢與付款指南一覽（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwBestTravelInsuranceJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="下一步"
          heading="下一步：出發前先付款的行動數據、機場列車與一日遊"
          intro="這三項可以和保險一起在出發前一次付清：用來聯絡救援專線、查詢醫院的手機行動上網、對號座的機場列車，以及一日遊。"
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "保險公司的救援專線、JNTO 的醫院搜尋與理賠用照片，從抵達那一刻起都需要行動數據。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "抵達成田：對號座前往東京、新宿或橫濱，和保險一起在出發前付款。",
            },
            {
              label: "JR HARUKA 機場特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場：前往京都、新大阪與天王寺的 JR 列車。Klook 商品頁面載明只售給持非日本護照、蓋有短期停留（Temporary Visitor）章的旅客。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "從東京出發、事先付款的一日行程。若不可退款，也屬於旅程取消保障需要保護的費用。",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
