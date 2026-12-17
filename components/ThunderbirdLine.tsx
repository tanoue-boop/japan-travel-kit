import type { ReactNode } from "react";
import KlookActLine from "./KlookActLine";
import { thunderbirdTickets } from "../lib/klook-links-act1211";
import { klookFor } from "../lib/klook-locale";

/**
 * Osaka / Kyoto → Kanazawa by the Thunderbird and the Hokuriku Shinkansen — one line
 * and one Klook button under the "from Osaka or Kyoto" paragraph of the Kanazawa
 * pages (task jtk-20261211-04). GA4 placement act-1211-thunderbird.
 * Read 11 Dec 2026 on JR West: the Tsuruga transfer page and the HOKURIKU One-way
 * Ticket page (¥8,000 adult from Osaka city, ¥6,500 from Kyoto city to Kanazawa).
 */
type Locale = "en" | "ko" | "zh-tw" | "zh-cn" | "th";

const TSURUGA_URL = "https://www.westjr.co.jp/global/en/howto/tsuruga_change/";
const ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--red)" }}>
    {label}
  </a>
);

const COPY: Record<Locale, { title: string; text: ReactNode; cta: string }> = {
  en: {
    title: "Osaka or Kyoto to Kanazawa: Thunderbird + Hokuriku Shinkansen",
    text: (
      <>
        the Limited Express Thunderbird runs from Osaka Station via Kyoto to Tsuruga, where you change to the
        Hokuriku Shinkansen for Kanazawa through the transfer gate (insert all paper tickets together). JR
        West&apos;s HOKURIKU One-way Ticket for visitors covers both trains: ¥8,000 adult from Osaka city, ¥6,500 from
        Kyoto city. Last checked: 2026-12-11, {ext(TSURUGA_URL, "JR West Tsuruga transfer")} and{" "}
        {ext(ONEWAY_URL, "HOKURIKU One-way Ticket")}.
      </>
    ),
    cta: "Thunderbird tickets on Klook →",
  },
  ko: {
    title: "오사카·교토 → 가나자와: 선더버드 + 호쿠리쿠 신칸센",
    text: (
      <>
        특급 선더버드는 오사카역에서 교토를 거쳐 쓰루가까지 운행하며, 쓰루가에서 환승 개찰구를 지나 가나자와행 호쿠리쿠 신칸센으로
        갈아탑니다(종이 승차권은 모두 함께 넣기). JR 서일본의 외국인용 HOKURIKU One-way Ticket은 두 열차를 모두 포함하며 성인
        오사카 시내 출발 ¥8,000, 교토 시내 출발 ¥6,500입니다. 최종 확인: 2026-12-11, {ext(TSURUGA_URL, "JR 서일본 쓰루가 환승")}·
        {ext(ONEWAY_URL, "HOKURIKU One-way Ticket")}.
      </>
    ),
    cta: "Klook에서 선더버드 티켓 보기 →",
  },
  "zh-tw": {
    title: "大阪・京都→金澤：雷鳥號＋北陸新幹線",
    text: (
      <>
        特急雷鳥號（Thunderbird）從大阪站經京都開到敦賀，在敦賀經轉乘閘門換搭北陸新幹線前往金澤（紙本車票請全部一起投入）。JR西日本給外國旅客的
        HOKURIKU One-way Ticket 兩段都包含：成人大阪市區出發 ¥8,000、京都市區出發 ¥6,500。最近確認：2026-12-11，
        {ext(TSURUGA_URL, "JR西日本 敦賀轉乘")}、{ext(ONEWAY_URL, "HOKURIKU One-way Ticket")}。
      </>
    ),
    cta: "在 Klook 查看雷鳥號車票 →",
  },
  "zh-cn": {
    title: "大阪・京都→金泽：雷鸟号＋北陆新干线",
    text: (
      <>
        特急雷鸟号（Thunderbird）从大阪站经京都开往敦贺，在敦贺经换乘闸机换乘北陆新干线前往金泽（纸质车票请全部一起投入）。JR西日本面向外国游客的
        HOKURIKU One-way Ticket 两段都包含：成人大阪市区出发 ¥8,000、京都市区出发 ¥6,500。最近核实日期：2026-12-11，
        {ext(TSURUGA_URL, "JR西日本 敦贺换乘")}、{ext(ONEWAY_URL, "HOKURIKU One-way Ticket")}。
      </>
    ),
    cta: "在 Klook 查看雷鸟号车票 →",
  },
  th: {
    title: "โอซาก้า・เกียวโต → คานาซาวะ: Thunderbird + ชินคันเซ็นโฮคุริคุ",
    text: (
      <>
        รถด่วนพิเศษ Thunderbird วิ่งจากสถานีโอซาก้าผ่านเกียวโตไปถึงสึรุกะ แล้วเปลี่ยนขบวนเป็นชินคันเซ็นโฮคุริคุไปคานาซาวะผ่านประตูตรวจตั๋วสำหรับเปลี่ยนขบวน (ถ้าใช้ตั๋วกระดาษ ให้สอดตั๋วทุกใบพร้อมกัน) ตั๋ว HOKURIKU One-way Ticket ของ JR West สำหรับนักท่องเที่ยวใช้กับทั้งสองขบวนได้ ค่าโดยสารผู้ใหญ่จากเขตเมืองโอซาก้า ¥8,000 และจากเขตเมืองเกียวโต ¥6,500 ตรวจสอบล่าสุด: 2026-12-11, {ext(TSURUGA_URL, "วิธีเปลี่ยนขบวนที่สถานีสึรุกะ (JR West)")} และ {ext(ONEWAY_URL, "HOKURIKU One-way Ticket")}
      </>
    ),
    cta: "ดูตั๋ว Thunderbird บน Klook →",
  },
};

export default function ThunderbirdLine({ locale = "en" }: { locale?: Locale }) {
  const c = COPY[locale];
  const href = locale === "en" ? thunderbirdTickets.url : klookFor(thunderbirdTickets.url, locale);
  return <KlookActLine placement="act-1211-thunderbird" title={c.title} text={c.text} href={href} cta={c.cta} />;
}
