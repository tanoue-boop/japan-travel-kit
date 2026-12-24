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
import KlookDeals from "../../../../components/KlookDeals";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  kyotoNaraArashiyamaTour,
  kyotoHighlightBusTour,
  osakaAmazingPassUrl,
  osakaAmazingPassTripPrep,
  dotonboriDaytimeFoodTour,
  hotelKintetsuUniversalCityKlook,
  parkFrontHotelUsjKlook,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-attractions-pass) section by section as of
// 2026-11-29 (task-jtk-20261129-TR02): same sections, tables, FAQ and Klook CTAs in the same places
// and order. Every figure, date and source is the English page's (osaka-amazing-pass.com info,
// howto_about_1day, faq, service_free and modelcourse pages read 9, 19, 23 and 28 Nov 2026; Osaka
// Metro 19 Nov and 4 Nov 2026); nothing is added.
// Title term: 大阪周游卡 — the Simplified Chinese name on the operator's own pass page
// (enjoy-osaka-kyoto-kobe.com/zh-Hans/ticket/osaka-amazing-pass/, "大阪周游卡 1日/2日券") and in
// Simplified Chinese results (bring-you.info/zh-hans, experiences.travel.rakuten.com/zh-cn), and the
// name the other zh-cn Osaka pages already use. Facility names follow those pages (大阪城天守阁,
// 大阪城御座船, 西之丸庭园, 梅田蓝天大厦空中庭园观景台, 道顿堀游船, 天保山大摩天轮, 圣玛丽亚号).
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.
// 6 Dec 2026 (R04): mirrors the English re-read — Santa Maria day cruise now ¥2,000 (2-day route
// ¥13,840), free-attractions table with time at each stop moved up, Kita / Minami one-day models
// (¥8,020 / ¥6,620), and online-only purchase per the official FAQ (no ticket-office sale).
// 13 Dec 2026 (R03): mirrors the English re-read — top-5 ¥10,000 summary row plus LEGOLAND Discovery
// Center, Dive & Walk and the Kinutani museum in the free-attractions table, break-even H2, "is the
// 2-day pass worth it" H2 (calendar day, not 48 hours), "before you buy" rules table under the
// 1-day expiry H2, the transport-only comparison table dropped, and the FAQ rewritten to match.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/osaka-attractions-pass";
const TITLE = "大阪周游卡 2026：价格、免费景点与是否划算";
const H1 = "大阪周游卡（Osaka Amazing Pass）2026：价格、免费景点与是否划算";
const DESC =
  "大阪周游卡 2026：1 日券 ¥3,500、2 日券 ¥5,000，41 处景点免费。平日 2 处大景点即回本：北区一日 ¥8,020，南区 ¥6,620。";

// CTA links: both Klook listings confirmed live 19 Oct 2026 on the English page. The pass link is
// shared with the ticket price table.
const OSAKA_AMAZING_PASS_URL = klookFor(osakaAmazingPassUrl, LOCALE);
const KAIYUKAN_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304901&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F598-osaka-aquarium-kaiyukan-japan%2F",
  LOCALE,
);

// The 1-day price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);
const PASS_2_DAY = "¥5,000";
const CHECKED_ISO = "2026-12-13";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const METRO_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-04", LOCALE);
const VENUES_CHECKED = dateLabel("2026-11-09", LOCALE);
const HEP_RECHECKED = dateLabel("2026-11-19", LOCALE);

const officialLink = { color: "var(--red)", fontWeight: 600 } as const;

const priceRows = [
  { version: "大阪周游卡 1 日券", price: "¥3,500", valid: "1 天，3:00 至次日 2:59", note: "发售期 2026 年 3 月 25 日至 2027 年 3 月 31 日" },
  { version: "大阪周游卡 2 日券", price: "¥5,000", valid: "连续 2 天", note: "发售期 2026 年 3 月 25 日至 2027 年 3 月 31 日" },
  { version: "伊丹机场（ITM）版，1 日券／2 日券", price: "¥3,800 / ¥5,400", valid: "同上", note: "另含从大阪机场出发的大阪单轨电车与北大阪急行；不能在关西机场使用" },
  { version: "关西机场（KIX）版 28 小时券", price: "¥5,300", valid: "首次使用起 28 小时", note: "2026 年 10 月 1 日起发售；另含 1 次南海电铁乘车，仅限关西机场 → 难波" },
];

/**
 * Regular adult fees as printed on the pass's own attraction list, re-read 6 Dec 2026. "stay" is the
 * time the stop gets on the official suggested routes (modelcourse.html); "—" = not on them.
 */
const facilityRows = [
  { attraction: "日常可去的前 5 项：原价合计 ¥10,000", fee: "5 × ¥2,000 = ¥10,000", stay: "每处 30 分钟–1 小时", pass: "✓ 持 ¥3,500 的周游卡全部免费", note: "梅田蓝天大厦（15:00 前）、道顿堀游船、Aqua-Liner、WONDER CRUISE、圣玛丽亚号。清单共 41 项（¥250–¥3,300），各 1 次；清单上没有日本环球影城和海游馆" },
  { attraction: "大阪乐高探索中心（LEGOLAND Discovery Center Osaka）", fee: "¥3,300", stay: "—", pass: "✓ 仅限指定日期免费", note: "港湾区。需在设施官网预约；其他日期持周游卡优惠 ¥500。成人须有儿童同行" },
  { attraction: "Dive & Walk（通天阁）", fee: "¥3,000", stay: "—", pass: "✓ 免费", note: "南区（新世界）。系安全带行走；身高 130 厘米以上、9–65 岁" },
  { attraction: "梅田蓝天大厦空中庭园观景台", fee: "¥2,000", stay: "1 小时", pass: "✓ 15:00 前免费", note: "北区。15:00 起改为 9 折" },
  { attraction: "道顿堀游船（Tombori River Cruise）", fee: "¥2,000", stay: "30 分钟", pass: "✓ 免费", note: "南区。11:00–21:00 每 30 分钟一班；需换取指定时段的船票" },
  { attraction: "大阪水上巴士 Aqua-Liner", fee: "¥2,000", stay: "55 分钟", pass: "✓ 免费", note: "淀屋桥 → 大阪城码头，每小时一班；3 月 25 日至 4 月 10 日不适用" },
  { attraction: "WONDER CRUISE（道顿堀）", fee: "¥2,000", stay: "30 分钟", pass: "✓ 免费", note: "南区。16:10–21:30；在线预约者优先" },
  { attraction: "圣玛丽亚号日间观光游船", fee: "¥2,000", stay: "50 分钟", pass: "✓ 免费", note: "港湾区。11:00–16:00 每小时一班；1 月 12 日至 2 月 5 日停航" },
  { attraction: "大阪城御座船（护城河）", fee: "¥1,800", stay: "—", pass: "✓ 免费", note: "10:00–16:30；需在售票处换票" },
  { attraction: "Captain Line 渡轮（往返海游馆与日本环球影城）", fee: "往返 ¥1,700", stay: "—", pass: "✓ 免费", note: "9:30–20:00；乘船前需换票" },
  { attraction: "通天阁观景台", fee: "¥1,500", stay: "1 小时 20 分钟", pass: "✓ 免费", note: "南区（新世界）。9:00–21:45；需预约时段" },
  { attraction: "绢谷幸二天空美术馆（梅田蓝天大厦）", fee: "¥1,300", stay: "—", pass: "✓ 免费", note: "北区。周二休馆" },
  { attraction: "大阪城天守阁（主楼）", fee: "¥1,200", stay: "1 小时 15 分钟–1 小时 20 分钟", pass: "✓ 免费", note: "包含丰臣石垣馆；最晚入场 17:30" },
  { attraction: "咲洲 Cosmo Tower 观景台", fee: "¥1,200", stay: "1 小时 30 分钟", pass: "✓ 免费", note: "港湾区。11:00–22:00；周一休馆" },
  { attraction: "HEP FIVE 摩天轮", fee: "¥1,000", stay: "—", pass: "✓ 免费", note: "北区。11:00–23:00，最后乘坐 22:45" },
  { attraction: "天保山大摩天轮", fee: "¥1,000", stay: "20 分钟", pass: "✓ 免费", note: "港湾区。位于海游馆旁，海游馆不在周游卡内" },
  { attraction: "海洋堂手办博物馆（Figure Museum）（KAIYODO FIGURE MUSEUM MIRAIZA OSAKA-JO）", fee: "¥1,000", stay: "50 分钟", pass: "✓ 免费", note: "9:30–17:30，位于大阪城公园内" },
  { attraction: "四天王寺", fee: "¥800", stay: "—", pass: "✓ 免费", note: "南区（天王寺）。中心伽蓝 ¥500 + 庭园 ¥300；10 月至 3 月 8:30–16:00" },
  { attraction: "天王寺动物园", fee: "¥800", stay: "—", pass: "✓ 免费", note: "南区（天王寺）。9:30–17:00；周一休园" },
  { attraction: "上方浮世绘馆", fee: "¥700", stay: "1 小时", pass: "✓ 免费", note: "南区（难波）。11:00–18:00；周一休馆" },
  { attraction: "大阪历史博物馆", fee: "¥600", stay: "1 小时 25 分钟", pass: "✓ 免费", note: "仅限常设展；周二休馆" },
  { attraction: "大阪城西之丸庭园", fee: "¥300", stay: "—", pass: "✓ 免费", note: "11 月至 2 月 9:00–16:30，3 月至 10 月 9:00–17:00；周一休园" },
  { attraction: "大阪市立自然史博物馆 + 长居植物园", fee: "¥300", stay: "1 小时", pass: "✓ 免费", note: "购买一张门票即可参观两处景点；11 月至 2 月 9:30–16:30；周一休馆" },
  { attraction: "日本环球影城", fee: "—", stay: "—", pass: "✗ 不包含", note: "需另外购买影城门票（Studio Pass）" },
  { attraction: "大阪海游馆", fee: "—", stay: "—", pass: "✗ 不包含", note: "需另外购票，票价按日期而定" },
];

/**
 * Two one-day models, Kita (Umeda and Osaka Castle) and Minami (Tennoji, Shinsekai and Namba):
 * regular adult fees plus a weekday Enjoy Eco Card (¥820), against the ¥3,500 pass. Same figures
 * as the English page.
 */
const modelRows = [
  { route: "结论", stops: "两种一日安排都划算；北区一日比南区一日多省 ¥1,400", stay: "—", admissions: "¥7,200 对 ¥5,800", total: "¥8,020 对 ¥6,620", vs: "周游卡分别省 ¥4,520 / ¥3,120" },
  { route: "北区：梅田与大阪城", stops: "15:00 前的梅田蓝天大厦 ¥2,000 → 从淀屋桥乘 Aqua-Liner ¥2,000 → 大阪城天守阁 ¥1,200 → 海洋堂手办博物馆 ¥1,000 → 天黑后的 HEP FIVE 摩天轮 ¥1,000", stay: "1 小时 + 55 分钟 + 1 小时 20 分钟 + 50 分钟 + 摩天轮", admissions: "¥7,200", total: "¥8,020", vs: "周游卡省 ¥4,520" },
  { route: "南区：天王寺、新世界与难波", stops: "四天王寺 ¥800 → 天王寺动物园 ¥800 → 通天阁 ¥1,500 → 上方浮世绘馆 ¥700 → 道顿堀游船 ¥2,000", stay: "寺院 + 动物园 + 1 小时 20 分钟 + 1 小时 + 30 分钟", admissions: "¥5,800", total: "¥6,620", vs: "周游卡省 ¥3,120" },
  { route: "差额", stops: "北区减南区", stay: "—", admissions: "¥1,400", total: "¥1,400", vs: "北区一日多省 ¥1,400" },
];

/** What a day costs without the pass: admissions plus a weekday Enjoy Eco Card (¥820). */
const breakEvenRows = [
  { day: "判断标准", sums: "门票合计超过 ¥2,680", admissions: "¥2,680+", without: "¥3,500+", verdict: "当天乘坐地铁游览景点时，购买周游卡更划算" },
  { day: "大阪城、梅田蓝天大厦（15:00 前）、道顿堀游船", sums: "¥1,200 + ¥2,000 + ¥2,000", admissions: "¥5,200", without: "¥6,020", verdict: "周游卡省 ¥2,520" },
  { day: "梅田蓝天大厦（15:00 前）、通天阁、大阪城", sums: "¥2,000 + ¥1,500 + ¥1,200", admissions: "¥4,700", without: "¥5,520", verdict: "周游卡省 ¥2,020" },
  { day: "大阪城、梅田蓝天大厦、HEP FIVE 摩天轮", sums: "¥1,200 + ¥2,000 + ¥1,000", admissions: "¥4,200", without: "¥5,020", verdict: "周游卡省 ¥1,520" },
  { day: "天守阁、御座船、西之丸庭园", sums: "¥1,200 + ¥1,800 + ¥300", admissions: "¥3,300", without: "¥4,120", verdict: "周游卡省 ¥620" },
  { day: "通天阁、四天王寺、天王寺动物园", sums: "¥1,500 + ¥800 + ¥800", admissions: "¥3,100", without: "¥3,920", verdict: "周游卡省 ¥420" },
  { day: "只去天守阁，然后购物", sums: "¥1,200", admissions: "¥1,200", without: "¥2,020", verdict: "无需购买周游卡：反而多花 ¥1,480" },
];

/** 1-day vs 2-day, with the verdict as the first row. */
const passVsRows = [
  { item: "结论", one: "只有一天观光、当天门票合计超过 ¥2,680 时购买", two: "两天都有收费景点时才购买：第二天门票合计超过 ¥680，就比 1 日券加 ¥820 的 Enjoy Eco Card 便宜" },
  { item: "价格", one: "¥3,500", two: "¥5,000（每天 ¥2,500）" },
  { item: "交通", one: "大阪地铁、市营巴士（部分线路除外）、New Tram，以及主要在大阪市内的阪急、阪神、京阪、近铁、南海", two: "同上，连续 2 天" },
  { item: "景点", one: "约 40 处免费，各 1 次", two: "约 40 处免费，2 天合计各 1 次" },
  { item: "有效期", one: "1 天，3:00 至次日 2:59", two: "首次使用当天及下一个日历日（不是 48 小时）" },
  { item: "最晚启用时间", one: "购买后 3 个月内，且不晚于 2027 年 3 月 31 日", two: "购买后 3 个月内，且不晚于 2027 年 3 月 31 日" },
];

/**
 * A timed 1-day route: the official "Ultimate Osaka Route" (osaka-amazing-pass.com/en/modelcourse.html).
 * Clock times and time at each stop are the site's; fees are the regular adult fees on service_free.html.
 */
const planRows = [
  { time: "全天合计", stop: "4 处免费景点 + 地铁", stay: "9:30–20:00", fee: "¥6,700 + ¥820 Enjoy Eco Card", total: "¥7,520", note: "与 ¥3,500 的周游卡相比：省 ¥4,020" },
  { time: "9:30–10:30", stop: "梅田蓝天大厦空中庭园观景台", stay: "1 小时", fee: "¥2,000", total: "¥2,000", note: "从梅田站（M16）出发。只在 15:00 前免费，所以排在第一站" },
  { time: "13:00–14:15", stop: "大阪城天守阁（主楼）", stay: "1 小时 15 分钟", fee: "¥1,200", total: "¥3,200", note: "先在梅田吃午饭，再乘地铁到谷町四丁目（C18）。最晚入场时间为 17:30" },
  { time: "15:00–16:20", stop: "通天阁观景台", stay: "1 小时 20 分钟", fee: "¥1,500", total: "¥4,700", note: "乘地铁到动物园前（K19）。在通天阁预约入场时段" },
  { time: "17:00–17:30", stop: "道顿堀游船", stay: "30 分钟", fee: "¥2,000", total: "¥6,700", note: "乘地铁到难波（M20）。请在白天凭周游卡兑换指定时段的船票，傍晚班次的船票会售罄。" },
  { time: "19:00–20:00", stop: "唐吉诃德道顿堀店摩天轮“惠比寿塔”", stay: "1 小时", fee: "非免费项目：立减 ¥100", total: "¥6,700", note: "吃完炸串晚餐后前往。这是优惠项目，不是免费入场" },
];

/**
 * Day 2 of a 2-day pass: the official "Osaka City View Enjoyment Route" (modelcourse.html), with
 * the HEP FIVE wheel added in the evening. None of these repeats a day-1 stop.
 */
const planDay2Rows = [
  { time: "2 天合计", stop: "第 1 天 ¥7,520 + 第 2 天 ¥6,320", stay: "连续 2 天", fee: "门票 ¥12,200 + 2 × ¥820", total: "¥13,840", note: "与 ¥5,000 的 2 日券相比：省 ¥8,840" },
  { time: "9:50–10:50", stop: "长居植物园与大阪市立自然史博物馆", stay: "1 小时", fee: "¥300", total: "¥300", note: "从梅田到长居站（M26）。购买一张门票即可参观两处景点；周一休馆" },
  { time: "13:00–13:50", stop: "圣玛丽亚号日间观光游船", stay: "50 分钟", fee: "¥2,000", total: "¥2,300", note: "先在天保山吃午饭；大阪港站（C11）。在乘船处出示二维码" },
  { time: "14:10–14:30", stop: "天保山大摩天轮", stay: "20 分钟", fee: "¥1,000", total: "¥3,300", note: "位于海游馆旁，海游馆不在周游卡内" },
  { time: "15:20–16:50", stop: "咲洲 Cosmo Tower 观景台", stay: "1 小时 30 分钟", fee: "¥1,200", total: "¥4,500", note: "大阪港 → 宇宙广场站（C10）。周一休馆" },
  { time: "傍晚", stop: "梅田 HEP FIVE 摩天轮", stay: "—", fee: "¥1,000", total: "¥5,500", note: "在官网推荐路线的基础上新增此景点；最晚乘坐时间为 22:45" },
  { time: "第 2 天合计", stop: "5 处免费景点 + 地铁", stay: "9:50 至傍晚", fee: "¥5,500 + ¥820 Enjoy Eco Card", total: "¥6,320", note: "不要安排在周一：长居与 Cosmo Tower 休馆" },
];

/** Before you buy: the rules from info.html and howto_about_1day.html, re-read 13 Dec 2026. */
const beforeBuyRows = [
  { item: "简而言之", rule: "在使用日前在线购买；观光当天早上 3:00 以后点击“Start Using”；1 日券在次日凌晨 2:59 失效" },
  { item: "1 日券何时失效", rule: "周游卡的单日有效时段为 3:00 至次日 2:59。在 0:00 至 2:59 之间启用，会在 3:00 失效。电车：从首班车到末班车；景点：到各景点的最晚入场时间为止" },
  { item: "2 日券", rule: "首次使用当天及下一个日历日，不是启用后 48 小时。每处景点在 2 天内合计免费 1 次，而不是每天 1 次" },
  { item: "形式", rule: "仅限电子票，没有实体票。需在能上网、带摄像头的智能手机或平板电脑上出示实时二维码；不接受截图和打印件" },
  { item: "各年龄价格", rule: "成人和儿童同为 ¥3,500 / ¥5,000；不设儿童券" },
  { item: "购买渠道", rule: "仅限在线购买（官方 SURUTTO QRtto 商店或 Klook）。仅限信用卡，不接受借记卡；每次最多 4 张，购买后可转让" },
  { item: "最晚启用时间", rule: "购买后 3 个月内，且不晚于 2027 年 3 月 31 日（2026 年版，发售期 2026 年 3 月 25 日至 2027 年 3 月 31 日）" },
  { item: "退款", rule: "未使用且仍在有效期内：免手续费退款。使用后：不能退款，即使游船停航或设施闭馆也不例外" },
  { item: "需另外付费", rule: "JR、指定席特急、机场巴士（Limousine Bus）、特别展，以及大阪市区以外的行程" },
];

const whoFor = [
  {
    title: "适合购买的情况",
    desc: `当天计划游览的周游卡适用景点，门票总额超过 ¥2,680，并且要乘地铁往返：15:00 前的梅田蓝天大厦和道顿堀游船（各 ¥2,000），仅这两处景点的门票总额就已超过该金额。周游卡 ${PASS_1_DAY}，只去一次 ¥1,200 的大阪城并不划算。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: "不必购买的情况",
    desc: "你在大阪主要去日本环球影城和海游馆（两者都不在周游卡内），或当天只有一两处收费景点。买 ¥820 的 Enjoy Eco Card，或只乘几次时用 ICOCA，花费更少。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9l-6 6M9 9l6 6" />
      </svg>
    ),
  },
  {
    title: "1 日券与 2 日券",
    desc: `2 日券 ${PASS_2_DAY}，比 1 日券贵 ¥1,500。与 1 日券加第二天 ¥820 的 Enjoy Eco Card（合计 ¥4,320）相比，只要第二天的收费门票超过 ¥680，2 日券就更便宜：去一次通天阁就够了。价格于${CHECKED}确认。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "在线用信用卡购买",
    desc: "官方周游卡通过 SURUTTO QRtto 在线销售；官方常见问题说明不能在售票处购买。只能用信用卡付款，不接受借记卡；每次最多可购买 4 张。未使用且仍在有效期内的周游卡可免手续费退款；使用后不能退款。也可以通过 Klook 购买。",
  },
  {
    title: "用智能手机出示，不能用截图",
    desc: "这是电子票，没有纸质票。你需要一部能上网、带摄像头的智能手机或平板电脑；官网说明不接受截图和打印件，要出示的是手机上实时显示的二维码。",
  },
  {
    title: "观光当天 3:00 以后点击“Start Using（开始使用）”",
    desc: "周游卡的单日有效时段为 3:00 至次日 2:59。在 0:00 至 2:59 之间启用，会在 3:00 失效，所以不要在深夜回住处的路上启用。必须在购买后 3 个月内、且不晚于 2027 年 3 月 31 日开始使用。",
  },
  {
    title: "通过车站闸机、下巴士或进入景点时扫描二维码",
    desc: "进站检票口、下巴士时以及每个景点都要出示二维码。没有二维码检票机的车站，请向站务员出示。乘坐指定席特急需要另外购票。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年大阪周游卡值得买吗？",
    a: `值得，前提是当天去两处以上的大型收费景点。2026 年版 1 日券 ${PASS_1_DAY}、2 日券 ${PASS_2_DAY}，与 2025 年版相同（2025 年版把 1 日券从 ¥3,300 调高）。加上平日 ¥820 的地铁一日券，门票合计超过 ¥2,680 就回本：大阪城（¥1,200）加通天阁（¥1,500）就已足够。北区一日（梅田蓝天大厦、Aqua-Liner、大阪城、海洋堂手办博物馆、HEP FIVE）原价合计 ¥8,020，南区一日（四天王寺、天王寺动物园、通天阁、上方浮世绘馆、道顿堀游船）¥6,620。${CHECKED}在 osaka-amazing-pass.com 确认。`,
  },
  {
    q: "大阪周游卡可以免费进入哪些景点？",
    a: `2026 年官方清单上的 41 处景点（${CHECKED}确认），各免费 1 次，并可不限次数乘坐大阪地铁、市营巴士、New Tram 及大阪市内的私营铁路。日常可去的前 5 项——15:00 前的梅田蓝天大厦观景台、道顿堀游船、Aqua-Liner、WONDER CRUISE 和圣玛丽亚号日间游船——各 ¥2,000，合计 ¥10,000；其次是御座船（¥1,800）、Captain Line 渡轮（¥1,700）和通天阁（¥1,500）。大阪乐高探索中心（¥3,300）仅在指定日期免费。日本环球影城、海游馆和 JR 不包含在内。`,
  },
  {
    q: "去几处景点才能回本？",
    a: `把当天的地铁车费算进去，去 2 处 ¥2,000 的景点，或 3 处 ¥1,000–¥1,500 的景点即可。与平日 ¥820 的 Enjoy Eco Card 相比，门票合计超过 ¥2,680（周末 ¥2,880）时，${PASS_1_DAY} 的周游卡就划算：大阪城（¥1,200）加通天阁（¥1,500）就已足够。只乘车的话，大阪地铁一日券更便宜。${CHECKED}确认。`,
  },
  {
    q: "大阪周游卡 2 日券值得买吗？",
    a: `只有两天都有收费景点时才值得。2 日券（${PASS_2_DAY}）的有效期为首次使用当天及下一个日历日，不是 48 小时，而且每处景点在 2 天内合计免费 1 次。第二天门票合计超过 ¥680，2 日券就比 1 日券加第二天 ¥820 的 Enjoy Eco Card 便宜；包含 9 处免费景点的 2 日路线按原价合计 ¥13,840。如果第二天去日本环球影城或海游馆，请买 1 日券。`,
  },
  {
    q: "大阪周游卡 1 日券几点失效？",
    a: `次日凌晨 2:59：官网把周游卡的一天定为 3:00 至次日 2:59。在午夜至 2:59 之间启用的周游卡会在 3:00 失效，所以请在观光当天 3:00 以后点击“Start Using”。电车可乘到末班车；各景点可用到各自的最晚入场时间，梅田蓝天大厦只到 15:00。${CHECKED}确认。`,
  },
];

const tourPicksTop = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "大阪道顿堀白天美食之旅",
    desc: "三小时拼团徒步游，时间为 11:00–14:00，每团 2 至 10 人，品尝炸串、章鱼烧、居酒屋时令午餐套餐与当地甜点",
  }),
  withKlookLocale(hotelKintetsuUniversalCityKlook, LOCALE, {
    title: "大阪环球影城近铁酒店（Hotel Kintetsu Universal City）",
    desc: "位于环球城站旁的官方酒店，门前设有机场巴士站",
  }),
  withKlookLocale(parkFrontHotelUsjKlook, LOCALE, {
    title: "日本环球影城园前酒店（The Park Front Hotel）",
    desc: "位于环球城、正对乐园入口广场的官方酒店",
  }),
];

const tourPicksDaysOut = [
  withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, {
    title: "京都奈良一日游：嵯峨野小火车、奈良公园与伏见稻荷",
    desc: "从大阪出发，游览岚山、嵯峨野观光小火车、奈良公园与伏见稻荷千本鸟居",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "京都精华景点一日巴士游",
    desc: "一天内跟随导游游览清水寺、金阁寺、伏见稻荷与岚山竹林",
  }),
];

const tripPrepItems = [
  withKlookLocale(osakaAmazingPassTripPrep[0], LOCALE, {
    label: "大阪道顿堀白天美食之旅",
    why: "时间为 11:00–14:00，在道顿堀，离道顿堀游船码头步行不远，可以安排在上午游览大阪城之后、乘船之前。",
    ctaLabel: "查看美食之旅 →",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[1], LOCALE, {
    label: "京都奈良一日游：嵯峨野小火车、奈良公园与伏见稻荷",
    why: "周游卡的适用范围仅限大阪市内，京都和奈良的一日游需要另外预订；这个行程从大阪出发。",
    ctaLabel: "查看京都奈良一日游 →",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[2], LOCALE, {
    label: "难波酒店",
    why: "位于御堂筋线沿线，步行可到道顿堀，也是前往关西机场的南海电铁起点站，因此，使用周游卡的当天可以方便地从住宿地点出发并返回。",
    ctaLabel: "在 Klook 查看难波酒店 →",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[3], LOCALE, {
    label: "南海特急 Rapi:t 车票",
    why: "持标准版周游卡无法乘车前往关西机场。Rapi:t 从机场开往难波，即使是机场版周游卡，指定席也要另付费用。",
    ctaLabel: "查看 Rapi:t 车票 →",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[4], LOCALE, {
    label: "JR 机场特急 HARUKA 车票",
    why: "从关西机场前往天王寺、大阪与新大阪的 JR 路线。周游卡不适用于 JR 线路。",
    ctaLabel: "查看 HARUKA 车票 →",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "大阪周游卡" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function PassCta() {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
      <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 220px" }}>
        在 Klook 查看大阪周游卡 →
      </KlookLink>
    </div>
  );
}

const PLAN_HEAD = ["时间", "景点", "停留时间", "成人原价", "累计", "交通与备注"];

export default function ZhCnOsakaAttractionsPassPage({ updated }: { updated: PageUpdated }) {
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

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            1 日券 {PASS_1_DAY}、2 日券 {PASS_2_DAY}：可不限次数乘坐市内电车和巴士，并免费游览 41 处景点。当天门票合计超过 ¥2,680 就划算，但不适用于日本环球影城和海游馆。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方价格", "北区与南区一日方案"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText} style={{ marginTop: 0 }}>
              <strong>2026 年大阪周游卡（Osaka Amazing Pass）1 日券 {PASS_1_DAY}，2 日券 {PASS_2_DAY}（连续 2 天有效）</strong>
              （官网，{CHECKED}确认；成人与儿童同价），可不限次数乘坐大阪地铁、市营巴士和市内私铁，并免费进入 41 处景点。<strong>把地铁车费算进去，去 3 处 ¥1,000 以上的景点，或 2 处 ¥2,000 的景点就能回本</strong>：门票合计超过 ¥2,680，再加平日 ¥820 的地铁一日券，例如大阪城（¥1,200）加通天阁（¥1,500）；原价最高的 5 处日常景点仅门票就合计 ¥10,000。北区一日（梅田与大阪城）按原价合计 ¥8,020，南区一日（天王寺与难波）¥6,620；日本环球影城和海游馆都不包含在内。
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1 日券</p>
                <p className={styles.verdictStatValue}>{PASS_1_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2 日券</p>
                <p className={styles.verdictStatValue}>{PASS_2_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>不包含</p>
                <p className={styles.verdictStatValue}>日本环球影城与海游馆</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>形式</p>
                <p className={styles.verdictStatValue}>仅电子票</p>
              </div>
            </div>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["code-oap5offyearend"]} locale="zh-cn" />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                大阪周游卡 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                海游馆门票 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): EsimCtaTop (Simbye first) moved here directly under the main CTA, before the first H2. */}
        <EsimCtaTop />

        <KlookTourPicks
          heading="周游卡未涵盖的费用：餐饮及日本环球影城附近的住宿"
          intro="周游卡包含交通和景点门票，不包含餐饮费用及日本环球影城当天的游玩费用。参加道顿堀美食之旅，可以在游船码头附近享用一餐；住在环球城的酒店，另外安排的日本环球影城那一天出门就是乐园入口。请在商品页面查询所选出行日期的实时价格。"
          tours={tourPicksTop}
        />
        {/* task-jtk-20261207-04: the USJ same-day guide, directly under the tour and USJ-hotel cards. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>USJ 那一天不在周游卡范围内：园区门口的官方酒店比较请见 <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={officialLink}>USJ 酒店指南（英文）</Link>，难波、梅田等住宿区域请见 <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={officialLink}>大阪住宿区域（英文）</Link>。</p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>2026 年大阪周游卡多少钱？</h2>
          <p className={styles.bodyText}>
            1 日券 {PASS_1_DAY}，2 日券 {PASS_2_DAY}（连续 2 天有效），发售期为 2026 年 3 月 25 日至 2027 年 3 月 31 日。不分年龄统一收费，不设儿童票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["种类", "价格", "有效期", "备注"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.version}>
                      <td className={styles.tdProvider}>{row.version}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}><strong>{row.price}</strong></td>
                      <td style={{ fontSize: "0.88rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。{CHECKED}根据{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            与官方券种说明页确认。2024 年版（发售期 2024 年 6 月 17 日至 2025 年 3 月 31 日）为 ¥3,300 / ¥5,500，见同一官方页面的{" "}
            <a href="https://web.archive.org/web/20241101000000/https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              2024 年 11 月 1 日存档
            </a>
            ；票价仍标为 ¥2,500 的旧攻略，信息更为过时。
          </SourceNote>
        </section>

        {/* Worth it after the price increase */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>划算吗</span>
          <h2 className={styles.sectionTitle}>2026 年大阪周游卡划算吗？</h2>
          <p className={styles.bodyText}>
            当天门票合计超过 ¥2,680（两处大型收费景点）就划算；如果只参观门票为 ¥1,200 的大阪城天守阁，就不划算。涨价发生在 2025 年版：1 日券从 ¥3,300 涨到 ¥3,500，2 日券从 ¥5,500 降到 ¥5,000；2026 年版两种价格都没有变，因此，要让 {PASS_1_DAY} 的周游卡划算，景点门票总额需比 2024 年多出 ¥200。
          </p>
        </section>

        {/* Break-even (R03, 13 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>回本</span>
          <h2 className={styles.sectionTitle}>去几处景点才能回本？</h2>
          <p className={styles.bodyText}>
            <strong>当天也乘地铁的话，去 3 处 ¥1,000 以上的景点，或 2 处 ¥2,000 的景点。</strong>与平日 ¥820 的地铁一日券相比，门票合计超过 ¥2,680（周末 ¥2,880）时，{PASS_1_DAY} 的周游卡就划算；如果当天全程步行，仅门票就需超过 {PASS_1_DAY}。
          </p>
          <p className={styles.bodyText}>
            下表计算不买周游卡时每天的花费：景点门票原价加上平日地铁一日券 Enjoy Eco Card（¥820）的费用。合计超过 {PASS_1_DAY} 时，周游卡更便宜。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["一日安排", "原价门票", "门票合计", "不买周游卡（+ ¥820）", `与 ${PASS_1_DAY} 相比`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {breakEvenRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sums}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.admissions}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.without}</td>
                      <td style={{ fontSize: "0.88rem" }}><strong>{row.verdict}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。门票为周游卡官方景点清单上的成人原价，{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ，{CHECKED}确认；梅田蓝天大厦、通天阁和 HEP FIVE 的票价已于{VENUES_CHECKED}与各设施官网核对一致，HEP FIVE 的 ¥1,000 于{HEP_RECHECKED}再次核对。Enjoy Eco Card 价格来自大阪地铁，{METRO_CHECKED}。周末地铁一日券的价格为 ¥620，表中各行的差额均会缩小 ¥200。
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            有两个细节会影响计算。梅田蓝天大厦只在 15:00 前免费，之后持周游卡仅可享受 9 折优惠，所以请安排在上午；开放时间见{" "}
            <Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={officialLink}>
              梅田蓝天大厦门票攻略
            </Link>
            。另外，只去大阪城并不划算：天守阁、御座船和西之丸庭园合计 ¥3,300，还要加上地铁车费才会超过周游卡的价格。各项票价见{" "}
            <Link href="/zh-cn/guides/attractions/osaka-castle-tickets" style={officialLink}>
              大阪城天守阁门票攻略
            </Link>
            。
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free attractions + Kita / Minami day models */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>免费景点</span>
          <h2 className={styles.sectionTitle}>大阪周游卡可以免费进入哪些景点？</h2>
          <p className={styles.bodyText}>
            2026 年官方清单上的 41 处景点（{CHECKED}确认），各免费 1 次，并可不限次数乘坐大阪地铁、市营巴士（部分线路除外）、New Tram，以及主要在大阪市内的阪急、阪神、京阪、近铁、南海电车。原价最高的 5 处日常景点各 ¥2,000，{PASS_1_DAY} 的周游卡可抵原价 ¥10,000。下表按原价从高到低列出大多数行程会用到的收费景点；JR、日本环球影城和海游馆不包含在内。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点", "成人原价", "停留时间", "使用周游卡", "区域与条件"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {facilityRows.map((row) => (
                    <tr key={row.attraction}>
                      <td className={styles.tdProvider}>{row.attraction}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.fee}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。门票、开放时间与条件来自官方景点清单{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ；停留时间来自官方推荐路线{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>
            （不在推荐路线上的景点标为“—”）。圣玛丽亚号日间游船现标为 ¥2,000。清单在一年中会有变动，请按你的出行日期确认。
          </SourceNote>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            北区还是南区：用周游卡玩一天能省多少？
          </h3>
          <p className={styles.bodyText}>
            <strong>北区一日价值 ¥8,020，南区一日价值 ¥6,620，周游卡只要 {PASS_1_DAY}</strong>（景点门票原价加平日 ¥820 的地铁一日券）。北区一日多省 ¥1,400，因为其中的游船和观景台各 ¥2,000；南区一日适合住在天王寺或道顿堀一带，但不要安排在周一，动物园和上方浮世绘馆当天休馆。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["一日方案", "景点与成人原价", "停留时间", "门票合计", "+ ¥820 地铁一日券", `与 ${PASS_1_DAY} 相比`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {modelRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.admissions}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.total}</td>
                      <td style={{ fontSize: "0.88rem" }}><strong>{row.vs}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。成人原价来自{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ；各站停留时间来自{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              官方推荐路线
            </a>
            ；Enjoy Eco Card 平日 ¥820，来自{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              大阪地铁
            </a>
            （{METRO_CHECKED}）。梅田蓝天大厦只在 15:00 前免费；3 月 25 日至 4 月 10 日 Aqua-Liner 不适用周游卡。
          </SourceNote>
          <PassCta />
        </section>

        {/* 1-day plan */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>1 日行程</span>
          <h2 className={styles.sectionTitle}>大阪周游卡 1 日和 2 日行程怎么安排？</h2>
          <p className={styles.bodyText}>
            <strong>1 天：原价 ¥7,520，周游卡 {PASS_1_DAY}；2 天：原价 ¥13,840，2 日券 {PASS_2_DAY}。</strong>下面两条路线都按官网推荐的路线安排，逐站按成人原价门票计算，再加上乘地铁用的平日 Enjoy Eco Card。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            大阪周游卡 1 日行程：仅花 {PASS_1_DAY}，即可享受原价合计 ¥7,520 的景点门票及交通服务
          </h3>
          <p className={styles.bodyText}>
            9:30 梅田蓝天大厦，午饭后大阪城，15:00 通天阁，17:00 道顿堀游船，晚饭后乘惠比寿塔摩天轮。五处中有四处可用周游卡免费进入，按原价合计 ¥6,700，加上一整天的地铁车费为 ¥7,520，而周游卡只要 {PASS_1_DAY}。各景点的游览时间及停留时长均参考官网推荐路线；顺序按周游卡的使用条件安排，梅田蓝天大厦只在 15:00 前免费。另外两条较短的一日路线，同样逐站计价，并按关西机场抵达时间安排，见{" "}
            <Link href="/guides/attractions/osaka-1-day-itinerary">大阪一日游攻略（英文）</Link>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {PLAN_HEAD.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fee}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}><strong>{row.total}</strong></td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。时间来自官方推荐路线{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>
            （“See, Ride, and Eat!! The Ultimate Osaka Route”），该页面将惠比寿塔摩天轮列为优惠 ¥100 的项目，而不是免费入场；门票来自官方景点清单{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ；Enjoy Eco Card 平日 ¥820，来自{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              大阪地铁
            </a>
            。码头位置与时段换票方法见{" "}
            <Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={officialLink}>
              道顿堀游船攻略
            </Link>
            。
          </SourceNote>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            大阪周游卡 2 日行程：用 {PASS_2_DAY} 游览原价 ¥13,840 的景点与交通
          </h3>
          <p className={styles.bodyText}>
            第 1 天按上面的路线，第 2 天去港湾一带。每处景点在 2 天内只能免费进入 1 次，所以第 2 天安排不同的景点：上午长居植物园，午饭后圣玛丽亚号和天保山摩天轮，15:20 咲洲 Cosmo Tower，天黑后去梅田的 HEP FIVE 摩天轮。门票合计 ¥5,500，加上地铁车费为 ¥6,320。请避开周一，长居植物园及 Cosmo Tower 观景台当天不开放。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {PLAN_HEAD.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planDay2Rows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fee}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}><strong>{row.total}</strong></td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。第 2 天的时间来自{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>{" "}
            上的官方路线“Osaka City View Enjoyment Route”，并以 HEP FIVE 摩天轮替换路线中的梅北温泉（Umekita Onsen，属于优惠项目，不是免费入场）；门票、开放时间与休馆日来自{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            。圣玛丽亚号 1 月 12 日至 2 月 5 日停航。
          </SourceNote>
          <PassCta />
        </section>

        <KlookTripPrep
          label="同一天"
          heading="使用周游卡的那一天，还要预订什么？"
          intro="周游卡包含市内电车和约 40 处景点门票。以下是周游卡未涵盖、需要另外预订的项目：美食之旅、京都奈良一日游、难波的酒店和机场列车。"
          items={tripPrepItems}
        />

        <BookingEsimCard lead="一整天都要用周游卡的二维码？抵达日本前先准备好手机上网。" />

        {/* 1-day vs 2-day vs no pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>大阪周游卡 2 日券值得买吗？</h2>
          <p className={styles.bodyText}>
            只有两天都有收费景点时才值得：第二天的收费门票超过 ¥680，2 日券就比 1 日券加 ¥820 的 Enjoy Eco Card 便宜。有效期为首次使用当天及下一个日历日——不是 48 小时——而且每处景点在 2 天内合计免费 1 次，所以第二天要安排新的景点（上面的 2 日路线按原价合计 ¥13,840，2 日券只要 {PASS_2_DAY}）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "大阪周游卡 1 日券", "大阪周游卡 2 日券"].map((h, i) => (
                      <th key={h || `blank-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passVsRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.one}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.two}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            与{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              1 日券／2 日券说明页
            </a>
            。
          </SourceNote>
        </section>

        {/* vs Osaka Metro day pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>与地铁一日券比较</span>
          <h2 className={styles.sectionTitle}>大阪周游卡和大阪地铁一日券，哪个更便宜？</h2>
          <p className={styles.bodyText}>
            只乘车的话，选大阪地铁一日券（Enjoy Eco Card）：平日 ¥820（周末 ¥620），乘到第 4 次 ¥240 的地铁就划算。当天门票合计在平日超过 ¥2,680（周末超过 ¥2,880）时，{PASS_1_DAY} 的大阪周游卡更便宜，而且还可乘坐市内的私铁。只乘一到三次的话，用 ICOCA 按次付费即可。如果只需要不限次数乘坐地铁，{" "}
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={officialLink}>
              大阪地铁一日券
            </Link>
            一文完整比较了 Enjoy Eco Card、Yoh-okoshi 30 小时券和 ICOCA。
          </p>
          <SourceNote>
            最后确认：{CHECKED_ISO}。大阪周游卡数据来自{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com
            </a>
            ；Enjoy Eco Card 来自{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              大阪地铁
            </a>
            （{METRO_CHECKED}）；¥240 的车费来自大阪地铁，{FARE_CHECKED}。完整比较见{" "}
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={officialLink}>
              大阪地铁一日券与 Enjoy Eco Card 攻略
            </Link>
            。
          </SourceNote>
        </section>

        {/* Airport versions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>机场版周游卡</span>
          <h2 className={styles.sectionTitle}>从机场前往大阪市区，该买哪一种大阪周游卡？</h2>
          <p className={styles.bodyText}>
            <strong>伊丹机场（ITM）版，¥3,800 / ¥5,400：</strong>在标准周游卡的基础上，另含从大阪机场到万博纪念公园站的大阪单轨电车与北大阪急行，并增加万博纪念公园。适合乘国内航班抵达伊丹机场；不能在关西机场使用。
          </p>
          <p className={styles.bodyText}>
            <strong>关西机场（KIX）28 小时券，¥5,300：</strong>2026 年 10 月 1 日起发售，首次使用起 28 小时有效，另含 1 次从关西机场站到难波的南海电铁乘车，不含回程。Rapi:t 等指定席特急仍需另外购票。适合下午抵达、第二天在市内观光一整天；如果深夜抵达，28 小时的有效期可能还未充分利用便已结束。机场列车的比较见{" "}
            <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={officialLink}>
              HARUKA 与南海 Rapi:t 比较
            </Link>
            。{CHECKED}确认。
          </p>
          <p className={styles.bodyText}>
            周游卡不包含 JR。乘 JR 去京都、奈良或姬路一日游，以及从机场乘 HARUKA，可以搭配 JR 西日本的区域周游券{" "}
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={officialLink}>
              JR关西地区周游券（关西地区铁路周游券）
            </Link>
            ，价格为 1 日 ¥2,700 至 4 日 ¥6,700。
          </p>
        </section>

        {/* Activation */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购买前须知</span>
          <h2 className={styles.sectionTitle}>大阪周游卡 1 日券几点失效？</h2>
          <p className={styles.bodyText}>
            <strong>次日凌晨 2:59：官网把周游卡的一天定为 3:00 至次日 2:59。</strong>在午夜至 2:59 之间启用的周游卡会在 3:00 失效，所以请在观光当天 3:00 以后点击“Start Using”——不要在深夜回住处的路上启用。购买前需要了解的其他规则见下表。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["购买前须知", "官方规则（2026 年版）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {beforeBuyRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后确认：{CHECKED_ISO}。来自{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            与{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/howto_about_1day.html
            </a>
            。
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            当天启用时间过晚，也会降低周游卡的性价比。御座船 16:30 停止运营，西之丸庭园 11 月至 2 月 16:30 关门（3 月起 17:00），梅田蓝天大厦只在 15:00 前免费，所以午饭后才启用，就会错过那些能充分发挥周游卡价值的景点。傍晚可去的景点包括营业到 21:00、从太左卫门桥码头出发的{" "}
            <Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={officialLink}>
              道顿堀游船
            </Link>
            、开到 21:45 的通天阁，以及最后乘坐时间为 22:45 的 HEP FIVE 摩天轮，这些适合留到最后。时间来自官方景点清单与各设施，{CHECKED}确认。{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={officialLink}>
              大阪 2 天行程（英文）
            </Link>
            就是按这个顺序安排的。
          </p>
        </section>

        {/* How to buy */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购买步骤</span>
          <h2 className={styles.sectionTitle}>在哪里购买大阪周游卡？</h2>
          <p className={styles.bodyText}>
            只能用信用卡在线购买：官方的 SURUTTO QRtto 商店或 Klook。官方常见问题（{CHECKED}确认）说明不能在售票处购买；周游卡是手机上的电子票，请在使用日前买好，在使用当天早上启用。
          </p>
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
          <SourceNote>购买与使用规则来自官网及常见问题页面，{CHECKED}确认。Klook 的价格因日期而异，请在产品页查看你出行日期的价格。</SourceNote>
          <PassCta />
        </section>

        {/* Not included */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>不包含的景点</span>
          <h2 className={styles.sectionTitle}>哪些景点不包含在内？</h2>
          <p className={styles.bodyText}>
            日本环球影城和大阪海游馆是两处不在周游卡适用范围内的热门景点，请另外购票，并各留出一天。海游馆门票按游览日期单独销售；旁边的天保山大摩天轮，以及往返海游馆与日本环球影城的 Captain Line 渡轮，都包含在周游卡内。
          </p>
          <p className={styles.bodyText}>
            清单上部分设施会闭馆或只在特定季节开放。{CHECKED}的官方清单显示：大阪市立住居博物馆 2026 年 9 月 1 日至 2027 年 1 月 5 日闭馆，国立国际美术馆 2026 年 11 月 4 日至 2027 年 3 月 31 日不适用，OSAKA WHEEL（仅限伊丹机场版）因维修停运、未公布恢复日期，大川樱花游船只在 3 月 24 日至 4 月 12 日运营。特别展、指定席特急、机场巴士（Limousine Bus）以及适用区域以外的交通，都需另外付费。
          </p>
          <p className={styles.bodyText}>
            主题乐园请看{" "}
            <Link href="/zh-cn/guides/attractions/usj-tickets-express-pass" style={officialLink}>
              日本环球影城门票与快速通关攻略
            </Link>
            ；水族馆请看{" "}
            <Link href="/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={officialLink}>
              大阪海游馆门票攻略
            </Link>
            。{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={officialLink}>
              大阪必去景点汇总（英文）
            </Link>
            将使用周游卡的观光日与日本环球影城或海游馆的游览日分开安排，{" "}
            <Link href="/zh-cn/guides/attractions" style={officialLink}>
              日本景点攻略汇总
            </Link>
            则介绍其他城市。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="大阪周游卡常见问题" />

        <KlookTourPicks
          heading="以大阪为住宿区域的一日游"
          intro="大阪是关西住宿最便宜的城市，适合作为京都和奈良一日游的出发地。请在商品页面查询所选出行日期的实时价格。"
          tours={tourPicksDaysOut}
        />

        <Related
          items={[
            { href: "/guides/attractions/osaka-3-day-itinerary", title: "大阪 3 天行程（2026）：逐日安排与预订（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪 2 天行程（2026）：逐日安排与预订（英文）" },
            { href: "/zh-cn/guides/attractions/dotonbori-river-cruise", title: "道顿堀游船 2026：¥2,000、约20分钟、班次时刻" },
            { href: "/zh-cn/guides/attractions/osaka-castle-tickets", title: "大阪城天守阁门票 2026：多少钱？成人¥1,200・开放时间" },
            { href: "/zh-cn/guides/attractions/umeda-sky-building-tickets", title: "梅田蓝天大厦空中庭园门票 2026：¥2,000・开放时间" },
            { href: "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海游馆门票：成人 ¥2,700–3,500、儿童 ¥1,400 起" },
            { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城门票与快速通关（2026）：价格与购买方式" },
            { href: "/zh-cn/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）" },
            { href: "/zh-cn/guides/transport/osaka-metro-pass", title: "大阪地铁一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景点（2026）：哪些景点适合使用周游卡（英文）" },
            { href: "/guides/attractions/nara-day-trip", title: "奈良一日游（2026）：大阪或京都出发与东大寺门票（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地铁、IC 卡与周游券（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>计划使用大阪周游卡进行一日游？</h2>
            <p className={styles.ctaBannerDesc}>
              大阪周游卡包含市内电车和约 40 处景点门票。海游馆不在周游卡内，请另外预订门票。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看大阪周游卡 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看海游馆门票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
