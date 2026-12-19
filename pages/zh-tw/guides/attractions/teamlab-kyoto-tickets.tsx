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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoTeamlabBiovortexWalkingTour,
  saganoRomanticTrainTicket,
  teamlabBiovortexKyotoTicket,
  teamlabKyotoSameDayCards,
  teamlabKyotoTripPrep,
  whereToStayKyotoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { gygKyotoEntryTickets, gygTeamlabBiovortexKyoto } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/attractions/teamlab-kyoto-tickets, added 2026-12-04
// (task jtk-20261204-TR02). Mirrors the English page section by section: lead answer, quick
// answer, same-day cards, price (with the online-vs-door H2), where, hours, booking rules, the
// four-venue comparison, trip prep, steps, FAQ (5), tour picks, stay areas, GetYourGuide, related
// guides and the closing banner. Every figure, date and source is the English page's; nothing
// first-hand. Title term: teamLab Biovortex 京都 — the form Taiwan / Hong Kong results use
// (enjoy-osaka-kyoto-kobe.com/zh-Hant, fun-japan.jp/tw and /hk, livejapan.com/zh-tw); teamlab.art
// keeps the English name in every language. No Klook ad id: the spare list was empty on 4 Dec 2026.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/teamlab-kyoto-tickets";
const GYG_SLUG = "zh-tw-teamlab-kyoto-tickets";
const TITLE = "teamLab Biovortex 京都門票 ¥3,800：營業時間";
const H1 = "teamLab Biovortex 京都門票：票價與營業時間（2026）";
const DESC =
  "teamLab Biovortex 京都成人 ¥3,800（變動票價）、4～12 歲 ¥1,800，9:00～21:00、最晚入場 19:30，京都站步行 7 分鐘。";

const CHECKED_ISO = "2026-11-11";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
// 2026-12-06 (task jtk-20261206-C01): re-read teamlab.art/e/kyoto/ and /faq/kyoto/ — prices unchanged;
// closed days now include 2027-02-09; FAQ "most visits around 2.5 hours" and "on sale around the 1st of
// the month, two months before". Price H2 moved directly under the lead, as on the English page.
const RECHECKED_ISO = "2026-12-06";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/kyoto/";
const OFFICIAL_FAQ_URL = "https://www.teamlab.art/faq/kyoto/";

const TEAMLAB_URL = klookFor(teamlabBiovortexKyotoTicket.url, LOCALE);
const WALKING_TOUR_URL = klookFor(kyotoTeamlabBiovortexWalkingTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "成人（18 歲以上）",
    price: "¥3,800",
    note: "官方公布的金額，並非固定票價。teamLab 說明成人門票採用浮動票價制，會依您選擇的日期與入場時間而不同",
  },
  {
    ticket: "13～17 歲",
    price: "¥2,800",
    note: "持此票種者須於入場時出示身分證件",
  },
  { ticket: "4～12 歲", price: "¥1,800", note: "固定票價，不隨日期變動" },
  { ticket: "3 歲以下", price: "免費", note: "不需購票" },
  {
    ticket: "身心障礙者",
    price: "¥1,900",
    note: "適用於身心障礙證明持有人及一名陪同者，入場時需出示證明",
  },
  {
    ticket: "Flexible Pass",
    price: "¥12,000",
    note: "成人與兒童同價。只需指定日期，營業時間內任何時候都可入場，適合當日行程尚未確定的旅客",
  },
  {
    ticket: "現場購票",
    price: "+¥200",
    note: "在現場購買的門票，teamLab 會在線上票價外加收 ¥200，Entrance Pass 與 Flexible Pass 皆同",
  },
];

const hoursRows = [
  { item: "營業時間", value: "9:00～21:00", note: "teamLab 公布的時間，並註明可能變動" },
  { item: "最晚入場時間", value: "19:30", note: "閉館前一個半小時，安排晚上行程時要以這個時間為準" },
  {
    item: "停留時間",
    value: "不限",
    note: "官方 FAQ 說明入場後停留時間沒有限制",
  },
  {
    item: "再入場",
    value: "不可",
    note: "離開後就不能再進場，請先用餐，並預留一段完整的參觀時間",
  },
  {
    item: "已公布的休館日",
    value: "2026 年 12 月 15 日（週二）、2027 年 1 月 19 日（週二）、2027 年 2 月 9 日（週二）",
    note: "以個別日期公布，並註明可能變動，請確認造訪當天是否開館，不要假設每週固定休館",
  },
  {
    item: "Teahouse in a Sea of Light",
    value: "10:30～20:45",
    note: "最後點餐 20:00；館內喝茶的空間，依 teamLab 公布的時間",
  },
  {
    item: "Sketch Factory（商店）",
    value: "11:00～21:00",
    note: "可將您在 Graffiti Nature 與 Sketch Ocean 作品中畫的圖，製作成徽章、磁鐵、T 恤與托特包",
  },
  {
    item: "一般參觀時間",
    value: "約 2.5 小時",
    note: "teamLab 官方 FAQ：多數遊客的參觀時間約為 2.5 小時。Klook 商品頁建議 1～2 小時，建議依較長的參觀時間安排行程",
  },
];

const bookingRows = [
  {
    q: "門票何時開賣？",
    a: "大約於入場月份往前推兩個月的 1 日開賣，例如 2 月入場的門票約在 12 月 1 日開放。teamLab 官方 FAQ 提醒週末與假日的門票可能售罄，建議日期一確定就購買。",
  },
  {
    q: "需要指定入場時間嗎？",
    a: "需要。一般的 Entrance Pass 要指定日期與入場時間購買，所以顯示的票價會依您選的時段而不同。Flexible Pass 是例外：只需指定日期，營業時間內可隨時入場。",
  },
  {
    q: "可以改日期嗎？",
    a: "在 teamLab 官方售票網站購買的門票可以。在 QR Code 電子門票頁面點選「Modify ticket date」，最多可改 3 次，且須在票面時間 2 小時前完成。其他購票管道依各自的規定，付款前請確認購票頁面上的條件。",
  },
  {
    q: "票價會隨日期變動嗎？",
    a: "成人票價會隨日期變動。teamLab 說明成人門票採用浮動票價制，依日期與時間而不同。¥3,800 是官方公布的金額；13～17 歲、4～12 歲與免費票種都是固定的。",
  },
  {
    q: "現場有賣門票嗎？",
    a: "有，前提是該時段尚未售罄。當天可在官方售票網站或館內的自動售票機購買。現場購買比線上貴 ¥200，而已經售罄的日期在售票機也買不到，所以週末、假日或晚上的時段，建議僅將現場購票作為備用方案。",
  },
  {
    q: "需要帶什麼？",
    a: "QR 門票；若同行者中有 13～17 歲的人，請帶身分證件，此票種會在入場閘門確認。嬰兒車不能帶進館內，須放在行李寄放處。",
  },
];

const venueRows = [
  {
    venue: "teamLab Biovortex 京都",
    where: "南區，京都站步行 7 分鐘",
    what: "四層樓、超過 10,000 平方公尺、50 件以上作品，teamLab 在日本規模最大的美術館",
    when: "9:00～21:00，最晚入場時間 19:30，指定時段入場或 Flexible Pass",
    adult: "¥3,800（變動票價）",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "東京豐洲",
    what: "赤腳參觀，涉水區水深可達成人膝蓋",
    when: "白天與晚上，每 30 分鐘一個入場時段",
    adult: "¥3,800 起",
  },
  {
    venue: "teamLab 無界（Borderless）",
    where: "東京麻布台 Hills",
    what: "沒有固定路線、邊走邊看的迷宮式空間",
    when: "白天與晚上，指定時段入場或 Flexible Pass",
    adult: "¥3,400 起",
  },
  {
    venue: "teamLab 長居植物園",
    where: "大阪長居植物園",
    what: "於仍在營運的植物園內舉辦戶外展出",
    when: "僅夜間開放，18:00 前不開放",
    adult: "¥1,800（變動票價）",
  },
];

const steps = [
  {
    title: "先確認預計參觀的日期是否為已公布的休館日",
    desc: "最容易避免的錯誤，所以放在第一步。teamLab 公布 2026 年 12 月 15 日、2027 年 1 月 19 日與 2 月 9 日休館，並註明休館日可能變動，請透過官方日曆確認預計參觀的日期，不要用每週固定休館的方式推算。",
  },
  {
    title: "比較票價前先選入場時段",
    desc: "成人票依日期與時間採變動票價，所以常見的 ¥3,800 是最低價格。請逐一查看符合您京都行程安排的入場時段，比較日曆上顯示的金額後再決定。",
  },
  {
    title: "在 Entrance Pass 與 ¥12,000 的 Flexible Pass 之間選擇",
    desc: "Entrance Pass 比較便宜，但入場時間固定。Flexible Pass 只指定日期，營業時間內隨時可入場；如果當天要參觀的寺院可能拖長時間，多付的差價就值得。",
  },
  {
    title: "選擇條件符合行程的購票管道",
    desc: "能在 QR 門票上改日期最多 3 次的是 teamLab 官方售票網站。Klook 的購票頁面可用英文結帳，接受外國信用卡；GetYourGuide 也販售同一間美術館的門票，當某個平台的時段售罄時很有用。",
  },
  {
    title: "先確認步行路線，再安排晚上",
    desc: "依 teamLab 公布的時間，美術館距京都站八條東口步行 7 分鐘，距京阪線七條站步行 11 分鐘。最晚入場時間 19:30、21:00 閉館，晚一點的時段結束後可以走回車站，不必搭公車橫越市區，這也是住在京都站周邊的理由。",
  },
  {
    title: "嬰兒車寄放，並確認身分證件規定",
    desc: "官方 FAQ 說明嬰兒車不能帶進館內，須放在行李寄放處。另外 13～17 歲要以 ¥2,800 票價入場，需在入場閘門出示身分證件；門票若是幾週前買的，這一點很容易忘記。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab 京都門票多少錢？",
    a: `依 ${RECHECKED} 確認的 teamLab Biovortex 京都官方票價：18 歲以上成人 ¥3,800，13～17 歲 ¥2,800，4～12 歲 ¥1,800，3 歲以下免費；現場購票加收 ¥200。成人票價需要特別注意：teamLab 說明成人門票採用浮動票價制，會依您選擇的日期與入場時間而不同，¥3,800 是最低價格，不是固定票價。另有成人與兒童同價 ¥12,000 的 Flexible Pass，只需指定日期，營業時間內隨時可入場。13～17 歲需在入場閘門出示身分證件，如果同行者中有這個年齡的人，請攜帶護照。`,
  },
  {
    q: "teamLab Biovortex 京都的營業時間？",
    a: `teamLab 京都營業時間為 9:00～21:00，最晚入場時間 19:30。這是 ${RECHECKED} 確認的 teamLab 官方時間，並註明可能變動。官方 FAQ 說明入場後停留時間不限，多數遊客的參觀時間約為 2.5 小時，想全部看完請在 18:30 左右前入場。已公布的休館日為 2026 年 12 月 15 日、2027 年 1 月 19 日與 2027 年 2 月 9 日。館內的 Teahouse in a Sea of Light 營業 10:30～20:45（最後點餐 20:00），Sketch Factory 商店 11:00～21:00。不能再入場，請把參觀安排成一段連續的時間。`,
  },
  {
    q: "線上購票和現場購票價格一樣嗎？",
    a: `不一樣，線上便宜 ¥200。teamLab 說明在現場購買的門票會在線上票價外加收 ¥200，Entrance Pass 與 ¥12,000 的 Flexible Pass 皆同。想事先確保時段，也只能線上購票：當天的官方售票網站與館內自動售票機，只有在該時段尚未售罄時才有票。${RECHECKED} 於 teamLab 美術館官方頁面確認。`,
  },
  {
    q: "teamLab Biovortex 京都需要提前購票嗎？",
    a: `需要。門票約於入場月份往前推兩個月的 1 日開賣，teamLab 官方 FAQ 提醒週末與假日的門票可能售罄（${RECHECKED} 確認）。一般 Entrance Pass 要指定日期與入場時間購買，提前購票是為了選到想要的時段，而不是為了省錢。teamLab 公布開館後 9 個月參觀人數超過 100 萬人，因此週末或假日的時段最好事先確保。在這裡提早購票也比較不怕行程變動：在 teamLab 官方售票網站購買的門票，可以直接在 QR 門票上更改日期最多 3 次。${CHECKED} 確認。`,
  },
  {
    q: "從京都站怎麼去 teamLab 京都？",
    a: `從京都站八條東口步行約 7 分鐘。八條口在車站南側，也就是新幹線驗票閘門的那一側；這是 ${RECHECKED} 確認的 teamLab 官方時間。搭京阪線的話，從七條站步行約 11 分鐘。teamLab Biovortex 京都位於南區東九條東岩本町 21-5，所以可以安排在抵達當天入住前的下午，或離開當天早上把行李放在車站置物櫃後前往。`,
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "京都景點與 teamLab Biovortex 步行導覽",
    kind: "導覽",
    ctaLabel: "查看京都與 teamLab 徒步導覽 →",
    why: "跟著導遊參觀西本願寺與京都站燈光秀，最後前往 teamLab Biovortex，結束導覽行程。",
  },
  {
    label: "京都站周邊飯店",
    kind: "飯店",
    ctaLabel: "查看京都站周邊飯店 →",
    why: "最晚入場時間 19:30、21:00 閉館；從八條東口步行 7 分鐘就能走回。",
  },
  {
    label: "京都一日遊：伏見稻荷、嵐山與清水寺",
    kind: "一日遊",
    ctaLabel: "查看京都一日遊 →",
    why: "白天的行程：從京都站八條口一側出發的導覽一日遊，和美術館在同一側。",
  },
];
const sameDayCards: KlookSameDayCard[] = teamlabKyotoSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都景點與 teamLab Biovortex 步行導覽",
    ctaLabel: "查看京都徒步導覽 →",
    why: "參觀美術館只佔一天中的幾個小時，這項導覽行程安排於參觀美術館之前：走訪距離不遠的西本願寺與京都站燈光秀，最後在 teamLab 館內結束。",
  },
  {
    label: "京都站周邊飯店",
    ctaLabel: "在 Klook 查看京都站周邊飯店 →",
    why: "最晚入場時間 19:30、21:00 閉館，選擇較晚的入場時段，參觀結束後也可步行返回，不必搭公車；美術館距車站八條東口步行 7 分鐘。",
  },
  {
    label: "京都經典景點巴士一日遊",
    ctaLabel: "查看京都經典一日遊 →",
    why: "白天的行程：清水寺、金閣寺、伏見稻荷與嵐山，由導遊帶領一天走完，可以在晚上的入場時段前回到市中心。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "入場使用指定時段的 QR Code，改日期也要在售票網站上操作；事先準備好行動數據，比依賴車站 Wi-Fi 方便。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = teamlabKyotoTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(kyotoTeamlabBiovortexWalkingTour, LOCALE, {
    title: "京都景點與 teamLab Biovortex 步行導覽",
    desc: "參觀西本願寺與京都站燈光秀、最後在 teamLab Biovortex 館內結束的併團徒步導覽，把美術館排在有導遊帶領的下午行程最後",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "京都經典景點巴士一日遊",
    desc: "清水寺、金閣寺、伏見稻荷與嵐山竹林，由導遊帶領一天走完",
  }),
  withKlookLocale(saganoRomanticTrainTicket, LOCALE, {
    title: "嵯峨野小火車車票",
    desc: "從小火車嵯峨站到小火車龜岡站的單程車票，結帳時選擇車廂與座位號碼",
  }),
  withKlookLocale(kyotoKimonoYumeyakata, LOCALE, {
    title: "京都和服租借：夢館",
    desc: "超過 500 款花色，並清楚列出三種歸還方式：當天 17:30 前回店、隔天 9:00～17:00 歸還（需付費），或郵寄歸還（需付費）",
  }),
];

const STAY_ZH = [
  { area: "京都站", why: "觀光用 100 號與 101 號公車的起點，有地鐵烏丸線，也是從關西機場出發的 HARUKA 的終點站。" },
  { area: "烏丸御池、四條", why: "地鐵烏丸線與東西線唯一交會的地方，不搭公車也能前往市區東西兩側。" },
  { area: "祇園、東山", why: "從京都站可搭 100 號公車，也有東西線三條京阪站與東山站，步行可到清水寺。" },
  { area: "嵐山", why: "市營公車與兩條地鐵都到不了的住宿區域，改由 JR 嵯峨野線與京福嵐電連接，可以在一日遊人潮到來前，步行前往竹林與渡月橋。" },
];
const stayAreas = whereToStayKyotoAreas.map((area, i) => withKlookLocale(area, LOCALE, STAY_ZH[i] ?? {}));

const gygListings = [
  {
    ...gygTeamlabBiovortexKyoto,
    title: "teamLab Biovortex 京都",
    what: "美術館在 GetYourGuide 的商品頁，販售日本最大 teamLab 美術館的指定日期門票",
  },
  {
    ...gygKyotoEntryTickets,
    title: "京都景點門票",
    what: "京都商品中只有門票的部分，這間美術館和京都其他需購票的景點都在這裡",
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "teamLab Biovortex 京都門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTeamlabKyotoTicketsPage({ updated }: { updated: PageUpdated }) {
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
            2026 年 12 月 6 日再次確認的官方票價、營業時間與休館日。這是 teamLab 在日本規模最大的美術館，從京都站步行 7 分鐘即可抵達。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價已確認", "9:00～21:00，最晚入場 19:30", "與 Planets、無界比較"].map((t) => (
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
<strong>teamLab 京都門票</strong>（正式名稱 <strong>teamLab Biovortex 京都</strong>，teamLab Biovortex Kyoto）：18 歲以上成人 <strong>¥3,800</strong>、13～17 歲 <strong>¥2,800</strong>、4～12 歲 <strong>¥1,800</strong>，3 歲以下免費，現場購票加收 <strong>¥200</strong>。成人票價依日期與時段變動，所以 ¥3,800 是最低價格；<strong>¥12,000 的 Flexible Pass</strong> 只需指定日期。營業時間 <strong>9:00～21:00（最晚入場 19:30）</strong>，大多數人參觀<strong>約 2.5 小時</strong>，<strong>從京都站八條東口步行 7 分鐘</strong>，門票約於入場月份往前推兩個月的 1 日開賣。以上為 teamLab 官方資料，最近確認日期 {RECHECKED_ISO}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              購買 teamLab 京都指定時段門票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            這間美術館是 <strong>teamLab Biovortex 京都</strong>，於 <strong>2025 年 10 月 7 日</strong>在南區東九條東岩本町 21-5 開館：teamLab 在日本規模最大的美術館，四層樓、超過 10,000 平方公尺，展出 50 件以上作品，距京都站八條東口<strong>步行 7 分鐘</strong>。入場後不限停留時間，但離場後不得重新入場；已公布的休館日為 2026 年 12 月 15 日、2027 年 1 月 19 日與 2 月 9 日。京都館與東京的兩間是不同的美術館，並非把同一個展覽移到京都。
          </p>
        </section>

        {/* Q1 — price, directly under the lead answer (C01, 2026-12-06) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>teamLab 京都門票多少錢？</h2>
          <p className={styles.bodyText}>
            teamLab 京都門票成人 ¥3,800（依日期與時段變動）、13～17 歲 ¥2,800、4～12 歲 ¥1,800，3 歲以下免費，現場購票加收 ¥200。teamLab 官方票價，{RECHECKED_ISO} 確認。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "票價", `說明（${RECHECKED} 確認）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最近確認日期：{RECHECKED_ISO}</strong>，來源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab Biovortex 京都官方頁面</a>，頁面上說明成人門票採用浮動票價制，依日期與時間而不同。表中金額取自頁面內嵌的門票資料，實際付款金額以結帳頁面為準。其他景點的官方票價請看{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票價格表
            </Link>
            。
          </p>

          <h2 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            線上購票和現場購票價格一樣嗎？
          </h2>
          <p className={styles.bodyText}>
            <strong>不一樣，相差 ¥200。</strong>在現場購買的門票，teamLab 會在線上票價外加收 ¥200，Entrance Pass 與 Flexible Pass 皆同。當天仍可在官方售票網站或館內自動售票機購買，但只限該時段尚未售罄時；因此事先線上購票不僅較便宜，也能確保入場時段。{CHECKED} 確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              線上購買 teamLab 京都門票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="買好 teamLab 京都門票了嗎？出發前先準備好行動數據。" />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人／4～12 歲</p>
                <p className={styles.verdictStatValue}>¥3,800 / ¥1,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>營業時間</p>
                <p className={styles.verdictStatValue}>9:00～21:00，最晚入場 19:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>京都站步行 7 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Flexible Pass</p>
                <p className={styles.verdictStatValue}>¥12,000，只指定日期</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>購票時除了日期，也須選定入場時段。成人票是變動票價，造訪當天日曆上顯示的金額才是實際票價。若您的京都行程尚未完全確定，請在 teamLab 官方網站購買，透過官網購買的門票可更改日期 3 次。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                購買 teamLab 京都門票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="入場時段前後：前往美術館、白天行程與住宿" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>位置</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex 京都在哪裡？</h2>
          <p className={styles.bodyText}>
            地址是<strong>京都市南區東九條東岩本町 21-5</strong>；交通上最重要的是步行只要<strong>7 分鐘</strong>，這是 teamLab 公布從京都站<strong>八條東口</strong>出發的步行時間。八條口在車站南側，和新幹線驗票閘門在同一側。搭京阪線的話，從七條站步行約 11 分鐘。從關西機場搭 HARUKA 到京都站的話，用{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR關西地區鐵路周遊券</Link>
            （1 日 ¥2,700，含 HARUKA）抵達當天寄放行李後就能直接過來。
          </p>
          <p className={styles.bodyText}>
            因此這座美術館很容易安排進京都行程。大多數京都景點都要搭公車或轉乘地鐵才能到，這裡則可以在抵達當天入住前的下午，或離開當天早上把行李放在車站置物櫃後步行前往。也因此，對這個景點來說，<strong>住在京都站周邊</strong>尤其方便：選擇 19:00 的入場時段，參觀結束後也不必趕搭交通工具。其他景點的公車與兩條地鐵路線，請看{" "}
            <Link href="/guides/transport/kyoto-transportation" hrefLang="en" style={linkStyle}>
              京都交通攻略（英文）
            </Link>
            ；依同樣的標準比較住宿區域，請看{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={linkStyle}>
              京都住宿攻略（英文）
            </Link>
            。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            地址與兩個步行時間於 {CHECKED} 確認：車站步行時間取自 teamLab 官方頁面，完整地址取自 Klook 的美術館商品頁。美術館於 2025 年 10 月 7 日開館，teamLab 稱之為其在日本規模最大的美術館：四層樓、超過 10,000 平方公尺，展出 50 件以上作品。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>營業時間</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex 京都的營業時間？</h2>
          <p className={styles.bodyText}>
            teamLab Biovortex 京都營業時間 9:00～21:00，最晚入場時間 19:30，入場後停留時間不限，多數遊客的參觀時間約為 2.5 小時；已公布的休館日為 2026 年 12 月 15 日、2027 年 1 月 19 日與 2 月 9 日。安排晚上行程時，要以最晚入場時間為準，而不是閉館時間。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["項目", "內容", "說明"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最近確認日期：{RECHECKED_ISO}</strong>，來源：
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab Biovortex 京都官方頁面</a>（營業時間、最晚入場時間、再入場、休館日、Sketch Factory，皆註明可能變動）與
            <a href={OFFICIAL_FAQ_URL} target="_blank" rel="noopener">官方 FAQ</a>（停留時間不限；大多數人約 2.5 小時；「營業時間依季節而異」）。1～2 小時是 Klook 商品頁上的建議時間。已公布的 3 個休館日以外尚未發布，請在日曆上確認造訪當天。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>teamLab 京都需要提前購票嗎？</h2>
          <p className={styles.bodyText}>
            需要，原因不只是為了避免門票售罄。入場要指定時段，所以提前購票是為了選到想要的時段，而不是為了省錢。更改行程的成本也比想像中低：在 teamLab 官方網站購買的門票，最多可更改日期 3 次。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["問題", `teamLab 官方說明（${CHECKED} 確認）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            三種購票管道的購票規定各不相同。teamLab 官方售票網站的 QR 門票可以改日期 3 次。Klook 的購票頁面可用英文結帳、接受外國信用卡，並建議參觀 1～2 小時。GetYourGuide 也販售同一間美術館的門票，在某個平台的時段已售罄的日子很有用。這間美術館公布開館後 9 個月參觀人數超過 100 萬人，不建議等到當天才買。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看門票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            <KlookLink href={WALKING_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看有導遊的京都行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>teamLab 京都和 teamLab 東京，哪個比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            多數情況下，依您旅途中住宿的城市選擇即可。這四間是不同的美術館，不是同一個展覽在四個地方展出。京都館的明顯優勢在於規模與交通便利性：四間中最大，也是唯一距新幹線車站步行 7 分鐘以內的一間，看完可以直接走回京都車站搭車；回東京的票價與車程請看<Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen">京都到東京新幹線</Link>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["館別", "地點", "特色", "開放時間", "成人票價"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            京都的資料於 {CHECKED} 確認；其他三間是本站{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Planets 攻略
            </Link>
            、
            <Link href="/zh-tw/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 無界攻略
            </Link>
            與
            <Link href="/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 長居植物園攻略
            </Link>
            中確認的金額，各自標有確認日期。四間的成人票都依日期定價，所以每個金額都是起價，不是固定票價。
          </p>
        </section>

        <KlookTripPrep
          label="當天其他行程"
          heading="參觀 teamLab 前後還可以安排哪些行程？"
          intro="參觀美術館只佔一天中的幾個小時，而且它就在車站旁，無論安排在一天行程的開始或結束都很方便。以下是搭配「距新幹線驗票閘門步行 7 分鐘的指定時段入場」最實用的項目。"
          items={tripPrepItems}
        />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>teamLab 京都怎麼購票？</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 teamLab 京都門票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            京都站附近還有兩個室內景點：<Link href="/guides/attractions/kyoto-aquarium-tickets" hrefLang="en" style={linkStyle}>京都水族館（英文）</Link>，以及梅小路公園內的<Link href="/guides/attractions/kyoto-railway-museum-tickets" hrefLang="en" style={linkStyle}>京都鐵道博物館（英文）</Link>。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="搭配 teamLab 美術館的京都一日遊"
          intro="適合排在指定時段前後的預訂：在美術館內結束的徒步導覽、帶您走完原本要花一整天搭公車才能到的四座寺院的導覽一日遊，以及兩個京都經典體驗。請打開商品頁確認所選日期的可預訂名額與目前價格。"
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="選擇晚間時段，住哪裡最方便"
          intro="最晚入場時間 19:30、21:00 閉館，所以對這間美術館來說，住在京都站周邊是最方便的選擇：走回去只要 7 分鐘。另外三個區域是為其他行程準備的選項。"
          areas={stayAreas}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide 也有販售"
          intro="購買美術館門票時，值得多比較一個購票平台。teamLab 依日期與入場時間販售這間美術館的門票，所以在熱門日期，重點不是哪個平台比較便宜，而是哪個平台還有您要的時段。"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福岡門票 2026：票價、時間與購票（英文）" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets", title: "teamLab 長居植物園門票多少錢？成人 ¥1,800" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "京都必去景點（2026）：哪些須事先預訂、哪些可直接前往（英文）" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿（2026）：依路線與公車比較住宿區域（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租借（2026）：價格、店家與包含項目（英文）" },
            { href: "/guides/transport/kyoto-transportation", title: "京都交通攻略（2026）：各景點路線與車資（英文）" },
            { href: "/zh-tw/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格 2026：官方票價與購票規則" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>除了日期，也要選定入場時段</h2>
            <p className={styles.ctaBannerDesc}>
              成人門票依日期與時間採變動票價，造訪當天日曆上的金額才是實際票價。最晚入場時間 19:30，美術館距京都站步行 7 分鐘，在官方網站購買的門票可以改日期 3 次。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 teamLab 京都門票 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
