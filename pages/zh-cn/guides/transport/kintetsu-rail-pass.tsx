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
import {
  iseFutamiBusTourOsaka,
  iseShrineOkageGuidedTour,
  jrKansaiAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraHotels,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/transport/kintetsu-rail-pass, as of 2026-12-05 (task
// jtk-20261205-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, fare, date and source is the English page's (kintetsu.co.jp pass pages
// re-read 4 Dec 2026, AONIYOSHI fares 27 Nov 2026, fare tables 4 Nov 2026); nothing added and no
// first-hand claims.
// Title term: 近铁周游券 — Kintetsu's own Simplified Chinese pass page (kintetsu.co.jp/foreign/
// chinese-kan/ticket/, title "近铁周游券（KINTETSU RAIL PASS）") and Simplified results; the
// longer 近铁电车周游券 appears in the same page's headings, so the description carries it too.
// Station and bus names follow Kintetsu's Chinese pages; train names stay Latin as Kintetsu writes them.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kintetsu-rail-pass";
const TITLE = "近铁周游券 2026：1、2、5 日券价格与是否划算";
const H1 = "近铁周游券（KINTETSU RAIL PASS）2026：1、2、5 日券价格与是否划算";
const DESC =
  "近铁周游券（近铁电车周游券）价格：1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700。特急券另购，仅凭 JR Pass 无法乘坐近铁。整理哪些行程买周游券才划算。";

const CHECKED = dateLabel("2026-12-04", LOCALE);
const FARES_CHECKED = dateLabel("2026-11-04", LOCALE);
const KANSAI_CHECKED = dateLabel("2026-11-03", LOCALE);
const ISE_PASS_CHECKED = dateLabel("2026-11-28", LOCALE);
const LAST_CHECKED = "2026-12-04";
const AONI_CHECKED = dateLabel("2026-11-27", LOCALE);
const AONI_LAST_CHECKED = "2026-11-27";

const OFFICIAL_PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const OFFICIAL_AONIYOSHI_URL = "https://www.kintetsu.co.jp/senden/aoniyoshi/";
const OFFICIAL_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const OFFICIAL_JRP_URL = "https://japanrailpass.net/en/use/conditions-for-use/";

const PASS_URL = klookFor(kintetsuRailPass.url, LOCALE);
const NARA_TOUR_URL = klookFor(kyotoNaraKiyomizuTour.url, LOCALE);
const KANSAI_PASS_URL = klookFor(jrKansaiAreaPass.url, LOCALE);
const ISE_TOUR_URL = klookFor(iseShrineOkageGuidedTour.url, LOCALE);
const ISE_BUS_URL = klookFor(iseFutamiBusTourOsaka.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const NARA_HOTELS_URL = klookFor(naraHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 价格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：四种周游券。第一行是结论。 */
const priceRows = [
  {
    pass: "结论",
    adult: "¥1,900–¥6,700",
    child: "成人半价",
    valid: "1、2 或 5 天",
    zone: "1 日券／2 日券：大阪、奈良、京都。5 日券／plus：近铁全线，包括名古屋与伊势志摩",
    express: "一律不含，需另购特急券",
    bus: "5 日券以外的 3 种可乘奈良交通巴士；伊势志摩的巴士只限 plus",
  },
  {
    pass: "1 日券",
    adult: "¥1,900",
    child: "¥950",
    valid: "仅限使用当天",
    zone: "大阪难波–近铁奈良、京都–筒井、长田–生驹、鸟居前–生驹山上",
    express: "另付：难波–奈良 ¥520；AONIYOSHI ¥520 + ¥210",
    bus: "奈良交通巴士：奈良公园、西之京、法隆寺",
  },
  {
    pass: "2 日券",
    adult: "¥3,700",
    child: "¥1,850",
    valid: "连续 2 天",
    zone: "大阪府、奈良县、京都府内的近铁全线",
    express: "另付：难波–京都 ¥920；AONIYOSHI ¥920 + ¥210",
    bus: "奈良交通巴士：上述区间再加飞鸟、室生、山之边之道",
  },
  {
    pass: "5 日券",
    adult: "¥4,900",
    child: "¥2,450",
    valid: "连续 5 天",
    zone: "近铁全线加伊贺铁道，可到名古屋、伊势与志摩",
    express: "另付：难波或名古屋–伊势市普通座席 ¥1,340；HINOTORI 与 Shimakaze 的高级座席更贵",
    bus: "不含",
  },
  {
    pass: "5 日券 plus",
    adult: "¥6,700",
    child: "¥3,350",
    valid: "连续 5 天",
    zone: "近铁全线加伊贺铁道",
    express: "与 5 日券相同，一律另购",
    bus: "奈良交通巴士、三重交通巴士与鸟羽市 Kamome（海鸥）巴士的指定区间",
  },
];

/** 表 2：适用范围。 */
const coverageRows = [
  {
    service: "结论",
    allowed: "只限近铁列车",
    note: "在周游券适用范围内的普通列车与急行无需另购车票。特急列车（AONIYOSHI、HINOTORI、Shimakaze 等）需另购特急券。不能乘坐 JR 列车、大阪地铁与机场列车。",
  },
  {
    service: "近铁普通列车与急行",
    allowed: "✓ 适用范围内",
    note: "近铁说明急行（EXPRESS）与普通列车（LOCAL）仅凭周游券或普通乘车票即可乘坐。适用范围因周游券种类而异。",
  },
  {
    service: "特急列车",
    allowed: "✗ 另购车票",
    note: "近铁说明仅凭周游券不能乘坐特急。特急全车为指定席，需另购特急券。周游券只包含基本车费。",
  },
  {
    service: "观光列车的特别座席",
    allowed: "✗ 另付费用",
    note: "Shimakaze、HINOTORI、Blue Symphony 与 AONIYOSHI 都属于特急，规则相同，高级座席还要再加价。",
  },
  {
    service: "伊贺铁道",
    allowed: "✓ 5 日券与 plus",
    note: "两种 5 日券的页面都有列出。请向站务人员出示电子子票（Mini Ticket）画面，不要扫码。",
  },
  {
    service: "登山缆车（Cable Car）",
    allowed: "✓ 列明的区间",
    note: "近铁的电子车票说明写有向站务人员出示电子子票画面乘坐登山缆车的方法。1 日券的范围列有鸟居前–生驹山上。",
  },
  {
    service: "空中索道（Ropeway）",
    allowed: "✗ 不能乘坐",
    note: "近铁说明周游券不能用于空中索道，所以 5 日券 plus 虽然可以乘坐前往御在所索道的巴士，但周游券不适用于空中索道。",
  },
  {
    service: "巴士",
    allowed: "◐ 因票种而异",
    note: "1 日券与 2 日券：只有奈良交通巴士。5 日券：不含。5 日券 plus：奈良交通巴士、三重交通巴士与鸟羽市 Kamome 巴士。",
  },
  {
    service: "大阪地铁、京都市营地铁与阪神",
    allowed: "✗ 不能乘坐",
    note: "直通列车驶出近铁线路时，请在最后一个近铁车站（长田、大阪难波或竹田）下车，或在上车站购买普通车票。",
  },
  {
    service: "JR 线路与关西机场列车",
    allowed: "✗ 不能乘坐",
    note: "这是近铁的周游券，不适用于两种机场列车。往返机场的交通请另行安排。",
  },
];

/** 表 3：成人车费，依据近铁票价表。 */
const fareRows = [
  { journey: "结论", basic: "周游券包含", express: "一律要付", total: "没有周游券时" },
  { journey: "大阪难波 → 近铁奈良", basic: "¥680", express: "¥520", total: "¥1,200" },
  { journey: "京都 → 近铁奈良", basic: "¥760", express: "¥520", total: "¥1,280" },
  { journey: "大阪难波 → 京都", basic: "¥1,140", express: "¥920", total: "¥2,060" },
  { journey: "大阪难波 → 伊势市", basic: "¥2,170", express: "¥1,340", total: "¥3,510" },
  { journey: "大阪难波 → 贤岛", basic: "¥2,770", express: "¥1,640", total: "¥4,410" },
  { journey: "京都 → 伊势市", basic: "¥2,430", express: "¥1,640", total: "¥4,070" },
  { journey: "近铁名古屋 → 伊势市", basic: "¥1,740", express: "¥1,340", total: "¥3,080" },
  { journey: "近铁名古屋 → 贤岛", basic: "¥2,370", express: "¥1,640", total: "¥4,010" },
  { journey: "大阪难波 → 近铁名古屋", basic: "¥2,860", express: "¥1,930", total: "¥4,790" },
];

/** 表 4：按基本车费计算是否划算，因为近铁周游券不包含特急费用。 */
const worthRows = [
  {
    plan: "结论",
    sum: "单纯往返一趟通常不划算；串联两段行程通常划算",
    pass: "所有票种",
    verdict: "把基本车费加起来比较",
  },
  { plan: "大阪 ⇄ 奈良往返", sum: "¥680 × 2 = ¥1,360", pass: "1 日券 ¥1,900", verdict: "✗ 多花 ¥540" },
  { plan: "京都 ⇄ 奈良往返", sum: "¥760 × 2 = ¥1,520", pass: "1 日券 ¥1,900", verdict: "✗ 多花 ¥380" },
  {
    plan: "同一天大阪 → 奈良 → 京都 → 大阪",
    sum: "¥680 + ¥760 + ¥1,140 = ¥2,580",
    pass: "1 日券 ¥1,900",
    verdict: "✓ 省 ¥680",
  },
  {
    plan: "上述大阪、奈良、京都的环线行程，第二天再从大阪往返奈良",
    sum: "¥2,580 + ¥1,360 = ¥3,940",
    pass: "2 日券 ¥3,700",
    verdict: "✓ 省 ¥240",
  },
  {
    plan: "京都 → 伊势市，再从伊势市 → 大阪难波",
    sum: "¥2,430 + ¥2,170 = ¥4,600",
    pass: "5 日券 ¥4,900",
    verdict: "✗ 多花 ¥300",
  },
  {
    plan: "京都 → 伊势市 → 大阪难波，再加大阪 ⇄ 奈良往返",
    sum: "¥4,600 + ¥1,360 = ¥5,960",
    pass: "5 日券 ¥4,900",
    verdict: "✓ 省 ¥1,060",
  },
  { plan: "大阪 ⇄ 伊势市往返", sum: "¥2,170 × 2 = ¥4,340", pass: "5 日券 ¥4,900", verdict: "✗ 多花 ¥560" },
  { plan: "大阪 ⇄ 贤岛往返", sum: "¥2,770 × 2 = ¥5,540", pass: "5 日券 ¥4,900", verdict: "✓ 省 ¥640" },
  { plan: "名古屋 ⇄ 伊势市往返", sum: "¥1,740 × 2 = ¥3,480", pass: "5 日券 ¥4,900", verdict: "✗ 多花 ¥1,420" },
  { plan: "名古屋 ⇄ 贤岛往返", sum: "¥2,370 × 2 = ¥4,740", pass: "5 日券 ¥4,900", verdict: "✗ 多花 ¥160" },
  {
    plan: "大阪 → 伊势市 → 名古屋，再加大阪 ⇄ 奈良往返",
    sum: "¥2,170 + ¥1,740 + ¥1,360 = ¥5,270",
    pass: "5 日券 ¥4,900",
    verdict: "✓ 省 ¥370",
  },
];

/** 表 5：去奈良选近铁还是 JR。 */
const compareRows = [
  {
    item: "结论",
    kintetsu: "住在难波，去奈良、伊势或吉野",
    jr: "从关西机场入境，或行程以 JR 为主",
  },
  {
    item: "价格",
    kintetsu: "1 日券 ¥1,900，或从大阪难波单程 ¥680",
    jr: `1 天 ¥2,700 至 4 天 ¥6,700，${KANSAI_CHECKED}核实`,
  },
  {
    item: "奈良的车站",
    kintetsu: "近铁奈良站，两站中步行到奈良公园较近的一站",
    jr: "JR 奈良站，离公园稍远",
  },
  {
    item: "从京都到奈良",
    kintetsu: "乘特急约 34 分钟（需付周游券不含的特急费用）",
    jr: "乘 JR 快速约 41 分钟",
  },
  {
    item: "关西机场",
    kintetsu: "不能乘坐",
    jr: "可乘 HARUKA",
  },
  {
    item: "奈良的巴士",
    kintetsu: "1 日券、2 日券与 5 日券 plus 可乘奈良交通巴士，5 日券不可",
    jr: "不能乘坐",
  },
  {
    item: "伊势神宫",
    kintetsu: "5 日券（¥4,900）与 5 日券 plus 可到伊势市、鸟羽与贤岛",
    jr: `不能乘坐。JR 的伊势、熊野、和歌山地区周游券（Ise-Kumano-Wakayama Area Tourist Pass）5 天 ¥16,500，${ISE_PASS_CHECKED}核实`,
  },
  {
    item: "其他范围",
    kintetsu: "5 日券可到伊势、志摩与名古屋",
    jr: "神户、姬路等 JR 西日本关西地区",
  },
];

/** 表 6：AONIYOSHI，成人，两人共用双人座席时每人金额。 */
const aoniyoshiRows = [
  { journey: "结论", basic: "周游券包含", express: "另付", special: "另付", withPass: "¥730–¥1,130" },
  { journey: "大阪难波 ⇄ 近铁奈良", basic: "¥680", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "京都 ⇄ 近铁奈良", basic: "¥760", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "大阪难波 ⇄ 京都", basic: "¥1,140", express: "¥920", special: "¥210", withPass: "¥1,130" },
];

const buySteps = [
  {
    title: "在网上或通过海外旅行社购买",
    desc: `近铁以电子车票形式在网上 24 小时销售这张周游券，也通过 Klook 等海外旅行社销售。一个订单最多 4 张。${FARES_CHECKED}核实。`,
  },
  {
    title: "无需领取实体票",
    desc: "周游券是显示在手机上的动态二维码，无需到车站领取纸质车票。从近铁购买的周游券用浏览器从凭证打开，Klook 的博客则说明在 App 内激活。如商品页面另有说明，请按凭证上的指示操作。",
  },
  {
    title: "购买后 180 天内开始使用，并在使用当天激活",
    desc: "近铁说明周游券须在购买后 180 天内开始使用。请在第一天点击 Activate Tickets。激活后无法取消，激活其中 1 张电子子票，其余也会一并激活。",
  },
  {
    title: "在检票闸机扫描实时更新的二维码",
    desc: "二维码每 5 分钟更新一次，所以截图无法使用，而且需要联网。请关闭浏览器的自动翻译与深色模式。多人共用一部手机时，其他人先进站，持手机的乘客最后进站。",
  },
  {
    title: "另行购买特急券",
    desc: "可在近铁网站、特急券售票处或售票机购买。可以只买特急券，基本车费由周游券包含。在网站购买的车票，请在同一网站改签。",
  },
  {
    title: "随身携带护照",
    desc: "周游券仅限以“短期滞在”身份入境的外国游客使用，不可转让，近铁也请游客随身携带护照以便出示。Klook 商品页面注明持日本护照者与日本居民不能购买。",
  },
  {
    title: "付款前先确认退款规定",
    desc: "近铁的使用条件写明，在网上或通过旅行社购买的周游券不能在车站售票处退款，列车延误也不退款。激活后无法取消。通过 Klook 购买时，适用商品页面上的取消规定。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "近铁周游券多少钱？",
    a: `12 岁以上成人：1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700。6 至 11 岁儿童为 ¥950、¥1,850、¥2,450、¥3,350，未满 6 岁免费。4 种周游券均不包含特急费用。${CHECKED}在 kintetsu.co.jp 核实。`,
  },
  {
    q: "去奈良和京都，买近铁周游券划算吗？",
    a: "要往返超过一趟才划算。大阪难波–奈良往返 ¥1,360、京都–奈良往返 ¥1,520，都低于 1 日券的 ¥1,900。如果同一天按三角路线游览大阪、奈良、京都（基本车费 ¥2,580），可省 ¥680。以上只计算基本车费，因为近铁周游券不包含特急费用。",
  },
  {
    q: "JR Pass 可以乘坐近铁吗？",
    a: "不能。日本铁路通票（JR Pass）是 JR 集团的票券，其使用条件写明 JR 以外公司运营的线路需另付车费；列出的少数非 JR 区间中也没有近铁。JR关西地区铁路周游券同样不能乘坐近铁。持 JR Pass 的游客可以从京都改乘 JR 奈良线到 JR 奈良站。",
  },
  {
    q: "近铁周游券包含近铁特急吗？",
    a: "不包含。4 种周游券都只包含基本车费，需另购特急券：普通座席大阪难波–奈良 ¥520、大阪难波–京都 ¥920、到伊势市 ¥1,340。仅凭 JR Pass 也无法乘坐。观光列车 AONIYOSHI 还需要特别车厢券：两人共用双人座席时，成人每人大阪难波或京都–近铁奈良 ¥520 + ¥210 = ¥730，大阪难波–京都 ¥920 + ¥210 = ¥1,130。原则上除周四外每天运行。",
  },
  {
    q: "去奈良和伊势，选近铁周游券还是 JR关西地区铁路周游券？",
    a: "去伊势就选近铁周游券 5 日券或 5 日券 plus。JR关西地区铁路周游券到不了伊势，近铁的 1 日券与 2 日券也只限大阪、奈良、京都范围。单纯的名古屋–伊势市往返基本车费 ¥3,480，大阪难波–伊势市往返 ¥4,340，都低于 ¥4,900 的周游券，所以要再去贤岛或多安排一天行程才划算。到伊势市的特急每趟另付 ¥1,340。",
  },
];

const tours = [
  withKlookLocale(kintetsuRailPass, LOCALE, {
    title: "近铁周游券（1 日、2 日、5 日、plus）",
    desc: "Klook 销售的电子周游券，可乘坐大阪、奈良、京都、名古屋与三重的近铁列车。需另行购买特急券",
  }),
  withKlookLocale(kyotoNaraKiyomizuTour, LOCALE, {
    title: "京都、奈良一日游：清水寺、伏见稻荷与奈良公园",
    desc: "以寺庙与神社为主的同一天行程，可从大阪或京都出发",
  }),
  withKlookLocale(iseShrineOkageGuidedTour, LOCALE, {
    title: "伊势神宫与托福横丁导览团",
    desc: "到达伊势后由导游带你参拜神宫、逛托福横丁。乘周游券前往伊势，再参加当地导游团",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "近铁周游券" }];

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

export default function ZhCnKintetsuRailPassPage({ updated }: { updated: PageUpdated }) {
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
            可乘坐大阪、奈良、京都、名古屋与伊势志摩近铁列车的 4 种电子周游券。以下整理各票种价格，并用车费计算哪些行程买周游券才划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}核实价格`, "近铁官方数字", "是否划算的计算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>1 日券／2 日券</p>
                <p className={styles.verdictStatValue}>¥1,900 / ¥3,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5 日券／5 日券 plus</p>
                <p className={styles.verdictStatValue}>¥4,900 / ¥6,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>儿童（6–11 岁）</p>
                <p className={styles.verdictStatValue}>半价</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急</p>
                <p className={styles.verdictStatValue}>需另购特急券</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>近铁周游券</strong>（KINTETSU RAIL PASS）成人 <strong>1 天 ¥1,900</strong>、<strong>2 天 ¥3,700</strong>、<strong>5 天 ¥4,900</strong>、<strong>5 日券 plus ¥6,700</strong>（儿童 ¥950 至 ¥3,350），{CHECKED}在 kintetsu.co.jp 核实。特急券一律另购（大阪难波–奈良 ¥520），而且<strong>仅凭 JR Pass 无法乘坐近铁</strong>，持 JR Pass 的游客要付京都–近铁奈良车费 ¥760，或乘 JR 到 JR 奈良站。
            </p>
            <p className={styles.verdictText}>
              1 日券与 2 日券可乘大阪、奈良、京都一带的近铁线路，两种 5 日券可到名古屋与伊势志摩。有串联两段行程才划算，例如同一天游览大阪、奈良、京都（车费 ¥2,580）；单纯往返奈良（¥1,360）则不划算。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看近铁周游券 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                或参加奈良导览一日游 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Next step: the localized counterpart of the English page's <NextStepCards set={...} />. */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>先准备二维码周游券需要的手机上网，再购买周游券</h2>
          <p className={styles.bodyText}>周游券是每 5 分钟更新一次的动态二维码，进站时手机必须联网。</p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>eSIM</span>
              <span className={styles.sameDayTitle}>{"Klook 日本 eSIM"}</span>
              <span className={styles.sameDayWhy}>检票口不接受截图，整个行程请保持手机联网。</span>
              <span className={styles.sameDayCta}>查看 Klook eSIM 套餐 →</span>
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>铁路周游券</span>
              <span className={styles.sameDayTitle}>{"近铁周游券（1、2 或 5 日）"}</span>
              <span className={styles.sameDayWhy}>1 日券与 2 日券可到大阪、奈良、京都；5 日券可到名古屋与伊势志摩。</span>
              <span className={styles.sameDayCta}>查看近铁周游券 →</span>
            </KlookLink>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>住宿</span>
              <span className={styles.sameDayTitle}>{"难波酒店"}</span>
              <span className={styles.sameDayWhy}>前往奈良的近铁列车从大阪难波发车。</span>
              <span className={styles.sameDayCta}>在 Klook 查看酒店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上链接前往 Klook，Klook 支付的佣金不会增加你的费用。价格与可预订情况以 Klook 为准，请在商品页面选择你的出行日期，查看相关价格和预订情况。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>近铁周游券多少钱？</h2>
          <p className={styles.bodyText}>
            共有 4 种周游券，主要区别在于可乘坐的范围。1 日券与 2 日券只限大阪、奈良、京都一带，5 日券可到名古屋、伊势与志摩。成人为 12 岁以上，儿童为 6 至 11 岁，未满 6 岁免费。
          </p>
          <Table head={["票种", "成人", "儿童", "有效期", "近铁适用范围", "特急与 AONIYOSHI", "巴士"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.zone}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.bus}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            每种周游券另附约 40 家（1 日券与 2 日券）或约 70 家（5 日券）设施的优惠，每家设施限用 1 次。特急费用为成人、普通座席金额，取自近铁票价表。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}（价格）与 {AONI_LAST_CHECKED}（AONIYOSHI 费用）。
            <a href={OFFICIAL_PASS_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_PASS_URL}</a>、
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              购买近铁周游券（1、2 或 5 日）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>近铁周游券可以乘坐哪些交通工具？</h2>
          <Table head={["交通工具", "能否使用", "说明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            依据近铁的周游券、使用条件、电子车票与 FAQ 页面，{FARES_CHECKED}核实；价格与特急规则于{CHECKED}再次核实。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>特急</span>
          <h2 className={styles.sectionTitle}>近铁特急包含在内吗？</h2>
          <p className={styles.bodyText}>
            不包含。近铁周游券与 JR Pass 都不含近铁特急，需另购特急券（大阪难波–奈良 ¥520、大阪难波–京都 ¥920、到伊势市 ¥1,340）。近铁说明仅凭周游券不能乘坐特急，而且特急全车为指定席。实际上周游券包含的是基本车费，再加上下表第三列的特急费用。急行与普通列车无需另付费用。所以每段行程要考虑的，是节省的时间值不值得付特急费用，而不是周游券能不能乘坐。
          </p>
          <p className={styles.bodyText}>
            可以在网上单独购买特急券并选座，也可以在车站售票处或售票机购买。网上购买的特急券可免费改签列车 3 次，其他特急券只能在发车前改签 1 次。退款只限列车发车前，并扣除手续费。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>AONIYOSHI</span>
          <h2 className={styles.sectionTitle}>近铁周游券可以乘坐 AONIYOSHI 吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可以，但成人每人要另付 ¥730 至 ¥1,130。AONIYOSHI 是运行于大阪难波、近铁奈良与京都之间的观光特急，周游券包含基本车费，另需购买特急券与特别车厢券。原则上除周四外每天运行，近铁不销售与其他特急连乘的特急券。
          </p>
          <Table head={["区间", "基本车费", "特急费用", "特别车厢费用", "持周游券需另付"]}>
            {aoniyoshiRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.special}</td>
                <td className={styles.tdPrice}>{row.withPass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            成人每人金额，适用于两人共用双人座席，或三至四人共用沙龙座席。儿童半价，不足 ¥10 的部分进位。一人单独使用双人座席时，还要另买一张儿童特急券与特别车厢券。依据近铁 AONIYOSHI 页面，{AONI_CHECKED}核实。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{AONI_LAST_CHECKED}。
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以乘坐近铁吗？</h2>
          <p className={styles.bodyText}>
            不能。日本铁路通票是 JR 集团的票券，其使用条件写明 JR 以外公司运营的线路需另付车费；列出的少数非 JR 区间中也没有近铁。JR关西地区铁路周游券同样不能乘坐近铁。持有{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              JR Pass（英文）
            </Link>
            的游客，可以从京都改乘 JR 奈良线到 JR 奈良站，或付京都–近铁奈良的近铁车费 ¥760。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。
            <a href={OFFICIAL_JRP_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_JRP_URL}</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>去奈良和京都，近铁周游券划算吗？</h2>
          <p className={styles.bodyText}>
            要有串联两段行程才划算：单纯的大阪–奈良往返（¥1,360）或京都–奈良往返（¥1,520）都低于 1 日券的 ¥1,900，同一天游览大阪、奈良、京都（¥2,580）则可省 ¥680。请把你每天的基本车费加起来比较。特急费用无论有没有周游券都要付，所以不计入。下表车费均为成人单程，取自近铁票价表。儿童车费为成人车费的一半，不足 ¥10 的部分进位。
          </p>
          <Table head={["区间（单程）", "基本车费", "特急费用", "合计"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            依据近铁特急票价表，{FARES_CHECKED}与 2026 年 3 月 14 日起的票价表核对。大阪难波、京都与奈良的区间于{AONI_CHECKED}依据近铁 AONIYOSHI 票价表再次核实，没有变化。特急费用为普通座席金额，高级座席更贵。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{AONI_LAST_CHECKED}（大阪、京都与奈良车费）与 2026-11-04（伊势与名古屋车费）。
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>、
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_FARES_URL}</a>
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["你的行程", "基本车费", "周游券", "结果"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>测算结果：</strong>单纯往返一趟通常不划算，串联两段行程通常划算。设施优惠与巴士可能改变结果，但本页没有核实巴士车费，所以没有计入，<strong>5 日券 plus</strong> 也因此不在表中。它比 5 日券贵 ¥1,800，只有在伊势、鸟羽与志摩多次乘坐巴士时才值得购买，请先查好乘坐巴士那几天的车费。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看近铁周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>近铁周游券与 JR关西地区铁路周游券：去奈良和伊势选哪一张？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            去伊势选近铁周游券 5 日券（¥4,900）：JR关西地区铁路周游券到不了伊势，而 JR 的{" "}
            <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={linkStyle}>
              伊势、熊野、和歌山地区周游券（英文）
            </Link>
            （¥16,500）是为环绕整个纪伊半岛设计的。只去奈良一天的话两张都不用买，按区间单独购买两张车票即可。需要周游券时，再根据住宿区域与入境机场选择。住在难波选近铁；从关西机场入境则选 JR，因为{" "}
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>
              JR关西地区铁路周游券
            </Link>
            包含 HARUKA。过去可同时乘坐近铁、阪急与京阪的私铁周游卡{" "}
            <Link href="/guides/transport/kansai-thru-pass" hrefLang="en" style={linkStyle}>
              关西周游卡（Kansai Thru Pass，英文）
            </Link>
            已停售，后继票券为 KANSAI RAILWAY PASS LITE（2 天 ¥5,200）。
          </p>
          <Table head={["", "近铁周游券", "JR关西地区铁路周游券"]}>
            {compareRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.kintetsu}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.jr}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            京都–奈良的所需时间取自奈良官方旅游指南，与{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={textLink}>
              日本初次旅行行程（英文）
            </Link>
            使用的数字相同。到达奈良后的半天与一天行程，请参考{" "}
            <Link href="/guides/attractions/nara-day-trip" hrefLang="en" style={textLink}>
              从京都或大阪出发的奈良一日游（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看近铁周游券 →
            </KlookLink>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR关西地区铁路周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>伊势志摩</span>
          <h2 className={styles.sectionTitle}>近铁周游券可以去伊势吗？</h2>
          <p className={styles.bodyText}>
            可以。两种 5 日券均适用于伊势，1 日券与 2 日券则不适用。到伊势市的基本车费，从大阪难波单程 ¥2,170，从近铁名古屋 ¥1,740，如选择速度更快的特急列车，须另付 ¥1,340。单纯往返时 ¥4,900 的周游券不划算，但一路乘到贤岛，或从伊势前往名古屋并加上一天奈良行程，就划算。
          </p>
          <p className={styles.bodyText}>
            不想自己安排行程的话，伊势当地可以参加导览团，也可选择参加巴士一日游，不乘电车。请注意，下方的巴士一日游以日语进行，提供翻译机，最少 20 人成团。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ISE_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              伊势导览团 →
            </KlookLink>
            <KlookLink href={ISE_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              大阪出发伊势巴士一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票渠道</span>
          <h2 className={styles.sectionTitle}>近铁周游券要去哪里领取？</h2>
          <p className={styles.bodyText}>无需领取。购买与使用的流程如下。</p>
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
              查看近铁周游券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            检票口读取的是实时画面，不接受截图，所以使用这张周游券尤其需要手机上网。其他选择请见{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={textLink}>
              日本eSIM推荐
            </Link>
            的比较。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>使用近铁周游券，住在哪里最方便？</h2>
          <p className={styles.bodyText}>
            难波。前往奈良的列车从大阪难波站发车，近铁线路也在这里与大阪地铁相接。如果想一早去参观寺庙，也可以在奈良住一晚。各区域比较请见{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿区域指南（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              难波酒店 →
            </KlookLink>
            <KlookLink href={NARA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              奈良酒店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            三重县近铁沿线的两座主题乐园：<Link href="/guides/attractions/shima-spain-village-tickets" hrefLang="en" style={linkStyle}>志摩西班牙村（英文）</Link>（乘近铁到鹈方站再换乘巴士）与 <Link href="/guides/attractions/nagashima-spa-land-tickets" hrefLang="en" style={linkStyle}>长岛温泉乐园（英文）</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            近铁鸟羽站附近的 <Link href="/guides/attractions/toba-aquarium-tickets" hrefLang="en" style={linkStyle}>鸟羽水族馆（英文）</Link>成人 ¥2,800，每天 9:30–17:00 开放。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            沿线的两处门票：鸟羽站旁的 <Link href="/guides/attractions/mikimoto-pearl-island-tickets" hrefLang="en" style={linkStyle}>御木本珍珠岛（英文）</Link>（¥1,650），以及上野市站附近的 <Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={linkStyle}>伊贺流忍者博物馆（英文）</Link>（¥1,000）。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="搭配周游券一起预订"
          intro="周游券用于铁路交通，抵达后的游览可参考以下商品。请在商品页面查看你出行日期的最新价格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/nara-day-trip", title: "奈良一日游（2026）（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
            { href: "/guides/transport/kansai-thru-pass", title: "关西周游卡 2026：已停售与替代票券（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪 2 天行程（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都 3 天行程（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（英文）" },
            { href: "/zh-cn/guides/transport/hokuriku-arch-pass", title: "JR 北陆拱型铁路周游券 2026 价格 ¥35,000 是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>有串联两段行程，周游券就开始划算</h2>
            <p className={styles.ctaBannerDesc}>
              大阪、奈良、京都一天 ¥1,900，到伊势与名古屋 5 天 ¥4,900。只往返奈良一趟的话，按区间单独购票即可。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看近铁周游券 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看奈良导览一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
