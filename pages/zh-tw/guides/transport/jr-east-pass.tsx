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
import JrEastPassExtras from "../../../../components/JrEastPassExtras";
import Stay22Map from "../../../../components/Stay22Map";

// Traditional Chinese edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task
// jtk-20261203-TR03). Same sections, tables, FAQ and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's; nothing added and no
// first-hand claims.
// 7 Dec 2026 (task jtk-20261207-R05): synced with the English rewrite — new-price title, old vs new
// table (Tohoku ¥30,000 / Nagano-Niigata ¥27,000), area map table, Hayabusa / N'EX section, eki-net
// break-even (¥40,780 loop) with the Klook CTA under it, 5 FAQs; the "any 5 days in 14" claim removed.
// Title term: JR東日本鐵路周遊券 — JR East's own Traditional Chinese pages
// (jreast.co.jp/zh-CHT/multi/pass/eastpass.html, eastpass_n.html "JR東日本鐵路周遊券-長野、新潟地區-"),
// bring-you.info, colatour.com.tw and gltjp.com/zh-hant write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/jr-east-pass";
const TITLE = "JR東日本鐵路周遊券2026：新價格¥35,000、路線圖、划算嗎？";
const H1 = TITLE;
const DESC =
  "JR東日本鐵路周遊券2026年3月起合併為一張：5天¥35,000、10天¥50,000，取代東北與長野新潟地區周遊券，含路線圖與划算試算。";

// R02 (16 Dec 2026): coverage (✓/✗/extra), break-even and JR East-South Hokkaido tables from
// components/JrEastPassExtras.tsx (same figures as the English page), opening answer and FAQ synced.
// R01 (30 Dec 2026): synced with the English page — price section first (JrEastPassExtras part="price"), one
// affiliate button before the first H2, pass comparison with child prices and days, price FAQ; title unchanged.
const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";
const OLD_TOHOKU = "¥30,000";
const OLD_NAGANO = "¥27,000";
const TOKYO_SENDAI = "¥11,430";
const SENDAI_AOMORI = "¥11,440";
const AOMORI_TOKYO = "¥17,910";
const LOOP_TOTAL = "¥40,780";
const LOOP_SAVING = "¥5,780";
const NEX = "¥3,140";
const LOOP_NEX_TOTAL = "¥47,060";
const LOOP_NEX_SAVING = "¥12,060";

const PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const EKI_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 價格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// R01 (30 Dec 2026): same columns and official sources as the English page (price adult / child, days, area).
const COMPARE_CHECKED_ISO = "2026-12-30";
const WIDE_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const HOKKAIDO_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const ARCH_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const JRP_OFFICIAL_URL = "https://japanrailpass.net/en/purchase/price/";

/** 舊地區周遊券與新周遊券（結論列在第一列）。 */
const areaRows = [
  {
    pass: "新 JR東日本鐵路周遊券（2026 年 3 月 14 日起）",
    price: `${PASS_5}（5 天）/ ${PASS_10}（10 天）`,
    covered: "JR 東日本全線（原有兩個地區整合至同一張周遊券），另包含合作鐵路業者的路線、JR／東武直通日光的特急與部分 JR 巴士",
    status: "✓ 販售中",
  },
  {
    pass: "JR東日本鐵路周遊券（東北地區）",
    price: `${OLD_TOHOKU}（5 天）/ ¥48,000（10 天）`,
    covered: "東北、秋田、山形新幹線與 JR 東日本北部路線",
    status: "✗ 2026 年 3 月 13 日停售",
  },
  {
    pass: "JR東日本鐵路周遊券（長野、新潟地區）",
    price: `${OLD_NAGANO}（5 天）`,
    covered: "上越新幹線、到上越妙高的北陸新幹線、長野與新潟的路線",
    status: "✗ 2026 年 3 月 13 日停售",
  },
  {
    pass: "改變了什麼",
    price: "比舊東北 5 天券貴 ¥5,000，比舊長野新潟券貴 ¥8,000",
    covered: "原本需要兩張周遊券的行程，現在只要一張就夠；5 天內走東北加新潟／長野，比兩張舊券合計（¥57,000）便宜",
    status: "新舊版周遊券皆須連續使用",
  },
];

/** 周遊券適用的新幹線路線（以表格呈現的路線圖）。 */
const mapRows = [
  { line: "東北新幹線（隼號、山彥號、那須野號）", ends: "東京 – 仙台 – 盛岡 – 新青森", on: "✓ JR 東日本全區間" },
  { line: "秋田新幹線（小町號）", ends: "盛岡 – 角館 – 秋田", on: "✓ 全段" },
  { line: "山形新幹線（翼號）", ends: "福島 – 山形 – 新庄", on: "✓ 全段" },
  { line: "上越新幹線（朱鷺號、谷川號）", ends: "東京 – 越後湯澤（季節限定停靠的 GALA湯澤）– 新潟", on: "✓ 全段" },
  { line: "北陸新幹線（光輝號、白鷹號、淺間號）", ends: "東京 – 輕井澤 – 長野 – 上越妙高", on: "✓ 只到上越妙高，不含富山、金澤" },
  { line: "北海道新幹線", ends: "新青森 – 新函館北斗", on: "✗ JR 北海道" },
  { line: "東海道新幹線", ends: "東京 – 京都 – 大阪", on: "✗ JR 東海" },
];

const coverageRows = [
  {
    service: "隼號與小町號（東北、秋田新幹線）",
    allowed: "✓ 適用，東京 – 新青森",
    note: "全車指定席，上車前請先取得指定席券。隼號駛過新青森站後即進入 JR 北海道的營運區間，無法使用這張周遊券。",
  },
  {
    service: "東北、秋田、山形、上越新幹線",
    allowed: "✓ 適用",
    note: "可搭 JR 東日本新幹線普通車廂的指定席或自由席，仙台、盛岡、青森、秋田、山形、新潟都在周遊券範圍內。",
  },
  {
    service: "JR／東武直通特急 日光號、鬼怒川號、SPACIA鬼怒川號",
    allowed: "✓ 適用",
    note: "依 JR 東日本新聞稿，可搭從新宿直通日光、鬼怒川溫泉列車的普通車廂指定席。部分 JR 巴士路線也適用。",
  },
  {
    service: "北陸新幹線，東京–上越妙高",
    allowed: "✓ 僅 JR 東日本區間",
    note: "可使用周遊券前往輕井澤與長野。上越妙高以西由 JR 西日本營運，富山與金澤不適用。",
  },
  {
    service: "JR 東日本特急、急行、快速、普通列車（含 BRT）",
    allowed: "✓ 適用",
    note: "包括從成田機場出發的成田特快（N'EX）。",
  },
  {
    service: "東京單軌電車、青い森鐵道（Aoimori Railway）、IGR 岩手銀河鐵道、仙台機場鐵道、三陸鐵道、北越急行、越後心動鐵道（直江津–新井）",
    allowed: "✓ 適用",
    note: "以上為 JR 東日本公告可使用這張周遊券搭乘的合作鐵路路線。",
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

/** 以官方單程票價試算（普通車廂指定席、通常期），結論列在第一列。 */
const fareRows = [
  {
    journey: "5 天內東京 → 仙台 → 新青森 → 東京",
    fare: LOOP_TOTAL,
    pass: PASS_5,
    note: `✓ 5 天券省 ${LOOP_SAVING}`,
  },
  { journey: "東京 → 仙台（隼號）", fare: TOKYO_SENDAI, pass: "—", note: "車資 ¥6,270 + 指定席特急費 ¥5,160" },
  { journey: "仙台 → 新青森（隼號）", fare: SENDAI_AOMORI, pass: "—", note: "車資 ¥6,600 + 特急費 ¥4,840" },
  { journey: "新青森 → 東京（隼號）", fare: AOMORI_TOKYO, pass: "—", note: "車資 ¥10,780 + 特急費 ¥7,130" },
  {
    journey: "同一路線，再加成田特快來回",
    fare: LOOP_NEX_TOTAL,
    pass: PASS_5,
    note: `✓ 省 ${LOOP_NEX_SAVING}（N'EX 單程 ${NEX}，${WIDE_CHECKED}確認）`,
  },
  {
    journey: "只有東京 ⇄ 仙台來回",
    fare: "¥22,860",
    pass: PASS_5,
    note: "✗ 購買周遊券會多花 ¥12,140，建議按區間單獨購票",
  },
  {
    journey: "JR 東日本提供的行程範例：N'EX + 經仙台到青森的東北新幹線",
    fare: `約 ${MODEL_ROUTE}`,
    pass: PASS_5,
    note: `JR 東日本的數字，${FIRST_READ}確認`,
  },
];

const worthRows = [
  {
    plan: "5 天內東京 → 仙台 → 青森來回",
    verdict: "✓ 購買",
    why: `隼號三個區間分別購票，合計 ${LOOP_TOTAL}，周遊券為 ${PASS_5}；加上成田特快來回則是 ${LOOP_NEX_TOTAL}。`,
  },
  {
    plan: "只有東京 ⇄ 仙台",
    verdict: "✗ 買單程票",
    why: `來回 ${TOKYO_SENDAI} × 2 = ¥22,860，遠低於 ${PASS_5}。`,
  },
  {
    plan: "10 天內東京、東北一圈，再加新潟或長野",
    verdict: "✓ 購買 10 天券",
    why: `${PASS_10} 即可搭乘原有兩個地區的路線；2026 年 3 月以前需要兩張周遊券。`,
  },
  {
    plan: "僅安排從東京出發，前往日光、輕井澤或 GALA湯澤的一日遊",
    verdict: "✗ 選其他周遊券",
    why: "3 天 ¥16,000 的 JR東京廣域周遊券就能以不到一半的價格完成這些一日遊。",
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
    price: `${PASS_5} / ${PASS_10}（兒童 ¥17,500／¥25,000）`,
    days: "連續 5 天或 10 天",
    covers: "JR 東日本全線，含東北、上越、秋田、山形新幹線與到上越妙高的北陸新幹線",
    pick: "超出東京一日遊範圍，前往東北、新潟或長野",
  },
  {
    pass: "JR東京廣域周遊券",
    price: "¥16,000（兒童 ¥8,000）",
    days: "連續 3 天",
    covers: "關東一帶的 JR 東日本，加上到河口湖的富士急行、輕井澤與 GALA湯澤",
    pick: "住在東京，安排兩、三趟一日遊",
  },
  {
    pass: "JR東日本・南北海道鐵路周遊券",
    price: "¥40,000（兒童 ¥20,000）",
    days: "連續 6 天",
    covers: "JR 東日本，加上北海道新幹線與到函館、札幌、小樽的 JR 北海道",
    pick: "從東北繼續前往函館或札幌",
  },
  {
    pass: "北陸拱型周遊券",
    price: "¥35,000（兒童 ¥17,500）",
    days: "連續 7 天",
    covers: "經北陸新幹線的東京–金澤–大阪",
    pick: "從東京經金澤前往關西",
  },
  {
    pass: "JAPAN RAIL PASS（全國版）",
    price: "線上 ¥50,000 / ¥80,000 / ¥100,000（兒童 ¥25,000 / ¥40,000 / ¥50,000）",
    days: "連續 7、14 或 21 天",
    covers: "全國 JR，含東海道與北海道新幹線（希望號、瑞穗號需另付費）",
    pick: "同時去東日本與西日本的行程",
  },
];

const buySteps = [
  {
    title: "出發前線上購買，或到日本再買",
    desc: `JR 東日本在 JR-EAST Train Reservation 網站、適用範圍內的 JR EAST TRAVEL SERVICE CENTER、部分車站與合作的海外旅行社販售（新聞稿，${CHECKED}確認）。透過 Klook 等代理商購買後會取得兌換券，可至 JR 東日本主要車站兌換周遊券。`,
  },
  {
    title: "持非日本護照即可，居民也可以",
    desc: "持非日本護照者都能購買；JR 東日本不要求持有「短期滯在」在留資格，這點與北陸拱型周遊券不同。請攜帶護照正本，在 Travel Service Center 或具備護照讀取功能的指定席售票機兌換。不接受影本。",
  },
  {
    title: "選擇使用天數",
    desc: "5 天或 10 天從開始日起連續計算。舊版地區周遊券也須連續使用，因此沒有可彈性選日的版本。",
  },
  {
    title: "上車前劃位",
    desc: "普通車廂指定席已包含在內。請在上車前到售票機或 JR 售票處取得指定席券，隼號等全車指定席的列車尤其要先劃位。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR東日本鐵路周遊券可以搭什麼？",
    a: "JR 東日本所有列車的普通車廂指定席・自由席：東北（到新青森，含隼號）・秋田・山形・上越・北陸（到上越妙高）新幹線、成田特快與 JR 東日本特急・普通列車，以及東京單軌電車、青森鐵道、IGR、仙台機場鐵道、三陸鐵道、北越急行、越後心動鐵道（直江津–新井）、JR・東武直通特急日光號・鬼怒川號・SPACIA鬼怒川號和區域內的 JR 巴士。不含東海道・北海道新幹線、伊豆急行、富士急行、地鐵與高速巴士；綠色車廂與 GranClass 需另付費。2026 年 12 月 16 日確認。",
  },
  {
    q: "JR東日本鐵路周遊券 2026 年多少錢？",
    a: "JR東日本鐵路周遊券連續 5 天 ¥35,000（每天 ¥7,000；6–11 歲兒童 ¥17,500），連續 10 天 ¥50,000（每天 ¥5,000；兒童 ¥25,000）。不需要指定席的未滿 6 歲兒童不用買券，沒有學生優惠。東京 ⇄ 新青森或秋田新幹線來回 1 次，或仙台、新潟來回 2 次，車票就比 5 天券貴。它取代了東北地區周遊券（5 天 ¥30,000）與長野、新潟地區周遊券（¥27,000），兩者已於 2026 年 3 月 13 日停售。2026 年 12 月 30 日確認。",
  },
  {
    q: "東京到青森用JR東日本鐵路周遊券划算嗎？",
    a: "勉強划算。搭隼號東京 ⇄ 新青森來回單買 ¥35,820（單程 ¥17,910），比 5 天券 ¥35,000 多 ¥820。中途停仙台則達 ¥40,780，周遊券省 ¥5,780（加上成田特快來回省 ¥12,060）。只來回東京 ⇄ 仙台（¥22,860）、新潟（¥21,560）或長野（¥16,500）則不划算。行程包含京都或大阪時才適合 JR Pass。",
  },
  {
    q: "JR東日本鐵路周遊券和JR東日本・南北海道鐵路周遊券哪個好？",
    a: "要到函館或札幌，選 JR東日本・南北海道鐵路周遊券（¥40,000，連續 6 天）：光是東京 ⇄ 新函館北斗來回車票就要 ¥48,000，而 JR東日本鐵路周遊券只到新青森。只在本州旅行的話，JR東日本鐵路周遊券便宜 ¥5,000，還能搭三陸鐵道、北越急行與越後心動鐵道。",
  },
  {
    q: "JR東日本鐵路周遊券在哪裡買？",
    a: "可在 JR 東日本的 JR-EAST Train Reservation 網站、適用範圍內的 JR EAST TRAVEL SERVICE CENTER、部分車站，或合作的海外旅行社與 Klook 等代理商購買。持非日本護照者都能購買，包括在日外國居民；兌換時請攜帶護照正本。",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR東日本鐵路周遊券（連續 5 天或 10 天）",
    desc: "Klook 販售的 JR 東日本整合版鐵路周遊券，適用 JR 東日本全線，含東北、上越、秋田、山形與北陸（到上越妙高）新幹線，在 JR 東日本主要車站兌換",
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

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "JR東日本鐵路周遊券2026" }];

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
            自 2026 年 3 月起，只要一張周遊券就能暢遊東日本。本篇整理 JR 東日本周遊券的票價、適用範圍，以及哪些行程更適合使用東京廣域周遊券或 JR Pass。
          </p>
          <div className={styles.heroBadges}>
            {[`${dateLabel(COMPARE_CHECKED_ISO, LOCALE)}確認價格`, "JR 東日本官方票價", "新舊周遊券比較"].map((t) => (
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
                <p className={styles.verdictStatValue}>不在適用範圍內</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR東日本鐵路周遊券</strong>連續 5 天 <strong>{PASS_5}</strong>（每天 ¥7,000）、10 天 <strong>{PASS_10}</strong>（每天 ¥5,000），6–11 歲兒童 ¥17,500／¥25,000，不需要指定席的未滿 6 歲兒童免費。光是東京 ⇄ 新青森來回（車票 ¥35,820）或東京 → 仙台 → 新青森一圈（{LOOP_TOTAL}）就比 5 天券貴，只來回東京 ⇄ 仙台（¥22,860）或東京 ⇄ 長野（¥16,500）一次則不划算。可搭乘 JR 東日本所有列車的普通車廂：新幹線最遠到<strong>新青森、秋田、新庄、新潟、上越妙高</strong>（含輕井澤、長野），JR・東武直通特急到日光、鬼怒川溫泉，路線圖邊緣到松本、伊東、銚子。<strong>不含</strong>東海道・北海道新幹線、伊豆急行、富士急行、地鐵與高速巴士，綠色車廂需另付費。{dateLabel(COMPARE_CHECKED_ISO, LOCALE)}確認。
            </p>
            <p className={styles.verdictText}>
              自 2026 年 3 月 14 日起，這是一張涵蓋整個 JR 東日本區域的周遊券，取代了<strong>東北地區周遊券（{OLD_TOHOKU}）與長野、新潟地區周遊券（{OLD_NAGANO}）</strong>（兩者已於 2026 年 3 月 13 日停售）。成田特快與東京單軌電車也包含在內（不用周遊券時成田、羽田到東京的票價，請見<Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={textLink}>成田機場到東京交通</Link>）。這張周遊券適合前往東北地區及安排長途鐵路旅行；若以東京為住宿地點，連續 3 天安排關東一日遊，¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券</Link>較便宜；若計畫暢遊全日本，則適合選擇 7 天 ¥53,000 的 JR Pass。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR東日本鐵路周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* R01 (30 Dec 2026): price first, shared with the English page. */}
        <JrEastPassExtras locale="zh-tw" part="price" />
        <JrEastPassExtras locale="zh-tw" part="cover" />
        <JrEastPassExtras locale="zh-tw" part="worth" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>新舊比較</span>
          <h2 className={styles.sectionTitle}>2026 年改了什麼？東北、長野新潟周遊券與新周遊券比較</h2>
          <p className={styles.bodyText}>
            原有的兩款地區周遊券均已停售。JR 東日本於 2026 年 3 月 13 日停售，隔天起改為一張涵蓋原本兩個地區的 JR東日本鐵路周遊券：5 天 {PASS_5}，舊的 5 天地區券則是 {OLD_TOHOKU} 與 {OLD_NAGANO}。3 月 13 日（含）前購買的周遊券，仍可使用至有效期限屆滿。
          </p>
          <Table head={["周遊券", "價格（成人）", "地區", "販售狀態"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認日期： {CHECKED_ISO} — 新周遊券與停售依 JR 東日本的<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新聞稿</a>；舊價格依 JR 東日本已撤下的周遊券頁面（jreast.co.jp/en/multi/pass/eastpass_t.html 與 eastpass_n.html，2026 年 1–2 月的存檔）。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            JR東日本鐵路周遊券該買東北地區還是長野新潟地區？
          </h3>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            兩款舊版周遊券均已停售，現在只需在 <strong>5 天券與 10 天券</strong>之間選擇。只去一個地區（東北一圈，或新潟與長野）選 5 天券；兩個地區都去，或想放慢行程，選 10 天券，只多 ¥15,000。短程行程可能兩者都不需要：4 天的<Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">東北冬季行程（英文）</Link>（仙台、藏王、銀山溫泉）JR 車票共 ¥25,820。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路線圖</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券路線圖：哪些新幹線可以搭？</h2>
          <p className={styles.bodyText}>
            JR 東日本的新幹線皆可搭乘全線，只有北陸新幹線停在上越妙高。各路線的適用區間可參考下表：不適用的兩條路線由其他 JR 公司營運。
          </p>
          <Table head={["新幹線路線", "起訖車站", "可否使用"]}>
            {mapRows.map((row) => (
              <tr key={row.line}>
                <td className={styles.tdProvider}>{row.line}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.on}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認日期： {CHECKED_ISO} — 適用範圍依 JR 東日本的<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS 頁面</a>（附官方路線圖）與<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新聞稿</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>列車</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以搭隼號和成田特快嗎？</h2>
          <p className={styles.bodyText}>
            兩者都可以。隼號與小町號在東京–新青森之間可搭普通車廂指定席，從成田機場出發的成田特快是 JR 東日本營運的特急列車，也在周遊券的適用範圍內。不適用的是：新青森以北的北海道新幹線、綠色車廂與 GranClass，以及東海道新幹線。
          </p>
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
            最後確認日期： {CHECKED_ISO} — 路線、合作鐵道與日光特急依 JR 東日本的<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">新聞稿</a>。若行程接近適用範圍的邊界，請參考 JR 東日本官方路線圖，確認周遊券可使用至哪一站。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>金澤</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以搭北陸新幹線到金澤嗎？</h2>
          <p className={styles.bodyText}>
            只能搭一部分。JR 東日本營運北陸新幹線東京到<strong>上越妙高</strong>的區間，這個區間可使用周遊券，因此可前往<strong>輕井澤</strong>與<strong>長野</strong>。如果只到輕井澤，3 天 ¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券</Link>也能搭到輕井澤的下一站佐久平，輕井澤來回 ¥11,860 加日光來回 ¥8,280 就回本。從上越妙高到富山與<strong>金澤</strong>屬於 JR 西日本，不適用。長野更遠處的滑雪地區，可參考<Link href="/zh-tw/guides/transport/tokyo-to-hakuba">東京到白馬交通</Link>，裡面說明周遊券適用的部分（到長野的新幹線，或到白馬站的梓號特急）與不適用的部分（Alpico 巴士）。
          </p>
          <p className={styles.bodyText}>
            前往金澤，<Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券</Link>（¥35,000，{ARCH_CHECKED}確認）可搭東京–金澤–大阪。我們的<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤新幹線攻略（英文）</Link>將它與單程票和 JR Pass 比較。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券和 JR Pass 相比划算嗎？</h2>
          <p className={styles.bodyText}>
            若行程包含青森，購買周遊券就很划算：東京 → 仙台 → 新青森再回東京，單買共 {LOOP_TOTAL}，5 天券為 {PASS_5}，省 {LOOP_SAVING}。7 天的 JR Pass（線上 ¥50,000，代理商 ¥53,000）要等行程包含京都或大阪才會比較划算，因為 JR東日本鐵路周遊券不能搭東海道新幹線。
          </p>
          <Table head={["行程", "單買票價", "周遊券", "結果"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認日期： {CHECKED_ISO} — 單程車資 + 指定席特急費，成人、一般期間，依 JR 東日本 eki-net 2026 年 3 月 14 日起購票適用的價格表（<a href={EKI_URL} target="_blank" rel="noopener noreferrer">pr_tohoku_hokkaido_hayabusa_normal.pdf</a>）。旺季每段特急費多 ¥200–¥400，周遊券會更划算一些。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 預訂 JR東日本鐵路周遊券 →
            </KlookLink>
          </div>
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
            付款前請在商品頁確認兩件事：<strong>取消條件</strong>，以及<strong>可兌換周遊券的車站</strong>。滑雪季及東北賞楓季週末的新幹線座位很早就會額滿，領取周遊券後請盡早劃位。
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
          <Table head={["周遊券", "價格（成人／兒童）", "天數", "適用範圍", "適合的行程"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認日期： {COMPARE_CHECKED_ISO} — 官方頁面：<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS</a>、<a href={WIDE_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR TOKYO Wide Pass</a>、<a href={HOKKAIDO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR East-South Hokkaido Rail Pass</a>、<a href={ARCH_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Hokuriku Arch Pass</a>、<a href={JRP_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JAPAN RAIL PASS</a>（海外代理商 ¥53,000 / ¥84,000 / ¥105,000）。路線圖與一日遊請見<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={textLink}>JR東京廣域周遊券攻略</Link>與<Link href="/zh-tw/guides/transport/jr-pass-guide" style={textLink}>JR Pass 攻略</Link>。
          </p>
        </section>

        <JrEastPassExtras locale="zh-tw" part="hokkaido" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券在哪裡買？</h2>
          <p className={styles.bodyText}>
            出發前可在 JR-EAST Train Reservation 或代理商線上購買，也可以到日本後在適用範圍內的 JR EAST TRAVEL SERVICE CENTER 與部分車站購買。需要非日本護照（居住在日本的外國人也可購買），兌換時請帶護照正本。
          </p>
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
            劃位與兌換券都要用手機處理，抵達日本時就需要可用的行動數據。請參考我們的<Link href="/zh-tw/guides/esim/best-esim-japan" style={textLink}>日本網卡推薦</Link>比較。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>劃位</span>
          <h2 className={styles.sectionTitle}>JR東日本鐵路周遊券可以劃位嗎？</h2>
          <p className={styles.bodyText}>
            可以。普通車廂指定席已包含在周遊券內，不另收費。請在上車前到指定席售票機或 JR 售票處取得指定席券。綠色車廂與 GranClass 需另付費用。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日遊</span>
          <h2 className={styles.sectionTitle}>GALA湯澤與輕井澤，用周遊券還是參加一日遊？</h2>
          <p className={styles.bodyText}>
            兩地都在 JR東日本鐵路周遊券範圍內，但如果從東京出發的一日遊只有這兩個地方，¥16,000 的<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={linkStyle}>JR東京廣域周遊券</Link>（3 天；不用周遊券時輕井澤來回 ¥11,860、GALA湯澤來回 ¥14,260）或預訂一日遊更便宜。我們的<Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>東京到 GALA湯澤交通</Link>、<Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>輕井澤一日遊（英文）</Link>與<Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>日光一日遊（英文）</Link>攻略比較了各種方式。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              GALA湯澤滑雪一日遊 →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              新幹線輕井澤一日遊 →
            </KlookLink>
          </div>
          <Stay22Map place="yuzawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            往東北方向，<Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>那須野生動物園（Nasu Safari Park，英文）</Link>，可從那須鹽原站或黑磯站搭乘巴士前往（成人 ¥3,200，園內 Safari 巴士須另外付費）。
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
            在大宮，<Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>埼玉鐵道博物館（英文）</Link>最晚於前一天購票，成人票價為 ¥1,500；當天購票則為 ¥1,600。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="搭配 JR東日本鐵路周遊券可預訂的行程"
          intro="周遊券用於搭乘列車，以下商品可用來安排抵達目的地後的行程。請至商品頁面查看所選日期的價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "銀山溫泉之旅（2026–27）：一日遊、冬季與瓦斯燈（英文）" },
            { href: "/zh-tw/guides/attractions/zao-snow-monsters-tour", title: "藏王樹冰 一日遊 2026-27：最佳季節、纜車、交通與推薦行程" },
            { href: "/zh-tw/guides/transport/hokuriku-arch-pass", title: "北陸拱型鐵路周遊券 2026：漲價至 ¥35,000 還值得買嗎" },
            { href: "/zh-tw/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：新價格與是否划算" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤新幹線（2026）：時間、價格與周遊券（英文）" },
            { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "北海道鐵路周遊券（2026）：價格與是否划算" },
            { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京到GALA湯澤 2026-27：新幹線時間・票價・開放日" },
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
              5 天 {PASS_5}，10 天 {PASS_10}，含新幹線指定席。若只安排從東京出發的一日遊<Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>JR東京廣域周遊券</Link>不到一半的價格。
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
