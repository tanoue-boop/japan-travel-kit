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
import {
  jrHarukaUrl,
  nankaiRapitUrl,
  jrKansaiAreaPass,
  klookEsim,
  luggageDeliveryCards,
  osakaStayAreas,
  kyotoStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/transport/haruka-vs-nankai-rapit, as of 2026-12-10 (task
// jtk-20261209-TR02). Same sections, table, question sections (6), FAQ (9) and Klook CTAs as the
// English page, in the same order. Every fare, time, date and source is the English page's
// (westjr.co.jp, nankai.co.jp, kansai-airport.or.jp, japanrailpass.net); nothing added.
// Title term: HARUKA vs 南海 Rapi:t 比較 — the comparison as Taiwan / Hong Kong results title it
// (trvlogue.com/zh-Hant "Haruka vs. Rapi:t 實測比較", travel.yam.com/post/2402 "HARUKA、Rapi:t、
// 利木津巴士比較", thejapanode.com/zh-tw). Names follow the site's osaka-airport-transfer and
// kansai-area-pass: HARUKA、南海 Rapi:t、關西機場、HARUKA 單程票、Rapi:t 數位車票、JR 關西地區鐵路周遊券.
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/haruka-vs-nankai-rapit";
// C01 (24 Dec 2026, task jtk-20261224-C01): the landing query is "haruka namba" — readers asking whether
// HARUKA goes to Namba. Title = H1 = og = JSON-LD headline now answer that (1st title change). Fares
// re-read today: JR West HARUKA One-way Ticket Tennoji ¥1,600 / Osaka, Shin-Osaka ¥1,900 / Kyoto ¥2,700;
// Nankai Rapi:t digital ticket ¥1,410 (Super Seat ¥1,590).
const TITLE = "HARUKA vs 南海 Rapi:t 比較 2026：去難波搭哪個？";
const H1_LINE = "HARUKA vs 南海 Rapi:t 比較 2026：";
const H1_REST = "去難波搭哪個？最快 34 分鐘";
const DESC =
  "HARUKA 不停難波：關西機場到難波搭南海 Rapi:t，最快 34 分鐘、¥1,410。HARUKA 開往天王寺、大阪、新大阪與京都（京都 ¥2,700）。";
const FARES_CHECKED = dateLabel("2026-12-24", "zh-tw");

const CHECKED = dateLabel("2026-11-08", LOCALE);
const FREQ_CHECKED = dateLabel("2026-11-06", LOCALE);
const HARUKA_SRC = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const RAPIT_SRC = "https://www.nankai.co.jp/en_railway/ticket/rapit";

const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const EVERY = "每 30–40 分鐘一班（9:00–20:00），其他時段每小時一班";
const HARUKA_SEATS = "指定席與自由席車廂";
const AREA_YES = "可以（自由席；指定席最多 2 次）";

const destinationRows = [
  {
    dest: "建議",
    train: "京都、新大阪、梅田、天王寺搭 HARUKA；難波搭 Rapi:t",
    time: "34–75 分鐘",
    fare: "¥1,410–¥2,700",
    freq: "—",
    seats: "—",
    jrPass: "僅 HARUKA",
    areaPass: "僅 HARUKA",
  },
  { dest: "京都", train: "JR HARUKA", time: "約 75 分鐘", fare: "¥2,700", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "新大阪", train: "JR HARUKA", time: "約 50 分鐘", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "大阪站（梅田）", train: "JR HARUKA", time: "約 45 分鐘", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "天王寺", train: "JR HARUKA", time: "約 30 分鐘", fare: "¥1,600", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  {
    dest: "難波（道頓堀、心齋橋）",
    train: "南海 Rapi:t",
    time: "最快 34 分鐘",
    fare: "¥1,410（超級座席 ¥1,590）",
    freq: "請見南海時刻表",
    seats: "全車指定席",
    jrPass: "不可以",
    areaPass: "不可以",
  },
];

const questionSections = [
  {
    id: "faster",
    q: "到大阪搭 HARUKA 還是 Rapi:t 比較快？",
    a: "要看您去大阪的哪一區。往難波，Rapi:t 是最快的列車，最快 34 分鐘（南海機場急行約 45 分鐘）。往天王寺、大阪站（梅田）與新大阪，HARUKA 是直達列車，分別約 30、45 與 50 分鐘。",
    more: "HARUKA 不停難波，Rapi:t 也不到梅田或新大阪，中途轉車會抵銷原本節省的時間。請選擇在離飯店最近的車站下車的列車。",
  },
  {
    id: "kyoto",
    q: "從關西機場到京都最快的列車是 HARUKA 還是南海？",
    a: "是 JR HARUKA。從關西機場直達京都站約 75 分鐘，使用 HARUKA 單程票成人 ¥2,700，也可使用 JR Pass 或 JR 關西地區鐵路周遊券搭乘。南海 Rapi:t 只到難波，不到京都，至少要轉車一次。",
    more: "JR 西日本表示 HARUKA 單程票無法在日本境內購買，適用於持外國護照、以「短期滯在」身分入境的旅客，請在出發前備妥。使用此車票不得中途出站。",
  },
  {
    id: "airport-express",
    q: "去難波搭南海 Rapi:t 還是機場急行？",
    a: "想要指定席又要最快（最快 34 分鐘），請搭 Rapi:t；不想多付特急費用，請搭南海機場急行，只需普通車票，約 45 分鐘。",
    more: "搭 Rapi:t 除了車資還要加付特急費用：一般席 ¥700、超級座席（Super Seat）¥910；南海的 Rapi:t 數位車票已包含車資與特急費用，票價為 ¥1,410（超級座席 ¥1,590）。兩者都行駛於關西機場與難波之間，都無法使用 JR Pass。",
  },
  {
    id: "cheaper",
    q: "HARUKA 和 Rapi:t 哪個比較便宜？",
    a: "以外國旅客的優惠車票來看，Rapi:t 比較便宜：南海 Rapi:t 數位車票到難波 ¥1,410；JR 西日本 HARUKA 單程票到天王寺 ¥1,600，到大阪或新大阪 ¥1,900。持 JR Pass 或 JR 關西地區鐵路周遊券的話，搭 HARUKA 不必另購車票。",
    more: "JR 西日本註明 HARUKA 單程票自 2026 年 11 月 1 日起售出的車票調整價格，所以較舊的攻略仍寫著其他金額。兩種車票到達的車站不同，請比較到您飯店的票價，而不是只看標示的金額。",
  },
  {
    id: "jr-pass",
    q: "JR Pass 可以搭 HARUKA 嗎？",
    a: "可以。HARUKA 是 JR 西日本的特急列車，JAPAN RAIL PASS 官方網站寫明周遊券可搭乘特急列車。Rapi:t 由南海電鐵營運，因此無法使用 JR Pass。",
    more: "JR 西日本的 JR 關西地區鐵路周遊券也可搭 HARUKA 的自由席，並可劃指定席最多 2 次。關西機場站的售票櫃檯營業時間為上午 5:30 至晚上 11:00。",
  },
  {
    id: "rapit-seats",
    q: "搭 Rapi:t 需要劃位嗎？",
    a: "需要。Rapi:t 全車皆為指定席，每位乘客除了車資，還需要指定班次的特急券。南海的 Rapi:t 數位車票把兩者合在一起，僅限所選日期當天使用。",
    more: "南海規定未使用的數位車票最晚可於列車發車前 5 分鐘在系統內退票。一般席在 1 至 4 號車廂，超級座席在 5、6 號車廂，兩種座位的車程相同。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "HARUKA 有停難波嗎？",
    a: `沒有。HARUKA 從關西機場開往天王寺、大阪站、新大阪與京都。往難波最快的列車是南海 Rapi:t，最快 34 分鐘，Rapi:t 數位車票 ¥1,410（${FARES_CHECKED}在南海官網確認）。`,
  },
  ...questionSections.map((s) => ({ q: s.q, a: s.a })),
  {
    q: "可以在關西機場購買 HARUKA 單程票嗎？",
    a: "不可以。JR 西日本表示 HARUKA 單程票不在日本境內販售。請在出發前購買，抵達日本後憑護照領取或啟用。Rapi:t 數位車票由南海在線上販售，須指定日期。",
  },
  {
    q: "ICOCA & HARUKA 套票還有販售嗎？",
    a: `${CHECKED}確認的 JR 西日本英文車票頁面，列出 HARUKA 單程票作為外國旅客的 HARUKA 優惠車票，沒有列出 ICOCA & HARUKA 套票。ICOCA 卡須另外在關西機場站的售票機購買，JR 西日本表示無法使用信用卡購買。`,
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "JR HARUKA 機場特急車票",
    ctaLabel: "查看 HARUKA 車票 →",
    url: HARUKA_URL,
    why: "前往京都、新大阪、梅田或天王寺時使用。JR 西日本的 HARUKA 優惠車票不在日本境內販售，必須在出發前購買。",
  },
  {
    label: "南海特急 Rapi:t 車票",
    ctaLabel: "查看 Rapi:t 車票 →",
    url: RAPIT_URL,
    why: "前往難波、道頓堀與心齋橋時使用。Rapi:t 全車指定席，先買好指定班次的車票，抵達後就不必排隊購票。",
  },
  {
    label: "JR 關西地區鐵路周遊券（1–4 日）",
    ctaLabel: "查看 JR 關西地區鐵路周遊券 →",
    url: klookFor(jrKansaiAreaPass.url, LOCALE),
    why: "如果您也要搭 JR 去京都、奈良或姬路，值得比較價格：JR 西日本的這張周遊券可從機場搭 HARUKA 的自由席。",
  },
  {
    label: "難波飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "Rapi:t 開到難波，住在這裡的話，長途飛行後不必再轉車。",
  },
  {
    label: "梅田／大阪站周邊飯店",
    ctaLabel: "在 Klook 查看梅田飯店 →",
    url: klookFor(osakaStayAreas[0].url, LOCALE),
    why: "HARUKA 停靠大阪站，從關西機場不用轉車約 45 分鐘。",
  },
  {
    label: "京都站周邊飯店",
    ctaLabel: "在 Klook 查看京都站飯店 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    why: "京都站是 HARUKA 的終點站，從機場直達約 75 分鐘，無須轉車。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "月台號碼、車票 QR Code 與飯店地圖都在手機上，在出發前安裝好，通過海關時就能上網。",
  },
  withKlookLocale(luggageDeliveryCards.harukaVsRapit, LOCALE, {
    label: "行李配送（大阪、京都飯店 ⇔ 關西機場）",
    ctaLabel: "查看飯店到關西機場的行李配送 →",
    why: "搭乘 HARUKA 或 Rapi:t 後，從車站到飯店仍須自行搬運行李。從大阪或京都的飯店寄出，抵達關西機場後即可領取行李；請在商品頁面確認您的飯店是否在服務範圍內。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送攻略（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "HARUKA 與南海 Rapi:t 比較" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwHarukaVsNankaiRapitPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE}
            <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            一種開往難波，另一種開往天王寺、梅田、新大阪與京都。該搭哪一種，取決於您的住宿地點。
          </p>
          <div className={styles.heroBadges}>
            {[`票價 ${CHECKED}確認`, "依目的地比較", "JR Pass 規定"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>HARUKA 不停難波：HARUKA 停靠天王寺、大阪、新大阪與京都，從關西機場去難波請搭南海 Rapi:t，最快 34 分鐘、Rapi:t 數位車票 ¥1,410。</strong>JR HARUKA 從關西機場直達京都約 75 分鐘，使用 JR 西日本的 HARUKA 單程票 ¥2,700。<strong>去新大阪與梅田（大阪站）</strong>同樣是 HARUKA 直達，分別約 50 與 45 分鐘，票價都是 ¥1,900；JR Pass 可搭 HARUKA，但不能搭 Rapi:t。成人票價於{FARES_CHECKED}在 JR 西日本與南海官網重新確認；車程時間依關西機場與南海的資料，{CHECKED}確認。
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem", marginBottom: "1.25rem" }}>
          <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            去難波：在 Klook 查看 Rapi:t 車票 →
          </KlookLink>
          <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            去京都、梅田：在 Klook 查看 HARUKA 車票 →
          </KlookLink>
        </div>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>難波、心齋橋</p>
                <p className={styles.verdictStatValue}>Rapi:t（最快 34 分鐘，¥1,410）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>梅田、新大阪</p>
                <p className={styles.verdictStatValue}>HARUKA（45–50 分鐘，¥1,900）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>京都</p>
                <p className={styles.verdictStatValue}>HARUKA（75 分鐘，¥2,700）</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              ¥1,210 的 JR 關西機場快速、利木津巴士、專車與伊丹機場，請見<Link href="/zh-tw/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>關西機場到大阪市區交通攻略</Link>的比較；末班列車後抵達、0:15 的深夜巴士，以及<Link href="/zh-tw/guides/transport/osaka-airport-transfer#by-destination" style={{ fontWeight: 600 }}>關西機場到大阪</Link>的專車也在同一頁。直接去京都的話，HARUKA、利木津巴士與共乘接駁的比較請見<Link href="/zh-tw/guides/transport/kansai-airport-to-kyoto" style={{ fontWeight: 600 }}>關西機場到京都</Link>。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依目的地</span>
          <h2 className={styles.sectionTitle}>HARUKA 與 Rapi:t 依目的地比較</h2>
          <p className={styles.bodyText}>
            表中每個車站都只有其中一種列車直達，找到離飯店最近的車站，就知道該搭哪一種。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", textAlign: "left", fontSize: "0.8rem", paddingTop: "0.5rem" }}>
                  {CHECKED}確認。外國旅客優惠車票的成人單程票價。
                </caption>
                <thead>
                  <tr>
                    {["從關西機場到", "直達列車", "車程", "成人單程", "班距", "座位", "JR Pass", "JR 關西地區鐵路周遊券"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{row.train}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freq}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                      <td>{row.jrPass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.areaPass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            HARUKA 票價：JR 西日本的 HARUKA 單程票，適用於持外國護照、以「短期滯在」身分入境的旅客，2026 年 11 月 1 日起售出的車票調整價格。Rapi:t 票價：南海的 Rapi:t 數位車票（一般席；括號內為超級座席）。HARUKA 車程與班距：關西機場（班距於{FREQ_CHECKED}確認）；Rapi:t 車程：南海。周遊券適用範圍：JR 西日本與 JAPAN RAIL PASS 官方網站。JR 西日本的車票頁面沒有列出 ICOCA &amp; HARUKA 套票；目前外國旅客的 HARUKA 優惠車票是 HARUKA 單程票，ICOCA 卡須在車站另外購買。HARUKA 的一般票價與南海的普通車資，在本次查閱的頁面中皆未公布，因此未列出。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後確認：票價 2026-12-24、時刻 2026-12-05；{HARUKA_SRC}；{RAPIT_SRC}；https://www.nankai.co.jp/en_railway/access-timetable
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 HARUKA 車票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 Rapi:t 車票 →
            </KlookLink>
          </div>
        </section>

        {questionSections.map((s) => (
          <section key={s.id} className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>{s.q}</h2>
            <p className={styles.bodyText}>{s.a}</p>
            <p className={styles.bodyText}>{s.more}</p>
            {s.id === "jr-pass" && (
              <p className={styles.bodyText}>
                如果這幾天也要搭 JR 去京都、奈良或姬路，請把<Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>和按區間單獨購票的費用比較。到了市區，兩種機場列車都不適用<Link href="/zh-tw/guides/transport/osaka-metro-pass" style={linkStyle}>大阪地鐵一日券</Link>，這張票從搭上地鐵才開始使用。
              </p>
            )}
            {s.id === "kyoto" && (
              <p className={styles.bodyText}>
                HARUKA 的終點站是京都站，所以<Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>京都住宿區域攻略（英文）</Link>建議停留天數較短的旅客優先考慮京都站周邊。要分住兩座城市的話，<Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" style={linkStyle}>大阪與京都 3 天行程（英文）</Link>提供大阪與京都兩地的每日行程安排。抵達當天就去京都的話，1 日版<Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>與 HARUKA 到京都的單程票同為 ¥2,700，而且可搭 HARUKA。從京都站前往各主要景點的列車或巴士，以及 ¥230 的巴士車資，請見<Link href="/zh-tw/guides/transport/kyoto-transportation" style={linkStyle}>京都交通攻略</Link>。
              </p>
            )}
            {s.id === "faster" && (
              <p className={styles.bodyText}>
                還沒訂飯店嗎？<Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>大阪住宿區域攻略（英文）</Link>比較了難波、梅田與天王寺，也寫明各區可搭哪一種機場列車。
              </p>
            )}
          </section>
        ))}

        <p className={styles.bodyText}>
          HARUKA 與 Rapi:t 的電子車票 QR Code 都在手機上，入境大廳就需要行動數據。出發前安裝的 eSIM 價格、docomo／SoftBank 線路，以及和原門號漫遊的 7 天費用比較，請看{" "}
          <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>。
        </p>

        <KlookTripPrep
          label="出發前預訂"
          heading="抵達關西機場前該預訂什麼？"
          intro="選好列車後，以下是讓抵達當天更順利的預訂。特別是 HARUKA 優惠車票，到了日本就買不到。"
          items={tripPrep}
        />

        <BookingEsimCard lead="在關西機場入境嗎？出發前先準備好行動數據。" />

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>結論</span>
          <h2 className={styles.sectionTitle}>HARUKA 還是 Rapi:t：該搭哪一種？</h2>
          <p className={styles.verdictText}>
            這兩種列車開往大阪的不同區域，幾乎不必二選一。前往<strong>難波</strong>與大阪南部，<strong>南海 Rapi:t</strong> 是直達列車，優惠車票也比較便宜。
          </p>
          <p className={styles.verdictText}>
            前往<strong>天王寺、梅田、新大阪或京都</strong>，或持有 JR Pass、JR 關西地區鐵路周遊券的話，<strong>JR HARUKA</strong> 不用轉車就能到。請依飯店附近的車站選擇列車。
          </p>
        </section>

        <EsimCtaBottom />

        <HotelStayBlock city="osaka" areas={["namba", "tennoji", "umeda"]} />
        <HotelStayBlock city="kyoto" />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
            { href: "/zh-tw/guides/transport/osaka-airport-transfer", title: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：日本旅行值得買嗎？" },
            { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
            { href: "/zh-tw", title: "繁體中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>購買關西機場列車車票</h2>
            <p className={styles.ctaBannerDesc}>
              出發前買好 HARUKA 或 Rapi:t 車票，抵達關西機場後直接前往月台。
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={HARUKA_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                購買 HARUKA 車票 →
              </KlookLink>
              <KlookLink href={RAPIT_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                購買 Rapi:t 車票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
