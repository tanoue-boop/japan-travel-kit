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
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  furanoBieiBluePondDayTour,
  japanWinterStayAreas,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/transport/hokkaido-rail-pass, as of 2026-12-08 (task
// jtk-20261207-TR03). Same sections, tables, FAQ (10) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Hokkaido, checked 3 Nov 2026);
// nothing added and no first-hand claims.
// Title term: JR 北海道鐵路周遊券. JR Hokkaido's own Traditional Chinese pages
// (jrhokkaido.co.jp/global/chinese/ticket/railpass/) write "北海道鐵路周遊券" and
// "札幌-富良野區域鐵路周遊券"; travel.yam.com and vivianexplore.tw write the same pass name and
// ask whether it is 划算.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/hokkaido-rail-pass";
const TITLE = "JR 北海道鐵路周遊券 2026：5 日 ¥22,000，價格與是否划算";
const H1 = "JR 北海道鐵路周遊券（2026）：價格、可搭乘列車與是否划算";
const DESC =
  "JR 北海道鐵路周遊券價格：預購 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000。可搭乘哪些列車、為什麼不能搭新幹線，以及哪些行程買了才划算。";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const PASS_5 = "¥22,000";
const PASS_7 = "¥28,000";
const PASS_10 = "¥37,000";

const PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const AREA_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const TRANSFER_URL = klookFor(newChitoseAirportTransfers.url, LOCALE);
const FURANO_TOUR_URL = klookFor(furanoBieiBluePondDayTour.url, LOCALE);
const SAPPORO_HOTELS_URL = klookFor(japanWinterStayAreas[6].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：JR 北海道官方價格表。 */
const priceRows = [
  { type: "連續 5 日", adultPre: PASS_5, adultStation: "¥23,000", childPre: "¥11,000", childStation: "¥11,500" },
  { type: "連續 7 日", adultPre: PASS_7, adultStation: "¥29,000", childPre: "¥14,000", childStation: "¥14,500" },
  { type: "連續 10 日", adultPre: PASS_10, adultStation: "¥38,000", childPre: "¥18,500", childStation: "¥19,000" },
];

/** 表 2：周遊券可以使用的範圍。 */
const coverageRows = [
  {
    service: "JR 北海道特急、快速與普通列車",
    allowed: "✓ 可搭乘",
    note: "普通車廂的指定席或自由席。目前特急全部是全車指定席，上車前請先領取指定席車票，不必另付費用。",
  },
  {
    service: "快速 Airport（新千歲機場 ⇄ 札幌 ⇄ 小樽）",
    allowed: "✓ 可搭乘",
    note: "機場這一段以自由席一般票價計算單程 ¥1,230，所以一抵達機場就開始用到周遊券。",
  },
  {
    service: "部分 JR 北海道巴士",
    allowed: "△ 部分路線",
    note: "JR 北海道以 PDF 列出可搭乘的路線；城際巴士與臨時巴士不包含在內。",
  },
  {
    service: "北海道新幹線（新函館北斗及以南）",
    allowed: "✗ 不可搭乘",
    note: "JR 北海道明確規定不適用。新函館北斗到東京需另購車票，一般票價 ¥23,760。",
  },
  {
    service: "綠色車廂（Green Car）",
    allowed: "✗ 需另付費",
    note: "除了周遊券，還要另付特急費用與綠色車廂費用。",
  },
  {
    service: "札幌地下鐵、路面電車、道南漁火鐵道",
    allowed: "✗ 不可搭乘",
    note: "周遊券只適用於 JR（出了 JR 驗票閘門即不適用）。在札幌市區仍需要 Kitaca／Suica 卡或地下鐵一日券。",
  },
  {
    service: "SL 冬季濕原號（SL Fuyu-no-Shitsugen，冬季蒸汽火車）",
    allowed: "✗ 指定席費用另計",
    note: "JR 北海道為這班列車另外列出指定席費用。",
  },
];

/** 表 3：計算所用的一般票價，皆為單程。 */
const fareRows = [
  { journey: "新千歲機場 → 札幌（快速 Airport，自由席）", fare: "¥1,230", note: "指定席 u-Seat 車廂 ¥2,230。" },
  { journey: "札幌 → 小樽（快速 Airport，自由席）", fare: "¥800", note: "指定席 ¥1,800。" },
  { journey: "札幌 → 旭川（特急 Lilac／Kamui）", fare: "¥5,440", note: "JR 北海道推薦行程為 1 小時 25 分鐘。" },
  { journey: "札幌 → 富良野（富良野薰衣草特快）", fare: "¥5,440", note: "僅夏季行駛，約 2 小時。旭川–富良野普通列車 ¥1,380，旭川–美瑛 ¥680。" },
  { journey: "札幌 → 登別（特急北斗 Hokuto／鈴蘭 Suzuran）", fare: "¥4,890", note: "洞爺 ¥6,690。" },
  { journey: "札幌 → 函館（特急北斗 Hokuto）", fare: "¥9,770", note: "單一區間中，對抵回周遊券票價最有幫助的一段。" },
  { journey: "札幌 → 釧路（特急大空 Ozora）", fare: "¥10,320", note: "帶廣 ¥8,120。" },
  { journey: "札幌 → 網走（特急鄂霍次克 Okhotsk）", fare: "¥10,870", note: "冬季前往流冰觀賞區域的路線。" },
  { journey: "札幌 → 稚內（特急宗谷 Soya）", fare: "¥14,420", note: "北海道最北端，單程就已是 5 日券價格的三分之二。" },
];

/** 表 4：四種實際行程的試算。 */
const worthRows = [
  {
    plan: "5 天：機場來回、函館來回、旭川來回",
    normal: "¥32,880",
    pass: `${PASS_5}（5 日券）`,
    verdict: "✓ 省 ¥10,880",
    why: "¥1,230 × 2 + ¥9,770 × 2 + ¥5,440 × 2。光是函館來回就要 ¥19,540。",
  },
  {
    plan: "7 天：機場來回、函館來回、釧路來回、旭川來回",
    normal: "¥53,520",
    pass: `${PASS_7}（7 日券）`,
    verdict: "✓ 省 ¥25,520",
    why: "有東部與南部的長途區間時，JR 北海道鐵路周遊券最划算。",
  },
  {
    plan: "以札幌為住宿地點 4 天：機場、小樽、富良野與美瑛、旭川",
    normal: "¥29,270",
    pass: "¥11,000（札幌–富良野區域周遊券）",
    verdict: "區域周遊券較划算",
    why: "JR 北海道官方試算範例。5 日JR 北海道鐵路周遊券也划算，但區域周遊券只要一半價格。",
  },
  {
    plan: "住札幌，機場加一天小樽",
    normal: "¥4,060",
    pass: `${PASS_5}（5 日券）`,
    verdict: "✗ 不必購買",
    why: "¥1,230 × 2 + ¥800 × 2。用 IC 卡按次付費即可。",
  },
];

/** 表 5：容易混淆的周遊券。 */
const passRows = [
  {
    pass: "JR 北海道鐵路周遊券",
    price: `${PASS_5} / ${PASS_7} / ${PASS_10}（5 / 7 / 10 日）`,
    covers: "北海道新幹線以外的 JR 北海道全線，加上部分 JR 北海道巴士",
    pick: "行程超出札幌–旭川沿線：函館、釧路、網走、稚內",
  },
  {
    pass: "札幌–富良野區域周遊券",
    price: "4 日 ¥11,000",
    covers: "新千歲機場、札幌、小樽、旭川、美瑛、富良野。不含 TOMAMU 與 JR 巴士",
    pick: "住札幌，安排富良野、美瑛或旭川的行程",
  },
  {
    pass: "札幌–登別區域周遊券",
    price: "4 日 ¥10,000",
    covers: "新千歲機場、札幌、小樽、登別。不含洞爺與 JR 巴士",
    pick: "住札幌，加一晚登別溫泉",
  },
  {
    pass: "JAPAN RAIL PASS（全國版）",
    price: "¥53,000 / ¥84,000 / ¥105,000（7 / 14 / 21 日）",
    covers: "全國 JR 路線，包含北海道新幹線",
    pick: "只有在同一趟旅行中從本州搭乘鐵路到北海道時",
  },
];

const buySteps = [
  {
    title: "出發前購買，或在北海道的車站購買",
    desc: `事先透過 JR-EAST Train Reservation 網站、日本境外的旅行社或 Klook 等通路購買，比在車站購買便宜 ¥1,000（兒童 ¥500）。JR 北海道也在新千歲機場站與札幌站的指定售票櫃檯和可讀取護照的售票機販售。確認日期：${CHECKED}。`,
  },
  {
    title: "攜帶護照正本兌換",
    desc: "JR 北海道要求出示有效護照，在留卡或護照影本都不行。事先購買的兌換券在指定售票櫃檯或售票機兌換，大多數旅客在新千歲機場站兌換。",
  },
  {
    title: "謹慎選擇開始日期，之後無法更改",
    desc: "5、7、10 日從您選擇的開始日期起連續計算，JR 北海道說明開始日期無法更改。沒有可自選日期的周遊券。",
  },
  {
    title: "每次搭特急前先領取指定席車票",
    desc: "特急全部是指定席，上車前需要指定席車票。持周遊券不必另付費用，可在售票機或售票櫃檯領取。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 北海道鐵路周遊券多少錢？",
    a: "成人預購價為連續 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000。在北海道的車站購買各貴 ¥1,000：¥23,000、¥29,000、¥38,000。6 到 11 歲兒童預購價為 ¥11,000、¥14,000、¥18,500。以上為 JR 北海道官方價格，確認日期為 2026 年 11 月 3 日。",
  },
  {
    q: "JR 北海道鐵路周遊券划算嗎？",
    a: "如果要離開札幌到較遠的地方，就划算。札幌–函館來回一般票價 ¥19,540，5 天內再加上旭川來回與機場來回，合計 ¥32,880，比 ¥22,000 的周遊券多 ¥10,880。如果只在札幌–小樽–富良野–旭川沿線移動，就不划算，¥11,000 的札幌–富良野區域周遊券更便宜。JR 北海道官方範例中，這樣的 4 天行程一般票價為 ¥29,270。",
  },
  {
    q: "JR 北海道鐵路周遊券可以搭新幹線嗎？",
    a: "不行。JR 北海道明確規定不適用北海道新幹線，所以新函館北斗到新青森或東京需另購車票，到東京的一般票價為 ¥23,760。全國版 JAPAN RAIL PASS 則可以搭乘北海道新幹線。",
  },
  {
    q: "JR 北海道鐵路周遊券在哪裡購買與兌換？",
    a: "可事先透過 JR-EAST Train Reservation、日本境外的旅行社或 Klook 等通路購買，也可在北海道的車站多付 ¥1,000 購買。在指定售票櫃檯或可讀取護照的售票機兌換或購買；JR 北海道列出的設有此類售票機的車站為新千歲機場站與札幌站。請攜帶護照正本，影本或在留卡不予受理。",
  },
  {
    q: "JR 北海道鐵路周遊券和札幌–富良野區域周遊券，該買哪一張？",
    a: "如果 4 天內所有移動都在新千歲機場、札幌、小樽、旭川、美瑛與富良野之間的路線上，就買 ¥11,000 的札幌–富良野區域周遊券。如果行程有函館、登別、洞爺、釧路、網走或稚內，或需要超過 4 天，就買 JR 北海道鐵路周遊券。",
  },
  {
    q: "JR 北海道鐵路周遊券是連續使用還是可自選日期？",
    a: "連續使用。JR 北海道只販售連續 5、7、10 日券，從您選擇的日期開始，之後無法更改開始日期。",
  },
  {
    q: "JR 北海道鐵路周遊券包含指定席嗎？",
    a: "包含，普通車廂指定席不必另付費用。北海道的特急全部是指定席，上車前需要指定席車票。綠色車廂座位需另付特急費用與綠色車廂費用。",
  },
  {
    q: "可以搭札幌地下鐵或巴士嗎？",
    a: "不能搭札幌地下鐵、路面電車或道南漁火鐵道。部分 JR 北海道巴士路線可以搭乘，但城際巴士與臨時巴士不行。兩張區域周遊券則完全不能搭 JR 北海道巴士。",
  },
  {
    q: "誰可以購買？幼兒需要周遊券嗎？",
    a: "JR 北海道販售給所有持外國護照的旅客。Klook 商品頁補充說明，日本永久居民無法透過 Klook 購買。6 到 11 歲適用兒童價；依 Klook 商品頁說明，0 到 5 歲不占座位者免費。",
  },
  {
    q: "JR 北海道鐵路周遊券比 JR Pass 便宜嗎？",
    a: "只遊北海道的話便宜很多：7 日券 ¥28,000，而 2026 年 10 月 1 日調價後的全國版 JAPAN RAIL PASS 7 日券為 ¥53,000。JR Pass 包含北海道新幹線，所以只有同時從本州搭乘鐵路過來時才值得考慮。",
  },
];

const tours = [
  withKlookLocale(jrHokkaidoRailPass, LOCALE, {
    title: "JR 北海道鐵路周遊券",
    desc: "JR 北海道鐵路周遊券，有連續使用與自選日期兩種。從新千歲入境、只在北海道內移動而不南下本州的行程，可比較這張周遊券的價格",
  }),
  withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
    title: "札幌出發富良野、美瑛青池、四季彩之丘一日遊",
    desc: "包含白金青池與四季彩之丘花田的一日遊，行程內含曳引機乘車與薰衣草枕頭手作體驗",
  }),
  withKlookLocale(otaruSnowParkDayTour, LOCALE, {
    title: "小樽、白色戀人公園與雪上樂園一日遊",
    desc: "一天走訪小樽運河與蒸汽鐘、白色戀人公園，以及玩雪體驗的北海道一日遊",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "JR 北海道鐵路周遊券" }];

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

export default function ZhTwHokkaidoRailPassPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新日期：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            把 JR 北海道鐵路周遊券，與它取代的一般票價相比，也與以札幌為住宿地點時更便宜的兩張區域周遊券相比。
          </p>
          <div className={styles.heroBadges}>
            {[`價格確認日期：${CHECKED}`, "JR 北海道官方數據", "以實際路線試算是否划算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5 / 7 / 10 日</p>
                <p className={styles.verdictStatValue}>{PASS_5} / {PASS_7} / {PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>在車站購買</p>
                <p className={styles.verdictStatValue}>貴 ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急</p>
                <p className={styles.verdictStatValue}>可搭乘，含指定席</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>北海道新幹線</p>
                <p className={styles.verdictStatValue}>不可搭乘</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 北海道鐵路周遊券</strong>（Hokkaido Rail Pass）預購價為連續 5 日 <strong>{PASS_5}</strong>、7 日 <strong>{PASS_7}</strong>、10 日 <strong>{PASS_10}</strong>，在北海道的車站購買為 ¥23,000、¥29,000、¥38,000（6 到 11 歲兒童半價）。可搭乘 JR 北海道所有特急、快速與普通列車，包括從新千歲機場出發的快速 Airport，指定席不必另付費用，也可搭部分 JR 北海道巴士；但<strong>不能搭新函館北斗以南的北海道新幹線</strong>、札幌地下鐵與綠色車廂。行程有函館或道東的長途區間時就划算：光是札幌–函館來回就要 <strong>¥19,540</strong>，5 天內再加上旭川來回與機場來回，一般票價為 ¥32,880。如果住札幌，只去小樽、富良野、美瑛與旭川，<strong>¥11,000 的札幌–富良野區域周遊券</strong>更適合。價格於 {CHECKED} 在 jrhokkaido.co.jp 確認。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR 北海道鐵路周遊券 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                札幌–富良野區域周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券多少錢？</h2>
          <p className={styles.bodyText}>
            成人依連續 5、7、10 日分別為 {PASS_5}、{PASS_7}、{PASS_10}。抵達前購買，每位成人便宜 ¥1,000、每位兒童便宜 ¥500。
          </p>
          <Table head={["周遊券", "成人，預購", "成人，車站購買", "兒童（6–11 歲），預購", "兒童，車站購買"]}>
            {priceRows.map((row) => (
              <tr key={row.type}>
                <td className={styles.tdProvider}>{row.type}</td>
                <td className={styles.tdPrice}>{row.adultPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.adultStation}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childStation}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            JR 北海道官方價格表，確認日期：{CHECKED}。全年販售。未滿 6 歲的規定依 Klook 商品頁說明：0 到 5 歲不占座位者免費。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券可以搭哪些列車？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            北海道新幹線以外的 JR 北海道全線：特急、快速與普通列車的普通車廂指定席或自由席。要不要買，通常取決於不包含的項目。
          </p>
          <Table head={["列車、服務", "周遊券可用？", "說明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            適用範圍依 JR 北海道周遊券頁面，確認日期：{CHECKED}。周遊券不包含的地下鐵與 IC 卡，請見{" "}
            <Link href="/zh-tw/guides/transport/ic-cards-japan" style={sourceLink}>
              日本 IC 卡攻略
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新幹線</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券可以搭新幹線嗎？</h2>
          <p className={styles.bodyText}>
            不行。JR 北海道明確規定不適用<strong>北海道新幹線</strong>，所以從新函館北斗經青函隧道往新青森與東京的區間，一律要另購車票。依 JR 北海道一般票價，新函館北斗到東京單程 ¥23,760。
          </p>
          <p className={styles.bodyText}>
            如果從東京搭乘鐵路前來，有兩種做法：只另購這一段新幹線車票，在函館開始使用北海道周遊券；或比較可跨越海峽的周遊券價格。全國版{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              JAPAN RAIL PASS（英文）
            </Link>
            可搭乘北海道新幹線，JR 東日本的部分請見{" "}
            <Link href="/zh-tw/guides/transport/jr-east-pass" style={linkStyle}>
              JR東日本鐵路周遊券攻略
            </Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            把原本就會購買的車票加總看看。以下都是 JR 北海道的單程一般票價，已含特急指定席。JR 北海道英文票價頁未列出的短程區間（例如札幌–美瑛直達）不做推估而直接略去，因此周遊券看起來會比實際稍微不划算一點。
          </p>
          <Table head={["區間（單程）", "一般票價", "說明"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            票價依 JR 北海道一般車票頁面，確認日期：{CHECKED}。6 到 11 歲兒童半價。
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["您的行程", "一般票價", "周遊券", "結論", "計算方式"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td className={styles.tdPrice}>{row.normal}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>簡單判斷方式：</strong>一趟札幌–函館來回（¥19,540）就幾乎等於 5 日券的價格。去一趟釧路、網走或稚內也一樣。如果行程兩者都沒有，購買前請先比較下方的區域周遊券。
          </p>
          <p className={styles.bodyText}>
            付款前，請在商品頁確認兩件與票價無關的事：<strong>取消條件</strong>（周遊券兌換後無法更改開始日期），以及<strong>在哪個車站用兌換券換取周遊券</strong>。晚上才抵達新千歲的話，可能要隔天早上才能領取周遊券。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR 北海道鐵路周遊券 →
            </KlookLink>
            <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              比較札幌–富良野區域周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券還是札幌–富良野區域周遊券？</h2>
          <p className={styles.bodyText}>
            札幌–富良野區域周遊券 4 日 ¥11,000，可用於新千歲機場、札幌、小樽、旭川、美瑛與富良野。如果所有移動都在這條路線上，價格只有 5 日JR 北海道鐵路周遊券的一半。JR 北海道官方範例（機場到札幌、富良野與美瑛一天、旭川一天，再經小樽回機場）一般票價合計 ¥29,270。
          </p>
          <Table head={["周遊券", "價格（成人，預購）", "適用範圍", "適合的行程"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            北海道周遊券價格於 {CHECKED} 在 jrhokkaido.co.jp 確認；區域周遊券在車站購買貴 ¥1,000，且只在特定車站（新千歲機場、札幌，以及旭川或登別）販售或兌換。JAPAN RAIL PASS 價格為 2026 年 10 月 1 日調價後的海外通路價格，出自{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={sourceLink}>
              JR Pass 攻略（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>在北海道改用 JR Pass 比較好嗎？</h2>
          <p className={styles.bodyText}>
            只有北海道是更長鐵路旅程的一部分時才是。只在北海道內移動的話，JR 北海道鐵路周遊券 7 日券 {PASS_7}，全國版 JAPAN RAIL PASS 7 日券則要 <strong>¥53,000</strong>。JR Pass 包含北海道新幹線區間（新函館北斗–東京單程 ¥23,760），所以只有同時從本州搭乘鐵路過來才值得。如果搭飛機抵達新千歲，請買北海道周遊券。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>JR 北海道鐵路周遊券在哪裡購買與兌換？</h2>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            購買資格依購票通路略有不同。<strong>JR 北海道</strong>販售給所有持外國護照的旅客；<strong>Klook 商品頁</strong>補充說明日本永久居民不符資格。如果您持外國護照居住在日本，付款前請先確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR 北海道鐵路周遊券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 Klook 日本 eSIM →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            指定席預約、列車延誤資訊與兌換券都在手機上，所以抵達後馬上就需要可用的行動數據。{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={sourceLink}>
              日本網卡推薦
            </Link>
            依確認過的價格比較各方案。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>劃位</span>
          <h2 className={styles.sectionTitle}>持 JR 北海道鐵路周遊券需要劃位嗎？</h2>
          <p className={styles.bodyText}>
            搭特急需要。JR 北海道說明特急全部是指定席，上車前需要指定席車票；持周遊券免費，可在售票機或售票櫃檯領取。快速與普通列車（包括快速 Airport）不需要劃位。
          </p>
          <p className={styles.bodyText}>
            如果帶著滑雪裝備，或住在列車到不了的飯店，可以改為預訂從新千歲出發的接送服務，取代快速 Airport。度假村巴士的比較請見{" "}
            <Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={linkStyle}>
              二世谷滑雪攻略
            </Link>
            。
          </p>
          <KlookLink
            href={TRANSFER_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比較新千歲機場接送 →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日遊</span>
          <h2 className={styles.sectionTitle}>富良野、美瑛與小樽，搭火車還是參加旅行團？</h2>
          <p className={styles.bodyText}>
            持周遊券可搭乘列車前往旭川站、美瑛站與富良野站，但青池與美瑛周邊的花田都要從車站搭車前往。札幌出發的巴士一日遊可以一次預訂這些景點；{" "}
            <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>
              札幌出發富良野、美瑛一日遊攻略（英文）
            </Link>
            比較了冬季點燈路線、夏季薰衣草路線與搭火車的方式。小樽則不同，搭快速 Airport 只要 ¥800、車程短，不參加旅行團也很方便，請見{" "}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en" style={linkStyle}>
              小樽一日遊攻略（英文）
            </Link>
            ，以及逐日計算周遊券的{" "}
            <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>
              北海道 7 天行程
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FURANO_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              富良野、美瑛一日遊 →
            </KlookLink>
            <KlookLink href={SAPPORO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              札幌站周邊飯店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            兩張適用範圍較小的區域周遊券另有攻略：旭川、美瑛與富良野請見<Link href="/guides/transport/sapporo-furano-area-pass" hrefLang="en" style={linkStyle}>札幌–富良野區域周遊券（英文）</Link>，小樽與登別請見<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>札幌–登別區域周遊券（英文）</Link>。先抵達機場的話，<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到札幌</Link>搭快速 Airport 37 分鐘、¥1,230，本頁所有周遊券都可搭乘。
          </p>
        </section>
        <EsimCtaBottom />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="sapporo" />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="北海道鐵路旅行接著預訂什麼"
          intro="周遊券可滿足鐵路交通需求，以下則是抵達目的地後可安排的觀光行程。請打開商品頁查看所選日期的最新價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出發富良野、美瑛一日遊（2026）：冬季點燈（英文）" },
            { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7天行程 2026：札幌、小樽、富良野、冬季雪祭" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出發小樽一日遊（英文）" },
            { href: "/zh-tw/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭 2027：日期 2/4–11、交通、旅行團" },
            { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教練課與四大區域" },
            { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：新價格與是否划算（英文）" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季自由行 2026-27：12月、1月 7天/10天行程與雪季" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一趟函館來回就幾乎等於周遊券價格</h2>
            <p className={styles.ctaBannerDesc}>
              {PASS_5} 可搭 5 天 JR 北海道列車，含指定席。只在札幌與富良野之間移動？¥11,000 的區域周遊券更便宜。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR 北海道鐵路周遊券 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看札幌–富良野區域周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
