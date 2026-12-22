// 简体中文 edition of /guides/attractions/tokyo-observation-decks (task jtk-20261206-TR02).
// Mirrors the English page block for block as of 2026-12-06 (the 5 Dec R01 "vs" rebuild): the
// same H2 sections in the same order, the same nine tables, the same FAQ (five in FAQPage, then
// eleven more on the page) and the same Klook / GetYourGuide buttons. Every figure, date and
// source link is the English page's (official sites read 14 Nov, 21 Nov and 5 Dec 2026); nothing
// was re-checked or added for this edition and there are no first-hand claims.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygShibuyaSky, gygTokyoEntryTickets, gygTokyoSkytree, gygTokyoTower } from "../../../../lib/gyg-links";
import {
  observationDecksDayExtras,
  observationDecksSameDayCards,
  observationDecksSameDayPrep,
  skytreeAquariumCombo,
  subwayCityViewCombo,
  tokyoSubwayTicket,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-observation-decks";
const SLUG = "zh-cn-tokyo-observation-decks";

// Title terms checked 6 Dec 2026 (Google, Singapore / Malaysia Simplified wording): 东京观景台 is
// the generic term the Simplified guides use (snowmonkeyresorts.com/zh-hans "东京最佳观景台",
// gotokyo.org/cn best-views guide), and triptojapan.com/zh compares 涩谷SKY with 晴空塔 under that
// name; 推荐 and 比较 sit next to it. Title kept within 35 characters; the H1 carries all three names.
const TITLE = "东京观景台推荐2026｜涩谷SKY、晴空塔、东京塔比较";
const H1 = "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔怎么选";
const DESC = "东京观景台比较：涩谷SKY 网上 ¥2,700–¥3,400、晴空塔 ¥1,800 起、东京塔 ¥1,500，新宿东京都厅 202 米免费。";

const CHECKED = dateLabel(PRICES.tochoDeck.checked, LOCALE);
const RECHECKED = dateLabel("2026-11-14", LOCALE);
const TODAY = dateLabel("2026-11-21", LOCALE);
const DEC5 = dateLabel("2026-12-05", LOCALE);
const SHIBUYA_SKY_ON_SALE_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);
const SKYTREE_DEC = "¥2,000–¥3,200";

// The English page's three Klook redirects, moved onto Klook's zh-CN path.
const SKYTREE_URL = klookFor("https://www.klook.com/en-US/activity/41352-tokyo-skytree/", LOCALE);
const TOKYO_TOWER_URL = klookFor("https://www.klook.com/en-US/activity/4911-tokyo-tower-main-observatory-ticket-tokyo/", LOCALE);
const SHIBUYA_SKY_URL = klookFor("https://www.klook.com/en-US/activity/70672-shibuya-sky-tokyo/", LOCALE);
const CITY_VIEW_URL = klookFor(subwayCityViewCombo.url, LOCALE);

const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

const PAGES = {
  skytree: "/zh-cn/guides/attractions/tokyo-skytree-tickets",
  shibuya: "/zh-cn/guides/attractions/shibuya-sky-tickets",
  tower: "/guides/attractions/tokyo-tower-tickets",
  thingsToDo: "/zh-cn/guides/attractions/things-to-do-tokyo",
  bayCruise: "/guides/attractions/tokyo-bay-cruise",
  planets: "/zh-cn/guides/attractions/teamlab-planets-tickets",
  busTour: "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour",
  threeDay: "/guides/attractions/tokyo-3-day-itinerary",
  whereToStay: "/guides/attractions/where-to-stay-in-tokyo",
};

/** 比较表（2026-12-05）。各行顺序与上方的结论一致。 */
const compareRows = [
  {
    deck: "SHIBUYA SKY（涩谷天空）",
    pick: "看日落、露天",
    height: "229 米，露天屋顶（SKY STAGE）",
    price: "网上 15:00 前 ¥2,700／15:00 起 ¥3,400（售票柜台 ¥3,000／¥3,700，仅限网上未售罄时）",
    hours: "10:00–22:30，最晚入场时间 21:20",
    sunset: "16:28–16:37，约 15:30 入场（¥3,400 价格档）",
    open: "是，遇到强风、雨、雪或打雷时屋顶关闭",
    book: "需要。入场日 2 周前的日本时间 00:00 开售；线上门票售罄后，现场也不再售票",
    url: SHIBUYA_SKY_URL,
    cta: "SHIBUYA SKY 门票 →",
  },
  {
    deck: "东京晴空塔",
    pick: "最高、雨天",
    height: "350 米与 450 米，室内",
    price: `¥1,800 起（350 米）；12 月票价因日期而异，为 ${SKYTREE_DEC}；两层套票 ¥3,000 起。现场购买加 ¥500`,
    hours: "工作日 10:00–22:00，周末 9:00 开放；最晚入场时间 21:00",
    sunset: "16:28–16:37，室内，阴天的日落也有景色可看",
    open: "否，隔着玻璃",
    book: "建议：现场加 ¥500；票价随日期变化",
    url: SKYTREE_URL,
    cta: "晴空塔门票 →",
  },
  {
    deck: "东京塔",
    pick: "付费观景台中最便宜、开放到最晚",
    height: "Main Deck（主观景台）150 米；Top Deck（顶层观景台）250 米",
    price: "Main Deck ¥1,500（网上与现场同价）；Top Deck Tour 网上 ¥3,300／¥3,500",
    hours: "Main Deck 9:00–23:00，最晚入场时间 22:30",
    sunset: "16:28–16:37，最晚可于 22:30 入场，入夜后仍有充足时间登塔观景",
    open: "否，室内观景台",
    book: "Main Deck：不需要。Top Deck Tour：指定时段",
    url: TOKYO_TOWER_URL,
    cta: "东京塔门票 →",
  },
  {
    deck: "东京都厅（东京都厅展望室）",
    pick: "免费",
    height: "202 米，45 楼",
    price: "免费",
    hours: "南展望室 9:30–22:00（最晚入场 21:30）；北展望室 9:30–17:30（最晚入场 17:00）",
    sunset: "16:28–16:37，南展望室天黑后仍开放",
    open: "否，室内",
    book: "无法预约；排队约 20–30 分钟",
    url: "",
    cta: "",
  },
  {
    deck: "六本木新城 Tokyo City View",
    pick: "近看东京塔",
    height: "52 楼，室内",
    price: "网上 ¥2,200／现场 ¥2,400（至 2027 年 2 月 14 日）",
    hours: "10:00–22:00，最晚入场时间 21:30",
    sunset: "16:28–16:37",
    open: "否，室内",
    book: "可不预约：现场售票柜台出售当日票",
    url: CITY_VIEW_URL,
    cta: "City View＋地铁通票 →",
  },
];

/** SHIBUYA SKY 售罄时可以改去的地方：免费或更便宜的观景台，各自以官方网站为准。 */
const alternativeRows = [
  ["东京都厅（新宿）", "202 米，45 楼", "免费", "南展望室 9:30–22:00，最晚入场 21:30；每月第 1、第 3 个周二关闭", "晴空塔、东京湾，天气晴朗时可见富士山"],
  ["惠比寿花园广场大厦 SKY LOUNGE（TOP of YEBISU）", "38–39 楼", "免费", "官方页面未注明", "东京塔、晴空塔与彩虹大桥"],
  ["文京市民中心（Bunkyo Civic Center）观景休息室", "约 105 米，25 楼", "免费", "9:00–20:30；施工结束后于 2026 年 11 月 30 日重新开放；2026 年 12 月 20 日及 12 月 29 日至 1 月 3 日休馆", "东面是晴空塔；西面是新宿与富士山"],
  ["东京塔 Main Deck", "150 米", "¥1,500", "9:00–23:00，最晚入场 22:30", "最便宜的付费观景台，也是入场最晚的一处"],
  ["Tokyo City View（六本木新城 52 楼）", "52 楼", "网上 ¥2,200／现场 ¥2,400（2026 年 11 月 13 日至 2027 年 2 月 14 日）", "10:00–22:00，最晚入场 21:30", "室内；可近看东京塔"],
];

/** 按出行目的选择。 */
const purposeRows = [
  { who: "第一次来东京", pick: "SHIBUYA SKY", why: "位于涩谷十字路口上方的露天屋顶，是多数游客专程来看的景色。所选日期的门票一开售就购买。", url: SHIBUYA_SKY_URL, cta: "SHIBUYA SKY →" },
  { who: "看日落", pick: "SHIBUYA SKY", why: "在日落前 30 到 60 分钟入场（11 月 15 日日落 16:35）。日落时段最先售罄，开售当天就购票。", url: SHIBUYA_SKY_URL, cta: "SHIBUYA SKY →" },
  { who: "下雨或刮风的日子", pick: "东京晴空塔", why: "室内观景台照常开放；当天在现场购票（加 ¥500），可以看了天色再决定。能见度不佳不退款。", url: SKYTREE_URL, cta: "晴空塔 →" },
  { who: "带孩子", pick: "东京塔或晴空塔", why: "东京塔 Main Deck 小学生与初中生 ¥900、4 岁起 ¥600；晴空塔 6–14 岁 ¥900 起，5 岁及以下免费。", url: TOKYO_TOWER_URL, cta: "东京塔 →" },
  { who: "看富士山", pick: "晴空塔或东京都厅，12 月至 2 月", why: "寒冷、晴朗的空气机会最大；东京都厅指出 12 月到 2 月能看到的天数最多。没有任何观景台能保证。", url: SKYTREE_URL, cta: "晴空塔 →" },
  { who: "预算有限", pick: "东京都厅", why: "免费、202 米，晴空塔与东京塔都在视野内。请确认出行日期开放的是哪一间展望室。", url: "", cta: "" },
  { who: "深夜", pick: "东京塔", why: "Main Deck 最晚入场 22:30；SHIBUYA SKY 是 21:20，晴空塔是 21:00。", url: TOKYO_TOWER_URL, cta: "东京塔 →" },
];

const hoursRows = [
  ["SHIBUYA SKY", "10:00–22:30", "21:20", "1 月 1 日；可能临时休馆"],
  ["东京晴空塔", "工作日 10:00–22:00；周末与节假日 9:00 开放", "21:00", "未列出休馆日；开放时间随日期变化"],
  ["东京塔 Main Deck", "9:00–23:00", "22:30", "未列出"],
  ["东京塔 Top Deck Tour", "9:00–22:45", "22:15", "未列出"],
  ["东京都厅 南展望室", "9:30–22:00", "21:30", "每月第 1、第 3 个周二；12 月 29–31 日、1 月 2–3 日；设备检查日"],
  ["东京都厅 北展望室", "9:30–17:30", "17:00", "每月第 2、第 4 个周一；12 月 29–31 日、1 月 2–3 日；设备检查日"],
  ["Tokyo City View", "10:00–22:00", "21:30", "至 2027 年 2 月 14 日未列出"],
  ["文京市民中心观景休息室（免费）", "9:00–20:30", "—", "2026 年 12 月 20 日；12 月 29 日至 1 月 3 日"],
];

const accessRows = [
  ["SHIBUYA SKY", "通常约 90 分钟；没有时间限制", "与涩谷站直接相连"],
  ["东京晴空塔", "350 米约 1 小时；两层约 1 到 1.5 小时", "东京晴空塔站或押上站，步行 1 分钟"],
  ["东京塔", "未公布", "赤羽桥 5 分钟、御成门 6 分钟、神谷町 7 分钟"],
  ["东京都厅", "未公布", "都厅前站 A4 出口，步行约 1 分钟"],
  ["Tokyo City View", "未公布", "六本木站（日比谷线）1C 出口，步行 3 分钟"],
];

const versusRows = [
  ["高度", "229 米屋顶", "350 米与 450 米观景台"],
  ["形式", "露天屋顶", "室内，隔着玻璃"],
  ["结论", "日落与露天", "高度、雨天，以及更便宜的工作日票价"],
  ["成人门票", "网上 ¥2,700／¥3,400", "¥1,800 起（350 米）、¥3,000 起（两层）"],
  ["12 月，成人", "15:00 前 ¥2,700；日落时段 ¥3,400", "350 米 工作日 ¥2,000–¥2,200、周末 ¥2,800、12 月 26 日起 ¥3,200"],
  ["最晚入场时间", "21:20", "21:00"],
  ["一般停留时间", "约 90 分钟", "1 到 1.5 小时"],
  ["富士山", "天气晴朗时在西面", "取决于能见度；寒冷晴朗时最佳"],
  ["天气不佳", "屋顶可能关闭", "可能一片白茫茫；能见度不佳不退款"],
];

/** 2026 年 12 月东京，日本国立天文台表格，2026-12-05 读取。 */
const decemberSunsetRows = [
  ["12 月 1–13 日", "16:28", "约 15:30–16:00"],
  ["12 月 14–16 日", "16:29", "约 15:30–16:00"],
  ["12 月 21 日", "16:31", "约 15:30–16:00"],
  ["12 月 25 日", "16:33", "约 15:35–16:05"],
  ["12 月 31 日", "16:37", "约 15:40–16:10"],
];

const sunsetRows = [
  ["3 月 15 日", "17:48", "约 16:50–17:20"],
  ["6 月 15 日", "18:58", "约 18:00–18:30"],
  ["9 月 15 日", "17:49", "约 16:50–17:20"],
  ["11 月 15 日", "16:35", "约 15:35–16:05"],
  ["12 月 15 日", "16:29", "约 15:30–16:00"],
];

const whoFor = [
  {
    title: "适合选 SHIBUYA SKY 的人",
    desc: "你想看最有代表性的一幅东京景色。露天屋顶就在涩谷十字路口正上方，明信片般的城市景色和著名的十字路口画面在同一处都能拍到。只去一处、以拍照为主的话最合适，记得尽早订日落时段。",
  },
  {
    title: "适合选东京晴空塔的人",
    desc: "你想要最高、看得最远的景色，还有玻璃地板。晴空塔的观景台位于 350 米和 450 米，可以望到城市之外；天气晴朗时能看到富士山。追求高度和最开阔的全景就选这里，也很适合和浅草安排在同一天。",
  },
  {
    title: "适合选东京塔的人",
    desc: `你想看经典的复古地标，而且 Main Deck 就够了。成人 ¥1,500，是三处之中最便宜的付费观景台，开放到 23:00、最晚入场 22:30，也是最晚的一处。Top Deck 是另行参加的导览项目，网上 ¥3,300、售票柜台 ¥3,500，比白天的 SHIBUYA SKY 门票贵，比 15:00 以后入场的门票略便宜。核实日期：${CHECKED}。`,
  },
  {
    title: "适合选东京都厅（免费）的人",
    desc: `你想先确认付费观景台到底值不值得。新宿东京都厅的展望室位于 45 楼、202 米，不收费，晴空塔和东京塔都在视野内。南展望室 9:30–22:00，最晚入场 21:30，每月第 1、第 3 个周二关闭；北展望室 9:30–17:30，最晚入场 17:00，每月第 2、第 4 个周一关闭。可以先来这里免费观景，把省下的门票钱用在其他旅行体验上。核实日期：${CHECKED}。`,
  },
];

const steps = [
  {
    title: "先决定最想看什么样的景色",
    desc: "想拍十字路口就选 SHIBUYA SKY；想要最高、最远的景色（加上玻璃地板）就选晴空塔；想看经典复古地标就选东京塔；想看免费的全景就选新宿的东京都厅。先确定优先顺序，就能选出合适的观景台。",
  },
  {
    title: "热门观景台请提前购买指定时段门票",
    desc: `SHIBUYA SKY 在入场日 2 周前的日本时间 00:00 开售（运营方公告，核实日期：${SHIBUYA_SKY_ON_SALE_CHECKED}），成人票网上售罄时，售票柜台也买不到。晴空塔网上购票还能避开当天现场购票的 ¥500 加价。东京塔 Main Deck 当天购买价格相同。`,
  },
  {
    title: "持日本境外发行的银行卡，可以通过代理平台购票",
    desc: "部分官方售票网站不接受日本境外发行的银行卡。Klook 接受这类银行卡，可以用中文界面结账，并发出可扫描的电子票，SHIBUYA SKY、晴空塔和东京塔都可以通过 Klook 购买。",
  },
  {
    title: "根据晴朗天气和光线安排时间",
    desc: "远景取决于空气是否通透，晴空塔和东京都厅均指出，寒冷月份最适合远眺。SHIBUYA SKY 以日落为目标；东京塔和东京都厅南展望室则以天黑后的夜景为重点。",
  },
];

/** FAQPage 的五个问题：与英文版 FAQPage 相同，先给答案。 */
const faqItems: FaqItem[] = [
  {
    q: "SHIBUYA SKY 和东京晴空塔，哪个更好？",
    a: `想看露天景色和日落选 SHIBUYA SKY：位于涩谷十字路口上方 229 米的屋顶，网上 15:00 前 ¥2,700、15:00 起 ¥3,400。想要高度或遇到雨天选东京晴空塔：350 米和 450 米的室内观景台，350 米 ¥1,800 起（12 月票价因日期而异，为 ${SKYTREE_DEC}），两层 ¥3,000 起，在塔内购票另加 ¥500。SHIBUYA SKY 的日落时段最先售罄，请在入场日 2 周前开售当天购票。核实日期：${DEC5}。`,
  },
  {
    q: "东京塔和晴空塔的票价，哪个更便宜？",
    a: `东京塔。150 米的 Main Deck 成人每天都是 ¥1,500，网上与现场同价；东京晴空塔 350 米 ¥1,800 起，12 月工作日 ¥2,000–¥2,200、周末 ¥2,800、12 月 26 日至 1 月 3 日 ¥3,200，在售票柜台购买另加 ¥500。更高的观景台方面，东京塔 Top Deck Tour（250 米）网上 ¥3,300，晴空塔 350＋450 米 ¥3,000 起。核实日期：${DEC5}。`,
  },
  {
    q: "东京哪个观景台免费？",
    a: `新宿的东京都厅：45 楼有两间 202 米的展望室，免费、不接受预约，官方网站指出排队约 20–30 分钟。南展望室 9:30–21:30 入场（每月第 1、第 3 个周二关闭）；北展望室 9:30–17:00 入场（每月第 2、第 4 个周一关闭）。文京区政府大楼 25 楼观景休息室（约 105 米）于 2026 年 11 月 30 日重新开放，免费，9:00–20:30。核实日期：${DEC5}。`,
  },
  {
    q: "12 月 SHIBUYA SKY 的日落是几点？",
    a: `东京的日落时间为 12 月 1–13 日 16:28、12 月 21 日 16:31、12 月 31 日 16:37（日本国立天文台）。约 15:30–16:00 进入 SHIBUYA SKY，可以看到白天、日落和亮灯；15:00 起入场网上都是 ¥3,400，这些时段在入场日 2 周前开售后最先售罄。核实日期：${DEC5}。`,
  },
  {
    q: "东京塔的开放时间是几点到几点？",
    a: `东京塔 Main Deck（150 米）开放 9:00–23:00，最晚入场 22:30，人多时可能提前。Top Deck Tour（250 米）9:00–22:45，最晚入场 22:15，天气不佳时可能暂停。在东京主要观景台中开放到最晚。依据 tokyotower.co.jp，核实日期：${DEC5}。`,
  },
];

/** 显示在页面上、不放进 FAQPage 的其他问题。 */
const moreFaqItems: FaqItem[] = [
  {
    q: "2026 年东京塔门票多少钱？",
    a: `Main Deck（150 米）成人 ¥1,500、高中生 ¥1,200、小学生与初中生 ¥900、4 岁起 ¥600，网上与售票柜台同价。Top Deck Tour（150 米与 250 米）成人网上 ¥3,300、售票柜台 ¥3,500。Main Deck 开放 9:00–23:00，最晚入场 22:30。依据 tokyotower.co.jp，核实日期：${TODAY}。`,
  },
  {
    q: "SHIBUYA SKY 售罄时可以改去哪里？",
    a: `SHIBUYA SKY 成人票网上售罄时，售票柜台也没有票，请改去其他地方：新宿的东京都厅免费、202 米，南展望室入场到 21:30；东京塔 ¥1,500 的 Main Deck 不需预约，入场到 22:30；东京晴空塔当天在塔内按所选日期的票价加 ¥500 出售。核实日期：${TODAY}。`,
  },
  {
    q: "哪个观景台最适合看日落？",
    a: `SHIBUYA SKY：四处之中唯一的露天屋顶，天气晴朗时西面可见富士山，东京都的官方旅游网站也把日落前列为最佳时间。日落在 12 月初约 16:30、6 月下旬约 19:00，15:00 起的时段属于网上 ¥3,400 的价格档。免费的选择是东京都厅，官方页面指出富士山在西面，南展望室天黑后仍开放。核实日期：${TODAY}。`,
  },
  {
    q: "东京最好的观景台是哪一个？",
    a: `取决于你想要什么。东京晴空塔最高，观景台位于 350 米和 450 米，¥1,800 起；SHIBUYA SKY 是 229 米的露天屋顶，最适合看日落，网上 15:00 前 ¥2,700、15:00 起 ¥3,400；东京塔 Main Deck ¥1,500，是最便宜的付费观景台，入场到 22:30；新宿的东京都厅 202 米，免费。核实日期：${TODAY}。`,
  },
  {
    q: "东京塔和晴空塔，应该去哪一个？",
    a: `想看更高的景色选晴空塔：观景台位于 350 米和 450 米，东京塔则是 150 米的 Main Deck 和 250 米的 Top Deck。想要票价更低、晚一点去选东京塔：Main Deck ¥1,500，最晚入场 22:30；晴空塔 ¥1,800 起，最晚入场 21:00。核实日期：${TODAY}。`,
  },
  {
    q: "东京最便宜的观景台是哪一个？",
    a: `免费的那一处：新宿的东京都厅，45 楼、202 米，不需要门票。付费观景台中，东京塔 Main Deck 成人 ¥1,500 最便宜，其次是晴空塔 350 米 ¥1,800 起，再次是网上购买 15:00 前入场的 SHIBUYA SKY ¥2,700。目前最贵的单张门票是 15:00 以后入场的 SHIBUYA SKY ¥3,400，略高于东京塔 ¥3,300 的 Top Deck Tour。核实日期：${CHECKED}。`,
  },
  {
    q: "东京最高的观景台是哪一个？",
    a: "东京晴空塔，而且高出很多。塔高 634 米，观景台位于 350 米（Tembo Deck（天望甲板））和 450 米（Tembo Galleria（天望回廊））。远高于 SHIBUYA SKY 约 229 米的屋顶，以及东京塔约 150 米和 250 米的观景台，因此晴空塔能看到东京最高、最远的景色。",
  },
  {
    q: "从东京的观景台能看到富士山吗？",
    a: `天气晴朗时可以。晴空塔官方 FAQ 指出能否看到取决于能见度，寒冷季节的空气或清晨前往更有利；东京都厅指出 12 月到 2 月能看到的天数最多；东京都对 SHIBUYA SKY 的介绍指出天气晴朗时富士山在西面。任何日期都无法保证。核实日期：${CHECKED}。`,
  },
  {
    q: "在东京的观景台需要待多久？",
    a: `预留 1 到 2 小时。SHIBUYA SKY 没有时间限制，一般停留约 90 分钟；晴空塔官方说明 350 米约 1 小时、两层约 1 到 1.5 小时。东京塔和东京都厅没有公布。核实日期：${CHECKED}。`,
  },
  {
    q: "天气不好可以退款吗？",
    a: `不能指望退款。SHIBUYA SKY 入场后屋顶关闭不退款；晴空塔门票出票后不退款，能见度不佳也不退换。天气预报不确定时，晴空塔当天加 ¥500 出售的门票可以让你留到最后再决定。代理平台有各自的条款，请在结账时确认。核实日期：${CHECKED}。`,
  },
  {
    q: "东京哪个观景台开放到最晚？",
    a: `东京塔。Main Deck 开放到 23:00，最晚入场 22:30；SHIBUYA SKY 开放到 22:30，最晚入场 21:20；晴空塔、东京都厅南展望室和 Tokyo City View 开放到 22:00。开放时间随日期变化，请确认出行日期的时间。核实日期：${CHECKED}。`,
  },
];

// 比较表正下方的当日卡片：东京夜游导览、东京地铁通票、Klook eSIM（与英文版相同的三项）。
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    kind: "夜游导览",
    label: "东京夜游导览：上野、秋叶原、涩谷与卡拉 OK",
    ctaLabel: "查看东京夜游导览 →",
    why: "白天去观景台之后的晚上：从上野经秋叶原到涩谷十字路口的导览行程，按 Klook 页面说明，各站之间的电车费用已包含在内。请对照观景台的入场时段确认页面上的集合时间。",
  },
  {
    kind: "通票",
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看东京地铁通票 →",
    why: "涩谷、押上、赤羽桥和都厅前都是地铁站，24、48 或 72 小时通票一天可以去两处观景台。不能乘坐山手线等 JR 线路。",
  },
  {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "Klook 的门票是手机上的电子票，这里的每处观景台都受天气影响。从机场开始就能上网，当天的电子票、地图和天气预报都能随时查看。",
  },
];
const sameDayCards: KlookSameDayCard[] = observationDecksSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]),
);

// 卡片之后的住宿（与英文版相同，卡片已涵盖的三项不重复列出）。
const HOTEL_COPY: Record<string, Partial<KlookTripPrepItem>> = {
  [observationDecksSameDayPrep[3].url]: {
    label: "东京晴空塔（押上）周边酒店",
    ctaLabel: "查看押上酒店 →",
    why: "晴空塔距押上站步行 1 分钟，住在押上或相邻的浅草，晚上的入场时段结束后走一小段路就能回去。",
  },
  [observationDecksSameDayPrep[4].url]: {
    label: "涩谷周边酒店",
    ctaLabel: "查看涩谷酒店 →",
    why: "SHIBUYA SKY 就在涩谷站上方，日落时段结束时天已经黑了，住在涩谷回程只要几分钟。",
  },
  [observationDecksSameDayPrep[5].url]: {
    label: "东京塔（滨松町、芝公园）周边酒店",
    ctaLabel: "查看东京塔周边酒店 →",
    why: "东京塔 Main Deck 入场到 22:30，是三处之中最晚的；滨松町也是去羽田的单轨电车车站。",
  },
};
const hotelItems: KlookTripPrepItem[] = observationDecksSameDayPrep
  .filter((item) => !observationDecksSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, HOTEL_COPY[item.url] ?? {}));

const DAY_EXTRA_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "东京观光巴士一日游",
    ctaLabel: "查看东京一日游 →",
    why: "观景台只占一天中的 1 到 2 小时，其余时间可以在街头游览：由导游带领，游览皇居庭园、浅草和东京晴空塔，并提供多语言语音讲解。",
  },
  {
    label: "新宿夜间美食步行导览：回忆横丁、歌舞伎町与黄金街",
    ctaLabel: "查看新宿夜间导览 →",
    why: "日落时段之后的晚上：3 小时的拼团步行导览，走访回忆横丁、歌舞伎町和黄金街，最后在黄金街的居酒屋喝一杯。",
  },
  {
    label: "专车接送：羽田或成田 ⇄ 东京",
    ctaLabel: "查看机场接送 →",
    why: "成田或羽田出发，直接送到酒店地址而不是车站，司机会跟踪航班。抵达日本当天就安排了晚上的入场时段时很方便。",
  },
];
const dayExtras: KlookTripPrepItem[] = observationDecksDayExtras.map((item, i) =>
  withKlookLocale(item, LOCALE, DAY_EXTRA_COPY[i]),
);

const comboTours = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "东京晴空塔＋墨田水族馆套票",
    desc: "观景台与塔下同一座晴空街道（Solamachi）内的水族馆组合出售",
  }),
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "东京地铁 24 小时通票＋TOKYO CITY VIEW 门票",
    desc: "24 小时地铁通票与六本木新城观景台的组合",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "东京地铁通票（24／48／72 小时）",
    desc: "Tokyo Metro 与都营地铁全线不限次数乘坐，抵达后领取，不必排队购买",
  }),
];

const gygListings = [
  { ...gygShibuyaSky, what: "GetYourGuide 上的 SHIBUYA SKY 门票，也有包含屋顶时段的导览行程" },
  { ...gygTokyoSkytree, title: "东京晴空塔", what: "GetYourGuide 上的晴空塔门票，含与不含 450 米 Tembo Galleria（天望回廊）" },
  { ...gygTokyoTower, title: "东京塔", what: "东京塔专属页面上的 Main Deck 门票与 Top Deck Tour" },
];

/** 注明核实日期的表格，与英文版相同的外框。 */
function DeckTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "东京观景台比较" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoObservationDecksPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            东京各大观景台对比：网上与现场票价、高度、是否露天、多快售罄，以及免费的观景台和 SHIBUYA SKY 售罄时的替代选择。
          </p>
          <div className={styles.heroBadges}>
            {[`更新：${updatedLabel}`, "官方票价", "免费替代选择"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* 开头：先回答问题 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>快速了解</span>
          <h2 className={styles.sectionTitle}>涩谷SKY、晴空塔、东京塔：应该选哪一个？</h2>
          <p className={styles.bodyText}>
            <strong>成人网上购票：SHIBUYA SKY 229 米露天屋顶 ¥2,700–¥3,400，东京晴空塔 350 米观景台 ¥1,800 起（12 月票价因日期而异，为 {SKYTREE_DEC}），东京塔 150 米 Main Deck ¥1,500，新宿东京都厅 202 米展望室免费。</strong>{" "}
            <strong>看日落选 SHIBUYA SKY，想在最高处俯瞰东京，就选晴空塔（最高 450 米），想免费选东京都厅；东京塔是票价最低的付费观景台，最晚可于 22:30 入场。</strong>{" "}
            各官方网站核实日期：{DEC5}。
          </p>
          <p className={styles.bodyText}>
            本页用来帮你做选择。选好之后，
            <Link href={PAGES.skytree} style={LINK}>东京晴空塔门票</Link>、
            <Link href={PAGES.shibuya} style={LINK}>SHIBUYA SKY 门票</Link>（价格档、日落时段、官网与 Klook 比较）和
            <Link href={PAGES.tower} style={LINK}>东京塔门票攻略（英文）</Link>
            介绍了各种票种与购票方式。想把观景台和东京其他景点放在一起看（五个必去景点、五个免费景点，以及 teamLab 与迪士尼的票价），请看
            <Link href={PAGES.thingsToDo} style={LINK}>东京自由行景点</Link>。
          </p>
        </section>

        {/* 比较表：第一行是结论 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>横向对比</span>
          <h2 className={styles.sectionTitle}>涩谷SKY、晴空塔、东京塔与免费观景台怎么比？</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["观景台", "适合", "高度", "成人票价", "开放时间", "12 月日落", "露天？", "需提前购票？", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>结论：</strong>看日落选 SHIBUYA SKY（所选日期的门票一开售就购买）；想从最高处俯瞰东京，或在雨天观景，就选东京晴空塔（室内，450 米）；想免费选东京都厅（202 米）；想要最低的票价和最晚的入场时间，就选东京塔（¥1,500，最晚入场 22:30）；近看东京塔选 Tokyo City View（网上 ¥2,200）。
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "免费，不需门票"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：2026-12-05。资料来源：
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY 门票（运营方）</a>、
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>SHIBUYA SKY（东京都官方旅游网站）</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>东京晴空塔门票</a>、
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" {...EXT}>晴空塔各日期开放时间</a>、
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>东京塔票价与开放时间</a>、
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>东京都厅展望室</a>、
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>、
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>2026 年 12 月东京日落时间（日本国立天文台）</a>。
            晴空塔 12 月票价取自官方网上售票日历。票价随日期变化，请在购票时确认。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 SHIBUYA SKY 时段 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京晴空塔 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京塔 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="参观观景台当天还可以安排哪些行程？" cards={sameDayCards} />

        <KlookTripPrep
          label="同日行程搭配推荐"
          heading="去东京观景台的同一天，还需要预订什么？"
          intro="一处观景台大约 1 到 2 小时。上方推荐了参观观景台后的夜间行程、往返各观景台的地铁通票，以及查看电子门票所需的上网服务；如果参观结束时天色已晚，可参考以下观景台附近的住宿。"
          items={hotelItems}
        />

        <EsimCtaTop />

        {/* 替代选择 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>替代选择</span>
          <h2 className={styles.sectionTitle}>SHIBUYA SKY 售罄时可以改去哪里？</h2>
          <p className={styles.bodyText}>
            去新宿的东京都厅：免费、202 米、不接受预约，南展望室入场到 21:30。SHIBUYA SKY 成人票网上售罄时售票柜台也不出售，到涩谷现场排队也买不到票；东京塔 ¥1,500 的 Main Deck 不需预约，惠比寿花园广场大厦的 SKY LOUNGE 也是一处可以免费欣赏东京塔的观景点，文京区政府大楼 25 楼的免费观景休息室也已于 2026 年 11 月 30 日重新开放。核实日期：{DEC5}（惠比寿：{RECHECKED}）。
          </p>
          <DeckTable head={["替代选择", "高度／楼层", "成人票价", "开放时间", "能看到什么"]} rows={alternativeRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：东京都厅、文京市民中心观景休息室、东京塔与 Tokyo City View 为 2026-12-05；惠比寿为 2026-11-14。资料来源：
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>东京都厅</a>、
            <a href="https://www.gotokyo.org/en/spot/74/index.html" {...EXT}>东京都官方旅游网站的东京都厅介绍</a>、
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" {...EXT}>惠比寿花园广场（TOP of YEBISU）</a>、
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" {...EXT}>文京市民中心观景休息室</a>、
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>东京塔</a>、
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>。
            只有官方网站写明免费入场的地点才列为免费。
          </p>
        </section>

        {/* 按出行目的 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按出行目的</span>
          <h2 className={styles.sectionTitle}>这次出行应该选哪个东京观景台？</h2>
          <p className={styles.bodyText}>
            第一次来或看日落：SHIBUYA SKY。雨天、高度或富士山：东京晴空塔。深夜或想要更便宜的门票：东京塔。完全不想花钱：东京都厅。想从水面看城市天际线，
            <Link href={PAGES.bayCruise}>东京湾游船（英文）</Link>从日之出栈桥到台场的水上巴士 ¥600 起，晚餐游船 ¥13,000。在海湾同一侧，
            <Link href={PAGES.planets}>teamLab Planets 门票</Link>只按日期和时段出售，请先订好这个时段，再决定晚上去哪处观景台。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["如果你想要", "去哪里", "理由", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {purposeRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "免费"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：票价、开放时间与儿童票价为 2026-11-14（上述官方网站）。日落时间取自日本国立天文台 2026 年表格；富士山的季节取自东京都厅和晴空塔，核实日期：{CHECKED}。
          </p>
        </section>

        {/* SHIBUYA SKY 与晴空塔 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>直接对比</span>
          <h2 className={styles.sectionTitle}>SHIBUYA SKY 和东京晴空塔，哪个更好？</h2>
          <p className={styles.bodyText}>
            想看露天景色、拍十字路口上方的日落选 SHIBUYA SKY，网上 15:00 前 ¥2,700、15:00 起 ¥3,400。想要高度（350 米和 450 米）、更便宜的工作日门票（12 月工作日 350 米 ¥2,000–¥2,200），或天气不确定的日子，选东京晴空塔，因为观景台在室内。核实日期：{DEC5}。
          </p>
          <DeckTable head={["", "SHIBUYA SKY", "东京晴空塔"]} rows={versusRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：高度、票价与开放时间为 2026-12-05（
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>东京晴空塔</a>；晴空塔 12 月票价取自官方网上售票日历）；停留时间、富士山与退款规定的核实日期：{CHECKED}。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 SHIBUYA SKY 日期 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京晴空塔日期 →
            </KlookLink>
          </div>
        </section>

        {/* 东京塔与晴空塔 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>东京塔与晴空塔</span>
          <h2 className={styles.sectionTitle}>东京塔和晴空塔的票价，哪个更便宜？</h2>
          <p className={styles.bodyText}>
            东京塔更便宜：150 米的 Main Deck 成人每天都是 ¥1,500，晴空塔 350 米观景台 ¥1,800 起，12 月票价因日期而异，为 {SKYTREE_DEC}。想要高度选晴空塔（350 米和 450 米，东京塔是 150 米和 250 米）；想要票价低、晚上晚一点去选东京塔，最晚入场 22:30，晴空塔是 21:00。核实日期：{DEC5}。
          </p>
          <DeckTable
            head={["成人门票", "东京塔", "东京晴空塔"]}
            rows={[
              ["更便宜", "东京塔，较低的观景台便宜 ¥300 到 ¥1,700", "—"],
              ["较低的观景台", "Main Deck（150 米）¥1,500，每天，网上或现场", "350 米 网上 ¥1,800 起；售票柜台加 ¥500"],
              ["12 月工作日", "¥1,500", "¥2,000（周三）或 ¥2,200"],
              ["12 月周末", "¥1,500", "¥2,800"],
              ["12 月 26 日至 1 月 3 日", "¥1,500", "¥3,200"],
              ["较高的观景台", "Top Deck Tour（150 米＋250 米）网上 ¥3,300／售票柜台 ¥3,500", "350＋450 米 网上 ¥3,000 起"],
              ["最晚入场时间", "22:30（Main Deck）", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：2026-12-05。资料来源：
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>en.tokyo-skytree.jp/ticket</a>
            ，以及晴空塔 12 月各日期的官方网上售票日历。晴空塔周末与节假日票价高于工作日，价差取决于所选日期。
          </p>
          <p className={styles.bodyText}>
            晴空塔高 634 米，是更高的建筑；东京塔 333 米，从晴空塔观景台或东京都厅眺望，东京塔是视野中醒目的地标之一。晴空塔适合和浅草安排在同一天，东京塔适合和芝公园、六本木一起安排。两处都是
            <Link href={PAGES.busTour}>东京观光巴士</Link>（SKY HOP BUS）的停靠站：晴空塔在红线，东京塔在蓝线和绿线。巴士车票不含观景台门票。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京晴空塔门票 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京塔门票 →
            </KlookLink>
          </div>
        </section>

        {/* 开放时间 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>开放时间</span>
          <h2 className={styles.sectionTitle}>东京各观景台几点关门？最晚入场时间是几点？</h2>
          <p className={styles.bodyText}>
            东京塔 Main Deck 开放到最晚，到 23:00，最晚入场 22:30。SHIBUYA SKY 最晚入场 21:20，晴空塔 21:00，晚上的行程要把这些时间算进去。
          </p>
          <DeckTable head={["观景台", "开放时间", "最晚入场时间", "休馆日"]} rows={hoursRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            核实日期：{CHECKED}。东京都厅观景台的关闭日如遇节假日，则顺延至下一个工作日关闭；天气不佳时也可能临时关闭。晴空塔的开放时间随日期变化，请查看出行日期的日历。
          </p>
        </section>

        {/* 停留时间与交通 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程规划</span>
          <h2 className={styles.sectionTitle}>每处观景台要待多久？怎么去？</h2>
          <p className={styles.bodyText}>
            预留 1 到 2 小时。SHIBUYA SKY 和晴空塔离车站都在 1 分钟以内，容易安排进一天的其他行程。
          </p>
          <DeckTable head={["观景台", "所需时间", "最近车站"]} rows={accessRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            核实日期：{CHECKED}。“未公布”表示运营方没有提供数字，本页也不做估算。想把观景台安排进整体行程，请看
            <Link href={PAGES.threeDay} style={LINK}>东京三日游行程（英文）</Link>。
          </p>
        </section>

        {/* SHIBUYA SKY 详情 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>SHIBUYA SKY</span>
          <h2 className={styles.sectionTitle}>SHIBUYA SKY 观景台是什么样的？</h2>
          <p className={styles.bodyText}>
            SHIBUYA SKY 是涩谷 Scramble Square 顶楼的露天屋顶观景台 SKY STAGE，离地 229 米，与涩谷站直接相连；成人网上购票 15:00 前入场 ¥2,700、15:00 起 ¥3,400。开放 10:00–22:30，最晚入场 21:20，没有时间限制，多数游客停留约 90 分钟。核实日期：{DEC5}。
          </p>
          <DeckTable
            head={["SHIBUYA SKY 观景台", "官方网站的说明"]}
            rows={[
              ["概括", "东京主要观景台中唯一的露天屋顶，日期一开售就购买日落时段"],
              ["楼层", "售票柜台在 14 楼；室内楼层在 45 楼和 46 楼；露天的 SKY STAGE 在屋顶"],
              ["景色", "正下方是十字路口和中心街；能看到东京晴空塔和东京塔；天气晴朗时西面有富士山"],
              ["成人票价", "网上 ¥2,700（至 14:59）／¥3,400（15:00 起）；售票柜台 ¥3,000／¥3,700"],
              ["购票", "入场日 2 周前开售；成人票网上售罄时，售票柜台也售罄"],
              ["可以带上屋顶", "手机，以及挂在脖子上或能放进口袋的小型相机、望远镜"],
              ["需寄存在 46 楼储物柜", "包、背包和小袋子；三脚架、独脚架和自拍杆；耳机；帽子；食物和饮料"],
              ["屋顶关闭的情况", "强风、雨、雪、雷雨云接近、光化学烟雾或酷热；入场后不退款"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：2026-12-05。资料来源：
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>shibuya-scramble-square.com/sky/ticket</a>
            （票价、开售时间、屋顶规定）与
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>gotokyo.org/en/spot/1749</a>
            （高度、开放时间、停留时间、景色、退款）。
          </p>
          <p className={styles.bodyText}>
            帽子也必须寄存在储物柜里，12 月傍晚在露天屋顶上要注意这一点。运营方的活动页面指出，屋顶关闭时，仍可前往室内的 SKY GALLERY 参观。本页比较各处观景台；购票本身（确切的开售时间、各时段，以及天气不佳时门票如何处理）请看
            <Link href={PAGES.shibuya} style={LINK}>SHIBUYA SKY 门票</Link>。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 SHIBUYA SKY 时段 →
            </KlookLink>
            <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              去涩谷十字路口的东京夜游导览 →
            </KlookLink>
          </div>
        </section>

        {/* 晴空塔详情 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>东京晴空塔</span>
          <h2 className={styles.sectionTitle}>为什么要去东京晴空塔？</h2>
          <p className={styles.bodyText}>
            东京晴空塔高 634 米，是日本最高的塔，有两层观景台：350 米的 Tembo Deck（天望甲板）和 450 米的 Tembo Galleria（天望回廊）。追求高度和远眺就选这里：有一段玻璃地板，天气晴朗时可以一直望到富士山。350 米成人 ¥1,800 起，350＋450 米套票网上 ¥3,000 起；持 350 米门票入场后再加购 450 米要 ¥1,400，因此一开始就买套票是看两层更便宜的方式。
          </p>
          <p className={styles.bodyText}>
            晴空塔位于浅草附近的押上，适合与体验老东京风情的行程安排在同一天。一般来说比 SHIBUYA SKY 更容易买到，但当天在售票柜台购买要加 ¥500 服务费，网上购票既省钱又省时间。官方日期日历上，2026 年 12 月和 2027 年 1 月的 350 米观景台多数工作日 ¥2,200、周末 ¥2,800；
            <Link href={PAGES.skytree} style={LINK}>东京晴空塔门票</Link>
            列出了各日期的价格档以及 350 米与 450 米的比较。
          </p>
        </section>

        {/* 东京塔详情 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>东京塔</span>
          <h2 className={styles.sectionTitle}>2026 年东京塔门票多少钱？</h2>
          <p className={styles.bodyText}>
            成人 150 米 Main Deck ¥1,500，网上或售票柜台同价；到 250 米的 Top Deck Tour 网上 ¥3,300、售票柜台 ¥3,500（核实日期：{TODAY}）。值不值得，取决于买的是哪一种。
          </p>
          <p className={styles.bodyText}>
            东京塔 1958 年开业，运营方公布的高度为 333 米，是东京天际线上充满怀旧色彩的地标，橙白相间的钢架结构在夜晚照亮东京市中心。Main Deck 成人 ¥1,500、高中生 ¥1,200、小学生与初中生 ¥900、4 岁起 ¥600，开放到 23:00，最晚入场 22:30。更高的一层要参加 Top Deck Tour，这是另行参加的导览项目，网上 ¥3,300、售票柜台 ¥3,500。
          </p>
          <p className={styles.bodyText}>
            这样的票价值得先比较一下。Top Deck Tour 比白天的 SHIBUYA SKY 门票贵，高度只多约 20 米，最适合本来就是为了东京塔而来的人。相比之下，Main Deck 是市内最便宜的付费观景台，也是深夜仍能入场的最后一处。依据 tokyotower.co.jp，核实日期：{RECHECKED}。
          </p>
        </section>

        {/* 东京塔开放时间 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>东京塔开放时间</span>
          <h2 className={styles.sectionTitle}>东京塔的开放时间是几点到几点？</h2>
          <p className={styles.bodyText}>
            东京塔 Main Deck 每天 9:00–23:00 开放，最晚入场 22:30（人多时提前），Top Deck Tour 9:00–22:45，最晚入场 22:15。核实日期：{DEC5}。
          </p>
          <DeckTable
            head={["东京塔", "开放时间", "最晚入场时间", "成人"]}
            rows={[
              ["东京主要观景台中最晚入场", "—", "22:30（Main Deck）", "¥1,500"],
              ["Main Deck（150 米）", "9:00–23:00", "22:30，人多时提前", "¥1,500"],
              ["Top Deck Tour（150 米＋250 米）", "9:00–22:45", "22:15；天气不佳时可能暂停", "网上 ¥3,300／售票柜台 ¥3,500"],
              ["TOKYO DIAMOND TOUR（含休息室）", "12:00–18:00 每小时出发", "18:00 出发", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：2026-12-05。资料来源：
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>。
            票种与购票方式请看
            <Link href={PAGES.tower} style={LINK}>东京塔门票攻略（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京塔门票 →
            </KlookLink>
          </div>
        </section>

        {/* 免费 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>免费选择</span>
          <h2 className={styles.sectionTitle}>东京哪个观景台免费？</h2>
          <p className={styles.bodyText}>
            新宿的东京都厅免费、202 米；2026 年 11 月 30 日重新开放的文京区政府大楼 25 楼观景休息室（约 105 米，9:00–20:30）也免费（两者核实日期：{DEC5}），惠比寿花园广场大厦的 SKY LOUNGE 同样免费（核实日期：{RECHECKED}）。东京都厅不接受预约，官方页面指出入场要排队 20 到 30 分钟。新宿的东京都厅在 45 楼、202 米处设有展望室，免费入场。从这里能看到晴空塔和东京塔，这正是重点：原本可能要付费登上的两座塔，连同整片天际线都在眼前。东京西侧的全景很好，天气晴朗时可以看到富士山。
          </p>
          <p className={styles.bodyText}>
            需要注意的是开放规则，常有人因此白跑一趟。南展望室 9:30–22:00，最晚入场 21:30，每月第 1、第 3 个周二关闭；北展望室 9:30–17:30，最晚入场 17:00，每月第 2、第 4 个周一关闭。出发前请先确认出行日期开放的是哪一间。依据东京都网站，核实日期：{CHECKED}。
          </p>
        </section>

        {/* 其他观景台 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>其他观景台</span>
          <h2 className={styles.sectionTitle}>东京还有其他观景台吗？</h2>
          <p className={styles.bodyText}>
            有。<strong>麻布台之丘</strong>没有已确认的售票观景台。官方信息列出的是森 JP Tower 34 楼的 Hills House Sky Room Cafe &amp; Bar，9:00–21:00，不接受预约，能看到东京塔。这里更像是一家可以欣赏城市景色的咖啡馆。神谷町站 5 号出口直通。核实日期：{CHECKED}。Tokyo City View、惠比寿和文京区政府大楼在上方的替代选择表中。
          </p>
        </section>

        {/* 适合谁 */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>每个东京观景台适合什么样的人？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            按你想看的景色来选，而不是只看高度。以下是四处观景台各自适合的游客。
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            选好观景台后，确认出行日期：
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 SHIBUYA SKY 门票 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京晴空塔门票 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京塔门票 →
            </KlookLink>
          </div>
        </section>

        {/* 日落 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日落</span>
          <h2 className={styles.sectionTitle}>12 月 SHIBUYA SKY 的日落是几点？</h2>
          <p className={styles.bodyText}>
            东京的日落时间 12 月 1–13 日为 16:28，到 12 月 31 日为 16:37，因此约 15:30–16:00 进入 SHIBUYA SKY；15:00 起入场网上都是 ¥3,400，这些时段在入场日 2 周前开售后最先售罄。核实日期：{DEC5}。
          </p>
          <DeckTable head={["2026 年 12 月", "东京日落时间", "建议进入 SHIBUYA SKY 的时间"]} rows={decemberSunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            最近核实日期：2026-12-05。资料来源：
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>日本国立天文台，东京，2026 年 12 月</a>。
            入场时间是建议，不是运营方的规定。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>哪个观景台最适合看日落？</h3>
          <p className={styles.bodyText}>
            SHIBUYA SKY，四处之中唯一的露天屋顶，天气晴朗时西面可见富士山。在日落前 30 到 60 分钟入场，一次就能欣赏白天的城市风光、日落以及华灯初上的夜景。东京的日落时间一年之中相差约两个半小时，该订的时段随月份不同，但都属于 ¥3,400 的票价档。
          </p>
          <DeckTable head={["日期", "东京日落时间", "建议入场时间"]} rows={sunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            日落时间取自日本国立天文台 2026 年表格，核实日期：{CHECKED}。最早的日落是 12 月初约 16:28，最晚是 6 月下旬约 19:01。入场时间是本站的建议，不是运营方的规定。各时段的细节和各日期的开售时间，请看
            <Link href={PAGES.shibuya} style={LINK}>SHIBUYA SKY 门票</Link>。
          </p>
        </section>

        {/* 富士山 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山</span>
          <h2 className={styles.sectionTitle}>从哪个东京观景台能看到富士山？</h2>
          <p className={styles.bodyText}>
            晴空塔、SHIBUYA SKY 和东京都厅都列出天气晴朗时能看到富士山。寒冷月份机会最大：东京都厅指出 12 月到 2 月能看到的天数最多，晴空塔指出，在寒冷季节或清晨前往更容易看到富士山。
          </p>
          <p className={styles.bodyText}>
            东京都官方旅游网站把晴空塔的两层观景台和东京都厅列为富士山观景点。东京塔官网未提及能看到富士山，因此本页也不列入。任何观景台都无法保证某一天一定能看到。核实日期：{CHECKED}。
          </p>
        </section>

        {/* 雨天 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天气不佳</span>
          <h2 className={styles.sectionTitle}>SHIBUYA SKY 遇到下雨怎么办？</h2>
          <p className={styles.bodyText}>
            天气不佳或强风时屋顶可能关闭，入场后不退款。整个观景空间也可能因恶劣天气关闭，出发前请先查看天气预报。
          </p>
          <p className={styles.bodyText}>
            运营方的活动页面指出，屋顶关闭时，仍可前往室内的 SKY GALLERY 参观。其他观景台方面，晴空塔门票出票后或能见度不佳时都不退款，但 4 楼售票柜台出售加 ¥500 的当日票，适合天气预报不确定的时候。东京塔的室外楼梯在下雨或暴风时停止开放。东京都厅可能临时关闭。核实日期：{CHECKED}。
          </p>
        </section>

        {/* 购票 */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>东京的观景台需要提前购票吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            SHIBUYA SKY 的日落时段需要：成人票网上售罄时，售票柜台也没有票。晴空塔提前购票可以避开当天现场购票的 ¥500 加价。东京塔 Main Deck 和东京都厅不需要预约。
          </p>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 购买 SHIBUYA SKY 时段 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 购买东京晴空塔门票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="一天中的其他时间"
          heading="东京观景台前后还能安排什么？"
          intro="观景台只占一天中的 1 到 2 小时。下面三项涵盖白天、日落时段之后的晚上，以及从机场进入市区。"
          items={dayExtras}
        />
        <p className={styles.bodyText}>
          还在选住宿区域？请看
          <Link href={PAGES.whereToStay} style={LINK}>东京住宿区域比较（英文）</Link>。
        </p>

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="东京观景台常见问题" />

        <KlookTourPicks
          heading="值得一看的套票与交通票"
          intro="两组把观景台和其他项目搭配在一起的套票，加上往返之间的地铁通票。请打开页面查看所选日期的价格。"
          tours={comboTours}
        />

        <GygCompare
          slug={SLUG}
          heading="同样三处观景台在 GetYourGuide 上的页面"
          intro="SHIBUYA SKY 是这里唯一一处想要的时段真的会售罄的观景台，晴空塔和东京塔也都有升级票种，横向对比比逐一查看更容易。三处在 GetYourGuide 上都有各自的页面。"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-illumination-tours", title: "东京灯饰 2026：日期、时间与免费的灯饰（英文）" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "东京湾游船（2026）：屋形船与 Symphony 对比、时间和票价（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "东京塔门票（2026）：票价、Main Deck 与 Top Deck 对比及预订方式（英文）" },
            { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", title: "涩谷SKY门票 2026：价格、预约时间、日落时段" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", title: "teamLab Borderless（无界美术馆）门票（2026）：票价、时段预约与购票渠道" },
            { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>预订你的东京景色</h2>
            <p className={styles.ctaBannerDesc}>
              无论是涩谷的露天屋顶、晴空塔的最高景色，还是复古的东京塔，网上购票都能节省在入口的时间，并提前买到想要的时段。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                SHIBUYA SKY →
              </KlookLink>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                东京晴空塔 →
              </KlookLink>
              <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                东京塔 →
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoEntryTickets} label="三处都在 GetYourGuide →" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
