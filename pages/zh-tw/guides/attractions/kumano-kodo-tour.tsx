import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import {
  jrKansaiWideAreaPass,
  klookEsim,
  kumanoKodoPrivateWalk,
  kumanoKoyaTwoDayTour,
  kumanoKuroshioTickets,
  kumanoMultiDayPilgrimage,
  kumanoNachiHayatamaTour,
  kumanoNachiNagoyaTour,
  kumanoSanzanExpressTour,
  kumanoSanzanPilgrimageTour,
  kumanoShirahamaTwoDayTour,
  kumanoWakayamaHotels,
  kumanoYunomineGuesthouse,
  osakaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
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
import Stay22Map from "../../../../components/Stay22Map";

// Traditional Chinese (Taiwan / Hong Kong) edition of /guides/attractions/kumano-kodo-tour, as of
// 2026-12-18 (task jtk-20261218-TR01). Same sections, five tables, FAQ (10, five of them in FAQPage as
// on the English page), trip prep, tour picks and Klook CTAs as the English page, in the same order.
// Every distance, time, fare, date and source is the English page's (tb-kumano.jp,
// wakayama-kanko.or.jp, visitwakayama.jp, hongu.jp, town.shirahama, westjr.co.jp, Klook search index);
// nothing added.
// Title term: 熊野古道一日遊 (Taiwan / Hong Kong), with 攻略 and 參拜路線 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 18 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/kumano-kodo-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "熊野古道一日遊" }];

const OWN = dateLabel("2026-11-06", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);
const PRICE_DATE = dateLabel("2026-11-27", LOCALE);

const TITLE = "熊野古道一日遊 2026：大阪出發一日遊與兩天徒步比較、價格";
const DESC =
  "熊野古道一日遊攻略：大阪出發的導覽巴士一日遊約 10 至 12 小時 45 分鐘，Klook 約 US$75 起；或花兩天徒步中邊路。不一定要請導遊，經典半日路線約 7 公里。";

const tourRows = [
  {
    tour: kumanoSanzanExpressTour,
    name: "熊野三山一日遊（選擇熊野路線）",
    from: "大阪心齋橋",
    time: "標示約 10 小時",
    stops: "熊野本宮大社、熊野速玉大社、熊野那智大社、那智瀑布，以及古道輕健行",
    note: "評價中提到從發心門王子走約 7 公里、行程 7:00 至 20:00。不含門票與餐費。出發時間依路線與季節而異",
  },
  {
    tour: kumanoSanzanPilgrimageTour,
    name: "熊野古道與熊野三山全日參拜之旅",
    from: "大阪",
    time: "約 07:00 至 19:50 之間",
    stops: "商品頁列出那智瀑布與熊野古道",
    note: "有多個出發時間，結帳時選擇。無法確認徒步距離",
  },
  {
    tour: kumanoNachiHayatamaTour,
    name: "那智大社與速玉大社導覽巴士一日遊",
    from: "大阪",
    time: "12 小時 45 分鐘，07:30 至 20:15",
    stops: "熊野那智大社、那智瀑布、熊野速玉大社",
    note: "以日語進行，使用翻譯機。車上提供便當午餐。石階很多。有最低成團人數",
  },
  {
    tour: kumanoNachiNagoyaTour,
    name: "熊野古道健行與那智瀑布",
    from: "名古屋",
    time: "11 小時",
    stops: "熊野那智大社，在熊野古道步道探索約 4 小時",
    note: "住在名古屋就選這個行程。標示可免費取消",
  },
  {
    tour: kumanoKodoPrivateWalk,
    name: "世界遺產熊野古道私人健行導覽",
    from: "和歌山（不是從大阪出發）",
    time: "6 小時至 2 天",
    stops: "可選發心門王子至本宮等路線。那智方案行經大門坂與那智瀑布",
    note: "英語或日語導遊。那智方案 11:40 在紀伊勝浦站集合。不可攜帶行李箱",
  },
];

const routeRows = [
  {
    section: "發心門王子 → 熊野本宮大社",
    distance: "約 7 至 7.5 公里",
    time: "2 至 3 小時",
    climb: "+190 m / −460 m",
    rating: "2",
    note: "經典半日路線，大多是下坡",
  },
  {
    section: "瀧尻王子 → 高原",
    distance: "3.7 公里",
    time: "約 2 小時",
    climb: "未標示",
    rating: "2.5",
    note: "距離短，但難度評分比本宮半日路線高",
  },
  {
    section: "瀧尻王子 → 繼櫻王子",
    distance: "約 17 公里",
    time: "7 至 10 小時",
    climb: "+1,260 m / −850 m",
    rating: "4",
    note: "想讓第二天短一點時的第一天路線",
  },
  {
    section: "繼櫻王子 → 熊野本宮大社",
    distance: "約 21 公里",
    time: "8 至 11 小時",
    climb: "+850 m / −1,360 m",
    rating: "4",
    note: "沿途沒有餐廳，請自備午餐",
  },
  {
    section: "近露王子 → 熊野本宮大社",
    distance: "約 24.5 公里",
    time: "9 至 12 小時",
    climb: "+1,100 m / −1,380 m",
    rating: "4",
    note: "住在近露時的第二天，行程很長",
  },
  {
    section: "小雲取越（本宮側往小口方向）",
    distance: "約 13 公里",
    time: "4.5 至 6 小時",
    climb: "+670 m / −690 m",
    rating: "4",
    note: "長滿青苔的石階潮濕時非常滑",
  },
  {
    section: "大門坂（往熊野那智大社）",
    distance: "約 1 公里的坡道",
    time: "約 30 分鐘",
    climb: "石階 267 級",
    rating: "1.5",
    note: "通往熊野那智大社的短坡",
  },
];

const compareRows = [
  {
    point: "所需時間",
    day: "從大阪出發，一天 10 至 12 小時 45 分鐘",
    stay: "徒步兩天，另加往返田邊的交通",
  },
  {
    point: "徒步",
    day: "短距離。某行程的評價提到約 7 公里",
    stay: "瀧尻王子至熊野本宮大社約 38 至 40 公里",
  },
  {
    point: "可看到的地方",
    day: "搭巴士最多可去三大社",
    stay: "徒步走古道，終點是三大社之一的本宮",
  },
  {
    point: "規劃",
    day: "訂一次，不用轉乘",
    stay: "住宿、巴士時間、午餐、行李都要自己安排",
  },
  {
    point: "行李",
    day: "寄放在大阪的飯店",
    stay: "自己背，或至少 20 天前預約行李運送服務",
  },
  {
    point: "適合",
    day: "關西旅行中想先看一看的人",
    stay: "以徒步為旅行目的的人",
  },
];

const transportRows = [
  {
    route: "特急「黑潮號」，新大阪 → 紀伊田邊",
    time: "約 2 小時至 2 小時 20 分鐘",
    detail: "旅遊局網頁寫 2 小時，和歌山縣網頁寫約 2 小時 20 分鐘。部分列車只開到白濱",
    source: "tb-kumano.jp、wakayama-kanko.or.jp",
  },
  {
    route: "黑潮號，天王寺 → 紀伊田邊",
    time: "1 小時 45 分鐘",
    detail: "大阪南部較快的上車站",
    source: "tb-kumano.jp",
  },
  {
    route: "黑潮號，京都 → 紀伊田邊",
    time: "2 小時 35 分鐘",
    detail: "並非所有列車都往返京都",
    source: "tb-kumano.jp",
  },
  {
    route: "黑潮號，新大阪 → 白濱",
    time: "約 2 小時 10 分鐘",
    detail: "Klook 鐵路頁面顯示最快的列車從大阪站約 2 小時 23 分鐘",
    source: "town.shirahama.wakayama.jp、klook.com",
  },
  {
    route: "巴士，紀伊田邊站 → 瀧尻",
    time: "約 40 分鐘",
    detail: "中邊路的起點。白濱也有巴士發車",
    source: "tb-kumano.jp、meikobus.jp",
  },
  {
    route: "巴士，紀伊田邊站 → 發心門王子",
    time: "約 2 小時 30 分鐘",
    detail: "半日路線的起點",
    source: "wakayama-kanko.or.jp",
  },
  {
    route: "巴士，本宮大社前 → 紀伊田邊",
    time: "約 2 小時",
    detail: "龍神巴士。到白濱溫泉搭明光巴士急行 90 分鐘",
    source: "hongu.jp",
  },
  {
    route: "巴士，本宮大社前 → 新宮站",
    time: "80 分鐘",
    detail: "前往那智與紀伊勝浦的轉乘路線",
    source: "hongu.jp",
  },
];

const bagRows = [
  {
    option: "每日行李運送服務",
    cost: "需洽詢",
    rule: "只限兩端都透過 KUMANO TRAVEL 預約的住宿之間。至少 20 天前預約。田邊不受理臨時申請",
  },
  {
    option: "大和運輸隔日宅配",
    cost: "依尺寸 ¥940 至 ¥2,510（關西運費）",
    rule: "不必預約。隔天以後才送達，徒步時需要的東西請自己帶著。寄件時大多付現",
  },
  {
    option: "田邊觀光服務中心（TANABE）",
    cost: "每件每天 ¥500",
    rule: "紀伊田邊站旁，每天 9:00 至 18:00，最長 1 個月，不必預約",
  },
  {
    option: "JR 紀伊田邊站投幣式寄物櫃",
    cost: "每天 ¥400 至 ¥700",
    rule: "最長 3 天，共 23 個，5:00 至 24:00",
  },
];

const faqItems = [
  {
    q: "熊野古道可以一天走完嗎？",
    a: `可以走其中一段，無法走完全程。一天的經典路線是發心門王子至熊野本宮大社，約 7 公里、2 至 3 小時。從大阪出發的巴士一日遊約 10 至 12 小時 45 分鐘，參拜神社並短程步行。中邊路主要路線約 38 公里，需要兩天（確認日期 ${OWN}）。`,
  },
  {
    q: "走熊野古道需要導遊嗎？",
    a: "不需要。沒有任何公開規定要求請導遊，田邊市熊野旅遊局也為自行健行的人公開路線介紹與地圖。請導遊可以聽歷史解說，也不必自己找路。旅遊局建議確認導遊是否持有全國通譯案內士或高野山、熊野地區導遊資格。",
  },
  {
    q: "熊野古道中邊路有多難？",
    a: `中等到困難。旅遊局將兩段主要路線評為 5 分中的 4 分，第一段爬升約 1,260 公尺，每天步行 7 至 11 小時。發心門王子至本宮評為 2 分，大多是下坡。旅遊局表示，受傷大多是在石頭和樹根上滑倒或跌倒（確認日期 ${OWN}）。`,
  },
  {
    q: "從大阪怎麼去熊野古道？",
    a: `從新大阪搭特急「黑潮號」到紀伊田邊，約 2 小時至 2 小時 20 分鐘，再轉巴士約 40 分鐘到瀧尻。去發心門王子則從紀伊田邊搭巴士約 2 小時 30 分鐘。搭大眾運輸當天來回時間太長，請住一晚或預約巴士一日遊（確認日期 ${OWN}）。`,
  },
  {
    q: "什麼季節最適合走熊野古道？",
    a: "根據和歌山縣觀光網站，春季和秋季是最熱門的健行季節，小村落的住宿在這時最先客滿。6 月至 9 月旅遊局建議做好防暑準備。冬季也可以走中邊路，但白天短，部分巴士班次減少，部分旅館暫停營業。",
  },
  {
    q: "可以從京都去熊野古道嗎？",
    a: "可以，但本頁的 Klook 行程沒有從京都出發的。京都到紀伊田邊搭黑潮號 2 小時 35 分鐘，而且並非所有列車都開往京都。實際的做法是在田邊住一晚，或一早移動到大阪，參加從心齋橋出發的行程。",
  },
  {
    q: "熊野古道適合帶小孩走嗎？",
    a: "短程路段可以。旅遊局的參考標準是每 1 歲約走 1 公里，速度比大人慢。它列出大門坂和發心門王子至本宮最容易，並表示不建議帶年幼孩子走完繼櫻王子至本宮全段。官方沒有公布嬰兒推車的相關說明，旅遊局也形容步道崎嶇，請勿規劃使用嬰兒推車。",
  },
  {
    q: "走熊野古道要穿什麼？",
    a: "穿合腳、已經穿習慣的好走的鞋，以及快乾的多層衣物。旅遊局建議避免棉質衣物，攜帶雨具和折疊傘，背包加上防雨套。夏季建議穿輕薄長褲和長袖，而不是短褲和涼鞋，這也有助於防壁蝨。請自備飲水和小型照明。",
  },
  {
    q: "走熊野古道遇到下雨怎麼辦？",
    a: "通常是放慢速度照樣走。紀伊半島是日本雨量最多的地區之一，古老的石階潮濕時特別滑。旅遊局建議極端天氣時不要健行，並提醒颱風可能引發山洪和土石流。每天早上請確認天氣預報，也請確認您預約的行程遇到惡劣天氣時如何處理。",
  },
  {
    q: "走熊野古道可以先寄送行李嗎？",
    a: `可以。每日行李運送服務只限透過 KUMANO TRAVEL 預約的住宿之間，且需至少 20 天前預約。大和運輸隔日宅配不必預約，依尺寸以關西運費計 ¥940 至 ¥2,510。也可以寄放在 田邊觀光服務中心（TANABE），每件每天 ¥500（確認日期 ${OWN}）。`,
  },
];

// The five questions carried into FAQPage, as on the English page; the visible list keeps all ten.
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[9], faqItems[3], faqItems[2]];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "難波飯店",
    ctaLabel: "查看難波飯店 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "熊野三山一日遊在同一條御堂筋線上的心齋橋集合，住在難波，清晨出發比較方便。",
  },
  {
    label: "和歌山飯店",
    ctaLabel: "查看和歌山飯店 →",
    url: klookFor(kumanoWakayamaHotels.url, LOCALE),
    why: "自行健行的話，前一晚住在田邊或白濱，比較容易趕上第一班巴士。",
  },
  {
    label: "J-Hoppers 熊野湯峰青年旅館",
    ctaLabel: "查看湯峰青年旅館 →",
    url: klookFor(kumanoYunomineGuesthouse.url, LOCALE),
    why: "湯峰溫泉是本宮附近三個溫泉區之一，兩天徒步行程在本宮結束。",
  },
  {
    label: "特急「黑潮號」車票",
    ctaLabel: "查看黑潮號車票 →",
    url: klookFor(kumanoKuroshioTickets.url, LOCALE),
    why: "新大阪至紀伊田邊約 2 小時至 2 小時 20 分鐘，後續巴士轉乘須配合這班列車的抵達時間。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "有行動數據比較容易查巴士時間和步道地圖，旅遊局也建議健行時攜帶手機。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const tdStyle = { fontSize: "0.86rem" } as const;
const smallStyle = { fontSize: "0.82rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function KumanoKodoTourZhTwPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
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
          <p className={styles.eyebrow}>更新 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            熊野古道一日遊 2026：<br />一日遊與兩天徒步比較、價格
          </h1>
          <p className={styles.heroSubtitle}>
            紀伊山地有千年歷史的參拜古道。要選的是從大阪出發、只短程步行的長時間巴士一日遊，還是真正走上兩天。
          </p>
          <div className={styles.heroBadges}>
            {[`更新 ${monthLabel(updated.iso, LOCALE)}`, "官方距離，附確認日期", "比較 5 個行程", "一日遊或住一晚"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            從大阪出發的<strong>熊野古道一日遊</strong>是約 <strong>10 至 12 小時 45 分鐘</strong>的導覽巴士行程，參拜熊野的大社並在古道上短程步行，Klook 上<strong>約 US$75 起</strong>；附 2 天方案的私人導覽健行約 US$138（Klook 商品頁，{PRICE_DATE}；價格依日期而異）。一天可走的經典路段<strong>發心門王子至熊野本宮大社約 7 公里、2 至 3 小時</strong>，大多是下坡（田邊市熊野旅遊局，確認日期 {RECHECKED}）。參加行程就不必煩惱交通；自行前往的話，新大阪到紀伊田邊搭火車約 2 小時，再搭巴士約 2 小時 30 分鐘到發心門，當天來回時間太長。中邊路全程（瀧尻王子至本宮）<strong>兩天約 38 公里</strong>，行李可用大和運輸（依尺寸 ¥940 至 ¥2,510）或透過 KUMANO TRAVEL 預約的住宿間接駁先送。以下攻略中的行程長度與交通，依據 Klook、旅遊局與和歌山縣觀光網站，確認日期 {OWN}。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>大阪出發一日遊</p>
                <p className={styles.verdictStatValue}>10 至 12 小時 45 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>經典半日路線</p>
                <p className={styles.verdictStatValue}>約 7 公里，2 至 3 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>瀧尻王子至本宮</p>
                <p className={styles.verdictStatValue}>約 38 公里，兩天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>新大阪至紀伊田邊</p>
                <p className={styles.verdictStatValue}>約 2 小時至 2 小時 20 分鐘</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>簡單來說：</strong>關西旅行中的話，請預約從心齋橋出發的熊野三山一日遊。如果徒步就是您這趟旅行的目的，請從田邊出發，安排兩天。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                熊野三山一日遊 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoSanzanPilgrimageTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                全日參拜之旅 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日行程</span>
          <h2 className={styles.sectionTitle}>熊野古道可以一天走完嗎？</h2>
          <p className={styles.bodyText}>
            可以走其中一段。旅遊局將發心門王子至熊野本宮大社介紹為很適合半日健行的參拜路線：約 7 公里、2 至 3 小時，大多是下坡。和歌山縣的路線頁面則標示 6.9 公里、不含休息約 2 小時 30 分鐘。熊野三山行程的評價中提到的也是這段路，如果只是為了健行，預約前請先看行程內容。
          </p>
          <p className={styles.bodyText}>
            不參加行程的話，從大阪當天來回並不可行。搭黑潮號再轉往發心門王子的巴士，單程約 4 小時 30 分鐘至 5 小時，而根據和歌山縣引用的 2024 年 4 月時刻表，從本宮往紀伊田邊方向的末班車 16:40 發車。前一晚住在田邊，就能一天走完瀧尻王子至近露王子，再搭巴士回來。
          </p>
          <p className={styles.bodyText}>
            想排進更長的行程嗎？它適合放在<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程（英文）</Link>的大阪空檔，大阪的其他景點則整理在<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en">大阪景點攻略（英文）</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程比較</span>
          <h2 className={styles.sectionTitle}>熊野古道一日遊該預約哪個行程？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            想一天參拜三大社，選熊野三山行程。比起健行更想看瀑布，選那智與速玉巴士一日遊；已經在熊野地區、想在步道上有導遊帶路，選私人行程。這些行程都不是從京都或白濱出發。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "出發地", "時間", "停留地點", "注意事項", "確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={thStyle}>
                        <KlookLink href={klookFor(row.tour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={tdStyle}>{row.from}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.stops}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            這些資料來自搜尋結果中顯示的商品資訊，因此並非每個欄位都有。熊野三山一日遊提供三條路線，請在方案中選擇熊野。公布的 09:30 出發時間是淡路島路線的範例，業者每年調整兩次時間，請確認所選日期的出發時間。目前價格、確切集合地點與方案內容，請打開各商品頁確認。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            確認日期 {PRICE_DATE}；Klook 最低價格：熊野三山一日遊約 US$75 至 86，全日參拜之旅約 US$113，私人健行導覽（2 天方案，2 至 3 人）約 US$138。價格依日期與幣別而異；資料來源：上表連結的 klook.com 商品頁。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              熊野三山行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              那智與速玉巴士一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              私人健行導覽 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路線</span>
          <h2 className={styles.sectionTitle}>熊野古道中邊路有多難？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            中等到困難。田邊市熊野旅遊局將兩段主要路線評為 5 分中的 4 分；5 分是適合有經驗者、在陡峭難走的路上走一整天的程度。從發心門王子出發的半日路線為 2 分。請依爬升高度與步行時間來選，而不是看公里數。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "距離", "步行時間", "爬升 / 下降", "難度（1 至 5）", "注意事項", "確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.section}>
                      <td className={styles.tdProvider} style={thStyle}>{row.section}</td>
                      <td style={tdStyle}>{row.distance}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.climb}</td>
                      <td style={tdStyle}>{row.rating}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>tb-kumano.jp，{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            官方數字因頁面而異。旅遊局在一個頁面寫瀧尻王子至本宮約 38 公里，在建議的兩天行程中則寫約 40 公里，和歌山縣的路線頁面也寫約 40 公里。難度頁面列出的是健康的人在好天氣、不背重物、不含休息時的較短時間（例如繼櫻王子至本宮 6.5 小時）。本攻略採用各路段頁面較長的時間，比較適合規劃。難度是旅遊局自己的主觀評估。和歌山縣的路線頁面也提到岩神峠的繞行路線與最近恢復通行，健行前請確認步道狀況。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            確認日期 {RECHECKED}（發心門王子至本宮，約 7 公里、2 至 3 小時）；https://www.tb-kumano.jp/en/kumano-kodo/suggested-walks/
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>走兩天的話，</strong>和歌山縣提醒小廣王子之後上下坡陡峭，之後也有很長一段沒有廁所。繼櫻王子至本宮之間沒有餐廳，請向住宿業者預訂便當。步道上的天然水未經檢驗，出發前請先裝滿水瓶。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日遊或住一晚</span>
          <h2 className={styles.sectionTitle}>一日遊和兩天一夜健行，哪個比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果熊野古道只是關西旅行的其中一站，一日遊比較好。如果徒步才是目的，住一晚比較好，因為巴士一日遊能走的路很少。旅遊局建議兩天行程住在近露，出發前一晚住在田邊（從大阪或京都來的話也可以住高原）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "大阪出發一日遊", "兩天一夜徒步"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.point}>
                      <td className={styles.tdProvider} style={thStyle}>{row.point}</td>
                      <td style={tdStyle}>{row.day}</td>
                      <td style={tdStyle}>{row.stay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>想住一晚又不想自己規劃？</strong>Klook 也有含一晚飯店的巴士行程。2 天高野山行程結合高野山、熊野古道與那智瀑布，含鮮魚市場 Toretore（とれとれ市場）午餐與飯店餐食。2 天白濱行程加上三段壁與千疊敷海岸，健行路段是大門坂。兩者都不是兩天的健行，請在商品頁確認步行時間。第三個是本宮與那智多日行程，請在所選日期的商品頁確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKoyaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2 天高野山與熊野行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoShirahamaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2 天白濱與那智行程 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoMultiDayPilgrimage.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              本宮與那智多日行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>導遊</span>
          <h2 className={styles.sectionTitle}>走熊野古道需要導遊嗎？</h2>
          <p className={styles.bodyText}>
            不需要。沒有任何公開規定要求請導遊，旅遊局也為自行健行的人公開路線介紹與地圖。不過旅遊局表示，請當地導遊是充分體驗古道的最佳方式之一，並建議確認導遊是否持有全國通譯案內士或高野山、熊野地區導遊資格。想在步道上聽歷史解說的人，適合 Klook 的私人導遊。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              預約私人導遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從大阪怎麼去熊野古道？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            搭特急「黑潮號」到紀伊田邊，再轉巴士。新大阪至紀伊田邊約 2 小時至 2 小時 20 分鐘，巴士到瀧尻約 40 分鐘。往瀧尻和本宮的巴士也從白濱發車，所以也可以住在白濱。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路線", "時間", "注意事項", "資料來源與確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.detail}</td>
                      <td style={smallStyle}>{row.source}，{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>該買哪種票？</strong>JR 西日本將黑潮號列為<Link href="/zh-tw/guides/transport/kansai-wide-area-pass">關西廣域鐵路周遊券</Link>可搭乘的特急列車（成人 ¥12,000、兒童 ¥6,000，5 天，指定席須於搭車前劃位），並列出白濱是可以用這張周遊券前往的地方；2026 年 12 月 3 日確認的路線圖上，黑潮號路線經紀伊田邊延伸到新宮。一般的<Link href="/zh-tw/guides/attractions/kansai-area-pass">JR關西地區鐵路周遊券</Link>不能搭黑潮號。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKuroshioTickets.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              黑潮號車票 →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiWideAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              關西廣域鐵路周遊券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            巴士時間為概略數字，本宮相關時間以本宮發車計。這些路線沒有 JR 巴士。本頁未列出巴士票價，請查看業者的票價表。時刻表於 2026 年 9 月 19 日更改，部分往發心門王子的巴士只在 4 月至 11 月行駛。規劃轉乘前，請在旅遊局的巴士頁面確認最新時刻表。
          </p>
        </section>

        <BookingEsimCard lead="正在規劃熊野古道路線嗎？抵達日本前先準備好行動數據。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿著</span>
          <h2 className={styles.sectionTitle}>走熊野古道要穿什麼？</h2>
          <p className={styles.bodyText}>
            穿合腳、已經穿習慣的好走的鞋，以及快乾的多層衣物。旅遊局建議避免棉質衣物，並在旅行前先把鞋子穿習慣。請攜帶雨具、折疊傘和背包防水套。夏季建議穿輕薄長褲和長袖上衣，而不是短褲和涼鞋，這也有助於防壁蝨。冬季請帶保暖帽和手套，可能走到較晚的日子也請帶小型照明。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>下雨</span>
          <h2 className={styles.sectionTitle}>走熊野古道遇到下雨怎麼辦？</h2>
          <p className={styles.bodyText}>
            請做好下雨的準備，並放慢步行速度。旅遊局形容紀伊半島是日本雨量最多的地區之一，並表示受傷大多是在石頭和樹根多的路上滑倒或跌倒。古老的石階潮濕時特別滑，走大門坂等石階時請小心。極端天氣時請不要健行，也請留意颱風可能引發山洪和土石流。請在所選日期的商品頁確認惡劣天氣時的條款。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>季節</span>
          <h2 className={styles.sectionTitle}>什麼季節最適合走熊野古道？</h2>
          <p className={styles.bodyText}>
            春季和秋季，也就是和歌山縣觀光網站上最熱門的健行季節。這時小村落的住宿也最先客滿，請先訂住宿。中邊路全年可走，但連接高野山與本宮的小邊路冬季封閉。
          </p>
          <p className={styles.bodyText}>
            <strong>夏季：</strong>旅遊局建議 6 月至 9 月做好防暑準備，並引用 30 至 40°C 的預報。請早點出發、帶足飲水，並搭路線巴士縮短步行距離。{" "}
            <strong>冬季：</strong>白天最短。本宮的觀光網站表示 10 月至 5 月天黑得早，森林裡更早。旅遊局的建議中提醒 12 月下旬至 2 月下旬會有低於冰點的氣溫和偶爾降雪，但另一篇文章則形容半島南部氣候溫和。請依較低氣溫做好防寒準備。部分巴士班次減少，部分旅館暫停營業。
          </p>
          <p className={styles.bodyText}>
            不論哪個季節，旅遊局都建議早點出發，並在 15:00 至 17:00 之間抵達，因為大多數村落所在的山谷會先暗下來。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>親子</span>
          <h2 className={styles.sectionTitle}>熊野古道適合帶小孩走嗎？</h2>
          <p className={styles.bodyText}>
            短程路段可以。旅遊局的參考標準是每 1 歲約走 1 公里，速度比大人慢。它列出大門坂和發心門王子至本宮最容易，並表示不建議帶年幼孩子走完繼櫻王子至本宮全段。帶嬰幼兒需要更多準備。官方沒有公布嬰兒推車的相關說明，旅遊局也形容步道崎嶇，請勿規劃使用嬰兒推車。根據旅遊局 2022 年的文章，路線巴士未滿 6 歲免費，6 至 11 歲半價。兒童相關規定請在所選日期的商品頁確認；10 小時以上的巴士一日遊對孩子來說是更大的考驗。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行李</span>
          <h2 className={styles.sectionTitle}>走熊野古道可以先寄送行李嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可以，但當天的行李運送服務需要事先安排。只限透過 KUMANO TRAVEL 預約的住宿之間，且需至少 20 天前預約。其他做法是把行李箱寄到最後一晚的住宿，或寄放在田邊。Klook 上沒有這條路線的行李或接送商品。參加一日遊的話，請把行李寄放在大阪的飯店；私人健行導覽不可攜帶行李箱。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["方式", "費用", "注意事項", "確認日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bagRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={thStyle}>{row.option}</td>
                      <td style={tdStyle}>{row.cost}</td>
                      <td style={tdStyle}>{row.rule}</td>
                      <td style={smallStyle}>tb-kumano.jp，{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>走熊野古道該住哪裡？</h2>
          <p className={styles.bodyText}>
            出發前一晚住田邊，抵達本宮後住和歌山縣路線頁面列出的三個地區：湯峰溫泉、川湯溫泉或渡瀨溫泉。健行途中的住宿，和歌山縣建議近露、野中一帶，並表示住得離繼櫻王子近一點，第二天會比較短。小型住宿可以透過旅遊局的 KUMANO TRAVEL 網站預約，行李運送服務也只適用於在那裡預約的住宿。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoWakayamaHotels.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 和歌山飯店 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoYunomineGuesthouse.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              湯峰青年旅館 →
            </KlookLink>
          </div>
          <Stay22Map place="kumanoHongu" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>什麼時候預約？可以取消嗎？</h2>
          <p className={styles.bodyText}>
            確定在大阪的停留日期後，再預約一日遊。名額依行程和日期而定，沒有固定的售罄時間。兩天徒步的硬性期限是 20 天前預約行李運送服務，春秋兩季真正受限的是小村落的住宿。
          </p>
          <p className={styles.bodyText}>
            條款依商品而異。那智與速玉巴士一日遊標示 24 小時前通知可免費取消，人數未達最低成團人數時可能取消：一個頁面寫出發 14 天前 15 人，另一個寫 20 人。名古屋出發的行程標示可免費取消。其他商品請在付款前確認所選日期的條款。條款確認日期 {OWN}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 查看日期 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiNagoyaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              名古屋出發行程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出發前"
          heading="熊野古道之外還要預約什麼？"
          intro="行程或徒步只是其中一部分，以下是決定您出發時間的項目。所選日期的價格請打開商品頁確認。"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            不參加行程的話，JR 東海的<Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={redLink}>伊勢、熊野、和歌山地區周遊券（英文）</Link>可在 5 天內環遊紀伊半島，含那智與本宮的巴士；南海的<Link href="/guides/transport/koyasan-world-heritage-ticket" hrefLang="en" style={redLink}>高野山世界遺產車票（英文）</Link>含從大阪往返高野山的電車與纜車，加上 2 天高野山巴士，難波出發 ¥3,980。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            前往熊野的沿海路線上，白濱有結合動物園、水族館與遊樂園的<Link href="/guides/attractions/adventure-world-tickets" hrefLang="en" style={redLink}>白濱冒險世界（Adventure World）（英文）</Link>（1 日券 ¥5,300）。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 熊野古道行程"
          intro="大多數讀者會在這 4 個商品中選擇。所選日期的目前價格、集合地點與方案內容，請打開商品頁確認。"
          tours={[
            withKlookLocale(kumanoSanzanExpressTour, LOCALE, {
              title: "大阪出發熊野三山一日遊（選擇熊野古道路線）",
              desc: "從心齋橋出發約 10 小時，前往本宮、速玉、那智，並在古道輕健行。一個行程有三條路線，請選擇熊野；門票與餐費另計",
            }),
            withKlookLocale(kumanoSanzanPilgrimageTour, LOCALE, {
              title: "熊野古道與熊野三山全日參拜之旅",
              desc: "從大阪出發的一天行程，約在 07:00 至 19:50 之間，同一行程有多個出發時間",
            }),
            withKlookLocale(kumanoNachiHayatamaTour, LOCALE, {
              title: "大阪出發熊野那智大社、那智瀑布與速玉大社一日遊",
              desc: "07:30 至 20:15、12 小時 45 分鐘的巴士行程，附便當午餐；石階很多，請穿好走的鞋。有最低成團人數",
            }),
            withKlookLocale(kumanoKodoPrivateWalk, LOCALE, {
              title: "世界遺產熊野古道私人健行導覽",
              desc: "英語或日語私人導遊，6 小時至 2 天。可選發心門王子至本宮，或從紀伊勝浦站出發的那智路線；不可攜帶行李箱",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪景點攻略（2026）（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "有馬溫泉一日遊（2026）：從大阪或神戶出發（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）（英文）" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：東京、京都、大阪（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>從大阪出發，一天參拜熊野三大社</h2>
            <p className={styles.ctaBannerDesc}>
              導覽巴士一日遊約 10 至 12 小時 45 分鐘走訪熊野的神社，不必自己規劃轉乘。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看熊野三山行程 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看那智巴士一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
