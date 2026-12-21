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
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-attractions-pass) section by section as of
// 2026-11-29 (task-jtk-20261129-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (osaka-amazing-pass.com
// info / howto_about_1day / faq / service_free / modelcourse, Osaka Metro, the 1 Nov 2024
// web.archive.org copy of info.html); nothing is added.
// Title term: 大阪周遊卡 — the name Taiwan / Hong Kong results use for the Osaka Amazing Pass
// (livejapan.com/zh-tw, hk.trip.com, fun-japan.jp/tw and /hk, osaka-info.jp/experience/tw), and
// the name the existing zh-tw pages (dotonbori-river-cruise, osaka-castle-tickets,
// umeda-sky-building-tickets, osaka-aquarium-kaiyukan-tickets) already use. Facility names
// follow those pages.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback (no ad id assigned yet).
// Body text is kept on one line per paragraph: a JSX line break inside Chinese text renders as a space.
// Re-mirrored 6 Dec 2026 (task-jtk-20261206-R04) from the English re-read: Santa Maria day cruise now
// ¥2,000 (2-day route ¥13,840), free-attractions table with time at each stop moved up, Kita / Minami
// one-day models (¥8,020 / ¥6,620), and online-only purchase per the official FAQ.
// 13 Dec 2026 (R03): mirrors the English re-read of info.html / howto_about_1day.html / service_free.html:
// top-5 ¥10,000 row plus LEGOLAND Discovery Center, Dive & Walk and the Kinutani museum in the free table,
// transport-only comparison table removed (paragraph links to the Osaka Metro day pass page), "before you
// buy" rules table under the 1-day expiry H2, break-even and 2-day question H2s, and the new 5-item FAQ.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/osaka-attractions-pass";
const TITLE = "大阪周遊卡 2026：價格、免費景點與是否划算";
const H1 = "大阪周遊卡 2026：價格、免費景點與是否划算？";
const DESC =
  "大阪周遊卡 2026：1 日券 ¥3,500、2 日券 ¥5,000，41 處景點免費。平日兩個大景點即回本：北區一日 ¥8,020、南區 ¥6,620。";

// The 1-day price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);
const PASS_2_DAY = "¥5,000";
const CHECKED_ISO = "2026-12-13";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const METRO_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-04", LOCALE);
const VENUES_CHECKED = dateLabel("2026-11-09", LOCALE);
const HEP_RECHECKED = dateLabel("2026-11-19", LOCALE);

const PASS_URL = klookFor(osakaAmazingPassUrl, LOCALE);
const KAIYUKAN_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304901&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F598-osaka-aquarium-kaiyukan-japan%2F",
  LOCALE,
);

const INFO_URL = "https://osaka-amazing-pass.com/en/info.html";
const VERSION_URL = "https://osaka-amazing-pass.com/en/howto_about_1day.html";
const LIST_URL = "https://osaka-amazing-pass.com/en/service_free.html";
const COURSE_URL = "https://osaka-amazing-pass.com/en/modelcourse.html";
const ARCHIVE_URL = "https://web.archive.org/web/20241101000000/https://osaka-amazing-pass.com/en/info.html";
const ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";

const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows: ReactNode[][] = [
  ["大阪周遊卡 1 日券", "¥3,500", "1 天，3:00 至隔天凌晨 2:59", "2026 年 3 月 25 日至 2027 年 3 月 31 日販售"],
  ["大阪周遊卡 2 日券", "¥5,000", "連續 2 天", "2026 年 3 月 25 日至 2027 年 3 月 31 日販售"],
  ["伊丹機場（ITM）周遊卡，1 日券／2 日券", "¥3,800／¥5,400", "同上", "另含從大阪機場出發的大阪單軌電車與北大阪急行；不能在關西機場使用"],
  ["關西機場（KIX）周遊卡，28 小時", "¥5,300", "首次使用起 28 小時", "2026 年 10 月 1 日起販售；另含南海電鐵單程搭乘 1 次，僅限關西機場 → 難波"],
];

/**
 * Regular adult fees as printed on the pass's own attraction list, re-read 6 Dec 2026. "Time there"
 * is the time the stop gets on the official suggested routes (modelcourse.html); "—" = not on them.
 */
const facilityRows: ReactNode[][] = [
  ["日常前 5 名景點：原價合計 ¥10,000", "5 × ¥2,000 = ¥10,000", "每處 30 分鐘–1 小時", "✓ ¥3,500 的周遊卡全部免費", "梅田藍天大廈（15:00 前）、道頓堀遊船、Aqua-Liner、WONDER CRUISE、聖瑪麗亞號。清單共 41 項（¥250–¥3,300），每項一次；清單上沒有日本環球影城與海遊館"],
  ["樂高樂園探索中心大阪（LEGOLAND Discovery Center Osaka）", "¥3,300", "—", "✓ 僅限指定日期免費", "灣區。須在設施官網預約；其他日期使用周遊卡折抵 ¥500。成人須有兒童同行"],
  ["Dive & Walk（通天閣）", "¥3,000", "—", "✓ 免費", "南區（新世界）。繫安全繩的戶外步道；身高 130 公分以上、9–65 歲"],
  ["梅田藍天大廈空中庭園展望台", "¥2,000", "1 小時", "✓ 15:00 前免費", "北區。15:00 起改為 9 折優惠"],
  ["道頓堀遊船（とんぼりリバークルーズ）", "¥2,000", "30 分鐘", "✓ 免費", "南區。11:00–21:00 每 30 分鐘一班；須換取指定時段乘船券"],
  ["大阪水上巴士 Aqua-Liner", "¥2,000", "55 分鐘", "✓ 免費", "淀屋橋 → 大阪城港，每小時一班；3 月 25 日至 4 月 10 日不適用"],
  ["WONDER CRUISE（道頓堀）", "¥2,000", "30 分鐘", "✓ 免費", "南區。16:10–21:30；線上預約者優先"],
  ["聖瑪麗亞號日間觀光船", "¥2,000", "50 分鐘", "✓ 免費", "灣區。11:00–16:00 每小時一班；1 月 12 日至 2 月 5 日停航"],
  ["大阪城御座船（護城河遊船）", "¥1,800", "—", "✓ 免費", "10:00–16:30；須在櫃檯換票"],
  ["Captain Line 渡輪（海遊館 ↔ 日本環球影城）", "來回 ¥1,700", "—", "✓ 免費", "9:30–20:00；須在上船前換票"],
  ["通天閣展望台", "¥1,500", "1 小時 20 分鐘", "✓ 免費", "南區（新世界）。9:00–21:45；須指定入場時段"],
  ["絹谷幸二天空美術館（梅田藍天大廈）", "¥1,300", "—", "✓ 免費", "北區。週二休館"],
  ["大阪城天守閣（天守閣博物館）", "¥1,200", "1 小時 15 分鐘–1 小時 20 分鐘", "✓ 免費", "含豐臣石垣館；最晚入場 17:30"],
  ["咲洲 Cosmo Tower 展望台（Sakishima Cosmo Tower）", "¥1,200", "1 小時 30 分鐘", "✓ 免費", "灣區。11:00–22:00；週一休館"],
  ["HEP FIVE 摩天輪", "¥1,000", "—", "✓ 免費", "北區。11:00–23:00，最後搭乘時間為 22:45"],
  ["天保山大摩天輪", "¥1,000", "20 分鐘", "✓ 免費", "灣區。在海遊館旁，海遊館不在周遊卡清單上"],
  ["海洋堂模型博物館（Figure Museum）（MIRAIZA OSAKA-JO 內）", "¥1,000", "50 分鐘", "✓ 免費", "9:30–17:30，位於大阪城公園內"],
  ["四天王寺", "¥800", "—", "✓ 免費", "南區（天王寺）。中心伽藍 ¥500 + 庭園 ¥300；10 月至 3 月 8:30–16:00"],
  ["天王寺動物園", "¥800", "—", "✓ 免費", "南區（天王寺）。9:30–17:00；週一休園"],
  ["上方浮世繪館", "¥700", "1 小時", "✓ 免費", "南區（難波）。11:00–18:00；週一休館"],
  ["大阪歷史博物館", "¥600", "1 小時 25 分鐘", "✓ 免費", "僅限常設展；週二休館"],
  ["大阪城西之丸庭園", "¥300", "—", "✓ 免費", "11 月至 2 月 9:00–16:30，3 月至 10 月 9:00–17:00；週一休園"],
  ["大阪市立自然史博物館與長居植物園", "¥300", "1 小時", "✓ 免費", "購買一張門票即可參觀兩處設施；11 月至 2 月 9:30–16:30；週一休館"],
  ["日本環球影城", "—", "—", "✗ 不含", "須另行購買影城入場券（Studio Pass）"],
  ["大阪海遊館", "—", "—", "✗ 不含", "須另購門票，票價依日期而定"],
];

/**
 * Two one-day models, Kita (Umeda and Osaka Castle) and Minami (Tennoji, Shinsekai and Namba):
 * regular adult fees from service_free.html plus a weekday Enjoy Eco Card (¥820), against the
 * ¥3,500 pass. Time at each stop as on the official suggested routes.
 */
const modelRows: ReactNode[][] = [
  ["結論", "兩種都划算；北區一日比南區一日多省 ¥1,400", "—", "¥7,200 對 ¥5,800", "¥8,020 對 ¥6,620", <strong key="v">周遊卡省 ¥4,520／¥3,120</strong>],
  ["北區：梅田與大阪城", "15:00 前梅田藍天大廈 ¥2,000 → 淀屋橋搭 Aqua-Liner ¥2,000 → 大阪城天守閣 ¥1,200 → 海洋堂模型博物館 ¥1,000 → 天黑後 HEP FIVE 摩天輪 ¥1,000", "1 小時 + 55 分鐘 + 1 小時 20 分鐘 + 50 分鐘 + 摩天輪", "¥7,200", "¥8,020", <strong key="k">周遊卡省 ¥4,520</strong>],
  ["南區：天王寺、新世界與難波", "四天王寺 ¥800 → 天王寺動物園 ¥800 → 通天閣 ¥1,500 → 上方浮世繪館 ¥700 → 道頓堀遊船 ¥2,000", "寺院 + 動物園 + 1 小時 20 分鐘 + 1 小時 + 30 分鐘", "¥5,800", "¥6,620", <strong key="m">周遊卡省 ¥3,120</strong>],
  ["差額", "北區減南區", "—", "¥1,400", "¥1,400", <strong key="d">北區一日多省 ¥1,400</strong>],
];

/** What a day costs without the pass: admissions plus a weekday Enjoy Eco Card (¥820). */
const breakEvenRows: ReactNode[][] = [
  ["基本原則", "門票合計超過 ¥2,680", "¥2,680+", "¥3,500+", "搭地鐵的一天就划算"],
  ["大阪城、梅田藍天大廈（15:00 前）、道頓堀遊船", "¥1,200 + ¥2,000 + ¥2,000", "¥5,200", "¥6,020", "周遊卡省 ¥2,520"],
  ["梅田藍天大廈（15:00 前）、通天閣、大阪城", "¥2,000 + ¥1,500 + ¥1,200", "¥4,700", "¥5,520", "周遊卡省 ¥2,020"],
  ["大阪城、梅田藍天大廈、HEP FIVE 摩天輪", "¥1,200 + ¥2,000 + ¥1,000", "¥4,200", "¥5,020", "周遊卡省 ¥1,520"],
  ["天守閣、御座船、西之丸庭園", "¥1,200 + ¥1,800 + ¥300", "¥3,300", "¥4,120", "周遊卡省 ¥620"],
  ["通天閣、四天王寺、天王寺動物園", "¥1,500 + ¥800 + ¥800", "¥3,100", "¥3,920", "周遊卡省 ¥420"],
  ["只參觀天守閣，之後購物", "¥1,200", "¥1,200", "¥2,020", "不用買：周遊卡多花 ¥1,480"],
];

/** 1-day vs 2-day, with the verdict as the first row. */
const passVsRows: ReactNode[][] = [
  ["結論", "一天觀光、門票合計超過 ¥2,680 時購買", "只有兩天都有收費景點時才買：第二天門票超過 ¥680，就比 1 日券加 ¥820 的 Enjoy Eco Card 便宜"],
  ["價格", "¥3,500", "¥5,000（每天 ¥2,500）"],
  ["交通", "大阪地鐵、市區巴士（部分路線除外）、New Tram，以及阪急、阪神、京阪、近鐵與南海電鐵主要位於大阪市內的路段", "相同，連續兩天"],
  ["景點", "約 40 處免費，每處一次", "約 40 處免費，兩天合計每處一次"],
  ["有效期間", "1 天，3:00 至隔天凌晨 2:59", "首次使用當天與隔天（以日曆日計算，不是 48 小時）"],
  ["最晚啟用期限", "購買後 3 個月內，且在 2027 年 3 月 31 日前", "購買後 3 個月內，且在 2027 年 3 月 31 日前"],
];

/**
 * A timed 1-day route: the official "Ultimate Osaka Route" (osaka-amazing-pass.com/en/modelcourse.html).
 * Clock times and time at each stop are the site's; fees are the regular adult fees on service_free.html.
 */
const planRows: ReactNode[][] = [
  ["當天合計", "4 處免費入場 + 地鐵", "9:30–20:00", "¥6,700 + ¥820 Enjoy Eco Card", "¥7,520", "與 ¥3,500 的周遊卡相比：省 ¥4,020"],
  ["9:30–10:30", "梅田藍天大廈空中庭園展望台", "1 小時", "¥2,000", "¥2,000", "從梅田站（M16）前往。只有 15:00 前免費，所以排在第一站"],
  ["13:00–14:15", "大阪城天守閣（天守閣博物館）", "1 小時 15 分鐘", "¥1,200", "¥3,200", "先在梅田吃午餐，再搭地鐵到谷町四丁目站（C18）。最晚入場時間為 17:30"],
  ["15:00–16:20", "通天閣展望台", "1 小時 20 分鐘", "¥1,500", "¥4,700", "搭地鐵到動物園前站（K19）。在通天閣指定入場時段"],
  ["17:00–17:30", "道頓堀遊船", "30 分鐘", "¥2,000", "¥6,700", "搭地鐵到難波站（M20）。白天先用周遊卡換取指定時段乘船券：傍晚的船班會售罄"],
  ["19:00–20:00", "唐吉訶德道頓堀店的 Ebisu Tower 摩天輪", "1 小時", "須付費：可折抵 ¥100", "¥6,700", "享用串炸晚餐後前往。屬於優惠項目，不是免費入場"],
];

/**
 * Day 2 of a 2-day pass: the official "Osaka City View Enjoyment Route" (modelcourse.html), with
 * the HEP FIVE wheel added in the evening.
 */
const planDay2Rows: ReactNode[][] = [
  ["2 天合計", "第 1 天 ¥7,520 + 第 2 天 ¥6,320", "連續 2 天", "門票 ¥12,200 + 2 × ¥820", "¥13,840", "與 ¥5,000 的 2 日券相比：省 ¥8,840"],
  ["9:50–10:50", "長居植物園與大阪市立自然史博物館", "1 小時", "¥300", "¥300", "從梅田到長居站（M26）。購買一張門票即可參觀兩處設施；週一休館"],
  ["13:00–13:50", "聖瑪麗亞號日間觀光船", "50 分鐘", "¥2,000", "¥2,300", "先在天保山吃午餐；大阪港站（C11）。在登船處出示 QR Code"],
  ["14:10–14:30", "天保山大摩天輪", "20 分鐘", "¥1,000", "¥3,300", "在海遊館旁，海遊館不在周遊卡清單上"],
  ["15:20–16:50", "咲洲 Cosmo Tower 展望台", "1 小時 30 分鐘", "¥1,200", "¥4,500", "大阪港站 → Cosmosquare 站（C10）。週一休館"],
  ["傍晚", "梅田的 HEP FIVE 摩天輪", "—", "¥1,000", "¥5,500", "官方路線之外另外加入；最後搭乘時間為 22:45"],
  ["第 2 天合計", "5 處免費入場 + 地鐵", "9:50–傍晚", "¥5,500 + ¥820 Enjoy Eco Card", "¥6,320", "避開週一：長居與 Cosmo Tower 休館"],
];

/** Before you buy: the rules from info.html and howto_about_1day.html, re-read 13 Dec 2026. */
const beforeBuyRows: ReactNode[][] = [
  ["重點整理", "在使用日之前線上購買；觀光當天早上 3:00 以後按下「開始使用」；1 日券到隔天凌晨 2:59 失效"],
  ["1 日券何時失效", "周遊卡的一天是從 3:00 到隔天凌晨 2:59。在 0:00 至 2:59 之間開始使用，會在 3:00 失效。電車：首班車到末班車；景點：到各設施的最後入場時間為止"],
  ["2 日券", "首次使用當天與隔天（以日曆日計算）——不是啟用後 48 小時。每處景點在兩天內合計免費一次，不是每天一次"],
  ["票券形式", "僅限電子票券，沒有實體票。須在可連網、附相機的智慧型手機或平板上出示即時顯示的 QR Code；截圖與列印的票券都不能使用"],
  ["各年齡票價", "成人與兒童同為 ¥3,500／¥5,000；沒有兒童票"],
  ["購買地點", "僅限線上（官方 SURUTTO QRtto 或 Klook）。只接受信用卡，不接受簽帳金融卡；每次購買最多 4 張，購買後可轉讓"],
  ["最晚啟用期限", "購買後 3 個月內，且在 2027 年 3 月 31 日前（2026 年度版，販售期間 2026 年 3 月 25 日至 2027 年 3 月 31 日）"],
  ["退款", "尚未使用且仍在效期內：免手續費退款。使用後：不退款，即使遊船停航或設施休館也一樣"],
  ["須另外付費", "JR、對號座特急列車、機場利木津巴士、特別展，以及大阪市區範圍外的行程"],
];

const whoFor = [
  {
    title: "哪些情況適合購買？",
    desc: `您當天在清單上的門票合計超過 ¥2,680，再加上景點之間的地鐵——15:00 前的梅田藍天大廈與道頓堀遊船（各 ¥2,000），光是這兩處景點的門票就已超過上述金額。若只參觀門票為 ¥1,200 的大阪城，購買 ${PASS_1_DAY} 的周遊卡並不划算。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: "哪些情況不必購買？",
    desc: "您在大阪的行程以日本環球影城與海遊館為主——兩處景點皆不在周遊卡的適用範圍內——或當天只有一兩個收費景點。買 ¥820 的 Enjoy Eco Card，或若只搭乘幾次大眾運輸工具，使用 ICOCA 即可，花費較少。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9l-6 6M9 9l6 6" />
      </svg>
    ),
  },
  {
    title: "1 日券還是 2 日券",
    desc: `2 日券 ${PASS_2_DAY}，比 1 日券多 ¥1,500。和 1 日券加第二天 ¥820 的 Enjoy Eco Card（¥4,320）相比，只要第二天的收費門票超過 ¥680，2 日券就比較便宜——參觀一次通天閣就超過。價格於${CHECKED}查核。`,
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
    title: "以信用卡線上購買",
    desc: "官方周遊卡透過 SURUTTO QRtto 線上販售；官方常見問題說明無法在售票處購買。只接受信用卡付款，不接受簽帳金融卡（Debit Card）付款，每次購買最多 4 張。尚未使用且仍在效期內的周遊卡可免手續費退款；使用後則無法退款。也可以透過 Klook 購買。",
  },
  {
    title: "使用智慧型手機，不能用截圖",
    desc: "這是電子票券，沒有紙本票。您需要可連網、附相機的智慧型手機或平板，官方網站說明截圖與列印的票券都不能使用——必須出示即時顯示的 QR Code。",
  },
  {
    title: "觀光當天 3:00 以後按下「開始使用」（Start Using）",
    desc: "周遊卡的一天是從 3:00 到隔天凌晨 2:59。在午夜到 2:59 之間開始使用，會在 3:00 失效，所以不要在深夜回程途中啟用。必須在購買後 3 個月內，且在 2027 年 3 月 31 日前開始使用。",
  },
  {
    title: "在驗票閘門、下巴士時與各景點掃描 QR Code",
    desc: "在驗票閘門、下巴士時以及每個景點出示 QR Code。沒有 QR Code 閘門的車站，請向站務人員出示 QR Code。對號座的特急列車須另購車票。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年大阪周遊卡划算嗎？",
    a: `有兩個以上主要收費景點的日子就划算。2026 年度的周遊卡 1 日券 ${PASS_1_DAY}、2 日券 ${PASS_2_DAY}，與 2025 年度相同（2025 年度將 1 日券從 ¥3,300 調漲）。加上平日 ¥820 的地鐵一日券，門票合計超過 ¥2,680 就回本：大阪城（¥1,200）加通天閣（¥1,500）就已超過。北區一日（梅田藍天大廈、Aqua-Liner、大阪城、海洋堂模型博物館、HEP FIVE）原價 ¥8,020，南區一日（四天王寺、天王寺動物園、通天閣、上方浮世繪館、道頓堀遊船）¥6,620。${CHECKED}於 osaka-amazing-pass.com 查核。`,
  },
  {
    q: "大阪周遊卡可以免費參觀哪些景點？",
    a: `2026 年官方清單上的 41 處景點（${CHECKED}），每處可免費入場一次，另外大阪地鐵、市區巴士、New Tram 與大阪市內的私鐵不限次數搭乘。日常前 5 名景點——15:00 前的梅田藍天大廈展望台、道頓堀遊船、Aqua-Liner、WONDER CRUISE 與聖瑪麗亞號日間觀光船——各 ¥2,000，合計 ¥10,000；其次是御座船（¥1,800）、Captain Line（¥1,700）與通天閣（¥1,500）。樂高樂園探索中心（¥3,300）只在指定日期免費。日本環球影城、海遊館與 JR 不包含在內。`,
  },
  {
    q: "要參觀幾個景點才回本？",
    a: `把當天的地鐵算進去，兩個 ¥2,000 的景點，或三個 ¥1,000–¥1,500 的景點。以平日 ¥820 的 Enjoy Eco Card 為比較對象，門票合計超過 ¥2,680（週末 ¥2,880）時，${PASS_1_DAY} 的周遊卡就划算：大阪城（¥1,200）加通天閣（¥1,500）就已超過。只搭車的話，大阪地鐵一日券比較便宜。${CHECKED}查核。`,
  },
  {
    q: "大阪周遊卡 2 日券划算嗎？",
    a: `只有兩天都有收費景點時才划算。2 日券（${PASS_2_DAY}）的有效期間是首次使用當天與隔天（以日曆日計算），不是 48 小時，而且每處景點在兩天內合計免費一次。第二天門票超過 ¥680 時，2 日券就比 1 日券加第二天 ¥820 的 Enjoy Eco Card 便宜；含 9 處免費景點的 2 日路線，原價合計 ¥13,840。如果第二天去日本環球影城或海遊館，請買 1 日券。`,
  },
  {
    q: "大阪周遊卡 1 日券幾點失效？",
    a: `隔天凌晨 2:59：官方網站將周遊卡的一天定為 3:00 至 2:59。在午夜到 2:59 之間開始使用的周遊卡會在 3:00 失效，所以請在觀光當天 3:00 以後按下「開始使用」。電車可搭到末班車；各景點可使用到各自的最後入場時間，梅田藍天大廈則只到 15:00。${CHECKED}查核。`,
  },
];

/** Traditional Chinese copy per English trip-prep item, in the English order. */
const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪道頓堀白天美食導覽",
    ctaLabel: "查看美食導覽 →",
    why: "時間為 11:00 至 14:00，地點在道頓堀，從道頓堀遊船碼頭步行即可抵達，適合排在上午參觀大阪城之後、搭船之前。",
  },
  {
    label: "京都與奈良一日遊：嵯峨野小火車、奈良公園與伏見稻荷",
    ctaLabel: "查看京都與奈良一日遊 →",
    why: "周遊卡的適用範圍僅限大阪市內，京都與奈良一日遊需要另外預訂——這個行程從大阪出發。",
  },
  {
    label: "難波飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "位於御堂筋線上，步行可到道頓堀，也是前往關西機場的南海電鐵起點站——使用周遊卡觀光當天，可直接從飯店出發，結束後再返回飯店。",
  },
  {
    label: "南海特急 Rapi:t 車票",
    ctaLabel: "查看 Rapi:t 車票 →",
    why: "一般的周遊卡無法搭到關西機場。Rapi:t 從機場開往難波，即使使用機場版周遊卡，指定席仍須另外付費。",
  },
  {
    label: "JR 關西機場特急 HARUKA 車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "從關西機場前往天王寺、大阪與新大阪的 JR 路線。周遊卡不適用於 JR 路線。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = osakaAmazingPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const topPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "大阪道頓堀白天美食導覽",
    desc: "11:00 至 14:00、2 至 10 人的 3 小時併團步行導覽，包含串炸、章魚燒、居酒屋的季節限定午間套餐與在地甜點",
  }),
  withKlookLocale(hotelKintetsuUniversalCityKlook, LOCALE, {
    title: "Hotel Kintetsu Universal City（USJ 官方飯店）",
    desc: "環球城站旁的官方飯店，商品頁標示門前設有機場巴士站",
  }),
  withKlookLocale(parkFrontHotelUsjKlook, LOCALE, {
    title: "The Park Front Hotel at Universal Studios Japan（USJ 官方飯店）",
    desc: "位於環球城、影城入口廣場正對面的官方飯店",
  }),
];

const dayOutPicks = [
  withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, {
    title: "京都與奈良一日遊：嵯峨野小火車、奈良公園與伏見稻荷",
    desc: "從大阪出發，走訪嵐山、嵯峨野觀光小火車、奈良公園與伏見稻荷的千本鳥居",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "京都精華巴士一日遊",
    desc: "由導遊帶領，一天內走訪清水寺、金閣寺、伏見稻荷與嵐山竹林",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "大阪周遊卡" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.88rem" }}>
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

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={noteStyle}>
      {children}
    </p>
  );
}

function PassCta() {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
      <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 220px" }}>
        在 Klook 查看大阪周遊卡 →
      </KlookLink>
    </div>
  );
}

export default function ZhTwOsakaAttractionsPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  const planHead = ["時間", "景點", "停留時間", "成人原價", "累計", "交通與注意事項"];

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
            1 日券 {PASS_1_DAY}、2 日券 {PASS_2_DAY}：可不限次數搭乘市區電車與巴士，並免費參觀 41 處景點。當天門票合計超過 ¥2,680 就划算——但日本環球影城與海遊館不包含在內。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價", "北區與南區一日試算"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText} style={{ marginTop: 0 }}>
              <strong>2026 年大阪周遊卡（Osaka Amazing Pass）1 日券 {PASS_1_DAY}、連續 2 天的 2 日券 {PASS_2_DAY}</strong>（官方網站，{CHECKED}查核；成人與兒童同價），可不限次數搭乘大阪地鐵、市區巴士與市內私鐵，並免費參觀 41 處景點。<strong>把地鐵算進去，三個 ¥1,000 以上的景點，或兩個 ¥2,000 的景點就回本</strong>——門票合計超過 ¥2,680，再加平日 ¥820 的地鐵一日券，例如大阪城（¥1,200）加通天閣（¥1,500）；光是原價最高的 5 個日常景點，原價就合計 ¥10,000。北區一日（梅田與大阪城）原價合計 ¥8,020，南區一日（天王寺與難波）¥6,620；日本環球影城與海遊館都不包含在內。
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
                <p className={styles.verdictStatValue}>日本環球影城與海遊館</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>票券形式</p>
                <p className={styles.verdictStatValue}>僅限電子票券</p>
              </div>
            </div>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["code-oap5offyearend"]} locale="zh-tw" />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                大阪周遊卡 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                海遊館門票 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): EsimCtaTop (Simbye first) moved here directly under the main CTA, before the first H2. */}
        <EsimCtaTop />

        <KlookTourPicks
          heading="周遊卡未涵蓋的項目：餐飲及日本環球影城周邊住宿"
          intro="周遊卡包含交通與景點門票，不包含餐點，前往日本環球影城當天的行程也不在適用範圍內。參加道頓堀美食導覽，就能在遊船碼頭附近享用一餐；住在環球城的飯店，另外安排的日本環球影城那天就能從影城門口出發。請前往商品頁面查詢出發當日的最新價格。"
          tours={topPicks}
        />
        {/* task-jtk-20261207-04: the USJ same-day guide, directly under the tour and USJ-hotel cards. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>USJ 那一天不在周遊卡範圍內：園區門口的官方飯店比較請見 <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={LINK}>USJ 飯店指南（英文）</Link>，難波、梅田等住宿區域請見 <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={LINK}>大阪住宿區域（英文）</Link>。從東京搭新幹線抵達的那天，周遊卡從新大阪起就能用，列車票價請見 <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={LINK}>東京到大阪新幹線</Link>攻略。</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>2026 年大阪周遊卡多少錢？</h2>
          <p className={styles.bodyText}>
            1 日券 {PASS_1_DAY}、連續 2 天的 2 日券 {PASS_2_DAY}，販售期間為 2026 年 3 月 25 日至 2027 年 3 月 31 日。不分年齡，票價皆相同，未提供兒童票。
          </p>
          <Table head={["種類", "價格", "有效期間", "注意事項"]} rows={priceRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。{CHECKED}依 <a href={INFO_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/info.html</a> 與官方票種說明頁面確認。2024 年度的周遊卡（2024 年 6 月 17 日至 2025 年 3 月 31 日販售）為 ¥3,300／¥5,500，可參考該官方頁面於 <a href={ARCHIVE_URL} target="_blank" rel="noopener noreferrer">2024 年 11 月 1 日的存檔版本</a>；仍寫 ¥2,500 的舊攻略資訊更舊。
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>划算嗎？</span>
          <h2 className={styles.sectionTitle}>2026 年大阪周遊卡划算嗎？</h2>
          <p className={styles.bodyText}>
            當日景點門票合計超過 ¥2,680（兩個主要收費景點），購買周遊卡就划算；只參觀一次 ¥1,200 的大阪城則不划算。票價於 2025 年度調整——1 日券從 ¥3,300 漲到 ¥3,500，2 日券則從 ¥5,500 降到 ¥5,000——2026 年度維持這兩個價格，因此，{PASS_1_DAY} 的周遊卡每日須比 2024 年多使用價值 ¥200 的景點才划算。
          </p>
        </section>

        {/* Break-even (R03, 13 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>回本</span>
          <h2 className={styles.sectionTitle}>要參觀幾個景點才回本？</h2>
          <p className={styles.bodyText}>
            <strong>在也搭地鐵的日子，三個 ¥1,000 以上的景點，或兩個 ¥2,000 的景點。</strong>與平日 ¥820 的地鐵一日券相比，門票合計超過 ¥2,680（週末 ¥2,880）時，{PASS_1_DAY} 的周遊卡就划算；整天步行不搭車的日子，光門票就須超過 {PASS_1_DAY}。
          </p>
          <p className={styles.bodyText}>
            下表計算不用周遊卡時每一天的花費：門票原價加上平日版大阪地鐵一日券（Enjoy Eco Card）（¥820）。合計超過 {PASS_1_DAY} 時，周遊卡就比較便宜。
          </p>
          <Table head={["當天行程", "門票原價", "門票合計", "不用周遊卡（+ ¥820）", `與 ${PASS_1_DAY} 相比`]} rows={breakEvenRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。門票為周遊卡官方設施清單上的成人原價（<a href={LIST_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/service_free.html</a>，{CHECKED}確認）；梅田藍天大廈、通天閣與 HEP FIVE 的金額於{VENUES_CHECKED}與各設施官方網站一致，HEP FIVE 的 ¥1,000 也於{HEP_RECHECKED}再次確認。Enjoy Eco Card 價格來自大阪地鐵，{METRO_CHECKED}。週末 Enjoy Eco Card 為 ¥620，表中各行程的價差均會縮小 ¥200。
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            有兩個細節會影響計算。梅田藍天大廈僅限 15:00 前免費入場，之後使用周遊卡可享 9 折優惠——所以請排在上午；開放時間請見<Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={LINK}>梅田藍天大廈門票攻略</Link>。另外，只去大阪城並不划算：天守閣、御座船與庭園合計 ¥3,300，要再加上地鐵才會超過周遊卡價格——各項票價請見<Link href="/zh-tw/guides/attractions/osaka-castle-tickets" style={LINK}>大阪城天守閣門票攻略</Link>。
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

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>免費景點</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡可以免費參觀哪些景點？</h2>
          <p className={styles.bodyText}>
            2026 年官方清單上的 41 處景點各可免費入場一次（{CHECKED}查核），另外大阪地鐵、市區巴士（部分路線除外）、New Tram（南港港城線），以及主要在大阪市內的阪急、阪神、京阪、近鐵與南海電車不限次數搭乘。原價最高的 5 個日常景點各 ¥2,000——以 {PASS_1_DAY} 的周遊卡換得原價 ¥10,000。下表依原價由高到低列出一般行程常安排的付費景點；JR、日本環球影城與海遊館不包含在內。
          </p>
          <Table head={["景點", "成人原價", "停留時間", "使用周遊卡", "區域與條件"]} rows={facilityRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。門票、開放時間與條件來自官方設施清單 <a href={LIST_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/service_free.html</a>；停留時間來自官方推薦路線 <a href={COURSE_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/modelcourse.html</a>（不在推薦路線上的景點標示為「—」）。聖瑪麗亞號日間觀光船現為 ¥2,000。適用設施清單會於年度內調整，請依預定造訪日期確認。
          </SourceNote>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            北區還是南區：用周遊卡玩一天可以省多少？
          </h3>
          <p className={styles.bodyText}>
            <strong>與 {PASS_1_DAY} 的周遊卡相比，北區一日價值 ¥8,020，南區一日 ¥6,620</strong>——門票原價加上平日 ¥820 的地鐵一日券。北區一日的遊船與展望台各 ¥2,000，所以多省 ¥1,400；南區一日適合住在天王寺或道頓堀一帶，但避開週一，當天天王寺動物園與上方浮世繪館休館。
          </p>
          <Table head={["一日試算", "景點與成人原價", "停留時間", "門票合計", "+ ¥820 地鐵一日券", `與 ${PASS_1_DAY} 相比`]} rows={modelRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。成人原價來自 <a href={LIST_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/service_free.html</a>；各景點停留時間來自<a href={COURSE_URL} target="_blank" rel="noopener noreferrer">官方推薦路線</a>；Enjoy Eco Card ¥820（平日）來自<a href={ECO_URL} target="_blank" rel="noopener noreferrer">大阪地鐵</a>（{METRO_CHECKED}）。梅田藍天大廈只有 15:00 前免費，Aqua-Liner 於 3 月 25 日至 4 月 10 日不適用周遊卡。
          </SourceNote>
          <PassCta />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>1 日行程</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡 1 日、2 日行程怎麼安排？</h2>
          <p className={styles.bodyText}>
            <strong>1 天：原價 ¥7,520，周遊卡 {PASS_1_DAY}；2 天：原價 ¥13,840，周遊卡 {PASS_2_DAY}。</strong>以下兩套行程皆參考官方網站的推薦路線，費用以各景點的成人原價加上平日地鐵一日券（Enjoy Eco Card）計算。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            大阪周遊卡 1 日行程：只花 {PASS_1_DAY}，即可享有原價共 ¥7,520 的景點門票與交通服務
          </h3>
          <p className={styles.bodyText}>
            9:30 梅田藍天大廈、午餐後大阪城、15:00 通天閣、17:00 道頓堀遊船，晚餐後搭 Ebisu Tower 摩天輪。五處中有四處可用周遊卡免費入場，原價合計 ¥6,700——加上一天的地鐵為 ¥7,520——周遊卡是 {PASS_1_DAY}。各景點的抵達時間與停留時間皆依照官方網站的推薦行程安排；順序配合周遊卡的限制安排，梅田藍天大廈只有 15:00 前免費。另外兩條較短、以相同方式計算、從關西機場抵達開始安排的 1 日路線，請見<Link href="/guides/attractions/osaka-1-day-itinerary" hrefLang="en">大阪一日遊行程（英文）</Link>。
          </p>
          <Table head={planHead} rows={planRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。時刻來自官方建議路線 <a href={COURSE_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/modelcourse.html</a>（「See, Ride, and Eat!! The Ultimate Osaka Route」），其中 Ebisu Tower 摩天輪列為折抵 ¥100 的優惠項目，不是免費入場；門票來自官方設施清單 <a href={LIST_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/service_free.html</a>；Enjoy Eco Card ¥820（平日）來自<a href={ECO_URL} target="_blank" rel="noopener noreferrer">大阪地鐵</a>。碼頭位置與指定時段換票方式請見<Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={LINK}>道頓堀遊船攻略</Link>。
          </SourceNote>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            大阪周遊卡 2 日行程：用 {PASS_2_DAY} 走完原價 ¥13,840 的景點與交通
          </h3>
          <p className={styles.bodyText}>
            第 1 天就是上面的路線；第 2 天前往大阪灣區。每處景點在兩天內僅可免費入場一次，所以第 2 天安排不同的景點：上午長居植物園，午餐後聖瑪麗亞號與天保山大摩天輪，15:20 咲洲 Cosmo Tower，天黑後梅田的 HEP FIVE 摩天輪——門票 ¥5,500，加上地鐵為 ¥6,320。請避開週一，長居植物園與 Cosmo Tower 當天皆不開放。
          </p>
          <Table head={planHead} rows={planDay2Rows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。第 2 天的時刻來自官方「Osaka City View Enjoyment Route」（<a href={COURSE_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/modelcourse.html</a>），以 HEP FIVE 摩天輪取代該路線的うめきた溫泉（屬於優惠項目，不是免費入場）；門票、開放時間與休館日來自 <a href={LIST_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/service_free.html</a>。聖瑪麗亞號 1 月 12 日至 2 月 5 日停航。
          </SourceNote>
          <PassCta />
        </section>

        <KlookTripPrep
          label="同一天"
          heading="除了周遊卡，還需要預訂什麼？"
          intro="周遊卡包含市內電車與約 40 處景點門票。以下是周遊卡未涵蓋、須另外預訂的項目：美食導覽、京都與奈良一日遊、難波的飯店，以及機場列車。"
          items={tripPrepItems}
        />

        <BookingEsimCard lead="一整天都要出示周遊卡的 QR Code？抵達日本前先準備好行動數據。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡 2 日券划算嗎？</h2>
          <p className={styles.bodyText}>
            只有兩天都有收費景點時才划算：第二天的收費門票超過 ¥680 時，2 日券就比 1 日券加 ¥820 的 Enjoy Eco Card 便宜。有效期間是首次使用當天與隔天（以日曆日計算）——不是 48 小時——而且每處景點在兩天內合計免費一次，所以第二天要安排不同的景點（上面的 2 日路線原價 ¥13,840，2 日券為 {PASS_2_DAY}）。
          </p>
          <Table head={["", "大阪周遊卡 1 日券", "大阪周遊卡 2 日券"]} rows={passVsRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。<a href={INFO_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/info.html</a> 與<a href={VERSION_URL} target="_blank" rel="noopener noreferrer">1 日券／2 日券說明頁面</a>。
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>與地鐵一日券比較</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡與大阪地鐵一日券：哪一種比較便宜？</h2>
          <p className={styles.bodyText}>
            只搭車的話，選大阪地鐵一日券（Enjoy Eco Card）：平日 ¥820（週末 ¥620），搭乘票價 ¥240 的地鐵達 4 次就划算。當天門票合計平日超過 ¥2,680（週末超過 ¥2,880）時，{PASS_1_DAY} 的大阪周遊卡比較便宜，而且也包含市內的私鐵。只搭一到三次的話，用 ICOCA 按區間付費即可。如果只需要不限次數搭地鐵，<Link href="/zh-tw/guides/transport/osaka-metro-pass" style={LINK}>大阪地鐵一日券攻略</Link>完整比較 Enjoy Eco Card、Yoh-okoshi 30h Pass 與 ICOCA。
          </p>
          <SourceNote>
            最後查核：{CHECKED_ISO}。大阪周遊卡的資料來自 <a href={INFO_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com</a>；Enjoy Eco Card 來自<a href={ECO_URL} target="_blank" rel="noopener noreferrer">大阪地鐵</a>（{METRO_CHECKED}）；¥240 的車資來自大阪地鐵，{FARE_CHECKED}。完整比較請見<Link href="/zh-tw/guides/transport/osaka-metro-pass" style={LINK}>大阪地鐵一日券與 Enjoy Eco Card 攻略</Link>。
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>機場周遊卡</span>
          <h2 className={styles.sectionTitle}>搭飛機抵達，該買哪一種大阪周遊卡？</h2>
          <p className={styles.bodyText}>
            <strong>伊丹機場（ITM）周遊卡，¥3,800／¥5,400：</strong>一般周遊卡再加上從大阪機場到萬博紀念公園站的大阪單軌電車與北大阪急行，並將萬博紀念公園納入適用景點（Expo&apos;70 Commemorative Park）。適合搭國內線抵達伊丹機場的旅客；不能在關西機場使用。
          </p>
          <p className={styles.bodyText}>
            <strong>關西機場（KIX）28 小時周遊卡，¥5,300：</strong>2026 年 10 月 1 日起販售，自首次使用起 28 小時內有效，另含一趟從關西機場站到難波的南海電鐵——不含回程。Rapi:t 等對號座特急仍須另購車票。適合下午抵達、隔天在市內完整觀光一天的行程；深夜抵達的話，28 小時的有效期限會在您充分利用周遊卡之前屆滿。機場列車的比較請見<Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit" style={LINK}>HARUKA 與南海 Rapi:t 比較攻略</Link>。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            周遊卡不包含 JR。搭 JR 去京都、奈良或姬路一日遊，以及從機場搭 HARUKA，可搭配 JR 西日本的區域周遊券<Link href="/zh-tw/guides/attractions/kansai-area-pass" style={LINK}>JR 關西地區鐵路周遊券</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購買前須知</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡 1 日券幾點失效？</h2>
          <p className={styles.bodyText}>
            <strong>隔天凌晨 2:59：官方網站將周遊卡的一天定為 3:00 至 2:59。</strong>在午夜到 2:59 之間開始使用的周遊卡會在 3:00 失效，所以請在觀光當天 3:00 以後按下「開始使用」——不要在深夜回程途中啟用。購買前須知的其他規定整理於下表。
          </p>
          <Table head={["購買前須知", "官方規定（2026 年度版）"]} rows={beforeBuyRows} />
          <SourceNote>
            最後查核：{CHECKED_ISO}。依 <a href={INFO_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/info.html</a> 與 <a href={VERSION_URL} target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com/en/howto_about_1day.html</a> 整理。
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            太晚啟用周遊卡也不划算。御座船 16:30 結束，西之丸庭園 11 月至 2 月 16:30 閉園（3 月起 17:00），梅田藍天大廈只有 15:00 前免費，所以中午才開始使用的周遊卡，會錯過能充分發揮周遊卡價值的景點。晚上還能去的——從太左衛門橋碼頭出發的<Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={LINK}>道頓堀遊船</Link>到 21:00、通天閣到 21:45、HEP FIVE 摩天輪到 22:45——請留到最後。時間來自官方設施清單與各設施，{CHECKED}。<Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={LINK}>大阪兩天行程（英文）</Link>依這個順序安排景點。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購買步驟</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡在哪裡買？</h2>
          <p className={styles.bodyText}>
            只能以信用卡線上購買：官方的 SURUTTO QRtto 或 Klook。官方常見問題（{CHECKED}查核）說明無法在售票處購買，而且周遊卡是手機上的電子票券，請在使用日之前購買，於使用當天早上開始使用。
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
          <SourceNote>購買與使用規定來自官方網站與常見問題，{CHECKED}確認。Klook 的價格依日期而不同，請於商品頁面查詢預定使用日期的價格。</SourceNote>
          <PassCta />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周遊卡不包含</span>
          <h2 className={styles.sectionTitle}>哪些景點不包含在內？</h2>
          <p className={styles.bodyText}>
            日本環球影城與大阪海遊館是周遊卡沒有的兩大景點——請另外購票，並各自安排一天。影城入園的 Studio Pass 之外，可縮短排隊時間的快速通關券 4、快速通關券 7 也須另行購買，請看<Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={LINK}>環球影城快速通關</Link>。海遊館依造訪日期販售不同票價的入場券；隔壁的天保山大摩天輪，以及往返海遊館與日本環球影城的 Captain Line 渡輪，則包含在周遊卡內。
          </p>
          <p className={styles.bodyText}>
            清單上有些設施休館或只在特定季節開放。{CHECKED}的官方清單顯示：大阪生活今昔館（大阪市立住まいのミュージアム）2026 年 9 月 1 日至 2027 年 1 月 5 日休館，國立國際美術館 2026 年 11 月 4 日至 2027 年 3 月 31 日不適用，OSAKA WHEEL（僅限伊丹機場周遊卡）因維修暫停營運，尚未公布恢復營運日期，大川櫻花遊船只在 3 月 24 日至 4 月 12 日航行。特別展、對號座特急列車、機場利木津巴士，以及適用範圍外的交通，都須另外付費。
          </p>
          <p className={styles.bodyText}>
            主題樂園請見<Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={LINK}>環球影城快速通關怎麼買：快通4・快通7 種類與價錢</Link>；水族館請見<Link href="/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={LINK}>大阪海遊館門票攻略</Link>。<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={LINK}>大阪景點總整理（英文）</Link>將行程分為使用周遊卡觀光的日子，以及前往日本環球影城或海遊館的日子，<Link href="/zh-tw/guides/attractions" style={LINK}>日本景點門票攻略</Link>則整理其他城市。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="大阪周遊卡常見問題" />

        <KlookTourPicks
          heading="以大阪為住宿地點的一日遊"
          intro="大阪是關西住宿最便宜的地方，適合作為京都與奈良一日遊的出發地。請前往商品頁面查詢出發當日的最新價格。"
          tours={dayOutPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/osaka-3-day-itinerary", title: "大阪三天行程（2026）：逐日安排與要預訂的項目（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪兩天行程（2026）：逐日安排與要預訂的項目（英文）" },
            { href: "/zh-tw/guides/attractions/dotonbori-river-cruise", title: "道頓堀遊船 2026：¥2,000、約20分鐘、班次時刻" },
            { href: "/zh-tw/guides/attractions/osaka-castle-tickets", title: "大阪城天守閣門票 2026：票價、開放時間與御座船" },
            { href: "/zh-tw/guides/attractions/umeda-sky-building-tickets", title: "梅田藍天大廈空中庭園門票 2026：¥2,000・營業時間" },
            { href: "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海遊館門票：成人 ¥2,700–3,500、兒童 ¥1,400 起" },
            { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", title: "環球影城快速通關 2026：種類、價錢、購買方式" },
            { href: "/zh-tw/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs 南海 Rapi:t 比較 2026：關西機場到京都、難波票價與時間" },
            { href: "/zh-tw/guides/transport/osaka-metro-pass", title: "大阪地鐵一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪景點總整理（2026）：哪些景點適合使用周遊卡？（英文）" },
            { href: "/guides/attractions/nara-day-trip", title: "奈良一日遊（2026）：從大阪或京都出發，東大寺門票（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地鐵、IC 卡與周遊券（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>正在規劃使用大阪周遊卡的一日遊？</h2>
            <p className={styles.ctaBannerDesc}>
              大阪周遊卡包含市內電車與約 40 處景點門票。海遊館不包含在內，請另外購買門票。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看大阪周遊卡 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看海遊館門票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
