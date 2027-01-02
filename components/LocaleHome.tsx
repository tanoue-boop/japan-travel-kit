import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import { seoTags } from "./IntlSeo";
import { FaqList, breadcrumbJsonLd, faqJsonLd, type Crumb, type FaqItem } from "./IntlChrome";
import {
  BOOK_CARDS,
  BOOK_CARD_KEYS,
  CITY_HREFS,
  HUB_HREFS,
  POPULAR_HREFS,
  BookSection,
  CtaBand,
  HomeHero,
  HomeSection,
  PaperBand,
  RowGroup,
  StatsBand,
  TrustBand,
  type BookCard,
  type BookCardKey,
  type HomeRow,
} from "./HomeSections";
import { esimArticles } from "../lib/guides-esim";
import { transportArticles } from "../lib/guides-transport";
import { moneyArticles } from "../lib/guides-money";
import { attractionArticles } from "../lib/guides-attractions";
import { attractionPrices, latestChecked } from "../lib/attraction-prices";
import { itemListJsonLd } from "../lib/structured-data";
import {
  HOME_GROUP,
  JSONLD_LANG,
  LOCALE_HOME,
  editionGuideCount,
  editionPageCount,
  monthLabel,
  pagesIn,
  pairFor,
  routeOf,
  titleOf,
  type TranslatedLocale,
} from "../lib/i18n";

/**
 * The entry page of a translated edition — /zh-tw, /zh-cn, /ko and /th.
 *
 * Rebuilt 2026-11-01 (task jtk-20261101-A14) on the English home page's own layout.
 * Until then this was a text-only hero over a list of cards in the article stylesheet,
 * so choosing a language on the home page swapped the whole design and lost the
 * photograph. It now renders the same sections, in the same order, from the same
 * components (components/HomeSections.tsx): hero with the Kyoto photograph, "Book
 * before you fly", the stats band, Travel Guides, Browse by city, Popular Guides,
 * then Trust and the closing CTA. What differs is the words, and which links exist:
 *
 *   - Travel Guides holds this edition's translated pages, grouped as before (the
 *     group list is what keeps the page usable as editions grow), followed by the
 *     English category hubs, each marked as English — the old "not translated yet"
 *     section, folded in;
 *   - Browse by city and the booking block's "Read:" links go to this edition's page
 *     where it has one and to the English page, marked, where it does not;
 *   - Popular Guides lists only the popular guides this edition has translated;
 *   - the Klook links are the English page's own products, pointed at this edition's
 *     Klook locale (localizeKlookUrl), and carry this page's ad id via KlookLink;
 *   - the FAQ stays, between Popular Guides and Trust, because the page's FAQPage
 *     JSON-LD has to describe something visible.
 *
 * Added 2026-10-21 (task jtk-20261021-A04) to answer a plain complaint: there was no
 * way to choose a language from the site. The switch in the header only appeared on
 * the ten pages that had a translation, so a reader on the English home page, or on
 * any of the sixty-odd English-only articles, could not reach 繁體中文 at all. A
 * switch needs somewhere to point when the current page has no translation, and this
 * is it: one page per edition, listing every page that edition has, grouped the way
 * the English home page groups its categories, plus labelled links into the English
 * guides for everything that is not translated yet.
 *
 * All four editions are one component with four copy records, the same arrangement
 * Header, Footer and IntlChrome already use — the structure is identical and only the
 * words differ, and holding them side by side is what stops one edition quietly
 * drifting out of step with the others.
 *
 * Deliberately *not* a second copy of /zh-tw/guides/attractions. That page is the
 * ticket-topic hub: long body copy about why Japanese attractions sell out and how
 * the booking rules work. This one is the edition's directory — a short framing, then
 * the list — and it links to the hub as one of its cards.
 */

type Group = {
  /** Anchor id, so other pages can deep-link a group. */
  key: string;
  label: string;
  desc: string;
  /** Routes of this edition, in render order. */
  routes: string[];
};

type Copy = {
  /** The edition's name — the breadcrumb label. */
  eyebrow: string;
  /** H1: the first line, then the accent line. The <title> comes from lib/i18n.ts. */
  titleLines: [string, string];
  subtitle: string;
  desc: string;
  groups: Group[];
  blurbs: Record<string, string>;
  englishTitle: string;
  englishIntro: string;
  faq: FaqItem[];
  itemListName: string;
};

const COPY: Record<TranslatedLocale, Copy> = {
  // ── 繁體中文 ──────────────────────────────────────────────────────────────
  "zh-tw": {
    eyebrow: "繁體中文版",
    titleLines: ["日本旅遊實用指南（2026）：", "門票、交通、網卡"],
    subtitle: "哪些門票一定要先訂、海外旅客能用哪些購票管道，以及抵達日本當天的交通與上網。",
    desc:
      "Japan Travel Kit 繁體中文版：日本景點門票、東京迪士尼與日本環球影城預約規則、" +
      "富士山一日遊、成田機場交通與日本網卡。票價讀自官網並標示查核日期。",
    groups: [
      {
        key: "winter",
        label: "冬季旅遊",
        desc: "12 月到 2 月的雪祭、滑雪與雪猴：哪些要先訂，以及從哪裡出發。",
        routes: [
          "/zh-tw/guides/attractions/sapporo-snow-festival-tours",
          "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary",
          "/zh-tw/guides/attractions/hokkaido-winter-tours",
          "/zh-tw/guides/attractions/sapporo-ski-day-trip",
          "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo",
          "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
          "/zh-tw/guides/attractions/niseko-ski-tours",
          "/zh-tw/guides/attractions/niseko-lift-ticket",
          "/zh-tw/guides/attractions/furano-lift-ticket",
          "/zh-tw/guides/attractions/sapporo-teine-lift-ticket",
          "/zh-tw/guides/attractions/tomamu-ice-village",
          "/zh-tw/guides/attractions/zao-snow-monsters-tour",
          "/zh-tw/guides/attractions/hokkaido-7-day-itinerary",
          "/zh-tw/guides/attractions/japan-winter-itinerary",
          "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour",
          "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
          "/zh-tw/guides/attractions/tokyo-snow-day-trip",
          "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket",
          "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket",
          "/zh-tw/guides/attractions/shiga-kogen-lift-ticket",
          "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket",
          "/zh-tw/guides/attractions/where-to-stay-in-hakuba",
          "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket",
          "/zh-tw/guides/attractions/fujiten-lift-ticket",
          "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
          "/zh-tw/guides/attractions/shirakawago-winter-light-up",
        ],
      },
      {
        key: "tickets",
        label: "門票與景點",
        desc: "單一場館的入場券——東京的美術館與展望台，以及大阪的道頓堀遊船、梅田藍天大廈、大阪城天守閣與海遊館、富士山腳下的富士急樂園，以及廣島和平紀念資料館。",
        routes: [
          "/zh-tw/guides/attractions/japan-attraction-ticket-prices",
          "/zh-tw/guides/attractions/shibuya-sky-tickets",
          "/zh-tw/guides/attractions/tokyo-skytree-tickets",
          "/zh-tw/guides/attractions/tokyo-observation-decks",
          "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour",
          "/zh-tw/guides/attractions/teamlab-planets-tickets",
          "/zh-tw/guides/attractions/teamlab-borderless-tickets",
          "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets",
          "/zh-tw/guides/attractions/teamlab-kyoto-tickets",
          "/zh-tw/guides/attractions/dotonbori-river-cruise",
          "/zh-tw/guides/attractions/umeda-sky-building-tickets",
          "/zh-tw/guides/attractions/osaka-castle-tickets",
          "/zh-tw/guides/attractions/kenrokuen-garden-tickets",
          "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets",
          "/zh-tw/guides/attractions/osaka-attractions-pass",
          "/zh-tw/guides/attractions/fuji-q-highland-tickets",
          "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours",
        ],
      },
      {
        key: "parks",
        label: "主題樂園",
        desc: "東京迪士尼與日本環球影城：票種、快速通關，以及海外旅客如何購票。",
        routes: [
          "/zh-tw/guides/attractions/tokyo-disney-tickets",
          "/zh-tw/guides/attractions/tokyo-disneysea-tickets",
          "/zh-tw/guides/attractions/tokyo-disney-hotels",
          "/zh-tw/guides/attractions/usj-tickets-express-pass",
          "/zh-tw/guides/attractions/tokyo-joypolis-tickets",
          "/zh-tw/guides/attractions/sanrio-puroland-tickets",
          "/zh-tw/guides/attractions/hirakata-park-tickets",
          "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
        ],
      },
      {
        key: "daytrips",
        label: "一日遊",
        desc: "整天出城的行程，要選的是哪一條路線，而不是哪一張票。",
        routes: [
          "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo",
          "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo",
          "/zh-tw/guides/attractions/hakone-free-pass",
          "/zh-tw/guides/attractions/hakone-ryokan-private-onsen",
          "/zh-tw/guides/attractions/sagano-romantic-train-tickets",
          "/zh-tw/guides/attractions/kansai-area-pass",
          "/zh-tw/guides/attractions/amanohashidate-ine-day-trip",
          "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka",
          "/zh-tw/guides/attractions/japan-cherry-blossom-season",
          "/zh-tw/guides/attractions/kumano-kodo-tour",
        ],
      },
      {
        key: "cities",
        label: "城市與總覽",
        desc: "東京哪些要先訂票、哪些可以直接去、街頭卡丁車要帶哪些駕照，以及繁體中文版的門票總覽。",
        routes: [
          "/zh-tw/guides/attractions/things-to-do-tokyo",
          "/zh-tw/guides/attractions/tokyo-go-kart",
          "/zh-tw/guides/attractions/tea-ceremony-japan",
          "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo",
          "/zh-tw/guides/attractions/tokyo-sushi-making-class",
          "/zh-tw/guides/attractions/kyoto-tea-ceremony",
          "/zh-tw/guides/attractions",
        ],
      },
      {
        key: "prep",
        label: "行前準備",
        desc: "抵達日本當天就會用到的交通與手機上網：東京與新千歲機場到市區、東京與名古屋、大阪、京都之間的新幹線，以及日本 eSIM。",
        routes: [
          "/zh-tw/guides/transport/tokyo-airport-transfer",
          "/zh-tw/guides/transport/new-chitose-airport-to-sapporo",
          "/zh-tw/guides/transport/osaka-airport-transfer",
          "/zh-tw/guides/transport/haruka-vs-nankai-rapit",
          "/zh-tw/guides/transport/kansai-airport-to-kyoto",
          "/zh-tw/guides/transport/osaka-to-kyoto",
          "/zh-tw/guides/transport/osaka-transportation",
          "/zh-tw/guides/transport/skyliner-vs-nex",
          "/zh-tw/guides/transport/tokyo-transportation",
          "/zh-tw/guides/transport/sapporo-to-niseko-transfer",
          "/zh-tw/guides/transport/jr-pass-guide",
          "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen",
          "/zh-tw/guides/transport/tokyo-to-osaka-night-bus",
          "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen",
          "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen",
          "/zh-tw/guides/transport/tokyo-to-kyoto",
          "/zh-tw/guides/transport/kyoto-transportation",
          "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
          "/zh-tw/guides/transport/smartex-guide",
          "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online",
          "/zh-tw/guides/transport/osaka-metro-pass",
          "/zh-tw/guides/attractions/tokyo-subway-ticket",
          "/zh-tw/guides/transport/tokyo-wide-pass",
          "/zh-tw/guides/transport/jr-east-pass",
          "/zh-tw/guides/transport/hokuriku-arch-pass",
          "/zh-tw/guides/transport/kansai-wide-area-pass",
          "/zh-tw/guides/transport/kansai-hokuriku-area-pass",
          "/zh-tw/guides/transport/kintetsu-rail-pass",
          "/zh-tw/guides/transport/jr-kyushu-rail-pass",
          "/zh-tw/guides/transport/yufuin-no-mori-train",
          "/zh-tw/guides/transport/sunq-pass",
          "/zh-tw/guides/transport/hokkaido-rail-pass",
          "/zh-tw/guides/transport/sapporo-furano-area-pass",
          "/zh-tw/guides/transport/sapporo-to-furano",
          "/zh-tw/guides/transport/tokyo-to-hakuba",
          "/zh-tw/guides/transport/shirakawa-go-bus",
          "/zh-tw/guides/transport/ic-cards-japan",
          "/zh-tw/guides/esim/best-esim-japan",
          "/zh-tw/guides/esim/japan-airport-sim-cards",
          "/zh-tw/guides/esim/best-pocket-wifi-japan",
          "/zh-tw/guides/esim/japan-esim-unlimited",
          "/zh-tw/guides/esim/japan-esim-price-tracker",
          "/zh-tw/guides/esim/best-esim-japan-reddit",
          "/zh-tw/guides/esim/japan-esim-data-plans",
          "/zh-tw/guides/esim/how-to-set-up-esim-japan",
          "/zh-tw/guides/esim/sakura-mobile-review",
          "/zh-tw/guides/esim/airalo-japan-review",
          "/zh-tw/guides/money/japan-ski-travel-insurance",
          "/zh-tw/guides/money/best-travel-insurance-japan",
          "/zh-tw/guides/money/japan-travel-insurance",
          "/zh-tw/guides/money/japan-travel-budget",
          "/zh-tw/guides/money/currency-exchange-japan",
          "/zh-tw/guides/money/wise-vs-revolut-japan",
          "/zh-tw/guides/money/wise-card-japan",
          "/zh-tw/guides/money/contactless-payment-japan",
          "/zh-tw/guides/money/atms-in-japan",
          "/zh-tw/guides/money/best-travel-card-japan",
          "/zh-tw/guides/money/how-much-yen-to-bring-japan",
        ],
      },
    ],
    blurbs: {
      "/zh-tw/guides/attractions/sapporo-snow-festival-tours":
        "2027 年 2 月 4 日至 11 日，三個會場都免費。真正要先訂的是住宿與周邊一日遊。",
      "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary":
        "札幌雪祭行程攻略（2027 年 2/4–11）：3 天排好大通、電視塔與薄野冰雕，第 2 天去小樽雪燈之路（2/6–13），第 3 天 Tsudome 或滑雪。附交通、住宿區域與預訂時間。",
      "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo":
        "小樽一日遊從札幌出發：JR 快速 Airport 約 35 分鐘、單程 ¥800，不必預約。半天逛運河、堺町通與吃壽司，余市 Nikka 蒸餾所需預約，雪燈之路 2027 年 2 月 6 日至 13 日。",
      "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
        "旭山動物園一日遊攻略：門票成人 ¥1,000、國中生以下免費，冬季 10:30–15:30 開放（2026 年 11 月 11 日至 12 月 29 日、2027 年 1 月 2 日至 4 月 7 日，2 月 5–7 日夜間開放至 20:30）。札幌搭 JR 到旭川約 1 小時 30 分再轉巴士約 40 分鐘的交通方式，以及札幌出發、搭配美瑛青池的巴士行程。",
      "/zh-tw/guides/attractions/hokkaido-winter-tours":
        "札幌出發的 6 種冬季一日遊比較：旭山動物園企鵝散步（12 月下旬至 3 月中旬）與美瑛青池點燈、小樽、余市、滑雪與支笏湖冰濤祭，附跟團與搭 JR 比較及 2027 年冬季活動日期。",
      "/zh-tw/guides/attractions/sapporo-ski-day-trip":
        "札幌滑雪一日遊攻略：札幌手稻距市中心開車約 40 分鐘（2026 年 11 月 22 日開放），喜樂樂（Kiroro）與留壽都 11 月 28 日開放。手稻 1 日纜車票售票櫃檯 ¥9,800／線上購票 ¥8,800，附夜間滑雪、雪季日期與札幌出發行程比較。",
      "/zh-tw/guides/attractions/niseko-ski-tours":
        "新千歲機場接送、教練課、四大雪場怎麼選，以及從札幌出發的滑雪行程。",
      "/zh-tw/guides/attractions/niseko-lift-ticket":
        "Niseko United 全山通用 All Mountain Pass 旺季一日 ¥13,500、一般季 ¥12,600，Hirafu＋Hanazono 纜車票 ¥12,500。兒童票、夜間滑雪與線上購票。",
      "/zh-tw/guides/attractions/sapporo-teine-lift-ticket":
        "札幌市內的手稻滑雪場纜車票 2026-27：12 月 19 日至 3 月 7 日成人一日票售票櫃檯 ¥9,800、線上 ¥8,800，65 歲以上與 13–18 歲 ¥8,500，4–12 歲 ¥6,500，3 歲以下免費。夜間票 16:00–20:00 ¥3,900（線上 ¥2,900），以及札幌市區出發的巴士＋纜車票套票。",
      "/zh-tw/guides/attractions/furano-lift-ticket":
        "富良野滑雪場纜車票 2026-27：成人一日票一般季（12 月 5 日至 3 月 22 日）¥9,000，雪季初期與春季 ¥7,500，60 歲以上便宜 ¥500，小學生以下兒童免費。4 小時票 ¥8,200、夜間票 ¥3,100／¥3,900，SEIBU PRINCE CLUB 會員 ¥7,500，以及含纜車票的札幌出發滑雪巴士。",
      "/zh-tw/guides/attractions/tomamu-ice-village":
        "星野 TOMAMU 冰之村 2026-27：12 月 20 日至 3 月 10 日，每晚 17:00 至 22:00（最晚入場 21:30），當日來訪 ¥600，Tomamu The Tower、RISONARE Tomamu 住客免費。冰之飯店、冰之教堂 1 月 20 日起，以及從札幌（JR 約 100 分鐘，¥5,880）與新千歲機場出發的交通攻略。",
      "/zh-tw/guides/attractions/zao-snow-monsters-tour":
        "藏王樹冰一日遊 2026-27：樹冰 12 月至 3 月初、2 月最盛，藏王纜車來回山頂成人 ¥4,400（最後上行 16:00），從東京（山形新幹線約 2.5 小時＋巴士 ¥1,200）與仙台出發的交通，夜間點燈之旅，以及仙台出發一日遊與東京出發二日遊推薦。",
      "/zh-tw/guides/attractions/hokkaido-7-day-itinerary":
        "7 天每日行程，含周遊券怎麼算才划算，以及冬季要怎麼調整。",
      "/zh-tw/guides/attractions/shirakawago-winter-light-up":
        "白川鄉合掌村冬季點燈只有 2027 年 1 月 11、17、24、31 日四個晚上，17：30–19：30，完全預約制、當天不售票。比較名古屋、高山、金澤出發的點燈巴士，以及 12 月 1 日開賣的第二輪停車位。",
      "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
        "東京站搭上越新幹線直達最快 71 分鐘，可用 JR Pass。纜車票 ¥8,000，12 月 19 日開放滑雪，南區本季停業。",
      "/zh-tw/guides/attractions/tokyo-snow-day-trip":
        "Yeti 已開放，從新宿搭直達巴士 2 小時 30 分；富士天預計 12 月下旬、GALA湯澤 12 月 19 日開放。三處都有雪橇與玩雪區，玩雪一日遊最適合 12 月下旬以後。",
      "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket":
        "ABLE 白馬五龍滑雪場與白馬47共通纜車票，成人一日票售票櫃檯 ¥10,000、線上 ¥9,500，線上三日票 ¥25,000；線上早鳥票已於 12 月 15 日結束。13～22 歲青少年 ¥6,500 只在售票櫃檯販售；五龍是白馬可以夜間滑雪的區域。",
      "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket":
        "白馬八方尾根滑雪場 2026-27 成人一日票 12 月 25 日前 ¥6,400（初滑價延長），之後旺季 ¥9,800，春季 ¥6,400，6～17 歲半價。早鳥票已於 11 月 30 日結束；白馬山谷共通票一天 ¥11,100。",
      "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket":
        "白馬岩岳雪場 2026-27 成人一日票 12 月 25 日前 ¥5,500，之後線上預先購票 ¥6,800、售票櫃檯 ¥7,500，兒童 ¥4,300。早鳥票已於 12 月 13 日結束；雪季至 3 月 28 日。",
      "/zh-tw/guides/attractions/where-to-stay-in-hakuba":
        "白馬住宿推薦：第一次去又沒開車選八方（長野巴士 70 分鐘 ¥3,500 抵達八方巴士總站，免費 H 線接駁巴士 11 分鐘到纜車站），家庭選五龍／白馬47，晚上外出與多個雪場選 Echoland。Trip.com 2027 年 2 月 2～5 日飯店每晚 ¥21,151 起、日式旅館與民宿 ¥17,474 起；另列各區接駁巴士、住宿地圖與訂房時機。",
      "/zh-tw/guides/attractions/shiga-kogen-lift-ticket":
        "志賀高原 18 個滑雪場共通的纜車票，成人一日票售票處 ¥9,500、線上 ¥8,500，兒童 ¥4,000。雪季 2026 年 12 月 5 日至 2027 年 5 月 5 日，長野站東口急行巴士 ¥3,000。",
      "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket":
        "白馬栂池高原滑雪場 2026-27 成人一日票 ¥9,800、小學生 ¥7,000，季初與春季 ¥8,000。兩日票、半日票、初學者票，本季無夜間滑雪。",
      "/zh-tw/guides/attractions/fujiten-lift-ticket":
        "河口湖附近的富士山滑雪場，成人一日纜車票平日 ¥5,800、週末 ¥6,800。兒童雪地樂園入場費 ¥1,400，預計 2026 年 12 月下旬開放，河口湖站接駁車來回 ¥4,400。",
      "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
        "河口湖畔前往天上山公園的纜車，成人來回 ¥1,200、單程 ¥800。2026 年 12 月 7～17 日停駛，12 月至 2 月最後一班上行 16:20，Mt. Fuji Pass 不含纜車。",
      "/zh-tw/guides/attractions/japan-winter-itinerary":
        "12 天的冬季路線：東京、金澤、京都、大阪，以及 2 月的北海道版本。",
      "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour":
        "從東京出發看泡湯雪猴：一日遊、自行前往的交通與入苑資訊。",
      "/zh-tw/guides/attractions/japan-attraction-ticket-prices":
        "日本景點門票價格總表：東京鐵塔 ¥1,500、澀谷 SKY ¥2,700、teamLab ¥3,400 起、USJ ¥8,400–¥11,900、東京迪士尼 ¥8,900–¥12,400，以及東京、大阪、京都與其他地區共 73 處的官方票價、兒童票、現場購票與預約規則。",
      "/zh-tw/guides/attractions/shibuya-sky-tickets":
        "官方票價、為什麼日落時段最先售罄，以及海外信用卡刷不過時怎麼訂。",
      "/zh-tw/guides/attractions/tokyo-skytree-tickets":
        "350 公尺與 450 公尺怎麼選、套票為什麼比現場加購便宜，以及當天購票多 ¥500。",
      "/zh-tw/guides/attractions/tokyo-observation-decks":
        "澀谷 SKY、晴空塔、東京鐵塔與免費的東京都廳並排比較：成人線上 ¥2,700–¥3,400、¥1,800 起、¥1,500 與免費，附 12 月日落時間與最晚入場時間。",
      "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour":
        "東京觀光巴士 2026：SKY HOP BUS 敞篷雙層巴士 1 日券 ¥4,800、2 日券 ¥7,000，3 條路線 19 個站，從東京車站丸之內出發；哈多巴士（Hato Bus）英語導覽半日遊 ¥6,300、含午餐一日遊 ¥13,000～¥15,000，附冬季出團日。",
      "/zh-tw/guides/attractions/dotonbori-river-cruise":
        "とんぼり遊船的票價與班次、大阪周遊卡怎麼換票，以及同一條河上五種遊船比較。",
      "/zh-tw/guides/attractions/umeda-sky-building-tickets":
        "梅田藍天大廈空中庭園門票成人 ¥2,000，9:30–22:30 開放、不需預約。大阪周遊卡只在 15:00 前免費，附大阪日落時間表。",
      "/zh-tw/guides/attractions/osaka-castle-tickets":
        "天守閣成人 ¥1,200，9:00–18:00 開放、最後入場 17:30。城內另有御座船等 4 項收費設施，5 項合計 ¥5,200，持大阪周遊卡全部免費。",
      "/zh-tw/guides/attractions/kenrokuen-garden-tickets":
        "成人 ¥320、6～17 歲 ¥100，65 歲以上出示證件免費。10 月 16 日至 2 月底 8:00–17:00、最後入園 16:30，11 月至 2 月 6:00–7:45 可從蓮池門口與隨身坂口免費入園，12 月 31 日至 1 月 3 日免費開放。",
      "/zh-tw/guides/attractions/osaka-attractions-pass":
        "1 日 ¥3,500、2 日 ¥5,000，市區鐵路與巴士無限搭乘，約 40 處景點各免費入場一次。當天門票合計超過 ¥2,680 才划算，不含環球影城與海遊館，附 1 日與 2 日行程。",
      "/zh-tw/guides/attractions/teamlab-kyoto-tickets":
        "成人 ¥3,800（變動票價）、13～17 歲 ¥2,800、4～12 歲 ¥1,800，現場購票加 ¥200。9:00–21:00、最晚入場時間 19:30，從京都站八條東口步行 7 分鐘，¥12,000 的 Flexible Pass 只指定日期。",
      "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets":
        "成人 ¥1,800、6～15 歲 ¥500（浮動票價，現場加 ¥200），2027 年 1 月 31 日前 18:00–21:30、最後入場 20:30。2027 年 2 月 1～8 日休園，下雨照常開放，從御堂筋線長居站步行 10 分鐘。",
      "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets":
        "成人依日期 ¥2,700–3,200，電子票約 30 天前開賣、指定入場時段。再入館已於 2026 年 6 月停止，大阪周遊卡不適用，以及天保山的摩天輪與聖瑪麗亞號。",
      "/zh-tw/guides/attractions/fuji-q-highland-tickets":
        "免費入園，一日券成人依日期 ¥6,000–7,900，大型雲霄飛車每次 ¥2,000，搭 4 項以上買一日券較划算。另有含新宿來回巴士的 Toku-Q Pack 與優先券。",
      "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours":
        "和平紀念資料館成人門票 ¥200，只有 7:30–8:30 與傍晚時段需事先線上購票；公園與原爆圓頂館免費。Klook 導覽行程 2–5 小時，附開放時間與宮島一日遊。",
      "/zh-tw/guides/attractions/teamlab-planets-tickets":
        "豐洲 Planets 的票價、30 分鐘入場時段、涉水區適合穿什麼，以及和無界的比較。",
      "/zh-tw/guides/attractions/teamlab-borderless-tickets":
        "麻布台之丘的無界：浮動定價怎麼算、指定時段與 Flexible Pass 的差別。",
      "/zh-tw/guides/attractions/tokyo-disneysea-tickets":
        "東京迪士尼海洋成人一日護照依日期 ¥8,900–¥12,400，2 個月前日本時間 14:00 開賣。夢幻泉鄉不需另外買票，最便宜是 2027 年 1 月 6–8 日。",
      "/zh-tw/guides/attractions/tokyo-disney-tickets":
        "每張票都指定日期、門口完全不賣票。怎麼買，以及樂園與海洋怎麼選。",
      "/zh-tw/guides/attractions/tokyo-disney-hotels":
        "東京迪士尼周邊 25 間飯店：只有 6 間迪士尼飯店享有歡樂入園（樂園提早 15 分鐘），公認飯店在度假區內，好夥伴飯店在新浦安（接駁約 15 分鐘）。附羽田、成田利木津巴士停靠站與 4 個月前 11:00 開放訂房。",
      "/zh-tw/guides/attractions/usj-tickets-express-pass":
        "一律線上購票，超級任天堂世界需要指定入場時段。快速通關 4／7／8 怎麼挑。",
      "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
        "成人 ¥6,600–¥7,300、兒童 ¥4,000–¥4,400，依日期浮動，須指定日期與入場時段。官網與 Klook 比較、導覽與交通套票、售罄情況，以及從新宿搭都營大江戶線 20 分鐘到豐島園站。",
      "/zh-tw/guides/attractions/tokyo-joypolis-tickets":
        "入場券 ¥1,700、設施無限暢玩的通行證 ¥6,000，玩到第 5 項就回本。21 項設施中 13 項有身高限制。",
      "/zh-tw/guides/attractions/sanrio-puroland-tickets":
        "三麗鷗彩虹樂園一日護照現場 ¥3,900–¥6,900（依日期），線上 e-Passport 便宜 ¥100 且含入園預約。優先入場 PUROPASS ¥1,500，從新宿搭京王線約 30 分鐘。",
      "/zh-tw/guides/attractions/hirakata-park-tickets":
        "枚方公園（枚方遊樂園）在大阪與京都之間的京阪電車沿線，成人入園＋Free Pass 線上 ¥5,300、僅入園 ¥1,900。2026 年 12 月 1～4 日、7～11 日與 17 日休園，週末及 12 月 19 日起營業 10:00～20:00。",
      "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo":
        "四種行程比較：只去富士山，還是加上箱根、五合目是什麼，以及一天要多久。",
      "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo":
        "Busta新宿高速巴士 ¥2,200、約 1 小時 45 分，特急富士回遊 ¥4,200、1 小時 53 分。附依時間排的一天行程、忠靈塔與大石公園等 5 個景點，以及冬季日落時間。",
      "/zh-tw/guides/attractions/hakone-free-pass":
        "新宿出發 2 日券 ¥7,100，一天繞完箱根一圈就划算。浪漫特快另計，以及電子票與實體票怎麼選。",
      "/zh-tw/guides/attractions/hakone-ryokan-private-onsen":
        "箱根私人湯屋溫泉旅館 15 間，依強羅、箱根湯本、仙石原、蘆之湖比較。9 間所有客房附露天風呂，2 人附晚餐與早餐 ¥45,780～¥137,500，也整理包場溫泉。",
      "/zh-tw/guides/attractions/kansai-area-pass":
        "1 日 ¥2,700 起，含關西機場 HARUKA，不含新幹線。與關西廣域鐵路周遊券、ICOCA 比較，以及哪些行程划算。",
      "/zh-tw/guides/attractions/amanohashidate-ine-day-trip":
        "從京都搭特急「橋立號」2 小時 14 分、單程 ¥4,790，高速巴士 ¥3,400–3,900。伊根沒有鐵路，自由行要轉乘巴士約 1 小時；一日遊行程 9–11 小時，伊根灣遊覽船 ¥1,200。",
      "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka":
        "福岡出發由布院別府一日遊：跟團巴士 10–10.5 小時，Klook 約 US$44 起；搭由布院之森從博多到由布院 2 小時 12–21 分、單程 ¥6,130，每天只有 1 班開到別府。別府地獄 7 處共通觀覽券 ¥2,400，8:00–17:00。",
      "/zh-tw/guides/attractions/japan-cherry-blossom-season":
        "日本櫻花季 2027：日本氣象廳平年值東京 3 月 31 日、京都與大阪 4 月 4 日滿開；首份預測東京約 3 月 19 日開花、約 3 月 27 日滿開。附 8 個城市開花表、11 個賞櫻名所的門票與夜櫻，以及賞櫻一日遊。",
      "/zh-tw/guides/attractions/kumano-kodo-tour":
        "熊野古道一日遊攻略：大阪出發的導覽巴士一日遊約 10–12 小時 45 分鐘，或用兩天走完中邊路約 38 km。發心門王子到熊野本宮大社約 7 km、2–3 小時，附 5 個行程比較、各段難度與行李寄送方式。",
      "/zh-tw/guides/attractions/sagano-romantic-train-tickets":
        "京都嵐山小火車 1 個月前 00:00 開賣，單程 ¥880。12 月 29 日後冬季停駛，2027 年換新列車。",
      "/zh-tw/guides/attractions/things-to-do-tokyo":
        "真正會售罄的門票只有四、五種。哪些要提前訂，哪些可以當天再決定。",
      "/zh-tw/guides/attractions/tokyo-go-kart":
        "官方 12 月價目表每人 ¥5,000–¥25,000。需國際駕照，台灣旅客帶駕照＋日文譯本＋護照正本。",
      "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo":
        "東京武士體驗：淺草武士忍者博物館基本門票約 60 分鐘 ¥3,000（3 歲起），親子忍者體驗 ¥5,700，武士刀課程 ¥9,000 起、3 小時套裝 ¥14,000（10 歲起）；千駄谷 SAMURAI've 殺陣課程成人 ¥11,000。比較 7 種體驗的價格、時間、年齡與預訂時機。",
      "/zh-tw/guides/attractions/tokyo-sushi-making-class":
        "東京壽司製作體驗：Klook 上築地、淺草、新橋、東京鐵塔附近等 7 堂課程，1–3 小時、多數有英語人員，築地課程歡迎兒童；築地玉壽司官方價格每人 ¥11,000–¥27,500（含稅）。比較地區、時間與取消條款。",
      "/zh-tw/guides/attractions/tea-ceremony-japan":
        "東京茶道體驗：淺草、銀座、新宿、原宿 45–90 分鐘每人 ¥3,500–¥5,720，和服茶道在 Chazen ¥8,000（約 2 小時）。比較 10 個地點的時間、價格、和服與英語導覽，京都祇園也附在文中。",
      "/zh-tw/guides/attractions/kyoto-tea-ceremony":
        "京都茶道體驗：京都市區併桌 45–90 分鐘每人 ¥3,300–¥7,000（金閣寺、二年坂、祇園），包場 ¥7,700 起，和服茶道在 Maikoya 約 ¥7,000。比較 9 間茶室的時間、價格、和服與英文，另附宇治對鳳庵 ¥1,500。",
      "/zh-tw/guides/attractions":
        "繁體中文版的景點門票總覽：官方票價、預約方式與一日遊，依類別整理。",
      "/zh-tw/guides/transport/tokyo-airport-transfer":
        "從成田與羽田機場進市區的所有交通方式，比價格、時間與方便度，附 2026 年車資。",
      "/zh-tw/guides/transport/new-chitose-airport-to-sapporo":
        "JR 快速 Airport 到札幌 37 分鐘 ¥1,230、末班車 23:21，機場巴士約 70 分鐘 ¥1,500。12 月 11 日起的巴士新路線、計程車冬季加成，以及下雪天怎麼選。",
      "/zh-tw/guides/transport/osaka-airport-transfer":
        "到難波搭南海 Rapi:t 最快 34 分鐘 ¥1,410，到梅田搭 JR 快速 ¥1,210 或 HARUKA ¥1,900，利木津巴士 ¥1,400、伊丹機場 ¥650，以及深夜抵達的交通方式。",
      "/zh-tw/guides/transport/haruka-vs-nankai-rapit":
        "HARUKA 與南海 Rapi:t 比較：去京都搭 HARUKA（¥2,700，約 75 分鐘），去難波搭 Rapi:t（¥1,410，最快 34 分鐘）；天王寺 ¥1,600，大阪與新大阪 ¥1,900。JR Pass 只能搭 HARUKA，HARUKA 單程票須在出發前購買。",
      "/zh-tw/guides/transport/kansai-airport-to-kyoto":
        "關西機場到京都：HARUKA 約 75 分鐘 ¥2,700，最快也最便宜；利木津巴士約 1 小時 25–30 分鐘 ¥2,800，末班 23:20；八坂共乘接駁每人 ¥4,300。附末班車後的選擇與 ICOCA & HARUKA 停售說明。",
      "/zh-tw/guides/transport/osaka-to-kyoto":
        "大阪到京都四種直達電車比較：阪急 ¥410 約 43 分鐘最便宜，JR 新快速 ¥580 約 29 分鐘，京阪 ¥490 直達祇園四條，新幹線 13–15 分鐘。附 JR Pass 可否使用、京都下車車站與一日遊出發時間。",
      "/zh-tw/guides/transport/osaka-transportation":
        "大阪市區交通：地鐵單次 ¥190–¥390，梅田到難波 ¥240；一日券 Enjoy Eco Card 平日 ¥820、週末 ¥620，搭 4 次（週末 3 次）以上就划算。附 ICOCA 與 Suica、御堂筋線與主要景點怎麼搭。",
      "/zh-tw/guides/transport/skyliner-vs-nex":
        "Skyliner vs 成田特快（N'EX）比較：到上野搭京成 Skyliner（¥2,580，41 分鐘，線上 ¥2,310），到東京車站、新宿、澀谷、橫濱搭 N'EX（東京 ¥3,140、53 分鐘，新宿 ¥3,330）。JR Pass 只能搭 N'EX，來回 ¥4,500 與 ¥5,200 比較。",
      "/zh-tw/guides/transport/tokyo-transportation":
        "東京交通攻略：用 Suica 交通卡每天搭 4 次約 ¥620～¥840，JR ¥155 起、東京Metro ¥178 起。72 小時東京地鐵券每天 ¥667 但不能搭 JR，都營巴士 ¥210，計程車 ¥500 起。",
      "/zh-tw/guides/transport/sapporo-to-niseko-transfer":
        "滑雪巴士從札幌站 ¥6,000、3 小時 6 分到 Hirafu 各飯店站，可載雪具；中央巴士高速二世谷號到俱知安 ¥2,320、免預約。JR 經小樽轉車、新千歲機場直達巴士與包車比較。",
      "/zh-tw/guides/transport/jr-pass-guide":
        "JR Pass 全國版 2026 年 10 月 1 日起 7 天 ¥53,000（官網仍 ¥50,000）、14 天 ¥84,000、21 天 ¥105,000。購買、兌換與劃位方式，以及東京、京都、大阪、廣島一圈是否划算。",
      "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen":
        "希望號最快 2 小時 21 分。指定席 ¥14,720（smartEX ¥14,520）、自由席 ¥13,870，JR Pass 搭希望號另付 ¥4,960。smartEX、Klook 與車站購票比較，以及 2027 年漲價。",
      "/zh-tw/guides/transport/tokyo-to-osaka-night-bus":
        "夜行巴士約 8–10 小時，12 月每晚最便宜座位 ¥3,000–¥8,900（新幹線自由席 ¥13,870）。JR Dream 號、WILLER EXPRESS、VIP Liner 比較，Busta 新宿與東京車站上車，行李規定，以及 6:00–7:30 抵達大阪後的早上。",
      "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen":
        "希望號最快 1 小時 33 分直達，smartEX 指定席 ¥11,100。JR Pass 可搭光號（1 小時 41 分起），從名古屋前往吉卜力公園、樂高樂園、白川鄉與伊勢的交通。",
      "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen":
        "希望號 2 小時 12 分、每小時 8–12 班。smartEX 指定席 ¥13,970、自由席 ¥13,320，JR Pass 搭希望號另付 ¥4,960。京都車站 11、12 號月台，以及在東京、品川、新橫濱哪一站下車。",
      "/zh-tw/guides/transport/tokyo-to-kyoto":
        "希望號約 2 小時 15 分、smartEX 指定席 ¥13,970，夜行巴士 ¥2,500 起。JR Pass 只走一趟來回不划算，看富士山坐右側 E 座，以及抵達京都前該預訂什麼。",
      "/zh-tw/guides/transport/kyoto-transportation":
        "京都交通攻略：市公車均一票價 ¥230、地鐵 ¥220–¥360，地鐵巴士一日券 ¥1,100 搭到第 5 趟起划算。從京都車站到伏見稻荷搭 JR 5 分鐘，清水寺週末與國定假日搭 EX 巴士 12 分鐘，金閣寺搭地鐵再轉公車；可付現金或 ICOCA。",
      "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
        "東京到京都新幹線購票：smartEX 希望號指定席 ¥13,970，Japan Bullet Train 英文購票 ¥16,550 起。乘車日 1 個月前 10:00 開賣，每天 154 班，用 QR 碼通過東京與京都的驗票閘門。",
      "/zh-tw/guides/transport/smartex-guide":
        "smartEX 教學：JR 官方新幹線訂票服務免年費，年滿 18 歲可用通過 3-D Secure 驗證的海外信用卡註冊。東海道、山陽、九州新幹線乘車 1 個月前日本時間 10:00 開賣，東京到京都希望號指定席 ¥13,970，用 QR Code 或 IC 卡進站；不能與 JR Pass 併用。",
      "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online":
        "新幹線訂票購票教學：乘車 1 個月前日本時間 10:00 開賣，東京到京都希望號指定席 ¥13,970。比較 smartEX 等 4 個 JR 網站（不收手續費）與 Japan Bullet Train（每人每趟 ¥1,830–¥3,430），自由席 ¥13,320，三邊合計 161–250 公分的行李須預約特大行李放置處附設座位。",
      "/zh-tw/guides/transport/osaka-metro-pass":
        "Enjoy Eco Card 平日 ¥820、週末 ¥620、兒童 ¥310，平日搭第 4 次 ¥240 區間起就划算。26 小時券與 48 小時券已停售，兩天改用 ¥1,200 的 Yoh-okoshi 30h Pass，以及與大阪周遊卡的比較。",
      "/zh-tw/guides/attractions/tokyo-subway-ticket":
        "東京地鐵券 24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000（2026 年 3 月 14 日起），72 小時券每天搭 3–4 次就划算。可搭東京地下鐵與都營地下鐵全線，不能搭 JR，以及在成田、羽田哪裡買。",
      "/zh-tw/guides/transport/tokyo-wide-pass":
        "JR東京廣域周遊券連續 3 天成人 ¥16,000、兒童 ¥8,000。河口湖 ¥8,400 加輕井澤 ¥11,860 來回共 ¥20,260，兩趟一日遊就划算。可搭新幹線、富士回遊與往日光的直通特急，不能搭東海道新幹線與地鐵。",
      "/zh-tw/guides/transport/jr-east-pass":
        "JR東日本鐵路周遊券連續 5 天 ¥35,000、10 天 ¥50,000。東北地區與長野、新潟地區周遊券已於 2026 年 3 月 13 日停售，合併為一張。可搭東北、上越新幹線與到上越妙高的北陸新幹線，不含金澤與東海道新幹線。",
      "/zh-tw/guides/transport/kansai-wide-area-pass":
        "JR 關西廣域鐵路周遊券連續 5 天成人 ¥12,000、兒童 ¥6,000。可搭新大阪–岡山的山陽新幹線指定席與 HARUKA、KONOTORI、KUROSHIO，到城崎溫泉、天橋立、白濱、高松。來回城崎溫泉單獨購票 ¥12,280，5 天環狀行程 ¥25,860。",
      "/zh-tw/guides/transport/kansai-hokuriku-area-pass":
        "JR 關西&北陸地區鐵路周遊券連續 7 天成人 ¥19,000、兒童 ¥9,500。可搭雷鳥號與敦賀–上越妙高的北陸新幹線指定席，從關西機場、大阪、京都到福井、金澤、富山。關西機場 → 京都 → 金澤 → 富山 → 大阪單獨購票 ¥21,090；不去富山的來回用單程票 ¥18,400 比較便宜。",
      "/zh-tw/guides/transport/hokuriku-arch-pass":
        "北陸拱型鐵路周遊券連續 7 天成人 ¥35,000、兒童 ¥17,500。可搭東京–敦賀的北陸新幹線、雷鳥號、HARUKA 與成田特快，不含東海道新幹線。東京 → 金澤 → 京都 → 大阪單獨購票 ¥21,480，加上長程來回才划算。",
      "/zh-tw/guides/transport/kintetsu-rail-pass":
        "近鐵電車周遊券 1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700，特急券另購，JR Pass 不能搭近鐵。大阪–奈良來回 ¥1,360 不划算，同一天走大阪、奈良、京都（¥2,580）可省 ¥680。",
      "/zh-tw/guides/transport/jr-kyushu-rail-pass":
        "JR九州鐵路周遊券北部九州版 3 天 ¥15,000、全九州版 3 天 ¥22,000、南部九州版 ¥12,000，2026 年 10 月 1 日後價格不變。從博多來回長崎與由布院單獨購票 ¥25,240，兩趟長程就划算。",
      "/zh-tw/guides/transport/yufuin-no-mori-train":
        "由布院之森全車指定席，博多 9:17、10:11、14:38 發車，到由布院約 2 小時 10～20 分。持 JR Pass 或北部九州、全九州版周遊券可在九州的車站免費訂位；沒有周遊券單程 ¥6,130。",
      "/zh-tw/guides/transport/sunq-pass":
        "SUNQ PASS 九州巴士周遊券數位票全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500，紙本票貴 ¥1,500–¥2,000。約 2,400 條高速巴士、路線巴士與部分渡輪路線，數位 3 天券可在 5 天內任選 3 天使用；不能搭 JR 列車。",
      "/zh-tw/guides/transport/sapporo-furano-area-pass":
        "JR 札幌-富良野區域鐵路周遊券入境前購買連續 4 天成人 ¥11,000、兒童 ¥5,500（車站購買 ¥12,000），全年販售。可搭新千歲機場、札幌、小樽、旭川、美瑛、富良野之間的 JR 北海道列車，不含 TOMAMU。經由旭川的札幌–富良野來回一般票價 ¥13,520，冬天也比較划算。",
      "/zh-tw/guides/transport/sapporo-to-furano":
        "札幌到富良野 交通 2026-27：JR 經瀧川約 2 小時（約 ¥4,760）、經旭川約 2 小時 45 分（¥6,760）；中央巴士高速富良野號 3 小時 ¥2,700，冬天每天 6 班，不必預約。冬天薰衣草特急停駛，另比較新千歲機場出發的 Resort Liner（¥6,000）、滑雪巴士與一日遊。",
      "/zh-tw/guides/transport/shirakawa-go-bus":
        "白川鄉巴士 預約 2026：金澤出發 ¥2,900、75～85 分鐘、每天 11 班，全部預約制；高山出發 ¥2,900、約 50 分鐘，部分班次免預約。JR Pass 不能搭；點燈活動日（2027 年 1 月 11、17、24、31 日）末班車早於點燈結束，回程請搭點燈巴士。",
      "/zh-tw/guides/transport/tokyo-to-hakuba":
        "東京到白馬 交通 2026-27：北陸新幹線到長野站＋Alpico 巴士 ¥11,750，最快 2 小時 50 分（巴士冬季採預約制）；新宿直達巴士 5 小時 13 分 ¥6,400 起，夜間巴士不能託運滑雪板；羽田、成田出發的 Nagano Snow Shuttle ¥12,900～¥13,400（未稅）。",
      "/zh-tw/guides/transport/hokkaido-rail-pass":
        "JR 北海道鐵路周遊券預購 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000，不能搭北海道新幹線。札幌–函館來回 ¥19,540，只在札幌、富良野、旭川之間移動時 ¥11,000 的區域周遊券更划算。",
      "/zh-tw/guides/transport/ic-cards-japan":
        "西瓜卡 Suica、PASMO、ICOCA、TOICA 全國通用。觀光客買哪張、免押金的 Welcome Suica 與 TOURIST PASMO（28 天）、¥500 押金怎麼退，以及用 iPhone 加卡。",
      "/zh-tw/guides/esim/best-esim-japan":
        "Klook 日本 eSIM，加上 Airalo、Holafly、eSIM Go、Sakura Mobile 的價格比較。",
      "/zh-tw/guides/esim/sakura-mobile-review":
        "Sakura Mobile 評價：旅遊 eSIM ¥1,375 起，7 天 ¥4,620（每天 3 GB）或吃到飽 ¥5,775，SIM 卡 ¥3,850 起，可在成田、羽田、關西、福岡機場櫃檯領取。附日本門號的月租方案每月 ¥3,278 起，Trustpilot 4.8 分。",
      "/zh-tw/guides/esim/airalo-japan-review":
        "Airalo 日本 eSIM（Moshi Moshi）評價：使用 SoftBank 5G 網路，KDDI、Rakuten 為其他可用網路，僅提供數據服務。方案費用與 Simbye、Japan Wireless、Klook eSIM 比較，以及出發前的設定方式。",
      "/zh-tw/guides/money/japan-ski-travel-insurance":
        "日本滑雪旅遊保險推薦：SafetyWing Essential 4 週 US$62.72（10～39 歲），壓雪道內的滑雪與單板為基本保障，但不含雪道外與搜索救援；二世谷野雪區救援最低 ¥100,000 由本人負擔。另比較 World Nomads、Heymondo 與北海道親子滑雪的兒童條件。",
      "/zh-tw/guides/money/best-travel-insurance-japan":
        "日本旅遊保險推薦：觀光入境不強制投保，但旅客不在日本公共健康保險內。SafetyWing Essential 7 天 US$15.68、14 天 US$31.36（10～39 歲），海外醫療 US$250,000、沒有自負額；另比較 Heymondo、World Nomads 與 JNTO 公布的 ¥7.5 million／¥10 million 醫療費案例。",
      "/zh-tw/guides/money/japan-travel-insurance":
        "日本旅遊旅平險需要保嗎：以觀光身分入境不強制投保，但 JNTO 強烈建議投保；沒有保險須自付全額醫療費用，JNTO 案例為 ¥7.5 million 與 ¥10 million。另列初診費約 ¥2,910、SafetyWing Essential 2 週 US$31.36（10～39 歲），以及抵達日本後能否投保。",
      "/zh-tw/guides/money/japan-travel-budget":
        "日本自由行預算一天多少：含住宿每人每天省錢型約 ¥11,850 以內、標準型 ¥14,030–¥20,540、舒適型約 ¥30,110 起；7 晚標準型約 ¥98,200–¥143,800。另列東京、京都、大阪、札幌的住宿稅與一日券，以及 JR Pass 7 日券 ¥50,000 何時划算。",
      "/zh-tw/guides/money/currency-exchange-japan":
        "在日本換日幣哪裡划算：2026年12月9日 $1 在成田機場 GPA 換 ¥156.49、東京 World Currency Shop 換 ¥156.98，中間匯率 ¥161.3（低 3.0%／2.7%）。用 Wise 卡在 7-Eleven 或日本郵政銀行 ATM 領日幣，只付卡片手續費與每次最多 ¥220；另列機場 24 小時換匯與 ATM 限額。",
      "/zh-tw/guides/money/wise-vs-revolut-japan":
        "Wise vs Revolut 日本旅遊比較：刷卡與週末消費選 Wise（中間匯率、換匯手續費 0.24% 起，未列出週末加收費用）；常領現金選 Revolut（超過免費額度收 2%，英國 Wise 卡為 2.69%）。ATM 每月免費額度 Wise 250 GBP、Revolut Standard £200 或 5 次，日本帳戶皆為 ¥25,000；另列 7-Eleven ATM 與 Apple Pay。",
      "/zh-tw/guides/money/wise-card-japan":
        "Wise 卡在日本好用嗎：7-Eleven（Seven 銀行）ATM 每次最多提領 ¥100,000，日本郵政銀行 ATM ¥50,000（另收每次 ¥220）。每月 250 GBP、EUR 或 USD（澳洲 400 AUD）以內免費，之後收 2.69%；刷卡以中間匯率換匯約 0.4%，日幣餘額付款免費。實體 Suica 只能用現金儲值。",
      "/zh-tw/guides/money/contactless-payment-japan":
        "日本信用卡感應支付：超商與大型連鎖店可用感應式 Visa、Mastercard、JCB、Amex；2026 年 3 月 25 日起，關東 11 家鐵路 729 個車站（含東京地下鐵全線與都營）的驗票閘門可直接感應信用卡，JR 東日本不行。東京地下鐵售票機不能用信用卡買一般車票；寺廟、路邊攤與公車仍需日圓或交通 IC 卡。",
      "/zh-tw/guides/money/atms-in-japan":
        "日本 ATM 提款：海外卡可在 Seven 銀行（7-Eleven）、日本郵政銀行（郵局）、AEON 銀行、Lawson 銀行與 E-net（全家）的 ATM 提領。每次上限 Seven 銀行 ¥100,000，日本郵政銀行、AEON 銀行與 Lawson 銀行 ¥50,000；手續費日本郵政銀行 ¥220，AEON 銀行 2026 年 12 月 16 日起 ¥880，Seven 銀行、Lawson 銀行與 E-net 未公布金額，確認前顯示在畫面上。",
      "/zh-tw/guides/money/best-travel-card-japan":
        "日本旅遊信用卡推薦：多數旅客選 Wise，以中間匯率換匯，ATM 每月免費提領澳洲 400 AUD、英國 250 GBP、美國 250 USD；英國選 Starling（海外刷卡與提領不收自家手續費），美國再加一張免國外交易服務費的信用卡。另列日本 ATM 手續費（日本郵政銀行每次 ¥220）與以日圓結帳的理由。",
      "/zh-tw/guides/money/how-much-yen-to-bring-japan":
        "去日本要換多少日幣：中等預算每天現金 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 週 ¥42,000～¥70,000，抵達時另備 ¥10,000～¥20,000；其餘在 7-Eleven ATM 提領（每次 ¥100,000）。另列只收現金的地方與 ATM 手續費（日本郵政銀行每次 ¥220）。",
      "/zh-tw/guides/esim/best-pocket-wifi-japan":
        "日本 WiFi 分享器租借，行動數據吃到飽每天 ¥830～¥1,980（含稅）。Sakura Mobile 7 天 ¥8,558、Japan Wireless ¥9,960、Ninja WiFi 每天 ¥1,980，成田、羽田、關西機場櫃檯取機，郵筒歸還。",
      "/zh-tw/guides/esim/japan-airport-sim-cards":
        "成田機場 SIM 卡在三座航廈的出境審查前都買得到，櫃檯多數 07:00–21:00，GPA 自動販賣機各航廈都有；羽田第1、第2航廈販賣機 05:00–24:00，第3航廈有 24 小時 eSIM 販賣機。AnyFone JAPAN 機場價目 ¥3,300 起，出發前買 eSIM 更便宜。",
      "/zh-tw/guides/esim/japan-esim-unlimited":
        "日本 eSIM 吃到飽每天 $2.33–$5.42（7 天、15 天方案），Simbye 7 天 $19.99 最便宜，但多數在每天 1～3 GB 後降速：eSIM Go 1 GB、Simbye 2 GB、Airalo 3 GB、Klook eSIM 10 GB。比較網路、熱點分享上限與每天 3 GB 方案。",
      "/zh-tw/guides/esim/japan-esim-price-tracker":
        "日本 eSIM（日本網卡）價格比較：各業者官網價格每天或每月重新確認，列出 1 週 3–10 GB 與吃到飽的價格區間、每 GB 與每天價格、各旅遊天數最便宜的方案，以及機場門市價格。",
      "/zh-tw/guides/esim/best-esim-japan-reddit":
        "Reddit 網友評價常提到的 Airalo、Holafly、eSIM Go 等 8 家日本 eSIM，以官網 7 天價格比較推薦理由、網路、吃到飽每日高速流量與注意事項，並列出 docomo、SoftBank、KDDI 網路的差別。",
      "/zh-tw/guides/esim/japan-esim-data-plans":
        "日本 eSIM 方案比較：每天約 1 GB（3 天 3 GB、1 週 7 GB、2 週 14 GB），看影片、熱點分享或遠距工作才需要吃到飽。依使用方式選方案，並比較僅限上網、附日本門號與月租方案。",
      "/zh-tw/guides/esim/how-to-set-up-esim-japan":
        "日本 eSIM 設定教學：出發前線上購買，在家連上 Wi-Fi 掃描 QR Code 安裝（約 2 分鐘），抵達後開啟號碼與數據漫遊（約 30 秒）。另列 iPhone 與 Android 的 5 個步驟、機場與電器行購買比較，以及有訊號卻無法上網、APN 與電信業者鎖定的解決方式。",
    },
    englishTitle: "還沒翻譯的部分",
    englishIntro:
      "京都與大阪的城市攻略、其他的一日遊、鐵路周遊券、IC 卡、付款與貨幣，以及完整的門票價格總表，目前只有英文版。以下連結都是英文頁：",
    faq: [
      {
        q: "這個網站有繁體中文版嗎？",
        a: `有，但不是全站。目前繁體中文版共 ${editionPageCount("zh-tw")} 頁（本頁、門票總覽與 ${editionGuideCount("zh-tw")} 篇攻略），挑的是台灣與香港讀者最常查、也最需要先訂票的那幾個入口。其餘的攻略只有英文版，連結到那些頁面時我們會標示「（英文）」。`,
      },
      {
        q: "怎麼從英文頁切換到繁體中文？",
        a: "每一頁的頁首右上角都有語言選單（地球圖示）。該頁有繁體中文版就直接跳到那一頁；沒有的話會回到這個繁體中文首頁。手機版在選單的最上方，頁尾也有一排語言連結。",
      },
      {
        q: "中文頁的票價和英文頁一樣嗎？",
        a: "一樣。所有價格都讀自業者自己的網站，中文版與英文版共用同一組資料與同一個查核日期，中文頁不會出現英文頁沒有的數字。",
      },
    ],
    itemListName: "日本旅遊實用指南 — Japan Travel Kit 繁體中文版",
  },

  // ── 简体中文 ──────────────────────────────────────────────────────────────
  "zh-cn": {
    eyebrow: "简体中文版",
    // 2026-11-22 (C01): H1, title and description lead with 日本旅行指南 2026 and 门票・eSIM・交通.
    titleLines: ["日本旅行指南 2026：", "门票、eSIM、交通"],
    subtitle: "哪些门票需要提前预订、日本 eSIM 怎么选，以及抵达日本当天从机场到市区的交通安排。",
    desc:
      "日本旅行指南 2026：迪士尼、环球影城、涩谷SKY等哪些门票要提前订，日本eSIM怎么选，" +
      "机场到市区交通怎么走。票价来自官网并标注核查日期。",
    groups: [
      {
        key: "winter",
        label: "冬季旅游",
        desc: "12 月至 2 月的雪祭、滑雪与赏雪猴：什么要先订，以及从哪里出发。",
        routes: [
          "/zh-cn/guides/attractions/sapporo-snow-festival-tours",
          "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary",
          "/zh-cn/guides/attractions/hokkaido-winter-tours",
          "/zh-cn/guides/attractions/sapporo-ski-day-trip",
          "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo",
          "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
          "/zh-cn/guides/attractions/niseko-ski-tours",
          "/zh-cn/guides/attractions/niseko-lift-ticket",
          "/zh-cn/guides/attractions/furano-lift-ticket",
          "/zh-cn/guides/attractions/sapporo-teine-lift-ticket",
          "/zh-cn/guides/attractions/tomamu-ice-village",
          "/zh-cn/guides/attractions/zao-snow-monsters-tour",
          "/zh-cn/guides/attractions/hokkaido-7-day-itinerary",
          "/zh-cn/guides/attractions/japan-winter-itinerary",
          "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour",
          "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
          "/zh-cn/guides/attractions/tokyo-snow-day-trip",
          "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket",
          "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket",
          "/zh-cn/guides/attractions/shiga-kogen-lift-ticket",
          "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket",
          "/zh-cn/guides/attractions/where-to-stay-in-hakuba",
          "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket",
          "/zh-cn/guides/attractions/fujiten-lift-ticket",
          "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
          "/zh-cn/guides/attractions/shirakawago-winter-light-up",
        ],
      },
      {
        key: "tickets",
        label: "门票与景点",
        desc: "单个场馆的门票——东京的美术馆与观景台，以及大阪的道顿堀游船、梅田蓝天大厦、大阪城天守阁与海游馆、富士山脚下的富士急乐园，以及广岛和平纪念资料馆。",
        routes: [
          "/zh-cn/guides/attractions/japan-attraction-ticket-prices",
          "/zh-cn/guides/attractions/shibuya-sky-tickets",
          "/zh-cn/guides/attractions/tokyo-skytree-tickets",
          "/zh-cn/guides/attractions/tokyo-observation-decks",
          "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour",
          "/zh-cn/guides/attractions/teamlab-planets-tickets",
          "/zh-cn/guides/attractions/teamlab-borderless-tickets",
          "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets",
          "/zh-cn/guides/attractions/teamlab-kyoto-tickets",
          "/zh-cn/guides/attractions/dotonbori-river-cruise",
          "/zh-cn/guides/attractions/umeda-sky-building-tickets",
          "/zh-cn/guides/attractions/osaka-castle-tickets",
          "/zh-cn/guides/attractions/kenrokuen-garden-tickets",
          "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets",
          "/zh-cn/guides/attractions/osaka-attractions-pass",
          "/zh-cn/guides/attractions/fuji-q-highland-tickets",
          "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours",
        ],
      },
      {
        key: "parks",
        label: "主题乐园",
        desc: "东京迪士尼与日本环球影城：票种、快速通行证，以及境外游客怎么买。",
        routes: [
          "/zh-cn/guides/attractions/tokyo-disney-tickets",
          "/zh-cn/guides/attractions/tokyo-disneysea-tickets",
          "/zh-cn/guides/attractions/tokyo-disney-hotels",
          "/zh-cn/guides/attractions/usj-tickets-express-pass",
          "/zh-cn/guides/attractions/tokyo-joypolis-tickets",
          "/zh-cn/guides/attractions/sanrio-puroland-tickets",
          "/zh-cn/guides/attractions/hirakata-park-tickets",
          "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
        ],
      },
      {
        key: "daytrips",
        label: "一日游",
        desc: "安排一整天的郊外游时，要比较的是行程路线，而不是门票。",
        routes: [
          "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo",
          "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo",
          "/zh-cn/guides/attractions/hakone-free-pass",
          "/zh-cn/guides/attractions/hakone-ryokan-private-onsen",
          "/zh-cn/guides/attractions/sagano-romantic-train-tickets",
          "/zh-cn/guides/attractions/kansai-area-pass",
          "/zh-cn/guides/attractions/amanohashidate-ine-day-trip",
          "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka",
          "/zh-cn/guides/attractions/japan-cherry-blossom-season",
          "/zh-cn/guides/attractions/kumano-kodo-tour",
        ],
      },
      {
        key: "cities",
        label: "城市与总览",
        desc: "东京哪些景点要先订票、哪些可以直接去、街头卡丁车要带哪些驾照，以及简体中文版的门票总览。",
        routes: [
          "/zh-cn/guides/attractions/things-to-do-tokyo",
          "/zh-cn/guides/attractions/tokyo-go-kart",
          "/zh-cn/guides/attractions/tea-ceremony-japan",
          "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo",
          "/zh-cn/guides/attractions/tokyo-sushi-making-class",
          "/zh-cn/guides/attractions/kyoto-tea-ceremony",
          "/zh-cn/guides/attractions",
        ],
      },
      {
        key: "prep",
        label: "行前准备",
        desc: "抵达日本当天就会用到的交通与上网：东京与新千岁机场到市区、东京与名古屋、大阪、京都之间的新干线，以及日本 eSIM。",
        routes: [
          "/zh-cn/guides/transport/tokyo-airport-transfer",
          "/zh-cn/guides/transport/new-chitose-airport-to-sapporo",
          "/zh-cn/guides/transport/osaka-airport-transfer",
          "/zh-cn/guides/transport/haruka-vs-nankai-rapit",
          "/zh-cn/guides/transport/kansai-airport-to-kyoto",
          "/zh-cn/guides/transport/osaka-to-kyoto",
          "/zh-cn/guides/transport/osaka-transportation",
          "/zh-cn/guides/transport/skyliner-vs-nex",
          "/zh-cn/guides/transport/tokyo-transportation",
          "/zh-cn/guides/transport/sapporo-to-niseko-transfer",
          "/zh-cn/guides/transport/jr-pass-guide",
          "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen",
          "/zh-cn/guides/transport/tokyo-to-osaka-night-bus",
          "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen",
          "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen",
          "/zh-cn/guides/transport/tokyo-to-kyoto",
          "/zh-cn/guides/transport/kyoto-transportation",
          "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
          "/zh-cn/guides/transport/smartex-guide",
          "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online",
          "/zh-cn/guides/transport/osaka-metro-pass",
          "/zh-cn/guides/attractions/tokyo-subway-ticket",
          "/zh-cn/guides/transport/tokyo-wide-pass",
          "/zh-cn/guides/transport/jr-east-pass",
          "/zh-cn/guides/transport/hokuriku-arch-pass",
          "/zh-cn/guides/transport/kansai-wide-area-pass",
          "/zh-cn/guides/transport/kansai-hokuriku-area-pass",
          "/zh-cn/guides/transport/kintetsu-rail-pass",
          "/zh-cn/guides/transport/jr-kyushu-rail-pass",
          "/zh-cn/guides/transport/yufuin-no-mori-train",
          "/zh-cn/guides/transport/sunq-pass",
          "/zh-cn/guides/transport/hokkaido-rail-pass",
          "/zh-cn/guides/transport/sapporo-furano-area-pass",
          "/zh-cn/guides/transport/sapporo-to-furano",
          "/zh-cn/guides/transport/tokyo-to-hakuba",
          "/zh-cn/guides/transport/shirakawa-go-bus",
          "/zh-cn/guides/transport/ic-cards-japan",
          "/zh-cn/guides/esim/best-esim-japan",
          "/zh-cn/guides/esim/japan-airport-sim-cards",
          "/zh-cn/guides/esim/best-pocket-wifi-japan",
          "/zh-cn/guides/esim/japan-esim-unlimited",
          "/zh-cn/guides/esim/japan-esim-price-tracker",
          "/zh-cn/guides/esim/best-esim-japan-reddit",
          "/zh-cn/guides/esim/japan-esim-data-plans",
          "/zh-cn/guides/esim/how-to-set-up-esim-japan",
          "/zh-cn/guides/esim/sakura-mobile-review",
          "/zh-cn/guides/esim/airalo-japan-review",
          "/zh-cn/guides/money/japan-ski-travel-insurance",
          "/zh-cn/guides/money/best-travel-insurance-japan",
          "/zh-cn/guides/money/japan-travel-insurance",
          "/zh-cn/guides/money/japan-travel-budget",
          "/zh-cn/guides/money/currency-exchange-japan",
          "/zh-cn/guides/money/wise-vs-revolut-japan",
          "/zh-cn/guides/money/wise-card-japan",
          "/zh-cn/guides/money/contactless-payment-japan",
          "/zh-cn/guides/money/atms-in-japan",
          "/zh-cn/guides/money/best-travel-card-japan",
          "/zh-cn/guides/money/how-much-yen-to-bring-japan",
        ],
      },
    ],
    blurbs: {
      "/zh-cn/guides/attractions/sapporo-snow-festival-tours":
        "2027 年 2 月 4–11 日，三个会场都免费。真正要先订的是住宿与周边一日游。",
      "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary":
        "札幌雪祭行程攻略（2027 年 2/4–11）：3 天排好大通、电视塔和薄野冰雕，第 2 天去小樽雪灯之路（2/6–13），第 3 天 Tsudome 或滑雪。附交通、住宿区域和预订时间。",
      "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo":
        "小樽一日游从札幌出发：JR 快速 Airport 约 35 分钟、单程 ¥800，不用预订。半天逛运河、堺町通再吃寿司，余市 Nikka 蒸馏所需预约，雪灯之路 2027 年 2 月 6 日至 13 日。",
      "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
        "旭山动物园一日游攻略：门票成人 ¥1,000、初中生及以下免费，冬季 10:30–15:30 开放（2026 年 11 月 11 日至 12 月 29 日、2027 年 1 月 2 日至 4 月 7 日，2 月 5–7 日夜间开放至 20:30）。札幌坐 JR 到旭川约 1 小时 30 分钟再换乘巴士约 40 分钟的交通方式，以及札幌出发、搭配美瑛青池的巴士行程。",
      "/zh-cn/guides/attractions/hokkaido-winter-tours":
        "札幌出发的 6 种冬季一日游比较：旭山动物园企鹅散步（12 月下旬至 3 月中旬）与美瑛青池亮灯、小樽、余市、滑雪与支笏湖冰涛节，附跟团与坐 JR 比较及 2027 年冬季活动日期。",
      "/zh-cn/guides/attractions/sapporo-ski-day-trip":
        "札幌滑雪一日游攻略：札幌手稻距市中心开车约 40 分钟（2026 年 11 月 22 日开放），喜乐乐（Kiroro）和留寿都 11 月 28 日开放。手稻 1 日缆车票售票处 ¥9,800／网上购票 ¥8,800，附夜间滑雪、雪季日期和札幌出发行程比较。",
      "/zh-cn/guides/attractions/niseko-ski-tours":
        "新千岁机场接送、滑雪课程、4 大雪场怎么选，以及从札幌出发的滑雪行程。",
      "/zh-cn/guides/attractions/niseko-lift-ticket":
        "Niseko United 全山通票 All Mountain Pass 旺季一日 ¥13,500、常规季 ¥12,600，Hirafu＋Hanazono 缆车票 ¥12,500。儿童票、夜间滑雪与在线购票。",
      "/zh-cn/guides/attractions/sapporo-teine-lift-ticket":
        "札幌市内的手稻滑雪场缆车票 2026-27：12 月 19 日至 3 月 7 日成人一日票售票处 ¥9,800、网上购票 ¥8,800，65 岁以上和 13–18 岁 ¥8,500，4–12 岁 ¥6,500，3 岁及以下免费。夜场票 16:00–20:00 ¥3,900（网上 ¥2,900），以及札幌市区出发的巴士 + 缆车票套餐。",
      "/zh-cn/guides/attractions/furano-lift-ticket":
        "富良野滑雪场缆车票 2026-27：成人一日票常规季（12 月 5 日至 3 月 22 日）¥9,000，雪季初期和春季 ¥7,500，60 岁及以上便宜 ¥500，小学生及以下儿童免费。4 小时票 ¥8,200、夜场票 ¥3,100／¥3,900，SEIBU PRINCE CLUB 会员 ¥7,500，以及含缆车票的札幌出发滑雪巴士。",
      "/zh-cn/guides/attractions/tomamu-ice-village":
        "星野 TOMAMU 冰之村攻略 2026-27：12 月 20 日至 3 月 10 日，每晚 17:00 至 22:00（最晚入场 21:30），非住客 ¥600，Tomamu The Tower、RISONARE Tomamu 住客免费。冰之酒店、冰之教堂 1 月 20 日起，以及从札幌（JR 约 100 分钟，¥5,880）和新千岁机场出发的交通。",
      "/zh-cn/guides/attractions/zao-snow-monsters-tour":
        "藏王树冰一日游攻略 2026-27：树冰 12 月至 3 月初、2 月最盛，藏王缆车往返山顶成人 ¥4,400（最后上行 16:00），从东京（山形新干线约 2.5 小时＋巴士 ¥1,200）和仙台出发的交通，夜间亮灯之旅，以及仙台出发一日游与东京出发二日游的比较。",
      "/zh-cn/guides/attractions/hokkaido-7-day-itinerary":
        "7 天每日行程，含周游券费用的计算方法，以及冬季要怎么调整。",
      "/zh-cn/guides/attractions/shirakawago-winter-light-up":
        "白川乡合掌村冬季夜间亮灯只有 2027 年 1 月 11、17、24、31 日四个晚上，17:30–19:30，完全预约制、当天不售票。比较名古屋、高山、金泽出发的亮灯巴士，以及 12 月 1 日开售的第二轮停车位。",
      "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
        "东京站乘上越新干线直达最快 71 分钟，可用 JR Pass。缆车票 ¥8,000，12 月 19 日开放滑雪，南区本季停业。",
      "/zh-cn/guides/attractions/tokyo-snow-day-trip":
        "Yeti 已开放，从新宿坐直达巴士 2 小时 30 分；富士天预计 12 月下旬、GALA汤泽 12 月 19 日开放。三处都有雪橇和玩雪区，玩雪一日游最适合 12 月下旬以后。",
      "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket":
        "ABLE 白马五龙滑雪场与白马47通用缆车票，成人一日票售票处 ¥10,000、网上 ¥9,500，网上三日票 ¥25,000；网上早鸟票已于 12 月 15 日结束。13～22 岁青少年 ¥6,500 只在售票处销售；五龙是白马可以夜间滑雪的区域。",
      "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket":
        "白马八方尾根滑雪场 2026-27 成人一日票 12 月 25 日前 ¥6,400（初滑价延长），之后旺季 ¥9,800，春季 ¥6,400，6～17 岁半价。早鸟票已于 11 月 30 日结束；白马山谷通用票一天 ¥11,100。",
      "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket":
        "白马岩岳滑雪场 2026-27 成人一日票 12 月 25 日前 ¥5,500，之后提前网上购票 ¥6,800、售票处 ¥7,500，儿童 ¥4,300。早鸟票已于 12 月 13 日结束；雪季至 3 月 28 日。",
      "/zh-cn/guides/attractions/where-to-stay-in-hakuba":
        "白马住宿推荐：第一次去又不开车选八方（长野巴士 70 分钟 ¥3,500 到八方巴士总站，免费 H 线接驳巴士 11 分钟到缆车站），家庭选五龙／白马47，晚上外出和多个雪场选 Echoland。Trip.com 2027 年 2 月 2～5 日酒店每晚 ¥21,151 起、日式旅馆和民宿 ¥17,474 起；另列各区接驳巴士、住宿地图和预订时机。",
      "/zh-cn/guides/attractions/shiga-kogen-lift-ticket":
        "志贺高原 18 个滑雪场通用的缆车票，成人一日票售票处 ¥9,500、网上 ¥8,500，儿童 ¥4,000。雪季 2026 年 12 月 5 日至 2027 年 5 月 5 日，长野站东口急行巴士 ¥3,000。",
      "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket":
        "白马栂池高原滑雪场 2026-27 成人一日票 ¥9,800、小学生 ¥7,000，季初与春季 ¥8,000。两日票、半日票、初学者票，本季无夜间滑雪。",
      "/zh-cn/guides/attractions/fujiten-lift-ticket":
        "河口湖附近的富士山滑雪场，成人一日缆车票工作日 ¥5,800、周末 ¥6,800。儿童雪上乐园入场费 ¥1,400，预计 2026 年 12 月下旬开放，河口湖站接驳车往返 ¥4,400。",
      "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
        "河口湖畔通往天上山公园的缆车，成人往返 ¥1,200、单程 ¥800。2026 年 12 月 7～17 日停运，12 月至 2 月上行末班 16:20，Mt. Fuji Pass 不含缆车。",
      "/zh-cn/guides/attractions/japan-winter-itinerary":
        "12 天的冬季路线：东京、金泽、京都、大阪，以及 2 月的北海道版本。",
      "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour":
        "从东京出发，观赏泡温泉的雪猴：一日游、自行前往的交通与入苑信息。",
      "/zh-cn/guides/attractions/japan-attraction-ticket-prices":
        "日本景点门票价格汇总：东京塔 ¥1,500、涩谷SKY ¥2,700、teamLab ¥3,400 起、USJ ¥8,400–¥11,900、东京迪士尼 ¥8,900–¥12,400，以及东京、大阪、京都与其他地区共 73 处的官方票价、儿童票、现场购票与预约规则。",
      "/zh-cn/guides/attractions/shibuya-sky-tickets":
        "官方票价、为什么日落时段最先售罄，以及境外信用卡支付失败时怎么订。",
      "/zh-cn/guides/attractions/tokyo-skytree-tickets":
        "350 米与 450 米观景台怎么选、套票为什么比现场加购便宜，以及当天购票多 ¥500。",
      "/zh-cn/guides/attractions/tokyo-observation-decks":
        "涩谷SKY、晴空塔、东京塔与免费的东京都厅并排比较：成人网上 ¥2,700–¥3,400、¥1,800 起、¥1,500 与免费，附 12 月日落时间与最晚入场时间。",
      "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour":
        "东京观光巴士 2026：SKY HOP BUS 敞篷双层巴士 1 日票 ¥4,800、2 日票 ¥7,000，3 条线路 19 个站，从东京站丸之内出发；哈多巴士（Hato Bus）英语导览半日游 ¥6,300、含午餐一日游 ¥13,000～¥15,000，附冬季发团日。",
      "/zh-cn/guides/attractions/dotonbori-river-cruise":
        "Tombori River Cruise 的票价与发船时间、大阪周游卡怎么换票，以及同一河道上五种游船的比较。",
      "/zh-cn/guides/attractions/umeda-sky-building-tickets":
        "梅田蓝天大厦空中庭园门票成人 ¥2,000，9:30–22:30 开放，不需要预约。大阪周游卡仅在 15:00 前免费，附大阪日落时间表。",
      "/zh-cn/guides/attractions/osaka-castle-tickets":
        "天守阁成人 ¥1,200，9:00–18:00 开放，最后入场 17:30。城内还有御座船等 4 项收费设施，5 项合计 ¥5,200，持大阪周游卡全部免费。",
      "/zh-cn/guides/attractions/kenrokuen-garden-tickets":
        "成人 ¥320、6～17 岁 ¥100，65 岁以上出示证件免费。10 月 16 日至 2 月底 8:00–17:00、最晚入场时间 16:30，11 月至 2 月 6:00–7:45 可从莲池门口和随身坂口免费入园，12 月 31 日至 1 月 3 日免费开放。",
      "/zh-cn/guides/attractions/osaka-attractions-pass":
        "1 日 ¥3,500、2 日 ¥5,000，市内铁路与巴士无限次乘坐，约 40 处景点各免费入场一次。当天门票合计超过 ¥2,680 才划算，不含环球影城与海游馆，附 1 日与 2 日行程。",
      "/zh-cn/guides/attractions/teamlab-kyoto-tickets":
        "成人 ¥3,800（浮动票价）、13～17 岁 ¥2,800、4～12 岁 ¥1,800，现场购票加 ¥200。9:00–21:00、最晚入场时间 19:30，从京都站八条东口步行 7 分钟，¥12,000 的 Flexible Pass 只指定日期。",
      "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets":
        "成人 ¥1,800、6～15 岁 ¥500（浮动票价，现场加 ¥200），2027 年 1 月 31 日前 18:00–21:30、最晚入场时间 20:30。2027 年 2 月 1～8 日闭园，下雨照常开放，从御堂筋线长居站步行 10 分钟。",
      "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets":
        "成人按日期 ¥2,700–3,200，电子票约 30 天前开售、指定入场时段。再入馆已于 2026 年 6 月停止，大阪周游卡不适用，以及天保山的摩天轮与圣玛丽亚号。",
      "/zh-cn/guides/attractions/fuji-q-highland-tickets":
        "免费入园，一日通票成人按日期 ¥6,000–7,900，大型过山车每次 ¥2,000，玩 4 项以上买一日通票更划算。另有含新宿往返巴士的 Toku-Q Pack 与优先券。",
      "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours":
        "和平纪念资料馆成人门票 ¥200，只有 7:30–8:30 和傍晚时段需要提前在线购票；公园和原爆圆顶馆免费。Klook 导览团 2–5 小时，附开放时间与宫岛一日游。",
      "/zh-cn/guides/attractions/teamlab-planets-tickets":
        "丰洲 Planets 的票价、30 分钟入场时段、进入涉水区该穿什么，以及与 teamLab Borderless（无界美术馆）的比较。",
      "/zh-cn/guides/attractions/teamlab-borderless-tickets":
        "麻布台之丘的 teamLab Borderless（无界美术馆）：浮动定价怎么算、指定时段与 Flexible Pass 的差别。",
      "/zh-cn/guides/attractions/tokyo-disneysea-tickets":
        "东京迪士尼海洋成人一日护照按日期 ¥8,900–¥12,400，提前 2 个月日本时间 14:00 开售。梦幻泉乡不需要另外买票，最便宜是 2027 年 1 月 6–8 日。",
      "/zh-cn/guides/attractions/tokyo-disney-tickets":
        "门票均需指定入园日期，园区入口不设现场售票。怎么买，以及迪士尼乐园与迪士尼海洋怎么选。",
      "/zh-cn/guides/attractions/tokyo-disney-hotels":
        "东京迪士尼周边 25 家酒店：只有 6 家迪士尼酒店享有欢乐优先入园（乐园提前 15 分钟），公认酒店在度假区内，好伙伴酒店在新浦安（接驳约 15 分钟）。附羽田、成田利木津巴士停靠站与提前 4 个月 11:00 开放订房。",
      "/zh-cn/guides/attractions/usj-tickets-express-pass":
        "一律在线购票，超级任天堂世界需要指定入园时间。快速通行证 4／7／8 怎么挑。",
      "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
        "成人 ¥6,600–¥7,300、儿童 ¥4,000–¥4,400，价格随日期变化，须指定日期和入场时段。官网与 Klook 比较、导览与交通套票、售罄情况，以及从新宿乘都营大江户线 20 分钟到丰岛园站。",
      "/zh-cn/guides/attractions/tokyo-joypolis-tickets":
        "入场券 ¥1,700、设施无限次乘坐的通票 ¥6,000，玩到第 5 项就回本。21 项设施中 13 项有身高限制。",
      "/zh-cn/guides/attractions/sanrio-puroland-tickets":
        "三丽鸥彩虹乐园一日护照现场 ¥3,900–¥6,900（按日期），线上 e-Passport 便宜 ¥100 且含入园预约。优先入场 PUROPASS ¥1,500，从新宿乘京王线约 30 分钟。",
      "/zh-cn/guides/attractions/hirakata-park-tickets":
        "枚方公园（枚方游乐园）在大阪与京都之间的京阪电车沿线，成人入园＋Free Pass 网上 ¥5,300、仅入园 ¥1,900。2026 年 12 月 1～4 日、7～11 日和 17 日为闭园日，周末及 12 月 19 日起营业 10:00～20:00。",
      "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo":
        "四种行程比较：富士山周边游还是加箱根、五合目是什么，以及行程总时长。",
      "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo":
        "Busta 新宿高速巴士 ¥2,200、约 1 小时 45 分钟，特急富士回游 ¥4,200、1 小时 53 分钟。附按时间排的一天行程、忠灵塔与大石公园等 5 个景点，以及冬季日落时间。",
      "/zh-cn/guides/attractions/hakone-free-pass":
        "新宿出发 2 日券 ¥7,100，一天绕完箱根一圈就划算。浪漫特快另计，以及电子票和纸质票怎么选。",
      "/zh-cn/guides/attractions/hakone-ryokan-private-onsen":
        "箱根私汤温泉旅馆 15 家，按强罗、箱根汤本、仙石原、芦之湖比较。9 家所有客房带露天浴池，2 人含晚餐和早餐 ¥45,780～¥137,500，也整理了包场温泉。",
      "/zh-cn/guides/attractions/kansai-area-pass":
        "1 日 ¥2,700 起，含关西机场 HARUKA，不含新干线。与关西广域铁路周游券、ICOCA 比较，以及哪些行程划算。",
      "/zh-cn/guides/attractions/amanohashidate-ine-day-trip":
        "从京都搭特急“桥立号”2 小时 14 分、单程 ¥4,790，高速巴士 ¥3,400–3,900。伊根没有铁路，自由行要换乘巴士约 1 小时；一日游行程 9–11 小时，伊根湾游览船 ¥1,200。",
      "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka":
        "福冈出发由布院别府一日游：跟团大巴 10–10.5 小时，Klook 约 US$44 起；坐由布院之森从博多到由布院 2 小时 12–21 分钟、单程 ¥6,130，每天只有 1 班开到别府。别府地狱 7 处通用观览券 ¥2,400，8:00–17:00。",
      "/zh-cn/guides/attractions/japan-cherry-blossom-season":
        "日本樱花季 2027：日本气象厅平年值东京 3 月 31 日、京都和大阪 4 月 4 日满开；首份预测东京约 3 月 19 日开花、约 3 月 27 日满开。附 8 个城市开花表、11 个赏樱景点的门票与夜樱，以及赏樱一日游。",
      "/zh-cn/guides/attractions/kumano-kodo-tour":
        "熊野古道一日游攻略：大阪出发的导览巴士一日游约 10–12 小时 45 分钟，或用两天走完中边路约 38 km。发心门王子到熊野本宫大社约 7 km、2–3 小时，附 5 个行程比较、各段难度和行李寄送方式。",
      "/zh-cn/guides/attractions/sagano-romantic-train-tickets":
        "京都岚山小火车 1 个月前 00:00 开售，单程 ¥880。12 月 29 日后冬季停运，2027 年换新列车。",
      "/zh-cn/guides/attractions/things-to-do-tokyo":
        "真正容易售罄的只有四五个项目。哪些要提前订，哪些可以当天再决定。",
      "/zh-cn/guides/attractions/tokyo-go-kart":
        "官方价目表每人 ¥5,000–¥25,000。需要 1949 年日内瓦公约国际驾照、本国驾照和护照原件。",
      "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo":
        "东京武士体验：浅草武士忍者博物馆普通门票约 60 分钟 ¥3,000（3 岁起），亲子忍者体验 ¥5,700，武士刀课程 ¥9,000 起、3 小时套餐 ¥14,000（10 岁起）；千驮谷 SAMURAI've 杀阵课程成人 ¥11,000。比较 7 种体验的价格、时长、年龄与预订时机。",
      "/zh-cn/guides/attractions/tokyo-sushi-making-class":
        "东京寿司制作体验：Klook 上筑地、浅草、新桥、东京塔附近等 7 门课程，1–3 小时、多数有英语工作人员，筑地课程欢迎孩子；筑地玉寿司官方价格每人 ¥11,000–¥27,500（含税）。比较区域、时长与取消条款。",
      "/zh-cn/guides/attractions/tea-ceremony-japan":
        "东京茶道体验：浅草、银座、新宿、原宿 45–90 分钟每人 ¥3,500–¥5,720，穿和服的茶道在 Chazen ¥8,000（约 2 小时）。比较 10 个地点的时长、价格、和服与英语讲解，京都祇园也附在文中。",
      "/zh-cn/guides/attractions/kyoto-tea-ceremony":
        "京都茶道体验：京都市区拼桌 45–90 分钟每人 ¥3,300–¥7,000（金阁寺、二年坂、祇园），包场 ¥7,700 起，和服茶道在 Maikoya 约 ¥7,000。比较 9 家茶室的时长、价格、和服与英文，另附宇治对凤庵 ¥1,500。",
      "/zh-cn/guides/attractions":
        "简体中文版的景点门票总览：官方票价、预约方式与一日游，按类别整理。",
      "/zh-cn/guides/transport/tokyo-airport-transfer":
        "从成田机场和羽田机场前往市区的各种交通方式，比较价格、时间与便利程度，附 2026 年票价。",
      "/zh-cn/guides/transport/new-chitose-airport-to-sapporo":
        "JR 快速 Airport 到札幌 37 分钟 ¥1,230、末班车 23:21，机场巴士约 70 分钟 ¥1,500。12 月 11 日起的巴士新线路、出租车冬季加价，以及下雪天怎么选。",
      "/zh-cn/guides/transport/osaka-airport-transfer":
        "到难波乘南海 Rapi:t 最快 34 分钟 ¥1,410，到梅田乘 JR 快速 ¥1,210 或 HARUKA ¥1,900，利木津巴士 ¥1,400、伊丹机场 ¥650，以及深夜抵达的交通方式。",
      "/zh-cn/guides/transport/haruka-vs-nankai-rapit":
        "HARUKA 与南海 Rapi:t 比较：去京都乘 HARUKA（¥2,700，约 75 分钟），去难波乘 Rapi:t（¥1,410，最快 34 分钟）；天王寺 ¥1,600，大阪与新大阪 ¥1,900。JR Pass 只能乘 HARUKA，HARUKA 单程票须在出发前购买。",
      "/zh-cn/guides/transport/kansai-airport-to-kyoto":
        "关西机场到京都：HARUKA 约 75 分钟 ¥2,700，最快也最便宜；利木津巴士约 1 小时 25–30 分钟 ¥2,800，末班 23:20；八坂拼车接送每人 ¥4,300。附末班车之后的选择与 ICOCA & HARUKA 停售说明。",
      "/zh-cn/guides/transport/osaka-to-kyoto":
        "大阪到京都四种直达电车比较：阪急 ¥410 约 43 分钟最便宜，JR 新快速 ¥580 约 29 分钟，京阪 ¥490 直达祇园四条，新干线 13–15 分钟。附 JR Pass 能否使用、京都下车车站与一日游出发时间。",
      "/zh-cn/guides/transport/osaka-transportation":
        "大阪市内交通：地铁单次 ¥190–¥390，梅田到难波 ¥240；一日券 Enjoy Eco Card 平日 ¥820、周末 ¥620，乘 4 次（周末 3 次）以上就划算。附 ICOCA 与 Suica、御堂筋线与主要景点怎么坐。",
      "/zh-cn/guides/transport/skyliner-vs-nex":
        "Skyliner 和成田特快（N'EX）比较：去上野乘京成 Skyliner（¥2,580，41 分钟，网上 ¥2,310），去东京站、新宿、涩谷、横滨乘 N'EX（东京 ¥3,140、53 分钟，新宿 ¥3,330）。JR Pass 只能乘坐 N'EX，往返 ¥4,500 与 ¥5,200 比较。",
      "/zh-cn/guides/transport/tokyo-transportation":
        "东京交通攻略：用 Suica 交通卡每天乘坐 4 次约 ¥620～¥840，JR ¥155 起、东京Metro ¥178 起。72 小时东京地铁通票每天 ¥667 但不能乘坐 JR，都营巴士 ¥210，出租车 ¥500 起。",
      "/zh-cn/guides/transport/sapporo-to-niseko-transfer":
        "滑雪巴士从札幌站 ¥6,000、3 小时 6 分到 Hirafu 各酒店站，可放滑雪装备；中央巴士高速二世谷号到俱知安 ¥2,320、无需预约。JR 经小樽换乘、新千岁机场直达巴士与包车比较。",
      "/zh-cn/guides/transport/jr-pass-guide":
        "JR Pass 全国版攻略：2026 年 10 月 1 日起 7 天 ¥53,000（官网仍 ¥50,000）、14 天 ¥84,000、21 天 ¥105,000。购买、兑换和订座方法，以及东京、京都、大阪、广岛一圈是否划算。",
      "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen":
        "希望号最快 2 小时 21 分。指定席 ¥14,720（smartEX ¥14,520）、自由席 ¥13,870，JR Pass 乘希望号另付 ¥4,960。smartEX、Klook 与车站购票比较，以及 2027 年涨价。",
      "/zh-cn/guides/transport/tokyo-to-osaka-night-bus":
        "夜间巴士约 8–10 小时，12 月每晚最便宜座位 ¥3,000–¥8,900（新干线自由席 ¥13,870）。JR Dream 号、WILLER EXPRESS、VIP Liner 对比，Busta 新宿与东京站上车，行李规定，以及 6:00–7:30 到达大阪后的早上。",
      "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen":
        "希望号最快 1 小时 33 分直达，smartEX 指定席 ¥11,100。JR Pass 可乘光号（1 小时 41 分起），从名古屋前往吉卜力公园、乐高乐园、白川乡与伊势的交通。",
      "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen":
        "希望号 2 小时 12 分、每小时 8–12 班。smartEX 指定席 ¥13,970、自由席 ¥13,320，JR Pass 乘希望号另付 ¥4,960。京都站 11、12 号站台，以及在东京、品川、新横滨哪一站下车。",
      "/zh-cn/guides/transport/tokyo-to-kyoto":
        "希望号约 2 小时 15 分、smartEX 指定席 ¥13,970，夜行巴士 ¥2,500 起。JR Pass 只走一次往返不划算，看富士山坐右侧 E 座，以及到达京都前该预订什么。",
      "/zh-cn/guides/transport/kyoto-transportation":
        "京都交通攻略：市营公交车统一票价 ¥230，地铁 ¥220–¥360，地铁巴士一日券 ¥1,100 坐到第 5 次起划算。从京都站到伏见稻荷坐 JR 5 分钟，清水寺周末和节假日坐 EX 巴士 12 分钟，金阁寺坐地铁再换公交车；可付现金或 ICOCA。",
      "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
        "东京到京都新干线订票：smartEX 希望号指定席 ¥13,970，Japan Bullet Train 英文订票 ¥16,550 起。乘车日 1 个月前 10:00 开售，每天 154 班，用二维码通过东京和京都的检票口。",
      "/zh-cn/guides/transport/smartex-guide":
        "smartEX 新干线订票教程：JR 官方新干线订票服务免年费，年满 18 岁可用通过 3-D Secure 验证的境外信用卡注册。东海道、山阳、九州新干线乘车 1 个月前日本时间 10:00 开售，东京到京都希望号指定席 ¥13,970，凭二维码或 IC 卡进站；不能和 JR Pass 一起使用。",
      "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online":
        "新干线订票：乘车 1 个月前日本时间 10:00 开售，东京到京都希望号指定席 ¥13,970。比较 smartEX 等 4 个 JR 网站（不收手续费）和 Japan Bullet Train（每人每段 ¥1,830–¥3,430），自由席 ¥13,320，三边之和 161–250 厘米的行李需预约带大件行李存放区的座位。",
      "/zh-cn/guides/transport/osaka-metro-pass":
        "Enjoy Eco Card 平日 ¥820、周末 ¥620、儿童 ¥310，平日乘第 4 次 ¥240 区间起就划算。26 小时券与 48 小时券已停售，两天改用 ¥1,200 的 Yoh-okoshi 30h Pass，以及与大阪周游卡的比较。",
      "/zh-cn/guides/attractions/tokyo-subway-ticket":
        "东京地铁通票 24 小时 ¥1,000、48 小时 ¥1,500、72 小时 ¥2,000（2026 年 3 月 14 日起），72 小时券每天乘 3–4 次就划算。可乘东京Metro 与都营地铁全线，不能乘 JR，以及在成田、羽田哪里买。",
      "/zh-cn/guides/transport/tokyo-wide-pass":
        "JR东京广域周游券连续 3 天成人 ¥16,000、儿童 ¥8,000。河口湖 ¥8,400 加轻井泽 ¥11,860 往返共 ¥20,260，两趟一日游就划算。可乘新干线、富士回游与前往日光的直通特急，不能乘东海道新干线与地铁。",
      "/zh-cn/guides/transport/jr-east-pass":
        "JR东日本铁路周游券连续 5 天 ¥35,000、10 天 ¥50,000。东北地区与长野、新潟地区周游券已于 2026 年 3 月 13 日停售，合并为一张。可乘东北、上越新干线与到上越妙高的北陆新干线，不含金泽与东海道新干线。",
      "/zh-cn/guides/transport/kansai-wide-area-pass":
        "JR 关西广域铁路周游券连续 5 天成人 ¥12,000、儿童 ¥6,000。可乘新大阪–冈山的山阳新干线指定席与 HARUKA、KONOTORI、KUROSHIO，到城崎温泉、天桥立、白滨、高松。往返城崎温泉单独购票 ¥12,280，5 天环线行程 ¥25,860。",
      "/zh-cn/guides/transport/kansai-hokuriku-area-pass":
        "JR 关西&北陆地区铁路周游券连续 7 天成人 ¥19,000、儿童 ¥9,500。可乘雷鸟号与敦贺–上越妙高的北陆新干线指定席，从关西机场、大阪、京都到福井、金泽、富山。关西机场 → 京都 → 金泽 → 富山 → 大阪分别买票 ¥21,090；不去富山的往返用单程票 ¥18,400 更便宜。",
      "/zh-cn/guides/transport/hokuriku-arch-pass":
        "北陆拱型铁路周游券连续 7 天成人 ¥35,000、儿童 ¥17,500。可乘东京–敦贺的北陆新干线、雷鸟号、HARUKA 与成田特快，不含东海道新干线。东京 → 金泽 → 京都 → 大阪单独购票 ¥21,480，加上长途往返才划算。",
      "/zh-cn/guides/transport/kintetsu-rail-pass":
        "近铁周游券 1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700，特急券另购，仅凭 JR Pass 无法乘坐近铁。大阪–奈良往返 ¥1,360 不划算，同一天游览大阪、奈良、京都（¥2,580）可省 ¥680。",
      "/zh-cn/guides/transport/jr-kyushu-rail-pass":
        "JR九州铁路周游券北部九州版 3 天 ¥15,000、全九州版 3 天 ¥22,000、南部九州版 ¥12,000，2026 年 10 月 1 日后价格不变。从博多往返长崎与由布院单独购票 ¥25,240，两趟长途就划算。",
      "/zh-cn/guides/transport/yufuin-no-mori-train":
        "由布院之森全车指定席，博多 9:17、10:11、14:38 发车，到由布院约 2 小时 10～20 分钟。持 JR Pass 或北部九州、全九州版周游券可以在九州的车站免费订座；没有周游券单程 ¥6,130。",
      "/zh-cn/guides/transport/sunq-pass":
        "SUNQ PASS 九州巴士周游券电子票全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500，纸质票贵 ¥1,500–¥2,000。约 2,400 条高速巴士、常规巴士和部分渡轮线路，电子 3 天券可在 5 天内任选 3 天使用；不能乘坐 JR 列车。",
      "/zh-cn/guides/transport/sapporo-furano-area-pass":
        "JR 札幌-富良野区域铁路周游券入境前购买连续 4 天成人 ¥11,000、儿童 ¥5,500（车站购买 ¥12,000），全年发售。可乘新千岁机场、札幌、小樽、旭川、美瑛、富良野之间的 JR 北海道列车，不含 TOMAMU。经由旭川的札幌–富良野往返普通票价 ¥13,520，冬季也更划算。",
      "/zh-cn/guides/transport/sapporo-to-furano":
        "札幌到富良野 交通 攻略 2026-27：JR 经泷川约 2 小时（约 ¥4,760）、经旭川约 2 小时 45 分（¥6,760）；中央巴士高速富良野号 3 小时 ¥2,700，冬季每天 6 班，不用预约。冬季薰衣草特急停运，另比较新千岁机场出发的 Resort Liner（¥6,000）、滑雪巴士和一日游。",
      "/zh-cn/guides/transport/shirakawa-go-bus":
        "白川乡巴士 预约攻略 2026：金泽出发 ¥2,900、75～85 分钟、每天 11 班，全部预约制；高山出发 ¥2,900、约 50 分钟，部分班次无需预约。不能用 JR Pass；点灯活动日（2027 年 1 月 11、17、24、31 日）末班车早于亮灯结束，回程要乘夜间亮灯巴士。",
      "/zh-cn/guides/transport/tokyo-to-hakuba":
        "东京到白马 交通攻略 2026-27：北陆新干线到长野站＋Alpico 巴士 ¥11,750，最快 2 小时 50 分（巴士冬季实行预约制）；新宿直达巴士 5 小时 13 分 ¥6,400 起，夜间巴士不能托运滑雪板；羽田、成田出发的 Nagano Snow Shuttle ¥12,900～¥13,400（不含税）。",
      "/zh-cn/guides/transport/hokkaido-rail-pass":
        "JR 北海道铁路周游券预购 5 日 ¥22,000、7 日 ¥28,000、10 日 ¥37,000，不能乘北海道新干线。札幌–函馆往返 ¥19,540，只在札幌、富良野、旭川之间移动时 ¥11,000 的区域周游券更划算。",
      "/zh-cn/guides/transport/ic-cards-japan":
        "西瓜卡 Suica、PASMO、ICOCA、TOICA 全国通用。游客买哪张、免押金的 Welcome Suica 与 TOURIST PASMO（28 天）、¥500 押金怎么退，以及用 iPhone 添加。",
      "/zh-cn/guides/esim/best-esim-japan":
        "Klook 日本 eSIM，加上 Airalo、Holafly、eSIM Go、Sakura Mobile 的价格比较。",
      "/zh-cn/guides/esim/sakura-mobile-review":
        "Sakura Mobile 评测：旅行 eSIM ¥1,375 起，7 天 ¥4,620（每天 3 GB）或无限流量 ¥5,775，SIM 卡 ¥3,850 起，可在成田、羽田、关西、福冈机场柜台领取。带日本手机号码的月租套餐每月 ¥3,278 起，Trustpilot 4.8 分。",
      "/zh-cn/guides/esim/airalo-japan-review":
        "Airalo 日本 eSIM（Moshi Moshi）测评：使用 SoftBank 5G 网络，KDDI、Rakuten 为其他可用网络，仅限上网。价格与 Simbye、Japan Wireless、Klook eSIM 对比，以及出发前的设置方法。",
      "/zh-cn/guides/money/japan-ski-travel-insurance":
        "日本滑雪旅游保险推荐：SafetyWing Essential 4 周 US$62.72（10～39 岁），正规雪道内的双板与单板滑雪为基本保障，但不含雪道外与搜救；二世谷野雪区救援最低 ¥100,000 由本人承担。另比较 World Nomads、Heymondo 与北海道亲子滑雪的儿童条件。",
      "/zh-cn/guides/money/best-travel-insurance-japan":
        "日本旅游保险推荐：以游客身份入境不强制投保，但游客不在日本公共健康保险内。SafetyWing Essential 7 天 US$15.68、14 天 US$31.36（10～39 岁），境外医疗 US$250,000、没有免赔额；另比较 Heymondo、World Nomads 和 JNTO 公布的 ¥7.5 million／¥10 million 医疗费案例。",
      "/zh-cn/guides/money/japan-travel-insurance":
        "去日本旅游需要买旅游保险吗：以游客身份入境不强制投保，但 JNTO 强烈建议购买；没有保险要自付全部医疗费用，JNTO 案例为 ¥7.5 million 和 ¥10 million。另列初诊费约 ¥2,910、SafetyWing Essential 2 周 US$31.36（10～39 岁），以及到了日本以后能否购买。",
      "/zh-cn/guides/money/japan-travel-budget":
        "去日本旅游要多少钱：含住宿每人每天省钱型约 ¥11,850 以内，标准型 ¥14,030–¥20,540，舒适型约 ¥30,110 起；7 晚标准型约 ¥98,200–¥143,800。另列东京、京都、大阪、札幌的住宿税和一日票，以及 JR Pass 7 日券 ¥50,000 什么时候划算。",
      "/zh-cn/guides/money/currency-exchange-japan":
        "日元兑换哪里划算：2026年12月9日 $1 在成田机场 GPA 换 ¥156.49，东京 World Currency Shop 换 ¥156.98，中间汇率 ¥161.3（低 3.0%／2.7%）。用 Wise 卡在 7-Eleven 或日本邮政银行 ATM 取现，只付卡的手续费和每次最多 ¥220；另列机场 24 小时兑换和 ATM 限额。",
      "/zh-cn/guides/money/wise-vs-revolut-japan":
        "Wise 和 Revolut 哪个好：刷卡和周末消费选 Wise（中间汇率、换汇手续费 0.24% 起，没有列出周末加收费用）；经常取现选 Revolut（超出免费额度收 2%，英国 Wise 卡为 2.69%）。ATM 每月免费额度 Wise 250 GBP、Revolut Standard £200 或 5 次，日本账户都是 ¥25,000；另列 7-Eleven ATM 和 Apple Pay。",
      "/zh-cn/guides/money/wise-card-japan":
        "Wise 卡在日本能用吗：7-Eleven（Seven 银行）ATM 每次最多取现 ¥100,000，日本邮储银行 ATM ¥50,000（另收每次 ¥220）。每月 250 GBP、EUR 或 USD（澳大利亚 400 AUD）以内免费，之后收 2.69%；刷卡按中间汇率换汇约 0.4%，日元余额付款免费。实体 Suica 只能用现金充值。",
      "/zh-cn/guides/money/contactless-payment-japan":
        "日本信用卡非接触式支付：便利店和大型连锁店可用非接触式 Visa、Mastercard、JCB、Amex；2026 年 3 月 25 日起，关东 11 家铁路 729 个车站（含东京地铁全线和都营）的闸机可以直接拍卡，JR 东日本不行。东京地铁售票机不能用信用卡买普通车票；寺庙、路边摊和公交车仍需日元或交通卡。",
      "/zh-cn/guides/money/atms-in-japan":
        "日本 ATM 取现：境外卡可在 Seven 银行（7-Eleven）、日本邮储银行（邮局）、AEON 银行、Lawson 银行和 E-net（全家）的 ATM 取现。每次限额 Seven 银行 ¥100,000，日本邮储银行、AEON 银行和 Lawson 银行 ¥50,000；手续费日本邮储银行 ¥220，AEON 银行 2026 年 12 月 16 日起 ¥880，Seven 银行、Lawson 银行和 E-net 没有公布金额，确认前显示在屏幕上。",
      "/zh-cn/guides/money/best-travel-card-japan":
        "日本旅游银行卡推荐：多数游客选 Wise，按中间汇率换汇，ATM 每月免费取现澳大利亚 400 AUD、英国 250 GBP、美国 250 USD；英国选 Starling（境外消费和取现不收自家手续费），美国再加一张免境外交易手续费的信用卡。另列新加坡、马来西亚账户的额度和日本 ATM 手续费（日本邮政银行每次 ¥220）。",
      "/zh-cn/guides/money/how-much-yen-to-bring-japan":
        "日本旅游带多少日元现金：中等预算每天 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 周 ¥42,000～¥70,000，抵达时另备 ¥10,000～¥20,000；其余在 7-Eleven ATM 取现（每次 ¥100,000）。另列只收现金的地方与 ATM 手续费（日本邮政银行每次 ¥220）。",
      "/zh-cn/guides/esim/best-pocket-wifi-japan":
        "日本随身 WiFi 租赁，不限量上网每天 ¥830～¥1,980（含税）。Sakura Mobile 7 天 ¥8,558、Japan Wireless ¥9,960、Ninja WiFi 每天 ¥1,980，成田、羽田、关西机场柜台取件，邮筒归还。",
      "/zh-cn/guides/esim/japan-airport-sim-cards":
        "成田机场 SIM 卡在三座航站楼的出境审查前都能买到，柜台多数 07:00–21:00，各航站楼都有 GPA 自动售货机；羽田第1、第2航站楼售货机 05:00–24:00，第3航站楼有 24 小时 eSIM 售货机。AnyFone JAPAN 机场价目 ¥3,300 起，出发前买 eSIM 更便宜。",
      "/zh-cn/guides/esim/japan-esim-unlimited":
        "日本 eSIM 无限流量每天 $2.33–$5.42（7 天、15 天套餐），Simbye 7 天 $19.99 最便宜，但多数在每天 1～3 GB 后降速：eSIM Go 1 GB、Simbye 2 GB、Airalo 3 GB、Klook eSIM 10 GB。比较网络、热点共享上限与每天 3 GB 套餐。",
      "/zh-cn/guides/esim/japan-esim-price-tracker":
        "日本 eSIM 价格比较：各服务商官网价格每天或每月重新核对，列出 1 周 3–10 GB 和无限流量的价格区间、每 GB 和每天价格、各行程天数最便宜的套餐，以及机场门店价格。",
      "/zh-cn/guides/esim/best-esim-japan-reddit":
        "Reddit 网友常提的 Airalo、Holafly、eSIM Go 等 8 家日本 eSIM 上网卡，按官网 7 天价格对比推荐理由、网络、无限流量每天的高速流量和注意事项，并说明 docomo、SoftBank、KDDI 网络的区别。",
      "/zh-cn/guides/esim/japan-esim-data-plans":
        "日本 eSIM 流量套餐对比：每天约 1 GB（3 天 3 GB、1 周 7 GB、2 周 14 GB），看视频、共享网络或远程办公才需要无限流量。按使用方式选择套餐，并对比仅限上网、带日本手机号码与月租套餐。",
      "/zh-cn/guides/esim/how-to-set-up-esim-japan":
        "日本 eSIM 怎么设置：出发前在线购买，在家连上 Wi-Fi 扫描二维码安装（约 2 分钟），到达后启用线路并打开数据漫游（约 30 秒）。另列 iPhone 和 Android 的 5 个步骤、机场和电器店购买对比，以及有信号却不能上网、APN 和运营商锁的解决方法。",
    },
    englishTitle: "尚未推出中文版的内容",
    englishIntro:
      "京都与大阪的城市攻略、其他的一日游、铁路周游券、IC 卡、支付与货币，以及完整的门票价格总表，目前只有英文版。以下链接都是英文页：",
    faq: [
      {
        q: "去日本旅行要准备什么？",
        a: "出发前要准备好三样：需要指定日期或时段的门票、手机上网用的日本 eSIM，以及从机场到住宿的交通。东京迪士尼度假区和日本环球影城均不在入口售票，约 2 个月前开售，SHIBUYA SKY 在入场日 2 周前的日本时间 0:00 开售，日落时段最先售罄；eSIM 在出发前安装好，落地就能用地图和电子门票。",
      },
      {
        q: "日本哪些门票要提前订？",
        a: "必须提前在网上买的是东京迪士尼（每天 14:00 开售 2 个月后的同一天，门口不卖票）、日本环球影城（约 2 个月前开售，门口不售票）和两座 teamLab（指定入场时段）；SHIBUYA SKY 只有日落时段需要提前订。京都多数知名寺院可以直接前往，现场购票。时间均为日本时间，依据各官网，详见简体中文版的门票总览。",
      },
      {
        q: "这个网站有简体中文版吗？",
        a: `有，但不是全站。目前简体中文版共 ${editionPageCount("zh-cn")} 页（本页、门票总览与 ${editionGuideCount("zh-cn")} 篇攻略），优先翻译了销售和点击表现最好、且最需要提前预订的攻略。其余的攻略只有英文版，链接到那些页面时我们会标示「（英文）」。`,
      },
      {
        q: "怎么从英文页切换到简体中文？",
        a: "每个页面的右上角都有语言菜单（地球图标）。该页有简体中文版就直接跳到那一页；没有的话会回到这个简体中文首页。手机端位于菜单顶部，页脚也有一排语言链接。",
      },
      {
        q: "中文页的票价和英文页一样吗？",
        a: "一样。所有价格均来自相关商家的网站，中文版与英文版共用同一组数据与同一个核查日期，中文页面不会出现英文原版中没有的数字。",
      },
    ],
    itemListName: "日本旅行指南 2026 — Japan Travel Kit 简体中文版",
  },

  // ── 한국어 ────────────────────────────────────────────────────────────────
  ko: {
    eyebrow: "한국어판",
    titleLines: ["일본 여행 준비 가이드(2026): ", "티켓, 교통, eSIM"],
    subtitle: "미리 예약해야 하는 입장권, 해외 발급 카드로 결제할 수 있는 예약 사이트, 일본 도착 당일 필요한 준비물까지.",
    desc:
      "Japan Travel Kit 한국어판: 시부야 스카이, 팀랩 플래닛, 도쿄 디즈니랜드, " +
      "USJ 티켓과 일본 이심 비교 5편. 공식 요금 기준.",
    groups: [
      {
        key: "winter",
        label: "겨울 여행",
        desc: "12월부터 2월까지의 눈축제, 스키, 눈원숭이 — 무엇을 먼저 예약하고 어디서 출발할지.",
        routes: [
          "/ko/guides/attractions/sapporo-snow-festival-tours",
          "/ko/guides/attractions/sapporo-snow-festival-itinerary",
          "/ko/guides/attractions/hokkaido-winter-tours",
          "/ko/guides/attractions/sapporo-ski-day-trip",
          "/ko/guides/attractions/otaru-day-trip-from-sapporo",
          "/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
          "/ko/guides/attractions/niseko-ski-tours",
          "/ko/guides/attractions/niseko-lift-ticket",
          "/ko/guides/attractions/furano-lift-ticket",
          "/ko/guides/attractions/sapporo-teine-lift-ticket",
          "/ko/guides/attractions/tomamu-ice-village",
          "/ko/guides/attractions/zao-snow-monsters-tour",
          "/ko/guides/attractions/hokkaido-7-day-itinerary",
          "/ko/guides/attractions/japan-winter-itinerary",
          "/ko/guides/attractions/jigokudani-snow-monkey-tour",
          "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
          "/ko/guides/attractions/tokyo-snow-day-trip",
          "/ko/guides/attractions/hakuba-happo-one-lift-ticket",
          "/ko/guides/attractions/hakuba-iwatake-lift-ticket",
          "/ko/guides/attractions/shiga-kogen-lift-ticket",
          "/ko/guides/attractions/hakuba-goryu-47-lift-ticket",
          "/ko/guides/attractions/where-to-stay-in-hakuba",
          "/ko/guides/attractions/tsugaike-kogen-lift-ticket",
          "/ko/guides/attractions/fujiten-lift-ticket",
          "/ko/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
          "/ko/guides/attractions/shirakawago-winter-light-up",
        ],
      },
      {
        key: "tickets",
        label: "입장권",
        desc: "도쿄의 전망대, 미술관, 고카트, 그리고 오사카의 도톤보리 리버크루즈, 우메다 스카이빌딩, 오사카성 천수각, 가이유칸, 후지산 기슭의 후지큐 하이랜드, 히로시마 평화기념자료관 — 공식 요금과 예약 방법.",
        routes: [
          "/ko/guides/attractions/japan-attraction-ticket-prices",
          "/ko/guides/attractions/shibuya-sky-tickets",
          "/ko/guides/attractions/tokyo-skytree-tickets",
          "/ko/guides/attractions/tokyo-observation-decks",
          "/ko/guides/attractions/tokyo-sightseeing-bus-tour",
          "/ko/guides/attractions/teamlab-planets-tickets",
          "/ko/guides/attractions/teamlab-borderless-tickets",
          "/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets",
          "/ko/guides/attractions/teamlab-kyoto-tickets",
          "/ko/guides/attractions/teamlab-tokyo-tickets",
          "/ko/guides/attractions/dotonbori-river-cruise",
          "/ko/guides/attractions/tokyo-go-kart",
          "/ko/guides/attractions/osaka-go-kart",
          "/ko/guides/attractions/tea-ceremony-japan",
          "/ko/guides/attractions/samurai-ninja-experience-tokyo",
          "/ko/guides/attractions/tokyo-sushi-making-class",
          "/ko/guides/attractions/kyoto-tea-ceremony",
          "/ko/guides/attractions/umeda-sky-building-tickets",
          "/ko/guides/attractions/osaka-castle-tickets",
          "/ko/guides/attractions/kenrokuen-garden-tickets",
          "/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets",
          "/ko/guides/attractions/osaka-attractions-pass",
          "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo",
          "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo",
          "/ko/guides/attractions/fuji-q-highland-tickets",
          "/ko/guides/attractions/hiroshima-peace-memorial-tours",
        ],
      },
      {
        key: "parks",
        label: "테마파크",
        desc: "도쿄 디즈니랜드와 유니버설 스튜디오 재팬: 티켓 종류와 해외에서 사는 방법.",
        routes: [
          "/ko/guides/attractions/tokyo-disney-tickets",
          "/ko/guides/attractions/tokyo-disneysea-tickets",
          "/ko/guides/attractions/tokyo-disney-hotels",
          "/ko/guides/attractions/usj-tickets-express-pass",
          "/ko/guides/attractions/tokyo-joypolis-tickets",
          "/ko/guides/attractions/sanrio-puroland-tickets",
          "/ko/guides/attractions/hirakata-park-tickets",
          "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
        ],
      },
      {
        key: "daytrips",
        label: "근교 여행",
        desc: "도쿄에서 다녀오는 하코네, 교토 아라시야마의 토롯코 열차, 간사이를 JR로 다니는 패스 — 티켓 가격과 예매 시기.",
        routes: [
          "/ko/guides/attractions/hakone-free-pass",
          "/ko/guides/attractions/hakone-ryokan-private-onsen",
          "/ko/guides/attractions/sagano-romantic-train-tickets",
          "/ko/guides/attractions/kansai-area-pass",
          "/ko/guides/attractions/amanohashidate-ine-day-trip",
          "/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka",
          "/ko/guides/attractions/japan-cherry-blossom-season",
          "/ko/guides/attractions/kumano-kodo-tour",
        ],
      },
      {
        key: "prep",
        label: "여행 준비",
        desc: "도착해서 가장 먼저 쓰는 모바일 데이터, 신치토세 공항에서 삿포로 시내까지 가는 법, 도쿄, 나고야, 오사카, 교토를 잇는 신칸센.",
        routes: [
          "/ko/guides/esim/best-esim-japan",
          "/ko/guides/esim/japan-airport-sim-cards",
          "/ko/guides/esim/best-pocket-wifi-japan",
          "/ko/guides/esim/japan-esim-unlimited",
          "/ko/guides/esim/japan-esim-price-tracker",
          "/ko/guides/esim/best-esim-japan-reddit",
          "/ko/guides/esim/japan-esim-data-plans",
          "/ko/guides/esim/how-to-set-up-esim-japan",
          "/ko/guides/esim/sakura-mobile-review",
          "/ko/guides/esim/airalo-japan-review",
          "/ko/guides/money/japan-ski-travel-insurance",
          "/ko/guides/money/best-travel-insurance-japan",
          "/ko/guides/money/japan-travel-insurance",
          "/ko/guides/money/japan-travel-budget",
          "/ko/guides/money/currency-exchange-japan",
          "/ko/guides/money/wise-vs-revolut-japan",
          "/ko/guides/money/wise-card-japan",
          "/ko/guides/money/contactless-payment-japan",
          "/ko/guides/money/atms-in-japan",
          "/ko/guides/money/best-travel-card-japan",
          "/ko/guides/money/how-much-yen-to-bring-japan",
          "/ko/guides/transport/new-chitose-airport-to-sapporo",
          "/ko/guides/transport/tokyo-airport-transfer",
          "/ko/guides/transport/osaka-airport-transfer",
          "/ko/guides/transport/haruka-vs-nankai-rapit",
          "/ko/guides/transport/kansai-airport-to-kyoto",
          "/ko/guides/transport/osaka-to-kyoto",
          "/ko/guides/transport/osaka-transportation",
          "/ko/guides/transport/skyliner-vs-nex",
          "/ko/guides/transport/tokyo-transportation",
          "/ko/guides/transport/sapporo-to-niseko-transfer",
          "/ko/guides/transport/jr-pass-guide",
          "/ko/guides/transport/tokyo-to-osaka-shinkansen",
          "/ko/guides/transport/tokyo-to-osaka-night-bus",
          "/ko/guides/transport/tokyo-to-nagoya-shinkansen",
          "/ko/guides/transport/kyoto-to-tokyo-shinkansen",
          "/ko/guides/transport/tokyo-to-kyoto",
          "/ko/guides/transport/kyoto-transportation",
          "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
          "/ko/guides/transport/smartex-guide",
          "/ko/guides/transport/how-to-book-shinkansen-tickets-online",
          "/ko/guides/transport/osaka-metro-pass",
          "/ko/guides/attractions/tokyo-subway-ticket",
          "/ko/guides/transport/tokyo-wide-pass",
          "/ko/guides/transport/jr-east-pass",
          "/ko/guides/transport/hokuriku-arch-pass",
          "/ko/guides/transport/kansai-wide-area-pass",
          "/ko/guides/transport/kansai-hokuriku-area-pass",
          "/ko/guides/transport/kintetsu-rail-pass",
          "/ko/guides/transport/jr-kyushu-rail-pass",
          "/ko/guides/transport/yufuin-no-mori-train",
          "/ko/guides/transport/sunq-pass",
          "/ko/guides/transport/hokkaido-rail-pass",
          "/ko/guides/transport/sapporo-furano-area-pass",
          "/ko/guides/transport/sapporo-to-furano",
          "/ko/guides/transport/tokyo-to-hakuba",
          "/ko/guides/transport/shirakawa-go-bus",
          "/ko/guides/transport/ic-cards-japan",
        ],
      },
    ],
    blurbs: {
      "/ko/guides/attractions/sapporo-snow-festival-tours":
        "2027년 2월 4~11일, 세 회장 모두 무료. 먼저 예약할 것은 숙소와 근교 당일 투어입니다.",
      "/ko/guides/attractions/sapporo-snow-festival-itinerary":
        "삿포로 눈축제 여행 코스: 2027년 2월 4~11일 중 3일로 오도리·TV 타워·스스키노, 2일째 오타루 눈빛거리 축제(2월 6~13일), 3일째 쓰도무 또는 스키. 교통, 숙소 위치, 예약 시기까지 정리했습니다.",
      "/ko/guides/attractions/otaru-day-trip-from-sapporo":
        "삿포로 오타루 당일치기는 JR 쾌속 에어포트로 약 35분, 편도 ¥800이고 예약이 필요 없습니다. 운하·사카이마치·스시 반나절 코스, 요이치 닛카 증류소는 예약 필요, 눈빛거리 축제는 2027년 2월 6~13일.",
      "/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
        "아사히야마 동물원 당일치기: 입장료 성인 ¥1,000, 중학생 이하 무료, 겨울 운영 시간 10:30~15:30(2026년 11월 11일~12월 29일, 2027년 1월 2일~4월 7일, 2월 5~7일은 20:30까지). 삿포로에서 JR로 아사히카와까지 약 1시간 30분, 버스로 약 40분 가는 방법과 비에이 아오이이케를 함께 도는 삿포로 출발 투어를 정리했습니다.",
      "/ko/guides/attractions/hokkaido-winter-tours":
        "아사히야마 동물원 펭귄 산책(12월 하순~3월 중순)과 비에이 아오이이케 야간 조명, 오타루, 요이치, 스키, 시코쓰호 얼음 축제까지 삿포로 출발 겨울 당일 투어 6가지를 비교했습니다. 투어와 JR 비교, 2027년 겨울 행사 일정도 정리했습니다.",
      "/ko/guides/attractions/sapporo-ski-day-trip":
        "삿포로 스키장 당일치기: 테이네는 시내에서 차로 약 40분이며 2026년 11월 22일에 개장했고, 키로로와 루스츠는 11월 28일 개장입니다. 테이네 1일 리프트권은 현장 매표소 ¥9,800, 온라인 ¥8,800이며 야간 스키, 시즌 일정, 삿포로 출발 스키 투어를 비교했습니다.",
      "/ko/guides/attractions/niseko-ski-tours":
        "신치토세 공항 셔틀, 스키 강습, 4개 스키장 선택, 삿포로 출발 스키 투어.",
      "/ko/guides/attractions/niseko-lift-ticket":
        "니세코 유나이티드 올 마운틴 패스는 성수기 1일 ¥13,500, 평상시 ¥12,600이고, 히라후·하나조노 리프트권은 ¥12,500입니다. 어린이 요금, 야간 스키, 온라인 예매.",
      "/ko/guides/attractions/sapporo-teine-lift-ticket":
        "삿포로시 안에 있는 테이네 스키장의 2026-27 성인 1일권은 12월 19일~3월 7일 현장 매표소 ¥9,800, 온라인 ¥8,800이고, 65세 이상·13~18세는 ¥8,500, 4~12세는 ¥6,500, 3세 이하는 무료입니다. 16:00~20:00 야간권 ¥3,900(온라인 ¥2,900)과 삿포로 시내 출발 버스·리프트권 패키지도 정리했습니다.",
      "/ko/guides/attractions/furano-lift-ticket":
        "후라노 스키장 성인 1일권은 일반 시즌(12월 5일~3월 22일) ¥9,000, 시즌 초와 봄 ¥7,500이며 60세 이상은 ¥500 저렴하고 초등학생 이하 어린이는 무료입니다. 4시간권 ¥8,200, 야간권 ¥3,100/¥3,900, SEIBU PRINCE CLUB 회원 ¥7,500, 리프트권이 포함된 삿포로 출발 스키 버스도 정리했습니다.",
      "/ko/guides/attractions/tomamu-ice-village":
        "도마무 아이스 빌리지는 12월 20일~3월 10일 매일 17:00~22:00(최종 입장 21:30) 운영하며, 당일 방문객 ¥600, 도마무 더 타워·리조나레 도마무 투숙객은 무료입니다. 얼음 호텔·얼음 교회는 1월 20일부터, 삿포로(JR 약 100분, ¥5,880)와 신치토세 공항에서 가는 법도 정리했습니다.",
      "/ko/guides/attractions/zao-snow-monsters-tour":
        "자오 수빙(스노우 몬스터)은 12월~3월 초, 절정은 2월입니다. 자오 로프웨이 정상 왕복 성인 ¥4,400(마지막 상행 16:00), 도쿄(야마가타 신칸센 약 2시간 30분 + 버스 ¥1,200)와 센다이에서 가는 법, 야간 조명 투어, 센다이 출발 당일 투어와 도쿄 출발 2일 투어를 정리했습니다.",
      "/ko/guides/attractions/hokkaido-7-day-itinerary":
        "7일 일정을 날짜별로 정리하고 교통패스 요금 비교와 겨울철 조정 방법을 담았습니다.",
      "/ko/guides/transport/jr-pass-guide":
        "JR 패스 구매 방법과 2026년 10월 1일 새 가격: 7일권 ¥53,000(공식 사이트는 ¥50,000), 14일권 ¥84,000, 21일권 ¥105,000. 교환권, 좌석 예약, 도쿄·교토·오사카·히로시마 일정에서 패스가 더 저렴한지 정리했습니다.",
      "/ko/guides/transport/tokyo-to-osaka-shinkansen":
        "노조미 최단 2시간 21분. 지정석 ¥14,720(smartEX ¥14,520), 자유석 ¥13,870, JR 패스는 노조미 ¥4,960 추가. smartEX, 클룩, 역 구매 비교와 2027년 요금 인상.",
      "/ko/guides/transport/tokyo-to-osaka-night-bus":
        "야간버스는 8~10시간, 12월 밤 가장 싼 좌석 ¥3,000~¥8,900(신칸센 자유석 ¥13,870). JR 드림호, 윌러 익스프레스, VIP 라이너 비교, 바스타 신주쿠와 도쿄역 출발, 짐 규정, 6:00~7:30 도착 후 오사카에서 보내는 아침.",
      "/ko/guides/transport/tokyo-to-nagoya-shinkansen":
        "노조미 최단 1시간 33분, 환승 없음. smartEX 지정석 ¥11,100, JR 패스는 히카리(1시간 41분~) 이용. 나고야에서 지브리 파크, 레고랜드, 시라카와고, 이세 가는 법.",
      "/ko/guides/transport/new-chitose-airport-to-sapporo":
        "JR 쾌속 에어포트로 삿포로까지 37분 ¥1,230, 막차 23:21. 공항버스는 약 70분 ¥1,500이며, 12월 11일부터 바뀌는 버스 노선, 택시 겨울 할증, 눈 오는 날 고르는 법도 정리했습니다.",
      "/ko/guides/transport/tokyo-airport-transfer":
        "나리타 공항에서 도쿄 시내 가는 법: 가장 빠른 스카이라이너는 게이세이 우에노까지 41분 ¥2,580, 가장 저렴한 게이세이 본선 특급 ¥1,060, 도쿄역은 N'EX 최단 53분 ¥3,140. 하네다 공항은 게이큐 시나가와까지 11분 ¥330, 리무진 버스와 정액 택시(¥23,500~)도 비교했습니다.",
      "/ko/guides/transport/osaka-airport-transfer":
        "난바는 라피트 최단 34분 ¥1,410, 우메다는 JR 쾌속 ¥1,210 또는 하루카 ¥1,900. 리무진 버스 ¥1,400, 이타미 공항 ¥650, 자정 이후에 도착할 때의 이동 방법도 정리했습니다.",
      "/ko/guides/transport/haruka-vs-nankai-rapit":
        "교토는 하루카(¥2,700, 약 75분), 난바는 라피트(¥1,410, 최단 34분). 덴노지 ¥1,600, 오사카역과 신오사카 ¥1,900, JR 패스는 하루카만 이용 가능하며 HARUKA 편도 티켓은 출국 전에 구매해야 합니다.",
      "/ko/guides/transport/kansai-airport-to-kyoto":
        "하루카는 약 75분 ¥2,700으로 가장 빠르고 저렴하며, 리무진 버스는 약 1시간 25~30분 ¥2,800으로 23:20까지 운행합니다. 야사카 합승 셔틀은 1인 ¥4,300이며, 막차 이후 이동 방법과 ICOCA & HARUKA 판매 종료도 정리했습니다.",
      "/ko/guides/transport/osaka-to-kyoto":
        "환승 없는 직통 열차 네 가지 비교: 한큐 ¥410(약 43분)이 가장 저렴하고, JR 신쾌속 ¥580(약 29분), 기온시조까지 게이한 ¥490, 신칸센 13~15분. JR 패스 사용 여부, 교토 도착역, 당일치기 출발 시각도 정리했습니다.",
      "/ko/guides/transport/osaka-transportation":
        "지하철 1회 ¥190~¥390, 우메다~난바 ¥240. 엔조이 에코 카드는 평일 ¥820, 주말 ¥620으로 4회(주말 3회) 이상 타면 더 저렴합니다. ICOCA와 Suica, 미도스지선, 주요 관광지 가는 법도 정리했습니다.",
      "/ko/guides/transport/skyliner-vs-nex":
        "우에노는 스카이라이너(¥2,580, 41분, 온라인 ¥2,310), 도쿄역, 신주쿠, 시부야, 요코하마는 N'EX(도쿄 ¥3,140, 53분, 신주쿠 ¥3,330). JR 패스는 N'EX만 이용 가능하며 왕복 ¥4,500과 ¥5,200도 비교했습니다.",
      "/ko/guides/transport/tokyo-transportation":
        "도쿄 교통 총정리: Suica 교통카드로 하루 4회 타면 약 ¥620~¥840이며 JR은 ¥155, 도쿄 메트로는 ¥178부터입니다. 72시간 도쿄 서브웨이 티켓은 하루 ¥667이지만 JR은 탈 수 없고, 도에이 버스는 ¥210, 택시는 ¥500부터입니다.",
      "/ko/guides/transport/sapporo-to-niseko-transfer":
        "스키 버스는 삿포로역에서 히라후 호텔 정류장까지 ¥6,000, 3시간 6분이며 스키를 실을 수 있습니다. 주오버스 고속 니세코호는 굿찬까지 ¥2,320이고 예약이 필요 없습니다. 오타루 환승 JR, 신치토세 공항 직행 버스, 전용 차량도 비교했습니다.",
      "/ko/guides/transport/kyoto-to-tokyo-shinkansen":
        "노조미 2시간 12분, 1시간에 8~12편. smartEX 지정석 ¥13,970, 자유석 ¥13,320, JR 패스는 노조미 ¥4,960 추가. 교토역 11, 12번 선과 도쿄, 시나가와, 신요코하마 중 내릴 역.",
      "/ko/guides/transport/tokyo-to-kyoto":
        "노조미 약 2시간 15분, smartEX 지정석 ¥13,970, 야간버스는 ¥2,500부터입니다. JR 패스는 왕복만으로는 이득이 아니며, 후지산은 오른쪽 E석에서 보입니다.",
      "/ko/guides/transport/kyoto-transportation":
        "교토 교통 정리: 시버스 ¥230 균일, 지하철 ¥220~¥360, 지하철·버스 1일권 ¥1,100은 5번째 승차부터 더 저렴합니다. 교토역에서 후시미이나리는 JR 5분, 기요미즈데라는 주말·공휴일 EX 버스 12분, 금각사는 지하철과 버스로 갑니다. 현금·ICOCA 결제 방법도 정리했습니다.",
      "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
        "도쿄 교토 신칸센 예매: smartEX 노조미 지정석 ¥13,970, Japan Bullet Train 영어 예매 ¥16,550부터. 승차일 1개월 전 10:00에 판매가 시작되고 하루 154편이며, QR 코드로 도쿄역과 교토역 개찰구를 통과합니다.",
      "/ko/guides/transport/smartex-guide":
        "스마트EX 예약 방법: JR 공식 신칸센 예약 서비스로 연회비가 없고, 만 18세 이상이면 3-D Secure 인증을 통과하는 해외 발급 카드로 회원가입할 수 있습니다. 도카이도·산요·규슈 신칸센은 승차 1개월 전 일본 시간 10:00에 판매가 시작되며 도쿄–교토 노조미 지정석은 ¥13,970, QR코드나 IC 카드로 탑승하고 JR 패스와는 함께 쓸 수 없습니다.",
      "/ko/guides/transport/how-to-book-shinkansen-tickets-online":
        "신칸센 예약 방법: 승차 1개월 전 일본 시간 10:00에 판매가 시작되고, 도쿄–교토 노조미 지정석은 ¥13,970입니다. 스마트EX 등 JR 사이트 4곳(수수료 없음)과 Japan Bullet Train(1인·편도 ¥1,830–¥3,430)을 비교했고, 자유석은 ¥13,320, 세 변의 합이 161~250cm인 짐은 대형 수하물 공간이 있는 좌석을 예약해야 합니다.",
      "/ko/guides/transport/osaka-metro-pass":
        "엔조이 에코 카드는 평일 ¥820, 주말 ¥620, 어린이 ¥310이며, 평일에는 ¥240 구간을 4회 이상 이용하면 더 저렴합니다. 26시간권과 48시간권은 판매가 끝났고, 이틀이라면 ¥1,200인 요오코시 30h 패스를 오사카 주유패스와 비교했습니다.",
      "/ko/guides/attractions/tokyo-subway-ticket":
        "도쿄 서브웨이 티켓은 2026년 3월 14일부터 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000이며, 72시간권은 하루 3~4회 이상 이용하면 더 저렴합니다. 도쿄 메트로와 도에이 지하철 전 노선에 유효하고 JR은 탈 수 없습니다.",
      "/ko/guides/transport/tokyo-wide-pass":
        "JR 도쿄 와이드 패스는 연속 3일 성인 ¥16,000, 어린이 ¥8,000입니다. 가와구치코 ¥8,400 + 가루이자와 ¥11,860 왕복이 ¥20,260이므로 당일치기 2회면 더 저렴합니다. 신칸센, 후지카이유 특급, 닛코 직통 특급은 이용할 수 있고 도카이도 신칸센과 지하철은 탈 수 없습니다.",
      "/ko/guides/transport/jr-east-pass":
        "JR 동일본 패스는 연속 5일 ¥35,000, 10일 ¥50,000입니다. 도호쿠 지역 패스와 나가노, 니가타 지역 패스는 2026년 3월 13일에 판매가 끝나고 하나로 통합되었습니다. 도호쿠, 조에쓰 신칸센과 조에쓰묘코까지의 호쿠리쿠 신칸센에 유효하고, 가나자와와 도카이도 신칸센은 제외됩니다.",
      "/ko/guides/transport/kansai-wide-area-pass":
        "JR 간사이 와이드 패스는 연속 5일 성인 ¥12,000, 어린이 ¥6,000입니다. 신오사카–오카야마 산요 신칸센 지정석과 하루카, 고노토리, 구로시오로 기노사키 온천, 아마노하시다테, 시라하마, 다카마쓰까지 갈 수 있습니다. 기노사키 온천 왕복은 개별 승차권 ¥12,280, 5일 순환 일정은 ¥25,860입니다.",
      "/ko/guides/transport/kansai-hokuriku-area-pass":
        "JR 간사이 호쿠리쿠 패스는 연속 7일 성인 ¥19,000, 어린이 ¥9,500입니다. 썬더버드와 쓰루가–조에쓰묘코 호쿠리쿠 신칸센 지정석으로 간사이 공항, 오사카, 교토에서 후쿠이, 가나자와, 도야마까지 갈 수 있습니다. 간사이 공항 → 교토 → 가나자와 → 도야마 → 오사카는 개별 승차권 ¥21,090이고, 도야마 없는 왕복은 편도 승차권 ¥18,400이 더 저렴합니다.",
      "/ko/guides/transport/hokuriku-arch-pass":
        "호쿠리쿠 아치 패스는 연속 7일 성인 ¥35,000, 어린이 ¥17,500입니다. 도쿄–쓰루가 호쿠리쿠 신칸센, 선더버드, 하루카, 나리타 익스프레스에 유효하고 도카이도 신칸센은 제외됩니다. 도쿄 → 가나자와 → 교토 → 오사카는 개별 승차권 ¥21,480이라 긴 왕복 구간을 더해야 더 저렴합니다.",
      "/ko/guides/transport/kintetsu-rail-pass":
        "긴테쓰 레일 패스는 1day ¥1,900, 2day ¥3,700, 5day ¥4,900, 5day plus ¥6,700이며 특급권은 별도이고 JR 패스로는 탈 수 없습니다. 오사카–나라 왕복(¥1,360)은 개별 승차권이 더 저렴하고, 하루에 오사카, 나라, 교토를 돌면(¥2,580) ¥680을 아낍니다.",
      "/ko/guides/transport/jr-kyushu-rail-pass":
        "JR 큐슈 레일패스는 북큐슈 3일 ¥15,000, 전큐슈 3일 ¥22,000, 남큐슈 ¥12,000으로 2026년 10월 1일 이후에도 가격이 같습니다. 하카타에서 나가사키와 유후인을 왕복하면 개별 승차권이 ¥25,240이므로 장거리 왕복 2회부터 패스가 더 저렴합니다.",
      "/ko/guides/transport/yufuin-no-mori-train":
        "유후인노모리는 전석 지정석이며 하카타에서 9:17, 10:11, 14:38에 출발해 유후인까지 약 2시간 10~20분 걸립니다. JR패스나 북큐슈·전큐슈 패스가 있으면 큐슈의 역에서 무료로 좌석을 예약하고, 패스 없이는 편도 ¥6,130입니다.",
      "/ko/guides/transport/sunq-pass":
        "산큐패스(SUNQ Pass) 디지털 티켓은 전큐슈 3일 ¥12,000, 4일 ¥15,000, 북큐슈 ¥10,000, 남큐슈 ¥8,500이며 종이 티켓은 ¥1,500~¥2,000 더 비쌉니다. 고속버스, 노선버스, 일부 페리 약 2,400개 노선에 사용할 수 있고, 디지털 3일권은 5일 중 원하는 3일에 사용합니다. JR 열차에는 사용할 수 없습니다.",
      "/ko/guides/transport/sapporo-furano-area-pass":
        "JR 삿포로-후라노 지역 패스는 사전 구매 시 연속 4일 성인 ¥11,000, 어린이 ¥5,500(역 구매 ¥12,000)이며 연중 판매됩니다. 신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노 사이의 JR 홋카이도 열차에 적용되고 도마무는 제외됩니다. 아사히카와 경유 삿포로–후라노 왕복이 정규 요금 ¥13,520이라 겨울에도 패스가 더 저렴합니다.",
      "/ko/guides/transport/sapporo-to-furano":
        "삿포로 후라노 가는법: JR은 다키카와 경유 약 2시간(약 ¥4,760), 아사히카와 경유 약 2시간 45분(¥6,760)이고, 주오버스 고속 후라노호는 3시간 ¥2,700(겨울 하루 6편, 예약 불필요)입니다. 겨울에는 라벤더 익스프레스가 운행하지 않으며, 신치토세 공항 출발 리조트 라이너(¥6,000)와 겨울 스키 버스, 당일 투어도 비교했습니다.",
      "/ko/guides/transport/shirakawa-go-bus":
        "시라카와고 버스 예약: 가나자와에서 ¥2,900, 75~85분, 하루 11편, 전 편 예약제이고, 다카야마에서 ¥2,900, 약 50분이며 일부 편은 예약 없이 탈 수 있습니다. JR 패스는 사용할 수 없고, 야간 조명 행사일(2027년 1월 11, 17, 24, 31일)에는 막차가 야간 조명이 끝나기 전에 출발하므로 야간 조명 버스를 이용하세요.",
      "/ko/guides/transport/tokyo-to-hakuba":
        "도쿄에서 하쿠바 가는 법: 호쿠리쿠 신칸센으로 나가노역까지 간 뒤 알피코 버스로 ¥11,750, 최단 2시간 50분(겨울 버스는 예약제)입니다. 바스타 신주쿠 직행버스는 5시간 13분 ¥6,400부터이며 야간버스에는 스키를 실을 수 없고, 하네다·나리타 출발 나가노 스노 셔틀은 ¥12,900~¥13,400(세금 별도)입니다.",
      "/ko/guides/transport/hokkaido-rail-pass":
        "JR 홋카이도 레일패스는 사전 구매 시 5일 ¥22,000, 7일 ¥28,000, 10일 ¥37,000이며 홋카이도 신칸센은 이용할 수 없습니다. 삿포로–하코다테 왕복이 ¥19,540이고, 삿포로, 후라노, 아사히카와 사이만 다닌다면 ¥11,000 에리어 패스가 더 저렴합니다.",
      "/ko/guides/transport/ic-cards-japan":
        "Suica, PASMO, ICOCA, TOICA는 전국에서 사용할 수 있습니다. 여행자에게 맞는 카드, 보증금 없는 Welcome Suica와 TOURIST PASMO(28일), 보증금 ¥500 환불, 아이폰 등록 방법을 정리했습니다.",
      "/ko/guides/attractions/shirakawago-winter-light-up":
        "시라카와고 겨울 야간 조명 행사는 2027년 1월 11, 17, 24, 31일 4일 저녁, 17:30~19:30이며 완전 사전 예약제로 당일 입장권이 없습니다. 나고야, 다카야마, 가나자와 출발 야간 조명 버스를 비교했습니다.",
      "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
        "도쿄역에서 신칸센 직행 71분, JR 패스 사용 가능. 리프트권 ¥8,000, 12월 19일 개장, 남부 에어리어는 이번 시즌 휴업.",
      "/ko/guides/attractions/tokyo-snow-day-trip":
        "예티는 운영 중이며 신주쿠에서 라이너 버스로 2시간 30분, 후지텐은 12월 하순, 갈라유자와는 12월 19일 개장. 세 곳 모두 썰매와 눈놀이장이 있고, 눈 체험 투어는 12월 하순부터가 좋습니다.",
      "/ko/guides/attractions/hakuba-goryu-47-lift-ticket":
        "하쿠바 고류·하쿠바 47 공통 리프트권은 성인 1일 매표소 ¥10,000, 온라인 ¥9,500(온라인 3일권 ¥25,000)이고, 온라인 얼리버드는 12월 15일에 종료되었습니다. 13~22세 청소년 요금 ¥6,500은 매표소에서만 판매하며, 하쿠바에서 야간 스키를 운영하는 곳은 고류입니다.",
      "/ko/guides/attractions/hakuba-happo-one-lift-ticket":
        "하쿠바 핫포오네 스키장 2026-27 성인 1일권은 12월 25일까지 ¥6,400(시즌 초 요금 연장), 이후 성수기 ¥9,800, 봄 시즌 ¥6,400이고, 6~17세는 절반 요금입니다. 얼리버드는 11월 30일에 판매가 끝났고, 하쿠바 밸리 공통권은 하루 ¥11,100입니다.",
      "/ko/guides/attractions/hakuba-iwatake-lift-ticket":
        "하쿠바 이와타케 스키장 2026-27 성인 1일권은 12월 25일까지 ¥5,500, 이후 온라인 사전 예매 ¥6,800·현장 매표소 ¥7,500이고, 초등학생(어린이)은 ¥4,300입니다. 얼리버드는 12월 13일에 종료되었고, 시즌은 3월 28일까지입니다.",
      "/ko/guides/attractions/where-to-stay-in-hakuba":
        "하쿠바 숙소 추천: 차 없이 처음 가는 여행은 핫포(나가노 버스 70분 ¥3,500, 무료 H 노선 셔틀버스로 곤돌라까지 11분), 가족 여행은 고류·하쿠바 47, 저녁 외출과 여러 스키장은 에코랜드가 맞습니다. Trip.com 2027년 2월 2~5일 기준 호텔 1박 ¥21,151부터, 료칸·펜션 ¥17,474부터이며, 지역별 셔틀버스, 숙소 지도, 예약 시기도 정리했습니다.",
      "/ko/guides/attractions/shiga-kogen-lift-ticket":
        "시가고원 18개 스키장 공통 리프트권으로, 성인 1일권은 현장 ¥9,500, 온라인 ¥8,500, 어린이 ¥4,000입니다. 시즌은 2026년 12월 5일~2027년 5월 5일이며, 나가노역 동쪽 출구에서 급행버스(¥3,000)로 갑니다.",
      "/ko/guides/attractions/tsugaike-kogen-lift-ticket":
        "하쿠바 츠가이케 고원 스키장 2026-27 성인 1일권은 ¥9,800, 초등학생은 ¥7,000이고, 시즌 초와 봄 시즌에는 ¥8,000입니다. 2일권, 오전·오후권, 초보자 리프트권을 정리했고, 이번 시즌에는 야간 스키가 없습니다.",
      "/ko/guides/attractions/fujiten-lift-ticket":
        "가와구치코 근처 후지산 스키장으로, 성인 1일 리프트권은 평일 ¥5,800, 주말 ¥6,800입니다. 어린이 눈놀이장 입장료는 ¥1,400이고, 2026년 12월 하순 개장 예정이며, 가와구치코역 셔틀버스는 왕복 ¥4,400입니다.",
      "/ko/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
        "가와구치코 호숫가에서 덴조산에 오르는 로프웨이로, 성인 왕복 ¥1,200, 편도 ¥800입니다. 2026년 12월 7~17일 휴무, 12월~2월 상행 마지막 운행 16:20이며, Mt. Fuji Pass에는 포함되지 않습니다.",
      "/ko/guides/attractions/japan-winter-itinerary":
        "도쿄, 가나자와, 교토, 오사카를 잇는 12일 겨울 일정과 2월 홋카이도 버전.",
      "/ko/guides/attractions/jigokudani-snow-monkey-tour":
        "도쿄에서 온천에 들어간 원숭이를 보러 가는 당일 투어, 직접 가는 교통편, 입장 정보.",
      "/ko/guides/attractions/japan-attraction-ticket-prices":
        "일본 관광지 입장료 비교: 도쿄 타워 ¥1,500, 시부야 스카이 ¥2,700, 팀랩 ¥3,400부터, USJ ¥8,400~¥11,900, 도쿄 디즈니 ¥8,900~¥12,400. 도쿄, 오사카, 교토, 그 밖의 지역 73곳의 공식 요금, 어린이 요금, 당일 입장권, 예매 규칙을 정리했습니다.",
      "/ko/guides/attractions/shibuya-sky-tickets":
        "공식 요금, 일몰 시간대가 가장 먼저 마감되는 이유, 해외 발급 카드 결제가 안 될 때의 예약 방법.",
      "/ko/guides/attractions/tokyo-skytree-tickets":
        "덴보 데크(350m)와 덴보 회랑(450m) 선택 기준, 세트 티켓이 현장 추가 구매보다 저렴한 이유, 당일 구매 ¥500 추가.",
      "/ko/guides/attractions/tokyo-observation-decks":
        "시부야 스카이, 스카이트리, 도쿄 타워, 무료 도청 전망대를 비교합니다. 성인 온라인 ¥2,700~¥3,400, ¥1,800부터, ¥1,500, 무료이며 12월 일몰 시각과 마지막 입장 시간을 정리했습니다.",
      "/ko/guides/attractions/tokyo-sightseeing-bus-tour":
        "도쿄 시티투어 버스: 2층 오픈탑 버스인 스카이 홉 버스는 1일권 ¥4,800, 2일권 ¥7,000(3개 노선, 정류장 19곳, 도쿄역 마루노우치 출발)이고, 하토버스(Hato Bus) 영어 반나절 투어는 ¥6,300, 점심 포함 종일 투어는 ¥13,000~¥15,000입니다. 겨울 운행일도 정리했습니다.",
      "/ko/guides/attractions/teamlab-planets-tickets":
        "도요스 플래닛의 요금과 30분 단위 입장 시간, 물속을 걷는 구역에서의 복장, 보더리스와 비교.",
      "/ko/guides/attractions/teamlab-borderless-tickets":
        "아자부다이힐스 팀랩 보더리스: 날짜별 변동 요금,지정 시간 입장과 Flexible Pass의 차이.",
      "/ko/guides/attractions/teamlab-tokyo-tickets":
        "팀랩 플래닛과 팀랩 보더리스는 각각 별도의 티켓이 필요합니다.아이와 함께라면 플래닛, 작품 감상이 목적이면 보더리스.",
      "/ko/guides/attractions/dotonbori-river-cruise":
        "톤보리 리버크루즈의 요금과 운항 시간, 오사카 주유패스 교환 규칙, 배 5종 비교.",
      "/ko/guides/attractions/umeda-sky-building-tickets":
        "우메다 스카이 빌딩 전망대 입장권 가격은 성인 ¥2,000, 9:30~22:30 운영하며 예약은 필요 없습니다. 주유패스 무료 입장은 15:00 전까지이고, 오사카 일몰 시간표도 정리했습니다.",
      "/ko/guides/attractions/osaka-castle-tickets":
        "천수각 입장료는 성인 ¥1,200, 9:00~18:00 운영하고 입장 마감은 17:30입니다. 고자부네 놀잇배 등 성 안의 유료 시설 5곳은 합계 ¥5,200이고, 오사카 주유패스로는 모두 무료입니다.",
      "/ko/guides/attractions/kenrokuen-garden-tickets":
        "성인 ¥320, 6~17세 ¥100이고 65세 이상은 신분증을 제시하면 무료입니다. 10월 16일~2월 말 8:00~17:00, 입장 마감 16:30이며, 11~2월 6:00~7:45에는 렌치몬 입구와 즈이신자카 입구로 무료 입장할 수 있고 12월 31일~1월 3일은 무료 개원일입니다.",
      "/ko/guides/attractions/osaka-attractions-pass":
        "1일권 ¥3,500, 2일권 ¥5,000이며 시내 전철과 버스를 무제한으로 타고 약 40곳에 한 번씩 무료로 입장할 수 있습니다. 하루 입장료 합계가 ¥2,680을 넘으면 이득이고 USJ와 가이유칸은 포함되지 않습니다.",
      "/ko/guides/attractions/teamlab-kyoto-tickets":
        "성인 ¥3,800(변동 요금), 13~17세 ¥2,800, 4~12세 ¥1,800이고 현장 구매는 ¥200이 추가됩니다. 9:00~21:00, 입장 마감 19:30이며 교토역 하치조히가시구치에서 걸어서 7분, ¥12,000 Flexible Pass는 날짜만 지정합니다.",
      "/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets":
        "나가이 식물원의 야간 전시로 성인 ¥1,800, 6~15세 ¥500(날짜별 변동, 현장 +¥200)입니다. 2027년 1월 31일까지 18:00~21:30, 입장 마감 20:30이고 2027년 2월 1~8일은 휴원하며, 미도스지선 나가이역에서 걸어서 10분입니다.",
      "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo":
        "도쿄 출발 후지산 당일치기 버스투어 4가지 비교입니다. 후지산만 도는 투어와 하코네 포함 투어, 후지 스바루 라인 5합목이 어떤 곳인지, 최대 약 11시간인 소요 시간을 정리했습니다.",
      "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo":
        "바스타 신주쿠 고속버스는 ¥2,200·약 1시간 45분, 후지카이유 특급은 ¥4,200·1시간 53분입니다. 시간대별 하루 일정, 추레이토 파고다와 오이시 공원 등 5곳, 겨울 일몰 시간도 정리했습니다.",
      "/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets":
        "성인 입장료는 날짜에 따라 ¥2,700~3,200이고, 시간 지정 전자 티켓은 약 30일 전부터 판매합니다. 2026년 6월 재입장 종료, 주유패스 적용 안 됨, 덴포잔 대관람차와 산타마리아호도 정리했습니다.",
      "/ko/guides/attractions/fuji-q-highland-tickets":
        "입장은 무료이고, 1일 자유이용권은 날짜에 따라 성인 ¥6,000~7,900, 대형 코스터는 1회 ¥2,000입니다. 4개 이상 타면 자유이용권이 더 저렴하고, 신주쿠 왕복 버스가 포함된 Toku-Q Pack과 우선 탑승권도 정리했습니다.",
      "/ko/guides/attractions/hiroshima-peace-memorial-tours":
        "평화기념자료관 입장료는 성인 ¥200이고, 사전 온라인 예매는 7:30~8:30과 저녁 시간대에만 필요합니다. 공원과 원폭 돔은 무료이며, 클룩 가이드 투어는 2~5시간입니다.",
      "/ko/guides/attractions/tokyo-disneysea-tickets":
        "도쿄 디즈니씨 어른 1데이 패스포트는 날짜별 ¥8,900~12,400, 2개월 전 일본 시간 14:00 판매 시작. 판타지 스프링스는 별도 티켓이 필요 없고, 가장 저렴한 날은 2027년 1월 6~8일입니다.",
      "/ko/guides/attractions/tokyo-disney-tickets":
        "디즈니랜드·디즈니씨 입장권 가격과 예약 방법. 날짜 지정, 현장 판매 없음, 2개월 전 예약 시작.",
      "/ko/guides/attractions/tokyo-disney-hotels":
        "리조트 주변 호텔 25곳 중 해피 엔트리(디즈니랜드 15분 먼저 입장)는 디즈니호텔 6곳만 가능합니다. 오피셜호텔은 리조트 안, 파트너호텔은 신우라야스(셔틀 약 15분)에 있으며, 하네다·나리타 리무진 버스 정류장과 4개월 전 11:00 예약 시작도 정리했습니다.",
      "/ko/guides/attractions/usj-tickets-express-pass":
        "입장권은 온라인으로만 판매하며, 슈퍼 닌텐도 월드는 입장 시간이 지정됩니다.익스프레스 패스 4·7·8 선택법.",
      "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
        "성인 ¥6,600~¥7,300, 어린이 ¥4,000~¥4,400이며 날짜에 따라 달라지고, 날짜와 입장 시간을 지정합니다. 공식과 클룩 비교, 가이드와 교통 패키지, 매진 정보, 신주쿠에서 도에이 오에도선으로 20분.",
      "/ko/guides/attractions/tokyo-joypolis-tickets":
        "입장권 ¥1,700, 전 어트랙션 패스포트 ¥6,000으로 5번째 어트랙션부터 이득. 21개 중 13개에 키 제한이 있습니다.",
      "/ko/guides/attractions/sanrio-puroland-tickets":
        "성인 1일 패스포트 현장 ¥3,900~¥6,900(날짜별), 온라인 e-Passport는 ¥100 저렴하고 입장 예약 포함. 우선 입장 PUROPASS ¥1,500, 신주쿠에서 게이오선 약 30분.",
      "/ko/guides/attractions/hirakata-park-tickets":
        "오사카와 교토 사이 게이한 전철 노선의 유원지로, 입장권과 프리패스 세트는 성인 온라인 ¥5,300, 입장권만은 ¥1,900입니다. 2026년 12월 1~4일, 7~11일, 17일은 휴원일이고, 주말과 12월 19일부터는 10:00~20:00에 운영합니다.",
      "/ko/guides/attractions/hakone-free-pass":
        "신주쿠 출발 2일권 ¥7,100, 하코네를 하루에 일주해도 이득입니다. 로망스카 별도, 디지털과 종이 티켓 비교.",
      "/ko/guides/attractions/hakone-ryokan-private-onsen":
        "하코네 개인 온천 료칸 15곳을 고라·하코네유모토·센고쿠하라·아시노코 호수별로 비교했습니다. 9곳은 모든 객실에 노천탕이 있고, 2인 석식·조식 포함 ¥45,780~¥137,500이며 전세탕도 정리했습니다.",
      "/ko/guides/attractions/kansai-area-pass":
        "1일권 ¥2,700부터, 간사이 공항 하루카 포함, 신칸센 제외. 간사이 와이드 패스와 ICOCA 비교, 이득인 일정 정리.",
      "/ko/guides/attractions/amanohashidate-ine-day-trip":
        "교토에서 특급 하시다테로 2시간 14분, 편도 ¥4,790이고 고속버스는 ¥3,400~3,900입니다. 이네에는 철도가 없어 버스로 약 1시간 더 가야 하며, 투어는 9~11시간, 이네만 유람선은 ¥1,200입니다.",
      "/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka":
        "후쿠오카 출발 유후인 벳푸 투어는 10~10.5시간, 클룩 약 US$44부터입니다. 유후인노모리는 하카타–유후인 2시간 12~21분, 편도 ¥6,130이며 벳푸까지 가는 열차는 하루 1편입니다. 벳푸 지옥 온천 7곳 공통 관람권은 ¥2,400입니다.",
      "/ko/guides/attractions/japan-cherry-blossom-season":
        "일본 기상청 평년값으로 도쿄는 3월 31일, 교토와 오사카는 4월 4일에 벚꽃이 만개합니다. 2027년 첫 예상은 도쿄 3월 19일경 개화, 3월 27일경 만개입니다. 8개 도시 개화표, 명소 11곳의 입장료와 밤벚꽃, 벚꽃 투어를 정리했습니다.",
      "/ko/guides/attractions/kumano-kodo-tour":
        "구마노 고도 투어: 오사카 출발 당일 투어는 약 10~12시간 45분, 나카헤치를 이틀간 걸으면 약 38km입니다. 홋신몬오지 → 구마노 혼구 다이샤 약 7km, 2~3시간 코스와 투어 5개 비교, 구간별 난이도, 짐 보내는 방법을 정리했습니다.",
      "/ko/guides/attractions/sagano-romantic-train-tickets":
        "교토 아라시야마의 토롯코 열차는 1개월 전 0시에 예매가 열리고 편도 ¥880입니다. 12월 29일 이후 겨울 운휴, 2027년 신형 열차.",
      "/ko/guides/attractions/tokyo-go-kart":
        "공식 요금표 기준 1인 ¥5,000~¥25,000입니다. 1949년 제네바 협약 국제운전면허증, 본국 면허증, 여권 원본이 필요합니다.",
      "/ko/guides/attractions/osaka-go-kart":
        "도톤보리·난바를 약 1시간, 1인 ¥7,000부터(정가 ¥12,000). 한국 면허증만으로는 안 되고 국제운전면허증과 여권 원본이 필요합니다.",
      "/ko/guides/attractions/samurai-ninja-experience-tokyo":
        "도쿄 사무라이 체험: 아사쿠사 사무라이 닌자 박물관 일반 입장권 약 60분 ¥3,000(3세부터), 가족용 닌자 체험 ¥5,700, 검술 레슨 ¥9,000부터, 3시간 콤보 ¥14,000(10세부터)이며, 센다가야 SAMURAI've 칼싸움 클래스는 성인 ¥11,000입니다. 7가지 체험의 가격, 소요 시간, 나이 기준, 예약 시기를 비교합니다.",
      "/ko/guides/attractions/tokyo-sushi-making-class":
        "도쿄 스시 만들기 체험: 클룩의 츠키지·아사쿠사·신바시·도쿄 타워 근처 등 7개 클래스, 1~3시간, 대부분 영어 진행이며 츠키지 클래스는 아이 참여를 환영합니다. 츠키지 다마스시 공식 가격은 1인 ¥11,000~¥27,500(세금 포함)입니다. 지역, 소요 시간, 취소 조건을 비교합니다.",
      "/ko/guides/attractions/tea-ceremony-japan":
        "도쿄 다도 체험: 아사쿠사·긴자·신주쿠·하라주쿠에서 45~90분, 1인 ¥3,500~¥5,720, 기모노 다도는 차젠 ¥8,000(약 2시간). 10곳의 소요 시간, 가격, 기모노와 영어 진행 여부를 비교하고 교토 기온도 함께 다룹니다.",
      "/ko/guides/attractions/kyoto-tea-ceremony":
        "교토 다도 체험: 교토 시내 합석 45~90분 1인 ¥3,300~¥7,000(금각사, 니넨자카, 기온), 단독 ¥7,700부터, 기모노 다도는 마이코야 약 ¥7,000. 다실 9곳의 소요 시간, 가격, 기모노와 영어 진행 여부를 비교하고 우지 다이호안 ¥1,500도 함께 다룹니다.",
      "/ko/guides/esim/best-esim-japan":
        "클룩 일본 eSIM과 Airalo·Holafly·eSIM Go·Sakura Mobile의 요금·회선 비교.",
      "/ko/guides/esim/sakura-mobile-review":
        "사쿠라 모바일 여행용 eSIM은 ¥1,375부터, 7일은 하루 3 GB ¥4,620 또는 무제한 ¥5,775, SIM 카드는 ¥3,850부터이며 나리타, 하네다, 간사이, 후쿠오카 공항 카운터에서 받습니다. 일본 전화번호가 있는 월정액 요금제는 월 ¥3,278부터, Trustpilot 4.8점입니다.",
      "/ko/guides/esim/airalo-japan-review":
        "에어알로 일본 eSIM(Moshi Moshi) 후기: SoftBank 5G를 쓰고 KDDI와 Rakuten도 이용 가능한 데이터 전용 eSIM입니다. Simbye, Japan Wireless, 클룩 eSIM과의 요금 비교와 출국 전 설치 방법.",
      "/ko/guides/money/japan-ski-travel-insurance":
        "일본 스키 여행자보험 추천: SafetyWing Essential은 4주 US$62.72(10~39세)이며 정규 코스 스키와 스노보드를 기본 보장하지만 오프피스트와 구조·수색은 제외합니다. 니세코 백컨트리 구조는 최소 ¥100,000 본인 부담입니다. World Nomads, Heymondo, 홋카이도 가족 스키 여행의 어린이 조건도 비교합니다.",
      "/ko/guides/money/best-travel-insurance-japan":
        "일본 여행자 보험 추천: 관광 입국에 필수는 아니지만 여행자는 일본 공적 건강보험 대상이 아닙니다. SafetyWing Essential은 7일 US$15.68, 14일 US$31.36(10~39세)이며 해외 의료비 US$250,000에 자기부담금이 없습니다. Heymondo, World Nomads와 JNTO가 공개한 ¥7.5 million·¥10 million 병원비 사례도 비교합니다.",
      "/ko/guides/money/japan-travel-insurance":
        "일본 여행자보험 꼭 필요할까: 관광 입국에는 필수가 아니지만 JNTO는 가입을 적극 권장합니다. 보험이 없으면 병원비 전액을 본인이 내며, JNTO 사례는 ¥7.5 million과 ¥10 million입니다. 초진료 약 ¥2,910, SafetyWing Essential 2주 US$31.36(10~39세), 일본 도착 후 가입 가능 여부도 정리했습니다.",
      "/ko/guides/money/japan-travel-budget":
        "일본 여행 경비 하루 얼마: 숙박 포함 1인 하루 절약형 약 ¥11,850 이하, 표준형 ¥14,030–¥20,540, 여유형 약 ¥30,110부터이며 7박 표준형은 약 ¥98,200–¥143,800입니다. 도쿄, 교토, 오사카, 삿포로의 숙박세와 1일권, JR 패스 7일권 ¥50,000이 언제 더 저렴한지도 정리했습니다.",
      "/ko/guides/money/currency-exchange-japan":
        "일본 환전 어디서: 2026년 12월 9일 $1이 나리타 공항 GPA에서 ¥156.49, 도쿄 World Currency Shop에서 ¥156.98로 중간 환율 ¥161.3보다 3.0%, 2.7% 낮았습니다. Wise 카드로 세븐일레븐·유초은행 ATM에서 인출하면 카드 수수료와 1회 최대 ¥220만 듭니다. 공항 24시간 환전소와 ATM 한도도 정리했습니다.",
      "/ko/guides/money/wise-vs-revolut-japan":
        "와이즈 레볼루트 비교: 카드 결제와 주말 결제는 Wise(중간 환율, 환전 수수료 0.24%부터, 주말 추가 수수료 기재 없음), 현금 인출이 많으면 Revolut(무료 한도 초과 시 2%, 영국 Wise 카드는 2.69%)이 낫습니다. 월 무료 ATM 한도는 Wise 250 GBP, Revolut Standard £200 또는 5회이며 일본 계좌는 둘 다 ¥25,000입니다. 세븐일레븐 ATM과 Apple Pay도 정리했습니다.",
      "/ko/guides/money/wise-card-japan":
        "와이즈 카드 일본: 세븐일레븐(세븐은행) ATM에서 1회 ¥100,000, 유초은행 ATM에서 ¥50,000(1회 ¥220 별도)까지 출금할 수 있습니다. 월 250 GBP, EUR 또는 USD(호주 400 AUD)까지 무료, 이후 2.69%이며 카드 결제는 중간 환율에 약 0.4%, 엔화 잔액 결제는 무료입니다. 실물 Suica는 현금으로만 충전할 수 있습니다.",
      "/ko/guides/money/contactless-payment-japan":
        "일본 신용카드 터치결제: 편의점과 대형 체인점은 비접촉식 Visa·Mastercard·JCB·Amex를 받고, 2026년 3월 25일부터 도쿄 메트로 전 노선과 도에이를 포함한 간토 11개 철도 729개 역의 개찰구도 카드로 통과할 수 있습니다. JR 동일본 개찰구는 안 되고, 도쿄 메트로 발매기에서는 신용카드로 일반 승차권을 살 수 없습니다. 사찰·노점·버스는 엔화나 교통카드가 필요합니다.",
      "/ko/guides/money/atms-in-japan":
        "일본 ATM 출금: 해외 발급 카드는 세븐은행(세븐일레븐), 유초은행, 이온은행, 로손은행, E-net(패밀리마트) ATM에서 출금할 수 있습니다. 1회 한도는 세븐은행 ¥100,000, 유초은행·이온은행·로손은행 ¥50,000이고, 수수료는 유초은행 ¥220, 이온은행 2026년 12월 16일부터 ¥880입니다. 세븐은행·로손은행·E-net은 금액을 공개하지 않고 확정 전 화면에 표시합니다.",
      "/ko/guides/money/best-travel-card-japan":
        "일본 여행 카드 추천: 대부분은 Wise로, 중간 환율에 ATM 현금 인출이 호주 월 400 AUD, 영국 250 GBP, 미국 250 USD까지 무료입니다. 영국은 Starling(해외 결제·인출 자체 수수료 없음), 미국은 해외 결제 수수료 없는 신용카드를 더합니다. 일본 ATM 수수료(유초은행 1회 ¥220)와 엔화로 결제해야 하는 이유도 정리했습니다.",
      "/ko/guides/money/how-much-yen-to-bring-japan":
        "일본 여행 엔화 환전 얼마: 보통 수준은 현금 하루 ¥3,000~¥5,000, 7일 ¥21,000~¥35,000, 2주 ¥42,000~¥70,000이며, 도착 시 ¥10,000~¥20,000을 가져가고 나머지는 세븐일레븐 ATM(1회 ¥100,000)에서 인출합니다. 현금만 받는 곳과 ATM 수수료(유초은행 1회 ¥220)도 정리했습니다.",
      "/ko/guides/esim/best-pocket-wifi-japan":
        "일본 포켓와이파이 대여는 무제한 모바일 데이터 기준 하루 ¥830~¥1,980(세금 포함)입니다. Sakura Mobile 7일 ¥8,558, Japan Wireless ¥9,960, Ninja WiFi 하루 ¥1,980이며 나리타, 하네다, 간사이 공항 카운터에서 받고 우체통으로 반납합니다.",
      "/ko/guides/esim/japan-airport-sim-cards":
        "나리타 공항 유심은 세 터미널 모두 출국 심사 전 구역에서 팔며 카운터는 대부분 07:00~21:00, GPA 자판기는 모든 터미널에 있습니다. 하네다는 제1, 제2터미널 자판기 05:00~24:00, 제3터미널에 24시간 eSIM 자판기가 있습니다. AnyFone JAPAN 공항 가격 ¥3,300부터이며, 출국 전에 산 eSIM이 더 저렴합니다.",
      "/ko/guides/esim/japan-esim-unlimited":
        "일본 eSIM 무제한은 7일, 15일 요금제 기준 하루 $2.33~$5.42이며 Simbye 7일 $19.99가 가장 저렴합니다. 대부분 하루 1~3 GB 이후 속도가 느려지며 eSIM Go는 1 GB, Simbye는 2 GB, Airalo는 3 GB, 클룩 eSIM은 10 GB입니다. 통신망, 핫스팟 한도, 하루 3 GB 요금제도 비교했습니다.",
      "/ko/guides/esim/japan-esim-price-tracker":
        "일본 eSIM 가격 비교: 각 업체 공식 사이트 가격을 매일 또는 매월 다시 확인해 1주일 3~10 GB와 무제한의 가격 범위, 1 GB당 가격과 하루 가격, 여행 기간별 최저 요금제, 공항 매장 가격을 정리했습니다.",
      "/ko/guides/esim/best-esim-japan-reddit":
        "레딧(Reddit)에서 자주 거론되는 Airalo·Holafly·eSIM Go 등 일본 eSIM 8곳을 공식 7일 가격으로 비교했습니다. 추천 이유, 통신망, 무제한의 하루 고속 데이터, 주의할 점과 docomo·SoftBank·KDDI의 차이를 정리했습니다.",
      "/ko/guides/esim/japan-esim-data-plans":
        "일본 eSIM 데이터 요금제 비교: 하루 약 1 GB(3일 3 GB, 1주일 7 GB, 2주 14 GB)이며, 동영상, 테더링, 원격 근무를 할 때만 무제한이 필요합니다. 사용 방식별 요금제와 데이터 전용, 일본 전화번호, 월 요금제를 비교했습니다.",
      "/ko/guides/esim/how-to-set-up-esim-japan":
        "일본 eSIM 설정 방법: 출국 전에 온라인으로 구매하고 집에서 Wi-Fi로 QR 코드를 스캔해 설치(약 2분)한 뒤, 도착하면 회선과 데이터 로밍을 켭니다(약 30초). 아이폰과 안드로이드 5단계, 공항과 전자제품 매장 구매 비교, 신호는 잡히는데 인터넷이 안 될 때와 APN, 이동통신사 잠금 해결 방법도 정리했습니다.",
    },
    englishTitle: "아직 번역되지 않은 부분",
    englishIntro:
      "교토·오사카 도시 가이드, 근교 투어, JR 패스, IC 카드, 결제와 환전, 그리고 전체 입장 요금표는 현재 영어로만 제공됩니다. 아래 링크는 모두 영어 페이지입니다:",
    faq: [
      {
        q: "이 사이트는 전체가 한국어인가요?",
        a: `아니요. 현재 한국어판은 이 페이지와 가이드 ${editionGuideCount("ko")}편, 모두 ${editionPageCount("ko")}페이지입니다. 한국 여행자가 가장 많이 찾고 미리 예약해야 하는 입장권을 중심으로 골랐습니다. 나머지 가이드는 영어판만 있고, 그런 링크에는 "(영어)"를 붙여 둡니다.`,
      },
      {
        q: "영어 페이지에서 한국어로 어떻게 바꾸나요?",
        a: "모든 페이지 상단 오른쪽에 지구본 아이콘으로 표시된 언어 선택 메뉴가 있습니다. 그 페이지에 한국어판이 있으면 바로 이동하고, 없으면 이 한국어 홈페이지로 이동합니다. 모바일에서는 메뉴 맨 위에 있고, 푸터에도 언어 링크가 있습니다.",
      },
      {
        q: "요금은 영어판과 같나요?",
        a: "같습니다. 모든 요금은 운영사 공식 사이트에서 확인한 금액이며, 확인 날짜까지 영어판과 동일한 데이터를 씁니다. 한국어 페이지에만 있는 숫자는 없습니다.",
      },
    ],
    itemListName: "일본 여행 준비 가이드 — Japan Travel Kit 한국어판",
  },

  // ── ไทย ───────────────────────────────────────────────────────────────────
  th: {
    eyebrow: "ฉบับภาษาไทย",
    titleLines: ["คู่มือเที่ยวญี่ปุ่น 2026: ", "ตั๋ว การเดินทาง และ eSIM"],
    subtitle: "ตั๋วที่ต้องจองล่วงหน้า ช่องทางจองที่ใช้ได้จากต่างประเทศ และสิ่งที่ควรเตรียมไว้สำหรับวันเดินทางถึงญี่ปุ่น",
    desc:
      "ฉบับภาษาไทยของ Japan Travel Kit: ตั๋ว Shibuya Sky, ดิสนีย์แลนด์โตเกียว, " +
      "USJ และ eSIM ญี่ปุ่น",
    groups: [
      {
        key: "winter",
        label: "เที่ยวหน้าหนาว",
        desc: "เทศกาลหิมะ สกี และลิงแช่ออนเซ็นช่วงธันวาคมถึงกุมภาพันธ์ — ควรจองอะไรก่อนและออกจากที่ไหน",
        routes: [
          "/th/guides/attractions/sapporo-snow-festival-tours",
          "/th/guides/attractions/sapporo-snow-festival-itinerary",
          "/th/guides/attractions/hokkaido-winter-tours",
          "/th/guides/attractions/sapporo-ski-day-trip",
          "/th/guides/attractions/otaru-day-trip-from-sapporo",
          "/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
          "/th/guides/attractions/niseko-ski-tours",
          "/th/guides/attractions/niseko-lift-ticket",
          "/th/guides/attractions/furano-lift-ticket",
          "/th/guides/attractions/sapporo-teine-lift-ticket",
          "/th/guides/attractions/tomamu-ice-village",
          "/th/guides/attractions/zao-snow-monsters-tour",
          "/th/guides/attractions/hokkaido-7-day-itinerary",
          "/th/guides/attractions/japan-winter-itinerary",
          "/th/guides/attractions/jigokudani-snow-monkey-tour",
          "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
          "/th/guides/attractions/tokyo-snow-day-trip",
          "/th/guides/attractions/hakuba-happo-one-lift-ticket",
          "/th/guides/attractions/hakuba-iwatake-lift-ticket",
          "/th/guides/attractions/shiga-kogen-lift-ticket",
          "/th/guides/attractions/hakuba-goryu-47-lift-ticket",
          "/th/guides/attractions/where-to-stay-in-hakuba",
          "/th/guides/attractions/tsugaike-kogen-lift-ticket",
          "/th/guides/attractions/fujiten-lift-ticket",
          "/th/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
          "/th/guides/attractions/shirakawago-winter-light-up",
        ],
      },
      {
        key: "tickets",
        label: "ตั๋วเข้าชม",
        desc: "จุดชมวิว พิพิธภัณฑ์ และโกคาร์ทในโตเกียว ล่องเรือโดทงโบริ Umeda Sky Building และปราสาทโอซาก้าที่โอซาก้า — ราคาทางการและวิธีจอง",
        routes: [
          "/th/guides/attractions/japan-attraction-ticket-prices",
          "/th/guides/attractions/shibuya-sky-tickets",
          "/th/guides/attractions/tokyo-skytree-tickets",
          "/th/guides/attractions/tokyo-observation-decks",
          "/th/guides/attractions/tokyo-sightseeing-bus-tour",
          "/th/guides/attractions/teamlab-planets-tickets",
          "/th/guides/attractions/teamlab-borderless-tickets",
          "/th/guides/attractions/teamlab-botanical-garden-osaka-tickets",
          "/th/guides/attractions/teamlab-kyoto-tickets",
          "/th/guides/attractions/dotonbori-river-cruise",
          "/th/guides/attractions/tokyo-go-kart",
          "/th/guides/attractions/tea-ceremony-japan",
          "/th/guides/attractions/samurai-ninja-experience-tokyo",
          "/th/guides/attractions/tokyo-sushi-making-class",
          "/th/guides/attractions/kyoto-tea-ceremony",
          "/th/guides/attractions/umeda-sky-building-tickets",
          "/th/guides/attractions/osaka-castle-tickets",
          "/th/guides/attractions/kenrokuen-garden-tickets",
          "/th/guides/attractions/osaka-aquarium-kaiyukan-tickets",
          "/th/guides/attractions/osaka-attractions-pass",
          "/th/guides/attractions/mt-fuji-day-tour-from-tokyo",
          "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo",
          "/th/guides/attractions/fuji-q-highland-tickets",
          "/th/guides/attractions/hiroshima-peace-memorial-tours",
        ],
      },
      {
        key: "parks",
        label: "สวนสนุก",
        desc: "ดิสนีย์แลนด์โตเกียวและยูนิเวอร์แซลสตูดิโอ: ประเภทบัตร และวิธีซื้อจากต่างประเทศ",
        routes: [
          "/th/guides/attractions/tokyo-disney-tickets",
          "/th/guides/attractions/tokyo-disneysea-tickets",
          "/th/guides/attractions/tokyo-disney-hotels",
          "/th/guides/attractions/usj-tickets-express-pass",
          "/th/guides/attractions/tokyo-joypolis-tickets",
          "/th/guides/attractions/sanrio-puroland-tickets",
          "/th/guides/attractions/hirakata-park-tickets",
          "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
        ],
      },
      {
        key: "daytrips",
        label: "ทริปไปกลับ",
        desc: "ฮาโกเน่จากโตเกียว รถไฟโทรกโกะที่อาราชิยามะ เกียวโต และพาส JR สำหรับเที่ยวคันไซ — ราคาตั๋ว และควรจองเมื่อไร",
        routes: [
          "/th/guides/attractions/hakone-free-pass",
          "/th/guides/attractions/hakone-ryokan-private-onsen",
          "/th/guides/attractions/sagano-romantic-train-tickets",
          "/th/guides/attractions/kansai-area-pass",
          "/th/guides/attractions/amanohashidate-ine-day-trip",
          "/th/guides/attractions/yufuin-beppu-tour-from-fukuoka",
          "/th/guides/attractions/japan-cherry-blossom-season",
          "/th/guides/attractions/kumano-kodo-tour",
        ],
      },
      {
        key: "prep",
        label: "เตรียมทริป",
        desc: "อินเทอร์เน็ตมือถือที่ได้ใช้ทันทีเมื่อเดินทางถึงญี่ปุ่น การเดินทางจากสนามบินนิวชิโตเสะเข้าซัปโปโร และชินคันเซ็นระหว่างโตเกียว นาโกย่า โอซาก้า และเกียวโต",
        routes: [
          "/th/guides/esim/best-esim-japan",
          "/th/guides/esim/japan-airport-sim-cards",
          "/th/guides/esim/best-pocket-wifi-japan",
          "/th/guides/esim/japan-esim-unlimited",
          "/th/guides/esim/japan-esim-price-tracker",
          "/th/guides/esim/best-esim-japan-reddit",
          "/th/guides/esim/japan-esim-data-plans",
          "/th/guides/esim/how-to-set-up-esim-japan",
          "/th/guides/esim/sakura-mobile-review",
          "/th/guides/esim/airalo-japan-review",
          "/th/guides/money/japan-ski-travel-insurance",
          "/th/guides/money/best-travel-insurance-japan",
          "/th/guides/money/japan-travel-insurance",
          "/th/guides/money/japan-travel-budget",
          "/th/guides/money/currency-exchange-japan",
          "/th/guides/money/wise-vs-revolut-japan",
          "/th/guides/money/wise-card-japan",
          "/th/guides/money/contactless-payment-japan",
          "/th/guides/money/atms-in-japan",
          "/th/guides/money/best-travel-card-japan",
          "/th/guides/money/how-much-yen-to-bring-japan",
          "/th/guides/transport/new-chitose-airport-to-sapporo",
          "/th/guides/transport/tokyo-airport-transfer",
          "/th/guides/transport/osaka-airport-transfer",
          "/th/guides/transport/haruka-vs-nankai-rapit",
          "/th/guides/transport/kansai-airport-to-kyoto",
          "/th/guides/transport/osaka-to-kyoto",
          "/th/guides/transport/osaka-transportation",
          "/th/guides/transport/skyliner-vs-nex",
          "/th/guides/transport/tokyo-transportation",
          "/th/guides/transport/sapporo-to-niseko-transfer",
          "/th/guides/transport/jr-pass-guide",
          "/th/guides/transport/tokyo-to-osaka-shinkansen",
          "/th/guides/transport/tokyo-to-osaka-night-bus",
          "/th/guides/transport/tokyo-to-nagoya-shinkansen",
          "/th/guides/transport/kyoto-to-tokyo-shinkansen",
          "/th/guides/transport/tokyo-to-kyoto",
          "/th/guides/transport/kyoto-transportation",
          "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
          "/th/guides/transport/smartex-guide",
          "/th/guides/transport/how-to-book-shinkansen-tickets-online",
          "/th/guides/transport/osaka-metro-pass",
          "/th/guides/attractions/tokyo-subway-ticket",
          "/th/guides/transport/tokyo-wide-pass",
          "/th/guides/transport/jr-east-pass",
          "/th/guides/transport/hokuriku-arch-pass",
          "/th/guides/transport/kansai-wide-area-pass",
          "/th/guides/transport/kansai-hokuriku-area-pass",
          "/th/guides/transport/kintetsu-rail-pass",
          "/th/guides/transport/jr-kyushu-rail-pass",
          "/th/guides/transport/yufuin-no-mori-train",
          "/th/guides/transport/sunq-pass",
          "/th/guides/transport/hokkaido-rail-pass",
          "/th/guides/transport/sapporo-furano-area-pass",
          "/th/guides/transport/sapporo-to-furano",
          "/th/guides/transport/tokyo-to-hakuba",
          "/th/guides/transport/shirakawa-go-bus",
          "/th/guides/transport/ic-cards-japan",
        ],
      },
    ],
    blurbs: {
      "/th/guides/attractions/sapporo-snow-festival-tours":
        "4–11 กุมภาพันธ์ 2027 ทั้งสามสถานที่เข้าฟรี สิ่งที่ต้องจองก่อนคือที่พักและทริปรอบเมือง",
      "/th/guides/attractions/sapporo-snow-festival-itinerary":
        "เทศกาลหิมะซัปโปโร แผนเที่ยว 3 วัน (4–11 ก.พ. 2027): โอโดริ หอโทรทัศน์ ซูซูกิโนะ วันที่ 2 ไปโอตารุชม Otaru Snow Light Path (6–13 ก.พ.) วันที่ 3 สึโดมุหรือเล่นสกี พร้อมการเดินทาง ย่านที่พัก และเวลาที่ควรจอง",
      "/th/guides/attractions/otaru-day-trip-from-sapporo":
        "เที่ยวโอตารุ 1 วัน จากซัปโปโร นั่ง JR Rapid Airport ประมาณ 35 นาที เที่ยวละ ¥800 ไม่ต้องจอง ครึ่งวันพอสำหรับคลอง ซาไกมาจิ และซูชิ โรงกลั่น Nikka โยอิจิต้องจอง Snow Light Path 6–13 ก.พ. 2027",
      "/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo":
        "สวนสัตว์อาซาฮิยามะ ค่าเข้าผู้ใหญ่ ¥1,000 มัธยมต้นลงไปฟรี หน้าหนาวเปิด 10:30–15:30 (11 พ.ย.–29 ธ.ค. 2026 และ 2 ม.ค.–7 เม.ย. 2027 วันที่ 5–7 ก.พ. เปิดถึง 20:30) นั่ง JR จากซัปโปโรไปอาซาฮิกาวะประมาณ 1 ชั่วโมง 30 นาที ต่อรถบัสประมาณ 40 นาที หรือทัวร์ไปเช้าเย็นกลับจากซัปโปโรพร้อมบ่อน้ำสีฟ้าที่บิเอ",
      "/th/guides/attractions/hokkaido-winter-tours":
        "เทียบทัวร์ไปเช้าเย็นกลับจากซัปโปโรหน้าหนาว 6 แบบ ทั้งสวนสัตว์อาซาฮิยามะกับเพนกวินเดินพาเหรด (ปลายธันวาคม – กลางมีนาคม) บ่อน้ำสีฟ้าบิเอะเปิดไฟประดับ โอตารุ โยอิจิ สกี และเทศกาลน้ำแข็งทะเลสาบชิโกะสึ พร้อมตารางเทียบทัวร์กับ JR และวันจัดงานฤดูหนาว 2027",
      "/th/guides/attractions/sapporo-ski-day-trip":
        "ทัวร์สกีซัปโปโร: เทเนะอยู่ห่างจากใจกลางเมืองประมาณ 40 นาทีโดยรถยนต์ (เปิดแล้วตั้งแต่ 22 พ.ย. 2026) คิโรโระและรุสุทสึเปิด 28 พ.ย. บัตรลิฟต์สกี 1 วันที่เทเนะ ¥9,800 ที่ช่องขายตั๋ว / ¥8,800 ออนไลน์ พร้อมสกีกลางคืน ช่วงฤดูกาล และทัวร์ไปเช้าเย็นกลับจากซัปโปโร",
      "/th/guides/attractions/niseko-ski-tours":
        "รถรับส่งสนามบินชิโตเสะ คลาสสกี การเลือกสี่พื้นที่ และทัวร์สกีจากซัปโปโร",
      "/th/guides/attractions/niseko-lift-ticket":
        "Niseko United All Mountain Pass วันละ ¥13,500 ช่วงไฮซีซัน ¥12,600 ช่วงปกติ บัตร Hirafu + Hanazono ¥12,500 พร้อมราคาเด็ก สกีกลางคืน และการซื้อออนไลน์",
      "/th/guides/attractions/sapporo-teine-lift-ticket":
        "บัตรลิฟต์สกีซัปโปโร เทเนะ ลานสกีในเมืองซัปโปโร 2026-27 ผู้ใหญ่วันละ ¥9,800 ที่เคาน์เตอร์ หรือ ¥8,800 ออนไลน์ (19 ธ.ค.–7 มี.ค.) 65 ปีขึ้นไปและ 13–18 ปี ¥8,500 เด็ก 4–12 ปี ¥6,500 อายุ 3 ปีหรือต่ำกว่าฟรี บัตรกลางคืน 16:00–20:00 ¥3,900 (ออนไลน์ ¥2,900) และแพ็กเกจรถบัสพร้อมบัตรลิฟต์สกีจากใจกลางซัปโปโร",
      "/th/guides/attractions/furano-lift-ticket":
        "บัตรลิฟต์สกีฟูราโนะ ผู้ใหญ่วันละ ¥9,000 ช่วงฤดูกาลปกติ (5 ธ.ค.–22 มี.ค.) ต้นฤดูกาลและฤดูใบไม้ผลิ ¥7,500 อายุ 60 ปีขึ้นไปจ่ายน้อยกว่า ¥500 เด็กไม่เกินชั้นประถมฟรี บัตร 4 ชั่วโมง ¥8,200 กลางคืน ¥3,100/¥3,900 สมาชิก SEIBU PRINCE CLUB ¥7,500 และรถบัสสกีจากซัปโปโรพร้อมบัตรลิฟต์สกี",
      "/th/guides/attractions/tomamu-ice-village":
        "หมู่บ้านน้ำแข็ง โทมามุ เปิด 20 ธ.ค.–10 มี.ค. ทุกเย็น 17:00–22:00 (เข้าชมได้ช้าที่สุด 21:30) ผู้เข้าชมไม่ได้พัก ¥600 ผู้เข้าพัก Tomamu The Tower และ RISONARE Tomamu เข้าฟรี โรงแรมน้ำแข็งและโบสถ์น้ำแข็งเริ่ม 20 ม.ค. พร้อมวิธีเดินทางจากซัปโปโร (JR ประมาณ 100 นาที ¥5,880) และสนามบินนิวชิโตเสะ",
      "/th/guides/attractions/zao-snow-monsters-tour":
        "จูเฮียว (สโนว์มอนสเตอร์) ซาโอะ ยามากาตะ ชมได้ ธ.ค.–ต้น มี.ค. สวยที่สุดเดือน ก.พ. กระเช้าลอยฟ้าซาโอะ ผู้ใหญ่ไป-กลับถึงยอดเขา ¥4,400 (เที่ยวขึ้นสุดท้าย 16:00) วิธีเดินทางจากโตเกียว (ชินคันเซ็นยามากาตะประมาณ 2.5 ชั่วโมง + รถบัส ¥1,200) และเซ็นได ทัวร์ชมไฟประดับ และทัวร์ไปเช้าเย็นกลับจากเซ็นไดหรือทัวร์ 2 วันจากโตเกียว",
      "/th/guides/attractions/hokkaido-7-day-itinerary":
        "แผนเที่ยวรายวัน 7 วัน พร้อมวิธีคำนวณพาส และการปรับแผนในหน้าหนาว",
      "/th/guides/transport/jr-pass-guide":
        "JR Pass วิธีซื้อ คุ้มไหม: ราคาใหม่ตั้งแต่ 1 ต.ค. 2026 แบบ 7 วัน ¥53,000 (เว็บไซต์ทางการยัง ¥50,000), 14 วัน ¥84,000, 21 วัน ¥105,000 พร้อมวิธีแลกตั๋ว จองที่นั่ง และเส้นทางโตเกียว เกียวโต โอซาก้า ฮิโรชิม่าคุ้มไหม",
      "/th/guides/transport/tokyo-to-osaka-shinkansen":
        "โนโซมิเร็วสุด 2 ชม. 21 นาที ที่นั่งจอง ¥14,720 (smartEX ¥14,520) ที่นั่งไม่จอง ¥13,870 JR Pass ขึ้นโนโซมิจ่ายเพิ่ม ¥4,960 เทียบการจองผ่าน smartEX, Klook และสถานี พร้อมการขึ้นราคาปี 2027",
      "/th/guides/transport/tokyo-to-osaka-night-bus":
        "รถบัสข้ามคืน 8–10 ชม. ที่นั่งถูกสุดคืนเดือนธันวาคม ¥3,000–¥8,900 (ชินคันเซ็นแบบไม่ระบุที่นั่ง ¥13,870) เทียบ JR Dream, WILLER EXPRESS และ VIP Liner จุดขึ้นรถ Busta Shinjuku และสถานีโตเกียว กฎกระเป๋า และเช้าวันแรกหลังถึงโอซาก้า 6:00–7:30 น.",
      "/th/guides/transport/tokyo-to-nagoya-shinkansen":
        "โนโซมิเร็วสุด 1 ชม. 33 นาที ไม่ต้องเปลี่ยนขบวน smartEX ที่นั่งจอง ¥11,100 JR Pass ใช้กับฮิคาริได้ (1 ชม. 41 นาทีขึ้นไป) และการเดินทางจากนาโกย่าไป Ghibli Park, LEGOLAND, ชิราคาวาโกะ และอิเสะ",
      "/th/guides/transport/new-chitose-airport-to-sapporo":
        "รถไฟ JR Rapid Airport ถึงซัปโปโร 37 นาที ¥1,230 ขบวนสุดท้าย 23:21 น. รถบัสสนามบินราว 70 นาที ¥1,500 พร้อมเส้นทางรถบัสใหม่ตั้งแต่ 11 ธ.ค. ค่าธรรมเนียมเพิ่มแท็กซี่ฤดูหนาว และควรเลือกแบบไหนวันหิมะตก",
      "/th/guides/transport/tokyo-airport-transfer":
        "สนามบินนาริตะ ไป โตเกียว: Skyliner ถึงเคเซอุเอโนะ 41 นาที ¥2,580 ถูกสุด Keisei Main Line ¥1,060 N'EX ถึงสถานีโตเกียว 53 นาที ¥3,140 ส่วนสนามบินฮาเนดะ Keikyu ถึงชินางาวะ 11 นาที ¥330 พร้อมแท็กซี่ราคาเหมาจากนาริตะ ¥23,500–¥38,500 และรถไฟเที่ยวสุดท้าย",
      "/th/guides/transport/osaka-airport-transfer":
        "รถไฟ Rapi:t ไปนัมบะเร็วสุด 34 นาที ¥1,410 ไปอุเมดะด้วย JR Rapid ¥1,210 หรือรถไฟ Haruka ¥1,900 รถบัสลีมูซีน ¥1,400 สนามบินอิตามิ ¥650 และวิธีเดินทางเมื่อถึงหลังเที่ยงคืน",
      "/th/guides/transport/haruka-vs-nankai-rapit":
        "ไปเกียวโตนั่ง HARUKA (¥2,700 ประมาณ 75 นาที) ไปนัมบะนั่ง Rapi:t (¥1,410 เร็วสุด 34 นาที) เทนโนจิ ¥1,600 โอซาก้าและชินโอซาก้า ¥1,900 JR Pass ใช้ได้เฉพาะ HARUKA และ HARUKA One-way Ticket ต้องซื้อก่อนเดินทาง",
      "/th/guides/transport/kansai-airport-to-kyoto":
        "HARUKA ประมาณ 75 นาที ¥2,700 เร็วและถูกที่สุด รถบัสลีมูซีนประมาณ 1 ชม. 25–30 นาที ¥2,800 เที่ยวสุดท้าย 23:20 รถรับส่ง Yasaka คนละ ¥4,300 พร้อมวิธีเดินทางหลังขบวนสุดท้าย และ ICOCA & HARUKA ที่เลิกขายแล้ว",
      "/th/guides/transport/osaka-to-kyoto":
        "เทียบรถไฟสายตรง 4 สาย ฮันคิว ¥410 ประมาณ 43 นาทีถูกที่สุด รถไฟเร็วพิเศษ JR ¥580 ประมาณ 29 นาที เคฮัน ¥490 ถึงกิออนชิโจ ชินคันเซ็น 13–15 นาที พร้อมเรื่อง JR Pass สถานีที่ควรลงในเกียวโต และเวลาออกเดินทางแบบไปเช้าเย็นกลับ",
      "/th/guides/transport/osaka-transportation":
        "รถไฟใต้ดินเที่ยวละ ¥190–¥390 อุเมดะ–นัมบะ ¥240 Enjoy Eco Card วันธรรมดา ¥820 เสาร์-อาทิตย์ ¥620 คุ้มเมื่อนั่งตั้งแต่ 4 เที่ยว (วันหยุด 3 เที่ยว) พร้อม ICOCA กับ Suica สายมิโดสุจิ และวิธีไปสถานที่ท่องเที่ยวหลัก",
      "/th/guides/transport/skyliner-vs-nex":
        "ไปอุเอโนะนั่ง Skyliner (¥2,580 41 นาที ออนไลน์ ¥2,310) ไปสถานีโตเกียว ชินจูกุ ชิบุยะ โยโกฮาม่านั่ง N'EX (โตเกียว ¥3,140 53 นาที ชินจูกุ ¥3,330) JR Pass ใช้ได้เฉพาะ N'EX และเทียบตั๋วไป-กลับ ¥4,500 กับ ¥5,200",
      "/th/guides/transport/tokyo-transportation":
        "การเดินทางในโตเกียวด้วยบัตร Suica วันละ 4 เที่ยวประมาณ ¥620–¥840 JR เริ่ม ¥155 โตเกียวเมโทรเริ่ม ¥178 Tokyo Subway Ticket 72 ชั่วโมงตกวันละ ¥667 แต่ใช้กับ JR ไม่ได้ รถบัสโทเออิ ¥210 แท็กซี่เริ่ม ¥500",
      "/th/guides/transport/sapporo-to-niseko-transfer":
        "รถบัสสกีจากสถานีซัปโปโรถึงจุดจอดตามโรงแรมใน Hirafu ¥6,000 ใช้เวลา 3 ชม. 6 นาที ขนอุปกรณ์สกีได้ Kosoku Niseko-go ของ Chuo Bus ไปคุจจัง ¥2,320 ไม่ต้องจอง เทียบรถไฟ JR ที่เปลี่ยนขบวนที่โอตารุ รถบัสตรงจากสนามบินนิวชิโตเสะ และรถส่วนตัว",
      "/th/guides/transport/kyoto-to-tokyo-shinkansen":
        "โนโซมิ 2 ชม. 12 นาที ชั่วโมงละ 8–12 ขบวน smartEX ที่นั่งจอง ¥13,970 ที่นั่งไม่จอง ¥13,320 JR Pass ขึ้นโนโซมิจ่ายเพิ่ม ¥4,960 ชานชาลา 11 และ 12 ที่สถานีเกียวโต และควรลงที่โตเกียว ชินางาวะ หรือชินโยโกฮาม่า",
      "/th/guides/transport/tokyo-to-kyoto":
        "โนโซมิราว 2 ชม. 15 นาที smartEX แบบระบุที่นั่ง ¥13,970 รถบัสกลางคืนเริ่ม ¥2,500 JR Pass ไม่คุ้มค่าถ้าใช้แค่ไปกลับ และนั่งที่นั่ง E ฝั่งขวาเพื่อชมภูเขาไฟฟูจิ",
      "/th/guides/transport/kyoto-transportation":
        "การเดินทางในเกียวโต: รถบัสประจำทางเมืองราคาเดียว ¥230 รถไฟใต้ดิน ¥220–¥360 บัตรรถไฟใต้ดินและรถบัส 1 วัน ¥1,100 คุ้มตั้งแต่เที่ยวที่ห้า จากสถานีเกียวโตไปฟุชิมิอินาริ 5 นาทีด้วย JR วัดคิโยมิสึ 12 นาทีด้วยรถบัส EX (เสาร์ อาทิตย์ และวันหยุด) และคินคะคุจิด้วยรถไฟใต้ดินต่อรถบัส พร้อมวิธีจ่ายเงินสดหรือ ICOCA",
      "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking":
        "จองตั๋วชินคันเซ็น โตเกียว เกียวโต: โนโซมิแบบระบุที่นั่งบน smartEX ¥13,970, Japan Bullet Train ภาษาอังกฤษเริ่ม ¥16,550 เปิดขาย 1 เดือนก่อนเวลา 10:00 น. วันละ 154 เที่ยว และสแกน QR ที่ประตูตรวจตั๋วโตเกียวและเกียวโต",
      "/th/guides/transport/smartex-guide":
        "SmartEX วิธีจองตั๋วชินคันเซ็น: บริการจองของ JR เอง ไม่มีค่าสมาชิกรายปี อายุ 18 ปีขึ้นไปสมัครด้วยบัตรเครดิตต่างประเทศที่ผ่าน 3-D Secure ได้ ชินคันเซ็นสายโทไกโด ซันโย คิวชู เปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนเดินทาง โนโซมิโตเกียว–เกียวโตแบบระบุที่นั่ง ¥13,970 สแกน QR Code หรือแตะบัตร IC ขึ้นรถ ใช้ร่วมกับ JR Pass ไม่ได้",
      "/th/guides/transport/how-to-book-shinkansen-tickets-online":
        "วิธีจองตั๋วชินคันเซ็นออนไลน์: เปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนเดินทาง โนโซมิโตเกียว–เกียวโตแบบระบุที่นั่ง ¥13,970 เทียบเว็บไซต์ JR 4 แห่ง (ไม่มีค่าธรรมเนียม) กับ Japan Bullet Train (¥1,830–¥3,430 ต่อคนต่อเที่ยว) แบบไม่ระบุที่นั่ง ¥13,320 และกระเป๋า 161–250 ซม. ต้องจองที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่",
      "/th/guides/transport/osaka-metro-pass":
        "Enjoy Eco Card วันธรรมดา ¥820 วันหยุด ¥620 เด็ก ¥310 เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา ตั๋ว 26 และ 48 ชั่วโมงเลิกขายแล้ว ถ้าเที่ยว 2 วันใช้ Yoh-okoshi 30h Pass ¥1,200 พร้อมเทียบกับ Osaka Amazing Pass",
      "/th/guides/attractions/tokyo-subway-ticket":
        "Tokyo Subway Ticket ตั้งแต่ 14 มีนาคม 2026 ราคา 24 ชม. ¥1,000, 48 ชม. ¥1,500, 72 ชม. ¥2,000 ตั๋ว 72 ชั่วโมงเริ่มคุ้มเมื่อนั่งวันละ 3–4 รอบ ใช้ได้กับ Tokyo Metro และ Toei Subway ทุกสาย แต่ใช้กับ JR ไม่ได้",
      "/th/guides/transport/tokyo-wide-pass":
        "JR Tokyo Wide Pass 3 วันติดต่อกัน ผู้ใหญ่ ¥16,000 เด็ก ¥8,000 ไปกลับคาวากุจิโกะ ¥8,400 กับคารุอิซาวะ ¥11,860 รวม ¥20,260 จึงเริ่มคุ้มเมื่อเที่ยวแบบไปกลับ 2 วัน ใช้กับชินคันเซ็น Fuji Excursion และรถด่วนพิเศษไปนิกโก้ได้ แต่ใช้กับชินคันเซ็นโทไกโดและรถไฟใต้ดินไม่ได้",
      "/th/guides/transport/jr-east-pass":
        "JR East Pass 5 วันติดต่อกัน ¥35,000 หรือ 10 วัน ¥50,000 พาสพื้นที่โทโฮคุและพื้นที่นากาโนะ นีงาตะเลิกขายเมื่อ 13 มีนาคม 2026 และรวมเป็นใบเดียว ใช้กับชินคันเซ็นโทโฮคุ โจเอ็ตสึ และโฮคุริกุถึงโจเอ็ตสึเมียวโคได้ แต่ไปคานาซาวะและใช้กับชินคันเซ็นโทไกโดไม่ได้",
      "/th/guides/transport/kansai-wide-area-pass":
        "JR Kansai WIDE Area Pass 5 วันติดต่อกัน ผู้ใหญ่ ¥12,000 เด็ก ¥6,000 ใช้กับชินคันเซ็นซันโยชินโอซาก้า–โอกายามะแบบระบุที่นั่ง HARUKA, KONOTORI และ KUROSHIO ไปคิโนซากิออนเซ็น อามาโนะฮาชิดาเตะ ชิราฮามะ และทาคามัตสึได้ ไปกลับคิโนซากิออนเซ็นซื้อตั๋วแยกรวม ¥12,280 แผนวนรอบ 5 วันรวม ¥25,860",
      "/th/guides/transport/kansai-hokuriku-area-pass":
        "Kansai-Hokuriku Area Pass 7 วันติดต่อกัน ผู้ใหญ่ ¥19,000 เด็ก ¥9,500 ใช้กับ Thunderbird และชินคันเซ็นโฮคุริคุสึรุกะ–โจเอ็ตสึเมียวโคแบบระบุที่นั่งได้ จากสนามบินคันไซ โอซาก้า เกียวโต ไปฟุกุอิ คานาซาวะ และโทยามะ สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้าซื้อตั๋วแยกรวม ¥21,090 ส่วนไปกลับโดยไม่แวะโทยามะ ตั๋วเที่ยวเดียวรวม ¥18,400 ถูกกว่า",
      "/th/guides/transport/hokuriku-arch-pass":
        "Hokuriku Arch Pass 7 วันติดต่อกัน ผู้ใหญ่ ¥35,000 เด็ก ¥17,500 ใช้กับชินคันเซ็นโฮคุริคุโตเกียว–สึรุกะ Thunderbird, HARUKA และนาริตะเอ็กซ์เพรสได้ แต่ใช้กับชินคันเซ็นโทไกโดไม่ได้ โตเกียว → คานาซาวะ → เกียวโต → โอซาก้าซื้อตั๋วแยกรวม ¥21,480 จึงเริ่มคุ้มเมื่อมีทริปช่วงยาวเพิ่ม",
      "/th/guides/transport/kintetsu-rail-pass":
        "Kintetsu Rail Pass 1day ¥1,900, 2day ¥3,700, 5day ¥4,900 และ 5day plus ¥6,700 ค่ารถด่วนพิเศษจ่ายแยก และใช้ JR Pass กับคินเท็ตสึไม่ได้ ไปกลับโอซาก้า–นารา ¥1,360 ไม่คุ้ม แต่เที่ยวโอซาก้า นารา เกียวโตในวันเดียว (¥2,580) ประหยัด ¥680",
      "/th/guides/transport/jr-kyushu-rail-pass":
        "JR Kyushu Rail Pass คิวชูเหนือ 3 วัน ¥15,000 คิวชูทั้งหมด 3 วัน ¥22,000 คิวชูใต้ ¥12,000 ราคาเดิมหลัง 1 ตุลาคม 2026 นางาซากิและยูฟุอินไปกลับจากฮากาตะ ซื้อตั๋วแยก ¥25,240 จึงเริ่มคุ้มเมื่อเดินทางไกล 2 ทริป",
      "/th/guides/transport/yufuin-no-mori-train":
        "รถไฟยูฟุอินโนะโมริเป็นแบบระบุที่นั่งทั้งหมด ออกจากฮากาตะ 9:17, 10:11 และ 14:38 ถึงยูฟุอินราว 2 ชม. 10–20 นาที ผู้ถือ JR Pass หรือพาส Northern / All Kyushu จองที่นั่งฟรีที่สถานีในคิวชู ถ้าไม่มีพาสเที่ยวเดียว ¥6,130",
      "/th/guides/transport/sunq-pass":
        "SUNQ Pass บัตรรถบัสคิวชูแบบดิจิทัล คิวชูทั้งหมด 3 วัน ¥12,000, 4 วัน ¥15,000 คิวชูตอนเหนือ ¥10,000 คิวชูตอนใต้ ¥8,500 แบบกระดาษแพงกว่า ¥1,500–¥2,000 ใช้กับรถบัสทางด่วน รถบัสประจำทาง และเรือเฟอร์รี่บางเส้นทางราว 2,400 เส้นทาง บัตรดิจิทัล 3 วันใช้ได้ 3 วันใดก็ได้ภายใน 5 วัน ใช้กับรถไฟ JR ไม่ได้",
      "/th/guides/transport/sapporo-furano-area-pass":
        "Sapporo-Furano Area Pass ซื้อล่วงหน้า 4 วันติดต่อกัน ผู้ใหญ่ ¥11,000 เด็ก ¥5,500 (ซื้อที่สถานี ¥12,000) ขายตลอดปี ใช้กับรถไฟ JR Hokkaido ระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิกาวะ บิเอ และฟูราโนะได้ แต่ใช้กับโทมามุไม่ได้ ไปกลับซัปโปโร–ฟูราโนะผ่านอาซาฮิกาวะค่าโดยสารปกติ ¥13,520 หน้าหนาวก็ยังคุ้ม",
      "/th/guides/transport/sapporo-to-furano":
        "ซัปโปโร ไป ฟุราโนะ: รถไฟ JR ผ่านทากิกาวะประมาณ 2 ชั่วโมง (ประมาณ ¥4,760) ผ่านอาซาฮิกาวะประมาณ 2 ชั่วโมง 45 นาที (¥6,760) รถบัส Chuo Bus Kosoku Furano 3 ชั่วโมง ¥2,700 (หน้าหนาววันละ 6 เที่ยว ไม่ต้องจอง) หน้าหนาว Lavender Express งดเดินรถ พร้อมเปรียบเทียบ Resort Liner จากสนามบินนิวชิโตเสะ (¥6,000) รถบัสสกี และทัวร์ไปเช้าเย็นกลับ",
      "/th/guides/transport/shirakawa-go-bus":
        "รถบัสไปชิราคาวาโกะ: จากคานาซาวะ ¥2,900 75–85 นาที วันละ 11 เที่ยว ต้องจองทุกเที่ยว จากทาคายามะ ¥2,900 ประมาณ 50 นาที บางเที่ยวไม่ต้องจอง ใช้ JR Pass ไม่ได้ ในคืนชมไฟประดับ (11, 17, 24, 31 ม.ค. 2027) เที่ยวสุดท้ายออกก่อนไฟประดับปิด ขากลับต้องใช้รถบัสชมไฟประดับ",
      "/th/guides/transport/tokyo-to-hakuba":
        "โตเกียว ไป ฮาคุบะ: ชินคันเซ็นสายโฮคุริกุไปสถานีนากาโนะ + รถบัส Alpico ¥11,750 เร็วสุด 2 ชม. 50 นาที (หน้าหนาวรถบัสต้องจอง) รถบัสตรงจาก Busta Shinjuku 5 ชม. 13 นาที เริ่มต้น ¥6,400 รถบัสกลางคืนฝากสกีไม่ได้ และ Nagano Snow Shuttle จากฮาเนดะ / นาริตะ ¥12,900–¥13,400 ไม่รวมภาษี",
      "/th/guides/transport/hokkaido-rail-pass":
        "JR Hokkaido Rail Pass ซื้อล่วงหน้า 5 วัน ¥22,000 7 วัน ¥28,000 10 วัน ¥37,000 ใช้กับฮอกไกโดชินคันเซ็นไม่ได้ ไปกลับซัปโปโร–ฮาโกดาเตะ ¥19,540 ถ้าเที่ยวแค่ซัปโปโร ฟุราโนะ อาซาฮิคาวะ Area Pass ราคา ¥11,000 ถูกกว่า",
      "/th/guides/transport/ic-cards-japan":
        "บัตร Suica, PASMO, ICOCA, TOICA ใช้ได้ทั่วประเทศ นักท่องเที่ยวควรซื้อใบไหน Welcome Suica กับ TOURIST PASMO ไม่มีเงินมัดจำ (28 วัน) การขอคืนเงินมัดจำ ¥500 และการเพิ่มบัตรใน iPhone",
      "/th/guides/attractions/shirakawago-winter-light-up":
        "ชมไฟประดับชิราคาวาโกะมีเพียง 11, 17, 24 และ 31 มกราคม 2027 เวลา 17:30–19:30 น. ต้องจองล่วงหน้า ไม่มีบัตรขายในวันงาน เทียบรถบัสชมไฟประดับจากนาโกย่า ทาคายามะ และคานาซาวะ",
      "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo":
        "ชินคันเซ็นตรงจากสถานีโตเกียว 71 นาที ใช้ JR Pass ได้ บัตรลิฟต์สกี ¥8,000 ลานสกีเปิด 19 ธ.ค. และโซน South ปิดฤดูกาลนี้",
      "/th/guides/attractions/tokyo-snow-day-trip":
        "Yeti เปิดแล้ว รถบัสจากชินจูกุ 2 ชม. 30 นาที Fujiten มีแผนเปิดกลาง ธ.ค. และ GALA Yuzawa เปิด 19 ธ.ค. ทั้ง 3 แห่งมีลานเลื่อนหิมะและลานเล่นหิมะ ทัวร์เล่นหิมะเหมาะที่สุดตั้งแต่ปลาย ธ.ค.",
      "/th/guides/attractions/hakuba-goryu-47-lift-ticket":
        "บัตรลิฟต์สกีร่วม Hakuba Goryu และ Hakuba47 ผู้ใหญ่วันละ ¥10,000 ที่เคาน์เตอร์ หรือ ¥9,500 ออนไลน์ (3 วันออนไลน์ ¥25,000) Early Bird ออนไลน์สิ้นสุดแล้วเมื่อ 15 ธ.ค. เยาวชน 13–22 ปี ¥6,500 ซื้อได้ที่เคาน์เตอร์เท่านั้น และ Goryu เป็นโซนในฮาคุบะที่มีสกีกลางคืน",
      "/th/guides/attractions/hakuba-happo-one-lift-ticket":
        "บัตรลิฟต์สกี Happo-one ฮาคุบะ 2026-27 ผู้ใหญ่วันละ ¥6,400 ถึง 25 ธ.ค. (ขยายราคาต้นฤดู) จากนั้น ¥9,800 ช่วงไฮซีซัน และ ¥6,400 ฤดูใบไม้ผลิ เด็ก 6–17 ปีครึ่งราคา บัตร Early Bird ปิดขายเมื่อ 30 พ.ย. ส่วนบัตร Hakuba Valley วันละ ¥11,100",
      "/th/guides/attractions/hakuba-iwatake-lift-ticket":
        "บัตรลิฟต์สกี Hakuba Iwatake 2026-27 ผู้ใหญ่วันละ ¥5,500 ถึง 25 ธ.ค. จากนั้นซื้อออนไลน์ล่วงหน้า ¥6,800 หรือ ¥7,500 ที่เคาน์เตอร์ เด็ก ¥4,300 Early Bird สิ้นสุดแล้วเมื่อ 13 ธ.ค. ฤดูกาลถึง 28 มี.ค.",
      "/th/guides/attractions/where-to-stay-in-hakuba":
        "ที่พักฮาคุบะ: มาครั้งแรกและไม่ขับรถพักย่าน Happo (รถบัสจากนากาโนะ 70 นาที ¥3,500 รถชัตเทิลบัสฟรีสาย H ถึงกระเช้า 11 นาที) ครอบครัวพัก Goryu/Hakuba47 ออกไปเที่ยวตอนเย็นและเล่นหลายลานสกีพัก Echoland ราคาบน Trip.com วันที่ 2-5 ก.พ. 2027 โรงแรมคืนละ ¥21,151 ขึ้นไป เรียวกังและเพนชั่น ¥17,474 ขึ้นไป พร้อมรถชัตเทิลบัสแต่ละย่าน แผนที่ที่พัก และควรจองเมื่อไร",
      "/th/guides/attractions/shiga-kogen-lift-ticket":
        "บัตรลิฟต์สกีรวม 18 ลานสกีของ Shiga Kogen ผู้ใหญ่ 1 วัน ¥9,500 ที่เคาน์เตอร์ ¥8,500 ออนไลน์ เด็ก ¥4,000 ฤดูกาล 5 ธันวาคม 2026 – 5 พฤษภาคม 2027 รถบัสด่วนจากทางออกฝั่งตะวันออกของสถานีนากาโนะ ¥3,000",
      "/th/guides/attractions/tsugaike-kogen-lift-ticket":
        "บัตรลิฟต์สกี Tsugaike Kogen ฮาคุบะ 2026-27 ผู้ใหญ่วันละ ¥9,800 เด็กประถม ¥7,000 ต้นฤดูกาลและฤดูใบไม้ผลิ ¥8,000 พร้อมบัตร 2 วัน ช่วงเช้าหรือบ่าย และบัตรผู้เริ่มต้น ฤดูกาลนี้ไม่มีสกีกลางคืน",
      "/th/guides/attractions/fujiten-lift-ticket":
        "ลานสกีบนภูเขาไฟฟูจิใกล้ทะเลสาบคาวากุจิโกะ บัตรลิฟต์สกี 1 วันผู้ใหญ่ ¥5,800 วันธรรมดา ¥6,800 วันหยุด ลานเล่นหิมะเด็ก ¥1,400 คาดว่าเปิดปลายเดือนธันวาคม 2026 รถรับส่งจากสถานีคาวากุจิโกะไป-กลับ ¥4,400",
      "/th/guides/attractions/mt-fuji-panoramic-ropeway-tickets":
        "กระเช้าลอยฟ้าขึ้นภูเขาเท็นโจริมทะเลสาบคาวากุจิโกะ ผู้ใหญ่ไป-กลับ ¥1,200 เที่ยวเดียว ¥800 ปิด 7–17 ธันวาคม 2026 ธันวาคม–กุมภาพันธ์เที่ยวสุดท้ายขาขึ้น 16:20 น. และใช้ Mt. Fuji Pass ไม่ได้",
      "/th/guides/attractions/japan-winter-itinerary":
        "เส้นทาง 12 วันผ่านโตเกียว คานาซาวะ เกียวโต และโอซาก้า พร้อมแบบฮอกไกโดช่วงกุมภาพันธ์",
      "/th/guides/attractions/jigokudani-snow-monkey-tour":
        "ไปดูลิงแช่ออนเซ็นจากโตเกียว: ทัวร์วันเดียว การเดินทางเอง และข้อมูลการเข้าชม",
      "/th/guides/attractions/japan-attraction-ticket-prices":
        "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น: Tokyo Tower ¥1,500, Shibuya Sky ¥2,700, teamLab เริ่มต้น ¥3,400, USJ ¥8,400–¥11,900, Tokyo Disney ¥8,900–¥12,400 พร้อมราคาทางการ ราคาเด็ก ตั๋ววันเดียวกัน และเงื่อนไขการจองของ 73 แห่งในโตเกียว โอซาก้า เกียวโต และเมืองอื่น",
      "/th/guides/attractions/shibuya-sky-tickets":
        "ราคาทางการ เหตุผลที่รอบพระอาทิตย์ตกเต็มก่อน และวิธีจองเมื่อบัตรต่างประเทศถูกปฏิเสธ",
      "/th/guides/attractions/tokyo-skytree-tickets":
        "เลือกชั้น 350 หรือ 450 เหตุผลที่คอมโบถูกกว่าการเพิ่มหน้างาน และค่าบริการ ¥500 เมื่อซื้อวันนั้น",
      "/th/guides/attractions/tokyo-observation-decks":
        "เทียบ Shibuya Sky, Tokyo Skytree, Tokyo Tower และจุดชมวิวฟรีที่ศาลาว่าการกรุงโตเกียว ผู้ใหญ่ซื้อออนไลน์ ¥2,700–¥3,400, เริ่มต้น ¥1,800, ¥1,500 และฟรี พร้อมเวลาพระอาทิตย์ตกเดือนธันวาคมและเวลาเข้าชมได้ช้าที่สุด",
      "/th/guides/attractions/tokyo-sightseeing-bus-tour":
        "รถบัสนำเที่ยวโตเกียว: SKY HOP BUS รถบัสสองชั้นแบบเปิดหลังคา ตั๋ว 1 วัน ¥4,800 / 2 วัน ¥7,000 (3 เส้นทาง 19 จุดจอด ออกจากมารุโนะอุจิ สถานีโตเกียว) ทัวร์ครึ่งวันภาษาอังกฤษของ Hato Bus ¥6,300 และทัวร์เต็มวันรวมอาหารกลางวัน ¥13,000–¥15,000 พร้อมวันให้บริการช่วงหน้าหนาว",
      "/th/guides/attractions/teamlab-planets-tickets":
        "ราคาของ Planets ที่โทโยสุ รอบเข้าชมทุก 30 นาที การแต่งตัวสำหรับโซนลุยน้ำ และเทียบกับ Borderless",
      "/th/guides/attractions/teamlab-borderless-tickets":
        "Borderless ที่อาซาบุไดฮิลส์: ราคาแบบยืดหยุ่น และความต่างของรอบระบุเวลากับ Flexible Pass",
      "/th/guides/attractions/dotonbori-river-cruise":
        "ราคาและรอบของ Tombori River Cruise กฎการแลกตั๋วของ Osaka Amazing Pass และเทียบเรือห้าลำ",
      "/th/guides/attractions/umeda-sky-building-tickets":
        "ผู้ใหญ่ ¥2,000 เปิด 9:30–22:30 น. ไม่ต้องจองรอบ Osaka Amazing Pass เข้าฟรีเฉพาะก่อน 15:00 น. พร้อมตารางเวลาพระอาทิตย์ตกที่โอซาก้า",
      "/th/guides/attractions/osaka-castle-tickets":
        "หอหลักผู้ใหญ่ ¥1,200 เปิด 9:00–18:00 น. เข้าได้ถึง 17:30 น. ในเขตปราสาทมีจุดเสียเงินรวม 5 แห่ง รวม ¥5,200 และเข้าฟรีทั้งหมดด้วย Osaka Amazing Pass",
      "/th/guides/attractions/kenrokuen-garden-tickets":
        "ผู้ใหญ่ ¥320 อายุ 6–17 ปี ¥100 อายุ 65 ปีขึ้นไปเข้าฟรีเมื่อแสดงบัตร 16 ต.ค.–สิ้นเดือน ก.พ. เปิด 8:00–17:00 น. เข้าได้ถึง 16:30 น. พ.ย.–ก.พ. เข้าฟรี 6:00–7:45 น. ทางประตูเร็นจิมงและซุยชินซากะ และเข้าฟรี 31 ธ.ค.–3 ม.ค.",
      "/th/guides/attractions/osaka-attractions-pass":
        "1 วัน ¥3,500 และ 2 วัน ¥5,000 นั่งรถไฟและรถบัสในเมืองได้ไม่จำกัดเที่ยว เข้าชมฟรีราว 40 แห่ง แห่งละครั้ง คุ้มเมื่อค่าเข้าชมในวันนั้นเกิน ¥2,680 ใช้กับ USJ และไคยูคังไม่ได้ พร้อมแผนเที่ยว 1 วันและ 2 วัน",
      "/th/guides/attractions/teamlab-kyoto-tickets":
        "ผู้ใหญ่ ¥3,800 (ราคาผันแปร) อายุ 13–17 ปี ¥2,800 อายุ 4–12 ปี ¥1,800 ซื้อหน้างาน +¥200 เปิด 9:00–21:00 น. เข้าชมได้ช้าที่สุด 19:30 น. เดิน 7 นาทีจากประตู Hachijo East สถานีเกียวโต Flexible Pass ¥12,000 ระบุแค่วัน",
      "/th/guides/attractions/teamlab-botanical-garden-osaka-tickets":
        "ผู้ใหญ่ ¥1,800 อายุ 6–15 ปี ¥500 (ราคาตามวัน ซื้อหน้างาน +¥200) เปิด 18:00–21:30 น. ถึง 31 ม.ค. 2027 เข้าได้ถึง 20:30 น. ปิด 1–8 ก.พ. 2027 เปิดแม้ฝนตก เดิน 10 นาทีจากสถานีนากาอิ สาย Midosuji",
      "/th/guides/attractions/mt-fuji-day-tour-from-tokyo":
        "เทียบทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว 4 แบบ ทัวร์ฟูจิอย่างเดียวหรือฟูจิ + ฮาโกเนะ สถานีที่ 5 ของ Fuji Subaru Line คืออะไร และใช้เวลาสูงสุดประมาณ 11 ชั่วโมง",
      "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo":
        "รถบัสจาก Busta Shinjuku ¥2,200 ประมาณ 1 ชม. 45 นาที รถไฟฟูจิไคยู ¥4,200 ใช้เวลา 1 ชม. 53 นาที พร้อมแผนเที่ยวตามเวลา 5 จุดเด่นอย่างเจดีย์ชูเรโตะและสวนโออิชิ และเวลาพระอาทิตย์ตกในฤดูหนาว",
      "/th/guides/attractions/osaka-aquarium-kaiyukan-tickets":
        "ผู้ใหญ่ ¥2,700–3,200 ตามวันที่ ตั๋วออนไลน์ระบุรอบเปิดขายล่วงหน้าประมาณ 30 วัน ยกเลิกการกลับเข้าชมซ้ำตั้งแต่มิถุนายน 2026 ใช้ Osaka Amazing Pass ไม่ได้ พร้อมชิงช้าสวรรค์และเรือซานตามาเรียที่เท็มโปซัน",
      "/th/guides/attractions/fuji-q-highland-tickets":
        "เข้าสวนฟรี One Day Pass ผู้ใหญ่ ¥6,000–7,900 ตามวันที่ รถไฟเหาะใหญ่รอบละ ¥2,000 เล่น 4 เครื่องขึ้นไปซื้อพาสคุ้มกว่า พร้อม Toku-Q Pack ที่รวมรถบัสไป-กลับจากชินจูกุ และ Priority Ticket",
      "/th/guides/attractions/hiroshima-peace-memorial-tours":
        "พิพิธภัณฑ์อนุสรณ์สันติภาพค่าเข้าผู้ใหญ่ ¥200 ต้องซื้อตั๋วออนไลน์ล่วงหน้าเฉพาะรอบ 7:30–8:30 น. และรอบเย็น สวนและโดมระเบิดปรมาณูเข้าฟรี ทัวร์พร้อมไกด์บน Klook 2–5 ชั่วโมง",
      "/th/guides/attractions/tokyo-disneysea-tickets":
        "1-Day Passport ของ Tokyo DisneySea ผู้ใหญ่ ¥8,900–¥12,400 ตามวัน เปิดขายล่วงหน้า 2 เดือนเวลา 14:00 น. ตามเวลาญี่ปุ่น Fantasy Springs ไม่ต้องซื้อตั๋วเพิ่ม วันที่ถูกที่สุดคือ 6–8 ม.ค. 2027",
      "/th/guides/attractions/tokyo-disney-tickets":
        "บัตรทุกใบระบุวัน และไม่มีขายที่ประตู วิธีซื้อ และเลือกระหว่างแลนด์กับซี",
      "/th/guides/attractions/tokyo-disney-hotels":
        "โรงแรมรอบรีสอร์ต 25 แห่ง มีเพียงโรงแรมดิสนีย์ 6 แห่งที่ได้ Happy Entry (เข้าดิสนีย์แลนด์ก่อน 15 นาที) Official Hotel อยู่ในรีสอร์ต Partner Hotel อยู่ที่ชินอุรายาสุ (รถรับส่งประมาณ 15 นาที) พร้อมจุดจอดรถบัสลีมูซีนจากฮาเนดะและนาริตะ และการจองที่เปิดล่วงหน้า 4 เดือนเวลา 11:00 น.",
      "/th/guides/attractions/usj-tickets-express-pass":
        "ขายออนไลน์ทั้งหมด Super Nintendo World ต้องระบุเวลาเข้า และเลือก Express Pass 4／7／8",
      "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets":
        "ผู้ใหญ่ ¥6,600–¥7,300 เด็ก ¥4,000–¥4,400 ราคาขึ้นอยู่กับวัน ต้องระบุวันและเวลาเข้าชม เทียบเว็บไซต์ทางการกับ Klook แพ็กเกจรวมการเดินทาง ช่วงที่ตั๋วขายหมด และนั่งรถไฟใต้ดินโทเอสายโอเอโดะจากชินจูกุ 20 นาที",
      "/th/guides/attractions/tokyo-joypolis-tickets":
        "ค่าเข้า ¥1,700 และ Passport เล่นไม่จำกัด ¥6,000 คุ้มตั้งแต่เครื่องที่ 5 และ 13 จาก 21 เครื่องเล่นมีเกณฑ์ส่วนสูง",
      "/th/guides/attractions/sanrio-puroland-tickets":
        "Day Passport ผู้ใหญ่ที่หน้างาน ¥3,900–¥6,900 ตามวัน e-Passport ออนไลน์ถูกกว่า ¥100 และรวมการจองเวลาเข้าชม PUROPASS เข้าก่อน ¥1,500 จากชินจูกุสาย Keio ประมาณ 30 นาที",
      "/th/guides/attractions/hirakata-park-tickets":
        "สวนสนุกริมทางรถไฟเคฮันระหว่างโอซาก้ากับเกียวโต ตั๋วเข้าสวน + Free Pass ผู้ใหญ่ ¥5,300 ออนไลน์ เข้าสวนอย่างเดียว ¥1,900 ปิดทำการ 1–4, 7–11 และ 17 ธ.ค. 2026 และเปิด 10:00–20:00 น. วันเสาร์-อาทิตย์และตั้งแต่ 19 ธ.ค.",
      "/th/guides/attractions/hakone-free-pass":
        "2 วันจากชินจูกุ ¥7,100 เที่ยวฮาโกเน่ครบวงในวันเดียวก็คุ้ม Romancecar จ่ายแยก และเทียบตั๋วดิจิทัลกับกระดาษ",
      "/th/guides/attractions/hakone-ryokan-private-onsen":
        "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว 15 แห่ง เทียบตามโกระ ฮาโกเน่ยูโมโตะ เซ็นโกกุฮาระ และทะเลสาบอาชิ 9 แห่งมีบ่อแช่กลางแจ้งทุกห้อง 2 คนพร้อมอาหารเย็นและอาหารเช้า ¥45,780–¥137,500 พร้อมบ่อส่วนตัวแบบจอง",
      "/th/guides/attractions/kansai-area-pass":
        "เริ่มต้น ¥2,700 ต่อวัน รวม HARUKA จากสนามบินคันไซ ไม่รวมชินคันเซ็น เทียบกับ Kansai Wide Area Pass และ ICOCA และแผนเที่ยวที่คุ้ม",
      "/th/guides/attractions/amanohashidate-ine-day-trip":
        "จากเกียวโตนั่งรถไฟด่วนพิเศษฮาชิดาเตะ 2 ชม. 14 นาที เที่ยวเดียว ¥4,790 หรือรถบัส ¥3,400–3,900 อิเนะไม่มีรถไฟ ต้องต่อรถบัสอีกราว 1 ชม. ทัวร์ใช้เวลา 9–11 ชม. เรือชมอ่าวอิเนะ ¥1,200",
      "/th/guides/attractions/yufuin-beppu-tour-from-fukuoka":
        "ทัวร์ยูฟุอิน เบปปุ จากฟุกุโอกะ 10–10.5 ชม. ใน Klook เริ่มราว US$44 รถไฟ Yufuin no Mori ฮากาตะ–ยูฟุอิน 2 ชม. 12–21 นาที เที่ยวเดียว ¥6,130 มีขบวนเดียวต่อวันที่ไปถึงเบปปุ บัตรรวมบ่อนรก 7 แห่ง ¥2,400",
      "/th/guides/attractions/japan-cherry-blossom-season":
        "ค่าปกติของกรมอุตุนิยมวิทยาญี่ปุ่น ซากุระบานเต็มที่ที่โตเกียว 31 มี.ค. เกียวโตและโอซาก้า 4 เม.ย. พยากรณ์ปี 2027 ครั้งแรก โตเกียวเริ่มบานราว 19 มี.ค. บานเต็มที่ราว 27 มี.ค. พร้อมตารางช่วงบาน 8 เมือง จุดชมซากุระ 11 แห่ง ค่าเข้า การชมยามค่ำคืน และทัวร์",
      "/th/guides/attractions/kumano-kodo-tour":
        "คุมาโนะโคโด: ทัวร์ไปเช้าเย็นกลับจากโอซาก้าประมาณ 10–12 ชั่วโมง 45 นาที หรือเดินนากาเฮจิ 2 วันประมาณ 38 กม. ฮตชินมนโอจิถึงศาลเจ้าคุมาโนะฮงงูไทฉะประมาณ 7 กม. 2–3 ชั่วโมง พร้อมเทียบทัวร์ 5 แบบ ความยากแต่ละช่วง และการส่งกระเป๋าล่วงหน้า",
      "/th/guides/attractions/sagano-romantic-train-tickets":
        "รถไฟโทรกโกะที่อาราชิยามะเปิดขาย 00:00 น. ล่วงหน้า 1 เดือน เที่ยวเดียว ¥880 หยุดหน้าหนาวหลัง 29 ธ.ค. และมีขบวนใหม่ปี 2027",
      "/th/guides/attractions/tokyo-go-kart":
        "ราคา ¥5,000–¥25,000 ต่อคนตามตารางราคาทางการ ต้องมีใบขับขี่สากลตามอนุสัญญาเจนีวา 1949 ใบขับขี่ และพาสปอร์ตตัวจริง",
      "/th/guides/attractions/samurai-ninja-experience-tokyo":
        "ประสบการณ์ซามูไร โตเกียว: ตั๋วเข้าชมทั่วไปของพิพิธภัณฑ์ซามูไรนินจาที่อาซากุสะ ประมาณ 60 นาที ¥3,000 (อายุ 3 ปีขึ้นไป) ประสบการณ์นินจาสำหรับครอบครัว ¥5,700 เรียนดาบเริ่มต้น ¥9,000 คอร์สรวม 3 ชั่วโมง ¥14,000 (10 ปีขึ้นไป) และคลาสฉากต่อสู้ด้วยดาบของ SAMURAI've ที่เซนดางายะ ผู้ใหญ่ ¥11,000 เทียบราคา เวลา อายุ และควรจองเมื่อไร 7 แบบ",
      "/th/guides/attractions/tokyo-sushi-making-class":
        "คลาสทำซูชิ โตเกียว: 7 คลาสบน Klook ที่สึกิจิ อาซากุสะ ชิมบาชิ ใกล้โตเกียวทาวเวอร์ และย่านอื่น 1–3 ชั่วโมง ส่วนใหญ่มีพนักงานพูดอังกฤษ คลาสที่สึกิจิยินดีต้อนรับเด็ก ราคาของ Tsukiji Tamasushi คนละ ¥11,000–¥27,500 รวมภาษี เทียบย่าน เวลา และเงื่อนไขการยกเลิก",
      "/th/guides/attractions/tea-ceremony-japan":
        "พิธีชงชาญี่ปุ่นในโตเกียว 45–90 นาที คนละ ¥3,500–¥5,720 ที่อาซากุสะ กินซ่า ชินจูกุ ฮาราจูกุ ใส่กิโมโนที่ Chazen ¥8,000 (ประมาณ 2 ชม.) เทียบเวลา ราคา กิโมโน และภาษาอังกฤษ 10 แห่ง พร้อมกิออนที่เกียวโต",
      "/th/guides/attractions/kyoto-tea-ceremony":
        "พิธีชงชา เกียวโต รอบรวม 45–90 นาที คนละ ¥3,300–¥7,000 (คินคะคุจิ นิเนนซากะ กิออน) รอบส่วนตัวเริ่ม ¥7,700 ใส่กิโมโนที่ Maikoya ประมาณ ¥7,000 เทียบเวลา ราคา กิโมโน และภาษาอังกฤษ 9 แห่ง พร้อม Taihoan ที่อุจิ ¥1,500",
      "/th/guides/esim/best-esim-japan":
        "eSIM ญี่ปุ่นของ Klook พร้อมเทียบราคาและเครือข่ายกับ Airalo, Holafly, eSIM Go และ Sakura Mobile",
      "/th/guides/esim/sakura-mobile-review":
        "รีวิว Sakura Mobile: eSIM ท่องเที่ยวเริ่ม ¥1,375 แพ็กเกจ 7 วัน ¥4,620 (วันละ 3 GB) หรือไม่จำกัด ¥5,775 ซิมการ์ดเริ่ม ¥3,850 รับที่เคาน์เตอร์สนามบินนาริตะ ฮาเนดะ คันไซ ฟุกุโอกะ แพ็กเกจรายเดือนพร้อมเบอร์ญี่ปุ่นเริ่มเดือนละ ¥3,278 คะแนน Trustpilot 4.8",
      "/th/guides/esim/airalo-japan-review":
        "รีวิว Airalo eSIM ญี่ปุ่น (Moshi Moshi): ใช้เครือข่าย SoftBank 5G และใช้ KDDI กับ Rakuten ได้ด้วย ใช้ได้เฉพาะอินเทอร์เน็ตมือถือ เทียบราคากับ Simbye, Japan Wireless และ Klook eSIM พร้อมวิธีตั้งค่าก่อนเดินทาง",
      "/th/guides/money/japan-ski-travel-insurance":
        "ประกันเดินทาง เล่นสกี ญี่ปุ่น: SafetyWing Essential 4 สัปดาห์ US$62.72 (อายุ 10–39 ปี) คุ้มครองสกีและสโนว์บอร์ดในเส้นทางที่กำหนด แต่ไม่คุ้มครองนอกเส้นทางที่กำหนดและการค้นหาและกู้ภัย ค่ากู้ภัยในพื้นที่แบ็กคันทรีของนิเซโกะเริ่มต้น ¥100,000 ซึ่งผู้ได้รับการช่วยเหลือจ่ายเอง พร้อมเทียบ World Nomads, Heymondo และเงื่อนไขเด็กสำหรับทริปครอบครัวฮอกไกโด",
      "/th/guides/money/best-travel-insurance-japan":
        "ประกันเดินทางญี่ปุ่นที่ไหนดี: ไม่บังคับสำหรับนักท่องเที่ยว แต่นักท่องเที่ยวไม่อยู่ในระบบประกันสุขภาพของรัฐญี่ปุ่น SafetyWing Essential 7 วัน US$15.68 และ 14 วัน US$31.36 (อายุ 10–39 ปี) ค่ารักษาพยาบาล US$250,000 ไม่มีค่าเสียหายส่วนแรก พร้อมเทียบ Heymondo, World Nomads และกรณีค่ารักษา ¥7.5 million / ¥10 million ที่ JNTO เผยแพร่",
      "/th/guides/money/japan-travel-insurance":
        "ประกันเดินทางญี่ปุ่น จำเป็นไหม: เข้าญี่ปุ่นแบบนักท่องเที่ยวไม่บังคับ แต่ JNTO แนะนำอย่างยิ่งให้ทำ ถ้าไม่มีประกันต้องจ่ายค่ารักษาเต็มจำนวน กรณีของ JNTO อยู่ที่ ¥7.5 million และ ¥10 million พร้อมค่าตรวจครั้งแรกประมาณ ¥2,910 ราคา SafetyWing Essential 2 สัปดาห์ US$31.36 (อายุ 10–39 ปี) และซื้อหลังถึงญี่ปุ่นได้ไหม",
      "/th/guides/money/japan-travel-budget":
        "เที่ยวญี่ปุ่น งบเท่าไหร่: ต่อคนต่อวันรวมที่พัก แบบประหยัดไม่เกินประมาณ ¥11,850 แบบมาตรฐาน ¥14,030–¥20,540 แบบสบายประมาณ ¥30,110 ขึ้นไป 7 คืนแบบมาตรฐานประมาณ ¥98,200–¥143,800 พร้อมภาษีที่พักและบัตร 1 วันของโตเกียว เกียวโต โอซาก้า ซัปโปโร และ JR Pass 7 วัน ¥50,000 คุ้มค่าเมื่อไร",
      "/th/guides/money/currency-exchange-japan":
        "แลกเงินเยนที่ไหนเรทดี: 9 ธันวาคม 2026 $1 แลกได้ ¥156.49 ที่ GPA สนามบินนาริตะ และ ¥156.98 ที่ World Currency Shop โตเกียว ต่ำกว่าอัตรากลาง ¥161.3 อยู่ 3.0% และ 2.7% กดตู้ ATM ของ 7-Eleven หรือ Japan Post ด้วยบัตร Wise เสียแค่ค่าธรรมเนียมบัตรและสูงสุด ¥220 ต่อครั้ง พร้อมเคาน์เตอร์ 24 ชั่วโมงที่สนามบินและวงเงิน ATM",
      "/th/guides/money/wise-vs-revolut-japan":
        "Wise กับ Revolut ญี่ปุ่น: รูดบัตรและใช้จ่ายช่วงสุดสัปดาห์ใช้ Wise (อัตรากลาง ค่าธรรมเนียมแลกเงินเริ่มต้น 0.24% ไม่ได้ระบุค่าธรรมเนียมเพิ่มสุดสัปดาห์) กดเงินสดเยอะใช้ Revolut (เกินโควต้าเก็บ 2% เทียบกับ 2.69% ของบัตร Wise จากอังกฤษ) โควต้ากด ATM ฟรีต่อเดือน Wise 250 GBP, Revolut Standard £200 หรือ 5 ครั้ง บัญชีญี่ปุ่น ¥25,000 ทั้งคู่ พร้อมตู้ ATM 7-Eleven และ Apple Pay",
      "/th/guides/money/wise-card-japan":
        "บัตร Wise ใช้ที่ญี่ปุ่นได้ไหม: กดเงินที่ตู้ ATM 7-Eleven (Seven Bank) ได้ครั้งละ ¥100,000 และ Japan Post Bank ¥50,000 (เก็บเพิ่ม ¥220 ต่อครั้ง) ฟรีเดือนละ 250 GBP, EUR หรือ USD (ออสเตรเลีย 400 AUD) เกินแล้ว 2.69% รูดบัตรแลกที่อัตรากลางประมาณ 0.4% จ่ายจากยอดเงินเยนฟรี Suica แบบการ์ดเติมเงินได้ด้วยเงินสดเท่านั้น",
      "/th/guides/money/contactless-payment-japan":
        "จ่ายแบบแตะบัตรในญี่ปุ่น: ร้านสะดวกซื้อและร้านเครือใหญ่รับ Visa, Mastercard, JCB, Amex แบบแตะจ่าย ตั้งแต่ 25 มีนาคม 2026 ใช้บัตรผ่านประตูตรวจตั๋วได้ที่ 729 สถานีของรถไฟ 11 รายในคันโต รวมทุกสายของ Tokyo Metro และ Toei แต่ประตู JR East ใช้ไม่ได้ เครื่องขายตั๋ว Tokyo Metro ไม่ขายตั๋วธรรมดาด้วยบัตรเครดิต วัด แผงลอย และรถบัสยังต้องใช้เงินเยนหรือบัตร IC",
      "/th/guides/money/atms-in-japan":
        "ถอนเงินที่ญี่ปุ่น: บัตรต่างประเทศถอนเงินได้ที่ตู้ Seven Bank (7-Eleven), Japan Post Bank, AEON Bank, Lawson Bank และ E-net (FamilyMart) วงเงินต่อครั้ง Seven Bank ¥100,000 ส่วน Japan Post Bank, AEON Bank และ Lawson Bank ¥50,000 ค่าธรรมเนียม Japan Post Bank ¥220 และ AEON Bank ¥880 ตั้งแต่ 16 ธันวาคม 2026 ส่วน Seven Bank, Lawson Bank และ E-net ไม่ได้ประกาศตัวเลข แต่แสดงบนหน้าจอก่อนยืนยัน",
      "/th/guides/money/best-travel-card-japan":
        "บัตรเที่ยวญี่ปุ่น บัตรไหนดี: ส่วนใหญ่ใช้ Wise ซึ่งแลกเงินที่อัตรากลางและกด ATM ฟรีเดือนละ 400 AUD (ออสเตรเลีย) 250 GBP (อังกฤษ) หรือ 250 USD (อเมริกา) จากอังกฤษใช้ Starling จากอเมริกาเพิ่มบัตรเครดิตที่ไม่มีค่าธรรมเนียมธุรกรรมต่างประเทศ พร้อมค่าธรรมเนียม ATM ญี่ปุ่น (Japan Post Bank ¥220 ต่อครั้ง) และเหตุผลที่ควรจ่ายเป็นเงินเยน",
      "/th/guides/money/how-much-yen-to-bring-japan":
        "เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่: ระดับกลางใช้เงินสดวันละ ¥3,000–¥5,000, 7 วัน ¥21,000–¥35,000, 2 สัปดาห์ ¥42,000–¥70,000 พกไป ¥10,000–¥20,000 แล้วกดที่เหลือจาก ATM ของ 7-Eleven (ครั้งละ ¥100,000) พร้อมที่ที่รับแต่เงินสดและค่าธรรมเนียม ATM (Japan Post Bank ¥220 ต่อครั้ง)",
      "/th/guides/esim/best-pocket-wifi-japan":
        "เช่า Pocket WiFi ญี่ปุ่นอินเทอร์เน็ตไม่จำกัดวันละ ¥830–¥1,980 รวมภาษี Sakura Mobile 7 วัน ¥8,558 Japan Wireless ¥9,960 Ninja WiFi วันละ ¥1,980 รับที่เคาน์เตอร์สนามบินนาริตะ ฮาเนดะ คันไซ และคืนทางตู้ไปรษณีย์",
      "/th/guides/esim/japan-airport-sim-cards":
        "ซิมการ์ดสนามบินนาริตะมีขายทั้ง 3 อาคารก่อนผ่านตรวจคนเข้าเมือง เคาน์เตอร์ส่วนใหญ่เปิด 07:00–21:00 น. และมีตู้ GPA ทุกอาคาร ฮาเนดะมีตู้ที่อาคาร 1, 2 เปิด 05:00–24:00 น. และตู้ขาย eSIM 24 ชั่วโมงที่อาคาร 3 ราคาที่สนามบินของ AnyFone JAPAN เริ่ม ¥3,300 และ eSIM ที่ซื้อก่อนเดินทางถูกกว่า",
      "/th/guides/esim/japan-esim-unlimited":
        "eSIM ญี่ปุ่นไม่จำกัดราคาวันละ $2.33–$5.42 (แพ็กเกจ 7 และ 15 วัน) Simbye 7 วัน $19.99 ถูกที่สุด แต่ส่วนใหญ่ลดความเร็วหลังวันละ 1–3 GB: eSIM Go 1 GB, Simbye 2 GB, Airalo 3 GB, Klook eSIM 10 GB เทียบเครือข่าย การแชร์เน็ต และแพ็กเกจวันละ 3 GB",
      "/th/guides/esim/japan-esim-price-tracker":
        "eSIM ญี่ปุ่น เปรียบเทียบราคา: ราคาจากเว็บไซต์ทางการของผู้ให้บริการแต่ละราย ตรวจซ้ำทุกวันหรือทุกเดือน ช่วงราคา 1 สัปดาห์ 3–10 GB และแบบไม่จำกัด ราคาต่อ GB และต่อวัน แพ็กเกจที่ถูกที่สุดตามจำนวนวัน และราคาร้านในสนามบิน",
      "/th/guides/esim/best-esim-japan-reddit":
        "รีวิวจาก Reddit: eSIM ญี่ปุ่น 8 ราย เช่น Airalo, Holafly, eSIM Go เปรียบเทียบด้วยราคา 7 วันจากเว็บไซต์ทางการ พร้อมเหตุผลที่ถูกแนะนำ เครือข่าย ความเร็วสูงต่อวันของแพ็กเกจไม่จำกัด ข้อควรระวัง และความต่างของ docomo, SoftBank, KDDI",
      "/th/guides/esim/japan-esim-data-plans":
        "เปรียบเทียบแพ็กเกจ eSIM ญี่ปุ่น: ใช้วันละประมาณ 1 GB (3 วัน 3 GB, 1 สัปดาห์ 7 GB, 2 สัปดาห์ 14 GB) ต้องใช้แบบไม่จำกัดเฉพาะเมื่อดูวิดีโอ แชร์อินเทอร์เน็ต หรือทำงานทางไกล พร้อมเปรียบเทียบแบบอินเทอร์เน็ตอย่างเดียว แบบมีเบอร์ญี่ปุ่น และแบบรายเดือน",
      "/th/guides/esim/how-to-set-up-esim-japan":
        "วิธีตั้งค่า eSIM ญี่ปุ่น: ซื้อออนไลน์ก่อนเดินทาง ติดตั้งด้วยคิวอาร์โค้ดผ่าน Wi-Fi ที่บ้าน (ประมาณ 2 นาที) แล้วเปิดใช้สายและดาต้าโรมมิ่งเมื่อเดินทางถึง (ประมาณ 30 วินาที) พร้อม 5 ขั้นตอนบน iPhone และ Android การซื้อที่สนามบินเทียบกับร้านเครื่องใช้ไฟฟ้า และวิธีแก้เมื่อมีสัญญาณแต่ใช้อินเทอร์เน็ตไม่ได้ APN และการติดล็อกเครือข่าย",
    },
    englishTitle: "ส่วนที่ยังไม่ได้แปล",
    englishIntro:
      "ไกด์เมืองเกียวโตและโอซาก้า ทัวร์วันเดียวอื่น ๆ JR Pass บัตร IC การจ่ายเงินและแลกเงิน รวมถึงตารางราคาตั๋วฉบับเต็ม ยังมีเฉพาะภาษาอังกฤษ ลิงก์ด้านล่างเป็นหน้าภาษาอังกฤษทั้งหมด:",
    faq: [
      {
        q: "เว็บไซต์นี้เป็นภาษาไทยทั้งหมดไหม",
        a: `ยังไม่ทั้งหมด ปัจจุบันฉบับภาษาไทยมี ${editionPageCount("th")} หน้า (หน้านี้กับไกด์อีก ${editionGuideCount("th")} บท) เลือกจากตั๋วที่นักท่องเที่ยวไทยค้นหามากที่สุดและต้องจองล่วงหน้า ไกด์ที่เหลือมีเฉพาะภาษาอังกฤษ และเราจะกำกับลิงก์เหล่านั้นว่า "(อังกฤษ)"`,
      },
      {
        q: "เปลี่ยนจากหน้าภาษาอังกฤษเป็นภาษาไทยได้อย่างไร",
        a: "ทุกหน้ามีเมนูภาษา (ไอคอนลูกโลก) ที่มุมขวาของส่วนหัว ถ้าหน้านั้นมีฉบับภาษาไทยจะพาไปหน้านั้นทันที ถ้าไม่มีจะกลับมาที่หน้าแรกภาษาไทยนี้ บนมือถืออยู่บนสุดของเมนู และที่ท้ายหน้าก็มีลิงก์ภาษาด้วย",
      },
      {
        q: "ราคาในฉบับภาษาไทยตรงกับฉบับภาษาอังกฤษหรือไม่",
        a: "ตรงกัน ราคาทุกตัวอ่านจากเว็บไซต์ของผู้ให้บริการเอง ฉบับภาษาไทยใช้ข้อมูลชุดเดียวกันและวันที่ตรวจสอบเดียวกับฉบับภาษาอังกฤษ ไม่มีตัวเลขใดที่มีเฉพาะในหน้าภาษาไทย",
      },
    ],
    itemListName: "ไกด์เที่ยวญี่ปุ่น — Japan Travel Kit ฉบับภาษาไทย",
  },
};

// ---------------------------------------------------------------------------
// The home-page sections, in each edition's words
// ---------------------------------------------------------------------------

/**
 * The words of the sections shared with the English home page. Each string is a
 * translation of the English page's own copy (pages/index.tsx) — no figure or claim
 * is added that the English does not make. Where an edition's version of a section
 * only differs because its translated set is smaller, the framing says so.
 */
type HomeCopy = {
  heroEyebrow: string;
  heroAlt: string;
  primary: { href: string; label: string };
  secondaryLabel: string;
  book: {
    eyebrow: string;
    title: string;
    desc: string;
    cards: Record<BookCardKey, { kicker: string; title: string; desc: string; ctas: string[]; guide: string }>;
    note: string;
    disclaimer: string;
  };
  stats: { translated: string; prices: string; total: string; checked: string };
  guides: { eyebrow: string; title: string; desc: string };
  hubs: Record<(typeof HUB_HREFS)[number], { title: string; desc: string }>;
  cities: {
    eyebrow: string;
    title: string;
    desc: string;
    items: Record<keyof typeof CITY_HREFS, { title: string; desc: string }>;
    footLink: (count: number) => string;
  };
  popular: { eyebrow: string; title: string; desc: string };
  trust: { eyebrow: string; title: string; desc: string; checks: string[] };
  cta: { eyebrow: string; title: string; desc: string };
  /** The meta line on a row that leads to an English page. */
  englishMeta: string;
  /** Appended to an inline link that leads to an English page — the FAQ promises it. */
  englishSuffix: string;
  /** The meta line on a row that leads to a page of this edition. */
  updated: (month: string) => string;
};

const HOME: Record<TranslatedLocale, HomeCopy> = {
  // ── 繁體中文 ──────────────────────────────────────────────────────────────
  "zh-tw": {
    heroEyebrow: "繁體中文版・2026 年旅遊資訊更新",
    heroAlt: "清晨空無一人的京都東山街道，町家屋頂後方是八坂塔",
    primary: { href: "/zh-tw/guides/attractions", label: "看門票與行程" },
    secondaryLabel: "規劃行程",
    book: {
      eyebrow: "出發前先訂",
      title: "出發前值得先安排好的四件事",
      desc: "日本旅行大部分行程都可以當天再安排，這四件是例外：上網、住宿、鐵路，以及一個熱門日期會售罄的一日遊。每張卡片都附上詳細攻略與預訂連結。",
      cards: {
        esim: {
          kicker: "上網",
          title: "日本 eSIM，走出機場前就能上網",
          desc: "一下飛機就最需要能用的東西：乘車 App、飯店入住和你的門票，全都在手機上。Klook 也販售日本 eSIM，以 QR Code 憑證寄送。",
          ctas: ["在 Klook 看 eSIM 方案 →"],
          guide: "閱讀：日本 eSIM 推薦",
        },
        stay: {
          kicker: "住宿",
          title: "住在實際會搭乘的路線沿線",
          desc: "在東京、京都和大阪，住宿地點比房間本身更重要。住在山手線沿線、京都車站前，或御堂筋線沿線，整趟旅程每天都能少轉一次車。",
          ctas: ["東京飯店（Klook）→", "京都飯店（Klook）→", "大阪飯店（Klook）→"],
          guide: "閱讀：東京住哪裡",
        },
        rail: {
          kicker: "鐵路",
          title: "JR Pass 划不划算？用自己的行程來算",
          desc: "全國版周遊券適合長途移動，只玩一個城市就不划算，所以最可靠的判斷方式，是依實際搭乘路線比較票價。有 7、14、21 天版本，分為普通車廂與綠色車廂（Green Car）。",
          ctas: ["在 Klook 查 JR Pass 價格 →"],
          guide: "閱讀：JR Pass 值不值得買",
        },
        daytrip: {
          kicker: "一日遊",
          title: "富士山與箱根，從東京出發一天來回",
          desc: "自由行旅客最難自行安排的一日遊：富士山五合目搭配箱根火山區與蘆之湖，當天傍晚回到東京的巴士行程。",
          ctas: ["在 Klook 看一日遊 →"],
          guide: "閱讀：富士山一日遊怎麼選",
        },
      },
      note: "上方的預訂連結是聯盟連結：如果你透過這些連結預訂，我們可能會獲得小額佣金，你不需多付任何費用。價格與供應情況以賣家為準。",
      disclaimer: "完整聲明（英文）→",
    },
    stats: { translated: "篇繁體中文攻略", prices: "項官方票價已查核", total: "篇攻略（英文版全站）", checked: "最近一次查核票價" },
    guides: {
      eyebrow: "規劃行程",
      title: "旅遊攻略",
      desc: "先安排需要預訂的行程，再規劃其他部分——以下是已有繁體中文版的攻略，依類別整理。",
    },
    hubs: {
      "/guides/attractions": {
        title: "日本景點與門票",
        desc: "門票、行程、主題樂園與一日遊——哪些要先訂、官方票價多少，以及從海外行得通的購票管道。",
      },
      "/guides/transport": { title: "交通", desc: "新幹線周遊券、IC 卡、機場鐵路，以及各城市的交通攻略。" },
      "/guides/esim": { title: "eSIM 與 SIM 卡", desc: "該買哪張 eSIM、怎麼安裝、網路涵蓋範圍，以及實際的方案比較。" },
      "/guides/money": { title: "付款與貨幣", desc: "旅遊卡、ATM 提款、現金還是刷卡，以及在日本各地怎麼付錢。" },
    },
    cities: {
      eyebrow: "目的地",
      title: "依城市瀏覽",
      desc: "大多數旅客都是以城市為單位規劃行程。每個城市頁列出我們為它寫的所有攻略。",
      items: {
        tokyo: { title: "東京", desc: "展望台、teamLab 的入場時段、迪士尼、片廠導覽——以及從東京出發的四個一日遊。" },
        kyoto: { title: "京都", desc: "大多是可直接入內參觀的寺院，這會影響你一天行程的排法——另外還有和服租借與巴士票的費用計算。" },
        osaka: { title: "大阪", desc: "城市周遊卡在哪些景點真正划算、任何周遊卡都不包含的那個景點，以及關西的一日遊。" },
        daytrips: { title: "一日遊與行程", desc: "富士山、箱根、日光、鎌倉、奈良、廣島——該訂哪一種行程，以及什麼時候自己去比較便宜。" },
      },
      footLink: (n) => `瀏覽全部 ${n} 篇攻略（英文）→`,
    },
    popular: { eyebrow: "最多人看", title: "熱門攻略", desc: "旅客出發前最常瀏覽的攻略中，已有繁體中文版的幾篇。" },
    trust: {
      eyebrow: "我們怎麼做",
      title: "獨立製作、資訊透明、持續更新。",
      desc: "我們推薦的每項產品都經過查證，並與業者官方公布的價格核對。我們的評論從不接受贊助——只有當您透過本站連結購買時，我們才會獲得小額聯盟佣金，您不需多付任何費用。",
      checks: ["沒有付費置入", "價格經過核對", "每月更新"],
    },
    cta: {
      eyebrow: "從這裡開始",
      title: "準備好規劃日本行程了嗎？",
      desc: "先從預訂開始——指定時段的門票與行程，是日本旅行中唯一可能在你抵達前就售罄的部分。",
    },
    englishMeta: "英文頁 · English",
    englishSuffix: "（英文）",
    updated: (m) => `更新於 ${m}`,
  },

  // ── 简体中文 ──────────────────────────────────────────────────────────────
  "zh-cn": {
    heroEyebrow: "简体中文版｜2026 年旅游季更新",
    heroAlt: "清晨空无一人的京都东山街道，町家屋顶后方是八坂塔",
    primary: { href: "/zh-cn/guides/attractions", label: "看门票与行程" },
    secondaryLabel: "规划行程",
    book: {
      eyebrow: "出发前先订",
      title: "出发前值得提前安排的四件事",
      desc: "日本旅行中的大多数事情都可以当天再安排，但有四项建议提前安排：上网、住宿、铁路交通，以及可能按日期售罄的一日游。每个项目都附有相关攻略和预订渠道。",
      cards: {
        esim: {
          kicker: "上网",
          title: "日本 eSIM，走出航站楼前就能上网",
          desc: "抵达日本时，最好已经能正常使用手机网络：乘车 App、酒店入住和电子门票都要用手机完成。Klook 也销售日本 eSIM，购买后提供二维码电子凭证。",
          ctas: ["在 Klook 看 eSIM 方案 →"],
          guide: "阅读：日本 eSIM 推荐",
        },
        stay: {
          kicker: "住宿",
          title: "住宿尽量选在计划乘坐的交通线路附近",
          desc: "在东京、京都和大阪，住宿区域比房型更重要。选择山手线沿线、京都站附近或御堂筋线沿线的住宿，整趟旅程中每天都能少换乘一次。",
          ctas: ["东京酒店（Klook）→", "京都酒店（Klook）→", "大阪酒店（Klook）→"],
          guide: "阅读：东京住哪里",
        },
        rail: {
          kicker: "铁路",
          title: "JR Pass 是否划算，需要根据实际乘车路线计算",
          desc: "全国版 JR Pass 更适合长途跨城市旅行，如果只在一个城市游玩，就不划算。因此，应该根据计划乘坐的列车，比较单独购票与购买周游券的费用。有 7、14、21 天版本，分为普通车厢和绿色车厢（Green Car）。",
          ctas: ["在 Klook 查 JR Pass 价格 →"],
          guide: "阅读：JR Pass 值不值得买",
        },
        daytrip: {
          kicker: "一日游",
          title: "富士山与箱根，从东京出发一天往返",
          desc: "自行规划最麻烦的一日游：将富士山五合目、箱根火山景区和芦之湖串联起来，当天傍晚返回东京的巴士一日游。",
          ctas: ["在 Klook 看一日游 →"],
          guide: "阅读：富士山一日游怎么选",
        },
      },
      note: "上方的预订链接是联盟链接：如果你通过这些链接预订，我们可能会获得小额佣金，你不需要多付任何费用。价格及预订名额以商家公布的信息为准。",
      disclaimer: "完整声明（英文）→",
    },
    stats: { translated: "篇简体中文攻略", prices: "项已核实的官方票价", total: "篇攻略（英文版全站）", checked: "最近一次票价核查" },
    guides: {
      eyebrow: "规划行程",
      title: "旅游攻略",
      desc: "先预订需要提前安排的项目，再规划其他行程——以下是已有简体中文版的攻略，按类别整理。",
    },
    hubs: {
      "/guides/attractions": {
        title: "日本景点与门票",
        desc: "门票、行程、主题乐园与一日游——哪些门票需要提前订、官方票价是多少，以及境外游客可以使用的购票渠道。",
      },
      "/guides/transport": { title: "交通", desc: "新干线周游券、IC 卡、机场铁路，以及各城市的交通攻略。" },
      "/guides/esim": { title: "eSIM 与实体 SIM 卡", desc: "该买哪张 eSIM、怎么安装、网络覆盖范围，以及实际套餐比较。" },
      "/guides/money": { title: "支付与货币", desc: "旅行卡、ATM 取现、现金还是刷卡，以及在日本各地怎么付钱。" },
    },
    cities: {
      eyebrow: "目的地",
      title: "按城市浏览",
      desc: "大多数日本旅行行程都是按城市分别规划的。每个城市页面都汇总了本站发布的相关攻略。",
      items: {
        tokyo: { title: "东京", desc: "观景台、teamLab 的入场时段、迪士尼、片场导览——以及从东京出发的四个一日游。" },
        kyoto: { title: "京都", desc: "大多是无需预约、可直接参观的寺院，这会改变你安排一天的方式——另外还有和服租赁与巴士车票费用的计算方法。" },
        osaka: { title: "大阪", desc: "城市周游卡真正划算的情况、任何周游卡都不包含的一个景点，以及关西的一日游。" },
        daytrips: { title: "一日游与行程", desc: "富士山、箱根、日光、镰仓、奈良、广岛——该订哪一种行程，以及什么时候自己去更便宜。" },
      },
      footLink: (n) => `浏览全部 ${n} 篇攻略（英文）→`,
    },
    popular: { eyebrow: "浏览量最高", title: "热门攻略", desc: "游客出发前最常查看的攻略中，已有简体中文版的几篇。" },
    trust: {
      eyebrow: "我们怎么做",
      title: "独立、诚实、持续更新。",
      desc: "我们对每项推荐产品都进行了调查，并对照商家公布的价格进行核实。我们的评测内容从不接受赞助——只有你通过我们的链接购买时，我们才会获得小额推广佣金，你不需要多付任何费用。",
      checks: ["没有付费推广", "价格经过核对", "每月更新"],
    },
    cta: {
      eyebrow: "从这里开始",
      title: "准备好规划日本之旅了吗？",
      desc: "从预订开始——指定时段的门票与一日游，是日本旅行中唯一可能在你抵达前就售罄的部分。",
    },
    englishMeta: "英文页 · English",
    englishSuffix: "（英文）",
    updated: (m) => `更新于 ${m}`,
  },

  // ── 한국어 ────────────────────────────────────────────────────────────────
  ko: {
    heroEyebrow: "한국어판 · 2026년 여행 정보 업데이트",
    heroAlt: "이른 아침 인적 없는 교토 히가시야마 거리와 마치야 지붕 너머로 보이는 야사카 탑",
    // ko and th have no translated Things to Do hub, so the button goes to the
    // edition's own ticket list further down the page rather than out to English.
    primary: { href: "#tickets", label: "티켓·투어 가이드 보기" },
    secondaryLabel: "여행 준비하기",
    book: {
      eyebrow: "출발 전 미리 예약하기",
      title: "출국 전에 준비하면 좋은 네 가지",
      desc: "일본 여행에서는 대부분의 일정을 현지에서 정해도 괜찮습니다. 다만 모바일 데이터, 숙소, 기차표, 날짜에 따라 조기 마감되는 근교 투어는 미리 준비하는 것이 좋습니다. 각 항목에서 자세한 가이드와 예약 사이트를 함께 확인할 수 있습니다.",
      cards: {
        esim: {
          kicker: "데이터",
          title: "공항에 도착하자마자 사용할 수 있는 일본 eSIM",
          desc: "일본에 도착하자마자 필요한 것, 바로 인터넷입니다. 교통 앱부터 호텔 체크인, 모바일 입장권까지 모두 휴대폰이 필요하기 때문입니다. 클룩에서도 일본 eSIM을 QR코드 바우처로 판매합니다.",
          ctas: ["클룩에서 eSIM 옵션 보기 →"],
          guide: "읽기: 일본 eSIM 추천",
        },
        stay: {
          kicker: "숙소",
          title: "이용할 교통편에 맞춰 호텔 고르기",
          desc: "도쿄·교토·오사카에서는 객실보다 숙소의 위치가 여행의 편리함을 더 크게 좌우합니다. JR 야마노테선 역 근처, 교토역 앞, 미도스지선 역 근처에 숙소를 잡으면 여행 내내 매일 환승을 한 번씩 줄일 수 있습니다.",
          ctas: ["도쿄 호텔(클룩) →", "교토 호텔(클룩) →", "오사카 호텔(클룩) →"],
          guide: "읽기: 도쿄 숙소 지역 고르기",
        },
        rail: {
          kicker: "철도",
          title: "JR 패스, 내 일정에 맞춰 계산하기",
          desc: "전국판 JR 패스는 장거리 이동이 많을 때 이득이고, 한 도시만 여행할 때는 손해입니다. 실제 이용할 열차의 운임과 패스 가격을 비교한 뒤 구매하세요. 7·14·21일권이 있고, 보통차와 그린차로 나뉩니다.",
          ctas: ["클룩에서 JR 패스 가격 보기 →"],
          guide: "읽기: JR 패스는 살 만한가",
        },
        daytrip: {
          kicker: "근교 투어",
          title: "후지산과 하코네, 도쿄에서 하루 만에",
          desc: "직접 일정을 짜기 가장 까다로운 근교 여행: 후지산 5합목과 하코네 화산 지대·아시노호를 묶어, 그날 저녁 도쿄로 돌아오는 버스 투어입니다.",
          ctas: ["클룩에서 투어 보기 →"],
          guide: "읽기: 후지산 1일 투어 고르기",
        },
      },
      note: "위 예약 링크는 제휴 링크입니다. 이 링크로 예약하시면 저희가 소액의 수수료를 받을 수 있으며, 추가 비용은 없습니다. 가격과 재고는 판매자 기준입니다.",
      disclaimer: "전체 고지 (영어) →",
    },
    stats: { translated: "한국어 가이드", prices: "공식 요금을 확인한 항목", total: "전체 가이드(영어판)", checked: "최근 요금 확인" },
    guides: {
      eyebrow: "여행 준비",
      title: "여행 가이드",
      desc: "예약이 필요한 것부터 먼저 준비하세요. 한국어로 옮긴 가이드를 종류별로 모았습니다.",
    },
    hubs: {
      "/guides/attractions": {
        title: "일본 관광·티켓",
        desc: "입장권, 투어, 테마파크, 근교 여행 — 무엇을 미리 예약해야 하는지, 공식 요금은 얼마인지, 해외에서 되는 예약 경로는 무엇인지.",
      },
      "/guides/transport": { title: "교통", desc: "신칸센 패스, 교통카드(IC 카드), 공항철도, 도시별 교통 가이드." },
      "/guides/esim": { title: "eSIM·유심", desc: "eSIM 선택 기준, 설치 방법, 통신망 서비스 범위, 요금제 비교." },
      "/guides/money": { title: "결제·환전", desc: "트래블 카드, ATM 이용, 현금·카드 결제, 일본에서 결제하는 방법." },
    },
    cities: {
      eyebrow: "여행지",
      title: "도시별로 보기",
      desc: "여행은 대부분 도시 단위로 계획합니다. 각 도시 페이지에서 해당 지역의 여행 가이드를 한눈에 볼 수 있습니다.",
      items: {
        tokyo: { title: "도쿄", desc: "전망대, 팀랩 입장 시간대, 디즈니, 스튜디오 투어 — 그리고 도쿄에서 출발하는 근교 여행지 네 곳." },
        kyoto: { title: "교토", desc: "대부분의 사찰은 예약 없이 들어갈 수 있어 하루 일정을 짜는 방법이 달라집니다 — 기모노 대여와 버스 패스 계산도." },
        osaka: { title: "오사카", desc: "관광패스가 실제로 이득인 곳, 어떤 패스로도 입장할 수 없는 명소 한 곳, 그리고 간사이 근교 여행." },
        daytrips: { title: "근교 여행·투어", desc: "후지산, 하코네, 닛코, 가마쿠라, 나라, 히로시마 — 어떤 일정을 예약할지, 직접 가는 편이 더 싼 경우는 언제인지." },
      },
      footLink: (n) => `가이드 ${n}편 모두 보기 (영어) →`,
    },
    popular: { eyebrow: "많이 읽은 글", title: "인기 가이드", desc: "여행자들이 일본에 도착하기 전에 가장 많이 찾아보는 가이드 중 한국어로 제공되는 글입니다." },
    trust: {
      eyebrow: "운영 원칙",
      title: "독립적인 평가와 정확한 최신 정보를 제공합니다.",
      desc: "추천하는 모든 상품을 조사하고, 가격은 업체가 직접 공개한 요금과 대조합니다. 리뷰 작성에 대한 협찬은 받지 않으며, 저희 링크로 구매하실 때만 소액의 제휴 수수료를 받습니다. 추가 비용은 없습니다.",
      checks: ["유료 게재 없음", "가격 확인", "매월 업데이트"],
    },
    cta: {
      eyebrow: "여기서 시작",
      title: "일본 여행, 준비를 시작해 볼까요?",
      desc: "예약부터 시작하세요. 시간 지정 입장권과 투어는 일본 여행에서 도착 전에 매진될 수 있는 유일한 항목입니다.",
    },
    englishMeta: "영어 페이지 · English",
    englishSuffix: " (영어)",
    updated: (m) => `${m} 업데이트`,
  },

  // ── ไทย ───────────────────────────────────────────────────────────────────
  th: {
    heroEyebrow: "ฉบับภาษาไทย · อัปเดตสำหรับฤดูกาล 2026",
    heroAlt: "ถนนย่านฮิกาชิยามะในเกียวโตยามเช้าตรู่ที่ไร้ผู้คน มองเห็นเจดีย์ยาซากะอยู่เลยหลังคาบ้านมาจิยะ",
    primary: { href: "#tickets", label: "ดูไกด์ตั๋วและทัวร์" },
    secondaryLabel: "วางแผนทริป",
    book: {
      eyebrow: "จองก่อนบิน",
      title: "4 สิ่งที่ควรเตรียมให้พร้อมก่อนเดินทาง",
      desc: "เรื่องส่วนใหญ่ระหว่างเที่ยวญี่ปุ่นสามารถตัดสินใจได้เมื่อไปถึง ยกเว้นสี่อย่างนี้ — เน็ต ที่พัก รถไฟ และทัวร์แบบไปเช้าเย็นกลับที่อาจเต็มในบางวัน แต่ละการ์ดมีลิงก์ไปยังไกด์ที่อธิบายเรื่องนั้น และที่สำหรับจอง",
      cards: {
        esim: {
          kicker: "เน็ต",
          title: "eSIM สำหรับเที่ยวญี่ปุ่น ใช้งานได้ทันทีเมื่อเดินทางถึง",
          desc: "สิ่งที่ควรใช้งานได้ทันทีเมื่อถึงญี่ปุ่น: แอปรถไฟ การเช็กอินโรงแรม และตั๋วของคุณล้วนอยู่บนมือถือ Klook ขาย eSIM ญี่ปุ่นของตัวเองในรูปแบบวอเชอร์ QR",
          ctas: ["ดูตัวเลือก eSIM บน Klook →"],
          guide: "อ่าน: eSIM ญี่ปุ่นที่แนะนำ",
        },
        stay: {
          kicker: "ที่พัก",
          title: "เลือกโรงแรมใกล้เส้นทางรถไฟที่คุณจะใช้",
          desc: "ในโตเกียว เกียวโต และโอซาก้า ทำเลที่ตั้งสำคัญกว่าตัวห้องพัก ที่พักใกล้สถานีบนสายวงแหวนยามาโนเตะ (JR Yamanote Line) หน้าสถานีเกียวโต หรือใกล้สถานีบนสายมิโดสุจิ (Midosuji Line) ช่วยลดการเปลี่ยนรถได้วันละครั้งตลอดทริป",
          ctas: ["โรงแรมในโตเกียว (Klook) →", "โรงแรมในเกียวโต (Klook) →", "โรงแรมในโอซาก้า (Klook) →"],
          guide: "อ่าน: พักย่านไหนในโตเกียว",
        },
        rail: {
          kicker: "รถไฟ",
          title: "JR Pass คำนวณเทียบกับเส้นทางของคุณเอง",
          desc: "JR Pass แบบทั่วประเทศมักคุ้มเมื่อเดินทางไกลหลายเมือง แต่ถ้าเที่ยวเมืองเดียวอาจไม่คุ้มค่า วิธีซื้อที่ตรงไปตรงมาที่สุดจึงเป็นการเทียบราคากับรถไฟที่คุณวางแผนจะนั่ง มีแบบ 7, 14 และ 21 วัน ทั้งตู้ธรรมดาและตู้ Green Car",
          ctas: ["เช็กราคา JR Pass บน Klook →"],
          guide: "อ่าน: JR Pass คุ้มไหม",
        },
        daytrip: {
          kicker: "ทัวร์วันเดียว",
          title: "ภูเขาไฟฟูจิและฮาโกเน่ ไปกลับจากโตเกียวในวันเดียว",
          desc: "ทริปวันเดียวที่จัดเองยากที่สุด: ฟูจิชั้น 5 คู่กับเขตภูเขาไฟฮาโกเน่และทะเลสาบอาชิ เป็นทัวร์รถโค้ชที่กลับถึงโตเกียวในเย็นวันเดียวกัน",
          ctas: ["ดูทัวร์บน Klook →"],
          guide: "อ่าน: เลือกทัวร์ภูเขาไฟฟูจิ",
        },
      },
      note: "ลิงก์จองด้านบนเป็นลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชันเล็กน้อยหากคุณจองผ่านลิงก์เหล่านี้ โดยคุณไม่ต้องจ่ายเพิ่ม ราคาและความพร้อมให้บริการเป็นไปตามผู้ขาย",
      disclaimer: "ข้อจำกัดความรับผิดชอบฉบับเต็ม (อังกฤษ) →",
    },
    stats: { translated: "ไกด์ภาษาไทย", prices: "ราคาทางการที่ตรวจสอบแล้ว", total: "ไกด์ทั้งหมด (ภาษาอังกฤษ)", checked: "ตรวจสอบราคาล่าสุด" },
    guides: {
      eyebrow: "วางแผนทริป",
      title: "ไกด์เที่ยว",
      desc: "เริ่มจากสิ่งที่ต้องจอง แล้วค่อยจัดการส่วนที่เหลือ — ไกด์ที่แปลเป็นภาษาไทยแล้ว จัดตามหมวด",
    },
    hubs: {
      "/guides/attractions": {
        title: "ที่เที่ยวและตั๋ว",
        desc: "ตั๋ว ทัวร์ สวนสนุก และทริปวันเดียว — อะไรต้องจองล่วงหน้า ราคาทางการเท่าไร และช่องทางจองไหนใช้ได้จากต่างประเทศ",
      },
      "/guides/transport": { title: "การเดินทาง", desc: "พาสชินคันเซ็น บัตร IC รถไฟสนามบิน และไกด์การเดินทางแยกตามเมือง" },
      "/guides/esim": { title: "eSIM และซิมการ์ด", desc: "ควรซื้อ eSIM ตัวไหน วิธีติดตั้ง ความครอบคลุมของเครือข่าย และการเทียบแพ็กเกจอย่างตรงไปตรงมา" },
      "/guides/money": { title: "การเงินและการจ่ายเงิน", desc: "บัตรท่องเที่ยว การใช้ ATM เงินสดหรือบัตร และวิธีจ่ายเงินทั่วญี่ปุ่น" },
    },
    cities: {
      eyebrow: "จุดหมาย",
      title: "เลือกตามเมือง",
      desc: "ทริปส่วนใหญ่วางแผนทีละเมือง แต่ละหน้ารวมไกด์ทุกบทที่เราเขียนถึงเมืองนั้น",
      items: {
        tokyo: { title: "โตเกียว", desc: "จุดชมวิว รอบเวลาของ teamLab ดิสนีย์ สตูดิโอทัวร์ — และทริปวันเดียวสี่แห่งจากโตเกียว" },
        kyoto: { title: "เกียวโต", desc: "วัดส่วนใหญ่เดินเข้าได้เลย ซึ่งเปลี่ยนวิธีวางแผนแต่ละวัน — รวมถึงการเช่ากิโมโนและการคำนวณบัตรรถบัส" },
        osaka: { title: "โอซาก้า", desc: "ที่ที่ซิตี้พาสคุ้มจริง สถานที่หนึ่งแห่งที่ไม่มีพาสไหนครอบคลุม และทริปวันเดียวในคันไซ" },
        daytrips: { title: "ทริปวันเดียวและทัวร์", desc: "ภูเขาไฟฟูจิ ฮาโกเน่ นิกโก้ คามาคุระ นารา ฮิโรชิมา — ควรจองแผนเที่ยวแบบไหน และเมื่อไรที่ไปเองถูกกว่า" },
      },
      footLink: (n) => `ดูไกด์ทั้งหมด ${n} บท (อังกฤษ) →`,
    },
    popular: { eyebrow: "อ่านมากที่สุด", title: "ไกด์ยอดนิยม", desc: "บทความที่นักเดินทางเปิดอ่านมากที่สุดก่อนถึงญี่ปุ่น เฉพาะบทที่มีฉบับภาษาไทยแล้ว" },
    trust: {
      eyebrow: "วิธีทำงานของเรา",
      title: "อิสระ ตรงไปตรงมา และทันสมัย",
      desc: "เราศึกษาทุกผลิตภัณฑ์ที่แนะนำ และตรวจราคากับราคาที่ผู้ให้บริการประกาศเอง รีวิวของเราไม่มีสปอนเซอร์ — เราได้รับเพียงค่าคอมมิชชันพันธมิตรเล็กน้อยเมื่อคุณซื้อผ่านลิงก์ของเรา โดยคุณไม่ต้องจ่ายเพิ่ม",
      checks: ["ไม่มีพื้นที่โฆษณาแบบจ่ายเงิน", "ราคาผ่านการตรวจสอบ", "อัปเดตทุกเดือน"],
    },
    cta: {
      eyebrow: "เริ่มที่นี่",
      title: "พร้อมวางแผนทริปญี่ปุ่นหรือยัง",
      desc: "เริ่มจากการจอง — ตั๋วและทัวร์แบบระบุเวลาคือส่วนเดียวของทริปญี่ปุ่นที่อาจขายหมดก่อนคุณไปถึง",
    },
    englishMeta: "หน้าภาษาอังกฤษ · English",
    englishSuffix: " (อังกฤษ)",
    updated: (m) => `อัปเดต ${m}`,
  },
};

/** Klook's own locale path segment for each edition — the one scripts/check-i18n.js expects. */
const KLOOK_LOCALE: Record<TranslatedLocale, string> = {
  "zh-tw": "zh-TW",
  "zh-cn": "zh-CN",
  ko: "ko",
  th: "th",
};

/**
 * The same Klook product in this edition's locale. Product ids are Klook's and are
 * locale-independent — see lib/klook-links-ko.ts — so the English page's own
 * constant with /en-US/ swapped is the same listing, in the reader's language and
 * currency. Throws on anything else, so a new English URL in another form cannot
 * reach a translated page unconverted.
 */
function localizeKlookUrl(url: string, locale: TranslatedLocale): string {
  const from = "https://www.klook.com/en-US/";
  if (!url.startsWith(from)) throw new Error(`LocaleHome: unexpected Klook URL ${url}`);
  return `https://www.klook.com/${KLOOK_LOCALE[locale]}/${url.slice(from.length)}`;
}

const allArticles = [...esimArticles, ...transportArticles, ...moneyArticles, ...attractionArticles];

/**
 * Every route of this edition the entry page links to.
 *
 * Exported because the four pages need it in their getStaticProps, to look up each
 * row's "Updated" month. That lookup cannot live here: lib/page-dates reads git
 * history through node:fs and node:child_process, and this component is in the client
 * bundle, so importing it here breaks the build. In a page file the same import is
 * dropped along with getStaticProps, which is how the Chinese hubs do it too.
 */
export function localeHomeRoutes(locale: TranslatedLocale): string[] {
  const grouped = COPY[locale].groups.flatMap((g) => g.routes);
  const rest = pagesIn(locale)
    .map((p) => routeOf(p, locale) as string)
    .filter((r) => !grouped.includes(r));
  return [...grouped, ...rest];
}

export default function LocaleHome({
  locale,
  dates,
  lead,
}: {
  locale: TranslatedLocale;
  dates: Record<string, string>;
  /** Optional in-body paragraph with contextual links (added 2026-11-12, jtk-20261112-I01). */
  lead?: { eyebrow: string; title: string; desc: string; body: ReactNode };
}) {
  const copy = COPY[locale];
  const home = HOME[locale];
  const route = LOCALE_HOME[locale];
  // The <title> lives in lib/i18n.ts beside the other sides of the group, so the
  // switch, the hreflang set and this page's own head can never disagree about it.
  const title = titleOf(HOME_GROUP, locale) ?? "";
  const trail: Crumb[] = [{ label: copy.eyebrow }];
  const groupRoutes = copy.groups.flatMap((g) => g.routes);

  /** A row's heading — the translated <title> of the page it points at. */
  const cardTitle = (target: string) => {
    const pair = pairFor(target);
    return (pair && titleOf(pair, locale)) || target;
  };

  /** This edition's version of an English route, or null when it has none. */
  const translated = (enHref: string) => {
    const pair = pairFor(enHref.split("#")[0]);
    return pair ? routeOf(pair, locale) : null;
  };

  /** A row for a page of this edition. */
  const ownRow = (target: string): HomeRow => ({
    href: target,
    title: cardTitle(target),
    desc: copy.blurbs[target] ?? "",
    meta: dates[target] ? home.updated(dates[target]) : "",
  });

  /** A row that leads into the English guides, marked as such. */
  const englishRow = (href: string, t: { title: string; desc: string }): HomeRow => ({
    href,
    title: t.title,
    desc: t.desc,
    meta: home.englishMeta,
    hrefLang: "en",
  });

  const bookCards: BookCard[] = BOOK_CARD_KEYS.map((key) => {
    const words = home.book.cards[key];
    const own = translated(BOOK_CARDS[key].guide);
    return {
      kicker: words.kicker,
      title: words.title,
      desc: words.desc,
      ctas: BOOK_CARDS[key].urls.map((url, i) => ({ label: words.ctas[i], url: localizeKlookUrl(url, locale) })),
      guide: own
        ? { href: own, label: words.guide }
        : { href: BOOK_CARDS[key].guide, label: `${words.guide}${home.englishSuffix}`, hrefLang: "en" },
    };
  });

  const stats = [
    { value: `${editionGuideCount(locale)}`, label: home.stats.translated },
    { value: `${attractionPrices.length}`, label: home.stats.prices },
    { value: `${allArticles.length}`, label: home.stats.total },
    { value: monthLabel(latestChecked(), locale), label: home.stats.checked },
  ];

  // English hubs this edition has no page for. Where it has one (the Chinese
  // editions' Things to Do hub), that page is already in the groups above.
  const englishHubRows = HUB_HREFS.filter((href) => !translated(href)).map((href) =>
    englishRow(href, home.hubs[href]),
  );

  const cityRows: HomeRow[] = (Object.keys(CITY_HREFS) as (keyof typeof CITY_HREFS)[]).map((key) => {
    const own = translated(CITY_HREFS[key]);
    const words = home.cities.items[key];
    return own
      ? { ...ownRow(own), title: words.title, desc: words.desc }
      : englishRow(CITY_HREFS[key], words);
  });

  const popularRows = POPULAR_HREFS.map(translated)
    .filter((r): r is string => r !== null)
    .map(ownRow);

  return (
    <>
      <Head>
        {seoTags({ route, title, desc: copy.desc })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(copy.faq) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, route) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: itemListJsonLd({
              route,
              name: copy.itemListName,
              description: copy.desc,
              inLanguage: JSONLD_LANG[locale],
              items: groupRoutes.map((target) => ({ href: target, title: cardTitle(target) })),
            }),
          }}
        />
      </Head>

      <HomeHero
        eyebrow={home.heroEyebrow}
        title={copy.titleLines[0]}
        titleAccent={copy.titleLines[1]}
        desc={copy.subtitle}
        primary={home.primary}
        secondary={{ href: "#categories", label: home.secondaryLabel }}
        imageAlt={home.heroAlt}
      />

      <BookSection
        eyebrow={home.book.eyebrow}
        title={home.book.title}
        desc={home.book.desc}
        cards={bookCards}
        note={
          <>
            {`${home.book.note} `}
            <Link href="/disclaimer" hrefLang="en">
              {home.book.disclaimer}
            </Link>
          </>
        }
      />

      <StatsBand stats={stats} />

      {lead && (
        <HomeSection tone="paper" eyebrow={lead.eyebrow} title={lead.title} desc={lead.desc}>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.75 }}>{lead.body}</p>
        </HomeSection>
      )}

      {/* Travel Guides — this edition's pages by group, then the English hubs it
          has no page for. The groups are what keeps the page usable as editions grow. */}
      <HomeSection
        id="categories"
        tone="white"
        eyebrow={home.guides.eyebrow}
        title={home.guides.title}
        desc={home.guides.desc}
      >
        {copy.groups.map((g) => (
          <RowGroup key={g.key} id={g.key} title={g.label} desc={g.desc} rows={g.routes.map(ownRow)} />
        ))}
        {englishHubRows.length > 0 && (
          <RowGroup id="english" title={copy.englishTitle} desc={copy.englishIntro} rows={englishHubRows} />
        )}
      </HomeSection>

      <HomeSection
        tone="paper"
        eyebrow={home.cities.eyebrow}
        title={home.cities.title}
        desc={home.cities.desc}
        rows={cityRows}
        footLink={{ href: "/guides", label: home.cities.footLink(allArticles.length), hrefLang: "en" }}
      />

      <HomeSection
        tone="white"
        eyebrow={home.popular.eyebrow}
        title={home.popular.title}
        desc={home.popular.desc}
        rows={popularRows}
      />

      {/* Not on the English page: the FAQPage JSON-LD above has to describe something
          the reader can see, and the three answers are about the edition itself. */}
      <PaperBand>
        <FaqList items={copy.faq} />
      </PaperBand>

      <TrustBand
        eyebrow={home.trust.eyebrow}
        title={home.trust.title}
        desc={home.trust.desc}
        checks={home.trust.checks}
      />

      <CtaBand eyebrow={home.cta.eyebrow} title={home.cta.title} desc={home.cta.desc} button={home.primary} />
    </>
  );
}
