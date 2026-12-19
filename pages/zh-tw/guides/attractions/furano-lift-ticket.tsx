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
// 2026-12-20 (jtk-20261220-T02): ChatGPT review #38 wording applied; title, H1, figures and links unchanged.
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
      subtitle="2026-27 雪季在富良野滑雪場滑雪一天需要多少費用？本文整理兒童免費纜車票、夜間滑雪資訊，以及從札幌出發、包含纜車票的滑雪巴士方案。"
      badges={[`${CHECKED} 確認`, "一日票 ¥9,000", "兒童免費"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富良野滑雪場（Furano Ski Resort）<strong>成人一日纜車票為 ¥9,000</strong>（一般雪季 2026 年 12 月 5 日至 2027 年 3 月 22 日），雪季初期（11 月 28 日至 12 月 4 日）與春季為 ¥7,500。60 歲以上旅客可享 ¥500 優惠。國小學童及學齡前兒童可免費搭乘滑雪纜車，請到售票櫃檯領取免費纜車票。
          </p>
          <p className={styles.bodyText}>
            一日票自 8:30 起可使用至日落或纜車停止營運為止。SEIBU PRINCE CLUB 會員（免費加入）的一般雪季一日票票價為 ¥7,500。Klook 販售從札幌出發的北海道滑雪巴士行程，纜車票將於巴士上發放。資料來源：富良野滑雪場官網，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看富良野滑雪巴士與纜車票 →" }}
      stats={[
        { label: "一日票（一般雪季）", value: "¥9,000" },
        { label: "一日票（雪季初期／春季）", value: "¥7,500" },
        { label: "4 小時票", value: "¥8,200" },
        { label: "兒童", value: "免費" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>兒童可免費搭乘滑雪纜車，因此親子滑雪旅行最省錢；若要在滑雪場購買成人纜車票，建議先免費註冊成為 SEIBU PRINCE CLUB 會員。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "富良野滑雪場的纜車票要多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表為一般票價；SEIBU PRINCE CLUB 會員在雪季初期與春季為 ¥6,000，一般雪季為 ¥7,500。敬老票限 60 歲以上旅客購買，須出示證件。富良野空中纜車（Furano Ropeway）來回 ¥3,700。線上購買的纜車票不可變更或退款。
            </p>
          ),
          table: {
            head: ["票種", "成人", "60 歲以上"],
            rows: [
              ["一般雪季一日票（12/5–3/22）", "¥9,000", "¥8,500"],
              ["雪季初期一日票（11/28–12/4）", "¥7,500", "¥7,000"],
              ["春季一日票（3/23–5/5）", "¥7,500", "¥7,000"],
              ["4 小時票", "¥8,200", "¥7,700"],
              ["平日夜間票", "¥3,100", "¥2,900"],
              ["週末及 12/26–1/3 夜間票", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                官方票價，確認日期：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 販售從札幌出發、包含滑雪巴士及纜車票的套票，價格由 Klook 另行訂定。
              </>
            ),
          },
        },
        {
          label: "營業時間與交通方式",
          title: "滑雪場何時開放？夜間滑雪的開放時間是幾點到幾點？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季的營業期間為 2026 年 11 月 28 日至 2027 年 5 月 5 日。一日票自 8:30 起可使用至日落或纜車停止營運為止，春季的纜車營運時間為 9:00–16:00。夜間滑雪的開放時間為平日 16:00–18:00，週末、假日及 12 月 26 日至 1 月 3 日則為 16:00–19:30；富良野滑雪區自 12 月中旬起開放夜間滑雪，北之峰滑雪區則自 12 月下旬起開放，兩區皆至 2027 年 3 月 21 日止。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方營業日曆</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 預訂富良野滑雪巴士 →" }],
        },
      ]}
      sameDay={{
        heading: "順遊推薦：冬季的富良野、美瑛與旭川",
        intro: "冬季前往富良野一帶，也可順遊周邊景點。Klook 提供從札幌出發的一日遊行程。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出發：富良野、美瑛青池、四季彩之丘一日遊",
            desc: "造訪白金青池及四季彩之丘花田的一日遊行程，行程包含搭乘曳引機及手作薰衣草枕頭的體驗",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出發：旭山動物園冬季一日遊",
            desc: "冬季從札幌出發，造訪旭川的旭山動物園及美瑛丘陵的一日遊行程，預訂時可選擇四季彩之丘的雪地摩托車體驗",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "白色戀人公園門票",
            desc: "札幌巧克力工廠主題園區付費區域的門票，包含參觀工廠生產線",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          周邊旅遊資訊請參考<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛行程（英文）</Link>及{" "}
          <Link href="/zh-tw/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野區域鐵路周遊券指南</Link>；<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>比較了從札幌前往富良野的所有巴士及鐵路交通方式；從機場出發、須事先預約的滑雪巴士（前往富良野 ¥6,000）與鐵路交通的比較，請看<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場前往富良野、二世谷及札幌的交通指南</Link>。若要安排較長的冬季行程，請看<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>與{" "}
          <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>。同一條路線再往前一站的滑雪場，請看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>TOMAMU 纜車票價格（英文）</Link>。出發前也請確認<Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>的相關資訊。
        </p>
      }
      faq={[
        {
          q: "富良野滑雪場纜車票多少錢？",
          a: `成人一日票在 2026 年 12 月 5 日至 2027 年 3 月 22 日為 ¥9,000，11 月 28 日至 12 月 4 日與 2027 年 3 月 23 日至 5 月 5 日為 ¥7,500。確認日期：${CHECKED}。`,
        },
        {
          q: "富良野滑雪場的兒童纜車票免費嗎？",
          a: "是的。國小學童及學齡前兒童可免費搭乘滑雪纜車，請到售票櫃檯領取免費纜車票。學齡前兒童須由監護人陪同搭乘纜車。",
        },
        {
          q: "富良野滑雪場有開放夜間滑雪嗎？",
          a: "有，夜間滑雪開放期間為 12 月中旬至 2027 年 3 月 21 日：平日 16:00–18:00（¥3,100），週末、假日與年末年始 16:00–19:30（¥3,900）。",
        },
        {
          q: "富良野滑雪場的雪季是什麼時候？",
          a: "2026 年 11 月 28 日至 2027 年 5 月 5 日。",
        },
        {
          q: "有會員折扣嗎？",
          a: "有。SEIBU PRINCE CLUB 會員（免費加入）的一般雪季一日票票價為 ¥7,500，原價 ¥9,000。",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛行程（英文）" },
        { href: "/zh-tw/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野區域鐵路周遊券" },
        { href: "/zh-tw/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日遊" },
        { href: "/zh-tw/guides/attractions/niseko-lift-ticket", title: "二世谷纜車票價格 2026-27：全山通用票 ¥13,500" },
      ]}
      banner={{
        title: "從札幌搭乘滑雪巴士前往富良野",
        desc: "包含來回巴士接送及纜車票。",
        label: "查看富良野滑雪巴士 →",
      }}
    />
  );
}
