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
// Title term: 大阪地铁一日券 — the name Simplified results read in Singapore and Malaysia use
// (gs.ctrip.com travel notes), with the card's own name, Enjoy Eco Card, kept in Latin.
// The Amazing Pass is 大阪周游卡, as on /zh-cn/guides/attractions/osaka-attractions-pass.
// Klook ad id: spare list empty on 2 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/osaka-metro-pass";
const TITLE = "大阪地铁一日券 2026：¥820 划算吗？vs 大阪周游卡";
const H1 = "大阪地铁一日券 2026：¥820 Enjoy Eco Card（地铁一日乘车券）vs 大阪周游卡";
const DESC =
  "大阪地铁一日券（Enjoy Eco Card）平日 ¥820、周末 ¥620、儿童 ¥310，平日乘 4 次就划算。适用范围与大阪周游卡比较。";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const EARLIER_CHECK = dateLabel("2026-10-20", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-20", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-20";
const ECO_CHECKED = dateLabel("2026-12-13", LOCALE);
const ECO_CHECKED_ISO = "2026-12-13";
// Re-read 13 Dec 2026 with the English page (task R02): the overseas-visitor OSAKA 1-Day / 2-Day Pass
// listing ended 31 Mar 2020; Keihan's KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro version) ¥2,160.
const TABLE_CHECKED_ISO = "2026-12-13";
const KEIHAN_PASS = 2160;
const OFFICIAL_KEIHAN_URL = "https://www.keihan.co.jp/travel/en/tickets/special/osaka-subway";
const OFFICIAL_SPECIAL_TICKETS_URL = "https://subway.osakametro.co.jp/en/guide/page/otoku-joshaken_tsunen.php";
const OFFICIAL_DIGITAL_EN_URL =
  "https://subway.osakametro.co.jp/en/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";

const METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const AMAZING_URL = klookFor(osakaAmazingPassUrl, LOCALE);

const OFFICIAL_ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const OFFICIAL_AMAZING_URL = "https://osaka-amazing-pass.com/en/";
const OFFICIAL_DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";
const OFFICIAL_ROUTE_SEARCH_URL = "https://kensaku.osakametro.co.jp/route/en/web/dia/";
const OFFICIAL_ICOCA_URL = "https://www.westjr.co.jp/global/en/howto/icoca/";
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
  { pass: "Enjoy Eco Card（一日券）", sub: "在车站售票机购买的磁卡", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "首次通过检票闸机时所印日期的当天" },
  { pass: "Osaka Metro・大阪市营公交车一日乘车券", sub: "同一种车票的二维码版", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "开始使用的当天，须在购买后 30 天内开始" },
  { pass: "Yoh-okoshi 30h Pass", sub: "最接近 2 日券的车票，不能乘公交车", weekday: "¥1,200", weekend: "¥1,200", child: "¥600", valid: "开始使用起 30 小时，须在购买后 30 天内开始" },
];

const fareRows = [
  { zone: "1 区", distance: "3 公里以内", adult: 190, child: 100 },
  { zone: "2 区", distance: "3–7 公里", adult: 240, child: 120 },
  { zone: "3 区", distance: "7–13 公里", adult: 290, child: 150 },
  { zone: "4 区", distance: "13–19 公里", adult: 340, child: 170 },
  { zone: "5 区", distance: "超过 19 公里", adult: 390, child: 200 },
];

const discountRows = [
  { place: "梅田蓝天大厦空中庭园观景台", deal: "普通门票 9 折" },
  { place: "大阪城天守阁", deal: "成人 ¥1,200 → ¥1,080" },
  { place: "大阪历史博物馆", deal: "成人 ¥600 → ¥540（常设展）" },
  { place: "天保山大摩天轮", deal: "¥1,000 → ¥900" },
  { place: "圣玛丽亚号观光船", deal: "成人 ¥2,000 → ¥1,600" },
  { place: "阿倍野 HARUKAS 300 观景台", deal: "当日票 9 折" },
  { place: "四天王寺中心伽蓝", deal: "成人 ¥500 → ¥400" },
];

const comparisonRows = [
  {
    label: "适合购买的情况",
    eco: "当天主要是乘车：每次车费为 ¥240 时，平日乘坐 4 次、周末乘坐 3 次就划算",
    oneDay: `当天要去的收费景点门票合计超过 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}（与平日 Enjoy Eco Card 的差价）`,
    twoDay: `连续两天全天游览，景点门票总额超过 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}（两张平日一日券的差价）`,
  },
  { label: "票价", eco: `平日 ${yen(ECO_WEEKDAY)}，周六、周日及节假日 ${yen(ECO_WEEKEND)}`, oneDay: yen(AMAZING_1_DAY), twoDay: yen(AMAZING_2_DAY) },
  { label: "儿童", eco: yen(ECO_CHILD), oneDay: "没有儿童票，与成人同价", twoDay: "没有儿童票，与成人同价" },
  {
    label: "交通",
    eco: "梦洲站以外的大阪地铁，以及大阪市营公交车（部分线路除外）",
    oneDay: "大阪地铁、New Tram、大阪市营公交车（部分线路除外），以及阪急、阪神、京阪、近铁、南海主要位于大阪市内的线路",
    twoDay: "与 1 日券相同，连续 2 天",
  },
  { label: "景点入场", eco: "不含入场，约 20 处可享折扣", oneDay: "约 40 处景点免费入场，各一次", twoDay: "约 40 处景点免费入场，两天内各一次" },
  { label: "“一天”的含义", eco: "第一次通过检票闸机时印上的日期", oneDay: "凌晨 3:00 至次日凌晨 2:59", twoDay: "连续两天，每天凌晨 3:00 至次日凌晨 2:59" },
  {
    label: "购票渠道",
    eco: "大阪地铁各车站",
    oneDay: "仅限 SURUTTO QRtto 网上购买（官方 FAQ，2026 年 12 月 6 日）；需要智能手机",
    twoDay: "仅限 SURUTTO QRtto 网上购买（官方 FAQ，2026 年 12 月 6 日）；需要智能手机",
  },
];

const vsRows = [
  { scenario: "周末或节假日的一天", pick: "Enjoy Eco Card", note: `${yen(ECO_WEEKEND)}，每次车费为 ¥240 时，乘坐 3 次就划算，任何人都能在车站售票机购买。` },
  { scenario: "平日的一天", pick: "Enjoy Eco Card", note: `${yen(ECO_WEEKDAY)}，每次车费为 ¥240 时，乘坐 4 次就划算，并享有与数字一日乘车券相同的折扣。` },
  { scenario: "带孩子出行", pick: "Enjoy Eco Card", note: `儿童票不分平日周末都是 ${yen(ECO_CHILD)}。大阪周游卡没有儿童票。` },
  { scenario: "下午抵达，第二天再玩一整天", pick: "Yoh-okoshi 30h Pass", note: "从第一次进站起算 30 小时，可覆盖开始较晚的第一天和第二天全天；按日期计算的一日券做不到。" },
  { scenario: "以收费景点为主的一天", pick: "大阪周游卡", note: `${yen(AMAZING_1_DAY)}，约 40 处景点免费入场。比平日 Enjoy Eco Card 贵 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}，请先算好门票合计。` },
  { scenario: "一天只乘 2–3 次", pick: "ICOCA / Suica", note: "这样的乘车次数，每次扣费比任何一日券都便宜。" },
];

/** Table 1 (R02, 13 Dec 2026): every Osaka Metro pass a visitor is offered, one row each, the verdict row first. */
const passTableCols = ["车票", "成人票价", "购买资格", "适用线路（大阪市营公交车？）", "购票渠道（数字版？）", "适合人群"];
const passTableRows: { pass: string; cells: string[] }[] = [
  {
    pass: "结论：Enjoy Eco Card（大阪地铁一日券）",
    cells: [
      `平日 ${yen(ECO_WEEKDAY)}，周六、周日及节假日 ${yen(ECO_WEEKEND)}（儿童 ${yen(ECO_CHILD)}）`,
      "任何人；不需要护照",
      "梦洲站以外的大阪地铁全线；大阪市营公交车可以乘（部分线路除外）",
      "任一车站售票机；同一种车票也有 SURUTTO QRtto／e METRO 的二维码版（有数字版）",
      `大多数游客：每次车费为 ${yen(FARE_2KU)} 时，平日第 ${ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 次、周末第 ${ridesToBeat(ECO_WEEKEND, FARE_2KU)} 次起就划算`,
    ],
  },
  {
    pass: "面向海外游客的“Osaka Metro Pass”1 日／2 日",
    cells: [
      "目前没有官方价格。Osaka Metro 自己对海外游客专用 OSAKA 1-Day / 2-Day Pass 的介绍，所列发售期已于 2020 年 3 月 31 日结束",
      "海外游客（需护照）",
      "旧的官方介绍为大阪地铁与大阪市营公交车；现在兑换成哪种车票，请查看电子凭证说明",
      "Klook 等代理平台的电子凭证，在大阪兑换或以二维码使用",
      "想在出发前用本国货币付款；请先与车站票价比较",
    ],
  },
  {
    pass: "Yoh-okoshi 30h Pass（官方的 2 日选择）",
    cells: [
      "¥1,200（儿童 ¥600）",
      "任何人",
      "含梦洲站的大阪地铁全线；大阪市营公交车不能乘",
      "仅限 SURUTTO QRtto／e METRO（仅数字版）",
      "下午抵达、第二天全天乘地铁",
    ],
  },
  {
    pass: "大阪周游卡 1 日",
    cells: [
      `${yen(AMAZING_1_DAY)}（没有儿童票）`,
      "任何人",
      "大阪地铁、大阪市营公交车可以乘、New Tram，以及阪急、阪神、京阪、近铁、南海主要位于大阪市内的线路",
      "仅限 SURUTTO QRtto 网上购买（仅数字版）",
      `收费景点门票超过比平日卡多付的 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} 的一天；含约 40 处景点`,
    ],
  },
  {
    pass: "大阪周游卡 2 日",
    cells: [
      `${yen(AMAZING_2_DAY)}（没有儿童票）`,
      "任何人",
      "与 1 日券相同，连续 2 天",
      "仅限 SURUTTO QRtto 网上购买（仅数字版）",
      `两天的景点门票比两张平日卡多出 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} 以上`,
    ],
  },
  {
    pass: "KYOTO-OSAKA SIGHTSEEING PASS 1day（京阪 京都大阪观光一日券 Osaka Metro 版）",
    cells: [
      `${yen(KEIHAN_PASS)}`,
      "京阪作为访日游客乘车券发售",
      "京阪本线（不含大津线）、宇治线、交野线与石清水八幡宫参道缆车，加上大阪地铁全线；大阪市营公交车可以乘",
      "网上购买的数字二维码票，发售期 2026 年 4 月 1 日至 2027 年 3 月 31 日（有数字版）",
      "乘京阪去京都（祇园四条、伏见稻荷）、在大阪乘地铁的一天",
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
  return `${yen(total)}：${wd ? `平日一日券划算（省 ${yen(total - ECO_WEEKDAY)}）` : we ? "仅周末一日券划算" : "按次付费更便宜"}`;
};

const routeRows = [
  {
    route: "难波 → 大阪城 → 梅田 → 天王寺 → 难波",
    legs: "难波–谷町四丁目 ¥240、谷町四丁目–东梅田 ¥240、梅田–天王寺 ¥290、天王寺–难波 ¥240",
    total: 1010,
  },
  {
    route: "难波 → 大阪城 → 梅田 → 难波",
    legs: "难波–谷町四丁目 ¥240、谷町四丁目–东梅田 ¥240、梅田–难波 ¥240",
    total: 720,
  },
  { route: "难波 → 大阪港（海游馆）→ 难波", legs: "难波–大阪港 单程各 ¥290", total: 580 },
];

const passVerdict = (total: number, pass: number) =>
  total > pass ? `一日券省 ${yen(total - pass)}` : total === pass ? "没有差别" : `按区间单独购票便宜 ${yen(pass - total)}`;

const passPoints = [
  {
    title: "26 小时券与 48 小时券已停售",
    desc: `大多数仍写着 ¥1,000 一日券或 ¥1,800 二日券“大阪地铁乘车券”的网页，介绍的是 Osaka Metro 26 小时券与 48 小时券。Osaka Metro 已于 2026 年 9 月 30 日停售这两种车票。如果看到 2026 年的旅行信息还写着这些价格，就是过时的资料。${EARLIER_CHECK}核实。`,
  },
  {
    title: "取而代之的是 ¥1,200 的 Yoh-okoshi 30h Pass",
    desc: `Osaka Metro 自 2026 年 10 月 1 日起发售 Yoh-okoshi 30h Pass，成人 ¥1,200、儿童 ¥600，发售至 2027 年 9 月 30 日。有效时间从第一次进站起算 30 小时，而不是到末班车为止，因此即使下午才抵达，第二天也能全天使用。${CHECKED}核实。`,
  },
  {
    title: "可到梦洲，但不能乘公交车",
    desc: `30h Pass 适用于包括延伸后的中央线梦洲站在内的大阪地铁全线。但不适用于大阪市营公交车、今里 Liner 和预约制巴士；包含公交车的是一日券。${CHECKED}核实。`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年大阪地铁一日券多少钱？",
    a: "大阪地铁一日券 Enjoy Eco Card，成人平日 ¥820，周六、周日及节假日 ¥620，儿童不分日期 ¥310。成人票价包含 ¥20 的车站无障碍设施费，e METRO 应用的二维码版价格相同。车站没有 2 日券：Osaka Metro 已于 2026 年 9 月 30 日停售 26 小时券（¥1,000）与 48 小时券（¥1,800），更长天数最接近的选择是 ¥1,200 的 Yoh-okoshi 30h Pass；面向海外游客的 1 日／2 日乘车券目前没有官方价格（最后一次官方介绍的发售期于 2020 年 3 月 31 日结束）。票价于 2026 年 12 月 13 日在 subway.osakametro.co.jp 核实。",
  },
  {
    q: "大阪地铁一日券可以乘 JR 或市营公交车吗？",
    a: "市营公交车可以，JR 不行。Enjoy Eco Card 在使用当天，可无限次乘坐梦洲站以外的大阪地铁全线，以及大阪市营公交车（开往 宜家鹤滨店等公交规章所列线路除外）。不适用于 JR（大阪环状线、前往日本环球影城的列车），也不适用于与地铁直通运行的阪急、北大阪急行、近铁列车在大阪地铁区间以外的部分。¥1,200 的 30h Pass 不能乘公交车。如需同时乘坐 JR 大阪环状线，Osaka Metro 另售 ¥1,000 的 ONE KANSAI 大阪 Smart Access Pass（仅限成人，不含公交车）。2026 年 12 月 13 日在 subway.osakametro.co.jp 核实。",
  },
  {
    q: "大阪地铁一日券划算吗？",
    a: "划算。每次车费为 ¥240 时，平日乘坐 4 次、周末乘坐 3 次就划算。若都是最便宜的 ¥190 区间，平日要乘 5 次、周末要乘 4 次。难波、大阪城、梅田、天王寺的一天按区间单独购票是 ¥1,010，¥820 的卡平日省 ¥190、周末省 ¥390；前往海游馆的往返车费为 ¥580，比一日券的平日票价和周末票价都便宜。票价于 2026 年 11 月 20 日在 Osaka Metro 线路与票价查询核实。",
  },
  {
    q: "大阪地铁一日券和大阪周游卡哪个便宜？",
    a: "只乘车的话，大阪地铁一日券便宜：Enjoy Eco Card 平日 ¥820，大阪周游卡 1 日 ¥3,500，贵 ¥2,680。大阪周游卡（1 日 ¥3,500、2 日 ¥5,000，没有儿童票）只有在要去的收费景点门票合计超过这个差价时才更便宜；它含约 40 处景点，还可以乘坐阪急、阪神、京阪、近铁、南海主要位于大阪市内的线路。票价于 2026 年 12 月 13 日在 Osaka Metro 数字车票页面核实。",
  },
  {
    q: "在哪里可以买到大阪地铁一日券？",
    a: "在大阪地铁任一车站的售票机当天购买即可，不需要护照，也不用另外兑换；定期券售票处及车站商店也有销售。二维码版与 Yoh-okoshi 30h Pass 在 e METRO 应用与 SURUTTO QRtto 发售，须在购买后 30 天内开始使用。Klook 的电子凭证要持护照到大阪地铁售票处，或关西机场的关西旅游信息中心兑换。车站及应用的售票信息于 2026 年 11 月 20 日核实，电子凭证的兑换信息于 2026 年 10 月 20 日核实。",
  },
];

const chooserPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassChooserPrep[0], LOCALE, {
    label: "大阪地铁 1 日 / 2 日乘车券",
    ctaLabel: "查看大阪地铁乘车券 →",
    why: "地铁一日券的电子凭证版，可在出发前使用本国货币付款，抵达大阪后凭护照兑换。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[1], LOCALE, {
    label: "大阪周游卡（1 日 / 2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "适合以收费景点为主的一天：凭同一个二维码即可乘坐地铁、市内私铁，并进入约 40 处景点。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[2], LOCALE, {
    label: "大阪城、梅田蓝天大厦与道顿堀游船一日游",
    ctaLabel: "查看大阪一日游 →",
    why: "与下文的一日游路线相同，涵盖大阪城、梅田和道顿堀，由导游安排路线。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[3], LOCALE, {
    label: "JR 关西机场特急 HARUKA 车票",
    ctaLabel: "查看 HARUKA 车票 →",
    why: "任何大阪地铁乘车券均不适用于前往关西机场的列车；HARUKA 直达天王寺、大阪与新大阪。",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[4], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "Osaka Metro 的线路与票价查询在浏览器中使用，在外面确认一日券是否划算需要能上网。",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassTripPrep[0], LOCALE, {
    label: "道顿堀白天美食导览",
    ctaLabel: "查看美食导览 →",
    why: "活动时间为 11:00–14:00，正好可以安排在当天行程的中段，下午还能继续使用一日券乘车。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[1], LOCALE, {
    label: "难波周边酒店",
    ctaLabel: "在 Klook 查看难波酒店 →",
    why: "位于御堂筋线南部的交通枢纽。大多数以地铁出行为主的日子，从酒店出发和返回时都可以一趟车直达。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[2], LOCALE, {
    label: "梅田、大阪站周边酒店",
    ctaLabel: "在 Klook 查看大阪站酒店 →",
    why: "位于御堂筋线北部的交通枢纽，与难波之间的车费属于第 2 票价区间；如果需要换乘新干线，这里更适合住宿。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[3], LOCALE, {
    label: "JR 关西机场特急 HARUKA 车票",
    ctaLabel: "查看 HARUKA 车票 →",
    why: "任何大阪地铁乘车券均不适用于前往关西机场的列车；HARUKA 直达天王寺、大阪与新大阪。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[4], LOCALE, {
    label: "南海特急 Rapi:t 车票",
    ctaLabel: "查看 Rapi:t 车票 →",
    why: "前往难波的另一种选择：根据南海公布的信息，从关西机场出发最快 34 分钟，无需换乘。",
  }),
  withKlookLocale(osakaMetroPassTripPrep[5], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "实时查询线路与票价需要能上网，Osaka Metro 的票价查询也是在浏览器中使用。",
  }),
];

/** Same three cards as the English page's osakaMetroPassSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...chooserPrep[2], kind: "一日游" },
  { ...sameDayPrep[0], kind: "美食导览" },
  { ...sameDayPrep[1], kind: "酒店" },
];

/** Same two cards as the English page's osakaMetroPassArrivalCards (R02, 13 Dec 2026): Haruka and the Klook eSIM. */
const arrivalCards: KlookSameDayCard[] = [
  { ...chooserPrep[3], kind: "机场列车" },
  { ...chooserPrep[4], kind: "eSIM" },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "大阪地铁一日券" }];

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
      在 Klook 查看大阪地铁乘车券价格 →
    </KlookLink>
  );
}

export default function ZhCnOsakaMetroPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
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
            通常所说的大阪地铁一日券，就是 Enjoy Eco Card。票价、适用范围、乘几次才划算，以及什么情况下更适合购买大阪周游卡、30
            小时券或直接使用 ICOCA。
          </p>
          <div className={styles.heroBadges}>
            {[`票价核实：${PRICE_CHECKED}`, "官方资料", "是否划算的计算"].map((t) => (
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
          大阪地铁一日券就是 Enjoy Eco Card：<strong>成人平日 {yen(ECO_WEEKDAY)}，周六、周日及节假日 {yen(ECO_WEEKEND)}</strong>（儿童 {yen(ECO_CHILD)}），在使用当天可无限次乘坐大阪地铁（梦洲站除外）与大阪市营公交车（Osaka Metro，{ECO_CHECKED}核实）。面向海外游客的 1 日／2 日“Osaka Metro Pass”目前没有官方价格，因为 Osaka Metro 自己对它的介绍所列发售期已于 2020 年 3 月 31 日结束；官方的 2 日选择是 ¥1,200 的 Yoh-okoshi 30h Pass，含约 40 处景点的<Link href="/zh-cn/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>大阪周游卡</Link>则是 1 日 {yen(AMAZING_1_DAY)}、2 日 {yen(AMAZING_2_DAY)}。{yen(ECO_WEEKDAY)} 的一日券在平日乘坐第 {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 次 {yen(FARE_2KU)} 的车时就回本（按最低票价 ¥190 计为第 {ridesToBeat(ECO_WEEKDAY, 190)} 次），周末第 {ridesToBeat(ECO_WEEKEND, FARE_2KU)} 次，所以难波、大阪城、梅田、天王寺的一天（按区间单独购票 {yen(routeRows[0].total)}）平日可省 {yen(routeRows[0].total - ECO_WEEKDAY)}。
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.25rem 0 1.5rem" }}>
          <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
            在 Klook 查看大阪地铁乘车券价格 →
          </KlookLink>
          <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            在 Klook 查看大阪周游卡 →
          </KlookLink>
        </div>

        <BookingEsimCard lead="Osaka Metro 的线路与票价查询在浏览器中使用，请在抵达前准备好上网方式。" />

        <KlookSameDayCards heading="使用地铁一日券当天可一起预订的项目" cards={sameDayCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日券票价</p>
                <p className={styles.verdictStatValue}>¥820／周末 ¥620</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>两天的选择</p>
                <p className={styles.verdictStatValue}>30h Pass ¥1,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>儿童票价</p>
                <p className={styles.verdictStatValue}>¥310（一日券）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>结论：</strong>适合一天内使用的<strong>大阪地铁乘车券就是 Enjoy Eco Card</strong>。同一种车票、同样平日
              ¥820／周末 ¥620，可以在车站售票机买实体卡，也可以在手机上买二维码版，儿童 ¥310。目前已停售 2 日券：Osaka Metro
              于 2026 年 9 月 30 日停售 26 小时券与 48 小时券，改推<strong>¥1,200 的 Yoh-okoshi 30h Pass</strong>（儿童
              ¥600），从第一次进站起算 30 小时，可到梦洲，但不能乘公交车。只玩一天就买 ¥620–820 的一日券；行程跨两个日期时，改买
              ¥1,200 的 30 小时券。如果只乘两三次车，直接使用 <strong>ICOCA</strong> 按次付费即可。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              乘几次车取决于住宿地点：
              <Link href="/guides/attractions/where-to-stay-in-osaka">大阪住宿区域指南（英文）</Link>
              比较了难波、心斋桥与梅田，三处都在御堂筋线上。
            </p>
            <MetroCta className={styles.verdictBtn} marginTop="1rem" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              Enjoy Eco Card、30h Pass 与大阪周游卡的票价于{PRICE_CHECKED}在 subway.osakametro.co.jp 与 osaka-amazing-pass.com
              核实，其他条件于{CHECKED}核实。本页介绍如何选择乘车券；线路、主要车站与 IC 卡本身，请看
              <Link href="/zh-cn/guides/transport/osaka-transportation" style={{ fontWeight: 600 }}>
                大阪交通指南
              </Link>
              。
            </p>
          </div>
        </div>

        {/* Which pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>大阪地铁乘车券该买哪一种？</h2>
          <p className={styles.bodyText}>
            大多数游客选 {yen(ECO_WEEKDAY)}／{yen(ECO_WEEKEND)} 的 Enjoy Eco Card 即可：它是最便宜的大阪地铁无限次乘车券，每次车费为 {yen(FARE_2KU)} 时，平日乘坐{" "}
            {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} 次就划算。游览多个景点的日子选择大阪周游卡，下午抵达选 30h Pass，当天还要去京都的话选 {yen(KEIHAN_PASS)} 的京阪乘车券，乘车少或要乘 JR 的日子用 ICOCA。
          </p>
          <Table head={passTableCols} rows={passTableRows.map((row) => [row.pass, ...row.cells])} boldFirstRow />
          <SourceNote>
            最近核实日期：{TABLE_CHECKED_ISO}。资料来源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>、
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 数字乘车券（30h Pass、大阪周游卡）</a>、
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 优惠车票（海外游客乘车券）</a>、
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>大阪周游卡官方网站</a>与
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京阪 KYOTO-OSAKA SIGHTSEEING PASS（Osaka Metro 版）</a>。
          </SourceNote>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.5rem 0 0" }}>
            <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地铁乘车券价格 →
            </KlookLink>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪周游卡 →
            </KlookLink>
          </div>
        </section>

        {/* R02 (13 Dec 2026): the arrival-day bookings under table 1 — Haruka and the Klook eSIM. */}
        <KlookSameDayCards heading="当天抵达？先订机场列车和上网" cards={arrivalCards} />

        {/* Table 2: break-even by number of rides */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>回本次数</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券要乘几次才划算？</h2>
          <p className={styles.bodyText}>
            平日 4 次、周末 3 次：{yen(FARE_2KU)} 的车乘 4 次是 {yen(FARE_2KU * 4)}，高于 {yen(ECO_WEEKDAY)} 的一日券；乘 3 次是 {yen(FARE_2KU * 3)}，高于周末的 {yen(ECO_WEEKEND)}。大阪地铁票价从 ¥190 起（1 区，3 公里以内），梅田–难波等市中心区间大多是 ¥240。
          </p>
          <Table
            head={["一天乘车次数", ...breakEvenFares.map((f) => `每次 ${yen(f)}`)]}
            rows={[
              [
                "回本的第几次",
                ...breakEvenFares.map((f) => `平日第 ${ridesToBeat(ECO_WEEKDAY, f)} 次，周末第 ${ridesToBeat(ECO_WEEKEND, f)} 次`),
              ],
              ...rideCounts.map((n) => [`${n} 次`, ...breakEvenFares.map((f) => rideCell(n, f))]),
            ]}
            boldFirstRow
          />
          <SourceNote>
            最近核实日期：{TABLE_CHECKED_ISO}（乘车券价格）；区间票价 {PRICE_CHECKED_ISO}。资料来源：
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 票价</a>与
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Enjoy Eco Card</a>。成人票价含无障碍设施费，乘车次数是根据这些票价的计算。
          </SourceNote>
        </section>

        {/* Sample days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日示例</span>
          <h2 className={styles.sectionTitle}>一般的大阪地铁行程，一日券划算吗？</h2>
          <p className={styles.bodyText}>
            一天内游览难波、大阪城、梅田和天王寺这四处地点，单独购票的车费合计为 {yen(routeRows[0].total)}，一日券平日省{" "}
            {yen(routeRows[0].total - ECO_WEEKDAY)}、周末省 {yen(routeRows[0].total - ECO_WEEKEND)}。少去一个景点，或只往返于一个景点，按区间单独购票可能更便宜。
          </p>
          <Table
            head={["行程", "乘车区间（成人单程票价）", "单程票价合计", `与平日一日券 ${yen(ECO_WEEKDAY)} 比较`, `与周末一日券 ${yen(ECO_WEEKEND)} 比较`]}
            rows={routeRows.map((row) => [row.route, row.legs, yen(row.total), passVerdict(row.total, ECO_WEEKDAY), passVerdict(row.total, ECO_WEEKEND)])}
          />
          <SourceNote>
            最近核实日期：{PRICE_CHECKED_ISO}。票价来自
            <a href={OFFICIAL_ROUTE_SEARCH_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 线路与票价查询
            </a>
            与
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              票价表
            </a>
            ；前往大阪城可在谷町四丁目站下车。Enjoy Eco Card 不含门票：大阪城一天的费用见
            <Link href="/zh-cn/guides/attractions/osaka-castle-tickets" style={{ fontWeight: 600 }}>
              大阪城天守阁门票指南
            </Link>
            ，水族馆见
            <Link href="/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={{ fontWeight: 600 }}>
              大阪海游馆门票指南
            </Link>
            。
          </SourceNote>
        </section>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券多少钱？</h2>
          <p className={styles.bodyText}>
            大阪地铁一日券 Enjoy Eco Card 成人平日 ¥820，周六、周日及节假日 ¥620，儿童 ¥310。二维码版价格相同，如果行程跨越两天，最便宜的选择是
            ¥1,200 的 Yoh-okoshi 30h Pass。“大阪地铁乘车券”是游客的叫法而不是商品名称，以下是实际在售的车票。成人票价包含 ¥20 的车站无障碍设施费，
            以旧票价 ¥800 或 ¥600 购买的车票仍可使用。
          </p>
          <Table
            caption={<>Osaka Metro 官方票价（Enjoy Eco Card、数字一日乘车券、30h Pass），{ECO_CHECKED}核实。</>}
            head={["车票", "成人平日", "成人周六、周日及节假日", "儿童", "有效期"]}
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
            最近核实日期：{ECO_CHECKED_ISO}。资料来源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro Enjoy Eco Card 页面
            </a>
            与
            <a href={OFFICIAL_DIGITAL_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              数字乘车券页面（30h Pass，日文）
            </a>
            。周末票价按日历日期计算，与列车时刻表无关。
          </SourceNote>
          <MetroCta />
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>每个票价分区下，大阪地铁一日券都划算吗？</h2>
          <p className={styles.bodyText}>
            划算，只要每次车费为 ¥240 时平日乘坐 4 次（¥960，一日券 ¥820），或周末乘坐 3 次（¥720，一日券 ¥620）。票价按距离计算，下表列出了不同票价下，至少乘坐多少次才能比单次购票更划算。
          </p>
          <Table
            caption={<>含无障碍费用的官方普通票价，{PRICE_CHECKED}核实。乘车次数为本站计算。</>}
            head={["票价分区", "距离", "成人票价", `第几次起比 ${yen(ECO_WEEKDAY)} 划算`, `第几次起比 ${yen(ECO_WEEKEND)} 划算`, "儿童票价", `第几次起比 ${yen(ECO_CHILD)} 划算`]}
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
            乘坐御堂筋线从梅田到难波，属于第 2 票价区间，车费为 ¥240，所以在两地之间往返，再加上两次短途乘车，车费总额就会超过一日券的价格。其他车站之间的票价分区，请查
            <a href={OFFICIAL_ZONES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 票价分区表
            </a>
            （PDF，日文）。只乘两三次的话，改用 ICOCA 每次扣费；在哪里买、押金怎么算，见
            <Link href="/zh-cn/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>
              日本 IC 卡指南
            </Link>
            。
          </p>
        </section>

        {/* Tourists */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>游客专用</span>
          <h2 className={styles.sectionTitle}>有面向游客的大阪地铁乘车券吗？</h2>
          <p className={styles.bodyText}>
            不需要专门找游客专用的一日券：所有人均可按相同票价购买 Enjoy Eco Card，也不需要护照。它的数字版 Osaka Metro・大阪市营公交车一日乘车券价格相同，以二维码形式保存在手机里。
            {CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            面向游客的商品是持护照兑换的 Klook 电子凭证，以及在交通之外再加上约 40 处景点的大阪周游卡。两者在下文都有说明。
          </p>
        </section>

        {/* Discounts */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>折扣</span>
          <h2 className={styles.sectionTitle}>持一日券在哪些景点可以享受折扣？</h2>
          <p className={styles.bodyText}>
            在有效当天出示车票，大阪市内约 20 处观光景点的门票可享折扣。以下是其中较知名的几处；哪些景点值得付门票，请看
            <Link href="/guides/attractions/things-to-do-osaka" style={{ fontWeight: 600 }}>
              大阪必去景点指南（英文）
            </Link>
            。
          </p>
          <Table
            caption={<>依据 Osaka Metro 折扣设施一览，{CHECKED}核实。折扣可能在未通知的情况下变更。</>}
            head={["景点", "折扣"]}
            rows={discountRows.map((row) => [row.place, row.deal])}
          />
          <SourceNote>
            完整列表：
            <a href={OFFICIAL_DISCOUNTS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 折扣设施
            </a>
            （日文）。
          </SourceNote>
        </section>

        {/* Amazing Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券和大阪周游卡哪个便宜？</h2>
          <p className={styles.bodyText}>
            只乘车的话，大阪地铁一日券便宜：Enjoy Eco Card 平日 {yen(ECO_WEEKDAY)}，大阪周游卡 1 日 {yen(AMAZING_1_DAY)}，相差 {yen(AMAZING_1_DAY - ECO_WEEKDAY)}。只有当天要用的收费景点门票合计超过这个差额时，大阪周游卡才更便宜。大阪周游卡目前 1 日 {yen(AMAZING_1_DAY)}、2
            日 {yen(AMAZING_2_DAY)}，发售至 2027 年 3 月 31 日。写着 ¥2,500 与 ¥3,300 的旧网页已经过时。按时间安排的 1 日与 2
            日行程、2026 年完整景点列表与各行程的计算，请看
            <Link href="/zh-cn/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              大阪周游卡指南
            </Link>
            ；下表只比较各票券的适用范围。
          </p>
          <Table
            caption={<>依据 subway.osakametro.co.jp 与 osaka-amazing-pass.com。票价于{PRICE_CHECKED}核实，适用范围与购票渠道于{CHECKED}核实。</>}
            head={["", "Enjoy Eco Card", "大阪周游卡 1 日", "大阪周游卡 2 日"]}
            rows={comparisonRows.map((row) => [row.label, row.eco, row.oneDay, row.twoDay])}
          />
          <SourceNote>
            最近核实日期：{PRICE_CHECKED_ISO}。资料来源：
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>与
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>大阪周游卡官方网站</a>。
          </SourceNote>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            计算方法：大阪周游卡 1 日比平日 Enjoy Eco Card 贵 {yen(AMAZING_1_DAY - ECO_WEEKDAY)}，比周末卡贵{" "}
            {yen(AMAZING_1_DAY - ECO_WEEKEND)}；2 日比两张平日卡贵 {yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}。本来就要付的门票超过这个金额，就选大阪周游卡；否则选
            Enjoy Eco Card。请先确认条件：根据大阪周游卡官方列表，<Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>梅田蓝天大厦空中庭园门票</Link>（成人 ¥2,000）仅在 15:00 前可免费入场，之后可享门票 9 折优惠。包含哪些景点，详见
            <Link href="/zh-cn/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              大阪周游卡指南
            </Link>
            。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪周游卡 →
            </KlookLink>
            <KlookLink href={METRO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地铁乘车券价格 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="一起预订"
          heading="同一天还要预订什么"
          intro="乘车券可以满足市内交通需求。当天还需要的是：午餐、御堂筋线沿线的住宿、乘车券不包含的机场列车，以及手机上网。"
          items={sameDayPrep}
        />
        <p className={styles.bodyText}>
          任何大阪地铁乘车券均不适用于从关西机场前往市区的列车。根据住宿地点附近的车站选择这两种机场列车，请看
          <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit">HARUKA 与南海 Rapi:t 比较</Link>。
        </p>

        {/* 2-day */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>两天的选择</span>
          <h2 className={styles.sectionTitle}>有大阪地铁 2 日券吗？</h2>
          <p className={styles.bodyText}>
            车站买不到 Osaka Metro 的 2 日券：Osaka Metro 于 2026 年 9 月 30 日停售 2 日券（48 小时券），最接近的替代是 ¥1,200 的 Yoh-okoshi 30h Pass（儿童 ¥600）。如果要完整使用两个日期，两张 Enjoy Eco Card 平日 ¥1,640、周末 ¥1,240；含景点的大阪周游卡 2 日是 {yen(AMAZING_2_DAY)}。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            面向海外游客发售的 2 日“Osaka Metro Pass”是代理平台的电子凭证。Osaka Metro 自己对海外游客专用 OSAKA 1-Day Pass 与 OSAKA 2-Day Pass 的介绍，列出的发售期是 2019 年 4 月 1 日至 2020 年 3 月 31 日，之后没有新的发售期，因此目前没有可比较的官方价格；请在商品页面确认电子凭证兑换的是哪一种 Osaka Metro 车票，再与 ¥1,200（30 小时券）或 ¥1,640（两张平日卡）比较。最后核实：{TABLE_CHECKED_ISO}，<a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 优惠车票</a>。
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
          <span className={styles.sectionLabel}>有效期</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券可以用多久？</h2>
          <p className={styles.bodyText}>
            按日期计算的一天，不是 24 小时：Enjoy Eco Card 在第一次通过检票闸机时印上的日期内，从首班车到末班车有效。大阪观光局对一日券的定义是
            <strong>从使用当天的首班车到末班车</strong>有效，而不是从第一次进站起算 24 小时。以两天形式发售的票券，从第一天的首班车到第二天的末班车有效，两天必须连续。
            {EARLIER_CHECK}核实。
          </p>
          <p className={styles.bodyText}>
            实体版 Enjoy Eco Card 在首次插入检票闸机时印上使用日期，仅在当天有效；未使用前没有有效期限制。乘公交车时，请在下车时把卡插入读卡口。数字版一日乘车券的有效期计算方式相同，但须在购买后
            30 天内开始使用。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            <strong>Yoh-okoshi 30h Pass</strong> 的有效期计算方式则不同，这也正是它值得关注的原因。30 小时从第一次进站起算，第一天 16:00
            开始，可用到第二天 22:00。如果中午抵达后想马上开始观光，或行程中有前后都要乘大阪地铁的
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ fontWeight: 600 }}>
              大阪出发京都奈良一日游（英文）
            </Link>
            ，比平日一日券多付 ¥380 换来从进站起算的 30 小时是值得的。
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券可以乘哪些交通工具？</h2>
          <p className={styles.bodyText}>
            大阪地铁一日券在使用当天，可无限次乘坐梦洲站以外的大阪地铁全线，以及开往 宜家鹤滨店等少数线路以外的大阪市营公交车。JR
            与私铁不适用。{ECO_CHECKED}在
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro Enjoy Eco Card 页面
            </a>
            核实；线路图请看可下载 PDF 的
            <a href={OFFICIAL_MAP_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              Osaka Metro 官方线路图
            </a>
            。
          </p>
          <p className={styles.bodyText}>
            大阪观光局列出的不适用公交车是<strong>开往 宜家鹤滨店与日本环球影城的公交车、机场巴士与预约制巴士</strong>；Osaka
            Metro 则规定，开往宜家鹤滨店等大阪市营公交车规章所列的线路不适用。{EARLIER_CHECK}核实。
          </p>
          <p className={styles.bodyText}>
            从阪急、北大阪急行、近铁直通进入地铁的列车，在大阪地铁区间以外不适用：请购买到衔接车站的车票，有效范围以外的票价在出站车站补交。
            {CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            前往日本环球影城时最容易产生额外交通费用，因为前往乐园要乘坐 JR 至环球城站（Universal City），完全不经过大阪地铁。任何大阪地铁票都不包含这一段，请使用
            ICOCA 支付车费，并将这笔费用单独计入预算；乐园当天的花费见
            <Link href="/zh-cn/guides/attractions/usj-tickets-express-pass" style={{ fontWeight: 600 }}>
              日本环球影城快速通关指南
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            另一个例外是<strong>梦洲站</strong>。Osaka Metro 把它排除在 Enjoy Eco Card 与数字一日乘车券之外，因为纳入的话，就要按中央线
            宇宙广场站（Cosmosquare）至梦洲站区间的 ¥90 附加票价重新定价。持一日券仍须另行支付该区间的车费，成人第 2 票价区间含附加费为 ¥330。Yoh-okoshi 30h Pass
            包含梦洲，但大阪市营公交车、今里 Liner 与预约制巴士全部不适用。{EARLIER_CHECK}核实。
          </p>
        </section>

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 线路</span>
          <h2 className={styles.sectionTitle}>大阪地铁一日券可以乘 JR 或市营公交车吗？</h2>
          <p className={styles.bodyText}>
            市营公交车可以，JR 不行：{yen(ECO_WEEKDAY)} 的 Enjoy Eco Card 可乘大阪市营公交车（开往宜家鹤滨店等规定线路除外），但不能乘任何 JR 线路；¥1,200 的 30h Pass 两者都不能乘。Enjoy Eco Card 与 30h Pass 是大阪地铁的车票，大阪周游卡的适用线路也不含 JR；周游卡的适用线路是大阪地铁、大阪市营公交车、New
            Tram，以及阪急、阪神、京阪、近铁、南海主要位于大阪市内的线路。{PRICE_CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            因此大阪环状线、前往 Universal City 的 JR，以及前往京都、奈良、神户的 JR，都要用 ICOCA 或另外买票。如果当天的行程主要依靠
            JR 出行，JR 西日本的周游券可能更合适，请看
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR 关西地区铁路周游券指南
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            能同时乘坐地铁与 JR 的一日券是 <strong>ONE KANSAI 大阪 Smart Access Pass（¥1,000）</strong>：仅限成人，在 KANSAI MaaS 应用
            发售至 2027 年 3 月 31 日，可乘坐大阪地铁全线（含梦洲站）及 JR 大阪环状线、樱岛线（前往环球影城站）、新大阪站与 JR
            难波站，但不含公交车。
          </p>
          <p className={styles.bodyText}>
            当天要去京都的话，京阪发售 <strong>KYOTO-OSAKA SIGHTSEEING PASS 1day（Osaka Metro 版）{yen(KEIHAN_PASS)}</strong>：可乘京阪本线到京都（不含大津线）、宇治线、交野线与石清水八幡宫参道缆车，加上大阪地铁全线与大阪市营公交车，是发售至 2027 年 3 月 31 日的数字二维码车票。Osaka Metro 也以同样的 {yen(KEIHAN_PASS)} 发售适用线路相同的京阪・Osaka Metro 一日乘车券。如果去京都是乘京阪（伏见稻荷、祇园）而不是 JR，就选它而不是 Enjoy Eco Card；它比平日 Enjoy Eco Card 贵 {yen(KEIHAN_PASS - ECO_WEEKDAY)}，京阪往返加上在京都的乘车要超过这个金额才划算。最后核实：{TABLE_CHECKED_ISO}，<a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京阪</a>与<a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro 数字车票</a>。
          </p>
        </section>

        {/* Which to use */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>哪一种票适合你的行程？</h2>
          <Table
            head={["你的行程", "最佳选择", "原因"]}
            rows={vsRows.map((row) => [row.scenario, <strong key="p" style={{ whiteSpace: "nowrap", color: "var(--sumi)" }}>{row.pick}</strong>, row.note])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            同一趟旅行还要离开大阪去京都、奈良或神户吗？大阪地铁的票都到不了；
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR关西地区周游券价格（1 日 ¥2,700 起）
            </Link>
            一文计算了那几天改用 JR 西日本地区周游券是否划算。
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购票渠道</span>
          <h2 className={styles.sectionTitle}>在哪里可以买到大阪地铁一日券？</h2>
          <p className={styles.bodyText}>
            在大阪地铁任一车站的售票机就能买到，平日 {yen(ECO_WEEKDAY)}、周末 {yen(ECO_WEEKEND)}；也可以在 SURUTTO QRtto 与 e METRO 应用以相同价格购买二维码版。<strong>Enjoy Eco Card</strong> 在大阪地铁任一车站都能买到，不需要提前购票，也不用兑换：自动售票机、定期券售票处及车站商店均有销售。根据当天的预计乘车次数决定是否购买即可。
            {CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            每张卡限一人使用，不能共用。未使用的乘车券可在原购买地点办理退款，每张扣手续费 ¥220；通过检票闸机后就不能退票。{CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            <strong>数字一日乘车券</strong>与 <strong>Yoh-okoshi 30h Pass</strong> 在 SURUTTO QRtto 网站和 e METRO
            应用发售，购买后将获得二维码，在检票闸机的扫码设备上扫描即可乘车，无需领取实体票。30h Pass 的发售期是 2026 年 10 月 1 日至 2027 年 9
            月 30 日。
          </p>
          <p className={styles.bodyText}>
            如果想在出发前使用本国货币付款，代理平台有电子凭证版。Klook 以活动编号 11515 发售面向游客的大阪地铁 1 日／2 日乘车券，须持护照到大阪地铁售票处，或关西国际机场第 1 航站楼的关西旅游信息中心兑换。Osaka Metro 本身没有公布面向海外游客乘车券的现行价格（最后一次介绍的发售期于 2020 年 3 月 31 日结束），而且 2026 年 10 月 1 日起车票种类已经改变，购票前请在商品页面确认实际购买的是哪一种车票，并与车站的 {yen(ECO_WEEKDAY)} 票价比较。
          </p>
          <MetroCta />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="大阪地铁一日券常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/osaka-castle-tickets", title: "大阪城天守阁门票 2026：多少钱？成人¥1,200・开放时间" },
            { href: "/zh-cn/guides/attractions/umeda-sky-building-tickets", title: "梅田蓝天大厦空中庭园门票 2026：¥2,000・开放时间" },
            { href: "/zh-cn/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA" },
            { href: "/zh-cn/guides/attractions/osaka-attractions-pass", title: "大阪周游卡 2026：价格、免费景点与是否划算" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪两天行程（2026）：每日路线与预订（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都三天行程（2026）：每日路线与预订（英文）" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住哪里 2026：难波、梅田、新大阪比较（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区周游券 2026 价格：1日¥2,700～4日¥6,700" },
            { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在大阪待两天吗？</h2>
            <p className={styles.ctaBannerDesc}>
              购票前，先把电子凭证的价格和 ¥1,200 的 Yoh-okoshi 30h Pass 比较，并确认商品包含的是哪一种车票。
            </p>
            <KlookLink href={METRO_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看大阪地铁乘车券价格 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
