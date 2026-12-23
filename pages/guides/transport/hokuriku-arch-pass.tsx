import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import BookingEsimCard from "../../../components/BookingEsimCard";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  hokurikuArchPass,
  kanazawaHotels,
  klookEsim,
  shinkansenTokyoKanazawa,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoTakayamaKanazawaDayTour,
  toyamaHotels,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import ThunderbirdLine from "../../../components/ThunderbirdLine";
import { hreflangLinks } from "../../../components/Hreflang";
import HokurikuArchExtras from "../../../components/HokurikuArchExtras";
import Stay22Map from "../../../components/Stay22Map";

/**
 * ---------------------------------------------------------------------------
 * /guides/transport/hokuriku-arch-pass — written 4 Nov 2026
 *
 * Sourcing, all read on 4 November 2026 unless a row carries its own date:
 *
 *   - westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/
 *     for the ¥35,000 / ¥17,500 price, validity, coverage, exclusions, eligibility,
 *     purchase and refund rules. Read directly.
 *   - jreast.co.jp answers automated reads with HTTP 403, so its pass page, its
 *     transportation conditions and its 28 January 2026 press release were read
 *     through a jreast.co.jp-restricted search index. That is the source for the
 *     Narita Express wording.
 *   - tickets.jr-odekake.net, JR West's e5489 Shinkansen e-Ticket page (purchases
 *     from 14 March 2026), for ¥14,400 Tokyo–Kanazawa and ¥8,970 Kanazawa–Nagano,
 *     normal season. Read directly.
 *   - westjr.co.jp HOKURIKU One-way Ticket and HARUKA One-way Ticket pages for
 *     ¥6,500 Kyoto–Kanazawa and ¥1,900 Kansai Airport–Osaka. Both are visitor
 *     discount tickets. The HARUKA page warns of a price change for tickets sold
 *     from 1 November 2026 without printing the new figure on the page read here.
 *
 * Carried from our own pages with their dates: the N'EX ¥3,140 / ¥5,200 and the
 * monorail ¥520 (tokyo-wide-pass), JR Pass prices (data/jr-fares.json), JR EAST
 * PASS prices (jr-east-pass) and the Tokaido fares (tokyo-to-osaka-shinkansen).
 *
 * Re-read on 15 November 2026 (Rank R06): the JR West pass page (prices, valid
 * trains, exclusions, channels, refunds unchanged), the HOKURIKU One-way Ticket
 * page (¥6,500 / ¥8,000 unchanged) and the HARUKA One-way Ticket page, which now
 * says the price changed for tickets sold from 1 November 2026 and prints ¥1,900
 * to Osaka and ¥2,700 to Kyoto. JR East's pass and transportation-conditions pages
 * were read through a jreast.co.jp-restricted search index (N'EX wording). JR
 * East's 1 October 2026 press release (jreast.co.jp/press/2026/20261001_ho02.pdf,
 * read directly) is the source for the Arch Pass holder benefits in Toyama,
 * Ishikawa and Fukui (1 Oct 2026 – 5 May 2027) and for the eki-net
 * "Tokuda-ne Special 28" ¥7,200 Tokyo–Kanazawa fare (weekdays 7–17 Dec 2026).
 *
 * Re-read on 22 November 2026 (Rank R02): the JR West pass page (¥35,000 / ¥17,500,
 * "current as of January 28, 2026"; seat-reservation and refund rules unchanged), JR
 * West's "Exchanging E-Tickets" guide (westjr.co.jp/global/en/howto/guide/emco/), the
 * HOKURIKU One-way (¥6,500 / ¥8,000) and HARUKA One-way (¥1,900 / ¥2,700) pages, all
 * read directly, and JR East's 28 January 2026 press release
 * (jreast.co.jp/e/press/pdf/0128_pass_en.pdf, read directly): ¥30,000 → ¥35,000 adult,
 * ¥15,000 → ¥17,500 child, sold from 14 March 2026, with the area expanded to the Tokyo
 * metropolitan area, the Chuo Line and the Oito Line. JR East's pass page was read
 * through a jreast.co.jp-restricted search index (same price).
 *
 * Re-read on 30 November 2026 (Rank R02, third round), all by node fetch: JR West's pass
 * page (the global/en/ticket/hokuriku-arch-pass/ address redirects to it; ¥35,000 /
 * ¥17,500, HARUKA and THUNDERBIRD named, Hokuriku Shinkansen Tsuruga⇔Tokyo), JR East's
 * pass page (now readable directly; ¥35,000 / ¥17,500 and its own "approximately 38,000
 * yen" Narita → Kanazawa → Nagano → Narita example), the HOKURIKU One-way (¥6,500 /
 * ¥8,000) and HARUKA One-way (¥1,900 / ¥2,700) pages, and the e5489 page (¥14,400
 * Kanazawa–Tokyo, ¥8,970 Kanazawa–Nagano, ¥16,380 Tsuruga–Tokyo, normal season). Both
 * operators print the name as "Hokuriku Arch Pass" — no "Tokyo-Osaka" prefix — so the
 * title leads with that. Kyoto–Osaka / Kyoto–Shin-Osaka ¥580 is JR West's special fare
 * (press PDF 240515_00_press_keihanshin_unchin.pdf, 別紙4), read 27 Nov 2026 for
 * kansai-area-pass. Nozomi Shin-Osaka–Tokyo ¥14,720 at the window is from
 * tokyo-to-osaka-shinkansen (JR Central / JR West release, read 21 Nov 2026).
 *
 * Re-read on 7 December 2026 (Rank R03, fourth round), all by node fetch: JR West's pass page
 * (¥35,000 / ¥17,500, "current as of January 28, 2026"), JR East's pass page (¥35,000 / ¥17,500,
 * Tokaido Shinkansen excluded, "approximately 38,000 yen" example), the HOKURIKU One-way (¥6,500 /
 * ¥8,000) and HARUKA One-way (¥1,900 / ¥2,700) pages, and the e5489 Shinkansen e-Ticket page
 * (shnId=125000391: Tokyo–Kanazawa ¥14,400, Kanazawa–Nagano ¥8,970, Tsuruga–Tokyo ¥16,380). Klook
 * activity 2781 answers node fetch with 403; it was confirmed live through a klook.com-restricted
 * search index the same day. Removed as out of date: the Kurobe Gorge Railway benefit (ended
 * 30 Nov 2026) and the eki-net ¥7,200 fare for 7–17 Dec 2026 (its sale window, one month to 28
 * days before travel, had closed). The title, H1, og:title, JSON-LD headline and breadcrumb now
 * share one string, as Google was showing this page under a slug-like "hokuriku arch pass".
 *
 * Re-read on 14 December 2026 (Rank R02, task jtk-20261214-R02), all by node fetch: JR West's and JR
 * East's pass pages (¥35,000 / ¥17,500 unchanged; JR East: "you can get on and off at any station along
 * the way"), HOKURIKU One-way (¥6,500 / ¥8,000), HARUKA One-way (¥1,900 / ¥2,700) and e5489 (¥14,400 /
 * ¥8,970 / ¥16,380). New tables — Tokaido vs Arch Pass, stopovers with JR West timetable times, and the
 * pick-up stations — live in components/HokurikuArchExtras.tsx so the four translations print the same
 * figures. Title and meta unchanged (four past changes; the cap is two).
 *
 * Deliberately absent: the regular Kanazawa–Kyoto fare and the peak-season Hokuriku
 * prices, neither of which could be read from an operator. The rounded reference
 * values in data/jr-fares.json (Tokyo–Kanazawa 14,380, Kanazawa–Kyoto 8,420) are not
 * operator figures and are not used here; its Kyoto–Osaka 580 and JR Pass
 * 50,000 / 53,000 agree with the operator figures. No Klook price appears.
 * ---------------------------------------------------------------------------
 */

const CHECKED = checkedLabel("2026-11-04");
/** Re-check of the JR West and JR East pass pages, HOKURIKU, HARUKA and e5489 pages. */
const RECHECKED_ISO = "2026-12-14";
const RECHECKED = checkedLabel(RECHECKED_ISO);
const WEST_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const WEST_ETICKET_URL = "https://www.westjr.co.jp/global/en/howto/guide/emco/";
const EAST_JAN_PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const EAST_TERMS_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch_terms.html";
const EAST_PRESS_URL = "https://www.jreast.co.jp/press/2026/20261001_ho02.pdf";
const NEX_CHECKED = checkedLabel("2026-10-30");
const MONORAIL_CHECKED = checkedLabel("2026-10-25");
const JR_PASS_CHECKED = checkedLabel("2026-10-30");
const EAST_CHECKED = checkedLabel("2026-11-03");

const ROUTE = "/guides/transport/hokuriku-arch-pass";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const ADULT = "¥35,000";
const CHILD = "¥17,500";

/** One string for <title>, H1, og:title and the JSON-LD headline (Google was showing a slug-like title). */
const TITLE = "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?";
const DESCRIPTION =
  "JR Hokuriku Arch Pass price: ¥35,000 adult, ¥17,500 child for 7 days, Tokyo to Osaka via Kanazawa. Coverage, route and break-even vs tickets and JR Pass.";
const E5489_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=125000391";
const HOKURIKU_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
/** JR East's 1 Oct 2026 press release (holder benefits) was last read on this date. */
const PRESS_CHECKED_ISO = "2026-11-30";

/** Table 1 — the price, by where you buy it, and who may hold it. Row 1 is the answer. */
const priceRows = [
  {
    item: "The answer",
    value: `${ADULT} / ${CHILD}`,
    note: "Adult / child, 7 days, the same price online, from an overseas agency or in Japan. Up from ¥30,000 / ¥15,000 for passes sold from 14 March 2026. JR West sets it by the date you buy, not the date you exchange or travel.",
  },
  {
    item: "Before 14 March 2026",
    value: "¥30,000 / ¥15,000",
    note: "The old adult / child price in JR East's 28 January 2026 press release. The same release widened the area to the Tokyo metropolitan area, the Chuo Line and the Oito Line.",
  },
  {
    item: "Overseas travel agency (exchange order or E-TICKET)",
    value: ADULT,
    note: "Listed by JR West and JR East. Exchange it within 3 months of issue, in Japan, with your passport. Klook sells this version.",
  },
  {
    item: "JR-WEST Online Train Reservation",
    value: ADULT,
    note: "Opens one month before boarding at 10:00 JST. Credit card only; virtual and numberless cards are refused.",
  },
  {
    item: "JR-EAST Train Reservation",
    value: ADULT,
    note: "JR East's own online channel. Pick-up in Japan with the original passport; a photocopy is not accepted.",
  },
  {
    item: "Travel agency in Japan",
    value: ADULT,
    note: "Listed by JR West, up to one month before your first day.",
  },
  {
    item: "Adult (12 and over)",
    value: ADULT,
    note: `Seven-day pass. JR West and JR East both print this figure. A page quoting ¥30,000 or ¥25,500 is out of date. Checked ${CHECKED}.`,
  },
  {
    item: "Child (6 to 11)",
    value: CHILD,
    note: "Exactly half. Age is taken on the day the exchange order is issued or the pass is bought.",
  },
  {
    item: "Children 1 to 5",
    value: "Free, up to two",
    note: "Per adult or child pass holder. A third child needs a child pass, and so does any child using a reserved seat alone or travelling alone.",
  },
  {
    item: "Validity",
    value: "7 consecutive days",
    note: "Calendar days, 00:00 on the first day to 24:00 on the last, Japan time. The only length sold. Delays do not extend it.",
  },
  {
    item: "Who can use it",
    value: "Temporary Visitors",
    note: "A foreign-government passport and Temporary Visitor entry status. Japanese nationals cannot use it, including those with permanent residence abroad.",
  },
];

/** Table 2 — coverage. */
const coverageRows = [
  {
    service: "The answer",
    allowed: "Tokyo → Kanazawa → Osaka",
    note: "Hokuriku Shinkansen to Tsuruga, Thunderbird to Kyoto and Osaka, Haruka to Kansai Airport, N'EX to Narita, Tokyo Monorail to Haneda. Not the Tokaido Shinkansen (Nozomi, Hikari, Kodama) or the Sanyo Shinkansen.",
  },
  {
    service: "JR East lines in the Tokyo area, the Chuo Line and the Oito Line",
    allowed: "✓ Added 14 Mar 2026",
    note: "JR East's 28 January 2026 release expanded the area to these lines for passes valid from 14 March 2026. The exact edges are on the JR West and JR East maps.",
  },
  {
    service: "Hokuriku Shinkansen, Tokyo ⇄ Tsuruga",
    allowed: "✓ Included",
    note: "The spine of the pass, through Karuizawa, Nagano, Toyama and Kanazawa. Book seats before boarding. The Kagayaki is all-reserved, so it has no non-reserved car.",
  },
  {
    service: "Limited Express Thunderbird",
    allowed: "✓ Included",
    note: "Named by JR West. It carries you from Tsuruga into Kyoto and Osaka, and reserved seats must be booked before boarding.",
  },
  {
    service: "Limited Express Haruka (Kansai Airport)",
    allowed: "✓ Included",
    note: "Also named by JR West. This is what makes Kansai Airport the natural exit from the pass.",
  },
  {
    service: "Narita Express",
    allowed: "✓ Included",
    note: "JR East's conditions address pass holders boarding the N'EX, and Klook's listing names it. JR West's page does not mention it. Without a reservation, take any empty seat.",
  },
  {
    service: "Tokyo Monorail",
    allowed: "✓ Included",
    note: "Named by JR West, and the pass's link to Haneda.",
  },
  {
    service: "JR West and JR East Special Rapid, Rapid and Local trains",
    allowed: "✓ Inside the map area",
    note: "JR West lists Toyama, Ishikawa, Fukui, Shiga, Kyoto and Nara as destinations, and the exact limits are on its map image. Check the map for anywhere else, including Kobe and Himeji.",
  },
  {
    service: "IR Ishikawa, Ainokaze Toyama and Hapi-Line Fukui",
    allowed: "◐ Named segments only",
    note: "Kanazawa–Tsubata (IR Ishikawa), Toyama–Takaoka (Ainokaze) and Echizen-Hanando–Fukui (Hapi-Line), end to end. Getting off anywhere else is not covered.",
  },
  {
    service: "Tokaido Shinkansen, Tokyo ⇄ Shin-Osaka",
    allowed: "✗ Never",
    note: "The exclusion that decides the pass. The obvious Tokyo–Osaka train is the one you cannot take.",
  },
  {
    service: "Sanyo Shinkansen, Shin-Osaka ⇄ Hakata",
    allowed: "✗ Never",
    note: "So Hiroshima and Fukuoka are out, and a pass from JR West's wider range or the JR Pass is the route there.",
  },
  {
    service: "Hayabusa and Komachi",
    allowed: "✗ Extra ticket",
    note: "On the Tohoku and Yamagata Shinkansen inside the area, a separate limited express ticket is required.",
  },
  {
    service: "Green Car, GranClass and sleepers",
    allowed: "✗ Extra charge",
    note: "Green and GranClass need separate tickets, and sleeper cars cannot be used at all.",
  },
];

/** Table 3 — only fares an operator prints, one adult, normal season. */
const fareRows = [
  {
    journey: "Narita Airport → Tokyo, N'EX",
    fare: "¥3,140",
    source: `JR East, read ${NEX_CHECKED}`,
    note: "¥5,200 for the N'EX round-trip ticket.",
  },
  {
    journey: "Haneda ⇄ Hamamatsucho, Tokyo Monorail",
    fare: "¥520",
    source: `Tokyo Monorail, read ${MONORAIL_CHECKED}`,
    note: "The cheaper way into the route.",
  },
  {
    journey: "Tokyo → Kanazawa, reserved Ordinary",
    fare: "¥14,400",
    source: `JR West e5489 Shinkansen e-Ticket, ${RECHECKED}`,
    note: "Normal season, for purchases from 14 March 2026. JR West states that peak, busy and off-peak prices differ. ¥16,380 to Tsuruga.",
  },
  {
    journey: "Kanazawa ⇄ Nagano, reserved Ordinary",
    fare: "¥8,970",
    source: `JR West e5489 Shinkansen e-Ticket, ${RECHECKED}`,
    note: "Normal season. Used only in the side-trip row below.",
  },
  {
    journey: "Kanazawa → Kyoto, HOKURIKU One-way Ticket",
    fare: "¥6,500",
    source: `JR West, ${RECHECKED}`,
    note: "A visitor discount ticket covering the shinkansen to Tsuruga and the Thunderbird. ¥8,000 to Osaka. JR West's page dates its prices to February 2025. The regular fare is not listed here.",
  },
  {
    journey: "Kyoto → Osaka (or Shin-Osaka), JR",
    fare: "¥580",
    source: `JR West fare table (press PDF), ${checkedLabel("2026-11-27")}`,
    note: "A JR West special fare, in force from 1 April 2025, the same to Osaka and to Shin-Osaka.",
  },
  {
    journey: "Osaka → Kansai Airport, HARUKA One-way Ticket",
    fare: "¥1,900",
    source: `JR West, ${RECHECKED}`,
    note: "A visitor discount ticket, ¥2,700 from Kyoto. JR West's page says the price changed for tickets sold from 1 November 2026 and prints this figure.",
  },
  {
    journey: "Shin-Osaka → Tokyo, reserved Nozomi",
    fare: "¥14,720",
    source: `JR Central / JR West, ${checkedLabel("2026-11-21")}`,
    note: "The window price. The Tokaido Shinkansen is not on the Arch Pass, so a loop back to Tokyo pays this on top of the pass. Used only in the loop row.",
  },
];

const ARCH = 35000;
const JRP = 50000;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
/** Arch Pass verdict against a single-ticket total (extra = tickets the pass still needs). */
const archVerdict = (singles: number, extra = 0) => {
  const cost = ARCH + extra;
  return cost < singles ? `✓ ${yen(singles - cost)} saved` : cost === singles ? "◐ Even" : `✗ ${yen(cost - singles)} more`;
};
const jrpVerdict = (singles: number) =>
  JRP < singles ? `✓ ${yen(singles - JRP)} saved` : `✗ ${yen(JRP - singles)} more`;

/** Table 4 — the break-even, against ¥35,000 and the ¥50,000 JR Pass. Row 1 is the answer. */
const scenarioRows = [
  {
    plan: "The answer: a typical Tokyo → Kanazawa → Kyoto → Osaka trip",
    sum: "Every route below that has no long side trip",
    total: "¥21,480–¥36,200",
    arch: "✗ Buy single tickets",
    jrp: "✗ Buy single tickets",
  },
  {
    plan: "Tokyo → Kanazawa → Kyoto → Osaka, nothing else",
    sum: "¥14,400 + ¥6,500 + ¥580",
    total: yen(21480),
    arch: archVerdict(21480),
    jrp: jrpVerdict(21480),
  },
  {
    plan: "Tokyo → Kanazawa → Kyoto → Osaka → Kansai Airport (no Tokyo airport train)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥1,900",
    total: yen(23380),
    arch: archVerdict(23380),
    jrp: jrpVerdict(23380),
  },
  {
    plan: "The same route, Narita in on the N'EX",
    sum: "¥3,140 + ¥23,380",
    total: yen(26520),
    arch: archVerdict(26520),
    jrp: jrpVerdict(26520),
  },
  {
    plan: "Loop: Tokyo → Kanazawa → Kyoto → Shin-Osaka → Tokyo (Nozomi back)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥14,720",
    total: yen(36200),
    arch: `${archVerdict(36200, 14720)} (the Nozomi is extra)`,
    jrp: jrpVerdict(36200),
  },
  {
    plan: "Narita in, Tokyo → Kanazawa and back, Narita out",
    sum: "¥5,200 + ¥14,400 + ¥14,400",
    total: yen(34000),
    arch: archVerdict(34000),
    jrp: jrpVerdict(34000),
  },
  {
    plan: "JR East's own example: Narita → Kanazawa → Nagano → Narita",
    sum: "JR East's figure, \"approximately 38,000 yen\"",
    total: "about ¥38,000",
    arch: "✓ about ¥3,000 saved",
    jrp: "✗ about ¥12,000 more",
  },
  {
    plan: "Narita in, Kanazawa → Kyoto → Osaka → Kansai Airport, plus a Kanazawa ⇄ Nagano return",
    sum: "¥26,520 + ¥8,970 + ¥8,970",
    total: yen(44460),
    arch: archVerdict(44460),
    jrp: jrpVerdict(44460),
  },
];

/** The judgement, in plain terms. */
const worthRows = [
  {
    plan: "A straight run from Tokyo through Kanazawa to Kansai",
    verdict: "✗ Buy tickets",
    why: "On operator fares, Tokyo → Kanazawa → Kyoto → Osaka is ¥21,480 on single tickets, ¥23,380 on to Kansai Airport and ¥26,520 from Narita, against ¥35,000. The visitor discount ticket for Kanazawa–Kyoto keeps the singles low; the regular fare would not plausibly bridge ¥8,480.",
  },
  {
    plan: "That run with side trips on the Hokuriku Shinkansen",
    verdict: "✓ Can pay",
    why: "Long extra legs are what close the gap. One Kanazawa ⇄ Nagano return turns an ¥8,480 shortfall into a ¥9,460 saving.",
  },
  {
    plan: "A loop back to Tokyo from Osaka",
    verdict: "✗ Buy tickets",
    why: "The pass does not cover the Tokaido Shinkansen home, so the Nozomi (¥14,720) is paid on top. Singles for the loop are ¥36,200; the pass plus that Nozomi is ¥49,720.",
  },
  {
    plan: "Tokyo ⇄ Kanazawa and back, arriving at Narita",
    verdict: "◐ Close",
    why: "¥34,000 at normal-season prices. One more ride would tip it, and so could a busier season, since JR West prices those dates differently. The peak figures are not listed here.",
  },
  {
    plan: "You want not to think about each leg",
    verdict: "◐ Your call",
    why: "The extra money buys one ticket for the week, seat reservations from a single pass, and freedom to change trains. That is a fair reason to pay, as long as you know it is the reason.",
  },
  {
    plan: "Tokyo to Osaka the quick way",
    verdict: "✗ Wrong pass",
    why: "The Tokaido Shinkansen is excluded. A single reserved Nozomi is ¥14,720 at the window, far below the pass.",
  },
  {
    plan: "You also want Hiroshima, Hakone or Fukuoka by JR",
    verdict: "✗ Too narrow",
    why: "The Sanyo Shinkansen is out, so anything west of Shin-Osaka by bullet train means a separate ticket or the nationwide pass.",
  },
];

/**
 * The "special offer": JR East's 1 October 2026 press release. Arch Pass holders
 * who show the pass get these at facilities in Toyama, Ishikawa and Fukui,
 * 1 Oct 2026 – 5 May 2027 unless the row says otherwise. A selection only.
 */
const benefitRows = [
  {
    place: "The offer",
    perk: "Show the pass for discounts and gifts",
    detail: "Dozens of museums, shops and sights in Toyama, Ishikawa and Fukui, 1 October 2026 to 5 May 2027. No extra ticket to buy. Periods can change by facility.",
  },
  {
    place: "Kanazawa Yuwaku Edo-mura and Yumeji-kan (Kanazawa)",
    perk: "¥310 → ¥260",
    detail: "General admission at each.",
  },
  {
    place: "Notojima Aquarium (Ishikawa)",
    perk: "¥1,890 → ¥1,690",
    detail: "General admission.",
  },
  {
    place: "Ishikawa Zoo",
    perk: "¥840 → ¥740",
    detail: "Admission.",
  },
  {
    place: "Tsuruga Red Brick Warehouse diorama (Fukui)",
    perk: "20% off, ¥400 → ¥320",
    detail: "Plus a gift. One person per pass. Tsuruga is where you change to the Thunderbird.",
  },
  {
    place: "Tojinbo Tower (Fukui)",
    perk: "10% off",
    detail: "Observation deck, adult ¥500 before the discount.",
  },
  {
    place: "Toyama Prefectural Museum of Art",
    perk: "Group rate",
    detail: "Collection admission; exhibitions run by an outside committee are excluded.",
  },
];

/** Table 5 — against its neighbours. */
const passRows = [
  {
    pass: "Hokuriku Arch Pass",
    price: `${ADULT} (7 days)`,
    covers: "Tokyo–Tsuruga on the Hokuriku Shinkansen, Thunderbird, Haruka, N'EX, Tokyo Monorail and JR in the map area",
    missing: "Tokaido and Sanyo Shinkansen",
    pick: "Tokyo to Kansai the long way, with more riding than a single run",
  },
  {
    pass: "JAPAN RAIL PASS",
    price: "¥50,000 official site, ¥53,000 overseas agency (7 days)",
    covers: "JR nationwide, including the Hokuriku and Tokaido Shinkansen",
    missing: "Nozomi and Mizuho without a supplement",
    pick: "A week that also needs the Tokaido or Sanyo line",
  },
  {
    pass: "JR EAST PASS",
    price: "¥35,000 (5 days), ¥50,000 (10 days)",
    covers: "JR East lines, with the Hokuriku Shinkansen only as far as Joetsumyoko",
    missing: "Toyama, Kanazawa and all of Kansai",
    pick: "Tohoku, Niigata or Nagano rather than Kanazawa",
  },
];

const buySteps = [
  {
    title: "Pick a channel",
    desc: `JR West lists three: an overseas travel agency (an exchange order or E-TICKET), JR-WEST Online Train Reservation, and a travel agency in Japan. JR East sells through JR-EAST Train Reservation and agencies outside Japan. Klook sells the overseas version. Checked ${CHECKED}.`,
  },
  {
    title: "Mind the two booking windows",
    desc: "An exchange order must be exchanged within 3 months of issue. JR-WEST Online opens one month before boarding, at 10:00 Japan time on the same date of the previous month. It takes credit cards only, and virtual or numberless cards are refused. A travel agency in Japan sells up to one month before your first day.",
  },
  {
    title: "Collect the pass on arrival, with your original passport",
    desc: "Take an exchange order and your passport to an exchange location. For an online booking, use a ticket machine or ticket office with the reservation number, your 4-digit ID, the card you paid with and your passport. Machines need a passport with an IC chip. Narita, Haneda Terminal 3, Kansai Airport and the main Tokyo, Hokuriku and Osaka stations all hand it out (the pick-up table below), and JR East will not accept a photocopy of the passport.",
  },
  {
    title: "Choose the start day carefully",
    desc: "Once exchanged, the start date, length and pass type cannot be changed. Seven consecutive days means the first day should be your first long train, not your landing day, unless you land and ride.",
  },
  {
    title: "Reserve seats before each train",
    desc: "Use a ticket machine or a ticket office, or the website if you bought online. From the 7th booking, JR West sends pass holders to a ticket office. Do the Kagayaki first, since it has no non-reserved car at all.",
  },
  {
    title: "Know the refund rule before you pay",
    desc: "Before use, JR West refunds the sale price minus 10% (minimum ¥220 per pass). An unexchanged order goes back to the agency that sold it; an exchanged pass only at an exchange location in Japan. Nothing after the first day, nothing for delays, and a lost pass is not reissued. Klook's own cancellation terms are on its listing.",
  },
];

const faqItems = [
  {
    q: "How much is the JR Hokuriku Arch Pass in 2026?",
    a: `${ADULT} for an adult aged 12 or over and ${CHILD} for a child aged 6 to 11, for seven consecutive days, the only length sold. It rose from ¥30,000 and ¥15,000 for passes sold from 14 March 2026. The price is the same through an overseas agency, JR-WEST Online Train Reservation, JR-EAST Train Reservation or a travel agency in Japan, and up to two children aged 1 to 5 travel free with each pass holder. Read on westjr.co.jp and jreast.co.jp on ${RECHECKED}.`,
  },
  {
    q: "What does the Hokuriku Arch Pass cover?",
    a: "Reserved seats on the Hokuriku Shinkansen between Tokyo and Tsuruga, the Limited Express Thunderbird from Tsuruga to Kyoto and Osaka, the Haruka to Kansai Airport, the Narita Express, the Tokyo Monorail to Haneda, and JR local and rapid trains inside the map area. It does not cover the Tokaido or Sanyo Shinkansen, Green Car or GranClass seats, or the Hayabusa and Komachi without an extra ticket.",
  },
  {
    q: "Is the Hokuriku Arch Pass worth it for Tokyo → Kanazawa → Kyoto → Osaka?",
    a: `Not one way. Single tickets for that run come to ¥21,480 (¥14,400 Tokyo–Kanazawa e-ticket, ¥6,500 HOKURIKU One-way to Kyoto, ¥580 Kyoto–Osaka), ¥13,520 less than the ${ADULT} pass. Going back to Tokyo the same way within 7 days doubles that to ¥42,960, so the pass saves ¥7,960, and a long side trip such as a Kanazawa ⇄ Nagano return (¥8,970 each way) also tips it. A Nozomi round trip is still cheaper, at ¥29,440, but the pass does not cover it. Fares read on JR West's pages on ${RECHECKED}.`,
  },
  {
    q: "Is the Hokuriku Arch Pass cheaper than the JR Pass?",
    a: `Yes, by ¥15,000 against the ¥50,000 7-day JAPAN RAIL PASS on the official site and by ¥18,000 against the ¥53,000 agency price. The JR Pass is the one to buy only when the week also uses the Tokaido or Sanyo Shinkansen, for example Tokyo ⇄ Osaka direct or Hiroshima, which the Arch Pass does not cover.`,
  },
  {
    q: "Where can I buy and pick up the Hokuriku Arch Pass?",
    a: "Buy it from an overseas travel agency (an exchange order or E-TICKET, which is what Klook sells), JR-WEST Online Train Reservation, JR-EAST Train Reservation or a travel agency in Japan. Pick it up with your original passport at Narita Terminal 1 or 2·3, Haneda Terminal 3, Kansai Airport, or Tokyo, Shinjuku, Kanazawa, Kyoto, Shin-Osaka and Osaka stations, among others on JR West's list. An exchange order must be exchanged within 3 months of issue.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function HokurikuArchPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "JR Hokuriku Arch Pass", item: URL },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
          }}
        />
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>JR Hokuriku Arch Pass</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Seven days of JR trains between Tokyo and Osaka by way of Kanazawa. Here is what it costs, which trains it
            covers, and the sums that show when it beats single tickets.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${RECHECKED}`, "Official JR West and JR East figures", "Break-even arithmetic"].map((t) => (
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

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Adult</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Child (6–11)</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Valid for</p>
                <p className={styles.verdictStatValue}>7 consecutive days</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tokaido Shinkansen</p>
                <p className={styles.verdictStatValue}>Not covered</p>
              </div>
            </div>
            {/* Answer-first: this is the article's first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>JR Hokuriku Arch Pass</strong> costs <strong>{ADULT}</strong> for an adult and{" "}
              <strong>{CHILD}</strong> for a child aged 6 to 11 for <strong>7 consecutive days</strong> (JR West
              and JR East, checked {RECHECKED}). It covers <strong>Tokyo ⇄ Osaka by the Hokuriku Shinkansen</strong>{" "}
              through Kanazawa to Tsuruga and the <strong>Thunderbird</strong> on to Kyoto and Osaka, plus the N&apos;EX,
              Tokyo Monorail and Haruka but never the Tokaido Shinkansen, so one way via Kanazawa is cheaper on single
              tickets (<strong>¥21,480</strong>) and the pass pays on a <strong>round trip through Hokuriku both
              ways</strong> (¥42,960 in tickets, ¥7,960 saved) or with long side trips.
            </p>
            <p className={styles.verdictText}>
              It is a Tokyo ⇄ Osaka pass by way of Hokuriku; to ride around inside the region instead, the{" "}
              <Link href="/guides/transport/hokuriku-area-pass">JR Hokuriku Area Pass</Link> (Toyama, Ishikawa and
              Fukui only) and the{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass">Kansai-Hokuriku Area Pass</Link> (Kansai to
              Kanazawa and Toyama, no Tokyo) are the cheaper JR West passes; for a trip that starts and ends in
              Kansai, read{" "}
              <Link href="/guides/transport/kansai-hokuriku-area-pass">Kansai-Hokuriku Area Pass vs Hokuriku Arch Pass</Link>{" "}
              (¥19,000 against {ADULT}), or{" "}
              <Link href="/guides/transport/hokuriku-area-pass">compare every JR Hokuriku pass</Link> to see all four in one
              table. It is ¥15,000 to ¥18,000 cheaper than a
              7-day JR Pass (¥50,000 online or ¥53,000 from an agency; see the{" "}
              <Link href="/guides/transport/jr-pass-guide">JR Pass price</Link> guide), and until 5 May 2027 it also
              unlocks JR East&apos;s holder discounts at sights in Toyama, Ishikawa and Fukui. Read off JR
              West&apos;s and JR East&apos;s pages on {RECHECKED}.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink
                href={hokurikuArchPass.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                Hokuriku Arch Pass on Klook →
              </KlookLink>
              <KlookLink
                href={shinkansenTokyoKanazawa.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                Just Tokyo–Kanazawa Tickets →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>What Is the JR Hokuriku Arch Pass Price in 2026?</h2>
          <p className={styles.bodyText}>
            {ADULT} for an adult and {CHILD} for a child, for seven consecutive days, wherever you buy it. That is
            ¥5,000 more than the ¥30,000 it cost before 14 March 2026, the date JR East&apos;s January release also gave
            for adding the Tokyo area, the Chuo Line and the Oito Line to the map. There is one length and one price. JR West&apos;s conditions say the price follows the date you buy, so it is worth
            buying once your dates are firm rather than expecting a cheaper rate at the station.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "Figure", "The condition attached"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}. JR West:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> (its page dates the prices to
            28 January 2026). JR East:{" "}
            <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>, whose{" "}
            <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">28 January 2026 press release</a>{" "}
            gives the same ¥35,000 and ¥17,500 and the old ¥30,000 and ¥15,000.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hokuriku Arch Pass on Klook (exchange order) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Book on the same day:</strong> the pass covers the trains only. The Kanazawa night and the
            Shirakawa-go day sell out by date, and mobile data is what you book seats with on the way.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={shirakawagoTakayamaKanazawaDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kanazawa–Shirakawa-go Day Tour →
            </KlookLink>
            <KlookLink href={kanazawaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kanazawa Hotels →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it covers</span>
          <h2 className={styles.sectionTitle}>What Does the Hokuriku Arch Pass Cover? Coverage and Route</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Tokyo to Osaka by way of Kanazawa, with the airport trains at both ends: the Hokuriku Shinkansen to Tsuruga,
            the Thunderbird on to Kyoto and Osaka, the Haruka to Kansai Airport, and the N&apos;EX or Tokyo Monorail in
            Tokyo. Think of it as an arch over the top of Honshu: Tokyo at one foot, Kanazawa at the crown, Osaka and Kansai
            Airport at the other foot. The Tokaido Shinkansen runs under the arch, and it is excluded.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Service", "On the pass?", "What that means"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}. Coverage from JR West&apos;s pass page (
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">westjr.co.jp</a>), with the Narita Express row
            from JR East&apos;s transportation conditions (
            <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp</a>) and the March 2026
            area expansion from JR East&apos;s{" "}
            <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">28 January 2026 release</a>. The limits of the valid area are drawn on JR West&apos;s
            map image rather than listed in text, so open it if your plan sits near an edge.
          </p>
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Is the Hokuriku Arch Pass Worth It for Tokyo → Kanazawa → Kyoto → Osaka?</h2>
          <p className={styles.bodyText}>
            Only with more riding than a single run gives you: Tokyo → Kanazawa → Kyoto → Osaka is ¥21,480 on single
            tickets against {ADULT} (¥23,380 on to Kansai Airport), and the 7-day JR Pass at ¥50,000 loses on every typical route
            too. The tables add the fares for the classic routes, using only figures an operator prints. Two of them
            are visitor discount tickets, because those are the published figures available, so a full-fare version
            of the sum would run a little higher. Peak-season shinkansen prices are left out. For a winter route that
            uses the pass&apos;s trains day by day — Tokyo, Nagano, Kanazawa, Shirakawa-go, Kyoto and Osaka — see the{" "}
            <Link href="/guides/attractions/hokuriku-winter-itinerary">Hokuriku winter itinerary</Link>, which runs
            the same sums for a 5-day one-way trip.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Journey (one adult, one way)", "Fare", "Source", "Detail"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.journey}>
                      <td className={styles.tdProvider}>{row.journey}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1.5rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip", "The sum", "Single tickets", `Arch Pass (${ADULT})`, "JR Pass 7 days (¥50,000)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {scenarioRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.arch}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.jrp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}. Tokyo–Kanazawa ¥14,400 and Kanazawa–Nagano ¥8,970:{" "}
            <a href={E5489_URL} target="_blank" rel="noopener noreferrer">JR West e5489 Shinkansen e-Ticket</a>.
            Kanazawa–Kyoto ¥6,500:{" "}
            <a href={HOKURIKU_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HOKURIKU_ONEWAY_URL}</a>. Osaka–Kansai
            Airport ¥1,900:{" "}
            <a href={HARUKA_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HARUKA_ONEWAY_URL}</a>. Pass:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the JR Hokuriku Arch Pass on Klook →
            </KlookLink>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1.5rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your trip", "Verdict", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {worthRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO} for the pass, HOKURIKU One-way and HARUKA One-way prices on westjr.co.jp,
            Tokyo–Kanazawa and Kanazawa–Nagano on JR West&apos;s e5489 e-ticket page, and JR East&apos;s
            &quot;approximately 38,000 yen&quot; example on its pass page. Kyoto–Osaka ¥580 from JR West&apos;s fare
            table (27 November 2026), the Nozomi ¥14,720 from JR Central and JR West (21 November 2026), the JR Pass
            ¥50,000 official-site price. Pass:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> and{" "}
            <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Which to book:</strong> the pass if your week adds long shinkansen side trips, single tickets if it
            is one run through Kanazawa. Either way, the night in Kanazawa and the Shirakawa-go day are not on the
            pass, and both sell by date, so check prices, seats left and the cancellation terms on the listing once
            your dates are firm. For the four reservation-only light-up evenings in January 2027, see our{" "}
            <Link href="/guides/attractions/shirakawago-winter-light-up">Shirakawa-go light-up 2027 guide</Link> first.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hokuriku Arch Pass on Klook →
            </KlookLink>
            <KlookLink href={kanazawaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kanazawa Hotels →
            </KlookLink>
            <KlookLink href={shirakawagoTakayamaKanazawaDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Shirakawa-go Day Tour From Kanazawa →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Before you pay for either option, settle two things. Check <strong>your travel dates against JR West&apos;s
            seasons</strong>, because the ¥14,400 is the normal-season price. And check <strong>the listing&apos;s
            cancellation terms</strong>, because the discount tickets and the pass have different refund rules, and the
            week you commit to is hard to change once the pass is exchanged.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKanazawa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Price Tokyo–Kanazawa Tickets →
            </KlookLink>
          </div>
        </section>

        {/* 14 Dec 2026 (R02): Tokaido comparison and stopover times, shared with the translations. */}
        <HokurikuArchExtras locale="en" part="tokaido" />
        <HokurikuArchExtras locale="en" part="stops" />

        {/* vs JR Pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Hokuriku Arch Pass vs JR Pass: Which Is Cheaper?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes for a Tokyo–Kanazawa–Osaka week: the Arch Pass is ¥15,000 cheaper than the official-site JR Pass and
            ¥18,000 cheaper than one from an overseas agency. The JR
            Pass earns the extra only if the week uses the Tokaido or Sanyo line. For the eastern side of the same map,
            the{" "}
            <Link href="/guides/transport/jr-east-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR East Pass
            </Link>{" "}
            covers Tohoku, Niigata and Nagano for ¥35,000 (5 days), but its Hokuriku Shinkansen coverage ends at
            Joetsumyoko, so it does not reach Kanazawa (JR East, checked 2026-11-17).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price (adult)", "Covers", "Does not cover", "Pick it for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.missing}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Arch Pass read {CHECKED}. JAPAN RAIL PASS prices read off japanrailpass.net on {JR_PASS_CHECKED}. JR EAST
            PASS prices from our guide, read {EAST_CHECKED}. Our{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--text)", fontWeight: 600 }}>
              JR Pass guide
            </Link>{" "}
            has a break-even calculator for the nationwide pass.
          </p>
        </section>

        {/* Airport trains and Thunderbird */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Airport trains</span>
          <h2 className={styles.sectionTitle}>Can I Use the Hokuriku Arch Pass on the Narita Express or Haruka?</h2>
          <p className={styles.bodyText}>
            Yes, both. JR West names the <strong>Haruka</strong> among the pass&apos;s reserved-seat limited expresses,
            so Kansai Airport to Kyoto, Shin-Osaka or Osaka is covered; JR East&apos;s transportation conditions cover
            the <strong>Narita Express</strong> between Narita Airport and Tokyo, where without a reservation you may
            take any empty seat. Haneda is on the Tokyo Monorail, which JR West also names. The Thunderbird is covered
            too: since the shinkansen now runs to Tsuruga, Kanazawa to Kyoto or Osaka means a change there. Reserve
            seats before you board, and expect extra tickets for Green Car seats. Last checked: {RECHECKED_ISO},{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR West</a> and{" "}
            <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">JR East conditions</a>. For the airport
            legs in detail, see{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" style={{ color: "var(--red)", fontWeight: 600 }}>
              Haruka vs Nankai Rapi:t
            </Link>{" "}
            and{" "}
            <Link href="/guides/transport/skyliner-vs-nex" style={{ color: "var(--red)", fontWeight: 600 }}>
              Skyliner vs N&apos;EX
            </Link>
            .
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-thunderbird. */}
          <ThunderbirdLine />
        </section>

        {/* E-ticket and seats */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>E-ticket</span>
          <h2 className={styles.sectionTitle}>Can I Book Seats With the Hokuriku Arch Pass E-Ticket?</h2>
          <p className={styles.bodyText}>
            Yes, once the e-ticket has been exchanged for the pass in Japan. The E-TICKET sold by an overseas agency
            is an exchange order: at a green ticket-vending machine in a pick-up station, scan its QR code or enter
            the Exchange Order No., enter your start date and swipe a passport with an IC chip, and the pass is
            issued (without an IC chip, go to the ticket office). After that, reserve each seat at a ticket machine
            or ticket office before boarding.
          </p>
          <p className={styles.bodyText}>
            Three rules decide how this goes. JR West offers online seat reservations only for passes bought through
            JR-WEST ONLINE TRAIN RESERVATION. The start date cannot be changed after the pass is issued, and the
            e-ticket must be exchanged within 3 months of issue. And boarding with an unexchanged e-ticket means
            buying tickets again on the train at the full price. Last checked: {RECHECKED_ISO},{" "}
            <a href={WEST_ETICKET_URL} target="_blank" rel="noopener noreferrer">{WEST_ETICKET_URL}</a> and{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR West&apos;s pass page</a>.
          </p>
        </section>

        {/* Special offer */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Special offer</span>
          <h2 className={styles.sectionTitle}>Is There a Hokuriku Arch Pass Special Offer?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, a holder benefit rather than a cheaper pass. From 1 October 2026 to 5 May 2027, JR East&apos;s
            &quot;Ikitai Tabetai Nihonkai!&quot; campaign gives Hokuriku Arch Pass holders discounts or gifts at
            facilities in Toyama, Ishikawa and Fukui when they show the pass. The pass price itself stays {ADULT}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "With the pass", "Condition"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {benefitRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.perk}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PRESS_CHECKED_ISO}. JR East press release of 1 October 2026,{" "}
            <a href={EAST_PRESS_URL} target="_blank" rel="noopener noreferrer">{EAST_PRESS_URL}</a>; the full list is
            linked from JR East&apos;s pass page. Facilities can change their benefit or opening hours, so check before
            you go.
          </p>
        </section>

        {/* Tokyo to Osaka */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Route</span>
          <h2 className={styles.sectionTitle}>Can I Use the Hokuriku Arch Pass From Tokyo to Osaka?</h2>
          <p className={styles.bodyText}>
            Yes, by the northern route only: the Hokuriku Shinkansen to Tsuruga, then the Thunderbird, about 4 hours
            54 minutes on the trains (the stopover table above has each leg). The direct Tokaido
            Shinkansen is excluded. If getting between the cities is all you want, a single reserved seat on it is
            ¥14,720 by Nozomi or ¥14,400 by Hikari at the window, read {CHECKED} in our{" "}
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo to Osaka shinkansen guide
            </Link>
            . The arch only makes sense with Kanazawa in the middle. See{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo to Kanazawa shinkansen
            </Link>{" "}
            for the first half of that trip: Kagayaki against Hakutaka, and the single fare this pass has to beat.
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Can I Buy the Hokuriku Arch Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From an overseas agency such as Klook (an exchange order), JR-WEST Online Train Reservation, JR-EAST Train
            Reservation or a travel agency in Japan, all at {ADULT}. Every route ends at a JR counter or machine in
            Japan with your original passport.
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            The eSIM is there because seat bookings and any change of plan happen on your phone. Our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              best eSIM for Japan
            </Link>{" "}
            comparison ranks the alternatives.
          </p>
        </section>

        <HokurikuArchExtras locale="en" part="pickup" />

        {/* Where to stop */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The middle of the arch</span>
          <h2 className={styles.sectionTitle}>Where Should I Stay and What Should I Book in Kanazawa?</h2>
          <p className={styles.bodyText}>
            The pass buys the trains but not the reason for the detour, so book the night and the day first. Kanazawa
            is the usual stop. Toyama is one shinkansen stop towards Tokyo. Shirakawa-go is not on the pass, which makes
            a guided day from Kanazawa the simple answer. Compare it with the alternatives in our{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour" style={{ color: "var(--red)", fontWeight: 600 }}>
              Takayama and Shirakawa-go guide
            </Link>
            .
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kanazawaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hotels in Kanazawa →
            </KlookLink>
            <KlookLink href={toyamaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hotels in Toyama →
            </KlookLink>
            <KlookLink href={shirakawagoTakayamaKanazawaDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Shirakawa-go Day From Kanazawa →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Starting in Osaka rather than Tokyo? The <Link href="/guides/transport/kansai-hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai-Hokuriku Area Pass</Link> covers Kansai to Kanazawa and Toyama for seven days, the <Link href="/guides/transport/hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR Hokuriku Area Pass</Link> covers four days inside Hokuriku only, the <Link href="/guides/transport/takayama-hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Takayama-Hokuriku Area Pass</Link> adds the Shirakawa-go buses, and the <Link href="/guides/transport/jr-west-all-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR West All Area Pass</Link> adds Hiroshima and Hakata.
          </p>
        </section>
        <EsimCtaBottom />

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
          heading="What to Book on the Same Trip"
          intro="The pass covers the trains, not the day out. Shirakawa-go is not on the pass, so a guided day from Kanazawa is the usual add-on. Open a listing for the current price, seats left on your date and its cancellation terms."
          tours={[shirakawagoTakayamaKanazawaDayTour, shirakawagoGokayamaKanazawaBusTour, hokurikuArchPass]}
        />

        <BookingEsimCard lead="Seat reservations and platform changes happen on your phone. Get mobile data before you land." />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/transport/tokyo-to-kanazawa", title: "Tokyo to Kanazawa by Shinkansen" },
              { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "Kanazawa 2 Day Itinerary: Kanazawa and Shirakawa-go" },
              { href: "/guides/transport/jr-east-pass", title: "JR East Pass 2026: New ¥35,000 Price, Area Map & Worth It?" },
              { href: "/guides/transport/jr-pass-guide", title: "JR Pass Price 2026: New Prices From Oct 1 & Is It Worth It?" },
              { href: "/guides/attractions/takayama-shirakawago-tour", title: "Takayama and Shirakawa-go Tours" },
              { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "Karuizawa Day Trip From Tokyo" },
              { href: "/guides/attractions/japan-14-day-itinerary", title: "Japan 14-Day Itinerary" },
              { href: "/guides/transport/kintetsu-rail-pass", title: "Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It" },
              { href: "/guides/transport", title: "More Transport Guides →" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                    <path d="M12 7v10" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{item.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Add up your legs first, then decide</h2>
            <p className={styles.ctaBannerDesc}>
              {ADULT} for seven days wins when the week has long side trips in it. A single run through Kanazawa is
              cheaper on tickets.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Hokuriku Arch Pass →
              </KlookLink>
              <KlookLink href={shinkansenTokyoKanazawa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Tokyo–Kanazawa Tickets →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
