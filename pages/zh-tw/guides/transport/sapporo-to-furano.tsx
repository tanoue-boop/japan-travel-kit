import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  furanoBieiWinterDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket } from "../../../../lib/klook-links-a35";
import { furanoBieiWinterIlluminationTour } from "../../../../lib/klook-links-winter-hokkaido";
import { furanoHotelsUrl, furanoResortShuttleBus } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/transport/sapporo-to-furano) as of 2026-12-21 (task
// jtk-20261221-TR02): same answer, stats, four sections, four tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's (Chuo Bus
// winter timetable read 15 Dec 2026, JR Hokkaido read 9 Dec 2026); nothing is added. Title term:
// 札幌到富良野 交通 (Taiwan / Hong Kong). Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/sapporo-to-furano";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-15", LOCALE);
const BUS_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_WINTER_ROUTE_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html";
const JRH_FARE_PDF = "https://www.jrhokkaido.co.jp/fare/pdf/02.pdf";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const TOMAMU_BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const SHUTTLE_URL = klookFor(furanoResortShuttleBus.url, LOCALE);
const AREA_PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ILLUMINATION_TOUR_URL = klookFor(furanoBieiWinterIlluminationTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(furanoBieiWinterDayTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwSapporoToFuranoPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="札幌到富良野 交通"
      title="札幌到富良野 交通 2026-27：巴士、JR 與冬天滑雪巴士"
      description="札幌到富良野 交通：JR 經瀧川約 2 小時；中央巴士高速富良野號 3 小時 ¥2,700，冬天每天 6 班。另比較冬天滑雪巴士與一日遊。"
      h1={<>札幌到富良野 交通 2026-27：<br />巴士、JR 與冬天滑雪巴士</>}
      subtitle="冬季從札幌前往富良野的所有交通方式：經瀧川或旭川的 JR、高速巴士、滑雪巴士與一日遊，車程與票價皆以營運公司公布的資料為準。"
      badges={[`${CHECKED} 確認`, "巴士 ¥2,700 · 3 小時", "JR 約 2 小時"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            從<strong>札幌到富良野</strong>，搭乘 JR <strong>經瀧川轉車，車程約 2 小時</strong>（搭特急紫丁香號（Lilac）或神威號到瀧川，再轉乘普通列車；含指定席費用約 ¥4,760），經旭川約 2 小時 45 分（¥6,760，即 JR 北海道公布的來回票價 ¥13,520 的一半）。北海道中央巴士（Chuo Bus）的<strong>高速富良野號</strong>冬季時刻表每天從札幌車站發車 6 班，到富良野車站<strong>車程 3 小時，票價 ¥2,700</strong>，不必預約，下車時付款即可。
          </p>
          <p className={styles.bodyText}>
            僅在夏季行駛的富良野薰衣草特急（Furano Lavender Express）冬季停駛，滑雪客改搭直達巴士：從新千歲機場到富良野、需預約的北海道 Resort Liner（¥6,000，2026 年 12 月 1 日至 2027 年 3 月 30 日每天行駛），以及從札幌飯店出發、含纜車票的滑雪巴士。以上為營運公司的資料，{CHECKED}確認。
          </p>
        </>
      }
      main={{ href: SHUTTLE_URL, label: "在 Klook 查看札幌／機場 → 富良野滑雪巴士 →" }}
      stats={[
        { label: "最便宜", value: "高速巴士，¥2,700，3 小時" },
        { label: "最快", value: "JR 經瀧川，約 2 小時" },
        { label: "鐵路周遊券", value: "區域周遊券 ¥11,000／4 天" },
        { label: "從機場直接去滑雪", value: "Resort Liner ¥6,000" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>未持有 JR 周遊券的旅客可搭乘高速巴士，票價不到 JR 車資的一半，車程約多 1 小時。持有札幌-富良野區域鐵路周遊券或北海道鐵路周遊券，就搭經瀧川的 JR。若攜帶滑雪裝備，請預約停靠度假村飯店的滑雪巴士。
        </>
      }
      sections={[
        {
          label: "比較",
          title: "從札幌到富良野怎麼去？",
          stay22: "furano",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>想省錢就搭中央巴士的高速巴士，想省時間就搭經瀧川的 JR。</strong>{" "}
              巴士 ¥2,700，不必轉車；搭乘 JR 需轉車一次，全程約 2 小時，沒有周遊券的話比巴士貴。兩種交通工具冬季皆正常行駛。
            </p>
          ),
          table: {
            head: ["方式", "時間", "票價（成人，單程）", "班次", "冬天"],
            rows: [
              ["結論", "最快 → JR 經瀧川（約 2 小時）", "最便宜 → 高速巴士（¥2,700）", "班次最多 → 巴士（每天 6 班）", "薰衣草特急只在夏季行駛"],
              ["中央巴士高速富良野號（札幌車站 → 富良野車站）", "3 小時（8:50 → 11:50，12 月 11 日起冬季時刻表）", "¥2,700（來回 ¥5,100）；下車付款，可用 IC 卡", "每天 6 班，8:50 至 17:20", "行駛，不必預約"],
              ["JR 經瀧川：紫丁香號／神威號＋根室本線普通列車", "約 2 小時（JR 的冬季路線：富良野 11:20 → 札幌 13:25）", "約 ¥4,760（車資 ¥3,080＋到瀧川的指定席 ¥1,680）", "依普通列車而定，請查 JR 時刻表", "行駛"],
              ["JR 經旭川：紫丁香號／神威號＋富良野線普通列車", "約 2 小時 45 分（札幌 10:00 → 旭川 11:25 → 普通列車）", "¥6,760（JR 北海道：來回 ¥13,520）", "依普通列車而定，請查 JR 時刻表", "行駛"],
              ["富良野薰衣草特急（直達）", "約 2 小時", "¥5,440", "季節行駛", "停駛：只在夏季行駛"],
              ["北海道 Resort Liner（新千歲機場 → 富良野）", "需預約的滑雪巴士，直達度假村飯店", "¥6,000", "2026 年 12 月 1 日至 2027 年 3 月 30 日每日行駛", "只在冬季行駛"],
            ],
            note: (
              <>
                {CHECKED}確認（巴士：{BUS_CHECKED}）。{src(BUS_URL, "中央巴士，高速富良野號時刻表與票價")}；
                {src(JRH_FARE_URL, "JR 北海道，主要路線票價表")}；
                {src(JRH_FURANO_URL, "JR 北海道，富良野與美瑛（經旭川來回 ¥13,520）")}；
                {src(JRH_WINTER_ROUTE_URL, "JR 北海道，冬季富良野路線")}；
                {src(JRH_FARE_PDF, "JR 北海道，車資與特急費用（PDF）")}。JR 北海道未公布經瀧川前往富良野的完整票價：¥3,080 是薰衣草特急票價（¥5,440）扣掉特急費用 ¥2,360 後的札幌-富良野車資，¥1,680 是到瀧川的指定席特急費用。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "富良野滑雪場接駁巴士 →" },
            { href: AREA_PASS_URL, label: "札幌-富良野區域鐵路周遊券（4 天）→" },
            { href: ESIM_URL, label: "方便使用巴士與火車 App 的日本 eSIM →" },
          ],
        },
        {
          label: "巴士",
          title: "札幌到富良野有直達巴士嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>有，中央巴士高速富良野號每天從札幌車站發車 6 班。</strong>依 12 月 11 日起適用的冬季時刻表，8:50 的班次經赤平、蘆別，11:50 抵達富良野車站；末班車 17:20 發車。不必預約：在札幌車站的巴士乘車處上車，下車時付 ¥2,700 或刷 IC 卡即可。車上有廁所和免費 Wi-Fi，大型行李放在行李艙。要去滑雪場飯店而不是市區的話，需預約的滑雪巴士會停靠度假村。
            </p>
          ),
          table: {
            head: ["巴士", "出發", "抵達", "票價", "預約"],
            rows: [
              ["結論：不必預約的是高速富良野號", "札幌車站，每天 6 班", "富良野車站，3 小時", "¥2,700", "無須預約，下車時付款"],
              ["北海道 Resort Liner", "新千歲機場", "富良野滑雪場飯店", "¥6,000", "須事先預約；12 月 1 日至 3 月 30 日每日行駛"],
              ["Powder Belt Liner", "Tomamu", "新富良野王子大飯店／富良野", "¥5,500", "須事先預約；12 月 2 日至 3 月 30 日每日行駛"],
            ],
            note: (
              <>
                {BUS_CHECKED}確認。{src(BUS_URL, "中央巴士，高速富良野號")}；
                {src(TOMAMU_BUS_URL, "星野 TOMAMU 度假村，2026-27 冬季 Resort Liner")}。Resort Liner 的機場票價取自同一天重新確認的<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={{ color: "var(--text-muted)" }}>新千歲機場到札幌</Link>攻略。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "預約富良野滑雪接駁巴士 →" },
            { href: SKI_BUS_URL, label: "札幌 ⇔ 富良野滑雪巴士＋纜車票 →" },
          ],
        },
        {
          label: "鐵路周遊券",
          title: "JR 北海道周遊券可以搭到富良野嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>可以，JR 北海道的兩種周遊券皆可搭乘上述任一條 JR 路線前往富良野，但不能搭巴士。</strong>{" "}
              4 天的札幌-富良野區域鐵路周遊券（事先購買 ¥11,000）比經旭川來回的車資（¥13,520）更便宜，也能搭機場列車；北海道鐵路周遊券（5 天 ¥22,000）只有在周遊券有效期間內還要前往函館或北海道東部時才划算。Tomamu 不在區域周遊券範圍內。是否划算的比較表、兌換櫃檯與巴士的比較，請看{" "}
              <Link href="/zh-tw/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野區域鐵路周遊券</Link>
              與<Link href="/zh-tw/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道鐵路周遊券攻略</Link>。
            </p>
          ),
          table: {
            head: ["車票", "價格（成人）", "可搭札幌 → 富良野嗎？"],
            rows: [
              ["結論：札幌-富良野區域鐵路周遊券，4 天", "事先購買 ¥11,000／車站購買 ¥12,000", "可以，適用兩條 JR 路線，但不適用於巴士"],
              ["北海道鐵路周遊券，5 天", "¥22,000", "可以，適用兩條 JR 路線，但不適用於巴士"],
              ["經旭川的 JR 單程車票", "¥6,760（來回 ¥13,520）", "—"],
              ["高速巴士", "¥2,700", "不需要周遊券"],
            ],
            note: (
              <>
                {CHECKED}確認。{src(JRH_PASS_URL, "JR 北海道，鐵路周遊券")}；
                {src(JRH_FURANO_URL, "JR 北海道，富良野與美瑛")}。
              </>
            ),
          },
          ctas: [
            { href: AREA_PASS_URL, label: "札幌-富良野區域鐵路周遊券 →" },
            { href: RAIL_PASS_URL, label: "北海道鐵路周遊券 →" },
          ],
        },
        {
          label: "一日遊",
          title: "冬天從札幌去富良野一日遊，跟團還是自由行？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>想在一天內遊覽富良野並欣賞美瑛青池夜間點燈，就參加巴士一日遊；只去富良野的話，搭火車即可。</strong>
              <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛一日遊攻略（英文）</Link>比較的巴士行程約 10 至 11.6 小時，單程車程約 2.5 小時，由旅遊業者負責雪地駕駛。搭 JR 的話，依 JR 北海道官方推薦的冬季行程，12:34 抵達中富良野（富田農場）、14:56 抵達富良野，再搭薰衣草巴士到新富良野王子大飯店的森林精靈露台（Ningle Terrace，17 分鐘）；JR 北海道的推薦行程安排在富良野住宿一晚。滑雪的話就搭含纜車票的滑雪巴士；單獨購買滑雪纜車票為 ¥9,000（請看
              <Link href="/zh-tw/guides/attractions/furano-lift-ticket" style={linkStyle}>富良野滑雪場纜車票價格</Link>）。
            </p>
          ),
          table: {
            head: ["方案", "時間", "適合"],
            rows: [
              ["結論：一天玩富良野＋美瑛就參加巴士一日遊", "約 10 至 11.6 小時，點燈行程約 20:30 返回", "青池夜間點燈，不必在雪地開車"],
              ["搭 JR 自由行（JR 北海道冬季路線）", "札幌 10:00 → 中富良野 12:34 → 富良野 14:56", "富田農場與森林精靈露台，在富良野住一晚"],
              ["含纜車票的滑雪巴士", "札幌出發來回", "在富良野滑雪場滑雪一天"],
            ],
            note: (
              <>
                {CHECKED}確認。{src(JRH_WINTER_ROUTE_URL, "JR 北海道，冬季富良野路線")}。行程時間取自富良野與美瑛一日遊攻略（英文）比較的 Klook 行程頁面。
              </>
            ),
          },
          ctas: [
            { href: ILLUMINATION_TOUR_URL, label: "富良野與美瑛冬季點燈一日遊 →" },
            { href: DAY_TOUR_URL, label: "富良野與美瑛冬季一日遊 →" },
            { href: HOTELS_URL, label: "富良野飯店 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "規劃富良野交通時可一併預訂的項目",
        intro: "滑雪巴士、冬季行程、周遊券與住宿，是富良野之旅在 1 月和 2 月最早售罄的部分。",
        tours: [
          withKlookLocale(furanoSkiBusLiftTicket, LOCALE, {
            title: "札幌出發富良野滑雪巴士＋纜車票",
            desc: "往返札幌與富良野的北海道滑雪巴士，滑雪纜車票於巴士上發放",
          }),
          withKlookLocale(furanoBieiWinterIlluminationTour, LOCALE, {
            title: "富良野與美瑛一日遊，冬季點燈路線",
            desc: "從札幌出發約 10 小時。冬季路線前往點燈地點，行程頁面註明可能因天氣或設備因素調整或取消",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 北海道鐵路周遊券",
            desc: "JR 北海道的全島周遊券，有連續使用與彈性使用兩種。從新千歲機場入境、僅在北海道境內旅遊、不前往本州的行程，值得比較這張周遊券的價格",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          還要安排北海道其他地方嗎？
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>
          中有一天沿同一條路線去旭山動物園與美瑛，
          <Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道7天行程</Link>
          內陸地區的行程則安排在富良野住宿。若剛抵達新千歲機場，
          <Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到札幌</Link>
          搭快速 Airport 列車只要 37 分鐘。從富良野可搭 Powder Belt Liner（¥5,500）前往 Tomamu 與
          <Link href="/zh-tw/guides/attractions/tomamu-ice-village" style={linkStyle}>星野 TOMAMU 愛絲冰城（Ice Village）</Link>。
        </p>
      }
      faq={[
        {
          q: "從札幌到富良野怎麼去？",
          a: `搭札幌車站出發的中央巴士高速富良野號（冬天每天 6 班，3 小時，¥2,700，不必預約），或搭 JR：經瀧川約 2 小時（特急到瀧川再轉乘普通列車，約 ¥4,760），經旭川約 2 小時 45 分（¥6,760）。${BUS_CHECKED}確認。`,
        },
        {
          q: "札幌到富良野有直達巴士嗎？",
          a: "有。高速富良野號依冬季時刻表（12 月 11 日起）在 8:50 至 17:20 之間每天從札幌車站開往富良野車站 6 班，車程 3 小時，¥2,700。下車時付款或刷 IC 卡，不必預約。冬天另有需預約的滑雪巴士開往富良野的度假村飯店，包括從新千歲機場出發的北海道 Resort Liner（¥6,000）。",
        },
        {
          q: "JR 北海道周遊券可以搭到富良野嗎？",
          a: "可以。札幌-富良野區域鐵路周遊券（4 日券預先購買價為 ¥11,000）與北海道鐵路周遊券（5 天 ¥22,000）都能搭經瀧川或經旭川的 JR 到富良野，但都不能搭中央巴士。經旭川的 JR 來回一趟就要 ¥13,520，因此光是這一趟來回，區域周遊券就已較划算。",
        },
        {
          q: "富良野薰衣草特急冬天有行駛嗎？",
          a: "沒有。JR 北海道把直達的富良野薰衣草特急（¥5,440）列為只在夏季行駛。12 月到 3 月搭 JR 要經瀧川或旭川轉車一次。",
        },
        {
          q: "冬天從札幌去富良野一日遊值得嗎？",
          a: "參加巴士一日遊或去滑雪的話值得。巴士一日遊約 10 至 11.6 小時，還能看美瑛青池夜間點燈；滑雪巴士附纜車票。搭火車的話，JR 北海道官方推薦的冬季行程安排在富良野住宿一晚。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野區域鐵路周遊券價格 ¥11,000：4 天，冬天划算嗎？" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛一日遊（英文）" },
        { href: "/zh-tw/guides/attractions/furano-lift-ticket", title: "富良野滑雪場纜車票價格 2026-27：一日票、夜間票與巴士" },
        { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "JR 北海道鐵路周遊券 2026：5 日 ¥22,000，價格與是否划算" },
        { href: "/zh-tw/guides/attractions/tomamu-ice-village", title: "星野 TOMAMU 冰之村 2026-27：開放時間、日期與交通攻略" },
      ]}
      banner={{
        title: "冬天從札幌到富良野",
        desc: "搭滑雪巴士直達度假村飯店，或搭不必預約的高速巴士到市區。",
        label: "查看富良野滑雪接駁巴士 →",
      }}
    />
  );
}
