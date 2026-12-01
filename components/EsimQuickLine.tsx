import { useRouter } from "next/router";
import KlookLink from "./KlookLink";
import { ESIM_PLACEMENT, airaloTrackedUrl, pageTag } from "../lib/esim-placement";
import { cheapestPlan, formatUsd } from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";

/**
 * One line of mobile data, Simbye first, straight under a page's opening answer
 * (task jtk-20261201-P01, 1 Dec 2026).
 *
 * For the English guides that draw the most organic search landings but had no eSIM link
 * on the first screen: their first one sat 1,500–4,400 px down (production, 1 Dec 2026).
 * The fuller EsimCtaTop / BookingEsimCard further down stay where they are.
 *
 * Facts: the Simbye plan and prices come from data/esim-prices.json (Simbye's own feed,
 * refreshed daily), the code and percentage from lib/simbye.ts. Nothing else is claimed.
 * Links: simbyeTrackedUrl / airaloTrackedUrl add only the placement; Klook goes through
 * KlookLink with the eSIM card's ad id key, so no new ad id is used.
 * Measurement: data-placement="esim-quick-line" on the wrapper; pages/_app.tsx sends
 * affiliate_click and esim_click with it.
 */
export default function EsimQuickLine() {
  const route = useRouter().pathname;
  const plan = cheapestPlan("simbye");
  if (!plan?.discountedUsd) return null;
  const tag = pageTag(route);
  const rel = "sponsored nofollow noopener";
  const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
  return (
    <p
      data-placement={ESIM_PLACEMENT.quickLine}
      style={{
        border: "1px solid var(--rule)",
        borderLeft: "3px solid var(--accent)",
        padding: "0.65rem 0.9rem",
        margin: "0 0 1.5rem",
        fontSize: "0.86rem",
        lineHeight: 1.6,
        color: "var(--text)",
      }}
    >
      <strong>Mobile data for Japan:</strong> Simbye eSIM, {plan.name} from {formatUsd(plan.priceUsd)} (
      {formatUsd(plan.discountedUsd)} with code {SIMBYE_DISCOUNT_CODE}, {SIMBYE_DISCOUNT_PERCENT}% off).{" "}
      <a href={simbyeTrackedUrl(ESIM_PLACEMENT.quickLine, tag)} target="_blank" rel={rel} style={linkStyle}>
        Get Simbye →
      </a>{" "}
      <span style={{ color: "var(--text-muted)" }}>
        or{" "}
        <KlookLink href={klookEsim.url} adPlacement={ESIM_PLACEMENT.bookingCard} target="_blank" rel={rel} style={linkStyle}>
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
