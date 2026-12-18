import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-05 (task
// jtk-20261205-TR02): same answer, stats, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from
// tsugaike.gr.jp/snow/price on 28 Nov 2026; nothing is added. Title term: 栂池高原滑雪場 — as Taiwan
// and Hong Kong results write it (matcha-jp.com/tw "白馬栂池高原滑雪場", gltjp.com/zh-hant,
// klook.com/zh-TW blog, kkday.com/zh-hk), 纜車票 as on the niseko-lift-ticket edition.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const HOURS = "https://www.tsugaike.gr.jp/snow/price";
const TICKET_URL = klookFor(tsugaikeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwTsugaikeKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="栂池纜車票"
      title="白馬栂池高原滑雪場纜車票 2026-27：一日票與早鳥票價格"
      description="栂池高原滑雪場纜車票 2026-27：成人一日 ¥9,800、小學生 ¥7,000，季初與春季 ¥8,000。早鳥票 ¥6,500 售至 11 月 30 日。"
      h1="栂池纜車票 2026-27：一日票與早鳥票"
      subtitle="2026-27 雪季在白馬栂池高原滑雪場滑一天要多少錢：早鳥票與春季票價、初學者纜車票，以及本季的變動。"
      badges={[`${CHECKED} 確認`, "一日票 ¥9,800", "無夜間滑雪"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>栂池一日票成人（國中以上）¥9,800</strong>，小學生 ¥7,000；60 歲以上，以及持學生證的國中、高中生為 ¥8,000。售票櫃檯於 2026 年 12 月 12 日至 2027 年 3 月 22 日以此價格販售。
          </p>
          <p className={styles.bodyText}>
            雪季開始至 12 月 11 日，以及 2027 年 3 月 23 日至 5 月 5 日，成人一日票為 ¥8,000。早鳥一日票（¥6,500）只販售到 2026 年 11 月 30 日。2026-27 雪季沒有夜間滑雪。Klook 販售可加購雪具租借的一日票。資料出自栂池官方網站，確認日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看栂池纜車票 →" }}
      stats={[
        { label: "一日票，成人", value: "¥9,800" },
        { label: "一日票，兒童", value: "¥7,000" },
        { label: "雪季初期與春季", value: "¥8,000" },
        { label: "早鳥票（至 11 月 30 日）", value: "¥6,500" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>11 月 30 日前購買的話，早鳥票最便宜；旺季成人一日票為 ¥9,800。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "栂池纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下為售票櫃檯價格。兩日票僅限連續兩天使用。每位成人可帶 1 名學齡前兒童免費搭乘。60 歲以上須於當天出示年齡證明。線上購買的纜車票須儲值到先前造訪時取得的 IC 卡，因此第一次造訪的旅客請在售票櫃檯購買，或購買套裝行程。
            </p>
          ),
          table: {
            head: ["票種", "成人", "兒童（小學生）", "60 歲以上"],
            rows: [
              ["一日票", "¥9,800", "¥7,000", "¥8,000"],
              ["兩日票（連續兩天）", "¥17,400", "¥12,200", "¥14,300"],
              ["上午票／下午票", "¥7,800", "¥5,500", "¥6,400"],
              ["初學者區域一日票", "¥5,900", "¥4,100", "—"],
              ["季初與春季一日票", "¥8,000", "¥5,600", "—"],
            ],
            note: (
              <>
                官方價格，確認日：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 販售的纜車票採平台自訂價格，可加購雪具租借。
              </>
            ),
          },
        },
        {
          label: "開放時間與期間",
          title: "各票價適用於哪些日期？",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              季初與春季票價適用於雪季開始至 2026 年 12 月 11 日，以及 2027 年 3 月 23 日至 5 月 5 日。旺季售票櫃檯販售期間為 2026 年 12 月 12 日至 2027 年 3 月 22 日。上午票自開放起可使用至 13:00，下午票自 12:00 起可使用至當日營業結束。2026-27 雪季暫停夜間滑雪。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方行事曆</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買栂池纜車票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：白馬交通與其他雪場",
        intro: "栂池位於白馬山谷（HAKUBA VALLEY）北端，與其他雪場搭乘同樣的巴士即可抵達。",
        tours: [
          withKlookLocale(tsugaikeBusLiftRental, LOCALE, {
            title: "白馬栂池高原：東京來回巴士＋纜車票＋雪具租借",
            desc: "包含白馬山谷北端的栂池高原纜車票、雙板或單板雪具組，以及東京來回巴士",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "長野站⇔白馬接駁巴士",
            desc: "從長野站東口開往白馬 47、八方、岩岳與栂池的 SNOWLINER 巴士，可攜帶雙板與單板雪具",
          }),
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "白馬八方尾根：東京來回巴士＋纜車票＋雪具租借",
            desc: "八方尾根的纜車與吊椅共通票與雙板或單板雪具組，加上東京來回巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從東京與其他雪場前往的方式，請見 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>與{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。長野縣的其他雪場，請見{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野澤溫泉滑雪（英文）</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "栂池纜車票多少錢？",
          a: `成人一日票於 2026 年 12 月 12 日至 2027 年 3 月 22 日在售票櫃檯為 ¥9,800，雪季初與季末為 ¥8,000。確認日：${CHECKED}。`,
        },
        {
          q: "有早鳥票嗎？",
          a: "有。早鳥一日票成人 ¥6,500、兒童 ¥4,600，販售至 2026 年 11 月 30 日。",
        },
        {
          q: "栂池有夜間滑雪嗎？",
          a: "沒有。栂池表示 2026-27 雪季暫停夜間滑雪。",
        },
        {
          q: "兒童可以免費滑雪嗎？",
          a: "每位成人可帶 1 名學齡前兒童免費搭乘。小學生每天 ¥7,000。",
        },
        {
          q: "第一次造訪可以線上購票嗎？",
          a: "線上購買的纜車票須儲值到先前造訪時取得的 IC 卡。第一次造訪的旅客請在售票櫃檯購買，或購買 Klook 纜車票等套裝行程。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "八方尾根纜車票價格" },
        { href: "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白馬 47 與五龍纜車票價格" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "野澤溫泉滑雪（英文）" },
      ]}
      banner={{
        title: "到白馬山谷北端的滑雪場滑雪",
        desc: "栂池一日纜車票，可加購雪具租借。",
        label: "查看栂池纜車票 →",
      }}
    />
  );
}
