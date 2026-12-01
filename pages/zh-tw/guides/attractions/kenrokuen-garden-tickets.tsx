import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { vasaraKimonoKanazawa, shirakawagoGokayamaKanazawaBusTour } from "../../../../lib/klook-links";
import { kenrokuenGardenTicket, jrHokurikuAreaPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/kenrokuen-garden-tickets) as of 2026-12-01
// (task jtk-20261201-TR03): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// the prefecture's own page (shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html) on
// 28 Nov 2026; nothing is added. Title term: 兼六園門票 — as visitkanazawa.jp/tw and Taiwan
// travel sites (uptogo.com.tw) write it in Google results.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/kenrokuen-garden-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const HOURS = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const TICKET_URL = klookFor(kenrokuenGardenTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwKenrokuenGardenTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="兼六園門票"
      title="兼六園門票 2026：開放時間與免費入園"
      description="兼六園門票成人 ¥320、6～17 歲 ¥100。10 月中旬至 2 月開放時間為 8:00–17:00，另有清晨免費入園與免費開放日。"
      h1="兼六園門票 2026：票價、開放時間與免費入園"
      subtitle="金澤知名庭園兼六園的門票價格、冬季開放時間，以及可免費入園的清晨時段與節日。"
      badges={[`${CHECKED}確認`, "成人 ¥320", "全年無休"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>兼六園門票成人（18 歲以上）¥320</strong>，6～17 歲 ¥100。65 歲以上出示可證明年齡的證件即可免費入園，另有 12 月 31 日至 1 月 3 日等所有人都能免費入園的日子。
          </p>
          <p className={styles.bodyText}>
            10 月 16 日至 2 月底每天 <strong>8:00–17:00</strong> 開放（最後入園 16:30）。這段期間在收費時段開始前，也可從 6:00 起經由兩個入口免費入園。Klook 有販售入園門票。兼六園資訊於{CHECKED}確認。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看兼六園門票 →" }}
      stats={[
        { label: "成人（18 歲以上）", value: "¥320" },
        { label: "6～17 歲", value: "¥100" },
        { label: "冬季開放時間", value: "8:00–17:00" },
        { label: "清晨入園", value: "免費" },
      ]}
      verdict={
        <>
          <strong>重點整理：</strong>門票費用不高，事先購票的好處主要是不用在售票處排隊；早起的話，7:45 前可以免費參觀庭園。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "兼六園門票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              團體票成人 ¥250、兒童 ¥80。免費開放日為櫻花季的一週、百萬石祭、8 月 14～16 日、11 月 3 日，以及 12 月 31 日至 1 月 3 日。時雨亭茶屋另外收費。
            </p>
          ),
          table: {
            head: ["票種", "價格"],
            rows: [
              ["成人（18 歲以上）", "¥320"],
              ["兒童（6～17 歲）", "¥100"],
              ["團體成人", "¥250"],
              ["團體兒童", "¥80"],
              ["65 歲以上（出示證件）", "免費"],
            ],
            note: (
              <>
                官方票價，{CHECKED}確認。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料來源</a>。{" "}
                指定的免費開放日與清晨入園時段，所有人皆可免費入園。Klook 的門票依 Klook 自訂的價格販售。
              </>
            ),
          },
        },
        {
          label: "開放時間與入口",
          title: "兼六園開放時間是幾點？",
          body: (
            <p className={styles.bodyText}>
              10 月 16 日至 2 月底為 8:00–17:00（最後入園 16:30）；3 月 1 日至 10 月 15 日為 7:00–18:00（最後入園 17:30），每天開放。11 月 1 日至 2 月底的清晨免費入園時段為 6:00–7:45（最後入園 7:30），只能從蓮池門口與隨身坂口進入。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方開放時間</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "透過 Klook 購買兼六園門票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：金澤與白川鄉",
        intro: "兼六園位於金澤市中心，很適合與以下行程安排在一起。",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "VASARA 金澤和服租借",
            desc: "一日和服或浴衣租借，金澤城與兼六園附近都有分店，可以穿著和服參觀庭園與茶屋",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "金澤出發 白川鄉、五箇山與飛驒高山巴士之旅",
            desc: "從金澤出發，除了白川鄉與高山老街，也會造訪五箇山的村落",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR 北陸地區鐵路周遊券（4 日）",
            desc: "4 天內可搭乘敦賀至黑部宇奈月溫泉之間北陸新幹線的自由席，以及福井、石川、富山的 JR 路線",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          完整行程請參考<Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金澤兩日行程（英文）</Link>與
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京搭火車到金澤（英文）</Link>。冬季一日遊可搭巴士前往
          <Link href="/zh-tw/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>白川鄉冬季點燈</Link>；從金澤出發的
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>白川鄉與高山一日遊（英文）</Link>
          全程 8～10 小時，附英語導遊；
          <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陸地區鐵路周遊券（英文）</Link>可搭乘這一帶的列車。
        </p>
      }
      faq={[
        {
          q: "兼六園門票多少錢？",
          a: `成人（18 歲以上）¥320，6～17 歲 ¥100。65 歲以上出示證件即可免費入園。${CHECKED}確認。`,
        },
        {
          q: "冬季開放時間是幾點？",
          a: "10 月 16 日至 2 月底為 8:00 至 17:00，最後入園 16:30。",
        },
        {
          q: "可以免費入園嗎？",
          a: "可以。清晨免費入園時段（11 月至 2 月 6:00 至 7:45，從蓮池門口與隨身坂口進入），以及 12 月 31 日至 1 月 3 日等免費開放日都可免費入園。",
        },
        {
          q: "每天都開放嗎？",
          a: "是的。庭園每天開放，只有時雨亭茶屋在年末年始休息。",
        },
        {
          q: "有聯票嗎？",
          a: "有。兼六園官方列出兼六園 Plus One 入園券（兼六園プラスワン）等聯票。",
        },
      ]}
      related={[
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金澤兩日行程（英文）" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤交通（英文）" },
        { href: "/zh-tw/guides/attractions/shirakawago-winter-light-up", title: "白川鄉冬季點燈" },
        { href: "/guides/transport/hokuriku-area-pass", title: "北陸地區鐵路周遊券（英文）" },
      ]}
      banner={{
        title: "金澤名園兼六園",
        desc: "兼六園入園門票。",
        label: "查看兼六園門票 →",
      }}
    />
  );
}
