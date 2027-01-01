import type { CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import Stay22Map from "./Stay22Map";
import { useComponentLocale } from "./componentLocale";
import {
  HOTEL_AREA_AGODA,
  HOTEL_AREA_MAP,
  HOTEL_AREA_TRIPCOM,
  HOTEL_AREAS,
  HOTEL_CITIES,
  hotelAreaUrl,
  pickText,
  type HotelAreaKey,
  type HotelCityDef,
  type HotelCityKey,
} from "../lib/hotel-stay";
import { tripcomHotelListUrl, tripcomSub1 } from "../lib/tripcom-links";
import { agodaCityUrl } from "../lib/agoda-links";
import { pairFor, routeOf, type Locale } from "../lib/i18n";

/**
 * "Where to stay in {city}" — 2 to 4 areas, each with its station, one line on why,
 * and a button to Klook's hotel search for that area. Added 27 Nov 2026 (task
 * jtk-20261127-A28) for the itinerary, ski/onsen, shinkansen/airport and ticket pages.
 *
 * Klook hotels pay 6.5% against 2% for most tickets, so this block sits where the
 * reader has to decide where to sleep. The areas and the Klook ids live in
 * lib/hotel-stay.ts; the links go through KlookLink like every other Klook anchor, so
 * they carry aid=119070 and the page's own aff_adid.
 *
 * The section carries data-placement="hotel-stay" and data-product-type="hotel";
 * pages/_app.tsx reads the latter so these clicks reach GA4 as
 * affiliate_click with product_type=hotel. No prices: see lib/hotel-stay.ts.
 */
type Props = {
  city: HotelCityKey;
  /** Override the city's default areas (order kept). */
  areas?: HotelAreaKey[];
  /** Override the heading, e.g. when the page already has a "Where to stay" h2. */
  heading?: string;
  /** One sentence under the heading. */
  intro?: string;
  /** Defaults to the locale of the route the block renders on. */
  locale?: Locale;
  /** Render the heading as h3 when the block sits inside an existing section. */
  as?: "h2" | "h3";
  /** The area the Stay22 map centres on; defaults to the first area. `false` hides the map. */
  mapArea?: HotelAreaKey | false;
};

type Copy = {
  label: string;
  heading: (city: string) => string;
  cta: string;
  tripcom: string;
  station: string;
  guide: (city: string) => string;
  /** The same link when the edition has its own where-to-stay page (no English mark). */
  guideLocal?: (city: string) => string;
  note: string;
  /** Translated pages (A45): the two equal buttons, Agoda first. */
  agodaBtn?: string;
  klookBtn?: string;
  /** Disclosure when an Agoda button is shown. */
  noteAgoda?: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    label: "Where to stay",
    heading: (c) => `Where to stay in ${c}`,
    cta: "See hotels on Klook →",
    tripcom: "Compare prices on Trip.com →",
    station: "Station",
    guide: (c) => `How to choose an area in ${c}: our full guide`,
    note: "Hotel links go to Klook's search for that area or Trip.com's hotel list for the city. Both pay us a commission at no extra cost to you; prices and availability are theirs.",
  },
  "zh-tw": {
    label: "住哪裡",
    heading: (c) => `${c}住哪裡`,
    cta: "在 Klook 看飯店 →",
    tripcom: "在 Trip.com 比較價格 →",
    station: "車站",
    guide: (c) => `${c}住宿區域完整指南（英文）`,
    guideLocal: (c) => `${c}住宿區域完整指南`,
    note: "飯店連結將導向 Klook 該區域的搜尋結果或 Trip.com 該城市的飯店清單，若透過連結預訂，我們會獲得分潤，您無須因此支付額外費用。房價與空房狀況以各網站顯示為準。",
    agodaBtn: "Agoda 飯店 →",
    klookBtn: "Klook 飯店 →",
    noteAgoda: "飯店連結將導向 Agoda 該城市的中文住宿頁面、Klook 該區域的搜尋結果或 Trip.com 該城市的飯店清單，若透過連結預訂，我們會獲得分潤，您無須因此支付額外費用。房價與空房狀況以各網站顯示為準。",
  },
  "zh-cn": {
    label: "住哪里",
    heading: (c) => `${c}住哪里`,
    cta: "在 Klook 查看酒店 →",
    tripcom: "在 Trip.com 比较价格 →",
    station: "车站",
    guide: (c) => `${c}住宿区域选择指南（英文）`,
    guideLocal: (c) => `${c}住宿区域选择指南`,
    note: "酒店链接将跳转至 Klook 上对应区域的搜索结果页面或 Trip.com 该城市的酒店列表，为推广联盟链接。如果你通过这些链接预订，我们可能获得佣金，你无需支付额外费用。房价及空房情况以各网站公布的信息为准。",
    agodaBtn: "Agoda 酒店 →",
    klookBtn: "Klook 酒店 →",
    noteAgoda: "酒店链接分别跳转至 Agoda 相应城市的中文版页面、Klook 对应区域的搜索结果页面或 Trip.com 对应城市的酒店列表，为推广联盟链接。如果你通过这些链接预订，我们可能获得佣金，你无需支付额外费用。房价及空房情况以各网站公布的信息为准。",
  },
  ko: {
    label: "어디에 묵을까",
    heading: (c) => `${c} 숙소는 어디가 좋을까`,
    cta: "클룩에서 호텔 보기 →",
    tripcom: "Trip.com에서 가격 비교 →",
    station: "역",
    guide: (c) => `${c} 숙소 위치 선택 가이드 자세히 보기(영어)`,
    guideLocal: (c) => `${c} 숙소 위치 선택 가이드 자세히 보기`,
    note: "호텔 링크는 해당 지역의 클룩 검색 결과 또는 해당 도시의 Trip.com 호텔 목록으로 연결됩니다. 이용자에게 추가 비용은 발생하지 않으며, 저희는 제휴 수수료를 받습니다. 숙박 요금과 예약 가능한 객실 정보는 각 사이트의 정보를 기준으로 합니다.",
    agodaBtn: "아고다 호텔 →",
    klookBtn: "클룩 호텔 →",
    noteAgoda: "호텔 링크는 아고다의 해당 도시 한국어 페이지, 해당 지역의 클룩 검색 결과 또는 해당 도시의 Trip.com 호텔 목록으로 연결됩니다. 이용자에게 추가 비용은 발생하지 않으며, 저희는 제휴 수수료를 받습니다. 숙박 요금과 예약 가능한 객실 정보는 각 사이트의 정보를 기준으로 합니다.",
  },
  th: {
    label: "พักที่ไหนดี",
    heading: (c) => `พักที่ไหนดีใน${c}`,
    cta: "ดูโรงแรมบน Klook →",
    tripcom: "เปรียบเทียบราคาบน Trip.com →",
    station: "สถานี",
    guide: (c) => `วิธีเลือกย่านที่พักใน${c}แบบละเอียด (ภาษาอังกฤษ)`,
    guideLocal: (c) => `วิธีเลือกย่านที่พักใน${c}แบบละเอียด`,
    note: "ลิงก์จองโรงแรมจะนำไปที่หน้าค้นหาของ Klook สำหรับย่านนั้น หรือรายชื่อโรงแรมในเมืองนั้นบน Trip.com ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาและจำนวนห้องพักที่ว่างเป็นไปตามข้อมูลที่แสดงบนแต่ละเว็บไซต์",
    agodaBtn: "ดูโรงแรมบน Agoda →",
    klookBtn: "ดูโรงแรมบน Klook →",
    noteAgoda: "ลิงก์จองโรงแรมจะนำไปยังหน้ารวมที่พักของเมืองนั้นบน Agoda (ภาษาไทย) หน้าค้นหาของ Klook สำหรับย่านนั้น หรือรายชื่อโรงแรมในเมืองนั้นบน Trip.com ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาและจำนวนห้องพักที่ว่างเป็นไปตามข้อมูลที่แสดงบนแต่ละเว็บไซต์",
  },
};

/** One of the two equal buttons on translated cards (A45). */
const PAIR_BTN: CSSProperties = {
  display: "block",
  padding: "0.5rem 0.4rem",
  border: "1px solid var(--accent)",
  borderRadius: 4,
  fontSize: "0.8rem",
  fontWeight: 600,
  color: "var(--accent)",
  textDecoration: "none",
  textAlign: "center",
  lineHeight: 1.3,
};

const TRIPCOM_BTN: CSSProperties = {
  margin: "0 1rem 0.9rem",
  padding: "0.35rem 0.6rem",
  border: "1px solid var(--rule)",
  borderRadius: 4,
  fontSize: "0.76rem",
  fontWeight: 600,
  color: "var(--text-muted)",
  textDecoration: "none",
  textAlign: "center",
};

export default function HotelStayBlock({ city, areas, heading, intro, locale, as = "h2", mapArea }: Props) {
  const loc = useComponentLocale(locale);
  const copy = COPY[loc];
  const def: HotelCityDef = HOTEL_CITIES[city];
  const cityName = pickText(def.name, loc);
  const keys = areas ?? def.areas;
  const mapKey = mapArea === false ? null : mapArea ?? keys[0];
  const Heading = as;
  const sub1 = tripcomSub1(useRouter().asPath, loc);
  // Translated pages get Agoda and Klook as two equal buttons (task jtk-20261209-A45);
  // English pages keep the Klook card with Trip.com under it, unchanged.
  const withAgoda = loc !== "en" && keys.some((k) => HOTEL_AREA_AGODA[k]);
  // The where-to-stay guide in the reader's edition when it has one (task jtk-20261230-TR03, Hakuba
  // first); otherwise the English page, labelled as English.
  const guidePair = def.guide && loc !== "en" ? pairFor(def.guide) : null;
  const guideLocal = guidePair ? routeOf(guidePair, loc) : null;
  const guideHref = guideLocal ?? def.guide;
  const guideLabel = guideLocal && copy.guideLocal ? copy.guideLocal(cityName) : copy.guide(cityName);
  return (
    <section className={styles.bodySection} data-placement="hotel-stay" data-product-type="hotel">
      <span className={styles.sectionLabel}>{copy.label}</span>
      <Heading className={styles.sectionTitle} style={as === "h3" ? { fontSize: "1.15rem" } : undefined}>
        {heading ?? copy.heading(cityName)}
      </Heading>
      {intro && <p className={styles.bodyText}>{intro}</p>}
      <div className={styles.sameDayGrid}>
        {keys.map((key) => {
          const area = HOTEL_AREAS[key];
          const agoda = loc !== "en" ? HOTEL_AREA_AGODA[key] : null;
          if (agoda) {
            return (
              <div key={key} className={styles.sameDayCard} style={{ padding: 0, gap: 0 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", padding: "0.9rem 1rem 0.6rem", flexGrow: 1 }}>
                  <span className={styles.sameDayKind}>
                    {copy.station}: {pickText(area.station, loc)}
                  </span>
                  <span className={styles.sameDayTitle}>{pickText(area.name, loc)}</span>
                  <span className={styles.sameDayWhy}>{pickText(area.feature, loc)}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem", margin: "0 1rem 0.5rem" }}>
                  <a
                    href={agodaCityUrl(agoda, loc, sub1)}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    data-partner="agoda"
                    style={PAIR_BTN}
                  >
                    {copy.agodaBtn}
                  </a>
                  <KlookLink
                    href={hotelAreaUrl(area, loc)}
                    adPlacement="hotel-stay"
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    style={PAIR_BTN}
                  >
                    {copy.klookBtn}
                  </KlookLink>
                </div>
                <a
                  href={tripcomHotelListUrl(HOTEL_AREA_TRIPCOM[key], sub1)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  data-partner="tripcom"
                  style={{ ...TRIPCOM_BTN, border: "none", padding: "0.1rem 0.6rem", fontWeight: 500 }}
                >
                  {copy.tripcom}
                </a>
              </div>
            );
          }
          return (
            <div key={key} className={styles.sameDayCard} style={{ padding: 0, gap: 0 }}>
              <KlookLink
                href={hotelAreaUrl(area, loc)}
                adPlacement="hotel-stay"
                target="_blank"
                rel="sponsored nofollow noopener"
                style={{ display: "flex", flexDirection: "column", gap: "0.3rem", padding: "0.9rem 1rem 0.6rem", flexGrow: 1, textDecoration: "none", color: "inherit" }}
              >
                <span className={styles.sameDayKind}>
                  {copy.station}: {pickText(area.station, loc)}
                </span>
                <span className={styles.sameDayTitle}>{pickText(area.name, loc)}</span>
                <span className={styles.sameDayWhy}>{pickText(area.feature, loc)}</span>
                <span className={styles.sameDayCta}>{copy.cta}</span>
              </KlookLink>
              {/* Second button: Trip.com's hotel list for the same city (task jtk-20261128-A36). */}
              <a
                href={tripcomHotelListUrl(HOTEL_AREA_TRIPCOM[key], sub1)}
                target="_blank"
                rel="sponsored nofollow noopener"
                data-partner="tripcom"
                style={TRIPCOM_BTN}
              >
                {copy.tripcom}
              </a>
            </div>
          );
        })}
      </div>
      {/* Stay22 map of the lead area, under the Klook buttons (task jtk-20261127-A30). */}
      {mapKey && <Stay22Map address={HOTEL_AREA_MAP[mapKey]} label={pickText(HOTEL_AREAS[mapKey].name, loc)} locale={loc} />}
      {(def.guide || def.extra) && (
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
          {guideHref && (
            <Link
              href={guideHref}
              hrefLang={loc !== "en" && !guideLocal ? "en" : undefined}
              style={{ color: "var(--accent)", fontWeight: 600 }}
            >
              {guideLabel} →
            </Link>
          )}
          {def.guide && def.extra && <br />}
          {def.extra && (
            <Link href={def.extra.href} style={{ color: "var(--accent)", fontWeight: 600 }}>
              {pickText(def.extra.label, loc)} →
            </Link>
          )}
        </p>
      )}
      <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
        {withAgoda && copy.noteAgoda ? copy.noteAgoda : copy.note}
      </p>
    </section>
  );
}
