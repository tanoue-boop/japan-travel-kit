import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { hreflangLinks } from "../../../components/Hreflang";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  akibaKartOsakaGoKart,
  akibaKartShinsekaiGoKart,
  futureKartOsakaElectricGoKart,
  monkeyKartOsakaCostumeTour,
  osakaGoKartTripPrep,
  osakaGoKartingListUrl,
  streetKartOsakaGoKart,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import { gygLink, GYG_REL } from "../../../lib/gyg-links";

// GetYourGuide's Osaka driving-experiences list (the street go-kart tours), search-indexed
// on getyourguide.com 20 Dec 2026. A list page, not a single product, so a delisted tour
// does not break the link.
const GYG_GO_KART = gygLink("https://www.getyourguide.com/osaka-l1204/driving-experiences-tc81/", "osaka-go-kart");

/**
 * Osaka go-kart. Added 11 Nov 2026 (task-jtk-20261111-02), the Osaka version of
 * tokyo-go-kart. The licence rules are written the same way as the Tokyo page after its
 * rank fix (e905a43): 1949 Geneva IDP, the six translation countries, the non-Geneva
 * countries and SOFA, from the National Police Agency, JAF and Street Kart, read
 * 7 Nov 2026 for that page.
 *
 * Rank fix 27 Nov 2026 (task-jtk-20261127-R13): akiba-kart.com/en/osaka.html redirects
 * to osaka-go-kart.com/en/osaka.html, the Street Kart Osaka page (same Minami-Horie shop).
 *
 * Rank fix 9 Dec 2026 (task-jtk-20261209-R04). Official reads that day:
 *   streetkart.com/en/osaka.html      shop 1-14-19 Minami-Horie, Nishi-ku, Yotsubashi Sta.
 *                                     4 min; Osaka-S course Amerikamura, Shinsaibashi,
 *                                     Dotonbori, Namba, about 1 hour. Price tabs by month
 *                                     ("Early Bird Review Price"): Jan–Mar 10:30–15:00
 *                                     ¥7,000~, 16:30–19:30 ¥7,800~; Apr–Jun adds 20:00
 *                                     ¥8,500~; Jul–Dec 10:30–16:00 ¥7,000~, 17:00–19:30
 *                                     ¥7,800~, 20:00 ¥8,500~, 21:00 ¥9,000~. Standard
 *                                     Regular Price ¥12,000~ in every month. "We usually
 *                                     proceed our tour despite the weather." ¥50,000
 *                                     deductible. Arrive 30 min early. No heels, sandals or
 *                                     long skirts. akiba-kart.com/en/osaka.html shows the
 *                                     same tabs.
 *   japankart.com/destinations/osaka/ "JAPANKART Osaka (Namba) closed at the end of
 *                                     November 2026." Tokyo tours continue.
 * Klook (search index, 9 Dec): 112246 Street Kart Osaka, 8590 Akiba Kart, 163321 Monkey
 * Kart, 152539 Future Kart and 119916 JAPANKART all indexed on www.klook.com. Monkey Kart
 * and Future Kart have no operator site in the index, so they are described from their
 * Klook listings only. Minimum age 18: Klook's go-kart guide and listings.
 *
 * Body update 20 Dec 2026 (task-jtk-20261220-R05). Title not changed: it has been changed
 * twice already (Nov 27 R13, Dec 9 R04). Official reads that day:
 *   streetkart.com/en/osaka.html and akiba-kart.com/en/osaka.html (redirects to
 *     osaka-go-kart.com/en/osaka.html): the same 12 monthly price tabs as on 9 Dec, Osaka-S
 *     course about 1 hour, Minami-Horie shop, insurance and attire rules, costumes are washed,
 *     belongings go in a locker, "We usually proceed our tour despite the weather".
 *   japankart.com/destinations/osaka/: still "closed at the end of November 2026"; the Klook
 *     JAPANKART Osaka listing is no longer linked from this page.
 *   npa.go.jp (have_DL_issed_another_country) and keishicho.metro.tokyo.lg.jp (updated
 *     5 Dec 2025): the translation countries are Switzerland, Germany, France, Belgium, Monaco
 *     and Taiwan only. Estonia, named by one tour reseller, is not on either list.
 *   Monkey Kart and Future Kart: still no operator site in the search index on 20 Dec; the
 *     route and start point are from their listings (Klook 163321, KKday 463897 for Future
 *     Kart's Nipponbashi store and its Namba / Tsutenkaku / Osaka Castle routes).
 */

const ROUTE = "/guides/attractions/osaka-go-kart";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const OWN = checkedLabel("2026-12-20");

// Company × course comparison. The first row is the conclusion: cheapest, published route,
// latest (night) start. Only Street Kart Osaka (which is also the Akiba Kart site's Osaka
// page) publishes its own price; the rest are marked as listing-only.
const companyRows = [
  {
    op: "Pick if unsure: Street Kart Osaka (= Akiba Kart Osaka shop)",
    start: "Minami-Horie shop, 4 min on foot from Yotsubashi Station (between Namba and Shinsaibashi)",
    route: "Amerikamura → Shinsaibashi → Dotonbori → Namba (Osaka-S course)",
    time: "About 1 hour (60 min) + 30 min check-in",
    slots: "Dec: 10:30–16:00, 17:00–19:30, 20:00, 21:00. Jan–Mar: 10:30–15:00, 16:30–19:30",
    age: "Licence holders; 18+ on Klook",
    price: "¥7,000–¥9,000 by start time (review price); regular ¥12,000",
    url: streetKartOsakaGoKart.url,
    cta: "Street Kart Osaka →",
  },
  {
    op: "Akiba Kart Osaka (Klook)",
    start: "The shop on your voucher (Nipponbashi listing; a separate Shinsekai listing starts near Tsutenkaku)",
    route: "Dotonbori, Namba and Osaka Castle",
    time: "From 1 hour, longer by package",
    slots: "On the listing's calendar",
    age: "18+ (listing)",
    price: "The Akiba Kart site's Osaka page opens Street Kart Osaka (from ¥7,000); Klook sets its own",
    url: akibaKartOsakaGoKart.url,
    cta: "Akiba Kart →",
  },
  {
    op: "Monkey Kart / Go Kart Adventure (listing only)",
    start: "On the listing",
    route: "Dotonbori, the Glico sign, Shinsaibashi, Nipponbashi and Tsutenkaku",
    time: "1 hour, private group",
    slots: "On the listing's calendar",
    age: "18+ (listing)",
    price: "No operator site found (20 Dec 2026); price on the listing",
    url: monkeyKartOsakaCostumeTour.url,
    cta: "Monkey Kart →",
  },
  {
    op: "Future Kart, electric (listing only)",
    start: "Nipponbashi store (listing)",
    route: "Namba, Tsutenkaku or Osaka Castle routes (listing)",
    time: "On the listing",
    slots: "On the listing's calendar",
    age: "On the listing",
    price: "No operator site found (20 Dec 2026); price on the listing",
    url: futureKartOsakaElectricGoKart.url,
    cta: "Future Kart →",
  },
  {
    op: "JAPANKART Osaka (Namba)",
    start: "Closed at the end of November 2026 (operator's site, read 20 Dec)",
    route: "Was Tsutenkaku, Osaka Castle, Midosuji and Namba",
    time: "Was 90 minutes",
    slots: "—",
    age: "—",
    price: "— (Tokyo tours continue)",
    url: "",
    cta: "",
  },
];

// Street Kart Osaka's monthly price tabs (streetkart.com / akiba-kart.com), read 9 Dec 2026.
// The first row answers "how much": the cheapest one-hour slot.
const priceRows = [
  { slot: "Cheapest: 1 hour, daytime start", months: "Every month (10:30–15:00 Jan–Jun, 10:30–16:00 Jul–Dec)", price: "¥7,000~" },
  { slot: "1 hour, early evening start", months: "Every month (16:30–19:30 Jan–Jun, 17:00–19:30 Jul–Dec)", price: "¥7,800~" },
  { slot: "1 hour, 20:00 start", months: "April to December only", price: "¥8,500~" },
  { slot: "1 hour, 21:00 start", months: "July to December only", price: "¥9,000~" },
  { slot: "1 hour, standard regular price", months: "Every month", price: "¥12,000~" },
];

const requirementRows = [
  {
    group: "Most countries (1949 Geneva IDP)",
    need: "Your home driver's licence + a paper-booklet International Driving Permit issued under the 1949 Geneva Convention + your passport — all originals",
    drive: "Yes",
  },
  {
    group: "Switzerland, Germany, France, Taiwan, Belgium, Monaco",
    need: "Your home driver's licence + an authorised Japanese translation + your passport. JAF charges ¥6,000 plus ¥20 a page to print, and takes applications only from inside Japan. Estonia, named by one tour reseller, is not on the National Police Agency's list of six",
    drive: "Yes, for one year from entering Japan",
  },
  {
    group: "IDP issued under the 1968 Vienna Convention only",
    need: "Not valid in Japan, which recognises only 1949 Geneva IDPs. Street Kart asks you to contact it first if your IDP cover says 1968",
    drive: "No",
  },
  {
    group: "Countries outside the 1949 Geneva list (Mexico, Kuwait, Saudi Arabia, China, Indonesia, etc.)",
    need: "These countries are not on Street Kart's list of 1949 Geneva signatories, so an IDP from them is not valid in Japan",
    drive: "No, unless you hold a Japanese licence",
  },
  {
    group: "US military personnel",
    need: "SOFA (USFJ 4EJ) or military driving licence + US state licence + DoD or military ID",
    drive: "Yes (with valid SOFA documents)",
  },
];

const bookingRows = [
  { op: "Street Kart Osaka (direct or Klook)", cancel: "Direct: changes by availability; inside 6 days the operator's cancellation policy applies. Klook: per listing", weather: "Usually runs whatever the weather", note: "Arrive 30 min early; late arrivals cannot join and get no refund" },
  { op: "Akiba Kart Osaka (Klook)", cancel: "Free cancellation shown on the listing", weather: "Check the listing", note: "If your licence or IDP is invalid or missing, the tour is cancelled with no refund" },
  { op: "Monkey Kart (Klook)", cancel: "Check the listing", weather: "Check the listing", note: "Hard-copy IDP booklet required" },
  { op: "Future Kart (Klook)", cancel: "The listing text says both that no cancellations or changes are possible and that a full refund applies 24 hours ahead; read the terms before paying", weather: "Check the listing", note: "Accident insurance included, per the listing" },
];

const faqItems = [
  {
    q: "Do you need an international driving permit for go-karting in Osaka?",
    a: "Yes, unless you hold a Japanese licence or a SOFA licence. Most visitors need their home licence, a paper 1949 Geneva Convention International Driving Permit and their passport, all as originals; 1968 Vienna Convention permits are not valid in Japan. Licences from Switzerland, Germany, France, Taiwan, Belgium and Monaco take an authorised Japanese translation instead. An IDP cannot be issued in Japan, so get it at home before you fly.",
  },
  {
    q: "Which Osaka go-kart company is best?",
    a: "Street Kart Osaka if you want a published price and route: about 1 hour from its Minami-Horie shop through Amerikamura, Shinsaibashi, Dotonbori and Namba, from ¥7,000 (the Akiba Kart site's Osaka page opens the same shop). Akiba Kart's Klook listing adds Osaka Castle, Monkey Kart runs private groups past the Glico sign and Tsutenkaku, and Future Kart uses electric karts from Nipponbashi. JAPANKART's Osaka branch closed at the end of November 2026, so there is no JAPANKART tour in Osaka now.",
  },
  {
    q: "How much is go-karting in Osaka?",
    a: `From ¥7,000 per person for about 1 hour. Street Kart Osaka lists ¥7,000 for daytime starts, ¥7,800 for early-evening starts, ¥8,500 at 20:00 and ¥9,000 at 21:00 (in the months those slots run), and a ¥12,000 regular price. Klook listings have their own price by date. Checked ${OWN}.`,
  },
  {
    q: "Is the Osaka go kart worth it?",
    a: "Yes if you already hold a 1949 Geneva IDP (or a Japanese, SOFA or translated licence) and want to see Amerikamura, Shinsaibashi, Dotonbori and Namba in one hour from ¥7,000. It is not worth booking without the documents: shops turn away drivers without the originals and give no refund. Budget for the ¥50,000 kart-damage deductible or buy the optional full-coverage plan. The whole visit takes about 1.5 hours with check-in.",
  },
  {
    q: "Does the Osaka go kart run in the rain or in winter?",
    a: "Street Kart Osaka says it usually runs whatever the weather and sells slots in every month. From January to March the starts are 10:30–15:00 (¥7,000) and 16:30–19:30 (¥7,800), with no 20:00 or 21:00 start; December still has both. The karts are open, so wear warm layers and gloves, but no heels, sandals or long skirts.",
  },
];

const TITLE = "Osaka Go Kart 2026: 4 Companies, Price, License & Route";
const DESCRIPTION =
  "Osaka go kart from ¥7,000 for 1 hour: Street Kart, Akiba Kart, Monkey Kart and Future Kart compared by start point, route, length, price and IDP rules.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const mutedLink = { color: "var(--text-muted)" };
const redLink = { color: "var(--red)", fontWeight: 600 };

export default function OsakaGoKartPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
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
                { "@type": "ListItem", position: 4, name: TITLE, item: URL },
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            A street-legal kart past the Dotonbori signs, in costume if you like. The documents decide whether you
            can drive, and the IDP can only be issued at home.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "From ¥7,000 / 1 hour", "1949 Geneva IDP", "4 companies compared"].map((t) => (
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
                <p className={styles.verdictStatLabel}>To drive you need</p>
                <p className={styles.verdictStatValue}>1949 Geneva IDP + home licence + passport</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price</p>
                <p className={styles.verdictStatValue}>From ¥7,000 / about 1 hour</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Companies</p>
                <p className={styles.verdictStatValue}>Street Kart, Akiba Kart, Monkey Kart, Future Kart</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Minimum age</p>
                <p className={styles.verdictStatValue}>18 (Klook listings)</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              An <strong>Osaka go kart</strong> tour is <strong>about 1 hour of driving (about 1.5 hours with
              check-in)</strong> and costs <strong>¥7,000–¥9,000 per person</strong> by start time at Street Kart
              Osaka, the shop the Akiba Kart site also sends you to (regular price ¥12,000). Every driver needs a{" "}
              <strong>1949 Geneva Convention International Driving Permit + home licence + passport</strong>, all
              originals (Swiss, German, French, Taiwanese, Belgian and Monegasque licences take an official Japanese
              translation instead). The routes run through <strong>Amerikamura, Shinsaibashi, Dotonbori and
              Namba</strong>, and Klook listings from Akiba Kart, Monkey Kart and the electric Future Kart add Osaka
              Castle or Tsutenkaku; JAPANKART closed its Osaka branch at the end of November 2026. Checked on the
              operators&apos; sites and the National Police Agency, {OWN}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={streetKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Book Street Kart Osaka on Klook →
              </KlookLink>
              <KlookLink href={akibaKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Book Akiba Kart Osaka on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Company comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Osaka Go-Kart Company Should You Choose (Akiba, Monkey, Japankart)?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Street Kart Osaka (the Akiba Kart Osaka shop) for the cheapest published price, the Dotonbori
            route and the latest start (21:00 in December); Akiba Kart&apos;s Klook listing for Osaka Castle; Monkey
            Kart for a private group; Future Kart for an electric kart.</strong> JAPANKART is no longer an option in
            Osaka: its Namba branch closed at the end of November 2026. All of them drive on public roads, so the
            licence rules are the same everywhere.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "Where you start", "Route", "Length", "Start times", "Age", "Price per person", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {companyRows.map((row) => (
                    <tr key={row.op}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.op}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.start}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.slots}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.age}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "Closed"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-20. Street Kart Osaka from{" "}
            <a href="https://streetkart.com/en/osaka.html" target="_blank" rel="noopener" style={mutedLink}>streetkart.com/en/osaka.html</a>{" "}
            and{" "}
            <a href="https://akiba-kart.com/en/osaka.html" target="_blank" rel="noopener" style={mutedLink}>akiba-kart.com/en/osaka.html</a>{" "}
            (which opens the same Street Kart Osaka page); the JAPANKART closure from{" "}
            <a href="https://japankart.com/destinations/osaka/" target="_blank" rel="noopener" style={mutedLink}>japankart.com/destinations/osaka</a>
            ; Akiba Kart, Monkey Kart and Future Kart from their listings (no operator site of their own for Monkey
            Kart or Future Kart could be found). The lower Street Kart prices are labelled &quot;Early Bird Review
            Price&quot;. Listing prices change by date and slot, and age, height and weight limits differ by listing.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={streetKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Street Kart Osaka on Klook →
            </KlookLink>
            <KlookLink href={akibaKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Akiba Kart Osaka on Klook →
            </KlookLink>
            <a href={GYG_GO_KART} target="_blank" rel={GYG_REL} className={styles.pickCta}>
              Compare Osaka go karts on GetYourGuide →
            </a>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={monkeyKartOsakaCostumeTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Monkey Kart on Klook →
            </KlookLink>
            <KlookLink href={futureKartOsakaElectricGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Future Kart (electric) on Klook →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="osaka"
          areas={["namba"]}
          mapArea="namba"
          heading="Where Should You Stay for an Osaka Go Kart?"
          intro="In Namba. Street Kart Osaka's Minami-Horie shop is 4 minutes on foot from Yotsubashi Station, one stop north of Namba on the Yotsubashi Line, so a Namba base keeps the trip back short after a 20:00 or 21:00 start."
        />

        <KlookTripPrep
          label="Book with the kart"
          heading="Book These on the Same Day as Your Osaka Go Kart"
          intro="The pass for the rest of the day, a food walk in the same streets, a bed in Namba and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={osakaGoKartTripPrep}
        />

        <EsimCtaTop />

        {/* IDP */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Documents</span>
          <h2 className={styles.sectionTitle}>What License Do You Need for Go-Karting in Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            <strong>A paper 1949 Geneva Convention International Driving Permit + your home licence + your passport,
            unless you hold a Japanese or SOFA licence.</strong> The karts run on public roads, so the rules are the
            ones for driving a car in Japan. The IDP must be issued in your <strong>home country before you
            travel</strong>; it cannot be issued in Japan, and a 1968 Vienna Convention IDP is not accepted.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your situation", "What you need", "Can you drive?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {requirementRows.map((row) => (
                    <tr key={row.group}>
                      <td className={styles.tdProvider}>{row.group}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.need}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.drive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-20 on{" "}
            <a href="https://streetkart.com/en/osaka.html" target="_blank" rel="noopener" style={mutedLink}>streetkart.com/en/osaka.html</a>
            , the{" "}
            <a href="https://www.npa.go.jp/policies/application/license_renewal/have_DL_issed_another_country.html" target="_blank" rel="noopener" style={mutedLink}>National Police Agency</a>{" "}
            and the{" "}
            <a href="https://www.keishicho.metro.tokyo.lg.jp/menkyo/menkyo/kokugai/gaikokumenkyo.html" target="_blank" rel="noopener" style={mutedLink}>Tokyo Metropolitan Police</a>{" "}
            (both list the same six translation countries); the licence page{" "}
            <a href="https://streetkart.com/license_osaka.html" target="_blank" rel="noopener" style={mutedLink}>streetkart.com/license_osaka.html</a>{" "}
            and the JAF rules were read for the Tokyo page. An IDP or foreign licence is
            valid in Japan for one year from entry or until it expires, whichever comes first. Street Kart adds that
            the IDP must show category A to E with a stamp in section B, and asks you to contact it first if the
            cover says 1968. All documents must be originals: photocopies and phone photos are not accepted, and
            without them you cannot join and get no refund.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The translation route takes time: JAF accepts applications online from inside Japan only, and the{" "}
            <Link href="/guides/attractions/tokyo-go-kart" style={redLink}>
              Tokyo go kart guide
            </Link>{" "}
            explains it step by step. If you use JAF, book the kart for later in the trip.
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is Go-Karting in Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>From ¥7,000 per person for about 1 hour at Street Kart Osaka.</strong> The start time sets the
            price: early-evening slots cost ¥7,800, the 20:00 start ¥8,500 and the 21:00 start ¥9,000, and the
            standard regular price is ¥12,000.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Course and start time", "Months", "Price per person"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.slot}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.slot}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.months}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-20, Street Kart Osaka&apos;s January-to-December price tabs on{" "}
            <a href="https://streetkart.com/en/osaka.html" target="_blank" rel="noopener" style={mutedLink}>streetkart.com/en/osaka.html</a>
            . The lower prices are labelled &quot;Early Bird Review Price&quot;. Optional full-coverage insurance
            costs extra. Klook sets its own price by date and slot.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={streetKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Street Kart Osaka price on your date →
            </KlookLink>
            <KlookLink href={akibaKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Akiba Kart Osaka price on your date →
            </KlookLink>
          </div>
        </section>

        {/* Route */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Route</span>
          <h2 className={styles.sectionTitle}>Which Osaka Go-Kart Route Passes Dotonbori?</h2>
          <p className={styles.bodyText}>
            <strong>Street Kart Osaka, Akiba Kart and Monkey Kart all drive through Dotonbori.</strong> Street Kart
            Osaka&apos;s Osaka-S course leaves its Minami-Horie shop for Amerikamura, then Shinsaibashi, under the
            Dotonbori signs and finishes through Namba. Akiba Kart&apos;s Klook listing adds Osaka Castle; Monkey
            Kart&apos;s names the Glico sign, Nipponbashi and Tsutenkaku in Shinsekai. You follow the guide the
            whole way, and Japan drives on the left.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaGoKartingListUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              All Osaka go karting on Klook →
            </KlookLink>
            <KlookLink href={akibaKartShinsekaiGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Akiba Kart Shinsekai →
            </KlookLink>
          </div>
        </section>

        {/* Duration */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Time</span>
          <h2 className={styles.sectionTitle}>How Long Is the Osaka Go-Kart Tour?</h2>
          <p className={styles.bodyText}>
            <strong>About 1 hour of driving, about 1.5 hours with check-in.</strong> Street Kart asks you to be at
            the shop 30 minutes before your slot for the document check, costume and briefing, and late arrivals
            cannot join; Monkey Kart&apos;s private tour is also 1 hour. Pair it with a{" "}
            <Link href="/guides/attractions/dotonbori-river-cruise" style={redLink}>
              Dotonbori river cruise
            </Link>{" "}
            or a food walk in the same streets, or fit it into an{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={redLink}>
              Osaka 2-day itinerary
            </Link>
            .
          </p>
        </section>

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Worth it?</span>
          <h2 className={styles.sectionTitle}>Is Osaka Go-Karting Worth It?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, if you already have the documents: ¥7,000 buys about an hour on Amerikamura, Shinsaibashi,
            Dotonbori and Namba streets, in costume, with a guide in front.</strong> It is not worth booking if you
            do not: without the original licence, IDP and passport you cannot join and get no refund. Two costs to
            plan for: the standard insurance carries a <strong>¥50,000 deductible</strong> per kart if it is
            damaged (a full-coverage plan costs extra), and the evening slots cost ¥7,800–¥9,000. Only drivers
            can ride, so anyone without a licence watches from the pavement.
          </p>
        </section>

        {/* What to wear */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>What to wear</span>
          <h2 className={styles.sectionTitle}>What Should You Wear for Go-Karting in Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>Closed, flat shoes and clothes you can drive in; no heels, sandals or long skirts</strong>{" "}
            (Street Kart Osaka&apos;s rule). You choose a costume at the shop (Street Kart says every costume is
            washed), and your belongings go in a locker, so keep only the licence, IDP and passport to hand. From
            December to March add warm layers and gloves: the karts are open, and December still has 20:00 and
            21:00 starts.
          </p>
        </section>

        {/* Winter */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Can You Go-Kart in Osaka in Winter?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: Street Kart Osaka sells slots in every month and usually runs whatever the weather.</strong>{" "}
            In December the starts run 10:30–16:00 (¥7,000), 17:00–19:30 (¥7,800), 20:00 (¥8,500) and 21:00
            (¥9,000); from January to March they run 10:30–15:00 (¥7,000) and 16:30–19:30 (¥7,800), with no 20:00
            or 21:00 start. The karts are open, so wear warm layers and gloves, but no heels, sandals or long
            skirts. Standard insurance is included, with a ¥50,000 deductible if the kart is damaged and an
            optional full-coverage plan.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={streetKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check winter slots →
            </KlookLink>
          </div>
        </section>

        {/* Night */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Night</span>
          <h2 className={styles.sectionTitle}>Can You Go-Kart in Osaka at Night?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, until 19:30 starts all year and 21:00 starts from July to December.</strong> The Dotonbori
            signs are lit as you drive past. On Klook, open the listing&apos;s calendar for the evening times on
            your date.
          </p>
        </section>

        {/* Booking */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking and weather</span>
          <h2 className={styles.sectionTitle}>What Happens If It Rains or You Cancel?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Street Kart Osaka usually goes ahead in the rain; on Klook the rain and cancellation terms are
            set per listing, and missing documents never earn a refund.</strong>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Operator", "Cancellation", "Rain", "Note"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.op}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.op}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.weather}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-20 on{" "}
            <a href="https://streetkart.com/en/osaka.html" target="_blank" rel="noopener" style={mutedLink}>streetkart.com/en/osaka.html</a>{" "}
            and the listings&apos; search-indexed text. Terms change, so read the cancellation section on the
            listing before you pay. Book once your documents are in hand.
          </p>
        </section>

        {/* Osaka vs Tokyo */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Osaka or Tokyo</span>
          <h2 className={styles.sectionTitle}>Osaka or Tokyo: Where Is Go-Karting Better?</h2>
          <p className={styles.bodyText}>
            <strong>Osaka for one compact hour at the centre of the city, Tokyo for choice.</strong> Go karting in
            Osaka is a short loop of Dotonbori, Namba and Shinsaibashi. Tokyo has more shops and courses, including
            the one through Shibuya Crossing and the one over the Rainbow Bridge; see the{" "}
            <Link href="/guides/attractions/tokyo-go-kart" style={redLink}>
              Tokyo go kart guide
            </Link>
            . The documents are identical, so if you can drive in one city you can drive in the other. For the rest
            of an Osaka day, see{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={redLink}>
              things to do in Osaka
            </Link>
            , the{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary" style={redLink}>
              Osaka 3-day itinerary
            </Link>{" "}
            and the{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary" style={redLink}>
              Osaka 4-day itinerary
            </Link>
            .
          </p>
        </section>

        {/* Who it is not for */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Who it&apos;s for</span>
          <h2 className={styles.sectionTitle}>Can Children or Non-Drivers Join?</h2>
          <p className={styles.bodyText}>
            <strong>Only drivers aged 18 or over with a valid licence.</strong> Every driver needs their own
            documents, so children and anyone without a recognised licence cannot drive; the minimum age on
            Klook&apos;s Osaka go-kart listings is 18. Height and weight limits are on each listing. These are
            generic street go-kart tours, not affiliated with any video game or character brand, and the costumes
            are generic.
          </p>
        </section>

        <BookingEsimCard lead="Shop maps, your booking QR code and the operator's messages all live on your phone. Get mobile data before you land." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In the same Shinsekai area, <Link href="/guides/attractions/spa-world-osaka-tickets" style={redLink}>Spa World</Link> has onsen-only tickets from ¥1,500 for adults.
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
          heading="Osaka Go Kart Tours on Klook"
          intro="Five Osaka street kart listings. Routes, slots and document rules are on each listing."
          tours={[streetKartOsakaGoKart, akibaKartOsakaGoKart, monkeyKartOsakaCostumeTour, akibaKartShinsekaiGoKart, futureKartOsakaElectricGoKart]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/tokyo-go-kart", title: "Tokyo Go Kart 2026: Street Karting in Japan, Price & IDP" },
              { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka" },
              { href: "/guides/attractions/dotonbori-river-cruise", title: "Dotonbori River Cruise" },
              { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3-Day Itinerary" },
              { href: "/guides/attractions", title: "More Things to Do in Japan →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12h2l1-3h12l1 3h2" />
                    <path d="M5 12v5h14v-5" />
                    <circle cx="7.5" cy="17" r="1.5" />
                    <circle cx="16.5" cy="17" r="1.5" />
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
            <h2 className={styles.ctaBannerTitle}>Ready to drive Osaka?</h2>
            <p className={styles.ctaBannerDesc}>
              Sort the IDP at home, then book the slot. Bring the licence, the IDP and your passport on the day.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={streetKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Street Kart Osaka →
              </KlookLink>
              <KlookLink href={akibaKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Akiba Kart Osaka →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
