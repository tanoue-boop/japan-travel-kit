import { JW_MAX_DEVICES, JW_REL, jwPocketWifiUrl, jwPrice } from "../lib/japan-wireless";
import { PARTNERS } from "../lib/partners";

/**
 * One line for Japan Wireless pocket WiFi (task jtk-20261214-R05, 14 Dec 2026), placed next to
 * the in-text "pocket WiFi" links to best-pocket-wifi-japan on eSIM and airport-transfer guides.
 * The eSIM buttons (Simbye, Klook eSIM) on those pages stay where they were.
 *
 * Facts: the 7-day total (one router, airport pickup, tax and the ¥500 delivery fee included)
 * was re-read from japan-wireless.com's own price call (/api/booking-info) on 14 Dec 2026 —
 * ¥9,960, the same as lib/japan-wireless.ts (9 Dec). Up to 8 devices and unlimited data with no
 * daily cap are from /en/pocket-wifi. Coupon code and percentage come from lib/partners.ts.
 * Measurement: data-placement on the wrapper; pages/_app.tsx maps the host to "japanwireless".
 */
const CHECKED = "2026-12-14";
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

export default function JwPocketWifiLine({ placement }: { placement: string }) {
  const { coupon, couponPercent } = PARTNERS.japanwireless;
  const code = coupon.trim();
  const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
  return (
    <p
      data-placement={placement}
      style={{
        border: "1px solid var(--rule)",
        borderLeft: "3px solid var(--accent)",
        padding: "0.65rem 0.9rem",
        margin: "1rem 0 1.5rem",
        fontSize: "0.86rem",
        lineHeight: 1.6,
        color: "var(--text)",
      }}
    >
      <strong>Pocket WiFi for a group:</strong> Japan Wireless — one router for up to {JW_MAX_DEVICES} devices,
      unlimited data with no daily cap, 7 days {yen(jwPrice(7))} (airport pickup, tax and the ¥500 delivery fee
      included; japan-wireless.com, checked {CHECKED}).
      {code ? (
        <>
          {" "}Code <code style={{ fontWeight: 700 }}>{code}</code> takes {couponPercent}% off.
        </>
      ) : null}{" "}
      <a href={jwPocketWifiUrl("en")} target="_blank" rel={JW_REL} style={linkStyle}>
        Check Japan Wireless →
      </a>{" "}
      <span style={{ color: "var(--text-muted)" }}>(affiliate link)</span>
    </p>
  );
}
