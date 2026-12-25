import Head from "next/head";
import Link from "next/link";
import StarRating from "../../../components/StarRating";
import styles from "../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../styles/SIMCardCard.module.css";
import KlookLink from "../../../components/KlookLink";
import { cheapestUnlimited, formatUsd, pricesCheckedLabel } from "../../../lib/esim-prices";
import { pocketWifi, pocketWifis, specsCheckedAt } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import {
  JW_ESIM_PLANS_URL,
  JW_ESIM_READ_1216,
  JW_REL,
  JW_MAX_DEVICES,
  jwEsim5g,
  jwEsimLabel,
  jwPocketWifiUrl,
  jwPrice,
} from "../../../lib/japan-wireless";
import JapanWirelessPick from "../../../components/JapanWirelessPick";
import JwCouponNote from "../../../components/JwCouponNote";
import { pageTag } from "../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, simbyeTrackedUrl } from "../../../lib/simbye";

// Rental specs for the two Klook products come from lib/pocket-wifi.ts (what each Klook
// listing states). Klook rental prices are deliberately NOT shown on this page (site rule
// since 2026-11: Klook prices are per-locale and drift) — only prices printed on a
// company's own site are, with the date they were read. eSIM prices come from
// data/esim-prices.json. "Router or eSIM" in depth belongs to pocket-wifi-vs-esim-japan;
// this page answers it in one short section (#esim-instead, the page's only eSIM CTA) and
// links there with the "eSIM vs pocket WiFi in Japan" anchor. The two-company head-to-head
// belongs to japan-wireless-vs-ninja-wifi (W21: linked from #compare with the
// "Japan Wireless vs Ninja WiFi" anchor); this page keeps the all-company comparison.
const ROUTE = "/guides/esim/best-pocket-wifi-japan";
const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const pricesCheckedAt = pricesCheckedLabel();
/** Simbye's cheapest unlimited plan of at least 7 days (list and code price from the daily feed). */
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

// Sakura Mobile is its own affiliate programme (10%), not Klook's.
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_REL = "sponsored noopener noreferrer nofollow";

/**
 * Date the official rental pages below were read (Sakura Mobile, Japan Wireless, Ninja WiFi).
 * 2026-12-07: Sakura Mobile's price simulator (pricing3.1.js?20261202, unchanged) and its
 * pickup-return page (counter names, floors, hours); Japan Wireless's /en/pocket-wifi page
 * and the price call its order page makes (/api/booking-info, airport pickup, tax included:
 * 5 days ¥8,068, 7 days ¥9,960, 14 days ¥13,623, each including a ¥500 delivery fee — the
 * 14-day figure is the US$88.17 its pocket WiFi page prints) and its how-to-rent counter list;
 * Ninja WiFi through the search index of ninjawifi.com (site returns 403).
 */
const OFFICIAL_CHECKED = "2026-12-07";
const SAKURA_PICKUP_SRC = "https://www.sakuramobile.jp/travel/pickup-return/";
const JW_PICKUP_SRC = "https://www.japan-wireless.com/en/how-to-rent";
const SAKURA_SRC = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_FUP_SRC =
  "https://support.sakuramobile.jp/hc/en-us/articles/29139634752921--Travel-Pocket-WiFi-I-am-confused-about-unlimited-data-What-does-unlimited-data-service-mean";
const JW_RATES_SRC = "https://www.japan-wireless.com/en/pocket-wifi";
/**
 * Ninja WiFi's own site refuses automated page loads (HTTP 403), so its plan and pickup
 * pages were read through the search index of ninjawifi.com (2026-11-27, re-read
 * 2026-12-04): Infinite Unlimited (SoftBank) ¥1,980 a day tax included, 10GB-a-day plan
 * ¥1,320, 5G unlimited (docomo) ¥2,200; "unlimited plans" may be suspended temporarily
 * above 15GB a day (home page); counter pickup free. Airport counter page (12/4): Narita
 * Terminal 1 06:30–21:30, Terminal 2 07:00–21:00; Haneda Terminal 3 06:30–23:00 (2F);
 * Kansai Terminal 1 06:30–22:30 with a return box. Re-read through the index 2026-12-07:
 * same price and counter hours.
 */
const NINJA_CHECKED = "2026-12-07";
const NINJA_PLAN_SRC = "https://ninjawifi.com/en/plan";
const NINJA_HOME_SRC = "https://ninjawifi.com/en";
const NINJA_PICKUP_SRC = "https://ninjawifi.com/en/receive/airport.html";

/**
 * Sakura Mobile travel pocket WiFi, as sakuramobile.jp/travel/wifi/ priced it on
 * 2026-11-27 and again on 2026-12-04 and 2026-12-07 (unchanged; its price simulator, pricing3.1.js
 * ?20261202): the regular prices ¥7,500 / ¥9,900 /
 * ¥18,300 are now struck through and the long-term discount brings 5 days to ¥6,380, 7
 * days to ¥7,780 and 14 days to ¥10,560 before tax. `yen` below is the tax-included
 * figure the page prints beside each. Unlimited data on docomo 4G/LTE, up to 15
 * connections, 20-hour battery, pickup at the counters at Narita (Terminal 1 South Wing
 * and Terminal 2), Haneda (Terminals 2 and 3), Kansai (Terminal 1) or Fukuoka airport —
 * New Chitose and Chubu via the post office inside the airport — or delivery to a hotel,
 * home or post office, return by prepaid envelope in any Japan Post box by midnight on
 * the return date. JPY only.
 */
const SAKURA_PRICES: { days: number; yen: number; regular: number }[] = [
  { days: 5, yen: 7018, regular: 7500 },
  { days: 7, yen: 8558, regular: 9900 },
  { days: 14, yen: 11616, regular: 18300 },
];
/**
 * W21 (jtk-20261221-21): every short-term figure above and below was re-read on 2026-12-21
 * (Sakura Mobile pricing3.1.js?20261202, same totals; Japan Wireless /api/booking-info for an
 * airport pickup from 10 Jan 2027, same totals as lib/japan-wireless.ts) and the long-term
 * lengths were added from the same two sources (script .w1221-21tmp/jw.mjs, sakura3.mjs).
 * Sakura Mobile, tax included after its long-term discount: 30 days ¥18,579 (regular ¥37,500
 * before tax), 60 days ¥24,189 (¥73,500), 90 days ¥29,689 (¥109,500). Japan Wireless, tax and
 * the ¥500 delivery fee included: 30 days ¥22,016, 60 days ¥35,216, 90 days ¥48,416; with
 * coupon JTK10 (10% off the rental, not the delivery fee) 7 days ¥9,014, 14 days ¥12,311,
 * 30 days ¥19,865, 60 days ¥31,745, 90 days ¥43,625.
 */
const PRICES_CHECKED = "2026-12-21";
const SAKURA_LONG: { days: number; yen: number }[] = [
  { days: 30, yen: 18579 },
  { days: 60, yen: 24189 },
  { days: 90, yen: 29689 },
];
/**
 * Japan Wireless has two pocket WiFi plans (/en/pocket-wifi, 2026-12-21): Short Term "Up to 30
 * days" (from US$4.61 a day) and Long Term "3 months and over" (from US$1.41 a day). So 1 month
 * is the short-term plan (¥22,016 with delivery, ¥19,865 with JTK10) and 2 months is not sold as
 * one plan. The Long Term plan's order page (product_id=22, "Super Long Plan (Premium Wi-Fi)")
 * lists 3 months ¥19,800 (¥6,600/month), 6 months ¥36,000 (¥6,000/month) and one year ¥66,960
 * (¥5,580/month), tax included; its price call quotes ¥19,800 for 3 months with or without
 * JTK10, so no coupon price is written for it. The order page does not state a daily data limit
 * for the Long Term router, so none is written.
 */
const JW_LONG = { m1: 22016, m1Coupon: 19865, m3: 19800, m3Month: 6600, m6: 36000, y1: 66960 };
const JW_LONG_SRC = "https://www.japan-wireless.com/en/product/order?product_id=22&num_of_month=3";
/** Japan Wireless with JTK10 (booking-info coupon_code=JTK10, 2026-12-21). */
const JW_COUPON: Record<number, number> = { 5: 7312, 7: 9014, 14: 12311 };
/**
 * Sakura Mobile travel eSIM, /travel/esim/ "Popular Japan Travel eSIM Price Plans" table,
 * read 2026-12-21: 3GB/day eSIM 30 days ¥9,900, 60 days ¥18,150, 90 days ¥26,400 tax
 * included; the Unlimited eSIM is ¥14,575 for 30 days and is sold up to 31 days only.
 */
const SAKURA_ESIM_SRC = "https://www.sakuramobile.jp/travel/esim/";
const SAKURA_ESIM_3GB = { 30: 9900, 60: 18150, 90: 26400 } as Record<number, number>;
const SAKURA_ESIM_UNL_30 = 14575;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const perDay = (p: { days: number; yen: number }) => yen(Math.round(p.yen / p.days));
const SAKURA_7 = yen(SAKURA_PRICES[1].yen);
const SAKURA_14 = yen(SAKURA_PRICES[2].yen);
/** Sakura Mobile per-day cost on its 14-day rental (its own total ÷ 14) — the "from ¥830" in the title. */
const SAKURA_DAY_LOW = perDay(SAKURA_PRICES[2]);
const NINJA_DAY = yen(1980);
/**
 * Japan Wireless: site headline (short-term plan) and its own airport-pickup totals, tax and
 * ¥500 delivery included (lib/japan-wireless.ts; unchanged when re-read 2026-12-21).
 * A46 (9 Dec 2026): Japan Wireless is the site's affiliate; from 14 Dec 2026 pocket WiFi pays
 * 20% and reader coupon JTK10 takes 10% off (lib/partners.ts). W21 (21 Dec 2026): it is the
 * main CTA under the lead answer and under the price table, with Klook WiFi beside it.
 */
const JW_FROM = "US$4.61";
const JW_PRICES = [5, 7, 14].map((days) => ({ days, yen: jwPrice(days) }));
const JW_7 = yen(JW_PRICES[1].yen);
const JW_14 = yen(JW_PRICES[2].yen);
const JW_URL = jwPocketWifiUrl("en");
const NINJA_7 = yen(1980 * 7);
const TAG = pageTag(ROUTE);

/**
 * The main buttons (W21): Japan Wireless first (pocket WiFi 20%, reader coupon JTK10 shown
 * under it), Klook WiFi airport pickup beside it. `placement` goes on the Japan Wireless link
 * (data-placement → affiliate_click) so the two positions have their own GA4 line.
 */
// F03 (25 Dec 2026): `single` = the opening's one CTA (Japan Wireless only); the Klook airport
// button stays in the row under the price table.
function RentalCtaRow({ placement, single }: { placement: string; single?: boolean }) {
  return (
    <div style={{ margin: "1.25rem 0 1.5rem" }}>
      <div className={styles.pickCtaRow}>
        <a href={JW_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement={placement}>
          Book Japan Wireless: unlimited, no daily cap →
        </a>
        {!single && (
          <KlookLink href={AIRPORT.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Klook WiFi: airport pickup →
          </KlookLink>
        )}
      </div>
      <JwCouponNote />
    </div>
  );
}

/**
 * Main price table (W21: the former per-day table and the 5/7/14-day totals table merged into
 * one). Rental routers only — the companies whose own site gave a price on 2026-12-21 plus the
 * Klook hotel-delivery router (its Klook price is not shown, site rule). First row is the
 * conclusion: the cheapest 7- and 14-day totals. "—" = no official page states it.
 */
const ninjaTotal = (days: number) => `${yen(1980 * days)}*`;
const compareRows = [
  {
    name: "Japan Wireless (our pick)",
    verdict: `No daily cap at all · up to ${JW_MAX_DEVICES} devices · JTK10 = 10% off`,
    d5: yen(JW_PRICES[0].yen),
    d7: JW_7,
    d14: JW_14,
    day: `${perDay(JW_PRICES[1])} (7 days) · ${perDay(JW_PRICES[2])} (14 days)`,
    coupon: `${yen(JW_COUPON[7])} (7 days) · ${yen(JW_COUPON[14])} (14 days)`,
    data: `Unlimited, no daily cap, no fair-usage policy, no throttling · ${JW_MAX_DEVICES} devices · free power bank`,
    pickup: "Narita T1 & T2 · Haneda T3 · Kansai T1 (n・e・s・t counter)",
    hotel: "Yes (hotels, post offices, homes; no Airbnb)",
    ret: "Prepaid envelope in any post box by noon the day after the rental ends",
    href: JW_URL,
    kind: "jw" as const,
  },
  {
    name: "Sakura Mobile",
    verdict: "Cheapest at every length · 10GB a day at full speed",
    d5: yen(SAKURA_PRICES[0].yen),
    d7: SAKURA_7,
    d14: SAKURA_14,
    day: `${perDay(SAKURA_PRICES[1])} (7 days) · ${SAKURA_DAY_LOW} (14 days)`,
    coupon: "—",
    data: "Unlimited · docomo 4G/LTE · 10GB a day guaranteed at high speed · 15 devices",
    pickup: "Narita T1 South Wing & T2 · Haneda T2 & T3 · Kansai T1",
    hotel: "Yes (anywhere in Japan)",
    ret: "Prepaid envelope in any Japan Post box by midnight on the last day",
    href: SAKURA_URL,
    kind: "sakura" as const,
  },
  {
    name: `${AIRPORT.name} (also on Klook WiFi)`,
    verdict: "Airport counter pickup and return",
    d5: ninjaTotal(5),
    d7: ninjaTotal(7),
    d14: ninjaTotal(14),
    day: `${NINJA_DAY} (Infinite Unlimited)`,
    coupon: "—",
    data: `Unlimited · may be suspended temporarily above 15GB a day · ${AIRPORT.maxDevices} devices (Klook listing)`,
    pickup: "Narita T1 & T2 · Haneda T3 · Kansai T1 (return box)",
    hotel: "—",
    ret: `${AIRPORT.returnBy} (Kansai also has a return box)`,
    href: AIRPORT.affiliateUrl,
    kind: "klook" as const,
  },
  {
    name: `${HOTEL.name} (Klook WiFi)`,
    verdict: "Waiting at your hotel, posted back",
    d5: "—",
    d7: "—",
    d14: "—",
    day: "Price on the Klook listing (changes by date)",
    coupon: "—",
    data: `${HOTEL.data} · ${HOTEL.network} · ${HOTEL.maxDevices} devices`,
    pickup: "No",
    hotel: "Tokyo, Osaka, Nagoya, Fukuoka, Hokkaido",
    ret: HOTEL.returnBy,
    href: HOTEL.affiliateUrl,
    kind: "klook" as const,
  },
];

/**
 * Long-term rental (1–3 months), W21. Official totals read 2026-12-21; first row is the
 * conclusion (cheapest at each length). Ninja WiFi's plan page gives a day rate only and its
 * blog articles quote other long-stay rates, so no monthly total is written for it.
 */
const longRows = [
  {
    name: "Cheapest",
    m1: `${yen(SAKURA_LONG[0].yen)} (Sakura Mobile)`,
    m2: `${yen(SAKURA_LONG[1].yen)} (Sakura Mobile)`,
    m3: `${yen(JW_LONG.m3)} (Japan Wireless Long Term)`,
    cap: "—",
  },
  {
    name: "Japan Wireless",
    m1: `${yen(JW_LONG.m1)} incl. ¥500 delivery (${yen(JW_LONG.m1Coupon)} with JTK10)`,
    m2: "Not sold as one plan (Short Term ends at 30 days)",
    m3: `${yen(JW_LONG.m3)} on the Long Term plan (${yen(JW_LONG.m3Month)} a month)`,
    cap: "Short Term: no daily cap, no fair-usage policy · Long Term: not stated",
  },
  {
    name: "Sakura Mobile",
    m1: yen(SAKURA_LONG[0].yen),
    m2: yen(SAKURA_LONG[1].yen),
    m3: yen(SAKURA_LONG[2].yen),
    cap: "10GB a day at full speed, then slower until midnight",
  },
  {
    name: "Ninja WiFi",
    m1: "Not stated",
    m2: "Not stated",
    m3: "Not stated",
    cap: `${NINJA_DAY} a day on its plan page; may be suspended above 15GB a day`,
  },
];

/** Three-company head-to-head (W21). First row is the conclusion. */
const vsRows = [
  { name: "Japan Wireless", best: "Groups that stream or work all day: no daily cap", d7: `${JW_7} (${yen(JW_COUPON[7])} with JTK10)`, m1: `${yen(JW_LONG.m1)} (${yen(JW_LONG.m1Coupon)} with JTK10)`, cap: "None (Short Term plan)", devices: String(JW_MAX_DEVICES), ret: "Post box" },
  { name: "Sakura Mobile", best: "Lowest price, 1 week to 3 months", d7: SAKURA_7, m1: yen(SAKURA_LONG[0].yen), cap: "10GB a day at full speed", devices: "15", ret: "Post box" },
  { name: "Ninja WiFi", best: "Counter pickup and return at the airport", d7: `${NINJA_7}*`, m1: "Not stated", cap: "Suspension possible above 15GB a day", devices: `${AIRPORT.maxDevices} (Klook listing)`, ret: "Airport counter or Kansai return box" },
];

/**
 * Pickup counters at the three main airports, from each company's own counter page
 * (Sakura Mobile and Japan Wireless read 2026-12-07; Ninja WiFi through the search index of
 * ninjawifi.com, 2026-12-07). "—" = the page does not state it clearly.
 */
const pickupRows = [
  { airport: "Narita", terminal: "Terminal 1", company: "Sakura Mobile", counter: "JAL ABC counter, South Wing arrivals 1F (not the North Wing)", hours: "06:30 – 1 hour after the last international arrival" },
  { airport: "Narita", terminal: "Terminal 1", company: "Japan Wireless", counter: "JAL ABC counter, central building 1F, South Wing", hours: "06:30 – 1 hour after the last arrival" },
  { airport: "Narita", terminal: "Terminal 1", company: "Ninja WiFi", counter: "Ninja WiFi pickup counter", hours: "06:30–21:30" },
  { airport: "Narita", terminal: "Terminal 2", company: "Sakura Mobile", counter: "JAL ABC counter, arrivals 1F", hours: "06:30 – 1 hour after the last international arrival" },
  { airport: "Narita", terminal: "Terminal 2", company: "Japan Wireless", counter: "JAL ABC counter, main building 1F", hours: "06:30 – 1 hour after the last arrival" },
  { airport: "Narita", terminal: "Terminal 2", company: "Ninja WiFi", counter: "Ninja WiFi pickup counter", hours: "07:00–21:00" },
  { airport: "Narita", terminal: "Terminal 3", company: "Sakura Mobile", counter: "No counter — pick up at Terminal 2 (8–10 min walk or free shuttle)", hours: "—" },
  { airport: "Haneda", terminal: "Terminal 2", company: "Sakura Mobile", counter: "Mobile Center, international departure lobby 3F", hours: "07:00–22:00" },
  { airport: "Haneda", terminal: "Terminal 3", company: "Sakura Mobile", counter: "JAL ABC counter, arrival lobby 2F", hours: "Open except 01:00–04:00" },
  { airport: "Haneda", terminal: "Terminal 3", company: "Ninja WiFi (also hands over Japan Wireless orders)", counter: "Ninja WiFi counter, 2F", hours: "06:30–23:00" },
  { airport: "Kansai", terminal: "Terminal 1", company: "Sakura Mobile", counter: "Sakura Mobile counter, arrival lobby 1F", hours: "06:00–23:00" },
  { airport: "Kansai", terminal: "Terminal 1", company: "Ninja WiFi", counter: "Ninja WiFi counter, with a return box", hours: "06:30–22:30" },
  // 2026-12-09: japan-wireless.com/en/how-to-rent now lists the n・e・s・t counter under Kansai Terminal 1.
  { airport: "Kansai", terminal: "Terminal 1", company: "Japan Wireless", counter: "n・e・s・t counter", hours: "—" },
  { airport: "Kansai", terminal: "Terminal 2", company: "Sakura Mobile", counter: "No counter — pick up at Terminal 1 (free shuttle bus)", hours: "—" },
];

/** What "unlimited" means at each rental company, in its own words. First row is the conclusion. */
const unlimitedRows = [
  { name: "Japan Wireless", allowance: "No daily cap", after: "No throttling; no fair-usage policy (it credits the rental if policy throttling ever happens)", reset: "—", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", allowance: "10GB a day guaranteed at high speed", after: "Speed reduced for the rest of the day", reset: "Midnight (JST)", src: SAKURA_FUP_SRC, srcLabel: "Sakura Mobile support" },
  { name: "Ninja WiFi (Infinite Unlimited)", allowance: "About 15GB a day", after: "Service may be suspended temporarily", reset: "—", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
  { name: "Ninja WiFi (10GB plan, ¥1,320 a day)", allowance: "10GB a day", after: "Speed reduced", reset: "—", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

/** Who rents at the three main gateways, off each airport's own listing. */
const AIRPORTS_CHECKED = "6 Nov 2026";
const counterRows = [
  { airport: "Narita", who: "J WiFi & Mobile, XCom Global, Telecomsquare, JAL ABC, AnyFone Japan, SoftBank Global Rental", hours: "Most 07:00–21:00" },
  { airport: "Haneda Terminal 3", who: "Mobile Center, AnyFone Japan, plus a 24-hour unmanned WiFi rental in front of Mobile Center", hours: "Counters 06:00–23:00" },
  { airport: "Kansai Terminal 1", who: "Global WiFi, Telecom Square, Sakura Mobile", hours: "06:00–23:00" },
];

const faqItems = [
  {
    q: "How much does pocket WiFi rental cost in Japan?",
    a: `From ${SAKURA_DAY_LOW} to ${NINJA_DAY} a day for unlimited data, tax included. For 7 days, Sakura Mobile charges ${SAKURA_7} (${perDay(SAKURA_PRICES[1])} a day), Japan Wireless ${JW_7} including its ¥500 delivery fee (${yen(JW_COUPON[7])} with reader code JTK10) and Ninja WiFi ${NINJA_DAY} a day, ${NINJA_7} for the week (each company's own site, ${PRICES_CHECKED}). The price is per router, not per person.`,
  },
  {
    q: "How much is long-term pocket WiFi in Japan for a month or more?",
    a: `For 1 or 2 months Sakura Mobile is the cheapest: ${yen(SAKURA_LONG[0].yen)} for 30 days and ${yen(SAKURA_LONG[1].yen)} for 60 days, tax included. For 3 months Japan Wireless's Long Term plan is ${yen(JW_LONG.m3)} (${yen(JW_LONG.m3Month)} a month) against ${yen(SAKURA_LONG[2].yen)} at Sakura Mobile. Japan Wireless's 30-day rental with no daily cap is ${yen(JW_LONG.m1)} including delivery, ${yen(JW_LONG.m1Coupon)} with code JTK10 (official sites, ${PRICES_CHECKED}).`,
  },
  {
    q: "Where do I pick up pocket WiFi at Narita, Haneda or Kansai?",
    a: `At the rental company's airport counter, booked before you fly. Sakura Mobile uses the JAL ABC counters at Narita Terminal 1 (South Wing) and Terminal 2 from 06:30, Haneda's Mobile Center (Terminal 2, 07:00–22:00) and JAL ABC counter (Terminal 3) and its own counter at Kansai Terminal 1 (06:00–23:00); Ninja WiFi has counters at Narita Terminals 1 and 2, Haneda Terminal 3 (06:30–23:00) and Kansai Terminal 1 (06:30–22:30) (official sites, ${OFFICIAL_CHECKED}).`,
  },
  {
    q: "Is unlimited pocket WiFi really unlimited?",
    a: `Not always. Japan Wireless states no fair-usage policy, no daily cap and no throttling; Sakura Mobile guarantees 10GB a day at high speed and slows the router above that until midnight; Ninja WiFi says its unlimited plans may be suspended temporarily above 15GB in a day (each company's own site, ${PRICES_CHECKED}). The limit matters most when several people stream or run a laptop on one router.`,
  },
  {
    q: "Pocket WiFi or eSIM — which is better for Japan?",
    a: `For one or two people with eSIM phones, an eSIM: Simbye's ${SIMBYE_WEEK_DAYS}-day unlimited plan is ${SIMBYE_WEEK_PRICE} with our code (checked ${pricesCheckedAt}) against ${SAKURA_7} for a 7-day Sakura Mobile router, and there is nothing to collect, charge or return. A pocket WiFi is better when three or more people or devices share it, or when a phone cannot take an eSIM.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

// Owns "pocket WiFi Japan" / "Japan WiFi rental" (rental prices, which router to rent).
// /wifi-pocket has 301'd here since 2026-10-19; "router or eSIM" stays with
// pocket-wifi-vs-esim-japan, which links here for the per-day rental prices.
// 2026-11-11 (R07): title/H1/meta lead with the exact query and official Sakura Mobile specs.
// 2026-11-18 (R05): title leads with per-day rental prices; H1 adds "Japan WiFi rental".
// 2026-11-27 (R02): "Pocket WiFi Rental in Japan (2026): Prices Compared", the shape the
// top results use; brand dropped from the title to stay within 60 characters.
// 2026-12-04 (R02): title leads with the head query "pocket WiFi Japan" and carries
// "Japan WiFi rental"; the main table gains Narita / Haneda / Kansai pickup columns.
// 2026-12-05 (P01): in the 28 days to 2 Dec, "pocket wifi japan" (200), "japan pocket wifi" (99),
// "japan wifi rental" (90) and "pocket wifi in japan" (70) had 0 clicks; the one pocket WiFi
// query with a click was "pocket wifi japan price". The title now carries the per-day price
// (¥830 = Sakura Mobile's 14-day ¥11,616 ÷ 14, SAKURA_DAY_LOW below) after the head query.
// 2026-12-07 (W22): "wifi" queries 2,100 impressions, 0 clicks, 26.1 avg (this page 1,918 at
// 24.3). H1 now matches the title word for word; the first paragraph answers price, pickup
// and return for a rental; the eSIM is one line there and one CTA in its own section; the
// first H2 is the rental price table (routers only), then the airport counter table.
// 2026-12-21 (W21, jtk-20261221-21): "wifi" queries 1,490 impressions, 0 clicks, 23.4 avg
// (28 days to 12/18). Title kept (changed 6 times already; H1 and breadcrumb already match).
// The lead now opens "not sure → Japan Wireless (JTK10); cheapest → Sakura Mobile"; the two
// price tables are one; new sections for long-term (1–3 months), cheapest and the
// three-company comparison; Japan Wireless + Klook WiFi buttons under the lead and the table.
const TITLE = "Pocket WiFi Japan 2026: WiFi Rental from ¥830/Day Compared";
const HEADLINE = TITLE;
const DESCRIPTION =
  "Pocket WiFi Japan: WiFi rental costs ¥830–¥1,980 a day for unlimited data. Compare Sakura Mobile, Japan Wireless and Ninja WiFi, airport pickup and return.";
export default function BestPocketWifiJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/best-pocket-wifi-japan" />
        {hreflangLinks("/guides/esim/best-pocket-wifi-japan")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/best-pocket-wifi-japan" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/esim/best-pocket-wifi-japan",
              headline: HEADLINE,
              updated,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: "/guides/esim/best-pocket-wifi-japan",
              name: "Sakura Mobile Japan pocket WiFi rental (7 days)",
              description: "Unlimited data on docomo 4G/LTE, up to 15 devices, 20-hour battery, airport pickup or hotel delivery, return by prepaid envelope. Price is the 7-day rental, tax included, as listed on sakuramobile.jp.",
              brand: "Sakura Mobile",
              currency: "JPY",
              lowPrice: SAKURA_PRICES[1].yen,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: "Pocket WiFi Japan", item: "https://www.japan-travel-kit.com/guides/esim/best-pocket-wifi-japan" },
              ],
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Pocket WiFi Japan</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Pocket WiFi Japan 2026: <br />WiFi Rental from ¥830/Day Compared
          </h1>
          <p className={styles.heroSubtitle}>
            Unlimited-data routers from Japan Wireless, Sakura Mobile and Ninja WiFi (on Klook),
            compared on price for 5 days to 3 months, daily data limits, airport pickup at Narita,
            Haneda and Kansai, and return.
          </p>
          <div className={styles.heroBadges}>
            {[`Official prices checked ${PRICES_CHECKED}`, `Klook listings read ${specsCheckedAt}`, "All options unlimited data"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our review or verdict.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Lead answer for a reader who wants to rent: price per day, pickup, return. eSIM is one line after it. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Not sure which pocket WiFi to rent in Japan? Japan Wireless — truly unlimited with no daily cap, {JW_7} for
            7 days ({perDay(JW_PRICES[1])} a day) or {JW_14} for 14 days ({perDay(JW_PRICES[2])} a day), and{" "}
            {yen(JW_COUPON[7])} / {yen(JW_COUPON[14])} with our reader code JTK10 (10% off); the cheapest is Sakura
            Mobile at {SAKURA_7} for 7 days ({perDay(SAKURA_PRICES[1])} a day) and {SAKURA_14} for 14 days
            ({SAKURA_DAY_LOW} a day), unlimited with 10GB a day at full speed (tax included, companies&apos; own
            sites, checked {PRICES_CHECKED}). Both hand the router over at an airport counter at Narita, Haneda or
            Kansai or deliver it to your hotel or home, and it goes back in a prepaid envelope in any post box.
          </p>
          <RentalCtaRow placement="jw-cta-lead" single />
          <p className={styles.bodyText}>
            Staying a month or more? See{" "}
            <a href="#long-term" style={{ color: "var(--accent)", fontWeight: 600 }}>long-term pocket WiFi prices for 1 to 3 months</a>.
            Travelling alone with an iPhone or another eSIM phone? An eSIM costs less than any router —{" "}
            <a href="#esim-instead" style={{ color: "var(--accent)", fontWeight: 600 }}>who should buy an eSIM instead</a>.
          </p>
        </section>

        {/* Main price table — W21: the per-day table and the 5/7/14-day totals are one table now; first row is the conclusion */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Prices</span>
          <h2 className={styles.sectionTitle}>How Much Does Pocket WiFi Rental Cost in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Japan WiFi rental costs {SAKURA_DAY_LOW}–{NINJA_DAY} a day for unlimited data, tax included: a week is{" "}
            {SAKURA_7} at Sakura Mobile, {JW_7} at Japan Wireless ({yen(JW_COUPON[7])} with JTK10) and {NINJA_7} at
            Ninja WiFi&apos;s day rate. The price is for the router, however many people share it — the break-even
            headcount against an eSIM each is worked out in our{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={{ color: "var(--accent)", fontWeight: 600 }}>
              family and group guide
            </Link>
            .
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "Best for", "5 days", "7 days", "14 days", "Per day", "With JTK10", "Data", "Airport pickup", "Hotel delivery", "Return", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td className={styles.tdPrice}>{row.d5}</td>
                      <td className={styles.tdPrice}>{row.d7}</td>
                      <td className={styles.tdPrice}>{row.d14}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.coupon}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.data}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pickup}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.kind === "jw" ? (
                          <a href={row.href} target="_blank" rel={JW_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                            Japan Wireless →
                          </a>
                        ) : row.kind === "klook" ? (
                          <KlookLink href={row.href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            Klook →
                          </KlookLink>
                        ) : (
                          <a href={row.href} target="_blank" rel={SAKURA_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                            Sakura Mobile →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Last checked: {PRICES_CHECKED}. Sources:{" "}
            <a href={JW_RATES_SRC} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com/en/pocket-wifi</a>{" "}
            (totals its order page quotes for an airport pickup, tax and the ¥500 delivery fee included, without its
            optional cover plan; JTK10 takes 10% off the rental, not the delivery fee; site headline from {JW_FROM} a
            day; a lost router and SIM without cover is charged ¥40,000);{" "}
            <a href={SAKURA_SRC} target="_blank" rel="noopener noreferrer nofollow">sakuramobile.jp/travel/wifi/</a>{" "}
            (price simulator, long-term discount on regular prices of{" "}
            {SAKURA_PRICES.map((p) => `${yen(p.regular)} for ${p.days} days`).join(", ")} before tax; 10% off when
            renting two or more devices; a shipping fee applies to delivery ordered less than 3 days ahead);{" "}
            <a href={NINJA_PLAN_SRC} target="_blank" rel="noopener noreferrer nofollow">ninjawifi.com/en/plan</a>{" "}
            (Infinite Unlimited, {NINJA_DAY} a day tax included, read through the search index on {PRICES_CHECKED};
            * = that day rate × days, our arithmetic; options cost extra). Per-day figures are each total divided by
            the days. The Klook WiFi rows show what their Klook listings state (read {specsCheckedAt}); Klook rental
            prices change by date and currency, so they are not shown here.
          </p>
          <RentalCtaRow placement="jw-cta-row" />
          <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
            Also compare:{" "}
            <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              Sakura Mobile pocket WiFi
            </a>{" "}
            ·{" "}
            <KlookLink href={HOTEL.affiliateUrl} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Klook WiFi hotel delivery
            </KlookLink>
          </p>
        </section>

        {/* Long-term rental — W21 */}
        <section className={styles.bodySection} id="long-term">
          <span className={styles.sectionLabel}>1 to 3 months</span>
          <h2 className={styles.sectionTitle}>How Much Is Long-Term Pocket WiFi in Japan (1 Month or More)?</h2>
          <p className={styles.bodyText}>
            For 1 or 2 months Sakura Mobile is the cheapest long-term pocket WiFi in Japan ({yen(SAKURA_LONG[0].yen)}{" "}
            and {yen(SAKURA_LONG[1].yen)}, tax included); from 3 months Japan Wireless&apos;s Long Term plan is
            cheaper at {yen(JW_LONG.m3)} ({yen(JW_LONG.m3Month)} a month) against {yen(SAKURA_LONG[2].yen)}. For one
            month with no daily cap — remote work, or a household streaming on one router — Japan Wireless is{" "}
            {yen(JW_LONG.m1Coupon)} with JTK10.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "1 month (30 days)", "2 months (60 days)", "3 months (90 days)", "Daily limit"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {longRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.m1}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.m2}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.m3}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Last checked: {PRICES_CHECKED}. Sources:{" "}
            <a href={SAKURA_SRC} target="_blank" rel="noopener noreferrer nofollow">sakuramobile.jp/travel/wifi/</a>{" "}
            (price simulator, tax included after its long-term discount on regular prices of ¥37,500, ¥73,500 and
            ¥109,500 before tax),{" "}
            <a href={JW_RATES_SRC} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com/en/pocket-wifi</a>{" "}
            (Short Term &ldquo;up to 30 days&rdquo;, Long Term &ldquo;3 months and over&rdquo;; 30-day total from its
            order page for an airport pickup with the ¥500 delivery fee) and{" "}
            <a href={JW_LONG_SRC} target="_blank" rel="noopener noreferrer nofollow">its Long Term order page</a>{" "}
            (3 months {yen(JW_LONG.m3)}, 6 months {yen(JW_LONG.m6)}, one year {yen(JW_LONG.y1)}, tax included; the
            JTK10 quote for 3 months was the same {yen(JW_LONG.m3)}), and{" "}
            <a href={NINJA_PLAN_SRC} target="_blank" rel="noopener noreferrer nofollow">ninjawifi.com/en/plan</a>{" "}
            (a day rate only; its blog articles quote other long-stay rates, so check its order page for your dates).
          </p>
          <p className={styles.bodyText}>
            <strong>Long stay with an eSIM phone?</strong> For one person for a month, Sakura Mobile&apos;s own
            3GB-a-day eSIM at {yen(SAKURA_ESIM_3GB[30])} is about half its router&apos;s {yen(SAKURA_LONG[0].yen)} (its
            unlimited eSIM is {yen(SAKURA_ESIM_UNL_30)} and stops at 31 days); at 3 months the eSIM is{" "}
            {yen(SAKURA_ESIM_3GB[90])}, more than Japan Wireless&apos;s {yen(JW_LONG.m3)} Long Term router (
            <a href={SAKURA_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">sakuramobile.jp/travel/esim/</a>,{" "}
            {PRICES_CHECKED}). Living in Japan on a visa rather than visiting? A resident SIM with a phone number is
            compared in{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan SIM cards for a long-term stay
            </Link>
            .
          </p>
        </section>

        {/* Cheapest + three-company comparison — W21. The two-company head-to-head is japan-wireless-vs-ninja-wifi. */}
        <section className={styles.comparisonSection} id="compare">
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Pocket WiFi Is Cheapest in Japan?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile, from 5 days to 2 months: {SAKURA_7} for 7 days, {SAKURA_14} for 14 days and{" "}
            {yen(SAKURA_LONG[0].yen)} for 30 days, tax included. Japan Wireless with JTK10 is next ({yen(JW_COUPON[7])},{" "}
            {yen(JW_COUPON[14])} and {yen(JW_LONG.m1Coupon)}) and is the cheapest from 3 months ({yen(JW_LONG.m3)} on
            its Long Term plan); Ninja WiFi&apos;s {NINJA_DAY} day rate is the most expensive over a week
            ({PRICES_CHECKED}). Cheapest is not the same as unlimited: Sakura Mobile slows after 10GB a day, Japan
            Wireless&apos;s short-term router never does.
          </p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>Japan Wireless vs Ninja WiFi vs Sakura Mobile: Which Should You Rent?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Japan Wireless for a family or group that streams all day (no daily cap), Sakura Mobile for the lowest
            price, Ninja WiFi if you want to hand the router back at an airport counter.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "Best for", "7 days", "1 month", "Daily limit", "Devices", "Return"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.d7}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.m1}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cap}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.devices}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Last checked: {PRICES_CHECKED}. Sources:{" "}
            <a href={JW_RATES_SRC} target="_blank" rel="noopener noreferrer nofollow">japan-wireless.com</a>,{" "}
            <a href={SAKURA_SRC} target="_blank" rel="noopener noreferrer nofollow">sakuramobile.jp</a>,{" "}
            <a href={NINJA_PLAN_SRC} target="_blank" rel="noopener noreferrer nofollow">ninjawifi.com</a> (search
            index). * = {NINJA_DAY} × 7, our arithmetic.
          </p>
          <p className={styles.bodyText}>
            Deciding between just the two airport-counter companies? Coupon, cover, counters and return are set side
            by side in{" "}
            <Link href="/guides/esim/japan-wireless-vs-ninja-wifi" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan Wireless vs Ninja WiFi
            </Link>
            .
          </p>
          <JapanWirelessPick placement="jw-pick-top" review />
        </section>

        {/* Pickup — airport × terminal × counter × hours */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Pickup &amp; return</span>
          <h2 className={styles.sectionTitle}>Where Do I Pick Up Pocket WiFi at Narita, Haneda or Kansai?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            At the rental company&apos;s counter in the airport, booked before you fly: Sakura Mobile, Japan Wireless
            and Ninja WiFi all hand over at Narita Terminals 1 and 2, Haneda Terminal 3 and Kansai. Narita Terminal 3
            and Kansai Terminal 2 have no Sakura Mobile counter, so you collect at the neighbouring terminal.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport", "Terminal", "Company", "Counter", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}-${row.company}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.company}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.counter}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", marginBottom: "1.5rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Last checked: {OFFICIAL_CHECKED}. Sources:{" "}
            <a href={SAKURA_PICKUP_SRC} target="_blank" rel="noopener noreferrer nofollow">Sakura Mobile pickup and return</a>,{" "}
            <a href={JW_PICKUP_SRC} target="_blank" rel="noopener noreferrer nofollow">Japan Wireless counters</a> (Haneda
            orders are handed over at the Ninja WiFi counter; its Kansai counter hours are not stated clearly) and{" "}
            <a href={NINJA_PICKUP_SRC} target="_blank" rel="noopener noreferrer nofollow">Ninja WiFi airport counters</a>{" "}
            (search index; its pages show some hours differently, so check the counter page for your date). The
            post boxes for returns are in the departure lobbies, before security.
          </p>
<div className={styles.stepsList}>
            {[
              {
                title: "Book before you fly, not on arrival",
                desc: "A hotel delivery has to arrive before you do, and a walk-up rental at an airport counter depends on what is in stock. Sakura Mobile lets you change the pickup or delivery date up to 3 days before pickup. None of these is something to sort out in the arrivals hall.",
              },
              {
                title: `Airport counter — ${AIRPORT.name}`,
                desc: "The listing covers all of Japan's international airports. Klook's counter sheet for it names Narita Terminals 1 and 2, Haneda, Kansai Terminal 1, Chubu Centrair, New Chitose, Fukuoka, Naha, Komatsu, Kagoshima, Shizuoka and Asahikawa. You walk out of arrivals already online.",
              },
              {
                title: "Hotel delivery — five regions only",
                desc: "The delivery rental covers hotels in Tokyo, Osaka, Nagoya, Fukuoka and Hokkaido. Outside those, it is not an option, and inside them you are offline between landing and check-in — worth an eSIM on your own phone as a stopgap if your first day starts at the airport.",
              },
              {
                title: "Returning at a counter",
                desc: `${AIRPORT.name} goes back where you collected it, so your departure has to leave time for the counter. Check its hours against a red-eye or a 6am flight before you book.`,
              },
              {
                title: "Returning by post",
                desc: "The delivery rental ships with a prepaid return envelope that goes into any Japan Post box. You can post it on your last morning and travel to the airport with nothing to hand over — the single most underrated feature in this category.",
              },
              {
                title: "Charge it like a phone, not like a gadget",
                desc: `Both listings rate the battery at ${AIRPORT.batteryHours}, which is a full sightseeing day only if you start at 100%. Both include a power bank, so use it — the router going flat takes every device on it offline at once.`,
              },
            ].map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The wider market, for readers searching by airport or by company. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>At the airport</span>
          <h2 className={styles.sectionTitle}>Who Rents Pocket WiFi at Japanese Airports?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport", "Counters listed", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {counterRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-06. From the airports&apos; own service listings (
            <a href="https://www.narita-airport.jp/en/" target="_blank" rel="noopener noreferrer nofollow">Narita</a>,{" "}
            <a href="https://tokyo-haneda.com/en/" target="_blank" rel="noopener noreferrer nofollow">Haneda</a>,{" "}
            <a href="https://www.kansai-airport.or.jp/en/" target="_blank" rel="noopener noreferrer nofollow">Kansai</a>
            ), read on {AIRPORTS_CHECKED}; the Narita page carries no
            update date, so check a counter&apos;s hours against your flight. All are before security, so a return at
            the counter has to come before you go through. For prepaid SIM cards at the same airports, see our{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--accent)", fontWeight: 600 }}>
              SIM card at the airport guide
            </Link>.
          </p>
        </section>

        {/* Choosing on devices, battery, data */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>How to choose</span>
          <h2 className={styles.sectionTitle}>How Many Devices Can Connect, and How Long Does the Battery Last?</h2>
          <p className={styles.bodyText}>
            Japan pocket WiFi rentals connect between {AIRPORT.maxDevices} and 15 devices and are
            rated for 8 to 20 hours of battery, depending on the company. Sakura Mobile states 15
            devices and 20 hours; Japan Wireless 8 devices and 8–10 hours; the two Klook rentals{" "}
            {AIRPORT.maxDevices} and {HOTEL.maxDevices} devices on {AIRPORT.batteryHours}.
          </p>
          <p className={styles.bodyText}>
            <strong>Count devices, not people.</strong> &ldquo;Up to 10 devices&rdquo; is repeated so
            often about Japan rentals that it is treated as a constant, and it is not. A couple
            travelling with two phones, a tablet and a laptop is already at four, and a family of
            four is usually at six or seven. If your count is near a router&apos;s limit, book one
            with more headroom.
          </p>
          <p className={styles.bodyText}>
            <strong>Treat battery as a planning constraint.</strong> A rated figure is a best case,
            and a router being used as a hotspot by four phones does not hit its best case. The two
            Klook rentals and Japan Wireless include a power bank, which helps only if you carry it
            and a cable.
          </p>
          <p className={styles.bodyText}>
            <strong>Network matters less than the daily limit.</strong> Every rental on this page sells
            unlimited data — Sakura Mobile on docomo, the others on {AIRPORT.network} — but
            &ldquo;unlimited&rdquo; means something different at each company, as the next table shows.
          </p>
        </section>

        {/* What "unlimited" means */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Unlimited data</span>
          <h2 className={styles.sectionTitle}>Is Unlimited Pocket WiFi Really Unlimited?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only at Japan Wireless, which states no daily cap, no fair-usage policy and no throttling; Sakura
            Mobile guarantees 10GB a day at high speed and slows the router after that until midnight, and Ninja
            WiFi says its unlimited plans may be suspended temporarily above 15GB in a day. The limit matters most
            when several people stream, take video calls or run a laptop on one router all day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "Full-speed data a day", "Above that", "Resets", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allowance}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.after}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.reset}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <a href={row.src} target="_blank" rel="noopener noreferrer nofollow">{row.srcLabel}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Last checked: {PRICES_CHECKED} (Japan Wireless, Sakura Mobile) and 2026-12-04 (Ninja WiFi&apos;s 15GB and
            10GB thresholds). Sources:{" "}
            <a href={JW_RATES_SRC} target="_blank" rel="noopener noreferrer nofollow">Japan Wireless pocket WiFi and FAQ</a>,{" "}
            <a href={SAKURA_FUP_SRC} target="_blank" rel="noopener noreferrer nofollow">Sakura Mobile unlimited-data FAQ</a>,{" "}
            <a href={NINJA_HOME_SRC} target="_blank" rel="noopener noreferrer nofollow">Ninja WiFi</a> (its pages
            give different thresholds for different plans, so check the plan you book). What
            &ldquo;unlimited&rdquo; means on each eSIM — daily full-speed cap, network and hotspot limit — is
            compared on the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={{ color: "var(--accent)", fontWeight: 600 }}>unlimited data eSIM for Japan</Link>{" "}
            page.
          </p>
        </section>

        {/* The two rentals */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>The rentals</span>
          <h2 className={styles.sectionTitle}>The Two Klook Rentals in Full</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            Ratings and review counts below are Klook&apos;s, shown on the listing each card links
            to, read on {specsCheckedAt}. Prices change with dates and currency, so check the
            current price on the listing.
          </p>
          <div className={styles.picksList}>
            {pocketWifis.map((item) => {
              const badgeCls = badgeColorMap[item.badgeColor] ?? cardStyles.badgeBlue;
              return (
                <article key={item.id} id={item.id} className={cardStyles.card}>
                  <div className={cardStyles.header}>
                    <div className={cardStyles.nameBlock}>
                      <div className={cardStyles.badgeRow}>
                        <span className={`${cardStyles.badge} ${badgeCls}`}>{item.badge}</span>
                      </div>
                      <h3 className={cardStyles.name}>{item.name}</h3>
                      <StarRating rating={item.rating} />
                      <p className={cardStyles.summary}>
                        Listed on Klook as &ldquo;{item.klookTitle}&rdquo; · {item.reviews} reviews ·{" "}
                        {item.bookings} booked
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>Devices</p>
                      <p className={cardStyles.specValue}>Up to {item.maxDevices}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Collect</p>
                      <p className={cardStyles.specValue}>{item.collect}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Return</p>
                      <p className={cardStyles.specValue}>{item.returnBy}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Network</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Data</p>
                      <p className={cardStyles.specValue}>{item.data}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Battery</p>
                      <p className={cardStyles.specValue}>{item.batteryHours}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ Pros</p>
                      <ul className={cardStyles.pcList}>
                        {item.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ Cons</p>
                      <ul className={cardStyles.pcList}>
                        {item.cons.map((c) => (
                          <li key={c} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconCon}>−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cardStyles.cta}>
                    <KlookLink
                      href={item.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className={cardStyles.ctaBtn}
                    >
                      {item.ctaText}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </KlookLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Router or eSIM — short answer only; the full comparison lives on pocket-wifi-vs-esim-japan */}
        {/* The page's only eSIM CTA lives in this section. */}
        <section className={styles.bodySection} id="esim-instead">
          <span className={styles.sectionLabel}>The other option</span>
          <h2 className={styles.sectionTitle}>Who Is Better Off With an eSIM Than a Pocket WiFi?</h2>
          <p className={styles.bodyText}>
            Anyone travelling alone or as a couple whose phones take an eSIM: one eSIM per phone costs less than a router and there is nothing to collect,
            charge or return. A {SIMBYE_WEEK_DAYS}-day unlimited Simbye eSIM is {SIMBYE_WEEK_PRICE} with our code
            (checked {pricesCheckedAt}) against {SAKURA_7} for a 7-day Sakura Mobile router. A pocket WiFi wins
            when three or more people or devices share one connection, or when a phone cannot take an eSIM. You
            need mobile data in Japan either way: free WiFi in stations, hotels and convenience stores does not
            cover the walk between them. The full{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM vs pocket WiFi in Japan
            </Link>{" "}
            comparison works out the cost per person for 1 to 4 people, battery and what happens when you split up.
          </p>
          {/* W21: the page's only eSIM CTA — Simbye (code price) and Japan Wireless eSIM (JTK10). */}
          <p className={styles.bodyText}>
            Japan Wireless sells an eSIM as well: 5G Unlimited on KDDI with no daily cap is{" "}
            {jwEsimLabel(jwEsim5g(7))} for 7 days (japan-wireless.com, read {JW_ESIM_READ_1216}), and JTK10 takes 10%
            off it too.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={simbyeTrackedUrl("pocket-wifi-esim", TAG)} target="_blank" rel="sponsored noopener noreferrer nofollow" className={styles.pickCta}>
              Simbye eSIM with code {SIMBYE_DISCOUNT_CODE} →
            </a>
            <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-esim-pocket-wifi">
              Japan Wireless eSIM: 5G unlimited →
            </a>
          </div>
          <JwCouponNote product="esim" />
          <p className={styles.bodyText}>
            If you land on the eSIM side,{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Best eSIM for Japan
            </Link>{" "}
            names the provider to buy and the{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM cost
            </Link>{" "}
            tracker gives an eSIM&apos;s price per day to set against a router&apos;s. Not sure your phone can
            take one? See{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              does an eSIM work in Japan
            </Link>
            ; if it cannot, the{" "}
            <Link href="/guides/esim/sakura-mobile-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Sakura Mobile review
            </Link>{" "}
            covers a company that sells a travel SIM card, an eSIM and a pocket WiFi side by side, and the{" "}
            <Link href="/guides/esim/japan-wireless-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan Wireless review
            </Link>{" "}
            covers the router with no daily cap that a family or group can share. Moving into a
            flat rather than touring? The monthly cost of a home router or fibre line is in{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={{ color: "var(--accent)", fontWeight: 600 }}>
              home internet in Japan for foreigners
            </Link>
            ; common eSIM advice is checked against current prices in the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)", fontWeight: 600 }}>
              best eSIM for Japan Reddit check
            </Link>
            , and our{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={{ color: "var(--accent)", fontWeight: 600 }}>
              10-day Japan itinerary
            </Link>{" "}
            plans the days the connection has to cover.
          </p>
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan SIM Card for Working Holiday: Plans &amp; Rules</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10l9-7 9 7" />
                  <path d="M5 9v11h14V9" />
                  <path d="M10 20v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Home Internet for Foreigners: Prices &amp; Setup</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="18" height="12" rx="2" />
                  <path d="M19 9h2v6h-2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Pocket WiFi vs eSIM for Japan (2026): Which Is Better?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-family-group" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for Family &amp; Group Travel: Where the Break-Even Falls</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Still deciding between a router and an eSIM?</h2>
            <p className={styles.ctaBannerDesc}>
              One flat cost shared by the group, or a cheaper plan per person with nothing to carry.
              The comparison runs both numbers.
            </p>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.ctaBannerBtn}>
              Pocket WiFi vs eSIM →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
