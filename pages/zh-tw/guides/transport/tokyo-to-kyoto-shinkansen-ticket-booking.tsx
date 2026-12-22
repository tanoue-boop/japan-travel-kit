import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  TK_FARES_CHECKED,
  TokyoKyotoBuyButtons,
  TokyoKyotoPeakDates,
  TokyoKyotoSeatFares,
} from "../../../../components/TokyoKyotoShinkansenFares";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";

// Mirrors /guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking (task jtk-20261217-TR01):
// same sections, tables, FAQ (5) and Japan Bullet Train buttons in the same order. Every fare,
// time, date and source is the English page's. Title term: 東京到京都 新幹線 訂票 (Taiwan / Hong
// Kong); "訂票" only in the title and description, the body says 購票. The Klook route button in
// the quick answer is the one addition (check:i18n requires a Klook link on each edition).

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const FARES = dateLabel(TK_FARES_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "東京到京都 新幹線 訂票 2026：¥13,970 票價與購票時間";
const DESC = `東京到京都 新幹線 訂票：smartEX 希望號 ¥13,970，Japan Bullet Train 英文購票 ${JBT_TOKYO_KYOTO_FROM} 起，開賣時間與 QR 碼搭車。`;

const faq: FaqItem[] = [
  {
    q: "東京到京都新幹線票價多少？",
    a: `在 JR 的 smartEX 購買，單程希望號（Nozomi）指定席 ¥13,970、自由席 ¥13,320、綠色車廂 ¥18,840（成人、平常期）；光號、回聲號指定席 ¥13,650、綠色車廂 ¥18,520，兒童（6～11 歲）希望號指定席 ¥6,980。指定席與綠色車廂旺季加 ¥200、最旺季加 ¥400，在車站售票櫃檯購票則需多付 ¥200。Japan Bullet Train 路線頁面 ${JBT_TOKYO_KYOTO_FROM} 起，即 JR 票價加每人每趟單程 ${JBT_FEE} 手續費。${FARES}確認。`,
  },
  {
    q: "東京到京都新幹線怎麼訂票？",
    a: `座位在乘車日 1 個月前的日本時間 10:00 開賣。可在 JR 的 smartEX 網站或 App 自行購票（免費註冊、需使用支援 3-D Secure 驗證的信用卡、無手續費、在閘門用 QR 車票），或最早 5 個月前向 Japan Bullet Train 提出申請，由對方在 1 個月前 10:00 代訂並以電子郵件寄送 QR Code（每人每趟單程 ${JBT_FEE}）。持 JR Pass 請在 JR 售票處或售票機劃光號的座位。`,
  },
  {
    q: "東京到京都新幹線有更便宜的票嗎？",
    a: `提早在 smartEX 預訂就有：EX 早特 21 是提前 21 天以上預訂的希望號 ¥12,430，EX 早特 7 是提前 7 天以上預訂的光號、回聲號 ¥11,940。座位有限，日本年末年始等尖峰日期不販售，EX 早特 21 車票無法變更。不提早預訂的話，自由席 ¥13,320 最便宜。${FARES}確認。`,
  },
  {
    q: "日本年末年始期間東京到京都新幹線要提早訂嗎？",
    a: "要。2026 年 12 月 25 日到 2027 年 1 月 5 日希望號全車指定席，持自由席票只能站在車廂連接處。指定席在 12/25～28、12/31、1/4 加 ¥200，12/29～30、1/2～3 加 ¥400。JR 東海 12 月 9 日的統計顯示，12/26、29、30 上午從東京出發的列車最擠。1～2 月大多數平日是便宜 ¥200 的淡季，2027 年農曆新年週末（2/6～7）為一般期價格。",
  },
  {
    q: "東京到京都新幹線需要紙本車票嗎？",
    a: "不需要。東海道新幹線在標有 QR 標誌的驗票閘門可使用 QR Code，因此 smartEX 或 Japan Bullet Train 的訂單在東京或品川掃描進站，到京都再掃描一次出站。",
  },
];

const related: RelatedItem[] = [
  { href: "/zh-tw/guides/transport/tokyo-to-kyoto", title: "東京到京都新幹線 2026：票價、車程時間與最便宜的方式" },
  { href: "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到東京新幹線 2026：票價、車程時間與購票方式" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "新幹線線上購票：JR 官方網站與 Japan Bullet Train 比較（英文）" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新幹線大型行李座位預約：座位與 ¥1,000 規定（英文）" },
  { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分" },
  { href: "/guides/transport/kyoto-transportation", title: "京都公車與地鐵票價 2026：公車 ¥230、地鐵 ¥220–¥360（英文）" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoKyotoTicketBookingPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="東京到京都 新幹線 訂票"
      h1={<>{TITLE}</>}
      subtitle="各座位、各車種的票價與車程，在哪裡買票、座位何時開賣、日本年末年始日期，以及在驗票閘門要出示什麼。"
      badges={[`${FARES}確認票價`, "smartEX 票價", "QR Code 搭車"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>快速解答</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>JR 票價（smartEX）</p>
              <p className={styles.verdictStatValue}>希望號 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>自由席 / 綠色車廂</p>
              <p className={styles.verdictStatValue}>¥13,320 / ¥18,840</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>希望號車程</p>
              <p className={styles.verdictStatValue}>約 2 小時 12 分</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>東京到京都新幹線票價</strong>：希望號（Nozomi）指定席 <strong>¥13,970</strong>、自由席{" "}
            <strong>¥13,320</strong>、綠色車廂 <strong>¥18,840</strong>（JR smartEX，成人、單程、平常期），希望號車程
            <strong>約 2 小時 12 分</strong>。指定席在乘車日<strong> 1 個月前日本時間 10:00</strong> 開賣。若您的信用卡支援
            3-D Secure 驗證，透過 JR 官方的 smartEX 自行訂票最簡單，也不需支付手續費；否則 <strong>Japan Bullet Train</strong>{" "}
            最早可於乘車日 5 個月前以英文提出訂票申請，加收 {JBT_FEE} 代為訂票，並透過電子郵件寄送可於驗票閘門使用的 QR Code。{FARES}確認票價。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看東京 → 京都新幹線車票 →
            </KlookLink>
          </div>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-tokyokyoto-top"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 購買東京 → 京都車票 →"
        heading="東京 → 京都一次購票"
        more={[{ href: jbtUrls.home, label: "其他路線" }, { href: jbtUrls.faq, label: "常見問題" }]}
      >
        可從東京或品川搭乘希望號、光號或回聲號（Kodama）；可加價選擇富士山側的座位（{JBT_OPTION_FUJI}）或附大型行李置放空間的座位（{JBT_OPTION_BAGGAGE}）。若沒有空位則全額退款。
      </InboundCta>

      <TokyoKyotoSeatFares locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>各購票管道</span>
        <h2 className={styles.sectionTitle}>透過不同管道購買東京到京都的新幹線車票，票價各是多少？</h2>
        <p className={styles.bodyText}>
          <strong>以 JR 票價計算，希望號指定席 ¥13,970。</strong>光號便宜 ¥320，車程約多 27 分鐘。透過代訂業者購票，JR
          票價不變，另加每人每趟單程 {JBT_FEE} 的出票手續費；Japan Bullet Train 該路線商品頁面所列的票價為 {JBT_TOKYO_KYOTO_FROM} 起。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["車票（成人、單程）", "smartEX（JR）", "兒童（6–11 歲）", "Japan Bullet Train"]}
          verdict={["希望號指定席 ¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM} 起`]}
          rows={[
            ["希望號指定席", "¥13,970", "¥6,980", `JR 票價 + ${JBT_FEE}`],
            ["光號、回聲號指定席", "¥13,650", "¥6,820", `JR 票價 + ${JBT_FEE}`],
            ["富士山側座位", "自行選擇 E 座位", "—", `${JBT_OPTION_FUJI} 選項`],
            ["附大型行李置放空間的座位", "不另收費", "—", `${JBT_OPTION_BAGGAGE} 選項`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SMARTEX_PDF, "smartEX 指定席票價表")}（2025 年 4 月 1 日起，平常期）、
          {ext(jbtSources.tokyoKyoto, "Japan Bullet Train 東京到京都頁面")}、
          {ext(jbtSources.terms, "Japan Bullet Train 條款第 2 條")}。車程時間、夜行巴士與 JR Pass 規定請看
          <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>東京到京都：票價、車程時間與最便宜的方式</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>訂票方式與時間</span>
        <h2 className={styles.sectionTitle}>東京到京都新幹線怎麼訂票、何時訂？</h2>
        <p className={styles.bodyText}>
          <strong>新年、黃金週、京都賞櫻與賞楓旺季請提前 1 個月，其他時間提前幾天即可。</strong>每天 154 班，通常都有座位，但兩人相鄰的座位、富士山側座位與附大型行李置放空間的座位會最先售罄。Japan Bullet Train 官網也建議新年假期提早購票。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步驟", "smartEX（JR）", "Japan Bullet Train"]}
          rows={[
            ["申請", "1 年前 5:30 起可提出預購申請，1 個月前 8:00 後確定（不保證成功）", "最早 5 個月前"],
            ["購票", "由您自行操作，1 個月前日本時間 10:00 起", "由代訂業者在 1 個月前日本時間 10:00 起操作"],
            ["確認", "即時", "完成訂位後 24 小時內寄出 QR Code（通常更快）"],
            ["當天", "可以", "日本時間 00:00–21:00 接受訂單"],
            ["取消", "依 JR 退票規定", "QR Code 寄出前免費；之後收取車票與手續費的 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(jbtSources.faq, "Japan Bullet Train 常見問題")}、
          {ext(jbtSources.cancellation, "取消規定")}、
          {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}（預購申請，2026 年 12 月 12 日確認）。
        </p>
        <TokyoKyotoBuyButtons locale={LOCALE} />
        <p className={styles.bodyText}>
          在 smartEX 自行購票，需要先用能通過 3-D Secure 驗證的信用卡註冊；註冊步驟、可用的卡片，以及用 QR Code 或 IC 卡搭車，請看<Link href="/zh-tw/guides/transport/smartex-guide" style={linkStyle}>smartEX 旅客教學</Link>。
        </p>
        <HotelStayBlock city="kyoto" as="h3" locale={LOCALE} />
      </section>

      <TokyoKyotoPeakDates locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>搭車</span>
        <h2 className={styles.sectionTitle}>在東京車站如何用 QR Code 搭車？</h2>
        <p className={styles.bodyText}>
          <strong>在標有 QR 標誌的新幹線驗票閘門掃描，到京都再掃描一次。</strong>東海道新幹線可以把 Japan Bullet Train 的
          QR Code 當作車票使用，不必領取紙本車票。可在東京或品川上車，Japan Bullet Train 皆提供這兩個車站的車票預訂服務。若錯過已劃位的列車，可改搭同一天較晚列車的自由席。
        </p>
        <p className={styles.bodyText}>
          從京都返回東京？
          <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>京都到東京的新幹線</Link>
          攻略整理了回程的交通資訊；
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>新幹線線上購票方式（英文）</Link>
          則比較了所有購票網站。經過京都繼續坐到新大阪的話，同一班希望號的票價與車程請看
          <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪新幹線</Link>
          攻略。想比較新幹線、夜行巴士與飛機，請看
          <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>東京到京都交通方式比較</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>京都行程</span>
        <h2 className={styles.sectionTitle}>配合京都行程該訂哪一班？</h2>
        <p className={styles.bodyText}>
          <strong>若在京都住宿一晚以上，建議搭乘上午的希望號；若當天往返，則搭乘首班車。</strong>依 JR 東海 2026 年 12 月 21 日的時刻，08:00 的希望號
          10:15 抵達京都，抵達後的下午可依照
          <Link href="/guides/attractions/kyoto-2-day-itinerary" style={linkStyle}>京都 2 日行程（英文）</Link>
          的第一天安排活動。
          <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>從東京到京都一日遊（英文）</Link>
          可搭 06:00 的希望號，08:08 抵達，來回指定席 ¥27,940。
          <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={linkStyle}>東京・京都・大阪 7 日行程（英文）</Link>
          與
          <Link href="/guides/attractions/japan-first-time-itinerary" style={linkStyle}>初次赴日旅遊的 9 天行程（英文）</Link>
          都把這班車排在第 4 天。住宿區域請先看
          <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>京都住宿區域比較（英文）</Link>。
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 查看東京 → 京都列車 →"
        heading="購買東京 → 京都座位"
      >
        現在選好列車與座位選項，訂位完成後，QR Code 將寄至您的電子郵件信箱。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
