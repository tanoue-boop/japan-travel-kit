import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrHokkaidoRailPass, klookEsim } from "../../../../lib/klook-links";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../../lib/klook-links-winter-hokkaido";
import { tomamuHotelsUrl, tomamuSkiBusLiftTicket } from "../../../../lib/klook-links-a43";
import { tomamuResortShuttleBus, tomamuTheTowerHotelUrl } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/attractions/tomamu-ice-village) as of 2026-12-21 (task
// jtk-20261221-TR01): same answer, stats, four sections, three tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// snowtomamu.jp, hoshinoresorts.com and jrhokkaido.co.jp on 9 Dec 2026; nothing is added. Title term:
// 星野 TOMAMU 冰之村 (Taiwan / Hong Kong; Hoshino Resorts' own Chinese name and the existing 冰之村 wording on
// /zh-tw/guides/attractions/hokkaido-winter-tours). Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tomamu-ice-village";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/icevillage/";
const ACCESS = "https://www.snowtomamu.jp/winter/en/access/";
const HOTEL_ACCESS = "https://hoshinoresorts.com/en/hotels/tomamuthetower/access/";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_TOMAMU_PDF = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf";
const BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const DAY_TOUR_URL = klookFor(lakeShikotsuTomamuIceVillageDayTour.url, LOCALE);
const TOWER_URL = klookFor(tomamuTheTowerHotelUrl, LOCALE);
const HOTELS_URL = klookFor(tomamuHotelsUrl, LOCALE);
const SHUTTLE_URL = klookFor(tomamuResortShuttleBus.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(tomamuSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwTomamuIceVillagePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="星野 TOMAMU 冰之村"
      title="星野 TOMAMU 冰之村 2026-27：開放時間、日期與交通攻略"
      description="星野 TOMAMU 冰之村 2026-27 於 12 月 20 日至 3 月 10 日開放，17:00 至 22:00，當日來訪 ¥600，度假村飯店住客免費。從札幌搭 JR 約 100 分鐘。"
      h1={<>星野 TOMAMU 冰之村 2026-27：<br />開放時間、日期與交通攻略</>}
      subtitle="星野 TOMAMU 度假村的冰之村僅於冬季夜間開放，本篇整理相關旅遊資訊：開放期間、非住宿旅客的入場費、村內設施，以及從札幌及新千歲機場出發的鐵路與巴士交通方式。"
      badges={[`${CHECKED} 確認`, "12 月 20 日至 3 月 10 日", "¥600 · 17:00 至 22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            星野 TOMAMU 度假村的<strong>冰之村（Ice Village）</strong>開放期間為 <strong>2026 年 12 月 20 日至 2027 年 3 月 10 日</strong>（預定），每日 <strong>17:00 至 22:00</strong>，最晚入場 21:30。非住宿旅客也可以入場，入場費 <strong>¥600</strong>（7 歲以上）；Tomamu The Tower 與 RISONARE Tomamu 的住客免費入場（部分方案除外）。
          </p>
          <p className={styles.bodyText}>
            從札幌搭特急十勝號或大空號到 Tomamu 站<strong>約 100 分鐘</strong>（¥5,880，全車指定席）；從新千歲機場在南千歲站轉車，約 90 分鐘（¥4,230）。每班列車抵達後，皆有免費接駁巴士接送至飯店，車程約 5 分鐘。以上為星野集團與 JR 北海道的資訊，{CHECKED}確認。
          </p>
        </>
      }
      main={{ href: DAY_TOUR_URL, label: "在 Klook 查看札幌出發冰之村一日遊 →" }}
      stats={[
        { label: "開放期間", value: "2026 年 12 月 20 日至 2027 年 3 月 10 日" },
        { label: "開放時間", value: "17:00 至 22:00（最晚入場 21:30）" },
        { label: "當日來訪", value: "¥600（7 歲以上）" },
        { label: "從札幌出發", value: "JR 約 100 分鐘，¥5,880" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>建議至少入住一晚。飯店住客免費入場，而從 Tomamu 開往札幌的末班巴士 15:50 就發車，比冰之村開始營業的時間還早。如果只安排從札幌出發、當天往返的夜間行程，請往返都搭乘火車，並在出發前買好回程車票（Tomamu 站沒有售票櫃檯）；也可以預訂以冰之村為最後一站的一日遊行程。
        </>
      }
      sections={[
        {
          label: "開放時間",
          title: "星野 TOMAMU 冰之村什麼時候開放？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>2026 年 12 月 20 日至 2027 年 3 月 10 日，每日 17:00 至 22:00。</strong>開放日期目前為預定，冰屋會隨著結冰進度陸續開放，因此冰之飯店（Ice Hotel）與冰之教堂（Ice Chapel）要到 1 月 20 日才開始開放。星野集團建議旅客向飯店櫃檯或 Tomamu 禮賓服務人員確認當天的開放情況。
            </p>
          ),
          table: {
            head: ["項目", "2026-27"],
            rows: [
              ["結論", "2026 年 12 月 20 日至 2027 年 3 月 10 日，17:00 至 22:00，¥600（度假村內飯店的住客可免費入場）"],
              ["開放期間", "2026 年 12 月 20 日至 2027 年 3 月 10 日（預定）"],
              ["開放時間", "17:00 至 22:00，最晚入場 21:30"],
              ["入場費", "¥600，7 歲以上，含稅"],
              ["飯店住客", "Tomamu The Tower、RISONARE Tomamu 住客免費（部分方案除外）"],
              ["冰之飯店／冰之教堂", "2027 年 1 月 20 日起（分別至 2 月 20 日／2 月 14 日）"],
            ],
            note: (
              <>
                {CHECKED}確認。{src(OFFICIAL, "星野 TOMAMU 度假村，冰之村")}。
              </>
            ),
          },
          ctas: [
            { href: DAY_TOUR_URL, label: "支笏湖＋冰之村一日遊 →" },
          ],
        },
        {
          label: "當日來訪",
          title: "不是飯店住客也能去星野 TOMAMU 冰之村嗎？",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>可以，入場費 ¥600。星野集團表示冰之村開放給住宿旅客與當日入場的遊客。</strong>未滿 7 歲的兒童可免費入場。Tomamu The Tower 與 RISONARE Tomamu 的住客不必付費（部分方案除外），因此，入住度假村一晚是最方便的方式：冰之村 17:00 開始營業，而開往札幌的 Resort Liner 末班巴士 15:50 就發車。入住一晚後，隔天早上步行即可前往滑雪場，請看{" "}
                <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>Tomamu 纜車票價格（英文）</Link>，飯店住客便宜 ¥500。
              </p>
            </>
          ),
          ctas: [
            { href: TOWER_URL, label: "在 Klook 預約 Tomamu The Tower →" },
            { href: HOTELS_URL, label: "在 Klook 查看所有 Tomamu 飯店 →" },
          ],
        },
        {
          label: "交通",
          title: "從札幌或新千歲機場怎麼去 Tomamu？交通攻略",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>搭特急十勝號或大空號：從札幌約 100 分鐘，從機場約 90 分鐘。</strong>全車指定席，Tomamu 站也沒有售票櫃檯，請在出發前買好回程車票（JR-EAST Train Reservation、設有人工售票櫃檯的車站，或 Tomamu The Tower 內僅支援無現金支付的售票機）。Resort Liner 巴士無須轉車，攜帶行李及滑雪裝備也很方便，但須於前一天 18:00 前完成預約；如果某班次在出發前 9 天仍無人預約，該班次就會停駛。
            </p>
          ),
          table: {
            head: ["出發地", "交通方式", "所需時間", "票價（成人單程）"],
            rows: [
              ["結論：札幌", "JR 特急十勝號／大空號，直達", "約 100 分鐘", "¥5,880（指定席）"],
              ["新千歲機場", "搭乘 JR，並於南千歲站轉車", "約 90 分鐘", "¥4,230（指定席）"],
              ["札幌（New Otani Inn）", "Resort Liner 巴士，需預約", "7:50 → 10:50／10:55", "¥7,000"],
              ["新千歲機場", "Resort Liner 巴士，需預約", "10:00 → 12:05", "¥6,000"],
              ["富良野", "Powder Belt Liner 巴士，需預約", "每天，12 月 2 日至 3 月 30 日", "¥5,500"],
              ["Tomamu 站 → 飯店", "免費接駁巴士，配合每班列車的抵達時間發車", "約 5 分鐘", "免費"],
            ],
            note: (
              <>
                {CHECKED}確認。{src(HOTEL_ACCESS, "Tomamu The Tower，交通")}；{src(ACCESS, "星野 TOMAMU 度假村，交通")}；
                {src(JRH_FARE_URL, "JR 北海道，票價表")}（札幌 ¥5,880）；{src(JRH_TOMAMU_PDF, "JR 北海道，Tomamu 站公告")}（機場 ¥4,230）；
                {src(BUS_URL, "2026-27 冬季 Resort Liner")}。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "札幌 ⇔ Tomamu 接駁巴士 →" },
            { href: RAIL_PASS_URL, label: "北海道鐵路周遊券（可搭到 Tomamu）→" },
            { href: ESIM_URL, label: "日本 eSIM →" },
          ],
        },
        {
          label: "村內設施",
          title: "冰之村裡有什麼（冰之飯店、冰酒吧）？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>約有十多座冰屋及各種體驗設施：冰酒吧（Ice Bar）、可供住宿的冰之飯店、冰之教堂、溜冰場與冰滑梯。</strong>入場費已包含村內散步、冰滑梯體驗，以及在指定時段參觀冰之飯店與冰之教堂；飲品、餐點、溜冰鞋租借及住宿均須另外付費。
            </p>
          ),
          table: {
            head: ["設施", "期間（2026-27）", "價格／時間"],
            rows: [
              ["結論：需要事先安排的是冰酒吧與冰之飯店", "酒吧 12 月 20 日起；飯店 1 月 20 日至 2 月 20 日", "飲料 ¥1,500 起；飯店每人每晚 ¥28,000"],
              ["冰酒吧", "2026 年 12 月 20 日起", "以冰杯盛裝的飲料 ¥1,500 起；17:00 至 22:00"],
              ["冰之飯店（住宿）", "2027 年 1 月 20 日至 2 月 20 日", "每人 ¥28,000；21:40 至 8:00；免費參觀 17:00 至 17:20、18:20 至 19:20、20:20 至 21:00"],
              ["冰之下午茶（在冰之飯店內）", "2027 年 1 月 20 日至 2 月 20 日", "每人 ¥7,500，需預約；17:30 或 19:30"],
              ["冰之教堂", "2027 年 1 月 20 日至 2 月 14 日", "參觀 20:30 至 21:55；免費音樂會 20:00 至 20:15"],
              ["冰之餐廳", "2026 年 12 月 20 日起", "冰山馬賽魚湯、冰之起司鍋 ¥1,500"],
              ["溜冰場", "開放期間", "溜冰鞋租借 ¥1,000"],
              ["冰滑梯、冰之兒童圓頂屋、冰之博物館、冰之郵局", "2026 年 12 月 20 日起", "已包含在入場費中／明信片 ¥250 起"],
            ],
            note: (
              <>
                {CHECKED}確認。{src(OFFICIAL, "星野 TOMAMU 度假村，冰之村")}。冰之甜點店、攝影棚與服裝店 12 月 30 日起營業。
              </>
            ),
          },
          ctas: [
            { href: HOTELS_URL, label: "住在 Tomamu（免費入場）→" },
            { href: SKI_BUS_URL, label: "札幌–Tomamu 滑雪巴士＋纜車票 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "搭配冰之村夜間行程一併預訂",
        intro: "包含以冰之村為最後一站的一日遊、可攜帶滑雪裝備的巴士，以及可搭乘火車的周遊券。",
        tours: [
          withKlookLocale(lakeShikotsuTomamuIceVillageDayTour, LOCALE, {
            title: "支笏湖冰濤祭＆星野 TOMAMU 冰之村一日遊",
            desc: "全程 10 小時，從札幌出發，一次走訪冰濤祭與星野 TOMAMU 度假村的冰之村。費用不含冰濤祭門票",
          }),
          withKlookLocale(tomamuSkiBusLiftTicket, LOCALE, {
            title: "札幌–Tomamu 滑雪巴士含纜車票",
            desc: "札幌往返星野 TOMAMU 度假村的滑雪巴士，一日纜車票會在車上發放",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 北海道鐵路周遊券",
            desc: "JR 北海道鐵路周遊券分為連續使用型與自選日期型兩種。如果從新千歲機場入境，且行程只在北海道境內移動、不前往本州，可以比較這張周遊券的價格",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          同一趟旅程也要滑雪嗎？請看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>Tomamu 纜車票價格（英文）</Link>（線上 ¥9,200）。其他冬季夜間活動與一日遊行程，<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>比較了札幌出發的巴士一日遊，<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en" style={linkStyle}>北海道冬季 5 天行程（英文）</Link>說明適合在哪一晚安排度假村住宿，<Link href="/zh-tw/guides/attractions/japan-winter-itinerary" style={linkStyle}>日本冬季自由行</Link>則涵蓋整趟旅程。如果從富良野出發，請看<Link href="/zh-tw/guides/transport/sapporo-to-furano" style={linkStyle}>札幌到富良野交通</Link>與上方的 Powder Belt Liner。
        </p>
      }
      faq={[
        {
          q: "星野 TOMAMU 冰之村什麼時候開放？",
          a: `2026 年 12 月 20 日至 2027 年 3 月 10 日（預定），每日 17:00 至 22:00，最晚入場 21:30。冰之飯店與冰之教堂 2027 年 1 月 20 日起開放。${CHECKED}確認。`,
        },
        {
          q: "不是飯店住客也能去星野 TOMAMU 冰之村嗎？",
          a: "可以。當日來訪的入場費為 ¥600（7 歲以上，含稅）。Tomamu The Tower 與 RISONARE Tomamu 的住客免費入場，部分方案除外。",
        },
        {
          q: "從札幌怎麼去 Tomamu？",
          a: "搭特急十勝號或大空號，約 100 分鐘，含指定席 ¥5,880。全車指定席，Tomamu 站沒有售票櫃檯，請事先買好回程車票。從車站到飯店搭免費接駁巴士約 5 分鐘。需預約的 Resort Liner 巴士 7:50 從札幌發車（¥7,000）。",
        },
        {
          q: "可以住在 Tomamu 的冰之飯店嗎？",
          a: "可以，2027 年 1 月 20 日至 2 月 20 日，每人每晚 ¥28,000（21:40 至 8:00，提供防寒睡袋）。指定時段可免費參觀冰之飯店。",
        },
        {
          q: "可以從札幌當天往返冰之村嗎？",
          a: "可以，往返搭乘火車或參加一日遊。從 Tomamu 開往札幌的 Resort Liner 末班巴士 15:50 發車，比冰之村開始營業的 17:00 還早，因此，如果要晚上參觀冰之村，就不能搭乘這班巴士。Klook 有從札幌出發、包含支笏湖及冰之村的一日遊行程。",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "Tomamu 纜車票價格 2026-27（英文）" },
        { href: "/zh-tw/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日遊 2026-27：札幌出發旭山動物園、美瑛青池、小樽行程比較" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "北海道冬季 5 天行程（英文）" },
        { href: "/zh-tw/guides/transport/sapporo-to-furano", title: "札幌到富良野 交通 2026-27：巴士、JR 與冬天滑雪巴士" },
      ]}
      banner={{
        title: "在 Tomamu 度過冬季夜晚",
        desc: "住在度假村，就能免費入場冰之村，走路很快就到。",
        label: "查看冰之村一日遊 →",
      }}
    />
  );
}
