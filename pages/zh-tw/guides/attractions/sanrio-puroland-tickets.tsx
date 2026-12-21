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
import KlookDeals from "../../../../components/KlookDeals";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygSanrioPuroland } from "../../../../lib/gyg-links";
import {
  klookEsim,
  naritaLimousineBus,
  sanrioPurolandTicket,
  shibuyaFoodCultureWalkingTour,
  tokyoBaySunsetCruise,
  tokyoSightseeingBusTour,
  tokyoStayAreas,
  tokyoSubwayTicket,
  warnerBrosStudioTourTokyo,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/sanrio-puroland-tickets) section by section as of
// 2026-12-08 (task-jtk-20261207-TR01), the R06 version of 7 Dec 2026: same sections, tables, FAQ
// and Klook CTAs in the same order. Every figure, date and source is the English page's
// (puroland.jp, read 7 Dec 2026); nothing is added. Title term: 三麗鷗彩虹樂園門票 — the name
// Taiwanese media (TVBS), Rakuten Travel Experiences zh-TW and funtime.com.tw use for the park.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/sanrio-puroland-tickets";
const GYG_SLUG = "sanrio-puroland-tickets";
const TITLE = "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票";
const H1 = "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票比較";
const DESC =
  "三麗鷗彩虹樂園門票 2026：現場成人 ¥3,900–¥6,900（依日期），線上購票便宜 ¥100。優先入場 PUROPASS ¥1,500，以及需要玩多久、怎麼去。";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OPEN_TODAY = "9:00–18:00";

const TICKET_URL = klookFor(sanrioPurolandTicket.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SHINJUKU_HOTELS_URL = klookFor(tokyoStayAreas[0].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const officialLink = { color: "var(--text)", fontWeight: 600 } as const;

function LastChecked({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      最近確認：{CHECKED_ISO}。官方來源：
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 ? "、" : ""}
          <a href={s.href} target="_blank" rel="noopener" style={officialLink}>
            {s.label}
          </a>
        </span>
      ))}
      。
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const ticketTypeRows = [
  {
    ticket: "建議：官方 e-Passport（線上購買的一日護照）",
    price: "成人 ¥3,800–¥6,800，兒童與長者 ¥2,700–¥5,700（比現場便宜 ¥100）",
    where: "以 Sanrio+ 帳號在 puroland.jp 購買，已包含入園預約",
  },
  {
    ticket: "現場購買的一日護照（Day Passport）",
    price: "成人 ¥3,900–¥6,900，兒童（3–17 歲）與長者（65 歲以上）¥2,800–¥5,800，3 歲以下免費",
    where: "售票櫃檯，開園前 30 分鐘至閉園前 90 分鐘",
  },
  {
    ticket: "Afternoon Passport（下午護照，14:00 起入園）",
    price: "成人 ¥2,800–¥4,600，兒童與長者 ¥2,500–¥4,300",
    where: "官方 e-Passport 或售票櫃檯",
  },
  {
    ticket: "代理商門票（Klook、KKday、MyRealTrip）",
    price: "代理商針對您入園日期的售價，結帳時顯示",
    where: "puroland.jp 海外旅客頁面列為銷售合作夥伴；門票相關問題請洽代理商",
  },
  {
    ticket: "PUROPASS（優先券）優先入場：不必排隊先入園的票券",
    price: "每人 ¥1,500，或兩人 ¥2,500，成人與兒童同價",
    where: "Lawson Ticket（羅森票務）預售（需加入會員）；不含入園",
  },
  {
    ticket: "遊行 PUROPASS（指定座位）",
    price: "最前排 ¥3,000、S 席 ¥2,000、A 席或站位 ¥1,000",
    where: "Lawson Ticket 預售；數量有限",
  },
  {
    ticket: "園內 PUROPASS（劇場、遊船、角色見面會）",
    price: "以當天園內標示的價格為準",
    where: "入園當天在彩虹樂園內販售",
  },
  {
    ticket: "VIP Tours（VIP 導覽：專屬導覽員、優先通道、遊行座位、餐點）",
    price: "3 人以內 ¥400,000 起，每加 1 人 +¥120,000（最多 10 人）",
    where: "puroland.jp/language/plan-vip/ 的申請表單；每天 1 組，最長 5 小時",
  },
];

const priceRows = [
  {
    ticket: "建議：現場購買的成人一日護照",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    band: "¥3,900–¥6,900；官方 e-Passport 便宜 ¥100",
  },
  { ticket: "一日護照：成人（18–64 歲）", weekday: "¥3,900–¥5,600", weekend: "¥5,600–¥6,600", band: "¥3,900–¥6,900" },
  { ticket: "一日護照：兒童（3–17 歲）或長者（65 歲以上）", weekday: "¥2,800–¥4,500", weekend: "¥4,500–¥5,500", band: "¥2,800–¥5,800" },
  { ticket: "Afternoon Passport（14:00 起入園）：成人", weekday: "¥2,800–¥3,800", weekend: "¥3,800–¥4,400", band: "¥2,800–¥4,600" },
  { ticket: "Afternoon Passport：兒童或長者", weekday: "¥2,500–¥3,500", weekend: "¥3,500–¥4,100", band: "¥2,500–¥4,300" },
  { ticket: "3 歲以下", weekday: "免費", weekend: "免費", band: "免費" },
  { ticket: "PUROPASS 優先入場（免排隊加購券，不含入園）", weekday: "¥1,500", weekend: "¥1,500", band: "兩人 ¥2,500" },
];

const gateRows = [
  {
    way: "建議：線上購買官方 e-Passport",
    weekday: "¥3,800–¥5,500",
    weekend: "¥5,500–¥6,500",
    saving: "比現場價格便宜 ¥100",
    reservation: "已包含；前一天 23:59 前可取消",
  },
  {
    way: "現場售票櫃檯購買當日票",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    saving: "營業日曆上的價格（兒童與長者 ¥2,800–¥5,500）",
    reservation: "需另外預約；當天名額僅在尚有空位時開放",
  },
  {
    way: "現場購票＋官方海外旅客優惠券",
    weekday: "¥3,700–¥5,400",
    weekend: "¥5,400–¥6,400",
    saving: "比現場價格便宜 ¥200；一張優惠券最多 5 人使用；有效至 2027 年 3 月 31 日",
    reservation: "需另外預約；仍須在售票櫃檯排隊",
  },
  {
    way: "Klook 電子憑證（線上旅行社）",
    weekday: "結帳時顯示所選日期的價格",
    weekend: "結帳時顯示所選日期的價格",
    saving: "Klook 自訂價格與優惠；請與同一天的 e-Passport 價格比較",
    reservation: "依憑證說明辦理；Klook 的取消規定會在付款前顯示",
  },
];

const hoursRows = [
  {
    period: "重點整理",
    weekday: "9:00–10:00 開園，17:00 或 18:00 閉園",
    weekend: "1 月底前為 8:30–18:00，2 月起為 10:00–18:00",
  },
  {
    period: "2026 年 12 月 7 日–27 日",
    weekday: "9:00–18:00 或 9:30–17:00（12 月 11 日、25 日為 8:30–18:00）",
    weekend: "8:30–18:00",
  },
  { period: "2026 年 12 月 28 日–2027 年 1 月 5 日", weekday: "每天 8:30–18:00", weekend: "8:30–18:00" },
  {
    period: "2027 年 1 月 8 日–31 日",
    weekday: "9:30–17:00（1 月 18 日（一）、25 日（一）為 8:30–18:00）",
    weekend: "8:30–18:00（含國定假日 1 月 11 日（一））",
  },
  {
    period: "2027 年 2 月–3 月",
    weekday: "10:00–17:00（2 月 16 日，以及 3 月 25 日起每天為 10:00–18:00）",
    weekend: "10:00–18:00（含國定假日 2 月 11 日、2 月 23 日、3 月 22 日）",
  },
  {
    period: "休園日",
    weekday: "12 月 9 日、10 日；1 月 6 日、7 日、13 日、14 日；2 月 10 日、17 日、18 日、24 日、25 日；3 月 10 日、11 日、17 日、18 日",
    weekend: "至 2027 年 3 月 31 日週末無休園日",
  },
  {
    period: "售票櫃檯",
    weekday: "開園前 30 分鐘至閉園前 90 分鐘",
    weekend: "與平日相同",
  },
  {
    period: "所需時間",
    weekday: "兩場遊行與兩齣劇場表演都要看，需要一整天；Afternoon Passport 自 14:00 起入園",
    weekend: "與平日相同；週末營業時間較長，晚間多了表演場次",
  },
  {
    period: "交通",
    weekday: "多摩中心站（京王線、小田急線、多摩單軌列車）步行 5 分鐘",
    weekend: "從新宿搭京王線特急約 30 分鐘",
  },
];

const bookingRows = [
  {
    route: "官方 e-Passport：首選",
    when: "入園日期前在 puroland.jp 購買（需 Sanrio+ 帳號），比當天售票櫃檯價格便宜 ¥100",
    rule: "唯一包含入園預約的護照。須指定日期；最晚可於入園前一天取消",
  },
  {
    route: "Klook 電子憑證＋入園預約",
    when: "出發前，以中文結帳畫面和海外發行的信用卡購買",
    rule: "Klook 自訂的取消規定會在付款前顯示。入園預約的登記方式請見憑證說明",
  },
  {
    route: "Lawson、全家便利商店門票",
    when: "在日本當地的店舖或其日文網站購買",
    rule: "須指定日期且不可取消；入園預約須另外辦理",
  },
  {
    route: "當天售票櫃檯",
    when: "開園前 30 分鐘至閉園前 90 分鐘",
    rule: "仍需入園預約；開園前後會加開當天的預約名額，額滿為止",
  },
  {
    route: "PUROPASS 優先券",
    when: "優先入場與遊行座位為預售（Lawson Ticket，需加入會員）；劇場與遊樂設施的優先券當天在園內販售",
    rule: "數量有限，購買後不可退款",
  },
];

const busyRows = [
  {
    signal: "價格接近區間上限的日期",
    meaning: "彩虹樂園依預估入園人數定價，並在 2026 年 8 月 1 日擴大價格區間以分散人潮",
    action: "出發前就購買護照並完成入園預約",
  },
  {
    signal: "價格接近 ¥3,900（成人一日護照）的日期",
    meaning: "園方預估當天入園人數較少",
    action: "最便宜的日子；若日期可調整，這是最好的選擇",
  },
  {
    signal: "售票櫃檯人多的時段",
    meaning: "官方海外旅客頁面提醒可能需要等候",
    action: "準備好電子票再去，不要到現場排隊購票",
  },
  {
    signal: "休園日",
    meaning: "樂園有不營業的日子，會標示在營業日曆上",
    action: "確定日期前先查看 puroland.jp/schedule/",
  },
];

const accessRows = [
  {
    from: "建議：從新宿搭京王線",
    route: "搭往橋本的京王線特急到京王多摩中心站；出中央驗票閘門後左轉",
    time: "約 30 分鐘，再步行 5 分鐘",
    fare: "IC 卡 ¥356，車票 ¥360",
  },
  {
    from: "從新宿搭小田急線",
    route: "搭小田急線到小田急多摩中心站（從新百合丘約 12 分鐘）；出西口驗票閘門後左轉",
    time: "從車站步行 5 分鐘",
    fare: "本頁不列出，請在小田急新宿站查看票價表",
  },
  {
    from: "立川",
    route: "搭多摩單軌列車到多摩中心站",
    time: "約 23 分鐘，再步行 5 分鐘",
    fare: "—",
  },
  {
    from: "成田或羽田機場",
    route: "搭機場利木津巴士到京王多摩中心站",
    time: "約 90–140 分鐘",
    fare: "從成田出發 ¥1,700（兒童半價）",
  },
];

const dayPlanRows = [
  {
    slot: "建議：約 4 小時",
    plan: "一場遊行（25 分鐘）、KAWAII KABUKI（40 分鐘）與 beyond words（25 分鐘），再加上角色見面會與遊船",
    ticket: "上午用一日護照，或 14:00 起用 Afternoon Passport",
  },
  {
    slot: "上午，開園至 13:00 左右",
    plan: "KAWAII KABUKI 9:45 → 遊行 11:00 → beyond words 12:15；開園時先領取角色見面會的電子號碼牌",
    ticket: "一日護照",
  },
  {
    slot: "下午，14:00 至閉園（約 4 小時）",
    plan: "遊行 15:00 → KAWAII KABUKI 16:00 → beyond words 17:35，18:00 閉園",
    ticket: "Afternoon Passport，成人 ¥2,800 起",
  },
  {
    slot: "一整天（8–9 小時）",
    plan: "兩場遊行（11:00 與 15:00）、兩齣劇場表演、角色見面會、遊船與商店",
    ticket: "一日護照；想固定表演或設施的時間，可加購 PUROPASS",
  },
];

const whoFor = [
  {
    title: "適合一日護照的情況",
    desc: "您想看遊行和表演時。彩虹樂園的重點是遊行與表演，而不是遊樂設施。成人全天票在最便宜的日子為 ¥3,900，最熱門的日子為 ¥6,900，兩者相差的 ¥3,000 完全取決於您選擇的日期。",
  },
  {
    title: "適合 Afternoon Passport 的情況",
    desc: "您要把彩虹樂園排進其他行程之間，或與無法在園內待上一整天的幼兒同行時。自 14:00 起入園，成人 ¥2,800 起，比最便宜的全天票便宜約 ¥1,000。",
  },
  {
    title: "適合改日期的情況",
    desc: "行程只要有一點彈性時。彩虹樂園依預估入園人數定價，並在 2026 年 8 月 1 日增加價格級距以分散人潮，因此改到較便宜的日期，是這張門票最能省錢的方法。",
  },
];

const steps = [
  {
    title: "查看入園當天的價格",
    desc: `彩虹樂園不是單一定價，而是以營業日曆公布每天的價格：成人一日護照為 ¥3,900–¥6,900，熱門期間有些較低的價格根本不會出現。請先打開營業日曆，再進入購票頁面。${CHECKED}確認。`,
  },
  {
    title: "購買護照：官方 e-Passport 或 Klook",
    desc: "園方推薦比售票櫃檯便宜的自家 e-Passport，也是唯一內含入園預約的護照；需要 Sanrio+ 帳號，最晚可於入園前一天取消。Klook 販售相同的入園門票，提供中文結帳畫面與電子票，日本網站無法使用海外發行的信用卡付款時很有幫助。",
  },
  {
    title: "若不是官方 e-Passport，請登記入園預約",
    desc: `這是最多人忽略的步驟。官方購票說明指出，沒有入園預約的旅客會被拒絕入園，護照也不會退款；只有入園預約同樣無法入園。${CHECKED}確認。`,
  },
  {
    title: "只有在意表演、遊樂設施或遊行座位時，才加購 PUROPASS",
    desc: "優先入場 ¥1,500，遊行座位 ¥1,000–¥3,000。數量有限且不可退款，請在日期確定後再購買。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年三麗鷗彩虹樂園門票多少錢？",
    a: `現場購買的一日護照依日期而定，18–64 歲成人 ¥3,900–¥6,900，3–17 歲兒童與 65 歲以上長者 ¥2,800–¥5,800；2026 年 12 月 7 日至 2027 年 2 月 28 日，成人平日 ¥3,900–¥5,600，週末與國定假日 ¥5,600–¥6,600。14:00 起入園的 Afternoon Passport 成人 ¥2,800–¥4,600。3 歲以下免費。${CHECKED}於 puroland.jp 確認。`,
  },
  {
    q: "三麗鷗彩虹樂園門票要線上買還是現場買？",
    a: `建議線上購買：官方 e-Passport 比現場價格便宜 ¥100，而且是唯一包含入園預約的門票，沒有預約就無法入園。海外旅客也可以在售票櫃檯出示官方優惠券折抵 ¥200（最多 5 人，有效至 2027 年 3 月 31 日），但仍須排隊，入園預約也要另外辦理。${CHECKED}於 puroland.jp 確認。`,
  },
  {
    q: "三麗鷗彩虹樂園的優先入場券值得買嗎？",
    a: `週末與國定假日通常值得。官方的優先入場券是 PUROPASS 優先入場，每人 ¥1,500 或兩人 ¥2,500，透過 Lawson Ticket 預售；劇場、遊樂設施與角色見面會的優先券則是當天在園內販售。PUROPASS 不含入園，因此仍需護照與入園預約，而且不可退款。${CHECKED}於 puroland.jp 確認。`,
  },
  {
    q: "三麗鷗彩虹樂園需要玩多久？",
    a: `約 4 小時可看一場遊行與兩齣劇場表演：2026 年 12 月 7 日與 12 日，KAWAII KABUKI 9:45 開演、遊行 11:00、beyond words 12:15；14:00 之後同樣的組合為遊行 15:00、KAWAII KABUKI 16:00、beyond words 17:35。想看兩場遊行，請待一整天。${CHECKED}於 puroland.jp 節目表確認。`,
  },
  {
    q: "三麗鷗彩虹樂園門票需要提前購買嗎？",
    a: `實際上需要：入園除了護照，還需要入園當天的入園預約，沒有預約會被拒絕入園。售票櫃檯在開園前 30 分鐘至閉園前 90 分鐘仍販售當日票，但當天的入園預約只在尚有名額時開放。${CHECKED}於 puroland.jp 確認。`,
  },
];

const answerCards: KlookSameDayCard[] = [
  {
    kind: "飯店",
    label: "新宿周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    url: SHINJUKU_HOTELS_URL,
    why: "往京王多摩中心站的京王線特急從新宿發車，約 30 分鐘，住在新宿，從飯店附近的車站搭車就很方便，趕上 8:30 或 9:30 開園。",
  },
  {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: ESIM_URL,
    why: "在彩虹樂園，表演時間、角色見面會的電子號碼牌與當天的入園預約名額都要用手機查看，所以園內也需要行動數據，不能只靠飯店 Wi-Fi。",
  },
];

const compareCards: KlookSameDayCard[] = [
  answerCards[0],
  {
    kind: "地鐵周遊券",
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    url: klookFor(tokyoSubwayTicket.url, LOCALE),
    why: "去彩虹樂園的那天用不到（往多摩中心的京王線與小田急線不在適用範圍內），但前後幾天在東京市區時，可在 24、48 或 72 小時內搭乘東京 Metro 與都營地鐵。",
  },
  answerCards[1],
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "新宿周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    url: SHINJUKU_HOTELS_URL,
    why: "京王線與小田急線都從新宿發車、通往多摩中心，住在新宿就能從住處附近的車站搭車前往彩虹樂園。",
  },
  {
    label: "澀谷美食與文化半日徒步導覽",
    ctaLabel: "查看美食徒步導覽 →",
    url: klookFor(shibuyaFoodCultureWalkingTour.url, LOCALE),
    why: "依商品頁面的估計，一日護照約需 3–5 小時，剩下的半天可以安排東京市區有導覽員帶領的半日行程。",
  },
  {
    label: "東京灣夕陽遊船",
    ctaLabel: "查看東京灣夕陽遊船 →",
    url: klookFor(tokyoBaySunsetCruise.url, LOCALE),
    why: "經過彩虹大橋與東京鐵塔、配合點燈時刻出航的傍晚遊船，適合上午在彩虹樂園度過的那天晚上。",
  },
  {
    label: "成田機場利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "行李放進巴士行李艙、直達東京市區各站點的機場巴士，適合去樂園前的抵達當天；訂票前請確認站點清單中有沒有您的飯店。",
  },
];

const tourPicks = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "東京觀光巴士一日遊",
    desc: "遊覽皇居庭園、淺草與東京晴空塔，附多語言語音導覽",
  }),
  withKlookLocale(warnerBrosStudioTourTokyo, LOCALE, {
    title: "東京哈利波特影城：華納兄弟影城之旅",
    desc: "位於豐島園的影城導覽，須指定日期與入場時段，可用海外發行的信用卡購票",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "三麗鷗彩虹樂園門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwSanrioPurolandTicketsPage({ updated }: { updated: PageUpdated }) {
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
            三麗鷗彩虹樂園（Sanrio Puroland）各種門票的 2026 年官方價格、優先入場券 PUROPASS 能做什麼、要線上買還是現場買，以及建議安排多少遊玩時間。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方價格", "室內樂園"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026 年三麗鷗彩虹樂園門票，成人一日護照 ¥3,900–¥6,900，兒童（3–17 歲）與長者（65 歲以上）¥2,800–¥5,800，依官方營業日曆上的入園日期而定。線上購買的官方 e-Passport 比現場價格便宜 ¥100，並包含每位旅客都需要的入園預約；當天在現場購買的門票則仍需入園預約，但預約名額可能已滿。免排隊的優先入場券是在護照之外加購的 PUROPASS 優先入場，每人 ¥1,500；約 4 小時可看一場遊行與兩齣劇場表演。12 月 7 日（一）營業時間為 {OPEN_TODAY}。以上為官方資訊，{CHECKED}確認。
          </p>
        </section>

        <Disclosure />

        {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
        <KlookDeals ids={["code-yearendjpatt5"]} locale="zh-tw" />
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            在 Klook 查看入園當天的三麗鷗彩虹樂園門票 →
          </KlookLink>
          <GygCompareButton slug={GYG_SLUG} listing={gygSanrioPuroland} />
        </div>

        <KlookSameDayCards heading="要去彩虹樂園的話，同一趟旅程的住宿與行動數據也一起準備" cards={answerCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>現場購買一日護照（成人）</p>
                <p className={styles.verdictStatValue}>¥3,900–¥6,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>線上官方 e-Passport</p>
                <p className={styles.verdictStatValue}>比現場便宜 ¥100</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>另外需要</p>
                <p className={styles.verdictStatValue}>入園預約</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>從新宿出發</p>
                <p className={styles.verdictStatValue}>約 30 分鐘（京王線）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>價格由日期決定，而不是由販售管道決定。請先查看彩虹樂園的營業日曆，若行程允許，可改在票價較低的日期入園，每位成人最多可省 ¥3,000。出發前先買好入園護照；若不是已含入園預約的官方 e-Passport，請另外預約當天入園，沒有預約會被拒絕入園。{CHECKED}於 puroland.jp 確認。
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看三麗鷗彩虹樂園門票 →
            </KlookLink>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            現場購買的成人一日護照為 ¥3,900–¥6,900，兒童與長者一日護照為 ¥2,800–¥5,800，依入園日期而定；從優先入場券 PUROPASS 到 VIP 導覽，其他商品都是在護照之外加購。
          </p>
          <Table
            head={["票種", "官方價格區間", "購買管道"]}
            rows={ticketTypeRows.map((r) => [r.ticket, r.price, r.where])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 價格日曆", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 官方 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp 海外旅客頁面（銷售合作夥伴）", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看入園當天的三麗鷗彩虹樂園門票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ margin: "1.5rem 0 1rem" }}>
            以下依星期整理營業日曆上 2026 年 12 月 7 日至 2027 年 2 月 28 日的當天售票櫃檯價格，12 月 28 日至 1 月 5 日以週末計算。2027 年 3 月的價格尚未公布在營業日曆上。
          </p>
          <Table
            head={["票種（現場價格）", "平日", "週末與國定假日", "2026 年 8 月 1 日起的完整價格區間"]}
            rows={priceRows.map((r) => [r.ticket, r.weekday, r.weekend, r.band])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 價格日曆", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 護照價格（2026 年 8 月 1 日調整）", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 護照一覽", href: "https://www.puroland.jp/passport/list/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            年票（年間護照） 18 歲以上為 ¥23,000（數位）或 ¥25,000（卡片），兒童為 ¥12,000 或 ¥14,000，部分日期不適用。20 人以上的團體適用團體價格。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>線上與現場</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園門票要線上買還是現場買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            線上購買便宜 ¥100：官方 e-Passport 比同一天的現場價格便宜 ¥100，而且是唯一包含入園預約的門票。現場價格折扣最多的是官方海外旅客優惠券，可折 ¥200，但仍須在售票櫃檯排隊，入園預約也要自己辦理。
          </p>
          <Table
            head={["購買方式", "成人平日", "成人週末與國定假日", "與現場價格比較", "入園預約"]}
            rows={gateRows.map((r) => [r.way, r.weekday, r.weekend, r.saving, r.reservation])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 價格日曆（當天售票櫃檯價格）", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 官方 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp 海外旅客優惠券", href: "https://www.puroland.jp/language/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            以上為 2026 年 12 月 7 日至 2027 年 2 月 28 日成人一日護照的價格區間。e-Passport 需要 Sanrio+ 帳號；優惠券限在售票櫃檯購買一次一日護照或下午護照時使用，不可與其他優惠券併用。若日文結帳畫面無法使用海外發行的信用卡付款，可改用 Klook 購買電子票券。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              比較入園當天的 Klook 價格 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="與彩虹樂園護照同一趟旅程一起預訂" cards={compareCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>營業時間</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園的營業時間是幾點？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            三麗鷗彩虹樂園依日期在 8:30–10:00 之間開園，17:00 或 18:00 閉園：截至 2027 年 1 月底，週末與國定假日為 8:30–18:00，2 月起改為 10:00 開園。部分週三與週四休園，購票前請先確認日期。
          </p>
          <Table head={["期間", "平日", "週末與國定假日"]} rows={hoursRows.map((r) => [r.period, r.weekday, r.weekend])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 節目表與營業日曆", href: "https://www.puroland.jp/schedule/" },
              { label: "puroland.jp 購票說明", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 交通資訊", href: "https://www.puroland.jp/access/" },
            ]}
          />
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園門票需要提前購買嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            入園預約需要提前辦理：沒有入園當天的入園預約，即使持有護照也會被拒絕入園。售票櫃檯當天仍販售護照，但當天的入園預約只在尚有名額時開放，請在出發前購票；官方 e-Passport 一次購買就能兩者都完成。
          </p>
          <Table
            head={["購票方式", "時機", "取消與入園規定"]}
            rows={bookingRows.map((r) => [r.route, r.when, r.rule])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 購票說明", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 護照一覽", href: "https://www.puroland.jp/passport/list/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>怎麼選：</strong>日文結帳畫面可以使用您的信用卡，就選官方 e-Passport；無法付款，或想在付款前用中文確認取消規定，就選 Klook 電子憑證。無論哪一種，能不能入園都取決於入園預約。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看三麗鷗彩虹樂園可購買日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>優先入場</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園的優先入場券值得買嗎？</h2>
          <p className={styles.bodyText}>
            週末或國定假日通常值得。彩虹樂園官方的優先入場商品是 PUROPASS：優先入場每人 ¥1,500（兩人 ¥2,500），可比一般旅客先進入館內；劇場與遊樂設施的優先券則是當天在園內販售。營業日曆依預估入園人數為每天定價，所以價格在 ¥5,600 以上的日子，先入園的效果最明顯；接近 ¥3,900 的平日，效果就小得多。
          </p>
          <p className={styles.bodyText}>
            付款前有三件事要知道。PUROPASS 不含入園，所以仍需護照與入園預約。預售的優先券透過需要會員帳號的 Lawson Ticket 限量販售，超過指定時間即失效，且不可退款。遊行座位是另一種 PUROPASS，¥1,000（A 席或站位）至 ¥3,000（最前排）。現在代理商也在販售「免排隊」的彩虹樂園門票：付款前請確認商品是否包含 PUROPASS 優先入場還是只有護照，以及是否包含入園預約。最高等級是官方海外旅客頁面標示為新推出的 VIP Tours（VIP 導覽）：日語或英語專屬導覽員陪同最長 5 小時，含優先通道、遊行指定座位與自助餐，3 人以內 ¥400,000 起，每天限 1 組，須事先申請。{CHECKED}於 puroland.jp 確認。
          </p>
          <LastChecked
            sources={[
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票步驟</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園門票怎麼買？</h2>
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
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>人潮</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園什麼時候人最多？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            查看票價日曆最準確：彩虹樂園依預估入園人數為每天定價，所以價格接近區間上限的日子，就是園方預估人最多的日子。
          </p>
          <Table head={["跡象", "代表什麼", "怎麼做"]} rows={busyRows.map((r) => [r.signal, r.meaning, r.action])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 價格調整公告", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 海外旅客頁面", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp 節目表", href: "https://www.puroland.jp/schedule/" },
            ]}
          />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>護照怎麼選</span>
          <h2 className={styles.sectionTitle}>一日護照、下午護照，還是改日期？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <BookingEsimCard lead="買好彩虹樂園門票了嗎？出發前也準備好行動數據。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>從新宿怎麼去三麗鷗彩虹樂園？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從新宿搭往橋本的京王線特急到京王多摩中心站，約 30 分鐘，IC 卡 ¥356，再步行約 5 分鐘到樂園。小田急線與多摩單軌列車也停靠多摩中心站。
          </p>
          <Table
            head={["出發地", "路線", "所需時間", "票價（成人）"]}
            rows={accessRows.map((r) => [r.from, r.route, r.time, r.fare])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 交通資訊", href: "https://www.puroland.jp/access/" },
              { label: "puroland.jp 海外旅客頁面", href: "https://www.puroland.jp/language/" },
              { label: "keio.co.jp 新宿站票價表", href: "https://www.keio.co.jp/global/routes/stations/shinjuku/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            兩家鐵路公司也都販售護照套票：京王 Amusement Passport 只在京王線與井之頭線車站當天販售，一日護照加上京王線與井之頭線一日乘車券，在樂園售票櫃檯兌換；小田急則販售含小田急線來回車票的 EMot e-passport。兩者都仍需入園預約。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            這些路線都不屬於東京 Metro 或都營地鐵，所以
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={officialLink}>
              東京地鐵券
            </Link>
            不能用在這段路程。京王線或小田急線的車資請用 IC 卡支付；該用哪張卡，請見
            <Link href="/zh-tw/guides/transport/tokyo-transportation" style={officialLink}>
              東京交通指南
            </Link>
            。
          </p>
        </section>

        <KlookTripPrep
          label="同趟旅程一起預訂"
          heading="去彩虹樂園的那天，還值得預訂什麼？"
          intro="彩虹樂園可安排為多摩中心的半日室內行程，接下來可安排住宿及剩餘半天的行程。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>所需時間</span>
          <h2 className={styles.sectionTitle}>三麗鷗彩虹樂園需要玩多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            約 4 小時可看一場遊行與兩齣劇場表演（KAWAII KABUKI 與 beyond words）；兩場遊行都想看，請待一整天。以下時間為 2026 年 12 月 7 日（一，營業 9:00–18:00）與 12 月 12 日（六，8:30–18:00）的官方節目表，兩天的表演時間相同。表演時間依日期而異，請查看入園當天的節目表。
          </p>
          <Table
            head={["停留時間", "可安排的內容（2026 年 12 月 7 日、12 日節目表）", "門票"]}
            rows={dayPlanRows.map((r) => [r.slot, r.plan, r.ticket])}
          />
          <LastChecked sources={[{ label: "puroland.jp 節目表", href: "https://www.puroland.jp/schedule/" }]} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>大人</span>
          <h2 className={styles.sectionTitle}>大人去三麗鷗彩虹樂園值得嗎？</h2>
          <p className={styles.bodyText}>
            如果您喜歡 Hello Kitty（凱蒂貓）等三麗鷗角色，就值得：一整天以劇場表演、遊行與角色見面會為主，而不是刺激的遊樂設施，而且全部在室內。18–64 歲的成人要付 ¥3,900–¥6,900 的一日護照全額，想節省費用，請選平日或 Afternoon Passport。
          </p>
          <p className={styles.bodyText}>
            室內設施也讓它成為雨天改行程時的首選。如果旅程只安排一天東京的樂園，
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo" style={officialLink}>
              東京自由行景點
            </Link>
            比較了迪士尼與其他需要預約的景點，
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={officialLink}>
              東京親子行程（英文）
            </Link>
            則為彩虹樂園安排了完整的一天。
          </p>
        </section>

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="彩虹樂園那天的另外半天"
          intro="依商品頁面的估計，彩虹樂園約需 3–5 小時，當天仍有時間安排其他行程，而且這兩項都能用購買護照的同一個 Klook 帳號預訂。如果這趟旅程以角色樂園而非寺廟為主，練馬的哈利波特影城是東京另一個類似的主題樂園選擇。"
          tours={tourPicks}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            東京西側的另一座樂園：
            <Link href="/guides/attractions/yomiuriland-tickets" hrefLang="en" style={linkStyle}>
              讀賣樂園門票（英文）
            </Link>
            ，整理了一日通行券（One-Day Pass）與傍晚的 After Pass。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            三麗鷗的第二座樂園，位於大分的
            <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>
              三麗鷗和諧樂園（英文）
            </Link>
            ，一日護照為 ¥3,600 或 ¥4,200。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            嚕嚕米迷可以去埼玉縣飯能市的
            <Link href="/guides/attractions/moominvalley-park-tickets" hrefLang="en" style={linkStyle}>
              嚕嚕米主題公園（英文）
            </Link>
            ，預售一日通行券 ¥3,900。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            哆啦A夢迷可以去
            <Link href="/guides/attractions/fujiko-f-fujio-museum-tickets" hrefLang="en" style={linkStyle}>
              藤子F不二雄博物館（哆啦A夢博物館）（英文）
            </Link>
            ，成人 ¥1,000，須提前購買指定入場時段的門票。
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "東京親子行程：5 天每日安排（2026）（英文）" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "吉卜力公園門票（2026）：價格、開賣時間與海外購票方式（英文）" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "日本樂高樂園門票（2026）：價格、營業時間與值不值得（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選" },
            { href: "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "東京哈利波特影城門票 2026：價格、套票與購票方式" },
            { href: "/zh-tw/guides/attractions/fuji-q-highland-tickets", title: "富士急樂園門票 2026：一日券價格、免費入園與優先券" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "東京鐵塔門票（2026）：價格、主展望台與頂層展望台（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>出發前先買好入園護照</h2>
            <p className={styles.ctaBannerDesc}>
              Klook 以中文結帳畫面與電子票販售三麗鷗彩虹樂園門票，日本景點網站無法使用您的信用卡付款時很實用。別忘了登記同一天的入園預約。
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              查看三麗鷗彩虹樂園門票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
