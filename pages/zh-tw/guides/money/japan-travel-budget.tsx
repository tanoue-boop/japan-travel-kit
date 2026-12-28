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
 * Traditional Chinese (Taiwan) edition of /guides/money/japan-travel-budget (task jtk-20261228-TR01).
 * The same sections, tables, figures and check dates as the English page; the figures come from B in
 * components/JapanTravelBudgetIntl.tsx. Chinese paragraphs stay on one JSX line (a line break renders
 * as a space).
 *
 * Title: "日本自由行預算一天多少" with "日本旅遊費用" and "交通費" (money101, livejapan, funliday), checked
 * 27 Dec 2026. The cash question stays with how-much-yen-to-bring-japan.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/japan-travel-budget";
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

const TITLE = "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理";
const H1 = "日本自由行預算一天多少？2026 日本旅遊費用・住宿・交通費整理";
const DESC = `日本自由行預算一天多少？日本旅遊費用含住宿每人每天：省錢型約 ${B.allinSave} 以內、標準型 ${B.allinMidLow}–${B.allinMidHigh}、舒適型約 ${B.allinTreat} 起，交通費、餐費與住宿稅皆以官方價格計算。`;

const faq = [
  {
    q: "日本自由行一天需要多少錢？",
    a: `標準型每人每天約 ${B.allinMidLow}–${B.allinMidHigh}（${B.usdMidLow}–${B.usdMidHigh}），含住宿、餐費、市區交通與一個付費景點。省錢型住 ¥10,000 以下的房間、吃連鎖店，最多約 ${B.allinSave}（${B.usdSave}）；舒適型住 ¥15,000 以上的房間、吃一次飯店餐廳套餐，約 ${B.allinTreat}（${B.usdTreat}）起。房價以東京住宿稅各級距的下限計算，長途列車與機票另計。美元以美國聯準會 ${FX_DATE} 的匯率 ¥${B.fx} = US$1 換算。`,
  },
  {
    q: "日本旅遊的交通費一天要抓多少？",
    a: `同一個城市內為 ¥356–¥1,100：在東京用 IC 卡搭 2～3 次 ¥178 的地鐵，或買一張一日券。一日券為東京地鐵 24 小時券 ¥700、大阪 Enjoy Eco Card 平日 ¥820、札幌地下鐵平日一日券 ¥830、京都地下鐵・巴士一日券 ¥1,100。搭新幹線的日子，希望號指定席東京–京都另加 ¥13,970，東京–廣島另加 ¥19,560。票價於 2026 年 10 月 28 日至 11 月 16 日向各營運公司確認。`,
  },
  {
    q: "2026 年去日本旅遊貴嗎？",
    a: `日常開銷不貴：東京地鐵一次 ¥178、連鎖店中華拉麵 ¥420、吉野家牛丼 ¥498，東京都廳展望室免費。貴的是住宿與長途鐵路：到京都的新幹線 ¥13,970，JR Pass 7 日券在 2026 年 10 月調漲後為線上 ¥50,000、旅行社 ¥53,000。以 ¥${B.fx} = US$1（${FX_DATE}）換算，標準型一天 ${B.allinMidLow}–${B.allinMidHigh} 為 ${B.usdMidLow}–${B.usdMidHigh}。`,
  },
  {
    q: "在日本怎麼省錢？",
    a: `東京的房間每人控制在 ¥10,000 以下就不用付住宿稅；指定時段的門票在網路上買（澀谷SKY 線上 ${B.shibuyaAdult}，現場 ${B.shibuyaDoor}）；市區觀光日使用票券：¥2,000 的 Tokyo Subway Ticket 72 小時券，以每次 ¥178 計算，從第 12 次搭乘起比單次購票便宜；在公開價格的連鎖店用餐；用實際行程比較 JR Pass，因為東京–京都–廣島–東京一圈的票價合計，比 7 日券線上價格 ¥50,000（旅行社 ¥53,000）還低；行動數據在出發前購買，不要在機場櫃檯買。`,
  },
  {
    q: "以我的預算來說，JR Pass 划算嗎？",
    a: `只有行程比黃金路線更密集時才划算。JR Pass 普通車廂 7 日券線上購買 ¥50,000，向海外旅行社購買兌換券（Exchange Order）¥53,000，價格於 ${PASS} 依 JR 集團的價目表確認。相對地，本頁可用 JR Pass 搭乘的票價為東京–京都 ¥13,970、京都–廣島 ¥11,400、廣島–東京 ¥19,080，東京–京都–廣島–東京整圈合計 ¥44,450，比 JR Pass 便宜 ¥5,550。若行程是東京加上一兩段城市間移動，按區間單獨購票較便宜；若再加上金澤、東北或北海道，JR Pass 開始變得划算。票價為本站資料截至 ${FARE_AS_OF} 的四捨五入參考值。`,
  },
];

const copy: JapanTravelBudgetCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本自由行預算" }],
  updatedPrefix: (label) => `更新：${label}`,
  heroSubtitle: <>本頁所列的日圓金額皆為公開價格（營運公司公布的票價、官方門票價格、地方政府的住宿稅級距），或由這些價格計算而來，計算過程也一併列出。價格於 {OWN} 確認。</>,
  badges: ["只用官方價格", `${OWN} 確認`],
  answer: [
    <>去日本旅遊貴嗎？日常開銷並不高。<strong>日本自由行每人每天的預算，省錢型約 {B.allinSave}（{B.usdSave}）以內，標準型 {B.allinMidLow}–{B.allinMidHigh}（{B.usdMidLow}–{B.usdMidHigh}），舒適型約 {B.allinTreat}（{B.usdTreat}）起，含住宿、三餐、市區交通與一個付費景點。</strong>省錢型以 ¥10,000 以下的住宿及連鎖餐飲店餐點為主；舒適型以 ¥15,000 以上的住宿及一餐飯店餐廳套餐為主。長途列車另外計算：東京到京都的希望號（Nozomi）指定席單程 ¥13,970。美元以美國聯準會 H.10 於 {FX_DATE} 的匯率 ¥{B.fx} = US$1 換算。</>,
    <>這些合計都是可以自行查證的公開價格相加：使用 IC 卡搭乘地鐵，每次 ¥178、日高屋中華拉麵 ¥420、吉野家牛丼 ¥498、東京鐵塔主展望台 ¥1,500、澀谷 SKY 線上預購門票 {B.sightMidHigh}。房價會依日期變動，因此住宿費以東京都住宿稅各級距的下限計算：每人每晚 ¥10,000 以下免稅，¥10,000–¥15,000 為 ¥100，以上為 ¥200。</>,
    <>兩者相加，<strong>標準型 7 晚的總費用約 {B.weekMidLow}–{B.weekMidHigh}</strong>；住宿費控制在免稅級距內則約 {B.weekSave} 以內。以上不含國際機票與長途列車。長途列車不是每天的開銷，要另列一項：到京都的新幹線 {B.tokyoKyoto}，JR Pass 7 日券 {B.pass7Online}，只有行程比黃金路線一圈更密集時才划算。如果只去東京，<Link href="/guides/money/tokyo-trip-cost" hrefLang="en">東京旅遊費用指南{EN}</Link>以東京都的旅客調查計算；第一次去日本的話，<Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en">第一次日本行程{EN}</Link>提供 9 天的旅遊路線，可依上述每日預算估算總費用。整體旅遊支出也有官方統計數據可供參考：日本觀光廳的訪日外國人消費動向調查，2026 年 7～9 月（初步統計）每位旅客的旅行支出為 <strong>¥234,000</strong>，總額 2 兆 2,076 億日圓。於 mlit.go.jp 在 {OWN} 確認。關於信用卡、現金付款及 ATM 提款，請看<Link href="/guides/money" hrefLang="en" style={LT}>日本貨幣與付款方式指南{EN}</Link>；現金部分請看<Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={LT}>日本旅遊要帶多少日圓</Link>；信用卡依帳戶所在國家整理於<Link href="/zh-tw/guides/money/best-travel-card-japan" style={LT}>日本旅遊信用卡推薦</Link>。</>,
  ],
  perDay: {
    label: "每日總預算（含住宿）",
    h2: "日本自由行一天需要多少錢？",
    intro: <>標準型含住宿每人每天 {B.allinMidLow}–{B.allinMidHigh}（{B.usdMidLow}–{B.usdMidHigh}）。表中列出每一項的金額，您可以依自己的旅遊計畫調整各項預算。</>,
    headers: ["類型", "住宿費（每人每晚）", "餐費", "市區交通", "一個景點", "每天合計", "美元換算"],
    rows: [
      ["標準型：多數第一次去日本的旅客適用", "¥10,100–¥15,100（¥10,000–¥15,000 的房間 + 東京住宿稅 ¥100）", B.foodMid, B.transportMid, B.sightMid, `${B.allinMidLow}–${B.allinMidHigh}`, `${B.usdMidLow}–${B.usdMidHigh}`],
      ["省錢型", "¥10,000 以下（東京住宿稅免稅級距）", B.foodSave, B.transportSave, "¥0", `最多約 ${B.allinSave}`, `最多約 ${B.usdSave}`],
      ["舒適型", "¥15,200 起（¥15,000 以上的房間 + 東京住宿稅 ¥200）", B.foodTreat, B.transportTreat, B.sightTreat, `約 ${B.allinTreat} 起`, `約 ${B.usdTreat} 起`],
    ],
    note: <>最後確認：{d(ISO.lastChecked)}（匯率、東京地鐵票價）。菜單價格、東京票券與東京住宿稅級距於 {OWN} 確認；門票確認日期見下方觀光表。每人計算，不含機票與長途列車。餐費：省錢型為兩個飯糰、連鎖店拉麵與牛丼；標準型為飯糰、拉麵與八盤迴轉壽司；舒適型為一次帝國飯店「なだ万（Nadaman）」套餐。資料來源：<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>、<a href={TOKYO_TAX_URL} target="_blank" rel="noopener noreferrer">tax.metro.tokyo.lg.jp</a>、<a href={FX_URL} target="_blank" rel="noopener noreferrer">Federal Reserve H.10</a>（US$1 = ¥{B.fx}，{FX_DATE}）。各項費用及計算明細見下方<a href="#per-category" style={{ color: "var(--red)", fontWeight: 600 }}>每日預算明細</a>。</>,
  },
  nextStep: {
    label: "下一步",
    h2: "抵達前：行動數據與機場列車",
    intro: "旅行前即可以您所在國家或地區的貨幣預先付款的兩項費用：行動數據與機場列車。",
    cards: [
      {
        kind: `eSIM：輸入折扣碼 ${SIMBYE_DISCOUNT_CODE}，享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `出發前先安裝，通過入境審查時地圖、乘車 App 與飯店入住就能用。透過此連結，所有方案皆可享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）的數據，可以和門票、機場接送在同一個 Klook 結帳流程中購買。",
        cta: "查看 Klook eSIM 方案 →",
      },
      {
        kind: "成田機場 → 東京",
        title: "京成 Skyliner 車票",
        why: "從成田到日暮里與上野最快的列車；出發前購票，抵達後即可直接前往月台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "關西機場 → 大阪／京都",
        title: "JR HARUKA 機場特急",
        why: "從關西機場直達天王寺、新大阪與京都，是可以在抵達前先購買的車票。",
        cta: "查看 HARUKA 車票 →",
      },
    ],
    note: "以上連結前往 Klook 與 Simbye，兩家會支付我們佣金，您不需多付費用。價格及票券供應情況以各平台為準，請在商品頁面選擇您的日期確認。",
  },
  quick: {
    label: "重點整理",
    stats: [
      ["省錢型，每天（不含住宿）", B.daySave],
      ["標準型，每天（不含住宿）", B.dayMid],
      ["7 晚總費用（含住宿）", `${B.weekMidLow}–${B.weekMidHigh}`],
    ],
    text: <><strong>決定預算的是兩項：</strong>住宿與長途鐵路。其他開銷都比一般人想像的低：地鐵一次 ¥178，連鎖店拉麵 ¥420，東京數一數二的展望台之一完全免費。</>,
  },
  tokyoOnly: {
    label: "只去東京嗎？",
    text: <>本頁計算的是包含長途鐵路的日本全境旅行。僅在東京旅遊的行程另行估算：依東京都 2025 年外國旅客消費調查，列出每天金額與 3、5、7 天合計。</>,
    cta: `東京旅遊費用：每天與 5 天合計${EN} →`,
  },
  city: {
    label: "各城市",
    h2: "東京、京都、大阪、北海道的每日預算會不同嗎？",
    intro: <>每天只差幾百日圓，會變動的是住宿稅與一日券。京都的所有住宿皆須繳納住宿稅，大阪 ¥5,000 以下的房間免稅，札幌自 2026 年 4 月起 ¥20,000 以下的房間每晚加 ¥300。</>,
    headers: ["城市", "住宿稅（每人每晚）", "單程一次", "一日券", "與東京標準型一天相比", "資料來源"],
    rows: [
      ["東京（上表的基準）", "¥10,000 以下 ¥0；未滿 ¥15,000 為 ¥100；¥15,000 以上 ¥200", "東京地鐵 1–6 公里 IC ¥178／車票 ¥180", "東京地鐵 24 小時券 ¥700；Tokyo Subway Ticket 24／48／72 小時 ¥1,000／¥1,500／¥2,000", `上方標準型一天：${B.allinMidLow}–${B.allinMidHigh}。`, `tax.metro.tokyo.lg.jp ${OWN}；tokyometro.jp ${d(ISO.tokyoMetro)}`],
      ["京都", "所有住宿皆須繳納住宿稅：未滿 ¥6,000 為 ¥200；未滿 ¥20,000 為 ¥400；未滿 ¥50,000 為 ¥1,000", "市營巴士 ¥230（單一票價）；地下鐵 ¥220–¥360", "地下鐵・巴士一日券 ¥1,100；地下鐵專用 ¥800", "¥10,000–¥15,000 的房間每晚多 ¥300（稅額 ¥400，東京為 ¥100）；東京免稅的 ¥10,000 以下房間，在京都多 ¥200–¥400。一日券比東京貴。", `city.kyoto.lg.jp ${OWN}（稅）、${d(ISO.kyotoKotsu)}（票價）`],
      ["大阪", "¥5,000 以下 ¥0；未滿 ¥15,000 為 ¥200；未滿 ¥20,000 為 ¥400；¥20,000 以上 ¥500", "3–7 公里 ¥240，例如梅田–難波", "Enjoy Eco Card 平日 ¥820、週末 ¥620", "¥10,000–¥15,000 的房間每晚多 ¥100（稅額 ¥200，東京為 ¥100）。平日一日券與東京差不多，週末券較便宜。", `pref.osaka.lg.jp ${OWN}；subway.osakametro.co.jp ${d(ISO.osakaMetro)}`],
      ["札幌（冬季北海道）", "未滿 ¥20,000 為 ¥300；未滿 ¥50,000 為 ¥400；¥50,000 以上 ¥1,000（自 2026 年 4 月 1 日起札幌市稅與北海道稅合計）", "地下鐵一區 ¥210", "平日一日券 ¥830；週末 Donichika ¥520", "比東京 ¥100 級距每晚多 ¥200 稅，另加新千歲–札幌單程 ¥1,230。滑雪季機場列車的一般車廂常被滑雪包擠滿，u-seat 指定席 另加 ¥1,000。", `city.sapporo.jp ${d(ISO.sapporoTax)}（稅）、${d(ISO.sapporoSubway)}（地下鐵）；jrhokkaido.co.jp ${d(ISO.jrHokkaido)}`],
    ],
    note: <>最後確認：{d(ISO.lastChecked)}（札幌與北海道住宿稅、東京地鐵）。官方頁面：<a href={SAPPORO_TAX_URL} target="_blank" rel="noopener noreferrer">city.sapporo.jp</a>、<a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">Kyoto City Bus &amp; Subway</a>、<a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">Osaka Metro</a>、<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">Tokyo Metro</a>。京都較高的級距（¥4,000 與 ¥10,000）列在下方住宿表。冬天去北方，大眾運輸不方便的日子請看<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={L}>北海道冬季行程指南</Link>；各一日券何時划算，請看<Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>京都地下鐵・巴士一日券{EN}</Link>與<Link href="/zh-tw/guides/transport/osaka-metro-pass" style={L}>大阪地鐵票券</Link>指南。</>,
  },
  transport: {
    label: "每天交通費",
    h2: "日本旅遊的交通費一天要抓多少？",
    intro: <>市區觀光日為 ¥356–¥1,100：單程 2～3 次，或一張一日券。搭新幹線的日子，希望號指定席另加 ¥13,970（東京–京都）到 ¥19,560（東京–廣島），所以長途鐵路應該在預算中另列一項，而不是算進每日開銷。東京到大阪最便宜的方式是<Link href="/zh-tw/guides/transport/tokyo-to-osaka-night-bus">東京到大阪夜行巴士</Link>，夜間一個座位約 ¥3,000 起（WILLER TRAVEL 與西日本 JR 巴士，{d(ISO.nightBus)} 確認）。</>,
    headers: ["車票", "成人票價", "資料來源"],
    rows: [
      ["結論：搭地鐵與巴士的市區觀光日", "¥356–¥1,100：單程 2～3 次，或一張一日券。搭新幹線的日子另加 ¥13,970–¥19,560。", "下表各項費用的合計"],
      ["東京地鐵最短區間（1–6 公里）", "IC 卡 ¥178、車票 ¥180（兒童 ¥89／¥90）", `tokyometro.jp，${d(ISO.tokyoMetro)}`],
      ["東京：24 小時券", "東京地鐵 24 小時券 ¥700；Tokyo Subway Ticket ¥1,000（東京地鐵 + 都營，旅客專用）", `tokyometro.jp，${OWN}`],
      ["大阪地鐵梅田–難波（3–7 公里）", "¥240", `subway.osakametro.co.jp，${d(ISO.osakaMetro)}`],
      ["大阪：Enjoy Eco Card（一日券）", "平日 ¥820，週末與假日 ¥620", `subway.osakametro.co.jp，${d(ISO.osakaMetro)}`],
      ["京都：市營巴士／地下鐵", "巴士採單一票價 ¥230；地下鐵依距離 ¥220–¥360", `city.kyoto.lg.jp/kotsu，${d(ISO.kyotoKotsu)}`],
      ["京都：地下鐵・巴士一日券", "¥1,100（地下鐵專用 ¥800）", `city.kyoto.lg.jp/kotsu，${d(ISO.kyotoKotsu)}`],
      ["札幌地下鐵：單程／一日券", "一區 ¥210；平日一日券 ¥830；Donichika ¥520", `city.sapporo.jp，${d(ISO.sapporoSubway)}`],
      ["新幹線東京–京都，希望號指定席", "¥13,970（自由席 ¥13,320）", `smart-ex.jp 的 smartEX 價目表，${d(ISO.smartex)}`],
      ["新幹線東京–新大阪，希望號指定席", "車站窗口 ¥14,720", `JR 東海 2026 年 10 月 16 日公告，${d(ISO.jrCentral)} 確認`],
      ["新幹線東京–廣島，希望號指定席", "¥19,560", `JR 西日本 Smart EX 頁面，tickets.jr-odekake.net，${d(ISO.jrWest)}`],
      ["機場列車新千歲–札幌（快速 Airport）", "¥1,230", `jrhokkaido.co.jp，${d(ISO.jrHokkaido)}`],
      ["JAPAN RAIL PASS 普通車廂 7 日券", "線上購買 ¥50,000；兌換券（Exchange Order）¥53,000", `japanrailpass.net，${d(ISO.jrPass)}`],
    ],
    note: <>最後確認：{d(ISO.lastChecked)}（東京地鐵、JR Pass）。官方頁面：<a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>、<a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">subway.osakametro.co.jp</a>、<a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">city.kyoto.lg.jp/kotsu</a>、<a href={SMARTEX_URL} target="_blank" rel="noopener noreferrer">smart-ex.jp</a>、<a href={JR_CENTRAL_URL} target="_blank" rel="noopener noreferrer">JR Central</a>、<a href={JRPASS_URL} target="_blank" rel="noopener noreferrer">japanrailpass.net</a>。依 JR 東海與 JR 西日本 2026 年 10 月 16 日的公告，自 2027 年 7 月 1 日起購買的希望號車票將調漲。各城市更多票價見<Link href="/guides/transport" hrefLang="en" style={L}>日本交通指南{EN}</Link>，完整新幹線票價表見<Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={L}>新幹線指南{EN}</Link>。</>,
  },
  trip: {
    label: "整趟旅行",
    h2: "去日本旅遊一趟要花多少錢？",
    intro: <>依下一張表的公開價格，標準型 3 晚不含住宿為 {B.mid3}，7 晚為 {B.mid7}。住宿費另外加上，依您選擇預訂的東京住宿稅三個級距之一計算；這是日本旅遊預算中唯一無法事先準確報價的部分。</>,
    headers: ["旅行天數", "省錢型", "標準型", "舒適型", "住宿費（依東京住宿稅級距另加）"],
    rows: B.trips.map((t) => [`${t.n} 天／${t.n} 晚`, t.save, t.mid, t.treat, `免稅級距：${t.free} 以下 · ¥100 級距：${t.midBand} · ¥200 級距：${t.top} 起`]),
    note: <>每人計算，每天算一晚，不含國際機票與長途列車。三種預算類型的金額皆依下方明細表加總計算；住宿費欄位是東京住宿稅各級距的下限加上稅額。所有數字都是 {OWN} 確認的公開價格，或本站附日期的價格紀錄，來源列在各表中。若想了解 10 天預算如何安排成實際行程（東京、京都、大阪共 9 晚，含長途列車票價），請看<Link href="/guides/attractions/japan-10-day-itinerary" hrefLang="en">日本 10 天行程{EN}</Link>。</>,
  },
  perCategory: {
    label: "每日預算明細",
    h2: "日本自由行每天的預算怎麼分配？",
    intro: <>不含住宿，省錢型 {B.daySave}，標準型 {B.dayMid}。以下列出每一筆的去向，表中列有各項費用的計算明細，您可以依自己的旅遊計畫調整各項預算。</>,
    headers: ["", "省錢型", "標準型", "舒適型"],
    rows: [
      ["餐費，三餐", `sej.co.jp、hidakaya.hiday.co.jp、yoshinoya.com、stores.kourakuen.co.jp、kurasushi.co.jp、imperialhotel.co.jp，皆於 ${OWN} 確認`, `${B.foodSave}：兩個飯糰（每個 ¥145.80–¥196.56）、日高屋 ¥420 中華拉麵、吉野家 ¥498 牛丼`, `${B.foodMid}：飯糰 ¥393、幸樂苑 ¥490 中華拉麵、藏壽司八盤（每盤 ¥110–¥145）`, `${B.foodTreat}：同樣的早餐，加上一次帝國飯店 Nadaman 套餐：午餐 ¥9,000、晚餐 ¥28,000`],
      ["市區交通（東京）", `tokyometro.jp，${OWN} 確認`, `${B.transportSave}：以 IC 最低票價 ¥178 搭 2～3 次`, `${B.transportMid}：¥2,000 的 Tokyo Subway Ticket 分攤 72 小時，或 ¥700 的東京地鐵 24 小時券`, `${B.transportTreat}：東京周遊券（Tokyo Combination Ticket），另含 23 區內的 JR、巴士與路面電車`],
      ["一個付費景點", `經本站門票價格表確認的官方網站：metro.tokyo.lg.jp ${d(ISO.tocho)}、tokyotower.co.jp ${d(ISO.tokyoTower)}、Shibuya Sky ${d(ISO.shibuyaSky)}、teamLab Planets ${d(ISO.teamlabPlanets)}`, "¥0：東京都廳展望室免費，也不需要任何門票", `${B.sightMid}：東京鐵塔主展望台 ¥1,500，或 15:00 前入場、線上預購的澀谷SKY ${B.sightMidHigh}`, `${B.sightTreat}：teamLab Planets TOKYO，依日期 ¥3,800 起`],
      ["行動數據", `本站每日查詢 eSIM 價格，最近一次查詢日期為 ${d(ISO.esim)}`, `每天 ${B.esimDay}：7 天 eSIM ${B.esimWeek}，出發前以您自己的貨幣購買`, `每天 ${B.esimDay}：同一方案；這是唯一不隨類型變動的項目`, `每天 ${B.esimDay}，若抵達後才購買，費用則依機場櫃檯的售價計算`],
      ["住宿費，每晚", `tax.metro.tokyo.lg.jp，${OWN} 確認。房價不列出：實際房價須以即時搜尋結果為準`, `${B.tokyoFreeBand} 以下：完全不課住宿稅的東京級距`, "¥10,000–¥15,000：此級距東京每晚加 ¥100 住宿稅", "¥15,000 以上：東京每晚加 ¥200"],
      ["每天合計，不含住宿", "上列各項費用合計，不含住宿費", B.daySave, B.dayMid, B.dayTreat],
      ["每天合計，含級距內的房間", "上列各行加上東京住宿稅各級距下限的房間（含稅）", `約 ${B.allinSave} 以內`, `約 ${B.allinMidLow}–${B.allinMidHigh}`, `約 ${B.allinTreat} 起`],
    ],
    totalRows: [5, 6],
    esimRow: 3,
    esimCta: "查看 Klook eSIM 價格 →",
    notes: [
      <>長途鐵路費用不列入本表。{B.tokyoKyoto} 的東京–京都是一次性的費用，不是每天的開銷；把它攤到每一天，預算就會高估或低估，請看下方的票券計算。表中唯一的連結前往 Klook 的日本 eSIM 商品頁；本頁不列任何 Klook 價格，因為 Klook 的價格會依日期而異。</>,
      <>旅遊保險是另一項不算進每日金額的一次性費用。是否必須投保、要保障什麼，請看<Link href="/zh-tw/guides/money/japan-travel-insurance">去日本旅遊需要投保旅平險嗎？</Link>；依旅行天數與年齡的保費與怎麼選，請看<Link href="/zh-tw/guides/money/best-travel-insurance-japan">日本旅遊保險推薦</Link>。以預算項目來說，<Link href="/zh-tw/guides/money/japan-travel-insurance">日本旅遊保險</Link> SafetyWing Essential 兩週在 10～39 歲的報價為 US$31.36（{d(ISO.insurance)}）。</>,
    ],
  },
  things: {
    label: "物價速查",
    h2: "日本物價大概多少？",
    intro: <>簡單說：地鐵一次 ¥178、中華拉麵 ¥420、牛丼 ¥498、便利商店飯糰 ¥145.80 起、展望台 ¥1,500–{B.sightMidHigh}、到京都的新幹線 {B.tokyoKyoto}。以下每一列都註明價格取自哪個網站與確認日期。</>,
    headers: ["項目", "價格", "資料來源"],
    rows: [
      ["東京地鐵最短區間（1–6 公里）", `紙本車票 ¥180，IC 卡 ${B.metroIc}（兒童 ¥90／¥89）`, `tokyometro.jp，${OWN}`],
      ["東京地鐵 24 小時券", B.metro24h, `tokyometro.jp，${OWN}`],
      ["東京地鐵 + 都營地下鐵一日券", `${B.metroToei1Day}（兒童 ¥550）`, `tokyometro.jp，${OWN}`],
      ["Tokyo Subway Ticket 24／48／72 小時（旅客專用）", `${B.subway.replace(/ \/ /g, "／")}，兒童半價`, `tokyometro.jp，${OWN}`],
      ["東京周遊券（Tokyo Combination Ticket：東京地鐵、都營、JR、巴士、路面電車）", `${B.tokyoCombination}（兒童 ¥860）`, `tokyometro.jp，${OWN}`],
      ["便利商店飯糰（7-Eleven）", "依內餡含稅 ¥145.80–¥378", `sej.co.jp，${OWN}`],
      ["連鎖店拉麵：日高屋中華拉麵", `含稅 ${B.hidakaya}`, `hidakaya.hiday.co.jp，${OWN}`],
      ["連鎖店拉麵：幸樂苑中華拉麵", `含稅 ${B.kourakuen}`, `stores.kourakuen.co.jp，${OWN}`],
      ["吉野家牛丼（普通份量）", `內用 ${B.gyudonIn}，外帶 ${B.gyudonOut}，含稅`, `yoshinoya.com，${OWN}`],
      ["迴轉壽司，藏壽司", "依門市等級，每盤 ¥110、¥115、¥125 或 ¥145 起", `kurasushi.co.jp，${OWN}`],
      ["飯店餐廳套餐（東京帝國飯店 Nadaman）", `午餐 ${B.nadamanLunch}，晚餐 ${B.nadamanDinner} 起，含服務費與稅`, `imperialhotel.co.jp，${OWN}`],
      [`${tocho.name}展望室`, "免費，也不需要任何門票", `${tocho.localSource}，${d(ISO.tocho)}`],
      [`${tokyoTower.name}，${tokyoTower.ticket}`, `${tokyoTower.adult}（兒童 ${tokyoTower.child}）`, `${tokyoTower.localSource}，${d(ISO.tokyoTower)}`],
      [`${skytree.name}天望甲板（350 公尺）`, skytree.adult, `${skytree.localSource}，${d(ISO.tokyoSkytree)}`],
      [shibuya.name, `線上 ${shibuya.adult}，現場 ${shibuya.atDoor}`, `${shibuya.localSource}，${d(ISO.shibuyaSky)}`],
      [planets.name, `${planets.adult}（兒童 ${planets.child}）`, `${planets.localSource}，${d(ISO.teamlabPlanets)}`],
      [`${todaiji.name}${todaiji.ticket}`, `${todaiji.adult}（兒童 ${todaiji.child}）`, `${todaiji.localSource}，${d(ISO.todaiji)}`],
      ["新幹線東京 → 京都，普通車廂指定席", "希望號 ¥13,970，光號或回聲號 ¥13,650，自由席 ¥13,320", `smart-ex.jp 的 smartEX 價目表，${d(ISO.smartex)}`],
      ["成田特快（N'EX），成田機場 → 東京", `${B.naritaTokyo}（四捨五入參考值）`, `data/jr-fares.json，截至 ${FARE_AS_OF}`],
      ["東京住宿稅（每人每晚）", "¥10,000 以下 ¥0；¥10,000 以上未滿 ¥15,000 為 ¥100；¥15,000 以上 ¥200", `tax.metro.tokyo.lg.jp，${OWN}`],
    ],
    note: <>連鎖店價格是各公司公布的全國菜單價格，可能變動；兩項鐵路票價是本站資料的四捨五入參考值，因為 JR 東日本與 JR 東海都沒有公布固定的長途票價表，且 JR 東日本已於 2026 年 3 月 14 日調整票價。完整門票清單請看<Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={L}>日本景點門票價格</Link>表，依城市排列，<Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices#tokyo-ticket-prices" style={L}>東京</Link>、<Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices#osaka-ticket-prices" style={L}>大阪</Link>、<Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices#kyoto-ticket-prices" style={L}>京都</Link>各自列出是否販售當日票。</>,
  },
  stay: {
    label: "住宿",
    h2: "住宿費：依住宿稅級距抓預算，而不是用猜的",
    intro: <>住宿費是日本旅遊預算中最大的一項，其他指南多半自行估一個數字。本頁不這麼做：東京的房價是即時搜尋結果，會隨日期、區域與週次變動。不會變的是地方政府所訂定的三個住宿稅級距；這些級距是依旅客實際支付的房價設定的，比估算出來的平均值更適合拿來規劃。</>,
    headers: ["城市", "免稅", "以上的級距", "資料來源"],
    rows: [
      ["東京", "¥10,000 以下", "¥10,000 以上未滿 ¥15,000 為 ¥100；¥15,000 以上 ¥200。2027 年 4 月 1 日起改為房價的 固定稅率 3%，¥13,000 以下免稅，民宿也納入課稅。", `tax.metro.tokyo.lg.jp，${OWN}`],
      ["京都市", "無：所有住宿皆須繳納住宿稅", "未滿 ¥6,000 為 ¥200；未滿 ¥20,000 為 ¥400；未滿 ¥50,000 為 ¥1,000；未滿 ¥100,000 為 ¥4,000；以上 ¥10,000。2026 年 3 月 1 日起實施，以不含餐費與消費稅的純住宿費計算。", `city.kyoto.lg.jp，${OWN}`],
      ["大阪府", "¥5,000 以下", "未滿 ¥15,000 為 ¥200；未滿 ¥20,000 為 ¥400；¥20,000 以上 ¥500。2026 年 9 月 1 日起實施，先前的免稅門檻為 ¥7,000。", `pref.osaka.lg.jp，${OWN}`],
    ],
    after: <>規劃住宿預算時，可參考此表。在東京，房間每晚控制在 ¥10,000 以下就完全不用付稅，7 晚也在 ¥70,000 以下。京都沒有免稅級距，只需確認住宿適用哪個級距；從 ¥400 跳到 ¥1,000 的門檻是 ¥20,000。大阪的免稅門檻是 ¥5,000，門檻低到多數旅客每晚都須繳納 ¥200 以上的住宿稅。各城市值得比較的區域，請看<Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en" style={L}>東京住宿區域指南{EN}</Link>。</>,
  },
  passes: {
    label: "交通",
    h2: "交通費：票券能省多少",
    intro: <>日本的市區交通便宜，長途交通不便宜，所以兩者要放在預算的不同項目。東京地鐵 1–6 公里紙本車票 ¥180、IC 卡 ¥178 起；到京都的新幹線約 {B.tokyoKyoto}。值得算的是票券什麼時候比單次購票便宜，是否划算可直接依票價計算。</>,
    headers: ["票券", "價格", "不用票券時的相同行程", "何時划算"],
    rows: [
      ["Tokyo Subway Ticket 72 小時", B.subway72, `以 IC 最低票價每次 ${B.metroIc} 計算，¥2,000 相當於搭乘 11 次多一點的車資`, "第 12 次搭乘起比單次購票便宜；而且海外發行的感應式信用卡無法直接感應東京 Metro 與都營地下鐵的驗票閘門。適用東京地鐵與都營，不能搭 JR，所以不含山手線。"],
      ["東京地鐵 24 小時券", B.metro24h, `每次 ${B.metroIc}，¥700 約等於 3 次多一點`, "第 4 次搭乘起划算，但只能搭東京地鐵；中途搭都營線要另外付費。"],
      ["東京地鐵 + 都營一日券", B.metroToei1Day, `每次 ${B.metroIc}，¥1,100 約等於 6 次多一點`, "第 7 次搭乘起划算，也不用分辨哪條線屬於哪家公司。"],
      ["東京周遊券（Tokyo Combination Ticket）", B.tokyoCombination, "兩家地鐵公司、23 區內的 JR、都營巴士與都電荒川線分別購票", "四種之中唯一包含 JR 的票券，所以也是唯一能搭山手線的。"],
      [osakaPass.name, `1 日券 ${osakaPass.adult}，2 日券 ¥5,000`, "大阪地鐵與市營巴士車資，加上各設施門票分別付費", osakaPass.bookingNote],
      ["JAPAN RAIL PASS 普通車廂 7 日券", `線上購買 ${B.pass7Online}，向海外旅行社購買兌換券（Exchange Order）${B.pass7Agency}`, `東京–京都 ${B.tokyoKyoto}、京都–廣島 ${B.kyotoHiroshima}、廣島–東京 ${B.tokyoHiroshima}，合計 ${B.goldenLoop}`, `即使用 JR Pass 可搭的列車走完東京–京都–廣島–東京一圈，也只要 ${B.goldenLoop}，買 JR Pass 反而多花 ${B.passGap}。行程比這更密集時才划算，只走黃金路線時，購買 JR Pass 並不划算。`],
    ],
    note: <>東京地鐵與都營車票價格於 tokyometro.jp 在 {OWN} 確認。大阪周遊卡價格取自 {osakaPass.localSource}，{d(ISO.osakaPass)}。JAPAN RAIL PASS 價格取自 japanrailpass.net 的 JR 集團價目表，{PASS} 確認；新幹線票價為本站資料截至 {FARE_AS_OF} 的四捨五入參考值。您自己的路線可以用<Link href="/zh-tw/guides/transport/jr-pass-guide" style={L}>JR Pass 指南</Link>與其中的計算器試算，市區票券的細節請看<Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={L}>Tokyo Subway Ticket 指南</Link>。</>,
  },
  food: {
    label: "餐費",
    h2: "餐費：日本最便宜的一項",
    intro: <>日本連鎖店會公布全國各門市的餐點價格，所以餐費是日本旅遊預算中唯一可以用實際數字而不是估算來編列的部分。以下價格的一天三餐，最低為 {B.foodSave}，標準型則為 {B.foodMid}。上限取決於其中一餐，而不是三餐都貴。</>,
    headers: ["店家", "品項", "公布價格", "資料來源"],
    rows: [
      ["7-Eleven", "飯糰，依內餡", "含稅 ¥145.80–¥378", `sej.co.jp，${OWN}`],
      ["日高屋", "中華拉麵（基本款）", `含稅 ${B.hidakaya}`, `hidakaya.hiday.co.jp，${OWN}`],
      ["幸樂苑", "中華拉麵", `含稅 ${B.kourakuen}`, `stores.kourakuen.co.jp，${OWN}`],
      ["吉野家", "牛丼（普通份量）", `內用 ${B.gyudonIn}／外帶 ${B.gyudonOut}`, `yoshinoya.com，${OWN}`],
      ["藏壽司", "迴轉壽司，每盤", "依門市等級 ¥110／¥115／¥125／¥145 起", `kurasushi.co.jp，${OWN}`],
      ["東京帝國飯店 Nadaman", "日式套餐，含服務費與稅", `午餐 ${B.nadamanLunch}；晚餐 ${B.nadamanDinner} 起`, `imperialhotel.co.jp，${OWN}`],
    ],
    after: <>從這張表的費用分布，就能看出在日本用餐是否昂貴。最便宜和最貴的一碗拉麵只差約 ¥70；連鎖店晚餐和一次飯店套餐卻差將近 ¥28,000。在日本吃得好不太花錢，真正昂貴的是較正式的餐廳套餐。所以整趟旅行預留一兩次正式餐點的預算，其餘就在公布價格的店家用餐。</>,
  },
  sights: {
    label: "觀光",
    h2: "觀光費：現場購票時的額外支出",
    intro: <>付費景點在預算中的比重比多數人想的小：東京最划算的展望台免費，付費的介於 ¥1,500 到 ¥3,800。真正增加開銷的，是未事先購票而直接到現場買票：下列五處有三處提前預購比較便宜，或只能事先預購。</>,
    headers: ["設施", "成人", "現場購票", "預購", "資料來源"],
    samePrice: "同價",
    booking: { Required: "必須提前購票", Advised: "建議提前購票", "Not needed": "不需要" },
    after: <>免費的選項值得再提一次：位於新宿的東京都廳 45 樓展望室{tocho.adult}，不需要任何門票，高 202 公尺。如果整趟旅行一個付費展望台就夠，預算最多可省下 {B.sightMidHigh}。怎麼選請看<Link href="/zh-tw/guides/attractions/tokyo-observation-decks" style={L}>東京展望台指南</Link>。</>,
  },
  data: {
    label: "行動數據",
    h2: "行動數據：先買就是最便宜的一項",
    para: <>依每天重新確認的價格，5GB 一週的數據為 {B.esimWeek}，每天約 {B.esimDay}，是整份預算中最小的一項。但它也是最容易買貴的一項，因為另一個選擇是長途飛行後在入境大廳的櫃檯，以日圓價格購買同樣的東西。方案比較請看<Link href="/zh-tw/guides/esim/best-esim-japan" style={L}>日本 eSIM 推薦</Link>或<Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={L}>最便宜的日本 eSIM{EN}</Link>。價格最後確認：{d(ISO.esim)}。</>,
    bookingLead: "預算規劃好了嗎？抵達前先準備行動數據。",
  },
  week: {
    label: "一週",
    h2: "日本旅遊一週要花多少錢？",
    paras: [
      <>東京 7 晚標準型的總費用（含住宿）約 <strong>{B.weekMidLow}–{B.weekMidHigh}</strong>；若住東京免稅級距的房間並在連鎖店用餐，約 <strong>{B.weekSave}</strong> 以內。兩個數字都不含國際機票與長途列車。</>,
      <>鐵路交通費只需計入實際搭乘區間的車資。東京–京都–大阪一週的行程，是一段 {B.tokyoKyoto} 的新幹線，再加一段回程或前往機場，遠低於 JR Pass 7 日券的 {B.pass7Online}；JR Pass 適合比這更密集的一週。如果您正在規劃這樣的一週，<Link href="/guides/attractions/tokyo-5-day-itinerary" hrefLang="en" style={L}>東京 5 天行程{EN}</Link>與<Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" hrefLang="en" style={L}>東京–京都–大阪 7 天行程{EN}</Link>列出每天需要的預訂，可搭配上述預算一起規劃。</>,
    ],
  },
  expensive: {
    label: "印象與實際價格",
    h2: "2026 年去日本旅遊貴嗎？",
    paras: [
      <>除了住宿與長途鐵路，其他都不貴，本頁的公開價格就是證據。地鐵一次 ¥178，連鎖店拉麵 ¥420，牛丼 ¥498。東京數一數二高的展望台之一免費，連門票都不發。任何地方都不需要給小費。</>,
      <>在日本，較昂貴的項目會迅速拉高整體預算：正式的飯店晚餐套餐 ¥28,000，7 日鐵路周遊券 {B.pass7Online}，東京市中心住宿稅最高級距的房間每晚 ¥15,000 起，另加 ¥200 稅。這就是本頁預算類型在較高價位差距特別大的原因：類型之間的差距幾乎全來自住宿費與一餐。</>,
      <>此外，也有官方統計的實際支出數據：日本觀光廳的訪日外國人消費動向調查，2026 年 7～9 月每位旅客的旅行支出為 ¥234,000，比前一年同季增加 6.1%，總額 2 兆 2,076 億日圓。這是一整趟旅行（不限天數、不含機票）的金額，介於上表 10 天預算的標準型與舒適型之間。於 mlit.go.jp 在 {OWN} 確認。</>,
    ],
  },
  yen: {
    label: "現金",
    h2: "去日本要帶多少日圓？",
    paras: [
      <>所需現金及提款次數都比您想像的少。本頁的費用可以清楚分開：交通票券、門票、行動數據與飯店，都能在出發前以自己的貨幣在網路上購買；現金留給連鎖店、小餐廳、寺廟與自動販賣機，也就是 {B.foodSaveLowToMidHigh} 的餐費再加一點餘裕。依旅行類型的每日現金與 3、7、14 天合計，請看<Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={L}>日本旅遊要帶多少日圓</Link>。</>,
      <>之所以建議減少提款次數、提高單次金額，是因為日本 ATM 的手續費按次收取：日本郵政銀行公布每次含稅 ¥220，Seven 銀行則沒有公布金額。在哪裡換匯、匯率如何，請看<Link href="/zh-tw/guides/money/currency-exchange-japan" style={L}>日本換匯指南</Link>；哪些 ATM 接受海外信用卡與手續費，請看<Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南{EN}</Link>；哪些地方仍不能刷卡，請看<Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>現金與信用卡比較{EN}</Link>。</>,
    ],
  },
  save: {
    label: "省錢方法",
    h2: "在日本怎麼省錢？",
    intro: <>六個省錢方法，每一個都有公開數字佐證：指定時段門票線上購買、用自己的行程比較 JR Pass、市區觀光日使用票券、選擇房間的住宿稅級距、在連鎖店用餐、出發前購買行動數據。</>,
    tips: [
      {
        title: "門票在網路上買，不要在售票口買",
        desc: `這是唯一兩邊價格都有公開數字的省錢方法。澀谷SKY 線上 ${B.shibuyaAdult}，現場 ${B.shibuyaDoor}；東京晴空塔當天櫃檯每張加收 ¥500 服務費；teamLab 無界現場購買每位成人貴 ¥200。數字取自各營運公司官網，確認日期見下表。`,
      },
      {
        title: "買鐵路周遊券之前，先用自己的行程算一遍",
        desc: `JR Pass 普通車廂 7 日券線上 ${B.pass7Online}，向海外旅行社購買兌換券（Exchange Order）${B.pass7Agency}，同一張票差 ¥3,000。再把實際要搭的區間加起來：用 JR Pass 可搭的列車走東京–京都–廣島–東京為 ${B.goldenLoop}，比 JR Pass 便宜。JR Pass 價格於 ${PASS} 在 japanrailpass.net 確認。`,
      },
      {
        title: "市區觀光日用一張票券，而不是單次購票",
        desc: `以 IC 最低票價 ¥178 計算，¥2,000 的 Tokyo Subway Ticket 72 小時券從第 12 次搭乘起就比單次購票便宜，三天觀光很少只搭 11 次。大阪的算法不同：${B.osakaPassAdult} 的大阪周遊卡靠的是內含的設施門票，而不是搭乘次數。`,
      },
      {
        title: "選擇住宿時，也要考量適用的住宿稅級距",
        desc: "東京每晚 ¥10,000 以下完全不課住宿稅，¥10,000–¥15,000 為 ¥100，以上為 ¥200；2027 年 4 月 1 日起改為 固定稅率 3%，¥13,000 以下免稅。大阪 ¥5,000 以下免稅。京都的所有住宿皆須繳納住宿稅，從 ¥200 起。兩週的旅行，東京與京都級距的差距是一筆不小的金額。",
      },
      {
        title: "在公布價格的店家用餐",
        desc: `日本連鎖店會在網路上公布價格，所以本頁可以引用：日高屋中華拉麵 ¥420、吉野家牛丼 ¥498、7-Eleven 飯糰 ¥145.80 起、藏壽司每盤 ¥110 起。以這些價格吃三餐，一天 ${B.foodSave}。皆於 ${OWN} 確認。`,
      },
      {
        title: "行動數據在出發前買，不要在機場買",
        desc: `依每天重新確認的價格，5GB 一週的數據為 ${B.esimWeek}，每天約 ${B.esimDay}，以您自己的貨幣在抵達前付清。入境大廳的櫃檯則以自行訂定的日圓價格販售同樣的上網方案。`,
      },
    ],
  },
  hidden: {
    label: "注意",
    h2: "多數日本旅遊預算漏掉的費用",
    headers: ["費用", "實際內容", "資料來源"],
    rows: [
      ["東京住宿稅", "每人每晚 ¥10,000 以下不課稅，¥10,000 以上未滿 ¥15,000 為 ¥100，¥15,000 以上 ¥200。2027 年 4 月 1 日起改為房價的 固定稅率 3%，¥13,000 以下免稅，民宿也納入課稅。", `tax.metro.tokyo.lg.jp，${OWN}`],
      ["京都市住宿稅", "所有住宿皆須繳納住宿稅，沒有免稅級距：未滿 ¥6,000 為 ¥200，¥6,000 以上未滿 ¥20,000 為 ¥400，¥20,000 以上未滿 ¥50,000 為 ¥1,000，¥50,000 以上未滿 ¥100,000 為 ¥4,000，以上 ¥10,000。2026 年 3 月 1 日起實施，市府將房價定義為不含餐費與消費稅的純住宿費。", `city.kyoto.lg.jp，${OWN}`],
      ["大阪府住宿稅", "每人每晚 ¥5,000 以下不課稅，未滿 ¥15,000 為 ¥200，未滿 ¥20,000 為 ¥400，¥20,000 以上 ¥500。2026 年 9 月 1 日起實施；先前的免稅門檻為 ¥7,000。", `pref.osaka.lg.jp，${OWN}`],
      ["海外信用卡在 ATM 的手續費", "與您自己發卡機構收取的費用分開計算。日本郵政銀行說明，部分海外發行的卡片每次可能收取含稅 ¥220 的 ATM 使用手續費；Seven 銀行未公布金額，只說明依卡片品牌而異。因此少次、大額提領比多次小額便宜。", `jp-bank.japanpost.jp 與 sevenbank.co.jp，${d(ISO.atm)} 確認`],
      ["在現場買票而不是線上購票", "雖然不是稅金，卻同樣會增加額外支出。澀谷SKY 櫃檯貴 ¥300，東京晴空塔當天櫃檯每張加收 ¥500 服務費，teamLab 無界現場購買每位成人貴 ¥200。", "各營運公司官網，確認日期見上方預購表"],
      ["小費", "日本沒有給小費的習慣，餐廳、計程車與飯店都不需要。預算中沒有這一項，這是日本比表面價格更便宜的少數原因之一。可能出現的是高級飯店的服務費與居酒屋的小菜費（お通し，otoshi）。", `JNTO，${d(ISO.jnto)} 確認`],
    ],
    paras: [
      <>小費這一項維持 0 即可。<Link href="/guides/money/tipping-in-japan" hrefLang="en" style={L}>日本小費指南{EN}</Link>依 JNTO 官方頁面，逐一說明餐廳服務費、居酒屋的「お通し」及旅館的「心付け」。</>,
      <>任何預算都承擔不了的，是沒有保險的醫療費用：JNTO 說明沒有旅遊保險的旅客可能須支付全額，公布的兩個案例分別為 750 萬日圓與 1,000 萬日圓。日本是否要求投保、保費多少，請看<Link href="/zh-tw/guides/money/japan-travel-insurance" style={L}>去日本旅遊需要投保旅平險嗎？</Link>。</>,
    ],
  },
  wise: <>用 Wise 卡提領現金？<Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在 7-Eleven ATM 使用 Wise 卡{EN}</Link>指南說明每月免費額度（250 GBP、EUR 或 USD）與 Seven 銀行每次提領上限 ¥100,000。</>,
  faqHeading: "日本自由行預算常見問題",
  faq,
  related: [
    { href: "/guides/attractions/japan-5-day-itinerary", title: "日本 5 天行程：東京與京都（英文）" },
    { href: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本 9 天行程（英文）" },
    { href: "/zh-tw/guides/money/how-much-yen-to-bring-japan", title: "日本旅遊要帶多少日圓" },
    { href: "/zh-tw/guides/money/best-travel-insurance-japan", title: "日本旅遊保險推薦 2026：價格與保障比較" },
    { href: "/zh-tw/guides/money/currency-exchange-japan", title: "在日本換日幣哪裡划算？機場換匯、ATM 領日幣比較 2026" },
    { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 指南" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域比較（英文）" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京 5 天行程（英文）" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程：東京、京都、大阪（英文）" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
    { href: "/guides/money/cash-vs-card-japan", title: "日本現金與信用卡怎麼用（英文）" },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：海外信用卡與手續費（英文）" },
    { href: "/zh-tw/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅遊保險推薦" },
    { href: "/guides/money", title: "日本貨幣與付款方式指南（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwJapanTravelBudgetPage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelBudgetIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      blocks={{
        top: (
          <KlookTripPrep
            label="抵達前付款"
            heading="抵達日本前就能付清的項目"
            intro="房間（Klook 飯店）、地鐵票券與機場交通（交通票券）、行動數據（Klook eSIM），都能在出發前以您自己的貨幣付清。Klook 的價格依日期而異，請至各商品頁查詢所選日期的價格。"
            headingLevel={3}
            items={topPrepItems(LOCALE, [
              {
                label: "東京車站・丸之內周邊飯店",
                ctaLabel: "在 Klook 查看飯店價格 →",
                why: "住宿費是預算中唯一會隨日期變動的項目，請先依預計入住日期查詢房價。住東京車站周邊，山手線與新幹線就在飯店附近。",
              },
              {
                label: "Tokyo Subway Ticket（24／48／72 小時）",
                ctaLabel: "查看 Tokyo Subway Ticket →",
                why: "72 小時 ¥2,000，相較於使用 IC 卡每次 ¥178，從第 12 次搭乘起，就比逐次付費更划算；海外發行的感應式信用卡也無法直接感應東京 Metro 與都營地下鐵的驗票閘門。",
              },
              {
                label: "成田特快（N'EX）來回車票",
                ctaLabel: "查看 N'EX 來回票 →",
                why: "如果班機降落在成田機場，機場列車是固定費用，可以在出發前付清，不必下飛機後再到售票機購票。",
              },
              {
                label: "羽田機場利木津巴士",
                ctaLabel: "查看羽田巴士 →",
                why: "如果班機降落在羽田機場，到東京車站或新宿的利木津巴士票價固定，直接載您前往飯店所在的區域。",
              },
              {
                label: "Klook 日本 eSIM",
                ctaLabel: "在 Klook 查看 eSIM 方案 →",
                why: "預算中最小、也最容易買貴的一項：入境大廳的櫃檯以自行訂定的日圓價格販售上網方案。",
              },
            ])}
          />
        ),
        stay: (
          <KlookStayAreas
            heading="住在哪裡，其他預算會更省"
            intro="住宿區域不只關係到房價，也關係到交通費：選對住宿車站，就能以步行代替搭車，省下一天的交通費；選錯住宿地點，每天早上就得多搭兩趟車。以下是在省錢旅行中位置影響最大的區域。價格以您日期的 Klook 搜尋結果為準，因此本頁不列出。"
            areas={stayAreaItems(LOCALE, [
              {
                area: "東京車站・丸之內",
                why: "以交通費而不是房價來說最省的住宿區域：山手線與東海道、東北新幹線都從這裡出發，一日遊不必先橫越市區。",
              },
              {
                area: "東京上野・淺草",
                why: "同樣可利用山手線，且房價通常最低的區域：上野是山手線車站，銀座線通往淺草，從成田出發的京成 Skyliner 抵達這裡比任何地方都快。",
              },
              {
                area: "京都車站",
                why: "京都的所有住宿皆須繳納住宿稅，沒有免稅級距，因此選擇住宿時應以地點帶來的交通便利為優先：觀光用的 100 號與 101 號巴士從站前廣場出發，機場特急 HARUKA 也從同一個車站的月台發車。",
              },
              {
                area: "京都烏丸御池・四條",
                why: "烏丸線與東西線兩條地下鐵唯一交會的地點，住在這裡，在京都觀光一整天都不必搭巴士，而巴士正是京都唯一用票券也解決不了的交通費。",
              },
              {
                area: "大阪梅田",
                why: "大阪每晚 ¥5,000 以下的房間免住宿稅，梅田是 JR 路線的起點：京都線、神戶線、大阪環狀線，新大阪則是御堂筋線兩站。",
              },
              {
                area: "大阪難波",
                why: "道頓堀與黑門市場步行可到，晚上完全不需要車資；前往關西機場的南海電鐵終點站就在下方。",
              },
            ])}
          />
        ),
        transport: (
          <KlookTripPrep
            label="交通先付"
            heading="出發前即可購買的交通票券"
            intro="三種票券，依本文介紹順序排列，而非依銷售推廣排序。請和上表的票價比較：只有您的路線算下來較便宜時，票券才是省錢。"
            items={transportPrepItems(LOCALE, [
              {
                label: "JAPAN RAIL PASS（7、14 或 21 天）",
                ctaLabel: "在 Klook 查看 JR Pass 價格 →",
                why: "購買前先用自己的行程算一遍：JR 價目表的普通車廂 7 日券線上 ¥50,000，本頁的光號票價走東京–京都–廣島–東京合計 ¥44,450，所以只有行程比這更密集時，JR Pass 才是省錢。",
              },
              {
                label: "Tokyo Subway Ticket（24／48／72 小時）",
                ctaLabel: "查看 Tokyo Subway Ticket →",
                why: "東京預算中最便宜、可以事先確定的一項：72 小時 ¥2,000，相較於使用 IC 卡每次 ¥178，從第 12 次搭乘起，就比逐次付費更划算；海外發行的感應式信用卡也無法直接感應東京 Metro 與都營地下鐵的驗票閘門。",
              },
              {
                label: "大阪周遊卡（1 日／2 日）",
                ctaLabel: "查看大阪周遊卡 →",
                why: "大阪周遊卡也可用相同方式計算是否划算，差別在於划算靠的是門票而不是搭乘次數：內含 40 多處設施，所以觀光日比只能搭地鐵的票券划算。不含日本環球影城與海遊館。",
              },
            ])}
          />
        ),
        sightseeing: (
          <KlookTripPrep
            label="一日遊先付"
            heading="無法單靠門票價格估算費用的一日遊"
            intro="導覽一日遊是唯一無法從門票價格推算的觀光費用，因為巴士、導遊服務與門票皆包含在同一筆費用中，現場也沒有對應的購買方式。以下三種一日遊是本站行程經常安排的選項。"
            items={sightseeingPrepItems(LOCALE, [
              {
                label: "東京出發富士山與箱根一日遊",
                ctaLabel: "查看一日遊 →",
                why: "從東京出發、整包預訂比分開購買便宜的一天：富士山五合目與蘆之湖要搭高速巴士、纜車與遊船，否則都得當天分別購買。",
              },
              {
                label: "京都與奈良一日遊（清水寺、伏見稻荷、奈良公園）",
                ctaLabel: "查看京都–奈良一日遊 →",
                why: "一天走清水寺、伏見稻荷與奈良公園，從大阪或京都出發。可以和自行前往的花費比較：東大寺門票 ¥800 加上車資。",
              },
              {
                label: "京都精華一日巴士遊",
                ctaLabel: "查看京都巴士一日遊 →",
                why: "解決京都巴士交通問題的一日遊：一日導覽行程可遊覽金閣寺、伏見稻荷與嵐山竹林，不必一路搭市營巴士、在各點之間查時刻表。",
              },
            ])}
          />
        ),
        data: (
          <KlookTripPrep
            label="行動數據先付"
            heading="抵達前先買好行動數據"
            intro="只有一項，是本頁佣金比例最高的商品，也是這裡唯一沒有經過確認價格的商品。Klook 的價格依日期而異，請打開商品頁查看目前的方案。"
            items={dataPrepItems(LOCALE, [
              {
                label: "Klook 日本 eSIM",
                ctaLabel: "在 Klook 查看 eSIM 方案 →",
                why: "日本旅遊預算中比旅客預期便宜、卻最容易在抵達後買貴的一項：機場櫃檯以自行訂定的日圓價格販售上網方案，eSIM 則能在出發前以您自己的貨幣購買。",
              },
            ])}
          />
        ),
      }}
    />
  );
}
