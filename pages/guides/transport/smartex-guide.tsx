import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { JBT_FEE, jbtSources, jbtUrls } from "../../../lib/inbound-partners";
import { shinkansenTokyoKyoto, smartexSameDayCards } from "../../../lib/klook-links";
import jrFares from "../../../data/jr-fares.json";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import ShinkansenWhereToBuy from "../../../components/ShinkansenWhereToBuy";
import { FactTable, InboundCta, InboundGuideShell, ext, note, type Faq, type Related } from "../../../components/InboundGuide";

/**
 * smartEX guide for tourists — added 12 Dec 2026 (task jtk-20261212-01) for "smartex",
 * "smart ex", "smartex japan", "smartex shinkansen" (Bing keyword research, 9/12–12/9).
 * This page owns "how to register, pay, book and board on smartEX"; the "where to buy"
 * comparison stays on how-to-book-shinkansen-tickets-online, which now points here in one
 * paragraph instead of repeating the smartEX rules.
 *
 * Read on smart-ex.jp/en on 12 Dec 2026 (node fetch):
 *  - /beginner/ and /beginner/entry/sp/: book before arriving in Japan, no annual fee, credit
 *    card needed to register, 18 or over, 3-D Secure, IC card optional, QR / IC card / ticket
 *    boarding, payment in yen, a new charge then a refund on every change (foreign transaction
 *    fees can repeat), visitor IC cards valid 28 days, mini and virtual cards limited.
 *  - FAQ 449: Visa, Mastercard, JCB, American Express, Diners Club and Discover; card company
 *    may limit overseas settlement; hyphens/periods in the card name not accepted.
 *  - FAQ 459: reservations from 10:00 one month before, up to 4 minutes before departure,
 *    reception 5:30–23:30 JST. /product/plan/service/: pre-sale requests from 5:30 one year
 *    before, confirmed after 8:00 one month before; 1–6 passengers; unlimited free changes
 *    before departure within 3 months; refund fee ¥320 before departure; peak +¥200, top
 *    season +¥400, off-peak −¥200 (double across two lines); "Nozomi", "Mizuho", "Hikari",
 *    "Sakura", "Kodama", "Tsubame".
 *  - FAQ 461: Tokaido Sanyo Kyushu Shinkansen only (Tokyo – Kagoshima-Chuo). FAQ 462: cannot
 *    be combined with the Japan Rail Pass. FAQ 457: reserved seats cheaper than the station.
 *  - FAQ 484: Welcome Suica / PASMO PASSPORT can be registered, but they expire and a card
 *    bought overseas must first pass a Suica/PASMO-area gate. FAQ 579: one IC card per member;
 *    companions' cards are designated per reservation. FAQ 520: child bookings need a child IC
 *    card. FAQ 542: QR on iOS via Apple Wallet (not with Mobile Suica installed); other devices
 *    may not scan — print it.
 *  - Topics 897 (1 Dec 2026): ticket pickup ends 31 Mar 2027; from 1 Apr 2027 board with a QR
 *    ticket or an IC card. Topics 852: the card-face name in Roman letters is required
 *    (new reservations blocked without it from 25 May 2026). Topics 900 (9 Dec 2026): Safari
 *    with iCloud+ Private Relay can stall at 3-D Secure — use Chrome or the EX app.
 *  - Home: smartEX App offered in the US, Canada, Australia, Singapore, Hong Kong, Malaysia,
 *    Thailand; Express Ride App in Taiwan.
 *  - service_fares_reserved.pdf ("As of April 1, 2025", adult, regular season), from Tokyo:
 *    Nagoya ¥11,100 / ¥10,890, Kyoto ¥13,970 / ¥13,650, Shin-Osaka ¥14,520 / ¥14,200,
 *    Hiroshima ¥19,560 / ¥18,710 (Nozomi / Hikari-Kodama-Sakura only).
 * Times: Kyoto from data/jr-fares.json (132 min); Shin-Osaka 2h27, Nagoya 1h35–1h40 and
 * Hiroshima 3h47 are the typical-Nozomi values on the route pages (tokyo-to-osaka-shinkansen,
 * tokyo-to-nagoya-shinkansen, tokyo-to-hiroshima-shinkansen).
 * EX Hayatoku 21 Tokyo–Shin-Osaka ¥12,980 is the hayatoku21 price PDF as read for
 * tokyo-to-osaka-shinkansen on 4 Dec 2026.
 * Klook: no price (product pages refuse automated reads). Ad id not assigned (spare = 0).
 */

const ROUTE = "/guides/transport/smartex-guide";
const CHECKED = "2026-12-12";
const SX = "https://smart-ex.jp/en";
const SX_PDF = `${SX}/product/plan/service/pdf/service_fares_reserved.pdf`;
const SX_REGISTER = `${SX}/beginner/entry/sp/`;
const SX_BEGINNER = `${SX}/beginner/`;
const SX_SERVICE = `${SX}/product/plan/service/`;
const SX_CARDS_FAQ = `${SX}/faq/category/detail/?id=449`;
const SX_WHEN_FAQ = `${SX}/faq/category/detail/?id=459`;
const SX_LINES_FAQ = `${SX}/faq/category/detail/?id=461`;
const SX_VISITOR_IC_FAQ = `${SX}/faq/category/detail/?id=484`;
const SX_QR_FAQ = `${SX}/faq/category/detail/?id=542`;
const SX_PICKUP_END = `${SX}/topics/detail/?id=897`;
const SX_HAYATOKU21 = `${SX}/product/hayatoku21/`;

const kyotoMin = jrFares.segments.find((s) => s.id === "tokyo-kyoto")?.minutes ?? 132;
const hm = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;

// 18 Dec 2026 (jtk-20261218-C01): title/H1 re-aimed at "smartex jp english" / "smart ex english"
// (first title change). Re-read today: FAQ 459 (10:00 one month ahead), FAQ 462 (no JR Pass),
// /beginner/ (no annual fee), jreast.co.jp/en/multi/faq/ (JR-EAST Train Reservation: JR East,
// JR Hokkaido and Hokuriku Shinkansen only; JR Pass seats cannot be booked there),
// japanrailpass-reservation.net (pass holders book seats on JAPAN RAIL PASS Reservation).
const CHECKED_C01 = "2026-12-18";
const SX_JRPASS_FAQ = `${SX}/faq/category/detail/?id=462`;
const JRP_RESERVATION = "https://www.japanrailpass-reservation.net/";

// 29 Dec 2026 (jtk-20261229-C01, CTR, type A "steps + number"): second title change. N = 5, the
// rows of the "How Do You Register and Book on smartEX?" table. Re-read by node fetch today:
// /beginner/ ("No annual membership fee!"), FAQ 459 (10:00 am one month prior), FAQ 449 (Visa,
// Mastercard, JCB, American Express, Diners Club, Discover), FAQ 462 (cannot be combined with
// the Japan Rail Pass; a smartEX seat cannot be used as a JR Pass reserved seat).
const CHECKED_C01_1229 = "2026-12-29";
const TITLE_TEXT = "smartEX in English 2026: Book in 5 Steps";
const TITLE = `${TITLE_TEXT} | Japan Travel Kit`;
const DESCRIPTION =
  "smartEX is JR Central's official shinkansen booking site: book in English with a foreign card from 10:00 JST, one month before travel. Annual fee ¥0.";

const faq: Faq[] = [
  {
    q: "Is smartEX available in English?",
    a: "Yes. smartEX (smart-ex.jp/en) and the smartEX app run in English, and you can register and book from outside Japan with a foreign credit card in 5 steps: sign up, add a card, add an IC card (optional), book the train and seat, then board. It sells the Tokaido, Sanyo and Kyushu Shinkansen only, from 10:00 JST one month before the travel date.",
  },
  {
    q: "Can I use smartEX with a foreign credit card?",
    a: "Yes. smartEX accepts Visa, Mastercard, JCB, American Express, Diners Club and Discover, including cards issued outside Japan, as long as the card supports 3-D Secure and the issuer allows the overseas charge. The card-face name must be entered in Roman letters without hyphens or periods. Debit and prepaid cards may be refused by the issuer.",
  },
  {
    q: "smartEX vs Japan Rail Pass: which should I use?",
    a: `They cannot be combined, so pick one per trip. smartEX sells single Tokaido, Sanyo and Kyushu Shinkansen tickets (a reserved Nozomi seat from Tokyo to Kyoto is ¥13,970); with a Japan Rail Pass the pass itself is your ticket, and a seat booked on smartEX cannot be used as a JR Pass seat reservation. Pass holders reserve seats on JAPAN RAIL PASS Reservation or at a JR ticket office or reserved-seat machine. Checked ${CHECKED_C01_1229} on smart-ex.jp.`,
  },
  {
    q: "Is smartEX free to join?",
    a: `Yes. smartEX has no annual membership fee; you pay only for the tickets you book, charged in yen to the credit card you register. You must be 18 or over, and the card has to pass 3-D Secure. Checked ${CHECKED_C01} on smart-ex.jp.`,
  },
  {
    q: "What happens if I miss my smartEX train?",
    a: "On a standard smartEX fare you can ride a non-reserved seat on a later train the same day over the same section. EX Hayatoku discount fares are valid only on the train you booked. Changing before departure is free and unlimited, so change the booking if you know you will be late.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "Shinkansen Tickets: Book Online in 2026" },
  { href: "/guides/transport/shinkansen-guide", title: "Shinkansen Guide 2026: Tickets, Passes & Tips for First-Timers" },
  { href: "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "Tokyo to Kyoto Shinkansen Price & Booking 2026: ¥13,970" },
  { href: "/guides/transport/tokyo-to-osaka-shinkansen", title: "Tokyo to Osaka Shinkansen 2026: Price, Time & Tickets" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "Shinkansen Luggage Rules 2026: 160–250 cm Needs a Seat" },
  { href: "/guides/transport/ic-cards-japan", title: "IC Cards in Japan: Suica, PASMO and ICOCA" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function SmartexGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb={TITLE_TEXT}
      h1={<>smartEX in English 2026: <br />Book in 5 Steps</>}
      subtitle="How tourists sign up for JR's own shinkansen booking service in English, which overseas cards work, which lines it sells, and how to get through the gate with a QR code or an IC card."
      badges={[`Checked ${CHECKED_C01_1229}`, "Rules from smart-ex.jp", "Fares from the smartEX price list"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      {/* ko / zh-tw / zh-cn / th editions added 22 Dec 2026 (jtk-20261222-TR03). */}
      <Head>{hreflangLinks(ROUTE)}</Head>
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>Quick Answer</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Membership</p>
              <p className={styles.verdictStatValue}>Free, 18+, credit card</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Tokyo → Kyoto Nozomi</p>
              <p className={styles.verdictStatValue}>¥13,970 reserved</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Boarding</p>
              <p className={styles.verdictStatValue}>QR code or IC card</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>You book smartEX in English in 5 steps: sign up with an email, add a credit card, add an IC card
            (optional), pick the train and seat, then board with the QR code or IC card.</strong>{" "}
            smartEX (smart-ex.jp/en and the smartEX app) is the official online booking
            service of JR Central, JR West and JR Kyushu: membership costs ¥0 a year, and anyone 18 or over can register
            from abroad with a Visa, Mastercard, JCB, American Express, Diners Club or Discover card that passes 3-D
            Secure. Seats on the Tokaido, Sanyo and Kyushu Shinkansen (Tokyo to Kagoshima-Chuo) go on sale at 10:00 JST
            one month before travel, and a reserved Nozomi seat from Tokyo to Kyoto costs ¥13,970 — not the Tohoku,
            Hokuriku or any other JR East line, and not with a Japan Rail Pass. You board by scanning a QR ticket or
            touching a registered IC card at the shinkansen gate; collecting a paper ticket at a machine is possible
            only until 31 March 2027.
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <ShinkansenWhereToBuy route="general" variant="smartex" />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compare</span>
        <h2 className={styles.sectionTitle}>smartEX or Something Else: Which Way Should You Book?</h2>
        <p className={styles.bodyText}>
          <strong>smartEX is the cheapest way to book the Tokyo–Osaka–Hiroshima–Fukuoka line yourself; an English-language
          agent is the easiest if registration or your card gets in the way.</strong> The table puts smartEX next to the
          three other ways a visitor usually buys the same seat.
        </p>
        <FactTable
          head={["Option", "Language", "Payment", "Lines", "Seat choice", "Changes", "How you board"]}
          verdict={[
            "smartEX for price; the agent for ease",
            "All four work in English",
            "smartEX needs a 3-D Secure card",
            "Only the agent and the station cover Tohoku / Hokuriku",
            "smartEX shows a seat map",
            "smartEX: free, unlimited",
            "QR code for smartEX, the agent and Klook",
          ]}
          rows={[
            [
              <a key="sx" href={SX_BEGINNER} target="_blank" rel="noopener noreferrer">smartEX (JR Central / West / Kyushu)</a>,
              "English site and app",
              "Visa, Mastercard, JCB, AmEx, Diners, Discover; charged in yen when you book",
              "Tokaido, Sanyo, Kyushu Shinkansen only",
              "Seat map 5:30–23:30 JST",
              "Free and unlimited before departure, within 3 months (not EX Hayatoku)",
              "QR ticket or registered IC card; paper pickup until 31 Mar 2027",
            ],
            [
              "Japan Bullet Train (agent)",
              "8 languages, support 8:00–23:00 JST",
              `Cards, Apple Pay, Google Pay, Alipay, WeChat Pay; JR fare + ${JBT_FEE} fee per person per one-way`,
              "Shinkansen and limited express on JR East, Central, West and Kyushu",
              "Window/aisle ¥700, Mt. Fuji side ¥1,000 options",
              "Free cancel before the QR code; then 20% of ticket + fee",
              "QR at the gate (Tokaido / Sanyo / Kyushu) or exchanged for paper",
            ],
            [
              "JR ticket office or machine",
              "English menus on machines",
              "Cash or card at the station",
              "Every JR line",
              "Ask at the counter or pick on the machine",
              "At a ticket office before departure",
              "Paper ticket",
            ],
            [
              "Klook shinkansen e-ticket",
              "English",
              "Paid on Klook before you fly",
              "Tokaido Shinkansen route pages",
              "Seat class on the listing",
              "Per the listing's terms",
              "QR boarding, per the listing",
            ],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Sources: {ext(SX_BEGINNER, "smartEX key points")},{" "}
          {ext(SX_CARDS_FAQ, "smartEX FAQ: accepted cards")}, {ext(SX_SERVICE, "smartEX Service (changes, refunds)")},{" "}
          {ext(SX_PICKUP_END, "smartEX notice of 1 Dec 2026 (pickup ends 31 Mar 2027)")};{" "}
          {ext(jbtSources.terms, "Japan Bullet Train terms §2")} and {ext(jbtSources.faq, "FAQ")}.
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-top"
        href={jbtUrls.home}
        label="Book in English on Japan Bullet Train →"
        heading="Rather not register? Book through an agent"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "Tokyo → Kyoto" },
          { href: jbtUrls.tokyoOsaka, label: "Tokyo → Osaka" },
          { href: jbtUrls.booking, label: "How booking works" },
        ]}
      >
        For travellers whose card fails smartEX&apos;s 3-D Secure check, or who also need a Tohoku or Hokuriku train:
        Japan Bullet Train, an official agent contracted with JR East, Central, West and Kyushu, books the seat in
        English with no rail account and emails a QR code. It adds {JBT_FEE} per person per one-way trip to the JR fare;
        booking on smartEX yourself avoids that fee — <a href={SX_REGISTER} target="_blank" rel="noopener noreferrer">register
        on smartEX</a> instead if your card works.
      </InboundCta>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Steps</span>
        <h2 className={styles.sectionTitle}>How Do You Register and Book on smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>Five steps, and only the first needs doing once: sign up with an email and a card, then search, pay,
          and board with the QR code.</strong> Registration takes a credit card and an inbox that accepts mail from
          the @expy.jp domain.
        </p>
        <FactTable
          head={["Step", "What you do", "Watch out for"]}
          verdict={["Register once, before the trip", "Book from 10:00 JST one month ahead", "Board by QR or IC card"]}
          rows={[
            ["1. Sign up", "On smart-ex.jp/en or the smartEX app, tap Register and enter your email; open the link sent to you", "Allow mail from @expy.jp; the app is listed in the US, Canada, Australia, Singapore, Hong Kong, Malaysia and Thailand stores (Express Ride App in Taiwan)"],
            ["2. Add a card", "Name, date of birth, password, then the card number, expiry and card-face name in Roman letters", "3-D Secure must succeed; type the name without hyphens or periods; mini and virtual cards lose some functions"],
            ["3. Add an IC card (optional)", "Enter a Suica, PASMO, ICOCA or other nationwide IC card number", "Welcome Suica and PASMO PASSPORT work but expire; one IC card per member"],
            ["4. Book", "Pick the date, stations, train and seat; up to 6 passengers per booking", "Paid at once in yen; on Safari with iCloud Private Relay the payment screen can stall — use Chrome or the app"],
            ["5. Board", "Scan the QR ticket or touch the IC card at a shinkansen gate marked QR; take the Seat Information slip", "Print the QR unless you can add it to Apple Wallet; the slip is your proof of ticket on board"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_REGISTER, "smartEX, How to Register")},{" "}
          {ext(`${SX}/entraining/qr/`, "Boarding with QR-Ticket")}, {ext(`${SX}/topics/detail/?id=852`, "card-holder name notice")},{" "}
          {ext(`${SX}/topics/detail/?id=900`, "Safari notice of 9 Dec 2026")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Fares</span>
        <h2 className={styles.sectionTitle}>How Much Is the Shinkansen on smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>From Tokyo a reserved seat is ¥11,100 to Nagoya, ¥13,970 to Kyoto, ¥14,520 to Shin-Osaka and ¥19,560
          to Hiroshima on the Nozomi</strong>, about ¥200 below the station price. Trips made only on Hikari, Kodama or
          Sakura trains cost a little less. Prices are for one adult in the regular season; smartEX adds ¥200 in the peak
          season and ¥400 in the top season and takes ¥200 off in the off-peak season (twice that on a trip crossing
          from the Tokaido to the Sanyo line).
        </p>
        <FactTable
          head={["From Tokyo to", "Nozomi (reserved)", "Hikari / Kodama / Sakura only", "Time on a typical Nozomi"]}
          verdict={["Kyoto: ¥13,970, the most-booked trip", "Fastest", "Up to ¥850 less", `${hm(kyotoMin)} to Kyoto`]}
          rows={[
            ["Nagoya", "¥11,100", "¥10,890", "1h 35m–1h 40m"],
            ["Kyoto", "¥13,970", "¥13,650", hm(kyotoMin)],
            ["Shin-Osaka", "¥14,520", "¥14,200", "2h 27m"],
            ["Hiroshima", "¥19,560", "¥18,710", "3h 47m direct"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_PDF, "smartEX reserved-seat price list (PDF, as of 1 April 2025)")}.
          Times as on our{" "}
          <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto</Link>,{" "}
          <Link href="/guides/transport/tokyo-to-osaka-shinkansen">Tokyo to Osaka</Link>,{" "}
          <Link href="/guides/transport/tokyo-to-nagoya-shinkansen">Tokyo to Nagoya</Link> and{" "}
          <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen">Tokyo to Hiroshima</Link> pages. Booking 21 days
          ahead, the {ext(SX_HAYATOKU21, "EX Hayatoku 21")} Nozomi fare is ¥12,980 Tokyo–Shin-Osaka (limited seats, no
          changes, not on busy-period dates).
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Card refused on smartEX? Check Klook&apos;s Tokyo → Kyoto e-tickets →
          </KlookLink>
        </div>
      </section>

      <KlookSameDayCards
        heading="Book the Other End of the Ride: Kyoto Hotel, HARUKA, eSIM"
        cards={smartexSameDayCards}
        footnote={
          <>
            The QR ticket, change notices and the Seat Information all live on your phone — see{" "}
            <Link href="/guides/esim/best-esim-japan">best eSIM for Japan</Link> before you fly.
          </>
        }
      />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Foreigners</span>
        <h2 className={styles.sectionTitle}>Can Foreigners Use smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>Yes — smartEX is built for booking from your own country before you arrive.</strong> There is no
          residency or passport requirement: you need to be 18 or over, have a credit card and an email address. The
          site and app run in English, and you can book for companions who are not members (up to 6 people per
          booking). What it will not do is sell anything off the Tokaido, Sanyo and Kyushu Shinkansen, or work with a
          Japan Rail Pass.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR Pass</span>
        <h2 className={styles.sectionTitle}>Can You Use smartEX With a JR Pass?</h2>
        <p className={styles.bodyText}>
          <strong>No. smartEX cannot be combined with the Japan Rail Pass, and a seat booked on smartEX cannot be used as
          the pass&apos;s reserved seat after you arrive.</strong> With a JR Pass, reserve shinkansen seats on the JR
          Group&apos;s JAPAN RAIL PASS Reservation site or at a JR ticket office or reserved-seat machine; JR East&apos;s
          JR-EAST Train Reservation does not take JR Pass seat bookings either. If you are not sure the pass pays off for
          your route, see the <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link>.
        </p>
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED_C01}. Source: {ext(SX_JRPASS_FAQ, "smartEX FAQ: Can I use Japan Rail Pass with this Service?")},{" "}
          {ext(JRP_RESERVATION, "JAPAN RAIL PASS Reservation")},{" "}
          {ext("https://www.jreast.co.jp/en/multi/faq/", "JR East FAQ")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Cards</span>
        <h2 className={styles.sectionTitle}>Which Credit Cards Work on smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>Visa, Mastercard, JCB, American Express, Diners Club and Discover, issued in any country, if the card
          passes 3-D Secure.</strong> Registration shows a ¥1 authorisation that is not charged. The common failures are
          on the issuer&apos;s side: no 3-D Secure set up, overseas online payments blocked, or a debit or prepaid card the
          issuer declines because smartEX may take a payment twice during a change. If a card is refused, ask the bank to
          allow the payment or try a different card. Every change charges the new fare before refunding the old one, so
          a card with foreign transaction fees can pay them more than once.
        </p>
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_CARDS_FAQ, "smartEX FAQ: I can't register my credit card")},{" "}
          {ext(`${SX}/faq/category/detail/?id=456`, "debit and prepaid cards")}.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Boarding</span>
        <h2 className={styles.sectionTitle}>How Do You Board With smartEX (IC Card or QR)?</h2>
        <p className={styles.bodyText}>
          <strong>Scan the QR ticket, or touch the IC card you linked, at a shinkansen gate marked QR — and keep the Seat
          Information slip the gate prints.</strong> On iPhone the QR ticket can go into Apple Wallet (not if Mobile Suica
          is installed); on other phones smartEX says the gate may not read the screen, so print it. An IC card is the
          simplest if you already hold a Suica, PASMO or ICOCA: register it once, and designate a separate card for each
          companion on the booking (a child booking needs a child IC card). A Welcome Suica or PASMO PASSPORT works but
          expires 28 days after purchase, and one bought overseas must first be used at a Suica or PASMO-area gate.
          Paper tickets from a machine end on 31 March 2027. More on the cards themselves is in our{" "}
          <Link href="/guides/transport/ic-cards-japan">IC cards in Japan</Link> guide.
        </p>
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_QR_FAQ, "smartEX FAQ: QR without printing")},{" "}
          {ext(SX_VISITOR_IC_FAQ, "IC cards for foreign visitors")}, {ext(SX_PICKUP_END, "end of ticket pickup")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Lines</span>
        <h2 className={styles.sectionTitle}>Can You Book Tohoku or Hokuriku Shinkansen on smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>No. smartEX sells only the Tokaido, Sanyo and Kyushu Shinkansen, between Tokyo and
          Kagoshima-Chuo.</strong> The Tohoku, Hokkaido, Joetsu, Yamagata, Akita and Hokuriku lines (Tokyo to Sendai,
          Niigata, Kanazawa and so on) are booked on JR East&apos;s own site, at a station, or through an agent that
          covers JR East. Local trains to or from the shinkansen station are paid separately too, for example with an
          IC card. For Tokyo to Kanazawa, see{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa">Tokyo to Kanazawa</Link>.
        </p>
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_LINES_FAQ, "smartEX FAQ: boarding sections")}.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Agent</span>
        <h2 className={styles.sectionTitle}>smartEX or Japan Bullet Train: Which Is Easier?</h2>
        <p className={styles.bodyText}>
          <strong>Japan Bullet Train is easier; smartEX is cheaper.</strong> On smartEX you register, pass your
          card&apos;s 3-D Secure check and pick the seat yourself, and you pay only the JR fare. Japan Bullet Train needs
          no rail account, books trains on JR East as well, takes the request up to 5 months ahead and books it from 10:00
          JST one month before, then emails a QR code — for {JBT_FEE} per person per one-way trip. Two people on a return
          trip pay that fee four times. The wider comparison, including JR East&apos;s and JR West&apos;s own sites, is in{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online">how to book shinkansen tickets online</Link>.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Timing</span>
        <h2 className={styles.sectionTitle}>How Far in Advance Can You Book on smartEX?</h2>
        <p className={styles.bodyText}>
          <strong>Seats go on sale at 10:00 JST one month before the travel date, and you can book until 4 minutes
          before departure.</strong> smartEX also takes pre-sale requests from 5:30 one year ahead and confirms the train
          and seat after 8:00 on the day one month before, emailing the result; a request is not a guaranteed seat. The
          seat map is open 5:30–23:30 JST. Book on the first day for New Year, Golden Week and cherry-blossom dates, and
          for a seat with an oversized baggage area — see{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage">shinkansen oversized baggage reservation</Link>.
        </p>
        <p className={styles.bodyText} style={note}>
          Last checked: {CHECKED}. Source: {ext(SX_WHEN_FAQ, "smartEX FAQ: when bookings open")},{" "}
          {ext(SX_SERVICE, "smartEX Service")}.
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-bottom"
        href={jbtUrls.home}
        label="Search trains on Japan Bullet Train →"
        heading="Card refused or need a JR East line?"
      >
        Japan Bullet Train books Tokaido, Sanyo, Kyushu, Tohoku and Hokuriku trains in one English order and refunds in
        full if no seat can be secured.
      </InboundCta>
    </InboundGuideShell>
  );
}
