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

// Simplified Chinese edition of /guides/transport/hokuriku-arch-pass, as of 2026-12-05 (task
// jtk-20261205-TR01). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's; nothing added and no first-hand
// claims.
// Title term: 北陆拱型铁路周游券 — JR West's Simplified Chinese pass page
// (westjr.co.jp/travel-information/sc/tickets-passes/other/hokuriku-arch-pass/, title
// "北陆拱型铁路周游券 使用指南") and JR East's zh-CHS page (jreast.co.jp/zh-CHS/multi/pass/hokurikuarch.html)
// both write it this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/hokuriku-arch-pass";
// 7 Dec 2026 (Rank R03): title = H1 (one string, as in the English edition), first paragraph and the
// Tokyo → Kanazawa → Kyoto → Osaka ¥21,480 row match the English page; Kurobe Gorge benefit (ended
// 30 Nov) and the eki-net ¥7,200 paragraph (sale window closed) removed; FAQ now price / coverage /
// worth it / vs JR Pass / where to buy. Official pages re-read on 7 Dec 2026.
// 24 Dec 2026 (task jtk-20261224-C01): landing queries "北陆拱形pass" / "北陆拱型铁路周游券", and JR West's
// Simplified Chinese page names it 北陆拱型铁路周游券 (re-read today: adult ¥35,000, child ¥17,500, 7 days).
// Title = H1 = og:title = headline lead on that official name with the English name in brackets, price and
// 7 days in it (2nd and last title change). English page untouched.
const TITLE = "北陆拱型铁路周游券（Hokuriku Arch Pass）2026：¥35,000・7天";
const H1 = TITLE;
const DESC =
  "北陆拱型铁路周游券（北陆拱形 Pass）成人 ¥35,000、儿童 ¥17,500，连续 7 天乘北陆新干线往返东京–金泽–大阪，与 JR Pass 比较。";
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
const ESIM_LABEL = "查看 Klook eSIM 价格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：价格、购票渠道与使用资格。第一行是要点。 */
const priceRows = [
  {
    item: "要点",
    value: `${ADULT} / ${CHILD}`,
    note: "成人 / 儿童，7 天。在线、海外旅行社或在日本购买都是同一价格。2026 年 3 月 14 日起售出的周游券由 ¥30,000 / ¥15,000 上调。JR 西日本按购买日期定价，而不是兑换日或使用日。",
  },
  {
    item: "2026 年 3 月 14 日以前",
    value: "¥30,000 / ¥15,000",
    note: "JR 东日本 2026 年 1 月 28 日新闻稿中的旧成人 / 儿童价格。同一份新闻稿还把范围扩大到首都圈、中央线与大糸线。",
  },
  {
    item: "海外旅行社（兑换券或 E-TICKET）",
    value: ADULT,
    note: "JR 西日本与 JR 东日本都列出的购票渠道。须在开具后 3 个月内，在日本出示护照兑换。Klook 销售的就是这种。",
  },
  {
    item: "JR-WEST Online Train Reservation",
    value: ADULT,
    note: "乘车日 1 个月前的日本时间 10:00 开始售票。只接受信用卡，虚拟卡与无卡号的卡片无法使用。",
  },
  {
    item: "JR-EAST Train Reservation",
    value: ADULT,
    note: "JR 东日本自己的在线购票渠道。在日本凭护照原件取票，复印件无效。",
  },
  {
    item: "日本国内旅行社",
    value: ADULT,
    note: "JR 西日本列出的渠道，最早可在使用首日 1 个月前购买。",
  },
  {
    item: "成人（12 岁及以上）",
    value: ADULT,
    note: `7 天周游券。JR 西日本与 JR 东日本都标出这个价格。仍标注 ¥30,000 或 ¥25,500 的页面所列票价已过时。${CHECKED}核实。`,
  },
  {
    item: "儿童（6~11 岁）",
    value: CHILD,
    note: "正好是成人的一半。年龄按兑换券开具日或周游券购买日计算。",
  },
  {
    item: "1~5 岁幼儿",
    value: "免费，最多 2 名",
    note: "每位成人或儿童周游券持有人最多 2 名。第 3 名幼儿、单独使用指定席或单独出行的幼儿需要儿童周游券。",
  },
  {
    item: "有效期",
    value: "连续 7 天",
    note: "按日本时间的自然日计算，从第一天 00:00 到最后一天 24:00。仅提供这一种有效期，列车延误也不会延长。",
  },
  {
    item: "使用资格",
    value: "短期滞在",
    note: "需持外国政府签发的护照，并以“短期滞在”身份入境。日本国籍者即使持有海外永久居留权也不能使用。",
  },
];

/** 表 2：适用范围。 */
const coverageRows = [
  {
    service: "要点",
    allowed: "东京 → 金泽 → 大阪",
    note: "北陆新干线到敦贺，雷鸟号到京都与大阪，HARUKA 到关西机场，成田特快（N'EX）到成田，东京单轨电车到羽田。不能乘东海道新干线（希望号、光号、回声号）与山阳新干线。",
  },
  {
    service: "东京地区的 JR 东日本线路、中央线与大糸线",
    allowed: "✓ 2026/3/14 新增",
    note: "根据 JR 东日本 2026 年 1 月 28 日的新闻稿，2026 年 3 月 14 日起有效的周游券新增这些线路。确切边界请看 JR 西日本与 JR 东日本的线路图。",
  },
  {
    service: "北陆新干线，东京 ⇄ 敦贺",
    allowed: "✓ 可乘坐",
    note: "周游券的主干，经轻井泽、长野、富山与金泽。乘车前请先预订座位。Kagayaki（光辉号）全车指定席，没有自由席车厢。",
  },
  {
    service: "特急 Thunderbird（雷鸟号）",
    allowed: "✓ 可乘坐",
    note: "JR 西日本明确列出的列车。从敦贺开往京都与大阪，指定席须在乘车前预订。",
  },
  {
    service: "特急 HARUKA（关西机场）",
    allowed: "✓ 可乘坐",
    note: "同样是 JR 西日本明确列出的列车，因此从关西机场离境最方便。",
  },
  {
    service: "成田特快（N'EX）",
    allowed: "✓ 可乘坐",
    note: "JR 东日本的运输条款有周游券持有人乘坐 N'EX 的规定，Klook 商品页也有列出；JR 西日本的页面没有提到。没有预订座位时，可坐任何空位。",
  },
  {
    service: "东京单轨电车",
    allowed: "✓ 可乘坐",
    note: "JR 西日本明确列出这条线路，持周游券可乘坐该线路前往羽田机场。",
  },
  {
    service: "JR 西日本与 JR 东日本的新快速、快速、普通列车",
    allowed: "✓ 线路图范围内",
    note: "JR 西日本列出的目的地有富山、石川、福井、滋贺、京都与奈良，确切范围在其线路图图片上。神户、姬路等其他地方请看线路图确认。",
  },
  {
    service: "IR 石川铁道、爱之风富山铁道、HAPI-LINE 福井",
    allowed: "◐ 仅限指定区间",
    note: "金泽–津幡（IR 石川铁道）、富山–高冈（爱之风富山铁道）与越前花堂–福井（HAPI-LINE 福井），须全程乘坐。在其他车站下车不适用。",
  },
  {
    service: "东海道新干线，东京 ⇄ 新大阪",
    allowed: "✗ 不适用",
    note: "这是该周游券最主要的使用限制。往返东京和大阪最常用的东海道新干线恰好不在适用范围内。",
  },
  {
    service: "山阳新干线，新大阪 ⇄ 博多",
    allowed: "✗ 不适用",
    note: "因此广岛与福冈不在范围内，去这些地方请改用 JR 西日本其他周游券或 JR Pass。",
  },
  {
    service: "隼号（Hayabusa）与小町号（Komachi）",
    allowed: "✗ 须另购车票",
    note: "即使是范围内的东北、山形新干线区间，也必须另购特急券。",
  },
  {
    service: "绿色车厢（Green Car）、GranClass 与卧铺",
    allowed: "✗ 须另付费",
    note: "绿色车厢与 GranClass 须另购车票，卧铺车厢则完全不能使用。",
  },
];

/** 表 3：只列运营公司公布的票价，成人 1 名，普通时期。 */
const fareRows = [
  {
    journey: "成田机场 → 东京，N'EX",
    fare: "¥3,140",
    source: `JR 东日本，${NEX_CHECKED}核实`,
    note: "N'EX 往返票为 ¥5,200。",
  },
  {
    journey: "羽田 ⇄ 滨松町，东京单轨电车",
    fare: "¥520",
    source: `东京单轨电车，${MONORAIL_CHECKED}核实`,
    note: "从东京出发更便宜的方式。",
  },
  {
    journey: "东京 → 金泽，普通车厢指定席",
    fare: "¥14,400",
    source: `JR 西日本 e5489 新干线电子车票，${RECHECKED}核实`,
    note: "2026 年 3 月 14 日起购买的普通时期票价。JR 西日本说明旺季、繁忙期与淡季票价不同。到敦贺为 ¥16,380。",
  },
  {
    journey: "金泽 ⇄ 长野，普通车厢指定席",
    fare: "¥8,970",
    source: `JR 西日本 e5489 新干线电子车票，${RECHECKED}核实`,
    note: "普通时期票价。只用在下方加入往返行程的那一行。",
  },
  {
    journey: "金泽 → 京都，HOKURIKU One-way Ticket",
    fare: "¥6,500",
    source: `JR 西日本，${RECHECKED}核实`,
    note: "外国游客专用的优惠车票，含到敦贺的新干线与雷鸟号。到大阪为 ¥8,000。JR 西日本页面标注价格为 2025 年 2 月时的价格。普通票价未列出。",
  },
  {
    journey: "京都 → 大阪（或新大阪），JR",
    fare: "¥580",
    source: `JR 西日本票价表（新闻稿 PDF），${dateLabel("2026-11-27", LOCALE)}核实`,
    note: "JR 西日本自 2025 年 4 月 1 日起实施的特定票价，到大阪与到新大阪相同。",
  },
  {
    journey: "大阪 → 关西机场，HARUKA One-way Ticket",
    fare: "¥1,900",
    source: `JR 西日本，${RECHECKED}核实`,
    note: "外国游客专用的优惠车票，从京都为 ¥2,700。JR 西日本页面说明 2026 年 11 月 1 日起售出的车票价格已调整，并标出此金额。",
  },
  {
    journey: "新大阪 → 东京，希望号指定席",
    fare: "¥14,720",
    source: `JR 东海 / JR 西日本，${dateLabel("2026-11-21", LOCALE)}核实`,
    note: "车站售票处价格。东海道新干线不在北陆拱型铁路周游券范围内，因此沿环线返回东京时，除周游券外还须另付这笔车费。只用在环线行程那一行。",
  },
];

const ARCH = 35000;
const JRP = 50000;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
/** 周游券判定（extra = 周游券之外仍要买的车票）。 */
const archVerdict = (singles: number, extra = 0) => {
  const cost = ARCH + extra;
  return cost < singles ? `✓ 省 ${yen(singles - cost)}` : cost === singles ? "◐ 相同" : `✗ 多 ${yen(cost - singles)}`;
};
const jrpVerdict = (singles: number) =>
  JRP < singles ? `✓ 省 ${yen(singles - JRP)}` : `✗ 多 ${yen(JRP - singles)}`;

/** 表 4：与 ¥35,000 周游券、¥50,000 JR Pass 比较是否划算。第一行是要点。 */
const scenarioRows = [
  {
    plan: "要点：一般的东京 → 金泽 → 京都 → 大阪行程",
    sum: "下列所有没有另外安排长途往返铁路行程的路线",
    total: "¥21,480–¥36,200",
    arch: "✗ 按区间单独购票",
    jrp: "✗ 按区间单独购票",
  },
  {
    plan: "只走东京 → 金泽 → 京都 → 大阪",
    sum: "¥14,400 + ¥6,500 + ¥580",
    total: yen(21480),
    arch: archVerdict(21480),
    jrp: jrpVerdict(21480),
  },
  {
    plan: "东京 → 金泽 → 京都 → 大阪 → 关西机场（不含东京机场列车）",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥1,900",
    total: yen(23380),
    arch: archVerdict(23380),
    jrp: jrpVerdict(23380),
  },
  {
    plan: "同一路线，从成田乘 N'EX 进东京",
    sum: "¥3,140 + ¥23,380",
    total: yen(26520),
    arch: archVerdict(26520),
    jrp: jrpVerdict(26520),
  },
  {
    plan: "环线：东京 → 金泽 → 京都 → 新大阪 → 东京（乘希望号返回）",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥14,720",
    total: yen(36200),
    arch: `${archVerdict(36200, 14720)}（希望号另付）`,
    jrp: jrpVerdict(36200),
  },
  {
    plan: "成田入境，东京 → 金泽往返，成田离境",
    sum: "¥5,200 + ¥14,400 + ¥14,400",
    total: yen(34000),
    arch: archVerdict(34000),
    jrp: jrpVerdict(34000),
  },
  {
    plan: "JR 东日本自己的示例：成田 → 金泽 → 长野 → 成田",
    sum: "JR 东日本给出的金额“约 38,000 日元”",
    total: "约 ¥38,000",
    arch: "✓ 约省 ¥3,000",
    jrp: "✗ 约多 ¥12,000",
  },
  {
    plan: "成田入境，金泽 → 京都 → 大阪 → 关西机场，加上金泽 ⇄ 长野往返",
    sum: "¥26,520 + ¥8,970 + ¥8,970",
    total: yen(44460),
    arch: archVerdict(44460),
    jrp: jrpVerdict(44460),
  },
];

/** 判断结果。 */
const worthRows = [
  {
    plan: "从东京经金泽直接到关西",
    verdict: "✗ 单独购票",
    why: "按运营公司票价，东京 → 金泽 → 京都 → 大阪单独购票合计 ¥21,480，续行到关西机场为 ¥23,380，从成田出发为 ¥26,520，周游券则是 ¥35,000。金泽–京都使用外国游客优惠车票让单独购票的总额偏低；即使按普通票价计算，也很难补上 ¥8,480 的差额。",
  },
  {
    plan: "同一路线再加上北陆新干线往返",
    verdict: "✓ 可能划算",
    why: "另外安排长途铁路行程才能缩小差额。再安排一趟金泽 ⇄ 长野往返，就能从多花 ¥8,480 变为节省 ¥9,460。",
  },
  {
    plan: "从大阪绕回东京的环线行程",
    verdict: "✗ 单独购票",
    why: "回东京的东海道新干线不在范围内，希望号（¥14,720）要另外付。环线行程单独购票为 ¥36,200，周游券加希望号为 ¥49,720。",
  },
  {
    plan: "成田入境，东京 ⇄ 金泽往返",
    verdict: "◐ 费用相近",
    why: "普通时期票价合计 ¥34,000。再多乘一段，或在 JR 西日本另定票价的繁忙期出行，就可能变得划算。旺季票价未列出。",
  },
  {
    plan: "不想每一段都另外买票",
    verdict: "◐ 看个人需求",
    why: "虽然多花一些钱，但一整周只需使用一张周游券，可以用它预订座位，也能自由换乘列车。只要清楚这就是多付钱的理由，这样选也合理。",
  },
  {
    plan: "最快从东京到大阪",
    verdict: "✗ 不适合",
    why: "东海道新干线不适用。希望号指定席单程车票在车站售票处为 ¥14,720，远低于周游券价格。",
  },
  {
    plan: "还要乘 JR 去广岛、箱根或福冈",
    verdict: "✗ 范围太窄",
    why: "山阳新干线不适用，新大阪以西乘新干线需要另外买票或使用全国版 JR Pass。",
  },
];

/**
 * 优惠：JR 东日本 2026 年 10 月 1 日新闻稿。北陆拱型铁路周游券持有人出示周游券，可在富山、石川、
 * 福井的设施享受优惠，除另有注明外为 2026 年 10 月 1 日至 2027 年 5 月 5 日。仅列部分。
 */
const benefitRows = [
  {
    place: "优惠内容",
    perk: "出示周游券享折扣或赠品",
    detail: "富山、石川、福井的数十处博物馆、商店与景点，2026 年 10 月 1 日至 2027 年 5 月 5 日。无需另外购票。各设施的期间可能不同。",
  },
  {
    place: "金泽汤涌江户村、汤涌梦二馆（金泽）",
    perk: "¥310 → ¥260",
    detail: "各馆普通门票。",
  },
  {
    place: "能登岛水族馆（石川）",
    perk: "¥1,890 → ¥1,690",
    detail: "普通门票。",
  },
  {
    place: "石川动物园",
    perk: "¥840 → ¥740",
    detail: "门票。",
  },
  {
    place: "敦贺红砖仓库立体模型馆（福井）",
    perk: "8 折，¥400 → ¥320",
    detail: "另有赠品。每张周游券仅限 1 人享受优惠。敦贺是换乘雷鸟号的车站。",
  },
  {
    place: "东寻坊塔（福井）",
    perk: "9 折",
    detail: "观景台，折扣前成人 ¥500。",
  },
  {
    place: "富山县美术馆",
    perk: "团体票价",
    detail: "馆藏展门票；外部委员会主办的展览不适用。",
  },
];

/** 表 5：与相近周游券比较。 */
const passRows = [
  {
    pass: "北陆拱型铁路周游券",
    price: `${ADULT}（7 天）`,
    covers: "北陆新干线东京–敦贺、雷鸟号、HARUKA、N'EX、东京单轨电车与线路图范围内的 JR",
    missing: "东海道与山阳新干线",
    pick: "从东京经北陆前往关西，并安排其他铁路行程",
  },
  {
    pass: "JAPAN RAIL PASS",
    price: "官网 ¥50,000，海外代理 ¥53,000（7 天）",
    covers: "全国 JR，包括北陆与东海道新干线",
    missing: "希望号与瑞穗号须另付附加费",
    pick: "一周内还要乘东海道或山阳新干线",
  },
  {
    pass: "JR东日本铁路周游券",
    price: "¥35,000（5 天）、¥50,000（10 天）",
    covers: "JR 东日本线路，北陆新干线只到上越妙高",
    missing: "富山、金泽与整个关西",
    pick: "比起金泽，更想去东北、新潟或长野",
  },
];

const buySteps = [
  {
    title: "选择购票渠道",
    desc: `JR 西日本列出三种：海外旅行社（兑换券或 E-TICKET）、JR-WEST Online Train Reservation 与日本国内旅行社。JR 东日本通过 JR-EAST Train Reservation 与海外旅行社销售。Klook 销售的是海外版。${CHECKED}核实。`,
  },
  {
    title: "注意两个购票期限",
    desc: "兑换券须在开具后 3 个月内兑换。JR-WEST Online 在乘车日 1 个月前、前一个月同一天的日本时间 10:00 开始售票，只接受信用卡，虚拟卡与无卡号的卡片无法使用。日本国内旅行社最早在使用首日 1 个月前销售。",
  },
  {
    title: "抵达日本后凭护照原件领取周游券",
    desc: "带着兑换券与护照到兑换地点。在线购买的话，带着预订号码、4 位 ID、付款用的信用卡与护照，到售票机或售票处取票。售票机需要带 IC 芯片的护照。成田、羽田第 3 航站楼、关西机场以及东京、北陆、大阪的主要车站都能领取（见下方取票地点表），JR 东日本不接受护照复印件。",
  },
  {
    title: "慎重选择开始日期",
    desc: "兑换后，开始日期、天数与票种都不能更改。周游券是连续 7 天，除非抵达当天就要乘车，否则第一天应设在第一趟长途列车的日子，而不是抵达日。",
  },
  {
    title: "每班列车乘车前先预订座位",
    desc: "在售票机或售票处预订，在线购买的话也可以在网站上预订。JR 西日本规定周游券持有人从第 7 次预订起须到售票处办理。Kagayaki（光辉号）完全没有自由席车厢，请先订好。",
  },
  {
    title: "付款前先了解退票规定",
    desc: "使用前，JR 西日本退还售价扣除 10%（每张最低 ¥220）后的金额。未兑换的兑换券向原购票的旅行社办理；已兑换的周游券只能在日本的兑换地点办理。开始使用后、因列车延误都不退款，遗失也不补发。Klook 的取消规定请看商品页。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年 JR 北陆拱型铁路周游券多少钱？",
    a: `12 岁及以上成人 ${ADULT}，6 至 11 岁儿童 ${CHILD}，连续 7 天，仅提供这一种有效期。2026 年 3 月 14 日起售出的周游券由 ¥30,000 与 ¥15,000 上调。通过海外旅行社、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本国内旅行社购买都是同一价格，每位持有人最多可带 2 名 1 至 5 岁幼儿免费乘车。${RECHECKED}在 westjr.co.jp 与 jreast.co.jp 核实。`,
  },
  {
    q: "北陆拱型铁路周游券的适用范围包括哪些？",
    a: "可乘东京–敦贺北陆新干线的指定席、敦贺到京都与大阪的特急雷鸟号、往关西机场的 HARUKA、成田特快、往羽田的东京单轨电车，以及线路图范围内的 JR 普通与快速列车。东海道与山阳新干线、绿色车厢与 GranClass 不适用，Hayabusa（隼号）与 Komachi（小町号）需另购车票。",
  },
  {
    q: "东京 → 金泽 → 京都 → 大阪，买北陆拱型铁路周游券划算吗？",
    a: `单程不划算。按区间单独购票合计 ¥21,480（东京–金泽电子车票 ¥14,400、到京都的 HOKURIKU One-way ¥6,500、京都–大阪 ¥580），比 ${ADULT} 的周游券便宜 ¥13,520。7 天内按原路回东京则为 ¥42,960，周游券省 ¥7,960；加上金泽 ⇄ 长野往返（单程 ¥8,970）这样的长途乘车也会让周游券划算。Nozomi 往返（¥29,440）更便宜，但周游券不能乘坐。${RECHECKED}根据 JR 西日本页面核实。`,
  },
  {
    q: "北陆拱型铁路周游券比 JR Pass 便宜吗？",
    a: "便宜。比官网 7 天 JAPAN RAIL PASS ¥50,000 便宜 ¥15,000，比代理价 ¥53,000 便宜 ¥18,000。如果这一周还要乘东海道或山阳新干线（例如东京 ⇄ 大阪直达或去广岛），就该买 JR Pass，因为北陆拱型铁路周游券不能乘这些线路。",
  },
  {
    q: "北陆拱型铁路周游券在哪里买、在哪里领取？",
    a: "可通过海外旅行社（兑换券或 E-TICKET，Klook 销售的就是这种）、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本国内旅行社购买。可在成田第 1、第 2·3 航站楼、羽田第 3 航站楼、关西机场，以及东京、新宿、金泽、京都、新大阪、大阪等 JR 西日本列表上的车站凭护照原件领取。兑换券须在开具后 3 个月内兑换。",
  },
];

const tours = [
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "金泽出发白川乡、高山一日巴士游",
    desc: "拼团一日游，行程标注 8 至 10 小时，由会说英语的持证导游带领，可选择回到金泽或在高山解散",
  }),
  withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
    title: "金泽出发白川乡、五箇山与飞騨高山巴士游",
    desc: "金泽出发，除了白川乡与高山老街，还会前往五箇山的合掌村落",
  }),
  withKlookLocale(hokurikuArchPass, LOCALE, {
    title: "JR 北陆拱型铁路周游券（7 天）",
    desc: "Klook 销售的东京–金泽–关西周游券：连续 7 天可乘东京–敦贺的北陆新干线，不含东海道新干线",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "JR 北陆拱型铁路周游券" }];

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

export default function ZhCnHokurikuArchPassPage({ updated }: { updated: PageUpdated }) {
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
            北陆拱型铁路周游券（Hokuriku Arch Pass）成人 ¥35,000、连续 7 天（JR 西日本简体中文页面，{dateLabel("2026-12-24", LOCALE)}核实），经金泽往返东京和大阪，7 天内不限次数乘坐 JR。下面整理价格、可乘的列车，以及在哪些情况下比按区间单独购票划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${RECHECKED}核实价格`, "JR 西日本与 JR 东日本官方数字", "是否划算的测算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>儿童（6~11 岁）</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效期</p>
                <p className={styles.verdictStatValue}>连续 7 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>东海道新干线</p>
                <p className={styles.verdictStatValue}>不适用</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 北陆拱型铁路周游券</strong>（Hokuriku Arch Pass）成人 <strong>{ADULT}</strong>，6 至 11 岁儿童 <strong>{CHILD}</strong>，<strong>连续 7 天</strong>有效（JR 西日本、JR 东日本，{RECHECKED}核实）。它是<strong>经北陆地区往返东京和大阪的周游券</strong>：可乘<strong>从东京经金泽到敦贺的北陆新干线</strong>与<strong>从敦贺到京都、大阪的雷鸟号</strong>，另含成田特快、往羽田的东京单轨电车与往关西机场的 HARUKA，但不能乘东海道与山阳新干线。因此经金泽的单程买单程票（<strong>¥21,480</strong>）更便宜，周游券要在<strong>往返都经北陆</strong>（单程票合计 ¥42,960，省 ¥7,960）或另有长途乘车时才划算。
            </p>
            <p className={styles.verdictText}>
              这是一张经北陆往返东京与大阪的周游券；如果只在北陆地区内移动，<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en">JR 北陆地区铁路周游券（英文）</Link>（只含富山、石川、福井）与<Link href="/zh-cn/guides/transport/kansai-hokuriku-area-pass">关西&北陆地区铁路周游券</Link>（关西到金泽与富山，不含东京）是更便宜的 JR 西日本周游券。它比 7 天 JR Pass（官网 ¥50,000，代理 ¥53,000；见 <Link href="/zh-cn/guides/transport/jr-pass-guide">JR Pass 价格攻略</Link>）便宜 ¥15,000 至 ¥18,000，而且到 2027 年 5 月 5 日为止，还能在富山、石川、福井的景点享受 JR 东日本的周游券持有者专享优惠。{RECHECKED}根据 JR 西日本与 JR 东日本页面核实。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看北陆拱型铁路周游券 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                只买东京–金泽车票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>2026 年 JR 北陆拱型铁路周游券价格是多少？</h2>
          <p className={styles.bodyText}>
            无论在哪里买，成人 {ADULT}、儿童 {CHILD}，连续 7 天。比 2026 年 3 月 14 日以前的 ¥30,000 贵 ¥5,000；JR 东日本 1 月的新闻稿也以同一天为准，把东京地区、中央线与大糸线加入线路图。仅提供这一种有效期，价格统一。JR 西日本的条款说明价格以购买日为准，因此与其指望在车站买到更便宜的价格，不如在日期确定后就购买。
          </p>
          <Table head={["项目", "金额", "附带条件"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{RECHECKED_ISO}。JR 西日本：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>（页面标注价格以 2026 年 1 月 28 日为准）。JR 东日本：<a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>，其 <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新闻稿</a>同样列出 ¥35,000 与 ¥17,500，以及旧价格 ¥30,000 与 ¥15,000。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陆拱型铁路周游券（兑换券）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>同一趟行程一起预订：</strong>周游券仅包含铁路交通。金泽的住宿与白川乡一日游会按日期售罄，途中预订座位也需要上网。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽–白川乡一日游 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽酒店 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券可以乘哪些列车？适用范围与路线</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            经金泽从东京到大阪，东京和大阪两地的机场列车也包含在内：北陆新干线到敦贺，换乘雷鸟号前往京都和大阪，HARUKA 到关西机场，东京则有 N&apos;EX 或东京单轨电车。可以把它想成横跨本州北侧的拱形：东京在一端，金泽在拱顶，大阪与关西机场在另一端。位于这条路线南侧的东海道新干线不在适用范围内。
          </p>
          <Table head={["列车／线路", "能否使用", "说明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{RECHECKED_ISO}。适用范围依据 JR 西日本的周游券页面（<a href={WEST_URL} target="_blank" rel="noopener noreferrer">westjr.co.jp</a>），成田特快一行依据 JR 东日本的运输条款（<a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp</a>），2026 年 3 月的范围扩大依据 JR 东日本 <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026 年 1 月 28 日新闻稿</a>。适用范围的边界画在 JR 西日本的线路图图片上，没有用文字列出，行程靠近边界时请打开线路图确认。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>东京 → 金泽 → 京都 → 大阪，北陆拱型铁路周游券划算吗？</h2>
          <p className={styles.bodyText}>
            只有在单程行程之外再增加其他铁路行程，购买周游券才划算：东京 → 金泽 → 京都 → 大阪按区间单独购票为 ¥21,480（续行到关西机场为 ¥23,380），周游券是 {ADULT}，而 ¥50,000 的 7 天 JR Pass 在每条常见路线上也都不划算。下表只用运营公司公布的票价，加总经典路线的费用。其中两项是外国游客优惠车票，因为能查到的公开票价只有这些，若改用普通票价计算，总额会略高。旺季新干线票价未列入。如果想看逐日使用周游券列车的冬季路线（东京、长野、金泽、白川乡、京都、大阪），<Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en">北陆冬季行程（英文）</Link>以 5 天单程行程做了同样的测算。
          </p>
          <Table head={["区间（成人 1 名，单程）", "票价", "数据来源", "说明"]}>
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
            <Table head={["行程", "计算", "单独购票合计", `北陆拱型（${ADULT}）`, "JR Pass 7 天（¥50,000）"]}>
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
            最近核实日期：{RECHECKED_ISO}。东京–金泽 ¥14,400、金泽–长野 ¥8,970：<a href={E5489_URL} target="_blank" rel="noopener noreferrer">JR 西日本 e5489 新干线电子车票</a>。金泽–京都 ¥6,500：<a href={HOKURIKU_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HOKURIKU_ONEWAY_URL}</a>。大阪–关西机场 ¥1,900：<a href={HARUKA_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HARUKA_ONEWAY_URL}</a>。周游券：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR 北陆拱型铁路周游券 →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["你的行程", "建议", "原因"]}>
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
            最近核实日期：{RECHECKED_ISO}。周游券、HOKURIKU One-way 与 HARUKA One-way 价格依据 westjr.co.jp，东京–金泽与金泽–长野依据 JR 西日本 e5489 电子车票页面，JR 东日本“约 38,000 日元”的示例依据其周游券页面。京都–大阪 ¥580 依据 JR 西日本票价表（2026 年 11 月 27 日），希望号 ¥14,720 依据 JR 东海与 JR 西日本（2026 年 11 月 21 日），JR Pass ¥50,000 为官网价格。周游券：<a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> 与 <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>该买哪一种：</strong>一周内加入长途新干线往返就买周游券，经金泽只走一趟就按区间单独购票。无论哪一种，金泽的住宿与白川乡一日游都不含在周游券内，而且按日期销售，日期确定后请在商品页确认价格、剩余名额与取消规定。2027 年 1 月 4 场须提前预约的点灯活动，请先看<Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up">白川乡点灯 2027 攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看北陆拱型铁路周游券 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽酒店 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽出发白川乡一日游 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            无论选哪一种，付款前请先确认两件事。<strong>你的出行日期落在 JR 西日本的哪个季节</strong>，因为 ¥14,400 是普通时期的价格。还有<strong>商品页的取消规定</strong>，因为优惠车票与周游券的退票规定不同，周游券兑换后，这一周的日期就很难更改。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看北陆拱型铁路周游券 →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看东京–金泽车票价格 →
            </KlookLink>
          </div>
        </section>

        {/* 14 Dec 2026 (R02): same tables as the English page. */}
        <HokurikuArchExtras locale="zh-cn" part="tokaido" />
        <HokurikuArchExtras locale="zh-cn" part="stops" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券 vs JR Pass，哪个更便宜？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            东京–金泽–大阪的一周行程，北陆拱型铁路周游券比 JR Pass 更便宜：比官网的便宜 ¥15,000，比海外代理的便宜 ¥18,000。只有这一周还要乘东海道或山阳新干线时，JR Pass 多出的价格才值得。同一张线路图的东侧，<Link href="/zh-cn/guides/transport/jr-east-pass" style={linkStyle}>JR东日本铁路周游券</Link>适用东北、新潟与长野，5 天 ¥35,000，但北陆新干线只到上越妙高，到不了金泽（JR 东日本，2026-11-17 核实）。
          </p>
          <Table head={["周游券", "价格（成人）", "适用范围", "不适用", "适合谁"]}>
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
            北陆拱型铁路周游券于{CHECKED}核实。JAPAN RAIL PASS 价格于{JR_PASS_CHECKED}根据 japanrailpass.net 核实。JR东日本铁路周游券价格依据本站攻略，{EAST_CHECKED}核实。全国版周游券的测算工具请看 <Link href="/zh-cn/guides/transport/jr-pass-guide" style={textLink}>JR Pass 攻略</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>机场列车</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券可以乘成田特快或 HARUKA 吗？</h2>
          <p className={styles.bodyText}>
            两者都可以。JR 西日本把 <strong>HARUKA</strong> 列为周游券可乘的指定席特急，所以关西机场到京都、新大阪或大阪都在范围内；JR 东日本的运输条款适用成田机场–东京的<strong>成田特快</strong>，没有预订座位时可坐任何空位。往羽田则乘东京单轨电车，JR 西日本同样有列出。雷鸟号也可以乘：新干线现在通到敦贺，所以从金泽前往京都或大阪要在敦贺换乘。请在乘车前预订座位，绿色车厢须另购车票。最近核实日期：{RECHECKED_ISO}，<a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 西日本</a>与 <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">JR 东日本运输条款</a>。机场交通的细节请看 <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA 与南海 Rapi:t 比较</Link>与 <Link href="/guides/transport/skyliner-vs-nex" hrefLang="en" style={linkStyle}>Skyliner 与 N&apos;EX 比较（英文）</Link>。
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-thunderbird. */}
          <ThunderbirdLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>电子车票</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券的 E-TICKET 可以预订座位吗？</h2>
          <p className={styles.bodyText}>
            可以，但要先在日本把 E-TICKET 兑换成周游券。海外旅行社销售的 E-TICKET 是兑换券：在取票车站的绿色售票机扫描二维码或输入兑换券号码（Exchange Order No.），输入开始日期并读取带 IC 芯片的护照，就会发出周游券（护照没有 IC 芯片请到售票处）。之后每班列车乘车前，在售票机或售票处预订座位。
          </p>
          <p className={styles.bodyText}>
            兑换和预约座位时须遵守以下三项规定。JR 西日本的在线座位预订只限通过 JR-WEST ONLINE TRAIN RESERVATION 购买的周游券。周游券发出后不能更改开始日期，E-TICKET 必须在开具后 3 个月内兑换。如持未兑换的 E-TICKET 乘车，须在车上按全价另行购票。最近核实日期：{RECHECKED_ISO}，<a href={WEST_ETICKET_URL} target="_blank" rel="noopener noreferrer">{WEST_ETICKET_URL}</a> 与 <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 西日本周游券页面</a>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>周游券持有者专享优惠</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券有优惠活动吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            有。这是周游券持有者专享优惠，并非周游券本身降价。2026 年 10 月 1 日至 2027 年 5 月 5 日 JR 东日本举办“Ikitai Tabetai Nihonkai!”活动，活动期间，北陆拱型铁路周游券持有者在富山、石川、福井的相关设施出示周游券，即可享受折扣或获赠礼品。周游券本身仍是 {ADULT}。
          </p>
          <Table head={["地点", "出示周游券", "条件"]}>
            {benefitRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perk}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{PRESS_CHECKED_ISO}。JR 东日本 2026 年 10 月 1 日新闻稿，<a href={EAST_PRESS_URL} target="_blank" rel="noopener noreferrer">{EAST_PRESS_URL}</a>；完整列表可从 JR 东日本的周游券页面链接查看。各设施的优惠内容或开放时间可能变动，前往前请先确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>路线</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券可以从东京乘到大阪吗？</h2>
          <p className={styles.bodyText}>
            可以，但只能经北陆地区前往：北陆新干线到敦贺，再换乘雷鸟号。直达的东海道新干线不适用。如果只是往返两座城市，东海道新干线指定席单程车票在车站售票处为希望号 ¥14,720、光号 ¥14,400（{CHECKED}在<Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>东京到大阪新干线攻略</Link>核实）。只有把金泽排在中间，这条拱形路线才有意义。行程前半段请看<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>东京到金泽新干线攻略（英文）</Link>：Kagayaki（光辉号）与 Hakutaka（白鹰号）的比较，以及用于和周游券比较的单程票价。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票方式</span>
          <h2 className={styles.sectionTitle}>北陆拱型铁路周游券在哪里买？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可通过 Klook 等海外代理（兑换券）、JR-WEST Online Train Reservation、JR-EAST Train Reservation 或日本国内旅行社购买，价格都是 {ADULT}。每种方式最后都要在日本的 JR 售票处或售票机，凭护照原件领取。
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
              查看北陆拱型铁路周游券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            列出 eSIM 是因为预订座位与更改行程都要用手机处理。其他选择请看<Link href="/zh-cn/guides/esim/best-esim-japan" style={textLink}>日本 eSIM 推荐</Link>比较。
          </p>
        </section>

        <HokurikuArchExtras locale="zh-cn" part="pickup" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>北陆路线的中途停留地</span>
          <h2 className={styles.sectionTitle}>在金泽住哪里、预订什么？</h2>
          <p className={styles.bodyText}>
            周游券只包含铁路交通，不包含住宿和沿途游览，因此请提前预订住宿并安排好行程。一般会在金泽过夜。富山是往东京方向的下一个新干线停靠站。白川乡不在周游券范围内，从金泽出发的导游一日游最简单。其他方式的比较请看<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山与白川乡攻略（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽酒店 →
            </KlookLink>
            <KlookLink href={TOYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              富山酒店 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              金泽出发白川乡一日游 →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            从大阪而不是东京出发？<Link href="/zh-cn/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>关西&北陆地区铁路周游券</Link>7 天可从关西到金泽与富山，<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>JR 北陆地区铁路周游券（英文）</Link>4 天只限北陆地区内，<Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陆地区周游券（英文）</Link>加上往白川乡的巴士，<Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地区铁路周游券（英文）</Link>则可到广岛与博多。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="同一趟行程可一起预订"
          intro="周游券仅包含铁路交通，不含当天的行程。白川乡不在周游券范围内，因此常会加订从金泽出发的导游一日游。请打开商品页确认当前价格、出行日期的剩余名额与取消规定。"
          tours={tours}
        />

        <BookingEsimCard lead="预订座位与站台变更都在手机上确认。抵达日本前先准备好上网。" />

        <Related
          items={[
            { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽新干线（英文）" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金泽 2 天行程：金泽与白川乡（英文）" },
            { href: "/zh-cn/guides/transport/jr-east-pass", title: "JR东日本铁路周游券 2026：5 天 ¥35,000，东北与长野新潟地区是否划算" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：10 月 1 日新价格与是否划算" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山与白川乡一日游（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "东京出发轻井泽一日游（英文）" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（英文）" },
            { href: "/zh-cn/guides/transport/kintetsu-rail-pass", title: "近铁周游券 2026：1、2、5 日券价格与是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先加总每段票价，再做决定</h2>
            <p className={styles.ctaBannerDesc}>
              7 天 {ADULT} 的周游券，适合一周内另外安排长途铁路行程的情况。经金泽只走一趟的话，按区间单独购票更便宜。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看北陆拱型铁路周游券 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京–金泽车票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
