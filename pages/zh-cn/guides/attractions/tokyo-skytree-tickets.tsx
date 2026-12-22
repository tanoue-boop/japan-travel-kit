// 简体中文 edition of /guides/attractions/tokyo-skytree-tickets. Mirrors the English page
// block for block as of 2026-11-01 (same sections, tables, Klook / GetYourGuide CTAs and
// blocks in the same order); every figure comes from the English page or from
// lib/attraction-prices.ts — nothing was re-checked or added for this edition.
// R05 (2026-11-29): re-synced with the English rewrite — per-date weekday / weekend prices from
// lib/skytree-prices.ts (official web-ticket calendar, read 29 Nov 2026), the date-band table,
// the Fast Skytree Ticket section, the official crowd-forecast table, Skytree vs Tokyo Tower,
// the second Klook button (skytreeFastTicket), the rickshaw same-day card and the new
// five-question FAQPage. Figures as on the English page.
import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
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
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygTokyoSkytree } from "../../../../lib/gyg-links";
import {
  skytreeTicket,
  skytreeFastTicket,
  skytreeAquariumCombo,
  fujiHakoneDayTour,
  tokyoSightseeingBusTour,
  skytreeTripPrep,
  skytreeSameDayCards,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import {
  CROWD_HOURS,
  GALLERIA_ADD_ON,
  DEC_SUNSET,
  HOURS_ON_CHECK,
  LOWEST,
  NAOJ_DEC_SUNSET_URL,
  ON_SITE_FEE,
  PEAK,
  SHOULDER,
  SKYTREE_CONGESTION_URL,
  SKYTREE_FAQ_URL,
  SKYTREE_PRICES_CHECKED,
  SKYTREE_TIMELINE_URL,
  SKYTREE_WEB_TICKET_URL,
  WEEKDAY,
  WEEKDAY_LOW,
  WEEKEND,
  yen,
} from "../../../../lib/skytree-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const ROUTE = "/zh-cn/guides/attractions/tokyo-skytree-tickets";
// Re-synced with the English guide on 2026-11-10 (answer-first opening, question headings,
// hours and cancellation table, three FAQs). Figures from lib/attraction-prices.ts and
// en.tokyo-skytree.jp, read 10 Nov 2026.
// R02 (19 Nov 2026): re-synced with the English rewrite — answer-first body paragraph, the
// weekday / weekend price table, the 350 vs 450 table, the Skytree vs Shibuya Sky vs Tokyo
// Tower table and the five-question FAQPage. Figures as on the English page.
// C01 (23 Nov 2026): 5 impressions at 6.6, 0 clicks. The two decks and both prices lead the title.
// R05 (29 Nov 2026): title and description follow the English "Price, 350 vs 450 & Fast Ticket".
// R01 (8 Dec 2026): "which ticket to buy", as on the English page; H1 now renders TITLE.
const TITLE = "东京晴空塔门票2026｜350与450价格对比・在哪买";
// 22 Dec 2026 (task jtk-20261222-C01): the title has changed five times, so it stays. The H1 (and headline)
// put the official weekday prices after the same opening words, and the description leads with "门票票价".
const H1 = `东京晴空塔门票2026｜350米工作日${yen(WEEKDAY.deck)}、450米套票${yen(WEEKDAY.combo)}・在哪买`;
const DESC = `东京晴空塔门票票价2026：350米工作日${yen(WEEKDAY.deck)}／周末${yen(WEEKEND.deck)}，350＋450米套票${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}，当天加¥${ON_SITE_FEE}。附该买哪种票的对比表。`;

const LOCALE = "zh-cn" as const;
const P = PRICES.tokyoSkytree;
const CHECKED = dateLabel(P.checked, LOCALE);
const FREE = priceLabel("Free", LOCALE);

const SKYTREE_URL = klookFor(skytreeTicket.url, LOCALE);
const SKYTREE_FAST_URL = klookFor(skytreeFastTicket.url, LOCALE);

// Official sources, as on the English page (R05, 29 Nov 2026).
const SKYTREE_TICKET_URL = "https://en.tokyo-skytree.jp/ticket/";
const SKYTREE_HOURS_URL = "https://en.tokyo-skytree.jp/open-hours/day_hours/";
const TOKYO_TOWER_FEE_URL = "https://www.tokyotower.co.jp/fee/";
const SHIBUYA_SKY_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);

const NOT_SOLD = "不单独销售";
const plusFee = (n: number) => yen(n + ON_SITE_FEE);

// R05: real weekday / weekend figures from the official web-ticket calendar, as on the English page.
const priceRows = [
  {
    ticket: "结论：350 米＋450 米套票线上购买，成人",
    weekday: `${yen(WEEKDAY.combo)}（部分日期 ${yen(WEEKDAY_LOW.combo)}）`,
    weekend: yen(WEEKEND.combo),
    sameDay: `工作日 ${plusFee(WEEKDAY.combo)}／周末 ${plusFee(WEEKEND.combo)}`,
  },
  {
    ticket: "350 米天望甲板 — 成人（15 岁以上）",
    weekday: `${yen(WEEKDAY.deck)}（部分日期 ${yen(WEEKDAY_LOW.deck)}）`,
    weekend: yen(WEEKEND.deck),
    sameDay: `工作日 ${plusFee(WEEKDAY.deck)}／周末 ${plusFee(WEEKEND.deck)}`,
  },
  {
    ticket: "350 米天望甲板 — 儿童（6～14 岁）",
    weekday: `${yen(WEEKDAY.deckChild)}（${yen(WEEKDAY_LOW.deckChild)}）`,
    weekend: yen(WEEKEND.deckChild),
    sameDay: `${plusFee(WEEKDAY.deckChild)}／${plusFee(WEEKEND.deckChild)}`,
  },
  {
    ticket: "350 米＋450 米套票 — 儿童（6～14 岁）",
    weekday: `${yen(WEEKDAY.comboChild)}（${yen(WEEKDAY_LOW.comboChild)}）`,
    weekend: yen(WEEKEND.comboChild),
    sameDay: `${plusFee(WEEKDAY.comboChild)}／${plusFee(WEEKEND.comboChild)}`,
  },
  {
    ticket: "旺季日期（12 月 26 日–1 月 3 日、1 月 9–10 日）— 成人",
    weekday: `${yen(PEAK.deck)}（350 米）／${yen(PEAK.combo)}（套票）`,
    weekend: `${yen(PEAK.deck)}／${yen(PEAK.combo)}`,
    sameDay: `${plusFee(PEAK.deck)}／${plusFee(PEAK.combo)}`,
  },
  { ticket: "现场加购 450 米天望回廊 — 成人", weekday: NOT_SOLD, weekend: NOT_SOLD, sameDay: `${yen(GALLERIA_ADD_ON.adult)}（无服务费）` },
  { ticket: "现场加购 450 米天望回廊 — 儿童", weekday: NOT_SOLD, weekend: NOT_SOLD, sameDay: `${yen(GALLERIA_ADD_ON.child)}（无服务费）` },
  { ticket: "5 岁以下", weekday: FREE, weekend: FREE, sameDay: FREE },
];

// Date bands, 29 Nov 2026 – 31 Jan 2027, official web-ticket calendar read 29 Nov 2026.
const dateRows = [
  { dates: "结论：工作日最便宜", deck: `${yen(WEEKDAY_LOW.deck)}–${yen(WEEKDAY.deck)}`, combo: `${yen(WEEKDAY_LOW.combo)}–${yen(WEEKDAY.combo)}` },
  { dates: "大多数工作日（周一至周五）", deck: yen(WEEKDAY.deck), combo: yen(WEEKDAY.combo) },
  { dates: "12 月 9 日、16 日，1 月 7 日、12 日", deck: yen(WEEKDAY_LOW.deck), combo: yen(WEEKDAY_LOW.combo) },
  { dates: "周六、周日，12 月 25 日，1 月 11 日", deck: yen(WEEKEND.deck), combo: yen(WEEKEND.combo) },
  { dates: "12 月 23–24 日，1 月 4–6 日", deck: yen(SHOULDER.deck), combo: yen(SHOULDER.combo) },
  { dates: "12 月 26 日–1 月 3 日，1 月 9–10 日", deck: yen(PEAK.deck), combo: yen(PEAK.combo) },
  { dates: "2027 年 2 月（2 月 3 日最便宜；周五和节假日较贵）", deck: `${yen(LOWEST.deck)}～${yen(WEEKEND.deck)}`, combo: `${yen(LOWEST.combo)}～${yen(WEEKEND.combo)}` },
];

const floorRows = [
  { item: "结论", deck: "只看风景就已经足够", galleria: "如果登高本身就是目的就值得；请在套票里一起买" },
  { item: "高度", deck: "340、345、350 三个楼层", galleria: "445 和 450 两个楼层；最高点 451.2 米（Sorakara Point）" },
  { item: "怎么进入", deck: "每张门票都包含", galleria: "从 350 米观景台乘坐天望回廊专用电梯（Tembo Shuttle）；须先有天望甲板门票" },
  {
    item: "成人票价（线上）",
    deck: `工作日 ${yen(WEEKDAY.deck)}／周末 ${yen(WEEKEND.deck)}`,
    galleria: `套票多 ${yen(WEEKDAY.combo - WEEKDAY.deck)}（${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}），或当天加购多 ${yen(GALLERIA_ADD_ON.adult)}`,
  },
  { item: "景观", deck: "360 度玻璃观景台俯瞰东京", galleria: "从 445 米缓缓升至 450 米的倾斜玻璃回廊；不可再次入场" },
  { item: "拥挤与售罄", deck: "依官方拥挤预测，每天 17:00–19:00 最拥挤", galleria: "当天加购可能因人数限制暂停销售；套票已包含入场资格" },
  { item: "当天服务费", deck: `柜台和售票机每张加 ${yen(ON_SITE_FEE)}`, galleria: "加购不收服务费" },
];

// R05: Skytree vs Tokyo Tower, price for price, as on the English page (Tokyo Tower from
// tokyotower.co.jp/fee/, read 29 Nov 2026).
const vsTowerRows = [
  { item: "结论", skytree: "更高，工作日贵 ¥700", tower: "更便宜、开放到更晚、不用预约" },
  { item: "较低的观景台，成人", skytree: `工作日 ${yen(WEEKDAY.deck)}／周末 ${yen(WEEKEND.deck)}（350 米）`, tower: "Main Deck（150 米）¥1,500，每天同价" },
  { item: "两层观景台，成人", skytree: `${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}（350 米＋450 米）`, tower: "Top Deck Tour（150 米＋250 米）网购 ¥3,300／柜台 ¥3,500" },
  { item: "当天购票", skytree: `每张加 ${yen(ON_SITE_FEE)}`, tower: "Main Deck 同价；Top Deck 柜台加 ¥200" },
  { item: "儿童", skytree: `${yen(WEEKDAY.deckChild)}／${yen(WEEKEND.deckChild)}（6～14 岁）；5 岁以下免费`, tower: "高中生 ¥1,200；小学生、初中生 ¥900；4 岁起 ¥600" },
  { item: "最晚入场", skytree: `${HOURS_ON_CHECK.last}（2026 年 11 月 29 日；按日期设定）`, tower: "Main Deck 22:30，Top Deck Tour 22:15" },
];

const towerRows = [
  {
    deck: "结论",
    price: "想登得更高就选晴空塔，想在露天看日落就选 SHIBUYA SKY，想要票价最低、入场时间最晚的观景台，就选东京塔",
    hours: "",
    sunset: "",
  },
  {
    deck: "东京晴空塔（350 米／450 米）",
    price: `${yen(WEEKDAY.deck)}／${yen(WEEKEND.deck)}（350 米，工作日／周末）；${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}（350 米＋450 米）；当天购票加 ¥500`,
    hours: `${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}，最晚入场 ${HOURS_ON_CHECK.last}（2026 年 11 月 29 日；按日期变动）`,
    sunset: `室内玻璃窗后；2026 年 11 月 29 日日落 ${HOURS_ON_CHECK.sunset}`,
  },
  {
    deck: "SHIBUYA SKY（229 米屋顶）",
    price: `线上 ${priceLabel(PRICES.shibuyaSky.adult, LOCALE)}（15:00 前／15:00 起）`,
    hours: "10:00–22:30，最晚入场 21:20",
    sunset: "露天；日落时段属于较高的价位档",
  },
  {
    deck: "东京塔（150 米／250 米）",
    price: "Main Deck ¥1,500；Top Deck Tour 网购 ¥3,300／柜台 ¥3,500",
    hours: "Main Deck 9:00–23:00，最晚入场 22:30",
    sunset: "室内观景台；三者中开放到最晚",
  },
];

// Same rows as the English guide's visitRows (hours and crowd rows as of 29 Nov 2026).
const visitRows = [
  { item: "开放时间（2026 年 11 月 29 日）", detail: "9:00–22:00（延长营业），最晚入场 21:00；11 月 10 日和 19 日为 10:00–22:00。开放时间按日期公布，可能不经通知变更；最晚入场一律为闭馆前 1 小时。" },
  { item: "更改日期或时段", detail: "不能更改。须取消后重新购买；套票与天望甲板门票之间互换也一样。" },
  { item: "退票手续费（官方线上票）", detail: "参观日 31 天前及更早 0%，30 天前起至入场时间 20%，入场时间后 100%。购买后 59 分钟内取消免手续费。" },
  { item: "当天现场购票", detail: "4 楼售票柜台和售票机，每张加 ¥500。能买到的时段视当天情况而定，可能需要排队。" },
  { item: "天望回廊（450 米）", detail: "445–450 米，最高点 451.2 米（Sorakara Point）。从 350 米乘天望回廊专用电梯上去；当天加购可能因人数限制暂停销售。" },
  { item: "人少与人多的时段", detail: "21:00 以及周二至周四的 10:00 人最少；每天 17:00–19:00 最拥挤，周末从 11:00 起就人多——依官方拥挤预测页（2026 年 11 月 29 日）。" },
  { item: "最近车站", detail: "东京晴空塔站（东武晴空塔线）、押上站（半藏门线等）。从浅草约 5 分钟，从东京站约 20 分钟。" },
];

const whoFor = [
  {
    title: "以下情况只买 350 米天望甲板就够了",
    desc: `如果只是想看东京全景，就不需要加购。350 米天望甲板是由三个楼层组成的主观景台，光是这里就已经能俯瞰整个关东平原。线上预订成人大多数工作日 ${yen(WEEKDAY.deck)}，周末 ${yen(WEEKEND.deck)}。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h-6l3-7z" />
        <line x1="12" y1="9" x2="12" y2="21" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </svg>
    ),
  },
  {
    title: "以下情况适合加购 450 米天望回廊",
    desc: `如果登高本身就是此行的目的。450 米处是 Tembo Galleria（天望回廊），一条沿玻璃幕墙螺旋上升的空中回廊，通往塔内游客能到达的最高点。线上套票工作日 ${yen(WEEKDAY.combo)}、周末 ${yen(WEEKEND.combo)}；当天在 350 米天望甲板门票基础上加购，成人要再付 ¥1,400。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l8-16 8 16" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
  {
    title: "以下情况适合选择晚间时段",
    desc: "比起远处的地平线，你更想看夜景。2026 年 11 月 29 日观景台营业到 22:00，最后入场 21:00；官方拥挤预测把工作日 21:00 这一小时列为全天人最少的时段。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "订票前先决定只买 350 米天望甲板还是买套票",
    desc: `在线上套票里，450 米天望回廊只多 ¥1,200（工作日 ${yen(WEEKDAY.combo)} 对 ${yen(WEEKDAY.deck)}），比当天在 350 米天望甲板门票上加购的 ¥1,400 便宜。只要你有可能想登上天望回廊，最好一开始就购买套票。`,
  },
  {
    title: "线上预订指定日期的门票",
    desc: `官方网上购票网站按日期定价：大多数工作日 ${yen(WEEKDAY.deck)}／${yen(WEEKDAY.combo)}，周末 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}，新年期间 ${yen(PEAK.deck)}／${yen(PEAK.combo)}。当天在 4 楼售票柜台或售票机购买，每张票要另加 ¥500 服务费——这是提前订票最明确的理由。核查日 2026 年 12 月 8 日。`,
  },
  {
    title: "如果使用境外发行的信用卡，就通过票务平台购买",
    desc: "Klook 销售指定时段门票，有中文下单界面、提供电子票，可以减少游客在日本景点官网购票时遇到的支付失败或语言不通等问题。同一个商品页里也有 350 米＋450 米观景台套票。",
  },
  {
    title: "查询参观当天的营业时间，不要只看通用时间",
    desc: `晴空塔公布的是每日营业时间表，官网也明确写着「营业时间可能不经预告变更」，最后入场为闭馆前一小时。2026 年 11 月 29 日观景台的营业时间是 ${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}（延长营业），最后入场 ${HOURS_ON_CHECK.last}。`,
  },
];

// The five questions in FAQPage (task-jtk-20261129-R05), as on the English page. The older
// answers stay on the page under 更多问题 but are not in the structured data.
const faqItems: FaqItem[] = [
  {
    q: "2026 年东京晴空塔门票多少钱？",
    a: `依官网 2026 年 12 月和 2027 年 1 月的网上购票日历，线上预订成人票：350 米天望甲板（Tembo Deck）大多数工作日 ${yen(WEEKDAY.deck)}，加上 450 米天望回廊（Tembo Galleria）的套票 ${yen(WEEKDAY.combo)}；周末分别为 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}。少数工作日为 ${yen(WEEKDAY_LOW.deck)}／${yen(WEEKDAY_LOW.combo)}，12 月 26 日–1 月 3 日为 ${yen(PEAK.deck)}／${yen(PEAK.combo)}。6～14 岁儿童半价，5 岁以下免费。当天在塔内购票每张加 ¥500。核查日 2026 年 12 月 8 日。`,
  },
  {
    q: "450 米天望回廊值得去吗？",
    a: `如果你主要是为了体验更高的观景高度，就值得：这里多了一条位于 445–450 米的倾斜玻璃空中回廊，最高点 451.2 米；线上套票比只买天望甲板多 ¥1,200（成人工作日 ${yen(WEEKDAY.combo)} 对 ${yen(WEEKDAY.deck)}）。如果只是想看风景，350 米天望甲板已经足够。拿不定主意就买套票：当天加购 450 米要 ¥1,400，而且官网表示这项销售可能因人数限制暂停。核查日 2026 年 12 月 8 日。`,
  },
  {
    q: "东京晴空塔门票该网上买还是现场买？",
    a: "网上买。当天在 4 楼售票柜台或售票机购买，每张票要加 ¥500 服务费——一家四口就是 ¥2,000——而且官网说明当天能买到的时段视当天情况而定。线上预订指定日期和时段的门票，可以同时省掉服务费和柜台排队。注意更改规则：官方门票不能更改，只能取消；参观日 31 天前及更早取消免费，30 天前起收 20%。核查日 2026 年 12 月 8 日。",
  },
  {
    q: "12 月想在东京晴空塔看日落，几点去最好？",
    a: `工作日 15:30～16:00 入场。东京 12 月 1～13 日的日落为 ${DEC_SUNSET.early}、20 日 ${DEC_SUNSET.mid}、31 日 ${DEC_SUNSET.late}（日本国立天文台），官方拥挤预测把每天 17:00–19:00 列为最拥挤，周五和周末从 16:00 起就人多；人最少的是 21:00，以及周二至周四的 10:00。2026 年 12 月 8 日观景台营业 10:00–22:00、最晚入场 21:00；开放时间按日期设定，请查看你参观当天的时间。`,
  },
  {
    q: "东京晴空塔有 Fast Skytree Ticket 或优先入场吗？",
    a: "没有。官网 FAQ 写明「We do not offer priority admission」（不提供优先入场），官方大事记也说明 2015 年 2 月 19 日起面向外国游客销售的 Fast Skytree Ticket 目前已停售。Klook 仍以「Fast Ticket」的名称销售 350 米＋450 米门票，请把它当作普通套票。想少排队，就线上预订指定时段的门票，可以省去 4 楼售票处的排队和 ¥500 服务费。核查日 2026 年 12 月 8 日。",
  },
];

const moreQuestions: FaqItem[] = [
  {
    q: "东京晴空塔和 SHIBUYA SKY 选哪个？",
    a: `想登得更高、看得更远，就选晴空塔——350 米和 450 米观景台都在室内玻璃窗后，成人工作日 ${yen(WEEKDAY.deck)}。要在涩谷十字路口上方 229 米的露天屋顶看日落选 SHIBUYA SKY，线上 ${priceLabel(PRICES.shibuyaSky.adult, LOCALE)}，按入场时段而定。第一次去、天气晴朗、只能选一个的话，晴空塔的全景更开阔；想拍出让人一眼就认出拍摄地点的照片，选 SHIBUYA SKY。晴空塔票价核查日 2026 年 12 月 8 日；SHIBUYA SKY ${SHIBUYA_SKY_CHECKED}。`,
  },
  {
    q: "东京晴空塔比东京塔贵吗？",
    a: `贵。东京塔 Main Deck（150 米）成人每天都是 ¥1,500；晴空塔天望甲板（350 米）线上大多数工作日 ${yen(WEEKDAY.deck)}、周末 ${yen(WEEKEND.deck)}。两层观景台都去的话，东京塔 Top Deck Tour 网购 ¥3,300，晴空塔套票 ${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}。核查日 2026 年 12 月 8 日。`,
  },
  {
    q: "350 米和 450 米观景台有什么区别？",
    a: "350 米处是 Tembo Deck（天望甲板），这是一个由三个楼层组成的主观景台，所有门票均包含该区域。450 米处是 Tembo Galleria（天望回廊），一条沿玻璃幕墙螺旋上升的空中回廊，通往塔内游客能到达的最高点。450 米天望回廊不能单独参观：必须先有 350 米天望甲板的门票，要么买线上套票，要么在现场售票机加购（成人 ¥1,400）。",
  },
  {
    q: "450 米天望回廊的门票可以在网上买吗？",
    a: `不能单独购买天望回廊门票。官网只把 450 米天望回廊放在套票里销售；如果你持 350 米天望甲板门票，到现场才决定加购，就在馆内售票机购买，成人 ¥1,400、6～14 岁儿童 ¥700。线上买套票更划算——成人工作日 ${yen(WEEKDAY.combo)}，而分两次买是 ${yen(WEEKDAY.deck)} 再加 ¥1,400。核查日 ${CHECKED}。`,
  },
  {
    q: "东京晴空塔的营业时间是几点到几点？",
    a: `晴空塔采用每日营业时间表，而不是一张固定时间表，官网也注明「营业时间可能不经预告变更」，最后入场为闭馆前一小时。2026 年 11 月 29 日观景台营业时间为 9:00–22:00（延长营业），最后入场 21:00。如果打算以晴空塔为中心安排晚上的行程，请先按参观日期查一下日历。核查日 ${CHECKED}。`,
  },
  {
    q: "在东京晴空塔能看到富士山吗？",
    a: "天气晴朗时能看到——而且由于高度最高，在东京各观景台中，从这里看到富士山的机会最大。能见度完全取决于天气，凉爽干燥的月份和一天中较早的时段通常更好。但任何一天都无法保证一定能看到，如果你专门为了看富士山而购买套票，这一点值得先记住。",
  },
  {
    q: "怎么去东京晴空塔？",
    a: "塔就建在东武晴空塔线的「东京晴空塔站」和「押上站」上方；押上站有东京地铁半藏门线、都营浅草线和京成押上线。东京地铁通票适用于押上站，所以如果你已经有这张票，坐过去不用额外花钱。坐浅草线到浅草只有两站，两个地方很容易安排在同一个下午。",
  },
  {
    q: "东京晴空塔门票可以改日期或时段吗？",
    a: `不能。官网说明，已购买的门票无法更改，要换日期、时段或门票类型，必须取消后重新购买。官方线上票在参观日 31 天前及更早取消免手续费，30 天前起至入场时间收 20%，入场时间后不能取消；购买后 59 分钟内取消也不收费。通过旅行社或票务平台购买的门票，按该卖家的规定处理。核查日 ${CHECKED}。`,
  },
  {
    q: "东京晴空塔儿童票适用几岁？",
    a: `儿童票适用 6～14 岁（初中生及以下）。15 岁起（含高中生）为成人票，5 岁以下免费。核查日 ${CHECKED}。`,
  },
  {
    q: "450 米天望回廊当天会卖完吗？",
    a: `可能暂停销售。天望回廊加购票于当天在 350 米天望甲板内的售票机购买，官网提示可能因人数限制而暂停销售。线上购买的套票，已在你预约的时段包含 450 米入场。核查日 ${CHECKED}。`,
  },
];

// The English page's Around-the-tower block, same four products in the same order.
const tripPrepItems = [
  withKlookLocale(skytreeTripPrep[0], LOCALE, {
    label: "上野／浅草周边酒店",
    ctaLabel: "在 Klook 查看上野和浅草的酒店 →",
    why: "与晴空塔位于同一侧河岸：上野在山手线上，银座线从上野直达浅草，押上再坐浅草线两站就到——看完晚场夜景，不必穿过大半个东京市区返回酒店。",
  }),
  withKlookLocale(skytreeTripPrep[1], LOCALE, {
    label: "浅草 Kimono Yae 和服租赁",
    ctaLabel: "查看浅草和服租赁 →",
    why: "可以安排在同一天的白天，距离晴空塔只有两站路：店就在雷门旁边，商品页要求 17:30 前归还——正好排在晚场晴空塔之前，不会与晴空塔的参观时间冲突。",
  }),
  withKlookLocale(skytreeTripPrep[2], LOCALE, {
    label: "东京随上随下观光巴士（Skyhop Bus）",
    ctaLabel: "查看露天巴士票 →",
    why: "露天双层观光巴士的随上随下通票，线路包含浅草——如果当天行程既有浅草寺又有晴空塔，比每段都单独买地铁票更合适。",
  }),
  withKlookLocale(skytreeTripPrep[3], LOCALE, {
    label: "东京地铁通票（24／48／72小时）",
    ctaLabel: "查看地铁通票 →",
    why: "押上是半藏门线和都营浅草线的地铁站，所以 24、48 或 72 小时的东京地铁及都营通票本身就适用于去晴空塔的路程——之后去浅草寺的两站也包含在内。",
  }),
];

// P01 (14 Nov 2026): the same-day cards under the main CTA, as on the English page. The pass
// reuses the label below; the Around-the-tower block drops it so it is not listed twice.
// R05 (29 Nov 2026): index 4 (Asakusa rickshaw) added; rendered in the English order
// [1, 4, 2, 0, 3] — kimono, rickshaw, subway pass, walking tour, cruise.
const localizedSameDayCards: KlookSameDayCard[] = [
  withKlookLocale(skytreeSameDayCards[0], "zh-cn", {"kind":"导览","label":"浅草、浅草寺半日徒步导览","ctaLabel":"查看浅草步行导览 →","why":"由英语导游带领，步行游览雷门、仲见世商店街和浅草寺；从晴空塔所在的押上站坐浅草线，两站就到。"}),
  withKlookLocale(skytreeSameDayCards[1], "zh-cn", {"kind":"和服","label":"和服租赁＋发型设计（爱和服 浅草1号店）","ctaLabel":"查看浅草和服租赁 →","why":"提供发型设计服务，和服租赁时长为 6 小时；店铺位于浅草，距离晴空塔两站路。"}),
  { ...withKlookLocale(skytreeSameDayCards[2], "zh-cn"), label: tripPrepItems[3].label, ctaLabel: tripPrepItems[3].ctaLabel, kind: "票券", why: "押上站有半藏门线和都营浅草线，用 24／48／72 小时通票就能往返晴空塔和浅草。" },
  withKlookLocale(skytreeSameDayCards[3], "zh-cn", {"kind":"游船","label":"浅草－台场游船（东京水边线）","ctaLabel":"查看隅田川游船 →","why":"从晴空塔对岸的浅草出发，沿隅田川乘船前往台场——看完观景台后的下一站。"}),
  withKlookLocale(skytreeSameDayCards[4], "zh-cn", {"kind":"导览","label":"浅草人力车观光（えびす屋 Ebisuya）","ctaLabel":"查看浅草人力车 →","why":"从雷门出发、经过浅草寺的人力车观光，30 分钟到 2 小时；从晴空塔坐浅草线两站就到。"}),
  withKlookLocale(skytreeSameDayCards[5], "zh-cn", {"kind":"eSIM","label":"日本 eSIM（Klook）","ctaLabel":"查看 Klook 日本 eSIM →","why":"晴空塔门票是指定入场时段的电子票。从机场起就有流量，二维码、去押上的地图和天气都能在手机上查看。"}),
];
// R01 (8 Dec 2026): eSIM card (index 5) closes the block, as on the English page.
const sameDayCards = [1, 4, 2, 0, 3, 5].map((i) => localizedSameDayCards[i]);

const SKYTREE_CANCEL_URL = "https://en.tokyo-skytree.jp/ticket/cancel/";

// R01 (8 Dec 2026): ticket types side by side, the same rows as the English page.
const ticketTypeRows = [
  {
    ticket: "结论：天望甲板（350 米），线上，工作日",
    price: `${yen(WEEKDAY.deck)}（少数日期 ${yen(WEEKDAY_LOW.deck)}）`,
    slot: "订票时指定日期和入场时段",
    cancel: "不能更改；31 天前及更早免费取消，30 天前起 20%",
    bestFor: "大多数第一次去的人：花最少的钱看 360° 全景",
  },
  {
    ticket: "套票：天望甲板＋天望回廊（350＋450 米），线上",
    price: `工作日 ${yen(WEEKDAY.combo)}／周末 ${yen(WEEKEND.combo)}`,
    slot: "指定日期和入场时段",
    cancel: "同官方规定",
    bestFor: "以高度为目的；450 米只加 ¥1,200（当天加购为 ¥1,400）",
  },
  {
    ticket: "当日票（4 楼柜台、售票机）",
    price: `线上票价＋¥500（350 米 ${plusFee(WEEKDAY.deck)}／${plusFee(WEEKEND.deck)}）`,
    slot: "只有当天剩余时段；可能要排队",
    cancel: "当场入场用",
    bestFor: "晴天临时决定",
  },
  {
    ticket: "Fast Skytree Ticket（优先入场）",
    price: "已停售",
    slot: "—",
    cancel: "—",
    bestFor: "已停售；官网 FAQ 表示没有优先入场",
  },
  {
    ticket: "代售电子票（Klook 等）",
    price: "请看商品页",
    slot: "结账时选日期和时段（与官方相同）",
    cancel: "按代售商规定，不是官方的 31 天规则",
    bestFor: "中文结账界面、境外信用卡",
  },
];
const aroundTowerItems = tripPrepItems.filter((item) => !sameDayCards.some((card) => card.url === item.url));

const tourPicks = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "东京晴空塔＋墨田水族馆套票",
    desc: "一张票包含观景台和位于塔下东京晴空街道（Tokyo Solamachi）内的墨田水族馆",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "东京观光巴士一日游",
    desc: "巴士观光行程，途经皇居外苑、浅草和东京晴空塔，提供多语种语音导览",
  }),
  withKlookLocale(fujiHakoneDayTour, LOCALE, {
    title: "富士山＋箱根一日游",
    desc: "富士山五合目搭配箱根火山区和芦之湖，从东京出发当天往返",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京晴空塔门票" }];

const CROWD_DAYS = ["时段", "周一", "周二", "周三", "周四", "周五", "周六", "周日／节假日"];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function CnTokyoSkytreePage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: H1,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            官方日期日历上的工作日与周末票价、350 米天望甲板与 450 米天望回廊的对比、Fast Skytree Ticket
            现在怎么样了，以及官方拥挤预测标出的最拥挤时段。
          </p>
          <div className={styles.heroBadges}>
            {["官方按日期票价", "350 米 vs 450 米", "拥挤预测"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* R01 (8 Dec 2026): the answer in the first body paragraph, ahead of the boxes */}
        <p className={styles.bodyText}>
          <strong>
            东京晴空塔门票 2026 年票价：线上预订指定日期和时段时，成人（15 岁以上，含高中生）350 米天望甲板（Tembo Deck）工作日{" "}
            {yen(WEEKDAY.deck)}、周末 {yen(WEEKEND.deck)}，加上 450 米天望回廊（Tembo Galleria）的套票 {yen(WEEKDAY.combo)}／
            {yen(WEEKEND.combo)}；6～14 岁（小学生、初中生）半价，为 {yen(WEEKDAY.deckChild)}／{yen(WEEKEND.deckChild)}、套票{" "}
            {yen(WEEKDAY.comboChild)}／{yen(WEEKEND.comboChild)}（官网购票日历，2026 年 12 月 8 日核查）。
          </strong>
          当天在塔内购票每张贵 ¥500，Fast Skytree Ticket 也已停售。对大多数人来说，最合适的是工作日线上购买 350 米天望甲板；只有登上
          450 米本身就是目的时才选套票。
        </p>

        {/* R01: the ticket-type comparison, bottom line first */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>选票</span>
          <h2 className={styles.sectionTitle}>东京晴空塔门票该买哪一种？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            工作日线上购买天望甲板（350 米）、成人 {yen(WEEKDAY.deck)}，适合大多数人；其他选项要么更贵，要么没有比官方线上票多出什么。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种", "成人票价（官方）", "日期和时段", "更改／取消", "适合谁"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketTypeRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.slot}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">官网购票日历</a>、
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>、
            <a href={SKYTREE_CANCEL_URL} target="_blank" rel="noopener">{SKYTREE_CANCEL_URL}</a>、
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>。门票页的「¥1,800 起／¥3,000
            起」是日历上最便宜的日期（只有 2027 年 2 月 3 日）；12 月工作日为 {yen(WEEKDAY_LOW.deck)}～{yen(WEEKDAY.deck)}。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 米，成人，工作日／周末</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.deck)}／{yen(WEEKEND.deck)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 米＋450 米套票</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>当天购票</p>
                <p className={styles.verdictStatValue}>每张多 ¥500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>优先入场／Fast Ticket</p>
                <p className={styles.verdictStatValue}>不提供</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>结论：</strong>线上预订指定日期的门票。晴空塔当天售票柜台每张票收 ¥500 服务费，
              所以提前订票可以省下官网明确标明的服务费。如果你可能也想登上 450 米的天望回廊，
              最好一开始就购买套票——套票里只多 ¥1,200，当天到现场再加购则要 ¥1,400。票价来自官方日期日历，2026 年 12 月 8 日查看。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看东京晴空塔门票 →
              </KlookLink>
              <KlookLink href={SKYTREE_FAST_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                Klook 的 350 米＋450 米「Fast Ticket」商品 →
              </KlookLink>
              <GygCompareButton slug="zh-cn-tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>

        {/* R05: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTAs; the
            20% eSIM card follows. */}
        <KlookSameDayCards heading="晴空塔同一天还能预订什么？" cards={sameDayCards} />

        <BookingEsimCard />

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概览<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京晴空塔门票包含哪些区域？</h2>
          <p className={styles.bodyText}>
            本文介绍东京晴空塔的门票类型、价格及预订方式；如果还在决定上哪座观景台，
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks">东京观景台对比</Link>
            将晴空塔与 SHIBUYA SKY、东京塔及免费的东京都厅展望室放在一起对比。东京晴空塔有两个不同高度的观景区域，门票分开出售。<strong>350 米</strong>处是 Tembo Deck（天望甲板），这是一个由三个楼层组成的观景台，所有门票均包含该区域。<strong>450 米</strong>处是 Tembo Galleria（天望回廊），一条沿玻璃幕墙螺旋上升的空中回廊，
            通往游客在塔内可以到达的最高点。该区域不能单独购票参观。
          </p>
          <p className={styles.bodyText}>
            游客最容易混淆的是这两个观景区域的购票方式：票价会因提前在网上购买套票，还是当天现场分别购票而不同。
            下表对比了这两种购票方式。
          </p>
        </section>

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>门票价格<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>2026 年东京晴空塔门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人 350 米天望甲板大多数工作日 {yen(WEEKDAY.deck)}、周末 {yen(WEEKEND.deck)}；加上 450 米天望回廊的套票为{" "}
            {yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}；6～14 岁儿童半价。在塔内现场购票每张加 ¥500。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["门票类型", "网上购票（工作日）", "网上购票（周末／节假日）", "当天在塔内现场"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.weekday}</td>
                      <td className={styles.tdPrice}>{row.weekend}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">官方网上购票网站（日期日历）</a>{" "}
            和 <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>。票价适用于 2026 年 12 月至
            2027 年 1 月；门票页写的「¥1,800 起／¥3,000 起」，在 12 月 8 日核查的日历上只适用于 2027 年 2 月 3 日。¥500
            现场服务费按每张票收取，4 楼售票柜台和售票机都适用；450 米天望回廊加购票不收服务费。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            你参观那天晴空塔门票多少钱（2026 年 12 月–2027 年 2 月）？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            工作日最便宜：350 米天望甲板大多数工作日 {yen(WEEKDAY.deck)}，有四天为 {yen(WEEKDAY_LOW.deck)}；12 月 26 日至 1 月 3 日则为{" "}
            {yen(PEAK.deck)}。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["日期", "天望甲板（350 米），成人", "350 米＋450 米套票，成人"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateRows.map((row, i) => (
                    <tr key={row.dates} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.deck}</td>
                      <td className={styles.tdPrice}>{row.combo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_WEB_TICKET_URL}</a>。
            线上、指定日期和时段的票价；儿童（6～14 岁）为成人半价。2027 年 2 月在 11 月 29 日之后开售，12 月 8 日核查时从 2 月 3 日的 {yen(LOWEST.deck)} 到周末和 2 月 11、23 日的 {yen(WEEKEND.deck)}。
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>选哪种票<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>450 米天望回廊值得去吗？（350 vs 450）</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有登高本身就是目的时才值得：无论哪天，成人套票都比只买天望甲板贵 ¥1,200（工作日 {yen(WEEKDAY.combo)} 对{" "}
            {yen(WEEKDAY.deck)}），从 350 米继续登上位于 445–450 米的玻璃回廊，最高点 451.2 米。如果拿不定主意，就直接在网上购买套票——当天再加购 450 米要
            ¥1,400，而且官网表示这项销售可能因人数限制暂停。
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "天望甲板（350 米）", "天望回廊（450 米）"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {floorRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.galleria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginBottom: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>{" "}
            （加购及人数限制说明）、官方网上购票日历（票价）、官方天望回廊楼层介绍页（高度、不可再次入场）和{" "}
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>
            （拥挤情况）。官网没有公布两个观景台的参观所需时间。
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Booking CTA — after the price table and the which-ticket choice */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>选好票了吗？</strong>Klook 的 TOKYO SKYTREE 商品页同时有指定时段门票和 350 米＋450 米套票，
              支持中文下单，并提供电子票。参观当天的实际价格和可选时段，请在商品页确认。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 TOKYO SKYTREE 门票 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Around the tower */}
        <KlookTripPrep
          label="晴空塔周边"
          heading="在押上一带游玩，还有哪些体验值得提前预订？"
          intro="参观观景台大约需要一到两小时，在这些行程中，上面介绍的晴空塔门票是唯一需要选择入场时段的项目。下面介绍当天下午其他行程中可以提前预订的项目——这些地点都与晴空塔位于隅田川同一侧，也可以和门票用同一个账号预订。"
          items={aroundTowerItems}
        />

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>当天<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>晴空塔门票该网上买还是现场买？</h2>
          <p className={styles.bodyText}>
            网上买：同样的门票在塔内买要贵 ¥500——工作日 350 米天望甲板是 {plusFee(WEEKDAY.deck)} 而不是 {yen(WEEKDAY.deck)}——而且官网说明当天能买到的时段视当天情况而定，
            4 楼售票柜台和售票机可能要排队。450 米天望回廊加购票在 350 米天望甲板内的售票机销售、不收服务费，但天望回廊人满时可能暂停销售。
          </p>
        </section>

        {/* R05: Fast Skytree Ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fast Ticket<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>需要买 Fast Skytree Ticket（优先入场）吗？</h2>
          <p className={styles.bodyText}>
            不需要——现在根本买不到。官网 FAQ 对「Are priority admission options available?」（有没有优先入场？）的回答是「We do
            not offer priority admission」（不提供优先入场）；官方大事记也说明，2015 年 2 月 19 日起面向外国游客销售的 Fast Skytree
            Ticket 目前已停售。Klook 仍沿用旧的「Fast Ticket」商品名销售 350 米＋450 米门票；请把它当作套票，并在商品页确认包含的内容。
          </p>
          <p className={styles.bodyText}>
            真正能节省时间的是指定时段门票本身：线上预订后，不用在 4 楼排队买票，也省下 ¥500 服务费。但它省不掉楼上的人潮——官方预测显示每天
            17:00 到 19:00 最拥挤，周末从 15:00 起就进入高峰——所以选哪个时段比选哪种票更重要。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_FAQ_URL} target="_blank" rel="noopener">{SKYTREE_FAQ_URL}</a>{" "}
            和 <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>。
          </p>
        </section>

        {/* Best time */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>时段<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>12 月想在东京晴空塔看日落，几点去最好？</h2>
          <p className={styles.bodyText}>
            预约工作日 15:30～16:00 入场：东京 12 月 1～13 日的日落为 {DEC_SUNSET.early}、20 日 {DEC_SUNSET.mid}、31 日{" "}
            {DEC_SUNSET.late}（日本国立天文台），而官方拥挤预测要到 17:00 才进入高峰。周五和周末的 16:00 已是第二高的拥挤等级，
            请选更早的时段，或 20:00 以后去看夜景。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={NAOJ_DEC_SUNSET_URL} target="_blank" rel="noopener">{NAOJ_DEC_SUNSET_URL}</a>（东京日落）、
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>。2026 年 12 月 8 日观景台营业
            10:00–22:00，最后入场 21:00（<a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">官方当日营业时间</a>）。
          </p>
          <p className={styles.bodyText}>
            官方拥挤预测中人最少的是 21:00，以及周二至周四的 10:00；最拥挤的是每天 17:00–19:00，日落和傍晚时段都会坐满。工作日
            16:00 的时段能在高峰前看到光线变化——官方当日营业时间页显示 2026 年 11 月 29 日日落为 {HOURS_ON_CHECK.sunset}——周末则从
            11:00 起就人多。想把晴空塔排进东京行程，可以看{" "}
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo">东京必玩清单</Link>{" "}
            里还有哪些需要预约时段的景点。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", fontSize: "0.8rem", color: "var(--text-muted)", paddingTop: "0.5rem" }}>
                  TOKYO SKYTREE 官网（开放时间、退票、拥挤预测、交通和楼层介绍页），核查日 {CHECKED}。
                </caption>
                <thead>
                  <tr>
                    {["项目", "官方信息"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visitRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            东京晴空塔什么时候人最多？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            每天 17:00 到 19:00：官方预测在周五到周日把这几个小时列为最高等级，周一到周四为次高等级。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {CROWD_DAYS.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td className={styles.tdProvider}>结论</td>
                    <td colSpan={7} style={{ fontSize: "0.88rem" }}>
                      21:00 和 10:00（周二至周四）人最少；17:00–19:00 最拥挤；周末从 11:00 起人多
                    </td>
                  </tr>
                  {CROWD_HOURS.map((row) => (
                    <tr key={row.hour}>
                      <td className={styles.tdProvider}>{row.hour}</td>
                      {row.levels.map((lv, i) => (
                        <td key={i} style={{ fontSize: "0.88rem", fontWeight: lv >= 5 ? 700 : undefined }}>{lv}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>。
            官方等级依次为 1（推荐）、2、3、5、7（拥挤），根据以往的拥挤情况制定；官网还指出新年、黄金周和春假期间人更多。
          </p>
        </section>

        {/* R05: Skytree vs Tokyo Tower, price only */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格对比<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京塔 vs 晴空塔票价：哪个更便宜？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            东京塔更便宜：¥1,500 的 Main Deck 比晴空塔 350 米天望甲板工作日（{yen(WEEKDAY.deck)}）便宜 {yen(WEEKDAY.deck - 1500)}，比周末（
            {yen(WEEKEND.deck)}）便宜 {yen(WEEKEND.deck - 1500)}。不过晴空塔的高度是东京塔的两倍多——350 米对 150 米。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "东京晴空塔", "东京塔"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsTowerRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skytree}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.tower}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">晴空塔官方网上购票日历</a>{" "}
            和 <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>。想连同免费的东京都厅展望室和 SHIBUYA SKY 一起比较，请看
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks">东京观景台对比</Link>；东京塔本身的门票，请看
            <Link href="/guides/attractions/tokyo-tower-tickets">东京塔门票攻略（英文）</Link>。
          </p>
        </section>

        {/* vs other decks */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>对比<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>SHIBUYA SKY vs 晴空塔：该买哪个观景台？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            想登得更高，就选晴空塔，350 米天望甲板工作日 {yen(WEEKDAY.deck)}。如果你更想在露天观景台俯瞰涩谷十字路口、欣赏日落，
            <Link href="/zh-cn/guides/attractions/shibuya-sky-tickets">SHIBUYA SKY（涩谷天空）门票</Link>
            更值得买；如果想要最便宜的收费观景台、入场时间最晚，
            <Link href="/guides/attractions/tokyo-tower-tickets">东京塔门票（英文）</Link>
            ¥1,500 起。想从船上欣赏晴空塔，
            <Link href="/guides/attractions/tokyo-bay-cruise">东京湾游船（英文）</Link>
            里的 Tokyo Cruise 水上巴士从浅草到日之出栈桥 ¥1,000。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["观景台", "成人票价", "开放时间", "日落与夜景"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {towerRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.deck} style={{ fontWeight: 700 }}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td colSpan={3} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      </tr>
                    ) : (
                      <tr key={row.deck}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：晴空塔 {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">{SKYTREE_HOURS_URL}</a>；
            东京塔 {SKYTREE_PRICES_CHECKED} — <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>；
            SHIBUYA SKY 票价 {PRICES.shibuyaSky.checked} —{" "}
            <a href={PRICES.shibuyaSky.sourceUrl} target="_blank" rel="noopener">{PRICES.shibuyaSky.sourceUrl}</a>
            （开放时间依 gotokyo.org，2026 年 11 月 14 日）。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            还在选观景台？
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks">东京观景台对比</Link>
            把所有观景台并排对比，包括免费观景台——本页只讲怎么买晴空塔门票。
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>预订步骤<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>东京晴空塔门票怎么订？</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            前往晴空塔的交通最简单：塔就建在东京晴空塔站和押上站上方，而押上是地铁站——所以如果你有
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket">东京地铁通票</Link>，
            前往晴空塔的地铁线路也在通票适用范围内。东京地铁与都营地铁怎么衔接，请看我们的
            <Link href="/zh-cn/guides/transport/tokyo-transportation">东京交通攻略</Link>。
          </p>
        </section>

        <p className={styles.bodyText}>
          同一天还想看数字艺术？<Link href="/zh-cn/guides/attractions/teamlab-tokyo-tickets">东京 teamLab 门票对比</Link>介绍 Planets 和无界该选哪一座、各自票价多少；已经决定去麻布台，就直接看 <Link href="/zh-cn/guides/attractions/teamlab-borderless-tickets">teamLab 无界美术馆门票</Link>（成人 ¥3,400 起）的预约方法。
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* Older questions, kept on the page but not in the FAQPage JSON-LD (R02 / R05) */}
        <section className={styles.faqSection} style={{ paddingTop: 0 }}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>更多问题</h3>
          <div className={styles.faqList}>
            {moreQuestions.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <KlookTourPicks
          heading="和当天其他行程一起订"
          intro="参观晴空塔大约需要一到两小时。下面这些商品可以和晴空塔门票在同一个 Klook 账号里一起下单，当天其余行程一次订好。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-bay-cruise", title: "东京湾游船（2026）：屋形船与 Symphony 对比、时间和票价（英文）" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "浅草和服租赁（2026）：归还时间、发型与拍照地点（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-observation-decks", title: "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔比较" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京三日游行程（2026）：要订什么、按什么顺序订（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "东京塔门票（2026）：票价、Main Deck 与 Top Deck 对比及预订方式（英文）" },
            { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", title: "SHIBUYA SKY（涩谷天空）门票（2026）：票价、最佳时段与预约方式" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "东京哈利波特影城门票 2026：价格、套票与购票方式" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日游（东京出发·2026）：行程怎么选、五合目看什么" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票攻略 →" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>提前网上购票，免付现场购票附加费</h2>
            <p className={styles.ctaBannerDesc}>
              当天购票每人要另加 ¥500 服务费。在线预订指定日期门票，既省服务费，也不用在现场排队买票——
              而且 Klook 有中文下单界面，支持境外信用卡支付。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看东京晴空塔门票 →
              </KlookLink>
              <GygCompareButton slug="zh-cn-tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
