import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { kiroroLiftPassShuttleFromSapporo, teineNightSkiingTour } from "../../../../lib/klook-links";
import { teineBusLiftTicket, sapporoKokusaiLiftTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/sapporo-teine-lift-ticket) as of 2027-01-03 (task
// jtk-20270103-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Sapporo Teine's
// own page (sapporo-teine.com/snow/lift-time) on 28 Nov 2026; nothing is added. Title term: 札幌手稻滑雪場
// (livejapan.com/zh-tw, fun-japan.jp/tw and /hk) with 纜車票 as on the zh-tw furano and niseko editions.
// Klook keeps aid=119070 (no spare ad id on 3 Jan 2027).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/sapporo-teine-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://sapporo-teine.com/snow/lift-time";
const HOURS = "https://sapporo-teine.com/snow/lift-time";
const BUS_URL = klookFor(teineBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwSapporoTeineLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="札幌手稻滑雪場纜車票"
      title="札幌手稻滑雪場纜車票價格 2026-27：一日票與夜間票"
      description="札幌手稻滑雪場纜車票 2026-27：12 月 19 日起成人一日票售票櫃檯 ¥9,800、線上 ¥8,800，並整理夜間票、兒童票價與巴士。"
      h1={<>札幌手稻滑雪場纜車票價格 2026-27：<br />一日票與夜間票</>}
      subtitle="2026-27 雪季在札幌手稻滑雪一天或一個晚上要花多少錢、售票櫃檯與線上購票的差價，以及從札幌市區出發的巴士＋纜車票套票。"
      badges={[`${CHECKED} 確認`, "線上 ¥8,800", "夜間 16:00–20:00"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            一般雪季（2026 年 12 月 19 日至 2027 年 3 月 7 日）<strong>札幌手稻（Sapporo Teine）成人一日纜車票在售票櫃檯為 ¥9,800，線上購票為 ¥8,800</strong>。65 歲以上與 13–18 歲為 ¥8,500（線上 ¥7,500），4–12 歲兒童為 ¥6,500（線上 ¥5,500）。3 歲以下兒童可免費搭乘纜車。
          </p>
          <p className={styles.bodyText}>
            一日票可使用至夜間滑雪結束為止，16:00–20:00 的夜間票為 ¥3,900（線上 ¥2,900）。手稻位於札幌市內的手稻區。Klook 販售札幌市區出發的來回巴士與纜車票套票。資料來源：札幌手稻官網，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看手稻巴士與纜車票 →" }}
      stats={[
        { label: "一日票（線上）", value: "¥8,800" },
        { label: "一日票（售票櫃檯）", value: "¥9,800" },
        { label: "夜間票（線上）", value: "¥2,900" },
        { label: "兒童 4–12 歲（線上）", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>線上購票每天可省 ¥1,000；沒有開車的話，從市區出發的巴士＋纜車票套票是最簡單的上山方式。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "札幌手稻的纜車票要多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表為一般雪季票價。12 月 19 日以前成人一日票為 ¥9,400（線上 ¥8,400），3 月 8 日至 28 日為 ¥7,600（線上 ¥6,600）。線上購票須先註冊會員；取得的 QR 碼要到高地滑雪中心（Highland Ski Center）4 樓或奧林匹亞滑雪中心（Olympia Ski Center）3 樓的機器兌換成 IC 卡。
            </p>
          ),
          table: {
            head: ["票種（12/19–3/7）", "售票櫃檯", "線上"],
            rows: [
              ["成人一日票", "¥9,800", "¥8,800"],
              ["成人 5 小時票", "¥7,600", "¥6,600"],
              ["成人夜間票", "¥3,900", "¥2,900"],
              ["一日票，65 歲以上／13–18 歲", "¥8,500", "¥7,500"],
              ["一日票，兒童 4–12 歲", "¥6,500", "¥5,500"],
              ["成人 25 小時票", "—", "¥28,500"],
            ],
            note: (
              <>
                官方票價，確認日期：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 販售的巴士＋纜車票套票，價格由 Klook 另行訂定。
              </>
            ),
          },
        },
        {
          label: "開放時間與交通",
          title: "各雪季期間與夜間滑雪時間是什麼時候？",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              雪季初期為開放日至 2026 年 12 月 18 日，一般雪季為 2026 年 12 月 19 日至 2027 年 3 月 7 日，春季滑雪為 2027 年 3 月 8 日至 28 日。夜間票可在 16:00–20:00 使用，一日票可使用至夜間滑雪結束為止。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方行事曆</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 購買手稻套票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：從札幌出發的其他滑雪日",
        intro: "手稻是大型滑雪場中離札幌市區最近的一座；其他滑雪場可以安排在第二天。",
        tours: [
          withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
            title: "喜樂樂 6 小時纜車票＋札幌來回接駁",
            desc: "從札幌出發的喜樂樂粉雪一日遊：滑雪巴士來回與 6 小時纜車票一次購買",
          }),
          withKlookLocale(sapporoKokusaiLiftTicket, LOCALE, {
            title: "札幌國際滑雪場纜車票",
            desc: "札幌國際滑雪場位於札幌市南部、定山溪上方，這是該滑雪場的纜車票",
          }),
          withKlookLocale(teineNightSkiingTour, LOCALE, {
            title: "札幌出發札幌手稻夜間滑雪行程",
            desc: "傍晚到手稻滑雪，含接送、租借與纜車票，適合白天先在市區觀光的旅客",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從市區可前往的其他滑雪場，請看 <Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>札幌滑雪一日遊</Link>。
          其餘行程請參考 <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>、{" "}
          <Link href="/zh-tw/guides/attractions/sapporo-snow-festival-tours" style={linkStyle}>札幌雪祭</Link>與{" "}
          <Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>。出發前請看{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "札幌手稻的纜車票多少錢？",
          a: `2026 年 12 月 19 日至 2027 年 3 月 7 日，成人一日票在售票櫃檯為 ¥9,800，線上購票為 ¥8,800。${CHECKED} 確認。`,
        },
        {
          q: "手稻有夜間滑雪嗎？",
          a: "有。夜間票可在 16:00–20:00 使用，成人在售票櫃檯為 ¥3,900，線上購票為 ¥2,900。",
        },
        {
          q: "線上購買的纜車票怎麼使用？",
          a: "取得 QR 碼後，到高地滑雪中心（4 樓）或奧林匹亞滑雪中心（3 樓）的機器兌換成 IC 卡。",
        },
        {
          q: "兒童可以免費滑雪嗎？",
          a: "3 歲以下兒童可免費搭乘纜車。4–12 歲在一般雪季的一日票於售票櫃檯為 ¥6,500，線上購票為 ¥5,500。",
        },
        {
          q: "手稻在札幌市內嗎？",
          a: "是的。札幌手稻位於札幌市內的手稻區。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日遊" },
        { href: "/guides/attractions/sapporo-kokusai-lift-ticket", title: "札幌國際滑雪場纜車票價格（英文）" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "喜樂樂纜車票價格（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
      ]}
      banner={{
        title: "從札幌市區前往手稻",
        desc: "來回巴士加纜車票。",
        label: "查看手稻套票 →",
      }}
    />
  );
}
