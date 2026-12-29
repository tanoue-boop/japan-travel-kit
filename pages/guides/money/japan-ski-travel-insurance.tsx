import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  galaNaebaSkiDayTripTokyo,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  hakubaSkiSnowboardRental,
  karuizawaSkiSnowDayTour,
  klookEsim,
  nisekoHirafuLiftPassBusTour,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  spicyHakubaSkiRental,
  teineAllInclusiveSkiDayTrip,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import Stay22Map from "../../../components/Stay22Map";

// The same SafetyWing ambassador link the other two insurance guides use — it is
// the only approved insurance affiliate on this site. Heymondo and World Nomads
// are named and compared on their own published policy wording, but deliberately
// get no outbound link here: neither programme is approved yet, so there is no
// raw URL to create. See best-travel-insurance-japan.tsx for the same pattern.
const SAFETYWING_URL = "https://safetywing.com/nomad-insurance?referenceID=26614156&utm_source=26614156&utm_medium=Ambassador";
const SPONSORED_REL = "sponsored nofollow noopener noreferrer";

// Klook CTAs. Ski day trips and rental packages sit in the 6.5% tours band, and
// they are the thing a reader books immediately after settling the insurance.
const DAY_TRIP_URL = hakubaSkiResortDayTourTokyo.url;
const RENTAL_URL = nisekoSkiSnowboardRental.url;

// R03 (28 Nov 2026): the same-day block under the comparison table — lift + rental and transfer (6.5% / 5%)
// and Klook eSIM (20%). Card wording is the English text of the same products in WinterSkiSameDayCards,
// which was confirmed on the Klook listings; no prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  { kind: "Lift + rental", label: nisekoLiftTicketGearDelivery.title, ctaLabel: "Check Niseko lift + rental →", why: "A Hirafu and Hanazono lift ticket with a ski or snowboard set; the shop brings the gear to your Niseko hotel after a call the day before.", url: nisekoLiftTicketGearDelivery.url },
  { kind: "Bus + lift + rental", label: "Hakuba Happo-one: bus from Tokyo + lift + rental", ctaLabel: "Check the Happo-one package →", why: "The round-trip coach from Tokyo, Happo-one's lift ticket and a ski or snowboard set in one checkout.", url: hakubaHapponeBusLiftRental.url },
  { kind: "Airport transfer", label: "Niseko shuttle bus from New Chitose", ctaLabel: "Check the Niseko shuttle →", why: "A direct coach between New Chitose Airport and Niseko, with ski equipment and one piece of luggage per person in the booking.", url: nisekoResortShuttleBus.url },
  { kind: "eSIM", label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", why: "Lift holds for wind, held trains and pick-up changes all reach your phone on the morning itself.", url: klookEsim.url },
];

// Retitled 6 Nov 2026 (task jtk-20261106-A24) for the searches this page should own: "best
// travel insurance for skiing in japan", "travel insurance for snowboarding in japan" and
// "best travel insurance for a family ski trip to hokkaido". SafetyWing's prices, add-on rules
// and Complete commitment were re-read that day (SW_CHECKED). The rest:
// Every figure and quotation on this page was read on 25 October 2026:
//  - SafetyWing's covered-activities list, the off-piste and heli-skiing
//    exclusions, the helmet and on-piste condition, the Adventure Sports Add-On
//    price, the search-and-rescue answers for both plans, the plan limits and
//    the headline prices: safetywing.com (the Nomad Insurance page, its FAQ and
//    the Nomad Insurance Complete page);
//  - World Nomads' per-plan activity lists and benefit limits: worldnomads.com's
//    own ski/snowboard activity page and its covered-activities help page;
//  - Heymondo's standard cover, its Adventure sports add-on list, its search and
//    rescue limit, its medical maximum and its deductible: heymondo.com's own
//    international and annual travel insurance pages;
//  - the Niseko Rules, the backcountry gate system and the rescue charge:
//    niseko.ne.jp, the resorts' own rules page;
//  - Saitama Prefecture's helicopter rescue fee: pref.saitama.lg.jp's own page on
//    the ordinance; Nagano's position on who pays: pref.nagano.lg.jp.
//
// Re-read 13 Nov 2026 (task jtk-20261113-R03), off safetywing.com/nomad-insurance/policy
// (Essential description of cover) and safetywing.com/nomad-insurance/faq: the skiing and
// snowboarding entries and their off-piste wording, the safety-equipment condition, the
// search-and-rescue exclusion (helicopter named), Complete's ski-resort search and rescue,
// lost checked luggage limits, child and group rules, the add-on price and the plan prices.
// The earlier quotation "as long as you're on piste and wearing a helmet" no longer appears
// on those pages, so it was replaced with the current wording. Niseko Rules re-read the same
// day on niseko.ne.jp. World Nomads' ski page now redirects to a general page, so its values
// stay dated 25 Oct 2026.
const CHECKED = checkedLabel("2026-10-25");
// Re-read 20 Nov 2026 (task jtk-20261120-R04) on safetywing.com/nomad-insurance/faq and /policy:
// the US$62.72 / US$177.50 prices, the off-piste wording, the "doesn't cover search and rescue"
// answer, the helicopter exclusion, Complete's ski-resort rescue, the US$10 add-on, the luggage
// limits and the child rule are all unchanged, so SW_CHECKED moves to that date.
// Re-read 28 Nov 2026 (task jtk-20261128-R03) by node fetch: safetywing.com/nomad-insurance/faq and /policy
// (prices, the skiing/snowboarding off-piste wording, the helicopter search-and-rescue exclusion, Complete's
// ski-resort rescue, the add-on list, "subscription plans (as opposed to fixed-date plans)", and the new line
// "We are not able to add or remove add-ons for policies that are already active"); niseko.ne.jp/en/niseko-rules/
// (¥100,000 minimum, children rule); pref.saitama.lg.jp (¥8,000 per 5 min, from 1 Apr 2024); and JNTO's
// www.jnto.go.jp/emergency/eng/mi_guide.html (119 / 110, Japan Visitor Hotline 050-3816-2787 24/7 in English,
// Chinese and Korean, the medical-institution search with language and "Emergency room 24 hours" filters,
// cash-only clinics, and the two Tokio Marine International Assistance cost cases of ¥7.5m and ¥10m).
// The home-country and resort-rule tables were not re-read that day and keep R04_CHECKED.
// Re-read 6 Dec 2026 (task jtk-20261206-R02) by node fetch: safetywing.com/nomad-insurance/faq and /policy (prices,
// off-piste wording, helicopter exclusion, Complete's ski-resort rescue, luggage limits, age limits 69 / under 64,
// free children 14 days–9 years); worldnomads.com/usa ski page (Standard on/off piste within resort boundaries,
// Explorer backcountry, US$125k/150k/250k medical, US$400k/500k/700k evacuation, US$1k/2k/3k gear, lift-ticket
// reimbursement on Explorer/Epic when 50%+ of slopes close 8 hours) and its family-plan help page (adults 69 or younger,
// up to 7 dependent children under 25); heymondo.com international (US$10m medical, US$2,500 baggage, US$10,000 search
// and rescue, age 69 up to 29 days / 49 for 30+ days, sledding in ski resorts only) and the US Gallagher annual page
// (downhill skiing and snowboarding named, search and rescue up to US$5,000). These now feed the comparison table.
// Re-read 13 Dec 2026 (task jtk-20261213-R05) by node fetch: safetywing.com/nomad-insurance/faq and /policy (US$62.72 /
// US$177.50, the US$10 per 28 days add-on for subscriptions, off-piste and heli-skiing kept on the add-on's exclusion list,
// "Search and rescue services including air transfer services via helicopter" excluded, US$100,000 lifetime evacuation,
// the alcohol/drugs exclusion and the "failure to use proper safety gear (including helmets)" exclusion); the World Nomads
// US ski page (Standard lists "heli" and off piste within resort boundaries; Explorer backcountry and helicopter/snow cat,
// evacuation US$400k/500k/700k); Heymondo international (US$10m medical, US$2,500 baggage, US$10,000 search and rescue,
// sledding in ski resorts) and the US Gallagher annual page (downhill skiing, snowboarding, search and rescue US$5,000);
// niseko.ne.jp rules (¥100,000 minimum, helmet and beacon); Saitama's ¥8,000 per 5 minutes (about 1 hour average);
// JNTO's ¥7.5m / ¥10m cases; and the Consumer Affairs Agency's 26 Dec 2023 notice citing the National Ski Safety
// Council's 2022/23 season report (self-falls about 80%; skiing: sprains 58.1%, lower limbs 74.0%; snowboarding:
// fractures 45.8%, upper limbs 69.8%; head injuries 5.9% vs 10.9%).
const SW_CHECKED = checkedLabel("2026-12-13");
const R02_CHECKED = "2026-12-06";
const R05_CHECKED = "2026-12-13";
const CAA_URL = "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_074";
const LAST_CHECKED = "2026-11-28";
const R04_CHECKED = "2026-11-20";
const JNTO_MEDICAL_URL = "https://www.jnto.go.jp/emergency/eng/mi_guide.html";
// R06 (29 Dec 2026): read that day by node fetch — safetywing.com/nomad-insurance/faq (US$62.72 / 4 weeks; snowboarding
// "not covered off-piste and/or against the advice of the local ski school or local authoritative body"; ski/snowboard
// jumping and acrobatics on the US$10 per 28 days add-on, subscriptions only, with off-piste still excluded; "you can
// purchase it anytime, whether or not you're already abroad", Essential cover "only starts when you leave your home
// country"; add-ons cannot be added to or removed from an active policy; group members only at a purchase point) and
// /policy (certified, official paths only; helmet as the sport requires; search and rescue by helicopter excluded); the
// World Nomads US ski page (snowboarding "dry slope, heli, and on piste or off piste within resort boundaries" on Standard;
// terrain parks, jumping and backcountry by helicopter/snow cat on Explorer; cover from 12:01 a.m. local time the day
// after purchase, "at least the day before you need coverage"); Heymondo's international page (sledding in ski resorts,
// search and rescue to US$10,000) and US Gallagher annual page (snowboarding named; one search and rescue to US$5,000).
// Heymondo's helpdesk answers on buying while abroad (tick "Already abroad"; a 72-hour grace period from purchase; dates
// cannot be changed after purchase) return 403 to node fetch and were read through the search index the same day.
const R06_CHECKED = "2026-12-29";
const R06_LABEL = checkedLabel(R06_CHECKED);

// R06 (29 Dec 2026): snowboarding by plan — the snowboarding queries sit at positions 13–44.
const snowboardRows = [
  {
    plan: "Bottom line",
    piste: "Covered on every plan below that names snowboarding.",
    park: "SafetyWing only with its US$10 add-on; World Nomads only on Explorer.",
    offPiste: "Only World Nomads Standard and Explorer name it, inside the resort boundary.",
    backcountry: "Only World Nomads Explorer names the backcountry, by helicopter or snowcat too.",
  },
  {
    plan: "SafetyWing Essential",
    piste: "Covered: snowboarding is on the covered-activities list, with a helmet worn as the sport requires.",
    park: "Not on the base plan.",
    offPiste: "Excluded: \"not covered off-piste\"; cover is only on certified, official paths.",
    backcountry: "Excluded, and search and rescue — including by helicopter — is excluded.",
  },
  {
    plan: "SafetyWing Essential + Adventure Sports Add-On",
    piste: "Covered.",
    park: "Ski/snowboard jumping and skiing/snowboarding acrobatics named. US$10 per 28 days, subscriptions only.",
    offPiste: "Still excluded: off-piste is on the add-on's own exclusion list.",
    backcountry: "Still excluded, as is heli-skiing.",
  },
  {
    plan: "World Nomads Standard (US residents)",
    piste: "Covered: \"dry slope, heli, and on piste\".",
    park: "Not on Standard; terrain parks, jumping and free-style are Explorer activities.",
    offPiste: "Covered \"off piste within resort boundaries\".",
    backcountry: "Not on Standard.",
  },
  {
    plan: "World Nomads Explorer (US residents)",
    piste: "Covered.",
    park: "Covered: acrobatics, free-style, jumping and riding in a terrain park within a resort.",
    offPiste: "Covered.",
    backcountry: "Covered: backcountry, outside the resort boundary, and access by helicopter or snowcat.",
  },
  {
    plan: "Heymondo International",
    piste: "Not named: the standard list names sledding in ski resorts only. Get snowboarding confirmed in writing.",
    park: "Not named.",
    offPiste: "Not addressed on the plan page.",
    backcountry: "Not addressed; search and rescue up to US$10,000 if you are lost during the trip.",
  },
  {
    plan: "Heymondo Annual (US residents, with Gallagher)",
    piste: "Covered: snowboarding is named among included activities.",
    park: "Not named on the plan page.",
    offPiste: "Not addressed on the plan page.",
    backcountry: "Not addressed; one search and rescue up to US$5,000, for an activity within your abilities.",
  },
];

// R06 (29 Dec 2026): buying before or after you leave, from each insurer's own FAQ or help page.
const buyRows = [
  {
    plan: "Bottom line",
    abroad: "All three sell to travellers who have already left home.",
    starts: "SafetyWing when you leave home; World Nomads the next day; Heymondo 72 hours after purchase.",
    later: "Choose add-ons, family members and the plan level when you buy.",
  },
  {
    plan: "SafetyWing Nomad Insurance",
    abroad: "Yes: \"you can purchase it anytime, whether or not you're already abroad\" (Essential and Complete).",
    starts: "Essential cover only starts once you leave your home country.",
    later: "Add-ons cannot be added to or removed from an active policy — stop it and buy a new one. Group members only at a purchase point.",
  },
  {
    plan: "World Nomads (US residents)",
    abroad: "Yes: online \"anytime, from anywhere in the world\", including after the trip has started.",
    starts: "12:01 a.m. local time the day after you buy — so buy at least the day before your first ski day.",
    later: "Not stated on the ski page; pick Explorer at purchase if you plan to ride a backcountry gate.",
  },
  {
    plan: "Heymondo",
    abroad: "Yes: tick \"Already abroad\" in the dates field.",
    starts: "A 72-hour grace period applies from purchase before cover takes effect.",
    later: "Travel dates cannot be changed once the policy is bought.",
  },
];

// The cover-item table: one row per thing a ski trip in Japan actually claims for.
// Only values read on SafetyWing's own policy wording and FAQ; anything those pages do
// not state is "Check the policy wording", never a guess.
// R04 (20 Nov 2026): the last column is now the question to ask of any policy, not a
// third insurer's values — World Nomads and Heymondo stay in the side-by-side table below.
const coverRows = [
  {
    item: "Bottom line",
    essential: "Covers on-piste skiing and snowboarding for medical treatment and medical evacuation. No search and rescue, no off-piste.",
    complete: "Adds search and rescue at a recognised ski resort. A 12-month plan, not a single-trip one.",
    other: "Is skiing named, where is the off-piste line drawn, and is rescue a separate benefit?",
  },
  {
    item: "Medical treatment and evacuation in Japan",
    essential: "Covered for skiing and snowboarding on marked runs. Evacuation to the nearest adequate hospital up to US$100,000 lifetime.",
    complete: "Covered, with search and rescue at a recognised ski resort added under the evacuation benefit.",
    other: "Is there a cashless (direct billing) service? JNTO notes clinics are generally cash only, and without cover you may be charged the full amount.",
  },
  {
    item: "On-piste skiing and snowboarding",
    essential: "Covered. Both are in the covered-activities list. Safety equipment such as a helmet must be worn as the sport requires.",
    complete: "Covered. Sports are included without an add-on; professional and high-risk activities are excepted.",
    other: "Included as standard, or a paid winter-sports add-on? Many home-country policies sell it as an add-on (see the next table).",
  },
  {
    item: "Snowboard park: jumps and acrobatics",
    essential: "Only with the US$10 per 28 days Adventure Sports Add-On, which names ski/snowboard jumping, ski-flying and skiing/snowboarding acrobatics. Subscription plans only, not fixed-date plans.",
    complete: "Sports covered without an add-on; professional and high-risk activities are excepted.",
    other: "Are jumps, rails and terrain parks named, or only \"recreational\" riding?",
  },
  {
    item: "Adding ski cover after you buy",
    essential: "Not possible: add-ons cannot be added to or removed from an active policy. Stop it and buy a new one with the add-on.",
    complete: "No add-on needed for sports.",
    other: "Must winter sports be chosen at quote? Several Australian and UK policies say yes (see the next table).",
  },
  {
    item: "Off-piste inside the resort boundary",
    essential: "Excluded: \"not covered off-piste\". The US$10 Adventure Sports Add-On keeps off-piste on its exclusion list.",
    complete: "Check the policy wording.",
    other: "Does \"off-piste\" mean outside marked runs, or outside the resort boundary? The two are different lines.",
  },
  {
    item: "Backcountry (through a resort gate)",
    essential: "Excluded: off-piste means outside marked territory or against the advice of the ski school or authority.",
    complete: "Check the policy wording. Search and rescue during off-site winter sports is not covered.",
    other: "Is a guide required? Is a gate that the resort has closed treated as \"against local advice\"?",
  },
  {
    item: "Helicopter rescue / search and rescue",
    essential: "Not covered. The exclusions name search and rescue \"including air transfer services via helicopter\". Medical evacuation to a hospital is covered to US$100,000 lifetime.",
    complete: "Covered at a recognised ski resort or similar winter sports resort. Not at sea, not during off-site winter sports.",
    other: "Is search and rescue a named benefit with its own limit, separate from medical evacuation?",
  },
  {
    item: "Skis, board or rental gear lost or stolen",
    essential: "No named ski-equipment benefit. Lost checked luggage up to US$3,000 per period, US$500 per item.",
    complete: "Check the policy wording.",
    other: "Is there a ski-equipment limit, and does it cover hired gear and unattended gear?",
  },
  {
    item: "Unused lift pass or ski school after an injury",
    essential: "Not listed in the description of cover. Check the policy wording.",
    complete: "Check the policy wording.",
    other: "Is a pro-rata refund for unused lift passes, hire and lessons listed?",
  },
  {
    item: "Runs or lifts closed by bad weather",
    essential: "Not listed in the description of cover. Check the policy wording.",
    complete: "Check the policy wording.",
    other: "Is piste closure (lack of snow or weather) a listed benefit, and from which date?",
  },
];

// R04 (20 Nov 2026): what home-country policies do with skiing, from each insurer's own page or
// policy wording PDF, read 20 Nov 2026. No prices: none are published as list prices. Cover-More
// (Australia) was left out because its page could not be read; Allianz US gives only exclusions.
const countryRows = [
  {
    country: "Bottom line",
    insurer: "Australia, Singapore, UK: a paid add-on. US: varies by plan.",
    rule: "Skiing and snowboarding are usually a separate winter-sports option that you add when you buy, not later.",
    offPiste: "Usually excluded, or only within the resort boundary.",
  },
  {
    country: "Australia",
    insurer: "Allianz Partners Australia — Snow Pack",
    rule: "\"Standard policies don't provide cover for your participation in snow sport activities.\" The Snow Pack is an option on Comprehensive, Multi Trip and Domestic plans, and adds snow-sport equipment, unused lift passes, hire and tuition after injury, and lift closures over 24 hours for lack of snow.",
    offPiste: "Excluded: activities \"which involve going off-piste or back-country\". Cover is for marked, open slopes within resort boundaries.",
  },
  {
    country: "Australia",
    insurer: "Fast Cover — Snow Sports Plus",
    rule: "\"You must choose snow sports at quote\"; without it \"You will not have cover.\" Adds own equipment, pre-paid lift passes after injury and whole-resort lift closures over 24 hours.",
    offPiste: "Off-piste, backcountry, cat and heli skiing only with a professional snow sport instructor.",
  },
  {
    country: "Singapore",
    insurer: "MSIG TravelEasy Flex — Adventurous Activities Cover",
    rule: "Winter sports are excluded unless covered under the optional Adventurous Activities Cover (section 33). Sports equipment, including skis and snowboards, is a separate benefit, except during use.",
    offPiste: "Excluded: skiing and snowboarding are covered only if not done in off-piste, ungroomed or unpatrolled areas.",
  },
  {
    country: "United Kingdom",
    insurer: "Post Office — Winter sports cover",
    rule: "\"winter sports cover is a mandatory add-on for skiing and snowboarding trips\" at an additional cost, with own or hired gear, ski pass, piste closure and avalanche cover.",
    offPiste: "Covered \"as long as you're within the resort's boundaries and in recognised areas\".",
  },
  {
    country: "United Kingdom",
    insurer: "Staysure — Optional Winter Sports Cover",
    rule: "Optional, for an additional premium and only if shown on your Validation Certificate; not available on Basic annual policies. Adds ski equipment, ski pack, hire, piste closure and avalanche sections.",
    offPiste: "Only within the confines of the ski resort; not in areas rated avalanche risk 3 or above.",
  },
  {
    country: "United States",
    insurer: "World Nomads (US residents)",
    rule: "Skiing and snowboarding included on the Standard plan. Lift-ticket reimbursement and slope-closure cover are on the Explorer and Epic plans only.",
    offPiste: "On or off piste within resort boundaries on Standard; backcountry and heli or cat access on Explorer or higher.",
  },
  {
    country: "United States",
    insurer: "Allianz Travel Insurance (US)",
    rule: "Its ski page lists exclusions rather than an add-on; skis and boards are covered only while checked with a travel carrier, and warm weather melting the snow is not covered.",
    offPiste: "Excluded: skiing or snowboarding outside marked trails, or in an area accessed by helicopter.",
  },
];

// R04 (20 Nov 2026): each area's own published gate and out-of-bounds rules, read that day on the
// resorts' official pages (niseko.ne.jp, hakubavalley.com, happo-one.jp terms PDF, nozawaski.com,
// gala.co.jp, princehotels.co.jp Naeba). GALA Yuzawa's live page states the ban only; its old
// PDFs with penalties now return 404, so no penalty or charge is given for it.
const resortRows = [
  {
    area: "Bottom line",
    gate: "Leave the marked area only through a designated gate, and never under a rope.",
    penalty: "Lift pass confiscated or suspended, and you can be asked to leave.",
    rescue: "Rescue outside the boundary is billed to you at every area listed that states a rule.",
  },
  {
    area: "Niseko United (Hirafu, Village, Annupuri, Hanazono)",
    gate: "\"Always use gates when entering backcountry areas. Do not duck boundary ropes.\" Backcountry is prohibited when the gates are closed; elementary-school children only with an older companion.",
    penalty: "Lift pass can be confiscated and a new one refused.",
    rescue: "\"A minimum of ¥100,000\" for search and rescue in backcountry areas.",
  },
  {
    area: "Hakuba Valley",
    gate: "Backcountry gates at ABLE Hakuba Goryu, Happo-one, Tsugaike, Hakuba Norikura and Hakuba Cortina only; access from Jigatake, Kashimayari, Sanosaka, Hakuba47 and Iwatake is prohibited. A mountain-climbing registration form is required.",
    penalty: "Lift ticket suspended and you are asked to leave the resort.",
    rescue: "If a private rescue team is dispatched, costs are borne by the person rescued. Happo-one's terms list patrol rescue at ¥20,000 per hour per rescuer and ¥50,000 per hour per snowcat.",
  },
  {
    area: "Nozawa Onsen",
    gate: "Backcountry only through the access gates at the top of the Yamabiko area; ducking under the ropes is \"strictly PROHIBITED\".",
    penalty: "Lift ticket may be confiscated, you may be removed from the resort or denied entry.",
    rescue: "Rescue goes through the village council and the police, and \"rescue costs will be incurred\"; no amount published.",
  },
  {
    area: "Yuzawa — GALA Yuzawa",
    gate: "No backcountry gate. Off-limits areas are closed to skiing for avalanche and getting-lost risk; never cross the poles or nets.",
    penalty: "Not stated on the current page.",
    rescue: "Not stated on the current page.",
  },
  {
    area: "Yuzawa — Naeba (Prince)",
    gate: "Leave the managed area only through the designated gate, with a climbing plan handed to the patrol.",
    penalty: "Lift ticket may be taken back; no refund for entering off-limits areas.",
    rescue: "All search and rescue costs are owed by the person rescued; no amount published.",
  },
];

// R02 (6 Dec 2026): the comparison table, now with lift pass and age columns, every cell from the insurer's own
// page read that day (see the R02 note at SW_CHECKED). Row 1 is the conclusion row.
const skiRows = [
  {
    provider: "Bottom line",
    skiing: "Standard on SafetyWing and World Nomads; Heymondo's international plan page does not name skiing.",
    offPiste: "Only World Nomads names it: inside resort boundaries on Standard, backcountry on Explorer.",
    rescue: "Heymondo is the only one with a named search-and-rescue limit; SafetyWing Essential has none.",
    gear: "Only World Nomads names gear limits (US$1,000–3,000).",
    lift: "Only World Nomads Explorer and Epic name lift-ticket reimbursement.",
    age: "SafetyWing Essential to 69; Heymondo to 69 for trips up to 29 days.",
  },
  {
    provider: "SafetyWing Nomad Insurance Essential",
    skiing: "Standard: skiing and snowboarding are in the covered-activities list, with a helmet worn as the sport requires. Jumps and acrobatics need the US$10 per 28 days Adventure Sports Add-On (subscriptions only).",
    offPiste: "Excluded: \"not covered off-piste and/or against the advice of the local ski school or local authoritative body\". The add-on keeps off-piste and heli-skiing excluded.",
    rescue: "No search and rescue, including by helicopter. Medical evacuation to the nearest adequate hospital up to US$100,000 lifetime.",
    gear: "No named ski-equipment benefit. Lost checked luggage up to US$3,000 per period, US$500 per item.",
    lift: "Not listed in the description of cover.",
    age: "14 days to 69 at purchase. One child aged 14 days to 9 years per adult (two per group) at no extra cost.",
  },
  {
    provider: "SafetyWing Nomad Insurance Complete",
    skiing: "Standard: sports covered without an add-on; professional and high-risk activities are excepted.",
    offPiste: "Not stated on the FAQ. Search and rescue during off-site winter sports is not covered.",
    rescue: "Search and rescue covered at a recognised ski resort or similar winter sports resort, under the evacuation benefit; no separate limit stated on the FAQ.",
    gear: "Lost luggage up to US$500 per item, US$6,000 lifetime; no named ski-equipment benefit.",
    lift: "Not listed on the FAQ.",
    age: "Available under 64; 12-month commitment.",
  },
  {
    provider: "World Nomads Standard (US residents)",
    skiing: "Standard: skiing (including heli and snowblading) and snowboarding on every plan.",
    offPiste: "On piste or off piste within resort boundaries; the activity list also names \"heli\". Backcountry outside the boundary, and helicopter or snowcat access to it, is not on this plan.",
    rescue: "Emergency evacuation up to US$400,000; emergency medical up to US$125,000.",
    gear: "Up to US$1,000 for bags, tech and gear. Unattended gear and damage while in use are not covered.",
    lift: "No: lift-ticket reimbursement is on Explorer and Epic only.",
    age: "Family plan: 1–2 adults aged 69 or younger at purchase, up to 7 dependent children under 25.",
  },
  {
    provider: "World Nomads Explorer (US residents)",
    skiing: "Standard, plus acrobatics, free-style, jumping, racing and terrain parks.",
    offPiste: "Backcountry, outside the resort boundary and alpine ski touring, plus helicopter and snowcat access.",
    rescue: "Emergency evacuation up to US$500,000; emergency medical up to US$150,000 (Epic: US$700,000 / US$250,000).",
    gear: "Up to US$2,000 (Epic: US$3,000).",
    lift: "Yes: if at least 50% of the resort's slopes close for at least 8 consecutive hours, under Trip Interruption.",
    age: "As Standard; travellers 70 and over go to the separate Silver Nomads product.",
  },
  {
    provider: "Heymondo International (single trip)",
    skiing: "Not named. The standard list names sledding in ski resorts; the Adventure sports add-on list does not name downhill skiing.",
    offPiste: "Not addressed on the plan page, so treat it as unconfirmed rather than covered.",
    rescue: "Search and rescue up to US$10,000 if you are lost during the trip; medical up to US$10,000,000.",
    gear: "Baggage up to US$2,500; no named ski-equipment benefit.",
    lift: "Not listed on the plan page.",
    age: "Up to 69 for trips up to 29 days; up to 49 for 30 days or more.",
  },
  {
    provider: "Heymondo Annual (US residents, with Gallagher)",
    skiing: "Standard: downhill and cross-country skiing and snowboarding are named among included activities.",
    offPiste: "Not addressed on the plan page.",
    rescue: "One organised search and rescue up to US$5,000, for an activity within your abilities; medical up to US$100,000.",
    gear: "Luggage theft and damage up to US$2,000; no named ski-equipment benefit.",
    lift: "Not listed on the plan page.",
    age: "Not stated on the plan page.",
  },
];

// R02 (6 Dec 2026): the family answer as a table, for the 1.6-position, 0%-CTR family query.
const familyRows = [
  {
    plan: "Bottom line",
    kids: "SafetyWing Essential adds children under 10 free; World Nomads' US family plan takes up to 7 children under 25.",
    ski: "On-piste for both; the backcountry only on World Nomads Explorer.",
    rescue: "No search and rescue on SafetyWing Essential; Niseko bills backcountry rescue from ¥100,000.",
  },
  {
    plan: "SafetyWing Nomad Insurance Essential",
    kids: "One child aged 14 days to 9 years per adult, two per group, at no extra cost; older children pay their age price. Add everyone at purchase.",
    ski: "Skiing and snowboarding on marked runs, helmet worn; not off-piste.",
    rescue: "Not covered; medical evacuation to hospital up to US$100,000 lifetime.",
  },
  {
    plan: "World Nomads family plan (US residents)",
    kids: "1–2 adults aged 69 or younger at purchase and up to 7 dependent children under 25, travelling together.",
    ski: "Standard: on and off piste inside resort boundaries. Explorer: backcountry and terrain parks.",
    rescue: "Emergency evacuation up to US$400,000 (Standard) or US$500,000 (Explorer).",
  },
  {
    plan: "Heymondo International",
    kids: "No child rate stated on the plan page; age limit 69 for trips up to 29 days.",
    ski: "Skiing not named on the plan page; confirm in writing before buying for a ski trip.",
    rescue: "Search and rescue up to US$10,000 if lost during the trip.",
  },
];

const costRows = [
  {
    plan: "SafetyWing Nomad Insurance Essential",
    price: "US$62.72 per 4 weeks, ages 10–39",
    what: "On-piste skiing and snowboarding in the covered list, US$250,000 overall limit, US$100,000 lifetime emergency evacuation, no deductible.",
    when: "A one-week or two-week ski trip where you ski inside the ropes. The cheapest route to cover that actually names skiing.",
  },
  {
    plan: "Essential + Adventure Sports Add-On",
    price: "+US$10 per 28 days, subscriptions only",
    what: "Free-style, jumping, ski-flying and acrobatics on top. Off-piste and heli-skiing stay excluded.",
    when: "Park riders on a subscription. Fixed-date plans cannot take it. It does not buy backcountry cover.",
  },
  {
    plan: "SafetyWing Nomad Insurance Complete",
    price: "US$177.50 per month, ages 18–39, 12-month commitment",
    what: "US$1,500,000 annual medical maximum, sports without an add-on, and search and rescue at a recognised ski resort.",
    when: "Someone who wants a year of health cover anyway. It is a 12-month commitment, so it does not suit a single ski trip.",
  },
  {
    plan: "World Nomads Standard / Explorer",
    price: "Quoted per trip by age and dates",
    what: "US$125,000 / US$150,000 emergency medical, US$1,000 / US$2,000 of gear, and the only off-piste wording of the three.",
    when: "Short, dated trips — and the Explorer plan if you intend to go through a backcountry gate.",
  },
  {
    plan: "Heymondo",
    price: "Quoted per trip; no published price",
    what: "Medical to US$10,000,000 and a named US$10,000 search-and-rescue benefit.",
    when: "If the headline medical limit and the rescue benefit matter more than a published ski clause — but get skiing confirmed in writing first.",
  },
];

const japanRows = [
  {
    item: "Niseko backcountry gates",
    rule: "Always use the gates; never duck a boundary rope; never enter an off-limits area",
    cost: "Lift pass can be confiscated and you can be banned from the resorts",
    note: "The Niseko Rules are the resorts' own published rules, not advice. Rule 1 is the gate; the gates close when conditions are judged dangerous, and going out when they are closed is prohibited.",
  },
  {
    item: "Niseko backcountry rescue",
    rule: "You pay for a rescue outside the boundaries",
    cost: "Minimum ¥100,000",
    note: "A published minimum, not an estimate — and precisely the cost that no standard policy's off-piste exclusion will touch.",
  },
  {
    item: "Helmet and beacon in the backcountry",
    rule: "Everyone in a backcountry area should wear a helmet and carry an avalanche beacon",
    cost: "—",
    note: "SafetyWing's own wording requires appropriate safety equipment, such as a helmet, for the activity, and excludes accidents where proper safety gear was not used. The resort rule and the policy rule point the same way.",
  },
  {
    item: "Children in the backcountry",
    rule: "Elementary-school children are not allowed in backcountry areas unless accompanied by an older companion",
    cost: "—",
    note: "Worth knowing before a family trip to Hirafu, because it is a rule of the resort rather than a parental judgement call.",
  },
  {
    item: "Nagano public helicopter rescue (Hakuba, Nozawa, Shiga Kogen)",
    rule: "The prefecture currently does not bill individuals for fire or police ground or helicopter rescue",
    cost: "¥0 from the prefecture (currently)",
    note: "Nagano's own published answer of 20 January 2026 says this applies regardless of nationality, and that the prefecture has begun studying cost-sharing. Private rescue teams and resort patrols bill separately.",
  },
  {
    item: "Saitama prefectural helicopter rescue",
    rule: "A statutory fee applies in designated mountain areas",
    cost: "¥8,000 per 5 minutes of flight time",
    note: "Raised from ¥5,000 on 1 April 2024. The prefecture gives the past average rescue as about an hour, which is roughly ¥96,000. Proof that \"rescue is free in Japan\" is not a safe assumption.",
  },
];

// R03 (28 Nov 2026): emergency contacts and medical-cost cases, all from JNTO's medical guide.
const medicalRows = [
  {
    what: "Bottom line",
    figure: "119 for an ambulance",
    note: "Ambulance and fire is 119, police is 110; a visitor without insurance may be charged the full medical bill.",
  },
  {
    what: "Ambulance and fire",
    figure: "119",
    note: "When someone is seriously sick or injured. You cannot choose which hospital you are taken to.",
  },
  {
    what: "Police",
    figure: "110",
    note: "Traffic accidents and crimes such as robbery or assault.",
  },
  {
    what: "Japan Visitor Hotline (JNTO)",
    figure: "050-3816-2787, 24 hours, 365 days",
    note: "English, Chinese and Korean. Emergencies such as illness, and introductions to medical institutions where consultations can be done in foreign languages.",
  },
  {
    what: "Finding an English-speaking hospital",
    figure: "JNTO medical-institution search",
    note: "Filter by prefecture (Hokkaido, Nagano, Niigata and the rest), language, department such as orthopedic surgery, and 24-hour emergency rooms. Call ahead where possible.",
  },
  {
    what: "Paying the bill",
    figure: "Cash at most clinics",
    note: "Credit cards are accepted only at major hospitals; with travel insurance that includes a cashless service there is no need to pay on the spot.",
  },
  {
    what: "Example: fractured ribs after a bicycle collision",
    figure: "¥7.5 million",
    note: "Surgery, a 19-day hospital stay, an attending physician and a business-class flight home to the US.",
  },
  {
    what: "Example: heart attack",
    figure: "¥10 million",
    note: "Surgery, a 45-day hospital stay, an attending physician and a business-class flight home to Singapore.",
  },
];

// R05 (13 Dec 2026): the common injuries at Japanese ski areas and what each kind of event can cost, only from public or
// official pages (CAA / National Ski Safety Council, JNTO, Niseko, Happo-one, Saitama, Nagano). Row 1 is the conclusion.
const injuryRows = [
  {
    what: "Bottom line",
    figure: "About 8 in 10 injuries are your own fall; a bill with a flight home ran ¥7.5–10 million in JNTO's cases",
    insurance: "Medical treatment plus at least US$100,000 of medical evacuation, and a separate rescue benefit if you leave the marked runs.",
  },
  {
    what: "Skiing: own fall",
    figure: "Sprains 58.1% of self-fall injuries; legs 74.0%",
    insurance: "Knee and leg injuries are medical-treatment claims; check the outpatient and physiotherapy cover after you fly home.",
  },
  {
    what: "Snowboarding: own fall",
    figure: "Fractures 45.8% of self-fall injuries; arms and shoulders 69.8%",
    insurance: "A wrist or collarbone fracture often means an X-ray, a cast and a changed flight; check trip interruption as well as medical.",
  },
  {
    what: "Head injuries in a fall",
    figure: "Snowboarding 10.9% vs skiing 5.9%",
    insurance: "SafetyWing excludes charges where proper safety gear, including helmets, was not used; rent a helmet with the board.",
  },
  {
    what: "Hospital treatment and a flight home (JNTO examples)",
    figure: "¥7.5 million (fractured ribs, 19 days) / ¥10 million (heart attack, 45 days)",
    insurance: "Clinics are generally cash only; a cashless (direct billing) service avoids paying on the spot.",
  },
  {
    what: "Rescue outside the Niseko boundaries",
    figure: "Minimum ¥100,000",
    insurance: "Not a medical bill: needs a named search-and-rescue benefit. SafetyWing Essential excludes search and rescue.",
  },
  {
    what: "Patrol rescue at Hakuba Happo-one",
    figure: "¥20,000 per rescuer per hour; ¥50,000 per snowcat per hour",
    insurance: "Happo-one's terms; again a rescue cost rather than treatment.",
  },
  {
    what: "Prefectural helicopter rescue (Saitama mountain areas)",
    figure: "¥8,000 per 5 minutes; the past average rescue is about 1 hour (about ¥96,000)",
    insurance: "Nagano (Hakuba, Nozawa, Shiga Kogen) currently does not bill individuals for fire or police rescue; private teams bill separately.",
  },
];

// R05 (13 Dec 2026): the before-you-buy checks, each with what SafetyWing's own wording says (read 13 Dec 2026).
const buyChecks = [
  {
    check: "Bottom line",
    why: "Skiing or snowboarding named, off-piste defined, rescue named, add-ons chosen at purchase, helmet worn, sober.",
    sw: "On-piste skiing and snowboarding standard; off-piste, heli-skiing and search and rescue excluded.",
  },
  {
    check: "Is skiing standard or an add-on?",
    why: "Many Australian, Singapore and UK policies sell winter sports as an option you must pick when you buy.",
    sw: "Standard: skiing and snowboarding are on the covered list. Jumps and acrobatics need the US$10 per 28 days add-on (subscriptions only).",
  },
  {
    check: "Where does off-piste start?",
    why: "Japan's powder runs between the trees are often inside the resort but outside the marked runs.",
    sw: "Off-piste is \"outside marked territory or against advice of ski school/authority\" — excluded, even with the add-on.",
  },
  {
    check: "Backcountry gates and closed areas",
    why: "Niseko, Hakuba and Nozawa allow the backcountry only through gates; a closed gate or a ducked rope breaks the resort's rules.",
    sw: "Skiing against the advice of the ski school or local authority is excluded.",
  },
  {
    check: "Heli-skiing and cat-skiing",
    why: "Sold as guided day trips in Hokkaido and Nagano.",
    sw: "Heli-skiing is excluded even with the add-on. World Nomads names helicopter and snowcat access on Explorer.",
  },
  {
    check: "Alcohol",
    why: "Après-ski is part of a Niseko or Hakuba evening.",
    sw: "Injury that happened as a result of being drunk on alcohol or intoxicated by drugs is excluded.",
  },
  {
    check: "Helmet and safety gear",
    why: "Niseko's rules ask everyone in the backcountry to wear a helmet and carry an avalanche beacon.",
    sw: "Safety equipment \"such as helmet\" must be worn as the activity requires; charges from failing to use proper safety gear are excluded.",
  },
  {
    check: "Search and rescue as a named benefit",
    why: "Niseko bills backcountry rescue from ¥100,000; Saitama bills its helicopter at ¥8,000 per 5 minutes.",
    sw: "Essential: excluded, including by helicopter. Complete: covered at a recognised ski resort, not during off-site winter sports.",
  },
  {
    check: "Your country of residence",
    why: "The same brand sells different policies by country; World Nomads' ski values above are for US residents.",
    sw: "One policy sold worldwide; read the description of cover attached to your quote.",
  },
];

// R05 (13 Dec 2026): the FAQ now leads with the head query; the rescue-cost answer moved into the injury and cost table.
const OTHER_CHECKED = checkedLabel(LAST_CHECKED);
const faqItems = [
  {
    q: "What is the best travel insurance for skiing in Japan?",
    a: `The best travel insurance for skiing in Japan names skiing and snowboarding on marked runs and pays at least US$100,000 for medical evacuation; JNTO's published cases of treatment plus a flight home cost ¥7.5 million and ¥10 million. SafetyWing Nomad Insurance Essential (US$62.72 per 4 weeks, ages 10–39) covers on-piste skiing and snowboarding as standard with US$100,000 of lifetime medical evacuation, but excludes off-piste, heli-skiing and search and rescue. For off piste inside the resort boundary, World Nomads' US Standard plan names it; for the backcountry gates, its Explorer plan. Read on ${R06_LABEL}.`,
  },
  {
    q: "Does travel insurance cover snowboarding in Japan?",
    a: `On marked runs, yes on every plan that names it: SafetyWing Essential and World Nomads list snowboarding on the same terms as skiing, with a helmet worn as the sport requires. Park riding splits them — SafetyWing needs its US$10 per 28 days Adventure Sports Add-On (subscriptions only) for snowboard jumping and acrobatics, and World Nomads puts terrain parks on Explorer. Off piste inside the resort boundary is named only by World Nomads Standard and Explorer, and the backcountry only by Explorer. Heymondo's international plan page does not name snowboarding. Many policies sold in Australia, Singapore and the UK sell it as a winter-sports add-on chosen at purchase. Read on ${R06_LABEL}.`,
  },
  {
    q: "Is off-piste or backcountry skiing in Japan covered?",
    a: `Only on some plans. World Nomads' US Standard plan covers skiing and snowboarding off piste within resort boundaries, and only its Explorer and Epic plans name the backcountry, outside the resort boundary, and helicopter or snowcat access. SafetyWing excludes off-piste on every plan, and its US$10 Adventure Sports Add-On keeps off-piste and heli-skiing excluded. Niseko's backcountry is reached only through the resorts' gates; going through a closed gate or under a rope breaks the Niseko Rules, and rescue outside the boundaries is billed from ¥100,000. Insurers read on ${SW_CHECKED}; Niseko Rules on ${OTHER_CHECKED}.`,
  },
  {
    q: "What is the best ski insurance for a family trip to Hokkaido?",
    a: `For a family skiing marked runs, SafetyWing Nomad Insurance Essential: one child aged 14 days to 9 years per adult, up to two per group, is added at no extra cost, so two adults and two young children pay two adult prices, from US$62.72 each per 4 weeks at ages 10–39. It covers on-piste skiing and snowboarding but not search and rescue or off-piste, and group members can only be added at purchase. For teenagers riding the backcountry gates, World Nomads' US family plan covers 1–2 adults aged 69 or younger and up to 7 dependent children under 25, with the backcountry on Explorer. Insurers read on ${SW_CHECKED}.`,
  },
  // R06 (29 Dec 2026): the cost question gave way to buying after departure; the price stays in the cost table.
  {
    q: "Can I buy ski insurance after arriving in Japan?",
    a: `Yes, with all three insurers compared here, but cover does not always start at once. SafetyWing says you can buy anytime, whether or not you are already abroad, and Essential cover starts once you have left your home country. World Nomads' US plans take effect at 12:01 a.m. local time the day after purchase, so buy at least the day before your first ski day. Heymondo asks you to tick "Already abroad" and applies a 72-hour grace period from purchase. Add any add-on and every family member when you buy: SafetyWing cannot add an add-on to an active policy. Read on ${R06_LABEL}.`,
  },
];

// Retitled 13 Nov 2026 (R03): exact "travel insurance for skiing in japan" and "snowboarding"
// up front; "family" and "Hokkaido" in the description for the 1.2-position, 0%-CTR query.
// Retitled 20 Nov 2026 (R04): "Japan ski travel insurance" head term first, with skiing and
// snowboarding; the description keeps "travel insurance for skiing in Japan" and adds the rescue
// bill an AI answer does not give.
// Retitled 28 Nov 2026 (R03 of that day): "Ski & Snowboard" up front for the snowboarding queries (33rd and
// 27th position), brand dropped to stay under 60 characters; the description now names a family ski trip to
// Hokkaido (95 impressions at position 1.3 with no clicks).
// Retitled 6 Dec 2026 (R02): the exact head query "best travel insurance for skiing in japan" (92 impressions,
// 36.6th) first, "snowboarding" kept; the year moves to the H1 to stay under 60 characters. The description names
// the three insurers compared and the family ski trip to Hokkaido (1.6th position, 0% CTR).
const TITLE = "Best Travel Insurance for Skiing in Japan & Snowboarding";
const H1 = "Best Travel Insurance for Skiing in Japan (2026): Snowboarding, Off-Piste & Family Trips to Hokkaido";
const DESCRIPTION =
  "Best travel insurance for skiing in Japan: SafetyWing, World Nomads and Heymondo on snowboarding, off-piste, rescue and a family ski trip to Hokkaido.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/money/japan-ski-travel-insurance") },
});

export default function JapanSkiTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/money/japan-ski-travel-insurance" />
        {hreflangLinks("/guides/money/japan-ski-travel-insurance")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/money/japan-ski-travel-insurance" />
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
              route: "/guides/money/japan-ski-travel-insurance",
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Money & Payment", item: "https://www.japan-travel-kit.com/guides/money" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Best Travel Insurance for Skiing in Japan",
                  item: "https://www.japan-travel-kit.com/guides/money/japan-ski-travel-insurance",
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
          <Link href="/guides/money" className={styles.breadLink}>Money &amp; Payment</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Travel Insurance for Skiing</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            On-piste skiing is standard cover almost everywhere. One gate at Niseko or Hakuba moves you
            outside every standard policy — and into a published ¥100,000 rescue bill.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "From published policy wording", "The off-piste line"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Not advice */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Not insurance advice.</strong> This is general information, compiled from the providers&apos;
            own published policy and coverage pages on {CHECKED}. Cover and price vary by age, country of
            residence, trip length and plan, and the wording changes. Read the policy document for your own
            quote before you buy — and get anything ambiguous confirmed in writing. Some links on this page,
            including the SafetyWing and Klook links, are affiliate links; we may earn a small commission at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            {/* Answer-first (R05, 13 Dec 2026; cut to three sentences with snowboarding and buying abroad, R06 29 Dec 2026). */}
            <p className={styles.verdictText} style={{ marginTop: 0, marginBottom: "1rem" }}>
              The <strong>best travel insurance for skiing in Japan</strong> names skiing and snowboarding on
              marked runs and pays at least <strong>US$100,000 for medical evacuation</strong> — JNTO&apos;s
              published cases of treatment plus a flight home cost <strong>¥7.5 million and ¥10 million</strong>.{" "}
              <strong>SafetyWing Nomad Insurance Essential</strong> (<strong>US$62.72 per 4 weeks</strong>, ages
              10–39) covers on-piste skiing and snowboarding as standard, can be bought after you have left home,
              and excludes off-piste, heli-skiing and search and rescue (read on {R06_LABEL}).{" "}
              For off piste inside the resort boundary, <strong>World Nomads</strong>&apos; US Standard plan names
              it with <strong>US$400,000</strong> of evacuation, and only its Explorer plan names the backcountry
              gates — where a Niseko rescue is billed at a <strong>minimum of ¥100,000</strong>.
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On-piste skiing &amp; snowboarding</p>
                <p className={styles.verdictStatValue}>Covered — wear a helmet</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Off-piste / backcountry</p>
                <p className={styles.verdictStatValue}>Plan-level, not an add-on</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Niseko backcountry rescue</p>
                <p className={styles.verdictStatValue}>From ¥100,000, billed to you</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest named ski cover</p>
                <p className={styles.verdictStatValue}>US$62.72 / 4 weeks</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
                Get a SafetyWing quote →
              </a>
            </div>
            {/* F03 (25 Dec 2026): the three Klook lift / rental / day-trip buttons that sat here are the
                same listings as "What to Book Next" below, and the eSIM line moved under the hospital
                section — one CTA in the opening. */}
          </div>
        </div>

        {/* R02 (6 Dec 2026): the insurer comparison moved up under the answer, with lift pass and age columns. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>What Is the Best Travel Insurance for Skiing in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For skiing on marked runs, SafetyWing Essential is the cheapest plan with a published price
            (US$62.72 per 4 weeks) that names skiing and snowboarding as standard; for off piste inside the resort
            boundary, World Nomads Standard, and for the backcountry gates, World Nomads Explorer. Every cell is the
            insurer&apos;s own published wording or figure; where a page does not address something, the cell says so.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan", "Skiing: standard or add-on", "Off-piste / backcountry / heli-skiing", "Search, rescue & evacuation", "Ski gear (own or rented)", "Lift pass", "Age"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {skiRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider}>{row.provider}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skiing}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.offPiste}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rescue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.gear}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.lift}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED} (World Nomads family-plan ages {R02_CHECKED}). Sources: SafetyWing FAQ (https://safetywing.com/nomad-insurance/faq) and
            description of cover (https://safetywing.com/nomad-insurance/policy); World Nomads ski and snowboard page
            (https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance) and family plan
            page (https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family); Heymondo
            international plan (https://heymondo.com/travel-insurance-international/) and US annual plan
            (https://heymondo.com/usa/gallagher/annual-travel-insurance/). World Nomads figures are for US residents;
            cover varies by country of residence and policy version, so the document attached to your quote is the
            one that counts.
          </p>
          {/* R03 (28 Nov 2026): insurance CTA directly under the comparison, then the same-day ski bookings. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Get a SafetyWing ski quote →
            </a>
          </div>
          <KlookSameDayCards
            heading="Insured? Book the Lift, Rental and Transfer for the Same Days"
            cards={SAME_DAY_CARDS}
            adPlacement="ski-same-day"
            footnote={
              <>
                Lift prices by resort are on the{" "}
                <Link href="/guides/attractions/niseko-lift-ticket">Niseko</Link>,{" "}
                <Link href="/guides/attractions/rusutsu-lift-ticket">Rusutsu</Link> and{" "}
                <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Hakuba Happo-one</Link> lift ticket pages.
              </>
            }
          />
        </section>

        {/* Cover checklist (R03 13 Nov; moved directly under the answer and extended 28 Nov 2026). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cover checklist</span>
          <h2 className={styles.sectionTitle}>What Does Ski Travel Insurance Need to Cover in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            It needs to cover medical treatment and evacuation for skiing and snowboarding, and to state its rules
            for off-piste riding, helicopter rescue, gear and lift passes. SafetyWing Essential covers the first on
            marked runs and excludes off-piste and search and rescue; lift-pass refunds and weather closures are
            not listed in its description of cover, so check them on any policy before you rely on them.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Cover item", "SafetyWing Essential", "SafetyWing Complete", "What to check on any policy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.essential}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.complete}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R02_CHECKED}. Sources: SafetyWing&apos;s Essential description of cover
            (https://safetywing.com/nomad-insurance/policy) and FAQ
            (https://safetywing.com/nomad-insurance/faq). Cover varies by country of residence and policy
            version; the document attached to your quote is the one that counts.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Check SafetyWing ski cover →
            </a>
          </div>
        </section>

        {/* R05 (13 Dec 2026): common injuries and costs, from public and official sources only. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Injuries and costs</span>
          <h2 className={styles.sectionTitle}>What Ski Injuries Are Common in Japan, and What Do They Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            About 8 in 10 injuries at Japanese ski areas come from your own fall: skiers mostly sprain a leg, and
            snowboarders mostly fracture an arm or shoulder, according to the National Ski Safety Council&apos;s
            2022/23 report as published by the Consumer Affairs Agency. The large bills are a flight home
            (¥7.5–10 million in JNTO&apos;s cases) and a rescue outside the marked runs (from ¥100,000 at Niseko),
            and they need two different benefits.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Event", "Published figure", "What the policy needs"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {injuryRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.figure}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.insurance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED} (Happo-one terms and Nagano&apos;s answer {R04_CHECKED}). Sources: Consumer
            Affairs Agency, notice of 26 Dec 2023 citing the National Ski Safety Council&apos;s 2022/2023 season report
            ({CAA_URL}); JNTO ({JNTO_MEDICAL_URL}), cases attributed to Tokio Marine International Assistance;
            https://www.niseko.ne.jp/en/niseko-rules/; Happo-one terms (happo-one.jp, effective 21 Nov 2020);
            https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html;
            https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html. The percentages are shares
            of injuries reported by participating ski areas, not the odds of getting hurt.
          </p>
        </section>

        {/* R05 (13 Dec 2026): the before-you-buy checklist, with SafetyWing's own wording beside each check. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Before you buy</span>
          <h2 className={styles.sectionTitle}>What Should You Check Before Buying Ski Insurance for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Check five exclusions before you pay: off-piste, backcountry gates, heli-skiing, alcohol and helmets.
            On SafetyWing all five can void a ski claim — off-piste and heli-skiing are excluded even with the US$10
            add-on, and injuries while drunk or without proper safety gear are excluded on the base plan.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Check", "Why it matters in Japan", "SafetyWing Essential wording"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyChecks.map((row) => (
                    <tr key={row.check}>
                      <td className={styles.tdProvider}>{row.check}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED}. Sources: https://safetywing.com/nomad-insurance/policy and
            https://safetywing.com/nomad-insurance/faq;
            https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance;
            https://www.niseko.ne.jp/en/niseko-rules/;
            https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html. How Australian, Singapore, UK and US
            policies sell skiing is in the home-country table below.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Check the SafetyWing ski wording →
            </a>
          </div>
        </section>

        {/* R04: departure-country notes — what home-country policies do with skiing. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By home country</span>
          <h2 className={styles.sectionTitle}>Does My Home Travel Insurance Cover Skiing in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Often not without an add-on. The Australian, Singaporean and UK policies below all sell skiing and
            snowboarding as a separate winter-sports option that has to be chosen when you buy, and most limit
            off-piste to the resort boundary or exclude it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Country", "Insurer / option", "How skiing is sold", "Off-piste"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {countryRows.map((row) => (
                    <tr key={row.insurer}>
                      <td className={styles.tdProvider}>{row.country}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.insurer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.offPiste}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R04_CHECKED}. Sources: allianz.com.au/travel-insurance/ski-snow-cover.html;
            fastcover.com.au/travel-insurance-for-skiing-and-snowboarding and its Snow Sports PDS page;
            MSIG TravelEasy Flex policy wording (msig.com.sg/sites/msig_sg/files/downloads/traveleasy_flex_policy.pdf);
            postoffice.co.uk/travel-insurance/ski-winter-sports; Staysure Signature policy wording (July 2026,
            cms-public.staysure.co.uk); worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance;
            allianztravelinsurance.com/travel/planning/travel-insurance-for-ski-vacation.htm. Prices are quoted per
            trip and are not shown. Wording differs by plan and policy version.
          </p>
        </section>

        {/* The core question */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The one distinction</span>
          <h2 className={styles.sectionTitle}>Does Travel Insurance Cover Skiing in Japan?</h2>
          <p className={styles.bodyText}>
            For skiing on the marked runs, yes, and more often than people expect — this is not a sport you
            normally have to buy an upgrade for. SafetyWing&apos;s Nomad Insurance names both{" "}
            <strong>skiing</strong> and <strong>snowboarding</strong> in its covered-activities list, along
            with ice skating, sledding and ice climbing under 4,500 m. World Nomads lists skiing and
            snowboarding on every plan it sells. The question is never really &quot;is skiing
            covered?&quot;; it is <strong>which skiing</strong>.
          </p>
          <p className={styles.bodyText}>
            There are three conditions attached that are easy to miss, and all three are in the
            providers&apos; own wording rather than in the small print of a reviewer&apos;s opinion.{" "}
            <strong>On piste</strong> — SafetyWing&apos;s list says skiing and snowboarding are &quot;not
            covered off-piste&quot;. <strong>Wearing a helmet</strong> — its policy wording requires that
            appropriate safety equipment, such as a helmet, is worn as the activity requires, and it excludes
            accidents where proper safety gear was not used.{" "}
            <strong>Not against local advice</strong> — the covered list excludes skiing &quot;against the
            advice of the local ski school or local authoritative body&quot;, which in Japan means the patrol
            and the gate system, not a vague notion of recklessness.
          </p>
          <p className={styles.bodyText}>
            That third condition is the one that does the work, because Japanese resorts publish their rules
            and close their gates on a daily basis. Ducking a rope at Niseko is not an ambiguous judgement
            call that an adjuster might take your side on; it is a documented breach of the resort&apos;s
            own published rules, which is exactly what the exclusion is written to catch. For cover on the rest of your trip, see our{" "}
            <Link href="/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              best travel insurance for Japan
            </Link>{" "}
            guide, and for whether Japan requires a policy at all, our{" "}
            <Link href="/guides/money/japan-travel-insurance" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan travel insurance requirements
            </Link>{" "}
            page. Heading out from Tokyo for a day? See the{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              GALA Yuzawa from Tokyo
            </Link>{" "}
            guide or, for snow play rather than skiing, the{" "}
            <Link href="/guides/attractions/tokyo-snow-day-trip" style={{ color: "var(--red)", fontWeight: 600 }}>
              snow day trip from Tokyo
            </Link>{" "}
            guide. Staying in Sapporo? The{" "}
            <Link href="/guides/attractions/sapporo-ski-day-trip" style={{ color: "var(--red)", fontWeight: 600 }}>
              Sapporo ski day trip
            </Link>{" "}
            guide compares Teine, Kiroro and Rusutsu.
          </p>
        </section>

        {/* Off-piste */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The exclusion</span>
          <h2 className={styles.sectionTitle}>Is Off-Piste or Backcountry Skiing in Japan Covered?</h2>
          <p className={styles.bodyText}>
            Off piste inside the resort boundary is covered on World Nomads&apos; US Standard plan, and the
            backcountry beyond a resort gate only on its Explorer and Epic plans; SafetyWing excludes off-piste on
            every plan, even with its add-on (both read on {SW_CHECKED}). A closed area inside the resort counts
            as well: riding past a closed rope or gate is skiing &quot;against the advice of the local ski school or
            local authoritative body&quot;, which SafetyWing excludes.
          </p>
          <p className={styles.bodyText}>
            The useful way to think about it is not &quot;on-piste versus off-piste&quot;
            but <strong>inside versus outside the resort boundary</strong> — because that is the line the two
            providers with published ski wording actually draw, and they draw it differently.
          </p>
          <p className={styles.bodyText}>
            <strong>SafetyWing excludes off-piste on every plan.</strong> Its covered list says skiing and
            snowboarding are &quot;not covered off-piste&quot;, and the Adventure Sports Add-On — the thing
            people assume fixes this — explicitly keeps <strong>heli-skiing</strong> and{" "}
            <strong>off-piste skiing/snowboarding</strong> on its own exclusion list. Ten dollars buys you
            free-style, jumping, ski-flying and acrobatics. It does not buy you a tree run outside the ropes.
          </p>
          <p className={styles.bodyText}>
            <strong>World Nomads splits it by plan.</strong> On its own published activity lists, every plan
            including Standard covers skiing and snowboarding &quot;on piste or off piste within resort
            boundaries&quot;, and only the <strong>Explorer</strong> plan names
            &quot;backcountry/outside of resort boundary/alpine ski touring&quot; and access &quot;by
            helicopter/snow cat&quot;. So for Japan&apos;s famous sidecountry — the gated terrain that is the
            whole reason people fly to Hokkaido — this is a plan you choose at purchase, not a box you tick
            later.
          </p>
          <p className={styles.bodyText}>
            <strong>Heymondo</strong> depends on where you buy it. The annual plan sold to US residents with
            Gallagher names downhill skiing and snowboarding and pays one organised search and rescue up to
            US$5,000; the international plan page is not resolved by its published wording: its standard cover names
            sledding in ski resorts and its Adventure sports add-on list names rafting, canyoning, diving
            under 20 m, bouldering to 8 m and trekking to 5,000 m, but not downhill skiing in either
            direction. That is not the same as an exclusion, and it is not reported as one here — but
            it does mean a Japan ski trip is a case to get confirmed before you pay. Our{" "}
            <Link href="/guides/money/safetywing-vs-heymondo-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              SafetyWing vs Heymondo comparison
            </Link>{" "}
            covers how the two differ on everything else.
          </p>
        </section>

        {/* Snowboarding as its own section with a by-plan table (R06, 29 Dec 2026). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Snowboarders</span>
          <h2 className={styles.sectionTitle}>Does Travel Insurance Cover Snowboarding in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, on marked runs, wherever the policy names it — snowboarding is treated the same as skiing, from
            US$62.72 per 4 weeks on SafetyWing Essential at ages 10–39. The plans split on three things a
            snowboarder in Japan actually does: the park (jumps and rails), powder between the trees inside the
            resort, and the backcountry gates. Every cell is the insurer&apos;s own wording, read on {R06_LABEL}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan", "Snowboarding on marked runs", "Park: jumps, acrobatics, terrain park", "Off-piste inside the resort boundary", "Backcountry gate, heli or cat"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {snowboardRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.piste}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.park}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.offPiste}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.backcountry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R06_CHECKED}. Sources: https://safetywing.com/nomad-insurance/faq and
            https://safetywing.com/nomad-insurance/policy;
            https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance;
            https://heymondo.com/travel-insurance-international/ and
            https://heymondo.com/usa/gallagher/annual-travel-insurance/. World Nomads and Heymondo Annual values are
            for US residents.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Families</span>
          <h2 className={styles.sectionTitle}>What Is the Best Travel Insurance for a Family Ski Trip to Hokkaido?</h2>
          <p className={styles.bodyText}>
            For a family skiing marked runs at Niseko, Rusutsu or Teine, SafetyWing Nomad Insurance Essential is
            our pick, because young children ride free: one child aged 14 days to 9 years per adult, up to two
            children per group, is included at no extra cost. On-piste skiing and snowboarding are covered for
            every member, and it does not cover search and rescue or off-piste. A family of two adults and two
            children under 10 therefore pays two adult prices, from US$62.72 each per 4 weeks at ages 10–39. If a
            teenager will ride the Niseko or Hakuba backcountry gates, World Nomads&apos; US family plan (Explorer
            for the backcountry) covers 1–2 adults aged 69 or younger and up to 7 dependent children under 25 on
            one plan. Read on {SW_CHECKED}.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Family ski trip to Hokkaido", "Children", "Skiing covered", "Rescue"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {familyRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kids}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ski}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rescue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R02_CHECKED}. Sources: https://safetywing.com/nomad-insurance/faq;
            https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family and
            https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance;
            https://heymondo.com/travel-insurance-international/.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>
            Family ski trip to Hokkaido: what to check
          </h3>
          <p className={styles.bodyText}>
            Five things to check for children and companions before you pay:
          </p>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              <strong>Ages.</strong> A third child, or any child aged 10 or over, pays the regular price for
              their age bracket.
            </li>
            <li>
              <strong>Add everyone at once.</strong> SafetyWing states a group member can only be added at a
              purchase point, so buy one policy for the whole family rather than adding a child later.
            </li>
            <li>
              <strong>Helmets for everyone.</strong> The policy requires safety equipment such as a helmet as
              the activity requires; rent children&apos;s helmets with the skis.
            </li>
            <li>
              <strong>If a parent is hospitalised.</strong> Essential&apos;s travel cover includes transportation
              home for your children if you are hospitalised. The Niseko Rules also bar elementary-school
              children from backcountry areas unless accompanied by an older companion.
            </li>
            <li>
              <strong>Where the nearest hospital is.</strong> JNTO&apos;s medical-institution search can be filtered by
              Hokkaido, by language (English among them), by department such as orthopedic surgery or pediatrics,
              and by 24-hour emergency rooms. Note the result for your resort before the first ski day.
            </li>
          </ul>
          <p className={styles.bodyText}>
            Plan the trip with our{" "}
            <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link>,{" "}
            <Link href="/guides/attractions/sapporo-ski-day-trip">Sapporo ski day trip</Link> and{" "}
            <Link href="/guides/attractions/hokkaido-7-day-itinerary">7-day Hokkaido itinerary</Link> guides.
            Source: SafetyWing FAQ (https://safetywing.com/nomad-insurance/faq), Niseko Rules
            (https://www.niseko.ne.jp/en/niseko-rules/) and JNTO ({JNTO_MEDICAL_URL}). Last checked: {LAST_CHECKED}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Check SafetyWing for a family trip →
            </a>
          </div>
        </section>

        {/* R06 (29 Dec 2026): buying before or after departure, the steps, and what to carry on the mountain. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>How to buy</span>
          <h2 className={styles.sectionTitle}>Can You Buy Ski Insurance After You Have Left for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes — SafetyWing, World Nomads and Heymondo all sell to travellers who are already abroad, but the
            start differs: SafetyWing Essential starts once you have left your home country, World Nomads&apos; US
            plans at 12:01 a.m. the day after purchase, and Heymondo after a 72-hour grace period. Read on{" "}
            {R06_LABEL}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Insurer", "Can you buy once abroad?", "When cover starts", "What you cannot change later"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.abroad}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.starts}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.later}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R06_CHECKED}. Sources: https://safetywing.com/nomad-insurance/faq;
            https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance; Heymondo
            helpdesk, &quot;Extending your policy and other FAQs&quot; (helpdesk.heymondo.com). Anything that started
            before the policy did is a pre-existing condition and is not covered.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>
            How to buy ski insurance for Japan, step by step
          </h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              <strong>Decide where you will ride.</strong> Marked runs only, the park, or a backcountry gate — the
              snowboarding table above shows which plan each one needs.
            </li>
            <li>
              <strong>Buy before the first ski day.</strong> Before the flight is simplest; from Japan, at least the
              day before on World Nomads and three days before on Heymondo.
            </li>
            <li>
              <strong>Add everything at purchase.</strong> Family members, the Adventure Sports Add-On or the
              Explorer plan — SafetyWing cannot add an add-on to an active policy.
            </li>
            <li>
              <strong>Read the description of cover attached to your quote</strong> for the off-piste line and
              the search-and-rescue benefit.
            </li>
          </ol>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.25rem" }}>
            What to carry on the mountain
          </h3>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              <strong>Policy number and the insurer&apos;s assistance number</strong>, saved on your phone and on
              paper.
            </li>
            <li>
              <strong>A helmet.</strong> SafetyWing requires safety equipment such as a helmet as the sport requires,
              and excludes injuries where proper safety gear was not used.
            </li>
            <li>
              <strong>119 and JNTO&apos;s Japan Visitor Hotline (050-3816-2787)</strong>, 24 hours, in English,
              Chinese and Korean.
            </li>
            <li>
              <strong>Cash for the clinic.</strong> JNTO notes most clinics take cash only, unless your insurer
              arranges cashless payment.
            </li>
            <li>
              <strong>A phone with mobile data</strong> for lift-closure notices, the resort app and calling the
              insurer from the slope.
            </li>
          </ul>
        </section>

        {/* eSIM only after the "what to carry" list (R06, 29 Dec 2026); the quick line and the end block were removed. */}
        <EsimCtaTop />

        {/* R03 (28 Nov 2026): medical bills and emergency numbers, from JNTO's own medical guide. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>If you get hurt</span>
          <h2 className={styles.sectionTitle}>What Does Hospital Treatment Cost in Japan, and Who Do You Call?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Call 119 for an ambulance; JNTO gives ¥7.5 million and ¥10 million as two cases of surgery, hospital
            stay and a flight home for visitors. Clinics generally take cash only, and a visitor without
            travel insurance may be charged the full amount. What happens step by step if you get sick without
            cover, and whether Japan requires a policy at all, is answered on{" "}
            <Link href="/guides/money/japan-travel-insurance">do you need travel insurance for Japan</Link>.
            The same page sets out what a single clinic visit costs from MHLW&apos;s 2025 hospital survey, and what
            two weeks of{" "}
            <Link href="/guides/money/japan-travel-insurance">Japan travel insurance</Link> costs by age.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "Number or figure", "What JNTO says"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {medicalRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.figure}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Source: JNTO, &quot;For safe travels in Japan — Guide for when you are
            feeling ill&quot; ({JNTO_MEDICAL_URL}); the two cost cases are attributed there to Tokio Marine
            International Assistance. These are examples, not price lists; the bill depends on the injury and the
            hospital.
          </p>
        </section>

        {/* Niseko: the resort the backcountry exclusion bites hardest at. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Niseko</span>
          <h2 className={styles.sectionTitle}>Do I Need Ski Insurance for Niseko?</h2>
          <p className={styles.bodyText}>
            If you ski only the marked runs, a policy that names skiing covers the medical side; Niseko is where
            the gaps show. The resorts&apos; own Niseko Rules charge a <strong>minimum of ¥100,000</strong> for a
            rescue outside the boundaries, and a lift pass can be confiscated for ducking a rope. SafetyWing
            Essential excludes search and rescue, including by helicopter, so for the backcountry gates you need
            a plan whose activity list names backcountry. Niseko Rules read on {OTHER_CHECKED}; SafetyWing wording
            on {SW_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Lessons, transfers and lift passes are the bookings that fill first in peak weeks; see{" "}
            <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link> for the four areas and the
            transfer options. For Nagano, the same applies to the{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link> (the valley&apos;s
            resorts, the bus from Nagano Station), the{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">Hakuba accommodation</Link> guide (which village puts you on which free shuttle) and{" "}
            <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen ski</Link> (one mountain above a
            hot-spring village) guides, and the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link> shows
            how many nights a 7- or 10-day ski trip spends at each. Choosing the resort first? The{" "}
            <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> table compares 16 by day-ticket price and season.
          </p>
          <Stay22Map place="hakuba" />
        </section>

        {/* F03 (25 Dec 2026): "What to Book with Your Ski Insurance" repeated "What to Book Next" further
            down (same listings, same advice); its buttons now sit in that one section. */}

        {/* R04: resort off-piste rules — Niseko, Hakuba, Nozawa, Yuzawa. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Resort rules</span>
          <h2 className={styles.sectionTitle}>What Are the Off-Piste Rules at Niseko, Hakuba, Nozawa and Yuzawa?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Every area below allows backcountry only through a designated gate, or not at all, and treats a
            ducked rope as a rule breach. That matters for insurance, because policies exclude skiing
            &quot;against the advice of the local ski school or local authoritative body&quot;.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ski area", "Gate and out-of-bounds rule", "Penalty", "Rescue cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resortRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.gate}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.penalty}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rescue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R04_CHECKED} (Niseko Rules re-read {LAST_CHECKED}). Sources: https://www.niseko.ne.jp/en/niseko-rules/;
            https://www.hakubavalley.com/en/safetytips_en/backcountry/ and https://www.hakubavalley.com/info_en/5863/;
            Happo-one terms (happo-one.jp, effective 21 Nov 2020);
            https://en.nozawaski.com/the-mountain/moutain-info/to-all-back-country-skiers-and-snowborders/;
            https://gala.co.jp/winter/course/;
            https://www.princehotels.co.jp/ski/naeba/winter/coursemap/safety.html.
          </p>
          <p className={styles.bodyText}>
            Planning the resorts themselves? See the{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>,{" "}
            <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen ski</Link> and{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">Gala Yuzawa day trip</Link> guides.
          </p>
        </section>

        {/* Japan specifics */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Japan specifics</span>
          <h2 className={styles.sectionTitle}>Who Pays for a Mountain Rescue in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            This is the part that almost no international insurance comparison covers, and it is the reason
            the off-piste exclusion matters more in Japan than it sounds. Rescue in Japan is not uniformly
            free, and the resorts themselves publish what they will charge you.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "The published rule", "What it costs", "Why it matters"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {japanRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Put the two halves together and the picture is uncomfortable but clear. The one cost that is
            genuinely large and genuinely chargeable — a rescue from outside the ropes — is the one cost that
            SafetyWing&apos;s Essential plan states plainly it does not cover, and that World Nomads attaches
            to its most expensive plan. SafetyWing&apos;s <strong>Complete plan</strong> covers search and rescue at a recognised ski
            resort, but not at sea or &quot;during off-site winter sports&quot;, and it is a 12-month
            commitment.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Niseko rules and the ¥100,000 rescue minimum from niseko.ne.jp, the resorts&apos; own rules page.
            Saitama&apos;s ¥8,000-per-5-minutes helicopter fee and the one-hour average from Saitama
            Prefecture&apos;s own page on the ordinance, which also records the rise from ¥5,000 on 1 April
            2024. Nagano&apos;s position on not billing individuals from the prefecture&apos;s own published
            answer of 20 January 2026. Last checked: {LAST_CHECKED} on https://www.niseko.ne.jp/en/niseko-rules/ and
            https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html; {R04_CHECKED} on
            https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Compare SafetyWing plans →
            </a>
          </div>
        </section>

        {/* Cost table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cost</span>
          <h2 className={styles.sectionTitle}>How Much Does Ski Insurance for Japan Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            SafetyWing Essential costs US$62.72 per 4 weeks at ages 10–39 and covers on-piste skiing and
            snowboarding, with one child aged 14 days to 9 years per adult added at no extra cost; jumps and
            acrobatics add US$10 per 28 days. World Nomads and Heymondo publish no list price and quote per trip
            from your age, dates and residence. Last checked: {R05_CHECKED}, on
            https://safetywing.com/nomad-insurance/faq.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan", "Published price", "What you get for it", "When it is the right buy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two of the five rows have no list price, and that is not an omission: World Nomads and Heymondo
            both quote per trip from your age and dates, so the only honest number is the one your own quote
            returns. The two figures that are published — <strong>US$62.72 per 4 weeks</strong> for
            SafetyWing Essential at ages 10–39 and <strong>US$177.50 a month</strong> for Complete at ages 18–39.
            Complete is a 12-month commitment, so the resort search-and-rescue clause is not a one-trip
            purchase. Prices read on {SW_CHECKED}; see also our{" "}
            <Link href="/guides/money/japan-travel-budget" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan travel budget guide
            </Link>{" "}
            for where insurance sits against the rest of a winter trip.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.verdictBtn}>
              Get a SafetyWing quote →
            </a>
          </div>
        </section>

        {/* What to book next */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>After the policy</span>
          <h2 className={styles.sectionTitle}>What to Book Next: Lift Days and Rental</h2>
          <p className={styles.bodyText}>
            Once the cover is settled, the two things worth booking before you fly are the{" "}
            <strong>rental</strong> and, if you are based in Tokyo rather than at a resort, the{" "}
            <strong>day trip</strong>. Rental first, because it removes a real insurance problem: nobody&apos;s
            policy gives skis and boards a generous benefit — SafetyWing has no named winter-sports equipment
            cover at all, and World Nomads&apos; gear limits run from US$1,000 to US$3,000 and exclude
            unattended equipment. Flying your own gear to Japan means paying an oversize fee to carry an
            underinsured asset. Booking a rental set in Hakuba or Niseko ahead of time avoids both, and
            avoids the 08:00 queue at the shop on your first morning.
          </p>
          <p className={styles.bodyText}>
            On the day trips, three details are worth checking on the listing rather than guessing at, and
            none of them is a price: <strong>whether the date is inside the operating season</strong> — the
            Yuzawa and Hakuba day trips are winter-only and the resorts&apos; own seasons differ by weeks at
            each end — <strong>whether the lift ticket and the rental are in the package or extra</strong>,
            and <strong>what the cancellation window is</strong>, which matters more for snow than for
            anything else you book in Japan. A warm week in January genuinely closes runs.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DAY_TRIP_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hakuba Day Trip From Tokyo →
            </KlookLink>
            <KlookLink href={nisekoHirafuLiftPassBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Niseko lift pass + bus from Sapporo →
            </KlookLink>
            <KlookLink href={teineAllInclusiveSkiDayTrip.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Teine all-inclusive ski day →
            </KlookLink>
            <KlookLink href={galaNaebaSkiDayTripTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Ski day trip from Tokyo →
            </KlookLink>
            <KlookLink href={RENTAL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Niseko Ski Rental →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For lift prices by resort, see <Link href="/guides/attractions/niseko-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Niseko lift ticket prices</Link>, <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Hakuba47 and Goryu</Link> (¥10,000 a day at the window), <Link href="/guides/attractions/tsugaike-kogen-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Tsugaike</Link> (¥9,800 a day), <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Ishiuchi Maruyama</Link> (¥8,500 a day at the window), <Link href="/guides/attractions/kandatsu-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Kandatsu</Link> (¥5,800 on weekdays), <Link href="/guides/attractions/appi-kogen-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>APPI Kogen</Link> (¥9,500) and <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Karuizawa Prince Hotel Ski Resort</Link> (¥10,000 in the main season).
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
          heading="Ski Days and Rental to Book Once the Cover Is Sorted"
          intro="Day trips from Tokyo for a short winter stay, and rental sets in Hakuba and Niseko that you reserve before you fly rather than queue for at 08:00. Open a listing for availability and the current price on your dates — and check whether the lift ticket is in the package."
          tours={[nisekoHirafuLiftPassBusTour, teineAllInclusiveSkiDayTrip, hakubaSkiResortDayTourTokyo, hakubaHapponeBusLiftRental, galaNaebaSkiDayTripTokyo, karuizawaSkiSnowDayTour, nisekoSkiSnowboardRental, hakubaSkiSnowboardRental, spicyHakubaSkiRental]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 10 Nov 2026: a ski day out of a Sapporo hotel — Teine, Kiroro or Rusutsu. */}
            <Link href="/guides/attractions/sapporo-ski-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sapporo Ski Day Trip 2026-27: Teine, Kiroro &amp; Rusutsu Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the resort this page's Niseko rental and lesson advice is about. */}
            <Link href="/guides/attractions/niseko-ski-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Niseko Ski Tours (2027): Transfers, Lessons &amp; the Four Areas</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the one-day ski trip a Tokyo-only itinerary can still insure. */}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to GALA Yuzawa 2026-27: Direct Shinkansen, Time & Fare</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the island week a Niseko or Rusutsu ski trip is usually bolted onto. */}
            <Link href="/guides/attractions/hokkaido-7-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hokkaido 7 Day Itinerary: 7 Days in Hokkaido, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the non-ski day a Hokkaido snow week needs when the weather closes the lifts. */}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17l1-5h12l1 5M9 12V7h6v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Otaru Day Trip from Sapporo (2027): ¥800, 33 Min by JR</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 30 Oct 2026: the February event most Hokkaido ski trips are planned around. */}
            <Link href="/guides/attractions/sapporo-snow-festival-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sapporo Snow Festival 2027: Dates, Free Tickets &amp; Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-winter-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10" />
                  <path d="M12 6l-2.5-2M12 6l2.5-2M12 18l-2.5 2M12 18l2.5 2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Winter Itinerary: 12 Days, Day by Day (2027)</p>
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
                <p className={styles.relatedTitle}>Travel Insurance Japan 2026: Best Picks &amp; Prices Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/safetywing-vs-heymondo-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 0 1 8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6a10 10 0 0 1 8-4z" />
                  <path d="M9 11h6M12 8v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>SafetyWing vs Heymondo for Japan (2026): Which Should You Pick?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/japan-travel-budget" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Travel Budget 2026: Trip to Tokyo Japan Cost &amp; How Much Things Cost</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Karuizawa Day Trip from Tokyo: 61 Min, ¥5,930 &amp; Winter Plan</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/best-travel-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>What Is the Best Travel Card for Japan in 2026? AU, UK, US</p>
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

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>One gate decides which policy you needed</h2>
            <p className={styles.ctaBannerDesc}>
              Inside the ropes, on-piste cover with a helmet is enough and it is cheap. Through a backcountry
              gate, you are outside every standard policy and inside a published ¥100,000 rescue charge.
              Decide which trip you are taking before you buy, not at the top of the lift.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={styles.ctaBannerBtn}>
                Get a SafetyWing quote →
              </a>
              <KlookLink href={RENTAL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Ski Rental →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
