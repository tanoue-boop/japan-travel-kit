import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  kansaiAirportLimousineBus,
  klookEsim,
  luggageDeliveryCards,
  nankaiRapitUrl,
  osakaAirportArrivalPrep,
  osakaAirportStayAreas,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { AT_NIGHT, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../../../../lib/inbound-partners";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Traditional Chinese edition of /guides/transport/osaka-airport-transfer, as of 2026-12-08 (task
// jtk-20261207-TR02). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every fare, time, date and source is the English page's (westjr.co.jp, nankai.co.jp,
// kansai-airport.or.jp, kate.co.jp, okkbus.co.jp, greentomato-j.com as carried); nothing added and
// no first-hand claims.
// Title term: 關西機場到大阪市區 — as Taiwan / Hong Kong results write this trip
// (livejapan.com/zh-tw "關空 KIX 到大阪市區", trvlogue.com/zh-Hant "關西機場到大阪市區交通2026",
// bring-you.info/zh-tw, fun-japan.jp/tw 13443), with 南海 Rapi:t, HARUKA and 利木津巴士 as those
// pages name the services.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 2026-12-11 (task jtk-20261211-R01): the same airport x destination table, Uber / taxi / Klook
// door-to-door table, question headings and FAQ as the English page; Nankai's ¥970 ordinary fare
// (kensaku.nankai.co.jp), Kansai Airport's taxi table and Uber's route-page average as read there.
// 2026-12-22 (task jtk-20261222-R05): mirrors the English rebuild — every-mode transfer table
// (MK flat rate, Airport Taxi fixed fare, shuttles, ride apps), the group-size break-even table, the
// late-arrival rows for Airport Taxi / MK / ride apps. Uber's route-page average is no longer quoted.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/osaka-airport-transfer";
const TITLE = "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士";
const H1 = "關西機場到大阪市區交通 2026：難波、梅田、伊丹機場怎麼去";
const DESC =
  "關西機場到大阪市區：難波搭 Rapi:t 34 分鐘 ¥1,410，梅田搭 JR ¥1,210 或 HARUKA ¥1,900，巴士 ¥1,400，伊丹 ¥650。";

const CHECKED = dateLabel("2026-11-23", LOCALE);
const TAXI_CHECKED = dateLabel("2026-12-11", LOCALE);
const OLD_CHECKED = dateLabel("2026-11-06", LOCALE);
/** Every mode table, the break-even table and the late-arrival table were re-read on this date. */
const R05_CHECKED = "2026-12-22";
const MK_URL = "https://www.mk-group.co.jp/osaka/airport/";

const OFFICIAL_SOURCES = [
  { name: "JR 西日本 HARUKA 單程票", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "南海 Rapi:t 數位車票", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "關西機場 鐵路交通", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "關西空港交通 巴士票價", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "大阪空港交通 伊丹機場巴士", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "關西空港交通 USJ 巴士", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "Green Tomato 關西機場共乘接駁", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
  { name: "南海 車資查詢", url: "https://kensaku.nankai.co.jp/pc/U1" },
  { name: "關西機場 計程車車資", url: "https://www.kansai-airport.or.jp/en/access/from-airport/taxi" },
];

const SHARED_URL = klookFor("https://www.klook.com/en-US/activity/136895-shared-transfer-kansai-airport-to-osaka/", LOCALE);
const PRIVATE_URL = klookFor("https://www.klook.com/en-US/activity/15418-private-kansai-international-airport-transfers-osaka/", LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const UMEDA_HOTELS_URL = klookFor(osakaAirportStayAreas[2].url, LOCALE);
const LIMO_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265375&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18203-kansai-airport-one-way-transfer-osaka%2F",
  LOCALE,
);
const LIMO_NEXT_URL = klookFor(kansaiAirportLimousineBus.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

/** 表 1：機場 × 目的地。最快方式、車程、票價、最便宜方式、深夜抵達。第一列是結論。 */
const answerRows = [
  { route: "結論", fastest: "難波：Rapi:t；梅田、新大阪、京都：HARUKA；USJ：巴士；從伊丹機場：巴士", time: "34–75 分鐘", fare: "¥1,410–¥2,700", cheapest: "難波：南海機場急行 ¥970；梅田：JR 快速 ¥1,210；伊丹機場：巴士 ¥650", late: "午夜後只有往大阪站的巴士（0:15）；其他請搭事先預訂的車或計程車" },
  { route: "關西機場 → 難波／心齋橋", fastest: "南海 Rapi:t", time: "最快 34 分鐘", fare: "¥1,410（數位車票）", cheapest: "南海機場急行，¥970，約 43 分鐘", late: "往 OCAT 末班 21:25；深夜巴士停駛；計程車約 ¥23,320" },
  { route: "關西機場 → 梅田／大阪站", fastest: "JR HARUKA", time: "約 45–50 分鐘", fare: "¥1,900（HARUKA 單程票）", cheapest: "JR 關西機場快速，¥1,210，約 65–70 分鐘", late: "可以：巴士 23:45（¥1,800）與 0:15（¥2,700，僅限無現金）" },
  { route: "關西機場 → 新大阪", fastest: "JR HARUKA", time: "約 50 分鐘", fare: "¥1,900（HARUKA 單程票）", cheapest: "JR HARUKA，¥1,900", late: "HARUKA 末班約 22:16；計程車約 ¥25,480" },
  { route: "關西機場 → 日本環球影城", fastest: "利木津巴士", time: "約 1 小時 10 分鐘", fare: "¥1,800", cheapest: "利木津巴士，¥1,800", late: "第 1 航廈末班 17:10；計程車約 ¥21,970" },
  { route: "關西機場 → 京都", fastest: "JR HARUKA", time: "約 75 分鐘", fare: "¥2,700（HARUKA 單程票）", cheapest: "JR HARUKA，¥2,700（巴士 ¥2,800）", late: "HARUKA 末班約 22:16，巴士末班 23:20" },
  { route: "伊丹機場 → 梅田", fastest: "利木津巴士", time: "約 25–30 分鐘", fare: "¥650", cheapest: "利木津巴士，¥650", late: "只有國內線；請將末班巴士與航班時間對照" },
  { route: "伊丹機場 → 難波", fastest: "利木津巴士", time: "約 30 分鐘", fare: "¥650", cheapest: "利木津巴士，¥650", late: "只有國內線；請將末班巴士與航班時間對照" },
  { route: "關西機場 → 伊丹機場", fastest: "直達利木津巴士", time: "約 70–75 分鐘", fare: "¥2,200", cheapest: "直達利木津巴士，¥2,200", late: "第 1 航廈末班 19:10；計程車約 ¥28,630" },
];

/**
 * 表 2（R05，2026-12-22）：所有接送方式 × 目的地（關西機場 → 難波／梅田／京都、伊丹 → 梅田），
 * 加上行李與深夜抵達欄。第一列是結論。不寫 Klook 價格；叫車 App 的車資沒有營運公司公布，也不寫數字。
 */
const transferRows = [
  { mode: "結論", namba: "列車 ¥970–¥1,410", umeda: "列車 ¥1,210–¥1,900", kyoto: "HARUKA ¥2,700", itami: "巴士 ¥650", bags: "大型行李箱或 3 人以上：依車輛計價的接送", late: "0:15 以後：事先預訂的車或計程車" },
  { mode: "列車（南海／JR）", namba: "機場急行 ¥970，43 分鐘 · Rapi:t ¥1,410，34 分鐘", umeda: "JR 快速 ¥1,210，65–70 分鐘 · HARUKA ¥1,900，47 分鐘", kyoto: "HARUKA ¥2,700，75 分鐘", itami: "單軌電車 ¥200 + 阪急", bags: "自行攜帶；Rapi:t 與 HARUKA 設有行李架", late: "HARUKA 末班約 22:16" },
  { mode: "利木津巴士", namba: "往 OCAT ¥1,400，50 分鐘", umeda: "¥1,800，60 分鐘", kyoto: "¥2,800，85–90 分鐘", itami: "¥650，25–30 分鐘", bags: "放在行李艙，不需預約", late: "大阪站 23:45 與 0:15（¥2,700，僅限無現金）；京都 23:20" },
  { mode: "共乘接駁", namba: "Green Tomato 每人 ¥8,800", umeda: "Green Tomato 每人 ¥8,800", kyoto: "Yasaka 每人 ¥4,300", itami: "—", bags: "Green Tomato：每人 2 件行李", late: "Green Tomato 僅限 5:00–20:30 抵達；Yasaka 須在 2 天前 12:00 前預約" },
  { mode: "定額計程車（MK）", namba: "中央區 ¥15,400、浪速區 ¥14,800", umeda: "北區 ¥16,400", kyoto: "¥23,800 起（八條口）", itami: "北區 ¥5,700", bags: "每車計價；Alphard（5 人座）+¥2,000、HiAce（9 人座）+¥8,000", late: "須預約，24 小時專線；過路費與機場停車費另計" },
  { mode: "定額專車（Airport Taxi）", namba: "¥22,790（大阪市內各區）", umeda: "¥22,790", kyoto: "¥32,860（市中心各區）", itami: "¥22,790（大阪市內）", bags: "Alphard：最多 5 人、1–4 件行李箱；無兒童座椅", late: "全年 24 小時；22:00–5:59 加收 ¥3,500；含過路費" },
  { mode: "跳表計程車", namba: "含過路費約 ¥23,320，50 分鐘", umeda: "約 ¥24,400，50 分鐘", kyoto: "約 ¥43,150，100 分鐘", itami: "—", bags: "視車輛後車廂大小", late: "計程車乘車處整夜營運；22:00–5:00 加收 20%" },
  { mode: "專車接送（Klook）", namba: "請在 Klook 查看價格", umeda: "請在 Klook 查看價格", kyoto: "請在 Klook 查看價格", itami: "請在 Klook 查看價格", bags: "預訂時選擇車型", late: "提供 24 小時接送服務" },
  { mode: "Uber、DiDi、GO（App）", namba: "車資顯示於 App", umeda: "車資顯示於 App", kyoto: "車資顯示於 App", itami: "—", bags: "視派來的車輛而定", late: "第 1、第 2 航廈設有叫車 App 上車處" },
];

/**
 * 表 3（R05）：關西機場 → 難波（中央區），依人數計算的全團費用。MK = 定額 ¥15,400 + 過路費 ¥2,260
 * （關西機場到大阪市中心的概算）+ 關西機場停車費 ¥1,000；5 人 = Alphard（+¥2,000）。Airport Taxi 的
 * Alphard 可坐 5 人且含過路費。關西機場未註明跳表計程車的乘車人數，因此 5 人欄空白。
 */
const groupRows = [
  { mode: "結論", p1: "列車", p2: "列車", p3: "列車", p4: "列車（搭車每人多 ¥3,255）", p5: "列車（搭車每人多 ¥2,722）" },
  { mode: "南海機場急行（每人 ¥970）", p1: "¥970", p2: "¥1,940", p3: "¥2,910", p4: "¥3,880", p5: "¥4,850" },
  { mode: "Rapi:t（每人 ¥1,410）", p1: "¥1,410", p2: "¥2,820", p3: "¥4,230", p4: "¥5,640", p5: "¥7,050" },
  { mode: "MK 定額計程車（含過路費與停車費）", p1: "¥18,660", p2: "¥18,660", p3: "¥18,660", p4: "¥18,660", p5: "¥20,660" },
  { mode: "— MK 每人", p1: "¥18,660", p2: "¥9,330", p3: "¥6,220", p4: "¥4,665", p5: "¥4,132" },
  { mode: "Airport Taxi（定額，含過路費）", p1: "¥22,790", p2: "¥22,790", p3: "¥22,790", p4: "¥22,790", p5: "¥22,790" },
  { mode: "跳表計程車（概算）", p1: "¥23,320", p2: "¥23,320", p3: "¥23,320", p4: "¥23,320", p5: "—" },
];

const kixOptions = [
  { option: "南海 Rapi:t 往難波", time: "34–38 分鐘", price: "數位車票 ¥1,410", bestFor: "難波、道頓堀" },
  { option: "南海機場急行往難波", time: "約 43 分鐘", price: "一般車資 ¥970", bestFor: "不買指定席車票去難波" },
  { option: "JR HARUKA 往天王寺", time: "約 30 分鐘", price: "優惠價 ¥1,600", bestFor: "天王寺、阿倍野" },
  { option: "JR HARUKA 往大阪站", time: "約 45–50 分鐘", price: "優惠價 ¥1,900", bestFor: "梅田" },
  { option: "JR 關西機場快速往大阪站", time: "約 65–70 分鐘", price: "¥1,210", bestFor: "省錢去梅田、ICOCA" },
  { option: "JR HARUKA 往新大阪", time: "約 50 分鐘", price: "優惠價 ¥1,900", bestFor: "轉乘新幹線" },
  { option: "利木津巴士往難波（OCAT）", time: "約 50 分鐘", price: "¥1,400", bestFor: "行李重、難波" },
  { option: "利木津巴士往大阪站", time: "約 60 分鐘", price: "¥1,800", bestFor: "行李重、梅田" },
  { option: "利木津巴士往上本町", time: "約 55 分鐘", price: "¥1,800", bestFor: "上本町、心齋橋" },
  { option: "專車接送（Klook）", time: "直達飯店門口", price: "依車輛計價，請見 Klook", bestFor: "家庭、團體" },
  { option: "跳表計程車往大阪市北區", time: "約 50 分鐘", price: "含過路費約 ¥24,400", bestFor: "團體、直達飯店門口" },
];

const fareRows = [
  { route: "關西機場 → 難波", service: "南海機場急行，普通車票或 ICOCA", adult: "¥970", child: "—", source: "南海車資查詢，2026-12-11" },
  { route: "關西機場 → 難波", service: "Rapi:t 數位車票，一般席", adult: "¥1,410", child: "¥710", source: "南海" },
  { route: "關西機場 → 難波", service: "Rapi:t 數位車票，超級座席（Super Seat）", adult: "¥1,590", child: "¥910", source: "南海" },
  { route: "關西機場 → 大阪站", service: "JR 關西機場快速，普通車票或 ICOCA", adult: "¥1,210", child: "—", source: "關西機場" },
  { route: "關西機場 → 天王寺", service: "HARUKA 單程票", adult: "¥1,600", child: "¥800", source: "JR 西日本" },
  { route: "關西機場 → 大阪、新大阪", service: "HARUKA 單程票", adult: "¥1,900", child: "¥950", source: "JR 西日本" },
  { route: "關西機場 → 京都", service: "HARUKA 單程票", adult: "¥2,700", child: "¥1,350", source: "JR 西日本" },
];

const itamiBusRows = [
  { item: "單程票價", value: "成人 ¥2,200，兒童 ¥1,100" },
  { item: "來回票", value: "成人 ¥4,000，14 天內有效" },
  { item: "車程", value: "伊丹機場到第 1 航廈約 1 小時 10 分鐘至 1 小時 15 分鐘" },
  { item: "關西機場第 1 航廈發車", value: "每天 8 班：7:30、8:50、10:00、11:00、12:00、14:50、17:50、19:10" },
  { item: "大阪（伊丹）機場發車", value: "每天 9 班：7:00、8:10、10:40、11:40、12:40、14:40、15:40、17:40、20:20" },
  { item: "預約", value: "不接受預約，先到先上車" },
  { item: "伊丹機場乘車處", value: "從 5 號乘車處發車" },
];

const itmOptions = [
  { option: "利木津巴士往梅田", time: "約 25–30 分鐘", price: "¥650", bestFor: "梅田飯店、大阪站" },
  { option: "利木津巴士往難波", time: "約 30 分鐘", price: "¥650", bestFor: "難波、道頓堀（10 號乘車處）" },
  { option: "利木津巴士往新大阪", time: "約 25 分鐘", price: "¥510", bestFor: "轉乘新幹線" },
  { option: "單軌電車到螢池，再轉阪急", time: "單軌電車約 3 分鐘", price: "單軌電車 ¥200，阪急車資另計", bestFor: "全程搭鐵路到梅田" },
];

const kyotoRows = [
  { option: "JR HARUKA", time: "約 75 分鐘", price: "優惠單程 ¥2,700", note: "直達京都站" },
  { option: "利木津巴士", time: "約 1 小時 25 分鐘至 1 小時 30 分鐘", price: "¥2,800", note: "到京都站八條口" },
];

const lateRows = [
  { option: "JR HARUKA", last: "約 22:16 從關西機場發車", note: "約 23:03 抵達大阪站。" },
  { option: "利木津巴士往難波（OCAT）", last: "約 21:25，第 1 航廈", note: "¥1,400。" },
  { option: "利木津巴士往京都", last: "約 23:20，第 1 航廈", note: "¥2,800。" },
  { option: "利木津巴士往大阪站", last: "23:45，第 1 航廈", note: "¥1,800，以一般票價搭乘的末班車。" },
  { option: "深夜巴士往大阪站", last: "0:15，第 1 航廈", note: "約 1:13 抵達大阪站。成人 ¥2,700、兒童 ¥1,350（11 月 23 日確認）。僅限無現金支付，客滿時不會加開班次。" },
  { option: "專車接送（Klook）", last: "任何時段，須事先預訂", note: "Klook 將關西機場專車接送提供 24 小時接送服務。依車輛計價，須在出發前預訂。" },
  { option: "定額專車（Airport Taxi）", last: "全年 24 小時，須事先預訂", note: "到大阪市內各區 ¥22,790，含過路費，22:00 至 5:59 加收 ¥3,500。1:00–4:00 的預約只能在 2 天前 18:00 前免費取消。" },
  { option: "定額計程車（MK）", last: "須事先預約", note: "到中央區（難波）¥15,400、北區（梅田）¥16,400，過路費與關西機場停車費 ¥1,000 另計；預約專線 24 小時受理。" },
  { option: "深夜巴士往南海難波", last: "停駛", note: "關西空港交通將此路線列為停駛。" },
  { option: "計程車", last: "整夜", note: "依關西機場的車資頁面，22:00 至 5:00 加收 20%，到難波約 ¥27,530（車資 ¥21,060 + 20%，加上過路費 ¥2,260）。" },
  { option: "Uber、DiDi、GO", last: "視附近車輛而定", note: "關西機場在第 1 與第 2 航廈設有叫車 App 上車處；車資顯示於 App。" },
];

const harukaVsRapitRows = [
  { feature: "營運公司", haruka: "JR 西日本", rapit: "南海（私鐵）" },
  { feature: "單程票價", haruka: "大阪或新大阪 ¥1,900，京都 ¥2,700（優惠價）", rapit: "¥1,410（數位車票）" },
  { feature: "車程", haruka: "天王寺 30 分鐘、大阪 45–50 分鐘、新大阪 50 分鐘、京都 75 分鐘", rapit: "到難波最快 34 分鐘" },
  { feature: "JR Pass 可否搭乘", haruka: "可以", rapit: "不可以" },
  { feature: "JR 關西地區鐵路周遊券", haruka: "可搭自由席", rapit: "不可以" },
  { feature: "直達車站", haruka: "天王寺、大阪、新大阪、京都", rapit: "難波" },
  { feature: "優惠車票", haruka: "HARUKA 單程票", rapit: "Rapi:t 數位車票" },
];

const destinationRows = [
  { dest: "難波（道頓堀、心齋橋）", pick: "南海 Rapi:t", note: "最快 34 分鐘直達，不用轉車。" },
  { dest: "梅田／大阪站", pick: "HARUKA", note: "約 45 分鐘直達。利木津巴士約 60 分鐘。" },
  { dest: "天王寺", pick: "HARUKA", note: "搭 JR HARUKA 約 30 分鐘直達。" },
  { dest: "新大阪", pick: "HARUKA", note: "約 50 分鐘直達，方便轉乘新幹線。" },
  { dest: "上本町", pick: "利木津巴士", note: "不用轉車，約 55 分鐘，¥1,800。" },
  { dest: "京都", pick: "HARUKA", note: "約 75 分鐘直達，不用轉車（優惠單程 ¥2,700，或使用 JR Pass）。" },
];

const harukaPoints = [
  {
    title: "JR Pass 可以搭乘",
    desc: "HARUKA 由 JR 西日本營運，可使用日本鐵路周遊券（JR Pass）搭乘。持周遊券的旅客可在關西機場站的 JR 售票櫃檯劃位，JR 西日本公布的營業時間為上午 5:30 至晚上 11:00。",
  },
  {
    title: "直達大阪、京都與新大阪",
    desc: "HARUKA 從關西機場直達天王寺（約 30 分鐘）、大阪站（約 45–50 分鐘）、新大阪（約 50 分鐘）與京都（約 75 分鐘）。如果您要繼續前往京都，或在新大阪轉乘新幹線，搭乘 HARUKA 的這段路程皆無須轉車。",
  },
  {
    title: "外國旅客專用的優惠單程票",
    desc: "JR 西日本的 HARUKA 單程票，適用於持外國護照、以「短期滯在」身分入境日本的旅客。JR 西日本表示此票無法在日本境內購買，請在出發前備妥。ICOCA 卡須另外在車站售票機購買。",
  },
  {
    title: "白天每 30 至 40 分鐘一班",
    desc: "依關西機場的資料，上午 9 點至晚上 8 點每 30 至 40 分鐘一班，其他時段每小時一班。首班車平日約上午 6:31、週末與假日約上午 6:40 發車，末班車約晚上 10:16 發車。",
  },
];

const rapiTPoints = [
  {
    title: "到難波最快的列車",
    desc: "南海公布關西機場到難波最快 34 分鐘。難波是前往道頓堀與心齋橋的車站，難波與梅田並列為大阪兩大交通樞紐。",
  },
  {
    title: "JR Pass 不能搭乘",
    desc: "Rapi:t 行駛於南海私鐵，不屬於 JR，因此無法使用 JR Pass。南海販售結合車資與特急券的 Rapi:t 數位車票，僅限所選的一個日期使用；若未使用，可在發車前 5 分鐘為止於 App 內退票。",
  },
  {
    title: "兩種座位等級，車程相同",
    desc: "搭乘 Rapi:t 除了車資，還需要特急券：成人一般席 ¥700、超級座席（Super Seat）¥910；在車上購買加收 ¥300，透過南海的免紙本車票服務購買則便宜 ¥150。兩種座位在同一班列車上，選擇超級座席可享有更寬敞的座位空間，但車程並不會縮短。",
  },
];

const tips = [
  {
    title: "關西機場位於人工島上，請多預留時間",
    desc: "關西國際機場建在大阪外海的填海人工島上，所有道路與鐵路都經過同一座聯絡橋。回程搭機時請多預留時間。",
  },
  {
    title: "確認您抵達的航廈",
    desc: "利木津巴士先停第 2 航廈，約 15 分鐘後再停第 1 航廈。本指南的時刻是第 1 航廈的發車時間，若從第 2 航廈搭車，請留意較早的發車時間。",
  },
  {
    title: "在車站購買 ICOCA",
    desc: "ICOCA 是關西地區的 IC 交通卡。JR 西日本表示可在關西機場站的售票機購買，且無法使用信用卡購買，請準備一些現金。",
  },
  {
    title: "持 JR Pass 請搭 HARUKA",
    desc: "如果您持有 JR Pass，要前往大阪、京都或新大阪，可以直接搭 HARUKA。Rapi:t 車票對持周遊券的旅客來說是額外費用，抵達後請到車站的 JR 售票櫃檯劃位。",
  },
  {
    title: "伊丹機場離市區比關西機場近得多",
    desc: "伊丹機場（ITM）只有國內線，位於大阪市中心北側。利木津巴士到梅田約 25 至 30 分鐘，從國內線航班轉往市區的時間很短。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "關西機場到大阪市區最好的交通方式是什麼？",
    a: "大多數飯店搭列車最好：往難波搭南海 Rapi:t，使用 Rapi:t 數位車票最快 34 分鐘，¥1,410；往大阪站（梅田）或新大阪搭 JR HARUKA，使用 HARUKA 單程票約 45 至 50 分鐘，¥1,900。利木津巴士到難波（OCAT）¥1,400，到大阪站與日本環球影城 ¥1,800，行李放在行李艙。",
  },
  {
    q: "關西機場到難波最便宜的方式是什麼？",
    a: "南海機場急行：一般車資 ¥970，約 43 分鐘，不需指定席車票，可用 ICOCA 搭乘。Rapi:t 使用數位車票 ¥1,410，貴 ¥440、快約 9 分鐘；利木津巴士往 OCAT 約 50 分鐘，¥1,400。",
  },
  {
    q: "大阪機場專車接送多少錢？",
    a: "依車輛計價，不是依人數：從關西機場搭 MK 定額計程車到中央區（難波）¥15,400、到北區（梅田）¥16,400，過路費與停車費 ¥1,000 另計，到難波合計約 ¥18,660；Airport Taxi 的定額車資到大阪市內各區 ¥22,790，含過路費；跳表計程車約 ¥23,320。4 人同行時 MK 每人約 ¥4,665，Rapi:t 則是 ¥1,410，所以搭車換來的是直達飯店門口的舒適，而不是省錢。",
  },
  {
    q: "深夜抵達關西機場怎麼辦？",
    a: "HARUKA 末班車約 22:16 發車（約 23:03 抵達大阪站）。列車結束後，往大阪站的利木津巴士有 23:45（¥1,800），以及僅限無現金支付的深夜巴士 0:15（¥2,700，約 1:13 抵達）；往京都的末班巴士為 23:20。之後只能搭出發前預訂的車（Airport Taxi 在 22:00 至 5:59 加收 ¥3,500）或計程車，計程車 22:00 至 5:00 加收 20%。Green Tomato 等共乘接駁只接受 20:30 前抵達的航班。",
  },
  {
    q: "關西機場到伊丹機場怎麼去？",
    a: "搭直達利木津巴士：約 1 小時 10 至 15 分鐘，成人 ¥2,200，關西機場第 1 航廈每天 8 班（末班 19:10），不接受預約。計程車含過路費約 ¥28,630。從伊丹機場到市區，往梅田或難波的巴士約 30 分鐘，¥650。",
  },
];

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  withKlookLocale(osakaAirportArrivalPrep[0], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "巴士乘車處、月台轉乘和飯店地圖都要靠手機，在出發前安裝好，通過海關時就能上網。",
  }),
  {
    label: "機場領取的 Wi-Fi 分享器",
    why: "多人同行或手機較舊時，可以取代 eSIM。在機場櫃檯領取與歸還，航班太早或太晚時要注意櫃檯營業時間。",
    ctaLabel: "查看 Wi-Fi 分享器租借 →",
    url: klookFor(ninjaWifi.affiliateUrl, LOCALE),
  },
  withKlookLocale(osakaAirportArrivalPrep[1], LOCALE, {
    label: "大阪周遊卡",
    ctaLabel: "查看大阪周遊卡 →",
    why: "抵達市區後使用：大阪地鐵、市營巴士與 40 多處設施的入場。不包含兩條機場鐵路，也不包含日本環球影城。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[2], LOCALE, {
    label: "JR 關西地區鐵路周遊券",
    ctaLabel: "查看 JR 關西地區鐵路周遊券 →",
    why: "如果您也要搭 JR 去京都、奈良或姬路，值得比較價格，因為 JR 西日本的這張周遊券可搭 HARUKA 的自由席。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[3], LOCALE, {
    label: "梅田飯店",
    ctaLabel: "在 Klook 查看梅田飯店 →",
    why: "HARUKA 停靠大阪站，梅田的飯店從關西機場一班車就能到，伊丹機場的利木津巴士也停靠同一區。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[4], LOCALE, {
    label: "難波飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "Rapi:t 的終點站在難波，住難波的話長途飛行後不必再轉車。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[5], LOCALE, {
    label: "日本環球影城周邊飯店（環球城）",
    ctaLabel: "在 Klook 查看環球城飯店 →",
    why: "適合以日本環球影城為主要目的地的旅客。從環球城站（Universal City）步行到園區入口約 5 分鐘。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[6], LOCALE, {
    label: "大阪美食導覽",
    ctaLabel: "查看大阪美食導覽 →",
    why: "第一晚可以離開道頓堀主街，不用自己規劃路線。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[7], LOCALE, {
    label: "京都、奈良一日遊",
    ctaLabel: "查看一日遊 →",
    why: "從大阪出發的導覽一日遊，一次預訂清水寺、伏見稻荷大社與奈良公園。",
  }),
  withKlookLocale(luggageDeliveryCards.osakaAirportTransfer, LOCALE, {
    label: "行李配送到關西機場",
    ctaLabel: "查看行李配送 →",
    why: "回國那天使用：在大阪或京都的飯店交寄行李，到關西機場領取，最後一天早上就不必拖著行李搭列車。請在商品頁面確認您的飯店是否在服務範圍內，以及行李寄送的截止時間。",
  }),
];

const stayAreas = [
  withKlookLocale(osakaAirportStayAreas[0], LOCALE, {
    area: "難波",
    why: "南海 Rapi:t 從關西機場約 40 分鐘直達，不用轉車。",
  }),
  withKlookLocale(osakaAirportStayAreas[1], LOCALE, {
    area: "天王寺",
    why: "JR HARUKA 在市區的第一個停靠站，距關西機場 30 分鐘，可使用 JR Pass 搭乘。",
  }),
  withKlookLocale(osakaAirportStayAreas[2], LOCALE, {
    area: "梅田／大阪站",
    why: "可搭 HARUKA（經天王寺或新大阪）或從兩座機場搭利木津巴士抵達；如果要轉乘新幹線，這裡是更好的住宿地點。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "關西機場到大阪市區" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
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
            {rows.map((cells, i) => (
              <tr key={i} style={boldFirst && i === 0 ? { fontWeight: 700 } : undefined}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

function Points({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((point, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{point.title}</p>
            <p className={styles.stepDesc}>{point.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ZhTwOsakaAirportTransferPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            從關西機場（KIX）與伊丹機場到難波、梅田、新大阪、USJ 與京都最快的交通方式整理在一張表裡，再並列比較專車接送、定額計程車、共乘接駁與叫車 App，附 1 至 5 人的費用。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "機場 × 目的地對照表", "專車、計程車、列車比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>從關西機場到難波，最便宜的是南海機場急行，¥970、約 43 分鐘；最快的是 Rapi:t，最快 34 分鐘、¥1,410</strong>；到梅田搭 JR HARUKA ¥1,900、約 47 分鐘，從伊丹機場搭巴士到梅田 ¥650。<strong>事先預訂的車是依車輛計價</strong>：MK 定額計程車到難波含過路費與機場停車費約 ¥18,660，Airport Taxi 的定額車資到大阪市內各區 ¥22,790。<strong>所以即使 4 人同行（每人約 ¥4,665，Rapi:t 為 ¥1,410），搭列車仍然比較便宜；3 人以上帶大型行李箱、有小孩同行或 22:00 以後抵達時，再預訂車輛。</strong>
        </p>
        <p className={styles.bodyText}>
          深夜抵達時，HARUKA 末班車約 22:16，往大阪站的末班巴士為 0:15（僅限無現金支付）；之後只能搭事先預訂的車，或加收 20% 的計程車。南海、JR 西日本、關西機場、關西空港交通、MK 與 Airport Taxi 的票價於 {dateLabel(R05_CHECKED, LOCALE)} 再次確認；伊丹機場巴士於 {CHECKED} 確認。
        </p>

        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock simbye />

        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>機場 × 目的地</span>
          <h2 className={styles.sectionTitle}>關西機場到大阪市區最好的交通方式是什麼？</h2>
          <p className={styles.bodyText}>
            去難波搭 Rapi:t，去梅田、新大阪或京都搭 HARUKA；前往 USJ 或帶大型行李箱則搭利木津巴士；多人同行帶行李或午夜後抵達，則搭事先預訂的車。請在下表找到抵達機場與飯店區域，第一列是結論，最後一欄是深夜抵達時還能搭的交通工具。
          </p>
          <SimpleTable
            head={["機場 → 區域", "最快", "車程", "成人票價", "最便宜", "深夜抵達"]}
            rows={answerRows.map((r) => [r.route, r.fastest, r.time, r.fare, r.cheapest, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-11（Rapi:t、南海一般車資、HARUKA、關西機場利木津巴士與關西機場計程車車資表；JR 快速與伊丹機場巴士為 2026-11-23）。均為成人單程票價；HARUKA 票價為 JR 西日本的 HARUKA 單程票，適用於持外國護照、以「短期滯在」身分入境的旅客，無法在日本境內購買。巴士時刻為第 1 航廈發車時間，塞車時車程會拉長。計程車車資為關西機場公布的含過路費概算。資料來源：{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                {ext(s.url, s.name)}
                {i < OFFICIAL_SOURCES.length - 1 ? "、" : "。"}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 關西機場共乘接送（往大阪）→
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 關西機場專車（任何時段）→
            </KlookLink>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook HARUKA 車票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook Rapi:t 車票 →
            </KlookLink>
            <KlookLink href={ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              一落地就能用的日本 eSIM →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            抵達前應該先預訂什麼？
          </h3>
          <p className={styles.bodyText}>
            出發前要準備的是指定席車票與行動數據兩件事：HARUKA 單程票不在日本境內販售，而出發前安裝好的 eSIM 在巴士乘車處就能使用（各家線路與天數價格見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>）。多人同行或深夜抵達可以考慮專車。如果還沒訂飯店，請先依列車來選：{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿地點（英文）</Link>比較了難波（Rapi:t）與梅田、新大阪（HARUKA）。大阪之後要去東京的話，從新大阪搭的{" "}
            <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪新幹線</Link>
            票價（大阪到東京同票價）請先確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 難波飯店 →
            </KlookLink>
            <KlookLink href={UMEDA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 梅田飯店 →
            </KlookLink>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>預訂機場交通與抵達後的住宿</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>關西機場 → 大阪／京都</span>
              <span className={styles.sameDayTitle}>{"JR HARUKA 機場特急"}</span>
              <span className={styles.sameDayWhy}>從關西機場到天王寺、新大阪與京都。住梅田、新大阪或以京都為住宿地點時，請搭這班列車。</span>
              <span className={styles.sameDayCta}>查看 HARUKA 車票 →</span>
            </KlookLink>
            <KlookLink href={RAPIT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>關西機場 → 難波</span>
              <span className={styles.sameDayTitle}>{"南海 Rapi:t 車票"}</span>
              <span className={styles.sameDayWhy}>從關西機場一班車到難波。住難波或心齋橋的飯店時，請搭這班列車。</span>
              <span className={styles.sameDayCta}>查看 Rapi:t 車票 →</span>
            </KlookLink>
            <KlookLink href={LIMO_NEXT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>關西機場 → 飯店附近站牌</span>
              <span className={styles.sameDayTitle}>{"關西機場利木津巴士（單程）"}</span>
              <span className={styles.sameDayWhy}>坐巴士座位前往大阪站、難波、京都與日本環球影城，不必帶著行李轉乘列車。</span>
              <span className={styles.sameDayCta}>查看利木津巴士 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.namba, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>大阪住宿</span>
              <span className={styles.sameDayTitle}>{`${HOTEL_AREAS.namba.name["zh-tw"]}的飯店`}</span>
              <span className={styles.sameDayWhy}>{HOTEL_AREAS.namba.feature["zh-tw"]}</span>
              <span className={styles.sameDayCta}>在 Klook 查看飯店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上連結前往 Klook，Klook 支付的佣金不會增加您的費用。價格與可預訂名額以 Klook 為準，請在商品頁面選擇您的旅遊日期確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>最便宜</span>
          <h2 className={styles.sectionTitle}>關西機場到難波最便宜的方式是什麼？</h2>
          <p className={styles.bodyText}>
            最便宜的是南海機場急行：一般車資 ¥970、約 43 分鐘，不需指定席車票，可用 ICOCA 搭乘。Rapi:t 使用數位車票 ¥1,410，貴 ¥440，但提供對號座，車程約快 9 分鐘；利木津巴士往 OCAT 約 50 分鐘、¥1,400。往梅田最便宜的是 JR 關西機場快速，¥1,210、約 65 至 70 分鐘；持 JR Pass 搭 HARUKA 不需額外付費。最後確認：2026-12-11，{" "}
            {ext(OFFICIAL_SOURCES[7].url, "南海車資查詢")}（關西機場–難波，42.8 公里）、{ext(OFFICIAL_SOURCES[2].url, "關西機場 鐵路交通")}。
          </p>
          <p className={styles.bodyText}>
            JR 快速停靠站多，列車從日根野及天王寺站起會變得較為擁擠，帶大型行李箱時搭 HARUKA 或巴士比較輕鬆。抵達市區後，{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>大阪交通攻略（英文）</Link>介紹了地鐵與一日券。
          </p>
        </section>

        <section className={styles.comparisonSection} id="door-to-door">
          <span className={styles.sectionLabel}>專車、共乘接駁、計程車、列車</span>
          <h2 className={styles.sectionTitle}>大阪機場專車接送多少錢？</h2>
          <p className={styles.bodyText}>
            專車依車輛計價：從關西機場搭 MK 定額計程車到中央區（難波）¥15,400、到北區（梅田）¥16,400，過路費另計；Airport Taxi 的定額車資到大阪市內各區 ¥22,790，含過路費。共乘接駁依人數計價（到大阪的飯店 ¥8,800、到京都 ¥4,300），列車或巴士每人 ¥650 至 ¥2,800。
          </p>
          <SimpleTable
            head={["交通方式", "關西機場 → 難波", "關西機場 → 梅田", "關西機場 → 京都", "伊丹 → 梅田", "行李", "深夜抵達"]}
            rows={transferRows.map((r) => [r.mode, r.namba, r.umeda, r.kyoto, r.itami, r.bags, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最後確認：{R05_CHECKED}。{ext(OFFICIAL_SOURCES[8].url, "關西機場計程車頁面")}（含過路費的跳表概算、22:00–5:00 加收 20%、MK 到京都的價格範例、Yasaka 共乘接駁與叫車 App 上車處）、{" "}
            {ext(MK_URL, "MK 機場定額車資表")}（每車單程，過路費另計，關西機場接機加收停車費 ¥1,000、伊丹 ¥300）、{" "}
            {ext(airportTaxiSources.rates, "Airport Taxi 車資表")}（每車計價，含過路費）、{" "}
            {ext(OFFICIAL_SOURCES[6].url, "Green Tomato")}、{ext(OFFICIAL_SOURCES[3].url, "關西空港交通")}、{ext(OFFICIAL_SOURCES[1].url, "南海")}與{ext(OFFICIAL_SOURCES[0].url, "JR 西日本")}。Klook 價格依日期與車型而不同，叫車 App 的車資由 App 決定，因此本頁都不列出。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-transfer-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 預訂關西機場專車 →
            </KlookLink>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 關西機場共乘接送 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi：關西機場到大阪每車 ¥22,790 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Airport Taxi 的 Alphard 最多可坐 5 人、放 1–4 件行李箱；司機在機場免費等候 30 分鐘，前一天日本時間 18:00 前可免費取消，22:00–5:59 加收 {AT_NIGHT}。沒有兒童座椅，帶幼兒的家庭請洽詢 Klook 商品頁面或 MK。（含聯盟連結。）
          </p>
          <p className={styles.bodyText}>
            住在樂園附近嗎？{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>USJ 飯店攻略（英文）</Link>介紹了從關西機場直達環球城的巴士。
          </p>
        </section>

        <section className={styles.comparisonSection} id="taxi-worth-it">
          <span className={styles.sectionLabel}>依人數</span>
          <h2 className={styles.sectionTitle}>關西機場搭計程車到難波划算嗎？</h2>
          <p className={styles.bodyText}>
            單看價格並不划算：不論幾個人，搭列車都比較便宜。4 人同行時，MK 定額計程車到難波每人約 ¥4,665（含過路費與停車費共 ¥18,660），Rapi:t 則是 ¥1,410，搭車每人約多 ¥3,255；帶大型行李箱、有小孩同行、飯店離車站遠，或 22:00 以後抵達（計程車乘車處的計程車加收 20%）時，多付這筆錢才值得。
          </p>
          <SimpleTable
            head={["關西機場 → 難波，全團費用", "1 人", "2 人", "3 人", "4 人", "5 人"]}
            rows={groupRows.map((r) => [r.mode, r.p1, r.p2, r.p3, r.p4, r.p5])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最後確認：{R05_CHECKED}。成人票價。MK = 到中央區定額 ¥15,400 + 過路費 ¥2,260（關西機場到大阪市中心的概算）+ 關西機場停車費 ¥1,000；5 人 = MK 的 Alphard（+¥2,000）。跳表計程車 = 關西機場公布的含過路費白天概算。資料來源：{ext(MK_URL, "MK")}、{ext(airportTaxiSources.rates, "Airport Taxi")}、{ext(OFFICIAL_SOURCES[8].url, "關西機場")}、{ext(OFFICIAL_SOURCES[7].url, "南海車資查詢")}、{ext(OFFICIAL_SOURCES[1].url, "南海 Rapi:t")}。
          </p>
          <p className={styles.bodyText}>
            往京都的差距會縮小：4 張 HARUKA 單程票 ¥10,800，Yasaka 共乘接駁 4 個座位 ¥17,200，MK 到京都站（八條口）定額 ¥23,800 起，加上過路費 ¥4,360 與停車費 ¥1,000，每人約 ¥7,290。伊丹機場是唯一搭車費用接近巴士的機場：MK 到北區（梅田）¥5,700，另加過路費與停車費 ¥300，巴士則是每人 ¥650。也可以把行李箱另外寄送，請看{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-group-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              全家搭乘的關西機場專車（Klook）→
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook Rapi:t 車票 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>關西機場到難波</p>
                <p className={styles.verdictStatValue}>Rapi:t（最快 34 分鐘）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>關西機場到大阪站</p>
                <p className={styles.verdictStatValue}>HARUKA（約 45 分鐘）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>伊丹機場到梅田</p>
                <p className={styles.verdictStatValue}>利木津巴士（¥650）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>關西機場到伊丹機場</p>
                <p className={styles.verdictStatValue}>直達巴士（¥2,200）</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>關西國際機場（KIX）</span>
          <h2 className={styles.sectionTitle}>關西機場到大阪有哪些交通方式？</h2>
          <p className={styles.bodyText}>
            住難波搭南海 Rapi:t，住梅田、天王寺或新大阪搭 JR HARUKA。行李重時適合利木津巴士，計程車可以直達飯店門口但費用高。搭 HARUKA 抵達大阪站的當晚，可以步行 7 分鐘到梅田看夜景，<Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田藍天大廈空中庭園門票與夜景時段</Link>（成人 ¥2,000，最後入場 22:00）請先確認。
          </p>
          <SimpleTable
            head={["交通方式", "車程", "成人票價", "適合"]}
            rows={kixOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            最後確認：2026-11-23（南海、JR 西日本、關西機場與關西空港交通的成人單程數據；關西機場的計程車車資表為 {TAXI_CHECKED}）。HARUKA 優惠價為符合資格的外國旅客專用的 JR 西日本 HARUKA 單程票。塞車時車程可能拉長。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依目的地</span>
          <h2 className={styles.sectionTitle}>依飯店所在區域，該搭哪一班機場列車？</h2>
          <p className={styles.bodyText}>
            請選擇停靠飯店所在車站的列車，因為帶著行李轉車比多花幾分鐘車程更累。還沒訂飯店嗎？{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿地點（英文）</Link>依各區域停靠的機場列車比較了住宿區域。
          </p>
          <SimpleTable
            head={["目的地", "首選", "原因"]}
            rows={destinationRows.map((r) => [r.dest, r.pick, r.note])}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook HARUKA 車票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook Rapi:t 車票 →
            </KlookLink>
            <KlookLink href={LIMO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook 利木津巴士 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="抵達前"
          heading="抵達大阪前應該預訂什麼？"
          intro="機場交通決定好之後，以下也值得先準備好。下方的住宿地點攻略依路線與機場比較了飯店區域。"
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          還在選住宿地點嗎？請看{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿地點（英文）</Link>，再用{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>大阪 2 天行程（英文）</Link>或{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪、京都 3 天行程（英文）</Link>安排每天的行程；從關西機場進出、回程順遊神戶的 5 天行程，請看{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>關西 5 天行程（英文）</Link>。
        </p>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>關西機場到難波的列車票價是多少？</h2>
          <p className={styles.bodyText}>
            關西機場到難波的 Rapi:t，使用南海的 Rapi:t 數位車票成人 ¥1,410（兒童 ¥710），含車資與一般席；超級座席為 ¥1,590。往大阪站，JR 關西機場快速 ¥1,210，HARUKA 使用 HARUKA 單程票 ¥1,900。
          </p>
          <SimpleTable
            head={["路線", "車票", "成人", "兒童", "資料來源"]}
            rows={fareRows.map((r) => [r.route, r.service, r.adult, r.child, r.source.includes("2026-") ? r.source : `${r.source}，${CHECKED}`])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本的頁面註明，2026 年 11 月 1 日起販售的車票價格已調整。不使用數位車票時，Rapi:t 的費用是一般車資加上成人特急券 ¥700，南海機場急行則只需一般車資（依 2026-12-11 南海車資查詢為 ¥970），因此用紙本車票搭 Rapi:t 為 ¥1,670。HARUKA 的一般票價當天無法從 JR 西日本確認，因此未列入本表。最後確認：2026-12-11，{" "}
            {ext(OFFICIAL_SOURCES[1].url, "南海")}、{ext(OFFICIAL_SOURCES[0].url, "JR 西日本")}、{ext(OFFICIAL_SOURCES[2].url, "關西機場")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook Rapi:t 車票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>直接比較</span>
          <h2 className={styles.sectionTitle}>HARUKA 與 Rapi:t：該搭哪一班？</h2>
          <p className={styles.bodyText}>
            去難波搭 Rapi:t，本表其他目的地搭 HARUKA。兩者在市區沒有共同停靠站，所以請依飯店位置而不是票價來選。完整比較請看{" "}
            <Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA 與南海 Rapi:t 比較</Link>。
          </p>
          <SimpleTable
            head={["", "JR HARUKA", "南海 Rapi:t"]}
            rows={harukaVsRapitRows.map((r) => [r.feature, r.haruka, r.rapit])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本與南海的成人單程票價，{CHECKED}確認。HARUKA 車程為關西機場的資料。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>HARUKA 優惠</span>
          <h2 className={styles.sectionTitle}>HARUKA 優惠票是否划算？</h2>
          <p className={styles.bodyText}>
            如果您符合資格、又要搭 HARUKA，就划算。JR 西日本的 HARUKA 單程票到大阪或新大阪 ¥1,900、到京都 ¥2,700，含普通車廂的指定席或自由席，不必另購特急券（{CHECKED}確認）。
          </p>
          <p className={styles.bodyText}>
            有三項限制。您需要外國護照與「短期滯在」身分。JR 西日本表示此票無法在日本境內購買，所以無法在抵達機場後才購買。此外，不可中途下車出站，出站後車票即失效。如果當天還會搭其他 JR 列車，也請比較{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>的價格（1 日券 ¥2,700、3 日券 ¥5,500），這張周遊券可搭 HARUKA 的自由席，並可劃位 2 次。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook HARUKA 車票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>關西機場到京都</span>
          <h2 className={styles.sectionTitle}>關西機場可以直達京都嗎？</h2>
          <p className={styles.bodyText}>
            可以。JR HARUKA 直達京都站約 75 分鐘，利木津巴士直達約 1 小時 25 至 30 分鐘。
          </p>
          <SimpleTable
            head={["交通方式", "車程", "成人票價", "抵達地點"]}
            rows={kyotoRows.map((r) => [r.option, r.time, r.price, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本、關西機場與關西空港交通，{CHECKED}確認。只有往機場方向的巴士需要預約。首班與末班時刻、送到京都飯店的共乘接駁，以及深夜抵達時的方法，請看{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={linkStyle}>關西機場到京都（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            要去京都嗎？JR 西日本的 1 日券{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>與往京都的 HARUKA 單程票同樣是 ¥2,700，當天其他 JR 列車也都可以搭。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>兩座機場之間</span>
          <h2 className={styles.sectionTitle}>關西機場到伊丹機場怎麼去？</h2>
          <p className={styles.bodyText}>
            搭直達利木津巴士：從第 1 航廈約 1 小時 10 至 15 分鐘，成人 ¥2,200（末班 19:10，{dateLabel(R05_CHECKED, LOCALE)}再次確認）。班次不多，第 1 航廈每天只有 8 班，請先確認時刻與您的航班是否銜接；兩座機場之間搭跳表計程車含過路費約 ¥28,630（關西機場計程車頁面）。
          </p>
          <SimpleTable
            head={["關西機場往伊丹機場巴士", `${CHECKED}確認`]}
            rows={itamiBusRows.map((r) => [r.item, r.value])}
          />
          <p className={styles.bodyText} style={note}>
            關西空港交通時刻表。部分班次由阪急觀光巴士營運。第 1 航廈在 12:00 至 14:50 之間沒有班次，安排行程時請留意這段無車時段。出發前請在營運公司的時刻表確認時間。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>伊丹機場（ITM）</span>
          <h2 className={styles.sectionTitle}>伊丹機場到大阪怎麼去？</h2>
          <p className={styles.bodyText}>
            搭利木津巴士：到梅田約 25 至 30 分鐘 ¥650，到難波約 30 分鐘 ¥650，到新大阪約 25 分鐘 ¥510。
          </p>
          <SimpleTable
            head={["交通方式", "車程", "成人票價", "適合"]}
            rows={itmOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            最後確認：梅田與難波巴士為 2026-11-23，於{ext(OFFICIAL_SOURCES[4].url, "大阪空港交通")}確認；新大阪巴士與大阪單軌電車的數據於 {OLD_CHECKED} 確認。伊丹機場只有國內線，大多數國際旅客會抵達關西機場。往梅田的巴士從 9 號乘車處、往難波的巴士從 10 號乘車處發車。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>IC 卡</span>
          <h2 className={styles.sectionTitle}>從機場出發可以用 ICOCA 嗎？</h2>
          <p className={styles.bodyText}>
            可以。ICOCA 可支付 JR 關西機場快速與從機場出發的南海列車車資，JR 西日本表示可在日本各地的鐵路與巴士使用。不過 HARUKA 與 Rapi:t 除了車資，仍需另購指定席車票。
          </p>
          <p className={styles.bodyText}>
            JR 西日本在關西機場站的 JR 售票櫃檯販售外國旅客專用設計的 ICOCA，¥2,000（含 ¥500 押金）；須持外國護照與「短期滯在」身分，每人限購一張。最後確認：2026-11-23，{" "}
            {ext("https://www.westjr.co.jp/global/en/howto/icoca/", "JR 西日本 ICOCA 頁面")}。儲值方式與其他可用地點請看{" "}
            <Link href="/zh-tw/guides/transport/ic-cards-japan" style={linkStyle}>日本 IC 卡攻略</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>深夜抵達</span>
          <h2 className={styles.sectionTitle} id="late-night">深夜抵達關西機場怎麼辦？</h2>
          <p className={styles.bodyText}>
            HARUKA 末班車約 22:16 從關西機場發車（約 23:03 抵達大阪站）。之後往大阪站的巴士有 23:45，以及 0:15 從第 1 航廈發車、僅限無現金支付的深夜巴士（約 1:13 抵達大阪站）。0:15 以後，請搭出發前預訂的車（Airport Taxi ¥22,790，夜間加收 {AT_NIGHT}，或 MK 定額計程車），或從計程車乘車處搭加收 20% 的計程車；Green Tomato 等共乘接駁只接受 20:30 前抵達的航班。
          </p>
          <SimpleTable
            head={["交通方式", "末班發車", "備註"]}
            rows={lateRows.map((r) => [r.option, r.last, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            最後確認：{R05_CHECKED}，往大阪站與 OCAT 的巴士於{ext("https://www.kate.co.jp/en/timetable/detail/UM", "關西空港交通")}確認，計程車夜間加成與叫車 App 上車處於{ext(OFFICIAL_SOURCES[8].url, "關西機場計程車頁面")}確認，以及{ext(MK_URL, "MK")}與{ext(airportTaxiSources.home, "Airport Taxi")}；HARUKA 時刻 {CHECKED}。南海的末班車未能從營運公司頁面確認，請在南海的時刻查詢確認您的日期。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-late-night">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 預訂深夜關西機場專車 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi：定額車資，全年 24 小時 →
            </a>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>HARUKA 特急</span>
          <h2 className={styles.sectionTitle}>搭 HARUKA 前要知道什麼？</h2>
          <Points items={harukaPoints} />
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 購買 HARUKA 車票 →
            </KlookLink>
            <KlookLink href={JR_PASS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 購買 JR Pass（可搭 HARUKA）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>南海 Rapi:t</span>
          <h2 className={styles.sectionTitle}>搭 Rapi:t 前要知道什麼？</h2>
          <Points items={rapiTPoints} />
          <KlookLink
            href={RAPIT_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            在 Klook 購買南海 Rapi:t 車票 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>機場利木津巴士</span>
          <h2 className={styles.sectionTitle}>從關西機場該搭利木津巴士嗎？</h2>
          <p className={styles.bodyText}>
            行李重或飯店附近有站牌時就搭。機場利木津巴士在關西機場與伊丹機場都有營運，有直達大阪站、難波（OCAT）、上本町與京都的路線。從機場往市區的班次不接受預約，座位先到先坐。
          </p>
          <p className={styles.bodyText}>
            也可以不帶行李移動：在大阪或京都的飯店於航班前把行李寄到關西機場，再到第 1 航廈出境樓層領取。截止時間、大和運輸的費用與櫃檯位置，請看{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            回程時若有免稅購物，請多預留時間：2026 年 11 月 1 日起{" "}
            <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={linkStyle}>日本免稅改為退稅制（英文）</Link>，託運行李前須在關西機場出境大廳的終端機接受海關確認，商品須放在手提行李中。
          </p>
          <KlookLink
            href={LIMO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            在 Klook 購買關西機場利木津巴士車票 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>小提醒</span>
          <h2 className={styles.sectionTitle}>抵達關西機場前要知道什麼？</h2>
          <Points items={tips} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            搭列車前需要在機場買 SIM 卡嗎？關西機場第 1 航廈 1 樓設有 SIM 卡自動販賣機，其中兩台 24 小時開放，SIM 卡櫃檯營業時間為 06:00–23:00；{" "}
            <Link href="/zh-tw/guides/esim/japan-airport-sim-cards" style={linkStyle}>機場 SIM 卡攻略</Link>依航廈列出所有櫃檯與販賣機（2026 年 11 月 20 日確認）。該買哪種方案、KDDI 的 povo 大阪 eSIM，以及關西機場與伊丹機場的免費 Wi-Fi，請看{" "}
            <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={linkStyle}>大阪 eSIM 攻略（英文）</Link>。
            開原門號漫遊還是買 eSIM 比較划算，7 天費用比較表在{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>esim 日本推薦</Link>。
          </p>
        </section>

        <BookingEsimCard lead="要在關西機場降落嗎？出發前先準備好行動數據。" />

        <KlookStayAreas
          heading="住哪裡往返機場最方便？"
          intro="關西機場的交通依飯店位置清楚分開：Rapi:t 與 HARUKA 分別前往大阪市區的不同區域，通常選停靠飯店附近的那一班即可。如果還沒訂房，從以下區域中挑選，抵達與回程的交通就一起決定了。"
          areas={stayAreas}
          mapPlace="namba"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿地點 2026：難波、梅田、新大阪比較（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR 關西地區鐵路周遊券：價格與適用範圍" },
            { href: "/zh-tw/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs 南海 Rapi:t 比較 2026：關西機場到京都、難波票價與時間" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪 2 天行程（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪、京都 3 天行程（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-airport-transfer", title: "成田機場到東京：成田與羽田機場交通比較" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：是否划算" },
            { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>要搭鐵路遊遍日本嗎？</h2>
            <p className={styles.ctaBannerDesc}>
              JR Pass 可搭關西機場出發的 HARUKA，以及大阪、京都與東京之間所有的新幹線。確認它對您的行程是否划算。
            </p>
            <Link href="/zh-tw/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              閱讀 JR Pass 攻略→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
