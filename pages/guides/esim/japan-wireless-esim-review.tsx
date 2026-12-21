import { PARTNERS } from "../../../lib/partners";
import JwCouponNote from "../../../components/JwCouponNote";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import KlookLink from "../../../components/KlookLink";
import { klookEsim } from "../../../lib/klook-links";
import { formatUsd, getProvider, pricesCheckedLabel, type EsimProviderId } from "../../../lib/esim-prices";
import { airaloTrackedUrl, pageTag } from "../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  JW_ESIM_4G_UNLIMITED,
  JW_ESIM_5G_FIXED,
  JW_ESIM_5G_UNLIMITED,
  JW_ESIM_CHECKED,
  JW_ESIM_PLANS_URL,
  JW_ESIM_SRC,
  JW_ESIM_URL,
  JW_REL,
  jwEsim5g,
  jwPrice,
  type JwEsimPrice,
} from "../../../lib/japan-wireless";

/**
 * A46b (10 Dec 2026): "japan wireless esim", "japan wireless esim review". Japan Wireless (15% on the
 * eSIM from 14 Dec 2026, task jtk-20261215-A02; via=masaru, the same programme as its pocket WiFi) is the main button; Sakura Mobile, Airalo and
 * Klook eSIM stay below it as the comparison.
 *
 * jtk-20261221-R04: retitled for "japan wireless esim plans" (1st title change). Plans table gets a
 * "With JTK10" column (listed US$ × 0.9, rounded to the cent; the coupon covers every eSIM plan per
 * the 14 Dec partner notice, A02), an at-a-glance verdict table and three pros / three cons, a
 * coupon H2, and the comparison table gains a 30-day column and Simbye. Re-read on
 * www.japan-wireless.com/esim/choosePlan?via=masaru on 21 Dec 2026 (.r04b/plans.mjs): every 5G and
 * 4G Unlimited US$ price unchanged from 10 Dec (7 days US$28.28, 30 days US$66.55); the JPY figures
 * move with the day's rate (7 days ¥4,895, 30 days ¥11,519 on 21 Dec); hotspot 1 GB a day, Fair
 * Usage clause, data only, no eKYC, 30-day refund if the QR code is unscanned — and the checkout
 * notes: payment in JPY, "For 5G plans, orders CANNOT be cancelled under any circumstances",
 * refund insurance "not available for the KDDI 5G eSIM".
 *
 * Facts: www.japan-wireless.com/esim and /esim/choosePlan read 10 Dec 2026 — the plan list in the
 * page's own data and the plan terms it shows (see lib/japan-wireless.ts). Sakura Mobile, Airalo and
 * Simbye unlimited prices come from the daily price feed (data/esim-prices.json); their speed and
 * hotspot terms are the ones japan-esim-unlimited prints (re-read 5 Dec 2026). Klook eSIM prices
 * are not shown (site rule: they change by date and Klook answers automated reads with HTTP 403).
 * Klook ad ID: none assigned to this page (no spare IDs on 10 Dec 2026), so KlookLink's default.
 */
const ROUTE = "/guides/esim/japan-wireless-esim-review";
const TITLE = "Japan Wireless eSIM Plans & Review 2026: 10% Off JTK10";
const DESCRIPTION =
  "Japan Wireless eSIM plans: 5G Unlimited US$28.28 for 7 days, US$25.45 with code JTK10 (10% off), no daily cap, 1 GB a day hotspot; 4G plans and rivals.";
const RECHECKED = "2026-12-21";

const usd = (n: number) => `US$${n.toFixed(2)}`;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const both = (p: JwEsimPrice) => `${usd(p.usd)} (${yen(p.yen)})`;
const U2 = jwEsim5g(2)!;
const U7 = jwEsim5g(7)!;
const U14 = jwEsim5g(14)!;
const U30 = jwEsim5g(30)!;
const G1 = JW_ESIM_4G_UNLIMITED[0];
const PRICE_DAYS = [2, 3, 5, 7, 10, 14, 15, 20, 30];

const JW_COUPON = PARTNERS.japanwireless.coupon.trim();
const PCT = PARTNERS.japanwireless.couponPercent;
/** Listed US$ price after the reader coupon, rounded to the cent. */
const withCoupon = (n: number) => Math.round(n * (100 - PCT)) / 100;
const usdC = (n: number) => usd(withCoupon(n));

/** A provider's unlimited plan of `days` in the daily price feed, or undefined. */
const feedPlan = (id: EsimProviderId, days: number) => getProvider(id).plans.find((x) => x.unlimited && x.days === days);
const feed = (id: EsimProviderId, days: number) => {
  const p = feedPlan(id, days);
  return p ? formatUsd(p.priceUsd) : "—";
};
/** Simbye's price with its discount code, as "US$19.99 (US$16.99 with ROEBHIOM)". */
const simbyeFeed = (days: number) => {
  const p = feedPlan("simbye", days);
  if (!p) return "—";
  return p.discountedUsd ? `${formatUsd(p.priceUsd)} (${formatUsd(p.discountedUsd)} with ${SIMBYE_DISCOUNT_CODE})` : formatUsd(p.priceUsd);
};
const FEED_CHECKED = pricesCheckedLabel();
const SAKURA_URL = getProvider("sakura").affiliateUrl;
const AIRALO_URL = airaloTrackedUrl("jw-esim-review-compare", pageTag(ROUTE));
const SIMBYE_URL = simbyeTrackedUrl("jw-esim-review-compare", pageTag(ROUTE));

const faq: FaqItem[] = [
  {
    q: "What are the Japan Wireless eSIM plans and prices?",
    a: `5G Unlimited (KDDI, no daily cap): ${usd(U2.usd)} for 2 days, ${usd(U7.usd)} for 7 days, ${usd(U14.usd)} for 14 days and ${usd(U30.usd)} for 30 days — ${usdC(U7.usd)} and ${usdC(U30.usd)} for 7 and 30 days with code ${JW_COUPON || "JTK10"} (${PCT}% off). 4G Unlimited (NTT Docomo, 3 GB a day at high speed) starts at ${usd(G1.usd)} for a day, and 5G fixed data at ${usd(JW_ESIM_5G_FIXED[0].usd)} for ${JW_ESIM_5G_FIXED[0].gb} GB over ${JW_ESIM_5G_FIXED[0].days} days. Prices as listed on its plan page, re-read ${RECHECKED}.`,
  },
  {
    q: "Is Japan Wireless eSIM really unlimited?",
    a: `Its 5G Unlimited plans (KDDI) have no daily data cutoff: Japan Wireless calls them throttle-free in normal use and keeps only a fair-usage clause for extremely heavy use. Its cheaper 4G Unlimited plans (NTT Docomo) are different — 3 GB a day at high speed, then 256 kbps until midnight Japan time. Terms read on its plan page on ${RECHECKED}.`,
  },
  ...(JW_COUPON
    ? [
        {
          q: "Is there a Japan Wireless eSIM coupon code?",
          a: `Yes: enter ${JW_COUPON} at checkout for ${PCT}% off any Japan Wireless eSIM plan — the 7-day 5G Unlimited goes from ${usd(U7.usd)} to about ${usdC(U7.usd)}. The same code also takes ${PCT}% off its pocket WiFi rental, and the final price shows at checkout before you pay.`,
        },
      ]
    : []),
  {
    q: "Can I use hotspot (tethering) with Japan Wireless eSIM?",
    a: "Yes. On every 5G Unlimited plan the high-speed hotspot allowance is 1 GB per day of the plan in total — 7 GB on a 7-day plan — after which tethering still works but slower. On 4G Unlimited, the 3 GB a day is shared between the phone and any device on the hotspot.",
  },
  {
    q: "When does the Japan Wireless eSIM start, and can I get a refund?",
    a: "The QR code arrives straight after payment, and the plan activates when you arrive in Japan and turn on data roaming, so you can install it at home. The plan terms offer a full refund within 30 days of purchase if the QR code has not been scanned, or if your phone is incompatible or SIM-locked and the eSIM was not activated; the checkout notes add that 5G orders cannot be cancelled and that refund insurance is not sold for the KDDI 5G eSIM, so check your phone before you pay.",
  },
];

const related = [
  { href: "/guides/esim/japan-wireless-review", label: "Japan Wireless Review 2026: Legit? Prices & JTK10 Code" },
  { href: "/guides/esim/japan-esim-unlimited", label: "Japan eSIM Unlimited Data (2026): Price per Day and Real Speed Caps" },
  { href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan 2026: 7 Plans by Price & Network" },
  { href: "/guides/esim/sakura-mobile-review", label: "Sakura Mobile Review 2026: eSIM & SIM Card Prices, Legit?" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanWirelessEsimReviewPage({ updated }: { updated: PageUpdated }) {
  const srcLink = (label: string) => (
    <a href={JW_ESIM_SRC} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">{label}</a>
  );
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan Wireless eSIM Plans & Review"
      eyebrow={`Prices re-read ${RECHECKED}`}
      subtitle="Every Japan Wireless eSIM plan for 2 to 30 days with and without the JTK10 code, how unlimited its 5G and 4G plans really are, what the hotspot allows — and how it compares with Simbye, Sakura Mobile, Airalo and Klook eSIM."
      badges={[`5G Unlimited 7 days ${usd(U7.usd)}`, `${usdC(U7.usd)} with ${JW_COUPON || "JTK10"}`, "No daily cap on 5G"]}
      faq={faq}
      related={related}
      updated={updated}
      disclosure={
        <>
          Japan Wireless, Simbye, Sakura Mobile, Airalo and Klook are affiliate partners of this site. We earn a commission if
          you buy through the links on this page, at no extra cost to you. This review is written from each
          company&apos;s published prices and terms, not from a plan of our own.
        </>
      }
    >
      <div className={styles.verdictBox} data-placement="jw-esim-review-answer">
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>The short answer</span>
        </div>
        <div className={styles.verdictBody}>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>
              The Japan Wireless eSIM&apos;s 5G Unlimited plan costs {usd(U7.usd)} for 7 days ({usd(U30.usd)} for 30
              days), or {usdC(U7.usd)} with the reader code {JW_COUPON || "JTK10"} ({PCT}% off).
            </strong>{" "}
            It runs on KDDI (au) 5G with no daily data cap — only a fair-usage clause for extremely heavy use — and the
            hotspot gets 1 GB a day at full speed (7 GB on a 7-day plan), slower after that. It is data only, and if the
            eSIM cannot connect after its support team&apos;s checks, Japan Wireless sends a free pocket WiFi to your hotel.
          </p>
          <div className={styles.pickCtaRow} style={{ flexWrap: "wrap", gap: "0.6rem" }}>
            <a href={JW_ESIM_PLANS_URL} className={styles.verdictBtn} target="_blank" rel={JW_REL}>
              Choose a Japan Wireless eSIM plan →
            </a>
          </div>
          <JwCouponNote product="esim" />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Prices as listed on its plan page ({srcLink("japan-wireless.com/esim/choosePlan")}), re-read {RECHECKED};
            the final price shows at checkout. Overview page:{" "}
            <a href={JW_ESIM_URL} className={tools.inlineLink} target="_blank" rel={JW_REL}>Japan Wireless eSIM</a>.
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>At a glance</span>
        <h2 className={styles.sectionTitle}>Is the Japan Wireless eSIM Worth It?</h2>
        <p className={styles.bodyText}>
          Yes, if you use a lot of data on your own phone and want no daily speed drop; no, if the hotspot is the main use
          or maps and messaging are all you need.
        </p>
        <SilkTable
          head={["Question", "Japan Wireless eSIM"]}
          rows={[
            [<strong key="v">Verdict</strong>, <strong key="a">Best for heavy data on one phone with no daily cap; not the cheapest for light use or laptop tethering</strong>],
            ["Good for", "Streaming, video calls, photo backups and remote work on your phone, trips of 2–30 days"],
            ["Not for", "Sharing a laptop on the hotspot all day, a Japanese phone number or SMS, light users"],
            ["Price", `5G Unlimited ${usd(U7.usd)} / 7 days, ${usd(U30.usd)} / 30 days; ${usdC(U7.usd)} / ${usdC(U30.usd)} with ${JW_COUPON || "JTK10"}`],
            ["Unlimited?", "5G: no daily cap (fair-use clause only). 4G: 3 GB a day, then 256 kbps"],
            ["Hotspot", "1 GB per plan day at high speed on 5G, slower after"],
            ["Network", "KDDI (au) 5G; 4G plans on NTT Docomo"],
          ]}
          note={
            <>
              Last checked: {RECHECKED}. Source: {srcLink("japan-wireless.com/esim/choosePlan")} (plan specification and
              checkout notes).
            </>
          }
        />
        <SilkTable
          head={["Pros", "Cons"]}
          rows={[
            [
              "No daily data cutoff on 5G Unlimited — most Japan unlimited eSIMs slow down after 1–3 GB a day",
              "Hotspot is limited to 1 GB per plan day at high speed",
            ],
            [
              "“Plan B”: if it cannot connect after guided checks on a compatible phone, a free pocket WiFi is sent to your hotel",
              "Data only: no Japanese number, no SMS, calls through apps",
            ],
            [
              "Install at home, activates on arrival with data roaming on; no eKYC; support from Japan 7 days a week",
              "Refunds are narrow: only before the QR code is scanned (or an incompatible / locked phone); checkout says 5G orders cannot be cancelled, and payment is charged in yen",
            ],
          ]}
          note={<>Last checked: {RECHECKED}, from the plan specification and checkout notes on {srcLink("japan-wireless.com")}.</>}
        />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Plans</span>
        <h2 className={styles.sectionTitle}>What Are the Japan Wireless eSIM Plans and Prices?</h2>
        <p className={styles.bodyText}>
          There are four plan types: 5G Unlimited (KDDI, no daily cap), 4G Unlimited (NTT Docomo, 3 GB a day), and 5G and
          4G fixed-data plans. 5G Unlimited is {usd(U7.usd)} for a week and {usd(U30.usd)} for 30 days —{" "}
          {usdC(U7.usd)} and {usdC(U30.usd)} with {JW_COUPON || "JTK10"} — and the price per day falls the longer the plan.
        </p>
        <SilkTable
          head={["5G Unlimited (KDDI)", "Price (USD)", `With ${JW_COUPON || "JTK10"} (${PCT}% off)`, "Price (JPY)", "Per day", ""]}
          rows={[
            [
              <strong key="c">7 days — a one-week trip</strong>,
              <strong key="u">{usd(U7.usd)}</strong>,
              <strong key="d">{usdC(U7.usd)}</strong>,
              yen(U7.yen),
              usd(U7.usd / 7),
              <a key="l" href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Buy →</a>,
            ],
            ...PRICE_DAYS.map((d) => jwEsim5g(d)!).map((p) => [
              `${p.days} days`,
              usd(p.usd),
              usdC(p.usd),
              yen(p.yen),
              usd(p.usd / p.days),
              <a key="l" href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Buy →</a>,
            ]),
          ]}
          note={
            <>
              Last checked: {RECHECKED} — every US$ price the same as on {JW_ESIM_CHECKED}. Every length from 2 to 20
              days is sold, then 25 and 30 days ({JW_ESIM_5G_UNLIMITED.length} plans). The {JW_COUPON || "JTK10"} column is
              the listed price less {PCT}%, rounded to the cent; checkout is charged in yen, so the exact figure shows there.
              The yen column is what the page showed with the currency set to JPY on {JW_ESIM_CHECKED}; it moves with the
              exchange rate (7 days {yen(4895)} on {RECHECKED}). Per day = price ÷ days. Source:{" "}
              {srcLink("Japan Wireless eSIM plans")}.
            </>
          }
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="jw-esim-review-plans">
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.verdictBtn}>
            Get Japan Wireless eSIM — {usdC(U7.usd)} / 7 days with {JW_COUPON || "JTK10"} →
          </a>
        </div>
        <JwCouponNote product="esim" />
        <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
          4G Unlimited and 5G fixed-data plans
        </h3>
        <SilkTable
          head={["Plan", "Data", "Price (USD)", "Price (JPY)"]}
          rows={[
            ...JW_ESIM_4G_UNLIMITED.map((p) => [
              `4G Unlimited, ${p.days} day${p.days > 1 ? "s" : ""}`,
              "3 GB a day, then 256 kbps",
              usd(p.usd),
              yen(p.yen),
            ]),
            ...JW_ESIM_5G_FIXED.map((p) => [`5G Fixed, ${p.days} days`, `${p.gb} GB in total`, usd(p.usd), yen(p.yen)]),
          ]}
          note={
            <>
              4G Unlimited runs on NTT Docomo (IIJmio&apos;s network) and is sold for every length from 1 to 30 days —
              a selection is shown. 4G fixed plans from 1 GB are on the same page. US$ read {JW_ESIM_CHECKED}; 4G
              Unlimited US$ prices re-read {RECHECKED}, unchanged.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Coupon</span>
        <h2 className={styles.sectionTitle}>Is There a Japan Wireless eSIM Coupon Code?</h2>
        <p className={styles.bodyText}>
          Yes: type <strong>{JW_COUPON || "JTK10"}</strong> into the coupon box at checkout for {PCT}% off any Japan Wireless
          eSIM plan, so the 7-day 5G Unlimited drops from {usd(U7.usd)} to about {usdC(U7.usd)}. The discounted total
          shows before you pay, and the same code takes {PCT}% off its{" "}
          <Link href="/guides/esim/japan-wireless-review" className={tools.inlineLink}>Japan Wireless pocket WiFi</Link> rental.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Data</span>
        <h2 className={styles.sectionTitle}>Is the Japan Wireless eSIM Really Unlimited?</h2>
        <p className={styles.bodyText}>
          <strong>On 5G, yes in the way that matters:</strong> there is no daily allowance after which the speed drops.
          Japan Wireless describes 5G Unlimited as &ldquo;throttle-free in normal use&rdquo; with &ldquo;no daily 3GB
          cutoff&rdquo;, and keeps the usual fair-usage clause: &ldquo;extremely heavy usage may be subject to temporary
          speed management&rdquo;. Most unlimited eSIMs for Japan slow down after 1–3 GB a day (Simbye 2 GB, Airalo 3
          GB, then 1 Mbps), so for streaming, video calls or remote work this is the difference.
        </p>
        <p className={styles.bodyText}>
          <strong>On 4G, no:</strong> the 4G Unlimited plans give 3 GB a day at high speed, then 256 kbps until 00:00
          Japan time. They are cheaper for short stays ({both(G1)} for one day) and fine for maps and messaging, but
          they are the same kind of daily-capped plan as most rivals. Source: {srcLink("plan specifications")}, re-read{" "}
          {RECHECKED}. Every Japan plan&apos;s daily threshold side by side:{" "}
          <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited data eSIM for Japan</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Hotspot</span>
        <h2 className={styles.sectionTitle}>Can You Share the Japan Wireless eSIM as a Hotspot?</h2>
        <p className={styles.bodyText}>
          Yes, with a limit. On 5G Unlimited, the high-speed hotspot allowance is 1 GB per day of the plan in total — 7
          GB on a 7-day plan, 14 GB on a 14-day plan — and after that tethering keeps working at a reduced speed. On 4G
          Unlimited, the 3 GB a day is shared between the phone and everything connected to it. If a laptop on the hotspot
          is the reason you want unlimited, Airalo (no tethering limit stated, 3 GB a day at full speed) or a rented
          router suits better; for a group sharing one connection all day, the{" "}
          <Link href="/guides/esim/japan-wireless-review" className={tools.inlineLink}>Japan Wireless pocket WiFi</Link>{" "}
          (up to 8 devices, no daily cap, {yen(jwPrice(7))} for 7 days with delivery) is the same company&apos;s answer
          (how it stacks up against the airport-counter rental:{" "}
          <Link href="/guides/esim/japan-wireless-vs-ninja-wifi" className={tools.inlineLink}>Japan Wireless vs Ninja WiFi</Link>;
          against every rental company:{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi in Japan</Link>).
          How its daily cap compares with Saily, Airalo, Simbye and Holafly is in our{" "}
          <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best Japan eSIM Reddit picks</Link> table.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Setup and support</span>
        <h2 className={styles.sectionTitle}>How Do You Set Up the Japan Wireless eSIM?</h2>
        <p className={styles.bodyText}>
          Buy the plan, and the QR code shows on screen straight away and arrives by email. Scan it (or enter it by hand)
          before you fly; the plan activates when you land in Japan and switch on data roaming for the eSIM line. No
          identity check (eKYC) is needed, and any eSIM-capable phone works — tablets and smartwatches are not
          guaranteed. The checks to run before you buy (carrier unlock, EID) are in{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM for Japan</Link>.
        </p>
        <p className={styles.bodyText}>
          <strong>Support and the &ldquo;Plan B&rdquo; guarantee:</strong> the support team is in Japan, 7 days a week by
          chat, email and a Japanese phone number, in several languages. If the eSIM still cannot connect after their guided checks (on a
          compatible phone), Japan Wireless ships a free pocket WiFi to your hotel or accommodation for the trip.{" "}
          <strong>Refund:</strong> the plan terms give a full refund within 30 days of purchase if the QR code has not been
          scanned — or if the phone is incompatible or SIM-locked and the eSIM was not activated. The checkout notes are
          stricter (&ldquo;For 5G plans, orders CANNOT be cancelled&rdquo;, and the refund insurance is not sold for the
          KDDI 5G eSIM), and payment is charged in Japanese yen. Source: {srcLink("japan-wireless.com")}, re-read{" "}
          {RECHECKED}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>Japan Wireless eSIM vs Simbye, Sakura Mobile, Airalo and Klook eSIM</h2>
        <p className={styles.bodyText}>
          Simbye with its code is the cheapest unlimited plan for both 7 and 30 days, but slows to 1 Mbps after 2 GB a
          day; Japan Wireless and Sakura Mobile are the two with no daily cap, and Japan Wireless costs less of the two.
        </p>
        <SilkTable
          head={["eSIM", "Unlimited, 7 days", "Unlimited, 30 days", "Full speed per day", "Hotspot", "Network", ""]}
          rows={[
            [
              <strong key="a">Answer</strong>,
              <strong key="b">Lowest: Simbye with code</strong>,
              <strong key="c">Lowest: Simbye with code</strong>,
              <strong key="d">No cap: Japan Wireless, Sakura</strong>,
              "Most generous: Sakura, Airalo",
              "—",
              "",
            ],
            [
              "Japan Wireless 5G Unlimited",
              <strong key="p">{usd(U7.usd)} ({usdC(U7.usd)} with {JW_COUPON || "JTK10"})</strong>,
              `${usd(U30.usd)} (${usdC(U30.usd)} with ${JW_COUPON || "JTK10"})`,
              "No daily cap (fair use for extreme use)",
              "1 GB a day at high speed",
              "au (KDDI) 5G",
              <span key="l">
                <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Japan Wireless →</a>
                <JwCouponNote product="esim" inline />
              </span>,
            ],
            [
              "Simbye Unlimited",
              simbyeFeed(7),
              simbyeFeed(30),
              "2 GB, then 1 Mbps",
              "Allowed",
              "Docomo, au, SoftBank, Rakuten",
              <a key="l" href={SIMBYE_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Simbye →</a>,
            ],
            [
              "Sakura Mobile Unlimited",
              feed("sakura", 7),
              feed("sakura", 30),
              "No daily limit (“high speed: unlimited”)",
              "Capped at 30 GB or less, by plan length",
              "au (KDDI) 5G",
              <a key="l" href={SAKURA_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Sakura Mobile →</a>,
            ],
            [
              "Airalo Unlimited",
              feed("airalo", 7),
              feed("airalo", 30),
              "3 GB, then 1 Mbps",
              "No limit stated; counts toward the 3 GB",
              getProvider("airalo").network,
              <a key="l" href={AIRALO_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>,
            ],
            [
              `${klookEsim.name} (unlimited tier)`,
              "By date on Klook",
              "By date on Klook",
              "10 GB, then 128 kbps",
              "Allowed",
              "SoftBank 5G",
              <KlookLink key="l" href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Klook →</KlookLink>,
            ],
          ]}
          note={
            <>
              Last checked: Japan Wireless on its plan page, {RECHECKED}; Simbye, Sakura Mobile and Airalo unlimited list
              prices in the daily price feed ({FEED_CHECKED}; Simbye&apos;s code {SIMBYE_DISCOUNT_CODE} takes{" "}
              {SIMBYE_DISCOUNT_PERCENT}% off); their speed and hotspot terms as re-read on their own sites on 5 Dec 2026.
              Klook eSIM prices change by date and currency, so none is shown; its terms are from the listing.
              Sakura Mobile is also the one with a Japanese phone number (Voice + Data) — see the{" "}
              <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>Sakura Mobile review</Link>; all
              seven main Japan eSIMs are in{" "}
              <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan</Link>. Sakura
              Mobile against Japan Wireless at 7 and 14 days, side by side, is in the{" "}
              <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>Sakura Mobile eSIM review</Link>.
            </>
          }
        />
        <EsimPriceCtas placement="jw-esim-review-compare" lead="Cheaper with a daily cap, or booked with the rest of your trip:" />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="jw-esim-review-compare-more">
          <a href={SAKURA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Check Sakura Mobile eSIM →
          </a>
          <a href={AIRALO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Check Airalo Unlimited →
          </a>
        </div>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Verdict</span>
        <h2 className={styles.sectionTitle}>Who Should Buy the Japan Wireless eSIM?</h2>
        <p className={styles.bodyText}>
          Buy 5G Unlimited if you will use a lot of data on your own phone — streaming, video calls, photo backups — and
          want no daily speed drop, with support you can phone in Japan and a pocket WiFi as a fallback. Choose Simbye if
          2 GB a day at full speed is enough and price matters most, Airalo if the hotspot matters more than the phone,
          Sakura Mobile if you need a Japanese phone number, and Klook eSIM if you book the rest of the trip on Klook. If
          maps and messaging are all you need, a fixed 5–10 GB plan costs less: prices in the{" "}
          <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link>{" "}
          ranking, and every provider&apos;s price per GB and per day in{" "}
          <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>Japan eSIM cost</Link>.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }} data-placement="jw-esim-review-bottom">
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta}>
            See Japan Wireless eSIM plans — {usd(U7.usd)} / 7 days →
          </a>
        </div>
        <JwCouponNote product="esim" />
      </section>
    </SilkroamGuideLayout>
  );
}
