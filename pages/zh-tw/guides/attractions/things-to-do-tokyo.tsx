import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookLink from "../../../../components/KlookLink";
import CityGuideIndex from "../../../../components/CityGuideIndex";
import GygCompare from "../../../../components/GygCompare";
import {
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  skytreeTicket,
  fujiHakoneDayTour,
  klookEsim,
  klookPassGreaterTokyo,
  hanedaLimousineBus,
  naritaLimousineBus,
  shibuyaAnnexGoKartTour,
  shinjukuNightFoodWalkingTour,
  tokyoDisneyOneDayPassport,
  tokyoJoypolisPassport,
  tokyoStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { gygTokyo, gygTokyoEntryTickets } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { PRICES, TOKYO_GUIDE_PRICES } from "../../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (pages/guides/attractions/things-to-do-tokyo.tsx) as of
// 2026-11-07, section for section and block for block; no figures added beyond it.

const ROUTE = "/zh-tw/guides/attractions/things-to-do-tokyo";
const TITLE = "東京自由行景點 2026：必去清單與門票價格";
const DESC =
  "2026 東京自由行景點與門票價格：澀谷SKY ¥2,700 起、teamLab Planets ¥3,800 起、迪士尼 ¥8,900 起，哪些要先訂。";

const label = (iso: string) => dateLabel(iso, "zh-tw");
// Dec 3 R06: free vs paid table and the 2026 openings, re-read on the official sites on this date.
const RECHECKED_ISO = "2026-12-03";
// All figures come from lib/attraction-prices.ts, as on the English page.
const SKY = PRICES.shibuyaSky;
const [SKY_ONLINE_DAY, SKY_ONLINE_LATE] = SKY.adult.split(" / ");
const [SKY_DOOR_DAY, SKY_DOOR_LATE] = (SKY.atDoor ?? "").split(" / ");
const SKY_CHECKED = label(SKY.checked);
const SUBWAY_CHECKED = label(PRICES.tokyoSubwayTicket.checked);
const zhPrice = (value: string) => priceLabel(value, "zh-tw");

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const priceRows = [
  {
    name: "澀谷SKY",
    adult: `15 點前 ${SKY_ONLINE_DAY}、15 點起 ${SKY_ONLINE_LATE}（線上）`,
    book: "建議：日落場會賣完",
    sameDay: `有，14 樓櫃台：${SKY_DOOR_DAY}／${SKY_DOOR_LATE}`,
    change: "官網線上票：入場日前可免費取消",
    checked: SKY.checked,
    href: "/zh-tw/guides/attractions/shibuya-sky-tickets",
    klook: SKY.klook.url,
  },
  {
    name: "東京迪士尼（一日護照）",
    adult: `${zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}，依日期`,
    book: "必須",
    sameDay: "門口不賣票；僅官網或 App，有票才能買",
    change: "不可退款；可線上改期，依新日期票價",
    checked: TOKYO_GUIDE_PRICES.tokyoDisney.checked,
    href: "/zh-tw/guides/attractions/tokyo-disney-tickets",
    klook: tokyoDisneyOneDayPassport.url,
  },
  {
    name: "teamLab Planets",
    adult: `${zhPrice(PRICES.teamlabPlanets.adult)}，依日期`,
    book: "必須",
    sameDay: "現場不售票",
    change: "不可退款；最多改 3 次，入場前 2 小時截止",
    checked: PRICES.teamlabPlanets.checked,
    href: "/zh-tw/guides/attractions/teamlab-planets-tickets",
    klook: PRICES.teamlabPlanets.klook.url,
  },
  {
    name: "teamLab 無界",
    adult: `${zhPrice(PRICES.teamlabBorderless.adult)}，依日期`,
    book: "必須",
    sameDay: "尚有名額時現場可買，多 ¥200",
    change: "官方票：日期最多可改 3 次",
    checked: PRICES.teamlabBorderless.checked,
    href: "/zh-tw/guides/attractions/teamlab-borderless-tickets",
    klook: PRICES.teamlabBorderless.klook.url,
  },
  {
    name: "華納兄弟哈利波特影城",
    adult: PRICES.wbStudioTour.adult,
    book: "必須",
    sameDay: "現場設有售票處，但日期與時段可能賣完",
    change: "不可退款；每次改日期或時段 ¥1,500",
    checked: PRICES.wbStudioTour.checked,
    href: PRICES.wbStudioTour.href,
    klook: PRICES.wbStudioTour.klook.url,
  },
  {
    name: "三麗鷗彩虹樂園（一日護照）",
    adult: PRICES.sanrioPuroland.adult,
    book: "必須：除了門票還要來園預約",
    sameDay: "售票窗口可買，但仍需來園預約",
    change: "沒有預約而無法入園時不退款",
    checked: PRICES.sanrioPuroland.checked,
    href: PRICES.sanrioPuroland.href,
    klook: PRICES.sanrioPuroland.klook.url,
  },
  {
    name: "東京晴空塔（350 樓）",
    adult: zhPrice(PRICES.tokyoSkytree.adult),
    book: "建議：比櫃台便宜",
    sameDay: "有，櫃台每張加收 ¥500",
    change: "官網線上票：31 天前免費，之後 20%；不可改期",
    checked: PRICES.tokyoSkytree.checked,
    href: "/zh-tw/guides/attractions/tokyo-skytree-tickets",
    klook: PRICES.tokyoSkytree.klook.url,
  },
  {
    name: "東京鐵塔（主展望台）",
    adult: PRICES.tokyoTower.adult,
    book: "不需要",
    sameDay: "有，同價",
    change: "票價頁面未說明",
    checked: PRICES.tokyoTower.checked,
    href: PRICES.tokyoTower.href,
    klook: PRICES.tokyoTower.klook.url,
  },
  {
    name: "東京 Joypolis（Passport）",
    adult: TOKYO_GUIDE_PRICES.tokyoJoypolis.adult,
    book: "不需要",
    sameDay: "有，現場販售",
    change: "請看賣家的條款",
    checked: TOKYO_GUIDE_PRICES.tokyoJoypolis.checked,
    href: "/guides/attractions/tokyo-joypolis-tickets",
    klook: tokyoJoypolisPassport.url,
  },
  {
    name: "東京街道卡丁車",
    adult: `${TOKYO_GUIDE_PRICES.tokyoGoKart.adult}，依路線`,
    book: "建議，且出國前要備妥國際駕照",
    sameDay: "業者未說明",
    change: "7 天前可免費取消；文件不齊不退款",
    checked: TOKYO_GUIDE_PRICES.tokyoGoKart.checked,
    href: "/zh-tw/guides/attractions/tokyo-go-kart",
    klook: shibuyaAnnexGoKartTour.url,
  },
  {
    name: "東京都廳展望室",
    adult: zhPrice(PRICES.tochoDeck.adult),
    book: "不需要",
    sameDay: "沒有票",
    change: "—",
    checked: PRICES.tochoDeck.checked,
    href: PRICES.tochoDeck.href,
    klook: null,
  },
];

// Free vs paid (Dec 3 R06), same rows and figures as the English page.
const freePaidRows = [
  { place: "淺草寺（淺草）", href: null, price: "免費", time: "本堂 6:00–17:00（10 月至 3 月 6:30 開門）", book: "不需要" },
  { place: "明治神宮（原宿）", href: null, price: "免費", time: "每天開放，日出到日落", book: "不需要" },
  { place: "澀谷十字路口", href: null, price: "免費", time: "公共道路，隨時可去", book: "不需要" },
  { place: "東京都廳展望室（202 公尺）", href: null, price: "免費", time: "南展望室 9:30–22:00、北展望室 9:30–17:30；可能要排隊 20–30 分鐘", book: "不需要" },
  { place: "皇居東御苑", href: null, price: "免費", time: "11 月至 2 月 9:00–16:00；週一、週五休園", book: "不需要" },
  { place: "東京鐵塔（主展望台）", href: null, price: PRICES.tokyoTower.adult, time: "9:00–23:00", book: "不需要" },
  { place: "東京晴空塔（350 樓）", href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", price: `${zhPrice(PRICES.tokyoSkytree.adult)}，依日期`, time: "約 1 小時", book: "建議：櫃台每張貴 ¥500" },
  { place: "澀谷SKY", href: "/zh-tw/guides/attractions/shibuya-sky-tickets", price: `15:00 前 ${SKY_ONLINE_DAY}、15:00 起 ${SKY_ONLINE_LATE}（線上）`, time: "約 90 分鐘", book: "看日落建議先訂；線上票兩週前開賣" },
  { place: "teamLab 無界", href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", price: `${zhPrice(PRICES.teamlabBorderless.adult)}，依日期`, time: "約 1.5–2 小時", book: "建議：現場購票貴 ¥200" },
  { place: "teamLab Planets", href: "/zh-tw/guides/attractions/teamlab-planets-tickets", price: `${zhPrice(PRICES.teamlabPlanets.adult)}，依日期`, time: "約 1.5 小時", book: "必須：現場不售票" },
  { place: "東京迪士尼樂園或迪士尼海洋（一日護照）", href: "/zh-tw/guides/attractions/tokyo-disney-tickets", price: `${zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}，依日期`, time: "一整天", book: "必須：門口不售票" },
];
const FREE_COUNT = freePaidRows.filter((r) => r.price === "免費").length;

/** 2026 openings whose date the operator itself published (same three as the English page). */
const newRows = [
  { place: "PokéPark KANTO（寶可夢首座戶外常設設施）", opened: "2026 年 2 月 5 日", where: "讀賣樂園（Yomiuriland）園內，東京稻城市", ticket: "指定日期票，在官方網路售票處以抽選或先到先得方式購買" },
  { place: "MoN Takanawa: The Museum of Narratives", opened: "2026 年 3 月 28 日", where: "高輪 Gateway City，與高輪 Gateway 站相連", ticket: "依節目定價；開館 10:00–21:00，12 月 8 日與 12 月 28 日至 1 月 1 日休館" },
  { place: "江戶東京博物館（整修後重新開館）", opened: "2026 年 3 月 31 日", where: "兩國（墨田區）", ticket: "常設展成人 ¥800，不需預約" },
];

// Same-day bookings under the ticket table: 6.5% Tokyo day tour, 5% Subway Ticket, 20% Klook eSIM.
const sameDayBookings = [
  withKlookLocale(tokyoSightseeingBusTour, "zh-tw", {
    title: "東京市區觀光巴士一日遊",
    desc: "附多語語音導覽，一趟走完皇居庭園、淺草與東京晴空塔",
  }),
  withKlookLocale(tokyoSubwayTicket, "zh-tw", {
    title: "東京地鐵通票（24／48／72 小時）",
    desc: "東京Metro與都營地下鐵全線無限次搭乘，往返各景點之間",
  }),
  withKlookLocale({ title: "Klook 日本 eSIM", desc: "落地就能上網，查地圖、查電車時間、用手機買票都需要", url: klookEsim.url }, "zh-tw"),
];

const bookingRows = [
  { thing: "東京迪士尼樂園／迪士尼海洋", when: "數週前", why: "指定日期票，門口完全不賣票" },
  { thing: "teamLab Planets／無界", when: "數天到數週前", why: "30 分鐘指定時段，會賣完" },
  { thing: "澀谷SKY", when: "日落場請提前數天", why: "日落場最先沒；其他時段比較好訂" },
  { thing: "華納兄弟哈利波特影城", when: "數週前", why: "指定時段、不可重複入場，且要逛四小時" },
  { thing: "大相撲賽事", when: "開賣當天", why: "東京只有 1 月、5 月與 9 月有" },
  { thing: "卡丁車", when: "出國前", why: "要處理的不是訂位——是國際駕照" },
  { thing: "東京晴空塔、東京鐵塔", when: "當天就可以", why: "線上預購省一點；名額通常不是問題" },
  { thing: "東京都廳免費展望室、神社、街區", when: "直接去", why: "沒有票可以訂" },
];

// The first five are the question H2s, in page order; FAQPage carries those five (Dec 3 R06).
const faqItems: FaqItem[] = [
  {
    q: "第一次去東京，必去景點有哪些？",
    a: `5 個：淺草寺、澀谷十字路口與上方的澀谷SKY、明治神宮、東京晴空塔（或東京鐵塔），以及 teamLab Planets。淺草寺、明治神宮與十字路口免費；成人票東京鐵塔 ${PRICES.tokyoTower.adult}、晴空塔 ${zhPrice(PRICES.tokyoSkytree.adult)}、澀谷SKY 15:00 前線上 ${SKY_ONLINE_DAY}、teamLab Planets ${zhPrice(PRICES.teamlabPlanets.adult)}（官方票價，${RECHECKED_ISO} 查核）。`,
  },
  {
    q: "東京哪些景點免費？",
    a: "淺草寺、明治神宮、澀谷十字路口、皇居東御苑，以及東京都廳 202 公尺高的展望室，都不收門票。明治神宮每天日出到日落開放；皇居東御苑週一、週五休園；都廳南展望室開到 22:00。",
  },
  {
    q: "東京哪些景點要提前預訂？",
    a: "東京迪士尼（指定日期票、門口不售票）、teamLab Planets（現場不售票）、華納兄弟哈利波特影城，以及除了門票還要入園預約的三麗鷗彩虹樂園。澀谷SKY 只有日落時段需要先訂，線上票兩週前開賣。晴空塔、東京鐵塔、神社與免費的都廳展望室都可以當天決定。",
  },
  {
    q: "東京要玩幾天？",
    a: "三天可以走完 5 個必去景點，再加一天迪士尼或 teamLab 這類要買票的行程；五天還能排兩趟出城一日遊，例如鎌倉和箱根或富士山。只有一天的話，就只走城市的一邊：淺草與晴空塔，或澀谷與原宿。",
  },
  {
    q: "2026 年東京有哪些新景點？",
    a: "PokéPark KANTO 於 2026 年 2 月 5 日在讀賣樂園內開幕，MoN Takanawa: The Museum of Narratives 於 2026 年 3 月 28 日在高輪 Gateway City 開館，兩國的江戶東京博物館整修後於 2026 年 3 月 31 日重新開館，常設展成人 ¥800。日期都來自各營運方的官方公告。",
  },
  {
    q: "東京到底哪些需要提前訂？",
    a: "其實就五件事：東京迪士尼（指定日期、門口不賣票）、兩間 teamLab 美術館（30 分鐘指定時段）、澀谷SKY 的日落時段、華納兄弟哈利波特影城，以及除了門票還要來園預約的三麗鷗彩虹樂園。大相撲也算，但只在你的日期落在 1 月、5 月或 9 月時。東京其他幾乎所有東西——晴空塔、東京鐵塔、神社、街區、免費的東京都廳展望室——都可以當天早上再決定。",
  },
  {
    q: "為什麼東京的官方售票網站刷不過我的卡？",
    a: "好幾個日本景點的付款頁對海外發行的信用卡處理得不順，東京迪士尼是最有名的例子。這就是為什麼從海外訂票時，走售票平台常常比較順——即使官網理論上對你開放。它給你的是看得懂、海外卡刷得過的結帳流程，而不是更便宜的票。我們每一篇景點攻略都會說那個場館適合走哪條路。",
  },
  {
    q: "從東京出發有哪些值得的一日遊？",
    a: "四個特別突出，而且是真正不同的四天。鎌倉最輕鬆——一條 JR 線不到一小時，有露天的大佛與海邊寺院。日光是 UNESCO 世界遺產的神社加山景，往北兩小時。箱根是溫泉與火山谷，一張周遊券涵蓋整個環線。河口湖是去看富士山的地方。每一個在下面都有自己的攻略。",
  },
  {
    q: "澀谷SKY 和東京晴空塔要選哪一個？",
    a: `想要澀谷十字路口上方的開放式屋頂就選澀谷SKY，想要高度就選東京晴空塔。澀谷SKY 線上購票 15 點前 ${SKY_ONLINE_DAY}、15 點起 ${SKY_ONLINE_LATE}，會賣完的是日落時段。晴空塔 350 樓 ${zhPrice(PRICES.tokyoSkytree.adult)}，在櫃台購票每張加收 ¥500。官方票價，查核日 ${SKY_CHECKED} 與 ${label(PRICES.tokyoSkytree.checked)}。`,
  },
  {
    q: "東京迪士尼兩座園區可以一天逛完嗎？",
    a: `目前一張票不行。每張園區門票只限一座園區、一個日期，官方 FAQ 也寫明一日跳園護照目前沒有販售，所以兩座園區就是兩天。查核日 ${label(TOKYO_GUIDE_PRICES.tokyoDisney.checked)}。`,
  },
  {
    q: "東京景點門票可以退款嗎？",
    a: "要看場館。東京迪士尼、teamLab Planets 與華納兄弟影城都不接受因個人因素退款，但各自有改期規則。澀谷SKY 官網線上票在入場日前可免費取消；晴空塔官網票 31 天以上前取消免費，之後收 20%。售票平台有自己的條款，請在結帳時確認。",
  },
];

const tours = [
  withKlookLocale(tokyoSubwayTicket, "zh-tw", {
    title: "東京地鐵通票（24／48／72 小時）",
    desc: "東京Metro與都營地下鐵全線無限次搭乘，抵達後領取，不必排隊現場買",
  }),
  withKlookLocale(skytreeTicket, "zh-tw", {
    title: "東京晴空塔門票",
    desc: "350 樓天望甲板的指定時段門票，同一個商品頁也能加購 450 樓套票",
  }),
  withKlookLocale(tokyoSightseeingBusTour, "zh-tw", {
    title: "東京市區觀光巴士一日遊",
    desc: "附多語語音導覽，一趟走完皇居庭園、淺草與東京晴空塔",
  }),
  withKlookLocale(fujiHakoneDayTour, "zh-tw", {
    title: "富士山＋箱根一日遊",
    desc: "富士山五合目，加上箱根火山地帶與蘆之湖，從東京出發一天走完",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, "zh-tw", {
    title: "新宿夜間美食導覽",
    desc: "三小時併團步行，走回憶橫丁、歌舞伎町與黃金街",
  }),
  withKlookLocale(
    { title: "新宿飯店", desc: "位於山手線上，也是中央線、小田急與京王線的起點", url: tokyoStayAreas[0].url },
    "zh-tw",
  ),
  withKlookLocale(
    { title: "東京車站／丸之內飯店", desc: "山手線車站，也是新幹線起點，最適合常跑一日遊的人", url: tokyoStayAreas[1].url },
    "zh-tw",
  ),
  withKlookLocale(naritaLimousineBus, "zh-tw", {
    title: "成田機場－東京利木津巴士",
    desc: "往返成田三座航廈與東京的飯店、車站，以 QR Code 上車",
  }),
  withKlookLocale(hanedaLimousineBus, "zh-tw", {
    title: "羽田機場－東京利木津巴士",
    desc: "從羽田三座航廈出發，目的地包含新宿、池袋與迪士尼度假區",
  }),
  withKlookLocale(klookPassGreaterTokyo, "zh-tw", {
    title: "Klook Pass Greater Tokyo",
    desc: "Klook 的多景點通票，可從清單選 2 到 7 個景點；確定三、四個付費景點後再比價",
  }),
  withKlookLocale({ title: "Klook 日本 eSIM", desc: "落地就有網路，和門票在同一個結帳流程買好", url: klookEsim.url }, "zh-tw"),
];

const trail: Crumb[] = [
  { href: "/zh-tw/guides/attractions", label: "日本景點門票" },
  { label: "東京自由行景點" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhThingsToDoTokyoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "zh-tw");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG["zh-tw"],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            東京自由行景點 2026： <br />必去清單與門票價格
          </h1>
          <p className={styles.heroSubtitle}>
            東京熱門景點的官方門票價格、哪些要先訂、哪些免費，
            以及其他可以吃早餐時再決定的行程。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "附查核日的官方票價", "依急迫性排序"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimCtaTop />

        {/* Must-see (Dec 3 R06): the numbers-first answer leads the body. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>必訪景點</span>
          <h2 className={styles.sectionTitle}>第一次去東京，必去景點有哪些？</h2>
          <p className={styles.bodyText}>
            第一次東京自由行的 5 個必去景點是淺草寺、澀谷十字路口與上方的澀谷SKY、明治神宮、東京晴空塔（或東京鐵塔），以及 teamLab Planets。
            下方免費與付費對照表中有 {FREE_COUNT} 處免費——淺草寺、明治神宮、澀谷十字路口、202 公尺高的東京都廳展望室與皇居東御苑。
            付費景點的成人票從東京鐵塔 {PRICES.tokyoTower.adult}、晴空塔 {zhPrice(PRICES.tokyoSkytree.adult)}，到澀谷SKY {SKY_ONLINE_DAY}、teamLab Planets {zhPrice(PRICES.teamlabPlanets.adult)} 與東京迪士尼 {zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}（官方票價，{RECHECKED_ISO} 查核）。
          </p>
          <ol className={styles.bodyList}>
            <li><strong>淺草寺（淺草）</strong>——東京最古老的寺院，免費；本堂 6:00 開門（10 月至 3 月 6:30）。同一側還有<Link href="/zh-tw/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>東京晴空塔</Link>。</li>
            <li><strong>澀谷十字路口與澀谷SKY</strong>——路口免費；上方的開放式屋頂線上購票 15:00 前 {SKY_ONLINE_DAY}、15:00 起 {SKY_ONLINE_LATE}（<Link href="/zh-tw/guides/attractions/shibuya-sky-tickets" style={linkStyle}>澀谷SKY 門票攻略</Link>）。</li>
            <li><strong>明治神宮（原宿）</strong>——森林中的神社，免費，每天日出到日落開放。</li>
            <li><strong>東京晴空塔或東京鐵塔</strong>——晴空塔 350 樓 {zhPrice(PRICES.tokyoSkytree.adult)}；東京鐵塔 {PRICES.tokyoTower.adult}，不必預約。</li>
            <li><strong>teamLab Planets（豐洲）</strong>——{zhPrice(PRICES.teamlabPlanets.adult)}，只能依時段入場，現場不售票（<Link href="/zh-tw/guides/attractions/teamlab-tokyo-tickets" style={linkStyle}>東京 teamLab 門票</Link>）。</li>
          </ol>
        </section>

        {/* Free vs paid (Dec 3 R06) */}
        <section className={styles.comparisonSection} id="free-vs-paid">
          <span className={styles.sectionLabel}>免費與付費</span>
          <h2 className={styles.sectionTitle}>東京哪些景點免費？</h2>
          <p className={styles.bodyText}>
            東京的熱門景點裡有 {FREE_COUNT} 處免費：淺草寺、明治神宮、澀谷十字路口、東京都廳展望室與皇居東御苑。
            付費景點從東京鐵塔 {PRICES.tokyoTower.adult} 起，而且只有 teamLab Planets 和東京迪士尼不能在現場買票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "成人票價", "開放時間或建議停留", "要先訂嗎"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>結論</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>{FREE_COUNT} 處免費</strong>；付費從 {PRICES.tokyoTower.adult} 到 {zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}
                    </td>
                    <td style={{ fontSize: "0.88rem" }}>展望台或 teamLab 約 1–2 小時</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>一定要先訂的只有 teamLab Planets 和迪士尼</strong>；看日落的澀谷SKY 建議先訂
                    </td>
                  </tr>
                  {freePaidRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>
                        {row.href ? <Link href={row.href} style={linkStyle}>{row.place}</Link> : row.place}
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}。官方來源：{" "}
            <a href="https://www.senso-ji.jp/guide/guide02.html" target="_blank" rel="noopener noreferrer">senso-ji.jp</a>、
            <a href="https://www.meijijingu.or.jp/en/visit/" target="_blank" rel="noopener noreferrer">meijijingu.or.jp</a>、
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener noreferrer">metro.tokyo.lg.jp</a>、
            <a href="https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html" target="_blank" rel="noopener noreferrer">kunaicho.go.jp</a>、
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">tokyotower.co.jp/fee</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">en.tokyo-skytree.jp/ticket</a>、
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">shibuya-scramble-square.com/sky/ticket</a>、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>、
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a>、
            <a href="https://www.tokyodisneyresort.jp/en/ticket/index.html" target="_blank" rel="noopener noreferrer">tokyodisneyresort.jp/en/ticket</a>。
            晴空塔、teamLab 與迪士尼的成人票依日期定價，官方公布的是最低價。Planets 的停留時間是規劃用的參考值；東京鐵塔與都廳沒有公布停留時間，所以列的是開放時間。
            冬天還有一些免費的<Link href="/guides/attractions/tokyo-illumination-tours" style={linkStyle}>東京燈飾（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(SKY.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看澀谷SKY →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.teamlabPlanets.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看 teamLab Planets →
            </KlookLink>
            <KlookLink href={klookFor(tokyoDisneyOneDayPassport.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京迪士尼 →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.tokyoSkytree.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京晴空塔 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="和東京門票一起當天訂好"
          intro="有導遊的東京一日遊、往返各景點的地鐵通票，以及手機網路。Klook 的價格依日期變動，請打開商品頁看你那天的價格。"
          tours={sameDayBookings}
        />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>東京哪些景點要先訂票？</h2>
          <p className={styles.bodyText}>
            東京需要事先訂票的只有幾處：澀谷SKY（成人 {SKY_ONLINE_DAY} 起）、teamLab Planets（{zhPrice(PRICES.teamlabPlanets.adult)}）、
            東京迪士尼（{zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}）、華納兄弟哈利波特影城（{PRICES.wbStudioTour.adult}），
            以及三麗鷗彩虹樂園的來園預約。其他都可以當天再決定；想看免費的景色，就去 202 公尺高的東京都廳展望室。
            以上是官方票價，每個數字的查核日都列在下表。
          </p>
          <p className={styles.bodyText}>
            這一頁只談東京。京都、大阪與兒童票價請看{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景點門票價格總表
            </Link>
            ；想細看各展望台的差別，請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks" style={linkStyle}>東京展望台比較</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(SKY.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看澀谷SKY →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.teamlabPlanets.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看 teamLab Planets →
            </KlookLink>
            <KlookLink href={klookFor(tokyoDisneyOneDayPassport.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京迪士尼 →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.wbStudioTour.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看華納兄弟影城 →
            </KlookLink>
          </div>
        </section>

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>門票價格</span>
          <h2 className={styles.sectionTitle}>東京景點門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人票方面，展望台或 teamLab 美術館從 ¥1,500 到 ¥3,800 起，主題樂園或影城從 ¥3,900 到 ¥8,900 起。
            有幾處票價依日期變動，所以「起」指的是官方公布的最低價。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點", "成人票價", "要先訂嗎", "當日票", "取消或改期", "查核日", "詳情"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{label(row.checked)}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <Link href={row.href} style={linkStyle}>攻略</Link>
                        {row.klook && (
                          <>
                            {" · "}
                            <KlookLink href={klookFor(row.klook, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                              Klook
                            </KlookLink>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            以上是官方成人票價與條款，於查核日讀自業者網站。Klook 有自己的價格與取消條款，請打開商品頁看你的日期。
            卡丁車價格是 Street Kart 官方價目表上的每人價格範圍。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(PRICES.teamlabBorderless.klook.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看 teamLab 無界 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京一日遊 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="值得先訂好的東京行程"
          intro="交通通票、一日遊、夜間美食導覽、住宿、機場交通、多景點通票與手機網路，再加上展望台門票與富士山巴士行程。打開商品頁看你那天的即時價格。"
          tours={tours}
        />

        {/* Top picks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>必去清單</span>
          <h2 className={styles.sectionTitle}>東京還有哪些值得做的事？</h2>
          <p className={styles.bodyText}>
            東京必去的是日落時的展望台、一間 teamLab 美術館、一天主題樂園，以及一個吃小店的夜晚。
            再加上神社、庭園與一趟一日遊，第一次去東京就排滿了。
          </p>
          <ul className={styles.bodyList}>
            <li><strong>高處的視野：</strong>日落時的<Link href="/zh-tw/guides/attractions/shibuya-sky-tickets" style={linkStyle}>澀谷SKY</Link>，或不必預訂的<Link href="/guides/attractions/tokyo-tower-tickets" style={linkStyle}>東京鐵塔（英文）</Link>。</li>
            <li><strong>數位藝術：</strong><Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab Planets</Link> 或 <Link href="/zh-tw/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>teamLab 無界</Link>。</li>
            <li><strong>一天樂園：</strong><Link href="/zh-tw/guides/attractions/tokyo-disney-tickets" style={linkStyle}>東京迪士尼門票</Link>（一日護照依日期定價）、<Link href="/zh-tw/guides/attractions/sanrio-puroland-tickets" style={linkStyle}>三麗鷗彩虹樂園</Link>或室內的<Link href="/guides/attractions/tokyo-joypolis-tickets" style={linkStyle}>東京 Joypolis（英文）</Link>。</li>
            <li><strong>夜晚：</strong>走回憶橫丁與黃金街的<Link href="/guides/attractions/tokyo-night-food-tour" style={linkStyle}>夜間美食導覽（英文）</Link>。</li>
            <li><strong>動手體驗：</strong>持有合格駕照文件的話，可以參加<Link href="/zh-tw/guides/attractions/tokyo-go-kart" style={linkStyle}>東京卡丁車</Link>。</li>
          </ul>
        </section>

        {/* Booking urgency */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>先訂還是現場去</span>
          <h2 className={styles.sectionTitle}>東京哪些景點要提前預訂？</h2>
          <p className={styles.bodyText}>
            要提前訂的是四項：東京迪士尼、teamLab Planets、華納兄弟哈利波特影城，以及三麗鷗彩虹樂園的入園預約——想看日落的話再加上澀谷SKY。
            晴空塔、東京鐵塔和所有免費景點都可以當天再決定。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點", "何時訂", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>結論</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>出國前</strong>訂好迪士尼、teamLab Planets 與影城</td>
                    <td style={{ fontSize: "0.88rem" }}>它們只賣指定日期或時段的票；其他景點現場有票，或根本不用買票</td>
                  </tr>
                  {bookingRows.map((row) => (
                    <tr key={row.thing}>
                      <td className={styles.tdProvider}>{row.thing}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            排好指定時段的門票之後，其餘時間就是參加導覽，或搭地鐵去不必預約的景點。有導遊的東京一日遊和富士山＋箱根巴士，是最省規劃時間的兩項預訂。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看富士山＋箱根一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoSubwayTicket.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京地鐵通票 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        {/* New in 2026 (Dec 3 R06): only openings whose date the operator published. */}
        <section className={styles.comparisonSection} id="new-in-tokyo-2026">
          <span className={styles.sectionLabel}>2026 年東京新景點</span>
          <h2 className={styles.sectionTitle}>2026 年東京有哪些新景點？</h2>
          <p className={styles.bodyText}>
            2026 年有 3 處新景點的開幕日期由營運方正式公布：PokéPark KANTO（2 月 5 日）、MoN Takanawa（3 月 28 日），以及整修後重新開館的江戶東京博物館（3 月 31 日）。
            PokéPark KANTO 以抽選或先到先得方式預售指定日期票；江戶東京博物館常設展成人 ¥800。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "開幕日期", "位置", "門票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>結論</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>3 處</strong>，2026 年 2–3 月</td>
                    <td style={{ fontSize: "0.88rem" }}>稻城、高輪與兩國</td>
                    <td style={{ fontSize: "0.88rem" }}>PokéPark KANTO 要先訂；MoN 依節目定價，江戶東京博物館 ¥800</td>
                  </tr>
                  {newRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opened}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}。官方來源：{" "}
            <a href="https://yomiuriland.co.jp/news/wp-content/uploads/2026/02/release_260205pp.pdf" target="_blank" rel="noopener noreferrer">讀賣樂園 2026 年 2 月 5 日新聞稿</a>與{" "}
            <a href="https://www.pokepark-kanto.co.jp/" target="_blank" rel="noopener noreferrer">pokepark-kanto.co.jp</a>；{" "}
            <a href="https://montakanawa.jp/wp-content/uploads/2026/03/260326_press_montakanawa_open.pdf" target="_blank" rel="noopener noreferrer">MoN Takanawa 開館新聞稿</a>與{" "}
            <a href="https://montakanawa.jp/visit/" target="_blank" rel="noopener noreferrer">montakanawa.jp/visit</a>；{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/news/" target="_blank" rel="noopener noreferrer">江戶東京博物館新聞</a>與{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/information/guide/" target="_blank" rel="noopener noreferrer">參觀指南</a>。
            PokéPark KANTO 位於讀賣樂園遊樂園內，樂園本身的門票請看{" "}
            <Link href="/guides/attractions/yomiuriland-tickets" style={linkStyle}>讀賣樂園門票（英文）</Link>。
          </p>
        </section>

        {/* Subway ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>東京地鐵通票划算嗎？</h2>
          <p className={styles.bodyText}>
            72 小時票通常划算，24 小時票要跑得多才划算。24 小時 {PRICES.tokyoSubwayTicket.adult}、48 小時 ¥1,500、
            72 小時 ¥2,000，最長的票平均每天約 ¥667；用 IC 卡每趟 ¥178 到 ¥324，大約四趟短程就回本。24 小時票則要五到六趟。
          </p>
          <p className={styles.bodyText}>
            它涵蓋東京Metro與都營地下鐵，但不含 JR，所以山手線不能搭。完整的回本計算請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>東京地鐵券攻略</Link>。
            票價與車資讀自 tokyometro.jp，查核日 {SUBWAY_CHECKED}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSubwayTicket.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京地鐵通票 →
            </KlookLink>
          </div>
        </section>

        {/* Days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>規劃</span>
          <h2 className={styles.sectionTitle}>東京要玩幾天？</h2>
          <p className={styles.bodyText}>
            三天可以走完 5 個必去景點，再加一天迪士尼或 teamLab 這類要買票的行程；五天還能排兩趟出城的一日遊。先把指定時段的票排好，再用可以現場去的行程填空檔。
            我們的{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>東京三天行程（英文）</Link>{" "}
            與{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={linkStyle}>東京五天行程（英文）</Link>{" "}
            排好了每一天；只有一天的話，{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" style={linkStyle}>東京一日行程（英文）</Link>{" "}
            只走城市的一邊。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看東京一日遊 →
            </KlookLink>
            <KlookLink href={klookFor(shinjukuNightFoodWalkingTour.url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看夜間美食導覽 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoStayAreas[0].url, "zh-tw")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看新宿飯店 →
            </KlookLink>
          </div>
        </section>

        {/* Views from above */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>高處的視野</span>
          <h2 className={styles.sectionTitle}>東京展望台要選哪一個？</h2>
          <p className={styles.bodyText}>
            <strong>澀谷SKY</strong> 是澀谷十字路口上方的開放式屋頂，也是唯一一個「時段比門票重要」的展望台：
            成人線上預購 15 點前入場 {SKY_ONLINE_DAY}、15 點起 {SKY_ONLINE_LATE}；14 樓售票櫃台則是 {SKY_DOOR_DAY} 與{" "}
            {SKY_DOOR_LATE}（官方票價，查核日 {SKY_CHECKED}）。日落一定落在較晚的時段，而會賣完的正是這些時段。詳見我們的{" "}
            <Link href="/zh-tw/guides/attractions/shibuya-sky-tickets" style={linkStyle}>澀谷SKY 門票攻略</Link>。{" "}
            <strong>東京晴空塔</strong>是走高度的選項，350 樓天望甲板 {priceLabel(PRICES.tokyoSkytree.adult, "zh-tw")}——
            <Link href="/zh-tw/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>我們的晴空塔門票攻略</Link>
            說明為什麼一開始就加購 450 樓，比到現場再加購便宜。
          </p>
          <p className={styles.bodyText}>
            在為任何一個付錢之前，先看看我們的{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-observation-decks" style={linkStyle}>東京展望台比較</Link>，
            它把四座展望台並排比較——包括新宿的東京都廳，那裡 202 公尺高的展望室是免費的。
          </p>
        </section>

        {/* teamLab */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>數位藝術</span>
          <h2 className={styles.sectionTitle}>teamLab 美術館要訂哪一間？</h2>
          <p className={styles.bodyText}>
            東京有兩間 teamLab 數位藝術美術館——豐洲的 Planets 與麻布台的無界——
            兩間都是走進去的沉浸式體驗，都採指定時段入場，而且很快賣完。{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-tokyo-tickets" style={linkStyle}>東京 teamLab 門票</Link>{" "}
            比較了兩間的票價與地點，說明哪一間適合你的行程；只去豐洲的話，各日期票價請看{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab Planets 門票攻略</Link>。
          </p>
        </section>

        {/* Theme parks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>主題樂園</span>
          <h2 className={styles.sectionTitle}>東京迪士尼和華納兄弟影城要訂嗎？</h2>
          <p className={styles.bodyText}>
            <strong>東京迪士尼</strong>（樂園與海洋）用的是指定日期票，數週前就會賣完，而且門口完全不賣票——
            官網還可能擋下海外信用卡。我們的{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets" style={linkStyle}>東京迪士尼門票攻略</Link>{" "}
            說明怎麼買以及兩座園區怎麼選。哈利波特迷的話，<strong>華納兄弟哈利波特影城東京</strong>
            是位於練馬的哈利波特影城，指定時段、不可重複入場，要預留大約四小時——細節在我們的{" "}
            <Link href="/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets" style={linkStyle}>東京哈利波特影城門票攻略</Link>。
            行程還會到大阪的話，大阪的日本環球影城同樣要先線上買入園票，快通4・快通7 怎麼選請見{" "}
            <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={linkStyle}>環球影城快速通關價錢與種類比較</Link>。
          </p>
        </section>

        {/* Experiences */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>體驗</span>
          <h2 className={styles.sectionTitle}>東京有哪些值得訂的體驗？</h2>
          <p className={styles.bodyText}>
            動手型的體驗大多可以很晚才訂，只有一個例外。<strong>街道卡丁車</strong>讓你穿著裝扮開上東京的一般道路，
            但它需要國際駕照，而國際駕照必須在出國前、在你自己的國家申請——我們的{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-go-kart" style={linkStyle}>東京卡丁車</Link>{" "}
            攻略說明誰能申請、誰不能，也列出各店價格與台灣駕照日文譯本的辦法。想看日本的國技，我們的{" "}
            <Link href="/guides/attractions/sumo-tokyo-tickets" style={linkStyle}>東京相撲攻略（英文）</Link>{" "}
            比較了賽事門票（東京只在 1 月、5 月與 9 月有）與全年都有的晨間朝練參觀行程。
          </p>
          <p className={styles.bodyText}>
            比較安靜的選擇方面，淺草的{" "}
            <Link href="/guides/attractions/kimono-rental-japan" style={linkStyle}>和服租借（英文）</Link>{" "}
            是要投入半天、有固定歸還時間的行程，而不只是借件衣服；{" "}
            <Link href="/zh-tw/guides/attractions/tea-ceremony-japan" style={linkStyle}>東京茶道體驗</Link>{" "}
            不到一小時，大多數針對觀光客的方案都用英文教學；而{" "}
            <Link href="/zh-tw/guides/attractions/samurai-ninja-experience-tokyo" style={linkStyle}>武士與忍者體驗</Link>{" "}
            其實是用同一個名字在賣三種相當不同的東西。
          </p>
        </section>

        {/* Food */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>美食</span>
          <h2 className={styles.sectionTitle}>東京美食導覽值得訂嗎？</h2>
          <p className={styles.bodyText}>
            在東京，最好吃的東西常常藏在一扇你自己不會推開的門後——回憶橫丁只有六個座位的居酒屋吧台、
            黃金街的小酒吧。這才是參加{" "}
            <Link href="/guides/attractions/tokyo-food-tour" style={linkStyle}>美食導覽（英文）</Link>{" "}
            真正的理由：不是食物本身（那你自己也找得到），而是那些店。如果你寧可帶點什麼回家，{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" style={linkStyle}>料理教室（英文）</Link>{" "}
            用英文上課、大約兩個小時，結束後你能自己再做一次那道菜。
          </p>
        </section>

        {/* Day trips */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出城</span>
          <h2 className={styles.sectionTitle}>從東京出發有哪些值得的一日遊？</h2>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/kamakura-day-trip" style={linkStyle}>鎌倉（英文）</Link>{" "}
            是你只想花一個早上規劃時該去的：一條 JR 線不到一小時、JR Pass 本來就涵蓋，
            露天的大佛與長谷寺相隔幾分鐘。{" "}
            <Link href="/guides/attractions/nikko-day-trip" style={linkStyle}>日光（英文）</Link>{" "}
            往北兩小時，看 UNESCO 世界遺產的神社與山中瀑布，兩者之間的公車是要規劃的部分。
          </p>
          <p className={styles.bodyText}>
            富士山其實是兩個不同的問題。想去河口湖一帶的觀景點，我們的{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>富士山一日遊交通攻略（英文）</Link>{" "}
            說明直達電車與 Mt. Fuji Pass；想站上山上的富士斯巴魯線五合目，那需要巴士，我們的{" "}
            <Link href="/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>富士山一日遊行程比較</Link>{" "}
            把各種行程整理清楚。{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" style={linkStyle}>箱根（英文）</Link>{" "}
            是溫泉的替代方案，一張周遊券涵蓋整個環線。
          </p>
          <Stay22Map place="shinjuku" />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <GygCompare
          slug="zh-tw-things-to-do-tokyo"
          heading="同一座城市的第二個商品目錄"
          intro="這一頁沒有任何東西只靠單一賣家。如果你在排日期時，上面某樣已經賣完——澀谷SKY 的時段、富士山巴士、teamLab 的入場——GetYourGuide 的東京商品目錄是另一個可以依日期搜尋的地方，而且有 Klook 沒有的業者。"
          listings={[gygTokyo, gygTokyoEntryTickets]}
        />

        <Related
          items={[
            { href: "/guides/attractions/akihabara-anime-tour", title: "秋葉原動漫導覽（2026）：導覽行程、店家營業時間與交通方式（英文）" },
            { href: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "從東京出發的 GALA 湯澤滑雪一日遊：71 分鐘、纜車券 ¥8,000（英文）" },
            { href: "/guides/attractions/tokyo-night-food-tour", title: "東京夜間美食導覽（2026）：回憶橫丁、黃金街與 20 歲以上規定（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域推薦（2026）：依路線與機場比較最佳區域（英文）" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "東京燈飾 2026：日期、時間與哪些免費（英文）" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京五天行程（2026）：東京 5 天，每天怎麼排（英文）" },
            { href: "/guides/attractions/tokyo-joypolis-tickets", title: "東京 Joypolis 門票（2026）：Passport 票價、營業時間與身高限制（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：日本兩週，每天怎麼排（英文）" },
            { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "東京灣遊船（2026）：屋形船與 Symphony 比較、時間與票價（英文）" },
            { href: "/guides/attractions/tsukiji-market-food-tour", title: "築地市場美食導覽（2026）：營業時間、吃什麼與該訂哪個導覽（英文）" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "淺草和服租借（2026）：歸還時間、髮型造型與拍照地點（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（2026）：要訂什麼、依什麼順序（英文）" },
            { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "從東京出發的河口湖一日遊（2026）：路線、車資與一天排得下什麼（英文）" },
            { href: "/zh-tw/guides/attractions/sanrio-puroland-tickets", title: "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票" },
            { href: "/guides/attractions/fuji-q-highland-tickets", title: "富士急樂園門票（2026）：一日券票價、Q Pack 與交通方式（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：票價、主展望台與頂層展望台比較、預約方式（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-observation-decks", title: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較" },
            { href: "/guides/attractions/tokyo-food-tour", title: "東京美食導覽（2026）：選哪一區，以及導覽多給你什麼（英文）" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "東京料理教室（2026）：壽司、拉麵與上課內容（英文）" },
            { href: "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo", title: "東京武士體驗 2026：忍者體驗價格、時間與怎麼選" },
            { href: "/guides/attractions/nikko-day-trip", title: "從東京出發的日光一日遊（2026）：交通、花費與要不要跟團（英文）" },
            { href: "/zh-tw/guides/attractions", title: "日本景點門票攻略（2026）：官方票價、預約方式與一日遊 →" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/attractions/shibuya-sky-tickets", title: "澀谷SKY 門票（2026）：票價、最佳時段與預約方式" },
          ]}
        />

        {/* Every guide for this city; the component compares against English hrefs and localises itself. */}
        <CityGuideIndex city="tokyo" exclude="/guides/attractions/things-to-do-tokyo" />
      </div>
    </>
  );
}
