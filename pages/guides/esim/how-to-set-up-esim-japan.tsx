import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import EsimDaysTable from "../../../components/EsimDaysTable";
import styles from "../../../styles/BestEsimJapan.module.css";
import {
  esimProviders,
  findPlansForTrip,
  formatUsd,
  priceFromLabel,
  pricesCheckedLabel,
  siteCheapest,
  unlimitedFromLabel,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import { hreflangLinks } from "../../../components/Hreflang";

// Prices and affiliate links come from data/esim-prices.json (refreshed daily).
const link = (id: EsimProviderId) => esimProviders.find((p) => p.id === id)?.affiliateUrl ?? "#";

// One string each, so the built <title>, og/twitter tags and Article headline cannot drift apart.
// 29 Nov 2026 (jtk-20261129-I01): rebuilt as the page for "how to get an eSIM for/in Japan" (the
// buy → install → switch-on flow, 5 steps). Screen-by-screen detail lives on japan-esim-iphone and
// japan-esim-android; the /guides/esim hub keeps prices and the airport-vs-pre-buy choice.
// 5 Dec 2026 (jtk-20261205-R05): the hub no longer carries the step table; "how to get an eSIM
// in/for Japan" is this page's alone, and the hub links here with that anchor.
// 8 Dec 2026 (jtk-20261208-I01): crawled but not indexed, 0 impressions. Title = H1 = breadcrumb =
// og:title = JSON-LD name, in the "how to get an eSIM in Japan" word order (59 characters), and the
// pages that sent the step queries to the /guides/esim hub now link here instead.
const TITLE = "How to Get an eSIM in Japan (2026): Buy, Install & Activate";
const H1 = TITLE;
const DESCRIPTION =
  "How to get an eSIM in Japan in 5 steps: buy online before you fly, install from the QR code on Wi-Fi (2 min), then turn on data roaming when you land.";
const CHEAPEST = siteCheapest();
const FROM = CHEAPEST ? formatUsd(CHEAPEST.priceUsd) : null;

// 18 Dec 2026 (jtk-20261218-R02): "how to get esim for japan / how to get a japanese esim" (about 56
// impressions in 28 days, ranks 23–30). Title, H1 and description left as they are: the title line has
// been changed more than twice already. Added what the top results have and this page lacked: a
// before-you-fly checklist table (Apple and Google help only), a where-to-buy table (online / airport /
// electronics store) and the Simbye + Klook eSIM + Japan Wireless eSIM buttons under both tables.
// A week with 3–10 GB, from data/esim-prices.json: the cheapest fixed-data plan lasting at least
// 7 days with at least 3 GB, and the same with at least 10 GB.
const fixedFor = (gb: number) => findPlansForTrip(7, gb).find((p) => !p.unlimited && !p.dailyCapGb) ?? null;
const WEEK_3GB = fixedFor(3);
const WEEK_10GB = fixedFor(10);
const WEEK_UNL = findPlansForTrip(7, 0).find((p) => p.unlimited) ?? null;
const planText = (p: { provider: string; name: string; priceUsd: number } | null) =>
  p ? `${formatUsd(p.priceUsd)} (${p.provider} ${p.name})` : "—";
const WEEK_RANGE =
  WEEK_3GB && WEEK_10GB ? `${formatUsd(WEEK_3GB.priceUsd)}–${formatUsd(WEEK_10GB.priceUsd)}` : null;

/**
 * Before-you-fly checklist. Every step is one Apple or Google states on its own help page, read with
 * node fetch on CHECKLIST_CHECKED: Apple 118227 (carrier lock, Wi-Fi, Turn On Travel eSIM), 118669
 * (models, Wi-Fi), 108037 (EID in Settings), 109037 (Data Roaming per line); Google 10402530 (EID under
 * About phone → SIM status), 2926415 (Roaming in mobile network settings), 9449293 (SIMs menu).
 * The first row is the answer.
 */
const CHECKLIST_CHECKED = "2026-12-18";
const checklistRows = [
  {
    check: "The answer",
    iphone: "Unlocked eSIM iPhone → install on Wi-Fi at home → after landing, line on with Data Roaming on",
    android: "Unlocked phone with an EID → install on Wi-Fi at home → after landing, eSIM on with Roaming on",
    when: "2 checks before you buy, install before you fly, 2 switches on arrival day",
  },
  {
    check: "1. Phone is not carrier-locked",
    iphone: "Settings → General → About: “No SIM Restrictions” next to Carrier Lock",
    android: "Ask your home carrier to confirm the phone is unlocked",
    when: "Before you buy",
  },
  {
    check: "2. Phone takes an eSIM",
    iphone: "iPhone XS, XS Max, XR or later; the EID number shows in Settings → General → About",
    android: "Settings → About phone → SIM status shows an “EID” (Pixel)",
    when: "Before you buy",
  },
  {
    check: "3. Install it where there is Wi-Fi",
    iphone: "Apple: the iPhone must be connected to a Wi-Fi network or hotspot to activate the eSIM",
    android: "On Wi-Fi: Settings → Network & internet → SIMs → Add SIM",
    when: "At home, before you fly",
  },
  {
    check: "4. Data roaming on for the Japan line",
    iphone: "Settings → Cellular → the Japan line → Cellular Data Options → Data Roaming on",
    android: "Settings → Network & internet → SIMs → the Japan eSIM → Roaming on",
    when: "After landing",
  },
  {
    check: "5. Turn it on on arrival day",
    iphone: "Tap Turn On Travel eSIM when the notification appears (iOS 26), or Settings → Cellular → the line → Turn On This Line",
    android: "Settings → Network & internet → SIMs → the Japan eSIM → Use SIM",
    when: "After landing",
  },
];

/**
 * Where to buy. Online prices from data/esim-prices.json; Sakura Mobile Voice + Data eSIM ¥10,340 / 7 days
 * read on sakuramobile.jp/travel/esim/ on WHERE_CHECKED. Airport rows from the Narita and Haneda lists and
 * AnyFone's price list as read for japan-airport-sim-cards on AIRPORT_CHECKED (33 Narita places, 10 Haneda
 * places incl. the 24-hour eSIM GATE machine in T3, AnyFone 7 days unlimited ¥7,150). Electronics store:
 * IIJ's press release of 17 Jun 2026 (Japan Travel SIM Unlimited for BIC SIM: nanoSIM, au network,
 * 10 / 15 / 31 days, data only, "open pricing", sold at BIC Camera, Kojima and Sofmap), read on WHERE_CHECKED.
 */
const WHERE_CHECKED = "2026-12-18";
const AIRPORT_CHECKED = "2026-12-14";
const whereRows = [
  {
    where: "Online, before you fly (the answer)",
    get: "An eSIM: QR code by email or in the provider's app, installed at home on Wi-Fi",
    number: "Data only on most plans; Sakura Mobile's Voice + Data eSIM has a Japanese number (¥10,340 for 7 days, tax incl.)",
    price: `A week with 3–10 GB ${WEEK_RANGE ?? "—"}; unlimited week from ${planText(WEEK_UNL)}`,
    hours: "Any time",
  },
  {
    where: "Airport counters and vending machines",
    get: "Mostly physical SIM cards and pocket Wi-Fi; Haneda Terminal 3 has a 24-hour eSIM vending machine (eSIM GATE)",
    number: "Only if pre-ordered: Sakura Mobile Voice + Data, with an ID check at its counter",
    price: "AnyFone JAPAN SIM, 7 days unlimited ¥7,150 (tax incl.)",
    hours: "Narita: 33 places, most counters 07:00–21:00; Haneda: 10 places, SIM machines 05:00–24:00",
  },
  {
    where: "Electronics stores (BIC Camera, Kojima, Sofmap)",
    get: "Japan Travel SIM Unlimited for BIC SIM: a physical nanoSIM on au's network, 10, 15 or 31 days",
    number: "No: data only, no voice calls or SMS",
    price: "Open pricing: IIJ publishes no fixed price",
    hours: "Store hours; the phone must be SIM-lock-free and take a nanoSIM",
  },
];

/**
 * The 5 steps, from Apple's and Google's support pages and Simbye's install guide, all read on
 * SETUP_CHECKED. The first row is the answer. Times are the ones Simbye's guide gives.
 */
const SETUP_CHECKED = "2026-11-29";
const setupRows = [
  {
    step: "The answer",
    iphone: "Buy online before you fly → install from the QR code on Wi-Fi → when you land, turn the line on with Data Roaming on",
    android: "Same three moves: buy, install on Wi-Fi, then switch the eSIM on with Roaming on after landing",
    time: "About 2 minutes at home, about 30 seconds after landing",
  },
  {
    step: "1. Check your phone, then buy",
    iphone: "iPhone XS, XS Max, XR or later; Settings → General → About shows “No SIM Restrictions” next to Carrier Lock. Buy a Japan eSIM online; the QR code comes by email or in the provider's app",
    android: "Pixel 3a or later runs a SIM card and an eSIM together; ask your home carrier if the phone is locked. Buy a Japan eSIM online; the QR code comes by email or in the provider's app",
    time: "Any day before you fly",
  },
  {
    step: "2. Install it on Wi-Fi",
    iphone: "Camera app → scan the QR code → tap Cellular Plan Detected → Continue → Add Cellular Plan (or tap the provider's link on iOS 17.4 or later)",
    android: "Settings → Network & internet → SIMs → Add SIM → Set up an eSIM, then follow the provider's steps",
    time: "About 2 minutes, on Wi-Fi",
  },
  {
    step: "3. Label it and leave it off",
    iphone: "Name the line “Japan” or “Travel”. “No Service” at home is normal: the eSIM only connects in Japan",
    android: "Same: leave the new eSIM switched off until you land",
    time: "—",
  },
  {
    step: "4. Land: turn the line on",
    iphone: "Tap Turn On Travel eSIM if the notification appears, or Settings → Cellular → the Japan line → Turn On This Line",
    android: "Settings → Network & internet → SIMs → the Japan eSIM → turn on Use SIM",
    time: "After landing",
  },
  {
    step: "5. Data Roaming on, data line set",
    iphone: "Turn on Data Roaming for the Japan line only; Settings → Cellular → Cellular Data → the Japan line",
    android: "Turn on Mobile data and Roaming for the Japan eSIM and pick it under Mobile data",
    time: "About 30 seconds",
  },
];

/** Mistakes after landing, from Simbye's install guide and Apple's travel eSIM page (SETUP_CHECKED). First row is the most common one. */
const mistakeRows = [
  {
    mistake: "Data Roaming left off on the Japan eSIM line",
    fix: "Turn Data Roaming on for that line only. Your phone counts the Japanese network a travel eSIM joins as roaming; Simbye says this costs nothing extra on its prepaid plans",
  },
  {
    mistake: "The Japan line is installed but not turned on",
    fix: "iPhone: Settings → Cellular → the line → Turn On This Line. Android: SIMs → the eSIM → Use SIM",
  },
  {
    mistake: "Data still goes through the home SIM",
    fix: "Pick the Japan line under Cellular Data (iPhone) or Mobile data (Android), and turn Allow Cellular Data Switching off",
  },
  {
    mistake: "Data roaming left on for the home SIM",
    fix: "Turn it off on the home line: Apple warns you might still incur roaming fees from your home eSIM",
  },
  {
    mistake: "Testing it before you leave home",
    fix: "The eSIM only connects in Japan, so “No Service” at home is expected. Install at home, switch on after landing",
  },
  {
    mistake: "Data works but is slow or will not start (APN)",
    fix: "Most Japan eSIMs set the APN by themselves; if not, enter the APN from your provider's setup guide (Sakura Mobile: plus.4g)",
  },
];

const iphoneModels = [
  { model: "iPhone XS / XR",     esim: "✓ (1 eSIM)"  },
  { model: "iPhone 11 series",   esim: "✓ (1 eSIM)"  },
  { model: "iPhone 12 series",   esim: "✓ (1 eSIM)"  },
  { model: "iPhone 13 series",   esim: "✓ (2 eSIMs)" },
  { model: "iPhone 14 series",   esim: "✓ (2 eSIMs)" },
  { model: "iPhone 15 series",   esim: "✓ (2 eSIMs)" },
  { model: "iPhone 16 series",   esim: "✓ (2 eSIMs)" },
];

const androidModels = [
  { model: "Samsung Galaxy S20 and later",   esim: "✓" },
  { model: "Google Pixel 3 and later",       esim: "✓" },
  { model: "Sony Xperia 10 III and later",   esim: "✓" },
  { model: "OnePlus 12 and later",           esim: "✓" },
  { model: "Motorola Razr series",           esim: "✓" },
];

const ipadModels = [
  { model: "iPad Pro (3rd gen+, 2018–)",    esim: "✓ Supported" },
  { model: "iPad Air (3rd gen+, 2019–)",    esim: "✓ Supported" },
  { model: "iPad mini (5th gen+, 2019–)",   esim: "✓ Supported" },
  { model: "iPad (7th gen+, 2019–)",        esim: "✓ Supported" },
  { model: "Older iPad models (pre-2019)",  esim: "✗ Not supported" },
  { model: "iPad Wi-Fi only (any model)",   esim: "✗ Not supported" },
];

const androidTabletModels = [
  { model: "Samsung Galaxy Tab S9 / S9+ / S9 Ultra", esim: "✓ Yes" },
  { model: "Samsung Galaxy Tab S8 / S8+ / S8 Ultra", esim: "✓ Yes" },
  { model: "Samsung Galaxy Tab S7 FE (5G version)",  esim: "✓ Yes" },
  { model: "Google Pixel Tablet",                    esim: "✓ Yes" },
  { model: "Lenovo Tab P12 Pro",                     esim: "✓ Yes" },
  { model: "Galaxy Tab S6 and earlier",              esim: "✗ No" },
];

const ipadSteps = [
  {
    title: "Go to Settings → Cellular",
    desc: "Open the Settings app on your iPad. If you see a 'Cellular' option in the left-hand menu, your iPad supports eSIM. If there is no Cellular option, your iPad is Wi-Fi only and cannot use an eSIM.",
  },
  {
    title: "Tap 'Add eSIM'",
    desc: "Select 'Add eSIM' (or 'Add Cellular Plan' on older iPadOS versions). You'll be prompted to scan a QR code or enter details manually.",
  },
  {
    title: "Tap 'Use QR Code'",
    desc: "Choose 'Use QR Code' from the options. Your iPad's camera will open, ready to scan the QR code from your eSIM provider.",
  },
  {
    title: "Scan the QR code from your provider",
    desc: "Open the QR code from your eSIM provider — either in the provider's app, an email, or a downloaded PDF. Hold your iPad so the camera can read the code. It should scan within a few seconds.",
  },
  {
    title: "Label it 'Japan' and activate on arrival",
    desc: "Give your new eSIM a label (e.g. 'Japan') so it's easy to identify. Keep it in 'Off' mode until you land in Japan — then switch it to 'On' and select it as your cellular plan.",
  },
];

const dualSimTips = [
  {
    title: "Receive calls on your home SIM while using Japan data",
    desc: "In Settings → Cellular, set your home SIM as the \"Default Voice Line\" and your Japan eSIM as the \"Default Data\". Your phone will ring on your home number while all data routes through the Japan eSIM. On Android, set the Japan eSIM as the preferred SIM for mobile data under Settings → Network & internet → SIMs.",
  },
  {
    title: "Switch data to your Japan eSIM on arrival",
    desc: "When you land, go to Settings → Cellular → Cellular Data and select your Japan eSIM. This routes all data through the local network. Your home SIM stays active for calls and SMS but won't use data (avoiding roaming charges).",
  },
  {
    title: "Turn off data roaming on your home SIM",
    desc: "To be safe, go to Settings → Cellular → [Your Home SIM] and turn off \"Data Roaming\". This prevents accidental roaming charges if your home SIM tries to connect.",
  },
];

const apnRows = [
  { provider: "Airalo (SoftBank primary)", apn: "Auto-configured" },
  { provider: "eSIM Go (Docomo)", apn: "Auto-configured" },
  { provider: "Holafly (SoftBank)", apn: "Auto-configured" },
  { provider: "Sakura Mobile", apn: "plus.4g" },
];

const supportRows = [
  { provider: "Airalo", support: "24/7 live chat in app" },
  { provider: "eSIM Go", support: "Email support" },
  { provider: "Holafly", support: "Live chat" },
  { provider: "Sakura Mobile", support: "English phone support" },
];

const fixSteps = [
  {
    title: "Fix 1: eSIM Not Activated",
    steps: [
      "Open your eSIM provider app (Airalo, eSIM Go, Holafly, etc.)",
      "Find your Japan plan in the app and check its activation status",
      'Tap "Activate" if the plan shows as installed but not active',
      "Toggle airplane mode off and on to force a network search",
      "Wait 30–60 seconds for your device to connect to the network",
    ],
  },
  {
    title: "Fix 2: Wrong Data Line Selected (iPhone)",
    steps: [
      "Open Settings → Cellular (or Mobile Data)",
      'Tap "Cellular Data" at the top of the screen',
      "Select your Japan eSIM line from the list",
      'Make sure "Allow Cellular Data Switching" is enabled',
      "Return to the home screen and test your connection",
    ],
  },
  {
    title: "Fix 3: Wrong Data Line Selected (Android)",
    steps: [
      "Open Settings → Network & Internet → SIMs",
      "Select your Japan eSIM as the preferred data SIM",
      'Toggle "Mobile data" on for that SIM if needed',
      'Check "Preferred SIM for Mobile Data" is set correctly',
      "Restart your phone if the change doesn't take effect",
    ],
  },
];

const troubleshootItems = [
  {
    title: '"eSIM not working" after scanning',
    desc: "Restart your phone. A full reboot clears most provisioning errors and resolves the majority of eSIM setup problems.",
  },
  {
    title: '"No signal" after activating',
    desc: "Check APN settings. Go to Settings → Cellular → Cellular Data Network and enter the APN details from your provider's setup guide.",
  },
  {
    title: '"QR code won\'t scan"',
    desc: "Enter the activation code manually. Most providers include a text-based code alongside the QR code — use that instead.",
  },
  {
    title: '"Phone says locked"',
    desc: "Your device is carrier-locked. Contact your home carrier to request an unlock before you travel. This usually takes 24–48 hours.",
  },
];

// Holafly runs no affiliate programme we can join (impact: Airalo only — checked 9 Oct 2026),
// so its row links to our review rather than to a purchase page.
const esimRecommend = [
  { label: "Best overall",   name: "Airalo",        detail: `From ${priceFromLabel("airalo")}`,          href: link("airalo") },
  { label: "Unlimited data", name: "Holafly",       detail: `From ${unlimitedFromLabel("holafly")}`,     href: "/guides/esim/holafly-japan-review", cta: "Read review →", internal: true },
  { label: "Best value",     name: "eSIM Go",       detail: `From ${priceFromLabel("esimgo")}`,          href: link("esimgo") },
  { label: "Long stay",      name: "Sakura Mobile", detail: `From ${priceFromLabel("sakura")}`,          href: link("sakura") },
];

// Five questions, all sent as FAQPage structured data. Apple and Google support pages and
// Simbye's install guide, checked 29 Nov 2026; airport listings as read for japan-airport-sim-cards.
const faqItems = [
  {
    q: "How do I get an eSIM for Japan?",
    a: `Buy a Japan eSIM online before you fly, install it from the QR code on Wi-Fi at home, and when you land turn the line on and switch on Data Roaming for that line only. Simbye's install guide puts the install at about 2 minutes and the switch-on at about 30 seconds${WEEK_RANGE ? `, and a week with 3–10 GB costs about ${WEEK_RANGE} (prices checked ${pricesCheckedLabel()})` : ""}. The phone must take an eSIM (iPhone XS or later; Pixel 3a or later for a SIM card plus an eSIM) and be carrier-unlocked (Apple and Google help pages, checked 18 Dec 2026).`,
  },
  {
    q: "Should I buy my Japan eSIM before I fly, at the airport or in a store?",
    a: "Before you fly, online. Narita (33 places) and Haneda (10 places) mostly sell physical SIM cards and pocket Wi-Fi, with counter hours; Haneda Terminal 3 has one 24-hour eSIM vending machine. At the airport, AnyFone's JAPAN SIM costs ¥7,150 for 7 days unlimited (checked 14 Dec 2026). BIC Camera, Kojima and Sofmap sell IIJ's Japan Travel SIM Unlimited, a data-only physical nanoSIM at open pricing (IIJ, checked 18 Dec 2026). If you land without one, you can still buy a travel eSIM online and install it over airport Wi-Fi.",
  },
  {
    q: "Do I need to turn on data roaming for a Japan eSIM?",
    a: "Yes, on the Japan eSIM line only. Your phone counts the Japanese network a travel eSIM joins as roaming, so with Data Roaming off it shows signal but no internet; Simbye says turning it on costs nothing extra on its prepaid plans. Leave data roaming off on your home SIM: Apple warns you might still incur roaming fees from your home eSIM.",
  },
  {
    q: "When should I install my Japan eSIM — before I fly or after I land?",
    a: "Install it before you fly, at home on Wi-Fi: Apple requires a Wi-Fi network or hotspot to activate an eSIM. Keep the line off, then turn it on and make it your data line when you land. Check your provider's validity rule first: a few plans start counting days when you install, not when you arrive.",
  },
  {
    q: "Does my phone support an eSIM for Japan?",
    a: "Apple lists iPhone XS, iPhone XS Max, iPhone XR and later, and Google says Pixel 3a and later can use a SIM card and an eSIM together (2 eSIMs at once on Pixel 7 and later if the carrier allows). The phone must also be carrier-unlocked: on iPhone, Settings → General → About shows \"No SIM Restrictions\" next to Carrier Lock (checked 29 Nov 2026).",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/how-to-set-up-esim-japan") } });

export default function HowToSetUpEsimJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/how-to-set-up-esim-japan" />
        {hreflangLinks("/guides/esim/how-to-set-up-esim-japan")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/how-to-set-up-esim-japan" />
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
              route: "/guides/esim/how-to-set-up-esim-japan",
              headline: TITLE,
              description: DESCRIPTION,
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: TITLE, item: "https://www.japan-travel-kit.com/guides/esim/how-to-set-up-esim-japan" },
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            {H1}
          </h1>
          <p className={styles.heroSubtitle}>
            Buy it before you fly, install it from the QR code on Wi-Fi, switch it on with data roaming when you land.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "iPhone & Android", "Roaming & APN fixes"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>

        <EsimPageAnswer route="/guides/esim/how-to-set-up-esim-japan" />

        {/* First body paragraph: the answer with its numbers, before the step table. */}
        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <p className={styles.bodyText}>
            <strong>To get an eSIM for Japan, buy one online before you fly, install it from the QR code on Wi-Fi at
            home (about 2 minutes in Simbye&apos;s install guide), and when you land just turn on data roaming for that
            line (about 30 seconds).</strong>{" "}
            {WEEK_RANGE
              ? `A week with 3–10 GB costs about ${WEEK_RANGE}: ${planText(WEEK_3GB)} to ${planText(WEEK_10GB)}, prices checked ${pricesCheckedLabel()}.`
              : FROM
                ? `Japan data plans start from ${FROM} (prices checked ${pricesCheckedLabel()}).`
                : ""}{" "}
            Your phone needs to be an eSIM model (iPhone XS or later; Pixel 3a or later) and carrier-unlocked; the
            checklist and the 5 steps below are the same on iPhone and Android. If you are already in Japan, getting a
            Japanese eSIM works the same way: buy it online, install it over Wi-Fi, then switch it on.
          </p>
        </section>

        {/* Q: How do you get an eSIM for Japan before you fly? — checklist, buttons, then the 5 steps (R02, 18 Dec 2026) */}
        <section className={styles.comparisonSection} id="before-you-fly">
          <span className={styles.sectionLabel}>Checklist</span>
          <h2 className={styles.sectionTitle}>How Do You Get an eSIM for Japan Before You Fly?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Check two things before you buy (the phone is unlocked and takes an eSIM), install the eSIM at home on
            Wi-Fi, and leave two switches for arrival day: the Japan line on, and data roaming on for it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Check</th>
                    <th>iPhone</th>
                    <th>Android (Google Pixel)</th>
                    <th>When</th>
                  </tr>
                </thead>
                <tbody>
                  {checklistRows.map((r, i) => (
                    <tr key={r.check}>
                      <td className={styles.tdProvider}>{r.check}</td>
                      <td>{i === 0 ? <strong>{r.iphone}</strong> : r.iphone}</td>
                      <td>{i === 0 ? <strong>{r.android}</strong> : r.android}</td>
                      <td>{r.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKLIST_CHECKED} —{" "}
            <a href="https://support.apple.com/en-us/118227" target="_blank" rel="noopener noreferrer">Apple: Use eSIM while traveling internationally</a>,{" "}
            <a href="https://support.apple.com/en-us/118669" target="_blank" rel="noopener noreferrer">Apple: Set up eSIM on iPhone</a>,{" "}
            <a href="https://support.apple.com/en-us/108037" target="_blank" rel="noopener noreferrer">Apple: Find the EID</a>,{" "}
            <a href="https://support.apple.com/en-us/109037" target="_blank" rel="noopener noreferrer">Apple: Cellular data roaming options</a>,{" "}
            <a href="https://support.google.com/pixelphone/answer/10402530?hl=en" target="_blank" rel="noopener noreferrer">Google: Find your Pixel&apos;s EID</a>,{" "}
            <a href="https://support.google.com/pixelphone/answer/2926415?hl=en" target="_blank" rel="noopener noreferrer">Google: Mobile network settings (Roaming)</a>.
          </p>
        </section>

        <EsimPriceCtas placement="howto-checklist-ctas" lead="Checklist done? Buy your Japan eSIM:" />

        {/* The 5 steps, iPhone and Android side by side */}
        <section className={styles.comparisonSection} id="setup-at-a-glance">
          <span className={styles.sectionLabel}>5 steps</span>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.35rem" }}>The 5 Steps on iPhone and Android</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Do steps 1–3 at home and steps 4–5 after landing. Apple requires a Wi-Fi network or hotspot to activate
            an eSIM, so the install belongs on your home Wi-Fi, not in the arrivals hall.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>iPhone</th>
                    <th>Android (Google Pixel)</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {setupRows.map((r) => (
                    <tr key={r.step}>
                      <td className={styles.tdProvider}>{r.step}</td>
                      <td>{r.iphone}</td>
                      <td>{r.android}</td>
                      <td>{r.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {SETUP_CHECKED} —{" "}
            <a href="https://support.apple.com/en-us/118669" target="_blank" rel="noopener noreferrer">Apple: Set up eSIM on iPhone</a>,{" "}
            <a href="https://support.apple.com/en-us/118227" target="_blank" rel="noopener noreferrer">Apple: Use eSIM while traveling internationally</a>,{" "}
            <a href="https://support.google.com/pixelphone/answer/9449293" target="_blank" rel="noopener noreferrer">Google: Use dual SIMs on Pixel</a>,{" "}
            <a href="https://simbye.com/pages/how-it-works" target="_blank" rel="noopener noreferrer">Simbye: Install your eSIM</a> (times).
            The iPhone screens one by one are in{" "}
            <Link href="/guides/esim/japan-esim-iphone" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan eSIM for iPhone</Link> (5 steps and a not-working checklist);
            Galaxy and Pixel menus are in{" "}
            <Link href="/guides/esim/japan-esim-android" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan eSIM for Android</Link>.
          </p>
        </section>

        {/* I01 (8 Dec 2026): "how to buy esim japan" — the buying part of step 1 on its own. */}
        <section className={styles.bodySection} id="how-to-buy">
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>How Do You Buy an eSIM for Japan Online?</h2>
          <p className={styles.bodyText}>
            Pick a plan by trip length and data (days and GB), pay on the provider&apos;s site or app, and the QR code
            arrives by email or in the app; nothing is posted to you. Buy it while you are still on home Wi-Fi, a few days before the
            flight, so the install in step 2 happens at home.
          </p>
          <p className={styles.bodyText}>
            Two checks first: the phone must be an eSIM model (on iPhone, an EID number shows in Settings → General →
            About) and carrier-unlocked (Apple and Google support pages, checked {SETUP_CHECKED}). How many GB a trip
            needs is in the days table below; every provider side by side is in the{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>best eSIM for Japan</Link>{" "}
            comparison.
          </p>
        </section>

        {/* Q: Where to buy — online, airport or electronics store (merges the old airport section, R02 18 Dec 2026) */}
        <section className={styles.comparisonSection} id="where-to-buy">
          <span className={styles.sectionLabel}>Online, airport or store</span>
          <h2 className={styles.sectionTitle}>Where Can You Buy a Japan eSIM: Online, Airport or Store?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Online, before you fly: it is the only one of the three that sells eSIMs as a rule and keeps no opening
            hours. Japan&apos;s airports mostly sell physical SIM cards and pocket Wi-Fi (Haneda Terminal 3 has one
            24-hour eSIM machine), and the electronics-store tourist SIM is a physical nanoSIM.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>What you get</th>
                    <th>Japanese phone number?</th>
                    <th>Price</th>
                    <th>Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((r, i) => (
                    <tr key={r.where}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{r.where}</strong> : r.where}</td>
                      <td>{r.get}</td>
                      <td>{r.number}</td>
                      <td>{r.price}</td>
                      <td>{r.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {WHERE_CHECKED} (online prices {pricesCheckedLabel()}; airport lists and AnyFone {AIRPORT_CHECKED}) —{" "}
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer">Simbye: Japan eSIM</a>,{" "}
            <a href="https://www.sakuramobile.jp/travel/esim/" target="_blank" rel="noopener noreferrer">Sakura Mobile: Prepaid eSIM</a>,{" "}
            <a href="https://www.narita-airport.jp/en/service/internet/rental/" target="_blank" rel="noopener noreferrer">Narita Airport: SIM and Wi-Fi rental</a>,{" "}
            <a href="https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html" target="_blank" rel="noopener noreferrer">Haneda Airport: mobile rental</a>,{" "}
            <a href="https://anyfone.jp/en/pages/japan-physical-sim" target="_blank" rel="noopener noreferrer">AnyFone JAPAN SIM</a>,{" "}
            <a href="https://www.iij.ad.jp/en/news/pressrelease/2026/0617.html" target="_blank" rel="noopener noreferrer">IIJ: Japan Travel SIM Unlimited for BIC SIM</a>.
          </p>
        </section>

        <EsimPriceCtas placement="howto-where-ctas" lead="Buy online before you fly:" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Landed without an eSIM? You can still buy one online and install it over the airport Wi-Fi, then carry on
            from step 3 above.
          </p>
          <p className={styles.bodyText}>
            Counter by counter, with hours for each terminal, the options are in{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan airport SIM cards and eSIM
            </Link>
            . Landing at Narita after 21:00, when its counters have closed? The{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#after-9pm" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Narita airport SIM card
            </Link>{" "}
            section lists what is still open. If your phone cannot take an eSIM at all, a physical SIM card or a{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>pocket Wi-Fi</Link>{" "}
            is the route.
          </p>
        </section>

        <EsimDaysTable />

        <EsimCtaTop />

        {/* Q: Common mistakes after landing (roaming, APN) */}
        <section className={styles.comparisonSection} id="common-mistakes">
          <span className={styles.sectionLabel}>Common mistakes</span>
          <h2 className={styles.sectionTitle}>Why Does My Japan eSIM Show Signal but No Data?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Usually because Data Roaming is still off on the Japan eSIM line: Simbye&apos;s iPhone guide calls it the
            step travellers miss most often. The other five causes below each take one switch to fix.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Mistake</th>
                    <th>Fix</th>
                  </tr>
                </thead>
                <tbody>
                  {mistakeRows.map((r) => (
                    <tr key={r.mistake}>
                      <td className={styles.tdProvider}>{r.mistake}</td>
                      <td>{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {SETUP_CHECKED} —{" "}
            <a href="https://simbye.com/blogs/blog/how-to-install-and-activate-esim-on-iphone-step-guide-2025" target="_blank" rel="noopener noreferrer">Simbye: Install eSIM on iPhone</a>,{" "}
            <a href="https://simbye.com/pages/how-it-works" target="_blank" rel="noopener noreferrer">Simbye: Install your eSIM</a>,{" "}
            <a href="https://support.apple.com/en-us/118227" target="_blank" rel="noopener noreferrer">Apple: Use eSIM while traveling internationally</a>.
            The longer fixes are further down this page.
          </p>
        </section>

        {/* Device Compatibility */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compatibility</span>
          <h2 className={styles.sectionTitle}>Which Devices Support eSIM?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            eSIM works on most phones and cellular tablets released since 2018–2019. Check your model
            below before buying a plan. On any device, the quickest test is to open Settings: if you see
            an &ldquo;Add eSIM&rdquo; (or &ldquo;Add mobile plan&rdquo;) option, you&apos;re good to go.
          </p>
          {[
            { label: "iPhone", rows: iphoneModels, note: "Apple lists iPhone XS, XS Max, XR and later. In mainland China only iPhone 18 Pro, 18 Pro Max, iPhone Duo, iPhone 17e and iPhone Air support eSIM (Apple Support, checked 17 Nov 2026). iPhone 14 and later sold in the US are eSIM-only." },
            { label: "Android phones", rows: androidModels, note: "Phones bought from a mobile carrier may be carrier-locked — confirm your handset is unlocked before travelling." },
            { label: "iPad", rows: ipadModels, note: "Only Wi-Fi + Cellular iPads have an eSIM. If Settings has no 'Cellular' menu, your iPad is Wi-Fi only." },
            { label: "Android tablets", rows: androidTabletModels, note: "Look for 'Add eSIM' under Connections → SIM Manager (Samsung) or Network & internet → SIMs (Pixel)." },
          ].map((group) => (
            <div key={group.label} style={{ marginBottom: "1.5rem" }}>
              <p className={styles.stepTitle} style={{ marginBottom: "0.5rem" }}>{group.label}</p>
              <div className={styles.tableWrap}>
                <div className={styles.tableScroll}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>eSIM support</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((r) => (
                        <tr key={r.model}>
                          <td className={styles.tdProvider}>{r.model}</td>
                          <td>{r.esim}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>{group.note}</p>
            </div>
          ))}
        </section>

        {/* Device screens — this page is the whole flow; each device page has the screen-by-screen detail. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>iPhone &amp; Android</span>
          <h2 className={styles.sectionTitle}>Where Are the eSIM Settings on iPhone and Android?</h2>
          <p className={styles.bodyText}>
            On iPhone they are under <strong>Settings → Cellular</strong>; on a Google Pixel under{" "}
            <strong>Settings → Network &amp; internet → SIMs</strong>; on a Samsung Galaxy under{" "}
            <strong>Settings → Connections → SIM manager</strong>, with Data roaming in Connections → Mobile
            networks (Apple, Google and Simbye, checked {SETUP_CHECKED}). The 5 steps above are the whole flow.
          </p>
          <p className={styles.bodyText}>
            The screens one by one, with the iPhone models that take two eSIMs and the Data Roaming switch for the
            travel line, are in{" "}
            <Link href="/guides/esim/japan-esim-iphone" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM on iPhone: setup steps
            </Link>
            . The Galaxy and Pixel menus, and which Android phones take an eSIM, are in{" "}
            <Link href="/guides/esim/japan-esim-android" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM for Android: Galaxy and Pixel steps
            </Link>
            . A cellular iPad or Android tablet follows the same flow; its screens are below.
          </p>
        </section>

{/* iPad Setup */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>iPad</span>
          <h2 className={styles.sectionTitle}>How Do You Set Up an eSIM on iPad?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The process is almost identical to iPhone. A cellular iPad with a Japan eSIM makes an
            excellent navigation and translation device — the larger screen is much easier for reading
            station maps and using camera translation on menus — and it gives you reliable LTE for
            streaming on the shinkansen, where the free Wi-Fi is inconsistent.
          </p>
          <div className={styles.stepsList}>
            {ipadSteps.map((step, i) => (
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

        {/* Android Tablet Setup */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Android tablets</span>
          <h2 className={styles.sectionTitle}>How Do You Set Up an eSIM on an Android Tablet?</h2>
          <p className={styles.bodyText}>
            eSIM profiles are device-specific, so your tablet needs its own plan (or a hotspot from
            your phone — providers word their hotspot allowances differently, and our{" "}
            <Link href="/guides/esim/japan-esim-business">eSIM for a business trip to Japan</Link> guide
            compares them for a tethered laptop). On a <strong>Samsung Galaxy Tab</strong>, add it under
            Settings → Connections → SIM manager, scan the QR code, then keep the profile off until you
            land. On a <strong>Google Pixel Tablet</strong>, use Settings → Network &amp; internet → SIMs. The
            Galaxy and Pixel screens are in the Android guide linked above.
          </p>
          <p className={styles.bodyText}>
            Tablets bought from a mobile carrier (T-Mobile, Verizon, EE and so on) may be carrier-locked
            and unable to use a Japanese eSIM. Tablets bought directly from the manufacturer or an
            unlocked retailer almost always work without issue. The same two conditions decide it for
            phones — see{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              does Japan have eSIM (networks, bands and phones)
            </Link>{" "}
            for the hardware and carrier-lock checks to run before you buy anything.
          </p>
        </section>

        {/* Dual SIM tips */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Dual SIM</span>
          <h2 className={styles.sectionTitle}>Can You Use Your Home SIM and a Japan eSIM Together?</h2>
          <div className={styles.stepsList}>
            {dualSimTips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* When to Activate */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Activation</span>
          <h2 className={styles.sectionTitle}>When Should You Turn the Japan eSIM On?</h2>
          <p className={styles.bodyText}>
            Right after your plane lands, not before: the eSIM only connects in Japan. Turn the line on,
            switch on Data Roaming for it and pick it for mobile data; Simbye&apos;s guide puts this at about
            30 seconds. On Simbye the validity days only start at this point, which is one more reason to
            leave the line off until you arrive.
          </p>
          <p className={styles.bodyText}>
            If you want to keep your home SIM active for calls and texts, leave it enabled alongside
            your Japan eSIM. Set your Japan eSIM as the default for &ldquo;Cellular Data&rdquo; so all
            internet traffic uses the Japan plan.
          </p>
        </section>

        {/* Troubleshooting */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Troubleshooting</span>
          <h2 className={styles.sectionTitle}>What Should You Try First If the eSIM Will Not Connect?</h2>
          <div className={styles.stepsList}>
            {troubleshootItems.map((item, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{item.title}</p>
                  <p className={styles.stepDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fix Steps */}
        {fixSteps.map((fix, fi) => (
          <section key={fi} className={styles.installSection}>
            <span className={styles.sectionLabel}>Step-by-step fix</span>
            <h2 className={styles.sectionTitle}>{fix.title}</h2>
            <div className={styles.stepsList}>
              {fix.steps.map((step, i) => (
                <div key={i} className={styles.stepCard}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div className={styles.stepBody}>
                    <p className={styles.stepDesc}>{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Fix 4: APN */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Fix 4</span>
          <h2 className={styles.sectionTitle}>Fix 4: Which APN Settings Do Japan eSIMs Use?</h2>
          <p className={styles.bodyText}>
            Most major Japan eSIM providers auto-configure APN settings during installation.
            However, if your data isn&apos;t working and everything else looks correct, it&apos;s worth
            verifying the APN manually. Here are the correct settings per provider:
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>APN Setting</th>
                  </tr>
                </thead>
                <tbody>
                  {apnRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider}>{row.provider}</td>
                      <td className={row.apn === "Auto-configured" ? styles.ftSim : styles.tdPrice}>{row.apn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>To manually set APN on iPhone:</strong> Go to Settings → Cellular → Cellular Data
            Network → APN. Enter the APN value from the table above. Leave username and password blank
            unless your provider specifies otherwise.
          </p>
          <p className={styles.bodyText}>
            <strong>To manually set APN on Android:</strong> Go to Settings → Network &amp; Internet →
            SIMs → [Your eSIM] → Access Point Names. Tap the + icon to add a new APN and enter
            the values provided.
          </p>
        </section>

        {/* Fix 5: Carrier-Locked Phone */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fix 5</span>
          <h2 className={styles.sectionTitle}>Fix 5: What If Your Phone Is Carrier-Locked?</h2>
          <p className={styles.bodyText}>
            If your phone shows &ldquo;No Service&rdquo; or &ldquo;SIM Not Supported&rdquo; despite the eSIM being
            properly installed and activated, your device may be carrier-locked. This means
            your home carrier has restricted the phone to only use their own SIM cards.
          </p>
          <div className={styles.stepsList}>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>1</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>Check if your phone is locked</p>
                <p className={styles.stepDesc}>
                  iPhone: go to Settings → General → About → Carrier Lock. If it says
                  &ldquo;No SIM Restrictions&rdquo;, your phone is unlocked. Android: try inserting a
                  different carrier&apos;s SIM — if it works, you&apos;re unlocked.
                </p>
              </div>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>2</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>Request an unlock from your carrier</p>
                <p className={styles.stepDesc}>
                  Contact your home carrier before you travel. Most carriers will unlock phones
                  that have completed their contract period. Processing can take 1–5 business days.
                </p>
              </div>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>3</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>Alternative: rent a Pocket WiFi</p>
                <p className={styles.stepDesc}>
                  If you can&apos;t unlock your phone in time, a{" "}
                  <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>Pocket WiFi device</Link>{" "}
                  from the airport or hotel works independently of your phone&apos;s lock status.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact support */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Escalation</span>
          <h2 className={styles.sectionTitle}>Still Not Working? Who Do You Contact?</h2>
          <p className={styles.bodyText}>
            If none of the fixes above work, contact your provider. Most issues are configuration
            problems rather than faulty eSIMs, but support can reissue a profile or refund a plan
            that never connected.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>Support Channel</th>
                  </tr>
                </thead>
                <tbody>
                  {supportRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider}>{row.provider}</td>
                      <td>{row.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Which eSIM Should I Get */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Recommendations</span>
          <h2 className={styles.sectionTitle}>Which eSIM Should I Get?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            Once you know how to install an eSIM, the next question is which provider to use.
            Here are our top picks for Japan:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Best For", "Provider", "Details", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {esimRecommend.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdNetwork}>{r.label}</td>
                      <td className={styles.tdProvider}>{r.name}</td>
                      <td>{r.detail}</td>
                      <td>
                        {r.internal ? (
                          <Link href={r.href} className={styles.tableBtn}>
                            {r.cta}
                          </Link>
                        ) : (
                          <a
                            href={r.href}
                            className={styles.tableBtn}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                          >
                            Get deal →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Not sure which to pick?{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Read our full comparison →
            </Link>{" "}
            Prices by trip type, and buying at the airport against buying before you fly, are side by side in the{" "}
            <Link href="/guides/esim" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM guide
            </Link>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            If your phone cannot take an eSIM, the{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan SIM card vs eSIM
            </Link>{" "}
            guide covers the physical-card route. Setting up for a longer trip, check the validity before you
            install:{" "}
            <Link href="/guides/esim/japan-esim-2-weeks" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM for 2 weeks
            </Link>{" "}
            lists the plans that last all 14 days.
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
            <Link href="/guides/esim/japan-esim-iphone" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <line x1="10.5" y1="5" x2="13.5" y2="5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan on iPhone (2026): Setup &amp; Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/airalo-japan-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo Japan Review 2026: Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="9" height="14" rx="1" />
                  <rect x="13" y="5" width="9" height="14" rx="1" />
                  <line x1="11" y1="12" x2="13" y2="12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Pocket WiFi vs eSIM for Japan: Which Should You Get?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan-reddit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan Reddit 2026: Picks, Networks, Prices</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Ready to pick your Japan eSIM?</h2>
            <p className={styles.ctaBannerDesc}>
              Compare Airalo, Holafly, eSIM Go, and Sakura Mobile on price, coverage, and features —
              all in one place.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              View Full eSIM Comparison →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
