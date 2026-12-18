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
import Stay22Map from "../../../../components/Stay22Map";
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
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "東京到京都 新幹線 訂票 2026：¥13,970 票價與購票時間";
const DESC = `東京到京都 新幹線 訂票：smartEX 希望號 ¥13,970，Japan Bullet Train 英文購票 ${JBT_TOKYO_KYOTO_FROM} 起，開賣時間與 QR 碼搭車。`;

const faq: FaqItem[] = [
  {
    q: "東京到京都新幹線票價多少？",
    a: `在 JR 的 smartEX 購買，希望號（Nozomi）指定席 ¥13,970、光號（Hikari）¥13,650（成人、平常期；兒童 ¥6,980 / ¥6,820）。Japan Bullet Train 的東京–京都頁面顯示 ${JBT_TOKYO_KYOTO_FROM} 起；依其條款，JR 票價之外每人每趟單程加收 ${JBT_FEE} 的出票手續費。${CHECKED}確認。`,
  },
  {
    q: "東京到京都新幹線可以提前多久購票？",
    a: "座位在乘車日 1 個月前的日本時間 10:00 開賣。Japan Bullet Train 最早 5 個月前接受申請，並在開賣時代為購票；JR 自家的 smartEX 也是同一天開賣。",
  },
  {
    q: "東京到京都新幹線可以當天購票嗎？",
    a: "可以。從東京出發的列車約 06:00 至 21:24，每天 154 班。Japan Bullet Train 在日本時間 00:00–21:00 接受當天訂單，可訂 1 小時以後出發的列車（10:00 前下單則為 11:00 以後的列車）；車站售票機可買到末班車。",
  },
  {
    q: "東京到京都新幹線需要紙本車票嗎？",
    a: "不需要。東海道新幹線在標有 QR 標誌的驗票閘門可使用 QR 碼，因此 Japan Bullet Train 的訂單在東京或品川掃描進站，到京都再掃描一次出站。",
  },
  {
    q: "東京到京都看富士山要坐哪一側？",
    a: `往西行駛時在右側：普通車廂坐 E 座，綠色車廂（Green Car）坐 D 座。Japan Bullet Train 另售富士山側座位選項，每人 ${JBT_OPTION_FUJI}。`,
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
      crumb="東京到京都新幹線購票"
      h1={<>東京到京都新幹線購票攻略：票價、何時購票與如何搭車</>}
      subtitle="在哪裡買票、各管道的價格、座位何時開賣，以及在驗票閘門要出示什麼。"
      badges={[`${CHECKED}確認`, "smartEX 票價", "QR 碼搭車"]}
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
              <p className={styles.verdictStatLabel}>Japan Bullet Train</p>
              <p className={styles.verdictStatValue}>{JBT_TOKYO_KYOTO_FROM} 起</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>每天班次</p>
              <p className={styles.verdictStatValue}>154 班，06:00–21:24</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>東京到京都新幹線購票</strong>：JR 自家的 smartEX 在乘車日 1 個月前開賣，希望號（Nozomi）指定席
            ¥13,970（光號 Hikari ¥13,650），您在開賣日日本時間 10:00 自行購票。<strong>Japan Bullet Train</strong> 最早
            5 個月前用英文接受申請，在開賣時代為購票，並以電子郵件寄送 QR 碼，在東京與京都的驗票閘門掃描即可；其路線頁面{" "}
            {JBT_TOKYO_KYOTO_FROM} 起。若不想註冊 JR 帳號、希望由對方替您確保座位（富士山側、大型行李空間），就付這筆差額。
            {CHECKED}確認。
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
        可從東京或品川搭乘希望號、光號或回聲號（Kodama）；可加購富士山側座位（{JBT_OPTION_FUJI}）或附大型行李空間的座位（{JBT_OPTION_BAGGAGE}）。若沒有空位則全額退款。
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>票價</span>
        <h2 className={styles.sectionTitle}>東京到京都新幹線票價多少？</h2>
        <p className={styles.bodyText}>
          <strong>以 JR 票價計算，希望號指定席 ¥13,970。</strong>光號便宜 ¥320，車程約多 25 分鐘。透過代訂業者購票，JR
          票價不變，另加每人每趟單程 {JBT_FEE} 的出票手續費；Japan Bullet Train 路線頁面的起價為 {JBT_TOKYO_KYOTO_FROM}。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["車票（成人、單程）", "smartEX（JR）", "兒童（6–11 歲）", "Japan Bullet Train"]}
          verdict={["希望號指定席", "¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM} 起`]}
          rows={[
            ["希望號指定席", "¥13,970", "¥6,980", `JR 票價 + ${JBT_FEE}`],
            ["光號、回聲號指定席", "¥13,650", "¥6,820", `JR 票價 + ${JBT_FEE}`],
            ["富士山側座位", "自行選 E 座", "—", `${JBT_OPTION_FUJI} 選項`],
            ["附大型行李空間的座位", "不另收費", "—", `${JBT_OPTION_BAGGAGE} 選項`],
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
        <span className={styles.sectionLabel}>購票時間</span>
        <h2 className={styles.sectionTitle}>東京到京都新幹線該何時購票？</h2>
        <p className={styles.bodyText}>
          <strong>新年、黃金週、京都賞櫻與賞楓旺季請提前 1 個月，其他時間提前幾天即可。</strong>每天 154 班，通常都有座位，但兩人相鄰的座位、富士山側座位與大型行李座位會最先售罄。Japan Bullet Train 自家網站也建議新年假期提早購票。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步驟", "smartEX（JR）", "Japan Bullet Train"]}
          rows={[
            ["申請", "1 年前 5:30 起可提出預購申請，1 個月前 8:00 後確定（不保證成功）", "最早 5 個月前"],
            ["購票", "由您自行操作，1 個月前日本時間 10:00 起", "由代訂業者在 1 個月前日本時間 10:00 起操作"],
            ["確認", "即時", "安排後 24 小時內寄出 QR 碼（通常更快）"],
            ["當天", "可以", "日本時間 00:00–21:00 接受訂單"],
            ["取消", "依 JR 退票規定", "QR 碼寄出前免費；之後收取車票與手續費的 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(jbtSources.faq, "Japan Bullet Train 常見問題")}、
          {ext(jbtSources.cancellation, "取消規定")}、
          {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}（預購申請，2026 年 12 月 12 日確認）。
        </p>
        <p className={styles.bodyText}>
          在 smartEX 自行購票，需要先用能通過 3-D Secure 驗證的信用卡註冊；註冊步驟、可用的卡片，以及用 QR 碼或 IC 卡搭車，請看<Link href="/guides/transport/smartex-guide" style={linkStyle}>smartEX 旅客教學（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>搭車</span>
        <h2 className={styles.sectionTitle}>在東京車站如何用 QR 碼搭車？</h2>
        <p className={styles.bodyText}>
          <strong>在標有 QR 標誌的新幹線驗票閘門掃描，到京都再掃描一次。</strong>東海道新幹線可以把 Japan Bullet Train 的
          QR 碼當作車票使用，不必領取紙本車票。可在東京或品川上車，兩站都在 Japan Bullet Train 的路線清單上。若錯過已劃位的列車，可改搭同一天較晚列車的自由席。
        </p>
        <p className={styles.bodyText}>
          要走反方向？
          <Link href="/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>京都到東京新幹線</Link>
          攻略介紹往東的行程；
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>新幹線線上購票方式（英文）</Link>
          則比較了所有購票網站。經過京都繼續坐到新大阪的話，同一班希望號的票價與車程請看
          <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪新幹線</Link>
          攻略。
        </p>
        <Stay22Map place="kyotoStation" />
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 查看東京 → 京都列車 →"
        heading="購買東京 → 京都座位"
      >
        現在選好列車與座位選項，座位確保後 QR 碼會寄到您的電子郵件。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
