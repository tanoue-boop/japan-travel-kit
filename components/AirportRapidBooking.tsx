import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import { jrHokkaidoRailPass, newChitoseAirportTransfers } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { AT_CHITOSE_SAPPORO, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../lib/inbound-partners";
import type { Locale } from "../lib/i18n";

/**
 * "Do you need to book the Rapid Airport, and how much is it?" — the booking and price table on all five
 * editions of new-chitose-airport-to-sapporo, right under the quick answer (task jtk-20261216-C01).
 *
 * Why: the Korean edition shows on page one for "삿포로 쾌속 에어포트 예약" / "jr 쾌속 에어포트 예약" /
 * "삿포로 쾌속 에어포트 가격" (GSC 16 Nov–13 Dec) with no section that answers booking.
 *
 * Read by node fetch on 16 Dec 2026:
 *   jrhokkaido.co.jp/airport/  fastest 37 min (special rapid 33), 6 an hour 9:00–16:00, 163 a day, last 23:21
 *     from the airport; car 4 is the reserved "u-seat": reserved-seat charge ¥1,000, ¥800 as a ticketless seat
 *     reservation; eki-net recommended for buying without going to a station.
 *   jrhokkaido.co.jp/global/english/ticket/regular/  New Chitose Airport–Sapporo ¥1,230 non-reserved, ¥2,230
 *     reserved; ages 6–11 half; non-reserved seats with just an IC card; reserved via JR-EAST Train Reservation.
 *   jrhokkaido.co.jp/global/english/travel/airport.html  cars 1–3 and 5–6 non-reserved, no reservation; car 4
 *     43 reserved seats; ticket machines cash only; reserved-seat machines and ticket offices cash or card.
 *   airport-taxi.tokyo/en/rates  New Chitose Airport ⇄ Sapporo (all wards) ¥34,300 per vehicle.
 * The ¥2,030 ticketless total is the ¥1,230 fare plus the ¥800 ticketless seat charge. No Klook price.
 */

const JR_JA = "https://www.jrhokkaido.co.jp/airport/";
const JR_FARES = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JR_EN = "https://www.jrhokkaido.co.jp/global/english/travel/airport.html";

type Copy = {
  label: string;
  heading: string;
  answer: string;
  head: [string, string, string];
  rows: [string, string, string][];
  checked: string;
  sources: [string, string, string, string];
  ctaTransfer: string;
  ctaPass: string;
  ctaTaxi: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    label: "Booking & price",
    heading: "Do You Need to Book the Rapid Airport Train, and How Much Is It?",
    answer:
      "No booking is needed for the ¥1,230 non-reserved seats in cars 1–3, 5 and 6: tap a Suica or other IC card at the gate, or buy a ticket from a machine (cash only). Only the 43 u-seats in car 4 are reserved, for ¥1,000 on top of the fare (¥800 as a ticketless reservation on JR-EAST Train Reservation, the eki-net site).",
    head: ["Rapid Airport, New Chitose ⇄ Sapporo", "Adult one way", "How to book and pay"],
    rows: [
      ["Answer: non-reserved seat (cars 1–3, 5, 6)", "¥1,230", "No booking: IC card at the gate, or a ticket machine (cash only)"],
      ["u-seat reserved seat (car 4, 43 seats)", "¥2,230 (fare + ¥1,000)", "Reserved-seat machine or JR ticket office at the station (cash or card)"],
      ["u-seat, ticketless reservation", "¥2,030 (fare + ¥800)", "JR-EAST Train Reservation (eki-net), online before you fly"],
      ["Child 6–11", "Half the adult fare", "As for adults"],
      ["Journey time and trains", "37 min (special rapid 33 min)", "6 an hour 9:00–16:00; last train from the airport 23:21"],
      ["Private car to a Sapporo hotel (Airport Taxi)", `${AT_CHITOSE_SAPPORO} per vehicle`, "Booked online in advance; the booking form shows the final price"],
    ],
    checked: "Last checked: 2026-12-16.",
    sources: ["JR Hokkaido Rapid Airport (Japanese)", "JR Hokkaido fares", "JR Hokkaido airport access (English)", "Airport Taxi rates"],
    ctaTransfer: "New Chitose airport transfers on Klook →",
    ctaPass: "JR Hokkaido Rail Pass on Klook →",
    ctaTaxi: `Airport Taxi to Sapporo (${AT_CHITOSE_SAPPORO}) →`,
  },
  ko: {
    label: "예약과 가격",
    heading: "삿포로 쾌속 에어포트는 예약해야 하나요? 가격은 얼마인가요?",
    answer:
      "1~3호차와 5~6호차 자유석(¥1,230)은 예약할 필요가 없습니다. Suica 등 IC카드를 개찰구에 터치하거나 발매기(현금만)에서 승차권을 사면 됩니다. 예약이 필요한 것은 4호차 U시트 지정석 43석뿐이며, 운임에 ¥1,000(JR-EAST Train Reservation, 즉 에키넷 티켓리스 예약 시 ¥800)을 더합니다.",
    head: ["쾌속 에어포트 신치토세공항 ⇄ 삿포로", "성인 편도", "예약·결제 방법"],
    rows: [
      ["결론: 자유석(1~3호차, 5·6호차)", "¥1,230", "예약 불필요. 개찰구에서 IC카드 터치 또는 발매기(현금만)"],
      ["U시트 지정석(4호차, 43석)", "¥2,230(운임 + ¥1,000)", "역 지정석 발매기 또는 JR 창구(현금·카드)"],
      ["U시트 티켓리스 예약", "¥2,030(운임 + ¥800)", "JR-EAST Train Reservation(에키넷)에서 출국 전 온라인 예약"],
      ["어린이 6~11세", "성인 운임의 절반", "성인과 같음"],
      ["소요 시간과 운행", "37분(특별쾌속 33분)", "9:00~16:00 1시간 6편, 공항 출발 막차 23:21"],
      ["삿포로 호텔까지 전용 차량(Airport Taxi)", `차량 1대 ${AT_CHITOSE_SAPPORO}`, "사전 온라인 예약, 최종 요금은 예약 화면에 표시"],
    ],
    checked: "최종 확인: 2026-12-16.",
    sources: ["JR 홋카이도 쾌속 에어포트(일본어)", "JR 홋카이도 운임", "JR 홋카이도 공항 이동 안내(영어)", "Airport Taxi 요금표"],
    ctaTransfer: "클룩 신치토세 공항 픽업 보기 →",
    ctaPass: "클룩 JR 홋카이도 레일패스 →",
    ctaTaxi: `Airport Taxi 삿포로행(${AT_CHITOSE_SAPPORO}) →`,
  },
  "zh-tw": {
    label: "預約與票價",
    heading: "JR 機場快速列車需要預約嗎？票價多少？",
    answer:
      "1–3 號與 5–6 號車的自由席（¥1,230）不必預約：在閘門感應 Suica 等 IC 卡，或在售票機（僅收現金）買票即可。需要預約的只有 4 號車的 u-Seat 指定席 43 席，在車資外加 ¥1,000（在 JR-EAST Train Reservation（eki-net）以無票方式預約為 ¥800）。",
    head: ["JR 機場快速列車 新千歲機場 ⇄ 札幌", "成人單程", "預約與付款方式"],
    rows: [
      ["結論：自由席（1–3、5、6 號車）", "¥1,230", "不必預約；閘門感應 IC 卡，或用售票機（僅收現金）"],
      ["u-Seat 指定席（4 號車，43 席）", "¥2,230（車資 + ¥1,000）", "車站指定席售票機或 JR 售票處（現金或信用卡）"],
      ["u-Seat 無票預約", "¥2,030（車資 + ¥800）", "出發前在 JR-EAST Train Reservation（eki-net）線上預約"],
      ["6–11 歲兒童", "成人票價的一半", "與成人相同"],
      ["車程與班次", "37 分鐘（特別快速 33 分鐘）", "9:00–16:00 每小時 6 班；機場末班 23:21"],
      ["包車直達札幌飯店（Airport Taxi）", `每車 ${AT_CHITOSE_SAPPORO}`, "事先線上預約，最終金額以預約頁面為準"],
    ],
    checked: "最後確認：2026-12-16。",
    sources: ["JR 北海道 機場快速列車（日文）", "JR 北海道 票價", "JR 北海道 機場交通（英文）", "Airport Taxi 價目表"],
    ctaTransfer: "在 Klook 查看新千歲機場接送 →",
    ctaPass: "在 Klook 查看 JR 北海道鐵路周遊券 →",
    ctaTaxi: `Airport Taxi 往札幌（${AT_CHITOSE_SAPPORO}）→`,
  },
  "zh-cn": {
    label: "预约与票价",
    heading: "JR 机场快速列车需要预约吗？票价多少？",
    answer:
      "1–3 号与 5–6 号车的自由席（¥1,230）无需预约：在闸机刷 Suica 等 IC 卡，或在售票机（仅收现金）买票即可。需要预约的只有 4 号车的 u-Seat 指定席 43 席，在车费外加 ¥1,000（在 JR-EAST Train Reservation（eki-net）以无票方式预约为 ¥800）。",
    head: ["JR 机场快速列车 新千岁机场 ⇄ 札幌", "成人单程", "预约与付款方式"],
    rows: [
      ["结论：自由席（1–3、5、6 号车）", "¥1,230", "无需预约；闸机刷 IC 卡，或用售票机（仅收现金）"],
      ["u-Seat 指定席（4 号车，43 席）", "¥2,230（车费 + ¥1,000）", "车站指定席售票机或 JR 售票处（现金或信用卡）"],
      ["u-Seat 无票预约", "¥2,030（车费 + ¥800）", "出发前在 JR-EAST Train Reservation（eki-net）在线预约"],
      ["6–11 岁儿童", "成人票价的一半", "与成人相同"],
      ["车程与班次", "37 分钟（特别快速 33 分钟）", "9:00–16:00 每小时 6 班；机场末班 23:21"],
      ["包车直达札幌酒店（Airport Taxi）", `每车 ${AT_CHITOSE_SAPPORO}`, "提前在线预约，最终金额以预约页面为准"],
    ],
    checked: "最后确认：2026-12-16。",
    sources: ["JR 北海道 机场快速列车（日文）", "JR 北海道 票价", "JR 北海道 机场交通（英文）", "Airport Taxi 价目表"],
    ctaTransfer: "在 Klook 查看新千岁机场接送 →",
    ctaPass: "在 Klook 查看 JR 北海道铁路周游券 →",
    ctaTaxi: `Airport Taxi 前往札幌（${AT_CHITOSE_SAPPORO}）→`,
  },
  th: {
    label: "การจองและราคา",
    heading: "รถไฟ JR Rapid Airport ต้องจองไหม ราคาเท่าไร?",
    answer:
      "ที่นั่งไม่ระบุ (¥1,230) ในตู้ 1–3 และ 5–6 ไม่ต้องจอง แตะบัตร IC อย่าง Suica ที่ประตู หรือซื้อตั๋วจากเครื่อง (เงินสดเท่านั้น) ที่ต้องจองมีเพียงที่นั่ง U-Seat 43 ที่ในตู้ 4 โดยจ่ายเพิ่ม ¥1,000 จากค่าโดยสาร (¥800 หากจองแบบไม่ใช้ตั๋วผ่าน JR-EAST Train Reservation หรือ eki-net)",
    head: ["JR Rapid Airport นิวชิโตเสะ ⇄ ซัปโปโร", "ผู้ใหญ่ เที่ยวเดียว", "วิธีจองและชำระเงิน"],
    rows: [
      ["คำตอบ: ที่นั่งไม่ระบุ (ตู้ 1–3, 5, 6)", "¥1,230", "ไม่ต้องจอง แตะบัตร IC ที่ประตู หรือซื้อจากเครื่อง (เงินสดเท่านั้น)"],
      ["ที่นั่งระบุ U-Seat (ตู้ 4, 43 ที่)", "¥2,230 (ค่าโดยสาร + ¥1,000)", "เครื่องขายตั๋วที่นั่งระบุหรือช่องขายตั๋ว JR ที่สถานี (เงินสดหรือบัตร)"],
      ["U-Seat จองแบบไม่ใช้ตั๋ว", "¥2,030 (ค่าโดยสาร + ¥800)", "JR-EAST Train Reservation (eki-net) จองออนไลน์ก่อนบิน"],
      ["เด็ก 6–11 ปี", "ครึ่งราคาผู้ใหญ่", "เหมือนผู้ใหญ่"],
      ["เวลาเดินทางและความถี่", "37 นาที (Special Rapid 33 นาที)", "9:00–16:00 ชั่วโมงละ 6 ขบวน ขบวนสุดท้ายจากสนามบิน 23:21"],
      ["รถส่วนตัวถึงโรงแรมในซัปโปโร (Airport Taxi)", `คันละ ${AT_CHITOSE_SAPPORO}`, "จองออนไลน์ล่วงหน้า ราคาสุดท้ายแสดงในหน้าจอง"],
    ],
    checked: "ตรวจสอบล่าสุด: 2026-12-16",
    sources: ["JR Hokkaido Rapid Airport (ญี่ปุ่น)", "ค่าโดยสาร JR Hokkaido", "JR Hokkaido การเดินทางจากสนามบิน (อังกฤษ)", "ตารางราคา Airport Taxi"],
    ctaTransfer: "ดูรถรับส่งสนามบินนิวชิโตเสะบน Klook →",
    ctaPass: "ดู JR Hokkaido Rail Pass บน Klook →",
    ctaTaxi: `Airport Taxi ไปซัปโปโร (${AT_CHITOSE_SAPPORO}) →`,
  },
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function AirportRapidBooking() {
  const locale = useComponentLocale();
  const c = COPY[locale];
  const rel = "sponsored nofollow noopener";
  const k = (url: string) => (locale === "en" ? url : klookFor(url, locale));
  return (
    <section className={styles.comparisonSection} data-placement="chitose-rapid-booking">
      <span className={styles.sectionLabel}>{c.label}</span>
      <h2 className={styles.sectionTitle}>{c.heading}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.answer}</p>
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
              {c.rows.map((r, i) => (
                <tr key={r[0]}>
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className={j === 0 ? styles.tdProvider : undefined}
                      style={{ fontSize: "0.88rem", fontWeight: i === 0 ? 700 : undefined }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        {c.checked} {ext(JR_JA, c.sources[0])} ({JR_JA}), {ext(JR_FARES, c.sources[1])} ({JR_FARES}),{" "}
        {ext(JR_EN, c.sources[2])}, {ext(airportTaxiSources.rates, c.sources[3])}.
      </p>
      <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
        <KlookLink href={k(newChitoseAirportTransfers.url)} target="_blank" rel={rel} className={styles.pickCta}>
          {c.ctaTransfer}
        </KlookLink>
        <KlookLink href={k(jrHokkaidoRailPass.url)} target="_blank" rel={rel} className={styles.pickCta}>
          {c.ctaPass}
        </KlookLink>
        <a href={airportTaxiUrls.home} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
          {c.ctaTaxi}
        </a>
      </div>
    </section>
  );
}
