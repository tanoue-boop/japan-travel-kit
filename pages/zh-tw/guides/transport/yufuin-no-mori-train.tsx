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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
  yufuinNoMoriSeatUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Taiwanese Traditional Chinese edition of /guides/transport/yufuin-no-mori-train, as of 2026-12-19
// (task jtk-20261219-TR03). Same sections, tables, FAQ (5) and CTAs as the English page (reworked
// 18 Dec 2026, R01), in the same order. Every time, fare and date is the English page's (JR Kyushu,
// checked 18 Dec 2026); nothing added and no first-hand claims.
// Title term: 由布院之森 預約 (Taiwan / Hong Kong); 時刻表, 訂位 and JR Pass in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 19 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/yufuin-no-mori-train";
const SLUG = "zh-tw-yufuin-no-mori-train";
const TITLE = "由布院之森 預約 2026：時刻表、JR Pass 訂位與票價";
const DESC =
  "由布院之森預約與 2026 時刻表：博多到由布院約 2 小時 10～20 分，單程 ¥6,130，全車指定席，持 JR Pass 不必另付費。";

const CHECKED_ISO = "2026-12-18";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HOTELS_URL = klookFor(yufuinHotelsUrl, LOCALE);
const SEAT_URL = klookFor(yufuinNoMoriSeatUrl, LOCALE);
const TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const TRIPCOM_YUFUIN = tripcomHotelListUrl("yufu", SLUG);
const TRIPCOM_BEPPU = tripcomHotelListUrl("beppu", SLUG);
const AGODA_YUFUIN = agodaCityUrl("yufu", LOCALE, SLUG);

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Train = { no: string; from: string; dep: string; hita: string; yufuin: string; end: string };

/** JR 九州自 2026 年 3 月 14 日起適用的時刻表（2026 年 12 月 18 日於日文列車頁面確認）。 */
const down: Train[] = [
  { no: "由布院之森 1 號", from: "博多", dep: "9:17", hita: "10:37", yufuin: "11:31 抵達", end: "開到由布院為止" },
  { no: "由布院之森 3 號", from: "博多", dep: "10:11", hita: "11:33", yufuin: "12:32 發車", end: "繼續開往大分（13:20 抵達）及別府（13:31 抵達）" },
  { no: "由布院之森 5 號", from: "博多", dep: "14:38", hita: "15:56", yufuin: "16:50 抵達", end: "開到由布院為止" },
];
const up: Train[] = [
  { no: "由布院之森 2 號", from: "由布院", dep: "12:01", hita: "13:01", yufuin: "博多 14:19 抵達", end: "由布院發車" },
  { no: "由布院之森 4 號", from: "別府", dep: "14:36", hita: "16:53", yufuin: "博多 18:10 抵達", end: "大分 14:58、由布院 15:56 發車" },
  { no: "由布院之森 6 號", from: "由布院", dep: "17:17", hita: "18:12", yufuin: "博多 19:27 抵達", end: "由布院發車" },
];

type Step = { step: string; what: string; where: string };

const steps: Step[] = [
  {
    step: "1. 確認周遊券可搭",
    what: "JAPAN RAIL PASS（全國版 JR Pass）：可以（所有 JR 特急）。JR九州鐵路周遊券：全九州版與北部九州版可以，南部九州版不適用於此路線。",
    where: "japanrailpass.net、JR 九州周遊券頁面",
  },
  {
    step: "2. 確認免費劃位次數",
    what: "全九州版：不限次數。北部九州版：合計最多 6 次，由布院之森每次劃位將使用 1 次額度（來回用 2 次）。",
    where: "JR 九州周遊券頁面",
  },
  {
    step: "3. 選擇列車",
    what: "博多發車的 1、3、5 號（9:17、10:11、14:38），回程的 2、4、6 號（由布院 12:01、15:56、17:17）。全車皆為指定席。",
    where: "上方時刻表",
  },
  {
    step: "4. 上車前訂位",
    what: "在九州的 JR 九州售票櫃檯「綠色窗口（みどりの窓口）」或指定席售票機免費劃位。車上無法指定座位。",
    where: "博多站或 JR 九州各站",
  },
  {
    step: "或：抵達日本前先訂位",
    what: "在 JR KYUSHU RAIL PASS Online Booking 預訂這類 D&S（觀光列車）座位，每個區間 ¥1,500（兒童半價），不占用 6 次免費劃位額度。",
    where: "JR KYUSHU RAIL PASS Online Booking",
  },
  {
    step: "5. 上車",
    what: "以周遊券通過驗票閘門，指定席車票與周遊券一起保管。JR 九州說明只持指定席車票無法通過自動驗票閘門。",
    where: "博多、由布院或別府",
  },
];

type Fare = { item: string; price: string; note: string };

const fares: Fare[] = [
  { item: "博多 → 由布院，一般車票", price: FARE, note: `車資 + 特急列車指定席費用，成人單程。來回 ${RETURN}` },
  { item: "博多 → 由布院，九州網路車票（僅限線上）", price: NET_FARE, note: "JR 九州僅限網路購買的優惠車票，指定席" },
  { item: "博多 → 日田，一般車票", price: "¥4,160", note: "九州網路車票為 ¥3,030" },
  { item: "旺季與淡季", price: "依日期而異", note: "JR 九州：特急列車指定席費用依乘車日期不同，上方 ¥6,130 為 JR 九州公布的合計金額" },
  { item: "持周遊券線上預先訂位", price: "¥1,500", note: "JR KYUSHU RAIL PASS Online Booking 每個區間；在九州的車站劃位免費" },
  { item: "參考：高速巴士 福岡（天神）→ 由布院", price: "¥3,250", note: "約 2 小時 25 分，網路優惠票價 ¥2,880" },
];

const faqItems: FaqItem[] = [
  {
    q: "由布院之森可以用 JR Pass 搭乘嗎？",
    a: "可以。JAPAN RAIL PASS（全國版 JR Pass）可搭乘所有 JR 特急列車的指定席；JR九州鐵路周遊券則是全九州版（免費劃位不限次數）與北部九州版（最多 6 次）可以搭乘，南部九州版不行。全車皆為指定席，請在上車前訂位。",
  },
  {
    q: "持 JR Pass 要如何預約由布院之森？",
    a: "上車前在九州的 JR 九州售票櫃檯（綠色窗口）或指定席售票機免費劃位。持 JR九州鐵路周遊券者也可在 JR KYUSHU RAIL PASS Online Booking 預先訂位，每個區間 ¥1,500。車上無法指定座位。",
  },
  {
    q: "不用周遊券搭由布院之森要多少錢？",
    a: `博多到由布院成人單程 ${FARE}（基本車資加上特急列車指定席費用，特急費依乘車日期不同），來回 ${RETURN}；JR 九州的「九州網路車票」為 ${NET_FARE}。博多到日田為 ¥4,160。${CHECKED}於 JR 九州列車頁面確認。`,
  },
  {
    q: "由布院之森時刻表：博多幾點發車？",
    a: "9:17（1 號）、10:11（3 號，續行至別府 13:31）與 14:38（5 號）。由布院回程 12:01、15:56（4 號，別府 14:36 發車）與 17:17，分別於 14:19、18:10、19:27 抵達博多。此為 JR 九州自 2026 年 3 月 14 日起適用的時刻表。",
  },
  {
    q: "由布院之森每天都有行駛嗎？",
    a: "依 JR 九州列車行駛日程（2026 年 10 月 22 日版），2026 年 12 月 5 日至 2027 年 2 月 28 日每天來回各 3 班皆行駛，但 2027 年 1 月 13～15 日與 18～21 日，3 號與 4 號將改由特急「由布」號列車行駛，時刻與停靠站維持不變。2027 年 3 月起的行駛日預計 1 月中旬公布。",
  },
];

const PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR九州鐵路周遊券（北部九州、南部九州、全九州）",
    ctaLabel: "查看 JR九州周遊券 →",
    why: "博多–由布院來回單獨購票 ¥12,260；北部九州版 3 天 ¥15,000 並含由布院之森指定席，若在周遊券有效期間內再前往別府或長崎就比較划算。",
  },
  {
    label: "由布院飯店",
    ctaLabel: "查看由布院飯店 →",
    why: "回博多的由布院之森末班車 17:17 從由布院發車。在由布院住一晚，單程約 2 小時的車程就能換來一整天在溫泉街的時間。",
  },
  {
    label: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府、別府地獄巡禮",
    ctaLabel: "查看由布院、別府一日遊 →",
    why: "如果您想搭的日期列車已客滿，從福岡出發的巴士一日遊一次預約就能去由布院與別府地獄。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "線上訂位於 1 個月前的日本時間 10:00 開放，取票號碼以電子郵件寄送，抵達日本後就需要行動數據。",
  },
];
const prepItems: KlookTripPrepItem[] = yufuinNoMoriSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, PREP_ZH[i] ?? {}),
);

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, caption, children }: { head: string[]; caption?: string; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption && (
            <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>{caption}</caption>
          )}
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

function TrainTable({ caption, trains, toLabel }: { caption: string; trains: Train[]; toLabel: string }) {
  return (
    <Table caption={caption} head={["列車", "發車", "日田", toLabel, "行駛區間"]}>
      {trains.map((t) => (
        <tr key={t.no}>
          <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{t.no}</td>
          <td style={cell}>{t.from} {t.dep}</td>
          <td style={cell}>{t.hita}</td>
          <td className={styles.tdPrice} style={cell}>{t.yufuin}</td>
          <td style={cell}>{t.end}</td>
        </tr>
      ))}
    </Table>
  );
}

export default function ZhTwYufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            JR 九州從博多開往由布院的觀光特急「由布院之森」（ゆふいんの森）2026 年資訊：每班列車的時刻、持 JR Pass 或 JR九州鐵路周遊券訂位的方式，以及沒有周遊券時的票價。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "JR 九州公布的時刻與票價", "列車行駛日程至 2027 年 2 月"].map((t) => (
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
                <p className={styles.verdictStatLabel}>博多 → 由布院</p>
                <p className={styles.verdictStatValue}>約 2 小時 10～20 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass 或北部九州、全九州版周遊券</p>
                <p className={styles.verdictStatValue}>指定席不必另付費</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>沒有周遊券，成人單程</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>由布院之森</strong>全車皆為指定席，博多到由布院約 2 小時 10～20 分，每天來回各 3 班。<strong>JAPAN RAIL PASS</strong>與<strong>全九州版、北部九州版鐵路周遊券</strong>都可以搭乘，上車前在 JR 九州售票櫃檯或售票機免費劃位即可（北部九州版免費劃位 6 次，全九州版不限次數）。沒有周遊券時，基本車資加上特急列車指定席費用，合計成人<strong>單程 {FARE}</strong>（JR 九州的「九州網路車票」為 {NET_FARE}）。以上為 JR 九州公布的數字，{CHECKED}確認。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                JR九州鐵路周遊券 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                由布院飯店 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="建議一併預約"
          heading="訂位當天一併預約的項目"
          intro="由布院之森的座位須透過 JR 九州預約。可用於預約指定席的鐵路周遊券、由布院的住宿、列車客滿時的替代方案，以及取票需要的行動數據，建議在訂位時一併安排。"
          items={prepItems}
        />

        <section className={styles.comparisonSection} id="timetable">
          <span className={styles.sectionLabel}>時刻表</span>
          <h2 className={styles.sectionTitle}>2026 年由布院之森時刻表</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>每天來回各 3 班：博多 9:17、10:11、14:38 發車，由布院 12:01、15:56、17:17 回程。</strong>3 號列車經由布院繼續開往大分與別府（13:31），4 號從別府發車（14:36），其餘 4 班只行駛博多–由布院。此為 JR 九州自 2026 年 3 月 14 日起適用的時刻表，{CHECKED}仍然有效。
          </p>
          <TrainTable caption="博多 → 由布院、別府" trains={down} toLabel="由布院" />
          <TrainTable caption="由布院、別府 → 博多" trains={up} toLabel="抵達" />
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}。資料來源：{ext(JRK_TRAIN_URL, "JR 九州 由布院之森時刻表（日文）")}（{JRK_TRAIN_URL}）。所有班次也停靠鳥栖、久留米、天瀨、豐後森。3 號在由布院 JR 九州公布的是發車時刻（12:32），而不是抵達時刻。JR 九州英文頁面仍是 2026 年 3 月 13 日以前的時刻表。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>行駛日：</strong>依 JR 九州列車行駛日程（2026 年 10 月 22 日版），2026 年 12 月 5 日至 2027 年 2 月 28 日 6 班每天行駛，但 2027 年 1 月 13～15 日與 18～21 日，3 號與 4 號將改由<em>特急「由布」號</em>列車行駛，時刻與停靠站維持不變（不提供車廂服務人員及車上販售服務），1、2、5、6 號則以第一代車輛行駛。2027 年 3 月起的行駛日預計 2027 年 1 月中旬公布。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SEAT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看由布院之森座位 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection} id="jr-pass">
          <span className={styles.sectionLabel}>持 JR Pass 訂位</span>
          <h2 className={styles.sectionTitle}>持 JR Pass 如何預約由布院之森？</h2>
          <p className={styles.bodyText}>
            <strong>上車前在 JR 九州售票櫃檯或指定席售票機免費劃位。</strong>JAPAN RAIL PASS 與全九州版、北部九州版鐵路周遊券皆可用於預約由布院之森的指定席；南部九州版不適用於此路線。
          </p>
          <Table head={["步驟", "要做什麼", "地點"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
              <td style={cell}>
                <strong>JR Pass 或北部九州、全九州版 → 在九州免費劃位；南部九州版 → 另購車票</strong>
              </td>
              <td style={cell}>請在開放訂位當天預約：JR 九州表示這款列車每天皆客滿</td>
            </tr>
            {steps.map((s) => (
              <tr key={s.step}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{s.step}</td>
                <td style={cell}>{s.what}</td>
                <td style={cell}>{s.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}。資料來源：{ext(JRK_PASS_URL, "JR九州鐵路周遊券")}（{JRK_PASS_URL}）、{ext(JRP_ROUTE_URL, "JAPAN RAIL PASS 適用範圍")}、{ext(JRK_TRAIN_URL, "JR 九州 由布院之森")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR九州鐵路周遊券（北部九州或全九州）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>沒有周遊券時</strong>，可在 JR-KYUSHU Train Reservation（英文）訂位，開放時間為乘車日 1 個月前的日本時間 10:00 至發車前 6 分鐘，每天日本時間 5:30～23:30 可操作，之後在 JR 九州或 JR 西日本的售票櫃檯或指定席售票機取票。這種車票不能與 JR九州鐵路周遊券合併使用。哪一種周遊券適合您的行程，請看{" "}
            <Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR九州鐵路周遊券</Link>
            攻略；光是博多–由布院來回就要 {RETURN}，北部九州版 3 天為 ¥15,000。
          </p>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}。{ext(JRK_BOOK_FAQ, "JR-KYUSHU Train Reservation 常見問題")}、{ext(JRK_EN_URL, "JR 九州 由布院之森（英文）")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation（官方）→
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection} id="price">
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>不用周遊券搭由布院之森要多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>博多到由布院成人單程 {FARE}，來回 {RETURN}。</strong>JR 九州將車資與特急列車指定席費用合計公布，並說明特急費依乘車日期不同；「九州網路車票」為 {NET_FARE}。
          </p>
          <Table head={["車票", "票價（成人單程）", "備註"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
              <td className={styles.tdPrice} style={cell}><strong>{FARE}</strong></td>
              <td style={cell}><strong>線上 {NET_FARE}；持 JR Pass 或北部九州、全九州版不必另付費</strong></td>
            </tr>
            {fares.map((f) => (
              <tr key={f.item}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{f.item}</td>
                <td className={styles.tdPrice} style={cell}>{f.price}</td>
                <td style={cell}>{f.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}。資料來源：{ext(JRK_TRAIN_URL, "JR 九州 由布院之森票價")}（{JRK_TRAIN_URL}）、{ext(JRK_PASS_URL, "JR九州鐵路周遊券 指定席劃位")}、{ext(BUS_URL, "西鐵 福岡–由布院高速巴士")}。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>火車或巴士</span>
          <h2 className={styles.sectionTitle}>從福岡出發，巴士比由布院之森便宜嗎？</h2>
          <p className={styles.bodyText}>
            <strong>是的，巴士票價為 ¥3,250，列車為 {FARE}，但巴士車程多出 5～15 分鐘。</strong>從天神到由布院站的高速巴士約 2 小時 25 分（網路優惠票價 ¥2,880），全車指定席。由布院之森每天 3 班，設有車內販售吧台與大型觀景車窗。持 JR Pass 或九州的鐵路周遊券時搭火車不必另付費，就選火車。若想一天內同時去由布院與別府地獄，巴士一日遊可以兩地都去，比較請看{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>
              福岡出發由布院、別府一日遊（英文）
            </Link>
            ，別府地獄巡禮的門票資訊，請參考{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>別府地獄巡禮門票（英文）</Link>
            。
          </p>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}。{ext(BUS_URL, "西鐵 福岡–由布院高速巴士")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              福岡出發由布院、別府一日遊 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>住宿：</strong>由布院回程末班車 17:17 發車，住一晚就能玩一整天：{" "}
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>Klook 由布院飯店</KlookLink>、
            <a href={TRIPCOM_YUFUIN} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 由布院</a>、
            <a href={AGODA_YUFUIN} target="_blank" rel={pRel} data-partner="agoda" style={linkStyle}>Agoda 由布院</a>或
            <a href={TRIPCOM_BEPPU} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 別府</a>（4 號 14:36 從別府發車）。
          </p>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/transport/jr-kyushu-rail-pass", title: "JR九州鐵路周遊券 2026：全九州版、北部九州版、南部九州版價格" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福岡出發由布院、別府一日遊 2026：旅遊團、火車與溫泉時間（英文）" },
            { href: "/guides/attractions/beppu-hells-tickets", title: "別府地獄巡禮門票 2026：票價、開放時間與 7 大地獄共通門票（英文）" },
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：福岡、別府、熊本、高千穗（英文）" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福岡 2 天行程 2026：太宰府、柳川或由布院（英文）" },
            { href: "/zh-tw/guides/transport/sunq-pass", title: "SUNQ PASS 九州巴士周遊券 2026：全九州、北部九州票價與使用範圍" },
            { href: "/guides/attractions/harmonyland-tickets", title: "Harmonyland 門票 2026：票價、開放時間與休園日（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在開放訂位當天預約座位</h2>
            <p className={styles.ctaBannerDesc}>
              JR 九州表示由布院之森天天客滿，請先決定周遊券與由布院的住宿。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR九州鐵路周遊券 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                由布院飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
