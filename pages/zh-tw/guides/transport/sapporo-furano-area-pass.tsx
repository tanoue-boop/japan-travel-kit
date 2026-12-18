import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { klookEsim, sapporoFuranoAreaPass, furanoBieiBluePondDayTour, furanoBieiIlluminationTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { furanoHotelsUrl } from "../../../../lib/klook-links-hokkaido-winter-2";
import { JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Traditional Chinese edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task
// jtk-20261213-TR01). Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare, date
// and source is the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare
// page 2 Dec 2026); nothing added and no first-hand claims.
// 15 Dec 2026 (task jtk-20261215-R01): body re-synced with the English page (sections, tables, notes, CTAs, map, FAQ, links); title, description, h1 and crumb unchanged.
// Title term: 札幌-富良野區域鐵路周遊券 — JR Hokkaido's own Traditional Chinese pass page
// (jrhokkaido.co.jp/global/chinese/ticket/railpass/, read 13 Dec 2026).
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel("2026-12-15", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/furano.html";
const JRH_COUNTERS_PDF = "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-station.pdf";
const BUS_ASAHIKAWA_URL = "https://www.chuo-bus.co.jp/highway/?t=170&ope=list&o=1";
const BUS_FURANO_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const TOUR_URL = klookFor(furanoBieiIlluminationTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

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
      subtitle="在新千歲機場、札幌、小樽、旭川、美瑛、富良野之間搭乘 JR 北海道 4 天：價格、划算的計算方式、在哪裡兌換，以及不包含哪些交通工具。"
      badges={[`${CHECKED} 確認`, "¥11,000，4 天", "外國護照持有人"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            札幌-富良野區域鐵路周遊券<strong>入境前購買，成人為 ¥11,000</strong>（向日本以外的旅行社購買兌換券，或使用 JR-EAST Train Reservation），<strong>在 JR 北海道車站購買為 ¥12,000</strong>；6～11 歲兒童分別為 ¥5,500 與 ¥6,000。可<strong>連續使用 4 天</strong>，全年販售。以上是 JR 北海道官方價格，{CHECKED} 確認，其他網站上看到的 ¥10,000 等較低價格並不是目前的價格。
          </p>
          <p className={styles.bodyText}>
            經由旭川的札幌–富良野來回一趟，一般票價為 ¥13,520，所以只要一天去富良野與美瑛，周遊券就回本；再加上機場列車來回（單程 ¥1,230），可省下 <strong>¥4,980</strong>。只能在新千歲機場、札幌或旭川站出示護照兌換或購買。周遊券只能搭 JR 列車，不能搭 JR 北海道巴士、札幌地下鐵與路面電車。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看札幌-富良野區域鐵路周遊券 →" }}
      stats={[
        { label: "成人，事先購買／車站購買", value: "¥11,000／¥12,000" },
        { label: "兒童（6～11 歲）", value: "¥5,500／¥6,000" },
        { label: "有效期間", value: "連續 4 天" },
        { label: "回本條件", value: "札幌–富良野來回一趟（¥13,520）" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>只要在 4 天內安排一趟富良野或美瑛的來回行程就划算，因為這一趟的票價就比周遊券貴。行程還要去函館或北海道東部的話，請改看北海道鐵路周遊券；目的地是登別與小樽的話，適用的是札幌-登別區域鐵路周遊券。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "札幌-富良野區域鐵路周遊券 2026 年多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>成人入境前購買 ¥11,000，車站購買 ¥12,000。</strong>較低的價格適用於向日本以外的旅行社（Klook 也是其中之一）購買兌換券，或在 JR-EAST Train Reservation 預訂。冬季價格沒有變動：JR 北海道全年販售這張周遊券。
            </p>
          ),
          table: {
            head: ["購買方式", "成人", "兒童（6～11 歲）", "天數"],
            rows: [
              ["結論：入境前購買只要 ¥11,000", "¥11,000", "¥5,500", "連續 4 天"],
              ["入境前（日本以外的旅行社或 JR-EAST Train Reservation）", "¥11,000", "¥5,500", "連續 4 天"],
              ["新千歲機場、札幌或旭川站", "¥12,000", "¥6,000", "連續 4 天"],
            ],
            note: (
              <>
                最後確認：2026-12-15。{ext(JRH_PASS_URL, "JR 北海道鐵路周遊券")}。JR 北海道註明，在海外購買的兌換券價格可能隨匯率變動。Klook 的周遊券售價由平台自行訂定，請選擇使用日期查看價格。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "富良野、美瑛一日遊用札幌-富良野區域鐵路周遊券划算嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>划算，搭 JR 去富良野與美瑛一天的車資就比周遊券貴。</strong>冬天的路線是札幌 → 旭川 → 美瑛 → 富良野（富良野線），JR 北海道列出這趟來回為 ¥13,520。只去旭川一天（旭山動物園）為 ¥10,880，比周遊券便宜 ¥120，所以還需要再搭一趟機場列車才划算。其他路線與巴士的比較請看<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野的火車與巴士（英文）</Link>。
            </p>
          ),
          table: {
            head: ["4 天內的行程（成人）", "一般票價", "使用周遊券（事先購買 ¥11,000）"],
            rows: [
              ["結論：富良野與美瑛來回一趟就回本", "¥13,520", "省 ¥2,520"],
              ["富良野與美瑛來回 + 新千歲機場 ⇔ 札幌來回", "¥15,980", "省 ¥4,980"],
              ["只有札幌 ⇔ 旭川來回（特急丁香號（Lilac）／神威號（Kamui））", "¥10,880", "多花 ¥120"],
              ["札幌 ⇔ 旭川來回 + 機場來回", "¥13,340", "省 ¥2,340"],
              ["JR 北海道自己的 4 天夏季行程：機場、富良野與美瑛、旭川、小樽", "¥29,270", "省 ¥18,270"],
              ["使用的票價：機場 ⇔ 札幌 ¥1,230；札幌 ⇔ 小樽 ¥800；旭川 ⇔ 美瑛 ¥680；旭川 ⇔ 富良野 ¥1,380（單程）", "—", "全部包含"],
            ],
            note: (
              <>
                最後確認：2026-12-15。{ext(JRH_FURANO_URL, "JR 北海道，富良野與美瑛（經由旭川來回 ¥13,520）")}；{ext(JRH_FARE_URL, "JR 北海道，主要區間票價表")}；{ext(JRH_MODEL_URL, "JR 北海道，推薦 4 天行程（¥29,270）")}。機場票價為自由席；夏季行程使用富良野薰衣草特急（Furano Lavender Express）與指定席。
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  在 Klook 預訂札幌-富良野區域鐵路周遊券 →
                </KlookLink>
                <KlookLink href={TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  或參加札幌出發的富良野與美瑛一日遊 →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                住在沿線就不必一大早出發：住富良野方便去滑雪場與森林精靈陽台（Ningle Terrace），住旭川方便去動物園，也能搭富良野線去美瑛。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={HOTELS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  在 Klook 查看富良野飯店 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  方便查詢列車時刻及劃位的日本 eSIM →
                </KlookLink>
              </div>
              <Stay22Map address="Asahikawa Station, Asahikawa, Japan" label="旭川站" locale={LOCALE} />
            </>
          ),
        },
        {
          label: "兌換",
          title: "札幌-富良野區域鐵路周遊券在哪裡兌換？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>只能在新千歲機場、札幌或旭川站。</strong>請攜帶每位旅客的護照正本（不接受護照影本或在留卡），以及兌換券或 JR-EAST Train Reservation 的預約號碼。機場與札幌站的護照讀取售票機在櫃檯營業時間外也能使用，但不接受紙本兌換券。
            </p>
          ),
          table: {
            head: ["地點", "時間", "可辦理的手續"],
            rows: [
              ["結論：只有新千歲機場、札幌或旭川站", "—", "其他車站都不能兌換或購買這張周遊券"],
              ["新千歲機場站 JR 旅客服務中心（JR Information Desk）", "8:30–19:00", "持兌換券換票、JR-EAST Train Reservation 取票、購買"],
              ["新千歲機場站 護照讀取售票機（1 台，位於 JR 旅客服務中心旁）", "7:00–22:00", "購買、JR-EAST Train Reservation 取票、2026 年 10 月 20 日起開立的日本旅行電子兌換券"],
              ["札幌站 JR 旅客服務中心（JR Information Desk）", "8:30–19:00", "持兌換券換票、JR-EAST Train Reservation 取票、購買"],
              ["札幌站 護照讀取售票機（西通道 2 台、東通道 1 台）", "5:30–23:50（JR-EAST 取票至 23:30）", "與機場的售票機相同"],
              ["旭川站 櫃檯", "9:30–17:30", "持兌換券換票、購買"],
            ],
            note: (
              <>
                最後確認：2026-12-15。{ext(JRH_COUNTERS_PDF, "JR 北海道，周遊券兌換／購買櫃檯（PDF）")}；{ext(JRH_PASS_URL, "JR 北海道，購買方式")}。兌換券自開立日起 3 個月內有效（電子兌換券為 90 天），券上的姓名必須與護照完全一致。售票機不接受紙本兌換券與 JTRweb 電子票。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 購買兌換券 →" }],
        },
        {
          label: "適用範圍",
          title: "可以搭巴士、地下鐵與薰衣草特急嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>富良野薰衣草特急在行駛期間可以搭；巴士、地下鐵與路面電車不行。</strong>周遊券只能搭 JR 列車。直達的薰衣草特急在 JR 北海道票價表上只在夏季行駛，所以 12 月到 3 月是搭特急丁香號或神威號 到旭川，再轉富良野線普通車。
            </p>
          ),
          table: {
            head: ["交通工具", "周遊券可以搭嗎？"],
            rows: [
              ["結論：只能搭範圍內的 JR 列車", "特急、快速與普通列車；普通車廂指定席與自由席"],
              ["富良野薰衣草特急（Furano Lavender Express），札幌 ⇔ 富良野直達", "可以，限行駛期間（僅夏季）"],
              ["特急丁香號／神威號，札幌 ⇔ 旭川（冬季路線）", "可以；全車指定席，請在上車前領取指定席券"],
              ["富良野線普通車，旭川 ⇔ 美瑛 ⇔ 富良野", "可以"],
              ["機場快速列車（Rapid Airport），新千歲機場 ⇔ 札幌 ⇔ 小樽", "可以"],
              ["JR 北海道巴士", "不行（只有北海道鐵路周遊券包含部分 JR 北海道巴士）"],
              ["札幌地下鐵與路面電車", "不行"],
              ["路線公車，例如旭川站 ⇔ 旭山動物園", "不行，需另付車資"],
              ["綠色車廂（Green Car）", "不行，需另付特急費用與綠色車廂費用"],
              ["TOMAMU 站與 ROYCE' Town 站", "範圍外，需另付超出區間的票價"],
            ],
            note: (
              <>
                最後確認：2026-12-15。{ext(JRH_PASS_URL, "JR 北海道鐵路周遊券")}；{ext(JRH_FARE_URL, "JR 北海道票價表（薰衣草特急「Summer only」）")}；{ext(JRH_MODEL_URL, "JR 北海道推薦行程（不含路線巴士）")}。
              </>
            ),
          },
        },
        {
          label: "其他選擇",
          title: "高速巴士比札幌-富良野區域鐵路周遊券便宜嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>如果只安排富良野一日遊，搭巴士比較便宜；若還要去旭川，周遊券比較划算。</strong>中央巴士往富良野來回為 ¥5,100，但再加上往旭川的巴士（來回 ¥4,700）與機場列車來回（¥2,460），合計 ¥12,260，比也包含美瑛與小樽的 ¥11,000 周遊券還貴。兩條巴士路線都不能使用周遊券。
            </p>
          ),
          table: {
            head: ["選項（成人）", "價格", "從札幌出發所需時間", "備註"],
            rows: [
              ["結論：搭 JR 兩天以上選周遊券；只去富良野一天選巴士", "周遊券 ¥11,000 vs 巴士來回 ¥5,100", "—", "周遊券也包含機場列車"],
              ["札幌-富良野區域鐵路周遊券，4 天", "事先購買 ¥11,000／車站 ¥12,000", "JR 經由旭川，到富良野約 2 小時 45 分", "僅限 JR 列車"],
              ["中央巴士 高速富良野號，札幌 ⇔ 富良野", "單程 ¥2,700／來回 ¥5,100", "3 小時（冬季時刻表，每天 6 班）", "下車時付款或使用 IC 卡；不能使用周遊券"],
              ["中央巴士 高速旭川號，札幌 ⇔ 旭川", "單程 ¥2,500／來回 ¥4,700", "冬季約 2 小時 25 分（夏季 2 小時 05 分）", "不能使用周遊券"],
              ["JR 普通車票（經旭川），札幌 ⇔ 富良野", "單程 ¥6,760／來回 ¥13,520", "約 2 小時 45 分", "—"],
              ["北海道鐵路周遊券，5 天", "事先購買 ¥22,000", "—", "JR 北海道全線與部分 JR 北海道巴士"],
            ],
            note: (
              <>
                最後確認：2026-12-15。{ext(BUS_FURANO_URL, "中央巴士 高速富良野號")}；{ext(BUS_ASAHIKAWA_URL, "中央巴士 高速旭川號")}；{ext(JRH_FURANO_URL, "JR 北海道，富良野與美瑛")}；{ext(JRH_PASS_URL, "JR 北海道鐵路周遊券")}。JR 北海道的英文票價與周遊券頁面上，這條路線沒有列出 S 車票（S-Kippu）優惠票。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 查看札幌-富良野區域鐵路周遊券 →" }],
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
            desc: "40 分鐘運河遊船搭配印章雕刻體驗，可安排為小樽下午行程中的室內活動",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野與美瑛行程攻略（英文）</Link>比較了用這張周遊券搭火車與參加巴士一日遊；<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>比較火車與周遊券不能搭的 ¥2,700 高速巴士。<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>與<Link href="/zh-tw/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>說明 如何安排 4 天周遊券的使用日期；<Link href="/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={linkStyle}>旭山動物園一日遊</Link>與<Link href="/zh-tw/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日遊</Link>也在周遊券範圍內，<Link href="/zh-tw/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千歲機場到札幌交通</Link>的機場列車（37 分鐘，¥1,230）也一樣。要去旭川以外更遠的地方，請看<Link href="/zh-tw/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道鐵路周遊券攻略</Link>。在富良野，<Link href="/zh-tw/guides/attractions/furano-lift-ticket" style={linkStyle}>富良野滑雪場</Link>2026 年 12 月 5 日至 2027 年 3 月 22 日的成人一日券為 ¥9,000。
        </p>
      }
      faq={[
        {
          q: "札幌-富良野區域鐵路周遊券 2026 年多少錢？",
          a: `入境前購買為成人 ¥11,000、6～11 歲兒童 ¥5,500；在新千歲機場、札幌或旭川站購買為 ¥12,000 與 ¥6,000。可連續使用 4 天，全年販售。JR 北海道，${CHECKED} 確認。`,
        },
        {
          q: "富良野、美瑛一日遊用札幌-富良野區域鐵路周遊券划算嗎？",
          a: "划算。JR 北海道列出經由旭川（途經美瑛）的札幌–富良野來回一般票價為 ¥13,520，比 ¥11,000 的周遊券貴；再加上機場列車來回，可省 ¥4,980。如果只去富良野一天並搭高速巴士（來回 ¥5,100），巴士比較便宜。",
        },
        {
          q: "札幌-富良野區域鐵路周遊券在哪裡兌換？",
          a: "只能在新千歲機場站或札幌站（JR 旅客服務中心 8:30–19:00，護照讀取售票機 7:00–22:00 與 5:30–23:50），或旭川站（9:30–17:30）。需要每位旅客的護照。",
        },
        {
          q: "札幌-富良野區域鐵路周遊券可以搭巴士、地下鐵與薰衣草特急嗎？",
          a: "可以搭行駛期間的富良野薰衣草特急（僅夏季）與範圍內的 JR 列車，但不能搭 JR 北海道巴士、路線巴士、札幌地下鐵與路面電車。冬天請搭特急丁香號或神威號 到旭川，再轉富良野線普通車。",
        },
        {
          q: "札幌-富良野區域鐵路周遊券可以劃位嗎？",
          a: "可以，包含普通車廂指定席。JR 北海道的特急全車皆為指定席，請在上車前領取指定席券；綠色車廂需另付費用。",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 札幌-登別區域鐵路周遊券 2026：價格與是否划算（英文）" },
        { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "JR 北海道鐵路周遊券 2026：價格與是否划算" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野與美瑛行程（英文）" },
        { href: "/guides/transport/sapporo-to-furano", title: "札幌到富良野：巴士、JR 與冬季行程（英文）" },
      ]}
      banner={{
        title: "搭火車去富良野與美瑛",
        desc: "事先購買價格較低，再到機場或札幌站出示護照領取周遊券。",
        label: "查看札幌-富良野區域鐵路周遊券 →",
      }}
    />
  );
}
