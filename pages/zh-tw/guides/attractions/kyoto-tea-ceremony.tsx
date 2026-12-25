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
// 京都茶道體驗 (Taiwan / Hong Kong); 推薦, 預約 and 和服茶道 are in the body.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/kyoto-tea-ceremony";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "京都茶道體驗" }];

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

const TITLE = "京都茶道體驗 2026：價格 ¥3,300–¥7,000 與推薦地點";
const DESC =
  "京都茶道體驗價格：45–90 分鐘併桌每人 ¥3,300–¥7,000（金閣寺、二年坂、祇園），包場 ¥7,700 起，和服加 ¥3,000–¥6,000。推薦地點、預約方式與和服茶道比較。";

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
    name: <>京都市區團體茶道體驗總覽</>,
    area: "金閣寺、東山、祇園、下京區",
    length: "45–90 分鐘",
    price: "成人每人 ¥3,300–¥7,000（Koto ¥3,300、Camellia ¥4,000–¥5,000、Ju-An ¥4,800、Maikoya 含和服約 ¥7,000）",
    kimono: "Maikoya 已含；Koto 加 ¥3,000，Camellia 加 ¥6,000",
    english: "四家皆提供英語體驗",
  },
  {
    name: <>{ext(KOTO_URL, "Tea Ceremony Koto")}：團體體驗場次</>,
    area: "西北部：金閣寺道公車站步行 1 分鐘",
    length: "45 分鐘",
    price: "成人 ¥3,300，未滿 13 歲 ¥2,500；包場每人 ¥7,700",
    kimono: "可加購，加價 ¥3,000",
    english: "可以",
  },
  {
    name: <>{ext(JUAN_URL, "Ju-An（Jotoku-ji 寺內）")}：團體體驗場次</>,
    area: "下京區，位於 Jotoku-ji 寺院內",
    length: "約 60 分鐘（工作坊）",
    price: "成人 ¥4,800，兒童 ¥3,200；包場每組 ¥55,000（最多成人 4 名與兒童 2 名）",
    kimono: "未說明",
    english: "可以，有英文網站",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}：團體體驗場次</>,
    area: "東山：二年坂，位於清水寺與祇園之間",
    length: "45 分鐘，10:00–17:00 每逢整點開始",
    price: "成人 ¥4,000（3、4、10、11 月及年末年始 ¥5,000）；6–12 歲 ¥2,500／¥3,000",
    kimono: "可加購，加價 ¥6,000，全天",
    english: "可以，以英文進行",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}：包場</>,
    area: "東山：二年坂",
    length: "45 分鐘",
    price: "每人 ¥8,000（旺季 ¥10,000）；僅 1 人參加 ¥15,000／¥17,000",
    kimono: "可加購，加價 ¥6,000，全天",
    english: "可以",
  },
  {
    name: ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse"),
    area: "西北部：距龍安寺 1 分鐘，靠近金閣寺",
    length: "50 分鐘，僅限包場",
    price: "2 人以上每人 ¥15,000（旺季 ¥18,000）；1 人 ¥25,000／¥30,000",
    kimono: "不提供",
    english: "可以",
  },
  {
    name: ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu"),
    area: "祇園與清水，位於登錄有形文化財建築內",
    length: "包含換穿和服的時間，約 90 分鐘",
    price: "含和服約 ¥7,000（網站所列價格）；實際價格依預約日期而異",
    kimono: "已含，可穿到 18:00",
    english: "可以，英文團體體驗場次；7 歲以上",
  },
  {
    name: ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki"),
    area: "京都市中心，錦市場旁",
    length: "包含換穿和服的時間，約 90 分鐘",
    price: "依日期而異，顯示於預約日曆",
    kimono: "已含，可穿到 18:00",
    english: "可以，英文團體體驗場次；7 歲以上",
  },
  {
    name: ext(TAIHOAN_URL, "對鳳庵（Taihoan，宇治市茶室）"),
    area: "宇治，平等院附近的宇治川畔",
    length: "薄茶 20–30 分鐘；親手點抹茶約 40 分鐘",
    price: "薄茶 ¥1,500；點抹茶體驗 ¥3,600（需 3 天前預約）",
    kimono: "不提供",
    english: "有英文預約頁面；未說明以何種語言進行",
  },
  {
    name: ext(FUKUJUEN_URL, "福壽園宇治工房（Fukujuen Uji Kobo）：石臼磨茶體驗"),
    area: "宇治",
    length: "40 分鐘",
    price: "¥2,200，用石臼將茶葉磨成抹茶後品飲（屬於抹茶製作體驗，並非茶道體驗）",
    kimono: "不提供",
    english: "有英文頁面；未說明以何種語言進行",
  },
];

type BookRow = { place: string; how: string; cancel: string; fills: string };

const bookRows: BookRow[] = [
  {
    place: "Camellia（Flower 與 Garden）",
    how: "tea-kyoto.com 的線上日曆；和服與茶道一起預約",
    cancel: "3 天前取消全額退款，之後不退款；只取消和服須在 72 小時前",
    fills: "團體體驗場次最多 8 人；3、4、10、11 月及年末年始為採用旺季價格的期間",
  },
  {
    place: "Maikoya Gion Kiyomizu／Nishiki",
    how: "mai-ko.com 的預約日曆，依日期計價",
    cancel: "依 Maikoya 取消與改期規定頁面",
    fills: "不論幾點開始，和服都在 18:00 歸還，所以預約上午場次即可穿著和服遊覽更長的時間",
  },
  {
    place: "宇治 對鳳庵",
    how: "宇治市觀光協會網站上的預約表單",
    cancel: "英文頁面未說明",
    fills: "12 月 21 日至 1 月 9 日休館；點抹茶體驗需 3 天前預約",
  },
  {
    place: "Klook 商品（祇園與京都）",
    how: "在商品頁面選擇日期與時段",
    cancel: "依各商品規定，付款前請先閱讀",
    fills: "小團體（祇園和服場次最多 10 人）",
  },
];

const faqItems = [
  {
    q: "在京都哪裡可以體驗茶道？",
    a: `東山有位於清水寺與祇園之間二年坂的 Camellia Flower Teahouse；祇園與錦市場旁有含和服的 Maikoya；龍安寺與金閣寺附近有僅限包場的 Camellia Garden Teahouse；從京都站搭 JR 16 分鐘的宇治則有市營茶室對鳳庵。${CHECKED} 依各業者官網確認。`,
  },
  {
    q: "京都茶道體驗多少錢？",
    a: `京都市區的團體茶道體驗成人每人 ¥3,300 至 ¥7,000：金閣寺附近的 Tea Ceremony Koto ¥3,300，二年坂的 Camellia ¥4,000（3、4、10、11 月及年末年始 ¥5,000），Jotoku-ji 寺內的 Ju-An ¥4,800，祇園的 Maikoya 含和服約 ¥7,000。包場每人 ¥7,700 起；宇治對鳳庵的一碗薄茶 ¥1,500。${CHECKED} 確認。`,
  },
  {
    q: "抹茶體驗選京都還是宇治？",
    a: "想在寺院之間的町家茶室體驗茶道，選京都；想深入了解茶，則推薦宇治。宇治從京都站搭 JR 奈良線快速約 16 分鐘，體驗更便宜、時間也更短：對鳳庵 ¥1,500，在福壽園用石臼磨抹茶 ¥2,200。不過都不含和服，對鳳庵 12 月 21 日至 1 月 9 日休館。",
  },
  {
    q: "京都茶道體驗一定要穿和服嗎？哪裡可以體驗和服茶道？",
    a: `不必。乾淨的襪子和方便坐下的衣服就可以。想體驗和服茶道的話，Maikoya 含和服，可以穿到 18:00；Camellia Flower Teahouse 加 ¥6,000 可租一整天和服，在茶道前 1 小時換穿和服。Camellia Garden Teahouse 和宇治的茶室不提供和服穿戴服務。${CHECKED} 確認。`,
  },
  {
    q: "小孩可以參加京都茶道體驗嗎？",
    a: "可以，但須達到各茶室的最低年齡：Camellia 團體體驗場次從 6 歲起（¥2,500，旺季 ¥3,000），包場從 4 歲起，Maikoya 從 7 歲起。若孩子未達上述年齡，請先向業者確認；Camellia 表示 Flower Teahouse 無法接待 3 歲以下兒童。",
  },
  {
    q: "京都茶道體驗需要多久？",
    a: "Camellia 只有茶道的話 45–50 分鐘；Maikoya 要先穿和服，茶道在預約時間約 30 分鐘後開始，所以約 90 分鐘；宇治的對鳳庵 20–40 分鐘。",
  },
  {
    q: "京都茶道體驗要提前多久預約？",
    a: "非旺季提前幾天即可；3、4、10、11 月及年末年始是 Camellia 採用旺季價格的期間，請更早預約。團體體驗場次人數不多，Camellia 8 人、祇園和服商品 10 人，Camellia 須提前 3 天取消，才可獲全額退款。對鳳庵的點抹茶體驗需 3 天前預約。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "祇園和服租借含髮型設計：愛和服 祇園四條店（Aiwafuku）",
    kind: "和服",
    ctaLabel: "查看祇園和服租借 →",
    why: "適合沒有提供和服的茶室：含髮型設計的全天租借，茶道結束後可以穿著和服逛祇園。",
  },
  {
    label: "祇園與東山的飯店",
    kind: "飯店",
    ctaLabel: "查看祇園飯店 →",
    why: "可步行前往祇園的茶室，隔天早上也能走到清水寺。",
  },
  {
    label: "京都一日遊：伏見稻荷、嵐山、清水寺",
    kind: "一日遊",
    ctaLabel: "查看京都一日遊 →",
    why: "安排當天其餘時間：從京都站出發，由導遊帶您前往伏見稻荷、嵐山與清水寺。",
  },
];

const sameDayCards = kyotoTeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_ZH[i]));

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都：祇園 Orizuruya 和服茶道體驗",
    ctaLabel: "查看祇園和服茶道 →",
    why: "和服、髮型與茶道在祇園一次預約，每團最多 10 人，是同一個下午同時體驗和服與茶道最簡單的方式。",
  },
  {
    label: "京都：抹茶與和菓子的傳統茶道體驗",
    ctaLabel: "查看祇園坐椅子茶道 →",
    why: "在祇園坐在椅子上進行 1 小時，適合無法在榻榻米上跪坐整場茶道的人。",
  },
  {
    label: "祇園和服租借含髮型設計：愛和服 祇園四條店（Aiwafuku）",
    ctaLabel: "查看祇園和服租借 →",
    why: "如果茶室不提供和服：距花見小路 2 分鐘的全天租借，穿著和服參加茶道體驗，結束後再逛祇園。",
  },
  {
    label: "宇治半日徒步導覽與對鳳庵茶道",
    ctaLabel: "查看宇治散步與對鳳庵 →",
    why: "宇治市營茶室對鳳庵包含在導覽半日行程中，適合想去茶鄉宇治、而不是市區茶室的人。",
  },
  {
    label: "京都一日遊：伏見稻荷、嵐山、清水寺",
    ctaLabel: "查看京都一日遊 →",
    why: "安排當天其餘時間：從京都站出發，由導遊帶您前往伏見稻荷、嵐山與清水寺。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "茶室預約確認信、從公車站穿過二年坂巷弄的路線，以及前往宇治的地圖，都要用手機查看。",
  },
];

const tripPrep = kyotoTeaTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i]));

const tourPicks = [
  withKlookLocale(kyotoGionKimonoTeaCeremony, LOCALE, {
    title: "京都：祇園 Orizuruya 和服茶道體驗",
    desc: "最多 10 人的小團體，1.5–2 小時，茶道前先穿和服並整理髮型",
  }),
  withKlookLocale(kyotoGionChairTeaCeremony, LOCALE, {
    title: "京都：抹茶與和菓子的傳統茶道體驗",
    desc: "在祇園可坐在椅子上進行的 1 小時茶道體驗，包含示範、親手點一碗抹茶與京都和菓子",
  }),
  withKlookLocale(kyotoTeaCeremonyTastingMaking, LOCALE, {
    title: "京都：茶道、品茶與點茶體驗",
    desc: "在一般的親手點茶之外加上品茶，可以比較不同等級的抹茶",
  }),
  withKlookLocale(ujiTaihoanWalkingTour, LOCALE, {
    title: "宇治半日徒步導覽與對鳳庵茶道",
    desc: "宇治橋、中之島公園，以及在宇治市營茶室對鳳庵體驗茶道，半日併團散步行程",
  }),
  withKlookLocale(ujiTeaCeremonyKyotoDayTourFromOsaka, LOCALE, {
    title: "大阪出發：宇治茶道與京都景點一日遊",
    desc: "從大阪出發，宇治茶道搭配嵐山竹林、圓山公園、八坂神社與錦市場",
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

export default function KyotoTeaCeremonyZhTwPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新於 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            京都茶道體驗 2026：<br />價格 ¥3,300–¥7,000 與推薦地點
          </h1>
          <p className={styles.heroSubtitle}>
            公開價格的京都茶室，依東山、祇園、西北部寺院一帶與宇治分區整理，並列出時間、是否含和服，以及是否以英文進行。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${monthLabel(updated.iso, LOCALE)}`, "價格來自各業者官網", "比較 9 間茶室"].map((t) => (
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
                <p className={styles.verdictStatLabel}>團體體驗場次</p>
                <p className={styles.verdictStatValue}>¥3,300–¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>時間</p>
                <p className={styles.verdictStatValue}>45 分鐘；含和服 90 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>第一次體驗</p>
                <p className={styles.verdictStatValue}>東山或祇園</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>京都茶道體驗成人每人 ¥3,300 至 ¥7,000</strong>，團體體驗場次 45 至 90 分鐘：金閣寺附近的 Tea Ceremony Koto ¥3,300，二年坂的 Camellia Flower Teahouse <strong>¥4,000</strong>（3、4、10、11 月及年末年始 ¥5,000），Jotoku-ji 寺內的 Ju-An ¥4,800，祇園的 Maikoya 含和服約 ¥7,000。包場每人 ¥7,700 起。如果上午要去清水寺、傍晚要逛祇園，推薦<strong>東山或祇園</strong>；想要最便宜的團體體驗場次或包場茶室，選<strong>金閣寺</strong>附近；想用 ¥1,500 喝一碗薄茶，就去距京都站 16 分鐘的<strong>宇治</strong>。價格來自各業者官網，{CHECKED} 確認。
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              如果在東京體驗，淺草、銀座、新宿或原宿 45 至 90 分鐘 ¥3,500 至 ¥5,720，比較請看<Link href="/zh-tw/guides/attractions/tea-ceremony-japan">東京茶道體驗</Link>；本頁只介紹京都。宇治的茶園與石臼體驗請看<Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en">日本抹茶體驗（英文）</Link>。從京都回東京的票價與車程請看<Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen">京都到東京新幹線</Link>。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看祇園和服茶道 →
              </KlookLink>
              <KlookLink href={gionChairTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看祇園坐椅子茶道 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="搭配行程：和服租借、祇園住宿與京都其他景點" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格表</span>
          <h2 className={styles.sectionTitle}>在京都哪裡可以體驗茶道？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            主要分成四區，而且地區比價格更影響選擇：東山（清水寺下方的二年坂）、祇園與京都市中心、龍安寺與金閣寺所在的西北部，以及宇治。下表列出業者在自家官網公開時間與價格的茶室；Maikoya 的價格依預約日期而異，因此表中不列固定價格。
          </p>
          <SimpleTable
            head={["茶室", "地區", "時間", "每人價格（含稅）", "和服", "英文"]}
            rows={rooms.map((r) => [r.name, r.area, r.length, r.price, r.kimono, r.english])}
          />
          <p className={styles.bodyText} style={note}>
            確認日期：{CHECKED}。{ext(KOTO_URL, "Tea Ceremony Koto")}、{ext(JUAN_URL, "Ju-An")}、{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}、{ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse")}、{ext(CAMELLIA_KIMONO_URL, "Camellia 和服方案")}（tea-kyoto.com）；{ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu")}與{ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki")}（mai-ko.com）；{ext(TAIHOAN_URL, "對鳳庵")}（宇治市觀光協會）；{ext(FUKUJUEN_URL, "福壽園宇治工房")}。Camellia 的旺季價格適用於 3、4、10、11 月及年末年始。價格可能變動，實際價格請以業者官網顯示的所選日期價格為準。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>京都茶道體驗多少錢？</h2>
          <p className={styles.bodyText}>
            京都市區的團體茶道體驗成人每人 ¥3,300 至 ¥7,000，包場 ¥7,700 起。最便宜的團體體驗場次是金閣寺附近的 Tea Ceremony Koto，45 分鐘 ¥3,300（和服加 ¥3,000）；Jotoku-ji 寺內的 Ju-An 約 1 小時 ¥4,800。市區以外，宇治對鳳庵的一碗薄茶配和菓子 ¥1,500，親手點抹茶 ¥3,600。介於兩者之間的是 Camellia Flower Teahouse 的團體茶道體驗，淡季 ¥4,000，3、4、10、11 月及年末年始 ¥5,000，6 至 12 歲兒童 ¥2,500 或 ¥3,000；內容包括示範、和菓子與一碗親手點的抹茶。包場：Flower Teahouse 每人 ¥8,000 至 ¥10,000，龍安寺附近的 Garden Teahouse ¥15,000 至 ¥18,000。和服在 Camellia 加 ¥6,000；Maikoya 則已含在所選日期的價格中。
          </p>
          <p className={styles.bodyText}>
            Klook 上的祇園場次也依日期計價。<K href={gionKimonoTea}>祇園 Orizuruya 和服茶道</K>1.5 至 2 小時，最多 10 人；<K href={gionChairTea}>祇園 1 小時、可坐在椅子上進行的茶道體驗</K>適合無法跪坐的人；<K href={kinkakujiTea}>金閣寺附近的場次</K>45 分鐘至 1 小時，由裏千家講師帶領。
          </p>
        </section>

        <KlookTripPrep
          label="建議一併預約"
          heading="京都茶道體驗要搭配預約什麼？"
          intro="可一併預約茶道體驗、和服租借（適用於茶室不提供和服時）以及當天的其他行程。Klook 價格依日期而異，請打開商品頁面查看所選日期的價格。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>京都或宇治</span>
          <h2 className={styles.sectionTitle}>京都與宇治：抹茶體驗選哪裡？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            想在寺院之間的町家體驗茶道，選京都；想深入了解茶，則推薦宇治。宇治從京都站搭 JR 奈良線快速約 16 分鐘，當地的店家就是種茶與調配茶葉的業者。往宇治的 JR 奈良線在{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass">JR關西地區鐵路周遊券</Link>
            的範圍內，同一天繼續搭 JR 到奈良的話，也可使用同一張周遊券搭乘。
          </p>
          <SimpleTable
            head={["", "京都市區（東山、祇園、西北部）", "宇治"]}
            rows={[
              ["交通", "在寺院之間搭公車或步行", "JR 奈良線快速，從京都站約 16 分鐘"],
              ["體驗內容", "觀看茶道示範，再親手點一碗抹茶", "在對鳳庵喝一碗茶、親手點茶，或用石臼磨茶"],
              ["價格", "Camellia 團體體驗 ¥4,000–¥5,000；Maikoya 依日期", "¥1,500（對鳳庵薄茶）、¥2,200（福壽園石臼）、¥3,600（對鳳庵點抹茶）"],
              ["和服", "Maikoya 已含；Camellia Flower 加 ¥6,000", "不提供"],
              ["順遊", "清水寺、祇園、金閣寺", "平等院與宇治川"],
              ["休館", "每天開放（請查看日曆）", "對鳳庵：12 月 21 日至 1 月 9 日"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            宇治價格來自{ext(TAIHOAN_URL, "kyoto-uji-kankou.or.jp")}與{ext(FUKUJUEN_URL, "experience.fukujuen.com")}，{CHECKED} 確認。想跟導遊去宇治，可選<K href={ujiWalk}>含對鳳庵茶道的宇治徒步導覽</K>或<K href={ujiFromOsaka}>含宇治茶道的大阪出發一日遊</K>；宇治一日遊的行程安排，請參考<Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">京都 3 天行程（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>和服</span>
          <h2 className={styles.sectionTitle}>一定要穿和服嗎？</h2>
          <p className={styles.bodyText}>
            不必。在榻榻米上要脫鞋，所以穿襪子和方便坐下的衣服即可，這些茶室對服裝並無其他要求。若想穿著和服體驗茶道，可依茶室是否提供和服來選擇。Maikoya 含和服，可以穿到 18:00，所以預約上午場次，下午就能穿著和服逛祇園與清水寺。Camellia Flower Teahouse 加 ¥6,000 可租一整天和服，在茶道前 1 小時於隔壁的工作室換穿和服；孕婦無法穿著和服，改提供羽織套組。Garden Teahouse 與宇治的茶室不提供和服穿戴服務，請先租借；<Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en">京都和服租借（英文）</Link>比較了各店與歸還時間，<Link href="/guides/attractions/kimono-rental-japan" hrefLang="en">日本和服租借（英文）</Link>則在茶道排在其他城市時，比較京都與東京、鎌倉、大阪和金澤。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              祇園和服租借 →
            </KlookLink>
            <KlookLink href={kiyomizuKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              清水寺和服租借 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>兒童</span>
          <h2 className={styles.sectionTitle}>小孩可以參加京都茶道體驗嗎？</h2>
          <p className={styles.bodyText}>
            可以，只要達到各茶室的最低年齡。Camellia 團體體驗場次從 6 歲起（¥2,500，旺季 ¥3,000），包場從 4 歲起；Maikoya 的和服茶道體驗限 7 歲以上參加。Camellia 的 Flower Teahouse 無法接待 3 歲以下兒童，並請帶嬰幼兒的家庭先聯絡。帶年幼孩子時，包場比較方便，不會打擾到其他人的茶道。45 分鐘的體驗時間較短；90 分鐘的和服場次對年幼孩子來說偏長。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>京都茶室什麼時候會額滿？可以取消嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            茶室空間小，茶道體驗的旺季為 Camellia 收取旺季價格的 3、4、10、11 月及年末年始。其他月份提前幾天預約，這些月份請更早。這些茶室的茶道體驗皆須事先預約，可申請退款的取消期限也在體驗日前幾天。
          </p>
          <SimpleTable
            head={["地點", "預約方式", "取消", "預約注意事項"]}
            rows={bookRows.map((r) => [r.place, r.how, r.cancel, r.fills])}
          />
          <p className={styles.bodyText} style={note}>
            Camellia 的規定來自{ext(CAMELLIA_CANCEL_URL, "tea-kyoto.com/cancellation-policy")}；Maikoya 的規定來自上方連結的預約頁面；對鳳庵的休館日來自其官方頁面，皆於 {CHECKED} 確認。如果希望臨時也能改期，付款前請先閱讀 Klook 商品頁面上的取消規定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              祇園和服茶道 →
            </KlookLink>
            <KlookLink href={tastingTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              京都品茶與點茶體驗 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>當天其餘行程</span>
          <h2 className={styles.sectionTitle}>京都茶道體驗適合搭配哪些行程？</h2>
          <p className={styles.bodyText}>
            二年坂或祇園的場次可以排在上午的清水寺與傍晚的祇園之間，也就是<Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">京都 2 天行程（英文）</Link>的第 1 天路線。晚上也可在同一區域參加<Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en">祇園夜間散步導覽（英文）</Link>或<Link href="/guides/attractions/kyoto-maiko-dinner" hrefLang="en">舞妓晚宴（英文）</Link>。Garden Teahouse 距龍安寺 1 分鐘，適合排在去金閣寺的那天。想由導遊帶著走一天，<K href={kyotoDayTour}>京都一日遊</K>從京都站出發，前往伏見稻荷、嵐山與清水寺。
          </p>
        </section>

        <BookingEsimCard lead="茶室預約確認信、二年坂的巷弄與前往宇治的電車，出發前先準備好行動數據。" />

        <KlookTourPicks
          heading="Klook 上的京都與宇治茶道體驗"
          intro="祇園的和服茶道或可坐在椅子上進行的茶道體驗、品茶與點茶體驗、宇治的對鳳庵，以及含茶道的大阪出發一日遊。Klook 價格依日期而異，請打開商品頁面查看所選日期的價格。"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/tea-ceremony-japan", title: "東京茶道體驗 2026：10 個地點價格與時間比較" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "日本抹茶體驗：宇治、京都與東京（英文）" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "京都和服租借 2026：8 間店、價格與京都站（英文）" },
            { href: "/guides/attractions/gion-night-walking-tour", title: "祇園夜間散步導覽（英文）" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "京都舞妓晚宴（英文）" },
            { href: "/guides/attractions/kyoto-2-day-itinerary", title: "京都 2 天行程（英文）" },
            { href: "/guides/attractions/kyoto-cooking-class", title: "京都料理教室（英文）" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在祇園體驗茶道，再逛京都其他景點</h2>
            <p className={styles.ctaBannerDesc}>
              先預約所選日期的茶室，茶室不提供和服時再預約和服。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看祇園和服茶道 →
              </KlookLink>
              <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                祇園和服租借 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
