import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { asahiyamaZooWinterDayTour, sapporoTvTowerMoiwaSetTicket } from "../../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../../lib/klook-links-winter-hokkaido";
import { otaruAquariumTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/asahiyama-zoo-day-trip-from-sapporo) as of 2026-12-16 (task
// jtk-20261216-TR01): same answer, stats, two sections, price table, same-day cards, links, five FAQ, related
// cards and banner, in the same order. Every figure is the English page's, read from Asahikawa City's Asahiyama
// Zoo pages on 28 Nov 2026; nothing is added. Title term: 旭山動物園一日遊 (Taiwan / Hong Kong, from the task).
// Klook keeps aid=119070 (no spare ad id on 16 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html";
const CALENDAR = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/event/event.html";
const TOUR_URL = klookFor(asahiyamaBieiHighlightsTour.url, LOCALE);
const WINTER_URL = klookFor(asahiyamaZooWinterDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwAsahiyamaZooDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="旭山動物園一日遊"
      title="旭山動物園一日遊 2026：札幌出發行程、交通與冬季開放時間"
      description="旭山動物園一日遊攻略：門票成人 ¥1,000、國中生以下免費，冬季 10:30–15:30 開放。從札幌搭火車與巴士的交通方式，以及搭配美瑛的札幌出發行程。"
      h1={<>旭山動物園一日遊攻略：<br />札幌出發行程、門票與冬季開放時間</>}
      subtitle="冬天的旭川旭山動物園：門票、較短的冬季開放時間、火車加巴士的交通路線，以及札幌出發的巴士行程。"
      badges={[`${CHECKED} 確認`, "成人 ¥1,000", "北海道"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            旭山動物園（Asahiyama Zoo）門票<strong>成人 ¥1,000</strong>，國中生以下免費入園。冬季開放時間為 <strong>10:30–15:30</strong>（最後入園 15:00），期間為 2026 年 11 月 11 日至 12 月 29 日，以及 2027 年 1 月 2 日至 4 月 7 日；2027 年 2 月 5–7 日夜間開放至 20:30。
          </p>
          <p className={styles.bodyText}>
            自由行的交通方式：從札幌搭 JR 到旭川（約 1 小時 30 分），再從旭川站 6 號乘車處搭巴士（約 40 分鐘）。依 JR 北海道的票價，JR 來回為 ¥10,880；事先購買 ¥11,000 的 4 天{" "}
            <Link href="/zh-tw/guides/transport/sapporo-furano-area-pass" style={linkStyle}>JR 札幌-富良野區域鐵路周遊券</Link>{" "}
            可搭這段來回，也可搭機場列車。更簡單的方式是參加 Klook 的札幌出發巴士行程，一天走完動物園與美瑛青池。旭山動物園官網資料，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "在 Klook 查看札幌出發旭山動物園行程 →" }}
      stats={[
        { label: "成人", value: "¥1,000" },
        { label: "國中生以下", value: "免費" },
        { label: "冬季開放時間", value: "10:30–15:30" },
        { label: "札幌 → 旭川", value: "JR 約 1 小時 30 分" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>動物園冬季每天只開放 5 小時，參加巴士行程就不必自行轉乘公車。請在 Klook 確認所選行程是否包含門票。
        </>
      }
      sections={[
        {
          label: "門票",
          title: "旭山動物園門票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              網路與便利商店只販售 ¥1,000 的成人門票。25 人以上的團體票價為 ¥900。
            </p>
          ),
          table: {
            head: ["票種", "價格"],
            rows: [
              ["成人", "¥1,000"],
              ["國中生以下", "免費"],
              ["年票", "¥1,400"],
            ],
            note: (
              <>
                旭山動物園票價，{CHECKED} 確認。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料</a>。{" "}
                Klook 行程價格以 Klook 頁面為準。
              </>
            ),
          },
        },
        {
          label: "開放時間",
          title: "旭山動物園冬季什麼時候開放？",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              2026 年：11 月 11 日至 12 月 29 日，10:30–15:30。2027 年：1 月 2 日至 4 月 7 日，10:30–15:30，2 月 5–7 日為 10:30–20:30。最後入園時間為閉園前 30 分鐘。{" "}
              <a href={CALENDAR} target="_blank" rel="noopener" style={linkStyle}>開放日曆</a>。
            </p>
          ),
          ctas: [{ href: WINTER_URL, label: "在 Klook 查看冬季旭山動物園行程 →" }],
        },
      ]}
      sameDay={{
        heading: "從札幌出發的其他北海道行程",
        intro: "冬季住在札幌期間可安排的 Klook 行程與門票。",
        tours: [
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出發旭山動物園冬季一日遊",
            desc: "冬季從札幌出發，前往旭山動物園與美瑛丘陵的一日遊，預訂時可選擇四季彩之丘的雪上摩托車體驗",
          }),
          withKlookLocale(otaruAquariumTicket, LOCALE, {
            title: "小樽水族館門票",
            desc: "祝津海岸水族館的門票；水族館可從 JR 小樽站搭巴士前往",
          }),
          withKlookLocale(sapporoTvTowerMoiwaSetTicket, LOCALE, {
            title: "札幌電視塔展望台＋藻岩山空中纜車套票",
            desc: "大通公園一端的觀景台與藻岩山空中纜車的聯票；觀景台位於西 1 丁目，也就是雪祭大通會場 11 個街區雪雕展區的起點",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          其他行程請看<Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>、<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛行程攻略（英文）</Link>、<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>與<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>。另一個從札幌出發的一日遊，請看<Link href="/zh-tw/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日遊</Link>。
        </p>
      }
      faq={[
        {
          q: "旭山動物園門票多少錢？",
          a: `成人 ¥1,000，國中生以下免費入園。${CHECKED} 確認。`,
        },
        {
          q: "旭山動物園冬季開放時間是幾點？",
          a: "2026 年 11 月 11 日至 12 月 29 日與 2027 年 1 月 2 日至 4 月 7 日為 10:30–15:30（最後入園 15:00），2027 年 2 月 5–7 日夜間開放至 20:30。",
        },
        {
          q: "從札幌怎麼去旭山動物園？",
          a: "從札幌搭 JR 到旭川約 1 小時 30 分，再從旭川站 6 號乘車處搭巴士約 40 分鐘。札幌出發的巴士行程可直達動物園。",
        },
        {
          q: "動物園跨年期間有開放嗎？",
          a: "2026 年 12 月 29 日之後休園，2027 年 1 月 2 日重新開園。",
        },
        {
          q: "可以在 Klook 預訂旭山動物園行程嗎？",
          a: "可以。Klook 販售從札幌出發、前往旭山動物園的併團巴士行程，部分行程包含美瑛青池與冬季雪上摩托車選項。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日遊" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛行程攻略（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
        { href: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
      ]}
      banner={{
        title: "雪中的旭山動物園",
        desc: "從札幌前往旭川旭山動物園的巴士行程。",
        label: "查看旭山動物園行程 →",
      }}
    />
  );
}
