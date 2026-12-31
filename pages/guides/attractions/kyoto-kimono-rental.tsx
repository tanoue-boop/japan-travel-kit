import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  kyotoHighlightBusTour,
  kyotoKimonoAiwafukuGion,
  kyotoKimonoAiwafukuKiyomizu,
  kyotoKimonoAiwafukuStation,
  kyotoKimonoMimosaStation,
  kyotoKimonoMisakiGion,
  kyotoKimonoOokiniArashiyama,
  kyotoKimonoYumeyakata,
  kyotoGionHigashiyamaWalkingTour,
  kyotoTeaCeremonyMatchaMaking,
  kyotoGionNightWalkingTour,
  arashiyamaRickshawTour,
  whereToStayKyotoAreas,
  klookEsim,
} from "../../../lib/klook-links";
import Stay22Map from "../../../components/Stay22Map";
import { STAY22_KYOTO_MAPS } from "../../../lib/stay22";
import { EsimCtaBottom } from "../../../components/EsimCta";
import { GygCompareButton } from "../../../components/GygCompare";
import { gygKyotoKimono } from "../../../lib/gyg-links";

/**
 * Kyoto kimono rental — the city-specific guide, sitting under the nationwide
 * kimono-rental-japan overview and beside asakusa-kimono-rental for Tokyo.
 *
 * Search intent, deliberately split three ways so the three pages do not compete:
 *
 * - kimono-rental-japan answers "should I do this at all, and where" — Kyoto vs
 *   Asakusa, what a plan includes, the return deadline as a concept.
 * - asakusa-kimono-rental answers the Tokyo version of the same day.
 * - this page answers "which Kyoto area and which shop", which is the question a
 *   reader who has already chosen Kyoto actually has: Gion and Kiyomizu against
 *   Arashiyama against Kyoto Station, and the walking route the outfit is for.
 *
 * Sources, all read on 23 Oct 2026, and nothing here is first-hand:
 *
 * - The www.klook.com search index for the seven shop listings linked below —
 *   locations, walking times, what each plan includes, the hair-set arrangements,
 *   and Yumeyakata's three published return routes (same day by 17:30, next day
 *   09:00–17:00 for a fee, by post for a fee). Klook answers automated reads of
 *   /activity/ pages with HTTP 403, so the index is the route the queue doc
 *   prescribes — and it is also why no rental price appears anywhere on this page.
 * - kiyomizudera.or.jp, the temple's own site, for the 6:00–18:00 gate (18:30 in
 *   July and August) and the 21:00 reception close during the spring, summer and
 *   autumn night viewings.
 * - kodaiji.com, the temple's own site, for 9:00–17:30 with reception closing at
 *   17:00, and ¥800 / ¥400 admission with a ¥1,200 Kodai-ji and Entoku-in ticket.
 * - ja.kyoto.travel (Kyoto City's official tourism site) for Yasaka Shrine being
 *   open at all hours and free, and shugakuryoko.kyoto.travel (also Kyoto City)
 *   for Hokan-ji — the Yasaka Pagoda — at 10:00–16:00 with no closed days.
 *
 * 23 Nov 2026 (Rank R07): retitled for "kimono rental kyoto" and turned into a shop
 * price comparison. The shop table is read from each shop's own English site on
 * 23 Nov 2026 — okamoto-kimono-en.com (Set Plan, return methods, shop list),
 * kyotokimonorental.com (wargo Kyoto Station and Gion stores), ewha-yifu.com
 * (Rikawafuku Kyoto basic plan and Kyoto Ekimae store) and en-kyoto.yumeyakata.com
 * (Standard Plan, options, return). Okamoto publishes prices before tax, so they are
 * shown that way rather than converted. Yumeyakata's ¥4,180 campaign price is
 * labelled "until August 31, 2026" on its own page, so the ¥5,280 list price leads.
 *
 * 1 Dec 2026 (Rank R07, second pass): re-cut as an 8-shop list for "kimono rental kyoto".
 * All eight re-read on each shop's own English site on 1 Dec 2026:
 *   okamoto-kimono-en.com   Set Plan ¥2,980 + tax; hair from ¥500 + tax; same day by 17:50;
 *                           next day by 17:00 ¥1,000 (ID + ¥10,000 cash deposit); 7 shops
 *                           (Kiyomizu x3, Gion, Yasaka Jinja, Fushimi Inari, Arashiyama).
 *   kyotokimonorental.com   wargo Standard ¥3,300 online / ¥4,400, hair included; 17:30, last
 *                           dressing 15:30; next day by 15:00 +¥1,100; 45–90 min shop to street;
 *                           walk-ins welcome; Kyoto Tower 3F, 2 min from Kyoto Station; Gion store.
 *   vasara-h.co.jp          Kyoto Station Store, Standard ¥3,400 online (tax incl.); Hair Set
 *                           Standard free, One-Star ¥1,650; return 17:30, next day +¥2,310.
 *   kyokomachi-kimono.com   Set Plan ¥3,300; Kyokomachi Plan ¥5,500 (¥4,400 online); same day by
 *                           18:00, next day by 16:00 +¥1,100; English- and Chinese-speaking staff
 *                           always available; 10 s from Kiyomizumichi bus stop; a Kyoto Ekimae store.
 *   waraku-kimono.jp        All-Inclusive Plan with Hair Styling ¥3,680 + tax (¥4,048) — down from
 *                           the ¥3,980 + tax read on 27 Nov; return by 17:30; cash only; 45 min
 *                           off-peak to 1–1.5 h; Gion (1 min from Gion-Shijo), Kiyomizu,
 *                           Arashiyama and Kyoto Station stores.
 *   ewha-yifu.com           Rikawafuku Basic ¥4,500 (no hair), Hair Set Plan ¥6,500; final return
 *                           17:30; 45–70 min; Kyoto Ekimae 7 min from JR Kyoto (Central Exit).
 *   aiwafuku.com            Kyoto women's one-day plan ¥5,500 with easy hair set; next day before
 *                           15:00 +¥1,100 (¥5,000 cash deposit); 6 Kyoto stores. The same-day
 *                           deadline is not on the plan page, so none is stated.
 *   en-kyoto.yumeyakata.com Standard ¥5,280 (the ¥4,180 campaign ended 31 Aug 2026); hair from
 *                           ¥1,650; 17:30; next day ¥550 campaign (¥1,100 regular).
 * Aiwafuku's English- and Chinese-speaking staff are as its Klook Kiyomizu listing states them.
 *
 * 15 Dec 2026 (Rank R06): "kimono rental kyoto" — title and meta left alone (15 past
 * title/const lines in git history). Added the area table (Kyoto Station / Gion &
 * Kiyomizu / Arashiyama: cheapest online plan, with hair, same-day return, next-day fee)
 * and the Arashiyama and Kiyomizu H2s. All re-read on each shop's own site on 15 Dec 2026:
 *   kyokomachi-kimono.com   the Set Plan ¥3,300 is no longer listed; Kyokomachi Plan ¥4,400
 *                           online (¥5,500 walk-in), +¥1,100 hair; 18:00; next day by 16:00
 *                           +¥1,100 with a ¥10,000 deposit. One shop only, by the Kiyomizu-michi
 *                           bus stop — no Kyoto Ekimae store on the site any more.
 *   aiwafuku.com            Kyoto Ekimae store 1 min from JR Kyoto, Arashiyama Togetsukyo store.
 *   waraku-kimono.jp        Gion, Kiyomizu, Arashiyama, Kyoto Station stores; ¥3,680 + tax; 17:30.
 *   ewha-yifu.com           Arashiyama, Gion, Kiyomizudera, Kyoto Station stores; ¥4,500; 17:30.
 *   okamoto, wargo, VASARA, Yumeyakata unchanged from 1 Dec (Yumeyakata's page still shows the
 *   expired "until August 31, 2026" campaign, so ¥5,280 stays the figure).
 *
 * 31 Dec 2026 (Rank R01): "kimono rental kyoto" / "kyoto kimono rental", plus the
 * Arashiyama, Kyoto Station, same-day and cheap long tail. Title, meta and H1 untouched.
 * Area table gained walking time from the station and a men / couple / kids column; new
 * same-day H2 and table; Kyoto Station H2 reworded. All re-read on each shop's site on 31 Dec:
 *   waraku-kimono.jp        Set Plan without hair ¥1,980 + tax (¥2,178); All-Inclusive with hair
 *                           ¥3,680 + tax on the plan page (the kyoto-en overview shows ¥3,980 + tax);
 *                           Men's ¥4,048; Couple ¥7,150; Station store 1 min, Arashiyama 5 min
 *                           from Randen Arashiyama; same-day reception, walk-ins not guaranteed at peaks.
 *   kyotokimonorental.com   same-day walk-ins welcome, same-day online booking, free cancellation
 *                           to 2 days before; Couple ¥7,700 online; men's and children's (80–125 cm).
 *   vasara-h.co.jp          Kyoto Station Front Store 3 min from JR Central Exit, 7:00–18:00, last
 *                           dressing 17:00; online booking up to 30 min before; Men's ¥6,930,
 *                           Children's ¥5,060, Couple ¥10,208 online.
 *   okamoto-kimono-en.com   same-day visits by phone or online; free cancellation to 13:00 the day
 *                           before; Men's ¥3,980 + tax, Children's from ¥3,980 + tax, Couples
 *                           ¥6,960 + tax; Arashiyama Shop 4 min from Randen Arashiyama.
 *   kyokomachi-kimono.com   walk-ins yes (may wait), online price if booked by the day before;
 *                           Men's ¥4,400, Kids ¥4,400, Couple ¥8,500 online.
 *   ewha-yifu.com           same-day phone reservations; Men's ¥6,500; Arashiyama 3 min from Randen.
 *   aiwafuku.com            "same-day booking OK" on the store pages; last return 17:30; Kyoto Ekimae
 *                           1 min, Arashiyama Togetsukyo 3 min from Randen; Male ¥5,500, Kids ¥4,500,
 *                           Couple ¥8,500.
 *   en-kyoto.yumeyakata.com Couple ¥8,000, Men ¥4,180, Kids ¥4,180 (home page); next-day return
 *                           ¥550 for 9:00–11:59 bookings, free for 12:00–16:00 bookings.
 *
 * One judgement call: Kiyomizu-dera's regular admission is published at ¥400 in
 * some Kyoto City pages and ¥500 in others, so no Kiyomizu-dera fee is stated
 * here at all — only the gate times, which the temple's own site publishes
 * unambiguously. The route section needs the hours, not the fee.
 */

/** Every figure on this page was read on this date. */
const CHECKED_ISO = "2026-10-23";
const CHECKED = checkedLabel(CHECKED_ISO);

/** The shop price table was read from each shop's official English site on this date. */
const SHOPS_CHECKED_ISO = "2026-12-31";

type AreaPriceRow = {
  area: string;
  shop: string;
  walk: string;
  online: string;
  hair: string;
  ret: string;
  family: string;
  url?: string;
  verdict?: boolean;
};

/** Shop × area, read on each shop's own site on 31 Dec 2026. Conclusion row first. */
const areaPriceRows: AreaPriceRow[] = [
  {
    area: "Verdict",
    shop: "Cheapest: Waraku. With hair: wargo. Kyoto Station: Waraku or Aiwafuku (1 min). Kiyomizu: Okamoto. Arashiyama: Aiwafuku (3 min) or Waraku",
    walk: "1–7 min from Kyoto Station; 3–5 min from Randen Arashiyama",
    online: "From ¥1,980 + tax (¥2,178) without hair (Waraku)",
    hair: "From ¥3,300 online (wargo)",
    ret: "17:30 at most shops; 17:50 Okamoto, 18:00 Kyokomachi",
    family: "Men's plans at all eight; couple plans from ¥7,150 for two (Waraku)",
    verdict: true,
  },
  {
    area: "Kyoto Station",
    shop: "Waraku Kyoto Station Store",
    walk: "1 min from Kyoto Station",
    online: "¥1,980 + tax (¥2,178), no hair",
    hair: "¥3,680 + tax (¥4,048)",
    ret: "17:30; next day +¥1,100",
    family: "Men ¥4,048 · couple ¥7,150",
    url: "https://waraku-kimono.jp/en/store-info/kyoto/ekimae/",
  },
  {
    area: "Kyoto Station",
    shop: "Aiwafuku Kyoto Ekimae",
    walk: "1 min from JR and subway Kyoto",
    online: "¥5,500",
    hair: "¥5,500 (easy hair set included)",
    ret: "17:30; next day +¥1,100",
    family: "Men ¥5,500 · couple ¥8,500 · kids ¥4,500",
    url: "https://aiwafuku.com/shop/kyotoekimae",
  },
  {
    area: "Kyoto Station",
    shop: "wargo Kyoto Station (Kyoto Tower 3F)",
    walk: "2 min",
    online: "¥3,300 online (¥4,400 in store)",
    hair: "¥3,300 (simple hair set included)",
    ret: "17:30 (last dressing 15:30); next day +¥1,100 by 15:00",
    family: "Men's and kids' (80–125 cm) · couple ¥7,700 online",
    url: "https://kyotokimonorental.com/en/shop/5",
  },
  {
    area: "Kyoto Station",
    shop: "VASARA Kyoto Station Front Store",
    walk: "3 min from the JR Central Exit",
    online: "¥3,400 online",
    hair: "¥3,400 (standard hair set free)",
    ret: "17:30 (opens 7:00, last dressing 17:00); next day +¥2,310",
    family: "Men ¥6,930 · couple ¥10,208 · kids ¥5,060 (online)",
    url: "https://en.vasara-h.co.jp/shop/detail.html?id=20",
  },
  {
    area: "Kyoto Station",
    shop: "Rikawafuku Kyoto Station Front Store",
    walk: "7 min (Central Exit)",
    online: "¥4,500",
    hair: "¥6,500 (Hair Set Plan)",
    ret: "17:30 (last dressing 15:30)",
    family: "Men ¥6,500 · couple, children's and family plans",
    url: "https://ewha-yifu.com/en/shops/kyoto-area/ekimae/",
  },
  {
    area: "Gion & Kiyomizu",
    shop: "Okamoto (Main, Kiyomizu, Kiyomizu-Higashiyama, Yasaka Jinja and Gion shops)",
    walk: "Kiyomizu Shop 1 min to the temple; Gion Shop 1 min to Kodai-ji",
    online: "¥2,980 + tax",
    hair: "Hair from ¥500 + tax",
    ret: "17:50; next day +¥1,000 by 17:00",
    family: "Men ¥3,980 + tax · couple ¥6,960 + tax · kids from ¥3,980 + tax",
    url: "https://www.okamoto-kimono-en.com/",
  },
  {
    area: "Gion & Kiyomizu",
    shop: "Kyokomachi",
    walk: "By the Kiyomizu-michi bus stop; 8 min to Kiyomizu-dera",
    online: "¥4,400 online (¥5,500 walk-in)",
    hair: "¥5,500 online",
    ret: "18:00; next day +¥1,100 by 16:00",
    family: "Men ¥4,400 · couple ¥8,500 · kids ¥4,400 (online)",
    url: "https://www.kyokomachi-kimono.com/e/plan/",
  },
  {
    area: "Gion & Kiyomizu",
    shop: "Waraku Gion and Kiyomizu",
    walk: "Gion 1 min from Gion-Shijo; Kiyomizu 5 min from Kiyomizu-michi bus stop",
    online: "¥1,980 + tax (¥2,178), no hair",
    hair: "¥3,680 + tax (¥4,048)",
    ret: "17:30; next day +¥1,100",
    family: "Men ¥4,048 · couple ¥7,150",
    url: "https://waraku-kimono.jp/en/kyoto-en",
  },
  {
    area: "Gion & Kiyomizu",
    shop: "wargo Gion",
    walk: "1 min from Gion-Shijo (Keihan)",
    online: "¥3,300 online (¥4,400 in store)",
    hair: "¥3,300 (simple hair set included)",
    ret: "17:30 (last dressing 15:30); next day +¥1,100 by 15:00",
    family: "Men's and kids' · couple ¥7,700 online",
    url: "https://kyotokimonorental.com/en/shop",
  },
  {
    area: "Arashiyama",
    shop: "Aiwafuku Arashiyama Togetsukyo",
    walk: "3 min from Randen Arashiyama; 5 min from JR Saga-Arashiyama",
    online: "¥5,500",
    hair: "¥5,500 (easy hair set included)",
    ret: "17:30; next day +¥1,100",
    family: "Men ¥5,500 · couple ¥8,500 · kids ¥4,500",
    url: "https://aiwafuku.com/shop/arashiyama",
  },
  {
    area: "Arashiyama",
    shop: "Rikawafuku Arashiyama",
    walk: "3 min from Randen Arashiyama; 6 min from JR Saga-Arashiyama",
    online: "¥4,500",
    hair: "¥6,500 (Hair Set Plan)",
    ret: "17:30 (last dressing 15:30)",
    family: "Men ¥6,500 · couple, children's and family plans",
    url: "https://ewha-yifu.com/en/shops/kyoto-area/arashiyama/",
  },
  {
    area: "Arashiyama",
    shop: "Okamoto Arashiyama Shop",
    walk: "4 min from Randen Arashiyama; 7 min from JR Saga-Arashiyama",
    online: "¥2,980 + tax",
    hair: "Hair from ¥500 + tax",
    ret: "17:50 (¥1,500 to return at another Okamoto shop); next day +¥1,000",
    family: "Men ¥3,980 + tax · couple ¥6,960 + tax · kids from ¥3,980 + tax",
    url: "https://www.okamoto-kimono-en.com/returnplan/",
  },
  {
    area: "Arashiyama",
    shop: "Waraku Arashiyama",
    walk: "5 min from Randen Arashiyama; 6 min from JR Saga-Arashiyama",
    online: "¥1,980 + tax (¥2,178), no hair",
    hair: "¥3,680 + tax (¥4,048)",
    ret: "17:30; next day +¥1,100",
    family: "Men ¥4,048 · couple ¥7,150",
    url: "https://waraku-kimono.jp/en/store-info/kyoto/arashiyama/",
  },
];

type SameDayRow = {
  shop: string;
  walkIn: string;
  sameDayBooking: string;
  cancel: string;
  url: string;
};

/** Walk-in and same-day booking rules, each from the shop's own site on 31 Dec 2026. */
const sameDayRows: SameDayRow[] = [
  {
    shop: "wargo",
    walkIn: "Yes — \"same-day walk-ins welcome\"",
    sameDayBooking: "Online 24 hours, including the same day",
    cancel: "Free up to 2 days before",
    url: "https://kyotokimonorental.com/en/shop/5",
  },
  {
    shop: "Waraku",
    walkIn: "Yes, but may be refused at peak times (fireworks, March, Golden Week)",
    sameDayBooking: "Same-day reception at all four Kyoto stores",
    cancel: "See the booking page",
    url: "https://waraku-kimono.jp/en/kyoto-en",
  },
  {
    shop: "Kyokomachi",
    walkIn: "Yes, with a possible wait",
    sameDayBooking: "Online 24 hours; the ¥4,400 online price needs booking by the day before",
    cancel: "Free until the day before (up to 9 people)",
    url: "https://www.kyokomachi-kimono.com/e/faq/",
  },
  {
    shop: "VASARA",
    walkIn: "Possible; booked guests go first",
    sameDayBooking: "Online up to 30 min before; by phone after that",
    cancel: "See the FAQ",
    url: "https://en.vasara-h.co.jp/faq",
  },
  {
    shop: "Okamoto",
    walkIn: "Depends on bookings — call first",
    sameDayBooking: "Online, same day",
    cancel: "Free until 13:00 the day before",
    url: "https://www.okamoto-kimono-en.com/faq/",
  },
  {
    shop: "Aiwafuku",
    walkIn: "Not stated",
    sameDayBooking: "\"Same-day booking OK\" on each store page",
    cancel: "See the booking page",
    url: "https://aiwafuku.com/shop/kyotoekimae",
  },
  {
    shop: "Rikawafuku",
    walkIn: "Not stated",
    sameDayBooking: "By phone on the day",
    cancel: "Free until the day before",
    url: "https://ewha-yifu.com/en/shops/kyoto-area/ekimae/",
  },
  {
    shop: "Yumeyakata",
    walkIn: "Not stated",
    sameDayBooking: "Online booking (advance discounts)",
    cancel: "Free until the day before; 100% on the day",
    url: "https://en-kyoto.yumeyakata.com/",
  },
];

type ShopRow = {
  shop: string;
  area: string;
  basic: string;
  hair: string;
  english: string;
  ret: string;
  book: string;
  url: string;
  verdict?: boolean;
};

const shopRows: ShopRow[] = [
  {
    shop: "Verdict",
    area: "Kiyomizu & Gion: Okamoto. Kyoto Station: wargo. Arashiyama: Waraku or Okamoto",
    basic: "Cheapest: Waraku Set Plan ¥1,980 + tax (no hair). Cheapest with hair: wargo ¥3,300 online",
    hair: "Included at wargo, VASARA, Aiwafuku and Waraku's All-Inclusive",
    english: "Staff stated: Kyokomachi; all 8 book in English",
    ret: "17:30 at five; Okamoto 17:50; Kyokomachi 18:00",
    book: "Klook for Aiwafuku; the others on their own sites",
    url: "",
    verdict: true,
  },
  {
    shop: "Okamoto",
    area: "Kiyomizu & Gion (5 shops), Fushimi Inari, Arashiyama",
    basic: "Set Plan ¥2,980 + tax",
    hair: "From ¥500 + tax",
    english: "English site and online booking",
    ret: "17:50. Next day by 17:00 ¥1,000 (¥10,000 cash deposit)",
    book: "Official",
    url: "https://www.okamoto-kimono-en.com/kimono/setPlan.html",
  },
  {
    shop: "wargo",
    area: "Kyoto Station (Kyoto Tower 3F, 2 min) and Gion",
    basic: "¥3,300 paid online (¥4,400 regular)",
    hair: "Included",
    english: "English site and booking; walk-ins welcome",
    ret: "17:30 (last dressing 15:30). Next day by 15:00 +¥1,100",
    book: "Official",
    url: "https://kyotokimonorental.com/en/shop/5",
  },
  {
    shop: "VASARA",
    area: "Kyoto Station (Kyoto Station Store)",
    basic: "Standard ¥3,400 online",
    hair: "Standard hair set free; One-Star ¥1,650",
    english: "English site and booking",
    ret: "17:30. Next day +¥2,310",
    book: "Official",
    url: "https://en.vasara-h.co.jp/plan/",
  },
  {
    shop: "Kyokomachi",
    area: "Kiyomizu (by the Kiyomizu-michi bus stop, 8 min walk to the temple)",
    basic: "Kyokomachi Plan ¥4,400 online (¥5,500 walk-in)",
    hair: "+¥1,100 (¥5,500 with hair online)",
    english: "English- and Chinese-speaking staff stated",
    ret: "18:00. Next day by 16:00 +¥1,100 (¥10,000 deposit)",
    book: "Official",
    url: "https://www.kyokomachi-kimono.com/e/plan/",
  },
  {
    shop: "Waraku",
    area: "Gion (1 min from Gion-Shijo), Kiyomizu, Arashiyama, Kyoto Station",
    basic: "Set Plan ¥1,980 + tax (¥2,178); All-Inclusive ¥3,680 + tax (¥4,048)",
    hair: "Included in All-Inclusive; not in the Set Plan",
    english: "English site and booking; cash only",
    ret: "17:30",
    book: "Official",
    url: "https://waraku-kimono.jp/en/?p=5899",
  },
  {
    shop: "Rikawafuku",
    area: "Kyoto Station (7 min), Gion, Kiyomizu, Arashiyama",
    basic: "Basic Plan ¥4,500",
    hair: "Not included; Hair Set Plan ¥6,500",
    english: "English site and booking",
    ret: "17:30 whatever the booking time",
    book: "Official",
    url: "https://ewha-yifu.com/en/shops/kyoto-area/planlist-kyoto/kyoto-basic-plan/",
  },
  {
    shop: "Yumeyakata",
    area: "Gojo (3 min from Gojo Station, Karasuma line)",
    basic: "Standard Plan ¥5,280",
    hair: "From ¥1,650; ornaments from ¥770",
    english: "English site and booking",
    ret: "17:30. Next day by 17:00: ¥550 for 9:00–11:59 bookings, free for 12:00–16:00 (¥1,100 regular)",
    book: "Official (also on Klook)",
    url: "https://www.en-kyoto.yumeyakata.com/kimono-rental-plan/kimono/",
  },
  {
    shop: "Aiwafuku",
    area: "Kiyomizu (2), Gion Shijo, Arashiyama Togetsukyo, Kyoto Ekimae (1 min from JR Kyoto), Fushimi Inari",
    basic: "Women's one-day plan ¥5,500",
    hair: "Easy hair set included",
    english: "English- and Chinese-speaking staff daily (Klook listing)",
    ret: "17:30. Next day +¥1,100",
    book: "Klook",
    url: "https://aiwafuku.com/en-kimono-rental-kyoto/",
  },
];

const shopSources = [
  { label: "Okamoto return methods", url: "https://www.okamoto-kimono-en.com/returnplan/" },
  { label: "VASARA Kyoto Station Store", url: "https://vasara-h.co.jp/plan/shop_plan_index.html?id=20" },
  { label: "VASARA hair sets", url: "https://en.vasara-h.co.jp/plan3/hair.html" },
  { label: "VASARA FAQ", url: "https://en.vasara-h.co.jp/faq" },
  { label: "Kyokomachi FAQ", url: "https://www.kyokomachi-kimono.com/e/faq/" },
  { label: "Waraku FAQ", url: "https://waraku-kimono.jp/en/faq/" },
  { label: "Rikawafuku Kyoto Ekimae", url: "https://ewha-yifu.com/en/shops/kyoto-area/ekimae/" },
  { label: "Yumeyakata return", url: "https://www.en-kyoto.yumeyakata.com/return/" },
];

const planRows = [
  {
    plan: "Standard women's kimono",
    included: "Kimono, obi, undergarment, tabi socks, zori sandals and a Japanese handbag — the listings describe this as coming empty-handed",
    note: "The base plan at every shop here. The grade of the kimono is what moves the price between plans, not what is in the bag",
  },
  {
    plan: "Yukata (roughly June to September)",
    included: "The same set with an unlined cotton yukata in place of the kimono",
    note: "The sane choice in a Kyoto August. Several shops let a komon booking be swapped for an equivalent yukata on arrival in summer",
  },
  {
    plan: "Men's kimono",
    included: "Kimono with haori jacket, obi, tabi and sandals",
    note: "Stocked as standard, not an afterthought — one Kyoto operator's listing quotes men's sizes from S to 4XL and 200-plus sets with haori",
  },
  {
    plan: "Couple plan",
    included: "One women's and one men's set on a single booking",
    note: "Usually cheaper than two singles and, more usefully, puts both dressing appointments in the same slot",
  },
  {
    plan: "Hair set",
    included: "Styling plus hair ornaments",
    note: "Included free on several Kyoto listings rather than sold as an add-on — the Aiwafuku shops state a hair set by a licensed stylist with unlimited ornaments",
  },
  {
    plan: "Photo shoot / makeup",
    included: "A studio or outdoor shoot with a photographer, and Japanese-style makeup",
    note: "The usual paid extra. The Kyoto Station Aiwafuku listing describes a 30-minute shoot with 15 minutes of makeup",
  },
];

const areaRows = [
  {
    area: "Gion & Kiyomizu (Higashiyama)",
    walkTo: "Hanamikoji, Shirakawa, Yasaka Shrine, Ninenzaka, the Yasaka Pagoda, Kiyomizu-dera",
    why: "The postcard. Preserved wooden streets, stone-paved slopes and five of Kyoto's best-known backdrops within a 25-minute walk of each other",
    watch: "The busiest square kilometre in Kyoto. The slopes are steep and cobbled, which zori sandals do not love",
  },
  {
    area: "Arashiyama",
    walkTo: "Bamboo grove, Togetsukyo bridge, Tenryu-ji, the Sagano railway",
    why: "Green rather than wooden. A shop three minutes from the bamboo grove means the outfit is for one compact area rather than a cross-city day",
    watch: "Twenty to thirty minutes out from the centre on the JR Sagano line or the Randen, so the return trip eats into the rental window",
  },
  {
    area: "Kyoto Station",
    walkTo: "Nothing photogenic on foot — this is a base, not a backdrop",
    why: "You arrive by shinkansen, change, and start the day dressed. Listings here lean on luggage storage and the five-minute walk from the concourse",
    watch: "You still have to get to Higashiyama and back in the outfit, which is a bus or a taxi each way",
  },
];

const routeRows = [
  {
    stop: "1. Kiyomizu-dera",
    hours: "Gate 6:00 – 18:00 (18:30 in July and August)",
    note: "Start here and you beat the slopes. The 6:00 opening is the earliest of any major Kyoto temple, and a 9:00 dressing slot still lands you here before the coaches",
  },
  {
    stop: "2. Sannenzaka and Ninenzaka",
    hours: "Open streets, no gate",
    note: "The stone-paved slopes down from Kiyomizu-dera. Ten minutes of walking, and the reason most people rent a kimono in the first place",
  },
  {
    stop: "3. Yasaka Pagoda (Hokan-ji)",
    hours: "10:00 – 16:00, no closed days",
    note: "The five-storey pagoda at the bottom of Yasaka-dori. The famous shot is from the street and costs nothing; going inside is the part with the hours on it",
  },
  {
    stop: "4. Kodai-ji",
    hours: "9:00 – 17:30, reception closes 17:00",
    note: "Admission ¥800 adult, ¥400 junior and senior high school, or ¥1,200 for the combined Kodai-ji and Entoku-in ticket. Spring, summer and autumn night viewings run later",
  },
  {
    stop: "5. Yasaka Shrine",
    hours: "Open at all hours, free",
    note: "The hinge of the walk: no gate, no fee, no closing time, and five minutes from Keihan Gion-Shijo if you are returning the outfit on the Gion side",
  },
  {
    stop: "6. Hanamikoji and Shirakawa",
    hours: "Open streets, no gate",
    note: "Gion's two best lanes, and a two-minute walk from the Gion Shijo rental shops — which is what makes this route end where it started",
  },
];

const whoFor = [
  {
    title: "Book in Gion or Kiyomizu if…",
    desc: "You want the walk to be the point. Six of Kyoto's best-known backdrops sit within about 25 minutes on foot of each other, and shops in this area put you inside the route rather than commuting to it. One listing here is a minute from the Yasaka Pagoda; another is two minutes from Hanamikoji and Shirakawa and lets you return the outfit at any of its six Kyoto branches.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 21V10l8-6 8 6v11" />
        <path d="M4 21h16" />
        <path d="M12 4v17" />
      </svg>
    ),
  },
  {
    title: "Book in Arashiyama if…",
    desc: "Your Kyoto day is already an Arashiyama day. The bamboo grove, Togetsukyo and Tenryu-ji are a compact cluster, and a shop three minutes from the grove means you are not spending an hour of a timed rental on the Sagano line. It is the wrong choice if you also want Gion in the same outfit — that is a cross-city round trip with the clock running.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 21V8M9 21V6M13 21V9M17 21V5" />
        <path d="M3 21h18" />
      </svg>
    ),
  },
  {
    title: "Book at Kyoto Station if…",
    desc: "You are arriving and leaving the same day. The station shops exist for the shinkansen itinerary: change on arrival, do Higashiyama, change back, catch the train. The listings here are built around that — five minutes from the concourse at one, a minute from the Hachijo exit with luggage storage at another.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Pick the area before you pick the shop",
    desc: "This is the decision that shapes the day, and it is not really about the kimono. Gion and Kiyomizu put you inside the walking route; Arashiyama is a self-contained day on the other side of the city; Kyoto Station is a changing room with good transport. Shops within each area differ far less than the areas differ from each other.",
  },
  {
    title: "Book ahead — weeks ahead in the two peak seasons",
    desc: "Kyoto's cherry fortnight (late March into mid-April) and the autumn colour weeks (roughly mid-November into early December) are when the slots, and the best designs, go first. Outside those, a week is usually comfortable, and wargo and Kyokomachi take walk-ins — but a booked slot goes first, and booking online by the day before is cheaper at wargo, VASARA and Kyokomachi.",
  },
  {
    title: "Take the earliest dressing slot you can stand",
    desc: "The return deadline does not move for a late start, so a 09:00 appointment and a 13:00 one buy very different days. Early also means Kiyomizu-dera before the coaches — the gate opens at 6:00, which is hours before anything else in Kyoto.",
  },
  {
    title: "Check the return rule on your own listing, not on a guide",
    desc: "Same-day return is the default and the deadlines are earlier than people expect. The Yumeyakata listing publishes all three routes in full: back to the shop by 17:30 the same day, between 09:00 and 17:00 the next day for an additional fee, or by post for a fee. Other shops differ — the Aiwafuku branches let you return at any of their six Kyoto stores, which is worth more than it sounds if you are dressed in Gion and sleeping near the station.",
  },
  {
    title: "Build the walk back into the route",
    desc: "A rental is a half-day with a hard edge, and the last stop has to be near the shop. That is why the Higashiyama loop below runs Kiyomizu-dera first and Gion last: it ends two minutes from the Gion Shijo shops rather than at the top of a hill, in sandals, at 17:20.",
  },
];

const faqItems = [
  {
    q: "How much is kimono rental in Kyoto?",
    a: "From ¥1,980 plus tax (¥2,178) without hair at Waraku, and from ¥3,300 booked online with a hair set at wargo, read on each shop's own site on 31 Dec 2026. The other basic women's plans: Okamoto ¥2,980 plus tax, VASARA ¥3,400 online with a free standard hair set, Waraku's All-Inclusive Plan with hair ¥3,680 plus tax, Kyokomachi ¥4,400 online, Rikawafuku ¥4,500, Yumeyakata ¥5,280 and Aiwafuku ¥5,500 with a hair set. Couple plans start at ¥7,150 for two (Waraku).",
  },
  {
    q: "Where can you rent a kimono near Kyoto Station?",
    a: "Five of the eight shops have a Kyoto Station store. Waraku and Aiwafuku are 1 minute from the station (Waraku from ¥1,980 plus tax without hair, Aiwafuku ¥5,500 with hair), wargo is 2 minutes away on the 3rd floor of Kyoto Tower at ¥3,300 online with hair, VASARA is 3 minutes from the JR Central Exit at ¥3,400 online and opens at 7:00, and Rikawafuku is 7 minutes from the Central Exit at ¥4,500. All five take the kimono back by 17:30. Read on 31 Dec 2026.",
  },
  {
    q: "Can you rent a kimono in Kyoto on the same day?",
    a: "Yes. wargo welcomes same-day walk-ins and takes same-day bookings online, Kyokomachi accepts walk-ins with a possible wait, VASARA takes online bookings up to 30 minutes before, Okamoto takes same-day bookings online or by phone, Aiwafuku accepts same-day bookings and Waraku runs same-day reception, though it may not take walk-ins at peak times. Booking online by the day before is cheaper at wargo, VASARA and Kyokomachi. Read on each shop's site on 31 Dec 2026.",
  },
  {
    q: "Where can I rent a kimono in Arashiyama?",
    a: "Four of the eight shops have an Arashiyama store: Aiwafuku Togetsukyo (3 minutes from Randen Arashiyama, ¥5,500 with hair), Rikawafuku (3 minutes, ¥4,500), Okamoto (4 minutes, ¥2,980 plus tax) and Waraku (5 minutes, from ¥1,980 plus tax without hair or ¥3,680 plus tax with hair). All four are 5 to 7 minutes from JR Saga-Arashiyama. Returns are by 17:30, or 17:50 at Okamoto. Read on 31 Dec 2026.",
  },
  {
    q: "What time do you have to return a rental kimono in Kyoto?",
    a: "Usually by 17:30 on the same day: wargo, VASARA, Waraku, Rikawafuku, Aiwafuku and Yumeyakata all set 17:30, Okamoto allows until 17:50 and Kyokomachi until 18:00. Next-day return costs extra: ¥1,000 at Okamoto (by 17:00), ¥1,100 at wargo (by 15:00), Kyokomachi (by 16:00), Waraku and Aiwafuku, ¥2,310 at VASARA, and ¥550 or nothing at Yumeyakata depending on the booking time. Read on 31 Dec 2026.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/attractions/kyoto-kimono-rental") },
});

const TITLE = "Kimono Rental Kyoto 2026: 8 Shops, Prices & Kyoto Station";
const DESC =
  "Kimono rental Kyoto: 8 shops compared, basic plans ¥2,980 + tax to ¥5,500, hair sets, English staff, 17:30 returns and 6 shops by Kyoto Station.";

export default function KyotoKimonoRentalPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/kyoto-kimono-rental" />
        {hreflangLinks("/guides/attractions/kyoto-kimono-rental")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/kyoto-kimono-rental" />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
              route: "/guides/attractions/kyoto-kimono-rental",
              headline: TITLE,
              description: DESC,
              updated,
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
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Kimono Rental Kyoto",
                  item: "https://www.japan-travel-kit.com/guides/attractions/kyoto-kimono-rental",
                },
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kimono Rental Kyoto</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Kimono Rental Kyoto 2026: <br />8 Shops, Prices &amp; Kyoto Station
          </h1>
          <p className={styles.heroSubtitle}>
            Eight Kyoto shops side by side — area, base price, hair set, English, return time and
            where to book — sorted by Kyoto Station, Gion &amp; Kiyomizu and Arashiyama, plus the
            Higashiyama loop that ends near the shop.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "8 shops, official prices", "Kyoto Station vs Gion vs Arashiyama"].map((t) => (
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
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest plan</p>
                <p className={styles.verdictStatValue}>¥1,980 + tax (¥2,178), no hair</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>With a hair set</p>
                <p className={styles.verdictStatValue}>From ¥3,300 online (wargo)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Time in the shop</p>
                <p className={styles.verdictStatValue}>45 min to 2 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Return by</p>
                <p className={styles.verdictStatValue}>17:30 same day (Okamoto 17:50, Kyokomachi 18:00)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>Kimono rental in Kyoto costs from ¥1,980 plus tax (¥2,178) without hair</strong>{" "}
              (Waraku&apos;s Set Plan, at Kyoto Station, Gion, Kiyomizu and Arashiyama) and{" "}
              <strong>from ¥3,300 booked online with a hair set</strong> (wargo, 2 minutes from
              Kyoto Station and 1 minute from Gion-Shijo). Allow 45 minutes to 2 hours in the shop
              (Waraku 45–75 minutes, Okamoto 1–1.5 hours, VASARA 1.5–2 hours), and the kimono goes
              back <strong>by 17:30 the same day</strong> at most shops (Okamoto 17:50, Kyokomachi
              18:00). Prices read on each shop&apos;s own site on 31 Dec 2026.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kyotoKimonoAiwafukuGion.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Kyoto kimono rental on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>How Much Is Kimono Rental in Kyoto?</h2>
          <p className={styles.bodyText}>
            The cheapest kimono rental in Kyoto is <strong>Waraku&apos;s Set Plan at ¥1,980 plus
            tax (¥2,178) without hair</strong>, then Okamoto&apos;s Set Plan at ¥2,980 plus tax.
            With a hair set, the cheapest is <strong>wargo at ¥3,300 booked online</strong>, then
            VASARA at ¥3,400 online and Waraku&apos;s All-Inclusive Plan at ¥3,680 plus tax
            (¥4,048). Read on each shop&apos;s own site on 31 Dec 2026. The kimono goes back{" "}
            <strong>by 17:30 the same day</strong> at most shops — Okamoto 17:50, Kyokomachi
            18:00 — and keeping it overnight costs nothing to ¥2,310 extra.
          </p>
          <p className={styles.bodyText}>
            The rest of the price is the hair set and the area. Hair is included at wargo,
            VASARA (standard set), Aiwafuku and in Waraku&apos;s All-Inclusive Plan, ¥500 plus
            tax at Okamoto, ¥1,100 at Kyokomachi, from ¥1,650 at Yumeyakata and a separate
            ¥6,500 plan at Rikawafuku. Booking online is cheaper at wargo, VASARA and
            Kyokomachi. The table below sorts the shops by where you want to walk: Kyoto
            Station, Gion and Kiyomizu, or Arashiyama.
          </p>
        </section>

        {/* R06 (15 Dec), R01 (31 Dec): shop × area table, conclusion row first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By area</span>
          <h2 className={styles.sectionTitle}>
            How Much Is Kimono Rental in Kyoto by Area: Kyoto Station, Gion &amp; Kiyomizu, Arashiyama?
          </h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a first rental, book wargo: ¥3,300 online with the hair set, at Kyoto Station
            or in Gion. For the lowest price, Waraku&apos;s ¥1,980-plus-tax Set Plan runs at all
            four of its Kyoto stores. In Arashiyama, Aiwafuku is the closest to Randen
            Arashiyama (3 minutes); by Kiyomizu-dera, Okamoto is the cheapest and Kyokomachi
            takes returns latest, at 18:00. All eight shops rent men&apos;s kimono.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "Shop", "Walk from the station", "Cheapest plan", "With hair set", "Return (same day; next day)", "Men · couple · kids"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaPriceRows.map((row, idx) => (
                    <tr key={idx} style={row.verdict ? { background: "var(--accent-light, rgba(0,0,0,0.03))" } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>
                        {row.verdict ? <strong>{row.area}</strong> : row.area}
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>
                        {row.url ? (
                          <a href={row.url} target="_blank" rel="noopener noreferrer">{row.shop}</a>
                        ) : (
                          <strong>{row.shop}</strong>
                        )}
                      </td>
                      {[row.walk, row.online, row.hair, row.ret, row.family].map((cell, i) => (
                        <td key={i} className={i === 1 ? styles.tdPrice : undefined} style={{ fontSize: "0.84rem" }}>
                          {row.verdict ? <strong>{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SHOPS_CHECKED_ISO}. Official sources: the shop links in the table, plus{" "}
            <a href="https://en.vasara-h.co.jp/plan3/hair.html" target="_blank" rel="noopener noreferrer">VASARA hair sets</a>,{" "}
            <a href="https://www.kyokomachi-kimono.com/e/faq/" target="_blank" rel="noopener noreferrer">Kyokomachi FAQ</a>,{" "}
            <a href="https://waraku-kimono.jp/en/faq/" target="_blank" rel="noopener noreferrer">Waraku FAQ</a> and{" "}
            <a href="https://ewha-yifu.com/en/shops/kyoto-area/planlist-kyoto/kyoto-basic-plan/" target="_blank" rel="noopener noreferrer">Rikawafuku Basic Plan</a>,{" "}
            <a href="https://waraku-kimono.jp/en/store-info/kyoto/plan-kyoto/kyoto-kimono-set-plan/" target="_blank" rel="noopener noreferrer">Waraku Set Plan</a>,{" "}
            <a href="https://www.okamoto-kimono-en.com/kimono/couple.html" target="_blank" rel="noopener noreferrer">Okamoto Couples Plan</a>{" "}
            and{" "}
            <a href="https://vasara-h.co.jp/plan/shop_plan_index.html?id=20" target="_blank" rel="noopener noreferrer">VASARA Kyoto Station plans</a>.
            Okamoto and Waraku list prices before tax; the others include tax. &quot;Online&quot;
            is the price paid when booking on the shop&apos;s own site. Couple prices are for
            two people. Waraku&apos;s plan page shows ¥3,680 plus tax for the All-Inclusive Plan
            while its Kyoto overview page shows ¥3,980 plus tax, so check the figure at
            checkout. Walking times are as each shop states them.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kyoto kimono rental on Klook →
            </KlookLink>
            <KlookLink href={kyotoGionNightWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion night walking tour →
            </KlookLink>
            <KlookLink href={arashiyamaRickshawTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama rickshaw tour →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Staying the night?</strong> A hotel in Gion or by Kyoto Station puts the shop
            and the 17:30 return on foot; in Arashiyama, it puts the bamboo grove on foot before
            the day trippers arrive.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={whereToStayKyotoAreas[2].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion hotels on Klook →
            </KlookLink>
            <KlookLink href={whereToStayKyotoAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station hotels on Klook →
            </KlookLink>
            <KlookLink href={whereToStayKyotoAreas[3].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama hotels on Klook →
            </KlookLink>
          </div>
          <Stay22Map address={STAY22_KYOTO_MAPS["Gion / Higashiyama"]} label="Gion / Higashiyama" />
        </section>

        {/* Shop price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>8 shops compared</span>
          <h2 className={styles.sectionTitle}>Which Kimono Rental in Kyoto Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Book Okamoto for the lowest price by Kiyomizu and Gion, wargo for hair included by
            Kyoto Station, and Kyokomachi for stated English-speaking staff and the latest
            return. The base women&apos;s plan at each shop, as its own English site lists it,
            with the answer in the first row:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Shop", "Area", "Basic plan", "Hair set", "English", "Return", "Book on"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shopRows.map((row) => (
                    <tr key={row.shop} style={row.verdict ? { background: "var(--accent-light, rgba(0,0,0,0.03))" } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>
                        {row.url ? (
                          <a href={row.url} target="_blank" rel="noopener noreferrer">{row.shop}</a>
                        ) : (
                          <strong>{row.shop}</strong>
                        )}
                      </td>
                      {[row.area, row.basic, row.hair, row.english, row.ret, row.book].map((cell, i) => (
                        <td key={i} className={i === 1 ? styles.tdPrice : undefined} style={{ fontSize: "0.84rem" }}>
                          {row.verdict ? <strong>{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SHOPS_CHECKED_ISO}. Official sources:{" "}
            {shopRows
              .filter((r) => r.url)
              .map((r) => ({ label: r.shop, url: r.url }))
              .concat(shopSources)
              .map((s, i, all) => (
                <span key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  {i < all.length - 1 ? ", " : "."}
                </span>
              ))}{" "}
            Okamoto and Waraku list prices before tax; the other six include tax. Waraku&apos;s
            plan was ¥3,980 plus tax on 27 Nov and ¥3,680 plus tax on 1 Dec, and Kyokomachi&apos;s
            ¥3,300 Set Plan was no longer listed on 15 Dec, so shops do change plans and prices
            by date and the figure at checkout is the one that applies.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kyoto kimono rental on Klook →
            </KlookLink>
            <KlookLink href={kyotoKimonoAiwafukuStation.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station shop on Klook →
            </KlookLink>
            <KlookLink href={kyotoKimonoAiwafukuGion.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion shop on Klook →
            </KlookLink>
            <KlookLink href={kyotoKimonoOokiniArashiyama.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama shop on Klook →
            </KlookLink>
            <GygCompareButton slug="kyoto-kimono-rental" listing={gygKyotoKimono} label="Kyoto kimono rental on GetYourGuide →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Book for the same day:</strong> a kimono morning leaves the afternoon for a
            tea ceremony (see the{" "}
            <Link href="/guides/attractions/kyoto-tea-ceremony">Kyoto tea ceremony prices and best places</Link>, ¥3,300–¥7,000 for a shared session)
            and the evening for a guided walk through Gion (see the{" "}
            <Link href="/guides/attractions/gion-night-walking-tour">Gion night walking tour guide</Link>),
            and you will want data for the maps between them:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={kyotoGionHigashiyamaWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion &amp; Higashiyama walking tour →
            </KlookLink>
            <KlookLink href={kyotoTeaCeremonyMatchaMaking.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto tea ceremony →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            This page is the Kyoto shop comparison. For Kyoto against Tokyo, Kamakura, Osaka and
            Kanazawa as a kimono city, and how a rental plan works in general, see{" "}
            <Link href="/guides/attractions/kimono-rental-japan">kimono rental in Japan: prices and best cities</Link>;
            for the Tokyo version with Senso-ji shops and return times, compare the{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental">Asakusa kimono rental guide</Link>.
          </p>
        </section>

        {/* Kyoto Station */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kyoto Station</span>
          <h2 className={styles.sectionTitle}>Where Can You Rent a Kimono Near Kyoto Station?</h2>
          <p className={styles.bodyText}>
            <strong>Five of the eight shops have a Kyoto Station store, and Waraku and Aiwafuku
            are the closest, 1 minute on foot.</strong> Waraku&apos;s Kyoto Station Store has the
            cheapest plan in the city, ¥1,980 plus tax (¥2,178) without hair or ¥3,680 plus tax
            with it; Aiwafuku Kyoto Ekimae is ¥5,500 with a hair set. <strong>wargo</strong> is 2
            minutes away on the 3rd floor of Kyoto Tower, from ¥3,300 online with hair styling
            and last dressing at 15:30. <strong>VASARA&apos;s Kyoto Station Front Store</strong> is
            3 minutes from the JR Central Exit, ¥3,400 online with a free standard hair set, and
            opens at 7:00 with dressing until 17:00 — the earliest and latest slots of the five.{" "}
            <strong>Rikawafuku</strong> is 7 minutes from the Central Exit at ¥4,500. All five
            take the kimono back by 17:30, and <strong>Yumeyakata&apos;s Gojo Shop</strong> is one
            subway stop north, 3 minutes from Gojo Station on the Karasuma line.
          </p>
          <p className={styles.bodyText}>
            A station shop suits a day that starts and ends on a train, but Higashiyama is
            still a bus or taxi ride away in the outfit. If the walk is the point, dress in
            Kiyomizu or Gion instead; Okamoto has no station shop, and its nearest to JR is the
            Fushimi Inari Shop by JR Inari Station. Last checked: {SHOPS_CHECKED_ISO}, from{" "}
            <a href="https://waraku-kimono.jp/en/store-info/kyoto/ekimae/" target="_blank" rel="noopener noreferrer">waraku-kimono.jp</a>,{" "}
            <a href="https://aiwafuku.com/shop/kyotoekimae" target="_blank" rel="noopener noreferrer">aiwafuku.com</a>,{" "}
            <a href="https://kyotokimonorental.com/en/shop/5" target="_blank" rel="noopener noreferrer">kyotokimonorental.com</a>,{" "}
            <a href="https://en.vasara-h.co.jp/shop/detail.html?id=20" target="_blank" rel="noopener noreferrer">en.vasara-h.co.jp</a>,{" "}
            <a href="https://ewha-yifu.com/en/shops/kyoto-area/ekimae/" target="_blank" rel="noopener noreferrer">ewha-yifu.com</a>{" "}
            and{" "}
            <a href="https://en-kyoto.yumeyakata.com/" target="_blank" rel="noopener noreferrer">en-kyoto.yumeyakata.com</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuStation.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station kimono rental on Klook →
            </KlookLink>
            <KlookLink href={kyotoKimonoMimosaStation.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Station shop with luggage storage →
            </KlookLink>
          </div>
        </section>

        {/* R01 (31 Dec): same day / walk-in */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Same day</span>
          <h2 className={styles.sectionTitle}>Can You Rent a Kimono in Kyoto on the Same Day?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Yes — wargo says same-day walk-ins are welcome, and Kyokomachi takes
            walk-ins with a possible wait.</strong> VASARA takes online bookings up to 30 minutes
            before the slot, Okamoto takes same-day bookings online or by phone, and Aiwafuku and
            Waraku accept same-day bookings, though Waraku warns it may turn walk-ins away at
            peak times. A walk-in usually pays more: Kyokomachi&apos;s ¥4,400 price needs an
            online booking by the day before (¥5,500 walking in), and wargo is ¥3,300 online
            against ¥4,400 in the store.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Shop", "Walk in without a booking", "Book for the same day", "Free cancellation"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sameDayRows.map((row) => (
                    <tr key={row.shop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>
                        <a href={row.url} target="_blank" rel="noopener noreferrer">{row.shop}</a>
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>{row.walkIn}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.sameDayBooking}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.cancel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SHOPS_CHECKED_ISO}, on each shop&apos;s own site (linked in the table).
            &quot;Not stated&quot; means the shop&apos;s English pages do not say either way. The
            last dressing slot is 15:30 at wargo and Rikawafuku and 17:00 at VASARA, so a
            same-day walk-in after lunch still leaves only a few hours before the 17:30 return.
          </p>
        </section>

        {/* R06 (15 Dec): Arashiyama */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Arashiyama</span>
          <h2 className={styles.sectionTitle}>Where Can I Rent a Kimono in Arashiyama?</h2>
          <p className={styles.bodyText}>
            <strong>Four of the eight shops have an Arashiyama store, all 3 to 5 minutes from
            Randen Arashiyama Station:</strong> Aiwafuku Togetsukyo (3 minutes; 5 from JR
            Saga-Arashiyama) at ¥5,500 with an easy hair set, Rikawafuku (3 minutes) at ¥4,500,
            Okamoto (4 minutes) at ¥2,980 plus tax with hair from ¥500 plus tax and returns
            until 17:50, and Waraku (5 minutes) from ¥1,980 plus tax without hair or ¥3,680 plus
            tax (¥4,048) with it. The other three take the kimono back by 17:30.
          </p>
          <p className={styles.bodyText}>
            Dress in Arashiyama only if the whole day is there: the bamboo grove, Togetsukyo
            and Tenryu-ji are on foot, but Gion is a cross-city trip with the clock running.
            Okamoto lets you hand the kimono back at another of its shops for ¥1,500 per person
            when Arashiyama is involved. Last checked: {SHOPS_CHECKED_ISO}, from{" "}
            <a href="https://waraku-kimono.jp/en/kyoto-en" target="_blank" rel="noopener noreferrer">waraku-kimono.jp</a>,{" "}
            <a href="https://www.okamoto-kimono-en.com/returnplan/" target="_blank" rel="noopener noreferrer">okamoto-kimono-en.com</a>,{" "}
            <a href="https://ewha-yifu.com/en/shops/kyoto-area/planlist-kyoto/kyoto-basic-plan/" target="_blank" rel="noopener noreferrer">ewha-yifu.com</a>{" "}
            and{" "}
            <a href="https://aiwafuku.com/en-kimono-rental-kyoto/" target="_blank" rel="noopener noreferrer">aiwafuku.com</a>.
            A rickshaw through the grove suits the outfit — see the{" "}
            <Link href="/guides/attractions/arashiyama-rickshaw-tour">Arashiyama rickshaw tour guide</Link>.
            Coming in by river? The{" "}
            <Link href="/guides/attractions/hozugawa-river-boat-ride">Hozugawa River Boat Ride</Link>{" "}
            (¥6,000, about 2 hours from Kameoka) lands just upstream of Togetsukyo, and spray can reach the
            seats, so collect the kimono after the boat rather than before.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoOokiniArashiyama.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama kimono rental on Klook →
            </KlookLink>
            <KlookLink href={arashiyamaRickshawTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama rickshaw tour →
            </KlookLink>
          </div>
        </section>

        {/* R06 (15 Dec): Kiyomizu */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kiyomizu-dera</span>
          <h2 className={styles.sectionTitle}>Where Can I Rent a Kimono Near Kiyomizu-dera?</h2>
          <p className={styles.bodyText}>
            <strong>Okamoto is the cheapest near Kiyomizu-dera, and Kyokomachi takes returns
            the latest.</strong> Okamoto has three shops on the slopes (Main, Kiyomizu and
            Kiyomizu-Higashiyama) at ¥2,980 plus tax, back by 17:50; Kyokomachi, by the
            Kiyomizu-michi bus stop and 8 minutes&apos; walk from the temple, is ¥4,400 online
            or ¥5,500 with hair, back by 18:00. Waraku, Rikawafuku and Aiwafuku (two stores,
            one a minute from the Yasaka Pagoda) also have Kiyomizu shops.
          </p>
          <p className={styles.bodyText}>
            City Bus 206 from Kyoto Station stops at Kiyomizu-michi, so a Kiyomizu shop is one
            bus ride from the train. Last checked: {SHOPS_CHECKED_ISO}, from{" "}
            <a href="https://www.okamoto-kimono-en.com/kimono/setPlan.html" target="_blank" rel="noopener noreferrer">okamoto-kimono-en.com</a>{" "}
            and{" "}
            <a href="https://www.kyokomachi-kimono.com/e/access/" target="_blank" rel="noopener noreferrer">kyokomachi-kimono.com</a>.
            The walking route from the temple down to Gion is set out below.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kiyomizu kimono rental on Klook →
            </KlookLink>
            <KlookLink href={kyotoGionNightWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion night walking tour →
            </KlookLink>
          </div>
        </section>

        {/* English */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>English</span>
          <h2 className={styles.sectionTitle}>Which Kimono Rental in Kyoto Has English-Speaking Staff?</h2>
          <p className={styles.bodyText}>
            <strong>Kyokomachi states on its own site that it has English- and Chinese-speaking
            staff</strong>, at a shop right by the Kiyomizu-michi bus stop and
            about 8 minutes on foot from Kiyomizu-dera, with the Kyokomachi Plan at ¥4,400 online
            and a same-day return as late as 18:00. Aiwafuku&apos;s Kiyomizu / Yasaka Pagoda store
            lists English- and Chinese-speaking staff daily on its Klook page.
          </p>
          <p className={styles.bodyText}>
            The other six do not state staff languages, but every one of the eight has an
            English website with English online booking, so the plan, the time slot and the
            return option can all be fixed before you arrive. Last checked: {SHOPS_CHECKED_ISO},
            from{" "}
            <a href="https://www.kyokomachi-kimono.com/e/" target="_blank" rel="noopener noreferrer">kyokomachi-kimono.com</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Aiwafuku Kiyomizu on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Area comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Should You Rent a Kimono in Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Three areas, and they are not substitutes. The column that decides it for most
            people is the second one — what you can reach on foot while you are dressed:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "What you can walk to", "Why book here", "What to watch"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.area}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.walkTo}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Shop locations and walking times are as the individual listings state them, read on{" "}
            {CHECKED}. For prices, see the shop table above, read from each shop&apos;s own
            site; Klook listings change prices by date, so open a listing for the figure on
            your date.
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kiyomizu / Yasaka Pagoda shop →
            </KlookLink>
            <KlookLink href={kyotoKimonoOokiniArashiyama.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama shop →
            </KlookLink>
            <KlookLink href={kyotoKimonoAiwafukuStation.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station shop →
            </KlookLink>
          </div>
        </section>

        {/* Plans */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Plans</span>
          <h2 className={styles.sectionTitle}>What Is Included (Hair, Obi, Bag)?</h2>
          <p className={styles.bodyText}>
            <strong>The kimono, obi, bag, tabi socks and sandals are in every base plan; hair
            is the part that differs.</strong> Okamoto&apos;s ¥2,980 Set Plan is a
            kimono, obi, bag, tabi and sandals as a matched set, with the undergarments and a
            towel, and a scarf in winter. wargo includes hair styling in its ¥3,300 price;
            Rikawafuku&apos;s Basic Plan does not, and Yumeyakata charges from ¥1,650 for hair
            with ornaments sold from ¥770. Read on the shops&apos; own sites on 15 Dec 2026.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Beyond that, the price moves on the grade of the kimono and the extras rather than
            on what is in the bag:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan", "What it comes with", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.included}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Inclusions as each listing describes them, read on {CHECKED}. Plans vary by shop, so
            read the one you are booking — the two things worth confirming are whether the hair
            set is included and what the return options are.
          </p>
        </section>

        {/* Return times */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The deadline</span>
          <h2 className={styles.sectionTitle}>What Time Do You Have to Return a Rental Kimono?</h2>
          <p className={styles.bodyText}>
            <strong>By 17:30 the same day at six of the eight shops</strong> — wargo, VASARA,
            Waraku, Rikawafuku, Aiwafuku and Yumeyakata — with Okamoto open for returns until
            17:50 and Kyokomachi until 18:00. Keeping it overnight costs extra: Okamoto charges
            ¥1,000 for return by 17:00 the next day (ID and a ¥10,000 cash deposit), or hotel
            return from ¥1,500 before tax. wargo charges ¥1,100 for return by 15:00 the next
            day; Kyokomachi ¥1,100 for return by 16:00; Waraku and Aiwafuku ¥1,100; VASARA
            ¥2,310; and Yumeyakata ¥550 for bookings between 9:00 and 11:59 or nothing for
            bookings between 12:00 and 16:00 (¥1,100 regular), for return by 17:00 the next day.
            Last checked: {SHOPS_CHECKED_ISO}, from{" "}
            <a href="https://www.okamoto-kimono-en.com/returnplan/" target="_blank" rel="noopener noreferrer">okamoto-kimono-en.com</a>,{" "}
            <a href="https://kyotokimonorental.com/en/shop/5" target="_blank" rel="noopener noreferrer">kyotokimonorental.com</a>,{" "}
            <a href="https://www.kyokomachi-kimono.com/e/faq/" target="_blank" rel="noopener noreferrer">kyokomachi-kimono.com</a>,{" "}
            <a href="https://aiwafuku.com/shop/kyotoekimae" target="_blank" rel="noopener noreferrer">aiwafuku.com</a>,{" "}
            <a href="https://waraku-kimono.jp/en/store-info/kyoto/plan-kyoto/kyoto-kimono-mens-plan/" target="_blank" rel="noopener noreferrer">waraku-kimono.jp</a>,{" "}
            <a href="https://vasara-h.co.jp/plan/shop_plan_index.html?id=20" target="_blank" rel="noopener noreferrer">vasara-h.co.jp</a>{" "}
            and{" "}
            <a href="https://www.en-kyoto.yumeyakata.com/return/" target="_blank" rel="noopener noreferrer">en-kyoto.yumeyakata.com</a>.
          </p>
          <p className={styles.bodyText}>
            <strong>Same day, and typically by 17:30.</strong> The Yumeyakata listing is the one
            that spells out all three routes rather than burying them: back to the shop{" "}
            <strong>by 17:30 on the day</strong>, between{" "}
            <strong>09:00 and 17:00 the following day for an additional fee</strong>, or{" "}
            <strong>returned by post for a fee</strong>. Other Kyoto shops set their own
            deadlines, so read your own listing — but the shape is the same everywhere.
          </p>
          <p className={styles.bodyText}>
            Three consequences, in the order they will bite. First,{" "}
            <strong>the deadline does not move for a late start</strong>, so a 09:00 dressing
            slot and a 13:00 one buy very different days — take the earliest you can stand.
            Second, <strong>the last stop has to be near the shop</strong>, which is the entire
            reason the walking route below runs Kiyomizu-dera first and Gion last. Third, if you
            want Gion after dark — and the lanes genuinely are better once the day trippers have
            gone — then the <strong>paid next-day return</strong> is the thing to buy, not a
            later dressing slot.
          </p>
          <p className={styles.bodyText}>
            One shop-level detail worth having: the Aiwafuku branches let you{" "}
            <strong>return at any of their six Kyoto stores</strong>, which converts the walk
            back from a constraint into a choice — dress in Gion, finish near the station, hand
            it in there. Return terms read on {CHECKED}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoYumeyakata.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Yumeyakata — next-day and postal return →
            </KlookLink>
            <KlookLink href={kyotoKimonoAiwafukuGion.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Aiwafuku Gion — return at any branch →
            </KlookLink>
          </div>
        </section>

        {/* Walking route */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The route</span>
          <h2 className={styles.sectionTitle}>Where Should You Walk in a Kimono in Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The Higashiyama loop, run downhill and ending in Gion — about 25 minutes of walking
            end to end if you do not stop, which of course you will. Hours are from each
            temple&apos;s own site and Kyoto City&apos;s official tourism pages, read on{" "}
            {CHECKED}:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Stop", "Hours", "Why it is in this order"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two notes on the order. <strong>Kiyomizu-dera opens at 6:00</strong>, hours before
            anything else in Kyoto, so an early dressing slot genuinely buys you the slopes
            without the crowds — this is the one Kyoto attraction where being early is not a
            platitude. And <strong>Yasaka Shrine is open at all hours and free</strong>, which
            makes it the flexible stop: if you are running against the return deadline, it is
            the one you can do on the way back rather than on the way through. Our{" "}
            <Link href="/guides/attractions/things-to-do-kyoto">things to do in Kyoto guide</Link>{" "}
            sets out how the rest of a Kyoto day fits around Higashiyama, and{" "}
            <Link href="/guides/transport/kyoto-transportation">getting around Kyoto</Link>{" "}
            covers the buses, which are how you reach the bottom of these slopes.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Kiyomizu-dera gate times from kiyomizudera.or.jp; Kodai-ji hours and admission from
            kodaiji.com; Yasaka Shrine and Hokan-ji from Kyoto City&apos;s official tourism
            pages. All read on {CHECKED} and subject to change — special night viewings run on
            their own timetables. Kiyomizu-dera&apos;s regular admission is published
            inconsistently across official pages, so no figure for it is quoted here.
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How to Book Kyoto Kimono Rental</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={kyotoKimonoMisakiGion.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion shop with a photo shoot →
            </KlookLink>
            <KlookLink href={kyotoKimonoMimosaStation.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Station shop with luggage storage →
            </KlookLink>
          </div>
        </section>

        {/* Crowds and seasons */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Seasons &amp; crowds</span>
          <h2 className={styles.sectionTitle}>Kimono vs Yukata in Winter?</h2>
          <p className={styles.bodyText}>
            <strong>Rent a kimono in winter; yukata are summer wear.</strong> Rikawafuku offers
            yukata and summer kimono in the summer season, and wargo and Yumeyakata sell yukata
            as separate summer plans. For the cold, Okamoto&apos;s Set Plan adds a scarf in
            autumn and winter, and Yumeyakata rents boots instead of zori for ¥1,650 (¥3,300 in
            March). With returns at 17:30, a morning slot leaves the most
            daylight. Last checked: 2026-12-15, on each shop&apos;s own site.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>When does Kyoto kimono rental sell out?</h3>
          <p className={styles.bodyText}>
            Twice a year, hard. The <strong>cherry fortnight</strong> — late March into mid-April
            — and the <strong>autumn colour weeks</strong>, roughly mid-November into early
            December, are when the slots and the better designs go first, and when the
            Higashiyama slopes are at their most crowded anyway. Those are the periods to book
            weeks out rather than days. Outside them, a week ahead is comfortable, and a quiet
            weekday can be same-day.
          </p>
          <p className={styles.bodyText}>
            Summer is its own case. From about June to September the heat and humidity make a
            full kimono genuinely uncomfortable, and the shops know it: the{" "}
            <strong>yukata</strong> is lighter, unlined and cooler, and several Kyoto listings
            let a summer booking be swapped for an equivalent yukata when you arrive. It is also
            the right look for a festival evening. Winter is the quiet season and the shops
            layer under the kimono for it, but the stone slopes are cold and the daylight is
            short against a 17:30 deadline.
          </p>
          <p className={styles.bodyText}>
            A kimono day also pairs naturally with the other two things Kyoto asks you to book
            rather than turn up to. A{" "}
            <Link href="/guides/attractions/tea-ceremony-japan">tea ceremony</Link> is the
            obvious one — a seated, indoor hour in the middle of a walking day — and a{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">two-week Japan itinerary</Link>{" "}
            shows where a Kyoto day of this shape usually lands in a longer trip.
          </p>
        </section>

        <EsimCtaBottom />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Want to see a maiko after a day in kimono? The{" "}
            <Link href="/guides/attractions/kyoto-maiko-dinner" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Kyoto maiko dinner
            </Link>{" "}
            guide covers the price, how to book and what to expect, including the one-hour Gion Corner show.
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

        <KlookTourPicks
          heading="Kyoto Shops, by Area"
          intro="The same decision as the table above, as four bookings. The first two are Higashiyama — inside the walking route; the third is Arashiyama; the fourth is the station, for a day that starts and ends on a shinkansen. Klook prices change by date, so open a listing for the current figure, the return deadline and what the plan includes."
          tours={[kyotoKimonoAiwafukuGion, kyotoKimonoAiwafukuKiyomizu, kyotoKimonoOokiniArashiyama, kyotoKimonoAiwafukuStation]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 29 Dec 2026 (task jtk-20261229-01): the night after the kimono day. */}
            <Link href="/guides/attractions/kyoto-ryokan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Ryokan 2026: 12 Stays by Area &amp; Price</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: the grove, the walk and who needs a guide. */}
            <Link href="/guides/attractions/arashiyama-bamboo-forest-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Arashiyama Bamboo Forest Tour (2026): Best Time, Tours and Routes From Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the shrine as a guided walk, with the hike time and trains. */}
            <Link href="/guides/attractions/fushimi-inari-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M6 11h12M8 7v14M16 7v14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fushimi Inari Tour 2026: Hike Time, Hours &amp; Best Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 4 Nov 2026: the Gion evening as a booked tour. */}
            <Link href="/guides/attractions/gion-night-walking-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Gion Night Walking Tour 2026: Times, Types &amp; Photo Rules</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-kyoto-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Kyoto Tickets: Prices, Hours &amp; Booking</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sagano-romantic-train-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sagano Romantic Train Tickets: Winter Closure Dec 30–Feb 28</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kimono-rental-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4 4 4-3 3v11H7V10L4 7z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kimono Rental in Japan 2026: Prices, Where to Rent &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/asakusa-kimono-rental" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Asakusa Kimono Rental (2026): Return Times, Hair Sets and Where to Photograph</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 21V10l8-6 8 6v11" />
                  <path d="M4 21h16" />
                  <path d="M12 4v17" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Kyoto (2026): Temples, Timing and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tea-ceremony-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
                  <path d="M17 9h2a2 2 0 0 1 0 4h-2" />
                  <path d="M3 21h16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tea Ceremony in Tokyo: Best Experiences, Prices &amp; Kyoto Options</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3 7h-6l3-7z" />
                  <line x1="12" y1="9" x2="12" y2="21" />
                  <line x1="6" y1="21" x2="18" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto and Nara Day Tour From Osaka (2026): Which Itinerary to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-14-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Transportation (2026): Routes to Each Sight &amp; Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>More Things to Do in Japan →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book the area, then the morning</h2>
            <p className={styles.ctaBannerDesc}>
              Gion and Kiyomizu for the walk, Arashiyama for a bamboo day, the station for a
              train day — then take the earliest dressing slot, because the return deadline will
              not move for you. In the cherry fortnight and the autumn weeks, book weeks out.
              Check the return rule and the cancellation window on your own listing before you
              pay; both are set per shop.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={kyotoKimonoAiwafukuGion.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Gion kimono rental on Klook →
              </KlookLink>
              <KlookLink href={kyotoHighlightBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Kyoto highlights bus tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
