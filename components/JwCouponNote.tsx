import type { Locale } from "../lib/i18n";
import { PARTNERS } from "../lib/partners";

/**
 * "Reader coupon: JTK10 — 10% off Japan Wireless Pocket WiFi" (tasks jtk-20261211-A47/A47b), placed
 * next to the Japan Wireless button in JapanWirelessPick. The code itself lives only in
 * lib/partners.ts (PARTNERS.japanwireless.coupon); while that is "" this renders nothing.
 */
// A47b: "Reader coupon: JTK10 — 10% off Japan Wireless Pocket WiFi" (the code goes between
// `label` and `off`). Pocket WiFi only — the eSIM coupon is not set, so this is not on eSIM blocks.
type Copy = { label: string; off: (pct: number) => string };

const COPY: Record<Locale, Copy> = {
  en: { label: "Reader coupon:", off: (p) => `— ${p}% off Japan Wireless Pocket WiFi` },
  ko: { label: "독자 쿠폰:", off: (p) => `— Japan Wireless 포켓와이파이 ${p}% 할인` },
  "zh-tw": { label: "讀者優惠碼：", off: (p) => `— Japan Wireless 分享器 ${p}% 折扣` },
  "zh-cn": { label: "读者优惠码：", off: (p) => `— Japan Wireless 随身 WiFi 立减 ${p}%` },
  th: { label: "คูปองสำหรับผู้อ่าน:", off: (p) => `— รับส่วนลด ${p}% สำหรับการเช่า Pocket WiFi ของ Japan Wireless` },
};

export default function JwCouponNote({ locale = "en" }: { locale?: Locale }) {
  const { coupon, couponPercent } = PARTNERS.japanwireless;
  const code = coupon.trim();
  if (!code) return null;
  const t = COPY[locale] ?? COPY.en;
  return (
    <p
      data-jw-coupon=""
      style={{
        marginTop: "0.75rem",
        padding: "0.5rem 0.75rem",
        border: "1px dashed var(--accent)",
        fontSize: "0.88rem",
        display: "inline-flex",
        flexWrap: "wrap",
        gap: "0.4rem",
        alignItems: "center",
      }}
    >
      <strong>{t.label}</strong>
      <code style={{ fontWeight: 700, letterSpacing: "0.05em", userSelect: "all" }}>{code}</code>
      <span>{t.off(couponPercent)}</span>
    </p>
  );
}
