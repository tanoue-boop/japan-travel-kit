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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  fukuokaStayAreas,
  klookEsim,
  jrKyushuPassTripPrep,
  jrKyushuRailPass,
  jrKyushuSameDayCards,
  yufuinBeppuNoMoriTour,
  nagasakiSmallGroupDayTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: JR九州鐵路周遊券 — JR Kyushu's own Traditional Chinese pages
// (jrkyushu.co.jp/chinese/railpass/railpass.html, "JR九州鐵路周遊券 > 用戶優惠") with the areas
// 全九州版 / 北部九州版 / 南部九州版; funtime.com.tw writes "北九州" for the northern pass, which
// the description carries once.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR九州鐵路周遊券 2026：北部九州、全九州、南部九州價格（10/1 後不變）";
const H1 = "JR九州鐵路周遊券 2026：10 月 1 日後全九州版、北部九州版與南部九州版價格";
const DESC =
  "JR九州鐵路周遊券 2026 年 10 月 1 日後價格：北部九州版（北九州 JR Pass）3 天 ¥15,000、全九州版 3 天 ¥22,000、南部九州版 ¥12,000，皆未調整；調漲的只有全國版 JR Pass。";

const CHECKED_ISO = "2026-12-01";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";
const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HAKATA_HOTELS_URL = klookFor(fukuokaStayAreas[1].url, LOCALE);
const YUFUIN_TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const NAGASAKI_TOUR_URL = klookFor(nagasakiSmallGroupDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：三種周遊券（JR 九州官方列表）。第一列是建議。 */
const priceRows = [
  {
    pass: "建議：福岡 → 由布院 → 別府（加長崎）= 北部九州版",
    days: "3 天",
    adult: "¥15,000",
    online: "¥14,000",
    child: "¥7,500",
    area: "加入鹿兒島中央或宮崎就需要全九州版",
  },
  {
    pass: "北部九州版（福岡、由布院、長崎）",
    days: "3 天 / 5 天",
    adult: "¥15,000 / ¥17,000",
    online: "¥14,000 / ¥16,000",
    child: "¥7,500 / ¥8,500",
    area: "福岡、佐賀、長崎、大分（由布院、別府）與熊本；九州新幹線僅限博多–熊本",
  },
  {
    pass: "全九州版（博多 ⇄ 鹿兒島中央）",
    days: "3 天 / 5 天 / 7 天",
    adult: "¥22,000 / ¥24,000 / ¥26,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
    child: "¥11,000 / ¥12,000 / ¥13,000",
    area: "JR 九州所有路線（含下關），九州新幹線博多–鹿兒島中央全線",
  },
  {
    pass: "南部九州版",
    days: "3 天",
    adult: "¥12,000",
    online: "¥11,000",
    child: "¥6,000",
    area: "熊本與大分以南的熊本、大分、宮崎與鹿兒島；九州新幹線僅限熊本–鹿兒島中央",
  },
];

/** 表：有什麼變化。第一列是結論。 */
const changeRows = [
  { pass: "2026 年 10 月 1 日：JR九州鐵路周遊券不變", before: "—", after: "自 2025 年 4 月 1 日起同一價格", change: "調漲的只有全國版 JR Pass（7 天 ¥50,000 → ¥53,000）" },
  { pass: "北部九州版 3 天", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "北部九州版 5 天", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "全九州版 3 天", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "全九州版 5 天", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "全九州版 7 天", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "南部九州版 3 天", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** 表：2026 年 10 月 1 日的周遊券與全九州版 3 天。第一列是建議。 */
const aouRows = [
  {
    item: "建議",
    aou: "只有帶兒童時較便宜：成人 1 名 + 兒童 1 名 ¥26,000",
    krp: "成人較便宜（每人 ¥22,000），而且只有這張含免費指定席；成人 1 名 + 兒童 1 名 ¥33,000",
  },
  { item: "成人 / 兒童", aou: "¥23,000 / ¥3,000（兒童須與成人同行）", krp: "¥22,000 / ¥11,000（線上購票 ¥21,000）" },
  { item: "有效期間", aou: "連續 3 天，2026 年 10 月 1 日至 12 月 24 日使用", krp: "連續 3 天，全年" },
  { item: "列車", aou: "JR 九州所有路線，含九州新幹線與西九州新幹線", krp: "JR 九州所有路線，含九州新幹線與西九州新幹線" },
  { item: "座位", aou: "僅限普通車廂自由席", krp: "自由席，另含不限次數的免費指定席" },
  { item: "由布院之森", aou: "✗ 全車指定席：須另購指定席特急券", krp: "✓ 免費指定席" },
  { item: "購票管道", aou: "僅限 JR 九州網路列車預約，至 2026 年 12 月 21 日", krp: "海外旅行社、JR 九州鐵路周遊券線上購票、JR 九州車站" },
];

/** 表：免費指定席。第一列是結論。 */
const seatRows = [
  { pass: "全九州版", free: "不限次數", after: "—", yufuin: "✓ 可隨意劃位" },
  { pass: "北部九州版", free: "最多 6 次", after: "每班列車另購特急券", yufuin: "✓ 每次劃由布院之森座位用掉 6 次中的 1 次" },
  { pass: "南部九州版", free: "最多 6 次", after: "每班列車另購特急券", yufuin: "✗ 不適用" },
  { pass: "在 JR 九州鐵路周遊券線上購票預先劃的座位", free: "不計入 6 次", after: "每區間 ¥1,000（D&S 列車 ¥1,500）", yufuin: "付費 KRP Option Ticket" },
];

/** 表 2：JR 九州一般單程票價，也就是周遊券的比較對象。 */
const fareRows = [
  { route: "博多 → 鹿兒島中央（九州新幹線）", regular: "¥11,950", ret: "¥23,900", online: "¥11,200（Kyushu Net Hayatoku 7）" },
  { route: "博多 → 長崎（接力海鷗號 + 海鷗號）", regular: "¥6,490", ret: "¥12,980", online: "¥3,400（Watashitachi mo Kamome Hayatoku 7）" },
  { route: "博多 → 由布院（由布院之森）", regular: "¥6,130", ret: "¥12,260", online: "¥5,600（Kyushu Net Kippu）" },
  { route: "博多 → 別府（音速號 SONIC）", regular: "¥6,910", ret: "¥13,820", online: "¥3,800（2-mai Kippu，2 張組合中的 1 張）" },
  { route: "博多 → 熊本（九州新幹線）", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800（Kyushu Net Hayatoku 7）" },
  { route: "熊本 → 鹿兒島中央（九州新幹線）", regular: "¥7,970", ret: "¥15,940", online: "¥7,440（Kyushu Net Kippu）" },
];

/** 表 3：常見行程是否划算。第一列是建議。 */
const worthRows = [
  {
    plan: "建議：3 天內博多 → 由布院 → 別府 → 博多，再加長崎來回",
    tickets: "¥26,020",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✓ 周遊券省 ¥11,020",
  },
  {
    plan: "博多 → 由布院（由布院之森）、別府 → 博多（音速號）；由布院–別府搭巴士",
    tickets: "¥13,040",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥1,960",
  },
  {
    plan: "3 至 5 天內博多 ⇄ 長崎與博多 ⇄ 由布院",
    tickets: "¥25,240",
    pass: "北部九州版 3 天 ¥15,000（5 天 ¥17,000）",
    verdict: "✓ 周遊券省 ¥8,240 以上",
  },
  {
    plan: "博多 ⇄ 鹿兒島中央來回",
    tickets: "¥23,900",
    pass: "全九州版 3 天 ¥22,000",
    verdict: "✓ 周遊券省 ¥1,900",
  },
  {
    plan: "一週：從博多來回長崎、由布院與鹿兒島",
    tickets: "¥49,140",
    pass: "全九州版 7 天 ¥26,000",
    verdict: "✓ 周遊券省 ¥23,140",
  },
  {
    plan: "熊本 ⇄ 鹿兒島中央來回",
    tickets: "¥15,940",
    pass: "南部九州版 3 天 ¥12,000",
    verdict: "✓ 周遊券省 ¥3,940",
  },
  {
    plan: "只有博多 ⇄ 長崎來回",
    tickets: "¥12,980",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥2,020",
  },
  {
    plan: "只有博多 ⇄ 由布院來回",
    tickets: "¥12,260",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥2,740",
  },
];

/** 表 4：各版本可搭的列車（依 JR 九州列示）。 */
const coverageRows = [
  {
    service: "九州新幹線（瑞穗號、櫻花號、燕子號）",
    all: "✓ 博多–鹿兒島中央",
    north: "△ 僅限博多–熊本",
    south: "△ 僅限熊本–鹿兒島中央",
  },
  { service: "西九州新幹線（海鷗號，往長崎）", all: "✓", north: "✓", south: "✗" },
  { service: "由布院之森、音速號與大部分特急", all: "✓", north: "✓", south: "✗（僅少數，例如 阿蘇BOY!、A列車、九州橫斷特急）" },
  { service: "免費指定席", all: "不限次數", north: "最多 6 次", south: "最多 6 次" },
  { service: "山陽新幹線博多–小倉", all: "✗", north: "✗", south: "✗" },
  { service: "觀光列車 36+3", all: "綠色車廂（Green Car），須加價", north: "綠色車廂（Green Car），須加價", south: "綠色車廂（Green Car），須加價" },
  { service: "九州七星號（Seven Stars）、或る列車、KANPACHI ICHIROKU", all: "✗", north: "✗", south: "✗" },
  { service: "JR 九州巴士、福岡市地下鐵、其他鐵路公司", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年 JR九州鐵路周遊券多少錢？",
    a: "全九州版 3 天 ¥22,000、5 天 ¥24,000、7 天 ¥26,000；北部九州版 3 天 ¥15,000、5 天 ¥17,000；南部九州版 3 天 ¥12,000（JR 九州，2026 年 12 月 1 日確認；6 至 11 歲兒童半價）。這些價格自 2025 年 4 月 1 日起適用，JR 九州自己的鐵路周遊券線上購票每種都便宜 ¥1,000。",
  },
  {
    q: "JR九州鐵路周遊券可以搭由布院之森嗎？",
    a: "可以，全九州版與北部九州版都能搭，南部九州版不適用。由布院之森全車指定席：全九州版可免費不限次數劃位，北部九州版則用掉 6 次免費指定席中的 1 次。不用周遊券的話，博多到由布院依 JR 九州一般指定席票價單程 ¥6,130。",
  },
  {
    q: "JR九州鐵路周遊券在 2026 年 10 月 1 日漲價了嗎？",
    a: "沒有。2026 年 10 月 1 日的價格調整是 JR 集團於 2026 年 4 月 9 日公布的全國版 Japan Rail Pass（7 天 ¥50,000 → ¥53,000）。JR九州鐵路周遊券維持 2025 年 4 月 1 日訂定的價格：3 天的北部九州版 ¥15,000、全九州版 ¥22,000。",
  },
  {
    q: "北部九州版周遊券划算嗎？",
    a: "3 天內同時去由布院或別府並來回長崎就划算：博多 → 由布院 → 別府 → 博多加上博多 ⇄ 長崎，依 JR 九州一般票價為 ¥26,020，周遊券為 ¥15,000。若只走由布院與別府一圈（JR 區間 ¥13,040），按區間單獨購票比較便宜。",
  },
  {
    q: "官方的 JR九州鐵路周遊券在哪裡買？",
    a: "可在 JR 九州自己的 JR KYUSHU RAIL PASS 線上購票（比車站價格便宜 ¥1,000）、九州的 JR 九州售票櫃檯，或 JR 九州列出的海外旅行社購買，包括 JTB、日本旅行（Nippon Travel Agency）、JALPAK、KKday、Klook 與 Ctrip。只限持外國護照、以短期停留身分入境的旅客使用。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "博多站周邊飯店",
    kind: "飯店",
    ctaLabel: "查看博多飯店 →",
    why: "九州新幹線、往長崎的接力海鷗號與由布院之森都從博多發車。",
  },
  {
    label: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    kind: "一日遊",
    ctaLabel: "查看由布院、別府一日遊 →",
    why: "如果從福岡出發只去由布院與別府，一天的巴士行程可能比 3 天周遊券便宜。",
  },
  {
    label: "福岡出發長崎小團一日遊",
    kind: "一日遊",
    ctaLabel: "查看長崎一日遊 →",
    why: "8:00 從博多站出發，約 18:00 返回：原爆資料館、和平公園與哥拉巴園。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周遊券網站劃位、查詢兌換處開放時間都要上網，抵達當天就需要行動數據。",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR九州鐵路周遊券（北部九州版、南部九州版、全九州版）",
    ctaLabel: "查看 JR九州周遊券 →",
    why: "JR 九州將 Klook 列為周遊券的海外販售管道之一。算過行程、確認周遊券較划算後再購買，並在商品頁確認兌換券的兌換地點。",
  },
  {
    label: "博多站周邊飯店",
    ctaLabel: "查看博多飯店 →",
    why: "北部所有使用 JR九州周遊券的行程都從博多出發：九州新幹線、往長崎的接力海鷗號與由布院之森都從這個車站發車。",
  },
  {
    label: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    ctaLabel: "查看由布院、別府一日遊 →",
    why: "如果從福岡出發只去由布院與別府，一天的巴士行程可能比 3 天周遊券便宜，購買前請比較兩者價格。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周遊券購票網站劃位、查詢兌換處開放時間都要上網，抵達福岡當天就需要行動數據。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR九州鐵路周遊券（北部九州版、南部九州版、全九州版）",
    desc: "依地區分 3、5 或 7 天，限持外國護照並蓋有短期停留戳章的旅客；Klook 的說明將博多、由布院與別府列在北部九州版範圍內",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    desc: "福岡出發的 10.5 小時併團行程。一條路線含海地獄與由布院之森列車，另一條含海地獄與竈地獄門票",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "福岡出發長崎小團一日遊",
    desc: "8:00 從博多站出發，約 18:00 返回，行程有原爆資料館、和平公園、濱町商店街與哥拉巴園",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "JR九州鐵路周遊券" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function ZhTwJrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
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
            三種周遊券並排比較、2026 年 10 月 1 日的調整改了什麼與沒改什麼，以及對照 JR 九州到由布院、別府、長崎與鹿兒島的票價，看看是否划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}確認價格`, "JR 九州官方數字", "以實際路線試算是否划算"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>北部九州版 3 / 5 天</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>全九州版 3 / 5 / 7 天</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>南部九州版 3 天</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>划算的條件</p>
                <p className={styles.verdictStatValue}>2 趟以上長程來回</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR九州鐵路周遊券</strong>（JR Kyushu Rail Pass）北部九州版 3 / 5 天 <strong>¥15,000 / ¥17,000</strong>，全九州版 3 / 5 / 7 天 <strong>¥22,000 / ¥24,000 / ¥26,000</strong>，南部九州版 3 天 <strong>¥12,000</strong>，與 2026 年 10 月 1 日之前相同（JR 九州，{CHECKED}確認）。2026 年 10 月 1 日的價格調整只調漲了全國版 Japan Rail Pass，7 天由 ¥50,000 漲到 ¥53,000；九州的周遊券上一次調漲是 2025 年 4 月 1 日，漲幅 ¥1,000 至 ¥3,000。JR 九州自己的線上購票每種都比車站便宜 ¥1,000，Klook 則以兌換券形式販售同一張周遊券。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR九州鐵路周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="與周遊券一起預訂：博多住宿、一日遊與行動數據" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>2026 年 JR九州鐵路周遊券多少錢？</h2>
          <p className={styles.bodyText}>
            依地區與天數，成人 ¥12,000 至 ¥26,000，6 至 11 歲兒童半價。福岡、由布院與別府請買<strong>北部九州版</strong>（3 天 ¥15,000、5 天 ¥17,000）；博多 ⇄ 鹿兒島中央的新幹線來回需要 ¥22,000 起的<strong>全九州版</strong>。
          </p>
          <Table head={["周遊券", "天數", "成人（車站／旅行社）", "成人（JR 九州線上購票）", "兒童（6~11 歲）", "適用範圍"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.online}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）與{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券指南</a>（2026 年 4 月 1 日版）中的線上購票價格。JR 九州另販售福岡與近郊可用的 2 天 JR KYUSHU MOBILE PASS，價格 ¥3,500。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR九州鐵路周遊券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>與周遊券同一天預訂：</strong>博多站的住宿、由布院與別府巴士一日遊或博多出發的長崎一日遊（各可取代周遊券的一天），以及途中使用列車 App 與劃位所需的日本 eSIM。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多站周邊飯店 →
            </KlookLink>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              福岡出發由布院、別府一日遊 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多出發長崎一日遊 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>2025 與 2026 年的變更</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券在 2026 年 10 月 1 日有變動嗎？</h2>
          <p className={styles.bodyText}>
            沒有。JR 集團於 2026 年 4 月 9 日公布的 2026 年 10 月 1 日價格調整，對象是全國版 <strong>Japan Rail Pass</strong>（普通車廂 7 / 14 / 21 天 ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000）。JR九州鐵路周遊券維持 JR 九州在 <strong>2025 年 4 月 1 日</strong>訂定的價格，當時每一種都調漲 ¥1,000 至 ¥3,000。2026 年 10 月 1 日另外推出一張日本國內用的周遊券<strong>「九州であおう」乘車周遊券</strong>：3 天 ¥23,000 可搭 JR 九州所有路線，只能坐自由席，販售至 2026 年 12 月 21 日。
          </p>
          <Table head={["周遊券（成人）", "2025 年 4 月 1 日以前", "現在", "變動"]}>
            {changeRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td className={styles.tdPrice}>{row.after}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            2026 年 10 月 1 日的周遊券與全九州版 3 天比較：
          </p>
          <Table head={["", "「九州であおう」周遊券（2026 年 10 月 1 日至 12 月 24 日）", "全九州版 3 天"]}>
            {aouRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月調整公告</a>（{REVISION_2025}）、jrkyushu.co.jp 上的{" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>JR 集團 Japan Rail Pass 價格調整公告</a>
            （日文；JAPAN RAIL PASS 預約網站在一段期間內維持舊價格）與{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>JR 九州「九州であおう」頁面</a>（{AOU_PASS}，日文）。「九州であおう」周遊券在使用首日 1 個月前的 5:30 開始販售，最晚可在 2026 年 12 月 22 日開始使用；JR 九州每售出一張成人周遊券，就捐 ¥1,000 給熊本縣作為震災復興之用。山陽新幹線博多–小倉與博多南線不適用。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>選哪一種</span>
          <h2 className={styles.sectionTitle}>北部九州版周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            由布院、別府再加長崎來回的 3 天行程是划算的：這些 JR 區間依一般票價為 ¥26,020，北部九州版為 ¥15,000。只要路線有鹿兒島中央或宮崎，就該買<strong>全九州版</strong>（3 天 ¥22,000），光是博多 ⇄ 鹿兒島中央來回，單獨購票就要 ¥23,900。
          </p>
          <p className={styles.bodyText}>
            具體來說：行程是福岡加上長崎、由布院、別府、佐賀或熊本，選<strong>北部九州版</strong>；路線有鹿兒島或宮崎，或需要 7 天，選<strong>全九州版</strong>；只有從熊本或鹿兒島出發、只在南部移動時才選<strong>南部九州版</strong>，它到不了博多，可搭的特急也只有少數。
          </p>
          <p className={styles.bodyText}>
            兩種較小的周遊券以熊本為界。熊本以北，包括往長崎的海鷗號與由布院之森，屬於北部九州版；熊本以南，也就是往鹿兒島中央的新幹線，屬於南部九州版。從博多一路搭到鹿兒島需要全九州版。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR九州周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            3 至 5 天內有兩趟長程來回就划算；只有一趟一日遊，或只走由布院與別府一圈則不划算。下表以 JR 九州一般票價（車票加指定席，一般期間）加總多數旅客規劃的行程；由布院–別府通常搭巴士，不計入。
          </p>
          <Table head={["您的行程", "單獨購票", "周遊券", "結果"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice}>{row.tickets}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            上述合計所用的單程票價（未註明者從博多出發）：
          </p>
          <Table head={["區間（單程）", "一般票價", "來回", "JR 九州線上票價"]}>
            {fareRows.map((row) => (
              <tr key={row.route}>
                <td className={styles.tdProvider}>{row.route}</td>
                <td className={styles.tdPrice}>{row.regular}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}（{FARE_SOURCE}）。一般票價依{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月票價調整指南</a>
            計算，該指南列出每種線上車票相對於一般期間成人一般指定席票價的優惠金額。線上票價有張數限制，部分須在 3 天或 7 天前購買。兒童半價。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>付款之前，</strong>先確認兩件票價以外的事。未使用的周遊券，JR 九州只在使用首日之前扣除 10% 後退款，而且天數從開始日起連續計算，所以請先決定長程移動的日期。另外，如果某一段只是一趟一日遊，JR 九州自己的線上車票（到長崎 ¥3,400 起）可能直接比周遊券便宜。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州鐵路周遊券 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起預訂"
          heading="搭配 JR九州鐵路周遊券一起預訂什麼"
          intro="周遊券、博多住宿、可以取代周遊券一天的一日遊，以及行動數據。Klook 價格依日期而變，請打開商品頁查看所選日期的價格。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>JR九州周遊券可以搭哪些列車？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            適用範圍內的 JR 九州列車，包括新幹線與特急的普通車廂。最容易忽略的是不適用的部分：博多–小倉的新幹線、豪華觀光列車，以及所有非 JR 路線。
          </p>
          <Table head={["列車／服務", "全九州版", "北部九州版", "南部九州版"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.south}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>jrkyushu.co.jp</a>
            。JR 九州 2026 年 4 月的指南列出，肥薩線八代–吉松與吉松–隼人區間因豪雨停駛。北部九州版不能搭日輪號、指宿之玉手箱、海幸山幸與霧島號特急。在 JR 九州周遊券線上購票網站劃的座位不計入 6 次免費指定席，額外劃位每區間 ¥1,000（D&S 列車 ¥1,500）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新幹線</span>
          <h2 className={styles.sectionTitle}>可以搭西九州新幹線嗎？</h2>
          <p className={styles.bodyText}>
            全九州版與北部九州版可以：武雄溫泉–長崎的西九州新幹線海鷗號，以及博多–武雄溫泉的接力海鷗號特急都包括在內，接力海鷗號加海鷗號一起劃位只算 1 次指定席。南部九州版不適用。
          </p>
          <p className={styles.bodyText}>
            九州新幹線方面，全九州版可搭博多–鹿兒島中央全線，北部九州版限博多–熊本，南部九州版只限熊本–鹿兒島中央。
          </p>
          <p className={styles.bodyText}>
            每一種都不能搭屬於 JR 西日本的<strong>博多–小倉山陽新幹線</strong>，因此從大阪或廣島搭新幹線過來，到博多為止要另外買票。如果行程大多在本州，可以比較 7 天 ¥53,000 起的{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>全國版 JR Pass（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>由布院之森與座位</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券可以搭由布院之森嗎？</h2>
          <p className={styles.bodyText}>
            可以，全九州版與北部九州版都能搭由布院之森，南部九州版不行。全車都是指定席，所以要先劃位：全九州版免費不限次數，北部九州版用掉 6 次免費指定席中的 1 次。不用周遊券的話，由布院之森從博多到由布院依一般指定席票價單程 ¥6,130，JR 九州的線上車票 Kyushu Net Kippu 為 ¥5,600。2026 年 10 至 12 月的 ¥23,000「九州であおう」周遊券，若沒有另購指定席特急券就不能搭由布院之森。時刻、運行日程與劃位方式請看{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" hrefLang="en" style={linkStyle}>由布院之森列車攻略（英文）</Link>
            。
          </p>
          <Table head={["周遊券", "免費指定席", "用完免費次數後", "由布院之森"]}>
            {seatRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.free}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.after}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.yufuin}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）。免費指定席可在九州的 JR 九州售票櫃檯（Midori-no-madoguchi）或指定席售票機劃位。最該先劃位的是由布院之森：JR 九州在 1 個月前的 10:00 開放座位購票（為撰寫九州行程攻略，於 2026 年 11 月 7 日在 JR 九州網站確認）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>官方的 JR九州鐵路周遊券在哪裡買？</h2>
          <p className={styles.bodyText}>
            JR 九州透過自己的周遊券線上購票網站（比車站價格便宜 ¥1,000）、海外旅行社（列出 JTB、日本旅行（Nippon Travel Agency）、JALPAK、KKday、Klook 與 Ctrip）以及九州的 JR 九州售票櫃檯（Midori-no-madoguchi）販售。對象是持外國護照、以短期停留身分入境且居住在日本以外的旅客。搭車時請攜帶護照；周遊券只限購買者本人使用。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州鐵路周遊券 →
            </KlookLink>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              博多站周邊飯店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日遊或周遊券</span>
          <h2 className={styles.sectionTitle}>去由布院與長崎，該買周遊券還是參加一日遊？</h2>
          <p className={styles.bodyText}>
            如果由布院與別府是唯一一趟從福岡出發的行程，一天的巴士遊就能一次預訂兩個小鎮與別府地獄，不需要周遊券。路線比較請看{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>福岡出發由布院、別府一日遊攻略（英文）</Link>
            。較長的行程，{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>
            逐日試算北部九州版，{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福岡 2 天行程（英文）</Link>
            則說明為什麼市區兩天很少需要周遊券。鐵路周遊券也不能搭往唐人町的福岡市地下鐵，巨蛋旁美術館的票價、開放時間與參觀所需時間，請看{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en" style={linkStyle}>teamLab 福岡門票攻略（英文）</Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              由布院、別府一日遊 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              長崎一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在長崎縣，出發前值得先購票的有兩個：<Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>豪斯登堡（英文）</Link>與<Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>軍艦島登島行程（英文）</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            改搭巴士嗎？<Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ Pass（英文）</Link>可搭九州各地的高速巴士與路線巴士，3 天 ¥8,500 起。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            從博多搭 JR 香椎線可到海之中道，前往<Link href="/guides/attractions/marine-world-uminonakamichi-tickets" hrefLang="en" style={linkStyle}>海之中道海洋世界（英文）</Link>（成人 ¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在福岡市內，<Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>福岡觀光周遊券 Fukuoka Tourist City Pass（英文）</Link>一天內可搭巴士、鐵路、地下鐵與渡輪（¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在別府，一張<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>別府地獄巡禮（英文）</Link>門票（成人 ¥2,400）2 天內可參觀全部 7 個地獄。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            沿途景點方面，<Link href="/guides/attractions/kumamoto-castle-tickets" hrefLang="en" style={linkStyle}>熊本城（英文）</Link>成人 ¥800，長崎的<Link href="/guides/attractions/glover-garden-tickets" hrefLang="en" style={linkStyle}>哥拉巴園（英文）</Link>¥1,300。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="九州鐵路旅行接著預訂什麼"
          intro="周遊券負責火車，這些商品負責抵達之後的行程。請打開商品頁查看所選日期的目前價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：搭 JR 遊福岡、別府與長崎（英文）" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福岡 2 天行程 2026：太宰府、柳川或由布院（英文）" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福岡出發由布院與別府一日遊 2026：跟團與火車比較（英文）" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福岡森林門票 2026：價格與參觀時間（英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：7、14、21 天費用與是否划算（英文）" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到廣島新幹線（英文）" },
            { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "北海道鐵路周遊券 2026：價格與是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>兩趟長程移動，周遊券就比較划算</h2>
            <p className={styles.ctaBannerDesc}>
              從博多來回長崎與由布院，單獨購票為 ¥25,240；北部九州版鐵路周遊券 3 天 ¥15,000。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR九州鐵路周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
