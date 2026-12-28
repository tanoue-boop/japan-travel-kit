import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrEastPass,
  klookEsim,
  mountZaoDestinationUrl,
  whereToStayTokyoAreas,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
  zaoTwoDayTourFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English guide (pages/guides/attractions/zao-snow-monsters-tour.tsx) as of 21 December 2026 (task
// jtk-20261221-TR03), section for section. Every figure is the English page's (zaoropeway.co.jp,
// yamagatakanko.com, yamagatakotsu.jp and japan.travel, read 9 Nov 2026); nothing is added. Title term:
// 藏王樹冰 一日遊 (Taiwan / Hong Kong). Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/zao-snow-monsters-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "藏王樹冰一日遊" }];

const CHECKED = dateLabel("2026-11-09", LOCALE);

const DAY_TOUR_URL = klookFor(zaoGinzanDayTourFromSendai.url, LOCALE);
const NIGHT_TOUR_URL = klookFor(zaoSnowMonsterIlluminationTour.url, LOCALE);
const TWO_DAY_ONSEN_URL = klookFor(zaoGinzanTwoDayOnsenTour.url, LOCALE);
const TWO_DAY_TOKYO_URL = klookFor(zaoTwoDayTourFromTokyo.url, LOCALE);
const JR_EAST_URL = klookFor(jrEastPass.url, LOCALE);
const ZAO_ALL_URL = klookFor(mountZaoDestinationUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const ropewayRows = [
  { leg: "藏王山麓站 → 地藏山頂站（1,661 m），來回", adult: "¥4,400", child: "¥2,200", note: "可觀賞樹冰的山頂站。單程 ¥2,200／¥1,100" },
  { leg: "藏王山麓站 → 樹冰高原站（1,331 m），來回", adult: "¥2,200", child: "¥1,100", note: "僅搭乘至中途轉乘站。單程 ¥1,200／¥600" },
  { leg: "山麓線（下段）", adult: "8:30–17:00", child: "7 分鐘", note: "營運時間可能變動" },
  { leg: "山頂線（上段）", adult: "8:45–16:45", child: "10 分鐘", note: "營運時間可能變動" },
  { leg: "來回山頂的最後一班上行", adult: "藏王山麓站 16:00", child: "—", note: "天候不佳時纜車可能停駛" },
];

const accessRows = [
  {
    from: "東京",
    route: "搭乘山形新幹線至山形車站，再轉乘前往藏王溫泉的巴士",
    time: "列車約 2.5 小時，巴士約 40–45 分鐘，另需步行 10 分鐘",
    fare: "巴士成人 ¥1,200、兒童 ¥600。本頁未列新幹線票價",
    source: "japan.travel；yamagatakotsu.jp；yamagatakanko.com",
  },
  {
    from: "山形車站",
    route: "山形交通巴士到藏王溫泉巴士轉運站",
    time: "時刻表各班約 36–40 分鐘（STAY YAMAGATA 標示 45 分鐘）；每天 13 班，6:50–18:55",
    fare: "成人 ¥1,200、兒童 ¥600，無來回票價優惠",
    source: "travel.yamagatakotsu.jp；yamagatakanko.com",
  },
  {
    from: "仙台",
    route: "冬季高速巴士，仙台車站東口 → 藏王溫泉（座位預約制）",
    time: "1 小時 25 分鐘（2025-26 時刻表 8:00 → 9:25）",
    fare: "2025-26 成人 ¥2,500。業者官網尚未公布 2026-27 雪季時刻表",
    source: "yamagatakotsu.jp",
  },
  {
    from: "藏王溫泉巴士轉運站",
    route: "步行到藏王山麓站（藏王纜車）",
    time: "約 10 分鐘",
    fare: "—",
    source: "yamagatakanko.com",
  },
];

const tourRows = [
  {
    tour: "銀山溫泉＆藏王樹冰一日遊",
    from: "仙台",
    days: "1 天",
    includes: "搭藏王纜車看樹冰、銀山溫泉、行程名稱中的午餐",
    night: "否",
    url: DAY_TOUR_URL,
  },
  {
    tour: "樹冰夜間點燈之旅",
    from: "仙台車站",
    days: "傍晚出發，商品頁標示 6 小時",
    includes: "來回接送，以及搭乘設有暖氣的雪地車 Nightcruiser，穿梭於夜間點燈的樹冰群之間；不提供英語導遊",
    night: "是",
    url: NIGHT_TOUR_URL,
  },
  {
    tour: "銀山溫泉、藏王、狐狸村二日遊",
    from: "請見商品頁",
    days: "2 天 1 夜",
    includes: "溫泉飯店住宿一晚（含早晚餐）、樹冰、銀山溫泉、藏王狐狸村",
    night: "否",
    url: TWO_DAY_ONSEN_URL,
  },
  {
    tour: "東京出發二日遊（含山寺）",
    from: "東京",
    days: "2 天",
    includes: "銀山溫泉、樹冰、山寺、藏王狐狸村",
    night: "否",
    url: TWO_DAY_TOKYO_URL,
  },
];

const faqItems = [
  {
    q: "藏王樹冰什麼時候可以看到？",
    a: `12 月到 3 月初，2 月時樹冰規模最大。藏王纜車官網說明，樹冰在 11、12 月開始結冰，1 月逐漸增厚成形，2 月達到最壯觀，3 月融化；山形縣官方觀光網站則標示 12 月到 2 月，2 月最壯觀。${CHECKED}確認。`,
  },
  {
    q: "藏王樹冰在哪裡看？",
    a: "在山形縣藏王溫泉的藏王纜車。先搭山麓線（7 分鐘）到樹冰高原站，再轉山頂線（10 分鐘）到海拔 1,661 m 的地藏山頂站，樹冰就在那裡。來回山頂的纜車票價為成人 ¥4,400、兒童 ¥2,200。",
  },
  {
    q: "從東京到藏王樹冰怎麼去？",
    a: "搭山形新幹線到山形車站（約 2.5 小時），再搭山形交通巴士到藏王溫泉巴士轉運站（¥1,200，約 40–45 分鐘），然後步行約 10 分鐘到纜車站。若當天往返，能在山頂停留的時間很短，因此從東京出發的旅客大多住一晚，或參加二日遊。",
  },
  {
    q: "藏王與銀山溫泉可以安排在同一天遊覽嗎？",
    a: "從仙台出發可以：銀山溫泉＆藏王樹冰一日遊在一天內走完兩地。從東京出發的話，Klook 上結合兩地的行程都是二日遊。",
  },
  {
    q: "纜車因強風停駛怎麼辦？",
    a: "纜車官方說明天候不佳時可能停駛。仙台出發一日遊的商品頁寫明，屆時行程改為藏王溫泉足湯，並退還 ¥3,000 的纜車票費用；若無法預約藏王纜車，則改搭藏王中央纜車。各行程條件不同，請查看所選日期的商品頁。",
  },
  {
    q: "看樹冰要穿什麼？",
    a: "完整的冬季裝備。藏王纜車標示 1、2 月山頂平均氣溫為 -10 至 -15 °C，並請遊客做好完整防寒準備：保暖防水的外套、帽子、手套，以及防滑的靴子。",
  },
  {
    q: "夜間點燈值得去嗎？",
    a: "與其說比白天更好，不如說是另一種景色：天黑後樹冰點燈，雪地車 Nightcruiser 會開進樹冰之間。仙台出發的夜間點燈之旅含來回接送。目前查到的官方資料尚未公布 2026-27 的點燈日期，請查看所選日期的商品頁。",
  },
  {
    q: "藏王樹冰之旅適合帶小孩嗎？",
    a: "纜車有兒童票（來回山頂 ¥2,200，適用小學生）。規劃時最需要考慮的是山頂的寒冷；各行程的年齡規定不同，預約前請查看商品頁。",
  },
];

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "東京出發二日遊：銀山溫泉、藏王樹冰、山寺、狐狸村",
    ctaLabel: "查看東京出發二日遊 →",
    url: TWO_DAY_TOKYO_URL,
    why: "從東京當天來回，在纜車上能待的時間太短，結合銀山溫泉的二日遊比較適合。",
  },
  {
    label: "JR 東日本鐵路周遊券（JR EAST PASS，連續 5 天或 10 天）",
    ctaLabel: "查看 JR EAST PASS →",
    url: JR_EAST_URL,
    why: "自由行的話，從東京出發的山形新幹線和前往仙台的東北新幹線都是 JR 東日本的路線。",
  },
  {
    label: "東京車站、丸之內周邊飯店",
    ctaLabel: "在 Klook 查看東京車站飯店 →",
    url: klookFor(whereToStayTokyoAreas[1].url, LOCALE),
    why: "前往山形和仙台的新幹線都從東京車站出發，搭早班車的前一晚住這一帶最方便。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "纜車是否正常營運取決於當天的風勢，行程業者的通知、纜車營運狀況頁面和巴士時刻都要用手機查看。",
  },
];

const TITLE = "藏王樹冰 一日遊 2026-27：最佳季節、纜車、交通與推薦行程";
const DESC =
  "藏王樹冰一日遊攻略：山形藏王溫泉樹冰的最佳季節、來回山頂 ¥4,400 的纜車、從東京和仙台出發的交通、夜間點燈，以及推薦的仙台出發一日遊與東京出發二日遊。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function ZhTwZaoSnowMonstersTourPage({ updated }: { updated: PageUpdated }) {
  const month = monthLabel(updated.iso, LOCALE);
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
          <p className={styles.eyebrow}>{month}更新</p>
          <h1 className={styles.heroTitle}>
            藏王樹冰 一日遊 2026-27：<br />最佳季節、纜車與推薦行程
          </h1>
          <p className={styles.heroSubtitle}>
            山形縣藏王的樹冰（Snow Monster）可搭乘兩段纜車至山頂觀賞。本頁整理季節、票價、從東京和仙台出發的交通，以及四種行程。
          </p>
          <div className={styles.heroBadges}>
            {[`${month}更新`, "官方票價與時間，註明確認日期", "東京與仙台出發交通", "行程比較"].map((t) => (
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
            <span className={styles.verdictLabel}>重點整理</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>季節</p>
                <p className={styles.verdictStatValue}>12 月至 3 月初，2 月最壯觀</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>地點</p>
                <p className={styles.verdictStatValue}>藏王纜車地藏山頂站（1,661 m）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>纜車</p>
                <p className={styles.verdictStatValue}>成人來回 ¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>從東京出發</p>
                <p className={styles.verdictStatValue}>二日遊，或新幹線＋巴士</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>藏王樹冰之旅</strong>的目的地是山形縣的藏王溫泉，這裡結冰的樹木（樹冰，<em>juhyo</em>）在<strong>12 月至 3 月初可以看到，2 月時樹冰規模最大</strong>。觀賞樹冰須搭乘<strong>藏王纜車</strong>前往山頂：第一段 7 分鐘，第二段 10 分鐘，抵達海拔 1,661 m 的地藏山頂站，成人來回 <strong>¥4,400</strong>（zaoropeway.co.jp，{CHECKED}確認）。從東京搭新幹線約 2.5 小時，再搭巴士 40–45 分鐘，若當天往返，能在山頂停留的時間很短，因此一般會選<strong>仙台出發一日遊</strong>或<strong>東京出發二日遊</strong>，兩種行程皆包含銀山溫泉。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                仙台出發一日遊 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                東京出發二日遊 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>季節</span>
          <h2 className={styles.sectionTitle}>藏王樹冰什麼時候可以看到？</h2>
          <p className={styles.bodyText}>
            <strong>12 月到 3 月初，2 月最佳。</strong>藏王纜車官網說明了樹冰的形成過程：雪雲中的過冷卻水滴在 11、12 月凍結在冷杉的枝條上，積雪填滿縫隙，樹冰在 1 月逐漸增厚成形，2 月達到最壯觀，3 月開始融化崩落。山形縣官方觀光網站 STAY YAMAGATA 標示 12 月到 2 月，2 月最壯觀。每週的樹冰規模取決於此前的天氣狀況，因此 1 月下旬或 2 月前往最為穩妥。{CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            纜車於 2026 年 11 月 4 日至 13 日停駛，進行冬季營運前的秋季檢修。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>纜車</span>
          <h2 className={styles.sectionTitle}>藏王纜車票價多少？營運時間為何？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            搭乘纜車往返地藏山頂站，<strong>成人票價為 ¥4,400</strong>，兒童 ¥2,200（兒童票適用於小學生，成人票適用於國中生以上）。全程分為兩段路線，在樹冰高原站轉乘。若要往返山頂，最晚須搭乘 <strong>16:00</strong> 的上行纜車。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種／路線", "成人（或營運時間）", "兒童（或搭乘時間）", "備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ropewayRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            zaoropeway.co.jp 票價與營運時間頁面，{CHECKED}確認。營運時間標示為可能變動。有些行程包含纜車票，有些則需要當天自行購票，請在商品頁確認您的行程包含哪些項目。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從東京到藏王樹冰怎麼去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            搭<strong>山形新幹線到山形車站</strong>（約 2.5 小時），再搭<strong>山形交通巴士到藏王溫泉</strong>（¥1,200，約 40–45 分鐘），然後步行約 10 分鐘到纜車站。從仙台出發，有座位預約制的冬季高速巴士直達藏王溫泉。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["出發地", "路線", "所需時間", "票價", "資料來源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.from}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            皆為{CHECKED}確認。業者未標示巴士所需時間，本頁依時刻表各班次推算；STAY YAMAGATA 標示 45 分鐘。仙台高速巴士僅冬季行駛，查詢時官網仍顯示 2025-26 雪季資訊（2025 年 12 月 20 日至 2026 年 3 月 15 日），搭乘前請先確認 2026-27 的行駛日期。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>買周遊券是否划算？</strong>山形新幹線和前往仙台的東北新幹線都是 JR 東日本的路線，如果行程還要去仙台、銀山溫泉或日光，JR EAST PASS 可能比較適合。詳細計算請見<Link href="/zh-tw/guides/transport/jr-east-pass">JR 東日本鐵路周遊券攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_EAST_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
          </div>
          <Stay22Map place="zao" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>推薦行程</span>
          <h2 className={styles.sectionTitle}>藏王樹冰之旅該訂哪一個行程？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>依出發地選擇。</strong>若已在仙台：選結合銀山溫泉的一日遊，或傍晚出發的夜間點燈之旅。從東京出發：選二日遊，無須額外一趟長途移動，即可在溫泉飯店住宿一晚並順遊銀山溫泉。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "出發地", "天數", "行程內容", "夜間點燈", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.tour}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.includes}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          查看日期 →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            依各 Klook 商品頁，{CHECKED}確認。Klook 價格依日期而變，因此不列價格。集合地點、取消期限，以及纜車停駛時如何處理，皆依各商品而定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ZAO_ALL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看 Klook 所有藏王山行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>藏王＋銀山溫泉</span>
          <h2 className={styles.sectionTitle}>藏王與銀山溫泉可以安排在同一天遊覽嗎？</h2>
          <p className={styles.bodyText}>
            <strong>從仙台出發，參加行程就可以</strong>：銀山溫泉＆藏王樹冰一日遊一天內即可搭纜車欣賞樹冰，並遊覽歷史悠久的溫泉街。自由行比較困難，因為銀山溫泉和藏王溫泉相距很遠，要各自搭不同的巴士。<strong>從東京出發</strong>的話，Klook 上結合兩地的行程都是二日遊，行程中安排於溫泉飯店住宿一晚。溫泉街本身、冬季接駁巴士和住宿，請見
            <Link href="/guides/attractions/ginzan-onsen-tour" hrefLang="en">銀山溫泉之旅攻略（英文）</Link>。想自由行走完兩地，<Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">東北冬季行程（英文）</Link>排好了從東京出發的 4 天行程，在藏王溫泉與銀山溫泉各住宿一晚。想把藏王或銀山排進包含滑雪和金澤的較長旅程，
            <Link href="/zh-tw/guides/attractions/japan-winter-itinerary">日本冬季自由行</Link>整理了 7 天和 10 天的路線，以及哪一張周遊券划算。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              銀山＆藏王一日遊（仙台出發）→
            </KlookLink>
            <KlookLink href={TWO_DAY_ONSEN_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              含溫泉飯店住宿的二日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天氣</span>
          <h2 className={styles.sectionTitle}>纜車因強風停駛怎麼辦？</h2>
          <p className={styles.bodyText}>
            藏王纜車官網明確說明天候不佳時可能停駛，寒冬期間，停駛原因大多為強風。停駛後的替代安排依各行程而異。仙台出發一日遊的商品頁寫明，屆時行程改為藏王溫泉足湯，並<strong>退還 ¥3,000 的纜車票費用</strong>；若無法預約藏王纜車，則改搭同樣位於藏王溫泉的另一條纜車路線藏王中央纜車。同一商品頁也寫明，天氣不佳時可能看不到樹冰，行程仍照常出發。其他行程各有規定，請查看所選日期的商品頁。自由行的話，可在纜車官網查看當天各路線的營運狀況。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿著</span>
          <h2 className={styles.sectionTitle}>看樹冰要穿什麼？</h2>
          <p className={styles.bodyText}>
            <strong>完整的冬季裝備。</strong>藏王纜車標示 1、2 月山頂平均氣溫為 <strong>-10 至 -15 °C</strong>，並說明可能更低，請遊客做好完整防寒準備。也就是保暖、防風又防水的外套、能蓋住耳朵的帽子、手套，以及在山頂站雪地上不易滑倒的靴子。不能帶雙板或單板滑雪板上山，從樹冰區滑下來。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>夜間點燈</span>
          <h2 className={styles.sectionTitle}>夜間點燈值得去嗎？</h2>
          <p className={styles.bodyText}>
            與其說比白天更好，不如說是另一種景色。天黑後樹冰點燈，雪地車 Nightcruiser 會開進樹冰之間，這是白天搭纜車看不到的。商品頁標示 6 小時的仙台出發夜間點燈之旅含來回接送，這點很重要，因為從藏王溫泉回程的末班巴士傍晚就開走了。纜車官網在 2026 年 10 月 4 日發布了點燈公告，但目前查到的官方資料尚未公布 2026-27 的日期和時間。售罄時間沒有固定，會隨星期幾和積雪狀況而變，請查看所選日期的商品頁。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NIGHT_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              仙台出發夜間點燈之旅 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="與行程一起預訂"
          heading="可與藏王行程同一天預訂的項目"
          intro="東京出發二日遊、自由行用的周遊券、東京車站附近的住宿，以及行動數據。Klook 價格依日期而變，請在商品頁查看所選日期的價格。"
          items={sameTripItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>帶小孩</span>
          <h2 className={styles.sectionTitle}>藏王樹冰之旅適合帶小孩嗎？</h2>
          <p className={styles.bodyText}>
            纜車有兒童票（來回山頂 ¥2,200，適用小學生）。規劃時最需要考慮的是山頂的寒冷。各行程的年齡規定以及是否提供兒童座椅不同，預約前請查看商品頁。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            想在樹冰下滑雪，請見<Link href="/guides/attractions/zao-onsen-lift-ticket" hrefLang="en" style={linkStyle}>藏王溫泉滑雪場纜車票價格（英文）</Link>（一日票 ¥8,000，旺季 ¥9,000）。東北其他滑雪場方面，<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>安比高原（英文）</Link>12 月 19 日起成人一日票 ¥9,500，<Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>雫石（英文）</Link>¥6,800。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在仙台有空的一天，<Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>仙台海洋森林水族館（英文）</Link>成人 ¥2,400，冬季 10:00–17:00 開放。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的藏王樹冰行程"
          intro="仙台出發兩個、二日遊兩個。所需時間、集合地點與包含項目請見各商品頁。"
          tours={[
            withKlookLocale(zaoGinzanDayTourFromSendai, LOCALE, {
              title: "仙台出發 銀山溫泉＆藏王樹冰一日遊",
              desc: "從仙台出發的一日巴士行程：搭藏王纜車看樹冰，再逛古老的銀山溫泉街，行程名稱中含午餐",
            }),
            withKlookLocale(zaoSnowMonsterIlluminationTour, LOCALE, {
              title: "仙台車站出發 藏王樹冰夜間點燈之旅",
              desc: "從仙台車站出發的傍晚行程，含來回接送，搭乘設有暖氣的雪地車 Nightcruiser，穿梭於夜間點燈的樹冰群之間。商品頁標示 6 小時",
            }),
            withKlookLocale(zaoGinzanTwoDayOnsenTour, LOCALE, {
              title: "銀山溫泉、藏王樹冰、狐狸村二日遊（溫泉飯店）",
              desc: "2 天 1 夜，住溫泉飯店一晚並含早晚餐：樹冰、銀山溫泉與藏王狐狸村",
            }),
            withKlookLocale(zaoTwoDayTourFromTokyo, LOCALE, {
              title: "東京出發二日遊：銀山溫泉、藏王樹冰、山寺、狐狸村",
              desc: "從東京出發的二日遊，在樹冰和銀山溫泉之外，再加上山寺與藏王狐狸村",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "銀山溫泉之旅（2026-27）：一日遊、冬季與瓦斯燈（英文）" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季自由行 2026-27：12月、1月 7天/10天行程＋雪季" },
            { href: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour", title: "地獄谷野猿公苑一日遊 2026｜冬季交通、門票 ¥1,000" },
            { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算" },
            { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7天行程 2026：札幌、小樽、富良野、冬季雪祭" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2 月是看樹冰的月份</h2>
            <p className={styles.ctaBannerDesc}>
              從仙台出發，一天結合銀山溫泉；從東京出發，兩天並住一晚溫泉。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                仙台出發一日遊 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                東京出發二日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
