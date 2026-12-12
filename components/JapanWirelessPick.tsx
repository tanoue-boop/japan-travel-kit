import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import type { Locale } from "../lib/i18n";
import { JW_CHECKED, JW_MAX_DEVICES, JW_REL, jwPocketWifiUrl, jwPrice } from "../lib/japan-wireless";
import JwCouponNote from "./JwCouponNote";

/**
 * The #1 pocket WiFi pick (task jtk-20261209-A46): Japan Wireless, the site's own pocket WiFi
 * affiliate (10%). Placed above the existing Klook / Sakura Mobile buttons, which stay where
 * they were, one step lower. Every claim here is on japan-wireless.com (read 9 Dec 2026, see
 * lib/japan-wireless.ts): counters at Narita T1/T2, Haneda T3 and Kansai T1 or hotel
 * delivery; prepaid return envelope in any post box by noon the day after the rental ends;
 * no daily cap / FUP / throttling; up to 8 devices, "Family & Group".
 *
 * `placement` lands in affiliate_click (data-placement) so each block has its own GA4 line.
 */
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const W7 = jwPrice(7);
const W14 = jwPrice(14);
const EACH4 = yen(Math.round(W7 / 4));

type Copy = { badge: string; title: string; points: string[]; price: string; cta: string; note: string };

const COPY: Record<Locale, Copy> = {
  en: {
    badge: "Our #1 pocket WiFi pick",
    title: "Japan Wireless: unlimited pocket WiFi for families and groups",
    points: [
      "Pick up at the airport — Narita (Terminals 1 and 2), Haneda (Terminal 3) or Kansai (Terminal 1) — or have it delivered to your hotel",
      "Return by post: drop the prepaid envelope in any post box in Japan by noon the day after the rental ends",
      "Unlimited data with no daily cap, no fair-usage policy and no throttling",
      `One router for up to ${JW_MAX_DEVICES} devices, so a family or group shares a single rental`,
    ],
    price: `7 days ${yen(W7)} (${EACH4} each for 4 people), 14 days ${yen(W14)} — one router, tax and the ¥500 delivery fee included.`,
    cta: "Check Japan Wireless prices and dates →",
    note: `Prices and terms from japan-wireless.com, checked ${JW_CHECKED}.`,
  },
  ko: {
    badge: "포켓와이파이 1순위 추천",
    title: "Japan Wireless: 가족·그룹을 위한 무제한 포켓와이파이",
    points: [
      "나리타(제1·제2터미널), 하네다(제3터미널), 간사이(제1터미널) 공항 카운터에서 받거나 호텔로 배송",
      "반납은 우편으로: 대여 종료 다음 날 정오까지 선불 반납 봉투를 일본 우체통에 넣으면 끝",
      "하루 제한, 공정 사용 정책, 속도 제한이 없는 무제한 데이터",
      `라우터 1대에 최대 ${JW_MAX_DEVICES}대 기기 연결, 가족이나 그룹이 1대를 함께 사용`,
    ],
    price: `7일 ${yen(W7)}(4명이면 1인당 ${EACH4}), 14일 ${yen(W14)} — 라우터 1대, 세금과 배송료 ¥500 포함.`,
    cta: "Japan Wireless 요금·날짜 확인 →",
    note: `요금과 조건은 japan-wireless.com 기준, ${JW_CHECKED} 확인.`,
  },
  "zh-tw": {
    badge: "分享器首選推薦",
    title: "Japan Wireless：適合家庭與團體的吃到飽分享器",
    points: [
      "可在成田（第 1、第 2 航廈）、羽田（第 3 航廈）、關西（第 1 航廈）機場櫃檯領取，或寄送到飯店",
      "郵寄歸還：租期結束隔天中午前，把預付回郵信封投入日本任一郵筒即可",
      "無每日上限、無公平使用政策、不降速的吃到飽流量",
      `一台最多可同時連接 ${JW_MAX_DEVICES} 台裝置，全家或團體共用一台即可`,
    ],
    price: `7 天 ${yen(W7)}（4 人分攤每人 ${EACH4}），14 天 ${yen(W14)}——一台分享器，含稅及 ¥500 運費。`,
    cta: "查看 Japan Wireless 價格與日期 →",
    note: `價格與條件依 japan-wireless.com，${JW_CHECKED} 確認。`,
  },
  "zh-cn": {
    badge: "随身 WiFi 首选推荐",
    title: "Japan Wireless：适合家庭和团体的无限流量随身 WiFi",
    points: [
      "可在成田（第 1、第 2 航站楼）、羽田（第 3 航站楼）、关西（第 1 航站楼）机场柜台领取，或寄送到酒店",
      "邮寄归还：租期结束次日中午前，把预付回邮信封投入日本任意邮筒即可",
      "无每日上限、无公平使用政策、不限速的无限流量",
      `一台最多可同时连接 ${JW_MAX_DEVICES} 台设备，全家或团体共用一台即可`,
    ],
    price: `7 天 ${yen(W7)}（4 人分摊每人 ${EACH4}），14 天 ${yen(W14)}——一台设备，含税及 ¥500 运费。`,
    cta: "查看 Japan Wireless 价格和日期 →",
    note: `价格与条件以 japan-wireless.com 为准，${JW_CHECKED} 确认。`,
  },
  th: {
    badge: "Pocket WiFi ที่เราแนะนำเป็นอันดับ 1",
    title: "Japan Wireless: Pocket WiFi เน็ตไม่จำกัดสำหรับครอบครัวและกลุ่มเพื่อน",
    points: [
      "รับที่เคาน์เตอร์สนามบินนาริตะ (อาคาร 1 และ 2) ฮาเนดะ (อาคาร 3) หรือคันไซ (อาคาร 1) หรือให้ส่งไปที่โรงแรม",
      "คืนเครื่องทางไปรษณีย์: ใส่เครื่องในซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า แล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น ภายในเที่ยงวันของวันถัดจากวันสิ้นสุดการเช่า",
      "เน็ตไม่จำกัด ไม่จำกัดปริมาณการใช้งานต่อวัน ไม่มีข้อจำกัดตามนโยบายการใช้งานอย่างเหมาะสม (Fair Usage Policy) และไม่มีการลดความเร็วอินเทอร์เน็ต",
      `Pocket WiFi 1 เครื่องรองรับการเชื่อมต่ออุปกรณ์ได้สูงสุด ${JW_MAX_DEVICES} เครื่อง ครอบครัวหรือกลุ่มเพื่อนสามารถใช้เครื่องเดียวร่วมกันได้`,
    ],
    price: `ค่าเช่าต่อเครื่อง: 7 วัน ${yen(W7)} (หากใช้ร่วมกัน 4 คน ตกคนละ ${EACH4}) และ 14 วัน ${yen(W14)} รวมภาษีและค่าส่ง ¥500`,
    cta: "เช็กราคาและความพร้อมในการให้เช่าของ Japan Wireless →",
    note: `ราคาและเงื่อนไขจาก japan-wireless.com ตรวจสอบเมื่อ ${JW_CHECKED}`,
  },
};

export default function JapanWirelessPick({
  locale = "en",
  placement,
  review = false,
}: {
  locale?: Locale;
  placement: string;
  /** English only: a text link to /guides/esim/japan-wireless-review beside the button. */
  review?: boolean;
}) {
  const t = COPY[locale] ?? COPY.en;
  return (
    <div
      data-placement={placement}
      style={{ border: "2px solid var(--accent)", padding: "1.25rem 1.25rem 1.5rem", margin: "1.5rem 0 2rem", background: "var(--paper)" }}
    >
      <span className={styles.pickBadge}>{t.badge}</span>
      <p className={styles.pickName} style={{ marginBottom: "0.9rem" }}>{t.title}</p>
      <ul className={styles.pickList} style={{ marginBottom: "0.9rem" }}>
        {t.points.map((p) => (
          <li key={p}>
            <span className={styles.proIcon}>✓</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={{ fontWeight: 600, marginBottom: "1rem" }}>{t.price}</p>
      <div className={styles.pickCtaRow}>
        <a href={jwPocketWifiUrl(locale)} target="_blank" rel={JW_REL} className={styles.pickCta}>
          {t.cta}
        </a>
        {review && locale === "en" && (
          <Link href="/guides/esim/japan-wireless-review" style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.88rem" }}>
            Read our Japan Wireless review
          </Link>
        )}
      </div>
      {/* A47: the reader coupon, right under the button; hidden while lib/partners.ts has no code. */}
      <JwCouponNote locale={locale} />
      <p style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>{t.note}</p>
    </div>
  );
}
