import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import NextBookingBlock from "../../../components/NextBookingBlock";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { fujiDayTour, tokyoDisneySameDayCards, tokyoDisneyTripPrep, tokyoSightseeingBusTour } from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygTokyoDisneyResort, gygTokyoDisneySea } from "../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { checkedLabel } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";

const DISNEY_TICKET_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304885&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F695-tokyo-disney-resort-1-day-pass-tokyo%2F";

/**
 * Rewritten 28 Oct 2026 for the exact phrase "tokyo disneyland tickets 2026", which was
 * the second-biggest search term bringing this page impressions on Bing (6.2nd there,
 * 9.8th on Google off 129 impressions) without earning the clicks.
 *
 * Every rule and figure below is Tokyo Disney Resort's own, read on 28 Oct 2026 and
 * sourced per row. The resort's main ticket pages are not machine-readable — an
 * automated read of www.tokyodisneyresort.jp and plan.tokyodisneyresort.jp times out —
 * but faq.tokyodisneyresort.jp answers directly, so most of what is printed here is
 * quoted from the official FAQ and attributed to the answer it comes from:
 *
 *   www.tokyodisneyresort.jp/ticket/   the 1-Day Passport's published minimums —        28 Oct 2026
 *                                      大人 ¥8,900–, 中人 ¥7,400–, 小人 ¥5,300– — the age
 *                                      bands, and the sales rule "2カ月先の同日分のチケット
 *                                      を14:00より販売しています".
 *   faq.tokyodisneyresort.jp           「パークチケットは、変動価格制のため、来園日によって   28 Oct 2026
 *     (料金/種類/当日購入/購入場所/        料金が異なります。」·「東京ディズニーランド、東京
 *      払い戻し/再販売/運営時間/            ディズニーシー現地では、パークチケットを販売して
 *      パークホッパー)                     おりません。」·「パークチケットが売り切れで購入でき
 *                                      ない場合は、ご入園いただけません」·「お客様のご都合に
 *                                      よるパークチケットのキャンセルや払い戻しはできません。」
 *                                      ·「売り切れとなったパークチケットの券種が予告なく再販売
 *                                      となる可能性があります。」·「パークの運営時間は、約5カ月
 *                                      前より……告知をしています。」·「1日に2つのパークに入園
 *                                      できる『1デーパークホッパーパスポート（期間限定）』は
 *                                      現在販売していません。」
 *
 * No yen figure is presented as a fixed price: the resort's own position is that the
 * price moves with the visit date, so the figures below are the published minimums and
 * are labelled as such. No Klook price appears anywhere — Klook answers automated reads
 * of its product pages with HTTP 403.
 */
const CHECKED = checkedLabel("2026-10-28");

/*
 * 11 Nov 2026 (R08): rank work for "tokyo disneyland tickets" (19.9th, 653 impressions / 28 days).
 * Added a where-to-buy table, ticket validity, Disney Premier Access and Happy Entry. All read on
 * 11 Nov 2026 from the resort's English FAQ (faq-en.tokyodisneyresort.jp) and its Disney Hotels page:
 *   - validity: official online purchase = same date one year after purchase; travel agencies,
 *     convenience stores and overseas online travel agencies = same date one month after admission
 *     (answer/680ba03d01fdf7431bafb1d5)
 *   - sold-out tickets may go back on sale; a changed slot is resold online (answer/680ba04d01fdf7431bafb5d8)
 *   - app services: Premier Access is paid, bought after entering; Standby Pass and Entry Request are
 *     free; the 40th Anniversary Priority Pass ended on 31 Aug 2026 (answer/680ba05101fdf7431bafb6b0)
 *   - Premier Access is bought in the app after entering, limited in number, may sell out
 *     (answer/680ba05101fdf7431bafb6b8)
 *   - Happy Entry: Disney Hotel guests, Tokyo Disneyland 15 min early, DisneySea (Fantasy Springs
 *     Hotel, MiraCosta) 5–15 min early, not on check-in day (/en/hotel/topics/info/happy_entry.html)
 * No Premier Access yen figure is printed: the resort's own page could not be read on 11 Nov 2026.
 */
const LAST_CHECKED_RULES = "2026-11-11";

/*
 * 18 Nov 2026 (R04): prices re-read on the resort's own ticket page and its price calendar
 * (www.tokyodisneyresort.jp/en/ticket/index.html and /en/ticket/index/202612/, /202701/, both
 * parks), status "As of 3:35 p.m., November 18, 2026":
 *   - published minimums unchanged: 1-Day Passport 8,900 / 7,400 / 5,300; After 3 7,900 / 6,600 /
 *     4,400; After 5 5,400 / 4,600 / 3,600; 1-Day Passport for Guests with Disabilities 7,100 /
 *     5,900 / 4,200; Campus Day Passport 7,900 / 6,600
 *   - adult 1-Day Passport on the calendar for 18 Nov 2026 – 6 Feb 2027: lowest 8,900 (6–8 Jan
 *     2027), highest 12,400 (several Nov/Dec weekend dates and 25–26 Dec); Disneyland and DisneySea
 *     identical. Press reports of an October 2026 revision adding a 12,400 level match the calendar,
 *     but only the calendar values are printed.
 *   - change rules (/en/ticket/change/howto.html): online changes only for tickets bought on the
 *     official website; date and age category can change, no fee, within validity, even after the
 *     original date; park, ticket type and expiry date cannot; not into a sold-out date; the new
 *     ticket is charged in full and the old one refunded in full; no refunds for personal reasons.
 *   - validity (faq-en answer/680ba03d01fdf7431bafb1d5, re-read the same day): unchanged.
 */
/*
 * 27 Nov 2026 (R03): re-read for the head term "tokyo disneyland tickets" / "ticket price"
 * (18.1st, 1,295 impressions / 28 days). Official pages, all read 27 Nov 2026:
 *   - /en/ticket/index/202611/, /202612/, /202701/, /202702/ (both parks identical, "As of
 *     11:20 a.m., November 27, 2026"): December 2026 adult 1-Day Passport 10,900–12,400 (12,400
 *     on 5, 12, 19, 25, 26 Dec; 11,900 on 24 Dec); January 2027 8,900–11,900 (11,900 on 1–3 Jan,
 *     8,900 on 6–8 Jan); calendar shows prices up to 6 Mar 2027; overall 8,900–12,400.
 *   - /en/ticket/index.html: published minimums unchanged; sales daily from 14:00 for the same
 *     date two months later; per-type daily limit, sales may stop without notice; sold-out
 *     tickets may come back without notice; calendar legend "X: Tickets unavailable".
 *   - /en/ticket/change/admission.html: open tickets (no date or park, e.g. Sponsor Passport,
 *     Shareholders' Passport) must reserve date and park in advance, up to two months ahead
 *     (Sponsor: three), daily from 14:00; reservations can hit a daily limit.
 *   - faq-en answer/680ba03d01fdf7431bafb1d5 (validity) and /en/ticket/change/howto.html: unchanged.
 *   - /ticket_info/ticket_resale.html: tickets from unofficial vendors, resale sites, auctions
 *     or ticket brokers may be invalid, with no refund.
 * No standalone official sold-out page exists (sales_status redirects to the ticket calendar).
 */
/*
 * 4 Dec 2026 (R03): Google 16.1st, 1,684 impressions / 28 days; question-shaped queries (flexible
 * dates, authorised reseller, validity, dated vs open-dated) at 4–11th. Re-read the same day:
 *   - /en/ticket/index/202612/, /202701/, /202702/ ("As of 10:35 a.m., December 4, 2026"): the
 *     ticketPopup JSON on each calendar page gives adult/junior/child per date and ticket type,
 *     Disneyland and DisneySea identical. Bands in dateBandRows below. Dates from 4 Feb 2027 are
 *     marked is-notSales (opening day by day at 14:00 JST); the calendar runs to 6 Mar 2027.
 *   - /en/ticket/index.html (minimums unchanged), /en/ticket/change/howto.html, faq-en answer
 *     680ba03d01fdf7431bafb1d5 and /en/ticket/change/admission.html: rules unchanged.
 */
const LAST_CHECKED_PRICES = "2026-12-04";
const LAST_CHECKED_CHANGES = "2026-12-04";
const PRICE_CHECKED = checkedLabel(LAST_CHECKED_PRICES);
const PRICE_MIN = "¥8,900";
const PRICE_MAX = "¥12,400";
const CALENDAR_SPAN = "4 December 2026 to 6 March 2027";

/**
 * Date band × ticket, adult / junior (12–17) / child (4–11), both parks the same. First row is
 * the answer. From the official calendar popups for 202612 and 202701, read 4 Dec 2026.
 */
const dateBandRows = [
  { dates: "Answer: any date, 4 Dec 2026 – 31 Jan 2027", oneDay: "¥8,900–¥12,400 / ¥7,400–¥10,200 / ¥5,300–¥5,900", after3: "¥7,900–¥9,900 / ¥6,600–¥8,200 / ¥4,400–¥4,700", after5: "¥5,400–¥7,600 / ¥4,600–¥6,600 / ¥3,600–¥4,100" },
  { dates: "December weekdays (4–23 Dec)", oneDay: "¥10,900 / ¥9,000 / ¥5,600", after3: "—", after5: "¥6,600 / ¥5,700 / ¥3,800" },
  { dates: "December Saturdays (5, 12, 19 Dec)", oneDay: "¥12,400 / ¥10,200 / ¥5,900", after3: "¥9,900 / ¥8,200 / ¥4,700", after5: "—" },
  { dates: "December Sundays (6, 13, 20 Dec)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "¥9,500 / ¥7,900 / ¥4,700", after5: "—" },
  { dates: "24 Dec (Thu)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "—", after5: "¥7,300 / ¥6,300 / ¥4,100" },
  { dates: "25 Dec (Fri)", oneDay: "¥12,400 / ¥10,200 / ¥5,900", after3: "—", after5: "¥7,600 / ¥6,600 / ¥4,100" },
  { dates: "26 Dec (Sat) / 27 Dec (Sun)", oneDay: "¥12,400 / ¥11,900 adult (junior ¥10,200 / ¥9,800, child ¥5,900)", after3: "¥9,900 / ¥9,500 adult", after5: "—" },
  { dates: "28–31 Dec", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "—", after5: "¥7,300 / ¥6,300 / ¥4,100" },
  { dates: "1–3 Jan 2027 (New Year)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "¥9,500 / ¥7,900 / ¥4,700", after5: "—" },
  { dates: "4–5 Jan", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "—", after5: "¥6,000 / ¥5,200 / ¥3,800" },
  { dates: "6–8 Jan (lowest of the season)", oneDay: "¥8,900 / ¥7,400 / ¥5,300", after3: "—", after5: "¥5,400 / ¥4,600 / ¥3,600" },
  { dates: "January weekends (9–10, 16–17, 23–24, 30–31 Jan)", oneDay: "¥10,900 / ¥9,000 / ¥5,600", after3: "¥8,700 / ¥7,200 / ¥4,400", after5: "—" },
  { dates: "11 Jan (Coming of Age Day holiday)", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "¥7,900 / ¥6,600 / ¥4,400", after5: "—" },
  { dates: "January weekdays (12–29 Jan)", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "—", after5: "¥6,000 / ¥5,200 / ¥3,800" },
  { dates: "1 Feb – 6 Mar 2027 (on sale day by day from 4 Feb)", oneDay: "¥9,900 weekdays, ¥10,900 weekends (adult)", after3: "Shown when the date opens", after5: "Shown when the date opens" },
];

/** Where to buy — first row is the recommendation. Validity and change rules from the resort. */
const sellerRows = [
  {
    where: "Our pick: official website or app (tokyodisneyresort.jp)",
    language: "English website",
    payment: "Card online; some foreign-issued cards are declined",
    change: "Online, no fee, within validity — date and age only, not the park or ticket type",
    cancel: "No refund for personal reasons",
    validity: "Same date one year after purchase",
  },
  {
    where: "Authorized overseas online travel agency (e.g. Klook)",
    language: "English checkout",
    payment: "Foreign cards accepted",
    change: "Not in the resort's online change tool (official-site tickets only) — contact the seller within validity",
    cancel: "Set by the seller — read the product terms before paying",
    validity: "Same date one month after the admission date",
  },
  {
    where: "Travel agencies and convenience stores in Japan",
    language: "Varies by outlet",
    payment: "At the outlet",
    change: "Contact the issuing office within validity",
    cancel: "Set by the issuing office",
    validity: "Same date one month after the admission date",
  },
  {
    where: "At the park gates",
    language: "—",
    payment: "—",
    change: "—",
    cancel: "—",
    validity: "Not sold: park tickets are not sold at Tokyo Disneyland or Tokyo DisneySea",
  },
];

/** Validity and date changes — first row is the answer. Official sources, read 18 Nov 2026. */
const changeRows = [
  {
    q: "Can I change the date?",
    a: "Yes, for a ticket bought on the official website or app: online, no fee, within its validity — even after the original date has passed. The answer is no for a refund.",
  },
  {
    q: "How long is it valid?",
    a: "Official website or app: until the same date one year after the date of purchase (not after the admission date). Travel agency, convenience store or overseas online travel agency: until the same date one month after the admission date.",
  },
  {
    q: "What can be changed",
    a: "The date of admission and the age category (for example Child to Junior), one at a time.",
  },
  {
    q: "What cannot be changed",
    a: "The park (Tokyo Disneyland to Tokyo DisneySea or back), the ticket type, and the expiry date. A date that is sold out cannot be chosen.",
  },
  {
    q: "What happens to the price",
    a: "The ticket you change to is charged in full and the one you change from is refunded in full, so a cheaper or dearer date settles automatically.",
  },
  {
    q: "Cancellation and refund",
    a: "Not available for personal reasons. Tickets bought elsewhere are changed through the issuing seller, not the resort's online tool.",
  },
];

/** In-park app services — first row is the recommendation. */
const accessRows = [
  {
    service: "Our take: Standby Pass and Entry Request (free)",
    cost: "Free",
    what: "Standby Pass gives a return time for venues that require one; Entry Request lets you try once a day per venue for selected parades, shows and character greetings. Use both before paying for anything.",
  },
  {
    service: "Disney Premier Access",
    cost: "Paid, per access, on top of the park ticket",
    what: "Books a time slot for an eligible attraction (shorter wait) or a viewing area for an eligible parade or show. Bought in the official app after you enter the park, limited in number and can sell out.",
  },
  {
    service: "Regular standby line",
    cost: "Included in the ticket",
    what: "Every attraction can still be ridden by queuing.",
  },
  {
    service: "40th Anniversary Priority Pass",
    cost: "—",
    what: "The free pass ended on 31 August 2026.",
  },
];

/**
 * Ticket type × age band. First row is the answer. Adult 1-Day Passport is the range on the
 * official calendar; every other figure is the resort's published minimum ("from").
 */
const SALE_RULE = "2 months ahead, daily 14:00 JST";
const priceRows = [
  { ticket: "1-Day Passport (full day, from opening) — the usual ticket", adult: `${PRICE_MIN}–${PRICE_MAX}`, junior: "From ¥7,400", child: "From ¥5,300", sale: SALE_RULE },
  { ticket: "1-Day Passport, December 2026 dates", adult: "¥10,900–¥12,400", junior: "¥9,000–¥10,200", child: "¥5,600–¥5,900", sale: "On sale now" },
  { ticket: "1-Day Passport, January 2027 dates", adult: "¥8,900–¥11,900", junior: "¥7,400–¥9,800", child: "¥5,300–¥5,900", sale: "On sale now" },
  { ticket: "After 3 Passport (fixed date and time; weekends and holidays, from 15:00)", adult: "From ¥7,900", junior: "From ¥6,600", child: "From ¥4,400", sale: SALE_RULE },
  { ticket: "After 5 Passport (fixed date and time; weekdays, from 17:00)", adult: "From ¥5,400", junior: "From ¥4,600", child: "From ¥3,600", sale: SALE_RULE },
  { ticket: "1-Day Passport for Guests with Disabilities", adult: "From ¥7,100", junior: "From ¥5,900", child: "From ¥4,200", sale: SALE_RULE },
  { ticket: "Campus Day Passport (limited period, students)", adult: "From ¥7,900", junior: "From ¥6,600", child: "—", sale: "Limited period only" },
  { ticket: "2-Day or multi-day passport", adult: "Not sold", junior: "Not sold", child: "Not sold", sale: "—" },
  { ticket: "Ages 3 and under", adult: "—", junior: "—", child: "Free", sale: "No ticket needed" },
];

/** Validity by where you buy — first row is the answer. faq-en answer/680ba03d01fdf7431bafb1d5, read 27 Nov 2026. */
const validityRows = [
  { where: "Official website or app (most tickets)", until: "The same date one year after the date of purchase — not one year after the admission date" },
  { where: "Official website: special value tickets for a limited period", until: "A shorter expiry, set per ticket" },
  { where: "Travel agency or convenience store in Japan, or an online travel agency outside Japan (e.g. Klook)", until: "The same date one month after the date of admission" },
  { where: "Business card-sized tickets (e.g. Sponsor or Shareholders' Passport)", until: "The expiry date printed on the ticket" },
];

/** Dated vs open ticket — first row is the answer. /en/ticket/change/admission.html, read 27 Nov 2026. */
const openRows = [
  {
    q: "Our pick for a visitor: dated ticket",
    dated: "Date and park are fixed when you buy, so entry is secured at checkout. This is what the official site sells (1-Day, After 3, After 5) and what Klook sells as its 1-Day Passport.",
    open: "—",
  },
  {
    q: "What it is",
    dated: "1-Day Passport, After 3 or After 5 Passport for one park on one date",
    open: "A park ticket without a specified date or park, e.g. a Sponsor Passport or Shareholders' Passport",
  },
  {
    q: "Before you go",
    dated: "Nothing more — scan the QR at the gate",
    open: "Reserve a date and park in the app or on the official website before the visit",
  },
  {
    q: "When you can fix the date",
    dated: "At purchase, from 2 months ahead at 14:00 JST",
    open: "Reservations from 2 months ahead at 14:00 JST (Sponsor Passport: 3 months)",
  },
  {
    q: "Risk",
    dated: "The date can sell out before you buy",
    open: "Reservations can hit the daily limit, so the ticket may not get you in on the date you want",
  },
];

/** Which passports exist, and when each one lets you through the gate. */
const ticketRows = [
  {
    ticket: "1-Day Passport",
    entry: "From opening time",
    dates: "All days",
    note: "One park for one day, with the date and the park fixed when you buy. This is the ordinary ticket.",
  },
  {
    ticket: "After 3 Passport (weekends and holidays)",
    entry: "From 15:00",
    dates: "Saturdays, Sundays and holidays",
    note: "A cheaper way into one park for an evening, on the dates it is offered.",
  },
  {
    ticket: "After 5 Passport (weekdays only)",
    entry: "From 17:00",
    dates: "Weekdays",
    note: "The shortest and cheapest entry, for a weeknight visit.",
  },
  {
    ticket: "1-Day Park Hopper (limited period)",
    entry: "—",
    dates: "Not currently on sale",
    note: "The resort's FAQ states it is not being sold at present; to do both parks in one trip, buy a ticket for each park.",
  },
  {
    ticket: "Multi-day passports",
    entry: "—",
    dates: "Not sold",
    note: "The FAQ on ticket types says no passport covering two or more consecutive days is sold.",
  },
];

/** Operating hours — set per date, not a standing figure. */
const hoursRows = [
  {
    what: "Opening and closing time",
    detail:
      "Set per date. The resort publishes them on its own operating calendar rather than as standing hours, and the ticket purchase screen shows the hours for whichever date you select.",
  },
  {
    what: "How far ahead hours are published",
    detail: "About five months. The FAQ states operating hours are announced on the official website roughly five months in advance.",
  },
  {
    what: "What this means for a ticket",
    detail:
      "Your date opens for sale about two months ahead, by which point its hours have been published for months — so check the calendar before you buy, not after. An After 5 Passport on a date that closes at 20:00 is a three-hour visit.",
  },
  {
    what: "Early entry (Happy Entry)",
    detail:
      "Disney Hotel guests only. Tokyo Disneyland entry starts 15 minutes before other guests; at Tokyo DisneySea, for Fantasy Springs Hotel and MiraCosta guests, 5 to 15 minutes before. Usable on every day of the stay including checkout day, not on check-in day, and it needs a park ticket plus a Special Entrance Pass per person.",
  },
];

/** The buying window, the sell-outs and what you can and cannot undo. */
const buyingRows = [
  {
    q: "When does my date go on sale?",
    a: "Tickets for the same date two months ahead go on sale every day from 14:00 Japan time — so a 1 March visit opens at 14:00 on 1 January. Where the month has no matching date, sale starts at 14:00 on the 1st of the following month.",
  },
  {
    q: "How many can I buy at once?",
    a: "Up to ten tickets per order, and sales for a date can be suspended without notice once that day's number has been reached.",
  },
  {
    q: "Are there gate tickets?",
    a: "No. The FAQ is explicit that park tickets are not sold at Tokyo Disneyland or Tokyo DisneySea. Buying on the day is only possible on the official website or app while allocation remains — and if tickets are sold out, you cannot enter.",
  },
  {
    q: "Any exception to that?",
    a: "Disney Hotel guests, who can buy a same-day ticket at their hotel. Otherwise the website and the app are the only same-day route, alongside some travel agents and convenience stores for tickets bought ahead.",
  },
  {
    q: "My date is sold out — is that final?",
    a: "Not necessarily. The FAQ says a sold-out ticket type can go back on sale without notice, and when another guest moves their ticket to a different date, the slot they vacate returns to the sales pool and is sold online again. Checking back is worth more than it sounds.",
  },
];

const parkRows = [
  {
    park: "Tokyo Disneyland",
    style: "Classic Disney castle park: parades, fireworks, family rides",
    suits: "First-timers, families with younger kids, classic-Disney fans",
    note: "Familiar layout if you've visited other Disney parks",
  },
  {
    park: "Tokyo DisneySea",
    style: "Nautical, water-themed park; more unique to Tokyo, more adult-leaning; alcohol served",
    suits: "Adults, couples, repeat visitors wanting something different",
    note: "Marking its 25th anniversary (April 2026 – March 2027)",
  },
];

const whoFor = [
  {
    title: "Choose Tokyo Disneyland if…",
    desc: "You're visiting with younger children or it's your first Disney park anywhere. The layout follows the classic castle-park formula, with daytime parades and an emphasis on family-friendly attractions — an easy, familiar day out.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V11l4-3 5 4 5-4 4 3v10z" />
        <path d="M12 21v-5" />
        <path d="M7 11V6l2-2 2 2v2" />
      </svg>
    ),
  },
  {
    title: "Choose Tokyo DisneySea if…",
    desc: "You want something you can't get at any other Disney resort, and you're an adult or travelling without small children. DisneySea leans more grown-up, its themed harbours are unique to Tokyo, and — unlike Disneyland — it serves alcohol.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20" />
        <path d="M5 12V7a7 7 0 0 1 14 0v5" />
        <path d="M4 16c2 1.5 4-1.5 8 0s6-1.5 8 0" />
      </svg>
    ),
  },
  {
    title: "Going in 2026? Note the anniversary",
    desc: "Tokyo DisneySea is celebrating its 25th anniversary from April 2026 to March 2027. Anniversary seasons draw bigger crowds on popular dates, and with variable pricing those dates are also the expensive ones — so book the moment your date opens, two months ahead.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 5.4 5.6.5-4.2 3.8 1.3 5.7L12 14.8 6.9 17.4l1.3-5.7L4 7.9l5.6-.5z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Fix the date and the park before anything else",
    desc: "Every Tokyo Disney ticket is date- and park-specified, and the 1-Day Park Hopper that let you do both in a day is not currently sold. Two parks means two tickets on two days.",
  },
  {
    title: "Check that date's hours on the operating calendar",
    desc: "Hours are set per date and published about five months ahead. They decide whether an After 5 Passport is an evening or a sliver of one, and whether the fireworks fall inside your visit.",
  },
  {
    title: "Be at the checkout at 14:00 JST, two months out",
    desc: "That is when your date goes on sale. Put it in your calendar in your own time zone — 14:00 in Tokyo is 05:00 in London and midnight in New York — because the day's allocation is capped and sales can stop without notice.",
  },
  {
    title: "Use Klook if a foreign card is the problem",
    desc: "The official Tokyo Disney Resort site frequently rejects or blocks foreign-issued credit cards. Klook is an officially authorized seller that accepts foreign cards and checks out in English, which is why many overseas visitors use it.",
  },
  {
    title: "Link your e-ticket QR into the official app",
    desc: "After buying you receive an e-ticket QR code, which you can register in the official Tokyo Disney Resort app — also where you manage in-park features on the day. Set it up before you arrive.",
  },
];

/* R03 (27 Nov, 4 Dec 2026): the questions people land on, worded as they search them. */
const faqItems = [
  {
    q: "How much is a Tokyo Disneyland ticket in December 2026 and January 2027?",
    a: `An adult 1-Day Passport costs ¥10,900 to ¥12,400 in December 2026 and ¥8,900 to ¥11,900 in January 2027 on Tokyo Disney Resort's official calendar, with Tokyo DisneySea priced the same. ¥12,400 falls on December Saturdays and 25–26 December; ¥8,900 on 6–8 January. Juniors (12–17) pay ¥7,400 to ¥10,200 and children (4–11) ¥5,300 to ¥5,900 across the two months; ages 3 and under are free. Last checked: ${LAST_CHECKED_PRICES}.`,
  },
  {
    q: "Are the dates on Tokyo Disneyland tickets flexible?",
    a: `Only partly. Every Tokyo Disneyland or Tokyo DisneySea ticket names one park and one date, and its price is that date's price. A ticket bought on the official website or app can be moved to another date online with no fee within its validity, but the park and ticket type cannot be changed, a sold-out date cannot be chosen, and there is no refund for personal reasons. A ticket bought from Klook or another seller is changed through that seller. Last checked: ${LAST_CHECKED_CHANGES}.`,
  },
  {
    q: "How long are Tokyo Disneyland tickets valid?",
    a: `A ticket bought on the official website or app is valid until the same date one year after the date of purchase — not one year after the admission date. A ticket bought from a travel agency or convenience store in Japan, or from an online travel agency outside Japan such as Klook, is valid until the same date one month after the admission date. Expired tickets are invalid. Last checked: ${LAST_CHECKED_CHANGES}.`,
  },
  {
    q: "Dated Passport or open-dated ticket – which should I choose?",
    a: `Choose the dated ticket. A dated 1-Day, After 3 or After 5 Passport fixes your park and date at checkout, which is what secures entry. An open ticket (a park ticket without a date or park, such as a Sponsor Passport or Shareholders' Passport) still has to be reserved for a date and park in the app or on the official website before the visit, from two months ahead at 14:00 Japan time, and reservations can hit the daily limit. Last checked: ${LAST_CHECKED_CHANGES}.`,
  },
  {
    q: "Where can I buy official Tokyo Disneyland tickets outside Japan?",
    a: `On the official website or app, or from an authorised online travel agency such as Klook. Tokyo Disney Resort's FAQ lists online travel agencies outside Japan as a place to buy park tickets, and its warning is about tickets from unofficial vendors, online resale shops, auctions and ticket brokers, which may be invalidated with no refund. Klook sells the dated 1-Day Passports with an English checkout and foreign cards; the trade-off is a validity of one month after the admission date and date changes through Klook, not the resort's online tool. Last checked: ${LAST_CHECKED_CHANGES}.`,
  },
];

const TITLE = "Tokyo Disneyland Tickets 2026-27: Price by Date & How to Buy";
const DESCRIPTION =
  "Tokyo Disneyland ticket price: adult ¥10,900–¥12,400 in Dec 2026, ¥8,900–¥11,900 in Jan 2027. Tokyo Disneyland tickets: date rules, validity, where to buy.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tokyo-disney-tickets") } });

export default function TokyoDisneyTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tokyo-disney-tickets" />
        {hreflangLinks("/guides/attractions/tokyo-disney-tickets")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tokyo-disney-tickets" />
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
              route: "/guides/attractions/tokyo-disney-tickets",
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Tokyo Disney Tickets", item: "https://www.japan-travel-kit.com/guides/attractions/tokyo-disney-tickets" },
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
          <span className={styles.breadCurrent}>Tokyo Disney Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Tokyo Disneyland Tickets 2026-27: <br />Price by Date &amp; How to Buy
          </h1>
          <p className={styles.heroSubtitle}>
            The Tokyo Disneyland ticket price for each December and January date, how flexible the date is,
            how long a ticket stays valid, and where to buy an official one from outside Japan.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices and rules", "Sale opens 2 months ahead", "Foreign cards via Klook"].map((t) => (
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

        {/* Lead paragraph — the whole answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The <strong>Tokyo Disneyland ticket price</strong> for an adult 1-Day Passport is{" "}
            <strong>¥10,900 to ¥12,400 in December 2026</strong> and{" "}
            <strong>¥8,900 to ¥11,900 in January 2027</strong> on Tokyo Disney Resort&apos;s official calendar
            (checked {PRICE_CHECKED}), with Tokyo DisneySea priced the same, ages 12–17 paying ¥7,400 to
            ¥10,200, ages 4–11 ¥5,300 to ¥5,900 and ages 3 and under free.
            The date is <strong>not open</strong>: every ticket is fixed to one park and one date, and only a
            ticket bought on the official website or app can be moved to another date — online, free, within
            its one-year validity — while the park and ticket type never change and nothing is refunded for a
            change of plans.
            Each date goes on sale <strong>two months ahead, daily at 14:00 Japan time</strong>, on the official
            website or app or through an authorised seller such as Klook, and neither park sells tickets at
            the gate.
          </p>
          <p className={styles.bodyText}>
            One ticket covers one park on one date: Tokyo Disneyland suits a first visit and younger
            children, Tokyo DisneySea suits adults and its 25th anniversary year (April 2026 – March 2027).
            A sold-out date cannot be entered. Validity and date-change rules re-checked on the
            resort&apos;s own pages on {PRICE_CHECKED}; in-park rules read on its FAQ on 11 November 2026.
            Planning more of
            Tokyo? Compare the city&apos;s other dated tickets in our{" "}
            <Link href="/guides/attractions/teamlab-tokyo-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Tokyo tickets comparison
            </Link>{" "}
            and the{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={{ color: "var(--text)", fontWeight: 600 }}>
              things to do in Tokyo
            </Link>{" "}
            guide.
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards as="h3" />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1-Day Passport, Dec 2026 / Jan 2027</p>
                <p className={styles.verdictStatValue}>¥10,900–¥12,400 / ¥8,900–¥11,900 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Date changes</p>
                <p className={styles.verdictStatValue}>Official-site tickets: free, online</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On sale</p>
                <p className={styles.verdictStatValue}>14:00 JST, 2 months ahead</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Gate / door tickets</p>
                <p className={styles.verdictStatValue}>None at either park</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> pick the park and the date, check that date&apos;s hours on the
              operating calendar, and buy when it opens two months out. Refunds do not exist, but an online
              ticket&apos;s date can be changed as often as you like. If the official site rejects your foreign
              card, Klook is an authorized seller that accepts it and issues a QR for the official app.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.verdictBtn}>
                Check Tokyo Disney Tickets →
              </KlookLink>
              <GygCompareButton slug="tokyo-disney-tickets" listing={gygTokyoDisneyResort} />
            </div>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            {/* jtk-20261203-04: same-day cards under the Klook Disney button — Maihama hotels 6.5%,
                Haneda limousine bus 5%, Klook eSIM 20%. The list below drops those three. */}
            <KlookSameDayCards
              heading="Book the Park Day Around the Ticket: Hotel, Airport Bus, eSIM"
              cards={tokyoDisneySameDayCards}
              footnote={
                <>
                  Disney Hotels, Official Hotels and when each opens for booking are compared in{" "}
                  <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link>.
                </>
              }
            />
            <NextBookingBlock region="tokyo" />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Tokyo Disneyland Ticket in December 2026 and January 2027?</h2>
          <p className={styles.bodyText}>
            ¥10,900 to ¥12,400 for an adult 1-Day Passport in December 2026 and ¥8,900 to ¥11,900 in January
            2027, depending on the date; Tokyo DisneySea is priced the same. The evening tickets cost less: the
            After 3 Passport (weekends and holidays, from 15:00) is ¥7,900 to ¥9,900 and the After 5 Passport
            (weekdays, from 17:00) ¥5,400 to ¥7,600 for an adult over the same two months.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Dates (both parks)", "1-Day Passport (adult / junior / child)", "After 3 Passport, from 15:00", "After 5 Passport, from 17:00"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateBandRows.map((row) => (
                    <tr key={row.dates}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.oneDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.after3}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.after5}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_PRICES}</strong> · Source:
            https://www.tokyodisneyresort.jp/en/ticket/index/202612/ and
            https://www.tokyodisneyresort.jp/en/ticket/index/202701/ (price per date and ticket type, as of 10:35
            a.m. on 4 December 2026). Junior is ages 12–17, child ages 4–11; &ldquo;—&rdquo; means that pass is
            not sold on those dates (After 3 on weekends and holidays only, After 5 on weekdays only). Prices
            are set by the resort and can change; check your own date before you buy.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Buy from an authorised seller: Tokyo Disney tickets on Klook →
            </KlookLink>
          </div>
          <h3 className={styles.bodyText} style={{ fontWeight: 700, marginTop: "1.5rem" }}>
            What do the other tickets cost from?
          </h3>
          <p className={styles.bodyText}>
            For every ticket and age band the resort also publishes the lowest price of the year, so the rows
            below are &ldquo;from&rdquo; figures except the 1-Day Passport ranges.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket (one park)", "Adult (18+)", "Junior (12–17)", "Child (4–11)", "On sale"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_PRICES}</strong> · Source: https://www.tokyodisneyresort.jp/en/ticket/index.html
            (published minimums and sales schedule), https://www.tokyodisneyresort.jp/en/ticket/index/202612/ and
            https://www.tokyodisneyresort.jp/en/ticket/index/202701/ (daily price calendar, as of 10:35
            a.m. on 4 December 2026).{" "}
            The adult 1-Day Passport range is the lowest and highest price shown on the calendar for{" "}
            {CALENDAR_SPAN}. Later dates can differ, so check your own date before you buy. Prices are in
            yen and set by the resort; the multi-day row reflects the FAQ on ticket types, read on {CHECKED}.
            Tokyo&apos;s other dated tickets, with a check date each, are in our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan attraction ticket prices table
            </Link>.
          </p>
        </section>

        {/* jtk-20261217-P01 (17 Dec 2026): Japan Wireless eSIM (JTK10) at the end of the first H2 section, below the Klook CTA. */}
        <ArrivalQuickBlock placement="attraction-esim-h2" lead="Tickets on your phone need data at the gate:" />

        {/* Validity and date changes — added 18 Nov 2026 (R04). First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Date changes</span>
          <h2 className={styles.sectionTitle}>Are Tokyo Disneyland Ticket Dates Flexible?</h2>
          <p className={styles.bodyText}>
            Only partly: every ticket names one park and one date, and only a ticket bought on the official
            website or app can be moved to another date — online, with no fee, any time within its validity of
            one year from purchase. The park and ticket type stay fixed, the new date&apos;s price applies, a
            sold-out date cannot be chosen, and nothing is refunded for a change of plans; a Klook ticket is
            changed through Klook.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Question", "Tokyo Disney Resort's rule"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {changeRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_CHANGES}</strong> · Source:
            https://www.tokyodisneyresort.jp/en/ticket/change/howto.html and
            https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/.
          </p>
        </section>

        {/* Validity — added 27 Nov 2026 (R03). First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Validity</span>
          <h2 className={styles.sectionTitle}>How Long Are Tokyo Disneyland Tickets Valid?</h2>
          <p className={styles.bodyText}>
            A ticket bought on the official website or app is valid until the same date one year after the date
            of purchase; one bought from Klook or another online travel agency outside Japan is valid until the
            same date one month after the admission date. Within validity, a missed date can still be changed —
            after that the ticket is invalid.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where the ticket was bought", "Valid until"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {validityRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.until}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_CHANGES}</strong> · Source:
            https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/. Where the same date does not
            exist in the following year or month, the ticket expires the day before.
          </p>
        </section>

        {/* Dated vs open-dated — added 27 Nov 2026 (R03). First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Dated or open</span>
          <h2 className={styles.sectionTitle}>Dated Passport or Open-Dated Ticket — Which Should I Choose?</h2>
          <p className={styles.bodyText}>
            The dated ticket. A dated 1-Day, After 3 or After 5 Passport fixes the park and date when you pay,
            while an open ticket — one without a specified date or park, such as a Sponsor Passport or
            Shareholders&apos; Passport — still has to be reserved for a date and park before the visit, and
            those reservations can hit a daily limit.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Dated ticket", "Open ticket (no date or park)"].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {openRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dated}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_CHANGES}</strong> · Source:
            https://www.tokyodisneyresort.jp/en/ticket/change/admission.html (reservations for park admission)
            and https://www.tokyodisneyresort.jp/en/ticket/index.html (tickets on sale).
          </p>
        </section>

        {/* Where to buy — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to buy</span>
          <h2 className={styles.sectionTitle}>Where Can I Buy Official Tickets Outside Japan (Authorised Resellers)?</h2>
          <p className={styles.bodyText}>
            On the official website or app, or from an authorised online travel agency such as Klook: Tokyo
            Disney Resort lists online travel agencies outside Japan as a place to buy park tickets,
            and its warning — tickets may be invalidated with no refund — is about unofficial vendors, online
            resale shops, auctions and ticket brokers. It is worth it only if the official site will not take
            your card or your date shows sold out there, because the official website or app gives the longest
            validity (one year from purchase) and free online date changes, while a Klook ticket is valid until
            one month after the admission date, with changes handled by Klook.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where to buy", "Language", "Payment", "Date change", "Cancellation", "Valid until"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sellerRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.language}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.payment}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_CHANGES}</strong> · Source:
            https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/ (validity),
            https://www.tokyodisneyresort.jp/en/ticket/change/howto.html (changes and refunds),
            https://www.tokyodisneyresort.jp/ticket_info/ticket_resale.html (unauthorised resale) and the
            resort&apos;s FAQ on park tickets (no gate sales, Disney Hotel exception, read {LAST_CHECKED_RULES}).
            A reseller&apos;s own cancellation terms are shown on its product page.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Official site rejected your card? Check Klook →
            </KlookLink>
          </div>
        </section>

        {/* R03 (4 Dec 2026): Next step after the where-to-buy answer — Maihama hotels 6.5%,
            airport bus 5%, Klook eSIM 20% (moved down from above the price table). */}
        {/* Same-day bookings next to the answer (R04): Maihama/Urayasu hotels 6.5%, limousine bus 5%,
            Klook eSIM 20% — the existing tokyoDisneyTripPrep constant, moved up from lower on the page. */}
        <KlookTripPrep
          label="Book on the same trip"
          heading="Should You Stay Near Tokyo Disney Resort?"
          intro="If your date is a weekend or an anniversary date, yes — the resort is 15 to 20 minutes out of Tokyo Station on the JR Keiyo Line, which is a commute to make before the gates open and again after the night parade. Staying at Maihama or one stop out buys back both ends of the day, and the airport bus can drop you at the resort with your luggage."
          items={tokyoDisneyTripPrep.filter((item) => !tokyoDisneySameDayCards.some((c) => c.url === item.url))}
          headingLevel={3}
        />

        <BookingEsimCard />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo-disney" />

        {/* Q2 — which ticket */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Ticket types</span>
          <h2 className={styles.sectionTitle}>Which Tokyo Disney Ticket Should You Buy?</h2>
          <p className={styles.bodyText}>
            The 1-Day Passport for a full day, an evening passport if you only want the night, and two separate
            tickets if you want both parks — the 1-Day Park Hopper that covered both in a day is not currently
            on sale, and no multi-day passport is sold at all.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Entry from", "Dates", "What it is"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.entry}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Ticket types, entry times and the Park Hopper&apos;s current status are the resort&apos;s own FAQ
            answers, read on {CHECKED}. Which named passports are on sale for your own date is a per-date
            question — limited-period tickets come and go with the resort&apos;s events — so the list above is
            the shape of the line-up rather than a fixed catalogue.
          </p>
        </section>

        {/* Q3 — hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>What Are the Tokyo Disney Opening Hours?</h2>
          <p className={styles.bodyText}>
            There are no standing hours to quote: the resort sets them per date and publishes them on its own
            operating calendar about five months in advance. That is earlier than tickets go on sale, which is
            the useful part — by the time your date opens for sale, you can already see how long the park is
            open that day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", `What the resort publishes (read ${CHECKED})`].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_RULES}</strong> · Source: https://faq-en.tokyodisneyresort.jp/
            (operating hours) and https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html (Happy
            Entry). Happy Entry does not guarantee 15 minutes in the park: the resort notes entry at the
            hotel&apos;s special entrance can take time on busy days.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Happy Entry comes with all 6 Disney Hotels but none of the 6 Official or 4 Partner Hotels; which
            of the 16 <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link> sit
            inside a park or on the airport bus is in our hotel table.
          </p>
        </section>

        {/* Q4 — the booking window, sell-outs and refunds, then the CTA stack.
            This is the part an AI answer does not finish: the 14:00 moment, what a
            sold-out date actually means, and what can and cannot be undone. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking window</span>
          <h2 className={styles.sectionTitle}>Do Tokyo Disney Tickets Sell Out?</h2>
          <p className={styles.bodyText}>
            Yes. Each ticket type has a daily sales limit, sales for a date can stop without notice once it is
            reached, and the official calendar then marks the date &ldquo;X: Tickets unavailable&rdquo; — sold-out
            tickets may go back on sale without notice, but there are no gate sales to fall back on.
          </p>
          <p className={styles.bodyText}>
            So book in advance: park tickets are not sold at Tokyo Disneyland or
            Tokyo DisneySea at all. Your date goes on sale <strong>two months ahead, daily from 14:00 Japan
            time</strong> — 05:00 in London, midnight in New York, 21:00 the previous day in Los Angeles — and
            each day&apos;s allocation is capped, with sales able to stop without notice once it is gone. On a
            weekend, a Japanese public holiday or a DisneySea 25th-anniversary date, that moment is the whole
            game.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Question", `What the resort publishes (read ${CHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_PRICES}</strong> · Source:
            https://www.tokyodisneyresort.jp/en/ticket/index.html (sales schedule, daily sales limit, resale of
            sold-out tickets) and https://www.tokyodisneyresort.jp/en/ticket/index/202612/ (calendar legend).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Because allocations are per seller as well as per day, a date that has gone on one route is worth
            checking on the other — and a reseller is also the answer when the official checkout refuses a
            foreign card:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check Tokyo Disney tickets on Klook →
            </KlookLink>
            <GygCompareButton slug="tokyo-disney-tickets" listing={gygTokyoDisneyResort} />
          </div>
        </section>

        {/* Q5 — which park */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Disneyland vs DisneySea</span>
          <h2 className={styles.sectionTitle}>Disneyland or DisneySea — Which Park Should You Pick?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            One ticket, one park — and with no Park Hopper on sale, this is a real choice rather than a running
            order. Disneyland for the classic castle park and younger children; DisneySea for the park that
            exists nowhere else, and for its 25th anniversary year. DisneySea on its own — its price by date,
            Fantasy Springs and the 2026–27 ride closures — is in our{" "}
            <Link href="/guides/attractions/tokyo-disneysea-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Tokyo DisneySea tickets
            </Link>{" "}
            guide.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Park", "General character", "Best suited to", "Note"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parkRows.map((row) => (
                    <tr key={row.park}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.park}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.style}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.suits}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            These are broad characterizations to help you decide — both parks are large, full-day destinations.
            A park day is also a whole day out of a city trip, which is why it tends to get slotted in early:
            ours sits on day four of our{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={{ color: "var(--text)", fontWeight: 600 }}>
              five-day Tokyo itinerary
            </Link>. If a full park day is too long for small children, the indoor alternative is Hello Kitty&apos;s
            park at Tama Center, from ¥3,900 for an adult at the gate; our{" "}
            <Link href="/guides/attractions/sanrio-puroland-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Sanrio Puroland tickets
            </Link>{" "}
            guide has the opening hours and the online vs gate prices.
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Who it&apos;s for</span>
          <h2 className={styles.sectionTitle}>Which Park Is Right for You?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Whichever park you pick, plan the route in advance — the resort is a train ride from central Tokyo.
            Our{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo transport guide
            </Link>{" "}
            covers the trains, subway and IC cards you&apos;ll use to get there.
          </p>
          <p className={styles.bodyText}>
            If the Disney dates you want are gone or the budget is tight, the indoor Hello Kitty park in Tama is
            the other character day in Tokyo: our{" "}
            <Link href="/guides/attractions/sanrio-puroland-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Sanrio Puroland tickets
            </Link>{" "}
            guide has the passport price for each date and the 30-minute Keio Line ride from Shinjuku.
          </p>
        </section>

        {/* Premier Access — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Skipping the line</span>
          <h2 className={styles.sectionTitle}>Do You Need Disney Premier Access?</h2>
          <p className={styles.bodyText}>
            No. Disney Premier Access is a paid add-on bought in the official app after you enter the park, and
            every attraction can still be ridden by queuing. The free 40th Anniversary Priority Pass ended on 31
            August 2026; the free Standby Pass and Entry Request remain.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Service", "Cost", "What it does"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED_RULES}</strong> · Source:
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b0/ and
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b8/. Premier Access prices are set
            per attraction or show and shown in the app, so no figure is printed here that the resort&apos;s
            own page does not show.
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How Do You Buy Tokyo Disney Tickets?</h2>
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
        </section>

        {/* The stay-near-the-resort block (tokyoDisneyTripPrep) now sits right after the answer (R04). */}
        <p className={styles.bodyText}>
          Flying straight in? The Airport Limousine Bus runs direct from Narita (¥2,900 adult) and
          Haneda (¥1,300) to the Disney resort hotels and parks, with your cases in the hold — fares
          read off limousinebus.co.jp on 9 Nov 2026; routes and timetables are in the{" "}
          <Link href="/guides/transport/tokyo-airport-limousine-bus">Airport Limousine Bus guide</Link>.
        </p>
        {/* Added 12 Nov 2026: the hotel half of the park day. */}
        <p className={styles.bodyText}>
          Choosing the hotel itself? Our{" "}
          <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels guide</Link> compares the
          Disney Hotels, Official Hotels and Partner Hotels on how you reach the gates, which ones get Happy
          Entry, and when rooms open — four months ahead for Disney Hotels, before your ticket date opens.
        </p>

        {/* Foreign card / Klook explainer */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Foreign cards</span>
          <h2 className={styles.sectionTitle}>Can You Buy Tokyo Disney Tickets With a Foreign Card?</h2>
          <p className={styles.bodyText}>
            Often not on the official site. The official Tokyo Disney Resort website is the primary place to
            buy, but it frequently rejects or blocks foreign-issued credit cards — a recurring headache for
            international travellers, and a bad one when the thing you are trying to buy only goes on sale at a
            single moment two months ahead.
          </p>
          <p className={styles.bodyText}>
            <strong>Klook is an officially authorized Tokyo Disney Resort ticket seller.</strong> It accepts
            foreign cards, checks out in English, and delivers an e-ticket QR code that can be registered in
            the official Tokyo Disney Resort app. That combination — foreign-card support plus an app-linkable
            QR — is why it has become the standard workaround for overseas visitors. If you&apos;re combining
            this with other Tokyo plans, our{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Shibuya Sky ticket guide
            </Link>{" "}
            covers another dated booking that is easier through a reseller.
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

        {/* Klook tours in the same city — the Disney ticket CTAs above are unchanged. */}
        <KlookTourPicks
          heading="Day Trips From the Same City"
          intro="A park day is a whole day, so most people book Disney around the rest of a Tokyo week rather than into it. These two fill one of the non-park days and check out on the same Klook account as the tickets."
          tours={[fujiDayTour, tokyoSightseeingBusTour]}
        />

        {/* A second authorized-reseller route. The Klook advice above is unchanged. */}
        <GygCompare
          slug="tokyo-disney-tickets"
          heading="The Same Passports on GetYourGuide"
          intro="There are no gate sales at Tokyo Disney and a sold-out date cannot be entered, so a date that has gone on one reseller is a real dead end. GetYourGuide carries the 1-Day Passports as well, Disneyland and DisneySea both — worth a second tab before you settle on a date."
          listings={[gygTokyoDisneyResort, gygTokyoDisneySea]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 3 Nov 2026: the family version of the Tokyo route — Disney, LEGOLAND Discovery, Sanrio, child fares. */}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Itinerary with Kids: 5 Days, Day by Day (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-5-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 5-Day Itinerary (2026): 5 Days, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/legoland-japan-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="9" width="16" height="11" rx="2" />
                  <path d="M8 9V6h8v3M9 13h.01M15 13h.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>LEGOLAND Japan Tickets (2026): Prices, Hours and Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/ghibli-park-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3c4 0 7 3 7 7 0 5-7 11-7 11S5 15 5 10c0-4 3-7 7-7z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Ghibli Park Tickets (2026): Prices, When They Go On Sale and How to Buy From Overseas</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-airport-limousine-bus" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="12" rx="2" />
                  <path d="M2 11h20" />
                  <circle cx="7" cy="19" r="1.5" />
                  <circle cx="17" cy="19" r="1.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airport Limousine Bus Tokyo: Narita &amp; Haneda Fares 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sanrio-puroland-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sanrio Puroland Tickets: Price, Skip-the-Line, Online/Gate</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/fuji-q-highland-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17c4 0 4-9 9-9s5 9 9 9" />
                  <path d="M3 21h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fuji-Q Highland Tickets 2026: Free Pass, Toku-Q Pack &amp; Price</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 4l-9 9 2 2 9-9z" />
                  <path d="M5 19l2-6 4 4-6 2z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Warner Bros. Studio Tour Tokyo Tickets (2026): Prices &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/shibuya-sky-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V8l5-3 5 3v13" />
                  <path d="M13 21V11l5-3 3 2v11" />
                  <path d="M7 11v.01M7 15v.01M17 13v.01M17 17v.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>SHIBUYA SKY Tickets 2026: Price, Booking Time &amp; Sunset Slots</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-planets-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Planets Tickets 2026: ¥3,600–¥5,800 Price by Date</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day</p>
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
            <Link href="/guides/attractions/usj-tickets-express-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Universal Studios Japan Express Pass 2026: Which to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sumo-tokyo-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sumo in Tokyo (2026): Tournament Tickets vs Morning Practice</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Lock in your Tokyo Disney date</h2>
            <p className={styles.ctaBannerDesc}>
              There are no gate sales, a sold-out date cannot be entered, and your date opens two months ahead
              at 14:00 Japan time. Klook is an officially authorized seller that accepts foreign cards and
              issues a QR you can register in the official app.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={DISNEY_TICKET_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.ctaBannerBtn}>
                View Tokyo Disney Tickets →
              </KlookLink>
              <GygCompareButton slug="tokyo-disney-tickets" listing={gygTokyoDisneyResort} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
