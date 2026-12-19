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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import {
  jrHarukaUrl,
  kaiyukanLegolandCombo,
  kaiyukanNifrelCombo,
  kaiyukanSameDayCards,
  kaiyukanSameDayPrep,
  osakaAmazingPassKaiyukanCombo,
  osakaAquariumKaiyukanTicket,
  osakaMetroDayPass,
  osakaPrivateWalkingTour,
  osakaSightsHighRatePrep,
  osakaSkyVistaHalfDayBusTour,
  santaMariaDayCruise,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-aquarium-kaiyukan-tickets) section by
// section as of 2026-11-28 (task-jtk-20261128-TR01): same sections, tables, FAQ and Klook CTAs in
// the same places. Every figure, date and source is the English page's; nothing is added. Title
// term: 海遊館門票 — the aquarium's own name in Traditional characters, with 門票 as Taiwan and
// Hong Kong results write it (大阪海遊館 門票 in walkerplus / funtime / uptogo results). The pass
// is 大阪周遊卡, as on the other Traditional Osaka pages.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets";
// C01 (30 Nov 2026): official name and price band lead, as on the English page.
// C01 (7 Dec 2026): "海遊館門票" + the official adult and child prices lead, as on the English page.
const TITLE = "海遊館門票：成人 ¥2,700–3,500、兒童 ¥1,400 起";
const H1 = TITLE;
const DESC =
  "大阪海遊館門票：網路預約成人 ¥2,700–¥3,200，旺日 ¥3,500 僅限現場售票；兒童 ¥1,400–¥1,800。售票櫃檯販售當日票。";
/** 7 Dec 2026 (C01): price and hours calendars Dec 2026–Feb 2027, as on the English page. */
const RECHECKED_ISO = "2026-12-07";

const CHECKED_ISO = "2026-11-19";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
/** The 15-minute entry unit and the 10:00 / 20:00 hours pattern: last read on this date. */
const SET_CHECKED = dateLabel("2026-10-22", LOCALE);
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);

const OFFICIAL = {
  bands: "https://www.kaiyukan.com/info/group/",
  ticket: "https://www.kaiyukan.com/info/ticket/",
  calendar: "https://www.kaiyukan.com/info/ticket/kaiyukan/",
  hours: "https://www.kaiyukan.com/info/hours/",
  night: "https://www.kaiyukan.com/program/night/",
  harbor: "https://www.kaiyukan.com/thv/general/",
  captainLine: "https://www.kaiyukan.com/thv/captline/",
  santaMaria: "https://suijo-bus.osaka/intro/santamaria/",
  amazingPass: "https://osaka-amazing-pass.com/en/service_free.html",
};

const TICKET_URL = klookFor(osakaAquariumKaiyukanTicket.url, LOCALE);
const PASS_COMBO_URL = klookFor(osakaAmazingPassKaiyukanCombo.url, LOCALE);
const LEGO_COMBO_URL = klookFor(kaiyukanLegolandCombo.url, LOCALE);
const NIFREL_COMBO_URL = klookFor(kaiyukanNifrelCombo.url, LOCALE);
const SANTA_MARIA_URL = klookFor(santaMariaDayCruise.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const METRO_PASS_URL = klookFor(osakaMetroDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "結論：入館電子票（指定日期與時段）",
    who: "成人 ¥2,700–¥3,200／兒童 ¥1,400–¥1,650",
    price: "¥2,700–¥3,200",
    what: "票價依日期而定，電子票約 30 天前開賣。票價 ¥3,200 的日子只能預約 15:00 以後入場",
  },
  {
    ticket: "旺日：只能現場購票",
    who: "成人／兒童／幼兒",
    price: "¥3,500／¥1,800／¥900",
    what: "¥3,500 的日子不接受預約，只能當天在售票櫃檯購買（日曆上為 2026 年 12 月 29–31 日與 2027 年 2 月 23 日）",
  },
  {
    ticket: "入館門票",
    who: "兒童：國小與國中學生",
    price: "¥1,400–¥1,800",
    what: "成人 ¥2,700–¥2,800 的日子 ¥1,400，¥2,900 的日子 ¥1,500，¥3,200 的日子 ¥1,650，¥3,500 的日子 ¥1,800",
  },
  {
    ticket: "入館門票",
    who: "幼兒：3 歲以上",
    price: "¥700–¥900",
    what: "多數日子 ¥700，¥3,200 的日子 ¥800，¥3,500 的日子 ¥900",
  },
  {
    ticket: "入館門票",
    who: "2 歲以下",
    price: "免費",
    what: "不需要門票",
  },
  {
    ticket: "身心障礙者優惠門票",
    who: "持身心障礙手冊者與 1 名陪同者",
    price: "上述票價的一半",
    what: "手冊、Mirairo ID 應用程式或 My Number Portal 都可作為證明，不接受截圖作為證明",
  },
  {
    ticket: "海遊館 + 聖瑪麗亞號日間遊船套票",
    who: "成人／國中生／國小生",
    price: "¥4,200／¥2,900／¥2,150 起",
    what: "若以最低入館票價計算，分開購票的總價則為 ¥4,700／¥3,400／¥2,400；遊船營運公司註明旺季套票價格可能調整",
  },
];

/** Dec 2026 – Feb 2027, as on the English page (read RECHECKED_ISO). Row 1 is the answer. */
const winterRows = [
  { dates: "最便宜：12 月 15–18 日、1 月 12 日、1 月 15–29 日的平日（13–14 日除外）", adult: "¥2,700", child: "¥1,400", hours: "10:00–20:00，最晚入場 19:00", booking: "約 30 天前起購買電子票，或當天在售票櫃檯購買" },
  { dates: "其他多數 12 月、1 月、2 月日期", adult: "¥2,800", child: "¥1,400", hours: "依日期 9:30–10:30 開館，20:00 閉館", booking: "電子票或售票櫃檯" },
  { dates: "12 月 25 日、1 月 3 日、1 月 9 日、2 月 12 日、2 月 22 日", adult: "¥2,900", child: "¥1,500", hours: "8:30–9:30 開館，20:00 閉館", booking: "電子票或售票櫃檯" },
  { dates: "12 月 26–28 日、1 月 1–2 日、1 月 10–11 日、2 月 11 日、2 月 13–14 日、2 月 20–21 日", adult: "¥3,200", child: "¥1,650", hours: "8:30–9:00 開館，20:00 閉館", booking: "電子票僅限 15:00 以後入場，之前的時段請在售票櫃檯購買" },
  { dates: "2026 年 12 月 29–31 日、2027 年 2 月 23 日", adult: "¥3,500", child: "¥1,800", hours: "12 月 29–31 日 8:30–20:30（最晚入場 19:30）；2 月 23 日 9:00–20:00", booking: "不接受預約——只能當天在售票櫃檯購買" },
  { dates: "2027 年 1 月 13–14 日", adult: "休館", child: "休館", hours: "休館", booking: "—" },
];

const timingRows = [
  {
    when: "最佳選擇",
    official: "入館費為依需求逐日訂定的浮動票價",
    means: "在票價日曆上挑票價較低的日子，最好是學校假期以外的平日，入場時段選下午三點左右以後",
  },
  {
    when: "最擁擠（票價最高）的日子",
    official: "成人 ¥3,200 的日子只能預約 15:00 以後入場；成人 ¥3,500 的日子不接受預約",
    means: "日曆上的票價高，就代表人多。這些日子請安排下午參觀",
  },
  {
    when: "未事先購票，直接到現場",
    official: "售票櫃檯只賣當日票，售票時間為開館至最晚入場時間；不一定能買到想要的時段，也可能需要等候",
    means: "改買約 30 天前開賣的指定日期與時段電子票",
  },
  {
    when: "17:00 起",
    official: "夜間節目 17:00–20:00，最晚入場時間 19:00；時間依季節調整",
    means: "同一張門票，館內燈光與音樂切換為夜間模式，這是多數遊客較少選擇的晚間參觀時段",
  },
  {
    when: "逛一圈",
    official: "單向參觀路線逛一圈約 90–120 分鐘；自 2026 年 6 月 15 日起，離館後不得再次入場",
    means: "預留兩小時參觀海遊館，並將用餐時間安排在入館前或離館後",
  },
];

const nearbyRows = [
  {
    what: "最容易搭配：聖瑪麗亞號日間遊船",
    time: "約 45 分鐘；日間船班 11:00–16:00，每小時整點出航",
    price: "成人 ¥2,000、國小生 ¥1,000（每位成人可免費帶 1 名學齡前兒童）",
    pass: "可用",
    note: "在水族館旁的海遊館西碼頭上船。12 月 31 日與 1 月 12 日至 2 月 5 日停航；航行安排視天候與海況而定",
  },
  {
    what: "天保山大摩天輪（112.5 公尺）",
    time: "就在隔壁；平日 10:00–21:00，週末及國定假日 10:00–22:00",
    price: "¥1,000（大阪周遊卡官網所列的一般票價）",
    pass: "可用",
    note: "營運公司不同，因此沒有海遊館 + 摩天輪套票。遊船營運公司另售摩天輪 + 聖瑪麗亞號套票",
  },
  {
    what: "前往日本環球影城的 Captain Line 渡輪",
    time: "船程約 10 分鐘；9:30–20:00，時刻表每月不同",
    price: "來回 ¥1,700（大阪周遊卡官網所列的一般票價）",
    pass: "可用",
    note: "環球城碼頭（Universal City Port）距 JR 夢咲線環球城站步行約 5 分鐘。海遊館有販售 Captain Line 套票",
  },
  {
    what: "大阪樂高探索中心",
    time: "位於同一設施內；平日 10:00–18:00（最後入場 16:00），週末 10:00–19:00（最後入場 17:00）",
    price: "請見營運公司網站",
    pass: "僅限指定日期，需事先預約",
    note: "成人與兒童皆不可單獨入場。海遊館有販售樂高樂園套票",
  },
];

const factRows = [
  {
    item: "購票與入場方式",
    value: "指定日期與時段入館，票價逐日浮動；電子票原則上於 30 天前開賣",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "售票櫃檯",
    value: "只賣當日票，售票時間為開館至最晚入場時間；想要的入場時段可能已售罄",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "人潮最多日期的預約規定",
    value: "成人 ¥3,200 的日子只能預約 15:00 以後入場；成人 ¥3,500 的日子不接受預約",
    source: "kaiyukan.com/info/group/",
  },
  {
    item: "夜間節目",
    value: "17:00–20:00，最晚入場時間 19:00；時間依季節調整",
    source: "kaiyukan.com/program/night/",
  },
  {
    item: "離館後再次入場",
    value: "2026 年 6 月 15 日起停止，一張門票只能入館一次",
    source: "kaiyukan.com/about/news/20564.html",
  },
  {
    item: "未滿 3 歲",
    value: "2 歲以下免費",
    source: "kaiyukan.com/info/ticket/kaiyukan/",
  },
  {
    item: "嬰兒",
    value: "設有育嬰室（尿布更換台、沖泡奶粉用熱水機）與哺乳室",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "置物櫃與輪椅",
    value: "入口附近、海遊館大廳與紀念品商店旁設有置物櫃；輪椅可在服務台借用",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "交通",
    value: "大阪港站（中央線）1 號出口步行約 5 分鐘；約有 1,000 個停車位",
    source: "kaiyukan.com/info/access/",
  },
];

const whoFor = [
  {
    title: "以下情況請買指定日期與時段的電子票",
    desc: `您在週末或假期前往，或是只要能事先安排行程，都建議購買。官方電子票會固定日期與入場時段，約在參觀日 30 天前開賣；官方也提醒，在售票櫃檯買當日票不一定能進到想要的時段。${CHECKED} 查核。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M3 9h18M8 2v4M16 2v4" />
        <circle cx="12" cy="15" r="2.5" />
      </svg>
    ),
  },
  {
    title: "以下情況適合安排較晚的入場時段",
    desc: `您想避開人潮、也想買到較便宜的票。17:00 起進入夜間節目，燈光與音樂會改變；20:00 閉館的日子最晚入場時間為 19:00。成人票價最高 ¥3,200 的日子只接受 15:00 以後的預約，所以人潮最多的日期，預約入場時段原本就安排在下午。${CHECKED} 查核。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
  {
    title: "以下情況請買套票",
    desc: "您這一天要逛的是整個天保山港灣區，而不只是水族館。海遊館的官方套票可搭配聖瑪麗亞號港灣遊船、前往環球城的 Captain Line 渡輪，或隔壁的樂高樂園。也請留意未包含在海遊館官方套票內的景點：天保山大摩天輪由其他公司營運，所以沒有官方的水族館 + 摩天輪門票。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15h18l-2 5H5z" />
        <path d="M12 3v9M12 3l6 3-6 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "先在票價日曆上查您要去的日期",
    desc: `海遊館採用浮動票價制（官方稱「価格変動制」），入館費依需求逐日訂定，沒有固定的單一票價。成人票價範圍為 ¥2,700 到 ¥3,200，官方另外說明了只接受 15:00 以後預約的 ¥3,200 票價，以及完全不接受預約的 ¥3,500 票價。適用哪一種票價，取決於預計參觀的日期。${CHECKED} 查核。`,
  },
  {
    title: "選定入場時段，而不只是日期",
    desc: `官方電子票是指定日期與時段的門票（${CHECKED} 查核），入場時段以 15 分鐘為單位（${SET_CHECKED} 查核）。想避開人潮，就要選好入場時段：官方會讓每個時段的入館人數維持穩定，最擁擠的日子只接受 15:00 以後的預約。`,
  },
  {
    title: "約 30 天前開始購票",
    desc: `官方表示電子票原則上於參觀日 30 天前開賣，售票櫃檯只賣當日票，售票時間為開館至最晚入場時間。因此，海遊館門票有明確的開賣時間：不必像東京需要指定時段的觀景台那樣在兩週前半夜搶票，但也不是隨時都買得到。${CHECKED} 查核。`,
  },
  {
    title: "若想透過中文介面購票，或使用海外信用卡付款，可透過代售平台購買",
    desc: "官方電子票系統以日文為主。透過 Klook 購票，可用中文介面以海外信用卡付款，取得入場時掃描的條碼，套票與大阪周遊卡組合商品也都在同一處。取消期限及是否須指定使用日期，依商品而異，付款前請先確認。",
  },
  {
    title: "離館後不得再次入場，請一次參觀完畢",
    desc: `許多其他旅遊攻略尚未更新這項規定。海遊館自 2026 年 6 月 15 日起停止離館後再次入場，理由是希望讓每個時段的入館人數維持穩定。在天保山 Market Place 吃完午餐再回來逛第二圈的安排已經不可行：一張門票只能入館一次。${CHECKED} 查核。`,
  },
];

/** The five questions in the FAQPage markup, as on the English page. */
const faqItems: FaqItem[] = [
  {
    q: "海遊館門票多少錢？",
    a: `海遊館門票在可預約的日子為成人（高中生或 16 歲以上）¥2,700–¥3,200、國小與國中學生 ¥1,400–¥1,650；只能現場購票的旺日（目前日曆上為 2026 年 12 月 29–31 日與 2027 年 2 月 23 日）為 ¥3,500／¥1,800。3 歲以上幼兒 ¥700–¥900，2 歲以下免費。票價依水族館日曆逐日訂定。${RECHECKED} 於 kaiyukan.com 查核。`,
  },
  {
    q: "海遊館門票可以當天在售票櫃檯買嗎？",
    a: `可以。售票櫃檯從開館到最晚入場時間只賣當日票，但官方提醒可能買不到想要的入場時段、也可能需要等候；官方指定日期與時段的電子票約 30 天前開賣。¥3,500 的旺日不接受預約，只能在售票櫃檯購買；¥3,200 的日子電子票只有 15:00 以後的時段。${RECHECKED} 查核。`,
  },
  {
    q: "參觀海遊館需要多久？",
    a: `水族館表示單向參觀路線逛一圈約 90–120 分鐘。參觀路線從頂樓開始，再沿著水槽螺旋往下，途中會經過有鯨鯊的太平洋水槽，因此只需走一次。自 2026 年 6 月 15 日起，離館後不得再次入場，請預留完整且連續的參觀時間，再另外預留聖瑪麗亞號遊船（約 45 分鐘）或隔壁摩天輪的時間。${CHECKED} 查核。`,
  },
  {
    q: "海遊館冬季營業時間是幾點到幾點？",
    a: `2026 年 12 月到 2027 年 2 月，海遊館依日期在 8:30–10:30 開館（新年與國定假日最早），20:00 閉館，最晚入場 19:00；12 月 29–31 日營業到 20:30（最晚入場 19:30）。2027 年 1 月 13–14 日休館。成人 ¥2,700 最便宜的日子是 12 月中旬與 1 月下旬的平日。${RECHECKED} 於 kaiyukan.com 營業時間與票價日曆查核。`,
  },
  {
    q: "可以使用大阪周遊卡進入海遊館嗎？",
    a: `不行。${CHECKED} 查核的大阪周遊卡合作設施清單中沒有海遊館。周遊卡（1 日券 ¥3,500）可用於旁邊的三項設施：天保山大摩天輪、聖瑪麗亞號日間遊船，以及前往環球城碼頭的 Captain Line 渡輪，所以若您在天保山這天也要搭這些，周遊卡仍可能划算。Klook 也販售大阪周遊卡 + 海遊館的組合商品，一次結帳即可。`,
  },
];

/** Further questions shown on the page but kept out of the FAQPage markup. */
const moreFaqItems: FaqItem[] = [
  {
    q: "海遊館門票為什麼每天價格不同？",
    a: `因為海遊館採用浮動票價制。海遊館表示導入浮動票價制（価格変動制），是為了依需求訂定「合理的價格」，讓更多遊客入館。實際上，二月人潮較少的週二與日本黃金週的週六，票價並不相同，任何第三方網站所列的單一票價，都不可能同時適用於這兩天。票價本身也反映擁擠程度：如果預計參觀日期的票價接近票價範圍上限，當天人潮就會較多。採用浮動票價制的原因與相關說明於 ${CHECKED} 查核。`,
  },
  {
    q: "什麼時候去海遊館最好？",
    a: `選擇票價日曆上票價較低的平日，下午三點左右以後入場。官方未公布人潮預測，但票價依需求訂定，票價最高（¥3,200）的日子只接受 15:00 以後的預約，夜間節目為 17:00–20:00、最晚入場時間 19:00（時間依季節調整）。${CHECKED} 查核。`,
  },
  {
    q: "海遊館有投幣式置物櫃嗎？",
    a: `有，共三處：水族館入口附近、海遊館大廳，以及紀念品商店附近。大廳與商店旁的置物櫃無須購買入館門票即可使用，天保山 Market Place 與摩天輪下方也有置物櫃。輪椅可在服務台借用。${CHECKED} 於 kaiyukan.com/info/area/ 查核。`,
  },
  {
    q: "年末年初的海遊館門票比較貴嗎？",
    a: `是的。${RECHECKED} 查核的日曆上，12 月 26–28 日與 1 月 1–2 日成人 ¥3,200（兒童 ¥1,650），網路只能預約 15:00 以後入場；12 月 29–31 日為 ¥3,500（兒童 ¥1,800），不接受預約，只能當天在售票櫃檯購買，營業時間 8:30–20:30。12 月 25 日與 1 月 3 日為 ¥2,900。`,
  },
  {
    q: "怎麼去大阪海遊館？",
    a: `主要路線是搭大阪地鐵中央線到大阪港站，官方站名為「大阪港駅（海遊館前）」，意思是「海遊館前的大阪港站」，從 1 號出口步行約 5 分鐘。從日本環球影城一帶出發，可搭 Captain Line 渡輪直接抵達入口前的海遊館西碼頭。大阪市營巴士停靠「天保山 Harbor Village」站，南海巴士停靠「海遊館（天保山）」站，約有 1,000 個停車位。以上皆於 ${CHECKED} 在 kaiyukan.com/info/access/ 查核。`,
  },
  {
    q: "出去吃午餐後可以再進海遊館嗎？",
    a: `不行，目前已不開放離館後再次入場，這也是多數旅遊攻略仍未更新的資訊。海遊館宣布自 2026 年 6 月 15 日起停止離館後再次入場，理由是希望讓每個時段的入館人數維持穩定，讓遊客能依自己的步調欣賞展覽。請在入館前或離館後用餐；多數人會在隔壁的天保山 Market Place 用餐，入館門票在那裡也可當作折扣券使用。${CHECKED} 查核。`,
  },
  {
    q: "海遊館可以和天保山摩天輪或聖瑪麗亞號一起玩嗎？",
    a: `部分景點提供官方套票，購票前須留意兩者的差異。水族館販售三種官方套票：約 45 分鐘環繞大阪港的仿造帆船聖瑪麗亞號（成人套票 ¥4,200 起）、船程約 10 分鐘前往環球城碼頭的 Captain Line 渡輪，以及位於同一設施內的大阪樂高探索中心。同在 Harbor Village、高 112.5 公尺的天保山大摩天輪不在清單上，由其他公司營運，所以沒有官方的水族館 + 摩天輪門票；摩天輪請當天購票，或使用適用摩天輪的大阪周遊卡。以上皆於 ${CHECKED} 查核。`,
  },
  {
    q: "帶小孩去海遊館值得嗎？",
    a: `海遊館是大阪主要景點中相當適合親子同遊的景點之一，需要留意的是親子行程的安排，而非景點本身的趣味性。未滿 3 歲免費，3 歲以上依日期 ¥700–900；參觀路線是一條單向路線，不會迷路；鯨鯊所在的太平洋水槽與南極企鵝這些主要展示，也是深受小朋友喜愛的展區。館內有附尿布更換台與沖泡奶粉用熱水機的育嬰室，另有哺乳室。需要事先安排的是：離館後不得再次入場，參觀必須一次完成；官方表示逛一圈需 90–120 分鐘。查核的官方頁面沒有說明嬰兒車規定，若需要確認相關規定，請在入口詢問。票價與設施於 ${CHECKED} 查核。`,
  },
  {
    q: "大阪下雨天適合去海遊館嗎？",
    a: "海遊館是大阪雨天最適合造訪的景點之一，但有一項缺點。海遊館的參觀區域皆位於室內，隔壁的天保山 Market Place 也有屋頂，所以下雨天在館內完全不受影響；不過從大阪港站 1 號出口仍需步行 5 分鐘，而最常搭配的聖瑪麗亞號港灣遊船與摩天輪，正是天保山行程中最受雨天影響的部分。聖瑪麗亞號的航行安排尤其受到天候與海況影響。如果天氣預報不好，就只買入館門票，將遊船與摩天輪安排在其他天。",
  },
];

/** Traditional copy per English card, keyed by the card's kind (each kind appears once). */
const SAME_DAY_ZH: Record<string, Partial<KlookSameDayCard>> = {
  Cruise: {
    kind: "遊船",
    label: "聖瑪麗亞號日間遊船",
    ctaLabel: "查看聖瑪麗亞號遊船 →",
    why: "從水族館旁的碼頭出發，約 45 分鐘環繞大阪港；日間船班每小時整點出航。",
  },
  Hotel: {
    kind: "飯店",
    label: "日本環球影城周邊飯店（環球城）",
    ctaLabel: "查看環球城飯店 →",
    why: "從環球城碼頭搭乘 Captain Line 渡輪，約 10 分鐘即可抵達海遊館入口。",
  },
  Pass: {
    kind: "周遊卡",
    label: "大阪周遊卡（1 日券／2 日券）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "大阪周遊卡不適用於海遊館，但可用於隔壁的天保山摩天輪、聖瑪麗亞號與 Captain Line。",
  },
  Activity: {
    kind: "體驗",
    label: "天保山大摩天輪",
    ctaLabel: "查看摩天輪 →",
    why: "高 112.5 公尺的摩天輪與水族館在同一個天保山設施內，適合與海遊館安排在同一天參觀。",
  },
  "Food tour": {
    kind: "美食導覽",
    label: "道頓堀日間美食導覽",
    ctaLabel: "查看美食導覽 →",
    why: "行程時間為 11:00–14:00，可以先參加美食導覽，再於下午搭乘中央線前往海遊館。",
  },
  eSIM: {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "水族館的指定時段電子票與前往大阪港站的路線都在手機上，抵達機場後就能使用行動數據，會更方便。",
  },
  "Airport train": {
    kind: "機場列車",
    label: "南海特急 Rapi:t 車票",
    ctaLabel: "查看 Rapi:t 車票 →",
    why: "關西機場與難波之間的對號座列車，適合在抵達大阪或離開大阪當天搭乘。",
  },
};

const sameDayCards: KlookSameDayCard[] = kaiyukanSameDayCards.map((card) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[card.kind] ?? {}),
);

// The same-day cards under the main CTA leave the lower blocks, as on the English page.
const notInTopCards = (item: { url: string }) => !kaiyukanSameDayCards.some((c) => c.url === item.url);

// On the English page every item of kaiyukanSameDayPrep is also a same-day card, so this block
// renders its heading and intro with no lines, exactly as the English one does.
const sameDayPrepItems: KlookTripPrepItem[] = kaiyukanSameDayPrep
  .filter(notInTopCards)
  .map((item) => withKlookLocale(item, LOCALE));

const HIGH_RATE_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪城天守閣門票",
    ctaLabel: "查看大阪城門票 →",
    why: "可參觀天守閣 8 個樓層與豐臣石垣館，入口掃碼入場。持有大阪周遊卡就不用買，周遊卡已包含大阪城。",
  },
  {
    label: "梅田藍天大廈空中庭園展望台門票",
    ctaLabel: "查看梅田藍天大廈門票 →",
    why: "位於雙塔頂端、離地 173 公尺的環形露天展望台，從大阪車站步行可達，適合晚上順道前往。大阪周遊卡也適用。",
  },
  {
    label: "大阪城、梅田藍天大廈與道頓堀遊船一日遊",
    ctaLabel: "查看大阪一日遊 →",
    why: "由導遊帶領，一天內參觀大阪城、梅田展望台，並搭乘道頓堀的 Tombori River Cruise 遊船，路線已安排好。",
  },
];

const highRateItems: KlookTripPrepItem[] = osakaSightsHighRatePrep.map((item, i) =>
  withKlookLocale(item, LOCALE, HIGH_RATE_ZH[i] ?? {}),
);

const tourPicks = [osakaSkyVistaHalfDayBusTour, osakaPrivateWalkingTour].filter(notInTopCards).map((tour) =>
  withKlookLocale(
    tour,
    LOCALE,
    tour.url === osakaSkyVistaHalfDayBusTour.url
      ? {
          title: "大阪 Sky Vista 雙層觀光巴士半日遊",
          desc: "搭乘敞篷雙層巴士經過大阪城、道頓堀與通天閣的半日團體行程",
        }
      : {
          title: "大阪私人半日／一日步行導覽",
          desc: "由提供英語或日語服務的專屬導遊帶領，依您想走的路線逛難波與心齋橋一帶",
        },
  ),
);

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "海遊館門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.86rem" }}>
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

export default function ZhTwOsakaAquariumKaiyukanTicketsPage({ updated }: { updated: PageUpdated }) {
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
            海遊館各年齡票價、從官方資訊判斷人潮較多的時段、逛一圈要多久，以及在天保山可以一起安排的摩天輪、聖瑪麗亞號遊船與前往日本環球影城的渡輪。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方價格區間，附查核日期", "說明離館後再次入場的規定"].map((t) => (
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
            <strong>海遊館門票網路預約時成人 ¥2,700–¥3,200、國小與國中學生 ¥1,400–¥1,650；12 月 29–31 日等旺日為 ¥3,500／¥1,800，只在當天售票櫃檯販售。</strong>售票櫃檯從開館到最晚入場時間都賣當日票，但可能買不到想要的入場時段，所以約 30 天前開賣的官方指定日期與時段電子票較穩妥。3 歲以上幼兒 ¥700–¥900、未滿 3 歲免費；12 月至 2 月依日期在 8:30–10:30 開館、20:00 閉館（kaiyukan.com 票價與營業時間日曆，{RECHECKED} 查核）。
          </p>
          <p className={styles.bodyText}>
            海遊館未公布人潮預測，但最擁擠的日子可從預約規則看出：成人 ¥3,200 的日子只能預約 15:00 以後的時段。海遊館距大阪地鐵中央線大阪港站 1 號出口步行約 5 分鐘，水族館表示單向參觀路線逛一圈約 90–120 分鐘。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看預計參觀日期的海遊館門票 →
            </KlookLink>
          </div>
          <NextBookingBlock region="osaka" locale="zh-tw" />
        </section>

        <KlookSameDayCards
          heading="去海遊館當天可以一起預訂的行程"
          cards={sameDayCards}
          footnote={
            <>
              大阪周遊卡不包含海遊館（osaka-amazing-pass.com 設施清單，2026 年 11 月 23 日查核），但包含天保山摩天輪與聖瑪麗亞號。從東京搭新幹線過來的話，到新大阪的票價與車程請看{" "}
              <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen">東京到大阪新幹線</Link>
              攻略。海遊館最近的是大阪地鐵車站而不是 JR，所以{" "}
              <Link href="/zh-tw/guides/attractions/kansai-area-pass">JR關西地區鐵路周遊券</Link>
              只有在同一天也搭 HARUKA 或往京都、奈良的 JR 時才划算。往返關西機場時，會前往京都、新大阪或天王寺嗎？{" "}
              <KlookLink href={HARUKA_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                在 Klook 查看 JR HARUKA 車票 →
              </KlookLink>{" "}
              行程中搭乘地鐵的次數，比造訪付費景點的次數還多嗎？{" "}
              <KlookLink href={METRO_PASS_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                在 Klook 查看大阪地鐵 1 日券／2 日券 →
              </KlookLink>{" "}
              （車站售票機販售的大阪地鐵一日券（Enjoy Eco Card）比較，請見
              <Link href="/zh-tw/guides/transport/osaka-metro-pass">
                大阪地鐵周遊卡攻略
              </Link>
              ）。
            </>
          }
        />

        <EsimCtaTop />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人門票</p>
                <p className={styles.verdictStatValue}>¥2,700–3,500，依日期而定</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>預留時間</p>
                <p className={styles.verdictStatValue}>90–120 分鐘，單向參觀路線</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>大阪港站 1 號出口步行 5 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>購票</p>
                <p className={styles.verdictStatValue}>指定日期電子票，30 天前開賣</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點整理：</strong>大阪海遊館門票沒有固定票價。水族館採用浮動票價，成人票價依日期為 <strong>¥2,700 到 ¥3,200</strong>（只能現場購票的旺日 ¥3,500），國小與國中學生 <strong>¥1,400–1,800</strong>，3 歲以上幼兒 <strong>¥700–900</strong>，未滿 3 歲免費。請購買官方指定日期與時段的電子票，入場時間固定，約在參觀日 <strong>30 天</strong>前開賣；售票櫃檯只賣當日票，所以購買電子票也能省去在售票櫃檯排隊的時間。請預留 <strong>90–120 分鐘</strong>（水族館公布的逛一圈時間），並一次參觀完畢：<strong>自 2026 年 6 月 15 日起，離館後不得再次入場</strong>。從中央線大阪港站 1 號出口步行 5 分鐘，大阪周遊卡<strong>不</strong>包含海遊館。以上皆於 {CHECKED} 在 kaiyukan.com 查核。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看海遊館門票 →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                搭配大阪周遊卡 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>大阪海遊館是什麼樣的地方？</h2>
          <p className={styles.bodyText}>
            海遊館是位於大阪港區天保山海邊的水族館，館內以環太平洋各地的生態環境為主題，遊客可沿參觀路線依序欣賞，館內的核心展區是鯨鯊悠游其中的巨型太平洋水槽。官方表示館內約有 <strong>620 種、3 萬隻</strong>生物，其中包括多數遊客出館後最常提起的南極企鵝。
          </p>
          <p className={styles.bodyText}>
            買票前有三件事值得先想清楚。票價隨日期變動，即使參觀內容相同，不同日期的票價也有高低之分。入場時段在購票時就固定下來，是避開人潮唯一能掌握的方法。另外，從 2026 年 6 月起不能出館後再進來，所以參觀必須排成一整段，不能中途離館用餐後再返回。以下將說明如何安排這三件事，以及相關的票價與時間資訊。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>2026 年海遊館門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            海遊館成人門票在可預約的日子為 ¥2,700 到 ¥3,200，兒童 ¥1,400 到 ¥1,650；只能現場購票的旺日為 ¥3,500／¥1,800。海遊館說明入館費為浮動價格（入館料は変動価格），預計參觀日期的票價會顯示在票價日曆上。各年齡的門票如下：
          </p>
          <Table
            head={["門票", "對象", "票價（官方）", "備註"]}
            rows={priceRows.map((r) => [r.ticket, r.who, <span key="p" style={{ whiteSpace: "nowrap" }}>{r.price}</span>, r.what])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{RECHECKED_ISO}——<a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a>（價格區間與預約說明）與 <a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>（含 ¥3,500 票價的票價日曆）；{CHECKED_ISO}——身心障礙優惠與 <a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a>（套票）。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            團體預約頁面以文字列出可預約的 ¥2,700–¥3,200 區間，票價日曆則顯示每天的金額，包括只能現場購票的 ¥3,500 日子。票價可能變動，購票前請確認預計參觀日期的票價。日本其他景點的門票與各自的查核日期，請見
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景點門票價格總表
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看預計參觀日期的海遊館門票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Klook 的價格也依日期變動，付款前請先確認所選日期的商品資訊與取消規定。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季日期</span>
          <h2 className={styles.sectionTitle}>12 月、1 月、2 月的海遊館門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            多數日子成人 ¥2,800、兒童 ¥1,400，最冷清的平日 ¥2,700；2026 年 12 月 29–31 日與 2027 年 2 月 23 日為 ¥3,500（只能現場購票）。2027 年 1 月 13–14 日休館。
          </p>
          <Table
            head={["日期", "成人", "兒童", "營業時間", "購票方式"]}
            rows={winterRows.map((r, i) => [
              i === 0 ? <strong key="d">{r.dates}</strong> : r.dates,
              <span key="a" style={{ whiteSpace: "nowrap" }}>{r.adult}</span>,
              <span key="c" style={{ whiteSpace: "nowrap" }}>{r.child}</span>,
              r.hours,
              r.booking,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{RECHECKED_ISO}——<a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>（票價日曆）與 <a href={OFFICIAL.hours} target="_blank" rel="noopener">kaiyukan.com/info/hours/</a>（營業時間日曆）。2027 年 3 月尚未公布。3 歲以上幼兒 ¥700，¥3,200 的日子 ¥800，¥3,500 的日子 ¥900。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看預計參觀日期的海遊館門票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>規定與設施</span>
          <h2 className={styles.sectionTitle}>海遊館的入館規定、營業時間與設施有哪些？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            入館需指定日期與時段，離館後不得再次入場，晚間營業至 20:00，最晚入場時間為 19:00。下表每一項都出自所列的官方頁面，並附上查核日期：
          </p>
          <Table head={["項目", "官方說明", "出處", "查核日"]} rows={factRows.map((r) => [r.item, r.value, r.source, CHECKED])} />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>選擇門票</span>
          <h2 className={styles.sectionTitle}>海遊館門票該買哪一種？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看海遊館門票 →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配隔壁的樂高樂園 →
            </KlookLink>
            <KlookLink href={NIFREL_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配 EXPOCITY 的 NIFREL →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            隔壁的樂高探索中心是室內遊樂設施，而非戶外主題樂園。大型樂高主題樂園則是位於名古屋的日本樂高樂園，票價、營業時間與從名古屋車站搭青波線的方式，請見
            <Link href="/guides/attractions/legoland-japan-tickets" hrefLang="en" style={linkStyle}>
              日本樂高樂園門票攻略（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>營業時間與人潮</span>
          <h2 className={styles.sectionTitle}>什麼時候去海遊館最好？</h2>
          <p className={styles.bodyText}>
            <strong>選擇票價日曆上票價較低的平日，下午三點左右以後入場。</strong>{CHECKED} 查核的官方頁面未公布人潮預測，但從預約規定也可以看出相同的趨勢：成人票價最高（¥3,200）的日子，海遊館只接受 15:00 以後的預約；夜間節目為 <strong>17:00–20:00、最晚入場時間 19:00</strong>，時間依季節調整。
          </p>
          <div style={{ margin: "1rem 0" }}>
            <Table head={["時段", "官方頁面的說明", "行程安排建議"]} rows={timingRows.map((r) => [r.when, r.official, r.means])} />
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：{CHECKED_ISO}——<a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>、<a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a>（預約說明與逛一圈 90–120 分鐘）、<a href={OFFICIAL.ticket} target="_blank" rel="noopener">kaiyukan.com/info/ticket/</a>（售票櫃檯販售）與 <a href={OFFICIAL.night} target="_blank" rel="noopener">kaiyukan.com/program/night/</a>。
          </p>
          <p className={styles.bodyText}>
            營業時間與票價在同一個日曆上逐日公布，官網請遊客自行確認日期。2026 年 12 月至 2027 年 2 月的日曆為 <strong>8:30–10:30 開館、20:00 閉館，最晚入場時間為閉館前 1 小時</strong>（12 月 29–31 日至 20:30），休館日只有 2027 年 1 月 13–14 日（{RECHECKED} 查核）。17:00 起燈光與音樂改為夜間節目：同一張門票、同樣的水槽，也正是票價日曆在高票價日期所安排的下午預約時段。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>參觀時間</span>
          <h2 className={styles.sectionTitle}>參觀海遊館需要多久？</h2>
          <p className={styles.bodyText}>
            <strong>根據海遊館官方資訊，參觀時間約為 90–120 分鐘。</strong>海遊館的團體預約頁面將此列為完整參觀路線的所需時間（{CHECKED} 查核）：參觀路線從頂樓開始，再沿著水槽單向往下，所以只需走一次。如果想在太平洋水槽前多看鯨鯊，或到位於日本海溝水槽後方、部分座位面向水槽的 Cafe R.O.F 坐坐，請再多留一些時間。
          </p>
          <p className={styles.bodyText}>
            參觀完後，一天還剩下不少時間。天保山位在海灣邊，最方便的是搭配港灣區的其他景點：摩天輪或聖瑪麗亞號，或是對岸的日本環球影城（快速通關 4、快速通關 7 的票價與購買方式請看
            <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={linkStyle}>環球影城快速通關</Link>）。
            <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪 2 天行程（英文）
            </Link>
            把海遊館排進完整的一天並規劃好路線，
            <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪 3 天行程（英文）
            </Link>
            將海遊館安排在下午的港灣區行程中，
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪與京都 3 天行程（英文）
            </Link>
            則把它當作第 3 天的雨天備案或親子行程選項。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>離館後再次入場</span>
          <h2 className={styles.sectionTitle}>海遊館可以離館後再次入場嗎？</h2>
          <p className={styles.bodyText}>
            <strong>不行。</strong>海遊館自 <strong>2026 年 6 月 15 日</strong>起停止離館後再次入場，於 2026 年 5 月 21 日公布，是為了讓每個時段的入館人數維持穩定、讓遊客能依自己的步調欣賞展覽的措施之一（kaiyukan.com/about/news/20564.html，{CHECKED} 查核）。
          </p>
          <p className={styles.bodyText}>
            請在入館前或離館後用餐。飲料店 SEA SAW 位於驗票口前的區域，天保山 Market Place 就在隔壁，海遊館大廳與紀念品商店旁的置物櫃不用門票也能使用，方便入館前先寄放行李。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>親子</span>
          <h2 className={styles.sectionTitle}>帶嬰兒或幼兒去海遊館方便嗎？</h2>
          <p className={styles.bodyText}>
            <strong>從官方公布的設施來看，帶嬰兒或幼兒前往相當方便。</strong>2 歲以下免費，館內有附尿布更換台與沖泡奶粉用熱水機的<strong>育嬰室</strong>，另有<strong>哺乳室</strong>。輪椅可在服務台借用。以上皆於 {CHECKED} 在 kaiyukan.com 查核。查核的官方頁面沒有說明嬰兒車規定，如果這會影響您的安排，請在入口詢問。
          </p>
          <p className={styles.bodyText}>
            親子旅客的行程安排與其他遊客大致相同，但更需要事先規劃：預約入場時段，讓小朋友不必在現場售票櫃檯排隊；離館後不得再次入場，午睡或用餐要安排在入館前或離館後，而不是中途。如果這趟旅行以小孩為主，
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿區域攻略（英文）
            </Link>
            比較了各住宿地點，包括搭 Captain Line 渡輪短短一程就到水族館的環球城。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票步驟</span>
          <h2 className={styles.sectionTitle}>大阪海遊館門票需要事先購買嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>不一定要事先購買，但建議提前購票。</strong>售票櫃檯只賣當日票，並提醒可能買不到想要的入場時段；官方指定日期與時段的電子票約 30 天前開賣（kaiyukan.com/info/ticket/，{CHECKED} 查核）。購票步驟如下：
          </p>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看海遊館門票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一天一起預訂"
          heading="去海遊館那天還可以預訂什麼？"
          intro="參觀海遊館兩到三小時後，當天仍有不少時間可安排其他行程；雖然大阪周遊卡不包含海遊館，但安排在其他天使用仍然划算。以下行程皆可使用購買海遊館門票的同一個 Klook 帳號預訂。"
          items={sameDayPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票與周邊</span>
          <h2 className={styles.sectionTitle}>海遊館附近可以搭配哪些景點？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>最方便與海遊館安排在同一天的是聖瑪麗亞號港灣遊船：</strong>在水族館旁的碼頭上船，約 45 分鐘。水族館販售三種官方套票：聖瑪麗亞號、Captain Line 渡輪與樂高樂園；大阪周遊卡包含摩天輪、遊船與 Captain Line，但不包含海遊館本身：
          </p>
          <Table
            head={["項目", "時間", "票價（官方）", "大阪周遊卡", "須知"]}
            rows={nearbyRows.map((r) => [r.what, r.time, r.price, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{CHECKED_ISO}——<a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a>（遊船票價、航程時間、碼頭）、<a href={OFFICIAL.amazingPass} target="_blank" rel="noopener">osaka-amazing-pass.com/en/service_free.html</a>（營業時間、休業日、清單上的票價與周遊卡適用範圍）、<a href={OFFICIAL.captainLine} target="_blank" rel="noopener">kaiyukan.com/thv/captline/</a> 與 <a href={OFFICIAL.harbor} target="_blank" rel="noopener">kaiyukan.com/thv/general/</a>（船程時間、摩天輪高度）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SANTA_MARIA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看聖瑪麗亞號遊船 →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看海遊館 + 樂高樂園 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            也請留意<strong>未包含</strong>在海遊館官方套票內的景點。<strong>天保山大摩天輪</strong>高 112.5 公尺，是全球規模最大的摩天輪之一，與水族館同在 Harbor Village，但由其他公司營運，所以沒有官方的水族館 + 摩天輪組合，摩天輪請當天購票。如果您的行程包含日本環球影城，可以考慮購買 <strong>Captain Line</strong> 套票：從環球城碼頭搭船 10 分鐘就到水族館門口，可將海灣兩側的景點安排在同一個下午造訪。日本環球影城需要事先預訂的門票與相關項目，請見
            <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              環球影城快速通關（fast pass）種類與價錢
            </Link>
            ；搭乘渡輪即可抵達海遊館的環球城周邊飯店比較，請見
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>
              日本環球影城飯店攻略（英文）
            </Link>
            。套票與摩天輪 112.5 公尺的高度於 {CHECKED} 在 kaiyukan.com 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎麼去海遊館？</h2>
          <p className={styles.bodyText}>
            搭大阪地鐵<strong>中央線到大阪港站</strong>，水族館稱這一站為「大阪港駅（海遊館前）」，意思是「海遊館前的大阪港站」，從<strong> 1 號出口步行約 5 分鐘</strong>。幾乎所有遊客都走這條路線；中央線穿過市中心，從本町站可直達，其他市中心車站大多轉一次車即可。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            介紹中央線與其他路線的轉乘方式，
            <Link href="/zh-tw/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地鐵周遊卡攻略
            </Link>
            則比較這類一日行程中，購買 1 日券是否比使用 IC 卡搭車划算。
          </p>
          <p className={styles.bodyText}>
            官方交通頁面還列出另外三種方式：從環球城碼頭出發、直接停靠入口前海遊館西碼頭的 <strong>Captain Line</strong> 渡輪；停靠「天保山 Harbor Village」站的大阪市營巴士，以及停靠「海遊館（天保山）」站的南海巴士，兩個站牌距離海遊館入口都很近；開車則有約 1,000 個停車位。以上皆於 {CHECKED} 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周遊卡問題</span>
          <h2 className={styles.sectionTitle}>可以使用大阪周遊卡進入海遊館嗎？</h2>
          <p className={styles.bodyText}>
            <strong>不行。</strong>海遊館不在周遊卡的合作設施清單上（osaka-amazing-pass.com，{CHECKED} 查核），也是周遊卡沒有包含的設施中最貴的一個。周遊卡（1 日券 ¥3,500、2 日券 ¥5,000）包含大阪地鐵與市營巴士無限搭乘，並可免費進入約 40 個景點及設施，包括大阪城、<Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田藍天大廈空中庭園（門票 ¥2,000）</Link>與多項河川遊船行程（其中的
            <Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              道頓堀遊船
            </Link>
            未使用周遊卡時的票價為 ¥2,000），以及水族館旁的天保山大摩天輪、聖瑪麗亞號日間遊船與 Captain Line。日本環球影城也不在清單上。完整的設施清單與回本計算，請見
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周遊卡攻略（英文）
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            因此，是否划算取決於行程安排，而不只是票價。在一天之內造訪三、四個周遊卡適用景點的市區觀光行程，周遊卡才划算；以海遊館為主的一天則不然，為這天額外購買一天的周遊卡，大部分費用都無法充分利用。比較有效率的安排是用周遊卡逛市區一天，再安排一天前往不適用周遊卡的大型景點，
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              大阪必去景點攻略（英文）
            </Link>
            依兩到三天的行程整理了這種安排。如果您仍想一次結帳，Klook 販售附海遊館門票的大阪周遊卡，是唯一這樣組合的商品。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周遊卡 + 海遊館 →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              只買水族館門票 →
            </KlookLink>
          </div>
        </section>

        <div data-placement="kaiyukan-highrate-faq">
          <KlookTripPrep
            label="同一趟旅行"
            heading="同一趟旅行還可以預訂哪些大阪景點？"
            intro="海遊館參觀兩到三小時，當晚或隔天還能安排大阪城或梅田展望台。這兩處都包含在大阪周遊卡內，因此，以下門票與行程適合未購買大阪周遊卡的旅客。"
            items={highRateItems}
            adPlacement="kaiyukan-highrate-faq"
          />
        </div>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            海遊館的姊妹館
            <Link href="/guides/attractions/nifrel-osaka-tickets" hrefLang="en" style={linkStyle}>
              NIFREL（英文）
            </Link>
            位於吹田市的 EXPOCITY，成人 ¥2,400，2027 年 1 月 19–20 日休館。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在四國，香川縣的
            <Link href="/guides/attractions/shikoku-aquarium-tickets" hrefLang="en" style={linkStyle}>
              四國水族館（英文）
            </Link>
            成人 ¥2,600，國小與國中學生 ¥1,400。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            隔壁天保山 Market Place 內的
            <Link href="/guides/attractions/legoland-discovery-center-osaka-tickets" hrefLang="en" style={linkStyle}>
              大阪樂高探索中心（英文）
            </Link>
            ，3 歲以上線上購票 ¥2,900–3,300。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="海遊館門票常見問題" />

        <KlookTourPicks
          heading="大阪一日行程的其他安排"
          intro="海遊館只佔一天中的兩到三小時，還有半天可以安排；而天保山離多數人想去的大阪市中心有一段距離。這個行程涵蓋大阪城、道頓堀與新世界一帶。Klook 價格依日期變動，請至商品頁面確認最新價格與集合地點。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "沖繩美麗海水族館門票 2026：票價、營業時間與交通（英文）" },
            { href: "/zh-tw/guides/attractions/osaka-castle-tickets", title: "大阪城天守閣門票 2026：票價、開放時間與御座船" },
            { href: "/zh-tw/guides/attractions/umeda-sky-building-tickets", title: "梅田藍天大廈空中庭園門票 2026：¥2,000・營業時間" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：¥3,500 值得買嗎？附一日行程（英文）" },
            { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", title: "環球影城快速通關 2026：種類、價錢、購買方式" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景點（2026）：哪些景點適合使用大阪周遊卡（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地鐵、電車與 IC 卡（英文）" },
            { href: "/zh-tw/guides/transport/osaka-metro-pass", title: "大阪地鐵一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/zh-tw/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格 2026：官方票價與預約規定" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>選好入場時段，而不只是日期</h2>
            <p className={styles.ctaBannerDesc}>
              票價依日期變動，人潮依時段變動，因此，選擇適合的入場時段才是安排行程的關鍵。事先購票時，可透過中文介面結帳，並使用支援的海外信用卡付款，入場時掃碼即可，不必在售票櫃檯排隊。付款前請確認所選參觀日期適用的取消期限。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看海遊館門票 →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                搭配大阪周遊卡 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
