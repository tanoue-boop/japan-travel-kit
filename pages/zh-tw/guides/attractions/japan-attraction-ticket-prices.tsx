// 繁體中文 (zh-tw) edition of /guides/attractions/japan-attraction-ticket-prices (task jtk-20261208-TR03).
// Mirrors the English page block for block as of 2026-12-09 (the Dec 8 "03" rebuild): the same H2
// sections in the same order, the same tables (big tickets, advance booking, online vs counter, Tokyo
// day, 2026 increases, four city tables, passes), the same FAQ (five in FAQPage, eleven on the page) and
// the same Klook buttons. Every figure, date and source is the English page's: the city tables read
// data/attraction-prices.json through lib/attraction-prices-l10n.ts, which prints the current English
// wording for any record changed since it was translated, so no translated price can go stale.
// Nothing was re-checked or added for this edition and there are no first-hand claims.
// Structure copied from the ko edition (pages/ko/guides/attractions/japan-attraction-ticket-prices.tsx).
// Title term: 日本景點門票價格 — the wording Taiwan / Hong Kong Google results use for the query
// 日本景點門票 價格 (Rakuten Travel zh-tw attractions-tickets category, supertaste.tvbs.com.tw 342692
// "京都門票漲價"). Facility names follow the existing zh-tw pages (東京迪士尼, 日本環球影城, 吉卜力公園,
// 吉卜力美術館, teamLab Planets, teamLab 無界, 澀谷 SKY, 東京晴空塔, 東京鐵塔, 大阪周遊卡, 箱根周遊券, 東京地鐵券).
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

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/japan-attraction-ticket-prices";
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

/** Every record with its words in Traditional Chinese (figures are the English record's). */
const LOCAL: Record<string, LocalPrice> = Object.fromEntries(
  attractionPrices.map((p) => [p.id, localizePrice(p, LOCALE, priceRows.find((r) => r.id === p.id)?.previousAdult ?? null)]),
);
const nameOf = (id: string) => LOCAL[id]?.name ?? id;
const names = (list: { id: string }[]) => list.map((p) => nameOf(p.id)).join("、");
const POLICY = localUpdatePolicy(PRICE_UPDATE_POLICY, LOCALE);

const TICKET_COUNT_ROUNDED = `${Math.floor(ROW_COUNT / 10) * 10} 張以上`;
const TITLE = `日本景點門票價格 2026：${TICKET_COUNT_ROUNDED}門票官方票價比較`;
const H1 = `日本景點門票價格 2026：依城市比較 ${ROW_COUNT} 張門票`;
const DESC =
  "日本景點門票價格 2026：東京鐵塔 ¥1,500、澀谷 SKY ¥2,700、teamLab ¥3,400 起、環球影城 ¥8,400 起、迪士尼 ¥8,900 起，以及哪些要先購票。";

const MAJOR_CHECKED = "2026-12-09";
const MAJOR_DATE = d(MAJOR_CHECKED);

const LINK: CSSProperties = { color: "var(--text)", fontWeight: 600 };
const ACCENT: CSSProperties = { color: "var(--accent)", fontWeight: 600 };
const muted: CSSProperties = { display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 };
const SOURCE_NOTE: CSSProperties = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" };
const BOTTOM_LINE: CSSProperties = { fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" };

/** A link to one of the site's guides: the zh-tw page when there is one, the English page (marked) otherwise. */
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
    name: "東京迪士尼樂園／迪士尼海洋",
    href: "/guides/attractions/tokyo-disney-tickets",
    ticket: "一日護照，單一園區",
    adult: "依日期 ¥8,900–¥12,400",
    bookAhead: "需要：2 個月前的日本時間 14:00 開賣",
    sellsOut: "可能售罄：熱門日期會售罄，最高價 ¥12,400 的日期為 2026 年 12 月 12、19、25、26 日",
    sameDay: "無：園區入口不售票",
    klookUrl: K(tokyoDisneyOneDayPassport.url),
    klookLabel: "迪士尼一日護照",
  },
  {
    name: "日本環球影城",
    href: "/guides/attractions/usj-tickets-express-pass",
    ticket: "1 Day Studio Pass（一日影城入場券）",
    adult: "依日期 ¥8,400–¥11,900",
    bookAhead: "需要：只販售指定日期門票，約 2 個月前開賣",
    sellsOut: "2026 年 12 月 11–12 日與 25–30 日為 ¥11,900；快速通關會先售罄",
    sameDay: "無：只販售指定日期門票",
    klookUrl: K(usjStudioPassUrl),
    klookLabel: "環球影城 Studio Pass",
  },
  {
    name: "吉卜力公園",
    href: "/guides/attractions/ghibli-park-tickets",
    ticket: "大散步一日券 標準版（O-Sanpo Day Pass Standard）",
    adult: "平日 ¥3,300／週末 ¥3,800",
    bookAhead: "需要：每月 10 日日本時間 14:00 開賣 2 個月後整個月的門票",
    sellsOut: "會：每次開賣後日期陸續售罄",
    sameDay: "無：園內不售票",
    klookUrl: K(ghibliParkTicket.url),
    klookLabel: "吉卜力公園門票",
  },
  {
    name: "吉卜力美術館（三鷹）",
    href: "/guides/attractions/ghibli-museum-tickets",
    ticket: "指定日期與入場時間的門票",
    adult: "¥1,000",
    bookAhead: "需要：Lawson Ticket 每月 10 日日本時間 10:00 開賣次月門票",
    sellsOut: "會",
    sameDay: "無：館內不售票",
    klookUrl: K(ghibliMuseumTicket.url),
    klookLabel: "吉卜力美術館門票",
  },
  {
    name: "teamLab Planets TOKYO",
    href: "/guides/attractions/teamlab-planets-tickets",
    ticket: "指定日期與時段",
    adult: "¥3,800 起（浮動票價）",
    bookAhead: "需要：確定旅行日期後就購票",
    sellsOut: "可能售罄：teamLab 官方表示時段可能售罄",
    sameDay: "僅限線上購買，且需有剩餘時段；現場不售票",
    klookUrl: K(teamlabPlanetsTicketUrl),
    klookLabel: "teamLab Planets 門票",
  },
  {
    name: "teamLab 無界",
    href: "/guides/attractions/teamlab-borderless-tickets",
    ticket: "指定日期與時段",
    adult: "¥3,400 起（浮動票價）",
    bookAhead: "需要：確定旅行日期後就購票",
    sellsOut: "可能售罄：teamLab 官方表示時段可能售罄",
    sameDay: "尚未售罄時可購買，現場購票貴 ¥200",
    klookUrl: K(teamlabBorderlessTicketUrl),
    klookLabel: "teamLab 無界門票",
  },
  {
    name: "澀谷 SKY",
    href: "/guides/attractions/shibuya-sky-tickets",
    ticket: "每 20 分鐘一個入場時段",
    adult: "線上 15:00 前 ¥2,700／15:00 起 ¥3,400",
    bookAhead: "日落時段需要：入場日 2 週前的日本時間 00:00 開賣",
    sellsOut: "日落時段最先售罄，其他時段通常不會",
    sameDay: "售票櫃檯 ¥3,000／¥3,700；線上售罄後現場也不售票",
    klookUrl: K(shibuyaSkyTicketUrl),
    klookLabel: "澀谷 SKY 門票",
  },
  {
    name: "東京晴空塔",
    href: "/guides/attractions/tokyo-skytree-tickets",
    ticket: "天望甲板（Floor 350）",
    adult: "¥1,800 起",
    bookAhead: "可選：線上購票可省下售票櫃檯加收的 ¥500",
    sellsOut: "很少",
    sameDay: "有：4 樓售票櫃檯加收 ¥500",
    klookUrl: K(skytreeTicket.url),
    klookLabel: "晴空塔門票",
  },
  {
    name: "東京鐵塔",
    href: "/guides/attractions/tokyo-tower-tickets",
    ticket: "主展望台（Main Deck，150 公尺）",
    adult: "¥1,500（Top Deck Tour 線上 ¥3,300／售票櫃檯 ¥3,500）",
    bookAhead: "不需要：可直接前往，開放到 23:00",
    sellsOut: "不會",
    sameDay: "有：主展望台現場同樣 ¥1,500",
    klookUrl: K(tokyoTowerTicket.url),
    klookLabel: "東京鐵塔門票",
  },
];

/** 「出發前要預訂的項目」: the English page's four cards, on Klook's zh-TW path. */
const BOOK_BEFORE_CARDS: KlookSameDayCard[] = [
  {
    label: "富士山、箱根一日遊",
    kind: "一日遊｜東京出發",
    ctaLabel: "查看富士山、箱根一日遊 →",
    url: K(fujiHakoneDayTour.url),
    why: "和迪士尼、teamLab 一樣依日期販售，可以和上方的指定日期門票一起預訂。",
  },
  {
    label: "東京地鐵券（24／48／72 小時）",
    kind: "周遊卡｜東京地鐵",
    ctaLabel: "查看東京地鐵券 →",
    url: K(tokyoSubwayTicket.url),
    why: "澀谷 SKY、晴空塔、東京鐵塔與兩間 teamLab 之間都搭東京地下鐵或都營地下鐵移動，這張周遊卡可搭兩家公司全線。",
  },
  {
    label: "大阪周遊卡（1 日／2 日）",
    kind: "周遊卡｜大阪",
    ctaLabel: "查看大阪周遊卡 →",
    url: K(osakaAmazingPass.url),
    why: "含大阪城、梅田藍天大廈與遊船，也可搭地鐵。不含日本環球影城，適合用在大阪的另一天。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "行動數據",
    ctaLabel: "查看 Klook eSIM →",
    url: K(klookEsim.url),
    why: "迪士尼、環球影城、吉卜力公園與 teamLab 的門票都要在入口出示手機上的 QR Code，抵達當天起就需要行動數據。",
  },
];

/** 線上與現場票價。第一列為結論（2026-12-09 各官方網站）。 */
const ONLINE_VS_GATE = [
  { name: "澀谷 SKY（成人）", online: "¥2,700／¥3,400", gate: "¥3,000／¥3,700", diff: "線上便宜 ¥300（15:00 前／15:00 起）" },
  { name: "東京晴空塔（天望甲板 Floor 350）", online: "¥1,800 起", gate: "線上票價＋¥500", diff: "線上便宜 ¥500" },
  { name: "teamLab 無界", online: "¥3,400 起", gate: "線上票價＋¥200", diff: "線上便宜 ¥200" },
  { name: "東京鐵塔 Top Deck Tour", online: "¥3,300", gate: "¥3,500", diff: "線上便宜 ¥200" },
  { name: "東京鐵塔主展望台", online: "¥1,500", gate: "¥1,500", diff: "同價" },
  { name: "東京迪士尼、環球影城、吉卜力公園、teamLab Planets", online: "指定日期門票", gate: "入口不售票", diff: "只能線上購票入場" },
];

const MAJOR_SOURCES = [
  { label: "tokyodisneyresort.jp", url: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { label: "store.usj.co.jp（票價日曆）", url: "https://store.usj.co.jp/ja/jp/c/ticket" },
  { label: "ghibli-park.jp", url: "https://ghibli-park.jp/en/ticket/" },
  { label: "ghibli-museum.jp", url: "https://www.ghibli-museum.jp/en/tickets/" },
  { label: "teamlab.art（Planets）", url: "https://www.teamlab.art/e/planets/" },
  { label: "teamlab.art（無界）", url: "https://www.teamlab.art/e/borderless-azabudai/" },
  { label: "shibuya-scramble-square.com", url: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { label: "tokyo-skytree.jp", url: "https://en.tokyo-skytree.jp/ticket/" },
  { label: "tokyotower.co.jp", url: "https://www.tokyotower.co.jp/fee/" },
];

/** 需要事先購票嗎？第一列為結論。 */
const PREBOOK_ROWS = [
  {
    answer: "需要，出發前購票",
    which: "東京迪士尼樂園與迪士尼海洋、日本環球影城、吉卜力公園、吉卜力美術館、teamLab Planets",
    why: "入口不售票，或只販售指定日期門票。未持有參觀當日的門票就無法入場。",
  },
  {
    answer: "需要，若想要特定時段",
    which: "澀谷 SKY 日落時段、teamLab 無界、teamLab Biovortex 京都",
    why: "營運單位表示指定時段的門票可能售罄，京都場館在週末與假日尤其如此。當日票只在還有剩餘時段時才買得到。",
  },
  {
    answer: "可選：線上較便宜",
    which: "東京晴空塔（售票櫃檯加收 ¥500）、澀谷 SKY（線上便宜 ¥300）",
    why: "有販售當日票，但在售票櫃檯購買較貴。",
  },
  {
    answer: "不需要：直接前往",
    which: "東京鐵塔主展望台，以及下方表格中大部分的寺院、城堡、庭園與博物館",
    why: "現場同價，也不需指定入場時段。",
  },
];

const ANSWER = `本頁在各營運單位的官方網站確認了 ${ROW_COUNT} 處日本景點的官方門票價格（其中 ${FRESH} 處於 ${AS_OF} 確認）。在 ${S.paidCount} 處付費景點中，成人最低票價的中位數為 ${yen(S.medianAdultYen)}；${S.mustBook.length} 處須事先購票，${S.freeCount} 處免費。`;
const CITE = `Japan Travel Kit, "日本景點門票價格 2026", https://www.japan-travel-kit.com${ROUTE}（官方票價確認期間 ${d(S.firstChecked)}–${AS_OF}）。`;

/** 周遊卡與單張門票比較。票價與確認日期與英文版相同。 */
const PASS_ROWS = [
  {
    pass: "東京地鐵券",
    href: "/guides/attractions/tokyo-subway-ticket",
    covers: "自第一次使用起，可不限次數搭乘東京地下鐵與都營地下鐵全線。完全不能搭 JR，因此不含山手線。",
    breakEven:
      "東京地下鐵成人票價每次 ¥178–¥324，24 小時券須在有效期限內搭 5–6 次以上才划算。72 小時券每天約 ¥667，搭 4 次短程就划算。",
    price: "成人 24／48／72 小時 ¥1,000／¥1,500／¥2,000",
    source: "tokyometro.jp，2026 年 10 月 19 日確認",
    url: K(tokyoSubwayTicket.url),
    cta: "查看東京地鐵券 →",
  },
  {
    pass: "大阪周遊卡",
    href: "/guides/attractions/osaka-attractions-pass",
    covers:
      "可不限次數搭乘大阪地鐵、市營巴士與大阪市內的私鐵，並免費進入約 40 處設施，包括大阪城、梅田藍天大廈展望台、通天閣、HEP FIVE 摩天輪與遊船。不含日本環球影城與海遊館。",
    breakEven:
      "去 3 處收費設施就划算。大阪城（¥1,200）、15:00 前的梅田藍天大廈（¥2,000）與道頓堀遊船（¥2,000）現場票價合計 ¥5,200，比 ¥3,500 的周遊卡貴。若只去天守閣與御座船（¥3,000）這類較便宜的兩處設施，要把地鐵車資算進去才接近周遊卡的價格。",
    price: "¥3,500（1 日）／¥5,000（2 日），所有年齡同價",
    source: "osaka-amazing-pass.com/en，2026 年 11 月 9 日確認",
    url: K(osakaAmazingPass.url),
    cta: "查看大阪周遊卡 →",
  },
  {
    pass: "箱根周遊券",
    href: "/guides/attractions/hakone-free-pass",
    covers:
      "含小田急線來回，以及箱根環狀路線上的 8 種交通工具（登山電車、登山纜車、空中纜車、蘆之湖遊覽船與指定巴士）。浪漫特快指定席另加 ¥1,200，且沒有 1 日券。",
    breakEven:
      "繞完整條環狀路線就很划算：光是空中纜車就要 ¥2,000、遊覽船 ¥1,200，小田急官方公布的比較中，同一條箱根路線搭 JR 為 ¥9,200，使用周遊券為 ¥7,100。只搭兩段短程則不划算。",
    price: "新宿出發 ¥7,100（2 日）／¥7,500（3 日），小田原出發 ¥6,000／¥6,400",
    source: "odakyu-global.com、hakonenavi.jp，2026 年 10 月 25 日確認",
    url: K(hakoneFreepass.url),
    cta: "查看箱根周遊券 →",
  },
  {
    pass: "WEST QR 關西地區鐵路周遊券",
    href: "/guides/attractions/kansai-area-pass",
    covers:
      "可不限次數搭乘大阪、京都、神戶、奈良、姬路周邊的 JR 西日本普通、快速、新快速列車，以及從關西機場出發的 HARUKA 自由席，另可搭乘 2 次 HARUKA 指定席。不能搭地鐵、市區巴士、私鐵與新幹線。",
    breakEven:
      "是否划算主要取決於機場路段。自 2026 年 11 月 1 日起，往京都的 HARUKA 優惠單程車票為 ¥2,700，正好等於 1 日券的價格，當天其他 JR 車程等於不用另付車資。",
    price: "成人 ¥2,700（1 日）–¥6,700（4 日），兒童半價",
    source: "westjr.co.jp，2026 年 10 月 25 日確認",
    url: K(jrKansaiAreaPass.url),
    cta: "查看關西地區周遊券 →",
  },
];

/** 一日遊與自行購票比較。不列出行程價格（與英文版相同）。 */
const TOUR_ROWS = [
  {
    title: "富士山、箱根一日遊",
    covers:
      "從東京出發，一天內遊覽富士山五合目、箱根火山地帶與蘆之湖。五合目不收門票，預訂的其實是巴士，而這段正是搭火車與登山巴士最難安排的部分。",
    url: K(fujiHakoneDayTour.url),
    cta: "查看富士山、箱根一日遊 →",
  },
  {
    title: "箱根大涌谷、蘆之湖、箱根神社巴士一日遊",
    covers:
      "由導遊帶領走完箱根環狀路線，含空中纜車與海盜觀光船。這兩段單獨購買分別為 ¥2,000 與 ¥1,200，這也是購買箱根周遊券的理由。",
    url: K(hakoneLoopBusTour.url),
    cta: "查看箱根一日遊 →",
  },
  {
    title: "京都、奈良一日遊：清水寺、伏見稻荷、奈良公園",
    covers:
      "從大阪或京都出發，搭巴士一天遊覽清水寺、伏見稻荷與奈良公園。奈良公園可免費入園，觀賞鹿群也不用付費；東大寺大佛殿的 ¥800 列在上方大阪表格中，各行程是否包含這筆費用不同，預訂前請先確認包含項目。",
    url: K(kyotoNaraKiyomizuTour.url),
    cta: "查看京都、奈良一日遊 →",
  },
  {
    title: "廣島、宮島一日遊（廣島、京都、大阪出發）",
    covers:
      "由導遊帶領，一天參觀嚴島神社與和平紀念公園，從廣島、京都或大阪出發。門票本身不高（神社 ¥300、資料館 ¥200），實際預訂的是長程鐵路與往宮島的渡輪。",
    url: K(hiroshimaMiyajimaMultiCityDayTour.url),
    cta: "查看宮島一日遊 →",
  },
  {
    title: "東京出發日光一日遊",
    covers:
      "一天遊覽東照宮、華嚴瀑布與中禪寺湖。東照宮成人門票 ¥1,600 列在上方東京表格中；參加行程就不必自己安排爬上伊呂波山道的巴士。",
    url: K(nikkoCulturalDayTourUrl),
    cta: "查看日光一日遊 →",
  },
];

/** 購票前先決定的三件事。 */
const BEFORE_BOOKING = [
  {
    title: "先決定住宿區域，再選入場時段",
    body:
      "購買指定時段的門票後，必須能準時抵達。teamLab 以 30 分鐘為單位販售入場時段，澀谷 SKY 的日落時段會售罄。住宿區域攻略依各區經過的路線比較：",
    links: [
      { href: "/guides/attractions/where-to-stay-in-tokyo", label: "東京住宿區域" },
      { href: "/guides/attractions/where-to-stay-in-osaka", label: "大阪" },
      { href: "/guides/attractions/where-to-stay-in-kyoto", label: "京都" },
    ],
    klook: [
      { label: "新宿飯店", url: K(whereToStayTokyoAreas[0].url) },
      { label: "難波飯店", url: K(osakaStayAreas[1].url) },
      { label: "京都車站飯店", url: K(kyotoStayAreas[0].url) },
    ],
  },
  {
    title: "先確定從機場進市區的方式",
    body: "若把指定日期的門票排在抵達當天，最容易因無法準時抵達而白白浪費。哪班列車或巴士適合您的抵達時間，請看",
    links: [{ href: "/guides/transport/tokyo-airport-transfer", label: "東京機場交通攻略" }],
    klook: [{ label: "共乘接送：成田或羽田 → 東京", url: K(tokyoSharedAirportTransfer.url) }],
  },
  {
    title: "出示 QR Code 前先準備好行動數據",
    body:
      "本頁的門票幾乎都是手機上的 QR Code，兩間 teamLab 現場完全不售票。因此行動數據不只是為了方便，也是使用門票的必要條件。",
    links: [{ href: "/guides/esim/best-esim-japan", label: "日本 eSIM 推薦" }],
    klook: [{ label: "Klook 日本 eSIM", url: K(klookEsim.url) }],
  },
];

/** 依城市分的表格（與英文版相同的地區劃分）。 */
type CityKey = "tokyo" | "osaka" | "kyoto" | "other";
const CITY_TABLES: { key: CityKey; label: string; h2: string; areas: string[] | null }[] = [
  {
    key: "tokyo",
    label: "東京",
    h2: "東京景點門票價格（含箱根、鎌倉、日光、富士山）",
    areas: ["Tokyo", "Chiba", "Kanagawa", "Tochigi", "Yamanashi", "Yamanashi / Shizuoka"],
  },
  { key: "osaka", label: "大阪", h2: "大阪景點門票價格（含神戶、姬路、奈良）", areas: ["Osaka", "Hyogo", "Nara"] },
  { key: "kyoto", label: "京都", h2: "京都景點門票價格", areas: ["Kyoto"] },
  { key: "other", label: "日本其他地區", h2: "日本其他地區景點門票價格", areas: null },
];
const NAMED_AREAS = CITY_TABLES.flatMap((c) => c.areas ?? []);
const BOOKING_ORDER: Record<string, number> = { Required: 0, Advised: 1, "Not needed": 2 };
const BOOKING_LABEL: Record<string, string> = { Required: "必須事先購票", Advised: "建議事先購票", "Not needed": "不需要" };
const SAME_DAY_LABEL: Record<string, string> = { Yes: "有", No: "無", Limited: "有限" };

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

/** 東京一天觀光的花費（與英文版相同的金額）。 */
const TOKYO_DAYS = [
  {
    day: "以免費景點為主的一天",
    plan: "東京都廳展望室（免費）、新宿御苑 ¥500、東京國立博物館 ¥1,000、東京地鐵券 24 小時 ¥1,000",
    total: "¥2,500",
  },
  {
    day: "鐵塔與水族館",
    plan: "東京晴空塔 ¥1,800 起、墨田水族館 ¥2,700、東京鐵塔 ¥1,500、地鐵 24 小時 ¥1,000",
    total: "¥7,000 起",
  },
  {
    day: "teamLab 與澀谷 SKY",
    plan: "teamLab Planets ¥3,800 起、澀谷 SKY 15:00 前 ¥2,700（日落時段 ¥3,400）、地鐵 24 小時 ¥1,000",
    total: "¥7,500 起（日落時段 ¥8,200）",
  },
  {
    day: "東京迪士尼的一天",
    plan: "東京迪士尼樂園或迪士尼海洋一日護照，依日期票價",
    total: "¥8,900–¥12,400（僅門票）",
  },
];

function groupRange(group: PriceGroup): string {
  const mins = priceRows.filter((r) => r.group === group && r.adultMinYen).map((r) => r.adultMinYen as number);
  if (!mins.length) return "免費";
  const sorted = [...mins].sort((a, b) => a - b);
  const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : Math.round((sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2);
  return `${yen(sorted[0])}–${yen(sorted[sorted.length - 1])}（中位數 ${yen(mid)}）`;
}

const sanrioAdult = LOCAL.sanrioPuroland?.adult ?? PRICES.sanrioPuroland.adult;

const faqItems: FaqItem[] = [
  {
    q: "2026 年日本景點門票多少錢？",
    a: `主要門票的成人票價為 ¥1,500–¥12,400：東京鐵塔 ¥1,500、東京晴空塔 ¥1,800 起、澀谷 SKY 15:00 前線上 ¥2,700、吉卜力公園平日 ¥3,300、teamLab 無界 ¥3,400 起、teamLab Planets ¥3,800 起，日本環球影城 1 Day Studio Pass 依日期 ¥8,400–¥11,900，東京迪士尼樂園或迪士尼海洋一日護照依日期 ¥8,900–¥12,400（官方網站，${MAJOR_DATE} 確認）。本頁完整表格中收費的 ${S.paidCount} 處，成人最低票價的中位數為 ${yen(S.medianAdultYen)}，皆取自各營運單位的官方網站（最近一次確認為 ${AS_OF}）。最便宜的是${names(S.cheapestPaid)}（${yen(S.minPaidYen)}），起價最高的是${names(S.dearest)}（${yen(S.maxPaidYen)}${S.dearest[0]?.pricing === "variable" ? " 起，依日期票價" : ""}）。依類型區分：${GROUP_ORDER.map((g) => `${localGroupLabel(g, PRICE_GROUP_LABELS[g].label, LOCALE)} ${groupRange(g)}`).join("；")}。有 ${S.freeCount} 處完全免費，許多公立博物館、動物園、庭園與城堡的兒童也可免費入場。`,
  },
  {
    q: "日本哪些景點需要事先購票？",
    a: "知名景點中有五處須事先購票：東京迪士尼樂園與迪士尼海洋（2 個月前的日本時間 14:00 開賣）、日本環球影城、吉卜力公園（每月 10 日日本時間 14:00 開賣）、吉卜力美術館與 teamLab Planets，這些景點只販售指定日期或時段的門票，入口不售票。teamLab 無界現場購票貴 ¥200，建議確定旅行日期後就購票；澀谷 SKY 只有日落時段需要在 2 週前購票；東京晴空塔事先購票便宜 ¥500。東京鐵塔與大部分寺院、城堡、庭園、博物館都可直接前往，現場同價。",
  },
  {
    q: "東京一天觀光要花多少錢？",
    a: "門票加上東京地鐵券 24 小時券（¥1,000），以免費景點為主的一天（東京都廳展望室、新宿御苑 ¥500、東京國立博物館 ¥1,000）約 ¥2,500；安排 teamLab Planets（¥3,800 起）與澀谷 SKY（¥2,700，日落時段 ¥3,400）等收費景點的一天為 ¥7,000–¥8,200。東京迪士尼的一天，光一日護照就要 ¥8,900–¥12,400。以上不含餐費、住宿與前往舞濱的交通費。",
  },
  {
    q: "日本哪些景點會售罄？",
    a: "有三類。澀谷 SKY 的日落時段，在入場日 2 週前的日本時間 00:00 開賣後最先售罄；teamLab 的指定時段門票，teamLab 官方表示指定時段的門票可能售罄，teamLab Biovortex 京都在週末與假日尤其如此；以及吉卜力的門票，吉卜力公園每月 10 日日本時間 14:00 開賣 2 個月後整個月的門票，吉卜力美術館現場不售票。東京迪士尼與日本環球影城只販售指定日期門票，迪士尼入口也不售票，因此造訪日期的門票就是入場憑證。東京鐵塔與東京晴空塔有販售當日票。",
  },
  {
    q: "日本景點門票需要事先購買嗎？",
    a: `大型景點需要。東京迪士尼樂園與迪士尼海洋、日本環球影城、吉卜力公園、吉卜力美術館與 teamLab Planets 只販售指定日期門票或入口不售票，請在出發前購票。澀谷 SKY 只有日落時段需要購票，東京晴空塔事先購票便宜 ¥500。本頁 ${ROW_COUNT} 處中有 ${S.mustBook.length} 處只販售必須在抵達前購買的指定日期或時段門票：${names(S.mustBook)}。${S.noSameDay.length ? `${names(S.noSameDay)}入口完全不販售當日票。` : ""}另有 ${attractionPrices.filter((p) => p.booking === "Advised").length} 處值得事先購票（時段會售罄或線上較便宜），其餘 ${S.noBooking.length} 處可直接前往。日本環球影城也只販售指定日期的 Studio Pass，官方網路商店日曆上的票價依日期為 ¥8,400–¥11,900。`,
  },
  {
    q: "2026 年哪些日本景點調漲門票？",
    a: `本表中有 ${REVISED_2026.length} 處在官方網站公布了 2026 年的票價調整：${REVISED_2026.map((r) => `${nameOf(r.id)}（${LOCAL[r.id]?.revised?.note ?? r.revisionNote}，${d(r.revisedOn)} 起）`).join("；")}。本表只列出營運單位自己公布的調整。`,
  },
  {
    q: "景點門票在網路上買比較便宜嗎？",
    a: `有時候會，每張便宜 ¥100–¥500。澀谷 SKY 線上 ${PRICES.shibuyaSky.adult}，售票櫃檯 ${PRICES.shibuyaSky.atDoor}（15:00 前／15:00 起）；東京晴空塔售票櫃檯加收 ¥500；teamLab 無界與東京鐵塔 Top Deck Tour 現場貴 ¥200；箱根雕刻之森美術館線上便宜 ¥200，松本城的電子門票比紙本門票便宜 ¥100。東京鐵塔主展望台不論線上或現場都是 ${PRICES.tokyoTower.adult}，大部分寺院與博物館沒有線上票價。東京迪士尼、環球影城、吉卜力公園與 teamLab Planets 並不是線上比較便宜，而是只能線上購票。`,
  },
  {
    q: "在日本買周遊卡和單張門票，哪個比較便宜？",
    a: "要看是哪一張周遊卡，上方周遊卡比較中的四種都能清楚判斷是否划算。東京地鐵券只含交通，東京地下鐵票價每次 ¥178–¥324，¥1,000 的 24 小時券須在有效期限內搭 5–6 次才划算。¥3,500 的大阪周遊卡可直接與門票比較：大阪城（¥1,200）、梅田藍天大廈（¥2,000）與道頓堀遊船（¥2,000）現場合計 ¥5,200，但不含日本環球影城與海遊館。¥7,100 的箱根周遊券 2 日券繞完整條環狀路線就划算，光是空中纜車單程就要 ¥2,000。WEST QR 關西地區鐵路周遊券是否划算，取決於是否搭乘機場路段。行程較少的日子買周遊卡，幾乎都不划算。",
  },
  {
    q: "同一張日本門票為什麼會看到不同價格？",
    a: `因為本頁 ${ROW_COUNT} 處中有 ${S.variable.length} 處依日期或時段定價，而不是固定票價；表中為這些景點列出票價範圍或最低票價。三麗鷗彩虹樂園一日護照為 ${sanrioAdult}，日本樂高樂園與富士急樂園依營業日曆相差數千日圓，澀谷 SKY 15:00 起較貴。購買這類門票時，把造訪日期調整一天，比在不同售票平台之間比價更省錢。`,
  },
  {
    q: "日本景點有兒童票嗎？",
    a: "幾乎都有，但年齡區分依設施而異，表中的兒童欄列出各設施的年齡區分。寺院與博物館通常以國小、國中學生區分，展望台約從 4–6 歲開始收費，主題樂園則把十幾歲的孩子列為青少年。許多公共設施國中生以下免費（新宿御苑、江戶東京博物館、和平紀念資料館、名古屋城、旭山動物園等），東京國立博物館與 2026 年 3 月起的姬路城，未滿 18 歲全部免費。大阪周遊卡沒有兒童票。",
  },
  {
    q: "本頁的票價有多新？可以轉載使用嗎？",
    a: `每一列都附有確認日期與官方頁面連結。${ROW_COUNT} 處中有 ${FRESH} 處於 ${AS_OF} 確認；其餘因當天無法讀取營運單位的網頁，保留最後一次的官方確認值並註明。${POLICY} 完整表格以 CC BY 4.0 授權提供免費 CSV，引用時請註明頁面網址與確認日期。`,
  },
];

/** FAQPage 收錄本頁要回答的五個問題（與英文版相同的五個）。 */
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[6], faqItems[3], faqItems[2]];

const MUST_BOOK_NAMES = names(S.mustBook);

const BOOK_SAME_DAY_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "新宿站周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    why: "迪士尼、吉卜力與 teamLab 的門票一買就固定日期，當晚的住宿是另一項要配合日期的預訂。",
  },
  {
    label: "富士山、箱根一日遊",
    ctaLabel: "查看富士山、箱根一日遊 →",
    why: "富士山與箱根的巴士一日遊和指定時段門票一樣依日期販售，可以同時預訂。",
  },
  {
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    why: "東京的澀谷 SKY、晴空塔、東京鐵塔與兩間 teamLab 都搭地鐵前往，72 小時券可搭東京地下鐵與都營地下鐵全線。",
  },
  {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "在大阪可用於大阪城、梅田藍天大廈、遊船與地鐵。不含日本環球影城，需另外購票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "線上購買的迪士尼、吉卜力公園、teamLab 與環球影城門票，都要在入口用手機上的 QR Code 入場，抵達當天起就需要行動數據。",
  },
];
const sameDayItems: KlookTripPrepItem[] = attractionPricesSameTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, BOOK_SAME_DAY_COPY[i]),
);

const TRIP_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "富士山、箱根一日遊",
    ctaLabel: "查看富士山、箱根一日遊 →",
    why: "東京：富士山與箱根的巴士一日遊和上方的指定時段門票一樣依日期販售，可以一起預訂。",
  },
  {
    label: "京都、奈良一日遊：清水寺、伏見稻荷、奈良公園",
    ctaLabel: "查看京都、奈良一日遊 →",
    why: "京都與大阪：一天遊覽清水寺、伏見稻荷與奈良公園，適合排在環球影城前後的關西行程。",
  },
  {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "大阪：可用於當天的大阪景點與市區交通。不含日本環球影城，需另外購票。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook 日本 eSIM →",
    why: "線上購買的指定時段門票會以電子門票或 QR Code 提供，在入口用手機開啟，抵達當天起就需要行動數據。",
  },
];
const tripItems: KlookTripPrepItem[] = attractionsHubSameTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_COPY[i]));

const NEXT_STEP = [
  {
    kind: "東京出發一日遊",
    title: "富士山、箱根一日遊",
    why: "搭巴士一天遊覽富士山五合目、箱根與蘆之湖。依日期販售，請先確認旅行日期。",
    cta: "查看一日遊 →",
    href: K(fujiHakoneDayTour.url),
  },
  {
    kind: "東京門票",
    title: "東京晴空塔門票",
    why: "天望甲板（Floor 350）的指定時段門票，同一個商品頁也能選擇加上天望迴廊（Floor 450）的套票。",
    cta: "查看晴空塔門票 →",
    href: K(skytreeTicket.url),
  },
  {
    kind: "東京住宿",
    title: `${HOTEL_AREAS.shinjuku.name["zh-tw"]}周邊飯店`,
    why: HOTEL_AREAS.shinjuku.feature["zh-tw"],
    cta: "在 Klook 查看飯店 →",
    href: hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE),
  },
  {
    kind: "大阪住宿",
    title: `${HOTEL_AREAS.namba.name["zh-tw"]}周邊飯店`,
    why: "適合去環球影城與使用大阪周遊卡那幾天的住宿：御堂筋線的主要車站，也是從關西機場出發的 Rapi:t 終點站。",
    cta: "在 Klook 查看飯店 →",
    href: hotelAreaUrl(HOTEL_AREAS.namba, LOCALE),
  },
];

/** 表格的一列。沒有數值時留空，不做推測。 */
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
          {L.ticket}｜{L.area}
        </span>
      </td>
      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
        {L.adult}
        {L.atDoor && <span style={muted}>現場 {L.atDoor}</span>}
        {price.pricing === "variable" && <span style={muted}>依日期、時段浮動</span>}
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
            票價調整 {d(L.revised.date)}：{L.revised.note}
          </span>
        )}
        {row.changedOn && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            {d(row.previousChecked)} 之後有變動（{L.previousAdultLocal}）
          </span>
        )}
        {L.note && <span style={muted}>{L.note}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>
        {guide && (
          <Guide en={guide} style={{ ...LINK, display: "block" }}>
            看攻略 →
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
      <span className={styles.sectionLabel}>周遊卡或單張門票</span>
      <h2 className={styles.sectionTitle}>該買城市周遊卡，還是單張門票？</h2>
      <p className={styles.bodyText}>
        只有當周遊卡涵蓋您原本就要付費的項目時，購買才划算。下面四種周遊卡中有三種，判斷標準就是一天內是否去 2 處收費設施，或搭 5 次短程地鐵。行程較少的日子，或以周遊卡不包含的景點為主的日子，買周遊卡會比單張門票貴。
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["周遊卡", "適用範圍", "是否划算", "官方票價", "購買"].map((h) => (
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
        周遊卡票價與用來比較的車資都是各營運單位的官方價格，確認日期列在票價欄。購買欄連結至 Klook，Klook 會支付我們佣金，您不需額外付費。Klook 的價格依日期變動，因此不列出。
      </p>
    </section>
  );
}

function DayTours() {
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>一日遊或門票</span>
      <h2 className={styles.sectionTitle}>參加一日遊比自己買門票便宜嗎？</h2>
      <p className={styles.bodyText}>
        只看門票的話，並不會；但這不是正確的比較方式。上方城市表格中寺院、神社與城堡的門票為 ¥300–¥2,500，任何導覽行程都不會比這更便宜。一日遊包辦的是門票以外的所有安排：從東京出發的巴士座位、渡輪或登山巴士，以及原本需要轉乘四次、查時刻表的一整天行程安排。
      </p>
      <p className={styles.bodyText}>
        所以看行程時要看包含項目，而不是價格。寺院門票是含在預訂中還是當天另付，各行程不同，上方城市表格中東大寺大佛殿的 ¥800 是最明顯的例子；路線上的收費路段，例如 ¥2,000 的箱根空中纜車與 ¥1,200 的蘆之湖遊覽船是否包含，也各不相同。包含這些費用的行程，提供的不只是接送。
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
        以上連結至 Klook，Klook 會支付我們佣金，您不需額外付費。各項說明是商品頁本身列出的包含項目；價格與可預訂名額以 Klook 為準，請以您的造訪日期確認。
      </p>
    </section>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "日本景點門票價格" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwJapanAttractionTicketPricesPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>{ANSWER}</p>
          <div className={styles.heroBadges}>
            {[`${ROW_COUNT} 處景點`, "僅列官方票價", `確認至 ${AS_OF}`, "免費 CSV"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <p className={styles.bodyText} style={{ fontSize: "1.02rem" }}>
          2026 年日本主要景點門票的成人票價為 ¥1,500–¥12,400，從東京鐵塔（¥1,500）到東京迪士尼樂園或迪士尼海洋一日護照（依日期 ¥8,900–¥12,400），皆於 {MAJOR_DATE} 在各營運單位的官方網站確認。東京晴空塔 ¥1,800 起、澀谷 SKY ¥2,700（15:00 起 ¥3,400）、吉卜力公園平日 ¥3,300、teamLab 無界 ¥3,400 起、teamLab Planets ¥3,800 起，日本環球影城 1 Day Studio Pass 依日期 ¥8,400–¥11,900。東京迪士尼、環球影城、吉卜力公園、吉卜力美術館與 teamLab Planets 五處都只販售指定日期門票，必須在出發前購票；teamLab 無界與澀谷 SKY 的日落時段，建議確定旅行日期後就購票；東京鐵塔與晴空塔當天購買即可。下方依東京、大阪、京都與日本其他地區比較 {ROW_COUNT} 筆官方票價，並在各城市的票價表下方附上 {A35_EXTRA_COUNT} 篇單項門票攻略的連結。整趟旅行的花費，請參考{" "}
          <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>日本旅遊預算</Guide>與{" "}
          <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>東京旅遊費用</Guide>攻略。
        </p>

        <Disclosure />

        {/* 主要門票 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>主要門票</span>
          <h2 className={styles.sectionTitle}>2026 年日本景點門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從東京鐵塔 ¥1,500，到環球影城 Studio Pass ¥8,400–¥11,900、東京迪士尼一日護照 ¥8,900–¥12,400，展望台與 teamLab 介於兩者之間，為 ¥1,800–¥3,800。比票價更影響行程的是三個購票欄位：是否需要事先購票、是否會售罄，以及入口當天是否售票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點", "成人（官方）", "需事先購票？", "會售罄嗎？", "有當日票嗎？", "購票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={BOTTOM_LINE}>
                      <strong>
                        建議：大多數旅客應事先購票的是東京迪士尼、日本環球影城、吉卜力公園、吉卜力美術館與 teamLab Planets。
                      </strong>{" "}
                      這五處入口都不售票。teamLab 無界與澀谷 SKY 日落時段請在確定旅行日期後購票，東京鐵塔與晴空塔當天購買即可。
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
            <strong>最後確認：{MAJOR_DATE}</strong>（吉卜力公園與吉卜力美術館的開賣規則分別於 2026 年 11 月 29 日與 2026 年 11 月 11 日確認）。迪士尼為 2026 年 12 月 9 日至 2027 年 3 月 6 日、環球影城為 2026 年 12 月 9 日至 2027 年 2 月 9 日的票價範圍，取自各園區官方的票價日曆。官方頁面：{" "}
            {MAJOR_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && "、"}
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {s.label}
                </a>
              </span>
            ))}
            。票價為各營運單位的官方價格。購票欄連結至 Klook，Klook 會支付我們佣金，您不需額外付費；Klook 的價格依日期變動，因此不列出。這些門票要在哪個平台購買，請看{" "}
            <Guide en="/guides/attractions/klook-vs-kkday-japan" className={tools.inlineLink}>Klook 與 KKday 比較</Guide>
            。其他景點請見下方完整表格與{" "}
            <Guide en="/guides/attractions" className={tools.inlineLink}>日本景點門票：哪些要事先購票</Guide>。
          </p>
        </section>

        <KlookSameDayCards
          heading="出發前要預訂的項目：門票決定日期後的其他行程"
          cards={BOOK_BEFORE_CARDS}
          footnote={
            <>
              周遊卡與單張門票的比較請見下方{" "}
              <a href="#pass-or-single-tickets" className={tools.inlineLink}>該買城市周遊卡，還是單張門票？</a>
              ，地鐵周遊卡本身請看{" "}
              <Guide en="/guides/attractions/tokyo-subway-ticket" className={tools.inlineLink}>東京地鐵券攻略</Guide>。
            </>
          }
        />

        {/* 下一步：英文版 <NextStepCards />（lib/next-step.ts）的繁體中文版 */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>同一趟旅行可一起預訂的項目：一日遊、門票、住宿</h2>
          <p className={styles.bodyText}>表格列出了各景點的門票價格。以下是同一趟旅行中，常與門票一起預訂的項目。</p>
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
            以上連結至 Klook，Klook 會支付我們佣金，您不需額外付費。價格與可預訂名額以 Klook 為準，請在商品頁選擇旅行日期確認。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否事先購票</span>
          <h2 className={styles.sectionTitle}>日本哪些景點需要事先購票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            東京迪士尼、日本環球影城、吉卜力公園、吉卜力美術館與 teamLab Planets 需要，請在出發前購票。展望台只有在想要日落時段，或想避免售票櫃檯加收的費用時才需要事先購票；大部分寺院、城堡與博物館都可直接前往。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["需事先購票？", "適用景點", "原因"].map((h) => (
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
            <strong>最後確認：{MAJOR_DATE}</strong>，於上方表格相同的官方頁面確認（teamLab Biovortex 京都：{" "}
            <a href="https://art.team-lab.cn/en/e/kyoto" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamLab 京都頁面
            </a>
            ，2026 年 11 月 11 日）。各門票的開賣日請看各篇攻略：{" "}
            <Guide en="/guides/attractions/shibuya-sky-tickets" className={tools.inlineLink}>澀谷 SKY</Guide>、
            <Guide en="/guides/attractions/ghibli-park-tickets" className={tools.inlineLink}>吉卜力公園</Guide>、
            <Guide en="/guides/attractions/tokyo-disney-tickets" className={tools.inlineLink}>東京迪士尼門票</Guide>、
            <Guide en="/guides/attractions/usj-tickets-express-pass" className={tools.inlineLink}>環球影城</Guide>。位於練馬的華納兄弟東京影城只在公布的截止日期前販售指定日期與時段的門票，安排當天行程前請先看{" "}
            <Guide en="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={tools.inlineLink}>東京哈利波特影城門票</Guide>。
          </p>
        </section>

        <section id="online-vs-gate" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>線上或現場</span>
          <h2 className={styles.sectionTitle}>景點門票在網路上買比較便宜嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            有時候會，每張便宜 ¥200–¥500。東京晴空塔售票櫃檯加收 ¥500，澀谷 SKY 售票櫃檯貴 ¥300，teamLab 無界與東京鐵塔 Top Deck Tour 現場貴 ¥200。東京迪士尼、環球影城、吉卜力公園與 teamLab Planets 並不是線上比較便宜，而是只能線上購票；東京鐵塔主展望台不論線上或現場都是 ¥1,500。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["門票", "線上（官方）", "售票櫃檯", "差額"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={BOTTOM_LINE}>
                      <strong>建議：線上購票最多只省 ¥200–¥500，重點是確保入場時段。</strong>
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
            <strong>最後確認：{MAJOR_DATE}</strong>，於{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              shibuya-scramble-square.com
            </a>
            、
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyo-skytree.jp
            </a>
            、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamlab.art
            </a>
            、
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyotower.co.jp
            </a>
            確認。其他公布現場票價的景點，下方完整表格中一併列出現場票價。
          </p>
        </section>

        <KlookTripPrep
          label="同一天預訂"
          heading="與門票同一天要預訂的項目"
          intro="上方的門票決定了旅行日期。以下是同一天的其他行程中，出發前可以在線上預訂的項目。"
          items={sameDayItems}
          headingLevel={3}
        />

        <section id="tokyo-sightseeing-day-cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>東京一日</span>
          <h2 className={styles.sectionTitle}>東京一天觀光要花多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            依安排的收費景點數量而定，門票加上地鐵 24 小時券，每人約 ¥2,500–¥8,200。東京迪士尼的一天，光一日護照就要 ¥8,900–¥12,400。餐費與住宿另計，整體花費請看{" "}
            <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>東京旅遊費用</Guide>攻略。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["一天的安排", "門票（成人，官方）", "門票＋地鐵"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={BOTTOM_LINE}>
                      <strong>建議：以免費景點為主的一天抓 ¥2,500，安排收費景點的一天抓 ¥7,000–¥8,200。</strong>{" "}
                      東京地鐵券 24 小時券（¥1,000）可搭乘這些景點之間的東京地下鐵與都營地下鐵全線。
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
            <strong>最後確認：{MAJOR_DATE}</strong>（東京鐵塔、東京晴空塔、teamLab、澀谷 SKY、東京迪士尼；官方頁面列在上方門票表格下方）。東京都廳展望室、新宿御苑、東京國立博物館、墨田水族館與東京地鐵券，在下方東京表格中各附確認日期與官方連結。整趟旅行請參考{" "}
            <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>日本旅遊預算</Guide>。{" "}
            <KlookLink href={K(tokyoSubwayTicket.url)} target="_blank" rel={KLOOK_REL} style={ACCENT}>
              在 Klook 查看東京地鐵券 →
            </KlookLink>
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>簡短回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>已確認的官方票價</p>
                <p className={styles.verdictStatValue}>{ROW_COUNT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人票價中位數（收費 {S.paidCount} 處）</p>
                <p className={styles.verdictStatValue}>{yen(S.medianAdultYen)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>必須事先購票</p>
                <p className={styles.verdictStatValue}>{S.mustBook.length}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2026 年官方調漲</p>
                <p className={styles.verdictStatValue}>{REVISED_2026.length}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>日本的景點大多可以直接前往。下方 {ROW_COUNT} 處中，只販售須事先購買的指定日期或時段門票的只有 {S.mustBook.length} 處（{MUST_BOOK_NAMES}）。{S.variable.length} 處依日期或時段定價，表中金額為最低票價或票價範圍。最便宜的收費門票是{names(S.cheapestPaid)}（{yen(S.minPaidYen)}），起價最高的是{names(S.dearest)}（{yen(S.maxPaidYen)}）。各門票的開賣日期與時間請看{" "}
              <Guide en="/guides/attractions" style={LINK}>
                日本景點門票：哪些要事先購票
              </Guide>
              。
            </p>
          </div>
        </div>

        <KlookTripPrep
          label="同一趟旅行預訂"
          heading="與門票一起預訂的一日遊、周遊卡與行動數據"
          intro="如果您要購買上方提到的必須事先購票的門票，以下是同一趟旅行中出發前可以在線上預訂的項目。"
          items={tripItems}
          headingLevel={3}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價變動</span>
          <h2 className={styles.sectionTitle}>2026 年日本景點門票調漲</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            本表中有 {REVISED_2026.length} 處在官方網站公布了 2026 年的票價調整。只列出營運單位公布的調整；公告中沒有原本金額時，不做推測，並如實註明。{AS_OF} 之後的日期，是已公布但尚未實施的調整。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景點", "實施日期", "調整內容", "目前成人票價", "來源"].map((h) => (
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
                          {r.revisedOn! > S.lastChecked! && <span style={muted}>已公布，尚未實施</span>}
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>{L.revised?.note ?? r.revisionNote}</td>
                        <td className={styles.tdPrice}>{L.adult}</td>
                        <td style={{ fontSize: "0.8rem" }}>
                          <a href={r.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                            {L.localSource}
                          </a>
                          <span style={muted}>{d(r.checked)} 確認</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            與先前的確認值比較，有 {WITH_HISTORY.length} 處留有本站先前的確認紀錄，
            {S.changed.length === 0
              ? `${AS_OF} 的確認中沒有任何變動。上述調漲已反映在各篇攻略中，或將於日後實施。`
              : `其中 ${S.changed.length} 處（${names(S.changed)}）有變動，表中標示為「之後有變動」。`}{" "}
            營運單位仍公開的往年調整（箱根空中纜車 2025 年 10 月、大阪城與松本城 2025 年 4 月、春日大社 2024 年 10 月），列在下方各列中。
          </p>
        </section>

        <div className={styles.verdictBox} style={{ marginTop: "1.5rem" }}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>購票之前</span>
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
              這裡的 Klook 連結為聯盟連結，Klook 會支付我們佣金，您不需額外付費。Klook 的價格依日期變動，因此不列出，請在商品頁以旅行日期確認。
            </p>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>表格說明</span>
          <h2 className={styles.sectionTitle}>官方票價與各票價的確認日期</h2>
          <p className={styles.bodyText}>
            所有金額都是在營運單位官方網站（設施本身、寺院或神社，或管理公共設施的市、縣）確認的官方票價，不使用售票平台的價格。每一列都附有確認日期與該頁面的連結。營運單位未公布或頁面無法讀取的欄位，不做推測，直接留空。{AS_OF} 未能重新確認的 {ROW_COUNT - FRESH} 處，保留最後一次的官方確認值並註明。
          </p>
          <p className={styles.bodyText}>
            「成人」指一般成人票價。依日期定價的 {S.variable.length} 處，列出營運單位公布的票價範圍或最低票價；上方的中位數以每個收費列的成人最低票價計算。「必須事先購票」表示營運單位只事先販售指定日期或時段的門票；「建議事先購票」表示入場時段可能售罄，或線上票價較便宜。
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
                <span className={styles.sectionLabel}>{city.label}｜{rows.length} 張門票</span>
                <h2 className={styles.sectionTitle}>{city.h2}</h2>
                <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                  共 {rows.length} 筆官方票價{paid.length ? `，成人最低票價 ${yen(Math.min(...paid))}–${yen(Math.max(...paid))}` : ""}
                  {free.length ? `，免費 ${free.length} 處` : ""}。
                  {must.length
                    ? `${mustList}只販售指定日期或時段的門票，請在抵達前購票。`
                    : "沒有須事先購票的景點。"}
                  {city.key === "osaka" && "依日期定價、只販售指定日期門票的日本環球影城，列在本頁最上方的門票表格中。"}
                </p>
                <div className={styles.tableWrap}>
                  <div className={styles.tableScroll}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {["景點", "成人（官方）", "兒童", "有當日票嗎？", "需事先購票？", "開放時間", "確認日期／來源", "連結"].map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={8} style={BOTTOM_LINE}>
                            <strong>
                              {city.label}建議：{must.length ? `必須事先購票 ${must.length} 處` : "沒有必須事先購票的景點"}，販售當日票 {walkUp} 處
                            </strong>
                            {cheapest.length > 0 && `。付費景點中門票最便宜的是${names(cheapest)}（${yen(cheapest[0].adultMinYen)}）`}。
                            必須事先購票的景點列在最前面。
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
                      {city.key === "other" ? "日本各地的其他門票與周遊卡" : `${city.label}的其他門票與周遊卡`}（各有獨立頁面）：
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
                      這些頁面的票價於 2026 年 11 月 27–28 日在各營運單位的官方網站確認，每一頁都附有官方來源連結。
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
          <strong>最後確認：{AS_OF}。</strong>{POLICY} 若營運單位在兩次確認之間調整票價，以營運單位網站為準，本表即為舊資料；每一列的日期與連結都可用來確認。
        </p>

        <BookingEsimCard lead="買好門票之後，也請在抵達前準備好行動數據。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>未列入表格</span>
          <h2 className={styles.sectionTitle}>已確認但沒有可記錄官方票價的景點</h2>
          <p className={styles.bodyText}>
            以下景點已於 {AS_OF} 在官方網站確認，但不以其他來源的金額填補，因此未列入表格。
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
                        （{item.area}，{item.status === "closed" ? "已關閉" : "無法讀取頁面"}）
                      </span>
                    </p>
                    <p className={styles.stepDesc}>
                      {item.reason}{" "}
                      <a href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                        官方頁面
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
                    大相撲本場所門票 →
                  </Guide>
                </p>
                <p className={styles.stepDesc}>
                  座位票價依等級與比賽日期而異，官方售票也是依時程開賣而非固定票價，因此無法列為單一門票價格。座位等級請看攻略說明。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>資料</span>
          <h2 className={styles.sectionTitle}>下載與引用資料</h2>
          <p className={styles.bodyText}>
            完整表格（所有景點、成人與兒童票價、年齡區分、現場票價、定價方式、購票規則、當日販售、開放時間、已公布的調整、先前確認值、確認日期、來源網址）以免費 CSV 提供：{" "}
            <a href={PRICE_CSV_PATH} className={tools.inlineLink} download>
              japan-attraction-prices.csv
            </a>
            （{ROW_COUNT} 列，英文）。只要附上連回本頁的連結，即可依{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>{" "}
            再利用。
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>引用本資料</strong>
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
            簡短摘要：{ANSWER}
          </p>
          <p className={styles.bodyText}>
            <strong>最後確認：{AS_OF}。</strong>{POLICY} 金額有變動的列會保留先前的確認值作為紀錄，因此可從 CSV 的 previous_adult_price 與 changed_since_previous_check 欄位看出何時改了什麼。以同樣方式整理的行動數據價格，請看{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>日本 eSIM 價格追蹤</Guide>。
          </p>
        </section>

        <p className={styles.bodyText}>
          富士急樂園依日期定價，入園免費。一日券與大型雲霄飛車每次 ¥2,000 的比較、含巴士的 Super Toku-Q Pack，以及完整的通行券表格，請看{" "}
          <Guide en="/guides/attractions/fuji-q-highland-tickets">富士急樂園門票攻略</Guide>。
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions", title: "日本景點門票 2026：東京、大阪、京都哪些要提前預約與票價" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "姬路城一日遊（2026）：門票 ¥2,500，從大阪與京都出發的交通時間（英文）" },
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "沖繩美麗海水族館門票 2026：票價、開放時間與交通方式（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點 2026：必訪景點推薦與門票價格" },
            { href: "/zh-tw/guides/attractions/tokyo-observation-decks", title: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較" },
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票 2026-27：價格、星光票、購買方式" },
            { href: "/zh-tw/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：價格、免費景點與是否划算" },
            { href: "/about", title: "本站的票價確認方式（英文）" },
          ]}
        />
      </div>
    </>
  );
}
