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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  icCardsPayBeforeLand,
  jrPassWholeJapan,
  klookEsim,
  osakaAmazingPass,
  osakaMetroDayPass,
  tokyoSubwayTicket,
  hanedaLimousineBus,
  naritaExpressRoundTripUrl,
  keiseiSkylinerUrl,
  jrHarukaUrl,
  nankaiRapitUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";

// Mirrors the English page (/guides/transport/ic-cards-japan) section by section as of
// 2026-12-08 (task jtk-20261208-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's; nothing added.
// Title term: 日本交通卡 — the word Simplified-Chinese results use (haniseoul.com/zh-CN
// icoca-vs-suica-pasmo, gltjp.com/zh-hans "Suica(西瓜卡)完整指南", jreast.co.jp/multi/zh-CHS),
// with Suica written 西瓜卡（Suica）.
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.
// jtk-20261220-C01 (20 Dec 2026): GSC 28 days showed this page landing on "关西机场 icoca 退卡 手续费" / "icoca 关西机场
// 退卡手续费" (positions 4–7, 0 clicks), so the title, H1 and first sentence now answer the ICOCA refund. Read by node
// fetch on 20 Dec 2026: jr-odekake.net/icoca/guide/refund.html (ICOCA refund = card balance − ¥220 fee + ¥500
// deposit; if the balance is ¥220 or less only the ¥500 deposit is returned; refunds at JR West stations in the ICOCA
// area — ticket office, green machines, and the pink machines for unregistered ICOCA, not between 0:50 and 5:00;
// Mobile ICOCA / Apple Pay ICOCA have no deposit) and westjr.co.jp/global/en/howto/icoca/ (ICOCA sold at the JR
// ticket office at Kansai Airport Station, ¥2,000 incl. ¥500 deposit). First title change for this page; the
// "日本交通卡" check-i18n term stays in the title.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/ic-cards-japan";
const TITLE = "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026";
const H1 = "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026：Suica、PASMO、ICOCA、TOICA 怎么选";
const DESC =
  "ICOCA 退卡手续费 ¥220，从余额扣除，¥500 押金照退；余额不足 ¥220 只退押金。关西机场站可退卡。另比较 Suica、PASMO。";
const ICOCA_REFUND = "https://www.jr-odekake.net/icoca/guide/refund.html";
// R02 (31 Dec 2026): refund page re-read; same formula, fee, machines and hours.
const ICOCA_REFUND_CHECKED = dateLabel("2026-12-31", LOCALE);

const LAST_CHECKED_ISO = "2026-12-04";
const TODAY = dateLabel(LAST_CHECKED_ISO, LOCALE);
const CHECKED = dateLabel("2026-10-28", LOCALE);
const RECHECKED = dateLabel("2026-11-11", LOCALE);
const PASS_CHECKED = dateLabel("2026-10-26", LOCALE);
const OSAKA_CHECKED = dateLabel("2026-10-20", LOCALE);

const SOURCES = {
  suica: "https://www.jreast.co.jp/multi/en/pass/suica.html",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/welcomesuica.html",
  welcomeSuicaBuy: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  pasmoVisitors: "https://www.pasmo.co.jp/visitors/en/",
  icoca: "https://www.westjr.co.jp/global/en/howto/icoca/",
  icocaApplePay: "https://www.westjr.co.jp/global/en/howto/icoca/applepay/",
  toicaBuy: "https://toica.jr-central.co.jp/purchase/window.html",
  toicaRefund: "https://toica.jr-central.co.jp/howto/various-settings/refund.html",
  toicaIos: "https://toica.jr-central.co.jp/ic/applepay/index.html",
  welcomeSuicaMobile: "https://www.jreast.co.jp/en/multi/welcomesuicamobile/",
  welcomeSuicaMobileApp: "https://apps.apple.com/us/app/id6738336566",
  tokyoMetroTap: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
  icocaBuy: "https://www.jr-odekake.net/icoca/purchase/icoca.html",
  mobileIcoca: "https://www.jr-odekake.net/icoca/mobileicoca/",
  icocaHarukaEnd: "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf",
  harukaOneWay: "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/",
  kansaiOnePass: "https://kansaionepass.com/index_en.html",
  kansaiOnePassEnd: "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf",
} as const;

// R02 (31 Dec 2026): the English page's ICOCA section (id="icoca"), same rows and sources, read 31 Dec 2026.
// The refund steps are not repeated: this page's own ICOCA refund section (id="icoca-refund") already says them.
const ICOCA_CHECKED_ISO = "2026-12-31";
const ICOCA_CHECKED = dateLabel(ICOCA_CHECKED_ISO, LOCALE);

const icocaRows: { item: string; value: string; source: string; conclusion?: boolean }[] = [
  {
    item: "结论",
    value:
      "JR 西日本的充值式交通卡：¥2,000 含 ¥500 押金，在 ICOCA 区域的 JR 西日本车站用现金购买；游客在关西机场站买游客设计款。可在全日本的电车、巴士与有 IC 标志的商店使用",
    source: "JR 西日本",
    conclusion: true,
  },
  {
    item: "价格",
    value: "¥2,000，其中 ¥500 为押金，可用金额 ¥1,500。部分售票机也卖 ¥1,000、¥3,000、¥5,000、¥10,000 的卡（含押金）",
    source: "JR 西日本 ICOCA 购买说明",
  },
  {
    item: "在哪里买",
    value: "ICOCA 区域车站的绿色窗口（みどりの窓口，部分除外）与有 ICOCA 标志的售票机（仅成人卡）；部分其他铁路公司也有销售。不能用信用卡购买",
    source: "JR 西日本 ICOCA 购买说明",
  },
  {
    item: "游客设计款 ICOCA",
    value: "关西机场站 JR 售票处（绿色窗口）：¥2,000 含 ¥500 押金，每人限 1 张，限持日本以外政府签发的护照、以“短期滞在”身份入境者",
    source: "JR 西日本 ICOCA（英文）",
  },
  {
    item: "充值上限",
    value: "卡内余额最多 ¥20,000。可在售票机、补票机、充值机与商店用现金充值",
    source: "JR 西日本 ICOCA（英文）与充值说明",
  },
  {
    item: "退卡",
    value: "在 ICOCA 区域的 JR 西日本车站退还余额扣除 ¥220 手续费后的金额，加 ¥500 押金；余额 ¥220 及以下只退 ¥500。0:50～5:00 不受理",
    source: "JR 西日本 ICOCA 退卡说明",
  },
  {
    item: "iPhone / Apple Watch",
    value:
      "Apple Pay 的 ICOCA：iPhone 8 及以上、iOS 16.0 及以上；Apple Watch Series 3 及以上、watchOS 8.7.1 及以上。用钱包 App 里的 Visa、Mastercard、JCB 或 American Express 卡充值，不收押金；“无法通过 Apple 钱包退款”",
    source: "Apple Pay 的 ICOCA",
  },
  {
    item: "安卓",
    value: "Mobile ICOCA 通过 Osaifu-Keitai（おサイフケータイ）App 使用；JR 西日本的英文 ICOCA 页面只介绍 iPhone",
    source: "JR 西日本 Mobile ICOCA（日文）",
  },
  {
    item: "ICOCA & HARUKA",
    value:
      "已停售：JR 西日本于 2023 年 9 月 30 日停止销售。现在的游客 HARUKA 优惠是 WEST QR HARUKA 单程票（成人，关西机场到京都 ¥2,700、大阪或新大阪 ¥1,900、天王寺 ¥1,600），通过日本以外的旅行社销售；ICOCA 需另外购买",
    source: "JR 西日本 2023 年 7 月 26 日新闻稿、HARUKA 单程票页面",
  },
  {
    item: "KANSAI ONE PASS",
    value:
      "基于 ICOCA 的游客卡，¥3,000 含 ¥500 押金，限“短期滞在”护照持有人。已停止新发行，各售点库存售完即停售（2027 年 3 月底前全部结束），届时商店与景点优惠也结束；已购买的卡仍可当交通卡使用",
    source: "kansaionepass.com、2024 年 12 月 23 日联合公告",
  },
];

/** The English page's Suica listing (Klook 16917), moved onto the /zh-CN/ path. */
const SUICA_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F",
  LOCALE,
);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const OSAKA_METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const OSAKA_AMAZING_URL = klookFor(osakaAmazingPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HANEDA_BUS_URL = klookFor(hanedaLimousineBus.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const cell = { fontSize: "0.82rem", color: "var(--text)" } as const;

const vsRows = [
  {
    card: "结论",
    area: "4 张都能在日本所有交通卡区域使用，10 种卡自 2013 年 3 月 23 日起互通",
    visitor: "东京入境：Welcome Suica 或 TOURIST PASMO。关西入境：游客设计款 ICOCA",
    deposit: "普通卡 ¥500；游客专用卡与 Apple 钱包（Wallet）App 里的卡没有押金",
    refund: "普通卡：退还 ¥500，加上余额扣除 ¥220。游客专用卡：不退款",
    phone: "iPhone：4 张都能添加到钱包 App。在日本境外购买的安卓手机：PASMO 表示大多不支持",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "东京与东日本，JR 东日本",
    visitor: "有：Welcome Suica（实体卡，¥1,000～¥10,000，28 天）与 Welcome Suica Mobile（iPhone App，180 天）",
    deposit: "售价内含 ¥500；Welcome Suica 没有",
    refund: "在 JR 东日本车站退还余额扣除 ¥220，加上 ¥500；Welcome Suica 不退款",
    phone: "钱包 App 需 iPhone 7 及以上；Welcome Suica Mobile 需 iOS 17.2 及以上。安卓：JR 东日本计划于 2027 年上半年支持海外销售的 Galaxy",
  },
  {
    card: "PASMO",
    area: "东京，东京地铁、都营、私铁与巴士",
    visitor: "有：TOURIST PASMO（成田 ¥2,000、羽田 ¥1,000～¥10,000，28 天）",
    deposit: "¥1,000 内含 ¥500；TOURIST PASMO 没有",
    refund: "退还余额扣除 ¥220，加上 ¥500；TOURIST PASMO 不退款",
    phone: "iPhone 用钱包 App；安卓仅限在日本购买的手机",
  },
  {
    card: "ICOCA",
    area: "大阪、京都、关西机场，JR 西日本",
    visitor: "关西机场站的游客设计款 ICOCA：¥2,000 含 ¥500 押金，需非日本护照，每人限 1 张",
    deposit: "¥2,000 内含 ¥500（可用金额 ¥1,500）",
    refund: "在 JR 西日本售票处退还余额扣除 ¥220，加上 ¥500；不能通过钱包 App 退款",
    phone: "Apple Pay 的 ICOCA：iPhone 8 及以上、iOS 16.0 及以上。JR 西日本英文页面只介绍 iPhone",
  },
  {
    card: "TOICA",
    area: "名古屋与静冈，JR 东海",
    visitor: "没有游客专用卡",
    deposit: "¥2,000 内含 ¥500，只收现金（可用金额 ¥1,500）",
    refund: "退还余额扣除 ¥220，加上 ¥500；余额 ¥220 及以下只退 ¥500",
    phone: "2026 年 3 月 17 日起可添加到钱包 App，由 JR 西日本以“ICOCA（TOICA 款）”发行",
  },
];

type CardRow = { card: string; sub: string; issuer: string; buy: string; deposit: string; refund: string; valid: string; phone: string; conclusion?: boolean };

const cardRows: CardRow[] = [
  {
    card: "结论",
    sub: "都是同一个全国网络",
    issuer: "JR 东日本、PASMO、JR 西日本、JR 东海，任何一张都能全国使用",
    buy: "iPhone：在钱包 App 添加 Suica、PASMO 或 ICOCA。要实体卡、从成田或羽田入境：Welcome Suica 或 TOURIST PASMO。从关西机场入境或以后还会再来：ICOCA",
    deposit: "Suica、PASMO、ICOCA、TOICA 实体卡 ¥500；游客专用卡与钱包 App 没有",
    refund: "含押金的普通卡：退还 ¥500，余额扣除 ¥220。游客专用卡：不退款",
    valid: "游客专用卡 28 天（App 为 180 天）；含押金的普通卡持续使用就不会失效",
    phone: "iPhone 可以。在日本境外购买的安卓手机大多不行",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "游客专用实体卡",
    issuer: "JR 东日本",
    buy: "成田机场第1航站楼站、成田机场第2、第3航站楼站与羽田机场第3航站楼站（东京单轨电车）的 Welcome Suica 专用售票机，以及 JR EAST Travel Service Center、JAPAN RAIL CAFÉ TOKYO、TAKANAWA GATEWAY Travel Service Center；每人限 1 张。¥1,000、¥2,000、¥3,000、¥4,000、¥5,000 或 ¥10,000。2026 年 12 月 4 日核实",
    deposit: "没有，官方说明“购卡无需押金”",
    refund: "没有，除故障卡外，官方说明“无论是否在有效期内或余额多少，均不退款”",
    valid: "含购买当天共 28 天；第 29 天起无法使用",
    phone: "只有实体卡，手机用的是另一个 App：Welcome Suica Mobile",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "游客专用 App",
    issuer: "JR 东日本",
    buy: "从 App Store 下载 App，在 App 内发行 Suica 并充值，不需要售票机。2026 年 11 月 11 日核实",
    deposit: "没有，官方说明“无需押金或发行手续费”",
    refund: "没有，官方说明“不提供退款”，离开日本前请把余额用完",
    valid: "发行后 180 天；可在同一个 App 重新发行",
    phone: "iOS 17.2 及以上的 iPhone、Apple Watch Series 3 及以上。目前没有安卓版：JR 东日本 2026 年 4 月 21 日的新闻稿计划于 2027 年上半年支持海外销售的三星 Galaxy",
  },
  {
    card: "TOURIST PASMO",
    sub: "游客专用，取代 PASMO PASSPORT",
    issuer: "PASMO（由京成与京急销售）",
    buy: "成田：第1航站楼站与第2航站楼站的 SKYLINER & KEISEI INFORMATION CENTER，¥2,000。羽田：第1、第2航站楼与第3航站楼的京急售票机，¥1,000、¥2,000、¥3,000、¥4,000、¥5,000 或 ¥10,000，可刷信用卡。2026 年 12 月 4 日核实",
    deposit: "没有，支付的金额就是卡内余额",
    refund: "没有，官方说明“充值到 TOURIST PASMO 的金额不予退还”",
    valid: "自购买日起 28 天",
    phone: "只有实体卡",
  },
  {
    card: "PASMO PASSPORT",
    sub: "以前的游客专用 PASMO",
    issuer: "PASMO",
    buy: "已停售。PASMO 表示其使用规则已于 2024 年 10 月 4 日废止，现在的游客卡是 TOURIST PASMO。2026 年 11 月 27 日核实",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "大阪、京都、关西机场",
    issuer: "JR 西日本",
    buy: "有 ICOCA 标志的 JR 西日本售票机（只收现金）与 JR 售票处（绿色窗口）。JR 西日本建议入境旅客到关西机场站的售票处购买，持外国护照每人限购 1 张游客设计款 ICOCA，¥2,000。2026 年 12 月 4 日核实",
    deposit: "¥500，含在 ¥2,000 售价内，可用金额 ¥1,500",
    refund: "在该区域的 JR 售票处退还 ¥500，加上余额扣除 ¥220 手续费（2026 年 10 月 28 日核实）。钱包 App 里的 ICOCA“无法通过 Apple 钱包退款”",
    valid: "核实的页面没有公布有效期",
    phone: "Apple Pay 的 ICOCA：iOS 16.0 及以上的 iPhone 8 及以上、Apple Watch Series 3 及以上。2026 年 11 月 27 日核实",
  },
  {
    card: "Suica",
    sub: "东京与东日本",
    issuer: "JR 东日本",
    buy: "在 Suica 区域的售票机用现金购买；含押金 ¥1,000～¥10,000。芯片短缺后停售的无记名卡已于 2025 年 3 月 1 日恢复销售。2026 年 12 月 4 日核实",
    deposit: "¥500，含在售价内",
    refund: "在 JR 东日本车站退还押金，加上余额扣除 ¥220 手续费；余额不足 ¥220 仍退还 ¥500",
    valid: "没有有效期，但 10 年未使用会失效",
    phone: "iPhone 与 Apple Watch：在钱包 App 添加 Suica，无需押金",
  },
  {
    card: "TOICA",
    sub: "名古屋、静冈",
    issuer: "JR 东海",
    buy: "有 TOICA 标志的售票机与 TOICA 窗口；只有一种，¥2,000，只收现金。2026 年 12 月 4 日核实",
    deposit: "¥500，含在 ¥2,000 内，可用金额 ¥1,500",
    refund: "余额扣除 ¥220，加上 ¥500 押金；余额 ¥220 及以下只退 ¥500",
    valid: "核实的页面没有公布有效期",
    phone: "2026 年 3 月 17 日起，在钱包 App 添加 TOICA，或在安卓的 Mobile ICOCA App 发行，都会成为 JR 西日本运营的“ICOCA（TOICA 款）”",
  },
  {
    card: "PASMO",
    sub: "东京地铁、都营、私铁与巴士",
    issuer: "PASMO 运营商（东京地铁、都营、私铁）",
    buy: "PASMO 运营商的售票机与窗口；含押金 ¥1,000。2026 年 10 月 28 日核实",
    deposit: "¥500，含在 ¥1,000 售价内",
    refund: "扣除 ¥220 手续费（余额较少时为余额），退还 ¥500 押金",
    valid: "核实的页面没有公布有效期",
    phone: "iPhone 与 Apple Watch 用钱包 App；安卓仅限在日本购买的手机，PASMO 表示海外购买的机型大多不支持。2026 年 11 月 11 日核实",
  },
];

const passRows = [
  { option: "交通卡，按次扣费", price: "东京地铁成人 IC 票价：¥178（1～6 公里）到 ¥324（28～40 公里）", breakeven: "坐多少付多少，不需要算是否划算", note: "唯一还能支付 JR、私铁、巴士与商店的方式" },
  { option: "东京地铁通票 24 小时", price: "成人 ¥1,000／儿童 ¥500", breakeven: "24 小时内坐东京地铁约 5～6 次以上才划算", note: "只限东京地铁与都营，不含 JR，所以不能坐山手线。仅限游客购买" },
  { option: "东京地铁通票 48 小时", price: "成人 ¥1,500／儿童 ¥750", breakeven: "每天约 4 次以上才划算", note: "适用范围相同；从第一次使用起计时，不按自然日计算" },
  { option: "东京地铁通票 72 小时", price: "成人 ¥2,000／儿童 ¥1,000", breakeven: "每天约 4 次以上才划算", note: "大多数停留三天的旅客用这种最划算" },
  { option: "东京地铁 24 小时券", price: "成人 ¥700／儿童 ¥350", breakeven: "24 小时内坐东京地铁约 4 次以上才划算", note: "只限东京地铁线路，不含都营。任何人都能在东京地铁售票机购买" },
  { option: "大阪 Enjoy Eco Card（一日券）", price: "工作日 ¥820、周末 ¥620，儿童不分日期 ¥310", breakeven: "按 ¥240 的 2 区票价坐 3～4 次以上才划算", note: `大阪地铁与大阪市营公交车。${OSAKA_CHECKED}核实` },
  { option: "大阪周游卡 1 日券", price: "¥3,500（2 日券 ¥5,000）", breakeven: "只坐车不划算，需要去 3 个以上收费景点", note: "交通加约 40 处免费入场。价格于 2026 年 11 月 9 日在 osaka-amazing-pass.com 核实" },
];

const dayRows = [
  { day: "东京，出行较少的一天：东京地铁短途 3 次", ic: "每次 ¥178，共 ¥534（1～6 公里）", pass: "东京地铁通票 24 小时 ¥1,000", winner: "交通卡便宜约 ¥466" },
  { day: "东京，出行较多的一天：东京地铁 6 次", ic: "每次 ¥178，共 ¥1,068；距离较长会更贵（最高 ¥324）", pass: "东京地铁通票 24 小时 ¥1,000", winner: "通票略便宜，距离越长差距越大" },
  { day: "东京，3 天 × 每天东京地铁 4 次", ic: "每次 ¥178，共 ¥2,136", pass: "东京地铁通票 72 小时 ¥2,000", winner: "通票便宜 ¥136 以上" },
  { day: "大阪工作日：¥240 票价坐 4 次", ic: "¥960", pass: "Enjoy Eco Card 工作日 ¥820（周末 ¥620）", winner: "通票便宜 ¥140（周末 ¥340）" },
  { day: "大阪坐 2 次", ic: "¥480", pass: "Enjoy Eco Card ¥620～¥820", winner: "交通卡" },
  { day: "京都寺庙行程：市营公交车 ¥230 × 5 次", ic: "¥1,150", pass: "地铁与公交一日券 ¥1,100", winner: "通票便宜 ¥50；少于 5 次用交通卡" },
];

const whereRows = [
  { place: "结论", works: "出行时几乎都能用", note: "所有交通卡区域的电车、地铁与巴士，以及有 IC 标志的商店、自动售货机与储物柜。不能用于跨越两个交通卡区域的一次乘车，也不能购买指定席或特急座位" },
  { place: "铁路与地铁", works: "可以", note: "自 2013 年 3 月 23 日起互通的 10 种卡（Kitaca、PASMO、Suica、TOICA、manaca、ICOCA、PiTaPa、SUGOCA、nimoca、Hayakaken）区域内的 JR、东京地铁、都营、大阪地铁、京都地铁与私铁" },
  { place: "巴士", works: "交通卡区域内可以", note: "东京、大阪、京都的市内巴士；在巴士上充值，余额上限为 ¥10,001" },
  { place: "便利店", works: "可以", note: "7-Eleven 把交通卡电子钱包与信用卡、借记卡、扫码支付 App 并列为支付方式" },
  { place: "自动售货机", works: "有 IC 标志的机器", note: "可口可乐的多元支付售货机列出全部 10 种卡，但每台机器接受的卡不同" },
  { place: "储物柜", works: "有 IC 标志的可以", note: "JR 东日本：卡片既用来付费也当作钥匙；不能与现金拆分付款" },
  { place: "出租车", works: "大城市的很多车可以", note: "东京的 km 出租车列出 Suica、PASMO、ICOCA 等 10 种" },
  { place: "新干线与指定席特急", works: "只能付票价", note: "特急券或座位券需另外购买，只刷卡进站无法获得座位" },
];

const tapRows = [
  { where: "结论", ic: "包括 JR 在内，所有交通卡区域的运营商都能用", visa: "可用的地铁与私铁越来越多，但 JR 东日本不行", note: "带上交通卡；Visa 非接触式支付作为备用，不能取代交通卡", conclusion: true },
  { where: "东京地铁、都营与另外 9 家关东私铁", ic: "可以", visa: "可以，自 2026 年 3 月 25 日起 11 家运营商、54 条线路、729 个车站互通", note: "东京地铁：可用线路与车站因运营商而异，之后还会增加" },
  { where: "JR 东日本：山手线、成田特快、东京的 JR 线路", ic: "可以", visa: "不在东京地铁的 11 家运营商名单内，也不在 stera transit 运营商名单内", note: "这就是在东京仍需要交通卡的原因" },
  { where: "大阪地铁", ic: "可以", visa: "可以，列在 stera transit；2024 年 10 月 29 日起全站可用（大阪地铁，2026 年 11 月 12 日核实）", note: "2025 年 3 月 4 日起也可用 Mastercard" },
  { where: "南海（难波～关西机场）", ic: "可以", visa: "可以，列在 stera transit；105 站中的 97 站（南海，2026 年 11 月 12 日核实）", note: "Rapi:t 座位仍需另外购票" },
  { where: "JR 西日本：京都、大阪的 JR 线路、HARUKA", ic: "可以（ICOCA 区域）", visa: "不在 stera transit 运营商名单内", note: "用交通卡进站，HARUKA 座位另外购买" },
  { where: "福冈市地铁", ic: "可以", visa: "可以，列在 stera transit；每日上限 ¥640（福冈市地铁，2026 年 11 月 12 日核实）", note: "因为有上限，Visa 非接触式支付的效果类似一日券" },
  { where: "便利店", ic: "可以", visa: "可以", note: "7-Eleven 同时列出交通卡电子钱包与 Visa、Mastercard、JCB、Amex" },
];

const doesNotWork = [
  "从一个交通卡区域跨到另一个区域的一次乘车，除定期票的例外情况外，互通规则不允许",
  "新干线座位：特急券与票价分开购买，只刷卡进站无法乘坐",
  "寺庙、神社与大多数市场摊位，没有运营方公布是否接受卡片",
  "超过 ¥20,000 的余额，PASMO 与 JR 西日本的上限都是 ¥20,000",
  "PiTaPa 区域的购物：PASMO 说明 PiTaPa 不在互通制度的电子钱包范围内",
];

const steps = [
  {
    title: "先决定买含押金的普通卡还是游客专用卡",
    desc: `Suica、PASMO 或 ICOCA 需要可退还的 ¥500 押金；Welcome Suica 与 TOURIST PASMO 不需押金，但 28 天后失效，剩余余额不退。含押金的普通卡的余额没有期限，以后还会再来日本的话，含押金的普通卡更划算。${CHECKED}核实。`,
  },
  {
    title: "在车站售票机买 Suica 或 PASMO",
    desc: `Suica 在 Suica 区域内的 JR 东日本售票机购买，PASMO 在 PASMO 协议会运营商（东京地铁、都营、私铁与巴士公司）的售票机与窗口购买，各运营商的销售地点不同。2023 年因半导体短缺停售的无记名卡与记名卡，已于 2025 年 3 月 1 日恢复销售。PASMO 的售价为 ¥1,000，含 ¥500 押金。${CHECKED}核实。`,
  },
  {
    title: "在关西机场：到售票处买 ICOCA",
    desc: `JR 西日本指定关西机场站的 JR 售票处，新 ICOCA 售价 ¥2,000，含 ¥500 押金，可用金额 ¥1,500。之后可充值到 ¥20,000，按 JR 西日本的说明，可“在日本全国的铁路、巴士，以及有 IC 或 ICOCA 标志的商店”使用。${CHECKED}核实。`,
  },
  {
    title: "用 iPhone：直接在钱包 App 创建，不需要实体卡",
    desc: `Apple 的步骤是：添加 → 交通卡 → 选择 Suica、PASMO、ICOCA 或 TOICA → 添加卡片 → 选择金额。没有实体卡要归还，所以没有 ¥500 押金，也不用在售票机前排队。快捷交通卡模式（不解锁手机就能刷卡进站）会自动用于你的第一张交通卡，一次只能设置一张。${CHECKED}核实。`,
  },
  {
    title: "在售票机或 App 充值",
    desc: `带有“チャージ”（充值）标识的售票机支持现金充值，充值后余额即时更新；Suica 区域的 JR 东日本售票机可在开始前切换界面语言。PASMO 与 ICOCA 的余额上限都是 ¥20,000，在巴士上充值则为 ¥10,001。${CHECKED}核实。`,
  },
];

const mobileSections = [
  {
    title: "iPhone 与 Apple Watch",
    desc: "Apple 列出可添加到钱包 App 的卡为 Suica、PASMO、ICOCA 与 TOICA。需要 iPhone 8 或 8 Plus 及以上（Suica 为 iPhone 7 及以上），或 Apple Watch Series 3 及以上（在日本购买的为 Series 2 及以上），还需要已开启双重认证的 Apple 账户，以及已添加到钱包 App 的可用付款卡。",
  },
  {
    title: "安卓：先确认手机在哪里买的",
    desc: "Mobile PASMO 需要搭载 FeliCa、Android 6.0 及以上的安卓手机与 Osaifu-Keitai App，PASMO 说明在日本境外购买的安卓手机大多不支持，服务也只有日语。在海外购买的手机，一般只能选择实体卡或 iPhone，而不是安卓。",
  },
  {
    title: "游客用的 Welcome Suica Mobile",
    desc: "JR 东日本于 2025 年 3 月 6 日推出外国游客专用的 iOS App，可发行并充值 Suica，自发行起 180 天有效，无需押金或发行手续费，但余额不退，还能购买成田特快等特急列车的电子指定席车票。需要 iOS 17.2 及以上；JR 东日本 2026 年 4 月 21 日的新闻稿计划于 2027 年上半年推出支持海外销售三星 Galaxy 的 App。受当地规定限制，部分国家和地区的用户可能需要抵达日本后才能完成设置。",
  },
];

type KlookPath = { label: string; why: string; cta: string; url: string };

const passPaths: KlookPath[] = [
  {
    label: "东京地铁通票（24／48／72 小时）",
    why: "就是上面计算比较的通票。只卖给游客，提前购买就不用在抵达后找销售窗口。",
    cta: "查看东京地铁通票 →",
    url: SUBWAY_URL,
  },
  {
    label: "大阪周游卡（1 日券／2 日券）",
    why: "大阪地铁与市营公交车，加上 40 处以上的景点入场。交通卡无法比较的门票部分，正是这张周游卡的价值。",
    cta: "查看大阪周游卡 →",
    url: OSAKA_AMAZING_URL,
  },
];

const jrPassPaths: KlookPath[] = [
  {
    label: "JR 全国铁路通票（JAPAN RAIL PASS，7、14、21 天）",
    why: "只能坐 JR，购买前请先用自己的路线比较价格。无论是否购买，地铁、私铁与巴士都要用交通卡付款。",
    cta: "查看 JR Pass →",
    url: JR_PASS_URL,
  },
];

const airportPaths: KlookPath[] = [
  {
    label: "成田特快（N'EX）往返车票",
    why: "这是指定席而不是票价，只刷卡进站无法获得座位；列车从设有 Welcome Suica 售票机的车站出发。",
    cta: "查看 N'EX 往返票 →",
    url: NEX_URL,
  },
  {
    label: "京成 Skyliner 车票",
    why: "京成也一样，Skyliner 座位要和票价分开购买；在京成上野站下车后，很容易给 PASMO 充值。",
    cta: "查看 Skyliner 车票 →",
    url: SKYLINER_URL,
  },
  {
    label: "JR 关西机场特急 HARUKA 车票",
    why: "从关西机场出发的列车，上车的车站就是 JR 西日本建议入境旅客购买 ICOCA 的售票处所在车站。",
    cta: "查看 HARUKA 车票 →",
    url: HARUKA_URL,
  },
  {
    label: "南海特急 Rapi:t 车票",
    why: "南海前往难波的列车，同样是指定席，交通卡无法购买座位。",
    cta: "查看 Rapi:t 车票 →",
    url: RAPIT_URL,
  },
  {
    label: "Klook 日本 eSIM",
    why: "交通卡余额要在屏幕上查看，告诉你该坐哪条线的车站 App 也需要上网，在找到 Wi-Fi 之前就用得到。",
    cta: "查看 Klook eSIM →",
    url: ESIM_URL,
  },
];

const passOrCardButtons = [
  { label: "在 Klook 查看东京地铁通票 →", url: SUBWAY_URL },
  { label: "在 Klook 查看大阪地铁一日券 →", url: OSAKA_METRO_URL },
  { label: "Klook 日本 eSIM →", url: ESIM_URL },
];

const costButtons = [
  { label: "在 Klook 查看东京地铁通票 →", url: SUBWAY_URL },
  { label: "在 Klook 查看大阪周游卡 →", url: OSAKA_AMAZING_URL },
  { label: "成田特快往返票 →", url: NEX_URL },
  { label: "关西机场出发 JR HARUKA →", url: HARUKA_URL },
  { label: "Klook 日本 eSIM →", url: ESIM_URL },
];

const payBeforeLand: KlookTripPrepItem[] = [
  withKlookLocale(icCardsPayBeforeLand[0], LOCALE, {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看东京地铁通票 →",
    why: "24、48 或 72 小时内不限次乘坐东京地铁与都营。交通卡的票价没有上限，而这张票不含 JR，所以山手线仍用交通卡付款。",
  }),
  withKlookLocale(icCardsPayBeforeLand[1], LOCALE, {
    label: "京成 Skyliner 车票",
    ctaLabel: "查看 Skyliner 车票 →",
    why: "成田到上野或日暮里的指定席，刷卡进站无法购买；同一车站的京成窗口也销售 TOURIST PASMO。",
  }),
  withKlookLocale(icCardsPayBeforeLand[2], LOCALE, {
    label: "成田特快（N'EX）往返车票",
    ctaLabel: "查看 N'EX 往返票 →",
    why: "从设有 Welcome Suica 售票机的成田机场车站出发的 JR 列车，同样是指定席，需与票价分开购买。",
  }),
  withKlookLocale(icCardsPayBeforeLand[3], LOCALE, {
    label: "JR 关西机场特急 HARUKA 车票",
    ctaLabel: "查看 HARUKA 车票 →",
    why: "给从关西机场入境的旅客：从销售游客专用 ICOCA 的车站乘坐 JR HARUKA 前往京都或大阪。",
  }),
  withKlookLocale(icCardsPayBeforeLand[4], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "钱包 App 里的卡或 Welcome Suica Mobile 要联网充值，查路线的 App 也在找到 Wi-Fi 之前就需要上网。",
  }),
];

const faqItems: FaqItem[] = [
  {
    q: "在关西机场怎么退 ICOCA？手续费多少？",
    a: `ICOCA 退卡手续费是 ¥220，从卡内余额扣除，¥500 押金照退：退款额 = 余额 − ¥220 + ¥500；余额 ¥220 及以下时只退 ¥500 押金。在关西机场站等 ICOCA 区域内的 JR 西日本车站办理（售票处、绿色售票机，无记名 ICOCA 也可用粉色售票机），0:50～5:00 不受理。钱包 App 里的 ICOCA 没有押金，不能在车站退卡。${ICOCA_REFUND_CHECKED}核实。`,
  },
  {
    q: "Suica、PASMO、ICOCA 与 TOICA 有区别吗？",
    a: `能用的地方没有区别：4 张都属于自 2013 年 3 月 23 日起互通的 10 种交通卡，都能支付日本全国的电车、地铁、巴士与有 IC 标志的商店。区别在于发行公司与主要区域：Suica（JR 东日本，东京）、PASMO（东京的地铁与私铁）、ICOCA（JR 西日本，大阪与京都）、TOICA（JR 东海，名古屋）；首次购买的价格（PASMO ¥1,000；ICOCA 与 TOICA ¥2,000；都含 ¥500 押金）；以及游客专用卡：Welcome Suica 与 TOURIST PASMO 无需押金、28 天有效、不退款，TOICA 没有游客专用卡。${TODAY}核实。`,
  },
  {
    q: "ICOCA 可以在东京用吗？",
    a: `可以。ICOCA 是 10 种互通交通卡之一，在关西机场买的 ICOCA 可以坐 JR 东日本、东京地铁、都营与东京的巴士，Suica 或 PASMO 在大阪和京都也一样能用。限制是：一次乘车不能从一个交通卡区域跨到另一个区域，所以东京到大阪要买新干线车票，不能直接刷卡；ICOCA 实体卡要在 JR 西日本售票处退卡，想拿回 ¥500 的话，请在离开关西前退卡。${CHECKED}核实；ICOCA ${TODAY}核实。`,
  },
  {
    q: "2026 年游客该买哪张交通卡？",
    a: `用 iPhone 的话，在钱包 App 添加 Suica、PASMO 或 ICOCA，不需要实体卡也不需要押金。要实体卡、行程不到四周的话，买 Welcome Suica（成田机场与羽田机场第3航站楼的车站，¥1,000～¥10,000）或 TOURIST PASMO（成田 ¥2,000、羽田 ¥1,000～¥10,000）：无需押金、28 天有效，剩余余额不退。从关西机场入境，或以后还会再来日本，就买 ¥2,000 的 ICOCA，其中 ¥500 押金可退。PASMO PASSPORT 已停售。所有卡都能在同一个全国网络使用。${TODAY}核实。`,
  },
  // R02 (31 Dec 2026): ICOCA price question in place of the Suica-on-iPhone one (body H2 kept), as on the English page.
  {
    q: "ICOCA 卡多少钱？",
    a: `¥2,000，其中含 ¥500 押金，所以可用金额是 ¥1,500；部分 JR 西日本售票机也卖 ¥1,000、¥3,000、¥5,000、¥10,000 的卡（含押金）。在 ICOCA 区域的绿色窗口（みどりの窓口）与有 ICOCA 标志的售票机只能用现金购买；关西机场站售票处另向持“短期滞在”护照的旅客出售游客设计款 ICOCA，每人限 1 张，¥2,000。最多可充值到 ¥20,000，退卡时退还余额扣除 ¥220 后的金额加 ¥500。钱包 App 里的 ICOCA 不收押金。${ICOCA_CHECKED}核实。`,
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "ICOCA 退卡手续费 ¥220｜日本交通卡 2026" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function KlookPicks({ items }: { items: KlookPath[] }) {
  return (
    <ul className={styles.pickList} style={{ marginTop: "1rem" }}>
      {items.map((item) => (
        <li key={item.url}>
          <span className={styles.proIcon}>▸</span>
          <span>
            <strong>{item.label}</strong> — {item.why}{" "}
            <KlookLink href={item.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}>
              {item.cta}
            </KlookLink>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Buttons({ items, marginTop }: { items: { label: string; url: string }[]; marginTop: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop }}>
      {items.map((b) => (
        <KlookLink key={b.url} href={b.url} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
          {b.label}
        </KlookLink>
      ))}
    </div>
  );
}

export default function ZhCnIcCardsJapanPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            给游客的交通卡（IC 卡）整理：Welcome Suica、Welcome Suica Mobile、TOURIST PASMO、ICOCA、TOICA 与普通卡，各在哪里买、押金、有效期与退款方式。
          </p>
          <div className={styles.heroBadges}>
            {[`${TODAY}核实`, "只采用运营方公布的价格", "比较 7 种卡"].map((t) => (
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
            <strong>
              ICOCA 退卡手续费是 ¥220，从余额里扣除，¥500 押金照退（余额 ¥220 及以下只退 ¥500）；在关西机场站的 JR 售票处或售票机就能退卡。
            </strong>{" "}
            <strong>
              西瓜卡（Suica）、PASMO、ICOCA 与 TOICA 都在同一个全国网络使用：互通的 10 个交通卡区域内，电车、地铁、巴士与有 IC 标志的商店都能刷。所以游客只要在 iPhone 的钱包 App 添加一张（无需押金），或在成田、羽田入境时买 Welcome Suica 或 TOURIST PASMO，或在关西机场买 ICOCA 即可。
            </strong>{" "}
            <strong>
              两种游客专用卡售价 ¥1,000～¥10,000（TOURIST PASMO 在成田为 ¥2,000），无需押金、28 天有效、不退款；普通的 Suica、PASMO、ICOCA 或 TOICA 含 ¥500 押金，退卡时押金连同余额扣除 ¥220 手续费后退还（ICOCA 与 TOICA 售价 ¥2,000，含押金）。
            </strong>{" "}
            {/* R02 (31 Dec 2026): ICOCA price and sale points in one sentence. */}
            <a href="#icoca" style={linkStyle}>ICOCA 卡</a>在关西的 JR 西日本售票处与有 ICOCA 标志的售票机用现金购买，¥2,000（可用金额 ¥1,500），游客则在关西机场站售票处购买游客设计款 ICOCA（{ICOCA_CHECKED}于 JR 西日本官网核实）。
            JR 东日本的 Welcome Suica Mobile App 让 iPhone 用户获得 180 天有效的 Suica；在日本境外购买的安卓手机大多不支持；PASMO PASSPORT 已停售。以上于{TODAY}在 JR 东日本、PASMO、JR 西日本与 JR 东海的官方网站核实。
          </p>
          <p className={styles.bodyText}>
            每一张都能乘坐日本所有交通卡区域的电车、地铁与巴士，也能在有 IC 标志的便利店与自动售货机付款；唯一的规则是一次乘车不能从一个交通卡区域跨到另一个区域。Klook 也销售在日本领取的 Suica：
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 Suica 交通卡 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            本页介绍的是<strong>交通卡</strong>（Suica、PASMO、ICOCA）。在商店、酒店与 ATM 使用的信用卡或借记卡，请看{" "}
            <Link href="/zh-cn/guides/money/best-travel-card-japan" style={linkStyle}>
              日本旅游银行卡推荐
            </Link>
            ；在售票机充值所需的现金，请看{" "}
            <Link href="/zh-cn/guides/money/atms-in-japan" style={linkStyle}>
              日本可用境外银行卡取现的 ATM
            </Link>
            。
          </p>
        </section>

        <section id="icoca-refund" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ICOCA 退卡</span>
          <h2 className={styles.sectionTitle}>在关西机场怎么退 ICOCA？手续费多少？</h2>
          <p className={styles.bodyText}>
            手续费 ¥220，从余额扣除，¥500 押金另外退还：余额 ¥1,000 的卡退 ¥1,280。在关西机场站等 ICOCA 区域内的 JR 西日本车站都能办理，钱包 App 里的 ICOCA 不能在车站退。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>情况</th>
                    <th>退款额</th>
                    <th>在哪里退</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={cell}><strong>结论：ICOCA 实体卡</strong></td>
                    <td style={cell}><strong>余额 − ¥220 手续费 + ¥500 押金</strong></td>
                    <td style={cell}>关西机场站等 ICOCA 区域内的 JR 西日本车站</td>
                  </tr>
                  <tr>
                    <td style={cell}>余额 ¥220 及以下</td>
                    <td style={cell}>只退 ¥500 押金</td>
                    <td style={cell}>同上</td>
                  </tr>
                  <tr>
                    <td style={cell}>例：余额 ¥1,000</td>
                    <td style={cell}>¥1,280</td>
                    <td style={cell}>售票处、绿色售票机；无记名 ICOCA 也可用粉色售票机（0:50～5:00 不受理）</td>
                  </tr>
                  <tr>
                    <td style={cell}>钱包 App / Mobile ICOCA</td>
                    <td style={cell}>没有押金，不在车站退</td>
                    <td style={cell}>按 App 内的流程办理</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后核实：2026-12-31。<Src href={ICOCA_REFUND}>{ICOCA_REFUND}</Src>（JR 西日本 ICOCA 退卡说明）。退卡后卡里的 WESTER 积分会失效。
          </SourceNote>
          <Buttons items={[{ label: "关西机场出发 JR HARUKA →", url: HARUKA_URL }]} marginTop="0.75rem" />
        </section>

        <KlookTripPrep
          label="出发前付款"
          heading="除了交通卡，出发前还要预订什么？"
          intro="交通卡只能按次扣票价，无法购买地铁通票、机场特急座位或上网套餐。这些都能在出发前通过 Klook 购买，机场列车请按你抵达的机场选择："
          items={payBeforeLand}
          headingLevel={3}
        />
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>买哪张</p>
                <p className={styles.verdictStatValue}>Suica、PASMO 或 ICOCA，同一个网络</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>押金</p>
                <p className={styles.verdictStatValue}>¥500，可退（余额扣 ¥220 手续费）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>免押金游客卡</p>
                <p className={styles.verdictStatValue}>Welcome Suica 与 TOURIST PASMO，28 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>iPhone</p>
                <p className={styles.verdictStatValue}>钱包 App 添加 Suica、PASMO、ICOCA 或 TOICA</p>
              </div>
            </div>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 购买 Suica →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一览比较</span>
          <h2 className={styles.sectionTitle}>Suica、PASMO、ICOCA 与 TOICA 有区别吗？</h2>
          <p className={styles.bodyText}>
            乘车时没有区别：Suica、PASMO、ICOCA 与 TOICA 都能在同一个全国网络刷卡进出站，普通卡的 ¥500 押金与 ¥220 退卡手续费也相同。不同的是发行公司与主要区域、首次购买的价格（PASMO ¥1,000；ICOCA 与 TOICA ¥2,000），以及是否有免押金的游客专用卡：Suica 与 PASMO 有，ICOCA 有含押金的游客设计款卡片，TOICA 没有。
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="一落地就要用地图和换乘 App，先准备好流量：" />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>卡片</th>
                    <th>主要区域与发行公司</th>
                    <th>游客专用卡</th>
                    <th>押金</th>
                    <th>退款</th>
                    <th>iPhone／安卓</th>
                  </tr>
                </thead>
                <tbody>
                  {vsRows.map((row) => (
                    <tr key={row.card} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "110px" }}>{row.card}</td>
                      <td style={{ ...cell, minWidth: "160px" }}>{row.area}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.visitor}</td>
                      <td style={{ ...cell, minWidth: "140px" }}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "180px" }}>{row.refund}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最近核实日期：{LAST_CHECKED_ISO}。<Src href={SOURCES.suica}>JR 东日本 Suica</Src>、
            <Src href={SOURCES.welcomeSuicaBuy}>Welcome Suica</Src>、<Src href={SOURCES.welcomeSuicaMobile}>Welcome Suica Mobile</Src>、
            <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>、<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.toicaBuy}>JR 东海 TOICA</Src>与<Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>。iPhone 的 ICOCA 于 2026 年 11 月 27 日核实；安卓的 PASMO 于 2026 年 11 月 11 日核实。
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>
            包括游客专用卡在内的所有卡片比较
          </h3>
          <p className={styles.bodyText}>
            以下 8 种卡在哪里买、首次购买多少钱、是否有期限、能否放进手机，都附上运营方的原文说明与核实日期；运营商未公布具体数据的项目会在表中注明。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>卡片</th>
                    <th>发行公司</th>
                    <th>购票渠道</th>
                    <th>押金</th>
                    <th>退款</th>
                    <th>有效期</th>
                    <th>iPhone／安卓</th>
                  </tr>
                </thead>
                <tbody>
                  {cardRows.map((row) => (
                    <tr key={row.card + row.sub} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {row.card}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.sub}</span>
                      </td>
                      <td style={{ ...cell, minWidth: "120px" }}>{row.issuer}</td>
                      <td style={{ ...cell, minWidth: "220px" }}>{row.buy}</td>
                      <td style={cell}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.refund}</td>
                      <td style={cell}>{row.valid}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最近核实日期：{LAST_CHECKED_ISO}。来源：<Src href={SOURCES.suica}>JR 东日本 Suica</Src>、
            <Src href={SOURCES.welcomeSuicaBuy}>JR 东日本 Welcome Suica</Src>、<Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>、
            <Src href={SOURCES.pasmoVisitors}>PASMO 访日游客页面</Src>、<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.toicaBuy}>JR 东海 TOICA 购买</Src>、
            <Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>与<Src href={SOURCES.toicaIos}>iPhone 的 TOICA</Src>。PASMO 的售价与 ¥220 手续费、ICOCA 实体卡退款于{CHECKED}核实；Welcome Suica Mobile 依据 East Japan Railway Company 的 App Store 页面，{RECHECKED}核实。普通 Suica 与 PASMO 在 2023 年因芯片短缺停售后，已于 2025 年 3 月 1 日恢复销售。
          </SourceNote>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>第一次刷卡之前：机场交通与地铁</h2>
          <p className={styles.bodyText}>
            交通卡是按次扣费。以下是值得改买车票的路段，以及住在最常刷卡线路附近的酒店。
          </p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>成田机场 → 东京</span>
              <span className={styles.sameDayTitle}>{"京成 Skyliner 车票"}</span>
              <span className={styles.sameDayWhy}>出发前预订成田到上野的指定席，进入市区后再用交通卡乘车。</span>
              <span className={styles.sameDayCta}>查看 Skyliner →</span>
            </KlookLink>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>东京地铁通票</span>
              <span className={styles.sameDayTitle}>{"东京地铁通票（24／48／72 小时）"}</span>
              <span className={styles.sameDayWhy}>24、48 或 72 小时内不限次乘坐东京地铁与都营，一天坐得多时比刷交通卡便宜。</span>
              <span className={styles.sameDayCta}>查看东京地铁通票 →</span>
            </KlookLink>
            <KlookLink href={HANEDA_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>羽田机场 → 东京</span>
              <span className={styles.sameDayTitle}>{"羽田机场利木津巴士"}</span>
              <span className={styles.sameDayWhy}>从羽田各航站楼直达新宿、池袋、迪士尼度假区等酒店站，带着行李不用换乘。</span>
              <span className={styles.sameDayCta}>查看羽田巴士 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>东京住宿</span>
              <span className={styles.sameDayTitle}>{"新宿周边酒店"}</span>
              <span className={styles.sameDayWhy}>JR、东京地铁、都营与私铁都在新宿交汇，大多数用交通卡出行的日子都能不换乘出发。</span>
              <span className={styles.sameDayCta}>在 Klook 查看酒店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上链接前往 Klook，我们获得的佣金由 Klook 支付，你不会多付任何费用。价格与可订情况以 Klook 为准，请在页面上选择出行日期确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>简短回答</span>
          <h2 className={styles.sectionTitle}>日本的交通卡（IC 卡）是什么？</h2>
          <p className={styles.bodyText}>
            是一种预付式的非接触智能卡，用来支付交通票价，也能当作电子钱包。先用现金充值，进站与出站时把卡靠近闸机的感应区，就会自动扣除票价：不用看票价表、不用买票，也不用找零钱。
          </p>
          <p className={styles.bodyText}>
            比定义更重要的是，网络其实不需要选择。Kitaca、PASMO、Suica、TOICA、manaca、ICOCA、PiTaPa、SUGOCA、nimoca 与 Hayakaken 这 10 种卡自 2013 年 3 月 23 日起互通，所以在成田买的 Suica 能在福冈进站，在关西机场买的 ICOCA 也能在东京进站。要选的是<em>卡的种类</em>：可退还的 ¥500 含押金的普通卡、不能退的 28 天游客卡，或只存在手机里的卡。
          </p>
          <p className={styles.bodyText}>
            出了车站，有 IC 标志的商店也能付款。7-Eleven 把交通卡电子钱包与信用卡、扫码支付并列；可口可乐的多元支付售货机列出全部 10 种卡；东京的 km 出租车也列出 10 种 IC 卡，不过可口可乐明确说明每台机器接受的卡不同。银行卡在哪些地方能做到同样的事、哪些地方不行，请看{" "}
            <Link href="/zh-cn/guides/money/contactless-payment-japan" style={linkStyle}>
              日本非接触式支付指南
            </Link>
            ，按地点逐一整理。
          </p>
        </section>

        {/* R02 (31 Dec 2026): the English page's "What Is an ICOCA Card?" section (id="icoca"); refund steps stay in #icoca-refund. */}
        <section id="icoca" className={styles.comparisonSection} style={{ scrollMarginTop: "80px" }}>
          <span className={styles.sectionLabel}>ICOCA</span>
          <h2 className={styles.sectionTitle}>ICOCA 卡是什么？</h2>
          <p className={styles.bodyText}>
            ICOCA 是 JR 西日本发行、以大阪、京都等关西地区为主的充值式交通卡：¥2,000 含 ¥500 押金（可用金额 ¥1,500），在 JR 西日本售票处与有 ICOCA 标志的售票机用现金购买，全日本的电车、巴士与有 IC 标志的商店都能用。持外国护照的游客可在关西机场站售票处买游客设计款 ICOCA；iPhone 则能免押金把 ICOCA 添加到钱包 App。{ICOCA_CHECKED}核实。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ICOCA</th>
                    <th>JR 西日本等官方说明</th>
                    <th>出处</th>
                  </tr>
                </thead>
                <tbody>
                  {icocaRows.map((row) => (
                    <tr key={row.item} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.item}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "280px" }}>{row.value}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)", minWidth: "140px" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最后核实：{ICOCA_CHECKED_ISO}。<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.icocaBuy}>ICOCA 购买</Src>、
            <Src href={ICOCA_REFUND}>ICOCA 退卡</Src>、<Src href={SOURCES.mobileIcoca}>Mobile ICOCA</Src>、
            <Src href={SOURCES.icocaHarukaEnd}>JR 西日本 2023 年 7 月 26 日新闻稿</Src>、
            <Src href={SOURCES.harukaOneWay}>WEST QR HARUKA 单程票</Src>、
            <Src href={SOURCES.kansaiOnePass}>KANSAI ONE PASS</Src>及其<Src href={SOURCES.kansaiOnePassEnd}>停售公告</Src>。
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA &amp; HARUKA 还在卖吗？</h3>
          <p className={styles.bodyText}>
            不卖了。JR 西日本以持有 ICOCA 的旅客增多为由，于 2023 年 9 月 30 日停售 ICOCA &amp; HARUKA 套票。现在两者分开买：ICOCA 在关西机场站买，HARUKA 则买 WEST QR HARUKA 单程票（成人到京都 ¥2,700、到大阪或新大阪 ¥1,900、到天王寺 ¥1,600），JR 西日本通过日本以外的旅行社销售，车站不卖。基于 ICOCA 的游客卡 KANSAI ONE PASS（¥3,000）也已停止新发行，优惠于 2027 年 3 月结束。{ICOCA_CHECKED}核实。
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA 怎么退卡？</h3>
          <p className={styles.bodyText}>
            在 ICOCA 区域的 JR 西日本车站退还“余额 − ¥220 + ¥500”，钱包 App 里的 ICOCA 没有押金、不能通过 Apple 钱包退款。退款表与地点见本页的
            <a href="#icoca-refund" style={linkStyle}>在关西机场怎么退 ICOCA？</a>（{ICOCA_REFUND_CHECKED}核实）。
          </p>
          <Buttons items={[{ label: "在 Klook 查看 JR HARUKA 车票 →", url: HARUKA_URL }]} marginTop="0.75rem" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>2026 年游客该买哪张交通卡？</h2>
          <p className={styles.bodyText}>
            用 iPhone 的话，在钱包 App 添加 Suica、PASMO 或 ICOCA（无需押金）；否则只经成田或羽田旅行一次的话买 Welcome Suica 或 TOURIST PASMO，从关西机场入境或以后还会再来的话，买含 ¥500 押金、¥2,000 的 ICOCA。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            先决定要会过期的卡，还是要退还的卡。在东京停留不到四周、没有再来的计划：买免押金的 <strong>Welcome Suica</strong> 或 <strong>TOURIST PASMO</strong>（28 天，不退款），用 iPhone 的话可用 <strong>Welcome Suica Mobile</strong> App（180 天）。从关西入境、停留较久或以后还会再来：买含 ¥500 押金、余额不会过期的 <strong>ICOCA</strong>、<strong>Suica</strong> 或 <strong>PASMO</strong>。Suica 与 PASMO 之间，眼前的售票机卖哪张就买哪张。
          </p>
          <p className={styles.bodyText}>
            按运营方的条件，两者是相同的产品：售价内含 ¥500 押金，退卡时从余额扣 ¥220 手续费、¥500 照样退还，余额上限 ¥20,000，全国适用范围也相同。PASMO 新卡售价 ¥1,000，含押金；Suica 在 JR 东日本售票机也以相同方式销售。
          </p>
          <p className={styles.bodyText}>
            真正的区别在于购卡地点。<strong>Suica</strong> 在 Suica 区域的 JR 东日本售票机销售，所以坐 JR 抵达时买到的是 Suica。<strong>PASMO</strong> 由 PASMO 协议会运营商（东京地铁、都营、私铁与巴士公司）销售，销售地点因运营商而异，PASMO 官网也请旅客查看各运营商的页面。<strong>ICOCA</strong> 是 JR 西日本的卡，也是 JR 西日本推荐给关西机场入境旅客的卡。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>有什么变化</span>
          <h2 className={styles.sectionTitle}>日本有新的交通卡吗？</h2>
          <p className={styles.bodyText}>
            有，就是取代 PASMO PASSPORT 的 <strong>TOURIST PASMO</strong>：在成田第1航站楼站与第2航站楼站的 Skyliner 与京成服务中心售价 ¥2,000，在羽田的京急售票机为 ¥1,000～¥10,000，无需押金、28 天有效、不退款。PASMO 表示 PASMO PASSPORT 的使用规则已于 2024 年 10 月 4 日废止，并在 2026 年 4 月 17 日的公告中发布新卡。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            手机交通卡方面也有两项重要变化。JR 东日本的 <strong>Welcome Suica Mobile</strong> App 可在 iPhone 上发行 180 天有效、免押金的 Suica（{RECHECKED}核实）；2026 年 3 月 17 日起，<strong>TOICA</strong> 可以添加到 iPhone 或安卓手机，由 JR 西日本以“ICOCA（TOICA 款）”发行（JR 东海，{TODAY}核实）。普通卡也恢复销售了：因半导体短缺，无记名 Suica 与 PASMO 于 2023 年 6 月、记名卡于 2023 年 7 月停售；记名卡于 2024 年 9 月 1 日、无记名卡于 2025 年 3 月 1 日恢复销售，现在可以直接在车站购买。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>东京以外</span>
          <h2 className={styles.sectionTitle}>ICOCA 可以在东京用吗？</h2>
          <p className={styles.bodyText}>
            可以。ICOCA、Suica、PASMO 与 TOICA 都属于 2013 年 3 月 23 日开始的互通制度中的 10 种卡，所以在关西机场买的 ICOCA 能坐 JR 东日本、东京地铁、都营与东京的巴士，在成田买的 Suica 也能坐大阪地铁、京都地铁、京都市营公交车与 JR 西日本。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            有两个限制。一次乘车不能从一个交通卡区域跨到另一个区域，所以东京到大阪要买新干线车票，不能直接刷卡。另外，¥500 押金只能向发行公司退还：ICOCA 在 JR 西日本售票处，Suica 只能在 JR 东日本车站，想拿回押金的话，请在离开关西前退还 ICOCA，或留着下次旅行再用。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            在京都，交通卡往往更便宜：市营公交车每次 ¥230，地铁与公交一日券 ¥1,100，所以要坐第 5 次才划算。{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              京都地铁公交一日券指南（英文）
            </Link>{" "}
            按一天的寺庙行程计算；大阪则可看{" "}
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地铁一日券攻略
            </Link>
            ，按 ¥240 票价做相同的计算。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>ICOCA 和 TOICA 有什么不同？</h2>
          <p className={styles.bodyText}>
            只有发行公司与主要区域不同：ICOCA 是 JR 西日本的卡（大阪、京都、关西机场），TOICA 是 JR 东海的卡（名古屋、静冈），两者都是 ¥2,000 含 ¥500 押金，也都能在日本所有交通卡区域使用。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            条件几乎一模一样。JR 东海只销售一种 TOICA，售价 ¥2,000，其中 ¥500 是押金，所以卡内有 ¥1,500；JR 西日本在关西机场站的售票处销售游客设计款 ICOCA，¥2,000 含 ¥500，持非日本护照每人限 1 张。TOICA 退卡是余额扣除 ¥220 再加 ¥500 押金（余额 ¥220 及以下只退 ¥500），计算方式与 ICOCA 相同。在手机上，两者已经合并：2026 年 3 月 17 日起，添加到钱包 App 或在 Mobile ICOCA App 发行的 TOICA 会成为 JR 西日本运营的“ICOCA（TOICA 款）”，而钱包 App 里的 ICOCA 无法通过钱包 App 退款。眼前的机场或车站卖哪张就买哪张：从关西入境买 ICOCA，从名古屋出发买 TOICA。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最近核实日期：{LAST_CHECKED_ISO}。<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.toicaBuy}>JR 东海 TOICA 购买</Src>、
            <Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>、<Src href={SOURCES.toicaIos}>iPhone 的 TOICA</Src>。
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>手机</span>
          <h2 className={styles.sectionTitle}>可以用境外银行卡把 Suica 添加到 iPhone 吗？</h2>
          <p className={styles.bodyText}>
            可以：iPhone 7 及以上可在钱包 App 添加 Suica，无需 ¥500 押金，并用 Apple Pay 里的付款卡充值；JR 东日本的 Welcome Suica Mobile App（iOS 17.2 及以上，180 天，不退款）也是“通过绑定到 Apple Pay 的信用卡”充值。JR 东日本与 Apple 都没有列出接受哪些日本境外发行的卡组织，所以请准备一些日元现金备用：实体 Suica 只能用现金充值。在日本境外购买的安卓手机大多不行：PASMO 表示这类机型与 Mobile PASMO 不兼容，Welcome Suica Mobile 也只支持 iPhone。{TODAY}核实。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最近核实日期：{LAST_CHECKED_ISO}。<Src href={SOURCES.welcomeSuicaMobile}>JR 东日本 Welcome Suica Mobile</Src>、
            <Src href={SOURCES.welcomeSuicaMobileApp}>App Store 的 Welcome Suica Mobile</Src>、
            <Src href={SOURCES.suica}>JR 东日本 Suica（只能现金充值）</Src>、<Src href={SOURCES.pasmoVisitors}>PASMO 访日游客页面</Src>。
          </p>
          <p className={styles.bodyText}>
            在 iPhone 上，即使没有实体卡，也能在钱包 App 创建新卡。Apple 的步骤是：添加 → 交通卡 → 选择 <strong>Suica、PASMO、ICOCA 或 TOICA</strong> → 添加卡片 → 选择金额。没有卡要归还，所以没有 ¥500 押金；快捷交通卡模式（不解锁手机就能通过闸机）会自动用于你的第一张交通卡，一次只能一张。安卓请在出发前确认，不要等到抵达后：PASMO 表示在日本境外购买的机型大多不兼容，而 Welcome Suica Mobile 在 JR 东日本计划于 2027 年上半年推出三星 Galaxy 版之前，只支持 iPhone。{RECHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            App 也能避开实体卡只收现金的规则：手机里的 Suica 用钱包 App 里的付款卡充值。如果那张卡是 Wise 卡，{" "}
            <Link href="/zh-cn/guides/money/wise-card-japan" style={linkStyle}>
              Wise 卡在日本使用指南
            </Link>{" "}
            说明了适用的换汇手续费与免费取现额度。
          </p>
          <div className={styles.whoForGrid}>
            {mobileSections.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>搭配通票</span>
          <h2 className={styles.sectionTitle}>有 JR Pass 还需要交通卡吗？</h2>
          <p className={styles.bodyText}>
            需要。JR 全国铁路通票只能坐 JR，东京地铁、都营地铁、所有私铁与几乎所有市内巴士都不在范围内，便利店、自动售货机与出租车也一样。在东京游览的一天，大部分出行都属于这些，通票完全用不上。
          </p>
          <p className={styles.bodyText}>
            价格差距大到不用多想。全国普通车厢 7 日券在线购买 ¥50,000，向海外旅行社购买兑换券则为 ¥53,000（{PASS_CHECKED}核实）；搭配使用的交通卡只需要可退还的 ¥500 押金。我们的{" "}
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 指南
            </Link>{" "}
            用你实际要坐的路段计算通票是否划算。
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>试算</span>
          <h2 className={styles.sectionTitle}>交通卡和地铁通票，哪个更便宜？</h2>
          <p className={styles.bodyText}>
            大多数日子是交通卡更便宜，例外也很明确。东京地铁成人 IC 票价从 1～6 公里 ¥178 到 28～40 公里 ¥324，短途坐 3～4 次用交通卡约 ¥550～¥700。通票要坐到一定次数才划算：¥1,000 的 24 小时券约一天 5～6 次，¥2,000 的 72 小时券约一天 4 次。两者一起用：地铁坐得多的日子用通票，JR、巴士与其他付款用交通卡。
          </p>
          <Buttons items={passOrCardButtons} marginTop="0.75rem" />
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>用交通卡与用通票的一天花费比较</h3>
          <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>行程</th>
                    <th>用交通卡</th>
                    <th>通票</th>
                    <th>更便宜</th>
                  </tr>
                </thead>
                <tbody>
                  {dayRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>{row.day}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "160px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.pass}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            东京票价{CHECKED}核实；大阪{OSAKA_CHECKED}核实；京都票价出自本站的京都通票指南。以上按最短票价区间计算，距离越长，每一行都越偏向通票划算。
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>各种通票与刷交通卡比较</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>选项</th>
                    <th>价格</th>
                    <th>是否划算</th>
                    <th>适用范围</th>
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.option}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.price}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.breakeven}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "200px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Buttons items={costButtons} marginTop="1rem" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            有两点只看价格看不出来。东京地铁通票可坐东京地铁与都营，但<strong>不能坐 JR</strong>，所以山手线不在范围内，仍需要交通卡；而且只卖给外国游客与东京周边以外地区的日本国内游客，在日本购买时会查验护照。{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              东京地铁通票攻略
            </Link>{" "}
            与{" "}
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地铁一日券攻略
            </Link>{" "}
            完整计算了是否划算；{" "}
            <Link href="/zh-cn/guides/transport/tokyo-transportation" style={linkStyle}>
              东京交通攻略
            </Link>{" "}
            计算一天用交通卡坐东京地铁、都营与 JR 的费用，以及何时适合坐巴士或出租车；{" "}
            <Link href="/guides/transport" style={linkStyle}>
              日本交通指南（英文）
            </Link>{" "}
            则整理了交通卡无法取代的铁路通票与机场列车价格。
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            东京地铁票价与东京地铁通票价格于{CHECKED}在 tokyometro.jp 核实；大阪的数字于{OSAKA_CHECKED}在 subway.osakametro.co.jp 与 osp.osaka-info.jp 核实。Klook 的价格会随日期变动，本页不列出，请到页面上确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵达时</span>
          <h2 className={styles.sectionTitle}>在机场哪里买交通卡？</h2>
          <p className={styles.bodyText}>
            <strong>成田与羽田。</strong>JR 东日本在成田机场第1航站楼站、成田机场第2、第3航站楼站与羽田机场第3航站楼站设有 Welcome Suica 专用售票机，也在这些地点以及东京、涩谷、新宿、池袋、上野、横滨、仙台的 JR EAST Travel Service Center、JAPAN RAIL CAFÉ TOKYO 与 TAKANAWA GATEWAY Travel Service Center 的窗口销售。PASMO 方面，TOURIST PASMO 在成田第1航站楼站与第2航站楼站的 SKYLINER &amp; KEISEI INFORMATION CENTER 售价 ¥2,000，在羽田第1、第2航站楼与第3航站楼的京急售票机为 ¥1,000～¥10,000，可刷信用卡（{RECHECKED}核实）。两者都不收押金，剩余余额也都不退。
          </p>
          <p className={styles.bodyText}>
            <strong>关西。</strong>JR 西日本建议入境旅客到关西机场站的 JR 售票处购买，新 ICOCA 售价 ¥2,000，含 ¥500 押金，卡内 ¥1,500。三个机场中，只有这里买到的是含押金的普通卡，而不是会过期的卡。
          </p>
          <p className={styles.bodyText}>
            机场列车是交通卡买不到的东西。以下每一种特急都要另外购买指定席，刷卡进站无法获得座位，所以值得在抵达前先准备，可搭配{" "}
            <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              成田机场到东京交通比较
            </Link>{" "}
            与关西的{" "}
            <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              HARUKA 与 Rapi:t 比较
            </Link>
            。
          </p>
          <KlookPicks items={airportPaths} />
        </section>

        <BookingEsimCard lead="出行中要看地图、给交通卡充值，都需要上网" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>购买交通卡的步骤</h2>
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
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>交通卡可以在哪里使用？</h2>
          <p className={styles.bodyText}>
            日本所有交通卡区域的电车、地铁与巴士，以及有 IC 标志的便利店、自动售货机与储物柜。JR 东日本表示，Welcome Suica 可在全国有互通标志的电车、巴士、商店与自动售货机使用，但 PiTaPa 区域的商店除外。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地点</th>
                    <th>交通卡</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((row, i) => (
                    <tr key={row.place} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.place}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "120px" }}>{row.works}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "260px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickGrid} style={{ marginTop: "1rem", gridTemplateColumns: "1fr" }}>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>不能用于</p>
              <ul className={styles.pickList}>
                {doesNotWork.map((item) => (
                  <li key={item}>
                    <span className={styles.conIcon}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <SourceNote>
            网络、巴士、储物柜与区域规则最近核实日期：{LAST_CHECKED_ISO}，来源为{" "}
            <Src href={SOURCES.welcomeSuica}>JR 东日本 Welcome Suica</Src>、<Src href={SOURCES.suica}>JR 东日本 Suica</Src>、
            <Src href={SOURCES.pasmoVisitors}>PASMO 访日游客页面</Src>与<Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>（巴士上充值上限 ¥10,001）。商店、自动售货机与出租车各行，是为{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={linkStyle}>
              现金与刷卡比较指南（英文）
            </Link>{" "}
            于 2026 年 10 月 27 日核实的名单。
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通卡 vs 银行卡</span>
          <h2 className={styles.sectionTitle}>Visa 卡支持非接触式支付的话，还需要交通卡吗？</h2>
          <p className={styles.bodyText}>
            至少在东京需要。支持非接触式支付的 Visa 卡现在可以通过东京地铁、都营与另外 9 家关东铁路（2026 年 3 月 25 日起共 54 条线路、729 个车站），以及大阪地铁、南海与福冈市地铁的闸机，但 JR 东日本不在任何一份官方名单内，所以山手线与成田特快仍需要交通卡或车票。在商店、餐厅与酒店付款，请看{" "}
            <Link href="/zh-cn/guides/money/contactless-payment-japan" style={linkStyle}>
              非接触式支付指南
            </Link>
            ；这张表只谈闸机。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地点</th>
                    <th>交通卡（Suica、PASMO、ICOCA）</th>
                    <th>Visa 非接触式支付</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  {tapRows.map((row) => (
                    <tr key={row.where} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.where}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "140px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "220px" }}>{row.visa}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            最近核实日期：{LAST_CHECKED_ISO}。<Src href={SOURCES.tokyoMetroTap}>东京地铁：关东 11 家运营商的感应乘车</Src>与三井住友卡的{" "}
            <Src href={SOURCES.stera}>stera transit 运营商名单</Src>（截至 2026 年 10 月底，46 个都道府县共 237 项已公布的导入计划）。大阪地铁、南海与福冈的内容，是本站闪付指南于 2026 年 11 月 12 日核实的运营方数字。
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>离开日本前</span>
          <h2 className={styles.sectionTitle}>交通卡的押金可以退吗？</h2>
          <p className={styles.bodyText}>
            Suica、PASMO、ICOCA 或 TOICA 实体卡可以：退还 ¥500，加上余额扣除 ¥220；Welcome Suica 与 TOURIST PASMO 不收押金，也不退款。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            Suica 请到 JR 东日本售票处，ICOCA 到 ICOCA 区域内的 JR 西日本售票处，PASMO 到 PASMO 运营商的窗口退卡。会退还 ¥500 押金与卡内余额，并从余额扣除 ¥220 手续费。JR 东日本明确表示，无论余额是否足以支付手续费，¥500 都会退还：余额 ¥1,000 退 ¥1,280，余额 ¥100 退 ¥500，没有余额也退 ¥500。JR 东日本的 Suica 只能在 JR 东日本车站退卡，TOICA 则在 TOICA 窗口以相同条件（余额扣除 ¥220，加上 ¥500）退卡。{TODAY}核实。
          </p>
          <p className={styles.bodyText}>
            Welcome Suica、Welcome Suica Mobile 与 TOURIST PASMO 没有东西可退：没有收押金，也都不退剩余金额。两种实体卡在购买 28 天后失效（App 为 180 天），所以第 27 天充值的金额，就要确定会用完。换来的好处是最后一天早上不用在退卡窗口排队。
          </p>
          <p className={styles.bodyText}>
            如果以后还会再来日本，通常保留含押金的普通卡更好：余额不会过期，不过 JR 东日本会让 10 年未使用的 Suica 失效，届时可以把余额转到新卡，或退还余额扣除手续费后的金额，再加上 ¥500。{CHECKED}核实。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="日本交通卡常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/money/contactless-payment-japan", title: "日本能用信用卡非接触式支付吗？2026 地铁、JR、便利店" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/zh-cn/guides/transport/osaka-metro-pass", title: "大阪地铁一日券 2026：¥820 划算吗？vs 大阪周游卡" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行买 JR Pass 划算吗？" },
            { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：上网卡方案比较与 Klook 日本 eSIM" },
            { href: "/zh-cn", title: "简体中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>别忘了准备 eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              交通卡负责交通费，日本 eSIM 负责上网。出发前先设置好。
            </p>
            <Link href="/zh-cn/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              查看日本 eSIM 推荐 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
