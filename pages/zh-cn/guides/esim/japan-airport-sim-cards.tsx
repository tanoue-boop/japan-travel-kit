import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../../components/KlookLink";
import SimbyeOffer from "../../../../components/SimbyeOffer";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { EsimCtaTop } from "../../../../components/EsimCta";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import { allEsimPlans, formatUsd, getProvider, latestCheckedAt, plansFor, siteCheapestFrom, type EsimPlanRow } from "../../../../lib/esim-prices";
import esimRaw from "../../../../data/esim-prices.json";
import { jrHarukaUrl, keiseiSkylinerUrl, klookAirportPickupSim, klookEsim, nankaiRapitUrl, naritaExpressRoundTripUrl } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/esim/japan-airport-sim-cards (task jtk-20261206-TR01).
 * Mirrors the English page as of its 6 Dec 2026 R03 rebuild — terminal table first, the same
 * sections, four tables, five FAQ and the same Klook / Simbye / Sakura Mobile buttons in the
 * same order. Counters, floors, hours and yen figures are the English page's (airport listings,
 * AnyFone JAPAN and Sakura Mobile checked 6 Dec 2026); eSIM prices come from
 * data/esim-prices.json exactly as on the English page.
 *
 * Title: "成田机场 SIM 卡" with "羽田机场电话卡", as Simplified Chinese guides write it
 * (roafly.com/zh "成田机场 SIM 卡", haniseoul zh-CN, JAL zhcn SIM card rental page; checked
 * 6 Dec 2026).
 */

const ROUTE = "/zh-cn/guides/esim/japan-airport-sim-cards";
const LOCALE = "zh-cn" as const;
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未核实";
const ESIM_FROM = siteCheapestFrom();
const SIMBYE_URL = getProvider("simbye").affiliateUrl;
const SIMBYE_FIXED = plansFor("simbye").filter((p) => !p.unlimited);
const WIFI = pocketWifi("ninja-wifi");

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PICKUP_SIM_URL = klookFor(klookAirportPickupSim.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** "10 GB / 30 days" -> "10 GB／30 天". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "无限流量").replace(/(\d+) days?$/, "$1 天").replace(" / ", "／");
}

const SIMBYE_OFFER = {
  label: "Simbye 优惠：",
  text: "优惠码 {code} 可让每个 eSIM 套餐立减 {percent}%：{plan} 定价 {list}，使用优惠码后 {price}。",
  cta: "获取 Simbye eSIM →",
};

const SOURCES = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
];

type AirportRow = { airport: string; terminal: string; vending: string; counters: string; hours: string };

const airportRows: AirportRow[] = [
  {
    airport: "成田（NRT）",
    terminal: "第1航站楼",
    vending: "有：GPA SIM 卡自动售货机，中央大楼 1F 与南翼 1F（未列营业时间）",
    counters: "AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、XCom Global、Telecomsquare（中央大楼 1F）；JAL ABC（北翼与南翼 1F）；Rakuten Mobile（中央 4F）；XCom Global、J WiFi & Mobile、Telecomsquare、JAL ABC（4F 出发层，北翼与南翼）",
    hours: "多数 07:00–21:00；Rakuten Mobile 08:00–20:00；JAL ABC 1F 06:30 至最后一班国际航班抵达后 1 小时",
  },
  {
    airport: "成田（NRT）",
    terminal: "第2航站楼",
    vending: "有：GPA SIM 卡自动售货机 6 台，主楼 1F 2 台、海关前 2F 4 台",
    counters: "AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、JAL ABC（1F）；XCom Global、Telecomsquare（B1F）；J WiFi & Mobile、Telecomsquare、JAL ABC（3F 出发层）",
    hours: "多数 07:00–21:00；JAL ABC 1F 06:30 至最后一班国际航班抵达后 1 小时",
  },
  {
    airport: "成田（NRT）",
    terminal: "第3航站楼",
    vending: "有：GPA SIM 卡自动售货机，1F",
    counters: "J WiFi & Mobile，1F",
    hours: "07:00–21:00（自助领取 06:00–20:30）",
  },
  {
    airport: "羽田（HND）",
    terminal: "第1航站楼",
    vending: "有：AnyFone JAPAN SIM 卡自动售货机，B1F Marketplace（北侧）",
    counters: "未列出销售 SIM 卡的柜台（2F 有 WiFiBOX 随身 WiFi 租赁）",
    hours: "自动售货机 05:00–24:00",
  },
  {
    airport: "羽田（HND）",
    terminal: "第2航站楼",
    vending: "有：AnyFone JAPAN SIM 卡自动售货机，B1F 航站楼大厅（北侧）",
    counters: "J WiFi & Mobile／GLOBAL WiFi（2F 国际到达大厅）；Mobile Center（3F 国际出发大厅）",
    hours: "自动售货机 05:00–24:00；GLOBAL WiFi 05:45–23:00；Mobile Center 07:00–22:00",
  },
  {
    airport: "羽田（HND）",
    terminal: "第3航站楼（国际线）",
    vending: "仅销售 eSIM：eSIM GATE 自动售货机，2F 到达大厅（未列 SIM 卡自动售货机）",
    counters: "AnyFone JAPAN（2F 到达大厅，预付费 SIM 卡）；Mobile Center（2F 到达大厅、3F 出发大厅）；XCom Global（3F）",
    hours: "eSIM GATE 24 小时；AnyFone 预付费 SIM 卡 06:00–23:00；Mobile Center 06:30–23:00；XCom 06:30–22:30",
  },
  {
    airport: "关西（KIX）",
    terminal: "第1航站楼",
    vending: "有：1F 共 5 台 SIM 卡自动售货机；GLOBAL WiFi 北侧与 JTB 为 24 小时，另有 GLOBAL WiFi 中央、南侧与领取储物柜旁的售货机",
    counters: "Sakura Mobile、Telecom Square、GLOBAL WiFi 中央与北侧（1F）",
    hours: "自动售货机 24 小时（北侧、JTB）；Sakura Mobile、Telecom Square、GLOBAL WiFi 中央 06:00–23:00；GLOBAL WiFi 北侧 06:30–23:00",
  },
  {
    airport: "关西（KIX）",
    terminal: "第2航站楼",
    vending: "有：GLOBAL WiFi SIM 卡自动售货机，1F（未列营业时间）",
    counters: "GLOBAL WiFi 出发口柜台，1F",
    hours: "07:00–21:30",
  },
];

type CompareRow = { label: string; airport: string; pickup: string; esim: string };

const compareRows: CompareRow[] = [
  {
    label: "推荐",
    airport: "适合在柜台营业时间内抵达、手机不支持 eSIM 的人",
    pickup: "实体 SIM 卡的最佳选择：抵达时卡已备好",
    esim: "最省事：关闭飞行模式即可联网",
  },
  {
    label: "公开价格",
    airport: "机场官网未列价格；AnyFone JAPAN 机场门店价目表 ¥3,300 起（1 GB，4 天）",
    pickup: "Sakura Mobile 旅行 SIM 卡 ¥3,850 起；旅行 eSIM ¥1,375 起（含税）",
    esim: `本站 eSIM 价格核实为 ${ESIM_FROM} 起（${pricesCheckedAt}核实）`,
  },
  {
    label: "可购买时间",
    airport: "柜台最长 06:00–23:00（成田多数 07:00–21:00）；部分售货机 24 小时（关西第1航站楼 SIM 卡、羽田第3航站楼 eSIM）或 05:00–24:00（羽田第1、第2航站楼）",
    pickup: "Sakura Mobile 柜台：关西第1航站楼 06:00–23:00；羽田第2航站楼 07:00–22:00；羽田第3航站楼 01:00–04:00 暂停；成田第1、第2航站楼 06:30 至最后一班国际航班抵达后 1 小时；福冈国际线 07:00–21:00",
    esim: "随时在家购买，用家里的 WiFi 安装",
  },
  {
    label: "抵达后要做的事",
    airport: "找到柜台或售货机，选套餐，换 SIM 卡",
    pickup: "出示护照，领取 SIM 卡（或 eSIM 二维码），更换或扫描",
    esim: "落地后开启 eSIM 线路",
  },
  {
    label: "日本手机号码",
    airport: "除非包装另有说明，默认只能上网",
    pickup: "旅行 SIM 卡只能上网，没有号码（Sakura Mobile 官网）",
    esim: "纯上网套餐没有号码；请确认套餐",
  },
  {
    label: "手机要求",
    airport: "无运营商锁，有 SIM 卡槽",
    pickup: "手机无运营商锁，且有 SIM 卡槽（如领取 eSIM 二维码，手机须支持 eSIM）",
    esim: "无运营商锁且支持 eSIM",
  },
];

type FiveRow = { airport: string; vending: string; esim: string; sakura: string };

const fiveAirportRows: FiveRow[] = [
  {
    airport: "成田（NRT）",
    vending: "有：GPA 售货机，第1航站楼（中央、南翼 1F）、第2航站楼（1F，以及海关前 2F 4 台）、第3航站楼 1F；未列营业时间",
    esim: "机场官网未列出",
    sakura: "JAL ABC 柜台，第1航站楼南翼 1F 与第2航站楼 1F，06:30 至最后一班国际航班抵达后 1 小时（第3航站楼旅客到第2航站楼领取）",
  },
  {
    airport: "羽田（HND）",
    vending: "有：AnyFone JAPAN，第1航站楼 B1F 与第2航站楼 B1F，05:00–24:00；第3航站楼未列 SIM 卡售货机",
    esim: "有：eSIM GATE eSIM 自动售货机，第3航站楼 2F 到达大厅，24 小时",
    sakura: "第2航站楼 Mobile Center 3F，07:00–22:00；第3航站楼 JAL ABC 柜台 2F，01:00–04:00 暂停",
  },
  {
    airport: "关西（KIX）",
    vending: "有：第1航站楼 1F 的 GLOBAL WiFi 与 JTB 售货机（北侧与 JTB 24 小时）；第2航站楼 1F 的 GLOBAL WiFi 售货机",
    esim: "机场官网未列出",
    sakura: "Sakura Mobile 柜台，第1航站楼 1F，06:00–23:00（第2航站楼旅客到第1航站楼领取）",
  },
  {
    airport: "新千岁（CTS）",
    vending: "有：国内线与国际线航站楼的预付费 SIM 卡自动售货机",
    esim: "有：售货机提供 eSIM 套餐（JOURNEY SIM、AnyFone JAPAN，以及日本／全球上网 eSIM）",
    sakura: "仅限邮局领取：新千岁机场邮局，国内线航站楼 Center Plaza 2F，09:00–17:00",
  },
  {
    airport: "福冈（FUK）",
    vending: "有：Global WiFi 与 GLOBAL SIM For JAPAN 售货机，国际线航站楼 1F，05:00–22:40",
    esim: "有：JOURNEY SIM／eSIM（实体 SIM 卡与 eSIM），国际线航站楼 1F，05:00–22:40",
    sakura: "Sakura Mobile 柜台，国际线航站楼到达大厅 1F，07:00–21:00",
  },
];

const FIVE_SOURCES: string[] = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
  "https://www.hokkaido-airports.com/en/new-chitose/service/internet-fax-copy/sim-card/",
  "https://www.fukuoka-airport.jp/en/service/journey-sim.html",
  "https://www.fukuoka-airport.jp/en/service/globalwifi-sim-intl.html",
  "https://www.fukuoka-airport.jp/en/service/globalsim-for-japan-intl.html",
  "https://www.sakuramobile.jp/travel/pickup-return/",
];

const JPY_PER_USD = (esimRaw as { tracker: { fx: { perUsd: { JPY: number }; date: string } } }).tracker.fx.perUsd.JPY;
const FX_DATE = (esimRaw as { tracker: { fx: { date: string } } }).tracker.fx.date;
const yen = (n: number) => `¥${Math.round(n).toLocaleString("en-US")}`;

type SizeRow = { label: string; airportYen: number; airportPlan: string; gb: number | null; days: number };

const SIZE_ROWS: SizeRow[] = [
  { label: "3 GB", airportYen: 3960, airportPlan: "实体 SIM 卡，3 GB，5 天", gb: 3, days: 5 },
  { label: "10 GB", airportYen: 6600, airportPlan: "实体 SIM 卡或 eSIM，10 GB，20 天", gb: 10, days: 20 },
  { label: "15 GB", airportYen: 6930, airportPlan: "实体 SIM 卡或 eSIM，15 GB，30 天", gb: 15, days: 30 },
  { label: "无限流量，7 天", airportYen: 7150, airportPlan: "实体 SIM 卡，无限流量（超过 50 GB 降速），7 天", gb: null, days: 7 },
  { label: "无限流量，14–15 天", airportYen: 7920, airportPlan: "实体 SIM 卡，无限流量（超过 50 GB 降速），14 天", gb: null, days: 14 },
];

function cheapestEsimFor(row: SizeRow): EsimPlanRow | null {
  const fits = allEsimPlans.filter((p) =>
    row.gb === null ? p.unlimited && p.days >= row.days : !p.unlimited && !p.dailyCapGb && (p.gb ?? 0) >= row.gb && p.days >= row.days
  );
  return fits.length ? fits.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

const sizeRows = SIZE_ROWS.map((row) => {
  const esim = cheapestEsimFor(row);
  const esimYen = esim ? esim.priceUsd * JPY_PER_USD : null;
  return { ...row, esim, esimYen, saving: esimYen === null ? null : row.airportYen - esimYen };
});
const ESIM_CHEAPER_ALL = sizeRows.every((r) => r.saving !== null && r.saving > 0);
const SIZE_10 = sizeRows[1];
const SIZE_10_TEXT = SIZE_10.esim
  ? `AnyFone JAPAN 机场门店的 10 GB／20 天为 ¥6,600，而在本站核实过的 eSIM 中，最便宜的 10 GB 套餐是 ${SIZE_10.esim.provider} 的 ${formatUsd(SIZE_10.esim.priceUsd)}（约 ${yen(SIZE_10.esimYen ?? 0)}）`
  : "AnyFone JAPAN 机场门店的 10 GB／20 天为 ¥6,600";

const FAQ_Q_WHICH = "日本哪些机场能买 eSIM？";
const FAQ_Q_LATE = "抵达时 SIM 卡柜台已关门怎么办？";

const faqItems: FaqItem[] = [
  {
    q: "成田机场 SIM 卡在哪里买？",
    a: `三座航站楼都有，都在出境审查前的区域。成田机场列出的 GPA SIM 卡自动售货机位于第1航站楼（中央大楼与南翼 1F）、第2航站楼（1F 2 台、海关前 2F 4 台）与第3航站楼（1F），柜台则有 AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、Telecomsquare 等，多数营业时间为 07:00–21:00。AnyFone JAPAN 机场门店价目表 1 GB／4 天 ¥3,300 起（含税）。核实日期：${CHECKED}。`,
  },
  {
    q: "羽田机场 SIM 卡在哪里买？",
    a: `三座航站楼都有。羽田机场列出第1航站楼（Marketplace 北侧）与第2航站楼（航站楼大厅北侧）B1F 的 AnyFone JAPAN SIM 卡自动售货机，营业时间 05:00–24:00。国际线第3航站楼 2F 到达大厅的 AnyFone JAPAN 柜台 06:00–23:00 销售预付费 SIM 卡，Mobile Center（2F 到达大厅）营业时间 06:30–23:00，同一到达大厅内的 eSIM GATE 自动售货机 24 小时营业。核实日期：${CHECKED}。`,
  },
  {
    q: "机场有 SIM 卡自动售货机吗？",
    a: `有。成田三座航站楼都有 GPA SIM 卡自动售货机（第2航站楼 6 台，其中 4 台在海关前），羽田第1、第2航站楼有 AnyFone JAPAN 售货机（05:00–24:00），第3航站楼有 24 小时 eSIM 售货机，关西第1航站楼有 5 台，其中 2 台 24 小时营业。各机场都没有公布售货机价格。核实日期：${CHECKED}。`,
  },
  {
    q: "机场 SIM 卡和 eSIM 哪个更便宜？",
    a: `出发前买好的 eSIM。${SIZE_10_TEXT}；核实日期 ${CHECKED} 与 ${pricesCheckedAt}。同时销售这两类产品的 Sakura Mobile，旅行 eSIM ¥1,375 起，旅行 SIM 卡 ¥3,850 起（含税）。在家安装好的 eSIM 关闭飞行模式即可联网，不用赶柜台营业时间，也不用排队。`,
  },
  {
    q: FAQ_Q_WHICH,
    a: `成田、羽田、关西、新千岁、福冈之中，有三座机场在官网列出 eSIM 销售，全部是自动售货机：羽田的 eSIM GATE 售货机（第3航站楼 2F 到达大厅，24 小时）、新千岁的预付费 SIM 卡自动售货机（JOURNEY SIM、AnyFone JAPAN 与日本／全球上网 eSIM），以及福冈国际线航站楼 1F 的 JOURNEY SIM／eSIM 销售点（05:00–22:40）。AnyFone JAPAN 自己的机场门店与售货机价目表（成田、羽田、新千岁、中部）也有 eSIM 套餐，¥5,610 起。Sakura Mobile 如果提前订购，可以在机场柜台领取 eSIM 二维码。核实日期：${CHECKED}。`,
  },
];

const TITLE = "成田机场 SIM 卡、羽田机场电话卡 2026：各航站楼购买地点与价格";
const H1 = "成田机场 SIM 卡、羽田机场电话卡 2026：各航站楼购买地点";
const DESC =
  "成田机场 SIM 卡与羽田机场电话卡在哪里买：各航站楼柜台、自动售货机与营业时间，价格 ¥3,300 起，以及更便宜的日本 eSIM 选择。";

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { href: "/zh-cn/guides/esim/best-esim-japan", label: "日本eSIM推荐" }, { label: "机场 SIM 卡" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceLinks({ hrefs }: { hrefs: string[] }) {
  return (
    <>
      {hrefs.map((href, i) => (
        <span key={href}>
          {i > 0 && "、"}
          <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{href}</a>
        </span>
      ))}
    </>
  );
}

export default function ZhCnJapanAirportSimCardsPage({ updated }: { updated: PageUpdated }) {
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
              name: "Simbye Japan eSIM",
              description: "出发前安装的日本纯上网 eSIM，不必在机场购买 SIM 卡。",
              brand: "Simbye",
              currency: "USD",
              lowPrice: Math.min(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              highPrice: Math.max(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              offerCount: SIMBYE_FIXED.length,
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
            成田、羽田与关西机场的 SIM 卡柜台与自动售货机，按航站楼逐一整理，楼层与营业时间均来自各机场官网，并比较出发前先买 eSIM 能省多少。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}核实`, "依据机场官网", "成田、羽田、关西、新千岁、福冈"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>成田机场 SIM 卡</strong>在三座航站楼的出境审查前区域都能买到，可以用 GPA 自动售货机，或在 AnyFone JAPAN、JAL ABC 等多数 07:00–21:00 营业的柜台购买；<strong>羽田机场电话卡</strong>可在第1、第2航站楼的 AnyFone JAPAN 自动售货机（05:00–24:00）或第3航站楼柜台（06:00–23:00）购买，羽田第3航站楼另有 24 小时 eSIM 售货机；关西第1航站楼的柜台营业时间为 06:00–23:00，另有 2 台 24 小时 SIM 卡售货机。<strong>出发前安装好 eSIM，完全无需排队</strong>，而且更便宜：{SIZE_10_TEXT}。机场信息与 AnyFone JAPAN 价格于 {CHECKED}核实，eSIM 价格于 {pricesCheckedAt}核实。
          </p>
        </section>

        {/* The airport table, straight after the answer. */}
        <section className={styles.comparisonSection} id="by-terminal">
          <span className={styles.sectionLabel}>各航站楼</span>
          <h2 className={styles.sectionTitle}>哪些航站楼有 SIM 卡柜台和自动售货机？</h2>
          <p className={styles.bodyText}>
            成田与关西的每座航站楼都有，羽田则是第1至第3航站楼（第3航站楼为柜台或 eSIM 售货机）。全部位于出境审查前的公共区域：成田说明其 SIM 卡与租赁柜台只设在出境审查前，关西则说明过安检后无法使用租赁服务。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["机场", "航站楼", "自动售货机", "门店与柜台（楼层）", "营业时间"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>推荐</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={4}>
                      <strong>
                        下列每座航站楼都能通过售货机或柜台买到 SIM 卡，但多数柜台在 21:00–23:00 关门，只有关西第1航站楼（SIM 卡）与羽田第3航站楼（eSIM）列出 24 小时售货机；提前安装好 eSIM，就无需使用柜台或自动售货机
                      </strong>
                    </td>
                  </tr>
                  {airportRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{row.counters}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "150px" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}。资料来源：<SourceLinks hrefs={SOURCES} />。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            成田的页面没有更新日期，也没有列出售货机的营业时间。并不是每个柜台除了租随身 WiFi 和手机之外也卖 SIM 卡，排队前请先确认。羽田没有列出 eSIM GATE 售货机的价格。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>不想在柜台排队：</strong>出发前安装 eSIM；如果手机需要实体 SIM 卡，可以在 Klook 购买后到机场柜台领取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              出发前购买 Simbye eSIM →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Klook 日本 eSIM 价格 →
            </KlookLink>
            <KlookLink href={KLOOK_PICKUP_SIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              实体 SIM 卡，机场领取（Klook）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            出发前购买只需 4 步：确认手机、购买、扫描二维码安装、落地后开启，详见{" "}
            <Link href="/guides/esim" style={linkStyle}>如何准备日本 eSIM（英文）</Link>。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手机支持 eSIM</p>
                <p className={styles.verdictStatValue}>出发前购买，{ESIM_FROM} 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手机不支持</p>
                <p className={styles.verdictStatValue}>预订机场领取的 SIM 卡，或到柜台购买</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>深夜抵达</p>
                <p className={styles.verdictStatValue}>自动售货机，或 eSIM</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                出发前购买 Simbye eSIM →
              </a>
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCtaInternal}>
                查看 Klook 日本 eSIM 价格 →
              </KlookLink>
            </div>
          </div>
        </div>

        <BookingEsimCard lead="即将抵达日本？不用在机场排队买 SIM 卡。" />

        <SimbyeOffer copy={SIMBYE_OFFER} formatPlan={planName} />

        {/* Physical SIM for airport pickup, then the train into the city. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            手机不支持 eSIM？提前预订 Sakura Mobile 旅行 SIM 卡，在成田、羽田、关西或福冈领取（领取柜台与营业时间见下方五座机场对比表），无需担心抵达时柜台已经关闭。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              预订 Sakura Mobile 机场领取 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            解决上网问题后，接下来就是排队购买机场列车车票。主要机场列车的车票可以提前购买：
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={klookFor(keiseiSkylinerUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              成田：京成 Skyliner →
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              成田：N&apos;EX 往返 →
            </KlookLink>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              关西：JR HARUKA →
            </KlookLink>
            <KlookLink href={klookFor(nankaiRapitUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              关西：南海电铁到难波 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            交通路线、所需时间，以及前往你所住酒店适合乘坐的列车，见{" "}
            <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田机场到东京市区交通</Link>与{" "}
            <Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={linkStyle}>大阪机场交通</Link>。
          </p>
        </section>

        {/* Can you buy an eSIM at the airport? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>在日本机场能买到 eSIM 吗？</h2>
          <p className={styles.bodyText}>
            部分机场能买到，但价格比网上高：成田与关西的官网只列出实体 SIM 卡与随身 WiFi 租赁，羽田（第3航站楼 eSIM GATE 售货机，24 小时）、新千岁与福冈则列出 eSIM 销售，全部是自动售货机（见下方五座机场对比表）。AnyFone JAPAN 公布的成田、羽田门店及自动售货机价目表中也有 eSIM 套餐，¥5,610 起（{CHECKED}核实）。另外还有两种方式：Sakura Mobile 如果提前订购，可以在机场领取柜台拿到 eSIM 二维码（领取前 3 天仍可修改订单）；也可以在到达大厅连上羽田与关西列出的免费 WiFi，在网上购买旅行 eSIM。这两种方式都比出发前在家安装更耗时，在家安装只需二维码和家里的 WiFi。该装哪一家，见对比六家服务商的{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>日本eSIM推荐</Link>；{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>eSIM 设置教程（英文）</Link>介绍安装步骤，{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>eSIM 在日本能用吗？（英文）</Link>介绍哪些手机支持。
          </p>
        </section>

        <EsimCtaTop />

        {/* Narita and Haneda, one question each */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>成田</span>
          <h2 className={styles.sectionTitle} id="narita">成田机场 SIM 卡在哪里买？</h2>
          <p className={styles.bodyText}>
            三座航站楼的出境审查前区域都能买到：多数柜台营业时间为 07:00–21:00，每座航站楼都有 GPA SIM 卡自动售货机。AnyFone JAPAN 机场门店价目表 1 GB／4 天 ¥3,300 起（含税）。
          </p>
          <p className={styles.bodyText}>
            第1航站楼选择最多：中央大楼 1F 有 AnyFone JAPAN、SoftBank Global Rental、J WiFi &amp; Mobile、XCom Global 与 Telecomsquare，两翼 1F 有 JAL ABC（06:30 至最后一班国际航班抵达后 1 小时），4F 出发层还有更多柜台。第2航站楼的 6 台 GPA 售货机中有 4 台在海关前的 2F，等行李时就能购买。第3航站楼 1F 有 1 台 GPA 售货机与 J WiFi &amp; Mobile 柜台（07:00–21:00）。成田没有列出售货机的营业时间与价格。核实日期：{CHECKED}。
          </p>

          <span className={styles.sectionLabel}>羽田</span>
          <h2 className={styles.sectionTitle} id="haneda">羽田机场电话卡在哪里买？</h2>
          <p className={styles.bodyText}>
            三座航站楼都能买到：第1、第2航站楼 B1F 的 AnyFone JAPAN 自动售货机 05:00–24:00 销售 SIM 卡，国际线第3航站楼 2F 到达大厅的 AnyFone JAPAN 柜台 06:00–23:00 销售预付费 SIM 卡。第3航站楼没有 SIM 卡售货机，但 2F 到达大厅有 24 小时营业的 eSIM GATE eSIM 自动售货机。
          </p>
          <p className={styles.bodyText}>
            第3航站楼另有 2F 到达大厅与 3F 出发大厅的 Mobile Center（06:30–23:00），2F 门店前设有 24 小时自助随身 WiFi 租赁服务，3F 有 XCom Global（06:30–22:30）。第2航站楼 2F 国际到达大厅有 J WiFi &amp; Mobile／GLOBAL WiFi（05:45–23:00）。核实日期：{CHECKED}。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}。资料来源：<SourceLinks hrefs={[SOURCES[0], SOURCES[1], ANYFONE_URL]} />。
          </p>
        </section>

        {/* Airport vs before you fly */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>机场或网上</span>
          <h2 className={styles.sectionTitle}>在机场买，还是出发前买 eSIM？</h2>
          <p className={styles.bodyText}>
            手机支持 eSIM 就出发前买：不用找柜台，不用赶营业时间，关闭飞行模式线路就能用。手机不支持的话，预订机场领取的 SIM 卡是次优选择。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "在机场购买", "预订后机场领取", "出发前买好的 eSIM"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.airport}</strong> : row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.pickup}</strong> : row.pickup}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.esim}</strong> : row.esim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}。机场营业时间依据上列各机场官网；Sakura Mobile 柜台与营业时间依据{" "}
            <a href="https://www.sakuramobile.jp/travel/pickup-return/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/pickup-return/
            </a>
            。Sakura Mobile 在成田第3航站楼与关西第2航站楼没有柜台，分别改到第2航站楼与第1航站楼领取。
          </p>

          <BookingEsimCard lead="决定用 eSIM？出发前就装好。" />

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>获取 Simbye eSIM →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              预订 Sakura Mobile 机场领取 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            想按流量、网络和价格比较 eSIM 服务商，而不是按领取地点？见{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>日本eSIM推荐</Link>；如果不想受流量上限限制，{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>日本无限流量 eSIM（英文）</Link>比较了各套餐的每日降速门槛、网络与热点共享上限。
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>机场 SIM 卡和 eSIM 哪个更便宜？</h2>
          <p className={styles.bodyText}>
            {ESIM_CHEAPER_ALL ? "以下各档流量套餐中，提前买好的 eSIM 都更便宜" : "下列多数容量都是出发前买好的 eSIM 更便宜"}：{SIZE_10_TEXT}。机场没有公布价格，所以机场一栏采用 AnyFone JAPAN 成田、羽田门店与售货机的价目表，该价目表说明这些 SIM 卡不在网上销售。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["流量", "在机场购买（AnyFone JAPAN）", "出发前买的 eSIM（核实到的最低价）", "可节省"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>推荐</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={3}>
                      <strong>
                        {ESIM_CHEAPER_ALL
                          ? "出发前买好的 eSIM 在每种容量都更便宜，天数也不少于机场套餐"
                          : "出发前买好的 eSIM 在多数容量更便宜；请逐行确认"}
                      </strong>
                    </td>
                  </tr>
                  {sizeRows.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        <strong>{yen(row.airportYen)}</strong>，{row.airportPlan}
                      </td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        {row.esim ? (
                          <>
                            <strong>{formatUsd(row.esim.priceUsd)}</strong>（约 {yen(row.esimYen ?? 0)}），{row.esim.provider} {planName(row.esim.name)}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>{row.saving !== null && row.saving > 0 ? `约 ${yen(row.saving)}` : "—"}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>同一服务商</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 旅行 SIM 卡，¥3,850 起（机场领取）</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 旅行 eSIM，¥1,375 起</td>
                    <td className={styles.tdPrice}>¥2,475</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}（AnyFone JAPAN、Sakura Mobile，含税）；eSIM 价格于 {pricesCheckedAt}在各服务商网站核实，并按 {FX_DATE} 的欧洲央行汇率（1 USD = {JPY_PER_USD} JPY）换算。eSIM 一栏为流量与天数都不少于该行的最便宜套餐。资料来源：<SourceLinks hrefs={[ANYFONE_URL, "https://www.sakuramobile.jp/travel/"]} />。所有 eSIM 的价格排序见{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>最便宜 eSIM 排行（英文）</Link>。
          </p>

          {/* Booking order: Klook eSIM first, then airport-pickup SIM. */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>出发前购买 eSIM：</strong>Klook 日本 eSIM 使用 SoftBank 5G（按天套餐）／IIJ（Docomo）4G LTE（总流量套餐）网络，以二维码交付，在家即可安装。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 Klook 日本 eSIM 价格 →
            </KlookLink>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>获取 Simbye eSIM →</a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            手机不支持 eSIM？与其排队购买，不如预订实体 SIM 卡到机场柜台领取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              预订 Sakura Mobile 机场领取 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            多人同行时，每天 ${WIFI.fromUsdPerDay.toFixed(2)} 起的 {WIFI.name} 随身 WiFi（机场柜台领取）人均可能更便宜；详见{" "}
            <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本随身 WiFi 租赁价格与成田、羽田、关西柜台</Link>。
          </p>
        </section>

        {/* Vending machines */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>自动售货机</span>
          <h2 className={styles.sectionTitle}>机场有 SIM 卡自动售货机吗？</h2>
          <p className={styles.bodyText}>
            有，下表五座机场都有。成田在第1、第2、第3航站楼列出 GPA SIM 卡自动售货机，其中 4 台在第2航站楼海关前的 2F，等行李时就能购买。关西第1航站楼列出 5 台（GLOBAL WiFi 北侧与 JTB 售货机 24 小时营业），第2航站楼 1 台。羽田列出第1、第2航站楼 B1F 的 AnyFone JAPAN 售货机（05:00–24:00），以及第3航站楼 2F 到达大厅的 eSIM GATE eSIM 售货机（24 小时）。各机场都没有公布售货机价格；新千岁机场官网提示旅客在自动售货机上确认价格，AnyFone JAPAN 自己的门店与售货机价目表 ¥3,300 起。核实日期：{CHECKED}。
          </p>
        </section>

        {/* Five airports */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>五座机场</span>
          <h2 className={styles.sectionTitle}>{FAQ_Q_WHICH}</h2>
          <p className={styles.bodyText}>
            以下五座机场中，有 eSIM 销售的是羽田、新千岁与福冈：三座都列出销售 eSIM 套餐的售货机。五座机场都有 SIM 卡自动售货机，也都有 Sakura Mobile 领取点（新千岁为邮局）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["机场", "SIM 卡自动售货机", "机场销售的 eSIM", "Sakura Mobile 领取"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>五座机场</td>
                    <td style={{ fontSize: "0.85rem" }}><strong>每座都有</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>羽田第3航站楼、新千岁与福冈有列出</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>五座都有；需提前订购</strong></td>
                  </tr>
                  {fiveAirportRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "170px" }}>{row.esim}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.sakura}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{CHECKED_ISO}。资料来源：<SourceLinks hrefs={FIVE_SOURCES} />。新千岁的页面没有列出售货机所在楼层。Sakura Mobile 在新千岁与中部国际机场的领取点为邮局柜台（中部仅工作日）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>抵达前获取 Simbye eSIM →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 机场领取 →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>{FAQ_Q_LATE}</h2>
          <p className={styles.bodyText}>
            选择只剩自动售货机。在这些机场官网中，24 小时销售 SIM 卡的只有关西第1航站楼的 2 台 24 小时售货机，羽田第3航站楼的 eSIM GATE 售货机则 24 小时销售 eSIM；羽田第1、第2航站楼的 SIM 卡售货机营业到 24:00，第3航站楼柜台 23:00 关门，2F Mobile Center 前设有 24 小时自助随身 WiFi 租赁服务。成田的柜台多数 21:00 关门，官网也没有列出售货机的营业时间。出发前装好 eSIM，就不用考虑这个问题。
          </p>

          <h2 className={styles.sectionTitle}>手机不支持 eSIM 怎么办？</h2>
          <p className={styles.bodyText}>
            那就需要购买实体 SIM 卡或租用随身 WiFi，与其担心柜台是否还在营业，不如提前预订更稳妥。{" "}
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Sakura Mobile
            </a>{" "}
            提供成田、羽田、关西与福冈柜台，以及新千岁与中部国际机场邮局的机场领取服务。多人都需要上网时，租随身 WiFi 总体可能更便宜，机场领取柜台与每日价格见{" "}
            <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本随身 WiFi 租赁</Link>，两者怎么选见{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>日本 SIM 卡与 eSIM 对比（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            纯上网 SIM 卡都没有号码：机场柜台销售的可通话 eSIM 见{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" style={linkStyle}>
              外国人办理日本手机号码（英文）
            </Link>
            。来日本留学？{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={linkStyle}>
              留学生日本 SIM 卡（英文）
            </Link>{" "}
            介绍在留卡登记地址后，办理月租套餐需要准备什么。
          </p>
        </section>

        <FaqList items={faqItems} />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>不用去机场柜台排队</h2>
            <p className={styles.ctaBannerDesc}>
              在家安装日本 eSIM，抵达时即可使用，{ESIM_FROM} 起。
            </p>
            <div className={styles.pickCtaRow}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                获取 Simbye eSIM →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
