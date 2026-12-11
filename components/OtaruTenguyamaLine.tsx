import type { ReactNode } from "react";
import KlookActLine from "./KlookActLine";
import { otaruTenguyamaRopeway, TENGUYAMA_OFFICIAL_URL } from "../lib/klook-links-act1211";
import { klookFor } from "../lib/klook-locale";

/**
 * "Otaru Tenguyama Ropeway: night view & ski area" — one line and one Klook button
 * under the Otaru paragraph of the Hokkaido pages (task jtk-20261211-04).
 * GA4 placement act-1211-otaru. Every figure is the operator's own, read
 * 11 Dec 2026 on tenguyama.ckk.chuo-bus.co.jp (see lib/klook-links-act1211.ts).
 */
type Locale = "en" | "ko" | "zh-tw" | "zh-cn" | "th";

const official = (label: string) => (
  <a href={TENGUYAMA_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--red)" }}>
    {label}
  </a>
);

const COPY: Record<Locale, { title: string; text: ReactNode; cta: string }> = {
  en: {
    title: "Otaru Tenguyama Ropeway: night view & ski area",
    text: (
      <>
        a 5-minute ride above the town to what the operator calls one of Hokkaido&apos;s three major night
        views. Winter season 28 Nov 2026 – 28 Mar 2027, every 12 minutes from 9:00, last ride up 19:48 and
        down 20:00 (earlier on 31 Dec and 1–3 Jan); round trip ¥2,000 adult, ¥1,000 child. The ski area&apos;s
        pair lift runs 19 Dec – 22 Mar in daytime only, with no night skiing. Last checked: 2026-12-11, {official("official hours & fares")}.
      </>
    ),
    cta: "Tenguyama ropeway ticket on Klook →",
  },
  ko: {
    title: "오타루 덴구야마 로프웨이: 야경과 스키장",
    text: (
      <>
        시내 위로 5분 타고 올라가면 운영사가 홋카이도 3대 야경 중 하나라고 소개하는 전망대입니다. 겨울 시즌은
        2026년 11월 28일~2027년 3월 28일, 9:00부터 12분 간격, 상행 막차 19:48·하행 막차 20:00(12/31, 1/1~3은
        단축), 왕복 성인 ¥2,000·어린이 ¥1,000. 스키장 페어 리프트는 12/19~3/22 낮에만 운행하며 야간 스키는
        없습니다. Last checked: 2026-12-11, {official("공식 운행 시간·요금")}.
      </>
    ),
    cta: "Klook에서 덴구야마 로프웨이 티켓 보기 →",
  },
  "zh-tw": {
    title: "小樽天狗山纜車：夜景與滑雪場",
    text: (
      <>
        從市區搭乘約5分鐘上山，營運公司稱這裡是北海道三大夜景之一。冬季營運 2026年11月28日～2027年3月28日，9:00 起每12分鐘一班，上行末班
        19:48、下行末班 20:00（12/31、1/1～3 提早結束），來回成人 ¥2,000、兒童 ¥1,000。滑雪場雙人吊椅 12/19～3/22
        只在白天營運，沒有夜間滑雪。Last checked: 2026-12-11，{official("官方營業時間與票價")}。
      </>
    ),
    cta: "在 Klook 查看天狗山纜車票 →",
  },
  "zh-cn": {
    title: "小樽天狗山缆车：夜景与滑雪场",
    text: (
      <>
        从市区乘坐约5分钟上山，运营公司称这里是北海道三大夜景之一。冬季运营 2026年11月28日～2027年3月28日，9:00 起每12分钟一班，上行末班
        19:48、下行末班 20:00（12/31、1/1～3 提前结束），往返成人 ¥2,000、儿童 ¥1,000。滑雪场双人吊椅 12/19～3/22
        只在白天运营，没有夜间滑雪。Last checked: 2026-12-11，{official("官方营业时间与票价")}。
      </>
    ),
    cta: "在 Klook 查看天狗山缆车票 →",
  },
  th: {
    title: "กระเช้าเท็งงุยามะ โอตารุ: วิวกลางคืนและลานสกี",
    text: (
      <>
        นั่งกระเช้า 5 นาทีขึ้นไปชมวิวที่ผู้ให้บริการระบุว่าเป็นหนึ่งในสามวิวกลางคืนที่ดีที่สุดของฮอกไกโด ฤดูหนาวเปิด 28 พ.ย. 2026 – 28 มี.ค. 2027 ทุก 12 นาทีตั้งแต่ 9:00 เที่ยวขึ้นสุดท้าย 19:48 เที่ยวลงสุดท้าย 20:00 (31 ธ.ค. และ 1–3 ม.ค. ปิดเร็วกว่า) ไป-กลับผู้ใหญ่ ¥2,000 เด็ก ¥1,000 ลิฟต์คู่ของลานสกีเปิด 19 ธ.ค. – 22 มี.ค. เฉพาะกลางวัน ไม่มีสกีกลางคืน Last checked: 2026-12-11, {official("เวลาและราคาทางการ")}
      </>
    ),
    cta: "ดูตั๋วกระเช้าเท็งงุยามะบน Klook →",
  },
};

export default function OtaruTenguyamaLine({ locale = "en" }: { locale?: Locale }) {
  const c = COPY[locale];
  const href = locale === "en" ? otaruTenguyamaRopeway.url : klookFor(otaruTenguyamaRopeway.url, locale);
  return <KlookActLine placement="act-1211-otaru" title={c.title} text={c.text} href={href} cta={c.cta} />;
}
