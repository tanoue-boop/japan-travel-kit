// 简体中文 (Singapore / Malaysia readers) edition of /guides/attractions/japan-attraction-ticket-prices
// (task jtk-20261208-TR03). Mirrors the English page block for block as of 2026-12-09 (the Dec 8 "03"
// rebuild): the same H2 sections in the same order, the same tables (big tickets, advance booking, online
// vs counter, Tokyo day, 2026 increases, four city tables, passes), the same FAQ (five in FAQPage, ten on
// the page) and the same Klook buttons. Every figure, date and source is the English page's: the city
// tables read data/attraction-prices.json through lib/attraction-prices-l10n.ts, which prints the current
// English wording for any record changed since it was translated, so no translated price can go stale.
// Nothing was re-checked or added for this edition and there are no first-hand claims.
// Title term: 日本景点门票价格 — the wording Simplified Chinese search results use for admission-fee
// round-ups (Google results for 日本景点门票价格 汇总, e.g. Rakuten Travel's zh-cn attractions-tickets category).
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.
import { Fragment, type CSSProperties, type ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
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
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  attractionPrices,
  priceRows,
  priceSummary,
  PRICE_CSV_PATH,
  PRICE_GROUP_LABELS,
  PRICE_UPDATE_POLICY,
  PRICES,
  unpricedAttractions,
  type AttractionPrice,
  type PriceGroup,
} from "../../../../lib/attraction-prices";
import {
  localGroupLabel,
  localGuide,
  localPageText,
  localUpdatePolicy,
  localizePrice,
  localizeUnpriced,
  type LocalPrice,
} from "../../../../lib/attraction-prices-l10n";
import {
  attractionPricesSameTripPrep,
  attractionsHubSameTripPrep,
  fujiHakoneDayTour,
  ghibliParkTicket,
  hakoneFreepass,
  hakoneLoopBusTour,
  hiroshimaMiyajimaMultiCityDayTour,
  jrKansaiAreaPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  kyotoStayAreas,
  nikkoCulturalDayTourUrl,
  osakaAmazingPass,
  osakaStayAreas,
  shibuyaSkyTicketUrl,
  skytreeTicket,
  teamlabBorderlessTicketUrl,
  teamlabPlanetsTicketUrl,
  tokyoDisneyOneDayPassport,
  tokyoSharedAirportTransfer,
  tokyoSubwayTicket,
  tokyoTowerTicket,
  usjStudioPassUrl,
  whereToStayTokyoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { ghibliMuseumTicket } from "../../../../lib/klook-links-a35";
import { A35_TICKET_ROUTES } from "../../../../lib/a35-ticket-pages";
import { attractionArticles } from "../../../../lib/guides-attractions";
import { transportArticles } from "../../../../lib/guides-transport";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/japan-attraction-ticket-prices";
const EN_MARK = "（英文）";

const S = priceSummary;
const GROUP_ORDER: PriceGroup[] = ["views", "museums", "parks", "heritage", "passes"];
const ROW_COUNT = S.count;
const FRESH = attractionPrices.filter((p) => p.checked === S.lastChecked).length;
const REVISED_2026 = S.revisedIn(2026).sort((a, b) => (a.revisedOn! < b.revisedOn! ? -1 : 1));
const WITH_HISTORY = priceRows.filter((r) => r.previousChecked);

const yen = (n: number | null) => (n === null ? "—" : `¥${n.toLocaleString("en-US")}`);
const d = (iso: string | null) => (iso ? dateLabel(iso.length === 7 ? `${iso}-01` : iso, LOCALE) : "—");
const AS_OF = d(S.lastChecked);

/** Every record with its words in Simplified Chinese (figures are the English record's). */
const LOCAL: Record<string, LocalPrice> = Object.fromEntries(
  attractionPrices.map((p) => [p.id, localizePrice(p, LOCALE, priceRows.find((r) => r.id === p.id)?.previousAdult ?? null)]),
);
const nameOf = (id: string) => LOCAL[id]?.name ?? id;
const names = (list: { id: string }[]) => list.map((p) => nameOf(p.id)).join("、");
const POLICY = localUpdatePolicy(PRICE_UPDATE_POLICY, LOCALE);

const TICKET_COUNT_ROUNDED = `${Math.floor(ROW_COUNT / 10) * 10} 多张`;
const TITLE = `日本景点门票价格 2026：${TICKET_COUNT_ROUNDED}门票官方票价汇总`;
const H1 = `日本景点门票价格 2026：按城市比较 ${ROW_COUNT} 张门票`;
const DESC =
  "日本景点门票价格 2026：东京塔 ¥1,500、涩谷SKY ¥2,700、teamLab ¥3,400 起、USJ ¥8,400 起、迪士尼 ¥8,900 起，按城市汇总官方票价，并说明哪些景点要提前购票。";

const MAJOR_CHECKED = "2026-12-09";
const MAJOR_DATE = d(MAJOR_CHECKED);

const LINK: CSSProperties = { color: "var(--text)", fontWeight: 600 };
const ACCENT: CSSProperties = { color: "var(--accent)", fontWeight: 600 };
const muted: CSSProperties = { display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 };
const SOURCE_NOTE: CSSProperties = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" };
const BOTTOM_LINE: CSSProperties = { fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" };

/** A link to one of the site's guides: the zh-cn page when there is one, the English page (marked) otherwise. */
function Guide({ en, children, style, className }: { en: string; children: ReactNode; style?: CSSProperties; className?: string }) {
  const g = localGuide(en, LOCALE);
  return (
    <Link href={g.href} hrefLang={g.english ? "en" : undefined} style={style} className={className}>
      {children}
      {g.english ? EN_MARK : ""}
    </Link>
  );
}

const K = (url: string) => klookFor(url, LOCALE);

type MajorRow = {
  name: string;
  href: string;
  ticket: string;
  adult: string;
  bookAhead: string;
  sellsOut: string;
  sameDay: string;
  klookUrl: string;
  klookLabel: string;
};
const MAJOR_ROWS: MajorRow[] = [
  {
    name: "东京迪士尼乐园／迪士尼海洋",
    href: "/guides/attractions/tokyo-disney-tickets",
    ticket: "一日护照，可进入一个园区",
    adult: "按日期 ¥8,900–¥12,400",
    bookAhead: "需要。各日期的门票均提前 2 个月于日本时间 14:00 开售",
    sellsOut: "可能售罄。热门日期会售罄，最高票价 ¥12,400 的日期是 2026 年 12 月 12 日、19 日、25 日和 26 日",
    sameDay: "不能。入口不售票",
    klookUrl: K(tokyoDisneyOneDayPassport.url),
    klookLabel: "迪士尼一日护照",
  },
  {
    name: "日本环球影城",
    href: "/guides/attractions/usj-tickets-express-pass",
    ticket: "一日 Studio Pass",
    adult: "按日期 ¥8,400–¥11,900",
    bookAhead: "需要。只售指定日期票，大约提前 2 个月开售",
    sellsOut: "2026 年 12 月 11–12 日和 25–30 日为 ¥11,900。快速通行证会先售罄",
    sameDay: "不能。只售指定日期票",
    klookUrl: K(usjStudioPassUrl),
    klookLabel: "USJ Studio Pass",
  },
  {
    name: "吉卜力公园",
    href: "/guides/attractions/ghibli-park-tickets",
    ticket: "O-Sanpo Day Pass Standard",
    adult: "平日 ¥3,300／周末 ¥3,800",
    bookAhead: "需要。每月 10 日日本时间 14:00 开售两个月后整月的门票",
    sellsOut: "会。每次开售后，各日期的门票都会售罄",
    sameDay: "不能。园内不售票",
    klookUrl: K(ghibliParkTicket.url),
    klookLabel: "吉卜力公园门票",
  },
  {
    name: "吉卜力美术馆（三鹰）",
    href: "/guides/attractions/ghibli-museum-tickets",
    ticket: "指定日期与入场时间的门票",
    adult: "¥1,000",
    bookAhead: "需要。Lawson Ticket 每月 10 日日本时间 10:00 开售下个月的门票",
    sellsOut: "会",
    sameDay: "不能。美术馆不售票",
    klookUrl: K(ghibliMuseumTicket.url),
    klookLabel: "吉卜力美术馆门票",
  },
  {
    name: "teamLab Planets TOKYO",
    href: "/guides/attractions/teamlab-planets-tickets",
    ticket: "指定日期与入场时段",
    adult: "¥3,800 起（按日期浮动）",
    bookAhead: "需要。出行日期确定后就买",
    sellsOut: "可能售罄。teamLab 也说明入场时段可能售罄",
    sameDay: "仅在网上仍有剩余名额时可购票，现场不售票",
    klookUrl: K(teamlabPlanetsTicketUrl),
    klookLabel: "teamLab Planets 门票",
  },
  {
    name: "teamLab 无界",
    href: "/guides/attractions/teamlab-borderless-tickets",
    ticket: "指定日期与入场时段",
    adult: "¥3,400 起（按日期浮动）",
    bookAhead: "需要。出行日期确定后就买",
    sellsOut: "可能售罄。teamLab 也说明入场时段可能售罄",
    sameDay: "未售罄时可以买。现场购票贵 ¥200",
    klookUrl: K(teamlabBorderlessTicketUrl),
    klookLabel: "teamLab 无界门票",
  },
  {
    name: "涩谷SKY",
    href: "/guides/attractions/shibuya-sky-tickets",
    ticket: "每 20 分钟一个入场时段",
    adult: "网上 15:00 前 ¥2,700／15:00 起 ¥3,400",
    bookAhead: "日落时段需要。每个日期提前两周于日本时间 00:00 开售",
    sellsOut: "日落时段最先售罄，其他时段通常不会售罄",
    sameDay: "现场售票柜台 ¥3,000／¥3,700。网上售罄后现场也买不到",
    klookUrl: K(shibuyaSkyTicketUrl),
    klookLabel: "涩谷SKY 门票",
  },
  {
    name: "东京晴空塔",
    href: "/guides/attractions/tokyo-skytree-tickets",
    ticket: "350 米观景台（天望甲板）",
    adult: "¥1,800 起",
    bookAhead: "可选。网上购票可省去售票柜台加收的 ¥500",
    sellsOut: "很少售罄",
    sameDay: "可以。4 楼售票柜台加收 ¥500",
    klookUrl: K(skytreeTicket.url),
    klookLabel: "东京晴空塔门票",
  },
  {
    name: "东京塔",
    href: "/guides/attractions/tokyo-tower-tickets",
    ticket: "Main Deck（主观景台，150 米）",
    adult: "¥1,500（Top Deck Tour 网上 ¥3,300／现场 ¥3,500）",
    bookAhead: "不需要。可直接入场，开放到 23:00",
    sellsOut: "不会",
    sameDay: "可以。Main Deck 现场购票同样是 ¥1,500",
    klookUrl: K(tokyoTowerTicket.url),
    klookLabel: "东京塔门票",
  },
];

/** 「出发前要订的」：英文版的四张卡片，链接到 Klook 简体中文页面。 */
const BOOK_BEFORE_CARDS: KlookSameDayCard[] = [
  {
    label: "富士山、箱根一日游",
    kind: "一日游 · 东京出发",
    ctaLabel: "查看富士山、箱根一日游 →",
    url: K(fujiHakoneDayTour.url),
    why: "和迪士尼、teamLab 一样按日期销售，可以和上面的指定日期门票一起订好。",
  },
  {
    label: "东京地铁通票（24／48／72 小时）",
    kind: "通票 · 东京地铁",
    ctaLabel: "查看东京地铁通票 →",
    url: K(tokyoSubwayTicket.url),
    why: "涩谷SKY、晴空塔、东京塔和两家 teamLab 之间都乘东京Metro 或都营地铁往来，这张通票可乘坐两家公司的全部线路。",
  },
  {
    label: "大阪周游卡（1 日／2 日）",
    kind: "通票 · 大阪",
    ctaLabel: "查看大阪周游卡 →",
    url: K(osakaAmazingPass.url),
    why: "包含大阪城、梅田蓝天大厦和游船，并可乘坐地铁。不含 USJ，所以适合在大阪的另一天使用。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "手机上网",
    ctaLabel: "查看 Klook eSIM →",
    url: K(klookEsim.url),
    why: "迪士尼、USJ、吉卜力公园和 teamLab 的门票都要在入口用手机出示二维码，所以从抵达日本当天起就需要能上网。",
  },
];

/** 网上与现场票价。第一行是结论（2026-12-09 各官方网站）。 */
const ONLINE_VS_GATE = [
  { name: "涩谷SKY（成人）", online: "¥2,700／¥3,400", gate: "¥3,000／¥3,700", diff: "网上便宜 ¥300（15:00 前／15:00 起）" },
  { name: "东京晴空塔（350 米观景台）", online: "¥1,800 起", gate: "网上票价 + ¥500", diff: "网上便宜 ¥500" },
  { name: "teamLab 无界", online: "¥3,400 起", gate: "网上票价 + ¥200", diff: "网上便宜 ¥200" },
  { name: "东京塔 Top Deck Tour", online: "¥3,300", gate: "¥3,500", diff: "网上便宜 ¥200" },
  { name: "东京塔 Main Deck", online: "¥1,500", gate: "¥1,500", diff: "票价相同" },
  { name: "东京迪士尼、USJ、吉卜力公园、teamLab Planets", online: "指定日期票", gate: "入口不售票", diff: "必须在网上购票方可入场" },
];

const MAJOR_SOURCES = [
  { label: "tokyodisneyresort.jp", url: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { label: "store.usj.co.jp（价格日历）", url: "https://store.usj.co.jp/ja/jp/c/ticket" },
  { label: "ghibli-park.jp", url: "https://ghibli-park.jp/en/ticket/" },
  { label: "ghibli-museum.jp", url: "https://www.ghibli-museum.jp/en/tickets/" },
  { label: "teamlab.art（Planets）", url: "https://www.teamlab.art/e/planets/" },
  { label: "teamlab.art（无界）", url: "https://www.teamlab.art/e/borderless-azabudai/" },
  { label: "shibuya-scramble-square.com", url: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { label: "tokyo-skytree.jp", url: "https://en.tokyo-skytree.jp/ticket/" },
  { label: "tokyotower.co.jp", url: "https://www.tokyotower.co.jp/fee/" },
];

/** 需要提前购票吗？第一行是结论。 */
const PREBOOK_ROWS = [
  {
    answer: "需要，出发前购票",
    which: "东京迪士尼乐园与迪士尼海洋、日本环球影城、吉卜力公园、吉卜力美术馆、teamLab Planets",
    why: "入口不售票，或只售指定日期票。没有当天的门票就不能入场。",
  },
  {
    answer: "需要，如果你想要特定时段",
    which: "日落时段的涩谷SKY、teamLab 无界、teamLab Biovortex 京都",
    why: "运营方说明这些指定时段门票可能售罄，京都的门票在周末和节假日尤其容易售罄。只有尚有剩余时段时才能买到当日票。",
  },
  {
    answer: "可选：网上更便宜",
    which: "东京晴空塔（售票柜台加收 ¥500）、涩谷SKY（网上便宜 ¥300）",
    why: "有当日票，但在现场售票柜台购买更贵。",
  },
  {
    answer: "不需要：直接入场",
    which: "东京塔 Main Deck，以及下方各表中的大部分寺院、城堡、庭园和博物馆",
    why: "现场票价相同，也不用指定入场时段。",
  },
];

const ANSWER = `我们在各运营方的官方网站核实了 ${ROW_COUNT} 个日本景点的官方门票价格（其中 ${FRESH} 个核实于 ${AS_OF}）。在 ${S.paidCount} 个收费景点中，成人最低票价的中位数是 ${yen(S.medianAdultYen)}；${S.mustBook.length} 个景点必须在抵达日本前购票，${S.freeCount} 个景点免费。`;
const CITE = `Japan Travel Kit，“日本景点门票价格 2026”，https://www.japan-travel-kit.com${ROUTE}（官方票价核实于 ${d(S.firstChecked)}至${AS_OF}）。`;

/** 通票与单独购票的比较。票价与核实日期与英文版相同。 */
const PASS_ROWS = [
  {
    pass: "东京地铁通票",
    href: "/guides/attractions/tokyo-subway-ticket",
    covers: "从首次使用起，可不限次数乘坐东京Metro 和都营地铁的全部线路。不能乘坐 JR，所以不含山手线。",
    breakEven:
      "东京Metro 成人票价每次 ¥178–¥324，因此 24 小时券要在有效时间内乘坐 5 到 6 次以上才划算。72 小时券平均每天约 ¥667，只坐 4 次短途就已经划算。",
    price: "成人 24／48／72 小时 ¥1,000／¥1,500／¥2,000",
    source: "tokyometro.jp，2026 年 10 月 19 日核实",
    url: K(tokyoSubwayTicket.url),
    cta: "查看地铁通票 →",
  },
  {
    pass: "大阪周游卡",
    href: "/guides/attractions/osaka-attractions-pass",
    covers:
      "可不限次数乘坐 Osaka Metro、市营公交车和大阪市内的私铁，并可免费进入约 40 个设施，包括大阪城、梅田蓝天大厦空中庭园观景台、通天阁、HEP FIVE 摩天轮和游船。不含日本环球影城和海游馆。",
    breakEven:
      "去三个收费设施就划算。大阪城（¥1,200）、15:00 前的梅田蓝天大厦（¥2,000）和道顿堀游船 Tombori River Cruise（¥2,000）的现场票价合计 ¥5,200，高于 ¥3,500 的通票。如果只去天守阁和御座船（¥3,000）这类较便宜的两处，要加上乘坐地铁的费用才接近通票的价格。",
    price: "¥3,500（1 日）／¥5,000（2 日），所有年龄同价",
    source: "osaka-amazing-pass.com/en，2026 年 11 月 9 日核实",
    url: K(osakaAmazingPass.url),
    cta: "查看大阪周游卡 →",
  },
  {
    pass: "箱根周游券",
    href: "/guides/attractions/hakone-free-pass",
    covers:
      "包含小田急线往返，以及箱根环线上的 8 种交通工具（登山电车、登山缆车、空中缆车、芦之湖游船和指定巴士）。浪漫特快指定席另加 ¥1,200，没有 1 日券。",
    breakEven:
      "走完整条箱根环线就很划算。仅空中缆车就要 ¥2,000，芦之湖游船 ¥1,200；小田急公布的比较显示，同一条箱根路线经 JR 前往要 ¥9,200，用周游券是 ¥7,100。只坐两段短途则不划算。",
    price: "新宿出发 ¥7,100（2 日）／¥7,500（3 日），小田原出发 ¥6,000／¥6,400",
    source: "odakyu-global.com、hakonenavi.jp，2026 年 10 月 25 日核实",
    url: K(hakoneFreepass.url),
    cta: "查看箱根周游券 →",
  },
  {
    pass: "WEST QR 关西地区铁路周游券",
    href: "/guides/attractions/kansai-area-pass",
    covers:
      "可不限次数乘坐大阪、京都、神户、奈良、姬路一带的 JR 西日本普通、快速、新快速列车，以及从关西机场出发的 HARUKA 自由席，并可乘坐 HARUKA 指定席 2 次。不能乘坐地铁、市营公交车、私铁和新干线。",
    breakEven:
      "是否划算主要看机场这一段。自 2026 年 11 月 1 日起，前往京都的 HARUKA 优惠单程票为 ¥2,700，与 1 日券同价，所以当天其他 JR 乘车都是额外的收益。",
    price: "成人 ¥2,700（1 日）至 ¥6,700（4 日），儿童半价",
    source: "westjr.co.jp，2026 年 10 月 25 日核实",
    url: K(jrKansaiAreaPass.url),
    cta: "查看关西周游券 →",
  },
];

/** 一日游与直接购票的比较。不写团费（与英文版相同）。 */
const TOUR_ROWS = [
  {
    title: "富士山、箱根一日游",
    covers:
      "从东京出发，一天内游览富士山五合目、箱根的火山地带和芦之湖。五合目不收门票，所以你订的是巴士，而这正是乘火车和山区巴士最难安排的部分。",
    url: K(fujiHakoneDayTour.url),
    cta: "查看富士山、箱根一日游 →",
  },
  {
    title: "箱根大涌谷、芦之湖、箱根神社巴士游",
    covers:
      "由导游带领走箱根环线，行程包含空中缆车和海盗船游船。这两段单独购买分别是 ¥2,000 和 ¥1,200，也正是箱根周游券存在的原因。",
    url: K(hakoneLoopBusTour.url),
    cta: "查看箱根一日游 →",
  },
  {
    title: "京都、奈良一日游：清水寺、伏见稻荷大社、奈良公园",
    covers:
      "从大阪或京都出发，乘巴士一天游览清水寺、伏见稻荷大社和奈良公园。奈良公园和小鹿无论哪种方式都免费；东大寺大佛殿的 ¥800 是上方大阪表中各行程是否包含不一致的费用，请在预订前确认包含项目。",
    url: K(kyotoNaraKiyomizuTour.url),
    cta: "查看京都、奈良一日游 →",
  },
  {
    title: "广岛、宫岛一日游（广岛、京都、大阪出发）",
    covers:
      "由导游带领一天游览严岛神社和和平纪念公园，从广岛、京都或大阪出发。门票本身不贵，神社 ¥300、资料馆 ¥200，所以你实际购买的是长途火车和前往宫岛的渡轮。",
    url: K(hiroshimaMiyajimaMultiCityDayTour.url),
    cta: "查看宫岛一日游 →",
  },
  {
    title: "东京出发日光一日游",
    covers:
      "一天内游览东照宫、华严瀑布和中禅寺湖。东照宫的成人门票 ¥1,600 列在上方东京表中；参加一日游，就不必自己安排沿伊吕波山道上山的巴士。",
    url: K(nikkoCulturalDayTourUrl),
    cta: "查看日光一日游 →",
  },
];

/** 购票前先确定的三件事。 */
const BEFORE_BOOKING = [
  {
    title: "先选住宿区域，再选入场时段",
    body:
      "购买指定时段门票后，必须确保能够按时到达。teamLab 按 30 分钟一个时段售票，涩谷SKY 售罄的是日落时段。我们的住宿区域攻略按经过各区域的线路进行比较：",
    links: [
      { href: "/guides/attractions/where-to-stay-in-tokyo", label: "东京住宿区域" },
      { href: "/guides/attractions/where-to-stay-in-osaka", label: "大阪" },
      { href: "/guides/attractions/where-to-stay-in-kyoto", label: "京都" },
    ],
    klook: [
      { label: "新宿酒店", url: K(whereToStayTokyoAreas[0].url) },
      { label: "难波酒店", url: K(osakaStayAreas[1].url) },
      { label: "京都站酒店", url: K(kyotoStayAreas[0].url) },
    ],
  },
  {
    title: "确定从机场进市区的方式",
    body: "抵达日本当天的门票最容易因行程安排而无法使用。哪班火车或巴士适合你的抵达时间，请看我们的",
    links: [{ href: "/guides/transport/tokyo-airport-transfer", label: "东京机场交通攻略" }],
    klook: [{ label: "拼车接送：成田或羽田 → 东京", url: K(tokyoSharedAirportTransfer.url) }],
  },
  {
    title: "出示二维码之前，先准备好手机上网",
    body:
      "这一页的门票几乎都是手机上的二维码，两家 teamLab 现场完全不售票。因此，手机上网不仅是为了方便，也是使用这些门票所必需的。",
    links: [{ href: "/guides/esim/best-esim-japan", label: "日本eSIM推荐" }],
    klook: [{ label: "Klook 日本 eSIM", url: K(klookEsim.url) }],
  },
];

/** 按城市分表（与英文版相同的地区划分）。 */
type CityKey = "tokyo" | "osaka" | "kyoto" | "other";
const CITY_TABLES: { key: CityKey; label: string; h2: string; areas: string[] | null }[] = [
  {
    key: "tokyo",
    label: "东京",
    h2: "东京景点门票价格（含箱根、镰仓、日光、富士山）",
    areas: ["Tokyo", "Chiba", "Kanagawa", "Tochigi", "Yamanashi", "Yamanashi / Shizuoka"],
  },
  { key: "osaka", label: "大阪", h2: "大阪景点门票价格（含神户、姬路、奈良）", areas: ["Osaka", "Hyogo", "Nara"] },
  { key: "kyoto", label: "京都", h2: "京都景点门票价格", areas: ["Kyoto"] },
  { key: "other", label: "日本其他地区", h2: "日本其他地区景点门票价格", areas: null },
];
const NAMED_AREAS = CITY_TABLES.flatMap((c) => c.areas ?? []);
const BOOKING_ORDER: Record<string, number> = { Required: 0, Advised: 1, "Not needed": 2 };
const BOOKING_LABEL: Record<string, string> = { Required: "必须提前购票", Advised: "建议提前购票", "Not needed": "不需要" };
const SAME_DAY_LABEL: Record<string, string> = { Yes: "有", No: "不售", Limited: "有限" };

function cityRows(city: (typeof CITY_TABLES)[number]): AttractionPrice[] {
  return attractionPrices
    .filter((p) => (city.areas ? city.areas.includes(p.area) : !NAMED_AREAS.includes(p.area)))
    .sort(
      (a, b) =>
        (BOOKING_ORDER[a.booking] ?? 3) - (BOOKING_ORDER[b.booking] ?? 3) ||
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

const ROW_TICKET_PAGE: Record<string, string> = {
  ghibliMuseum: "/guides/attractions/ghibli-museum-tickets",
  sunshineAquarium: "/guides/attractions/sunshine-aquarium-tickets",
  sumidaAquarium: "/guides/attractions/sumida-aquarium-tickets",
  tokyoNationalMuseum: "/guides/attractions/tokyo-national-museum-tickets",
  hakoneOpenAirMuseum: "/guides/attractions/hakone-open-air-museum-tickets",
  kyotoRailwayMuseum: "/guides/attractions/kyoto-railway-museum-tickets",
  toeiKyotoStudioPark: "/guides/attractions/toei-kyoto-studio-park-tickets",
  shiroiKoibitoPark: "/guides/attractions/shiroi-koibito-park-tickets",
  nijoCastle: "/guides/attractions/nijo-castle-tickets",
  kenrokuen: "/guides/attractions/kenrokuen-garden-tickets",
  kumamotoCastle: "/guides/attractions/kumamoto-castle-tickets",
  asahiyamaZoo: "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
  mtFujiPass: "/guides/transport/mt-fuji-pass",
};
const rowGuide = (p: AttractionPrice) => ROW_TICKET_PAGE[p.id] ?? p.href;

const A35_ARTICLES = (() => {
  const byHref = new Map([...attractionArticles, ...transportArticles].map((a) => [a.href, a]));
  return A35_TICKET_ROUTES.map((href) => byHref.get(href)).filter((a): a is NonNullable<typeof a> => Boolean(a));
})();
const LINKED_FROM_ROWS = new Set(attractionPrices.map(rowGuide).filter(Boolean));
const shortTitle = (title: string) => title.split(/ 20\d\d|:| \(/)[0].trim();
function a35ForCity(key: CityKey) {
  return A35_ARTICLES.filter((a) => (key === "other" ? !["tokyo", "osaka", "kyoto"].includes(a.city) : a.city === key)).filter(
    (a) => !LINKED_FROM_ROWS.has(a.href),
  );
}
const A35_EXTRA_COUNT = CITY_TABLES.reduce((n, c) => n + a35ForCity(c.key).length, 0);

/** 东京一日观光费用（金额与英文版相同）。 */
const TOKYO_DAYS = [
  {
    day: "以免费景点为主的一天",
    plan: "东京都厅观景台（免费）、新宿御苑 ¥500、东京国立博物馆 ¥1,000、东京地铁通票 24 小时 ¥1,000",
    total: "¥2,500",
  },
  {
    day: "观景塔与水族馆",
    plan: "东京晴空塔 ¥1,800 起、墨田水族馆 ¥2,700、东京塔 ¥1,500、地铁 24 小时 ¥1,000",
    total: "¥7,000 起",
  },
  {
    day: "teamLab 与涩谷SKY",
    plan: "teamLab Planets ¥3,800 起、涩谷SKY 15:00 前 ¥2,700（日落时段 ¥3,400）、地铁 24 小时 ¥1,000",
    total: "¥7,500 起（日落时段 ¥8,200）",
  },
  {
    day: "东京迪士尼一日游",
    plan: "东京迪士尼乐园或迪士尼海洋一日护照，按日期定价",
    total: "¥8,900–¥12,400（仅门票）",
  },
];

function groupRange(group: PriceGroup): string {
  const mins = priceRows.filter((r) => r.group === group && r.adultMinYen).map((r) => r.adultMinYen as number);
  if (!mins.length) return "免费";
  const sorted = [...mins].sort((a, b) => a - b);
  const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : Math.round((sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2);
  return `${yen(sorted[0])}–${yen(sorted[sorted.length - 1])}（中位数 ${yen(mid)}）`;
}

const sanrioAdult = LOCAL.sanrioPuroland?.adult ?? PRICES.sanrioPuroland.adult;

const faqItems: FaqItem[] = [
  {
    q: "2026 年日本景点门票多少钱？",
    a: `主要门票的成人票价在 ¥1,500 到 ¥12,400 之间：东京塔 ¥1,500，东京晴空塔 ¥1,800 起，涩谷SKY 15:00 前网上 ¥2,700，吉卜力公园平日 ¥3,300，teamLab 无界 ¥3,400 起，teamLab Planets ¥3,800 起，日本环球影城一日 Studio Pass 按日期 ¥8,400–¥11,900，东京迪士尼乐园或迪士尼海洋一日护照按日期 ¥8,900–¥12,400（官方网站，${MAJOR_DATE}核实）。本页完整表格中的 ${S.paidCount} 个收费景点，成人最低票价的中位数是 ${yen(S.medianAdultYen)}，均在各运营方官方网站核实（最近核实日期 ${AS_OF}）。最便宜的是${names(S.cheapestPaid)}（${yen(S.minPaidYen)}），起价最高的是${names(S.dearest)}（${yen(S.maxPaidYen)}${S.dearest[0]?.pricing === "variable" ? " 起，按日期定价" : ""}）。按类型分：${GROUP_ORDER.map((g) => `${localGroupLabel(g, PRICE_GROUP_LABELS[g].label, LOCALE)} ${groupRange(g)}`).join("；")}。有 ${S.freeCount} 个景点完全免费，许多公立博物馆、动物园、庭园和城堡对儿童免费。`,
  },
  {
    q: "哪些日本景点需要提前购票？",
    a: "最有名的景点中有五个必须在抵达日本前购票：东京迪士尼乐园与迪士尼海洋（提前两个月于日本时间 14:00 开售）、日本环球影城、吉卜力公园（每月 10 日日本时间 14:00 开售）、吉卜力美术馆和 teamLab Planets。这些景点只售指定日期或时段的门票，入口不售票。teamLab 无界现场购票贵 ¥200，出行日期确定后就值得购票；涩谷SKY 只有日落时段需要提前两周购票；东京晴空塔提前买便宜 ¥500。东京塔和大部分寺院、城堡、庭园、博物馆都可以在现场以相同票价直接入场。",
  },
  {
    q: "在东京观光一天要花多少钱？",
    a: "门票加上 ¥1,000 的东京地铁通票 24 小时券，以免费景点为主的一天（东京都厅观景台、新宿御苑 ¥500、东京国立博物馆 ¥1,000）约 ¥2,500；安排 teamLab Planets（¥3,800 起）和涩谷SKY（¥2,700，日落时段 ¥3,400）等收费景点的一天是 ¥7,000 到 ¥8,200。在东京迪士尼游玩一天，仅一日护照就需 ¥8,900–¥12,400。以上不含餐饮、住宿和前往舞滨的车费。",
  },
  {
    q: "哪些日本景点的门票会售罄？",
    a: "有三类。涩谷SKY 的日落时段在每个日期提前两周于日本时间 00:00 开售后最先售罄。teamLab 的指定时段门票，teamLab 自己也说明可能售罄，Biovortex 京都在周末和节假日尤其容易售罄。吉卜力方面，吉卜力公园每月 10 日日本时间 14:00 开售两个月后整月的门票，吉卜力美术馆现场不售票。东京迪士尼和日本环球影城只售指定日期票，迪士尼入口也不售票，所以买到你那一天的门票就等于能入场。东京塔和东京晴空塔有当日票。",
  },
  {
    q: "日本景点门票需要提前买吗？",
    a: `大型景点需要。东京迪士尼乐园与迪士尼海洋、日本环球影城、吉卜力公园、吉卜力美术馆和 teamLab Planets 只售指定日期票或入口不售票，请在出发前购票。涩谷SKY 只有日落时段需要提前购票，东京晴空塔提前买便宜 ¥500。本页 ${ROW_COUNT} 个景点中，有 ${S.mustBook.length} 个只售必须在抵达前购买的指定日期或时段门票：${names(S.mustBook)}。${S.noSameDay.length ? `${names(S.noSameDay)}入口完全不售当日票。` : ""}另有 ${attractionPrices.filter((p) => p.booking === "Advised").length} 个因为时段会售罄或网上更便宜而值得提前购票，其余 ${S.noBooking.length} 个可以直接入场。日本环球影城也只售指定日期的 Studio Pass，官方商店日历上的票价按日期为 ¥8,400–¥11,900。`,
  },
  {
    q: "2026 年哪些日本景点涨价了？",
    a: `本表中有 ${REVISED_2026.length} 个景点在官方网站公布了 2026 年的票价调整：${REVISED_2026.map((r) => `${nameOf(r.id)}（${LOCAL[r.id]?.revised?.note ?? r.revisionNote}，${d(r.revisedOn)}起）`).join("；")}。本表只列出运营方自己公布的调整。`,
  },
  {
    q: "景点门票在网上买更便宜吗？",
    a: `有时候便宜，每张便宜 ¥100 到 ¥500。涩谷SKY 网上 ${PRICES.shibuyaSky.adult}，现场售票柜台 ${PRICES.shibuyaSky.atDoor}（15:00 前／15:00 起）；东京晴空塔的售票柜台加收 ¥500；teamLab 无界和东京塔 Top Deck Tour 现场贵 ¥200。箱根雕刻之森美术馆网上便宜 ¥200，松本城的电子门票比纸质门票便宜 ¥100。东京塔 Main Deck 无论哪种方式都是 ${PRICES.tokyoTower.adult}，大部分寺院和博物馆没有单独的网上票价。东京迪士尼、USJ、吉卜力公园和 teamLab Planets 不是网上更便宜，而是只能在网上购票。`,
  },
  {
    q: "在日本买通票和单独买门票，哪个更便宜？",
    a: "要看是哪种通票，下方通票比较中的四种都能清楚算出是否划算。东京地铁通票只用于交通，东京Metro 票价每次 ¥178 到 ¥324，¥1,000 的 24 小时券要在有效时间内乘坐 5 到 6 次以上才划算。¥3,500 的大阪周游卡直接和门票比较：大阪城（¥1,200）、梅田蓝天大厦（¥2,000）和道顿堀游船 Tombori River Cruise（¥2,000）的现场票价合计 ¥5,200，但不含日本环球影城和海游馆。¥7,100 的箱根周游券 2 日券，走完整条箱根环线就划算，仅空中缆车单程就要 ¥2,000。WEST QR 关西地区铁路周游券是否划算要看是否乘坐机场线。在行程较少的日子买通票，几乎都不划算。",
  },
  {
    q: "为什么同一张日本门票会显示不同价格？",
    a: `因为本页 ${ROW_COUNT} 个景点中有 ${S.variable.length} 个按日期或时段定价，不是固定票价。表中列出的是这些景点的票价范围或最低价格。三丽鸥彩虹乐园一日护照是 ${sanrioAdult}，乐高乐园日本和富士急乐园在不同日期相差数千日元，涩谷SKY 从 15:00 起更贵。对于这类门票，把参观日期改一天，比在不同购票渠道之间比价更省钱。`,
  },
  {
    q: "日本景点有儿童票吗？",
    a: "几乎都有，但年龄划分因设施而异，表中的儿童栏列出了各设施的年龄划分。寺院和博物馆通常按小学生和初中生划分，观景台大约从 4 到 6 岁起收费，主题乐园则把十几岁的青少年单独划分。许多公共设施对初中生及以下免费（例如新宿御苑、江户东京博物馆、和平纪念资料馆、名古屋城和旭山动物园），东京国立博物馆以及自 2026 年 3 月起的姬路城对未满 18 岁者全部免费。大阪周游卡没有儿童券。",
  },
  {
    q: "本页的票价有多新？可以转载使用吗？",
    a: `每一行都有核实票价的日期和官方页面链接。${ROW_COUNT} 个景点中有 ${FRESH} 个于 ${AS_OF}核实；其余景点因当天无法读取运营方页面，保留最近一次官方核实的数值，并注明了这一点。${POLICY} 完整表格以 CC BY 4.0 许可提供免费 CSV，使用时请注明本页网址和核实日期。`,
  },
];

/** FAQPage 收录本页要回答的五个问题（与英文版相同的五个）。 */
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[6], faqItems[3], faqItems[2]];

const MUST_BOOK_NAMES = names(S.mustBook);

const BOOK_SAME_DAY_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "新宿站周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    why: "迪士尼、吉卜力和 teamLab 的门票一买就确定了日期，所以当晚的住宿也是要配合日期预订的一项。",
  },
  {
    label: "富士山、箱根一日游",
    ctaLabel: "查看富士山、箱根一日游 →",
    why: "富士山和箱根巴士游和指定时段门票一样按日期销售，可以同时预订。",
  },
  {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看东京地铁通票 →",
    why: "东京的涩谷SKY、晴空塔、东京塔和两家 teamLab 之间都乘地铁往来，72 小时券可乘坐东京Metro 和都营地铁的全部线路。",
  },
  {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "在大阪可用于大阪城、梅田蓝天大厦、游船和地铁。不含日本环球影城，需要另外购票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "在网上买的迪士尼、吉卜力公园、teamLab 和 USJ 门票都要在入口用手机打开二维码，所以从抵达日本当天起就需要能上网。",
  },
];
const sameDayItems: KlookTripPrepItem[] = attractionPricesSameTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, BOOK_SAME_DAY_COPY[i]),
);

const TRIP_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "富士山、箱根一日游",
    ctaLabel: "查看富士山、箱根一日游 →",
    why: "东京：富士山和箱根巴士游和上面的指定时段门票一样按日期销售，可以一起预订。",
  },
  {
    label: "京都、奈良一日游：清水寺、伏见稻荷大社、奈良公园",
    ctaLabel: "查看京都、奈良一日游 →",
    why: "京都与大阪：一天游览清水寺、伏见稻荷大社和奈良公园，适合安排在 USJ 前后的关西行程中。",
  },
  {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "大阪：可用于当天的大阪景点和市内交通。不含日本环球影城，需要另外购票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "在网上买的指定时段门票以电子门票或二维码发送，要在入口用手机打开，所以从抵达日本当天起就需要能上网。",
  },
];
const tripItems: KlookTripPrepItem[] = attractionsHubSameTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_COPY[i]));

const NEXT_STEP = [
  {
    kind: "东京出发一日游",
    title: "富士山、箱根一日游",
    why: "乘巴士一天游览富士山五合目、箱根和芦之湖。按日期销售，请先确认出行日期。",
    cta: "查看一日游 →",
    href: K(fujiHakoneDayTour.url),
  },
  {
    kind: "东京门票",
    title: "东京晴空塔门票",
    why: "350 米观景台的指定时段门票，也可以在同一个商品页面选择 350 米与 450 米观景台的套票。",
    cta: "查看晴空塔门票 →",
    href: K(skytreeTicket.url),
  },
  {
    kind: "东京住宿",
    title: `${HOTEL_AREAS.shinjuku.name["zh-cn"]}周边酒店`,
    why: HOTEL_AREAS.shinjuku.feature["zh-cn"],
    cta: "在 Klook 查看酒店 →",
    href: hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE),
  },
  {
    kind: "大阪住宿",
    title: `${HOTEL_AREAS.namba.name["zh-cn"]}周边酒店`,
    why: "适合 USJ 日和使用大阪周游卡的日子入住，位于御堂筋线上，也是从关西机场出发的南海 Rapi:t 的终点站。",
    cta: "在 Klook 查看酒店 →",
    href: hotelAreaUrl(HOTEL_AREAS.namba, LOCALE),
  },
];

/** 表格中的一行。没有数值的栏目留空，不做推测。 */
function PriceRow({ price }: { price: AttractionPrice }) {
  const row = priceRows.find((r) => r.id === price.id)!;
  const L = LOCAL[price.id];
  const guide = rowGuide(price);
  return (
    <tr>
      <td className={styles.tdProvider}>
        {guide ? (
          <Guide en={guide} style={LINK}>
            {L.name}
          </Guide>
        ) : (
          <strong>{L.name}</strong>
        )}
        <span style={{ ...muted, fontSize: "0.78rem" }}>
          {L.ticket} · {L.area}
        </span>
      </td>
      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
        {L.adult}
        {L.atDoor && <span style={muted}>现场 {L.atDoor}</span>}
        {price.pricing === "variable" && <span style={muted}>按日期、时段浮动</span>}
      </td>
      <td className={styles.tdPrice} style={{ fontWeight: 500 }}>
        {L.child ?? ""}
        {L.childAges && <span style={muted}>{L.childAges}</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        {price.sameDay ? <strong>{SAME_DAY_LABEL[price.sameDay] ?? price.sameDay}</strong> : <span style={{ color: "var(--text-muted)" }}>未公布</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        <strong>{BOOKING_LABEL[price.booking] ?? price.booking}</strong>
        {L.bookingNote && <span style={{ ...muted, fontSize: "0.78rem" }}>{L.bookingNote}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>{L.hours ?? ""}</td>
      <td style={{ fontSize: "0.8rem" }}>
        <span style={{ whiteSpace: "nowrap" }}>{d(price.checked)}</span>
        <a href={price.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ ...muted, textDecoration: "underline" }}>
          {L.localSource}
        </a>
        {L.revised && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            票价调整 {d(L.revised.date)}：{L.revised.note}
          </span>
        )}
        {row.changedOn && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            {d(row.previousChecked)}后有变动（{L.previousAdultLocal}）
          </span>
        )}
        {L.note && <span style={muted}>{L.note}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>
        {guide && (
          <Guide en={guide} style={{ ...LINK, display: "block" }}>
            查查看攻略 →
          </Guide>
        )}
        {L.klook && (
          <KlookLink
            href={K(L.klook.url)}
            target="_blank"
            rel={KLOOK_REL}
            style={{ ...ACCENT, display: "block", marginTop: "0.3rem" }}
          >
            {L.klook.label} →
          </KlookLink>
        )}
      </td>
    </tr>
  );
}

function PassComparison() {
  return (
    <section id="pass-or-single-tickets" className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>通票或单独购票</span>
      <h2 className={styles.sectionTitle}>该买城市通票，还是单独买门票？</h2>
      <p className={styles.bodyText}>
        只有当通票能抵掉你本来就要付费的项目时才划算。下面四种通票中有三种，取决于你一天内是否会去两个收费设施，或乘坐 5 次短途地铁。在行程较少的日子，或主要去通票不包含的景点时，通票比单独购票更贵。
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["通票", "适用范围", "是否划算", "官方票价", "购买"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PASS_ROWS.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>
                    <Guide en={row.href} style={LINK}>
                      {row.pass}
                    </Guide>
                  </td>
                  <td style={{ fontSize: "0.86rem" }}>{row.covers}</td>
                  <td style={{ fontSize: "0.86rem" }}>{row.breakEven}</td>
                  <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>
                    {row.price}
                    <span style={muted}>{row.source}</span>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                      {row.cta}
                    </KlookLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        通票价格和用于比较的票价都是各运营方的官方价格，核实日期列在票价栏中。购买栏链接到 Klook，Klook 支付给我们的佣金不会让你多付任何费用。Klook 的价格按日期变动，因此这里不列出。
      </p>
    </section>
  );
}

function DayTours() {
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>一日游或门票</span>
      <h2 className={styles.sectionTitle}>参加一日游比自己买门票便宜吗？</h2>
      <p className={styles.bodyText}>
        只看门票的话，不便宜，但这不是合适的比较方式。上方各城市表中的寺院、神社和城堡门票是 ¥300 到 ¥2,500，任何导游团都不会比这更便宜。一日游替你解决的是门票以外的部分：从东京出发的巴士座位、渡轮或山区巴士，以及不参团就要换乘四次、反复查时刻表的一整天行程安排。
      </p>
      <p className={styles.bodyText}>
        所以挑选一日游时，要看包含项目，而不是价格。寺院门票是包含在团费里还是当天另付，各行程不同，东大寺大佛殿的 ¥800 是上方城市表中最明显的例子。¥2,000 的箱根空中缆车和 ¥1,200 的芦之湖游船这类路线上的收费区段是否包含，也各不相同。包含这些费用的行程，提供的就不只是交通接送。
      </p>
      <ul className={styles.pickList}>
        {TOUR_ROWS.map((tour) => (
          <li key={tour.url}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{tour.title}</strong>：{tour.covers}{" "}
              <KlookLink href={tour.url} target="_blank" rel={KLOOK_REL} style={{ ...ACCENT, whiteSpace: "nowrap" }}>
                {tour.cta}
              </KlookLink>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        以上链接到 Klook，Klook 支付给我们的佣金不会让你多付任何费用。每行内容是商品页面上写明的包含项目，价格和可预订名额以 Klook 为准，请用你的出行日期确认。
      </p>
    </section>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "日本景点门票价格" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnJapanAttractionTicketPricesPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>{ANSWER}</p>
          <div className={styles.heroBadges}>
            {[`${ROW_COUNT} 个景点`, "只列官方票价", `核实至 ${AS_OF}`, "免费 CSV"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <p className={styles.bodyText} style={{ fontSize: "1.02rem" }}>
          2026 年日本主要景点门票的成人票价在 ¥1,500 到 ¥12,400 之间，从东京塔（¥1,500）到东京迪士尼乐园或迪士尼海洋一日护照（按日期 ¥8,900–¥12,400），均于 {MAJOR_DATE}在各运营方官方网站核实。东京晴空塔 ¥1,800 起，涩谷SKY ¥2,700（15:00 起 ¥3,400），吉卜力公园平日 ¥3,300，teamLab 无界 ¥3,400 起，teamLab Planets ¥3,800 起，日本环球影城一日 Studio Pass 按日期 ¥8,400–¥11,900。东京迪士尼、USJ、吉卜力公园、吉卜力美术馆和 teamLab Planets 这五个景点都只售指定日期票，必须在出发前购票。teamLab 无界和涩谷SKY 日落时段在出行日期确定后就应购票，东京塔和晴空塔当天买也可以。下面把 {ROW_COUNT} 个官方票价按东京、大阪、京都和日本其他地区分开比较，并在各城市下方另外链接 {A35_EXTRA_COUNT} 个单独的门票页面。整趟旅行的花费，请看{" "}
          <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>日本旅行预算</Guide>和{" "}
          <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>东京旅行费用</Guide>攻略。
        </p>

        <Disclosure />

        {/* 主要门票 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>主要门票</span>
          <h2 className={styles.sectionTitle}>2026 年日本景点门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从东京塔 ¥1,500 到 USJ Studio Pass ¥8,400–¥11,900、东京迪士尼一日护照 ¥8,900–¥12,400，观景台和 teamLab 在两者之间，为 ¥1,800–¥3,800。比票价更影响行程安排的是以下三个购票问题：是否需要提前购票、是否会售罄、当天是否可以现场购票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点", "成人（官方）", "提前购票？", "会售罄吗？", "有当日票？", "购票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={BOTTOM_LINE}>
                      <strong>
                        建议：大多数旅客需要提前购票的是东京迪士尼、日本环球影城、吉卜力公园、吉卜力美术馆和 teamLab Planets。
                      </strong>{" "}
                      这五个景点的入口都不售票。teamLab 无界和涩谷SKY 日落时段在出行日期确定后购票，东京塔和晴空塔当天购票即可。
                    </td>
                  </tr>
                  {MAJOR_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>
                        <Guide en={row.href} style={LINK}>
                          {row.name}
                        </Guide>
                        <span style={muted}>{row.ticket}</span>
                      </td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bookAhead}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sellsOut}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        <KlookLink href={row.klookUrl} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          在 Klook 查看{row.klookLabel} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>最近核实日期：{MAJOR_DATE}</strong>（吉卜力公园和吉卜力美术馆的购票规则分别于 2026 年 11 月 29 日和 2026 年 11 月 11 日核实）。迪士尼为 2026 年 12 月 9 日至 2027 年 3 月 6 日、USJ 为 2026 年 12 月 9 日至 2027 年 2 月 9 日的票价范围，均取自各乐园的官方价格日历。官方页面：{" "}
            {MAJOR_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "、"}
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {s.label}
                </a>
              </span>
            ))}
            。票价为运营方的官方价格。购票栏链接到 Klook，Klook 支付给我们的佣金不会让你多付任何费用。Klook 的价格按日期变动，因此这里不列出。这些门票在哪个购票渠道买，我们在{" "}
            <Guide en="/guides/attractions/klook-vs-kkday-japan" className={tools.inlineLink}>Klook 与 KKday 比较</Guide>
            中做了比较。其他景点请看下方的完整表格和{" "}
            <Guide en="/guides/attractions" className={tools.inlineLink}>需要提前购票的景点汇总</Guide>。
          </p>
        </section>

        <KlookSameDayCards
          heading="出发前要订的：门票确定日期后，当天的其他安排"
          cards={BOOK_BEFORE_CARDS}
          footnote={
            <>
              通票与单独购票的比较，请看下方{" "}
              <a href="#pass-or-single-tickets" className={tools.inlineLink}>该买城市通票，还是单独买门票？</a>
              ；地铁通票本身请看{" "}
              <Guide en="/guides/attractions/tokyo-subway-ticket" className={tools.inlineLink}>东京地铁通票攻略</Guide>。
            </>
          }
        />

        {/* 下一步：英文版 <NextStepCards />（lib/next-step.ts）的简体中文版 */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>同一趟旅行可一起预订：一日游、门票、住宿</h2>
          <p className={styles.bodyText}>上面的表格列出了每张门票的价格。下面是同一趟旅行中经常和门票一起预订的项目。</p>
          <div className={styles.sameDayGrid}>
            {NEXT_STEP.map((card) => (
              <KlookLink key={card.href} href={card.href} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上链接到 Klook，Klook 支付给我们的佣金不会让你多付任何费用。价格和可预订名额以 Klook 为准，请在商品页面选择出行日期确认。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否提前购票</span>
          <h2 className={styles.sectionTitle}>哪些日本景点需要提前购票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            东京迪士尼、日本环球影城、吉卜力公园、吉卜力美术馆和 teamLab Planets 需要，请在出发前购票。观景台只有在你想要日落时段或想省去售票柜台加收的费用时才需要提前购票，大部分寺院、城堡和博物馆都可以直接入场。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["提前购票？", "相关景点", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PREBOOK_ROWS.map((row, i) => (
                    <tr key={row.answer}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.answer}</strong> : row.answer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.which}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>最近核实日期：{MAJOR_DATE}</strong>，依据与上表相同的官方页面（teamLab Biovortex 京都：{" "}
            <a href="https://art.team-lab.cn/en/e/kyoto" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamLab 京都页面
            </a>
            ，2026 年 11 月 11 日）。各门票的开售时间请看各自的攻略：{" "}
            <Guide en="/guides/attractions/shibuya-sky-tickets" className={tools.inlineLink}>涩谷SKY</Guide>、{" "}
            <Guide en="/guides/attractions/ghibli-park-tickets" className={tools.inlineLink}>吉卜力公园</Guide>、{" "}
            <Guide en="/guides/attractions/tokyo-disney-tickets" className={tools.inlineLink}>东京迪士尼门票</Guide>、{" "}
            <Guide en="/guides/attractions/usj-tickets-express-pass" className={tools.inlineLink}>USJ</Guide>。练马的华纳兄弟哈利·波特影城只在公布的截止日期前出售指定日期与时段的门票，安排当天行程前请先查看{" "}
            <Guide en="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={tools.inlineLink}>东京哈利波特影城门票</Guide>。
          </p>
        </section>

        <section id="online-vs-gate" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>网上或现场</span>
          <h2 className={styles.sectionTitle}>景点门票在网上买更便宜吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            有时候便宜，每张便宜 ¥200 到 ¥500。东京晴空塔的售票柜台加收 ¥500，涩谷SKY 现场售票柜台贵 ¥300，teamLab 无界和东京塔 Top Deck Tour 现场贵 ¥200。东京迪士尼、USJ、吉卜力公园和 teamLab Planets 不是网上更便宜，而是只能在网上购票；东京塔 Main Deck 无论哪种方式都是 ¥1,500。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["门票", "网上（官方）", "现场售票柜台", "差价"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={BOTTOM_LINE}>
                      <strong>建议：网上购票最多只省 ¥200 到 ¥500，更重要的是买到想要的入场时段。</strong>
                    </td>
                  </tr>
                  {ONLINE_VS_GATE.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.online}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.gate}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>最近核实日期：{MAJOR_DATE}</strong>，依据{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              shibuya-scramble-square.com
            </a>
            、{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyo-skytree.jp
            </a>
            、{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamlab.art
            </a>
            、{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyotower.co.jp
            </a>
            。其他公布现场票价的景点，在下方完整表格中一并列出了现场票价。
          </p>
        </section>

        <KlookTripPrep
          label="同一天预订"
          heading="和门票同一天要预订的项目"
          intro="上面的门票确定了你的出行日期。下面是同一天的其他安排中，可以在出发前在网上预订的项目。"
          items={sameDayItems}
          headingLevel={3}
        />

        <section id="tokyo-sightseeing-day-cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>东京一日</span>
          <h2 className={styles.sectionTitle}>在东京观光一天要花多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            根据安排的收费景点数量，门票加上地铁 24 小时券，每人约 ¥2,500 到 ¥8,200。在东京迪士尼游玩一天，仅一日护照就需 ¥8,900–¥12,400。餐饮和住宿另计，我们在{" "}
            <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>东京旅行费用</Guide>攻略中做了合计。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["一日行程", "门票（成人，官方）", "门票 + 地铁"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={BOTTOM_LINE}>
                      <strong>建议：以免费景点为主的一天预算 ¥2,500，安排收费景点的一天预算 ¥7,000 到 ¥8,200。</strong>{" "}
                      东京地铁通票 24 小时券（¥1,000）可在景点之间乘坐东京Metro 和都营地铁的全部线路。
                    </td>
                  </tr>
                  {TOKYO_DAYS.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider}>{row.day}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>最近核实日期：{MAJOR_DATE}</strong>（东京塔、东京晴空塔、teamLab、涩谷SKY、东京迪士尼；官方页面列在上方门票表下方）。东京都厅观景台、新宿御苑、东京国立博物馆、墨田水族馆和东京地铁通票，在下方东京表中各有核实日期和官方链接。整趟旅行请看{" "}
            <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>日本旅行预算</Guide>。{" "}
            <KlookLink href={K(tokyoSubwayTicket.url)} target="_blank" rel={KLOOK_REL} style={ACCENT}>
              在 Klook 查看东京地铁通票 →
            </KlookLink>
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>简短回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>已核实的官方票价</p>
                <p className={styles.verdictStatValue}>{ROW_COUNT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人票价中位数（{S.paidCount} 个收费景点）</p>
                <p className={styles.verdictStatValue}>{yen(S.medianAdultYen)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>必须提前购票</p>
                <p className={styles.verdictStatValue}>{S.mustBook.length}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2026 年官方涨价</p>
                <p className={styles.verdictStatValue}>{REVISED_2026.length}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>总结：</strong>日本的景点大多可以直接入场。下方 {ROW_COUNT} 个景点中，只售需提前购买的指定日期或时段门票的只有 {S.mustBook.length} 个（{MUST_BOOK_NAMES}）。有 {S.variable.length} 个按日期或时段定价，所以表中的金额是最低价格或票价范围。最便宜的收费门票是{names(S.cheapestPaid)}（{yen(S.minPaidYen)}），起价最高的是{names(S.dearest)}（{yen(S.maxPaidYen)}）。各门票的开售日期和时间请看{" "}
              <Guide en="/guides/attractions" style={LINK}>
                日本景点门票：需要提前购票的景点
              </Guide>
              。
            </p>
          </div>
        </div>

        <KlookTripPrep
          label="同一趟旅行预订"
          heading="和门票一起预订的一日游、通票与上网"
          intro="如果你要购买上面提到的只能提前购买的门票，下面是同一趟旅行中可以在出发前在网上预订的项目。"
          items={tripItems}
          headingLevel={3}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价调整</span>
          <h2 className={styles.sectionTitle}>2026 年日本景点门票涨价</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            本表中有 {REVISED_2026.length} 个景点在官方网站公布了 2026 年的票价调整。这里只列出运营方公布的调整；公告中没有写明调整前金额的，我们不做推测，并如实注明。{AS_OF}之后的日期是已公布但尚未实施的调整。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点", "实施日期", "调整内容", "目前成人票价", "出处"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REVISED_2026.map((r) => {
                    const L = LOCAL[r.id];
                    return (
                      <tr key={r.id}>
                        <td className={styles.tdProvider}>
                          {r.href ? (
                            <Guide en={r.href} style={LINK}>
                              {L.name}
                            </Guide>
                          ) : (
                            <strong>{L.name}</strong>
                          )}
                          <span style={muted}>{L.area}</span>
                        </td>
                        <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
                          {d(r.revisedOn)}
                          {r.revisedOn! > S.lastChecked! && <span style={muted}>已公布，尚未实施</span>}
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>{L.revised?.note ?? r.revisionNote}</td>
                        <td className={styles.tdPrice}>{L.adult}</td>
                        <td style={{ fontSize: "0.8rem" }}>
                          <a href={r.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                            {L.localSource}
                          </a>
                          <span style={muted}>{d(r.checked)}核实</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            与之前的核实数值相比，有 {WITH_HISTORY.length} 个景点有本站以前的核实记录，{" "}
            {S.changed.length === 0
              ? `在 ${AS_OF}的核实中没有发生变动。上述涨价已反映在攻略中，或将在之后实施。`
              : `其中 ${S.changed.length} 个（${names(S.changed)}）有变动，表中标为「有变动」。`}{" "}
            运营方仍在公布的往年调整（箱根空中缆车 2025 年 10 月，大阪城与松本城 2025 年 4 月，春日大社 2024 年 10 月）列在下方各行中。
          </p>
        </section>

        <div className={styles.verdictBox} style={{ marginTop: "1.5rem" }}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>购票之前</span>
          </div>
          <div className={styles.verdictBody}>
            <ul className={styles.pickList}>
              {BEFORE_BOOKING.map((item) => (
                <li key={item.title}>
                  <span className={styles.proIcon}>▸</span>
                  <span>
                    <strong>{item.title}</strong>：{item.body}{" "}
                    {item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && "、"}
                        <Guide en={link.href} style={LINK}>
                          {link.label} →
                        </Guide>
                      </span>
                    ))}
                    {"。"}
                    {item.klook.map((product, i) => (
                      <span key={product.url}>
                        {i > 0 && "、"}
                        <KlookLink href={product.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          {product.label} →
                        </KlookLink>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0.75rem 0 0" }}>
              这里的 Klook 链接是联盟链接，Klook 支付给我们的佣金不会让你多付任何费用。Klook 的价格按日期变动，因此这里不列出，请在商品页面选择你的出行日期后确认。
            </p>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>如何看表</span>
          <h2 className={styles.sectionTitle}>官方票价与各票价的核实日期</h2>
          <p className={styles.bodyText}>
            所有金额都是在运营方官方网站（景点运营机构、寺院或神社，以及负责管理公共设施的市、县政府）核实的官方票价，未采用第三方购票平台的价格。每一行都有核实日期和对应页面的链接。运营方没有公布或无法读取页面的栏位，我们不做推测，留空处理。在 {AS_OF}未能重新核实的 {ROW_COUNT - FRESH} 个景点，保留最近一次官方核实的数值，并注明了这一点。
          </p>
          <p className={styles.bodyText}>
            「成人」是一般成人门票。按日期定价的 {S.variable.length} 个景点，列出运营方公布的票价范围或最低价格；上方的中位数按每个收费景点的成人最低票价计算。「必须提前购票」表示运营方只提前出售指定日期或时段的门票，「建议提前购票」表示入场时段可能售罄或网上票价更便宜。
          </p>
        </section>

        {CITY_TABLES.map((city) => {
          const rows = cityRows(city);
          if (!rows.length) return null;
          const paid = rows.filter((r) => r.adultMinYen).map((r) => r.adultMinYen as number);
          const must = rows.filter((r) => r.booking === "Required");
          const free = rows.filter((r) => r.adultMinYen === 0 || r.adult === "Free");
          const more = a35ForCity(city.key);
          const mustList = must.map((p) => nameOf(p.id)).join("、");
          const cheapest = rows.filter((r) => r.adultMinYen === Math.min(...paid));
          const walkUp = rows.filter((r) => r.sameDay === "Yes").length;
          return (
            <Fragment key={city.key}>
              <section id={`${city.key}-ticket-prices`} className={styles.comparisonSection}>
                <span className={styles.sectionLabel}>{city.label} · {rows.length} 个景点</span>
                <h2 className={styles.sectionTitle}>{city.h2}</h2>
                <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                  共 {rows.length} 个官方票价{paid.length ? `，成人最低票价 ${yen(Math.min(...paid))}–${yen(Math.max(...paid))}` : ""}
                  {free.length ? `，${free.length} 个免费` : ""}。{" "}
                  {must.length
                    ? `${mustList}只售指定日期或时段门票，请在抵达前购票。`
                    : "没有必须在抵达前购票的景点。"}
                  {city.key === "osaka" && " 按日期定价、只售指定日期票的日本环球影城列在本页最上方的门票表中。"}
                </p>
                <div className={styles.tableWrap}>
                  <div className={styles.tableScroll}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {["景点", "成人（官方）", "儿童", "有当日票？", "提前购票？", "开放时间", "核实日期／出处", "链接"].map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={8} style={BOTTOM_LINE}>
                            <strong>
                              {city.label}建议：{must.length ? `${must.length} 个必须提前购票` : "没有必须提前购票的景点"}，{walkUp} 个出售当日票
                            </strong>
                            {cheapest.length > 0 && `。最便宜的收费门票是${names(cheapest)}（${yen(cheapest[0].adultMinYen)}）`}。
                            必须提前购票的景点排在前面。
                          </td>
                        </tr>
                        {rows.map((price) => (
                          <PriceRow key={price.id} price={price} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {more.length > 0 && (
                  <>
                    <p className={styles.bodyText} style={{ margin: "1.25rem 0 0.5rem", fontWeight: 600 }}>
                      {city.key === "other" ? "日本各地的其他门票与通票" : `${city.label}的其他门票与通票`}（各有单独页面）：
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "0.5rem 1.25rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      {more.map((a) => {
                        const t = localPageText(a.href, shortTitle(a.title), a.desc, LOCALE);
                        return (
                          <li key={a.href}>
                            <Guide en={a.href} style={LINK}>
                              {t.title}
                            </Guide>
                            <span style={muted}>{t.desc}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      这些页面的票价于 2026 年 11 月 27–28 日在各运营方官方网站核实，每个页面都有官方出处链接。
                    </p>
                  </>
                )}
              </section>
            </Fragment>
          );
        })}

        <PassComparison />
        <DayTours />

        <p className={styles.bodyText} style={{ fontSize: "0.85rem" }}>
          <strong>最近核实日期：{AS_OF}。</strong>{POLICY} 如果运营方在两次核实之间调整了票价，则本表中的相应票价已不再有效，请以运营方官网公布的价格为准。你可以通过每一行的日期和链接确认。
        </p>

        <BookingEsimCard lead="门票买好后，抵达日本前也请准备好手机上网。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>未列入表中</span>
          <h2 className={styles.sectionTitle}>已核实但没有可记录官方票价的景点</h2>
          <p className={styles.bodyText}>
            以下景点于 {AS_OF}在官方网站核实过，但我们没有用其他来源的金额填补，而是将其排除在表外。
          </p>
          <div className={styles.stepsList}>
            {unpricedAttractions.map((raw, i) => {
              const item = localizeUnpriced(raw, LOCALE);
              return (
                <div key={item.id} className={styles.stepCard}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div className={styles.stepBody}>
                    <p className={styles.stepTitle}>
                      {item.href ? (
                        <Guide en={item.href} style={{ color: "var(--text)" }}>
                          {item.name} →
                        </Guide>
                      ) : (
                        item.name
                      )}{" "}
                      <span style={{ fontWeight: 400, color: "var(--text-muted)", fontSize: "0.85rem" }}>
                        （{item.area}，{item.status === "closed" ? "已闭馆" : "无法读取页面"}）
                      </span>
                    </p>
                    <p className={styles.stepDesc}>
                      {item.reason}{" "}
                      <a href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                        官方页面
                      </a>
                    </p>
                  </div>
                </div>
              );
            })}
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>{unpricedAttractions.length + 1}</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>
                  <Guide en="/guides/attractions/sumo-tokyo-tickets" style={{ color: "var(--text)" }}>
                    相扑本场所门票 →
                  </Guide>
                </p>
                <p className={styles.stepDesc}>
                  座位票价因等级和比赛日期而异，官方发售也是按日程开始，而不是固定票价，因此无法列为单一门票价格。座位等级在攻略中说明。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>数据</span>
          <h2 className={styles.sectionTitle}>下载与引用数据</h2>
          <p className={styles.bodyText}>
            完整表格（所有景点、成人与儿童票价、年龄划分、现场票价、定价方式、购票规则、当日票、开放时间、已公布的调整、之前的核实数值、核实日期、出处网址）以免费 CSV 提供：{" "}
            <a href={PRICE_CSV_PATH} className={tools.inlineLink} download>
              japan-attraction-prices.csv
            </a>{" "}
            （{ROW_COUNT} 行，英文）。只要附上指向本页的链接，即可按照{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>{" "}
            许可再次使用。
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>引用本数据</strong>
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--paper-alt, #f6f5f2)",
              border: "1px solid var(--rule)",
              borderRadius: "var(--radius-sm)",
              padding: "0.8rem 1rem",
              fontSize: "0.85rem",
              userSelect: "all",
            }}
          >
            {CITE}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            简短摘要：{ANSWER}
          </p>
          <p className={styles.bodyText}>
            <strong>最近核实日期：{AS_OF}。</strong>{POLICY} 金额有变动的行会保留之前的核实数值作为记录，所以你可以在 CSV 的 previous_adult_price 和 changed_since_previous_check 两栏中看到什么在何时有变动。用同样方式整理的手机上网价格，请看{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>日本 eSIM 价格追踪</Guide>。
          </p>
        </section>

        <p className={styles.bodyText}>
          富士急乐园按日期定价，入园免费。一日通票与每次 ¥2,000 乘坐大型过山车的比较、含巴士的套票 Toku-Q Pack 以及完整的通票表格，请看{" "}
          <Guide en="/guides/attractions/fuji-q-highland-tickets">富士急乐园门票攻略</Guide>。
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions", title: "日本景点门票攻略（2026）：官方票价、预约方式与一日游" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "姬路城一日游（2026）：门票 ¥2,500，从大阪和京都出发的时间（英文）" },
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "冲绳美丽海水族馆门票 2026：票价、开放时间与交通（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/zh-cn/guides/attractions/tokyo-observation-decks", title: "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔比较" },
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
            { href: "/zh-cn/guides/attractions/osaka-attractions-pass", title: "大阪周游卡 2026：价格、免费景点与是否划算" },
            { href: "/about", title: "本站如何核实票价（英文）" },
          ]}
        />
      </div>
    </>
  );
}
