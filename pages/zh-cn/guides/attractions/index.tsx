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
import { cnKlookEsim, cnTokyoSubwayTicket } from "../../../../lib/klook-links-zh-cn";
import { attractionPrices, checkedLabel, latestChecked } from "../../../../lib/attraction-prices";
import { pageUpdated } from "../../../../lib/page-dates";
import { itemListJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, TRANSLATED_PAGES, editionGuideCount, editionPageCount, zhDateLabel, zhMonthLabel } from "../../../../lib/i18n";

const ROUTE = "/zh-cn/guides/attractions";
// task-jtk-20261116-R02: same structure as the English hub — "which Japan attraction
// tickets to book in advance, and when" — title, answer, booking-window table and FAQ.
// task-jtk-20261119-C01: "东京・大阪・京都" added to title, description and H1, and the five
// most-read zh-cn guides linked above the fold.
const TITLE = "日本景点门票 2026：东京・大阪・京都哪些要提前预约与票价";
const DESC =
  "日本景点门票（东京・大阪・京都）：吉卜力美术馆每月10日开售，迪士尼与环球影城约2个月前，SHIBUYA SKY 2周前开售。按城市整理开售日与官方票价。";

/** The five zh-cn guides readers open most, linked at the top of the hub. */
const popularLinks = [
  { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", label: "大阪：日本环球影城门票与快速通关" },
  { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", label: "东京：SHIBUYA SKY 门票" },
  { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", label: "东京：东京迪士尼门票" },
  { href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", label: "东京：teamLab 无界门票" },
  { href: "/zh-cn/guides/attractions/things-to-do-tokyo", label: "东京热门景点及门票预订时间" },
];

/** Booking windows read on each official site on this date (same sources as the English hub). */
const CHECKED = "2026-11-16";
const inline = { color: "var(--text)", fontWeight: 600 } as const;

type WindowRow = { name: string; city: string; opens: string; onTheDay: string; href: string; guide: string; source: string };
const windowRows: WindowRow[] = [
  { name: "吉卜力美术馆", city: "东京（三鹰）", opens: "每月 10 日 10:00（日本时间）开售下个月整月", onTheDay: "不能——仅接受提前预约，馆内不售票", href: "/zh-cn/guides/attractions/things-to-do-tokyo", guide: "东京必去景点", source: "https://www.ghibli-museum.jp/en/tickets/" },
  { name: "吉卜力公园", city: "名古屋", opens: "2 个月前的 10 日 14:00（日本时间）", onTheDay: "不能——必须提前预约", href: "/guides/attractions/ghibli-park-tickets", guide: "Ghibli Park tickets（英文）", source: "https://ghibli-park.jp/en/ticket/" },
  { name: "东京迪士尼乐园与东京迪士尼海洋", city: "东京（舞滨）", opens: "每天 14:00（日本时间）开售 2 个月后的同一天", onTheDay: "如有余票，当天只能通过官网或 App 购买；园区不售票（迪士尼酒店住客除外）", href: "/zh-cn/guides/attractions/tokyo-disney-tickets", guide: "东京迪士尼门票", source: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { name: "日本环球影城（Studio Pass、快速通关）", city: "大阪", opens: "入园日约 2 个月前", onTheDay: "只能网上购买，可能售罄——售票亭自 2025 年 5 月 6 日起停售", href: "/zh-cn/guides/attractions/usj-tickets-express-pass", guide: "环球影城快速通关", source: "https://www.usj.co.jp/company/company_e/news/2025/0425/" },
  { name: "teamLab 无界", city: "东京（麻布台之丘）", opens: "入场日期前两个月的月初（1 日前后）", onTheDay: "不建议依赖当天购票——官方常见问题页面提醒，门票可能售罄", href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", guide: "teamLab 无界门票", source: "https://www.teamlab.art/faq/tokyo/" },
  { name: "SHIBUYA SKY", city: "东京（涩谷）", opens: "入场日 2 周前的 0:00（日本时间）", onTheDay: "有——售票柜台与网上都可购买", href: "/zh-cn/guides/attractions/shibuya-sky-tickets", guide: "SHIBUYA SKY 门票", source: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { name: "华纳兄弟东京影城（哈利·波特）", city: "东京（练马区）", opens: "官网提前销售；官方建议预约，日期与时段可能售罄", onTheDay: "有——未售罄时可在现场售票处购买", href: "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets", guide: "东京哈利波特影城门票", source: "https://www.wbstudiotour.jp/en/tickets/" },
];

// The hub is the entry point for the ten-page 简体中文 edition, so it lists exactly
// those ten and nothing else — a hub that links mostly to English pages is not a
// Chinese hub. Everything else on the site is one click away through the English
// hub, which this page links to explicitly and labels as English.
type CnHubGroup = {
  /** Anchor id, so the nav and the other pages can deep-link a group. */
  key: string;
  label: string;
  desc: string;
  /** zh-cn routes, in the order this hub renders them. */
  routes: string[];
};

const groups: CnHubGroup[] = [
  {
    key: "tickets",
    label: "门票与景点",
    desc: "单个场馆的门票，包括需要预约入场时段的美术馆和观景台。介绍官方票价，以及为什么具体入场时段往往比是否还有余票更值得关注。",
    routes: [
      "/zh-cn/guides/attractions/shibuya-sky-tickets",
      "/zh-cn/guides/attractions/japan-attraction-ticket-prices",
      "/zh-cn/guides/attractions/tokyo-observation-decks",
      "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour",
      "/zh-cn/guides/attractions/teamlab-planets-tickets",
      "/zh-cn/guides/attractions/teamlab-borderless-tickets",
      "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets",
      "/zh-cn/guides/attractions/teamlab-kyoto-tickets",
      "/zh-cn/guides/attractions/umeda-sky-building-tickets",
      "/zh-cn/guides/attractions/osaka-castle-tickets",
      "/zh-cn/guides/attractions/kenrokuen-garden-tickets",
      "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets",
      "/zh-cn/guides/attractions/osaka-attractions-pass",
      "/zh-cn/guides/attractions/fuji-q-highland-tickets",
      "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours",
      "/zh-cn/guides/attractions/niseko-lift-ticket",
      "/zh-cn/guides/attractions/furano-lift-ticket",
      "/zh-cn/guides/attractions/sapporo-teine-lift-ticket",
      "/zh-cn/guides/attractions/tomamu-ice-village",
      "/zh-cn/guides/attractions/zao-snow-monsters-tour",
      "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket",
      "/zh-cn/guides/attractions/fujiten-lift-ticket",
      "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
      "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket",
      "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket",
      "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket",
      "/zh-cn/guides/attractions/where-to-stay-in-hakuba",
      "/zh-cn/guides/attractions/shiga-kogen-lift-ticket",
    ],
  },
  {
    key: "parks",
    label: "主题乐园",
    desc: "东京迪士尼与日本环球影城：票种、快速通行证，以及如何从境外购买。",
    routes: [
      "/zh-cn/guides/attractions/tokyo-disney-tickets",
      "/zh-cn/guides/attractions/tokyo-disneysea-tickets",
      "/zh-cn/guides/attractions/tokyo-disney-hotels",
      "/zh-cn/guides/attractions/usj-tickets-express-pass",
      "/zh-cn/guides/attractions/tokyo-joypolis-tickets",
      "/zh-cn/guides/attractions/sanrio-puroland-tickets",
      "/zh-cn/guides/attractions/hirakata-park-tickets",
      "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    ],
  },
  {
    // The header's 目的地 → 一日游 link points at /zh-cn/guides/attractions#daytrips,
    // and the English hub uses the same key for the same group.
    key: "daytrips",
    label: "一日游",
    desc: "安排一整天的近郊游时，重点是选择路线，而不是门票。",
    routes: [
      "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo",
      "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo",
      "/zh-cn/guides/attractions/hakone-free-pass",
      "/zh-cn/guides/attractions/hakone-ryokan-private-onsen",
      "/zh-cn/guides/attractions/sagano-romantic-train-tickets",
      "/zh-cn/guides/attractions/kansai-area-pass",
      "/zh-cn/guides/attractions/amanohashidate-ine-day-trip",
      "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka",
      "/zh-cn/guides/attractions/japan-cherry-blossom-season",
      "/zh-cn/guides/attractions/kumano-kodo-tour",
      "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
      "/zh-cn/guides/attractions/tokyo-snow-day-trip",
      "/zh-cn/guides/attractions/shirakawago-winter-light-up",
      "/zh-cn/guides/attractions/hokkaido-winter-tours",
      "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary",
      "/zh-cn/guides/attractions/sapporo-ski-day-trip",
      "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo",
      "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    ],
  },
  {
    key: "cities",
    label: "城市攻略",
    desc: "东京哪些景点需要提前订票，哪些可以直接前往，以及开街头卡丁车需要哪些驾照。",
    routes: ["/zh-cn/guides/attractions/things-to-do-tokyo", "/zh-cn/guides/attractions/tokyo-go-kart", "/zh-cn/guides/attractions/tea-ceremony-japan", "/zh-cn/guides/attractions/kyoto-tea-ceremony", "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo", "/zh-cn/guides/attractions/tokyo-sushi-making-class"],
  },
  {
    key: "prep",
    label: "行前准备",
    desc: "抵达日本当天就需要用到的交通与上网：东京与新千岁机场到市区、东京与名古屋、大阪、京都之间的新干线，以及日本 eSIM。",
    routes: [
      "/zh-cn/guides/transport/tokyo-airport-transfer",
      "/zh-cn/guides/transport/new-chitose-airport-to-sapporo",
      "/zh-cn/guides/transport/osaka-airport-transfer",
      "/zh-cn/guides/transport/haruka-vs-nankai-rapit",
      "/zh-cn/guides/transport/skyliner-vs-nex",
      "/zh-cn/guides/transport/tokyo-transportation",
      "/zh-cn/guides/transport/sapporo-to-niseko-transfer",
      "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen",
      "/zh-cn/guides/transport/tokyo-to-osaka-night-bus",
      "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen",
      "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen",
      "/zh-cn/guides/transport/tokyo-to-kyoto",
      "/zh-cn/guides/transport/kyoto-transportation",
      "/zh-cn/guides/transport/osaka-to-kyoto",
      "/zh-cn/guides/transport/osaka-transportation",
      "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
      "/zh-cn/guides/transport/smartex-guide",
      "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online",
      "/zh-cn/guides/transport/osaka-metro-pass",
      "/zh-cn/guides/attractions/tokyo-subway-ticket",
      "/zh-cn/guides/transport/tokyo-wide-pass",
      "/zh-cn/guides/transport/jr-east-pass",
      "/zh-cn/guides/transport/hokuriku-arch-pass",
      "/zh-cn/guides/transport/kansai-wide-area-pass",
      "/zh-cn/guides/transport/kansai-hokuriku-area-pass",
      "/zh-cn/guides/transport/kintetsu-rail-pass",
      "/zh-cn/guides/transport/jr-kyushu-rail-pass",
      "/zh-cn/guides/transport/yufuin-no-mori-train",
      "/zh-cn/guides/transport/sunq-pass",
      "/zh-cn/guides/transport/hokkaido-rail-pass",
      "/zh-cn/guides/transport/sapporo-furano-area-pass",
      "/zh-cn/guides/transport/sapporo-to-furano",
      "/zh-cn/guides/transport/tokyo-to-hakuba",
      "/zh-cn/guides/transport/shirakawa-go-bus",
      "/zh-cn/guides/transport/ic-cards-japan",
      "/zh-cn/guides/esim/best-esim-japan",
      "/zh-cn/guides/esim/japan-airport-sim-cards",
      "/zh-cn/guides/esim/best-pocket-wifi-japan",
      "/zh-cn/guides/esim/sakura-mobile-review",
      "/zh-cn/guides/esim/airalo-japan-review",
      "/zh-cn/guides/esim/how-to-set-up-esim-japan",
      "/zh-cn/guides/money/japan-ski-travel-insurance",
      "/zh-cn/guides/money/best-travel-insurance-japan",
      "/zh-cn/guides/money/japan-travel-insurance",
      "/zh-cn/guides/money/japan-travel-budget",
      "/zh-cn/guides/money/currency-exchange-japan",
      "/zh-cn/guides/money/wise-vs-revolut-japan",
      "/zh-cn/guides/money/wise-card-japan",
      "/zh-cn/guides/money/contactless-payment-japan",
      "/zh-cn/guides/money/atms-in-japan",
      "/zh-cn/guides/money/best-travel-card-japan",
      "/zh-cn/guides/money/how-much-yen-to-bring-japan",
    ],
  },
];

/** Short Chinese blurb per page — one line on what it answers. */
const BLURBS: Record<string, string> = {
  "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours":
    "广岛和平纪念公园导览：和平纪念资料馆成人 ¥200、高中生 ¥100、初中生及以下免费，7:30 开馆，只有 7:30–8:30 和傍晚时段需要提前在线购票；公园和原爆圆顶馆免费。Klook 导览团 2–5 小时，以及导览团与自行参观的比较、带孩子参观与宫岛一日游。",
  "/zh-cn/guides/attractions/fuji-q-highland-tickets":
    "富士急乐园门票：免费入园，一日通票成人按日期 ¥6,000–7,900、初高中生 ¥5,500–7,400、小学生 ¥4,400–5,100，大型过山车每次 ¥2,000，玩 4 项以上买一日通票更划算。另有新宿出发含往返巴士的 Super Toku-Q Pack（成人 ¥11,100）、优先券与 12 月的营业时间。",
  "/zh-cn/guides/attractions/osaka-attractions-pass":
    "大阪周游卡（Osaka Amazing Pass）：1 日 ¥3,500、2 日 ¥5,000，所有年龄同价，大阪地铁、市营巴士与市内的阪急、阪神、京阪、近铁、南海无限次乘坐，官方名单上 41 处景点各免费入场一次。当天门票合计超过 ¥2,680 才划算，官方 1 日行程原价 ¥7,520、2 日行程 ¥13,840；不含环球影城、海游馆与 JR，以及伊丹机场版与关西机场 28 小时版。",
  "/zh-cn/guides/attractions/teamlab-kyoto-tickets":
    "teamLab Biovortex 京都：成人 ¥3,800（浮动票价）、13～17 岁 ¥2,800、4～12 岁 ¥1,800，现场购票加 ¥200。9:00–21:00、最晚入场时间 19:30，从京都站八条东口步行 7 分钟；官方网站购买的门票可改日期 3 次，¥12,000 的 Flexible Pass 只指定日期。",
  "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets":
    "teamLab 长居植物园（teamLab Botanical Garden Osaka）门票：成人 ¥1,800、6～15 岁 ¥500、残障人士优惠 ¥900、学龄前儿童免费，浮动票价，现场购票成人加 ¥200。2026 年 11 月 9 日至 2027 年 1 月 31 日 18:00–21:30（最晚入场时间 20:30），12 月 14 日、1 月 18 日和 2 月 1～8 日闭园；下雨照常开放，官网门票可改期 3 次，以及与 teamLab Planets、无界的对比。",
  "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets":
    "大阪海游馆门票：成人按日期 ¥2,700–3,200、小学生与初中生 ¥1,400–1,650、3 岁以上 ¥700–800，电子票约 30 天前开售并指定入场时段。再入馆已于 2026 年 6 月 15 日停止，大阪周游卡不适用，以及圣玛丽亚号、天保山大摩天轮与 Captain Line 渡轮。",
  "/zh-cn/guides/attractions/osaka-castle-tickets":
    "大阪城天守阁门票：成人 ¥1,200、大学生与高中生 ¥600、初中生及以下免费，9:00–18:00 开放，最后入场 17:30。城内西之丸庭园、大阪城御座船等 5 项收费设施合计 ¥5,200，持大阪周游卡全部免费。",
  "/zh-cn/guides/attractions/kenrokuen-garden-tickets":
    "兼六园门票：成人（18 岁以上）¥320、6～17 岁 ¥100，团体 ¥250／¥80，65 岁以上出示证件免费。10 月 16 日至 2 月底 8:00–17:00（最晚入场时间 16:30），3 月 1 日至 10 月 15 日 7:00–18:00；11 月至 2 月 6:00–7:45 可从莲池门口和随身坂口免费入园，樱花季、百万石祭、8 月 14～16 日、11 月 3 日以及 12 月 31 日至 1 月 3 日免费开放。",
  "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
    "东京哈利波特影城（华纳兄弟东京影城）：成人 ¥6,600–¥7,300、青少年 ¥5,500–¥6,000、儿童 ¥4,000–¥4,400，价格随日期变化，须指定日期和入场时段、不可退款。官网与 Klook 比较、导览与下午茶套票、售罄情况，以及从新宿乘都营大江户线 20 分钟到丰岛园站。",
  "/zh-cn/guides/attractions/niseko-lift-ticket":
    "二世谷缆车票 2026-27：Niseko United 全山通票 All Mountain Pass 成人一日票旺季 ¥13,500、常规季 ¥12,600，Hirafu＋Hanazono 缆车票 ¥12,500、Annupuri 单区 ¥7,800；4～12 岁旺季 ¥8,100。在线购票约便宜 5%（首次加 ¥500 IC 卡），一日票含夜间滑雪，以及各区开放到 2027 年 4～5 月。",
  "/zh-cn/guides/attractions/sapporo-teine-lift-ticket":
    "札幌手稻滑雪场缆车票价格 2026-27：常规雪季（12 月 19 日至 3 月 7 日）成人一日票售票处 ¥9,800、网上购票 ¥8,800，65 岁以上和 13–18 岁 ¥8,500，4–12 岁 ¥6,500，3 岁及以下免费；5 小时票 ¥7,600、夜场票 16:00–20:00 ¥3,900（网上 ¥2,900）、25 小时票网上 ¥28,500。网上购票的二维码在高地或奥林匹亚滑雪中心换成 IC 卡，以及札幌市区出发的巴士 + 缆车票套餐。",
  "/zh-cn/guides/attractions/furano-lift-ticket":
    "富良野滑雪场缆车票 2026-27：成人一日票常规季（12 月 5 日至 3 月 22 日）¥9,000，雪季初期和春季 ¥7,500，60 岁及以上便宜 ¥500，小学生及以下儿童免费。4 小时票 ¥8,200、夜场票 ¥3,100／¥3,900，SEIBU PRINCE CLUB 会员 ¥7,500，以及含缆车票的札幌出发滑雪巴士。",
  "/zh-cn/guides/attractions/tomamu-ice-village":
    "星野 TOMAMU 冰之村攻略 2026-27：12 月 20 日至 3 月 10 日，每晚 17:00 至 22:00（最晚入场 21:30），非住客 ¥600，Tomamu The Tower、RISONARE Tomamu 住客免费。冰之酒店、冰之教堂 1 月 20 日起，以及从札幌（JR 约 100 分钟，¥5,880）和新千岁机场出发的交通。",
  "/zh-cn/guides/attractions/zao-snow-monsters-tour":
    "藏王树冰一日游攻略 2026-27：树冰 12 月至 3 月初、2 月最盛，藏王缆车往返山顶成人 ¥4,400（最后上行 16:00），从东京（山形新干线约 2.5 小时＋巴士 ¥1,200）和仙台出发的交通，夜间亮灯之旅，以及仙台出发一日游与东京出发二日游的比较。",
  "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket":
    "白马栂池高原滑雪场缆车票 2026-27：成人一日票 ¥9,800、小学生 ¥7,000、60 岁以上 ¥8,000，两日票（连续两天）¥17,400，上午票或下午票 ¥7,800，初学者区域一日票 ¥5,900；季初与春季一日票 ¥8,000。每位成人可带 1 名学龄前儿童免费乘坐，本季无夜间滑雪，线上票只能给以前领取的 IC 卡充值。",
  "/zh-cn/guides/attractions/fujiten-lift-ticket":
    "富士天滑雪场（Fujiten Snow Resort）缆车票价格 2026-27：成人一日票工作日 ¥5,800、周末与年末年初 ¥6,800、特定日 ¥7,300，另加可退还的 IC 卡押金 ¥500；儿童（4 岁至小学生）¥4,000 起，夜场票 ¥3,000。滑雪场不收门票，儿童雪上乐园 Chibikko Ai Land ¥1,400（持一日票免费），富士山观景缆车往返 ¥3,300。预计 2026 年 12 月下旬开放，河口湖站接驳车往返 ¥4,400。",
  "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
    "富士山全景缆车（富士山景观缆车）票价 2026：2026 年 11 月 1 日起成人往返 ¥1,200、单程 ¥800，儿童 ¥600、¥400；与游湖船、大石公园接驳车、富士急行线或周游巴士组合的 2 天套票 ¥1,700～¥3,300。2026 年 12 月 7～17 日年度检修停运，12 月 1 日至 2 月 28 日上行末班 16:20、下行末班 16:40，年末年初照常运行。乘坐 3 分钟到达天上山海拔 1,075 m 的观景台，Mt. Fuji Pass 不含缆车。",
  "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket":
    "ABLE 白马五龙滑雪场与白马47缆车票 2026-27：两区通用一日票成人售票处 ¥10,000、网上 ¥9,500，13～22 岁青少年 ¥6,500（仅限售票处）、6～12 岁 ¥4,500、65～79 岁 ¥9,500，两日票 ¥18,500、三日票 ¥26,000，网上三日票 ¥25,000；网上早鸟票已于 12 月 15 日结束，票价含 ¥500 押金；五龙上一季开放 18:00～21:30 夜间滑雪。",
  "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket":
    "白马八方尾根滑雪场缆车票 2026-27：旺季（12 月 19 日至 3 月 22 日）成人一日票 ¥9,800、6～17 岁 ¥4,900、65 岁以上 ¥9,500，12 月 25 日前与春季 ¥6,400（初滑价延长），两日票 ¥19,600，半日票 ¥8,100。早鸟网上票已于 11 月 30 日结束；白马山谷通用票一天 ¥11,100，可用于 10 个雪场。",
  "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket":
    "白马岩岳滑雪场缆车票 2026-27：成人一日票 12 月 25 日前 ¥5,500，之后提前网上购票 ¥6,800、售票处 ¥7,500，儿童（小学生）¥4,300、60 岁以上 ¥7,100，两日票 ¥13,200。早鸟一日票已于 12 月 13 日结束；雪季至 3 月 28 日，每张票押金 ¥1,000。",
  "/zh-cn/guides/attractions/where-to-stay-in-hakuba":
    "白马住宿推荐：第一次去又不开车选八方（长野巴士 70 分钟 ¥3,500 到八方巴士总站，免费 H 线接驳巴士 11 分钟到缆车站），家庭选五龙／白马47，晚上外出和多个雪场选 Echoland。Trip.com 2027 年 2 月 2～5 日酒店每晚 ¥21,151 起、日式旅馆和民宿 ¥17,474 起；另列各区接驳巴士、住宿地图和预订时机。",
  "/zh-cn/guides/attractions/shiga-kogen-lift-ticket":
    "志贺高原滑雪场缆车票 2026-27：全区通用一日票成人售票处 ¥9,500、网上 ¥8,500，13～18 岁学生 ¥6,500（网上 ¥6,000）、儿童 ¥4,000（¥3,500）、60 岁以上 ¥8,000（¥7,500）；5 日票网上 ¥40,500，2～10 日票不必连续使用。雪季初期（12 月 5～18 日）与春季（4 月 1 日至 5 月 5 日）一日票 ¥7,500。一张票可乘坐 18 个滑雪场共 45 条吊椅与缆车，长野站东口长电急行巴士约 1 小时 18 分钟、¥3,000。",
  "/zh-cn/guides/attractions/tokyo-joypolis-tickets":
    "台场的世嘉室内主题乐园东京JOYPOLIS：入场券 ¥1,700、设施无限次乘坐的通票 ¥6,000（15:00 起傍晚通票 ¥5,000），玩到第 5 项就回本。21 项设施中 13 项有身高限制，以及与 teamLab Planets 排在同一天的台场行程。",
  "/zh-cn/guides/attractions/sanrio-puroland-tickets":
    "多摩中心的室内乐园三丽鸥彩虹乐园：成人一日护照现场 ¥3,900–¥6,900（按日期），线上 e-Passport 便宜 ¥100 且含入园预约。优先入场 PUROPASS ¥1,500、所需时间，以及从新宿乘京王线约 30 分钟。",
  "/zh-cn/guides/attractions/hirakata-park-tickets":
    "枚方公园（京阪官方中文名称：枚方游乐园）门票 2026：成人入园＋Free Pass 网上 ¥5,300、现场 ¥5,400，仅入园网上 ¥1,900、现场 ¥2,000，小学生含 Free Pass ¥4,500、2 岁以上幼儿 ¥3,200。12 月营业日历（1～4 日、7～11 日、17 日为闭园日，24～25 日营业到 21:00），就在京阪电车枚方公园车站旁边。",
  "/zh-cn/guides/attractions/shirakawago-winter-light-up":
    "白川乡冬季夜间亮灯：2027 年 1 月 11、17、24、31 日，17:30–19:30，完全预约制、当天不售入场券。五种参加方式、浓飞巴士（¥13,000 起）与北陆铁道（¥18,500）亮灯巴士，以及观景台入场券怎么获得。",
  "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
    "东京出发的GALA汤泽滑雪一日游：上越新干线直达最快 71 分钟、JR Pass 可用，缆车票 ¥8,000 与装备租借费用，12 月 19 日开放滑雪，以及 2026-27 雪季南区停业。",
  "/zh-cn/guides/attractions/tokyo-snow-day-trip":
    "东京出发的玩雪、滑雪一日游：Yeti 已开放，从新宿坐直达巴士 2 小时 30 分；富士天预计 12 月下旬开放，GALA汤泽 12 月 19 日开放。对比雪橇区、一日游、穿着和带孩子注意事项。",
  "/zh-cn/guides/attractions/kansai-area-pass":
    "JR 西日本关西地区铁路周游券：1 日 ¥2,700、4 日 ¥6,700，含关西机场 HARUKA，不含新干线。与关西广域铁路周游券、ICOCA 比较，以及从京都入境为什么 1 日券就划算。",
  "/zh-cn/guides/attractions/amanohashidate-ine-day-trip":
    "天桥立与伊根舟屋一日游：从京都搭特急“桥立号”到天桥立 2 小时 14 分、单程 ¥4,790（往返 ¥9,580），丹海高速巴士 ¥3,400–3,900。伊根没有铁路，自由行要再换乘巴士约 1 小时；一日游行程 9–11 小时。附跟团与自由行比较、一日行程表、伊根湾游览船 ¥1,200 与冬季开放时间。",
  "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka":
    "福冈出发由布院别府一日游：跟团大巴 10–10.5 小时，Klook 约 US$44 起；坐由布院之森从博多到由布院 2 小时 12–21 分钟、单程 ¥6,130，每天只有 1 班开到别府。别府地狱 7 处通用观览券 ¥2,400，8:00–17:00。",
  "/zh-cn/guides/attractions/japan-cherry-blossom-season":
    "日本樱花季 2027：日本气象厅平年值东京 3 月 31 日、京都和大阪 4 月 4 日满开；首份预测东京约 3 月 19 日开花、约 3 月 27 日满开。附 8 个城市开花表、11 个赏樱景点的门票与夜樱，以及赏樱一日游。",
  "/zh-cn/guides/attractions/kumano-kodo-tour":
    "熊野古道一日游攻略：大阪出发的导览巴士一日游约 10–12 小时 45 分钟，或用两天走完中边路约 38 km。发心门王子到熊野本宫大社约 7 km、2–3 小时，附 5 个行程比较、各段难度和行李寄送方式。",
  "/zh-cn/guides/attractions/umeda-sky-building-tickets":
    "大阪梅田蓝天大厦的空中庭园观景台：成人 ¥2,000、9:30–22:30 开放，没有入场时段。大阪周游卡仅在 15:00 前免费，并附各季大阪日落时间。",
  "/zh-cn/guides/attractions/shibuya-sky-tickets":
    "位于涩谷十字路口上方的露天观景台。官方票价、为什么日落时段最先售罄，以及海外信用卡无法付款时怎么订。",
  "/zh-cn/guides/attractions/japan-attraction-ticket-prices":
    "日本景点门票价格汇总：东京塔 ¥1,500、涩谷SKY ¥2,700、teamLab ¥3,400 起、USJ ¥8,400–¥11,900、东京迪士尼 ¥8,900–¥12,400，以及东京、大阪、京都与其他地区共 73 处的官方票价、儿童票、现场购票与预约规则。",
  "/zh-cn/guides/attractions/tokyo-observation-decks":
    "涩谷SKY、晴空塔、东京塔与免费的东京都厅并排比较：成人网上 ¥2,700–¥3,400、¥1,800 起、¥1,500 与免费，附 12 月日落时间与最晚入场时间。",
  "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour":
    "东京观光巴士 2026：SKY HOP BUS 敞篷双层巴士 1 日票 ¥4,800、2 日票 ¥7,000，3 条线路 19 个站，从东京站丸之内出发；哈多巴士（Hato Bus）英语导览半日游 ¥6,300、含午餐一日游 ¥13,000～¥15,000，附冬季发团日。",
  "/zh-cn/guides/attractions/teamlab-planets-tickets":
    "丰洲的 Planets：官方票价、30 分钟入场时段、赤脚涉水区该穿什么，以及和无界的完整比较。",
  "/zh-cn/guides/attractions/teamlab-borderless-tickets":
    "麻布台之丘的无界：浮动票价如何计算、指定时段与 Flexible Pass 的差别、营业时间与休馆日。",
  "/zh-cn/guides/attractions/tokyo-disneysea-tickets":
    "东京迪士尼海洋门票 2026：成人一日护照按日期 ¥8,900–¥12,400（12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900 最便宜），青少年 ¥7,400–¥10,200、儿童 ¥5,300–¥5,900。提前 2 个月日本时间 14:00 开售、入口不售票；梦幻泉乡不需要另外买票，地心探险之旅 2027 年 1 月 8 日至 3 月 8 日暂停开放。",
  "/zh-cn/guides/attractions/tokyo-disney-tickets":
    "每张票都指定日期、不在现场售票。如何购票（包括官网无法使用境外信用卡付款时），以及乐园与海洋怎么选。",
  "/zh-cn/guides/attractions/tokyo-disney-hotels":
    "东京迪士尼酒店 2026：官网列出 25 家（迪士尼酒店 6、公认酒店 6、好伙伴酒店 4、好邻居酒店 9），只有迪士尼酒店享有欢乐优先入园。最近的 16 家逐一比较前往园区的方式、羽田与成田利木津巴士停靠站，以及提前 4 个月日本时间 11:00 开放订房与订金 ¥30,000。",
  "/zh-cn/guides/attractions/usj-tickets-express-pass":
    "现在一律网上购票，超级任天堂世界需要在指定时段入场。Studio Pass 的不同票种，以及快速通行证 4／7／8 该如何选择。",
  "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo":
    "对比四种行程：只游览富士山还是同时前往箱根、Subaru Line 五合目是什么，以及全天行程需要多长时间。",
  "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo":
    "河口湖一日游（东京出发）：Busta 新宿高速巴士 ¥2,200、约 1 小时 45 分钟，特急富士回游 ¥4,200、1 小时 53 分钟，以及东京站、涩谷与羽田的巴士。附工作日按时间排的一天行程、忠灵塔、大石公园、富士山全景缆车、游湖船与忍野八海的票价，周游巴士一日券 ¥1,500 是否划算，以及冬季日落时间与缆车停运日。",
  "/zh-cn/guides/attractions/hakone-free-pass":
    "新宿出发 2 日券 ¥7,100，包含小田急线往返和箱根内 8 种交通工具。一天绕完一圈就划算，浪漫特快另计。",
  "/zh-cn/guides/attractions/hakone-ryokan-private-onsen":
    "箱根私汤温泉旅馆 15 家，按强罗、箱根汤本、仙石原、芦之湖比较。9 家所有客房带露天浴池，2 人含晚餐和早餐 ¥45,780～¥137,500，也整理了包场温泉。",
  "/zh-cn/guides/attractions/sagano-romantic-train-tickets":
    "京都岚山的嵯峨野小火车：乘车日 1 个月前的日本时间 00:00 开放网上购票，单程 ¥880。2026 年 11、12 月运行日、冬季停运与 2027 年新列车。",
  "/zh-cn/guides/attractions/things-to-do-tokyo":
    "实际上，容易售罄的景点门票只有四五类。这份简短清单列出了哪些景点需要提前多久预订，以及哪些可以当天早上再决定。",
  "/zh-cn/guides/attractions/tokyo-go-kart":
    "东京街头卡丁车：Street Kart 官方价目表每人 ¥5,000–¥25,000，比较涩谷、秋叶原、东京湾等路线。需要 1949 年日内瓦公约国际驾照、本国驾照和护照原件。",
  "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo":
    "东京武士体验：浅草武士忍者博物馆普通门票约 60 分钟 ¥3,000（3 岁起），亲子忍者体验 ¥5,700，武士刀课程 ¥9,000 起、3 小时套餐 ¥14,000（10 岁起）；千驮谷 SAMURAI've 杀阵课程成人 ¥11,000。比较 7 种体验的价格、时长、年龄与预订时机。",
  "/zh-cn/guides/attractions/tokyo-sushi-making-class":
    "东京寿司制作体验：Klook 上筑地、浅草、新桥、东京塔附近等 7 门课程，1–3 小时、多数有英语工作人员，筑地课程欢迎孩子；筑地玉寿司官方价格每人 ¥11,000–¥27,500（含税）。比较区域、时长与取消条款。",
  "/zh-cn/guides/attractions/tea-ceremony-japan":
    "东京茶道体验：浅草、银座、新宿、原宿 45–90 分钟每人 ¥3,500–¥5,720，穿和服的茶道在 Chazen ¥8,000（约 2 小时）。比较 10 个地点的时长、价格、和服与英语讲解，京都祇园也附在文中。",
  "/zh-cn/guides/attractions/kyoto-tea-ceremony":
    "京都茶道体验：京都市区拼桌 45–90 分钟每人 ¥3,300–¥7,000（金阁寺、二年坂、祇园），包场 ¥7,700 起，和服茶道在 Maikoya 约 ¥7,000。比较 9 家茶室的时长、价格、和服与英文，另附宇治对凤庵 ¥1,500。",
  "/zh-cn/guides/transport/tokyo-airport-transfer":
    "从成田机场和羽田机场前往市区的各种交通方式，比较价格、所需时间和便利程度，附 2026 年票价与按酒店位置的建议。",
  "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo":
    "小樽一日游从札幌出发：JR 快速 Airport 约 35 分钟、单程 ¥800，不用预订。半天逛运河、堺町通再吃寿司，余市 Nikka 蒸馏所需预约，雪灯之路 2027 年 2 月 6 日至 13 日。",
  "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
    "旭山动物园一日游攻略：门票成人 ¥1,000、初中生及以下免费，冬季 10:30–15:30 开放（2026 年 11 月 11 日至 12 月 29 日、2027 年 1 月 2 日至 4 月 7 日，2 月 5–7 日夜间开放至 20:30）。札幌坐 JR 到旭川约 1 小时 30 分钟再换乘巴士约 40 分钟的交通方式，以及札幌出发、搭配美瑛青池的巴士行程。",
  "/zh-cn/guides/attractions/hokkaido-winter-tours":
    "札幌出发的 6 种冬季一日游比较：旭山动物园企鹅散步（12 月下旬至 3 月中旬）与美瑛青池亮灯、小樽、余市、滑雪与支笏湖冰涛节，附跟团与坐 JR 比较及 2027 年冬季活动日期。",
  "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary":
    "札幌雪祭行程攻略（2027 年 2/4–11）：3 天排好大通、电视塔和薄野冰雕，第 2 天去小樽雪灯之路（2/6–13），第 3 天 Tsudome 或滑雪。附交通、住宿区域和预订时间。",
  "/zh-cn/guides/attractions/sapporo-ski-day-trip":
    "札幌滑雪一日游攻略：札幌手稻距市中心开车约 40 分钟（2026 年 11 月 22 日开放），喜乐乐（Kiroro）和留寿都 11 月 28 日开放。手稻 1 日缆车票售票处 ¥9,800／网上购票 ¥8,800，附夜间滑雪、雪季日期和札幌出发行程比较。",
  "/zh-cn/guides/transport/new-chitose-airport-to-sapporo":
    "新千岁机场到札幌：JR 快速 Airport 37 分钟 ¥1,230、末班车 23:21，机场巴士约 70 分钟 ¥1,500、停靠薄野与大通。12 月 11 日起的巴士新线路、千岁出租车的冬季与夜间加价，以及 JR Pass 与北海道铁路周游券是否划算。",
  "/zh-cn/guides/transport/osaka-airport-transfer":
    "关西机场到大阪市区：到难波乘南海 Rapi:t 最快 34 分钟 ¥1,410，到梅田乘 JR 关西机场快速 ¥1,210 或 HARUKA ¥1,900，利木津巴士到难波 ¥1,400。伊丹机场巴士 ¥650、两机场间巴士 ¥2,200，以及深夜抵达时的末班巴士与包车。",
  "/zh-cn/guides/transport/haruka-vs-nankai-rapit":
    "HARUKA 与南海 Rapi:t 比较：去京都乘 HARUKA（¥2,700，约 75 分钟），去难波乘 Rapi:t（¥1,410，最快 34 分钟）；天王寺 ¥1,600，大阪与新大阪 ¥1,900。JR Pass 只能乘 HARUKA，HARUKA 单程票须在出发前购买。",
  "/zh-cn/guides/transport/skyliner-vs-nex":
    "Skyliner 和成田特快（N'EX）比较：去上野乘京成 Skyliner（¥2,580，41 分钟，网上 ¥2,310），去东京站、新宿、涩谷、横滨乘 N'EX（东京 ¥3,140、53 分钟，新宿 ¥3,330）。JR Pass 只能乘坐 N'EX，往返 ¥4,500 与 ¥5,200 比较。",
  "/zh-cn/guides/transport/tokyo-transportation":
    "东京交通攻略：用 Suica 交通卡每天乘坐 4 次约 ¥620～¥840，JR ¥155 起、东京Metro ¥178 起。72 小时东京地铁通票每天 ¥667 但不能乘坐 JR，都营巴士 ¥210，出租车 ¥500 起。",
  "/zh-cn/guides/transport/sapporo-to-niseko-transfer":
    "札幌到二世谷：滑雪巴士从札幌站 ¥6,000、3 小时 6 分到 Hirafu 各酒店站，可放滑雪装备；中央巴士高速二世谷号到俱知安 ¥2,320、无需预约。JR 经小樽换乘、新千岁机场直达巴士与包车比较。",
  "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen":
    "东京到大阪新干线：希望号最快 2 小时 21 分，指定席车站 ¥14,720、smartEX ¥14,520，自由席 ¥13,870。JR Pass 乘希望号另付 ¥4,960，smartEX、Klook 与车站购票比较，以及 2027 年涨价。",
  "/zh-cn/guides/transport/tokyo-to-osaka-night-bus":
    "东京到大阪夜间巴士：约 8–10 小时，12 月每晚最便宜座位 ¥3,000–¥8,900，JR 青春 Eco Dream 号 ¥3,300–¥12,500，新干线自由席则是 ¥13,870。Busta 新宿与东京站上车、行李规定，以及 6:00–7:30 到达大阪后可以寄存行李和吃早餐的地方。",
  "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen":
    "东京到名古屋新干线：希望号最快 1 小时 33 分直达，smartEX 指定席 ¥11,100。JR Pass 可乘直达的光号（1 小时 41 分起），以及从名古屋前往吉卜力公园、乐高乐园、白川乡与伊势的交通。",
  "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen":
    "京都到东京新干线：希望号约 2 小时 12 分、每小时 8–12 班，smartEX 指定席 ¥13,970、自由席 ¥13,320，车站购票 ¥14,170。JR Pass 乘希望号另付 ¥4,960，京都站 11、12 号站台，以及在东京、品川、新横滨哪一站下车。",
  "/zh-cn/guides/transport/tokyo-to-kyoto":
    "东京到京都新干线：希望号约 2 小时 15 分、smartEX 指定席 ¥13,970，夜行巴士 ¥2,500 起。JR Pass 只走一次往返不划算，看富士山坐右侧 E 座，以及到达京都前该预订什么。",
  "/zh-cn/guides/transport/kyoto-transportation":
    "京都交通攻略：市营公交车统一票价 ¥230，地铁 ¥220–¥360，地铁巴士一日券 ¥1,100 坐到第 5 次起划算。从京都站到伏见稻荷坐 JR 5 分钟，清水寺周末和节假日坐 EX 巴士 12 分钟，金阁寺坐地铁再换公交车；可付现金或 ICOCA。",
  "/zh-cn/guides/transport/osaka-to-kyoto":
    "大阪到京都四种直达电车：阪急 ¥410 约 43 分钟最便宜，JR 新快速 ¥580 约 29 分钟，京阪 ¥490 直达祇园四条，新干线 13–15 分钟。JR Pass 可乘 JR、不能乘阪急和京阪，以及到京都应在哪一站下车。",
  "/zh-cn/guides/transport/osaka-transportation":
    "大阪市内交通：地铁单次 ¥190–¥390，一日券 Enjoy Eco Card 平日 ¥820、周末 ¥620，乘 4 次以上就划算；只乘 2–3 次就用 ICOCA 或 Suica。附御堂筋线、主要景点怎么坐与关西机场到市区。",
  "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
    "东京到京都新干线订票：smartEX 希望号指定席 ¥13,970，Japan Bullet Train 英文订票 ¥16,550 起。乘车日 1 个月前 10:00 开售，每天 154 班，用二维码通过东京和京都的检票口。",
  "/zh-cn/guides/transport/smartex-guide":
    "smartEX 新干线订票教程：JR 官方新干线订票服务免年费，可用通过 3-D Secure 验证的境外信用卡注册。东海道、山阳、九州新干线乘车 1 个月前日本时间 10:00 开售，东京到京都希望号指定席 ¥13,970，凭二维码或 IC 卡进站，不能和 JR Pass 一起使用。",
  "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online":
    "新干线订票：乘车 1 个月前日本时间 10:00 开售，东京到京都希望号指定席 ¥13,970。比较 smartEX 等 4 个 JR 网站（不收手续费）和 Japan Bullet Train（每人每段 ¥1,830–¥3,430），自由席 ¥13,320，三边之和 161–250 厘米的行李需预约带大件行李存放区的座位。",
  "/zh-cn/guides/transport/osaka-metro-pass":
    "大阪地铁一日券：Enjoy Eco Card 平日 ¥820、周末 ¥620、儿童 ¥310，平日乘第 4 次 ¥240 区间起就划算。26 小时券与 48 小时券已停售，两天改用 ¥1,200 的 Yoh-okoshi 30h Pass，以及与大阪周游卡的比较。",
  "/zh-cn/guides/attractions/tokyo-subway-ticket":
    "东京地铁通票（Tokyo Subway Ticket）：24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000，2026 年 3 月 14 日起适用。72 小时券每天乘 3–4 次就划算，可乘东京Metro 与都营地铁全线但不含 JR，以及成田、羽田、Bic Camera 的购票渠道。",
  "/zh-cn/guides/transport/tokyo-wide-pass":
    "JR东京广域周游券连续 3 天成人 ¥16,000、儿童 ¥8,000。河口湖 ¥8,400 加轻井泽 ¥11,860 往返共 ¥20,260，两趟一日游就划算。可乘新干线、富士回游与前往日光的直通特急，不能乘东海道新干线与地铁。",
  "/zh-cn/guides/transport/jr-east-pass":
    "JR东日本铁路周游券连续 5 天 ¥35,000、10 天 ¥50,000。东北地区与长野、新潟地区周游券已于 2026 年 3 月 13 日停售，合并为一张。可乘东北、上越新干线与到上越妙高的北陆新干线，不含金泽与东海道新干线。",
  "/zh-cn/guides/transport/kansai-wide-area-pass":
    "JR 关西广域铁路周游券：连续 5 天成人 ¥12,000、儿童 ¥6,000，可乘新大阪–冈山的山阳新干线指定席与 HARUKA、KONOTORI、KUROSHIO，到城崎温泉、天桥立、白滨、高松。往返城崎温泉单独购票 ¥12,280，5 天环线行程 ¥25,860。",
  "/zh-cn/guides/transport/kansai-hokuriku-area-pass":
    "JR 关西&北陆地区铁路周游券连续 7 天成人 ¥19,000、儿童 ¥9,500。可乘雷鸟号与敦贺–上越妙高的北陆新干线指定席，从关西机场、大阪、京都到福井、金泽、富山。关西机场 → 京都 → 金泽 → 富山 → 大阪分别买票 ¥21,090；不去富山的往返用单程票 ¥18,400 更便宜。",
  "/zh-cn/guides/transport/hokuriku-arch-pass":
    "北陆拱型铁路周游券连续 7 天成人 ¥35,000、儿童 ¥17,500。可乘东京–敦贺的北陆新干线、雷鸟号、HARUKA 与成田特快，不含东海道新干线。东京 → 金泽 → 京都 → 大阪单独购票 ¥21,480，加上长途往返才划算。",
  "/zh-cn/guides/transport/kintetsu-rail-pass":
    "近铁周游券 1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700，特急券另购，仅凭 JR Pass 无法乘坐近铁。大阪–奈良往返 ¥1,360 不划算，同一天游览大阪、奈良、京都（¥2,580）可省 ¥680。",
  "/zh-cn/guides/transport/jr-kyushu-rail-pass":
    "JR九州铁路周游券北部九州版 3 天 ¥15,000、全九州版 3 天 ¥22,000、南部九州版 ¥12,000，2026 年 10 月 1 日后价格不变。从博多往返长崎与由布院单独购票 ¥25,240，两趟长途就划算。",
  "/zh-cn/guides/transport/yufuin-no-mori-train":
    "由布院之森全车指定席，博多 9:17、10:11、14:38 发车，到由布院约 2 小时 10～20 分钟。持 JR Pass 或北部九州、全九州版周游券可以在九州的车站免费订座；没有周游券单程 ¥6,130。",
  "/zh-cn/guides/transport/sunq-pass":
    "SUNQ PASS 九州巴士周游券电子票全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500，纸质票贵 ¥1,500–¥2,000。约 2,400 条高速巴士、常规巴士和部分渡轮线路，电子 3 天券可在 5 天内任选 3 天使用；不能乘坐 JR 列车。",
  "/zh-cn/guides/transport/sapporo-furano-area-pass":
    "JR 札幌-富良野区域铁路周游券入境前购买连续 4 天成人 ¥11,000、儿童 ¥5,500（车站购买 ¥12,000），全年发售。可乘新千岁机场、札幌、小樽、旭川、美瑛、富良野之间的 JR 北海道列车，不含 TOMAMU。经由旭川的札幌–富良野往返普通票价 ¥13,520，冬季也更划算。",
  "/zh-cn/guides/transport/sapporo-to-furano":
    "札幌到富良野 交通 攻略 2026-27：JR 经泷川约 2 小时（约 ¥4,760）、经旭川约 2 小时 45 分（¥6,760）；中央巴士高速富良野号 3 小时 ¥2,700，冬季每天 6 班，不用预约。冬季薰衣草特急停运，另比较新千岁机场出发的 Resort Liner（¥6,000）、滑雪巴士和一日游。",
  "/zh-cn/guides/transport/shirakawa-go-bus":
    "白川乡巴士 预约攻略 2026：金泽出发 ¥2,900、75～85 分钟、每天 11 班，全部预约制；高山出发 ¥2,900、约 50 分钟，部分班次无需预约。不能用 JR Pass；点灯活动日（2027 年 1 月 11、17、24、31 日）末班车早于亮灯结束，回程要乘夜间亮灯巴士。",
  "/zh-cn/guides/transport/tokyo-to-hakuba":
    "东京到白马 交通攻略 2026-27：北陆新干线到长野站＋Alpico 巴士 ¥11,750，最快 2 小时 50 分（巴士冬季实行预约制）；新宿直达巴士 5 小时 13 分 ¥6,400 起，夜间巴士不能托运滑雪板；羽田、成田出发的 Nagano Snow Shuttle ¥12,900～¥13,400（不含税）。",
  "/zh-cn/guides/transport/hokkaido-rail-pass":
    "JR 北海道铁路周游券：预购连续 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000，车站购买贵 ¥1,000。可以乘特急与快速 Airport，不含北海道新干线与札幌地铁。札幌–函馆往返 ¥19,540；只去小樽、富良野、美瑛、旭川时，4 日 ¥11,000 的札幌–富良野区域周游券更划算。",
  "/zh-cn/guides/transport/ic-cards-japan":
    "日本交通卡：西瓜卡 Suica、PASMO、ICOCA、TOICA 都能在全国的电车、地铁与巴士使用。iPhone 用钱包 App（免押金），成田与羽田买 Welcome Suica 或 TOURIST PASMO（¥1,000～¥10,000、28 天、不退款），关西机场买 ICOCA（¥2,000 含 ¥500 押金）。押金退卡扣 ¥220 手续费。",
  "/zh-cn/guides/esim/best-esim-japan":
    "对比 Klook 日本 eSIM 与 Airalo、Holafly、eSIM Go、Sakura Mobile 的价格和网络。价格每天核查。",
  "/zh-cn/guides/esim/sakura-mobile-review":
    "Sakura Mobile 评测：旅行 eSIM ¥1,375 起，7 天 ¥4,620（每天 3 GB）或无限流量 ¥5,775，SIM 卡 ¥3,850 起，可在成田、羽田、关西、福冈机场柜台领取。带日本手机号码的月租套餐每月 ¥3,278 起，Trustpilot 4.8 分。",
  "/zh-cn/guides/esim/airalo-japan-review":
    "Airalo 日本 eSIM（Moshi Moshi）测评：使用 SoftBank 5G 网络，KDDI、Rakuten 为其他可用网络，仅限上网。价格与 Simbye、Japan Wireless、Klook eSIM 对比，以及出发前的设置方法。",
  "/zh-cn/guides/esim/how-to-set-up-esim-japan":
    "日本 eSIM 怎么设置：出发前在线购买，在家连上 Wi-Fi 扫描二维码安装（约 2 分钟），到达后启用线路并打开数据漫游（约 30 秒）。另列 iPhone 和 Android 的 5 个步骤、机场和电器店购买对比，以及有信号却不能上网、APN 和运营商锁的解决方法。",
  "/zh-cn/guides/money/japan-ski-travel-insurance":
    "日本滑雪旅游保险推荐：SafetyWing Essential 4 周 US$62.72（10～39 岁），正规雪道内的双板与单板滑雪为基本保障，但不含雪道外与搜救；二世谷野雪区救援最低 ¥100,000 由本人承担。另比较 World Nomads、Heymondo 与北海道亲子滑雪的儿童条件。",
  "/zh-cn/guides/money/best-travel-insurance-japan":
    "日本旅游保险推荐：以游客身份入境不强制投保，但游客不在日本公共健康保险内。SafetyWing Essential 7 天 US$15.68、14 天 US$31.36（10～39 岁），境外医疗 US$250,000、没有免赔额；另比较 Heymondo、World Nomads 和 JNTO 公布的 ¥7.5 million／¥10 million 医疗费案例。",
  "/zh-cn/guides/money/japan-travel-insurance":
    "去日本旅游需要买旅游保险吗：以游客身份入境不强制投保，但 JNTO 强烈建议购买；没有保险要自付全部医疗费用，JNTO 案例为 ¥7.5 million 和 ¥10 million。另列初诊费约 ¥2,910、SafetyWing Essential 2 周 US$31.36（10～39 岁），以及到了日本以后能否购买。",
  "/zh-cn/guides/money/japan-travel-budget":
    "去日本旅游要多少钱：含住宿每人每天省钱型约 ¥11,850 以内，标准型 ¥14,030–¥20,540，舒适型约 ¥30,110 起；7 晚标准型约 ¥98,200–¥143,800。另列东京、京都、大阪、札幌的住宿税和一日票，以及 JR Pass 7 日券 ¥50,000 什么时候划算。",
  "/zh-cn/guides/money/currency-exchange-japan":
    "日元兑换哪里划算：2026年12月9日 $1 在成田机场 GPA 换 ¥156.49，东京 World Currency Shop 换 ¥156.98，中间汇率 ¥161.3（低 3.0%／2.7%）。用 Wise 卡在 7-Eleven 或日本邮政银行 ATM 取现，只付卡的手续费和每次最多 ¥220；另列机场 24 小时兑换和 ATM 限额。",
  "/zh-cn/guides/money/wise-vs-revolut-japan":
    "Wise 和 Revolut 哪个好：刷卡和周末消费选 Wise（中间汇率、换汇手续费 0.24% 起，没有列出周末加收费用）；经常取现选 Revolut（超出免费额度收 2%，英国 Wise 卡为 2.69%）。ATM 每月免费额度 Wise 250 GBP、Revolut Standard £200 或 5 次，日本账户都是 ¥25,000；另列 7-Eleven ATM 和 Apple Pay。",
  "/zh-cn/guides/money/wise-card-japan":
    "Wise 卡在日本能用吗：7-Eleven（Seven 银行）ATM 每次最多取现 ¥100,000，日本邮储银行 ATM ¥50,000（另收每次 ¥220）。每月 250 GBP、EUR 或 USD（澳大利亚 400 AUD）以内免费，之后收 2.69%；刷卡按中间汇率换汇约 0.4%，日元余额付款免费。实体 Suica 只能用现金充值。",
  "/zh-cn/guides/money/contactless-payment-japan":
    "日本信用卡非接触式支付：便利店和大型连锁店可用非接触式 Visa、Mastercard、JCB、Amex；2026 年 3 月 25 日起，关东 11 家铁路 729 个车站（含东京地铁全线和都营）的闸机可以直接拍卡，JR 东日本不行。东京地铁售票机不能用信用卡买普通车票；寺庙、路边摊和公交车仍需日元或交通卡。",
  "/zh-cn/guides/money/atms-in-japan":
    "日本 ATM 取现：境外卡可在 Seven 银行（7-Eleven）、日本邮储银行（邮局）、AEON 银行、Lawson 银行和 E-net（全家）的 ATM 取现。每次限额 Seven 银行 ¥100,000，日本邮储银行、AEON 银行和 Lawson 银行 ¥50,000；手续费日本邮储银行 ¥220，AEON 银行 2026 年 12 月 16 日起 ¥880，Seven 银行、Lawson 银行和 E-net 没有公布金额，确认前显示在屏幕上。",
  "/zh-cn/guides/money/best-travel-card-japan":
    "日本旅游银行卡推荐：多数游客选 Wise，按中间汇率换汇，ATM 每月免费取现澳大利亚 400 AUD、英国 250 GBP、美国 250 USD；英国选 Starling（境外消费和取现不收自家手续费），美国再加一张免境外交易手续费的信用卡。另列新加坡、马来西亚账户的额度和日本 ATM 手续费（日本邮政银行每次 ¥220）。",
  "/zh-cn/guides/money/how-much-yen-to-bring-japan":
    "日本旅游带多少日元现金：中等预算每天 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 周 ¥42,000～¥70,000，抵达时另备 ¥10,000～¥20,000；其余在 7-Eleven ATM 取现（每次 ¥100,000）。另列只收现金的地方与 ATM 手续费（日本邮政银行每次 ¥220）。",
  "/zh-cn/guides/esim/best-pocket-wifi-japan":
    "日本随身 WiFi 租赁，不限量上网每天 ¥830～¥1,980（含税）。Sakura Mobile 7 天 ¥8,558、Japan Wireless ¥9,960、Ninja WiFi 每天 ¥1,980，成田、羽田、关西机场柜台取件，邮筒归还。",
  "/zh-cn/guides/esim/japan-airport-sim-cards":
    "成田机场 SIM 卡在三座航站楼的出境审查前都能买到，柜台多数 07:00–21:00，各航站楼都有 GPA 自动售货机；羽田第1、第2航站楼售货机 05:00–24:00，第3航站楼有 24 小时 eSIM 售货机。AnyFone JAPAN 机场价目 ¥3,300 起，出发前买 eSIM 更便宜。",
};

/** The rows for this hub's own routes, keyed by route for title lookup. */
const pageByRoute = new Map(TRANSLATED_PAGES.map((p) => [p.zhCn, p]));

const hubRoutes = groups.flatMap((g) => g.routes);

const faqItems: FaqItem[] = [
  {
    q: "日本哪些景点门票一定要提前订？",
    a: "不在现场售票的有四个：吉卜力美术馆（只接受预约，每月 10 日 10:00 开售下个月）、吉卜力公园（2 个月前的 10 日 14:00 开售）、东京迪士尼（每天 14:00 开售 2 个月后的同一天）与日本环球影城（约 2 个月前开售，售票亭 2025 年 5 月 6 日起停售）。teamLab 无界与 SHIBUYA SKY 均按指定时段入场，门票可能售罄，也建议提前订。以上均为日本时间，2026 年 11 月 16 日于各官网核查。",
  },
  {
    q: "teamLab 和 SHIBUYA SKY 要提前多久订？",
    a: "如果想预订特定入场时段，最好在开售后立即下单。teamLab 无界在入场日期前两个月的月初（1 日前后）开售，官方 FAQ 提醒可能售罄；SHIBUYA SKY 在入场日正好 2 周前的日本时间 0:00 开售。2026 年 11 月 16 日于 teamlab.art 与 shibuya-scramble-square.com 核查。",
  },
  {
    q: "日本景点门票可以当天买吗？",
    a: "部分景点可以。SHIBUYA SKY 设有现场售票柜台，华纳兄弟东京影城在未售罄时现场售票处也卖；东京迪士尼与日本环球影城的当日票只在网上、有余票时才买得到；吉卜力美术馆与吉卜力公园当天不卖票。2026 年 11 月 16 日核查。",
  },
  {
    q: "东京景点的套票划算吗？",
    a: "只有套票中包含的景点都是你原本计划前往的，购买套票才划算。先用门票价格总表将各景点单独购票的官方价格相加进行比较；SHIBUYA SKY、teamLab 这类指定时段的场馆，买之前先确认套票能选哪些入场时段——会售罄的是特定入场时段，而不是门票本身。",
  },
  {
    q: "为什么我的海外信用卡无法在日本官方售票网站付款？",
    a: "日本多个景点购票网站对境外发行的信用卡支持不佳——SHIBUYA SKY 自 2024 年 7 月起就是如此，东京迪士尼的购票系统也经常拒绝境外信用卡付款。这就是为什么从海外订票时，通过第三方售票平台预订往往更顺利：主要原因是第三方平台的支付流程更方便，也支持境外信用卡，而不是票价更低。",
  },
];

const trail: Crumb[] = [{ label: "日本景点门票" }];

/**
 * "Updated" labels for the cards, in Chinese. The English hubs use `articleDates`,
 * which formats in en-US; here the ISO date comes straight out of `pageUpdated` and
 * `zhMonthLabel` does the formatting, so all three editions read the same git
 * history and only the wording differs.
 */
export const getStaticProps = () => ({
  props: {
    dates: Object.fromEntries(hubRoutes.map((route) => [route, zhMonthLabel(pageUpdated(route).iso)])),
  },
});

export default function CnAttractionsHubPage({ dates }: { dates: Record<string, string> }) {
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
              name: "日本景点门票攻略 — Japan Travel Kit 简体中文版",
              description: DESC,
              inLanguage: JSONLD_LANG["zh-cn"],
              items: hubRoutes.map((route) => ({
                href: route,
                title: pageByRoute.get(route)?.zhCnTitle ?? route,
              })),
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>简体中文版</p>
          <h1 className={styles.heroTitle}>
            日本景点门票 2026： <br />东京・大阪・京都哪些要提前预约与票价
          </h1>
          <p className={styles.heroSubtitle}>
            按“需要提前多久购票”整理的日本景点门票攻略：开售日、当天能不能买、官方票价与核查日期。
          </p>
          <div className={styles.heroBadges}>
            {["官方票价", "附核查日期", `${editionGuideCount("zh-cn")} 篇简体中文攻略`].map((t) => (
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
          <h2 className={styles.sectionTitle}>东京、大阪、京都的景点门票攻略，建议先看哪几篇？</h2>
          <p className={styles.bodyText}>
            <strong>先看下面 5 篇：东京迪士尼与日本环球影城约 2 个月前开售、门口不卖票，SHIBUYA SKY 在入场日 2 周前开售</strong>
            （{CHECKED} 于各官网核查）；京都大多数知名寺院无需提前预约，可以直接前往参观。
          </p>
          <ul style={{ margin: "0.5rem 0 1rem 1.25rem", lineHeight: 1.9 }}>
            {popularLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} style={inline}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            日本最热门的景点中，有四个<strong>不提供现场售票</strong>，需要在出发前买好门票：<strong>三鹰之森吉卜力美术馆</strong>每月 10 日
            10:00 开售下个月、<strong>吉卜力公园</strong>在 2 个月前的 10 日 14:00 开售、<strong>东京迪士尼</strong>每天 14:00
            开售 2 个月后的同一天，<strong>日本环球影城</strong>约 2 个月前开售，2025 年 5 月 6 日起门口不再售票。
            <strong>teamLab 无界</strong>在入场日期前两个月的月初、<strong>SHIBUYA SKY</strong>在 2 周前的 0:00 开售——如果想预订特定入场时段，最好在开售后立即下单（均为日本时间，{CHECKED} 于各官网核查）。
          </p>
          <p className={styles.bodyText}>
            <strong>日本景点门票价格（2026）</strong>：SHIBUYA SKY 网上购票 ¥2,700（15:00 前入场）／¥3,400（15:00
            起），teamLab Planets ¥3,800 起，teamLab 无界 ¥3,400 起，东京迪士尼一日护照 ¥8,900 起；日本环球影城按日期定价，结算时才会显示所选日期的票价。
            <strong>必须提前在网上预订的</strong>是两座 teamLab 美术馆（指定时段）、东京迪士尼（门口不卖票）与日本环球影城（当天门口不售票），SHIBUYA SKY 只有日落时段需要提前预订。票价均来自各官方网站：SHIBUYA SKY 与 teamLab Planets 于 2026 年 11 月 6 日、东京迪士尼于 10 月 28 日、teamLab
            无界于 10 月 9 日核查。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>提前预约</span>
          <h2 className={styles.sectionTitle}>日本哪些景点门票一定要提前订？</h2>
          <p className={styles.bodyText}>
            吉卜力美术馆、吉卜力公园、东京迪士尼与日本环球影城：四个都不在门口卖票。下表列出了各景点的开售时间，以及当天是否还能买到门票。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>景点</th>
                    <th>城市</th>
                    <th>何时开售</th>
                    <th>当天还能买到票吗？</th>
                    <th>攻略</th>
                    <th>官方来源</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ minWidth: "130px" }}>必须提前预约</td>
                    <td style={{ fontSize: "0.82rem" }}>东京、名古屋、大阪</td>
                    <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>吉卜力美术馆、吉卜力公园、东京迪士尼、日本环球影城</td>
                    <td style={{ fontSize: "0.82rem", minWidth: "160px" }}>现场不售票，须在出发前购买</td>
                    <td style={{ fontSize: "0.82rem" }}>
                      <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={inline}>门票价格总表</Link>
                    </td>
                    <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>见下列各行</td>
                  </tr>
                  {windowRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.name}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "100px" }}>{row.city}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>{row.opens}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "180px" }}>{row.onTheDay}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "130px" }}>
                        <Link href={row.href} hrefLang={row.href.startsWith("/zh-cn") ? undefined : "en"} style={inline}>{row.guide}</Link>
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
            最后核查日期：{CHECKED}。官方页面：ghibli-museum.jp/en/tickets/ · ghibli-park.jp/en/ticket/ ·
            tokyodisneyresort.jp/en/ticket/index.html 与 faq-en.tokyodisneyresort.jp · usj.co.jp/company/company_e/news/2025/0421/ 与 /0425/ ·
            teamlab.art/faq/tokyo/ · shibuya-scramble-square.com/sky/ticket/ · wbstudiotour.jp/en/tickets/。特别活动可能另定开售日。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>先看这个</span>
          <h2 className={styles.sectionTitle}>预订日本景点门票，难的不是比较价格</h2>
          <p className={styles.bodyText}>
            日本有几个知名景点，即使到了现场也买不到门票。teamLab、东京迪士尼、日本环球影城与 SHIBUYA SKY 的日落时段，
            全都在网上销售指定日期与时段的票，热门时段的门票提前数周就会售罄——迪士尼的情况更极端，完全不提供现场售票。
          </p>
          <p className={styles.bodyText}>
            有两点需要游客特别注意：官方网站有时无法使用境外发行的信用卡付款，而搜索结果中排名靠前的第三方转售网站，出售的门票常常无法用于入场。这些攻略介绍官方票价、支持境外购票的渠道，以及需要提前多久预订。
          </p>
          <p className={styles.bodyText}>
            日本也有很多景点完全无需提前订票。京都多数知名寺院可以直接入内参观，奈良公园免费，
            和服体验或烹饪课程，提前一周预订也来得及。这些攻略的重点是：把时间和精力用在真正影响行程安排的事情上。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
            本站目前已核查日本 {attractionPrices.length} 项景点、主题乐园、交通通票及一日游项目的官方票价，
            最近一次核查是 {zhDateLabel(latestChecked())}（英文版记为 {checkedLabel(latestChecked())}）。
            完整的总表目前只有英文版：{" "}
            <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景点门票价格总表→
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
                    <p className={styles.relatedTitle}>{pageByRoute.get(route)?.zhCnTitle ?? route}</p>
                    <p className={styles.bodyText} style={{ fontSize: "0.85rem", margin: "0.4rem 0 0.6rem" }}>
                      {BLURBS[route]}
                    </p>
                    <span className={styles.relatedArrow}>更新于 {dates[route]}｜看攻略 →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>其他语言</span>
          <h2 className={styles.sectionTitle}>尚未翻译的内容</h2>
          <p className={styles.bodyText}>
            简体中文版目前共有 {editionPageCount("zh-cn")} 页（含首页与本页）。京都与大阪的城市攻略、其他的一日游、
            铁路周游券、IC 卡、支付与货币，以及完整的门票价格总表，目前只有英文版：{" "}
            <Link href="/guides/attractions" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              Things to Do in Japan（英文）
            </Link>
            {" "}与{" "}
            <Link href="/guides" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              全部攻略（英文）
            </Link>
            。这些页面也都有繁体中文版，方便习惯阅读繁体中文的读者查看：{" "}
            <Link href="/zh-tw/guides/attractions" hrefLang="zh-Hant-TW" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票攻略（繁體中文）
            </Link>
            。当某个页面提供全部三种语言版本时，页面顶部会显示 English／繁體中文／简体中文 语言切换选项。
          </p>
          <p className={styles.bodyText}>
            门票之外的行前准备（上网、机场交通、住宿区域），按类别整理在{" "}
            <Link href="/zh-cn" style={{ color: "var(--text)", fontWeight: 600 }}>日本旅行指南 2026 首页</Link>
            ；12 月到 2 月出发的话，先看{" "}
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary" style={{ color: "var(--text)", fontWeight: 600 }}>日本冬季行程 2026-27</Link>
            ，白川乡亮灯、札幌雪祭这些日期固定的冬季活动都按要先订的顺序列出。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵达日本当天</span>
          <h2 className={styles.sectionTitle}>出发前需要准备的两样东西</h2>
          <p className={styles.bodyText}>
            入境通关后最先用到的两样东西：手机上网，以及市区交通。打开商品页面，查看当前套餐和价格。
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
            <KlookLink href={cnKlookEsim.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {cnKlookEsim.label} →
            </KlookLink>
            <KlookLink href={cnTokyoSubwayTicket.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              {cnTokyoSubwayTicket.label} →
            </KlookLink>
          </div>
        </section>

        <FaqList items={faqItems} />
      </div>
    </>
  );
}
