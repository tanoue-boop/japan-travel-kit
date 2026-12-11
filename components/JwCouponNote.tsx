import type { Locale } from "../lib/i18n";
import { PARTNERS } from "../lib/partners";

/**
 * "Reader coupon: 10% off" for Japan Wireless pocket WiFi (task jtk-20261211-A47), placed
 * next to the Japan Wireless button in JapanWirelessPick. The code itself lives only in
 * lib/partners.ts (PARTNERS.japanwireless.coupon); while that is "" this renders nothing.
 */
type Copy = { label: (pct: number) => string; use: string };

const COPY: Record<Locale, Copy> = {
  en: { label: (p) => `Reader coupon: ${p}% off`, use: "Enter this code when you book:" },
  ko: { label: (p) => `독자 쿠폰: ${p}% 할인`, use: "예약할 때 이 코드를 입력하세요:" },
  "zh-tw": { label: (p) => `讀者優惠券：${p}% 折扣`, use: "預訂時輸入此代碼：" },
  "zh-cn": { label: (p) => `读者优惠券：${p}% 折扣`, use: "预订时输入此代码：" },
  th: { label: (p) => `คูปองสำหรับผู้อ่าน: ลด ${p}%`, use: "กรอกโค้ดนี้ตอนจอง:" },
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
      <strong>{t.label(couponPercent)}</strong>
      <span>{t.use}</span>
      <code style={{ fontWeight: 700, letterSpacing: "0.05em", userSelect: "all" }}>{code}</code>
    </p>
  );
}
