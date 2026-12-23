import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hirakataParkTicket, kyotoRailwayMuseumTicket, kidsPlazaOsakaTicket, nifrelTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hirakata-park-tickets) as of 2026-12-23
// (task jtk-20261224-TR01): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// hirakatapark.co.jp/information/calendar/ on 28 Nov 2026; nothing is added. Title terms: 枚方公園,
// 門票, 遊樂園, 京阪 (keihan.co.jp/travel/tw, osaka-info tw, gltjp zh-hant, hk.trip.com). Keihan's
// Traditional Chinese pages call the park 枚方遊樂園 (named once in the answer), the railway 京阪電車,
// the station 枚方公園車站, and write 自由乘坐 for unlimited rides.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hirakata-park-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.hirakatapark.co.jp/information/calendar/";
const HOURS = "https://www.hirakatapark.co.jp/information/calendar/";
const TICKET_URL = klookFor(hirakataParkTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwHirakataParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="枚方公園門票"
      title="枚方公園門票 2026：遊樂園 Free Pass 價格與營業時間"
      description="枚方公園（枚方遊樂園）門票：入園券線上 ¥1,900，成人入園＋Free Pass ¥5,300。京阪電車沿線遊樂園的 12 月營業時間、休園日與交通。"
      h1="枚方公園門票 2026：京阪沿線遊樂園 Free Pass 價格與營業時間"
      subtitle="大阪與京都之間京阪電車沿線的遊樂園：入園券與 Free Pass 的價格、12 月營業日曆與交通方式。"
      badges={[`${CHECKED}確認`, "含遊樂設施 ¥5,300", "京阪電車"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            枚方公園（京阪官方中文名稱為「枚方遊樂園」，日文：ひらかたパーク）的入園券與遊樂設施分開販售。<strong>成人入園＋Free Pass（遊樂設施自由搭乘）線上購票 ¥5,300</strong>（現場購票 ¥5,400）；只買入園券線上 ¥1,900、現場 ¥2,000。小學生含 Free Pass ¥4,500，2 歲以上的幼兒 ¥3,200。
          </p>
          <p className={styles.bodyText}>
            冬季並非每天營業：2026 年 12 月 1～4 日、7～11 日與 17 日休園，週末及 12 月 19 日起營業時間為 10:00～20:00。遊樂園就在京阪電車枚方公園車站旁。Klook 有販售入園門票。枚方公園資訊於{CHECKED}確認。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看枚方公園門票 →" }}
      stats={[
        { label: "入園＋Free Pass", value: "線上 ¥5,300" },
        { label: "僅入園", value: "線上 ¥1,900" },
        { label: "幼兒（2 歲以上）", value: "含 Free Pass ¥3,200" },
        { label: "車站", value: "枚方公園車站" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>如果打算搭乘好幾項遊樂設施，建議購買入園＋Free Pass；12 月有許多平日是休園日，出發前請先確認營業日曆。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "枚方公園門票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              線上價格為 Asoview 與 KKday 的售價，現場購票貴 ¥100。成人指國中生以上，幼兒指 2 歲至入學前。搭乘遊樂設施需要 Free Pass 或單次搭乘券。點燈活動舉辦日 16:00 起入園的門票（入園＋夜間 Free Pass）線上 ¥3,900、現場 ¥4,300。
            </p>
          ),
          table: {
            head: ["票種", "成人", "小學生", "幼兒（2 歲以上）"],
            rows: [
              ["入園＋Free Pass（線上）", "¥5,300", "¥4,500", "¥3,200"],
              ["入園＋Free Pass（現場）", "¥5,400", "¥4,600", "¥3,300"],
              ["僅入園（線上）", "¥1,900", "¥1,100", "¥1,100"],
              ["僅入園（現場）", "¥2,000", "¥1,200", "¥1,200"],
              ["入園＋冬季嘉年華（線上）", "¥2,600", "¥1,800", "¥1,800"],
            ],
            note: (
              <>
                官方價格，{CHECKED}確認。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 依自家售價販售入園門票，購買前請確認方案是否包含 Free Pass。
              </>
            ),
          },
        },
        {
          label: "營業時間與交通",
          title: "枚方公園 12 月什麼時候營業？怎麼去？",
          body: (
            <p className={styles.bodyText}>
              2026 年 12 月 1～4 日、7～11 日與 17 日休園。12 月 5～6 日、12～13 日、19～23 日及 26～30 日營業 10:00～20:00，24 日與 25 日 10:00～21:00，14～16 日、18 日與 31 日 10:00～17:00。2027 年 1 月 1 日休園。遊樂園就在大阪與京都之間京阪電車的枚方公園車站旁。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方營業日曆</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買枚方公園門票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：搭京阪電車遊大阪與京都",
        intro: "枚方位於兩座城市之間，同一天可以再安排京都或大阪的博物館。",
        tours: [
          withKlookLocale(kyotoRailwayMuseumTicket, LOCALE, {
            title: "京都鐵道博物館門票",
            desc: "JR 西日本的鐵道博物館，位於梅小路公園內，距京都站一站",
          }),
          withKlookLocale(kidsPlazaOsakaTicket, LOCALE, {
            title: "Kids Plaza Osaka 兒童博物館門票",
            desc: "位於大阪扇町、可以動手體驗的兒童博物館",
          }),
          withKlookLocale(nifrelTicket, LOCALE, {
            title: "NIFREL 電子門票",
            desc: "海遊館位於 EXPOCITY 的「活的博物館」，可以看到魚類、鳥類與哺乳類，入園時掃描 QR Code",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          其他行程請參考<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>大阪必去景點（英文）</Link>、
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪與京都三日行程（英文）</Link>與
          <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪三日行程（英文）</Link>。帶小孩同行可參考
          <Link href="/guides/attractions/kids-plaza-osaka-tickets" hrefLang="en" style={linkStyle}>Kids Plaza Osaka（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "枚方公園門票多少錢？",
          a: `成人入園＋Free Pass 線上 ¥5,300、現場 ¥5,400；僅入園線上 ¥1,900、現場 ¥2,000。${CHECKED}確認。`,
        },
        {
          q: "枚方公園每天都營業嗎？",
          a: "不是。2026 年 12 月 1～4 日、7～11 日、17 日以及 2027 年 1 月 1 日休園，出發前請先確認官方營業日曆。",
        },
        {
          q: "營業時間是幾點？",
          a: "依日期而定：12 月大部分週末與假日為 10:00～20:00，部分平日為 10:00～17:00，2026 年 12 月 24 日與 25 日為 10:00～21:00。",
        },
        {
          q: "怎麼去枚方公園？",
          a: "搭乘京阪本線到枚方公園車站，遊樂園就在車站旁。",
        },
        {
          q: "小孩需要買票嗎？",
          a: "需要，2 歲起就要購票。2 歲至入學前的幼兒線上購買入園＋Free Pass 為 ¥3,200，小學生為 ¥4,500。",
        },
      ]}
      related={[
        { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景點（英文）" },
        { href: "/guides/attractions/kids-plaza-osaka-tickets", title: "Kids Plaza Osaka 門票（英文）" },
        { href: "/guides/attractions/kyoto-railway-museum-tickets", title: "京都鐵道博物館門票（英文）" },
        { href: "/guides/attractions/nifrel-osaka-tickets", title: "NIFREL 門票（英文）" },
      ]}
      banner={{
        title: "大阪與京都之間的遊樂園",
        desc: "枚方公園入園門票。",
        label: "查看枚方公園門票 →",
      }}
    />
  );
}
