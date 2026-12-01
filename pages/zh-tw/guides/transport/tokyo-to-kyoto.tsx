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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { kyotoArrivalShinkansenPrep, shinkansenTokyoKyoto, tokyoToKyotoTripPrep } from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-kyoto) section by section as of
// 2026-12-01 (task jtk-20261201-TR02): same sections, tables, FAQ (8) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 東京到京都新幹線 — the phrase Taiwan / Hong Kong results use for this route
// (ekitan.com/zh-tw "從東京到京都的新幹線票價和訂票方式"; 東京 京都 交通 results lead with the same pages).

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-to-kyoto";
const TITLE = "東京到京都新幹線 2026：票價、車程時間與最便宜的方式";
const H1 = "東京到京都交通 2026：新幹線票價、車程時間與最便宜的方式";
const DESC =
  "東京到京都新幹線：希望號指定席 ¥13,970、約 2 小時 15 分，夜行巴士 ¥2,500 起，JR Pass 只走一趟來回不划算。";

const CHECKED = dateLabel("2026-11-07", LOCALE);

const NOZOMI_RESERVED = "¥13,970";
const HIKARI_RESERVED = "¥13,650";
const NON_RESERVED = "¥13,320";
const NOZOMI_GREEN = "¥18,840";
const HIKARI_GREEN = "¥18,520";
const NOZOMI_TICKET = "¥4,960";
const BUS_FROM = "¥2,500";
const ROUND_TRIP_NOZOMI = "¥27,940";
const ROUND_TRIP_HIKARI = "¥27,300";

const SMARTEX_SOURCE = `smartEX 票價表（2025 年 4 月 1 日版），${CHECKED}查詢`;

const SHINKANSEN_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const optionsTable = [
  {
    option: "希望號新幹線",
    time: "約 2 小時 15 分",
    price: `指定席 ${NOZOMI_RESERVED}`,
    best: "多數旅客：最快的列車，只比光號貴 ¥320",
    source: `時間：JR東海 Tours。票價：${SMARTEX_SOURCE}`,
  },
  {
    option: "光號新幹線",
    time: "約 2 小時 40 分",
    price: `指定席 ${HIKARI_RESERVED}`,
    best: "持 JR Pass 的旅客，不必另付費用",
    source: `時間：JR東海 Tours。票價：${SMARTEX_SOURCE}`,
  },
  {
    option: "回聲號新幹線",
    time: "約 3 小時 40 分",
    price: `指定席 ${HIKARI_RESERVED}`,
    best: "很少值得選：票價與光號相同，卻慢 1 小時",
    source: `時間：JR東海 Tours。票價：${SMARTEX_SOURCE}`,
  },
  {
    option: "夜行巴士，一排 4 座（Seishun Eco Dream）",
    time: "約 7–8 小時",
    price: "¥3,300–¥12,500；限量 Super Tokuwari 票價 ¥2,500–¥2,900",
    best: "票價最低，還能省下一晚住宿",
    source: `票價：西日本JR巴士，${CHECKED}查詢。時間：JR巴士關東時刻表（2025 年 4 月 1 日修訂）`,
  },
  {
    option: "夜行巴士，一排 3 座（Grand Dream）",
    time: "約 7–8 小時",
    price: "¥5,000–¥14,500；限量 Tokuwari 票價 ¥4,400–¥14,000",
    best: "想在夜間移動、座位更寬敞",
    source: `票價：西日本JR巴士，${CHECKED}查詢。時間：JR巴士關東時刻表（2025 年 4 月 1 日修訂）`,
  },
];

const seatTable = [
  { seat: "自由席", nozomi: NON_RESERVED, hikari: NON_RESERVED, note: "不保證有座位" },
  { seat: "普通車廂指定席", nozomi: NOZOMI_RESERVED, hikari: HIKARI_RESERVED, note: "指定列車上的固定座位" },
  { seat: "綠色車廂（Green Car）", nozomi: NOZOMI_GREEN, hikari: HIKARI_GREEN, note: "只有指定席，座位較寬" },
];

const passTable = [
  { days: "7 日", agent: "¥53,000", site: "¥50,000" },
  { days: "14 日", agent: "¥84,000", site: "¥80,000" },
  { days: "21 日", agent: "¥105,000", site: "¥100,000" },
];

const nozomiAllReservedPeriods = [
  "2026 年 11 月 21 日至 23 日",
  "2026 年 12 月 25 日至 2027 年 1 月 5 日",
  "2027 年 1 月 9 日至 11 日",
  "2027 年 3 月 20 日至 22 日",
];

const faqItems: FaqItem[] = [
  {
    q: "從東京到京都最便宜的方式是什麼？",
    a: `夜行高速巴士。西日本JR巴士公布一排 4 座的 Seishun Eco Dream 限量 Super Tokuwari 票價為 ¥2,500–¥2,900，同一班車的一般票價依日期為 ¥3,300–¥12,500。${CHECKED}查詢。低價票數量有限，購買後不能變更。`,
  },
  {
    q: "搭新幹線到京都可以用 JR Pass 嗎？",
    a: `可以搭光號與回聲號，不必另付費用。僅憑 JR Pass 不能搭希望號。持票人購買專用車票即可搭乘希望號，東京到京都為 ${NOZOMI_TICKET}，每次搭乘需要 1 張，而且只能在日本境內購買。`,
  },
  {
    q: "東京到京都新幹線要多久？",
    a: "根據 JR東海 Tours，希望號約 2 小時 15 分、光號約 2 小時 40 分、回聲號約 3 小時 40 分。三種列車都行駛同一條東海道新幹線，不用轉車。",
  },
  {
    q: "希望號比光號快嗎？",
    a: `是的，因為停站較少，約快 25 分鐘。smartEX 的指定席票價為希望號 ${NOZOMI_RESERVED}、光號 ${HIKARI_RESERVED}，相差 ¥320。沒有專用車票時，JR Pass 不適用於希望號。`,
  },
  {
    q: "從東京到京都可以搭夜行巴士嗎？",
    a: "可以。JR巴士關東與西日本JR巴士營運的 Dream 號在夜間從東京車站發車，隔天清晨抵達京都車站烏丸口。依 2025 年 4 月 1 日修訂的時刻表，東京到京都約需 7 至 8 小時，抵達時間為 05:16 至 07:02。時刻會調整，購票前請確認您的出發日期。",
  },
  {
    q: "可以用外國信用卡購買新幹線車票嗎？",
    a: "可以，在 smartEX 購買，日本境內外都能訂票。可使用 Visa、Mastercard、JCB、American Express、Diners Club 與 Discover。信用卡須支援 3-D Secure，簽帳金融卡或預付卡可能被發卡機構拒絕。發卡機構可能另收海外交易手續費。",
  },
  {
    q: "東京到京都新幹線可以提前多久購票？",
    a: "smartEX 從乘車日 1 年前的上午 5:30 開始售票，直到發車前 4 分鐘。持 JR Pass 的旅客可從列車出發 1 個月前的上午 10:00 起劃位。",
  },
  {
    q: "東京到京都新幹線票價會漲嗎？",
    a: "希望號指定席會漲。JR東海與 JR西日本於 2026 年 10 月 16 日宣布，2027 年 7 月 1 日起購買的東京到京都指定席費用將調漲 ¥700。自由席費用不變。綠色車廂費用則從 2027 年 12 月 15 日起的乘車調漲。",
  },
];

const kyotoArrivalItems = [
  withKlookLocale(kyotoArrivalShinkansenPrep[0], LOCALE, {
    label: "京都車站周邊飯店",
    ctaLabel: "在 Klook 查看京都車站飯店 →",
    why: "新幹線停靠京都車站，下車後幾分鐘內就能寄放行李。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[1], LOCALE, {
    label: "四條河原町周邊飯店",
    ctaLabel: "在 Klook 查看四條河原町飯店 →",
    why: "如果晚上想去餐廳和祇園，而不是隔天一早搭車，這一區是更合適的住宿區域。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[2], LOCALE, {
    label: "京都一日精華巴士遊",
    ctaLabel: "查看京都巴士一日遊 →",
    why: "金閣寺、伏見稻荷與嵐山分散在市區不同方向，參加導覽一日遊就不必逐一安排轉乘。",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[3], LOCALE, {
    label: "京都與奈良一日遊（清水寺、伏見稻荷、奈良公園）",
    ctaLabel: "查看京都與奈良一日遊 →",
    why: "一次預訂就能參觀清水寺、伏見稻荷與奈良公園，適合搭車抵達後的第一個完整日。",
  }),
];

const tripPrepItems = [
  withKlookLocale(tokyoToKyotoTripPrep[0], LOCALE, {
    label: "東京 → 京都新幹線車票",
    ctaLabel: "查看東京 → 京都車票 →",
    why: "依日期與座位等級販售，出發前就能選好列車，並確定看富士山的 E 座。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[1], LOCALE, {
    label: "京都車站周邊飯店",
    ctaLabel: "在 Klook 查看京都車站飯店 →",
    why: "新幹線停靠這裡，夜行巴士也在這裡下車，幾分鐘內就能寄放行李。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[2], LOCALE, {
    label: "四條河原町周邊飯店",
    ctaLabel: "在 Klook 查看四條河原町飯店 →",
    why: "如果晚上想去餐廳和祇園，而不是隔天一早搭車，這一區是更合適的住宿區域。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[3], LOCALE, {
    label: "京都伏見稻荷大社小團徒步導覽",
    ctaLabel: "查看伏見稻荷徒步導覽 →",
    why: "從京都車站搭 JR 很快就到，是最容易配合抵達時間安排的半日導覽。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[4], LOCALE, {
    label: "嵐山竹林清晨徒步導覽",
    ctaLabel: "查看嵐山徒步導覽 →",
    why: "清晨出發，請排在第一個完整日的早上，而不是列車抵達的那一天。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[5], LOCALE, {
    label: "京都一日精華巴士遊",
    ctaLabel: "查看京都巴士一日遊 →",
    why: "金閣寺、伏見稻荷與嵐山分散在市區不同方向，參加導覽一日遊就不必逐一安排轉乘。",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[6], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
    why: "從京都車站下車那一刻起，即時地圖與 QR Code 電子車票都需要行動數據。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京到京都交通" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoToKyotoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            該買哪種列車與座位、何時購票，以及抵達京都前要先安排好什麼。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "JR 與巴士票價（標註查詢日）", "看富士山的座位", "該預訂什麼"].map((t) => (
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
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>東京 → 京都</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最快</p>
                <p className={styles.verdictStatValue}>希望號，約 2 小時 15 分，{NOZOMI_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜</p>
                <p className={styles.verdictStatValue}>夜行巴士，{BUS_FROM} 起</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR Pass</p>
                <p className={styles.verdictStatValue}>7 日 ¥53,000：只走一趟來回不划算</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>東京到京都</strong>搭希望號新幹線<strong>約 2 小時 15 分</strong>，在 JR 的 smartEX 購買單程指定席為{" "}
              <strong>{NOZOMI_RESERVED}</strong>（成人、一般時期，{CHECKED}查詢）。最便宜的方式是夜行高速巴士，以西日本JR巴士的限量最低票價計算
              <strong> {BUS_FROM} 起</strong>。7 日 JR Pass 透過海外代理商購買為 <strong>¥53,000</strong>，只走一趟東京到京都來回並不划算，smartEX
              來回只要 {ROUND_TRIP_NOZOMI}。本頁介紹從東京往西的行程；從京都車站出發的回程請見{" "}
              <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
                京都到東京新幹線
              </Link>
              指南。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看東京 → 京都車票 →
              </KlookLink>
              <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 JR Pass 價格 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="與車票一起預訂"
          heading="訂好座位時，一併預訂京都的飯店與導覽"
          intro="列車終點是京都車站。抵達後住的飯店，以及前往分散在市區各處景點的導覽一日遊，都可以在購買車票時一起安排。"
          items={kyotoArrivalItems}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>從東京到京都最好的交通方式是什麼？</h2>
          <p className={styles.bodyText}>
            對多數人來說是希望號指定席：最快、不用轉車，而且只比光號貴 ¥320。持 JR Pass 請搭光號；比起一晚的睡眠更在意票價，就選夜行巴士。以下價格均為成人 1 名單程，{CHECKED}查詢。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["交通方式", "時間", "價格", "適合誰", "資料來源與查詢日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {optionsTable.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.ftEsim}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.tdBestFor}>{row.best}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            價格可能變動，購買前請再確認。在來線普通列車與租車未列入，因為無法確認這條路線的業者公布數字。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新幹線票價</span>
          <h2 className={styles.sectionTitle}>東京到京都新幹線票價多少？</h2>
          <p className={styles.bodyText}>
            在 smartEX 購買，希望號指定席 <strong>{NOZOMI_RESERVED}</strong>，光號或回聲號 <strong>{HIKARI_RESERVED}</strong>。指定席與綠色車廂在淡季便宜 ¥200，旺季加 ¥200，最旺季加 ¥400。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["座位", "希望號", "光號／回聲號", "內容"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatTable.map((row) => (
                    <tr key={row.seat}>
                      <td className={styles.tdProvider}>{row.seat}</td>
                      <td className={styles.tdPrice}>{row.nozomi}</td>
                      <td className={styles.tdPrice}>{row.hikari}</td>
                      <td className={styles.tdBestFor}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            成人、單程、一般時期。資料來源：{SMARTEX_SOURCE}。
          </p>
          <p className={styles.bodyText}>
            在車站售票櫃檯購買會稍貴一些。以{" "}
            <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              東京到大阪新幹線
            </Link>
            為例，JR 公布的希望號指定席為 ¥14,720，smartEX 為 ¥14,520，因此到京都也請預估多約 ¥200。JR 沒有以可讀取的表格公布東京到京都的車站票價，所以本頁不列出。
          </p>
          <p className={styles.bodyText}>
            <strong>2027 年票價調整。</strong>JR東海與 JR西日本於 2026 年 10 月 16 日宣布，2027 年 7 月 1 日起購買的東京到京都希望號指定席費用將調漲 ¥700。自由席不變，綠色車廂費用從 2027 年 12 月 15 日起的乘車調漲。
          </p>
          <p className={styles.bodyText}>
            <strong>在 smartEX 使用外國信用卡。</strong>smartEX 接受 Visa、Mastercard、JCB、American Express、Diners Club 與 Discover，在日本境外也能訂票。信用卡須支援 3-D Secure，簽帳金融卡或預付卡可能被拒絕。如果您的卡無法註冊，Klook 也依日期與座位等級販售同一路線。新幹線指南中的{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新幹線購票方式（英文）
            </Link>
            比較表，從付款、選位與退票比較 smartEX、車站售票櫃檯、Klook 與 JR Pass。
          </p>
          <p className={styles.bodyText}>
            要繼續往西？{" "}
            <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              東京到大阪新幹線指南
            </Link>
            介紹下一站，{" "}
            <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到東京新幹線指南
            </Link>
            介紹回程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 選擇列車與座位 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>劃位</span>
          <h2 className={styles.sectionTitle}>東京到京都新幹線需要劃位嗎？</h2>
          <p className={styles.bodyText}>
            大多數日子不需要，但我們建議劃位。Klook 的路線頁面在 2026 年 11 月 13 日顯示 433 班列車，從 06:00 到 21:31，下一班車通常不會等太久。指定席 {NOZOMI_RESERVED}，只比希望號自由席貴 ¥650，JR東海本身也建議想確保座位的旅客購買指定席。
          </p>
          <p className={styles.bodyText}>
            以下日期則沒有選擇：希望號全車都是指定席，只有光號與回聲號保留自由席車廂，JR東海提醒這些車廂可能非常擁擠。{CHECKED}查詢：
          </p>
          <ul className={styles.bodyList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}><strong>{period}</strong></li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            其他日子，自由席車廂為希望號 1–2 號車、光號 1–5 號車、回聲號 1–6 號與 13–16 號車，JR東海表示可能變動。超大件行李需要購買附行李放置區的指定席，詳見{" "}
            <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到東京新幹線指南
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass 規定</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以搭希望號嗎？</h2>
          <p className={styles.bodyText}>
            僅憑 JR Pass 不行。JR 表示 JR Pass 不適用於希望號與瑞穗號的任何座位，請搭 JR Pass 適用的光號或回聲號，這些列車劃位也不必另付費用。
          </p>
          <p className={styles.bodyText}>
            想搭希望號，請購買持 JR Pass 旅客專用的希望號專用加購票。東京或品川到京都為 <strong>{NOZOMI_TICKET}</strong>，綠色車廂、指定席與自由席同價，每次搭乘需要 1 張。乘車日 1 個月前開賣，只能在日本境內的 JR 售票機、售票櫃檯與部分旅行社購買。{CHECKED}查詢。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass 試算</span>
          <h2 className={styles.sectionTitle}>只走東京到京都，JR Pass 是否划算？</h2>
          <p className={styles.bodyText}>
            不划算，只走一趟東京到京都來回並不划算。在 smartEX 買兩張指定席，希望號 {ROUND_TRIP_NOZOMI}、光號 {ROUND_TRIP_HIKARI}，遠低於最便宜的 JR Pass。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["普通車廂 JR Pass", "海外代理商", "官方網站"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passTable.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days}</td>
                      <td className={styles.tdPrice}>{row.agent}</td>
                      <td className={styles.tdPrice}>{row.site}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            成人價格，japanrailpass.net，{CHECKED}查詢。海外代理商價格為兌換券（Exchange Order）價格。
          </p>
          <p className={styles.bodyText}>
            同一週還有更多鐵路行程，例如廣島或金澤時，JR Pass 才開始划算。我們的{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 指南（英文）
            </Link>
            可依您的路線試算是否划算。
          </p>
          <KlookLink
            href={JR_PASS_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-flex" }}
          >
            透過 Klook 購買 JR Pass →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省錢方案</span>
          <h2 className={styles.sectionTitle}>從東京到京都最便宜怎麼去？</h2>
          <p className={styles.bodyText}>
            搭夜行高速巴士，<strong>{BUS_FROM} 起</strong>。這是西日本JR巴士一排 4 座 Seishun Eco Dream 的 Super Tokuwari 票價。此票價座位有限、只限成人，購買後不能變更。同一班車的一般票價依日期為 ¥3,300–¥12,500。
          </p>
          <ul className={styles.bodyList}>
            <li><strong>營運業者：</strong>JR巴士關東與西日本JR巴士，透過高速巴士網（Kousoku Bus Net）販售</li>
            <li><strong>座位：</strong>Seishun Eco Dream 一排 4 座；Grand Dream 一排 3 座，¥5,000 起（限量票價 ¥4,400）</li>
            <li><strong>日間巴士：</strong>西日本JR巴士公布 ¥2,700 起</li>
            <li><strong>開賣時間：</strong>通常為乘車日 1 個月又 1 天前的 10:00</li>
          </ul>
          <p className={styles.bodyText}>
            依 2025 年 4 月 1 日修訂的 JR巴士關東時刻表，巴士於 21:50 至 23:20 從東京車站發車，約 7 至 8 小時後的 05:16 至 07:02 抵達京都車站烏丸口。飯店通常無法這麼早入住，請先想好行李寄放地點。票價於 {CHECKED} 在西日本JR巴士網站查詢。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>車窗景色</span>
          <h2 className={styles.sectionTitle}>新幹線哪一側看得到富士山？</h2>
          <p className={styles.bodyText}>
            從東京往京都是右側。JR東海建議<strong>普通車廂選 E 座、綠色車廂選 D 座</strong>，其富士山介紹頁面也將富士山標示在右側。JR東海同時表示，視天氣可能看不到富士山。{CHECKED}查詢。要選座位代號必須購買指定席，搭自由席無法確保看到這片景色。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵達前</span>
          <h2 className={styles.sectionTitle}>抵達京都前應該先預訂什麼？</h2>
          <p className={styles.bodyText}>
            先訂列車與第一晚的飯店，接著是有固定開始時間的導覽行程。從東京搭希望號約 2 小時 15 分後抵達京都，上午出發就能空出整個下午。若搭夜行巴士抵達，第一天上午的行程請排得輕鬆一些。
          </p>
          <p className={styles.bodyText}>
            選擇住宿區域請見{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>
              京都住宿區域指南（英文）
            </Link>
            。{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>
              京都 3 日行程（英文）
            </Link>
            安排景點順序，{" "}
            <Link href="/guides/transport/kyoto-transportation" style={linkStyle}>
              京都交通指南（英文）
            </Link>
            介紹巴士與電車。只有一天？本頁比較交通方式，{" "}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>
              東京出發京都一日遊（英文）
            </Link>
            則規劃觀光行程。若兩個城市共有五天，{" "}
            <Link href="/guides/attractions/japan-5-day-itinerary" style={linkStyle}>
              日本 5 日行程（英文）
            </Link>
            在東京住三晚後，於第 4 天搭這班列車。
          </p>
        </section>

        <KlookTripPrep
          label="京都的頭幾天"
          heading="京都頭幾天要預訂的項目"
          intro="同樣的清單，依多數行程需要的順序排列：車票、飯店、導覽一日遊，最後是行動數據。"
          items={tripPrepItems}
        />

        <HotelStayBlock city="kyoto" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>旅行提示</span>
          <h2 className={styles.sectionTitle}>東京到京都移動的小提醒</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>京都車站有南北兩側</p>
              <p className={styles.whoForDesc}>
                JR 夜行巴士停靠烏丸口，新幹線驗票閘門則在八條口。帶著行李出發前，請先確認飯店位於哪一側。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>行李先寄送</p>
              <p className={styles.whoForDesc}>
                利用宅急便提前一天把大件行李從東京的飯店寄到京都，就能輕裝移動，不必拖著行李箱穿過擁擠的車站。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>IC 卡不能搭新幹線</p>
              <p className={styles.whoForDesc}>
                Suica 或 PASMO 不能支付新幹線車資，需要另外購買新幹線車票。可在售票機、售票櫃檯購買，或出發前線上購票。
              </p>
            </div>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "東京出發京都一日遊：列車、費用與行程（2026，英文）" },
            { href: "/guides/attractions/japan-5-day-itinerary", title: "日本 5 日行程：東京與京都逐日安排（2026，英文）" },
            { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線 2026：票價、車程時間與購票方式" },
            { href: "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到東京新幹線 2026：票價、車程時間與購票方式" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤（2026）：光輝號時刻、座位與是否划算（英文）" },
            { href: "/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary", title: "東京、京都、大阪 7 日行程（2026，英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 日行程（2026）：兩週逐日安排（英文）" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出發京都與奈良一日遊（2026，英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：是否划算（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新幹線指南 2026：車票、周遊卡與提示（英文）" },
            { href: "/guides/transport/kyoto-transportation", title: "京都交通（2026）：各景點路線與車資（英文）" },
            { href: "/guides/transport", title: "日本交通方式比較（英文）" },
            { href: "/guides/transport/kyoto-subway-bus-pass", title: "京都地鐵巴士一日券是否划算？（2026，英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>正在規劃日本鐵路旅行？</h2>
            <p className={styles.ctaBannerDesc}>
              比較 JR Pass 與按區間單獨購票，以 2026 年價格與實際路線範例確認 JR Pass 對您的行程是否划算。
            </p>
            <Link href="/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              閱讀 JR Pass 指南（英文）→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
