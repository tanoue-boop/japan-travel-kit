import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  kyotoCityFushimiArashiyamaTour,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoKimonoAiwafukuGion,
  kyotoKimonoAiwafukuKiyomizu,
  kyotoTeaCeremonyTastingMaking,
  kyotoTeaSameDayCards,
  kyotoTeaTripPrep,
  kyotoTraditionalTeaCeremonyUrl,
  ujiTaihoanWalkingTour,
  ujiTeaCeremonyKyotoDayTourFromOsaka,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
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

// Mirrors the English guide (pages/guides/attractions/kyoto-tea-ceremony.tsx) as of 19 December 2026,
// section for section (task jtk-20261219-TR01). Every price, time and source comes from that page
// (operators' sites checked 11 December 2026); none was added for this edition. The title leads with
// 京都茶道体验 (Singapore / Malaysia); 攻略, 预约 and 和服茶道 are in the body.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/kyoto-tea-ceremony";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "京都茶道体验" }];

const CHECKED = dateLabel("2026-12-11", LOCALE);

const CAMELLIA_FLOWER_URL = "https://tea-kyoto.com/flower-general-information";
const CAMELLIA_GARDEN_URL = "https://tea-kyoto.com/garden-general-information";
const CAMELLIA_KIMONO_URL = "https://tea-kyoto.com/kimonoplan";
const CAMELLIA_CANCEL_URL = "https://tea-kyoto.com/cancellation-policy";
const MAIKOYA_GION_URL = "https://mai-ko.com/tour/kimono-tea-ceremony-gion-kiyomizu-at-the-registered-cultural-property/";
const MAIKOYA_NISHIKI_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-kyoto/";
const TAIHOAN_URL = "https://kyoto-uji-kankou.or.jp/taihoan-en.html";
const FUKUJUEN_URL = "https://experience.fukujuen.com/en/modelcourse/ujikoubou-make-uji-tea/";
const KOTO_URL = "https://teaceremony-kyoto.com/plan-price";
const JUAN_URL = "https://teaceremonykyoto.com/";

const TITLE = "京都茶道体验 2026：价格 ¥3,300–¥7,000 与地点攻略";
const DESC =
  "京都茶道体验价格：45–90 分钟拼桌每人 ¥3,300–¥7,000（金阁寺、二年坂、祇园），包场 ¥7,700 起，和服加 ¥3,000–¥6,000。地点攻略、预约方式与和服茶道比较。";

const gionKimonoTea = klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE);
const gionChairTea = klookFor(kyotoGionChairTeaCeremony.url, LOCALE);
const tastingTea = klookFor(kyotoTeaCeremonyTastingMaking.url, LOCALE);
const kinkakujiTea = klookFor(kyotoTraditionalTeaCeremonyUrl, LOCALE);
const gionKimono = klookFor(kyotoKimonoAiwafukuGion.url, LOCALE);
const kiyomizuKimono = klookFor(kyotoKimonoAiwafukuKiyomizu.url, LOCALE);
const ujiWalk = klookFor(ujiTaihoanWalkingTour.url, LOCALE);
const ujiFromOsaka = klookFor(ujiTeaCeremonyKyotoDayTourFromOsaka.url, LOCALE);
const kyotoDayTour = klookFor(kyotoCityFushimiArashiyamaTour.url, LOCALE);

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Room = { name: ReactNode; area: string; length: string; price: string; kimono: string; english: string };

const rooms: Room[] = [
  {
    name: <>价格总览：京都市区团体茶道体验</>,
    area: "金阁寺、东山、祇园、下京区",
    length: "45–90 分钟",
    price: "成人每人 ¥3,300–¥7,000（Koto ¥3,300、Camellia ¥4,000–¥5,000、Ju-An ¥4,800、Maikoya 含和服约 ¥7,000）",
    kimono: "Maikoya 已含；Koto 加 ¥3,000，Camellia 加 ¥6,000",
    english: "四家均提供英语体验",
  },
  {
    name: <>{ext(KOTO_URL, "Tea Ceremony Koto")}：团体体验场次</>,
    area: "西北部：距金阁寺道巴士站步行 1 分钟",
    length: "45 分钟",
    price: "成人 ¥3,300，未满 13 岁 ¥2,500；私人专场每人 ¥7,700",
    kimono: "可另付 ¥3,000 租用和服",
    english: "可以",
  },
  {
    name: <>{ext(JUAN_URL, "Ju-An（Jotoku-ji 寺内）")}：团体体验场次</>,
    area: "下京区，位于 Jotoku-ji 寺院内",
    length: "约 60 分钟（体验课）",
    price: "成人 ¥4,800，儿童 ¥3,200；私人专场每组 ¥55,000（最多 4 名成人及 2 名儿童）",
    kimono: "未说明",
    english: "可以，有英文网站",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}：团体体验场次</>,
    area: "东山：二年坂，位于清水寺与祇园之间",
    length: "45 分钟，10:00–17:00 每逢整点开始",
    price: "成人 ¥4,000（3、4、10、11 月及年末年始 ¥5,000）；6–12 岁 ¥2,500／¥3,000",
    kimono: "可另付 ¥6,000 租用和服，全天",
    english: "提供英语茶道体验",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}：私人专场</>,
    area: "东山：二年坂",
    length: "45 分钟",
    price: "每人 ¥8,000（旺季 ¥10,000）；仅 1 人参加 ¥15,000／¥17,000",
    kimono: "可另付 ¥6,000 租用和服，全天",
    english: "可以",
  },
  {
    name: ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse"),
    area: "西北部：距龙安寺 1 分钟，靠近金阁寺",
    length: "50 分钟，仅提供私人专场",
    price: "2 人以上每人 ¥15,000（旺季 ¥18,000）；1 人 ¥25,000／¥30,000",
    kimono: "不提供",
    english: "可以",
  },
  {
    name: ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu"),
    area: "祇园与清水，位于被列为日本登录有形文化财的建筑内",
    length: "含和服换装，约 90 分钟",
    price: "含和服约 ¥7,000（网站公布的价格）；具体价格随预约日期而异",
    kimono: "已含，可穿到 18:00",
    english: "可以，英文团体体验场次；7 岁以上",
  },
  {
    name: ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki"),
    area: "京都市中心，锦市场旁",
    length: "含和服换装，约 90 分钟",
    price: "按日期而异，显示在预约日历中",
    kimono: "已含，可穿到 18:00",
    english: "可以，英文团体体验场次；7 岁以上",
  },
  {
    name: ext(TAIHOAN_URL, "对凤庵（Taihoan，宇治市茶室）"),
    area: "宇治，平等院附近的宇治川畔",
    length: "薄茶 20–30 分钟；亲手点抹茶约 40 分钟",
    price: "薄茶 ¥1,500；亲手点抹茶体验 ¥3,600（需提前 3 天预约）",
    kimono: "不提供",
    english: "有英文预约页面；未说明用哪种语言进行",
  },
  {
    name: ext(FUKUJUEN_URL, "福寿园宇治工房（Fukujuen Uji Kobo）：石臼研磨体验"),
    area: "宇治",
    length: "40 分钟",
    price: "¥2,200，用石臼磨抹茶后饮用（属于制作体验，并非茶道体验）",
    kimono: "不提供",
    english: "有英文页面；未说明用哪种语言进行",
  },
];

type BookRow = { place: string; how: string; cancel: string; fills: string };

const bookRows: BookRow[] = [
  {
    place: "Camellia（Flower 和 Garden）",
    how: "tea-kyoto.com 的网上日历；和服与茶道一起预约",
    cancel: "3 天前取消全额退款，之后不退款；只取消和服须在 72 小时前",
    fills: "团体体验最多 8 人；3、4、10、11 月及年末年始是实行旺季价格的时段",
  },
  {
    place: "Maikoya Gion Kiyomizu／Nishiki",
    how: "mai-ko.com 的预约日历，按日期定价",
    cancel: "以 Maikoya 取消与改期规定页面为准",
    fills: "无论几点开始，和服都在 18:00 归还，所以预约上午场次，可以有更多时间穿着和服游览",
  },
  {
    place: "宇治 对凤庵",
    how: "宇治市观光协会网站上的预约表格",
    cancel: "英文页面未说明",
    fills: "12 月 21 日至 1 月 9 日休馆；亲手点抹茶体验需提前 3 天预约",
  },
  {
    place: "Klook 商品（祇园与京都）",
    how: "在商品页面选择日期和时段",
    cancel: "按各商品规定，付款前请先阅读",
    fills: "小团（祇园和服场次最多 10 人）",
  },
];

const faqItems = [
  {
    q: "在京都哪里可以体验茶道？",
    a: `东山有位于清水寺与祇园之间二年坂的 Camellia Flower Teahouse；祇园和锦市场旁有含和服的 Maikoya；龙安寺与金阁寺附近有仅提供私人专场的 Camellia Garden Teahouse；从京都站乘 JR 16 分钟的宇治则有市营茶室对凤庵。${CHECKED} 按各运营方官网确认。`,
  },
  {
    q: "京都茶道体验多少钱？",
    a: `京都市区的团体茶道体验成人每人 ¥3,300 至 ¥7,000：金阁寺附近的 Tea Ceremony Koto ¥3,300，二年坂的 Camellia ¥4,000（3、4、10、11 月及年末年始 ¥5,000），Jotoku-ji 寺内的 Ju-An ¥4,800，祇园的 Maikoya 含和服约 ¥7,000。私人专场每人 ¥7,700 起；宇治对凤庵的一碗薄茶 ¥1,500。${CHECKED} 确认。`,
  },
  {
    q: "抹茶体验选京都还是宇治？",
    a: "如果想在寺院周边的町家茶室体验茶道，选京都；如果想深入了解茶叶本身，选宇治。宇治从京都站乘 JR 奈良线快速约 16 分钟，体验更便宜、时间也更短：对凤庵 ¥1,500，在福寿园用石臼磨抹茶 ¥2,200。不过都不含和服，对凤庵 12 月 21 日至 1 月 9 日休馆。",
  },
  {
    q: "京都茶道体验一定要穿和服吗？哪里可以体验和服茶道？",
    a: `不用。干净的袜子和方便坐下的衣服就可以。想体验和服茶道的话，Maikoya 含和服，可以穿到 18:00；Camellia Flower Teahouse 加 ¥6,000 可租一整天和服，在茶道体验开始前 1 小时完成和服换装。Camellia Garden Teahouse 和宇治的茶室不提供和服换装服务。${CHECKED} 确认。`,
  },
  {
    q: "小孩可以参加京都茶道体验吗？",
    a: "可以，但须达到各茶室的最低年龄：Camellia 团体茶道体验从 6 岁起（¥2,500，旺季 ¥3,000），私人专场限 4 岁及以上儿童参加，Maikoya 从 7 岁起。如需携带低于规定年龄的儿童，请事先咨询茶室；Camellia 表示 Flower Teahouse 无法接待 3 岁及以下儿童。",
  },
  {
    q: "京都茶道体验需要多长时间？",
    a: "Camellia 的纯茶道体验时长为 45–50 分钟；Maikoya 要先穿和服，茶道在预约时间约 30 分钟后开始，所以约 90 分钟；宇治的对凤庵 20–40 分钟。",
  },
  {
    q: "京都茶道体验要提前多久预约？",
    a: "非旺季提前几天即可；3、4、10、11 月及年末年始是 Camellia 实行旺季价格的时段，请更早预约。团体体验名额有限，Camellia 最多 8 人，祇园和服茶道体验最多 10 人；Camellia 仅在至少提前 3 天取消时提供全额退款。对凤庵的亲手点抹茶体验需提前 3 天预约。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "祇园和服租赁含发型设计：爱和服 祇园四条店（Aiwafuku）",
    kind: "和服",
    ctaLabel: "查看祇园和服租赁 →",
    why: "如果预订的茶室不提供和服，可选择这项租赁服务：含发型设计的全天租赁，茶道结束后可以穿着和服逛祇园。",
  },
  {
    label: "祇园与东山的酒店",
    kind: "酒店",
    ctaLabel: "查看祇园酒店 →",
    why: "可以步行前往祇园的茶室，第二天早上也能走到清水寺。",
  },
  {
    label: "京都一日游：伏见稻荷、岚山、清水寺",
    kind: "一日游",
    ctaLabel: "查看京都一日游 →",
    why: "安排当天其余时间：从京都站出发，由导游带你前往伏见稻荷、岚山和清水寺。",
  },
];

const sameDayCards = kyotoTeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_ZH[i]));

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都：祇园 Orizuruya 和服茶道体验",
    ctaLabel: "查看祇园和服茶道 →",
    why: "和服、发型和茶道在祇园一次预约，每团最多 10 人，是同一个下午同时体验和服与茶道最简单的方式。",
  },
  {
    label: "京都：抹茶与和果子的传统茶道体验",
    ctaLabel: "查看祇园椅坐式茶道体验 →",
    why: "在祇园进行 1 小时的椅坐式茶道体验，适合无法在榻榻米上跪坐整场茶道的人。",
  },
  {
    label: "祇园和服租赁含发型设计：爱和服 祇园四条店（Aiwafuku）",
    ctaLabel: "查看祇园和服租赁 →",
    why: "如果预订的茶室不提供和服，可选择这项租赁服务：距花见小路 2 分钟的全天租赁，穿着和服参加茶道体验，结束后再逛祇园。",
  },
  {
    label: "宇治半日徒步导览与对凤庵茶道",
    ctaLabel: "查看宇治徒步与对凤庵 →",
    why: "宇治市营茶室对凤庵包含在导览半日行程中，适合想去茶乡宇治、而不是市区茶室的人。",
  },
  {
    label: "京都一日游：伏见稻荷、岚山、清水寺",
    ctaLabel: "查看京都一日游 →",
    why: "安排当天其余时间：从京都站出发，由导游带你前往伏见稻荷、岚山和清水寺。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室预约确认邮件、从巴士站穿过二年坂小巷的路线，以及前往宇治的地图，都要用手机查看。",
  },
];

const tripPrep = kyotoTeaTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i]));

const tourPicks = [
  withKlookLocale(kyotoGionKimonoTeaCeremony, LOCALE, {
    title: "京都：祇园 Orizuruya 和服茶道体验",
    desc: "最多 10 人的小团，1.5–2 小时，茶道前先穿和服并做发型",
  }),
  withKlookLocale(kyotoGionChairTeaCeremony, LOCALE, {
    title: "京都：抹茶与和果子的传统茶道体验",
    desc: "在祇园进行的 1 小时椅坐式茶道体验，包括示范、亲手点一碗抹茶和京都和果子",
  }),
  withKlookLocale(kyotoTeaCeremonyTastingMaking, LOCALE, {
    title: "京都：茶道、品茶与点茶体验",
    desc: "在常规的亲手点茶之外加上品茶，可以比较不同等级的抹茶",
  }),
  withKlookLocale(ujiTaihoanWalkingTour, LOCALE, {
    title: "宇治半日徒步导览与对凤庵茶道",
    desc: "宇治桥、中之岛公园，以及在宇治市营茶室对凤庵体验茶道，半日拼团徒步行程",
  }),
  withKlookLocale(ujiTeaCeremonyKyotoDayTourFromOsaka, LOCALE, {
    title: "大阪出发：宇治茶道与京都景点一日游",
    desc: "从大阪出发，宇治茶道搭配岚山竹林、圆山公园、八坂神社和锦市场",
  }),
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function KyotoTeaCeremonyZhCnPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        {/* As on the English page, FAQPage carries the first five questions; the rest stay visible only. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
            京都茶道体验 2026：<br />价格 ¥3,300–¥7,000 与地点攻略
          </h1>
          <p className={styles.heroSubtitle}>
            公开价格的京都茶室，按东山、祇园、西北部寺院一带和宇治分区整理，并列出时长、是否含和服，以及是否用英文进行。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "价格来自各运营方官网", "比较 9 家茶室"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>团体体验场次</p>
                <p className={styles.verdictStatValue}>¥3,300–¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>时长</p>
                <p className={styles.verdictStatValue}>45 分钟；含和服 90 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>第一次体验</p>
                <p className={styles.verdictStatValue}>东山或祇园</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>京都茶道体验成人每人 ¥3,300 至 ¥7,000</strong>，团体体验场次 45 至 90 分钟：金阁寺附近的 Tea Ceremony Koto ¥3,300，二年坂的 Camellia Flower Teahouse <strong>¥4,000</strong>（3、4、10、11 月及年末年始 ¥5,000），Jotoku-ji 寺内的 Ju-An ¥4,800，祇园的 Maikoya 含和服约 ¥7,000。私人专场每人 ¥7,700 起。如果想在上午游览清水寺、傍晚前往祇园之间体验茶道，选<strong>东山或祇园</strong>；想要最便宜的团体体验或私人专场茶室，选<strong>金阁寺</strong>附近；想用 ¥1,500 喝一碗薄茶，就去距京都站 16 分钟的<strong>宇治</strong>。价格来自各运营方官网，{CHECKED} 确认。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              如果在东京体验，浅草、银座、新宿或原宿 45 至 90 分钟 ¥3,500 至 ¥5,720，比较请看<Link href="/zh-cn/guides/attractions/tea-ceremony-japan">东京茶道体验</Link>；本页只介绍京都。宇治的茶园和石臼体验请看<Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en">日本抹茶体验（英文）</Link>。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看祇园和服茶道 →
              </KlookLink>
              <KlookLink href={gionChairTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看祇园椅坐式茶道体验 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="同日行程搭配：和服租赁、祇园住宿及京都其他景点" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格表</span>
          <h2 className={styles.sectionTitle}>在京都哪里可以体验茶道？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            主要分为四个区域，而且区域比价格更影响选择：东山（清水寺下方的二年坂）、祇园与京都市中心、龙安寺和金阁寺所在的西北部，以及宇治。下表列出运营方在自家官网公开时长和价格的茶室；Maikoya 的价格随预约日期而异，因此表中不列出固定价格。
          </p>
          <SimpleTable
            head={["茶室", "区域", "时长", "每人价格（含税）", "和服", "英文"]}
            rows={rooms.map((r) => [r.name, r.area, r.length, r.price, r.kimono, r.english])}
          />
          <p className={styles.bodyText} style={note}>
            确认日期：{CHECKED}。{ext(KOTO_URL, "Tea Ceremony Koto")}、{ext(JUAN_URL, "Ju-An")}、{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}、{ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse")}、{ext(CAMELLIA_KIMONO_URL, "Camellia 和服套餐")}（tea-kyoto.com）；{ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu")}和{ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki")}（mai-ko.com）；{ext(TAIHOAN_URL, "对凤庵")}（宇治市观光协会）；{ext(FUKUJUEN_URL, "福寿园宇治工房")}。Camellia 的旺季价格适用于 3、4、10、11 月及年末年始。价格可能变动，请以各茶室官网所选日期显示的价格为准。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>京都茶道体验多少钱？</h2>
          <p className={styles.bodyText}>
            京都市区的团体茶道体验成人每人 ¥3,300 至 ¥7,000，私人专场 ¥7,700 起。最便宜的团体体验场次是金阁寺附近的 Tea Ceremony Koto，45 分钟 ¥3,300（和服加 ¥3,000）；Jotoku-ji 寺内的 Ju-An 约 1 小时 ¥4,800。市区以外，宇治对凤庵的一碗薄茶配和果子 ¥1,500，亲手点抹茶 ¥3,600。介于两者之间的是 Camellia Flower Teahouse 的团体茶道体验，淡季 ¥4,000，3、4、10、11 月及年末年始 ¥5,000，6 至 12 岁儿童 ¥2,500 或 ¥3,000；内容包括示范、和果子和一碗亲手点的抹茶。私人专场：Flower Teahouse 每人 ¥8,000 至 ¥10,000，龙安寺附近的 Garden Teahouse ¥15,000 至 ¥18,000。和服在 Camellia 加 ¥6,000；Maikoya 则已含在你所选日期的价格中。
          </p>
          <p className={styles.bodyText}>
            Klook 上的祇园场次也按日期定价。<K href={gionKimonoTea}>祇园 Orizuruya 和服茶道</K>1.5 至 2 小时，最多 10 人；<K href={gionChairTea}>祇园 1 小时椅坐式茶道体验</K>适合无法跪坐的人；<K href={kinkakujiTea}>金阁寺附近的场次</K>45 分钟至 1 小时，由里千家讲师带领。
          </p>
        </section>

        <KlookTripPrep
          label="同一天一起预约"
          heading="京都茶道体验要搭配预约什么？"
          intro="可以一并预约茶道体验；如果茶室不提供和服，也可以预约和服租赁，并安排当天其余行程。Klook 价格按日期变化，请打开商品页面查看你所选日期的价格。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>京都或宇治</span>
          <h2 className={styles.sectionTitle}>京都与宇治：抹茶体验选哪里？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果想在寺院周边的町家体验茶道，选京都；如果想深入了解茶叶本身，选宇治。宇治从京都站乘 JR 奈良线快速约 16 分钟，当地的茶叶店多由种植和拼配茶叶的企业经营。
          </p>
          <SimpleTable
            head={["", "京都市区（东山、祇园、西北部）", "宇治"]}
            rows={[
              ["交通", "在寺院之间乘巴士或步行", "JR 奈良线快速，从京都站约 16 分钟"],
              ["体验内容", "观看茶道示范，再亲手点一碗抹茶", "在对凤庵喝一碗茶、亲手点茶，或用石臼磨茶"],
              ["价格", "Camellia 团体体验 ¥4,000–¥5,000；Maikoya 按日期", "¥1,500（对凤庵薄茶）、¥2,200（福寿园石臼研磨体验）、¥3,600（对凤庵亲手点抹茶）"],
              ["和服", "Maikoya 已含；Camellia Flower 加 ¥6,000", "不提供"],
              ["顺路景点", "清水寺、祇园、金阁寺", "平等院和宇治川"],
              ["休馆", "每天开放（请查看日历）", "对凤庵：12 月 21 日至 1 月 9 日"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            宇治价格来自{ext(TAIHOAN_URL, "kyoto-uji-kankou.or.jp")}和{ext(FUKUJUEN_URL, "experience.fukujuen.com")}，{CHECKED} 确认。如果想参加有导游陪同的宇治之旅，可选<K href={ujiWalk}>含对凤庵茶道的宇治徒步导览</K>或<K href={ujiFromOsaka}>含宇治茶道的大阪出发一日游</K>；宇治一日游的详细安排请参阅<Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">京都 3 天行程（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>和服</span>
          <h2 className={styles.sectionTitle}>一定要穿和服吗？</h2>
          <p className={styles.bodyText}>
            不用。在榻榻米上要脱鞋，所以穿袜子和方便坐下的衣服即可，这些茶室对着装仅有上述要求。如果想穿和服体验茶道，可根据茶室是否提供和服来选择。Maikoya 含和服，可以穿到 18:00，所以预约上午场次，下午就能穿着和服逛祇园和清水寺。Camellia Flower Teahouse 加 ¥6,000 可租一整天和服，在茶道体验开始前 1 小时，到隔壁工作室完成和服换装；不为孕妇提供和服换装服务，改为提供羽织套装。Garden Teahouse 和宇治的茶室不提供和服换装服务，请先租好；<Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en">京都和服租赁（英文）</Link>比较了各店和归还时间，<Link href="/guides/attractions/kimono-rental-japan" hrefLang="en">日本和服租赁（英文）</Link>则在茶道安排在其他城市时，比较京都与东京、镰仓、大阪和金泽。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              祇园和服租赁 →
            </KlookLink>
            <KlookLink href={kiyomizuKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              清水寺和服租赁 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>儿童</span>
          <h2 className={styles.sectionTitle}>小孩可以参加京都茶道体验吗？</h2>
          <p className={styles.bodyText}>
            可以，只要达到各茶室的最低年龄。Camellia 团体茶道体验从 6 岁起（¥2,500，旺季 ¥3,000），私人专场限 4 岁及以上儿童参加；Maikoya 的和服场次限 7 岁以上。Camellia 的 Flower Teahouse 无法接待 3 岁及以下儿童，并请带婴幼儿的家庭先联系。带年幼孩子时，私人专场比较方便，不会打扰其他人的茶道。45 分钟的形式较短；90 分钟的和服场次对年幼孩子来说偏长。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>京都茶室什么时候会约满？可以取消吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            茶室空间小，3、4、10、11 月及年末年始是预约旺季，Camellia 在这些时段实行旺季价格。其他月份提前几天预约，这些时段请更早。这些茶室的茶道体验均需提前预约，退款申请也需在体验日前数天提出。
          </p>
          <SimpleTable
            head={["地点", "预约方式", "取消", "容易约满的原因"]}
            rows={bookRows.map((r) => [r.place, r.how, r.cancel, r.fills])}
          />
          <p className={styles.bodyText} style={note}>
            Camellia 的规定来自{ext(CAMELLIA_CANCEL_URL, "tea-kyoto.com/cancellation-policy")}；Maikoya 的规定来自上方链接的预约页面；对凤庵的休馆日来自其官方页面，均于 {CHECKED} 确认。如果希望临时也能改期，付款前请先阅读 Klook 商品页面上的取消规定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              祇园和服茶道 →
            </KlookLink>
            <KlookLink href={tastingTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              京都品茶与点茶体验 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>当天其余行程</span>
          <h2 className={styles.sectionTitle}>京都茶道体验适合搭配哪些行程？</h2>
          <p className={styles.bodyText}>
            二年坂或祇园的场次可以排在上午的清水寺和傍晚的祇园之间，也就是<Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">京都 2 天行程（英文）</Link>的第 1 天路线。晚上还可以在附近参加<Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en">祇园夜间徒步导览（英文）</Link>或<Link href="/guides/attractions/kyoto-maiko-dinner" hrefLang="en">舞妓晚宴（英文）</Link>。Garden Teahouse 距龙安寺 1 分钟，适合排在去金阁寺的那天。想由导游带着走一天，<K href={kyotoDayTour}>京都一日游</K>从京都站出发，前往伏见稻荷、岚山和清水寺。
          </p>
        </section>

        <BookingEsimCard lead="茶室预约确认邮件、二年坂的小巷和前往宇治的电车，出发前先准备好手机上网。" />

        <KlookTourPicks
          heading="Klook 上的京都与宇治茶道体验"
          intro="祇园的和服或椅坐式茶道体验、品茶与点茶体验、宇治的对凤庵，以及含茶道的大阪出发一日游。Klook 价格按日期变化，请打开商品页面查看你所选日期的价格。"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/tea-ceremony-japan", title: "东京茶道体验 2026：10 个地点价格与时间比较" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "日本抹茶体验：宇治、京都与东京（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租赁 2026：8 家店、价格与京都站（英文）" },
            { href: "/guides/attractions/gion-night-walking-tour", title: "祇园夜间徒步导览（英文）" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "京都舞妓晚宴（英文）" },
            { href: "/guides/attractions/kyoto-2-day-itinerary", title: "京都 2 天行程（英文）" },
            { href: "/guides/attractions/kyoto-cooking-class", title: "京都烹饪课程（英文）" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在祇园体验茶道，再逛京都其他景点</h2>
            <p className={styles.ctaBannerDesc}>
              先预约你所选日期的茶室，茶室不提供和服时再预约和服。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看祇园和服茶道 →
              </KlookLink>
              <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                祇园和服租赁 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
