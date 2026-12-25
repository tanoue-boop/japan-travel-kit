import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import { naganoHakubaShuttleBus } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { Stay22Place } from "../lib/stay22";
import type { Locale } from "../lib/i18n";

/**
 * The two bookings that follow a Hakuba lift ticket, placed directly under the Klook lift-ticket
 * button on the Hakuba lift pages (task jtk-20261221-F01): the Nagano Station ⇔ Hakuba shuttle
 * (Klook, 5%; two US bookings on 20 Dec 2026) and a Stay22 hotel search centred on the resort.
 * No prices — the shuttle and the rooms are priced by Klook and Stay22's partners.
 */
const COPY: Record<Locale, { eyebrow: string; shuttle: string; note: string }> = {
  en: {
    eyebrow: "Next: the bus and a bed",
    shuttle: "Book the Nagano Station ⇔ Hakuba shuttle on Klook →",
    note: "From the Nagano shinkansen to the resorts, with ski and snowboard storage.",
  },
  ko: {
    eyebrow: "다음 단계: 버스와 숙소",
    shuttle: "클룩에서 나가노역~하쿠바 셔틀버스 예약하기 →",
    note: "나가노역(신칸센)에서 하쿠바 각 스키장까지, 스키·스노보드 적재 가능.",
  },
  "zh-tw": {
    eyebrow: "下一步：巴士與住宿",
    shuttle: "在 Klook 預訂長野站⇔白馬接駁巴士 →",
    note: "從長野站（新幹線）直達白馬各雪場，可放雙板與單板。",
  },
  "zh-cn": {
    eyebrow: "交通及住宿预订",
    shuttle: "在 Klook 预订长野站⇔白马接驳巴士 →",
    note: "从长野站（新干线车站）直达白马各雪场，可携带双板或单板滑雪装备。",
  },
  th: {
    eyebrow: "วางแผนต่อ: การเดินทางและที่พัก",
    shuttle: "จองรถรับส่งสถานีนากาโนะ ⇔ ฮาคุบะบน Klook →",
    note: "จากสถานีนากาโนะ (สถานีรถไฟชินคันเซ็น) ถึงลานสกีในฮาคุบะ มีพื้นที่เก็บอุปกรณ์สกีและสโนว์บอร์ด",
  },
};

// The Stay22 Allez button that sat under the shuttle was removed with the A50 revert (task
// jtk-20261225-F02); `place` is kept so the Hakuba lift pages need no change.
export default function HakubaLiftNextSteps({ locale }: { place: Stay22Place; locale?: Locale }) {
  const loc = useComponentLocale(locale);
  const t = COPY[loc];
  const shuttleUrl = loc === "en" ? naganoHakubaShuttleBus.url : klookFor(naganoHakubaShuttleBus.url, loc);
  return (
    <div style={{ margin: "1.25rem 0", padding: "1rem", border: "1px solid var(--border, #ddd)", borderRadius: 8 }}>
      <p style={{ margin: "0 0 0.5rem", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--text-muted)" }}>
        {t.eyebrow}
      </p>
      <div style={{ display: "grid", gap: "0.6rem" }}>
        <div data-placement="hakuba-lift-shuttle" data-product-type="transfer">
          <KlookLink
            href={shuttleUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            style={{ display: "block", padding: "0.75rem 1rem", background: "var(--red)", color: "var(--white)", fontWeight: 700, textAlign: "center", textDecoration: "none", lineHeight: 1.3 }}
          >
            {t.shuttle}
          </KlookLink>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.85rem", color: "var(--text-muted)" }}>{t.note}</p>
        </div>
      </div>
    </div>
  );
}
