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
// Title term: 日本交通卡 — the word Taiwan / Hong Kong results use (funliday.com "日本三大交通IC卡比較
// SUICA、ICOCA、PASMO 差在哪", tw.trip.com/blog/japan_traffic_card, money101.com.tw "日本交通卡怎麼選"),
// with Suica written 西瓜卡（Suica） as gltjp.com/zh-hant does.
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/ic-cards-japan";
const TITLE = "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦";
const H1 = "日本交通卡 2026：西瓜卡（Suica）、PASMO、ICOCA、TOICA 差別，觀光客買哪張？";
const DESC =
  "日本交通卡比較：西瓜卡 Suica、PASMO、ICOCA、TOICA 全國通用。觀光客買哪張、Welcome Suica 與 TOURIST PASMO、押金 ¥500、iPhone 加卡方式。";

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
  icocaRefund: "https://www.jr-odekake.net/icoca/guide/refund.html",
  mobileIcoca: "https://www.jr-odekake.net/icoca/mobileicoca/",
  icocaHarukaEnd: "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf",
  harukaOneWay: "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/",
  kansaiOnePass: "https://kansaionepass.com/index_en.html",
  kansaiOnePassEnd: "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf",
} as const;

// R02 (31 Dec 2026): the English page's ICOCA section (id="icoca"), same rows and sources, read 31 Dec 2026.
const ICOCA_CHECKED_ISO = "2026-12-31";
const ICOCA_CHECKED = dateLabel(ICOCA_CHECKED_ISO, LOCALE);

const icocaRows: { item: string; value: string; source: string; conclusion?: boolean }[] = [
  {
    item: "結論",
    value:
      "JR 西日本的儲值式交通 IC 卡：¥2,000 含 ¥500 押金，在 ICOCA 區域的 JR 西日本車站以現金購買；觀光客在關西機場站買觀光客設計款。可在全日本的電車、巴士與有 IC 標誌的商店使用",
    source: "JR 西日本",
    conclusion: true,
  },
  {
    item: "價格",
    value: "¥2,000，其中 ¥500 為押金，可用金額 ¥1,500。部分售票機也賣 ¥1,000、¥3,000、¥5,000、¥10,000 的卡（含押金）",
    source: "JR 西日本 ICOCA 購買說明",
  },
  {
    item: "哪裡買",
    value: "ICOCA 區域車站的綠色窗口（みどりの窓口，部分除外）與有 ICOCA 標誌的售票機（僅成人卡）；部分其他鐵路公司也有販售。不能用信用卡購買",
    source: "JR 西日本 ICOCA 購買說明",
  },
  {
    item: "觀光客設計款 ICOCA",
    value: "關西機場站 JR 售票處（綠色窗口）：¥2,000 含 ¥500 押金，每人 1 張，限持日本以外政府核發護照、以「短期滯在」身分入境者",
    source: "JR 西日本 ICOCA（英文）",
  },
  {
    item: "儲值上限",
    value: "卡內餘額最多 ¥20,000。可在售票機、補票機、儲值機與商店以現金儲值",
    source: "JR 西日本 ICOCA（英文）與儲值說明",
  },
  {
    item: "退卡",
    value: "在 ICOCA 區域的 JR 西日本車站退還餘額扣除 ¥220 手續費後的金額，加上 ¥500 押金；餘額 ¥220 以下只退 ¥500。0:50～5:00 不受理",
    source: "JR 西日本 ICOCA 退卡說明",
  },
  {
    item: "iPhone / Apple Watch",
    value:
      "Apple Pay 的 ICOCA：iPhone 8 以上、iOS 16.0 以上；Apple Watch Series 3 以上、watchOS 8.7.1 以上。用錢包 App 裡的 Visa、Mastercard、JCB 或 American Express 卡儲值，不收押金；「無法透過 Apple 錢包退款」",
    source: "Apple Pay 的 ICOCA",
  },
  {
    item: "Android",
    value: "Mobile ICOCA 透過 Osaifu-Keitai（おサイフケータイ）App 使用；JR 西日本的英文 ICOCA 頁面只說明 iPhone",
    source: "JR 西日本 Mobile ICOCA（日文）",
  },
  {
    item: "ICOCA & HARUKA",
    value:
      "已停售：JR 西日本於 2023 年 9 月 30 日停止販售。現在的觀光客 HARUKA 優惠是 WEST QR HARUKA 單程票（成人，關西機場到京都 ¥2,700、大阪或新大阪 ¥1,900、天王寺 ¥1,600），透過日本以外的旅行社販售；ICOCA 需另外購買",
    source: "JR 西日本 2023 年 7 月 26 日新聞稿、HARUKA 單程票頁面",
  },
  {
    item: "KANSAI ONE PASS",
    value:
      "以 ICOCA 為基礎的觀光客卡，¥3,000 含 ¥500 押金，限「短期滯在」護照持有人。已停止新發行，各售點庫存售完即停售（2027 年 3 月底前全部結束），屆時商店與景點優惠也結束；已購買的卡仍可當交通 IC 卡使用",
    source: "kansaionepass.com、2024 年 12 月 23 日聯合公告",
  },
];

/** The English page's Suica listing (Klook 16917), moved onto the /zh-TW/ path. */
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
    card: "結論",
    area: "4 張都能在日本所有交通 IC 卡區域使用，10 種卡自 2013 年 3 月 23 日起互通",
    visitor: "東京入境：Welcome Suica 或 TOURIST PASMO。關西入境：觀光客限定款 ICOCA",
    deposit: "一般卡 ¥500；觀光客專用卡與 Apple 錢包（Wallet）App 裡的卡沒有押金",
    refund: "一般卡：退還 ¥500，加上餘額扣除 ¥220。觀光客專用卡：不退款",
    phone: "iPhone：4 張都能加入錢包 App。在日本以外購買的 Android：PASMO 表示大多不支援",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "東京與東日本，JR 東日本",
    visitor: "有：Welcome Suica（實體卡，¥1,000～¥10,000，28 天）與 Welcome Suica Mobile（iPhone App，180 天）",
    deposit: "售價內含 ¥500；Welcome Suica 沒有",
    refund: "在 JR 東日本車站退還餘額扣除 ¥220，加上 ¥500；Welcome Suica 不退款",
    phone: "錢包 App 需 iPhone 7 以上；Welcome Suica Mobile 需 iOS 17.2 以上。Android：JR 東日本計畫於 2027 年上半年支援海外販售的 Galaxy",
  },
  {
    card: "PASMO",
    area: "東京，東京地下鐵、都營、私鐵與巴士",
    visitor: "有：TOURIST PASMO（成田 ¥2,000、羽田 ¥1,000～¥10,000，28 天）",
    deposit: "¥1,000 內含 ¥500；TOURIST PASMO 沒有",
    refund: "退還餘額扣除 ¥220，加上 ¥500；TOURIST PASMO 不退款",
    phone: "iPhone 用錢包 App；Android 限在日本購買的手機",
  },
  {
    card: "ICOCA",
    area: "大阪、京都、關西機場，JR 西日本",
    visitor: "關西機場站的觀光客限定款 ICOCA：¥2,000 含 ¥500 押金，需非日本護照，每人限 1 張",
    deposit: "¥2,000 內含 ¥500（可用金額 ¥1,500）",
    refund: "在 JR 西日本售票櫃檯退還餘額扣除 ¥220，加上 ¥500；無法透過錢包 App 退款",
    phone: "Apple Pay 的 ICOCA：iPhone 8 以上、iOS 16.0 以上。JR 西日本英文頁面只介紹 iPhone",
  },
  {
    card: "TOICA",
    area: "名古屋與靜岡，JR 東海",
    visitor: "沒有觀光客專用卡",
    deposit: "¥2,000 內含 ¥500，只收現金（可用金額 ¥1,500）",
    refund: "退還餘額扣除 ¥220，加上 ¥500；餘額 ¥220 以下只退 ¥500",
    phone: "2026 年 3 月 17 日起可加入錢包 App，由 JR 西日本以「ICOCA（TOICA 款）」發行",
  },
];

type CardRow = { card: string; sub: string; issuer: string; buy: string; deposit: string; refund: string; valid: string; phone: string; conclusion?: boolean };

const cardRows: CardRow[] = [
  {
    card: "結論",
    sub: "全部是全國互通的交通 IC 卡區域",
    issuer: "JR 東日本、PASMO、JR 西日本、JR 東海，任何一張都能全國使用",
    buy: "iPhone：在錢包 App 加入 Suica、PASMO 或 ICOCA。要實體卡、從成田或羽田入境：Welcome Suica 或 TOURIST PASMO。從關西機場入境或之後還會再來：ICOCA",
    deposit: "Suica、PASMO、ICOCA、TOICA 實體卡 ¥500；觀光客專用卡與錢包 App 沒有",
    refund: "一般卡（含押金）：退還 ¥500，餘額扣除 ¥220。觀光客專用卡：不退款",
    valid: "觀光客專用卡 28 天（App 版 180 天）；押金制一般卡持續使用就不會失效",
    phone: "iPhone 可以。在日本以外購買的 Android 大多不行",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "觀光客專用實體卡",
    issuer: "JR 東日本",
    buy: "成田機場第1航廈站、成田機場第2、第3航廈站與羽田機場第3航廈站（東京單軌電車）的 Welcome Suica 專用售票機，以及 JR EAST Travel Service Center、JAPAN RAIL CAFÉ TOKYO、TAKANAWA GATEWAY Travel Service Center；每人限 1 張。¥1,000、¥2,000、¥3,000、¥4,000、¥5,000 或 ¥10,000。2026 年 12 月 4 日確認",
    deposit: "沒有，官方說明「購卡不需要押金」",
    refund: "沒有，除了故障卡之外，官方說明「無論是否在有效期內或剩餘多少餘額，皆不退款」",
    valid: "含購買當天共 28 天；第 29 天起無法使用",
    phone: "只有實體卡，手機版是另一個 App：Welcome Suica Mobile",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "觀光客專用 App",
    issuer: "JR 東日本",
    buy: "從 App Store 下載 App，在 App 內發行 Suica 並儲值，不需要售票機。2026 年 11 月 11 日確認",
    deposit: "沒有，官方說明「不需要押金或發行手續費」",
    refund: "沒有，官方說明「不提供退款」，離開日本前請把餘額用完",
    valid: "發行後 180 天；可在同一個 App 重新發行",
    phone: "iOS 17.2 以上的 iPhone、Apple Watch Series 3 以上。目前沒有 Android 版：JR 東日本 2026 年 4 月 21 日的新聞稿計畫於 2027 年上半年支援海外販售的三星 Galaxy",
  },
  {
    card: "TOURIST PASMO",
    sub: "觀光客專用，取代 PASMO PASSPORT",
    issuer: "PASMO（由京成與京急販售）",
    buy: "成田：第1航廈站與第2航廈站的 SKYLINER & KEISEI INFORMATION CENTER，¥2,000。羽田：第1、第2航廈與第3航廈的京急售票機，¥1,000、¥2,000、¥3,000、¥4,000、¥5,000 或 ¥10,000，可刷信用卡。2026 年 12 月 4 日確認",
    deposit: "沒有，支付的金額就是卡內餘額",
    refund: "沒有，官方說明「儲值到 TOURIST PASMO 的金額不予退還」",
    valid: "自購買日起 28 天",
    phone: "只有實體卡",
  },
  {
    card: "PASMO PASSPORT",
    sub: "舊的觀光客專用 PASMO",
    issuer: "PASMO",
    buy: "已停售。PASMO 表示其使用規則已於 2024 年 10 月 4 日廢止，現在的觀光客卡是 TOURIST PASMO。2026 年 11 月 27 日確認",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "大阪、京都、關西機場",
    issuer: "JR 西日本",
    buy: "有 ICOCA 標誌的 JR 西日本售票機（只收現金）與 JR 售票櫃檯（綠色窗口）。JR 西日本建議入境旅客到關西機場站的售票櫃檯購買，持外國護照每人限購 1 張觀光客限定款 ICOCA，¥2,000。2026 年 12 月 4 日確認",
    deposit: "¥500，含在 ¥2,000 售價內，可用金額 ¥1,500",
    refund: "在該區域的 JR 售票櫃檯退還 ¥500，加上餘額扣除 ¥220 手續費（2026 年 10 月 28 日確認）。錢包 App 裡的 ICOCA「無法透過 Apple 錢包退款」",
    valid: "確認的頁面沒有公布有效期限",
    phone: "Apple Pay 的 ICOCA：iOS 16.0 以上的 iPhone 8 以上、Apple Watch Series 3 以上。2026 年 11 月 27 日確認",
  },
  {
    card: "Suica",
    sub: "東京與東日本",
    issuer: "JR 東日本",
    buy: "在 Suica 區域的售票機以現金購買；含押金 ¥1,000～¥10,000。晶片短缺後停售的無記名卡已於 2025 年 3 月 1 日恢復販售。2026 年 12 月 4 日確認",
    deposit: "¥500，含在售價內",
    refund: "在 JR 東日本車站退還押金，加上餘額扣除 ¥220 手續費；餘額不足 ¥220 仍退還 ¥500",
    valid: "沒有有效期限，但 10 年未使用會失效",
    phone: "iPhone 與 Apple Watch：在錢包 App 新增 Suica，不需押金",
  },
  {
    card: "TOICA",
    sub: "名古屋、靜岡",
    issuer: "JR 東海",
    buy: "有 TOICA 標誌的售票機與 TOICA 櫃檯；只有一種，¥2,000，只收現金。2026 年 12 月 4 日確認",
    deposit: "¥500，含在 ¥2,000 內，可用金額 ¥1,500",
    refund: "餘額扣除 ¥220，加上 ¥500 押金；餘額 ¥220 以下只退 ¥500",
    valid: "確認的頁面沒有公布有效期限",
    phone: "2026 年 3 月 17 日起，在錢包 App 加入 TOICA，或在 Android 的 Mobile ICOCA App 發行，都會成為 JR 西日本營運的「ICOCA（TOICA 款）」",
  },
  {
    card: "PASMO",
    sub: "東京地下鐵、都營、私鐵與巴士",
    issuer: "PASMO 業者（東京地下鐵、都營、私鐵）",
    buy: "PASMO 業者的售票機與櫃檯；含押金 ¥1,000。2026 年 10 月 28 日確認",
    deposit: "¥500，含在 ¥1,000 售價內",
    refund: "扣除 ¥220 手續費（餘額較少時為餘額），退還 ¥500 押金",
    valid: "確認的頁面沒有公布有效期限",
    phone: "iPhone 與 Apple Watch 用錢包 App；Android 限在日本購買的手機，PASMO 表示海外購買的機種大多不支援。2026 年 11 月 11 日確認",
  },
];

const passRows = [
  { option: "交通 IC 卡，按次扣款", price: "東京地下鐵成人 IC 票價：¥178（1～6 公里）到 ¥324（28～40 公里）", breakeven: "搭多少付多少，不需要計算是否划算", note: "唯一也能支付 JR、私鐵、巴士與商店的方式" },
  { option: "東京地鐵券 24 小時", price: "成人 ¥1,000／兒童 ¥500", breakeven: "24 小時內搭東京地下鐵約 5～6 次以上才划算", note: "只限東京地下鐵與都營，不含 JR，所以不能搭山手線。限觀光客購買" },
  { option: "東京地鐵券 48 小時", price: "成人 ¥1,500／兒童 ¥750", breakeven: "每天約 4 次以上才划算", note: "適用範圍相同；從第一次使用起算時數，不是按日曆日" },
  { option: "東京地鐵券 72 小時", price: "成人 ¥2,000／兒童 ¥1,000", breakeven: "每天約 4 次以上才划算", note: "大多數停留三天的旅客用這種最划算" },
  { option: "東京地下鐵 24 小時券", price: "成人 ¥700／兒童 ¥350", breakeven: "24 小時內搭東京地下鐵約 4 次以上才划算", note: "只限東京地下鐵，不含都營。任何人都能在東京地下鐵售票機購買" },
  { option: "大阪 Enjoy Eco Card（一日券）", price: "平日 ¥820、週末 ¥620，兒童不分日期 ¥310", breakeven: "以 ¥240 的 2 區票價搭 3～4 次以上才划算", note: `大阪地下鐵與大阪市營巴士。${OSAKA_CHECKED}確認` },
  { option: "大阪周遊卡 1 日券", price: "¥3,500（2 日券 ¥5,000）", breakeven: "只搭車不划算，需要去 3 個以上付費景點", note: "交通加約 40 處免費入場。價格於 2026 年 11 月 9 日在 osaka-amazing-pass.com 確認" },
];

const dayRows = [
  { day: "東京，移動較少的一天：東京地下鐵短程 3 次", ic: "每次 ¥178，共 ¥534（1～6 公里）", pass: "東京地鐵券 24 小時 ¥1,000", winner: "IC 卡便宜約 ¥466" },
  { day: "東京，移動較多的一天：東京地下鐵 6 次", ic: "每次 ¥178，共 ¥1,068；距離較長會更貴（最高 ¥324）", pass: "東京地鐵券 24 小時 ¥1,000", winner: "周遊卡稍微便宜，距離越長差距越大" },
  { day: "東京，3 天 × 每天東京地下鐵 4 次", ic: "每次 ¥178，共 ¥2,136", pass: "東京地鐵券 72 小時 ¥2,000", winner: "周遊卡便宜 ¥136 以上" },
  { day: "大阪平日：¥240 票價搭 4 次", ic: "¥960", pass: "Enjoy Eco Card 平日 ¥820（週末 ¥620）", winner: "周遊卡便宜 ¥140（週末 ¥340）" },
  { day: "大阪搭 2 次", ic: "¥480", pass: "Enjoy Eco Card ¥620～¥820", winner: "IC 卡" },
  { day: "京都寺廟行程：市營巴士 ¥230 × 5 次", ic: "¥1,150", pass: "地下鐵與巴士一日券 ¥1,100", winner: "周遊卡便宜 ¥50；少於 5 次用 IC 卡" },
];

const whereRows = [
  { place: "結論", works: "移動時幾乎都能用", note: "所有 IC 卡區域的電車、地下鐵與巴士，以及有 IC 標誌的商店、自動販賣機與置物櫃。不能用於跨越兩個 IC 卡區域的一趟行程，也不能購買指定席或特急座位" },
  { place: "鐵路與地下鐵", works: "可以", note: "自 2013 年 3 月 23 日起互通的 10 種卡（Kitaca、PASMO、Suica、TOICA、manaca、ICOCA、PiTaPa、SUGOCA、nimoca、Hayakaken）區域內的 JR、東京地下鐵、都營、大阪地下鐵、京都地下鐵與私鐵" },
  { place: "巴士", works: "IC 卡區域內可以", note: "東京、大阪、京都的市區巴士；在巴士上儲值，餘額上限為 ¥10,001" },
  { place: "便利商店", works: "可以", note: "7-Eleven 將交通 IC 卡電子錢包與信用卡、金融卡、條碼支付 App 並列為付款方式" },
  { place: "自動販賣機", works: "有 IC 標誌的機台", note: "可口可樂的多元支付販賣機列出全部 10 種卡，但每台機器接受的卡不同" },
  { place: "置物櫃", works: "有 IC 標誌的可以", note: "JR 東日本：卡片同時用來付費和當作鑰匙；不能搭配現金分開付款" },
  { place: "計程車", works: "大城市的許多車可以", note: "東京的 km 計程車列出 Suica、PASMO、ICOCA 等 10 種" },
  { place: "新幹線與指定席特急", works: "只能付車資", note: "特急券或座位券需另外購買，只刷卡進站並不包含指定席" },
];

const tapRows = [
  { where: "結論", ic: "包括 JR 在內，所有 IC 卡區域的業者都能用", visa: "可用的地下鐵與私鐵越來越多，但 JR 東日本不行", note: "請帶交通 IC 卡；Visa 感應支付當作備用，不能取代 IC 卡", conclusion: true },
  { where: "東京地下鐵、都營與其他 9 家關東私鐵", ic: "可以", visa: "可以，自 2026 年 3 月 25 日起 11 家業者、54 條路線、729 個車站互通", note: "東京地下鐵：可用的路線與車站依業者而異，之後還會增加" },
  { where: "JR 東日本：山手線、成田特快、東京的 JR 路線", ic: "可以", visa: "不在東京地下鐵的 11 家業者名單內，也不在 stera transit 業者名單內", note: "這就是在東京仍需要交通 IC 卡的原因" },
  { where: "大阪地下鐵", ic: "可以", visa: "可以，列在 stera transit；2024 年 10 月 29 日起全站可用（大阪地下鐵，2026 年 11 月 12 日確認）", note: "2025 年 3 月 4 日起也可用 Mastercard" },
  { where: "南海（難波～關西機場）", ic: "可以", visa: "可以，列在 stera transit；105 站中的 97 站（南海，2026 年 11 月 12 日確認）", note: "Rapi:t 座位仍需另外購票" },
  { where: "JR 西日本：京都、大阪的 JR 路線、HARUKA", ic: "可以（ICOCA 區域）", visa: "不在 stera transit 業者名單內", note: "用 IC 卡進站，HARUKA 座位另外購買" },
  { where: "福岡市地下鐵", ic: "可以", visa: "可以，列在 stera transit；每日上限 ¥640（福岡市地下鐵，2026 年 11 月 12 日確認）", note: "因為有上限，Visa 感應支付的效果類似一日券" },
  { where: "便利商店", ic: "可以", visa: "可以", note: "7-Eleven 同時列出交通 IC 卡電子錢包與 Visa、Mastercard、JCB、Amex" },
];

const doesNotWork = [
  "從一個 IC 卡區域跨到另一個區域的一趟行程，除定期票的例外情形外，互通規則不允許",
  "新幹線座位：特急券與車資分開購買，只刷卡進站無法搭乘",
  "寺廟、神社與大多數市場攤販，沒有業者公布是否接受卡片",
  "超過 ¥20,000 的餘額，PASMO 與 JR 西日本的上限都是 ¥20,000",
  "PiTaPa 區域的購物：PASMO 說明 PiTaPa 不在互通制度的電子錢包範圍內",
];

const steps = [
  {
    title: "先決定要押金制一般卡還是觀光客專用卡",
    desc: `Suica、PASMO 或 ICOCA 需要可退還的 ¥500 押金；Welcome Suica 與 TOURIST PASMO 不需押金，但 28 天後失效，剩餘餘額不退。押金制一般卡的餘額沒有期限，之後還會再來日本的話，押金制一般卡比較划算。${CHECKED}確認。`,
  },
  {
    title: "在車站售票機買 Suica 或 PASMO",
    desc: `Suica 在 Suica 區域內的 JR 東日本售票機購買，PASMO 在 PASMO 協議會業者（東京地下鐵、都營、私鐵與巴士公司）的售票機與櫃檯購買，各業者的販售地點不同。2023 年因半導體短缺停售的無記名卡與記名卡，已於 2025 年 3 月 1 日恢復販售。PASMO 的售價為 ¥1,000，含 ¥500 押金。${CHECKED}確認。`,
  },
  {
    title: "在關西機場：到售票櫃檯買 ICOCA",
    desc: `JR 西日本指定關西機場站的 JR 售票櫃檯，新 ICOCA 售價 ¥2,000，含 ¥500 押金，可用金額 ¥1,500。之後可儲值到 ¥20,000，依 JR 西日本的說明，可「在日本全國的鐵路、巴士，以及有 IC 或 ICOCA 標誌的商店」使用。${CHECKED}確認。`,
  },
  {
    title: "使用 iPhone：直接在錢包 App 建立，不需要實體卡",
    desc: `Apple 的步驟是：加入 → 交通卡 → 選擇 Suica、PASMO、ICOCA 或 TOICA → 新增卡片 → 選擇金額。沒有實體卡要歸還，所以沒有 ¥500 押金，也不必在售票機前排隊。快速交通卡模式（不用解鎖手機就能感應進站）會自動套用在您的第一張交通卡，一次只能設定一張。${CHECKED}確認。`,
  },
  {
    title: "在售票機或 App 儲值",
    desc: `有「チャージ」（儲值）標示的售票機收現金，餘額立即更新；Suica 區域的 JR 東日本售票機可在開始前切換畫面語言。PASMO 與 ICOCA 的餘額上限都是 ¥20,000，在巴士上儲值則為 ¥10,001。${CHECKED}確認。`,
  },
];

const mobileSections = [
  {
    title: "iPhone 與 Apple Watch",
    desc: "Apple 列出可加入錢包 App 的卡為 Suica、PASMO、ICOCA 與 TOICA。需要 iPhone 8 或 8 Plus 以上（Suica 為 iPhone 7 以上），或 Apple Watch Series 3 以上（在日本購買的為 Series 2 以上），並需要已啟用雙重認證的 Apple 帳號，以及已加入錢包 App 的可用付款卡。",
  },
  {
    title: "Android：先確認手機在哪裡購買",
    desc: "Mobile PASMO 需要搭載 FeliCa、Android 6.0 以上的 Android 手機與 Osaifu-Keitai App，PASMO 說明在日本以外購買的 Android 手機大多不支援，服務也只有日文。在海外購買的手機，通常只能選擇實體卡或 iPhone，而不是 Android。",
  },
  {
    title: "觀光客用的 Welcome Suica Mobile",
    desc: "JR 東日本於 2025 年 3 月 6 日推出外國旅客專用的 iOS App，可發行並儲值 Suica，自發行起 180 天有效，不需押金或發行手續費，但餘額不退，也能購買成田特快等特急列車的無紙化指定席。需要 iOS 17.2 以上；JR 東日本 2026 年 4 月 21 日的新聞稿計畫於 2027 年上半年推出支援海外販售三星 Galaxy 的版本。部分國家因當地規定，可能要抵達日本後才能設定。",
  },
];

type KlookPath = { label: string; why: string; cta: string; url: string };

const passPaths: KlookPath[] = [
  {
    label: "東京地鐵券（24／48／72 小時）",
    why: "就是上面計算比較的周遊卡。只賣給觀光客，事先購買就不必在抵達後找販售櫃檯。",
    cta: "查看東京地鐵券 →",
    url: SUBWAY_URL,
  },
  {
    label: "大阪周遊卡（1 日券／2 日券）",
    why: "大阪地下鐵與市營巴士，加上 40 處以上的景點入場。IC 卡無法比較的入場費部分，正是這張周遊卡的價值。",
    cta: "查看大阪周遊卡 →",
    url: OSAKA_AMAZING_URL,
  },
];

const jrPassPaths: KlookPath[] = [
  {
    label: "JR 全國鐵路周遊券（JAPAN RAIL PASS，7、14、21 天）",
    why: "只能搭 JR，購買前請先用自己的路線比價。不論是否購買，地下鐵、私鐵與巴士都要用 IC 卡付款。",
    cta: "查看 JR Pass →",
    url: JR_PASS_URL,
  },
];

const airportPaths: KlookPath[] = [
  {
    label: "成田特快（N'EX）來回車票",
    why: "這是指定席而不是車資，只刷卡進站並不包含指定席；列車從設有 Welcome Suica 售票機的車站出發。",
    cta: "查看 N'EX 來回票 →",
    url: NEX_URL,
  },
  {
    label: "京成 Skyliner 車票",
    why: "京成也一樣，Skyliner 座位要和車資分開購買；在京成上野站下車後，很容易儲值 PASMO。",
    cta: "查看 Skyliner 車票 →",
    url: SKYLINER_URL,
  },
  {
    label: "JR 關西機場特急 HARUKA 車票",
    why: "從關西機場出發的列車，搭車的車站就是 JR 西日本建議入境旅客購買 ICOCA 的售票櫃檯所在車站。",
    cta: "查看 HARUKA 車票 →",
    url: HARUKA_URL,
  },
  {
    label: "南海特急 Rapi:t 車票",
    why: "南海前往難波的列車，同樣是指定席，IC 卡無法購買座位。",
    cta: "查看 Rapi:t 車票 →",
    url: RAPIT_URL,
  },
  {
    label: "Klook 日本 eSIM",
    why: "IC 卡餘額要在螢幕上查看，告訴您該搭哪條線的車站 App 也需要行動數據，在找到 Wi-Fi 之前就用得到。",
    cta: "查看 Klook eSIM →",
    url: ESIM_URL,
  },
];

const passOrCardButtons = [
  { label: "在 Klook 查看東京地鐵券 →", url: SUBWAY_URL },
  { label: "在 Klook 查看大阪地鐵一日券 →", url: OSAKA_METRO_URL },
  { label: "Klook 日本 eSIM →", url: ESIM_URL },
];

const costButtons = [
  { label: "在 Klook 查看東京地鐵券 →", url: SUBWAY_URL },
  { label: "在 Klook 查看大阪周遊卡 →", url: OSAKA_AMAZING_URL },
  { label: "成田特快來回票 →", url: NEX_URL },
  { label: "關西機場出發 JR HARUKA →", url: HARUKA_URL },
  { label: "Klook 日本 eSIM →", url: ESIM_URL },
];

const payBeforeLand: KlookTripPrepItem[] = [
  withKlookLocale(icCardsPayBeforeLand[0], LOCALE, {
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    why: "24、48 或 72 小時內無限次搭乘東京地下鐵與都營。IC 卡的車資沒有上限，而這張票不含 JR，所以山手線仍用 IC 卡付款。",
  }),
  withKlookLocale(icCardsPayBeforeLand[1], LOCALE, {
    label: "京成 Skyliner 車票",
    ctaLabel: "查看 Skyliner 車票 →",
    why: "成田到上野或日暮里的指定席，刷卡進站無法購買；同一車站的京成櫃檯也販售 TOURIST PASMO。",
  }),
  withKlookLocale(icCardsPayBeforeLand[2], LOCALE, {
    label: "成田特快（N'EX）來回車票",
    ctaLabel: "查看 N'EX 來回票 →",
    why: "從設有 Welcome Suica 售票機的成田機場車站出發的 JR 列車，同樣是指定席，需與車資分開購買。",
  }),
  withKlookLocale(icCardsPayBeforeLand[3], LOCALE, {
    label: "JR 關西機場特急 HARUKA 車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "給從關西機場入境的旅客：從販售觀光客專用 ICOCA 的車站搭 JR HARUKA 前往京都或大阪。",
  }),
  withKlookLocale(icCardsPayBeforeLand[4], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "錢包 App 裡的卡或 Welcome Suica Mobile 要透過行動數據儲值，查路線的 App 也在找到 Wi-Fi 前就需要行動數據。",
  }),
];

const faqItems: FaqItem[] = [
  {
    q: "Suica、PASMO、ICOCA 與 TOICA 有差別嗎？",
    a: `能用的地方沒有差別：4 張都屬於自 2013 年 3 月 23 日起互通的 10 種交通 IC 卡，都能支付日本全國的電車、地下鐵、巴士與有 IC 標誌的商店。差別在於發行公司與主要區域：Suica（JR 東日本，東京）、PASMO（東京的地下鐵與私鐵）、ICOCA（JR 西日本，大阪與京都）、TOICA（JR 東海，名古屋）；新卡售價（PASMO ¥1,000；ICOCA 與 TOICA ¥2,000；都含 ¥500 押金）；以及觀光客專用卡：Welcome Suica 與 TOURIST PASMO 不需押金、28 天有效、不退款，TOICA 沒有觀光客專用卡。${TODAY}確認。`,
  },
  // R02 (31 Dec 2026): ICOCA price question in place of the Suica-on-iPhone one (body H2 kept), as on the English page.
  {
    q: "ICOCA 卡多少錢？",
    a: `¥2,000，其中含 ¥500 押金，所以可用金額是 ¥1,500；部分 JR 西日本售票機也賣 ¥1,000、¥3,000、¥5,000、¥10,000 的卡（含押金）。在 ICOCA 區域的綠色窗口（みどりの窓口）與有 ICOCA 標誌的售票機只能用現金購買；關西機場站售票處另向持「短期滯在」護照的旅客販售觀光客設計款 ICOCA，每人 1 張，¥2,000。最多可儲值到 ¥20,000，退卡時退還餘額扣除 ¥220 後的金額加上 ¥500。錢包 App 裡的 ICOCA 不收押金。${ICOCA_CHECKED}確認。`,
  },
  {
    q: "ICOCA 可以在東京使用嗎？",
    a: `可以。ICOCA 是 10 種互通交通 IC 卡之一，在關西機場買的 ICOCA 可以搭 JR 東日本、東京地下鐵、都營與東京的巴士，Suica 或 PASMO 在大阪與京都也一樣可以使用。限制是：一趟行程不能從一個 IC 卡區域跨到另一個區域，所以東京到大阪要買新幹線車票，不能直接刷卡；ICOCA 實體卡要在 JR 西日本售票櫃檯退卡，想拿回 ¥500 的話，請在離開關西前退卡。${CHECKED}確認；ICOCA ${TODAY}確認。`,
  },
  {
    q: "2026 年觀光客該買哪一張交通 IC 卡？",
    a: `使用 iPhone 的話，在錢包 App 加入 Suica、PASMO 或 ICOCA，不需要實體卡也不需要押金。要實體卡、旅程不到四週的話，買 Welcome Suica（成田機場與羽田機場第3航廈的車站，¥1,000～¥10,000）或 TOURIST PASMO（成田 ¥2,000、羽田 ¥1,000～¥10,000）：不需押金、28 天有效，剩餘餘額不退。從關西機場入境，或之後還會再來日本，就買 ¥2,000 的 ICOCA，其中 ¥500 押金可退。PASMO PASSPORT 已停售。所有卡都能在全國互通的交通 IC 卡區域使用。${TODAY}確認。`,
  },
  {
    q: "交通 IC 卡的押金可以退嗎？",
    a: `Suica、PASMO、ICOCA 與 TOICA 實體卡可以。到發行公司的車站退卡，會退還 ¥500 押金與餘額，並從餘額扣除 ¥220 手續費。JR 東日本的例子是：餘額 ¥1,000 的卡退 ¥1,280，沒有餘額的卡仍退 ¥500。Suica 只能在 JR 東日本車站退卡。Welcome Suica、Welcome Suica Mobile 與 TOURIST PASMO 不收押金也不退款，錢包 App 裡的 ICOCA 無法透過錢包 App 退款。${TODAY}確認；PASMO 的手續費 ${CHECKED}確認。`,
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "日本交通卡" }];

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

export default function ZhTwIcCardsJapanPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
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
            給觀光客的交通 IC 卡整理：Welcome Suica、Welcome Suica Mobile、TOURIST PASMO、ICOCA、TOICA 與一般卡，各在哪裡買、押金、有效期限與退款方式。
          </p>
          <div className={styles.heroBadges}>
            {[`${TODAY}確認`, "只採用營運公司公布的價格", "比較 7 種卡"].map((t) => (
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
              西瓜卡（Suica）、PASMO、ICOCA 與 TOICA 都在全國互通的交通 IC 卡區域使用：互通的 10 個交通 IC 卡區域內，電車、地下鐵、巴士與有 IC 標誌的商店都能刷。所以觀光客只要在 iPhone 的錢包 App 加入一張（不需押金），或在成田、羽田入境時買 Welcome Suica 或 TOURIST PASMO，或在關西機場買 ICOCA 即可。
            </strong>{" "}
            <strong>
              兩種觀光客專用卡售價 ¥1,000～¥10,000（TOURIST PASMO 在成田為 ¥2,000），不需押金、28 天有效、不退款；一般的 Suica、PASMO、ICOCA 或 TOICA 含 ¥500 押金，退卡時可取回 ¥500 押金，餘額則扣除 ¥220 手續費後退還（ICOCA 與 TOICA 售價 ¥2,000，含押金）。
            </strong>{" "}
            {/* R02 (31 Dec 2026): ICOCA price and sale points in one sentence. */}
            <a href="#icoca" style={linkStyle}>ICOCA 卡</a>在關西的 JR 西日本售票處與有 ICOCA 標誌的售票機以現金購買，¥2,000（可用金額 ¥1,500），觀光客則在關西機場站售票處購買觀光客設計款 ICOCA（{ICOCA_CHECKED}於 JR 西日本官網確認）。JR 東日本的 Welcome Suica Mobile App 讓 iPhone 使用者取得 180 天有效的 Suica；在日本以外購買的 Android 手機大多不支援；PASMO PASSPORT 已停售。以上於{TODAY}在 JR 東日本、PASMO、JR 西日本與 JR 東海的官方網站確認。
          </p>
          <p className={styles.bodyText}>
            每一張都能搭日本所有交通 IC 卡區域的電車、地下鐵與巴士，也能在有 IC 標誌的便利商店與自動販賣機付款；唯一的規則是一趟行程不能從一個 IC 卡區域跨到另一個區域。Klook 也有販售在日本取卡的 Suica：
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 Suica 交通卡 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            本頁介紹的是<strong>交通 IC 卡</strong>（Suica、PASMO、ICOCA）。在商店、飯店與 ATM 使用的信用卡或金融卡，請看{" "}
            <Link href="/zh-tw/guides/money/best-travel-card-japan" style={linkStyle}>
              日本旅遊信用卡推薦
            </Link>
            ；在售票機儲值所需的現金，請看{" "}
            <Link href="/zh-tw/guides/money/atms-in-japan" style={linkStyle}>
              日本可用外國卡提款的 ATM
            </Link>
            。
          </p>
        </section>

        <KlookTripPrep
          label="出發前付款"
          heading="除了交通 IC 卡，出發前還要預訂什麼？"
          intro="交通 IC 卡只能按次扣車資，無法用來購買地鐵周遊卡、機場特急列車的指定席或行動數據。這些都能在出發前透過 Klook 購買，機場列車請依您抵達的機場選擇："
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
                <p className={styles.verdictStatLabel}>買哪張</p>
                <p className={styles.verdictStatValue}>Suica、PASMO 或 ICOCA，適用範圍相同</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>押金</p>
                <p className={styles.verdictStatValue}>¥500，可退（餘額扣 ¥220 手續費）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>免押金觀光客卡</p>
                <p className={styles.verdictStatValue}>Welcome Suica 與 TOURIST PASMO，28 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>iPhone</p>
                <p className={styles.verdictStatValue}>錢包 App 加入 Suica、PASMO、ICOCA 或 TOICA</p>
              </div>
            </div>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 購買 Suica →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一覽比較</span>
          <h2 className={styles.sectionTitle}>Suica、PASMO、ICOCA 與 TOICA 有差別嗎？</h2>
          <p className={styles.bodyText}>
            搭車時沒有差別：Suica、PASMO、ICOCA 與 TOICA 都能在全國互通的交通 IC 卡區域刷卡進出站，一般卡的 ¥500 押金與 ¥220 退卡手續費也相同。不同的是發行公司與主要區域、新卡售價（PASMO ¥1,000；ICOCA 與 TOICA ¥2,000），以及是否有免押金的觀光客專用卡：Suica 與 PASMO 有，ICOCA 有含押金的觀光客限定款卡片，TOICA 沒有。
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="一抵達就要用地圖和轉乘 App，先準備好網路：" />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>卡片</th>
                    <th>主要區域與發行公司</th>
                    <th>觀光客專用卡</th>
                    <th>押金</th>
                    <th>退款</th>
                    <th>iPhone／Android</th>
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
            最後確認：{LAST_CHECKED_ISO}。<Src href={SOURCES.suica}>JR 東日本 Suica</Src>、
            <Src href={SOURCES.welcomeSuicaBuy}>Welcome Suica</Src>、<Src href={SOURCES.welcomeSuicaMobile}>Welcome Suica Mobile</Src>、
            <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>、<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.toicaBuy}>JR 東海 TOICA</Src>與<Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>。iPhone 的 ICOCA 於 2026 年 11 月 27 日確認；Android 的 PASMO 於 2026 年 11 月 11 日確認。
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>
            包含觀光客專用卡在內的所有卡片比較
          </h3>
          <p className={styles.bodyText}>
            以下 8 種卡在哪裡買、首次購買多少錢、是否有期限、能否放進手機，都附上營運公司的原文說明與確認日期；沒有公布數字的欄位會直接註明。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>卡片</th>
                    <th>發行公司</th>
                    <th>購買地點</th>
                    <th>押金</th>
                    <th>退款</th>
                    <th>有效期限</th>
                    <th>iPhone／Android</th>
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
            最後確認：{LAST_CHECKED_ISO}。來源：<Src href={SOURCES.suica}>JR 東日本 Suica</Src>、
            <Src href={SOURCES.welcomeSuicaBuy}>JR 東日本 Welcome Suica</Src>、<Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>、
            <Src href={SOURCES.pasmoVisitors}>PASMO 訪日旅客頁面</Src>、<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.toicaBuy}>JR 東海 TOICA 購買</Src>、
            <Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>與<Src href={SOURCES.toicaIos}>iPhone 的 TOICA</Src>。PASMO 的售價與 ¥220 手續費、ICOCA 實體卡退款於{CHECKED}確認；Welcome Suica Mobile 依 East Japan Railway Company 的 App Store 頁面，{RECHECKED}確認。一般 Suica 與 PASMO 在 2023 年因晶片短缺停售後，已於 2025 年 3 月 1 日恢復販售。
          </SourceNote>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>第一次刷卡之前：機場交通與地鐵</h2>
          <p className={styles.bodyText}>
            交通 IC 卡是按次扣款。以下是值得改買車票的路段，以及住在最常刷卡路線附近的飯店。
          </p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>成田機場 → 東京</span>
              <span className={styles.sameDayTitle}>{"京成 Skyliner 車票"}</span>
              <span className={styles.sameDayWhy}>出發前預訂成田到上野的指定席，進入市區後再用 IC 卡搭車。</span>
              <span className={styles.sameDayCta}>查看 Skyliner →</span>
            </KlookLink>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>東京地鐵周遊卡</span>
              <span className={styles.sameDayTitle}>{"東京地鐵券（24／48／72 小時）"}</span>
              <span className={styles.sameDayWhy}>24、48 或 72 小時內無限次搭乘東京地下鐵與都營，一天搭較多次時比刷 IC 卡便宜。</span>
              <span className={styles.sameDayCta}>查看東京地鐵券 →</span>
            </KlookLink>
            <KlookLink href={HANEDA_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>羽田機場 → 東京</span>
              <span className={styles.sameDayTitle}>{"羽田機場利木津巴士"}</span>
              <span className={styles.sameDayWhy}>從羽田各航廈直達新宿、池袋、迪士尼度假區等飯店站，帶著行李不用轉車。</span>
              <span className={styles.sameDayCta}>查看羽田巴士 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>東京住宿</span>
              <span className={styles.sameDayTitle}>{"新宿周邊飯店"}</span>
              <span className={styles.sameDayWhy}>JR、東京地下鐵、都營與私鐵都在新宿交會，大多數用 IC 卡移動的日子都能不轉車出發。</span>
              <span className={styles.sameDayCta}>在 Klook 查看飯店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上連結前往 Klook，我們獲得的佣金由 Klook 支付，您不會多付任何費用。價格與可預訂名額以 Klook 為準，請在頁面上選擇出發日期確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>簡短回答</span>
          <h2 className={styles.sectionTitle}>日本的交通 IC 卡是什麼？</h2>
          <p className={styles.bodyText}>
            是一種預付式的非接觸智慧卡，用來支付交通車資，也能當作電子錢包。先用現金儲值，進站與出站時把卡靠近驗票閘門的感應器，就會自動扣除車資：不用看車資表、不用買票、也不用找零錢。
          </p>
          <p className={styles.bodyText}>
            比定義更重要的是：不必挑選使用區域，各卡在全國互通。Kitaca、PASMO、Suica、TOICA、manaca、ICOCA、PiTaPa、SUGOCA、nimoca 與 Hayakaken 這 10 種卡自 2013 年 3 月 23 日起互通，所以在成田買的 Suica 能在福岡進站，在關西機場買的 ICOCA 也能在東京進站。要選的是<em>卡的種類</em>：可退還的 ¥500 押金制一般卡、不能退的 28 天觀光客卡，或只存在手機裡的卡。
          </p>
          <p className={styles.bodyText}>
            出了車站，有 IC 標誌的商店也能付款。7-Eleven 將交通 IC 卡電子錢包與信用卡、條碼支付並列；可口可樂的多元支付販賣機列出全部 10 種卡；東京的 km 計程車也列出 10 種 IC 卡，不過可口可樂明確說明每台機器接受的卡不同。信用卡在哪些地方能做到同樣的事、哪些地方不行，請看{" "}
            <Link href="/zh-tw/guides/money/contactless-payment-japan" style={linkStyle}>
              日本感應支付指南
            </Link>
            ，依地點逐一整理。
          </p>
        </section>

        {/* R02 (31 Dec 2026): the English page's "What Is an ICOCA Card?" section (id="icoca"). */}
        <section id="icoca" className={styles.comparisonSection} style={{ scrollMarginTop: "80px" }}>
          <span className={styles.sectionLabel}>ICOCA</span>
          <h2 className={styles.sectionTitle}>ICOCA 卡是什麼？</h2>
          <p className={styles.bodyText}>
            ICOCA 是 JR 西日本發行、以大阪、京都等關西地區為主的儲值式交通 IC 卡：¥2,000 含 ¥500 押金（可用金額 ¥1,500），在 JR 西日本售票處與有 ICOCA 標誌的售票機以現金購買，全日本的電車、巴士與有 IC 標誌的商店都能用。持外國護照的觀光客可在關西機場站售票處買觀光客設計款 ICOCA；iPhone 則能免押金把 ICOCA 加入錢包 App。{ICOCA_CHECKED}確認。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ICOCA</th>
                    <th>JR 西日本等官方說明</th>
                    <th>出處</th>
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
            最後確認：{ICOCA_CHECKED_ISO}。<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.icocaBuy}>ICOCA 購買</Src>、
            <Src href={SOURCES.icocaRefund}>ICOCA 退卡</Src>、<Src href={SOURCES.mobileIcoca}>Mobile ICOCA</Src>、
            <Src href={SOURCES.icocaHarukaEnd}>JR 西日本 2023 年 7 月 26 日新聞稿</Src>、
            <Src href={SOURCES.harukaOneWay}>WEST QR HARUKA 單程票</Src>、
            <Src href={SOURCES.kansaiOnePass}>KANSAI ONE PASS</Src>與其<Src href={SOURCES.kansaiOnePassEnd}>停售公告</Src>。
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA &amp; HARUKA 還有在賣嗎？</h3>
          <p className={styles.bodyText}>
            沒有。JR 西日本以持有 ICOCA 的旅客增加為由，於 2023 年 9 月 30 日停售 ICOCA &amp; HARUKA 套票。現在兩者分開買：ICOCA 在關西機場站買，HARUKA 則買 WEST QR HARUKA 單程票（成人到京都 ¥2,700、到大阪或新大阪 ¥1,900、到天王寺 ¥1,600），JR 西日本透過日本以外的旅行社販售，車站不賣。以 ICOCA 為基礎的觀光客卡 KANSAI ONE PASS（¥3,000）也已停止新發行，優惠於 2027 年 3 月結束。{ICOCA_CHECKED}確認。
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA 怎麼退卡？</h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              把卡帶到 ICOCA 區域內的 JR 西日本車站：綠色窗口，或退款額未滿 ¥10,000 的無記名 ICOCA 也可用粉紅色售票機。0:50～5:00 不受理。
            </li>
            <li>退還餘額扣除 ¥220 手續費後的金額，加上 ¥500 押金：餘額 ¥1,000 退 ¥1,280，餘額 ¥220 以下只退 ¥500。</li>
            <li>錢包 App 裡的 ICOCA 沒有押金，也無法透過 Apple 錢包退款，請把餘額用完。</li>
          </ol>
          <SourceNote>{ICOCA_CHECKED}於 JR 西日本 ICOCA 退卡說明確認。</SourceNote>
          <Buttons items={[{ label: "在 Klook 查看 JR HARUKA 車票 →", url: HARUKA_URL }]} marginTop="0.75rem" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>2026 年觀光客該買哪一張交通 IC 卡？</h2>
          <p className={styles.bodyText}>
            使用 iPhone 的話，在錢包 App 加入 Suica、PASMO 或 ICOCA（不需押金）；否則只經成田或羽田旅行一次的話買 Welcome Suica 或 TOURIST PASMO，從關西機場入境或之後還會再來的話，買含 ¥500 押金、¥2,000 的 ICOCA。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            先決定要有固定效期的觀光客專用卡，還是可退卡的一般卡。在東京停留不到四週、沒有再來的計畫：買免押金的 <strong>Welcome Suica</strong> 或 <strong>TOURIST PASMO</strong>（28 天，不退款），使用 iPhone 的話可用 <strong>Welcome Suica Mobile</strong> App（180 天）。從關西入境、停留較久或之後還會再來：買含 ¥500 押金、餘額不會過期的 <strong>ICOCA</strong>、<strong>Suica</strong> 或 <strong>PASMO</strong>。Suica 與 PASMO 之間，購買現場售票機販售的那一張即可。
          </p>
          <p className={styles.bodyText}>
            依營運公司的條件，兩者是相同的產品：售價內含 ¥500 押金，退卡時從餘額扣 ¥220 手續費、¥500 照樣退還，餘額上限 ¥20,000，全國適用範圍也相同。PASMO 新卡售價 ¥1,000，含押金；Suica 在 JR 東日本售票機也以相同方式販售。
          </p>
          <p className={styles.bodyText}>
            真正的差別在於購買地點。<strong>Suica</strong> 在 Suica 區域的 JR 東日本售票機販售，所以搭 JR 抵達時買到的是 Suica。<strong>PASMO</strong> 由 PASMO 協議會業者（東京地下鐵、都營、私鐵與巴士公司）販售，販售地點依業者而異，PASMO 官網也請旅客查看各業者的頁面。<strong>ICOCA</strong> 是 JR 西日本的卡，也是 JR 西日本推薦給關西機場入境旅客的卡。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>有什麼改變</span>
          <h2 className={styles.sectionTitle}>日本有新的交通 IC 卡嗎？</h2>
          <p className={styles.bodyText}>
            有，就是取代 PASMO PASSPORT 的 <strong>TOURIST PASMO</strong>：在成田機場第 1 航廈站與第 2 航廈站的京成服務中心（SKYLINER & KEISEI INFORMATION CENTER）售價 ¥2,000，在羽田的京急售票機為 ¥1,000～¥10,000，不需押金、28 天有效、不退款。PASMO 表示 PASMO PASSPORT 的使用規則已於 2024 年 10 月 4 日廢止，並在 2026 年 4 月 17 日的公告中發表新卡。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            手機方面也有兩項重要變化。JR 東日本的 <strong>Welcome Suica Mobile</strong> App 可在 iPhone 上發行 180 天有效、免押金的 Suica（{RECHECKED}確認）；2026 年 3 月 17 日起，<strong>TOICA</strong> 可以放進 iPhone 或 Android 手機，由 JR 西日本以「ICOCA（TOICA 款）」發行（JR 東海，{TODAY}確認）。一般卡也恢復販售了：因半導體短缺，無記名 Suica 與 PASMO 於 2023 年 6 月、記名卡於 2023 年 7 月停售；記名卡於 2024 年 9 月 1 日、無記名卡於 2025 年 3 月 1 日恢復販售，現在可以直接在車站購買。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>東京以外</span>
          <h2 className={styles.sectionTitle}>ICOCA 可以在東京使用嗎？</h2>
          <p className={styles.bodyText}>
            可以。ICOCA、Suica、PASMO 與 TOICA 都屬於 2013 年 3 月 23 日開始的互通制度中的 10 種卡，所以在關西機場買的 ICOCA 能搭 JR 東日本、東京地下鐵、都營與東京的巴士，在成田買的 Suica 也能搭大阪地下鐵、京都地下鐵、京都市營巴士與 JR 西日本。{CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            有兩個限制。一趟行程不能從一個 IC 卡區域跨到另一個區域，所以東京到大阪要買新幹線車票，不能直接刷卡。另外，¥500 押金只能向發行公司退還：ICOCA 在 JR 西日本售票櫃檯，Suica 只能在 JR 東日本車站，想拿回押金的話，請在離開關西前退還 ICOCA，或留著下次旅行再用。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            在京都，IC 卡常常比較便宜：市營巴士每次 ¥230，地下鐵與巴士一日券 ¥1,100，所以要搭第 5 次才划算。{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              京都地鐵巴士一日券指南（英文）
            </Link>{" "}
            以一天的寺廟行程計算；大阪則可看{" "}
            <Link href="/zh-tw/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地鐵一日券攻略
            </Link>
            ，以 ¥240 票價做相同的計算。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>ICOCA 和 TOICA 有什麼不同？</h2>
          <p className={styles.bodyText}>
            只有發行公司與主要區域不同：ICOCA 是 JR 西日本的卡（大阪、京都、關西機場），TOICA 是 JR 東海的卡（名古屋、靜岡），兩者都是 ¥2,000 含 ¥500 押金，也都能在日本所有交通 IC 卡區域使用。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            條件幾乎一模一樣。JR 東海只販售一種 TOICA，售價 ¥2,000，其中 ¥500 是押金，所以卡內有 ¥1,500；JR 西日本在關西機場站的售票櫃檯販售觀光客限定款 ICOCA，¥2,000 含 ¥500，持非日本護照每人限 1 張。TOICA 退卡是餘額扣除 ¥220 再加 ¥500 押金（餘額 ¥220 以下只退 ¥500），計算方式與 ICOCA 相同。在手機上，兩者已經合併：2026 年 3 月 17 日起，加入錢包 App 或在 Mobile ICOCA App 發行的 TOICA 會成為 JR 西日本營運的「ICOCA（TOICA 款）」，而錢包 App 裡的 ICOCA 無法透過錢包 App 退款。購買抵達的機場或車站所販售的卡片即可：從關西入境買 ICOCA，從名古屋出發買 TOICA。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最後確認：{LAST_CHECKED_ISO}。<Src href={SOURCES.icoca}>JR 西日本 ICOCA</Src>、
            <Src href={SOURCES.icocaApplePay}>Apple Pay 的 ICOCA</Src>、<Src href={SOURCES.toicaBuy}>JR 東海 TOICA 購買</Src>、
            <Src href={SOURCES.toicaRefund}>TOICA 退卡</Src>、<Src href={SOURCES.toicaIos}>iPhone 的 TOICA</Src>。
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>手機</span>
          <h2 className={styles.sectionTitle}>可以用外國信用卡把 Suica 加到 iPhone 嗎？</h2>
          <p className={styles.bodyText}>
            可以：iPhone 7 以上可在錢包 App 新增 Suica，不需 ¥500 押金，並用 Apple Pay 裡的付款卡儲值；JR 東日本的 Welcome Suica Mobile App（iOS 17.2 以上，180 天，不退款）也是「透過已登錄 Apple Pay 的信用卡」儲值。JR 東日本與 Apple 都沒有列出接受哪些外國卡組織，所以請準備一些日圓現金備用：實體 Suica 只能用現金儲值。在日本以外購買的 Android 手機大多不行：PASMO 表示這類機種與 Mobile PASMO 不相容，Welcome Suica Mobile 也只支援 iPhone。{TODAY}確認。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最後確認：{LAST_CHECKED_ISO}。<Src href={SOURCES.welcomeSuicaMobile}>JR 東日本 Welcome Suica Mobile</Src>、
            <Src href={SOURCES.welcomeSuicaMobileApp}>App Store 的 Welcome Suica Mobile</Src>、
            <Src href={SOURCES.suica}>JR 東日本 Suica（只能現金儲值）</Src>、<Src href={SOURCES.pasmoVisitors}>PASMO 訪日旅客頁面</Src>。
          </p>
          <p className={styles.bodyText}>
            在 iPhone 上，即使沒有實體卡，也能在錢包 App 建立新卡。Apple 的步驟是：加入 → 交通卡 → 選擇 <strong>Suica、PASMO、ICOCA 或 TOICA</strong> → 新增卡片 → 選擇金額。不需歸還實體卡，所以不收 ¥500 押金；快速交通卡模式（不用解鎖手機就能通過驗票閘門）會自動套用在您的第一張交通卡，一次只能一張。Android 請在出發前確認，不要等到抵達後：PASMO 表示在日本以外購買的機種大多不相容，而 Welcome Suica Mobile 在 JR 東日本計畫於 2027 年上半年推出三星 Galaxy 版之前，只支援 iPhone。{RECHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            使用 App 儲值，也不受實體卡只能用現金儲值的限制：手機裡的 Suica 用錢包 App 裡的付款卡儲值。如果那張卡是 Wise 卡，{" "}
            <Link href="/zh-tw/guides/money/wise-card-japan" style={linkStyle}>
              Wise 卡在日本使用指南
            </Link>{" "}
            說明了適用的換匯手續費與免費提款額度。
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
          <span className={styles.sectionLabel}>搭配周遊券</span>
          <h2 className={styles.sectionTitle}>有 JR Pass 還需要交通 IC 卡嗎？</h2>
          <p className={styles.bodyText}>
            需要。JR 全國鐵路周遊券只能搭 JR，東京地下鐵、都營地下鐵、所有私鐵與幾乎所有市區巴士都不在範圍內，便利商店、自動販賣機與計程車也一樣。在東京觀光的一天，大部分的移動都屬於這些，周遊券完全派不上用場。
          </p>
          <p className={styles.bodyText}>
            價格差距大到不用多想。全國普通車廂 7 日券線上購買 ¥50,000，向海外旅行社購買兌換券則為 ¥53,000（{PASS_CHECKED}確認）；搭配使用的 IC 卡只需要可退還的 ¥500 押金。我們的{" "}
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 指南
            </Link>{" "}
            用您實際要搭的路段計算周遊券是否划算。
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>試算</span>
          <h2 className={styles.sectionTitle}>交通 IC 卡和地鐵周遊卡，哪個比較便宜？</h2>
          <p className={styles.bodyText}>
            大多數情況下 IC 卡比較便宜，但周遊卡較划算的情況也很明確。東京地下鐵成人 IC 票價從 1～6 公里 ¥178 到 28～40 公里 ¥324，短程搭 3～4 次用 IC 卡約 ¥550～¥700。周遊卡要搭到一定次數才划算：¥1,000 的 24 小時券約一天 5～6 次，¥2,000 的 72 小時券約一天 4 次。兩者一起用：地鐵搭得多的日子用周遊卡，JR、巴士與其他付款用 IC 卡。
          </p>
          <Buttons items={passOrCardButtons} marginTop="0.75rem" />
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>用 IC 卡與用周遊卡的一天花費比較</h3>
          <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>行程</th>
                    <th>用 IC 卡</th>
                    <th>周遊卡</th>
                    <th>比較便宜</th>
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
            東京票價{CHECKED}確認；大阪{OSAKA_CHECKED}確認；京都票價出自本站的京都周遊卡指南。以上以最短票價區間試算；搭乘距離越長，表中各行程使用周遊卡就越划算。
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>各種周遊卡與刷 IC 卡比較</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>選項</th>
                    <th>價格</th>
                    <th>是否划算</th>
                    <th>適用範圍</th>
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
            有兩點只看價格看不出來。東京地鐵券可搭東京地下鐵與都營，但<strong>不能搭 JR</strong>，所以山手線不在範圍內，仍需要 IC 卡；而且只賣給外國旅客與東京周邊以外地區的日本國內旅客，在日本購買時會查驗護照。{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              東京地鐵券攻略
            </Link>{" "}
            與{" "}
            <Link href="/zh-tw/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地鐵一日券攻略
            </Link>{" "}
            完整計算了是否划算；{" "}
            <Link href="/zh-tw/guides/transport/tokyo-transportation" style={linkStyle}>
              東京交通攻略
            </Link>{" "}
            計算一天用 IC 卡搭東京地下鐵、都營與 JR 的費用，以及何時適合搭巴士或計程車；{" "}
            <Link href="/guides/transport" style={linkStyle}>
              日本交通指南（英文）
            </Link>{" "}
            則整理了 IC 卡無法取代的鐵路周遊券與機場列車價格。
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            東京地下鐵票價與東京地鐵券價格於{CHECKED}在 tokyometro.jp 確認；大阪的數字於{OSAKA_CHECKED}在 subway.osakametro.co.jp 與 osp.osaka-info.jp 確認。Klook 的價格會依日期變動，本頁不列出，請到頁面上確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵達時</span>
          <h2 className={styles.sectionTitle}>在機場哪裡買交通 IC 卡？</h2>
          <p className={styles.bodyText}>
            <strong>成田與羽田。</strong>JR 東日本在成田機場第1航廈站、成田機場第2、第3航廈站與羽田機場第3航廈站設有 Welcome Suica 專用售票機，也在這些地點以及東京、澀谷、新宿、池袋、上野、橫濱、仙台的 JR EAST Travel Service Center、JAPAN RAIL CAFÉ TOKYO 與 TAKANAWA GATEWAY Travel Service Center 的櫃檯販售。PASMO 方面，TOURIST PASMO 在成田第1航廈站與第2航廈站的 SKYLINER &amp; KEISEI INFORMATION CENTER 售價 ¥2,000，在羽田第1、第2航廈與第3航廈的京急售票機為 ¥1,000～¥10,000，可刷信用卡（{RECHECKED}確認）。兩者都不收押金，剩餘餘額也都不退。
          </p>
          <p className={styles.bodyText}>
            <strong>關西。</strong>JR 西日本建議入境旅客到關西機場站的 JR 售票櫃檯購買，新 ICOCA 售價 ¥2,000，含 ¥500 押金，卡內 ¥1,500。三個機場中，只有這裡買到的是押金制一般卡，而不是有固定效期的觀光客專用卡。
          </p>
          <p className={styles.bodyText}>
            機場特急列車的指定席，無法只靠交通 IC 卡購買。以下每一種特急都要另外購買指定席，刷卡進站並不包含指定席，所以值得在抵達前先準備，可搭配{" "}
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              成田機場到東京交通比較（Skyliner 的 ¥1,300 Liner 券不能刷 IC 卡）
            </Link>{" "}
            與關西的{" "}
            <Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              HARUKA 與 Rapi:t 比較
            </Link>
            。
          </p>
          <KlookPicks items={airportPaths} />
        </section>

        <BookingEsimCard lead="移動中要看地圖、幫 IC 卡儲值，都需要行動數據" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>取得交通 IC 卡的步驟</h2>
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
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>交通 IC 卡可以在哪裡使用？</h2>
          <p className={styles.bodyText}>
            日本所有交通 IC 卡區域的電車、地下鐵與巴士，以及有 IC 標誌的便利商店、自動販賣機與置物櫃。JR 東日本表示，Welcome Suica 可在全國有互通標誌的電車、巴士、商店與自動販賣機使用，但 PiTaPa 區域的商店除外。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地點</th>
                    <th>交通 IC 卡</th>
                    <th>說明</th>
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
              <p className={styles.pickListLabel}>不能用於</p>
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
            網路、巴士、置物櫃與區域規則最後確認：{LAST_CHECKED_ISO}，來源為{" "}
            <Src href={SOURCES.welcomeSuica}>JR 東日本 Welcome Suica</Src>、<Src href={SOURCES.suica}>JR 東日本 Suica</Src>、
            <Src href={SOURCES.pasmoVisitors}>PASMO 訪日旅客頁面</Src>與<Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>（巴士上儲值上限 ¥10,001）。商店、自動販賣機與計程車各列，是為{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={linkStyle}>
              現金與刷卡比較指南（英文）
            </Link>{" "}
            於 2026 年 10 月 27 日確認的名單。
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通 IC 卡 vs 信用卡</span>
          <h2 className={styles.sectionTitle}>Visa 卡可以感應支付，還需要交通 IC 卡嗎？</h2>
          <p className={styles.bodyText}>
            至少在東京需要。感應式 Visa 卡現在可以通過東京地下鐵、都營與另外 9 家關東鐵路（2026 年 3 月 25 日起共 54 條路線、729 個車站），以及大阪地下鐵、南海與福岡市地下鐵的驗票閘門，但 JR 東日本不在任何一份官方名單內，所以山手線與成田特快仍需要交通 IC 卡或車票。在商店、餐廳與飯店付款，請看{" "}
            <Link href="/zh-tw/guides/money/contactless-payment-japan" style={linkStyle}>
              感應支付指南
            </Link>
            ；這張表只談驗票閘門。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地點</th>
                    <th>交通 IC 卡（Suica、PASMO、ICOCA）</th>
                    <th>Visa 感應支付</th>
                    <th>備註</th>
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
            最後確認：{LAST_CHECKED_ISO}。<Src href={SOURCES.tokyoMetroTap}>東京地下鐵：關東 11 家業者的感應乘車</Src>與三井住友卡的{" "}
            <Src href={SOURCES.stera}>stera transit 業者名單</Src>（截至 2026 年 10 月底，46 個都道府縣共 237 項已公布的導入計畫）。大阪地下鐵、南海與福岡的內容，是本站感應支付指南於 2026 年 11 月 12 日確認的營運公司數字。
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>離開日本前</span>
          <h2 className={styles.sectionTitle}>交通 IC 卡的押金可以退嗎？</h2>
          <p className={styles.bodyText}>
            Suica、PASMO、ICOCA 或 TOICA 實體卡可以：退還 ¥500，加上餘額扣除 ¥220；Welcome Suica 與 TOURIST PASMO 不收押金，也不退款。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            Suica 請到 JR 東日本售票櫃檯，ICOCA 到 ICOCA 區域內的 JR 西日本售票櫃檯，PASMO 到 PASMO 業者的櫃檯退卡。會退還 ¥500 押金與卡內餘額，並從餘額扣除 ¥220 手續費。JR 東日本明確表示，不論餘額是否足以支付手續費，¥500 都會退還：餘額 ¥1,000 退 ¥1,280，餘額 ¥100 退 ¥500，沒有餘額也退 ¥500。JR 東日本的 Suica 只能在 JR 東日本車站退卡，TOICA 則在 TOICA 櫃檯以相同條件（餘額扣除 ¥220，加上 ¥500）退卡。{TODAY}確認。
          </p>
          <p className={styles.bodyText}>
            Welcome Suica、Welcome Suica Mobile 與 TOURIST PASMO 沒有東西可退：沒有收押金，也都不退剩餘金額。兩種實體卡在購買 28 天後失效（App 版為 180 天），所以第 27 天儲值的金額，就要確定會用完。換來的好處是最後一天早上不必在退卡櫃檯排隊。
          </p>
          <p className={styles.bodyText}>
            如果之後還會再來日本，通常保留押金制一般卡比較好：餘額不會過期，不過 JR 東日本會讓 10 年未使用的 Suica 失效，屆時可以把餘額轉到新卡，或退還餘額扣除手續費後的金額，再加上 ¥500。{CHECKED}確認。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="日本交通卡常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/money/contactless-payment-japan", title: "日本信用卡感應支付可以用嗎？2026 地鐵、JR、超商" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/zh-tw/guides/transport/osaka-metro-pass", title: "大阪地鐵一日券 2026：¥820 划算嗎？vs 大阪周遊卡" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行買 JR Pass 划算嗎？" },
            { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>別忘了準備 eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              交通 IC 卡用來支付車資，日本 eSIM 則讓您隨時上網。出發前先設定好。
            </p>
            <Link href="/zh-tw/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              查看日本網卡推薦 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
