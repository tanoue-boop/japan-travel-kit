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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  osakaAmazingPassUrl,
  osakaMetroDayPass,
  osakaMetroPassChooserPrep,
  osakaMetroPassTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/osaka-metro-pass) section by section as of
// 2026-12-02 (task jtk-20261202-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's (subway.osakametro.co.jp Enjoy Eco
// Card / digital tickets / fares, kensaku.osakametro.co.jp, osaka-amazing-pass.com); nothing added.
// Title term: 大阪地鐵一日券 — the name Taiwan and Hong Kong results use (osaka-info.jp/tw,
// uptogo.com.tw, fun-japan.jp/tw and /hk), with the card's own name, Enjoy Eco Card, kept in Latin
// as those pages do. The Amazing Pass is 大阪周遊卡, as on /zh-tw/guides/attractions/osaka-attractions-pass.
// Klook ad id: spare list empty on 2 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/osaka-metro-pass";
const TITLE = "大阪地鐵一日券 2026：¥820 划算嗎？vs 大阪周遊卡";
const H1 = "大阪地鐵一日券 2026：¥820 Enjoy Eco Card（地鐵一日乘車券）vs 大阪周遊卡";
const DESC =
  "大阪地鐵一日券（Enjoy Eco Card）平日 ¥820、週末 ¥620、兒童 ¥310，平日搭 4 次就划算。適用範圍與大阪周遊卡比較。";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const EARLIER_CHECK = dateLabel("2026-10-20", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-20", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-20";
const ECO_CHECKED = dateLabel("2026-12-13", LOCALE);
const ECO_CHECKED_ISO = "2026-12-13";
// Re-checked 13 Dec 2026 with the English page (task R02): 1-day pass ¥820/¥620/¥310, 30h Pass ¥1,200/¥600,
// Amazing Pass ¥3,500/¥5,000, Keihan KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro) ¥2,160, and Osaka Metro's
// overseas-visitor OSAKA 1-Day / 2-Day Pass listing whose last sales period ended 31 Mar 2020.
const TABLE_CHECKED_ISO = "2026-12-13";
const KEIHAN_PASS = 2160;

const METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const AMAZING_URL = klookFor(osakaAmazingPassUrl, LOCALE);

const OFFICIAL_ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const OFFICIAL_AMAZING_URL = "https://osaka-amazing-pass.com/en/";
const OFFICIAL_DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";
const OFFICIAL_ROUTE_SEARCH_URL = "https://kensaku.osakametro.co.jp/route/en/web/dia/";
const OFFICIAL_KEIHAN_URL = "https://www.keihan.co.jp/travel/en/tickets/special/osaka-subway";
const OFFICIAL_SPECIAL_TICKETS_URL = "https://subway.osakametro.co.jp/en/guide/page/otoku-joshaken_tsunen.php";
const OFFICIAL_DIGITAL_EN_URL =
  "https://subway.osakametro.co.jp/en/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_MAP_URL = "https://subway.osakametro.co.jp/en/guide/routemap.php";
const OFFICIAL_DISCOUNTS_URL = "https://subway.osakametro.co.jp/guide/page/waribiki_ichiran.php";
const OFFICIAL_ZONES_URL = "https://subway.osakametro.co.jp/guide/libray/kusuuhyou/kusuuhyou20261001.pdf";

const ECO_WEEKDAY = 820;
const ECO_WEEKEND = 620;
const ECO_CHILD = 310;
const AMAZING_1_DAY = 3500;
const AMAZING_2_DAY = 5000;
const FARE_2KU = 240;

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const ridesToBeat = (pass: number, fare: number) => Math.floor(pass / fare) + 1;

const priceRows = [
  { pass: "Enjoy Eco Card（一日券）", sub: "在車站售票機購買的磁卡", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "首次通過驗票閘門時所印日期的當天" },
  { pass: "Osaka Metro・大阪市巴士一日乘車券", sub: "同一種車票的 QR Code 版", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "開始使用的當天，須在購買後 30 天內開始" },
  { pass: "Yoh-okoshi 30h Pass", sub: "最接近 2 日券的車票，不能搭巴士", weekday: "¥1,200", weekend: "¥1,200", child: "¥600", valid: "開始使用起 30 小時，須在購買後 30 天內開始" },
];

const fareRows = [
  { zone: "1 區", distance: "3 公里以內", adult: 190, child: 100 },
  { zone: "2 區", distance: "3–7 公里", adult: 240, child: 120 },
  { zone: "3 區", distance: "7–13 公里", adult: 290, child: 150 },
  { zone: "4 區", distance: "13–19 公里", adult: 340, child: 170 },
  { zone: "5 區", distance: "超過 19 公里", adult: 390, child: 200 },
];

const discountRows = [
  { place: "梅田藍天大廈空中庭園展望台", deal: "一般門票 9 折" },
  { place: "大阪城天守閣", deal: "成人 ¥1,200 → ¥1,080" },
  { place: "大阪歷史博物館", deal: "成人 ¥600 → ¥540（常設展）" },
  { place: "天保山大摩天輪", deal: "¥1,000 → ¥900" },
  { place: "聖瑪麗亞號觀光船", deal: "成人 ¥2,000 → ¥1,600" },
  { place: "阿倍野 HARUKAS 300 觀景台", deal: "當日票 9 折" },
  { place: "四天王寺中心伽藍", deal: "成人 ¥500 → ¥400" },
];

const comparisonRows = [
  {
    label: "適合購買的情況",
    eco: "當天主要是搭車：若每趟車資為 ¥240，平日搭乘 4 次、週末搭乘 3 次就划算",
    oneDay: `當天要去的收費景點門票合計超過 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}（與平日 Enjoy Eco Card 的價差）`,
    twoDay: `兩天皆安排全天觀光，且門票合計超過 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}（與兩張平日卡的價差）`,
  },
  { label: "票價", eco: `平日 ${yen(ECO_WEEKDAY)}，週六、週日與國定假日 ${yen(ECO_WEEKEND)}`, oneDay: yen(AMAZING_1_DAY), twoDay: yen(AMAZING_2_DAY) },
  { label: "兒童", eco: yen(ECO_CHILD), oneDay: "不提供兒童票，兒童與成人同價", twoDay: "不提供兒童票，兒童與成人同價" },
  {
    label: "交通",
    eco: "夢洲站以外的大阪地鐵，以及大阪市巴士（部分路線除外）",
    oneDay: "大阪地鐵、New Tram、大阪市巴士（部分路線除外），以及阪急、阪神、京阪、近鐵、南海主要位於大阪市內的路段",
    twoDay: "與 1 日券相同，連續 2 天",
  },
  { label: "景點入場", eco: "不含入場，約 20 處享折扣", oneDay: "約 40 處景點，每處皆可免費入場一次", twoDay: "約 40 處景點，兩天內每處皆可免費入場一次" },
  { label: "有效期間", eco: "首次通過驗票閘門時所印日期的當天", oneDay: "凌晨 3：00 至隔天凌晨 2：59", twoDay: "連續兩天，每天凌晨 3：00 至隔天凌晨 2：59" },
  {
    label: "購票管道",
    eco: "大阪地鐵各車站",
    oneDay: "僅限 SURUTTO QRtto 線上購買（官方 FAQ，2026 年 12 月 6 日）；需要智慧型手機",
    twoDay: "僅限 SURUTTO QRtto 線上購買（官方 FAQ，2026 年 12 月 6 日）；需要智慧型手機",
  },
];

const vsRows = [
  { scenario: "週末或國定假日的一天", pick: "Enjoy Eco Card", note: `${yen(ECO_WEEKEND)}，若每趟車資為 ¥240，搭乘 3 次就划算，任何人都能在車站售票機購買。` },
  { scenario: "平日的一天", pick: "Enjoy Eco Card", note: `${yen(ECO_WEEKDAY)}，若每趟車資為 ¥240，搭乘 4 次就划算，並享有與數位一日乘車券相同的折扣。` },
  { scenario: "親子旅遊", pick: "Enjoy Eco Card", note: `兒童票不分平日週末都是 ${yen(ECO_CHILD)}。大阪周遊卡沒有兒童票。` },
  { scenario: "下午抵達，隔天再玩一整天", pick: "Yoh-okoshi 30h Pass", note: "從第一次進站起算 30 小時，可涵蓋第一天下午開始的行程與隔天一整天；限使用當天的一日券則無法涵蓋。" },
  { scenario: "以收費景點為主的一天", pick: "大阪周遊卡", note: `${yen(AMAZING_1_DAY)}，約 40 處景點免費入場。比平日 Enjoy Eco Card 貴 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}，請先算好門票合計。` },
  { scenario: "一天只搭 2–3 次", pick: "ICOCA / Suica", note: "這樣的搭乘次數，按次付費比任何一日券都便宜。" },
];

/** Table 1 (R02, 13 Dec 2026): every Osaka Metro pass a visitor is offered, one row each, the verdict row first. */
const passTableCols = ["票券", "成人票價", "誰可以買", "適用路線（大阪市巴士？）", "購票管道（數位版？）", "適合誰"];
const passTableRows: { pass: string; cells: string[] }[] = [
  {
    pass: "結論：Enjoy Eco Card（大阪地鐵一日券）",
    cells: [
      `平日 ${yen(ECO_WEEKDAY)}，週六、週日與國定假日 ${yen(ECO_WEEKEND)}（兒童 ${yen(ECO_CHILD)}）`,
      "任何人皆可購買；不需要護照",
      "夢洲站以外的大阪地鐵全線；大阪市巴士可搭（部分路線除外）",
      "各車站售票機；同一種車票的 QR Code 版在 SURUTTO QRtto／e METRO 販售（有數位版）",
      `大多數旅客：若每趟車資為 ${yen(FARE_2KU)}，平日搭到第 ${ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 次、週末搭到第 ${ridesToBeat(ECO_WEEKEND, FARE_2KU)} 次就划算`,
    ],
  },
  {
    pass: "海外旅客用「Osaka Metro Pass」1 日／2 日券",
    cells: [
      "目前沒有官方票價。Osaka Metro 官方對海外旅客專用 OSAKA 1-Day / 2-Day Pass 所列的販售期間已於 2020 年 3 月 31 日結束",
      "海外旅客（須持護照）",
      "依舊的官方資料為大阪地鐵與大阪市巴士；現在兌換的是哪一種車票，請在電子憑證上確認",
      "Klook 等第三方平台的電子憑證，在大阪兌換或以 QR Code 使用",
      "想在出發前以自己的貨幣付款的人；購買前請先和車站票價比較",
    ],
  },
  {
    pass: "Yoh-okoshi 30h Pass（官方的 2 日選擇）",
    cells: [
      "¥1,200（兒童 ¥600）",
      "任何人皆可購買",
      "大阪地鐵全線（含夢洲站）；大阪市巴士不可搭",
      "僅限 SURUTTO QRtto／e METRO（僅數位版）",
      "下午抵達、隔天再搭一整天地鐵",
    ],
  },
  {
    pass: "大阪周遊卡（Osaka Amazing Pass）1 日",
    cells: [
      `${yen(AMAZING_1_DAY)}（沒有兒童票）`,
      "任何人皆可購買",
      "大阪地鐵、大阪市巴士可搭、New Tram，以及阪急、阪神、京阪、近鐵、南海主要位於大阪市內的路段",
      "僅限 SURUTTO QRtto 線上購買（僅數位版）",
      `收費景點門票超過比平日卡多出的 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} 的一天；含約 40 處景點`,
    ],
  },
  {
    pass: "大阪周遊卡（Osaka Amazing Pass）2 日",
    cells: [
      `${yen(AMAZING_2_DAY)}（沒有兒童票）`,
      "任何人皆可購買",
      "與 1 日券相同，連續 2 天",
      "僅限 SURUTTO QRtto 線上購買（僅數位版）",
      `兩天觀光的門票合計超過兩張平日卡 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} 以上`,
    ],
  },
  {
    pass: "KYOTO-OSAKA SIGHTSEEING PASS 1day（京都・大阪觀光一日券，Osaka Metro 版，京阪）",
    cells: [
      `${yen(KEIHAN_PASS)}`,
      "京阪販售的訪日旅客用票券",
      "京阪本線（不含大津線）、宇治線、交野線與石清水八幡宮參道纜車，加上大阪地鐵全線，大阪市巴士可搭",
      "線上購買的數位 QR Code 車票，販售期間 2026 年 4 月 1 日至 2027 年 3 月 31 日（有數位版）",
      "搭京阪去京都（祇園四條、伏見稻荷），在大阪搭地鐵的一天",
    ],
  },
];

/** Table 2 (R02): break-even by number of rides, at the 1-, 2- and 3-ku adult fares. */
const rideCounts = [2, 3, 4, 5, 6];
const breakEvenFares = [190, 240, 290];
const rideCell = (rides: number, fare: number) => {
  const total = rides * fare;
  const wd = total > ECO_WEEKDAY;
  const we = total > ECO_WEEKEND;
  return `${yen(total)}：${wd ? `平日也是一日券划算（+${yen(total - ECO_WEEKDAY)}）` : we ? "只有週末一日券划算" : "按次付費較便宜"}`;
};

const routeRows = [
  {
    route: "難波 → 大阪城 → 梅田 → 天王寺 → 難波",
    legs: "難波–谷町四丁目 ¥240、谷町四丁目–東梅田 ¥240、梅田–天王寺 ¥290、天王寺–難波 ¥240",
    total: 1010,
  },
  {
    route: "難波 → 大阪城 → 梅田 → 難波",
    legs: "難波–谷町四丁目 ¥240、谷町四丁目–東梅田 ¥240、梅田–難波 ¥240",
    total: 720,
  },
  { route: "難波 → 大阪港（海遊館）→ 難波", legs: "難波–大阪港 單程各 ¥290", total: 580 },
];

const passVerdict = (total: number, pass: number) =>
  total > pass ? `一日券省 ${yen(total - pass)}` : total === pass ? "沒有差別" : `按區間單獨購票便宜 ${yen(pass - total)}`;

const passPoints = [
  {
    title: "26 小時券與 48 小時券已停售",
    desc: `大多數仍寫著 ¥1,000 一日券或 ¥1,800 二日券「大阪地鐵周遊卡」的網頁，介紹的是 Osaka Metro 26 小時券與 48 小時券。Osaka Metro 已於 2026 年 9 月 30 日停售這兩種車票。如果看到 2026 年的旅遊資訊還寫著這些價格，就是過時的資料。${EARLIER_CHECK}查核。`,
  },
  {
    title: "取而代之的是 ¥1,200 的 Yoh-okoshi 30h Pass",
    desc: `Osaka Metro 自 2026 年 10 月 1 日起販售 Yoh-okoshi 30h Pass，成人 ¥1,200、兒童 ¥600，販售至 2027 年 9 月 30 日。有效時間是從第一次進站起算 30 小時，而不是到末班車為止，因此即使下午才抵達，隔天仍可使用一整天。${CHECKED}查核。`,
  },
  {
    title: "可到夢洲，但不能搭巴士",
    desc: `30h Pass 適用含延伸的中央線夢洲站在內的大阪地鐵全線。但大阪市巴士、今里 Liner 與隨需巴士全部不適用；一日券則包含巴士。${CHECKED}查核。`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年大阪地鐵一日券多少錢？",
    a: "大阪地鐵一日券 Enjoy Eco Card，成人平日 ¥820，週六、週日與國定假日 ¥620，兒童不分日期 ¥310。成人票價已包含 ¥20 的車站無障礙設施費，e METRO App 的 QR Code 版價格相同。車站沒有販售 2 日券：Osaka Metro 已於 2026 年 9 月 30 日停售 26 小時券（¥1,000）與 48 小時券（¥1,800），較長天數最接近的選擇是 ¥1,200 的 Yoh-okoshi 30h Pass；海外旅客用的 1 日／2 日券目前沒有官方票價（最後一次官方刊登已於 2020 年 3 月 31 日結束）。票價於 2026 年 12 月 13 日在 subway.osakametro.co.jp 查核。",
  },
  {
    q: "大阪地鐵一日券可以搭 JR 或市營巴士嗎？",
    a: "市營巴士可以，JR 不行。Enjoy Eco Card 使用當天可無限次搭乘大阪地鐵全線（夢洲站除外），以及大阪市巴士（往 IKEA 鶴濱等巴士規章所列路線除外）。不適用 JR（大阪環狀線、前往日本環球影城的列車），也不適用與地鐵直通運行的阪急、北大阪急行、近鐵列車在大阪地鐵區間以外的部分。¥1,200 的 30h Pass 不能搭任何巴士。要連 JR 大阪環狀線一起搭，Osaka Metro 另售 ¥1,000 的 ONE KANSAI 大阪 Smart Access Pass（僅限成人，不含巴士）。2026 年 12 月 13 日在 subway.osakametro.co.jp 查核。",
  },
  {
    q: "大阪地鐵一日券划算嗎？",
    a: "划算，若每趟車資為 ¥240，平日搭乘 4 次、週末搭乘 3 次就比較便宜。若都是最便宜的 ¥190 區間，平日要搭 5 次、週末要搭 4 次。以一天走訪難波、大阪城、梅田及天王寺的行程為例，按區間單獨購票是 ¥1,010，使用一日券，平日可省 ¥190、週末可省 ¥390；海遊館來回車資 ¥580，比平日及週末的一日券都便宜。車資於 2026 年 11 月 20 日透過 Osaka Metro 的路線與票價查詢確認。",
  },
  {
    q: "大阪地鐵一日券和大阪周遊卡，哪一個比較便宜？",
    a: "只搭車的話，大阪地鐵一日券比較便宜：Enjoy Eco Card 平日 ¥820，大阪周遊卡 1 日 ¥3,500，貴 ¥2,680。大阪周遊卡（1 日 ¥3,500、2 日 ¥5,000，沒有兒童票）只有在要去的收費景點門票合計超過這個價差時才比較便宜；周遊卡含約 40 處景點，也可搭阪急、阪神、京阪、近鐵、南海主要位於大阪市內的路段。票價於 2026 年 12 月 13 日在 Osaka Metro 數位車票頁面查核。",
  },
  {
    q: "大阪地鐵一日券可以在哪裡買？",
    a: "在大阪地鐵任一車站的售票機當天購買即可，不需要護照，也不用另外兌換；定期券售票處與車站商店也有販售。QR Code 版與 Yoh-okoshi 30h Pass 在 e METRO App 與 SURUTTO QRtto 販售，須在購買後 30 天內開始使用。Klook 的電子憑證要持護照到大阪地鐵售票處，或關西機場的關西旅遊資訊中心兌換。車站及 App 的購票資訊於 2026 年 11 月 20 日確認，憑證兌換資訊於 2026 年 10 月 20 日確認。",
  },
];

const chooserPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassChooserPrep[0], LOCALE, {
    label: "大阪地鐵 1 日 / 2 日乘車券",
    ctaLabel: "查看大阪地鐵乘車券 →",
    why: "地鐵一日券的電子憑證版，可於出發前以當地貨幣付款，到大阪後持護照兌換。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[1], LOCALE, {
    label: "大阪周遊卡（1 日 / 2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "適合以收費景點為主的一天：憑同一個 QR Code 即可搭乘地鐵、市內私鐵，並進入約 40 處景點。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[2], LOCALE, {
    label: "大阪城、梅田藍天大廈與道頓堀遊船一日遊",
    ctaLabel: "查看大阪一日遊 →",
    why: "行程涵蓋下方一日範例中的大阪城、梅田與道頓堀，由導遊安排路線。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[3], LOCALE, {
    label: "JR 關西機場特急 HARUKA 車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "任何大阪地鐵票券皆不適用於前往關西機場的列車；HARUKA 直達天王寺、大阪與新大阪。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[4], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "Osaka Metro 的路線與票價查詢在瀏覽器上使用，外出時若要確認一日券是否划算，需要行動數據。",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassTripPrep[0], LOCALE, {
    label: "道頓堀日間美食導覽",
    ctaLabel: "查看美食導覽 →",
    why: "行程時間為 11：00–14：00，可安排在一日券行程的中段，下午還能繼續搭車。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[1], LOCALE, {
    label: "難波周邊飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "御堂筋線南側的交通樞紐，大部分以地鐵為主的行程，都能從飯店搭一趟車出發、一趟車返回。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[2], LOCALE, {
    label: "梅田、大阪站周邊飯店",
    ctaLabel: "在 Klook 查看大阪站飯店 →",
    why: "御堂筋線北側的交通樞紐，到難波為第 2 區車資；要轉搭新幹線的話，是較合適的住宿區域。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[3], LOCALE, {
    label: "JR 關西機場特急 HARUKA 車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "任何大阪地鐵票券皆不適用於前往關西機場的列車；HARUKA 直達天王寺、大阪與新大阪。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[4], LOCALE, {
    label: "南海特急 Rapi:t 車票",
    ctaLabel: "查看 Rapi:t 車票 →",
    why: "前往難波的另一種選擇：依南海電鐵的資訊，從關西機場出發最快 34 分鐘直達，不用轉車。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[5], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "即時查詢路線與車資需要行動數據，Osaka Metro 的票價查詢也是在瀏覽器上使用。",
  }),
];

/** Same three cards as the English page's osakaMetroPassSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...chooserPrep[2], kind: "一日遊" },
  { ...sameDayPrep[0], kind: "美食導覽" },
  { ...sameDayPrep[1], kind: "飯店" },
];

/** Same two cards as the English page's osakaMetroPassArrivalCards (R02, 13 Dec 2026): HARUKA and the Klook eSIM. */
const arrivalCards: KlookSameDayCard[] = [
  { ...chooserPrep[3], kind: "機場列車" },
  { ...chooserPrep[4], kind: "eSIM" },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "大阪地鐵一日券" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Table({ head, rows, caption, boldFirstRow = false }: { head: string[]; rows: ReactNode[][]; caption?: ReactNode; boldFirstRow?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption ? (
            <caption style={{ captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", color: "var(--text-muted)", textAlign: "left" }}>
              {caption}
            </caption>
          ) : null}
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
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? undefined : { fontSize: "0.85rem", fontWeight: boldFirstRow && r === 0 ? 700 : undefined }}
                  >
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

function MetroCta({ className = styles.pickCta, marginTop = "0.5rem" }: { className?: string; marginTop?: string }) {
  return (
    <KlookLink href={METRO_URL} className={className} target="_blank" rel={KLOOK_REL} style={{ marginTop, display: "inline-block" }}>
      在 Klook 查看大阪地鐵乘車券價格 →
    </KlookLink>
  );
}

export default function ZhTwOsakaMetroPassPage({ updated }: { updated: PageUpdated }) {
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
            一般所說的大阪地鐵一日券，就是 Enjoy Eco Card。票價、適用範圍、搭幾次才划算，以及什麼時候改買大阪周遊卡、30
            小時券或用 ICOCA 比較好。
          </p>
          <div className={styles.heroBadges}>
            {[`票價查核：${PRICE_CHECKED}`, "官方資料", "是否划算的計算"].map((t) => (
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
          大阪地鐵一日券就是 Enjoy Eco Card：
          <strong>成人平日 {yen(ECO_WEEKDAY)}，週六、週日與國定假日 {yen(ECO_WEEKEND)}</strong>
          （兒童 {yen(ECO_CHILD)}），使用當天可無限次搭乘大阪地鐵（夢洲站除外）及大阪市巴士（Osaka Metro，{ECO_CHECKED}查核）。海外旅客用的大阪地鐵 1 日／2 日「Osaka Metro Pass」目前沒有官方票價，因為 Osaka Metro 官方對這種票的刊登已於 2020 年 3 月 31 日結束；官方的 2 日選擇是 ¥1,200 的 Yoh-okoshi 30h Pass，而含約 40 處景點的
          <Link href="/zh-tw/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
            大阪周遊卡
          </Link>
          是 1 日 {yen(AMAZING_1_DAY)}、2 日 {yen(AMAZING_2_DAY)}。{yen(ECO_WEEKDAY)} 的一日券在平日搭到第 {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 趟 {yen(FARE_2KU)} 的車就划算（若都是最低車資 ¥190 則是第 {ridesToBeat(ECO_WEEKDAY, 190)} 趟），週末則是第 {ridesToBeat(ECO_WEEKEND, FARE_2KU)} 趟，因此一天走訪難波、大阪城、梅田及天王寺的行程（按區間購票 {yen(routeRows[0].total)}）平日可省 {yen(routeRows[0].total - ECO_WEEKDAY)}。
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.25rem 0 1.5rem" }}>
          <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
            在 Klook 查看大阪地鐵乘車券價格 →
          </KlookLink>
          <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            在 Klook 查看大阪周遊卡 →
          </KlookLink>
        </div>

        <BookingEsimCard lead="Osaka Metro 的路線與票價查詢須透過瀏覽器使用，請在抵達前準備好行動數據。" />

        <KlookSameDayCards heading="使用地鐵一日券當天可一起預訂的行程" cards={sameDayCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日券票價</p>
                <p className={styles.verdictStatValue}>¥820／週末 ¥620</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兩天的選擇</p>
                <p className={styles.verdictStatValue}>30h Pass ¥1,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兒童票價</p>
                <p className={styles.verdictStatValue}>¥310（一日券）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>結論：</strong><strong>大阪地鐵一日券就是 Enjoy Eco Card</strong>。同一種車票、同樣平日
              ¥820／週末 ¥620，可以在車站售票機買實體卡，也可以在手機上買 QR Code 版，兒童 ¥310。現在已經沒有 2 日券：Osaka
              Metro 於 2026 年 9 月 30 日停售 26 小時券與 48 小時券，改推<strong>¥1,200 的 Yoh-okoshi 30h Pass</strong>
              （兒童 ¥600），從第一次進站起算 30 小時，可到夢洲，但不能搭巴士。只玩一天就買 ¥620–820 的一日券；行程橫跨兩天時，改買
              ¥1,200 的 30 小時券。只搭兩、三次的話，使用按次付費的 <strong>ICOCA</strong>。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              會搭幾次車取決於住宿地點：
              <Link href="/guides/attractions/where-to-stay-in-osaka">大阪住宿區域指南（英文）</Link>
              比較了難波、心齋橋與梅田，三處都在御堂筋線上；從東京搭{" "}
              <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen">東京到大阪新幹線</Link>
              抵達新大阪後，御堂筋線也是第一段要搭的地鐵。
            </p>
            <MetroCta className={styles.verdictBtn} marginTop="1rem" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              Enjoy Eco Card、30h Pass 與大阪周遊卡的票價於{PRICE_CHECKED}在 subway.osakametro.co.jp 與 osaka-amazing-pass.com
              查核，其他條件於{CHECKED}查核。本頁介紹如何選擇乘車券；地鐵路線、主要車站及 IC 卡的使用方式，請見
              <Link href="/zh-tw/guides/transport/osaka-transportation" style={{ fontWeight: 600 }}>
                大阪交通指南
              </Link>
              。
            </p>
          </div>
        </div>

        {/* Which pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>大阪地鐵乘車券該買哪一種？</h2>
          <p className={styles.bodyText}>
            對大多數旅客而言，{yen(ECO_WEEKDAY)}／{yen(ECO_WEEKEND)} 的 Enjoy Eco Card 是最合適的選擇：這是價格最低、可不限次數搭乘大阪地鐵的票券，若每趟車資為 {yen(FARE_2KU)}，平日搭乘{" "}
            {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 次就划算。安排多個景點的日子選大阪周遊卡，下午抵達選 30h Pass，當天也要去京都就選 {yen(KEIHAN_PASS)} 的京阪票券，搭車少或要搭 JR 的日子用 ICOCA。
          </p>
          <Table head={passTableCols} rows={passTableRows.map((row) => [row.pass, ...row.cells])} boldFirstRow />
          <SourceNote>
            最後查核：{TABLE_CHECKED_ISO}。資料來源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>、
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 數位乘車券（30h Pass、大阪周遊卡）</a>、
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 優惠乘車券（海外旅客用票券）</a>、
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>大阪周遊卡官方網站</a>與
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京阪 KYOTO-OSAKA SIGHTSEEING PASS（Osaka Metro 版）</a>。
          </SourceNote>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.5rem 0 0" }}>
            <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地鐵乘車券價格 →
            </KlookLink>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪周遊卡 →
            </KlookLink>
          </div>
        </section>

        {/* R02 (13 Dec 2026): the arrival-day bookings under table 1 — HARUKA and the Klook eSIM. */}
        <KlookSameDayCards heading="當天抵達嗎？先訂好機場列車與行動數據" cards={arrivalCards} />

        {/* Table 2: break-even by number of rides */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券要搭幾次才划算？</h2>
          <p className={styles.bodyText}>
            平日 4 次、週末 3 次：搭 4 趟 {yen(FARE_2KU)} 的車是 {yen(FARE_2KU * 4)}，超過 {yen(ECO_WEEKDAY)} 的一日券；搭 3 趟是 {yen(FARE_2KU * 3)}，超過週末票價 {yen(ECO_WEEKEND)}。Osaka Metro 的車資從 ¥190 起跳（1 區，3 公里以內），梅田–難波等市中心的大多數區間是 ¥240。
          </p>
          <Table
            head={["一天搭乘次數", ...breakEvenFares.map((f) => `每趟 ${yen(f)}`)]}
            rows={[
              ["划算的搭乘次數", ...breakEvenFares.map((f) => `平日第 ${ridesToBeat(ECO_WEEKDAY, f)} 次，週末第 ${ridesToBeat(ECO_WEEKEND, f)} 次`)],
              ...rideCounts.map((n) => [`${n} 次`, ...breakEvenFares.map((f) => rideCell(n, f))]),
            ]}
            boldFirstRow
          />
          <SourceNote>
            最後查核：{TABLE_CHECKED_ISO}（票券價格）；區間車資 {PRICE_CHECKED_ISO}。資料來源：
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 票價表</a>與
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Enjoy Eco Card</a>。成人車資已含無障礙設施費；搭乘次數是依這些車資計算的結果。
          </SourceNote>
        </section>

        {/* Sample days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日範例</span>
          <h2 className={styles.sectionTitle}>一般的大阪地鐵行程，一日券划算嗎？</h2>
          <p className={styles.bodyText}>
            一天走訪難波、大阪城、梅田及天王寺的行程，按區間單獨購票是 {yen(routeRows[0].total)}，一日券平日省{" "}
            {yen(routeRows[0].total - ECO_WEEKDAY)}、週末省 {yen(routeRows[0].total - ECO_WEEKEND)}。少去一站，或只往返一個景點，按區間單獨購票可能更便宜。
          </p>
          <Table
            head={["行程", "搭乘區間（成人單程車資）", "單程車資合計", `與平日一日券 ${yen(ECO_WEEKDAY)} 比較`, `與週末一日券 ${yen(ECO_WEEKEND)} 比較`]}
            rows={routeRows.map((row) => [row.route, row.legs, yen(row.total), passVerdict(row.total, ECO_WEEKDAY), passVerdict(row.total, ECO_WEEKEND)])}
          />
          <SourceNote>
            截至 {PRICE_CHECKED_ISO}。車資來自
            <a href={OFFICIAL_ROUTE_SEARCH_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 路線與票價查詢
            </a>
            與
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              票價表
            </a>
            ；前往大阪城可在谷町四丁目站下車。Enjoy Eco Card 不含景點門票。大阪城的遊覽費用請見
            <Link href="/zh-tw/guides/attractions/osaka-castle-tickets" style={{ fontWeight: 600 }}>
              大阪城天守閣門票指南
            </Link>
            ，海遊館請見
            <Link href="/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={{ fontWeight: 600 }}>
              大阪海遊館門票指南
            </Link>
            。
          </SourceNote>
        </section>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券多少錢？</h2>
          <p className={styles.bodyText}>
            大阪地鐵一日券 Enjoy Eco Card 成人平日 ¥820，週六、週日與國定假日 ¥620，兒童 ¥310。QR Code 版票價相同。若行程橫跨兩天，最便宜的選擇是
            ¥1,200 的 Yoh-okoshi 30h Pass。「大阪地鐵周遊卡」是旅客的俗稱而不是商品名稱，以下是實際販售中的車票。成人票價已包含 ¥20 的車站無障礙設施費，以舊票價 ¥800 或 ¥600 購買的車票仍可使用。
          </p>
          <Table
            caption={<>Osaka Metro 官方票價（Enjoy Eco Card、數位一日乘車券、30h Pass），{ECO_CHECKED}查核。</>}
            head={["車票", "成人平日", "成人週六、週日與國定假日", "兒童", "有效期間"]}
            rows={priceRows.map((row) => [
              <>
                {row.pass}
                <span style={{ display: "block", fontWeight: 400, fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.sub}</span>
              </>,
              row.weekday,
              row.weekend,
              row.child,
              row.valid,
            ])}
          />
          <SourceNote>
            截至 {ECO_CHECKED_ISO}。資料來源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro Enjoy Eco Card 頁面
            </a>
            與
            <a href={OFFICIAL_DIGITAL_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              數位乘車券頁面（30h Pass，日文）
            </a>
            。週末票價依實際使用日期認定，與列車時刻表無關。
          </SourceNote>
          <MetroCta />
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券在每個車資區間都划算嗎？</h2>
          <p className={styles.bodyText}>
            划算，若每趟車資為 ¥240，只要平日搭乘 4 次（¥960，一日券 ¥820），或週末搭乘 3 次（¥720，一日券 ¥620）。車資依距離計算，下表列出搭到第幾次時一日券比每次購票便宜。
          </p>
          <Table
            caption={<>含無障礙費用的官方一般車資，{PRICE_CHECKED}查核。搭乘次數為本站計算。</>}
            head={["區數", "距離", "成人車資", `第幾次起比 ${yen(ECO_WEEKDAY)} 划算`, `第幾次起比 ${yen(ECO_WEEKEND)} 划算`, "兒童車資", `第幾次起比 ${yen(ECO_CHILD)} 划算`]}
            rows={fareRows.map((row) => [
              row.zone,
              row.distance,
              yen(row.adult),
              `第 ${ridesToBeat(ECO_WEEKDAY, row.adult)} 次`,
              `第 ${ridesToBeat(ECO_WEEKEND, row.adult)} 次`,
              yen(row.child),
              `第 ${ridesToBeat(ECO_CHILD, row.child)} 次`,
            ])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            御堂筋線梅田到難波是 2 區 ¥240，所以在兩地之間往返，再加上兩趟附近的移動，就超過卡的價格。其他車站之間的區數，請查
            <a href={OFFICIAL_ZONES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 區數表
            </a>
            （PDF，日文）。只搭兩、三次的話，改用 ICOCA 按次付費；在哪裡買與押金怎麼算，見
            <Link href="/zh-tw/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>
              日本 IC 卡指南
            </Link>
            。
          </p>
        </section>

        {/* Tourists */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>旅客專用票券</span>
          <h2 className={styles.sectionTitle}>大阪地鐵有觀光客專用的乘車券嗎？</h2>
          <p className={styles.bodyText}>
            不需要特地找觀光客專用的一日券：Enjoy Eco Card 對所有人同價販售，也不需要護照。它的數位版 Osaka Metro・大阪市巴士一日乘車券價格相同，以
            QR Code 形式儲存在手機中。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            旅客專用的票券包括須持護照兌換的 Klook 電子憑證，以及除交通外還包含約 40 處景點免費入場的大阪周遊卡。兩者在下方都有說明。
          </p>
        </section>

        {/* Discounts */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>折扣</span>
          <h2 className={styles.sectionTitle}>持一日券可享哪些景點的門票折扣？</h2>
          <p className={styles.bodyText}>
            在有效當天出示車票，大阪市內約 20 處觀光景點的門票享折扣。以下是其中較知名的幾處；哪些付費景點值得造訪，請見
            <Link href="/guides/attractions/things-to-do-osaka" style={{ fontWeight: 600 }}>
              大阪必去景點指南（英文）
            </Link>
            。
          </p>
          <Table
            caption={<>依 Osaka Metro 折扣設施一覽，{CHECKED}查核。折扣內容如有變更，恕不另行通知。</>}
            head={["景點", "折扣"]}
            rows={discountRows.map((row) => [row.place, row.deal])}
          />
          <SourceNote>
            完整列表：
            <a href={OFFICIAL_DISCOUNTS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 折扣設施
            </a>
            （日文）。
          </SourceNote>
        </section>

        {/* Amazing Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券和大阪周遊卡，哪一個比較便宜？</h2>
          <p className={styles.bodyText}>
            只搭車的話，大阪地鐵一日券比較便宜：Enjoy Eco Card 平日 {yen(ECO_WEEKDAY)}，大阪周遊卡 1 日 {yen(AMAZING_1_DAY)}，相差 {yen(AMAZING_1_DAY - ECO_WEEKDAY)}。只有當天會用到的收費景點門票合計超過這個差額時，大阪周遊卡才比較便宜。大阪周遊卡目前 1 日{" "}
            {yen(AMAZING_1_DAY)}、2 日 {yen(AMAZING_2_DAY)}，販售至 2027 年 3 月 31 日。寫著 ¥2,500 與 ¥3,300
            的舊網頁已經過時。依時間排的 1 日與 2 日行程、2026 年完整景點列表與各行程的計算，請見
            <Link href="/zh-tw/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              大阪周遊卡指南
            </Link>
            ；下表只比較各票券的適用範圍。
          </p>
          <Table
            caption={<>依 subway.osakametro.co.jp 與 osaka-amazing-pass.com。票價於{PRICE_CHECKED}查核，適用範圍與購票管道於{CHECKED}查核。</>}
            head={["", "Enjoy Eco Card", "大阪周遊卡 1 日", "大阪周遊卡 2 日"]}
            rows={comparisonRows.map((row) => [row.label, row.eco, row.oneDay, row.twoDay])}
          />
          <SourceNote>
            截至 {PRICE_CHECKED_ISO}。資料來源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>與
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>大阪周遊卡官方網站</a>。
          </SourceNote>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            計算方式：大阪周遊卡 1 日比平日 Enjoy Eco Card 貴 {yen(AMAZING_1_DAY - ECO_WEEKDAY)}，比週末 Enjoy Eco Card 貴{" "}
            {yen(AMAZING_1_DAY - ECO_WEEKEND)}；2 日比兩張平日卡貴 {yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}。若原本預計支付的景點門票總額超過此金額，就選大阪周遊卡；若未超過，則選
            Enjoy Eco Card。請先確認條件：依大阪周遊卡官方列表，<Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>梅田藍天大廈空中庭園門票</Link>（成人 ¥2,000）僅限 15：00 前免費入場，15：00 後可享 9 折。包含哪些景點，詳見
            <Link href="/zh-tw/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              大阪周遊卡指南
            </Link>
            。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪周遊卡 →
            </KlookLink>
            <KlookLink href={METRO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地鐵乘車券價格 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="一起預訂"
          heading="同一天還要預訂什麼"
          intro="有了乘車券，市內交通就沒問題。當天其他需要的是：午餐、御堂筋線沿線的住宿、乘車券不包含的機場列車，以及手機的行動數據。"
          items={sameDayPrep}
        />
        <p className={styles.bodyText}>
          從關西機場前往市區的列車，皆不適用大阪地鐵票券。依住宿地點附近的車站選擇兩種機場列車，請見
          <Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit">HARUKA 與南海 Rapi:t 比較</Link>。
        </p>

        {/* 2-day */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>兩天的選擇</span>
          <h2 className={styles.sectionTitle}>有大阪地鐵 2 日券嗎？</h2>
          <p className={styles.bodyText}>
            車站買不到 Osaka Metro 的 2 日券：Osaka Metro 於 2026 年 9 月 30 日停售 2 日券（48 小時券），最接近的替代是 ¥1,200 的 Yoh-okoshi 30h Pass（兒童 ¥600）。若要在兩天內全天使用，兩張 Enjoy Eco Card 平日 ¥1,640、週末 ¥1,240，而含景點入場的大阪周遊卡 2 日是 {yen(AMAZING_2_DAY)}。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            賣給海外旅客的「Osaka Metro Pass」2 日券是第三方平台的電子憑證。Osaka Metro 官方的海外旅客專用 OSAKA 1-Day Pass 與 OSAKA 2-Day Pass 頁面，所列販售期間是 2019 年 4 月 1 日至 2020 年 3 月 31 日，之後沒有新的期間，因此目前沒有官方票價可以比較；請在商品頁面確認電子憑證兌換的是哪一種 Osaka Metro 車票，再和 ¥1,200（30 小時）或 ¥1,640（兩張平日卡）比較。最後查核：{TABLE_CHECKED_ISO}，
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 優惠乘車券
            </a>
            。
          </p>
          <div className={styles.stepsList}>
            {passPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <MetroCta marginTop="1.5rem" />
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>有效期間</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券可以用多久？</h2>
          <p className={styles.bodyText}>
            限使用當天有效，並非自首次使用起算 24 小時：Enjoy Eco Card 在第一次通過驗票閘門時印上的日期內，從首班車到末班車有效。大阪觀光局對一日券的定義是
            <strong>從使用當天的首班車到末班車</strong>有效，而不是從第一次進站起算 24 小時。以兩天形式販售的票券，從第一天的首班車到隔天的末班車有效，兩天必須連續。
            {EARLIER_CHECK}查核。
          </p>
          <p className={styles.bodyText}>
            實體 Enjoy Eco Card 首次插入驗票閘門時，票券上會印上使用日期，只在該日期有效；啟用前沒有使用期限。搭巴士時，請在下車時將票卡插入讀卡機。數位一日乘車券的運作方式相同，但須在購買後
            30 天內開始使用。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            例外是 <strong>Yoh-okoshi 30h Pass</strong>，這也是它值得留意的原因。30 小時從第一次進站起算，第一天 16：00
            開始，可用到第二天 22：00。如果中午抵達後想立刻開始觀光，或行程中有前後都要搭大阪地鐵的
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ fontWeight: 600 }}>
              大阪出發京都奈良一日遊（英文）
            </Link>
            ，比平日一日券多付 ¥380，就能享有自首次進站起算的 30 小時，十分值得。
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券可以搭哪些交通工具？</h2>
          <p className={styles.bodyText}>
            大阪地鐵一日券使用當天可無限次搭乘大阪地鐵全線（夢洲站除外），以及往 IKEA 鶴濱等少數路線以外的大阪市巴士。JR
            與私鐵不適用。{ECO_CHECKED}在
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro Enjoy Eco Card 頁面
            </a>
            查核；路線圖請見可下載 PDF 的
            <a href={OFFICIAL_MAP_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 官方路線圖
            </a>
            。
          </p>
          <p className={styles.bodyText}>
            大阪觀光局列出的不適用巴士是<strong>往 IKEA 鶴濱與日本環球影城的巴士、機場巴士與隨需巴士</strong>；Osaka Metro
            的說法則是往 IKEA 鶴濱等大阪市巴士規章所列路線。{EARLIER_CHECK}查核。
          </p>
          <p className={styles.bodyText}>
            從阪急、北大阪急行、近鐵直通進入地鐵的列車，在大阪地鐵區間以外不適用：請購買到銜接車站的車票，超出適用範圍的車資，請在出站車站補票。
            {CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            最容易產生額外交通費的是前往日本環球影城，因為前往園區要搭 JR 到環球影城站（Universal City），完全不經過大阪地鐵。任何大阪地鐵票都不包含這一段，請用
            ICOCA 付款，並另外預留交通費；樂園當天的門票與加購花費見
            <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={{ fontWeight: 600 }}>
              環球影城快速通關種類、價錢與購買方式
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            另一個例外是<strong>夢洲站</strong>。Osaka Metro 將它排除在 Enjoy Eco Card 與數位一日乘車券之外，因為若納入夢洲站，就必須配合中央線
            宇宙廣場（Cosmosquare）至夢洲區間的 ¥90 加收車資重新訂價。持一日券須另付這一段，成人 2 區含加收車資 ¥330。Yoh-okoshi 30h Pass
            包含夢洲，但大阪市巴士、今里 Liner 與隨需巴士全部不適用。{EARLIER_CHECK}查核。
          </p>
        </section>

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 路線</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券可以搭 JR 或市營巴士嗎？</h2>
          <p className={styles.bodyText}>
            市營巴士可以，JR 不行：{yen(ECO_WEEKDAY)} 的 Enjoy Eco Card 可搭大阪市巴士（往 IKEA 鶴濱等指定路線除外），但不能搭任何 JR 路線；¥1,200 的 30h Pass 兩者都不能搭。Enjoy Eco Card 與 30h Pass 是大阪地鐵的車票，大阪周遊卡的適用路線也不含 JR；周遊卡的適用路線是大阪地鐵、大阪市巴士、New Tram，以及阪急、阪神、京阪、近鐵、南海主要位於大阪市內的路段。{PRICE_CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            因此大阪環狀線、前往環球影城站（Universal City）的 JR，以及前往京都、奈良、神戶的 JR，都要用 ICOCA 或另外購票。如果一天大部分都搭
            JR，JR 西日本的周遊券可能更適合，請見
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR 關西地區鐵路周遊券指南
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            能同時搭地鐵與 JR 的一日券是 <strong>ONE KANSAI 大阪 Smart Access Pass（¥1,000）</strong>：僅限成人，在 KANSAI MaaS App
            販售至 2027 年 3 月 31 日，可搭大阪地鐵全線（含夢洲站）及 JR 大阪環狀線、櫻島線（往環球影城站）、新大阪站與 JR
            難波站，但不含巴士。
          </p>
          <p className={styles.bodyText}>
            當天要去京都的話，京阪販售<strong>KYOTO-OSAKA SIGHTSEEING PASS 1day（京都・大阪觀光一日券，Osaka Metro 版）{yen(KEIHAN_PASS)}</strong>：可搭往京都的京阪本線（不含大津線）、宇治線、交野線與石清水八幡宮參道纜車，加上大阪地鐵全線與大阪市巴士，為數位 QR Code 車票，販售至 2027 年 3 月 31 日。Osaka Metro 也列出同樣 {yen(KEIHAN_PASS)}、適用路線相同的京阪・Osaka Metro 一日券。去京都是搭京阪（伏見稻荷、祇園）而不是 JR 時，就選這張而不是 Enjoy Eco Card；它比平日 Enjoy Eco Card 貴 {yen(KEIHAN_PASS - ECO_WEEKDAY)}，京阪來回加上在京都的搭乘車資必須超過這個金額。最後查核：{TABLE_CHECKED_ISO}，
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              京阪
            </a>
            與
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 數位車票
            </a>
            。
          </p>
        </section>

        {/* Which to use */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>哪一種票適合您的行程？</h2>
          <Table
            head={["您的行程", "最佳選擇", "原因"]}
            rows={vsRows.map((row) => [row.scenario, <strong key="p" style={{ whiteSpace: "nowrap", color: "var(--sumi)" }}>{row.pick}</strong>, row.note])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            同一趟旅行還要離開大阪去京都、奈良或神戶嗎？大阪地鐵票券皆不適用於這些路段；
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR 關西地區鐵路周遊券指南
            </Link>
            計算了那幾天改用 JR 西日本地區周遊券是否划算。
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購票管道</span>
          <h2 className={styles.sectionTitle}>大阪地鐵一日券可以在哪裡買？</h2>
          <p className={styles.bodyText}>
            在大阪地鐵任一車站的售票機就能買，平日 {yen(ECO_WEEKDAY)}、週末 {yen(ECO_WEEKEND)}；也可以在 SURUTTO QRtto 與 e METRO App 以相同價格購買 QR Code 版。<strong>Enjoy Eco Card</strong> 在大阪地鐵任一車站都買得到，不需要事先購票，也不用兌換：售票機、定期券售票處與車站商店都有販售。依當天預計搭乘的次數，當天再決定即可。
            {CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            每張卡限一人使用，不能共用。未使用的卡可在購買處退票，每張扣手續費 ¥220；通過驗票閘門後就不能退票。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            <strong>數位一日乘車券</strong>與 <strong>Yoh-okoshi 30h Pass</strong> 在 SURUTTO QRtto 網站與 e METRO App
            販售，以 QR Code 形式取得，將 QR Code 對準驗票閘門的掃描器即可，同樣不用領取。30h Pass 的販售期間是 2026 年 10 月 1 日至 2027 年 9
            月 30 日。
          </p>
          <p className={styles.bodyText}>
            若想在出發前以當地貨幣付款，第三方預訂平台也有電子憑證版。Klook 販售的大阪地鐵 1 日／2 日訪日旅客乘車券，商品編號為 11515，須持護照到大阪地鐵售票處，或關西國際機場第 1 航廈的關西旅遊資訊中心兌換。Osaka Metro 本身並未公布海外旅客用票券的現行票價（最後一次刊登已於 2020 年 3 月 31 日結束），而且 2026 年 10 月 1 日起車票種類已經改變，購票前請在商品頁面確認實際購買的是哪一種車票，並和車站票價 {yen(ECO_WEEKDAY)} 比較。
          </p>
          <MetroCta />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="大阪地鐵一日券常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/osaka-castle-tickets", title: "大阪城天守閣門票 2026：票價、開放時間與御座船" },
            { href: "/zh-tw/guides/attractions/umeda-sky-building-tickets", title: "梅田藍天大廈空中庭園門票 2026：¥2,000・營業時間" },
            { href: "/zh-tw/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA" },
            { href: "/zh-tw/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：價格、免費景點與是否划算" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪兩天行程（2026）：每日路線與預訂（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都三天行程（2026）：每日路線與預訂（英文）" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住哪裡 2026：難波、梅田、新大阪比較（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
            { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>計劃在大阪停留兩天嗎？</h2>
            <p className={styles.ctaBannerDesc}>
              購票前，先把電子憑證的價格和 ¥1,200 的 Yoh-okoshi 30h Pass 比較，並確認商品包含的是哪一種車票。
            </p>
            <KlookLink href={METRO_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地鐵乘車券價格 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
