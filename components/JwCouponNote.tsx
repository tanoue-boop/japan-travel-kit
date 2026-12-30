import type { Locale } from "../lib/i18n";
import { PARTNERS } from "../lib/partners";

/**
 * "Reader coupon: JTK10 — 10% off Japan Wireless Pocket WiFi" (tasks jtk-20261211-A47/A47b), placed
 * next to the Japan Wireless button in JapanWirelessPick. The code itself lives only in
 * lib/partners.ts (PARTNERS.japanwireless.coupon); while that is "" this renders nothing.
 *
 * jtk-20261215-A02: Japan Wireless switched JTK10 on for its eSIM as well (partner notice of
 * 14 Dec 2026, 19:04 JST), so `product="esim"` gives the eSIM wording, placed next to every
 * Japan Wireless eSIM button. `inline` renders a small <span> for table cells, where a dashed
 * box would not fit.
 */
type Copy = { label: string; off: (pct: number) => string; short: (pct: number) => string };
export type JwCouponProduct = "wifi" | "esim";

const COPY: Record<JwCouponProduct, Record<Locale, Copy>> = {
  wifi: {
    en: { label: "Reader coupon:", off: (p) => `— ${p}% off Japan Wireless Pocket WiFi`, short: (p) => `${p}% off` },
    ko: { label: "독자 쿠폰:", off: (p) => `— Japan Wireless 포켓와이파이 ${p}% 할인`, short: (p) => `입력 시 ${p}% 할인` },
    "zh-tw": { label: "讀者優惠碼：", off: (p) => `— Japan Wireless 分享器 ${p}% 折扣`, short: (p) => `享 ${p}% 折扣` },
    "zh-cn": { label: "读者优惠码：", off: (p) => `— Japan Wireless 随身 WiFi 立减 ${p}%`, short: (p) => `可享 ${p}% 折扣` },
    th: { label: "คูปองสำหรับผู้อ่าน:", off: (p) => `— รับส่วนลด ${p}% สำหรับการเช่า Pocket WiFi ของ Japan Wireless`, short: (p) => `ลด ${p}%` },
  },
  esim: {
    en: { label: "Reader coupon:", off: (p) => `— ${p}% off Japan Wireless eSIM`, short: (p) => `${p}% off` },
    ko: { label: "독자 쿠폰:", off: (p) => `— Japan Wireless eSIM ${p}% 할인`, short: (p) => `입력 시 ${p}% 할인` },
    "zh-tw": { label: "讀者優惠碼：", off: (p) => `— Japan Wireless eSIM ${p}% 折扣`, short: (p) => `享 ${p}% 折扣` },
    "zh-cn": { label: "读者优惠码：", off: (p) => `— Japan Wireless eSIM 立减 ${p}%`, short: (p) => `可享 ${p}% 折扣` },
    th: { label: "คูปองสำหรับผู้อ่าน:", off: (p) => `— รับส่วนลด ${p}% สำหรับ eSIM ของ Japan Wireless`, short: (p) => `ลด ${p}%` },
  },
};

const INLINE_LABEL: Record<Locale, string> = { en: "Code", ko: "코드", "zh-tw": "輸入優惠碼", "zh-cn": "使用优惠码", th: "โค้ด" };

export default function JwCouponNote({
  locale = "en",
  product = "wifi",
  inline = false,
}: {
  locale?: Locale;
  product?: JwCouponProduct;
  inline?: boolean;
}) {
  const { coupon, couponPercent } = PARTNERS.japanwireless;
  const code = coupon.trim();
  if (!code) return null;
  const t = COPY[product][locale] ?? COPY[product].en;
  if (inline) {
    return (
      <span data-jw-coupon={product} style={{ display: "block", marginTop: "0.25rem", fontSize: "0.78rem" }}>
        {INLINE_LABEL[locale] ?? INLINE_LABEL.en}{" "}
        <code style={{ fontWeight: 700, letterSpacing: "0.05em", userSelect: "all" }}>{code}</code> {t.short(couponPercent)}
      </span>
    );
  }
  return (
    <p
      data-jw-coupon={product === "esim" ? "esim" : ""}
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
