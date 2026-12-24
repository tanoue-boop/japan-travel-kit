import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import Stay22Map from "../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  allShikokuRailPass,
  naoshimaTeshimaPrivateTour,
  jrOkayamaHiroshimaYamaguchiAreaPass,
  takamatsuHotelsUrl,
} from "../../../lib/klook-links-a35";
import { jrKansaiWideAreaPass } from "../../../lib/klook-links";

// Task jtk-20261128-A35 (day 2) built this page before the 1 December 2026 change.
// Rank R02, 24 Dec 2026 (task jtk-20261224-R02): rewritten for the prices now on sale. Read by
// node fetch / pdfjs that day:
//   shikoku-railwaytrip.com/pass-information/  price table now lists only 3-day ¥15,000 (child
//       ¥7,500) and 7-day ¥23,000 (child ¥11,500); child 6–11; "Buy now" goes to JR-WEST ONLINE
//       TRAIN RESERVATION; reserved seats: no limit, but machines + WEST-TR bookings max six; QR
//       tickets from Klook / Trip.com cannot get seats at machines (use a staffed counter); "all
//       services on the Asa Kaigan Railway are currently suspended"; Seto-Ohashi Line from Kojima
//       south only; Shodoshima Ferry / Olive Bus dropped 1 Oct 2026; MCOs issued by 30 Nov 2026
//       exchangeable to 28 Feb 2027; JR Shikoku Bus Nangoku Express Matsuyama–Kochi ¥3,000 for
//       pass holders (regular ¥4,000).
//   shikoku-railwaytrip.com/pdf/railpass/terms_all_en.pdf?20261201  (Terms of Use dated 1 Dec
//       2026) passes bought from 1 Dec 2026: reserved or non-reserved ordinary seats on all JR
//       Shikoku and Tosa Kuroshio lines; all Asa Kaigan, Kotoden and Tosaden lines; not Sunrise
//       Seto, not buses (except DMVs); Iyotetsu is not listed. Passes bought by 30 Nov 2026:
//       non-reserved only (old prices 3/4/5/7 days ¥12,000/15,000/17,000/20,000 outside Japan,
//       +¥500 in Japan, from the 29 Oct 2026 notice read 28 Nov).
//   jr-shikoku.co.jp/01_trainbus/rosen/yosan.pdf, dosan.pdf, tokushima.pdf  (fare + non-reserved
//       limited express charge, regular): Takamatsu–Matsuyama ¥3,960 + ¥2,200; Takamatsu–Kochi
//       ¥3,190 + ¥2,200; Takamatsu–Kotohira ¥980; Kotohira–Kochi ¥2,310 + ¥1,860; Kotohira–Oboke
//       ¥1,240 + ¥1,200; Oboke–Kochi ¥1,430 + ¥1,200; Tokushima–Kochi ¥3,630 + ¥2,200;
//       Okayama–Takamatsu ¥1,660.
// No Klook price is printed (Klook answers automated reads with HTTP 403).
const ROUTE = "/guides/transport/all-shikoku-rail-pass";
const CHECKED = checkedLabel("2026-12-24");
const OFFICIAL = "https://shikoku-railwaytrip.com/pass-information/";
const TERMS = "https://shikoku-railwaytrip.com/pdf/railpass/terms_all_en.pdf?20261201";
const NOTICE = "https://www.jr-shikoku.co.jp/global/en/news/pdf/20261029_all-shikoku-rail-pass.pdf";
const YOSAN = "https://www.jr-shikoku.co.jp/01_trainbus/rosen/yosan.pdf";
const DOSAN = "https://www.jr-shikoku.co.jp/01_trainbus/rosen/dosan.pdf";
const TOKUSHIMA = "https://www.jr-shikoku.co.jp/01_trainbus/rosen/tokushima.pdf";
const WEST_TR = "https://www.westjr.co.jp/global/en/ticket/pass/reservation_form/index.php?p=all-shikoku-railpass";

/** One string for <title>, H1, og:title, the JSON-LD headline and the breadcrumb. */
const TITLE = "All Shikoku Rail Pass 2026: New Price, Coverage & Worth It";
const DESCRIPTION =
  "All Shikoku Rail Pass price now: ¥15,000 for 3 days or ¥23,000 for 7, reserved seats included. What it covers, Okayama to Takamatsu, and if it's worth it.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={srcStyle}>{label}</a>
);

export default function AllShikokuRailPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb={TITLE}
      title={TITLE}
      description={DESCRIPTION}
      h1={TITLE}
      subtitle="JR Shikoku's pass for foreign visitors, as sold since 1 December 2026: two lengths, reserved seats included, and the railways of all four prefectures — with the fares it replaces."
      badges={[`Checked ${CHECKED}`, "3 days ¥15,000 · 7 days ¥23,000", "Reserved seats included", "Foreign visitors only"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The ALL SHIKOKU Rail Pass now costs <strong>¥15,000 for 3 days or ¥23,000 for 7 days</strong>{" "}
            (children 6–11 half: ¥7,500 / ¥11,500), the only two lengths JR Shikoku has sold since 1 December 2026,
            and it <strong>includes reserved seats</strong>. It covers <strong>every JR Shikoku and Tosa Kuroshio
            Railway line plus Kotoden (Takamatsu–Kotohira), the Tosaden trams in Kochi and the Asa Coast
            Railway (suspended for now)</strong>, but no buses and not Okayama–Kojima. The 3-day pass pays off once your separate
            tickets top ¥15,000 — <strong>three long limited-express rides such as Takamatsu → Kochi → Takamatsu
            → Matsuyama already cost ¥16,940</strong>, while a single Takamatsu ⇄ Matsuyama return (¥12,320) is
            cheaper on tickets.
          </p>
          <p className={styles.bodyText}>
            Fares are JR Shikoku&apos;s own fare-and-charge tables (non-reserved); prices and coverage are from
            its pass page and Terms of Use dated 1 December 2026, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: allShikokuRailPass.url, label: "Check the ALL SHIKOKU Rail Pass on Klook →" }}
      stats={[
        { label: "3 days", value: "¥15,000 / child ¥7,500" },
        { label: "7 days", value: "¥23,000 / child ¥11,500" },
        { label: "Seats", value: "Reserved seats included" },
        { label: "Worth it from", value: "¥15,000 of tickets in 3 days" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy the 3-day pass when you ride at least three long legs between Takamatsu,
          Kochi, Matsuyama and Tokushima in three days; for one city pair and back, single tickets are cheaper.
          The 7-day pass needs a full loop of the island to beat tickets.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the All Shikoku Rail Pass now?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥15,000 for 3 days and ¥23,000 for 7 days, the same price outside Japan, in Japan and on
              JR-WEST ONLINE TRAIN RESERVATION.</strong> The 4-day and 5-day passes and the ¥500 in-Japan surcharge
              ended with the passes sold up to 30 November 2026; JR Shikoku&apos;s price table now lists only the
              two lengths below.
            </p>
          ),
          table: {
            head: ["Length", "Now (sold from 1 Dec 2026)", "Old price (sold to 30 Nov 2026, outside Japan / in Japan)", "Reserved seats"],
            rows: [
              ["The answer: 3 days", "¥15,000 (child ¥7,500)", "¥12,000 / ¥12,500", "Now included; before: non-reserved only"],
              ["7 days", "¥23,000 (child ¥11,500)", "¥20,000 / ¥20,500", "Now included; before: non-reserved only"],
              ["4 days", "No longer sold", "¥15,000 / ¥15,500", "—"],
              ["5 days", "No longer sold", "¥17,000 / ¥17,500", "—"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "JR Shikoku pass page")} and{" "}
                {ext(TERMS, "Terms of Use (1 Dec 2026, PDF)")}; old prices from JR Shikoku&apos;s{" "}
                {ext(NOTICE, "29 October 2026 notice (PDF)")}. Child = 6 to 11. Exchange orders issued by
                30 November 2026 can still be exchanged until 28 February 2027. Klook sells the pass at its own
                price.
              </>
            ),
          },
        },
        {
          label: "Worth it",
          title: "Is the All Shikoku Rail Pass worth it?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes for three or more long rides in three days; no for one return trip.</strong> The rows
              add JR Shikoku&apos;s basic fare and its non-reserved limited-express charge for each leg; a reserved
              seat, which the pass now includes, would make the tickets dearer still.
            </p>
          ),
          table: {
            head: ["Trip", "Separate tickets", "Pass", "Verdict"],
            rows: [
              ["The answer: 3 days — Takamatsu → Kotohira → Kochi → Takamatsu → Matsuyama → Takamatsu", "¥22,860 (¥980 + ¥4,170 + ¥5,390 + ¥6,160 + ¥6,160)", "¥15,000", "Pass ¥7,860 cheaper"],
              ["3 days — Takamatsu → Kochi → Takamatsu → Matsuyama", "¥16,940 (¥5,390 × 2 + ¥6,160)", "¥15,000", "Pass ¥1,940 cheaper"],
              ["7 days — Takamatsu ⇄ Matsuyama, then Takamatsu → Kotohira → Oboke → Kochi → Tokushima", "¥24,200 (¥6,160 × 2 + ¥980 + ¥2,440 + ¥2,630 + ¥5,830)", "¥23,000", "Pass ¥1,200 cheaper"],
              ["Takamatsu ⇄ Matsuyama return", "¥12,320 (¥6,160 × 2)", "¥15,000", "Tickets ¥2,680 cheaper"],
              ["Takamatsu → Kotohira → Kochi → Takamatsu", "¥10,540 (¥980 + ¥4,170 + ¥5,390)", "¥15,000", "Tickets ¥4,460 cheaper"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — JR Shikoku fare and charge tables: {ext(YOSAN, "Yosan Line (PDF)")}{" "}
                (Takamatsu–Matsuyama ¥3,960 + ¥2,200), {ext(DOSAN, "Dosan Line (PDF)")} (Takamatsu–Kochi ¥3,190 +
                ¥2,200; Takamatsu–Kotohira ¥980; Kotohira–Kochi ¥2,310 + ¥1,860; Kotohira–Oboke ¥1,240 + ¥1,200;
                Oboke–Kochi ¥1,430 + ¥1,200) and {ext(TOKUSHIMA, "Tokushima Line (PDF)")} (Tokushima–Kochi ¥3,630 +
                ¥2,200). Regular-season non-reserved charges; adult.
              </>
            ),
          },
          ctas: [{ href: allShikokuRailPass.url, label: "Book the ALL SHIKOKU Rail Pass on Klook →" }],
        },
        {
          label: "Where to stay",
          title: "Where to stay on the pass: Takamatsu or Matsuyama?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Takamatsu for Kotohira, Kochi and the ferries to Naoshima; Matsuyama for Dogo Onsen and the
              west.</strong> Every row in the table above starts or ends in one of the two, and the pass also
              covers the Kotoden and Tosaden lines inside the cities. The maps show hotels with live prices.
            </p>
          ),
          afterTable: (
            <>
              <Stay22Map place="takamatsu" />
              <Stay22Map place="matsuyama" />
            </>
          ),
          ctas: [{ href: takamatsuHotelsUrl, label: "Takamatsu hotels on Klook →" }],
        },
        {
          label: "Coverage",
          title: "What does the All Shikoku Rail Pass cover?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>All JR trains in Shikoku, reserved or not, plus four private railways — but no buses, no
              Iyotetsu in Matsuyama and nothing north of Kojima.</strong> The Asa Coast Railway is listed, but JR
              Shikoku says all its services are currently suspended.
            </p>
          ),
          table: {
            head: ["Service", "Covered?", "Detail"],
            rows: [
              ["The answer: JR Shikoku + Tosa Kuroshio + Kotoden + Tosaden", "Yes", "Limited express, rapid and local trains; reserved or non-reserved ordinary seats"],
              ["JR Shikoku, all lines", "Yes", "Every limited express, rapid and local train"],
              ["Tosa Kuroshio Railway", "Yes", "All lines"],
              ["Kotoden (Takamatsu-Kotohira Electric Railroad)", "Yes", "All lines"],
              ["Tosaden Kotsu trams", "Yes", "All lines, Kochi"],
              ["Asa Coast Railway (incl. DMV)", "Listed, but suspended", "JR Shikoku: all services currently suspended"],
              ["JR Seto-Ohashi Line", "From Kojima south", "Okayama ⇔ Kojima needs a separate ticket"],
              ["Iyotetsu trains and trams (Matsuyama)", "No", "Not in the Terms of Use"],
              ["Buses, Shodoshima Ferry, Sunrise Seto", "No", "Buses only via a fare discount (see FAQ); ferry dropped 1 Oct 2026"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "JR Shikoku pass page")} and{" "}
                {ext(TERMS, "Terms of Use (1 Dec 2026, PDF)")}.
              </>
            ),
          },
        },
        {
          label: "Okayama",
          title: "Does the All Shikoku Rail Pass cover Okayama to Takamatsu?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Only from Kojima.</strong> On the Seto-Ohashi Line the pass starts at Kojima, so on the
              Marine Liner from Okayama you need a separate ticket for Okayama–Kojima; the full Okayama–Takamatsu
              fare is ¥1,660. JR West&apos;s{" "}
              <Link href="/guides/transport/kansai-wide-area-pass" style={linkStyle}>Kansai WIDE Area Pass</Link>{" "}
              covers the whole run to Takamatsu, which makes it the bridge from Osaka.
            </p>
          ),
          table: {
            head: ["Section", "ALL SHIKOKU Rail Pass", "Fare without a pass"],
            rows: [
              ["The answer: Okayama → Kojima", "Not covered — buy a ticket", "Part of the ¥1,660 Okayama–Takamatsu fare"],
              ["Kojima → Takamatsu / Sakaide / Utazu", "Covered", "—"],
              ["Okayama → Matsuyama (limited express)", "Covered from Kojima", "¥4,400 + ¥2,420 non-reserved charge"],
              ["Okayama → Kochi (limited express)", "Covered from Kojima", "¥3,740 + ¥2,200 non-reserved charge"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "JR Shikoku pass page")} (Kojima boundary),{" "}
                {ext(YOSAN, "Yosan Line fare table")} and {ext(DOSAN, "Dosan Line fare table")} (from Okayama).
              </>
            ),
          },
        },
        {
          label: "Buying",
          title: "Where can you buy the All Shikoku Rail Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Online from JR West (the link on JR Shikoku&apos;s own pass page), as a Klook or Trip.com
              QR ticket, from a travel agency abroad, or at four stations in Shikoku.</strong> Since 1 December
              2026 Kotohira Station and the TiS Okayama branch no longer sell or exchange it.
            </p>
          ),
          table: {
            head: ["Where", "What you get", "Then"],
            rows: [
              ["The answer: JR-WEST ONLINE TRAIN RESERVATION (official)", "A reservation, from one month before", "Collect at Takamatsu, Matsuyama, Tokushima or Kochi Station; book up to six seats online"],
              ["Klook (or Trip.com)", "A QR ticket", "Activate it once on your own phone within 90 days of purchase; seats at a staffed counter, not the machines"],
              ["A travel agency outside Japan (JTB, NTA, KNT-CT, JALPAK)", "An exchange order, valid 3 months", "Exchange at the four stations, JR Shikoku Tour branches or the Umeda branch in Osaka"],
              ["In Shikoku", "The pass", "Takamatsu, Matsuyama, Tokushima or Kochi Station, or a JR Shikoku Tour branch"],
            ],
            note: (
              <>
                Last checked: {CHECKED} — {ext(OFFICIAL, "JR Shikoku pass page")},{" "}
                {ext(WEST_TR, "JR-WEST ONLINE TRAIN RESERVATION")}, {ext(TERMS, "Terms of Use (PDF)")} and the{" "}
                {ext(NOTICE, "29 October 2026 notice (PDF)")} (QR tickets).
              </>
            ),
          },
          ctas: [{ href: allShikokuRailPass.url, label: "Book the QR pass on Klook →" }],
        },
        {
          label: "Rules",
          title: "Who can use the All Shikoku Rail Pass, and how do seats work?",
          body: null,
          table: {
            head: ["Rule", "What JR Shikoku says"],
            rows: [
              ["The answer: who", "Holders of a passport issued by a government other than Japan, with Temporary Visitor status"],
              ["Days", "3 or 7 consecutive days"],
              ["Reserved seats", "No limit at ticket counters; machines and online bookings together max six. Get the seat ticket before boarding"],
              ["Full trains", "On a fully booked service you may not be able to board"],
              ["Child", "Ages 6 to 11, half price"],
            ],
            note: <>Last checked: {CHECKED} — {ext(OFFICIAL, "JR Shikoku pass page")} and {ext(TERMS, "Terms of Use (PDF)")}.</>,
          },
        },
      ]}
      sameDay={{
        heading: "Shikoku and the Seto Inland Sea on the same trip",
        intro: "The art islands off Takamatsu and the JR West passes that get you to the bridge at Kojima.",
        tours: [naoshimaTeshimaPrivateTour, jrOkayamaHiroshimaYamaguchiAreaPass, jrKansaiWideAreaPass],
      }}
      links={
        <p className={styles.bodyText}>
          Reaching Shikoku from Kansai or Hiroshima? The{" "}
          <Link href="/guides/transport/kansai-wide-area-pass" style={linkStyle}>Kansai WIDE Area Pass</Link>, the{" "}
          <Link href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={linkStyle}>Okayama-Hiroshima-Yamaguchi Area Pass</Link>,{" "}
          the <Link href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link>{" "}
          and the <Link href="/guides/transport/jr-west-all-area-pass" style={linkStyle}>JR West All Area Pass</Link>{" "}
          are the JR West options for the mainland side. For how regional passes compare with the national one, see
          the{" "}
          <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass guide</Link>, and for a longer
          route that can include Shikoku, the{" "}
          <Link href="/guides/attractions/japan-3-week-itinerary" style={linkStyle}>Japan 3 week itinerary</Link>.
          {" "}Before crossing at Kojima, the{" "}
          <Link href="/guides/attractions/betty-smith-jeans-making-experience" style={linkStyle}>Betty Smith jeans workshop</Link>{" "}
          and <Link href="/guides/attractions/okayama-castle-tickets" style={linkStyle}>Okayama Castle</Link> are on
          the way. In Kagawa, the <Link href="/guides/attractions/shikoku-aquarium-tickets" style={linkStyle}>Shikoku Aquarium</Link> in Utazu is ¥2,600 for adults, 9:00–18:00, closed 2–4 February 2027.
        </p>
      }
      faq={[
        {
          q: "How much is the All Shikoku Rail Pass now?",
          a: `¥15,000 for 3 days and ¥23,000 for 7 days; children aged 6 to 11 pay half (¥7,500 / ¥11,500). These are the prices for passes sold since 1 December 2026, the same outside and inside Japan. JR Shikoku pass page, checked ${CHECKED}.`,
        },
        {
          q: "Is the All Shikoku Rail Pass worth it?",
          a: "For three or more long rides in three days, yes: Takamatsu → Kochi → Takamatsu → Matsuyama costs ¥16,940 in fares and non-reserved charges against ¥15,000 for the pass. For one Takamatsu ⇄ Matsuyama return (¥12,320), single tickets are cheaper.",
        },
        {
          q: "Does the All Shikoku Rail Pass cover Okayama to Takamatsu?",
          a: "Only from Kojima. Okayama to Kojima needs a separate ticket; the full Okayama–Takamatsu fare is ¥1,660. JR West's Kansai WIDE Area Pass covers the whole run to Takamatsu.",
        },
        {
          q: "Are 4-day and 5-day passes still sold?",
          a: "No. Since 1 December 2026 JR Shikoku sells only 3-day and 7-day passes. Exchange orders for the old lengths issued by 30 November 2026 can be exchanged until 28 February 2027.",
        },
        {
          q: "Can I use the pass on the Matsuyama–Kochi bus?",
          a: "Not for free. Pass holders get the JR Shikoku Bus Nangoku Express between Matsuyama and Kochi for ¥3,000 instead of ¥4,000 by showing the pass at the JR bus ticket counter.",
        },
      ]}
      related={[
        { href: "/guides/transport/kansai-wide-area-pass", title: "JR Kansai WIDE Area Pass 2026: Price, Map & Is It Worth It?" },
        { href: "/guides/transport/okayama-hiroshima-yamaguchi-area-pass", title: "Okayama-Hiroshima-Yamaguchi Area Pass 2026: Price & Map" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR West All Area Pass" },
        { href: "/guides/transport/jr-pass-guide", title: "JR Pass Guide" },
      ]}
      banner={{
        title: "Four prefectures, one pass",
        desc: "Klook's QR version is activated on your phone — no exchange office needed.",
        label: "View the ALL SHIKOKU Rail Pass →",
      }}
    />
  );
}
