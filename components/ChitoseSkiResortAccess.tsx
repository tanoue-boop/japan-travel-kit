import type { ReactNode } from "react";
import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import { useComponentLocale } from "./componentLocale";
import WinterSkiSameDayCards from "./WinterSkiSameDayCards";
import type { Locale } from "../lib/i18n";

/**
 * "Going to Niseko / Furano / Rusutsu instead?" — the ski-resort table placed directly under the
 * quick answer on all five editions of new-chitose-airport-to-sapporo (task jtk-20261208-04).
 *
 * Why: in the 7 days to 8 Dec the Niseko shuttle (5%) booked from sapporo-to-niseko-transfer, while
 * the airport page — 330 GSC impressions in 28 days (en) and a 19% Bing CTR on zh-tw — sent skiers
 * only one line towards Niseko. The table answers the ski reader's real question (which bus, how
 * long, book or not) and the cards under it are the 5% shuttle, the 6.5% lift + rental and the 20%
 * eSIM (WinterSkiSameDayCards page="chitose").
 *
 * Read by node fetch on 9 Dec 2026:
 *   access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html  Hokkaido Resort Liner,
 *     airport → Niseko ¥6,000 (child ¥5,000), → Rusutsu ¥5,500 (child ¥4,500); airport-bound runs
 *     1 Dec 2026 – 30 Mar 2027, daily; about 2 hr 30 min to the Hirafu 1st car park when direct;
 *     booking required; flight → bus 45 min domestic / 90 international.
 *   access-n.jp/winter2026/skibus/detail/chitose_furano.html  airport → Furano ¥6,000 (child
 *     ¥5,000), 1 Dec 2026 – 30 Mar 2027 daily, booking required; bus → flight 90 min domestic /
 *     150 international. No journey time is printed on either page, so none is given here.
 *   nisekobus.co.jp/timetable/  Sapporo / Chitose – Niseko ski bus 12 Dec 2026 – 22 Mar 2027
 *     (times 10:00, 13:40, 14:40, 15:30 → 13:33, 17:13, 18:13, 19:03 from the Dec 3 read of the PDF).
 *   niseko.ne.jp/en/getting-to-niseko/  from New Chitose: train + local bus 3 hrs, ¥6,200, no booking.
 * Furano by JR: ¥13,520 return Sapporo–Furano via Asahikawa is JR Hokkaido's own example (rail-pass
 * page, checked 2 Dec 2026, see sapporo-furano-area-pass); the Lavender Express is summer only.
 * No Klook price.
 */

const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const FURANO_URL = "https://www.access-n.jp/winter2026/skibus/detail/chitose_furano.html";
const SKIBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const NU_URL = "https://www.niseko.ne.jp/en/getting-to-niseko/";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html";

type Copy = {
  label: string;
  heading: string;
  answer: string;
  head: [string, string, string, string, string];
  rows: string[][];
  checked: string;
  sources: [string, string, string, string, string];
  links: (href: (p: string) => string) => ReactNode;
};

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const COPY: Record<Locale, Copy> = {
  en: {
    label: "Skiing first",
    heading: "Going to Niseko, Furano or Rusutsu Instead?",
    answer:
      "Take a booked ski bus straight from the airport rather than going into Sapporo: the Hokkaido Resort Liner is ¥6,000 to Niseko (about 2 hr 30 min to Hirafu), ¥5,500 to Rusutsu and ¥6,000 to Furano, daily from 1 December 2026 to 30 March 2027. Leave 45 minutes after a domestic landing and 90 after an international one.",
    head: ["Going to", "Way from New Chitose", "Adult one way", "Time", "Book ahead?"],
    rows: [
      ["Niseko (answer)", "Hokkaido Resort Liner, direct ski bus, daily 1 Dec – 30 Mar", "¥6,000 (child ¥5,000)", "About 2 hr 30 min to Hirafu", "Yes — booked stops only"],
      ["Niseko", "Niseko ski bus (Chuo Bus), 4 a day from the domestic terminal, 12 Dec – 22 Mar", "¥6,000", "10:00 → 13:33 (3 hr 33 min with a rest stop)", "Yes"],
      ["Niseko", "JR via Otaru + local bus", "About ¥6,200", "About 3 hr", "No; paper ticket (no IC card to Kutchan)"],
      ["Rusutsu", "Hokkaido Resort Liner, daily 1 Dec – 30 Mar", "¥5,500 (child ¥4,500)", "On the booking page", "Yes"],
      ["Furano", "Hokkaido Resort Liner, daily 1 Dec – 30 Mar", "¥6,000 (child ¥5,000)", "On the booking page", "Yes"],
      ["Furano", "JR: Rapid Airport to Sapporo, then via Asahikawa (no direct train in winter)", "¥1,230 + Sapporo–Furano (¥13,520 return)", "Two changes", "No; Sapporo-Furano Area Pass covers it"],
    ],
    checked: "Last checked: 2026-12-09 (Resort Liner and ski bus); JR Furano fare 2026-12-02.",
    sources: ["Hokkaido Access Network, airport ⇔ Rusutsu/Niseko", "airport ⇔ Furano", "Niseko Bus timetables", "Niseko United, getting to Niseko", "JR Hokkaido rail passes"],
    links: (h) => (
      <>
        Every bus, the train via Otaru and the private car are compared in{" "}
        <Link href={h("/guides/transport/sapporo-to-niseko-transfer")} style={linkStyle}>Sapporo and New Chitose to Niseko</Link>;
        lift prices are in the <Link href={h("/guides/attractions/niseko-lift-ticket")} style={linkStyle}>Niseko lift pass</Link>{" "}
        guide, and lessons and ski day tours in <Link href={h("/guides/attractions/niseko-ski-tours")} style={linkStyle}>Niseko ski tours</Link>.
        For the other two resorts, see the{" "}
        <Link href="/guides/attractions/rusutsu-lift-ticket" style={linkStyle}>Rusutsu lift ticket</Link> and the{" "}
        <Link href="/guides/attractions/furano-lift-ticket" style={linkStyle}>Furano lift ticket</Link>.
      </>
    ),
  },
  "zh-tw": {
    label: "直接去滑雪",
    heading: "要去二世谷、富良野或留壽都？",
    answer:
      "不必先進札幌，從機場直接搭預約制滑雪巴士：北海道 Resort Liner 到二世谷 ¥6,000（到比羅夫約 2 小時 30 分）、到留壽都 ¥5,500、到富良野 ¥6,000，2026 年 12 月 1 日至 2027 年 3 月 30 日每天行駛。國內線抵達後請預留 45 分鐘，國際線 90 分鐘。",
    head: ["目的地", "從新千歲出發的方式", "成人單程", "所需時間", "需要預約？"],
    rows: [
      ["二世谷（推薦）", "北海道 Resort Liner 直達滑雪巴士，12/1–3/30 每天", "¥6,000（兒童 ¥5,000）", "到比羅夫約 2 小時 30 分", "需要，只停靠已預約的站"],
      ["二世谷", "二世谷滑雪巴士（中央巴士），國內線航廈每天 4 班，12/12–3/22", "¥6,000", "10:00 → 13:33（含休息約 3 小時 33 分）", "需要"],
      ["二世谷", "JR 經小樽轉乘＋當地巴士", "約 ¥6,200", "約 3 小時", "不需要；需買紙本車票（到俱知安不能用 IC 卡）"],
      ["留壽都", "北海道 Resort Liner，12/1–3/30 每天", "¥5,500（兒童 ¥4,500）", "見預約頁面", "需要"],
      ["富良野", "北海道 Resort Liner，12/1–3/30 每天", "¥6,000（兒童 ¥5,000）", "見預約頁面", "需要"],
      ["富良野", "JR：機場快速到札幌，再經旭川（冬季無直達列車）", "¥1,230＋札幌–富良野（來回 ¥13,520）", "轉車 2 次", "不需要；札幌-富良野地區周遊券適用"],
    ],
    checked: "最後確認：2026-12-09（Resort Liner 與滑雪巴士）；JR 富良野票價 2026-12-02。",
    sources: ["北海道 Access Network：機場 ⇔ 留壽都・二世谷", "機場 ⇔ 富良野", "二世谷巴士時刻表", "Niseko United 交通指南", "JR 北海道周遊券"],
    links: (h) => (
      <>
        所有巴士、經小樽的 JR 與包車比較，請看
        <Link href={h("/guides/transport/sapporo-to-niseko-transfer")} style={linkStyle}>札幌到二世谷巴士</Link>；
        纜車票價在<Link href={h("/guides/attractions/niseko-lift-ticket")} style={linkStyle}>二世谷纜車券</Link>，
        滑雪課程與一日遊在<Link href={h("/guides/attractions/niseko-ski-tours")} style={linkStyle}>二世谷滑雪行程</Link>。
      </>
    ),
  },
  "zh-cn": {
    label: "直接去滑雪",
    heading: "要去二世谷、富良野或留寿都？",
    answer:
      "不必先进札幌，从机场直接坐预约制滑雪巴士：北海道 Resort Liner 到二世谷 ¥6,000（到比罗夫约 2 小时 30 分）、到留寿都 ¥5,500、到富良野 ¥6,000，2026 年 12 月 1 日至 2027 年 3 月 30 日每天运行。国内航班抵达后请预留 45 分钟，国际航班 90 分钟。",
    head: ["目的地", "从新千岁出发的方式", "成人单程", "所需时间", "需要预约？"],
    rows: [
      ["二世谷（推荐）", "北海道 Resort Liner 直达滑雪巴士，12/1–3/30 每天", "¥6,000（儿童 ¥5,000）", "到比罗夫约 2 小时 30 分", "需要，只停靠已预约的站"],
      ["二世谷", "二世谷滑雪巴士（中央巴士），国内线航站楼每天 4 班，12/12–3/22", "¥6,000", "10:00 → 13:33（含休息约 3 小时 33 分）", "需要"],
      ["二世谷", "JR 经小樽换乘＋当地巴士", "约 ¥6,200", "约 3 小时", "不需要；需买纸质车票（到俱知安不能用 IC 卡）"],
      ["留寿都", "北海道 Resort Liner，12/1–3/30 每天", "¥5,500（儿童 ¥4,500）", "见预约页面", "需要"],
      ["富良野", "北海道 Resort Liner，12/1–3/30 每天", "¥6,000（儿童 ¥5,000）", "见预约页面", "需要"],
      ["富良野", "JR：机场快速到札幌，再经旭川（冬季无直达列车）", "¥1,230＋札幌–富良野（往返 ¥13,520）", "换乘 2 次", "不需要；札幌-富良野地区周游券适用"],
    ],
    checked: "最后确认：2026-12-09（Resort Liner 与滑雪巴士）；JR 富良野票价 2026-12-02。",
    sources: ["北海道 Access Network：机场 ⇔ 留寿都・二世谷", "机场 ⇔ 富良野", "二世谷巴士时刻表", "Niseko United 交通指南", "JR 北海道周游券"],
    links: (h) => (
      <>
        所有巴士、经小樽的 JR 与包车比较，请看
        <Link href={h("/guides/transport/sapporo-to-niseko-transfer")} style={linkStyle}>札幌到二世谷交通</Link>；
        缆车票价在<Link href={h("/guides/attractions/niseko-lift-ticket")} style={linkStyle}>二世谷缆车券</Link>，
        滑雪课程与一日游在<Link href={h("/guides/attractions/niseko-ski-tours")} style={linkStyle}>二世谷滑雪行程</Link>。
      </>
    ),
  },
  ko: {
    label: "바로 스키장으로",
    heading: "니세코·후라노·루스츠로 바로 간다면?",
    answer:
      "삿포로를 거치지 말고 공항에서 예약제 스키 버스를 타세요. 홋카이도 리조트 라이너는 니세코 ¥6,000(히라후까지 약 2시간 30분), 루스츠 ¥5,500, 후라노 ¥6,000이며 2026년 12월 1일부터 2027년 3월 30일까지 매일 운행합니다. 국내선 도착 후 45분, 국제선 도착 후 90분 여유를 두세요.",
    head: ["목적지", "신치토세 출발 방법", "성인 편도", "소요 시간", "예약 필요?"],
    rows: [
      ["니세코(추천)", "홋카이도 리조트 라이너 직행 스키 버스, 12/1–3/30 매일", "¥6,000(어린이 ¥5,000)", "히라후까지 약 2시간 30분", "필요 — 예약한 정류장만 정차"],
      ["니세코", "니세코 스키 버스(주오버스), 국내선 터미널 하루 4편, 12/12–3/22", "¥6,000", "10:00 → 13:33(휴게 포함 3시간 33분)", "필요"],
      ["니세코", "JR 오타루 환승＋현지 버스", "약 ¥6,200", "약 3시간", "불필요; 종이 승차권(구찬까지 IC 카드 불가)"],
      ["루스츠", "홋카이도 리조트 라이너, 12/1–3/30 매일", "¥5,500(어린이 ¥4,500)", "예약 페이지 참고", "필요"],
      ["후라노", "홋카이도 리조트 라이너, 12/1–3/30 매일", "¥6,000(어린이 ¥5,000)", "예약 페이지 참고", "필요"],
      ["후라노", "JR: 쾌속 에어포트로 삿포로, 아사히카와 경유(겨울 직행 열차 없음)", "¥1,230＋삿포로–후라노(왕복 ¥13,520)", "환승 2회", "불필요; 삿포로-후라노 에어리어 패스 적용"],
    ],
    checked: "마지막 확인: 2026-12-09(리조트 라이너·스키 버스), JR 후라노 운임 2026-12-02.",
    sources: ["홋카이도 액세스 네트워크: 공항 ⇔ 루스츠·니세코", "공항 ⇔ 후라노", "니세코 버스 시간표", "Niseko United 교통 안내", "JR 홋카이도 패스"],
    links: (h) => (
      <>
        모든 버스와 오타루 경유 JR, 전용 차량 비교는{" "}
        <Link href={h("/guides/transport/sapporo-to-niseko-transfer")} style={linkStyle}>삿포로에서 니세코 가는 법</Link>, 리프트 요금은{" "}
        <Link href={h("/guides/attractions/niseko-lift-ticket")} style={linkStyle}>니세코 리프트권</Link>, 강습과 당일 투어는{" "}
        <Link href={h("/guides/attractions/niseko-ski-tours")} style={linkStyle}>니세코 스키 투어</Link>에 있습니다.
      </>
    ),
  },
  th: {
    label: "ไปลานสกีเลย",
    heading: "จะไปนิเซโกะ ฟุราโนะ หรือรุสุทสึแทน?",
    answer:
      "ไม่ต้องเข้าซัปโปโรก่อน ขึ้นรถบัสสกีแบบจองล่วงหน้าจากสนามบินได้เลย: Hokkaido Resort Liner ไปนิเซโกะ ¥6,000 (ถึงฮิราฟุราว 2 ชั่วโมง 30 นาที) ไปรุสุทสึ ¥5,500 และไปฟุราโนะ ¥6,000 วิ่งทุกวัน 1 ธันวาคม 2026 – 30 มีนาคม 2027 เผื่อเวลา 45 นาทีหลังเที่ยวบินในประเทศถึง และ 90 นาทีหลังเที่ยวบินระหว่างประเทศ",
    head: ["ปลายทาง", "วิธีเดินทางจากนิวชิโตเสะ", "ผู้ใหญ่ เที่ยวเดียว", "เวลา", "ต้องจองไหม?"],
    rows: [
      ["นิเซโกะ (แนะนำ)", "Hokkaido Resort Liner รถบัสสกีตรง ทุกวัน 1/12–30/3", "¥6,000 (เด็ก ¥5,000)", "ถึงฮิราฟุราว 2 ชม. 30 นาที", "ต้องจอง จอดเฉพาะจุดที่จอง"],
      ["นิเซโกะ", "รถบัสสกีนิเซโกะ (Chuo Bus) วันละ 4 เที่ยวจากอาคารในประเทศ 12/12–22/3", "¥6,000", "10:00 → 13:33 (รวมพัก 3 ชม. 33 นาที)", "ต้องจอง"],
      ["นิเซโกะ", "JR เปลี่ยนที่โอตารุ + รถบัสท้องถิ่น", "ราว ¥6,200", "ราว 3 ชม.", "ไม่ต้อง ซื้อตั๋วกระดาษ (ใช้ IC ไปคุตจังไม่ได้)"],
      ["รุสุทสึ", "Hokkaido Resort Liner ทุกวัน 1/12–30/3", "¥5,500 (เด็ก ¥4,500)", "ดูในหน้าจอง", "ต้องจอง"],
      ["ฟุราโนะ", "Hokkaido Resort Liner ทุกวัน 1/12–30/3", "¥6,000 (เด็ก ¥5,000)", "ดูในหน้าจอง", "ต้องจอง"],
      ["ฟุราโนะ", "JR: Rapid Airport ไปซัปโปโร แล้วผ่านอาซาฮิกาวะ (ฤดูหนาวไม่มีรถไฟตรง)", "¥1,230 + ซัปโปโร–ฟุราโนะ (ไปกลับ ¥13,520)", "เปลี่ยน 2 ต่อ", "ไม่ต้อง ใช้ Sapporo-Furano Area Pass ได้"],
    ],
    checked: "ตรวจสอบล่าสุด: 2026-12-09 (Resort Liner และรถบัสสกี) ค่าโดยสาร JR ฟุราโนะ 2026-12-02",
    sources: ["Hokkaido Access Network: สนามบิน ⇔ รุสุทสึ/นิเซโกะ", "สนามบิน ⇔ ฟุราโนะ", "ตารางรถ Niseko Bus", "Niseko United วิธีเดินทาง", "JR Hokkaido rail pass"],
    links: (h) => (
      <>
        เปรียบเทียบรถบัสทุกสาย JR ผ่านโอตารุ และรถส่วนตัวได้ที่{" "}
        <Link href={h("/guides/transport/sapporo-to-niseko-transfer")} style={linkStyle}>ซัปโปโรไปนิเซโกะ</Link> ราคาลิฟต์อยู่ใน{" "}
        <Link href={h("/guides/attractions/niseko-lift-ticket")} style={linkStyle}>ตั๋วลิฟต์นิเซโกะ</Link> ส่วนคลาสสกีและทัวร์วันเดียวอยู่ใน{" "}
        <Link href={h("/guides/attractions/niseko-ski-tours")} style={linkStyle}>ทัวร์สกีนิเซโกะ</Link>
      </>
    ),
  },
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

export default function ChitoseSkiResortAccess() {
  const locale = useComponentLocale();
  const c = COPY[locale];
  const h = (p: string) => (locale === "en" ? p : `/${locale}${p}`);
  return (
    <>
      <section className={styles.comparisonSection} data-placement="chitose-ski-resorts">
        <span className={styles.sectionLabel}>{c.label}</span>
        <h2 className={styles.sectionTitle}>{c.heading}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.answer}</p>
        <div className={styles.tableWrap}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {c.head.map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((cells, i) => (
                  <tr key={i}>
                    {cells.map((cell, j) => (
                      <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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
          {c.checked} {ext(LINER_URL, c.sources[0])}; {ext(FURANO_URL, c.sources[1])}; {ext(SKIBUS_URL, c.sources[2])};{" "}
          {ext(NU_URL, c.sources[3])}; {ext(JRH_PASS_URL, c.sources[4])}.
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>{c.links(h)}</p>
      </section>
      <WinterSkiSameDayCards page="chitose" />
    </>
  );
}
