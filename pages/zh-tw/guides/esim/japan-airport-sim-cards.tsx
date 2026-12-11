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
 * Traditional Chinese edition of /guides/esim/japan-airport-sim-cards (task jtk-20261206-TR01).
 * Mirrors the English page as of its 6 Dec 2026 R03 rebuild — terminal table first, the same
 * sections, four tables, five FAQ and the same Klook / Simbye / Sakura Mobile buttons in the
 * same order. Counters, floors, hours and yen figures are the English page's (airport listings,
 * AnyFone JAPAN and Sakura Mobile checked 6 Dec 2026); eSIM prices come from
 * data/esim-prices.json exactly as on the English page.
 *
 * Title: "成田機場 SIM 卡" / "羽田機場 SIM 卡", as Taiwan and Hong Kong guides write it
 * (fun-japan.jp/tw and /hk article 13632, haniseoul zh-TW; Haneda's own zh-CHT page
 * "行動電話、Wi-Fi租借、SIM"; checked 6 Dec 2026).
 */

const ROUTE = "/zh-tw/guides/esim/japan-airport-sim-cards";
const LOCALE = "zh-tw" as const;
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未確認";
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
  return name.replace(/^Unlimited/, "吃到飽").replace(/(\d+) days?$/, "$1 天").replace(" / ", "／");
}

const SIMBYE_OFFER = {
  label: "Simbye 折扣：",
  text: "使用折扣碼 {code}，所有 eSIM 方案可立即享有 {percent}% 折扣：{plan} 定價 {list}，使用折扣碼後 {price}。",
  cta: "取得 Simbye eSIM →",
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
    terminal: "第1航廈",
    vending: "有：GPA SIM 卡自動販賣機，中央大樓 1F 與南翼 1F（未列營業時間）",
    counters: "AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、XCom Global、Telecomsquare（中央大樓 1F）；JAL ABC（北翼與南翼 1F）；Rakuten Mobile（中央 4F）；XCom Global、J WiFi & Mobile、Telecomsquare、JAL ABC（4F 出境樓層，北翼與南翼）",
    hours: "多數 07:00–21:00；Rakuten Mobile 08:00–20:00；JAL ABC 1F 06:30 至最後一班國際線抵達後 1 小時",
  },
  {
    airport: "成田（NRT）",
    terminal: "第2航廈",
    vending: "有：GPA SIM 卡自動販賣機 6 台，本館 1F 2 台、海關前 2F 4 台",
    counters: "AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、JAL ABC（1F）；XCom Global、Telecomsquare（B1F）；J WiFi & Mobile、Telecomsquare、JAL ABC（3F 出境樓層）",
    hours: "多數 07:00–21:00；JAL ABC 1F 06:30 至最後一班國際線抵達後 1 小時",
  },
  {
    airport: "成田（NRT）",
    terminal: "第3航廈",
    vending: "有：GPA SIM 卡自動販賣機，1F",
    counters: "J WiFi & Mobile，1F",
    hours: "07:00–21:00（智慧領取 06:00–20:30）",
  },
  {
    airport: "羽田（HND）",
    terminal: "第1航廈",
    vending: "有：AnyFone JAPAN SIM 卡自動販賣機，B1F Marketplace（北側）",
    counters: "未列出販售 SIM 卡的櫃檯（2F 有 WiFiBOX 分享器租借）",
    hours: "自動販賣機 05:00–24:00",
  },
  {
    airport: "羽田（HND）",
    terminal: "第2航廈",
    vending: "有：AnyFone JAPAN SIM 卡自動販賣機，B1F 航廈大廳（北側）",
    counters: "J WiFi & Mobile／GLOBAL WiFi（2F 國際線入境大廳）；Mobile Center（3F 國際線出境大廳）",
    hours: "自動販賣機 05:00–24:00；GLOBAL WiFi 05:45–23:00；Mobile Center 07:00–22:00",
  },
  {
    airport: "羽田（HND）",
    terminal: "第3航廈（國際線）",
    vending: "僅販售 eSIM：eSIM GATE 自動販賣機，2F 入境大廳（未列 SIM 卡自動販賣機）",
    counters: "AnyFone JAPAN（2F 入境大廳，預付 SIM 卡）；Mobile Center（2F 入境大廳、3F 出境大廳）；XCom Global（3F）",
    hours: "eSIM GATE 24 小時；AnyFone 預付 SIM 卡 06:00–23:00；Mobile Center 06:30–23:00；XCom 06:30–22:30",
  },
  {
    airport: "關西（KIX）",
    terminal: "第1航廈",
    vending: "有：1F 共 5 台 SIM 卡自動販賣機；GLOBAL WiFi 北側與 JTB 為 24 小時，另有 GLOBAL WiFi 中央、南側與領取置物櫃旁的販賣機",
    counters: "Sakura Mobile、Telecom Square、GLOBAL WiFi 中央與北側（1F）",
    hours: "自動販賣機 24 小時（北側、JTB）；Sakura Mobile、Telecom Square、GLOBAL WiFi 中央 06:00–23:00；GLOBAL WiFi 北側 06:30–23:00",
  },
  {
    airport: "關西（KIX）",
    terminal: "第2航廈",
    vending: "有：GLOBAL WiFi SIM 卡自動販賣機，1F（未列營業時間）",
    counters: "GLOBAL WiFi 出境閘門旁櫃檯，1F",
    hours: "07:00–21:30",
  },
];

type CompareRow = { label: string; airport: string; pickup: string; esim: string };

const compareRows: CompareRow[] = [
  {
    label: "建議",
    airport: "適合在櫃檯營業時間內抵達、手機不支援 eSIM 的人",
    pickup: "實體 SIM 卡的最佳選擇：抵達時卡片已備妥",
    esim: "最省事：關閉飛航模式即可連線",
  },
  {
    label: "公開價格",
    airport: "機場官網未列價格；AnyFone JAPAN 機場門市價目表 ¥3,300 起（1 GB，4 天）",
    pickup: "Sakura Mobile 旅遊 SIM 卡 ¥3,850 起；旅遊 eSIM ¥1,375 起（含稅）",
    esim: `本站 eSIM 價格確認為 ${ESIM_FROM} 起（${pricesCheckedAt} 確認）`,
  },
  {
    label: "可取得的時間",
    airport: "櫃檯最長 06:00–23:00（成田多數 07:00–21:00）；部分自動販賣機 24 小時（關西第1航廈 SIM 卡、羽田第3航廈 eSIM）或 05:00–24:00（羽田第1、第2航廈）",
    pickup: "Sakura Mobile 櫃檯：關西第1航廈 06:00–23:00；羽田第2航廈 07:00–22:00；羽田第3航廈 01:00–04:00 暫停；成田第1、第2航廈 06:30 至最後一班國際線抵達後 1 小時；福岡國際線 07:00–21:00",
    esim: "隨時在家購買，用家中 WiFi 安裝",
  },
  {
    label: "抵達後要做的事",
    airport: "找到櫃檯或自動販賣機、選方案、換 SIM 卡",
    pickup: "出示護照，領取 SIM 卡（或 eSIM QR Code），更換或掃描",
    esim: "落地後開啟 eSIM 線路",
  },
  {
    label: "日本門號",
    airport: "除非包裝另有說明，否則視為只提供數據服務",
    pickup: "旅遊 SIM 卡只提供數據服務，沒有門號（Sakura Mobile 官網）",
    esim: "只提供數據服務的方案沒有門號；請確認方案",
  },
  {
    label: "手機條件",
    airport: "未被電信商鎖定，有 SIM 卡槽",
    pickup: "未被電信商鎖定，有 SIM 卡槽（使用 QR Code 時手機須支援 eSIM）",
    esim: "未被電信商鎖定且支援 eSIM",
  },
];

type FiveRow = { airport: string; vending: string; esim: string; sakura: string };

const fiveAirportRows: FiveRow[] = [
  {
    airport: "成田（NRT）",
    vending: "有：GPA 自動販賣機，第1航廈（中央、南翼 1F）、第2航廈（1F，以及海關前 2F 4 台）、第3航廈 1F；未列營業時間",
    esim: "機場官網未列出",
    sakura: "JAL ABC 櫃檯，第1航廈南翼 1F 與第2航廈 1F，06:30 至最後一班國際線抵達後 1 小時（第3航廈旅客於第2航廈領取）",
  },
  {
    airport: "羽田（HND）",
    vending: "有：AnyFone JAPAN，第1航廈 B1F 與第2航廈 B1F，05:00–24:00；第3航廈未列 SIM 卡自動販賣機",
    esim: "有：eSIM GATE eSIM 自動販賣機，第3航廈 2F 入境大廳，24 小時",
    sakura: "第2航廈 Mobile Center 3F，07:00–22:00；第3航廈 JAL ABC 櫃檯 2F，01:00–04:00 暫停",
  },
  {
    airport: "關西（KIX）",
    vending: "有：第1航廈 1F 的 GLOBAL WiFi 與 JTB 販賣機（北側與 JTB 24 小時）；第2航廈 1F 的 GLOBAL WiFi 販賣機",
    esim: "機場官網未列出",
    sakura: "Sakura Mobile 櫃檯，第1航廈 1F，06:00–23:00（第2航廈旅客於第1航廈領取）",
  },
  {
    airport: "新千歲（CTS）",
    vending: "有：國內線與國際線航廈的預付 SIM 卡自動販賣機",
    esim: "有：販賣機提供 eSIM 方案（JOURNEY SIM、AnyFone JAPAN，以及日本／全球行動數據 eSIM）",
    sakura: "僅限郵局領取：新千歲機場郵局，國內線航廈 Center Plaza 2F，09:00–17:00",
  },
  {
    airport: "福岡（FUK）",
    vending: "有：Global WiFi 與 GLOBAL SIM For JAPAN 販賣機，國際線航廈 1F，05:00–22:40",
    esim: "有：JOURNEY SIM／eSIM（實體 SIM 卡與 eSIM），國際線航廈 1F，05:00–22:40",
    sakura: "Sakura Mobile 櫃檯，國際線航廈入境大廳 1F，07:00–21:00",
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
  { label: "3 GB", airportYen: 3960, airportPlan: "實體 SIM 卡，3 GB，5 天", gb: 3, days: 5 },
  { label: "10 GB", airportYen: 6600, airportPlan: "實體 SIM 卡或 eSIM，10 GB，20 天", gb: 10, days: 20 },
  { label: "15 GB", airportYen: 6930, airportPlan: "實體 SIM 卡或 eSIM，15 GB，30 天", gb: 15, days: 30 },
  { label: "吃到飽，7 天", airportYen: 7150, airportPlan: "實體 SIM 卡，吃到飽（超過 50 GB 降速），7 天", gb: null, days: 7 },
  { label: "吃到飽，14–15 天", airportYen: 7920, airportPlan: "實體 SIM 卡，吃到飽（超過 50 GB 降速），14 天", gb: null, days: 14 },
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
  ? `AnyFone JAPAN 機場門市的 10 GB／20 天為 ¥6,600，而本站查詢過的 10 GB eSIM 中最便宜的 是 ${SIZE_10.esim.provider} 的 ${formatUsd(SIZE_10.esim.priceUsd)}（約 ${yen(SIZE_10.esimYen ?? 0)}）`
  : "AnyFone JAPAN 機場門市的 10 GB／20 天為 ¥6,600";

const FAQ_Q_WHICH = "日本哪些機場有賣 eSIM？";
const FAQ_Q_LATE = "抵達時 SIM 卡櫃檯已經關門怎麼辦？";

const faqItems: FaqItem[] = [
  {
    q: "成田機場 SIM 卡在哪裡買？",
    a: `三座航廈都有，都在出境審查前的區域。成田機場列出的 GPA SIM 卡自動販賣機位於第1航廈（中央大樓與南翼 1F）、第2航廈（1F 2 台、海關前 2F 4 台）與第3航廈（1F），櫃檯則有 AnyFone JAPAN、SoftBank Global Rental、J WiFi & Mobile、Telecomsquare 等，多數營業時間為 07:00–21:00。AnyFone JAPAN 機場門市價目表 1 GB／4 天 ¥3,300 起（含稅）。確認日期：${CHECKED}。`,
  },
  {
    q: "羽田機場 SIM 卡在哪裡買？",
    a: `三座航廈都有。羽田機場列出第1航廈（Marketplace 北側）與第2航廈（航廈大廳北側）B1F 的 AnyFone JAPAN SIM 卡自動販賣機，營業時間 05:00–24:00。國際線第3航廈 2F 入境大廳的 AnyFone JAPAN 櫃檯 06:00–23:00 販售預付 SIM 卡，Mobile Center（2F 入境大廳）營業時間 06:30–23:00，同一大廳的 eSIM GATE 自動販賣機 24 小時營業。確認日期：${CHECKED}。`,
  },
  {
    q: "機場有 SIM 卡自動販賣機嗎？",
    a: `有。成田三座航廈都有 GPA SIM 卡自動販賣機（第2航廈 6 台，其中 4 台在海關前），羽田第1、第2航廈有 AnyFone JAPAN 販賣機（05:00–24:00），第3航廈有 24 小時 eSIM 販賣機，關西第1航廈有 5 台，其中 2 台 24 小時營業。各機場都沒有公開販賣機的價格。確認日期：${CHECKED}。`,
  },
  {
    q: "機場 SIM 卡和 eSIM 哪個比較便宜？",
    a: `出發前買好的 eSIM。${SIZE_10_TEXT}；確認日期 ${CHECKED} 與 ${pricesCheckedAt}。兩種都有販售的 Sakura Mobile，旅遊 eSIM ¥1,375 起，旅遊 SIM 卡 ¥3,850 起（含稅）。在家安裝好的 eSIM 關閉飛航模式即可連線，不用配合櫃檯營業時間，也不用排隊。`,
  },
  {
    q: FAQ_Q_WHICH,
    a: `成田、羽田、關西、新千歲、福岡之中，有三座機場在官網列出 eSIM 販售，全部是自動販賣機：羽田的 eSIM GATE 販賣機（第3航廈 2F 入境大廳，24 小時）、新千歲的預付 SIM 卡自動販賣機（JOURNEY SIM、AnyFone JAPAN 與日本／全球行動數據 eSIM），以及福岡國際線航廈 1F 的 JOURNEY SIM／eSIM 販售點（05:00–22:40）。AnyFone JAPAN 自家的機場門市與販賣機價目表（成田、羽田、新千歲、中部）也有 eSIM 方案，¥5,610 起。Sakura Mobile 若事先訂購，可在機場櫃檯領取 eSIM QR Code。確認日期：${CHECKED}。`,
  },
];

const TITLE = "成田機場 SIM 卡、羽田機場 SIM 卡 2026：各航廈購買地點與價格";
const H1 = "成田機場 SIM 卡、羽田機場 SIM 卡 2026：各航廈購買地點";
const DESC =
  "成田機場 SIM 卡與羽田機場 SIM 卡在哪裡買：各航廈櫃檯、自動販賣機與營業時間，價格 ¥3,300 起，以及更便宜的日本 eSIM 選擇。";

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { href: "/zh-tw/guides/esim/best-esim-japan", label: "日本網卡推薦" }, { label: "機場 SIM 卡" }];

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

export default function ZhTwJapanAirportSimCardsPage({ updated }: { updated: PageUpdated }) {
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
              name: "Simbye Japan eSIM",
              description: "出發前安裝的日本 eSIM（只提供數據服務），不必在機場購買 SIM 卡。",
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
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            成田、羽田與關西機場的 SIM 卡櫃檯與自動販賣機，依航廈逐一整理，樓層與營業時間皆依各機場官網，並比較出發前先買 eSIM 能省多少。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}確認`, "資料來源：機場官網", "成田、羽田、關西、新千歲、福岡"].map((t) => (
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
            <strong>成田機場 SIM 卡</strong>在三座航廈的出境審查前區域都買得到，可透過 GPA 自動販賣機，或 AnyFone JAPAN、JAL ABC 等多數於 07:00–21:00 營業的櫃檯購買；<strong>羽田機場 SIM 卡</strong>可在第1、第2航廈的 AnyFone JAPAN 自動販賣機（05:00–24:00）或第3航廈櫃檯（06:00–23:00）購買，羽田第3航廈另有 24 小時 eSIM 販賣機；關西第1航廈的櫃檯營業時間為 06:00–23:00，另有 2 台 24 小時營運的 SIM 卡自動販賣機。<strong>出發前安裝好 eSIM 就完全不用排隊</strong>，而且更便宜：{SIZE_10_TEXT}。機場資料與 AnyFone JAPAN 價格於 {CHECKED} 確認，eSIM 價格於 {pricesCheckedAt} 確認。
          </p>
        </section>

        {/* The airport table, straight after the answer. */}
        <section className={styles.comparisonSection} id="by-terminal">
          <span className={styles.sectionLabel}>各航廈</span>
          <h2 className={styles.sectionTitle}>哪些航廈有 SIM 卡櫃檯與自動販賣機？</h2>
          <p className={styles.bodyText}>
            成田與關西的每座航廈都有，羽田則是第1至第3航廈（第3航廈為櫃檯或 eSIM 販賣機）。全部位於出境審查前的公共區域：成田說明其 SIM 卡與租借櫃檯只設在出境審查前，關西則說明安檢後無法使用租借服務。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["機場", "航廈", "自動販賣機", "店家與櫃檯（樓層）", "營業時間"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>建議</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={4}>
                      <strong>
                        下列每座航廈都能透過販賣機或櫃檯買到 SIM 卡，但多數櫃檯在 21:00–23:00 關門，只有關西第1航廈（SIM 卡）與羽田第3航廈（eSIM）列出 24 小時販賣機；若在出發前安裝好 eSIM，就不必使用販賣機或櫃檯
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
            最近確認：{CHECKED_ISO}。資料來源：<SourceLinks hrefs={SOURCES} />。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            成田的頁面沒有更新日期，也沒有列出自動販賣機的營業時間。並非每個櫃檯除了租借分享器與手機外也賣 SIM 卡，排隊前請先確認。羽田沒有列出 eSIM GATE 販賣機的價格。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>不想在櫃檯排隊？</strong>出發前安裝 eSIM；若手機需要實體 SIM 卡，可在 Klook 購買後到機場櫃檯領取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              出發前購買 Simbye eSIM →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Klook 日本 eSIM 價格 →
            </KlookLink>
            <KlookLink href={KLOOK_PICKUP_SIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              實體 SIM 卡，機場領取（Klook）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            出發前購買只要 4 個步驟：確認手機、購買、掃描 QR Code 安裝、落地後開啟，詳見{" "}
            <Link href="/guides/esim" style={linkStyle}>如何準備日本 eSIM（英文）</Link>。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>重點整理</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手機支援 eSIM</p>
                <p className={styles.verdictStatValue}>出發前購買，{ESIM_FROM} 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手機不支援</p>
                <p className={styles.verdictStatValue}>預訂機場領取的 SIM 卡，或到櫃檯購買</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>深夜抵達</p>
                <p className={styles.verdictStatValue}>自動販賣機，或 eSIM</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                出發前購買 Simbye eSIM →
              </a>
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCtaInternal}>
                查看 Klook 日本 eSIM 價格 →
              </KlookLink>
            </div>
          </div>
        </div>

        <BookingEsimCard lead="即將抵達日本？不用在機場排隊買 SIM 卡。" />

        <SimbyeOffer copy={SIMBYE_OFFER} formatPlan={planName} />

        {/* Physical SIM for airport pickup, then the train into the city. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            手機不支援 eSIM？先預訂 Sakura Mobile 旅遊 SIM 卡，在成田、羽田、關西或福岡領取（領取櫃檯與營業時間見下方五座機場比較表），不必擔心抵達時櫃檯已經關閉。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              預訂 Sakura Mobile 機場領取 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            連上網路之後，接下來可能還要排隊購買機場列車車票。主要機場列車的車票可以事先購買：
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={klookFor(keiseiSkylinerUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              成田：京成 Skyliner →
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              成田：N&apos;EX 來回 →
            </KlookLink>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              關西：JR HARUKA →
            </KlookLink>
            <KlookLink href={klookFor(nankaiRapitUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              關西：南海電鐵到難波 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            路線、所需時間與前往您住宿地點的適合列車，請見{" "}
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田機場到東京市區交通</Link>與{" "}
            <Link href="/zh-tw/guides/transport/osaka-airport-transfer" style={linkStyle}>大阪機場交通</Link>。
          </p>
        </section>

        {/* Can you buy an eSIM at the airport? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>在日本機場買得到 eSIM 嗎？</h2>
          <p className={styles.bodyText}>
            部分機場買得到，但價格比線上高：成田與關西的官網只列出實體 SIM 卡與分享器租借，羽田（第3航廈 eSIM GATE 販賣機，24 小時）、新千歲與福岡則列出 eSIM 販售，全部是自動販賣機（見下方五座機場比較表）。AnyFone JAPAN 官方公布的成田、羽田門市與販賣機價目表中也有 eSIM 方案，¥5,610 起（{CHECKED}確認）。另外還有兩種方式：Sakura Mobile 若事先訂購，可在機場領取櫃檯拿到 eSIM QR Code（領取前 3 天仍可修改訂單）；也可以在入境大廳連上羽田與關西列出的免費 WiFi，線上購買旅遊 eSIM。這兩種方式都比出發前在家安裝更費時，在家只需 QR Code 和家裡的 Wi-Fi。該裝哪一家，請見比較 7 款 eSIM 的 docomo、SoftBank 線路與天數價格的{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>；{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>eSIM 設定教學（英文）</Link>說明安裝步驟，{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>eSIM 在日本能用嗎？（英文）</Link>說明哪些手機支援。
          </p>
        </section>

        <EsimCtaTop />

        {/* Narita and Haneda, one question each */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>成田</span>
          <h2 className={styles.sectionTitle} id="narita">成田機場 SIM 卡在哪裡買？</h2>
          <p className={styles.bodyText}>
            三座航廈的出境審查前區域都買得到：多數櫃檯營業時間為 07:00–21:00，每座航廈都有 GPA SIM 卡自動販賣機。AnyFone JAPAN 機場門市價目表 1 GB／4 天 ¥3,300 起（含稅）。
          </p>
          <p className={styles.bodyText}>
            第1航廈選擇最多：中央大樓 1F 有 AnyFone JAPAN、SoftBank Global Rental、J WiFi &amp; Mobile、XCom Global 與 Telecomsquare，兩翼 1F 有 JAL ABC（06:30 至最後一班國際線抵達後 1 小時），4F 出境樓層還有更多櫃檯。第2航廈的 6 台 GPA 販賣機中有 4 台在海關前的 2F，等行李時就能購買。第3航廈 1F 有 1 台 GPA 販賣機與 J WiFi &amp; Mobile 櫃檯（07:00–21:00）。成田沒有列出販賣機的營業時間與價格。確認日期：{CHECKED}。
          </p>

          <span className={styles.sectionLabel}>羽田</span>
          <h2 className={styles.sectionTitle} id="haneda">羽田機場 SIM 卡在哪裡買？</h2>
          <p className={styles.bodyText}>
            三座航廈都買得到：第1、第2航廈 B1F 的 AnyFone JAPAN 自動販賣機 05:00–24:00 販售 SIM 卡，國際線第3航廈 2F 入境大廳的 AnyFone JAPAN 櫃檯 06:00–23:00 販售預付 SIM 卡。第3航廈沒有 SIM 卡販賣機，但 2F 入境大廳有 24 小時營業的 eSIM GATE 自動販賣機。
          </p>
          <p className={styles.bodyText}>
            第3航廈另有 2F 入境大廳與 3F 出境大廳的 Mobile Center（06:30–23:00），2F 門市前提供 24 小時自助式 Wi-Fi 分享器租借，3F 有 XCom Global（06:30–22:30）。第2航廈 2F 國際線入境大廳有 J WiFi &amp; Mobile／GLOBAL WiFi（05:45–23:00）。確認日期：{CHECKED}。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{CHECKED_ISO}。資料來源：<SourceLinks hrefs={[SOURCES[0], SOURCES[1], ANYFONE_URL]} />。
          </p>
        </section>

        {/* Airport vs before you fly */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>機場或線上</span>
          <h2 className={styles.sectionTitle}>該在機場買，還是出發前買 eSIM？</h2>
          <p className={styles.bodyText}>
            手機支援 eSIM 就出發前買：不用找櫃檯、不用趕營業時間，關閉飛航模式線路就能使用。手機不支援的話，預訂機場領取的 SIM 卡是次佳選擇。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "在機場購買", "預訂後機場領取", "出發前買好的 eSIM"].map((h) => (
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
            最近確認：{CHECKED_ISO}。機場營業時間依上列各機場官網；Sakura Mobile 櫃檯與營業時間依{" "}
            <a href="https://www.sakuramobile.jp/travel/pickup-return/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/pickup-return/
            </a>
            。Sakura Mobile 在成田第3航廈與關西第2航廈沒有櫃檯，分別改到第2航廈與第1航廈領取。
          </p>

          <BookingEsimCard lead="決定用 eSIM？出發前就安裝好。" />

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>取得 Simbye eSIM →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              預訂 Sakura Mobile 機場領取 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            想依行動數據容量、網路與價格比較 eSIM 業者，而不是依領取地點？請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本網卡推薦</Link>；若不想受數據用量限制，{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>日本吃到飽 eSIM（英文）</Link>比較各方案的每日降速門檻、網路與熱點分享上限。
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>機場 SIM 卡和 eSIM 哪個比較便宜？</h2>
          <p className={styles.bodyText}>
            {ESIM_CHEAPER_ALL ? "下列各流量方案都是出發前買好的 eSIM 比較便宜" : "下列多數容量都是出發前買好的 eSIM 比較便宜"}：{SIZE_10_TEXT}。機場沒有公開價格，因此機場欄採用 AnyFone JAPAN 成田、羽田門市與販賣機的價目表，該價目表說明這些 SIM 卡不在網路販售。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行動數據", "在機場購買（AnyFone JAPAN）", "出發前買的 eSIM（確認到的最低價）", "可省下"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>建議</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={3}>
                      <strong>
                        {ESIM_CHEAPER_ALL
                          ? "出發前買好的 eSIM 在每種容量都更便宜，天數也不少於機場方案"
                          : "出發前買好的 eSIM 在多數容量更便宜；請逐列確認"}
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
                            <strong>{formatUsd(row.esim.priceUsd)}</strong>（約 {yen(row.esimYen ?? 0)}），{row.esim.provider} {planName(row.esim.name)}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>{row.saving !== null && row.saving > 0 ? `約 ${yen(row.saving)}` : "—"}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>同一業者</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 旅遊 SIM 卡，¥3,850 起（機場領取）</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 旅遊 eSIM，¥1,375 起</td>
                    <td className={styles.tdPrice}>¥2,475</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{CHECKED_ISO}（AnyFone JAPAN、Sakura Mobile，含稅）；eSIM 價格於 {pricesCheckedAt} 在各業者網站確認，並以 {FX_DATE} 的歐洲央行匯率（1 USD = {JPY_PER_USD} JPY）換算。eSIM 欄為數據量與天數都不少於該列的最便宜方案。資料來源：<SourceLinks hrefs={[ANYFONE_URL, "https://www.sakuramobile.jp/travel/"]} />。所有 eSIM 的價格排序見{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>最便宜 eSIM 排行（英文）</Link>。
          </p>

          {/* Booking order: Klook eSIM first, then airport-pickup SIM. */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>出發前購買 eSIM：</strong>Klook 日本 eSIM 使用 SoftBank 5G（按日方案）／IIJ（Docomo）4G LTE（總量方案）網路，以 QR Code 交付，在家即可安裝。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 Klook 日本 eSIM 價格 →
            </KlookLink>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>取得 Simbye eSIM →</a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            手機不支援 eSIM？與其排隊購買，不如預訂實體 SIM 卡到機場櫃檯領取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              預訂 Sakura Mobile 機場領取 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            多人同行時，每天 ${WIFI.fromUsdPerDay.toFixed(2)} 起的 {WIFI.name} 分享器（機場櫃檯領取）平均每人可能更便宜；詳見{" "}
            <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本 WiFi 分享器租借價格與成田、羽田、關西櫃檯</Link>。
          </p>
        </section>

        {/* Vending machines */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>自動販賣機</span>
          <h2 className={styles.sectionTitle}>機場有 SIM 卡自動販賣機嗎？</h2>
          <p className={styles.bodyText}>
            有，下表五座機場都有。成田在第1、第2、第3航廈列出 GPA SIM 卡自動販賣機，其中 4 台在第2航廈海關前的 2F，等行李時就能購買。關西第1航廈列出 5 台（GLOBAL WiFi 北側與 JTB 販賣機 24 小時營業），第2航廈 1 台。羽田列出第1、第2航廈 B1F 的 AnyFone JAPAN 販賣機（05:00–24:00），以及第3航廈 2F 入境大廳的 eSIM GATE eSIM 販賣機（24 小時）。各機場都沒有公開販賣機價格；新千歲的頁面請旅客在販賣機上確認價格，AnyFone JAPAN 自家的門市與販賣機價目表 ¥3,300 起。確認日期：{CHECKED}。
          </p>
        </section>

        {/* Five airports */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>五座機場</span>
          <h2 className={styles.sectionTitle}>{FAQ_Q_WHICH}</h2>
          <p className={styles.bodyText}>
            下列五座機場中是羽田、新千歲與福岡：三座都列出販售 eSIM 方案的販賣機。五座機場都有 SIM 卡自動販賣機，也都有 Sakura Mobile 領取點（新千歲為郵局）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["機場", "SIM 卡自動販賣機", "機場販售的 eSIM", "Sakura Mobile 領取"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>五座機場</td>
                    <td style={{ fontSize: "0.85rem" }}><strong>每座都有</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>羽田第3航廈、新千歲與福岡有列出</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>五座都有；需事先訂購</strong></td>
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
            最近確認：{CHECKED_ISO}。資料來源：<SourceLinks hrefs={FIVE_SOURCES} />。新千歲的頁面沒有列出販賣機所在樓層。Sakura Mobile 在新千歲與中部國際機場的領取點為郵局櫃檯（中部僅平日）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>抵達前取得 Simbye eSIM →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 機場領取 →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>{FAQ_Q_LATE}</h2>
          <p className={styles.bodyText}>
            選擇只剩自動販賣機。在這些機場官網中，24 小時販售 SIM 卡的只有關西第1航廈的 2 台 24 小時販賣機，羽田第3航廈的 eSIM GATE 販賣機則 24 小時販售 eSIM；羽田第1、第2航廈的 SIM 卡販賣機營業到 24:00，第3航廈櫃檯 23:00 關門，2F Mobile Center 前提供 24 小時自助式 Wi-Fi 分享器租借。成田的櫃檯多數 21:00 關門，官網也沒有列出販賣機的營業時間。出發前安裝好 eSIM，就不必擔心這個問題。
          </p>

          <h2 className={styles.sectionTitle}>手機不支援 eSIM 怎麼辦？</h2>
          <p className={styles.bodyText}>
            這時應購買實體 SIM 卡或租借分享器，事先預訂會比抵達後才看櫃檯是否營業更穩妥。{" "}
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Sakura Mobile
            </a>{" "}
            提供成田、羽田、關西與福岡櫃檯，以及新千歲與中部國際機場郵局的機場領取服務。多人都需要行動數據時，租用 WiFi 分享器整體可能更便宜，機場領取櫃檯與每日價格見{" "}
            <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本 WiFi 分享器租借</Link>，兩者怎麼選見{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>日本 SIM 卡與 eSIM 比較（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            只提供數據服務的 SIM 卡都沒有門號：機場櫃檯販售的可通話 eSIM 請見{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" style={linkStyle}>
              外國人申辦日本門號（英文）
            </Link>
            。來日本留學？{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={linkStyle}>
              留學生日本 SIM 卡（英文）
            </Link>{" "}
            說明在留卡登記地址後，申辦月租方案需要準備什麼。
          </p>
        </section>

        <FaqList items={faqItems} />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>不用到機場櫃檯排隊</h2>
            <p className={styles.ctaBannerDesc}>
              在家安裝日本 eSIM，抵達時即可使用，{ESIM_FROM} 起。
            </p>
            <div className={styles.pickCtaRow}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                取得 Simbye eSIM →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
