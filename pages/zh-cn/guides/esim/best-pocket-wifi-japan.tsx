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
 * Simplified Chinese edition of /guides/esim/best-pocket-wifi-japan (task jtk-20261208-TR02).
 * Mirrors the English page as committed on 8 Dec 2026, section by section, with the same tables,
 * five FAQ and the same Klook / Sakura Mobile / official-site buttons in the same order. Every yen
 * figure, counter, floor and hour is the English page's (official sites read 2026-12-07, Klook
 * listings 2026-10-19, airport listings 2026-11-06); the Simbye figure comes from
 * data/esim-prices.json exactly as on the English page.
 *
 * Title: "日本随身 WiFi" — the word Simplified Chinese guides use for the rental router
 * (japan-wireless.com/zh-cn pocket-wifi, travelclassroom.net/zh-cn, and this site's own zh-cn airport
 * SIM page), with "WiFi 租赁" in the title; checked 9 Dec 2026.
 */

const ROUTE = "/zh-cn/guides/esim/best-pocket-wifi-japan";
const LOCALE = "zh-cn" as const;
const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const AIRPORT_URL = klookFor(AIRPORT.affiliateUrl, LOCALE);
const HOTEL_URL = klookFor(HOTEL.affiliateUrl, LOCALE);
const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未核实";
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;
const SPECS_CHECKED = dateLabel(specsCheckedAt, LOCALE);
const BATTERY = (h: string) => `${parseInt(h, 10)} 小时`;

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

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const extLink = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;

const WIFI_COPY: Record<string, { name: string; badge: string; collect: string; returnBy: string; pros: string[]; cons: string[]; cta: string }> = {
  "ninja-wifi": {
    name: AIRPORT.name,
    badge: "预订最多",
    collect: "机场柜台",
    returnBy: "机场柜台",
    pros: [
      "不限量上网",
      "日本所有国际机场都能领取和归还",
      "附带充电宝",
      `Klook 评价 ${AIRPORT.reviews} 条、${AIRPORT.rating}/5 分，已预订 ${AIRPORT.bookings}`,
    ],
    cons: ["最多连接 5 台，不是 10 台", "清晨或深夜的航班要配合柜台营业时间", "多一台需要随身携带和充电的设备"],
    cta: "在 Klook 预订 Ninja WiFi",
  },
  "hotel-delivery": {
    name: "酒店配送随身 WiFi",
    badge: "可连设备最多",
    collect: "配送到酒店",
    returnBy: "装入预付邮资信封，投入日本任一邮筒",
    pros: [
      "最多可连接 10 台",
      "不限量上网",
      "在酒店领取，抵达时不用在柜台排队",
      "用预付邮资信封归还，不用去柜台",
    ],
    cons: [
      "酒店配送仅限东京、大阪、名古屋、福冈、北海道",
      "从抵达日本到入住之间无法上网",
      `Klook 评价 ${HOTEL.reviews} 条，少于机场领取设备方案的 ${AIRPORT.reviews} 条`,
    ],
    cta: "在 Klook 预订酒店配送",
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
    verdict: "家庭和团体：一台最多连 8 台设备，无每日上限",
    price: `${perDay(JW_PRICES[1])}（7 天 ${JW_7}，含 ¥500 配送费和税）`,
    data: "不限量，无每日上限和公平使用政策，可连 8 台，附免费充电宝",
    narita: "第 1、第 2 航站楼",
    haneda: "第 3 航站楼",
    kansai: "第 1 航站楼（n·e·s·t 柜台）",
    hotel: "可以（酒店、邮局、住宅；不支持配送至 Airbnb 房源）",
    ret: "租期结束次日中午前将预付邮资信封投入邮筒",
    href: jwPocketWifiUrl(LOCALE),
    kind: "jw",
  },
  {
    name: "Sakura Mobile",
    verdict: "7 天最便宜、不限量、成田、羽田、关西都有柜台",
    price: `${perDay(SAKURA_PRICES[1])}（7 天 ${SAKURA_7}，含税）`,
    data: "不限量、docomo 4G/LTE、每天保证 10GB 高速、可连 15 台",
    narita: "第 1 航站楼南翼、第 2 航站楼",
    haneda: "第 2、第 3 航站楼",
    kansai: "第 1 航站楼",
    hotel: "可以（日本全国）",
    ret: "最后一天午夜前将预付邮资信封投入日本任一邮筒",
    href: SAKURA_URL,
    kind: "sakura",
  },
  {
    name: `${AIRPORT.name}（Klook WiFi）`,
    verdict: "机场柜台领取设备，Klook 上预订最多",
    price: `ninjawifi.com 为 ${NINJA_DAY}（Infinite Unlimited）；Klook 价格见商品页`,
    data: `不限量、${AIRPORT.network}、可连 ${AIRPORT.maxDevices} 台（Klook 商品页）`,
    narita: "第 1、第 2 航站楼",
    haneda: "第 3 航站楼",
    kansai: "第 1 航站楼",
    hotel: "—",
    ret: "机场柜台（关西另有归还箱）",
    href: AIRPORT_URL,
    kind: "klook",
  },
  {
    name: "酒店配送随身 WiFi（Klook WiFi）",
    verdict: "在酒店领取，邮寄归还",
    price: "—（Klook 价格见商品页，随日期变化）",
    data: `不限量、${HOTEL.network}、可连 ${HOTEL.maxDevices} 台`,
    narita: "不可以",
    haneda: "不可以",
    kansai: "不可以",
    hotel: "东京、大阪、名古屋、福冈、北海道",
    ret: "装入预付邮资信封，投入日本任一邮筒",
    href: HOTEL_URL,
    kind: "klook",
  },
];

const pickupRows = [
  { airport: "成田", terminal: "第 1 航站楼", company: "Sakura Mobile", counter: "JAL ABC 柜台，南翼到达大厅 1 层（不是北翼）", hours: "06:30 至最后一班国际航班到达后 1 小时" },
  { airport: "成田", terminal: "第 1 航站楼", company: "Japan Wireless", counter: "JAL ABC 柜台，中央大楼 1 层南翼", hours: "06:30 至最后一班航班到达后 1 小时" },
  { airport: "成田", terminal: "第 1 航站楼", company: "Ninja WiFi", counter: "Ninja WiFi 设备领取柜台", hours: "06:30～21:30" },
  { airport: "成田", terminal: "第 2 航站楼", company: "Sakura Mobile", counter: "JAL ABC 柜台，到达大厅 1 层", hours: "06:30 至最后一班国际航班到达后 1 小时" },
  { airport: "成田", terminal: "第 2 航站楼", company: "Japan Wireless", counter: "JAL ABC 柜台，主楼 1 层", hours: "06:30 至最后一班航班到达后 1 小时" },
  { airport: "成田", terminal: "第 2 航站楼", company: "Ninja WiFi", counter: "Ninja WiFi 设备领取柜台", hours: "07:00～21:00" },
  { airport: "成田", terminal: "第 3 航站楼", company: "Sakura Mobile", counter: "没有柜台，需到第 2 航站楼领取（步行 8～10 分钟或乘免费接驳车）", hours: "—" },
  { airport: "羽田", terminal: "第 2 航站楼", company: "Sakura Mobile", counter: "Mobile Center，国际线出发大厅 3 层", hours: "07:00～22:00" },
  { airport: "羽田", terminal: "第 3 航站楼", company: "Sakura Mobile", counter: "JAL ABC 柜台，到达大厅 2 层", hours: "01:00～04:00 以外均营业" },
  { airport: "羽田", terminal: "第 3 航站楼", company: "Ninja WiFi（同时交付 Japan Wireless 的订单）", counter: "Ninja WiFi 柜台，2 层", hours: "06:30～23:00" },
  { airport: "关西", terminal: "第 1 航站楼", company: "Sakura Mobile", counter: "Sakura Mobile 柜台，到达大厅 1 层", hours: "06:00～23:00" },
  { airport: "关西", terminal: "第 1 航站楼", company: "Ninja WiFi", counter: "Ninja WiFi 柜台，设有归还箱", hours: "06:30～22:30" },
  { airport: "关西", terminal: "第 1 航站楼", company: "Japan Wireless", counter: "n·e·s·t 柜台", hours: "—" },
  { airport: "关西", terminal: "第 2 航站楼", company: "Sakura Mobile", counter: "没有柜台，需到第 1 航站楼领取（免费接驳巴士）", hours: "—" },
];

const unlimitedRows = [
  { name: "Japan Wireless", rule: "没有公平使用政策、每日上限和限速；如果因政策被限速，会补偿租金", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", rule: "每天保证 10GB 高速，超过后可能限速，用量在午夜重新计算", src: SAKURA_FUP_SRC, srcLabel: "Sakura Mobile 客服说明" },
  { name: "Ninja WiFi", rule: "不限量套餐单日超过 15GB 可能暂停使用；每日 10GB 套餐（¥1,320）超过 10GB 后限速", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

const AIRPORTS_CHECKED = dateLabel("2026-11-06", LOCALE);
const counterRows = [
  { airport: "成田", who: "J WiFi & Mobile、XCom Global、Telecomsquare、JAL ABC、AnyFone Japan、SoftBank Global Rental", hours: "多数 07:00～21:00" },
  { airport: "羽田第 3 航站楼", who: "Mobile Center、AnyFone Japan，以及 Mobile Center 前的 24 小时自助 WiFi 租赁", hours: "柜台 06:00～23:00" },
  { airport: "关西第 1 航站楼", who: "Global WiFi、Telecom Square、Sakura Mobile", hours: "06:00～23:00" },
];

const faqItems: FaqItem[] = [
  {
    q: "在日本租随身 WiFi 要多少钱？",
    a: `不限量上网每天 ${SAKURA_DAY_LOW}～${NINJA_DAY}（含税）。租 7 天的话，Sakura Mobile 为 ${SAKURA_7}（每天 ${perDay(SAKURA_PRICES[1])}），Japan Wireless 含 ¥500 配送费为 ${JW_7}（每天 ${perDay(JW_PRICES[1])}），Ninja WiFi 每天 ${NINJA_DAY}，一周 ${NINJA_7}（各服务商官网，${OFFICIAL_CHECKED_LABEL}核实）。价格按每台设备计算，不是每人。`,
  },
  {
    q: "在成田、羽田、关西机场去哪里领取随身 WiFi？",
    a: `出发前预订，到租赁服务商的机场柜台领取。Sakura Mobile 使用成田第 1 航站楼（南翼）和第 2 航站楼的 JAL ABC 柜台（06:30 起）、羽田的 Mobile Center（第 2 航站楼，07:00～22:00）和 JAL ABC 柜台（第 3 航站楼），以及关西第 1 航站楼的自营柜台（06:00～23:00）；Ninja WiFi 在成田第 1、第 2 航站楼、羽田第 3 航站楼（06:30～23:00）和关西第 1 航站楼（06:30～22:30）设有柜台（官网，${OFFICIAL_CHECKED_LABEL}核实）。`,
  },
  {
    q: "在日本怎么归还随身 WiFi？",
    a: `Sakura Mobile 和 Japan Wireless 会附上预付邮资信封，投入日本任一邮筒即可，包括机场出发大厅安检前的邮筒；Sakura Mobile 须在最后一天午夜前，Japan Wireless 须在次日中午前。Klook 上的 ${AIRPORT.name} 在机场柜台归还，关西第 1 航站楼另有归还箱（官网与 Klook 商品页）。`,
  },
  {
    q: "不限量的随身 WiFi 真的不限量吗？",
    a: `不一定。Japan Wireless 表示没有公平使用政策、不限速；Sakura Mobile 每天保证 10GB 高速，超过后可能限速；Ninja WiFi 表示不限量套餐单日超过 15GB 可能暂停使用（各服务商官网，${OFFICIAL_CHECKED_LABEL}核实）。多人共用一台设备看视频或用笔记本电脑时，这个上限影响最大。`,
  },
  {
    q: "去日本用随身 WiFi 还是 eSIM 更好？",
    a: `一到两人且手机支持 eSIM 的话，选 eSIM。Simbye 的 ${SIMBYE_WEEK_DAYS} 天不限量套餐使用本站折扣码为 ${SIMBYE_WEEK_PRICE}（${pricesCheckedAt}核实），Sakura Mobile 随身 WiFi 7 天则是 ${SAKURA_7}，而且 eSIM 不用领取、充电或归还。三人以上或三台以上设备共用，或手机不支持 eSIM 时，随身 WiFi 更合适。`,
  },
];

const TITLE = "日本随身 WiFi 租赁 2026：每天 ¥830 起价格比较";
const H1 = TITLE;
const DESC =
  "日本随身 WiFi 租赁，不限量上网每天 ¥830～¥1,980。比较 Sakura Mobile、Japan Wireless、Ninja WiFi 与成田、羽田、关西机场领取设备、归还。";

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { href: "/zh-cn/guides/esim/best-esim-japan", label: "日本eSIM推荐" }, { label: "日本随身 WiFi" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnBestPocketWifiJapanPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Sakura Mobile Japan pocket WiFi rental (7 days)",
              description: "docomo 4G/LTE 不限量上网，最多可连 15 台设备，电池 20 小时，机场领取设备或配送到酒店，用预付邮资信封归还。价格为 sakuramobile.jp 标示的 7 天租金（含税）。",
              brand: "Sakura Mobile",
              currency: "JPY",
              lowPrice: SAKURA_PRICES[1].yen,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            比较 Sakura Mobile、Japan Wireless 与 Ninja WiFi（Klook）的不限量随身 WiFi：每天租金、成田、羽田、关西机场领取设备，以及归还方式。
          </p>
          <div className={styles.heroBadges}>
            {[`官方价格 ${OFFICIAL_CHECKED_LABEL}核实`, `Klook 商品页 ${SPECS_CHECKED}核实`, "所有选项均为不限量上网"].map((t) => (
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
            在日本租随身 WiFi，不限量上网每天 {SAKURA_DAY_LOW}（Sakura Mobile，14 天 {SAKURA_14}）至每天 {NINJA_DAY}（Ninja WiFi），均含税；租 7 天在各服务商官网为 {SAKURA_7}～{NINJA_7}（{OFFICIAL_CHECKED_LABEL}核实）。出发前在网上预订，到成田、羽田或关西机场柜台领取设备，或配送到酒店。归还时把预付邮资信封投入日本任一邮筒即可，机场安检前也有邮筒；Ninja WiFi 则在机场柜台归还。
          </p>
          <p className={styles.bodyText}>
            一个人出行，用的是 iPhone 或其他支持 eSIM 的手机？eSIM 比任何随身 WiFi 都便宜，请看{" "}
            <a href="#esim-instead" style={linkStyle}>哪些人改用 eSIM 更好</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>在日本租随身 WiFi 要多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            租一周不限量随身 WiFi，每天 {perDay(SAKURA_PRICES[1])}～{NINJA_DAY}。7 天最便宜的是 Sakura Mobile，{SAKURA_7}（每天 {perDay(SAKURA_PRICES[1])}，含税），成田、羽田、关西都有柜台。价格按一台设备计算，与几个人共用无关。
          </p>
          <JapanWirelessPick locale={LOCALE} placement="jw-pick-top" />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["服务商", "适合", "每天租金（租 7 天）", "上网", "成田", "羽田", "关西", "配送到酒店", "归还", "预订"].map((h) => (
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
                            官网 →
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
            最近核实日期：{OFFICIAL_CHECKED}。资料来源：<a href={SAKURA_SRC} {...extLink}>sakuramobile.jp/travel/wifi/</a>（价格试算，已使用长期折扣）、<a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 领取设备与归还页面</a>、<a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 不限量上网常见问题</a>；<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com/en/pocket-wifi</a>（订购页面按机场领取设备计算的 7 天总额，含 ¥500 配送费；网站标示每天 {JW_FROM} 起）与 <a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 柜台列表</a>；<a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> 与 <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 机场柜台</a>（通过搜索索引核实，{NINJA_CHECKED}）。每天租金为 7 天总额除以 7。两款 Klook WiFi 的可连设备数、上网和归还方式以 Klook 商品页为准（{SPECS_CHECKED}核实）；Klook 租金随日期和币种变化，因此本页不列出。“—”表示服务商官网没有写明。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-cta-row">
              预订 Japan Wireless：机场领取设备或酒店配送 →
            </a>
            <KlookLink href={AIRPORT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              预订 Klook WiFi：机场领取设备 →
            </KlookLink>
            <KlookLink href={HOTEL_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              预订 Klook WiFi：配送到酒店 →
            </KlookLink>
            <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} className={styles.pickCta}>
              查看 Sakura Mobile 随身 WiFi →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>按旅行天数</span>
          <h2 className={styles.sectionTitle}>随身 WiFi 租 5 天、7 天、14 天要多少钱？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 随身 WiFi 租一周共 {SAKURA_7}，5 天 {SAKURA_5}，两周 {SAKURA_14}（含税）；Japan Wireless 含配送费一周 {JW_7}、两周 {JW_14}；Ninja WiFi 不限量套餐每天 {NINJA_DAY}，一周 {NINJA_7}。价格按一台设备计算，不是每人；一部手机用还是 15 台设备用，总额都一样。几个人以上用随身 WiFi 更划算，请看{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>
              家庭与团体出行指南（英文）
            </Link>
            。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["租期", "Sakura Mobile（含税）", "每天", "3 人分摊每人", "4 人分摊每人", "Japan Wireless（含配送费）", `Ninja WiFi（每天 ${NINJA_DAY}）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[SAKURA_PRICES[1], SAKURA_PRICES[0], SAKURA_PRICES[2]].map((p) => (
                    <tr key={p.days}>
                      <td className={styles.tdProvider}>{p.days} 天{p.days === 7 ? "（最常见的旅行天数）" : ""}</td>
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
            最近核实日期：{OFFICIAL_CHECKED}。Sakura Mobile：<a href={SAKURA_SRC} {...extLink}>价格试算</a>的含税总额，为原价（{SAKURA_PRICES.map((p) => `${p.days} 天 ${yen(p.regular)}`).join("、")}，不含税）使用长期折扣后的金额；只能用日元付款；同时租 2 台以上打 9 折；领取设备前不足 3 天才订购配送到酒店或住所，需加付运费。Japan Wireless：订购页面按机场领取设备计算的总额，含税和 ¥500 配送费，不含可选的保障方案；不加保障方案时丢失设备和 SIM 卡须付 ¥40,000（<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com</a>）。Ninja WiFi：<a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a>（Infinite Unlimited、SoftBank，每天 {NINJA_DAY} 含税，{NINJA_CHECKED}；可选项目另计）。每天、每人金额和 Ninja WiFi 总额是本站根据上述金额计算；不加保障方案之前，请先确认各服务商的丢失与损坏规定。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>领取设备与归还</span>
          <h2 className={styles.sectionTitle}>在成田、羽田、关西机场去哪里领取随身 WiFi？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            出发前预订，到机场内租赁服务商的柜台领取。Sakura Mobile、Japan Wireless 和 Ninja WiFi 都在成田第 1、第 2 航站楼、羽田第 3 航站楼和关西交付设备。成田第 3 航站楼和关西第 2 航站楼没有 Sakura Mobile 柜台，需要到相邻航站楼领取。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["机场", "航站楼", "服务商", "柜台", "营业时间"].map((h) => (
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
            最近核实日期：{OFFICIAL_CHECKED}。资料来源：<a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 领取设备与归还</a>、<a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 柜台</a>（羽田的订单在 Ninja WiFi 柜台交付；关西柜台的营业时间没有写清楚）与 <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 机场柜台</a>（搜索索引；部分页面列出的时间不同，请确认出行日期的柜台页面）。归还用的邮筒在出发大厅安检前。
          </p>
          <div className={styles.stepsList}>
            {[
              {
                title: "出发前预订，不要等到抵达后",
                desc: "配送到酒店必须比你先到；没有预订直接去机场柜台租，要看当天还有没有设备。Sakura Mobile 最晚可在领取设备 3 天前更改领取设备或配送日期。这些都不该留到到达大厅再处理。",
              },
              {
                title: `机场柜台：${AIRPORT.name}`,
                desc: "这款商品适用于日本所有国际机场。Klook 的柜台说明列出成田第 1、第 2 航站楼、羽田、关西第 1 航站楼、中部国际机场、新千岁、福冈、那霸、小松、鹿儿岛、静冈和旭川。领取设备后，走出到达大厅即可上网。",
              },
              {
                title: "配送到酒店：仅限五个地区",
                desc: "配送套餐只送到东京、大阪、名古屋、福冈和北海道的酒店。其他地区无法使用；在这五个地区内，从抵达日本到入住之间也无法上网。如果第一天从机场直接开始行程，可以在自己手机上另外准备 eSIM 应急。",
              },
              {
                title: "在柜台归还",
                desc: `${AIRPORT.name} 要回到领取的地方归还，所以离境时要留出去柜台的时间。乘坐红眼航班或早上 6 点的航班，预订前请先对照柜台营业时间。`,
              },
              {
                title: "邮寄归还",
                desc: "配送套餐附有预付邮资信封，投入日本任一邮筒即可。最后一天早上寄出后，去机场时就不用再交还任何东西，这是这类商品最容易被忽略的优点。",
              },
              {
                title: "像手机一样每天充电",
                desc: `两款商品标示的电池续航都是 ${BATTERY(AIRPORT.batteryHours)}，要从 100% 出发才能撑过一整天观光。两款都附带充电宝，记得使用；设备没电时，连接的所有设备会同时断网。`,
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
          <span className={styles.sectionLabel}>机场</span>
          <h2 className={styles.sectionTitle}>日本机场有哪些随身 WiFi 租赁柜台？</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["机场", "列出的柜台", "营业时间"].map((h) => (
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
            最近核实日期：2026-11-06。依据各机场官方服务页面（<a href="https://www.narita-airport.jp/en/" {...extLink}>成田</a>、<a href="https://tokyo-haneda.com/en/" {...extLink}>羽田</a>、<a href="https://www.kansai-airport.or.jp/en/" {...extLink}>关西</a>），于 {AIRPORTS_CHECKED}核实；成田页面没有更新日期，请用自己的航班时间对照柜台营业时间。所有柜台都在安检前，如果在柜台归还，必须在过安检前完成。同一机场的预付 SIM 卡请看{" "}
            <Link href="/zh-cn/guides/esim/japan-airport-sim-cards" style={linkStyle}>
              日本机场 SIM 卡
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>可以连几台设备？电池能用多久？</h2>
          <p className={styles.bodyText}>
            日本随身 WiFi 租赁按服务商不同，可连 {AIRPORT.maxDevices}～15 台，电池标示 8～20 小时。Sakura Mobile 为 15 台、20 小时；Japan Wireless 为 8 台、8～10 小时；Klook 的两款商品分别为 {AIRPORT.maxDevices} 台和 {HOTEL.maxDevices} 台，电池 {BATTERY(AIRPORT.batteryHours)}。
          </p>
          <p className={styles.bodyText}>
            <strong>算设备数，不是人数。</strong>“最多 10 台”这句话在日本随身 WiFi 租赁中出现得太多，常被当成所有设备都一样，其实不是。两个人带两部手机、一台平板和一台笔记本电脑就已经 4 台，四口之家通常是 6～7 台。设备数接近上限时，请预订可连台数更多的设备。
          </p>
          <p className={styles.bodyText}>
            <strong>把电池当成行程规划的条件。</strong>标示的续航是最佳情况，四部手机同时连接的设备达不到这个数字。Klook 的两款商品和 Japan Wireless 都附带充电宝，但要随身带着充电宝和数据线才有用。
          </p>
          <p className={styles.bodyText}>
            <strong>每日上限比网络运营商更重要。</strong>本页所有租赁都是不限量上网，Sakura Mobile 使用 docomo 网络，其他使用 {AIRPORT.network} 网络；但如下表所示，各服务商“不限量”的意思不同。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>不限量上网</span>
          <h2 className={styles.sectionTitle}>不限量的随身 WiFi 真的不限量吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有 Japan Wireless 真正不限量，它表示没有公平使用政策、不限速；Sakura Mobile 每天保证 10GB 高速，Ninja WiFi 则表示不限量套餐单日超过 15GB 可能暂停使用。多人整天共用一台设备看视频、视频通话或用笔记本电脑时，这个上限影响最大。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["服务商", "“不限量”的意思", "资料来源"].map((h) => (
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
            最近核实日期：{OFFICIAL_CHECKED}（Japan Wireless）、2026-12-04（Sakura Mobile、Ninja WiFi）。资料来源：<a href={JW_RATES_SRC} {...extLink}>Japan Wireless 随身 WiFi 与常见问题</a>、<a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 不限量上网常见问题</a>、<a href={NINJA_HOME_SRC} {...extLink}>Ninja WiFi</a>（各套餐的门槛写法不同，请确认你预订的套餐）。各 eSIM“不限量”的意思（每日高速上限、网络、热点限制）请看{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-unlimited" style={linkStyle}>日本 eSIM 无限流量</Link>。
          </p>
        </section>

        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>租赁商品</span>
          <h2 className={styles.sectionTitle}>Klook 两款随身 WiFi 详细介绍</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            以下评分和评价数是各卡片链接的 Klook 商品页上显示的数字，于 {SPECS_CHECKED}核实。价格随日期和币种变化，请在商品页确认当前价格。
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
                        Klook 英文商品名称“{item.klookTitle}”，评价 {item.reviews} 条，已预订 {item.bookings}
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>可连设备</p>
                      <p className={cardStyles.specValue}>最多 {item.maxDevices} 台</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>领取</p>
                      <p className={cardStyles.specValue}>{copy.collect}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>归还</p>
                      <p className={cardStyles.specValue}>{copy.returnBy}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>网络</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>上网</p>
                      <p className={cardStyles.specValue}>不限量</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>电池</p>
                      <p className={cardStyles.specValue}>{BATTERY(item.batteryHours)}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ 优点</p>
                      <ul className={cardStyles.pcList}>
                        {copy.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ 缺点</p>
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
          <span className={styles.sectionLabel}>另一个选择</span>
          <h2 className={styles.sectionTitle}>哪些人用 eSIM 比随身 WiFi 更好？</h2>
          <p className={styles.bodyText}>
            一个人或两个人出行、手机支持 eSIM 的人。每部手机各用一张 eSIM 比租随身 WiFi 便宜，也不用领取、充电或归还。Simbye {SIMBYE_WEEK_DAYS} 天不限量 eSIM 使用本站折扣码为 {SIMBYE_WEEK_PRICE}（{pricesCheckedAt}核实），Sakura Mobile 随身 WiFi 7 天则是 {SAKURA_7}。三人以上或三台以上设备共用一个连接，或手机不支持 eSIM 时，随身 WiFi 更合适。无论选哪种，在日本都需要上网：车站、酒店和便利店的免费 WiFi，在移动途中用不了。完整的{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>
              日本 eSIM 与随身 WiFi 比较（英文）
            </Link>{" "}
            计算了 1～4 人的人均费用、电池，以及分开行动时的情况。
          </p>
          <div style={{ marginTop: "1rem" }}>
            <BookingEsimCard lead="一个人或两个人出行？每部手机一张 eSIM：" />
          </div>
          <p className={styles.bodyText}>
            如果决定用 eSIM，{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>
              日本eSIM推荐
            </Link>{" "}
            会告诉你买哪一家，{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              日本 eSIM 价格比较
            </Link>{" "}
            列出可与随身 WiFi 比较的 eSIM 每天价格。不确定手机能不能用 eSIM？请看{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              日本能用 eSIM 吗（英文）
            </Link>
            ；如果不能用，{" "}
            <Link href="/zh-cn/guides/esim/sakura-mobile-review" style={linkStyle}>
              Sakura Mobile 评测
            </Link>{" "}
            介绍了同时销售旅行 SIM 卡、eSIM 和随身 WiFi 的服务商。不是旅行，而是搬到日本居住？家用路由器或光纤宽带的月费请看{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={linkStyle}>
              外国人在日本办理家庭宽带（英文）
            </Link>
            ；常见 eSIM 建议按当前价格核实的内容请看{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              Reddit 推荐的日本 eSIM 核实
            </Link>
            ，我们的{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={linkStyle}>
              日本 10 天行程（英文）
            </Link>{" "}
            则安排了需要上网的每一天。
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/esim/japan-sim-card-working-holiday", title: "日本打工度假 SIM 卡：套餐与规定（英文）" },
            { href: "/guides/esim/japan-home-internet-for-foreigners", title: "外国人在日本办理家庭宽带：价格与开通（英文）" },
            { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本随身 WiFi 与 eSIM 比较 2026：哪个更好？（英文）" },
            { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐" },
            { href: "/guides/esim/japan-esim-family-group", title: "家庭与团体出行的日本 eSIM：几个人以上用随身 WiFi 更划算（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>还在随身 WiFi 和 eSIM 之间犹豫？</h2>
            <p className={styles.ctaBannerDesc}>
              一台随身 WiFi 由同行者分摊固定费用，或每人一张更便宜、不用多带东西的 eSIM。比较页面把两种金额都算好了。
            </p>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.ctaBannerBtn}>
              随身 WiFi 与 eSIM 比较（英文）→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
