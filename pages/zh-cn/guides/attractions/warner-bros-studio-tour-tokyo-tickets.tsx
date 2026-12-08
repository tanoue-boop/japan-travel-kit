import type { ReactNode } from "react";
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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import {
  warnerBrosStudioTourTokyo,
  warnerBrosStudioTourSameDayPrep,
  haveFunInTokyoPremiumPass,
  warnerBrosStudioTourKlookTours,
  warnerBrosStudioTourHotels,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { notInCards, studioTourSameDay } from "../../../../lib/same-day-cards-1206";
import { gygWarnerBrosStudioTourTokyo } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/attractions/warner-bros-studio-tour-tokyo-tickets, as of
// 2026-12-03 (task jtk-20261203-TR01). Same sections, tables, FAQ and Klook / GetYourGuide CTAs as
// the English page, in the same order. Every price, date, rule and source is the English page's
// (wbstudiotour.jp tickets, price list, FAQs, opening times, location, July 2026 price update,
// Dinner at Hogwarts pages); nothing added and no first-hand claims.
// Title term: 东京哈利波特影城 — gltjp.com/zh-hans and the ctrip (gs.ctrip.com) attraction pages write
// the studio tour this way. The search tool returned no Singapore- or Malaysia-specific pages, so
// the Simplified term follows those zh-hans pages; the official name 华纳兄弟东京影城 sits in the
// description and the H1 subtitle. Harry Potter names follow the People's Literature edition:
// 霍格沃茨, 对角巷, 九又四分之三站台, 霍格沃茨特快列车, 魔法部, 飞路网, 魁地奇, 格兰芬多公共休息室, 礼堂.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets";
const GYG_SLUG = "warner-bros-studio-tour-tokyo-tickets";
const TITLE = "东京哈利波特影城门票 2026：价格、套票与购票方式";
const DESC =
  "东京哈利波特影城（华纳兄弟东京影城）门票：成人 ¥6,600–¥7,300，儿童 ¥4,000–¥4,400，需指定日期和时段。官网与 Klook 比较、套票、售罄情况一次看懂。";

const P = PRICES.wbStudioTour;
const CHECKED = dateLabel(P.checked, LOCALE);
const LAST_CHECKED = P.checked;

const OFFICIAL = {
  tickets: "https://www.wbstudiotour.jp/en/tickets/",
  faqTickets: "https://www.wbstudiotour.jp/en/faqs/tickets/",
  priceUpdate: "https://www.wbstudiotour.jp/en/news_20251120/",
  revision2025: "https://www.wbstudiotour.jp/en/notice_20250116/",
  priceList: "https://www.wbstudiotour.jp/en/ticket-information/price/",
  openingTimes: "https://www.wbstudiotour.jp/en/plan-your-visit/opening-times/",
  location: "https://www.wbstudiotour.jp/en/plan-your-visit/location/",
  ticketsInfo: "https://www.wbstudiotour.jp/en/tickets-info/",
  digitalGuide: "https://www.wbstudiotour.jp/en/digital-guide/",
  dinnerWinter: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-winter/",
  dinnerShare: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-feast-share/",
};

const WB_URL = klookFor(warnerBrosStudioTourTokyo.url, LOCALE);
const PREMIUM_URL = klookFor(haveFunInTokyoPremiumPass.url, LOCALE);
const TOURS_URL = klookFor(warnerBrosStudioTourKlookTours.url, LOCALE);
const HOTELS_URL = klookFor(warnerBrosStudioTourHotels.url, LOCALE);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const PREMIUM_NAME = "Have Fun in Tokyo Premium Pass";
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "普通门票", adult: "¥6,600–¥7,300", junior: "¥5,500–¥6,000", child: "¥4,000–¥4,400", from: "2026 年 7 月 1 日起入场（价格因日期而异）" },
  { ticket: "套票（含数字导览 + 纪念导览手册）", adult: "¥10,080–¥10,780", junior: "¥8,980–¥9,480", child: "¥7,480–¥7,880", from: "2026 年 7 月 1 日起入场" },
  { ticket: "下午茶套票", adult: "¥14,000–¥14,700", junior: "¥12,900–¥13,400", child: "¥11,400–¥11,800", from: "2026 年 7 月 1 日起入场；仅销售 2027 年 1 月 11 日前的参观日期" },
  { ticket: "傍晚茶点套票（Evening High Tea）", adult: "¥16,500–¥16,800", junior: "¥15,300–¥15,500", child: "¥13,700–¥13,900", from: "价目表；仅销售 2027 年 1 月 10 日前的参观日期" },
  { ticket: "导览团 Basic / Advance", adult: "¥10,800 / ¥14,800", junior: "¥9,600 / ¥13,600", child: "¥9,400 / ¥12,000", from: "价目表" },
  { ticket: "团体（20 人以上）", adult: "¥6,000", junior: "¥5,000", child: "¥3,600", from: "2026 年 7 月调价时维持原价" },
  { ticket: "练马区居民（13:00 以后的场次）", adult: "¥5,000", junior: "¥4,150", child: "¥3,000", from: "价目表" },
  { ticket: "普通门票此前价格", adult: "¥7,000", junior: "¥5,800", child: "¥4,200", from: "2025 年 4 月 1 日至 2026 年 6 月 30 日（统一价格）" },
];

const accessRows = [
  { from: "新宿站", route: "都营大江户线直达丰岛园站", time: "20 分钟", pass: "可以，都营地铁线路" },
  { from: "池袋站（西武线）", route: "西武池袋线直达丰岛园站", time: "17 分钟", pass: "不能，西武是私铁" },
  { from: "东京站", route: "没有直达线路：先到新宿或池袋，再走上面两条路线之一", time: "官方未提供", pass: "仅大江户线区间可用" },
  { from: "羽田机场", route: "机场利木津巴士（羽田 ⇔ 光丘／练马线）到 \"WARNER BROS. STUDIO TOUR TOKYO\" 站，2026 年 3 月 1 日起", time: "交通页面未提供", pass: "不能" },
  { from: "丰岛园站", route: "步行到入口", time: "2 分钟", pass: "—" },
];

const buyRows = [
  { item: "成人（18 岁及以上）／青少年（12–17 岁）／儿童（4–11 岁）", value: "¥6,600／¥5,500／¥4,000 起，价格因日期而异，结账时显示", source: "门票页面" },
  { item: "3 岁及以下", value: "免费，选择免费婴幼儿票", source: "价目表" },
  { item: "门票类型", value: "指定日期和入场时间；须在所选时间起 30 分钟内入场", source: "门票常见问题" },
  { item: "目前开售", value: "2027 年 3 月 31 日前的参观日期", source: "开放时间页面" },
  { item: "下一批门票开售时间", value: "官方没有公布提前几个月开售或几点开售的固定规则；新日期会在官方 X、Instagram、Facebook、TikTok 以及电子报中公布", source: "开放时间页面、门票页面" },
  { item: "当天门票", value: "现场售票处仅出售仍有余票的场次门票；仅现场售票处接受现金支付", source: "门票页面、门票常见问题" },
  { item: "在日本境外购票", value: "官网有英文版，可用 Amex、Mastercard、Visa、JCB、银联（UnionPay）、Discover、Diners、Apple Pay 或 Google Pay；不支持 3D Secure 验证的银行卡可能无法完成支付。中国游客可使用微信小程序", source: "门票页面、门票常见问题" },
  { item: "其他官方渠道", value: "7-Eleven 多功能复印机或 7ticket 网站（仅日文）；包括 Klook 与 GetYourGuide 在内的授权经销商", source: "门票常见问题、授权经销商页面" },
  { item: "当天出示", value: "在手机上出示确认邮件即可，无需打印", source: "门票常见问题" },
];

const packageCompareRows = [
  {
    option: "官网普通门票（wbstudiotour.jp）",
    price: "成人 ¥6,600–¥7,300、青少年 ¥5,500–¥6,000、儿童 ¥4,000–¥4,400",
    includes: "可自行参观全部展区，须指定参观日期和入场时间",
    sellOut: "心仪的日期和时段可能售罄（官方说法）",
    url: null as string | null,
  },
  {
    option: "Klook 普通门票（授权经销商）",
    price: "选择日期后，Klook 页面将以所选币种显示价格",
    includes: "同样的指定日期和时段门票；电子票，支持简体中文购票",
    sellOut: "入场时段与官网预约日历一致",
    url: WB_URL as string | null,
  },
  {
    option: "官网套票",
    price: "成人 ¥10,080–¥10,780（2026 年 7 月公告）；价目表 ¥9,780 起",
    includes: "门票 + 数字导览 + 纪念导览手册",
    sellOut: "与所选入场时段绑定",
    url: null,
  },
  {
    option: "单独购买数字导览",
    price: "每台设备 ¥1,480，可搭配任意类型的门票购买",
    includes: "日语、英语、中文（简体与繁体）和韩语语音导览",
    sellOut: "未说明",
    url: null,
  },
  {
    option: "下午茶／傍晚茶点套票",
    price: "成人 ¥14,000 起／¥16,500 起",
    includes: "门票 + 在 Backlot Cafe 享用 90 分钟下午茶或 120 分钟傍晚茶点",
    sellOut: "仅销售 2027 年 1 月 11 日／10 日前的参观日期",
    url: null,
  },
  {
    option: PREMIUM_NAME,
    price: "以 Klook 页面显示为准",
    includes: "可将影城选为 Premium A 类景点 + 东京地铁通票 24 小时券（可乘大江户线到丰岛园）",
    sellOut: "影城入场时段仍需另行预约",
    url: PREMIUM_URL as string | null,
  },
  {
    option: "Klook 门票 + 东京地铁通票（两个商品，同一账户）",
    price: "以各 Klook 页面显示为准",
    includes: "门票 + 适用于东京地铁（Tokyo Metro）及都营地铁的 24、48 或 72 小时通票",
    sellOut: "入场时段与官网预约日历一致",
    url: SUBWAY_URL as string | null,
  },
  {
    option: "羽田机场出发的机场利木津巴士",
    price: "影城官网未提供票价",
    includes: "开往正门 \"WARNER BROS. STUDIO TOUR TOKYO\" 站的巴士（2026 年 3 月 1 日起）；车票另购",
    sellOut: "向巴士运营公司预订",
    url: null,
  },
  {
    option: "含巴士接送及门票的旅游套餐",
    price: "—",
    includes: "截至 2026 年 12 月 1 日，未找到将影城门票与巴士接送打包的 Klook 商品",
    sellOut: "—",
    url: null,
  },
];

const packageRows = [
  {
    option: PREMIUM_NAME,
    ticket: "包含，选择可将影城选为 Premium A 类景点",
    transport: "包含，选择东京地铁通票 24 小时券作为 Premium B 项目，可乘都营大江户线到丰岛园",
    hotel: "不含",
    url: PREMIUM_URL,
  },
  {
    option: "影城门票 + 东京地铁通票（两笔预订，同一 Klook 账户）",
    ticket: "包含，指定日期和时段的门票",
    transport: "包含，适用于东京地铁（Tokyo Metro）及都营地铁的 24、48 或 72 小时通票，含大江户线",
    hotel: "不含",
    url: SUBWAY_URL,
  },
  {
    option: "Klook 上的影城相关行程",
    ticket: "以各商品页面为准",
    transport: "以各商品页面为准，预订前请确认集合地点",
    hotel: "不含",
    url: TOURS_URL,
  },
  {
    option: "Klook 上影城附近的酒店",
    ticket: "不含，门票需另购",
    transport: "不含",
    hotel: "包含，仅客房",
    url: HOTELS_URL,
  },
  {
    option: "门票 + 酒店 + 接送一次预订",
    ticket: "—",
    transport: "—",
    hotel: "截至 2026 年 11 月 23 日，在 Klook 上未搜索到此类商品",
    url: null,
  },
];

const sellOutRows = [
  { item: "目前开售的日期", value: "2027 年 3 月 31 日前的参观日期；之后的日期会在官方 X、Instagram、Facebook、TikTok 上公布", source: "开放时间页面" },
  { item: "周末、节假日、年末", value: "官方未公布各日期的门票售罄情况，只说明心仪的日期和时段可能售罄，且价格因日期而异", source: "门票页面" },
  { item: "Magical Winter 季", value: "2026 年 11 月 13 日至 2027 年 1 月 11 日", source: "Dinner at Hogwarts 页面" },
  { item: "Dinner at Hogwarts ~Magical Winter~（2026 年 12 月 2、3、10、11 日）", value: "面向电子报订阅者的预售门票已售罄；目前无票，后续可能增放门票", source: "Magical Winter 晚宴页面" },
  { item: "Dinner at Hogwarts ~A Magical Feast to Share~（2026 年 12 月 5、12 日）", value: "目前无票，后续可能增放门票", source: "门票页面" },
  { item: "现场售票处", value: "只出售尚未售罄的时段", source: "门票页面" },
];

const ruleRows = [
  { item: "成人（18 岁及以上）", value: "¥6,600–¥7,300，因日期而异", source: "2026 年 7 月调价公告" },
  { item: "青少年（12–17 岁）", value: "¥5,500–¥6,000，因日期而异", source: "2026 年 7 月调价公告" },
  { item: "儿童（4–11 岁）", value: "¥4,000–¥4,400，因日期而异", source: "2026 年 7 月调价公告" },
  { item: "3 岁及以下", value: "免费，选择免费婴幼儿票", source: "价目表" },
  { item: "退款", value: "不可退款，不可转让", source: "门票常见问题" },
  { item: "更改日期或时段", value: "每次 ¥1,500；须在原定时段前联系 Visitor Services", source: "门票页面" },
  { item: "入场时限", value: "须在预约的入场时间开始后的 30 分钟内入场", source: "门票常见问题" },
  { item: "建议参观时间", value: "3–4 小时（无时间限制）", source: "设施常见问题" },
  { item: "最近车站", value: "丰岛园站，步行 2 分钟", source: "交通页面" },
];

const whoFor = [
  {
    title: "大多数人买普通门票就够了",
    desc: "成人 ¥6,600 起的普通门票即可参观全程：礼堂、对角巷、九又四分之三站台的霍格沃茨特快列车、魔法部中庭，以及各种布景、服装和道具。参观内容中没有需要更贵门票才能进入的区域。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l-9 9 2 2 9-9z" />
        <path d="M5 19l2-6 4 4-6 2z" />
      </svg>
    ),
  },
  {
    title: "茶点套票额外包含餐饮，参观范围不变",
    desc: "选择下午茶，成人票价会从 ¥6,600 起变为 ¥14,000 起；选择傍晚茶点则为 ¥16,500 起。多出的约 ¥7,400–¥9,900 是餐费，并不能多参观任何区域。如果用餐本身就是目的，可以选择；否则买普通门票即可。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
        <path d="M16 9h2a2 2 0 0 1 0 4h-2" />
        <line x1="3" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "提前预订日期和时段，不要指望现场买票",
    desc: "门票需指定日期和时段。官网确实设有现场售票处，但明确表示建议提前预订，因为心仪的日期和时段可能售罄。现场买票只能作为没订到票时的备选。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
    ),
  },
];

const sellerRows = [
  {
    where: "官网（wbstudiotour.jp）",
    lang: "日文与英文网站；中国游客可使用微信小程序",
    change: "不可退款；每次更改日期或时段 ¥1,500，须在原定时段前通过 Visitor Services 办理",
  },
  {
    where: "Klook（授权经销商）",
    lang: "支持简体中文购票，手机电子票",
    change: "适用 Klook 的相关条款，选择日期后在商品页面显示",
  },
  {
    where: "GetYourGuide（授权经销商）",
    lang: "以你 GetYourGuide 账户的语言结账",
    change: "适用 GetYourGuide 的相关条款，请在商品页面确认",
  },
  {
    where: "现场售票处",
    lang: "位于练马区的影城入口处",
    change: "仅限你选择的日期和时段尚未售罄时",
  },
];

const steps = [
  {
    title: "先确定参观日期和入场时间",
    desc: "入场需指定时段，官网提醒热门时段可能售罄。官方常见问题建议预留 3–4 小时，所以选择下午时段的话，晚上的时间也会被占用。须在门票上的时间起 30 分钟内入场。",
  },
  {
    title: "查看你参观日期的价格",
    desc: `2026 年 7 月 1 日起入场的普通门票按日期定价：成人（18 岁及以上）¥6,600–¥7,300，青少年（12–17 岁）¥5,500–¥6,000，儿童（4–11 岁）¥4,000–¥4,400。3 岁及以下凭婴幼儿票免费。结账时显示的金额就是该日期的价格。${CHECKED}核实。`,
  },
  {
    title: "结账前决定是否选择茶点套票",
    desc: "下午茶和傍晚茶点需要与门票一起购买，之后不能追加。它们会让成人票价大约翻倍，所以请在预订时就决定，不要等到抵达现场后才考虑购买。",
  },
  {
    title: "只在官网或授权经销商购买",
    desc: "官网说明，只有直接购买或从授权经销商购买的门票才有效，从包括拍卖网站在内的非授权第三方购买的门票无法入场。Klook 和 GetYourGuide 都在官方授权经销商名单上；Klook 以支持简体中文购票和电子票的形式出售同样的指定日期和时段门票。",
  },
  {
    title: "付款前确认好日期",
    desc: "门票不可退款。官网订单每次更改日期或时段需 ¥1,500，并须在原定时段前通过 Visitor Services 申请。在经销商处购买的门票，适用其商品页面上写明的更改条款。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "东京哈利波特影城门票多少钱？",
    a: `华纳兄弟东京影城普通门票按日期而定：成人（18 岁及以上）¥6,600–¥7,300，青少年（12–17 岁）¥5,500–¥6,000，儿童（4–11 岁）¥4,000–¥4,400；3 岁及以下凭婴幼儿票免费。含数字导览和纪念导览手册的套票成人 ¥10,080–¥10,780，下午茶套票 ¥14,000 起。官方价格，${CHECKED}核实。`,
  },
  {
    q: "东京哈利波特影城应该买哪种套票？",
    a: "指定日期和时段的普通门票即可参观全程，因此适合大多数游客。只有同时需要数字导览（单独购买 ¥1,480）和纪念导览手册时才选官网套票，只有以用餐为目的时才选茶点套票。如果当天要坐地铁，可以在 Klook 同时购买门票和东京地铁通票，乘大江户线到丰岛园。2026 年 12 月 1 日核实。",
  },
  {
    q: "华纳兄弟东京影城有含交通的套票吗？",
    a: "Klook 的 Have Fun in Tokyo Premium Pass 可以选择影城和东京地铁通票 24 小时券，这张通票可乘都营大江户线从新宿到丰岛园（20 分钟）。你也可以在同一个 Klook 账户中，把影城门票和东京地铁通票作为两个商品分别预订。官网门票不含交通，截至 2026 年 12 月 1 日也未找到将门票与巴士接送打包的 Klook 商品。",
  },
  {
    q: "东京哈利波特影城门票什么时候售罄？",
    a: "官网没有公布哪些日子最先售罄，只说明心仪的日期和时段可能售罄，且价格因日期而异。2026 年 12 月 1 日，官网在售 2027 年 3 月 31 日前的参观日期，茶点套票只销售到 2027 年 1 月 10–11 日，2026 年 12 月的两场 Dinner at Hogwarts 均显示无票。行程日期一确定就尽快预订。",
  },
  {
    q: "东京哈利波特影城可以现场买票吗？",
    a: "只能买尚未售罄的时段。影城设有现场售票处，现金也只能在这里使用，但建议提前预订，因为心仪的日期和时段可能售罄。2026 年 12 月 1 日核实。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(warnerBrosStudioTourSameDayPrep[0], LOCALE, {
    label: "新宿周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    why: "都营大江户线从新宿直达丰岛园只需 20 分钟，住在新宿的话，往返影城都只需乘一趟车。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[1], LOCALE, {
    label: "池袋酒店",
    ctaLabel: "在 Klook 查看池袋酒店 →",
    why: "西武池袋线从池袋直达丰岛园只需 17 分钟，是官方公布的前往影城用时最短的乘车路线。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[2], LOCALE, {
    label: "新宿夜间美食步行游：回忆横丁、歌舞伎町、黄金街",
    ctaLabel: "查看新宿夜间行程 →",
    why: "选择上午或下午较早的时段，晚上就有空闲，从丰岛园乘都营大江户线可直接回到新宿。这是为期 3 小时的小团徒步游，走遍回忆横丁、歌舞伎町和黄金街。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[3], LOCALE, {
    label: "东京观光巴士一日游",
    ctaLabel: "查看东京一日游 →",
    why: "适合安排在参观影城的前一天或后一天：由导游带领游览皇居外苑、浅草和东京晴空塔，并提供多语种语音讲解。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[4], LOCALE, {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看地铁通票 →",
    why: "从新宿到丰岛园乘的是都营大江户线，属于地铁线路，因此 24、48 或 72 小时券都可用于往返。从池袋出发的西武池袋线是私铁，不能使用。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[5], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "须在所选入场时间开始后的 30 分钟内入场，而 Klook 提供可在手机上出示的电子门票。从机场开始就能上网，凭证和前往丰岛园的路线都能随时查看。",
  }),
];

// Same-day cards under the first Klook button (task-jtk-20261206-04).
const SAME_DAY = studioTourSameDay(LOCALE, tripPrep);

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京哈利波特影城门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function OptionCell({ url, children }: { url: string | null; children: ReactNode }) {
  return (
    <td className={styles.tdProvider}>
      {url ? (
        <KlookLink href={url} target="_blank" rel={KLOOK_REL}>
          {children}
        </KlookLink>
      ) : (
        children
      )}
    </td>
  );
}

export default function ZhCnWarnerBrosStudioTourTokyoTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>
            {TITLE}{" "}
            <span style={{ display: "block", fontSize: "0.55em", fontWeight: 600, marginTop: "0.5rem" }}>
              华纳兄弟东京影城（Warner Bros. Studio Tour Tokyo – The Making of Harry Potter）门票价格、官网与 Klook 比较、售罄情况
            </span>
          </h1>
          <p className={styles.heroSubtitle}>
            华纳兄弟东京影城门票价格、官网门票与 Klook 的比较、导览、茶点与交通套票、时段何时售罄，以及前往丰岛园站的电车。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方价格", "套票比较"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Answer first */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在华纳兄弟东京影城官网，东京哈利波特影城的门票价格因日期而异：成人（18 岁及以上）<strong>¥6,600–¥7,300</strong>，青少年（12–17
            岁）¥5,500–¥6,000，儿童（4–11 岁）¥4,000–¥4,400。所有门票都需指定日期和入场时间，当天不一定能买到票：现场售票处仅出售仍有余票的场次门票，2026
            年 12 月 1 日官网在售 2027 年 3 月 31 日前的参观日期。影城距丰岛园站步行 2 分钟，从新宿乘都营大江户线 20 分钟，从池袋乘西武池袋线 17 分钟。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人门票</p>
                <p className={styles.verdictStatValue}>¥6,600–¥7,300</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>儿童门票（4–11 岁）</p>
                <p className={styles.verdictStatValue}>¥4,000–¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>建议参观时间</p>
                <p className={styles.verdictStatValue}>3–4 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最近车站</p>
                <p className={styles.verdictStatValue}>丰岛园站（2 分钟）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简而言之：</strong>在官网或 Klook 等授权经销商提前预订指定日期和时段的门票。热门时段会售罄，门票不可退款，每次更改日期需支付 ¥1,500。转售门票及通过拍卖渠道购买的门票均无效。价格于{CHECKED}核实。
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看影城门票 →
            </KlookLink>
          </div>
        </div>

        <KlookSameDayCards {...SAME_DAY} />

        {/* Package comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城应该买哪种套票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            买指定日期和时段的普通门票即可：成人 ¥6,600–¥7,300 就能参观全程，价格更高的套票额外包含导览服务、导览手册或餐饮，而不是更多参观区域。没有套票包含巴士接送，所以从新宿出发的话，再加一张东京地铁通票。
          </p>
          <Table head={["套票", "价格（未注明则为成人）", "包含内容", "会售罄吗"]}>
            <tr>
              <td className={styles.tdProvider}>结论</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>普通门票（官网或 Klook）+ 可搭乘大江户线的东京地铁通票；只有同时需要数字导览和导览手册时才选套票。</strong>
              </td>
            </tr>
            {packageCompareRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.includes}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.sellOut}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：2026-12-01。官方价格和内容来自 wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">门票页面</a>、
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">价目表</a>、
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">调价公告</a>、
            <a href={OFFICIAL.ticketsInfo} target="_blank" rel="noopener">门票说明</a>（套票内容）、
            <a href={OFFICIAL.digitalGuide} target="_blank" rel="noopener">数字导览</a>与
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通页面</a>。Klook 价格随日期和货币变化，以各商品页面显示为准。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京哈利波特影城门票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一天，同一账户预订"
          heading="参观影城当天还可以预订什么？"
          intro="在练马区参观 3–4 小时后，当天还有不少空闲时间，而新宿和池袋都能从丰岛园乘一趟车直达。以下项目都可以用购买门票的同一个 Klook 账户预订。"
          items={tripPrep.filter(notInCards(SAME_DAY.cards))}
        />

        {/* How to get tickets */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票方式</span>
          <h2 className={styles.sectionTitle}>怎么购买东京哈利波特影城门票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            在 wbstudiotour.jp 预订指定日期和时段的门票，可使用日本境外发行的银行卡、Apple Pay 和 Google Pay，也可以通过 Klook 等授权经销商购买。普通门票成人 ¥6,600 起，现场售票处只出售剩余的时段。
          </p>
          <Table head={["项目", "官方说明（2026 年 12 月 1 日）", "出处"]}>
            <tr>
              <td className={styles.tdProvider}>结论</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>行程日期一确定，就在网上预订指定日期和时段的门票；2027 年 3 月 31 日前的参观日期正在销售。</strong>
              </td>
            </tr>
            {buyRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：2026-12-01。出处：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">门票页面</a>、
            <a href={OFFICIAL.faqTickets} target="_blank" rel="noopener">门票常见问题</a>、
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">开放时间</a>与
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">价目表</a>。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看影城门票 →
            </KlookLink>
          </div>
        </section>

        {/* Release dates */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>开售日期</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城门票什么时候开售？</h2>
          <p className={styles.bodyText}>
            2026 年 12 月 1 日，官网在售 2027 年 3 月 31 日前的参观日期。官方没有公布固定规则，既没有提前几个月开售的规定，也没有开售时间，因此 2027
            年 3 月以后的日期，要等影城在官方 X、Instagram、Facebook、TikTok 账号以及电子报中公布后才开售。
          </p>
          <p className={styles.bodyText}>
            特别活动另行开售。同一天，2026 年 12 月的两场 Dinner at Hogwarts 均显示无票，官方注明后续可能增放门票；下午茶套票销售到 2027 年 1 月 11
            日的参观日期，傍晚茶点销售到 2027 年 1 月 10 日。出处：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">开放时间</a>与
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">门票页面</a>，最近核实日期 2026-12-01。
          </p>
        </section>

        <EsimCtaTop />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2026 年 7 月 1 日起入场的普通门票，成人按日期为 ¥6,600–¥7,300。此前，2025 年 4 月 1 日至 2026 年 6 月 30 日的成人门票统一售价为 ¥7,000。
          </p>
          <Table head={["门票", "成人（18 岁及以上）", "青少年（12–17 岁）", "儿童（4–11 岁）", "适用范围"]}>
            <tr>
              <td className={styles.tdProvider}>推荐购买方式</td>
              <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                <strong>官网的指定日期和时段门票，或 Klook 门票 + 乘大江户线用的东京地铁通票</strong>，两者都是官方授权渠道，都是指定时段的门票。
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.ticket}>
                <td className={styles.tdProvider}>{row.ticket}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.from}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{LAST_CHECKED}。出处：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">调价公告</a>（2026 年 7 月价格）、
            <a href={OFFICIAL.revision2025} target="_blank" rel="noopener">门票价格调整通知</a>（2025 年 4 月价格）、
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">门票页面</a>与
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">价目表</a>。价目表页面显示的普通门票最低价格（成人 ¥6,300、青少年 ¥5,200、儿童
            ¥3,800）低于 2026 年 7 月公告和门票页面，以结账时显示的该日期价格为准。3 岁及以下需要免费婴幼儿票。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看东京哈利波特影城门票 →
            </KlookLink>
          </div>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>规定</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城门票有哪些规定？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            门票须指定参观日期和入场时间，不可退款，更改手续费为 ¥1,500。下表每一项均来自华纳兄弟东京影城官网，于{CHECKED}核实。
          </p>
          <Table head={["项目", `官方规定（${CHECKED}核实）`, "出处"]}>
            {ruleRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            出处：wbstudiotour.jp 的门票页面、门票价目表、门票常见问题、设施常见问题与交通页面，均于{CHECKED}核实。
          </p>
        </section>

        {/* Overview */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概况</span>
          <h2 className={styles.sectionTitle}>华纳兄弟东京影城是什么地方？</h2>
          <p className={styles.bodyText}>
            华纳兄弟东京影城（Warner Bros. Studio Tour Tokyo – The Making of Harry Potter）位于练马区丰岛园游乐园旧址，是一处室内设施，你可以按自己的节奏参观电影布景、服装和道具。这是亚洲第一座华纳兄弟影城，大多数游客想看的礼堂、对角巷和九又四分之三站台的霍格沃茨特快列车都在这里。
          </p>
          <p className={styles.bodyText}>
            东京影城还设有伦敦影城没有的展区，包括设有飞路网壁炉的魔法部中庭，以及绿幕魁地奇体验。这里不是主题乐园，没有游乐设施，时间主要花在阅读、观看和拍照上，而不是排队。它是东京少数必须提前预订的景点之一，
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo">东京自由行景点攻略</Link>列出了其他需要指定日期门票的景点。
          </p>
        </section>

        {/* Sell-out */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>售罄情况</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城门票什么时候售罄？</h2>
          <p className={styles.bodyText}>
            官网没有说明哪些日子最先售罄，只说心仪的日期和时段可能售罄。2026 年 12 月 1 日，门票页面上显示&quot;目前无票&quot;的只有 12 月的 Dinner at
            Hogwarts 活动。如果你想要的时段已售罄，先查看同一天的其他入场时间，再查看授权经销商。Klook 出售同样的指定日期和时段门票，它的 Premium Pass
            和行程商品在下一节比较。现场售票处仅出售仍有余票的场次门票，所以不提前预订、直接到现场购票只能作为备选方案，而不应作为主要安排。。对于 12 月的 Dinner at Hogwarts
            活动，官网表示后续可能增放门票。
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            官网提醒心仪的日期和时段可能售罄，但没有公布哪些日子最先售罄，所以下表只列出官网写明的内容。
          </p>
          <Table head={["项目", `官方状态（${CHECKED}核实）`, "出处"]}>
            <tr>
              <td className={styles.tdProvider}>结论</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>行程日期确定后就预订时段；2027 年 3 月 31 日以后的日期尚未开售。</strong>
              </td>
            </tr>
            {sellOutRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{LAST_CHECKED}。出处：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">开放时间</a>、
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">门票页面</a>、
            <a href={OFFICIAL.dinnerWinter} target="_blank" rel="noopener">Dinner at Hogwarts ~Magical Winter~</a>与
            <a href={OFFICIAL.dinnerShare} target="_blank" rel="noopener">Dinner at Hogwarts ~A Magical Feast to Share~</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            带孩子出行？
            <Link href="/guides/attractions/tokyo-itinerary-with-kids">东京亲子行程（英文）</Link>列出了迪士尼、乐高探索中心和三丽鸥彩虹乐园等其他需要指定日期的亲子门票，可以据此安排影城的日期。
          </p>
        </section>

        {/* Transport and hotel packages */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票</span>
          <h2 className={styles.sectionTitle}>华纳兄弟东京影城有含交通的套票吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            官网门票不含交通。在 Klook 上，Have Fun in Tokyo Premium Pass 可以同时选择影城和东京地铁通票 24 小时券；否则就在同一个账户中把门票和地铁通票作为两个商品分别预订。影城附近的酒店预订仅包含住宿。从羽田机场出发，机场利木津巴士停靠影城入口（2026
            年 3 月 1 日起），需另行预订；截至 2026 年 12 月 1 日，未找到将门票与巴士接送打包的 Klook 商品。
          </p>
          <Table head={["Klook 商品", "影城门票", "交通", "酒店"]}>
            <tr>
              <td className={styles.tdProvider}>结论</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>想一次买齐门票和交通，选 Have Fun in Tokyo Premium Pass；只去影城一个景点，选影城门票 + 东京地铁通票。</strong>
              </td>
            </tr>
            {packageRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.transport}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：2026-11-23。当天已在 klook.com 确认各 Klook 商品在售；价格随日期和货币变化，因此不列出，请查看商品页面。大江户线属于都营地铁、从新宿到丰岛园
            20 分钟，来自 wbstudiotour.jp 的官方
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通页面</a>。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={TOURS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 比较影城相关行程 →
            </KlookLink>
            <KlookLink href={PREMIUM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Premium Pass →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看影城附近的酒店 →
            </KlookLink>
          </div>
        </section>

        {/* Dinner at Hogwarts */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>特别活动</span>
          <h2 className={styles.sectionTitle}>Dinner at Hogwarts 是什么？</h2>
          <p className={styles.bodyText}>
            Dinner at Hogwarts 是限定日期在礼堂举行的晚宴，单独售票，票中包含影城入场。2026 年 12 月有两项晚宴活动，{CHECKED}官网显示两项活动均无余票，并注明后续可能增放门票。
          </p>
          <p className={styles.bodyText}>
            <strong>~Magical Winter~</strong>（2026 年 12 月 2、3、10、11 日）每人 ¥58,000，仅限 18 岁及以上：包括多道菜晚餐、啤酒、葡萄酒和软饮无限畅饮、在格兰芬多公共休息室享用一杯饮品，以及闭馆后的影城参观，16:45 签到，22:00 结束。<strong>~A Magical Feast to Share~</strong>（2026 年 12 月 5、12 日）是面向家庭游客的晚宴活动：20 岁及以上 ¥29,000，小学生至 19 岁
            ¥15,000，以 3–4 人为一组预订的分享式晚餐，17:30–20:00，没有闭馆后参观。两场都在 2026 年 11 月 13 日至 2027 年 1 月 11 日的 Magical Winter 季内。
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>选哪种票</span>
          <h2 className={styles.sectionTitle}>普通门票和茶点套票，哪个更好？</h2>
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

        {/* Steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>分步骤</span>
          <h2 className={styles.sectionTitle}>预订步骤是怎样的？</h2>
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
          <p className={styles.bodyText} style={muted}>
            2026-12-01 核实的官网在售 2027 年 3 月 31 日前的参观日期，没有公布之后日期的固定开售日，也没有公布哪些日子最先售罄，只说明心仪的日期和时段可能售罄。日期一确定，就查看日历。
          </p>
        </section>

        {/* Cancel / change */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>更改</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城门票可以取消或更改吗？</h2>
          <p className={styles.bodyText}>
            取消后无法获得退款：官网写明门票不可退款、不可转让。在原定入场时间前联系 Visitor Services，可以更改日期或时段，每次 ¥1,500。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            在授权经销商购买的门票，适用该经销商在商品页面上写明的更改条款，付款前请确认你所选日期的条款。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看影城门票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygWarnerBrosStudioTourTokyo} />
          </div>
        </section>

        {/* Authorised sellers */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票渠道</span>
          <h2 className={styles.sectionTitle}>Klook 是华纳兄弟东京影城的授权经销商吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            是的。Klook 与 GetYourGuide 都在 wbstudiotour.jp 的官方授权经销商名单上，{CHECKED}核实。官网说明，只有直接购买或从授权经销商购买的门票才有效，从包括网络拍卖网站在内的非授权第三方购买的门票无法入场。
          </p>
          <Table head={["购票渠道", "语言与门票", "退款与更改"]}>
            {sellerRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lang}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            官方规定与经销商名单来自 wbstudiotour.jp，于{CHECKED}核实。经销商价格随日期和货币变化，因此不列出，请选择日期后在商品页面查看。
          </p>
        </section>

        {/* Time needed */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>所需时间</span>
          <h2 className={styles.sectionTitle}>东京哈利波特影城需要玩多久？</h2>
          <p className={styles.bodyText}>
            官方常见问题建议 3–4 小时，入场后没有时间限制。须在门票上的时间起 30 分钟内入场；迟到的话，工作人员会视当天情况安排下一个可入场的时段。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            所以这是半天的行程，而不是一整天。在
            <Link href="/guides/attractions/tokyo-5-day-itinerary">东京 5 日行程（英文）</Link>中，可以用它替换下雨天的市区观光；行程较短的话，在
            <Link href="/guides/attractions/tokyo-3-day-itinerary">东京 3 日行程（英文）</Link>中安排一个上午或下午即可。
          </p>
        </section>

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>参观当天</span>
          <h2 className={styles.sectionTitle}>可以现场买票吗？</h2>
          <p className={styles.bodyText}>
            只能买尚未售罄的时段。官网表示现场售票处也售票，但建议提前预订，因为心仪的日期和时段可能售罄。不预订的话，只能买当天剩下的时段，而且不一定有。{CHECKED}核实。
          </p>
        </section>

        {/* What to bring */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行李与婴儿车</span>
          <h2 className={styles.sectionTitle}>有储物柜吗？可以带婴儿车吗？</h2>
          <p className={styles.bodyText}>
            馆内外都有投币式寄存柜，官方常见问题请游客把大型行李箱放在室外寄存柜。可以带婴儿车入场，服务台也提供数量有限的免费租借；手推车型等非标准婴儿车不能带入。大部分区域可以用手机和手持相机拍照、录像，但开场影片放映厅和绿幕区域不能拍摄。{CHECKED}核实。
          </p>
        </section>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎么去丰岛园站？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从新宿乘都营大江户线直达丰岛园站（20 分钟），出站步行 2 分钟到影城入口。从池袋乘西武池袋线需 17 分钟。地址是东京都练马区春日町 1-1-7（邮编 179-0074），位于东京西北部，离山手线环线较远。
          </p>
          <Table head={["出发地", "路线", "所需时间（官方）", "能用东京地铁通票吗"]}>
            <tr>
              <td className={styles.tdProvider}>最佳路线</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>从新宿乘都营大江户线，一趟车 20 分钟，可使用东京地铁通票。</strong>
              </td>
            </tr>
            {accessRows.map((row) => (
              <tr key={row.from}>
                <td className={styles.tdProvider}>{row.from}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.pass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{LAST_CHECKED}。所需时间、利木津巴士站和地址来自 wbstudiotour.jp 的官方
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通页面</a>；官网没有提供从东京站或羽田机场出发的时间。这里不列单程票价，可通过售票机或各运营公司的路线查询系统查看所用交通卡对应的票价。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            新宿路线乘的是都营大江户线，属于地铁线路，所以如果你有
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket">东京地铁通票</Link>就可以使用。西武池袋线是私铁，不能使用。哪家公司运营哪条线路，可参考
            <Link href="/guides/transport/tokyo-transportation">东京交通攻略（英文）</Link>。住在大江户线沿线的酒店，一趟车就能到；
            <Link href="/guides/attractions/where-to-stay-in-tokyo">东京住宿区域攻略（英文）</Link>比较了包括新宿在内的主要住宿区域。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/sanrio-puroland-tickets", title: "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上与现场购票" },
            { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24小时 ¥1,000、48小时 ¥1,500、72小时 ¥2,000" },
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日游（东京出发·2026）：行程怎么选、五合目看什么" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>指定时段入场，先选好时段</h2>
            <p className={styles.ctaBannerDesc}>
              官方建议提前预订，因为心仪的日期和时段会售罄。Klook 以支持简体中文购票和电子票的形式出售同样的指定日期和时段门票。
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看影城门票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
