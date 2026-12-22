import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import WinterBookingTop from "../../../components/WinterBookingTop";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import {
  type KlookTripPrepItem,
    dotonboriCityCruise,
  galaNaebaSkiDayTripTokyo,
  galaYuzawaLiftTicket,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  hanedaLimousineBus,
  hokurikuArchPass,
  japanWinterStayAreas,
  jrEastSouthHokkaidoPass,
  jrHarukaUrl,
  kanazawaGeishaKenrokuenCastleDayTour,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoNaraKiyomizuTour,
  lakeShikotsuIceFestivalHalfDayTour,
  nankaiRapitUrl,
  naritaExpressRoundTripUrl,
  naritaLimousineBus,
  newChitoseSapporoSharedTransfer,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  osakaAmazingPass,
  otaruSnowParkDayTour,
  rusutsuResortShuttleBus,
  sapporoSnowParkHalfDayTour,
  shibuyaSkyTicketUrl,
  shinkansenTokyoKanazawa,
  shinkansenTokyoKyoto,
  shirakawagoLightUpTakayamaDayTour,
  shirakawagoLineBusTicket,
  shirakawagoTakayamaKanazawaDayTour,
  takayamaShirakawagoGokayamaUnescoTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabPlanetsTicketUrl,
  tokyoMegaIllumiTicket,
  tokyoNightTourAkihabaraShibuya,
  tokyoOpenTopBusSightseeing,
  tokyoSubwayTicket,
  yomiurilandTicket,
} from "../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../lib/klook-links-winter-hokkaido";
import { jrPassWholeJapanCurrent, shirakawagoLightUp2027NagoyaTour } from "../../../lib/klook-links-winter-hub";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { WinterClosuresSection, WinterRoutesSection } from "../../../components/WinterRouteTables";
import { WinterDayPlansSection, WinterSnowMonthSection } from "../../../components/WinterDayPlans";

/**
 * Japan in winter, as a twelve-day route — written 28 Oct 2026 for the exact phrase
 * "Japan Winter Itinerary".
 *
 * This site already has four itinerary pages, and all of them are season-neutral: the
 * 7, 10 and 14-day routes and the two Tokyo ones work in any month. Winter is the one
 * season where that is not good enough, because three things change the plan rather
 * than the packing list — the two headline events are on fixed dates and one of them is
 * reservation-only, the Hokuriku side of the country is the only part of this itinerary
 * that is better in winter than in summer, and the cheap seat on a Kagayaki does not
 * exist. So this page is built around what is dated and what has to be booked.
 *
 * Sources, all read on 28 Oct 2026 and each cited where it is used:
 *
 *   shirakawa-go.gr.jp/       the Shirakawa-go Tourist Association's own notice for the
 *     events/441/             41st light-up: four evenings — 11, 17, 24 and 31 January
 *                             2027 — each 17:30–19:30, run on 完全事前予約制 (fully
 *                             advance reservation) with entry tickets, and 「当日は、入場
 *                             チケットは販売しません。」 — nothing is sold on the day.
 *   snowfes.com/news/948.html the Sapporo Snow Festival's own announcement of the 77th
 *                             edition: 4–11 February 2027, Odori from West 1 to West 11,
 *                             Susukino on Ekimae-dori between South 4 and South 6, and
 *                             the Tsudome site, with a Snow Sports Park on 12–14 Feb.
 *   data.jma.go.jp            the Japan Meteorological Agency's 1991–2020 climate
 *     /stats/etrn/view/       normals for Tokyo (47662), Kyoto (47759), Osaka (47772)
 *     nml_sfc_ym.php          and Sapporo (47412) — the monthly means, the mean daily
 *                             maxima and minima, and Sapporo's monthly snowfall totals.
 *
 * Re-read on 6 Nov 2026 for the winter booking pass (task jtk-20261106-A21):
 *
 *   shirakawa-go.gr.jp/events/441/   the same four evenings; three routes sold by the
 *                             association (stay ballot closed 31 Oct, results 10 Nov; car
 *                             park round 1 sold out, round 2 from 1 Dec 13:00 at ¥7,000
 *                             or ¥10,000), travel-agency tours from 2 Dec 13:00.
 *   nouhibus.co.jp/shirakawa_lightup_2027/  the Takayama light-up bus: three courses at
 *                             ¥13,000–¥16,000, on sale since 13 Oct to 2 Nov by evening.
 *   nouhibus.co.jp/route_bus/shirakawago/   Takayama and Kanazawa to Shirakawa-go both
 *                             ¥2,800 to 30 Nov 2026 and ¥2,900 from 1 Dec 2026.
 *   hokutetsu.co.jp/highway-bus/shirakawa   seat-reserved, 1h15, booking opens one month
 *                             ahead; this page still showed ¥2,800 on 6 Nov.
 *   snowfes.com/news/948.html the same festival dates and sites.
 *   gala.co.jp/winter         slopes 19 Dec 2026–5 May 2027, sightseeing only 12–18 Dec,
 *                             South Area closed for the season.
 *   niseko.ne.jp/en/lift/     all four areas from 28 Nov 2026, closing 4 Apr–5 May 2027.
 *   hakubavalley.com/seasonpass/  planned December 2026 to early May 2027; no 2026–27
 *                             opening date published yet, so the page says so.
 *   teamlab.art/e/botanicalgarden/  last entry 20:30 to 31 Jan 2027; ¥1,800 / ¥500.
 *   otaru.gr.jp/event/yukiakari2027 and visit-hokkaido.jp  Otaru Snow Light Path 6–13 Feb 2027.
 *   visit-hokkaido.jp/en/event/detail_11029.html  Lake Shikotsu 30 Jan–23 Feb 2027.
 *   tokyomegaillumi.jp        final season, closed 24 Dec–1 Jan on its homepage.
 *
 * The other journey times and fares are not re-derived here: each one is carried from the
 * page on this site that verified it against the operator, and says so in the table.
 * Nothing on this page is first-hand — there is no "we visited" anywhere. The body quotes
 * no Klook price, because Klook answers automated reads of its product pages with HTTP
 * 403; the top block alone shows from-prices taken from Klook's indexed listings.
 */
const CHECKED = checkedLabel("2026-10-28");
const REREAD = checkedLabel("2026-11-06");

/** The same-trip block: the JR Pass item points at the listing that is on sale now. */
const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "Klook Japan eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "Winter is the season a Japan plan changes on the day — a train held by snow, a ropeway shut in wind — and every one of those notices arrives on your phone rather than at a counter.",
  },
  {
    label: "Narita Airport limousine bus",
    ctaLabel: "Check the Narita bus →",
    url: naritaLimousineBus.url,
    why: "One way, because this route flies home from Kansai. It is the arrival to pick with large cases or winter luggage and a hotel that is not beside a station.",
  },
  {
    label: "Haneda Airport limousine bus",
    ctaLabel: "Check the Haneda bus →",
    url: hanedaLimousineBus.url,
    why: "The same one-way logic from Haneda, with Shinjuku and Ikebukuro among its stops — useful on a Day 1 that is dark by half past four.",
  },
  {
    label: hokurikuArchPass.title,
    ctaLabel: "Check the Hokuriku Arch Pass →",
    url: hokurikuArchPass.url,
    why: "The pass shaped like this itinerary — seven consecutive days covering the Hokuriku Shinkansen out of Tokyo and the Kansai area at the far end. At ¥35,000 it pays once you add side trips such as a Nagano day; the straight run is about ¥22,800 on single tickets.",
  },
  {
    label: jrPassWholeJapanCurrent.title,
    ctaLabel: "Price the JR Pass on Klook →",
    url: jrPassWholeJapanCurrent.url,
    why: "Price it against this route before you buy. A twelve-day trip going Tokyo → Kanazawa → Takayama → Kyoto → Osaka uses two long legs and a limited express, which is not obviously more than the pass costs; our JR Pass guide has the calculator for your own legs.",
  },
  {
    label: tokyoSubwayTicket.title,
    ctaLabel: "Check the subway ticket →",
    url: tokyoSubwayTicket.url,
    why: "The Tokyo days at the start are Metro and Toei days, and the illumination corridor — Marunouchi, Roppongi, Ebisu — is on those lines rather than the Yamanote. It covers neither JR nor the Yamanote Line, which is the thing people get wrong about it.",
  },
];

type Stop = {
  time: string;
  place: string;
  /** Our own planning allowance, not an operator figure. */
  allow: string;
  getting: string;
  booking: string;
};

/** One Klook listing to open for a given day. */
type Pick = { label: string; url: string };

type Day = {
  n: number;
  label: string;
  heading: string;
  intro: string;
  stops: Stop[];
  book: ReactNode;
  picks: Pick[];
};

const days: Day[] = [
  {
    n: 1,
    label: "Day 1",
    heading: "Day 1 — Tokyo: the Airport Run, in the Dark",
    intro:
      "Winter changes this day in one specific way: it is dark by about half past four, so the arrival-day sightseeing most itineraries pencil in simply is not available to you. Plan for transport, check-in and one neighbourhood lit up on foot. That is not a compromise — Tokyo's illumination season is already running by early November, and the lights are at their best in exactly the hours you will be arriving.",
    stops: [
      {
        time: "On landing",
        place: "Immigration, baggage, and getting your phone online",
        allow: "1–1.5 hours",
        getting: "n/a",
        booking: "An eSIM activated before you fly — nothing to collect, and no counter queue in a cold terminal",
      },
      {
        time: "Afternoon or evening",
        place: "Airport to your Tokyo base",
        allow: "40 minutes to 1.5 hours, by airport and base",
        getting: "Narita Express, Keisei Skyliner or a limousine bus; Keikyu or the monorail from Haneda",
        booking: "Worth booking — a reserved seat with luggage space, and a warm one",
      },
      {
        time: "Late afternoon",
        place: "Check in and drop the cases",
        allow: "1 hour",
        getting: "On foot from the station, if you picked the base for that",
        booking: "Four Tokyo nights, booked ahead",
      },
      {
        time: "Evening",
        place: "Your own neighbourhood after dark — Omoide Yokocho in Shinjuku, Nakamise in Asakusa, the Marunouchi lights if you are at Tokyo Station",
        allow: "2–3 hours",
        getting: "On foot",
        booking: "No — the street displays are free",
      },
    ],
    book: (
      <>
        The airport leg, your data and the subway ticket for the three Tokyo days that follow. Which
        Narita route suits you depends entirely on which side of the city you are sleeping on, and our{" "}
        <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link> works
        through all of them; the limousine bus is the one to pick with large cases or a hotel that is
        not beside a station, and the N&apos;EX round trip only earns its return half on a version of
        this trip that flies home from Tokyo. One winter-specific point about the Tokyo Subway Ticket: the illumination
        corridor — Marunouchi, Roppongi, Ebisu — is on Metro and Toei lines rather than the Yamanote,
        so the pass is a better fit in December than in any other month, and it covers neither JR nor
        the Yamanote Line.
      </>
    ),
    picks: [
      { label: "Narita Express round trip →", url: naritaExpressRoundTripUrl },
      { label: "Narita limousine bus →", url: naritaLimousineBus.url },
      { label: "Haneda limousine bus →", url: hanedaLimousineBus.url },
      { label: "Tokyo Subway Ticket →", url: tokyoSubwayTicket.url },
      { label: "See Klook eSIM options →", url: klookEsim.url },
    ],
  },
  {
    n: 2,
    label: "Day 2",
    heading: "Day 2 — East Tokyo by Day, Illuminations by Night",
    intro:
      "The one thing a Tokyo winter day does better than a Tokyo summer day is the evening, so build the day backwards from it. Senso-ji, Nakamise and the Sumida side in the clear, dry air the season is actually good for; then one lit display after dark. The free street displays are the ones most visitors remember — and the two that charge admission are the two you have to decide about in advance.",
    stops: [
      {
        time: "Morning",
        place: "Senso-ji and Nakamise, Asakusa",
        allow: "2 hours",
        getting: "Ginza or Asakusa Line to Asakusa — both on the subway ticket",
        booking: "No",
      },
      {
        time: "Early afternoon",
        place: "Tokyo Skytree, or the Sumida riverside and Kiyosumi",
        allow: "2 hours",
        getting: "Two stops on the Asakusa Line to Oshiage",
        booking: "Advised for a deck slot; walk-in for the riverside",
      },
      {
        time: "Dusk, from about 16:30",
        place: "A free street display — Marunouchi (to 14 February), Roppongi Keyakizaka (to 25 December), Ebisu Garden Place (to 28 February)",
        allow: "1.5–2 hours",
        getting: "Metro; Marunouchi is a walk from Tokyo Station",
        booking: "No — these are free and need no ticket at all",
      },
      {
        time: "Evening",
        place: "A ticketed display instead, if you want one venue rather than a walk — Tokyo Mega Illumi at Oi Racecourse, or Yomiuriland's Jewellumination",
        allow: "2–3 hours",
        getting: "Tokyo Monorail to Oi Keibajo-mae; Keio line and bus for Yomiuriland",
        booking: "Advised — these are admissions, not streets",
      },
    ],
    book: (
      <>
        Nothing on the free half of this evening needs a ticket, and our{" "}
        <Link href="/guides/attractions/tokyo-illumination-tours">Tokyo illuminations guide</Link> has
        the dates, hours and admissions for each display with the venue each one was read off. What is
        worth booking is the version of the evening that covers ground: a guided night walk, or the
        open-top bus, whose route is the illumination corridor end to end. If you would rather see one
        big ticketed display, Tokyo Mega Illumi and Yomiuriland are both sold ahead — our{" "}
        <Link href="/guides/attractions/yomiuriland-tickets">Yomiuriland tickets</Link> guide has the ¥3,100
        After Pass for Jewellumination evenings (29 October 2026 to 4 April 2027). Mega Illumi is in
        its final season before a pause for the racecourse rebuild: its homepage shows it closed from
        24 December to 1 January, and its last night is 10 January 2027, so a later January trip means
        Yomiuriland.
      </>
    ),
    picks: [
      { label: "Tokyo night walking tour →", url: tokyoNightTourAkihabaraShibuya.url },
      { label: "Open-top sightseeing bus →", url: tokyoOpenTopBusSightseeing.url },
      { label: "Tokyo Mega Illumi ticket →", url: tokyoMegaIllumiTicket.url },
      { label: "Yomiuriland admission →", url: yomiurilandTicket.url },
    ],
  },
  {
    n: 3,
    label: "Day 3",
    heading: "Day 3 — The Snow Day: GALA Yuzawa or Hakuba, There and Back",
    intro:
      "This is the day that only exists in winter, and the reason it sits on Day 3 is that it has weather risk in it — put it early and a cancellation still has three days to move into. The unusual thing about Japan is that you do not need a ski holiday to get a ski day: GALA Yuzawa is reached from Tokyo Station on the Joetsu Shinkansen without a transfer, and its base station and the lift station are the same building.",
    stops: [
      {
        time: "Early morning",
        place: "Tokyo Station to the snow",
        allow: "1.5–2 hours each way",
        getting: "Joetsu Shinkansen for GALA Yuzawa and Naeba; a coach or the Hokuriku line for Hakuba",
        booking: "Required if you are taking a tour or a package; advised for seats either way",
      },
      {
        time: "Late morning to mid-afternoon",
        place: "On the hill — or not, if you would rather look at it",
        allow: "4–5 hours",
        getting: "Lifts from the station building at GALA; shuttle from the village at Hakuba",
        booking: "Rental and lift tickets both go faster than the trains do",
      },
      {
        time: "Mid-afternoon",
        place: "The onsen at the base, which is the part people forget to plan for",
        allow: "1 hour",
        getting: "On foot",
        booking: "No",
      },
      {
        time: "Evening",
        place: "Back in Tokyo for dinner",
        allow: "2 hours",
        getting: "Shinkansen or coach",
        booking: "Reserved seat advised on a Sunday evening in season",
      },
    ],
    book: (
      <>
        Decide first whether you are skiing or visiting snow, because they are different bookings. If
        you are skiing, the packages that bundle the coach, the lift pass and the gear are worth more
        than the sum of their parts, because the alternative is three separate queues in a language you
        do not read. If you are not, or you are a group, the chartered-car day covers GALA Yuzawa,
        Naeba or Hakuba at a price per car rather than per seat, and the bare GALA lift ticket covers a
        half day of sledging and a long lunch. GALA&apos;s own calendar has the slopes open from 19
        December 2026 to 5 May 2027, with 12 to 18 December sightseeing only and the South Area shut
        for the whole season; our{" "}
        <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">GALA Yuzawa from Tokyo</Link>{" "}
        guide has the direct shinkansen times, the JR Pass rules and the lift prices in full. If you would rather look at snow than ski on it,
        our{" "}
        <Link href="/guides/attractions/jigokudani-snow-monkey-tour">Jigokudani snow monkey tour guide</Link>{" "}
        covers the winter day out on the Nagano side, which fits this same slot; with two days to give it, the{" "}
        <Link href="/guides/attractions/nagano-2-day-itinerary">2-day Nagano itinerary</Link> adds Zenko-ji and
        Matsumoto Castle. If the onsen is the part you
        want and the snow is not, this slot can be a night in Hakone instead, about 90 minutes from Shinjuku
        by Romancecar: our{" "}
        <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen</Link>{" "}
        guide compares 10 inns by area, six with an open-air bath in every room, and the 2-day{" "}
        <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass</Link>{" "}
        (¥7,100 from Shinjuku) covers the Odakyu Line, the ropeway and the lake cruise on both days. For snow and an onsen town in one
        stop, see{" "}
        <Link href="/guides/attractions/kusatsu-onsen-day-trip">Kusatsu Onsen from Tokyo</Link>: about 4 hours on
        the JR highway bus, with a ski area above the town. If the snow part of the trip
        goes further — Yuzawa and Niigata on the Joetsu Shinkansen, Nagano on the Hokuriku Shinkansen, or Zao and
        Ginzan Onsen off the Yamagata Shinkansen — the{" "}
        <Link href="/guides/transport/jr-east-pass">JR East Pass</Link>{" "}
        covers all three shinkansen lines for ¥35,000 over 5 consecutive days, though not the local buses at the
        far end (JR East, checked 2026-11-17). With four days for the Yamagata side alone, the{" "}
        <Link href="/guides/attractions/tohoku-winter-itinerary">Tohoku winter itinerary</Link> pairs Sendai,
        the Zao snow monsters and a night in Ginzan Onsen. Going from Tokyo to Osaka anyway? The{" "}
        <Link href="/guides/attractions/hokuriku-winter-itinerary">Hokuriku winter itinerary</Link> takes 5
        days over the snow monkeys, Kanazawa and Shirakawa-go instead of the Tokaido Shinkansen. One thing to settle
        before you go: standard travel insurance treats on-piste and off-piste completely differently, which
        our{" "}
        <Link href="/guides/money/japan-ski-travel-insurance">ski travel insurance comparison</Link>{" "}
        works through on the published policy wording.
      </>
    ),
    picks: [
      { label: "GALA Yuzawa / Naeba chartered car →", url: galaNaebaSkiDayTripTokyo.url },
      { label: "Hakuba day trip from Tokyo →", url: hakubaSkiResortDayTourTokyo.url },
      { label: "Happo-one bus + lift + rental →", url: hakubaHapponeBusLiftRental.url },
      { label: "GALA Yuzawa lift ticket →", url: galaYuzawaLiftTicket.url },
    ],
  },
  {
    n: 4,
    label: "Day 4",
    heading: "Day 4 — West Tokyo: Meiji Jingu, Shibuya and the Clearest Sunset of the Year",
    intro:
      "Winter is the season Tokyo's view decks actually earn their price, because the cold, dry air is when Mt. Fuji is visible from them at all. It is also the season sunset is early enough to fit comfortably inside a day rather than at the end of one — in December the sun goes down before half past four, which means a sunset slot and dinner afterwards instead of a sunset slot instead of dinner.",
    stops: [
      {
        time: "Morning",
        place: "Meiji Jingu and the Harajuku side",
        allow: "2 hours",
        getting: "Yamanote to Harajuku",
        booking: "No — the shrine grounds are free",
      },
      {
        time: "Early afternoon",
        place: "teamLab Planets in Toyosu, or Omotesando and Shibuya on foot",
        allow: "2–3 hours",
        getting: "Yurikamome to Shin-Toyosu for teamLab; otherwise walking",
        booking: "Required for teamLab — entry is a 30-minute slot and nothing is sold on site",
      },
      {
        time: "Sunset",
        place: "SHIBUYA SKY",
        allow: "1–1.5 hours",
        getting: "Inside Shibuya Scramble Square, above the station",
        booking: "Required in practice — the sunset slots are the ones that go",
      },
      {
        time: "Evening",
        place: "Shibuya or Shinjuku for dinner, then back",
        allow: "2–3 hours",
        getting: "On foot and one Yamanote stop",
        booking: "No",
      },
    ],
    book: (
      <>
        Two timed tickets, and the deck is the one with the deadline. A SHIBUYA SKY date goes on sale at
        00:00 Japan time exactly two weeks ahead, and the sunset slots on a popular winter date are
        gone first — our{" "}
        <Link href="/guides/attractions/shibuya-sky-tickets">Shibuya Sky tickets guide</Link> has the
        two price bands and the booking window in full. teamLab Planets is a 30-minute admission slot
        with no door sales, covered in our{" "}
        <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets guide</Link>. Both are
        indoor-or-sheltered, which makes this the right day to move to if Day 3 is snowed off.
      </>
    ),
    picks: [
      { label: "SHIBUYA SKY tickets →", url: shibuyaSkyTicketUrl },
      { label: "teamLab Planets tickets →", url: teamlabPlanetsTicketUrl },
      { label: "Tokyo Subway Ticket →", url: tokyoSubwayTicket.url },
    ],
  },
  {
    n: 5,
    label: "Day 5",
    heading: "Day 5 — Tokyo to Kanazawa on the Hokuriku Shinkansen",
    intro:
      "The move that makes this a winter itinerary rather than a generic one. The Hokuriku Shinkansen crosses from the Pacific side to the Sea of Japan side in about two and a half hours, and the weather changes with it: Kanazawa and the mountains behind it get the snow that Tokyo mostly does not. Kenroku-en in snow, with its pine branches on their rope supports, is the single image this route is built around.",
    stops: [
      {
        time: "Morning",
        place: "Tokyo Station to Kanazawa",
        allow: "2.5–3 hours including getting to the platform",
        getting: "Hokuriku Shinkansen — 2 hours 28 minutes on JR West's own figure, no transfer",
        booking: "Required on a Kagayaki: every car is reserved, so there is no walk-up option",
      },
      {
        time: "Early afternoon",
        place: "Drop the cases, then Omicho Market for lunch",
        allow: "1.5 hours",
        getting: "Bus or a short taxi from the station",
        booking: "No",
      },
      {
        time: "Afternoon",
        place: "Kenroku-en and the Kanazawa Castle grounds",
        allow: "2–3 hours",
        getting: "Kanazawa Loop Bus from the station forecourt",
        booking: "No — walk-up admission",
      },
      {
        time: "Evening",
        place: "Higashi Chaya teahouse district after dark",
        allow: "2 hours",
        getting: "Bus or 25 minutes on foot from the market",
        booking: "No",
      },
    ],
    book: (
      <>
        The train, and the two nights at the end of it. The service to want is the{" "}
        <strong>Kagayaki</strong>, and its one unusual rule is that every seat on it is reserved — there
        is no non-reserved car at all, so this is not a leg you can leave to the morning. The{" "}
        <Link href="/guides/transport/tokyo-to-kanazawa">Tokyo to Kanazawa guide</Link> has the times,
        the seat classes and the Hakutaka alternative that does have non-reserved cars. On passes: the
        nationwide JR Pass is rarely the right answer for this shape of trip, and the{" "}
        <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link> has the calculator. The
        Hokuriku Arch Pass is shaped like this route — Tokyo → Kanazawa → Kansai — but at ¥35,000 it only
        beats single tickets (about ¥22,800 for the straight run) once you add Hokuriku Shinkansen side trips,
        as our <Link href="/guides/transport/hokuriku-arch-pass">Hokuriku Arch Pass guide</Link> works out.
      </>
    ),
    picks: [
      { label: "Tokyo → Kanazawa shinkansen →", url: shinkansenTokyoKanazawa.url },
      { label: "Hokuriku Arch Pass →", url: hokurikuArchPass.url },
      { label: "Price the JR Pass →", url: jrPassWholeJapanCurrent.url },
    ],
  },
  {
    n: 6,
    label: "Day 6",
    heading: "Day 6 — Kanazawa: the Garden, the Teahouses and the Market",
    intro:
      "A whole day in one small city, which is a luxury this itinerary can afford because the two nights are already paid for. Kanazawa is compact and almost all of it is walk-in, so this is the day with the least booking in it — which also makes it the obvious place to absorb a day lost to snow somewhere else.",
    stops: [
      {
        time: "Morning",
        place: "Kenroku-en again, early, or the 21st Century Museum of Contemporary Art",
        allow: "2–3 hours",
        getting: "Loop Bus",
        booking: "Advised for the museum's ticketed exhibitions; the garden is walk-up",
      },
      {
        time: "Midday",
        place: "Omicho Market for a seafood lunch — winter is the season this market is famous for",
        allow: "1.5 hours",
        getting: "On foot",
        booking: "No, though the counter seats fill",
      },
      {
        time: "Afternoon",
        place: "Nagamachi samurai district and Higashi Chaya",
        allow: "2–3 hours",
        getting: "On foot and one bus",
        booking: "No",
      },
      {
        time: "Evening",
        place: "Kanazawa, and an early night — tomorrow starts with a reserved bus",
        allow: "2 hours",
        getting: "On foot",
        booking: "Tomorrow's bus seat, if you have not already",
      },
    ],
    book: (
      <>
        Only two things, and one of them is tomorrow&apos;s. A guided Kanazawa day joins Kenroku-en, the
        Higashi Chaya district and Omicho Market into one booking, which is worth it on a short winter
        afternoon where the alternative is three bus legs. The important booking is the bus out of the
        city tomorrow: Hokuriku Railroad states the Kanazawa–Shirakawa-go service is reserved-seating
        and must be booked before boarding, on a journey of 1 hour 15 minutes from the Kanazawa Station
        West Exit, with seats opening one month before the travel date. Nohi Bus, which shares the
        line, lists the adult fare at ¥2,800 to 30 November 2026 and ¥2,900 from 1 December; Hokuriku
        Railroad&apos;s own page still showed ¥2,800 when read on {REREAD}. There is no walk-up fallback
        on this side, as our{" "}
        <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go guide</Link>{" "}
        sets out.
      </>
    ),
    picks: [
      { label: "Kanazawa guided day (Kenroku-en & Higashi Chaya) →", url: kanazawaKenrokuenHigashiChayaDayTour.url },
      { label: "Kanazawa walking day tour →", url: kanazawaGeishaKenrokuenCastleDayTour.url },
    ],
  },
  {
    n: 7,
    label: "Day 7",
    heading: "Day 7 — Kanazawa to Shirakawa-go to Takayama",
    intro:
      "The day the itinerary goes into the mountains, and the one with no train on it: Shirakawa-go has no railway station at all, which is the single fact that shapes every plan in this region. The village under snow is the reason people come here in January and February rather than in April, and the thatched farmhouses are genuinely lived in rather than preserved as a set.",
    stops: [
      {
        time: "Morning",
        place: "Kanazawa Station West Exit to Shirakawa-go",
        allow: "1.5 hours",
        getting: "Hokuriku Railroad highway bus — 1 hour 15 minutes, ¥2,900 adult from 1 December 2026",
        booking: "Required — the service is reserved-seating and must be booked before boarding",
      },
      {
        time: "Late morning to mid-afternoon",
        place: "Ogimachi: the farmhouses, the Gassho-zukuri Minkaen open-air museum, the Shiroyama Tenshukaku viewpoint above it",
        allow: "2–3 hours",
        getting: "On foot; the viewpoint is a climb",
        booking: "No for the village; the deck has its own arrangements in winter",
      },
      {
        time: "Mid-afternoon",
        place: "Shirakawa-go to Takayama",
        allow: "1 hour",
        getting: "Nohi Bus Shirakawa-go Line — approximately 50 minutes, ¥2,900 adult from 1 December 2026",
        booking: "Some departures are marked reservation-required; book either end if the day depends on it",
      },
      {
        time: "Evening",
        place: "Takayama's Sanmachi merchant streets, and a Hida beef dinner",
        allow: "2–3 hours",
        getting: "On foot from the station",
        booking: "Advised for dinner in season",
      },
    ],
    book: (
      <>
        Either a guided day that does the whole move for you, or two bus seats. The Kanazawa departure
        is the one listing here that will drop you in Takayama instead of bringing you back, which is
        exactly what this leg needs — it is listed at 8 to 10 hours with an English-speaking licensed
        guide. If you would rather run it yourself, the fares above are the operators&apos; own, and
        they rise on 1 December 2026: ¥2,900 Kanazawa → Shirakawa-go and about 50 minutes and ¥2,900
        onward to Takayama, up from ¥2,800 each. No JR pass covers either, because both are private highway buses rather
        than JR ones.
      </>
    ),
    picks: [
      { label: "Shirakawa-go & Takayama day from Kanazawa →", url: shirakawagoTakayamaKanazawaDayTour.url },
      { label: "Shirakawa-go Line bus ticket →", url: shirakawagoLineBusTicket.url },
    ],
  },
  {
    n: 8,
    label: "Day 8",
    heading: "Day 8 — Takayama, and the Shirakawa-go Light-Up if Your Date Is One of the Four",
    intro:
      "The one evening on this itinerary that cannot be improvised. The Shirakawa-go winter light-up runs on four evenings only — 11, 17, 24 and 31 January 2027 — each from 17:30 to 19:30, and the Shirakawa-go Tourist Association runs it on a fully advance-reservation basis with entry tickets. Its own notice is unambiguous: tickets are not sold on the day, and turning up without one does not work. If your trip does not land on one of those four dates, this is a Takayama day instead, and a good one.",
    stops: [
      {
        time: "Morning",
        place: "Takayama's morning markets along the Miyagawa, and the Sanmachi streets",
        allow: "2–3 hours",
        getting: "On foot",
        booking: "No",
      },
      {
        time: "Midday",
        place: "Hida Folk Village (Hida no Sato), which is the snow-roof village without the bus ride",
        allow: "2 hours",
        getting: "Local bus from the station",
        booking: "No",
      },
      {
        time: "Afternoon",
        place: "Either a Gokayama and Shirakawa-go guided day, or a slow afternoon in town",
        allow: "Up to 7 hours 20 minutes for the guided version",
        getting: "Nohi Bus from the terminal beside the station",
        booking: "Advised",
      },
      {
        time: "17:30–19:30, on 11, 17, 24 or 31 January 2027 only",
        place: "The Shirakawa-go light-up",
        allow: "4 hours 40 minutes to 5 hours 35 minutes on Nohi Bus's 2027 timetable, by course",
        getting: "A reserved coach from Takayama, leaving between 14:40 and 15:40 — there is no walk-up route to this event",
        booking: "Required, in advance, with no same-day tickets at all",
      },
    ],
    book: (
      <>
        If your date is one of the four, book this before you book anything else on the trip. The
        association publishes five routes to attend, and as read on {REREAD} two of them are nearly
        gone: the village-stay ballot closed on 31 October, and the first car-park round has sold out,
        with a second opening on 1 December at 13:00 at ¥7,000 for up to five people. Travel-agency
        tour plans follow on 2 December at 13:00. The route that needs no car and no village bed is
        Nohi Bus&apos;s own light-up bus from Takayama, on sale for all four evenings since 2 November
        at ¥13,000 with the open-air museum, ¥14,000 with an onsen stop or ¥16,000 with the observation
        deck, which is the only course that reaches it; it books through a Japanese web system only.
        Klook&apos;s light-up day out of Takayama is listed at 5 to 5.5 hours with the same choice of
        museum or deck, but its index entry did not yet show the 2027 evenings, so confirm your date
        appears on the listing. If your date is not one of the four, take the Gokayama day instead,
        which adds Ainokura and the Minkaen to the village — the detail our{" "}
        <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go guide</Link>{" "}
        goes through departure by departure.
      </>
    ),
    picks: [
      { label: "Shirakawa-go light-up day from Takayama →", url: shirakawagoLightUpTakayamaDayTour.url },
      { label: "Shirakawa-go & Gokayama UNESCO day →", url: takayamaShirakawagoGokayamaUnescoTour.url },
    ],
  },
  {
    n: 9,
    label: "Day 9",
    heading: "Day 9 — Takayama to Kyoto, the Long Way Down",
    intro:
      "A travel day, and the only one on this route that genuinely costs you most of a day. The Takayama Main Line limited express runs down the river gorge to Nagoya and the Tokaido Shinkansen takes over from there — which is a beautiful ride in snow and a slow one in any weather. Arrive in Kyoto in time for one lit temple rather than trying to see three.",
    stops: [
      {
        time: "Morning",
        place: "Takayama to Nagoya on the limited express down the Hida valley",
        allow: "Most of the morning",
        getting: "Takayama Main Line limited express; reserve a seat on the river side",
        booking: "Advised — it is a single-track line with limited departures",
      },
      {
        time: "Midday",
        place: "Nagoya to Kyoto",
        allow: "40 minutes to an hour on the train",
        getting: "Tokaido Shinkansen; a Hikari is pass-covered where a Nozomi is not",
        booking: "Advised in season",
      },
      {
        time: "Mid-afternoon",
        place: "Check in near Kyoto Station, then Higashi Hongan-ji or Toji on foot",
        allow: "2 hours",
        getting: "On foot",
        booking: "No",
      },
      {
        time: "Evening",
        place: "One winter night illumination — Kyoto lights selected temples in the cold months",
        allow: "2 hours",
        getting: "City bus or subway",
        booking: "Check the temple's own dates; most sell at the gate",
      },
    ],
    book: (
      <>
        Nothing on this day has to be bought from us, and that is the point of flagging it: the rail
        is the whole day. If you are holding a pass, the Hida limited express and the Tokaido
        Shinkansen Hikari are both covered and the Nozomi is not — the difference is about half an hour
        to Kyoto, as our{" "}
        <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto guide</Link> sets out for the
        same line. What is worth doing is reserving the Hida seat: it is a single-track line with few
        departures, and standing in a vestibule for two hours is a poor use of the best scenery on the
        itinerary. For a Kyoto half day by river in winter, the{" "}
        <Link href="/guides/attractions/hozugawa-river-boat-ride">Hozugawa River Boat Ride</Link> runs open
        winter boats from 14 December (¥6,000, about 2 hours).
      </>
    ),
    picks: [
      { label: "Price the JR Pass for these legs →", url: jrPassWholeJapanCurrent.url },
      { label: "Tokyo ⇄ Kyoto shinkansen tickets →", url: shinkansenTokyoKyoto.url },
    ],
  },
  {
    n: 10,
    label: "Day 10",
    heading: "Day 10 — Kyoto: Kinkaku-ji, Fushimi Inari and Arashiyama in the Cold",
    intro:
      "Kyoto is the city winter does the most for, and for an unglamorous reason: the crowds are at their thinnest between the New Year week and the plum blossom, and almost everything famous here is walk-in. Kinkaku-ji with snow on the roof is the shot everyone wants and nobody can plan for — Kyoto's mean January temperature is 4.8°C, which is cold enough to be miserable in the wrong coat and not cold enough to guarantee snow.",
    stops: [
      {
        time: "Early morning",
        place: "Fushimi Inari, before the coaches",
        allow: "2 hours",
        getting: "JR Nara Line, two stops from Kyoto Station",
        booking: "No — open at all hours, free, and best at 07:00 in any season",
      },
      {
        time: "Late morning",
        place: "Kinkaku-ji",
        allow: "1 hour",
        getting: "City bus 101 or 205 from Kyoto Station",
        booking: "No — walk-up admission",
      },
      {
        time: "Afternoon",
        place: "Arashiyama: the bamboo grove, Tenryu-ji, the Katsura riverside",
        allow: "3 hours",
        getting: "JR Sagano Line to Saga-Arashiyama",
        booking: "No for the grove; the Sagano Romantic Train is closed from 30 December 2026 to 28 February 2027, with a new train and seat fee from 1 March, so do not build the day on it",
      },
      {
        time: "Evening",
        place: "Gion and Pontocho after dark",
        allow: "2–3 hours",
        getting: "Bus or Keihan line",
        booking: "Advised for dinner",
      },
    ],
    book: (
      <>
        The honest answer for Kyoto is: very little, and we say so on the city guide as well. What a
        booking buys you here is the bus problem — a single guided day joins Kinkaku-ji, Fushimi Inari
        and Arashiyama without the three city-bus legs between them, which on a short winter afternoon
        is the difference between three stops and two. A kimono rental is the other thing worth
        reserving rather than walking into, and the shops have winter sets with a haori over the top.
        Where to sleep matters more than what to book: our{" "}
        <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto guide</Link>{" "}
        compares the station, the centre and Arashiyama on travel time rather than on atmosphere. If
        your Kyoto day falls before the winter closure or from 1 March, the running days and how seats
        are sold are in our{" "}
        <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train tickets</Link>{" "}
        guide. With a spare winter day, the Sea of Japan coast is in crab season: an{" "}
        <Link href="/guides/attractions/amanohashidate-ine-day-trip">Amanohashidate and Ine day tour</Link>{" "}
        from Kyoto takes 9 to 11 hours, and the viewpoints close by 16:30 to 17:00 in winter.
      </>
    ),
    picks: [
      { label: "Kyoto one-day highlight bus tour →", url: kyotoHighlightBusTour.url },
      { label: "Kyoto & Nara guided day →", url: kyotoNaraKiyomizuTour.url },
      { label: "Kyoto kimono rental →", url: kyotoKimonoYumeyakata.url },
    ],
  },
  {
    n: 11,
    label: "Day 11",
    heading: "Day 11 — Kyoto to Osaka, and a Garden Lit Up After Dark",
    intro:
      "Thirty minutes on the JR Special Rapid, and the whole character of the trip changes: Osaka in winter is an indoor-and-after-dark city, which suits the season. The one thing to put in the diary is teamLab Botanical Garden Osaka, because it is a night-only outdoor venue whose last entry is 20:30 for the whole of this period — an evening you plan around rather than fit in.",
    stops: [
      {
        time: "Morning",
        place: "Kyoto to Osaka, cases to the hotel",
        allow: "1.5 hours including the transfer",
        getting: "JR Special Rapid or the Hankyu line; about 30 minutes either way",
        booking: "No",
      },
      {
        time: "Midday",
        place: "Osaka Castle, or Kuromon Market for lunch",
        allow: "2–3 hours",
        getting: "Midosuji and Chuo lines",
        booking: "No — both walk-in",
      },
      {
        time: "Afternoon",
        place: "Dotonbori and Shinsaibashi, or a river cruise",
        allow: "2 hours",
        getting: "On foot from Namba",
        booking: "Advised for the cruise",
      },
      {
        time: "From 18:00",
        place: "teamLab Botanical Garden Osaka, Nagai",
        allow: "1.5–2 hours plus the travel",
        getting: "Midosuji Line to Nagai (M26), then about 10 minutes on foot from Exit 3",
        booking: "Advised — ¥200 cheaper per adult than the gate, and the gate can sell out",
      },
    ],
    book: (
      <>
        Two things, and one pass that decides whether you need the first. The Osaka Amazing Pass covers
        more than 40 city admissions plus the Metro rides between them, which is unusually good value
        on a single packed Osaka day — and it does not cover the teamLab garden, which is its own
        ticket. That ticket is ¥1,800 for an adult and ¥500 for a child aged 6 to 15 on teamLab&apos;s
        own published prices, against ¥2,000 and ¥600 bought at the gate; our{" "}
        <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets">teamLab Botanical Garden Osaka guide</Link>{" "}
        has the dated hours, the rain rule and the three date changes the official ticket allows. On
        where to sleep, a Midosuji base is what makes a 21:00 finish at Nagai a single train — our{" "}
        <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka guide</Link>{" "}
        has the comparison.
      </>
    ),
    picks: [
      { label: "teamLab Botanical Garden Osaka →", url: teamlabBotanicalGardenOsakaTicket.url },
      { label: "Osaka Amazing Pass →", url: osakaAmazingPass.url },
      { label: "Dotonbori river cruise →", url: dotonboriCityCruise.url },
    ],
  },
  {
    n: 12,
    label: "Day 12",
    heading: "Day 12 — Out of Kansai",
    intro:
      "A departure day with one winter-specific warning in it: this is the morning a snowfall two hundred kilometres away can still reach you, because the Tokaido and Hokuriku lines feed the Kansai network. Give yourself an hour more than the timetable says you need, and make the airport run the thing you booked rather than the thing you worked out on the platform.",
    stops: [
      {
        time: "Morning",
        place: "Anything left over within one stop of the hotel",
        allow: "1–2 hours",
        getting: "On foot",
        booking: "No",
      },
      {
        time: "Midday",
        place: "Osaka to Kansai International",
        allow: "1.5–2 hours door to gate",
        getting: "JR HARUKA from Tennoji or Shin-Osaka, or the Nankai Rapi:t from Namba",
        booking: "Advised — a reserved seat with luggage space on a winter Sunday is worth the few hundred yen",
      },
      {
        time: "At the airport",
        place: "Tax-free refund desk, if you shopped",
        allow: "30–45 minutes",
        getting: "Terminal signage",
        booking: "No",
      },
    ],
    book: (
      <>
        The airport leg, and nothing else. Which of the two you want depends on where you slept: the
        HARUKA runs from Tennoji and Shin-Osaka and the Rapi:t from Namba, and our{" "}
        <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Nankai Rapi:t comparison</Link>{" "}
        puts the two side by side on time and price. Our{" "}
        <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer guide</Link> covers
        the bus and the Itami side as well.
      </>
    ),
    picks: [
      { label: "JR HARUKA ticket →", url: jrHarukaUrl },
      { label: "Nankai Rapi:t ticket →", url: nankaiRapitUrl },
    ],
  },
];

/** How the twelve days split, and why. */
const baseRows = [
  { base: "Tokyo", nights: "4", why: "Two city days, one snow day out and back, and the illumination evenings — the season's one genuine advantage over summer" },
  { base: "Kanazawa", nights: "2", why: "Kenroku-en in snow, and the only base the reserved Shirakawa-go coach leaves from on this side" },
  { base: "Takayama", nights: "2", why: "The old town, and the base for Nohi Bus's own light-up bus on the four January evenings, which needs no car and no village bed" },
  { base: "Kyoto", nights: "2", why: "The thinnest crowds of the year at the walk-in sites — and almost nothing here needs booking" },
  { base: "Osaka", nights: "1", why: "An indoor-and-after-dark city, plus the night-only teamLab garden, and the Kansai Airport run under your hotel" },
];

/** JMA 1991–2020 normals, the four cities this page actually sends you to. */
const tempRows = [
  { city: "Tokyo", dec: "7.7°C (12.0 / 3.8)", jan: "5.4°C (9.8 / 1.2)", feb: "6.1°C (10.9 / 2.1)" },
  { city: "Kyoto", dec: "7.2°C", jan: "4.8°C", feb: "5.4°C" },
  { city: "Osaka", dec: "8.7°C (12.3 / 5.3)", jan: "6.2°C (9.7 / 3.0)", feb: "6.6°C (10.5 / 3.2)" },
  { city: "Sapporo", dec: "−0.9°C (2.0 / −4.0)", jan: "−3.2°C (−0.4 / −6.4)", feb: "−2.7°C (0.4 / −6.2)" },
];

/** The dated events, and what their own organisers say about booking. */
const datedRows = [
  {
    event: "Shirakawa-go winter light-up (41st)",
    when: "11, 17, 24 and 31 January 2027, each 17:30–19:30",
    rule: "Fully advance reservation with an entry ticket. The association states plainly that tickets are not sold on the day and that arriving without a reservation does not get you in — five routes to attend are published. The village-stay ballot closed on 31 October, the second car-park round opens on 1 December at 13:00, and Nohi Bus's Takayama light-up bus is on sale for all four evenings",
    source: "Shirakawa-go Tourist Association; Nohi Bus",
  },
  {
    event: "Sapporo Snow Festival (77th)",
    when: "4–11 February 2027, eight days",
    rule: "Free to walk into — no ticket for the Odori site (West 1 to West 11) or the Susukino site (Ekimae-dori, South 4 to South 6). What sells out is the city: Sapporo beds and the New Chitose flights, months ahead, which is the booking this event actually requires",
    source: "Sapporo Snow Festival Executive Committee",
  },
  {
    event: "Otaru Snow Light Path (29th)",
    when: "6–13 February 2027, overlapping the Snow Festival",
    rule: "Dates set; the Otaru Tourism Association says further details will follow, so hours and sites are awaiting the official announcement",
    source: "Otaru Tourism Association; Hokkaido's official tourism site",
  },
  {
    event: "Lake Shikotsu Ice Festival",
    when: "30 January–23 February 2027, daily 10:00–20:00, lit 16:30–20:00",
    rule: "An admission fee applies, free for elementary school age and younger. Hokkaido's official tourism site does not print the adult figure, so none is given here",
    source: "Hokkaido's official tourism site",
  },
  {
    event: "Ski days and rentals",
    when: "Niseko planned from 28 November 2026; GALA Yuzawa slopes from 19 December 2026; Hakuba opening dates awaiting the official announcement",
    rule: "The coach-plus-lift-plus-gear packages are sold by date. Rental is worth settling early — a shop that has run out of your boot size on the morning has no second option — though Klook's Happo-one package collects its gear at the resort shop on the day",
    source: "Niseko United; GALA Yuzawa; Hakuba Valley; Klook listings",
  },
  {
    event: "teamLab Botanical Garden Osaka",
    when: "Night only, last entry 20:30 to 31 January 2027",
    rule: "Same-day tickets exist at the gate but cost ¥200 more per adult and may sell out. A ticket from the official site can have its date changed up to three times, until 21:00 on the admission day",
    source: "teamLab",
  },
];

/** Where the snow actually is, relative to where the itinerary goes. */
const snowRows = [
  {
    place: "Yuzawa and Naeba (Niigata)",
    getting: "Joetsu Shinkansen from Tokyo Station, no transfer — GALA Yuzawa's base station and lift station are the same building",
    season: "GALA's slopes run 19 December 2026 to 5 May 2027 on its own calendar; 12–18 December is sightseeing only",
    forWhom: "A snow day inside a Tokyo trip, with no extra night",
  },
  {
    place: "Hakuba (Nagano)",
    getting: "Coach from Tokyo, or the Hokuriku Shinkansen to Nagano and a bus",
    season: "Planned December 2026 to early May 2027 on the Hakuba Valley season pass; each resort's opening date is awaiting the official announcement",
    forWhom: "Actual skiing, four resorts on one valley pass",
  },
  {
    place: "Shirakawa-go and Takayama (Gifu)",
    getting: "Reserved highway bus from Kanazawa or Takayama; no railway station at Shirakawa-go at all",
    season: "January and February are the deep-snow months",
    forWhom: "The snow-roofed village photograph, not skiing",
  },
  {
    place: "Niseko and Rusutsu (Hokkaido)",
    getting: "Coach direct from New Chitose Airport — the version that takes ski bags",
    season: "Niseko United plans all four areas from 28 November 2026, closing between 4 April and 5 May 2027 by area",
    forWhom: "The trip that is about the snow rather than the cities",
  },
  {
    place: "Sapporo and Otaru (Hokkaido)",
    getting: "Flight to New Chitose, then a train or a booked transfer",
    season: "Snow on the ground through December, January and February — 137 cm of snowfall in January alone on the JMA normals",
    forWhom: "Snow as a city experience, with the February festival on top",
  },
];

const packRows = [
  { item: "A proper coat, not a thick jumper", why: "Tokyo's January mean daily minimum is 1.2°C and Sapporo's is −6.4°C on the JMA normals. Layers under a windproof shell beat one heavy garment, because every building and train you enter is heated hard" },
  { item: "Shoes with grip, and a spare pair of socks", why: "Compacted snow on a Takayama pavement or a temple path is the one hazard on this itinerary, and the Shirakawa-go viewpoint is a climb" },
  { item: "Gloves and something over your ears", why: "The outdoor parts of this plan are all after dark — illuminations, the light-up, the teamLab garden — which is when the temperature is at its daily minimum rather than its mean" },
  { item: "Fewer clothes than you think, plus a coin laundry plan", why: "Winter clothing is bulky and this route moves base five times with reserved-seat luggage limits. Japanese hotels almost all have coin laundries" },
  { item: "Lip balm and hand cream", why: "The Pacific-side winter is dry as well as cold — it is what makes Mt. Fuji visible from the Tokyo decks, and what cracks your hands by Day 4" },
  { item: "Nothing for the snow itself", why: "If you are skiing, rent at the resort. Gear rental is bookable before you fly and arriving with your own boots is rarely worth the baggage fee" },
];

/** The other winter route, for a February trip built around the festival. */
const hokkaidoRows = [
  { leg: "Days 1–4", plan: "Tokyo, exactly as above — the illumination evenings and the snow day are unchanged" },
  { leg: "Day 5", plan: "Fly Haneda to New Chitose, or take the Tohoku and Hokkaido Shinkansen if you are holding the JR East–South Hokkaido pass. Booked transfer into Sapporo" },
  { leg: "Days 6–7", plan: "The Snow Festival sites: Odori from West 1 to West 11, Susukino on Ekimae-dori, and the Tsudome site. All free to walk into, all outdoors, all at a mean daily maximum of 0.4°C" },
  { leg: "Day 8", plan: "A day out: Otaru and a snow park (the Snow Light Path runs 6–13 February 2027), or Asahiyama Zoo in the one season the penguins walk, or the Lake Shikotsu ice festival as a half day (30 January–23 February 2027)" },
  { leg: "Days 9–11", plan: "Niseko or Rusutsu, with the airport coach that takes ski bags — or back to Tokyo and the Kanazawa half of the main route if you would rather have both" },
  { leg: "Day 12", plan: "Out of New Chitose, or back down to Tokyo. The one risk on this version is a February snow day closing the airport, so do not book the last flight of the day" },
];

// R08 (7 Dec 2026): five questions — the four question H2s and New Year — each answered in its first sentence.
const R08 = checkedLabel("2026-12-07");
const faqItems = [
  {
    q: "What is the best 7-day winter itinerary for Japan?",
    a: `Tokyo (3 nights), Kanazawa (2) and Kyoto (1): a GALA Yuzawa snow day from Tokyo (71 minutes by shinkansen, slopes from 19 December 2026), Kenroku-en and a Shirakawa-go bus day (1 hour 15 minutes, ¥2,900) from Kanazawa, then Kyoto and a flight home from Kansai. The rail legs cost about ¥22,800 on single tickets. For 4–11 February 2027, swap the second half for Sapporo's Snow Festival and Otaru (checked ${R08}).`,
  },
  {
    q: "How should you spend 10 days in Japan in winter?",
    a: `Tokyo (3 nights), Hakuba (2), Kanazawa (2) and Kyoto (2): a Hakone onsen day from Tokyo, two ski days in Hakuba (about 80 minutes to Nagano plus a 70-minute Alpico bus), Shirakawa-go from Kanazawa and two Kyoto days. Hakuba and Kanazawa share the Hokuriku Shinkansen, so the ski stop adds no extra rail leg; in December and January the Hakone Ropeway runs 9:00–16:15.`,
  },
  {
    q: "Where can you see snow near Tokyo?",
    a: `GALA Yuzawa in Niigata is the closest by train — 71 minutes from Tokyo Station on the Joetsu Shinkansen, with slopes open 19 December 2026 to 5 May 2027 and a 1-day gondola and lift ticket at ¥7,000 online. On Mt. Fuji, Fujiyama Snow Resort Yeti's liner bus from Shinjuku takes 2 hours 30 minutes, and Fujiten expects to open in late December 2026.`,
  },
  {
    q: "Is it worth going to Japan in January or February?",
    a: `Yes. They are the snowiest months — Sapporo's normal snowfall is 137 cm in January and 116 cm in February — and each has a fixed event: the Shirakawa-go light-up on 11, 17, 24 and 31 January 2027, and the Sapporo Snow Festival on 4–11 February 2027. Choose January for central Japan and early February for Hokkaido.`,
  },
  {
    q: "What closes in Japan over New Year?",
    a: `Bank branches close 31 December – 3 January and national government offices 29 December – 3 January; the Tokyo National Museum closes 26–31 December 2026 and reopens on 1 January 2027 (12:00–20:00). Shrines, temples such as Kinkaku-ji (open every day, 9:00–17:00), the shinkansen and the ski resorts stay open. In Kyoto, the Sagano Romantic Train's last run is 29 December 2026 and the new train starts on 1 March 2027.`,
  },
];

// R08 (7 Dec 2026): title = H1 = og:title = headline, with the 7- and 10-day lengths the top results
// carry and "snow & onsen"; the 12-day day-by-day plan stays below as the long version.
const TITLE = "Japan Winter Itinerary 2026-27: 7 & 10 Days, Snow & Onsen";
const H1 = TITLE;
const DESCRIPTION =
  "Japan winter itinerary for 7 or 10 days: Tokyo, Kanazawa, Shirakawa-go and Kyoto, or Sapporo in Snow Festival week (4–11 Feb 2027), with day-by-day tables.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/attractions/japan-winter-itinerary") },
});

export default function JapanWinterItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/japan-winter-itinerary" />
        {hreflangLinks("/guides/attractions/japan-winter-itinerary")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/japan-winter-itinerary" />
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
              route: "/guides/attractions/japan-winter-itinerary",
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
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Things to Do",
                  item: "https://www.japan-travel-kit.com/guides/attractions",
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Japan Winter Itinerary",
                  item: "https://www.japan-travel-kit.com/guides/attractions/japan-winter-itinerary",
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Japan Winter Itinerary</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Two model routes — 7 and 10 days — through Tokyo, the snow, an onsen, Kanazawa and Kyoto, with
            what closes over New Year and a 12-day day-by-day plan underneath.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "7- and 10-day routes", "New Year closures", "Dated 2027 winter events"].map((t) => (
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

        {/* R08: answer first — the 7- and 10-day routes, the two fixed 2027 dates, the closures. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The best <strong>Japan winter itinerary</strong> for <strong>7 days</strong> is Tokyo (3 nights) →
            Kanazawa (2, with a Shirakawa-go day) → Kyoto (1), and for <strong>10 days</strong> it adds 2 nights
            of skiing in Hakuba and a Hakone onsen day; in Snow Festival week, the 7-day version swaps the second
            half for Sapporo and Otaru. Two dates fix the plan: the{" "}
            <strong>Shirakawa-go light-up runs only on 11, 17, 24 and 31 January 2027</strong> (advance tickets
            only, none sold on the day), and the <strong>77th Sapporo Snow Festival runs 4–11 February 2027</strong>.
            In Kyoto the Sagano Romantic Train does not run from 30 December 2026 to 28 February 2027, GALA
            Yuzawa&apos;s slopes open on 19 December 2026, and over New Year banks close 31 December – 3 January
            while shrines, the shinkansen and the ski resorts stay open. Last checked: {checkedLabel("2026-12-07")},
            on the operators&apos; own pages cited under each table.
          </p>
        </section>

        <WinterRoutesSection locale="en" />

        <WinterDayPlansSection locale="en" />

        {/* Winter booking block (task A21): the bookable tours, ahead of the long read. */}
        <WinterBookingTop
          heading="What Should You Book First for a Japan Winter Itinerary?"
          checkedIso="2026-11-06"
          deadline={
            <>
              The January light-up first: Nohi Bus&apos;s Takayama coaches for all four evenings are
              already on sale, nothing is sold on the day, and the next car-park round opens on 1
              December, so aim to hold your seat by <strong>30 November</strong>. Settle beds and
              flights by the same date if you are building the trip around the fixed 4&ndash;11
              February Snow Festival dates.
            </>
          }
          tours={[
            {
              title: "Shirakawa-go & Takayama full day from Kanazawa",
              url: shirakawagoTakayamaKanazawaDayTour.url,
              price: null,
              duration: "8–10 hours",
              departs: "Kanazawa, back there or one way to Takayama",
            },
            {
              title: shirakawagoLightUp2027NagoyaTour.title,
              url: shirakawagoLightUp2027NagoyaTour.url,
              price: null,
              duration: "10–12 hours",
              departs: "Nagoya, optional hotel pick-up",
            },
            {
              title: "One-day Hakuba ski trip, choice of four resorts",
              url: hakubaSkiResortDayTourTokyo.url,
              price: null,
              duration: "About 11 hours 20 minutes",
              departs: "Tokyo, by private car",
            },
          ]}
        />

        {/* Lead paragraph — the whole answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The long version of this <strong>Japan winter itinerary</strong> runs <strong>twelve days across five bases</strong> —
            Tokyo 4 nights, Kanazawa 2, Takayama 2, Kyoto 2 and Osaka 1 — and it is built around the
            three things winter changes rather than around a list of sights. The spine is a{" "}
            <strong>2 hour 28 minute</strong> Hokuriku Shinkansen ride from Tokyo to Kanazawa on JR
            West&apos;s own figure, then a reserved highway bus into the mountains, then the Tokaido
            line down to Kansai. Two dates are fixed and not negotiable: the{" "}
            <strong>Shirakawa-go winter light-up runs on four evenings only — 11, 17, 24 and 31 January
            2027, each 17:30–19:30 — and its organisers sell no tickets at all on the day</strong>, while
            the <strong>77th Sapporo Snow Festival is 4–11 February 2027</strong> and is free to walk
            into. Expect short daylight — dark by about half past four in December — and Tokyo at a
            January mean of 5.4°C against Sapporo&apos;s −3.2°C on the Japan Meteorological
            Agency&apos;s 1991–2020 normals. Every event date, temperature and fare below carries the
            source it was read off: the event dates and bus fares were re-read on {REREAD}, the climate
            normals on {CHECKED}.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Length</p>
                <p className={styles.verdictStatValue}>7 or 10 days (12-day plan below)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Book first</p>
                <p className={styles.verdictStatValue}>Shirakawa-go light-up</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Longest leg</p>
                <p className={styles.verdictStatValue}>Tokyo → Kanazawa, 2h 28m</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>January mean</p>
                <p className={styles.verdictStatValue}>Tokyo 5.4°C, Sapporo −3.2°C</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> settle the dated things first — the light-up evening, the
              reserved Kanazawa coach, the all-reserved Kagayaki and your beds — and leave Kyoto almost
              entirely unbooked, because almost all of it is walk-in even in high season.
            </p>
            {/* Added 20 Nov 2026: the 30 Dec – 3 Jan holiday week has its own page. */}
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Arriving for the New Year holiday itself (30 December to 3 January), when banks and many museums
              close? Use the <Link href="/guides/attractions/japan-new-year-itinerary">Japan New Year itinerary</Link>{" "}
              for those five days, and book any onsen night now: on 19 December some Hakone inns were already
              full for 31 December, as our{" "}
              <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen</Link>{" "}
              guide shows night by night. For 23–25 December in Tokyo, the{" "}
              <Link href="/guides/attractions/tokyo-christmas-itinerary">Tokyo Christmas itinerary</Link> has the
              lights, the markets and Christmas Eve day by day.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink
                href={shirakawagoLightUpTakayamaDayTour.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
              >
                Check the Shirakawa-go light-up day →
              </KlookLink>
              <KlookLink
                href={hokurikuArchPass.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.pickCta}
              >
                Check the Hokuriku Arch Pass →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Same-day ski bookings under the main CTA (Nov 16 Act): lift, rental, airport coach, eSIM. */}
        <WinterSkiSameDayCards page="winter" />

        {/* Klook: what a winter trip buys before it flies. Moved up from below Packing (task A21). */}
        <KlookTripPrep
          label="Book on the same trip"
          heading="What Should You Book Before You Fly?"
          intro="Six things, in the order they matter for a winter trip: the data that carries the weather notices, a one-way airport run from either Tokyo airport, the pass that actually fits this route, the pass arithmetic, and the Tokyo subway ticket the illumination corridor sits on."
          items={sameTripItems}
        />

        <EsimCtaTop />

        {/* R15: what closes over New Year, and which pass pays. */}
        <WinterClosuresSection locale="en" />

        <WinterSnowMonthSection locale="en" />

        {/* How the days split */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The shape of it</span>
          <h2 className={styles.sectionTitle}>How Should You Split 12 Days in Japan in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Five bases rather than eight, because winter days are short and a travel day in January
            costs you more than the same day in May. The unusual choice here is two nights in Takayama,
            and it is the one that makes the plan work: Nohi Bus runs its own coach from there on the
            four January light-up evenings, so you need neither a car nor a bed in the village.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Base", "Nights", "Why it is on the list"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {baseRows.map((row) => (
                    <tr key={row.base}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.base}</td>
                      <td className={styles.tdPrice}>{row.nights}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            If your trip is a different length or a different season, our{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary">Japan 10 day itinerary</Link> and{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">Japan 14-day itinerary</Link> run
            the Tokyo–Kyoto–Osaka corridor without the Hokuriku detour, and our{" "}
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary">7-day Tokyo, Kyoto and Osaka itinerary</Link>{" "}
            is the version for a single week. Each of the twelve days below carries its own table — time
            of day, where, how long to allow, how you get there, and whether it needs booking — with
            that day&apos;s listings underneath it.
          </p>
        </section>

        {/* Day 1 to Day 12 */}
        {days.map((day) => (
          <section key={day.n} className={styles.comparisonSection}>
            <span className={styles.sectionLabel}>{day.label}</span>
            <h2 className={styles.sectionTitle}>{day.heading}</h2>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{day.intro}</p>
            <div className={styles.tableWrap}>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {["Time of day", "Where", "Time to allow", "Getting there", "Booking needed?"].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {day.stops.map((row) => (
                      <tr key={row.place}>
                        <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
              <strong>What to book for Day {day.n}.</strong> {day.book}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              {day.picks.map((pick) => (
                <KlookLink
                  key={pick.url}
                  href={pick.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={styles.pickCta}
                >
                  {pick.label}
                </KlookLink>
              ))}
            </div>
          </section>
        ))}

        <p
          className={styles.bodyText}
          style={{ marginTop: "-1.5rem", marginBottom: "3.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}
        >
          The &ldquo;time to allow&rdquo; column in all twelve tables is our own planning allowance, not
          an operator figure. The journey times and fares are the operators&apos; own: the 2 hour 28
          minute Hokuriku Shinkansen figure from JR West via our{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" style={{ color: "var(--text)", fontWeight: 600 }}>
            Tokyo to Kanazawa guide
          </Link>
          , and the Shirakawa-go bus fares and journey times from Nohi Bus and Hokuriku Railroad, re-read
          on {REREAD}, with the wider picture in our{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={{ color: "var(--text)", fontWeight: 600 }}>
            Takayama and Shirakawa-go guide
          </Link>
          .
        </p>

        {/* Accommodation — required on every itinerary page on this site. */}
        <KlookStayAreas
          heading="Where Should You Stay on a Winter Trip to Japan?"
          intro="Five bases in twelve days, and winter adds one criterion to the usual ones: how far you walk from the station in the dark with a case. Each of these is a Klook hotel search for that area, picked for the line or the bus terminal the plan actually uses. Our where-to-stay guides compare the areas inside Tokyo, Kyoto and Osaka in more detail."
          areas={japanWinterStayAreas}
          mapPlace="sapporoStation"
        />

        <p className={styles.bodyText} style={{ marginTop: "-1.5rem", marginBottom: "3rem" }}>
          The three city guides go further than a search can:{" "}
          <Link href="/guides/attractions/where-to-stay-in-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
            where to stay in Tokyo
          </Link>{" "}
          compares the areas by line and airport,{" "}
          <Link href="/guides/attractions/where-to-stay-in-kyoto" style={{ color: "var(--red)", fontWeight: 600 }}>
            where to stay in Kyoto
          </Link>{" "}
          by travel time to the temples, and{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" style={{ color: "var(--red)", fontWeight: 600 }}>
            where to stay in Osaka
          </Link>{" "}
          by which airport run starts under your hotel. On this route Kanazawa and Takayama are the two
          where the station base is worth paying for outright, because both of the reserved buses leave
          from beside the station and both do it early.
        </p>

        {/* Long-distance moves — the rail and bus spine, with sources. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting between the bases</span>
          <h2 className={styles.sectionTitle}>How Do You Travel Between the Bases, and Does a Pass Pay?</h2>
          <p className={styles.bodyText}>
            Two long rail legs, two reserved highway buses and one travel day. The thing that catches
            people out is not the length of any of it — nothing here is more than about three hours —
            but the reservations: the fast Hokuriku service has no non-reserved car at all, and the
            Kanazawa-side bus to Shirakawa-go cannot be boarded without a booking.
          </p>
          <ul className={styles.pickList}>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Tokyo → Kanazawa, 2 hours 28 minutes.</strong> JR West&apos;s own figure for the
                Hokuriku Shinkansen, with no transfer. The <strong>Kagayaki</strong> is the fast service
                and every seat on it is reserved — JR West writes it as 全車指定席, all cars reserved —
                so this leg has to be booked. The Hakutaka is the slower service that does have
                non-reserved cars. Full detail in our{" "}
                <Link href="/guides/transport/tokyo-to-kanazawa">Tokyo to Kanazawa guide</Link>.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Kanazawa → Shirakawa-go, 1 hour 15 minutes, ¥2,900 adult from 1 December
                2026.</strong> ¥2,800 until 30 November, on Nohi Bus&apos;s fare table, from the Kanazawa
                Station West Exit. It is a reserved-seating service, seats open one month ahead, and
                Hokuriku Railroad states it must be booked before boarding — there is no walk-up
                fallback on this side.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Shirakawa-go → Takayama, about 50 minutes, ¥2,900 adult from 1 December
                2026.</strong> Nohi Bus&apos;s Shirakawa-go Line, ¥2,800 until 30 November. Some departures are marked reservation-required on its own timetable
                and the rest are non-reserved, so there are walk-up seats — but they are finite, and
                there is no train alternative because Shirakawa-go has no railway station.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Takayama → Kyoto, most of a day.</strong> The Takayama Main Line limited express
                to Nagoya, then the Tokaido Shinkansen. A Hikari is pass-covered where a Nozomi is not,
                and the difference on the Tokyo–Kyoto run is 2 hours 45 minutes against 2 hours 15 — the
                arithmetic our{" "}
                <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto guide</Link> works through.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Kyoto → Osaka, about 30 minutes.</strong> JR Special Rapid or the Hankyu line.
                The one leg on this itinerary nobody needs to plan.
              </span>
            </li>
          </ul>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            On passes: the nationwide JR Pass has to be paid for by long legs and this route only has
            two, so price it rather than assume it. The{" "}
            <strong>Hokuriku Arch Pass</strong> is the one shaped like this trip — seven consecutive
            days covering the Hokuriku Shinkansen between Tokyo and Tsuruga plus the Kansai area, and
            deliberately not the Tokaido Shinkansen — but at ¥35,000 it needs side trips on top of the
            straight run, which is about ¥22,800 on single tickets. Neither covers the Shirakawa-go buses, which are private rather than JR.
            Our <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link> has the break-even
            calculator for your own legs, and our{" "}
            <Link href="/guides/transport/shinkansen-guide">shinkansen guide</Link> covers seat classes
            and reservations.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={jrPassWholeJapanCurrent.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Price the JAPAN RAIL PASS →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKanazawa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo → Kanazawa tickets →
            </KlookLink>
          </div>
        </section>

        {/* Temperatures */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Weather</span>
          <h2 className={styles.sectionTitle}>How Cold Is Japan in December, January and February?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Cold-coat weather on Honshu and genuinely cold in Hokkaido — and January is the coldest
            month everywhere, with February very slightly milder rather than worse. The figures below
            are the Japan Meteorological Agency&apos;s own 1991–2020 climate normals: the monthly mean
            first, with the mean daily maximum and minimum in brackets where the distinction matters
            for what you pack.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["City", "December", "January", "February"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tempRows.map((row) => (
                    <tr key={row.city}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.city}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dec}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.jan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.feb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Monthly mean air temperature, with the mean daily maximum and minimum in brackets, from the
            Japan Meteorological Agency&apos;s 1991–2020 normals for Tokyo, Kyoto, Osaka and Sapporo,
            read on {CHECKED}. Sapporo&apos;s monthly snowfall totals in the same table are 113 cm in
            December, 137 cm in January and 116 cm in February. Two things these numbers do not show:
            the Sea of Japan side of Honshu — Kanazawa, Takayama, Shirakawa-go — gets far more snow than
            its temperature suggests, and the hours you will be outdoors on this itinerary are mostly
            after dark, which is nearer the daily minimum than the mean.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Want a warm end to a winter trip?</strong> Okinawa is far milder than the cities
            above in January: Naha averages 17.3°C (JMA 1991–2020 normal), and our{" "}
            <Link href="/guides/attractions/okinawa-3-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>Okinawa 3-day itinerary</Link>{" "}
            fits Shuri Castle, Churaumi Aquarium and the Kerama Islands from one Naha hotel.
          </p>
        </section>

        {/* Snow */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Snow</span>
          <h2 className={styles.sectionTitle}>Where Can You See Snow in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Not in Tokyo, Kyoto or Osaka, as a rule — all three are Pacific-side cities where snow is a
            news event rather than a season. The snow is in the mountains and on the Sea of Japan side,
            and the useful question is not where it is deepest but which version of it fits the trip
            you are actually taking.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "Getting there", "Season", "Who it suits"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {snowRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.season}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.forWhom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            The one of these that needs no extra night is the Yuzawa side, which is why it is Day 3 of
            this plan. If you are skiing rather than looking, the thing to book earliest is the gear
            rather than the lift pass — and settle the insurance before you go, because on-piste and
            off-piste are treated completely differently in the policy wording, as our{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">ski travel insurance comparison</Link>{" "}
            sets out. Not skiing? Whether you need cover at all for a winter trip, and what two weeks of it costs, is
            answered in{" "}
            <Link href="/guides/money/japan-travel-insurance">do you need travel insurance for Japan</Link>. If the snow is the whole point of the trip, skip the cities and read our{" "}
            <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours guide</Link>, which covers
            the transfers, the lessons and the four areas, with a peak-season adult 1-day All Mountain
            pass at ¥13,500 from 24 December 2026 to 28 February 2027 on Niseko United&apos;s own table.
            For a ski week without the flight north, stay in Nagano instead: our{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">Hakuba accommodation</Link> guide compares the villages to sleep in, and the{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours guide</Link> covers the
            shinkansen-and-bus run and the valley&apos;s resorts, and our{" "}
            <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen ski guide</Link> the
            one-mountain village with its free public baths. This page is a sightseeing winter with snow
            in it; when skiing is the main reason for the trip, the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link> gives
            7- and 10-day plans built around four or more nights at a resort, and the{" "}
            <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> table helps pick that resort on price and travel time.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={galaNaebaSkiDayTripTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              GALA Yuzawa / Naeba chartered car →
            </KlookLink>
            <KlookLink href={hakubaHapponeBusLiftRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakuba bus + lift + rental →
            </KlookLink>
            <KlookLink href={nisekoSkiSnowboardRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Niseko ski &amp; snowboard rental →
            </KlookLink>
          </div>
        </section>

        {/* Booking — the part an AI answer does not finish. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book Winter Tours in Advance?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For one thing on this itinerary the answer is not &ldquo;advisable&rdquo; but
            &ldquo;otherwise you cannot go&rdquo;. The Shirakawa-go light-up is run on four evenings a
            year under a complete advance-reservation system, and the association&apos;s own notice says
            in plain terms that entry tickets are not sold on the day. The five ways in and the
            light-up buses from Takayama, Kanazawa and Nagoya are in our{" "}
            <Link href="/guides/attractions/shirakawago-winter-light-up">Shirakawa-go light-up 2027</Link>{" "}
            guide. Everything else on this list is a matter of degree.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "When", "What the organiser actually requires", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {datedRows.map((row) => (
                    <tr key={row.event}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.event}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Light-up dates and the no-same-day-tickets rule from the Shirakawa-go Tourist
            Association&apos;s own notice for the 41st event, and the light-up bus from Nohi Bus&apos;s own
            page; snow festival dates and sites from the Sapporo Snow Festival&apos;s own announcement of
            the 77th edition; the Otaru dates from the Otaru Tourism Association and Hokkaido&apos;s
            official tourism site, which also lists the Lake Shikotsu festival; the ski dates from
            Niseko United, GALA Yuzawa and Hakuba Valley; the teamLab figures from teamLab&apos;s own
            exhibition page. All read on {REREAD}. Nothing beyond the dates
            each organiser has published is assumed here — if your trip falls outside those windows,
            treat the relevant row as not applying rather than as approximately applying.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            The practical booking order, if you are starting from nothing: the light-up evening if your
            dates allow one, then the beds, then the Kagayaki seat, then the Kanazawa coach, then the
            ski rental, then SHIBUYA SKY two weeks out, then everything else in the last fortnight.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink
              href={shirakawagoLightUpTakayamaDayTour.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
              Shirakawa-go light-up day →
            </KlookLink>
            <KlookLink
              href={shirakawagoTakayamaKanazawaDayTour.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
              Shirakawa-go day from Kanazawa →
            </KlookLink>
            <KlookLink
              href={teamlabBotanicalGardenOsakaTicket.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
              teamLab Botanical Garden Osaka →
            </KlookLink>
          </div>
        </section>

        {/* The Hokkaido swap */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The other winter route</span>
          <h2 className={styles.sectionTitle}>Should You Go to Hokkaido Instead for the Snow Festival?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            If your trip falls in the first half of February, seriously consider it. The{" "}
            <strong>77th Sapporo Snow Festival runs 4 to 11 February 2027</strong> across three sites —
            Odori from West 1 to West 11, Susukino on Ekimae-dori between South 4 and South 6, and the
            Tsudome site — and all of it is free to walk into, which is the opposite of the
            Shirakawa-go light-up. What the festival requires instead is a bed and a flight, both of
            which go months ahead. Our{" "}
            <Link href="/guides/attractions/sapporo-snow-festival-tours">Sapporo Snow Festival 2027</Link> guide{" "}
            has the sites and the tours in full, and our{" "}
            <Link href="/guides/attractions/sapporo-3-day-itinerary">Sapporo 3-day itinerary</Link>{" "}
            lays the festival week out as the city, Otaru and a ski day from one hotel. This version
            keeps the Tokyo days and swaps the Hokuriku leg out.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Days", "What you do instead"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hokkaidoRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Festival dates and site boundaries from the Sapporo Snow Festival Executive Committee&apos;s
            own announcement of the 77th event, read on {REREAD}; the same notice adds a Sapporo Snow
            Sports Park on 12 to 14 February 2027 as a linked event. Sapporo&apos;s February mean daily
            maximum of 0.4°C and January snowfall normal of 137 cm are the JMA figures above. One
            honest caveat: the rail route to Hokkaido is long, so most visitors fly — the JR East–South
            Hokkaido pass only earns its keep if you were going to use JR East heavily anyway.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            For the Day 8 day out, the Otaru Snow Light Path falls on 6 to 13 February 2027, so a
            festival trip can catch both; our{" "}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo">Otaru day trip from Sapporo guide</Link>{" "}
            has the train and the canal town. If you would rather give Hokkaido the whole trip than a
            swap inside this one, our{" "}
            <Link href="/guides/attractions/hokkaido-7-day-itinerary">7-day Hokkaido itinerary</Link> is
            the week that stays on the island, and the{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary">5-day Hokkaido winter itinerary</Link> is
            the shorter version, with Asahiyama Zoo or two nights skiing in Niseko. For a winter night inland, the{" "}
            <Link href="/guides/attractions/tomamu-ice-village">Tomamu Ice Village</Link> opens 20 December 2026 to 10
            March 2027, 17:00–22:00 (¥600, free for resort hotel guests), about 100 minutes from Sapporo by JR.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={newChitoseSapporoSharedTransfer.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              New Chitose → Sapporo transfer →
            </KlookLink>
            <KlookLink href={sapporoSnowParkHalfDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sapporo snow park half day →
            </KlookLink>
            <KlookLink href={jrEastSouthHokkaidoPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR East–South Hokkaido Pass →
            </KlookLink>
            <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Niseko airport shuttle →
            </KlookLink>
            <KlookLink href={rusutsuResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Rusutsu airport shuttle →
            </KlookLink>
          </div>
        </section>

        {/* Packing */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Packing</span>
          <h2 className={styles.sectionTitle}>What Should You Pack for Japan in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Less than you think, and layered rather than thick. The reason is not the outdoor
            temperature but the indoor one: every train, shop and restaurant on this itinerary is heated
            hard, so a single heavy garment you cannot take off is a worse answer than three thin ones
            you can.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "Why, on this route"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {packRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Two winter light shows sold as single tickets: the <Link href="/guides/attractions/sagamiko-illumillion-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Sagamiko Illumillion</Link> near Tokyo (from ¥2,000) and <Link href="/guides/attractions/nabana-no-sato-illumination-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nabana no Sato</Link> near Nagoya (¥3,200, with a ¥1,000 voucher).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For winter days in the mountains: <Link href="/guides/attractions/appi-kogen-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>APPI Kogen</Link> and <Link href="/guides/attractions/shizukuishi-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Shizukuishi</Link> lift tickets in Iwate, and the <Link href="/guides/attractions/shinhotaka-ropeway-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shinhotaka Ropeway</Link> into the Northern Alps (¥3,800 return, open all year).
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

        {/* Klook tours — the Hokkaido days, which have no home elsewhere on the site. */}
        <KlookTourPicks
          heading="Winter Days Out, If You Add Hokkaido"
          intro="Four winter-season departures out of Sapporo, for the February version of this trip. All of them are seasonal listings rather than year-round ones, which is the reason they are worth opening early rather than on the day."
          tours={[otaruSnowParkDayTour, asahiyamaBieiHighlightsTour, lakeShikotsuIceFestivalHalfDayTour, sapporoSnowParkHalfDayTour]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 22 Nov 2026: the three Christmas days in Tokyo, 23–25 Dec. */}
            <Link href="/guides/attractions/tokyo-christmas-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Christmas Itinerary 2026: 3 Days, Lights &amp; Markets</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 20 Nov 2026: the five New Year days, 30 Dec – 3 Jan. */}
            <Link href="/guides/attractions/japan-new-year-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan New Year Itinerary (2026–27): 5 Days, What&apos;s Open</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 18 Nov 2026: a snowy onsen town four hours from Tokyo by bus. */}
            <Link href="/guides/attractions/kusatsu-onsen-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kusatsu Onsen from Tokyo: Bus, Train, Day Trip &amp; Skiing</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 16 Nov 2026: which winter day tour to take from Sapporo. */}
            <Link href="/guides/attractions/hokkaido-winter-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hokkaido Winter Tours 2026-27: Best Day Tours From Sapporo</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 16 Nov 2026: the four January light-up evenings and how to get in. */}
            <Link href="/guides/attractions/shirakawago-winter-light-up" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shirakawa-go Winter Light-Up 2027: Jan 11, 17, 24 &amp; 31 Dates</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 12 Nov 2026: a night at Lake Kawaguchi for the Mt Fuji view. */}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kawaguchiko Ryokan with Mt Fuji View 2026: 6 Inns, ¥28,600+</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 10 Nov 2026: Ginzan Onsen's snow and gas lamps, on the Yamagata Shinkansen. */}
            <Link href="/guides/attractions/ginzan-onsen-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Ginzan Onsen Tour (2026–27): Day Trip, Winter and Gas Lamps</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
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
            {/* Added 9 Nov 2026: the snow monsters of Yamagata, peak in February. */}
            <Link href="/guides/attractions/zao-snow-monsters-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Zao Snow Monsters Tour (2026–27): Season, Ropeway and Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 7 Nov 2026: the Blue Pond light-up tour from Sapporo. */}
            <Link href="/guides/attractions/furano-biei-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Furano &amp; Biei Day Tour from Sapporo (2026): Winter Light-Ups</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 7 Nov 2026: a night in a Hakone room with its own bath. */}
            <Link href="/guides/attractions/hakone-ryokan-private-onsen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hakone Ryokan with Private Onsen 2026: 15 by Area & Budget</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the warm-weather side trip from a winter route. */}
            <Link href="/guides/attractions/okinawa-day-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Okinawa Day Tours from Naha: North vs South Compared (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 14 Nov 2026: three days in Okinawa as the warm end of a winter trip. */}
            <Link href="/guides/attractions/okinawa-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>3 Days in Okinawa: Naha, Churaumi &amp; Kouri Island Itinerary</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 3 Nov 2026: the winter-only day out of Nagano — the snow monkeys, in full. */}
            <Link href="/guides/attractions/jigokudani-snow-monkey-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Snow Monkey Tour from Tokyo: Jigokudani Park Guide 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the snow day this route puts on the Joetsu Shinkansen, in full. */}
            <Link href="/guides/attractions/tokyo-snow-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M4.9 6l14.2 12M4.9 18L19.1 6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Snow Day Trip (2026–27): Yeti, Fujiten or Gala</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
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
            {/* Added 1 Nov 2026: the resort this page lists as a base in japanWinterStayAreas, as its own guide. */}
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
            {/* Added 1 Nov 2026: the February Hokkaido variant here is a swap inside a national route — this is the week that stays on the island. */}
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
            {/* Added 1 Nov 2026: the canal town this page names as the February fallback bed, as a day of its own. */}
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
            {/* Added 30 Oct 2026: the Snow Festival on its own, with the sites, hours and fares this page only summarises. */}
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
            <Link href="/guides/attractions/japan-10-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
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
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/takayama-shirakawago-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 20l9-14 9 14z" />
                  <path d="M8 20v-4h8v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shirakawa-go & Takayama Day Tour 2026: 3 Departures & Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-illumination-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18h6M10 21h4" />
                  <path d="M12 3a6 6 0 0 0-3 11.2V18h6v-3.8A6 6 0 0 0 12 3z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Illuminations 2026-27: Dates, Hours, Free Ones</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kanazawa" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kanazawa (2026): Kagayaki Times, Seats and Whether a Pass Pays</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 10h18M7 15h4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Prices, Is It Worth It and How to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/japan-ski-travel-insurance" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L6 7.2l4-.6z" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Travel Insurance for Skiing in Japan (2026): Off-Piste, Rescue Costs and What Is Covered</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M10 21v-6h4v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Tokyo (2026): Best Areas, Compared by Line and Airport</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21c0-6 3-9 7-10-1 5-3 8-7 10z" />
                  <path d="M12 21c0-6-3-9-7-10 1 5 3 8 7 10z" />
                  <path d="M12 21V11" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How Much Is teamLab Botanical Garden Osaka? ¥1,800 Tickets</p>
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
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Settle the dated things first</h2>
            <p className={styles.ctaBannerDesc}>
              The Shirakawa-go light-up is four evenings in January 2027 and sells nothing at the door;
              the Kanazawa coach cannot be boarded without a reservation; the Kagayaki has no
              non-reserved car. Everything else on this itinerary can wait.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink
                href={shirakawagoLightUpTakayamaDayTour.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.ctaBannerBtn}
              >
                View the Shirakawa-go light-up day →
              </KlookLink>
              <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Check the Hokuriku Arch Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
