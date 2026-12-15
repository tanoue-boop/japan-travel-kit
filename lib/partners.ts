/**
 * Partner settings that change without a code change elsewhere (task jtk-20261211-A47).
 *
 * japanwireless.coupon — the reader coupon code for Japan Wireless pocket WiFi and, from
 * 14 Dec 2026 (task jtk-20261215-A02), its eSIM as well (JwCouponNote product="esim"). It is the
 * only place the code is written: components/JwCouponNote.tsx reads it, and shows nothing at
 * all while it is an empty string. To switch the coupon on, put the code here (e.g. "ABC10")
 * and deploy; to switch it off, set it back to "".
 *
 * Commission terms are not site copy — nothing here is rendered except the code and the
 * reader discount.
 */
export const PARTNERS = {
  japanwireless: {
    /** Reader coupon code. Empty = the coupon box is hidden on every page. */
    coupon: "JTK10",
    /** The reader discount the code gives, in percent (shown as "10% off"). */
    couponPercent: 10,
  },
} as const;
