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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  tokyoDisneyOneDayPassport,
  tokyoDisneySeaSameDayCards,
  tokyoDisneyTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, monthLabel } from "../../../../lib/i18n";

// Traditional Chinese edition of /guides/attractions/tokyo-disneysea-tickets, as of 2026-12-12 (task
// jtk-20261212-TR01). Same answer, quick answer, five question sections with five tables, CTAs, same-day
// cards, hotel block, trip-prep, eSIM card, five FAQ, related cards and banner as the English page, in the
// same order. Every price, date, closure and source is the English page's (Tokyo Disney Resort's own pages,
// read 6 Dec 2026); nothing added and no first-hand claims. Area, attraction, show and Premier Access names
// are the resort's own Traditional Chinese names (tokyodisneyresort.jp/tc/tds/attraction.html and
// /tc/tdr/guide/app_service/disneypremieraccess.html, read 12 Dec 2026). Title term: 東京迪士尼海洋門票
// (Taiwan / Hong Kong queries 東京迪士尼海洋 門票 價格、購買).
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-disneysea-tickets";
const LAST_CHECKED = "2026-12-06";
const CAL_URL = "https://www.tokyodisneyresort.jp/tc/ticket/index.html";
const CAL_DEC_URL = "https://www.tokyodisneyresort.jp/en/ticket/index/202612/";
const ATTR_URL = "https://www.tokyodisneyresort.jp/tc/tds/attraction.html";
const DPA_URL = "https://www.tokyodisneyresort.jp/tc/tdr/guide/app_service/disneypremieraccess.html";
const FS_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/6838947bb5f9218ff51a969e/";
const VALIDITY_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";
const CHANGE_URL = "https://www.tokyodisneyresort.jp/en/ticket/change/howto.html";
const TICKET_URL = klookFor(tokyoDisneyOneDayPassport.url, LOCALE);

const TITLE = "東京迪士尼海洋門票 2026：價格、購買方式與最便宜日期";
const DESC =
  "東京迪士尼海洋門票價格：成人一日護照依日期 ¥8,900–¥12,400（官方）。2 個月前開賣的購票方式、夢幻泉鄉、最便宜的日期與暫停開放設施。";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Price by date, adult / junior (12–17) / child (4–11). First row is the answer. */
const priceRows: ReactNode[][] = [
  ["結論：2026 年 12 月 6 日至 2027 年 4 月 3 日的所有日期", "¥8,900–¥12,400", "¥7,400–¥10,200", "¥5,300–¥5,900", "依日期而定"],
  ["2026 年 12 月平日（7–11 日、14–18 日、21–23 日）", "¥10,900", "¥9,000", "¥5,600", "販售中"],
  ["12 月週日（6、13、20 日）、24 日及 27–31 日", "¥11,900", "¥9,800", "¥5,900", "販售中"],
  ["12 月 12、19、25、26 日（最高價）", "¥12,400", "¥10,200", "¥5,900", "販售中"],
  ["2027 年 1 月 1–3 日", "¥11,900", "¥9,800", "¥5,900", "販售中"],
  ["1 月 6–8 日（最低價）", "¥8,900", "¥7,400", "¥5,300", "販售中"],
  ["1–3 月平日（含 1 月 4、5、11 日）", "¥9,900", "¥8,200", "¥5,600", "2 月 6 日以前販售中；之後的日期每天日本時間 14:00 開賣"],
  ["1–3 月週末，以及 3 月 20–26 日", "¥10,900", "¥9,000", "¥5,600", "2 月 6 日以前販售中；之後的日期每天日本時間 14:00 開賣"],
  ["3 月 27 日至 4 月 3 日（春假）", "¥11,900", "¥9,800", "¥5,900", "尚未開賣"],
];

/** Where to buy. First row is the recommendation. */
const buyRows: ReactNode[][] = [
  [
    "推薦：官方網站或 App",
    "每天日本時間 14:00 起，開賣 2 個月後同一天的門票",
    "有效期限內可於線上免費改日期；因個人因素不予退款",
    "購買日起 1 年後的同一天",
  ],
  [
    "官方授權的海外線上旅行社（例如 Klook）",
    "購票管道已上架的日期；中文結帳、可用海外信用卡",
    "透過購票管道，依其條款辦理",
    "入園日起 1 個月後的同一天",
  ],
  ["東京迪士尼海洋入口", "不售票，沒有門票無法入園", "—", "—"],
];

/** The eight areas and the headline rides in each, from the official attraction list. */
const areaRows: ReactNode[][] = [
  ["夢幻泉鄉（最新園區）", "安娜與艾莎的冰雪之旅、樂佩公主天燈盛會、小飛俠夢幻島歷險記、奇妙仙子妙妙小車", "已入園的遊客都能進入；排隊或使用迪士尼尊享卡搭乘"],
  ["地中海港灣（入口一帶）", "翱翔：夢幻奇航、威尼斯貢多拉遊船、港灣上的表演", "翱翔是開園後遊客最先湧向的另一項設施"],
  ["美國海濱", "玩具總動員瘋狂遊戲屋、驚魂古塔（2027 年 1 月 13 日至 3 月 31 日為「Level 13」版本）", "兩項都適用迪士尼尊享卡"],
  ["發現港", "海底巡遊艇：尼莫＆好友的海洋世界、迪士尼海洋電氣化鐵路", "電氣化鐵路 2027 年 1 月 8 日至 2 月 10 日暫停開放"],
  ["失落河三角洲", "印第安納瓊斯冒險旅程：水晶骷髏頭魔宮、忿怒雙神", "忿怒雙神 2027 年 3 月 17 日至 4 月 10 日暫停開放"],
  ["阿拉伯海岸", "辛巴達傳奇之旅、神燈劇場", "神燈劇場 2026 年 12 月 8–22 日暫停開放"],
  ["美人魚礁湖", "旋轉海藻杯、河豚氣球競賽、艾莉兒遊樂場（室內）", "適合幼兒的園區；艾莉兒遊樂場 2027 年 1 月 5 日至 2 月 15 日暫停開放"],
  ["神祕島（火山內）", "地心探險之旅、海底兩萬哩", "地心探險之旅 2027 年 1 月 8 日至 3 月 8 日暫停開放"],
];

/** Disney Premier Access at DisneySea, per person per access. First row is the answer. */
const dpaRows: ReactNode[][] = [
  ["結論：先用免費的預約排隊卡（Standby Pass）或排隊；只為最想搭的一項付費", "¥0–¥2,500", "在 App 購買；每張園區門票一次只能持有一張"],
  ["安娜與艾莎的冰雪之旅", "¥2,500", "夢幻泉鄉"],
  ["翱翔：夢幻奇航", "¥2,500", "地中海港灣"],
  ["樂佩公主天燈盛會／小飛俠夢幻島歷險記", "各 ¥2,000", "夢幻泉鄉"],
  ["玩具總動員瘋狂遊戲屋／地心探險之旅", "各 ¥2,000", "地心探險之旅 2027 年 1 月 8 日至 3 月 8 日暫停開放"],
  ["驚魂古塔／忿怒雙神／印第安納瓊斯冒險旅程", "各 ¥1,500", "—"],
  ["表演：堅信！～夢想之海～、舞動全球！、夢想起飛", "各 ¥2,500", "指定編號的觀賞位置"],
];

/** Closures that change a 2026–27 visit. First row is the answer. */
const closureRows: ReactNode[][] = [
  ["結論：想搭到所有熱門設施，請在 2027 年 1 月 8 日前或 3 月 8 日後造訪", "今年冬天暫停開放數週的熱門設施只有地心探險之旅"],
  ["神燈劇場", "2026 年 12 月 8–22 日"],
  ["艾莉兒遊樂場", "2027 年 1 月 5 日至 2 月 15 日"],
  ["地心探險之旅", "2027 年 1 月 8 日至 3 月 8 日"],
  ["迪士尼海洋電氣化鐵路（兩站）", "2027 年 1 月 8 日至 2 月 10 日"],
  ["忿怒雙神", "2027 年 3 月 17 日至 4 月 10 日"],
  ["辛巴達傳奇之旅", "2027 年 3 月 17 日至 4 月 16 日"],
  ["安娜與艾莎的冰雪之旅", "2027 年 4 月 7–30 日"],
  ["翱翔：夢幻奇航", "2027 年 4 月 10–11 日"],
  ["縮短開園時間（9:00–18:30）", "2027 年 1 月 22 日、2 月 5 日、2 月 19 日、3 月 5 日（1 月 28 日營業至 19:00）"],
];

const faqItems: FaqItem[] = [
  {
    q: "東京迪士尼海洋門票多少錢？",
    a: `依東京迪士尼度假區官方價格日曆（2026 年 12 月 6 日至 2027 年 4 月 3 日），東京迪士尼海洋成人一日護照依日期為 ¥8,900–¥12,400：2026 年 12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900，1–3 月大部分平日 ¥9,900。青少年（12–17 歲）¥7,400–¥10,200，兒童（4–11 歲）¥5,300–¥5,900，3 歲以下免費。最後確認：${LAST_CHECKED}。`,
  },
  {
    q: "東京迪士尼海洋門票怎麼買？",
    a: `在東京迪士尼度假區官方網站或 App 購買，每個日期在 2 個月前每天日本時間 14:00 開賣；也可以向 Klook 等官方授權的線上旅行社購買。入口不售票，售罄的日期無法入園。官網購買的門票有效至購買日起 1 年後的同一天，可在線上免費改日期；向海外線上旅行社購買的門票有效至入園日起 1 個月後。最後確認：${LAST_CHECKED}。`,
  },
  {
    q: "夢幻泉鄉需要另外買票嗎？",
    a: `不需要。依東京迪士尼度假區的常見問題，凡是進入東京迪士尼海洋的遊客都能進入夢幻泉鄉，排隊即可搭乘園區內的設施。App 也販售迪士尼尊享卡：安娜與艾莎的冰雪之旅 ¥2,500，樂佩公主天燈盛會與小飛俠夢幻島歷險記各 ¥2,000。最後確認：${LAST_CHECKED}。`,
  },
  {
    q: "哪一天去東京迪士尼海洋最便宜？",
    a: `2027 年 1 月 6、7、8 日，成人 ¥8,900，是 2026 年 12 月至 2027 年 4 月初官方日曆上的最低價。1 月 4 日至 3 月中旬大部分平日 ¥9,900，週末 ¥10,900；12 月 12、19、25、26 日最高，為 ¥12,400。地心探險之旅於 2027 年 1 月 8 日至 3 月 8 日暫停開放。最後確認：${LAST_CHECKED}。`,
  },
  {
    q: "東京迪士尼樂園和迪士尼海洋可以一天玩完嗎？",
    a: `只買一張門票無法遊玩兩座園區。每張一日護照都指定一座園區與一個日期，購買後無法更改園區與票種，所以兩座園區需要兩張門票，通常分兩天去。兩座園區在每個日期的票價都相同。最後確認：${LAST_CHECKED}。`,
  },
];

/** The English page's same-day cards (Maihama hotel, Haneda bus, eSIM), in Traditional Chinese, on Klook's zh-TW path. */
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    label: "舞濱周邊飯店",
    ctaLabel: "在 Klook 查看舞濱飯店 →",
    kind: "飯店",
    why: "東京迪士尼海洋大部分日期開放 9:00–21:00。住在舞濱，開園時就能入園，直奔翱翔與夢幻泉鄉，夜間表演結束後也能很快回到飯店。",
  },
  {
    label: "羽田機場利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    kind: "機場巴士",
    why: "羽田機場利木津巴士的商品頁將東京迪士尼度假區列為停靠地點之一，抵達當天就能帶著行李直接到度假區。",
  },
  {
    label: "Klook 日本網卡（eSIM）",
    ctaLabel: "在 Klook 查看網卡方案 →",
    kind: "eSIM",
    why: "迪士尼尊享卡、預約排隊卡與行動點餐都在園內的東京迪士尼度假區 App 使用，整天都需要行動數據。",
  },
];
const sameDayCards: KlookSameDayCard[] = tokyoDisneySeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]));

/** The English page's remaining trip-prep items (Urayasu hotels, Narita bus), in Traditional Chinese. */
const tripPrepItems = [
  withKlookLocale(tokyoDisneyTripPrep[1], LOCALE, {
    label: "浦安／新浦安飯店",
    ctaLabel: "在 Klook 查看浦安飯店 →",
    why: "再遠一站，但通常比度假區旁的飯店便宜，這一帶許多飯店有免費接駁車到園區入口；缺點是要配合接駁車的時刻表，而不是搭單軌電車。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[3], LOCALE, {
    label: "成田機場利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    why: "從成田入境的話，同一家利木津巴士業者可載著託運行李前往東京市區的飯店與車站站牌；各路線目的地不同，購票前請確認所選日期的停靠站。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京迪士尼海洋門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

export default function ZhTwTokyoDisneySeaTicketsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "東京迪士尼海洋一日護照",
              description: DESC,
              brand: "Tokyo Disney Resort",
              currency: "JPY",
              lowPrice: 5300,
              highPrice: 12400,
              offerCount: 3,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            東京迪士尼海洋門票 2026：{" "}<br />價格、購買方式與最便宜日期
          </h1>
          <p className={styles.heroSubtitle}>
            到 2027 年 4 月初每個日期的東京迪士尼海洋一日護照價格、購票管道、夢幻泉鄉的規定，以及哪幾天最便宜、那幾天有哪些設施暫停開放。
          </p>
          <div className={styles.heroBadges}>
            {["官方價格日曆", "夢幻泉鄉入園規定", "2026–27 年設施暫停開放"].map((t) => (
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
            <strong>東京迪士尼海洋一日護照成人 ¥8,900–¥12,400</strong>，依東京迪士尼度假區官方票價日曆，票價因入園日期而異：2026 年 12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900，1–3 月大部分平日 ¥9,900（青少年 ¥7,400–¥10,200，兒童 ¥5,300–¥5,900）。
            <strong>門票只在線上販售</strong>：在官方網站或 App 於入園日 2 個月前的日本時間 14:00 起購買，或透過 Klook 等官方授權的售票平台購票；入口不售票。夢幻泉鄉不需另外買票：所有已入園的遊客皆可進入夢幻泉鄉，並排隊搭乘遊樂設施，也可以付 ¥2,000–¥2,500 購買迪士尼尊享卡。價格、開賣時間與規定皆於 {LAST_CHECKED} 在度假區官方頁面確認。
          </p>
          <p className={styles.bodyText}>
            本頁只談東京迪士尼海洋。兩座園區共通的規定（票種、有效期限、改日期、指定日期票與未指定日期票）請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              東京迪士尼門票
            </Link>
            ，想提早入園的旅客可參考的住宿選擇請看{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en" style={linkStyle}>
              東京迪士尼飯店（英文）
            </Link>
            。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人一日護照</p>
                <p className={styles.verdictStatValue}>依日期 ¥8,900–¥12,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>開賣時間</p>
                <p className={styles.verdictStatValue}>2 個月前，日本時間 14:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>夢幻泉鄉</p>
                <p className={styles.verdictStatValue}>門票已包含；排隊或尊享卡 ¥2,000–¥2,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜的日期</p>
                <p className={styles.verdictStatValue}>2027 年 1 月 6–8 日，¥8,900</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>先決定日期（價格與暫停開放的設施都取決於日期），在 2 個月前開賣時購票，入園前先在手機安裝 App；迪士尼尊享卡、預約排隊卡與行動點餐都在 App 裡使用。如果官網不接受您的海外信用卡，Klook 是提供中文結帳的官方授權購票管道。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看東京迪士尼海洋門票 →
              </KlookLink>
            </div>
            <KlookSameDayCards
              heading="迪士尼海洋當天一起訂：飯店、機場巴士、eSIM"
              cards={sameDayCards}
              locale={LOCALE}
              footnote={
                <>
                  迪士尼飯店、官方飯店，以及哪些飯店可提早進入東京迪士尼海洋，請看{" "}
                  <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en">東京迪士尼飯店（英文）</Link>的比較。
                </>
              }
            />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>2026–27 年東京迪士尼海洋門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人一日護照依日期 ¥8,900–¥12,400。度假區採浮動票價，東京迪士尼樂園在同一日期的票價也相同。傍晚入園的票比較便宜：After 5 護照（平日 17:00 起）12 月平日成人 ¥6,600，After 3 護照（週末及假日 15:00 起）12 月週末 ¥9,500–¥9,900。
          </p>
          <Table head={["日期（東京迪士尼海洋）", "成人（18 歲以上）", "青少年（12–17 歲）", "兒童（4–11 歲）", "販售狀態"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最後確認：{LAST_CHECKED}</strong>。出處：<Source href={CAL_URL}>tokyodisneyresort.jp/tc/ticket/</Source>{" "}
            以及 <Source href={CAL_DEC_URL}>/en/ticket/index/202612/</Source> 至 2027 年 3 月的每月票價日曆（2026 年 12 月 6 日下午 2:20 的資料）。3 歲以下免費。2027 年 2 月 7 日以後的日期雖已顯示價格，但會在 2 個月前的日本時間 14:00 逐日開賣；票價由度假區訂定，可能變動。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              向官方授權管道購買：在 Klook 查看迪士尼海洋一日護照 →
            </KlookLink>
          </div>
        </section>

        {/* Q2 — how to book */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票方式</span>
          <h2 className={styles.sectionTitle}>東京迪士尼海洋門票怎麼買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只能線上購票：官方網站或 App 每天日本時間 14:00 開賣 2 個月後的日期，也可以向 Klook 等官方授權的線上旅行社購買。入口完全不售票，度假區說明售罄的日期無法入園；不過售罄的門票可能不經通知再度開放販售。
          </p>
          <Table head={["購票管道", "開賣時間／方式", "改期與退款", "有效期限"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最後確認：{LAST_CHECKED}</strong>。出處：<Source href={CAL_URL}>販售時程</Source>、
            <Source href={VALIDITY_URL}>有效期限常見問題</Source>與<Source href={CHANGE_URL}>園區門票變更</Source>
            （tokyodisneyresort.jp）。東京 14:00 是倫敦 05:00、洛杉磯前一天 13:00。兩座園區的完整規定請看
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              東京迪士尼門票指南
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看迪士尼海洋可購買日期 →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" areas={["disneyResort", "maihama", "tokyoStation"]} locale={LOCALE} />

        {/* Q3 — areas and Fantasy Springs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>園區</span>
          <h2 className={styles.sectionTitle}>東京迪士尼海洋有哪些園區？夢幻泉鄉需要另外買票嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            共有八個主題園區，夢幻泉鄉是其中之一，不需另外買票。依東京迪士尼度假區的常見問題，凡是進入東京迪士尼海洋的遊客都能進入夢幻泉鄉，排隊即可搭乘；四項遊樂設施中有三項可購買迪士尼尊享卡。東京迪士尼海洋 25 週年「Sparkling Jubilee」活動持續到 2027 年 3 月 31 日。
          </p>
          <Table head={["園區", "主要設施", "2026–27 年注意事項"]} rows={areaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最後確認：{LAST_CHECKED}</strong>。出處：<Source href={ATTR_URL}>東京迪士尼海洋遊樂設施</Source>
            （園區、開放時間、暫停開放）與<Source href={FS_FAQ_URL}>夢幻泉鄉常見問題</Source>（2026 年 8 月 31 日更新）。夢幻泉鄉的三間餐廳只接受迪士尼行動點餐（Disney Mobile Order）。
          </p>
        </section>

        {/* Q4 — best days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>造訪日期</span>
          <h2 className={styles.sectionTitle}>2026–27 年哪幾天去東京迪士尼海洋最好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            以價格來看，是 2027 年 1 月 6–8 日（¥8,900），其次是 1 月至 3 月中旬 ¥9,900 的平日。度假區不公布人潮預測，但官方日曆上 12 月的週六與聖誕節（¥12,400）、新年與春假（¥11,900）票價最高。決定冬季日期前請先確認暫停開放的設施：地心探險之旅於 2027 年 1 月 8 日至 3 月 8 日暫停開放。
          </p>
          <Table head={["暫停開放或變更", "日期"]} rows={closureRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最後確認：{LAST_CHECKED}</strong>。出處：<Source href={ATTR_URL}>東京迪士尼海洋遊樂設施（暫停開放設施）</Source>，以及
            <Source href={CAL_DEC_URL}>官方門票日曆</Source>上各日期的開園時間。一般開園時間為 9:00–21:00。暫停開放由度假區決定，可能增加或調整。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起訂"
          heading="去迪士尼海洋之前還要訂什麼"
          intro="遠一站、比較便宜的飯店區，以及從成田入境時的機場巴士。打開商品頁查看您所選日期的價格。"
          items={tripPrepItems}
          locale={LOCALE}
        />

        {/* Q5 — the day itself */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>入園當天</span>
          <h2 className={styles.sectionTitle}>迪士尼海洋的迪士尼尊享卡多少錢？值得買嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            每人每次 ¥1,500–¥2,500，門票以外另計：安娜與艾莎的冰雪之旅和翱翔：夢幻奇航 ¥2,500，樂佩公主、小飛俠、玩具總動員瘋狂遊戲屋與地心探險之旅 ¥2,000。在東京迪士尼度假區 App 購買，每張園區門票一次只能購買一張（下一張可在 60 分鐘後或指定時段開始後購買，以較早者為準），數量有限，付款後無法取消或變更。
          </p>
          <Table head={["迪士尼尊享卡", "每次價格", "園區／備註"]} rows={dpaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最後確認：{LAST_CHECKED}</strong>。出處：<Source href={DPA_URL}>迪士尼尊享卡</Source>
            （tokyodisneyresort.jp）。3 歲以下孩童與已購買的成人同行可免費使用。沒有 App 或信用卡的遊客，可在來賓服務所等園內設施購買。
          </p>
        </section>

        <BookingEsimCard lead="迪士尼尊享卡、預約排隊卡與行動點餐都在園內的東京迪士尼度假區 App 使用，從入園時起就需要行動數據。" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            要把迪士尼海洋排進較長的行程嗎？它會占用
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en" style={linkStyle}>東京三天行程（英文）</Link>
            的一整天；親子旅行可在
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>東京親子行程（英文）</Link>
            與迪士尼樂園比較。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="東京迪士尼海洋門票常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選" },
            { href: "/guides/attractions/tokyo-disney-hotels", title: "東京迪士尼飯店 2026：16 間迪士尼、官方與合作飯店（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（英文）" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "東京親子行程（英文）" },
            { href: "/zh-tw/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格一覽" },
            { href: "/guides/attractions/klook-vs-kkday-japan", title: "Klook 與 KKday 日本比較 2026（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先選日期，再訂住宿</h2>
            <p className={styles.ctaBannerDesc}>
              迪士尼海洋的門票在 2 個月前的日本時間 14:00 開賣。住在舞濱，9:00 開園時走一小段路就到。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                迪士尼海洋門票 →
              </KlookLink>
              <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                舞濱飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
