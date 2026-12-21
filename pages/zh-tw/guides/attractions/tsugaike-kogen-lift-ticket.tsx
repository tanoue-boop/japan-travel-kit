import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-21: same answer, stats,
// verdict, two sections, one table, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Figures are the English page's: tsugaike.gr.jp/snow/price re-read 21 Dec 2026 (prices unchanged, early bird
// sold 1 Sep-30 Nov) and tsugaike.gr.jp/archives/19361 (19 Dec 2026: first-ski rate ¥8,000 / ¥5,600 extended from
// 12 Dec with no end date; upper Hannoki and Tsuganomori open); Hakuba Valley ticket ¥11,100 (13+) from
// happo-one.jp. Nothing is added. Title term: 栂池高原滑雪場 — as Taiwan and Hong Kong results write it
// (matcha-jp.com/tw "白馬栂池高原滑雪場", gltjp.com/zh-hant, klook.com/zh-TW blog, kkday.com/zh-hk), 纜車票 as on
// the niseko-lift-ticket edition.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const NOTICE = "https://www.tsugaike.gr.jp/archives/19361";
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
      title="白馬栂池高原滑雪場纜車票 2026-27：一日票價格"
      description="栂池高原滑雪場纜車票 2026-27：現在一日 ¥8,000（季初價格延長），旺季 ¥9,800，兒童 ¥7,000。早鳥票已於 11 月 30 日結束。"
      h1="白馬栂池高原滑雪場纜車票 2026-27：一日票價格"
      subtitle="現在在白馬栂池高原滑雪場滑一天要多少錢：延長的季初價格、旺季與春季票價、初學者纜車票，以及目前開放的範圍。"
      badges={[`${CHECKED} 確認`, "現在一日 ¥8,000", "無夜間滑雪"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="tsugaike" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>栂池一日票現在成人為 ¥8,000</strong>（小學生 ¥5,600）：因為只有山頂區域可以滑，栂池將季初價格從 2026 年 12 月 12 日起延長，目前尚未公布結束日。旺季價格開始後，<strong>售票櫃檯為 ¥9,800</strong>（兒童 ¥7,000、60 歲以上 ¥8,000），適用至 2027 年 3 月 22 日；3 月 23 日至 5 月 5 日再回到 ¥8,000。¥6,500 的早鳥票已於 2026 年 11 月 30 日結束。
          </p>
          <p className={styles.bodyText}>
            12 月 19 日開放的是廂型纜車山頂站出發的雪道（榛之木上段與栂之森），共 3 條纜車運行。兩日票為 ¥17,400（每天 ¥8,700），2026-27 雪季沒有夜間滑雪。Klook 販售可加購雪具租借的一日票。最後確認：{CHECKED}（栂池官方票價頁面與 12 月 19 日公告）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看栂池纜車票 →" }}
      stats={[
        { label: "現在一日票（季初價格）", value: "¥8,000" },
        { label: "一日票，旺季", value: "¥9,800" },
        { label: "兩日票（每天）", value: "¥8,700" },
        { label: "春季（3 月 23 日起）", value: "¥8,000" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>延長的季初價格期間一天 ¥8,000；旺季想付少於 ¥9,800，可選兩日票（每天 ¥8,700）或 ¥5,900 的初學者區域票。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "栂池纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              季初價格期間成人一日 ¥8,000，之後售票櫃檯為 ¥9,800。兩日票僅限連續兩天使用。每位成人可帶 1 名學齡前兒童免費搭乘。60 歲以上須於當天出示年齡證明。線上購買的纜車票須儲值到先前造訪時取得的 IC 卡，因此第一次造訪的旅客請在售票櫃檯購買，或購買套裝行程。
            </p>
          ),
          table: {
            head: ["票種", "成人", "兒童（小學生）", "60 歲以上"],
            rows: [
              ["現在的一日票：季初價格（12 月 12 日起延長，結束日未定）", "¥8,000", "¥5,600", "—"],
              ["一日票，旺季（至 3 月 22 日）", "¥9,800", "¥7,000", "¥8,000"],
              ["兩日票（連續兩天）", "¥17,400", "¥12,200", "¥14,300"],
              ["上午票／下午票", "¥7,800", "¥5,500", "¥6,400"],
              ["初學者區域一日票", "¥5,900", "¥4,100", "—"],
              ["一日票，春季（3 月 23 日～5 月 5 日）", "¥8,000", "¥5,600", "—"],
              ["早鳥一日票（2026 年 11 月 30 日已結束）", "¥6,500", "¥4,600", "—"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>tsugaike.gr.jp/snow/price</a>{" "}
                與{" "}
                <a href={NOTICE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>12 月 19 日公告</a>。{" "}
                白馬山谷共通券（Hakuba Valley ticket，13 歲以上每天 ¥11,100）也可在栂池使用。Klook 販售的纜車票採平台自訂價格，可加購雪具租借。
              </>
            ),
          },
        },
        {
          label: "期間與開放範圍",
          title: "各票價什麼時候適用？現在開放哪些雪道？",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              季初價格原定適用於 2026 年 12 月 1～11 日，自 12 月 12 日起延長至另行公告為止；12 月 19 日開放的是廂型纜車山頂站出發的榛之木上段與栂之森雪道，運行的是 Eve 廂型纜車、榛之木高速雙人吊椅與栂第 2 雙人吊椅，下方雪道因積雪不足關閉。旺季售票櫃檯價格適用至 2027 年 3 月 22 日，春季價格為 3 月 23 日至 5 月 5 日。上午票自開放起可使用至 13:00，下午票自 12:00 起可使用至當日營業結束。2026-27 雪季暫停夜間滑雪。{" "}
              <a href={NOTICE} target="_blank" rel="noopener" style={linkStyle}>官方公告</a>。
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
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。想住在栂池或其他雪場附近，請見{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>。長野縣的其他雪場，請見{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野澤溫泉滑雪（英文）</Link>；南邊的下一個雪場請見{" "}
          <Link href="/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>白馬岩岳纜車票價格</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "栂池纜車票多少錢？",
          a: `成人一日票現在為 ¥8,000（季初價格，自 2026 年 12 月 12 日起延長至另行公告），旺季售票櫃檯至 2027 年 3 月 22 日為 ¥9,800，3 月 23 日至 5 月 5 日再回到 ¥8,000。確認日：${CHECKED}。`,
        },
        {
          q: "現在還有栂池的早鳥票嗎？",
          a: "沒有，早鳥一日票（成人 ¥6,500、兒童 ¥4,600）已於 2026 年 11 月 30 日結束。現在最便宜的全山一日票是 ¥8,000 的季初價格；旺季則是兩日票換算每天 ¥8,700。",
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
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "白馬八方尾根纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白馬五龍與 47 纜車票 2026-27" },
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
