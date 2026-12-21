import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hokurikuArchPass,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoLineBusTicket,
  shirakawagoLightUpTakayamaDayTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, takayamaShirakawagoHighwayBusTicket } from "../../../../lib/klook-links-a35";

// Traditional Chinese (Taiwan / Hong Kong) edition of /guides/transport/shirakawa-go-bus, as of 2026-12-22
// (task jtk-20261222-TR02). Same answer, stats, verdict, five sections (two tables), CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every fare, time, date
// and source is the English page's (Nohi Bus, Hokutetsu and light-up pages read 8 Dec 2026); nothing added
// and no first-hand claims. Title terms: 白川鄉巴士 預約 and 合掌村巴士, with 金澤, 高山 and 時刻表 (task
// search terms). Names as on the zh-tw shirakawago-winter-light-up page: 白川鄉, 合掌村, 濃飛巴士, 北陸鐵道.
// "Non-reserved" runs are 免預約班次 (not JR 自由座); 點燈 only for the event, lights are 夜間點燈.
// Klook ad id: the spare list in data/klook-adids.json was empty on 22 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/shirakawa-go-bus";
const CHECKED_ISO = "2026-12-08";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/takayama/";
const HOKUTETSU_NAGOYA = "https://www.hokutetsu.co.jp/highway-bus/shirakawa/";
const DEC_TIMETABLE = "https://www.nouhibus.co.jp/261020-2/";
const LIGHTUP_NOHI = "https://www.nouhibus.co.jp/shirakawa_lightup_2027en/";
const LIGHTUP_HOKUTETSU = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/";
const JRPASS = "https://japanrailpass.net/en/about_jrp/route/";

const BUS_URL = klookFor(takayamaShirakawagoHighwayBusTicket.url, LOCALE);
const LINE_URL = klookFor(shirakawagoLineBusTicket.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const TAKAYAMA_TOUR_URL = klookFor(takayamaShirakawagoOneDayBusTour.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const LIGHTUP_TOUR_URL = klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const bookCtas = [
  { href: BUS_URL, label: "在 Klook 查看高山–白川鄉預約制巴士 →" },
  { href: LINE_URL, label: "在 Klook 查看白川鄉線免預約班次車票 →" },
  { href: KANAZAWA_TOUR_URL, label: "在 Klook 查看金澤出發白川鄉一日遊 →" },
  { href: TAKAYAMA_TOUR_URL, label: "在 Klook 查看高山出發白川鄉一日遊 →" },
  { href: TAKAYAMA_PASS_URL, label: "高山北陸地區周遊券（含巴士）→" },
  { href: ARCH_URL, label: "北陸拱型鐵路周遊券（東京–金澤列車）→" },
  { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
];

export default function ZhTwShirakawaGoBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="白川鄉巴士"
      title="白川鄉巴士 預約 2026：金澤、高山合掌村巴士時刻表與票價"
      description="白川鄉巴士 預約與合掌村巴士交通：金澤出發 ¥2,900、75～85 分鐘、每天 11 班，全部預約制；高山出發 ¥2,900、約 50 分鐘。另說明 JR Pass 與點燈巴士。"
      h1="白川鄉巴士 預約 2026：金澤、高山合掌村巴士時刻表與票價"
      subtitle="從金澤、高山前往白川鄉的高速巴士交通：2026 年 12 月 1 日起的票價、車程、每天班次、預約方式，以及 2027 年 1 月點燈活動當晚有哪些不同。"
      badges={[`${CHECKED} 確認`, "金澤或高山出發 ¥2,900", "金澤班次：全部預約制"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            從金澤搭巴士到白川鄉合掌村，<strong>單程 ¥2,900、車程 75～85 分鐘</strong>，每天 11 班，所有座位都必須事先預約。從高山出發同樣是{" "}
            <strong>¥2,900、約 50 分鐘</strong>，每天 16 個來回；部分班次需要預約，其餘為免預約班次。
          </p>
          <p className={styles.bodyText}>
            冬天降雪以及等待進入村內停車場的車潮，可能讓巴士延誤 2 小時以上。點燈活動日（2027 年 1 月 11、17、24、31 日）村裡發出的末班車在 17:30–17:55，早於點燈結束的 19:30，回程請搭點燈巴士。{CHECKED} 於{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>濃飛巴士</a>與{" "}
            <a href={HOKUTETSU} target="_blank" rel="noopener" style={linkStyle}>北陸鐵道</a>官網確認。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看高山–白川鄉巴士 →" }}
      stats={[
        { label: "金澤 ⇄ 白川鄉", value: "¥2,900、75～85 分鐘" },
        { label: "高山 ⇄ 白川鄉", value: "¥2,900、約 50 分鐘" },
        { label: "班次（金澤）", value: "每天 11 班，全部預約制" },
        { label: "村裡發出的末班車", value: "往高山 17:30、往金澤 17:55" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>從金澤出發，請在 Japan Bus Online 或北陸鐵道最早於 1 個月前預約座位；從高山出發，可預約預約制班次，或用手機車票搭免預約班次。要看點燈，請改訂點燈巴士或一日遊。
        </>
      }
      sections={[
        {
          label: "時刻表與票價",
          title: "從金澤怎麼搭巴士到白川鄉？",
          stay22: "takayama",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              在金澤站西口（4 號乘車處）搭高速巴士：單程 ¥2,900、車程 75～85 分鐘，首班 8:00、最後一班 16:00 發車。高山線由北陸鐵道與濃飛巴士每天行駛 9 班，名古屋線由北陸鐵道與名鐵另外行駛 2 班；全部為預約制。
            </p>
          ),
          table: {
            head: ["路線（單程）", "成人票價", "車程", "每天班次", "預約方式"],
            rows: [
              ["重點：金澤或高山 → 白川鄉", "¥2,900", "75～85 分鐘／約 50 分鐘", "11／16", "金澤：需預約；高山：部分班次預約制"],
              ["金澤站 → 白川鄉", "¥2,900", "75～85 分鐘", "11 班（8:00–16:00）", "預約制：Japan Bus Online、北陸鐵道網站或 076-234-0123"],
              ["白川鄉 → 金澤站", "¥2,900", "75～85 分鐘", "11 班（末班 17:55）", "預約制，1 個月前開放"],
              ["高山濃飛巴士中心 → 白川鄉", "¥2,900", "約 50 分鐘", "16 個來回", "預約制班次線上預約；免預約班次用濃飛巴士手機車票或 Klook"],
              ["白川鄉 → 高山", "¥2,900", "約 50–70 分鐘", "末班 17:30（18:35 抵達）", "同上"],
              ["高山 → 金澤（直達，2026 年 12 月 1 日新增）", "¥4,400", "2 小時（9:10 → 11:10）", "每個方向 1 班", "預約制；不停靠白川鄉"],
              ["白川鄉 → 富山／高岡", "¥2,400／¥2,200", "見時刻表", "3／5", "大多為預約制"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "濃飛巴士時刻表與票價")}、
                {ext(DEC_TIMETABLE, "濃飛巴士 2026 年 12 月 1 日時刻表調整")}、
                {ext(HOKUTETSU, "北陸鐵道白川鄉–高山線")}、
                {ext(HOKUTETSU_NAGOYA, "北陸鐵道白川鄉–名古屋線")}。濃飛巴士自 2026 年 12 月 1 日起將金澤–白川鄉票價調為 ¥2,900；北陸鐵道的票價表仍標示 ¥2,800。未滿 6 歲兒童不占座位免費（每位成人 1 名）。
              </>
            ),
          },
        },
        {
          label: "預約",
          title: "白川鄉巴士需要預約嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                從金澤出發需要：金澤與白川鄉之間的每班巴士都是對號座，乘車日 1 個月前的同一天開放預約。可在{" "}
                <a href="https://www.japanbusonline.com/" target="_blank" rel="noopener" style={linkStyle}>Japan Bus Online</a>{" "}
                （濃飛巴士連結的英文預約網站；北陸鐵道連結的是日文版「発車オーライネット」）預約，或打電話給北陸鐵道（076-234-0123，8:00–18:00）。超過付款期限仍未付款的預約會自動取消。
              </p>
              <p className={styles.bodyText}>
                從高山出發，只有時刻表上標示 R 的班次需要預約；其餘為免預約班次，依排隊順序上車，濃飛巴士提供這些班次的手機車票。Klook 上可購買預約制高速巴士座位，也可購買白川鄉線免預約班次車票。高山北陸地區周遊券可搭乘這些巴士，但預約制班次仍須另外預約座位。
              </p>
            </>
          ),
          ctas: bookCtas,
        },
        {
          label: "JR Pass",
          title: "高山–白川鄉巴士可以用 JR Pass 嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                不行。全國版 JR Pass 只能搭 JR 的一般路線巴士，不能搭高速巴士；白川鄉巴士由濃飛巴士、北陸鐵道等非 JR 公司經營，所以每趟要付 ¥2,900。北陸拱型鐵路周遊券也只能搭列車，{" "}
                <Link href="/zh-tw/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>關西&amp;北陸地區鐵路周遊券</Link>{" "}
                同樣如此：可以從大阪或京都到金澤，但不能搭巴士。包含巴士的是{" "}
                <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陸地區周遊券（英文）</Link>
                （5 天 ¥19,800），可搭高山、白川鄉、金澤、富山之間的巴士。
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                最近確認：{CHECKED_ISO}。資料來源：{ext(JRPASS, "JAPAN RAIL PASS 適用範圍")}。
              </p>
            </>
          ),
        },
        {
          label: "點燈 2027",
          title: "冬季點燈要搭巴士還是參加一日遊？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              請搭點燈巴士或參加一日遊。2027 年 1 月 11、17、24、31 日的點燈活動在 17:30–19:30 舉行，需事先取得入場券；目前沒有公布路線巴士加班車，濃飛巴士也表示活動結束後沒有回高山的路線巴士。
            </p>
          ),
          table: {
            head: ["方式（點燈活動日）", "價格", "時間", "預約"],
            rows: [
              ["重點：預約點燈巴士或一日遊", "¥13,000 起（高山）", "當晚返回", "線上預約；座位有限"],
              ["濃飛巴士高山出發點燈巴士（A／C／含展望台 B）", "¥13,000／¥14,000／¥16,000", "14:40–15:40 出發，20:20–20:45 返回", "僅限官網，每筆最多 6 人，不接受候補"],
              ["北陸鐵道金澤出發點燈巴士（含展望台入場券）", "¥18,500（兒童 ¥16,500）", "14:30 → 21:50，在村內停留 3 小時 20 分", "網站或電話，每筆最多 4 人"],
              ["路線巴士（僅白天參觀）", "¥2,900", "末班車 17:30（往高山）、17:55（往金澤）", "點燈結束前就發車；無法入場參加活動"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(LIGHTUP_NOHI, "濃飛巴士 2027 點燈巴士")}、
                {ext(LIGHTUP_HOKUTETSU, "北陸鐵道 2027 點燈巴士")}。已於 2026 年 10 月 13 日至 11 月 2 日之間開賣；取消釋出的座位會重新出現在預約頁面。
              </>
            ),
          },
          ctas: [
            { href: LIGHTUP_TOUR_URL, label: "在 Klook 查看高山出發點燈巴士一日遊 →" },
            { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
          ],
        },
        {
          label: "冬季",
          title: "白川鄉巴士冬天有行駛嗎？",
          body: (
            <p className={styles.bodyText}>
              有，整個冬天都照同一份時刻表行駛。濃飛巴士提醒，降雪、高速公路封閉以及等待進入村內停車場的車潮，可能讓抵達與發車都延誤 2 小時以上，所以接下來要轉搭火車或其他巴士時，請預留時間。12 月 29 日至 1 月 3 日依週末時刻表行駛，五箇山菅沼站只在 4 月至 11 月停靠。
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟行程：高山、白川鄉與金澤",
        intro: "參加導覽團，一次預約就能走完這條路線；點燈一日遊則在當晚帶您回來。",
        tours: [
          withKlookLocale(takayamaShirakawagoOneDayBusTour, LOCALE, {
            title: "高山出發 高山與白川鄉巴士一日遊",
            desc: "Klook 另一個高山出發的行程，不繞去五箇山，一天走完合掌村與高山老街",
          }),
          withKlookLocale(shirakawagoLightUpTakayamaDayTour, LOCALE, {
            title: "高山出發 白川鄉點燈巴士一日遊",
            desc: "冬季點燈活動日的行程，商品頁標示 5～5.5 小時，可選擇參觀合掌造民家園或荻町城跡展望台",
          }),
          withKlookLocale(jrTakayamaHokurikuAreaPass, LOCALE, {
            title: "JR 高山北陸地區周遊券（5 天）",
            desc: "從大阪或名古屋出發，5 天內前往高山、白川鄉、金澤與富山，含行經白川鄉的濃飛巴士與世界遺產巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          行程的其他部分，請看{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山與白川鄉一日遊攻略（英文）</Link>、
          <Link href="/zh-tw/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>白川鄉點燈 2027 攻略</Link>、
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金澤 2 天行程（英文）</Link>與{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陸地區周遊券（英文）</Link>。
          要把巴士排進{" "}
          <Link href="/guides/attractions/takayama-3-day-itinerary" hrefLang="en" style={linkStyle}>高山 3 天行程（英文）</Link>，第 2 天去白川鄉、第 3 天前往金澤或名古屋，請看這份附時間的行程。冬天從東京前往大阪、途經金澤的話，{" "}
          <Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en" style={linkStyle}>金澤與白川鄉冬季 5 天行程（英文）</Link>把巴士排在第 3 天。
          另一天想看北阿爾卑斯山，可搭{" "}
          <Link href="/guides/attractions/shinhotaka-ropeway-tickets" hrefLang="en" style={linkStyle}>新穗高纜車（英文）</Link>，成人來回 ¥3,800，每 30 分鐘一班。
        </p>
      }
      faq={[
        {
          q: "從金澤怎麼搭巴士到白川鄉？",
          a: `在金澤站西口搭高速巴士：單程 ¥2,900（濃飛巴士 2026 年 12 月 1 日起的票價），車程 75～85 分鐘，8:00–16:00 之間每天 11 班。所有座位都需預約。${CHECKED} 確認。`,
        },
        {
          q: "白川鄉巴士需要預約嗎？",
          a: "從金澤出發需要：所有班次都是預約制，可在 1 個月前起透過 Japan Bus Online 或打電話給北陸鐵道預約。從高山出發，只有標示 R 的班次需要預約，其餘為免預約班次。",
        },
        {
          q: "高山到白川鄉的巴士多少錢？",
          a: "2026 年 12 月 1 日起單程 ¥2,900，約 50 分鐘，每天 16 個來回。高山到金澤為 ¥4,400。",
        },
        {
          q: "高山–白川鄉巴士可以用 JR Pass 嗎？",
          a: "不行。JR Pass 只能搭 JR 的一般路線巴士，白川鄉巴士由濃飛巴士、北陸鐵道等非 JR 公司經營。高山北陸地區周遊券則包含這些巴士。",
        },
        {
          q: "可以搭一般路線巴士去看白川鄉點燈嗎？",
          a: "晚上的活動不行。村裡的末班車 17:30（往高山）與 17:55（往金澤）發車，早於點燈結束的 19:30，而且入場需事先取得入場券。請預約高山或金澤出發的點燈巴士，或參加點燈一日遊。",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山與白川鄉一日遊（英文）" },
        { href: "/zh-tw/guides/attractions/shirakawago-winter-light-up", title: "白川鄉點燈 2027：日期、預約與點燈巴士" },
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金澤 2 天行程（英文）" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "高山北陸地區周遊券（英文）" },
      ]}
      banner={{
        title: "高山到白川鄉",
        desc: "高速巴士對號座，單程。",
        label: "查看白川鄉巴士車票 →",
      }}
    />
  );
}
