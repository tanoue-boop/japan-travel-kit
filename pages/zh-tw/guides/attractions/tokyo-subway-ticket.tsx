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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujiDayTour,
  naritaBusSubwayCombo,
  shinjukuNightFoodWalkingTour,
  subwayCityViewCombo,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  tokyoSubwayTicketSameDayPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/attractions/tokyo-subway-ticket, as of 2026-12-02 (task
// jtk-20261202-TR02). Same sections, tables, FAQ and Klook CTAs as the English page, in the same
// order. Every price, fare, date and source is the English page's (tokyometro.jp travel / 1day /
// regular / age pages, the 30 January 2026 price notice, the sales-location PDF, JR East's
// TOKYO Wide Pass page); nothing added and no first-hand claims.
// Title term: 東京地鐵券 — Taiwan / Hong Kong results write the pass as 東京地鐵券 / 東京地下鐵票券
// (bring-you.info, fun-japan.jp/tw and /hk "東京Metro地鐵車票", beurlife.com "東京地鐵Pass"), next to
// the Latin "Tokyo Subway Ticket" Tokyo Metro's own Traditional Chinese page uses. "通票" is left
// out: the zh-tw style list calls passes 周遊卡.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-subway-ticket";
const TITLE = "東京地鐵券 2026：24/48/72小時價格 ¥1,000起";
const DESC =
  "東京地鐵券 24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000（兒童半價）。搭幾次才划算、在哪裡買，以及不能搭 JR。";

const CHECKED = dateLabel("2026-12-09", LOCALE);
const LAST_CHECKED = "2026-12-09";
const PRICE_CHANGE = dateLabel("2026-03-14", LOCALE);
const OFFICIAL = "https://www.tokyometro.jp/en/ticket/travel/index.html";
const OFFICIAL_1DAY = "https://www.tokyometro.jp/en/ticket/1day/index.html";
const OFFICIAL_FARES = "https://www.tokyometro.jp/en/ticket/regular/index.html";
const PRICE_NOTICE = "https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf";
const SALES_LIST = "https://www.tokyometro.jp/ticket/value/travel/pdf/info_ticket_en.pdf";
const JR_WIDE = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";

const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const h3Style = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { pass: "24 小時券", adult: "¥1,000", child: "¥500", perDay: "每日 ¥1,000", before: "¥800" },
  { pass: "48 小時券", adult: "¥1,500", child: "¥750", perDay: "每日 ¥750", before: "¥1,200" },
  { pass: "72 小時券", adult: "¥2,000", child: "¥1,000", perDay: "每日 ¥667", before: "¥1,500" },
];

const perDayRows = [
  { rides: "2 次", short: "¥356", mid: "¥418", long: "¥504", verdict: "按次付費" },
  { rides: "3 次", short: "¥534", mid: "¥627", long: "¥756", verdict: "只有搭乘 12 公里以上的路段時，72 小時券才較便宜（¥756 對 ¥667）" },
  { rides: "4 次", short: "¥712", mid: "¥836", long: "¥1,008", verdict: "72 小時券較便宜；24 小時券只有 12 公里以上的區間才划算" },
  { rides: "5 次", short: "¥890", mid: "¥1,045", long: "¥1,260", verdict: "72 小時券較便宜；24 小時券從 7–11 公里區間起划算" },
  { rides: "6 次", short: "¥1,068", mid: "¥1,254", long: "¥1,512", verdict: "三種票券都較便宜" },
];

const tripLengthRows = [
  { days: "2 天", pass: "48 小時券（¥1,500）", why: "兩天的地鐵行程都在同一個 48 小時有效期間內", href: "/guides/attractions/tokyo-2-day-itinerary", label: "東京 2 天行程（英文）" },
  { days: "3 天", pass: "72 小時券（¥2,000）", why: "平均每天約 ¥667，市區觀光 3 天的首選", href: "/guides/attractions/tokyo-3-day-itinerary", label: "東京 3 天行程（英文）" },
  { days: "4 天", pass: "72 小時券（¥2,000）", why: "第 1 天開始使用，可用到第 4 天的同一時間", href: "/guides/attractions/tokyo-4-day-itinerary", label: "東京 4 天行程（英文）" },
  { days: "5 天", pass: "72 小時券 + IC 卡", why: "市區觀光的 3 天用周遊卡，近郊一日遊的日子用 IC 卡", href: "/guides/attractions/tokyo-5-day-itinerary", label: "東京 5 天行程（英文）" },
  { days: "7 天", pass: "地鐵搭得多的日子用 24 小時券 + IC 卡", why: "一日遊夾在市區觀光的日子之間，而 72 小時券的有效期間在這段期間仍持續計算", href: "/guides/attractions/tokyo-7-day-itinerary", label: "東京 7 天行程（英文）" },
];

const salesRows = [
  { where: "成田機場", detail: "第 1 航廈 1 樓入境大廳；第 2 航廈 1 樓入境大廳（A、B 區）" },
  { where: "羽田機場", detail: "第 3 航廈 2 樓：京急旅遊服務中心、東京觀光服務中心羽田機場" },
  { where: "東京地下鐵車站", detail: "上野、銀座、新宿、東京、表參道、池袋、飯田橋、高田馬場、大手町等站的定期券售票處與旅遊服務中心" },
  { where: "Bic Camera／Sofmap", detail: "Bic Camera 12 家門市（池袋、有樂町、新宿、澀谷、AKIBA、晴空塔城等）與秋葉原的 3 家 Sofmap" },
  { where: "飯店與旅遊服務中心", detail: "東京地下鐵清單所列的東京飯店，以及新宿、澀谷、淺草、銀座、池袋的旅遊服務中心" },
  { where: "線上", detail: "東京地下鐵官方頁面（一般車票或 QR Code 版），或 Klook" },
];

const compareRows = [
  {
    name: "東京地鐵券（Tokyo Subway Ticket）",
    price: "¥1,000／¥1,500／¥2,000（24／48／72 小時）",
    lines: "東京地下鐵 9 條路線 + 都營地下鐵 4 條路線全線",
    validity: "首次使用起 24、48 或 72 小時",
    who: "外國旅客；居住在東京及鄰近 7 縣以外地區的日本居民",
    where: "成田機場／羽田機場售票櫃檯、東京地下鐵車站、Bic Camera；線上（官方或 Klook）",
  },
  {
    name: "東京地下鐵 24 小時車票",
    price: "¥700（兒童 ¥350）",
    lines: "僅限東京地下鐵，不含都營地下鐵的大江戶線、淺草線、三田線、新宿線",
    validity: "首次使用起 24 小時",
    who: "任何人",
    where: "東京地下鐵各站售票機（當日票）；線上商店（預購）",
  },
  {
    name: "東京地下鐵與都營地下鐵共通一日券",
    price: "¥1,100（兒童 ¥550）",
    lines: "東京地下鐵與都營地下鐵全線",
    validity: "一天（當日票：購票當天）",
    who: "任何人",
    where: "東京地下鐵與都營地下鐵各站售票機",
  },
  {
    name: "Suica／PASMO（按次付費）",
    price: "東京地下鐵每次 ¥178–¥324（成人 IC 卡）",
    lines: "東京地下鐵、都營、JR（山手線）與巴士",
    validity: "無使用期限，依每次搭乘的實際車資扣款",
    who: "任何人",
    where: "請看 IC 卡攻略",
  },
  {
    name: "JR東京廣域周遊券",
    price: "¥16,000（兒童 ¥8,000）",
    lines: "JR 東日本路線（含山手線）與指定的合作路線；不含東京地下鐵與都營",
    validity: "連續 3 天",
    who: "依 JR 東日本周遊卡頁面的規定",
    where: "JR 東日本或 Klook",
  },
];

const breakEvenRows = [
  { pass: "24 小時券（¥1,000）", short: "6 次", mid: "5 次", perDay: "24 小時內 5–6 次" },
  { pass: "48 小時券（¥1,500）", short: "9 次", mid: "8 次", perDay: "每天約 4–5 次" },
  { pass: "72 小時券（¥2,000）", short: "12 次", mid: "10 次", perDay: "每天約 3–4 次" },
];

const fareRows = [
  { band: "1–6 公里", ic: "¥178", paper: "¥180", child: "¥89" },
  { band: "7–11 公里", ic: "¥209", paper: "¥210", child: "¥104" },
  { band: "12–19 公里", ic: "¥252", paper: "¥260", child: "¥126" },
  { band: "20–27 公里", ic: "¥293", paper: "¥300", child: "¥146" },
  { band: "28–40 公里", ic: "¥324", paper: "¥330", child: "¥162" },
];

const ageRows = [
  { band: "成人", ages: "12 歲以上", fare: "成人票價" },
  { band: "兒童", ages: "6–11 歲", fare: "兒童票價（半價）" },
  { band: "幼兒", ages: "1–6 歲、尚未就讀小學", fare: "每位成人或兒童最多可免費攜帶 2 名幼兒；第 3 名幼兒起須購買兒童票" },
  { band: "嬰兒", ages: "未滿 1 歲", fare: "免費" },
];

const whoFor = [
  {
    title: "這種情況買 72 小時券",
    desc: "如果您有 3 天會在東京市中心頻繁搭乘地鐵，就買 72 小時券。¥2,000 換算下來每天約 ¥667，只要搭 4 次東京地下鐵的短程區間就超過這個金額。一般觀光行程的搭乘次數就足以划算，不需要特別趕行程。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "這種情況不必買",
    desc: "如果行程沿著 JR 山手線安排，就不必買。這張周遊卡只能搭東京地下鐵與都營地下鐵，不含 JR，而澀谷、新宿、品川、上野都是山手線車站。使用按次付費的 IC 卡，JR 與地鐵都能搭，也不需要計算是否划算。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    ),
  },
  {
    title: "24 小時券是否划算比較難說",
    desc: "¥1,000 的 24 小時券，要在 24 小時內搭 5 次 7–11 公里的區間，或搭 6 次最短區間才划算。除非您刻意橫跨整個市區，否則一天很難搭這麼多次。購買前請先確認路線。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "計算搭地鐵的次數，而不是天數",
    desc: "使用期限從首次使用起以小時計算，而非按日期計算，所以 15:00 首次進站的 24 小時券可用到隔天 15:00。抵達當天下午與隔天上午的地鐵行程，可涵蓋在同一個 24 小時有效期間內。計算這段時間內搭東京地下鐵與都營的次數：每趟車資 ¥178–¥324，搭乘 5–6 次 ¥1,000 的票券就划算。",
  },
  {
    title: "確認預計搭乘的路線是否屬於地鐵",
    desc: "這張周遊卡不能搭包括山手線在內的 JR 與私鐵。淺草、押上、銀座、六本木、表參道、築地都可搭地鐵抵達；澀谷、新宿、上野、秋葉原雖然也能搭地鐵到，但這些地方也有 JR 山手線車站，實際上您可能還是會搭 JR。",
  },
  {
    title: "出發前先在網路上購買",
    desc: "東京地下鐵官方頁面可線上購買一般車票，或傳送到手機的 QR Code 版。Klook 也販售相同的周遊卡，可透過中文介面結帳；所選日期的商品頁面會寫明是用 QR Code 搭乘，還是要領取車票，以及在哪裡領取。",
  },
  {
    title: "仍然準備一張 IC 卡",
    desc: "即使有周遊卡，搭 JR、巴士或在便利商店付款時仍需要 Suica 或 PASMO。在東京，沒有人只靠地鐵周遊卡作為唯一的交通票券，同時準備周遊卡與 IC 卡是一般的做法。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年東京地鐵券多少錢？",
    a: `成人 24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000；6–11 歲兒童為 ¥500、¥750、¥1,000。東京地下鐵與都營地下鐵於 2026 年 3 月 14 日將票價由 ¥800、¥1,200、¥1,500 調整為目前的票價，因此寫著 ¥800 的舊攻略已經過時。${CHECKED}於 tokyometro.jp 確認。`,
  },
  {
    q: "東京地鐵 72 小時券從什麼時候開始計算？",
    a: `從首次通過驗票閘門時開始計算，不是購買時，也不是午夜。東京地下鐵從首次進站起算 72 小時，因此週一 14:00 首次使用的車票可用到週四 14:00；24 小時券與 48 小時券也一樣。例外是載入 PASMO 的 IC 版票券，此版本僅販售給 smartEX 與 Express 預約服務的使用者，從購買時開始計算。${CHECKED}於 tokyometro.jp 確認。`,
  },
  {
    q: "東京地鐵券兒童票多少錢？",
    a: `成人的半價：6–11 歲（12 歲但仍就讀小學也算兒童）24 小時 ¥500、48 小時 ¥750、72 小時 ¥1,000。每位付費乘客最多可免費攜帶 2 名尚未就讀小學的 1–6 歲幼兒，未滿 1 歲免費。${CHECKED}於 tokyometro.jp 確認。`,
  },
  {
    q: "東京地鐵券可以搭 JR 嗎？",
    a: "不行。只能搭東京地下鐵與都營地下鐵全線，因此 JR（包括山手線與成田特快 N'EX）、私鐵與巴士都要另外付費。這些區間請用 Suica 或 PASMO 付款；若要從東京搭 JR 去近郊一日遊，JR 東日本另有 JR東京廣域周遊券，連續 3 天 ¥16,000。",
  },
  {
    q: "可以在成田機場或羽田機場買東京地鐵券嗎？",
    a: `可以。東京地下鐵的販售地點清單列出成田機場第 1、第 2 航廈 1 樓入境大廳，以及羽田機場第 3 航廈 2 樓的京急旅遊服務中心與東京觀光服務中心；在日本購買時會查驗護照。從機場前往市區的列車或巴士不在周遊卡的適用範圍內，所以才有搭配 Skyliner 或利木津巴士的套票。${CHECKED}確認。`,
  },
];

const moreQuestions = [
  {
    q: "東京地鐵搭一次多少錢？",
    a: `東京地下鐵成人單程依距離而定，使用 Suica 或 PASMO 等 IC 卡為 ¥178–¥324，紙本車票為 ¥180–¥330，兒童約半價。東京市中心的短程地鐵車程大多落在前兩個車資區間：¥178 或 ¥209。都營地下鐵則採用不同的票價。依東京地下鐵票價表，${CHECKED}確認。`,
  },
  {
    q: "要買實體車票還是 QR Code 版？",
    a: "東京地下鐵官網兩種都有販售：一般的東京地鐵券，以及購買多張時可分送到多支手機的 QR Code 版。自 2026 年 3 月 25 日起，QR Code 版可直接在東京地下鐵與都營地下鐵進站，使用同一支手機即可完成購票及進站。兩者的使用期限與價格相同。",
  },
  {
    q: "東京地鐵券可以去東京晴空塔嗎？",
    a: "可以。晴空塔就在押上站上方，押上站為東京地下鐵半藏門線與都營淺草線的車站，因此搭乘區間在周遊卡範圍內。淺草站也在都營淺草線上，與押上站相距兩站，所以淺草寺與晴空塔很適合安排在同一天遊覽。",
  },
  {
    q: "有更便宜的東京地鐵周遊卡嗎？",
    a: `東京地下鐵 24 小時車票較便宜，成人 ¥700（兒童 ¥350），但只能搭東京地下鐵 9 條路線，不能搭都營的 4 條路線；大江戶線、淺草線、新宿線都屬於都營。東京地下鐵與都營地下鐵共通一日券為 ¥1,100（2026 年 3 月 14 日前為 ¥900），以一天計算而非 24 小時，所以符合購買資格的旅客，選 ¥1,000 的東京地鐵券較划算。價格依 tokyometro.jp，${CHECKED}確認。`,
  },
  {
    q: "東京地鐵券可以搭都營大江戶線與淺草線嗎？",
    a: "可以。官方頁面寫明可搭乘東京地下鐵與都營地下鐵全線，而大江戶線、淺草線、三田線、新宿線就是都營的 4 條路線。這也是與只能在東京地下鐵路網使用的東京地下鐵 24 小時車票最大的差別。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(tokyoSubwayTicketSameDayPrep[0], LOCALE, {
    label: "東京觀光巴士一日遊",
    ctaLabel: "查看東京一日遊 →",
    why: "由導遊帶您走訪皇居外苑、淺草與晴空塔，適合不想自行規劃地鐵轉乘路線的行程。行程須依出發日期預訂，請在啟用周遊卡前先確認日期。",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[1], LOCALE, {
    label: "京成 Skyliner 車票",
    ctaLabel: "查看 Skyliner 車票 →",
    why: "周遊卡不適用於機場列車。Skyliner 從成田開到上野，抵達上野後，可搭乘銀座線或日比谷線，首次啟用周遊卡。",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[2], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "QR Code 版東京地鐵券儲存在手機中，所以從入境大廳起就需要行動數據，不能等到飯店才連 Wi-Fi。",
  }),
];

const sameTripTours = [
  withKlookLocale(fujiDayTour, LOCALE, {
    title: "東京出發富士山一日遊",
    desc: "搭巴士前往富士山五合目、河口湖與忍野八海，當天晚上回到東京",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, LOCALE, {
    title: "新宿夜間美食導覽：回憶橫丁、歌舞伎町與黃金街",
    desc: "入夜後走訪回憶橫丁、歌舞伎町與黃金街的 3 小時團體步行導覽，在 3 家在地餐廳品嚐美食，並在黃金街的居酒屋小酌一杯",
  }),
];

const bundleTours = [
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "東京地鐵 24 小時券 + TOKYO CITY VIEW 門票",
    desc: "24 小時地鐵周遊卡與六本木新城觀景台門票的套票",
  }),
  withKlookLocale(naritaBusSubwayCombo, LOCALE, {
    title: "成田機場巴士 + 箱根周遊券或東京地鐵 24 小時券",
    desc: "機場利木津巴士車票搭配地鐵周遊卡或箱根周遊券的套票",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "東京觀光巴士一日遊",
    desc: "附多語語音導覽，遊覽皇居外苑、淺草與東京晴空塔的導覽行程",
  }),
];

/** Same three cards as the English page's tokyoSubwayTicketSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrep[0], kind: "一日遊" },
  {
    label: sameTripTours[0].title,
    kind: "近郊一日遊",
    why: sameTripTours[0].desc,
    ctaLabel: "查看富士山一日遊 →",
    url: sameTripTours[0].url,
  },
  {
    label: sameTripTours[1].title,
    kind: "夜間導覽",
    why: sameTripTours[1].desc,
    ctaLabel: "查看新宿夜間導覽 →",
    url: sameTripTours[1].url,
  },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京地鐵券" }];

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

export default function ZhTwTokyoSubwayTicketPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle} style={{ fontWeight: 600 }}>2026 年 3 月 14 日起的票價、Tokyo Subway Ticket 是否划算、搭幾次才划算，以及與 Suica、JR東京廣域周遊券的比較</p>
          <p className={styles.heroSubtitle}>
            從首次進站起 24、48 或 72 小時內，可無限次搭乘東京地下鐵與都營地下鐵全線；2026 年 3 月調漲後，成人票價為
            ¥1,000、¥1,500 或 ¥2,000。介紹在成田機場、羽田機場或 Bic Camera 購票的方式，以及東京 2、3、4、5、7 天行程該選哪一種。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價", "計算搭幾次才划算"].map((t) => (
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
            東京地鐵券（Tokyo Subway Ticket）是東京地下鐵與都營地下鐵推出的旅客專用地鐵周遊卡，自 2026 年 3 月 14 日起成人{" "}
            <strong>24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000</strong>（兒童 ¥500／¥750／¥1,000），調漲前為
            ¥800、¥1,200、¥1,500。72 小時券每天約 ¥667，若每趟搭乘 12 公里以上的路段（IC 卡每次 ¥252），
            <strong>每天搭乘 3 次</strong>就划算；若為短程路段（每次 ¥178），則每天搭乘 4 次就划算。可搭東京地下鐵 9 條路線與都營地下鐵 4
            條路線全線，但不能搭 JR、私鐵與巴士。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近查核：{LAST_CHECKED}，依據{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">東京地下鐵 Tokyo Subway Ticket 官方頁面</a>、
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026 年 1 月 30 日東京地下鐵與都營票價調整公告</a>與
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">東京地下鐵票價表</a>。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            在 Klook 查看東京地鐵券可預訂日期 →
          </KlookLink>
        </section>

        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>24 小時</p>
                <p className={styles.verdictStatValue}>成人 ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>72 小時</p>
                <p className={styles.verdictStatValue}>成人 ¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>是否划算</p>
                <p className={styles.verdictStatValue}>72 小時券每天 3–4 次</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>可搭 JR？</p>
                <p className={styles.verdictStatValue}>不可</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>¥2,000 的 72 小時券平均每天約 ¥667，每天搭乘 4 次東京地下鐵短程路段，車資就會超過這個金額，因此通常都划算。¥1,000 的
              24 小時券須在 24 小時內搭乘 5–6 次，對多數旅客來說，這代表當天行程相當緊湊。有效期間自首次使用起算，而非購買時起算。兩種票券皆不適用於
              JR，所以不能搭山手線。票價與車資於{CHECKED}查核。
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看東京地鐵券 →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <KlookSameDayCards heading="東京行程可一起預訂的項目" cards={sameDayCards} />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>東京地鐵券多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人 24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000，兒童半價。周遊卡適用於
            <strong>東京地下鐵與都營地下鐵全線</strong>；東京地下鐵與都營地下鐵由不同業者營運、分別計費，所以這一點很重要。
          </p>
          <Table head={["票券", "成人", "兒童", "平均每日費用", `${PRICE_CHANGE}前`, "路線", "購買地點"]}>
            <tr>
              <td colSpan={7} style={{ fontSize: "0.9rem" }}>
                <strong>不確定該選哪一種時，就選 72 小時券：</strong>¥2,000 每天約 ¥667，每天搭 4 次東京地下鐵短程區間就超過這個金額。24
                小時券須在 24 小時內搭乘 5–6 次才划算。
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td style={{ fontSize: "0.88rem" }}>東京地下鐵 + 都營地下鐵全線（不含 JR）</td>
                <td style={{ fontSize: "0.88rem" }}>成田機場／羽田機場售票櫃檯、東京地下鐵車站、Bic Camera；線上（官方或 Klook）</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近查核：{LAST_CHECKED}。成人與兒童票價依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">東京地下鐵 Tokyo Subway Ticket 官方頁面</a>；調漲前的票價依
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026 年 1 月 30 日東京地下鐵與都營公告</a>
            ，新票價自 2026 年 3 月 14 日起實施。平均每日費用為本站換算，並非官方公布的數字。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            在 Klook 查看所選日期的東京地鐵券價格 →
          </KlookLink>

          <h3 style={h3Style}>兒童票多少錢？幾歲算兒童？</h3>
          <Table head={["票價類別", "年齡", "票價"]}>
            {ageRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ages}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            年齡區分依東京地下鐵各年齡層的票價頁面，{CHECKED}確認。6 歲但尚未就讀小學，仍算幼兒。
          </p>
        </section>

        {/* 72-hour */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>72 小時</span>
          <h2 className={styles.sectionTitle}>東京地鐵 72 小時券多少錢？</h2>
          <p className={styles.bodyText}>
            <strong>成人 ¥2,000、兒童 ¥1,000</strong>，2026 年 3 月 14 日前為 ¥1,500 與 ¥750。分攤到 3 天每天約 ¥667，相較
            24 小時券一張 ¥1,000，是三種票券中平均每日費用最低的。
          </p>
          <p className={styles.bodyText}>
            72 小時有效期間自首次通過驗票閘門起算，而非購買時起算，因此週一 14:00 首次使用的車票可用到週四 14:00。東京地下鐵日文頁面寫明，可購買的張數以停留天數為上限，在日本購買時會查驗護照。票價依
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 官方頁面</a>，{CHECKED}確認。
          </p>
        </section>

        {/* 24-hour destinations (C01, 9 Dec 2026), same table as the English page */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>24 小時</span>
          <h2 className={styles.sectionTitle}>東京地鐵券 24 小時能去哪些地方？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            淺草、晴空塔、上野、秋葉原、銀座、築地、六本木、澀谷、原宿、新宿等東京熱門景點，幾乎都在東京 Metro 或都營地鐵站旁。一張 24 小時券（¥1,000）就足夠走完東線（淺草 → 晴空塔 → 上野 → 秋葉原）或西線（明治神宮 → 澀谷 → 新宿）；往台場的百合海鷗線與 JR 山手線不包含在內。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點","車站","路線"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>24 小時內：東線（淺草、晴空塔、上野、秋葉原）或西線（明治神宮、澀谷、新宿），晚上去銀座或六本木——全程搭 Metro 與都營地鐵。</strong>
                    </td>
                  </tr>
                  {[
                    ["淺草寺（淺草）", "Asakusa", "Tokyo Metro Ginza Line, Toei Asakusa Line"],
                    ["東京晴空塔", "Oshiage", "Tokyo Metro Hanzomon Line, Toei Asakusa Line"],
                    ["上野公園與博物館", "Ueno", "Tokyo Metro Ginza / Hibiya lines"],
                    ["秋葉原", "Akihabara", "Tokyo Metro Hibiya Line"],
                    ["銀座", "Ginza", "Tokyo Metro Ginza / Marunouchi / Hibiya lines"],
                    ["築地場外市場", "Tsukiji / Tsukijishijo", "Tokyo Metro Hibiya Line / Toei Oedo Line"],
                    ["六本木之丘", "Roppongi", "Tokyo Metro Hibiya Line, Toei Oedo Line"],
                    ["明治神宮與原宿", "Meiji-jingumae", "Tokyo Metro Chiyoda / Fukutoshin lines"],
                    ["澀谷十字路口", "Shibuya", "Tokyo Metro Ginza / Hanzomon / Fukutoshin lines"],
                    ["新宿", "Shinjuku / Shinjuku-sanchome", "Tokyo Metro Marunouchi Line, Toei Shinjuku / Oedo lines"],
                  ].map(([sight, station, lines]) => (
                    <tr key={sight}>
                      <td className={styles.tdProvider}>{sight}</td>
                      <td style={{ fontSize: "0.88rem" }}>{station}</td>
                      <td style={{ fontSize: "0.88rem" }}>{lines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：{LAST_CHECKED}。適用路線（東京 Metro 與都營地鐵全線）見{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">東京地鐵券官方頁面</a>，車站與路線依東京 Metro 與都營地鐵路線圖。
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>東京地鐵券划算嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            以地鐵為主的行程，72 小時券大多划算；24 小時券只有在行程緊湊、搭乘次數多的日子才划算。下表計算用 IC 卡按次付費時要搭幾次，累計車資才會超過周遊卡價格。
          </p>
          <Table head={["票券（成人）", "以 ¥178（1–6 公里）計算", "以 ¥209（7–11 公里）計算", "划算所需搭乘次數"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            周遊卡價格與東京地下鐵 IC 卡車資於{CHECKED}在 tokyometro.jp 確認。次數為周遊卡價格除以單次車資後無條件進位。都營地下鐵採用不同的票價，未納入本表計算。
          </p>

          <h3 style={h3Style}>每天搭幾次，東京地鐵券才比較便宜？</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            長程路段搭 3 次、短程路段搭 4 次就划算。下表把每天的搭乘次數乘上各距離區間的成人 IC 卡車資，再與 72 小時券的每日 ¥667、24 小時券的 ¥1,000 比較。
          </p>
          <Table head={["每天搭乘次數", "¥178（1–6 公里）", "¥209（7–11 公里）", "¥252（12–19 公里）", "較便宜的選擇"]}>
            <tr>
              <td colSpan={5} style={{ fontSize: "0.9rem" }}>
                <strong>72 小時券：每天搭乘 3 次 12 公里以上的路段，或 4 次短程路段就划算；24 小時券：4–6 次。</strong>
              </td>
            </tr>
            {perDayRows.map((row) => (
              <tr key={row.rides}>
                <td className={styles.tdProvider}>{row.rides}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.long}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近查核：{LAST_CHECKED}。車資依東京地下鐵
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">一般車票票價頁面</a>（IC 卡 1–6 公里 ¥178、7–11 公里
            ¥209、12–19 公里 ¥252）；周遊卡價格依
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 頁面</a>。合計由本站依搭乘次數計算。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            透過 Klook 購買東京地鐵券 →
          </KlookLink>

          <KlookTripPrep
            label="搭配預訂"
            heading="適合搭配東京地鐵券預訂的項目"
            headingLevel={3}
            intro="周遊卡只涵蓋地鐵。機場列車、導覽一日遊，以及 QR Code 版需要的行動數據，都要另外準備；一日遊依日期販售，出發前請在各商品頁面確認可預訂名額與取消規定。"
            items={tripPrep}
          />

          <h3 style={h3Style}>不用周遊卡，單次搭乘要多少錢？</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            以下為東京地下鐵公布的各距離區間單程車資。IC 卡欄是 Suica 或 PASMO 扣款的金額，各區間的 IC 卡車資皆比紙本車票略低。
          </p>
          <Table head={["距離", "成人 IC 卡", "成人紙本車票", "兒童 IC 卡"]}>
            {fareRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td className={styles.tdPrice}>{row.ic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.paper}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            東京市中心的地鐵車程大多落在前兩個車資區間，每趟車資可估為 ¥178–¥209。每天約 ¥667 的 ¥2,000 72 小時券，每天搭 4 次短程就比較便宜；每次外出若轉乘兩、三次，就很容易達到這個次數。較便宜的東京地下鐵 24 小時車票（¥700）只能搭東京地下鐵路網，所以只有當天完全不搭都營地下鐵時，才值得拿來比較。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            車資於{CHECKED}依東京地下鐵票價表確認；成人車資含 ¥10 無障礙設施費。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            在 Klook 查看東京地鐵券可預訂日期 →
          </KlookLink>
        </section>

        {/* Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>東京地鐵券、Suica、JR東京廣域周遊券，該買哪一個？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            在東京市區主要搭乘地鐵時，選東京地鐵券：只需 ¥2,000，即可搭乘東京地下鐵與都營地下鐵 3 天。每天只搭 2–3 次，或以 JR 山手線為主的日子，Suica 或 PASMO 較划算。¥16,000 的
            <Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR東京廣域周遊券
            </Link>
            用途不同，適合搭乘 JR 前往日光、輕井澤等地的一日遊，完全不適用於東京地下鐵與都營地下鐵。
          </p>
          <Table head={["票券", "成人價格", "路線", "使用期限", "購買資格", "購買地點"]}>
            <tr>
              <td colSpan={6} style={{ fontSize: "0.9rem" }}>
                <strong>建議：</strong>2–3 天搭東京地下鐵 + 都營 → 東京地鐵券；只搭東京地下鐵的一天 → 東京地下鐵 24 小時車票；以
                JR 為主或搭乘次數少 → Suica／PASMO；3 天內安排 2 次以上搭乘 JR 的近郊一日遊 → JR東京廣域周遊券。
              </td>
            </tr>
            {compareRows.map((row) => (
              <tr key={row.name}>
                <td className={styles.tdProvider}>{row.name}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lines}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近查核：{LAST_CHECKED}。資料來源（東京地下鐵）：
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket</a>、
            <a href={OFFICIAL_1DAY} target="_blank" rel="noopener">東京地下鐵 24 小時車票與共通一日券</a>、
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">單程車資</a>；JR 東日本：
            <a href={JR_WIDE} target="_blank" rel="noopener">JR東京廣域周遊券</a>。共通一日券在 2026 年 3 月 13 日前為 ¥900。旅客如何使用 Suica 與 PASMO，請看
            <Link href="/zh-tw/guides/transport/ic-cards-japan">日本 IC 卡攻略</Link>；JR 周遊卡是否划算，請看
            <Link href="/zh-tw/guides/transport/tokyo-wide-pass">JR東京廣域周遊券攻略</Link>。
          </p>
        </section>

        {/* Itinerary length */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依行程天數</span>
          <h2 className={styles.sectionTitle}>東京 2、3、4、5、7 天行程，該買哪一種東京地鐵券？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            依搭地鐵的天數選擇，而不是整趟旅程的天數：市區 2 天選 48 小時券，3–4 天選 72 小時券；行程加入東京近郊一日遊後，改用 72 小時券加 IC 卡。周遊卡只能在地鐵路網使用，即使您離開東京前往近郊，有效期間仍會持續計算。
          </p>
          <Table head={["行程天數", "票券", "原因", "每日行程"]}>
            <tr>
              <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                <strong>基本原則：</strong>2 天 → 48 小時券；3–4 天 → 72 小時券；5 天以上且有一日遊 → 市區觀光日用 72 小時券（或
                24 小時券），其他日子用 IC 卡。
              </td>
            </tr>
            {tripLengthRows.map((row) => (
              <tr key={row.days}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                <td style={{ fontSize: "0.88rem" }}>
                  <Link href={row.href}>{row.label}</Link>
                </td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近查核：{LAST_CHECKED}。價格與首次進站起算的規則依
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 官方頁面</a>；每日行程為本站的行程攻略。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <Link href="/guides/attractions/tokyo-2-day-itinerary">東京 2 天行程（英文）</Link>以一張 48 小時券規劃，
            <Link href="/guides/attractions/tokyo-3-day-itinerary">東京 3 天行程（英文）</Link>以一張 72 小時券規劃。
            <Link href="/guides/attractions/tokyo-4-day-itinerary">東京 4 天行程（英文）</Link>在第 1 天啟用 72 小時券，用到第 4 天上午；
            <Link href="/guides/attractions/tokyo-5-day-itinerary">東京 5 天行程（英文）</Link>只在市區觀光的日子使用周遊卡；
            <Link href="/guides/attractions/tokyo-7-day-itinerary">東京 7 天行程（英文）</Link>因為一日遊夾在中間，在地鐵搭得多的日子使用 24 小時券。
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購買地點</span>
          <h2 className={styles.sectionTitle}>東京地鐵券在哪裡買？機場、Bic Camera，還是 Klook 憑證？</h2>
          <p className={styles.bodyText}>
            可在成田或羽田機場入境大廳的售票櫃檯、東京地下鐵定期券售票處與旅遊服務中心、12 家 Bic Camera 門市購買，或出發前在網路上購買。依東京地下鐵的販售地點清單，在日本購買時會查驗護照；官網線上販售一般車票及 QR Code 版，QR Code 版可分別傳送至多支手機。
          </p>
          <Table head={["地點", "東京地下鐵清單上的販售處"]}>
            <tr>
              <td colSpan={2} style={{ fontSize: "0.9rem" }}>
                <strong>最簡單的方式：</strong>出發前在網路上購買，或在成田、羽田入境的售票櫃檯出示護照購買。
              </td>
            </tr>
            {salesRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近查核：{LAST_CHECKED}，依東京地下鐵
            <a href={SALES_LIST} target="_blank" rel="noopener">販售地點清單（PDF）</a>與
            <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket 頁面</a>。各櫃檯的營業時間不同，各車站櫃檯的營業時間已列於清單中。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            自 2026 年 3 月 25 日起，QR Code 版可直接在東京地下鐵與都營地下鐵進站，使用同一支手機即可完成購票及進站。透過 Klook 購買時，所選日期的商品頁面會寫明是用 QR Code 搭乘，或須將憑證兌換成車票，以及兌換地點。東京地下鐵的清單也寫明，在 Bic Camera 與 Sofmap 出示東京地鐵券，購買免稅家電時可再享最高 7% 折扣，部分商品除外。
          </p>
          <p className={styles.bodyText}>
            搭機抵達時，從機場前往市區的路段不適用周遊卡。東京地下鐵的機場交通頁面列出包含這段交通的套票：成田出發有京成 Skyliner & Tokyo Subway Ticket 與 Limousine & Subway Pass，羽田出發有 Limousine & Subway Pass。
            <Link href="/guides/transport/tokyo-airport-limousine-bus">東京機場利木津巴士攻略（英文）</Link>整理了套票所含的巴士資訊（各路線票價與班次時間），
            <Link href="/guides/transport/skyliner-vs-nex">Skyliner 與 N&apos;EX 比較（英文）</Link>說明哪一種機場列車適合您住宿地點附近的車站，
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer">成田機場到東京交通比較</Link>則比較進市區的各種路線（最便宜的京成本線到京成上野 ¥1,060）。
          </p>
          <h3 style={h3Style}>誰可以購買東京地鐵券？</h3>
          <p className={styles.bodyText}>
            外國旅客，以及居住在東京、神奈川、埼玉、千葉、茨城、栃木、群馬、山梨以外地區的日本居民。外國旅客在日本購買時，須出示護照以確認短期停留資格，請帶護照到售票櫃檯。
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            透過 Klook 購買東京地鐵券 →
          </KlookLink>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            QR Code 版地鐵券存在手機裡，從入境大廳就需要行動數據。出發前在台灣安裝的日本 eSIM，7 天 10 GB 的價格與 docomo、SoftBank 線路比較在{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>。
          </p>
        </section>

        <KlookTourPicks
          heading="同一趟旅程可一起預訂"
          intro="以下兩項東京行程在熱門日期容易售罄：一整天的近郊一日遊，以及新宿的夜間美食步行導覽。請查看您所選日期的商品頁面。"
          tours={sameTripTours}
        />

        <BookingEsimCard lead="用 QR Code 版搭地鐵？抵達前先準備好行動數據。" />

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>不包含的路線</span>
          <h2 className={styles.sectionTitle}>東京地鐵券可以搭 JR 嗎？</h2>
          <p className={styles.bodyText}>
            不行。只能搭東京地下鐵與都營地下鐵，所以包括山手線在內的 JR 與私鐵都要另外付費。在東京旅遊時，這個差別影響很大：連接澀谷、新宿、品川、東京、上野的山手線是 JR，中央線與總武線也是 JR。西武池袋線則是私鐵，如果您持有
            <Link href="/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets">東京哈利波特影城門票</Link>
            ，要特別注意交通路線：周遊卡不適用於池袋到豐島園的西武線，但從新宿到同一站的都營大江戶線則可使用。豐洲也一樣：周遊卡可搭到有樂町線豐洲站，從那裡步行 10 分鐘到 teamLab Planets，但不適用於前往新豐洲的百合海鷗號；步行路線與各日期票價請看
            <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets">teamLab Planets 門票</Link>。
          </p>
          <p className={styles.bodyText}>
            只搭 JR 的區間，請用 Suica 或 PASMO 支付單程車資；該選哪一張，請看
            <Link href="/zh-tw/guides/transport/ic-cards-japan">Suica 與 PASMO 比較</Link>。許多 JR 車站附近步行即可抵達地鐵站，付 JR 車資前，先用地圖 App 查地鐵路線。如果您的行程以山手線而不是地鐵為主，
            <Link href="/zh-tw/guides/transport/tokyo-transportation">東京交通攻略</Link>說明 JR、東京地下鐵與都營地下鐵各自涵蓋的範圍。
          </p>
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>使用期限</span>
          <h2 className={styles.sectionTitle}>24 小時券是從購買時還是首次使用時開始計算？</h2>
          <p className={styles.bodyText}>
            從首次使用時開始。依官方頁面，有效期間自開始搭乘起算 24、48 或 72 小時，不是從購買時起算，也不是按日期計算，所以若於 15:00 首次使用 24 小時券，可用到隔天 15:00。
          </p>
          <p className={styles.bodyText}>
            因此 72 小時券適合 4 天 3 夜的行程：例如抵達後 14:00 第一次搭地鐵，就能用到第 4 天 14:00，連最後一天上午也包含在內。
            <Link href="/guides/attractions/tokyo-3-day-itinerary">東京 3 天行程（英文）</Link>示範市區 3 天怎麼安排；若是
            <Link href="/guides/attractions/tokyo-5-day-itinerary">東京 5 天行程（英文）</Link>，請在地鐵搭得最多的 3 天使用周遊卡，其他日子用 IC 卡付費。每天要安排哪些景點，請看
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo">東京自由行景點</Link>。
          </p>
        </section>

        {/* Who for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>選哪一種</span>
          <h2 className={styles.sectionTitle}>該買 24、48 還是 72 小時券？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to decide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>怎麼決定要買哪一種票？</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            東京地下鐵、都營地下鐵與 JR 各自涵蓋的範圍，以及什麼情況下 IC 卡比周遊卡划算，請看
            <Link href="/zh-tw/guides/transport/tokyo-transportation">東京交通費用攻略</Link>與
            <Link href="/zh-tw/guides/transport/ic-cards-japan">日本 IC 卡攻略</Link>。若從成田或羽田入境，
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer">成田機場到東京交通</Link>攻略整理了前往市區的路線，其中幾種可與這張周遊卡搭配成套票。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        {/* More questions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>更多問題</span>
          <h2 className={styles.sectionTitle}>東京地鐵券的其他問題</h2>
          {moreQuestions.map((item) => (
            <div key={item.q}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.25rem", marginBottom: "0.4rem" }}>
                {item.q}
              </h3>
              <p className={styles.bodyText}>{item.a}</p>
            </div>
          ))}
        </section>

        <KlookTourPicks
          heading="包含同一張周遊卡的套票"
          intro="Klook 販售可單獨購買的周遊卡，也有搭配機場交通或觀景台的套票。如果兩項本來就都要買，選擇套票可以一次結帳。"
          tours={bundleTours}
        />
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
          周遊卡還是觀光巴士？半日導覽行程的費用比這張 3 天票券還高，但不需要自己規劃路線。
          <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>
            東京觀光巴士攻略（英文）
          </Link>
          從費用與自由度比較 Hato Bus、Sky Hop Bus 與地鐵。
        </p>

        <Related
          items={[
            { href: "/guides/attractions/tokyo-sightseeing-bus-tour", title: "東京觀光巴士 2026：隨上隨下巴士與 Hato Bus 價格比較（英文）" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "東京 2 天行程（2026）：每日安排與該預訂什麼（英文）" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京 5 天行程（2026）：每日安排（英文）" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "東京機場利木津巴士 2026：票價、時刻與預訂（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京 3 天行程（2026）：該預訂什麼、依什麼順序（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
            { href: "/zh-tw/guides/attractions/tokyo-go-kart", title: "東京卡丁車價格 2026：各店費用與台灣駕照譯本" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
            { href: "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "東京哈利波特影城門票 2026：價格、套票與購票方式" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日遊（東京出發．2026）：行程怎麼選、五合目看什麼" },
            { href: "/zh-tw/guides/attractions/shibuya-sky-tickets", title: "澀谷SKY 門票（2026）：票價、最佳時段與預約方式" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3 天地鐵搭到飽，¥2,000</h2>
            <p className={styles.ctaBannerDesc}>
              如果您在東京的行程以東京地下鐵與都營為主，而不是山手線，72 小時券就是最划算的選擇。Klook 提供中文結帳介面，並可使用海外發行的信用卡。
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看東京地鐵券 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
