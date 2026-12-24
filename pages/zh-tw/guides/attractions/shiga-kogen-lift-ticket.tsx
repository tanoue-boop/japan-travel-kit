import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket } from "../../../../lib/klook-links-a35";
import { shigaKogenLiftTicket, shigaKogenHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/shiga-kogen-lift-ticket) as of 2026-12-24 (task jtk-20261225-TR03):
// same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ, related cards and banner,
// in the same order. Every figure is the English page's (window and online prices re-read 19 Dec 2026 on
// shigakogen-ski.or.jp; Nagaden winter express timetable read 8 Dec 2026). Title terms: 志賀高原 / 滑雪場 / 纜車票 /
// 價格 (princehotels zh-hant, watabi, snowmonkeyresorts zh-hant); area names follow gltjp zh-hant and the official
// traditional-Chinese map (燒額山, 一之瀨, 奧志賀高原).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/shiga-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-19", LOCALE);
const OFFICIAL = "https://www.shigakogen-ski.or.jp/english/ticket/";
const ONLINE = "https://www.shigakogen-ski.or.jp/english/ticket/online.html";
const PURCHASE = "https://www.shigakogen-ski.or.jp/purchase/";
const ACCESS = "https://www.shigakogen-ski.or.jp/access/";
const BUS = "http://www.nagadenbus.co.jp/express/winter/shigakogen/";
const TRIPCOM = tripcomHotelListUrl("yamanouchi", "shiga-kogen-lift-ticket");
const TICKET_URL = klookFor(shigaKogenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ZhTwShigaKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="志賀高原滑雪場纜車票"
      title="志賀高原滑雪場纜車票價格 2026-27：一日 ¥9,500、線上 ¥8,500"
      description="志賀高原滑雪場纜車票價格 2026-27：成人一日票售票處 ¥9,500、線上 ¥8,500，兒童 ¥4,000。一張票可用於全部 18 個滑雪場，雪季初期與春季 ¥7,500。"
      h1={<>志賀高原滑雪場纜車票價格 2026-27：<br />售票處 ¥9,500、線上 ¥8,500</>}
      subtitle="2026-27 雪季在志賀高原滑一天的售票處與線上價格、多日票與雪季初期價格、購票管道，以及從長野前往的交通。"
      badges={[`${CHECKED} 確認`, "售票處 ¥9,500", "線上 ¥8,500", "18 個滑雪場"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>志賀高原（Shiga Kogen）一日纜車票成人在售票處為 ¥9,500，線上購票為 ¥8,500</strong>，便宜 ¥1,000。小學生以下兒童 ¥4,000（線上 ¥3,500），13～18 歲學生 ¥6,500（¥6,000），60 歲以上 ¥8,000（¥7,500）；一張票可搭乘志賀高原全部 18 個滑雪場共 45 座吊椅與纜車。2026-27 雪季為 2026 年 12 月 5 日至 2027 年 5 月 5 日，纜車運行時間 8:30～16:30。
          </p>
          <p className={styles.bodyText}>
            線上纜車票透過 asoview!、WAmazing、官方 LINE 商店（CRAFT）與樂天旅遊販售，再以 QR Code 在 SKIOSK 機台或售票處領取票卡（key ticket）。12 月 5～18 日與 2027 年 4 月 1 日至 5 月 5 日，成人一日票不論售票處或線上都是 ¥7,500。2～10 日票不必連續使用。資料來源：志賀高原索道協會，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看志賀高原纜車票 →" }}
      stats={[
        { label: "一日票，成人（售票處）", value: "¥9,500" },
        { label: "一日票，成人（線上）", value: "¥8,500" },
        { label: "一日票，兒童（售票處）", value: "¥4,000" },
        { label: "雪季初期／春季", value: "¥7,500" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>線上購票每天省 ¥1,000，一張票可用於全部 18 個滑雪場。若停留一週，5 日票（線上 ¥40,500、售票處 ¥45,500）可分散在不連續的日子使用。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "志賀高原纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              全區共通票線上購票比售票處每天便宜 ¥1,000。學生為持學生證的 13～18 歲；兒童為 12 歲以下；60 歲以上須出示證件。每位付費成人可帶 1 名學齡前兒童免費搭乘。票卡不收押金，可以留著下次在線上加值使用。4 小時票只在售票處販售。
            </p>
          ),
          table: {
            head: ["票種", "成人", "學生", "兒童", "60 歲以上"],
            rows: [
              ["最便宜：一日票，線上", "¥8,500", "¥6,000", "¥3,500", "¥7,500"],
              ["2 日票，線上", "¥16,500", "¥11,500", "¥6,500", "¥14,500"],
              ["5 日票，線上", "¥40,500", "¥28,000", "¥15,500", "¥35,500"],
              ["一日票，售票處", "¥9,500", "¥6,500", "¥4,000", "¥8,000"],
              ["2 日票，售票處", "¥18,500", "¥12,500", "¥7,500", "¥15,500"],
              ["3 日票，售票處", "¥27,500", "¥18,500", "¥11,000", "¥23,000"],
              ["5 日票，售票處", "¥45,500", "¥30,500", "¥18,000", "¥38,000"],
              ["4 小時票，僅限售票處", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
              ["一日票，雪季初期／春季（售票處或線上）", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>售票處價格</a>{"、"}
                <a href={ONLINE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>線上價格</a>{"、"}
                <a href={PURCHASE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>線上購票管道</a>。{" "}
                Klook 以自訂價格販售全區共通票。
              </>
            ),
          },
        },
        {
          label: "雪季",
          title: "志賀高原的滑雪季是什麼時候？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季為 2026 年 12 月 5 日至 2027 年 5 月 5 日。雪季初期價格適用於 12 月 5～18 日，春季價格適用於 4 月 1 日至 5 月 5 日，兩者都只能連續使用。纜車運行時間 8:30～16:30，依天氣與滑雪場而異。兒童滑雪日（12 月 20 日、1 月 17 日、2 月 21 日、3 月 21 日、4 月 18 日）兒童一日票免費。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方纜車票頁面</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買志賀高原纜車票 →" }],
        },
        {
          label: "交通",
          title: "怎麼去志賀高原？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              搭北陸新幹線到長野，再從東口搭長電急行巴士直達滑雪場。這班巴士冬季每天行駛，長野站東口是唯一的上車站。{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>長電巴士時刻表</a>。
            </p>
          ),
          table: {
            head: ["出發地", "路線", "所需時間", "票價（成人）"],
            rows: [
              ["東京", "北陸新幹線到長野", "1 小時 19 分鐘", "請查 JR 東日本"],
              ["長野站（東口）", "長電急行巴士到志賀高原山の駅（Yamanoeki）", "約 1 小時 18 分鐘（9:10 → 10:28）", "¥3,000"],
              ["長野站（東口）", "同一班巴士續行到奧志賀高原飯店", "約 1 小時 50 分鐘", "¥3,000"],
              ["長野站", "長野電鐵到湯田中，再轉路線巴士", "在湯田中轉乘", "請查長電"],
            ],
            note: (
              <>
                冬季急行巴士時刻表（2026 年 12 月 5 日至 2027 年 4 月 5 日）：每天 9:10、10:30、11:15、13:10、13:20、14:30、17:05 發車，12 月 19 日起週六加開 8:15。2026 年 12 月 8 日確認。{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方交通頁面</a>。
              </>
            ),
          },
        },
        {
          label: "住宿",
          title: "去志賀高原該住哪裡？",
          stay22: "shigaKogen",
          body: (
            <>
              <p className={styles.bodyText}>
                飯店位於山之內町的雪道旁，分布在一之瀨、燒額山（王子飯店）、奧志賀高原與蓮池一帶。山下的湯田中與澀溫泉離雪猴比較近，但每天都要搭巴士上山。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(shigaKogenHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  在 Klook 查看志賀高原飯店 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  在 Trip.com 比較山之內町飯店 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟行程：雪猴與野澤溫泉",
        intro: "地獄谷的雪猴就在志賀高原下方的同一條路上，野澤溫泉則是北邊相鄰的滑雪場。",
        tours: [
          withKlookLocale(snowMonkeysZenkojiSakeNaganoTour, LOCALE, {
            title: "長野賞雪猴、善光寺與清酒一日遊",
            desc: "從長野站出發的導覽團，適合持 JR 周遊券搭新幹線上來的旅客：不用轉私鐵和巴士就能看雪猴、善光寺並參觀清酒酒廠",
          }),
          withKlookLocale(snowMonkeySukiyakiTourTokyo, LOCALE, {
            title: "東京出發雪猴一日遊（牛肉壽喜燒午餐）",
            desc: "從新宿出發的 12 小時巴士行程，含公苑門票與牛肉壽喜燒午餐。飯山雪屋村（かまくらの里）行程只在約 1 月下旬到 2 月下旬進行",
          }),
          withKlookLocale(nozawaOnsenLiftTicket, LOCALE, {
            title: "野澤溫泉滑雪場一日纜車票",
            desc: "長野縣北部野澤溫泉滑雪場的一日纜車票",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          安排整週行程請看 <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>與{" "}
          <Link href="/guides/attractions/nagano-2-day-itinerary" hrefLang="en" style={linkStyle}>長野兩天行程（英文）</Link>。順路看雪猴請看{" "}
          <Link href="/zh-tw/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>地獄谷野猿公苑一日遊</Link>；相鄰的滑雪場請看{" "}
          <Link href="/guides/attractions/nozawa-onsen-lift-ticket" hrefLang="en" style={linkStyle}>野澤溫泉纜車票價格（英文）</Link>。出發前請看{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 志賀高原纜車票多少錢？",
          a: `全區共通一日票成人在售票處 ¥9,500、線上 ¥8,500；兒童 ¥4,000（線上 ¥3,500），13～18 歲學生 ¥6,500（¥6,000），60 歲以上 ¥8,000（¥7,500）。${CHECKED} 確認。`,
        },
        {
          q: "志賀高原纜車票線上購買比較便宜嗎？",
          a: "是的，成人每天便宜 ¥1,000（¥8,500，售票處為 ¥9,500），可透過 asoview!、WAmazing、官方 LINE 商店與樂天旅遊購票，再以 QR Code 在 SKIOSK 或售票處領取票卡。雪季初期與春季票在售票處和線上價格相同。",
        },
        {
          q: "一張票可以用於整個志賀高原嗎？",
          a: "可以。全區共通票可搭乘志賀高原全部 18 個滑雪場共 45 座吊椅與纜車。",
        },
        {
          q: "多日票必須連續使用嗎？",
          a: "不必。2～10 日票可在 2026-27 雪季內不連續使用。例外是雪季初期票與春季票，只能連續使用。",
        },
        {
          q: "從長野站怎麼去志賀高原？",
          a: "從長野站東口搭長電急行巴士，約 1 小時 18 分鐘到志賀高原山の駅，票價 ¥3,000；冬季自 2026 年 12 月 5 日至 2027 年 4 月 5 日每天行駛。",
        },
      ]}
      related={[
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "野澤溫泉纜車票價格（英文）" },
        { href: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour", title: "地獄谷野猿公苑一日遊" },
        { href: "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket", title: "白馬岩岳纜車票價格" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "暢滑志賀高原全部 18 個滑雪場",
        desc: "全區共通票，出發前先購票。",
        label: "查看志賀高原纜車票 →",
      }}
    />
  );
}
