import JwCouponNote from "./JwCouponNote";
import EsimQuickLine from "./EsimQuickLine";
import { useComponentLocale } from "./componentLocale";
import { JW_ESIM_URL, JW_REL, jwEsim5g } from "../lib/japan-wireless";
import { AT_HANEDA_FROM, AT_NARITA_FROM, INBOUND_REL, airportTaxiUrls } from "../lib/inbound-partners";
import type { Locale } from "../lib/i18n";

/**
 * "Use it as soon as you land" — one short block before the first heading of the airport and
 * arrival pages (task jtk-20261213-P01, 13 Dec 2026).
 *
 * Why: in the week of 7 Dec the airport pages were the ones sending readers to Airport Taxi and
 * Japan Bullet Train, while eSIM clicks stayed low; a reader looking up the airport train has
 * usually not bought data yet.
 *
 * Contents:
 * - `simbye` — the existing EsimQuickLine (Simbye 25% code, Klook, Airalo). Off on pages that
 *   already carry EsimQuickLine, so it is never shown twice.
 * - Japan Wireless eSIM — the task's link (japan-wireless.com/esim?via=masaru). Its 5G Unlimited
 *   7-day price was re-read on choosePlan?via=masaru on 13 Dec 2026 (.a47tmp/plans.mjs): US$28.28,
 *   the same as lib/japan-wireless.ts. pages/_app.tsx reports /esim links as product_type "esim",
 *   so these clicks send esim_click as well as affiliate_click.
 * - `airportTaxi` — Airport Taxi (Narita / Haneda only, so Tokyo pages only), links from
 *   lib/inbound-partners.ts (via=masaru). /en/rates re-read 13 Dec 2026: ¥14,700 / ¥22,700 flat
 *   for the 23 wards; zone fares from 17 Dec 2026, so the line shows the lowest zone (A01, 15 Dec).
 *
 * Measurement: data-placement="arrival-quick" on the wrapper (the Simbye line keeps its own
 * "esim-quick-line").
 */
export const ARRIVAL_PLACEMENT = "arrival-quick";

type Copy = {
  lead: string;
  jw: (price: string) => string;
  jwLink: string;
  at: (haneda: string, narita: string) => string;
  fromNarita: string;
  fromHaneda: string;
  note: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    lead: "Ready the moment you land:",
    jw: (p) =>
      `Japan Wireless eSIM — 5G unlimited on KDDI, 7 days ${p}; the QR code comes straight after purchase and the line connects on arrival, with no ID check.`,
    jwLink: "Japan Wireless eSIM →",
    at: (h, n) =>
      `Airport Taxi — fixed-fare car to Tokyo's 23 wards by zone, from ${h} (Haneda) / ${n} (Narita), tolls included; free cancellation until 18:00 JST the day before.`,
    fromNarita: "From Narita →",
    fromHaneda: "From Haneda →",
    note: "(affiliate links)",
  },
  ko: {
    lead: "도착 직후 필요한 서비스:",
    jw: (p) =>
      `Japan Wireless eSIM — KDDI 5G 무제한 7일 ${p}. 구매 직후 QR 코드를 받고 일본 도착 시 바로 연결되며 별도의 본인 확인 절차가 필요 없습니다.`,
    jwLink: "Japan Wireless eSIM 보기 →",
    at: (h, n) =>
      `Airport Taxi — 도쿄 23구까지 지역별 정액 요금 적용, 하네다 ${h}~·나리타 ${n}~(고속도로 통행료 포함). 전날 18:00(일본 시간)까지 무료 취소.`,
    fromNarita: "나리타 출발 →",
    fromHaneda: "하네다 출발 →",
    note: "(제휴 링크)",
  },
  "zh-tw": {
    lead: "抵達日本後即可使用：",
    jw: (p) => `Japan Wireless eSIM — KDDI 5G 網路吃到飽，7 天 ${p}；購買後立即收到 QR Code，抵達日本即可連線，無須身分驗證。`,
    jwLink: "查看 Japan Wireless eSIM →",
    at: (h, n) => `Airport Taxi — 東京 23 區依目的地採固定費率收費，羽田 ${h} 起、成田 ${n} 起（含高速公路費）；前一天 18:00（日本時間）前免費取消。`,
    fromNarita: "成田出發 →",
    fromHaneda: "羽田出發 →",
    note: "（聯盟行銷連結）",
  },
  "zh-cn": {
    lead: "抵达日本即可使用：",
    jw: (p) => `Japan Wireless eSIM — KDDI 5G 7 天无限流量套餐 ${p}；购买后立即收到二维码，抵达日本即可联网，无需身份验证。`,
    jwLink: "查看 Japan Wireless eSIM →",
    at: (h, n) => `Airport Taxi — 东京 23 区实行分区固定收费，羽田 ${h} 起、成田 ${n} 起（含高速公路通行费）；最晚可于前一天 18:00（日本时间）免费取消。`,
    fromNarita: "从成田机场出发 →",
    fromHaneda: "从羽田机场出发 →",
    note: "（推广联盟链接）",
  },
  th: {
    lead: "ใช้ได้ทันทีที่ลงเครื่อง:",
    jw: (p) =>
      `Japan Wireless eSIM — อินเทอร์เน็ต 5G ไม่จำกัดบนเครือข่าย KDDI 7 วัน ${p} ได้รับ QR code ทันทีหลังซื้อ และเริ่มใช้งานได้เมื่อเดินทางถึงญี่ปุ่น ไม่ต้องยืนยันตัวตน`,
    jwLink: "ดู Japan Wireless eSIM →",
    at: (h, n) =>
      `Airport Taxi — ค่าโดยสารแบบเหมาจ่ายตามโซนสำหรับการเดินทางไป 23 เขตของโตเกียว จากฮาเนดะเริ่มต้น ${h} จากนาริตะเริ่มต้น ${n} รวมค่าทางด่วน ยกเลิกได้ฟรีจนถึง 18:00 น. (เวลาญี่ปุ่น) ของวันก่อนเดินทาง`,
    fromNarita: "จากนาริตะ →",
    fromHaneda: "จากฮาเนดะ →",
    note: "(ลิงก์พันธมิตร)",
  },
};

export default function ArrivalQuickBlock({
  simbye = false,
  airportTaxi = false,
  placement = ARRIVAL_PLACEMENT,
  lead,
}: {
  simbye?: boolean;
  airportTaxi?: boolean;
  /** 15 Dec 2026 (task-jtk-20261215-P01): a page-specific GA4 placement for the wrapper. */
  placement?: string;
  /** Replaces the "Ready the moment you land" lead on a non-airport page. */
  lead?: string;
}) {
  const locale = useComponentLocale();
  const copy = COPY[locale];
  const jw = jwEsim5g(7);
  if (!jw) return null;
  const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
  const wrapStyle = {
    border: "1px solid var(--rule)",
    borderLeft: "3px solid var(--accent)",
    padding: "0.65rem 0.9rem",
    margin: "0 0 1.5rem",
    fontSize: "0.86rem",
    lineHeight: 1.6,
    color: "var(--text)",
  } as const;
  return (
    <>
      {simbye && <EsimQuickLine />}
      <div data-placement={placement} style={wrapStyle}>
        <strong>{lead ?? copy.lead}</strong>
        <ul style={{ margin: "0.35rem 0 0", paddingLeft: "1.1rem" }}>
          <li>
            {copy.jw(`US$${jw.usd.toFixed(2)}`)}{" "}
            <a href={JW_ESIM_URL} target="_blank" rel={JW_REL} style={linkStyle}>
              {copy.jwLink}
            </a>
            <JwCouponNote locale={locale} product="esim" inline />
          </li>
          {airportTaxi && (
            <li>
              {copy.at(AT_HANEDA_FROM, AT_NARITA_FROM)}{" "}
              <a href={airportTaxiUrls.fromHaneda} target="_blank" rel={INBOUND_REL} style={linkStyle}>
                {copy.fromHaneda}
              </a>{" "}
              ·{" "}
              <a href={airportTaxiUrls.fromNarita} target="_blank" rel={INBOUND_REL} style={linkStyle}>
                {copy.fromNarita}
              </a>
            </li>
          )}
        </ul>
        <span style={{ color: "var(--text-muted)" }}>{copy.note}</span>
      </div>
    </>
  );
}
