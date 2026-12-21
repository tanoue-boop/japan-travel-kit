import { useEffect, useState } from "react";
import type { Locale } from "../lib/i18n";
import data from "../data/klook-deals.json";

/**
 * Klook's time-limited deals (task jtk-20261221-A51), one short box per deal, placed directly
 * above a page's existing Klook button for the same product. The box has no link of its own:
 * the button under it is the link, so ad ids, aid and the CTA itself stay exactly as they were.
 *
 * Expiry is decided twice:
 *   1. in the prerendered HTML, against the build date (NEXT_PUBLIC_BUILD_DATE, which
 *      next.config.js inlines on both server and client, so hydration sees the same list);
 *   2. after hydration, against the reader's own clock — so a deal disappears the moment it
 *      ends, without waiting for the next deploy.
 * A deal runs from 00:00 JST on `start` to 23:59:59 JST on `end` (data/klook-deals.json).
 */

type DealText = Partial<Record<Locale, string>>;
type Deal = {
  start: string;
  end: string;
  code?: string;
  title: DealText;
  text: DealText;
};

const DEALS = data.deals as unknown as Record<string, Deal>;

const startMs = (d: Deal) => Date.parse(`${d.start}T00:00:00+09:00`);
const endMs = (d: Deal) => Date.parse(`${d.end}T23:59:59+09:00`);
const isLive = (d: Deal, now: number) => now >= startMs(d) && now <= endMs(d);

const BUILD_MS = Date.parse(process.env.NEXT_PUBLIC_BUILD_DATE ?? "") || Date.now();

const TH_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The end date as each edition writes dates (no Intl, so server and client agree). */
function endLabel(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  switch (locale) {
    case "ko":
      return `${y}년 ${m}월 ${d}일`;
    case "zh-tw":
    case "zh-cn":
      return `${y}年${m}月${d}日`;
    case "th":
      return `${d} ${TH_MONTHS[m - 1]} ${y}`;
    default:
      return `${d} ${EN_MONTHS[m - 1]} ${y}`;
  }
}

const CODE_LABEL: Record<Locale, string> = {
  en: "Code",
  ko: "코드",
  "zh-tw": "優惠碼",
  "zh-cn": "优惠码",
  th: "โค้ด",
};

export default function KlookDeals({ ids, locale = "en" }: { ids: string[]; locale?: Locale }) {
  const [now, setNow] = useState(BUILD_MS);
  useEffect(() => setNow(Date.now()), []);

  const live = ids
    .map((id) => [id, DEALS[id]] as const)
    .filter(([, d]) => d && d.title[locale] && d.text[locale] && isLive(d, now));
  if (live.length === 0) return null;

  return (
    <div style={{ display: "grid", gap: "0.5rem", marginTop: "1rem" }}>
      {live.map(([id, d]) => (
        <div
          key={id}
          data-klook-deal={id}
          style={{
            border: "1px dashed var(--accent)",
            background: "var(--accent-wash)",
            borderRadius: "var(--radius-sm)",
            padding: "0.6rem 0.85rem",
            fontSize: "0.88rem",
            lineHeight: 1.55,
            color: "var(--text)",
          }}
        >
          <strong>{d.title[locale]}</strong>
          {d.code ? (
            <>
              {" "}
              · {CODE_LABEL[locale]}{" "}
              <code style={{ fontWeight: 700, letterSpacing: "0.03em", userSelect: "all" }}>{d.code}</code>
            </>
          ) : null}
          <br />
          {d.text[locale]!.replace("{end}", endLabel(d.end, locale))}
        </div>
      ))}
    </div>
  );
}
