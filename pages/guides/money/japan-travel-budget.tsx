import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import BookingEsimCard from "../../../components/BookingEsimCard";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import Stay22Map from "../../../components/Stay22Map";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { PRICES, checkedLabel, type AttractionPrice } from "../../../lib/attraction-prices";
import { findPlansForTrip, formatUsd, pricesCheckedLabel } from "../../../lib/esim-prices";
import fares from "../../../data/jr-fares.json";
import {
  budgetDataPrep,
  budgetSightseeingPrep,
  budgetStayAreas,
  budgetTopPrep,
  budgetTransportPrep,
  klookEsim,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Japan travel budget. Rewritten 27 October 2026 to answer "trip to Tokyo Japan
 * cost" and "how much do things cost in Japan" — two Bing queries this page was
 * ranking inside the top ten for and taking no clicks on.
 *
 * The rule the rewrite is built on: every yen figure below is either a published
 * price read off the operator's own site, a figure this site already verified and
 * dated in lib/attraction-prices.ts, a government statistic with its survey
 * period attached, or arithmetic on those — shown, not asserted. Nothing is a
 * "typical" or "average" price we made up, which is what the pages ranking above
 * this one are mostly made of.
 *
 * What was read on 27 October 2026, and where:
 *  - Tokyo Metro adult fares (¥180 ticket / ¥178 IC for 1–6 km, child ¥90 / ¥89),
 *    the ¥700 Tokyo Metro 24-hour Ticket, the ¥1,100 Metro + Toei one-day ticket
 *    and the ¥1,720 Tokyo Combination Ticket, from tokyometro.jp;
 *  - the Tokyo Subway Ticket at ¥1,000 / ¥1,500 / ¥2,000 adult and half that for
 *    a child, from tokyometro.jp;
 *  - 7-Eleven onigiri at ¥145.80 to ¥378 including tax, from sej.co.jp;
 *  - Hidakaya 中華そば at ¥420 including tax, from hidakaya.hiday.co.jp;
 *  - Kourakuen 中華そば at ¥490 including tax, from stores.kourakuen.co.jp;
 *  - Yoshinoya beef bowl (regular) at ¥498 eat-in and ¥489 takeaway including
 *    tax, from yoshinoya.com;
 *  - Kura Sushi's four per-plate store tiers, from ¥110, ¥115, ¥125 and ¥145,
 *    from kurasushi.co.jp;
 *  - Imperial Hotel Tokyo's Nadaman courses — lunch ¥9,000 to ¥15,500, dinner
 *    from ¥28,000, service charge and consumption tax included — from
 *    imperialhotel.co.jp;
 *  - the Tokyo lodging-tax bands and the 3% rate due on 1 April 2027, from
 *    tax.metro.tokyo.lg.jp;
 *  - the Kyoto City lodging-tax bands in force since 1 March 2026, from
 *    city.kyoto.lg.jp;
 *  - the Osaka Prefecture lodging-tax bands in force since 1 September 2026,
 *    from pref.osaka.lg.jp;
 *  - the Japan Tourism Agency's inbound consumption survey for July–September
 *    2026 (1st preliminary): ¥2,207.6 billion in total and ¥234,000 of travel
 *    expenditure per visitor, from mlit.go.jp.
 *
 * Admission prices come from lib/attraction-prices.ts, each carrying the date the
 * operator's own site was read. Shinkansen and airport-train fares come from
 * data/jr-fares.json and are labelled as rounded reference values with their own
 * "as of" — JR East revised its fares on 14 March 2026 and neither JR East nor
 * JR Central publishes a static long-distance fare table. JR Pass prices are the
 * ones our JR Pass guide read off japanrailpass.net on 26 October 2026.
 *
 * Two figures are deliberately absent. No hotel room rate appears anywhere: the
 * only Tokyo, Kyoto and Osaka room prices that exist are live search results, and
 * Klook answers automated reads of its pages with HTTP 403 — so the room is
 * described by the brackets the three local governments themselves draw, and the
 * reader is sent to Klook's own search for the number. And no Klook price appears,
 * for the same reason.
 *
 * 16 Nov 2026 (task-jtk-20261116-03, queue F): answer-first per-day totals by
 * style, room included at the bottom of each Tokyo lodging-tax band, with US$
 * at the Federal Reserve H.10 rate for 6 Nov 2026 (¥158.23, release of 9 Nov,
 * read 16 Nov). Added a city table (Tokyo, Kyoto, Osaka, Sapporo in winter) and a
 * daily-transport table. New facts read 16 Nov 2026: Sapporo + Hokkaido lodging
 * tax ¥300 / ¥400 / ¥1,000 per person per night from 1 Apr 2026
 * (city.sapporo.jp/citytax/shukuhakuzei/), Tokyo Metro ¥180 / ¥178 for 1–6 km
 * re-read on tokyometro.jp. Every other fare is carried with its date from the
 * site's own transport pages (osaka-metro-pass, kyoto-subway-bus-pass,
 * tokyo-to-kyoto, tokyo-to-osaka-shinkansen, tokyo-to-hiroshima-shinkansen,
 * hokkaido-7-day-itinerary, sapporo-3-day-itinerary).
 */

const OWN_ISO = "2026-10-27";
/** The date every operator and government figure on this page was read. */
const OWN = checkedLabel(OWN_ISO);
/** The date our JR Pass guide read the pass prices quoted here. */
const PASS_CHECKED = checkedLabel("2026-10-26");

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

/** "2026-09" -> "September 2026", for the two reference fares. */
const FARE_AS_OF = new Date(`${fares.asOf}-01T00:00:00Z`).toLocaleDateString("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const tokyoKyoto = fares.segments.find((s) => s.id === "tokyo-kyoto")!;
const kyotoHiroshima = fares.segments.find((s) => s.id === "kyoto-hiroshima")!;
const tokyoHiroshima = fares.segments.find((s) => s.id === "tokyo-hiroshima")!;
const naritaTokyo = fares.segments.find((s) => s.id === "narita-tokyo")!;

/** Tokyo–Kyoto–Hiroshima–Tokyo on pass-eligible trains: the loop the pass has to beat. */
const GOLDEN_LOOP = tokyoKyoto.fareYen + kyotoHiroshima.fareYen + tokyoHiroshima.fareYen;
const JR_PASS_7_ONLINE = 50000;
const JR_PASS_7_AGENCY = 53000;

/**
 * The cheapest plan on this site that covers a week on 5 GB — read live out of
 * data/esim-prices.json, which scripts/fetch-esim-prices.mjs refreshes daily, so
 * the figure in the table cannot go stale behind the page.
 */
const esimWeek = findPlansForTrip(7, 5)[0] ?? null;
const ESIM_WEEK = esimWeek ? `${formatUsd(esimWeek.priceUsd)} (${esimWeek.provider}, ${esimWeek.name})` : "—";
const ESIM_DAY = esimWeek ? formatUsd(Math.round((esimWeek.priceUsd / 7) * 100) / 100) : "—";

// ---------------------------------------------------------------------------
// Unit prices. Everything below is a published figure; the arithmetic that turns
// them into a daily budget is spelled out in the tables so it can be checked.
// ---------------------------------------------------------------------------

const METRO_TICKET = 180;
const METRO_IC = 178;
const METRO_24H = 700;
const METRO_TOEI_1DAY = 1100;
const TOKYO_COMBINATION = 1720;
const SUBWAY_TICKET_24 = 1000;
const SUBWAY_TICKET_48 = 1500;
const SUBWAY_TICKET_72 = 2000;

const ONIGIRI_LOW = 145.8;
const ONIGIRI_HANDROLLED = 196.56;
const HIDAKAYA_RAMEN = 420;
const KOURAKUEN_RAMEN = 490;
const GYUDON_IN = 498;
const GYUDON_OUT = 489;
const KURA_PLATE_LOW = 110;
const KURA_PLATE_HIGH = 145;
const NADAMAN_LUNCH_LOW = 9000;
const NADAMAN_LUNCH_HIGH = 15500;
const NADAMAN_DINNER = 28000;

/** Food per day, by tier — the components, then the sum. */
const FOOD_SAVE_LOW = ONIGIRI_LOW * 2 + HIDAKAYA_RAMEN + GYUDON_IN; // 1,209.60
const FOOD_SAVE_HIGH = ONIGIRI_HANDROLLED * 2 + HIDAKAYA_RAMEN + GYUDON_IN; // 1,311.12
const FOOD_MID_LOW = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + KURA_PLATE_LOW * 8; // 1,763.12
const FOOD_MID_HIGH = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + KURA_PLATE_HIGH * 8; // 2,043.12
const FOOD_TREAT_LOW = ONIGIRI_HANDROLLED * 2 + NADAMAN_LUNCH_LOW; // 9,393.12
const FOOD_TREAT_HIGH = ONIGIRI_HANDROLLED * 2 + KOURAKUEN_RAMEN + NADAMAN_DINNER; // 28,883.12

/** City transport per day, by tier. */
const TRANSPORT_SAVE_LOW = METRO_IC * 2; // 356
const TRANSPORT_SAVE_HIGH = METRO_IC * 3; // 534
const TRANSPORT_MID_LOW = Math.round(SUBWAY_TICKET_72 / 3); // 667
const TRANSPORT_MID_HIGH = METRO_24H; // 700
const TRANSPORT_TREAT = TOKYO_COMBINATION; // 1,720

/** One paid sight per day, by tier — all three figures are official admissions. */
const SIGHT_SAVE = 0; // the Tokyo Metropolitan Government Building decks are free
const SIGHT_MID_LOW = 1500; // Tokyo Tower Main Deck
// Shibuya Sky, online, entry before 15:00 — the first band of PRICES.shibuyaSky.adult
// ("¥2,700 / ¥3,400"). Read from the record since 1 Nov 2026; it was a literal 2500, the
// pre-April-2025 price, until then.
const SIGHT_MID_HIGH = Number(PRICES.shibuyaSky.adult.split(" / ")[0].replace(/[^\d]/g, "")); // 2,700
const SIGHT_TREAT = 3800; // teamLab Planets, from

/** Daily totals before the room. */
const DAY_SAVE_LOW = FOOD_SAVE_LOW + TRANSPORT_SAVE_LOW + SIGHT_SAVE;
const DAY_SAVE_HIGH = FOOD_SAVE_HIGH + TRANSPORT_SAVE_HIGH + SIGHT_SAVE;
const DAY_MID_LOW = FOOD_MID_LOW + TRANSPORT_MID_LOW + SIGHT_MID_LOW;
const DAY_MID_HIGH = FOOD_MID_HIGH + TRANSPORT_MID_HIGH + SIGHT_MID_HIGH;
const DAY_TREAT_LOW = FOOD_TREAT_LOW + TRANSPORT_TREAT + SIGHT_TREAT;
const DAY_TREAT_HIGH = FOOD_TREAT_HIGH + TRANSPORT_TREAT + SIGHT_TREAT;

/** Tokyo lodging-tax bands, which are the only official brackets for a room rate. */
const TOKYO_FREE_BAND = 10000;
const TOKYO_MID_BAND_LOW = 10100; // ¥10,000 room + ¥100 tax
const TOKYO_MID_BAND_HIGH = 15100; // just under the next band, + ¥100 tax
const TOKYO_TOP_BAND = 15200; // ¥15,000 room + ¥200 tax

/** Daily figures round to ¥10 and multi-day totals to ¥100 — the sums stay checkable. */
const round10 = (n: number) => Math.round(n / 10) * 10;
const round100 = (n: number) => Math.round(n / 100) * 100;

/**
 * US$ conversion: the Federal Reserve's H.10 noon buying rate in New York for
 * 6 November 2026 (release of 9 November 2026), read 16 November 2026.
 */
const FX_YEN_PER_USD = 158.23;
const FX_RATE_DATE = "6 November 2026";
const FX_URL = "https://www.federalreserve.gov/releases/h10/current/";
const usd = (n: number) => `US$${Math.round(n / FX_YEN_PER_USD).toLocaleString("en-US")}`;

/** All-in per-day totals by style: food + city transport + one sight + the room at its band. */
const ALLIN_SAVE_CEILING = round10(DAY_SAVE_HIGH + TOKYO_FREE_BAND); // ¥11,850
const ALLIN_MID_LOW = round10(DAY_MID_LOW + TOKYO_MID_BAND_LOW); // ¥14,030
const ALLIN_MID_HIGH = round10(DAY_MID_HIGH + TOKYO_MID_BAND_HIGH); // ¥20,540
const ALLIN_TREAT_FLOOR = round10(DAY_TREAT_LOW + TOKYO_TOP_BAND); // ¥30,110

/** Read on the operators' sites; dates carried from the site's own transport pages. */
const TOKYO_METRO_READ = checkedLabel("2026-11-16");
const OSAKA_METRO_READ = checkedLabel("2026-11-11");
const KYOTO_KOTSU_READ = checkedLabel("2026-11-15");
const SAPPORO_SUBWAY_READ = checkedLabel("2026-10-30");
const SAPPORO_TAX_READ = checkedLabel("2026-11-16");
const JR_HOKKAIDO_READ = checkedLabel("2026-11-01");
const SMARTEX_READ = checkedLabel("2026-11-07");
const JR_CENTRAL_READ = checkedLabel("2026-11-12");
const JR_WEST_READ = checkedLabel("2026-10-28");
const JRPASS_READ = checkedLabel("2026-11-16");

/** Table (1): the per-day budget by style, first row the answer most readers want. */
const perDayStyles = [
  {
    style: "Standard — the answer for most first trips",
    room: "¥10,100–¥15,100 (a ¥10,000–¥15,000 room + ¥100 Tokyo lodging tax)",
    food: `${yen(round10(FOOD_MID_LOW))}–${yen(round10(FOOD_MID_HIGH))}`,
    transport: `${yen(TRANSPORT_MID_LOW)}–${yen(TRANSPORT_MID_HIGH)}`,
    sights: `${yen(SIGHT_MID_LOW)}–${yen(SIGHT_MID_HIGH)}`,
    total: `${yen(ALLIN_MID_LOW)}–${yen(ALLIN_MID_HIGH)}`,
    totalUsd: `${usd(ALLIN_MID_LOW)}–${usd(ALLIN_MID_HIGH)}`,
  },
  {
    style: "Saving",
    room: "Under ¥10,000 (Tokyo's untaxed band)",
    food: `${yen(round10(FOOD_SAVE_LOW))}–${yen(round10(FOOD_SAVE_HIGH))}`,
    transport: `${yen(TRANSPORT_SAVE_LOW)}–${yen(TRANSPORT_SAVE_HIGH)}`,
    sights: "¥0",
    total: `Up to about ${yen(ALLIN_SAVE_CEILING)}`,
    totalUsd: `Up to about ${usd(ALLIN_SAVE_CEILING)}`,
  },
  {
    style: "Comfort",
    room: "From ¥15,200 (a ¥15,000+ room + ¥200 Tokyo lodging tax)",
    food: `${yen(round10(FOOD_TREAT_LOW))}–${yen(round10(FOOD_TREAT_HIGH))}`,
    transport: yen(TRANSPORT_TREAT),
    sights: `${yen(SIGHT_TREAT)}+`,
    total: `From about ${yen(ALLIN_TREAT_FLOOR)}`,
    totalUsd: `From about ${usd(ALLIN_TREAT_FLOOR)}`,
  },
];

/** Table (2): what changes by city. */
const cityRows = [
  {
    city: "Tokyo (the baseline for the table above)",
    tax: "¥0 under ¥10,000; ¥100 to under ¥15,000; ¥200 at ¥15,000+",
    ride: "¥178 IC / ¥180 ticket, Tokyo Metro 1–6 km",
    pass: "¥700 Tokyo Metro 24-hour; ¥1,000 / ¥1,500 / ¥2,000 Tokyo Subway Ticket 24 / 48 / 72 h",
    effect: "The standard day above: ¥14,030–¥20,540.",
    source: `tax.metro.tokyo.lg.jp ${OWN}; tokyometro.jp ${TOKYO_METRO_READ}`,
  },
  {
    city: "Kyoto",
    tax: "Every stay taxed: ¥200 under ¥6,000; ¥400 to under ¥20,000; ¥1,000 to under ¥50,000",
    ride: "¥230 city bus (flat); ¥220–¥360 subway",
    pass: "¥1,100 Subway & Bus 1-Day Pass; ¥800 subway-only",
    effect: "Add ¥300 a night on a ¥10,000–¥15,000 room (¥400 tax against Tokyo's ¥100), and ¥200–¥400 on a room under ¥10,000, which Tokyo does not tax. The day pass costs more than Tokyo's.",
    source: `city.kyoto.lg.jp ${OWN} (tax), ${KYOTO_KOTSU_READ} (fares)`,
  },
  {
    city: "Osaka",
    tax: "¥0 under ¥5,000; ¥200 to under ¥15,000; ¥400 to under ¥20,000; ¥500 at ¥20,000+",
    ride: "¥240 for 3–7 km, e.g. Umeda–Namba",
    pass: "¥820 Enjoy Eco Card on weekdays, ¥620 at weekends",
    effect: "Add ¥100 a night on a ¥10,000–¥15,000 room (¥200 tax against Tokyo's ¥100). The weekday pass is about Tokyo's price; the weekend one is cheaper.",
    source: `pref.osaka.lg.jp ${OWN}; subway.osakametro.co.jp ${OSAKA_METRO_READ}`,
  },
  {
    city: "Sapporo, Hokkaido in winter",
    tax: "¥300 under ¥20,000; ¥400 to under ¥50,000; ¥1,000 at ¥50,000+ (Sapporo + Hokkaido taxes combined, since 1 April 2026)",
    ride: "¥210 subway, one zone",
    pass: "¥830 weekday 1-day ticket; ¥520 Donichika at weekends",
    effect: "Add ¥200 a night of tax against Tokyo's ¥100 band, plus ¥1,230 each way New Chitose–Sapporo. In ski season the ordinary airport-train cars fill with ski bags; the reserved u-seat is ¥1,000 extra.",
    source: `city.sapporo.jp ${SAPPORO_TAX_READ} (tax), ${SAPPORO_SUBWAY_READ} (subway); jrhokkaido.co.jp ${JR_HOKKAIDO_READ}`,
  },
];

/** Table (3): how much the trains cost per day — city fares, day passes, shinkansen legs. */
const transportRows = [
  {
    item: "Answer: a city day by subway and bus",
    fare: "¥356–¥1,100 — two or three single rides, or one day pass. A day with a shinkansen leg adds ¥13,970–¥19,560.",
    source: "Sum of the rows below",
  },
  { item: "Tokyo Metro, shortest ride (1–6 km)", fare: "¥178 IC card, ¥180 ticket (child ¥89 / ¥90)", source: `tokyometro.jp, ${TOKYO_METRO_READ}` },
  { item: "Tokyo: 24-hour passes", fare: "¥700 Tokyo Metro 24-hour; ¥1,000 Tokyo Subway Ticket (Metro + Toei, visitors)", source: `tokyometro.jp, ${OWN}` },
  { item: "Osaka Metro, Umeda–Namba (3–7 km)", fare: "¥240", source: `subway.osakametro.co.jp, ${OSAKA_METRO_READ}` },
  { item: "Osaka: Enjoy Eco Card (1-day)", fare: "¥820 weekdays, ¥620 weekends and holidays", source: `subway.osakametro.co.jp, ${OSAKA_METRO_READ}` },
  { item: "Kyoto: city bus / subway", fare: "¥230 flat bus fare; ¥220–¥360 subway by distance", source: `city.kyoto.lg.jp/kotsu, ${KYOTO_KOTSU_READ}` },
  { item: "Kyoto: Subway & Bus 1-Day Pass", fare: "¥1,100 (¥800 subway-only)", source: `city.kyoto.lg.jp/kotsu, ${KYOTO_KOTSU_READ}` },
  { item: "Sapporo subway: single / 1-day", fare: "¥210 one zone; ¥830 weekday 1-day; ¥520 Donichika", source: `city.sapporo.jp, ${SAPPORO_SUBWAY_READ}` },
  { item: "Shinkansen Tokyo–Kyoto, reserved Nozomi", fare: "¥13,970 (non-reserved ¥13,320)", source: `smartEX price list via smart-ex.jp, ${SMARTEX_READ}` },
  { item: "Shinkansen Tokyo–Shin-Osaka, reserved Nozomi", fare: "¥14,720 at the station window", source: `JR Central release of 16 Oct 2026, read ${JR_CENTRAL_READ}` },
  { item: "Shinkansen Tokyo–Hiroshima, reserved Nozomi", fare: "¥19,560", source: `JR West Smart EX page, tickets.jr-odekake.net, ${JR_WEST_READ}` },
  { item: "Airport train New Chitose–Sapporo (Rapid Airport)", fare: "¥1,230", source: `jrhokkaido.co.jp, ${JR_HOKKAIDO_READ}` },
  { item: "JAPAN RAIL PASS, 7-day Ordinary", fare: "¥50,000 bought online, ¥53,000 as an Exchange Order", source: `japanrailpass.net, ${JRPASS_READ}` },
];

type TierRow = {
  item: string;
  save: string;
  mid: string;
  treat: string;
  /** Where the figures in this row come from. */
  source: string;
};

/** Requirements (1) and (3): the per-category daily breakdown, three tiers. */
const dailyBreakdown: TierRow[] = [
  {
    item: "Food, three meals",
    save: `${yen(round10(FOOD_SAVE_LOW))}–${yen(round10(FOOD_SAVE_HIGH))} — two onigiri (¥145.80–¥196.56 each), a ¥420 bowl of chuka soba at Hidakaya, a ¥498 Yoshinoya beef bowl`,
    mid: `${yen(round10(FOOD_MID_LOW))}–${yen(round10(FOOD_MID_HIGH))} — ¥393 of onigiri, a ¥490 Kourakuen chuka soba, eight Kura Sushi plates at ¥110–¥145`,
    treat: `${yen(round10(FOOD_TREAT_LOW))}–${yen(round10(FOOD_TREAT_HIGH))} — the same breakfast plus one Imperial Hotel Nadaman course: ¥9,000 at lunch, ¥28,000 at dinner`,
    source: `sej.co.jp, hidakaya.hiday.co.jp, yoshinoya.com, stores.kourakuen.co.jp, kurasushi.co.jp, imperialhotel.co.jp — all read ${OWN}`,
  },
  {
    item: "City transport (Tokyo)",
    save: `${yen(TRANSPORT_SAVE_LOW)}–${yen(TRANSPORT_SAVE_HIGH)} — two or three rides at the ¥178 IC minimum fare`,
    mid: `${yen(TRANSPORT_MID_LOW)}–${yen(TRANSPORT_MID_HIGH)} — a ¥2,000 Tokyo Subway Ticket spread over 72 hours, or the ¥700 Tokyo Metro 24-hour Ticket`,
    treat: `${yen(TRANSPORT_TREAT)} — the Tokyo Combination Ticket, which adds JR, the buses and the trams inside the wards`,
    source: `tokyometro.jp, read ${OWN}`,
  },
  {
    item: "One paid sight",
    save: "¥0 — the Tokyo Metropolitan Government Building observation decks charge nothing and need no ticket",
    mid: `${yen(SIGHT_MID_LOW)}–${yen(SIGHT_MID_HIGH)} — the Tokyo Tower Main Deck at ¥1,500, or Shibuya Sky at ${yen(SIGHT_MID_HIGH)} booked online for an entry before 15:00`,
    treat: `${yen(SIGHT_TREAT)}+ — teamLab Planets TOKYO, from ¥3,800 by date`,
    source: `operator sites via our ticket-price table — metro.tokyo.lg.jp ${checkedLabel(PRICES.tochoDeck.checked)}, tokyotower.co.jp ${checkedLabel(PRICES.tokyoTower.checked)}, Shibuya Sky ${checkedLabel(PRICES.shibuyaSky.checked)}, teamLab Planets ${checkedLabel(PRICES.teamlabPlanets.checked)}`,
  },
  {
    item: "Data and connectivity",
    save: `${ESIM_DAY} a day — a 7-day eSIM at ${ESIM_WEEK}, bought in your own currency before you fly`,
    mid: `${ESIM_DAY} a day — the same plan; data is the one line that does not move between tiers`,
    treat: `${ESIM_DAY} a day, plus whatever an airport counter charges if you leave it until you land`,
    source: `our daily eSIM price check, last run ${pricesCheckedLabel()}`,
  },
  {
    item: "The room, per night",
    save: `Under ${yen(TOKYO_FREE_BAND)} — the Tokyo band that pays no lodging tax at all`,
    mid: `${yen(TOKYO_FREE_BAND)}–${yen(15000)} — Tokyo adds ¥100 a night of lodging tax in this band`,
    treat: `${yen(15000)} and over — Tokyo adds ¥200 a night`,
    source: `tax.metro.tokyo.lg.jp, read ${OWN}. Room rates are not quoted here: the only prices that exist are live search results`,
  },
  {
    item: "Total per day, before the room",
    save: `${yen(round10(DAY_SAVE_LOW))}–${yen(round10(DAY_SAVE_HIGH))}`,
    mid: `${yen(round10(DAY_MID_LOW))}–${yen(round10(DAY_MID_HIGH))}`,
    treat: `${yen(round10(DAY_TREAT_LOW))}–${yen(round10(DAY_TREAT_HIGH))}`,
    source: "The sum of the rows above, excluding the room",
  },
  {
    item: "Total per day, room in its band",
    save: `Under about ${yen(round10(DAY_SAVE_HIGH + TOKYO_FREE_BAND))}`,
    mid: `About ${yen(round10(DAY_MID_LOW + TOKYO_MID_BAND_LOW))}–${yen(round10(DAY_MID_HIGH + TOKYO_MID_BAND_HIGH))}`,
    treat: `From about ${yen(round10(DAY_TREAT_LOW + TOKYO_TOP_BAND))}`,
    source: "The rows above plus a room at the bottom of each Tokyo lodging-tax band, tax included",
  },
];

type TripRow = {
  length: string;
  save: string;
  mid: string;
  treat: string;
  room: string;
};

/** Requirement (2): 3, 7, 10 and 14-day totals. */
const tripTotals: TripRow[] = [3, 7, 10, 14].map((n) => ({
  length: `${n} days / ${n} nights`,
  save: `${yen(round100(DAY_SAVE_LOW * n))}–${yen(round100(DAY_SAVE_HIGH * n))}`,
  mid: `${yen(round100(DAY_MID_LOW * n))}–${yen(round100(DAY_MID_HIGH * n))}`,
  treat: `${yen(round100(DAY_TREAT_LOW * n))}–${yen(round100(DAY_TREAT_HIGH * n))}`,
  room: `Untaxed band: under ${yen(TOKYO_FREE_BAND * n)} · ¥100 band: ${yen(TOKYO_MID_BAND_LOW * n)}–${yen(TOKYO_MID_BAND_HIGH * n)} · ¥200 band: from ${yen(TOKYO_TOP_BAND * n)}`,
}));

/** The headline a search result is asking for: seven nights in Tokyo, all in. */
const WEEK_MID_LOW = round100(DAY_MID_LOW * 7 + TOKYO_MID_BAND_LOW * 7);
const WEEK_MID_HIGH = round100(DAY_MID_HIGH * 7 + TOKYO_MID_BAND_HIGH * 7);
const WEEK_SAVE_CEILING = round100(DAY_SAVE_HIGH * 7 + TOKYO_FREE_BAND * 7);

/** Requirement (4): the quick-reference table. One published price per row. */
const quickPrices = [
  {
    item: "Tokyo subway, shortest ride (1–6 km)",
    price: `${yen(METRO_TICKET)} paper ticket, ${yen(METRO_IC)} on an IC card (child ¥90 / ¥89)`,
    source: `tokyometro.jp, ${OWN}`,
  },
  {
    item: "Tokyo Metro 24-hour Ticket",
    price: yen(METRO_24H),
    source: `tokyometro.jp, ${OWN}`,
  },
  {
    item: "Tokyo Metro + Toei Subway one-day ticket",
    price: `${yen(METRO_TOEI_1DAY)} (child ¥550)`,
    source: `tokyometro.jp, ${OWN}`,
  },
  {
    item: "Tokyo Subway Ticket, 24 / 48 / 72 hour (visitors)",
    price: `${yen(SUBWAY_TICKET_24)} / ${yen(SUBWAY_TICKET_48)} / ${yen(SUBWAY_TICKET_72)}, child half price`,
    source: `tokyometro.jp, ${OWN}`,
  },
  {
    item: "Tokyo Combination Ticket (Metro, Toei, JR, buses, trams)",
    price: `${yen(TOKYO_COMBINATION)} (child ¥860)`,
    source: `tokyometro.jp, ${OWN}`,
  },
  {
    item: "Convenience-store onigiri (7-Eleven)",
    price: "¥145.80 to ¥378 including tax, by filling",
    source: `sej.co.jp, ${OWN}`,
  },
  {
    item: "Ramen at a chain — chuka soba, Hidakaya",
    price: `${yen(HIDAKAYA_RAMEN)} including tax`,
    source: `hidakaya.hiday.co.jp, ${OWN}`,
  },
  {
    item: "Ramen at a chain — chuka soba, Kourakuen",
    price: `${yen(KOURAKUEN_RAMEN)} including tax`,
    source: `stores.kourakuen.co.jp, ${OWN}`,
  },
  {
    item: "Beef bowl (gyudon), Yoshinoya, regular size",
    price: `${yen(GYUDON_IN)} eat-in, ${yen(GYUDON_OUT)} takeaway, including tax`,
    source: `yoshinoya.com, ${OWN}`,
  },
  {
    item: "Conveyor-belt sushi, Kura Sushi",
    price: "From ¥110, ¥115, ¥125 or ¥145 a plate depending on which store tier you are in",
    source: `kurasushi.co.jp, ${OWN}`,
  },
  {
    item: "Hotel restaurant course (Imperial Hotel Tokyo, Nadaman)",
    price: `Lunch ${yen(NADAMAN_LUNCH_LOW)}–${yen(NADAMAN_LUNCH_HIGH)}, dinner from ${yen(NADAMAN_DINNER)}, service charge and tax included`,
    source: `imperialhotel.co.jp, ${OWN}`,
  },
  {
    item: "Tokyo Metropolitan Government Building observation decks",
    price: "Free, and no ticket of any kind",
    source: `${PRICES.tochoDeck.source}, ${checkedLabel(PRICES.tochoDeck.checked)}`,
  },
  {
    item: "Tokyo Tower, Main Deck (150 m)",
    price: `${PRICES.tokyoTower.adult} (child ${PRICES.tokyoTower.child})`,
    source: `${PRICES.tokyoTower.source}, ${checkedLabel(PRICES.tokyoTower.checked)}`,
  },
  {
    item: "Tokyo Skytree, Floor 350",
    price: PRICES.tokyoSkytree.adult,
    source: `${PRICES.tokyoSkytree.source}, ${checkedLabel(PRICES.tokyoSkytree.checked)}`,
  },
  {
    item: "Shibuya Sky",
    price: `${PRICES.shibuyaSky.adult} online, ${PRICES.shibuyaSky.atDoor} at the door`,
    source: `${PRICES.shibuyaSky.source}, ${checkedLabel(PRICES.shibuyaSky.checked)}`,
  },
  {
    item: "teamLab Planets TOKYO",
    price: `${PRICES.teamlabPlanets.adult} (child ${PRICES.teamlabPlanets.child})`,
    source: `${PRICES.teamlabPlanets.source}, ${checkedLabel(PRICES.teamlabPlanets.checked)}`,
  },
  {
    item: "Todai-ji Great Buddha Hall, Nara",
    price: `${PRICES.todaiji.adult} (child ${PRICES.todaiji.child})`,
    source: `${PRICES.todaiji.source}, ${checkedLabel(PRICES.todaiji.checked)}`,
  },
  {
    item: "Shinkansen, Tokyo → Kyoto, reserved Ordinary",
    price: "¥13,970 on a Nozomi, ¥13,650 on a Hikari or Kodama, ¥13,320 non-reserved",
    source: `smartEX price list via smart-ex.jp, ${SMARTEX_READ}`,
  },
  {
    item: "Narita Express, Narita Airport → Tokyo",
    price: `${yen(naritaTokyo.fareYen)} — a rounded reference value`,
    source: `data/jr-fares.json, as of ${FARE_AS_OF}`,
  },
  {
    item: "Lodging tax, Tokyo, per person per night",
    price: "¥0 under ¥10,000, ¥100 from ¥10,000 to under ¥15,000, ¥200 at ¥15,000 and over",
    source: `tax.metro.tokyo.lg.jp, ${OWN}`,
  },
];

/** Requirement (5): what a pass actually does to the transport line. */
const passMath = [
  {
    pass: "Tokyo Subway Ticket, 72 hour",
    price: yen(SUBWAY_TICKET_72),
    without: `${yen(METRO_IC)} per ride at the IC minimum fare, so ¥2,000 is 11 rides and change`,
    verdict: "Pays for itself on the twelfth ride, and a foreign contactless card will not open a Metro or Toei gate at all. Covers Tokyo Metro and Toei — not JR, so not the Yamanote Line.",
  },
  {
    pass: "Tokyo Metro 24-hour Ticket",
    price: yen(METRO_24H),
    without: `${yen(METRO_IC)} per ride, so ¥700 is three rides and change`,
    verdict: "Pays off on the fourth ride, but only on Tokyo Metro — a Toei line mid-day breaks it.",
  },
  {
    pass: "Tokyo Metro + Toei one-day ticket",
    price: yen(METRO_TOEI_1DAY),
    without: `${yen(METRO_IC)} per ride, so ¥1,100 is six rides and change`,
    verdict: "Pays off on the seventh ride and removes the question of which company runs which line.",
  },
  {
    pass: "Tokyo Combination Ticket",
    price: yen(TOKYO_COMBINATION),
    without: "Both subway operators plus JR inside the wards, the Toei buses and the Arakawa tram, bought separately",
    verdict: "The only one of the four that includes JR, so the only one that covers the Yamanote Line.",
  },
  {
    pass: PRICES.osakaAmazingPass.name,
    price: `${PRICES.osakaAmazingPass.adult} for one day, ¥5,000 for two`,
    without: "Osaka Metro and city-bus fares, plus every admission separately",
    verdict: PRICES.osakaAmazingPass.bookingNote,
  },
  {
    pass: "JAPAN RAIL PASS, 7-day Ordinary",
    price: `${yen(JR_PASS_7_ONLINE)} bought online, ${yen(JR_PASS_7_AGENCY)} as an Exchange Order from an overseas agency`,
    without: `${yen(tokyoKyoto.fareYen)} Tokyo–Kyoto, ${yen(kyotoHiroshima.fareYen)} Kyoto–Hiroshima and ${yen(tokyoHiroshima.fareYen)} Hiroshima–Tokyo add up to ${yen(GOLDEN_LOOP)}`,
    verdict: `Even the full Tokyo–Kyoto–Hiroshima–Tokyo loop on pass-eligible trains comes to ${yen(GOLDEN_LOOP)} — ${yen(JR_PASS_7_ONLINE - GOLDEN_LOOP)} short of the pass. It pays off on itineraries busier than that, not on the Golden Route.`,
  },
];

/** The admission prices worth booking before you go, and what the door costs. */
const bookAhead: AttractionPrice[] = [
  PRICES.shibuyaSky,
  PRICES.tokyoSkytree,
  PRICES.teamlabBorderless,
  PRICES.teamlabPlanets,
  PRICES.tokyoTower,
];

/** Requirement (6): the prepay list, each line with a figure behind it. */
const savingTips = [
  {
    title: "Buy the admission online rather than at the window",
    desc: `This is the one saving with a published number on both sides of it. Shibuya Sky is ${PRICES.shibuyaSky.adult} online against ${PRICES.shibuyaSky.atDoor} at the door; Tokyo Skytree's same-day counter adds a ¥500 service fee per ticket; teamLab Borderless costs ¥200 more per adult bought on site. Figures from the operators' own sites, dates in the table below.`,
  },
  {
    title: "Price the rail pass against your own legs before you buy it",
    desc: `A 7-day Ordinary JR Pass is ${yen(JR_PASS_7_ONLINE)} online and ${yen(JR_PASS_7_AGENCY)} as an Exchange Order from an overseas agency — the same pass, ¥3,000 apart. Then add up what you would actually ride: Tokyo–Kyoto–Hiroshima–Tokyo on pass-eligible trains is ${yen(GOLDEN_LOOP)}, which is less than the pass. Pass prices read on japanrailpass.net on ${PASS_CHECKED}.`,
  },
  {
    title: "Put the city days on one pass, not on single fares",
    desc: `At the ¥178 IC minimum fare, a ¥2,000 72-hour Tokyo Subway Ticket is already ahead on the twelfth ride, and three days of sightseeing rarely stops at eleven. In Osaka the sum is different: the ${PRICES.osakaAmazingPass.adult} Amazing Pass is paid for by the admissions bundled with it rather than by the rides.`,
  },
  {
    title: "Choose the room's tax band, not just the room",
    desc: "Tokyo charges no lodging tax at all below ¥10,000 a night, ¥100 from ¥10,000 to ¥15,000 and ¥200 above it — and from 1 April 2027 it switches to a flat 3% with stays under ¥13,000 untaxed. Osaka exempts anything under ¥5,000. Kyoto taxes every stay, from ¥200. On a two-week trip the gap between the Tokyo and Kyoto bands is real money.",
  },
  {
    title: "Eat where the prices are published",
    desc: `Japan's chains print their prices online, which is why this page can quote them: ¥420 for a bowl of chuka soba at Hidakaya, ¥498 for a Yoshinoya beef bowl, onigiri from ¥145.80 at 7-Eleven, Kura Sushi from ¥110 a plate. Three meals at those prices is ${yen(round10(FOOD_SAVE_LOW))}–${yen(round10(FOOD_SAVE_HIGH))} a day. All read ${OWN}.`,
  },
  {
    title: "Buy the data before you fly, not at the airport",
    desc: `A week of data on 5 GB is ${ESIM_WEEK} on the prices re-read daily — about ${ESIM_DAY} a day, in your own currency, settled before you land. An arrivals-hall counter prices the same thing in yen at whatever it likes.`,
  },
];

/** Costs that are real, published, and missing from most budgets. */
const hiddenCosts = [
  {
    cost: "Lodging tax, Tokyo",
    detail:
      "Nothing under ¥10,000 per person per night, ¥100 from ¥10,000 to under ¥15,000, ¥200 at ¥15,000 and over. From 1 April 2027 it becomes a flat 3% of the room rate, with stays under ¥13,000 untaxed and minpaku brought into scope.",
    source: `tax.metro.tokyo.lg.jp, ${OWN}`,
  },
  {
    cost: "Lodging tax, Kyoto City",
    detail:
      "Charged on every stay, with no untaxed band: ¥200 under ¥6,000, ¥400 from ¥6,000 to under ¥20,000, ¥1,000 from ¥20,000 to under ¥50,000, ¥4,000 from ¥50,000 to under ¥100,000 and ¥10,000 above that. These rates took effect on 1 March 2026, and the city defines the room rate as the room-only charge before meals and consumption tax.",
    source: `city.kyoto.lg.jp, ${OWN}`,
  },
  {
    cost: "Lodging tax, Osaka Prefecture",
    detail:
      "Nothing under ¥5,000 per person per night, then ¥200 to under ¥15,000, ¥400 to under ¥20,000 and ¥500 at ¥20,000 and over. In force since 1 September 2026; the previous exemption line was ¥7,000.",
    source: `pref.osaka.lg.jp, ${OWN}`,
  },
  {
    cost: "The ATM's own fee on a foreign card",
    detail:
      "Separate from anything your own card charges. Japan Post Bank states that an ATM usage fee of ¥220 including tax per use may apply to certain cards issued abroad; Seven Bank publishes no figure and says only that fees vary by card brand. Few, large withdrawals therefore cost less than many small ones.",
    source: "jp-bank.japanpost.jp and sevenbank.co.jp, read 26 October 2026",
  },
  {
    cost: "Buying the ticket at the venue instead of online",
    detail:
      "Not a tax, but it behaves like one. Shibuya Sky is ¥300 more at the counter, Tokyo Skytree's same-day counter adds a ¥500 service fee per ticket, and teamLab Borderless is ¥200 more per adult bought on site.",
    source: "Operator sites, dates in the booking table above",
  },
  {
    cost: "Tipping",
    detail:
      "Not customary in Japan and not expected at restaurants, taxis or hotels. There is no figure to budget for, which is one of the few ways Japan is cheaper than it looks on paper. What can appear instead is a service charge at first-class hotels and an izakaya seating charge (otoshi).",
    source: "JNTO, read 14 November 2026",
  },
];

// FAQ cut to five on 16 Nov 2026 (rule: 3–5 questions in FAQPage). The Tokyo-per-day
// question moved to tokyo-trip-cost; food, tourist tax and two-week totals stay in the body.
const faqItems = [
  {
    q: "How much money do you need per day in Japan?",
    a: `About ${yen(ALLIN_MID_LOW)}–${yen(ALLIN_MID_HIGH)} (${usd(ALLIN_MID_LOW)}–${usd(ALLIN_MID_HIGH)}) per person per day on a standard budget, room, food, city transport and one paid sight included. A saving day is up to about ${yen(ALLIN_SAVE_CEILING)} (${usd(ALLIN_SAVE_CEILING)}) with a room under ¥10,000 and chain meals; a comfort day is from about ${yen(ALLIN_TREAT_FLOOR)} (${usd(ALLIN_TREAT_FLOOR)}) with a ¥15,000+ room and one hotel-restaurant course. The room is priced at the bottom of each Tokyo lodging-tax band; long-distance trains and flights are extra. Dollars at ¥${FX_YEN_PER_USD} = US$1, the Federal Reserve rate for ${FX_RATE_DATE}.`,
  },
  {
    q: "How much should I budget for transport in Japan per day?",
    a: `Inside one city, ¥356–¥1,100: two or three subway rides at ¥178 on an IC card in Tokyo, or one day pass — ¥700 for the Tokyo Metro 24-hour Ticket, ¥820 for Osaka's Enjoy Eco Card on a weekday, ¥830 for Sapporo's weekday subway ticket, ¥1,100 for Kyoto's Subway & Bus 1-Day Pass. A day with a shinkansen leg adds ¥13,970 Tokyo–Kyoto or ¥19,560 Tokyo–Hiroshima on a reserved Nozomi. Fares from the operators, read 28 October to 16 November 2026.`,
  },
  {
    q: "Is Japan expensive to visit in 2026?",
    a: `Not on the daily lines: a Tokyo subway ride is ¥178, a chain bowl of chuka soba ¥420, a Yoshinoya beef bowl ¥498, and the Tokyo Metropolitan Government Building decks are free. The room and long-distance rail are the expensive lines — a ¥13,970 shinkansen to Kyoto, a 7-day JR Pass at ¥50,000 online or ¥53,000 from an agency since the October 2026 price rise. At ¥${FX_YEN_PER_USD} to the dollar (${FX_RATE_DATE}), a standard day of ${yen(ALLIN_MID_LOW)}–${yen(ALLIN_MID_HIGH)} is ${usd(ALLIN_MID_LOW)}–${usd(ALLIN_MID_HIGH)}.`,
  },
  {
    q: "How can I save money in Japan?",
    a: `Keep the Tokyo room under ¥10,000 a person, which removes the lodging tax; buy timed admissions online (Shibuya Sky is ${PRICES.shibuyaSky.adult} online against ${PRICES.shibuyaSky.atDoor} at the door); put city days on a pass — a ¥2,000 72-hour Tokyo Subway Ticket beats ¥178 rides from the twelfth ride; eat at chains that publish their prices; price the JR Pass against your actual legs, because the Tokyo–Kyoto–Hiroshima–Tokyo loop comes to less than even the ¥50,000 online price of the 7-day pass (¥53,000 from an agency); and buy data before you fly instead of at an airport counter.`,
  },
  {
    q: "Is the JR Pass worth it for my budget?",
    a: `Only on an itinerary busier than the Golden Route. A 7-day Ordinary JAPAN RAIL PASS is ¥50,000 bought online and ¥53,000 as an Exchange Order from an overseas agency, on the JR Group's own price table read on ${PASS_CHECKED}. Against that, the pass-eligible fares on this page — ¥13,970 Tokyo–Kyoto, ¥11,400 Kyoto–Hiroshima, ¥19,080 Hiroshima–Tokyo — come to ¥44,450 for the whole Tokyo–Kyoto–Hiroshima–Tokyo loop, which is ¥5,550 less than the pass. If your trip is Tokyo plus one or two intercity hops, individual tickets are cheaper; if it adds Kanazawa, Tohoku or Hokkaido, the pass starts to win. Fares are rounded reference values from our own data as of ${FARE_AS_OF}.`,
  },
];

// Title, meta, H1 and the opening re-aimed at Japan as a whole on 9 Nov 2026
// (task-jtk-20261109-02): the Tokyo-only queries now have /guides/money/tokyo-trip-cost.
// 16 Nov 2026 (task-jtk-20261116-03): "per day" put into title, H1 and meta for "japan travel
// budget per day"; still no "Tokyo" in the title — Tokyo-only queries belong to tokyo-trip-cost.
const TITLE = "Japan Travel Budget per Day 2026: Costs & Train Fares";
// 21 Dec 2026 (task jtk-20261221-C01): title kept (already changed 4 times); meta and opening now answer
// "is Japan expensive" and "how much money per day" with the three tiers from the per-day table.
const META = `Japan travel budget per day 2026: is Japan expensive? Up to ${yen(ALLIN_SAVE_CEILING)} saving, ${yen(ALLIN_MID_LOW)}–${yen(ALLIN_MID_HIGH)} standard, ${yen(ALLIN_TREAT_FLOOR)}+ comfort a day per person, room included.`;
const ROUTE = "/guides/money/japan-travel-budget";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanTravelBudgetPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={META} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta property="og:description" content={META} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={META} />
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
              route: ROUTE,
              headline: TITLE,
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
                { "@type": "ListItem", position: 1, name: "Home",              item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides",            item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Money & Payment",   item: "https://www.japan-travel-kit.com/guides/money" },
                { "@type": "ListItem", position: 4, name: "Japan Travel Budget", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <Link href="/guides/money" className={styles.breadLink}>Money &amp; Payment</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Japan Travel Budget</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Japan Travel Budget per Day 2026: <br />Costs &amp; Train Fares
          </h1>
          <p className={styles.heroSubtitle}>
            Every yen figure on this page is a published price — an operator&apos;s own fare, an
            official admission, a government tax band — or arithmetic on those, shown rather than
            asserted. Prices read {OWN}.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices only", `Checked ${OWN}`].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Answer first — the paragraph the search result is asking for, before anything else. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Is Japan expensive? Not day to day.{" "}
            <strong>
              A day in Japan costs up to about {yen(ALLIN_SAVE_CEILING)} ({usd(ALLIN_SAVE_CEILING)}) on a saving budget,{" "}
              {yen(ALLIN_MID_LOW)}–{yen(ALLIN_MID_HIGH)} ({usd(ALLIN_MID_LOW)}–{usd(ALLIN_MID_HIGH)}) on a standard one and from
              about {yen(ALLIN_TREAT_FLOOR)} ({usd(ALLIN_TREAT_FLOOR)}) for comfort, per person with the room, three meals, city
              transport and one paid sight included.
            </strong>{" "}
            Saving means a room under ¥10,000 and chain meals; comfort means a ¥15,000+ room and one hotel-restaurant
            course. Long-distance trains are a separate line: a reserved Nozomi
            from Tokyo to Kyoto is ¥13,970 one way. Dollars are converted at ¥{FX_YEN_PER_USD} = US$1, the Federal
            Reserve&apos;s H.10 rate for {FX_RATE_DATE}.
          </p>
          <p className={styles.bodyText}>
            Those totals are sums of published prices you can check: ¥178 an IC subway ride, ¥420 for a bowl of chuka
            soba at Hidakaya, ¥498 for a Yoshinoya beef bowl, ¥1,500 for the Tokyo Tower Main Deck, {yen(SIGHT_MID_HIGH)} for
            Shibuya Sky booked online. The room is priced at the bottom of each band the Tokyo government draws for its
            lodging tax — no tax under ¥10,000 per person per night, ¥100 from ¥10,000 to ¥15,000, ¥200 above it —
            because live room rates change by date.
          </p>
          <p className={styles.bodyText}>
            Put the two together and <strong>seven nights is roughly {yen(WEEK_MID_LOW)}–{yen(WEEK_MID_HIGH)} all
            in at the standard tier</strong>, or under about {yen(WEEK_SAVE_CEILING)} if the room stays inside the
            untaxed band — before international flights and before any long-distance rail, which is a separate line
            rather than a daily one: a {yen(tokyoKyoto.fareYen)} shinkansen to Kyoto, and a 7-day JR Pass at{" "}
            {yen(JR_PASS_7_ONLINE)} that only pays off on a route busier than the Golden Route loop. If you are
            staying in Tokyo only, our <Link href="/guides/money/tokyo-trip-cost">Tokyo trip cost guide</Link> prices
            that on the city&apos;s own visitor survey instead, and if this is your first trip, our{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary">first time Japan itinerary</Link> lays out
            a nine-day route to multiply these daily figures across. For a reality check on all of it: the Japan Tourism Agency&apos;s own inbound
            consumption survey put travel expenditure at <strong>¥234,000 per visitor</strong> for July–September
            2026 (1st preliminary), across a total of ¥2,207.6 billion. Read on mlit.go.jp, {OWN}. How to pay
            for it — card, cash or ATM — is in our{" "}
            <Link href="/guides/money" style={{ color: "var(--text)", fontWeight: 600 }}>money in Japan</Link> guide,
            and the cash part of it in{" "}
            <Link href="/guides/money/how-much-yen-to-bring-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              how much yen to bring to Japan
            </Link>
            ; for the card side, see{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              what is the best travel card for Japan
            </Link>{" "}
            by the country your account is in.
          </p>
        </section>

        {/* Table (1), 16 Nov 2026: the per-day answer by style, room included, with US$. */}
        <section className={styles.comparisonSection} data-placement="per-day-budget-table">
          <span className={styles.sectionLabel}>Per day, all in</span>
          <h2 className={styles.sectionTitle}>How much money do you need per day in Japan?</h2>
          <p className={styles.bodyText}>
            {yen(ALLIN_MID_LOW)}–{yen(ALLIN_MID_HIGH)} ({usd(ALLIN_MID_LOW)}–{usd(ALLIN_MID_HIGH)}) per person per day at a
            standard level, room included. The table shows where each yen goes, so you can swap any line for your
            own plan.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Style", "Room, per person per night", "Food", "City transport", "One sight", "Total per day", "In US$"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {perDayStyles.map((row, i) => (
                    <tr key={row.style} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : {}}>
                      <td className={styles.tdProvider}>{row.style}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.room}</td>
                      <td style={{ fontSize: "0.84rem", whiteSpace: "nowrap" }}>{row.food}</td>
                      <td style={{ fontSize: "0.84rem", whiteSpace: "nowrap" }}>{row.transport}</td>
                      <td style={{ fontSize: "0.84rem", whiteSpace: "nowrap" }}>{row.sights}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                      <td style={{ fontSize: "0.84rem", whiteSpace: "nowrap" }}>{row.totalUsd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-16 (exchange rate and Tokyo Metro fares). Menu prices, Tokyo passes and the Tokyo
            lodging-tax bands read {OWN}; admissions as dated in the sightseeing table below. Per person, excluding
            flights and long-distance rail. Food: two onigiri, a chain ramen and a beef bowl (saving); onigiri,
            ramen and eight conveyor-belt sushi plates (standard); one Imperial Hotel Nadaman course (comfort).
            Sources:{" "}
            <a href="https://www.tokyometro.jp/en/ticket/regular/index.html" target="_blank" rel="noopener noreferrer">tokyometro.jp</a>,{" "}
            <a href="https://www.tax.metro.tokyo.lg.jp/" target="_blank" rel="noopener noreferrer">tax.metro.tokyo.lg.jp</a>,{" "}
            <a href={FX_URL} target="_blank" rel="noopener noreferrer">Federal Reserve H.10</a> (¥{FX_YEN_PER_USD} per US$, {FX_RATE_DATE}).
            The per-category detail, with every component price, is in the{" "}
            <a href="#per-category" style={{ color: "var(--red)", fontWeight: 600 }}>per-day breakdown</a> further down.
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* Klook, all bands, directly under the answer: what can be paid before arrival. Moved here 16 Nov 2026. */}
        <KlookTripPrep
          label="Pay before you arrive"
          heading="What You Can Pay For Before You Land"
          intro="The room (Klook hotels), the subway pass and the airport leg (transport passes) and mobile data (Klook eSIM) can all be settled in your own currency before you fly. Klook prices change by date, so open each listing for the figure on your dates."
          items={budgetTopPrep}
          adPlacement="budget-top"
          headingLevel={3}
        />

        {/* 21 Dec 2026 (C01): Stay22 hotel map under the answer — the room is the line that moves with the date. */}
        <Stay22Map place="tokyoStation" />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Saving, per day before the room</p>
                <p className={styles.verdictStatValue}>{yen(round10(DAY_SAVE_LOW))}–{yen(round10(DAY_SAVE_HIGH))}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Standard, per day before the room</p>
                <p className={styles.verdictStatValue}>{yen(round10(DAY_MID_LOW))}–{yen(round10(DAY_MID_HIGH))}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>7 nights, all in</p>
                <p className={styles.verdictStatValue}>{yen(WEEK_MID_LOW)}–{yen(WEEK_MID_HIGH)}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>The two lines that decide your budget:</strong> the room, and long-distance rail. Everything
              else in Japan is cheaper than its reputation — a subway ride is ¥178, a bowl of ramen at a chain is
              ¥420, and one of Tokyo&apos;s best observation decks costs nothing at all.
            </p>
          </div>
        </div>

        {/* Tokyo-only readers ("trip to tokyo cost" on Bing) go straight to the Tokyo page. */}
        <aside className={styles.verdictBox} data-placement="tokyo-only-box">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Only going to Tokyo?</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              This page prices a trip across Japan, long-distance rail included. A Tokyo-only stay is priced on its own,
              per day and for 3, 5 and 7 days, from the Tokyo Metropolitan Government&apos;s survey of what foreign
              visitors spent in the city in 2025.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <Link href="/guides/money/tokyo-trip-cost" className={styles.verdictBtn}>
                Tokyo trip cost: per day and for 5 days →
              </Link>
            </div>
          </div>
        </aside>

        <EsimCtaTop />

        {/* Table (2), 16 Nov 2026: what changes by city. */}
        <section className={styles.comparisonSection} data-placement="city-budget-table">
          <span className={styles.sectionLabel}>By city</span>
          <h2 className={styles.sectionTitle}>Does the daily budget change between Tokyo, Kyoto, Osaka and Hokkaido?</h2>
          <p className={styles.bodyText}>
            Only by a few hundred yen a day: the lodging tax and the day pass are what move. Kyoto taxes every
            stay, Osaka exempts rooms under ¥5,000, and Sapporo adds ¥300 a night under ¥20,000 since April 2026.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["City", "Lodging tax, per person per night", "A single ride", "Day pass", "Against the Tokyo standard day", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cityRows.map((row, i) => (
                    <tr key={row.city} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : {}}>
                      <td className={styles.tdProvider}>{row.city}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.tax}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.ride}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.effect}</td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-16 (Sapporo and Hokkaido lodging tax, Tokyo Metro). Official pages:{" "}
            <a href="https://www.city.sapporo.jp/citytax/shukuhakuzei/index.html" target="_blank" rel="noopener noreferrer">city.sapporo.jp</a>,{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/en/" target="_blank" rel="noopener noreferrer">Kyoto City Bus &amp; Subway</a>,{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">Osaka Metro</a>,{" "}
            <a href="https://www.tokyometro.jp/en/ticket/regular/index.html" target="_blank" rel="noopener noreferrer">Tokyo Metro</a>.
            Kyoto&apos;s top bands (¥4,000 and ¥10,000) are in the accommodation table below. For a winter trip north,
            the{" "}
            <Link href="/guides/attractions/hokkaido-winter-tours" style={{ color: "var(--red)", fontWeight: 600 }}>
              Hokkaido winter tours guide
            </Link>{" "}
            covers the days public transport does badly, and the{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyoto Subway and Bus Pass
            </Link>{" "}
            and{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka Metro Pass
            </Link>{" "}
            guides work out when each day pass pays.
          </p>
        </section>

        {/* Table (3), 16 Nov 2026: "average daily train cost in Japan". */}
        <section className={styles.comparisonSection} data-placement="daily-transport-table">
          <span className={styles.sectionLabel}>Trains per day</span>
          <h2 className={styles.sectionTitle}>How much should I budget for transport in Japan per day?</h2>
          <p className={styles.bodyText}>
            ¥356–¥1,100 for a city day — two or three single rides, or one day pass. A day with a shinkansen leg
            adds ¥13,970 (Tokyo–Kyoto) to ¥19,560 (Tokyo–Hiroshima) on a reserved Nozomi, which is why long-distance
            rail belongs in its own line of the budget rather than in the daily one. The cheapest way from Tokyo to
            Osaka is the{" "}
            <Link href="/guides/transport/tokyo-to-osaka-night-bus">Tokyo to Osaka night bus</Link>, from about ¥3,000
            a seat overnight (WILLER TRAVEL and West JR Bus, read 4 Dec 2026).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Adult fare", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : {}}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-16 (Tokyo Metro, JR Pass). Official pages:{" "}
            <a href="https://www.tokyometro.jp/en/ticket/regular/index.html" target="_blank" rel="noopener noreferrer">tokyometro.jp</a>,{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">subway.osakametro.co.jp</a>,{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/en/" target="_blank" rel="noopener noreferrer">city.kyoto.lg.jp/kotsu</a>,{" "}
            <a href="https://smart-ex.jp/en/" target="_blank" rel="noopener noreferrer">smart-ex.jp</a>,{" "}
            <a href="https://global.jr-central.co.jp/en/" target="_blank" rel="noopener noreferrer">JR Central</a>,{" "}
            <a href="https://www.japanrailpass.net/en/" target="_blank" rel="noopener noreferrer">japanrailpass.net</a>.
            The Nozomi fares rise for tickets bought from 1 July 2027, on the JR Central and JR West release of
            16 October 2026. More fares by city in the{" "}
            <Link href="/guides/transport" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan transport guide
            </Link>
            , and a full shinkansen fare table in the{" "}
            <Link href="/guides/transport/shinkansen-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              shinkansen guide
            </Link>
            .
          </p>
        </section>

        {/* Q1 — "trip to tokyo japan cost", with the trip-length totals. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Trip totals</span>
          <h2 className={styles.sectionTitle}>How much does a trip to Japan cost?</h2>
          <p className={styles.bodyText}>
            Three nights is {yen(round100(DAY_MID_LOW * 3))}–{yen(round100(DAY_MID_HIGH * 3))} before the room at a
            standard level and seven nights is {yen(round100(DAY_MID_LOW * 7))}–{yen(round100(DAY_MID_HIGH * 7))}, on
            the published prices in the next table. The room is added separately, at whichever of Tokyo&apos;s three
            lodging-tax bands you decide to book in — which is the only part of a Japan budget nobody can quote you
            honestly in advance.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip length", "Saving", "Standard", "Comfort", "The room, added at its Tokyo tax band"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tripTotals.map((row) => (
                    <tr key={row.length}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.save}</td>
                      <td style={{ fontWeight: 600, color: "var(--sumi)", whiteSpace: "nowrap" }}>{row.mid}</td>
                      <td style={{ color: "var(--text-muted)", whiteSpace: "nowrap" }}>{row.treat}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Per person, one night counted per day, and excluding international flights and long-distance rail. The
            three tier columns are the sums of the per-category table below; the room column is the bottom of each
            Tokyo lodging-tax band with the tax added. Every input is a published price read on {OWN} or carried
            from our own dated price records — the sources are in each table. For the 10-day row laid out as a
            route — nine nights on Tokyo, Kyoto and Osaka with the long trains priced in — see our{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary">10-day Japan itinerary</Link>.
          </p>
        </section>

        {/* Q2 — "how much should I budget per day", and the per-category breakdown. */}
        <section className={styles.comparisonSection} id="per-category">
          <span className={styles.sectionLabel}>Per day, by category</span>
          <h2 className={styles.sectionTitle}>How much should I budget per day in Japan?</h2>
          <p className={styles.bodyText}>
            {yen(round10(DAY_SAVE_LOW))}–{yen(round10(DAY_SAVE_HIGH))} before the room at the saving end and{" "}
            {yen(round10(DAY_MID_LOW))}–{yen(round10(DAY_MID_HIGH))} at a standard one. Here is where each yen of
            that goes, with the component prices in the cell so you can swap any of them for your own plan.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Saving", "Standard", "Comfort"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dailyBreakdown.map((row) => (
                    <tr
                      key={row.item}
                      style={row.item.startsWith("Total") ? { fontWeight: 700, background: "var(--paper)" } : {}}
                    >
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {row.item}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.source}</span>
                        {/* The connectivity line is the one row with a product attached to it. */}
                        {row.item.startsWith("Data") && (
                          <KlookLink
                            href={klookEsim.url}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            style={{ display: "block", marginTop: "0.35rem", color: "var(--accent)", fontWeight: 600, fontSize: "0.8rem" }}
                          >
                            {klookEsim.ctaLabel}
                          </KlookLink>
                        )}
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>{row.save}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.mid}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.treat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Long-distance rail is deliberately not in this table. A {yen(tokyoKyoto.fareYen)} Tokyo–Kyoto leg is a
            one-off, not a daily cost, and spreading it across the days is how budgets end up wrong in both
            directions — see the pass arithmetic further down. The one link in the table goes to Klook&apos;s own
            Japan eSIM listing; no Klook price appears anywhere on this page, because Klook prices change by
            date.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Travel insurance is the other one-off left out of the daily figures. Whether it is required and what
            it should cover is answered on{" "}
            <Link href="/guides/money/japan-travel-insurance">do you need travel insurance for Japan</Link>; what a policy
            costs for your trip length and age, and which one to pick, is on our guide to the{" "}
            <Link href="/guides/money/best-travel-insurance-japan">best travel insurance for Japan</Link>.
            For a budget line, two weeks of{" "}
            <Link href="/guides/money/japan-travel-insurance">Japan travel insurance</Link> on SafetyWing Essential
            was quoted at US$31.36 for ages 10–39 on 22 Dec 2026.
          </p>
        </section>

        {/* Q3 — "how much do things cost in japan": the quick-reference table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Quick reference</span>
          <h2 className={styles.sectionTitle}>How much do things cost in Japan?</h2>
          <p className={styles.bodyText}>
            The short version: a subway ride ¥178, a bowl of chuka soba ¥420, a beef bowl ¥498, a convenience-store
            onigiri from ¥145.80, an observation deck ¥1,500–{yen(SIGHT_MID_HIGH)} and a shinkansen to Kyoto {yen(tokyoKyoto.fareYen)}.
            Every row below names the site the figure was read off and the date.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "What it costs", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {quickPrices.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Chain prices are the national menu prices those companies publish and can change; the two rail fares are
            rounded reference values from our own data, because neither JR East nor JR Central publishes a static
            long-distance fare table and JR East revised its fares on 14 March 2026. For the full admission list see
            our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan attraction ticket prices
            </Link>{" "}
            table, which sorts every admission by city —{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices#tokyo-ticket-prices" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo
            </Link>
            ,{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices#osaka-ticket-prices" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka
            </Link>{" "}
            and{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices#kyoto-ticket-prices" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyoto
            </Link>{" "}
            — with whether each sells tickets on the day.
          </p>
        </section>

        {/* Accommodation — the breakdown, then the 6.5% Klook hotel route. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Accommodation</span>
          <h2 className={styles.sectionTitle}>Accommodation: budget by tax band, not by guesswork</h2>
          <p className={styles.bodyText}>
            The room is the largest line in a Japan budget and the one every other guide invents a figure for. This
            one does not: a Tokyo room price is a live search result, and it moves with the date, the district and the
            week. What does not move is where the three local governments draw their own brackets — and because
            those brackets are set at the rates travellers actually pay, they are a better planning tool than an
            invented average.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["City", "Untaxed", "The bands above it", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Tokyo</td>
                    <td className={styles.tdPrice}>Under ¥10,000</td>
                    <td style={{ fontSize: "0.86rem" }}>
                      ¥100 from ¥10,000 to under ¥15,000; ¥200 at ¥15,000 and over. From 1 April 2027 a flat 3% of
                      the room rate, with stays under ¥13,000 untaxed and minpaku brought into scope.
                    </td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>tax.metro.tokyo.lg.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Kyoto City</td>
                    <td className={styles.tdPrice}>Nothing — every stay is taxed</td>
                    <td style={{ fontSize: "0.86rem" }}>
                      ¥200 under ¥6,000; ¥400 to under ¥20,000; ¥1,000 to under ¥50,000; ¥4,000 to under ¥100,000;
                      ¥10,000 above. Effective 1 March 2026, on the room-only charge before meals and consumption tax.
                    </td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>city.kyoto.lg.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Osaka Prefecture</td>
                    <td className={styles.tdPrice}>Under ¥5,000</td>
                    <td style={{ fontSize: "0.86rem" }}>
                      ¥200 to under ¥15,000; ¥400 to under ¥20,000; ¥500 at ¥20,000 and over. In force since
                      1 September 2026 — the previous exemption line was ¥7,000.
                    </td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>pref.osaka.lg.jp, {OWN}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Read that table as a planning instruction. In Tokyo, holding the room under ¥10,000 a night removes the
            tax entirely and keeps seven nights under ¥70,000. In Kyoto there is no untaxed option, so the decision
            is only which band — and the jump from ¥400 to ¥1,000 happens at ¥20,000. In Osaka the exemption line
            sits at ¥5,000, which is low enough that most visitor rooms are taxed at ¥200 or more. For the areas
            worth comparing in each city, see{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              where to stay in Tokyo
            </Link>.
          </p>
        </section>

        {/* Klook, 6.5% band — the room line, immediately after the room breakdown. */}
        <KlookStayAreas
          heading="Where to Put the Room So the Rest of the Budget Gets Cheaper"
          intro="A base is a transport decision as much as a room rate: the right station turns a day of fares into a walk, and the wrong one adds two rides to every morning. These are the areas whose position does the most work on a budget trip — the price is whatever Klook's search says on your dates, which is exactly why it is not quoted here."
          areas={budgetStayAreas}
        />

        {/* Transport — the breakdown and the pass arithmetic, then the 5% Klook route. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Transport</span>
          <h2 className={styles.sectionTitle}>Transport: what a pass does to the bill</h2>
          <p className={styles.bodyText}>
            City transport in Japan is cheap and long-distance transport is not, which is why they belong in
            different lines of a budget. A Tokyo subway ride starts at ¥180 on a paper ticket and ¥178 on an IC card
            for 1–6 km; a shinkansen to Kyoto is around {yen(tokyoKyoto.fareYen)}. The question worth answering is
            when a pass beats single fares, and that is arithmetic rather than opinion.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price", "The same journeys without it", "When it pays"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passMath.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.without}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Tokyo Metro and Toei ticket prices read on tokyometro.jp, {OWN}. The Osaka Amazing Pass price is from
            {" "}{PRICES.osakaAmazingPass.source}, {checkedLabel(PRICES.osakaAmazingPass.checked)}. JAPAN RAIL PASS
            prices are from the JR Group&apos;s own price table on japanrailpass.net, read {PASS_CHECKED}; the
            shinkansen fares are rounded reference values from our own data as of {FARE_AS_OF}. Work your own route
            through the{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Pass guide
            </Link>{" "}
            and its calculator, or read the city pass in detail in the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Subway Ticket guide
            </Link>.
          </p>
        </section>

        {/* Klook, 5% band — passes, immediately after the transport breakdown. */}
        <KlookTripPrep
          label="Prepay the transport"
          heading="The Transport You Can Settle Before You Fly"
          intro="Three passes, in the order this page argues about them rather than the order anyone wants to sell them. Price each against the fares in the table above: a pass is a saving only when your own route says so."
          items={budgetTransportPrep}
        />

        {/* Food — the breakdown. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Food</span>
          <h2 className={styles.sectionTitle}>Food: the line Japan is cheapest on</h2>
          <p className={styles.bodyText}>
            Japanese chains publish their national prices, which makes food the one part of a Japan budget that can
            be built out of real numbers instead of estimates. Three meals a day at the prices below is{" "}
            {yen(round10(FOOD_SAVE_LOW))}–{yen(round10(FOOD_SAVE_HIGH))} at the bottom and{" "}
            {yen(round10(FOOD_MID_LOW))}–{yen(round10(FOOD_MID_HIGH))} one step up. The ceiling is set by one
            meal, not by all three.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "What", "Published price", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>7-Eleven</td>
                    <td style={{ fontSize: "0.86rem" }}>Onigiri and omusubi, by filling</td>
                    <td className={styles.tdPrice}>¥145.80–¥378 incl. tax</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>sej.co.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Hidakaya</td>
                    <td style={{ fontSize: "0.86rem" }}>Chuka soba — the plain bowl of ramen</td>
                    <td className={styles.tdPrice}>{yen(HIDAKAYA_RAMEN)} incl. tax</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>hidakaya.hiday.co.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Kourakuen</td>
                    <td style={{ fontSize: "0.86rem" }}>Chuka soba</td>
                    <td className={styles.tdPrice}>{yen(KOURAKUEN_RAMEN)} incl. tax</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>stores.kourakuen.co.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Yoshinoya</td>
                    <td style={{ fontSize: "0.86rem" }}>Beef bowl, regular size</td>
                    <td className={styles.tdPrice}>{yen(GYUDON_IN)} eat-in / {yen(GYUDON_OUT)} takeaway</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>yoshinoya.com, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Kura Sushi</td>
                    <td style={{ fontSize: "0.86rem" }}>Conveyor-belt sushi, per plate</td>
                    <td className={styles.tdPrice}>From ¥110 / ¥115 / ¥125 / ¥145 by store tier</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>kurasushi.co.jp, {OWN}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Imperial Hotel Tokyo — Nadaman</td>
                    <td style={{ fontSize: "0.86rem" }}>Japanese courses, service and tax included</td>
                    <td className={styles.tdPrice}>
                      Lunch {yen(NADAMAN_LUNCH_LOW)}–{yen(NADAMAN_LUNCH_HIGH)}; dinner from {yen(NADAMAN_DINNER)}
                    </td>
                    <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>imperialhotel.co.jp, {OWN}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The shape of that table is the real answer to &ldquo;is food expensive in Japan&rdquo;. The gap between
            the cheapest bowl of ramen and the most expensive one is about ¥70. The gap between a chain dinner and
            one hotel course is nearly ¥28,000. Japan does not charge you much for eating well; it charges you for
            eating formally — so budget one or two formal meals for the trip and eat the rest at published prices.
          </p>
        </section>

        {/* Sightseeing — the breakdown, then the 6.5% Klook tour route. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Sightseeing</span>
          <h2 className={styles.sectionTitle}>Sightseeing: what the door costs that the website does not</h2>
          <p className={styles.bodyText}>
            Paid attractions are a smaller line than most people expect — Tokyo&apos;s best-value observation deck is
            free, and the paid ones sit between ¥1,500 and ¥3,800. What does cost you is turning up without a
            ticket: three of the five venues below are cheaper, or only available, booked in advance.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Venue", "Adult", "At the door", "Booking", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookAhead.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>
                        {row.name}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.ticket}</span>
                      </td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.atDoor ?? "Same price"}</td>
                      <td style={{ fontSize: "0.84rem" }}>
                        <strong>{row.booking}.</strong> {row.bookingNote}
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {row.source}, {checkedLabel(row.checked)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The free option is worth saying twice: the Tokyo Metropolitan Government Building&apos;s 45th-floor decks
            are {PRICES.tochoDeck.adult.toLowerCase()} and need no ticket of any kind, 202 m up in Shinjuku. If one
            paid deck is enough for your trip, that is up to {yen(SIGHT_MID_HIGH)} back in the budget. More on the choice in our{" "}
            <Link href="/guides/attractions/tokyo-observation-decks" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo observation decks guide
            </Link>.
          </p>
        </section>

        {/* Klook, 6.5% band — day trips, immediately after the sightseeing breakdown. */}
        <KlookTripPrep
          label="Prepay the day trips"
          heading="The Days a Budget Cannot Rebuild From Admission Prices"
          intro="A guided day out is the one sightseeing cost you cannot work out from a ticket price, because the coach, the guide and the entries are a single figure with no walk-up equivalent. These three are the days this site's own itineraries lean on."
          items={budgetSightseeingPrep}
        />

        {/* Connectivity — the smallest line, and the one with the 20% Klook route. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Data</span>
          <h2 className={styles.sectionTitle}>Connectivity: the cheapest line, if you buy it first</h2>
          <p className={styles.bodyText}>
            A week of data on 5 GB is {ESIM_WEEK} on the prices re-read every day — about {ESIM_DAY} a day, which
            makes it the smallest line in this whole budget. It is also the easiest one to overpay for, because the
            alternative is an arrivals-hall counter pricing the same thing in yen after a long flight. Compare the
            plans in our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              best Japan eSIM guide
            </Link>{" "}
            or the{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              cheapest Japan eSIM
            </Link>{" "}
            round-up. Prices last checked {pricesCheckedLabel()}.
          </p>
        </section>

        <BookingEsimCard lead="Budget set? Get mobile data before you land." />

        <KlookTripPrep
          label="Prepay the data"
          heading="Buy the Data Before You Land"
          intro="One line, highest commission band on this page, and the only product here with no verified price — Klook prices change by date, so open the listing for the current options."
          items={budgetDataPrep}
        />

        {/* Q4 — "how much does a week in Japan cost". */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>A week</span>
          <h2 className={styles.sectionTitle}>How much does a week in Japan cost?</h2>
          <p className={styles.bodyText}>
            Seven nights in Tokyo is roughly <strong>{yen(WEEK_MID_LOW)}–{yen(WEEK_MID_HIGH)}</strong> all in at a
            standard level, and under about <strong>{yen(WEEK_SAVE_CEILING)}</strong> if you stay inside Tokyo&apos;s
            untaxed room band and eat at the chains. Both figures exclude international flights and long-distance
            rail.
          </p>
          <p className={styles.bodyText}>
            Add rail only for the legs you will actually ride. A Tokyo–Kyoto–Osaka week means one{" "}
            {yen(tokyoKyoto.fareYen)} shinkansen leg and one more to get home or to the airport, which is well under
            the {yen(JR_PASS_7_ONLINE)} a 7-day JR Pass costs — the pass is for a busier week than that. If you are
            planning one of those weeks, our{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              5-day Tokyo itinerary
            </Link>{" "}
            and{" "}
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              7-day Tokyo–Kyoto–Osaka itinerary
            </Link>{" "}
            list the bookings each day needs, which is the other half of this arithmetic.
          </p>
        </section>

        {/* Q5 — "is japan expensive for tourists". */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Reputation vs prices</span>
          <h2 className={styles.sectionTitle}>Is Japan expensive for tourists in 2026?</h2>
          <p className={styles.bodyText}>
            No, on everything except rooms and long-distance rail — and the published prices on this page are the
            argument. A subway ride is ¥178. A bowl of ramen at a chain is ¥420. A beef bowl is ¥498. One of
            Tokyo&apos;s highest observation decks costs nothing and does not even issue a ticket. Nothing is
            expected as a tip, anywhere.
          </p>
          <p className={styles.bodyText}>
            Where Japan does get expensive, it gets expensive quickly: a formal hotel dinner course is ¥28,000, a
            7-day rail pass is {yen(JR_PASS_7_ONLINE)}, and a central Tokyo room in the top lodging-tax band starts
            at ¥15,000 a night before the ¥200 tax. That is why the budget tiers on this page diverge so sharply at
            the top — the gap between tiers is almost entirely the room and one meal.
          </p>
          <p className={styles.bodyText}>
            For a figure that is nobody&apos;s estimate: the Japan Tourism Agency&apos;s inbound consumption survey
            put travel expenditure at ¥234,000 per visitor for July–September 2026, up 6.1% on the same quarter a
            year earlier, out of ¥2,207.6 billion in total. That is a whole trip of any length, flights excluded —
            and it sits between the standard and comfort columns of the 10-day row above. Read on
            mlit.go.jp, {OWN}.
          </p>
        </section>

        {/* Q6 — "how much yen to bring to japan". */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Cash</span>
          <h2 className={styles.sectionTitle}>How much yen should I bring to Japan?</h2>
          <p className={styles.bodyText}>
            Less than you think, and in fewer withdrawals than you think. The costs on this page split cleanly:
            transport passes, admissions, data and hotels can all be bought online in your own currency before you
            fly, which leaves cash for the chains, the smaller restaurants, the temples and the vending machines —
            the {yen(round10(FOOD_SAVE_LOW))}–{yen(round10(FOOD_MID_HIGH))} food line, in other words, plus a
            margin. The cash per day by travel style, with 3, 7 and 14-day totals, is in{" "}
            <Link href="/guides/money/how-much-yen-to-bring-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              how much yen to bring to Japan
            </Link>
            .
          </p>
          <p className={styles.bodyText}>
            The reason to take cash out rarely and in large amounts is that the Japanese machine&apos;s fee is per
            transaction: Japan Post Bank publishes ¥220 including tax per use, and Seven Bank publishes no figure at
            all. Our{" "}
            <Link href="/guides/money/currency-exchange-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              currency exchange in Japan
            </Link>{" "}
            guide
            covers where to change money and at what rate,{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              ATMs in Japan
            </Link>{" "}
            covers which machines take a foreign card and what they charge, and{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              cash vs card
            </Link>{" "}
            covers where a card still will not work.
          </p>
        </section>

        {/* How to Save — requirement (6), the prepay list. */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Budget tips</span>
          <h2 className={styles.sectionTitle}>How can I save money in Japan?</h2>
          <p className={styles.bodyText}>
            Six savings, each with a published number behind it: buy timed tickets online, price the JR Pass against
            your own legs, put city days on a pass, pick the room&apos;s tax band, eat at chains and buy data before
            you fly.
          </p>
          <div className={styles.stepsList}>
            {savingTips.map((tip, i) => (
              <div key={tip.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hidden Costs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Watch out</span>
          <h2 className={styles.sectionTitle}>Costs Most Japan Budgets Leave Out</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Cost", "What it actually is", "Read off"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hiddenCosts.map((row) => (
                    <tr key={row.cost}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Tipping is the one line to leave at zero. Our guide to{" "}
            <Link href="/guides/money/tipping-in-japan" style={{ color: "var(--red)", fontWeight: 600 }}>tipping in Japan</Link>{" "}
            goes situation by situation, from restaurant service charges and the izakaya otoshi to the ryokan
            kokorozuke, on JNTO&apos;s own pages.
          </p>
          <p className={styles.bodyText}>
            The cost no budget can absorb is a hospital bill without cover: JNTO says a visitor without travel
            insurance may be charged the full amount, and its two published cases came to ¥7.5 million and ¥10
            million. Whether Japan requires a policy, and what one costs, is in our{" "}
            <Link href="/guides/money/japan-travel-insurance" style={{ color: "var(--red)", fontWeight: 600 }}>Japan travel insurance</Link>{" "}
            guide.
          </p>
        </section>

        <EsimCtaBottom />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Taking cash out on a Wise card? The <Link href="/guides/money/wise-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>Wise card at 7-Eleven ATMs</Link> guide covers the free monthly limit (250 GBP, EUR or USD) and Seven Bank&apos;s ¥100,000 per-withdrawal cap.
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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 5 Nov 2026: a five-day route with its tickets and transport totalled. */}
            <Link href="/guides/attractions/japan-5-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 5 Day Itinerary: Tokyo and Kyoto, Day by Day (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-first-time-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>First Time Japan Itinerary (2026): 9 Days, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/how-much-yen-to-bring-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <circle cx="12" cy="12" r="2.5" />
                  <path d="M6 12h.01M18 12h.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How Much Yen to Bring to Japan: ¥3,000–¥5,000 per Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/best-travel-insurance-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 0 1 8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6a10 10 0 0 1 8-4z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Travel Insurance for Japan 2026: Cover and Cost</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/currency-exchange-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h13l-3-3M20 17H7l3 3" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Currency Exchange in Japan 2026: Best Way</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="3" width="14" height="13" rx="3" />
                  <line x1="5" y1="10" x2="19" y2="10" />
                  <path d="M8 21l2-4M16 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide (2026): Prices, Coverage and Whether It Pays Off</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V9l9-6 9 6v12" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Tokyo (2026): The Areas Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-5-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 5-Day Itinerary (2026): Day by Day, With the Bookings</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-10-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Itinerary 10 Days 2026: Tokyo, Kyoto, Osaka Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-14-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/cash-vs-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="7" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cash vs Card in Japan (2026): Where Cards Work and Where You Need Yen</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/best-travel-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="7" y1="15" x2="12" y2="15" />
                  <line x1="14" y1="15" x2="17" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>What Is the Best Travel Card for Japan in 2026? AU, UK, US</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/atms-in-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="8" y1="7" x2="16" y2="7" />
                  <line x1="8" y1="11" x2="16" y2="11" />
                  <line x1="8" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>ATMs in Japan: Foreign Cards &amp; Fees 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/japan-ski-travel-insurance" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Travel Insurance for Skiing in Japan (2026): Off-Piste, Rescue Costs and What Is Covered</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>All Japan Money &amp; Payment Guides →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
