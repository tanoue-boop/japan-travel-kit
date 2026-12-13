import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour } from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket, shiroiKoibitoParkTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/furano-lift-ticket) as of 2026-12-14 (task
// jtk-20261214-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Furano Ski
// Resort's own page (princehotels.co.jp/ski/furano/winter/lift/) on 28 Nov 2026; nothing is added.
// Title term: 富良野滑雪場 纜車票 價格 (Taiwan / Hong Kong, as Prince Hotels' Traditional Chinese page writes
// it). 富良野 as on /zh-tw/guides/transport/sapporo-furano-area-pass. Klook keeps aid=119070 (no spare ad id).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/furano-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const HOURS = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwFuranoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富良野滑雪場纜車票"
      title="富良野滑雪場纜車票價格 2026-27：一日票、夜間票與巴士"
      description="富良野滑雪場纜車票價格 2026-27：成人一日票 12 月 5 日起 ¥9,000，雪季初期與春季 ¥7,500，小學生以下兒童免費。"
      h1={<>富良野滑雪場纜車票價格 2026-27：<br />一日票、夜間票與巴士</>}
      subtitle="2026-27 雪季在富良野滑雪場滑一天要花多少錢、兒童免費纜車票、夜間滑雪，以及含纜車票的札幌出發滑雪巴士。"
      badges={[`${CHECKED} 確認`, "一日 ¥9,000", "兒童免費"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富良野滑雪場（Furano Ski Resort）<strong>成人一日纜車票為 ¥9,000</strong>（一般季 2026 年 12 月 5 日至 2027 年 3 月 22 日），雪季初期（11 月 28 日至 12 月 4 日）與春季為 ¥7,500。60 歲以上便宜 ¥500。小學生以下兒童纜車票免費，請到售票櫃檯領取免費纜車票。
          </p>
          <p className={styles.bodyText}>
            一日票可從 8:30 使用到日落或結束開放為止。SEIBU PRINCE CLUB 會員（免費加入）一般季為 ¥7,500。Klook 販售札幌出發的北海道滑雪巴士，纜車票在車上發放。資料來源：富良野滑雪場官網，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看富良野滑雪巴士與纜車票 →" }}
      stats={[
        { label: "一日票（一般季）", value: "¥9,000" },
        { label: "一日票（雪季初期／春季）", value: "¥7,500" },
        { label: "4 小時票", value: "¥8,200" },
        { label: "兒童", value: "免費" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>兒童免費滑雪，所以家庭出遊最省；若要在滑雪場購買成人纜車票，請先免費加入 SEIBU PRINCE CLUB。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "富良野滑雪場纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表為一般價格；SEIBU PRINCE CLUB 會員在雪季初期與春季為 ¥6,000，一般季為 ¥7,500。長者票限 60 歲以上，須出示證件。富良野空中纜車（Furano Ropeway）來回 ¥3,700。線上購買的纜車票不可變更或退款。
            </p>
          ),
          table: {
            head: ["票種", "成人", "60 歲以上"],
            rows: [
              ["一日票，一般季（12/5–3/22）", "¥9,000", "¥8,500"],
              ["一日票，雪季初期（11/28–12/4）", "¥7,500", "¥7,000"],
              ["一日票，春季（3/23–5/5）", "¥7,500", "¥7,000"],
              ["4 小時票", "¥8,200", "¥7,700"],
              ["夜間票，平日", "¥3,100", "¥2,900"],
              ["夜間票，週末與 12/26–1/3", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                官方價格，{CHECKED} 確認。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 以自訂價格販售札幌出發滑雪巴士與纜車票套票。
              </>
            ),
          },
        },
        {
          label: "開放時間與交通",
          title: "什麼時候開放？夜間滑雪是幾點？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季從 2026 年 11 月 28 日開放到 2027 年 5 月 5 日。一日票可從 8:30 使用到日落或結束開放為止，春季為 9:00–16:00。夜間滑雪平日 16:00–18:00，週末、假日與 12 月 26 日至 1 月 3 日為 16:00–19:30，開放期間從 12 月中旬（富良野區域）或 12 月下旬（北之峰區域）到 2027 年 3 月 21 日。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方行事曆</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 預訂富良野滑雪巴士 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：冬季的富良野、美瑛與旭川",
        intro: "富良野一帶冬季也有觀光景點，Klook 販售從札幌出發的一日遊。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出發富良野、美瑛青池、四季彩之丘一日遊",
            desc: "包含白金青池與四季彩之丘花田的一日遊，行程內含曳引機乘車與薰衣草枕頭手作體驗",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出發旭山動物園冬季一日遊",
            desc: "冬季從札幌前往旭川的動物園與美瑛山丘的一日遊，預訂時可選擇四季彩之丘的雪上摩托車體驗",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "白色戀人公園門票",
            desc: "札幌巧克力工廠主題園區付費區域的門票，包含工廠生產線參觀",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          周邊資訊請看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛行程（英文）</Link>與{" "}
          <Link href="/zh-tw/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野區域鐵路周遊券</Link>；從札幌到富良野的所有巴士與火車，都在<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>中比較；從機場出發的預約制滑雪巴士（到富良野 ¥6,000）與火車的比較，請看<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到富良野、二世谷、札幌交通</Link>。若要安排較長的冬季行程，請看<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>與{" "}
          <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>。同一條路線再往前一站的滑雪場，請看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>TOMAMU 纜車票價格（英文）</Link>。出發前也請確認<Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>日本滑雪旅遊保險（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "富良野滑雪場纜車票多少錢？",
          a: `成人一日票在 2026 年 12 月 5 日至 2027 年 3 月 22 日為 ¥9,000，11 月 28 日至 12 月 4 日與 2027 年 3 月 23 日至 5 月 5 日為 ¥7,500。${CHECKED} 確認。`,
        },
        {
          q: "兒童在富良野滑雪免費嗎？",
          a: "是的。小學生以下兒童纜車票免費，請到售票櫃檯領取免費纜車票。學齡前兒童須由監護人陪同搭乘。",
        },
        {
          q: "有夜間滑雪嗎？",
          a: "有，從 12 月中旬到 2027 年 3 月 21 日：平日 16:00–18:00（¥3,100），週末、假日與新年期間 16:00–19:30（¥3,900）。",
        },
        {
          q: "雪季是什麼時候？",
          a: "2026 年 11 月 28 日至 2027 年 5 月 5 日。",
        },
        {
          q: "有會員折扣嗎？",
          a: "有。SEIBU PRINCE CLUB 會員（免費加入）一般季一日票為 ¥7,500，原價 ¥9,000。",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛行程（英文）" },
        { href: "/zh-tw/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野區域鐵路周遊券" },
        { href: "/zh-tw/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日遊" },
        { href: "/zh-tw/guides/attractions/niseko-lift-ticket", title: "二世谷纜車票 2026-27：全山通用票、單區票與夜間票" },
      ]}
      banner={{
        title: "從札幌搭滑雪巴士去富良野",
        desc: "來回巴士，附纜車票。",
        label: "查看富良野滑雪巴士 →",
      }}
    />
  );
}
