import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { JBT_FEE, jbtSources, jbtUrls } from "../../../../lib/inbound-partners";
import { klookEsim, kyotoStayAreas, jrHarukaUrl, shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import jrFares from "../../../../data/jr-fares.json";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ShinkansenWhereToBuy from "../../../../components/ShinkansenWhereToBuy";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/smartex-guide (task jtk-20261222-TR03): same sections, tables, FAQ (5),
// Japan Bullet Train buttons and Klook button in the same order; every fare, time, date and source is the
// English page's. Title term: smartEX 教學 (with 新幹線訂票 and 海外信用卡, Taiwan / Hong Kong). The topic is
// registering and paying with a card issued outside Japan; smartEX's screens are English / Japanese only, so no
// Chinese screen is claimed, and the app countries are the English page's list. Klook on /zh-TW/, aid=119070.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/smartex-guide";
const CHECKED = dateLabel("2026-12-12", LOCALE);
const CHECKED_C01 = dateLabel("2026-12-18", LOCALE);
const SX = "https://smart-ex.jp/en";
const SX_PDF = `${SX}/product/plan/service/pdf/service_fares_reserved.pdf`;
const SX_REGISTER = `${SX}/beginner/entry/sp/`;
const SX_BEGINNER = `${SX}/beginner/`;
const SX_SERVICE = `${SX}/product/plan/service/`;
const SX_CARDS_FAQ = `${SX}/faq/category/detail/?id=449`;
const SX_WHEN_FAQ = `${SX}/faq/category/detail/?id=459`;
const SX_LINES_FAQ = `${SX}/faq/category/detail/?id=461`;
const SX_VISITOR_IC_FAQ = `${SX}/faq/category/detail/?id=484`;
const SX_QR_FAQ = `${SX}/faq/category/detail/?id=542`;
const SX_PICKUP_END = `${SX}/topics/detail/?id=897`;
const SX_HAYATOKU21 = `${SX}/product/hayatoku21/`;
const SX_JRPASS_FAQ = `${SX}/faq/category/detail/?id=462`;
const JRP_RESERVATION = "https://www.japanrailpass-reservation.net/";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const kyotoMin = jrFares.segments.find((s) => s.id === "tokyo-kyoto")?.minutes ?? 132;
const hm = (m: number) => `${Math.floor(m / 60)} 小時 ${String(m % 60).padStart(2, "0")} 分`;

const TITLE = "smartEX 教學 2026：新幹線訂票、註冊與海外信用卡付款";
const DESC =
  "smartEX 教學：用海外信用卡註冊、訂東海道、山陽、九州新幹線。免年費，乘車 1 個月前日本時間 10:00 開賣。";

const faq: FaqItem[] = [
  {
    q: "smartEX 有英文版嗎？",
    a: "有。smartEX（smart-ex.jp/en）與 smartEX App 都有英文介面，人在日本境外也能用海外信用卡註冊並訂票。只販售東海道、山陽、九州新幹線，乘車日 1 個月前日本時間 10:00 開賣。",
  },
  {
    q: "smartEX 可以用海外信用卡嗎？",
    a: "可以。smartEX 接受 Visa、Mastercard、JCB、American Express、Diners Club 與 Discover，日本境外發行的卡也能用，但卡片必須支援 3-D Secure 驗證，且發卡銀行允許海外交易。卡面姓名須以英文字母輸入，不可含連字號或句點。簽帳金融卡與預付卡可能遭發卡銀行拒絕。",
  },
  {
    q: "持 JR Pass 可以用 smartEX 嗎？",
    a: "不行。smartEX 不能與日本鐵路周遊券（JR Pass）併用，在 smartEX 訂的座位也不能當作 JR Pass 的劃位。持周遊券的旅客請在 JAPAN RAIL PASS Reservation、JR 售票櫃檯或指定席售票機劃位。",
  },
  {
    q: "smartEX 註冊要收費嗎？",
    a: `不用。smartEX 沒有年費，只需支付所訂車票的費用，以日圓從註冊的信用卡扣款。須年滿 18 歲，且卡片要通過 3-D Secure 驗證。${CHECKED_C01}於 smart-ex.jp 確認。`,
  },
  {
    q: "錯過 smartEX 訂好的列車怎麼辦？",
    a: "若是 smartEX 一般票價，可在同一天搭乘同區間較晚班次的自由座。EX Hayatoku 早鳥優惠票價只限所訂的那一班列車。發車前可免費、不限次數變更，若知道會遲到，請先變更訂位。",
  },
];

const related: RelatedItem[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "新幹線線上訂票：JR 官網與 Japan Bullet Train 比較（英文）" },
  { href: "/guides/transport/shinkansen-guide", title: "新幹線攻略 2026：車票、周遊券與第一次搭乘須知（英文）" },
  { href: "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "東京到京都 新幹線 訂票 2026：¥13,970 票價與購票時間" },
  { href: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新幹線行李規定 2026：160–250 公分須預約座位（英文）" },
  { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
];

const sameDayCards = [
  {
    label: "京都車站周邊飯店",
    ctaLabel: "在 Klook 查看京都車站飯店 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    kind: "飯店",
    why: "東海道新幹線希望號每班都停京都站，住車站旁，拖著行李從月台搭電梯就到。",
  },
  {
    label: "JR HARUKA 機場特急車票",
    ctaLabel: "查看 HARUKA 車票 →",
    url: klookFor(jrHarukaUrl, LOCALE),
    kind: "機場",
    why: "smartEX 不賣機場這一段。HARUKA 從關西機場開往新大阪與京都，也就是新幹線出發或抵達的車站。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "smartEX 的 QR 車票、變更通知與一次性密碼都會傳到手機，到車站前手機就要能上網。",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwSmartexGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="smartEX 教學"
      h1={<>smartEX 教學 2026：<br />新幹線訂票、註冊與海外信用卡付款</>}
      subtitle="旅客如何註冊 JR 官方的新幹線訂票服務、哪些海外信用卡能用、販售哪些路線，以及如何用 QR Code 或 IC 卡通過驗票閘門。"
      badges={[`${CHECKED_C01}確認`, "規定依 smart-ex.jp", "票價依 smartEX 票價表"]}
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
              <p className={styles.verdictStatLabel}>會員</p>
              <p className={styles.verdictStatValue}>免費、年滿 18 歲、信用卡</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>東京 → 京都希望號</p>
              <p className={styles.verdictStatValue}>指定席 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>搭乘</p>
              <p className={styles.verdictStatValue}>QR Code 或 IC 卡</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>smartEX</strong>（smart-ex.jp/en 與 smartEX App）是 JR 東海、JR 西日本、JR 九州的官方線上訂票服務：會員年費
            ¥0，年滿 18 歲的人都能在海外用通過 3-D Secure 驗證的 Visa、Mastercard、JCB、American Express、Diners Club 或 Discover
            卡註冊。東海道、山陽、九州新幹線（東京到鹿兒島中央）的座位在乘車<strong>1 個月前日本時間 10:00</strong>開賣，東京到京都的
            希望號指定席是 <strong>¥13,970</strong>。不能訂東北、北陸或其他 JR 東日本路線，也不能與 JR Pass 併用。搭車時在新幹線驗票閘門掃描
            QR Code 車票或感應已註冊的 IC 卡；在售票機領取紙本車票只到 2027 年 3 月 31 日為止。
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <ShinkansenWhereToBuy route="general" variant="smartex" locale={LOCALE} />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>比較</span>
        <h2 className={styles.sectionTitle}>smartEX 還是其他方式：該怎麼訂？</h2>
        <p className={styles.bodyText}>
          <strong>自己訂東京–大阪–廣島–福岡這條線，smartEX 最便宜；如果卡在註冊或信用卡，用英文的代訂服務最省事。</strong>
          下表把 smartEX 與旅客購買同一個座位常用的另外三種方式放在一起比較。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["方式", "語言", "付款", "路線", "選位", "變更", "搭乘方式"]}
          verdict={[
            "重價格選 smartEX，重省事選代訂",
            "四種都能用英文",
            "smartEX 須用支援 3-D Secure 的卡",
            "東北、北陸只能透過代訂或車站",
            "smartEX 有座位圖",
            "smartEX：免費、不限次數",
            "smartEX、代訂與 Klook 都用 QR Code",
          ]}
          rows={[
            [
              <a key="sx" href={SX_BEGINNER} target="_blank" rel="noopener noreferrer">smartEX（JR 東海、西日本、九州）</a>,
              "英文網站與 App",
              "Visa、Mastercard、JCB、AmEx、Diners、Discover；訂票時以日圓扣款",
              "僅東海道、山陽、九州新幹線",
              "座位圖，日本時間 5:30–23:30",
              "發車前免費、不限次數（3 個月內，EX Hayatoku 除外）",
              "QR 車票或已註冊的 IC 卡；紙本取票至 2027 年 3 月 31 日",
            ],
            [
              "Japan Bullet Train（代訂）",
              "8 種語言，客服日本時間 8:00–23:00",
              `信用卡、Apple Pay、Google Pay、支付寶、微信支付；JR 票價＋每人每趟單程 ${JBT_FEE} 手續費`,
              "JR 東日本、東海、西日本、九州的新幹線與特急",
              "靠窗／靠走道 ¥700、富士山側 ¥1,000 加購選項",
              "寄出 QR Code 前可免費取消，之後收車票與手續費的 20%",
              "在驗票閘門掃描 QR（東海道、山陽、九州）或換成紙本車票",
            ],
            [
              "JR 售票櫃檯或售票機",
              "售票機有英文選單",
              "在車站付現或刷卡",
              "所有 JR 路線",
              "在售票櫃檯告知或在售票機選位",
              "發車前到售票櫃檯辦理",
              "紙本車票",
            ],
            [
              "Klook 新幹線電子票",
              "英文",
              "出發前在 Klook 付款",
              "東海道新幹線路線商品",
              "依商品頁的車廂等級",
              "依商品條款",
              "依商品以 QR 搭乘",
            ],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_BEGINNER, "smartEX 服務重點")}、
          {ext(SX_CARDS_FAQ, "smartEX 常見問題：可用的信用卡")}、{ext(SX_SERVICE, "smartEX 服務說明（變更、退票）")}、
          {ext(SX_PICKUP_END, "smartEX 2026 年 12 月 1 日公告（取票服務 2027 年 3 月 31 日結束）")}；
          {ext(jbtSources.terms, "Japan Bullet Train 條款第 2 條")}與{ext(jbtSources.faq, "常見問題")}。
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-top"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 用英文預訂 →"
        heading="不想註冊？交給代訂服務"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "東京 → 京都" },
          { href: jbtUrls.tokyoOsaka, label: "東京 → 大阪" },
          { href: jbtUrls.booking, label: "訂票流程" },
        ]}
      >
        如果您的信用卡過不了 smartEX 的 3-D Secure 驗證，或還要搭東北、北陸的列車：與 JR 東日本、東海、西日本、九州簽約的官方代訂
        Japan Bullet Train 不需要鐵路會員帳號，用英文就能訂位，並以電子郵件寄送 QR Code。JR 票價之外每人每趟單程加收 {JBT_FEE}；
        自己在 smartEX 訂票就不必付這筆費用，信用卡能用的話，請改為
        <a href={SX_REGISTER} target="_blank" rel="noopener noreferrer">註冊 smartEX</a>。
      </InboundCta>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>步驟</span>
        <h2 className={styles.sectionTitle}>smartEX 怎麼註冊、怎麼訂票？</h2>
        <p className={styles.bodyText}>
          <strong>共五個步驟，只有第一步需要做一次：用電子郵件與信用卡註冊，接著查詢、付款，再用 QR Code 搭車。</strong>
          註冊需要一張信用卡，以及能收到 @expy.jp 網域郵件的信箱。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步驟", "要做的事", "注意事項"]}
          verdict={["出發前註冊一次", "1 個月前日本時間 10:00 起訂票", "用 QR Code 或 IC 卡搭車"]}
          rows={[
            ["1. 註冊", "在 smart-ex.jp/en 或 smartEX App 點選 Register 並輸入電子郵件，再開啟寄來的連結", "請允許接收 @expy.jp 的郵件；App 上架於美國、加拿大、澳洲、新加坡、香港、馬來西亞與泰國的商店（台灣為 Express Ride App）"],
            ["2. 登錄信用卡", "輸入姓名、出生日期、密碼，再輸入卡號、有效期限與卡面英文姓名", "必須通過 3-D Secure 驗證；姓名不可含連字號或句點；迷你卡與虛擬卡部分功能無法使用"],
            ["3. 登錄 IC 卡（可略過）", "輸入 Suica、PASMO、ICOCA 等全國通用 IC 卡的卡號", "Welcome Suica 與 PASMO PASSPORT 可用，但有使用期限；每位會員限一張 IC 卡"],
            ["4. 訂票", "選擇日期、車站、班次與座位；每筆最多 6 人", "立即以日圓扣款；在開啟 iCloud 私密轉送的 Safari 上，付款畫面可能卡住，請改用 Chrome 或 App"],
            ["5. 搭車", "在標有 QR 的新幹線驗票閘門掃描 QR 車票或感應 IC 卡，並取走座位資訊單（Seat Information）", "無法加入 Apple Wallet 的話請把 QR Code 印出來；座位資訊單是車上的購票證明"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_REGISTER, "smartEX 註冊方式")}、
          {ext(`${SX}/entraining/qr/`, "使用 QR 車票搭車")}、{ext(`${SX}/topics/detail/?id=852`, "持卡人姓名公告")}、
          {ext(`${SX}/topics/detail/?id=900`, "Safari 相關公告（2026 年 12 月 9 日）")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>票價</span>
        <h2 className={styles.sectionTitle}>在 smartEX 搭新幹線要多少錢？</h2>
        <p className={styles.bodyText}>
          <strong>從東京出發，希望號指定席到名古屋 ¥11,100、京都 ¥13,970、新大阪 ¥14,520、廣島 ¥19,560</strong>，比車站價格便宜約
          ¥200。只搭光號、回聲號或櫻花號的行程會再便宜一些。以上為成人 1 名、一般期的價格；smartEX 在旺季加 ¥200、最旺季加 ¥400，淡季減
          ¥200（從東海道線跨到山陽線的行程為兩倍）。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["東京出發到", "希望號（指定席）", "只搭光號、回聲號、櫻花號", "一般希望號所需時間"]}
          verdict={["京都：¥13,970，最多人訂的區間", "最快", "最多便宜 ¥850", `到京都 ${hm(kyotoMin)}`]}
          rows={[
            ["名古屋", "¥11,100", "¥10,890", "1 小時 35 分–1 小時 40 分"],
            ["京都", "¥13,970", "¥13,650", hm(kyotoMin)],
            ["新大阪", "¥14,520", "¥14,200", "2 小時 27 分"],
            ["廣島", "¥19,560", "¥18,710", "3 小時 47 分（直達）"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_PDF, "smartEX 指定席票價表（PDF，2025 年 4 月 1 日版）")}。所需時間依本站
          <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>東京到京都</Link>、
          <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>東京到大阪</Link>、
          <Link href="/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>東京到名古屋</Link>與
          <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>東京到廣島（英文）</Link>
          頁面。提前 21 天預訂的{ext(SX_HAYATOKU21, "EX Hayatoku 21")}（早鳥優惠）希望號票價為東京–新大阪 ¥12,980（座位有限、不能變更、尖峰日期不販售）。
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            smartEX 刷卡失敗？查看 Klook 東京 → 京都新幹線電子票 →
          </KlookLink>
        </div>
      </section>

      <KlookSameDayCards
        heading="新幹線另一端也一起訂好：京都飯店、HARUKA、eSIM"
        cards={sameDayCards}
        locale={LOCALE}
        footnote={
          <>
            QR 車票、變更通知與座位資訊都在手機上，出發前請先看
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦</Link>。
          </>
        }
      />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>外國旅客</span>
        <h2 className={styles.sectionTitle}>外國人可以用 smartEX 嗎？</h2>
        <p className={styles.bodyText}>
          <strong>可以，smartEX 本來就是讓人在抵達日本前、從自己的國家先訂票的服務。</strong>沒有居住地或護照的條件：只要年滿 18
          歲、有信用卡與電子郵件地址即可。網站與 App 都有英文，也能替非會員的同行者訂票（每筆最多 6 人）。但東海道、山陽、九州新幹線以外的路線一概不賣，也不能與
          JR Pass 併用。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR Pass</span>
        <h2 className={styles.sectionTitle}>smartEX 可以和 JR Pass 一起用嗎？</h2>
        <p className={styles.bodyText}>
          <strong>不行。smartEX 不能與 JR Pass 併用，在 smartEX 訂的座位抵達日本後也不能當作周遊券的指定席。</strong>持 JR Pass
          的話，請在 JR 集團的 JAPAN RAIL PASS Reservation 網站、JR 售票櫃檯或指定席售票機劃新幹線座位；JR 東日本的 JR-EAST Train
          Reservation 同樣不受理 JR Pass 劃位。不確定周遊券對您的行程是否划算，請看
          <Link href="/zh-tw/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 攻略</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED_C01}。資料來源：{ext(SX_JRPASS_FAQ, "smartEX 常見問題：可以用 Japan Rail Pass 嗎？")}、
          {ext(JRP_RESERVATION, "JAPAN RAIL PASS Reservation")}、
          {ext("https://www.jreast.co.jp/en/multi/faq/", "JR 東日本常見問題")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>信用卡</span>
        <h2 className={styles.sectionTitle}>smartEX 可以用哪些信用卡？</h2>
        <p className={styles.bodyText}>
          <strong>Visa、Mastercard、JCB、American Express、Diners Club 與 Discover，不論哪個國家發行，只要能通過 3-D Secure 驗證即可。</strong>
          註冊時會出現一筆 ¥1 的授權，但不會實際扣款。常見的失敗原因多在發卡銀行：沒有設定 3-D Secure、封鎖海外線上交易，或因
          smartEX 在變更時可能扣款兩次，發卡銀行拒絕簽帳金融卡或預付卡。卡片被拒的話，請聯絡銀行開放交易，或改用其他卡。每次變更都會先扣新票價、再退回原票價，所以有海外交易手續費的卡可能被收不只一次手續費。
        </p>
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_CARDS_FAQ, "smartEX 常見問題：無法登錄信用卡")}、
          {ext(`${SX}/faq/category/detail/?id=456`, "簽帳金融卡與預付卡")}。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>搭乘</span>
        <h2 className={styles.sectionTitle}>smartEX 怎麼搭車（IC 卡或 QR Code）？</h2>
        <p className={styles.bodyText}>
          <strong>在標有 QR 的新幹線驗票閘門掃描 QR 車票，或感應已綁定的 IC 卡，並收好閘門印出的座位資訊單（Seat Information）。</strong>
          iPhone 可以把 QR 車票加入 Apple Wallet（已安裝 Mobile Suica 則不行）；其他手機 smartEX 表示閘門可能讀不到螢幕，請印出來。已經有
          Suica、PASMO 或 ICOCA 的話，用 IC 卡最簡單：註冊一次即可，同行者則在每筆訂單各指定一張卡（兒童訂票須使用兒童 IC 卡）。Welcome
          Suica 與 PASMO PASSPORT 可以用，但購買 28 天後失效，在海外購買的卡須先在 Suica 或 PASMO 區域的閘門使用過一次。售票機領取紙本車票於
          2027 年 3 月 31 日結束。IC 卡本身的介紹請看
          <Link href="/zh-tw/guides/transport/ic-cards-japan" style={linkStyle}>日本交通卡攻略</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_QR_FAQ, "smartEX 常見問題：不列印使用 QR")}、
          {ext(SX_VISITOR_IC_FAQ, "外國旅客用 IC 卡")}、{ext(SX_PICKUP_END, "取票服務結束")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>路線</span>
        <h2 className={styles.sectionTitle}>smartEX 可以訂東北或北陸新幹線嗎？</h2>
        <p className={styles.bodyText}>
          <strong>不行。smartEX 只賣東京到鹿兒島中央之間的東海道、山陽、九州新幹線。</strong>東北、北海道、上越、山形、秋田與北陸新幹線（東京到仙台、新潟、金澤等）要在
          JR 東日本自己的網站、車站，或涵蓋 JR 東日本的代訂服務購買。往返新幹線車站的一般列車也要另外付費，例如用 IC 卡。東京到金澤請看
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤交通（英文）</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_LINES_FAQ, "smartEX 常見問題：可搭乘區間")}。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>代訂</span>
        <h2 className={styles.sectionTitle}>smartEX 和 Japan Bullet Train 哪個比較簡單？</h2>
        <p className={styles.bodyText}>
          <strong>Japan Bullet Train 比較簡單，smartEX 比較便宜。</strong>在 smartEX 要自己註冊、通過信用卡的 3-D Secure
          驗證、自己選位，只付 JR 票價。Japan Bullet Train 不需要鐵路會員帳號，也能訂 JR 東日本的列車，最早 5 個月前受理申請，於 1
          個月前日本時間 10:00 代訂，再以電子郵件寄送 QR Code，費用是每人每趟單程 {JBT_FEE}。兩個人來回要付四次。包含 JR 東日本與 JR
          西日本官網在內的完整比較，請看
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" hrefLang="en" style={linkStyle}>新幹線線上訂票方式（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>訂票時間</span>
        <h2 className={styles.sectionTitle}>smartEX 最早可以提前多久訂？</h2>
        <p className={styles.bodyText}>
          <strong>座位在乘車日 1 個月前日本時間 10:00 開賣，最晚可在發車前 4 分鐘訂。</strong>smartEX 也從 1 年前的 5:30
          起受理預約申請，在 1 個月前當天 8:00 之後確定班次與座位，並以電子郵件通知結果；送出申請不代表一定有座位。座位圖開放時間為日本時間
          5:30–23:30。過年、黃金週與賞櫻季的日期，以及附大型行李放置區的座位，請在開賣第一天就訂，詳見
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>新幹線大型行李座位預約（英文）</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最後確認：{CHECKED}。資料來源：{ext(SX_WHEN_FAQ, "smartEX 常見問題：何時開放訂票")}、
          {ext(SX_SERVICE, "smartEX 服務說明")}。
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-bottom"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 查詢班次 →"
        heading="信用卡被拒，或要搭 JR 東日本的路線？"
      >
        Japan Bullet Train 可在一筆英文訂單中預訂東海道、山陽、九州、東北與北陸的列車，訂不到座位時全額退款。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
