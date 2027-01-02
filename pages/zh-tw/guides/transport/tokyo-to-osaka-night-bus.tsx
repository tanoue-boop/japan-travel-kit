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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { shinkansenTokyoOsaka, type KlookSameDayCard } from "../../../../lib/klook-links";
import {
  disneyAreaOsakaNightBus,
  nightBusArrivalCards,
  nightBusSameDayCards,
  nightBusTripPrep,
  tokyoOsakaBusRoute,
  vipLinerNightBusTokyoOsaka,
} from "../../../../lib/klook-links-p1204";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-night-bus) section by section as of
// 2026-12-09 (task jtk-20261209-TR01): same sections, tables, FAQ (5) and Klook CTAs in the same
// order, including the arrival-morning block added on 9 Dec. Every fare, time, date and source is
// the English page's; nothing is added.
// Title term: 東京到大阪夜行巴士 — as Taiwan / Hong Kong guides write the trip (livejapan.com/zh-tw
// a2000311 "東京去大阪夜行巴士攻略", fun-japan.jp/tw and /hk 13343 "東京至大阪的夜間巴士 / 夜行巴士").
// Stop name: 新宿高速巴士總站（Busta 新宿）, as livejapan.com/zh-tw a0002294 and our shinkansen page.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-to-osaka-night-bus";
// C01 23 Dec 2026 (first title change on this edition): GSC landed on "dream relier", "jr 夜行バス 東京 大阪"
// and "東京 から大阪 夜行バス 値段", so the title, H1, og and JSON-LD headline are one string leading with
// 東京到大阪夜行巴士比較, the lowest fare and JR's own service name Dream Relier (ドリームルリエ). Fares are the
// page's operator figures (JR Bus Kanto fare ranges, WILLER TRAVEL calendar, checked 4 Dec 2026); the
// "updated" line now sits under the H1 instead of above it.
const TITLE = "東京到大阪夜行巴士比較 2026：¥3,000起、Dream Relier";
const H1 = TITLE;
const DESC =
  "東京到大阪夜行巴士單程約 ¥3,000–¥15,000，Dream Relier 半包廂最高 ¥19,000，車程 8–10 小時。";

const CHECKED = dateLabel("2026-12-04", LOCALE);

const JRBUS_FARE_URL = "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html";
const JRBUS_TT_URL = "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf";
const JRBUS_BAG_URL = "https://www.nishinihonjrbus.co.jp/trans/express/guide/caution/";
const WILLER_SEARCH_URL = "https://travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/";
const WILLER_BAG_URL = "https://willerexpress.com/st/3/en/pc/guide/departure.php";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const VIP3_URL = "https://vipliner.biz/bus-list/vip3/?lang=ENG";
const VIP_OSAKA_URL = "https://vipliner.biz/lounge/osaka/?lang=ENG";
const VIP_NAMBA_URL = "https://vipliner.biz/lounge/namba/?lang=ENG";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const OSAKA_CASTLE_URL = "https://www.osakacastle.net/guide/";

const VIP_LINER_URL = klookFor(vipLinerNightBusTokyoOsaka.url, LOCALE);
const BUS_ROUTE_URL = klookFor(tokyoOsakaBusRoute.url, LOCALE);
const DISNEY_BUS_URL = klookFor(disneyAreaOsakaNightBus.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

/** The first morning after the bus, in the order the places open (English page, read 9 Dec 2026). */
const morningRows: { place: string; open: string; why: string; cost: string }[] = [
  {
    place: "巴士抵達",
    open: "5:59 大阪車站（JR Dream 號）；6:50 新大阪、7:10 梅田、7:30 難波（VIP Liner 3 號）",
    why: "抵達時間依班次而不同，請在營運業者的時刻表確認您搭乘的班次",
    cost: "—",
  },
  {
    place: "黑門市場（難波、日本橋）",
    open: "最早的鮮魚店 6:00（週日與國定假日公休）；多數店家 8:30–10:00",
    why: "趁市區還很安靜時，以烤海鮮與水果當早餐",
    cost: "各店家分別付款",
  },
  {
    place: "大阪 VIP Lounge（梅田）",
    open: "6:30–11:00（另有 13:00–23:30）",
    why: "可盥洗、換衣服並寄放行李箱；非 VIP Liner 乘客也可付費使用",
    cost: "休息室 1 小時＋行李寄放方案 ¥1,500",
  },
  {
    place: "VIP villa 難波",
    open: "7:00–11:00（另有 16:00–23:00）",
    why: "在難波站牌也有相同的服務",
    cost: "需付費，請見休息室頁面",
  },
  {
    place: "黑門市場服務中心（Information Center）",
    open: "9:00–18:00，每天開放",
    why: "可在免費休息區用餐，並有洗手間",
    cost: "免費",
  },
  {
    place: "大阪城天守閣",
    open: "9:00–18:00（最晚入場時間 17:30）；公園免費",
    why: "館內沒有投幣式置物櫃，售票處可代為保管行李",
    cost: "成人 ¥1,200；行李每件 ¥100（9:00–17:30）",
  },
];

type Row = { company: string; seat: string; time: string; fare: string; stops: ReactNode; booking: string };

const rows: Row[] = [
  {
    company: "JR 巴士：青春 Eco Dream 號",
    seat: "每排 4 座",
    time: "約 8 小時 30 分（東京車站 21:30 → 大阪車站 5:59）",
    fare: "依日期 ¥3,300–¥12,500（超早鳥價 ¥2,500–¥2,900，座位有限）",
    stops: "東京車站八重洲南口、新宿高速巴士總站（Busta 新宿）→ 大阪車站 JR 高速巴士總站",
    booking: "kousokubus.net，乘車日 1 個月又 1 天前的 10:00 開賣",
  },
  {
    company: "JR 巴士：Grand Dream 號",
    seat: "每排 3 座，獨立座位",
    time: "夜間，同上",
    fare: "依日期 ¥5,000–¥14,500",
    stops: "東京車站、Busta 新宿等東京各站牌 → 大阪車站",
    booking: "kousokubus.net",
  },
  {
    company: "JR 巴士：Dream Relier",
    seat: "Advance（每排 3 座）或 Precious（半包廂）",
    time: "夜間",
    fare: "Advance ¥11,000–¥15,000；Precious ¥15,000–¥19,000",
    stops: "東京、新宿 → 大阪車站",
    booking: "kousokubus.net",
  },
  {
    company: "WILLER EXPRESS",
    seat: "每排 4 座、每排 3 座、頂級 3 座",
    time: "約 8–10 小時（例：新宿 24:55 → 梅田 08:50）",
    fare: "4 座 ¥4,800–¥8,600；3 座 ¥7,000–¥8,400；最高等級座位 ¥9,400–¥14,900",
    stops: "新宿車站、池袋、東京迪士尼樂園與迪士尼海洋 → WILLER 梅田巴士總站、京都",
    booking: "WILLER TRAVEL（英文）",
  },
  {
    company: "近鐵巴士與西東京巴士",
    seat: "每排 3 座，附洗手間",
    time: "夜間（新宿 21:10 → 京都 5:00 起）",
    fare: "¥6,900–¥10,900",
    stops: "Busta 新宿 4 樓、東京 → 京都車站八條口，再前往大阪",
    booking: "WILLER TRAVEL 販售",
  },
  {
    company: "低價業者（例：JAM JAM EXPRESS）",
    seat: "每排 4 座",
    time: "夜間（迪士尼度假區 22:20 → 梅田 6:45 起）",
    fare: "¥3,000 起",
    stops: "東京八重洲巴士總站（Bus Terminal Tokyo Yaesu）、迪士尼度假區 → 梅田、難波",
    booking: "WILLER TRAVEL；行李艙限 120 cm、10 kg",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "東京到大阪夜行巴士多少錢？",
    a: `一般座位或每排 3 座的座位，依日期單程約 ¥3,000 至 ¥15,000（半包廂最高 ¥19,000）。在 WILLER TRAVEL 的搜尋結果中，12 月各晚班次的最低票價為 ¥3,000–¥8,900；JR 每排 4 座的青春 Eco Dream 號依日期 ¥3,300–¥12,500，每排 3 座的 Grand Dream 號 ¥5,000–¥14,500。週末與國定假日的夜晚最貴。確認日期：${CHECKED}。`,
  },
  {
    q: "東京到大阪夜行巴士從哪裡出發？",
    a: "大多從新宿高速巴士總站（Busta 新宿，位於新宿車站新南口的高速巴士總站）與東京車站（JR 巴士在八重洲南口，其他巴士在東京八重洲巴士總站）出發，部分班次從池袋與東京迪士尼度假區出發。在大阪則於大阪車站、梅田與難波下車。",
  },
  {
    q: "夜行巴士可以帶行李箱嗎？",
    a: "通常可放一件中型行李箱。JR 巴士每人可在行李艙放一件，長＋寬＋高須在 1.5 m 以內，大型旅行箱會被拒載。WILLER EXPRESS 最多可放兩件、每件 155 cm 以內，但雙層巴士沒有行李艙。部分低價業者限 120 cm、10 kg。",
  },
  {
    q: "夜行巴士幾點抵達大阪？",
    a: "大約 6:00 至 9:00 之間。JR 從東京車站 21:30 出發的首班 Dream 號 5:59 抵達大阪車站；VIP Liner 從 Busta 新宿 21:15 出發的班次 7:30 抵達難波；WILLER 從新宿 24:55 出發的班次 08:50 抵達梅田。抵達時間依班次而不同，請在營運業者的時刻表確認您搭乘的班次。確認日期：2026 年 12 月 9 日。",
  },
  {
    q: "搭夜行巴士抵達大阪後，一大早可以做什麼？",
    a: "先寄放行李、吃早餐，9:00 再開始觀光。梅田的大阪 VIP Lounge 6:30 開門，販售休息室 1 小時＋行李寄放方案 ¥1,500；黑門市場最早開門的鮮魚店 6:00 開門，多數店家於 10:00 前開始營業；大阪城天守閣 9:00 開館，售票處可代為保管行李，每件 ¥100。2026 年 12 月 9 日於休息室、市場與大阪城官方網站確認。",
  },
];

const arrivalCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusArrivalCards[0], LOCALE, {
    label: "大阪周遊卡",
    kind: "周遊卡 · 第一天",
    ctaLabel: "查看大阪周遊卡 →",
    why: "下車後即可搭乘地鐵與市營巴士，也能參觀大阪城天守閣（9:00 起）與搭乘道頓堀川遊船，抵達當天一張周遊卡就夠用。",
  }),
  withKlookLocale(nightBusArrivalCards[1], LOCALE, {
    label: "黑門市場與道頓堀小團美食導覽",
    kind: "導覽 · 上午",
    ctaLabel: "查看黑門市場與道頓堀導覽 →",
    why: "10:00 出發，集合地點距離難波站牌步行不遠，不必等到飯店入住時間，就能直接到市場吃早餐。",
  }),
  withKlookLocale(nightBusArrivalCards[2], LOCALE, {
    label: "大阪城與西之丸庭園徒步併團導覽",
    kind: "導覽 · 上午",
    ctaLabel: "查看大阪城徒步導覽 →",
    why: "大阪城公園在天守閣 9:00 開館前就能進入；行李寄放在飯店後，參加導覽度過抵達後的第一個上午。",
  }),
  withKlookLocale(nightBusArrivalCards[3], LOCALE, {
    label: "難波周邊飯店",
    kind: "飯店 · 抵達當天",
    ctaLabel: "查看難波飯店 →",
    why: "VIP Liner 與多家低價巴士業者都在難波設有下車處；當地飯店從早上就能寄放行李，訂房時可詢問能否提早入住。",
  }),
  withKlookLocale(nightBusArrivalCards[4], LOCALE, {
    label: "日本環球影城周邊飯店",
    kind: "飯店 · 環球影城",
    ctaLabel: "查看環球影城周邊飯店 →",
    why: "下了巴士直接去樂園：把行李箱寄放在環球城的飯店，上午就能抵達入口。",
  }),
  withKlookLocale(nightBusArrivalCards[5], LOCALE, {
    label: "關東 ⇄ 關西當日行李配送",
    kind: "行李 · 5%",
    ctaLabel: "查看當日行李配送 →",
    why: "若巴士規定行李艙每人限放一件行李，可使用這項服務：11:00 前把大行李箱交給東京的飯店，當天 21:00 前送達大阪的飯店。",
  }),
  withKlookLocale(nightBusArrivalCards[6], LOCALE, {
    label: "Klook 日本 eSIM",
    kind: "行動數據",
    ctaLabel: "查看 Klook eSIM →",
    why: "前往行李櫃檯、飯店與早上 6 點首班車的地圖，以及前一晚巴士公司寄來的乘車通知，都要用手機查看。",
  }),
];

const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusSameDayCards[0], LOCALE, {
    label: "VIP Liner 東京 – 大阪、京都夜行巴士",
    kind: "夜行巴士",
    ctaLabel: "查看 VIP Liner 夜行巴士 →",
    why: "可用英文預訂的夜行巴士：一個票價、行李艙放一件行李箱，還能省下一晚住宿費。",
  }),
  withKlookLocale(nightBusSameDayCards[1], LOCALE, {
    label: "梅田（大阪車站）周邊飯店",
    kind: "飯店 · 抵達當天",
    ctaLabel: "查看梅田飯店 →",
    why: "夜行巴士大約 6:00 至 9:00 抵達大阪車站與梅田；當地飯店可在入住前代為保管行李。",
  }),
  withKlookLocale(nightBusSameDayCards[2], LOCALE, {
    label: "東京 → 大阪新幹線車票",
    kind: "新幹線",
    ctaLabel: "查看東京 → 大阪車票 →",
    why: "若出發當天的巴士車票已售罄，搭乘希望號約 2 小時 30 分即可抵達，也沒有購票截止時間。",
  }),
  withKlookLocale(nightBusSameDayCards[3], LOCALE, {
    label: "Klook 日本 eSIM",
    kind: "行動數據",
    ctaLabel: "查看 Klook eSIM →",
    why: "Busta 新宿的乘車處編號、巴士即時位置，以及早上 6 點前往飯店的路線，都要用手機查看。",
  }),
];

const tripPrep = [
  withKlookLocale(nightBusTripPrep[0], LOCALE, {
    label: "東京 → 大阪巴士車票（各家業者）",
    ctaLabel: "比較東京 → 大阪巴士 →",
    why: "在同一頁比較多家業者在所選日期的日間與夜間巴士；週五與國定假日的夜晚，便宜的座位最先售罄。",
  }),
  withKlookLocale(nightBusTripPrep[1], LOCALE, {
    label: "東京、迪士尼地區 – 大阪夜行巴士",
    ctaLabel: "查看迪士尼地區出發的夜行巴士 →",
    why: "在東京迪士尼度假區上車，東京的最後一天可以在樂園度過，不必再回到市區。",
    guide: { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", label: "或改搭新幹線 →" },
  }),
  withKlookLocale(nightBusTripPrep[2], LOCALE, {
    label: "梅田（大阪車站）周邊飯店",
    ctaLabel: "查看梅田飯店 →",
    why: "早上 6 點抵達後，可以寄放行李箱並淋浴的地方。",
    guide: { href: "/guides/attractions/where-to-stay-in-osaka", label: "大阪住宿區域指南（英文）→" },
  }),
  withKlookLocale(nightBusTripPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "巴士公司的電子車票與乘車通知會透過電子郵件或 App 寄送，上車前就需要行動數據。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京到大阪夜行巴士" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoToOsakaNightBusPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            從東京到大阪最便宜的方式是搭夜行巴士。整理各日期的票價、該訂哪種座位，以及能否攜帶行李箱搭車。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "JR 巴士與 WILLER 官方票價", "夜間 8–10 小時"].map((t) => (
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
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>車程</p>
                <p className={styles.verdictStatValue}>約 8–10 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>12 月最低票價</p>
                <p className={styles.verdictStatValue}>¥3,000–¥8,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>改搭新幹線</p>
                <p className={styles.verdictStatValue}>¥13,870，約 2 小時 30 分</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>東京到大阪夜行巴士單程約 ¥3,000 至 ¥15,000</strong>，最貴的是 JR 的 Dream Relier（ドリームルリエ）半包廂座位，最高 ¥19,000；車程約 8 至 10 小時，大約 20:30 至 1:00 出發，6:00 至 9:00 抵達大阪。在 WILLER TRAVEL
              的搜尋結果中，12 月各晚班次的最低票價為 ¥3,000–¥8,900；JR 每排 4 座的青春 Eco Dream 號依日期 ¥3,300–¥12,500。與新幹線自由席
              ¥13,870 相比，搭<strong>夜行巴士</strong>可省下約 ¥5,000–¥10,900 以及一晚住宿費。營運業者公布的價格，確認日期：{CHECKED}。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.6rem" }}>
              <strong>抵達：</strong>JR Dream 號 5:59 抵達大阪車站，VIP Liner 從 Busta 新宿 21:15 出發的班次 7:30 抵達難波（您搭乘的班次請在營運業者的時刻表確認）。
              一早就開始營業的地方有：梅田的大阪 VIP Lounge（6:30 起，需付費，有行李寄放方案）、黑門市場最早開門的鮮魚店（6:00 起），以及可代為保管行李（每件
              ¥100）的大阪城售票處（9:00 起）。<a href="#osaka-early-morning">抵達當天早上可以做什麼</a>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>東京到大阪夜行巴士該訂哪一家？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>想睡得好就選每排 3 座，最在意價格就選每排 4 座。</strong>JR 的 Dream 號與 WILLER EXPRESS 是兩大主要業者；搭乘日期對票價的影響，遠大於選擇哪家業者，週五、國定假日與年末的夜晚最貴。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["業者", "座位類型", "車程", "票價（成人、單程）", "上車 → 下車", "購票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
                    <td style={cell}><strong>重視睡眠選每排 3 座；重視票價選每排 4 座</strong></td>
                    <td style={cell}>夜間 8–10 小時</td>
                    <td style={cell}>¥3,000 起；12 月每晚最便宜座位 ¥3,000–¥8,900</td>
                    <td style={cell}>Busta 新宿或東京車站 → 大阪車站、梅田</td>
                    <td style={cell}>週末請提早購票；JR 於 1 個月又 1 天前開賣</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.company}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.company}</td>
                      <td style={cell}>{r.seat}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.stops}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-04。資料來源：{ext(JRBUS_FARE_URL, "西日本 JR 巴士 東京 ⇔ 大阪票價")}（各座位類型目前票價）；
            {ext(JRBUS_TT_URL, "JR 巴士關東 Dream 號時刻表（PDF）")}（東京車站 21:30 → 大阪車站 5:59；乘車日 1 個月又 1 天前開賣）；
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL 東京 → 大阪搜尋")}（12 月日曆與 12 月 4 日列出的班次，營運業者票價）。票價依日期而不同，請在購票頁面確認您的日期。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 VIP Liner 夜行巴士 →
            </KlookLink>
            <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              比較東京 → 大阪巴士 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="osaka-early-morning">
          <span className={styles.sectionLabel}>抵達當天早上</span>
          <h2 className={styles.sectionTitle}>搭夜行巴士抵達大阪後，一大早可以做什麼？</h2>
          <p className={styles.bodyText}>
            <strong>先寄放行李，再吃早餐、散步，等景點 9:00 開門。</strong>夜行巴士在 5:59（JR，大阪車站）至 7:30 左右（VIP Liner，難波）之間抵達，距離下午的飯店入住時間還有好幾個小時。上午可以先到能寄放行李箱的飯店或休息室，在黑門市場吃早餐，逛逛免費開放的大阪城公園，或直接前往日本環球影城。
          </p>
        </section>

        <KlookSameDayCards
          heading="早上 6–7 點抵達大阪？前一天先訂好這些"
          cards={arrivalCards}
          adPlacement="arrival-cards"
          locale={LOCALE}
          footnote={
            <>
              抵達當天早上的安排：
              <Link href="/guides/attractions/osaka-kuromon-market-tour" style={linkStyle}>黑門市場美食導覽與營業時間（英文）</Link>、
              <Link href="/guides/attractions/usj-hotels" style={linkStyle}>日本環球影城周邊飯店（英文）</Link>，以及逐日安排的
              <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>大阪 4 天行程（英文）</Link>。
            </>
          }
        />

        <section className={styles.bodySection}>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "開放時間", "先去的理由", "費用"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
                    <td style={cell}><strong>6:30–7:00 寄放行李，9:00 起觀光</strong></td>
                    <td style={cell}>寄放行李箱、吃早餐，再去大阪城或環球影城</td>
                    <td style={cell}>前一天先訂好能寄放行李的飯店</td>
                  </tr>
                  {morningRows.map((r) => (
                    <tr key={r.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.place}</td>
                      <td style={cell}>{r.open}</td>
                      <td style={cell}>{r.why}</td>
                      <td style={cell}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-09。{ext(VIP3_URL, "VIP Liner 3 號時刻表")}（Busta 新宿 21:15 → 難波 7:30）；
            {ext(VIP_OSAKA_URL, "大阪 VIP Lounge")}；{ext(VIP_NAMBA_URL, "VIP villa 難波")}；
            {ext(KUROMON_INFO_URL, "黑門市場服務中心")}；{ext(OSAKA_CASTLE_URL, "大阪城天守閣參觀指南")}（開放時間與行李保管）；
            {ext(JRBUS_TT_URL, "JR 巴士關東 Dream 號時刻表")}。年末年始的營業時間不同；大阪城天守閣 12 月 28 日至 1 月 1 日休館。
          </p>
          <p className={styles.bodyText}>
            難波、梅田與近郊一日遊等其餘行程，整理在
            <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>大阪 4 天行程（英文）</Link>；若搭巴士抵達當天要去樂園，可依步行到入口的距離比較
            <Link href="/guides/attractions/usj-hotels" style={linkStyle}>日本環球影城飯店（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>東京到大阪夜行巴士多少錢？</h2>
          <p className={styles.bodyText}>
            <strong>約 ¥3,000 至 ¥15,000（半包廂 ¥19,000），依日期與座位而定。</strong>在 WILLER TRAVEL 的 12 月日曆上，最便宜的座位平日夜晚為 ¥3,000，年末為 ¥8,600–¥8,900；WILLER EXPRESS 自家的每排 4 座為 ¥4,800–¥8,600，最高等級的 3 座最高 ¥14,900。JR 的票價以區間公布：每排 4 座的青春 Eco Dream 號 ¥3,300–¥12,500，每排 3 座的 Grand Dream 號 ¥5,000–¥14,500，Dream Relier 半包廂座位最高 ¥19,000。因此從東京到大阪最便宜的方式，是提早購買平日夜晚的 4 座座位；JR 超早鳥價 ¥2,500–¥2,900 座位有限，且不可變更。
          </p>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-04。{ext(WILLER_SEARCH_URL, "WILLER TRAVEL 東京 → 大阪")}；{ext(JRBUS_FARE_URL, "西日本 JR 巴士票價表")}。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>巴士或新幹線</span>
          <h2 className={styles.sectionTitle}>夜行巴士和新幹線比起來划算嗎？</h2>
          <p className={styles.bodyText}>
            <strong>以花費來看划算；隔天的精神狀況則取決於您能否坐著睡好。</strong>與 ¥13,870 的新幹線自由席相比，巴士可省下約 ¥5,000–¥10,900 以及一晚住宿費，但車程 8–10 小時，抵達大阪時商店還沒開門。希望號約 2 小時 30 分，不需事先購票。票價、車程與 JR Pass 規定請見
            <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪新幹線</Link>。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "夜行巴士", "新幹線（希望號）"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
                    <td style={cell}><strong>省下 ¥5,000–¥10,900 與一晚住宿費</strong></td>
                    <td style={cell}>節省 5 小時 30 分至 7 小時 30 分的移動時間，並能睡上一整晚</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>票價</td>
                    <td style={cell}>12 月每晚最便宜座位 ¥3,000–¥8,900</td>
                    <td style={cell}>自由席 ¥13,870；指定席 ¥14,720（smartEX ¥14,520）</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>車程</td>
                    <td style={cell}>約 8–10 小時</td>
                    <td style={cell}>約 2 小時 30 分（中位數 2 小時 27 分）</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>行李</td>
                    <td style={cell}>行李艙可放一件中型行李箱（規定依業者）</td>
                    <td style={cell}>三邊合計超過 160 cm 的行李需預訂附大型行李放置區的座位</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>購票</td>
                    <td style={cell}>需要；週末便宜座位會售罄</td>
                    <td style={cell}>自由席車廂不需事先購票</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-04。{ext(SMARTEX_URL, "smartEX 自由席票價")}（東京–新大阪 ¥13,870）；指定席票價、車程與行李規定為本站於 2026 年 11 月 30 日撰寫新幹線指南時確認的內容；巴士票價來自{ext(WILLER_SEARCH_URL, "WILLER TRAVEL")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              東京 → 大阪新幹線車票 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="大阪之行的其他預訂推薦" cards={sameDayCards} locale={LOCALE} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出發地點</span>
          <h2 className={styles.sectionTitle}>東京到大阪夜行巴士從哪裡出發？</h2>
          <p className={styles.bodyText}>
            <strong>主要是 Busta 新宿與東京車站。</strong>JR 的 Dream 號從東京車站八重洲南口，以及新宿車站新南口的高速巴士總站 Busta 新宿出發；WILLER EXPRESS 在新宿車站、池袋與東京迪士尼樂園、迪士尼海洋的站牌上車；部分低價巴士使用東京八重洲巴士總站。在大阪，JR 巴士抵達大阪車站 JR 高速巴士總站，WILLER 的巴士抵達其自營的梅田巴士總站，其他巴士則抵達難波。從下車地點到飯店的交通方式請見
            <Link href="/zh-tw/guides/transport/osaka-transportation" style={linkStyle}>大阪交通指南</Link>。若要前往京都，其中許多巴士也會先停靠京都車站，請見
            <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>東京到京都交通</Link>；從京都回東京的夜行巴士與新幹線比較，請見
            <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>京都到東京新幹線</Link>。
          </p>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-04。{ext(JRBUS_TT_URL, "JR 巴士關東 Dream 號時刻表")}；{ext(WILLER_SEARCH_URL, "WILLER TRAVEL 東京 → 大阪")}（各班次的上下車地點）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEY_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              迪士尼地區出發的夜行巴士 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>夜行巴士可以帶行李箱嗎？</h2>
          <p className={styles.bodyText}>
            <strong>通常可放一件中型行李箱，購票前請先確認業者規定。</strong>行李艙由乘客共用，各家限制不同，行李箱尺寸過大，可能無法放入行李艙。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["業者", "行李艙", "尺寸限制", "隨身攜帶"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
                    <td style={cell}><strong>每人一件</strong></td>
                    <td style={cell}>長＋寬＋高 150 cm 以內</td>
                    <td style={cell}>僅限小型包包</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JR 巴士（Dream 號）</td>
                    <td style={cell}>1 件</td>
                    <td style={cell}>三邊合計 1.5 m 以內；大型旅行箱拒載</td>
                    <td style={cell}>三邊合計 1 m 以內</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER EXPRESS</td>
                    <td style={cell}>最多 2 件；雙層巴士無行李艙</td>
                    <td style={cell}>每件 155 cm</td>
                    <td style={cell}>合計 10 kg 以下</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER 平台販售的其他業者車票</td>
                    <td style={cell}>1 件</td>
                    <td style={cell}>JAM JAM EXPRESS：120 cm、10 kg</td>
                    <td style={cell}>依業者</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            最後確認：2026-12-04。{ext(JRBUS_BAG_URL, "西日本 JR 巴士乘車須知")}；{ext(WILLER_BAG_URL, "WILLER EXPRESS 行李規定")}。Klook 的 VIP Liner 商品可攜帶一件 30 kg 以下的行李箱。
          </p>
          <p className={styles.bodyText}>
            大型行李箱可用大和運輸的宅急便（TA-Q-BIN）先寄送，價格與寄件截止時間請見
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>日本行李配送指南（英文）</Link>。
          </p>
        </section>

        <KlookTripPrep
          label="出發前預訂"
          heading="搭夜行巴士去大阪前該預訂什麼？"
          intro="週五、國定假日與年末的夜晚，巴士座位最先售罄；其次是早上可以寄放行李的住宿與行動數據。Klook 價格依日期而不同，請開啟商品頁面查看所選日期的價格。"
          items={tripPrep}
        />

        <HotelStayBlock city="osaka" areas={["umeda", "namba"]} />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分" },
            { href: "/zh-tw/guides/transport/tokyo-to-kyoto", title: "東京到京都新幹線 2026：票價、車程時間與最便宜的方式" },
            { href: "/zh-tw/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA" },
            { href: "/guides/transport/japan-luggage-delivery", title: "日本行李配送 2026：宅急便價格與截止時間（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新幹線指南 2026：車票、周遊卡與新手須知（英文）" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿區域 2026：難波、梅田、新大阪比較（英文）" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>搭夜行巴士從東京到大阪</h2>
            <p className={styles.ctaBannerDesc}>
              週末便宜的座位最先售罄：先買巴士車票，再訂下車地點附近的飯店。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看夜行巴士 →
              </KlookLink>
              <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                所有東京 → 大阪巴士 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
