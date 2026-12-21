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
// 21 Dec 2026 (task jtk-20261221-C01, 1st title change): the prefecture's info page re-read by node
// fetch — adult ¥320, 6 to under 18 ¥100, groups ¥250 / ¥80, 65+ free with ID, 16 Oct–end Feb
// 8:00–17:00 (last entry 16:30), early free entry 6:00–7:45 Nov–Feb; no fee change shown. The title
// answers 兼六園門票 / 入場料 / 65歳以上 with the numbers.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/kenrokuen-garden-tickets";
const CHECKED = dateLabel("2026-12-21", LOCALE);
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
      title="兼六園門票 2026：成人 ¥320、65 歲以上免費、冬季 8:00 開園"
      description="兼六園門票成人 ¥320、6～17 歲 ¥100，65 歲以上出示證件免費。10 月 16 日至 2 月底 8:00–17:00，清晨 6:00 起可免費入園。"
      h1="兼六園門票 2026：成人 ¥320、65 歲以上免費、冬季 8:00 開園"
      subtitle="金澤知名庭園兼六園的門票價格、冬季開放時間，以及可免費入園的清晨時段與節日。"
      badges={[`${CHECKED}確認`, "成人 ¥320", "全年無休"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            兼六園的<strong>成人門票（18 歲以上）為 ¥320</strong>，6～17 歲為 ¥100，<strong>65 歲以上</strong>出示護照等年齡證明即可<strong>免費</strong>入園；冬季（10 月 16 日至 2 月底）開放時間為 <strong>8:00–17:00</strong>。此外，12 月 31 日至 1 月 3 日等指定日期開放所有遊客免費入園。
          </p>
          <p className={styles.bodyText}>
            最晚入場時間為 16:30，每天開放。這段期間也可於收費時段開始前，自 6:00 起由兩處入口免費入園。Klook 有販售入園門票。兼六園相關資訊已於{CHECKED}確認。從東京經金澤到大阪，可比較{" "}
            <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券（¥35,000）</Link>是否划算。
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
          <strong>重點整理：</strong>門票價格不高，提前購票主要是為了省去現場排隊買票的時間；如果起得早，7:45 前即可免費參觀庭園。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "兼六園門票多少錢？65 歲以上免費嗎？",
          stay22: "kanazawa",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              團體票價為成人 ¥250、兒童 ¥80。免費入園日包括櫻花季期間的一週、百萬石祭期間、8 月 14～16 日、11 月 3 日，以及 12 月 31 日至 1 月 3 日。時雨亭的茶席費用另計。
            </p>
          ),
          table: {
            head: ["票種", "價格"],
            rows: [
              ["成人（18 歲以上）", "¥320"],
              ["兒童（6～17 歲）", "¥100"],
              ["成人團體票", "¥250"],
              ["兒童團體票", "¥80"],
              ["65 歲以上（出示證件）", "免費"],
            ],
            note: (
              <>
                官方票價，已於{CHECKED}確認。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料來源</a>。{" "}
                在指定免費入園日及清晨免費入園時段，所有遊客皆可免費入園。Klook 販售的門票以平台所列價格為準。
              </>
            ),
          },
        },
        {
          label: "開放時間與入口",
          title: "兼六園的開放時間為何？",
          body: (
            <p className={styles.bodyText}>
              10 月 16 日至 2 月底為 8:00–17:00（最晚入場時間 16:30）；3 月 1 日至 10 月 15 日為 7:00–18:00（最晚入場時間 17:30），每天開放。11 月 1 日至 2 月底的清晨免費入園時段為 6:00–7:45（最晚入場時間 7:30），只能從蓮池門口與隨身坂口進入。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方開放時間</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "透過 Klook 購買兼六園門票 →" }],
        },
      ]}
      sameDay={{
        heading: "金澤與白川鄉順遊推薦",
        intro: "兼六園位於金澤市中心，很適合搭配以下行程一同規劃。",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "VASARA 金澤和服租借",
            desc: "和服或浴衣一日租借，在金澤城與兼六園附近皆設有分店，方便遊客穿著和服遊覽庭園及茶屋",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "金澤出發 白川鄉、五箇山與飛驒高山巴士之旅",
            desc: "從金澤出發，走訪白川鄉、高山老街及五箇山的村落",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR 北陸地區鐵路周遊券（4 日）",
            desc: "4 天內可搭乘敦賀至黑部宇奈月溫泉區間的北陸新幹線自由席，以及福井、石川、富山的 JR 列車",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          完整行程請參考<Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金澤兩日行程（英文）</Link>與
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京搭火車到金澤（英文）</Link>。冬季一日遊可搭乘巴士前往
          <Link href="/zh-tw/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>白川鄉</Link>欣賞冬季點燈；從金澤出發的
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>白川鄉與高山一日遊（英文）</Link>
          行程長達 8～10 小時，由英語導遊帶領；
          持<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陸地區鐵路周遊券（英文）</Link>即可搭乘這一帶的列車。從東京經金澤到大阪的 7 天行程，則可比較
          <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券（JR Pass 北陸拱型，¥35,000）</Link>是否划算。
        </p>
      }
      faq={[
        {
          q: "兼六園門票多少錢？65 歲以上免費嗎？",
          a: `成人（18 歲以上）¥320，6～17 歲 ¥100。65 歲以上出示駕照、護照等公家機關發行的年齡證明即可免費入園（影本亦可）。${CHECKED}確認。`,
        },
        {
          q: "冬季的開放時間為何？",
          a: "10 月 16 日至 2 月底的開放時間為 8:00 至 17:00，最晚入場時間為 16:30。",
        },
        {
          q: "可以免費入園嗎？",
          a: "可以。清晨免費入園時段（11 月至 2 月 6:00 至 7:45，從蓮池門口與隨身坂口進入），以及 12 月 31 日至 1 月 3 日等免費開放日都可免費入園。",
        },
        {
          q: "每天都開放嗎？",
          a: "是的。庭園每天開放，僅時雨亭在年末年始休息。",
        },
        {
          q: "有聯票嗎？",
          a: "有。兼六園官方網站列有「兼六園 Plus One 入園券」（兼六園プラスワン）等聯票。",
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
        desc: "兼六園入園券。",
        label: "查看兼六園門票 →",
      }}
    />
  );
}
