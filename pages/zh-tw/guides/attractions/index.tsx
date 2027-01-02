import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import { zhKlookEsim, zhTokyoSubwayTicket } from "../../../../lib/klook-links-zh-tw";
import { attractionPrices, checkedLabel, latestChecked } from "../../../../lib/attraction-prices";
import { pageUpdated } from "../../../../lib/page-dates";
import { itemListJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, TRANSLATED_PAGES, editionGuideCount, editionPageCount, zhDateLabel, zhMonthLabel } from "../../../../lib/i18n";

const ROUTE = "/zh-tw/guides/attractions";
// task-jtk-20261116-R02: same structure as the English hub — "which Japan attraction
// tickets to book in advance, and when" — title, answer, booking-window table and FAQ.
// task-jtk-20261119-C01: "東京・大阪・京都" added to title, description and H1, and the five
// most-read zh-tw guides linked above the fold.
const TITLE = "日本景點門票 2026：東京・大阪・京都哪些要提前預約與票價";
const DESC =
  "日本景點門票（東京・大阪・京都）：吉卜力美術館每月10日開賣，迪士尼與環球影城約2個月前，澀谷SKY 2週前開賣。依城市整理開賣日、當天能否購票與官方票價。";

/** The five zh-tw guides readers open most, linked at the top of the hub. */
const popularLinks = [
  { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", label: "大阪：環球影城快速通關（種類、價錢、購買方式）" },
  { href: "/zh-tw/guides/attractions/shibuya-sky-tickets", label: "東京：澀谷SKY 門票" },
  { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", label: "東京：東京迪士尼門票價格與兒童票" },
  { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", label: "東京：晴空塔門票" },
  { href: "/zh-tw/guides/attractions/things-to-do-tokyo", label: "東京必去景點與購票時機" },
];

/** Booking windows read on each official site on this date (same sources as the English hub). */
const CHECKED = "2026-11-16";
const inline = { color: "var(--text)", fontWeight: 600 } as const;

type WindowRow = { name: string; city: string; opens: string; onTheDay: string; href: string; guide: string; source: string };
const windowRows: WindowRow[] = [
  { name: "吉卜力美術館", city: "東京（三鷹）", opens: "每月 10 日 10:00（日本時間）開賣次月整月門票", onTheDay: "不行——僅接受事先預約，館內不售票", href: "/zh-tw/guides/attractions/things-to-do-tokyo", guide: "東京必去景點", source: "https://www.ghibli-museum.jp/en/tickets/" },
  { name: "吉卜力公園", city: "名古屋", opens: "2 個月前的 10 日 14:00（日本時間）", onTheDay: "不行——一律須事先預約", href: "/guides/attractions/ghibli-park-tickets", guide: "Ghibli Park tickets（英文）", source: "https://ghibli-park.jp/en/ticket/" },
  { name: "東京迪士尼樂園・海洋", city: "東京（舞濱）", opens: "每天 14:00（日本時間）開賣 2 個月後的同一天", onTheDay: "有餘票時只能在官網或 App 買；園區不售票（迪士尼飯店住客除外）", href: "/zh-tw/guides/attractions/tokyo-disney-tickets", guide: "東京迪士尼門票", source: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { name: "日本環球影城（Studio Pass、快速通關）", city: "大阪", opens: "入園日約 2 個月前", onTheDay: "只能在線上購買，也可能售罄——售票亭自 2025 年 5 月 6 日起停售", href: "/zh-tw/guides/attractions/usj-tickets-express-pass", guide: "環球影城快速通關", source: "https://www.usj.co.jp/company/company_e/news/2025/0425/" },
  { name: "teamLab 無界", city: "東京（麻布台之丘）", opens: "入場日 2 個月前的月初（1 日前後）", onTheDay: "不建議等到當天——官方 FAQ 提醒門票可能售罄", href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", guide: "teamLab 無界門票", source: "https://www.teamlab.art/faq/tokyo/" },
  { name: "澀谷SKY", city: "東京（澀谷）", opens: "入場日 2 週前的 0:00（日本時間）", onTheDay: "可以——售票櫃台與網路都可購買", href: "/zh-tw/guides/attractions/shibuya-sky-tickets", guide: "澀谷SKY 門票", source: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { name: "華納兄弟東京影城（哈利波特）", city: "東京（練馬）", opens: "官網提前販售；官方建議預約，日期與時段可能售罄", onTheDay: "可以——若尚未售罄，可在現場售票處購買", href: "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets", guide: "東京哈利波特影城門票", source: "https://www.wbstudiotour.jp/en/tickets/" },
];

// The hub is the entry point for the ten-page 繁體中文 trial, so it lists exactly
// those ten and nothing else — a hub that links mostly to English pages is not a
// Chinese hub. Everything else on the site is one click away through the English
// hub, which this page links to explicitly and labels as English.
type ZhHubGroup = {
  /** Anchor id, so the nav and the other pages can deep-link a group. */
  key: string;
  label: string;
  desc: string;
  /** zh-tw routes, in the order this hub renders them. */
  routes: string[];
};

const groups: ZhHubGroup[] = [
  {
    key: "tickets",
    label: "門票與景點",
    desc: "單一景點的入場門票，包括需預約指定時段的美術館與觀景台。介紹官方票價，以及為什麼入場時段往往比門票本身更需要留意。",
    routes: [
      "/zh-tw/guides/attractions/shibuya-sky-tickets",
      "/zh-tw/guides/attractions/japan-attraction-ticket-prices",
      "/zh-tw/guides/attractions/tokyo-observation-decks",
      "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour",
      "/zh-tw/guides/attractions/teamlab-planets-tickets",
      "/zh-tw/guides/attractions/teamlab-borderless-tickets",
      "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets",
      "/zh-tw/guides/attractions/teamlab-kyoto-tickets",
      "/zh-tw/guides/attractions/tokyo-skytree-tickets",
      "/zh-tw/guides/attractions/umeda-sky-building-tickets",
      "/zh-tw/guides/attractions/osaka-castle-tickets",
      "/zh-tw/guides/attractions/kenrokuen-garden-tickets",
      "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets",
      "/zh-tw/guides/attractions/osaka-attractions-pass",
      "/zh-tw/guides/attractions/fuji-q-highland-tickets",
      "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours",
      "/zh-tw/guides/attractions/niseko-lift-ticket",
      "/zh-tw/guides/attractions/furano-lift-ticket",
      "/zh-tw/guides/attractions/sapporo-teine-lift-ticket",
      "/zh-tw/guides/attractions/tomamu-ice-village",
      "/zh-tw/guides/attractions/zao-snow-monsters-tour",
      "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket",
      "/zh-tw/guides/attractions/fujiten-lift-ticket",
      "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
      "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket",
      "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket",
      "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket",
      "/zh-tw/guides/attractions/where-to-stay-in-hakuba",
      "/zh-tw/guides/attractions/shiga-kogen-lift-ticket",
    ],
  },
  {
    key: "parks",
    label: "主題樂園",
    desc: "東京迪士尼與日本環球影城的票種、快速通關，以及海外旅客的購票方式。",
    routes: [
      "/zh-tw/guides/attractions/tokyo-disney-tickets",
      "/zh-tw/guides/attractions/tokyo-disneysea-tickets",
      "/zh-tw/guides/attractions/tokyo-disney-hotels",
      "/zh-tw/guides/attractions/usj-tickets-express-pass",
      "/zh-tw/guides/attractions/tokyo-joypolis-tickets",
      "/zh-tw/guides/attractions/sanrio-puroland-tickets",
      "/zh-tw/guides/attractions/hirakata-park-tickets",
      "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    ],
  },
  {
    // The header's 目的地 → 一日遊 link points at /zh-tw/guides/attractions#daytrips,
    // and the English hub uses the same key for the same group.
    key: "daytrips",
    label: "一日遊",
    desc: "安排一整天的市區外行程時，要選的是哪一條路線，而不是哪一張票。",
    routes: [
      "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo",
      "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo",
      "/zh-tw/guides/attractions/hakone-free-pass",
      "/zh-tw/guides/attractions/hakone-ryokan-private-onsen",
      "/zh-tw/guides/attractions/sagano-romantic-train-tickets",
      "/zh-tw/guides/attractions/kansai-area-pass",
      "/zh-tw/guides/attractions/amanohashidate-ine-day-trip",
      "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka",
      "/zh-tw/guides/attractions/japan-cherry-blossom-season",
      "/zh-tw/guides/attractions/kumano-kodo-tour",
      "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
      "/zh-tw/guides/attractions/tokyo-snow-day-trip",
      "/zh-tw/guides/attractions/shirakawago-winter-light-up",
      "/zh-tw/guides/attractions/hokkaido-winter-tours",
      "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary",
      "/zh-tw/guides/attractions/sapporo-ski-day-trip",
      "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo",
      "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    ],
  },
  {
    key: "cities",
    label: "城市攻略",
    desc: "東京哪些景點需要提前買票，哪些可以直接前往，以及開街頭卡丁車需要哪些駕照。",
    routes: ["/zh-tw/guides/attractions/things-to-do-tokyo", "/zh-tw/guides/attractions/tokyo-go-kart", "/zh-tw/guides/attractions/tea-ceremony-japan", "/zh-tw/guides/attractions/kyoto-tea-ceremony", "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo", "/zh-tw/guides/attractions/tokyo-sushi-making-class"],
  },
  {
    key: "prep",
    label: "行前準備",
    desc: "抵達日本當天就會用到的交通與手機上網：東京與新千歲機場到市區、東京與名古屋、大阪、京都之間的新幹線，以及日本 eSIM。",
    routes: [
      "/zh-tw/guides/transport/tokyo-airport-transfer",
      "/zh-tw/guides/transport/new-chitose-airport-to-sapporo",
      "/zh-tw/guides/transport/osaka-airport-transfer",
      "/zh-tw/guides/transport/haruka-vs-nankai-rapit",
      "/zh-tw/guides/transport/skyliner-vs-nex",
      "/zh-tw/guides/transport/tokyo-transportation",
      "/zh-tw/guides/transport/sapporo-to-niseko-transfer",
      "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen",
      "/zh-tw/guides/transport/tokyo-to-osaka-night-bus",
      "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen",
      "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen",
      "/zh-tw/guides/transport/tokyo-to-kyoto",
      "/zh-tw/guides/transport/kyoto-transportation",
      "/zh-tw/guides/transport/osaka-to-kyoto",
      "/zh-tw/guides/transport/osaka-transportation",
      "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
      "/zh-tw/guides/transport/smartex-guide",
      "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online",
      "/zh-tw/guides/transport/osaka-metro-pass",
      "/zh-tw/guides/attractions/tokyo-subway-ticket",
      "/zh-tw/guides/transport/tokyo-wide-pass",
      "/zh-tw/guides/transport/jr-east-pass",
      "/zh-tw/guides/transport/hokuriku-arch-pass",
      "/zh-tw/guides/transport/kansai-wide-area-pass",
      "/zh-tw/guides/transport/kansai-hokuriku-area-pass",
      "/zh-tw/guides/transport/kintetsu-rail-pass",
      "/zh-tw/guides/transport/jr-kyushu-rail-pass",
      "/zh-tw/guides/transport/yufuin-no-mori-train",
      "/zh-tw/guides/transport/sunq-pass",
      "/zh-tw/guides/transport/hokkaido-rail-pass",
      "/zh-tw/guides/transport/sapporo-furano-area-pass",
      "/zh-tw/guides/transport/sapporo-to-furano",
      "/zh-tw/guides/transport/tokyo-to-hakuba",
      "/zh-tw/guides/transport/shirakawa-go-bus",
      "/zh-tw/guides/transport/ic-cards-japan",
      "/zh-tw/guides/esim/best-esim-japan",
      "/zh-tw/guides/esim/japan-airport-sim-cards",
      "/zh-tw/guides/esim/best-pocket-wifi-japan",
      "/zh-tw/guides/esim/sakura-mobile-review",
      "/zh-tw/guides/esim/airalo-japan-review",
      "/zh-tw/guides/esim/how-to-set-up-esim-japan",
      "/zh-tw/guides/money/japan-ski-travel-insurance",
      "/zh-tw/guides/money/best-travel-insurance-japan",
      "/zh-tw/guides/money/japan-travel-insurance",
      "/zh-tw/guides/money/japan-travel-budget",
      "/zh-tw/guides/money/currency-exchange-japan",
      "/zh-tw/guides/money/wise-vs-revolut-japan",
      "/zh-tw/guides/money/wise-card-japan",
      "/zh-tw/guides/money/contactless-payment-japan",
      "/zh-tw/guides/money/atms-in-japan",
      "/zh-tw/guides/money/best-travel-card-japan",
      "/zh-tw/guides/money/how-much-yen-to-bring-japan",
    ],
  },
];

/** Short Chinese blurb per page — one line on what it answers. */
const BLURBS: Record<string, string> = {
  "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours":
    "廣島和平紀念公園導覽：和平紀念資料館成人 ¥200、高中生 ¥100、國中生以下免費，7:30 開館，只有 7:30–8:30 與傍晚時段需事先線上購票；公園與原爆圓頂館免費。Klook 導覽行程 2–5 小時，以及導覽與自行參觀的比較、帶孩子參觀與宮島一日遊。",
  "/zh-tw/guides/attractions/fuji-q-highland-tickets":
    "富士急樂園門票：免費入園，一日券成人依日期 ¥6,000–7,900、國高中生 ¥5,500–7,400、國小學生 ¥4,400–5,100，大型雲霄飛車每次 ¥2,000，搭 4 項以上買一日券較划算。另有新宿出發含來回巴士的 Super Toku-Q Pack（成人 ¥11,100）、優先券與 12 月的營業時間。",
  "/zh-tw/guides/attractions/osaka-attractions-pass":
    "大阪周遊卡（Osaka Amazing Pass）：1 日 ¥3,500、2 日 ¥5,000，所有年齡同價，大阪地鐵、市營巴士與市區內的阪急、阪神、京阪、近鐵、南海無限搭乘，官方名單上 41 處景點各免費入場一次。當天門票合計超過 ¥2,680 才划算，官方 1 日行程原價 ¥7,520、2 日行程 ¥13,840；不含環球影城、海遊館與 JR，以及伊丹機場版與關西機場 28 小時版。",
  "/zh-tw/guides/attractions/teamlab-kyoto-tickets":
    "teamLab Biovortex 京都：成人 ¥3,800（變動票價）、13～17 歲 ¥2,800、4～12 歲 ¥1,800，現場購票加 ¥200。9:00–21:00、最晚入場時間 19:30，從京都站八條東口步行 7 分鐘；官方網站購買的門票可改日期 3 次，¥12,000 的 Flexible Pass 只指定日期。",
  "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets":
    "teamLab 長居植物園（teamLab Botanical Garden Osaka）門票：成人 ¥1,800、6～15 歲 ¥500、身心障礙者優惠 ¥900、學齡前兒童免費，浮動票價，現場購票成人加 ¥200。2026 年 11 月 9 日至 2027 年 1 月 31 日 18:00–21:30（最後入場 20:30），12 月 14 日、1 月 18 日與 2 月 1～8 日休園；下雨照常開放，官網門票可改期 3 次，以及與 teamLab Planets、無界的比較。",
  "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets":
    "大阪海遊館門票：成人依日期 ¥2,700–3,200、國小與國中學生 ¥1,400–1,650、3 歲以上 ¥700–800，電子票約 30 天前開賣並指定入場時段。再入館已於 2026 年 6 月 15 日停止，大阪周遊卡不適用，以及聖瑪麗亞號、天保山大摩天輪與 Captain Line 渡輪。",
  "/zh-tw/guides/attractions/osaka-castle-tickets":
    "大阪城天守閣門票：成人 ¥1,200、大學生與高中生 ¥600、國中生以下免費，9:00–18:00 開放、最後入場 17:30。城內西之丸庭園、大阪城御座船等 5 項收費設施合計 ¥5,200，持大阪周遊卡全部免費。",
  "/zh-tw/guides/attractions/kenrokuen-garden-tickets":
    "兼六園門票：成人（18 歲以上）¥320、6～17 歲 ¥100，團體 ¥250／¥80，65 歲以上出示證件免費。10 月 16 日至 2 月底 8:00–17:00（最後入園 16:30），3 月 1 日至 10 月 15 日 7:00–18:00；11 月至 2 月 6:00–7:45 可從蓮池門口與隨身坂口免費入園，櫻花季、百萬石祭、8 月 14～16 日、11 月 3 日與 12 月 31 日至 1 月 3 日免費開放。",
  "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
    "東京哈利波特影城（華納兄弟東京影城）：成人 ¥6,600–¥7,300、青少年 ¥5,500–¥6,000、兒童 ¥4,000–¥4,400，依日期浮動，須指定日期與入場時段、不可退款。官網與 Klook 比較、導覽與下午茶套票、售罄情況，以及從新宿搭都營大江戶線 20 分鐘到豐島園站。",
  "/zh-tw/guides/attractions/niseko-lift-ticket":
    "二世谷纜車票價格 2026-27：Niseko United 全山通用 All Mountain Pass 成人一日票旺季 ¥13,500、一般季 ¥12,600，Hirafu＋Hanazono 纜車票 ¥12,500、Annupuri 單區 ¥7,800；4～12 歲旺季 ¥8,100。線上購票約便宜 5%（首次加 ¥500 IC 卡），一日票含夜間滑雪，以及各區開放到 2027 年 4～5 月。",
  "/zh-tw/guides/attractions/sapporo-teine-lift-ticket":
    "札幌手稻滑雪場纜車票價格 2026-27：一般雪季（12 月 19 日至 3 月 7 日）成人一日票售票櫃檯 ¥9,800、線上 ¥8,800，65 歲以上與 13–18 歲 ¥8,500，4–12 歲 ¥6,500，3 歲以下免費；5 小時票 ¥7,600、夜間票 16:00–20:00 ¥3,900（線上 ¥2,900）、25 小時票線上 ¥28,500。線上票的 QR 碼在高地或奧林匹亞滑雪中心兌換 IC 卡，以及札幌市區出發的巴士＋纜車票套票。",
  "/zh-tw/guides/attractions/furano-lift-ticket":
    "富良野滑雪場纜車票 2026-27：成人一日票一般季（12 月 5 日至 3 月 22 日）¥9,000，雪季初期與春季 ¥7,500，60 歲以上便宜 ¥500，小學生以下兒童免費。4 小時票 ¥8,200、夜間票 ¥3,100／¥3,900，SEIBU PRINCE CLUB 會員 ¥7,500，以及含纜車票的札幌出發滑雪巴士。",
  "/zh-tw/guides/attractions/tomamu-ice-village":
    "星野 TOMAMU 冰之村 2026-27：12 月 20 日至 3 月 10 日，每晚 17:00 至 22:00（最晚入場 21:30），當日來訪 ¥600，Tomamu The Tower、RISONARE Tomamu 住客免費。冰之飯店、冰之教堂 1 月 20 日起，以及從札幌（JR 約 100 分鐘，¥5,880）與新千歲機場出發的交通攻略。",
  "/zh-tw/guides/attractions/zao-snow-monsters-tour":
    "藏王樹冰一日遊 2026-27：樹冰 12 月至 3 月初、2 月最盛，藏王纜車來回山頂成人 ¥4,400（最後上行 16:00），從東京（山形新幹線約 2.5 小時＋巴士 ¥1,200）與仙台出發的交通，夜間點燈之旅，以及仙台出發一日遊與東京出發二日遊推薦。",
  "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket":
    "白馬栂池高原滑雪場纜車票 2026-27：成人一日票 ¥9,800、小學生 ¥7,000、60 歲以上 ¥8,000，兩日票（連續兩天）¥17,400，上午票或下午票 ¥7,800，初學者區域一日票 ¥5,900；季初與春季一日票 ¥8,000。每位成人可帶 1 名學齡前兒童免費搭乘，本季無夜間滑雪，線上票只能為先前取得的 IC 卡儲值。",
  "/zh-tw/guides/attractions/fujiten-lift-ticket":
    "富士天滑雪場（Fujiten Snow Resort）纜車票 2026-27：成人一日票平日 ¥5,800、週末與年末年始 ¥6,800、特定日 ¥7,300，另加可退還的 IC 卡押金 ¥500；兒童（4 歲至小學生）¥4,000 起，夜間票 ¥3,000。滑雪場不收入園費，兒童雪地樂園 Chibikko Ai Land ¥1,400（持一日票免費），富士山展望纜車來回 ¥3,300。預計 2026 年 12 月下旬開放，河口湖站接駁車來回 ¥4,400。",
  "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
    "富士山全景纜車（富士山景觀纜車）票價 2026：2026 年 11 月 1 日起成人來回 ¥1,200、單程 ¥800，兒童 ¥600、¥400；與遊覽船、大石公園接駁車、富士急行線或周遊巴士組合的 2 天套票 ¥1,700～¥3,300。2026 年 12 月 7～17 日年度檢修停駛，12 月 1 日至 2 月 28 日最後一班上行 16:20、下行 16:40，年末年始照常運行。搭乘 3 分鐘抵達天上山海拔 1,075 m 的觀景台，Mt. Fuji Pass 不含纜車。",
  "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket":
    "ABLE 白馬五龍滑雪場與白馬47纜車票 2026-27：兩區共通一日票成人售票櫃檯 ¥10,000、線上 ¥9,500，13～22 歲青少年 ¥6,500（僅售票櫃檯）、6～12 歲 ¥4,500、65～79 歲 ¥9,500，兩日票 ¥18,500、三日票 ¥26,000，線上三日票 ¥25,000；線上早鳥票已於 12 月 15 日結束，票價含 ¥500 押金；五龍上一季開放 18:00～21:30 夜間滑雪。",
  "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket":
    "白馬八方尾根滑雪場纜車票 2026-27：旺季（12 月 19 日至 3 月 22 日）成人一日票 ¥9,800、6～17 歲 ¥4,900、65 歲以上 ¥9,500，12 月 25 日前與春季 ¥6,400（初滑價延長），兩日票 ¥19,600，半日票 ¥8,100。早鳥線上票已於 11 月 30 日結束；白馬山谷共通票一天 ¥11,100，可用於 10 個雪場。",
  "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket":
    "白馬岩岳雪場纜車票 2026-27：成人一日票 12 月 25 日前 ¥5,500，之後線上預先購票 ¥6,800、售票櫃檯 ¥7,500，兒童（小學生）¥4,300、60 歲以上 ¥7,100，兩日票 ¥13,200。早鳥一日票已於 12 月 13 日結束；雪季至 3 月 28 日，每張票押金 ¥1,000。",
  "/zh-tw/guides/attractions/where-to-stay-in-hakuba":
    "白馬住宿推薦：第一次去又沒開車選八方（長野巴士 70 分鐘 ¥3,500 抵達八方巴士總站，免費 H 線接駁巴士 11 分鐘到纜車站），家庭選五龍／白馬47，晚上外出與多個雪場選 Echoland。Trip.com 2027 年 2 月 2～5 日飯店每晚 ¥21,151 起、日式旅館與民宿 ¥17,474 起；另列各區接駁巴士、住宿地圖與訂房時機。",
  "/zh-tw/guides/attractions/shiga-kogen-lift-ticket":
    "志賀高原滑雪場纜車票 2026-27：全區共通一日票成人售票處 ¥9,500、線上 ¥8,500，13～18 歲學生 ¥6,500（線上 ¥6,000）、兒童 ¥4,000（¥3,500）、60 歲以上 ¥8,000（¥7,500）；5 日票線上 ¥40,500，2～10 日票不必連續使用。雪季初期（12 月 5～18 日）與春季（4 月 1 日至 5 月 5 日）一日票 ¥7,500。一張票可搭乘 18 個滑雪場共 45 座吊椅與纜車，長野站東口長電急行巴士約 1 小時 18 分鐘、¥3,000。",
  "/zh-tw/guides/attractions/tokyo-joypolis-tickets":
    "台場的 SEGA 室內遊樂園東京JOYPOLIS：入場券 ¥1,700、設施無限暢玩的通行證 ¥6,000（15:00 起傍晚通行證 ¥5,000），玩到第 5 項就回本。21 項設施中 13 項有身高限制，以及與 teamLab Planets 排在同一天的台場行程。",
  "/zh-tw/guides/attractions/sanrio-puroland-tickets":
    "多摩中心的室內樂園三麗鷗彩虹樂園：成人一日護照現場 ¥3,900–¥6,900（依日期），線上 e-Passport 便宜 ¥100 且含入園預約。優先入場 PUROPASS ¥1,500、所需時間，以及從新宿搭京王線約 30 分鐘。",
  "/zh-tw/guides/attractions/hirakata-park-tickets":
    "枚方公園（京阪官方中文名稱：枚方遊樂園）門票 2026：成人入園＋Free Pass 線上 ¥5,300、現場 ¥5,400，僅入園線上 ¥1,900、現場 ¥2,000，小學生含 Free Pass ¥4,500、2 歲以上幼兒 ¥3,200。12 月營業日曆（1～4 日、7～11 日、17 日休園，24～25 日營業到 21:00），就在京阪電車枚方公園車站旁。",
  "/zh-tw/guides/attractions/shirakawago-winter-light-up":
    "白川鄉冬季點燈：2027 年 1 月 11、17、24、31 日，17：30–19：30，完全預約制、當天不售入場券。五種參加方式、濃飛巴士（¥13,000 起）與北陸鐵道（¥18,500）點燈巴士，以及展望台入場券怎麼取得。",
  "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
    "東京出發的GALA湯澤滑雪一日遊：上越新幹線直達最快 71 分鐘、JR Pass 可用，纜車票 ¥8,000 與裝備租借費用，12 月 19 日開放滑雪，以及 2026-27 雪季南區停業。",
  "/zh-tw/guides/attractions/tokyo-snow-day-trip":
    "東京出發的玩雪、滑雪一日遊：Yeti 已開放，從新宿搭直達巴士 2 小時 30 分；富士天預計 12 月下旬開放，GALA湯澤 12 月 19 日開放。比較雪橇區、一日遊、服裝與帶小孩注意事項。",
  "/zh-tw/guides/attractions/kansai-area-pass":
    "JR 西日本關西地區鐵路周遊券：1 日 ¥2,700、4 日 ¥6,700，含關西機場 HARUKA，不含新幹線。與關西廣域鐵路周遊券、ICOCA 比較，以及從京都入境為什麼 1 日券就划算。",
  "/zh-tw/guides/attractions/amanohashidate-ine-day-trip":
    "天橋立與伊根舟屋一日遊：從京都搭特急「橋立號」到天橋立 2 小時 14 分、單程 ¥4,790（來回 ¥9,580），丹海高速巴士 ¥3,400–3,900。伊根沒有鐵路，自由行要再轉乘巴士約 1 小時；一日遊行程 9–11 小時。附跟團與自由行比較、一日行程表、伊根灣遊覽船 ¥1,200 與冬季營業時間。",
  "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka":
    "福岡出發由布院別府一日遊：跟團巴士 10–10.5 小時，Klook 約 US$44 起；搭由布院之森從博多到由布院 2 小時 12–21 分、單程 ¥6,130，每天只有 1 班開到別府。別府地獄 7 處共通觀覽券 ¥2,400，8:00–17:00。",
  "/zh-tw/guides/attractions/japan-cherry-blossom-season":
    "日本櫻花季 2027：日本氣象廳平年值東京 3 月 31 日、京都與大阪 4 月 4 日滿開；首份預測東京約 3 月 19 日開花、約 3 月 27 日滿開。附 8 個城市開花表、11 個賞櫻名所的門票與夜櫻，以及賞櫻一日遊。",
  "/zh-tw/guides/attractions/kumano-kodo-tour":
    "熊野古道一日遊攻略：大阪出發的導覽巴士一日遊約 10–12 小時 45 分鐘，或用兩天走完中邊路約 38 km。發心門王子到熊野本宮大社約 7 km、2–3 小時，附 5 個行程比較、各段難度與行李寄送方式。",
  "/zh-tw/guides/attractions/umeda-sky-building-tickets":
    "梅田藍天大廈空中庭園門票：成人 ¥2,000、9:30–22:30 開放，沒有入場時段。大阪周遊卡只在 15:00 前免費，並附各季大阪日落時間。",
  "/zh-tw/guides/attractions/shibuya-sky-tickets":
    "位於澀谷十字路口上方的露天觀景台。官方票價、為什麼日落時段最先售罄，以及海外信用卡無法在官網付款時怎麼購票。",
  "/zh-tw/guides/attractions/japan-attraction-ticket-prices":
    "日本景點門票價格總表：東京鐵塔 ¥1,500、澀谷 SKY ¥2,700、teamLab ¥3,400 起、USJ ¥8,400–¥11,900、東京迪士尼 ¥8,900–¥12,400，以及東京、大阪、京都與其他地區共 73 處的官方票價、兒童票、現場購票與預約規則。",
  "/zh-tw/guides/attractions/tokyo-observation-decks":
    "澀谷 SKY、晴空塔、東京鐵塔與免費的東京都廳並排比較：成人線上 ¥2,700–¥3,400、¥1,800 起、¥1,500 與免費，附 12 月日落時間與最晚入場時間。",
  "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour":
    "東京觀光巴士 2026：SKY HOP BUS 敞篷雙層巴士 1 日券 ¥4,800、2 日券 ¥7,000，3 條路線 19 個站，從東京車站丸之內出發；哈多巴士（Hato Bus）英語導覽半日遊 ¥6,300、含午餐一日遊 ¥13,000～¥15,000，附冬季出團日。",
  "/zh-tw/guides/attractions/teamlab-planets-tickets":
    "豐洲的 Planets：官方票價、每 30 分鐘劃分的入場時段、參觀需要赤腳涉水的區域時，該穿什麼，以及和無界的完整比較。",
  "/zh-tw/guides/attractions/teamlab-borderless-tickets":
    "麻布台之丘的無界：浮動定價怎麼算、指定時段與 Flexible Pass 的差別、營業時間與休館日。",
  "/zh-tw/guides/attractions/tokyo-skytree-tickets":
    "晴空塔門票怎麼買：350 公尺天望甲板與 450 公尺天望迴廊的票價比較、線上購票省下現場服務費，以及傍晚時段為什麼要先訂。",
  "/zh-tw/guides/attractions/tokyo-disneysea-tickets":
    "東京迪士尼海洋門票 2026：成人一日護照依日期 ¥8,900–¥12,400（12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900 最便宜），青少年 ¥7,400–¥10,200、兒童 ¥5,300–¥5,900。2 個月前日本時間 14:00 開賣、入口不售票；夢幻泉鄉不需另外買票，地心探險之旅 2027 年 1 月 8 日至 3 月 8 日暫停開放。",
  "/zh-tw/guides/attractions/tokyo-disney-tickets":
    "成人一日護照 ¥8,900–¥12,400、兒童（4–11 歲）¥5,300 起，沒有敬老票。星光票（After 3／After 5 護照）怎麼買、DPA 入園後另購，以及官網不接受海外信用卡時的購票方式。",
  "/zh-tw/guides/attractions/tokyo-disney-hotels":
    "東京迪士尼飯店 2026：官網列出 25 間（迪士尼飯店 6、公認飯店 6、好夥伴飯店 4、好鄰居飯店 9），只有迪士尼飯店享有歡樂入園。最近的 16 間逐一比較前往園區方式、羽田與成田利木津巴士停靠站，以及 4 個月前日本時間 11:00 開放訂房與訂金 ¥30,000。",
  "/zh-tw/guides/attractions/usj-tickets-express-pass":
    "現在都必須在線上購票，超級任天堂世界需要指定時間入園。Studio Pass 的分級、快速通關 4／7／8 怎麼挑。",
  "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo":
    "四種行程比較：只遊覽富士山周邊，或把箱根也排進行程、Subaru Line 五合目是什麼，以及一天要多久。",
  "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo":
    "河口湖一日遊（東京出發）：Busta新宿高速巴士 ¥2,200、約 1 小時 45 分，特急富士回遊 ¥4,200、1 小時 53 分，以及東京站、澀谷與羽田的巴士。附平日依時間排的一天行程、忠靈塔、大石公園、富士山全景纜車、遊湖船與忍野八海的票價，周遊巴士一日券 ¥1,500 是否划算，以及冬季日落時間與纜車停駛日。",
  "/zh-tw/guides/attractions/hakone-free-pass":
    "新宿出發 2 日券 ¥7,100，包含小田急線來回與箱根內 8 種交通工具。一天繞完一圈就划算，浪漫特快另計。",
  "/zh-tw/guides/attractions/hakone-ryokan-private-onsen":
    "箱根私人湯屋溫泉旅館 15 間，依強羅、箱根湯本、仙石原、蘆之湖比較。9 間所有客房附露天風呂，2 人附晚餐與早餐 ¥45,780～¥137,500，也整理包場溫泉。",
  "/zh-tw/guides/attractions/sagano-romantic-train-tickets":
    "京都嵐山的嵯峨野小火車：乘車日 1 個月前的日本時間 00:00 開放線上購票，單程 ¥880。2026 年 11、12 月運行日、冬季停駛與 2027 年新列車。",
  "/zh-tw/guides/attractions/things-to-do-tokyo":
    "真正容易售罄的景點門票只有四、五種。這份短名單說明哪些要提前多久購票，哪些可以等到當天早上再決定。",
  "/zh-tw/guides/attractions/tokyo-go-kart":
    "東京卡丁車價格：Street Kart 官方 12 月價目表每人 ¥5,000–¥25,000，澀谷、秋葉原、東京灣等路線比較，另附大阪與沖繩。需國際駕照，台灣旅客帶駕照＋日文譯本＋護照。",
  "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo":
    "東京武士體驗：淺草武士忍者博物館基本門票約 60 分鐘 ¥3,000（3 歲起），親子忍者體驗 ¥5,700，武士刀課程 ¥9,000 起、3 小時套裝 ¥14,000（10 歲起）；千駄谷 SAMURAI've 殺陣課程成人 ¥11,000。比較 7 種體驗的價格、時間、年齡與預訂時機。",
  "/zh-tw/guides/attractions/tokyo-sushi-making-class":
    "東京壽司製作體驗：Klook 上築地、淺草、新橋、東京鐵塔附近等 7 堂課程，1–3 小時、多數有英語人員，築地課程歡迎兒童；築地玉壽司官方價格每人 ¥11,000–¥27,500（含稅）。比較地區、時間與取消條款。",
  "/zh-tw/guides/attractions/tea-ceremony-japan":
    "東京茶道體驗：淺草、銀座、新宿、原宿 45–90 分鐘每人 ¥3,500–¥5,720，和服茶道在 Chazen ¥8,000（約 2 小時）。比較 10 個地點的時間、價格、和服與英語導覽，京都祇園也附在文中。",
  "/zh-tw/guides/attractions/kyoto-tea-ceremony":
    "京都茶道體驗：京都市區併桌 45–90 分鐘每人 ¥3,300–¥7,000（金閣寺、二年坂、祇園），包場 ¥7,700 起，和服茶道在 Maikoya 約 ¥7,000。比較 9 間茶室的時間、價格、和服與英文，另附宇治對鳳庵 ¥1,500。",
  "/zh-tw/guides/transport/tokyo-airport-transfer":
    "從成田與羽田機場前往市區的各種交通方式，比較價格、所需時間與便利性，附上 2026 年車資，以及根據飯店位置提供的建議。",
  "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo":
    "小樽一日遊從札幌出發：JR 快速 Airport 約 35 分鐘、單程 ¥800，不必預約。半天逛運河、堺町通與吃壽司，余市 Nikka 蒸餾所需預約，雪燈之路 2027 年 2 月 6 日至 13 日。",
  "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
    "旭山動物園一日遊攻略：門票成人 ¥1,000、國中生以下免費，冬季 10:30–15:30 開放（2026 年 11 月 11 日至 12 月 29 日、2027 年 1 月 2 日至 4 月 7 日，2 月 5–7 日夜間開放至 20:30）。札幌搭 JR 到旭川約 1 小時 30 分再轉巴士約 40 分鐘的交通方式，以及札幌出發、搭配美瑛青池的巴士行程。",
  "/zh-tw/guides/attractions/hokkaido-winter-tours":
    "札幌出發的 6 種冬季一日遊比較：旭山動物園企鵝散步（12 月下旬至 3 月中旬）與美瑛青池點燈、小樽、余市、滑雪與支笏湖冰濤祭，附跟團與搭 JR 比較及 2027 年冬季活動日期。",
  "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary":
    "札幌雪祭行程攻略（2027 年 2/4–11）：3 天排好大通、電視塔與薄野冰雕，第 2 天去小樽雪燈之路（2/6–13），第 3 天 Tsudome 或滑雪。附交通、住宿區域與預訂時間。",
  "/zh-tw/guides/attractions/sapporo-ski-day-trip":
    "札幌滑雪一日遊攻略：札幌手稻距市中心開車約 40 分鐘（2026 年 11 月 22 日開放），喜樂樂（Kiroro）與留壽都 11 月 28 日開放。手稻 1 日纜車票售票櫃檯 ¥9,800／線上購票 ¥8,800，附夜間滑雪、雪季日期與札幌出發行程比較。",
  "/zh-tw/guides/transport/new-chitose-airport-to-sapporo":
    "新千歲機場到札幌：JR 快速 Airport 37 分鐘 ¥1,230、末班車 23:21，機場巴士約 70 分鐘 ¥1,500、停靠薄野與大通。12 月 11 日起的巴士新路線、千歲計程車的冬季與夜間加成，以及 JR Pass 與北海道鐵路周遊券是否划算。",
  "/zh-tw/guides/transport/osaka-airport-transfer":
    "關西機場到大阪市區：到難波搭南海 Rapi:t 最快 34 分鐘 ¥1,410，到梅田搭 JR 關西機場快速 ¥1,210 或 HARUKA ¥1,900，利木津巴士到難波 ¥1,400。伊丹機場巴士 ¥650、兩機場間巴士 ¥2,200，以及深夜抵達時的末班巴士與包車。",
  "/zh-tw/guides/transport/haruka-vs-nankai-rapit":
    "HARUKA 與南海 Rapi:t 比較：去京都搭 HARUKA（¥2,700，約 75 分鐘），去難波搭 Rapi:t（¥1,410，最快 34 分鐘）；天王寺 ¥1,600，大阪與新大阪 ¥1,900。JR Pass 只能搭 HARUKA，HARUKA 單程票須在出發前購買。",
  "/zh-tw/guides/transport/skyliner-vs-nex":
    "Skyliner vs 成田特快（N'EX）比較：到上野搭京成 Skyliner（¥2,580，41 分鐘，線上 ¥2,310），到東京車站、新宿、澀谷、橫濱搭 N'EX（東京 ¥3,140、53 分鐘，新宿 ¥3,330）。JR Pass 只能搭 N'EX，來回 ¥4,500 與 ¥5,200 比較。",
  "/zh-tw/guides/transport/tokyo-transportation":
    "東京交通攻略：用 Suica 交通卡每天搭 4 次約 ¥620～¥840，JR ¥155 起、東京Metro ¥178 起。72 小時東京地鐵券每天 ¥667 但不能搭 JR，都營巴士 ¥210，計程車 ¥500 起。",
  "/zh-tw/guides/transport/sapporo-to-niseko-transfer":
    "札幌到二世谷：滑雪巴士從札幌站 ¥6,000、3 小時 6 分到 Hirafu 各飯店站，可載雪具；中央巴士高速二世谷號到俱知安 ¥2,320、免預約。JR 經小樽轉車、新千歲機場直達巴士與包車比較。",
  "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen":
    "東京到大阪新幹線：希望號最快 2 小時 21 分，指定席車站 ¥14,720、smartEX ¥14,520，自由席 ¥13,870。JR Pass 搭希望號另付 ¥4,960，smartEX、Klook 與車站購票比較，以及 2027 年漲價。",
  "/zh-tw/guides/transport/tokyo-to-osaka-night-bus":
    "東京到大阪夜行巴士：約 8–10 小時，12 月每晚最便宜座位 ¥3,000–¥8,900，JR 青春 Eco Dream 號 ¥3,300–¥12,500，新幹線自由席則是 ¥13,870。Busta 新宿與東京車站上車、行李規定，以及 6:00–7:30 抵達大阪後可以寄放行李與吃早餐的地方。",
  "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen":
    "東京到名古屋新幹線：希望號最快 1 小時 33 分直達，smartEX 指定席 ¥11,100。JR Pass 可搭直達的光號（1 小時 41 分起），以及從名古屋前往吉卜力公園、樂高樂園、白川鄉與伊勢的交通。",
  "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen":
    "京都到東京新幹線：希望號約 2 小時 12 分、每小時 8–12 班，smartEX 指定席 ¥13,970、自由席 ¥13,320，車站購票 ¥14,170。JR Pass 搭希望號另付 ¥4,960，京都車站 11、12 號月台，以及在東京、品川、新橫濱哪一站下車。",
  "/zh-tw/guides/transport/tokyo-to-kyoto":
    "東京到京都新幹線：希望號約 2 小時 15 分、smartEX 指定席 ¥13,970，夜行巴士 ¥2,500 起。JR Pass 只走一趟來回不划算，看富士山坐右側 E 座，以及抵達京都前該預訂什麼。",
  "/zh-tw/guides/transport/kyoto-transportation":
    "京都交通攻略：市公車均一票價 ¥230、地鐵 ¥220–¥360，地鐵巴士一日券 ¥1,100 搭到第 5 趟起划算。從京都車站到伏見稻荷搭 JR 5 分鐘，清水寺週末與國定假日搭 EX 巴士 12 分鐘，金閣寺搭地鐵再轉公車；可付現金或 ICOCA。",
  "/zh-tw/guides/transport/osaka-to-kyoto":
    "大阪到京都四種直達電車：阪急 ¥410 約 43 分鐘最便宜，JR 新快速 ¥580 約 29 分鐘，京阪 ¥490 直達祇園四條，新幹線 13–15 分鐘。JR Pass 可搭 JR、不能搭阪急與京阪，以及京都該在哪一站下車。",
  "/zh-tw/guides/transport/osaka-transportation":
    "大阪市區交通：地鐵單次 ¥190–¥390，一日券 Enjoy Eco Card 平日 ¥820、週末 ¥620，搭 4 次以上就划算；只搭 2–3 次就用 ICOCA 或 Suica。附御堂筋線、主要景點怎麼搭與關西機場到市區。",
  "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
    "東京到京都新幹線購票：smartEX 希望號指定席 ¥13,970，Japan Bullet Train 英文購票 ¥16,550 起。乘車日 1 個月前 10:00 開賣，每天 154 班，用 QR 碼通過東京與京都的驗票閘門。",
  "/zh-tw/guides/transport/smartex-guide":
    "smartEX 教學：JR 官方新幹線訂票服務免年費，可用通過 3-D Secure 驗證的海外信用卡註冊。東海道、山陽、九州新幹線乘車 1 個月前日本時間 10:00 開賣，東京到京都希望號指定席 ¥13,970，用 QR Code 或 IC 卡進站，不能與 JR Pass 併用。",
  "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online":
    "新幹線訂票購票教學：乘車 1 個月前日本時間 10:00 開賣，東京到京都希望號指定席 ¥13,970。比較 smartEX 等 4 個 JR 網站（不收手續費）與 Japan Bullet Train（每人每趟 ¥1,830–¥3,430），自由席 ¥13,320，三邊合計 161–250 公分的行李須預約特大行李放置處附設座位。",
  "/zh-tw/guides/transport/osaka-metro-pass":
    "大阪地鐵一日券：Enjoy Eco Card 平日 ¥820、週末 ¥620、兒童 ¥310，平日搭第 4 次 ¥240 區間起就划算。26 小時券與 48 小時券已停售，兩天改用 ¥1,200 的 Yoh-okoshi 30h Pass，以及與大阪周遊卡的比較。",
  "/zh-tw/guides/attractions/tokyo-subway-ticket":
    "東京地鐵券（Tokyo Subway Ticket）：24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000，2026 年 3 月 14 日起適用。72 小時券每天搭 3–4 次就划算，可搭東京地下鐵與都營地下鐵全線但不含 JR，以及成田、羽田、Bic Camera 的購買地點。",
  "/zh-tw/guides/transport/tokyo-wide-pass":
    "JR東京廣域周遊券連續 3 天成人 ¥16,000、兒童 ¥8,000。河口湖 ¥8,400 加輕井澤 ¥11,860 來回共 ¥20,260，兩趟一日遊就划算。可搭新幹線、富士回遊與往日光的直通特急，不能搭東海道新幹線與地鐵。",
  "/zh-tw/guides/transport/jr-east-pass":
    "JR東日本鐵路周遊券連續 5 天 ¥35,000、10 天 ¥50,000。東北地區與長野、新潟地區周遊券已於 2026 年 3 月 13 日停售，合併為一張。可搭東北、上越新幹線與到上越妙高的北陸新幹線，不含金澤與東海道新幹線。",
  "/zh-tw/guides/transport/kansai-wide-area-pass":
    "JR 關西廣域鐵路周遊券：連續 5 天成人 ¥12,000、兒童 ¥6,000，可搭新大阪–岡山的山陽新幹線指定席與 HARUKA、KONOTORI、KUROSHIO，到城崎溫泉、天橋立、白濱、高松。來回城崎溫泉單獨購票 ¥12,280，5 天環狀行程 ¥25,860。",
  "/zh-tw/guides/transport/kansai-hokuriku-area-pass":
    "JR 關西&北陸地區鐵路周遊券連續 7 天成人 ¥19,000、兒童 ¥9,500。可搭雷鳥號與敦賀–上越妙高的北陸新幹線指定席，從關西機場、大阪、京都到福井、金澤、富山。關西機場 → 京都 → 金澤 → 富山 → 大阪單獨購票 ¥21,090；不去富山的來回用單程票 ¥18,400 比較便宜。",
  "/zh-tw/guides/transport/hokuriku-arch-pass":
    "北陸拱型鐵路周遊券連續 7 天成人 ¥35,000、兒童 ¥17,500。可搭東京–敦賀的北陸新幹線、雷鳥號、HARUKA 與成田特快，不含東海道新幹線。東京 → 金澤 → 京都 → 大阪單獨購票 ¥21,480，加上長程來回才划算。",
  "/zh-tw/guides/transport/kintetsu-rail-pass":
    "近鐵電車周遊券 1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700，特急券另購，JR Pass 不能搭近鐵。大阪–奈良來回 ¥1,360 不划算，同一天走大阪、奈良、京都（¥2,580）可省 ¥680。",
  "/zh-tw/guides/transport/jr-kyushu-rail-pass":
    "JR九州鐵路周遊券北部九州版 3 天 ¥15,000、全九州版 3 天 ¥22,000、南部九州版 ¥12,000，2026 年 10 月 1 日後價格不變。從博多來回長崎與由布院單獨購票 ¥25,240，兩趟長程就划算。",
  "/zh-tw/guides/transport/yufuin-no-mori-train":
    "由布院之森全車指定席，博多 9:17、10:11、14:38 發車，到由布院約 2 小時 10～20 分。持 JR Pass 或北部九州、全九州版周遊券可在九州的車站免費訂位；沒有周遊券單程 ¥6,130。",
  "/zh-tw/guides/transport/sunq-pass":
    "SUNQ PASS 九州巴士周遊券數位票全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500，紙本票貴 ¥1,500–¥2,000。約 2,400 條高速巴士、路線巴士與部分渡輪路線，數位 3 天券可在 5 天內任選 3 天使用；不能搭 JR 列車。",
  "/zh-tw/guides/transport/sapporo-furano-area-pass":
    "JR 札幌-富良野區域鐵路周遊券入境前購買連續 4 天成人 ¥11,000、兒童 ¥5,500（車站購買 ¥12,000），全年販售。可搭新千歲機場、札幌、小樽、旭川、美瑛、富良野之間的 JR 北海道列車，不含 TOMAMU。經由旭川的札幌–富良野來回一般票價 ¥13,520，冬天也比較划算。",
  "/zh-tw/guides/transport/sapporo-to-furano":
    "札幌到富良野 交通 2026-27：JR 經瀧川約 2 小時（約 ¥4,760）、經旭川約 2 小時 45 分（¥6,760）；中央巴士高速富良野號 3 小時 ¥2,700，冬天每天 6 班，不必預約。冬天薰衣草特急停駛，另比較新千歲機場出發的 Resort Liner（¥6,000）、滑雪巴士與一日遊。",
  "/zh-tw/guides/transport/shirakawa-go-bus":
    "白川鄉巴士 預約 2026：金澤出發 ¥2,900、75～85 分鐘、每天 11 班，全部預約制；高山出發 ¥2,900、約 50 分鐘，部分班次免預約。JR Pass 不能搭；點燈活動日（2027 年 1 月 11、17、24、31 日）末班車早於點燈結束，回程請搭點燈巴士。",
  "/zh-tw/guides/transport/tokyo-to-hakuba":
    "東京到白馬 交通 2026-27：北陸新幹線到長野站＋Alpico 巴士 ¥11,750，最快 2 小時 50 分（巴士冬季採預約制）；新宿直達巴士 5 小時 13 分 ¥6,400 起，夜間巴士不能託運滑雪板；羽田、成田出發的 Nagano Snow Shuttle ¥12,900～¥13,400（未稅）。",
  "/zh-tw/guides/transport/hokkaido-rail-pass":
    "JR 北海道鐵路周遊券：預購連續 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000，車站購買貴 ¥1,000。可搭特急與快速 Airport，不含北海道新幹線與札幌地下鐵。札幌–函館來回 ¥19,540；只去小樽、富良野、美瑛、旭川時，4 日 ¥11,000 的札幌–富良野區域周遊券更划算。",
  "/zh-tw/guides/transport/ic-cards-japan":
    "日本交通卡：西瓜卡 Suica、PASMO、ICOCA、TOICA 都能在全國的電車、地下鐵與巴士使用。iPhone 用錢包 App（免押金），成田與羽田買 Welcome Suica 或 TOURIST PASMO（¥1,000～¥10,000、28 天、不退款），關西機場買 ICOCA（¥2,000 含 ¥500 押金）。押金退卡扣 ¥220 手續費。",
  "/zh-tw/guides/esim/best-esim-japan":
    "Klook 日本 eSIM，加上 Airalo、Holafly、eSIM Go、Sakura Mobile 的價格與網路比較。每天查核價格。",
  "/zh-tw/guides/esim/sakura-mobile-review":
    "Sakura Mobile 評價：旅遊 eSIM ¥1,375 起，7 天 ¥4,620（每天 3 GB）或吃到飽 ¥5,775，SIM 卡 ¥3,850 起，可在成田、羽田、關西、福岡機場櫃檯領取。附日本門號的月租方案每月 ¥3,278 起，Trustpilot 4.8 分。",
  "/zh-tw/guides/esim/airalo-japan-review":
    "Airalo 日本 eSIM（Moshi Moshi）評價：使用 SoftBank 5G 網路，KDDI、Rakuten 為其他可用網路，僅提供數據服務。方案費用與 Simbye、Japan Wireless、Klook eSIM 比較，以及出發前的設定方式。",
  "/zh-tw/guides/esim/how-to-set-up-esim-japan":
    "日本 eSIM 設定教學：出發前線上購買，在家連上 Wi-Fi 掃描 QR Code 安裝（約 2 分鐘），抵達後開啟號碼與數據漫遊（約 30 秒）。另列 iPhone 與 Android 的 5 個步驟、機場與電器行購買比較，以及有訊號卻無法上網、APN 與電信業者鎖定的解決方式。",
  "/zh-tw/guides/money/japan-ski-travel-insurance":
    "日本滑雪旅遊保險推薦：SafetyWing Essential 4 週 US$62.72（10～39 歲），壓雪道內的滑雪與單板為基本保障，但不含雪道外與搜索救援；二世谷野雪區救援最低 ¥100,000 由本人負擔。另比較 World Nomads、Heymondo 與北海道親子滑雪的兒童條件。",
  "/zh-tw/guides/money/best-travel-insurance-japan":
    "日本旅遊保險推薦：觀光入境不強制投保，但旅客不在日本公共健康保險內。SafetyWing Essential 7 天 US$15.68、14 天 US$31.36（10～39 歲），海外醫療 US$250,000、沒有自負額；另比較 Heymondo、World Nomads 與 JNTO 公布的 ¥7.5 million／¥10 million 醫療費案例。",
  "/zh-tw/guides/money/japan-travel-insurance":
    "日本旅遊旅平險需要保嗎：以觀光身分入境不強制投保，但 JNTO 強烈建議投保；沒有保險須自付全額醫療費用，JNTO 案例為 ¥7.5 million 與 ¥10 million。另列初診費約 ¥2,910、SafetyWing Essential 2 週 US$31.36（10～39 歲），以及抵達日本後能否投保。",
  "/zh-tw/guides/money/japan-travel-budget":
    "日本自由行預算一天多少：含住宿每人每天省錢型約 ¥11,850 以內、標準型 ¥14,030–¥20,540、舒適型約 ¥30,110 起；7 晚標準型約 ¥98,200–¥143,800。另列東京、京都、大阪、札幌的住宿稅與一日券，以及 JR Pass 7 日券 ¥50,000 何時划算。",
  "/zh-tw/guides/money/currency-exchange-japan":
    "在日本換日幣哪裡划算：2026年12月9日 $1 在成田機場 GPA 換 ¥156.49、東京 World Currency Shop 換 ¥156.98，中間匯率 ¥161.3（低 3.0%／2.7%）。用 Wise 卡在 7-Eleven 或日本郵政銀行 ATM 領日幣，只付卡片手續費與每次最多 ¥220；另列機場 24 小時換匯與 ATM 限額。",
  "/zh-tw/guides/money/wise-vs-revolut-japan":
    "Wise vs Revolut 日本旅遊比較：刷卡與週末消費選 Wise（中間匯率、換匯手續費 0.24% 起，未列出週末加收費用）；常領現金選 Revolut（超過免費額度收 2%，英國 Wise 卡為 2.69%）。ATM 每月免費額度 Wise 250 GBP、Revolut Standard £200 或 5 次，日本帳戶皆為 ¥25,000；另列 7-Eleven ATM 與 Apple Pay。",
  "/zh-tw/guides/money/wise-card-japan":
    "Wise 卡在日本好用嗎：7-Eleven（Seven 銀行）ATM 每次最多提領 ¥100,000，日本郵政銀行 ATM ¥50,000（另收每次 ¥220）。每月 250 GBP、EUR 或 USD（澳洲 400 AUD）以內免費，之後收 2.69%；刷卡以中間匯率換匯約 0.4%，日幣餘額付款免費。實體 Suica 只能用現金儲值。",
  "/zh-tw/guides/money/contactless-payment-japan":
    "日本信用卡感應支付：超商與大型連鎖店可用感應式 Visa、Mastercard、JCB、Amex；2026 年 3 月 25 日起，關東 11 家鐵路 729 個車站（含東京地下鐵全線與都營）的驗票閘門可直接感應信用卡，JR 東日本不行。東京地下鐵售票機不能用信用卡買一般車票；寺廟、路邊攤與公車仍需日圓或交通 IC 卡。",
  "/zh-tw/guides/money/atms-in-japan":
    "日本 ATM 提款：海外卡可在 Seven 銀行（7-Eleven）、日本郵政銀行（郵局）、AEON 銀行、Lawson 銀行與 E-net（全家）的 ATM 提領。每次上限 Seven 銀行 ¥100,000，日本郵政銀行、AEON 銀行與 Lawson 銀行 ¥50,000；手續費日本郵政銀行 ¥220，AEON 銀行 2026 年 12 月 16 日起 ¥880，Seven 銀行、Lawson 銀行與 E-net 未公布金額，確認前顯示在畫面上。",
  "/zh-tw/guides/money/best-travel-card-japan":
    "日本旅遊信用卡推薦：多數旅客選 Wise，以中間匯率換匯，ATM 每月免費提領澳洲 400 AUD、英國 250 GBP、美國 250 USD；英國選 Starling（海外刷卡與提領不收自家手續費），美國再加一張免國外交易服務費的信用卡。另列日本 ATM 手續費（日本郵政銀行每次 ¥220）與以日圓結帳的理由。",
  "/zh-tw/guides/money/how-much-yen-to-bring-japan":
    "去日本要換多少日幣：中等預算每天現金 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 週 ¥42,000～¥70,000，抵達時另備 ¥10,000～¥20,000；其餘在 7-Eleven ATM 提領（每次 ¥100,000）。另列只收現金的地方與 ATM 手續費（日本郵政銀行每次 ¥220）。",
  "/zh-tw/guides/esim/best-pocket-wifi-japan":
    "日本 WiFi 分享器租借，行動數據吃到飽每天 ¥830～¥1,980（含稅）。Sakura Mobile 7 天 ¥8,558、Japan Wireless ¥9,960、Ninja WiFi 每天 ¥1,980，成田、羽田、關西機場櫃檯取機，郵筒歸還。",
  "/zh-tw/guides/esim/japan-airport-sim-cards":
    "成田機場 SIM 卡在三座航廈的出境審查前都買得到，櫃檯多數 07:00–21:00，GPA 自動販賣機各航廈都有；羽田第1、第2航廈販賣機 05:00–24:00，第3航廈有 24 小時 eSIM 販賣機。AnyFone JAPAN 機場價目 ¥3,300 起，出發前買 eSIM 更便宜。",
};

/** The pair rows for this hub's own routes, keyed by route for title lookup. */
const pageByRoute = new Map(TRANSLATED_PAGES.map((p) => [p.zhTw, p]));

const hubRoutes = groups.flatMap((g) => g.routes);

const faqItems: FaqItem[] = [
  {
    q: "日本哪些景點門票一定要提前購買？",
    a: "不提供現場售票的有四個：吉卜力美術館（只接受預約，每月 10 日 10:00 開賣次月門票）、吉卜力公園（2 個月前的 10 日 14:00 開賣）、東京迪士尼（每天 14:00 開賣 2 個月後的同一天）與日本環球影城（約 2 個月前開賣，售票亭 2025 年 5 月 6 日起停售）。teamLab 無界與澀谷SKY 是指定時段、可能售罄，也建議提前購票。以上皆為日本時間，2026 年 11 月 16 日於各官網查核。",
  },
  {
    q: "teamLab 和澀谷SKY 要提前多久訂？",
    a: "想預訂特定時段的話，就要在開賣時立即訂票。teamLab 無界在入場日 2 個月前的月初（1 日前後）開賣，官方 FAQ 提醒可能售罄；澀谷SKY 在入場日剛好 2 週前的日本時間 0:00 開賣。2026 年 11 月 16 日於 teamlab.art 與 shibuya-scramble-square.com 查核。",
  },
  {
    q: "日本景點門票可以當天購買嗎？",
    a: "部分可以。澀谷SKY 有售票櫃台，華納兄弟東京影城只要門票尚未售罄，也可以在現場售票處購買；東京迪士尼與日本環球影城的當日票只在網路上、有餘票時才買得到；吉卜力美術館與吉卜力公園當天不賣票。2026 年 11 月 16 日查核。",
  },
  {
    q: "東京景點的套票划算嗎？",
    a: "只有套票包含的景點都是你原本就打算去的，才比較划算。先參考門票價格總表，加總各景點的官方單張票價再比較；澀谷SKY、teamLab 這類指定時段的場館，購買前先確認套票可以選擇哪些入場時段——會售罄的是特定入場時段，而不是門票本身。",
  },
  {
    q: "為什麼我的海外信用卡無法在日本官方售票網站付款？",
    a: "好幾個日本景點的付款系統無法正常處理海外發行的信用卡——澀谷SKY 自 2024 年 7 月起就是如此，東京迪士尼的付款系統也經常拒絕海外信用卡。因此，從海外購票時，透過售票平台往往比較順利：這些平台的結帳流程較容易操作，也支援海外信用卡付款，但不代表票價比較便宜。",
  },
];

const trail: Crumb[] = [{ label: "日本景點門票" }];

/**
 * "Updated" labels for the cards, in Chinese. The English hubs use
 * `articleDates`, which formats in en-US; here the ISO date comes straight out of
 * `pageUpdated` and `zhMonthLabel` does the formatting, so both editions read the
 * same git history and only the wording differs.
 */
export const getStaticProps = () => ({
  props: {
    dates: Object.fromEntries(hubRoutes.map((route) => [route, zhMonthLabel(pageUpdated(route).iso)])),
  },
});

export default function ZhAttractionsHubPage({ dates }: { dates: Record<string, string> }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: itemListJsonLd({
              route: ROUTE,
              name: "日本景點門票攻略 — Japan Travel Kit 繁體中文版",
              description: DESC,
              inLanguage: JSONLD_LANG["zh-tw"],
              items: hubRoutes.map((route) => ({
                href: route,
                title: pageByRoute.get(route)?.zhTitle ?? route,
              })),
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>繁體中文版</p>
          <h1 className={styles.heroTitle}>
            日本景點門票 2026： <br />東京・大阪・京都哪些要提前預約與票價
          </h1>
          <p className={styles.heroSubtitle}>
            依照「需要提前多久買票」整理的日本景點門票資訊：開賣日、當天能不能買、官方票價與查核日期。
          </p>
          <div className={styles.heroBadges}>
            {["官方票價", "附查核日期", `${editionGuideCount("zh-tw")} 篇繁體中文攻略`].map((t) => (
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
          <h2 className={styles.sectionTitle}>東京、大阪、京都的景點門票，該先看哪幾篇？</h2>
          <p className={styles.bodyText}>
            <strong>先看下面 5 篇：東京迪士尼與日本環球影城約 2 個月前開賣、門口不賣票，澀谷SKY 在入場日 2 週前開賣</strong>
            （{CHECKED} 於各官網查核）；京都多數知名寺院則可以直接前往。
          </p>
          <ul style={{ margin: "0.5rem 0 1rem 1.25rem", lineHeight: 1.9 }}>
            {popularLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} style={inline}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            日本最熱門的景點中，有四個<strong>不提供現場售票</strong>，出發前就要買好：<strong>吉卜力美術館</strong>每月 10 日
            10:00 開賣次月門票、<strong>吉卜力公園</strong>在 2 個月前的 10 日 14:00 開賣、<strong>東京迪士尼</strong>每天 14:00
            開賣 2 個月後的同一天，<strong>日本環球影城</strong>約 2 個月前開賣，2025 年 5 月 6 日起門口不再售票。
            <strong>teamLab 無界</strong>在 2 個月前的月初、<strong>澀谷SKY</strong>在 2 週前的 0:00 開賣——如果想預訂特定時段，就要在開賣時立即購票（皆為日本時間，{CHECKED} 於各官網查核）。
          </p>
          <p className={styles.bodyText}>
            <strong>日本景點門票價格（2026）</strong>：澀谷SKY 網路購票 ¥2,700（15:00 前入場）／¥3,400（15:00
            起），<Link href="/zh-tw/guides/attractions/teamlab-planets-tickets">teamLab Planets 門票</Link> ¥3,800 起，teamLab 無界 ¥3,400 起（兩館怎麼選見<Link href="/zh-tw/guides/attractions/teamlab-tokyo-tickets">東京 teamLab 門票</Link>比較），東京迪士尼一日護照 ¥8,900 起；日本環球影城的票價依日期浮動，結帳時才會顯示當天的價格。
            <strong>必須提前在網路上購票的</strong>是兩間 teamLab（指定時段）、東京迪士尼（現場不賣票）與日本環球影城（當天現場不售票），澀谷SKY 只有日落時段需要提前購票。票價資料取自各官方網站：澀谷SKY 與 teamLab Planets 於 2026 年 11 月 6 日、東京迪士尼於 10 月 28 日、teamLab
            無界於 10 月 9 日查核。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>提前預約</span>
          <h2 className={styles.sectionTitle}>日本哪些景點門票一定要提前購買？</h2>
          <p className={styles.bodyText}>
            吉卜力美術館、吉卜力公園、東京迪士尼與日本環球影城：這四個景點都不提供現場售票。下表整理了各景點的門票開賣時間，以及當天是否還能購票。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>景點</th>
                    <th>城市</th>
                    <th>何時開賣</th>
                    <th>當天能買嗎？</th>
                    <th>攻略</th>
                    <th>官方來源</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ minWidth: "130px" }}>必須提前預約</td>
                    <td style={{ fontSize: "0.82rem" }}>東京、名古屋、大阪</td>
                    <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>吉卜力美術館、吉卜力公園、東京迪士尼、日本環球影城</td>
                    <td style={{ fontSize: "0.82rem", minWidth: "160px" }}>現場不售票——出發前就要買好</td>
                    <td style={{ fontSize: "0.82rem" }}>
                      <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={inline}>門票價格總表</Link>
                    </td>
                    <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>見下列各行</td>
                  </tr>
                  {windowRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.name}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "100px" }}>{row.city}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>{row.opens}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>{row.onTheDay}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "130px" }}>
                        <Link href={row.href} hrefLang={row.href.startsWith("/zh-tw") ? undefined : "en"} style={inline}>{row.guide}</Link>
                      </td>
                      <td style={{ fontSize: "0.82rem", minWidth: "120px" }}>
                        <a href={row.source} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>
                          {new URL(row.source).hostname.replace(/^www\./, "")}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最後查核：{CHECKED}。官方頁面：ghibli-museum.jp/en/tickets/ · ghibli-park.jp/en/ticket/ ·
            tokyodisneyresort.jp/en/ticket/index.html 與 faq-en.tokyodisneyresort.jp · usj.co.jp/company/company_e/news/2025/0421/ 與 /0425/ ·
            teamlab.art/faq/tokyo/ · shibuya-scramble-square.com/sky/ticket/ · wbstudiotour.jp/en/tickets/。特別活動可能另訂開賣日。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>先看這個</span>
          <h2 className={styles.sectionTitle}>日本景點門票：不只是價格的問題</h2>
          <p className={styles.bodyText}>
            日本幾個最熱門的景點不提供現場售票。teamLab、東京迪士尼、日本環球影城與澀谷SKY 的日落時段，
            全都在網路上販售指定日期與時段的門票，熱門時段往往數週前就會售罄——迪士尼的情況更極端，完全不提供現場售票。
          </p>
          <p className={styles.bodyText}>
            有兩件事特別容易讓旅客踩雷：日本景點的官方售票網站，有時無法使用海外發行的信用卡付款，而搜尋結果中排名較前面的轉售網站，
            買到的票常常無法用來入場。這些攻略寫的是官方票價、海外旅客可用的購票管道，以及該什麼時候購票。
          </p>
          <p className={styles.bodyText}>
            日本也有許多景點不需要提前購票。京都多數知名寺院可直接入內參觀，奈良公園免費，
            和服體驗或料理課程，提前一週預訂都還來得及。這些攻略的重點是：把規劃行程的時間和精力，花在真正會影響行程的事情上。
          </p>
          <p className={styles.bodyText}>
            冬天的北海道也是這樣：
            <Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours">札幌雪祭 2027</Link>
            （2027 年 2 月 4–11 日）三個會場都免費、不用門票，真正要先訂的是住宿和一日遊；想把雪祭放進一整週，
            <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary">北海道7天行程</Link>
            以札幌 4 晚、富良野 2 晚走完札幌、小樽、旭川、美瑛與富良野。不去北海道也能賞雪：
            <Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour">地獄谷野猿公苑</Link>
            從東京搭新幹線到長野最快 79 分鐘，再轉車並步行約 35 分鐘，就能看到泡溫泉的雪猴，12 月至 4 月持網路票者優先入園。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
            本站目前已查核 {attractionPrices.length} 項日本景點、主題樂園、通票與一日遊景點的官方門票價格，
            最近一次查核是 {zhDateLabel(latestChecked())}（英文版記為 {checkedLabel(latestChecked())}）。
            完整的總表目前只有英文版：{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票價格總表→
            </Link>
          </p>
        </section>

        {groups.map((group) => (
          <section key={group.key} id={group.key} className={styles.bodySection}>
            <span className={styles.sectionLabel}>{group.label}</span>
            <h2 className={styles.sectionTitle}>{group.label}</h2>
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>{group.desc}</p>
            <div className={styles.relatedGrid}>
              {group.routes.map((route) => (
                <Link key={route} href={route} className={styles.relatedCard}>
                  <div className={styles.relatedMeta}>
                    <p className={styles.relatedTitle}>{pageByRoute.get(route)?.zhTitle ?? route}</p>
                    <p className={styles.bodyText} style={{ fontSize: "0.85rem", margin: "0.4rem 0 0.6rem" }}>
                      {BLURBS[route]}
                    </p>
                    <span className={styles.relatedArrow}>更新於 {dates[route]}｜看攻略 →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>其他語言</span>
          <h2 className={styles.sectionTitle}>尚未提供繁體中文的內容</h2>
          <p className={styles.bodyText}>
            繁體中文版目前共有 {editionPageCount("zh-tw")} 頁（含首頁與本頁），仍處於試行階段。京都與大阪的城市攻略、其他的一日遊、
            鐵路周遊券、IC 卡、付款與貨幣，以及完整的門票價格總表，目前只有英文版：{" "}
            <Link href="/guides/attractions" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              Things to Do in Japan（英文）
            </Link>
            {" "}與{" "}
            <Link href="/guides" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              全部攻略（英文）
            </Link>
            。若同一頁面提供兩種語言版本，頁首會出現 English／繁體中文 的切換。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵達當天</span>
          <h2 className={styles.sectionTitle}>出發前要先準備的兩樣東西</h2>
          <p className={styles.bodyText}>
            入境通關後最先會用到的兩樣東西：手機上網，以及市區交通。打開商品頁看目前的方案與價格。
            Klook 網卡和其他 6 家的 7 天／15 天價格與買法，整理在{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={inline}>日本eSIM推薦</Link>。
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
            <KlookLink href={zhKlookEsim.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {zhKlookEsim.label} →
            </KlookLink>
            <KlookLink href={zhTokyoSubwayTicket.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {zhTokyoSubwayTicket.label} →
            </KlookLink>
          </div>
        </section>

        <FaqList items={faqItems} />
      </div>
    </>
  );
}
