import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { fujiQHighlandAdmission, kawaguchikoYamanakakoBusTour, klookEsim } from "../../../../lib/klook-links";
import { mtFujiPanoramicRopewayTicket, kawaguchikoMusicForestTicket, mtFujiMultiAttractionPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/mt-fuji-panoramic-ropeway-tickets) as of 2026-12-24 (task
// jtk-20261225-TR01): same answer, stats, verdict, six sections (closures, hours, price, views, passes, booking)
// with their tables and buttons, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Every figure and date is the English page's, read on mtfujiropeway.jp and the Fujikyu Mt. Fuji Pass page on
// 8 Dec 2026; nothing is added, and the 7–17 Dec 2026 closure is kept as the English page states it.
// Title terms: 河口湖, 富士山全景纜車, 天上山公園, 票價 (gltjp zh-hant, japan.travel tw, bring-you). gltjp zh-hant
// names it 富士山景觀纜車 (富士山全景纜車), the summit 天上山公園, the folktale 咔嚓咔嚓山 and the shop 狸貓茶屋.
// Klook keeps aid=119070 (no spare ad id on 24 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://www.mtfujiropeway.jp/guide/index.html";
const TOP = "https://www.mtfujiropeway.jp/";
const FAQ = "https://www.mtfujiropeway.jp/faq/index.html";
const PASS = "https://bus.fujikyu.co.jp/otoku/mtpass/";
const ROPEWAY_URL = klookFor(mtFujiPanoramicRopewayTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE), label: "在 Klook 查看東京出發河口湖一日遊 →" },
  { href: ROPEWAY_URL, label: "在 Klook 查看纜車來回票 →" },
  { href: klookFor(mtFujiMultiAttractionPass.url, LOCALE), label: "在 Klook 查看 Mt. Fuji Pass（巴士與電車）→" },
  { href: klookFor(klookEsim.url, LOCALE), label: "在 Klook 查看日本 eSIM →" },
];

export default function ZhTwMtFujiPanoramicRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富士山全景纜車"
      title="河口湖富士山全景纜車票價 2026：天上山公園運行時間與停駛日期"
      description="河口湖富士山全景纜車（天上山公園）票價：成人來回 ¥1,200、單程 ¥800；2026 年 12 月 7～17 日停駛，冬季最後一班上行 16:20。"
      h1={<>河口湖富士山全景纜車票價 2026：{" "}<br />天上山公園運行時間與停駛日期</>}
      subtitle="河口湖畔咔嚓咔嚓山的纜車：2026 年 11 月 1 日起的票價、12 月檢修停駛、冬季最後班次，以及 Mt. Fuji Pass 是否包含纜車。"
      badges={[`${CHECKED} 確認`, "2026 年 12 月 7～17 日停駛", "河口湖"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富士山全景纜車（富士山パノラマロープウェイ，又稱富士山景觀纜車、咔嚓咔嚓山纜車）自 2026 年 11 月 1 日起，
            <strong>成人來回 ¥1,200、單程 ¥800</strong>（兒童 ¥600、¥400）。<strong>2026 年 12 月 7 日至 17 日因年度檢修停駛</strong>；12 月 1 日至 2 月 28 日最後一班上行為 16:20、最後一班下行為 16:40。
          </p>
          <p className={styles.bodyText}>
            檢修期間以外每天運行，年末年始也照常運行，每 5～10 分鐘一班；遇到下雪、結冰或強風，可能延後運行或停駛。搭乘 3 分鐘即可抵達天上山（咔嚓咔嚓山）山頂天上山公園海拔 1,075 m 的觀景台。{CHECKED}於
            <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>官方網站</a>確認。
          </p>
        </>
      }
      main={{ href: ROPEWAY_URL, label: "在 Klook 查看纜車票 →" }}
      stats={[
        { label: "來回（成人）", value: "¥1,200" },
        { label: "單程（成人）", value: "¥800" },
        { label: "停駛", value: "2026 年 12 月 7～17 日" },
        { label: "冬季最後一班上行", value: "16:20" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>12 月 18 日起請選晴天前往，並在 16:20 前搭上上行纜車；Mt. Fuji Pass 不含纜車，請購買來回票（¥1,200）或套票。
        </>
      }
      sections={[
        {
          label: "停駛",
          title: "富士山全景纜車 12 月會停駛嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              會。2026 年 12 月 7 日至 17 日（預定，共 11 天）進行年度檢修與設備更新，山頂的茶屋與鞦韆也同樣暫停。12 月 18 日恢復運行，年末年始照常運行。
            </p>
          ),
          table: {
            head: ["日期（2026-27 冬季）", "狀態", "說明"],
            rows: [
              ["重點", "僅 2026 年 12 月 7～17 日停駛", "其他日子每天運行，年末年始也運行"],
              ["2026 年 12 月 7 日（一）～17 日（四）", "停駛", "年度檢修與設備更新；狸貓茶屋、御利益廣場與鞦韆也暫停"],
              ["2026 年 12 月 18 日～2027 年 2 月 28 日", "運行", "冬季最後班次：上行 16:20、下行 16:40"],
              ["12 月 31 日～1 月 3 日", "運行", "年末年始不停駛"],
              ["下雪或結冰的日子", "延後運行或全天停駛", "以除雪與除冰作業優先"],
              ["強風、打雷", "不經預告即停駛", "可能需要步行下山"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>官方公告（mtfujiropeway.jp）</a>與
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>官方常見問題</a>。2026-27 冬季沒有公布其他停駛日期。
              </>
            ),
          },
        },
        {
          label: "運行時間",
          title: "冬季纜車最後一班是幾點？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              12 月 1 日至 2 月 28 日最後一班上行為 16:20、最後一班下行為 16:40；其他月份為 17:00 與 17:20。營運公司沒有公布固定的首班時間，天候不佳時最後一班可能提前。
            </p>
          ),
          table: {
            head: ["月份", "最後一班上行", "最後一班下行"],
            rows: [
              ["重點：12 月～2 月", "16:20", "16:40"],
              ["12 月（2026 年 12 月 7～17 日除外）", "16:20", "16:40"],
              ["1 月～2 月", "16:20", "16:40"],
              ["3 月～11 月", "17:00", "17:20"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>官方常見問題（mtfujiropeway.jp/faq/）</a>。纜車每 5～10 分鐘一班，不需預約。首班時間公布在
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>官網首頁</a>。
              </>
            ),
          },
        },
        {
          label: "票價",
          title: "富士山全景纜車票價是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026 年 11 月 1 日起，成人（國中以上）來回 ¥1,200，小學生 ¥600。與遊覽船、周遊巴士或富士急行線組合的套票，2 天內有效。
            </p>
          ),
          table: {
            head: ["票種", "成人", "兒童"],
            rows: [
              ["重點：來回（多數遊客）", "¥1,200", "¥600"],
              ["單程", "¥800", "¥400"],
              ["來回，身心障礙優惠", "¥600", "¥300"],
              ["小型犬或中型犬，來回", "¥600", "—"],
              ["纜車＋遊覽船套票（2 天）", "¥1,700", "¥850"],
              ["纜車＋大石公園接駁車套票（2 天，限線上）", "¥2,500", "¥1,500"],
              ["富士急 Rail & Rope 優惠券（2 天，限線上）", "¥2,700", "¥1,350"],
              ["河口湖周遊套票，含巴士（2 天）", "¥3,300", "¥1,650"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>官方票價（mtfujiropeway.jp/guide/）</a>。售票處可使用信用卡、交通 IC 卡與微信支付。Klook 以自訂價格販售來回票。
              </>
            ),
          },
          ctas: bookCtas,
        },
        {
          label: "景觀",
          title: "冬天從山頂看得到富士山嗎？",
          body: (
            <p className={styles.bodyText}>
              冬季是比較好的季節：營運公司的常見問題表示，冬季雨雪較少，看到富士山的機率較高。海拔 1,075 m 的觀景台可眺望富士山與整個河口湖，晴天時還能看到南阿爾卑斯山。結霜後觀景台與階梯可能結冰，氣溫比東京低約 2～3°C。上山前，請先查看
              <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>官網的 4K 即時影像</a>。
            </p>
          ),
        },
        {
          label: "周遊卡",
          title: "Mt. Fuji Pass 包含纜車嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                不包含。<Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>（成人 1 日 ¥7,500、2 日 ¥10,200、3 日 ¥12,400）可搭乘富士急的巴士與電車，富士急手冊列出的 20 處設施不含纜車。纜車本身的組合票是「富士急 Rail & Rope 優惠券」：¥2,700 含纜車來回與富士急行線 2 天，限線上購票。
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                最後確認：{CHECKED}。
                <a href={PASS} target="_blank" rel="noopener" style={srcStyle}>Mt. Fuji Pass 官方頁面</a>與手冊；
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>纜車套票</a>。
              </p>
            </>
          ),
        },
        {
          label: "購票",
          title: "該選一日遊、纜車票還是周遊卡？",
          body: (
            <p className={styles.bodyText}>
              不需要預約，在山麓站排隊購票即可。事先購票只是省去在售票處購票的步驟；想把巴士與湖畔景點一次預訂好的人，適合東京出發一日遊；要用兩三天搭巴士遊覽富士五湖的人，適合 Mt. Fuji Pass。從河口湖站到山麓站，步行或搭河口湖周遊巴士約 15 分鐘。
            </p>
          ),
          ctas: bookCtas,
        },
      ]}
      sameDay={{
        heading: "同一天：河口湖周邊",
        intro: "音樂盒美術館位於河口湖周遊巴士路線上，富士急樂園也在富士五湖地區。",
        tours: [
          withKlookLocale(kawaguchikoMusicForestTicket, LOCALE, {
            title: "河口湖音樂盒之森美術館門票",
            desc: "河口湖畔的音樂盒美術館與庭園入場券，可在館內欣賞管風琴演奏",
          }),
          withKlookLocale(fujiQHighlandAdmission, LOCALE, {
            title: "富士急樂園入園券",
            desc: "只入園、不含一日券，適合為了富士山景色與主題區域前往的人",
          }),
          withKlookLocale(mtFujiMultiAttractionPass, LOCALE, {
            title: "Mt. Fuji Pass（1、2 或 3 日）",
            desc: "富士急的外國旅客專用周遊卡：可搭乘富士山周邊的巴士與電車，湖畔景點享入場與折扣優惠",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          規劃行程可參考<Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>東京出發河口湖一日遊</Link>、
          <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>東京出發富士山一日遊（英文）</Link>與
          <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>；若要過夜，
          <Link href="/guides/attractions/mt-fuji-2-day-itinerary" hrefLang="en" style={linkStyle}>富士山兩天一夜行程（英文）</Link>把纜車與大石公園排在第 1 天，
          <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>可看富士山的河口湖旅館（英文）</Link>步行或搭巴士不久即可抵達。附近的遊樂設施請看
          <Link href="/zh-tw/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>富士急樂園門票</Link>。想從其他地方欣賞富士山，
          <Link href="/guides/attractions/mishima-skywalk-tickets" hrefLang="en" style={linkStyle}>三島 Skywalk（英文）</Link>成人 ¥1,100 起，每天開放。
        </p>
      }
      faq={[
        {
          q: "富士山全景纜車 12 月會停駛嗎？",
          a: `只有 2026 年 12 月 7 日至 17 日（預定）因年度檢修與設備更新停駛。12 月 18 日恢復運行，年末年始照常運行；12 月 1 日至 2 月 28 日最後一班上行為 16:20。${CHECKED} 確認。`,
        },
        {
          q: "富士山全景纜車票價是多少？",
          a: `成人來回 ¥1,200、單程 ¥800；兒童 ¥600 與 ¥400。此票價自 2026 年 11 月 1 日起實施。${CHECKED} 確認。`,
        },
        {
          q: "纜車最後一班是幾點？",
          a: "12 月 1 日至 2 月 28 日最後一班上行為 16:20、下行為 16:40；3 月至 11 月為 17:00 與 17:20。天候不佳時最後一班可能提前。",
        },
        {
          q: "冬天從山頂看得到富士山嗎？",
          a: "冬季的機會最大：營運公司表示冬季降水較少，從海拔 1,075 m 的觀景台較常看到富士山。官網提供觀景台的即時影像。",
        },
        {
          q: "Mt. Fuji Pass 包含纜車嗎？",
          a: "不包含。Mt. Fuji Pass 可搭乘富士急的巴士與電車，適用設施中沒有纜車。富士急 Rail & Rope 優惠券（¥2,700，限線上）含纜車來回與富士急行線 2 天。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日遊" },
        { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "富士山兩天一夜行程（英文）" },
        { href: "/zh-tw/guides/attractions/fuji-q-highland-tickets", title: "富士急樂園門票" },
        { href: "/guides/transport/mt-fuji-pass", title: "Mt. Fuji Pass（英文）" },
        { href: "/guides/attractions/kawaguchiko-music-forest-museum-tickets", title: "河口湖音樂盒之森美術館（英文）" },
      ]}
      banner={{
        title: "從咔嚓咔嚓山眺望富士山",
        desc: "富士山全景纜車來回票。",
        label: "查看纜車票 →",
      }}
    />
  );
}
