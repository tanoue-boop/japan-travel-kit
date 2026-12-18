import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  capeKamuiOtaruCanalCruiseDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruAsarigawaSkiDayTour,
  otaruCanalCruiseSealCarving,
  otaruShakotanYoichiCoachTour,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";
import Stay22Map from "../../../../components/Stay22Map";

// Added 12 Dec 2026 (task jtk-20261212-TR02). Mirrors the English guide
// (pages/guides/attractions/otaru-day-trip-from-sapporo.tsx) section for section; every figure,
// date and source comes from that page and none was added for this edition. The title leads
// with 小樽一日遊（札幌出發）, the Taiwan / Hong Kong search term.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "小樽一日遊" }];

const OWN = dateLabel("2026-11-01", LOCALE);
const SEASON_ISO = "2026-11-06";
const SEASON = dateLabel(SEASON_ISO, LOCALE);
const FESTIVAL_CHECKED = dateLabel("2026-10-30", LOCALE);
const JMA_CHECKED = dateLabel("2026-10-28", LOCALE);
const LAST_CHECKED = dateLabel("2026-11-17", LOCALE);

const JR_FARE = "¥800";
const JR_FAST = "約 35 分鐘";
const BUS_FARE = "¥730";
const BUS_RETURN = "¥1,360";
const CRUISE_DAY = "¥1,800";
const CRUISE_NIGHT = "¥2,000";
const CRUISE_CHILD = "¥500";
const AIRPORT_FARE = "¥1,230";
const FEB_MAX = "0.4°C";
const SNOW_LIGHT_PATH = "2027 年 2 月 6 日至 13 日";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const transportRows = [
  {
    leg: "建議：札幌 → 小樽，JR 快速 Airport（快速エアポート）",
    time: "約 35 分鐘",
    fare: `成人單程 ${JR_FARE}（自由席）；4 號車 u-Seat指定席 ¥1,800`,
    note: `最常見的方式，不需要預約：1、2、3、5、6 號車是自由席。和開往新千歲機場的是同一條快速 Airport 路線，每小時有好幾班，Kitaca、Suica、PASMO 都可以直接刷驗票閘門。票價與時間於 ${LAST_CHECKED} 在 JR 北海道官網重新查核。`,
  },
  {
    leg: "札幌 → 小樽，普通列車（普通）",
    time: "約 46 分鐘",
    fare: `成人 ${JR_FARE}，與快速相同`,
    note: "票價一樣，但慢約 10 分鐘，只有剛好停在月台上時才值得搭。2026 年 10 月 30 日在同一個 JR 北海道頁面查到的數字。",
  },
  {
    leg: "札幌 → 小樽，高速巴士（高速おたる号）",
    time: "經圓山約 1 小時，經北大 1 小時 3 分鐘，經望洋台 1 小時 5 分鐘",
    fare: `單程 ${BUS_FARE}，來回 ${BUS_RETURN}`,
    note: `比 ${JR_FARE} 便宜的 ${BUS_FARE} 是搭巴士的唯一理由，代價是每趟多花約 15 分鐘。北海道中央巴士官方票價，查核日期 ${OWN}。`,
  },
  {
    leg: "新千歲機場 → 小樽，直達",
    time: "最快 73 分鐘",
    fare: `${AIRPORT_FARE} 是到札幌的票價；小樽更遠，請買到小樽的車票`,
    note: `JR 北海道官方數字。快速 Airport 不用換車就會經過札幌開到小樽，若班機在中午前抵達，抵達當天下午就能去小樽。查核日期 ${OWN}。`,
  },
  {
    leg: "小樽 → 余市（Nikka 蒸餾所）",
    time: "JR 函館本線約 30 分鐘，或從小樽站巴士總站搭巴士約 40 分鐘",
    fare: "請在車站確認：查核的業者頁面沒有列出這段票價",
    note: `Nikka 官方交通頁面有一句關鍵提醒：「小樽站與余市站之間的列車班次很少」。蒸餾所距 JR 余市站步行 5 分鐘。查核日期 ${OWN}。`,
  },
  {
    leg: "札幌出發的導覽一日遊",
    time: "一整天，札幌接送",
    fare: "依座位、依日期；Klook 價格隨日期變動，請打開行程頁面確認",
    note: "花錢買的不是很簡單的小樽這一段，而是搭火車不方便的部分：余市、神威岬、滑雪場或雪上樂園。",
  },
];

const stopRows = [
  {
    stop: "小樽運河（小樽運河）",
    where: "從 JR 小樽站往下坡步行約 10 分鐘",
    allow: "步行 30–45 分鐘",
    cost: "散步免費；遊船另計",
    note: "照片裡的風景是沿著運河的倉庫建築和步道上的煤氣燈。小樽運河是一處景點，不需要安排整個下午，所以比較實際的安排是把運河和遊船或堺町通排在一起，而不是只把它當成目的地。",
  },
  {
    stop: "小樽運河遊船",
    where: "中央橋旁的售票處與碼頭，從車站走一小段路",
    allow: "40 分鐘，另加業者要求的提前 15 分鐘報到",
    cost: `成人白天 ${CRUISE_DAY}、夜間 ${CRUISE_NIGHT}；小學生（兒童）白天夜間都是 ${CRUISE_CHILD}`,
    note: `業者官方票價與航程時間，查核日期 ${SEASON}。成人票從國中生起算。冬季船上會加裝頂篷，但仍會因天候停航，在這段海岸並非形式上的提醒。運河在夜間點燈後更好看，建議搭夜間船班。`,
  },
  {
    stop: "堺町通（堺町通り）",
    where: "從運河延伸出去的昔日的商業區主街",
    allow: "1–2 小時",
    cost: "免費；但通常會在這裡花錢",
    note: "改建自舊銀行與倉庫的建築裡有玻璃工房、音樂盒店、甜點店與蒸汽時鐘。小樽一日遊的時間大多花在這裡，這也是兩小時會覺得太短的原因。",
  },
  {
    stop: "壽司：壽司屋通與街邊攤位",
    where: "從運河往車站方向走進去幾個街區",
    allow: "午餐 1 小時",
    cost: "依店家價格，本頁不列出",
    note: "小樽是漁港，壽司是遊客專程來品嚐、而不只是拍照的美食。週末熱門的店家最好先預約，這也是這一天真正需要預約的項目。",
  },
  {
    stop: "天狗山纜車",
    where: "從車站往內陸搭一段巴士",
    allow: "含上山時間 1.5–2 小時",
    cost: "2026-27 冬季來回成人 ¥2,000、兒童 ¥1,000；2026 年夏季成人 ¥1,800",
    note: `纜車官方頁面，查核日期 ${SEASON}：今年冬季營運期間為 2026 年 11 月 28 日至 2027 年 3 月 28 日，9:00 起每 12 分鐘一班，一般營運日上行末班 19:48、下行末班 20:00（2026 年 12 月 11 日重新查核），12 月 31 日與 1 月 1 日至 3 日提早結束。想看入夜後的市區燈光就晚一點去。2026 年夏季為 4 月 25 日至 11 月 3 日，兩季之間停駛保養。`,
  },
  {
    stop: "Nikka 威士忌余市蒸餾所",
    where: "往西一個城鎮，JR 余市站步行 5 分鐘",
    allow: "含來回交通 2–3 小時",
    cost: "參觀導覽免費；博物館試飲吧需付費",
    note: `Nikka 官方說明，查核日期 ${SEASON}：「蒸餾所參觀導覽免費」、「請事先預約」。最早可在 4 週前預約，現場沒有候補。沒有預約也可以使用商店、Rita's Kitchen 與 Nikka 博物館，但不能進入生產區。12 月 23 日至 1 月 7 日與 6 月 11 日休館。`,
  },
];

const shapeRows = [
  {
    shape: "半天（出門到回來約 4 小時）",
    covers: "運河、堺町通、蒸汽時鐘，加上午餐",
    verdict: "足以走訪小樽的主要景點；如果這天其他時間要留在札幌，這是最適合的安排",
    note: `兩段 ${JR_FARE} 的車程，搭車時間合計約 1 小時 10 分鐘。9:00 從札幌出發，14:00 就能回來，下午完整保留。`,
  },
  {
    shape: "一整天（約 8 小時）",
    covers: "以上行程，加上運河遊船，以及天狗山或小樽水族館",
    verdict: "大多數人最適合的安排。這座小鎮適合悠閒的下午，而不是趕行程的早上",
    note: "拉長行程的理由只有一個：運河入夜後更好看，而北海道從秋季中段到初春天黑得早，不必待到很晚就能看到。",
  },
  {
    shape: "加上余市的長行程（10 小時以上）",
    covers: "上午小樽，下午 Nikka 蒸餾所",
    verdict: "為了蒸餾所值得，也是這一天中參加導覽行程明顯比自己去更好的唯一安排",
    note: `Nikka 要求預約，官方交通頁面也提醒小樽與余市之間班次很少：前往余市的列車班次很少，蒸餾所參觀又須按預約的固定時段，參加導覽行程就不必自己處理這個問題。查核日期 ${OWN}。`,
  },
  {
    shape: "在小樽住一晚",
    covers: "點燈的運河、壽司晚餐，以及旅行團巴士抵達前的早晨",
    verdict: "常被低估的選擇，而且幾乎不增加成本：小樽回札幌只要搭一趟 ¥800 的火車",
    note: "特別推薦 2 月上半月：小樽舉辦雪燈之路，札幌則因雪祭最難訂房。",
  },
];

const faqItems = [
  {
    q: "札幌到小樽怎麼去？",
    a: `從札幌站搭 JR 快速 Airport（快速エアポート）：${JR_FAST}，成人單程 ${JR_FARE}，依據 JR 北海道官方票價頁與模範行程（${LAST_CHECKED} 重新查核）。1、2、3、5、6 號車是自由席，Kitaca、Suica、PASMO 都能刷驗票閘門，所以不必事先買票。4 號車 u-Seat指定席合計 ¥1,800，只有帶著行李箱或滑雪板袋時才值得。普通列車同樣 ${JR_FARE}，約 46 分鐘（2026 年 10 月 30 日查核），只有剛好停在月台上時才搭。`,
  },
  {
    q: "札幌到小樽搭火車要多久、多少錢？",
    a: `JR 快速 Airport 約 35 分鐘，單程 ${JR_FARE}，來回 ¥1,600，為 JR 北海道官方數字，${LAST_CHECKED} 重新查核。u-Seat指定席單程 ¥1,800。只為了一天的小樽行程，任何鐵路周遊券都不划算。`,
  },
  {
    q: "從札幌去小樽一日遊值得嗎？",
    a: `值得。這是從札幌出發最便宜、最近的一日遊：單程 ${JR_FARE}、${JR_FAST}，不必預約，運河、堺町通加上壽司午餐，步行就能排滿半天。運河本身約半小時，請以堺町通和用餐為主來安排。雪燈之路期間（${SNOW_LIGHT_PATH}）建議待到晚上。`,
  },
  {
    q: "小樽需要待多久？",
    a: `市區 3 到 4 小時可以看完運河、堺町通並吃午餐；5 到 6 小時則能加上 ${CRUISE_DAY}、40 分鐘的運河遊船，以及天狗山纜車或水族館，成為完整的一天。只有加上余市的 Nikka 蒸餾所，才需要 10 小時以上。`,
  },
  {
    q: "札幌出發的小樽一日遊，跟團還是搭火車？",
    a: `如果只去小樽，搭火車：單程 ${JR_FARE}、${JR_FAST}，市區都能步行。只有加上火車難以到達的地方才需要跟團，例如 Nikka 余市蒸餾所（需事先預約，小樽到余市班次少）、滑雪場或雪上樂園。可以用本頁的按鈕在 Klook 比較這些行程。`,
  },
  {
    q: "札幌到小樽最便宜的方式是什麼？",
    a: `北海道中央巴士的高速おたる号，單程 ${BUS_FARE}、來回 ${BUS_RETURN}（查核日期 ${OWN}），依路線約 1 小時至 1 小時 5 分鐘。比 ${JR_FARE} 的火車便宜 ¥70，但每趟慢約 25 到 30 分鐘；除非出發地點離巴士站比離車站近，否則不划算。`,
  },
  {
    q: "小樽冬天去比較好嗎？",
    a: `看運河的話，是的，而且有特別推薦的一週。依小樽觀光協會官方頁面，小樽雪燈之路（小樽雪あかりの路）舉辦期間為 ${SNOW_LIGHT_PATH}（${SEASON} 重新查核）；協會公布日期後註明「詳細は決まり次第お知らせいたします」（詳細內容確定後公布），因此 2027 年確定的只有日期，本頁不列出時間與會場。這段日期幾乎與 2027 年札幌雪祭（2 月 4 日至 11 日）重疊，這是火車擁擠的原因，也是兩個活動適合排在同一趟旅行的原因。冬季有兩點要注意。依日本氣象廳 1991–2020 年札幌平年值，2 月日最高氣溫平均為 ${FEB_MAX}（查核日期 ${JMA_CHECKED}），地面是壓實的雪而不是濕雪，防滑比防水更重要。另外，業者說明運河遊船會因天候停航，冬季確實可能發生，所以不要把旅程中唯一的夜晚全部安排在運河遊船上。`,
  },
  {
    q: "小樽和余市要排在同一天嗎？",
    a: `如果您對威士忌有興趣，是的，而且這是這一天中跟團比搭火車更好的唯一部分。Nikka 威士忌余市蒸餾所距 JR 余市站步行 5 分鐘，從小樽搭 JR 函館本線約 30 分鐘，但 Nikka 官方交通頁面有一句決定性的提醒：「小樽站與余市站之間的列車班次很少」。再加上 Nikka 官方 FAQ 的「蒸餾所參觀導覽免費」與「請事先預約」，等於前往余市的列車班次很少，蒸餾所參觀又須按預約的固定時段，這正是預訂巴士行程最適合的情況。兩者查核日期皆為 ${OWN}。若沒有預約仍要前往，商店、Rita's Kitchen 與 Nikka 博物館開放所有遊客，博物館試飲吧需付費，但不能進入生產區。蒸餾所 12 月 23 日至 1 月 7 日與 6 月 11 日休館。`,
  },
  {
    q: "小樽運河遊船多少錢？需要預約嗎？",
    a: `成人白天 ${CRUISE_DAY}、夜間 ${CRUISE_NIGHT}，小學生（兒童）白天夜間都是 ${CRUISE_CHILD}，航程 40 分鐘，為業者官方數字，查核日期 ${OWN}。成人票從國中生起算。在中央橋旁的售票處與碼頭上船，從車站走一小段路即到，業者要求出發前 15 分鐘報到。預約不是必要的，但比較穩妥：這是依固定時刻表航行的小船，小鎮又常有旅行團，2 月或 8 月下午的特定船班值得先訂，5 月平日通常可以現場搭乘。夜間船班最值得安排：運河在夜間點燈後更好看，票價只差 ¥200。業者自己提醒的一點：會因天候停航。`,
  },
  {
    q: "小樽一日遊需要買鐵路周遊券嗎？",
    a: `不需要，差距很大。火車單程 ${JR_FARE}，一天來回 ¥1,600；JR 北海道官方周遊券價格（查核日期 ${OWN}）為北海道鐵路周遊券連續 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000（入境前購買），在車站購買貴 ¥1,000。一趟一日遊完全不划算。周遊券要到一整週的行程才有意義，而且那時也應該先比較的不是全北海道周遊券，而是可在新千歲、札幌、小樽、登別使用的 4 日札幌–登別區域周遊券（¥10,000），或可在新千歲、札幌、小樽、美瑛、富良野、旭川使用的札幌–富良野區域周遊券（¥11,000）。北海道 7 日行程用實際路線算過一次。小樽一天的話，買 ${JR_FARE} 的車票或直接刷 IC 卡即可。`,
  },
  {
    q: "帶小孩去小樽一日遊合適嗎？",
    a: `比北海道大部分地方合適，原因是幾乎都能步行，而且多數免費。運河散步、蒸汽時鐘、堺町通的音樂盒店與玻璃工房都在平地上步行可到，運河遊船小學生（兒童）${CRUISE_CHILD}、成人 ${CRUISE_DAY}。下雨或很冷的下午可以去室內的小樽水族館；冬季從札幌出發的雪上樂園一日遊，則是把小樽和玩雪排在一起。有兩點要注意：從車站到運河是下坡，回程就是拖著疲憊的雙腳走上坡；運河與堺町通一帶是石板路，12 月到 3 月積雪壓實，推嬰兒車比札幌市區辛苦。`,
  },
  {
    q: "小樽下雨天可以做什麼？",
    a: `以一日遊來說少見，市區大部分都能照常逛。堺町通是一整條室內店家的街道：可以動手體驗的玻璃工房、音樂盒店，以及舊銀行建築裡的甜點店與咖啡廳。小樽水族館在室內，帶小孩的雨天首選。真正受雨影響的是運河遊船，業者會因天候停航；天狗山纜車看的是景色，雲層低時就沒有意義。天氣預報不好時，把順序倒過來：先逛堺町通、慢慢吃午餐，放晴再搭遊船或纜車。這也是有些導覽行程把小樽和白色戀人公園等室內景點排在一起的原因。`,
  },
  {
    q: "抵達新千歲機場當天可以去小樽嗎？",
    a: `可以，而且是善用抵達日下午的好方法。依 JR 北海道官方機場頁面，新千歲機場到小樽最快 73 分鐘（查核日期 ${OWN}），快速 Airport 不用換車就經過札幌開到小樽，所以不必先放行李。同一頁面顯示 9:00 至 16:00 每小時有 6 班機場列車，機場到札幌的票價為 ${AIRPORT_FARE}。有兩個條件：班機要在中午前後抵達，下午才夠用；行李要有地方放。小樽站的寄物櫃在活動期間會被用滿，所以可以當晚住小樽，或預約接送先到札幌飯店。班機較晚抵達的話，點燈的運河夜晚依然可行：散步免費，夜間遊船在天黑後出航。`,
  },
];

const otaruSameTrip: KlookTripPrepItem[] = [
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "小樽一日遊更需要留意即時的天氣與交通資訊，而不是事先購票：業者說明運河遊船會因天候停航，小樽到余市的列車班次少，錯過一班下午的行程就得重排。",
  },
  {
    label: "新千歲機場接送（包車與共乘）",
    ctaLabel: "查看新千歲接送 →",
    url: klookFor(newChitoseAirportTransfers.url, LOCALE),
    why: "帶著行李在小樽住一晚時使用。快速 Airport 不用換車直達小樽，最快 73 分鐘，大多數人搭火車即可；預約車輛適合晚到或帶滑雪板袋的團體。",
  },
  {
    label: "北海道札幌–富良野區域周遊券（4 日）",
    ctaLabel: "查看區域周遊券 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "不是為了來回 ¥1,600 的小樽一日遊。JR 北海道官方價格 4 日 ¥11,000，小樽也能使用，只有在一週行程同時要去旭川或富良野時才划算。",
  },
  {
    label: "札幌出發余市與小樽步行一日遊",
    ctaLabel: "查看余市與小樽行程 →",
    url: klookFor(yoichiOtaruWalkingTour.url, LOCALE),
    why: "這一天中預訂明顯比較省事的部分：Nikka 蒸餾所參觀是固定時間的預約，官方交通頁面也提醒小樽與余市之間班次很少。蒸餾所 12 月 23 日至 1 月 7 日休館。",
  },
  {
    label: "小樽站周邊飯店",
    ctaLabel: "在 Klook 查看小樽飯店 →",
    url: klookFor(sapporoSnowFestivalStayAreas[2].url, LOCALE),
    why: "適合發現運河晚上比中午好看的旅客，以及 2027 年 2 月 6 日至 13 日雪燈之路期間；那時札幌也因雪祭客房吃緊。",
  },
];

const TITLE = "小樽一日遊（札幌出發）2027：JR 35 分鐘 ¥800";
const DESC =
  "小樽一日遊從札幌出發：JR 約 35 分鐘、單程 ¥800，不必預約。半天逛運河、堺町通與吃壽司；余市與雪地行程可在 Klook 比較。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function OtaruDayTripFromSapporoZhTwPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            小樽一日遊（札幌出發）：<br />JR 35 分鐘、¥800，要待多久
          </h1>
          <p className={styles.heroSubtitle}>
            每小時好幾班的火車，{JR_FAST}、{JR_FARE}。運河半小時就看完，其餘時間留給堺町通、壽司店，有興趣的話再加上威士忌蒸餾所。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "業者官方票價並註明查核日期", "2027 雪燈之路日期", "跟團與搭火車比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>從札幌出發的小樽一日遊</strong>，搭 JR 快速 Airport 單程<strong>約 35 分鐘</strong>，成人單程 <strong>{JR_FARE}</strong>，不需要劃位（JR 北海道，查核日期 {LAST_CHECKED}）。半天可以逛運河、堺町通並吃壽司午餐；若安排一整天，還能搭 40 分鐘的運河遊船。只有加上余市的 Nikka 蒸餾所、滑雪場或雪上樂園時，才需要預訂行程。
          </p>
        </section>

        <WinterBookingTop
          heading="這個冬天，札幌出發的小樽一日遊該訂哪一個？"
          checkedIso={SEASON_ISO}
          deadline={
            <>
              若要配合 2027 年 2 月 6 日至 13 日的雪燈之路，請在 12 月 31 日前訂好行程或小樽住宿。想去 Nikka 蒸餾所的話，預約在 4 週前開放，雪燈之路期間的參觀約從 1 月 9 日起可以預約；12 月 23 日至 1 月 7 日休館。
            </>
          }
          tours={[
            {
              title: "小樽、白色戀人公園與雪上樂園一日遊",
              url: klookFor(otaruSnowParkDayTour.url, LOCALE),
              price: "約 US$65–76",
              duration: "一整天",
              departs: "札幌",
            },
            {
              title: "札幌國際滑雪場滑雪或玩雪＋小樽觀光一日遊",
              url: klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE),
              price: null,
              duration: "10 小時",
              departs: "札幌",
            },
            {
              title: "札幌出發小樽朝里川溫泉滑雪場一日遊",
              url: klookFor(otaruAsarigawaSkiDayTour.url, LOCALE),
              price: null,
              duration: "見行程頁面",
              departs: "札幌",
            },
          ]}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>火車時間</p>
                <p className={styles.verdictStatValue}>約 35 分鐘（快速 Airport）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>單程票價</p>
                <p className={styles.verdictStatValue}>成人 {JR_FARE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>建議時間</p>
                <p className={styles.verdictStatValue}>半天；一整天更好</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>需要預約嗎？</p>
                <p className={styles.verdictStatValue}>不需要，余市與遊船除外</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>從札幌出發的小樽一日遊</strong>，搭快速 Airport 單程 <strong>{JR_FARE}、{JR_FAST}</strong>，為 JR 北海道官方數字（{LAST_CHECKED} 重新查核）；每小時好幾班，驗票閘門可刷 IC 卡，所以不必預約。到了小樽：從車站往下坡步行約 10 分鐘就是有煤氣燈的<strong>運河</strong>，看完約<strong>半小時</strong>；<strong>堺町通</strong>是有玻璃工房、音樂盒店與舊銀行建築的保留昔日風貌的商店街，一兩個小時大多花在這裡；還有漁港小鎮的<strong>壽司</strong>。主要的付費項目是<strong>運河遊船</strong>：成人白天 <strong>{CRUISE_DAY}</strong>、夜間 <strong>{CRUISE_NIGHT}</strong>、小學生（兒童）<strong>{CRUISE_CHILD}</strong>，航程 <strong>40 分鐘</strong>；運河在夜間點燈後更好看，所以夜間船班比較好。<strong>半天</strong>可以逛完市區；大多數人適合安排<strong>一整天</strong>；只有<strong>余市的 Nikka 蒸餾所</strong>值得排到 10 小時。遊船票價查核日期 {OWN}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                余市與小樽一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看運河遊船行程 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="同一趟旅行要訂的"
          heading="小樽一日遊實際要預訂什麼"
          intro="火車票不需要事先預訂：車站買票 ¥800，街道散步免費。剩下的是接收天氣與時刻表通知的行動數據、在小樽過夜時的機場交通、行程比一天長時才需要的周遊券、有導覽的余市行程，以及如果您是為了夜晚的運河而來，一間住宿。"
          items={otaruSameTrip}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>札幌到小樽怎麼去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從札幌站搭<strong>快速 Airport（快速エアポート）</strong>，<strong>{JR_FAST}</strong>、<strong>{JR_FARE}</strong>。這是 JR 北海道官方數字，也是幾乎所有人的答案：和開往新千歲機場的是同一條快速 Airport 路線，每小時好幾班，6 節車廂中有 5 節是自由席，Kitaca、Suica、PASMO 都能刷驗票閘門。下表加上其他選擇，以及本行程中唯一交通真正不便的一段：小樽到余市。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "時間", "票價", "說明"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：{LAST_CHECKED}。資料來源：<a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 北海道票價</a>（札幌–小樽 {JR_FARE}，指定席 ¥1,800）、<a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 北海道冬季模範行程</a>（札幌 → 小樽 35 分鐘，快速 Airport）。新千歲機場的數字來自 JR 北海道機場頁面，巴士票價與路線為北海道中央巴士官方資料，查核日期皆為 {OWN}。普通列車 46 分鐘是 2026 年 10 月 30 日為<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>札幌雪祭指南</Link>查核的數字。
          </p>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>有什麼</span>
          <h2 className={styles.sectionTitle}>在小樽實際要做什麼？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            逛逛商店街、吃頓飯，再決定要不要搭運河遊船或上天狗山。小樽是從車站沿著下坡展開的港町，規劃前值得知道的是：幾乎不用花錢。下面 6 個地點中，只有 2 個要付費，其餘都能免費走進去。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "位置", "建議時間", "費用", "要知道的事"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stopRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>「建議時間」欄是本站為排行程訂的參考</strong>，不是業者的數字。費用欄除了餐廳那一列，都是業者或觀光協會公布的價格（查核日期 {OWN}），餐點價格不列出。熱門日期值得提前預約的是運河遊船，而它也是清單中唯一可能因天氣取消的項目：因天候停航是業者自己公布的規定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              運河遊船＋手作體驗 →
            </KlookLink>
            <KlookLink href={klookFor(capeKamuiOtaruCanalCruiseDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              神威岬與運河遊船一日遊（夏季）→
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市與小樽一日遊 →
            </KlookLink>
          </div>
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>停留時間</span>
          <h2 className={styles.sectionTitle}>小樽需要待多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>市區 3 到 4 小時就夠，5 到 6 小時是很充實的一天。</strong>因為車程又短又便宜，規劃小樽一日遊時，真正要決定的不是怎麼去，而是要在小樽停留多久；一旦加上余市或點燈的運河，答案就完全不同。以下是四種安排，以及各自能看到什麼。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["安排", "包含", "建議", "要知道的事"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shapeRows.map((row) => (
                    <tr key={row.shape}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.shape}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>小樽冬天去比較好嗎？</h2>
          <p className={styles.bodyText}>
            看運河的話，是的，而且有特別推薦的一週。依小樽觀光協會官方頁面，<strong>小樽雪燈之路（小樽雪あかりの路）</strong>舉辦期間為<strong>{SNOW_LIGHT_PATH}</strong>（{SEASON} 重新查核）。協會公布日期後註明「詳細は決まり次第お知らせいたします」（詳細內容確定後公布），所以 2027 年已公布的只有日期，本頁也只寫日期，不推測時間與會場。
          </p>
          <p className={styles.bodyText}>
            這段日期幾乎與<strong>2027 年札幌雪祭（2 月 4 日至 11 日）</strong>完全重疊（執行委員會公告，查核日期 {FESTIVAL_CHECKED}）。因此這兩週快速 Airport 很擠，札幌客滿時小樽飯店是實際可行的替代選擇；也因此兩個活動值得排在同一趟旅行。雪祭的部分請看<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭指南</Link>；<Link href="/zh-tw/guides/attractions/sapporo-snow-festival-itinerary">札幌雪祭 3 日行程</Link>則把小樽的晚上排在第 2 天，夾在大通會場與 Tsudome 會場的兩天之間。
          </p>
          <p className={styles.bodyText}>
            2 月去小樽有兩件實際的事。依日本氣象廳 1991–2020 年札幌平年值，這一帶 2 月的<strong>日最高氣溫平均</strong>為 <strong>{FEB_MAX}</strong>（查核日期 {JMA_CHECKED}），腳下是壓實的雪而不是濕雪，防滑比防水更重要，運河與堺町通一帶的石板路是整趟旅程最滑的地方。另外，依業者的說明，<strong>運河遊船會因天候停航</strong>，如果您此行主要是為了搭夜間船班欣賞運河點燈，請多留一個晚上。即使遊船停航，仍可沿運河散步：不管船有沒有開，都可免費漫步運河與堺町通，欣賞煤氣路燈。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽與雪上樂園一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              滑雪半天＋小樽 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽朝里川滑雪一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>小樽＋余市</span>
          <h2 className={styles.sectionTitle}>小樽和余市要排在同一天嗎？</h2>
          <p className={styles.bodyText}>
            如果威士忌是您來北海道的理由之一，是的，而且這是這一天中參加導覽行程明顯比自己買車票更好的唯一一段。<strong>Nikka 威士忌余市蒸餾所</strong>距 JR 余市站<strong>步行 5 分鐘</strong>，從小樽搭 JR 函館本線約 <strong>30 分鐘</strong>，或從小樽站巴士總站搭巴士約 <strong>40 分鐘</strong>。這些都是 Nikka 官方數字（查核日期 {OWN}），決定性的一句話也在同一頁：<em>「小樽站與余市站之間的列車班次很少」</em>。
          </p>
          <p className={styles.bodyText}>
            再加上 Nikka 官方 FAQ 的另外兩點。<em>「蒸餾所參觀導覽免費」</em>：不必預留門票錢。但<em>「請事先預約」</em>：參觀時間是固定的。前往余市的列車班次很少，蒸餾所參觀又須按預約的固定時段，這正是導覽行程最能派上用場的情況，所以本段推薦下面兩個行程，而不是自己買車票。若自行前往又沒有預約，蒸餾所商店、Rita&apos;s Kitchen 與 Nikka 博物館開放所有遊客，博物館試飲吧需付費；沒有預約參觀則不能進入生產區。蒸餾所 <strong>12 月 23 日至 1 月 7 日</strong>與 <strong>6 月 11 日</strong>休館（{SEASON} 重新查核），所以新年期間兩個行程都去不了蒸餾所。第一個是有英語助理隨行、搭火車與巴士的小團一日遊；第二個是行程名稱也包含海岸景點神威岬的巴士一日遊，12 月到 2 月預訂前，請先在行程頁面確認冬季路線。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市與小樽步行一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(otaruShakotanYoichiCoachTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              神威岬＋余市巴士一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>跟團或搭火車</span>
          <h2 className={styles.sectionTitle}>參加行程比較好，還是搭火車就好？</h2>
          <p className={styles.bodyText}>
            去小樽搭火車，加在小樽之後的行程才訂巴士團。這不是個人偏好，而是從票價算出來的結論。
          </p>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>只去小樽就搭火車</p>
              <p className={styles.whoForDesc}>
                {JR_FARE}、{JR_FAST}，每小時好幾班，不必預約，刷 IC 卡進站。運河、堺町通與壽司午餐都在步行範圍內，沒有需要導遊才能去的地方，也沒有巴士能幫您省下的時間。只逛小樽的行程，等於花錢購買用不到的巴士接送服務。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>行程有余市就參加導覽團</p>
              <p className={styles.whoForDesc}>
                這才是真正需要跟團的情況。Nikka 要求事先預約，官方交通頁面也提醒小樽與余市之間班次很少：前往余市的列車班次很少，蒸餾所參觀又須按預約的固定時段。導覽行程能同時解決這兩個問題，巴士團還能加上搭大眾運輸更難到的地方。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>行程有雪地活動就訂巴士團</p>
              <p className={styles.whoForDesc}>
                滑雪場或雪上樂園需要吊椅票、租借與交通，行程一次就能訂好這三樣。沒有帶裝備的旅客，比自己一樣一樣安排省事；在 2 月，也能在戶外為主的小樽下午之前，加上一個室內或活動型的上午。手稻、喜樂樂（Kiroro）、留壽都各自一日遊的比較，請看<Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日遊</Link>。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>不論哪一種，都要確認取消規定</p>
              <p className={styles.whoForDesc}>
                這段海岸的特點：依業者規定，運河遊船會因天候停航，2 月北海道的公路行程也可能一樣。預訂巴士團前，請確認業者取消時與您自己取消時各是什麼條件；兩者通常不同，而且每個行程、每個日期都不一樣，本頁無法替您回答。
              </p>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            還有一樣不是交通也不是行程的東西要準備：行動數據。運河遊船看天氣開航，小樽到余市的班次很少，而 2027 年雪燈之路的詳細內容在撰寫本頁時還沒公布，這三項資訊都要透過手機即時查詢，而不是到櫃檯詢問。{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦指南</Link>比較了其他選擇。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周遊券</span>
          <h2 className={styles.sectionTitle}>小樽一日遊需要買鐵路周遊券嗎？</h2>
          <p className={styles.bodyText}>
            不需要，光看票價就能看出差距。來回票價是 <strong>¥1,600</strong>。相比之下，JR 北海道官方周遊券價格（查核日期 {OWN}）：<strong>北海道鐵路周遊券</strong>連續 5 日 <strong>¥22,000</strong>、7 日 <strong>¥28,000</strong>、10 日 <strong>¥37,000</strong>（入境前購買），在車站購買貴 ¥1,000。三種都是連續使用的周遊券，沒有可自選日期的版本。
          </p>
          <p className={styles.bodyText}>
            周遊券要到一整週的北海道行程才有意義，而且那時通常也不是全北海道周遊券最適合。JR 北海道的兩種 4 日區域周遊券都能在小樽使用：<strong>札幌–登別區域周遊券</strong>（<strong>¥10,000</strong>）可在新千歲、札幌、小樽、登別使用；<strong>札幌–富良野區域周遊券</strong>（<strong>¥11,000</strong>）可在新千歲、札幌、小樽、美瑛、富良野、旭川使用（內陸一日遊請看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">札幌出發富良野與美瑛一日遊（英文）</Link>，比較火車與巴士團）。以札幌為據點的一週，應該先比較這兩種，因為這一週實際會搭的就是這些路段。<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日行程</Link>用實際的 7 晚路線算過一次，<Link href="/guides/transport/jr-pass-guide" hrefLang="en">JR Pass 攻略（英文）</Link>也用同樣方法計算全國版。小樽一天的話：買 {JR_FARE} 的車票，或直接刷 IC 卡。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看 JR 北海道周遊券價格 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季旅程的其他部分</span>
          <h2 className={styles.sectionTitle}>冬天的小樽一日遊要搭配什麼？</h2>
          <p className={styles.bodyText}>
            小樽是一天的行程，放在更長的旅程裡效果最好。<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 日行程（英文）</Link>把它排在第 2 天，介於市區日與長時間巴士團之間；<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours">北海道冬季一日遊</Link>指南則把這一天和旭山動物園、美瑛青池點燈行程以及雪地行程放在一起比較。如果您來北海道是為了雪，<Link href="/zh-tw/guides/attractions/niseko-ski-tours">二世谷滑雪指南</Link>介紹北海道的滑雪度假村，小樽則適合排在機場與滑雪場之間當作休息日。<Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>介紹如何串聯北海道與本州的旅遊路線。旭山動物園的門票與冬季開放時間，請看<Link href="/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">旭山動物園一日遊</Link>。
          </p>
          <p className={styles.bodyText}>
            如果您從東京出發、覺得北海道太遠，本州也有看雪的一日遊。<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山與白川鄉行程（英文）</Link>可以看雪中的老街，<Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour">地獄谷雪猴一日遊</Link>是另一個冬季限定的行程。<Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">東京出發 GALA 湯澤滑雪一日遊</Link>可以取代上面的札幌滑雪日；如果是點燈的運河吸引您來，<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">東京燈飾（英文）</Link>介紹了東京的冬季燈飾。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            JR 北海道的兩種區域周遊券都能在小樽使用：<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>札幌–登別區域周遊券（英文）</Link>與<Link href="/zh-tw/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野區域鐵路周遊券</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/otaru-aquarium-tickets" hrefLang="en" style={linkStyle}>小樽水族館（英文）</Link>2026 年 11 月 24 日至 12 月 11 日休館；12 月 12 日起開放時間 10:00–16:00（冬季成人 ¥1,300）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            札幌這一側，西區的<Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={linkStyle}>白色戀人公園（英文）</Link>成人 ¥1,200，開放時間 10:00–17:30。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            想在附近滑雪的話，<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>喜樂樂 Kiroro（英文）</Link>一日吊椅票 2026 年 12 月 12 日起成人 ¥9,200，在此之前為 ¥5,800。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="把小樽和其他景點排在一起的一日遊"
          intro="四個從札幌出發的行程，各自把小樽和光靠 ¥800 火車難以到達的地方排在一起：余市蒸餾所、雪上樂園或滑雪場。如果只去小樽，這些都不必取代火車。"
          tours={[
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, { title: "札幌出發余市與小樽步行一日遊", desc: "有英語助理隨行的小團，搭火車與巴士：Nikka 余市蒸餾所、清酒酒廠與小樽運河遊船，步行約 4 公里" }),
            withKlookLocale(otaruShakotanYoichiCoachTour, LOCALE, { title: "小樽、神威岬、島武意海岸與余市蒸餾所巴士一日遊", desc: "沿積丹半島走一整天並加上余市蒸餾所，適合只逛小樽覺得一天不夠時" }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, { title: "札幌國際滑雪場滑雪或玩雪＋小樽觀光一日遊", desc: "含札幌來回交通的 10 小時行程，分成初學者與中高級等多種方案" }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "小樽、白色戀人公園與雪上樂園一日遊", desc: "把小樽運河與蒸汽時鐘、白色戀人公園和玩雪排在一起的北海道一日遊" }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 日行程（冬季）：雪祭、小樽與滑雪（英文）" },
            { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日遊 2026-27：手稻、喜樂樂、留壽都" },
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出發富良野與美瑛一日遊（2026）：冬季點燈（英文）" },
            { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "JR 北海道鐵路周遊券 2026：5 日 ¥22,000，價格與是否划算" },
            { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7天行程 2026：札幌、小樽、富良野、冬季雪祭" },
            { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期 2/4–11、交通、旅行團" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季自由行 2026-27：12月、1月 7天/10天行程＋雪季" },
            { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教練課與四大區域" },
            { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京到GALA湯澤 2026-27：新幹線時間、票價、開放日" },
            { href: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour", title: "地獄谷野猿公苑一日遊 2026｜冬季交通、門票 ¥1,000" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "白川鄉與高山一日遊 2026：3 個出發地與票價（英文）" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "東京燈飾 2026：日期、時間與免費景點（英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略（2026）：價格、範圍與是否划算（英文）" },
            { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
            { href: "/guides/attractions", title: "日本其他景點 →（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>單程 {JR_FARE}，只需決定一件事</h2>
            <p className={styles.ctaBannerDesc}>
              火車不用預約。需要預約的是小樽以外的行程：余市蒸餾所或滑雪場，以及熱門日期的運河遊船。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看余市與小樽一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看運河遊船行程 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
