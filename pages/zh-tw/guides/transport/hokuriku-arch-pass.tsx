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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  hokurikuArchPass,
  kanazawaHotels,
  klookEsim,
  shinkansenTokyoKanazawa,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoTakayamaKanazawaDayTour,
  toyamaHotels,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HokurikuArchExtras from "../../../../components/HokurikuArchExtras";
import Stay22Map from "../../../../components/Stay22Map";
import Stay22Button from "../../../../components/Stay22Button";

// Traditional Chinese edition of /guides/transport/hokuriku-arch-pass, as of 2026-12-05 (task
// jtk-20261205-TR01). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's; nothing added and no first-hand
// claims.
// Title term: 北陸拱型鐵路周遊券 — JR West's Traditional Chinese pass page
// (westjr.co.jp/travel-information/tc/tickets-passes/other/hokuriku-arch-pass/, title
// "北陸拱型鐵路周遊券 介紹") and JR East's zh-CHT page (jreast.co.jp/zh-CHT/multi/pass/hokurikuarch.html)
// both write it this way, as does livejapan.com/zh-tw ("JR 北陸拱型鐵路周遊券").
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/hokuriku-arch-pass";
// 7 Dec 2026 (Rank R03): title = H1 (one string, as in the English edition), first paragraph and the
// Tokyo → Kanazawa → Kyoto → Osaka ¥21,480 row match the English page; Kurobe Gorge benefit (ended
// 30 Nov) and the eki-net ¥7,200 paragraph (sale window closed) removed; FAQ now price / coverage /
// worth it / vs JR Pass / where to buy. Official pages re-read on 7 Dec 2026.
// 21 Dec 2026 (jtk-20261221-R02): title starts with the search term 北陸拱型鐵路周遊券 2026 and answers
// the "漲價後還值得買嗎" question (2nd title change; 1st was 7 Dec). New: answer-first opening with the
// 14 Mar 2026 raise, "JR Pass 北陸拱型" spelling, entry-airport table (Narita / KIX / Komatsu, fares
// from the break-even table), Tsuruga change table (JR West press PDF 別紙3 re-read 21 Dec), Stay22 +
// Klook hotels under the break-even table, breadcrumb = 日本鐵路周遊券 / 北陸拱型鐵路周遊券 2026.
const TITLE = "北陸拱型鐵路周遊券 2026：漲價至 ¥35,000 還值得買嗎";
const H1 = TITLE;
const DESC =
  "北陸拱型鐵路周遊券（JR Pass 北陸拱型）2026/3/14 起成人 ¥35,000（原 ¥30,000），連續 7 天。東京–金澤–大阪單程按區間買 ¥21,480 較便宜，經北陸來回或加長途才回本。";
const TODAY_ISO = "2026-12-21";
const TSURUGA_URL = "https://www.westjr.co.jp/global/tc/howto/tsuruga_change/";
const TSURUGA_PRESS_URL = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const WEST_TC_URL = "https://www.westjr.co.jp/travel-information/tc/tickets-passes/other/hokuriku-arch-pass/";
const E5489_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=125000391";
const HOKURIKU_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const PRESS_CHECKED_ISO = "2026-11-30";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const RECHECKED_ISO = "2026-12-14";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const WEST_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const WEST_ETICKET_URL = "https://www.westjr.co.jp/global/en/howto/guide/emco/";
const EAST_JAN_PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const EAST_TERMS_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch_terms.html";
const EAST_PRESS_URL = "https://www.jreast.co.jp/press/2026/20261001_ho02.pdf";
const NEX_CHECKED = dateLabel("2026-10-30", LOCALE);
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const JR_PASS_CHECKED = dateLabel("2026-10-30", LOCALE);
const EAST_CHECKED = dateLabel("2026-11-03", LOCALE);

const ADULT = "¥35,000";
const CHILD = "¥17,500";

const PASS_URL = klookFor(hokurikuArchPass.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoKanazawa.url, LOCALE);
const DAY_TOUR_URL = klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE);
const KANAZAWA_HOTELS_URL = klookFor(kanazawaHotels.url, LOCALE);
const TOYAMA_HOTELS_URL = klookFor(toyamaHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 價格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：價格、購買管道與使用資格。第一列是重點。 */
const priceRows = [
  {
    item: "重點",
    value: `${ADULT} / ${CHILD}`,
    note: "成人 / 兒童，7 天。線上、海外旅行社或在日本購買都是同一價格。2026 年 3 月 14 日起售出的周遊券由 ¥30,000 / ¥15,000 調漲。JR 西日本以購買日期計價，而不是兌換日或使用日。",
  },
  {
    item: "2026 年 3 月 14 日以前",
    value: "¥30,000 / ¥15,000",
    note: "JR 東日本 2026 年 1 月 28 日新聞稿中的舊成人 / 兒童價格。同一份新聞稿也將範圍擴大到首都圈、中央線與大糸線。",
  },
  {
    item: "海外旅行社（兌換券或 E-TICKET）",
    value: ADULT,
    note: "JR 西日本與 JR 東日本都列出的購買管道。須在開立後 3 個月內，於日本出示護照兌換。Klook 販售的就是這種。",
  },
  {
    item: "JR-WEST Online Train Reservation",
    value: ADULT,
    note: "搭乘日 1 個月前的日本時間 10:00 開放購票。只接受信用卡，虛擬卡與無卡號的卡片無法使用。",
  },
  {
    item: "JR-EAST Train Reservation",
    value: ADULT,
    note: "JR 東日本自己的線上購票管道。在日本憑護照正本取票，不接受護照影本。",
  },
  {
    item: "日本國內旅行社",
    value: ADULT,
    note: "JR 西日本列出的管道，最早可在使用首日 1 個月前購買。",
  },
  {
    item: "成人（12 歲以上）",
    value: ADULT,
    note: `7 天周遊券。JR 西日本與 JR 東日本都標示這個價格。仍標示 ¥30,000 或 ¥25,500 的頁面是舊票價資料。${CHECKED}確認。`,
  },
  {
    item: "兒童（6~11 歲）",
    value: CHILD,
    note: "正好是成人的一半。年齡以兌換券開立日或周遊券購買日計算。",
  },
  {
    item: "1~5 歲幼兒",
    value: "免費，最多 2 名",
    note: "每位成人或兒童周遊券持有人最多 2 名。第 3 名幼兒、單獨使用指定席或單獨旅行的幼兒需要兒童周遊券。",
  },
  {
    item: "有效期間",
    value: "連續 7 天",
    note: "以日本時間計算，從第一天 00:00 到最後一天 24:00。只提供這一種效期，列車延誤也不會延長。",
  },
  {
    item: "使用資格",
    value: "短期停留",
    note: "需持外國政府核發的護照，並以「短期停留」身分入境。日本國籍者即使持有海外永久居留權也不能使用。",
  },
];

/** 表 2：適用範圍。 */
const coverageRows = [
  {
    service: "重點",
    allowed: "東京 → 金澤 → 大阪",
    note: "北陸新幹線到敦賀，雷鳥號到京都與大阪，HARUKA 到關西機場，成田特快（N'EX）到成田，東京單軌電車到羽田。不能搭東海道新幹線（希望號、光號、回聲號）與山陽新幹線。",
  },
  {
    service: "東京地區的 JR 東日本路線、中央線與大糸線",
    allowed: "✓ 2026/3/14 新增",
    note: "依 JR 東日本 2026 年 1 月 28 日的新聞稿，2026 年 3 月 14 日起有效的周遊券新增這些路線。確切邊界請看 JR 西日本與 JR 東日本的路線圖。",
  },
  {
    service: "北陸新幹線，東京 ⇄ 敦賀",
    allowed: "✓ 可搭乘",
    note: "周遊券的主幹，經輕井澤、長野、富山與金澤。搭乘前請先劃位。Kagayaki（光輝號）全車指定席，沒有自由席車廂。",
  },
  {
    service: "特急 Thunderbird（雷鳥號）",
    allowed: "✓ 可搭乘",
    note: "JR 西日本明列的列車。從敦賀開往京都與大阪，指定席須在搭乘前劃位。",
  },
  {
    service: "特急 HARUKA（關西機場）",
    allowed: "✓ 可搭乘",
    note: "同樣是 JR 西日本明列的列車，因此從關西機場出境最方便。",
  },
  {
    service: "成田特快（N'EX）",
    allowed: "✓ 可搭乘",
    note: "JR 東日本的運送條款有周遊券持有人搭乘 N'EX 的規定，Klook 商品頁也有列出；JR 西日本的頁面沒有提到。沒有劃位時，可坐任何空位。",
  },
  {
    service: "東京單軌電車",
    allowed: "✓ 可搭乘",
    note: "JR 西日本明列的路線，是持周遊券前往羽田機場的交通方式。",
  },
  {
    service: "JR 西日本與 JR 東日本的新快速、快速、普通列車",
    allowed: "✓ 路線圖範圍內",
    note: "JR 西日本列出的目的地有富山、石川、福井、滋賀、京都與奈良，確切範圍在其路線圖圖片上。神戶、姬路等其他地方請看路線圖確認。",
  },
  {
    service: "IR 石川鐵道、愛之風富山鐵道、HAPI-LINE 福井",
    allowed: "◐ 僅限指定區間",
    note: "金澤–津幡（IR 石川鐵道）、富山–高岡（愛之風富山鐵道）與越前花堂–福井（HAPI-LINE 福井），須全程搭乘。在其他車站下車不適用。",
  },
  {
    service: "東海道新幹線，東京 ⇄ 新大阪",
    allowed: "✗ 不適用",
    note: "這是使用這張周遊券時的主要限制。往返東京與大阪最常搭乘的東海道新幹線，正好不在適用範圍內。",
  },
  {
    service: "山陽新幹線，新大阪 ⇄ 博多",
    allowed: "✗ 不適用",
    note: "因此廣島與福岡不在範圍內，要去這些地方請改用 JR 西日本其他周遊券或 JR Pass。",
  },
  {
    service: "隼號（Hayabusa）與小町號（Komachi）",
    allowed: "✗ 須另購車票",
    note: "即使是範圍內的東北、山形新幹線區間，也必須另購特急券。",
  },
  {
    service: "綠色車廂（Green Car）、GranClass 與臥鋪",
    allowed: "✗ 須加價",
    note: "綠色車廂與 GranClass 須另購車票，臥鋪車廂則完全不能使用。",
  },
];

/** 表 3：只列營運公司公布的票價，成人 1 名，一般期間。 */
const fareRows = [
  {
    journey: "成田機場 → 東京，N'EX",
    fare: "¥3,140",
    source: `JR 東日本，${NEX_CHECKED}確認`,
    note: "N'EX 來回票為 ¥5,200。",
  },
  {
    journey: "羽田 ⇄ 濱松町，東京單軌電車",
    fare: "¥520",
    source: `東京單軌電車，${MONORAIL_CHECKED}確認`,
    note: "從東京出發較便宜的方式。",
  },
  {
    journey: "東京 → 金澤，普通車廂指定席",
    fare: "¥14,400",
    source: `JR 西日本 e5489 新幹線電子車票，${RECHECKED}確認`,
    note: "2026 年 3 月 14 日起購買的一般期間票價。JR 西日本說明旺季、繁忙期與淡季票價不同。到敦賀為 ¥16,380。",
  },
  {
    journey: "金澤 ⇄ 長野，普通車廂指定席",
    fare: "¥8,970",
    source: `JR 西日本 e5489 新幹線電子車票，${RECHECKED}確認`,
    note: "一般期間票價。只用在下方加入來回行程的那一列。",
  },
  {
    journey: "金澤 → 京都，HOKURIKU One-way Ticket",
    fare: "¥6,500",
    source: `JR 西日本，${RECHECKED}確認`,
    note: "外國旅客專用的優惠車票，含到敦賀的新幹線與雷鳥號。到大阪為 ¥8,000。JR 西日本頁面標示價格為 2025 年 2 月時的價格。一般票價未列出。",
  },
  {
    journey: "京都 → 大阪（或新大阪），JR",
    fare: "¥580",
    source: `JR 西日本票價表（新聞稿 PDF），${dateLabel("2026-11-27", LOCALE)}確認`,
    note: "JR 西日本自 2025 年 4 月 1 日起實施的特定票價，到大阪與到新大阪相同。",
  },
  {
    journey: "大阪 → 關西機場，HARUKA One-way Ticket",
    fare: "¥1,900",
    source: `JR 西日本，${RECHECKED}確認`,
    note: "外國旅客專用的優惠車票，從京都為 ¥2,700。JR 西日本頁面說明 2026 年 11 月 1 日起售出的車票價格已調整，並標示此金額。",
  },
  {
    journey: "新大阪 → 東京，希望號指定席",
    fare: "¥14,720",
    source: `JR 東海 / JR 西日本，${dateLabel("2026-11-21", LOCALE)}確認`,
    note: "售票櫃檯價格。東海道新幹線不在北陸拱型鐵路周遊券範圍內，因此安排環狀行程返回東京時，除了周遊券之外還須支付這筆車資。只用在環狀行程那一列。",
  },
];

const ARCH = 35000;
const JRP = 50000;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
/** 周遊券判定（extra = 周遊券之外仍要買的車票）。 */
const archVerdict = (singles: number, extra = 0) => {
  const cost = ARCH + extra;
  return cost < singles ? `✓ 省 ${yen(singles - cost)}` : cost === singles ? "◐ 相同" : `✗ 多 ${yen(cost - singles)}`;
};
const jrpVerdict = (singles: number) =>
  JRP < singles ? `✓ 省 ${yen(singles - JRP)}` : `✗ 多 ${yen(JRP - singles)}`;

/** 表 4：與 ¥35,000 周遊券、¥50,000 JR Pass 比較是否划算。第一列是重點。 */
const scenarioRows = [
  {
    plan: "重點：一般的東京 → 金澤 → 京都 → 大阪行程",
    sum: "下列所有沒有額外長途來回搭乘行程的路線",
    total: "¥21,480–¥36,200",
    arch: "✗ 按區間單獨購票",
    jrp: "✗ 按區間單獨購票",
  },
  {
    plan: "只走東京 → 金澤 → 京都 → 大阪",
    sum: "¥14,400 + ¥6,500 + ¥580",
    total: yen(21480),
    arch: archVerdict(21480),
    jrp: jrpVerdict(21480),
  },
  {
    plan: "東京 → 金澤 → 京都 → 大阪 → 關西機場（不含東京機場列車）",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥1,900",
    total: yen(23380),
    arch: archVerdict(23380),
    jrp: jrpVerdict(23380),
  },
  {
    plan: "同一路線，從成田搭 N'EX 進東京",
    sum: "¥3,140 + ¥23,380",
    total: yen(26520),
    arch: archVerdict(26520),
    jrp: jrpVerdict(26520),
  },
  {
    plan: "環狀：東京 → 金澤 → 京都 → 新大阪 → 東京（搭希望號回程）",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥14,720",
    total: yen(36200),
    arch: `${archVerdict(36200, 14720)}（希望號另付）`,
    jrp: jrpVerdict(36200),
  },
  {
    plan: "成田入境，東京 → 金澤來回，成田出境",
    sum: "¥5,200 + ¥14,400 + ¥14,400",
    total: yen(34000),
    arch: archVerdict(34000),
    jrp: jrpVerdict(34000),
  },
  {
    plan: "JR 東日本自己的範例：成田 → 金澤 → 長野 → 成田",
    sum: "JR 東日本的金額「約 38,000 日圓」",
    total: "約 ¥38,000",
    arch: "✓ 約省 ¥3,000",
    jrp: "✗ 約多 ¥12,000",
  },
  {
    plan: "成田入境，金澤 → 京都 → 大阪 → 關西機場，加上金澤 ⇄ 長野來回",
    sum: "¥26,520 + ¥8,970 + ¥8,970",
    total: yen(44460),
    arch: archVerdict(44460),
    jrp: jrpVerdict(44460),
  },
];

/** 判斷結果。 */
const worthRows = [
  {
    plan: "從東京經金澤直接到關西",
    verdict: "✗ 單獨購票",
    why: "依營運公司票價，東京 → 金澤 → 京都 → 大阪單獨購票合計 ¥21,480，到關西機場為 ¥23,380，從成田出發為 ¥26,520，周遊券則是 ¥35,000。金澤–京都使用外國旅客優惠車票讓單獨購票的總額偏低；即使用一般票價計算，也很難補上 ¥8,480 的差距。",
  },
  {
    plan: "同一路線再加上北陸新幹線來回",
    verdict: "✓ 可能划算",
    why: "另外安排長途搭乘路段才能縮小差距。再安排一趟金澤 ⇄ 長野來回，原本多花的 ¥8,480 就會變成省下 ¥9,460。",
  },
  {
    plan: "從大阪繞回東京的環狀行程",
    verdict: "✗ 單獨購票",
    why: "回東京的東海道新幹線不在範圍內，希望號（¥14,720）要另外付。環狀行程單獨購票為 ¥36,200，周遊券加希望號為 ¥49,720。",
  },
  {
    plan: "成田入境，東京 ⇄ 金澤來回",
    verdict: "◐ 費用相近",
    why: "一般期間票價合計 ¥34,000。再多搭一段，或在 JR 西日本另訂票價的繁忙期出發，就可能變划算。旺季票價未列出。",
  },
  {
    plan: "不想每一段都另外買票",
    verdict: "◐ 依個人需求",
    why: "多花的費用換來一整週只用一張周遊券的便利：用同一張周遊券劃位，以及自由更換列車。只要清楚這就是多付錢的理由，這樣選擇也合理。",
  },
  {
    plan: "最快從東京到大阪",
    verdict: "✗ 不適合",
    why: "東海道新幹線不適用。希望號指定席單程在售票櫃檯為 ¥14,720，遠低於周遊券價格。",
  },
  {
    plan: "也要搭 JR 去廣島、箱根或福岡",
    verdict: "✗ 範圍太窄",
    why: "山陽新幹線不適用，新大阪以西搭新幹線需要另外買票或使用全國版 JR Pass。",
  },
];

/** 舊價 ¥30,000 時的判定（只用於漲價前後比較）。 */
const OLD_ARCH = 30000;
const oldVerdict = (singles: number) =>
  OLD_ARCH < singles ? `✓ 省 ${yen(singles - OLD_ARCH)}` : `✗ 多 ${yen(OLD_ARCH - singles)}`;

/** 依入境機場：票價全部取自上方損益表。第一列是結論。 */
const entryRows = [
  {
    entry: "結論",
    route: "只有「經北陸來回」或「再加一段長途」的行程回本",
    total: "—",
    now: "單程經北陸 ✗，來回或加長途 ✓",
    old: "舊價時東京 ⇄ 金澤來回就回本",
  },
  {
    entry: "成田入境 → 關西出境（或反方向）",
    route: "成田 → 東京 → 金澤 → 京都 → 大阪 → 關西機場",
    total: yen(26520),
    now: archVerdict(26520),
    old: oldVerdict(26520),
  },
  {
    entry: "成田進出",
    route: "成田 → 東京 ⇄ 金澤來回 → 成田",
    total: yen(34000),
    now: archVerdict(34000),
    old: oldVerdict(34000),
  },
  {
    entry: "成田入境 → 關西出境，加金澤 ⇄ 長野來回",
    route: "上面第一條路線 + 金澤 ⇄ 長野來回",
    total: yen(44460),
    now: archVerdict(44460),
    old: oldVerdict(44460),
  },
  {
    entry: "小松機場進出",
    route: "金澤 ⇄ 東京來回（小松機場巴士不在周遊券範圍內）",
    total: yen(28800),
    now: archVerdict(28800),
    old: oldVerdict(28800),
  },
];

/** 敦賀轉乘：JR 西日本新聞稿（別紙 3）與時刻表。第一列是結論。 */
const tsurugaRows = [
  {
    item: "結論",
    value: "標準轉乘時間 8 分",
    note: "北陸新幹線與雷鳥號在敦賀站同站轉乘，經 2 樓的轉乘閘門上下樓即可，不必出站。",
  },
  {
    item: "月台位置",
    value: "新幹線 3 樓 → 雷鳥號 1 樓",
    note: "3 樓新幹線月台與 1 樓在來線特急月台之間，是 2 樓的大廳與轉乘閘門（自動閘門 19 台）。3F–2F 有電梯 2 台、手扶梯 14 台；2F–1F 有電梯 2 台、手扶梯 8 台。",
  },
  {
    item: "轉乘閘門",
    value: "紙本車票全部重疊插入",
    note: "JR 西日本說明紙本車票要全部重疊一起插入自動閘門，4 張以上請走有站務員的通道；在車上向列車長買的車票無法通過自動閘門。",
  },
  {
    item: "金澤 ⇄ 敦賀（北陸新幹線）",
    value: "49 分",
    note: "Kagayaki 502 號（敦賀 06:12 → 金澤 07:03）。",
  },
  {
    item: "敦賀 → 京都（雷鳥號）",
    value: "59 分",
    note: "Thunderbird 10 號（敦賀 09:07 → 京都 10:06，平日）。",
  },
  {
    item: "敦賀 → 大阪（雷鳥號）",
    value: "1 小時 26 分",
    note: "同一班車，新大阪 10:29（1 小時 22 分）、大阪 10:33。",
  },
  {
    item: "金澤 → 大阪合計（參考）",
    value: "約 2 小時 23 分",
    note: "上面 49 分 + 轉乘 8 分 + 1 小時 26 分的相加值，實際依班次接駁而不同。",
  },
];

/**
 * 優惠：JR 東日本 2026 年 10 月 1 日新聞稿。北陸拱型鐵路周遊券持有人出示周遊券，可在富山、石川、
 * 福井的設施享有優惠，除另有註明外為 2026 年 10 月 1 日至 2027 年 5 月 5 日。僅列部分。
 */
const benefitRows = [
  {
    place: "優惠內容",
    perk: "出示周遊券享折扣或贈品",
    detail: "富山、石川、福井的數十處博物館、商店與景點，2026 年 10 月 1 日至 2027 年 5 月 5 日。不需另外購票。各設施期間可能不同。",
  },
  {
    place: "金澤湯涌江戶村、湯涌夢二館（金澤）",
    perk: "¥310 → ¥260",
    detail: "各館一般入場費。",
  },
  {
    place: "能登島水族館（石川）",
    perk: "¥1,890 → ¥1,690",
    detail: "一般入場費。",
  },
  {
    place: "石川動物園",
    perk: "¥840 → ¥740",
    detail: "入園費。",
  },
  {
    place: "敦賀紅磚倉庫立體模型館（福井）",
    perk: "8 折，¥400 → ¥320",
    detail: "另有贈品。每張周遊券限 1 人享有優惠。敦賀是轉乘雷鳥號的車站。",
  },
  {
    place: "東尋坊塔（福井）",
    perk: "9 折",
    detail: "展望台，折扣前成人 ¥500。",
  },
  {
    place: "富山縣美術館",
    perk: "團體票價",
    detail: "館藏展入場費；外部委員會主辦的展覽不適用。",
  },
];

/** 表 5：與相近周遊券比較。 */
const passRows = [
  {
    pass: "北陸拱型鐵路周遊券",
    price: `${ADULT}（7 天）`,
    covers: "北陸新幹線東京–敦賀、雷鳥號、HARUKA、N'EX、東京單軌電車與路線圖範圍內的 JR",
    missing: "東海道與山陽新幹線",
    pick: "從東京經北陸前往關西，途中另有其他搭乘行程",
  },
  {
    pass: "JAPAN RAIL PASS",
    price: "官網 ¥50,000，海外代理商 ¥53,000（7 天）",
    covers: "全國 JR，包括北陸與東海道新幹線",
    missing: "希望號與瑞穗號須另付加價",
    pick: "一週內也要搭東海道或山陽新幹線",
  },
  {
    pass: "JR東日本鐵路周遊券",
    price: "¥35,000（5 天）、¥50,000（10 天）",
    covers: "JR 東日本路線，北陸新幹線只到上越妙高",
    missing: "富山、金澤與整個關西",
    pick: "比起金澤，更想去東北、新潟或長野",
  },
];

const buySteps = [
  {
    title: "選擇購買管道",
    desc: `JR 西日本列出三種：海外旅行社（兌換券或 E-TICKET）、JR-WEST Online Train Reservation 與日本國內旅行社。JR 東日本透過 JR-EAST Train Reservation 與海外旅行社販售。Klook 販售的是海外版。${CHECKED}確認。`,
  },
  {
    title: "注意兩個購買期限",
    desc: "兌換券須在開立後 3 個月內兌換。JR-WEST Online 在搭乘日 1 個月前、前一個月同一天的日本時間 10:00 開放購票，只接受信用卡，虛擬卡與無卡號的卡片無法使用。日本國內旅行社最早在使用首日 1 個月前販售。",
  },
  {
    title: "抵達後憑護照正本領取周遊券",
    desc: "攜帶兌換券與護照到兌換地點。線上購買的話，帶著預約號碼、4 位數 ID、付款信用卡與護照，到售票機或售票櫃檯取票。售票機需要有 IC 晶片的護照。成田、羽田第 3 航廈、關西機場與東京、北陸、大阪的主要車站都能領取（見下方取票地點表），JR 東日本不接受護照影本。",
  },
  {
    title: "慎選開始日期",
    desc: "兌換後，開始日期、天數與票種都不能更改。周遊券是連續 7 天，除非抵達當天就要搭車，否則第一天應該設在第一趟長途列車的日子，而不是抵達日。",
  },
  {
    title: "每班列車搭乘前先劃位",
    desc: "在售票機或售票櫃檯劃位，線上購買的話也可在網站劃位。JR 西日本規定周遊券持有人從第 7 次劃位起須到售票櫃檯辦理。Kagayaki（光輝號）完全沒有自由席車廂，請先劃好。",
  },
  {
    title: "付款前先了解退票規定",
    desc: "未使用前，JR 西日本退還售價扣除 10%（每張最低 ¥220）後的金額。未兌換的兌換券向原購買的旅行社辦理；已兌換的周遊券只能在日本的兌換地點辦理。開始使用後、因列車延誤都不退款，遺失也不補發。Klook 的取消規定請看商品頁。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年北陸拱型鐵路周遊券（JR Pass 北陸拱型）價格是多少？",
    a: `12 歲以上成人 ${ADULT}，6 至 11 歲兒童 ${CHILD}，連續 7 天，只提供這一種效期。2026 年 3 月 14 日起售出的周遊券由 ¥30,000 與 ¥15,000 調漲（成人漲 ¥5,000，約 17%），同一天起範圍也加入東京地區的 JR 東日本路線、中央線與大糸線。透過海外旅行社、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本國內旅行社購買都是同一價格，每位持有人最多可帶 2 名 1 至 5 歲幼兒免費搭乘。${RECHECKED}於 westjr.co.jp 與 jreast.co.jp 確認。`,
  },
  {
    q: "北陸拱型鐵路周遊券的適用範圍有哪些？",
    a: "可搭東京–敦賀的北陸新幹線指定席、從敦賀到京都與大阪的特急雷鳥號、往關西機場的 HARUKA、成田特快、往羽田的東京單軌電車，以及路線圖範圍內的 JR 普通與快速列車。不能搭東海道與山陽新幹線，綠色車廂與 GranClass 需另付費，隼號與小町號需另購車票。",
  },
  {
    q: "北陸拱型鐵路周遊券漲價後還值得買嗎？",
    a: `只在 7 天內經北陸來回或另有長途搭乘時值得。東京 → 金澤 → 京都 → 大阪單程按區間買票 ¥21,480，比 ${ADULT} 便宜 ¥13,520；7 天內循原路回東京為 ¥42,960，周遊券省 ¥7,960。成田進出的東京 ⇄ 金澤來回 ¥34,000，舊價 ¥30,000 時省 ¥4,000，漲價後反而多 ¥1,000；成田入境、關西出境再加金澤 ⇄ 長野來回為 ¥44,460，周遊券仍省 ¥9,460。${RECHECKED}依 JR 西日本票價確認。`,
  },
  {
    q: "在敦賀轉乘雷鳥號要多久？",
    a: "JR 西日本的標準轉乘時間是 8 分。新幹線月台在 3 樓、雷鳥號月台在 1 樓，經 2 樓的轉乘閘門移動，紙本車票要全部重疊一起插入閘門。金澤 ⇄ 敦賀約 49 分，敦賀 → 大阪約 1 小時 26 分（2026 年 12 月 14 日時刻表）。",
  },
  {
    q: "北陸拱型鐵路周遊券在哪裡買、在哪裡領？",
    a: "可透過海外旅行社（兌換券或 E-TICKET，Klook 販售的就是這種）、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本國內旅行社購買。可在成田第 1、第 2·3 航廈、羽田第 3 航廈、關西機場，以及東京、新宿、金澤、京都、新大阪、大阪等 JR 西日本清單上的車站憑護照正本領取。兌換券須在開立後 3 個月內兌換。",
  },
];

const tours = [
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "金澤出發白川鄉、高山一日巴士遊",
    desc: "併團一日遊，行程標示 8 至 10 小時，由會說英語的持照導遊帶領，可選擇回到金澤或在高山解散",
  }),
  withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
    title: "金澤出發白川鄉、五箇山與飛驒高山巴士遊",
    desc: "金澤出發，除了白川鄉與高山老街，也會造訪五箇山的合掌村落",
  }),
  withKlookLocale(hokurikuArchPass, LOCALE, {
    title: "JR 北陸拱型鐵路周遊券（7 天）",
    desc: "Klook 販售的東京–金澤–關西周遊券：連續 7 天可搭東京–敦賀的北陸新幹線，不含東海道新幹線",
  }),
];

// 21 Dec 2026 (R02): Google showed "日本景點門票 / …" (the shared first crumb, an attractions hub).
// This page's own trail starts at the rail-pass guide and ends with the title's lead term.
const trail: Crumb[] = [
  { href: "/zh-tw/guides/transport/jr-pass-guide", label: "日本鐵路周遊券" },
  { label: "北陸拱型鐵路周遊券 2026" },
];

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

export default function ZhTwHokurikuArchPassPage({ updated }: { updated: PageUpdated }) {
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
            經金澤往返東京與大阪，7 天內不限次數搭乘 JR。以下整理價格、可搭的列車，以及在哪些情況下比按區間單獨購票划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${RECHECKED}確認價格`, "JR 西日本與 JR 東日本官方數字", "是否划算的試算"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兒童（6~11 歲）</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效期間</p>
                <p className={styles.verdictStatValue}>連續 7 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東海道新幹線</p>
                <p className={styles.verdictStatValue}>不適用</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>北陸拱型鐵路周遊券</strong>（JR Pass 北陸拱型・Hokuriku Arch Pass）2026 年價格為成人 <strong>{ADULT}</strong>、6 至 11 歲兒童 <strong>{CHILD}</strong>，<strong>連續 7 天</strong>有效；<strong>2026 年 3 月 14 日</strong>起售出的周遊券由 <strong>¥30,000 漲到 ¥35,000</strong>（JR 西日本繁中頁面，{dateLabel(TODAY_ISO, LOCALE)}再確認）。漲價後，東京 → 金澤 → 京都 → 大阪單程按區間買票只要 <strong>¥21,480</strong>，周遊券不划算；要在 7 天內<strong>經北陸來回</strong>（¥42,960，省 ¥7,960）或成田入境、關西出境再加金澤 ⇄ 長野來回（¥44,460，省 ¥9,460）才回本。
            </p>
            <p className={styles.verdictText}>
              這是<strong>經由北陸地區往返東京與大阪的周遊券</strong>：可搭<strong>從東京經金澤到敦賀的北陸新幹線</strong>與<strong>從敦賀到京都、大阪的雷鳥號</strong>，另含成田特快、往羽田的東京單軌電車與往關西機場的 HARUKA，但不能搭東海道與山陽新幹線。
            </p>
            <p className={styles.verdictText}>
              這是一張經北陸往返東京與大阪的周遊券；若只在北陸地區內移動，<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en">JR 北陸地區鐵路周遊券（英文）</Link>（只含富山、石川、福井）與<Link href="/zh-tw/guides/transport/kansai-hokuriku-area-pass">關西&北陸地區鐵路周遊券</Link>（關西到金澤與富山，不含東京）是較便宜的 JR 西日本周遊券。它比 7 天 JR Pass（官網 ¥50,000，代理商 ¥53,000；見 <Link href="/zh-tw/guides/transport/jr-pass-guide">JR Pass 價格攻略</Link>）便宜 ¥15,000 至 ¥18,000，而且到 2027 年 5 月 5 日為止，還能在富山、石川、福井的景點享有 JR 東日本的持券優惠。{RECHECKED}依 JR 西日本與 JR 東日本頁面確認。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看北陸拱型鐵路周遊券 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                只買東京–金澤車票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>漲價後</span>
          <h2 className={styles.sectionTitle}>JR Pass 北陸拱型漲價後還值得買嗎？依入境機場看回本條件</h2>
          <p className={styles.bodyText}>
            值不值得，取決於 7 天內有沒有「經北陸來回」或「再加一段長途」。成人價由 ¥30,000 漲到 {ADULT}（漲 ¥5,000，約 17%），舊價時成田進出、東京 ⇄ 金澤來回（¥34,000）就能省 ¥4,000，漲價後反而多 ¥1,000。從台灣或韓國出發時，用哪個機場進出會決定路線，下表依入境機場整理，票價全部取自下方的損益表。
          </p>
          <Table head={["進出機場", "路線", "單獨購票合計", `現價 ${ADULT}`, "舊價 ¥30,000"]}>
            {entryRows.map((row) => (
              <tr key={row.entry}>
                <td className={styles.tdProvider}>{row.entry}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.now}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.old}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{TODAY_ISO}（周遊券價格與漲價日期，<a href={WEST_TC_URL} target="_blank" rel="noopener noreferrer">{WEST_TC_URL}</a>；舊價依 <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">JR 東日本 2026 年 1 月 28 日新聞稿</a>）。各區間票價與確認日見下方「是否划算」一節。反方向（關西入境、成田出境）的區間票價相同。小松機場與小松站、金澤站之間的機場巴士不是 JR，不在周遊券範圍內。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陸拱型鐵路周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>2026 年 JR 北陸拱型鐵路周遊券價格是多少？</h2>
          <p className={styles.bodyText}>
            不論在哪裡買，成人 {ADULT}、兒童 {CHILD}，連續 7 天。比 2026 年 3 月 14 日以前的 ¥30,000 貴 ¥5,000；JR 東日本 1 月的新聞稿也以同一天為準，把東京地區、中央線與大糸線加入路線圖。效期及票價只有一種。JR 西日本的條款說明價格以購買日為準，因此與其期待在車站買到更便宜的價格，不如在日期確定後就購買。
          </p>
          <Table head={["項目", "金額", "附帶條件"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{RECHECKED_ISO}。JR 西日本：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>（頁面標示價格以 2026 年 1 月 28 日為準）。JR 東日本：<a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>，其 <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新聞稿</a>同樣列出 ¥35,000 與 ¥17,500，以及舊價格 ¥30,000 與 ¥15,000。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陸拱型鐵路周遊券（兌換券）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>同一趟旅程一起預訂：</strong>周遊券只包含列車交通。金澤的住宿與白川鄉一日遊會依日期售罄，途中劃位也需要行動數據。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤–白川鄉一日遊 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤飯店 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券可以搭哪些列車？適用範圍與路線</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            經金澤從東京到大阪，東京與大阪兩地的機場列車也包含在內：北陸新幹線到敦賀，再轉乘雷鳥號前往京都與大阪，HARUKA 到關西機場，東京則有 N&apos;EX 或東京單軌電車。可以把它想成橫跨本州北側的拱形：東京在一端，金澤在拱頂，大阪與關西機場在另一端。行經這條路線南側的東海道新幹線不適用。
          </p>
          <Table head={["列車／路線", "可否使用", "說明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{RECHECKED_ISO}。適用範圍依 JR 西日本的周遊券頁面（<a href={WEST_URL} target="_blank" rel="noopener noreferrer">westjr.co.jp</a>），成田特快一列依 JR 東日本的運送條款（<a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp</a>），2026 年 3 月的範圍擴大依 JR 東日本 <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新聞稿</a>。適用範圍的邊界畫在 JR 西日本的路線圖圖片上，沒有以文字列出，行程接近邊界時請打開路線圖確認。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>東京 → 金澤 → 京都 → 大阪買北陸拱型鐵路周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            只有在單程行程之外再增加其他搭乘路段，使用周遊券才划算：東京 → 金澤 → 京都 → 大阪按區間單獨購票為 ¥21,480（到關西機場 ¥23,380），周遊券是 {ADULT}，而 ¥50,000 的 7 天 JR Pass 在每條常見路線上也都不划算。下表只用營運公司公布的票價，加總經典路線的費用。其中兩項是外國旅客優惠車票，因為能查到的公開票價只有這些，若改用一般票價計算，總額會略高。旺季新幹線票價未列入。若想看逐日使用周遊券列車的冬季路線（東京、長野、金澤、白川鄉、京都、大阪），<Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en">北陸冬季行程（英文）</Link>以 5 天單向行程做了同樣的試算。
          </p>
          <Table head={["區間（成人 1 名，單程）", "票價", "資料來源", "說明"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["行程", "計算", "單獨購票合計", `北陸拱型（${ADULT}）`, "JR Pass 7 天（¥50,000）"]}>
              {scenarioRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.arch}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.jrp}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{RECHECKED_ISO}。東京–金澤 ¥14,400、金澤–長野 ¥8,970：<a href={E5489_URL} target="_blank" rel="noopener noreferrer">JR 西日本 e5489 新幹線電子車票</a>。金澤–京都 ¥6,500：<a href={HOKURIKU_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HOKURIKU_ONEWAY_URL}</a>。大阪–關西機場 ¥1,900：<a href={HARUKA_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HARUKA_ONEWAY_URL}</a>。周遊券：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陸拱型鐵路周遊券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>金澤住一晚：</strong>周遊券不含住宿，金澤站周邊方便早上搭新幹線或往敦賀轉雷鳥號。
          </p>
          <Stay22Button place="kanazawa" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看金澤飯店 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
            白川鄉不在周遊券範圍內，從金澤出發可參加 <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>金澤出發白川鄉一日遊</KlookLink>。
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["您的行程", "建議", "原因"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{RECHECKED_ISO}。周遊券、HOKURIKU One-way 與 HARUKA One-way 價格依 westjr.co.jp，東京–金澤與金澤–長野依 JR 西日本 e5489 電子車票頁面，JR 東日本「約 38,000 日圓」的範例依其周遊券頁面。京都–大阪 ¥580 依 JR 西日本票價表（2026 年 11 月 27 日），希望號 ¥14,720 依 JR 東海與 JR 西日本（2026 年 11 月 21 日），JR Pass ¥50,000 為官網價格。周遊券：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> 與 <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>該買哪一種：</strong>一週內加入長程新幹線來回就買周遊券，經金澤只走一趟就按區間單獨購票。無論哪一種，金澤的住宿與白川鄉一日遊都不含在周遊券內，而且依日期販售，日期確定後請在商品頁確認價格、可預訂名額與取消規定。2027 年 1 月 4 場須預約的點燈活動，請先看<Link href="/zh-tw/guides/attractions/shirakawago-winter-light-up">白川鄉點燈 2027 攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陸拱型鐵路周遊券 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤飯店 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤出發白川鄉一日遊 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            不論選哪一種，付款前請先確認兩件事。<strong>您的出發日期落在 JR 西日本的哪個季節</strong>，因為 ¥14,400 是一般期間的價格。還有<strong>商品頁的取消規定</strong>，因為優惠車票與周遊券的退票規定不同，周遊券兌換後，這一週的日期就很難更改。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看北陸拱型鐵路周遊券 →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看東京–金澤車票價格 →
            </KlookLink>
          </div>
        </section>

        {/* 14 Dec 2026 (R02): same tables as the English page. */}
        <HokurikuArchExtras locale="zh-tw" part="tokaido" />
        <HokurikuArchExtras locale="zh-tw" part="stops" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>敦賀轉乘</span>
          <h2 className={styles.sectionTitle}>在敦賀怎麼轉乘？轉乘時間與金澤–敦賀–大阪所需時間</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR 西日本的標準轉乘時間是 8 分：從 3 樓的北陸新幹線月台經 2 樓的轉乘閘門，下到 1 樓的雷鳥號月台。北陸拱型鐵路周遊券兩段都能搭，坐指定席時兩班車要各自先劃位。
          </p>
          <Table head={["項目", "時間／位置", "說明"]}>
            {tsurugaRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{TODAY_ISO}。轉乘時間與樓層：<a href={TSURUGA_PRESS_URL} target="_blank" rel="noopener noreferrer">JR 西日本新聞稿（別紙 3 敦賀站轉乘示意圖）</a>；閘門通行方式：<a href={TSURUGA_URL} target="_blank" rel="noopener noreferrer">{TSURUGA_URL}</a>。各班次時間依 JR 西日本 2026 年 12 月 14 日的時刻表（timetable.jr-odekake.net）。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券 vs JR Pass，哪個比較便宜？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            東京–金澤–大阪的一週行程，北陸拱型鐵路周遊券比 JR Pass 便宜：比官網價格便宜 ¥15,000，比海外代理商的便宜 ¥18,000。只有這一週也要搭東海道或山陽新幹線時，JR Pass 多出的價格才值得。同一張路線圖的東側，<Link href="/zh-tw/guides/transport/jr-east-pass" style={linkStyle}>JR東日本鐵路周遊券</Link>適用東北、新潟與長野，5 天 ¥35,000，但北陸新幹線只到上越妙高，到不了金澤（JR 東日本，2026-11-17 確認）。
          </p>
          <Table head={["周遊券", "價格（成人）", "適用範圍", "不適用", "適合誰"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.missing}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            北陸拱型鐵路周遊券於{CHECKED}確認。JAPAN RAIL PASS 價格於{JR_PASS_CHECKED}依 japanrailpass.net 確認。JR東日本鐵路周遊券價格依本站攻略，{EAST_CHECKED}確認。全國版周遊券的試算工具請看 <Link href="/zh-tw/guides/transport/jr-pass-guide" style={textLink}>JR Pass 攻略</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>機場列車</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券可以搭成田特快或 HARUKA 嗎？</h2>
          <p className={styles.bodyText}>
            兩者都可以。JR 西日本將 <strong>HARUKA</strong> 列為周遊券可搭的指定席特急，所以關西機場到京都、新大阪或大阪都在範圍內；JR 東日本的運送條款適用成田機場–東京的<strong>成田特快</strong>，沒有劃位時可坐任何空位。往羽田則搭東京單軌電車，JR 西日本同樣有明列。雷鳥號也可搭：新幹線現在通到敦賀，所以從金澤前往京都或大阪要在敦賀轉車。請在搭乘前劃位，綠色車廂須另購車票。最後確認：{RECHECKED_ISO}，<a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 西日本</a>與 <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">JR 東日本運送條款</a>。機場交通的細節請看 <Link href="/zh-tw/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA 與南海 Rapi:t 比較</Link>與 <Link href="/guides/transport/skyliner-vs-nex" hrefLang="en" style={linkStyle}>Skyliner 與 N&apos;EX 比較（英文）</Link>。
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-thunderbird. */}
          <ThunderbirdLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>電子票</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券的 E-TICKET 可以劃位嗎？</h2>
          <p className={styles.bodyText}>
            可以，但要先在日本把 E-TICKET 兌換成周遊券。海外旅行社販售的 E-TICKET 是兌換券：在取票車站的綠色售票機掃描 QR Code 或輸入兌換券號碼（Exchange Order No.），輸入開始日期並感應有 IC 晶片的護照，就會發出周遊券（護照沒有 IC 晶片請到售票櫃檯）。之後每班列車搭乘前，在售票機或售票櫃檯劃位。
          </p>
          <p className={styles.bodyText}>
            兌換與劃位須遵守以下三項規定。JR 西日本的線上劃位只限透過 JR-WEST ONLINE TRAIN RESERVATION 購買的周遊券。周遊券發出後不能更改開始日期，E-TICKET 必須在開立後 3 個月內兌換。若持尚未兌換的 E-TICKET 搭車，須在車上按全額另行購票。最後確認：{RECHECKED_ISO}，<a href={WEST_ETICKET_URL} target="_blank" rel="noopener noreferrer">{WEST_ETICKET_URL}</a> 與 <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 西日本周遊券頁面</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>持券優惠</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券有優惠活動嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            有，但屬於持券優惠，而非周遊券本身降價。2026 年 10 月 1 日至 2027 年 5 月 5 日，JR 東日本「Ikitai Tabetai Nihonkai!」活動期間，持北陸拱型鐵路周遊券的旅客於富山、石川、福井的指定設施出示周遊券，即可享有折扣或獲得贈品。周遊券本身仍是 {ADULT}。
          </p>
          <Table head={["地點", "出示周遊券", "條件"]}>
            {benefitRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perk}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{PRESS_CHECKED_ISO}。JR 東日本 2026 年 10 月 1 日新聞稿，<a href={EAST_PRESS_URL} target="_blank" rel="noopener noreferrer">{EAST_PRESS_URL}</a>；完整清單可從 JR 東日本的周遊券頁面連結查看。各設施的優惠內容或開放時間可能變動，前往前請先確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>路線</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券可以從東京坐到大阪嗎？</h2>
          <p className={styles.bodyText}>
            可以，但只能經由北陸地區前往：北陸新幹線到敦賀，再轉雷鳥號。直達的東海道新幹線不適用。如果只是要往返兩個城市，東海道新幹線指定席單程在售票櫃檯為希望號 ¥14,720、光號 ¥14,400（{CHECKED}於<Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪新幹線攻略</Link>確認）。只有把金澤排在中間，這條拱形路線才有意義。行程前半段請看<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤新幹線攻略（英文）</Link>：Kagayaki（光輝號）與 Hakutaka（白鷹號）的比較，以及用來比較周遊券是否划算的單程票價。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>北陸拱型鐵路周遊券在哪裡買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可透過 Klook 等海外代理商（兌換券）、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本國內旅行社購買，價格都是 {ADULT}。每種方式最後都要在日本的 JR 售票櫃檯或售票機，憑護照正本領取。
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看北陸拱型鐵路周遊券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            列出 eSIM 是因為劃位與行程變更都要用手機處理。其他選擇請看<Link href="/zh-tw/guides/esim/best-esim-japan" style={textLink}>日本 eSIM 推薦</Link>比較。
          </p>
        </section>

        <HokurikuArchExtras locale="zh-tw" part="pickup" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>路線途中的主要停留地：金澤</span>
          <h2 className={styles.sectionTitle}>在金澤要住哪裡、預訂什麼？</h2>
          <p className={styles.bodyText}>
            周遊券只涵蓋列車交通，不包含住宿與沿途觀光行程，因此請先安排好住宿與行程。一般會在金澤過夜。富山是往東京方向的下一個新幹線停靠站。金澤市內的兼六園門票與開放時間請看<Link href="/zh-tw/guides/attractions/kenrokuen-garden-tickets" style={linkStyle}>兼六園門票攻略</Link>。白川鄉不在周遊券範圍內，從金澤出發的導覽一日遊最簡單。其他方式的比較請看<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山與白川鄉攻略（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤飯店 →
            </KlookLink>
            <KlookLink href={TOYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              富山飯店 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金澤出發白川鄉一日遊 →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            從大阪而不是東京出發？<Link href="/zh-tw/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>關西&北陸地區鐵路周遊券</Link>7 天可從關西到金澤與富山，<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>JR 北陸地區鐵路周遊券（英文）</Link>4 天只限北陸地區內，<Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陸地區周遊券（英文）</Link>加上往白川鄉的巴士，<Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地區鐵路周遊券（英文）</Link>則可到廣島與博多。只在京都、大阪、奈良、神戶之間移動的話，<Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>就夠了。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="同一趟旅程可一起預訂"
          intro="周遊券只包含列車交通，不含當天的行程。白川鄉不在周遊券範圍內，因此常會加訂從金澤出發的導覽一日遊。請打開商品頁確認目前價格、所選日期的可預訂名額與取消規定。"
          tours={tours}
        />

        <BookingEsimCard lead="劃位與月台變更都在手機上確認。抵達日本前先準備好行動數據。" />

        <Related
          items={[
            { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤新幹線（英文）" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金澤 2 天行程：金澤與白川鄉（英文）" },
            { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：10 月 1 日新價格與是否划算" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山與白川鄉一日遊（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "東京出發輕井澤一日遊（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
            { href: "/zh-tw/guides/transport/kintetsu-rail-pass", title: "近鐵電車周遊券 2026：1、2、5 日券價格與是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先加總每段票價，再決定</h2>
            <p className={styles.ctaBannerDesc}>
              7 天 {ADULT} 的周遊券，適合一週內有額外長途搭乘行程的旅程。經金澤只走一趟的話，按區間單獨購票比較便宜。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看北陸拱型鐵路周遊券 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看東京–金澤車票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
