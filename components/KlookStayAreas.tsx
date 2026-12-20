import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import Stay22Map, { STAY22_CAPTION } from "./Stay22Map";
import Stay22Button from "./Stay22Button";
import { useComponentLocale } from "./componentLocale";
import type { KlookStayArea } from "../lib/klook-links";
import { STAY22_AREA_ADDRESSES, type Stay22Place } from "../lib/stay22";
import type { Locale } from "../lib/i18n";

/**
 * "Where to stay so getting around is easy" — a short section for the city
 * transport and airport-transfer guides. One Klook hotel link per area, which
 * is the 6.5% Klook band rather than the 5% transport band the rest of those
 * pages sell into.
 *
 * The `why` text on each area comes from lib/klook-links.ts and is written to
 * agree with the lines and fares the host page already states. The fixed strings
 * exist once per language (2026-11-01); the English ones are unchanged.
 */
type Props = {
  heading: string;
  intro: string;
  areas: KlookStayArea[];
  /** Defaults to the locale of the route the block renders on. */
  locale?: Locale;
  /**
   * Stay22 map address ("Area, City, Japan") per area name. An area listed here gets
   * a lazy map under its line (task jtk-20261127-A30, the where-to-stay pages).
   */
  maps?: Record<string, string>;
  /**
   * One Stay22 map under the whole list, centred on this place (task jtk-20261218-A49:
   * itineraries, between-city and airport pages). Ignored when `maps` is set.
   */
  mapPlace?: Stay22Place;
};

const COPY: Record<Locale, { label: string; cta: string; note: string }> = {
  en: {
    label: "Where to stay",
    cta: "Hotels on Klook →",
    note: "Hotel links go to Klook's own search for that area, which pays us a commission at no extra cost to you. Prices and availability are Klook's.",
  },
  "zh-tw": {
    label: "住哪裡",
    cta: "在 Klook 看飯店 →",
    note: "飯店連結將導向 Klook 該區域的搜尋結果，若透過連結預訂，我們會獲得分潤，您支付的價格不變。價格與空房以 Klook 為準。",
  },
  "zh-cn": {
    label: "住哪里",
    cta: "在 Klook 看酒店 →",
    note: "酒店链接前往 Klook 该区域的搜索结果，为推广联盟链接。如果你通过这些链接预订，我们可能获得佣金，你无需支付额外费用。房价及客房供应情况以 Klook 公布的信息为准。",
  },
  ko: {
    label: "어디에 묵을까",
    cta: "클룩에서 호텔 보기 →",
    note: "호텔 링크는 해당 지역의 클룩 검색 결과로 연결되며, 추가 비용 없이 저희가 수수료를 받습니다. 가격과 객실 현황은 클룩 기준입니다.",
  },
  th: {
    label: "พักที่ไหนดี",
    cta: "ดูโรงแรมบน Klook →",
    note: "ลิงก์โรงแรมไปที่หน้าค้นหาของ Klook สำหรับย่านนั้น ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาและห้องว่างเป็นไปตามข้อมูลบน Klook",
  },
};

export default function KlookStayAreas({ heading, intro, areas, locale, maps, mapPlace }: Props) {
  const loc = useComponentLocale(locale);
  const copy = COPY[loc];
  // Task jtk-20261221-A50: Stay22 leads the hotel links — one button for the page's map
  // place above the list, and a "Compare hotel prices" link before each Klook link where the
  // area has a checked address. Klook hotels stay as the second link.
  // "Shinjuku, Tokyo" on the between-city pages is the "Shinjuku" area of the where-to-stay lists.
  const stay22Address = (area: string) => maps?.[area] ?? STAY22_AREA_ADDRESSES[area] ?? STAY22_AREA_ADDRESSES[area.split(",")[0]];
  const leadPlace = !maps ? mapPlace : undefined;
  const anyStay22 = !!leadPlace || areas.some((a) => stay22Address(a.area));
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>{copy.label}</span>
      <h2 className={styles.sectionTitle}>{heading}</h2>
      <p className={styles.bodyText}>{intro}</p>
      {leadPlace && <Stay22Button place={leadPlace} locale={loc} style={{ margin: "0.75rem 0 0.5rem" }} />}
      <ul className={styles.pickList}>
        {areas.map((a) => (
          <li key={a.area} style={maps?.[a.area] ? { flexWrap: "wrap" } : undefined}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{a.area}</strong> — {a.why}{" "}
              {stay22Address(a.area) && (
                <>
                  <Stay22Button address={stay22Address(a.area)} label={a.area} locale={loc} variant="inline" />
                  {" · "}
                </>
              )}
              <KlookLink
                href={a.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
              >
                {copy.cta}
              </KlookLink>
            </span>
            {maps?.[a.area] && (
              <div style={{ flexBasis: "100%", width: "100%", marginBottom: "0.75rem" }}>
                <Stay22Map address={maps[a.area]} label={a.area} locale={loc} bare />
              </div>
            )}
          </li>
        ))}
      </ul>
      {!maps && mapPlace && <Stay22Map place={mapPlace} locale={loc} />}
      {(maps || (anyStay22 && !leadPlace)) && (
        <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
          {STAY22_CAPTION[loc]}
        </p>
      )}
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        {copy.note}
      </p>
    </section>
  );
}
