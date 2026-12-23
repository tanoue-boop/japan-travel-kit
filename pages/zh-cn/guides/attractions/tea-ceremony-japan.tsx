import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import {
  asakusaKimonoAiwafukuNo1,
  asakusaKimonoTeaCeremony,
  asakusaKimonoYae,
  asakusaTableKimonoTeaCeremony,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  shibuyaChaAnTeaCeremony,
  teaCeremonySameDayPrep,
  teaCeremonyTokyoBookBefore,
  teaCeremonyTokyoSameDayPrep,
  tokyoCasualTeaCeremony,
  tokyoMatchaKimonoTeaCeremony,
  tokyoMatchaTeaCeremonyExpert,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygJapanTeaCeremonies, gygKyotoTeaCeremonies, gygTokyoTeaCeremonies } from "../../../../lib/gyg-links";
import { articleJsonLd } from "../../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Mirrors the English guide (pages/guides/attractions/tea-ceremony-japan.tsx) as of 18 December 2026,
// section for section (task jtk-20261218-TR03). Every price, time and source comes from that page
// (venues checked 11 December 2026); none was added for this edition. The title leads with 东京茶道体验
// (Singapore / Malaysia); 日本茶道体验, 京都茶道体验 and 和服 are in the body and FAQ.
//
// 22 Dec 2026 (task jtk-20261222-R04): mirrors the English page as of 22 December 2026. Venues re-read
// 22 Dec: Chazen Ginza's kimono plan paused (Asakusa ¥8,000), Chinzanso 7–12 guests ¥180,000 plus
// optional kimono from ¥22,000, Imperial Hotel Toko-an added, new free-tea-ceremony H2 and flow / manners
// lists. The "what to wear" FAQ was dropped as in English; 和服 stays in the body (kimono section).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tea-ceremony-japan";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "东京茶道体验" }];

const CHECKED = dateLabel("2026-12-22", LOCALE);

// The Kyoto CTA of the English page (Klook 160630, near Kinkaku-ji), on the zh-CN locale path.
const TEA_CEREMONY_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1307860&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F160630-traditional-japanese-tea-ceremony-experience-in-kyoto%2F",
  LOCALE,
);

const OKURA_URL = "https://theokuratokyo.jp/experiences-and-activities/tea-ceremony/";
const MAIKOYA_TOKYO_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-tokyo/";
const MAIKOYA_SHINJUKU_URL = "https://mai-ko.com/tour/tea-ceremony-at-shinjuku-casual-clothes/";
const CHAZEN_GINZA_URL = "https://www.chazen-co.jp/ginza/";
const CHAZEN_ASAKUSA_URL = "https://www.chazen-co.jp/asakusa/";
const CHIKUSUIAN_URL = "https://www.chikusuian.com/exp/harajuku/";
const CHINZANSO_URL = "https://hotel-chinzanso-tokyo.com/activities/tea-ceremony-experience/";
const IMPERIAL_TOKOAN_URL = "https://www.tablecheck.com/en/shops/imperial-tokyo-tokoan/reserve";
const HAMARIKYU_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/facility/";
const HAMARIKYU_TOP_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html";
const RIKUGIEN_URL = "https://www.tokyo-park.or.jp/park/rikugien/facility/";
const RIKUGIEN_TOP_URL = "https://www.tokyo-park.or.jp/park/rikugien/index.html";

const TITLE = "东京茶道体验 2026：10 个地点价格与时间比较";
const DESC =
  "东京茶道体验价格：浅草、银座、新宿、原宿 45–90 分钟 ¥3,500–¥5,720，穿和服的茶道在 Chazen ¥8,000。日本茶道体验 10 处，附英语讲解与预约方式。";

const linkStyle = { color: "var(--red)", fontWeight: 600 };

const asakusaTea = klookFor(asakusaKimonoTeaCeremony.url, LOCALE);
const asakusaTableTea = klookFor(asakusaTableKimonoTeaCeremony.url, LOCALE);
const chaAnTea = klookFor(shibuyaChaAnTeaCeremony.url, LOCALE);
const meguroTea = klookFor(tokyoCasualTeaCeremony.url, LOCALE);
const toyosuTea = klookFor(tokyoMatchaTeaCeremonyExpert.url, LOCALE);
const matchaKimonoTea = klookFor(tokyoMatchaKimonoTeaCeremony.url, LOCALE);

type TokyoRow = {
  area: string;
  venue: string;
  kind: string;
  kimono: string;
  english: string;
  time: string;
  price: string;
  booking: string;
  book: { label: string; href: string; klook: boolean };
};

const tokyoRows: TokyoRow[] = [
  {
    area: "浅草",
    venue: "第一次体验首选（新手、含和服、英语）：浅草寺附近的 Maikoya 浅草",
    kind: "在茶室进行的体验课程",
    kimono: "包含，18:00 前归还",
    english: "有，英语拼团",
    time: "含穿和服约 90 分钟",
    price: "按日期而定，显示在预约日历中",
    booking: "Klook 或官方日历；Klook 提前 24 小时可免费取消",
    book: { label: "在 Klook 查看 →", href: asakusaTea, klook: true },
  },
  {
    area: "银座",
    venue: "Chazen 银座，距东银座站 1 分钟",
    kind: "在四叠半茶室进行的体验课程",
    kimono: "银座的和服套餐暂停（请选 Chazen 浅草）",
    english: "日语或英语",
    time: "约 45 分钟",
    price: "拼团 ¥3,500；包场 ¥5,000（2 人以上）",
    booking: "官方表单；10:00–17:00 每个整点；7 天前起收取 50% 取消费",
    book: { label: "Chazen 银座页面 →", href: CHAZEN_GINZA_URL, klook: false },
  },
  {
    area: "浅草",
    venue: "Chazen 浅草，距雷门 2 分钟",
    kind: "在茶室进行的体验课程",
    kimono: "和服套餐 ¥8,000（约 2 小时，步行至和服店约 5 分钟，和服 17:30 前归还）",
    english: "日语或英语",
    time: "约 45 分钟",
    price: "拼团 ¥3,500；包场 ¥5,000（2 人以上）",
    booking: "官方表单；10:00–17:00 每个整点",
    book: { label: "Chazen 浅草页面 →", href: CHAZEN_ASAKUSA_URL, klook: false },
  },
  {
    area: "虎之门",
    venue: "东京大仓酒店（The Okura Tokyo）听松庵",
    kind: "酒店内的传统茶室",
    kimono: "无",
    english: "未说明",
    time: "约 60 分钟（或只喝茶吃点心的 30 分钟）",
    price: "每人 ¥5,000，2 人以上（30 分钟：¥3,000）",
    booking: "向酒店预约，需提前 7 天以上；周二、四、六 12:00、13:30、15:00",
    book: { label: "酒店预约页面 →", href: OKURA_URL, klook: false },
  },
  {
    area: "原宿",
    venue: "Chikusuian 原宿，距原宿站（竹下口）1 分钟",
    kind: "由老师带领的茶道课，最多 6 人",
    kimono: "无",
    english: "通过英文页面预约（价格与时长相同）",
    time: "约 80 分钟（另有 30 分钟抹茶套餐）",
    price: "¥5,720（30 分钟抹茶 ¥3,300；免预约一碗 ¥1,600）",
    booking: "官方预约，固定日期与时段；另有免预约套餐",
    book: { label: "Chikusuian 页面 →", href: CHIKUSUIAN_URL, klook: false },
  },
  {
    area: "文京区（目白）",
    venue: "东京椿山庄大酒店（Hotel Chinzanso Tokyo）",
    kind: "酒店庭园内的传统茶室，包场",
    kimono: "可另付费穿和服，每人 ¥22,000 起",
    english: "英语、中文或日语",
    time: "约 1 小时",
    price: "1–3 人一组 ¥90,000",
    booking: "向酒店预约，需提前 10 天以上；工作日 13:00–17:00",
    book: { label: "酒店茶道页面 →", href: CHINZANSO_URL, klook: false },
  },
  {
    area: "新宿",
    venue: "Maikoya 新宿",
    kind: "无需换穿和服的体验课程",
    kimono: "此套餐不含（另有和服套餐）",
    english: "有，英语拼团",
    time: "45–60 分钟",
    price: "按日期而定，显示在预约日历中",
    booking: "官方日历；7 岁以上；请提前 10 分钟到达",
    book: { label: "Maikoya 新宿页面 →", href: MAIKOYA_SHINJUKU_URL, klook: false },
  },
  {
    area: "涩谷",
    venue: "Cha An",
    kind: "由茶道老师带领的体验课程",
    kimono: "无",
    english: "请见商品页面",
    time: "40–50 分钟",
    price: "按日期在 Klook 显示",
    booking: "在 Klook 选择时段",
    book: { label: "在 Klook 查看 →", href: chaAnTea, klook: true },
  },
  {
    area: "目黑",
    venue: "Aeru，距涩谷两站",
    kind: "体验课程（表千家老师）",
    kimono: "无",
    english: "有，会说英语的老师",
    time: "45 分钟",
    price: "按日期在 Klook 显示",
    booking: "在 Klook 选择时段",
    book: { label: "在 Klook 查看 →", href: meguroTea, klook: true },
  },
  {
    area: "丰洲",
    venue: "teamLab Planets 附近的独立茶室",
    kind: "体验课程（里千家讲师）",
    kimono: "无",
    english: "有",
    time: "请见商品页面",
    price: "按日期在 Klook 显示",
    booking: "在 Klook 选择时段",
    book: { label: "在 Klook 查看 →", href: toyosuTea, klook: true },
  },
];

const tokyoPriceRows = [
  { venue: "Chazen 银座或浅草", session: "约 45 分钟：讲解、石臼磨茶、示范、和果子、亲手点茶", price: "拼团 ¥3,500；包场 ¥5,000（2 人以上）", note: "含税；日语或英语；10:00–17:00 每个整点" },
  { venue: "Chazen 浅草，含和服", session: "2 人约 2 小时，先到和服店换装；和服 17:30 前归还", price: "拼团 ¥8,000（6 岁及以下 ¥7,000）；包场 ¥9,000", note: "含税；银座的和服套餐暂停" },
  { venue: "Chikusuian 原宿", session: "约 80 分钟，由老师带领的课程，两碗茶和季节和果子，最多 6 人", price: "¥5,720", note: "含税；通过英文预约页面预约即为英语" },
  { venue: "Chikusuian 原宿", session: "约 30 分钟，亲手点一碗茶（需预约）；或由店家奉上一碗茶，15–20 分钟（免预约）", price: "¥3,300（预约）；¥1,600（免预约）", note: "含税；¥3,300 为限时价格，平时为 ¥3,500" },
  { venue: "东京大仓酒店听松庵（虎之门）", session: "约 60 分钟，亲手点茶；最少 2 人", price: "每人 ¥5,000", note: "含税和 15% 服务费；需提前 7 天以上预约" },
  { venue: "东京大仓酒店听松庵", session: "约 30 分钟，抹茶和点心，不点茶", price: "每人 ¥3,000", note: "仅接受电话预约" },
  { venue: "帝国酒店东京 东光庵（日比谷）", session: "茶点套餐：抹茶和点心，1–5 人约 30 分钟", price: "每人 ¥5,000（住客 ¥4,750）", note: "含税；没有着装要求；最晚可提前两天在线预约，此后需电话预约" },
  { venue: "帝国酒店东京 东光庵", session: "茶道体验：先听讲解，再亲手点茶；1–4 人约 60 分钟，最多 8 人", price: "每人 ¥8,000（住客 ¥7,600）", note: "含税；请自备袜子，最好是白袜" },
  { venue: "东京椿山庄大酒店（文京区）", session: "约 1 小时，包场，按组计价", price: "1–3 人 ¥90,000；4–6 人 ¥120,000；7–12 人 ¥180,000", note: "含税和服务费；工作日；需提前 10 天以上预约；穿和服另付 ¥22,000 起" },
  { venue: "Maikoya 浅草／新宿", session: "含和服约 90 分钟（浅草）；穿便服 45–60 分钟（新宿）", price: "按日期而定", note: "每人价格显示在预约日历中，含税" },
  { venue: "Klook 商品（浅草、涩谷、目黑、丰洲）", session: "40 分钟至 1 小时 30 分钟", price: "显示在各商品页面", note: "价格随日期变化" },
  { venue: "滨离宫和六义园的庭园茶屋", session: "抹茶（六义园附生和果子（生菓子）），没有课程", price: "庭园门票 ¥300（65 岁以上 ¥150），另加茶点套餐", note: "茶点套餐价格张贴在茶屋，公园页面没有列出" },
];

const tokyoTimeRows = [
  { format: "短时间体验（最常见）", example: "Chazen 银座或浅草（45 分钟）；涩谷 Cha An（40–50 分钟）；目黑 Aeru（45 分钟）；Maikoya 新宿（45–60 分钟）", time: "40–60 分钟" },
  { format: "只喝茶吃点心", example: "东京大仓酒店短时间套餐；帝国酒店东光庵茶套餐；Chikusuian 原宿抹茶套餐", time: "约 30 分钟" },
  { format: "酒店茶室", example: "东京大仓酒店；帝国酒店东光庵（1–4 人）；东京椿山庄大酒店", time: "约 60 分钟" },
  { format: "由老师带领的完整课程", example: "Chikusuian 原宿", time: "约 80 分钟" },
  { format: "和服加茶道", example: "Maikoya 浅草；浅草寺附近的桌椅式茶道；抹茶与和服体验", time: "约 90 分钟" },
  { format: "先去和服店，再进茶室", example: "Chazen 和服套餐，浅草（银座暂停）", time: "约 2 小时" },
];

// The English page's "Is there a free tea ceremony in Tokyo?" table, translated.
const freeRows = [
  { place: "回答：没有免费的课程", what: "本攻略中的东京地点都没有公布免费的茶道体验；最便宜的一碗茶在都立庭园的茶屋", price: "庭园门票 ¥300 加茶点套餐", note: "庭园茶屋不接受预约" },
  { place: "滨离宫恩赐庭园 中岛御茶屋", what: "在池中小岛上的茶屋喝抹茶，没有课程", price: "门票 ¥300（65 岁以上 ¥150；小学生及以下免费），另加茶点套餐", note: "9:00–16:45，最后点单 16:30；12 月 29 日至 1 月 1 日休园" },
  { place: "滨离宫恩赐庭园 茶屋导览", what: "由志愿者带领参观庭园茶屋，约 40 分钟；不提供茶", price: "凭庭园门票免费", note: "每周四 11:00、12:00、13:00、14:00；名额限前 25 位到场者，初中生及以上；进屋须穿袜子" },
  { place: "六义园 吹上茶屋", what: "抹茶配和果子，没有课程", price: "门票 ¥300（65 岁以上 ¥150），另加茶点套餐", note: "9:00–16:45，最后点单 16:30；可用现金或信用卡" },
  { place: "Chikusuian 原宿，免预约", what: "在茶室由店家奉上一碗茶和生和果子（生菓子），15–20 分钟", price: "¥1,600", note: "无需预约；日语或英语" },
  { place: "东京大仓酒店，短时间套餐", what: "抹茶和季节点心，约 30 分钟，不点茶", price: "¥3,000", note: "仅接受电话预约" },
];

// The English page's flow (Chazen's 45-minute programme) and the manners each venue states, translated.
const flowSteps = [
  "简短讲解茶和茶室（Chazen）；在 Chikusuian，课程从如何行礼、如何欣赏壁龛开始。",
  "用石臼把茶叶磨成抹茶（Chazen）。",
  "主人在你面前点一碗茶作示范，同时讲解茶具。",
  "先吃季节和果子，再喝抹茶，然后欣赏茶碗和茶具（Chikusuian 会教你怎么看）。",
  "亲手点一碗抹茶并品尝。",
];

const mannersPoints = [
  "要脱鞋，所以请穿袜子：Chikusuian 要求穿白袜（现场 ¥300），帝国酒店请你自备袜子，最好是白袜。",
  "Chazen 和帝国酒店没有着装要求；Maikoya 请参加者避免戴帽子、穿破洞牛仔裤和无袖上衣。",
  "提前 10 分钟到达：Maikoya 新宿只接受开始后 5 分钟以内到达的迟到者。",
  "不必一直跪坐：Maikoya 表示不必一直保持正坐，并可应要求提供椅子（视情况而定）。",
];

const steps = [
  {
    title: "选择适合当天行程的区域",
    desc: "想穿和服体验茶道、之后逛浅草寺，选浅草；想在距东银座站 1 分钟的地方参加 45 分钟的体验，选银座；在购物途中安排，选原宿或新宿；在其他行程之间安排短时间体验，选涩谷或目黑；已经要去 teamLab Planets，选丰洲；想要更安静、更正式的空间，选酒店茶室。",
  },
  {
    title: "预约时段",
    desc: `Klook 商品和 Maikoya 在日历上按日期和时段预约，并显示所选日期的价格。Chazen 和 Chikusuian 在官方网站以固定价格预约。帝国酒店的东光庵在两天前为止可网上预约，之后需电话预约；东京大仓酒店需至少提前 7 天预约，东京椿山庄大酒店需至少提前 10 天。核实日期：${CHECKED}。`,
  },
  {
    title: "确认就座方式与限制",
    desc: "传统坐姿是在榻榻米上跪坐的正坐。浅草的桌椅式茶道坐在桌前，Maikoya 可应要求提供椅子（视情况而定）。部分含和服的体验不建议孕妇参加，请阅读商品说明。",
  },
  {
    title: "安排和服归还时间",
    desc: `Maikoya 浅草的和服可以穿到当天 18:00，所以预约上午或下午较早的时段，就有时间穿着和服逛浅草。如果体验不含和服，就按浅草和服租赁店自己规定的归还时间。核实日期：${CHECKED}。`,
  },
];

const faqItems = [
  {
    q: "东京茶道体验多少钱？",
    a: `在公布价格的东京茶道体验中，45 至 80 分钟的课程每人 ¥3,500 至 ¥5,720：银座或浅草的 Chazen 约 45 分钟 ¥3,500（包场 ¥5,000），东京大仓酒店约 60 分钟 ¥5,000（最少 2 人），原宿的 Chikusuian 约 80 分钟 ¥5,720。帝国酒店的东光庵约 60 分钟 ¥8,000。穿和服的茶道在 Chazen 浅草约 2 小时 ¥8,000。Maikoya 和 Klook 商品按日期定价，东京椿山庄大酒店按组计价，最低价格 ¥90,000。核实日期：${CHECKED}。`,
  },
  {
    q: "在东京哪里可以体验茶道？",
    a: `浅草（含和服的 Maikoya、雷门旁的 Chazen）、银座（距东银座站 1 分钟的 Chazen）、原宿（距原宿站 1 分钟的 Chikusuian）、新宿（用英语进行的 Maikoya）、涩谷、目黑和丰洲，或东京大仓酒店、帝国酒店与东京椿山庄大酒店的酒店茶室。本页比较的 10 个地点中有 8 个用英语进行。第一次体验建议预约 Maikoya 浅草：含和服，并用英语进行。核实日期：${CHECKED}。`,
  },
  {
    q: "东京有免费的茶道体验吗？",
    a: `本攻略中的地点都没有公布免费的茶道体验。最便宜的一碗茶在滨离宫和六义园的庭园茶屋，费用为庭园门票 ¥300 加茶点套餐，9:00 至 16:45，无需预约；原宿的 Chikusuian 免预约一碗茶 ¥1,600。滨离宫还在每周四 11:00、12:00、13:00 和 14:00 举办免费的志愿者茶屋导览（约 40 分钟，不提供茶）。核实日期：${CHECKED}。`,
  },
  {
    q: "东京茶道体验需要预约吗？",
    a: `需要，所有课程都要预约：Klook 和 Maikoya 按日期开放各时段预约，Chazen 和 Chikusuian 在官方网站预约，帝国酒店在两天前为止可网上预约，东京大仓酒店需提前 7 天、东京椿山庄大酒店需提前 10 天。只有奉上一碗茶的形式不需要预约：Chikusuian 的 ¥1,600 免预约套餐，以及滨离宫和六义园的庭园茶屋（9:00 至 16:45）。核实日期：${CHECKED}。`,
  },
  {
    q: "茶道体验应该在东京还是京都？",
    a: "如果京都已经在行程中，就选京都，因为茶室就在祇园的老街和金阁寺附近；京都茶道体验可以通过下方京都部分的 Klook 商品预约。如果不去京都，或只有一个下午，就选东京：浅草有同样的和服加茶道体验，银座和涩谷也有 40 至 50 分钟的体验。",
  },
];

// The English page's three Klook trip-prep blocks, each line translated; urls on the zh-CN locale path.
const BOOK_BEFORE: Partial<KlookTripPrepItem>[] = [
  {
    label: "东京：浅草和服茶道体验",
    ctaLabel: "查看浅草和服茶道体验 →",
    why: "新手首选：含和服约 90 分钟，用英语进行，不需要再另外安排。",
  },
  {
    label: "浅草和服租赁 Kimono Yae",
    ctaLabel: "查看浅草和服租赁 →",
    why: "适合不含和服的体验；店铺在雷门旁，商品页面要求 17:30 前归还，请把茶道安排在这段时间内。",
  },
  {
    label: "浅草与浅草寺半日徒步导览",
    ctaLabel: "查看浅草徒步导览 →",
    why: "由英语导游带你走雷门、仲见世通和浅草寺，10:00 或 13:00 出发，可以排在浅草茶道时段的前后。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室常在楼上或小巷里，迟到可能就赶不上预约的时段。",
  },
];

const TOKYO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "含发型设计的和服租赁：爱和服浅草一号店",
    ctaLabel: "查看浅草和服租赁 →",
    why: "适合不含和服的体验，例如涩谷或酒店茶室；商品页面为含发型设计的 6 小时租赁，请把茶道安排在这段时间内。",
  },
  {
    label: "上野和浅草的酒店",
    ctaLabel: "查看上野和浅草酒店 →",
    why: "和服加茶道的体验大多在浅草，住在几站之外，上午的时段也很方便。",
  },
  {
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看东京地铁通票 →",
    why: "浅草、涩谷、虎之门和滨离宫所在的汐留一带都在东京地铁（Tokyo Metro） 或都营地铁沿线，一张 24 小时票就能前往茶道和周边景点。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室常在楼上或小巷里，想准时到达预约的时段，手机地图必须能用。",
  },
];

const KYOTO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "祇园和服租赁（含发型设计）",
    ctaLabel: "查看和服租赁 →",
    why: "适合不含和服的茶室，但请先确认归还时间和茶道时段是否冲突。",
  },
  {
    label: "祇园夜间徒步导览",
    ctaLabel: "查看祇园夜间导览 →",
    why: "傍晚参加茶道后晚上就空出来了，该导览在夜间游览同一街区。",
  },
  {
    label: "祇园的酒店",
    ctaLabel: "查看祇园酒店价格 →",
    why: "住在茶室附近，上午的时段前就不用穿过整个市区。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "预约确认信息中的地址位于小巷较多的街区，想准时找到，手机地图必须能用。",
  },
];

const localPrep = (items: KlookTripPrepItem[], copy: Partial<KlookTripPrepItem>[]) =>
  items.map((item, i) => withKlookLocale(item, LOCALE, copy[i]));

const bookBefore = localPrep(teaCeremonyTokyoBookBefore, BOOK_BEFORE);
const tokyoSameDay = localPrep(teaCeremonyTokyoSameDayPrep, TOKYO_SAME_DAY);
const kyotoSameDay = localPrep(teaCeremonySameDayPrep, KYOTO_SAME_DAY);

// GetYourGuide URLs stay the English page's; only the card text is translated.
const gygTokyo = { ...gygTokyoTeaCeremonies, title: "东京茶道体验", what: "东京的商品列表，以浅草、新宿和涩谷为主" };
const gygKyoto = { ...gygKyotoTeaCeremonies, title: "京都茶道体验", what: "京都的商品列表：祇园、清水寺庭园茶屋和寺院茶室" };
const gygJapan = { ...gygJapanTeaCeremonies, title: "日本茶道体验", what: "GetYourGuide 在日本销售的所有茶道体验，如果你去的城市不是京都或东京会很有用" };

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function KimonoRentalCtas() {
  return (
    <>
      <KlookLink href={klookFor(asakusaKimonoYae.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        浅草和服租赁（Kimono Yae）→
      </KlookLink>
      <KlookLink href={klookFor(asakusaKimonoAiwafukuNo1.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        含发型设计的和服租赁（爱和服）→
      </KlookLink>
    </>
  );
}

function LastChecked() {
  return (
    <>
      核实日期：{CHECKED}。官方页面：
      <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen 银座</a>、
      <a href={CHAZEN_ASAKUSA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen 浅草</a>、
      <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian 原宿</a>、
      <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 新宿</a>、
      <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>东京大仓酒店茶道</a>、
      <a href={CHINZANSO_URL} target="_blank" rel="noopener" style={linkStyle}>东京椿山庄大酒店茶道</a>、
      <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>帝国酒店东光庵预约</a>、
      <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 浅草</a>、
      <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>滨离宫恩赐庭园</a>、
      <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>六义园</a>。
    </>
  );
}

export default function TeaCeremonyJapanZhCnPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            东京茶道体验 2026：<br />10 个地点价格与时间比较
          </h1>
          <p className={styles.heroSubtitle}>
            在东京体验日本茶道的 10 个地点：浅草、银座、原宿、新宿、涩谷、目黑和丰洲的新手课程，加上两家酒店茶室，比较所需时间、价格，以及是否含和服、是否有英语讲解。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "比较 10 个地点", "官方价格"].map((t) => (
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
            <strong>东京茶道体验</strong>在公布价格的地点，45 至 80 分钟的课程<strong>每人 ¥3,500 至 ¥5,720</strong>：Chazen 约 45 分钟 ¥3,500，东京大仓酒店约 60 分钟 ¥5,000，Chikusuian 约 80 分钟 ¥5,720；不上课只喝一碗茶，Chikusuian 免预约 ¥1,600 起，或在滨离宫付庭园门票 ¥300 加茶点套餐。含和服约需 90 分钟至 2 小时（Chazen 浅草 ¥8,000），下面比较的 10 个地点中有 8 个用英语进行，所有课程都需要提前预约。核实日期：{CHECKED}，以各地点官方网站为准。
          </p>
        </section>

        <KlookTripPrep
          label="出发前预订"
          heading="东京茶道体验前要先订什么？"
          intro="茶道体验本身、如果体验不含和服则需要和服租赁、安排当天其余时间的导览，以及能准时找到楼上茶室的手机流量。Klook 价格随日期变化，请打开商品页面，选择出行日期后查看价格。"
          items={bookBefore}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>东京哪里</p>
                <p className={styles.verdictStatValue}>浅草、银座、新宿、原宿、涩谷、2 家酒店</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>所需时间</p>
                <p className={styles.verdictStatValue}>45–60 分钟；含课程或和服 80–90 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>价格</p>
                <p className={styles.verdictStatValue}>¥3,500–¥5,720；含和服 ¥8,000（Chazen）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>第一次体验</p>
                <p className={styles.verdictStatValue}>Maikoya 浅草，含和服</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>总结：</strong>不需要任何基础。想穿和服体验茶道选浅草，短时间体验选银座、涩谷或目黑，完整课程选原宿，想要安静的空间选酒店茶室。预约前要确认两件事：就座方式（多数是跪坐的<em>正坐</em>），以及商品说明中的孕妇参加限制。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看浅草桌椅式茶道 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="tokyo-places">
          <span className={styles.sectionLabel}>10 个地点</span>
          <h2 className={styles.sectionTitle}>在东京哪里可以体验茶道？</h2>
          <p className={styles.bodyText}>
            浅草、银座、原宿、新宿、涩谷、目黑或丰洲的新手课程，或东京大仓酒店与东京椿山庄大酒店的传统茶室，都需要提前预约。第一次体验请预约 Maikoya 浅草：含和服、用英语进行，在 Klook 提前 24 小时可免费取消。下表按公布价格从低到高排列，按日期定价的地点排在最后。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["区域", "地点", "茶室或课程", "和服", "英语", "所需时间", "价格", "预约方式", "预约"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kimono}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.english}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.book.klook ? (
                          <KlookLink href={row.book.href} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                            {row.book.label}
                          </KlookLink>
                        ) : (
                          <a href={row.book.href} target="_blank" rel="noopener" style={linkStyle}>
                            {row.book.label}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />日元价格取自各地点的官方页面，均含税。Klook 各行只列出商品页面写明的时长、内容和条件，不列 Klook 价格；“请见商品页面”表示商品说明中没有写，请在商品页面选择你的日期确认。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              预约浅草和服茶道 →
            </KlookLink>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              预约涩谷 Cha An →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            <KimonoRentalCtas />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            预约了不含和服的体验，又想穿和服？请先在浅草租好：<Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>浅草和服租赁（英文）</Link>列出了各店的归还时间，这决定了茶道时段最晚能排到几点。
          </p>
        </section>

        <section className={styles.comparisonSection} id="tokyo-free">
          <span className={styles.sectionLabel}>免费与便宜</span>
          <h2 className={styles.sectionTitle}>东京有免费的茶道体验吗？</h2>
          <p className={styles.bodyText}>
            这里的地点都没有公布免费课程；最便宜的一碗茶在滨离宫或六义园的庭园茶屋，费用为庭园门票 ¥300 加茶点套餐，无需预约。滨离宫每周四的免费茶屋导览参观的是建筑，不是茶道。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "内容", "费用", "时间与规定"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {freeRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            核实日期：{CHECKED}。官方页面：
            <a href={HAMARIKYU_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>滨离宫恩赐庭园（门票、导览）</a>、
            <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>中岛御茶屋</a>、
            <a href={RIKUGIEN_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>六义园（门票）</a>、
            <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>吹上茶屋</a>、
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian 原宿</a>、
            <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>东京大仓酒店</a>。公园页面没有公布茶点套餐价格，价格张贴在各茶屋。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              改选目黑 45 分钟课程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="tokyo-price">
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>东京茶道体验多少钱？</h2>
          <p className={styles.bodyText}>
            每人 ¥3,500 至 ¥5,720：银座或浅草的 Chazen 拼团 45 分钟 ¥3,500，东京大仓酒店约 60 分钟 ¥5,000，原宿 Chikusuian 的 80 分钟课程 ¥5,720。帝国酒店的东光庵抹茶和点心 ¥5,000，亲手点茶 ¥8,000。Chazen 浅草的和服套餐 ¥8,000；东京椿山庄大酒店按包场的组别计价，最低价格 ¥90,000；Maikoya 和 Klook 商品按日期定价。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "内容", "价格", "备注", "核实日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoPriceRows.map((row) => (
                    <tr key={row.venue + row.session}>
                      <td className={styles.tdProvider}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.session}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />Klook 价格显示在各商品页面，不在本页列出。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看浅草茶道体验在所选日期的价格 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看目黑 45 分钟体验 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="tokyo-booking">
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>东京茶道体验需要预约吗？</h2>
          <p className={styles.bodyText}>
            需要，东京的茶道课程全部要提前预约：Klook 和 Maikoya 按日期开放各时段预约，Chazen 和 Chikusuian 在官方网站预约，帝国酒店的东光庵在两天前为止可网上预约（之后电话预约），东京大仓酒店需提前 7 天、东京椿山庄大酒店需提前 10 天预约。只有奉上一碗茶的形式不需要预约：Chikusuian 的 ¥1,600 免预约套餐，以及 9:00 至 16:45（最后点单 16:30）开放的滨离宫和六义园庭园茶屋。核实日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            Chazen 从 10:00 到 17:00 每个整点开始一场，拼团预约从 7 天前起收取 50% 取消费（前一天 100%）。东京大仓酒店的 60 分钟体验在周二、周四和周六的 12:00、13:30 和 15:00 举行，一周的行程中有三天可选。Klook 课程按日期开放各时段预约，付款前会显示所选日期对应的价格。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看浅草和服茶道的日期 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看目黑体验的日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>和服</span>
          <h2 className={styles.sectionTitle}>参加日本茶道体验穿什么？</h2>
          <p className={styles.bodyText}>
            穿自己的衣服和干净的袜子就可以，因为在榻榻米上要脱鞋；和服可穿可不穿。Chazen 没有着装要求，原宿的 Chikusuian 要求穿白袜，忘记带可以花 ¥300 买一双；Chazen 浅草的和服套餐（¥8,000，约 2 小时，银座暂停）会先在和服店为你换装。核实日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            想一次预约就同时体验和服和茶道，请选含和服的浅草体验。在 Maikoya 浅草，预约时间是开始换装的时间，茶道约 30 分钟后开始，全程约 90 分钟，和服可以穿到 18:00；参加者须满 7 岁。核实日期：{CHECKED}，信息来源{" "}
            <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>mai-ko.com</a>。
          </p>
          <p className={styles.bodyText}>
            上面的套餐中，原宿、新宿、涩谷、目黑和酒店茶室都不含和服，请先租好：
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>浅草和服租赁（英文）</Link>
            比较了各店的归还时间，这决定了茶道时段最晚能排到几点；
            <Link href="/guides/attractions/kimono-rental-japan" hrefLang="en" style={linkStyle}>日本和服租赁（英文）</Link>
            则比较了京都、镰仓、金泽等最适合租和服的城市。根据 Maikoya 的礼仪说明，所有参加者均须穿袜子，并避免戴帽子、穿破洞牛仔裤和无袖上衣。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={matchaKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              抹茶与和服体验 →
            </KlookLink>
            <KimonoRentalCtas />
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>时间</span>
          <h2 className={styles.sectionTitle}>日本茶道体验需要多久？</h2>
          <p className={styles.bodyText}>
            只参加茶道 40 至 60 分钟，含和服约 90 分钟，因为前半小时用来换装。东京最短的是涩谷的 Cha An，40 至 50 分钟。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["形式", "东京的地点", "所需时间", "核实日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoTimeRows.map((row) => (
                    <tr key={row.format}>
                      <td className={styles.tdProvider}>{row.format}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.example}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              涩谷 Cha An 40–50 分钟 →
            </KlookLink>
            <KlookLink href={toyosuTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              丰洲里千家讲师课程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="东京同一天"
          heading="在东京同一天还可以订什么？"
          intro="东京的茶道体验只需 40 分钟至 1 个半小时，其余时间都可以自由安排。以下是适合排在茶道前后的预订。"
          items={tokyoSameDay}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>介绍</span>
          <h2 className={styles.sectionTitle}>日本茶道体验会做什么？</h2>
          <p className={styles.bodyText}>
            主人会点一碗抹茶（用茶筅将抹茶粉与水搅打出泡沫的茶），配上季节和果子奉上；大多数面向游客的体验接着会让你亲手点一碗。日本茶道，即<strong>茶之汤（chanoyu）</strong>或<strong>茶道（sado）</strong>，意为“茶之道”，是历经数百年形成、重视待客之道和季节之美的文化，东京面向游客的体验都是为新手设计的。Chazen 典型的 45 分钟体验按以下顺序进行：
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {flowSteps.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText}>
            所需时间：Chazen 约 45 分钟，东京大仓酒店和帝国酒店约 60 分钟，Chikusuian 的完整课程约 80 分钟。各地点要求的礼仪：
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {mannersPoints.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            核实日期：{CHECKED}。官方页面：
            <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen（流程）</a>、
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian（时间表）</a>、
            <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>帝国酒店东光庵</a>、
            <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 新宿</a>。
          </p>
          <p className={styles.bodyText}>
            本攻略介绍茶道本身：在哪里、要多久、怎么预约。关于茶本身，例如宇治、和束和用石臼磨抹茶，请看
            <Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en" style={linkStyle}>日本抹茶体验攻略（英文）</Link>；
            如果想体验烹饪而不是茶道，
            <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en" style={linkStyle}>东京烹饪入门课程（英文）</Link>
            用约 1.5 小时教你做寿司。东京的其他景点请看
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo" style={linkStyle}>东京自由行景点</Link>。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>东京茶道体验怎么预约？</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 预约浅草和服茶道 →
            </KlookLink>
            <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              预约浅草桌椅式茶道 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>注意事项</span>
          <h2 className={styles.sectionTitle}>茶道体验一定要跪坐吗？</h2>
          <p className={styles.bodyText}>
            不是每个体验都要。传统坐姿是在榻榻米上跪坐的正坐，但 Maikoya 表示不必一直保持这个姿势，并可应要求提供椅子（视情况而定），浅草寺附近的桌椅式茶道则坐在桌前。请在预约时询问。部分含和服的体验不建议孕妇参加。核实日期：{CHECKED}。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>亲子</span>
          <h2 className={styles.sectionTitle}>孩子可以参加东京茶道体验吗？</h2>
          <p className={styles.bodyText}>
            可以，但请确认商品页面上的最低年龄：Maikoya 浅草接待 7 岁以上。东京椿山庄大酒店按最多 12 人的组别计价，所以家庭预订的是整间茶室，而不是座位。核实日期：{CHECKED}。
          </p>
        </section>

        <section className={styles.bodySection} id="tokyo-or-kyoto">
          <span className={styles.sectionLabel}>京都</span>
          <h2 className={styles.sectionTitle}>改在京都体验茶道？</h2>
          <p className={styles.bodyText}>
            如果京都已经在行程中，就在京都预约：茶室就在祇园、清水寺和金阁寺附近你本来要逛的街道上，Klook 上的祇园体验含和服或坐椅子。京都茶道体验可以通过下方按钮预约。京都的茶室、价格（京都市区拼团茶道 ¥3,300 至 ¥7,000，宇治一碗茶 ¥1,500）以及哪些含和服，都在
            <Link href="/zh-cn/guides/attractions/kyoto-tea-ceremony" style={linkStyle}>京都茶道体验价格</Link>
            中比较；本页只介绍东京。可以搭配
            <Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en" style={linkStyle}>京都和服租赁（英文）</Link>、晚上的
            <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={linkStyle}>祇园夜间徒步导览（英文）</Link>，或参考
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>京都 3 天行程（英文）</Link>和
            <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={linkStyle}>京都必去景点（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看祇园和服茶道 →
            </KlookLink>
            <KlookLink href={klookFor(kyotoGionChairTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看祇园坐椅子的茶道 →
            </KlookLink>
            <KlookLink href={TEA_CEREMONY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              金阁寺附近的京都茶道体验 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygKyotoTeaCeremonies} />
          </div>
        </section>

        <KlookTripPrep
          label="京都同一天"
          heading="在京都同一天还可以订什么？"
          intro="茶道只需一两个小时，京都当天其余时间都可以自由安排。以下是适合排在茶道前后的预订。"
          items={kyotoSameDay}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="京都当天的其余行程"
          intro="在京都体验茶道，只占一天行程的一部分。请打开商品页面，选择出行日期后查看价格。"
          tours={[
            withKlookLocale(kyotoHighlightBusTour, LOCALE, { title: "京都精华一日巴士游", desc: "一天内由导游带你游览清水寺、金阁寺、伏见稻荷和岚山竹林" }),
            withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, { title: "京都奈良一日游：嵯峨野观光小火车、奈良公园、伏见稻荷", desc: "从大阪出发，游览岚山、嵯峨野观光小火车、奈良公园和伏见稻荷千本鸟居" }),
          ]}
        />

        <GygCompare
          slug="tea-ceremony-japan"
          heading="GetYourGuide 上的茶道体验"
          intro="茶室一次只容纳少数人，在游客多的一周里常常是最早售罄的项目之一，而且地点比预订平台更重要。GetYourGuide 按城市分类商品，如果你的行程不经过东京或京都，可以用日本全国的列表。上面提到的座位和孕妇限制，无论在哪个平台预约都一样。"
          listings={[gygTokyo, gygKyoto, gygJapan]}
        />

        <Related
          items={[
            { href: "/guides/attractions/asakusa-kimono-rental", title: "浅草和服租赁（2026）：归还时间、发型和拍照地点（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "日本抹茶体验（2026）：宇治、京都和东京茶馆比较（英文）" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "东京料理课（2026）：寿司和拉面制作（英文）" },
            { href: "/guides/attractions/kimono-rental-japan", title: "日本和服租赁 2026：价格、推荐城市和预约时间（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租赁（2026）：区域、套餐内容和归还时间（英文）" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "京都舞妓晚餐（2026）：类型、祇园规定和预约（英文）" },
            { href: "/guides/attractions/nara-day-trip", title: "从京都或大阪出发的奈良一日游：路线、时间和费用 2026（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>预约东京茶道体验</h2>
            <p className={styles.ctaBannerDesc}>
              浅草、银座、新宿、原宿或酒店茶室，45 至 90 分钟、¥3,500 至 ¥5,720。预约时请确认就座方式和和服归还时间。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看浅草和服茶道体验 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygJapanTeaCeremonies} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
