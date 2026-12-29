import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import JapanWirelessPick from "../../../components/JapanWirelessPick";
import KlookLink from "../../../components/KlookLink";
import { pocketWifi, specsCheckedAt } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  JW_CHECKED,
  JW_DELIVERY_FEE,
  JW_MAX_DEVICES,
  JW_PRICES,
  JW_REL,
  jwOrderUrl,
  jwPocketWifiUrl,
  jwPrice,
  JW_ESIM_PLANS_URL,
  JW_ESIM_SRC,
  JW_ESIM_5G_UNLIMITED,
  JW_ESIM_4G_UNLIMITED,
  JW_ESIM_5G_FIXED,
  JW_ESIM_4G_FIXED,
  jwEsim5g,
} from "../../../lib/japan-wireless";
import { PARTNERS } from "../../../lib/partners";
import JwCouponNote from "../../../components/JwCouponNote";

/**
 * A46 (9 Dec 2026): "japan wireless review", "japan wireless pocket wifi". Japan Wireless is the
 * site's pocket WiFi affiliate (10%, via=masaru); it is the main button, with Sakura Mobile and
 * the two Klook rentals kept below it as the comparison.
 *
 * Facts: japan-wireless.com read 9 Dec 2026 (home, /en/pocket-wifi, /en/pocket-wifi/faq,
 * /en/how-to-rent, and the price call its order page makes) — see lib/japan-wireless.ts.
 * Sakura Mobile figures are the ones best-pocket-wifi-japan prints (its price simulator,
 * pricing3.1.js, read 2026-12-07). Klook rental prices are not shown (site rule: Klook prices
 * are per locale and drift; Klook product pages answer automated reads with HTTP 403).
 */
const ROUTE = "/guides/esim/japan-wireless-review";
// jtk-20261219-C01: first title change — "is japan wireless legit" and the JTK10 reader code up front.
// Totals and the JTK10 discount re-read on /api/booking-info (airport pickup, 1 router) on 19 Dec 2026:
// 7 days ¥9,960 → ¥9,014 with JTK10, 14 days ¥13,623 → ¥12,311 (10% off the rental, not the ¥500 fee).
const TITLE = "Japan Wireless Review 2026: Legit? Prices & JTK10 Code";
const DESCRIPTION =
  "Japan Wireless review: a legit Tokyo pocket WiFi rental, ¥9,960 for 7 days or ¥9,014 with code JTK10, no daily cap, airport pickup and post-box return.";
// jtk-20261229-R05: totals re-read on /api/booking-info on 29 Dec 2026 (unchanged, with and without JTK10);
// eSIM US$ list, the order steps (/en/how-to-rent) and the on-site rating read the same day (.r05-1229tmp).
const CHECKED_TODAY = "2026-12-29";
/** On-site review figures shown on japan-wireless.com (its own "Verified Purchase" reviews), read 29 Dec 2026. */
const RATING = "4.93";
const RATING_WIFI_COUNT = "26,389";
const RATING_ALL_COUNT = "28,878";
/** The ¥1,100 per-device fee once the router has shipped (how-to-rent, Step 2). */
const CANCEL_FEE = 1100;
const JW_ESIM_ROWS: { plan: string; data: string; usd: number }[] = [
  ...[3, 5, 7, 10, 14, 30].map((d) => ({
    plan: `5G Unlimited, ${d} days`,
    data: "No daily cutoff (KDDI)",
    usd: JW_ESIM_5G_UNLIMITED.find((p) => p.days === d)?.usd ?? 0,
  })),
  ...[7, 14].map((d) => ({
    plan: `4G LTE Unlimited, ${d} days`,
    data: "3GB a day at high speed (NTT Docomo)",
    usd: JW_ESIM_4G_UNLIMITED.find((p) => p.days === d)?.usd ?? 0,
  })),
  { plan: "5G Fixed, 7 days", data: "21GB (KDDI)", usd: JW_ESIM_5G_FIXED.find((p) => p.days === 7)?.usd ?? 0 },
  { plan: "4G LTE Fixed, 7 days", data: "5GB (NTT Docomo)", usd: JW_ESIM_4G_FIXED.find((p) => p.days === 7 && p.gb === 5)?.usd ?? 0 },
  { plan: "4G LTE Fixed, 15 days", data: "10GB (NTT Docomo)", usd: JW_ESIM_4G_FIXED.find((p) => p.days === 15 && p.gb === 10)?.usd ?? 0 },
];

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const W7 = jwPrice(7);
const W14 = jwPrice(14);
const COUPON = PARTNERS.japanwireless.coupon;
const COUPON_PCT = PARTNERS.japanwireless.couponPercent;
/** The booking-info total with the reader code: the % comes off the rental, not the delivery fee. */
const withCoupon = (total: number) => Math.round((total - JW_DELIVERY_FEE) * (1 - COUPON_PCT / 100)) + JW_DELIVERY_FEE;
const W7C = withCoupon(W7);
const W14C = withCoupon(W14);
const JW_URL = jwPocketWifiUrl("en");
const JW_ORDER = jwOrderUrl("en");

/** Sakura Mobile travel pocket WiFi, tax included, from its price simulator (read 2026-12-07). */
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_REL = "sponsored noopener noreferrer nofollow";
const SAKURA_CHECKED = "2026-12-07";
const SAKURA_7 = 8558;
const SAKURA_14 = 11616;

const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");

const JW_SRC = {
  wifi: "https://www.japan-wireless.com/en/pocket-wifi",
  faq: "https://www.japan-wireless.com/en/pocket-wifi/faq",
  rent: "https://www.japan-wireless.com/en/how-to-rent",
};

const faq: FaqItem[] = [
  {
    q: "Is Japan Wireless legit?",
    a: `Yes. Japan Wireless is a Tokyo-based rental service run since 2012 by Inbound Platform Corp., a company listed on the Tokyo Stock Exchange (code 5587), as its own site states. Its pocket WiFi page shows a ${RATING} out of 5 rating from ${RATING_WIFI_COUNT} reviews collected on its own site (checked ${CHECKED_TODAY}). Orders are collected at counters at six airports (Narita, Haneda, Kansai, Chubu Centrair, Fukuoka, New Chitose) or delivered to a hotel, and returned in a prepaid envelope through any Japanese post box by noon the day after the rental ends.`,
  },
  {
    q: "How much is Japan Wireless pocket WiFi?",
    a: `For one router with airport pickup, tax and the ¥${JW_DELIVERY_FEE} delivery fee included: ${JW_PRICES.map((p) => `${p.days} days ${yen(p.yen)}`).join(", ")} (its order page, checked ${CHECKED_TODAY}). The price is per router, so four people sharing a week pay ${yen(Math.round(W7 / 4))} each. Rentals of three months or more are on a separate Long Term plan, from US$1.41 a day.`,
  },
  {
    q: "Is there a Japan Wireless coupon code?",
    a: `Yes: reader code ${COUPON} takes ${COUPON_PCT}% off the rental on Japan Wireless pocket WiFi and its eSIM. Entered on the order page, it brings 7 days with airport pickup from ${yen(W7)} to ${yen(W7C)} and 14 days from ${yen(W14)} to ${yen(W14C)}; the ¥${JW_DELIVERY_FEE} delivery fee is not discounted (order page, checked ${CHECKED_TODAY}).`,
  },
  {
    q: "What eSIM plans does Japan Wireless have?",
    a: `Three kinds: 5G Unlimited on KDDI with no daily cutoff (2–20, 25 and 30 days; 7 days US$${jwEsim5g(7)?.usd.toFixed(2)}), 4G LTE Unlimited on NTT Docomo with 3GB a day at high speed (1–30 days), and fixed-data plans from 1GB to 50GB. They are data only, delivered as a QR code right after purchase, and code ${COUPON} takes ${COUPON_PCT}% off them too (plan page, checked ${CHECKED_TODAY}).`,
  },
  {
    q: "How do I order and return Japan Wireless pocket WiFi?",
    a: `Online: choose the plan and dates, choose airport pickup, hotel delivery or a home or office address, enter your details and any coupon code, then pay by card, PayPal, Apple Pay or Google Pay and keep the confirmation email. To return it, put the router in the prepaid envelope and drop it in any post box or post office in Japan by noon the day after the rental ends — at the airport, before security, as the counters do not take returns. Cancelling at least 3 days before the start is refunded in full if the router has not shipped; after shipment it costs ¥${CANCEL_FEE.toLocaleString("en-US")} per device.`,
  },
];

const related = [
  { href: "/guides/esim/japan-wireless-esim-review", label: "Japan Wireless eSIM Plans & Review 2026: 10% Off JTK10" },
  { href: "/guides/esim/japan-wireless-vs-ninja-wifi", label: "Japan Wireless vs Ninja WiFi: ¥9,960 vs ¥13,860 for 7 Days" },
  { href: "/guides/esim/best-pocket-wifi-japan", label: "Pocket WiFi Japan 2026: WiFi Rental from ¥830/Day Compared" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", label: "eSIM vs Pocket WiFi in Japan (2026): Cost per Day Compared" },
  { href: "/guides/esim/sakura-mobile-review", label: "Sakura Mobile Review 2026: eSIM & SIM Card Prices, Legit?" },
  { href: "/guides/esim/japan-esim-family-group", label: "Japan eSIM for Family & Group Travel (2026): Cost Per Head" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanWirelessReviewPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan Wireless Review"
      eyebrow={`Prices read ${CHECKED_TODAY}`}
      subtitle="What Japan Wireless pocket WiFi costs for 5 to 14 days, how unlimited its data is, where you collect it and how it goes back — and how it compares with Sakura Mobile and the Klook rentals."
      badges={[`7 days ${yen(W7)} incl. delivery`, `Up to ${JW_MAX_DEVICES} devices`, "No daily data cap"]}
      faq={faq}
      related={related}
      updated={updated}
      disclosure={
        <>
          Japan Wireless, Sakura Mobile and Klook are affiliate partners of this site. We earn a commission if you book
          through the links on this page, at no extra cost to you. This review is written from each company&apos;s
          published prices and terms, not from a rental of our own.
        </>
      }
    >
      <div className={styles.verdictBox} data-placement="jw-review-answer">
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>The short answer</span>
        </div>
        <div className={styles.verdictBody}>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>
              Yes, Japan Wireless is legit: a Tokyo pocket WiFi rental run by Inbound Platform Corp. (Tokyo Stock
              Exchange, code 5587), at {yen(W7)} for 7 days with airport pickup, or {yen(W7C)} with reader code{" "}
              {COUPON} ({COUPON_PCT}% off the rental), tax and the ¥{JW_DELIVERY_FEE} delivery fee included.
            </strong>{" "}
            Two weeks cost {yen(W14)} ({yen(W14C)} with the code), and its pocket WiFi page shows {RATING} out of 5 from{" "}
            {RATING_WIFI_COUNT} reviews collected on its own site. You collect it at a counter at one of six airports — Narita, Haneda, Kansai, Chubu Centrair, Fukuoka or New
            Chitose — or have it delivered to your hotel, and return it in the prepaid envelope through any post box in
            Japan by noon the day after the rental ends. It states no daily cap and no fair-usage policy and connects up
            to {JW_MAX_DEVICES} devices; Sakura Mobile is cheaper for a week ({yen(SAKURA_7)}) but guarantees full speed
            only for the first 10GB a day. Japan Wireless figures read on japan-wireless.com on {CHECKED_TODAY}.
          </p>
          {/* R05 (29 Dec 2026): the only affiliate element above the first H2; the eSIM button moved under the eSIM plans section. */}
          <JapanWirelessPick placement="jw-review-answer" />
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Prices</span>
        <h2 className={styles.sectionTitle}>How Much Is Japan Wireless Pocket WiFi?</h2>
        <p className={styles.bodyText}>
          A week is {yen(W7)} and two weeks {yen(W14)} for one router, tax and the ¥{JW_DELIVERY_FEE} delivery fee
          included. The price does not change with the number of people, so the per-person cost falls as the group grows.
        </p>
        <SilkTable
          head={["Rental", "Total (1 router)", `With ${COUPON}`, "Per day", "Per person, 2 sharing", "Per person, 4 sharing", ""]}
          rows={JW_PRICES.map((p) => [
            `${p.days} days`,
            <strong key="t">{yen(p.yen)}</strong>,
            yen(withCoupon(p.yen)),
            yen(Math.round(p.yen / p.days)),
            yen(Math.round(p.yen / 2)),
            yen(Math.round(p.yen / 4)),
            <a key="l" href={JW_ORDER} className={styles.tdLink} target="_blank" rel={JW_REL}>Book →</a>,
          ])}
          note={
            <>
              Last checked: {CHECKED_TODAY}. Totals are what Japan Wireless&apos;s own order page quotes for one router with
              airport pickup, tax and the ¥{JW_DELIVERY_FEE} delivery fee included, without the optional device
              protection; the {COUPON} column is the same quote with the code entered ({COUPON_PCT}% off the rental, 5 and
              10 days worked out the same way). Per-day and per-person figures are those totals divided. Rentals of three
              months or more are on its Long Term plan, from US$1.41 a day (
              <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com/en/pocket-wifi</a>).
            </>
          }
        />
      </section>

      <section className={styles.bodySection} id="how-to-order">
        <span className={styles.sectionLabel}>Order</span>
        <h2 className={styles.sectionTitle}>How Do You Order Japan Wireless Pocket WiFi?</h2>
        <p className={styles.bodyText}>
          Online, in five steps, as Japan Wireless sets them out on its how-to-rent page:
        </p>
        <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
          <li>
            <strong>Choose the plan and dates.</strong> Rental days are counted by the calendar day: the pickup day counts
            even if you collect in the evening, and the router is due back by noon the day after the last day.
          </li>
          <li>
            <strong>Choose where to receive it.</strong> An airport counter (Narita, Haneda, Kansai, Chubu Centrair,
            Fukuoka, New Chitose), your hotel (name and check-in date) or a home or office address in Japan — not an Airbnb.
          </li>
          <li>
            <strong>Enter your details, the coupon and pay.</strong> Type {COUPON} in the &ldquo;Coupon Code&rdquo; field
            and press Apply before paying ({COUPON_PCT}% off the rental; coupons do not cover add-ons or device
            protection). Visa, Mastercard, American Express, PayPal, Apple Pay and Google Pay are accepted; the booking is
            confirmed once payment goes through.
          </li>
          <li>
            <strong>Keep the confirmation email</strong> — it carries the pickup or delivery instructions (check the spam
            folder if it does not arrive).
          </li>
          <li>
            <strong>Pick it up, then post it back.</strong> The package holds the router, a power bank, a USB cable and
            plug, the prepaid return envelope and a pouch; the envelope goes into any post box in Japan when the rental
            ends.
          </li>
        </ol>
        <p className={styles.bodyText}>
          Changing your mind: cancel at least 3 days before the start and the rental is refunded in full if the router
          has not shipped; once it has shipped, cancelling costs ¥{CANCEL_FEE.toLocaleString("en-US")} per device (
          <a href={JW_SRC.rent} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">how to rent</a>,
          read {CHECKED_TODAY}). The order page itself is{" "}
          <a href={JW_ORDER} className={tools.inlineLink} target="_blank" rel={JW_REL}>japan-wireless.com/en/product/order</a>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Data</span>
        <h2 className={styles.sectionTitle}>Is Japan Wireless Pocket WiFi Really Unlimited?</h2>
        <p className={styles.bodyText}>
          By its own terms, yes: no daily cap, no fair-usage policy and no speed throttling applied by the company, and it
          says it will make good the rental if policy-based throttling ever happens. That is the difference from most
          &ldquo;unlimited&rdquo; routers — Sakura Mobile guarantees high speed for 10GB a day and may slow the router
          above that, and Ninja WiFi says its unlimited plans may be paused above 15GB in a day. With four people streaming
          on one router, a daily threshold is reached quickly; with Japan Wireless there is none. Ordinary network
          congestion can still slow any mobile connection, which Japan Wireless also notes (
          <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">pocket WiFi page and FAQ</a>,
          read {JW_CHECKED}).
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Pickup and return</span>
        <h2 className={styles.sectionTitle}>Where Do You Pick Up and Return Japan Wireless WiFi?</h2>
        <p className={styles.bodyText}>
          <strong>Airport counters:</strong> Narita Terminals 1 and 2 (JAL ABC counters), Haneda Terminal 3, Kansai
          Terminal 1 (n・e・s・t counter), New Chitose (JTB counter) and Fukuoka International Terminal; at Chubu
          Centrair through the airport post office. The counters are outside customs, so you cannot
          collect during a connecting flight.
        </p>
        <p className={styles.bodyText}>
          <strong>Hotel delivery:</strong> the package usually arrives the day before check-in, under the name on the hotel
          booking. Ordered by 10:00, same-day delivery is possible to hotels in Tokyo and the surrounding prefectures; other
          areas take at least a day, and Kyushu, Okinawa and Hokkaido 2–3 days. Post offices and homes are possible too;
          Airbnb is not.
        </p>
        <p className={styles.bodyText}>
          <strong>Return:</strong> the prepaid envelope goes into any post box or post office in Japan by noon the day
          after the rental ends — at the airport, before security. A late return is charged. Source:{" "}
          <a href={JW_SRC.rent} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">how to rent</a>{" "}
          and{" "}
          <a href={JW_SRC.faq} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">pocket WiFi FAQ</a>,
          read {JW_CHECKED}.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Groups</span>
        <h2 className={styles.sectionTitle}>Is Japan Wireless Good for Families and Groups?</h2>
        <p className={styles.bodyText}>
          It is the use Japan Wireless itself recommends its router for. Up to {JW_MAX_DEVICES} devices connect at once —
          enough for four people with a phone each and a tablet or laptop between them — and with no daily threshold the
          router does not slow down because the group used it heavily. The battery is rated at around 8–10 hours, shorter
          than Sakura Mobile&apos;s 20, so keep the free power bank in the bag. The catch of any router applies: when the
          group splits up, whoever does not carry it is offline. A couple with eSIM phones usually pays less with an eSIM
          each — see{" "}
          <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={tools.inlineLink}>pocket WiFi vs eSIM</Link>. For a
          group, the{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi Japan price</Link>{" "}
          of each rental company, with its device limit and pickup counters, is compared side by side, and 1-, 2- and
          3-month totals against Sakura Mobile are under{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan#long-term" className={tools.inlineLink}>long-term pocket WiFi</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Extras</span>
        <h2 className={styles.sectionTitle}>What Else Comes With a Japan Wireless Rental?</h2>
        <p className={styles.bodyText}>
          A free power bank and the prepaid return envelope. If the router fails, Japan Wireless says it sends a
          replacement the same day free of charge. Without device protection, a lost or damaged router costs ¥40,000;
          the optional Regular protection lowers that to ¥8,000 and Gold to ¥0, each for a daily fee. It also offers a
          price match within 48 hours of booking against a comparable router with truly unlimited data and a power bank (
          <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com</a>,
          read {JW_CHECKED}).
        </p>
      </section>

      <section className={styles.bodySection} id="reviews">
        <span className={styles.sectionLabel}>Reviews</span>
        <h2 className={styles.sectionTitle}>What Do Japan Wireless Reviews Say?</h2>
        <p className={styles.bodyText}>
          On {CHECKED_TODAY} its pocket WiFi page showed a rating of {RATING} out of 5 from {RATING_WIFI_COUNT} reviews,
          and its home page {RATING} from {RATING_ALL_COUNT} across pocket WiFi, eSIM and SIM cards. These are reviews it
          collects on its own site, each marked &ldquo;Verified Purchase&rdquo;; the most recent ones on the page praise the
          pickup and post-box return (&ldquo;Very easy pick up and drop off procedures&rdquo;). Read them as the
          company&apos;s own showcase rather than an independent score, and weigh them against the published terms above:
          the post-only return and the ¥40,000 charge for a lost router without device protection (
          <a href={JW_SRC.wifi} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com/en/pocket-wifi</a>).
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>Japan Wireless vs Sakura Mobile vs Klook WiFi</h2>
        <SilkTable
          head={["Rental", "7 days", "14 days", "Data", "Devices", "Return", ""]}
          rows={[
            [
              "Japan Wireless",
              <strong key="7">{`${yen(W7)} incl. delivery`}</strong>,
              `${yen(W14)} incl. delivery`,
              "Unlimited, no daily cap or fair-usage policy",
              `${JW_MAX_DEVICES}`,
              "Post box by noon the next day",
              <a key="l" href={JW_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Japan Wireless →</a>,
            ],
            [
              "Sakura Mobile",
              yen(SAKURA_7),
              yen(SAKURA_14),
              "Unlimited; 10GB a day guaranteed at high speed",
              "15",
              "Post box by midnight on the last day",
              <a key="l" href={SAKURA_URL} className={styles.tdLink} target="_blank" rel={SAKURA_REL}>Sakura Mobile →</a>,
            ],
            [
              `${AIRPORT.name} (Klook)`,
              "On the Klook listing",
              "On the Klook listing",
              `${AIRPORT.data}, ${AIRPORT.network}`,
              `${AIRPORT.maxDevices}`,
              AIRPORT.returnBy,
              <KlookLink key="l" href={AIRPORT.affiliateUrl} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow">Klook →</KlookLink>,
            ],
            [
              `${HOTEL.name} (Klook)`,
              "On the Klook listing",
              "On the Klook listing",
              `${HOTEL.data}, ${HOTEL.network}`,
              `${HOTEL.maxDevices}`,
              HOTEL.returnBy,
              <KlookLink key="l" href={HOTEL.affiliateUrl} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow">Klook →</KlookLink>,
            ],
          ]}
          note={
            <>
              Japan Wireless: its own site, {JW_CHECKED}. Sakura Mobile: tax-included totals from its price simulator,{" "}
              {SAKURA_CHECKED}. Klook rows: what the Klook listings state (read {specsCheckedAt}); Klook rental prices change
              by date and currency, so they are not shown. Counters, hours and the per-day price of each company are on the{" "}
              <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi Japan comparison</Link>.
            </>
          }
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <a href={JW_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-review-compare">
            Book Japan Wireless →
          </a>
          <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} className={styles.pickCta}>
            Check Sakura Mobile pocket WiFi →
          </a>
          <KlookLink href={AIRPORT.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Book Klook WiFi: airport pickup →
          </KlookLink>
          <KlookLink href={HOTEL.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Book Klook WiFi: hotel delivery →
          </KlookLink>
        </div>
      </section>

      <section className={styles.comparisonSection} id="esim-plans">
        <span className={styles.sectionLabel}>eSIM</span>
        <h2 className={styles.sectionTitle}>What Are the Japan Wireless eSIM Plans?</h2>
        <p className={styles.bodyText}>
          Japan Wireless also sells a data-only eSIM in three kinds: 5G Unlimited on KDDI with no daily cutoff, 4G LTE
          Unlimited on NTT Docomo with 3GB a day at high speed, and fixed-data plans from 1GB to 50GB. A week of 5G
          Unlimited is US${jwEsim5g(7)?.usd.toFixed(2)}, about a third of the {yen(W7)} router — but it covers one phone,
          where the router covers {JW_MAX_DEVICES} devices. The QR code arrives straight after purchase and {COUPON} takes{" "}
          {COUPON_PCT}% off here too.
        </p>
        <SilkTable
          head={["Plan", "Data", "Price (US$)"]}
          rows={JW_ESIM_ROWS.map((r) => [r.plan, r.data, <strong key="p">{`US$${r.usd.toFixed(2)}`}</strong>])}
          note={
            <>
              Last checked: {CHECKED_TODAY}. US-dollar prices as listed on the{" "}
              <a href={JW_ESIM_SRC} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">Japan Wireless eSIM plan page</a>{" "}
              (the yen price it shows follows the day&apos;s exchange rate), before the {COUPON} discount. 5G Unlimited is
              sold for 2–20, 25 and 30 days and 4G LTE Unlimited for 1–30 days; a selection is shown. Every length, the
              hotspot limit and the refund terms are in{" "}
              <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM plans</Link>.
            </>
          }
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="jw-review-esim-plans">
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta}>
            Japan Wireless eSIM: 5G unlimited, US${jwEsim5g(7)?.usd.toFixed(2)} for 7 days →
          </a>
          <JwCouponNote product="esim" inline />
        </div>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Verdict</span>
        <h2 className={styles.sectionTitle}>Who Should Rent Japan Wireless?</h2>
        <p className={styles.bodyText}>
          Rent it if three or more people, or several laptops and tablets, will share one connection and you do not want to
          think about a daily data limit. Choose Sakura Mobile if you want the lowest price for a week and up to 15
          devices, and are fine with full speed for the first 10GB a day; choose a Klook rental if you already book the rest
          of the trip on Klook. Weighing it against Ninja WiFi&apos;s airport counters? The{" "}
          <Link href="/guides/esim/japan-wireless-vs-ninja-wifi" className={tools.inlineLink}>Japan Wireless vs Ninja WiFi</Link>{" "}
          comparison sets 7- and 14-day prices, data limits and returns side by side. Travelling alone with an eSIM phone? An eSIM is simpler and cheaper — the{" "}
          <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan</Link> comparison has
          today&apos;s prices.
        </p>
      </section>
    </SilkroamGuideLayout>
  );
}
