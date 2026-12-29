import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import { STAY22_OSAKA_MAPS } from "../../../lib/stay22";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import Stay22Map from "../../../components/Stay22Map";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hotelKeihanUniversalTowerKlook,
  hotelKintetsuUniversalCityKlook,
  hotelUniversalPortKlook,
  hotelUniversalPortVitaKlook,
  kansaiAirportLimousineBus,
  luggageDeliveryCards,
  parkFrontHotelUsjKlook,
  usjExpressPassUrl,
  usjHotelsTripPrep,
  usjAfterParkPrep,
  usjStayAreas,
  usjStudioPassUrl,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom } from "../../../components/EsimCta";

/**
 * USJ hotels: the Official Hotels at Universal City against a Namba or Umeda base.
 * Added 13 Nov 2026 (task-jtk-20261113-02).
 *
 * Next to its neighbours: usj-tickets-express-pass answers "which ticket";
 * where-to-stay-in-osaka answers "which Osaka area"; this page answers "which hotel
 * by the gates, and is it worth it over Namba or Umeda".
 *
 * Official reads on 13 Nov 2026:
 *   usj.co.jp/web/ja/jp/tour-hotel/partner-hotel   (content JSON, JA rev. 2026-08-28)
 *       Official Hotels: Universal Port Vita, Oriental Hotel Universal City, Universal
 *       Port, Kintetsu Universal City, Keihan Universal Tower, The Singulari, The Park
 *       Front ("located right outside the main gate ... closest to the park");
 *       8 Alliance and 8 Associate hotels
 *   usj.co.jp .../partner-hotel/benefit             (rev. 2026-02-04) Official Hotels:
 *       wait-time info, 1-Day Studio Pass and Express Pass sales, Studio Pass upgrade;
 *       no early or guaranteed entry for any tier
 *   parkfront-hotel.com/faq/   Early Park Inn is a travel-agency plan perk; Studio Passes
 *       sold at full price; phone bookings 1 year ahead, online 6 months ahead
 *   parkfront-hotel.com/access/                     station 1 min on foot
 *   universalport.orixhotelsandresorts.com          Port: park ~4 min, station ~3 min;
 *       Vita: park ~4 min, station ~2 min; bookings up to 1 year ahead
 *   miyakohotels.ne.jp/hotel-kintetsu/access/       park 1 min, JR station ~2 min
 *   hotelkeihan.co.jp/tower/access/                 USJ 2 min on foot
 *   candeohotels.com/ja/singulari/access/           connected to JR Universal City Station
 *   universalcity.oriental-hotels.com/access/       station ~1 min, USJ ~1 min
 *   usj.co.jp/web/en/us/access/train                Osaka/Umeda ~11 min; Osaka-Namba ~13
 *       min (Hanshin to Nishikujo + JR Yumesaki); JR-Namba ~15 min; Kansai Airport ~65 min
 *   kate.co.jp/timetable/detail/NU (page 2026-11-09) KIX T1 ⇄ USJ 50–70 min, ¥1,800 adult,
 *       ¥900 child, return ¥3,300 (14 days); no reservations, first come first served
 *
 *
 * Re-read on 15 Dec 2026 (task-jtk-20261215-R04, "usj hotel / usj hotels"):
 *   usj.co.jp/web/en/us/tour-hotel/partner-hotel (rendered in Playwright) the same seven
 *       Official Hotels; Associate Hotels are eight bay / Osaka / Kobe hotels (Art Hotel
 *       Osaka Bay Tower … Hotel Hewitt Koshien). Liber Hotel is in neither list.
 *   .../partner-hotel/benefit  Official Hotels: wait-time info, Studio Pass and Express Pass
 *       sales, Studio Pass upgrade; themed rooms Kintetsu + Port; themed designs Port + Vita;
 *       Universal Studios Store Kintetsu + Port. No early entry, no Super Nintendo World entry.
 *   usj.co.jp timed-entry page (search index; also usj-tickets-express-pass) area entry is
 *       via certain Express Passes, select travel agencies, or the official app in the park.
 *   universalport.orixhotelsandresorts.com/facility/merit  "the only Minion Rooms in Japan
 *       (3 types)": Gru's Mansion, Agnes and her sisters' room, Super Silly Fun Land.
 *   miyakohotels.ne.jp/hotel-kintetsu/concept_floor/  Universal Sesame Street design floor
 *   hotelkeihan.co.jp/tower/  Curious George Room; /skyspa/ 31st-floor natural hot spring,
 *       guests only, ¥2,000 adult / ¥1,000 child (3–12) per stay plus bathing tax
 *   candeohotels.com/ja/singulari/skyspa/  open-air bath and sauna, guests only, 15:00–11:00
 *   Park Front, Oriental, Port / Vita facility pages: no large bath listed
 *
 * Re-read on 29 Dec 2026 (task-jtk-20261229-R03, "usj hotel"):
 *   usj.co.jp/web/en/us/tour-hotel/partner-hotel (Playwright, each tab) 7 Official, 8 Alliance
 *       (OMO7 Osaka … RIHGA Royal Hotel Osaka), 8 Associate (Art Hotel Osaka Bay Tower … Hotel
 *       Hewitt Koshien) and Other Partner Hotels in Osaka, Hyogo, Kyoto, Nara, Shiga, Wakayama.
 *   .../partner-hotel/benefit (aria-labels per cell): Official = wait-time info, 1-Day Studio
 *       Pass sales, Studio Pass Upgrade Bonus, Express Pass sales; Alliance = 1-Day Studio Pass
 *       sales only, plus a direct shuttle bus at OMO7 and RIHGA Royal. Associate is not in it.
 *   parkfront-hotel.com/faq/  "徒歩で1分未満、当ホテルの目の前にメインゲート"; /access/ station 1 min
 *   universalport.orixhotelsandresorts.com  Port park ~4 / station ~3; Vita park ~4 / station ~2
 *   miyakohotels.ne.jp/hotel-kintetsu/access/ park 1 min; hotelkeihan.co.jp/tower/access/ 2 min;
 *   universalcity.oriental-hotels.com/access/ park ~1, station ~1; candeohotels.com singulari
 *       station-connected (no park time)
 *   Room prices: trip.com Osaka list, USJ area filter, 2 adults 1 room, total incl. taxes, for
 *       Wed 20 Jan and Sat 23 Jan 2027, read 29 Dec 2026. Not official rates; labelled as Trip.com's.
 *
 * Not printed: JR, Hanshin and Metro fares (not read on the operators' sites today),
 * booking windows for the hotels that do not publish one, any Klook price.
 */

const ROUTE = "/guides/attractions/usj-hotels";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const OWN = checkedLabel("2026-11-13");
const CHECKED = "2026-12-15";
/** USJ partner-hotel tiers, benefit table, walking times and Trip.com prices re-read (R03). */
const TODAY = "2026-12-29";
/** Trip.com price dates for the room-price columns (read 29 Dec 2026). */
const WEEKDAY = "Wed 20 Jan 2027";
const SATURDAY = "Sat 23 Jan 2027";
const SLUG = "usj-hotels";
const TRIPCOM_OSAKA = tripcomHotelListUrl("osaka", SLUG);
const AGODA_OSAKA = agodaCityUrl("osaka", "en", SLUG);

type HotelRow = {
  hotel: string;
  park: string;
  station: string;
  /** Trip.com, room for 2 adults, 1 night, total incl. taxes: WEEKDAY / SATURDAY. */
  weekday: string;
  saturday: string;
  theme: string;
  bath: string;
  href?: string;
};

/** Table 1: the seven Official Hotels, closest first. The conclusion row is rendered above them. */
const hotelRows: HotelRow[] = [
  {
    hotel: "The Park Front Hotel at Universal Studios Japan",
    park: "Under 1 min — the main gate is in front of the hotel",
    station: "1 min",
    weekday: "¥18,039",
    saturday: "¥31,672",
    theme: "No character rooms; rooms styled by decade (1900s to 20X0s)",
    bath: "None listed",
    href: parkFrontHotelUsjKlook.url,
  },
  {
    hotel: "Hotel Kintetsu Universal City",
    park: "1 min",
    station: "About 2 min",
    weekday: "¥10,513",
    saturday: "¥34,572",
    theme: "Universal Sesame Street design floor; Universal Studios Store in the hotel",
    bath: "None listed",
    href: hotelKintetsuUniversalCityKlook.url,
  },
  {
    hotel: "Oriental Hotel Universal City",
    park: "About 1 min",
    station: "About 1 min",
    weekday: "¥12,415",
    saturday: "¥30,152",
    theme: "None",
    bath: "None listed",
  },
  {
    hotel: "Hotel Keihan Universal Tower",
    park: "2 min",
    station: "“A short walk” (no minutes given)",
    weekday: "¥19,305",
    saturday: "¥36,374",
    theme: "Curious George Room",
    bath: "31st-floor natural hot spring, guests only: ¥2,000 adult, ¥1,000 child (3–12) per stay",
    href: hotelKeihanUniversalTowerKlook.url,
  },
  {
    hotel: "The Singulari Hotel & Skyspa at USJ",
    park: "No walking time published",
    station: "Connected to the station",
    weekday: "¥11,931",
    saturday: "¥27,060",
    theme: "None",
    bath: "Sky Spa: rooftop open-air bath and sauna, guests only, 15:00–11:00",
  },
  {
    hotel: "Hotel Universal Port",
    park: "About 4 min",
    station: "About 3 min",
    weekday: "¥11,004",
    saturday: "¥28,702",
    theme: "Minion Rooms (3 types, the only ones in Japan); Universal Studios Store in the hotel",
    bath: "None listed",
    href: hotelUniversalPortKlook.url,
  },
  {
    hotel: "Hotel Universal Port Vita",
    park: "About 4 min",
    station: "About 2 min",
    weekday: "¥9,373",
    saturday: "¥31,617",
    theme: "Themed design (Minions at the entrance); concept rooms",
    bath: "None listed",
    href: hotelUniversalPortVitaKlook.url,
  },
];

/** Table: USJ's partner-hotel tiers, from the partner-hotel page and its benefit table (29 Dec 2026). */
const tierRows = [
  {
    tier: "Official Hotels (7)",
    where: "Universal City, 1–4 min on foot from the gates",
    perks: "Wait-time info in the hotel, 1-Day Studio Pass and Express Pass sales, Studio Pass Upgrade Bonus",
    hotels: "The seven in the table above",
  },
  {
    tier: "Alliance Hotels (8)",
    where: "Central Osaka — Namba, Shinsaibashi, Tennoji, Nakanoshima, by Osaka Castle",
    perks: "1-Day Studio Pass sales only; a direct shuttle bus to the park at OMO7 Osaka and RIHGA Royal Hotel Osaka",
    hotels:
      "OMO7 Osaka by Hoshino Resorts, Osaka Marriott Miyako, Sheraton Miyako Osaka, Centara Grand Osaka, Imperial Hotel Osaka, Hotel Nikko Osaka, Hotel New Otani Osaka, RIHGA Royal Hotel Osaka",
  },
  {
    tier: "Associate Hotels (8)",
    where: "Osaka Bay, Umeda, Namba, Kobe and Koshien",
    perks: "Not in USJ's benefits table; USJ's page lists a shuttle bus at Quintessa Osaka Bay (3 a day) and a bus service at Kobe Bay Sheraton",
    hotels:
      "Art Hotel Osaka Bay Tower, Candeo Hotels Osaka Namba, Quintessa Osaka Bay, Grand Prince Hotel Osaka Bay, Hotel Granvia Osaka, Hotel Seagull Tempozan, Kobe Bay Sheraton, Hotel Hewitt Koshien",
  },
  {
    tier: "Other Partner Hotels",
    where: "Osaka, Hyogo, Kyoto, Nara, Shiga and Wakayama",
    perks: "Not in USJ's benefits table",
    hotels: "Chains such as Hotel Mystays, Miyako City, RIHGA Place and Hotel Granvia Kyoto",
  },
];

/** Table 2: Universal City vs Umeda vs Namba. */
const areaRows = [
  {
    area: "Universal City (Official Hotels)",
    route: "On foot",
    time: "1–4 min to the gates",
    best: "Being at the gates for opening; kids; a two-day park visit",
  },
  {
    area: "Umeda / Osaka Station",
    route: "JR to Universal City, direct or changing at Nishikujo",
    time: "About 11 min",
    best: "JR day trips to Kyoto, Kobe or Himeji; the shinkansen at Shin-Osaka",
  },
  {
    area: "Namba (Osaka-Namba)",
    route: "Hanshin Namba Line to Nishikujo (about 8 min), then JR Yumesaki Line (about 5 min)",
    time: "About 13 min",
    best: "Food and nightlife; the Nankai train to Kansai Airport",
  },
  {
    area: "JR Namba",
    route: "JR via Imamiya and Nishikujo",
    time: "About 15 min",
    best: "A JR-side Namba hotel",
  },
  {
    area: "Kansai Airport",
    route: "Limousine bus to USJ / JR via Nishikujo",
    time: "About 50–70 min by bus; about 65 min by train",
    best: "Arrival or departure day at the park",
  },
];

/** Table 3: when to book. */
const bookingRows = [
  {
    what: "Hotel Universal Port / Vita",
    opens: "Up to one year ahead, at all times",
    source: "universalport.orixhotelsandresorts.com",
  },
  {
    what: "The Park Front Hotel",
    opens: "Phone: one year ahead. Online: six months ahead",
    source: "parkfront-hotel.com/faq/",
  },
  {
    what: "Other Official Hotels",
    opens: "Not published on their sites; check each hotel or Klook for your date",
    source: "—",
  },
  {
    what: "Studio Pass and Express Pass",
    opens: "Priced by date; Express Pass is limited per day",
    source: "usj.co.jp (see our tickets guide)",
  },
];

/** Five questions, matching the question H2s on the page (15 Dec 2026). */
const faqItems = [
  {
    q: "What are the official Universal Studios Japan hotels?",
    a: `Seven, on USJ's partner-hotel page (read ${TODAY}): The Park Front Hotel, Hotel Kintetsu Universal City, Oriental Hotel Universal City, Hotel Keihan Universal Tower, The Singulari Hotel & Skyspa, Hotel Universal Port and Hotel Universal Port Vita. All are around JR Universal City Station in Osaka, 1 to 4 minutes on foot from the gates. USJ also lists 8 Alliance Hotels in central Osaka and 8 Associate Hotels around Osaka Bay, Osaka and Kobe; those are a train or bus ride away, and Alliance Hotels get only 1-Day Studio Pass sales from USJ's perk list. Liber Hotel is on none of these lists.`,
  },
  {
    q: "Which USJ hotel is closest to the park?",
    a: `The Park Front Hotel at Universal Studios Japan — its own FAQ puts the main gate under 1 minute on foot, directly in front of the hotel, and USJ calls it the closest to the park. Hotel Kintetsu Universal City and Oriental Hotel Universal City each give about 1 minute. On Trip.com (read ${TODAY}) a room for two at The Park Front Hotel was ¥18,039 for ${WEEKDAY} and ¥31,672 for ${SATURDAY}, taxes included.`,
  },
  {
    q: "Does a USJ hotel get you into Super Nintendo World?",
    a: "No. USJ's Official Hotel benefits are wait-time information, Studio Pass and Express Pass sales and a Studio Pass upgrade — no early entry and no area entry. Super Nintendo World entry comes from an Area Timed Entry Ticket in USJ's official app inside the park, an Express Pass that includes the area, or a travel-agency plan that includes it.",
  },
  {
    q: "Which USJ hotel has Minion rooms?",
    a: "Hotel Universal Port — its site calls them the only Minion Rooms in Japan, in three types (Gru's Mansion, Agnes and her sisters' room, and Super Silly Fun Land). Hotel Keihan Universal Tower has a Curious George Room and Hotel Kintetsu Universal City a Sesame Street design floor.",
  },
  {
    q: "Is it better to stay at USJ or in Namba?",
    a: "At USJ for the park days, in Namba for the rest of Osaka. From Osaka-Namba, USJ is about 13 minutes via Nishikujo; from Universal City hotels the gates are 1 to 4 minutes on foot. With one park day, Namba or Umeda is usually enough; with two, or with small children, Universal City saves the most.",
  },
];

const TITLE = "USJ Hotels Osaka: 7 Official Universal Studios Japan Hotels";
const DESCRIPTION =
  "USJ hotels in Osaka: 7 official Universal Studios Japan hotels, 1–4 min from the gate. Minion rooms, hot-spring baths, and Super Nintendo World entry.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function UsjHotelsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow" />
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
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 4, name: "USJ Hotels", item: URL },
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
          <span className={styles.breadCurrent}>USJ Hotels</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            USJ Hotels in Osaka (2026): <br />7 Official Universal Studios Japan Hotels, Closest First
          </h1>
          <p className={styles.heroSubtitle}>
            The closest USJ hotel is The Park Front Hotel: the main gate is under 1 minute on foot, in front of the
            hotel. All seven Official Hotels are 1–4 minutes from the gates, and a room for two on a January weeknight
            ran ¥9,373–¥19,305 on Trip.com (Saturday ¥27,060–¥36,374), taxes included, read {TODAY}. This is Universal
            Studios Japan in Osaka, not USJ in Subang Jaya, Malaysia.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Walking times from each hotel's site", "USJ's own perk list", "Minion, Sesame & George rooms"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Closest</p>
                <p className={styles.verdictStatValue}>The Park Front Hotel</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Official hotels to the gates</p>
                <p className={styles.verdictStatValue}>1–4 min on foot</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Room for 2, weeknight (Trip.com)</p>
                <p className={styles.verdictStatValue}>From ¥9,373</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Super Nintendo World</p>
                <p className={styles.verdictStatValue}>Not a hotel perk</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              Universal Studios Japan in Osaka has <strong>7 Official Hotels</strong>, all at JR Universal City
              Station: the closest, <strong>The Park Front Hotel</strong>, is under 1 minute from the main gate, Hotel
              Kintetsu Universal City and Oriental Hotel Universal City are about <strong>1 minute</strong> on foot, and
              the farthest, Hotel Universal Port and Vita, about <strong>4 minutes</strong>. The cheapest of the seven
              on Trip.com for {WEEKDAY} was Hotel Universal Port Vita at <strong>¥9,373</strong> for two, taxes
              included. Staying at any of these{" "}
              <strong>USJ hotels</strong> does <strong>not</strong> get you into Super Nintendo World — area entry is a
              separate Area Timed Entry Ticket in USJ&apos;s app or an Express Pass that includes it. To spend less,
              stay in <strong>Umeda</strong> (about <strong>11 minutes</strong> by JR) or <strong>Namba</strong> (about{" "}
              <strong>13 minutes</strong>). Read on USJ&apos;s and each hotel&apos;s official sites, {TODAY}.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Only one day at the park? Our guide to{" "}
              <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>{" "}
              compares Namba, Umeda, Shinsaibashi and Tennoji for the rest of the trip.
            </p>
            {/* One primary CTA above the first H2 (29 Dec 2026, R03). The trip-prep block moved under the
                airport section and the top eSIM line was dropped (EsimCtaBottom stays before the FAQ). */}
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={usjStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Hotels Near USJ on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Hotels */}
        <section className={styles.comparisonSection} id="official-hotels">
          <span className={styles.sectionLabel}>Official hotels</span>
          <h2 className={styles.sectionTitle}>What Are the Official Universal Studios Japan Hotels?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Seven hotels at Universal City, all within about 4 minutes of the gates: The Park Front Hotel, Hotel
            Kintetsu Universal City, Oriental Hotel Universal City, Hotel Keihan Universal Tower, The Singulari, Hotel
            Universal Port and Hotel Universal Port Vita. With distance this close, the choice is room type, bath and
            price. The table gives each hotel&apos;s own walking time to the gates and the lowest room for two adults
            on Trip.com for one weeknight and one Saturday, taxes included.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Hotel", "To the park gate (on foot)", "To Universal City Station", `Room for 2, ${WEEKDAY}`, `Room for 2, ${SATURDAY}`, "Character / theme rooms", "Large bath", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={thStyle}>Which to pick</td>
                    <td style={thStyle} colSpan={7}>
                      <strong>Families and Minion fans:</strong> Hotel Universal Port (Minion Rooms).{" "}
                      <strong>Closest to the main gate:</strong> The Park Front Hotel.{" "}
                      <strong>A bath after the park:</strong> Hotel Keihan Universal Tower or The Singulari.{" "}
                      <strong>Lowest weeknight rate of the seven:</strong> Hotel Universal Port Vita; on a Saturday, The
                      Singulari. Cheaper still: Namba, about 13 minutes away.
                    </td>
                  </tr>
                  {hotelRows.map((row) => (
                    <tr key={row.hotel}>
                      <td className={styles.tdProvider} style={thStyle}>{row.hotel}</td>
                      <td style={thStyle}>{row.park}</td>
                      <td style={thStyle}>{row.station}</td>
                      <td style={thStyle}>{row.weekday}</td>
                      <td style={thStyle}>{row.saturday}</td>
                      <td style={thStyle}>{row.theme}</td>
                      <td style={thStyle}>{row.bath}</td>
                      <td style={thStyle}>
                        <KlookLink href={row.href ?? usjStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.href ? "Klook →" : "Hotel search →"}
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {TODAY}. Hotel list, tiers and perks:{" "}
            <a href="https://www.usj.co.jp/web/en/us/tour-hotel/partner-hotel" target="_blank" rel="noopener">usj.co.jp/web/en/us/tour-hotel/partner-hotel</a>{" "}
            and its{" "}
            <a href="https://www.usj.co.jp/web/en/us/tour-hotel/partner-hotel/benefit" target="_blank" rel="noopener">benefits table</a>.
            Rooms and baths:{" "}
            <a href="https://universalport.orixhotelsandresorts.com/facility/merit/" target="_blank" rel="noopener">universalport.orixhotelsandresorts.com</a>,{" "}
            <a href="https://www.miyakohotels.ne.jp/hotel-kintetsu/concept_floor/" target="_blank" rel="noopener">miyakohotels.ne.jp</a>,{" "}
            <a href="https://www.hotelkeihan.co.jp/tower/skyspa/" target="_blank" rel="noopener">hotelkeihan.co.jp</a>,{" "}
            <a href="https://www.candeohotels.com/ja/singulari/skyspa/" target="_blank" rel="noopener">candeohotels.com</a>,{" "}
            <a href="https://parkfront-hotel.com/stay/" target="_blank" rel="noopener">parkfront-hotel.com</a> and{" "}
            <a href="https://universalcity.oriental-hotels.com/guestrooms/" target="_blank" rel="noopener">universalcity.oriental-hotels.com</a>.
            Walking times from each hotel&apos;s own access or FAQ page (The Park Front Hotel:{" "}
            <a href="https://parkfront-hotel.com/faq/" target="_blank" rel="noopener">parkfront-hotel.com/faq/</a>), read {TODAY}.
            Room prices are Trip.com&apos;s, not the hotels&apos; own rates: the lowest bookable room for 2 adults, 1
            night, total with taxes and fees, in Trip.com&apos;s Osaka list filtered to Universal Studios Japan, read{" "}
            {TODAY}; they change daily and by room type. &quot;None listed&quot; means the hotel&apos;s facility pages
            show no large bath. Liber Hotel at Universal Studios Japan, which some lists include, is on none of
            USJ&apos;s partner-hotel lists.
          </p>
          {/* Booking buttons directly under the table (15 Dec 2026, R04): Klook hotels 6.5% first,
              Trip.com and Agoda beside it, the Stay22 map of Universal City below. */}
          <div data-placement="usj-hotels-table" data-product-type="hotel" style={{ marginTop: "1rem" }}>
            <div className={styles.pickCtaRow}>
              <KlookLink href={usjStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check USJ hotels on Klook →
              </KlookLink>
              <a href={TRIPCOM_OSAKA} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Osaka hotels on Trip.com →
              </a>
              <a href={AGODA_OSAKA} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Osaka hotels on Agoda →
              </a>
            </div>
            <p className={styles.bodyText} style={noteStyle}>
              Prices and availability are each site&apos;s own and change by date. On Trip.com and Agoda, search
              &quot;Universal City&quot; inside the Osaka list for the official hotels.
            </p>
            <Stay22Map address="Universal City, Osaka, Japan" label="Universal Studios Japan" />
          </div>
        </section>

        {/* Official vs Alliance vs Associate (29 Dec 2026, R03) */}
        <section className={styles.comparisonSection} id="official-vs-alliance">
          <span className={styles.sectionLabel}>Hotel tiers</span>
          <h2 className={styles.sectionTitle}>What Is the Difference Between USJ Official, Alliance and Associate Hotels?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Distance and perks. Only the seven Official Hotels are at the gates, and only they get USJ&apos;s full perk
            list: wait-time information in the hotel, Studio Pass and Express Pass sales, and the Studio Pass Upgrade
            Bonus. The eight Alliance Hotels are in central Osaka and get 1-Day Studio Pass sales only; USJ recommends
            them, and the Associate Hotels, for a trip that mixes the park with Osaka and Kansai sightseeing. No tier
            includes early entry or Super Nintendo World entry.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tier", "Where", "Perks on USJ's list", "Hotels"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tierRows.map((row) => (
                    <tr key={row.tier}>
                      <td className={styles.tdProvider} style={thStyle}>{row.tier}</td>
                      <td style={thStyle}>{row.where}</td>
                      <td style={thStyle}>{row.perks}</td>
                      <td style={thStyle}>{row.hotels}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {TODAY}, on{" "}
            <a href="https://www.usj.co.jp/web/en/us/tour-hotel/partner-hotel" target="_blank" rel="noopener">usj.co.jp/web/en/us/tour-hotel/partner-hotel</a>{" "}
            (each tab) and the{" "}
            <a href="https://www.usj.co.jp/web/en/us/tour-hotel/partner-hotel/benefit" target="_blank" rel="noopener">benefits table</a>,
            which compares Official and Alliance Hotels only. From central Osaka the park is about 11 minutes by JR
            from Osaka Station and about 13 from Osaka-Namba — the comparison is further down.
          </p>
        </section>

        {/* Super Nintendo World */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Super Nintendo World</span>
          <h2 className={styles.sectionTitle}>Does a USJ Hotel Get You Into Super Nintendo World?</h2>
          <p className={styles.bodyText}>
            No. USJ&apos;s benefits table for Official Hotels lists attraction wait-time information, 1-Day Studio
            Pass and Express Pass sales and a Studio Pass upgrade — nothing for Super Nintendo World. USJ&apos;s own
            timed-entry page gives the routes into the area: an Express Pass variant that includes it, a plan from a
            select travel agency, or an Area Timed Entry Ticket taken in the official USJ app once you are inside the
            park (the app has been required for it since 5 January 2026). What the hotel room does buy you is the
            walk: you can be at the gates at opening, which is when app slots are easiest to get. Read on{" "}
            <a href="https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket" target="_blank" rel="noopener">usj.co.jp</a>, {CHECKED}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={usjStudioPassUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              USJ Studio Pass on Klook →
            </KlookLink>
            <KlookLink href={usjExpressPassUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Express Pass on Klook →
            </KlookLink>
          </div>
          <KlookSameDayCards
            heading="Book for the same Osaka trip"
            cards={usjAfterParkPrep}
            adPlacement="usj-after-park"
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Which pass and which Express Pass you need — and which variants include Super Nintendo World — is in our{" "}
            <Link href="/guides/attractions/usj-tickets-express-pass">Universal Studios Japan Express Pass guide</Link>.
          </p>
        </section>

        {/* Early entry */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Perks</span>
          <h2 className={styles.sectionTitle}>Do USJ Official Hotels Get Early Entry?</h2>
          <p className={styles.bodyText}>
            No — not as a hotel perk. USJ&apos;s benefits table lists no early or guaranteed entry for any hotel tier.
            The Park Front Hotel&apos;s FAQ says Early Park Inn is a travel-agency benefit, available only on agency
            plans that include it, and that it sells Studio Passes at the regular price. Read on{" "}
            <a href="https://parkfront-hotel.com/faq/" target="_blank" rel="noopener">parkfront-hotel.com</a>, {OWN}.
          </p>
        </section>

        {/* Minion rooms */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Theme rooms</span>
          <h2 className={styles.sectionTitle}>Which USJ Hotel Has Minion Rooms?</h2>
          <p className={styles.bodyText}>
            Hotel Universal Port. Its site calls them the only Minion Rooms in Japan, in three types: Gru&apos;s
            Mansion, Agnes and her sisters&apos; room, and Super Silly Fun Land; the hotel also has concept rooms and a
            Universal Studios Store in the building. The other character rooms are a Curious George Room at Hotel
            Keihan Universal Tower and a Universal Sesame Street design floor at Hotel Kintetsu Universal City. Hotel
            Universal Port Vita has Minions greeting guests at the entrance but no Minion Rooms. Read {CHECKED} on{" "}
            <a href="https://universalport.orixhotelsandresorts.com/facility/merit/" target="_blank" rel="noopener">universalport.orixhotelsandresorts.com</a>,{" "}
            <a href="https://www.hotelkeihan.co.jp/tower/" target="_blank" rel="noopener">hotelkeihan.co.jp</a> and{" "}
            <a href="https://www.miyakohotels.ne.jp/hotel-kintetsu/concept_floor/" target="_blank" rel="noopener">miyakohotels.ne.jp</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hotelUniversalPortKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotel Universal Port on Klook →
            </KlookLink>
            <KlookLink href={hotelKeihanUniversalTowerKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotel Keihan Universal Tower on Klook →
            </KlookLink>
          </div>
        </section>

        {/* USJ vs Namba */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hotels near Universal Studios Japan</span>
          <h2 className={styles.sectionTitle}>Is It Better to Stay at USJ or in Namba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            At USJ if the park is one of your main days or you have small children; Namba or Umeda if it is one day
            of a wider Osaka trip. The ride is short either way — about 11 minutes from Osaka Station and 13 from
            Osaka-Namba.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Base", "Route to USJ", "Time", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={thStyle}>{row.area}</td>
                      <td style={thStyle}>{row.route}</td>
                      <td style={thStyle}>{row.time}</td>
                      <td style={thStyle}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked {OWN}:{" "}
            <a href="https://www.usj.co.jp/web/en/us/access/train" target="_blank" rel="noopener">usj.co.jp/web/en/us/access/train</a>{" "}
            and the airport bus route page on{" "}
            <a href="https://www.kate.co.jp/timetable/detail/NU" target="_blank" rel="noopener">kate.co.jp</a>. Fares
            are not printed for the trains. Our{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka guide</Link> compares
            Namba, Umeda and Tennoji in full. A Universal City room also puts the Osaka Aquarium one boat ride
            away: the Captain Line crosses from Universal City Port to Kaiyukan in about 10 minutes (kaiyukan.com,
            read 2026-11-19), and our{" "}
            <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets">Kaiyukan tickets</Link> guide has the
            price by date and the timed entry. Universal City is on JR, which no{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka subway pass</Link> covers, so from a USJ hotel the
            ¥820 Enjoy Eco Card only pays on a day spent mostly on Osaka Metro in the city.
          </p>
        </section>

        <KlookStayAreas
          heading="Hotels Near Universal Studios Japan, Area by Area"
          intro="Rooms and prices change by date, so each area links to Klook's hotel search for it."
          areas={usjStayAreas}
          maps={STAY22_OSAKA_MAPS}
        />

        {/* Booking */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking window</span>
          <h2 className={styles.sectionTitle}>When Should I Book USJ Hotels?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            As soon as your park date is fixed. Hotel Universal Port and Vita take bookings up to a year ahead, and
            The Park Front Hotel opens online bookings six months ahead. Fix the hotel and the date-priced Studio
            Pass together, so neither leaves you with a room and no ticket or the other way round.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "When bookings open", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider} style={thStyle}>{row.what}</td>
                      <td style={thStyle}>{row.opens}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked {OWN}:{" "}
            <a href="https://universalport.orixhotelsandresorts.com/news/news-19412/" target="_blank" rel="noopener">universalport.orixhotelsandresorts.com</a>,{" "}
            <a href="https://parkfront-hotel.com/faq/" target="_blank" rel="noopener">parkfront-hotel.com/faq/</a>.
            Check the cancellation terms on the listing before paying — park dates move with weather and plans.
          </p>
        </section>

        {/* Airport */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do I Get From Kansai Airport to the USJ Hotels?</h2>
          <p className={styles.bodyText}>
            By the airport limousine bus: about <strong>50 to 70 minutes</strong> from Terminal 1 to Universal
            Studios Japan, <strong>¥1,800</strong> adult and ¥900 child one way, or ¥3,300 return within 14 days. It
            takes no reservations — first come, first served. By train it is about 65 minutes with a change at
            Nishikujo. Read on kate.co.jp and usj.co.jp, {OWN}. Staying in Namba or Umeda first? The{" "}
            <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer</Link> guide compares the
            train, bus and private car from Kansai Airport to each area; its{" "}
            <Link href="/guides/transport/osaka-airport-transfer#door-to-door">Osaka airport transfer</Link> table
            for a family also has the taxi to USJ (about ¥21,970 with tolls, Kansai Airport&apos;s estimate), and a{" "}
            <Link href="/guides/transport/osaka-airport-transfer#late-night">Kansai Airport transfer after a late landing</Link> is a car booked ahead
            once the 17:10 USJ bus has gone.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai Airport limousine bus →
            </KlookLink>
          </div>
        </section>

        {/* Trip-prep block, moved here from under the Quick Answer (29 Dec 2026, R03): Universal City
            hotels and Hotel Kintetsu Universal City 6.5%, Kansai Airport limousine bus 5%, Klook eSIM 20%. */}
        <KlookTripPrep
          label="Book this trip"
          heading="Book Your USJ Hotel Stay"
          intro="The room, the airport bus, data and a bag service for the day you leave. The Park Front Hotel opens online bookings six months ahead and Hotel Universal Port up to a year ahead; Klook prices change by date, so open a listing for the figure on yours."
          items={[...usjHotelsTripPrep, luggageDeliveryCards.usjHotels]}
          headingLevel={3}
        />

        {/* Kids */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Families</span>
          <h2 className={styles.sectionTitle}>Which USJ Hotel Is Best With Kids?</h2>
          <p className={styles.bodyText}>
            One a few minutes from the gates, so a midday nap in the room is realistic. Hotel Kintetsu Universal City
            and Hotel Universal Port have themed rooms and a Universal Studios Store inside, on USJ&apos;s own perk
            list; The Park Front Hotel is the shortest walk. Note that The Singulari&apos;s Sky Spa does not admit
            children aged 3 or under, or any child still in nappies.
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
          heading="USJ Official Hotels on Klook"
          intro="Five of the seven Official Hotels have their own Klook page. Open one for the price and rooms on your dates."
          tours={[
            parkFrontHotelUsjKlook,
            hotelKintetsuUniversalCityKlook,
            hotelKeihanUniversalTowerKlook,
            hotelUniversalPortKlook,
            hotelUniversalPortVitaKlook,
          ]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/usj-tickets-express-pass", title: "USJ Express Pass 2026: Types, Prices & Which to Buy" },
              { href: "/guides/attractions/where-to-stay-in-osaka", title: "Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka" },
              { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3 Day Itinerary (2026): Day by Day, and What to Book" },
              { href: "/guides/attractions/tokyo-disney-hotels", title: "Tokyo Disney Hotels 2026: 16 Disney, Official & Partner" },
              { href: "/guides/transport/osaka-airport-transfer", title: "Osaka Airport Transfer 2026: KIX to Namba, Umeda & Kyoto" },
              { href: "/guides/attractions", title: "More Things to Do in Japan →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>A few minutes from the gates</h2>
            <p className={styles.ctaBannerDesc}>
              Book the room and the Studio Pass for the same date, as soon as the date is fixed.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={usjStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Hotels Near USJ →
              </KlookLink>
              <KlookLink href={parkFrontHotelUsjKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                The Park Front Hotel →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
