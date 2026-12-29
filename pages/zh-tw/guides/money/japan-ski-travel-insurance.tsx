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
 * Traditional Chinese (Taiwan / Hong Kong) edition of /guides/money/japan-ski-travel-insurance. The same
 * sections, tables, figures, check dates, SafetyWing link and Klook products as the English page
 * (rewritten 13 Dec 2026, R05); the layout is components/SkiInsuranceIntl.tsx, the structure mirrors
 * pages/ko/guides/money/japan-ski-travel-insurance.tsx.
 *
 * Title: "日本滑雪 旅遊保險" with "旅遊保險推薦" in the title, description and first FAQ question.
 * Insurance terms: 海外醫療、緊急醫療轉送、搜索與救援、附加保障、自付額.
 * R06 (29 Dec 2026): three-sentence quick answer, snowboarding by-plan table, new "buy after departure" section (table,
 * steps, what to carry), FAQ 1/2 updated and the cost FAQ replaced by buying after arrival; the "book the same trip" CTAs moved into next.ctas.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/japan-ski-travel-insurance";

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

const TITLE = "日本滑雪 旅遊保險推薦 2026：單板、雪道外與北海道親子滑雪";
const H1 = "日本滑雪 旅遊保險推薦（2026）：單板滑雪、雪道外與北海道親子滑雪旅行";
const DESC =
  "日本滑雪 旅遊保險推薦：比較 SafetyWing、World Nomads、Heymondo 的單板、雪道外、搜索救援與北海道親子滑雪保障。";

const faq = [
  {
    q: "日本滑雪旅行的旅遊保險推薦哪一種？",
    a: `適合日本滑雪的旅遊保險，會明列標示雪道上的雙板與單板滑雪，並提供至少 US$100,000 的緊急醫療轉送；日本政府觀光局（JNTO）公布的治療加返國班機案例，費用為 ¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓）。SafetyWing Nomad Insurance Essential（4 週 US$62.72，10～39 歲）將正規雪道上的雙板與單板滑雪列為基本保障，並含終身上限 US$100,000 的緊急醫療轉送，但不保雪道外、直升機滑雪與搜索與救援。雪場邊界內的雪道外，World Nomads 美國居民用的 Standard 方案有明文列出；野雪區的閘門則由 Explorer 方案列出。${R06} 確認。`,
  },
  {
    q: "在日本滑單板受傷，旅遊保險會理賠嗎？",
    a: `在標示雪道上，只要方案有列出就會：SafetyWing Essential 與 World Nomads 都以與雙板滑雪相同的條件列出單板滑雪，並須依運動需要配戴安全帽。公園滑行則因方案而異：SafetyWing 的單板跳躍與特技需要每 28 天 US$10 的 Adventure Sports Add-On（僅限訂閱制方案），World Nomads 則把地形公園放在 Explorer 方案。雪場邊界內的雪道外，只有 World Nomads Standard 與 Explorer 有列出，野雪區則只有 Explorer。Heymondo 海外旅遊方案頁面沒有列出單板滑雪。澳洲、新加坡與英國販售的許多保單，把它當作投保時選擇的冬季運動附加保障販售。${R06} 確認。`,
  },
  {
    q: "在日本滑雪道外或野雪區有保障嗎？",
    a: `只有部分方案有。World Nomads 美國居民用的 Standard 方案承保雪場邊界內雪道外的雙板與單板滑雪，而野雪區（雪場邊界外）與直升機、壓雪車接駁，只有 Explorer 與 Epic 方案列出。SafetyWing 所有方案都不保雪道外，加購 US$10 的 Adventure Sports Add-On 後，雪道外與直升機滑雪仍在除外清單內。二世谷的野雪區只能經由雪場的閘門進入；從關閉的閘門或圍繩下方出去即違反二世谷規則，邊界外的救援費用至少 ¥100,000。保險公司 ${SW} 確認，二世谷規則 ${LAST} 確認。`,
  },
  {
    q: "北海道親子滑雪旅行適合哪一種滑雪保險？",
    a: `在標示雪道上滑雪的家庭，適合 SafetyWing Nomad Insurance Essential：每名成人可免費加保 1 名出生 14 天～9 歲的兒童（每組最多 2 名），因此 2 名成人加 2 名幼童只需支付 2 名成人的費用，10～39 歲每人 4 週 US$62.72 起。它承保正規雪道上的雙板與單板滑雪，但不保搜索與救援與雪道外，且團體成員只能在投保時加入。若有青少年要從野雪區閘門出去滑，World Nomads 美國居民用的家庭方案承保 1～2 名 69 歲以下成人與最多 7 名未滿 25 歲的受扶養子女，野雪區需選 Explorer 方案。保險公司 ${SW} 確認。`,
  },
  {
    q: "已經到日本了，還能買滑雪保險嗎？",
    a: `可以，本頁比較的三家都可以，但保障不一定立即生效。SafetyWing 表示無論您是否已在國外，隨時都能投保，Essential 的保障在您離開居住國家後開始。World Nomads 美國居民用的方案在投保隔天當地時間凌晨 12:01 生效，因此請至少在第一個滑雪日的前一天投保。Heymondo 須勾選「Already abroad」，並從投保起適用 72 小時的等待期。附加保障與所有家庭成員都請在投保時一起加入：SafetyWing 無法為已生效的保單增加附加保障。${R06} 確認。`,
  },
];

const copy: SkiInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本滑雪 旅遊保險" }],
  eyebrow: "",
  heroSubtitle: (
    <>
      正規雪道上的滑雪幾乎在所有保單都是基本保障。但在二世谷或白馬，只要穿過一道閘門，就不再受任何一般保單保障，並適用雪場公布的 ¥100,000 救援費用。
    </>
  ),
  badges: [],
  notAdvice: (
    <>
      <strong>本頁並非保險建議。</strong>本文依據各保險公司於{CHECKED}自行公布的保單與保障說明頁面整理，屬一般資訊。保障內容與價格依年齡、居住國家、旅行天數與方案而異，條款文字也會變更。投保前請閱讀您報價所附的保單條款，有疑義之處請取得書面確認。本頁部分連結，包括SafetyWing與 Klook 連結，為聯盟行銷連結；我們可能獲得少許分潤，您支付的價格不會因此增加。<Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整聲明（英文）→</Link>
    </>
  ),
  quick: {
    label: "快速解答",
    answer: (
      <>
        <strong>日本滑雪的旅遊保險</strong>，請選擇明列標示雪道上的雙板與單板滑雪、並提供<strong>至少 US$100,000 緊急醫療轉送</strong>的保單；日本政府觀光局（JNTO）公布的治療加返國班機案例，費用為<strong>¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓）</strong>。<strong>SafetyWing Nomad Insurance Essential</strong>（<strong>4 週 US$62.72</strong>，10～39 歲）將正規雪道上的雙板與單板滑雪列為基本保障，離開居住國家後也能投保，但不保雪道外（off-piste）、直升機滑雪與搜索與救援（{R06}確認）。雪場邊界內的雪道外，<strong>World Nomads</strong>美國居民用的 Standard 方案有明文列出，並附<strong>US$400,000</strong>的緊急轉送；野雪區（backcountry）閘門只有 Explorer 方案列出，而在二世谷的野雪區獲救，費用<strong>至少 ¥100,000</strong>。
      </>
    ),
    stats: [
      ["正規雪道的雙板與單板", "有保障，須戴安全帽"],
      ["雪道外與野雪區", "依方案而定，不是附加保障"],
      ["二世谷野雪區救援", "¥100,000 起，自行負擔"],
      ["明文列出滑雪的最便宜保險", "4 週 US$62.72"],
    ],
    swCta: "查看 SafetyWing 報價 →",
  },
  compare: {
    label: "保險公司比較",
    h2: "日本滑雪的旅遊保險，哪一家最適合？",
    intro: (
      <>
        在標示雪道上滑雪的話，SafetyWing Essential 是有公開價格（4 週 US$62.72）、且將雙板與單板滑雪明列為基本保障的方案中最便宜的；雪場邊界內的雪道外選 World Nomads Standard，野雪區閘門選 World Nomads Explorer。表中每一格都是保險公司自行公布的文字或數字；頁面未提及的項目，也照實註明。
      </>
    ),
    table: {
      headers: ["方案", "滑雪：基本保障或附加保障", "雪道外、野雪區、直升機滑雪", "搜索、救援與緊急轉送", "滑雪裝備（自有或租借）", "纜車券", "年齡"],
      rows: [
        ["結論", "SafetyWing 與 World Nomads 為基本保障；Heymondo 海外旅遊方案頁面未列出滑雪。", "只有 World Nomads 明文列出：Standard 為雪場邊界內，Explorer 涵蓋野雪區。", "只有 Heymondo 明列搜索與救援上限；SafetyWing Essential 沒有。", "只有 World Nomads 明列裝備上限（US$1,000～3,000）。", "只有 World Nomads Explorer 與 Epic 明列纜車券退費。", "SafetyWing Essential 至 69 歲；Heymondo 在 29 天以內的旅行至 69 歲。"],
        ["SafetyWing Nomad Insurance Essential", "基本保障：雙板與單板滑雪在承保活動清單中，須依運動需要配戴安全帽。跳躍與特技需要 28 天 US$10 的 Adventure Sports Add-On（僅限訂閱制方案）。", "除外：「雪道外及／或違反當地滑雪學校或當地主管機關指示者不保」。附加保障仍將雪道外與直升機滑雪除外。", "不保搜索與救援，包括直升機。送往最近且適合就醫的醫院的緊急醫療轉送，終身上限 US$100,000。", "沒有滑雪裝備的專屬保障。託運行李遺失每期間上限 US$3,000，每件 US$500。", "保障說明中未列出。", "投保時出生 14 天～69 歲。每名成人可免費加保 1 名出生 14 天～9 歲的兒童（每組 2 名）。"],
        ["SafetyWing Nomad Insurance Complete", "基本保障：運動項目不需附加保障即承保，職業與高風險活動除外。", "FAQ 未提及。雪場外進行冬季運動時的搜索與救援不在保障內。", "在認可的滑雪場或同類冬季運動度假區的搜索與救援，納入緊急轉送保障；FAQ 未列出另外的上限。", "行李遺失每件 US$500，終身 US$6,000；沒有滑雪裝備的專屬保障。", "FAQ 未列出。", "未滿 64 歲可投保，須簽 12 個月約。"],
        ["World Nomads Standard（美國居民）", "基本保障：所有方案都承保雙板滑雪（含直升機滑雪與短板滑雪）與單板滑雪。", "雪場邊界內的正規雪道與雪道外；活動清單也列出直升機滑雪（heli）。邊界外的野雪區，以及以直升機或壓雪車前往該處，不在此方案內。", "緊急轉送最高 US$400,000；緊急醫療最高 US$125,000。", "包包、電子產品與裝備最高 US$1,000。無人看管的裝備與使用中的損壞不保。", "否：纜車券退費只有 Explorer 與 Epic 有。", "家庭方案：投保時 69 歲以下成人 1～2 名，未滿 25 歲受扶養子女最多 7 名。"],
        ["World Nomads Explorer（美國居民）", "Standard 的內容，再加上特技、自由式、跳躍、競速與地形公園。", "野雪區、雪場邊界外與高山滑雪健行，以及直升機與壓雪車接駁。", "緊急轉送最高 US$500,000；緊急醫療最高 US$150,000（Epic：US$700,000／US$250,000）。", "最高 US$2,000（Epic：US$3,000）。", "是：雪場 50% 以上的雪道連續關閉 8 小時以上時，以旅程中斷（Trip Interruption）保障退費。", "與 Standard 相同；70 歲以上請改為投保另一款商品 Silver Nomads。"],
        ["Heymondo 海外旅遊（單次旅行）", "未列出。基本清單列有滑雪場內的雪橇，Adventure sports 附加保障清單中沒有高山滑雪。", "方案頁面未提及，請視為未確認，不要當作有保障。", "旅途中迷途時的搜索與救援最高 US$10,000；海外醫療最高 US$10,000,000。", "行李最高 US$2,500；沒有滑雪裝備的專屬保障。", "方案頁面未列出。", "29 天以內的旅行至 69 歲；30 天以上至 49 歲。"],
        ["Heymondo 年度方案（美國居民，Gallagher）", "基本保障：高山滑雪、越野滑雪與單板滑雪列於承保活動中。", "方案頁面未提及。", "在自身能力範圍內的活動中，有組織的搜索與救援 1 次最高 US$5,000；海外醫療最高 US$100,000。", "行李遭竊與損壞最高 US$2,000；沒有滑雪裝備的專屬保障。", "方案頁面未列出。", "方案頁面未列出。"],
      ],
    },
    note: (
      <>
        最後確認：{R05}（World Nomads 家庭方案年齡條件為 {R02}）。來源：SafetyWing FAQ（https://safetywing.com/nomad-insurance/faq）與保障說明（https://safetywing.com/nomad-insurance/policy）；World Nomads 雙板與單板滑雪頁面（https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance）與家庭方案頁面（https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family）；Heymondo 海外旅遊方案（https://heymondo.com/travel-insurance-international/）與美國年度方案（https://heymondo.com/usa/gallagher/annual-travel-insurance/）。World Nomads 的數字以美國居民為準；保障內容依居住國家與條款版本而異，以您報價所附的保單為準。
      </>
    ),
    swCta: "查看 SafetyWing 滑雪保險報價 →",
    sameDayHeading: "保險確定後，預訂同一天的纜車券、裝備租借與接送",
    sameDayCards: [
      { kind: "纜車＋租借", label: "二世谷纜車券＋裝備送到住宿", ctaLabel: "查看二世谷纜車＋租借 →", why: "比羅夫與花園共通纜車券，加雙板或單板滑雪裝備；前一天打電話給店家，店家就會把裝備送到您在二世谷的住宿地點。" },
      { kind: "巴士＋纜車＋租借", label: "白馬八方尾根：東京來回巴士＋纜車券＋裝備租借", ctaLabel: "查看八方尾根套票 →", why: "東京來回巴士、八方尾根纜車券與雙板或單板裝備，一次結帳。" },
      { kind: "機場接送", label: "新千歲機場–二世谷接駁巴士", ctaLabel: "查看二世谷接駁 →", why: "新千歲機場與二世谷之間的直達巴士，預訂已含滑雪裝備與每人 1 件行李。" },
      { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 Klook eSIM →", why: "纜車因強風停駛、列車誤點與集合時間異動等通知，都是當天早上傳到手機上。" },
    ],
    sameDayFootnote: (
      <>
        各雪場的纜車券價格，請看<Link href="/zh-tw/guides/attractions/niseko-lift-ticket">二世谷</Link>、<Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en">留壽都（英文）</Link>與<Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket">白馬八方尾根</Link>的纜車券指南。雪場多在山區，停駛通知要在山上收得到，哪些日本 eSIM 能連 docomo 線路請見<Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦</Link>。
      </>
    ),
  },
  cover: {
    label: "保障清單",
    h2: "日本滑雪的旅遊保險需要保障哪些項目？",
    intro: (
      <>
        保單需要承保雙板與單板滑雪時的醫療與緊急轉送，並寫明對雪道外、直升機救援、裝備與纜車券的規定。SafetyWing Essential 承保標示雪道上的醫療與轉送，並將雪道外與搜索與救援除外；纜車券退費與天候關閉不在其保障說明中，無論哪一家保單，請先確認再期待理賠。
      </>
    ),
    table: {
      headers: ["保障項目", "SafetyWing Essential", "SafetyWing Complete", "任何保單都要確認的事"],
      rows: [
        ["結論", "承保正規雪道上雙板與單板滑雪的醫療與緊急醫療轉送。不保搜索與救援，不保雪道外。", "增加認可滑雪場的搜索與救援。這是 12 個月方案，不是單次旅行方案。", "是否明列滑雪、雪道外的界線劃在哪裡、救援是否為獨立保障項目。"],
        ["在日本的醫療與緊急轉送", "標示雪道上的雙板與單板滑雪有保障。送往最近且適合就醫的醫院的轉送，終身上限 US$100,000。", "有保障，且認可滑雪場的搜索與救援納入緊急轉送保障。", "是否有免現金（醫院直接請款）服務？JNTO 指出診所大多只收現金，沒有保險可能被收取全額。"],
        ["正規雪道上的雙板與單板滑雪", "有保障。兩者都在承保活動清單中，須依運動需要配戴安全帽等安全裝備。", "有保障。運動項目不需附加保障即包含在內，職業與高風險活動除外。", "是基本保障，還是付費的冬季運動附加保障？許多在本國購買的保單是以附加保障販售（見下一張表）。"],
        ["單板公園：跳躍與特技", "只能透過 28 天 US$10 的 Adventure Sports Add-On，此附加保障明列雙板／單板跳躍、飛行滑雪（ski-flying）與雙板／單板特技。僅限訂閱制方案，固定日期方案不行。", "運動項目不需附加保障即承保，職業與高風險活動除外。", "跳躍、滑桿（rail）與地形公園是否明列，還是只寫「休閒性」滑行？"],
        ["投保後再加滑雪保障", "不行：已生效的保單無法增加或移除附加保障。須終止原保單，再連同附加保障重新投保。", "運動項目不需附加保障。", "冬季運動是否必須在報價時選擇？多家澳洲與英國保單是如此（見下一張表）。"],
        ["雪場邊界內的雪道外", "除外：「雪道外不保」。US$10 的 Adventure Sports Add-On 仍將雪道外列在除外清單中。", "請確認保單條款。", "「雪道外」指的是標示雪道以外，還是雪場邊界以外？兩者是不同的界線。"],
        ["野雪區（經由雪場閘門）", "除外：雪道外指標示範圍以外，或違反滑雪學校或主管機關指示的情況。", "請確認保單條款。雪場外進行冬季運動時的搜索與救援不在保障內。", "是否必須有嚮導陪同？雪場已關閉的閘門，是否視為「違反當地指示」？"],
        ["直升機救援／搜索與救援", "不保。除外條款明列「包括直升機空中轉送」的搜索與救援。送往醫院的緊急醫療轉送，終身上限 US$100,000。", "在認可的滑雪場或同類冬季運動度假區有保障。海上與雪場外的冬季運動不保。", "搜索與救援是否為獨立列出、有自己上限的保障項目，與緊急醫療轉送分開？"],
        ["雙板、單板或租借裝備遺失或遭竊", "沒有滑雪裝備的專屬保障。託運行李遺失每期間上限 US$3,000，每件 US$500。", "請確認保單條款。", "是否有滑雪裝備上限？租借裝備與無人看管的裝備是否也有保障？"],
        ["受傷後未使用的纜車券或滑雪課程", "保障說明中未列出。請確認保單條款。", "請確認保單條款。", "未使用的纜車券、裝備租借與課程，是否列有按比例退費？"],
        ["惡劣天候導致雪道或纜車關閉", "保障說明中未列出。請確認保單條款。", "請確認保單條款。", "雪道關閉（雪量不足或天候）是否為列出的保障項目？從哪一天起適用？"],
      ],
    },
    note: (
      <>
        最後確認：{R02}。來源：SafetyWing Essential 保障說明（https://safetywing.com/nomad-insurance/policy）與 FAQ（https://safetywing.com/nomad-insurance/faq）。保障內容依居住國家與條款版本而異，以您報價所附的保單為準。
      </>
    ),
    cta: "確認 SafetyWing 滑雪保障 →",
  },
  injuries: {
    label: "受傷與費用",
    h2: "日本滑雪場常見哪些傷害？費用多少？",
    intro: (
      <>
        根據消費者廳公布的全國滑雪安全對策協議會 2022/23 年度報告，日本滑雪場約 8 成傷害來自自己跌倒：雙板滑雪以腿部扭傷最多，單板滑雪以手臂或肩膀骨折最多。大額費用是返國班機（JNTO 案例 ¥7.5～10 million，即 750 萬～1,000 萬日圓）與標示雪道外的救援（二世谷 ¥100,000 起），兩者需要不同的保障項目。
      </>
    ),
    table: {
      headers: ["情況", "公布數字", "保單需要的保障"],
      rows: [
        ["結論", "約 10 件傷害中有 8 件是自己跌倒；JNTO 案例中含返國班機的費用為 ¥7.5～10 million", "醫療，加上至少 US$100,000 的緊急醫療轉送；若會離開標示雪道，還需要另外的救援保障。"],
        ["雙板滑雪：自己跌倒", "自己跌倒的傷害中，扭傷占 58.1%；腿部占 74.0%", "膝蓋與腿部受傷屬於醫療理賠；請確認返國後的門診與物理治療保障。"],
        ["單板滑雪：自己跌倒", "自己跌倒的傷害中，骨折占 45.8%；手臂與肩膀占 69.8%", "手腕或鎖骨骨折常需要 X 光、打石膏與更改班機；除了醫療，也請確認旅程中斷保障。"],
        ["跌倒時的頭部傷害", "單板 10.9%，雙板 5.9%", "SafetyWing 將未使用包括安全帽在內之適當安全裝備所產生的費用除外；租單板時請一併租安全帽。"],
        ["住院治療與返國班機（JNTO 案例）", "¥7.5 million（肋骨骨折，19 天）／¥10 million（心肌梗塞，45 天）", "診所大多只收現金；有免現金（醫院直接請款）服務就不必當場付款。"],
        ["二世谷邊界外的救援", "至少 ¥100,000", "這不是醫療費用：需要明列的搜索與救援保障。SafetyWing Essential 將搜索與救援除外。"],
        ["白馬八方尾根的巡邏隊救援", "每名救援人員每小時 ¥20,000；每台壓雪車每小時 ¥50,000", "依八方尾根的使用條款；同樣是救援費用，而不是治療費用。"],
        ["縣的直升機救援（埼玉縣山區）", "每 5 分鐘 ¥8,000；過去平均救援時間約 1 小時（約 ¥96,000）", "長野縣（白馬、野澤溫泉、志賀高原）目前不向個人收取消防與警察的救援費用；民間救援隊另行收費。"],
      ],
    },
    note: (
      <>
        最後確認：{R05}（八方尾根使用條款與長野縣的回覆為 {R04}）。來源：消費者廳 2023 年 12 月 26 日公告（引用全國滑雪安全對策協議會 2022/2023 年度報告，{CAA_URL}）；JNTO（{JNTO_MEDICAL_URL}），案例出處標示為 Tokio Marine International Assistance；https://www.niseko.ne.jp/en/niseko-rules/；八方尾根使用條款（happo-one.jp，2020 年 11 月 21 日施行）；https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html；https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html。百分比是參與調查的滑雪場所通報傷害中的占比，不是受傷的機率。
      </>
    ),
  },
  buyChecks: {
    label: "投保前確認",
    h2: "投保日本滑雪保險前要確認什麼？",
    intro: (
      <>
        付款前請確認五項除外條件：雪道外、野雪區閘門、直升機滑雪、飲酒與安全帽。在 SafetyWing，這五項都可能讓滑雪理賠被拒：雪道外與直升機滑雪即使加購 US$10 附加保障仍除外，酒醉或未使用適當安全裝備時受傷，在基本方案中除外。
      </>
    ),
    table: {
      headers: ["確認項目", "在日本為何重要", "SafetyWing Essential 條款文字"],
      rows: [
        ["結論", "明列雙板或單板滑雪、定義雪道外、明列救援、附加保障在投保時選擇、配戴安全帽、未飲酒。", "正規雪道上的雙板與單板滑雪為基本保障；雪道外、直升機滑雪與搜索與救援除外。"],
        ["滑雪是基本保障還是附加保障？", "許多澳洲、新加坡與英國保單，把冬季運動當作投保時必須選擇的選項販售。", "基本保障：雙板與單板滑雪在承保清單中。跳躍與特技需要 28 天 US$10 的附加保障（僅限訂閱制方案）。"],
        ["雪道外從哪裡開始？", "日本在樹林間的粉雪路線，常位於雪場內但在標示雪道外。", "雪道外為「標示範圍以外或違反滑雪學校／主管機關指示」，即使加購附加保障仍除外。"],
        ["野雪區閘門與關閉區域", "二世谷、白馬與野澤溫泉只允許經由閘門進入野雪區；從關閉的閘門出去或鑽過圍繩，即違反雪場規則。", "違反滑雪學校或當地主管機關指示的滑雪除外。"],
        ["直升機滑雪與壓雪車滑雪", "在北海道與長野以嚮導陪同的一日行程販售。", "直升機滑雪即使加購附加保障仍除外。World Nomads 在 Explorer 方案明列直升機與壓雪車接駁。"],
        ["飲酒", "滑雪後的小酌（après-ski）是二世谷或白馬夜晚的一部分。", "因酒醉或受藥物影響而發生的傷害除外。"],
        ["安全帽與安全裝備", "二世谷規則要求所有進入野雪區的人配戴安全帽並攜帶雪崩訊號器（beacon）。", "須依活動需要配戴「安全帽等」安全裝備；未使用適當安全裝備所產生的費用除外。"],
        ["搜索與救援是否明列為保障項目", "二世谷的野雪區救援 ¥100,000 起；埼玉縣的直升機每 5 分鐘收 ¥8,000。", "Essential：除外，包括直升機。Complete：認可滑雪場內有保障，雪場外的冬季運動不保。"],
        ["您的居住國家", "同一品牌在不同國家販售不同保單；上方 World Nomads 的滑雪數字以美國居民為準。", "全球販售同一份保單；請閱讀報價所附的保障說明。"],
      ],
    },
    note: (
      <>
        最後確認：{R05}。來源：https://safetywing.com/nomad-insurance/policy、https://safetywing.com/nomad-insurance/faq；https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance；https://www.niseko.ne.jp/en/niseko-rules/；https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html。澳洲、新加坡、英國與美國保單如何販售滑雪保障，請看下方的各國比較表。
      </>
    ),
    cta: "確認 SafetyWing 滑雪條款 →",
  },
  country: {
    label: "各國保單",
    h2: "在本國買的旅遊保險，能保日本滑雪嗎？",
    intro: (
      <>
        沒有附加保障的話，通常不行。以下澳洲、新加坡與英國的保單，都把雙板與單板滑雪當作投保時必須選擇的獨立冬季運動選項販售，且大多將雪道外限於雪場邊界內，或直接除外。
      </>
    ),
    table: {
      headers: ["國家", "保險公司與選項", "滑雪保障的販售方式", "雪道外"],
      rows: [
        ["結論", "澳洲、新加坡、英國：付費附加保障。美國：依方案而定。", "雙板與單板滑雪通常是獨立的冬季運動選項，須在投保時加入，事後無法追加。", "通常除外，或僅限雪場邊界內。"],
        ["澳洲", "Allianz Partners Australia — Snow Pack", "「一般保單不承保您參與雪上運動。」Snow Pack 是 Comprehensive、Multi Trip 與 Domestic 方案的選項，增加雪上運動裝備、受傷後未使用的纜車券、租借與課程，以及因雪量不足纜車停駛超過 24 小時的保障。", "除外：「涉及進入雪道外或野雪區」的活動。保障限於雪場邊界內有標示且開放的雪道。"],
        ["澳洲", "Fast Cover — Snow Sports Plus", "「必須在報價時選擇雪上運動」，未選擇則「不會有保障」。增加自有裝備、受傷後預付的纜車券，以及整個雪場纜車停駛超過 24 小時的保障。", "雪道外、野雪區、壓雪車滑雪與直升機滑雪，只有在專業雪上運動教練陪同時才有保障。"],
        ["新加坡", "MSIG TravelEasy Flex — Adventurous Activities Cover", "冬季運動除外，除非以選購的 Adventurous Activities Cover（第 33 條）承保。包括雙板與單板在內的運動裝備是另外的保障項目，但使用中除外。", "除外：雙板與單板滑雪只有在非雪道外、非未整理、非無巡邏區域進行時才有保障。"],
        ["英國", "Post Office — Winter sports cover", "「冬季運動保障是雙板與單板滑雪旅行的必要附加保障」，須加價，含自有或租借裝備、滑雪通行證（ski pass）、雪道關閉與雪崩保障。", "「只要在雪場邊界內且在認可區域」即有保障。"],
        ["英國", "Staysure — Optional Winter Sports Cover", "選購項目，須加付保費，且只有在 Validation Certificate 上列出時才適用；Basic 年度方案無法加購。增加滑雪裝備、滑雪套票、租借、雪道關閉與雪崩等項目。", "僅限雪場範圍內；雪崩風險等級 3 以上的區域不保。"],
        ["美國", "World Nomads（美國居民）", "Standard 方案包含雙板與單板滑雪。纜車券退費與雪道關閉保障只有 Explorer 與 Epic 方案有。", "Standard 為雪場邊界內的正規雪道與雪道外；Explorer 以上為野雪區與直升機或壓雪車接駁。"],
        ["美國", "Allianz Travel Insurance（美國）", "其滑雪頁面列的是除外事項而非附加保障；雙板與單板只在托運給運輸業者期間有保障，天氣溫暖導致融雪不保。", "除外：在標示雪道外，或在以直升機進入的區域進行雙板或單板滑雪。"],
      ],
    },
    note: (
      <>
        最後確認：{R04}。來源：allianz.com.au/travel-insurance/ski-snow-cover.html；fastcover.com.au/travel-insurance-for-skiing-and-snowboarding 及其 Snow Sports PDS 頁面；MSIG TravelEasy Flex 保單條款（msig.com.sg/sites/msig_sg/files/downloads/traveleasy_flex_policy.pdf）；postoffice.co.uk/travel-insurance/ski-winter-sports；Staysure Signature 保單條款（2026 年 7 月，cms-public.staysure.co.uk）；worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance；allianztravelinsurance.com/travel/planning/travel-insurance-for-ski-vacation.htm。價格為逐次報價，因此未列出。條款文字依方案與保單版本而異。
      </>
    ),
  },
  core: {
    label: "關鍵區別",
    h2: "旅遊保險有保日本滑雪嗎？",
    paras: [
      <>
        在標示雪道上滑雪的話，有，而且比一般人想的更常見：這通常不是需要另外升級才有保障的運動。SafetyWing 的 Nomad Insurance 在承保活動清單中同時列出<strong>雙板滑雪</strong>與<strong>單板滑雪</strong>，另外還有溜冰、雪橇與海拔 4,500 m 以下的攀冰。World Nomads 在其販售的所有方案中都列出雙板與單板滑雪。因此要確認的不是「滑雪有沒有保」，而是<strong>哪一種滑雪有保</strong>。
      </>,
      <>
        有三個容易忽略的條件，而且三個都寫在保險公司自己的條款中，不是評論者的意見。<strong>正規雪道</strong>：SafetyWing 的清單寫明雙板與單板滑雪「雪道外不保」。<strong>配戴安全帽</strong>：其條款要求依活動需要配戴安全帽等適當的安全裝備，未使用適當安全裝備的事故除外。<strong>不違反當地指示</strong>：承保清單將「違反當地滑雪學校或當地主管機關指示」的滑雪除外，在日本指的就是巡邏隊與閘門制度，而不是模糊的「魯莽」概念。
      </>,
      <>
        實際上起作用的是第三個條件，因為日本的雪場會公布規則，並每天開關閘門。在二世谷鑽過圍繩，不是理賠人員可以彈性認定的模糊情況，而是有紀錄的違反雪場公布規則的行為，這項除外條款正是為此而寫。整趟旅程的保障，請看<Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={L}>日本旅遊保險推薦指南</Link>；日本是否要求投保旅遊保險，請看<Link href="/zh-tw/guides/money/japan-travel-insurance" style={L}>日本旅遊保險規定</Link>。從東京當天來回的話，請看<Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>東京到 GALA 湯澤</Link>指南；若是玩雪而不是滑雪，請看<Link href="/zh-tw/guides/attractions/tokyo-snow-day-trip" style={L}>東京出發玩雪一日遊</Link>指南。住在札幌的話，<Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip" style={L}>札幌滑雪一日遊</Link>指南比較了手稻 Teine、喜樂樂 Kiroro 與留壽都 Rusutsu。
      </>,
    ],
  },
  offPiste: {
    label: "除外條件",
    h2: "在日本滑雪道外或野雪區有保障嗎？",
    paras: [
      <>
        雪場邊界內的雪道外，由 World Nomads 美國居民用的 Standard 方案承保；雪場閘門外的野雪區，只有 Explorer 與 Epic 方案承保。SafetyWing 所有方案都將雪道外除外，加購附加保障也一樣（兩者皆 {SW} 確認）。雪場內的關閉區域也算在內：越過關閉的圍繩或閘門滑雪，就是「違反當地滑雪學校或當地主管機關指示」的滑雪，SafetyWing 將其除外。
      </>,
      <>
        比起「正規雪道還是雪道外」，用<strong>雪場邊界內還是邊界外</strong>來思考更準確，因為兩家公布滑雪條款的保險公司實際劃的就是這條線，而且兩家的劃法不同。
      </>,
      <>
        <strong>SafetyWing 所有方案都將雪道外除外。</strong>其承保清單寫明雙板與單板滑雪「雪道外不保」，而許多人以為能解決這個問題的 Adventure Sports Add-On，也在自己的除外清單中明確保留<strong>直升機滑雪</strong>與<strong>雪道外雙板／單板滑雪</strong>。US$10 增加的是自由式、跳躍、跳台滑雪與特技，並不包含圍繩外的樹林路線。
      </>,
      <>
        <strong>World Nomads 依方案區分。</strong>在其公布的活動清單中，包括 Standard 在內的所有方案都承保「雪場邊界內的正規雪道或雪道外」的雙板與單板滑雪，而「野雪區／雪場邊界外／高山滑雪健行」與「以直升機／壓雪車」接駁，只有 <strong>Explorer</strong> 方案列出。因此日本著名的雪場周邊野雪（sidecountry），也就是經由閘門進入、吸引許多人專程飛往北海道的滑雪地形，是投保時就要選定的方案，不是事後再勾選的項目。
      </>,
      <>
        <strong>Heymondo</strong> 依購買地而不同。透過 Gallagher 販售給美國居民的年度方案，明列高山滑雪與單板滑雪，並承保 1 次有組織的搜索與救援，最高 US$5,000。海外旅遊方案頁面僅憑公開文字無法判斷：其基本保障列有滑雪場內的雪橇，Adventure sports 附加保障清單列有泛舟、溪降、水深 20 m 以下的潛水、8 m 以下的抱石與 5,000 m 以下的健行，但兩邊都沒有高山滑雪。這不等於除外，本文也未將其列為除外，但代表日本滑雪旅行應在付款前取得確認。兩家在其他方面的差異，請看<Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>SafetyWing vs Heymondo 比較（英文）</Link>。
      </>,
    ],
  },
  snowboard: {
    label: "單板滑雪",
    h2: "旅遊保險有保日本單板滑雪嗎？",
    intro: (
      <>
        有，只要保單有列出，在標示雪道上就有保障：單板滑雪與雙板滑雪適用相同條件，SafetyWing Essential 在 10～39 歲為 4 週 US$62.72 起。各方案的差別在於單板玩家在日本實際會做的三件事：公園（跳台與滑桿）、雪場內樹林間的粉雪，以及野雪區閘門。表中每一格都是保險公司自己的文字，{R06} 確認。
      </>
    ),
    table: {
      headers: ["方案", "標示雪道上的單板滑雪", "公園：跳躍、特技、地形公園", "雪場邊界內的雪道外", "野雪區閘門、直升機或壓雪車"],
      rows: [
        ["結論", "下列有明列單板滑雪的方案都有保障。", "SafetyWing 須加購 US$10 附加保障；World Nomads 只有 Explorer。", "只有 World Nomads Standard 與 Explorer 有列出，限雪場邊界內。", "只有 World Nomads Explorer 列出野雪區，含直升機或壓雪車接駁。"],
        ["SafetyWing Essential", "有保障：單板滑雪在承保活動清單中，須依運動需要配戴安全帽。", "基本方案不含。", "除外：「雪道外不保」；只承保經認證的正規路線。", "除外，且包括直升機在內的搜索與救援也除外。"],
        ["SafetyWing Essential＋Adventure Sports Add-On", "有保障。", "明列雙板／單板跳躍與雙板／單板特技。每 28 天 US$10，僅限訂閱制方案。", "仍除外：雪道外在附加保障自己的除外清單中。", "仍除外，直升機滑雪也一樣。"],
        ["World Nomads Standard（美國居民）", "有保障：「dry slope、heli 與正規雪道（on piste）」。", "Standard 不含；地形公園、跳躍與自由式屬於 Explorer 的活動。", "承保「雪場邊界內的雪道外」。", "Standard 不含。"],
        ["World Nomads Explorer（美國居民）", "有保障。", "有保障：特技、自由式、跳躍，以及在雪場內的地形公園滑行。", "有保障。", "有保障：野雪區、雪場邊界外，以及以直升機或壓雪車接駁。"],
        ["Heymondo 海外旅遊", "未列出：基本清單只列出滑雪場內的雪橇。請以書面確認單板滑雪保障。", "未列出。", "方案頁面未提及。", "未提及；旅途中迷途時的搜索與救援最高 US$10,000。"],
        ["Heymondo 年度方案（美國居民，Gallagher）", "有保障：單板滑雪列於承保活動中。", "方案頁面未列出。", "方案頁面未提及。", "未提及；在自身能力範圍內的活動中，搜索與救援 1 次最高 US$5,000。"],
      ],
    },
    note: (
      <>
        最後確認：{R06}。來源：https://safetywing.com/nomad-insurance/faq 與 https://safetywing.com/nomad-insurance/policy；https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance；https://heymondo.com/travel-insurance-international/ 與 https://heymondo.com/usa/gallagher/annual-travel-insurance/。World Nomads 與 Heymondo 年度方案的內容以美國居民為準。
      </>
    ),
  },
  family: {
    label: "親子家庭",
    h2: "北海道親子滑雪旅行，哪一種旅遊保險最適合？",
    para: (
      <>
        在二世谷、留壽都或手稻的標示雪道上滑雪的家庭，我們推薦 SafetyWing Nomad Insurance Essential，因為幼童可免費加入：每名成人可加入 1 名出生 14 天～9 歲的兒童，每組最多 2 名，不需額外費用。所有成員在正規雪道上的雙板與單板滑雪都有保障，但不保搜索與救援與雪道外。因此 2 名成人加 2 名未滿 10 歲兒童的家庭，只需支付 2 名成人的費用，10～39 歲每人 4 週 US$62.72 起。若有青少年要從二世谷或白馬的野雪區閘門出去滑，World Nomads 美國居民用的家庭方案（野雪區選 Explorer）以一份方案承保 1～2 名 69 歲以下成人與最多 7 名未滿 25 歲的受扶養子女。{SW} 確認。
      </>
    ),
    table: {
      headers: ["北海道親子滑雪旅行", "兒童", "有保障的滑雪", "救援"],
      rows: [
        ["結論", "SafetyWing Essential 免費加入未滿 10 歲兒童；World Nomads 美國家庭方案最多可加入 7 名未滿 25 歲的子女。", "兩者都是正規雪道；野雪區只有 World Nomads Explorer。", "SafetyWing Essential 不保搜索與救援；二世谷的野雪區救援 ¥100,000 起。"],
        ["SafetyWing Nomad Insurance Essential", "每名成人可免費加保 1 名出生 14 天～9 歲的兒童，每組 2 名；年齡較大的子女依其年齡的保費付費。所有人請在投保時一起加入。", "標示雪道上的雙板與單板滑雪，須戴安全帽；雪道外不保。", "不保；送往醫院的緊急醫療轉送終身上限 US$100,000。"],
        ["World Nomads 家庭方案（美國居民）", "投保時 69 歲以下成人 1～2 名，加上同行的未滿 25 歲受扶養子女最多 7 名。", "Standard：雪場邊界內的正規雪道與雪道外。Explorer：野雪區與地形公園。", "緊急轉送最高 US$400,000（Standard）或 US$500,000（Explorer）。"],
        ["Heymondo 海外旅遊", "方案頁面未列出兒童費率；29 天以內的旅行年齡上限 69 歲。", "方案頁面未列出滑雪；滑雪旅行請在投保前取得書面確認。", "旅途中迷途時的搜索與救援最高 US$10,000。"],
      ],
    },
    note: (
      <>
        最後確認：{R02}。來源：https://safetywing.com/nomad-insurance/faq；https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family 與 https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance；https://heymondo.com/travel-insurance-international/。
      </>
    ),
    h3: "北海道親子滑雪旅行：確認事項",
    listIntro: <>為子女與同行者付款前要確認的五件事：</>,
    list: [
      <>
        <strong>年齡。</strong>第三名子女，或 10 歲以上的子女，須支付其年齡層的一般價格。
      </>,
      <>
        <strong>一次全部加入。</strong>SafetyWing 表示團體成員只能在投保時加入，因此請以一份保單為全家投保，不要之後再加入子女。
      </>,
      <>
        <strong>每個人都戴安全帽。</strong>保單要求依活動需要配戴安全帽等安全裝備；租雪具時請一併租兒童安全帽。
      </>,
      <>
        <strong>父母住院時。</strong>Essential 的旅行保障包含您住院時子女的返國交通費。二世谷規則也規定，小學生若無年長者陪同，不得進入野雪區。
      </>,
      <>
        <strong>最近的醫院在哪裡。</strong>JNTO 的醫療機構搜尋可依北海道、語言（包括英語）、骨科或小兒科等科別，以及 24 小時急診篩選。第一天滑雪前，請把住宿雪場附近的搜尋結果記下來。
      </>,
    ],
    plan: (
      <>
        安排行程請參考<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷滑雪指南</Link>、<Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日遊</Link>與<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary">北海道 7 天行程</Link>指南。來源：SafetyWing FAQ（https://safetywing.com/nomad-insurance/faq）、二世谷規則（https://www.niseko.ne.jp/en/niseko-rules/）與 JNTO（{JNTO_MEDICAL_URL}）。最後確認：{LAST}。
      </>
    ),
    cta: "確認 SafetyWing 家庭旅行保險 →",
  },
  buy: {
    label: "投保方式",
    h2: "已經出發前往日本，還能買滑雪保險嗎？",
    intro: (
      <>
        可以。SafetyWing、World Nomads 與 Heymondo 都賣給已經在國外的旅客，但保障開始的時間不同：SafetyWing Essential 在您離開居住國家後開始，World Nomads 美國居民用的方案在投保隔天凌晨 12:01 開始，Heymondo 則在 72 小時的等待期之後。{R06} 確認。
      </>
    ),
    table: {
      headers: ["保險公司", "人在國外能投保嗎？", "保障何時開始", "之後無法更改的項目"],
      rows: [
        ["結論", "三家都賣給已經離開本國的旅客。", "SafetyWing 在離開本國時；World Nomads 在隔天；Heymondo 在投保 72 小時後。", "附加保障、家庭成員與方案等級，請在投保時選定。"],
        ["SafetyWing Nomad Insurance", "可以：「無論您是否已在國外，隨時都能投保」（Essential 與 Complete）。", "Essential 的保障在您離開居住國家後才開始。", "已生效的保單無法增加或移除附加保障，須終止後重新投保。團體成員只能在投保時加入。"],
        ["World Nomads（美國居民）", "可以：「隨時、從世界任何地方」線上投保，旅程開始後也可以。", "投保隔天當地時間凌晨 12:01，因此請至少在第一個滑雪日的前一天投保。", "滑雪頁面未說明；若打算從野雪區閘門出去滑，請在投保時選 Explorer。"],
        ["Heymondo", "可以：在日期欄勾選「Already abroad」。", "從投保起有 72 小時的等待期，之後保障才生效。", "投保後無法更改旅行日期。"],
      ],
    },
    note: (
      <>
        最後確認：{R06}。來源：https://safetywing.com/nomad-insurance/faq；https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance；Heymondo 客服中心「Extending your policy and other FAQs」（helpdesk.heymondo.com）。在保單開始前就已發生的狀況屬於既有疾病，不在保障內。
      </>
    ),
    stepsH3: "日本滑雪保險的投保步驟",
    steps: [
      <>
        <strong>決定要在哪裡滑。</strong>只在標示雪道、公園，還是野雪區閘門：上方的單板滑雪表列出各自需要哪一種方案。
      </>,
      <>
        <strong>在第一個滑雪日之前投保。</strong>搭機前投保最簡單；若在日本投保，World Nomads 至少要提前 1 天，Heymondo 要提前 3 天。
      </>,
      <>
        <strong>投保時一次加齊。</strong>家庭成員、Adventure Sports Add-On 或 Explorer 方案：SafetyWing 無法為已生效的保單增加附加保障。
      </>,
      <>
        <strong>閱讀報價所附的保障說明</strong>，確認雪道外的界線與搜索與救援保障。
      </>,
    ],
    carryH3: "上山要帶的東西",
    carry: [
      <>
        <strong>保單號碼與保險公司的救援服務電話</strong>，存在手機裡，也寫在紙上。
      </>,
      <>
        <strong>安全帽。</strong>SafetyWing 要求依運動需要配戴安全帽等安全裝備，未使用適當安全裝備而受傷時除外。
      </>,
      <>
        <strong>119 與 JNTO 的 Japan Visitor Hotline（050-3816-2787）</strong>，24 小時，提供英語、中文、韓語服務。
      </>,
      <>
        <strong>看診用的現金。</strong>JNTO 指出診所大多只收現金，除非您的保險公司安排免現金服務。
      </>,
      <>
        <strong>有行動數據的手機</strong>，用來接收纜車停駛通知、使用雪場 App，以及在雪道上打電話給保險公司。
      </>,
    ],
  },
  medical: {
    label: "受傷時",
    h2: "日本的住院治療要多少錢？該打給誰？",
    intro: (
      <>
        叫救護車請撥 119。JNTO 舉出 ¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓）兩個旅客案例，含手術、住院與返國班機。診所大多只收現金，沒有旅遊保險的旅客可能被收取全額。沒有保險時生病會依序發生什麼事、日本是否要求投保，請看<Link href="/zh-tw/guides/money/japan-travel-insurance">去日本需要旅遊保險嗎</Link>。
      </>
    ),
    table: {
      headers: ["項目", "電話或數字", "JNTO 的說明"],
      rows: [
        ["結論", "救護車 119", "救護與消防為 119，警察為 110；沒有保險的旅客可能被收取全額醫療費。"],
        ["救護與消防", "119", "有人重病或重傷時。無法選擇送往哪一家醫院。"],
        ["警察", "110", "交通事故，以及搶劫或傷害等犯罪。"],
        ["Japan Visitor Hotline（JNTO）", "050-3816-2787，全年無休 24 小時", "英語、中文、韓語。生病等緊急情況，以及介紹可用外語看診的醫療機構。"],
        ["尋找可用英語看診的醫院", "JNTO 醫療機構搜尋", "可依都道府縣（北海道、長野、新潟等）、語言、骨科等科別，以及 24 小時急診篩選。可能的話請先打電話。"],
        ["支付醫療費", "大多數診所收現金", "信用卡只有大型醫院收；若旅遊保險含免現金服務，就不必當場付款。"],
        ["案例：自行車碰撞後肋骨骨折", "¥7.5 million", "手術、住院 19 天、主治醫師，以及搭商務艙返回美國。"],
        ["案例：心肌梗塞", "¥10 million", "手術、住院 45 天、主治醫師，以及搭商務艙返回新加坡。"],
      ],
    },
    note: (
      <>
        最後確認：{LAST}。來源：JNTO「For safe travels in Japan — Guide for when you are feeling ill」（{JNTO_MEDICAL_URL}）；兩個費用案例在該頁標示出處為 Tokio Marine International Assistance。這些是案例而非價目表，實際費用依傷勢與醫院而定。
      </>
    ),
  },
  niseko: {
    label: "二世谷",
    h2: "在二世谷滑雪需要滑雪保險嗎？",
    paras: [
      <>
        只在標示雪道上滑的話，明列滑雪的保單就能承保醫療；保障的缺口在二世谷才會顯現。各雪場自訂的二世谷規則，對邊界外的救援收取<strong>至少 ¥100,000</strong>，鑽過圍繩可能被沒收纜車券。SafetyWing Essential 將包括直升機在內的搜索與救援除外，因此要從野雪區閘門出去滑，您需要活動清單明列野雪區的方案。二世谷規則 {LAST} 確認，SafetyWing 條款 {SW} 確認。
      </>,
      <>
        旺季最先額滿的是課程、接送與纜車券；四大區域與接送方式請看<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷滑雪指南</Link>。長野也一樣，請參考<Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">白馬滑雪行程（英文）</Link>（白馬山谷的各雪場與長野站出發的巴士）與<Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">野澤溫泉滑雪（英文）</Link>（溫泉村上方的一座山）指南，<Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en">日本滑雪旅行行程（英文）</Link>則說明 7 天或 10 天的滑雪旅行在各地住幾晚。
      </>,
    ],
  },
  resorts: {
    label: "雪場規則",
    h2: "二世谷、白馬、野澤溫泉與湯澤的雪道外規則是什麼？",
    intro: (
      <>
        以下所有地區都只允許經由指定閘門進入野雪區，或完全不允許，並將鑽過圍繩視為違規。這對保險也很重要，因為保單將「違反當地滑雪學校或當地主管機關指示」的滑雪除外。
      </>
    ),
    table: {
      headers: ["雪場", "閘門與邊界外規則", "罰則", "救援費用"],
      rows: [
        ["結論", "只經由指定閘門離開標示區域，絕對不要鑽過圍繩。", "可能被沒收或停用纜車券，並被要求離開。", "在所有公布規則的地區，邊界外的救援費用都向本人收取。"],
        ["二世谷聯合雪場 Niseko United（比羅夫、二世谷村、安努普利、花園）", "「進入野雪區時務必使用閘門。不要鑽過邊界圍繩。」閘門關閉時禁止進入野雪區；小學生須有年長者陪同。", "可沒收纜車券並拒絕再次售票。", "野雪區的搜索與救援「至少 ¥100,000」。"],
        ["白馬山谷 Hakuba Valley", "野雪區閘門只設在 ABLE 白馬五龍、八方尾根、栂池、白馬乘鞍與白馬 Cortina；從爺岳、鹿島槍、佐野坂、白馬 47 與岩岳禁止進入。須提交登山申請書。", "停用纜車券並要求離開雪場。", "若出動民間救援隊，費用由獲救者負擔。八方尾根的使用條款列出巡邏隊救援為每名救援人員每小時 ¥20,000、每台壓雪車每小時 ¥50,000。"],
        ["野澤溫泉 Nozawa Onsen", "只能經由 Yamabiko 區頂端的進入閘門前往野雪區；鑽過圍繩「嚴格禁止」。", "可能沒收纜車券、要求離開雪場或拒絕入場。", "救援經由村議會與警察進行，且「會產生救援費用」；未公布金額。"],
        ["湯澤：GALA 湯澤", "沒有野雪區閘門。禁止進入區域有雪崩與迷路風險，不得滑雪；絕對不要越過標竿或網子。", "目前頁面未記載。", "目前頁面未記載。"],
        ["湯澤：苗場（王子）", "只能經由指定閘門離開管理區域，並須向巡邏隊提交登山計畫書。", "可能收回纜車券；進入禁止區域不退費。", "所有搜索與救援費用由獲救者負擔；未公布金額。"],
      ],
    },
    note: (
      <>
        最後確認：{R04}（二世谷規則於 {LAST} 重新確認）。來源：https://www.niseko.ne.jp/en/niseko-rules/；https://www.hakubavalley.com/en/safetytips_en/backcountry/ 與 https://www.hakubavalley.com/info_en/5863/；八方尾根使用條款（happo-one.jp，2020 年 11 月 21 日施行）；https://en.nozawaski.com/the-mountain/moutain-info/to-all-back-country-skiers-and-snowborders/；https://gala.co.jp/winter/course/；https://www.princehotels.co.jp/ski/naeba/winter/coursemap/safety.html。
      </>
    ),
    after: (
      <>
        要規劃雪場本身，請看<Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">白馬滑雪行程（英文）</Link>、<Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">野澤溫泉滑雪（英文）</Link>與<Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">GALA 湯澤一日遊</Link>指南。
      </>
    ),
  },
  rescue: {
    label: "日本的情況",
    h2: "在日本，山區救援的費用由誰支付？",
    intro: (
      <>
        這是國際旅遊保險比較幾乎不會談到的部分，也是雪道外除外條款在日本比想像中更重要的原因。日本的救援並非處處免費，而且雪場會自行公布收費金額。
      </>
    ),
    table: {
      headers: ["項目", "公布的規則", "費用", "為何重要"],
      rows: [
        ["二世谷野雪區閘門", "務必使用閘門；絕不鑽過邊界圍繩；絕不進入禁止區域", "可沒收纜車券，並可能禁止使用各雪場", "二世谷規則不是建議，而是雪場自行公布的規則。第 1 條就是閘門；判斷情況危險時閘門會關閉，關閉時出去即屬禁止行為。"],
        ["二世谷野雪區救援", "邊界外的救援費用由本人支付", "至少 ¥100,000", "這是公布的最低金額，不是估計值；也正是一般保單的雪道外除外條款不會理賠的費用。"],
        ["野雪區的安全帽與訊號器", "所有進入野雪區的人都應配戴安全帽並攜帶雪崩訊號器", "—", "SafetyWing 的條款要求依活動配戴安全帽等適當安全裝備，並將未使用適當安全裝備的事故除外。雪場規則與保單規則方向一致。"],
        ["野雪區的兒童", "小學生若無年長者陪同，不得進入野雪區", "—", "這是雪場規則，而不是父母自行判斷的事，前往比羅夫親子旅行前請先了解。"],
        ["長野縣公營直升機救援（白馬、野澤溫泉、志賀高原）", "縣目前不向個人收取消防或警察的地面或直升機救援費用", "縣收費 ¥0（目前）", "長野縣於 2026 年 1 月 20 日公布的回覆表示，此規定不分國籍一律適用，且縣已開始研議費用分擔。民間救援隊與雪場巡邏隊另行收費。"],
        ["埼玉縣直升機救援", "指定山區適用條例規定的收費", "飛行每 5 分鐘 ¥8,000", "2024 年 4 月 1 日由 ¥5,000 調漲。縣表示過去平均救援約 1 小時，約為 ¥96,000。這證明「日本救援免費」並不是可靠的假設。"],
      ],
    },
    para: (
      <>
        把兩部分放在一起看，結論雖然令人不安，卻很清楚。唯一真正金額龐大、也真正會被收取的費用，也就是圍繩外的救援，正是 SafetyWing Essential 方案明白表示不保的費用，而 World Nomads 只放在最貴的方案中。SafetyWing 的 <strong>Complete 方案</strong>承保認可滑雪場內的搜索與救援，但不保海上與「雪場外的冬季運動中」，且須簽 12 個月約。
      </>
    ),
    note: (
      <>
        二世谷規則與 ¥100,000 救援最低金額出自雪場的規則頁面 niseko.ne.jp。埼玉縣每 5 分鐘 ¥8,000 的直升機收費與平均 1 小時，出自埼玉縣的條例說明頁面，該頁也記載了 2024 年 4 月 1 日由 ¥5,000 調漲。長野縣不向個人收費的立場，出自該縣 2026 年 1 月 20 日公布的回覆。最後確認：{LAST}（https://www.niseko.ne.jp/en/niseko-rules/、https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html），{R04}（https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html）。
      </>
    ),
    cta: "比較 SafetyWing 方案 →",
  },
  cost: {
    label: "保費",
    h2: "日本滑雪保險要多少錢？",
    intro: (
      <>
        SafetyWing Essential 在 10～39 歲為 4 週 US$62.72，承保正規雪道上的雙板與單板滑雪，每名成人可免費加保 1 名出生 14 天～9 歲的兒童；跳躍與特技每 28 天加 US$10。World Nomads 與 Heymondo 不公布定價，依您的年齡、日期與居住國家逐次報價。最後確認：{R05}，https://safetywing.com/nomad-insurance/faq。
      </>
    ),
    table: {
      headers: ["方案", "公布價格", "保障內容", "適合的情況"],
      rows: [
        ["SafetyWing Nomad Insurance Essential", "4 週 US$62.72，10～39 歲", "承保清單包含正規雪道上的雙板與單板滑雪，總上限 US$250,000，終身 US$100,000 緊急轉送，無自負額。", "在圍繩內滑雪的 1～2 週滑雪旅行。明列滑雪的保障中最便宜的選擇。"],
        ["Essential＋Adventure Sports Add-On", "每 28 天 +US$10，僅限訂閱制方案", "增加自由式、跳躍、跳台滑雪與特技。雪道外與直升機滑雪仍除外。", "以訂閱制方案在公園滑的人。固定日期方案無法加購，也不會增加野雪區保障。"],
        ["SafetyWing Nomad Insurance Complete", "每月 US$177.50，18～39 歲，須簽 12 個月約", "年度醫療上限 US$1,500,000，運動項目不需附加保障，認可滑雪場內的搜索與救援。", "本來就需要一年健康保障的人。須簽 12 個月約，不適合單次滑雪旅行。"],
        ["World Nomads Standard／Explorer", "依年齡與日期逐次報價", "緊急醫療 US$125,000／US$150,000，裝備 US$1,000／US$2,000，三家中唯一有雪道外條款。", "日期固定的短期旅行；若打算從野雪區閘門出去滑，選 Explorer 方案。"],
        ["Heymondo", "逐次報價；未公布價格", "醫療最高 US$10,000,000，並明列 US$10,000 的搜索與救援保障。", "若醫療上限與救援保障比公開的滑雪條款更重要；但請先以書面確認滑雪保障。"],
      ],
    },
    note: null,
    para: (
      <>
        表中五項方案有兩項沒有定價，這不是遺漏：World Nomads 與 Heymondo 都依您的年齡與日期逐次報價，唯一可信的數字是您自己的報價結果。公布的兩個數字是 10～39 歲 SafetyWing Essential 的<strong>4 週 US$62.72</strong>，以及 18～39 歲 Complete 的<strong>每月 US$177.50</strong>。Complete 須簽 12 個月約，因此雪場搜索與救援條款無法只為單次旅行購買。價格 {SW} 確認；保險在整趟冬季旅行花費中的位置，請看<Link href="/zh-tw/guides/money/japan-travel-budget" style={L}>日本旅遊預算指南</Link>。
      </>
    ),
    cta: "查看 SafetyWing 報價 →",
  },
  next: {
    label: "投保之後",
    h2: "接下來要訂的：滑雪日與裝備租借",
    paras: [
      <>
        保障確定後，出發前值得預訂的有兩項：<strong>裝備租借</strong>，以及若您住在東京而非雪場，則是<strong>一日遊</strong>。先訂裝備租借，是因為它能解決一個實際的保險問題：沒有任何保單為雙板與單板裝備提供充足的保障。SafetyWing 完全沒有冬季運動裝備專項，World Nomads 的裝備上限為 US$1,000～US$3,000，且無人看管的裝備除外。把自己的裝備帶到日本，等於付超大行李費運送保障不足的物品。提前在白馬或二世谷預訂租借組合可同時避免這兩個問題，第一天早上也不必在 08:00 排隊等租借。
      </>,
      <>
        一日遊有三項細節值得在商品頁確認而非猜測，而且都不是價格：<strong>日期是否在營運季節內</strong>（湯澤與白馬一日遊只在冬季營運，各雪場的開放與結束日期也相差數週）、<strong>纜車券與裝備租借是包含在套票內還是另計</strong>，以及<strong>可取消的期限</strong>。取消期限對雪上行程的重要性，高於您在日本預訂的任何其他項目：一月遇到溫暖的一週，雪道確實會關閉。
      </>,
    ],
    ctas: ["東京出發白馬一日遊 →", "札幌出發 二世谷纜車券＋巴士 →", "手稻全包滑雪一日遊 →", "東京出發滑雪一日遊 →", "二世谷滑雪裝備租借 →"],
  },
  liftLinks: [
    <>
      各雪場的纜車券價格，請看<Link href="/zh-tw/guides/attractions/niseko-lift-ticket" style={L}>二世谷纜車券價格</Link>、<Link href="/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket" style={L}>白馬 47 與五龍</Link>（售票櫃檯 1 日 ¥10,000）與<Link href="/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket" style={L}>栂池高原</Link>（1 日 ¥9,800）。
    </>,
    <>
      纜車券價格另可參考<Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={L}>石打丸山（英文）</Link>（售票櫃檯 1 日 ¥8,500）、<Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={L}>神立（英文）</Link>（平日 ¥5,800）、<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={L}>安比高原（英文）</Link>（¥9,500）與<Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={L}>輕井澤王子大飯店滑雪場（英文）</Link>（主要雪季 ¥10,000）。
    </>,
  ],
  faq,
  related: [
    { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日遊 2026-27：手稻、喜樂樂、留壽都行程" },
    { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪：接送、教練課與四大區域" },
    { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京到 GALA 湯澤：新幹線直達時間與票價" },
    { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
    { href: "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出發小樽一日遊" },
    { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期、免費參觀與旅行團" },
    { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季 12 天行程" },
    { href: "/zh-tw/guides/money/best-travel-insurance-japan", title: "日本旅遊保險推薦 2026：價格與保障比較" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "日本旅遊 SafetyWing vs Heymondo（英文）" },
    { href: "/zh-tw/guides/money/japan-travel-budget", title: "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理" },
    { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "東京出發輕井澤一日遊（英文）" },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選" },
    { href: "/guides/money", title: "日本金錢與付款指南總覽（英文）" },
  ],
  banner: {
    title: "一道閘門，決定您需要哪一種保險",
    desc: "在圍繩內，配戴安全帽加上正規雪道保障就足夠，而且便宜。穿過野雪區閘門，您就落在所有一般保單之外，並適用公布的 ¥100,000 救援費用。請在投保前就決定這趟要怎麼滑，而不是搭纜車到了山頂才決定。",
    swCta: "查看 SafetyWing 報價 →",
    rentalCta: "查看滑雪裝備租借 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwJapanSkiTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  const label = monthLabel(updated.iso, LOCALE);
  return (
    <SkiInsuranceIntl
      copy={{ ...copy, eyebrow: `更新於 ${label}`, badges: [`更新於 ${label}`, "依保險公司公布的條款", "雪道外的界線"] }}
      updated={updated}
      tourPicks={
        <KlookTourPicks
          heading="保險確定後，預訂滑雪日與裝備租借"
          intro="適合短期冬季停留的東京出發一日遊，以及白馬與二世谷出發前就預訂、不必在 08:00 排隊的租借組合。請在商品頁查看您選擇日期的可預訂狀況與目前價格，並確認纜車券是否包含在套票內。"
          tours={[
            withKlookLocale(nisekoHirafuLiftPassBusTour, LOCALE, {
              title: "札幌出發 二世谷 Grand Hirafu 滑雪行程（6 小時纜車券＋巴士）",
              desc: "在 Grand Hirafu 滑雪 6 小時，札幌市區來回巴士與纜車券一次預訂，市區有多個上車地點",
            }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "札幌手稻全包式雙板或單板滑雪一日遊",
              desc: "從札幌出發的手稻一日遊，交通、纜車券、雙板或單板、雪靴與雪衣包含在一次預訂中，以適合初學者販售",
            }),
            withKlookLocale(hakubaSkiResortDayTourTokyo, LOCALE, {
              title: "東京出發長野白馬滑雪場一日遊",
              desc: "從東京出發的白馬山谷（Hakuba Valley）一日遊，可從 4 座滑雪場中擇一前往，行程費用包含纜車券與裝備租借",
            }),
            withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
              title: "白馬八方尾根：東京來回巴士＋纜車券＋雪具租借",
              desc: "八方尾根的纜車與吊椅共通券與雙板或單板雪具組，加上東京來回巴士",
            }),
            withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
              title: "東京出發 GALA 湯澤／苗場滑雪場一日遊",
              desc: "冬季從東京包車前往湯澤地區雪場的一日遊，預訂時選擇雪場",
            }),
            withKlookLocale(karuizawaSkiSnowDayTour, LOCALE, {
              title: "東京出發輕井澤滑雪與玩雪一日遊",
              desc: "搭來回巴士前往輕井澤滑雪場，在雪地上約 5 小時，於王子雪場自 10 月底開放的雪季期間舉辦",
            }),
            withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
              title: "二世谷滑雪與單板雪具租借（Rhythm，比羅夫）",
              desc: "出發前預訂雙板或單板、雪靴與雪衣，在二世谷纜車山腳的比羅夫領取雪具",
            }),
            withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
              title: "白馬滑雪與單板裝備租借（1～7 天）",
              desc: "白馬村的雪具租借方案，依天數計價，可事先預訂，不必當天早上排隊",
            }),
            withKlookLocale(spicyHakubaSkiRental, LOCALE, {
              title: "Spicy 雙板與單板雪具組租借（長野白馬）",
              desc: "事先預訂在八方、岩岳、栂池、Echoland 與和田野的 Spicy 店鋪領取的雙板與單板雪具組",
            }),
          ]}
        />
      }
    />
  );
}
