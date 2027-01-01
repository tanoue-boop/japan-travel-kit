import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KansaiAirportKyotoIntl, {
  BUS_URL,
  ICOCA_PRESS_URL,
  K,
  KIX_BUS_URL,
  L,
  PASS_URL,
  checked,
  ext,
  icocaChecked,
  kixKyotoKlook,
  type KansaiAirportKyotoCopy,
} from "../../../../components/KansaiAirportKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { kansaiAirportKyotoTripPrep, kyotoStayAreas, type KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese edition of /guides/transport/kansai-airport-to-kyoto (task jtk-20270101-TR02):
 * the same blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the
 * layout is components/KansaiAirportKyotoIntl.tsx. Every fare, time, date and source is the English
 * page's.
 *
 * Title term: 關西機場到京都 — how Taiwan guides name this trip (money101.com.tw "2026關西機場到京都交通",
 * funliday.com, Klook zh-TW blog "關西機場到京都》搭HARUKA…", checked 31 Dec 2026), with HARUKA and
 * 利木津巴士 as those pages write them. The visitor ticket is "HARUKA 單程車票", JR West's own
 * Traditional Chinese name (westjr.co.jp/global/tc "單程車票"); ICOCA & HARUKA as JR West writes it
 * (sales ended 30 Sep 2023, as in ic-cards-japan R02).
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kansai-airport-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = kixKyotoKlook(LOCALE);

const PASS = (
  <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={L}>
    JR 關西地區鐵路周遊券
  </Link>
);

/** kansaiAirportKyotoTripPrep without the Kyoto Station hotel line, as on the English page. */
const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都一日遊：伏見稻荷、嵐山與清水寺",
    ctaLabel: "查看京都一日遊 →",
    why: "抵達後首個完整的旅遊日，無須自行規劃行程：這個行程從京都站八條口一側出發，和機場巴士的下車處在同一側。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "月台編號、第 1 航廈 8 號巴士站牌和飯店地圖，通關後立刻就需要上網查詢這些資訊。",
  },
  {
    label: "大阪、京都飯店行李寄送到關西機場或其他飯店",
    ctaLabel: "查看京都飯店 → 關西機場寄送 →",
    why: "回程搭機用：從京都飯店寄出行李，在關西機場領取，在京都的最後一天早上，就不必帶著行李四處移動。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = kansaiAirportKyotoTripPrep
  .filter((item) => item.url !== kyotoStayAreas[0].url)
  .map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: KansaiAirportKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "關西機場到京都交通 2026：HARUKA、利木津巴士比較",
  h1: "關西機場到京都：搭 HARUKA、利木津巴士還是共乘接駁？",
  desc: "關西機場到京都：HARUKA 約 75 分鐘 ¥2,700，最快最便宜；利木津巴士 85–90 分鐘 ¥2,800，末班 23:20；共乘接駁 ¥4,300。",
  trail: [...TRAIL_BASE["zh-tw"], { label: "關西機場到京都" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "從關西機場前往京都的所有交通方式（HARUKA、機場利木津巴士、共乘接駁與包車），以表格整理各種交通方式的票價、車程、首末班時間，以及是否需要事先預訂。",
  badges: ["票價取自 JR 西日本、巴士業者與關西機場官網", "Klook 價格依日期而異，請至商品頁面查詢"],
  quick: {
    label: "快速結論",
    stats: [
      ["最快", "HARUKA，約 75 分鐘，¥2,700"],
      ["行李多", "巴士，約 1 小時 25 分鐘，¥2,800"],
      ["最晚出發", "巴士 23:20（列車 22:16）"],
    ],
    text: (
      <>
        從<strong>關西機場到京都</strong>，<strong>JR HARUKA</strong> 是最快也最便宜的直達方式：使用 JR 西日本的 HARUKA
        單程車票，到京都站<strong>約 75 分鐘</strong>、<strong>¥2,700</strong>，約 6:30 首班，末班車於{" "}
        <strong>22:16</strong> 發車。<strong>機場利木津巴士</strong>約 <strong>1 小時 25–30 分鐘</strong>、
        <strong>¥2,800</strong>，第 1 航廈每天有 48 班車，末班車為 <strong>23:20</strong>，行李放在車底行李艙。要直接到飯店門口的話，Yasaka（彌榮自動車）共乘接送服務每人{" "}
        <strong>¥4,300</strong>，MK 定額計程車每車 ¥23,800 起，過路費另計。舊的 ICOCA &amp; HARUKA 套票自 2023 年 9
        月起已停售。資料來源為 JR 西日本、關西機場與關西機場交通，最後確認日期：{CHECKED}。
      </>
    ),
    osaka: (
      <>
        要去大阪而不是京都？請見
        <Link href="/zh-tw/guides/transport/osaka-airport-transfer" style={L}>關西機場到大阪市區交通攻略</Link>，其中
        <Link href="/zh-tw/guides/transport/osaka-airport-transfer#by-destination" style={L}>關西機場到大阪</Link>
        依大阪各目的地（難波、梅田、新大阪、USJ），分別整理從關西機場搭乘列車、巴士及包車的交通方式；兩種機場列車的直接比較請見
        <Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit" style={L}>HARUKA 與南海 Rapi:t 票價與車程比較</Link>
        。多人同行的話，
        <Link href="/zh-tw/guides/transport/osaka-airport-transfer#taxi-worth-it" style={L}>關西機場接送費用比較表</Link>
        列出購買 4 張 HARUKA 車票（¥10,800）與搭乘 MK 定額計程車到京都站的費用（¥23,800 起，過路費另計）。
      </>
    ),
    ctas: ["HARUKA 車票 →", "利木津巴士 →"],
  },
  sameDay: {
    heading: "從關西機場到京都，可一起預訂的項目",
    cards: [
      {
        kind: "機場接送",
        label: "關西機場到京都包車接送",
        why: "從入境大廳直接送到京都飯店門口，按車計費；若抵達時 HARUKA 末班車已駛離，也可利用此服務，至少須在前一天預訂。",
        ctaLabel: "查看京都包車接送 →",
      },
      {
        kind: "飯店",
        label: "京都站周邊飯店",
        why: "HARUKA 與機場利木津巴士都以京都站為終點，住在車站附近，抵達京都站後就不必再轉乘其他交通工具。",
        ctaLabel: "查看京都站飯店 →",
      },
      {
        kind: "周遊券",
        label: "JR 西日本關西地區鐵路周遊券",
        why: "可搭關西機場出發的 HARUKA，以及前往奈良、大阪、嵐山的 JR 列車，限以「短期滯在」身分入境的旅客使用。",
        ctaLabel: "查看關西地區鐵路周遊券 →",
      },
    ],
  },
  modes: {
    label: "所有方式",
    h2: "關西機場到京都怎麼去？",
    intro:
      "搭 HARUKA 不必轉車，約 75 分鐘、¥2,700；或搭利木津巴士，約 1 小時 25–30 分鐘、¥2,800。巴士的末班車比列車晚約 1 小時，共乘接駁與包車則直接送到住處門口。下表依交通方式整理，所列票價皆為成人單程票價。",
    headers: ["交通方式", "成人票價", "車程", "首末班／班距", "行李", "須事先預訂？"],
    rows: [
      {
        mode: "結論：HARUKA 最快也最便宜；22:16 以後或攜帶較重行李時，建議搭巴士",
        fare: "¥2,700（巴士 ¥2,800）",
        time: "約 75 分鐘（巴士 1 小時 25–30 分鐘）",
        service: "HARUKA 末班車 22:16、巴士末班車 23:20",
        bags: "行李較重、不便自行搬運時，建議搭巴士",
        book: "HARUKA 車票出發前購買，巴士當天購票",
      },
      {
        mode: "JR 特急 HARUKA",
        fare: "HARUKA 單程車票 ¥2,700（兒童 ¥1,350）",
        time: "約 75 分鐘，到京都站",
        service: "平日約 6:30、週末 6:40 首班；末班車於 22:16 發車（京都 23:32 抵達）。9:00–20:00 每 30–40 分鐘一班，其他時段每小時一班",
        bags: "車廂內設有行李架；進出月台時須自行搬運行李",
        book: "外國旅客專用車票只在日本境外販售；自由席車廂無須劃位",
      },
      {
        mode: "機場利木津巴士",
        fare: "¥2,800（兒童 ¥1,400）；來回票 ¥5,100（14 天內有效）",
        time: "約 1 小時 25–30 分鐘，到京都站八條口",
        service: "第 1 航廈每天有 48 班車：首班車 6:45、末班車 23:20（京都 0:45 抵達）",
        bags: "行李可放置於車底行李艙，每位乘客都有座位",
        book: "無須預約，可於乘車處購票；僅前往機場的班次可預約",
      },
      {
        mode: "Yasaka 共乘接送服務",
        fare: "每人 ¥4,300",
        time: "直達目的地門口；車程視其他乘客的下車順序而定",
        service: "預約制",
        bags: "送到飯店門口",
        book: "須預約，最晚於搭乘日前兩天 12:00 完成預約",
      },
      {
        mode: "MK 定額計程車",
        fare: "到京都站八條口每車 ¥23,800 起，過路費另計",
        time: "送到門口",
        service: "預約制，提供適合團體搭乘的廂型車",
        bags: "送到門口；依行李件數選擇車型",
        book: "須事先預約",
      },
      {
        mode: "按表計費的計程車",
        fare: "到 JR 京都站含過路費約 ¥43,150；22:00–5:00 加收 20%",
        time: "約 100 分鐘",
        service: "計程車乘車處，24 小時",
        bags: "送到門口",
        book: "不必",
      },
    ],
    noteLead: `最後確認：${CHECKED}。`,
    sources: [
      "HARUKA 單程車票（westjr.co.jp）",
      "HARUKA 時刻表（JR 西日本）",
      "關西機場 HARUKA 介紹",
      "關西機場列車資訊",
      "關西機場交通京都路線",
      "關西機場巴士站牌",
      "關西機場計程車、接駁與定額車資",
    ],
    sourceSep: "、",
    noteTail: "。車程為規劃用的參考時間；巴士遇塞車會更久，巴士從第 2 航廈發車的時間，比第 1 航廈早約 15 分鐘。",
    ctas: ["在 Klook 購買 HARUKA 車票 →", "在 Klook 購買利木津巴士車票 →"],
  },
  cheapest: {
    label: "最便宜",
    h2: "關西機場到京都最便宜的方式是什麼？",
    text: (
      <>
        ¥2,700 的 HARUKA 單程車票是最便宜的直達方式，比 ¥2,800 的利木津巴士便宜 ¥100。{PASS}一日券同樣是
        ¥2,700，可搭 HARUKA 的自由席，所以機場這一段費用相同；同一天只要再搭一次 JR 去伏見稻荷、嵐山或奈良，購買周遊券就更划算。如果回程也從關西機場搭機，巴士來回票
        14 天內 ¥5,100，比兩張單程（¥5,600）便宜。關西機場–京都當天來回的話，兩張 HARUKA 單程車票共 ¥5,400，{PASS}一日券則是
        ¥2,700；隔天搭機回國的話，兩日券（¥4,700）比兩張單程便宜 ¥700。如果接下來 5 天要去岡山、城崎溫泉或天橋立，
        <Link href="/zh-tw/guides/transport/kansai-wide-area-pass" style={L}>JR 關西廣域鐵路周遊券</Link>（¥12,000）可搭乘
        HARUKA 的指定席，搭機場列車那天就是周遊券的第 1 天。周遊券價格：{ext(PASS_URL, "westjr.co.jp")}，{CHECKED}確認。
      </>
    ),
    ctas: ["HARUKA 單程車票 →", "關西地區鐵路周遊券 →"],
  },
  busOrTrain: {
    label: "列車或巴士",
    h2: "關西機場到京都，搭巴士還是 HARUKA 比較好？",
    text: (
      <>
        若能自行將行李搬上行李架，建議搭乘 HARUKA：車程約 75 分鐘，比巴士的 1 小時 25–30 分鐘短，票價便宜 ¥100，也不會遇到塞車。如果行李較多、不便自行攜帶穿越京都站，建議搭巴士：司機會把行李箱放進車底行李艙，每位乘客都有座位，終點是京都站新幹線一側的八條口。22:16 的
        HARUKA 末班車駛離後，也是搭巴士比較好。從機場出發兩者都不必預約：旅客依排隊順序搭乘巴士，HARUKA 的自由席車廂可用 HARUKA
        單程車票搭乘。{PASS}的紙本票已於 2026 年 9 月 30 日停售，目前以 WEST QR 版本販售，可劃位搭乘 HARUKA
        指定席 2 次，可在搭乘前 30 天起線上劃位。
      </>
    ),
    ctas: ["HARUKA 車票 →", "利木津巴士車票 →"],
  },
  busStop: {
    label: "巴士站牌",
    h2: "在關西機場哪裡搭往京都的利木津巴士？",
    text: (
      <>
        在第 1 航廈 1 樓外的 <strong>8 號巴士乘車處</strong>，或第 2 航廈外的 <strong>2 號巴士乘車處</strong>。車票（¥2,800，兒童
        ¥1,400）在第 1 航廈外巴士與計程車招呼站旁的售票櫃檯、第 2 航廈各利木津巴士站牌前，以及旁邊的自動售票機販售；從機場出發不接受預約，買票後直接上車。往京都的巴士先停第
        2 航廈，約 15 分鐘後到第 1 航廈，所以在第 2 航廈搭車會比表中的第 1 航廈時刻早。終點是京都站新幹線一側的八條口。站牌資訊來自
        {ext(KIX_BUS_URL, "關西機場巴士資訊")}，時刻來自{ext(BUS_URL, "關西機場交通")}，最後確認：{CHECKED}。
      </>
    ),
    cta: "利木津巴士車票 →",
  },
  late: {
    label: "深夜抵達",
    h2: "關西機場到京都的末班車是幾點？",
    text: (
      <>
        HARUKA 末班車於 <strong>22:16</strong> 從關西機場站發車，23:32 抵達京都。往京都的利木津巴士末班車晚約 1
        小時，<strong>23:20</strong> 從第 1 航廈發車，0:45 抵達京都站。班機降落後，辦理入境手續、領取行李及通過海關通常需要 1
        小時，所以若班機預計於 22:00 以後抵達，請優先安排搭乘巴士；預定 22:30 以後抵達的班機請安排包車或在機場附近住一晚。按表計費的計程車到 JR 京都站含過路費約
        ¥43,150，關西機場註明 22:00–5:00 車資加收 20%。事先預訂的車則按車計費：MK 定額計程車到京都站 ¥23,800
        起，過路費另計；<K href={k.privateCar}>Klook 京都包車接送</K>須在前一天預訂。隔天早上的 HARUKA 首班車平日約
        6:30、週末 6:40。如果您想用舊的 ICOCA &amp; HARUKA 優惠，JR 西日本已於 2023 年 9 月 30 日停售（
        {ext(ICOCA_PRESS_URL, "JR 西日本新聞稿")}）；取代該套票的 HARUKA 單程車票只在日本境外販售，請在出發前購買。在京都搭公車與地鐵用的
        <Link href="/zh-tw/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 卡</Link>，在關西機場站售票櫃檯 ¥2,000，其中包含可退還的
        ¥500 押金（{ICOCA_CHECKED}確認）。
      </>
    ),
    h3: "依抵達情況選擇",
    headers: ["您的情況", "建議搭乘", "原因"],
    rows: [
      { you: "住京都站附近，22:00 前抵達", pick: "HARUKA", why: "約 75 分鐘最快，比巴士便宜 ¥100" },
      { you: "每人攜帶 2 件大型行李箱，或有輪椅、嬰兒車", pick: "利木津巴士", why: "行李放置於車底行李艙，可一路搭乘至京都站" },
      { you: "22:00–23:00 抵達", pick: "利木津巴士", why: "第 1 航廈末班巴士 23:20；HARUKA 末班車於 22:16 發車" },
      { you: "住祇園或嵐山，1–2 人同行", pick: "Yasaka 共乘接送服務", why: "每人 ¥4,300 送到飯店門口，不必抵達車站後再轉乘其他交通工具" },
      { you: "3–4 人帶行李", pick: "MK 定額計程車或包車", why: "按車計費（¥23,800 起，過路費另計），送到門口" },
      { you: "末班巴士開走後抵達", pick: "計程車，或在機場附近住一晚", why: "到京都約 ¥43,150，夜間另加收 20% 車資" },
    ],
    note: <>時間與票價同上表，{CHECKED}確認。預留 1 小時辦理通關手續，僅為行程規劃建議，並非機場公布的數字。</>,
    ctas: ["京都包車接送 →", "利木津巴士 →"],
  },
  door: {
    label: "送到門口",
    h2: "到京都飯店，搭共乘接駁還是包車比較好？",
    text: (
      <>
        1–2 人選共乘接駁，3 人以上選包車。Yasaka 共乘接送服務到京都市內飯店或住處每人 ¥4,300，關西機場註明須在前兩天 12:00
        前預約；車程依其他乘客的下車順序而定。包車按車計費：MK 定額計程車到京都站 ¥23,800
        起，過路費另計，可指定團體用廂型車與會說英語的司機。4 人分攤，每人約 ¥6,000（不含過路費），比共乘接送服務每人 ¥4,300
        的費用高，但不必等其他乘客。如果飯店在祇園、東山或嵐山而不在京都站附近，這兩種方式都比搭列車方便，因為不必拖著行李再轉一段車。若搭列車，住宿區域與從車站出發的公車路線請見
        <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={L}>京都住宿區域（英文）</Link>與
        <Link href="/zh-tw/guides/transport/kyoto-transportation" style={L}>京都交通攻略</Link>；提前寄送行李的方式請見
        <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={L}>日本行李寄送（英文）</Link>。下午抵達、住在祇園的話，
        <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={L}>祇園夜間散步導覽（英文）</Link>
        適合安排在抵達當晚，無須自行規劃行程。
      </>
    ),
    cta: "京都包車接送 →",
  },
  stay: {
    heading: "從關西機場入境後，京都住哪裡方便？",
    intro: "HARUKA 和機場巴士都以京都站為終點，第一晚住在京都站附近最方便。空房與價格依日期而異，所以各區域的連結皆導向 Klook 的飯店搜尋結果。",
    areas: [
      { area: "京都站", why: "100 號與 101 號觀光公車的起點，有地鐵烏丸線，也是從關西機場出發的 HARUKA 的終點。" },
      { area: "烏丸御池／四條", why: "地鐵烏丸線與東西線唯一的交會點，無須搭乘公車，即可前往京都市區東西兩側。" },
      { area: "祇園／東山", why: "從京都站搭 100 號公車可到，附近有東西線三條京阪站與東山站，步行可到清水寺。" },
    ],
  },
  esimLead: "月台編號、巴士站牌和飯店地圖都要用手機查，抵達關西機場前請先準備好網路。",
  esimNote: (
    <>
      同一個上網方案即可在關西機場、大阪與京都使用；關西機場入境後能買到哪些方案、哪個最便宜，請見
      <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={{ color: "var(--accent)", fontWeight: 600 }}>
        大阪 eSIM 攻略（英文）
      </Link>
      。若家人或多位同行旅客需要共用網路，也可以在關西機場第 1 航廈領取租用的 Wi-Fi 分享器，
      <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
        日本 Wi-Fi 分享器攻略
      </Link>
      依各家業者整理費用及領取櫃檯資訊。
    </>
  ),
  jw: {
    lead: "多人共用的 WiFi 分享器：",
    body: (n, price, date) =>
      `Japan Wireless 一台分享器最多可同時連接 ${n} 台裝置，網路吃到飽，無每日流量上限，7 天 ${price}（含機場領取、稅金與 ¥500 配送費；japan-wireless.com，${date}確認）。`,
    link: "查看 Japan Wireless →",
    note: "（聯盟行銷連結）",
  },
  faq: [
    {
      q: "關西機場到京都最便宜的方式是什麼？",
      a: `使用 HARUKA 單程車票搭 JR HARUKA，到京都站 ¥2,700（兒童 ¥1,350），約 75 分鐘，同時也是最快的方式。利木津巴士 ¥2,800；JR 關西地區鐵路周遊券一日券同樣是 ¥2,700，可搭 HARUKA 自由席，當天其他 JR 列車也能使用。${CHECKED}確認。`,
    },
    {
      q: "關西機場到京都，搭巴士還是 HARUKA 比較好？",
      a: "若能自行搬運行李，建議搭乘 HARUKA：約 75 分鐘、¥2,700。行李較重、不便自行搬運，或 22:00 以後才抵達的話，建議搭利木津巴士：到京都站八條口約 1 小時 25–30 分鐘、¥2,800，行李放車底行李艙，第 1 航廈的巴士末班車為 23:20。",
    },
    {
      q: "在關西機場哪裡搭往京都的利木津巴士？",
      a: "在第 1 航廈 1 樓外的 8 號巴士乘車處，或第 2 航廈外的 2 號巴士乘車處。¥2,800 的車票在站牌旁的售票櫃檯或自動售票機購買；從機場出發不接受預約。巴士先停第 2 航廈，發車時間比第 1 航廈早約 15 分鐘。",
    },
    {
      q: "關西機場到京都的末班車是幾點？",
      a: `HARUKA 末班車於 22:16 從關西機場站發車，23:32 抵達京都。之後還有利木津巴士，末班車於 23:20 從第 1 航廈發車，0:45 抵達京都站；再晚就只能搭計程車（含過路費約 ¥43,150，22:00–5:00 加收 20%），或在機場附近住一晚。${CHECKED}確認。`,
    },
    {
      q: "ICOCA & HARUKA 還有販售嗎？",
      a: "沒有。JR 西日本已於 2023 年 9 月 30 日停售 ICOCA & HARUKA。目前取代該套票的外國旅客車票是 HARUKA 單程車票，到京都 ¥2,700，販售對象為持護照並以「短期滯在」身分入境的旅客，且不在日本境內販售。若要在京都搭公車與地鐵使用 ICOCA 卡，請在關西機場站另外購買。",
    },
  ],
  related: [
    { href: "/zh-tw/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs 南海 Rapi:t 比較 2026：去難波搭哪個？最快 34 分鐘" },
    { href: "/zh-tw/guides/transport/osaka-airport-transfer", title: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/zh-tw/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公車、地鐵票價與一日券整理" },
    { href: "/zh-tw/guides/transport/osaka-to-kyoto", title: "大阪到京都交通 2026：阪急、JR、京阪怎麼選" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿區域（英文）" },
    { href: "/guides/transport/japan-luggage-delivery", title: "日本行李寄送（英文）" },
    { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: "京都三天行程（英文）" },
    { href: "/guides/transport", title: "更多交通攻略（英文）→" },
  ],
  banner: {
    title: "從關西機場直達京都",
    desc: "出發前買好 HARUKA 車票，行李多就搭巴士；第一晚的住宿也訂在京都站附近。",
    ctas: ["HARUKA 車票 →", "京都站飯店 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwKansaiAirportToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <KansaiAirportKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="抵達當天"
          heading="抵達京都當天還要預訂什麼？"
          intro="抵達當天還需安排的事項：京都站附近的住宿、抵達京都後的首個行程、上網方案，以及回程搭機時的行李寄送。Klook 的價格依日期而異，請至商品頁面查詢所選日期的價格。"
          items={tripPrepItems}
        />
      }
    />
  );
}
