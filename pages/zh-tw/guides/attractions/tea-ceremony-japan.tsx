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
// (venues checked 11 December 2026); none was added for this edition. The title leads with 東京茶道體驗
// (Taiwan / Hong Kong); 日本茶道體驗 推薦, 京都茶道體驗 and 和服茶道 are in the body and FAQ.
//
// 22 Dec 2026 (task jtk-20261222-R04): mirrors the English page as of 22 December 2026 — venues
// re-read that day, Chazen Ginza kimono plan paused, Chinzanso 7–12 guests ¥180,000 and kimono
// dressing from ¥22,000, Imperial Hotel Toko-an added, new free-tea-ceremony H2 and the flow and
// manners lists. 和服茶道 stays in the kimono section after the "what to wear" FAQ was dropped.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tea-ceremony-japan";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "東京茶道體驗" }];

const CHECKED = dateLabel("2026-12-22", LOCALE);

// The Kyoto CTA of the English page (Klook 160630, near Kinkaku-ji), on the zh-TW locale path.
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

const TITLE = "東京茶道體驗 2026：10 個地點價格與時間比較";
const DESC =
  "東京茶道體驗價格：淺草、銀座、新宿、原宿 45–90 分鐘 ¥3,500–¥5,720，和服茶道在 Chazen ¥8,000。日本茶道體驗推薦 10 處，附英語導覽與預約方式。";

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
    area: "淺草",
    venue: "第一次體驗首選（新手、含和服、英語）：淺草寺附近的 Maikoya 淺草",
    kind: "在茶室進行的體驗課程",
    kimono: "包含，18:00 前歸還",
    english: "有，英語併團",
    time: "含穿和服約 90 分鐘",
    price: "依日期而定，顯示於預約行事曆",
    booking: "Klook 或官方日曆；Klook 於 24 小時前可免費取消",
    book: { label: "到 Klook 查看 →", href: asakusaTea, klook: true },
  },
  {
    area: "銀座",
    venue: "Chazen 銀座，距東銀座站 1 分鐘",
    kind: "在四疊半茶室進行的體驗課程",
    kimono: "銀座的和服方案暫停中（請改選 Chazen 淺草）",
    english: "日語或英語",
    time: "約 45 分鐘",
    price: "併團 ¥3,500；包場 ¥5,000（2 人以上）",
    booking: "官方表單；10:00–17:00 每整點；7 天前起收取 50% 取消費",
    book: { label: "Chazen 銀座頁面 →", href: CHAZEN_GINZA_URL, klook: false },
  },
  {
    area: "淺草",
    venue: "Chazen 淺草，距雷門 2 分鐘",
    kind: "在茶室進行的體驗課程",
    kimono: "和服方案 ¥8,000（約 2 小時，和服店在 5 分鐘路程外，17:30 前歸還和服）",
    english: "日語或英語",
    time: "約 45 分鐘",
    price: "併團 ¥3,500；包場 ¥5,000（2 人以上）",
    booking: "官方表單；10:00–17:00 每整點",
    book: { label: "Chazen 淺草頁面 →", href: CHAZEN_ASAKUSA_URL, klook: false },
  },
  {
    area: "虎之門",
    venue: "東京大倉飯店（The Okura Tokyo）聽松庵",
    kind: "飯店內的傳統茶室",
    kimono: "無",
    english: "未說明",
    time: "約 60 分鐘（或只喝茶吃點心的 30 分鐘）",
    price: "每人 ¥5,000，2 人以上（30 分鐘：¥3,000）",
    booking: "向飯店預約，需 7 天以上；週二、四、六 12:00、13:30、15:00",
    book: { label: "飯店預約頁面 →", href: OKURA_URL, klook: false },
  },
  {
    area: "原宿",
    venue: "Chikusuian 原宿，距原宿站（竹下口）1 分鐘",
    kind: "由老師帶領的茶道課，最多 6 人",
    kimono: "無",
    english: "從英文頁面預約（價格與時間相同）",
    time: "約 80 分鐘（另有 30 分鐘抹茶方案）",
    price: "¥5,720（30 分鐘抹茶 ¥3,300；免預約一碗 ¥1,600）",
    booking: "官方預約，固定日期與時段；另有免預約方案",
    book: { label: "Chikusuian 頁面 →", href: CHIKUSUIAN_URL, klook: false },
  },
  {
    area: "文京區（目白）",
    venue: "東京椿山莊大飯店（Hotel Chinzanso Tokyo）",
    kind: "飯店庭園內的傳統茶室，包場",
    kimono: "可加選和服穿著服務，每人 ¥22,000 起",
    english: "英語、中文或日語",
    time: "約 1 小時",
    price: "1–3 人一組 ¥90,000",
    booking: "向飯店預約，需 10 天以上；平日 13:00–17:00",
    book: { label: "飯店茶道頁面 →", href: CHINZANSO_URL, klook: false },
  },
  {
    area: "新宿",
    venue: "Maikoya 新宿",
    kind: "穿日常服裝參加的體驗課程",
    kimono: "此方案不含（另有和服方案）",
    english: "有，英語併團",
    time: "45–60 分鐘",
    price: "依日期而定，顯示於預約行事曆",
    booking: "官方日曆；7 歲以上；請提早 10 分鐘抵達",
    book: { label: "Maikoya 新宿頁面 →", href: MAIKOYA_SHINJUKU_URL, klook: false },
  },
  {
    area: "澀谷",
    venue: "Cha An",
    kind: "由茶道老師帶領的體驗課程",
    kimono: "無",
    english: "請見商品頁面",
    time: "40–50 分鐘",
    price: "依日期於 Klook 顯示",
    booking: "Klook 選擇時段",
    book: { label: "到 Klook 查看 →", href: chaAnTea, klook: true },
  },
  {
    area: "目黑",
    venue: "Aeru，距澀谷兩站",
    kind: "體驗課程（表千家老師）",
    kimono: "無",
    english: "有，會說英語的老師",
    time: "45 分鐘",
    price: "依日期於 Klook 顯示",
    booking: "Klook 選擇時段",
    book: { label: "到 Klook 查看 →", href: meguroTea, klook: true },
  },
  {
    area: "豐洲",
    venue: "teamLab Planets 附近的私人茶室",
    kind: "體驗課程（裏千家講師）",
    kimono: "無",
    english: "有",
    time: "請見商品頁面",
    price: "依日期於 Klook 顯示",
    booking: "Klook 選擇時段",
    book: { label: "到 Klook 查看 →", href: toyosuTea, klook: true },
  },
];

const tokyoPriceRows = [
  { venue: "Chazen 銀座或淺草", session: "約 45 分鐘：講解、石臼磨茶、示範、和菓子、親手點茶", price: "併團 ¥3,500；包場 ¥5,000（2 人以上）", note: "含稅；日語或英語；10:00–17:00 每整點" },
  { venue: "Chazen 淺草，含和服", session: "2 人約 2 小時，先到和服店換裝；17:30 前歸還和服", price: "併團 ¥8,000（6 歲以下 ¥7,000）；包場 ¥9,000", note: "含稅；銀座的和服方案暫停中" },
  { venue: "Chikusuian 原宿", session: "約 80 分鐘，由老師帶領的課程，兩碗茶與季節和菓子，最多 6 人", price: "¥5,720", note: "含稅；從英文預約頁面預約即為英語" },
  { venue: "Chikusuian 原宿", session: "約 30 分鐘，親手點一碗茶（需預約）；或由店家奉上一碗茶 15–20 分鐘（免預約）", price: "¥3,300（預約）；¥1,600（免預約）", note: "含稅；¥3,300 為期間限定價格，平常為 ¥3,500" },
  { venue: "東京大倉飯店聽松庵（虎之門）", session: "約 60 分鐘，親手點茶；最少 2 人", price: "每人 ¥5,000", note: "含稅及 15% 服務費；需 7 天以上前預約" },
  { venue: "東京大倉飯店聽松庵", session: "約 30 分鐘，抹茶與點心，不點茶", price: "每人 ¥3,000", note: "僅接受電話預約" },
  { venue: "東京帝國飯店東光庵（日比谷）", session: "喝茶方案：抹茶與點心，1–5 人約 30 分鐘", price: "每人 ¥5,000（住宿房客 ¥4,750）", note: "含稅；無服裝規定；兩天前為止可線上預約，之後請來電" },
  { venue: "東京帝國飯店東光庵", session: "茶道體驗：先聽講解，再親手點茶；1–4 人約 60 分鐘，最多 8 人", price: "每人 ¥8,000（住宿房客 ¥7,600）", note: "含稅；請自備襪子，最好是白襪" },
  { venue: "東京椿山莊大飯店（文京區）", session: "約 1 小時，包場，以組計價", price: "1–3 人 ¥90,000；4–6 人 ¥120,000；7–12 人 ¥180,000", note: "含稅及服務費；平日；需 10 天以上前預約；和服穿著服務另加 ¥22,000 起" },
  { venue: "Maikoya 淺草／新宿", session: "含和服約 90 分鐘（淺草）；穿便服 45–60 分鐘（新宿）", price: "依日期而定", note: "每人價格顯示於預約行事曆，含稅" },
  { venue: "Klook 商品（淺草、澀谷、目黑、豐洲）", session: "40 分鐘至 1 小時 30 分鐘", price: "顯示於各商品頁面", note: "價格依日期而變" },
  { venue: "濱離宮與六義園的庭園茶屋", session: "抹茶（六義園附生菓子），沒有課程", price: "庭園門票 ¥300（65 歲以上 ¥150），另加茶點套餐", note: "茶點套餐價格公告於茶屋，公園頁面未列出" },
];

const tokyoTimeRows = [
  { format: "短時間體驗（最常見）", example: "Chazen 銀座或淺草（45 分鐘）；澀谷 Cha An（40–50 分鐘）；目黑 Aeru（45 分鐘）；Maikoya 新宿（45–60 分鐘）", time: "40–60 分鐘" },
  { format: "只喝茶吃點心", example: "東京大倉飯店短時間方案；東京帝國飯店東光庵喝茶方案；Chikusuian 原宿抹茶方案", time: "約 30 分鐘" },
  { format: "飯店茶室", example: "東京大倉飯店；東京帝國飯店東光庵（1–4 人）；東京椿山莊大飯店", time: "約 60 分鐘" },
  { format: "由老師帶領的完整課程", example: "Chikusuian 原宿", time: "約 80 分鐘" },
  { format: "和服加茶道", example: "Maikoya 淺草；淺草寺附近的桌椅式茶道；抹茶與和服體驗", time: "約 90 分鐘" },
  { format: "先到和服店，再進茶室", example: "Chazen 和服方案（淺草；銀座暫停中）", time: "約 2 小時" },
];

// "東京有免費的茶道體驗嗎？" Row 1 is the answer; the rest are the cheapest ways in (English page's freeRows).
const freeRows = [
  { place: "答案：沒有公布免費的課程", what: "本攻略中的東京地點都沒有公布免費的茶道體驗；最便宜的一碗茶在都立庭園的茶屋", price: "庭園門票 ¥300，另加茶點套餐", note: "庭園茶屋不接受預約" },
  { place: "濱離宮恩賜庭園，中島御茶屋", what: "在池中小島上的茶屋喝抹茶，沒有課程", price: "門票 ¥300（65 歲以上 ¥150；小學生以下免費），另加茶點套餐", note: "9:00–16:45，最後點餐 16:30；12 月 29 日至 1 月 1 日休園" },
  { place: "濱離宮恩賜庭園，茶屋導覽", what: "由志工帶領參觀庭園內的茶屋，約 40 分鐘；不提供茶", price: "付庭園門票即可免費參加", note: "每週四 11:00、12:00、13:00、14:00；依抵達順序前 25 人，國中生以上；進入室內需穿襪子" },
  { place: "六義園，吹上茶屋", what: "抹茶套餐附和菓子，沒有課程", price: "門票 ¥300（65 歲以上 ¥150），另加茶點套餐", note: "9:00–16:45，最後點餐 16:30；可付現金或信用卡" },
  { place: "Chikusuian 原宿，免預約", what: "在茶室由店家奉上一碗茶與生菓子，15–20 分鐘", price: "¥1,600", note: "不需預約；日語或英語" },
  { place: "東京大倉飯店，短時間方案", what: "抹茶與季節和菓子，約 30 分鐘，不點茶", price: "¥3,000", note: "僅接受電話預約" },
];

// "日本茶道體驗會做什麼？" — Chazen's published 45-minute programme, with each venue's stated etiquette.
const flowSteps = [
  "簡短講解茶與茶室（Chazen）；在 Chikusuian，課程從如何行禮、如何欣賞床之間開始。",
  "用石臼將茶葉磨成抹茶（Chazen）。",
  "主人在您面前點一碗茶示範，一邊講解茶具。",
  "先吃季節和菓子，再喝抹茶，並欣賞茶碗與茶具（Chikusuian 會教您怎麼看）。",
  "親手點一碗抹茶並品嚐。",
];

const mannersPoints = [
  "要脫鞋，所以請穿襪子：Chikusuian 要求穿白襪（現場 ¥300），東京帝國飯店請您自備襪子，最好是白襪。",
  "Chazen 與東京帝國飯店沒有服裝規定；Maikoya 請參加者避免戴帽子、穿破洞牛仔褲與無袖上衣。",
  "請提早 10 分鐘抵達：Maikoya 新宿只接受開始後 5 分鐘內抵達的遲到者。",
  "不必一直跪坐：Maikoya 表示不必一直維持正坐，並可依需求提供椅子（視情況而定）。",
];

const steps = [
  {
    title: "選擇符合當天行程的區域",
    desc: "想穿和服體驗茶道、結束後逛淺草寺，選淺草；想在距東銀座站 1 分鐘的地方參加 45 分鐘的體驗，選銀座；購物途中安排，選原宿或新宿；在其他行程之間插入短時間體驗，選澀谷或目黑；已經要去 teamLab Planets，選豐洲；想要更安靜、正式的空間，選飯店茶室。",
  },
  {
    title: "預約時段",
    desc: `Klook 商品與 Maikoya 在日曆上依日期與時段預約，並顯示所選日期的價格。Chazen 與 Chikusuian 在官方網站以固定價格預約。東京帝國飯店東光庵在兩天前為止可線上預約，之後需來電；東京大倉飯店需至少 7 天前預約，東京椿山莊大飯店需至少 10 天前。查核日期：${CHECKED}。`,
  },
  {
    title: "確認座位方式與限制",
    desc: "傳統坐姿是跪坐在榻榻米上的正坐。淺草的桌椅式茶道是坐在桌前，Maikoya 可依需求提供椅子（視情況而定）。部分含和服的體驗不建議孕婦參加，請閱讀商品說明。",
  },
  {
    title: "安排和服歸還時間",
    desc: `Maikoya 淺草的和服可穿到當天 18:00，因此預約上午或下午較早的時段，就有時間穿著和服逛淺草。若體驗不含和服，則依淺草和服租借店自訂的歸還時間。查核日期：${CHECKED}。`,
  },
];

const faqItems = [
  {
    q: "東京茶道體驗多少錢？",
    a: `在有公布價格的東京茶道體驗中，45 至 80 分鐘的課程每人 ¥3,500 至 ¥5,720：銀座或淺草的 Chazen 約 45 分鐘 ¥3,500（包場 ¥5,000），東京大倉飯店約 60 分鐘 ¥5,000（最少 2 人），原宿的 Chikusuian 約 80 分鐘 ¥5,720。東京帝國飯店東光庵約 60 分鐘 ¥8,000。和服茶道在 Chazen 淺草約 2 小時 ¥8,000。Maikoya 與 Klook 商品依日期定價，東京椿山莊大飯店以組計價，¥90,000 起。查核日期：${CHECKED}。`,
  },
  {
    q: "觀光客可以在東京哪裡體驗日本茶道？有推薦的嗎？",
    a: `淺草（含和服的 Maikoya、雷門旁的 Chazen）、銀座（距東銀座站 1 分鐘的 Chazen）、原宿（距原宿站 1 分鐘的 Chikusuian）、新宿（英語進行的 Maikoya）、澀谷、目黑與豐洲，或東京大倉飯店、東京帝國飯店與東京椿山莊大飯店的飯店茶室。本頁比較的 10 個地點中，有 8 個以英語進行。第一次體驗推薦 Maikoya 淺草：含和服，並以英語進行。查核日期：${CHECKED}。`,
  },
  {
    q: "東京有免費的茶道體驗嗎？",
    a: `本攻略中沒有任何地點公布免費的茶道體驗。最便宜的一碗茶在濱離宮與六義園的庭園茶屋，費用為庭園門票 ¥300 加上茶點套餐，9:00 至 16:45，不需預約；原宿的 Chikusuian 免預約一碗 ¥1,600。濱離宮每週四 11:00、12:00、13:00 與 14:00 也有免費的志工茶屋導覽（約 40 分鐘，不提供茶）。查核日期：${CHECKED}。`,
  },
  {
    q: "東京茶道體驗需要預約嗎？",
    a: `需要，所有課程都要預約：Klook 與 Maikoya 依日期販售時段，Chazen 與 Chikusuian 在官方網站預約，東京帝國飯店在兩天前為止可線上預約，東京大倉飯店需 7 天前、東京椿山莊大飯店需 10 天前預約。只有奉上一碗茶的形式不需預約：Chikusuian 的 ¥1,600 免預約方案，以及濱離宮與六義園的庭園茶屋（9:00 至 16:45）。查核日期：${CHECKED}。`,
  },
  {
    q: "茶道體驗該在東京還是京都？",
    a: "如果京都已在行程中，就選京都，因為茶室就在祇園的老街與金閣寺附近；京都茶道體驗可從下方京都段落的 Klook 商品預約。如果不去京都，或只有一個下午，就選東京：淺草有同樣的和服加茶道體驗，銀座與澀谷也有 40 至 50 分鐘的體驗。",
  },
];

// The English page's three Klook trip-prep blocks, each line translated; urls on the zh-TW locale path.
const BOOK_BEFORE: Partial<KlookTripPrepItem>[] = [
  {
    label: "東京：淺草和服茶道體驗",
    ctaLabel: "查看淺草和服茶道體驗 →",
    why: "新手首選：含和服約 90 分鐘，以英語進行，不需要另外安排其他東西。",
  },
  {
    label: "淺草和服租借 Kimono Yae",
    ctaLabel: "查看淺草和服租借 →",
    why: "適合不含和服的體驗；店家在雷門旁，商品頁面要求 17:30 前歸還，請把茶道安排在這段時間內。",
  },
  {
    label: "淺草與淺草寺半日導覽",
    ctaLabel: "查看淺草導覽 →",
    why: "由英語導遊帶您走雷門、仲見世通與淺草寺，10:00 或 13:00 出發，可排在淺草茶道時段的前後。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室常在大樓高樓層或巷弄裡，遲到可能就趕不上預約的時段。",
  },
];

const TOKYO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "含髮型造型的和服租借：愛和服淺草一號店",
    ctaLabel: "查看淺草和服租借 →",
    why: "適合不含和服的體驗，例如澀谷或飯店茶室；商品頁面為含髮型造型的 6 小時租借，請把茶道安排在這段時間內。",
  },
  {
    label: "上野與淺草的飯店",
    ctaLabel: "查看上野與淺草飯店 →",
    why: "和服加茶道的體驗大多在淺草，住在幾站之外，上午的時段也很方便。",
  },
  {
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵券 →",
    why: "淺草、澀谷、虎之門與濱離宮所在的汐留一帶都在東京地鐵（Tokyo Metro） 或都營地鐵沿線，一張 24 小時券就能搭乘前往茶道與周邊景點。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室常在大樓高樓層或巷弄裡，要準時抵達預約的時段，手機地圖必須能用。",
  },
];

const KYOTO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "祇園和服租借（含髮型造型）",
    ctaLabel: "查看和服租借 →",
    why: "適合不含和服的茶室，但請先確認歸還時間與茶道時段是否衝突。",
  },
  {
    label: "祇園夜間散步導覽",
    ctaLabel: "查看祇園夜間導覽 →",
    why: "傍晚參加茶道後晚上就空出來了，這個導覽走的是同一區的夜晚。",
  },
  {
    label: "祇園的飯店",
    ctaLabel: "查看祇園飯店價格 →",
    why: "住在茶室附近，上午的時段前就不必橫跨市區移動。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "預約上的地址位於巷弄狹窄的街區，要準時找到，手機地圖必須能用。",
  },
];

const localPrep = (items: KlookTripPrepItem[], copy: Partial<KlookTripPrepItem>[]) =>
  items.map((item, i) => withKlookLocale(item, LOCALE, copy[i]));

const bookBefore = localPrep(teaCeremonyTokyoBookBefore, BOOK_BEFORE);
const tokyoSameDay = localPrep(teaCeremonyTokyoSameDayPrep, TOKYO_SAME_DAY);
const kyotoSameDay = localPrep(teaCeremonySameDayPrep, KYOTO_SAME_DAY);

// GetYourGuide URLs stay the English page's; only the card text is translated.
const gygTokyo = { ...gygTokyoTeaCeremonies, title: "東京茶道體驗", what: "東京的商品列表，以淺草、新宿與澀谷為主" };
const gygKyoto = { ...gygKyotoTeaCeremonies, title: "京都茶道體驗", what: "京都的商品列表：祇園、清水寺庭園茶屋與寺院茶室" };
const gygJapan = { ...gygJapanTeaCeremonies, title: "日本茶道體驗", what: "GetYourGuide 在日本販售的所有茶道體驗，如果您去的城市不是京都或東京會很實用" };

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function KimonoRentalCtas() {
  return (
    <>
      <KlookLink href={klookFor(asakusaKimonoYae.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        淺草和服租借（Kimono Yae）→
      </KlookLink>
      <KlookLink href={klookFor(asakusaKimonoAiwafukuNo1.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        含髮型造型的和服租借（愛和服）→
      </KlookLink>
    </>
  );
}

function LastChecked() {
  return (
    <>
      查核日期：{CHECKED}。官方頁面：
      <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen 銀座</a>、
      <a href={CHAZEN_ASAKUSA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen 淺草</a>、
      <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian 原宿</a>、
      <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 新宿</a>、
      <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>東京大倉飯店茶道</a>、
      <a href={CHINZANSO_URL} target="_blank" rel="noopener" style={linkStyle}>東京椿山莊大飯店茶道</a>、
      <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>東京帝國飯店東光庵預約</a>、
      <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 淺草</a>、
      <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>濱離宮恩賜庭園</a>、
      <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>六義園</a>。
    </>
  );
}

export default function TeaCeremonyJapanZhTwPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新於 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            東京茶道體驗 2026：<br />10 個地點價格與時間比較
          </h1>
          <p className={styles.heroSubtitle}>
            在東京體驗日本茶道的 10 個地點：淺草、銀座、原宿、新宿、澀谷、目黑與豐洲的新手課程，加上兩間飯店茶室，比較所需時間、價格，以及是否含和服、是否有英語導覽。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "比較 10 個地點", "官方價格"].map((t) => (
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
            <strong>東京茶道體驗</strong>在有公布價格的地點，45 至 80 分鐘的課程<strong>每人 ¥3,500 至 ¥5,720</strong>：Chazen 約 45 分鐘 ¥3,500，東京大倉飯店約 60 分鐘 ¥5,000，Chikusuian 約 80 分鐘 ¥5,720；不上課只喝一碗茶，Chikusuian 免預約 ¥1,600 起，或在濱離宮付庭園門票 ¥300 加茶點套餐。含和服約 90 分鐘至 2 小時（Chazen 淺草 ¥8,000），下方比較的 10 個地點中有 8 個以英語進行，所有課程都要提前預約。查核日期：{CHECKED}，依各地點官方網站。
          </p>
        </section>

        <KlookTripPrep
          label="出發前預訂"
          heading="東京茶道體驗前要先預訂什麼？"
          intro="茶道體驗本身、若體驗不含和服則需要和服租借、安排當天其餘時間的導覽，以及能準時找到高樓層茶室的行動數據。Klook 價格依日期而變，請打開商品頁面查看所選日期的價格。"
          items={bookBefore}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東京哪裡</p>
                <p className={styles.verdictStatValue}>淺草、銀座、新宿、原宿、澀谷、2 間飯店</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>所需時間</p>
                <p className={styles.verdictStatValue}>45–60 分鐘；含課程或和服 80–90 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>價格</p>
                <p className={styles.verdictStatValue}>¥3,500–¥5,720；含和服 ¥8,000（Chazen）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>第一次體驗</p>
                <p className={styles.verdictStatValue}>Maikoya 淺草，含和服</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>總結：</strong>不需要任何基礎。和服茶道選淺草，短時間體驗選銀座、澀谷或目黑，完整課程選原宿，想要安靜的空間選飯店茶室。預約前要確認兩件事：座位方式（多數是跪坐的<em>正坐</em>），以及商品說明中的孕婦參加限制。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看淺草桌椅式茶道 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="tokyo-places">
          <span className={styles.sectionLabel}>10 個地點</span>
          <h2 className={styles.sectionTitle}>東京哪裡可以體驗茶道？</h2>
          <p className={styles.bodyText}>
            淺草、銀座、原宿、新宿、澀谷、目黑或豐洲的新手課程，或東京大倉飯店與東京椿山莊大飯店的傳統茶室，都需要提前預約。第一次體驗請預約 Maikoya 淺草：含和服、以英語進行，在 Klook 上 24 小時前可免費取消。下表從公布價格最便宜的地點排起，最後是依日期定價的地點。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["區域", "地點", "茶室或課程", "和服", "英語", "所需時間", "價格", "預約方式", "預約"].map((h) => (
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
            <LastChecked />日圓價格取自各地點的官方頁面，皆含稅。Klook 各列只列出商品頁面寫明的時間、內容與條件，不列 Klook 價格；「請見商品頁面」表示商品說明中沒有寫，請在商品頁面選擇您的日期確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              預約淺草和服茶道 →
            </KlookLink>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              預約澀谷 Cha An →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            <KimonoRentalCtas />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            預約的體驗不含和服、但想穿和服參加？請先在淺草租借：<Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>淺草和服租借（英文）</Link>列出各店的歸還時間，這決定了茶道時段最晚可以排到幾點。
          </p>
        </section>

        <section className={styles.comparisonSection} id="tokyo-free">
          <span className={styles.sectionLabel}>免費與便宜</span>
          <h2 className={styles.sectionTitle}>東京有免費的茶道體驗嗎？</h2>
          <p className={styles.bodyText}>
            本頁的地點都沒有公布免費的課程；最便宜的一碗茶在濱離宮或六義園的庭園茶屋，費用為庭園門票 ¥300 加上茶點套餐，不需預約。濱離宮每週四的免費茶屋導覽是參觀建築，不是茶道。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "內容", "費用", "時間與規定"].map((h) => (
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
            查核日期：{CHECKED}。官方頁面：
            <a href={HAMARIKYU_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>濱離宮恩賜庭園（門票、導覽）</a>、
            <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>中島御茶屋</a>、
            <a href={RIKUGIEN_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>六義園（門票）</a>、
            <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>吹上茶屋</a>、
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian 原宿</a>、
            <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>東京大倉飯店</a>。公園頁面沒有公布茶點套餐價格，價格公告於各茶屋。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              改參加目黑 45 分鐘課程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="tokyo-price">
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>東京茶道體驗多少錢？</h2>
          <p className={styles.bodyText}>
            每人 ¥3,500 至 ¥5,720：銀座或淺草的 Chazen 併團 45 分鐘 ¥3,500，東京大倉飯店約 60 分鐘 ¥5,000，原宿 Chikusuian 的 80 分鐘課程 ¥5,720。東京帝國飯店東光庵只喝茶吃點心 ¥5,000，親手點茶 ¥8,000。Chazen 淺草的和服方案 ¥8,000；東京椿山莊大飯店以包場的組別計價，¥90,000 起；Maikoya 與 Klook 商品依日期定價。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地點", "內容", "價格", "備註", "查核日期"].map((h) => (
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
            <LastChecked />Klook 價格顯示在各商品頁面，不列在本頁。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看所選日期的淺草價格 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看目黑 45 分鐘體驗 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="tokyo-booking">
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>東京茶道體驗需要預約嗎？</h2>
          <p className={styles.bodyText}>
            需要，東京的茶道課程全部都要提前預約：Klook 與 Maikoya 依日期販售時段，Chazen 與 Chikusuian 在官方網站預約，東京帝國飯店東光庵在兩天前為止可線上預約（之後需來電），東京大倉飯店需 7 天前、東京椿山莊大飯店需 10 天前通知。只有奉上一碗茶的形式不需預約：Chikusuian 的 ¥1,600 免預約方案，以及 9:00 至 16:45（最後點餐 16:30）營業的濱離宮與六義園庭園茶屋。查核日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            Chazen 從 10:00 至 17:00 每整點開始一場，併團預約從 7 天前起收取 50% 取消費（前一天 100%）。東京大倉飯店的 60 分鐘方案在週二、週四、週六的 12:00、13:30 與 15:00 舉行，一週的旅程中有三天可以選。Klook 課程依日期販售時段，付款前會顯示所選日期的價格。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看淺草和服茶道的日期 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看目黑體驗的日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>和服</span>
          <h2 className={styles.sectionTitle}>參加日本茶道體驗要穿什麼？</h2>
          <p className={styles.bodyText}>
            穿自己的衣服和乾淨的襪子即可，因為在榻榻米上要脫鞋；不一定要穿和服。Chazen 沒有服裝規定，原宿的 Chikusuian 要求穿白襪，忘記的話可用 ¥300 購買一雙；Chazen 淺草的和服方案（¥8,000，約 2 小時，銀座暫停中）會先在和服店為您換裝。查核日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            想一次預約就完成和服茶道，請選擇含和服的淺草體驗。在 Maikoya 淺草，預約時間是開始換裝的時間，茶道約 30 分鐘後開始，全程約 90 分鐘，和服可穿到 18:00；參加者須滿 7 歲。查核日期：{CHECKED}，資料來源{" "}
            <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>mai-ko.com</a>。
          </p>
          <p className={styles.bodyText}>
            上述方案中，原宿、新宿、澀谷、目黑與飯店茶室都不含和服，請先租借：
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>淺草和服租借（英文）</Link>
            比較了各店的歸還時間，這決定了茶道時段最晚可以排到幾點；
            <Link href="/guides/attractions/kimono-rental-japan" hrefLang="en" style={linkStyle}>日本和服租借（英文）</Link>
            則比較了京都、鎌倉、金澤等最適合租和服的城市。Maikoya 的禮儀說明請所有人穿襪子，並避免戴帽子、穿破洞牛仔褲與無袖上衣。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={matchaKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              抹茶與和服體驗 →
            </KlookLink>
            <KimonoRentalCtas />
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>時間</span>
          <h2 className={styles.sectionTitle}>日本茶道體驗要多久？</h2>
          <p className={styles.bodyText}>
            只參加茶道 40 至 60 分鐘，含和服約 90 分鐘，因為前半小時用來換裝。東京最短的是澀谷的 Cha An，40 至 50 分鐘。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["形式", "東京的地點", "所需時間", "查核日期"].map((h) => (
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
              澀谷 Cha An 40–50 分鐘 →
            </KlookLink>
            <KlookLink href={toyosuTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              豐洲裏千家講師課程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="東京同一天"
          heading="在東京同一天還可以預訂什麼？"
          intro="東京的茶道體驗只需 40 分鐘至 1 個半小時，其餘時間都可自由安排。以下是適合排在茶道前後的預訂。"
          items={tokyoSameDay}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>介紹</span>
          <h2 className={styles.sectionTitle}>日本茶道體驗會做什麼？</h2>
          <p className={styles.bodyText}>
            主人會點一碗抹茶（將抹茶粉打出泡沫的茶），搭配季節和菓子奉上；大多數觀光客體驗接著會讓您親手點一碗。日本茶道——<strong>茶之湯（chanoyu）</strong>或<strong>茶道（sado）</strong>，即「茶之道」——是歷經數百年淬鍊、重視待客之道與季節之美的文化，東京的觀光客體驗都是為新手設計的。Chazen 典型的 45 分鐘體驗依以下順序進行：
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {flowSteps.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText}>
            所需時間：Chazen 約 45 分鐘，東京大倉飯店與東京帝國飯店約 60 分鐘，Chikusuian 的完整課程約 80 分鐘。各地點要求的禮儀：
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {mannersPoints.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            查核日期：{CHECKED}。官方頁面：
            <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen（流程）</a>、
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian（時間表）</a>、
            <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>東京帝國飯店東光庵</a>、
            <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya 新宿</a>。
          </p>
          <p className={styles.bodyText}>
            本攻略介紹茶道本身：在哪裡、要多久、怎麼預約。關於茶葉本身，例如宇治、和束與石臼磨抹茶，請見
            <Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en" style={linkStyle}>日本抹茶體驗攻略（英文）</Link>；
            想做料理而不是泡茶，
            <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en" style={linkStyle}>東京新手料理教室（英文）</Link>
            約 1.5 小時教您做壽司。東京的其他景點請見
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo" style={linkStyle}>東京自由行景點</Link>。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>東京茶道體驗怎麼預約？</h2>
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
              在 Klook 預約淺草和服茶道 →
            </KlookLink>
            <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              預約淺草桌椅式茶道 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>注意事項</span>
          <h2 className={styles.sectionTitle}>茶道體驗一定要跪坐嗎？</h2>
          <p className={styles.bodyText}>
            不一定，並非每個體驗都要。傳統坐姿是在榻榻米上跪坐的正坐，但 Maikoya 表示不必一直維持這個姿勢，並可依需求提供椅子（視情況而定），淺草寺附近的桌椅式茶道則是坐在桌前。請在預約時詢問。部分含和服的體驗不建議孕婦參加。查核日期：{CHECKED}。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>親子</span>
          <h2 className={styles.sectionTitle}>小孩可以參加東京茶道體驗嗎？</h2>
          <p className={styles.bodyText}>
            可以，但請確認商品頁面的最低年齡：Maikoya 淺草接受 7 歲以上。東京椿山莊大飯店以最多 12 人的組別計價，所以家庭是包下整間茶室，而不是買座位。查核日期：{CHECKED}。
          </p>
        </section>

        <section className={styles.bodySection} id="tokyo-or-kyoto">
          <span className={styles.sectionLabel}>京都</span>
          <h2 className={styles.sectionTitle}>改在京都體驗茶道？</h2>
          <p className={styles.bodyText}>
            如果京都已在行程中，就在京都預約：茶室就在祇園、清水寺與金閣寺附近您本來就要走的街道上，Klook 上的祇園體驗含和服或坐椅子。京都茶道體驗可從下方按鈕預約。京都的茶室、價格（京都市區併團茶道 ¥3,300 至 ¥7,000，宇治一碗茶 ¥1,500）以及哪些含和服，都在
            <Link href="/zh-tw/guides/attractions/kyoto-tea-ceremony" style={linkStyle}>京都茶道體驗價格</Link>
            中比較；本頁只介紹東京。可以搭配
            <Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en" style={linkStyle}>京都和服租借（英文）</Link>、晚上的
            <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={linkStyle}>祇園夜間散步導覽（英文）</Link>，或參考
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>京都 3 天行程（英文）</Link>與
            <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={linkStyle}>京都必去景點（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看祇園和服茶道 →
            </KlookLink>
            <KlookLink href={klookFor(kyotoGionChairTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看祇園坐椅子的茶道 →
            </KlookLink>
            <KlookLink href={TEA_CEREMONY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              金閣寺附近的京都茶道體驗 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygKyotoTeaCeremonies} />
          </div>
        </section>

        <KlookTripPrep
          label="京都同一天"
          heading="在京都同一天還可以預訂什麼？"
          intro="茶道只需一、兩個小時，京都當天其餘時間都可自由安排。以下是適合排在茶道前後的預訂。"
          items={kyotoSameDay}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="京都當天的其餘行程"
          intro="在京都體驗茶道，只會占一天行程的一部分。請打開商品頁面查看所選日期的價格。"
          tours={[
            withKlookLocale(kyotoHighlightBusTour, LOCALE, { title: "京都精華一日巴士遊", desc: "一天內由導遊帶您走清水寺、金閣寺、伏見稻荷與嵐山竹林" }),
            withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, { title: "京都奈良一日遊：嵯峨野觀光小火車、奈良公園、伏見稻荷", desc: "從大阪出發，走嵐山、嵯峨野觀光小火車、奈良公園與伏見稻荷千本鳥居" }),
          ]}
        />

        <GygCompare
          slug="tea-ceremony-japan"
          heading="GetYourGuide 上的茶道體驗"
          intro="茶室一次只容納少數人，在旅客多的一週常是最早售罄的項目之一，而且地點比購買平台更重要。GetYourGuide 依城市分類商品，如果您的行程不經過東京或京都，可以使用日本全國的列表。上面提到的座位與孕婦限制，無論在哪個平台預約都一樣。"
          listings={[gygTokyo, gygKyoto, gygJapan]}
        />

        <Related
          items={[
            { href: "/guides/attractions/asakusa-kimono-rental", title: "淺草和服租借（2026）：歸還時間、髮型與拍照地點（英文）" },
            { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "日本抹茶體驗（2026）：宇治、京都與東京茶館比較（英文）" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "東京料理教室（2026）：壽司與拉麵製作（英文）" },
            { href: "/guides/attractions/kimono-rental-japan", title: "日本和服租借 2026：價格、推薦城市與預約時間（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租借（2026）：區域、方案內容與歸還時間（英文）" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "京都舞妓晚餐（2026）：類型、祇園規定與預約（英文）" },
            { href: "/guides/attractions/nara-day-trip", title: "從京都或大阪出發的奈良一日遊：路線、時間與費用 2026（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>預約東京茶道體驗</h2>
            <p className={styles.ctaBannerDesc}>
              淺草、銀座、新宿、原宿或飯店茶室，45 至 90 分鐘、¥3,500 至 ¥5,720。預約時請確認座位方式與和服歸還時間。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看淺草和服茶道體驗 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygJapanTeaCeremonies} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
