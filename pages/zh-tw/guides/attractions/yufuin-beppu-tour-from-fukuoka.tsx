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
    why: "如果打算在由布院或別府住一晚，可以拿這張周遊券和按區間單獨購票的價格比較。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "找集合地點、在由布院自由活動、走回巴士，都需要能用的地圖。",
  },
  {
    label: "福岡出發客製化包車",
    ctaLabel: "查看包車 →",
    why: "家庭或多人同行時，有司機的包車可以自己決定停留地點與休息時間。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = yufuinBeppuTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: YufuinBeppuCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["福岡出發由布院、別府一日遊（2026）：", "所需時間、價格，跟團還是搭火車"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "福岡出發由布院別府一日遊" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "從福岡出發，用漫長的一天走訪兩座溫泉小鎮。要比較的是巴士會停哪些地方，以及能不能真正泡到溫泉。",
  badges: ["官方票價與時間（附查核日期）", "比較 6 個行程", "跟團或火車"],
  lead: (
    <><strong>福岡出發由布院別府一日遊</strong>參加併團巴士行程需 <strong>10–10.5 小時</strong>，一次預訂就包含別府的溫泉「地獄」與由布院的自由活動時間，Klook 上每人<strong>約 US$44 起</strong>（{priceDay(LOCALE)}查核，價格依日期而異）。搭火車的話，特急<strong>由布院之森</strong>從博多到由布院需 <strong>2 小時 12–21 分</strong>，單程 <strong>{YUFUIN_NO_MORI_FARE}</strong>（成人，JR九州，{TODAY}查核），每天 3 班中只有 1 班繼續開往別府。想一天走完兩座小鎮就預訂跟團行程；只去由布院或要在當地住一晚，就搭火車。</>
  ),
  quick: {
    label: "快速解答",
    stats: [
      ["跟團一日", "10–10.5 小時"],
      ["博多到由布院（火車）", `2 小時 12–21 分，${YUFUIN_NO_MORI_FARE}`],
      ["別府地獄", "8:00–17:00，7 處共 ¥2,400"],
      ["含泡湯嗎？", "通常只有足湯"],
    ],
    text: (
      <><strong>簡單來說：</strong>先看由布院之森與地獄巡禮行程。想在途中泡溫泉就選 Hyotan Onsen（ひょうたん温泉）行程，要住一晚就搭火車。</>
    ),
    ctas: ["由布院與別府地獄行程 →", "含 Hyotan Onsen 的行程 →"],
  },
  day: {
    label: "一日行程",
    h2: "從福岡出發，一天能去別府和由布院嗎？",
    p1: (
      <>可以，搭巴士行程就行。下面每個行程都在 10–10.5 小時內走完兩地。這個長度已經接近上限：有一個商品頁面說明，依日本法律車輛每天使用上限為 10 小時，導遊可能因交通或天候調整順序或取消一站。請預期每站停留時間都不長，不是悠閒的一天。</>
    ),
    p2: (
      <>如果福岡只是長途旅行中的一站，這一天很適合排在空出來的日子。市區的晚上可參考<Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en">teamLab 森林福岡門票{EN}</Link>；想把這一天和太宰府、柳川遊船比較，請看<Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en">福岡 2 天行程{EN}</Link>；整體路線怎麼安排，請看<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程{EN}</Link>。</>
    ),
  },
  tours: {
    label: "比較行程",
    h2: "由布院、別府一日遊該預訂哪一個？",
    intro: (
      <>想順便搭火車就選由布院之森行程；以金鱗湖為優先就選金鱗湖行程；想泡湯選 Hyotan Onsen 行程；想看老街而不是太宰府，就選日田行程。</>
    ),
    headers: ["行程", "所需時間", "別府景點", "其他停靠點", "注意事項", "查核日期"],
    rows: [
      {
        name: "由布院之森、如意輪寺、太宰府與地獄巡禮",
        time: "10 小時 30 分",
        beppu: "含海地獄與火車的路線，或含海地獄與竈門地獄門票的路線",
        extras: "由布院小鎮、如意輪寺、太宰府。中英文導遊",
        note: "不含餐食與保險。有一個行程 08:30 出發",
      },
      {
        name: "太宰府、由布院、別府纜車與竈門地獄",
        time: "10 小時",
        beppu: "竈門地獄、別府纜車",
        extras: "由布院小鎮、太宰府。溫泉蛋與檸檬汽水",
        note: "座位依抵達順序。纜車維修期間改去海地獄，費用自付",
      },
      {
        name: "如意輪寺、由布岳、由布院、金鱗湖與地獄巡禮",
        time: "10 小時",
        beppu: "海地獄與竈門地獄",
        extras: "由布院、明列金鱗湖、遠眺由布岳、如意輪寺。中文、英文與粵語",
        note: "最少 4 人成團。若有交通管制，由布岳可能只能從車窗看",
      },
      {
        name: "Hyotan Onsen、由布院、太宰府與海地獄",
        time: "約 10 小時",
        beppu: "海地獄、Hyotan Onsen",
        extras: "由布院、太宰府",
        note: "座位先到先得。請確認溫泉停留包含哪些項目",
      },
      {
        name: "由布院、別府與日田老街",
        time: "10 小時",
        beppu: "別府；去哪個地獄請看商品頁面",
        extras: "由布院、日田老街",
        note: "抵達各站後自由參觀",
      },
      {
        name: "太宰府、豐後森、別府與由布院巴士一日遊",
        time: "10 小時 30 分",
        beppu: "別府；去哪個地獄請看商品頁面",
        extras: "太宰府、豐後森、金鱗湖。日英文導遊",
        note: "巴士上沒有廁所。未達最低人數時於 3 天前取消並全額退款",
      },
    ],
    note: (
      <>6 個行程都從福岡出發。表中資料取自搜尋結果顯示的商品資訊，因此並非每個欄位都有。目前價格、確切的集合地點與方案內容，請打開商品頁面確認。頁面上顯示的纜車維修期間為 2026 年 6 月 22 日至 7 月 17 日，之後的公告也請留意。</>
    ),
    ctas: ["由布院之森與地獄巡禮行程 →", "含金鱗湖的行程 →", "含纜車的行程 →"],
  },
  train: {
    label: "跟團或火車",
    h2: "由布院跟團比搭火車好嗎？",
    intro: (
      <>一天要去兩座小鎮的話，跟團比較好。只去由布院，或要在當地住一晚，就搭火車。由布院之森到由布院需 2 小時 12–21 分、單程 {YUFUIN_NO_MORI_FARE}，從別府搭音速號（SONIC）回來約 2 小時，光是坐特急列車就超過 4 小時，還不包括兩鎮之間的移動。</>
    ),
    headers: ["路線", "所需時間", "注意事項", "資料來源與查核日期"],
    rows: [
      {
        route: "結論：一天去兩座小鎮 → 跟團巴士；只去由布院或住一晚 → 由布院之森",
        time: "跟團從出發到返回 10–10.5 小時；火車到由布院 2 小時 12–21 分",
        detail: `火車單程 ${YUFUIN_NO_MORI_FARE}（成人，運費＋指定席特急費），來回約 ¥12,260，還不含別府段`,
        source: "Klook 商品頁面；jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "跟團巴士，福岡 → 由布院與別府 → 福岡",
        time: "共 10–10.5 小時",
        detail: "一次預訂，不用轉乘。各日期價格請看商品頁面",
        source: "Klook 商品頁面",
        checked: "today",
      },
      {
        route: "特急由布院之森，博多 → 由布院",
        time: "2 小時 12–21 分（回程 2 小時 10–18 分）",
        detail: `成人單程 ${YUFUIN_NO_MORI_FARE}；九州網路車票（九州ネットきっぷ）${YUFUIN_NET_FARE}。特急費依乘車日期而異。全車指定席。在 JR九州運行日曆上的日子每個方向 3 班（博多 9:17、10:11、14:38 發車）`,
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "由布院之森 3 號，博多 → 別府",
        time: "3 小時 20 分（博多 10:11、由布院 12:32、別府 13:31）",
        detail: "唯一繼續開往大分與別府的班次；4 號 14:36 從別府發車返回",
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "特急音速號（SONIC），博多 ↔ 大分、別府方向",
        time: "最快 2 小時 1 分",
        detail: "每個方向每天 31 班。網路票價 ¥2,950 起（3 天前預購車票）",
        source: "jrkyushu.co.jp",
        checked: "own",
      },
      {
        route: "大分 → 由布院，JR 久大本線",
        time: "約 1 小時",
        detail: "經大分繞回時使用的 JR 路段",
        source: "japan.travel",
        checked: "own",
      },
      {
        route: "高速巴士，天神 → 由布院車站",
        time: "約 2 小時 20–25 分",
        detail: "票價與座位請看巴士公司頁面",
        source: "nishitetsu.jp、kamenoibus.com",
        checked: "own",
      },
      {
        route: "別府車站 → 鐵輪的地獄，龜之井巴士",
        time: "約 20 分",
        detail: "2、5、24、41 號巴士。血池地獄要再搭巴士，從別府車站約 40 分、¥390",
        source: "beppu-jigoku.com",
        checked: "own",
      },
    ],
    sep: "，",
    lastChecked: (
      <>最後查核：{priceDay(LOCALE)}於 <a href={JRK_TRAIN_URL} target="_blank" rel="noopener">JR九州由布院之森頁面</a>查核博多–由布院成人票價 {YUFUIN_NO_MORI_FARE}（九州網路車票 {YUFUIN_NET_FARE}），並查核由布院之森行程與別府纜車行程在 Klook 的最低價格約 US$44；2026 年 3 月 14 日時刻表於 {TODAY}查核。行程所需時間以 Klook 商品頁面為準，您出發日期的價格請打開商品頁面確認。</>
    ),
    going: (
      <><strong>要搭火車嗎？</strong>由布院之森不是每天行駛，而且全車指定席，請先確認運行日曆。時刻表、到 2027 年 2 月的運行日曆與訂位方式，都在本站的<Link href="/zh-tw/guides/transport/yufuin-no-mori-train" style={L}>由布院之森</Link>攻略。有些班次會從由布院繼續開往別府。如果要停留幾天，Klook 的說明將博多、由布院與別府列在北部九州版範圍內。持周遊券也必須另外劃位才能搭由布院之森，<Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass#seats" style={L}>JR九州周遊券能搭由布院之森嗎</Link>說明了北部九州版的 6 次免費劃位。</>
    ),
    ctas: ["JR九州鐵路周遊券 →", "福岡出發包車 →"],
    note: (
      <>由布院之森的時間依 JR九州 2026 年 3 月 14 日的時刻表。音速號的時間是其大分、別府頁面上的最快時間。各巴士公司標示的票價不同，請在巴士公司網站確認。周遊券是否比兩張由布院之森車票划算，本站在<Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass" style={T}>JR九州鐵路周遊券攻略</Link>中有計算；<Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={T}>九州 5 天行程{EN}</Link>則把這一天和熊本、高千穗、長崎排在一起。</>
    ),
  },
  esimLead: "正在規劃由布院與別府之旅嗎？抵達前先準備好行動數據。",
  hells: {
    label: "別府",
    h2: "別府地獄巡禮哪一個最值得看？",
    intro: (
      <>如果只短暫停留，大多數人選海地獄最好。7 處地獄共用一張共通觀覽券，成人 <strong>¥2,400</strong>、國小與國中生 <strong>¥1,200</strong>，2 天內有效，每天 <strong>8:00–17:00</strong> 開放。跟團通常只停一兩處，預訂前請先確認是哪幾處。</>
    ),
    headers: ["地獄", "特色", "位置", "選它的理由"],
    rows: [
      {
        hell: "海地獄",
        why: "所有地獄中最大的一處：約 98°C 的鈷藍色水池，附免費足湯",
        area: "鐵輪區",
        pick: "預設首選。5 月上旬至 11 月上旬有大王蓮開花",
      },
      {
        hell: "血池地獄",
        why: "面積約 1,300 m²、約 78°C 的紅色泥池，被稱為日本最古老的天然地獄",
        area: "距鐵輪區約 3 公里",
        pick: "顏色最搶眼，但本頁列出的行程寫的是海地獄與竈門地獄",
      },
      {
        hell: "龍卷地獄",
        why: "間歇泉的威力可噴到約 30 公尺高，上方以屋頂擋住",
        area: "血池地獄旁",
        pick: "快要噴發時，指示燈會變成紅色",
      },
      {
        hell: "竈門地獄",
        why: "有 3 處足湯，包括砂蒸足湯",
        area: "鐵輪區",
        pick: "短暫停留時可以體驗的最多",
      },
    ],
    note: (
      <>所有數字皆取自 beppu-jigoku.com，{OWN}查核。共通觀覽券價格自 2025 年 2 月 1 日起適用。該頁面未公布各地獄的單獨票價。行程是否含門票依商品而異，請看您要預訂的商品說明。</>
    ),
  },
  onsen: {
    label: "溫泉",
    h2: "由布院一日遊有包含泡溫泉嗎？",
    text: (
      <>大多沒有。一般行程停的是用來觀賞的地獄，能泡的只有<strong>足湯</strong>。海地獄、血池地獄、鬼石坊主地獄與竈門地獄 4 處設有足湯，入場即可免費使用。想真正泡湯，要選途中安排溫泉設施的 Hyotan Onsen 行程，或在當地住一晚。地獄旁的鬼石之湯另外收費，成人 ¥620，但巴士停留時間可能不夠去。</>
    ),
    cta: "Hyotan Onsen 行程 →",
  },
  yufuin: {
    label: "由布院",
    h2: "跟團在由布院能看到什麼？",
    text: (
      <>動作快的話，可以走湯之坪街道和金鱗湖。湯之坪街道位於車站與湖之間，長約 1 公里，依日本國家旅遊局的資料約有 70 家店。由布市的說明是從車站走到湖約 15 分鐘。商品頁面沒有寫在由布院停留多久，有一則評論寫的是約 2 小時。</>
    ),
  },
  season: {
    label: "出發季節",
    h2: "由布院、別府一日遊什麼季節最好？",
    text: (
      <>首選秋天，11 月可以看金鱗湖的紅葉。湖上有名的晨霧出現在秋季到冬季的清晨，從福岡出發的一日遊通常趕不上，不要只為了晨霧預訂。海地獄的大王蓮在 5 月上旬至 11 月上旬開花。颱風季與大雪時，相關商品會在前一天 18:00 前通知是否取消。</>
    ),
  },
  kids: {
    label: "親子",
    h2: "可以帶小孩參加這個行程嗎？",
    text: (
      <>可以，前提是孩子能接受 10 小時以上、大部分時間在巴士上的行程。付款前請在您出發日期的商品頁面確認年齡區分。地獄觀覽券國小與國中生為 ¥1,200。有好幾個行程依抵達順序安排座位，豐後森行程的巴士上沒有廁所。如果總費用可以接受，包車對家庭來說比較輕鬆。</>
    ),
  },
  booking: {
    label: "預訂",
    h2: "什麼時候預訂？可以取消嗎？",
    p1: (
      <>福岡的日期確定後就預訂。可預訂名額依行程與日期而異，沒有固定的售罄時間。這些是併團行程，未達最低人數時可能在幾天前取消，安排行程時請保留彈性。</>
    ),
    p2: (
      <>條件依商品而異。Klook 的目的地頁面顯示纜車行程可免費取消。豐後森行程未達最低人數時於 3 天前取消並全額退款。由布院之森行程遲到或中途離開都不退款，巴士不會等人，也不能中途加入。各商品規定不同，付款前請確認。條款於 {OWN}查核。</>
    ),
    ctas: ["在 Klook 查看您的日期 →", "含日田老街的行程 →"],
  },
  lines: [
    <>要自由行搭高速巴士嗎？請看可在北部九州無限次搭乘巴士的 <Link href="/zh-tw/guides/transport/sunq-pass" style={L}>SUNQ PASS 九州巴士周遊券</Link>。</>,
    <>如果改搭電車一日遊，<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={L}>太宰府、柳川觀光套票{EN}</Link>可搭西鐵電車和柳川遊船（數位版 ¥3,620）。</>,
    <>同在大分縣的 <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={L}>Sanrio 和諧樂園（Harmonyland）{EN}</Link>是三麗鷗主題樂園，一日護照 ¥3,600–4,200，請先確認休園日。</>,
    <>想自己逛地獄，<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={L}>別府地獄巡禮{EN}</Link>共通觀覽券成人 ¥2,400，2 天內可參觀全部 7 處。</>,
  ],
  faq: [
    {
      q: "可以從福岡一日來回由布院和別府嗎？",
      a: `可以。跟團巴士行程就是這樣安排的，10–10.5 小時內一次預訂走完別府地獄與由布院。搭火車也可以，但很趕：搭由布院之森到由布院需 2 小時 12–21 分，從別府搭音速號回來約 2 小時，兩地之間還要移動。地獄 17:00 關門，請以此安排。火車時間於 ${TODAY}查核。`,
    },
    {
      q: "從福岡搭由布院之森到由布院要多少錢？",
      a: `博多到由布院成人單程 ${YUFUIN_NO_MORI_FARE}（運費＋指定席特急費），依 JR九州由布院之森頁面（特急費依乘車日期而異）。九州網路車票為 ${YUFUIN_NET_FARE}。全車指定席，在 JR九州運行日曆上的日子每個方向 3 班。${TODAY}查核。`,
    },
    {
      q: "由布院、別府跟團比搭火車好嗎？",
      a: "一天要去兩座小鎮的話，是的。跟團省去兩地之間的移動，也能在地獄關門前抵達。如果要在由布院或別府住一晚，或搭由布院之森本身就是旅行目的，火車比較好。請注意它全車指定席，而且只在運行日曆上的日子行駛。",
    },
    {
      q: "福岡出發的由布院、別府一日遊要多久？多少錢？",
      a: `依 Klook 商品頁面為 10–10.5 小時（${TODAY}查核），由布院之森行程與別府纜車行程每人約 US$44 起（Klook，${priceDay(LOCALE)}；價格依日期而異）。有一個商品頁面說明，依日本法律車輛每天使用上限為 10 小時，導遊可能因交通或天候調整順序或取消一站。請預期每站停留時間都不長，不是悠閒的一天。`,
    },
    {
      q: "由布院離福岡多遠？",
      a: `從博多搭由布院之森 2 小時 12–21 分（2026 年 3 月 14 日時刻表，${TODAY}查核），從天神搭高速巴士到由布院車站約 2 小時 20–25 分（${OWN}查核）。別府則要搭唯一繼續開過由布院的由布院之森 3 號，從博多 3 小時 20 分。`,
    },
    {
      q: "別府地獄哪一個最好？",
      a: `對多數人來說是海地獄。它是最大的一處，約 98°C 的鈷藍色水池，附免費足湯。血池地獄是紅色水池，但距主要區域約 3 公里，本頁列出的行程也沒有寫到它。7 處都可用一張 ¥2,400 的共通觀覽券參觀，2 天內有效，每天 8:00–17:00 開放。${OWN}查核。`,
    },
    {
      q: "由布院一日遊有包含泡溫泉嗎？",
      a: "大多沒有。一般行程最多只有足湯，而別府地獄的足湯只要入場就能免費使用。例外是途中安排溫泉設施的 Hyotan Onsen 行程。請確認您的方案包含哪些項目，也請注意 Klook 的 Hyotan Onsen 頁面寫著要自備或租借毛巾。如果重點是真正泡湯，請住一晚。",
    },
    {
      q: "在由布院有多少自由活動時間？",
      a: "商品頁面沒有寫，以下僅供粗略參考。有一則評論寫的是在由布院自由活動約 2 小時。從由布院車站走到金鱗湖約 15 分鐘，2 小時可以逛湖和湯之坪街道，再加上午餐。",
    },
    {
      q: "這個行程什麼季節最好？",
      a: "金鱗湖適合秋冬，因為清晨會起霧。不過一日遊抵達由布院的時間通常比較晚，不要只為了晨霧預訂。海地獄的大王蓮在 5 月上旬至 11 月上旬開花。冬季時，商品頁面提醒大雪可能取消。",
    },
    {
      q: "可以帶小孩參加這個一日遊嗎？",
      a: "可以，但請先在您出發日期的商品頁面確認兒童規定與年齡區分。地獄共通觀覽券國小與國中生為 ¥1,200。真正要考慮的是 10 小時以上、大部分時間在巴士上，而且有一個行程的巴士上沒有廁所。如果同行的人可以分攤費用，包車就能解決這些問題。",
    },
    {
      q: "這些行程的取消規定是什麼？",
      a: `依商品而異，請確認您出發日期的條款。Klook 的目的地頁面顯示太宰府、由布院與別府纜車行程可免費取消。豐後森巴士行程未達最低人數時於 3 天前取消並全額退款。相關的福岡商品會在前一天 18:00 前確認是否因颱風或大雪取消。由布院之森行程遲到、更改集合地點或中途離開都不退款。依 ${OWN}的資料。`,
    },
    {
      q: "這些行程從哪裡出發？",
      a: "全部從福岡出發，確切地點依行程與方案而異。並非每個商品都標示博多或天神的集合地點，有一個行程是 08:30 從福岡的飯店出發。付款前請在商品頁面確認集合地點，尤其是同時在挑選飯店的時候。",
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
    { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 全國版 划算嗎？2026 年 10 月新價格與購買兌換" },
  ],
  banner: {
    title: "一台巴士走訪兩座溫泉小鎮",
    desc: "跟團從福岡出發，10–10.5 小時走完別府與由布院，不用自己安排轉乘。",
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
          intro="10 小時以上的一天從飯店出發、回到飯店結束，住在哪裡和選哪個行程一樣重要。您出發日期的價格請打開商品頁面確認。"
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="Klook 上的由布院、別府一日遊"
          intro="多數讀者會在這 4 個行程之間選擇。請打開商品頁面，確認您出發日期的價格、集合地點與方案內容。"
          tours={[
            withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
              title: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
              desc: "福岡出發的 10.5 小時併團行程。一條路線含海地獄與由布院之森列車，另一條含海地獄與竈門地獄門票",
            }),
            withKlookLocale(yufuinKinrinNyoirinjiTour, LOCALE, {
              title: "九州一日遊：如意輪寺、由布岳、由布院、金鱗湖與地獄巡禮",
              desc: "福岡出發 10 小時，中文、英文與粵語；商品頁面標示最少 4 人成團",
            }),
            withKlookLocale(yufuinHyotanOnsenTour, LOCALE, {
              title: "九州溫泉一日遊：Hyotan Onsen、由布院、太宰府與海地獄",
              desc: "福岡出發約 10 小時，途中安排 Hyotan Onsen；請確認方案內容，並自備或租借毛巾",
            }),
            withKlookLocale(yufuinBeppuRopewayTour, LOCALE, {
              title: "太宰府、由布院、別府纜車與竈門地獄一日遊",
              desc: "福岡出發 10 小時巴士行程，附溫泉蛋與檸檬汽水；座位依抵達順序",
            }),
          ]}
        />
      }
    />
  );
}
