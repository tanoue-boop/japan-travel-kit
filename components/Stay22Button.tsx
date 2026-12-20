import type { CSSProperties } from "react";
import { useRouter } from "next/router";
import { useComponentLocale } from "./componentLocale";
import { stay22AllezUrl, stay22Campaign, stay22Place, type Stay22Place } from "../lib/stay22";
import type { Locale } from "../lib/i18n";

/**
 * The Stay22 hotel button (task jtk-20261221-A50): an Allez link to the partners' list of
 * places to stay around one area (Booking.com, Expedia and others, Stay22 picks per reader).
 * Stay22 is the hotel partner that has actually converted (7 bookings, 3–17 Dec 2026), so
 * this button leads the hotel blocks and Klook hotels follow it.
 *
 * The campaign is the same as the map's (stay22Campaign), so the Hub splits by page. The
 * wrapper carries data-placement="stay22-link"; pages/_app.tsx already reports stay22.com
 * clicks as affiliate_click with product_type=hotel.
 */
type Props = {
  /** "Area, City, Japan". Not needed when `place` is set. */
  address?: string;
  /** The area as the page names it. Not needed when `place` is set. */
  label?: string;
  place?: Stay22Place;
  locale?: Locale;
  /** "block": full-width dark button; "card": outlined button inside a card; "inline": a text link. */
  variant?: "block" | "card" | "inline";
  style?: CSSProperties;
};

const COPY: Record<Locale, { near: (a: string) => string; short: string }> = {
  en: { near: (a) => `Compare hotel prices near ${a} →`, short: "Compare hotel prices →" },
  "zh-tw": { near: (a) => `比較${a}周邊飯店價格 →`, short: "比較飯店價格 →" },
  "zh-cn": { near: (a) => `比较${a}周边酒店价格 →`, short: "比较酒店价格 →" },
  ko: { near: (a) => `${a} 주변 호텔 가격 비교 →`, short: "호텔 가격 비교 →" },
  th: { near: (a) => `เปรียบเทียบราคาโรงแรมใกล้${a} →`, short: "เปรียบเทียบราคาโรงแรม →" },
};

const BLOCK: CSSProperties = {
  display: "block",
  padding: "0.75rem 1rem",
  background: "var(--sumi)",
  border: "1px solid var(--sumi)",
  color: "var(--white)",
  fontSize: "0.88rem",
  fontWeight: 600,
  letterSpacing: "0.03em",
  textAlign: "center",
  textDecoration: "none",
  lineHeight: 1.4,
};

const CARD: CSSProperties = {
  display: "block",
  padding: "0.5rem 0.4rem",
  background: "var(--accent)",
  border: "1px solid var(--accent)",
  borderRadius: 4,
  color: "var(--white)",
  fontSize: "0.82rem",
  fontWeight: 600,
  textAlign: "center",
  textDecoration: "none",
  lineHeight: 1.3,
};

const INLINE: CSSProperties = { color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" };

export default function Stay22Button({ address, label, place, locale, variant = "block", style }: Props) {
  const loc = useComponentLocale(locale);
  const { pathname } = useRouter();
  const resolved = place ? stay22Place(place, loc) : { address: address ?? "", label: label ?? "" };
  const text = variant === "block" ? COPY[loc].near(resolved.label) : COPY[loc].short;
  const base = variant === "block" ? BLOCK : variant === "card" ? CARD : INLINE;
  const Wrap = variant === "inline" ? "span" : "div";
  return (
    <Wrap data-placement="stay22-link" data-product-type="hotel" style={variant === "inline" ? undefined : { margin: 0 }}>
      <a
        href={stay22AllezUrl(resolved.address, stay22Campaign(pathname, loc))}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-partner="stay22"
        style={{ ...base, ...style }}
      >
        {text}
      </a>
    </Wrap>
  );
}
