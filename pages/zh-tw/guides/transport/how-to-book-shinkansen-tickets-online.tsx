import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import fares from "../../../../data/jr-fares.json";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_OPTION_WINDOW,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import { InboundCta, InboundLink, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/how-to-book-shinkansen-tickets-online (task jtk-20261224-TR03): same sections,
// tables, FAQ (5) and Japan Bullet Train buttons in the same order; every fare, time, date and source is the
// English page's (smartEX price lists as of 1 Apr 2025, JR rules read 17 Dec 2026, Japan Bullet Train terms
// read 11 Dec 2026). Title terms: 新幹線訂票, 線上訂票, 購票教學. 指定席 / 自由席 and 特大行李放置處附設座位
// follow JR's own Traditional Chinese wording. The English page has no Klook button (Klook is a table row only),
// so none is added here.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const LAST_CHECKED = dateLabel("2026-12-17", LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_PDF_NR = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";
const JRC_BAGGAGE = "https://global.jr-central.co.jp/en/info/oversized-baggage/";
const JRC_GOLDEN = "https://global.jr-central.co.jp/en/goldenroute/shinkansen/";
const JRW_OVERVIEW = "https://www.westjr.co.jp/global/en/ticket/overview/";
const JRW_RECEIVE = "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/";
const JRK_SERVICE = "https://www.jrkyushu.co.jp/english/train_reservation/service/";
const JRE_GUIDE = "https://www.jreast.co.jp/en/multi/ticket/guide.html";
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const seg = (id: string) => {
  const s = fares.segments.find((x) => x.id === id);
  if (!s) throw new Error(`jr-fares.json: missing segment ${id}`);
  return s;
};
const hm = (m: number) => `${Math.floor(m / 60)} 小時 ${String(m % 60).padStart(2, "0")} 分`;
/** Traditional Chinese names for the three jr-fares.json rows the English table prints (same trains). */
const NAMES: Record<string, { route: string; train: string }> = {
  "tokyo-kyoto": { route: "東京 → 京都", train: "東海道新幹線（希望號）" },
  "tokyo-shin-osaka": { route: "東京 → 新大阪", train: "東海道新幹線（光號）" },
  "tokyo-hiroshima": { route: "東京 → 廣島", train: "光號＋櫻花號（新大阪轉乘）" },
};
const TOKYO_KYOTO = seg("tokyo-kyoto");
const FARE_ROWS = [TOKYO_KYOTO, seg("tokyo-shin-osaka"), seg("tokyo-hiroshima")];
const TK = yen(TOKYO_KYOTO.fareYen);

const TITLE = "新幹線訂票購票教學 2026：6 種線上訂票方式與票價";
const DESC = `新幹線訂票購票教學：乘車 1 個月前日本時間 10:00 開放線上訂票，東京到京都指定席 ${TK}。比較 smartEX、JR 東日本、JR 西日本、JR 九州與 Japan Bullet Train。`;

const faq: FaqItem[] = [
  {
    q: "抵達日本前可以在網路上購買新幹線車票嗎？",
    a: `可以。smartEX（東海道、山陽、九州新幹線）、JR-EAST Train Reservation、JR-WEST ONLINE TRAIN RESERVATION 與 JR-KYUSHU Train Reservation 都有英文介面，可用海外信用卡付款，乘車 1 個月前日本時間 10:00 開放劃位。官方代理 Japan Bullet Train 最早 5 個月前受理申請，於開賣當天代為訂位。${LAST_CHECKED}確認。`,
  },
  {
    q: "新幹線車票多少錢？",
    a: `東京到京都搭希望號，普通車廂指定席在平常期成人單程 ${TK}，自由席 ¥13,320（smartEX 票價表，2025 年 4 月 1 日起）。東京到新大阪搭光號 ${yen(seg("tokyo-shin-osaka").fareYen)}，東京到廣島 ${yen(seg("tokyo-hiroshima").fareYen)}。JR 官方網站不收訂位手續費。`,
  },
  {
    q: "Japan Bullet Train 可靠嗎？",
    a: `由 Inbound Platform Corp. 經營，自稱是與 JR 東日本、JR 東海、JR 西日本、JR 九州直接簽約的新幹線官方購票代理，透過 JR 自己的系統訂位。它不屬於 JR，因此在 JR 票價之外，每人每趟單程另收 ${JBT_FEE} 的開票手續費。若訂不到座位，全額退款。`,
  },
  {
    q: "帶大型行李箱搭新幹線需要預約座位嗎？",
    a: "需要。在東海道、山陽、九州新幹線上，行李三邊合計 161–250 公分時，請預約「特大行李放置處附設座位」（不另收費）。沒有預約須在車上支付行李費 ¥1,000，超過 250 公分則不能帶上車。在 smartEX 上，這種座位只能在 1 個月前的開賣當天預約。",
  },
  {
    q: "透過 Japan Bullet Train 買的新幹線車票可以取消嗎？",
    a: "在 QR Code 發出前取消免費。之後，東海道、山陽、九州的訂單可在發車 1 小時前取消，紙本車票路線可在 2 天前取消，須支付車票金額與開票手續費的 20%；座位選項費用與海外刷卡手續費不退。",
  },
];

const related: RelatedItem[] = [
  { href: "/zh-tw/guides/transport/smartex-guide", title: "smartEX 教學 2026：新幹線訂票、註冊與海外信用卡付款" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新幹線行李規定 2026：160–250 公分須預約座位（英文）" },
  { href: "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "東京到京都 新幹線 訂票 2026：¥13,970 票價與購票時間" },
  { href: "/guides/transport/shinkansen-guide", title: "新幹線攻略 2026：車票、周遊券與第一次搭乘須知（英文）" },
  { href: "/zh-tw/guides/transport/tokyo-to-kyoto", title: "東京到京都新幹線 2026：票價、車程時間與最便宜的方式" },
  { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分" },
  { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 全國版 划算嗎？2026 年 10 月新價格與購買兌換" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwHowToBookShinkansenOnlinePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="新幹線訂票購票教學"
      h1={<>新幹線訂票購票教學 2026：<br />6 種線上訂票方式比較</>}
      subtitle="6 種線上訂票方式、車票價格、指定席與自由席的差別，以及大型行李箱的規定，出發前就能完成購票。"
      badges={[`${LAST_CHECKED}確認`, "JR 票價依 smartEX", "規定依 JR 官方網站"]}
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
              <p className={styles.verdictStatLabel}>座位開賣</p>
              <p className={styles.verdictStatValue}>1 個月前，日本時間 10:00</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>東京 → 京都</p>
              <p className={styles.verdictStatValue}>指定席 {TK}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>用英文最簡單</p>
              <p className={styles.verdictStatValue}>代理，+{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>新幹線車票</strong>在乘車日 1 個月前的日本時間 10:00 開放線上購票，在 JR 自家的 smartEX 上，東京到京都的希望號
            指定席單程 {TK}（成人、平常期）。抵達日本前，您可以在 4 個 JR 網站用英文購票，不收手續費：smartEX、JR-EAST Train
            Reservation、JR-WEST ONLINE TRAIN RESERVATION 與 JR-KYUSHU Train Reservation；也可以透過官方代理{" "}
            <strong>Japan Bullet Train</strong>，最早 5 個月前受理申請，每人每趟單程另加 {JBT_FEE}。{LAST_CHECKED}確認。
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>比較</span>
        <h2 className={styles.sectionTitle}>新幹線線上訂票可以在哪裡買？</h2>
        <p className={styles.bodyText}>
          <strong>想以 JR 票價購票、不付手續費，就用各 JR 公司的官方網站；想用英文一次下單，就用代理。</strong>每個 JR 網站只賣
          自家路線，所以東京 → 京都 → 金澤的行程可能要用到兩個網站；代理透過同樣的 JR 系統訂位，並為此收取費用。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["方式", "路線", "英文", "抵達前可購票？", "票價外的費用", "取票方式"]}
          verdict={[
            "東海道、山陽、九州：smartEX；用英文一次下單：Japan Bullet Train",
            "每個 JR 網站只賣自家區域",
            "6 種都有",
            "6 種都可以",
            "JR 網站 ¥0",
            "東海道、山陽、九州在驗票閘門掃 QR Code；其他路線為紙本車票",
          ]}
          rows={[
            ["smartEX（JR 東海、西日本、九州）", "東海道、山陽、九州新幹線", "有（部分國家可用 App，網站各國皆可用）", "可以：免費註冊、海外信用卡，最早 1 年前預先申請", "無", "在驗票閘門掃 QR Code；紙本車票領取至 2027 年 3 月 31 日止"],
            ["JR-EAST Train Reservation", "JR 東日本的新幹線與特急列車", "有", "可以：在日本國內與海外都能購票", "無", "在設有護照讀取機的指定席售票機或旅遊服務中心（Travel Service Center）取票"],
            ["JR-WEST ONLINE TRAIN RESERVATION", "JR 西日本列車，含山陽與北陸新幹線", "有", "可以：信用卡付款", "無", "在 JR 西日本、四國、九州的車站及指定的 JR 東海、東日本車站取票；須攜帶付款的信用卡"],
            ["JR-KYUSHU Train Reservation", "九州、西九州、山陽、東海道新幹線；JR 九州、JR 西日本特急列車", "有", "可以：日本時間 05:30–23:00 可訂，只有一般票價", "無", "在 JR 九州（或 JR 西日本）車站憑信用卡與訂位編號取票"],
            ["Japan Bullet Train（代理）", "JR 東日本、東海、西日本、九州的新幹線與特急列車", "8 種語言", "可以：最早 5 個月前申請", `每人每趟單程 ${JBT_FEE}`, "在驗票閘門掃 QR Code（東海道、山陽、九州）或兌換紙本車票"],
            [<KlookLink key="klook" href={KLOOK_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>{"Klook（代理）"}</KlookLink>, "日本鐵路頁面上的新幹線車票", "有", "可以", "結帳時顯示服務費", "依商品頁說明"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{LAST_CHECKED}。資料來源：{ext(JRC_GOLDEN, "JR 東海 東海道新幹線指南")}（smartEX）；{" "}
          {ext(JRE_GUIDE, "JR 東日本 購票指南")}；{ext(JRW_OVERVIEW, "JR-WEST ONLINE TRAIN RESERVATION")}{" "}
          與{ext(JRW_RECEIVE, "取票方式")}；{ext(JRK_SERVICE, "JR-KYUSHU Train Reservation")}；{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 條款第 2 條")}與{ext(jbtSources.faq, "FAQ")}。
        </p>

        <InboundCta
          placement="a48-jbt-online-top"
          href={jbtUrls.home}
          label="在 Japan Bullet Train 搜尋新幹線車票 →"
          heading="用英文購票，收到 QR Code"
          more={[
            { href: jbtUrls.tokyoKyoto, label: "東京 → 京都" },
            { href: jbtUrls.tokyoOsaka, label: "東京 → 大阪" },
            { href: jbtUrls.booking, label: "購票流程" },
          ]}
        >
          一張訂單最多可包含 4 班跨 JR 公司的轉乘列車，不需要鐵路會員帳號。可用 Visa、Mastercard、AmEx、JCB、Diners、Apple
          Pay、Google Pay、Alipay 或 WeChat Pay 付款；訂不到座位則全額退款。客服時間為日本時間 8:00–23:00。
        </InboundCta>

        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          想自己在東海道新幹線購票？註冊、信用卡驗證與 QR Code 搭車方式請看{" "}
          <Link href="/zh-tw/guides/transport/smartex-guide" style={linkStyle}>smartEX 教學</Link>。只搭東京 → 京都的話，列車、座位與
          看得到富士山的一側請看{" "}
          <Link href="/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking" style={linkStyle}>東京到京都新幹線訂票</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>票價</span>
        <h2 className={styles.sectionTitle}>新幹線車票多少錢？</h2>
        <p className={styles.bodyText}>
          <strong>東京到京都的希望號指定席 {TK}</strong>（單程、成人、平常期），在任何 JR 網站購買都是相同的 JR 票價。6–11 歲
          兒童約為半價。票價由兩部分組成：乘車券（基本票價）加上指定席或自由席的新幹線特急券，所以領取紙本車票時會印出兩張
          （{ext(JRE_GUIDE, "JR 東日本 購票指南")}）。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["區間（單程）", "列車", "普通車廂指定席", "車程"]}
          verdict={[NAMES["tokyo-kyoto"].route, NAMES["tokyo-kyoto"].train, TK, hm(TOKYO_KYOTO.minutes)]}
          rows={FARE_ROWS.map((s) => [NAMES[s.id].route, NAMES[s.id].train, yen(s.fareYen), hm(s.minutes)])}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{LAST_CHECKED}。平常期成人票價；資料來源：{ext(SMARTEX_PDF, "smartEX 指定席票價表")}（2025 年 4 月 1 日起）。
          旺季的列車稍貴，淡季稍便宜。
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
          同樣的票價，請人用英文代為購票：{" "}
          <InboundLink href={jbtUrls.tokyoKyoto}>在 Japan Bullet Train 購買東京 → 京都（票價＋手續費 {JBT_FEE}）→</InboundLink>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>座位</span>
        <h2 className={styles.sectionTitle}>選指定席還是自由席？</h2>
        <p className={styles.bodyText}>
          <strong>旺季出發或帶大型行李箱，請買指定席；東京 → 京都的自由席便宜 ¥650，但可能要站著。</strong>自由席先到先坐，而且
          只有少數車廂是自由席。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["", "指定席", "自由席"]}
          verdict={["東京 → 京都票價", `${TK}（希望號）、¥13,650（光號）`, "¥13,320"]}
          rows={[
            ["車廂", "所訂的座位", "希望號 1–2 號車；光號 1–5 號車；回聲號 1–6 號車與 13–16 號車"],
            ["可以事先線上購票？", "可以，1 個月前起", "只買車票，不劃位"],
            ["特大行李放置處附設座位", "有，須預約", "沒有"],
            ["錯過列車時", "同一天較晚班次的自由席車廂", "同一天任何較晚的班次"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{LAST_CHECKED}。資料來源：{ext(SMARTEX_PDF, "smartEX 指定席")}與{" "}
          {ext(SMARTEX_PDF_NR, "自由席票價表")}（2025 年 4 月 1 日起）；{" "}
          {ext(JRC_GOLDEN, "JR 東海 東海道新幹線指南")}（車廂號碼、錯過列車）。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>行李</span>
        <h2 className={styles.sectionTitle}>大型行李需要預約放置空間嗎？</h2>
        <p className={styles.bodyText}>
          <strong>需要。在東海道、山陽、九州新幹線上，三邊合計超過 160 公分的行李都要預約。</strong>請預約特大行李放置處附設座位，
          不另收費；沒有預約則須在車上支付 ¥1,000。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["行李尺寸（長＋寬＋高）", "怎麼做", "費用"]}
          verdict={["161–250 公分", "預約特大行李放置處附設座位", "不另收費（未預約 ¥1,000）"]}
          rows={[
            ["160 公分以下", "放在頭頂行李架、腳邊或車廂連接處的行李放置區", "免費，不必預約"],
            ["161–250 公分", "特大行李放置處附設座位（部分車廂的最後一排）", "與指定席相同"],
            ["超過 250 公分", "不能帶上車", "—"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{LAST_CHECKED}。資料來源：{ext(JRC_BAGGAGE, "JR 東海 特大行李規定")}；{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX 攜帶行李上車")}。
        </p>
        <p className={styles.bodyText}>
          這種座位數量少，在 smartEX 上開賣前不能預先申請，請在 1 個月前的日本時間 10:00 預約。Japan Bullet Train 另售特大行李
          放置空間選項，每人 {JBT_OPTION_BAGGAGE}（未能確保則退款）。座位配置與各車廂資訊請看{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>新幹線特大行李座位預約（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR 官方</span>
        <h2 className={styles.sectionTitle}>JR 官方網站比代理便宜嗎？</h2>
        <p className={styles.bodyText}>
          <strong>是的，JR 網站只收 JR 票價，沒有其他費用。</strong>smartEX 上東京到京都的希望號指定席是 {TK}，光號 ¥13,650。
          Japan Bullet Train 自己的東京–京都頁面顯示 {JBT_TOKYO_KYOTO_FROM} 起（{CHECKED}確認），比 smartEX 的希望號票價多約
          ¥2,580；其條款寫明開票手續費為每人每趟單程 {JBT_FEE}，金額依您購票時使用的網站語言而不同。兩人來回，這筆手續費要付四次。
        </p>
        <p className={styles.bodyText}>
          使用 JR 網站需要：在每個網站各自註冊帳號、在開賣時間自己購票，以及弄清楚哪一段由哪家公司販售。若這些都沒問題，直接向
          JR 購票即可。主要路線的票價與列車請看{" "}
          <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>新幹線攻略（英文）</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>代理</span>
        <h2 className={styles.sectionTitle}>付 Japan Bullet Train 手續費能得到什麼？</h2>
        <p className={styles.bodyText}>
          <strong>在座位開賣的那一刻，由專人以您的語言代為訂位。</strong>您最早 5 個月前送出申請；代理在乘車 1 個月前那天的日本時間
          10:00 開始安排，確保座位後以電子郵件寄送 QR Code（開始安排後 24 小時內，通常更快）。若列車客滿，會聯絡您改期或全額退款。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["項目", "Japan Bullet Train", "資料來源"]}
          rows={[
            ["開票手續費", `每人每趟單程 ${JBT_FEE}（含稅）`, "條款第 2 條"],
            ["座位選項", `靠窗或靠走道 ${JBT_OPTION_WINDOW}；富士山側 ${JBT_OPTION_FUJI}；特大行李放置空間 ${JBT_OPTION_BAGGAGE}（每人；未能確保則退款）`, "條款第 2 條"],
            ["海外刷卡手續費", "另外收取，金額未公開", "條款第 2 條"],
            ["購票期間", "最早 5 個月前申請；1 個月前日本時間 10:00 起安排", "FAQ"],
            ["當天列車", "日本時間 00:00–21:00 受理，視座位而定", "FAQ"],
            ["一張訂單", "最多 4 班轉乘列車；不需要鐵路會員帳號；8 種語言", "首頁"],
            ["取消", "QR Code 發出前免費；之後收車票與手續費的 20%；選項費用不退", "FAQ、條款"],
            ["JR Pass", "不販售，只能按區間單獨購票", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}（手續費於{LAST_CHECKED}再次確認）。{ext(jbtSources.terms, "條款")}、{" "}
          {ext(jbtSources.faq, "FAQ")}、{ext(jbtSources.cancellation, "取消規定")}。
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>查看 Japan Bullet Train 的購票流程 →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>時機</span>
        <h2 className={styles.sectionTitle}>新幹線車票什麼時候買？</h2>
        <p className={styles.bodyText}>
          <strong>年末年始、黃金週、櫻花季，以及帶大型行李箱的行程，請在 1 個月前座位開賣當天購票。</strong>其他時期，東海道新幹線
          的座位通常在幾天前仍有空位，Japan Bullet Train 也在日本時間 00:00–21:00 受理當天列車的訂單。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>車票</span>
        <h2 className={styles.sectionTitle}>線上買的車票怎麼搭車？</h2>
        <p className={styles.bodyText}>
          <strong>東海道、山陽、九州新幹線在驗票閘門掃描 QR Code；其他路線須領取紙本車票。</strong>透過 JR-EAST Train
          Reservation、JR-WEST ONLINE TRAIN RESERVATION 或 JR-KYUSHU Train Reservation 購買的路線（以及代理在這些路線的訂單），
          須在上車前於 JR 指定席售票機或售票處領取紙本車票，而且並非每個車站都能取票，各網站都列有可取票的車站。錯過指定席列車時，
          可搭同一天較晚班次的自由席。
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 購買新幹線車票 →"
        heading="準備好購票了嗎？"
      >
        現在送出申請，代理會在乘車 1 個月前的日本時間 10:00 起訂位；訂不到座位則全額退款。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
