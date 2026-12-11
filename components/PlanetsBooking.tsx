import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import { dateLabel, type Locale } from "../lib/i18n";
import { PRICES, checkedLabel } from "../lib/attraction-prices";
import { klookEsim, teamlabPlanetsTicketUrl, tokyoSubwayTicket } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import styles from "../styles/BestEsimJapan.module.css";

/**
 * The first two blocks of every edition of /guides/attractions/teamlab-planets-tickets
 * (task jtk-20261106-A24): the answer table with the Klook button, then the three things
 * to book for the same day. Words live here once per language, as in BookingEsimCard.
 *
 * The date comes from PRICES in lib/attraction-prices.ts. Two rows
 * say "Not stated officially" on purpose: teamLab publishes neither its busy hours nor a
 * visit length, and the planning figure is labelled as ours.
 */
type Copy = {
  label: string;
  rows: { item: string; detail: string }[];
  cta: string;
  /** One line under the button (task-jtk-20261122-04): why a date has to be picked first. */
  ctaNote: string;
  source: string;
  sameLabel: string;
  sameTitle: string;
  sameIntro: string;
  same: { title: string; why: string; cta: string }[];
  sameNote: string;
};

const P = PRICES.teamlabPlanets;

const COPY: Record<Locale, Copy> = {
  en: {
    label: "The short answer",
    rows: [
      { item: "Price", detail: "Adult from ¥3,800 (priced by date and time), junior and senior high school ¥2,800, ages 4–12 ¥1,500, 3 and under free, Premium Pass ¥12,000" },
      { item: "Hours", detail: "08:00–22:00 (08:00–20:30 on 31 Dec–2 Jan). Last entry 1 hour before closing" },
      { item: "Closed", detail: "Thu 3 Dec 2026 and Thu 14 Jan 2027" },
      { item: "How to book", detail: "Online only, for a date and admission time. Nothing is sold at the museum. Sellers: official store, Lawson Ticket, Seven Ticket, Klook" },
      { item: "Busiest times", detail: "Not stated officially. The official store says only that you may wait 30–60 minutes to be admitted" },
      { item: "Time needed", detail: "Not stated officially. We plan on 1.5–2 hours, including lockers and drying off" },
      { item: "From Shin-Toyosu Station", detail: "3 minutes on foot from Exit 1A (Yurikamome Line)" },
      { item: "From Toyosu Station", detail: "10 minutes on foot from Exit 7 (Tokyo Metro Yurakucho Line), along the Yurikamome viaduct" },
    ],
    cta: "Check Planets dates & prices on Klook →",
    ctaNote: "Pick a date and admission time on the listing to see that slot's price and whether it is open: the adult price changes by date and time, and nothing is sold at the door.",
    source: "Read on teamlab.art and the official ticket store (teamlabplanets.dmm.com) on {date}.",
    sameLabel: "Before you go",
    sameTitle: "Data and the subway for a Toyosu day",
    sameIntro: "Two things to sort before you travel: data for the QR ticket at the door, and the ride to Toyosu.",
    same: [
      { title: "Klook Japan eSIM", why: "Your QR ticket opens on your phone, so you need data at the door.", cta: "Check Klook eSIM →" },
      { title: "Tokyo Subway Ticket", why: "Covers the Yurakucho Line to Toyosu Station. It does not cover the Yurikamome.", cta: "Check the subway pass →" },
    ],
    sameNote: "Affiliate links: Klook pays us a commission at no extra cost to you. Klook prices change by date, so no Klook price is shown here.",
  },
  "zh-tw": {
    label: "快速解答",
    rows: [
      { item: "票價", detail: "成人 ¥3,800 起（依日期與時段變動），國高中生 ¥2,800，4–12 歲 ¥1,500，3 歲以下免費，Premium Pass ¥12,000" },
      { item: "營業時間", detail: "08:00–22:00（12/31–1/2 為 08:00–20:30），閉館前 1 小時停止入場" },
      { item: "休館日", detail: "2026/12/3（四）、2027/1/14（四）" },
      { item: "預約方式", detail: "僅限線上預約，須指定日期與入場時間，現場不售票。購票管道：官方售票網站、Lawson Ticket、Seven Ticket、Klook" },
      { item: "最擁擠的入場時段", detail: "官方未公布。官方售票網站僅說明入場可能需等候 30–60 分鐘" },
      { item: "所需時間", detail: "官方未公布。本站建議預留 1.5–2 小時，含置物櫃與擦乾雙腳的時間" },
      { item: "新豐洲站出發", detail: "從 1A 出口步行 3 分鐘（百合海鷗號）" },
      { item: "豐洲站出發", detail: "7 號出口步行 10 分鐘（東京地鐵有樂町線），沿著百合海鷗號高架軌道前進" },
    ],
    cta: "在 Klook 查看 Planets 日期與價格 →",
    ctaNote: "請先在商品頁選擇日期與入場時段，才會顯示該時段的價格與是否還有名額：成人票價依日期與時段變動，現場也不售票。",
    source: "{date} 查閱 teamlab.art 與官方售票網站（teamlabplanets.dmm.com）。",
    sameLabel: "出發前準備",
    sameTitle: "豐洲一日行程的網路與交通",
    sameIntro: "出發前先準備好兩件事：在入口開啟 QR Code 門票要用的網路，以及前往豐洲的交通。",
    same: [
      { title: "Klook 日本 eSIM", why: "QR Code 門票要用手機開啟，到了入口就需要網路。", cta: "查看 Klook eSIM →" },
      { title: "東京地鐵票", why: "可搭有樂町線到豐洲站，但不含百合海鷗號。", cta: "查看地鐵票 →" },
    ],
    sameNote: "以上為聯盟連結，您支付的價格不變，Klook 會支付我們分潤。Klook 價格依日期而變，因此這裡不列 Klook 價格。",
  },
  "zh-cn": {
    label: "快速解答",
    rows: [
      { item: "票价", detail: "成人 ¥3,800 起（随日期与时段变动），初高中生 ¥2,800，4–12 岁 ¥1,500，3 岁及以下免费，Premium Pass ¥12,000" },
      { item: "开放时间", detail: "08:00–22:00（12/31–1/2 为 08:00–20:30），闭馆前 1 小时停止入场" },
      { item: "闭馆日", detail: "2026/12/3（周四）、2027/1/14（周四）" },
      { item: "预约方式", detail: "仅限线上预约，须指定日期与入场时间，现场不售票。购票渠道：官方售票网站、Lawson Ticket、Seven Ticket、Klook" },
      { item: "人流高峰时段", detail: "官方未公布。官方售票网站仅说明入场可能需等候 30–60 分钟" },
      { item: "所需时间", detail: "官方未公布。我们按 1.5–2 小时规划，含使用储物柜与擦干双脚的时间" },
      { item: "从新丰洲站出发", detail: "1A 出口步行 3 分钟（百合海鸥线）" },
      { item: "从丰洲站出发", detail: "7 号出口步行 10 分钟（东京地铁有乐町线），沿百合海鸥线高架前行" },
    ],
    cta: "在 Klook 查看 Planets 日期与价格 →",
    ctaNote: "请先在商品页选择日期与入场时段，才会显示该时段的价格以及是否还有名额：成人票价随日期与时段变动，现场也不售票。",
    source: "{date} 查阅 teamlab.art 与官方售票网站（teamlabplanets.dmm.com）。",
    sameLabel: "出发前准备",
    sameTitle: "丰洲这一天的网络与地铁",
    sameIntro: "出发前先准备好两件事：在入口打开二维码门票要用的网络，以及前往丰洲的交通。",
    same: [
      { title: "Klook 日本 eSIM", why: "二维码门票要用手机打开，到了入口就需要网络。", cta: "查看 Klook eSIM →" },
      { title: "东京地铁票", why: "可乘有乐町线到丰洲站，但不含百合海鸥线。", cta: "查看地铁票 →" },
    ],
    sameNote: "以上部分链接为推广联盟链接，你无需支付额外费用，我们可能获得佣金。Klook 价格随日期变化，因此这里不列 Klook 价格。",
  },
  ko: {
    label: "핵심 요약",
    rows: [
      { item: "가격", detail: "성인 ¥3,800부터(날짜와 시간에 따라 변동), 중・고등학생 ¥2,800, 만 4~12세 ¥1,500, 만 3세 이하 무료, Premium Pass ¥12,000" },
      { item: "운영 시간", detail: "08:00–22:00(12/31~1/2는 08:00–20:30), 마지막 입장은 폐관 1시간 전" },
      { item: "휴관일", detail: "2026년 12월 3일(목), 2027년 1월 14일(목)" },
      { item: "예약 방법", detail: "온라인으로만 날짜와 입장 시간을 지정해 예약합니다. 현장 판매는 없습니다. 판매처: 공식 스토어, Lawson Ticket, Seven Ticket, 클룩" },
      { item: "붐비는 시간대", detail: "공식 안내 없음. 공식 스토어는 입장까지 30~60분 기다릴 수 있다고만 안내합니다" },
      { item: "소요 시간", detail: "공식 안내 없음. 저희는 짐을 보관하고 물기를 닦는 시간까지 포함해 1.5~2시간으로 잡습니다" },
      { item: "신토요스역에서", detail: "1A 출구에서 도보 3분(유리카모메선)" },
      { item: "도요스역에서", detail: "7번 출구에서 도보 10분(도쿄 메트로 유라쿠초선), 유리카모메 고가를 따라 이동" },
    ],
    cta: "클룩에서 플래닛 날짜·가격 확인 →",
    ctaNote: "상품 페이지에서 날짜와 입장 시간을 골라야 그 시간대의 가격과 예약 가능 여부가 나옵니다. 성인 요금은 날짜와 시간에 따라 달라지고, 현장 판매는 없습니다.",
    source: "{date}에 teamlab.art와 공식 티켓 스토어(teamlabplanets.dmm.com)에서 확인했습니다.",
    sameLabel: "출발 전 준비",
    sameTitle: "도요스 일정의 데이터와 지하철",
    sameIntro: "출발 전에 두 가지를 준비해 두세요. 입구에서 QR 티켓을 열 모바일 데이터, 그리고 도요스까지 가는 교통편입니다.",
    same: [
      { title: "클룩 일본 eSIM", why: "QR 티켓을 휴대폰으로 열어야 하므로 입구에서 모바일 데이터가 필요합니다.", cta: "클룩 eSIM 보기 →" },
      { title: "도쿄 서브웨이 티켓", why: "유라쿠초선으로 도요스역까지 갈 수 있지만 유리카모메선은 포함되지 않습니다.", cta: "서브웨이 티켓 보기 →" },
    ],
    sameNote: "제휴 링크이며, 추가 비용 없이 클룩이 저희에게 수수료를 지급합니다. 클룩 요금은 날짜에 따라 달라져 여기에 클룩 요금을 적지 않습니다.",
  },
  th: {
    label: "คำตอบสั้น ๆ",
    rows: [
      { item: "ราคา", detail: "ผู้ใหญ่เริ่มต้น ¥3,800 (เปลี่ยนตามวันและเวลา) นักเรียน ม.ต้น–ม.ปลาย ¥2,800 อายุ 4–12 ปี ¥1,500 อายุ 3 ปีลงมาฟรี Premium Pass ¥12,000" },
      { item: "เวลาเปิดทำการ", detail: "08:00–22:00 (31 ธ.ค.–2 ม.ค. เปิด 08:00–20:30) เข้าครั้งสุดท้าย 1 ชั่วโมงก่อนปิด" },
      { item: "วันปิด", detail: "พฤหัสบดี 3 ธ.ค. 2026 และพฤหัสบดี 14 ม.ค. 2027" },
      { item: "วิธีจอง", detail: "จองออนไลน์เท่านั้น เลือกวันและเวลาเข้าชม ไม่มีจำหน่ายบัตรหน้างาน ช่องทางซื้อ: เว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ, Lawson Ticket, Seven Ticket, Klook" },
      { item: "ช่วงเวลาที่มีผู้เข้าชมหนาแน่น", detail: "ไม่มีข้อมูลอย่างเป็นทางการ เว็บไซต์จำหน่ายบัตรอย่างเป็นทางการระบุเพียงว่าอาจต้องรอเข้า 30–60 นาที" },
      { item: "เวลาที่ใช้", detail: "ไม่มีข้อมูลอย่างเป็นทางการ เราวางแผนไว้ 1.5–2 ชั่วโมง รวมเวลาใช้ล็อกเกอร์และเช็ดตัว" },
      { item: "จากสถานี Shin-Toyosu", detail: "เดิน 3 นาทีจากทางออก 1A (สาย Yurikamome)" },
      { item: "จากสถานี Toyosu", detail: "เดิน 10 นาทีจากทางออก 7 (สาย Tokyo Metro Yurakucho) ตามแนวรางยกระดับของ Yurikamome" },
    ],
    cta: "เช็กวันที่และราคา Planets บน Klook →",
    ctaNote: "เลือกวันและเวลาเข้าชมในหน้าสินค้าก่อน จึงจะเห็นราคาและที่ว่างของรอบนั้น ราคาผู้ใหญ่เปลี่ยนตามวันและเวลา และไม่มีขายบัตรหน้างาน",
    source: "ตรวจสอบข้อมูลจาก teamlab.art และเว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ (teamlabplanets.dmm.com) เมื่อ {date}",
    sameLabel: "เตรียมก่อนออกเดินทาง",
    sameTitle: "อินเทอร์เน็ตและรถไฟใต้ดินสำหรับวันเที่ยวโทโยสุ",
    sameIntro: "สองอย่างที่ควรเตรียมก่อนออกเดินทาง: อินเทอร์เน็ตมือถือสำหรับเปิดตั๋ว QR ที่หน้าทางเข้า และวิธีเดินทางไปโทโยสุ",
    same: [
      { title: "Klook eSIM ญี่ปุ่น", why: "ต้องแสดงตั๋ว QR บนมือถือ จึงต้องมีอินเทอร์เน็ตมือถือที่หน้าทางเข้า", cta: "ดู Klook eSIM →" },
      { title: "Tokyo Subway Ticket", why: "ใช้สาย Yurakucho ไปสถานี Toyosu ได้ แต่ไม่รวมสาย Yurikamome", cta: "ดูพาสรถไฟใต้ดิน →" },
    ],
    sameNote: "เป็นลิงก์พันธมิตร Klook จ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาบน Klook แตกต่างกันตามวันที่เดินทาง จึงไม่ได้ระบุราคา Klook ไว้ที่นี่",
  },
};

/** "Last checked: YYYY-MM-DD" label under the answer table (task jtk-20261113-C01). */
const LAST_CHECKED: Record<Locale, string> = {
  en: "Last checked",
  "zh-tw": "最後查核",
  "zh-cn": "最后确认",
  ko: "최종 확인",
  th: "ตรวจสอบล่าสุด",
};
const OFFICIAL_URL = "https://www.teamlab.art/e/planets/";

const localized = (url: string, locale: Locale) => (locale === "en" ? url : klookFor(url, locale));

export function PlanetsAnswer() {
  const locale = useComponentLocale();
  const copy = COPY[locale];
  const date = locale === "en" ? checkedLabel(P.checked) : dateLabel(P.checked, locale);
  return (
    <div className={styles.verdictBox}>
      <div className={styles.verdictHeader}>
        <span className={styles.verdictLabel}>{copy.label}</span>
      </div>
      <div className={styles.verdictBody}>
        <div className={styles.tableWrap}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <tbody>
                {copy.rows.map((row) => (
                  <tr key={row.item}>
                    <td className={styles.tdProvider}>{row.item}</td>
                    <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={localized(teamlabPlanetsTicketUrl, locale)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
            {copy.cta}
          </KlookLink>
        </div>
        <p className={styles.bodyText} style={{ marginTop: "0.5rem", marginBottom: 0, fontSize: "0.85rem" }}>{copy.ctaNote}</p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
          <strong>{LAST_CHECKED[locale]}{locale === "zh-tw" ? "：" : ": "}{P.checked}</strong> — {copy.source.replace("{date}", date)}{" "}
          <a href={OFFICIAL_URL} target="_blank" rel="noopener">teamlab.art/e/planets</a>
        </p>
      </div>
    </div>
  );
}

export function PlanetsSameDay() {
  const locale = useComponentLocale();
  const copy = COPY[locale];
  // The Tsukiji tour moved up into the same-day cards (task-jtk-20261115-P01).
  const urls = [klookEsim.url, tokyoSubwayTicket.url];
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>{copy.sameLabel}</span>
      <h2 className={styles.sectionTitle}>{copy.sameTitle}</h2>
      <p className={styles.bodyText}>{copy.sameIntro}</p>
      <ul className={styles.pickList}>
        {copy.same.map((item, i) => (
          <li key={item.title}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{item.title}</strong> — {item.why}{" "}
              <KlookLink
                href={localized(urls[i], locale)}
                target="_blank"
                rel="sponsored nofollow noopener"
                style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
              >
                {item.cta}
              </KlookLink>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        {copy.sameNote}
      </p>
    </section>
  );
}
