import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  bettySmithJeansMaking,
  kojimaBusDenimPass,
  jrOkayamaHiroshimaYamaguchiAreaPass,
  naoshimaTeshimaPrivateTour,
} from "../../../lib/klook-links-a35";
import { klookEsim, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";

// Same-day cards under the answer (no prices): the Kojima bus pass, the area rail pass and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Kojima bus",
    label: kojimaBusDenimPass.title,
    why: "The bus from JR Kojima Station to Jeans Museum Entrance takes about 20 minutes each way.",
    ctaLabel: "Check the Kojima bus pass →",
    url: kojimaBusDenimPass.url,
  },
  {
    kind: "Rail pass from Okayama",
    label: jrOkayamaHiroshimaYamaguchiAreaPass.title,
    why: "For a trip that goes on from Okayama to Hiroshima or Miyajima the same week.",
    ctaLabel: "Check the area pass →",
    url: jrOkayamaHiroshimaYamaguchiAreaPass.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The Kojima buses run about once an hour — check the timetable on your phone before you leave the museum.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

// Task jtk-20261129-A35 (day 3, run 28 Nov 2026). Every figure is from Betty Smith's
// own page for the experience, read by node fetch on 28 Nov 2026:
// betty.co.jp/village/make/ and /en/village/make/ (jeans-making experience, Okayama
// and Tokyo; OMIYAGE JEANS from 11,000 yen incl. tax, DENIM WORKS from 24,200 yen incl.
// tax after the 1 Sep 2026 revision; the price includes the jeans, leather patch,
// buttons, rivets, experience and instruction fees and tax; a 2,000 yen (2,200 incl.
// tax) experience fee is included since 1 Jun 2025; Tokyo offers DENIM WORKS only;
// choose 1 button and 6 rivets, hammered in on a foot press — wear sneakers; staff
// sew the label and hem with a Union Special chain stitch; take the jeans home the
// same day; booking up to the day before on the online calendar, same day by phone;
// hours Dec-Feb 9:30-17:00, Mar-Nov 9:00-18:00, weekday lunch break 12:00-13:00;
// closed over New Year; cards incl. Visa/Mastercard/JCB/Amex and IC cards). The
// Klook listing 50987 is the Okayama (Kurashiki) workshop. No Klook price is printed.
// C01 (23 Dec 2026, first title change): GSC 24 Nov–21 Dec landed on "betty smith jeans reservation" and
// "betty smith jeans osaka". Re-read by node fetch on 23 Dec: betty.co.jp/en/village/make/ (OMIYAGE JEANS
// ¥8,800 + ¥2,200 experience fee = from ¥11,000; DENIM WORKS ¥22,000 + ¥2,200 = from ¥24,200; booking calendar
// up to the day before, same day by phone 086-473-4460; reservation links for Okayama, Tokyo Ebisu (Japanese
// only) and TOKYO-GINZA "for foreigner"), /en/access/ (Museum & Village at 5-2-70 Kojima Shimonomachi,
// Kurashiki, Okayama; JR Kojima Station bus to "Jeans Museum Entrance" about 20 min). No Osaka store or
// workshop appears on the official site, so the page answers "from Osaka".
const ROUTE = "/guides/attractions/betty-smith-jeans-making-experience";
const CHECKED = checkedLabel("2026-12-23");
const OFFICIAL = "https://betty.co.jp/en/village/make/";
const ACCESS = "https://betty.co.jp/en/access/";
const TITLE = "Betty Smith Jeans Making 2026: ¥11,000, Booking & From Osaka";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function BettySmithJeansMakingPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Betty Smith Jeans Making"
      title={TITLE}
      description="Betty Smith jeans making 2026: from ¥11,000 (OMIYAGE JEANS) or ¥24,200, taken home the same day. No Osaka workshop: booking Kojima, Okayama, from Osaka."
      h1={<>Betty Smith Jeans Making 2026: ¥11,000, Booking &amp; From Osaka <br />(Kojima, Okayama)</>}
      subtitle="Betty Smith in Kurashiki, Okayama: choose a pair, hammer in your own buttons and rivets, and leave wearing them."
      badges={[`Checked ${CHECKED}`, "From ¥11,000", "Okayama"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Kojima? What else to book for the day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Betty Smith&apos;s jeans-making experience costs <strong>from ¥11,000 with OMIYAGE JEANS</strong> or{" "}
            <strong>from ¥24,200 with DENIM WORKS</strong> (tax and the ¥2,200 experience fee included), and you{" "}
            <strong>take the jeans home the same day</strong>. There is <strong>no Betty Smith workshop in Osaka</strong>:
            the head office, Jeans Museum and workshop are in Kojima, Kurashiki (Okayama), so from Osaka you take the
            shinkansen to Okayama, the JR line to Kojima Station and the bus to &ldquo;Jeans Museum Entrance&rdquo;
            (about 20 minutes). In Tokyo, the Ginza store takes bookings from overseas visitors (DENIM WORKS only).
          </p>
          <p className={styles.bodyText}>
            Book on Betty Smith&apos;s online calendar up to the day before, or by phone (086-473-4460) on the day. The
            workshop is open <strong>9:30–17:00 from December to February</strong> and 9:00–18:00 from March to November
            (weekday lunch break 12:00–13:00), closed over New Year. Klook sells the Okayama experience too. Betty Smith,
            checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: bettySmithJeansMaking.url, label: "Check the jeans-making experience on Klook →" }}
      stats={[
        { label: "OMIYAGE JEANS", value: "from ¥11,000" },
        { label: "DENIM WORKS", value: "from ¥24,200" },
        { label: "Winter hours (Dec–Feb)", value: "9:30–17:00" },
        { label: "Take home", value: "Same day" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> OMIYAGE JEANS is the try-it version; DENIM WORKS is Betty Smith&apos;s own
          adult denim line. Either way you leave with finished jeans, so it fits as one stop on an Okayama or
          Kurashiki day.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much does the jeans-making experience cost?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Prices are per pair, tax included. The Tokyo workshop offers DENIM WORKS only.
            </p>
          ),
          table: {
            head: ["Jeans", "Price (incl. tax)", "Includes"],
            rows: [
              ["OMIYAGE JEANS", "from ¥11,000", "Jeans, leather patch, button, rivets, experience and instruction"],
              ["DENIM WORKS", "from ¥24,200", "The same, with Betty Smith's adult denim line"],
            ],
            note: (
              <>
                Betty Smith jeans-making page, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                A ¥2,200 experience fee is included in each price. Klook sells the experience at its own price.
              </>
            ),
          },
          ctas: [{ href: bettySmithJeansMaking.url, label: "Book the jeans-making experience on Klook →" }],
        },
        {
          label: "How it works",
          title: "What do you do at the jeans-making experience?",
          body: null,
          table: {
            head: ["Step", "Detail"],
            rows: [
              ["1. Try on", "Choose from men's (unisex) straight and slim styles or women's slim, bootcut, wide and skirt styles"],
              ["2. Choose parts", "One button and six rivets, plus a leather label"],
              ["3. Hammer them in", "On a foot-operated press — wear sneakers; staff help children"],
              ["4. Finish", "Staff sew on the label and hem with a Union Special chain stitch"],
              ["5. Take home", "The same day; visit the Jeans Museum or the shop while you wait"],
            ],
            note: <>Betty Smith jeans-making page, checked {CHECKED}.</>,
          },
        },
        {
          label: "Booking",
          title: "How Do You Make a Betty Smith Jeans Reservation?",
          body: (
            <p className={styles.bodyText}>
              <strong>Book on the reservation calendar on Betty Smith&apos;s jeans-making page up to the day before, or
              call 086-473-4460 for the same day</strong>; the English page links a separate form for overseas visitors
              at the Tokyo Ginza store.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official booking page</a> ·{" "}
              <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>Access</a> (checked {CHECKED}). Payment by major cards (Visa, Mastercard, JCB, American Express, Diners Club, Discover,
              UnionPay) or IC cards such as Suica and ICOCA. Klook&apos;s listing is for the Okayama workshop.
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Okayama and the Seto Inland Sea",
        intro: "Kojima is in Kurashiki, Okayama. These are the other bookings for the area.",
        tours: [kojimaBusDenimPass, jrOkayamaHiroshimaYamaguchiAreaPass, naoshimaTeshimaPrivateTour],
      }}
      links={
        <p className={styles.bodyText}>
          Okayama sits on the shinkansen between Osaka and Hiroshima: see the{" "}
          <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={linkStyle}>Osaka to Hiroshima shinkansen guide</Link>,
          the{" "}
          <Link href="/guides/attractions/hiroshima-2-day-itinerary" style={linkStyle}>Hiroshima 2 day itinerary</Link>{" "}
          and the passes that cover the line —{" "}
          <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>Kansai-Hiroshima Area Pass</Link>,{" "}
          <Link href="/guides/transport/sanyo-sanin-area-pass" style={linkStyle}>Sanyo-San&apos;in Area Pass</Link> and{" "}
          <Link href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={linkStyle}>Okayama-Hiroshima-Yamaguchi Area Pass</Link>.
          {" "}Kojima is also where the{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" style={linkStyle}>ALL SHIKOKU Rail Pass</Link>{" "}
          begins: from Kojima Station south across the Seto-Ohashi bridge, ¥15,000 for 3 days.
          {" "}Back in Okayama city, <Link href="/guides/attractions/okayama-castle-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Okayama Castle</Link> is ¥500 for adults, 9:00–17:30.
        </p>
      }
      faq={[
        {
          q: "How much is the Betty Smith jeans-making experience?",
          a: `From ¥11,000 with OMIYAGE JEANS or from ¥24,200 with DENIM WORKS, tax and the experience fee included. Betty Smith, checked ${CHECKED}.`,
        },
        {
          q: "Can I take the jeans home the same day?",
          a: "Yes. Staff hem the jeans and sew on the label while you wait, and you take them home that day.",
        },
        {
          q: "What are the opening hours?",
          a: "9:30–17:00 from December to February and 9:00–18:00 from March to November, with a 12:00–13:00 lunch break on weekdays. Closed over New Year.",
        },
        {
          q: "Do I need to book?",
          a: "Bookings are taken online up to the day before; on the day, call the workshop. Klook also sells the Okayama experience.",
        },
        {
          q: "Is there a Betty Smith jeans-making experience in Osaka?",
          a: `No. Betty Smith's official site lists the workshop at its Museum & Village in Kojima, Kurashiki (Okayama) and in Tokyo, not Osaka. From Osaka, take the shinkansen to Okayama, the JR line to Kojima Station, then the bus to "Jeans Museum Entrance" (about 20 minutes). Checked ${CHECKED}.`,
        },
        {
          q: "Is there a jeans-making experience in Tokyo?",
          a: "Yes, Betty Smith also runs it in Tokyo, with DENIM WORKS jeans only; the Ginza store has a booking form for overseas visitors.",
        },
      ]}
      related={[
        { href: "/guides/transport/okayama-hiroshima-yamaguchi-area-pass", title: "Okayama-Hiroshima-Yamaguchi Area Pass" },
        { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "Hiroshima 2 Day Itinerary" },
        { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "Osaka to Hiroshima Shinkansen" },
        { href: "/guides/transport/sanyo-sanin-area-pass", title: "Sanyo-San'in Area Pass" },
      ]}
      banner={{
        title: "Make your own jeans in Kojima",
        desc: "Choose the parts, hammer the rivets, take them home the same day.",
        label: "View the jeans-making experience →",
      }}
    />
  );
}
