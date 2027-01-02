import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import OsakaKyotoIntl, {
  GARAKU_URL,
  HANKYU_URL,
  JRC_URL,
  JR_FARE_URL,
  K,
  KANSAI_PASS_URL,
  KEIHAN_FARE_URL,
  KYOTO_TRAVEL_URL,
  L,
  SMARTEX_URL,
  checked,
  ext,
  icocaChecked,
  osakaKyotoKlook,
  type OsakaKyotoCopy,
} from "../../../../components/OsakaKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { osakaToKyotoTripPrep } from "../../../../lib/klook-links-p1202";
import type { KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese edition of /guides/transport/osaka-to-kyoto (task jtk-20270102-TR01): the
 * same blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the layout
 * is components/OsakaKyotoIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 大阪到京都交通 — how Taiwan and Hong Kong guides name this trip (vocus.cc "2027大阪到京都
 * 交通】JR、阪急、京阪怎麼選", funtime.com.tw, gltjp.com/zh-hant, enjoy-osaka-kyoto-kobe.com/zh-Hant,
 * checked 1 Jan 2027). Line and station names as those pages and Hankyu's own zh-Hant page write them:
 * JR 新快速, 阪急, 京阪, 京都河原町, 祇園四條, 淀屋橋, 新大阪; passes as the site's zh-tw
 * kansai-area-pass names them (JR 關西地區鐵路周遊券, KANSAI RAILWAY PASS).
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/osaka-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = osakaKyotoKlook(LOCALE);

const AREA_PASS = "/zh-tw/guides/attractions/kansai-area-pass";

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都奈良一日遊：清水寺、伏見稻荷與奈良公園",
    ctaLabel: "查看京都奈良一日遊 →",
    why: "清水寺、伏見稻荷與奈良公園排在同一天的預訂行程，可從大阪或京都出發。",
    guide: { href: "/guides/attractions/kyoto-1-day-itinerary", label: "自己安排行程（英文）→" },
  },
  {
    label: "京都站周邊飯店",
    ctaLabel: "查看京都站飯店 →",
    why: "適合在京都多待一天：新快速、新幹線與市區公車都從京都站出發。",
    guide: { href: "/guides/attractions/where-to-stay-in-kyoto", label: "京都住宿區域（英文）→" },
  },
  {
    label: "JR 西日本關西地區鐵路周遊券",
    ctaLabel: "查看關西地區鐵路周遊券 →",
    why: "只有在同一段期間內也搭 HARUKA，或去奈良、姬路時才划算；大阪–京都來回一趟是 ¥1,160。",
    guide: { href: AREA_PASS, label: "買周遊券划算嗎？→" },
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "查路線、用京都公車 App、確認回程列車，都要用手機上網。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = osakaToKyotoTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: OsakaKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "大阪到京都交通 2026：阪急、JR、京阪怎麼選",
  h1: "大阪到京都交通：最便宜、最快與免轉乘的電車",
  desc: "大阪到京都：阪急 ¥410 約 43 分鐘，JR 新快速 ¥580 約 29 分鐘，京阪 ¥490 直達祇園，新幹線 13–15 分鐘。依出發車站比較。",
  trail: [...TRAIL_BASE["zh-tw"], { label: "大阪到京都交通" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "兩座城市之間有四種免轉乘的直達電車。請依離飯店最近的車站，以及您在京都要去的區域來選擇。",
  badges: ["票價取自 JR、阪急與京阪官網", "不需預約"],
  quick: {
    label: "快速結論",
    stats: [
      ["最便宜", "阪急，¥410"],
      ["最快", "新幹線，13–15 分鐘"],
      ["從大阪站出發", "JR，¥580，29 分鐘"],
    ],
    text: (
      <>
        <strong>大阪到京都</strong>最便宜的是<strong>阪急</strong>：從大阪梅田到京都河原町約 43 分鐘、¥410。最快的是從新大阪到京都的
        <strong>新幹線</strong>，13–15 分鐘（smartEX 座席未指定券 ¥1,450）；從大阪站出發則搭<strong>JR 新快速</strong>，約 29
        分鐘、¥580。包括從淀屋橋到祇園四條的<strong>京阪</strong>（¥490，約 49 分鐘）在內，四條路線都可直達、免轉乘，也都不需要預約。資料取自各營運業者，最後確認日期：{CHECKED}。
      </>
    ),
  },
  compare: {
    label: "比較",
    h2: "大阪到京都要搭哪一種電車？",
    intro: (
      <>
        <strong>搭離您飯店最近的車站發車的那一條。</strong>每條路線從大阪不同的車站出發，抵達京都不同的區域，因此兩端步行到車站的距離，比票價差距更重要。
      </>
    ),
    headers: ["路線", "出發", "抵達", "車程", "票價（成人單程）", "IC 卡", "適合"],
    verdict: [
      "結論",
      "最便宜 → 阪急",
      "最快 → 新幹線",
      "從大阪站 → JR",
      "去祇園 → 京阪",
      "除新幹線外都可用 ICOCA（新幹線用 smartEX）",
      "全部免轉乘、不需預約",
    ],
    rows: [
      {
        line: "阪急京都線（特急）",
        from: "大阪梅田",
        to: "京都河原町（四條）",
        time: "約 43 分鐘；每小時 6 班",
        fare: "¥410",
        ic: "可以（ICOCA、Suica 等）",
        forWho: "票價最便宜；住梅田；行程從祇園、錦市場或阪急嵐山開始",
      },
      {
        line: "JR 京都線（新快速）",
        from: "大阪（梅田）",
        to: "京都站",
        time: "約 29 分鐘；每小時 4 班，5:00–24:00",
        fare: "¥580",
        ic: "可以",
        forWho: "持關西地區鐵路周遊券或 JR Pass；去伏見稻荷、搭 JR 去嵐山，或從京都站轉乘公車",
      },
      {
        line: "京阪本線（特急）",
        from: "淀屋橋（或京橋）",
        to: "祇園四條／三條",
        time: "約 48–49 分鐘；每小時 5 班",
        fare: "¥490",
        ic: "可以",
        forWho: "住淀屋橋或京橋附近；去祇園、八坂神社，以及步行前往清水寺",
      },
      {
        line: "東海道新幹線",
        from: "新大阪",
        to: "京都站",
        time: "13–15 分鐘；往東方向每天 152 班",
        fare: "smartEX 座席未指定券 ¥1,450",
        ic: "需透過 smartEX，不能只靠 IC 卡進站",
        forWho: "住新大阪附近；持 JR Pass 搭光號（Hikari）或回聲號（Kodama）；帶著行李接著去東京",
      },
    ],
    note: (
      <>
        最後確認：{CHECKED}。資料來源：{ext(HANKYU_URL, "阪急，從大阪到京都的交通")}（阪急 ¥410，約 43 分鐘，每小時 6 班；JR ¥580，約 29 分鐘，每小時 4 班，5:00–24:00；京阪 ¥490，約 49 分鐘，每小時 5 班）；
        {ext(JR_FARE_URL, "JR 西日本京阪神票價（附件 4：大阪–京都 ¥580）")}；
        {ext(KEIHAN_FARE_URL, "京阪淀屋橋出發票價（祇園四條 ¥490，2025 年 10 月 1 日起）")}；
        {ext(KYOTO_TRAVEL_URL, "京都市觀光協會，前往京都的交通")}（JR 約 30 分鐘、阪急約 45 分鐘、京阪約 48 分鐘）；
        {ext(JRC_URL, "JR 東海列車運行資訊")}（12 月 2 日往東全部 152 班，新大阪 → 京都 13–15 分鐘）；
        {ext(SMARTEX_URL, "smartEX 座席未指定券價格")}（京都–新大阪 ¥1,450）。
      </>
    ),
  },
  sameDay: {
    heading: "去京都的同一天，可一起預訂的項目",
    cards: [
      {
        kind: "周遊券 · JR",
        label: "JR 西日本關西地區鐵路周遊券",
        why: "JR 西日本的周遊券，可搭往京都的新快速與關西機場出發的 HARUKA，但不能搭新幹線。機場來回也在同一段期間時才划算。",
        ctaLabel: "查看關西地區鐵路周遊券 →",
      },
      {
        kind: "周遊券 · 阪急、京阪",
        label: "KANSAI RAILWAY PASS（2 日或 3 日）",
        why: "用阪急與京阪取代 JR，適合行程最後在祇園或河原町、而不是京都站結束的人。",
        ctaLabel: "查看 KANSAI RAILWAY PASS →",
      },
      {
        kind: "大阪出發一日遊",
        label: "京都奈良一日遊：嵯峨野觀光小火車、奈良公園與伏見稻荷",
        why: "不必研究電車的京都一日行程：從大阪出發，遊覽嵐山、奈良與伏見稻荷。",
        ctaLabel: "查看大阪出發行程 →",
      },
      {
        kind: "京都市區一日遊",
        label: "京都熱門景點巴士一日遊",
        why: "在京都站集合：搭電車到京都後，市區內的移動路線交給導遊安排。",
        ctaLabel: "查看京都巴士一日遊 →",
      },
      {
        kind: "上網",
        label: "Klook 日本 eSIM",
        why: "月台編號、誤點資訊和京都站出發的公車，都要用手機查看。",
        ctaLabel: "查看 Klook eSIM →",
      },
    ],
  },
  cheapest: {
    label: "最便宜",
    h2: "大阪到京都最便宜的方式是什麼？",
    text: (
      <>
        <strong>阪急，單程 ¥410。</strong>特急從大阪梅田每小時發車 6 班，途中停靠烏丸，約 43 分鐘抵達京都河原町；在驗票閘門感應 ICOCA 或 Suica 即可進站。
        <Link href="/zh-tw/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 卡</Link>
        在 JR 西日本車站售價 ¥2,000，其中 ¥500 是可退還的押金（{ICOCA_CHECKED}確認）。週末與國定假日，同一條路線上還有 Kyo-train Garaku（京とれいん 雅洛）運行，不另收費（大阪梅田 9:32 發車，10:15 抵達京都河原町）；PRiVACE 對號座車廂須另付 ¥500。其次是京阪 ¥490，再來是 JR ¥580。阪急來回為 ¥820，因此
        <K href={k.railwayPass}>KANSAI RAILWAY PASS</K>
        只有在同一段期間內也搭電鐵去神戶、奈良或機場時才划算。KANSAI ONE PASS 是按每段票價扣款的 IC 卡，不是優惠周遊券，且正逐步停止販售。JR 方面，
        <Link href={AREA_PASS} style={L}>關西地區鐵路周遊券</Link>
        仍以 WEST QR 車票販售（只有紙本版於 2026 年 9 月 30 日停售），比較請見下方。
      </>
    ),
    note: (
      <>
        最後確認：{CHECKED}。{ext(HANKYU_URL, "阪急，大阪到京都")}；{ext(GARAKU_URL, "阪急，Kyo-train Garaku 時刻表")}；
        {ext(KEIHAN_FARE_URL, "京阪票價表")}；{ext(JR_FARE_URL, "JR 西日本票價")}。
      </>
    ),
  },
  passes: {
    label: "周遊券",
    h2: "大阪到京都可以用 JR Pass 嗎？",
    text: (
      <>
        <strong>JR 可以，阪急與京阪不行。</strong>全國版 JAPAN RAIL PASS 可搭大阪站出發的新快速，以及新大阪出發的光號（Hikari）與回聲號（Kodama）；京都市觀光協會說明，持此周遊券搭希望號（Nozomi）須另付費用。
        <Link href={AREA_PASS} style={L}>JR 關西地區鐵路周遊券</Link>
        （WEST QR，1 日券 ¥2,700、2 日券 ¥4,700）可搭新快速，但「不能搭乘新幹線」。JR 大阪–京都來回為 ¥1,160，因此 1 日券要划算，同一天還需要搭關西機場出發的 HARUKA，或有前往奈良、姬路的行程。兩種 JR 周遊券都不能搭近鐵（從大阪難波經大和西大寺到京都，¥1,140）；若同一天走大阪–奈良–京都，
        <Link href="/zh-tw/guides/transport/kintetsu-rail-pass" style={L}>近鐵電車周遊券</Link>
        1 日券（¥1,900）較划算。不想自己安排電車的話，
        <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" hrefLang="en" style={L}>大阪出發京都奈良一日遊（英文）</Link>
        會以巴士在約 9 至 10 小時內遊覽兩座城市。
      </>
    ),
    headers: ["車票", "JR 新快速", "新幹線", "阪急／京阪"],
    rows: [
      ["結論", "任何 JR 周遊券", "僅 JR Pass（希望號除外）", "購買單程票或電鐵周遊券"],
      ["JAPAN RAIL PASS", "可以", "光號／回聲號可以；希望號須另付費", "不行"],
      ["WEST QR 關西地區鐵路周遊券（1 日 ¥2,700）", "可以", "不行", "不行"],
      ["單程票／ICOCA", "¥580", "smartEX 座席未指定券 ¥1,450", "¥410／¥490"],
    ],
    note: (
      <>
        最後確認：{CHECKED}。{ext(KANSAI_PASS_URL, "JR 西日本，WEST QR 關西地區鐵路周遊券")}；
        {ext(KYOTO_TRAVEL_URL, "京都市觀光協會，前往京都的交通")}（持 JR Pass 搭希望號須另付費）；{ext(SMARTEX_URL, "smartEX 價格")}。
      </>
    ),
    ctas: ["JR 西日本關西地區鐵路周遊券 →", "KANSAI RAILWAY PASS（阪急、京阪）→"],
  },
  arrival: {
    label: "抵達車站",
    h2: "到京都要在哪一站下車？",
    text: (
      <>
        <strong>去南邊和西邊在京都站下車，去市中心和東邊在河原町或祇園四條下車。</strong>JR 與新幹線停靠京都站：從京都站搭 JR 奈良線約 5 分鐘到伏見稻荷，嵐山在 JR 嵯峨野線上（也是搭
        <Link href="/zh-tw/guides/attractions/sagano-romantic-train-tickets" style={L}>嵯峨野小火車</Link>
        的車站，2026 年 12 月 30 日至 2027 年 2 月 28 日停駛），主要的市區公車也從這裡出發。阪急的終點是四條通地下的京都河原町，步行不遠即可到錦市場與先斗町。京阪沿鴨川東岸北上到祇園四條與三條，適合去祇園、八坂神社，以及步行前往清水寺；從祇園四條搭京阪到伏見稻荷為 ¥240。從各車站到各景點的路線請看
        <Link href="/zh-tw/guides/transport/kyoto-transportation" style={L}>京都交通攻略</Link>
        ；從大阪的飯店到這些路線的方式請看
        <Link href="/zh-tw/guides/transport/osaka-transportation" style={L}>大阪交通攻略</Link>
        。
      </>
    ),
    note: (
      <>
        最後確認：{CHECKED}。{ext(KYOTO_TRAVEL_URL, "京都市觀光協會，前往京都的交通")}；JR 稻荷站與京阪票價為本站京都交通攻略中確認的數字。
      </>
    ),
  },
  dayTrip: {
    label: "一日遊",
    h2: "大阪到京都一日遊：要多早出發？",
    text: (
      <>
        <strong>大約 7:30 至 8:00 出發。</strong>JR 從 5:00 運行到午夜，新快速約 29 分鐘，因此搭 8:00 的車約 8:30 可到京都站，9:00 前可到伏見稻荷。從梅田搭阪急特急多花約 15 分鐘，但若行程從祇園開始就不用轉車。回程的電車運行到接近午夜，在祇園吃完晚餐也能回大阪，不必另訂飯店。完整的一日路線請看
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={L}>京都一日遊行程（英文）</Link>
        ；總共有三天的話，請看
        <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={L}>大阪京都三天行程（英文）</Link>
        。
      </>
    ),
    headers: ["大阪出發", "路線", "抵達京都", "第一站"],
    rows: [
      ["結論", "8:00 前出發", "約 8:30 前到京都站", "9:00 前到伏見稻荷"],
      ["8:00，大阪站", "JR 新快速（約 29 分鐘）", "約 8:30，京都站", "搭 JR 奈良線到稻荷約 5 分鐘"],
      ["8:00，大阪梅田", "阪急特急（約 43 分鐘）", "約 8:45，京都河原町", "錦市場，步行到祇園"],
      ["8:00，淀屋橋", "京阪特急（約 49 分鐘）", "約 8:50，祇園四條", "八坂神社，再步行到清水寺"],
    ],
    note: (
      <>
        最後確認：{CHECKED}。車程與 JR 運行時間取自{ext(HANKYU_URL, "阪急，大阪到京都")}；抵達時間是出發時間加上所列車程，並非時刻表。
      </>
    ),
    cta: "大阪出發京都一日遊 →",
  },
  faq: [
    {
      q: "大阪到京都怎麼去？",
      a: `搭四種直達電車之一，都不需要預約：從大阪梅田到京都河原町的阪急（¥410，約 43 分鐘）、從大阪站到京都站的 JR 新快速（¥580，約 29 分鐘）、從淀屋橋到祇園四條的京阪（¥490，約 49 分鐘），或從新大阪到京都的新幹線（13–15 分鐘，smartEX 座席未指定券 ¥1,450）。請依離飯店最近的車站與要去的京都區域來選。資料取自各營運業者，${CHECKED}確認。`,
    },
    {
      q: "大阪到京都最便宜的方式是什麼？",
      a: "阪急：從大阪梅田到京都河原町成人 ¥410，特急約 43 分鐘，可用 ICOCA 或 Suica 感應進站。京阪到祇園四條 ¥490，JR 到京都站 ¥580。阪急來回 ¥820，所以只有搭乘次數超過這兩段時，一日券才划算。",
    },
    {
      q: "大阪到京都可以用 JR Pass 嗎？",
      a: "JR 可以，阪急與京阪不行。全國版 JAPAN RAIL PASS 可搭大阪出發的 JR 新快速，以及新大阪出發的光號與回聲號；希望號須另付費用。WEST QR 關西地區鐵路周遊券（1 日 ¥2,700）可搭新快速，但不能搭新幹線。",
    },
    {
      q: "到京都要在哪一站下車？",
      a: "去伏見稻荷（搭 JR 奈良線約 5 分鐘）、搭 JR 去嵐山或搭市區公車，在京都站下車；去錦市場、先斗町與祇園西側，在京都河原町（阪急）下車；去祇園、八坂神社以及步行前往清水寺，在祇園四條（京阪）下車。",
    },
    {
      q: "大阪到京都一日遊要多早出發？",
      a: "大約 7:30 至 8:00。JR 大阪–京都之間從 5:00 運行到午夜，新快速約 29 分鐘，因此 8:00 出發約 8:30 到京都站，再搭 JR 奈良線約 5 分鐘，9:00 前可到伏見稻荷。回程電車運行到接近午夜。",
    },
  ],
  related: [
    { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
    { href: "/zh-tw/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公車、地鐵票價與一日券整理" },
    { href: "/zh-tw/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA" },
    { href: "/guides/attractions/kyoto-1-day-itinerary", title: "京都一日遊行程（英文）" },
    { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都三天行程（英文）" },
    { href: "/guides/attractions/kansai-5-day-itinerary", title: "關西五天行程：大阪、京都、奈良、神戶（英文）" },
    { href: "/zh-tw/guides/transport/kansai-airport-to-kyoto", title: "關西機場到京都交通 2026：HARUKA、利木津巴士比較" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿區域（英文）" },
  ],
  banner: {
    title: "半小時到京都",
    desc: "電車不需要預約；需要事先預訂的是導覽一日遊，以及在京都多住一晚的飯店。",
    ctas: ["大阪出發京都一日遊 →", "關西地區鐵路周遊券 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwOsakaToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <OsakaKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="出發前預訂"
          heading="在京都玩一天，要先預訂什麼？"
          intro="電車不需要預約。京都一日行程中會售罄或需要指定日期的，是導覽行程、第二天的住宿、划算時的周遊券，以及上網用的數據。Klook 價格依日期而異，請打開商品頁查看您出發日期的價格。"
          items={tripPrepItems}
        />
      }
    />
  );
}
