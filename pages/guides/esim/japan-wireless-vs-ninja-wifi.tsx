import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import JwCouponNote from "../../../components/JwCouponNote";
import KlookLink from "../../../components/KlookLink";
import { klookEsim } from "../../../lib/klook-links";
import { cheapestUnlimited, formatUsd, pricesCheckedLabel } from "../../../lib/esim-prices";
import { pageTag } from "../../../lib/esim-placement";
import { simbyeTrackedUrl, SIMBYE_DISCOUNT_CODE } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { PARTNERS } from "../../../lib/partners";
import {
  JW_DELIVERY_FEE,
  JW_ESIM_PLANS_URL,
  JW_ESIM_RECHECKED,
  JW_MAX_DEVICES,
  JW_REL,
  jwEsim5g,
  jwEsimLabel,
  jwPocketWifiUrl,
  jwPrice,
} from "../../../lib/japan-wireless";

/**
 * jtk-20261212-02 (12 Dec 2026): "japan wireless vs ninja wifi" (GSC 13 impressions, 12.6),
 * "ninja wifi vs japan wireless" (4, 23.8), "ninja wifi" (Bing 492 impressions in 3 months).
 * Those queries landed on best-pocket-wifi-japan, which owns the all-company comparison
 * ("pocket WiFi Japan"); this page owns the head-to-head of the two companies. The two pages
 * link to each other from the 12/21 weekly onwards (best-pocket-wifi-japan is not touched now).
 *
 * Japan Wireless, read on japan-wireless.com on 12 Dec 2026 (script .a1212-02tmp/run.mjs and
 * ins.mjs, the order page's own /api/booking-info call, airport pickup, 1 router, JPY):
 * 7 days ¥9,960 and 14 days ¥13,623 including the ¥500 delivery fee (unchanged from
 * lib/japan-wireless.ts); with coupon JTK10 ¥9,014 and ¥12,311 (10% off the rental part, not
 * the delivery fee); Regular Device Protection ¥616 for 7 days (80% covered). /en/pocket-wifi:
 * "Truly unlimited data — no throttling, no daily cap", up to 8 devices, 8–10 hour battery +
 * free power bank, prepaid return envelope; /en/how-to-rent: return in any post box by noon the
 * day after the rental, "Airport pickup counters do not accept returns", coupons do not apply
 * to add-ons or Device Protection.
 *
 * Ninja WiFi: ninjawifi.com answers automated reads with HTTP 403 (again on 12 Dec), so its
 * plan, order, delivery, airport and FAQ pages were read through the search index of
 * ninjawifi.com on 12 Dec 2026: Infinite Unlimited (SoftBank) ¥1,980 a day, 5G Unlimited
 * (docomo) ¥2,200 a day, 10GB-a-day plan ¥1,320 a day, tax included; unlimited plans may be
 * suspended temporarily above 15GB in a day (home page, as on 12/7); up to 5 devices (about
 * page); hotel delivery ¥550 each way; returns at an airport counter or return box, or by
 * courier from a convenience store / Yamato counter with the slip in the pouch; Full insurance
 * ¥330 a day (100%), Mini ¥220 a day (80%), ¥43,000 for a lost router without insurance;
 * extra battery from ¥110 a day. Ninja WiFi's 7- and 14-day figures are its daily price × days
 * (rental only), our arithmetic.
 *
 * 21 Dec 2026 (task jtk-20261221-C01, 1st title change): the booking-info call re-run for a
 * 12–18 Jan 2027 airport pickup gives the same totals (7 days ¥9,960 / ¥9,014 with JTK10; 14 days
 * ¥13,623 / ¥12,311). ninjawifi.com still 403; its plan page in the search index still lists
 * Infinite Unlimited at ¥1,980 a day (1 device). The title now carries both 7-day prices.
 */
const ROUTE = "/guides/esim/japan-wireless-vs-ninja-wifi";
const TAG = pageTag(ROUTE);
const TITLE = "Japan Wireless vs Ninja WiFi: ¥9,960 vs ¥13,860 for 7 Days";
const DESCRIPTION =
  "Japan Wireless vs Ninja WiFi: 7 days unlimited ¥9,960 (¥9,014 with code JTK10) vs ¥13,860, 8 vs 5 devices. Ninja WiFi wins for an airport-counter return.";
const CHECKED = "2026-12-21";

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const JW_URL = jwPocketWifiUrl("en");
const COUPON = PARTNERS.japanwireless.coupon;
const COUPON_PCT = PARTNERS.japanwireless.couponPercent;
const JW7 = jwPrice(7);
const JW14 = jwPrice(14);
/** With JTK10: 10% off the rental part only (the ¥500 delivery fee is not discounted) — the order page's own quote, 12 Dec. */
const JW7_COUPON = 9014;
const JW14_COUPON = 12311;
const JW_PROTECT_7 = 616;

const NINJA_DAY = 1980;
const NINJA_5G_DAY = 2200;
const NINJA_10GB_DAY = 1320;
const NINJA7 = NINJA_DAY * 7;
const NINJA14 = NINJA_DAY * 14;
const NINJA_DEVICES = 5;
const NINJA_DELIVERY = 550;

const JW_SRC = {
  wifi: "https://www.japan-wireless.com/en/pocket-wifi",
  rent: "https://www.japan-wireless.com/en/how-to-rent",
};
const NINJA_SRC = {
  plan: "https://ninjawifi.com/en/plan",
  airport: "https://ninjawifi.com/en/receive/airport",
  receive: "https://ninjawifi.com/en/receive",
  lost: "https://ninjawifi.com/en/faq/detail?no=49",
};
const OFF = "noopener noreferrer nofollow";

/** Simbye's cheapest unlimited plan of at least 7 days (daily feed, code price). */
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;
const pricesChecked = pricesCheckedLabel();
const JW_ESIM_7 = jwEsimLabel(jwEsim5g(7));

const faq: FaqItem[] = [
  {
    q: "Is Japan Wireless or Ninja WiFi cheaper?",
    a: `For unlimited data, Japan Wireless: 7 days cost ${yen(JW7)} including the ¥${JW_DELIVERY_FEE} delivery fee (${yen(JW7_COUPON)} with code ${COUPON}), against ${yen(NINJA7)} for 7 days of Ninja WiFi's Infinite Unlimited plan at ${yen(NINJA_DAY)} a day. For 14 days it is ${yen(JW14)} (${yen(JW14_COUPON)} with the code) against ${yen(NINJA14)}. Ninja WiFi's 10GB-a-day plan (${yen(NINJA_10GB_DAY)} a day, ${yen(NINJA_10GB_DAY * 7)} for 7 days) is the cheaper choice only against Japan Wireless without the code. Both companies' own sites, checked ${CHECKED}.`,
  },
  {
    q: "Which has unlimited data, Japan Wireless or Ninja WiFi?",
    a: `Both sell unlimited plans, but only Japan Wireless states no daily cap, no fair-usage policy and no throttling. Ninja WiFi says its unlimited plans may be suspended temporarily above 15GB in a day, and its cheaper plan slows after 10GB a day (official sites, ${CHECKED}).`,
  },
  {
    q: "Can you pick up Japan Wireless or Ninja WiFi at Narita, Haneda or Kansai Airport?",
    a: "Yes, both. Japan Wireless hands over at Narita Terminals 1 and 2 (JAL ABC counters), Haneda Terminal 3 and Kansai Terminal 1 (n・e・s・t counter), plus New Chitose and Fukuoka. Ninja WiFi has its own counters at Narita Terminals 1 and 2, Haneda Terminal 3 and Kansai Terminal 1. Both also deliver to hotels.",
  },
  {
    q: "How do you return Japan Wireless or Ninja WiFi?",
    a: "Japan Wireless: put the router in the prepaid envelope and drop it in any post box in Japan by noon the day after the rental ends — its airport counters do not take returns. Ninja WiFi: at its airport counter or the airport return box, or by courier from a convenience store or Yamato counter with the slip in the pouch.",
  },
  {
    q: "Is there a Japan Wireless or Ninja WiFi coupon code?",
    a: `Code ${COUPON} gives ${COUPON_PCT}% off Japan Wireless pocket WiFi rentals booked through this site's links (7 days ${yen(JW7)} → ${yen(JW7_COUPON)}); it does not apply to device protection or add-ons. This site has no Ninja WiFi code.`,
  },
];

const related = [
  { href: "/guides/esim/japan-wireless-review", label: "Japan Wireless Review 2026: Legit? Prices & JTK10 Code" },
  { href: "/guides/esim/best-pocket-wifi-japan", label: "Pocket WiFi Japan 2026: WiFi Rental from ¥830/Day Compared" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", label: "eSIM vs Pocket WiFi in Japan (2026): Cost per Day Compared" },
  { href: "/guides/esim/japan-wireless-esim-review", label: "Japan Wireless eSIM Plans & Review 2026: 10% Off JTK10" },
  { href: "/guides/esim/japan-airport-sim-cards", label: "Japan airport SIM cards and pocket WiFi counters" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanWirelessVsNinjaWifiPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan Wireless vs Ninja WiFi"
      eyebrow={`Prices read ${CHECKED}`}
      subtitle="The two pocket WiFi rentals side by side: price for 7 and 14 days, how unlimited the data is, how many devices connect, and where you collect and return the router."
      badges={[`7 days ${yen(JW7)} vs ${yen(NINJA7)}`, `${JW_MAX_DEVICES} vs ${NINJA_DEVICES} devices`, `Code ${COUPON}: ${COUPON_PCT}% off Japan Wireless`]}
      faq={faq}
      related={related}
      updated={updated}
      disclosure={
        <>
          Japan Wireless, Simbye and Klook are affiliate partners of this site; Ninja WiFi is not. We earn a commission if
          you book through the partner links on this page, at no extra cost to you. This comparison is written from each
          company&apos;s published prices and terms, not from a rental of our own.
        </>
      }
    >
      <section className={styles.bodySection}>
        <p className={styles.bodyText}>
          <strong>
            Japan Wireless is cheaper for unlimited data: 7 days cost {yen(JW7)} including delivery ({yen(JW7_COUPON)} with
            code {COUPON}), against {yen(NINJA7)} for Ninja WiFi&apos;s Infinite Unlimited plan at {yen(NINJA_DAY)} a day.
          </strong>{" "}
          Japan Wireless states no daily cap and connects {JW_MAX_DEVICES} devices; Ninja WiFi may pause its unlimited
          plans above 15GB in a day and connects {NINJA_DEVICES}. Ninja WiFi is the one to pick if you want to hand the
          router back at an airport counter — Japan Wireless goes back only by post, in a prepaid envelope, by noon the
          day after the rental ends.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={JW_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-vs-ninja-answer">
            Rent Japan Wireless pocket WiFi ({COUPON}: {COUPON_PCT}% off) →
          </a>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>Japan Wireless vs Ninja WiFi: Price, Data and Pickup Compared</h2>
        <SilkTable
          head={["", "Japan Wireless", "Ninja WiFi"]}
          rows={[
            [
              <strong key="v">Verdict</strong>,
              <strong key="j">Cheaper unlimited, no daily cap, 8 devices, post-box return</strong>,
              <strong key="n">Airport-counter return, capped plans from {yen(NINJA_10GB_DAY)}/day</strong>,
            ],
            ["7 days", `${yen(JW7)} incl. ¥${JW_DELIVERY_FEE} delivery (${yen(JW7_COUPON)} with ${COUPON})`, `${yen(NINJA7)} (Infinite Unlimited, ${yen(NINJA_DAY)}/day)`],
            ["14 days", `${yen(JW14)} incl. delivery (${yen(JW14_COUPON)} with ${COUPON})`, `${yen(NINJA14)} (Infinite Unlimited)`],
            [
              "Data",
              "Unlimited: no daily cap, no fair-usage policy, no throttling",
              `Infinite Unlimited may be suspended temporarily above 15GB/day; 10GB-a-day plan ${yen(NINJA_10GB_DAY)}/day; 5G Unlimited ${yen(NINJA_5G_DAY)}/day`,
            ],
            ["Network", "Not named on the pocket WiFi page", "SoftBank (Infinite Unlimited); docomo (5G Unlimited)"],
            ["Devices at once", `Up to ${JW_MAX_DEVICES}`, `Up to ${NINJA_DEVICES}`],
            ["Battery", "8–10 hours + free power bank", `Extra battery from ¥110/day`],
            [
              "Pickup: airport",
              "Narita T1 & T2, Haneda T3, Kansai T1, New Chitose, Fukuoka",
              "Own counters at Narita T1 & T2, Haneda T3, Kansai T1",
            ],
            ["Pickup: hotel / home", "Yes, delivery included (no Airbnb)", `Yes, ${yen(NINJA_DELIVERY)} each way`],
            [
              "Return",
              "Prepaid envelope in any post box by noon the next day; counters do not take returns",
              "Airport counter or return box, or courier from a convenience store / Yamato",
            ],
            [
              "Loss & damage cover",
              `Regular Device Protection ${yen(JW_PROTECT_7)} for 7 days (80% covered); full cover also sold`,
              "Full ¥330/day (100%), Mini ¥220/day (80%); ¥43,000 for a lost router without it",
            ],
            ["Coupon", `${COUPON}: ${COUPON_PCT}% off the rental (not delivery or protection)`, "None from this site"],
          ]}
          note={
            <>
              Last checked: {CHECKED}. Prices tax included, one router. Japan Wireless: the quote its own order page gives
              for airport pickup, with and without {COUPON} (
              <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel={OFF}>japan-wireless.com/en/pocket-wifi</a>,{" "}
              <a href={JW_SRC.rent} className={tools.inlineLink} target="_blank" rel={OFF}>how to rent</a>). Ninja WiFi: its
              daily prices × 7 and × 14, rental only, before options (
              <a href={NINJA_SRC.plan} className={tools.inlineLink} target="_blank" rel={OFF}>ninjawifi.com/en/plan</a>,{" "}
              <a href={NINJA_SRC.receive} className={tools.inlineLink} target="_blank" rel={OFF}>pickup &amp; return</a>,{" "}
              <a href={NINJA_SRC.lost} className={tools.inlineLink} target="_blank" rel={OFF}>loss FAQ</a>; read through
              its search index, as the site refuses automated page loads).
            </>
          }
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={JW_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-vs-ninja-table">
            Check Japan Wireless — {COUPON_PCT}% off with {COUPON} →
          </a>
          <a href={NINJA_SRC.plan} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
            See Ninja WiFi plans →
          </a>
        </div>
        <JwCouponNote />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Which one</span>
        <h2 className={styles.sectionTitle}>Which Should You Rent: Japan Wireless or Ninja WiFi?</h2>
        <p className={styles.bodyText}>
          Japan Wireless for most trips with heavy or shared use; Ninja WiFi when an airport-counter return or a light
          10GB-a-day plan matters more.
        </p>
        <SilkTable
          head={["Your trip", "Pick", "Why"]}
          rows={[
            [<strong key="t">Most trips: unlimited data, any length</strong>, <strong key="p">Japan Wireless</strong>, `${yen(JW7_COUPON)} for 7 days with ${COUPON} vs ${yen(NINJA7)}; no daily cap`],
            ["Short trip, 5–7 days", "Japan Wireless", `${yen(jwPrice(5))} for 5 days incl. delivery vs ${yen(NINJA_DAY * 5)} at Ninja WiFi's unlimited rate`],
            ["Two weeks or more", "Japan Wireless", `${yen(JW14)} vs ${yen(NINJA14)} for 14 days — the gap grows with each day`],
            ["Solo, light use (maps, messages)", "Ninja WiFi 10GB plan — or an eSIM", `${yen(NINJA_10GB_DAY * 7)} for 7 days; an eSIM costs less (below)`],
            ["Family or group of 4–8 devices", "Japan Wireless", `${JW_MAX_DEVICES} devices and no daily cap; Ninja WiFi connects ${NINJA_DEVICES}`],
            ["Flying in and out of Narita", "Either", "Both collect at Terminals 1 and 2; Ninja WiFi also takes the router back there"],
            ["Flying in and out of Haneda", "Either", "Both hand over at Terminal 3; post Japan Wireless before security"],
            ["Flying in and out of Kansai", "Either", "Japan Wireless at the n・e・s・t counter (T1); Ninja WiFi counter and return box (T1)"],
            ["Want to return at the airport counter", "Ninja WiFi", "Japan Wireless counters do not take returns — it goes back by post"],
          ]}
          note={
            <>
              Last checked: {CHECKED}. Figures from the table above (
              <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel={OFF}>japan-wireless.com</a>,{" "}
              <a href={NINJA_SRC.airport} className={tools.inlineLink} target="_blank" rel={OFF}>ninjawifi.com airport counters</a>).
              Counter hours differ by terminal; the per-terminal hours of every rental company are on the{" "}
              <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>airport SIM and WiFi counters</Link> page.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Price</span>
        <h2 className={styles.sectionTitle}>Is Japan Wireless or Ninja WiFi Cheaper?</h2>
        <p className={styles.bodyText}>
          Japan Wireless, for unlimited data: {yen(JW7)} for 7 days and {yen(JW14)} for 14, delivery included, against{" "}
          {yen(NINJA7)} and {yen(NINJA14)} on Ninja WiFi&apos;s Infinite Unlimited plan. Code {COUPON} takes{" "}
          {COUPON_PCT}% off the Japan Wireless rental (the ¥{JW_DELIVERY_FEE} delivery fee is not discounted), so a week
          comes to {yen(JW7_COUPON)}. Ninja WiFi&apos;s 10GB-a-day plan at {yen(NINJA_10GB_DAY)} a day ({yen(NINJA_10GB_DAY * 7)}{" "}
          for 7 days) undercuts Japan Wireless only without the code, and only if 10GB a day is enough. Ninja WiFi adds{" "}
          {yen(NINJA_DELIVERY)} each way for hotel delivery; both charge extra for loss-and-damage cover. With Sakura
          Mobile and month-long rentals added, every company&apos;s{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>Japan WiFi rental</Link>{" "}
          price is in one table.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Data</span>
        <h2 className={styles.sectionTitle}>Which Has Unlimited Data?</h2>
        <p className={styles.bodyText}>
          Both sell &ldquo;unlimited&rdquo;, but only Japan Wireless states no daily cap, no fair-usage policy and no
          throttling, and says it credits the rental if policy throttling ever happens. Ninja WiFi says its unlimited plans
          may be suspended temporarily above 15GB in a day; its 10GB plan slows after 10GB. For one person, 15GB a day is
          plenty; for a family streaming on one router, it is the limit you may meet.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Airports</span>
        <h2 className={styles.sectionTitle}>Can You Pick Up at Narita, Haneda or Kansai Airport?</h2>
        <p className={styles.bodyText}>
          Yes, both. Japan Wireless hands over at the JAL ABC counters in Narita Terminals 1 and 2, at Haneda Terminal 3 and
          at the n・e・s・t counter in Kansai Terminal 1, and also at New Chitose and Fukuoka. Ninja WiFi has its own counters
          at Narita Terminals 1 and 2, Haneda Terminal 3 and Kansai Terminal 1. Both deliver to hotels too — free with
          Japan Wireless, {yen(NINJA_DELIVERY)} each way with Ninja WiFi.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Return</span>
        <h2 className={styles.sectionTitle}>How Do You Return the Pocket WiFi?</h2>
        <p className={styles.bodyText}>
          Japan Wireless goes back by post only: the prepaid envelope into any post box or post office in Japan by noon the
          day after the rental ends — at the airport, before security; its counters do not accept returns. Ninja WiFi goes
          back at its airport counter or return box, or by courier from a convenience store or Yamato counter with the slip
          in the pouch. A Ninja WiFi router dropped in a return box outside counter hours counts as returned the previous
          day. The five steps to{" "}
          <Link href="/guides/esim/japan-wireless-review#how-to-order" className={tools.inlineLink}>order Japan Wireless pocket WiFi</Link>{" "}
          — pickup choice, coupon, payment and the cancellation fee — are set out in the Japan Wireless review.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Coupon</span>
        <h2 className={styles.sectionTitle}>Is There a Coupon Code?</h2>
        <p className={styles.bodyText}>
          For Japan Wireless, yes: <strong>{COUPON}</strong> gives {COUPON_PCT}% off pocket WiFi rentals booked through this
          site&apos;s links ({yen(JW7)} → {yen(JW7_COUPON)} for 7 days, {yen(JW14)} → {yen(JW14_COUPON)} for 14). It does
          not apply to device protection or add-ons. This site has no Ninja WiFi code.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Or an eSIM</span>
        <h2 className={styles.sectionTitle}>Do You Need a Pocket WiFi at All?</h2>
        <p className={styles.bodyText}>
          Not if you travel alone or as a couple with eSIM phones: an eSIM has nothing to collect, charge or return.
          Japan Wireless also sells one — 5G Unlimited on KDDI with no daily cap, {JW_ESIM_7} for 7 days (read {JW_ESIM_RECHECKED}) — and Simbye&apos;s{" "}
          {SIMBYE_WEEK_DAYS}-day unlimited plan is {SIMBYE_WEEK_PRICE} with code {SIMBYE_DISCOUNT_CODE} (checked{" "}
          {pricesChecked}). A router wins when three or more people share it or a phone cannot take an eSIM; the full cost
          comparison is in{" "}
          <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={tools.inlineLink}>eSIM vs pocket WiFi in Japan</Link>.
          Every length from 2 to 30 days, with the {COUPON} price beside each, is in{" "}
          <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM plans</Link>.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-vs-ninja-esim">
            Japan Wireless eSIM: 5G unlimited →
          </a>
          <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            {klookEsim.ctaLabel}
          </KlookLink>
          <a href={simbyeTrackedUrl("jw-vs-ninja-esim", TAG)} target="_blank" rel="sponsored noopener noreferrer nofollow" className={styles.pickCta}>
            Simbye eSIM with code {SIMBYE_DISCOUNT_CODE} →
          </a>
        </div>
        <JwCouponNote product="esim" />
      </section>
    </SilkroamGuideLayout>
  );
}
