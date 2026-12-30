import { useRouter } from "next/router";
import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import { ESIM_PLACEMENT, airaloTrackedUrl, pageTag } from "../lib/esim-placement";
import { cheapestPlan, formatUsd } from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import type { Locale } from "../lib/i18n";

/**
 * One line of mobile data, Simbye first, straight under a page's opening answer
 * (task jtk-20261201-P01, 1 Dec 2026).
 *
 * For the English guides that draw the most organic search landings but had no eSIM link
 * on the first screen: their first one sat 1,500–4,400 px down (production, 1 Dec 2026).
 * The fuller EsimCtaTop / BookingEsimCard further down stay where they are.
 *
 * Task jtk-20261208-P01 (8 Dec 2026) put it on the ski and Hokkaido pages, translated
 * editions included, so the fixed words now follow the route's language (the English
 * line renders exactly as before) and the Klook link takes the edition's locale path.
 *
 * Facts: the Simbye plan and prices come from data/esim-prices.json (Simbye's own feed,
 * refreshed daily), the code and percentage from lib/simbye.ts. Nothing else is claimed.
 * Links: simbyeTrackedUrl / airaloTrackedUrl add only the placement; Klook goes through
 * KlookLink with the eSIM card's ad id key, so no new ad id is used.
 * Measurement: data-placement="esim-quick-line" on the wrapper; pages/_app.tsx sends
 * affiliate_click and esim_click with it.
 */
type Copy = { lead: string; line: string; get: string; or: string; note: string };

const COPY: Record<Locale, Copy> = {
  en: {
    lead: "Mobile data for Japan:",
    line: "Simbye eSIM, {plan} from {price} ({discounted} with code {code}, {percent}% off).",
    get: "Get Simbye →",
    or: "or",
    note: "(affiliate links)",
  },
  ko: {
    lead: "일본 여행용 모바일 데이터:",
    line: "Simbye eSIM {plan} {price}부터(코드 {code} 입력 시 {percent}% 할인되어 {discounted}).",
    get: "Simbye 보기 →",
    or: "또는",
    note: "(제휴 링크)",
  },
  "zh-tw": {
    lead: "日本行動網路：",
    line: "Simbye eSIM {plan}，{price} 起（輸入折扣碼 {code} 可享 {percent}% 折扣，折扣後為 {discounted}）。",
    get: "查看 Simbye →",
    or: "或",
    note: "（聯盟行銷連結）",
  },
  "zh-cn": {
    lead: "日本手机上网：",
    line: "Simbye eSIM {price} 起（{plan}），输入优惠码 {code} 可享 {percent}% 折扣，折后价为 {discounted}。",
    get: "查看 Simbye →",
    or: "或",
    note: "（推广联盟链接）",
  },
  th: {
    lead: "อินเทอร์เน็ตมือถือในญี่ปุ่น:",
    line: "Simbye eSIM {plan} ราคาเริ่มต้นที่ {price} (กรอกรหัส {code} เพื่อรับส่วนลด {percent}% เหลือ {discounted})",
    get: "ดู Simbye →",
    or: "หรือ",
    note: "(ลิงก์พันธมิตร)",
  },
};

// Task jtk-20261217-T02: "1 GB / 7 days" read as English on the Chinese pages; render it as "1 GB／7 天".
function localizedPlanName(name: string, locale: Locale): string {
  if (locale === "ko") return name.replace(/(\d+) days?\b/, "$1일");
  if (locale === "zh-tw" || locale === "zh-cn") return name.replace(/(\d+) days?\b/, "$1 天").replace(" / ", "／");
  // Task jtk-20261217-T03: same for Thai — "1 GB / 7 วัน".
  if (locale === "th") return name.replace(/(\d+) days?\b/, "$1 วัน");
  return name;
}

export default function EsimQuickLine() {
  const route = useRouter().pathname;
  const locale = useComponentLocale();
  const plan = cheapestPlan("simbye");
  if (!plan?.discountedUsd) return null;
  const tag = pageTag(route);
  const rel = "sponsored nofollow noopener";
  const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
  const copy = COPY[locale];
  const klookUrl = locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale);
  const wrapStyle = {
    border: "1px solid var(--rule)",
    borderLeft: "3px solid var(--accent)",
    padding: "0.65rem 0.9rem",
    margin: "0 0 1.5rem",
    fontSize: "0.86rem",
    lineHeight: 1.6,
    color: "var(--text)",
  } as const;
  if (locale === "en") {
    // Kept as the original JSX so the English pages render byte-for-byte as before.
    return (
      <p data-placement={ESIM_PLACEMENT.quickLine} style={wrapStyle}>
        <strong>Mobile data for Japan:</strong> Simbye eSIM, {plan.name} from {formatUsd(plan.priceUsd)} (
        {formatUsd(plan.discountedUsd)} with code {SIMBYE_DISCOUNT_CODE}, {SIMBYE_DISCOUNT_PERCENT}% off).{" "}
        <a href={simbyeTrackedUrl(ESIM_PLACEMENT.quickLine, tag)} target="_blank" rel={rel} style={linkStyle}>
          Get Simbye →
        </a>{" "}
        <span style={{ color: "var(--text-muted)" }}>
          or{" "}
          <KlookLink href={klookUrl} adPlacement={ESIM_PLACEMENT.bookingCard} target="_blank" rel={rel} style={linkStyle}>
            Klook eSIM
          </KlookLink>{" "}
          ·{" "}
          <a href={airaloTrackedUrl(ESIM_PLACEMENT.quickLine, tag)} target="_blank" rel={rel} style={linkStyle}>
            Airalo
          </a>{" "}
          (affiliate links)
        </span>
      </p>
    );
  }
  const line = copy.line
    .replace("{plan}", localizedPlanName(plan.name, locale))
    .replace("{price}", formatUsd(plan.priceUsd))
    .replace("{discounted}", formatUsd(plan.discountedUsd))
    .replace("{code}", SIMBYE_DISCOUNT_CODE)
    .replace("{percent}", String(SIMBYE_DISCOUNT_PERCENT));
  return (
    <p data-placement={ESIM_PLACEMENT.quickLine} style={wrapStyle}>
      <strong>{copy.lead}</strong> {line}{" "}
      <a href={simbyeTrackedUrl(ESIM_PLACEMENT.quickLine, tag)} target="_blank" rel={rel} style={linkStyle}>
        {copy.get}
      </a>{" "}
      <span style={{ color: "var(--text-muted)" }}>
        {copy.or}{" "}
        <KlookLink href={klookUrl} adPlacement={ESIM_PLACEMENT.bookingCard} target="_blank" rel={rel} style={linkStyle}>
          Klook eSIM
        </KlookLink>{" "}
        ·{" "}
        <a href={airaloTrackedUrl(ESIM_PLACEMENT.quickLine, tag)} target="_blank" rel={rel} style={linkStyle}>
          Airalo
        </a>{" "}
        {copy.note}
      </span>
    </p>
  );
}
