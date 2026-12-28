import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import type { Locale } from "../lib/i18n";
import { teamlabPlanetsTicketUrl } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import styles from "../styles/BestEsimJapan.module.css";

/**
 * teamLab Planets adult prices by date band, late December 2026 – February 2027, and the
 * numbered booking steps (official store / Klook) — one copy for every edition of
 * /guides/attractions/teamlab-planets-tickets (task jtk-20261130-21).
 *
 * Read on 28 Dec 2026 (task jtk-20261228-21) from the official ticket store's own calendar
 * and its admission_time_list data (teamlabplanets.dmm.com/en/ticket): every admission slot
 * of every open date from 29 Dec 2026 to 28 Feb 2027 (28 Dec itself only had slots from
 * 16:00 left, so the table starts on 29 Dec). Each band below is the lowest and the highest
 * adult slot price on those dates. Inside a day the 09:00–11:30 slots are the dearest and
 * the 20:30 slot is ¥1,200 below them. Junior/senior high school ¥2,800 and ages 4–12 ¥1,500
 * (store calendar page); Premium Pass ¥12,000 on every date. Weekends are not priced apart
 * from weekdays in this window (e.g. Sat 6 Feb = Mon 8 Feb); the holidays 11 Feb and 23 Feb
 * are ¥3,800–¥5,000. Closed 14 Jan and 4 Feb (store page: "Closed Thursday, January 14;
 * Thursday, February 4; Thursday, March 11"; both dates return no slots).
 *
 * Klook steps: the listing (activity 25300) answers 403 to a script, so they are taken
 * from its indexed booking rules only — date and time fixed at booking, one booking per
 * group, mobile voucher at the entrance. No Klook price is shown.
 */
export const PLANETS_DATES_CHECKED = "2026-12-28";
export const PLANETS_STORE_URL = "https://teamlabplanets.dmm.com/en/ticket";

type Band = { from: string; to: string | null; low: number; high: number; note?: "newYear" | "closed14" | "closed4Feb" };
const BANDS: Band[] = [
  { from: "2026-12-29", to: "2026-12-30", low: 4600, high: 5800 },
  { from: "2026-12-31", to: "2027-01-02", low: 4800, high: 5800, note: "newYear" },
  { from: "2027-01-03", to: null, low: 4200, high: 5400 },
  { from: "2027-01-04", to: "2027-01-08", low: 3800, high: 5000 },
  { from: "2027-01-09", to: "2027-01-16", low: 4000, high: 5200, note: "closed14" },
  { from: "2027-01-17", to: "2027-01-24", low: 3800, high: 5000 },
  { from: "2027-01-25", to: "2027-02-10", low: 3600, high: 4800, note: "closed4Feb" },
  { from: "2027-02-11", to: null, low: 3800, high: 5000 },
  { from: "2027-02-12", to: "2027-02-14", low: 3600, high: 4800 },
  { from: "2027-02-15", to: "2027-02-23", low: 3800, high: 5000 },
  { from: "2027-02-24", to: "2027-02-28", low: 3600, high: 4800 },
];

const yen = (n: number) => "¥" + n.toLocaleString("en-US");

type Copy = {
  head: [string, string, string];
  verdictLabel: string;
  verdict: string;
  date: (b: Band) => string;
  notes: Record<NonNullable<Band["note"]>, string>;
  after: string;
  checked: string;
  storeLink: string;
  officialTitle: string;
  official: string[];
  klookTitle: string;
  klook: string[];
  cta: string;
};

const md = (iso: string, months: string[], order: "dm" | "md" | "ymd" | "th") => {
  const [y, m, d] = iso.split("-").map(Number);
  if (order === "dm") return `${d} ${months[m - 1]}`;
  if (order === "md") return `${m}/${d}`;
  if (order === "ymd") return `${m}월 ${d}일`;
  return `${d} ${months[m - 1]}`;
};
const EN_M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TH_M = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const range = (b: Band, f: (iso: string) => string, dash = "–") => (b.to ? f(b.from) + dash + f(b.to) : f(b.from));

const COPY: Record<Locale, Copy> = {
  en: {
    head: ["Dates", "Adult price (by admission time)", "Note"],
    verdictLabel: "Cheapest and dearest",
    verdict: "Cheapest: 25 Jan–10 Feb, 12–14 Feb and 24–28 Feb, from ¥3,600 (20:30 slot). Dearest: 29 Dec–2 Jan, up to ¥5,800 (09:00–11:30 slots).",
    date: (b) => range(b, (iso) => md(iso, EN_M, "dm")),
    notes: {
      newYear: "Open 08:00–20:30; last slot 19:00",
      closed14: "Closed Thu 14 Jan",
      closed4Feb: "Closed Thu 4 Feb",
    },
    after:
      "Inside any one day the 09:00–11:30 slots cost the most and the 20:30 slot is ¥1,200 less. Junior and senior high school tickets stay ¥2,800, ages 4–12 ¥1,500 and the Premium Pass ¥12,000 on every date; weekends are priced the same as weekdays in this window.",
    checked: "Last checked: {date}",
    storeLink: "official ticket store calendar",
    officialTitle: "On the official store (teamlabplanets.dmm.com)",
    official: [
      "Open teamlabplanets.dmm.com/en/ticket. You can buy as a guest; a DMM account is optional.",
      "Pick a date on the calendar. The figure under each date is that day's cheapest adult slot.",
      "Pick an admission time. Each 30-minute slot has its own price, and sold-out slots are marked.",
      "Choose the number of tickets (10 at most per purchase) and pay — as a guest by credit card, PayPay or UnionPay.",
      "A link to the QR ticket is emailed 2 days before; the QR code shows from 00:00 on the day. One QR admits the whole purchase.",
    ],
    klookTitle: "On Klook",
    klook: [
      "Open the teamLab Planets TOKYO (Toyosu) listing — not Borderless, which is a separate museum.",
      "Select the date and admission time. The voucher is valid only for that date and time.",
      "Put everyone in your group on the same booking: the group enters together.",
      "At your slot, show the mobile voucher at the entrance. No separate reservation is needed.",
    ],
    cta: "Check Planets dates & slots on Klook →",
  },
  "zh-tw": {
    head: ["日期", "成人票價（依入場時段）", "備註"],
    verdictLabel: "最便宜與最貴",
    verdict: "最便宜：1/25–2/10、2/12–2/14 與 2/24–2/28，¥3,600 起（20:30 時段）。最貴：12/29–1/2，最高 ¥5,800（09:00–11:30 時段）。",
    date: (b) => range(b, (iso) => md(iso, [], "md")),
    notes: { newYear: "營業 08:00–20:30，最後時段 19:00", closed14: "1/14（四）休館", closed4Feb: "2/4（四）休館" },
    after: "同一天內 09:00–11:30 時段最貴，20:30 時段便宜 ¥1,200。國高中生 ¥2,800、4–12 歲 ¥1,500、Premium Pass ¥12,000 在每個日期都不變；這段期間週末與平日同價。",
    checked: "最後查核：{date}",
    storeLink: "官方售票網站日曆",
    officialTitle: "在官方售票網站（teamlabplanets.dmm.com）",
    official: [
      "開啟 teamlabplanets.dmm.com/en/ticket，可用訪客身分購買，不一定要註冊 DMM 帳號。",
      "在日曆上選日期，日期下方的金額是當天最便宜的成人時段。",
      "選入場時段：每 30 分鐘一個時段，各有價格，售完的時段會標示。",
      "選張數（每次最多 10 張）並付款，訪客可用信用卡、PayPay 或銀聯卡。",
      "入場 2 天前會寄出 QR 門票連結，當天 00:00 起顯示 QR Code，一個 QR Code 可讓同筆訂單全員入場。",
    ],
    klookTitle: "在 Klook",
    klook: [
      "開啟 teamLab Planets TOKYO（豐洲）的商品頁，不是另一座美術館 Borderless。",
      "選擇日期與入場時段，憑證只在該日期與時段有效。",
      "同行者請放在同一筆訂單，需一起入場。",
      "在你的時段到入口出示手機憑證，不需要另外預約。",
    ],
    cta: "在 Klook 查看 Planets 日期與時段 →",
  },
  "zh-cn": {
    head: ["日期", "成人票价（按入场时段）", "备注"],
    verdictLabel: "最便宜与最贵",
    verdict: "最便宜：1/25–2/10、2/12–2/14 和 2/24–2/28，¥3,600 起（20:30 时段）。最贵：12/29–1/2，最高 ¥5,800（09:00–11:30 时段）。",
    date: (b) => range(b, (iso) => md(iso, [], "md")),
    notes: { newYear: "开放 08:00–20:30，最后时段 19:00", closed14: "1/14（周四）闭馆", closed4Feb: "2/4（周四）闭馆" },
    after: "同一天内 09:00–11:30 时段最贵，20:30 时段便宜 ¥1,200。初高中生 ¥2,800、4–12 岁 ¥1,500、Premium Pass ¥12,000 每天都不变；这段时间周末与工作日同价。",
    checked: "最后确认：{date}",
    storeLink: "官方售票网站日历",
    officialTitle: "在官方售票网站（teamlabplanets.dmm.com）",
    official: [
      "打开 teamlabplanets.dmm.com/en/ticket，可以游客身份购买，不必注册 DMM 账号。",
      "在日历上选日期，日期下方的金额是当天最便宜的成人时段。",
      "选入场时段：每 30 分钟一个时段，各有价格，售罄的时段会标出。",
      "选张数（每次最多 10 张）并付款，游客可用信用卡、PayPay 或银联卡。",
      "入场 2 天前会发送二维码门票链接，当天 00:00 起显示二维码，一个二维码可让同一订单全员入场。",
    ],
    klookTitle: "在 Klook",
    klook: [
      "打开 teamLab Planets TOKYO（丰洲）的商品页，不是另一座美术馆 Borderless。",
      "选择日期与入场时段，凭证只在该日期与时段有效。",
      "同行者请放在同一订单里，需一起入场。",
      "在你的时段到入口出示手机凭证，无需另外预约。",
    ],
    cta: "在 Klook 查看 Planets 日期与时段 →",
  },
  ko: {
    head: ["날짜", "성인 요금(입장 시간별)", "비고"],
    verdictLabel: "가장 싼 날과 비싼 날",
    verdict: "가장 싼 날: 1월 25일~2월 10일, 2월 12~14일, 2월 24~28일, ¥3,600부터(20:30 회차). 가장 비싼 날: 12월 29일~1월 2일, 최고 ¥5,800(09:00~11:30 회차).",
    date: (b) => range(b, (iso) => md(iso, [], "ymd"), "~"),
    notes: { newYear: "08:00–20:30 운영, 마지막 회차 19:00", closed14: "1월 14일(목) 휴관", closed4Feb: "2월 4일(목) 휴관" },
    after: "하루 안에서는 09:00~11:30 회차가 가장 비싸고 20:30 회차는 ¥1,200 쌉니다. 중・고등학생 ¥2,800, 만 4~12세 ¥1,500, Premium Pass ¥12,000은 모든 날짜에 같습니다. 이 기간에는 주말과 평일 요금이 같습니다.",
    checked: "최종 확인: {date}",
    storeLink: "공식 티켓 스토어 달력",
    officialTitle: "공식 스토어(teamlabplanets.dmm.com)에서",
    official: [
      "teamlabplanets.dmm.com/en/ticket을 엽니다. 비회원으로 살 수 있어 DMM 계정은 필수가 아닙니다.",
      "달력에서 날짜를 고릅니다. 날짜 아래 금액은 그날 가장 싼 성인 회차입니다.",
      "입장 시간을 고릅니다. 30분 단위 회차마다 가격이 다르고, 매진된 회차는 표시됩니다.",
      "매수(1회 최대 10장)를 정하고 결제합니다. 비회원은 신용카드, PayPay, 은련카드를 쓸 수 있습니다.",
      "입장 2일 전에 QR 티켓 링크가 메일로 오고, QR 코드는 당일 0시부터 표시됩니다. QR 하나로 같은 주문 인원 전원이 입장합니다.",
    ],
    klookTitle: "클룩에서",
    klook: [
      "팀랩 플래닛 TOKYO(도요스) 상품을 엽니다. 별개 미술관인 보더리스와 헷갈리지 마세요.",
      "날짜와 입장 시간을 고릅니다. 바우처는 그 날짜와 시간에만 유효합니다.",
      "일행은 모두 같은 예약에 넣으세요. 함께 입장해야 합니다.",
      "회차 시간에 입구에서 모바일 바우처를 보여 주면 됩니다. 별도 예약은 필요 없습니다.",
    ],
    cta: "클룩에서 플래닛 날짜·회차 확인 →",
  },
  th: {
    head: ["วันที่", "ราคาผู้ใหญ่ (ตามรอบเวลาเข้า)", "หมายเหตุ"],
    verdictLabel: "วันที่ถูกที่สุดและแพงที่สุด",
    verdict: "ถูกที่สุด: 25 ม.ค.–10 ก.พ., 12–14 ก.พ. และ 24–28 ก.พ. เริ่มต้น ¥3,600 (รอบ 20:30) แพงที่สุด: 29 ธ.ค.–2 ม.ค. สูงสุด ¥5,800 (รอบ 09:00–11:30)",
    date: (b) => range(b, (iso) => md(iso, TH_M, "th")),
    notes: { newYear: "เปิด 08:00–20:30 รอบสุดท้าย 19:00", closed14: "ปิดวันพฤหัสบดี 14 ม.ค.", closed4Feb: "ปิดวันพฤหัสบดี 4 ก.พ." },
    after: "ภายในวันเดียวกัน รอบ 09:00–11:30 แพงที่สุด และรอบ 20:30 ถูกกว่า ¥1,200 นักเรียน ม.ต้น–ม.ปลาย ¥2,800 อายุ 4–12 ปี ¥1,500 และ Premium Pass ¥12,000 เท่ากันทุกวัน ช่วงนี้วันหยุดสุดสัปดาห์ราคาเท่ากับวันธรรมดา",
    checked: "ตรวจสอบล่าสุด: {date}",
    storeLink: "ปฏิทินของเว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ",
    officialTitle: "บนเว็บไซต์ทางการ (teamlabplanets.dmm.com)",
    official: [
      "เปิด teamlabplanets.dmm.com/en/ticket ซื้อแบบผู้เยี่ยมชมได้ ไม่จำเป็นต้องมีบัญชี DMM",
      "เลือกวันในปฏิทิน ตัวเลขใต้วันที่คือราคาผู้ใหญ่รอบที่ถูกที่สุดของวันนั้น",
      "เลือกเวลาเข้าชม แต่ละรอบ 30 นาทีมีราคาของตัวเอง และรอบที่เต็มจะมีป้ายบอก",
      "เลือกจำนวนบัตร (สูงสุด 10 ใบต่อครั้ง) แล้วชำระเงิน ผู้เยี่ยมชมใช้บัตรเครดิต PayPay หรือ UnionPay ได้",
      "ลิงก์ตั๋ว QR จะส่งทางอีเมล 2 วันก่อนเข้าชม และ QR จะแสดงตั้งแต่ 00:00 ของวันนั้น QR เดียวใช้เข้าได้ทุกคนในคำสั่งซื้อ",
    ],
    klookTitle: "บน Klook",
    klook: [
      "เปิดหน้าสินค้า teamLab Planets TOKYO (โทโยสุ) ไม่ใช่ Borderless ซึ่งเป็นพิพิธภัณฑ์อีกแห่ง",
      "เลือกวันและเวลาเข้าชม วอเชอร์ใช้ได้เฉพาะวันและเวลานั้น",
      "ใส่ทุกคนในกลุ่มไว้ในการจองเดียวกัน เพราะต้องเข้าพร้อมกัน",
      "ถึงเวลารอบของคุณ แสดงวอเชอร์บนมือถือที่ทางเข้า ไม่ต้องจองเพิ่ม",
    ],
    cta: "เช็กวันและรอบ Planets บน Klook →",
  },
};

/** The date-band table: conclusion row first, then late Dec 2026 – Feb 2027, then the source line. */
export function PlanetsDatePrices() {
  const locale = useComponentLocale();
  const c = COPY[locale];
  return (
    <>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {c.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider}>{c.verdictLabel}</td>
                <td colSpan={2} style={{ fontSize: "0.88rem", fontWeight: 600 }}>{c.verdict}</td>
              </tr>
              {BANDS.map((b) => (
                <tr key={b.from}>
                  <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{c.date(b)}</td>
                  <td className={styles.tdPrice}>{yen(b.low)}–{yen(b.high)}</td>
                  <td style={{ fontSize: "0.88rem" }}>{b.note ? c.notes[b.note] : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>{c.after}</p>
      <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        <strong>{c.checked.replace("{date}", PLANETS_DATES_CHECKED)}</strong> —{" "}
        <a href={PLANETS_STORE_URL} target="_blank" rel="noopener">{c.storeLink}</a> ({PLANETS_STORE_URL})
      </p>
    </>
  );
}

/** Numbered steps, official store then Klook, with the Klook button straight after. */
export function PlanetsBookingSteps() {
  const locale = useComponentLocale();
  const c = COPY[locale];
  const list = (title: string, items: string[]) => (
    <>
      <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>{title}</h3>
      <ol className={styles.bodyList}>
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </>
  );
  return (
    <>
      {list(c.officialTitle, c.official)}
      {list(c.klookTitle, c.klook)}
      <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
        <KlookLink
          href={locale === "en" ? teamlabPlanetsTicketUrl : klookFor(teamlabPlanetsTicketUrl, locale)}
          target="_blank"
          rel="sponsored nofollow noopener"
          className={styles.verdictBtn}
        >
          {c.cta}
        </KlookLink>
      </div>
    </>
  );
}
