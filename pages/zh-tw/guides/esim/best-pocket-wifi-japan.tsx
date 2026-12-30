import Head from "next/head";
import Link from "next/link";
import StarRating from "../../../../components/StarRating";
import KlookLink from "../../../../components/KlookLink";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../../styles/SIMCardCard.module.css";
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
import { cheapestUnlimited, formatUsd, latestCheckedAt } from "../../../../lib/esim-prices";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi, pocketWifis, specsCheckedAt } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_REL, jwPocketWifiUrl } from "../../../../lib/japan-wireless";
import JapanWirelessPick from "../../../../components/JapanWirelessPick";

/**
 * Traditional Chinese edition of /guides/esim/best-pocket-wifi-japan (task jtk-20261208-TR02).
 * Mirrors the English page as committed on 8 Dec 2026, section by section, with the same tables,
 * five FAQ and the same Klook / Sakura Mobile / official-site buttons in the same order. Every yen
 * figure, counter, floor and hour is the English page's (official sites read 2026-12-07, Klook
 * listings 2026-10-19, airport listings 2026-11-06); the Simbye figure comes from
 * data/esim-prices.json exactly as on the English page.
 *
 * Title: "日本 WiFi 分享器" — the word Taiwanese guides use for the rental router (LIVE JAPAN
 * zh-tw a0006067, Klook zh-HK "日本 4G WiFi分享器", tokyocheapo zh_hk, travelclassroom.net), with
 * "WiFi 機" (saily.com/zh-tw) in the hero subtitle and meta description. Hong Kong guides say
 * "WiFi 蛋" (moneyhero.com.hk); it is not used, as 分享器 is the Taiwanese word. Checked 9 Dec 2026.
 */

const ROUTE = "/zh-tw/guides/esim/best-pocket-wifi-japan";
const LOCALE = "zh-tw" as const;
const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const AIRPORT_URL = klookFor(AIRPORT.affiliateUrl, LOCALE);
const HOTEL_URL = klookFor(HOTEL.affiliateUrl, LOCALE);
const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未確認";
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;
const SPECS_CHECKED = dateLabel(specsCheckedAt, LOCALE);
const BATTERY = (h: string) => `${parseInt(h, 10)} 小時`;

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_REL = "sponsored noopener noreferrer nofollow";

const OFFICIAL_CHECKED = "2026-12-07";
const OFFICIAL_CHECKED_LABEL = dateLabel(OFFICIAL_CHECKED, LOCALE);
const SAKURA_PICKUP_SRC = "https://www.sakuramobile.jp/travel/pickup-return/";
const JW_PICKUP_SRC = "https://www.japan-wireless.com/en/how-to-rent";
const SAKURA_SRC = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_FUP_SRC =
  "https://support.sakuramobile.jp/hc/en-us/articles/29139634752921--Travel-Pocket-WiFi-I-am-confused-about-unlimited-data-What-does-unlimited-data-service-mean";
const JW_RATES_SRC = "https://www.japan-wireless.com/en/pocket-wifi";
const NINJA_CHECKED = "2026-12-07";
const NINJA_PLAN_SRC = "https://ninjawifi.com/en/plan";
const NINJA_HOME_SRC = "https://ninjawifi.com/en";
const NINJA_PICKUP_SRC = "https://ninjawifi.com/en/receive/airport.html";

const SAKURA_PRICES: { days: number; yen: number; regular: number }[] = [
  { days: 5, yen: 7018, regular: 7500 },
  { days: 7, yen: 8558, regular: 9900 },
  { days: 14, yen: 11616, regular: 18300 },
];
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const perDay = (p: { days: number; yen: number }) => yen(Math.round(p.yen / p.days));
const SAKURA_5 = yen(SAKURA_PRICES[0].yen);
const SAKURA_7 = yen(SAKURA_PRICES[1].yen);
const SAKURA_14 = yen(SAKURA_PRICES[2].yen);
const SAKURA_DAY_LOW = perDay(SAKURA_PRICES[2]);
const NINJA_DAY = yen(1980);
// A46 (9 Dec 2026): pocket WiFi page headline re-read; totals unchanged.
const JW_FROM = "US$4.62";
const JW_PRICES: { days: number; yen: number }[] = [
  { days: 5, yen: 8068 },
  { days: 7, yen: 9960 },
  { days: 14, yen: 13623 },
];
const JW_7 = yen(JW_PRICES[1].yen);
const JW_14 = yen(JW_PRICES[2].yen);
const NINJA_7 = yen(1980 * 7);
// C02 (30 Dec 2026): long-term figures re-read on the official sites. Sakura Mobile pricing3.1.js
// unlimitedDay{14,30,90}Col4Row1 (tax incl. ¥11,616 / ¥18,579 / ¥29,689); Japan Wireless
// /api/booking-info: short-term 30 days ¥22,016 incl. ¥500 delivery, ¥19,865 with JTK10 (10% off the
// rental, delivery not discounted); Long Term product 22, 3 months ¥19,800 (JTK10 does not apply).
const LONG_CHECKED_LABEL = dateLabel("2026-12-30", LOCALE);
const SAKURA_30 = yen(18579);
const SAKURA_90 = yen(29689);
const JW_30 = yen(22016);
const JW_30_COUPON = yen(19865);
const JW_LONG_3M = yen(19800);
const JW_LONG_MONTH = yen(19800 / 3);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const extLink = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;

const WIFI_COPY: Record<string, { name: string; badge: string; collect: string; returnBy: string; pros: string[]; cons: string[]; cta: string }> = {
  "ninja-wifi": {
    name: AIRPORT.name,
    badge: "預訂最多",
    collect: "機場櫃檯",
    returnBy: "機場櫃檯",
    pros: [
      "行動數據吃到飽",
      "日本所有國際機場都能取機、還機",
      "附行動電源",
      `Klook 評價 ${AIRPORT.reviews} 則、${AIRPORT.rating}/5 分，已預訂 ${AIRPORT.bookings}`,
    ],
    cons: ["最多連 5 台，不是 10 台", "清晨或深夜的航班要配合櫃檯營業時間", "多一台要隨身攜帶、充電的機器"],
    cta: "在 Klook 預訂 Ninja WiFi",
  },
  "hotel-delivery": {
    name: "飯店配送分享器",
    badge: "可連裝置最多",
    collect: "配送到飯店",
    returnBy: "裝入已付郵資的回郵信封，投入日本任一郵筒",
    pros: [
      "最多可連 10 台",
      "行動數據吃到飽",
      "在飯店領取，抵達時不必在櫃檯排隊",
      "用已付郵資的回郵信封歸還，不必去櫃檯",
    ],
    cons: [
      "飯店配送只限東京、大阪、名古屋、福岡、北海道",
      "從抵達機場到入住飯店之間沒有行動數據",
      `Klook 評價 ${HOTEL.reviews} 則，少於機場取機方案的 ${AIRPORT.reviews} 則`,
    ],
    cta: "在 Klook 預訂飯店配送",
  },
};

type CompareRow = {
  name: string;
  verdict: string;
  price: string;
  data: string;
  narita: string;
  haneda: string;
  kansai: string;
  hotel: string;
  ret: string;
  href: string;
  kind: "jw" | "sakura" | "official" | "klook";
};

const compareRows: CompareRow[] = [
  {
    name: "Japan Wireless",
    verdict: "家庭與團體：一台最多連 8 台裝置，無每日上限",
    price: `${perDay(JW_PRICES[1])}（7 天 ${JW_7}，含 ¥500 配送費與稅）`,
    data: "吃到飽，無每日上限與公平使用政策，可連 8 台，附免費行動電源",
    narita: "第 1、第 2 航廈",
    haneda: "第 3 航廈",
    kansai: "第 1 航廈（n·e·s·t 櫃檯）",
    hotel: "可（飯店、郵局、住家；不送 Airbnb）",
    ret: "租期結束隔天中午前將已付郵資的回郵信封投入郵筒",
    href: jwPocketWifiUrl(LOCALE),
    kind: "jw",
  },
  {
    name: "Sakura Mobile",
    verdict: "7 天最便宜、吃到飽、成田、羽田、關西都有櫃檯",
    price: `${perDay(SAKURA_PRICES[1])}（7 天 ${SAKURA_7}，含稅）`,
    data: "吃到飽、docomo 4G/LTE、每天保證 10GB 高速、可連 15 台",
    narita: "第 1 航廈南翼、第 2 航廈",
    haneda: "第 2、第 3 航廈",
    kansai: "第 1 航廈",
    hotel: "可（日本全國）",
    ret: "最後一天午夜前將已付郵資的回郵信封投入日本任一郵筒",
    href: SAKURA_URL,
    kind: "sakura",
  },
  {
    name: `${AIRPORT.name}（Klook WiFi）`,
    verdict: "機場櫃檯取機，Klook 上預訂最多",
    price: `ninjawifi.com 為 ${NINJA_DAY}（Infinite Unlimited）；Klook 價格請見商品頁`,
    data: `吃到飽、${AIRPORT.network}、可連 ${AIRPORT.maxDevices} 台（Klook 商品頁）`,
    narita: "第 1、第 2 航廈",
    haneda: "第 3 航廈",
    kansai: "第 1 航廈",
    hotel: "—",
    ret: "機場櫃檯（關西另有還機箱）",
    href: AIRPORT_URL,
    kind: "klook",
  },
  {
    name: "飯店配送分享器（Klook WiFi）",
    verdict: "在飯店領取，郵寄歸還",
    price: "—（Klook 價格請見商品頁，依日期而異）",
    data: `吃到飽、${HOTEL.network}、可連 ${HOTEL.maxDevices} 台`,
    narita: "不可",
    haneda: "不可",
    kansai: "不可",
    hotel: "東京、大阪、名古屋、福岡、北海道",
    ret: "裝入已付郵資的回郵信封，投入日本任一郵筒",
    href: HOTEL_URL,
    kind: "klook",
  },
];

const pickupRows = [
  { airport: "成田", terminal: "第 1 航廈", company: "Sakura Mobile", counter: "JAL ABC 櫃檯，南翼入境大廳 1 樓（不是北翼）", hours: "06:30 至最後一班國際線抵達後 1 小時" },
  { airport: "成田", terminal: "第 1 航廈", company: "Japan Wireless", counter: "JAL ABC 櫃檯，中央大樓 1 樓南翼", hours: "06:30 至最後一班航班抵達後 1 小時" },
  { airport: "成田", terminal: "第 1 航廈", company: "Ninja WiFi", counter: "Ninja WiFi 取機櫃檯", hours: "06:30～21:30" },
  { airport: "成田", terminal: "第 2 航廈", company: "Sakura Mobile", counter: "JAL ABC 櫃檯，入境大廳 1 樓", hours: "06:30 至最後一班國際線抵達後 1 小時" },
  { airport: "成田", terminal: "第 2 航廈", company: "Japan Wireless", counter: "JAL ABC 櫃檯，本館 1 樓", hours: "06:30 至最後一班航班抵達後 1 小時" },
  { airport: "成田", terminal: "第 2 航廈", company: "Ninja WiFi", counter: "Ninja WiFi 取機櫃檯", hours: "07:00～21:00" },
  { airport: "成田", terminal: "第 3 航廈", company: "Sakura Mobile", counter: "沒有櫃檯，請到第 2 航廈領取（步行 8～10 分鐘或搭免費接駁車）", hours: "—" },
  { airport: "羽田", terminal: "第 2 航廈", company: "Sakura Mobile", counter: "Mobile Center，國際線出境大廳 3 樓", hours: "07:00～22:00" },
  { airport: "羽田", terminal: "第 3 航廈", company: "Sakura Mobile", counter: "JAL ABC 櫃檯，入境大廳 2 樓", hours: "01:00～04:00 以外皆營業" },
  { airport: "羽田", terminal: "第 3 航廈", company: "Ninja WiFi（也代為交付 Japan Wireless 的分享器）", counter: "Ninja WiFi 櫃檯，2 樓", hours: "06:30～23:00" },
  { airport: "關西", terminal: "第 1 航廈", company: "Sakura Mobile", counter: "Sakura Mobile 櫃檯，入境大廳 1 樓", hours: "06:00～23:00" },
  { airport: "關西", terminal: "第 1 航廈", company: "Ninja WiFi", counter: "Ninja WiFi 櫃檯，設有還機箱", hours: "06:30～22:30" },
  { airport: "關西", terminal: "第 1 航廈", company: "Japan Wireless", counter: "n·e·s·t 櫃檯", hours: "—" },
  { airport: "關西", terminal: "第 2 航廈", company: "Sakura Mobile", counter: "沒有櫃檯，請到第 1 航廈領取（免費接駁巴士）", hours: "—" },
];

const unlimitedRows = [
  { name: "Japan Wireless", rule: "沒有公平使用政策、每日上限與降速；若因政策被降速，會補償租金", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", rule: "每天保證 10GB 高速，超過後可能降速，用量於午夜重新計算", src: SAKURA_FUP_SRC, srcLabel: "Sakura Mobile 客服說明" },
  { name: "Ninja WiFi", rule: "吃到飽方案單日超過 15GB 可能暫時停用；每日 10GB 方案（¥1,320）超過 10GB 後降速", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

const AIRPORTS_CHECKED = dateLabel("2026-11-06", LOCALE);
const counterRows = [
  { airport: "成田", who: "J WiFi & Mobile、XCom Global、Telecomsquare、JAL ABC、AnyFone Japan、SoftBank Global Rental", hours: "多數 07:00～21:00" },
  { airport: "羽田第 3 航廈", who: "Mobile Center、AnyFone Japan，以及 Mobile Center 前的 24 小時無人 WiFi 租借", hours: "櫃檯 06:00～23:00" },
  { airport: "關西第 1 航廈", who: "Global WiFi、Telecom Square、Sakura Mobile", hours: "06:00～23:00" },
];

const faqItems: FaqItem[] = [
  {
    q: "在日本租 WiFi 分享器要多少錢？",
    a: `行動數據吃到飽每天 ${SAKURA_DAY_LOW}～${NINJA_DAY}（含稅）。租 7 天的話，Sakura Mobile 為 ${SAKURA_7}（每天 ${perDay(SAKURA_PRICES[1])}），Japan Wireless 含 ¥500 配送費為 ${JW_7}（每天 ${perDay(JW_PRICES[1])}），Ninja WiFi 每天 ${NINJA_DAY}，一週 ${NINJA_7}（各業者官網，${OFFICIAL_CHECKED_LABEL}確認）。價格是每台分享器的費用，不是每人。`,
  },
  {
    q: "長期（1個月以上）租借日本 WiFi 分享器多少錢？",
    a: `租 1 個月（30 天）Sakura Mobile 為 ${SAKURA_30}（含稅）；Japan Wireless 短期方案（最長 30 天）含 ¥500 運費為 ${JW_30}，輸入優惠碼 JTK10 租金打 9 折為 ${JW_30_COUPON}（運費不打折）。租 3 個月以上可選 Japan Wireless 長期方案（Long Term），3 個月 ${JW_LONG_3M}，約每月 ${JW_LONG_MONTH}，JTK10 不適用，官網未寫明每日流量上限；Sakura Mobile 旅遊租借最長 90 天，${SAKURA_90}（各業者官網，${LONG_CHECKED_LABEL}確認）。`,
  },
  {
    q: "在成田、羽田、關西機場要去哪裡領、怎麼歸還 WiFi 分享器？",
    a: `出發前預訂，到租借業者的機場櫃檯領取。Sakura Mobile 使用成田第 1 航廈（南翼）與第 2 航廈的 JAL ABC 櫃檯（06:30 起）、羽田的 Mobile Center（第 2 航廈，07:00～22:00）與 JAL ABC 櫃檯（第 3 航廈），以及關西第 1 航廈的自家櫃檯（06:00～23:00）；Ninja WiFi 在成田第 1、第 2 航廈、羽田第 3 航廈（06:30～23:00）與關西第 1 航廈（06:30～22:30）設有櫃檯（官網，${OFFICIAL_CHECKED_LABEL}確認）。歸還時，Sakura Mobile（最後一天午夜前）與 Japan Wireless（隔天中午前）把已付郵資的回郵信封投入日本任一郵筒即可，機場安檢前也有郵筒；Klook 上的 ${AIRPORT.name} 在機場櫃檯歸還，關西第 1 航廈另有還機箱。`,
  },
  {
    q: "吃到飽的 WiFi 分享器真的吃到飽嗎？",
    a: `不一定。Japan Wireless 表示沒有公平使用政策、不降速；Sakura Mobile 每天保證 10GB 高速，超過後可能降速；Ninja WiFi 表示吃到飽方案單日超過 15GB 可能暫時停用（各業者官網，${OFFICIAL_CHECKED_LABEL}確認）。多人共用一台看影片或用筆電時，這個上限影響最大。`,
  },
  {
    q: "去日本用 WiFi 分享器還是 eSIM 比較好？",
    a: `一到兩人且手機支援 eSIM 的話，選 eSIM。Simbye 的 ${SIMBYE_WEEK_DAYS} 天吃到飽方案使用本站折扣碼為 ${SIMBYE_WEEK_PRICE}（${pricesCheckedAt}確認），Sakura Mobile 分享器 7 天則是 ${SAKURA_7}，而且 eSIM 不必領取、充電或歸還。三人以上或三台以上裝置共用，或手機不支援 eSIM 時，WiFi 分享器比較適合。`,
  },
];

// C02 (30 Dec 2026): Taiwanese readers find this page with English queries ("long term pocket wifi
// japan", "pocket wifi japan comparison", "japan pocketwifi"), so the English term leads the title.
// Was: "日本 WiFi 分享器租借 2026：每天 ¥830 起價格比較" (H1 was the same string).
const TITLE = "Pocket WiFi Japan 比較 2026：日本 WiFi 分享器每天 ¥830 起";
const H1 = "Pocket WiFi Japan｜日本 WiFi 分享器租借 2026：每天 ¥830 起價格比較";
const DESC =
  "長期租借（long term）與短期的每日價格比較：日本 WiFi 分享器吃到飽短期最低每天 ¥830（14 天），租 1 個月 ¥18,579，3 個月以上約每月 ¥6,600；Japan Wireless 輸入 JTK10 租金打 9 折（運費除外）。";

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { href: "/zh-tw/guides/esim/best-esim-japan", label: "日本網卡推薦" }, { label: "日本 WiFi 分享器" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwBestPocketWifiJapanPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Sakura Mobile Japan pocket WiFi rental (7 days)",
              description: "docomo 4G/LTE 行動數據吃到飽，最多可連 15 台，電池 20 小時，機場取機或配送到飯店，以已付郵資的回郵信封歸還。價格為 sakuramobile.jp 標示的 7 天租金（含稅）。",
              brand: "Sakura Mobile",
              currency: "JPY",
              lowPrice: SAKURA_PRICES[1].yen,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            比較 Sakura Mobile、Japan Wireless 與 Ninja WiFi（Klook）的吃到飽 WiFi 分享器（WiFi 機）：每天租金、成田、羽田、關西機場取機，以及歸還方式。
          </p>
          <div className={styles.heroBadges}>
            {[`官方價格 ${OFFICIAL_CHECKED_LABEL}確認`, `Klook 商品頁 ${SPECS_CHECKED}確認`, "所有選項皆為行動數據吃到飽"].map((t) => (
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
            在日本租 WiFi 分享器（Pocket WiFi），短期行動數據吃到飽每天 {SAKURA_DAY_LOW}（Sakura Mobile，14 天 {SAKURA_14}）至每天 {NINJA_DAY}（Ninja WiFi），皆含稅；租 7 天在各業者官網為 {SAKURA_7}～{NINJA_7}（{OFFICIAL_CHECKED_LABEL}確認）。長期租借 1 個月（30 天）Sakura Mobile 為 {SAKURA_30}，3 個月以上 Japan Wireless 長期方案約每月 {JW_LONG_MONTH}（3 個月 {JW_LONG_3M}）；Japan Wireless 短期方案輸入優惠碼 JTK10 租金打 9 折，30 天由 {JW_30} 降為 {JW_30_COUPON}（¥500 運費不打折，長期方案不適用；{LONG_CHECKED_LABEL}確認）。出發前在網路上預訂，到成田、羽田或關西機場櫃檯領取分享器，或配送到飯店。歸還時把已付郵資的回郵信封投入日本任一郵筒即可，機場安檢前也有郵筒；Ninja WiFi 則在機場櫃檯歸還。
          </p>
          <p className={styles.bodyText}>
            獨自旅行，且使用 iPhone 或其他支援 eSIM 的手機？eSIM 比任何分享器都便宜，請見{" "}
            <a href="#esim-instead" style={linkStyle}>哪些人改用 eSIM 比較好</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>在日本租 WiFi 分享器要多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            租一週吃到飽 WiFi 分享器，每天 {perDay(SAKURA_PRICES[1])}～{NINJA_DAY}。7 天最便宜的是 Sakura Mobile，{SAKURA_7}（每天 {perDay(SAKURA_PRICES[1])}，含稅），成田、羽田、關西都有櫃檯。價格以一台分享器計算，與幾個人共用無關。
          </p>
          <JapanWirelessPick locale={LOCALE} placement="jw-pick-top" />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["業者", "適合", "每天租金（租 7 天）", "行動數據", "成田", "羽田", "關西", "配送到飯店", "歸還", "預訂"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.data}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.narita}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.haneda}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kansai}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.kind === "jw" ? (
                          <a href={row.href} target="_blank" rel={JW_REL} style={linkStyle}>
                            Japan Wireless →
                          </a>
                        ) : row.kind === "klook" ? (
                          <KlookLink href={row.href} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                            Klook →
                          </KlookLink>
                        ) : row.kind === "official" ? (
                          <a href={row.href} {...extLink} style={linkStyle}>
                            官網 →
                          </a>
                        ) : (
                          <a href={row.href} target="_blank" rel={SAKURA_REL} style={linkStyle}>
                            Sakura Mobile →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{OFFICIAL_CHECKED}。資料來源：<a href={SAKURA_SRC} {...extLink}>sakuramobile.jp/travel/wifi/</a>（價格試算，已套用長期折扣）、<a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 取機與歸還頁面</a>、<a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 吃到飽常見問題</a>；<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com/en/pocket-wifi</a>（訂購頁面以機場取機計算的 7 天總額，含 ¥500 配送費；網站標示每天 {JW_FROM} 起）與 <a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 櫃檯一覽</a>；<a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> 與 <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 機場櫃檯</a>（透過搜尋索引確認，{NINJA_CHECKED}）。每天租金為 7 天總額除以 7。兩項 Klook WiFi 的可連裝置數、行動數據與歸還方式依 Klook 商品頁（{SPECS_CHECKED}確認）；Klook 租金依日期與幣別而異，因此本頁不列出。「—」表示業者官網沒有寫明。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-cta-row">
              預訂 Japan Wireless：機場取機或飯店配送 →
            </a>
            <KlookLink href={AIRPORT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              預訂 Klook WiFi：機場取機 →
            </KlookLink>
            <KlookLink href={HOTEL_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              預訂 Klook WiFi：配送到飯店 →
            </KlookLink>
            <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} className={styles.pickCta}>
              查看 Sakura Mobile WiFi 分享器 →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>依旅行天數</span>
          <h2 className={styles.sectionTitle}>WiFi 分享器租 5 天、7 天、14 天要多少錢？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 的 WiFi 分享器租一週共 {SAKURA_7}，5 天 {SAKURA_5}，兩週 {SAKURA_14}（含稅）；Japan Wireless 含配送費一週 {JW_7}、兩週 {JW_14}；Ninja WiFi 吃到飽方案每天 {NINJA_DAY}，一週 {NINJA_7}。價格以一台分享器計算，不是每人；一支手機使用或 15 台裝置使用，總額都一樣。幾人以上用分享器比較划算，請見{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>
              家庭與團體旅行指南（英文）
            </Link>
            。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["租期", "Sakura Mobile（含稅）", "每天", "3 人分攤每人", "4 人分攤每人", "Japan Wireless（含配送費）", `Ninja WiFi（每天 ${NINJA_DAY}）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[SAKURA_PRICES[1], SAKURA_PRICES[0], SAKURA_PRICES[2]].map((p) => (
                    <tr key={p.days}>
                      <td className={styles.tdProvider}>{p.days} 天{p.days === 7 ? "（最常見的旅行天數）" : ""}</td>
                      <td className={styles.tdPrice}>{yen(p.yen)}</td>
                      <td>{perDay(p)}</td>
                      <td>{yen(Math.round(p.yen / 3))}</td>
                      <td>{yen(Math.round(p.yen / 4))}</td>
                      <td>{yen(JW_PRICES.find((j) => j.days === p.days)?.yen ?? 0)}</td>
                      <td>{yen(1980 * p.days)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{OFFICIAL_CHECKED}。Sakura Mobile：<a href={SAKURA_SRC} {...extLink}>價格試算</a>的含稅總額，為原價（{SAKURA_PRICES.map((p) => `${p.days} 天 ${yen(p.regular)}`).join("、")}，未稅）套用長期折扣後的金額；只能以日圓付款；同時租 2 台以上打 9 折；取機前不到 3 天才訂購配送到飯店或住家，需加付運費。Japan Wireless：訂購頁面以機場取機計算的總額，含稅與 ¥500 配送費，不含選購的保障方案；未加保障方案時遺失分享器與 SIM 卡須付 ¥40,000（<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com</a>）。Ninja WiFi：<a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a>（Infinite Unlimited、SoftBank，每天 {NINJA_DAY} 含稅，{NINJA_CHECKED}；選購項目另計）。每天、每人金額與 Ninja WiFi 總額是本站依上述金額計算；不加保障方案前，請先確認各業者的遺失與損壞規定。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>取機與歸還</span>
          <h2 className={styles.sectionTitle}>在成田、羽田、關西機場要去哪裡領 WiFi 分享器？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            出發前預訂，到機場內租借業者的櫃檯領取。Sakura Mobile、Japan Wireless 與 Ninja WiFi 都在成田第 1、第 2 航廈、羽田第 3 航廈與關西取機。成田第 3 航廈與關西第 2 航廈沒有 Sakura Mobile 櫃檯，要到相鄰航廈領取。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["機場", "航廈", "業者", "櫃檯", "營業時間"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}-${row.company}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.company}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.counter}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, marginBottom: "1.5rem" }}>
            最近確認：{OFFICIAL_CHECKED}。資料來源：<a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 取機與歸還</a>、<a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 櫃檯</a>（羽田的訂單在 Ninja WiFi 櫃檯取機；官網未明確標示關西櫃檯的營業時間）與 <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 機場櫃檯</a>（搜尋索引；部分頁面列出的時間不同，請確認造訪當天的櫃檯頁面）。歸還用的郵筒在出境大廳安檢前。
          </p>
          <div className={styles.stepsList}>
            {[
              {
                title: "出發前預訂，不要等抵達後",
                desc: "選擇飯店配送時，分享器須在您抵達前送達；沒有預訂直接到機場櫃檯租，要看當天還有沒有機器。Sakura Mobile 最晚可在取機 3 天前變更取機或配送日期。這些都應在出發前安排好，不要等到抵達入境大廳才處理。",
              },
              {
                title: `機場櫃檯：${AIRPORT.name}`,
                desc: "這個商品適用日本所有國際機場。Klook 的櫃檯說明列出成田第 1、第 2 航廈、羽田、關西第 1 航廈、中部國際機場、新千歲、福岡、那霸、小松、鹿兒島、靜岡與旭川。走出入境大廳就能上網。",
              },
              {
                title: "配送到飯店：只限五個地區",
                desc: "配送方案只送到東京、大阪、名古屋、福岡與北海道的飯店。其他地區無法使用；在這五個地區內，從抵達機場到入住飯店之間也沒有網路。如果第一天從機場直接開始行程，可以在自己手機上另外準備 eSIM 應急。",
              },
              {
                title: "在櫃檯歸還",
                desc: `${AIRPORT.name} 要回到領取的地方歸還，所以出境時要留時間去櫃檯。搭紅眼班機或早上 6 點的航班，預訂前請先對照櫃檯營業時間。`,
              },
              {
                title: "郵寄歸還",
                desc: "配送方案附有已付郵資的回郵信封，投入日本任一郵筒即可。最後一天早上寄出後，就能兩手空空前往機場，不必再交還任何東西，這是這類商品最容易被忽略的優點。",
              },
              {
                title: "像手機一樣每天充電",
                desc: `兩個商品標示的電池續航都是 ${BATTERY(AIRPORT.batteryHours)}，出門前要先充到 100%，才能撐過一整天的觀光。兩者都附行動電源，請記得使用；分享器沒電時，所有連線的裝置都會同時斷網。`,
              },
            ].map((step, i) => (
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

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>機場</span>
          <h2 className={styles.sectionTitle}>日本機場有哪些 WiFi 分享器租借櫃檯？</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["機場", "列出的櫃檯", "營業時間"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {counterRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, fontSize: "0.82rem" }}>
            最近確認：2026-11-06。依各機場官方服務頁面（<a href="https://www.narita-airport.jp/en/" {...extLink}>成田</a>、<a href="https://tokyo-haneda.com/en/" {...extLink}>羽田</a>、<a href="https://www.kansai-airport.or.jp/en/" {...extLink}>關西</a>），於 {AIRPORTS_CHECKED}確認；成田頁面沒有更新日期，請以自己的航班時間對照櫃檯營業時間。所有櫃檯都在安檢前，若要在櫃檯歸還，必須在通過安檢前完成。同一機場的預付 SIM 卡請見{" "}
            <Link href="/zh-tw/guides/esim/japan-airport-sim-cards" style={linkStyle}>
              日本機場 SIM 卡
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>可以連幾台裝置？電池能用多久？</h2>
          <p className={styles.bodyText}>
            日本的 WiFi 分享器租借依業者不同，可連 {AIRPORT.maxDevices}～15 台，電池標示 8～20 小時。Sakura Mobile 為 15 台、20 小時；Japan Wireless 為 8 台、8～10 小時；Klook 的兩個商品分別為 {AIRPORT.maxDevices} 台與 {HOTEL.maxDevices} 台，電池 {BATTERY(AIRPORT.batteryHours)}。
          </p>
          <p className={styles.bodyText}>
            <strong>以裝置數量計算，而非人數。</strong>日本的分享器租借常標示「最多 10 台」，容易讓人誤以為所有機種都一樣，其實不然。兩個人帶兩支手機、一台平板和一台筆電就已經 4 台，四人家庭通常是 6～7 台。裝置數接近分享器上限時，請預訂可連台數較多的機種。
          </p>
          <p className={styles.bodyText}>
            <strong>規劃行程時也要考量電池續航力。</strong>標示的續航是最佳情況，四支手機同時連線的分享器達不到這個數字。Klook 的兩個商品與 Japan Wireless 都附行動電源，但要隨身帶著行動電源和充電線才有用。
          </p>
          <p className={styles.bodyText}>
            <strong>每日流量上限比使用哪家電信網路更重要。</strong>本頁所有租借都是行動數據吃到飽，Sakura Mobile 使用 docomo 網路，其他使用 {AIRPORT.network} 網路；但如下表所示，各業者「吃到飽」的意思不同。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>吃到飽</span>
          <h2 className={styles.sectionTitle}>吃到飽的 WiFi 分享器真的吃到飽嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有 Japan Wireless 真正吃到飽，業者表示沒有公平使用政策、不降速；Sakura Mobile 每天保證 10GB 高速，Ninja WiFi 則表示吃到飽方案單日超過 15GB 可能暫時停用。多人整天共用一台分享器看影片、視訊通話或用筆電時，這個上限影響最大。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["業者", "「吃到飽」的意思", "資料來源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <a href={row.src} {...extLink}>{row.srcLabel}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{OFFICIAL_CHECKED}（Japan Wireless）、2026-12-04（Sakura Mobile、Ninja WiFi）。資料來源：<a href={JW_RATES_SRC} {...extLink}>Japan Wireless WiFi 分享器與常見問題</a>、<a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 吃到飽常見問題</a>、<a href={NINJA_HOME_SRC} {...extLink}>Ninja WiFi</a>（各方案的門檻寫法不同，請確認您預訂的方案）。各 eSIM「吃到飽」的意思（每日高速上限、網路、熱點限制）請見{" "}
            <Link href="/zh-tw/guides/esim/japan-esim-unlimited" style={linkStyle}>日本 eSIM 吃到飽</Link>。
          </p>
        </section>

        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>租借商品</span>
          <h2 className={styles.sectionTitle}>Klook 兩款 WiFi 分享器詳細介紹</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            以下評分與評價數為各卡片連結的 Klook 商品頁上顯示的數字，於 {SPECS_CHECKED}確認。價格依日期與幣別而異，請在商品頁確認目前價格。
          </p>
          <div className={styles.picksList}>
            {pocketWifis.map((item) => {
              const copy = WIFI_COPY[item.id];
              const badgeCls = badgeColorMap[item.badgeColor] ?? cardStyles.badgeBlue;
              return (
                <article key={item.id} id={item.id} className={cardStyles.card}>
                  <div className={cardStyles.header}>
                    <div className={cardStyles.nameBlock}>
                      <div className={cardStyles.badgeRow}>
                        <span className={`${cardStyles.badge} ${badgeCls}`}>{copy.badge}</span>
                      </div>
                      <h3 className={cardStyles.name}>{copy.name}</h3>
                      <StarRating rating={item.rating} />
                      <p className={cardStyles.summary}>
                        Klook 英文商品名稱「{item.klookTitle}」，評價 {item.reviews} 則，已預訂 {item.bookings}
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>可連裝置</p>
                      <p className={cardStyles.specValue}>最多 {item.maxDevices} 台</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>取機</p>
                      <p className={cardStyles.specValue}>{copy.collect}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>歸還</p>
                      <p className={cardStyles.specValue}>{copy.returnBy}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>網路</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>行動數據</p>
                      <p className={cardStyles.specValue}>吃到飽</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>電池</p>
                      <p className={cardStyles.specValue}>{BATTERY(item.batteryHours)}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ 優點</p>
                      <ul className={cardStyles.pcList}>
                        {copy.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ 缺點</p>
                      <ul className={cardStyles.pcList}>
                        {copy.cons.map((c) => (
                          <li key={c} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconCon}>−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cardStyles.cta}>
                    <KlookLink href={klookFor(item.affiliateUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={cardStyles.ctaBtn}>
                      {copy.cta}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </KlookLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.bodySection} id="esim-instead">
          <span className={styles.sectionLabel}>另一個選擇</span>
          <h2 className={styles.sectionTitle}>哪些人用 eSIM 比 WiFi 分享器好？</h2>
          <p className={styles.bodyText}>
            一個人或兩個人旅行、手機支援 eSIM 的人。每支手機各用一張 eSIM 比租分享器便宜，也不必領取、充電或歸還。Simbye {SIMBYE_WEEK_DAYS} 天吃到飽 eSIM 使用本站折扣碼為 {SIMBYE_WEEK_PRICE}（{pricesCheckedAt}確認），Sakura Mobile 分享器 7 天則是 {SAKURA_7}。三人以上或三台以上裝置共用一個連線，或手機不支援 eSIM 時，WiFi 分享器比較適合。無論選哪一種，在日本都需要行動數據：車站、飯店與便利商店的免費 WiFi，在移動途中無法使用。完整的{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>
              日本 eSIM 與 WiFi 分享器比較（英文）
            </Link>{" "}
            計算了 1～4 人的每人費用、電池，以及分頭行動時的情況。
          </p>
          <div style={{ marginTop: "1rem" }}>
            <BookingEsimCard lead="一個人或兩個人旅行？每支手機一張 eSIM：" />
          </div>
          <p className={styles.bodyText}>
            如果決定用 eSIM，{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>
              日本網卡推薦
            </Link>{" "}
            告訴您該買哪一家，{" "}
            <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              日本 eSIM 價格比較
            </Link>{" "}
            列出可與分享器比較的 eSIM 每天價格。不確定手機能不能用 eSIM？請見{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              日本能用 eSIM 嗎（英文）
            </Link>
            ；如果不能用，{" "}
            <Link href="/zh-tw/guides/esim/sakura-mobile-review" style={linkStyle}>
              Sakura Mobile 評價
            </Link>{" "}
            介紹同時販售旅遊 SIM 卡、eSIM 與 WiFi 分享器的業者。不是旅行，而是搬到日本住？家用分享器或光纖網路的月費請見{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={linkStyle}>
              外國人在日本申辦家用網路（英文）
            </Link>
            ；常見的 eSIM 建議以目前價格驗證的內容請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              Reddit 推薦的日本 eSIM 驗證
            </Link>
            ，而我們的{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={linkStyle}>
              日本 10 天行程（英文）
            </Link>{" "}
            則安排了需要網路的每一天。
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/esim/japan-sim-card-working-holiday", title: "日本打工度假 SIM 卡：方案與規定（英文）" },
            { href: "/guides/esim/japan-home-internet-for-foreigners", title: "外國人在日本申辦家用網路：價格與申辦（英文）" },
            { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本 WiFi 分享器與 eSIM 比較 2026：哪個比較好？（英文）" },
            { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦" },
            { href: "/guides/esim/japan-esim-family-group", title: "家庭與團體旅行的日本 eSIM：幾人以上用分享器划算（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>還在分享器與 eSIM 之間猶豫？</h2>
            <p className={styles.ctaBannerDesc}>
              一台分享器由同行者分攤固定費用，或每人一張更便宜、不用多帶東西的 eSIM。比較頁面把兩種金額都算好了。
            </p>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.ctaBannerBtn}>
              WiFi 分享器與 eSIM 比較（英文）→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
