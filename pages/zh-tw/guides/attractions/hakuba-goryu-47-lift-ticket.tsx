import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaExpressBusTokyo } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-goryu-47-lift-ticket) as of 2026-12-21: same answer, stats,
// verdict, three sections, one table, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Figures are the English page's: hakuba47.co.jp/en/ and /ja/lift-tickets/ re-read 21 Dec 2026 (prices unchanged;
// online early bird and window early-season rate both ended 15 Dec), hakuba47.co.jp/ja/news/news-3493/ (Hakuba47
// reopens almost fully 22 Dec 2026) and the 2025-26 night-skiing notice hakubavalley.com/info_en/5844/; nothing is
// added. Title term: 白馬五龍纜車票 價格 (Taiwan / Hong Kong), resort names ABLE 白馬五龍滑雪場 and 白馬47; 白馬 as
// on the zh-tw hakuba-happo-one and tsugaike-kogen editions.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NIGHT = "https://www.hakubavalley.com/info_en/5844/";
const OFFICIAL = "https://hakuba47.co.jp/en/lift-tickets/";
const HOURS = "https://hakuba47.co.jp/en/lift-tickets/";
const TICKET_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwHakubaGoryu47LiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="白馬五龍與白馬47纜車票"
      title="白馬五龍纜車票價格 2026-27：白馬47共通一日票 ¥10,000"
      description="白馬五龍與白馬47共通纜車票 2026-27：一張票滑兩區，成人一日票售票櫃檯 ¥10,000、線上 ¥9,500，線上三日票 ¥25,000。早鳥票已結束。"
      h1={<>白馬五龍纜車票價格 2026-27：<br />白馬47共通一日票 ¥10,000</>}
      subtitle="白馬47與五龍共通纜車票現在在售票櫃檯與線上的各年齡票價，以及多日票、春季票價與夜間滑雪資訊。"
      badges={[`${CHECKED} 確認`, "線上 ¥9,500", "13～22 歲 ¥6,500"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="goryu" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>ABLE 白馬五龍滑雪場（Hakuba Goryu）與白馬47（Hakuba47）共通一日纜車票，成人（23～64 歲）在售票櫃檯為 ¥10,000、線上購票 ¥9,500</strong>，一張票即可使用兩座相連的滑雪場。現在最便宜的買法是線上購票：三日票 ¥25,000（每天約 ¥8,330，可在不連續的日期使用）；2027 年 3 月 10 日以後，春季一日票線上為 ¥8,500。13～22 歲青少年 ¥6,500（僅在售票櫃檯販售，須出示證件），6～12 歲兒童 ¥4,500，65～79 歲 ¥9,500。¥7,500 的線上早鳥一日票已於 2026 年 12 月 15 日結束。
          </p>
          <p className={styles.bodyText}>
            所有票價都含 ¥500 IC 卡押金，可在滑雪場的押金退還機退還。白馬47 先前因積雪不足暫停營業，2026 年 12 月 22 日起幾乎全面重新開放。在白馬，提供夜間滑雪的是五龍（上一季 18:00～21:30，白馬山谷共通票不適用）。Klook 販售共通纜車票加雙板或單板雪具租借組合。最後確認：{CHECKED}（白馬47官方纜車票頁面與公告）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看白馬47與五龍纜車票 →" }}
      stats={[
        { label: "一日票，線上", value: "¥9,500" },
        { label: "一日票，售票櫃檯", value: "¥10,000" },
        { label: "青少年 13～22 歲", value: "¥6,500" },
        { label: "兒童 6～12 歲", value: "¥4,500" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>最該注意的是適用到 22 歲的青少年票價；未滿 23 歲的話，請不要在線上購票，改在售票櫃檯出示護照購買。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "白馬五龍與 47 一日票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人一日票在售票櫃檯為 ¥10,000，線上購票 ¥9,500。兩日票與三日票可在雪季中不連續的日期使用。押金退還機設在白馬47、五龍 Escal Plaza 與飯森。
            </p>
          ),
          table: {
            head: ["票種", "兒童 6～12 歲", "青少年 13～22 歲", "成人 23～64 歲", "65～79 歲"],
            rows: [
              ["一日票，線上（首次購買）", "¥4,300", "僅售票櫃檯", "¥9,500", "¥9,000"],
              ["一日票，售票櫃檯", "¥4,500", "¥6,500", "¥10,000", "¥9,500"],
              ["兩日票，線上", "¥7,800", "僅售票櫃檯", "¥17,500", "¥17,000"],
              ["三日票，線上", "¥11,300", "僅售票櫃檯", "¥25,000", "¥24,500"],
              ["一日票，線上，春季（3 月 10 日以後）", "¥3,800", "僅售票櫃檯", "¥8,500", "—"],
              ["一日票，售票櫃檯，春季", "¥4,000", "¥6,500", "¥9,000", "—"],
              ["兩日票，售票櫃檯", "¥8,000", "¥11,500", "¥18,500", "¥17,500"],
              ["三日票，售票櫃檯", "¥11,500", "¥16,500", "¥26,000", "¥25,000"],
              ["一日票，線上早鳥（2026 年 12 月 15 日已結束）", "¥3,800", "—", "¥7,500", "—"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>hakuba47.co.jp/en/lift-tickets/</a>。{" "}
                售票櫃檯的雪季初期價格（¥9,000）也只適用到 12 月 15 日。票價含可退還的 ¥500 IC 卡押金。Klook 的纜車票與雪具租借套票售價由平台自行訂定。
              </>
            ),
          },
        },
        {
          label: "夜間滑雪",
          title: "白馬五龍可以夜間滑雪嗎？",
          body: (
            <p className={styles.bodyText}>
              可以。五龍是白馬山谷開放夜間滑雪的區域：2025-26 雪季在 Toomi 與飯森雪道開放到 3 月下旬，時間為 18:00～21:30，白馬山谷共通票不適用。截至 2026 年 12 月 11 日，2026-27 雪季的夜間滑雪日期與票價尚未公布。{" "}
              <a href={NIGHT} target="_blank" rel="noopener" style={linkStyle}>白馬山谷公告（2025-26）</a>。八方尾根沒有夜間滑雪，請見{" "}
              <Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白馬八方尾根纜車票價格</Link>。
            </p>
          ),
        },
        {
          label: "開放期間與交通",
          title: "較便宜的春季票價什麼時候開始？",
          stay22: "goryu",
          body: (
            <p className={styles.bodyText}>
              春季票價線上自 2027 年 3 月 10 日以後適用（日文版現場票價公告則標示售票櫃檯價格為 3 月 15 日起）；雪季初期票價與線上早鳥票都已於 2026 年 12 月 15 日結束。半日票可從開放到 13:00，或從 12:00 到結束營運使用。纜車 IC 卡可線上儲值，用於之後的日期與白馬山谷的其他雪場。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方行事曆</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買白馬47與五龍纜車票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：白馬山谷的其他雪場",
        intro: "白馬其他大型滑雪場的票券與東京出發的巴士，也可以用同樣方式預訂。",
        tours: [
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "白馬八方尾根：東京來回巴士＋纜車票＋雪具租借",
            desc: "八方尾根的纜車與吊椅共通票、雙板或單板雪具組，以及東京出發的來回巴士",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "栂池高原纜車票（可加購雪具租借）",
            desc: "白馬山谷最北端栂池高原的一日纜車票，可另外加選雪具與雪衣租借",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "白馬高速巴士（東京、橫濱⇔白馬）",
            desc: "連接東京站（鍛冶橋停車場）或橫濱與白馬各雪場站牌的直達巴士，也有夜間巴士班次",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從東京與其他雪場前往的方式，請見 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>與{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。想住五龍一帶或八方，請見{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>；長野出發的巴士第一站停靠白馬五龍，詳見{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>東京到白馬交通（英文）</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "白馬五龍或白馬47纜車票多少錢？",
          a: `白馬47與五龍共通一日票，成人在售票櫃檯為 ¥10,000、線上 ¥9,500；線上三日票 ¥25,000，春季（2027 年 3 月 10 日以後）一日票線上 ¥8,500、售票櫃檯 ¥9,000。確認日：${CHECKED}。`,
        },
        {
          q: "現在還有五龍的早鳥纜車票嗎？",
          a: `沒有，線上早鳥一日票（成人 ¥7,500、兒童 ¥3,800）已於 2026 年 12 月 15 日結束。現在最便宜的是線上購票：一日 ¥9,500，或三日 ¥25,000。確認日：${CHECKED}。`,
        },
        {
          q: "白馬五龍可以夜間滑雪嗎？",
          a: "五龍於 2025-26 雪季在 Toomi 與飯森雪道開放 18:00～21:30 的夜間滑雪，白馬山谷共通票不適用；截至 2026 年 12 月 11 日，2026-27 雪季的夜間滑雪日期尚未公布。",
        },
        {
          q: "有五龍與白馬47共用的纜車票嗎？",
          a: "有。白馬47與白馬五龍販售同一種共通纜車票，可用於兩個相連的區域；兩日票與三日票可在雪季中不連續的日期使用。如果還想去白馬的其他滑雪場，需要白馬山谷共通票。",
        },
        {
          q: "有青少年優惠嗎？",
          a: "有。13～22 歲一天 ¥6,500，只在售票中心（Ticket Center）販售，須出示載有出生日期的證件。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "白馬八方尾根纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池纜車票價格" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "白馬47與五龍纜車票＋雪具租借",
        desc: "共通纜車票加雪具租借組合。",
        label: "查看白馬47與五龍纜車票 →",
      }}
    />
  );
}
