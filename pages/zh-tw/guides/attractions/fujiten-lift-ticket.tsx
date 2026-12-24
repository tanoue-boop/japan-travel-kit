import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  fujitenSnowFunOishiParkTour,
  kawaguchikoHotel,
  kawaguchikoPrivateDayTour,
  yetiSkiDayTrip,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { fujitenLiftTicket, mtFujiPanoramicRopewayTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/fujiten-lift-ticket) as of 2026-12-23 (task
// jtk-20261224-TR02): same answer, stats, verdict, four sections (price, entrance fee, opening, shuttle bus)
// with their tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Every
// figure is the English page's, read from fujiten.net (and the Fujikyu shuttle page it links) on 16 Dec 2026
// (shuttle 5 Dec 2026); nothing is added. Title terms: 富士天滑雪場, 纜車票, 河口湖 (gltjp zh-hant, watabi,
// fun-japan tw). Product names follow /zh-tw/guides/attractions/tokyo-snow-day-trip.
// Klook keeps aid=119070 (no spare ad id on 23 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/fujiten-lift-ticket";
const CHECKED = dateLabel("2026-12-16", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-05", LOCALE);
const OFFICIAL = "https://www.fujiten.net/charges/";
const TOP_URL = "https://www.fujiten.net/";
const KIDS_URL = "https://www.fujiten.net/slopeguide/childrenisland/";
const VIEW_LIFT_URL = "https://www.fujiten.net/slopeguide/observation/";
const HOURS = "https://www.fujiten.net/access/";
const BUS_URL = "https://www.fujikanko-travel.jp/fujiten_bus/";
const TOUR_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const LIFT_URL = klookFor(fujitenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const mutedLink = { color: "var(--text-muted)" } as const;

const fujitenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "行程",
    label: "富士天＆大石公園玩雪一日遊（欣賞富士山景）",
    why: "從東京搭乘巴士出發，在富士天玩雪，並在大石公園欣賞富士山景，一次預訂即可，不需開車，也不必配合接駁車時刻。",
    ctaLabel: "查看富士天玩雪一日遊 →",
    url: TOUR_URL,
  },
  {
    kind: "行程",
    label: "東京出發河口湖客製化包車一日遊",
    why: "由司機兼導遊帶您遊覽山下的湖區，可依自己的時間把富士天排進行程。",
    ctaLabel: "查看河口湖包車一日遊 →",
    url: klookFor(kawaguchikoPrivateDayTour.url, LOCALE),
  },
  {
    kind: "飯店",
    label: "河口湖飯店（Kawaguchiko Hotel）",
    why: "住在河口湖畔，早上就能最早抵達雪場；河口湖站的接駁車 9:50 發車。",
    ctaLabel: "查看河口湖飯店 →",
    url: klookFor(kawaguchikoHotel.url, LOCALE),
  },
];

export default function ZhTwFujitenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富士天滑雪場纜車票"
      title="富士天滑雪場纜車票 2026-27：價格、入場費與開放日期"
      description="河口湖附近的富士天滑雪場（Fujiten Snow Resort）纜車票價格：成人一日票平日 ¥5,800、週末 ¥6,800；兒童雪地樂園入場費 ¥1,400；預計 12 月下旬開放。"
      h1={<>富士天滑雪場纜車票 2026-27：<br />價格、入場費、開放日期與河口湖接駁車</>}
      subtitle="2026-27 雪季在河口湖附近的富士山滑雪場玩一天要花多少錢？本文按平日、週末與夜間整理。"
      badges={[`${CHECKED} 確認`, "平日 ¥5,800", "12 月下旬開放"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富士天滑雪場（ふじてんスノーリゾート，Fujiten Snow Resort）2026-27 雪季{" "}
            <strong>成人一日纜車票平日 ¥5,800</strong>，週末、假日與年末年始 ¥6,800（7 個特定日 ¥7,300），另加可退還的 IC 卡押金 ¥500。滑雪場本身不收入園費；需要付<strong>入場費</strong>的有兩處：兒童雪地樂園 Chibikko Ai Land <strong>¥1,400</strong>（持一日票免費），以及富士山展望纜車來回 ¥3,300。富士天於 2026 年 12 月 16 日表示，預計<strong>於 2026 年 12 月下旬開放滑雪</strong>，雪季持續到 2027 年 4 月上旬。
          </p>
          <p className={styles.bodyText}>
            兒童（4 歲至小學生）一日票為 ¥4,000 與 ¥5,500。夜間滑雪（16:00～21:00）自 12 月 26 日起，票價 ¥3,000。河口湖站出發的接駁車來回 ¥4,400。資料來源：富士天滑雪場官網，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "在 Klook 預訂東京出發富士天玩雪一日遊 →" }}
      stats={[
        { label: "一日票（平日）", value: "¥5,800" },
        { label: "一日票（週末）", value: "¥6,800" },
        { label: "兒童雪地樂園", value: "¥1,400" },
        { label: "開放", value: "2026 年 12 月下旬" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>可以的話請選平日前往：一日票便宜 ¥1,000，停車也免費；週末停車費每輛車 ¥1,000。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "富士天滑雪場 2026-27 纜車票價格是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下為 2026-27 雪季售票處票價。兒童指 4 歲至小學生，長者指 60 歲以上；3 歲以下幼兒由家長陪同可免費搭乘。特定日為 1 月 9、10 日與 2 月 11、13、20、21、23 日。
            </p>
          ),
          table: {
            head: ["票種（成人）", "平日", "週末／年末年始", "特定日"],
            rows: [
              ["結論：成人一日票", "¥5,800", "¥6,800", "¥7,300"],
              ["一日票（9:00～16:30）", "¥5,800", "¥6,800", "¥7,300"],
              ["4 小時票", "¥4,800", "¥5,800", "¥6,300"],
              ["超級一日票（含夜間）", "—", "¥7,800", "¥8,300"],
              ["夜間票（16:00～21:00）", "—", "¥3,000", "¥3,000"],
              ["一日票（兒童）", "¥4,000", "¥5,500", "¥6,000"],
              ["一日票（60 歲以上）", "¥5,000", "¥6,300", "¥6,800"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。{" "}
                每張纜車票另加 IC 卡押金 ¥500。
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={LIFT_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  在 Klook 查看富士天纜車票 →
                </KlookLink>
              </div>
              <KlookSameDayCards heading="同一天在富士天：一日遊、包車或湖畔飯店" cards={fujitenSameDayCards} />
            </>
          ),
        },
        {
          label: "入場費",
          title: "富士天滑雪場入場費是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              富士天的票價頁面沒有列出滑雪場本身的入園費，只需支付您使用的纜車、雪地樂園或展望纜車費用。Chibikko Ai Land（兒童雪橇、玩雪區與初學者雪道）每人 ¥1,400，持一日票可在 16:30 前免費使用；不滑雪的遊客可搭乘富士山展望纜車，來回 ¥3,300。
            </p>
          ),
          table: {
            head: ["入場費", "價格", "備註"],
            rows: [
              ["結論：Chibikko Ai Land 雪地樂園", "每人 ¥1,400", "大人與兒童同價；3 歲以下免費；持一日票、超級一日票、超級午後票或季票免費"],
              ["富士山展望纜車與展望台", "來回 ¥3,300", "大人與兒童同價；3 歲以下免費；售票 8:30～15:30，上行末班 15:45；7 個特定日不運行"],
              ["雪橇租借（Chibikko Ai Land）", "¥1,000", "可自備雪橇；不可使用金屬或木製雪橇"],
              ["停車場", "每輛車 ¥1,000", "週末、假日與 12 月 26 日～1 月 3 日；平日與 15:00 後免費"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={KIDS_URL} target="_blank" rel="noopener" style={mutedLink}>{KIDS_URL}</a>、{" "}
                <a href={VIEW_LIFT_URL} target="_blank" rel="noopener" style={mutedLink}>{VIEW_LIFT_URL}</a>、{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。4 小時票與單次票不含 Chibikko Ai Land；一般纜車票不能來回搭乘展望纜車。
              </>
            ),
          },
          ctas: [{ href: TOUR_URL, label: "預訂東京出發富士天玩雪一日遊 →" }],
        },
        {
          label: "開放日期",
          title: "富士天滑雪場 2026-27 雪季什麼時候開放？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026 年 12 月下旬。{CHECKED}，富士天官網首頁表示預計於 12 月下旬開放 2026-27 雪季，尚未公布確切日期，並於 2027 年 4 月上旬結束。在此之前只有富士山展望纜車與展望台運行（12 月 5 日起，不能滑雪）。纜車運行時間為 9:00～16:30（特定日 8:30 起）。
            </p>
          ),
          table: {
            head: ["2026-27 雪季", "日期", "時間"],
            rows: [
              ["結論：開放滑雪", "2026 年 12 月下旬（預計，尚未公布日期）", "纜車 9:00～16:30"],
              ["僅展望纜車與展望台", "2026 年 12 月 5 日起", "9:00～16:30"],
              ["夜間滑雪", "2026 年 12 月 26 日～2027 年 3 月 7 日：週六、週日、假日、12 月 26～30 日與 1 月 2～3 日（12 月 31 日、1 月 1 日除外）", "16:00～21:00"],
              ["特定日（8:30 開始）", "2027 年 1 月 9、10 日；2 月 11、13、20、21、23 日", "纜車 8:30～16:30"],
              ["雪季結束", "2027 年 4 月上旬", "—"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={TOP_URL} target="_blank" rel="noopener" style={mutedLink}>{TOP_URL}</a>、{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。票價頁面仍寫「12 月中旬」，首頁的 12 月下旬公告是較新的資訊。
              </>
            ),
          },
        },
        {
          label: "接駁車",
          title: "河口湖站有巴士到富士天滑雪場嗎？",
          stay22: "kawaguchikoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              有。富士天的{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>交通資訊頁面</a>
              介紹了一班付費接駁車：4 歲以上一律來回 ¥4,400，不售單程票，運行期間為 2026 年 12 月 25 日至 2027 年 2 月 28 日。停車場平日免費，週末、假日與 12 月 26 日～1 月 3 日每輛車 ¥1,000。接駁車從河口湖站出發，前一晚住在湖畔就能搭上第一班車。本站的{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>
                河口湖富士山景觀旅館（英文）
              </Link>
              比較了 11 間旅館，兩人含晚餐與早餐 ¥28,600 起。
            </p>
          ),
          table: {
            head: ["河口湖站接駁車", "票價", "時刻"],
            rows: [
              ["結論：來回，4 歲以上", "¥4,400", "2026 年 12 月 25 日～2027 年 2 月 28 日"],
              ["河口湖站 → 富士天", "已含", "9:50、11:15"],
              ["富士天 → 河口湖站", "已含", "15:45、16:45"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={mutedLink}>{BUS_URL}</a>。業者未公布車程時間。
              </>
            ),
          },
          ctas: [{ href: LIFT_URL, label: "在 Klook 購買富士天纜車票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一天：富士山周邊更多玩法",
        intro: "富士天位於富士五湖附近，以下行程可以排進同一趟旅行。",
        tours: [
          withKlookLocale(yetiSkiDayTrip, LOCALE, {
            title: "富士山二合目 Yeti 滑雪一日遊",
            desc: "纜車票、滑雪裝備與東京出發的巴士一次預訂，含團體滑雪課程（不含單板滑雪課程）",
          }),
          withKlookLocale(mtFujiPanoramicRopewayTicket, LOCALE, {
            title: "河口湖～富士山全景纜車來回票",
            desc: "從河口湖來回天上山（喀嚦喀嚦山）展望台，可欣賞富士山景",
          }),
          withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
            title: "東京出發河口湖客製化包車一日遊",
            desc: "依您選擇的景點安排、由英語導遊帶領的河口湖北岸包車一日遊，不必配合巴士時刻表",
          }),
        ],
      }}
      links={
        <>
          <p className={styles.bodyText}>
            <strong>出發前：</strong>許多一般旅遊保險若未加保冬季運動，不理賠單板滑雪與滑雪，部分保單也不理賠在劃定雪道外滑行，前往富士山雪場前請先確認您的保單。請參考本站的{" "}
            <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
          </p>
          <p className={styles.bodyText}>
            山下的湖區請參考 <Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>東京出發河口湖一日遊</Link>與{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>東京出發富士山一日遊（英文）</Link>。其他滑雪場請見{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>東京近郊滑雪一日遊</Link>；湖區交通請見{" "}
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>。
          </p>
        </>
      }
      faq={[
        {
          q: "富士天滑雪場 2026-27 纜車票價格是多少？",
          a: `2026-27 雪季成人一日票平日 ¥5,800，週末、假日與年末年始 ¥6,800，7 個特定日 ¥7,300，另加可退還的 IC 卡押金 ¥500。${CHECKED} 確認。`,
        },
        {
          q: "富士天滑雪場要收入場費嗎？",
          a: `滑雪場本身不收入園費。Chibikko Ai Land 雪地樂園每人 ¥1,400（持一日票免費，3 歲以下免費），富士山展望纜車來回 ¥3,300。${CHECKED} 確認。`,
        },
        {
          q: "富士天滑雪場 2026-27 雪季什麼時候開放？",
          a: "富士天預計於 2026 年 12 月下旬開放滑雪，2027 年 4 月上旬結束；截至 2026 年 12 月 16 日尚未公布確切日期。展望纜車與展望台自 12 月 5 日起運行。",
        },
        {
          q: "富士天接駁車免費嗎？",
          a: `不是。河口湖站出發的接駁車 4 歲以上一律來回 ¥4,400，運行期間為 2026 年 12 月 25 日至 2027 年 2 月 28 日。${BUS_CHECKED} 確認。`,
        },
        {
          q: "有夜間滑雪嗎？",
          a: "有。2026 年 12 月 26 日至 2027 年 3 月 7 日的週末與假日，以及 12 月 26～30 日和 1 月 2～3 日，16:00～21:00 開放。夜間票 ¥3,000。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/tokyo-snow-day-trip", title: "東京近郊滑雪一日遊" },
        { href: "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日遊" },
        { href: "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets", title: "富士山全景纜車" },
        { href: "/guides/attractions/karuizawa-prince-ski-lift-ticket", title: "輕井澤王子滑雪場纜車票（英文）" },
      ]}
      banner={{
        title: "面對富士山滑雪",
        desc: "含東京出發巴士與大石公園富士山景的富士天玩雪一日遊。",
        label: "查看富士天玩雪一日遊 →",
      }}
    />
  );
}
