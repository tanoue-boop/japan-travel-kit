import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-happo-one-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-TR02): same answer, stats, two sections, one table, ski cards under the main CTA,
// same-day cards, links, five FAQ, related cards and banner, in the same order. Every figure is the
// English page's, read from happo-one.jp/en/ticket/ and happo-one.jp/ticket/ (checked 3 Dec 2026);
// nothing is added. Title term: 白馬八方尾根滑雪場 — as Traditional Chinese results write it
// (snowmonkeyresorts.com/zh-hant "白馬八方尾根滑雪場"), 纜車票 as on the tsugaike-kogen-lift-ticket edition.
// 11 Dec 2026 (task jtk-20261211-C02): follows the English page's CTR edit — ¥9,800 in the title, night-skiing
// section with the lift-hours table, snow status (happo-one.jp/news/40106/), FAQ on current status and night skiing.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket";
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/40106/";
const TICKET_URL = klookFor(hakubaHapponeBusLiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwHakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="hakuba" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="八方尾根纜車票"
      title="白馬八方尾根纜車票 2026-27：一日 ¥9,800・早鳥票"
      description="白馬八方尾根纜車票 2026-27：旺季成人一日 ¥9,800，12 月 18 日前與春季 ¥6,400。早鳥票 11 月 30 日停售，沒有夜間滑雪。"
      h1="白馬八方尾根纜車票 2026-27：一日 ¥9,800・早鳥票"
      subtitle="2026-27 雪季在八方尾根滑一天、各時期要多少錢，兒童與 65 歲以上票價、夜間滑雪，以及什麼情況下白馬山谷共通票比較划算。"
      badges={[`${CHECKED} 確認`, "旺季 ¥9,800", "早鳥票 11 月 30 日停售"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>八方尾根一日票在旺季（2026 年 12 月 19 日至 2027 年 3 月 22 日）成人（18～64 歲）為 ¥9,800</strong>，雪季初期（12 月 1～18 日）與春季為 ¥6,400。<strong>早鳥線上票於 2026 年 10 月 1 日至 11 月 30 日販售，現已停售</strong>；沒有日本個人編號卡（My Number Card）的旅客唯一可購買的早鳥票，是 ¥16,600 的兩日票。2026-27 雪季八方尾根沒有夜間滑雪。6～17 歲兒童半價（旺季 ¥4,900），65 歲以上 ¥9,500，5 歲以下兒童免費。
          </p>
          <p className={styles.bodyText}>
            <strong>積雪狀況：</strong>八方尾根於 2026 年 12 月 11 日因積雪不足宣布延後雪場重新開放，重新開放日期將於官網公告；Adam 廂型纜車與 Alpen Quad 四人座吊椅照常開放觀光搭乘（
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>官方公告</a>）。如果也想滑白馬山谷的其他雪場，白馬山谷共通票成人一天 ¥11,100，可用於 10 個雪場，並可搭乘白馬山谷接駁巴士。Klook 販售包含東京來回巴士、纜車票與雪具租借的八方尾根套票。資料出自白馬八方尾根官方票價頁面，確認日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看八方尾根套票 →" }}
      stats={[
        { label: "一日票，旺季", value: "¥9,800" },
        { label: "一日票，雪季初期／春季", value: "¥6,400" },
        { label: "兒童 6～17 歲，旺季", value: "¥4,900" },
        { label: "白馬山谷共通票", value: "¥11,100" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>只在八方尾根滑雪的話，買八方尾根纜車票即可；當天要移動到五龍、栂池或岩岳的話，多付 ¥1,300 改買白馬山谷共通票。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "2026-27 八方尾根纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下為售票櫃檯價格。兒童為 6～17 歲（國中生與高中生須出示學生證）。兩日票可在不連續的兩天使用。纜車因天候停駛時，可改在其他日期使用，但不能退款。為現有的 IC 纜車票卡線上加值會稍微便宜一些（旺季一天 ¥9,500）。
            </p>
          ),
          table: {
            head: ["票種", "成人 18～64 歲", "兒童 6～17 歲", "65 歲以上"],
            rows: [
              ["一日票，旺季", "¥9,800", "¥4,900", "¥9,500"],
              ["兩日票，旺季", "¥19,600", "¥9,800", "¥19,000"],
              ["半日票，旺季", "¥8,100", "¥4,050", "—"],
              ["一日票，雪季初期（12 月 1～18 日）", "¥6,400", "¥3,200", "¥6,000"],
              ["一日票，春季（3 月 23 日起）", "¥6,400", "¥3,200", "¥6,000"],
            ],
            note: (
              <>
                最後確認：2026-12-11。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/en/ticket/</a>。{" "}
                白馬山谷共通票的年齡區分不同：13 歲以上一天 ¥11,100，6～12 歲 ¥6,400。Klook 的套票採平台自訂價格。
              </>
            ),
          },
        },
        {
          label: "夜間滑雪與纜車時間",
          title: "八方尾根可以夜間滑雪嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026-27 雪季沒有夜間滑雪：八方尾根官網的票價及纜車頁面，皆未列出夜間票或傍晚營運的纜車，主要纜車約於 15:10～15:30 停止營運。想在白馬山谷夜滑，可看上一季 18:00～21:30 在 Toomi 與飯森雪道開放夜間滑雪的白馬五龍（
              <Link href="/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket" style={linkStyle}>白馬五龍與 47 纜車票</Link>）。
            </p>
          ),
          table: {
            head: ["纜車", "首班", "末班"],
            rows: [
              ["結論：只有日間營運，沒有夜間纜車", "8:00 起", "約 15:10～15:30"],
              ["Adam 纜車", "8:00", "上行末班 14:00，下行末班 16:00"],
              ["Panorama", "8:15", "15:30"],
              ["國際 3", "8:15", "15:20"],
              ["Alpen Quad", "8:30", "15:10"],
              ["黑菱四人座吊椅", "8:40", "15:10"],
            ],
            note: (
              <>
                最後確認：2026-12-11。{" "}
                <a href={LIFTS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/gelande/lift</a>{" "}
                （2026 年 12 月 8 日公布的運行時間，會隨積雪與天候變動）。
              </>
            ),
          },
        },
        {
          label: "開放期間與交通",
          title: "雪季初期、旺季與春季是什麼時候？",
          stay22: "hakuba",
          body: (
            <p className={styles.bodyText}>
              雪季初期為 2026 年 12 月 1 日至 18 日，旺季為 2026 年 12 月 19 日至 2027 年 3 月 22 日，春季為 2027 年 3 月 23 日至 5 月 5 日。早鳥線上票於 2026 年 10 月 1 日至 11 月 30 日販售，現已停售。持白馬山谷共通票，滑雪當天也可搭乘白馬山谷接駁巴士。交通方面，新宿出發的高速巴士與長野出發的巴士皆停靠「八方巴士總站」；冬季票價請見{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>東京到白馬：巴士與新幹線比較（英文）</Link>。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方營業日曆</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買八方尾根套票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：白馬交通與雪具租借",
        intro: "大多數白馬行程也需要從長野或東京出發的巴士，以及一組租借雪具。",
        tours: [
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "白馬雙板及單板雪具租借（1～7 天）",
            desc: "白馬村的雪具租借方案，依天數計價，可事先預訂，不必當天早上排隊",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "長野站⇔白馬接駁巴士",
            desc: "從長野站東口開往白馬 47、八方、岩岳與栂池的 SNOWLINER 巴士，可攜帶雙板與單板雪具",
          }),
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "白馬五龍與白馬 47 纜車票＋雪具租借",
            desc: "相連的白馬五龍與白馬 47 區域共通纜車票，加上雙板或單板雪具組",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從東京與其他雪場前往的方式，請見 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>與{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>；把八方尾根排進五天行程中的一天，請見{" "}
          <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>白馬滑雪五日行程（英文）</Link>。靠近纜車的住宿地點請見{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>（八方、和田野、Echoland 或五龍）；從東京出發的鐵路與巴士請見{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>東京到白馬交通（英文）</Link>。附近景點請見{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野澤溫泉滑雪（英文）</Link>與{" "}
          <Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>地獄谷野猿公苑一日遊</Link>。北邊的下一個雪場請見{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" hrefLang="en" style={linkStyle}>白馬岩岳纜車票價格（英文）</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "八方尾根纜車票多少錢？",
          a: `成人一日票於 2026 年 12 月 19 日至 2027 年 3 月 22 日為 ¥9,800，雪季初期（12 月 1～18 日）與 2027 年 3 月 23 日起為 ¥6,400。確認日：${CHECKED}。`,
        },
        {
          q: "八方尾根有早鳥票嗎？",
          a: `2026-27 雪季的早鳥票已停止販售。八方尾根於 2026 年 10 月 1 日至 11 月 30 日販售早鳥線上票，現已停售。早鳥票大多限個人編號卡（My Number Card）持有者（日本居民）購買；開放所有人購買的早鳥兩日票為 ¥16,600。現在線上新購的一日票與售票櫃檯同價（旺季 ¥9,800），為現有 IC 纜車票卡加值則為 ¥9,500。確認日：${CHECKED}。`,
        },
        {
          q: "八方尾根滑雪場現在開放了嗎？",
          a: "截至 2026 年 12 月 11 日，雪場尚未開放滑雪：因積雪不足延後重新開放，日期將於官網公告；Adam 廂型纜車與 Alpen Quad 四人座吊椅照常開放觀光搭乘。雪季分為初期（12 月 1～18 日）、旺季（2026 年 12 月 19 日至 2027 年 3 月 22 日）與春季（至 2027 年 5 月 5 日）。",
        },
        {
          q: "八方尾根可以夜間滑雪嗎？",
          a: "2026-27 雪季沒有夜間滑雪，纜車約於 15:10～15:30 停止營運。白馬五龍於 2025-26 雪季在 Toomi 與飯森雪道開放 18:00～21:30 的夜間滑雪，白馬山谷共通票不適用。",
        },
        {
          q: "白馬山谷共通票是什麼？",
          a: "可用於八方尾根、五龍、白馬 47、岩岳、栂池等 10 個雪場的共通纜車票：13 歲以上一天 ¥11,100，滑雪當天可搭乘白馬山谷接駁巴士。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
        { href: "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白馬五龍與 47 纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池纜車票價格" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "野澤溫泉纜車票價格（英文）" },
      ]}
      banner={{
        title: "從東京到八方尾根，一次訂好",
        desc: "巴士、纜車票與雪具租借一起預訂。",
        label: "查看八方尾根套票 →",
      }}
    />
  );
}
