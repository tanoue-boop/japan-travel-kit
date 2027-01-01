import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import YufuinBeppuIntl, {
  JRK_TRAIN_URL,
  L,
  T,
  YUFUIN_NET_FARE,
  YUFUIN_NO_MORI_FARE,
  own,
  priceDay,
  today,
  type YufuinBeppuCopy,
} from "../../../../components/YufuinBeppuIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import {
  yufuinBeppuNoMoriTour,
  yufuinBeppuRopewayTour,
  yufuinBeppuTripPrep,
  yufuinHyotanOnsenTour,
  yufuinKinrinNyoirinjiTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese edition of /guides/attractions/yufuin-beppu-tour-from-fukuoka (task
 * jtk-20270101-TR01). The same sections, tables, figures, check dates, source URL and Klook buttons as
 * the English page; the layout is components/YufuinBeppuIntl.tsx.
 *
 * Title: "福岡出發由布院別府一日遊" — the Klook listings as Taiwan readers see them (livejapan.com/zh-tw
 * reposts of activities 95611 and 163598), funtime.com.tw and veltra's 「福岡一日遊巴士行程：別府 & 由布院」
 * write it this way, with 別府地獄巡禮, 海地獄, 竈門地獄, 血池地獄, 金鱗湖, 湯之坪街道 and 由布院之森;
 * checked 31 Dec 2026.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka";
const OWN = own(LOCALE);
const TODAY = today(LOCALE);
const EN = "（英文）";

const TITLE = "福岡出發由布院別府一日遊 2026：時間、價格與跟團或火車";
const DESC =
  "福岡出發由布院別府一日遊：跟團 10–10.5 小時，Klook 約 US$44 起。搭由布院之森博多到由布院 2 小時 12–21 分、單程 ¥6,130。";

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "博多車站周邊飯店",
    ctaLabel: "查看博多飯店 →",
    why: "有行程 08:30 出發，而且行程不等遲到的旅客，前一晚住在哪裡會影響隔天的行程。",
  },
  {
    label: "JR九州鐵路周遊券（北部九州、南部九州、全九州版）",
    ctaLabel: "查看 JR九州周遊券 →",
    why: "如果打算在由布院或別府住一晚，可以拿這張周遊券與各路段分別購票的費用比較。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "無論是尋找集合地點、在由布院自由活動，或返回巴士集合處，都需要使用手機地圖。",
  },
  {
    label: "福岡出發客製化包車",
    ctaLabel: "查看包車 →",
    why: "家庭或多人同行時，選擇附司機的包車服務，即可自行決定停留地點及休息時間。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = yufuinBeppuTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: YufuinBeppuCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["福岡出發由布院、別府一日遊（2026）：", "所需時間、價格及跟團與搭火車的比較"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "福岡出發由布院別府一日遊" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "從福岡出發，花上一整天走訪兩座溫泉小鎮。比較各巴士行程的停留景點，以及是否安排泡湯體驗。",
  badges: ["官方票價與時間（附查核日期）", "比較 6 個行程", "跟團或火車"],
  lead: (
    <>從福岡出發，參加<strong>由布院、別府一日遊</strong>的併團巴士行程，需時 <strong>10–10.5 小時</strong>，只需預訂一個行程，即可參觀別府的溫泉「地獄」，並在由布院自由活動，Klook 上每人<strong>約 US$44 起</strong>（{priceDay(LOCALE)}查核，價格依日期而異）。搭火車的話，特急<strong>由布院之森</strong>從博多到由布院需 <strong>2 小時 12–21 分</strong>，單程 <strong>{YUFUIN_NO_MORI_FARE}</strong>（成人，JR九州，{TODAY}查核），每天 3 班列車中，僅有 1 班會延駛至別府。想在一天內遊覽兩座小鎮就預訂跟團行程；只去由布院或要在當地住一晚，就搭火車。</>
  ),
  quick: {
    label: "快速解答",
    stats: [
      ["跟團一日遊", "10–10.5 小時"],
      ["博多到由布院（火車）", `2 小時 12–21 分，${YUFUIN_NO_MORI_FARE}`],
      ["別府地獄", "8:00–17:00，7 處共 ¥2,400"],
      ["含泡湯嗎？", "通常只有足湯"],
    ],
    text: (
      <><strong>簡單來說：</strong>可優先考慮由布院之森與地獄巡禮行程。想在途中泡溫泉就選葫蘆溫泉（Hyotan Onsen）行程，要住一晚就搭火車。</>
    ),
    ctas: ["由布院與別府地獄行程 →", "含葫蘆溫泉的行程 →"],
  },
  day: {
    label: "一日行程",
    h2: "從福岡出發，一天能去別府和由布院嗎？",
    p1: (
      <>可以，參加巴士一日遊即可。以下行程皆可在 10–10.5 小時內遊覽兩地。這樣的行程時間已接近上限：有一個商品頁面說明，依日本法律車輛每日使用時間上限為 10 小時，導遊可能因交通或天候狀況調整行程順序，或取消其中一個停留景點。各景點的停留時間都不長，整天的行程較為緊湊。</>
    ),
    p2: (
      <>如果福岡是整趟長途旅遊的其中一站，這趟一日遊很適合安排在尚未規劃行程的日子。若想安排福岡市區的夜間行程，可參考 <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en">teamLab 森林福岡門票{EN}</Link>；若想比較這趟一日遊與太宰府、柳川遊船行程，請看<Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en">福岡 2 天行程{EN}</Link>；整體路線怎麼安排，請看<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程{EN}</Link>。</>
    ),
  },
  tours: {
    label: "比較行程",
    h2: "由布院、別府一日遊該預訂哪一個？",
    intro: (
      <>想順便搭火車就選由布院之森行程；若最想造訪金鱗湖，就選擇包含金鱗湖的行程；想泡湯選葫蘆溫泉行程；想看老街而不是太宰府，就選日田行程。</>
    ),
    headers: ["行程", "所需時間", "別府景點", "其他停留景點", "注意事項", "查核日期"],
    rows: [
      {
        name: "由布院之森、如意輪寺、太宰府與地獄巡禮",
        time: "10 小時 30 分",
        beppu: "包含海地獄與列車搭乘體驗的路線，或含海地獄與灶地獄門票的路線",
        extras: "由布院小鎮、如意輪寺、太宰府。中英文導遊",
        note: "不含餐費與保險。有一個行程 08:30 出發",
      },
      {
        name: "太宰府、由布院、別府纜車與灶地獄",
        time: "10 小時",
        beppu: "灶地獄、別府纜車",
        extras: "由布院小鎮、太宰府。溫泉蛋與檸檬汽水",
        note: "座位依抵達順序安排。纜車維修期間改為參觀海地獄，費用自理",
      },
      {
        name: "如意輪寺、由布岳、由布院、金鱗湖與地獄巡禮",
        time: "10 小時",
        beppu: "海地獄與灶地獄",
        extras: "由布院（行程明確列有金鱗湖）、遠眺由布岳、如意輪寺。中文、英文與粵語",
        note: "最少 4 人成團。若遇交通管制，可能僅能透過車窗欣賞由布岳",
      },
      {
        name: "葫蘆溫泉、由布院、太宰府與海地獄",
        time: "約 10 小時",
        beppu: "海地獄、葫蘆溫泉",
        extras: "由布院、太宰府",
        note: "座位先到先得。請確認行程包含哪些溫泉體驗項目",
      },
      {
        name: "由布院、別府與日田老街",
        time: "10 小時",
        beppu: "別府；實際參觀的地獄景點請見商品頁面",
        extras: "由布院、日田老街",
        note: "抵達各景點後自由參觀",
      },
      {
        name: "太宰府、豐後森、別府與由布院巴士一日遊",
        time: "10 小時 30 分",
        beppu: "別府；實際參觀的地獄景點請見商品頁面",
        extras: "太宰府、豐後森、金鱗湖。日英文導遊",
        note: "巴士上沒有廁所。未達最低成團人數時，將於出發前 3 天取消行程並全額退款",
      },
    ],
    note: (
      <>6 個行程都從福岡出發。表中資料取自搜尋結果顯示的商品資訊，因此部分欄位未提供完整資訊。最新價格、實際集合地點及方案內容，請打開商品頁面確認。商品頁面所列的纜車維修期間為 2026 年 6 月 22 日至 7 月 17 日，之後的公告也請留意。</>
    ),
    ctas: ["由布院之森與地獄巡禮行程 →", "含金鱗湖的行程 →", "含纜車的行程 →"],
  },
  train: {
    label: "跟團或火車",
    h2: "前往由布院，跟團比搭火車好嗎？",
    intro: (
      <>若想在一天內遊覽兩座小鎮，跟團比較好。只去由布院，或要在當地住一晚，就搭火車。由布院之森到由布院需 2 小時 12–21 分、單程 {YUFUIN_NO_MORI_FARE}，從別府搭音速號（SONIC）回來約 2 小時，光是搭乘特急列車的時間就超過 4 小時，尚未計入由布院與別府之間的交通時間。</>
    ),
    headers: ["路線", "所需時間", "注意事項", "資料來源與查核日期"],
    rows: [
      {
        route: "結論：一天去兩座小鎮 → 跟團巴士；只去由布院或住一晚 → 由布院之森",
        time: "跟團從出發至返回福岡共需 10–10.5 小時；火車到由布院 2 小時 12–21 分",
        detail: `火車單程 ${YUFUIN_NO_MORI_FARE}（成人，基本車資＋指定席特急費用），來回約 ¥12,260，尚未包含前往別府的交通費用`,
        source: "Klook 商品頁面；jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "巴士一日遊：福岡 → 由布院與別府 → 福岡",
        time: "共 10–10.5 小時",
        detail: "一次預訂，不用轉乘。各出發日期的價格請見商品頁面",
        source: "Klook 商品頁面",
        checked: "today",
      },
      {
        route: "特急由布院之森，博多 → 由布院",
        time: "2 小時 12–21 分（回程 2 小時 10–18 分）",
        detail: `成人單程 ${YUFUIN_NO_MORI_FARE}；九州網路優惠車票（九州ネットきっぷ）${YUFUIN_NET_FARE}。特急費依乘車日期而異。全車指定席。於 JR 九州列車行駛日曆所列日期，去回程各有 3 班列車（博多 9:17、10:11、14:38 發車）`,
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "由布院之森 3 號，博多 → 別府",
        time: "3 小時 20 分（博多 10:11、由布院 12:32、別府 13:31）",
        detail: "唯一延駛至大分及別府的班次；回程為 4 號列車，14:36 自別府站發車",
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "特急音速號（SONIC），博多 ↔ 大分、別府",
        time: "最快 2 小時 1 分",
        detail: "每日去回程各 31 班。網路票價 ¥2,950 起（須於乘車日前 3 天預購的車票）",
        source: "jrkyushu.co.jp",
        checked: "own",
      },
      {
        route: "大分 → 由布院，JR 久大本線",
        time: "約 1 小時",
        detail: "經由大分轉往由布院時可搭乘的 JR 路線",
        source: "japan.travel",
        checked: "own",
      },
      {
        route: "高速巴士，天神 → 由布院車站",
        time: "約 2 小時 20–25 分",
        detail: "票價及剩餘座位請至巴士公司官網查詢",
        source: "nishitetsu.jp、kamenoibus.com",
        checked: "own",
      },
      {
        route: "別府車站 → 鐵輪地區的地獄溫泉，龜之井巴士",
        time: "約 20 分",
        detail: "2、5、24、41 號巴士。前往血池地獄則需另外搭乘巴士，從別府車站約 40 分、¥390",
        source: "beppu-jigoku.com",
        checked: "own",
      },
    ],
    sep: "，",
    lastChecked: (
      <>最後查核：{priceDay(LOCALE)}於 <a href={JRK_TRAIN_URL} target="_blank" rel="noopener">JR九州由布院之森頁面</a>查核博多–由布院成人票價 {YUFUIN_NO_MORI_FARE}（九州網路優惠車票 {YUFUIN_NET_FARE}），並查核由布院之森行程與別府纜車行程在 Klook 的最低價格約 US$44；2026 年 3 月 14 日時刻表於 {TODAY}查核。行程所需時間以 Klook 商品頁面為準，各出發日期的價格請至商品頁面查詢。</>
    ),
    going: (
      <><strong>要搭火車嗎？</strong>由布院之森不是每天行駛，而且全車指定席，請先確認運行日曆。時刻表、截至 2027 年 2 月的列車行駛日曆與訂位方式，都在本站的<Link href="/zh-tw/guides/transport/yufuin-no-mori-train" style={L}>由布院之森</Link>攻略。有些班次會從由布院繼續開往別府。如果要停留幾天，Klook 的說明將博多、由布院與別府列在北部九州版周遊券的適用範圍內。持周遊券也必須另外劃位才能搭由布院之森。關於北部九州版周遊券的 6 次免費劃位，可參考〈<Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass#seats" style={L}>JR 九州周遊券能搭由布院之森嗎？</Link>〉一文。</>
    ),
    ctas: ["JR九州鐵路周遊券 →", "福岡出發包車 →"],
    note: (
      <>由布院之森的班次時間以 JR 九州 2026 年 3 月 14 日的時刻表為準。音速號的車程為 JR 九州大分、別府路線頁面所列的最短車程。各巴士公司標示的票價不同，請在巴士公司網站確認。周遊券是否比兩張由布院之森車票划算，詳細費用比較請參考本站的<Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass" style={T}>JR 九州鐵路周遊券攻略</Link>；<Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={T}>九州 5 天行程{EN}</Link>則把這一天和熊本、高千穗、長崎排在一起。</>
    ),
  },
  esimLead: "正在規劃由布院與別府之旅嗎？出發前先準備好行動上網方案。",
  hells: {
    label: "別府",
    h2: "別府地獄巡禮中，哪一處最值得參觀？",
    intro: (
      <>若停留時間有限，海地獄是最適合大多數旅客的選擇。憑一張共通觀覽券即可參觀 7 處地獄，成人 <strong>¥2,400</strong>、國小與國中生 <strong>¥1,200</strong>，2 天內有效，每天 <strong>8:00–17:00</strong> 開放。跟團通常只停一兩處，預訂前請先確認是哪幾處。</>
    ),
    headers: ["地獄", "特色", "位置", "選它的理由"],
    rows: [
      {
        hell: "海地獄",
        why: "所有地獄中最大的一處：約 98°C 的鈷藍色水池，附免費足湯",
        area: "鐵輪區",
        pick: "優先推薦。大王蓮的花期為 5 月上旬至 11 月上旬",
      },
      {
        hell: "血池地獄",
        why: "面積約 1,300 m²、約 78°C 的紅色泥池，被稱為日本最古老的天然地獄",
        area: "距鐵輪區約 3 公里",
        pick: "顏色最搶眼，但本頁所列行程安排的景點為海地獄與灶地獄",
      },
      {
        hell: "龍卷地獄",
        why: "間歇泉噴發的高度可達約 30 公尺，上方設有遮擋噴泉的屋頂",
        area: "血池地獄旁",
        pick: "即將噴發時，指示燈會亮起紅燈",
      },
      {
        hell: "灶地獄",
        why: "有 3 處足湯，包括沙蒸足湯",
        area: "鐵輪區",
        pick: "短時間內即可體驗最多項目",
      },
    ],
    note: (
      <>所有數字皆取自 beppu-jigoku.com，{OWN}查核。共通觀覽券價格自 2025 年 2 月 1 日起適用。該頁面未公布各地獄景點的單獨入場費。行程是否含門票依商品而異，請確認欲預訂商品的行程說明。</>
    ),
  },
  onsen: {
    label: "溫泉",
    h2: "由布院一日遊有包含泡溫泉嗎？",
    text: (
      <>大多沒有。一般行程安排的是以觀賞為主的地獄溫泉景點，僅能體驗<strong>足湯</strong>。海地獄、血池地獄、鬼石坊主地獄與灶地獄 4 處設有足湯，入場即可免費使用。若想體驗泡湯，應選擇安排葫蘆溫泉的行程，或在當地住一晚。地獄景點旁的鬼石之湯須另外付費，成人 ¥620，但巴士行程安排的停留時間可能不足以前往泡湯。</>
    ),
    cta: "葫蘆溫泉行程 →",
  },
  yufuin: {
    label: "由布院",
    h2: "跟團在由布院能看到什麼？",
    text: (
      <>若掌握好時間，就能逛湯之坪街道及金鱗湖。湯之坪街道位於車站與湖之間，長約 1 公里，根據日本政府觀光局的資料，沿途約有 70 家店家。根據由布市的資訊，從車站步行至金鱗湖約需 15 分鐘。商品頁面沒有寫在由布院停留多久，有一則旅客評論提到，停留時間約為 2 小時。</>
    ),
  },
  season: {
    label: "出發季節",
    h2: "由布院、別府一日遊什麼季節最好？",
    text: (
      <>首選秋天，11 月可以看金鱗湖的紅葉。金鱗湖著名的湖面晨霧出現在秋季到冬季的清晨，從福岡出發的一日遊通常趕不上，不要只為了欣賞晨霧而預訂一日遊。海地獄的大王蓮在 5 月上旬至 11 月上旬開花。颱風季與大雪時，相關行程將於出發前一天 18:00 前通知旅客是否取消。</>
    ),
  },
  kids: {
    label: "親子",
    h2: "可以帶小孩參加這個行程嗎？",
    text: (
      <>可以，前提是孩子能適應長達 10 小時以上，且大部分時間都在巴士上度過的行程。付款前請於商品頁面選擇出發日期，並確認適用的年齡區分。地獄觀覽券的國小及國中生票價為 ¥1,200。有好幾個行程依抵達順序安排座位，豐後森行程的巴士上沒有廁所。如果總費用可以接受，包車對家庭來說比較輕鬆。</>
    ),
  },
  booking: {
    label: "預訂",
    h2: "什麼時候預訂？可以取消嗎？",
    p1: (
      <>確定在福岡停留的日期後，即可預訂行程。可預訂名額依行程與日期而異，並無固定的額滿時間。這些是併團行程，未達最低人數時可能在幾天前取消，規劃行程時請預留調整空間。</>
    ),
    p2: (
      <>條件依商品而異。Klook 的目的地介紹頁面顯示纜車行程可免費取消。豐後森行程未達最低成團人數時，將於出發前 3 天取消行程並全額退款。由布院之森行程遲到或中途離開都不退款，巴士不會等候遲到的旅客，也無法中途加入行程。各商品規定不同，付款前請確認。條款於 {OWN}查核。</>
    ),
    ctas: ["在 Klook 查詢所選日期的行程 →", "含日田老街的行程 →"],
  },
  lines: [
    <>想搭乘高速巴士自由行嗎？請看可在北部九州無限次搭乘巴士的 <Link href="/zh-tw/guides/transport/sunq-pass" style={L}>SUNQ PASS 九州巴士周遊券</Link>。</>,
    <>如果改搭電車一日遊，<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={L}>太宰府、柳川觀光套票{EN}</Link>可搭西鐵電車和柳川遊船（數位版 ¥3,620）。</>,
    <>同在大分縣的 <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={L}>Sanrio 和諧樂園（Harmonyland）{EN}</Link>是三麗鷗主題樂園，一日護照 ¥3,600–4,200，請先確認休園日。</>,
    <>想自己逛地獄，<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={L}>別府地獄巡禮{EN}</Link>共通觀覽券成人 ¥2,400，2 天內可參觀全部 7 處。</>,
  ],
  faq: [
    {
      q: "可以從福岡出發，當天往返由布院及別府嗎？",
      a: `可以。跟團巴士行程就是這樣安排的，只需預訂一個行程，即可在 10–10.5 小時內遊覽別府地獄與由布院。搭火車也可以，但很趕：搭由布院之森到由布院需 2 小時 12–21 分，從別府搭音速號回來約 2 小時，兩地之間還要移動。地獄溫泉景點於 17:00 關閉，請依此安排參觀時間。火車時間於 ${TODAY}查核。`,
    },
    {
      q: "從福岡搭由布院之森到由布院要多少錢？",
      a: `博多到由布院成人單程 ${YUFUIN_NO_MORI_FARE}（基本車資＋指定席特急費用），依 JR九州由布院之森頁面（特急費依乘車日期而異）。九州網路優惠車票為 ${YUFUIN_NET_FARE}。全車指定席，於 JR 九州列車行駛日曆所列日期，去回程各有 3 班列車。${TODAY}查核。`,
    },
    {
      q: "由布院、別府跟團比搭火車好嗎？",
      a: "若想在一天內遊覽兩座小鎮，跟團較為方便。跟團無須自行安排兩地之間的交通，也能在地獄關門前抵達。如果要在由布院或別府住一晚，或希望將搭乘由布院之森列車作為旅遊重點，火車比較好。請注意它全車指定席，而且只在運行日曆上的日子行駛。",
    },
    {
      q: "福岡出發的由布院、別府一日遊要多久？多少錢？",
      a: `依 Klook 商品頁面為 10–10.5 小時（${TODAY}查核），由布院之森行程與別府纜車行程每人約 US$44 起（Klook，${priceDay(LOCALE)}；價格依日期而異）。有一個商品頁面說明，依日本法律車輛每日使用時間上限為 10 小時，導遊可能因交通或天候狀況調整行程順序，或取消其中一個停留景點。各景點的停留時間都不長，整天的行程較為緊湊。`,
    },
    {
      q: "由布院離福岡多遠？",
      a: `從博多搭由布院之森 2 小時 12–21 分（2026 年 3 月 14 日時刻表，${TODAY}查核），從天神搭高速巴士到由布院車站約 2 小時 20–25 分（${OWN}查核）。若搭乘由布院之森前往別府，則需選擇唯一延駛至別府的 3 號列車，從博多出發需 3 小時 20 分。`,
    },
    {
      q: "別府地獄哪一個最好？",
      a: `對多數人來說是海地獄。它是最大的一處，約 98°C 的鈷藍色水池，附免費足湯。血池地獄是紅色水池，但距主要區域約 3 公里，本頁列出的行程也沒有寫到它。7 處都可用一張 ¥2,400 的共通觀覽券參觀，2 天內有效，每天 8:00–17:00 開放。${OWN}查核。`,
    },
    {
      q: "由布院一日遊有包含泡溫泉嗎？",
      a: "大多沒有。一般行程最多只有足湯，而別府地獄的足湯只要入場就能免費使用。例外是途中安排溫泉設施的葫蘆溫泉行程。請確認您的方案包含哪些項目，也請注意 Klook 的葫蘆溫泉頁面寫著要自備或租借毛巾。若此趟旅程以泡湯為主，建議在當地住一晚。",
    },
    {
      q: "在由布院有多少自由活動時間？",
      a: "商品頁面未載明停留時間，以下資訊僅供參考。有一則旅客評論提到，在由布院自由活動約 2 小時。從由布院車站走到金鱗湖約 15 分鐘，2 小時內可遊覽金鱗湖及湯之坪街道，並享用午餐。",
    },
    {
      q: "這個行程什麼季節最好？",
      a: "金鱗湖適合秋冬，因為清晨會起霧。不過一日遊抵達由布院的時間通常比較晚，不要只為了欣賞晨霧而預訂一日遊。海地獄的大王蓮在 5 月上旬至 11 月上旬開花。冬季時，商品頁面提醒大雪可能取消。",
    },
    {
      q: "可以帶小孩參加這個一日遊嗎？",
      a: "可以，但請先於商品頁面選擇出發日期，並確認兒童規定與年齡區分。地獄共通觀覽券的國小及國中生票價為 ¥1,200。需要考量的是，行程長達 10 小時以上，且大部分時間都在巴士上度過，而且有一個行程的巴士上沒有廁所。如果同行的人可以分攤費用，包車就能解決這些問題。",
    },
    {
      q: "這些行程的取消規定是什麼？",
      a: `依商品而異，請確認所選出發日期的條款。Klook 的目的地介紹頁面顯示太宰府、由布院與別府纜車行程可免費取消。豐後森巴士行程未達最低成團人數時，將於出發前 3 天取消行程並全額退款。相關福岡出發的一日遊行程會在出發前一天 18:00 前確認是否因颱風或大雪取消。由布院之森行程遲到、更改集合地點或中途離開都不退款。資料確認日期：${OWN}。`,
    },
    {
      q: "這些行程從哪裡出發？",
      a: "全部從福岡出發，確切地點依行程與方案而異。並非所有商品都明確標示集合地點是否位於博多或天神，有一個行程是 08:30 從福岡的飯店出發。付款前請在商品頁面確認集合地點，尤其是在規劃住宿時。",
    },
  ],
  related: [
    { href: "/zh-tw/guides/transport/jr-kyushu-rail-pass", title: "JR九州鐵路周遊券 2026：全九州版、北部九州版、南部九州版價格" },
    { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福岡 2 天行程（2026）：太宰府、柳川或由布院（英文）" },
    { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：搭 JR 遊福岡、別府與長崎（英文）" },
    { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 森林福岡門票 2026：價格與所需時間（英文）" },
    { href: "/guides/attractions/beppu-ryokan-private-onsen", title: "別府附私人湯屋的溫泉旅館：鐵輪與車站周邊比較（英文）" },
    { href: "/guides/attractions/where-to-stay-in-fukuoka", title: "福岡住宿 2026：博多與天神比較（英文）" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：兩週逐日安排（英文）" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：東京、京都、大阪逐日安排（英文）" },
    { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "廣島與宮島一日遊（2026）：一天夠嗎？（英文）" },
    { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 全國版 划算嗎？2026 年 10 月 1 日新價格（7 天 ¥53,000）" },
  ],
  banner: {
    title: "搭乘巴士，一次遊覽兩座溫泉小鎮",
    desc: "跟團從福岡出發，10–10.5 小時內遊覽別府與由布院，不用自己安排轉乘。",
    ctas: ["查看地獄巡禮行程 →", "查看金鱗湖行程 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwYufuinBeppuTourFromFukuokaPage({ updated }: { updated: PageUpdated }) {
  return (
    <YufuinBeppuIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="出發之前"
          heading="福岡一日遊前後還要預訂什麼？"
          intro="長達 10 小時以上的一日遊，從飯店出發，最後再返回飯店，住宿地點與行程的選擇同樣重要。各出發日期的價格請至商品頁面查詢。"
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="Klook 上的由布院、別府一日遊"
          intro="多數讀者會在這 4 個行程之間選擇。請打開商品頁面，確認所選出發日期的價格、集合地點與方案內容。"
          tours={[
            withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
              title: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
              desc: "福岡出發的 10.5 小時併團行程。其中一種行程包含海地獄及由布院之森列車搭乘體驗，另一種含海地獄與灶地獄門票",
            }),
            withKlookLocale(yufuinKinrinNyoirinjiTour, LOCALE, {
              title: "九州一日遊：如意輪寺、由布岳、由布院、金鱗湖與地獄巡禮",
              desc: "福岡出發 10 小時，中文、英文與粵語；商品頁面標示最少 4 人成團",
            }),
            withKlookLocale(yufuinHyotanOnsenTour, LOCALE, {
              title: "九州溫泉一日遊：葫蘆溫泉、由布院、太宰府與海地獄",
              desc: "福岡出發約 10 小時，途中安排葫蘆溫泉；請確認方案內容，並自備或租借毛巾",
            }),
            withKlookLocale(yufuinBeppuRopewayTour, LOCALE, {
              title: "太宰府、由布院、別府纜車與灶地獄一日遊",
              desc: "福岡出發 10 小時巴士行程，附溫泉蛋與檸檬汽水；座位依抵達順序安排",
            }),
          ]}
        />
      }
    />
  );
}
