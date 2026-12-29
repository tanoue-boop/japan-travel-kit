import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KyotoTransportationIntl, {
  CHECKED_ISO,
  L,
  OFFICIAL_REL,
  PASS_CHECKED_ISO,
  RECHECKED_ISO,
  SRC,
  arrivalItems,
  dl,
  sameDayItems,
  type KyotoTransportationCopy,
} from "../../../../components/KyotoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese (Taiwan) edition of /guides/transport/kyoto-transportation (task
 * jtk-20261229-TR02). The same sections, tables, fares, check dates and Klook products as the
 * English page; the layout and the constants are components/KyotoTransportationIntl.tsx.
 *
 * Title: "京都交通攻略" with "公車", "地鐵" and "一日券" (bring-you, watabi; checked 28 Dec 2026). The
 * city bus is 市公車 (Kyoto City Bus), never 京都巴士 (the separate Kyoto Bus company); the day
 * ticket is 地鐵巴士一日券, as on ic-cards-japan. Chinese text stays on one JSX line per run.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kyoto-transportation";
const CHK = dl(CHECKED_ISO, LOCALE);
const PASS = dl(PASS_CHECKED_ISO, LOCALE);
const RE = dl(RECHECKED_ISO, LOCALE);
const EN = "（英文）";
const X = { target: "_blank", rel: OFFICIAL_REL } as const;

const TITLE = "京都交通攻略 2026：公車、地鐵票價與一日券整理";
const H1 = "京都交通攻略 2026：京都公車 ¥230、京都地鐵 ¥220–¥360 與地鐵巴士一日券";
const DESC =
  "京都交通攻略 2026：京都公車 ¥230、京都地鐵 ¥220–¥360，地鐵巴士一日券 ¥1,100。可付現金或 ICOCA，另列京都車站到各景點的路線。";

const faq = [
  {
    q: "京都的公車免費嗎？",
    a: "不是。旅客搭乘京都市公車仍須付費。均一票價成人 ¥230、兒童 ¥120，EX100 與 EX101 觀光特急巴士票價為成人 ¥500、兒童 ¥250。持有地鐵巴士一日券的乘客不必另外付費。",
  },
  {
    q: "京都的公車可以付現金嗎？",
    a: "可以。下車時以硬幣或 ¥1,000 紙鈔付款；車資箱可以找零，但不收 ¥2,000、¥5,000、¥10,000 紙鈔，請在上車前先換成零錢或小額紙鈔。ICOCA、Suica 等交通 IC 卡可在公車與地鐵使用；感應式信用卡目前還不能使用（京都市計畫在 2028 年 3 月前導入）。",
  },
  {
    q: "2026 年京都有公車一日券嗎？",
    a: "目前沒有僅適用於公車的一日券。京都市已於 2023 年 9 月 30 日停售 ¥700 的公車一日券，2024 年 3 月 31 日之後也不能再使用。目前可搭市公車的一日券是 ¥1,100（兒童 ¥550）的地鐵巴士一日券，搭乘第 5 趟起就比單次購票划算。JR 列車與嵐電不能使用。",
  },
  {
    q: "京都的公車可以用 ICOCA 嗎？",
    a: "可以。京都市公車可使用 ICOCA、Suica 等交通 IC 卡：下車時將 IC 卡靠近車資箱的感應區約 1 秒，餘額不足的部分以現金補付。使用 IC 卡付款，票價仍為 ¥230；一日券為獨立票券，無法儲存在 IC 卡中。",
  },
  {
    q: "觀光客搭京都公車會比較貴嗎？",
    a: "有可能，但目前尚未實施。京都市計畫在 2027 年度內實施市民優先票價：市民 ¥200，其他乘客約 ¥350–¥400，須先取得日本中央政府核准，一日券的後續安排仍在研議中。截至 2026 年 12 月 11 日，市民與旅客目前適用相同的 ¥230 均一票價。",
  },
];

const copy: KyotoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "京都交通攻略" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: (
    <>京都交通資訊一次整理：各交通工具的票價、用現金或 IC 卡付款的方式，以及從京都車站前往各主要景點最快的交通方式（公車、地鐵及電車）。</>
  ),
  badges: [`${RE} 確認`, "各景點路線", "官方票價"],
  answer: (
    <>
      <strong>京都市公車成人均一票價 ¥230（兒童 ¥120），地鐵依搭乘距離計費，票價為 ¥220–¥360，兩者都可以付現金，或使用 ICOCA、Suica 等 IC 卡。</strong>
      公車在下車時以硬幣或 ¥1,000 紙鈔付款；車資箱可以找零，但不收 ¥2,000、¥5,000、¥10,000 紙鈔，感應式信用卡目前也還不能使用。目前規劃中的差別票價制度（市民 ¥200，旅客約 ¥350–¥400）最快在 2027 年度實施，截至{RE}尚未實施，因此目前旅客與市民同樣支付 ¥230。
    </>
  ),
  pay: {
    headers: ["付款方式", "市公車", "地鐵"],
    rows: [
      ["推薦：現金或 IC 卡，公車 ¥230／地鐵 ¥220–¥360", "下車時付款", "自動售票機，或感應 IC 卡通過驗票閘門"],
      ["現金", "硬幣或 ¥1,000 紙鈔，可找零；不收 ¥2,000–¥10,000 紙鈔", "每一站都有自動售票機"],
      ["IC 卡（ICOCA、Suica、PASMO、PiTaPa 等）", "可以，下車時感應一次", "可以"],
      ["感應式信用卡", "尚未開放（預計 2028 年 3 月前導入）", "尚未開放（預計 2028 年 3 月前導入）"],
      ["地鐵巴士一日券", "¥1,100（兒童 ¥550），不限次數", "適用"],
    ],
    note: (
      <>
        最後確認：{RE}。
        <a href={SRC.busFares} {...X}>京都市公車票價</a>、
        <a href={SRC.subwayFares} {...X}>地鐵票價</a>、
        <a href={SRC.howToRideBusEn} {...X}>公車搭乘方式</a>
        與
        <a href={SRC.residentFare} {...X}>市民優先票價計畫</a>
        （京都市交通局）。
      </>
    ),
  },
  routeAnswer: (
    <>
      <strong>從京都車站出發，前往伏見稻荷大社（Fushimi Inari），搭乘 JR 奈良線只需 5 分鐘；清水寺（Kiyomizu-dera）在週六、週日與國定假日搭 ¥500 的 EX100 或 EX101 到五條坂 12 分鐘，再步行 10 分鐘；金閣寺（Kinkaku-ji）則搭地鐵烏丸線至北大路站（¥260），再轉乘 205 或 204 路公車（¥230）。</strong>
      祇園搭 EX100 為 17 分鐘、銀閣寺 30 分鐘；前往嵐山（Arashiyama），搭乘 JR 快速列車至嵯峨嵐山站約 11 分鐘。市公車均一票價 ¥230，並不免費；地鐵 ¥220–¥360；¥1,100 的地鐵巴士一日券搭乘第 5 趟起就比單次購票划算。京都市規劃中的非市民公車票價約 ¥350–¥400，截至{RE}尚未實施。各景點的交通方式請參考下方
      <a href="#routes" style={L}>路線表 ↓</a>
      。
    </>
  ),
  gettingTo: (
    <>
      如何前往京都，包括從東京搭新幹線、從關西機場搭 HARUKA，以及 JR Pass 是否划算，票價整理在
      <Link href="/guides/transport" hrefLang="en" style={L}>日本交通指南{EN}</Link>
      。從關西機場入境時，HARUKA、往京都車站的利木津巴士與直達飯店的共乘接駁服務，比較請看
      <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={L}>關西機場到京都{EN}</Link>
      。本頁介紹抵達京都市區後前往各景點的路線；¥1,100 的一日券是否划算，取決於當天的搭乘次數；逐趟比較請參考《
      <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>京都地鐵巴士一日券划算嗎？</Link>
      》{EN}。
    </>
  ),
  routes: {
    label: "路線",
    h2: "從京都車站怎麼去各景點？",
    intro: (
      <>伏見稻荷與嵐山搭 JR，金閣寺搭地鐵烏丸線再轉公車，清水寺、祇園與銀閣寺在週六、週日與國定假日搭 EX 巴士（其他日子搭 ¥230 的市公車）。所列乘車時間皆依各交通業者公布的資料，不含等車時間。</>
    ),
    caption: (
      <>市公車、EX 巴士與地鐵的票價與時間，以及伏見稻荷、清水寺的交通方式於 {RE} 確認；JR 嵯峨野線、圓町與東福寺路線於 {CHK} 確認（JR 西日本 JR Odekake、kyoto.travel）。地鐵票價為 3–7 公里區間。</>
    ),
    headers: ["目的地", "路線", "乘車時間", "成人票價"],
    verdict: "推薦：伏見稻荷（5 分鐘）與嵐山（約 11 分鐘）搭 JR，金閣寺搭地鐵再轉 ¥230 公車，清水寺、祇園與銀閣寺在週六、週日與國定假日搭 ¥500 的 EX 巴士。",
    rows: [
      { to: "清水寺", route: "週六、週日與國定假日搭 EX100 或 EX101 到五條坂，再步行約 10 分鐘", time: "約 12 分鐘＋步行 10 分鐘", fare: "¥500" },
      { to: "清水寺（市公車）", route: "從京都車站搭 206 或 100 路市公車到五條坂，再步行約 10 分鐘", time: "未公布", fare: "¥230" },
      { to: "清水寺（每天）", route: "JR 奈良線到東福寺，轉京阪到清水五條，再步行約 20 分鐘", time: "約 25 分鐘＋轉乘時間", fare: "JR 及京阪電車票價" },
      { to: "金閣寺", route: "地鐵烏丸線至北大路站，再搭 205 或 204 路公車到金閣寺道", time: "約 15 分鐘＋15 分鐘", fare: "¥260＋¥230" },
      { to: "金閣寺（搭 JR）", route: "JR 嵯峨野線到圓町，再搭 204 或 205 路公車到金閣寺道", time: "約 7–11＋9 分鐘", fare: "JR 車資＋¥230" },
      { to: "伏見稻荷", route: "從第 8–10 號月台搭乘 JR 奈良線至稻荷站，神社就在稻荷站出口正前方", time: "約 5 分鐘", fare: "JR 車資" },
      { to: "嵐山", route: "搭乘 JR 嵯峨野線快速列車至嵯峨嵐山站，再步行約 8 分鐘到渡月橋", time: "快速約 11 分鐘", fare: "JR 車資" },
      { to: "祇園", route: "週六、週日與國定假日搭 EX100 到祇園", time: "約 17 分鐘", fare: "¥500" },
      { to: "銀閣寺", route: "週六、週日與國定假日搭 EX100 到銀閣寺前", time: "約 30 分鐘", fare: "¥500" },
      { to: "銀閣寺（每天）", route: "地鐵烏丸線到今出川，再轉市公車；這是京都市建議用來避開直達公車的替代路線", time: "未公布", fare: "地鐵＋¥230" },
    ],
    note: (
      <>
        最後確認：{RE}（市公車、EX 巴士、地鐵、伏見稻荷與清水寺的交通資訊；JR 嵯峨野線與圓町的交通資訊為 {CHK}）。來源：
        <a href={SRC.fareBusJa} {...X}>京都市公車票價</a>、
        <a href={SRC.fareTikaJa} {...X}>京都地鐵票價</a>、
        <a href={SRC.limitedExpressJa} {...X}>EX100／EX101 觀光特急巴士</a>、
        <a href={SRC.jrOdekake} {...X}>JR 西日本 Odekake</a>、
        <a href={SRC.kyotoTravel} {...X}>kyoto.travel</a>、
        <a href={SRC.inari} {...X}>伏見稻荷大社交通</a>、
        <a href={SRC.kiyomizu} {...X}>清水寺交通</a>
        。
      </>
    ),
    more: (
      <>
        如何將這些路線安排進一日行程，請看
        <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>京都必玩景點與體驗{EN}</Link>
        ，或依序參考
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都一日行程{EN}</Link>
        、
        <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都二日行程{EN}</Link>
        與
        <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都三日行程{EN}</Link>
        。JR 稻荷站也是
        <Link href="/guides/attractions/fushimi-inari-tour" hrefLang="en" style={{ fontWeight: 600 }}>伏見稻荷導覽指南{EN}</Link>
        計算登山時間的起點。在嵐山，從嵯峨嵐山站步行不遠，即可抵達
        <Link href="/zh-tw/guides/attractions/sagano-romantic-train-tickets" style={{ fontWeight: 600 }}>嵯峨野觀光小火車</Link>
        的搭乘處。
      </>
    ),
  },
  quick: {
    label: "快速解答",
    stats: [
      ["多數旅客的最佳選擇", "地鐵＋JR，公車只搭最後一段"],
      ["地鐵巴士一日券", "¥1,100（成人）"],
      ["IC 卡可用於", "公車、地鐵、JR、嵐電"],
    ],
    cta: "在 Klook 購買 Suica IC 卡 →",
  },
  fares: {
    label: "總覽",
    h2: "京都公車、地鐵與電車的票價是多少？",
    intro: (
      <>市公車均一 ¥230，EX100 與 EX101 為 ¥500，地鐵依距離 ¥220–¥360，嵐電均一 ¥250。較長的路程搭乘電車或地鐵，最後一小段再轉乘公車；各路線分別收費。</>
    ),
    caption: (
      <>單程票價：市公車、EX 巴士與地鐵於 {RE} 向京都市交通局確認；京阪與京福電氣鐵道於 {CHK} 確認。</>
    ),
    headers: ["交通工具", "適合用途", "成人", "兒童", "IC 卡"],
    rows: [
      { mode: "市公車（均一票價區）", useFor: "前往寺院的最後一段", adult: "¥230", child: "¥120", ic: "可以" },
      { mode: "觀光特急巴士 EX100／EX101", useFor: "京都車站到清水寺、祇園與銀閣寺，週六、週日與國定假日行駛", adult: "¥500", child: "¥250", ic: "可以" },
      { mode: "地鐵（烏丸線與東西線）", useFor: "沿南北及東西方向快速移動", adult: "依距離 ¥220–¥360", child: "¥110–¥180", ic: "可以" },
      { mode: "京阪：祇園四條站到伏見稻荷站", useFor: "不搭公車，從市中心到神社", adult: "¥240", child: "未確認", ic: "可以" },
      { mode: "京阪：祇園四條站到清水五條站", useFor: "從鴨川邊步行到清水寺的路線", adult: "¥180", child: "未確認", ic: "可以" },
      { mode: "嵐電（京福電氣鐵道）全線", useFor: "從四條大宮站，或由地鐵東西線轉乘嵐電前往嵐山", adult: "均一 ¥250", child: "¥120", ic: "可以" },
      { mode: "JR 普通列車與阪急", useFor: "伏見稻荷、嵐山、大阪", adult: "依搭乘距離計費，請查詢各交通業者的票價", child: "依距離計費", ic: "可以" },
    ],
    note: (
      <>
        最後確認：{RE}（京都市交通局相關票價）。本站確認的官方來源沒有列出這些區間的 JR 與阪急票價，因此不刊登。出發前請使用營運單位的票價查詢。計程車與租借自行車也因同樣理由未列入。城市之間的電車，包括 JR、阪急、京阪與新幹線及其票價，請看
        <Link href="/guides/transport/osaka-to-kyoto" hrefLang="en">大阪到京都{EN}</Link>
        。
      </>
    ),
    carH3: "在京都不開車也方便移動嗎？",
    carPara: (
      <>
        方便。在京都不需要開車：本頁所有景點都有從京都車站出發的電車或公車路線，開車也會和公車一樣遇到塞車。真正需要規劃的是交通工具的轉乘順序，因此上方路線表以搭乘電車為優先。也有一個主要的付費景點完全不需要搭車：根據 teamLab 官方公布的資料，teamLab Biovortex 京都距京都車站八條東口步行 7 分鐘，預訂方式請看
        <Link href="/zh-tw/guides/attractions/teamlab-kyoto-tickets">teamLab Biovortex 京都門票與開放時間指南</Link>
        。
      </>
    ),
  },
  busFree: {
    label: "公車票價",
    h2: "京都的公車免費嗎？",
    para: (
      <>
        不是。京都市公車並不免費：均一票價為<strong>成人 ¥230、兒童 ¥120</strong>，於 {RE} 確認。不必每次付費就能搭乘的方法，只有持有 ¥1,100 的地鐵巴士一日券。
      </>
    ),
    howMuchH3: "搭乘京都公車要多少錢？",
    howMuchPara: (
      <>在均一票價區內，成人每趟 ¥230。EX100 與 EX101 觀光特急巴士為 ¥500（兒童 ¥250）。均一票價區以外、採整理券計費的公車，票價依上下車地點而定，請於上車時領取整理券。</>
    ),
    touristH3: "京都公車會調高觀光客的票價嗎？",
    touristPara: (
      <>
        已在規劃，但尚未定案。根據京都市於 2026 年 11 月 11 日更新的計畫，將在 2027 年度（2027 年 4 月至 2028 年 3 月）內於均一票價區實施市民優先票價：<strong>市民 ¥200</strong>，<strong>其他乘客約 ¥350–¥400</strong>。此計畫仍須修訂京都市條例並取得日本中央政府核准，地鐵巴士一日券的後續安排仍在研議中。{RE}實際適用的票價只有 ¥230，一日券為 ¥1,100。來源：
        <a href={SRC.residentFare} {...X}>京都市交通局，市民優先票價概要</a>
        。
      </>
    ),
  },
  cityBus: {
    label: "市公車",
    h2: "京都市公車怎麼搭？",
    intro: (
      <>多數公車從後門上車，下車時在前方付款。EX100 與 EX101 則相反：從前門上車，上車時付款。EX 巴士自 2024 年 6 月 1 日開始營運以來，便採用不同的上下車與付款方式。</>
    ),
    tips: [
      {
        title: "多數公車：後門上車，下車時在前方付款",
        desc: "京都市公車的官方說明是：從後門上車，按下車鈴，下車時在前方付款。均一票價公車在下車時，將 IC 卡靠近車資箱的感應區約 1 秒，只需一次。",
      },
      {
        title: "EX100 與 EX101 的方式相反",
        desc: "觀光特急巴士從前門上車，在前方付款或出示車票，從後門下車。搭乘京都公車時，請留意各路線的上下車及付款方式不同。",
      },
      {
        title: "付現金",
        desc: "車資箱可以找零，¥500 硬幣與 ¥1,000 紙鈔可直接投入。¥2,000、¥5,000 與 ¥10,000 紙鈔請在上車前先換成零錢或小額紙鈔。若要替兩人以上一起付款，請先告訴司機。",
      },
      {
        title: "建議記住 100、101、205 路公車",
        desc: "100 路公車行經京都車站與五條坂、清水道、祇園、岡崎、銀閣寺。101 路行駛於京都車站與五條坂之間。205 路是經過京都車站、四條河原町與金閣寺道的環狀路線。",
      },
    ],
  },
  crowds: {
    label: "人潮",
    h2: "在京都如何避開擁擠的公車？",
    intro: (
      <>盡量搭地鐵或電車到最接近目的地的車站，最後一兩站才搭公車。京都市公布的 2026 年秋季疏運計畫也是這麼建議，措施集中在東山一帶。</>
    ),
    tips: [
      {
        title: "先搭電車，最後才搭公車",
        desc: "京都市 2026 年秋季的建議和本頁相同：從京都車站搭地鐵到北大路再轉公車到金閣寺、搭地鐵到今出川再轉公車到銀閣寺、搭地鐵到九條再轉往東山方向的公車。",
      },
      {
        title: "週六、週日與國定假日搭 EX 巴士",
        desc: "EX100 與 EX101 只停靠主要景點。依目前的時刻表，京都車站上午班次約從 9:00 到 12:30，大約每 7 到 8 分鐘一班。請查詢您搭乘日期的時刻表。",
      },
      {
        title: "秋季傍晚改搭地鐵",
        desc: "2026 年 10 月 31 日至 11 月 29 日的週六、週日與國定假日，京都市在東山三條（15:45–19:20）與金閣寺道到北大路（15:00–17:30）提供公車轉地鐵的免費轉乘。從這些時段可以看出市府最需要分散公車人潮的時段。",
      },
      {
        title: "避開通勤尖峰並查看 App",
        desc: "京都市觀光網站指出，除了賞櫻與賞楓季節，7:00–9:00 與 18:00–19:00 是通勤尖峰。京都市公車的 Pocket Loca plus+ App 可以看到公車位置與擁擠程度。",
      },
      {
        title: "避免攜帶大型行李箱搭乘公車",
        desc: "京都市呼籲旅客不要攜帶大型行李搭公車。請利用當日配送到飯店或車站的寄放服務，或將該段路程改搭電車或計程車。",
      },
    ],
  },
  subway: {
    label: "快速選擇",
    h2: "京都地鐵怎麼搭？",
    intro: (
      <>京都市營地鐵只有兩條線，在烏丸御池站交會。票價依距離 ¥220 到 ¥360（兒童 ¥110 到 ¥180），兩條線都可使用 IC 卡。公車因觀光車潮塞車時，地鐵照常行駛。</>
    ),
    lines: [
      {
        title: "烏丸線（南北向）",
        desc: "從北端的國際會館站經京都車站到南端的竹田站。主要車站：京都車站、九條（往東山方向的公車）、四條、烏丸御池、今出川（往銀閣寺的公車）與北大路（往金閣寺的公車）。",
      },
      {
        title: "東西線（東西向）",
        desc: "從東南的六地藏站到西邊的太秦天神川站。主要車站：三條京阪、東山、二條城前，以及轉乘嵐電前往嵐山的太秦天神川。",
      },
      {
        title: "在烏丸御池站轉乘",
        desc: "兩條線在京都主要的轉乘站烏丸御池站交會。從這裡可前往京都地鐵全線任一車站，沒有地鐵站的地區則可轉乘公車。",
      },
    ],
  },
  icoca: {
    label: "必備工具",
    h2: "京都的公車可以用 ICOCA 嗎？",
    paras: [
      <>
        可以。京都市公車可使用 ICOCA、Suica 與 PASMO：均一票價公車在下車時將 IC 卡靠近車資箱的感應區約 1 秒，餘額不足的部分以現金補付。同一張卡也可以搭兩條地鐵線、JR 普通列車與嵐電，但一日券為獨立票券，無法儲存在 IC 卡中。{PASS} 確認：
        <a href={SRC.howToRide} {...X}>京都市公車搭乘方式</a>
        。
      </>,
      <>
        取得卡片的方式，包括 Apple Wallet 以及哪些 Android 手機可用、哪些不可用，請看
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>日本交通 IC 卡指南（Suica、PASMO、ICOCA 比較）</Link>
        。IC 卡不會降低票價，好處是每次搭車都不必準備零錢。
      </>,
    ],
    cta: "在 Klook 購買 Suica IC 卡 →",
  },
  dayPass: {
    label: "一日券",
    h2: "2026 年京都有公車一日券嗎？",
    para: (
      <>
        目前沒有僅適用於公車的一日券：¥700 的公車一日券已於 2023 年 9 月 30 日停售，2024 年 3 月 31 日之後不能再使用，因此目前可搭市公車的一日券為 <strong>¥1,100 的地鐵巴士一日券</strong>（兒童 ¥550），可搭兩條地鐵線與包括 EX100、EX101 在內的所有市公車，但不能搭 JR 與嵐電。¥230 的公車搭 4 趟為 ¥920，搭 5 趟為 ¥1,150，因此搭乘第 5 趟起就比單次購票划算。依搭乘次數整理的費用比較表、¥800 的地鐵一日券與各種車票的購買地點，請看
        <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={{ fontWeight: 600 }}>京都地鐵巴士一日券{EN}</Link>
        。
      </>
    ),
    note: (
      <>
        最後確認：{RE}。來源：
        <a href={SRC.dayPass} {...X}>地鐵巴士一日券</a>、
        <a href={SRC.busDayPassWithdrawn} {...X}>公車一日券（已停售）</a>、
        <a href={SRC.fareBusJa} {...X}>市公車票價</a>
        （京都市交通局）。
      </>
    ),
    more: (
      <>
        也可以事先在 Klook 線上購買兌換券，抵達後換成一日券。如果行程也包括大阪、奈良或神戶，請改為比較僅適用於 JR 路線的
        <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>關西地區鐵路周遊券</Link>
        ：可搭乘前往稻荷站及嵯峨嵐山站的 JR 列車，京都的一日券則不適用。
      </>
    ),
    passCta: "在 Klook 預訂京都地鐵巴士一日券 →",
    kansaiCta: "在 Klook 查看關西地區鐵路周遊券 →",
  },
  stay: {
    heading: "住在哪裡移動最方便",
    intro:
      "京都的景點分布很廣，前往景點的公車在旺季行駛緩慢，因此住在地鐵站或公車路線起點站附近的飯店能省下不少時間。住在 100、101 路公車或兩條地鐵線經過的地方，安排寺院參訪的日子，大多只需步行一小段路即可出發，不必轉乘。",
    areas: [
      {
        area: "京都車站",
        why: "100 與 101 路觀光公車的起點，位於地鐵烏丸線沿線，也是從關西機場出發的 HARUKA 終點站。",
      },
      {
        area: "烏丸御池／四條",
        why: "烏丸線與東西線唯一的交會點，不搭公車也能前往京都市區的東西兩側。",
      },
      {
        area: "祇園／東山",
        why: "有從京都車站出發的 100 路公車，以及三條京阪與東山站的東西線，步行可到清水寺。",
      },
    ],
  },
  gettingHere: {
    label: "前往京都",
    h2: "從東京或關西機場怎麼到京都？",
    para: (
      <>
        從東京搭新幹線希望號約 2 小時 15 分鐘；從關西機場搭 JR HARUKA 到京都車站約 75 分鐘，使用 JR 西日本的 WEST QR HARUKA 單程車票為 ¥2,700（{PASS} 確認）。各路線的票價與時刻表請看
        <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={{ fontWeight: 600 }}>東京到京都</Link>
        ，HARUKA 與利木津巴士、接駁車的比較請看
        <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>關西機場到京都{EN}</Link>
        ，伊丹機場請看
        <Link href="/zh-tw/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>關西機場到大阪市區交通</Link>
        。
      </>
    ),
    harukaCta: "在 Klook 預訂 HARUKA 機場特急 →",
    jrPassCta: "在 Klook 預訂 JR Pass →",
  },
  bookingLead: "移動途中要查地圖與公車路線嗎？",
  tips: {
    label: "實用提示",
    h2: "還有哪些方法讓京都的移動更輕鬆？",
    items: [
      {
        title: "抵達前先準備好 IC 卡",
        desc: "事先在手機中設定好 IC 卡，或在機場先買好，就不必在行程最忙碌的那天到京都車站找售票機。",
      },
      {
        title: "鄰近景點之間，建議步行前往",
        desc: "東山一帶從清水寺到南禪寺的路段，全程步行不到一小時。公車不會經過的小巷與安靜的神社，是這段步行路線最值得探索的地方。",
      },
      {
        title: "在道路狹窄的觀光區避免搭計程車",
        desc: "京都市中心的道路狹窄，旺季時祇園與東山周邊容易塞車。短距離移動通常步行比較快。",
      },
      {
        title: "等車時先查詢公車即時位置",
        desc: "京都市公車的 Pocket Loca plus+ App 可以看到公車還有多遠、車上有多擠，能讓您快速判斷要繼續等車，還是步行前往車站。",
      },
    ],
  },
  faqHeading: "常見問題",
  faq,
  related: [
    { href: "/guides/attractions/arashiyama-bamboo-forest-tour", title: `嵐山竹林導覽（2026）：最佳時段、行程與從京都出發的路線${EN}` },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: `京都三日行程（2026）：每日安排與預訂項目${EN}` },
    { href: "/guides/attractions/things-to-do-kyoto", title: `京都必玩景點與體驗${EN}` },
    { href: "/zh-tw/guides/attractions/sagano-romantic-train-tickets", title: "嵯峨野小火車車票：12/30～2/28 冬季停駛" },
    { href: "/guides/attractions/fushimi-inari-tour", title: `伏見稻荷導覽 2026：登山時間、開放時間與最佳時段${EN}` },
    { href: "/guides/attractions/kyoto-2-day-itinerary", title: `京都二日行程（2026）：各景點停留時間與住宿地點${EN}` },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: `京都住宿推薦（2026）：依路線與交通時間比較區域${EN}` },
    { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
    { href: "/guides/transport/kyoto-subway-bus-pass", title: `京都地鐵巴士一日券划算嗎？（2026）${EN}` },
    { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
    { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 全國版 划算嗎？2026 年 10 月新價格與購買兌換" },
    { href: "/zh-tw/guides/transport/osaka-airport-transfer", title: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/guides/transport", title: `日本交通指南總覽${EN}` },
  ],
  banner: {
    title: "別忘了準備 eSIM",
    desc: "使用 Google 地圖及查詢公車即時位置，都需要行動數據。有了日本 eSIM，走出機場前就能上網，不必換 SIM 卡，也沒有漫遊費。",
    cta: "查看日本網卡推薦 →",
    href: "/zh-tw/guides/esim/best-esim-japan",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwKyotoTransportationPage({ updated }: { updated: PageUpdated }) {
  return (
    <KyotoTransportationIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prepArrival={
        <KlookTripPrep
          label="抵達前預訂"
          heading="抵達京都前要預訂什麼"
          headingLevel={3}
          intro="公車及地鐵車票與一日券，都在當天於京都購買。以下四項則有所不同：導覽行程須依出發日期預訂，而 JR 西日本只透過海外旅行社販售 WEST QR 關西地區鐵路周遊券與 HARUKA 單程車票，日本國內不販售。出發前請確認日期、各商品的取消條款，以及手機的行動數據。"
          items={arrivalItems(LOCALE, [
            {
              label: "京都一日遊：伏見稻荷、嵐山與清水寺",
              ctaLabel: "查看京都一日遊 →",
              why: "從京都車站前往伏見稻荷大社、嵐山及清水寺，須分別搭乘不同路線。參加導覽行程，一天就能遊覽這些景點，不必規劃轉乘；行程依日期販售，出發前請確認日期與取消條款。",
            },
            {
              label: "JR 西日本關西地區鐵路周遊券（1–4 日）",
              ctaLabel: "查看關西地區鐵路周遊券 →",
              why: "可搭乘前往稻荷站及嵯峨嵐山站的 JR 列車（京都的兩種一日券皆不適用），以及從關西機場出發的 HARUKA。JR 西日本只透過海外旅行社販售 WEST QR 周遊券，日本國內不販售。",
            },
            {
              label: "JR HARUKA 機場特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "從關西機場直達京都車站，無須轉乘。依 JR 西日本的頁面，WEST QR HARUKA 單程車票為 ¥2,700，和周遊券一樣不能在日本國內的旅行社購買。",
            },
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "公車即時到站資訊、京都市的公車擁擠資訊 App 與各交通業者的票價查詢，在公車站查詢這些資訊時，都需要使用行動數據。",
            },
          ])}
        />
      }
      prepSameDay={
        <KlookTripPrep
          label="搭配一日券預訂"
          heading="搭配一日券，還有哪些行程需要預訂？"
          intro="市區交通可使用一日券及 IC 卡。其他可事先預訂的行程如下：不想自己規劃路線時的導覽行程、鐵路沿線的住宿、新幹線，以及查看即時公車位置的行動數據。"
          items={sameDayItems(LOCALE, [
            {
              label: "京都一日精華巴士遊",
              ctaLabel: "查看京都巴士一日遊 →",
              why: "金閣寺、伏見稻荷與嵐山分別位於城市的三個不同方向，選擇這類行程，就不必自行規劃各景點之間的轉乘。",
            },
            {
              label: "京都伏見稻荷大社小團徒步導覽",
              ctaLabel: "查看伏見稻荷徒步導覽 →",
              why: "伏見稻荷從京都車站搭 JR 約 5 分鐘，容易安排在上午搭電車的行程前後。行程為 3 小時。",
            },
            {
              label: "嵐山導覽（可加購嵯峨野觀光小火車）",
              ctaLabel: "查看嵐山導覽 →",
              why: "京都的兩種一日券都不能搭往嵐山的 JR，因此不妨將自行前往的交通費與規劃所需時間，與半日導覽的費用比較。",
            },
            {
              label: "京都車站周邊飯店",
              ctaLabel: "在 Klook 查看京都車站飯店 →",
              why: "JR 奈良線與嵯峨野線、地鐵烏丸線與 EX 巴士都從這裡出發，住在這一帶，本頁大部分路線都能從飯店附近出發。",
            },
            {
              label: "烏丸御池／四條周邊飯店",
              ctaLabel: "在 Klook 查看烏丸御池飯店 →",
              why: "烏丸線與東西線唯一的交會點，使用一日券時，步行即可抵達兩條地鐵線的車站。",
            },
            {
              label: "京都 ↔ 東京新幹線車票",
              ctaLabel: "查看東京 ↔ 京都車票 →",
              why: "IC 卡不能搭新幹線，可依搭乘日期及座位等級在 Klook 購買此區間車票。",
            },
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "在公車站使用 Pocket Loca plus+ 或查詢各交通業者的票價時，都需要使用行動數據。",
            },
          ])}
        />
      }
    />
  );
}
