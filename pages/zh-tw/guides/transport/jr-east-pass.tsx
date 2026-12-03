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
import {
  galaNaebaSkiDayTripTokyo,
  jrEastPass,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  klookEsim,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task
// jtk-20261203-TR03). Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's; nothing added and no
// first-hand claims.
// Title term: JR東日本鐵路周遊券 — JR East's own Traditional Chinese pages
// (jreast.co.jp/zh-CHT/multi/pass/eastpass.html, eastpass_n.html "JR東日本鐵路周遊券-長野、新潟地區-"),
// bring-you.info, colatour.com.tw and gltjp.com/zh-hant write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/jr-east-pass";
const TITLE = "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算";
const H1 = "JR東日本鐵路周遊券 2026：價格 ¥35,000、適用範圍與是否划算";
const DESC =
  "JR東日本鐵路周遊券（JR EAST PASS）自 2026 年 3 月起合併為一張：5 天 ¥35,000、10 天 ¥50,000，可搭東北、新潟、長野的新幹線，不含金澤。";

const CHECKED_ISO = "2026-11-30";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 價格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { item: "連續 5 天", adult: PASS_5, child: "¥17,500", note: "從您選擇的日期開始。" },
  { item: "連續 10 天", adult: PASS_10, child: "¥25,000", note: "只比 5 天券多 ¥15,000。" },
  {
    item: "0–5 歲",
    adult: "—",
    child: "免費",
    note: "Klook 商品頁說明，未滿 6 歲且不占座位者免費。",
  },
  {
    item: "購買資格",
    adult: "持外國護照者",
    child: "—",
    note: "JR 東日本只販售給持非日本護照的旅客，兌換時請攜帶護照正本。",
  },
];

/** 已停售的地區周遊券與現行周遊券。 */
const areaRows = [
  {
    pass: "JR東日本鐵路周遊券（東北地區）",
    status: "✗ 2026 年 3 月 13 日停售",
    covered: "東北、秋田、山形新幹線與 JR 東日本北部路線",
    now: "已併入單一的 JR東日本鐵路周遊券",
  },
  {
    pass: "JR東日本鐵路周遊券（長野、新潟地區）",
    status: "✗ 2026 年 3 月 13 日停售",
    covered: "上越新幹線、到上越妙高的北陸新幹線、長野與新潟的路線",
    now: "已併入單一的 JR東日本鐵路周遊券",
  },
  {
    pass: "JR東日本鐵路周遊券（現行）",
    status: "✓ 2026 年 3 月 14 日起販售",
    covered: "JR 東日本全線、原本兩個地區，加上下方的合作鐵道",
    now: `連續 5 天 ${PASS_5} 或 10 天 ${PASS_10}`,
  },
];

const coverageRows = [
  {
    service: "東北、秋田、山形、上越新幹線",
    allowed: "✓ 適用",
    note: "可搭 JR 東日本新幹線普通車廂的指定席或自由席，仙台、盛岡、青森、秋田、山形、新潟都在周遊券範圍內。",
  },
  {
    service: "北陸新幹線，東京–上越妙高",
    allowed: "✓ 僅 JR 東日本區間",
    note: "輕井澤與長野適用。上越妙高以西由 JR 西日本營運，富山與金澤不適用。",
  },
  {
    service: "JR 東日本特急、急行、快速、普通列車（含 BRT）",
    allowed: "✓ 適用",
    note: "包括從成田機場出發的成田特快（N'EX）。",
  },
  {
    service: "東京單軌電車、青森鐵道、IGR 岩手銀河鐵道、仙台機場鐵道、三陸鐵道、北越急行、越後心動鐵道（直江津–新井）",
    allowed: "✓ 適用",
    note: "JR 東日本為此周遊券列出的合作鐵道。",
  },
  {
    service: "北海道新幹線（新青森–新函館北斗）",
    allowed: "✗ 不適用",
    note: "由 JR 北海道營運。JR 東日本另外販售 JR東日本南北海道鐵路周遊券。",
  },
  {
    service: "東海道新幹線（東京–京都–大阪）",
    allowed: "✗ 不適用",
    note: "由 JR 東海營運，JR 東日本的任何周遊券都不能搭。",
  },
  {
    service: "綠色車廂（Green Car）與 GranClass",
    allowed: "✗ 需另付費",
    note: "周遊券只適用普通車廂。",
  },
  {
    service: "東京地下鐵、都營地下鐵、市區公車",
    allowed: "✗ 不適用",
    note: "市區移動請使用 IC 卡。",
  },
];

const fareRows = [
  {
    journey: "JR 東日本的範例：成田特快 + 經仙台到青森的東北新幹線，指定席",
    fare: `約 ${MODEL_ROUTE}`,
    source: `JR 東日本，${FIRST_READ}確認`,
    note: `與 5 天券 ${PASS_5} 相比，約省 ¥17,000。`,
  },
  {
    journey: "成田機場 → 東京，N'EX 單程",
    fare: "¥3,140",
    source: `JR 東日本，${WIDE_CHECKED}確認`,
    note: "機場這段若在周遊券有效期間內，可用周遊券搭乘。",
  },
  {
    journey: "東京 ⇄ 仙台、長野、越後湯澤的單程票",
    fare: "未列出",
    source: "—",
    note: "JR 東日本沒有公開可查核的英文票價表，因此不列出，也不推估。請用 JR 東日本的路線查詢確認您的日期。",
  },
];

const worthRows = [
  {
    plan: "5 天內東京 → 仙台 → 青森來回",
    verdict: "✓ 購買",
    why: `依 JR 東日本的範例，光是北上單程就約 ${MODEL_ROUTE}，周遊券為 ${PASS_5}。`,
  },
  {
    plan: "10 天內東京、東北一圈，再加新潟或長野",
    verdict: "✓ 購買 10 天券",
    why: `${PASS_10} 涵蓋原本兩個地區；2026 年 3 月以前需要兩張周遊券。`,
  },
  {
    plan: "只從東京一日遊到日光、輕井澤或 GALA湯澤",
    verdict: "✗ 選其他周遊券",
    why: "3 天 ¥16,000 的 JR東京廣域周遊券就能完成這些一日遊，不到一半的價格。",
  },
  {
    plan: "東京到金澤",
    verdict: "✗ 選其他周遊券",
    why: "周遊券只到上越妙高。北陸拱型周遊券（¥35,000）可搭東京–金澤–大阪。",
  },
  {
    plan: "東京加上京都、大阪",
    verdict: "✗ 選其他周遊券",
    why: "不能搭東海道新幹線。請比較全國版 JR Pass，或另外購買這段車票。",
  },
];

const passRows = [
  {
    pass: "JR東日本鐵路周遊券",
    price: `${PASS_5}（5 天）/ ${PASS_10}（10 天）`,
    covers: "JR 東日本全線，含東北、上越、秋田、山形新幹線與到上越妙高的北陸新幹線",
    pick: "超出東京一日遊範圍，前往東北、新潟或長野",
  },
  {
    pass: "JR東京廣域周遊券",
    price: "¥16,000（3 天）",
    covers: "關東一帶的 JR 東日本，加上到河口湖的富士急行、輕井澤與 GALA湯澤",
    pick: "住在東京，安排兩、三趟一日遊",
  },
  {
    pass: "北陸拱型周遊券",
    price: "¥35,000（7 天）",
    covers: "經北陸新幹線的東京–金澤–大阪",
    pick: "從東京經金澤前往關西",
  },
  {
    pass: "JAPAN RAIL PASS（全國版）",
    price: "¥53,000 / ¥84,000 / ¥105,000（7 / 14 / 21 天）",
    covers: "全國 JR，含東海道與北海道新幹線（希望號、瑞穗號需另付費）",
    pick: "同時去東日本與西日本的行程",
  },
];

const buySteps = [
  {
    title: "出發前在線上購買",
    desc: `透過 JR 東日本的 JR-EAST Train Reservation 網站，或 Klook 等代理商購買；Klook 的兌換券在 JR 東日本主要車站兌換。${FIRST_READ}確認。`,
  },
  {
    title: "憑護照正本兌換",
    desc: "在 JR EAST Travel Service Center 或附護照讀取器的指定席售票機兌換。不接受影本。",
  },
  {
    title: "選擇連續天數",
    desc: "5 天或 10 天從開始日起連續計算。舊地區周遊券的「14 天內任選 5 天」已隨地區周遊券一起停止。",
  },
  {
    title: "上車前劃位",
    desc: "普通車廂指定席已包含在內。請在上車前到售票機或 JR 售票處取得指定席券，隼號等全車指定席的列車尤其要先劃位。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR東日本鐵路周遊券多少錢？",
    a: "JR東日本鐵路周遊券連續 5 天 ¥35,000（兒童 ¥17,500），連續 10 天 ¥50,000（兒童 ¥25,000）。這是 JR 東日本自 2026 年 3 月 14 日起的價格，於 2026 年 11 月 17 日確認。",
  },
  {
    q: "JR東日本鐵路周遊券該買東北地區還是長野新潟地區？",
    a: "兩者都已停售。JR 東日本於 2026 年 3 月 13 日停售東北地區與長野、新潟地區周遊券，改為一張適用 JR 東日本全線的 JR東日本鐵路周遊券。現在只要在 5 天券（¥35,000）與 10 天券（¥50,000）之間選擇。",
  },
  {
    q: "JR東日本鐵路周遊券是否划算？",
    a: "從東京往北長途移動就划算。JR 東日本的範例是成田特快加上經仙台到青森的東北新幹線指定席，單買約 ¥52,000，5 天券為 ¥35,000。若只從東京一日遊，¥16,000 的 JR東京廣域周遊券較便宜。",
  },
  {
    q: "JR東日本鐵路周遊券可以搭北陸新幹線到金澤嗎？",
    a: "不能。北陸新幹線只適用 JR 東日本的東京–上越妙高區間，輕井澤與長野可以搭，富山與金澤不行。前往金澤請考慮北陸拱型周遊券（¥35,000），或另外購票。",
  },
  {
    q: "JR東日本鐵路周遊券可以劃位嗎？",
    a: "可以，普通車廂指定席不另收費。請在上車前到指定席售票機或 JR 售票處取得指定席券。綠色車廂與 GranClass 需另付費。",
  },
  {
    q: "JR東日本鐵路周遊券是連續使用還是彈性使用？",
    a: "連續使用。現行周遊券從您選擇的開始日起連續 5 天或 10 天有效。「14 天內任選 5 天」是舊地區周遊券的方式，已於 2026 年 3 月隨地區周遊券一起停止。",
  },
  {
    q: "JR東日本鐵路周遊券和東京廣域周遊券有什麼不同？",
    a: "JR東京廣域周遊券 3 天 ¥16,000，適用關東一帶，包括河口湖、日光、輕井澤與 GALA湯澤。JR東日本鐵路周遊券 5 天 ¥35,000，適用 JR 東日本全線，包括仙台、青森、秋田、山形、新潟與長野。",
  },
  {
    q: "JR東日本鐵路周遊券可以搭成田特快和東京單軌電車嗎？",
    a: "可以。成田特快是 JR 東日本的列車，前往羽田的東京單軌電車是此周遊券的合作鐵道之一。",
  },
  {
    q: "JR東日本鐵路周遊券可以到北海道嗎？",
    a: "不能。新青森以北的北海道新幹線由 JR 北海道營運。這段路線可用 JR 東日本另外販售的 JR東日本南北海道鐵路周遊券，到了北海道之後則可用北海道鐵路周遊券。",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR東日本鐵路周遊券（連續 5 天或 10 天）",
    desc: "Klook 販售的 JR 東日本單一地區周遊券，適用 JR 東日本全線，含東北、上越、秋田、山形與北陸（到上越妙高）新幹線，在 JR 東日本主要車站兌換",
  }),
  withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
    title: "東京出發 GALA湯澤／苗場滑雪場一日遊",
    desc: "冬季從東京搭包車前往湯澤一帶滑雪場的一日遊，預訂時選擇滑雪場",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "東京出發新幹線輕井澤一日遊",
    desc: "自由行方案：北陸新幹線來回，商品頁建議王子購物廣場、舊輕井澤銀座、輕井澤塔列辛與雲場池",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "JR東日本鐵路周遊券" }];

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

export default function ZhTwJrEastPassPage({ updated }: { updated: PageUpdated }) {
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
            自 2026 年 3 月起，整個東日本只用一張周遊券。這裡整理 JR 東日本的票價、周遊券適用到哪裡，以及什麼情況下東京廣域周遊券或 JR Pass 更適合。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}確認價格`, "JR 東日本官方數字", "說明舊地區周遊券"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5 天（成人）</p>
                <p className={styles.verdictStatValue}>{PASS_5}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>10 天（成人）</p>
                <p className={styles.verdictStatValue}>{PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效天數</p>
                <p className={styles.verdictStatValue}>連續使用</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>金澤</p>
                <p className={styles.verdictStatValue}>不適用</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR東日本鐵路周遊券</strong>（JR EAST PASS）是一張適用從東京到青森、新潟、長野的 JR 東日本全線的周遊券，連續 5 天 <strong>{PASS_5}</strong>，10 天 <strong>{PASS_10}</strong>（兒童 ¥17,500 與 ¥25,000）。自 2026 年 3 月 14 日起改為單一周遊券：舊的<strong>東北地區與長野、新潟地區周遊券已於 2026 年 3 月 13 日停售</strong>，「任選 5 天」的彈性方式也一起取消。JR 東日本全線的普通車廂指定席與自由席都可搭乘，包括<strong>東北、秋田、山形、上越新幹線</strong>與<strong>到上越妙高為止的北陸新幹線</strong>（輕井澤與長野可以，金澤不行），另外還有成田特快、東京單軌電車與 6 家合作鐵道（不用周遊券時成田、羽田到東京的票價，請見<Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={textLink}>成田機場到東京交通</Link>）。東海道與北海道新幹線不適用。JR 東日本自己的範例是 N&apos;EX 加上經仙台到青森的東北新幹線，單買約 <strong>{MODEL_ROUTE}</strong>。這張周遊券適合東北與長途移動；若在東京安排 3 天關東一日遊，¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券</Link>較便宜；若要走遍全日本，則是 7 天 ¥53,000 的 JR Pass。{CHECKED}確認。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR東日本鐵路周遊券 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                改看 JR東京廣域周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券多少錢？</h2>
          <p className={styles.bodyText}>
            連續 5 天 {PASS_5}，10 天 {PASS_10}。6–11 歲兒童半價。
          </p>
          <Table head={["周遊券", "成人", "兒童（6–11 歲）", "備註"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後查核日期：{CHECKED_ISO}。依 JR 東日本的周遊券頁面（jreast.co.jp/en/multi/pass/eastpass.html）與 2026 年 1 月 28 日的新聞稿（jreast.co.jp/e/press/pdf/0128_pass_en.pdf）。未滿 6 歲的規定依 Klook 商品頁的說明。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>東北還是長野新潟？</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券該買東北地區還是長野新潟地區？</h2>
          <p className={styles.bodyText}>
            兩者都已停售。JR 東日本於 2026 年 3 月 13 日停售這兩張地區周遊券，隔天起改為一張涵蓋原本兩個地區的 JR東日本鐵路周遊券。比較這兩張的舊攻略，介紹的是已經買不到的周遊券。
          </p>
          <Table head={["周遊券", "販售狀態", "地區", "現在"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.now}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            所以真正要選的是 <strong>5 天或 10 天</strong>。只去一個地區（東北一圈，或新潟與長野）選 5 天券；兩個地區都去，或想放慢行程，選 10 天券，只多 ¥15,000。短程行程可能兩者都不需要：4 天的<Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">東北冬季行程（英文）</Link>（仙台、藏王、銀山溫泉）JR 車票共 ¥25,820。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以搭哪些車？</h2>
          <Table head={["路線", "可否使用", "說明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            路線與合作鐵道依 JR 東日本的說明，{FIRST_READ}確認。若行程接近適用範圍的邊界，請在 JR 東日本官方路線圖確認邊界車站。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>金澤</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以搭北陸新幹線到金澤嗎？</h2>
          <p className={styles.bodyText}>
            只能搭一部分。JR 東日本營運北陸新幹線東京到<strong>上越妙高</strong>的區間，周遊券適用這一段，可到<strong>輕井澤</strong>與<strong>長野</strong>。從上越妙高到富山與<strong>金澤</strong>屬於 JR 西日本，不適用。長野以北的滑雪地區，可參考<Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en">東京到白馬交通（英文）</Link>，裡面說明周遊券適用的部分（到長野的新幹線，或到白馬站的梓號特急）與不適用的部分（Alpico 巴士）。
          </p>
          <p className={styles.bodyText}>
            前往金澤，<Link href="/guides/transport/hokuriku-arch-pass" hrefLang="en" style={linkStyle}>北陸拱型周遊券（英文）</Link>（¥35,000，{ARCH_CHECKED}確認）可搭東京–金澤–大阪。我們的<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤新幹線攻略（英文）</Link>將它與單程票和 JR Pass 比較。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券是否划算？</h2>
          <p className={styles.bodyText}>
            往北長途移動，明顯划算。JR 東日本自己的範例是成田特快加上經仙台到青森的東北新幹線指定席，單買約 {MODEL_ROUTE}，5 天券為 {PASS_5}。東京–仙台、東京–長野、東京–越後湯澤的單程票價這裡不列出，因為 JR 東日本沒有公開可查核的英文票價表。
          </p>
          <Table head={["行程", "一般票價", "出處", "說明"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["您的行程", "建議", "原因"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            付款前請在商品頁確認兩件事：<strong>取消條件</strong>，以及<strong>兌換券要在哪個車站兌換</strong>。滑雪季的新幹線與東北賞楓季的週末很早就會客滿，拿到周遊券後請盡早劃位。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR東日本鐵路周遊券 →
            </KlookLink>
            <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              比較東京廣域周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券、東京廣域周遊券與 JR Pass 比較</h2>
          <Table head={["周遊券", "價格（成人）", "適用範圍", "適合誰"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            JR東日本鐵路周遊券於 {CHECKED}確認；東京廣域周遊券依我們的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券攻略</Link>（{WIDE_CHECKED}）；2026 年 10 月 1 日起海外代理商的 JAPAN RAIL PASS 價格依<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>JR Pass 攻略（英文）</Link>。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券在哪裡購買與兌換？</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR東日本鐵路周遊券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            劃位與兌換券都在手機上，抵達日本時就需要可用的行動數據。請參考我們的<Link href="/zh-tw/guides/esim/best-esim-japan" style={textLink}>日本網卡推薦</Link>比較。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>劃位</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以劃位嗎？</h2>
          <p className={styles.bodyText}>
            可以。普通車廂指定席已包含在周遊券內，不另收費。請在上車前到指定席售票機或 JR 售票處取得指定席券。綠色車廂與 GranClass 需另付費用。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日遊</span>
          <h2 className={styles.sectionTitle}>GALA湯澤與輕井澤，用周遊券還是參加一日遊？</h2>
          <p className={styles.bodyText}>
            兩地都在 JR東日本鐵路周遊券範圍內，但如果這是您從東京出發的唯一行程，¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={linkStyle}>JR東京廣域周遊券</Link>（3 天；不用周遊券時輕井澤來回 ¥11,860、GALA湯澤來回 ¥14,260）或預訂一日遊更便宜。我們的<Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>東京到 GALA湯澤交通</Link>、<Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>輕井澤一日遊（英文）</Link>與<Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>日光一日遊（英文）</Link>攻略比較了各種方式。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              GALA湯澤滑雪一日遊 →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              新幹線輕井澤一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            東北這一側，<Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>那須野生動物園（Nasu Safari Park，英文）</Link>從那須鹽原站或黑磯站搭巴士前往（成人 ¥3,200，Safari 巴士另計）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在岩手，<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>安比高原（英文）</Link>的 1 日纜車票 12 月 19 日起成人 ¥9,500，<Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>雫石（英文）</Link>為 ¥6,800。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在仙台，<Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>仙台海洋森林水族館（英文）</Link>成人 ¥2,400，3 月 19 日前開放時間為 10:00–17:00。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在大宮，<Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>埼玉鐵道博物館（英文）</Link>前一天前購票成人 ¥1,500，當天 ¥1,600。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="JR 東日本之旅接著預訂什麼"
          intro="周遊券負責列車，以下商品負責目的地的那一天。請打開商品頁查看您日期的目前價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "銀山溫泉之旅（2026–27）：一日遊、冬季與瓦斯燈（英文）" },
            { href: "/guides/attractions/zao-snow-monsters-tour", title: "藏王樹冰之旅（2026–27）：季節、纜車與一日遊（英文）" },
            { href: "/guides/transport/hokuriku-arch-pass", title: "JR 北陸拱型周遊券 2026：價格、範圍與是否划算（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格 ¥16,000、適用範圍與是否划算" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：新價格與是否划算（英文）" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤新幹線（2026）：時間、價格與周遊券（英文）" },
            { href: "/guides/transport/hokkaido-rail-pass", title: "北海道鐵路周遊券（2026）：價格與是否划算（英文）" },
            { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "GALA湯澤滑雪場 2026-27：東京新幹線一日遊與JR Pass" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "東京出發輕井澤一日遊（英文）" },
            { href: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour", title: "地獄谷野猿公苑一日遊 2026｜冬季交通・門票 ¥1,000" },
            { href: "/guides/attractions/nikko-day-trip", title: "東京出發日光一日遊（英文）" },
            { href: "/guides/transport", title: "更多日本交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一張周遊券走東北、新潟與長野</h2>
            <p className={styles.ctaBannerDesc}>
              5 天 {PASS_5}，10 天 {PASS_10}，含新幹線指定席。只從東京一日遊？<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>JR東京廣域周遊券</Link>不到一半的價格。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR東日本鐵路周遊券 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看東京廣域周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
