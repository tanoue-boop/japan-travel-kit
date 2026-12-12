import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { sapporoFuranoAreaPass, furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { JRH_CHECKED_ISO, JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Traditional Chinese edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task
// jtk-20261213-TR01). Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare, date
// and source is the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare
// page 2 Dec 2026); nothing added and no first-hand claims.
// Title term: 札幌-富良野區域鐵路周遊券 — JR Hokkaido's own Traditional Chinese pass page
// (jrhokkaido.co.jp/global/chinese/ticket/railpass/, read 13 Dec 2026).
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel(JRH_CHECKED_ISO, LOCALE);
const WINTER_CHECKED = dateLabel("2026-12-02", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwSapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="札幌-富良野區域鐵路周遊券"
      title="札幌-富良野區域鐵路周遊券價格 ¥11,000：4 天，冬天划算嗎？"
      description="JR 札幌-富良野區域鐵路周遊券價格：事先購買 4 天 ¥11,000（車站購買 ¥12,000），全年販售。經由旭川的札幌–富良野來回 ¥13,520。"
      h1={<>JR 札幌-富良野區域鐵路周遊券 2026 價格：<br />4 天 ¥11,000，冬天也划算嗎？</>}
      subtitle="在新千歲機場、札幌、小樽、旭川、美瑛、富良野之間搭乘 JR 北海道 4 天的周遊券，並用 JR 北海道自己的票價範例說明什麼行程比較划算。"
      badges={[`${CHECKED} 確認`, "¥11,000，4 天", "外國護照持有人"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            札幌-富良野區域鐵路周遊券在入境前購買為<strong>成人 ¥11,000、兒童（6～11 歲）¥5,500</strong>，在 JR 北海道車站購買為 ¥12,000 與 ¥6,000，可<strong>連續使用 4 天</strong>。適用於新千歲機場、札幌、小樽、旭川、美瑛、富良野之間的 JR 北海道特急、快速與普通列車的普通車廂指定席與自由席。不含 TOMAMU，也不能搭 JR 北海道巴士、札幌地下鐵與路面電車。
          </p>
          <p className={styles.bodyText}>
            依 JR 北海道自己的範例，經由旭川的札幌–富良野來回以一般票價計算為 ¥13,520，所以光是這一趟，¥11,000 的周遊券就比較便宜。周遊券<strong>全年販售、全年可用</strong>，12 月到 3 月也能使用；再加上機場列車來回（單程 ¥1,230），4 天可省下 <strong>¥4,980</strong>。持日本以外護照的旅客都能使用。請在 Klook 或 JR-EAST Train Reservation 購買兌換券，再出示護照領取周遊券。依 JR 北海道周遊券頁面，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看札幌-富良野區域鐵路周遊券 →" }}
      stats={[
        { label: "成人，事先購買／車站購買", value: "¥11,000／¥12,000" },
        { label: "兒童（6～11 歲）", value: "¥5,500／¥6,000" },
        { label: "有效期間", value: "連續 4 天" },
        { label: "比較划算的行程", value: "札幌–富良野來回一趟（¥13,520）" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>只要 4 天內有一趟富良野或美瑛來回就划算，因為這一趟的票價就比周遊券貴。行程還要去函館或北海道東部的話，請改看北海道鐵路周遊券；目的地是登別與小樽的話，對應的是札幌-登別區域鐵路周遊券。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "札幌-富良野區域鐵路周遊券多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              入境前購買，每位成人可省 ¥1,000。事先購買價格適用於向日本以外的旅行社（例如 Klook）購買兌換券，或在 JR-EAST Train Reservation 購票。
            </p>
          ),
          table: {
            head: ["購買方式", "成人", "兒童（6～11 歲）", "天數"],
            rows: [
              ["入境前（旅行社或 JR-EAST Train Reservation）", "¥11,000", "¥5,500", "連續 4 天"],
              ["JR 北海道指定車站", "¥12,000", "¥6,000", "連續 4 天"],
            ],
            note: (
              <>
                JR 北海道周遊券頁面，{CHECKED} 確認。{ext(JRH_PASS_URL, "官方資料來源")}。Klook 以自訂價格販售周遊券，請選擇使用日期查看價格。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "札幌-富良野區域鐵路周遊券划算嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 北海道提供的一個比較範例就足以判斷：經由旭川往返富良野，比周遊券貴 ¥2,520。因此 4 天內其他的移動，例如機場列車、小樽、第二天再去美瑛，都不必另外付費。
            </p>
          ),
          table: {
            head: ["行程", "一般票價", "使用周遊券"],
            rows: [["札幌 ⇔ 富良野來回（經由旭川）", "¥13,520", "¥11,000（事先購買），4 天內其他移動全部包含"]],
            note: <>JR 北海道周遊券頁面上的範例，{CHECKED} 確認。</>,
          },
        },
        {
          label: "冬季",
          title: "冬天札幌到富良野的車票多少錢？周遊券能用嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              經由旭川的札幌–富良野來回以一般票價計算為 ¥13,520，冬天也能用周遊券搭乘，因為 JR 北海道全年販售這張周遊券。直達的富良野薰衣草特快（Furano Lavender Express）在 JR 北海道票價表上只在夏季行駛，所以 12 月到 3 月要經由旭川前往。
            </p>
          ),
          table: {
            head: ["4 天內的行程（成人）", "一般票價", "使用周遊券（事先購買）"],
            rows: [
              ["建議：機場來回 + 札幌–富良野來回", "¥15,980", "¥11,000，省 ¥4,980"],
              ["札幌 ⇔ 富良野來回（經由旭川）", "¥13,520", "¥11,000，省 ¥2,520"],
              ["新千歲機場 ⇔ 札幌，快速 Airport", "單程 ¥1,230", "包含"],
              ["周遊券販售期間", "—", "全年，連續 4 天"],
            ],
            note: (
              <>
                最近確認：2026-12-02。{ext(JRH_PASS_URL, "JR 北海道鐵路周遊券")}與{ext(JRH_FARE_URL, "JR 北海道一般票價")}。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 購買札幌-富良野區域鐵路周遊券 →" }],
        },
        {
          label: "適用範圍",
          title: "札幌-富良野區域鐵路周遊券可以搭什麼？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 北海道列出新千歲機場、札幌、小樽、富良野、美瑛、旭川為周遊券的範圍；TOMAMU 不在範圍內。
            </p>
          ),
          table: {
            head: ["規定", "JR 北海道的說明"],
            rows: [
              ["使用資格", "持日本以外護照的旅客皆可使用。購買或兌換時查驗護照正本，不接受在留卡或護照影本"],
              ["天數", "自選擇的開始日起連續 4 天"],
              ["座位", "範圍內特急、快速與普通列車的普通車廂指定席與自由席。JR 北海道的特急全車皆為指定席，請在上車前取得座位券；車上無法劃位"],
              ["範圍外", "超出區間需另付一般票價與費用"],
              ["不適用", "JR 北海道巴士、札幌路面電車、札幌地下鐵"],
            ],
            note: <>JR 北海道周遊券頁面，{CHECKED} 確認。</>,
          },
        },
        {
          label: "購買方式",
          title: "札幌-富良野區域鐵路周遊券怎麼買？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              共有三種方式，前兩種是較低的價格。
            </p>
          ),
          table: {
            head: ["購買管道", "價格", "之後"],
            rows: [
              ["JR-EAST Train Reservation（線上）", "事先購買價格", "在指定的售票櫃檯出示護照領取，或在新千歲機場站、札幌站可讀取護照的售票機領取"],
              ["日本以外的旅行社（例如 Klook）", "事先購買價格", "電子票或紙本兌換券，在指定的售票櫃檯出示護照兌換"],
              ["JR 北海道指定車站", "車站價格（成人貴 ¥1,000）", "出示護照當場購買"],
            ],
            note: <>JR 北海道周遊券頁面，{CHECKED} 確認。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 購買兌換券 →" }],
        },
      ]}
      sameDay={{
        heading: "同一張周遊券沿線可預訂的行程",
        intro: "從札幌出發、前往周遊券沿線富良野與美瑛、旭川、小樽的導覽行程。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出發富良野、美瑛青池、四季彩之丘一日遊",
            desc: "包含白金青池與四季彩之丘花田的一日遊，行程內含曳引機乘車與薰衣草枕頭手作體驗",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出發旭山動物園冬季一日遊",
            desc: "冬季從札幌前往旭川的動物園與美瑛山丘的一日遊，預訂時可選擇四季彩之丘的雪上摩托車體驗",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "小樽運河遊船 + 印章雕刻體驗",
            desc: "40 分鐘運河遊船搭配印章雕刻體驗，是小樽下午行程中在室內進行的部分",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛行程攻略（英文）</Link>比較了用這張周遊券搭火車與參加巴士一日遊；
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>比較火車與周遊券不能搭的 ¥2,700 高速巴士。
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>與
          <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>說明 4 天周遊券適合放在哪幾天；
          <Link href="/zh-tw/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日遊</Link>也在周遊券範圍內，
          <Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到札幌交通</Link>的機場列車（37 分鐘，¥1,230）也一樣。要去旭川以外更遠的地方，請看
          <Link href="/zh-tw/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道鐵路周遊券攻略</Link>。在富良野，
          <Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={linkStyle}>富良野滑雪場（英文）</Link>2026 年 12 月 5 日至 2027 年 3 月 22 日的成人一日券為 ¥9,000。
        </p>
      }
      faq={[
        {
          q: "札幌-富良野區域鐵路周遊券多少錢？",
          a: `入境前購買為成人 ¥11,000、6～11 歲兒童 ¥5,500；在 JR 北海道車站購買為 ¥12,000 與 ¥6,000。可連續使用 4 天。JR 北海道，${CHECKED} 確認。`,
        },
        {
          q: "札幌-富良野區域鐵路周遊券划算嗎？",
          a: "4 天內有一趟札幌–富良野來回就划算。JR 北海道列出經由旭川的來回一般票價為 ¥13,520，比 ¥11,000 的周遊券貴。",
        },
        {
          q: "冬天可以用札幌-富良野區域鐵路周遊券嗎？",
          a: `可以。JR 北海道全年販售。冬天札幌–富良野經由旭川（來回 ¥13,520），所以光是這一趟，¥11,000 的周遊券就比較划算。JR 北海道，${WINTER_CHECKED} 確認。`,
        },
        {
          q: "札幌-富良野區域鐵路周遊券可以從新千歲機場搭車嗎？",
          a: "可以。JR 北海道將新千歲機場與札幌、小樽、富良野、美瑛、旭川一起列為周遊券的範圍。不能搭 JR 北海道巴士、札幌路面電車與札幌地下鐵。",
        },
        {
          q: "札幌-富良野區域鐵路周遊券可以劃位嗎？",
          a: "可以，包含普通車廂指定席。JR 北海道的特急全車皆為指定席，請在上車前取得座位券。",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 札幌-登別區域鐵路周遊券 2026：價格與是否划算（英文）" },
        { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "JR 北海道鐵路周遊券 2026：價格與是否划算" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛行程（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
      ]}
      banner={{
        title: "搭火車去富良野與美瑛",
        desc: "事先購買價格較低，再到機場或札幌站出示護照領取周遊券。",
        label: "查看札幌-富良野區域鐵路周遊券 →",
      }}
    />
  );
}
