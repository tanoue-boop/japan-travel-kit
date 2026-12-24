import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTourPicks from "../../../components/KlookTourPicks";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookTripPrep from "../../../components/KlookTripPrep";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import {
  arashiyamaNaraTodaijiTour,
  asakusaKimonoYae,
  dotonboriCityCruise,
  fujiHakoneDayTour,
  hakoneFreepass,
  hanedaLimousineBus,
  hokurikuArchPass,
  japanTenDayStayAreas,
  jrKansaiHiroshimaAreaPass,
  kanazawaGeishaKenrokuenCastleDayTour,
  kanazawaHotels,
  osakaHiroshimaMiyajimaBulletTrainDayTrip,
  shinkansenOsakaHiroshima,
  shinkansenTokyoKanazawa,
  shinkansenTokyoNagoya,
  shirakawagoLineBusTicket,
  shirakawagoTakayamaKanazawaDayTour,
  takayamaHotelsUrl,
  takayamaShirakawagoOneDayBusTour,
  jrHarukaUrl,
  jrPassWholeJapan,
  kamakuraEnoshimaDayTourUrl,
  klookEsim,
  kyotoKimonoAiwafukuStation,
  kyotoNaraArashiyamaTour,
  kyotoNaraKiyomizuTour,
  mtFujiPass,
  nankaiRapitUrl,
  naritaExpressRoundTripUrl,
  naritaLimousineBus,
  osakaAmazingPass,
  osakaAquariumKaiyukanTicket,
  osakaCastleTicket,
  saganoHozugawaGuaranteedTour,
  shibuyaSkyTicketUrl,
  shinkansenTokyoKyoto,
  skytreeTicket,
  teamlabPlanetsTicketUrl,
  tokyoDisneyStayAreas,
  tokyoMtFujiHighwayBus,
  tokyoSubwayTicket,
  usjStudioPassUrl,
  type KlookTripPrepItem,
} from "../../../lib/klook-links";
import {
  gygFujiFromTokyo,
  gygKyoto,
  gygNara,
  gygShibuyaSky,
  gygTeamlabPlanets,
  gygUsjExpressPass,
  type GygListing,
} from "../../../lib/gyg-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Japan 10 Day Itinerary — ten days as 4 / 3 / 2 nights, with one mountain day
 * doing double duty as the move between the first two bases.
 *
 * Deliberately not a stretched tokyo-kyoto-osaka-7-day-itinerary and not a
 * trimmed japan-14-day-itinerary, and the difference is structural rather than
 * cosmetic:
 *
 *   7 days  three bases, no day trips, travel is a third of the trip
 *   10 days four bases' worth of days on three hotel bills — a fourth Tokyo day,
 *           a Hakone or Fuji day that ends on a westbound train, and a Nara day
 *           out of Kyoto. Nine nights, three check-ins.
 *   14 days four bases including a night at the mountain, plus Hiroshima and
 *           slack days this plan does not have.
 *
 * None of the three repeats the others' tables.
 *
 * Figures below are either read out of lib/attraction-prices.ts — which carries
 * the operator and the date each was checked — or from this page's own reads,
 * dated OWN_CHECKED (26 Oct 2026):
 *
 *   japanrailpass.net   the full 7 / 14 / 21-day price grid, both purchase routes
 *   odakyu-global.com   Shinjuku–Hakone-Yumoto "approx. 80 min"; the ¥1,200 /
 *                       ¥600 Romancecar surcharge on top of the Freepass
 *   visitnara.jp        Kyoto–Nara and Osaka–Nara journey times, Nara
 *                       Prefecture's own official travel guide
 *
 * Four figures are carried over from this site's own earlier reads and are dated
 * to those rather than to today: JR Central's "about 130 minutes" Tokyo–Kyoto and
 * the Kyoto–Osaka times (25 Oct 2026), the HARUKA prices effective 1 Nov 2026 and
 * the Nankai Rapi:t surcharge (25 Oct 2026), Kinkaku-ji's admission
 * (22 Oct 2026) and Osaka Castle's (23 Oct 2026).
 *
 * The "time to allow" column throughout is our own planning allowance and is
 * labelled as such. No Klook price appears anywhere: Klook answers automated
 * reads of its product pages with HTTP 403. There are no hotel or food estimates
 * at all, on purpose.
 */

/** The date this page's own figures were read. */
const OWN_CHECKED = "2026-10-26";
const OWN = checkedLabel(OWN_CHECKED);

/**
 * The JR Pass grid, re-read on japanrailpass.net/en/purchase/price/ on 9 Nov 2026
 * (task-jtk-20261109-R03): 7-day Ordinary ¥50,000 online / ¥53,000 Exchange Order,
 * 14-day ¥80,000 / ¥84,000, Green ¥70,000 / ¥74,000 and ¥110,000 / ¥116,000 —
 * unchanged from the 26 Oct read.
 */
// Re-read 19 Nov 2026 (task-jtk-20261119-R06): online ¥50,000 / ¥80,000, Exchange Order
// ¥53,000 / ¥84,000 (the post-1-October-2026 figures), Green ¥70,000 / ¥74,000 — unchanged.
// Re-read 29 Nov 2026 (task-jtk-20261129-R02): Exchange Order ¥53,000 / ¥84,000 / ¥105,000,
// online ¥50,000 / ¥80,000 / ¥100,000, Green ¥74,000 / ¥70,000 — unchanged.
// Re-read 7 Dec 2026 (task-jtk-20261207-R07): Exchange Order ¥53,000 / ¥84,000 / ¥105,000,
// online ¥50,000 / ¥80,000 / ¥100,000 — unchanged.
const PASS_CHECKED_ISO = "2026-12-07";
const PASS_CHECKED = checkedLabel(PASS_CHECKED_ISO);

/** JR Central's Tokaido figures and the Kyoto–Osaka times, from the 25 Oct 2026 read. */
const RAIL_CHECKED = checkedLabel("2026-10-25");

/** Kinkaku-ji's admission, from the 22 Oct 2026 read on shokoku-ji.jp. */
const KINKAKUJI_CHECKED = checkedLabel("2026-10-22");

/** Osaka Castle's admission and hours, from the 23 Oct 2026 read on osakacastle.net. */
const OSAKA_CASTLE_CHECKED = checkedLabel("2026-10-23");

/** Senso-ji's published hours, carried over from the 21 Oct 2026 read on senso-ji.jp. */
const SENSOJI_CHECKED = checkedLabel("2026-10-21");

type Stop = {
  time: string;
  place: string;
  /** Our planning allowance, not an operator figure. */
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
  intro: ReactNode;
  stops: Stop[];
  book: ReactNode;
  picks: Pick[];
  /** A second seller, where that day's headline Klook product is a low-paying band. */
  gyg?: GygListing;
};

const days: Day[] = [
  {
    n: 1,
    label: "Day 1",
    heading: "Day 1 — Tokyo: the Airport Run, and One Neighbourhood on Foot",
    intro:
      "Transport, check-in, and one neighbourhood within twenty minutes of the door. Ten days is long enough that you do not have to spend the landing day proving something: Narita is an hour or more from the centre, you arrive with cases at the hour the trains are fullest, and the day you try to sightsee through jet lag is the day you remember least. What this day is for is getting the phone online, getting the luggage into a room, and eating somewhere nearby.",
    stops: [
      {
        time: "On landing",
        place: "Immigration, baggage, and getting your phone online",
        allow: "1–1.5 hours",
        getting: "n/a",
        booking: "An eSIM activated before you fly — there is nothing to collect",
      },
      {
        time: "Afternoon or evening",
        place: "Airport to your Tokyo base",
        allow: "40 minutes to 1.5 hours, by airport and base",
        getting: "Narita Express, Keisei Skyliner or a limousine bus; Keikyu or the monorail from Haneda",
        booking: "Worth booking — a reserved seat with luggage space beats a rush-hour local",
      },
      {
        time: "Late afternoon",
        place: "Check in and drop the cases",
        allow: "1 hour",
        getting: "On foot from the station, if you picked the base for that",
        booking: "Four nights in Tokyo, booked ahead",
      },
      {
        time: "Evening",
        place: "Your own neighbourhood — Omoide Yokocho in Shinjuku, Nakamise in Asakusa, the Marunouchi side if you are at Tokyo Station",
        allow: "2–3 hours",
        getting: "On foot",
        booking: "No",
      },
    ],
    book: (
      <>
        The airport leg and your data, both before you fly, plus the subway ticket for Days 2 to 4.
        Which Narita route suits you depends entirely on which side of the city you are sleeping on,
        and our{" "}
        <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>{" "}
        works through all of them; the limousine bus is the one to pick with large cases or a hotel
        that is not beside a station, and it has a guide of its own in our{" "}
        <Link href="/guides/transport/tokyo-airport-limousine-bus">Tokyo airport limousine bus guide</Link>.
        The Tokyo Subway Ticket is {PRICES.tokyoSubwayTicket.adult} for 24 hours, ¥1,500 for 48 and
        ¥2,000 for 72 on the official prices checked. On a ten-day trip the 72-hour version is the
        one that fits, because Days 2, 3 and 4 are all Metro and Toei days — and it covers neither JR
        nor the Yamanote Line, which is the thing people get wrong about it.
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
    heading: "Day 2 — West Tokyo: Meiji Jingu, Harajuku, Shibuya and a Rooftop at Sunset",
    intro:
      "One side of the Yamanote loop, finishing above it. This is Day 2 rather than later because it holds the booking most likely to be gone — the SHIBUYA SKY sunset slot — and on a ten-day plan a failed sunset booking has three more Tokyo evenings to move into, which is the single biggest practical advantage this trip length has over a week. Everything before the rooftop is free to walk into, so the day survives a late start after a long flight.",
    stops: [
      {
        time: "Morning, from opening",
        place: "Meiji Jingu and the gravel approach through the forest",
        allow: "1–1.5 hours",
        getting: "JR Yamanote Line to Harajuku; the entrance is beside the station",
        booking: "No ticket — free, and open sunrise to sunset",
      },
      {
        time: "Late morning",
        place: "Takeshita Street, then Omotesando and Cat Street walking south",
        allow: "2 hours",
        getting: "On foot from the shrine",
        booking: "No",
      },
      {
        time: "Early afternoon",
        place: "Shinjuku — the free Metropolitan Government Building decks and Shinjuku Gyoen",
        allow: "2–2.5 hours",
        getting: "Yamanote Line from Harajuku",
        booking: "No — the Tocho decks charge nothing at all",
      },
      {
        time: "Mid-afternoon",
        place: "Shibuya: the Scramble Crossing, Hachiko and the backstreets",
        allow: "1.5 hours",
        getting: "Yamanote Line to Shibuya",
        booking: "No",
      },
      {
        time: "Late afternoon / sunset",
        place: "SHIBUYA SKY, on top of Shibuya Scramble Square",
        allow: "1–1.5 hours",
        getting: "The entrance is inside the station building",
        booking: "Yes — a timed slot, and sunset is the one that sells out",
      },
      {
        time: "Evening",
        place: "Dinner in Shibuya, or two stops back up the line to Shinjuku",
        allow: "2–3 hours",
        getting: "On foot, or one Yamanote hop",
        booking: "No, unless you want a guided crawl",
      },
    ],
    book: (
      <>
        The Shibuya Sky slot, and nothing else — the rest of this day sells no tickets at all. Online
        was {PRICES.shibuyaSky.adult} against {PRICES.shibuyaSky.atDoor} at the door on the official
        prices checked, and the route you book through matters as much as the price: the official
        site has rejected many foreign-issued cards since July 2024, which our{" "}
        <Link href="/guides/attractions/shibuya-sky-tickets">Shibuya Sky tickets guide</Link> covers
        in full. If the sunset window has gone for your date, move it rather than dropping it — you
        have Day 3 and Day 4 evenings spare, and in winter the{" "}
        <Link href="/guides/attractions/tokyo-illumination-tours">Tokyo illuminations</Link> make an
        evening of their own in exactly these districts. The free Metropolitan Government Building
        decks in Shinjuku are the no-ticket fallback and are already on this day&apos;s table;{" "}
        <Link href="/guides/attractions/tokyo-observation-decks">our Tokyo observation decks comparison</Link>{" "}
        puts the four side by side.
      </>
    ),
    picks: [
      { label: "Check Shibuya Sky tickets →", url: shibuyaSkyTicketUrl },
      { label: "Tokyo Subway Ticket →", url: tokyoSubwayTicket.url },
    ],
    gyg: gygShibuyaSky,
  },
  {
    n: 3,
    label: "Day 3",
    heading: "Day 3 — East Tokyo: Senso-ji Early, Skytree, and teamLab Planets",
    intro: (
      <>
        The old-town side, and the day with the one genuinely compulsory booking of the trip.
        Senso-ji&apos;s main hall opens at 06:00 — 06:30 from October to March, on the temple&apos;s
        own published hours, read on {SENSOJI_CHECKED} — so an early start buys you more here than
        anywhere else in Tokyo. teamLab Planets is the fixed point: a 30-minute entry slot with
        nothing sold on site, which means this day is built around a time you chose weeks ago.
      </>
    ),
    stops: [
      {
        time: "Early morning",
        place: "Senso-ji and Nakamise-dori, Asakusa",
        allow: "1.5 hours",
        getting: "Ginza Line or Toei Asakusa Line to Asakusa",
        booking: "No ticket — the main hall opens 06:00 (06:30 October–March)",
      },
      {
        time: "Mid-morning",
        place: "Kimono or yukata rental, then the temple lanes and the Sumida riverside",
        allow: "3–4 hours, including the dressing appointment",
        getting: "The shops are a few minutes on foot from Kaminarimon",
        booking: "Yes — a fixed dressing slot, and the outfit is due back the same day",
      },
      {
        time: "Early afternoon",
        place: "TOKYO SKYTREE, Floor 350, and Solamachi beneath it",
        allow: "2 hours",
        getting: "One stop on the Tobu Skytree Line from Asakusa, or about 20 minutes on foot",
        booking: "Advised — the same-day counter adds a service fee per ticket",
      },
      {
        time: "Mid-afternoon",
        place: "teamLab Planets TOKYO, Toyosu",
        allow: "2 hours, including the entry queue",
        getting: "Yurikamome to Shin-Toyosu, or Yurakucho Line to Toyosu",
        booking: "Required — a 30-minute entry slot, with no walk-up counter",
      },
      {
        time: "Evening",
        place: "Ginza, Tsukishima or the Odaiba waterfront for dinner",
        allow: "2–3 hours",
        getting: "Yurakucho Line from Toyosu, or the Yurikamome out to Odaiba",
        booking: "No",
      },
    ],
    book: (
      <>
        teamLab Planets, without exception: entry is a 30-minute slot, the official store states
        nothing is sold on site, and the adult price moves with the date — {PRICES.teamlabPlanets.adult}{" "}
        on the figures checked. Our{" "}
        <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets tickets guide</Link>{" "}
        also covers what to wear, because parts of it are walked barefoot through water. The kimono
        appointment shapes this day rather than decorating it — the Klook listing for Kimono Yae, by
        Kaminarimon, asks for the outfit back by 17:30, so plan the return before Toyosu rather than
        after it; our{" "}
        <Link href="/guides/attractions/asakusa-kimono-rental">Asakusa kimono rental guide</Link> sets
        out the deadlines shop by shop. Skytree is worth booking for a different reason: at{" "}
        {PRICES.tokyoSkytree.adult} for an adult, buying ahead is simply cheaper than the same-day
        counter, as our{" "}
        <Link href="/guides/attractions/tokyo-skytree-tickets">Tokyo Skytree tickets guide</Link>{" "}
        explains. If the evening goes out to Odaiba, Sega&apos;s indoor park there is covered in our{" "}
        <Link href="/guides/attractions/tokyo-joypolis-tickets">Tokyo Joypolis tickets</Link> guide.
      </>
    ),
    picks: [
      { label: "teamLab Planets tickets →", url: teamlabPlanetsTicketUrl },
      { label: "Asakusa kimono rental →", url: asakusaKimonoYae.url },
      { label: "TOKYO SKYTREE ticket →", url: skytreeTicket.url },
    ],
    gyg: gygTeamlabPlanets,
  },
  {
    n: 4,
    label: "Day 4",
    heading: "Day 4 — The Fourth Tokyo Day: a Park, a Coast or a Shrine Town",
    intro: (
      <>
        This is the day a seven-day trip does not have, and the reason to plan ten rather than
        seven. Three days covers Tokyo&apos;s headline sights; the fourth is the one where you pick
        something the city round-ups treat as optional. There are three honest versions of it, and
        only one of them has to be decided before you fly.
      </>
    ),
    stops: [
      {
        time: "Option A — all day",
        place: "Tokyo Disneyland or DisneySea, Maihama",
        allow: "A full day, 10 hours or more",
        getting: "JR Keiyo Line from Tokyo Station, about 15–20 minutes",
        booking: "Required, weeks ahead — date-specified, with no gate sales",
      },
      {
        time: "Option B — all day",
        place: "Kamakura and Enoshima: the Great Buddha, Hase-dera and the coast",
        allow: "A full day, about 8 hours door to door",
        getting: "JR Yokosuka Line from Tokyo or Shinagawa, about an hour",
        booking: "No — the temples take cash at the gate",
      },
      {
        time: "Option C — all day",
        place: "Nikko: Toshogu and the Kegon Falls side of the valley",
        allow: "A long full day, 10–11 hours door to door",
        getting: "Tobu limited express from Asakusa, or the shinkansen to Utsunomiya",
        booking: "The train seat only, and worth it in autumn",
      },
      {
        time: "Evening, whichever you picked",
        place: "Back in Tokyo — and pack, because Day 5 starts early with luggage",
        allow: "2–3 hours",
        getting: "The same line back",
        booking: "No",
      },
    ],
    book: (
      <>
        Only one of the three, and only if it is Disney. A Tokyo Disney ticket is date-specified and
        has had no same-day gate sales for some time, which makes it the earliest booking on this
        itinerary after the hotels — our{" "}
        <Link href="/guides/attractions/tokyo-disney-tickets">Tokyo Disney tickets guide</Link>{" "}
        explains how to buy it when the official site rejects your card, and if the park day is the
        point of the trip it is worth sleeping at Maihama rather than commuting to a gate that opens
        before the Keiyo Line gets busy (our{" "}
        <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link> guide compares
        the 25 hotels by shuttle and early entry). Kamakura needs nothing booked at all: Kotoku-in is{" "}
        {PRICES.kotokuin.adult} for an adult and Hase-dera {PRICES.hasedera.adult}, both paid at the
        gate, and our{" "}
        <Link href="/guides/attractions/kamakura-day-trip">Kamakura day trip guide</Link> has the
        walking order. Nikko is the one to reserve a seat for rather than a ticket;{" "}
        <Link href="/guides/attractions/nikko-day-trip">our Nikko day trip guide</Link> covers which
        train and how long the valley really takes. And if none of the three appeals,{" "}
        <Link href="/guides/attractions/things-to-do-tokyo">our Tokyo round-up</Link> lists what else
        in the city is worth a whole day.
      </>
    ),
    picks: [
      { label: "Kamakura & Enoshima day tour →", url: kamakuraEnoshimaDayTourUrl },
      { label: "Hotels around Maihama →", url: tokyoDisneyStayAreas[0].url },
      { label: "Hotels in Urayasu / Shin-Urayasu →", url: tokyoDisneyStayAreas[1].url },
      { label: "Tokyo Subway Ticket →", url: tokyoSubwayTicket.url },
    ],
  },
  {
    n: 5,
    label: "Day 5",
    heading: "Day 5 — Hakone or Mt. Fuji, and the Train West to Kyoto",
    intro: (
      <>
        The day that makes this a ten-day plan rather than a week plus three. You check out of Tokyo
        in the morning, spend the day in the mountains, and sleep in Kyoto — and the reason that
        works is geography: <strong>Odawara, the gateway station for Hakone, is on the Tokaido
        Shinkansen</strong>, so a Hakone day can end on a westbound train instead of doubling back
        to Tokyo. The Odakyu Romancecar runs Shinjuku to Hakone-Yumoto in{" "}
        <strong>approx. 80 minutes</strong> on Odakyu&apos;s own figure, checked {OWN}. Leave the
        cases in a Hakone-Yumoto or Odawara locker for the day; do not drag them round the loop.
      </>
    ),
    stops: [
      {
        time: "Early morning",
        place: "Check out of Tokyo, and the Romancecar from Shinjuku",
        allow: "Approx. 80 minutes to Hakone-Yumoto",
        getting: "Odakyu Limited Express Romancecar; the Freepass covers the fare, not the surcharge",
        booking: "The Romancecar seat is reserved, so yes — and the Freepass separately",
      },
      {
        time: "Mid-morning",
        place: "Luggage into a locker, then the Hakone loop: the mountain railway and the cable car to Owakudani",
        allow: "2.5–3 hours",
        getting: "Hakone Tozan Railway, then the cable car and ropeway, all on the Freepass",
        booking: "No — the Freepass is the booking",
      },
      {
        time: "Early afternoon",
        place: "Lake Ashi by pirate ship, and the Hakone Shrine torii on the water",
        allow: "2 hours",
        getting: "Ropeway down to Togendai, then the boat to Moto-Hakone",
        booking: "No — also on the Freepass",
      },
      {
        time: "Mid-afternoon",
        place: "Back down to Odawara, and the Tokaido Shinkansen west",
        allow: "Allow 1 hour to get back down and collect the cases",
        getting: "Hakone Tozan bus or train to Odawara, which is a shinkansen station",
        booking: "A reserved seat — and check which services stop at Odawara on your date",
      },
      {
        time: "Evening",
        place: "Arrive Kyoto, check in, and walk as far as Pontocho and the Kamo riverbank",
        allow: "2–3 hours",
        getting: "Kyoto Station is the terminus for this leg; subway or bus from there",
        booking: "Three nights in Kyoto, booked ahead",
      },
    ],
    book: (
      <>
        Three things, in this order: the Hakone Freepass, the Romancecar seat, and the westbound
        shinkansen seat. The Freepass is {PRICES.hakoneFreepass.adult} for two days from Shinjuku and
        ¥7,500 for three, with a child rate of {PRICES.hakoneFreepass.child}, and it covers eight
        modes of transport round the loop — but <em>not</em> the Romancecar surcharge, which Odakyu
        publishes as <strong>¥1,200 for an adult and ¥600 for a child aged 6 to 11</strong> on top,
        read on {OWN}. There is no one-day version of the Freepass, which our{" "}
        <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass guide</Link> explains, and
        the loop itself is laid out in our{" "}
        <Link href="/guides/attractions/hakone-day-trip-from-tokyo">Hakone day trip guide</Link>.
        <br />
        <br />
        <strong>If you would rather have Mt. Fuji than Hakone,</strong> the swap is clean but the
        return is not: Kawaguchiko&apos;s highway buses run back to Shinjuku rather than to a
        shinkansen station, so a Fuji version of this day means an extra Tokyo night and a Day 6
        morning train. The Mt. Fuji Pass is {PRICES.mtFujiPass.adult} for one day, ¥10,200 for two
        and ¥12,400 for three, and it covers getting <em>around</em> the Five Lakes rather than
        getting out of Tokyo — our{" "}
        <Link href="/guides/attractions/mt-fuji-day-trip-tokyo">Mt. Fuji day trip guide</Link> and{" "}
        <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo">Kawaguchiko day trip guide</Link>{" "}
        set out both routes. The third option is to let a coach do it: a join-in Fuji-and-Hakone day
        collects you in Tokyo and returns you there, which removes the luggage problem and the
        timetable at the cost of the westbound train.
        <br />
        <br />
        <strong>If Studio Ghibli matters more than the mountains,</strong> the same westbound
        Tokaido Shinkansen stops at Nagoya, the gateway to Ghibli Park — our{" "}
        <Link href="/guides/transport/tokyo-to-nagoya-shinkansen">bullet train from Tokyo to Nagoya guide</Link>{" "}
        covers the train, and our{" "}
        <Link href="/guides/attractions/ghibli-park-tickets">Ghibli Park tickets guide</Link> covers the
        pass, which goes on sale two months ahead and is never sold at the gate. The park is closed on
        Tuesdays, so check the day before you swap.
      </>
    ),
    picks: [
      { label: "Hakone Freepass (2-day / 3-day) →", url: hakoneFreepass.url },
      { label: "Mt. Fuji & Hakone day tour →", url: fujiHakoneDayTour.url },
      { label: "Tokyo – Mt. Fuji highway bus →", url: tokyoMtFujiHighwayBus.url },
      { label: "Mt. Fuji Pass (1, 2 or 3 day) →", url: mtFujiPass.url },
      { label: "Tokyo → Kyoto shinkansen tickets →", url: shinkansenTokyoKyoto.url },
    ],
    gyg: gygFujiFromTokyo,
  },
  {
    n: 6,
    label: "Day 6",
    heading: "Day 6 — Kyoto, the East Side: Fushimi Inari at Dawn, Kiyomizu-dera and Gion",
    intro: (
      <>
        The one day of the ten where the hour you start genuinely changes what you see. Kyoto&apos;s
        famous sites are small and the coaches arrive at ten; Fushimi Inari has no gate, no fee and
        no closing time, and Kiyomizu-dera opens at 6:00 on the temple&apos;s own statement. Almost
        nothing on this day sells a ticket, which makes it the easiest to book and the hardest to
        pace — and the reason three Kyoto nights beats two is that you can do this day at dawn
        without having also arrived on a train that morning.
      </>
    ),
    stops: [
      {
        time: "From first light",
        place: "Fushimi Inari Taisha and the torii path up the hill",
        allow: "1.5–3 hours, depending on how far up you go",
        getting: "JR Nara Line to Inari (two stops from Kyoto Station) or Keihan to Fushimi Inari",
        booking: "No — no gate, no fee and no closing time",
      },
      {
        time: "Mid-morning",
        place: "Kiyomizu-dera, then Sannenzaka and Ninenzaka downhill",
        allow: "2.5 hours",
        getting: "Bus 100 or 206 from Kyoto Station to Kiyomizu-michi, then uphill on foot",
        booking: "No — walk up and pay at the gate; the temple opens at 6:00",
      },
      {
        time: "Early afternoon",
        place: "Kimono or yukata, if you want it — the Gion and Kiyomizu shops are set up for exactly this walk",
        allow: "3–4 hours including the dressing appointment",
        getting: "The shops are on the lanes you are already on",
        booking: "Yes — a dressing slot and a return deadline in the shop's calendar",
      },
      {
        time: "Late afternoon",
        place: "Yasaka Shrine, Maruyama Park and the Gion lanes",
        allow: "1.5–2 hours",
        getting: "On foot downhill from Ninenzaka",
        booking: "No",
      },
      {
        time: "Evening",
        place: "Pontocho, Nishiki Market's covered arcade and Kawaramachi",
        allow: "2–3 hours",
        getting: "On foot from Gion across Shijo bridge; Karasuma subway to Shijo for the market",
        booking: "No",
      },
    ],
    book: (
      <>
        Almost nothing, and that is the most useful fact about a Kyoto day. The temples are walk-up
        and take cash at the gate. The two things that do run on a booking are a kimono fitting,
        which has a dressing slot and a return deadline in the shop&apos;s calendar rather than
        yours, and the Sagano scenic railway on Day 7 in peak autumn colour or blossom season — our{" "}
        <Link href="/guides/attractions/kyoto-kimono-rental">Kyoto kimono rental guide</Link> splits
        the shops by area and sets out the return times. If three Kyoto days feels like navigation
        rather than sightseeing, a one-day highlight coach ties Kiyomizu-dera, Kinkaku-ji, Fushimi
        Inari and Arashiyama into a single guided day, which is the version to take on a wet
        forecast. What to see and in what order is in our{" "}
        <Link href="/guides/attractions/things-to-do-kyoto">Kyoto round-up</Link>, and the buses and
        the two subway lines in our{" "}
        <Link href="/guides/transport/kyoto-transportation">getting around Kyoto guide</Link>. In blossom
        season, Kyoto&apos;s normal full bloom is 4 April; Maruyama Park, the Philosopher&apos;s Path and
        Arashiyama are compared in our{" "}
        <Link href="/guides/attractions/japan-cherry-blossom-season">Japan cherry blossom season guide</Link>.
      </>
    ),
    picks: [
      { label: "Kyoto Station kimono rental →", url: kyotoKimonoAiwafukuStation.url },
      { label: "Kyoto & Nara day trip →", url: kyotoNaraKiyomizuTour.url },
    ],
    gyg: gygKyoto,
  },
  {
    n: 7,
    label: "Day 7",
    heading: "Day 7 — Nara in a Day, From Kyoto",
    intro: (
      <>
        A day trip that costs you no hotel night and almost no money. On Nara Prefecture&apos;s own
        official travel guide, checked {OWN}, Kyoto Station to Kintetsu-Nara is{" "}
        <strong>approx. 34 minutes</strong> on the Kintetsu Limited Express and Kyoto Station to JR
        Nara <strong>approx. 41 minutes</strong> on the JR Rapid — so the travelling is under an hour
        and a half for the whole round trip. Nara Park and the deer are free; the Great Buddha Hall
        at Todai-ji is the only admission a standard Nara day actually pays.
      </>
    ),
    stops: [
      {
        time: "Early morning",
        place: "Kyoto to Nara",
        allow: "Approx. 34 minutes by Kintetsu Limited Express, approx. 41 by JR Rapid",
        getting: "Kintetsu from Kyoto Station to Kintetsu-Nara, or the JR Nara Line to JR Nara",
        booking: "Only the Kintetsu limited express seat, which is a surcharge on the fare",
      },
      {
        time: "Morning",
        place: "Nara Park and the deer lawns, walking up towards Todai-ji",
        allow: "1–1.5 hours",
        getting: "On foot from Kintetsu-Nara; a little further from JR Nara",
        booking: "No — the park and the deer are free",
      },
      {
        time: "Late morning",
        place: "Todai-ji's Daibutsuden and the Great Buddha",
        allow: "1–1.5 hours",
        getting: "On foot through the park",
        booking: "No — pay at the gate",
      },
      {
        time: "Early afternoon",
        place: "Kasuga Taisha's lantern approach, and Nigatsu-do above it for the view back over the city",
        allow: "1.5–2 hours",
        getting: "On foot, uphill from Todai-ji",
        booking: "No — the grounds are largely free, with charges for certain inner areas",
      },
      {
        time: "Mid-afternoon",
        place: "Naramachi's old merchant lanes, or Isuien garden",
        allow: "1.5 hours",
        getting: "On foot, back down towards Kintetsu-Nara",
        booking: "No",
      },
      {
        time: "Evening",
        place: "Back to Kyoto for dinner",
        allow: "Under an hour each way",
        getting: "The line you came out on",
        booking: "No",
      },
    ],
    book: (
      <>
        Nothing, unless you want somebody else to drive. Todai-ji&apos;s Great Buddha Hall was{" "}
        {PRICES.todaiji.adult} for an adult and {PRICES.todaiji.child} for ages 6 to 12 on the
        figures checked, paid at the gate, and the hall closes at 17:30 from April to October and
        17:00 from November to March — which matters on a short winter afternoon and matters more on
        a guided tour whose timings you do not control. Our{" "}
        <Link href="/guides/attractions/nara-day-trip">Nara day trip guide</Link> has the routes from
        both Kyoto and Osaka and the walking order inside the park. The coach alternative is worth a
        look if you would rather pair Nara with Arashiyama or Fushimi Inari and skip Day 8&apos;s
        morning: the joined-up day tours do exactly that, and most of them depart Osaka or Kyoto. If
        a Nara day sounds thin for a ten-day trip, it is the opposite — it is the cheapest day on
        this plan and the one people come back talking about.
      </>
    ),
    picks: [
      { label: "Kyoto & Nara day tour (Sagano, Nara Park, Fushimi Inari) →", url: kyotoNaraArashiyamaTour.url },
      { label: "Arashiyama, Kinkaku-ji & Nara Todai-ji day tour →", url: arashiyamaNaraTodaijiTour.url },
      { label: "Kyoto & Nara day trip →", url: kyotoNaraKiyomizuTour.url },
    ],
    gyg: gygNara,
  },
  {
    n: 8,
    label: "Day 8",
    heading: "Day 8 — Arashiyama in the Morning, Then Across to Osaka",
    intro: (
      <>
        Half a Kyoto day and half a move, which only works because the move is so short. On the
        official Kyoto travel guide&apos;s figures, read {RAIL_CHECKED}, Kyoto Station to Osaka
        Station is about <strong>30 minutes</strong> on the JR Special Rapid, Kyoto-Kawaramachi to
        Osaka-umeda about <strong>45 minutes</strong> on the Hankyu, and the Keihan limited express
        about <strong>48 minutes</strong>. Nothing on any of the three is reserved, so there is no
        seat to book and no departure to make: do Arashiyama in the morning, collect the cases after
        lunch, and be in Osaka before the hotel will take them.
      </>
    ),
    stops: [
      {
        time: "Early morning",
        place: "Arashiyama: the bamboo grove before the coaches, Tenryu-ji and Togetsukyo bridge",
        allow: "3 hours",
        getting: "JR Sagano Line to Saga-Arashiyama, about 15 minutes from Kyoto Station",
        booking: "No for the grove; Tenryu-ji charges at the gate",
      },
      {
        time: "Mid-morning",
        place: "The Sagano Romantic Train or the Hozugawa river boat, if you want one",
        allow: "1–2 hours",
        getting: "Torokko Saga station, beside Saga-Arashiyama",
        booking: "Yes in autumn and blossom season — the torokko is a reserved seat, and it is closed from 30 December 2026 to 28 February 2027",
      },
      {
        time: "Early afternoon",
        place: "Kinkaku-ji, the Golden Pavilion — or straight back for the cases if you would rather not rush it",
        allow: "1 hour",
        getting: "City bus 11 or 59 towards Kinkakuji-michi, about 40 minutes from Arashiyama",
        booking: "No — 9:00 to 17:00, pay at the gate",
      },
      {
        time: "Mid-afternoon",
        place: "Check out of Kyoto and cross to Osaka",
        allow: "About 30 minutes by JR, 45 by Hankyu, 48 by Keihan",
        getting: "JR Special Rapid from Kyoto Station, Hankyu from Kawaramachi, or Keihan from Sanjo",
        booking: "No — a turn-up-and-go leg, and an IC card opens the gate",
      },
      {
        time: "Evening",
        place: "Dotonbori, the Glico sign, Kuromon Market and a river cruise",
        allow: "3 hours",
        getting: "On foot from Namba",
        booking: "Yes for the cruise — the boats run to fixed departure times",
      },
    ],
    book: (
      <>
        The torokko, if your date is in autumn colour or blossom season, and the{" "}
        <Link href="/guides/attractions/dotonbori-river-cruise">Dotonbori boat ride</Link> (¥2,000, about
        20 minutes) if you want it. Kinkaku-ji was ¥500 for an adult and ¥300 for elementary and junior-high
        children on the figures read on {KINKAKUJI_CHECKED}, and it is 9:00 to 17:00 — so a late
        Arashiyama morning quietly rules it out, which is fine. The Sagano Romantic Train is the one
        booking on this day that can be impossible rather than inconvenient: its reserved seats go a
        month ahead in autumn and it is closed from 30 December 2026 to 28 February 2027, with a new
        train and a seat fee from 1 March 2027, all of which our{" "}
        <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train guide</Link>{" "}
        sets out. The river runs when the train does not: the{" "}
        <Link href="/guides/attractions/hozugawa-river-boat-ride">Hozugawa River Boat Ride</Link> from
        Kameoka has four boats a day in winter and stops only from 29 December to 4 January. Do <em>not</em> plan the move for the morning and Arashiyama for the afternoon: the
        grove at 14:00 in October is a queue, and the point of three Kyoto nights is to be there at
        nine.
      </>
    ),
    picks: [
      { label: "Sagano train & Hozugawa boat day →", url: saganoHozugawaGuaranteedTour.url },
      { label: "Dotonbori river cruise →", url: dotonboriCityCruise.url },
      { label: "Osaka Amazing Pass (1-day / 2-day) →", url: osakaAmazingPass.url },
    ],
  },
  {
    n: 9,
    label: "Day 9",
    heading: "Day 9 — Hiroshima and Miyajima by Shinkansen, or a Whole Osaka Day",
    intro: (
      <>
        Route A spends this day in Hiroshima and on Miyajima and sleeps in Osaka again. Shin-Osaka to
        Hiroshima is ¥10,750 for a reserved seat each way and about 1 hour 20 minutes on the fastest
        train (JR West, read 21 November 2026), the JR local and the JR ferry out to Miyajima are
        about 45 minutes and ¥620 from Hiroshima Station (dive-hiroshima.com, read 8 November 2026),
        and the 5-day Kansai-Hiroshima Area Pass at ¥17,000 covers all of it. If you would rather
        stay in Osaka, the second half of the table is the city version: the castle and the bay, or
        Universal Studios Japan, which has not sold same-day tickets at the gate since May 2025.
      </>
    ),
    stops: [
      {
        time: "Route A — early morning",
        place: "Shin-Osaka → Hiroshima on the Sanyo Shinkansen",
        allow: "About 1 hour 20 minutes on the fastest train",
        getting: "Sanyo Shinkansen from Shin-Osaka, reserved seat",
        booking: "Yes — the seat, or the Kansai-Hiroshima Area Pass with free seat reservations",
      },
      {
        time: "Route A — morning",
        place: "Peace Memorial Park, the Atomic Bomb Dome and the Peace Memorial Museum (¥200 adult)",
        allow: "2.5–3 hours",
        getting: "Tram or loop bus from Hiroshima Station",
        booking: "No — the museum is paid at the door",
      },
      {
        time: "Route A — afternoon",
        place: "Miyajima: Itsukushima Shrine (¥300 adult) and the floating torii",
        allow: "3 hours",
        getting: "JR to Miyajimaguchi, then the JR ferry, about 10 minutes (¥200, plus the ¥100 visitor tax)",
        booking: "No — the JR ferry is on the JR Pass and the JR West passes",
      },
      {
        time: "Route A — evening",
        place: "Hiroshima → Shin-Osaka, dinner back in Namba",
        allow: "About 1 hour 20 minutes",
        getting: "Sanyo Shinkansen",
        booking: "Yes — the return seat",
      },
      {
        time: "Or, Osaka — morning",
        place: "Osaka Castle and the park around it",
        allow: "2–2.5 hours",
        getting: "Osaka Loop Line to Osakajokoen, or the Tanimachi subway",
        booking: "No — the main tower is 9:00 to 18:00, last admission 17:30",
      },
      {
        time: "Or, Osaka — early afternoon",
        place: "Osaka Aquarium Kaiyukan, or Shinsekai and Tsutenkaku if you would rather stay on land",
        allow: "3 hours for the aquarium",
        getting: "Chuo Line to Osakako for the Kaiyukan; Midosuji Line for Shinsekai",
        booking: "Advised for the Kaiyukan — 15-minute entry slots, and it prices by date",
      },
      {
        time: "Or, Osaka — late afternoon",
        place: "Umeda Sky Building's rooftop ring, or the Shinsaibashi arcade",
        allow: "1.5–2 hours",
        getting: "Midosuji Line to Umeda, or to Shinsaibashi",
        booking: "No — but the Amazing Pass has a 15:00 cut-off on the Umeda deck",
      },
      {
        time: "Or, Osaka — evening",
        place: "Kuromon Market, Namba and dinner",
        allow: "2–3 hours",
        getting: "Midosuji Line to Namba or Nipponbashi",
        booking: "No",
      },
      {
        time: "Or, USJ — all day",
        place: "Universal Studios Japan instead of all of the above",
        allow: "A full day, 10 hours or more",
        getting: "JR Yumesaki Line to Universal City, about 15 minutes from Osaka Station",
        booking: "Required, weeks ahead — and Super Nintendo World separately again",
      },
    ],
    book: (
      <>
        For Route A, the train: either two single Shin-Osaka–Hiroshima seats (¥21,500 return) or the
        Kansai-Hiroshima Area Pass (¥17,000 for 5 consecutive days, sold to foreign passport holders
        on a Temporary Visitor entry), which also covers the JR Nara Line on Days 6 and 7, the Day 8 Kyoto–Osaka
        train, the Miyajima ferry and the Day 10 HARUKA. The order of the day, the tide and where to
        eat are in our{" "}
        <Link href="/guides/attractions/hiroshima-2-day-itinerary">Hiroshima 2-day itinerary</Link>, and
        the train choices in our{" "}
        <Link href="/guides/transport/osaka-to-hiroshima-shinkansen">Osaka to Hiroshima shinkansen guide</Link>;
        a guided day from Shin-Osaka with the bullet train included is the hands-off version.
        With days to spare after Hiroshima, Shikoku is across the bridge from Okayama: the{" "}
        <Link href="/guides/transport/all-shikoku-rail-pass">ALL SHIKOKU Rail Pass</Link> is ¥15,000 for
        3 days of Takamatsu, Kochi and Matsuyama, valid from Kojima south.
        If you stay in Osaka instead, it is the pass if this is a city day and the park ticket if it
        is not. The Osaka Amazing Pass is{" "}
        {PRICES.osakaAmazingPass.adult} for one day and ¥5,000 for two, and it bundles unlimited
        Osaka Metro and city buses with more than 40 free admissions — a genuinely different
        proposition from a Tokyo subway ticket, and our{" "}
        <Link href="/guides/attractions/osaka-attractions-pass">Osaka Amazing Pass guide</Link> works
        the break-even. Two things everyone assumes it covers and it does not: Universal Studios
        Japan and the Kaiyukan. Osaka Castle&apos;s main tower was ¥1,200 for an adult and ¥600 for a
        student, 9:00–18:00 with last admission 17:30, read on {OSAKA_CASTLE_CHECKED} — and that one
        <em>is</em> on the pass, as our{" "}
        <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets guide</Link>{" "}
        prices out. For the Umeda deck after the pass&apos;s 15:00 cut-off, the ticket price and opening
        hours are in our{" "}
        <Link href="/guides/attractions/umeda-sky-building-tickets">Umeda Sky Building tickets</Link> guide.
        The Kaiyukan sells 15-minute entry slots and prices by date; the detail is in our{" "}
        <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets">Kaiyukan tickets guide</Link>.
        If the answer is USJ, our{" "}
        <Link href="/guides/attractions/usj-tickets-express-pass">USJ tickets and Express Pass guide</Link>{" "}
        explains the Studio Pass tiers and when the Express Pass earns its price — and{" "}
        <Link href="/guides/attractions/things-to-do-osaka">our Osaka round-up</Link> covers what the
        pass reaches on the day you do not spend in a park.
      </>
    ),
    picks: [
      { label: "Kansai-Hiroshima Area Pass →", url: jrKansaiHiroshimaAreaPass.url },
      { label: "Osaka → Hiroshima shinkansen →", url: shinkansenOsakaHiroshima.url },
      { label: "Hiroshima & Miyajima day trip from Osaka →", url: osakaHiroshimaMiyajimaBulletTrainDayTrip.url },
      { label: "Osaka Amazing Pass (1-day / 2-day) →", url: osakaAmazingPass.url },
      { label: "Osaka Castle ticket →", url: osakaCastleTicket.url },
      { label: "Kaiyukan ticket →", url: osakaAquariumKaiyukanTicket.url },
      { label: "USJ Studio Pass →", url: usjStudioPassUrl },
    ],
    gyg: gygUsjExpressPass,
  },
  {
    n: 10,
    label: "Day 10",
    heading: "Day 10 — A Last Osaka Morning, and the Flight Out of Kansai",
    intro: (
      <>
        Finish in Osaka because Kansai Airport is easy from it and awkward from everywhere else. The
        Nankai Rapi:t connects Namba and Kansai Airport in a minimum of <strong>34 minutes</strong>{" "}
        on Nankai&apos;s own figure, and the JR Haruka runs from Tennoji, Shin-Osaka and Kyoto; both
        read {RAIL_CHECKED}. Work backwards from the flight — three hours before an international
        departure, plus the run out, plus the tax-free customs step if you are claiming it, which has
        to be done before baggage check-in rather than after.
      </>
    ),
    stops: [
      {
        time: "Early morning",
        place: "Breakfast at Kuromon Market, or the last of the Shinsaibashi arcade",
        allow: "1.5–2 hours",
        getting: "On foot from Namba",
        booking: "No",
      },
      {
        time: "Mid-morning",
        place: "Check out, and any tax-free refund paperwork before you leave the shops behind",
        allow: "1 hour",
        getting: "n/a",
        booking: "No — but the refund has to clear before baggage check-in",
      },
      {
        time: "Midday",
        place: "Osaka to Kansai Airport",
        allow: "A minimum of 34 minutes from Namba on the Rapi:t",
        getting: "Nankai Rapi:t from Namba, or the JR Haruka from Tennoji or Shin-Osaka",
        booking: "Worth booking — a reserved seat with luggage space",
      },
      {
        time: "At the airport",
        place: "Check-in, customs confirmation for the refund, security",
        allow: "Allow 3 hours before an international departure",
        getting: "n/a",
        booking: "No",
      },
    ],
    book: (
      <>
        The airport leg, the night before at the latest, and each of the two trains has a catch worth
        knowing. The Rapi:t&apos;s limited express charge is ¥700 for an adult and ¥350 for a child{" "}
        <em>on top of</em> the basic fare, on Nankai&apos;s own figures read {RAIL_CHECKED}. The
        HARUKA one-way ticket is sold only to foreign passport holders entering Japan as a Temporary
        Visitor, cannot be bought once you are in the country, and its prices changed on 1 November
        2026 — ¥1,600 to Tennoji, ¥1,900 to Osaka or Shin-Osaka and ¥2,700 to Kyoto for an adult from
        that date, read off JR West&apos;s own page on the same date. Our{" "}
        <Link href="/guides/transport/haruka-vs-nankai-rapit">Haruka vs Nankai Rapi:t comparison</Link>{" "}
        puts them side by side and our{" "}
        <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer guide</Link> adds
        the Itami routes. If you are claiming consumption tax back on ten days of shopping, our{" "}
        <Link href="/guides/money/tax-free-shopping-japan">tax-free shopping guide</Link> explains the
        order the airport wants it done in.
      </>
    ),
    picks: [
      { label: "JR Haruka ticket →", url: jrHarukaUrl },
      { label: "Nankai Rapi:t ticket →", url: nankaiRapitUrl },
    ],
  },
];

/** Nights per base — the decision every other one follows from. */
const nightsRows = [
  {
    base: "Tokyo",
    nights: "4 nights (Days 1–4)",
    why: "An airport day, the west side of the loop with the rooftop slot, the east side with teamLab Planets, and a fourth day for a park, a coast or a shrine town. The fourth day is the whole reason to plan ten rather than seven.",
    moving: "40 minutes to 1.5 hours in from the airport",
  },
  {
    base: "Kyoto",
    nights: "3 nights (Days 5–7)",
    why: "An arrival evening off the mountain train, one full east-side day starting at dawn, and a Nara day trip — with Arashiyama on the morning of Day 8 before you move. Three nights is what lets the dawn day be a dawn day.",
    moving: "The Hakone day ends at Odawara, which is a Tokaido Shinkansen station",
  },
  {
    base: "Osaka",
    nights: "2 nights (Days 8–9), flying out on Day 10",
    why: "A Dotonbori evening on arrival, a Hiroshima and Miyajima day trip by shinkansen on Route A — or one whole Osaka day, or Universal Studios Japan — and a short morning before the airport.",
    moving: "About 30 minutes from Kyoto by JR Special Rapid",
  },
];

/** Published journey times for every long leg on this plan. */
const longDistance = [
  {
    leg: "Shinjuku → Hakone-Yumoto (Day 5)",
    how: "Odakyu Limited Express Romancecar",
    time: "Approx. 80 minutes",
    cost: "Hakone Freepass ¥7,100 (2-day) plus a Romancecar surcharge of ¥1,200 adult / ¥600 child",
    source: "odakyu-global.com",
    checked: OWN_CHECKED,
  },
  {
    leg: "Odawara → Kyoto (Day 5)",
    how: "Tokaido Shinkansen westbound from Odawara, the Hakone gateway station",
    time: "Shorter than the Tokyo departure below; which services call at Odawara varies, so check your date",
    cost: "Fare and seat class move with the train type and season — check your date",
    source: "global.jr-central.co.jp",
    checked: "2026-10-25",
  },
  {
    leg: "Tokyo → Kyoto (the direct version of Day 5)",
    how: "Tokaido Shinkansen from Tokyo or Shinagawa",
    time: "About 130 minutes; about 170 minutes on the Hikari",
    cost: "Fare and seat class move with the train type and season — check your date",
    source: "global.jr-central.co.jp, kyoto.travel",
    checked: "2026-10-25",
  },
  {
    leg: "Kyoto → Nara (Day 7), Kintetsu",
    how: "Kintetsu Limited Express, Kyoto Station to Kintetsu-Nara",
    time: "Approx. 34 minutes",
    cost: "Private railway, so not JR-pass valid; the limited express seat is a surcharge on the fare",
    source: "visitnara.jp",
    checked: OWN_CHECKED,
  },
  {
    leg: "Kyoto → Nara (Day 7), JR",
    how: "JR Nara Line Rapid, Kyoto Station to JR Nara",
    time: "Approx. 41 minutes",
    cost: "Ordinary JR fare, no surcharge; a JR pass covers it",
    source: "visitnara.jp",
    checked: OWN_CHECKED,
  },
  {
    leg: "Kyoto → Osaka (Day 8), JR",
    how: "JR Special Rapid, Kyoto Station to Osaka Station",
    time: "About 30 minutes",
    cost: "Ordinary JR fare, no surcharge; a JR pass covers it",
    source: "kyoto.travel",
    checked: "2026-10-25",
  },
  {
    leg: "Kyoto → Osaka (Day 8), Hankyu or Keihan",
    how: "Hankyu Kyoto Line from Kawaramachi, or the Keihan limited express from Sanjo",
    time: "About 45 minutes by Hankyu, about 48 by Keihan",
    cost: "Private railways, so not JR-pass valid",
    source: "kyoto.travel, keihan.co.jp",
    checked: "2026-10-25",
  },
  {
    leg: "Osaka → Kansai Airport (Day 10), Nankai",
    how: "Limited Express Rapi:t from Nankai Namba",
    time: "A minimum of 34 minutes",
    cost: "Limited express charge ¥700 adult / ¥350 child on top of the basic fare",
    source: "nankai.co.jp",
    checked: "2026-10-25",
  },
  {
    leg: "Osaka or Kyoto → Kansai Airport (Day 10), JR",
    how: "JR Haruka limited express from Tennoji, Shin-Osaka or Kyoto",
    time: "About 80 minutes to Kyoto, on the official Kyoto travel guide's figure",
    cost: "HARUKA one-way ticket from 1 Nov 2026: ¥1,600 Tennoji, ¥1,900 Osaka/Shin-Osaka, ¥2,700 Kyoto (adult)",
    source: "westjr.co.jp, kyoto.travel",
    checked: "2026-10-25",
  },
];

/**
 * Buying the legs singly versus buying a pass. Every row is an official figure or
 * an honest "we could not read one" — JR Central publishes Tokaido fares through
 * its own fare search rather than as a readable page, so no fare is invented here.
 */
const passRows = [
  {
    option: "JAPAN RAIL PASS, 7-day Ordinary (adult)",
    price: "¥50,000 bought online; ¥53,000 as an overseas Exchange Order",
    fit: "Covers one week of a ten-day trip, so it would have to be activated on Day 5 and would expire on Day 11 — after you have flown. It would cover the Odawara–Kyoto leg, the Nara JR Rapid, the Kyoto–Osaka Special Rapid and the Haruka. It would not cover the Romancecar, the Kintetsu, the Hankyu, the Keihan or the Rapi:t.",
    source: "japanrailpass.net",
    checked: PASS_CHECKED_ISO,
  },
  {
    option: "JAPAN RAIL PASS, 14-day Ordinary (adult)",
    price: "¥80,000 bought online; ¥84,000 as an overseas Exchange Order",
    fit: "Covers all ten days with four to spare, which is four days of pass you do not use. On a route with two long legs, that is the wrong shape of product.",
    source: "japanrailpass.net",
    checked: PASS_CHECKED_ISO,
  },
  {
    option: "JAPAN RAIL PASS, 7-day Green car (adult)",
    price: "¥70,000 bought online; ¥74,000 as an overseas Exchange Order",
    fit: "Same coverage, a reserved Green seat. Child prices are half the adult ones at every length and in both cars.",
    source: "japanrailpass.net",
    checked: PASS_CHECKED_ISO,
  },
  {
    option: "One-way Tokaido Shinkansen seat, Tokyo → Kyoto, reserved Nozomi (regular season)",
    price: "¥13,970",
    fit: "The one long leg before Kansai. Buy it as a single reserved seat, and reserve the oversized-baggage row separately if you are carrying a large case. From Odawara, after the Hakone day, the fare is lower.",
    source: "smart-ex.jp",
    checked: "2026-11-05",
  },
  {
    option: "JR Kansai-Hiroshima Area Pass, 5 days (adult)",
    price: "¥17,000 (child ¥8,500)",
    fit: "Days 6–10 on Route A: the JR Nara Line, Kyoto → Osaka, the Shin-Osaka ⇄ Hiroshima return with reserved seats, the Miyajima ferry and the HARUKA. Sold to foreign passport holders on a Temporary Visitor entry.",
    source: "westjr.co.jp",
    checked: "2026-11-21",
  },
  {
    option: "Hakone Freepass, 2-day from Shinjuku (adult)",
    price: `${PRICES.hakoneFreepass.adult} (3-day ¥7,500); child ${PRICES.hakoneFreepass.child}`,
    fit: "Day 5. Odakyu's own pass, covering eight modes of transport round the Hakone loop — and nothing a JR pass covers, which is why the two do not compete.",
    source: PRICES.hakoneFreepass.source,
    checked: PRICES.hakoneFreepass.checked,
  },
  {
    option: "Romancecar limited express surcharge, Shinjuku → Hakone-Yumoto",
    price: "¥1,200 adult / ¥600 child aged 6–11, on top of the fare or the Freepass",
    fit: "Day 5. The Freepass covers the fare, not the seat, and the Romancecar is a reserved-seat train.",
    source: "odakyu-global.com",
    checked: OWN_CHECKED,
  },
  {
    option: "HARUKA one-way to Kansai Airport (from 1 Nov 2026, adult)",
    price: "¥1,600 Tennoji, ¥1,900 Osaka / Shin-Osaka, ¥2,700 Kyoto",
    fit: "Day 10. Sold only to foreign passport holders on a Temporary Visitor entry, and not on sale once you are inside Japan.",
    source: "westjr.co.jp",
    checked: "2026-10-25",
  },
  {
    option: "Nankai Rapi:t limited express charge, Namba → Kansai Airport",
    price: "¥700 adult / ¥350 child regular seat, on top of the basic fare",
    fit: "Day 10. A private railway, so no JR pass of any kind touches it.",
    source: "nankai.co.jp",
    checked: "2026-10-25",
  },
];

/** Official transport and admission prices only. No hotel or food figures anywhere. */
const budgetRows = [
  {
    item: "Tokyo Subway Ticket (24 / 48 / 72 hour)",
    price: `${PRICES.tokyoSubwayTicket.adult} / ¥1,500 / ¥2,000 adult`,
    used: "Days 1–4. The 72-hour version is the one that fits. Covers Tokyo Metro and Toei but not JR, including the Yamanote Line.",
    source: PRICES.tokyoSubwayTicket.source,
    checked: PRICES.tokyoSubwayTicket.checked,
  },
  {
    item: "SHIBUYA SKY",
    price: `${PRICES.shibuyaSky.adult} online, ${PRICES.shibuyaSky.atDoor} at the door`,
    used: "Day 2, the sunset slot — the one booking here that goes by time of day rather than by date.",
    source: PRICES.shibuyaSky.source,
    checked: PRICES.shibuyaSky.checked,
  },
  {
    item: "Tokyo Metropolitan Government Building decks",
    price: PRICES.tochoDeck.adult,
    used: "Day 2. No ticket of any kind, and the fallback if the Shibuya Sky slot has gone.",
    source: PRICES.tochoDeck.source,
    checked: PRICES.tochoDeck.checked,
  },
  {
    item: "TOKYO SKYTREE, Floor 350",
    price: `${PRICES.tokyoSkytree.adult} adult, ${PRICES.tokyoSkytree.child} child`,
    used: "Day 3. The same-day counter adds a ¥500 service fee per ticket.",
    source: PRICES.tokyoSkytree.source,
    checked: PRICES.tokyoSkytree.checked,
  },
  {
    item: "teamLab Planets TOKYO",
    price: `${PRICES.teamlabPlanets.adult} adult, ${PRICES.teamlabPlanets.child} child`,
    used: "Day 3. The one compulsory booking of the ten days — a 30-minute slot, nothing sold on site.",
    source: PRICES.teamlabPlanets.source,
    checked: PRICES.teamlabPlanets.checked,
  },
  {
    item: "Kotoku-in (the Kamakura Great Buddha)",
    price: `${PRICES.kotokuin.adult} adult, ${PRICES.kotokuin.child} child`,
    used: "Day 4, if the fourth Tokyo day is Kamakura. Hase-dera next to it is ¥400 / ¥200.",
    source: PRICES.kotokuin.source,
    checked: PRICES.kotokuin.checked,
  },
  {
    item: "Hakone Freepass, 2-day from Shinjuku",
    price: `${PRICES.hakoneFreepass.adult} adult (3-day ¥7,500), ${PRICES.hakoneFreepass.child} child`,
    used: "Day 5. Eight modes of transport round the loop. There is no one-day version.",
    source: PRICES.hakoneFreepass.source,
    checked: PRICES.hakoneFreepass.checked,
  },
  {
    item: "Mt. Fuji Pass (1 / 2 / 3 day)",
    price: `${PRICES.mtFujiPass.adult} / ¥10,200 / ¥12,400 adult, child half`,
    used: "Day 5, if you swap Hakone for the Fuji Five Lakes. It covers getting around once you are there, not getting out of Tokyo.",
    source: PRICES.mtFujiPass.source,
    checked: PRICES.mtFujiPass.checked,
  },
  {
    item: "Kinkaku-ji, Kyoto",
    price: "¥500 adult (high school and above), ¥300 elementary and junior high",
    used: "Day 8. Open 9:00–17:00, pay at the gate.",
    source: "shokoku-ji.jp",
    checked: "2026-10-22",
  },
  {
    item: "Todai-ji Great Buddha Hall, Nara",
    price: `${PRICES.todaiji.adult} adult, ${PRICES.todaiji.child} child`,
    used: "Day 7. The only admission a standard Nara day pays — the park and the deer are free.",
    source: PRICES.todaiji.source,
    checked: PRICES.todaiji.checked,
  },
  {
    item: "Osaka Amazing Pass",
    price: `${PRICES.osakaAmazingPass.adult} for 1 day (2-day ¥5,000)`,
    used: "Day 9. Unlimited Osaka Metro and city buses plus 40-plus admissions; not USJ and not the Kaiyukan.",
    source: PRICES.osakaAmazingPass.source,
    checked: PRICES.osakaAmazingPass.checked,
  },
  {
    item: "Osaka Castle, main tower",
    price: "¥1,200 adult, ¥600 student, free below high school",
    used: "Day 9. 9:00–18:00 with last admission 17:30 — and it is on the Amazing Pass.",
    source: "osakacastle.net",
    checked: "2026-10-23",
  },
  {
    item: "JAPAN RAIL PASS, 7-day Ordinary (adult)",
    price: "¥50,000 online, ¥53,000 as an overseas Exchange Order",
    used: "Optional, and on this route almost certainly not worth it — see the section above.",
    source: "japanrailpass.net",
    checked: PASS_CHECKED_ISO,
  },
  {
    item: "HARUKA one-way to Kansai Airport (from 1 Nov 2026)",
    price: "¥1,600 Tennoji, ¥1,900 Osaka / Shin-Osaka, ¥2,700 Kyoto — adult; child half",
    used: "Day 10. Foreign passport holders on a Temporary Visitor entry only, and not sold inside Japan.",
    source: "westjr.co.jp",
    checked: "2026-10-25",
  },
];

const bookingWindow = [
  {
    title: "Book before you fly (weeks out)",
    desc: "All three hotels, because nine nights across three cities gives you nowhere to put a mistake. teamLab Planets, because entry is a 30-minute slot and the official store states nothing is sold on site. The SHIBUYA SKY sunset window. Tokyo Disney, if that is the Day 4 answer — it is date-specified with no gate sales, which makes it the earliest decision on the plan. Universal Studios Japan with Super Nintendo World timed entry, if that is the Day 9 answer. And the arrival airport transfer, which is the one queue you cannot plan around after a long flight.",
  },
  {
    title: "Book a few days out",
    desc: "The Day 5 Romancecar seat and the westbound shinkansen seat, and the oversized-baggage row separately if you have a large case. The Sagano Romantic Train, which in autumn colour goes about a month ahead and in deep winter does not run. Tokyo Skytree, where booking ahead is simply cheaper than the counter. The Kaiyukan if Day 9 includes it, because the entry slot is in 15-minute units and the price moves by date. A Dotonbori river cruise, which runs to fixed departures. Any kimono appointment in Asakusa or Kyoto.",
  },
  {
    title: "Do not bother booking",
    desc: "Senso-ji, Meiji Jingu, the Scramble Crossing, the free Metropolitan Government Building decks, the whole Hakone loop once you hold the Freepass, Kiyomizu-dera, Gion, Fushimi Inari, the Arashiyama bamboo grove, Kinkaku-ji, Nara Park and the deer, Todai-ji, Kasuga Taisha, Osaka Castle Park and the Dotonbori streets. None of them sells a timed ticket — and the Kyoto–Osaka leg belongs in this column too, because nothing on the JR, Hankyu or Keihan route is reserved.",
  },
];

/**
 * The ten days on one screen: one row per day, before the per-day tables. Each row
 * carries the move, what has to be booked, and one Klook product for that day — a
 * hotel (6.5%), a day tour (6.5%) or a train/pass (5%). Added 19 Nov 2026 (R06).
 */
const overviewRows = [
  { day: "Day 1", where: "Tokyo", stops: "Land at Narita or Haneda, transfer in, one neighbourhood on foot", move: "Airport → Tokyo, 40 min–1.5 h", book: "Tokyo hotel (4 nights), airport transfer", sleep: "Tokyo", pick: { label: "Shinjuku hotels", url: japanTenDayStayAreas[0].url } },
  { day: "Day 2", where: "Tokyo (west)", stops: "Meiji Jingu, Harajuku, Shinjuku, Shibuya and SHIBUYA SKY at sunset", move: "JR Yamanote Line", book: "SHIBUYA SKY sunset slot", sleep: "Tokyo", pick: { label: "SHIBUYA SKY ticket", url: shibuyaSkyTicketUrl } },
  { day: "Day 3", where: "Tokyo (east)", stops: "Senso-ji early, Tokyo Skytree, teamLab Planets", move: "Metro / Toei, Yurikamome", book: "teamLab Planets (required), Skytree", sleep: "Tokyo", pick: { label: "teamLab Planets ticket", url: teamlabPlanetsTicketUrl } },
  { day: "Day 4", where: "Tokyo or a day out", stops: "Tokyo Disney, Kamakura and Enoshima, or Nikko", move: "JR Yokosuka Line to Kamakura, about 1 h", book: "Disney ticket only if you pick Disney", sleep: "Tokyo", pick: { label: "Kamakura & Enoshima day tour", url: kamakuraEnoshimaDayTourUrl } },
  { day: "Day 5", where: "Hakone → Kyoto", stops: "Romancecar to Hakone, the loop and Lake Ashi, then the shinkansen west from Odawara", move: "Romancecar approx. 80 min; Tokaido Shinkansen west", book: "Hakone Freepass, Romancecar + shinkansen seats, Kyoto hotel (3 nights)", sleep: "Kyoto", pick: { label: "Tokyo → Kyoto shinkansen", url: shinkansenTokyoKyoto.url } },
  { day: "Day 6", where: "Kyoto (east)", stops: "Fushimi Inari at dawn, Kiyomizu-dera, Gion and Pontocho", move: "JR Nara Line, city bus 100 / 206", book: "Nothing — kimono slot optional", sleep: "Kyoto", pick: { label: "Kyoto Station hotels", url: japanTenDayStayAreas[3].url } },
  { day: "Day 7", where: "Nara (day trip)", stops: "Nara Park and the deer, Todai-ji, Kasuga Taisha", move: "Kintetsu approx. 34 min / JR approx. 41 min", book: "Nothing — Todai-ji is paid at the gate", sleep: "Kyoto", pick: { label: "Kyoto & Nara day tour", url: kyotoNaraArashiyamaTour.url } },
  { day: "Day 8", where: "Kyoto → Osaka", stops: "Arashiyama and Kinkaku-ji in the morning, Dotonbori in the evening", move: "JR Special Rapid about 30 min", book: "Osaka hotel (2 nights); Sagano train in autumn", sleep: "Osaka", pick: { label: "Namba hotels", url: japanTenDayStayAreas[6].url } },
  { day: "Day 9", where: "Hiroshima & Miyajima (day trip)", stops: "Peace Memorial Park and Museum, then Itsukushima Shrine on Miyajima — or an Osaka city day / USJ", move: "Sanyo Shinkansen about 1 h 20 min each way; JR + JR ferry about 45 min", book: "Shinkansen seats or the Kansai-Hiroshima Area Pass", sleep: "Osaka", pick: { label: "Kansai-Hiroshima Area Pass", url: jrKansaiHiroshimaAreaPass.url } },
  { day: "Day 10", where: "Osaka → home", stops: "Kuromon Market, then the train to Kansai Airport", move: "Rapi:t min. 34 min / HARUKA", book: "Airport train seat", sleep: "—", pick: { label: "JR Haruka ticket", url: jrHarukaUrl } },
];

/** smart-ex.jp Tokyo–Kyoto reserved Nozomi fare, carried from kyoto-day-trip-from-tokyo. */
const SHINKANSEN_FARE_CHECKED_ISO = "2026-11-05";

/**
 * The one-line cost: every official price on the base route that is a fixed amount,
 * adult, summed. "From" prices are the lowest tier, so the total is a floor.
 */
const costRows = [
  { item: "Tokyo Subway Ticket, 72 hours (Days 1–4)", price: 2000, label: "¥2,000", source: PRICES.tokyoSubwayTicket.source, checked: PRICES.tokyoSubwayTicket.checked },
  { item: "SHIBUYA SKY, online, entry from 15:00 (Day 2)", price: 3400, label: "¥3,400", source: "Shibuya Scramble Square", checked: PRICES.shibuyaSky.checked },
  { item: "TOKYO SKYTREE, Floor 350 (Day 3)", price: 1800, label: "from ¥1,800", source: PRICES.tokyoSkytree.source, checked: PRICES.tokyoSkytree.checked },
  { item: "teamLab Planets TOKYO (Day 3)", price: 3800, label: "from ¥3,800", source: "teamlabplanets.dmm.com", checked: PRICES.teamlabPlanets.checked },
  { item: "Hakone Freepass, 2-day from Shinjuku (Day 5)", price: 7100, label: PRICES.hakoneFreepass.adult, source: PRICES.hakoneFreepass.source, checked: PRICES.hakoneFreepass.checked },
  { item: "Romancecar surcharge, Shinjuku → Hakone-Yumoto (Day 5)", price: 1200, label: "¥1,200", source: "odakyu-global.com", checked: OWN_CHECKED },
  { item: "Tokaido Shinkansen, Tokyo → Kyoto, reserved Nozomi, regular season (Day 5)", price: 13970, label: "¥13,970", source: "smart-ex.jp", checked: SHINKANSEN_FARE_CHECKED_ISO },
  { item: "Todai-ji Great Buddha Hall (Day 7)", price: 800, label: PRICES.todaiji.adult, source: PRICES.todaiji.source, checked: PRICES.todaiji.checked },
  { item: "Kinkaku-ji (Day 8)", price: 500, label: "¥500", source: "shokoku-ji.jp", checked: "2026-10-22" },
  { item: "Kansai-Hiroshima Area Pass, 5 days (Days 6–10): Hiroshima return, Miyajima ferry, JR Nara Line, Kyoto → Osaka, HARUKA", price: 17000, label: "¥17,000", source: "westjr.co.jp", checked: "2026-11-21" },
  { item: "Hiroshima Peace Memorial Museum (Day 9)", price: 200, label: "¥200", source: "hpmmuseum.jp", checked: "2026-11-08" },
  { item: "Itsukushima Shrine, Miyajima (Day 9)", price: 300, label: "¥300", source: "itsukushimajinja.jp", checked: "2026-11-08" },
  { item: "Miyajima visitor tax, paid with the ferry (Day 9)", price: 100, label: "¥100", source: "city.hatsukaichi.hiroshima.jp", checked: "2026-11-08" },
];
const COST_TOTAL = costRows.reduce((sum, row) => sum + row.price, 0);
const COST_TOTAL_LABEL = `¥${COST_TOTAL.toLocaleString("en-US")}`;

/**
 * Three routes for the same ten days, rebuilt 29 Nov 2026 (task-jtk-20261129-R02)
 * around the shape the top results share: the golden route plus Hiroshima, plus
 * Kanazawa, or plus Takayama and Shirakawa-go. Was "first trip / nature and onsen /
 * winter and ski, then two swaps" (R06, 19 Nov).
 *
 * Fares, all adult, one way, regular season, with the date each was read:
 *   Tokyo → Kyoto, reserved Nozomi          ¥13,970  smart-ex.jp            2026-11-05
 *   Kyoto ⇄ Nara, JR                        ¥720     westjr.co.jp (PDF)     2026-11-23
 *   Kyoto → Osaka, JR                       ¥580     westjr.co.jp (PDF)     2026-11-23
 *   Shin-Osaka ⇄ Hiroshima, reserved        ¥10,750  westjr.co.jp           2026-11-21
 *   Hiroshima → Miyajima, JR + JR ferry     ¥620     dive-hiroshima.com     2026-11-08
 *   HARUKA, Kansai Airport ⇄ Osaka          ¥1,900   westjr.co.jp           2026-11-21
 *   Kansai-Hiroshima Area Pass, 5 days      ¥17,000  westjr.co.jp           2026-11-21
 *   Tokyo → Kanazawa, reserved (e5489)      ¥14,400  tickets.jr-odekake.net 2026-11-11
 *   Kanazawa → Kyoto, HOKURIKU One-way      ¥6,500   westjr.co.jp           2026-10-27
 *   Hokuriku Arch Pass, 7 days              ¥35,000  westjr.co.jp           2026-11-11
 *   Tokyo → Nagoya, reserved (smartEX)      ¥11,100  smart-ex.jp            2026-10-28
 *   Nagoya → Takayama, Hida reserved charge ¥2,730   railway.jr-central.co.jp 2026-11-29
 *     (ticketless price; the basic fare on top is not published as a readable page,
 *     so it is left out of the sum and the verdict is worked without it)
 *   Takayama ⇄ Shirakawa-go, Shirakawa-go ⇄ Kanazawa bus  ¥2,900 each  from 1 Dec 2026
 *   Takayama-Hokuriku Area Tourist Pass, 5 days  ¥19,800  touristpass.jp     2026-11-29
 *   JAPAN RAIL PASS 7-day Ordinary ¥53,000 Exchange Order / ¥50,000 online,
 *     japanrailpass.net/en/purchase/price/, re-read 2026-11-29.
 * Journey times: Tokyo–Kyoto about 130 min (JR Central, 25 Oct); Shin-Osaka–Hiroshima
 * fastest about 1 h 20 min (JR West, 28 Oct); Tokyo–Kanazawa fastest 2 h 28 min (JR West,
 * 27 Oct); Tokyo–Nagoya fastest 1 h 33 min (JR Central, 18 Nov); Nagoya–Takayama approx.
 * 2 h 20 min (global.jr-central.co.jp, 29 Nov); Takayama–Shirakawa-go about 50 min and
 * Shirakawa-go–Kanazawa 1 h 15 min (Nohi Bus / Hokutetsu, 6 Nov).
 */
const fmtYen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const JR_PASS_7_EO = 53000;
const F = {
  tokyoKyoto: 13970,
  kyotoNara: 720,
  kyotoOsaka: 580,
  osakaHiroshima: 10750,
  miyajimaJrFerry: 620,
  haruka: 1900,
  tokyoKanazawa: 14400,
  kanazawaKyoto: 6500,
  tokyoNagoya: 11100,
  hidaCharge: 2730,
  shirakawaBus: 2900,
};
const KANSAI_HIROSHIMA_PASS = 17000;
const TAKAYAMA_HOKURIKU_PASS = 19800;
const HOKURIKU_ARCH_PASS = 35000;

type PassLeg = { leg: string; fare: number; jr: boolean };
const passMath: { route: string; legs: PassLeg[]; note: string }[] = [
  {
    route: "A — Golden route + Hiroshima & Miyajima",
    legs: [
      { leg: "Tokyo → Kyoto, reserved Nozomi", fare: F.tokyoKyoto, jr: true },
      { leg: "Kyoto ⇄ Nara, JR Nara Line (return)", fare: F.kyotoNara * 2, jr: true },
      { leg: "Kyoto → Osaka, JR Special Rapid", fare: F.kyotoOsaka, jr: true },
      { leg: "Shin-Osaka ⇄ Hiroshima, reserved (return)", fare: F.osakaHiroshima * 2, jr: true },
      { leg: "Hiroshima ⇄ Miyajima, JR + JR ferry (return)", fare: F.miyajimaJrFerry * 2, jr: true },
      { leg: "Osaka → Kansai Airport, HARUKA", fare: F.haruka, jr: true },
    ],
    note: `Buy the Kansai-Hiroshima Area Pass (${fmtYen(KANSAI_HIROSHIMA_PASS)}, 5 days) for Days 6–10 and single tickets for Tokyo → Kyoto. The legs it covers cost ${fmtYen(F.kyotoNara * 2 + F.kyotoOsaka + F.osakaHiroshima * 2 + F.miyajimaJrFerry * 2 + F.haruka)} singly.`,
  },
  {
    route: "B — Golden route + Kanazawa",
    legs: [
      { leg: "Tokyo → Kanazawa, Hokuriku Shinkansen, reserved", fare: F.tokyoKanazawa, jr: true },
      { leg: "Kanazawa → Kyoto via Tsuruga, HOKURIKU One-way Ticket", fare: F.kanazawaKyoto, jr: true },
      { leg: "Kyoto → Osaka, JR Special Rapid", fare: F.kyotoOsaka, jr: true },
      { leg: "Osaka → Kansai Airport, HARUKA", fare: F.haruka, jr: true },
    ],
    note: `Single tickets. The ${fmtYen(HOKURIKU_ARCH_PASS)} Hokuriku Arch Pass does not pay on a one-way Tokyo → Kanazawa → Kansai run either.`,
  },
  {
    route: "C — Golden route + Takayama & Shirakawa-go",
    legs: [
      { leg: "Tokyo → Nagoya, reserved Nozomi", fare: F.tokyoNagoya, jr: true },
      { leg: "Nagoya → Takayama, Limited Express Hida reserved charge (basic fare extra, not printed)", fare: F.hidaCharge, jr: true },
      { leg: "Takayama → Shirakawa-go → Kanazawa, Nohi / Hokutetsu buses", fare: F.shirakawaBus * 2, jr: false },
      { leg: "Kanazawa → Kyoto via Tsuruga, HOKURIKU One-way Ticket", fare: F.kanazawaKyoto, jr: true },
      { leg: "Kyoto → Osaka, JR Special Rapid", fare: F.kyotoOsaka, jr: true },
      { leg: "Osaka → Kansai Airport, HARUKA", fare: F.haruka, jr: true },
    ],
    note: `Single tickets for Tokyo → Nagoya, then compare the Takayama-Hokuriku Area Tourist Pass (${fmtYen(TAKAYAMA_HOKURIKU_PASS)}, 5 days), which covers the Hida, both Shirakawa-go buses and Kanazawa → Kyoto → Osaka.`,
  },
];
const jrSum = (legs: PassLeg[]) => legs.filter((l) => l.jr).reduce((s, l) => s + l.fare, 0);
const PASS_A = jrSum(passMath[0].legs);
const PASS_B = jrSum(passMath[1].legs);
const PASS_C = jrSum(passMath[2].legs);

/** "Which 10-day route should you pick?" — one row per route, the answer first. */
const routeChoice = [
  {
    route: "A — Golden route + Hiroshima & Miyajima (first trip: pick this)",
    nights: "Tokyo 4 · Kyoto 3 · Osaka 2 (Hiroshima as a day trip from Osaka)",
    travel: "Tokyo → Kyoto about 130 min; Shin-Osaka → Hiroshima about 1 h 20 min each way",
    pass: `No — JR legs ${fmtYen(PASS_A)} vs ${fmtYen(JR_PASS_7_EO)}; the 5-day Kansai-Hiroshima Area Pass (${fmtYen(KANSAI_HIROSHIMA_PASS)}) does pay`,
    winter: "Nozomi all-reserved 25 Dec – 5 Jan; Osaka Castle keep shut 28 Dec – 1 Jan; Peace Memorial Museum closes 18:00 Dec–Feb and is shut 30–31 Dec",
  },
  {
    route: "B — Golden route + Kanazawa",
    nights: "Tokyo 3 · Kanazawa 2 · Kyoto 2 · Osaka 2",
    travel: "Tokyo → Kanazawa 2 h 28 min fastest; Kanazawa → Kyoto changes at Tsuruga",
    pass: `No — JR legs ${fmtYen(PASS_B)} vs ${fmtYen(JR_PASS_7_EO)}`,
    winter: "Shirakawa-go light-up 11, 17, 24 and 31 Jan 2027, advance reservation only; the Kanazawa bus is reserved-seat only",
  },
  {
    route: "C — Golden route + Takayama & Shirakawa-go",
    nights: "Tokyo 3 · Takayama 2 · Kyoto 2 · Osaka 2",
    travel: "Tokyo → Nagoya 1 h 33 min fastest + Hida approx. 2 h 20 min; buses about 50 min + 1 h 15 min",
    pass: `No — JR legs from ${fmtYen(PASS_C)} plus the Hida basic fare, vs ${fmtYen(JR_PASS_7_EO)}`,
    winter: "Every Hida seat reserved-only 25 Dec 2026 – 5 Jan 2027 (free seat ticket needed with the pass); the same January light-up dates",
  },
];

/** Routes B and C: only the days that differ from Route A. Days 1–3 and 8–10 are Route A's. */
type DiffDay = { day: string; plan: string; move: string; book: string; pick: Pick };
const routeBDays: DiffDay[] = [
  { day: "Day 4", plan: "Tokyo → Kanazawa; Higashi Chaya district and Kenroku-en in the afternoon", move: "Hokuriku Shinkansen (Kagayaki), 2 h 28 min fastest", book: "Shinkansen seat; Kanazawa hotel (2 nights)", pick: { label: "Tokyo → Kanazawa shinkansen", url: shinkansenTokyoKanazawa.url } },
  { day: "Day 5", plan: "Shirakawa-go day trip, back for Omicho Market or the castle park", move: "Bus from Kanazawa Station West Exit, 1 h 15 min, ¥2,900 each way from 1 Dec 2026", book: "Bus seat (reserved-seat only), or a guided day", pick: { label: "Shirakawa-go & Takayama tour from Kanazawa", url: shirakawagoTakayamaKanazawaDayTour.url } },
  { day: "Day 6", plan: "Kanazawa → Kyoto; Fushimi Inari or Gion in the afternoon", move: "Hokuriku Shinkansen to Tsuruga, then the Thunderbird", book: "HOKURIKU One-way Ticket (¥6,500); Kyoto hotel (2 nights)", pick: { label: "Kyoto Station hotels", url: japanTenDayStayAreas[3].url } },
  { day: "Day 7", plan: "Kyoto east: Fushimi Inari at dawn, Kiyomizu-dera, Gion (Route A's Day 6)", move: "JR Nara Line, city bus", book: "Nothing", pick: { label: "Kiyomizu-dera, Inari & Nara day tour", url: kyotoNaraKiyomizuTour.url } },
];
const routeCDays: DiffDay[] = [
  { day: "Day 4", plan: "Tokyo → Nagoya → Takayama; the Sanmachi old town in the evening", move: "Tokaido Shinkansen 1 h 33 min fastest, then the Limited Express Hida, approx. 2 h 20 min", book: "Shinkansen + Hida seats; Takayama hotel (2 nights)", pick: { label: "Tokyo → Nagoya shinkansen", url: shinkansenTokyoNagoya.url } },
  { day: "Day 5", plan: "Takayama: the morning markets, Sanmachi, Hida Folk Village", move: "On foot and local bus", book: "Nothing — or a Shirakawa-go round trip from Takayama", pick: { label: "Takayama & Shirakawa-go bus tour", url: takayamaShirakawagoOneDayBusTour.url } },
  { day: "Day 6", plan: "Takayama → Shirakawa-go → Kanazawa → Kyoto, with the village in the middle", move: "Bus about 50 min, bus 1 h 15 min, then the Hokuriku Shinkansen to Tsuruga and the Thunderbird", book: "Both bus seats; HOKURIKU One-way Ticket; Kyoto hotel (2 nights)", pick: { label: "Shirakawa-go Line bus ticket", url: shirakawagoLineBusTicket.url } },
  { day: "Day 7", plan: "Kyoto east: Fushimi Inari at dawn, Kiyomizu-dera, Gion (Route A's Day 6)", move: "JR Nara Line, city bus", book: "Nothing", pick: { label: "Kiyomizu-dera, Inari & Nara day tour", url: kyotoNaraKiyomizuTour.url } },
];

/**
 * 10-day cost by travel style (R06, 19 Nov 2026). The per-day inputs are the ones
 * our Japan travel budget guide uses (tax.metro.tokyo.lg.jp room bands and the
 * operator food/transport/sight prices, read 27 Oct and 16 Nov 2026), so the two
 * pages agree: food + city transport + one sight per day, times ten, round ¥100.
 * Rooms are nine nights at the bottom of each Tokyo lodging-tax band (tax included).
 * The long trains are this route's own official figures.
 */
const STYLE_FOOD_TRANSPORT_SIGHT = {
  save: [15700, 18500],
  standard: [39300, 54400],
  comfort: [149100, 344000],
};
const STYLE_ROOM_9_NIGHTS = { save: 90000, standardLow: 90900, standardHigh: 135900, comfort: 136800 };
/**
 * Shinkansen ¥13,970 + Hakone Freepass ¥7,100 + Romancecar ¥1,200 + the ¥17,000
 * Kansai-Hiroshima Area Pass (Days 6–10, Hiroshima return and HARUKA included).
 * Was + HARUKA ¥1,900 before Route A took the Hiroshima day (29 Nov 2026, R02).
 */
const LONG_TRAINS = 13970 + 7100 + 1200 + 17000;
const FX_YEN_PER_USD = 158.23; // Federal Reserve H.10, 6 Nov 2026 — the budget guide's rate
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const usd = (n: number) => `US$${Math.round(n / FX_YEN_PER_USD).toLocaleString("en-US")}`;
const STYLE_TOTAL = {
  save: STYLE_ROOM_9_NIGHTS.save + STYLE_FOOD_TRANSPORT_SIGHT.save[1] + LONG_TRAINS,
  standardLow: STYLE_ROOM_9_NIGHTS.standardLow + STYLE_FOOD_TRANSPORT_SIGHT.standard[0] + LONG_TRAINS,
  standardHigh: STYLE_ROOM_9_NIGHTS.standardHigh + STYLE_FOOD_TRANSPORT_SIGHT.standard[1] + LONG_TRAINS,
  comfort: STYLE_ROOM_9_NIGHTS.comfort + STYLE_FOOD_TRANSPORT_SIGHT.comfort[0] + LONG_TRAINS,
};
const styleCostRows = [
  {
    line: "Total for 10 days, per person",
    save: `Under about ${yen(STYLE_TOTAL.save)} (${usd(STYLE_TOTAL.save)})`,
    standard: `About ${yen(STYLE_TOTAL.standardLow)}–${yen(STYLE_TOTAL.standardHigh)} (${usd(STYLE_TOTAL.standardLow)}–${usd(STYLE_TOTAL.standardHigh)})`,
    comfort: `From about ${yen(STYLE_TOTAL.comfort)} (${usd(STYLE_TOTAL.comfort)})`,
  },
  {
    line: "Rooms, 9 nights (one person's share)",
    save: `Under ${yen(STYLE_ROOM_9_NIGHTS.save)} — rooms under ¥10,000 a night`,
    standard: `${yen(STYLE_ROOM_9_NIGHTS.standardLow)}–${yen(STYLE_ROOM_9_NIGHTS.standardHigh)} — ¥10,000–¥15,000 a night + ¥100 Tokyo tax`,
    comfort: `From ${yen(STYLE_ROOM_9_NIGHTS.comfort)} — ¥15,000+ a night + ¥200 Tokyo tax`,
  },
  {
    line: "Food, city transport and one paid sight a day, × 10",
    save: `${yen(STYLE_FOOD_TRANSPORT_SIGHT.save[0])}–${yen(STYLE_FOOD_TRANSPORT_SIGHT.save[1])}`,
    standard: `${yen(STYLE_FOOD_TRANSPORT_SIGHT.standard[0])}–${yen(STYLE_FOOD_TRANSPORT_SIGHT.standard[1])}`,
    comfort: `${yen(STYLE_FOOD_TRANSPORT_SIGHT.comfort[0])}–${yen(STYLE_FOOD_TRANSPORT_SIGHT.comfort[1])}`,
  },
  {
    line: "Long trains on Route A (shinkansen, Hakone Freepass + Romancecar, Kansai-Hiroshima Area Pass)",
    save: yen(LONG_TRAINS),
    standard: yen(LONG_TRAINS),
    comfort: `${yen(LONG_TRAINS)} (Green car extra)`,
  },
];

/** Season notes, official sources only. */
const seasonRows = [
  {
    when: "Late October to mid-December",
    what: "Kyoto's autumn leaves. The official Kyoto City guide's table of peak viewing in previous years runs from 30 October to 11 December, its 2026 colour calendar has been updating since 30 October, and some temples and shrines hold special admissions and evening light-ups in the season.",
    source: "kyoto.travel",
    checked: "2026-11-09",
  },
  {
    when: "21–23 November 2026",
    what: "Every Nozomi car is reserved-seat only (no non-reserved cars) over the Labor Thanksgiving Day weekend — book the Day 5 seat rather than planning to walk on.",
    source: "railway.jr-central.co.jp",
    checked: "2026-11-09",
  },
  {
    when: "25 December 2026 – 5 January 2027",
    what: "The same all-reserved Nozomi rule over the year-end and New Year period.",
    source: "railway.jr-central.co.jp",
    checked: "2026-11-09",
  },
  {
    when: "28 December – 1 January",
    what: "Osaka Castle's main tower is closed. Day 9 still works as the bay and the arcades, or as Universal Studios Japan.",
    source: "osakacastle.net",
    checked: "2026-10-23",
  },
  {
    when: "30 December 2026 – 28 February 2027",
    what: "The Sagano Romantic Train does not run, so the Day 8 Arashiyama morning is the bamboo grove, Tenryu-ji and the bridge without it.",
    source: "sagano-kanko.co.jp",
    checked: "2026-10-29",
  },
];

/**
 * Winter (December–February) swap rows for the day-by-day table, added 7 Dec 2026
 * (task-jtk-20261207-R07). Read that day: Hakone Ropeway hours and the Sounzan–Owakudani
 * inspection closure (hakonenavi.jp ropeway page and status_information), Todai-ji's
 * Daibutsu-den hours (todaiji.or.jp/en/information/), Tokyo sunset (NAOJ koyomi s1312).
 * The other rows reuse this page's dated season reads.
 */
const winterRows = [
  {
    day: "Days 1–10 (the route)",
    base: "Same three bases",
    swap: "Keep Route A, or take Route C for snow: Takayama and Shirakawa-go, with the Shirakawa-go light-up on 11, 17, 24 and 31 January 2027 (advance reservation only; the village's extra light-up lodging sold out on 26 November 2026)",
    move: "Nozomi and every Hida seat are reserved-only 25 Dec 2026 – 5 Jan 2027",
    book: "Shinkansen seats; on Route C the Hida and the Shirakawa-go bus seats, or a light-up tour",
    source: "railway.jr-central.co.jp / shirakawa-go.gr.jp",
    checked: "2026-12-07",
  },
  {
    day: "Day 2",
    base: "Tokyo (west)",
    swap: "Tokyo sunset is 16:28 in early December (16:32 on 22 December), so the SHIBUYA SKY sunset slot is mid-afternoon; Meiji Jingu first, the rest after dark",
    move: "Unchanged",
    book: "A SHIBUYA SKY slot ending before about 16:30",
    source: "eco.mtk.nao.ac.jp (NAOJ)",
    checked: "2026-12-07",
  },
  {
    day: "Day 3",
    base: "Tokyo (east)",
    swap: "Senso-ji's main hall opens at 06:30 from October to March, not 06:00",
    move: "Unchanged",
    book: "Unchanged — teamLab Planets slot",
    source: "senso-ji.jp",
    checked: "2026-10-21",
  },
  {
    day: "Day 5",
    base: "Hakone → Kyoto",
    swap: "Hakone Ropeway runs 9:00–16:15 in December and January (17:00 the rest of the year); Sounzan–Owakudani is shut for inspection until 24 December 2026 with a substitute bus, so reach Owakudani from Togendai on Lake Ashi. Start Hakone by 10:00 and take the shinkansen west after dark",
    move: "Romancecar, then Odawara → Kyoto; the substitute bus may stop for wind or snow",
    book: "Hakone Freepass; Romancecar and shinkansen seats",
    source: "hakonenavi.jp",
    checked: "2026-12-07",
  },
  {
    day: "Day 7",
    base: "Nara (day trip)",
    swap: "Todai-ji's Daibutsu-den is open 8:00–17:00 in December, so Nara before Kasuga Taisha and back to Kyoto by dark",
    move: "Unchanged",
    book: "Nothing",
    source: "todaiji.or.jp",
    checked: "2026-12-07",
  },
  {
    day: "Day 8",
    base: "Kyoto → Osaka",
    swap: "No Sagano Romantic Train 30 December 2026 – 28 February 2027: Arashiyama is the bamboo grove, Tenryu-ji and the bridge",
    move: "Unchanged",
    book: "Nothing for Arashiyama in those weeks",
    source: "sagano-kanko.co.jp",
    checked: "2026-10-29",
  },
  {
    day: "Day 9",
    base: "Hiroshima or Osaka",
    swap: "The Peace Memorial Museum closes at 18:00 from December to February and is shut 30–31 December; Osaka Castle's keep is shut 28 December – 1 January, so on those dates Day 9 is Hiroshima or Universal Studios Japan",
    move: "Unchanged",
    book: "Shinkansen seats or the Kansai-Hiroshima Area Pass",
    source: "hpmmuseum.jp / osakacastle.net",
    checked: "2026-11-08",
  },
];

/** The five bookings to settle first, all existing Klook constants. */
const bookFirstItems: KlookTripPrepItem[] = [
  {
    label: "Hotels in Shinjuku, Tokyo (4 nights)",
    why: "The Odakyu Romancecar to Hakone leaves from under the station on Day 5, and the Yamanote loop is at the door for Days 2 to 4.",
    ctaLabel: "Check Shinjuku hotels →",
    url: japanTenDayStayAreas[0].url,
  },
  {
    label: "Hotels near Kyoto Station (3 nights)",
    why: "Where the Day 5 shinkansen arrives and where the Day 7 Nara trains leave from.",
    ctaLabel: "Check Kyoto Station hotels →",
    url: japanTenDayStayAreas[3].url,
  },
  {
    label: "Hotels in Namba, Osaka (2 nights)",
    why: "The Nankai terminus, so the Day 10 run to Kansai Airport starts under the hotel.",
    ctaLabel: "Check Namba hotels →",
    url: japanTenDayStayAreas[6].url,
  },
  {
    label: shinkansenTokyoKyoto.title,
    why: "The one long train of the ten days. Reserve the oversized-baggage row separately if you carry a large case.",
    ctaLabel: "Check Tokyo → Kyoto seats →",
    url: shinkansenTokyoKyoto.url,
  },
  {
    label: jrKansaiHiroshimaAreaPass.title,
    why: "Route A's Days 6–10 in one ticket: the Hiroshima return with reserved seats, the Miyajima ferry, the Nara and Osaka trains and the HARUKA — ¥17,000 against about ¥26,660 in single fares.",
    ctaLabel: "Check the Kansai-Hiroshima pass →",
    url: jrKansaiHiroshimaAreaPass.url,
  },
  {
    label: naritaLimousineBus.title,
    why: "The Day 1 arrival with cases, dropping at hotel and station stops rather than one terminus.",
    ctaLabel: "Check the Narita bus →",
    url: naritaLimousineBus.url,
  },
  {
    label: fujiHakoneDayTour.title,
    why: "If you would rather hand the mountain to a guide: take it on Day 4 from Tokyo, then ride the shinkansen straight to Kyoto on Day 5.",
    ctaLabel: "Check the Fuji & Hakone tour →",
    url: fujiHakoneDayTour.url,
  },
  {
    label: klookEsim.listingTitle,
    why: "Every timed ticket on this plan arrives as a QR code, and Day 5 and Day 10 are both timetables checked from a platform.",
    ctaLabel: "See Klook eSIM options →",
    url: klookEsim.url,
  },
];

/**
 * 7 Dec 2026 (task-jtk-20261207-R07): enough / JR Pass / winter route / cost / pre-book,
 * the task's four question H2s plus the booking list; "best month" moved into the winter
 * answer and "where to stay" left to the nights table.
 * Was: the five questions in task-jtk-20261129-R02 (29 Nov 2026): enough /
 * best month / budget per day / where to stay / pre-book list. The R06 questions on
 * the JR Pass and on Hiroshima or Hakone are now answered by the route and JR Pass
 * sections, which carry the same figures.
 */
const faqItems = [
  {
    q: "Is 10 days enough for Japan?",
    a: `Yes for Tokyo, Kyoto and Osaka plus one more region. The 10-day Japan itinerary on this page is nine nights split Tokyo 4, Kyoto 3 and Osaka 2, with Hakone on the way west, Nara as a day trip and Hiroshima and Miyajima as a shinkansen day trip from Osaka (Route A). Kanazawa (Route B) or Takayama and Shirakawa-go (Route C) fit instead of Hiroshima by taking one Tokyo night and one Kyoto night, not on top of it. The long trains are Tokyo to Kyoto, about 130 minutes, and Shin-Osaka to Hiroshima, about 1 hour 20 minutes each way. Fitting two of the three extra regions needs our 14-day plan.`,
  },
  {
    q: "Do you need a JR Pass for 10 days in Japan?",
    a: `No. On Route A the JR trains cost ${fmtYen(PASS_A)} per adult as single tickets, against ¥53,000 for the 7-day JAPAN RAIL PASS as an Exchange Order (¥50,000 online, japanrailpass.net, checked 7 December 2026). Cheaper still is the ¥13,970 Tokyo–Kyoto shinkansen plus the ¥17,000 5-day Kansai-Hiroshima Area Pass for Days 6 to 10, ${fmtYen(F.tokyoKyoto + KANSAI_HIROSHIMA_PASS)} in all. The Kanazawa route's JR legs come to ${fmtYen(PASS_B)}, so the pass does not pay there either.`,
  },
  {
    q: "What is the best 10-day Japan route in winter?",
    a: "Route A still works from December to February, with the days moved earlier: Tokyo's sunset is 16:28 in early December (NAOJ) and the Hakone Ropeway runs 9:00–16:15 in December and January, with Sounzan–Owakudani shut for inspection until 24 December 2026 (hakonenavi.jp, read 7 December 2026). For snow, take Route C through Takayama and Shirakawa-go; the 2027 Shirakawa-go light-up is on 11, 17, 24 and 31 January with advance reservation only. Every Nozomi and Hida seat is reserved-only from 25 December 2026 to 5 January 2027, and the Sagano Romantic Train does not run from 30 December to 28 February.",
  },
  {
    q: "How much does 10 days in Japan cost per day?",
    a: `About ${yen(Math.round(STYLE_TOTAL.standardLow / 1000) * 100)}–${yen(Math.round(STYLE_TOTAL.standardHigh / 1000) * 100)} per person per day on a standard budget, or ${yen(STYLE_TOTAL.standardLow)}–${yen(STYLE_TOTAL.standardHigh)} (${usd(STYLE_TOTAL.standardLow)}–${usd(STYLE_TOTAL.standardHigh)}) for the ten days, excluding international flights. That is nine nights in ¥10,000–¥15,000 rooms, food, city transport and one paid sight a day on the same inputs as our Japan travel budget guide, plus ${yen(LONG_TRAINS)} for Route A's long trains (the Tokyo–Kyoto shinkansen, the Hakone Freepass and Romancecar surcharge, and the 5-day Kansai-Hiroshima Area Pass). A saving trip in rooms under ¥10,000 is under about ${yen(STYLE_TOTAL.save)}, and a comfort trip from about ${yen(STYLE_TOTAL.comfort)}.`,
  },
  {
    q: "What should you book before a 10-day trip to Japan?",
    a: "The hotels for every base; teamLab Planets (a 30-minute entry slot with nothing sold on site); the SHIBUYA SKY sunset slot; the Tokyo–Kyoto shinkansen seat, plus the oversized-baggage row if you carry a large case; and the airport transfer on arrival. On Route A add the Kansai-Hiroshima Area Pass, which is sold to foreign passport holders on a Temporary Visitor entry; on Route B, the Kanazawa–Shirakawa-go bus, which is reserved-seat only; on Route C, the Hida seats, which are all reserved from 25 December 2026 to 5 January 2027. Tokyo Disney or Universal Studios Japan, if either is in the plan, are date-specified and go first.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/attractions/japan-10-day-itinerary") },
});

// Title, H1 and meta changed 9 Nov 2026 (task-jtk-20261109-R03) to the search order
// "japan itinerary 10 days" and "10 days in Japan". Was "Japan 10 Day Itinerary (2026):
// 10 Days, Day by Day".
// 19 Nov 2026 (task-jtk-20261119-R06): title to the "Japan Itinerary 10 Days: <cities>" shape
// the top results use, 60 characters. Hakone rather than Hiroshima, because Hakone is on the
// base route and Hiroshima is a swap. Was "Japan Itinerary 10 Days (2026): 10 Days in Japan, Day by Day".
// 29 Nov 2026 (task-jtk-20261129-R02): third attempt, a different lever — three named routes
// and the JR Pass sum per route, which is what the top results share. The task's title
// "10-Day Japan Itinerary (2026): 3 Routes, Costs & JR Pass Math" is 61 characters, so the
// year loses its brackets (59). Was "Japan Itinerary 10 Days: Tokyo, Kyoto, Osaka & Hakone (2026)".
// 7 Dec 2026 (task-jtk-20261207-R07): fourth attempt — the search order "japan itinerary
// 10 days" first and "day by day" in the title, and H1 = TITLE as one string (Google was
// showing the slug-like "japan 10 day itinerary" while title and H1 differed). The task's
// "…Tokyo, Kyoto & Osaka Day by Day" is 61 characters, so "&" becomes a comma (60).
// Was "10-Day Japan Itinerary 2026: 3 Routes, Costs & JR Pass Math".
const TITLE = "Japan Itinerary 10 Days 2026: Tokyo, Kyoto, Osaka Day by Day";
const DESC =
  "Japan itinerary 10 days: Tokyo 4 nights, Kyoto 3, Osaka 2 with Hakone, Nara and Hiroshima, a day-by-day table, winter swaps, costs and the JR Pass sum.";
const ROUTE = "/guides/attractions/japan-10-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

export default function Japan10DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
              description: DESC,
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
                { "@type": "ListItem", position: 4, name: "Japan Itinerary 10 Days", item: URL },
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
          <span className={styles.breadCurrent}>Japan Itinerary 10 Days</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Ten days in Japan for a first trip &mdash; nine nights, day by day, with a winter version,
            the cost and the official fares added up against the JR Pass. Kanazawa and Takayama
            routes included.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Day-by-day table", "Winter swaps"].map((t) => (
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

        {/* Quick Answer Box — the answer, before anything else */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>A first 10-day Japan itinerary is 9 nights split Tokyo 4, Kyoto 3 and Osaka 2:
              Days 1–4 in Tokyo, Hakone on Day 5 on the way west, Nara as a day trip on Day 7 and
              Hiroshima and Miyajima as a day trip on Day 9, flying out from Kansai on Day 10 (Route A).</strong>{" "}
              <strong>Its JR trains cost {fmtYen(PASS_A)} per adult as single tickets against ¥53,000
              for a 7-day JR Pass, so buying separately is cheaper &mdash; and cheaper still at{" "}
              {fmtYen(F.tokyoKyoto + KANSAI_HIROSHIMA_PASS)}: the ¥13,970 Tokyo&ndash;Kyoto shinkansen plus
              the ¥17,000 5-day Kansai-Hiroshima Area Pass for Days 6 to 10.</strong>{" "}
              The JR Pass price is the Exchange Order (¥50,000 online, japanrailpass.net, checked 7 December
              2026); the Area Pass replaces {fmtYen(PASS_A - F.tokyoKyoto)} of single tickets.
              Swap Hiroshima for Kanazawa (Route B, JR legs {fmtYen(PASS_B)}) or Takayama and
              Shirakawa-go (Route C) and the answer on the JR Pass is still no.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem", fontSize: "0.92rem" }}>
              Shorter or longer trip? Our{" "}
              <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary">7-day Tokyo, Kyoto and Osaka itinerary</Link>{" "}
              drops the fourth Tokyo day, Hakone and Nara, and our{" "}
              <Link href="/guides/attractions/japan-14-day-itinerary">14-day Japan itinerary</Link> adds a
              mountain night and Hiroshima. For a five-day version, see the{" "}
              <Link href="/guides/attractions/japan-5-day-itinerary">5-day Japan itinerary</Link> for Tokyo and Kyoto.
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Route A (first trip)</p>
                <p className={styles.verdictStatValue}>Tokyo → Hakone → Kyoto → Nara → Osaka, Hiroshima day trip, out from Kansai</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nights per base</p>
                <p className={styles.verdictStatValue}>A: 4 / 3 / 2 — B and C: Tokyo 3, Kanazawa or Takayama 2, Kyoto 2, Osaka 2</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Must book ahead</p>
                <p className={styles.verdictStatValue}>Hotels, teamLab Planets, the sunset slot, the shinkansen seats</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR Pass?</p>
                <p className={styles.verdictStatValue}>No on all three routes — a regional pass instead on A</p>
              </div>
            </div>
            <KlookLink
              href={shinkansenTokyoKyoto.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.verdictBtn}
              style={{ marginTop: "1rem" }}
            >
              Check Tokyo → Kyoto shinkansen tickets on Klook →
            </KlookLink>
            <KlookLink
              href={jrKansaiHiroshimaAreaPass.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.verdictBtn}
              style={{ marginTop: "0.5rem" }}
            >
              Check the Kansai-Hiroshima Area Pass on Klook →
            </KlookLink>
          </div>
        </div>

        {/* Data for the ten days, directly under the answer (Klook eSIM, 20%). */}
        <EsimCtaTop />

        {/* Contents — the page is long, so the jump links come first */}
        <nav aria-label="On this page" className={styles.bodySection} style={{ paddingTop: 0 }}>
          <span className={styles.sectionLabel}>On this page</span>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem", lineHeight: 1.9, margin: 0 }}>
            {[
              ["#which-route", "Which 10-day route to pick: A, B or C"],
              ["#ten-days-at-a-glance", "Route A, the 10 days day by day"],
              ["#winter", "The best 10-day route in winter"],
              ["#book-first", "What to book first"],
              ["#cost", "How much 10 days in Japan costs, by travel style"],
              ["#seasons", "November, December and New Year"],
              ["#split", "Is 10 days enough? Nights per base"],
              ["#day-1", "Day 1 to Day 10, hour by hour"],
              ["#route-options", "Routes B and C: the days that change"],
              ["#legs", "Journey times between the bases"],
              ["#jr-pass", "Do you need a JR Pass? The sum per route"],
              ["#ticket-prices", "Every ticket price, dated"],
              ["#booking-window", "How far ahead to book"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} style={{ color: "var(--accent)", fontWeight: 600 }}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Three routes, one row each — added 29 Nov 2026 (R02) */}
        <section id="which-route" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pick a route</span>
          <h2 className={styles.sectionTitle}>Which 10-Day Japan Route Should You Pick?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Route A for a first trip:</strong> Tokyo 4 nights, Kyoto 3 and Osaka 2 with a
            Hiroshima and Miyajima day trip, because it needs no fourth hotel and its JR legs come to{" "}
            {fmtYen(PASS_A)}. Route B trades the fourth Tokyo day, Hakone and Nara for two nights in
            Kanazawa; Route C trades the same days for two nights in Takayama and Shirakawa-go on the
            way to Kyoto.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Nights", "Long journeys", "Is the 7-day JR Pass worth it?", "Winter (Dec–Feb)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeChoice.map((row, i) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.route}</strong> : row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nights}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.travel}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-07 (JR Pass) and 2026-11-29 (Hida and Takayama-Hokuriku pass); the other fares and
            times carry their own read dates in the{" "}
            <a href="#jr-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>JR Pass table</a>. Official sources:{" "}
            <a href="https://japanrailpass.net/en/purchase/price/" target="_blank" rel="noopener noreferrer">japanrailpass.net</a>,{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>,{" "}
            <a href="https://global.jr-central.co.jp/en/" target="_blank" rel="noopener noreferrer">global.jr-central.co.jp</a>,{" "}
            <a href="https://touristpass.jp/en/takayama_hokuriku/" target="_blank" rel="noopener noreferrer">touristpass.jp</a>,{" "}
            <a href="https://www.hpmmuseum.jp/?lang=eng" target="_blank" rel="noopener noreferrer">hpmmuseum.jp</a>,{" "}
            <a href="https://www.osakacastle.net/" target="_blank" rel="noopener noreferrer">osakacastle.net</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Each extra region has a plan of its own: our{" "}
            <Link href="/guides/attractions/hiroshima-2-day-itinerary">Hiroshima 2-day itinerary</Link>{" "}
            for Route A&apos;s Day 9, our{" "}
            <Link href="/guides/attractions/kanazawa-2-day-itinerary">Kanazawa 2 day itinerary</Link>{" "}
            for Route B and our{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go guide</Link>{" "}
            for Route C. With seven days, our{" "}
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary">Tokyo Kyoto Osaka 7-day itinerary</Link>{" "}
            is Route A without Hakone, Nara and Hiroshima.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              A: Kansai-Hiroshima Area Pass →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKanazawa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              B: Tokyo → Kanazawa shinkansen →
            </KlookLink>
            <KlookLink href={takayamaShirakawagoOneDayBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              C: Takayama &amp; Shirakawa-go tour →
            </KlookLink>
          </div>
        </section>

        {/* The ten days, one row each */}
        <section id="ten-days-at-a-glance" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Route A at a glance</span>
          <h2 className={styles.sectionTitle}>What Is the Best Japan Itinerary for 10 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a first trip, Route A: Tokyo, Hakone, Kyoto, Nara and Osaka in that order, on three
            hotel bases, with Hiroshima and Miyajima as a day trip. Here is the whole Japan itinerary for 10 days, one line per day; each day has its
            own hour-by-hour table further down. With nine days rather than ten, our{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary">first time in Japan itinerary</Link>{" "}
            keeps the same three bases and sets out what to book before you fly.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Base / where", "Main stops", "Getting there", "Book ahead", "Sleep in", "On Klook"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}><strong>Answer</strong></td>
                    <td colSpan={6} style={{ fontSize: "0.88rem" }}>
                      <strong>Tokyo 4 nights → Hakone on the way → Kyoto 3 nights (Nara day trip) → Osaka 2 nights (Hiroshima &amp; Miyajima day trip), out from Kansai on Day 10.</strong>
                    </td>
                  </tr>
                  {overviewRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.move}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sleep}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.pick.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.pick.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PASS_CHECKED_ISO}. Official sources: <a href="https://global.jr-central.co.jp/en/" target="_blank" rel="noopener noreferrer">global.jr-central.co.jp</a>,{" "}
            <a href="https://www.odakyu-global.com/" target="_blank" rel="noopener noreferrer">odakyu-global.com</a>,{" "}
            <a href="https://www.visitnara.jp/" target="_blank" rel="noopener noreferrer">visitnara.jp</a>,{" "}
            <a href="https://www.nankai.co.jp/en/" target="_blank" rel="noopener noreferrer">nankai.co.jp</a>,{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Journey times behind this order: Shinjuku to Hakone-Yumoto approx. 80 minutes by Romancecar
            (odakyu-global.com, checked {OWN}); Tokyo to Kyoto about 130 minutes and Kyoto to Osaka
            about 30 minutes by JR Special Rapid (JR Central and kyoto.travel, checked {RAIL_CHECKED});
            Kyoto to Nara approx. 34 minutes by Kintetsu (visitnara.jp, checked {OWN}); Namba to
            Kansai Airport a minimum of 34 minutes by Rapi:t (nankai.co.jp, checked {RAIL_CHECKED}).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={japanTenDayStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shinjuku hotels (Days 1–4) →
            </KlookLink>
            <KlookLink href={kyotoNaraArashiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto &amp; Nara day tour (Day 7) →
            </KlookLink>
            <KlookLink href={hakoneFreepass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Freepass (Day 5) →
            </KlookLink>
          </div>
        </section>

        {/* Winter swaps — added 7 Dec 2026 (R07) */}
        <section id="winter" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter version</span>
          <h2 className={styles.sectionTitle}>What Is the Best 10-Day Japan Route in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>The same Route A works from December to February, with five days moved earlier
            because Tokyo&apos;s sunset is 16:28 and the Hakone Ropeway stops at 16:15.</strong> For
            snow, take Route C instead: Takayama and Shirakawa-go replace the fourth Tokyo day, Hakone
            and Nara, and the light-up runs on 11, 17, 24 and 31 January 2027. For a winter-only route with
            ski days in Hakuba and Kanazawa, see our{" "}
            <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary for 7 or 10 days</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Base", "Winter swap (Dec–Feb)", "Getting there", "Book ahead", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.day}</strong> : row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.base}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.swap}</strong> : row.swap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.move}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {checkedLabel(row.checked)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-07. Official sources:{" "}
            <a href="https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway" target="_blank" rel="noopener noreferrer">hakonenavi.jp</a>,{" "}
            <a href="https://www.todaiji.or.jp/en/information/" target="_blank" rel="noopener noreferrer">todaiji.or.jp</a>,{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" target="_blank" rel="noopener noreferrer">eco.mtk.nao.ac.jp</a>,{" "}
            <a href="https://shirakawa-go.gr.jp/en/" target="_blank" rel="noopener noreferrer">shirakawa-go.gr.jp</a>,{" "}
            <a href="https://railway.jr-central.co.jp/" target="_blank" rel="noopener noreferrer">railway.jr-central.co.jp</a>,{" "}
            <a href="https://www.hpmmuseum.jp/?lang=eng" target="_blank" rel="noopener noreferrer">hpmmuseum.jp</a>,{" "}
            <a href="https://www.osakacastle.net/" target="_blank" rel="noopener noreferrer">osakacastle.net</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={takayamaShirakawagoOneDayBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Takayama &amp; Shirakawa-go tour →
            </KlookLink>
            <KlookLink href={fujiHakoneDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Mt. Fuji &amp; Hakone day tour →
            </KlookLink>
            <KlookLink href={hakoneFreepass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Freepass →
            </KlookLink>
          </div>
        </section>

        {/* Bookings to settle before anything else */}
        <div id="book-first">
          <KlookTripPrep
            label="Book these first"
            heading="What Should You Book First for 10 Days in Japan?"
            intro="Three hotels, the one long train, the arrival transfer, an optional guided mountain day and your data. Everything else on the ten days can be booked a few days out or not at all — the timed tickets are listed day by day below."
            items={bookFirstItems}
          />
        </div>

        {/* The cost in one line */}
        <section id="cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cost</span>
          <h2 className={styles.sectionTitle}>How Much Does 10 Days in Japan Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>About {yen(STYLE_TOTAL.standardLow)}–{yen(STYLE_TOTAL.standardHigh)} per person
            on a standard budget, excluding flights; the long trains and paid tickets on Route A
            alone are from {COST_TOTAL_LABEL} per adult.</strong>{" "}
            The transport figure is the sum of the official prices below, with the Hiroshima day on the 5-day
            Kansai-Hiroshima Area Pass, which also carries the Nara, Kyoto&ndash;Osaka and airport
            trains. It leaves out the arrival transfer, Tokyo&apos;s JR rides, Kyoto buses and whatever
            Day 4 becomes. Hotels and food are in the travel-style table that follows.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Item", "Official adult price", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}>{row.label}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {checkedLabel(row.checked)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}><strong>Total, per adult</strong></td>
                    <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}><strong>from {COST_TOTAL_LABEL}</strong></td>
                    <td style={{ fontSize: "0.82rem" }}>Sum of the rows above</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PASS_CHECKED_ISO} for the JR Pass; each row above carries its own read date.
            Official sources: <a href="https://smart-ex.jp/en/" target="_blank" rel="noopener noreferrer">smart-ex.jp</a>,{" "}
            <a href="https://www.odakyu-global.com/" target="_blank" rel="noopener noreferrer">odakyu-global.com</a>,{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>,{" "}
            <a href="https://www.hpmmuseum.jp/?lang=eng" target="_blank" rel="noopener noreferrer">hpmmuseum.jp</a>,{" "}
            <a href="https://www.itsukushimajinja.jp/" target="_blank" rel="noopener noreferrer">itsukushimajinja.jp</a>,{" "}
            <a href="https://japanrailpass.net/en/purchase/price/" target="_blank" rel="noopener noreferrer">japanrailpass.net</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Against that, a 7-day JAPAN RAIL PASS is ¥53,000 as an Exchange Order and ¥50,000 online
            (japanrailpass.net, checked {PASS_CHECKED}) &mdash; and it would replace only the train
            rows above, which come to {fmtYen(F.tokyoKyoto + KANSAI_HIROSHIMA_PASS)}, not the passes,
            admissions and private railways. Our{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass price</Link> guide has the full 2026 price table (¥53,000 for 7 days) and a calculator for
            other routes. The full list of tickets on the plan, with child prices, is in the{" "}
            <a href="#ticket-prices" style={{ color: "var(--accent)", fontWeight: 600 }}>dated price table</a>{" "}
            further down.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            How Much Is 10 Days in Japan by Travel Style, Hotels Included?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>
              About {yen(STYLE_TOTAL.standardLow)}–{yen(STYLE_TOTAL.standardHigh)} per person on a
              standard budget, excluding international flights.
            </strong>{" "}
            The daily food, city-transport and sight figures and the room bands are the same ones our{" "}
            <Link href="/guides/money/japan-travel-budget">Japan travel budget per day guide</Link> uses,
            multiplied out for nine nights and ten days, plus this route&apos;s own long trains.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Per person", "Saving", "Standard", "Comfort"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {styleCostRows.map((row, i) => (
                    <tr key={row.line}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.line}</strong> : row.line}</td>
                      <td style={{ fontSize: "0.85rem" }}>{i === 0 ? <strong>{row.save}</strong> : row.save}</td>
                      <td style={{ fontSize: "0.85rem" }}>{i === 0 ? <strong>{row.standard}</strong> : row.standard}</td>
                      <td style={{ fontSize: "0.85rem" }}>{i === 0 ? <strong>{row.comfort}</strong> : row.comfort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-16 (budget guide inputs, read 27 October–16 November 2026) and {SHINKANSEN_FARE_CHECKED_ISO} (shinkansen). Room
            bands from the Tokyo lodging tax (<a href="https://www.tax.metro.tokyo.lg.jp/english/" target="_blank" rel="noopener noreferrer">tax.metro.tokyo.lg.jp</a>);
            Kyoto and Osaka tax rooms differently, as the budget guide sets out. Trains from{" "}
            <a href="https://smart-ex.jp/en/" target="_blank" rel="noopener noreferrer">smart-ex.jp</a>,{" "}
            <a href="https://www.odakyu-global.com/" target="_blank" rel="noopener noreferrer">odakyu-global.com</a> and{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>.
            US$ at the Federal Reserve H.10 rate for 6 November 2026 (¥158.23). Rooms are not priced
            here beyond these bands &mdash; the live rate is on the hotel search for each base.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={japanTenDayStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shinjuku hotels on Klook →
            </KlookLink>
            <KlookLink href={japanTenDayStayAreas[3].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Station hotels →
            </KlookLink>
            <KlookLink href={japanTenDayStayAreas[6].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Namba hotels →
            </KlookLink>
          </div>
        </section>

        {/* Season */}
        <section id="seasons" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Season</span>
          <h2 className={styles.sectionTitle}>What Changes for 10 Days in Japan in November, December or New Year?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Autumn colour fills Kyoto, the Nozomi goes all-reserved on the holiday weekends, and two
            stops on this plan close around New Year. Only what the operators publish is listed here.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["When", "What changes on this itinerary", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {checkedLabel(row.checked)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Other sights set their own New Year days, so check each one you are building a day around.
            In Kyoto&apos;s busiest weeks, a base close to the sights matters more than usual &mdash;
            our <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto guide</Link>{" "}
            compares Kyoto Station, Kawaramachi and Gion, and our{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka guide</Link>{" "}
            does the same for Namba and Umeda.
          </p>
        </section>

        {/* Route overview */}
        <section id="split" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Is 10 Days Enough for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Yes for Tokyo, Kyoto and Osaka plus one more region: 9 nights on three bases (Tokyo
            4, Kyoto 3, Osaka 2) leave room for Hakone, Nara and Hiroshima as day stops.</strong>{" "}
            A night in Hakone also works (Tokyo 3, Hakone 1, Kyoto 3, Osaka 2), at the price of a fourth
            check-in. A second extra region (Hiroshima and a mountain night, say) needs our{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">14-day Japan itinerary</Link>.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Split it by nights, into three bases rather than four &mdash; and then by making one day carry two
            jobs. Ten days is the length where a fourth hotel becomes tempting and is still the wrong
            answer: packing up, checking out and checking in again costs most of a day whatever the
            train does. Here is the split this itinerary uses and what each base is actually for.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Base", "Nights", "What those nights are for", "Getting there"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nightsRows.map((row) => (
                    <tr key={row.base}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.base}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nights}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.moving}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            What this guide does differently is treat the ten days as a booking and logistics problem
            rather than a list of sights. Most of Japan is walk-in &mdash; nearly all of Kyoto and all
            of Nara Park is &mdash; and the handful of things that are not will quietly decide your
            schedule if you let them. So each of the ten days below carries its own table: time of
            day, where, how long to allow, how you get there, and whether it needs booking, with that
            day&apos;s listings directly underneath it.
          </p>
          <p className={styles.bodyText}>
            If your trip is a different length, our{" "}
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary">Tokyo Kyoto Osaka 7-day itinerary</Link>{" "}
            is this same corridor with the fourth Tokyo day, the mountain day and Nara taken out, and
            our{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">Japan 14-day itinerary</Link> adds
            a night at the mountain, a Hiroshima day and genuine slack. If you are staying in one
            city, our{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">Tokyo 5-day itinerary</Link> and{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">Tokyo 3 day itinerary</Link> do
            that instead. The city round-ups for{" "}
            <Link href="/guides/attractions/things-to-do-tokyo">Tokyo</Link>,{" "}
            <Link href="/guides/attractions/things-to-do-kyoto">Kyoto</Link> and{" "}
            <Link href="/guides/attractions/things-to-do-osaka">Osaka</Link> each list what to book
            ahead in that city and what to simply turn up to.
          </p>
        </section>

        {/* Day 1 to Day 10 */}
        {days.map((day) => (
          <section key={day.n} id={`day-${day.n}`} className={styles.comparisonSection}>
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
              {day.gyg ? (
                <GygCompareButton slug="japan-10-day-itinerary" listing={day.gyg} />
              ) : null}
            </div>
          </section>
        ))}

        <p className={styles.bodyText} style={{ marginTop: "-1.5rem", marginBottom: "3.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
          The &ldquo;time to allow&rdquo; column in all ten tables is our own planning allowance, not
          an operator figure. Journey times, prices and opening hours are in the dated tables below,
          each against the operator&apos;s own site and the date it was read.
        </p>

        {/* Routes B and C: only the days that change (29 Nov 2026, R02) */}
        <section id="route-options" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Routes B and C</span>
          <h2 className={styles.sectionTitle}>How Do the Kanazawa and Takayama Routes Change the 10 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only Days 4 to 7 change. Days 1 to 3 are Route A&apos;s Tokyo days and Days 8 to 10 are
            Route A&apos;s Arashiyama-to-Osaka move, Osaka or Hiroshima day and flight out; what you give
            up is the fourth Tokyo day, the Hakone day and the Nara day.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "1.5rem" }}>
            Route B: Tokyo 3 nights, Kanazawa 2, Kyoto 2, Osaka 2
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Plan", "Getting there", "Book ahead", "On Klook"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeBDays.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.plan}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.move}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.pick.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.pick.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-29. Tokyo–Kanazawa 2 h 28 min fastest and the ¥6,500 HOKURIKU One-way
            Ticket (JR West, read 27 October 2026); the ¥2,900 Shirakawa-go bus from 1 December 2026
            (Hokutetsu / Nohi Bus, read 6 November 2026). Official sources:{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>,{" "}
            <a href="https://www.hokutetsu.co.jp/highway-bus/takayama/" target="_blank" rel="noopener noreferrer">hokutetsu.co.jp</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The two Kanazawa days in full &mdash; Kenroku-en, the chaya districts, Omicho and the
            Shirakawa-go bus &mdash; are in our{" "}
            <Link href="/guides/attractions/kanazawa-2-day-itinerary">Kanazawa 2 day itinerary</Link>, and
            the train in our <Link href="/guides/transport/tokyo-to-kanazawa">Tokyo to Kanazawa shinkansen guide</Link>.
            Flying in and out of Kansai instead, with Kanazawa as a side trip? Compare the 7-day{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass">Kansai-Hokuriku Area Pass</Link> (¥19,000).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kanazawaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kanazawa hotels →
            </KlookLink>
            <KlookLink href={kanazawaGeishaKenrokuenCastleDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kanazawa geisha district &amp; Kenroku-en tour →
            </KlookLink>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hokuriku Arch Pass →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            Route C: Tokyo 3 nights, Takayama 2, Kyoto 2, Osaka 2
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Plan", "Getting there", "Book ahead", "On Klook"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeCDays.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.plan}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.move}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.pick.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.pick.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-29. Nagoya–Takayama approx. 2 h 20 min by the Limited Express Hida
            (JR Central&apos;s travel guide) and the all-reserved Hida from 25 December 2026 to 5 January
            2027 (touristpass.jp), both read 29 November 2026; Tokyo–Nagoya 1 h 33 min fastest (JR
            Central, read 18 November 2026); Takayama–Shirakawa-go about 50 minutes and ¥2,900 from 1
            December 2026 (Nohi Bus, read 6 November 2026). Official sources:{" "}
            <a href="https://global.jr-central.co.jp/en/goldenroute/area/hida-takayama/" target="_blank" rel="noopener noreferrer">global.jr-central.co.jp</a>,{" "}
            <a href="https://touristpass.jp/en/takayama_hokuriku/" target="_blank" rel="noopener noreferrer">touristpass.jp</a>,{" "}
            <a href="https://www.nouhibus.co.jp/" target="_blank" rel="noopener noreferrer">nouhibus.co.jp</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Day 6 is long but saves a night: the village sits between the two bus legs, so you see it
            with your luggage on the way to the Hokuriku Shinkansen rather than as a round trip. Tours,
            the bus timetable and the winter light-up are in our{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go tour guide</Link>{" "}
            and our <Link href="/guides/transport/shirakawa-go-bus">Shirakawa-go bus guide</Link>; the pass
            that covers the Hida and both buses is in our{" "}
            <Link href="/guides/transport/takayama-hokuriku-area-pass">Takayama-Hokuriku Area Pass guide</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={takayamaHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Takayama hotels →
            </KlookLink>
            <KlookLink href={takayamaShirakawagoOneDayBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Takayama &amp; Shirakawa-go bus tour →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Other ways to spend the same nine nights: a ryokan night in Hakone instead of the fourth
            Tokyo day (our{" "}
            <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen guide</Link>),
            or a winter ski trip (our{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link> and{" "}
            <Link href="/guides/attractions/hokkaido-7-day-itinerary">Hokkaido 7 day itinerary</Link>).
            With more time, our{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">Japan 14 day itinerary (2 weeks in Japan)</Link>{" "}
            adds a mountain night and Hiroshima without dropping anything, and our{" "}
            <Link href="/guides/attractions/japan-3-week-itinerary">3-week Japan itinerary</Link>{" "}
            fits Kanazawa, Takayama and Hiroshima together.
          </p>
        </section>

        {/* Long-distance legs */}
        <section id="legs" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting between the bases</span>
          <h2 className={styles.sectionTitle}>How Long Does Each Leg of a 10-Day Japan Trip Take?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Nothing on this plan is more than about two and a half hours, and only two of the legs
            cost you part of a day. Every figure below is the operator&apos;s own published journey
            time, with the site it was read off and the date it was read &mdash; not an estimate from
            a journey planner.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Leg", "How", "Published journey time", "Fare / surcharge", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {longDistance.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.how}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        {row.source}, {checkedLabel(row.checked)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>What actually sells out, and what you can change.</strong> Shinkansen seats rarely
            sell out outside Golden Week, Obon and New Year &mdash; but the oversized-baggage rows do,
            and they are reserved separately from the seat, which is the one reservation anyone moving
            cities with a large case should not leave to the platform. The Romancecar is a reserved
            seat and the morning departures go first in autumn. Nothing on the Kyoto to Osaka leg is
            reserved at all on any of the three routes, so there is nothing to book and nothing to
            miss. Seat classes and the luggage rules are in our{" "}
            <Link href="/guides/transport/shinkansen-guide">shinkansen guide</Link>, and the train
            types and fares for the one long leg in our{" "}
            <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto guide</Link> &mdash; or, if you
            run the trip in reverse, the eastbound line and its stops in our{" "}
            <Link href="/guides/transport/kyoto-to-tokyo-shinkansen">Kyoto to Tokyo shinkansen</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo → Kyoto shinkansen on Klook →
            </KlookLink>
            <KlookLink href={hakoneFreepass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Freepass on Klook →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Haruka to Kansai Airport →
            </KlookLink>
          </div>
        </section>

        {/* Pass vs singles */}
        <section id="jr-pass" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pass or singles</span>
          <h2 className={styles.sectionTitle}>Do You Need a JR Pass for 10 Days in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>No, on all three routes: single tickets and a regional pass cost less than the
            ¥53,000 7-day JR Pass.</strong> The JR legs on official single fares come to{" "}
            {fmtYen(PASS_A)} on Route A, {fmtYen(PASS_B)} on Route B and {fmtYen(PASS_C)} plus the Hida
            basic fare on Route C, against {fmtYen(JR_PASS_7_EO)} for the 7-day JAPAN RAIL PASS as an
            Exchange Order (¥50,000 online) after the 1 October 2026 price change.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Legs (adult, one way unless marked, regular season)", "Single fares", "JR legs total vs ¥53,000", "Buy instead"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passMath.map((r) => {
                    const total = jrSum(r.legs);
                    return (
                      <tr key={r.route}>
                        <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.route}</td>
                        <td style={{ fontSize: "0.85rem" }}>
                          {r.legs.map((l) => (
                            <span key={l.leg} style={{ display: "block" }}>
                              {l.leg}{l.jr ? "" : " (not JR)"}
                            </span>
                          ))}
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>
                          {r.legs.map((l) => (
                            <span key={l.leg} style={{ display: "block" }}>{fmtYen(l.fare)}</span>
                          ))}
                        </td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}>
                          <strong>{fmtYen(total)}</strong> — {fmtYen(JR_PASS_7_EO - total)} short of the pass
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>{r.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-29 (JR Pass prices, Hida charge, Takayama-Hokuriku pass). Carried
            with their read dates: Tokyo–Kyoto ¥13,970 and Tokyo–Nagoya ¥11,100 (smartEX, read 5 November
            and 28 October 2026), Kyoto–Nara ¥720 and Kyoto–Osaka ¥580 (JR West fare table, 23 November),
            Shin-Osaka–Hiroshima ¥10,750, HARUKA ¥1,900 and the Kansai-Hiroshima Area Pass ¥17,000 (JR
            West, 21 November), JR + ferry to Miyajima ¥620 (dive-hiroshima.com, 8 November),
            Tokyo–Kanazawa ¥14,400 (JR West e5489, 11 November), HOKURIKU One-way ¥6,500 (JR West, 27
            October). The Hida figure is JR Central&apos;s ticketless reserved-seat charge; the
            Nagoya–Takayama basic fare is not printed because JR Central does not publish it as a
            readable page &mdash; for the JR Pass to pay on Route C it would have to be{" "}
            {fmtYen(JR_PASS_7_EO - PASS_C)} on its own. On Route C, the Takayama-Hokuriku pass covers
            legs worth {fmtYen(F.hidaCharge + F.shirakawaBus * 2 + F.kanazawaKyoto + F.kyotoOsaka)} plus that basic
            fare, so it pays if the fare is above {fmtYen(TAKAYAMA_HOKURIKU_PASS - (F.hidaCharge + F.shirakawaBus * 2 + F.kanazawaKyoto + F.kyotoOsaka))}.
            Official sources:{" "}
            <a href="https://japanrailpass.net/en/purchase/price/" target="_blank" rel="noopener noreferrer">japanrailpass.net</a>,{" "}
            <a href="https://smart-ex.jp/en/" target="_blank" rel="noopener noreferrer">smart-ex.jp</a>,{" "}
            <a href="https://www.westjr.co.jp/global/en/" target="_blank" rel="noopener noreferrer">westjr.co.jp</a>,{" "}
            <a href="https://railway.jr-central.co.jp/ticketless/" target="_blank" rel="noopener noreferrer">railway.jr-central.co.jp</a>,{" "}
            <a href="https://touristpass.jp/en/takayama_hokuriku/" target="_blank" rel="noopener noreferrer">touristpass.jp</a>,{" "}
            <a href="https://dive-hiroshima.com/" target="_blank" rel="noopener noreferrer">dive-hiroshima.com</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai-Hiroshima Area Pass →
            </KlookLink>
            <KlookLink href={shinkansenOsakaHiroshima.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka → Hiroshima shinkansen →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKanazawa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo → Kanazawa shinkansen →
            </KlookLink>
            <KlookLink href={shinkansenTokyoNagoya.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo → Nagoya shinkansen →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Not on the base version of Route A either, and the table below is why. A whole-country pass is
            built for a trip that crosses regions every second or third day; this one has{" "}
            <strong>one</strong> long pass-eligible leg, and half of the travelling on it happens on
            private railways no JR pass touches at all &mdash; the Odakyu Romancecar to Hakone, the
            Kintetsu to Nara, the Hankyu and Keihan to Osaka, the Nankai Rapi:t to the airport. There
            is a second problem specific to this length: a 7-day pass does not span ten days, so you
            would be choosing which week of the trip to cover.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Official price", "What it does on this plan", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.option}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fit}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        {row.source}, {checkedLabel(row.checked)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Seasons and seats.</strong> The ¥13,970 Tokyo–Kyoto figure is the regular-season
            reserved Nozomi price on smartEX; it moves with the season, and a non-reserved seat is
            cheaper by a fixed amount in the normal period, as JR Central&apos;s own fare rules set out.
            Check your own date on the official booking route or on Klook&apos;s Tokyo-to-Kyoto rail
            page. The pass prices
            above were read off japanrailpass.net on {PASS_CHECKED}, and the pass does not cover the Nozomi
            without a supplementary ticket issued only to pass holders &mdash; so a pass would put you
            on the slower Hikari for the one leg it is meant to pay for. Our{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--text)", fontWeight: 600 }}>
              JR Pass price
            </Link>{" "}
            guide works the break-even properly, and a regional pass is often the better answer &mdash; our{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Kansai Area Pass guide
            </Link>{" "}
            covers the Kyoto, Nara and Osaka end of this plan.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JAPAN RAIL PASS on Klook →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Single Tokyo → Kyoto seat →
            </KlookLink>
          </div>
        </section>

        {/* Where to stay */}
        <KlookStayAreas
          heading="Where Should You Stay on a 10-Day Japan Itinerary?"
          intro="Beside a station that is also an interchange, in each city — and chosen around the two moving days rather than around the sights. Shinjuku is the Tokyo base this plan prefers, because the Odakyu line to Hakone and the Fuji highway buses both leave from under it; Kyoto Station is where the westbound train arrives and where the Nara trains and the sightseeing buses start; Namba is the Nankai terminus the Day 10 airport run leaves from. Gion appears here and not on our seven-day plan for one reason: it only earns its place at three Kyoto nights."
          areas={japanTenDayStayAreas}
          mapPlace="shinjuku"
        />

        {/* Budget */}
        <section id="ticket-prices" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Prices &amp; passes</span>
          <h2 className={styles.sectionTitle}>What Does Each Ticket on a 10-Day Japan Itinerary Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Less than most people expect for the sightseeing, because most of what is on this plan is
            free to walk into. Every figure below is an operator&apos;s own published price with the
            site it was read off and the date it was read &mdash; not an estimate, and not a Klook
            price. Hotels and food are in the{" "}
            <a href="#cost" style={{ color: "var(--accent)", fontWeight: 600 }}>travel-style cost table</a>{" "}
            near the top.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Item", "Official price", "Where it falls on this plan", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {budgetRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem", whiteSpace: "normal" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.used}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        {row.source}, {checkedLabel(row.checked)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Subject to change &mdash; confirm at booking. The rail-pass row was read on{" "}
            {PASS_CHECKED} and the Romancecar figure on {OWN}; Kinkaku-ji&apos;s admission on {KINKAKUJI_CHECKED} and Osaka Castle&apos;s on{" "}
            {OSAKA_CASTLE_CHECKED}; the HARUKA and Rapi:t rows on {RAIL_CHECKED}; every other row
            carries the date from our own guide for that ticket. The ticketed attractions also appear,
            with the same figures and dates, in the{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan attraction ticket prices table
            </Link>. For what a trip costs beyond tickets, see our{" "}
            <Link href="/guides/money/japan-travel-budget" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan travel budget guide
            </Link>.
          </p>
        </section>

        {/* Booking window */}
        <section id="booking-window" className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Booking window</span>
          <h2 className={styles.sectionTitle}>What Needs Booking in Advance, and How Far Ahead?</h2>
          <p className={styles.bodyText}>
            Five things out of roughly fifty stops, which is the single most useful fact to hold
            before you start planning ten days in Japan. Here is the whole itinerary sorted by how
            far ahead each thing has to be bought.
          </p>
          <div className={styles.whoForGrid}>
            {bookingWindow.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>Cancellation, and why the route you book through matters.</strong> Ten days has
            more slack than a week, and the slack is not evenly spread: a rained-off rooftop has three
            Tokyo evenings to move into, and a rained-off Hakone loop has none at all, because Day 5
            is also the day you change cities. That makes the dated bookings &mdash; the timed decks,
            teamLab Planets, a park date, the Day 5 seats &mdash; the ones worth buying through a
            route that lets you change or cancel, rather than the walk-in temples, which carry no risk
            at all. It is also the practical argument for a reseller on the timed tickets
            specifically: an English checkout, foreign cards the official Shibuya Sky site has
            rejected since July 2024, and all ten days on one account. Read the cancellation terms on
            each listing before the date is fixed; they differ by product, and they are not restated
            here because they change.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={teamlabPlanetsTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              teamLab Planets on Klook →
            </KlookLink>
            <KlookLink href={shibuyaSkyTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shibuya Sky on Klook →
            </KlookLink>
            <KlookLink href={hakoneFreepass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Freepass on Klook →
            </KlookLink>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Amazing Pass on Klook →
            </KlookLink>
            <GygCompareButton slug="japan-10-day-itinerary" listing={gygTeamlabPlanets} />
          </div>
        </section>

        <KlookTourPicks
          heading="If You Would Rather Hand a Day to Somebody Else"
          intro="Four of these ten days work as a guided day instead of a plan of your own — the mountain day, the Nara day, the Arashiyama morning and the Osaka city day, which a pass covers almost entirely. Klook prices change by date, so open a listing for the figure on your own date."
          tours={[fujiHakoneDayTour, kyotoNaraArashiyamaTour, saganoHozugawaGuaranteedTour, osakaAmazingPass]}
        />

        {/* Second seller for the low-band and date-limited products */}
        <GygCompare
          slug="japan-10-day-itinerary"
          heading="If a Timed Slot, a Park Date or a Coach Seat Has Gone"
          intro="Ten days absorbs a lot, but not a sold-out teamLab Planets slot on the only day Toyosu fits, a Shibuya Sky sunset that went weeks ago, a USJ date with no Express Pass left, or a Fuji coach that is full on the one morning you are free. All of those are sold on GetYourGuide as well, and the Kyoto and Nara catalogues are there if you are rebuilding a day from scratch."
          listings={[gygTeamlabPlanets, gygShibuyaSky, gygUsjExpressPass, gygFujiFromTokyo, gygKyoto, gygNara]}
        />

        {/* Rain */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Rainy day</span>
          <h2 className={styles.sectionTitle}>What Do You Do on a Rainy Day on This Itinerary?</h2>
          <p className={styles.bodyText}>
            Swap within the day where you can, and between days where you cannot &mdash; which on
            this plan means knowing that only one of the ten is genuinely fragile.
          </p>
          <p className={styles.bodyText}>
            <strong>Day 5 is the fragile one.</strong> The Hakone ropeway closes in high wind and the
            Lake Ashi boat in rough weather, and it is also the day you change cities, so there is no
            spare afternoon to move it into. A wet or windy forecast is the argument for the guided
            coach version of the day, which reroutes around closures, or for the Mt. Fuji swap, or for
            simply taking the direct shinkansen and arriving in Kyoto in time for a long evening.
          </p>
          <p className={styles.bodyText}>
            <strong>In Tokyo,</strong> Day 3 is already weatherproof:{" "}
            <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets</Link> is indoors
            throughout and Solamachi under Skytree is a mall. Day 2 is the vulnerable one, because an
            observation deck in low cloud shows you cloud &mdash; move the rooftop slot to a Day 3 or
            Day 4 evening, and our{" "}
            <Link href="/guides/attractions/tokyo-observation-decks">deck comparison</Link> covers
            which of the four is worth the gamble on a marginal day. Nakamise-dori in Asakusa is
            roofed for most of its length, and a wet Day 4 is the strongest argument for the theme
            park version of it being Disney rather than Kamakura&apos;s coast.
          </p>
          <p className={styles.bodyText}>
            <strong>In Kyoto and Nara,</strong> Nishiki Market&apos;s covered arcade and the Kyoto
            Railway Museum are the indoor hours, and Sanjusangendo is the wet-weather temple because
            the whole visit happens inside one long hall. Fushimi Inari is better in rain than in sun;
            the Arashiyama bamboo grove is not. Todai-ji&apos;s Great Buddha Hall is itself indoors,
            which makes the Nara day the one to move a wet morning into.
          </p>
          <p className={styles.bodyText}>
            <strong>In Osaka,</strong> the Shinsaibashi arcade runs covered for most of a kilometre
            into Dotonbori, and the{" "}
            <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets">Kaiyukan</Link> is the
            indoor version of the bay. Osaka Castle&apos;s keep is an eight-floor indoor museum; the
            Nishinomaru Garden around it is not.
          </p>
        </section>

        {/* Arrival, data and the flight home */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Arrival &amp; data</span>
          <h2 className={styles.sectionTitle}>Should You Fly Into Tokyo and Out of Kansai?</h2>
          <p className={styles.bodyText}>
            If the ticket allows it, yes &mdash; and this itinerary is built on that assumption.
            Flying into Narita or Haneda and home from Kansai means no leg is retraced, and the last
            day is a 34-minute run to the airport rather than a long train plus a transfer. An
            open-jaw ticket sometimes costs a little more than a return into one city; set that
            against most of a day of travelling and a tenth night near an airport line. If your
            return is fixed to Tokyo, run the ten days in reverse &mdash; Osaka, Kyoto, Hakone, Tokyo
            &mdash; so the long train happens in the middle rather than on the morning you fly.
          </p>
          <p className={styles.bodyText}>
            The arrival run is the one worth settling before you leave. From Narita, the Narita
            Express reaches Tokyo Station, Shinjuku and Shibuya without a transfer and the Keisei
            Skyliner is the fast option for the Ueno and Asakusa side; the limousine bus is the pick
            with large cases or a hotel that is not beside a station. The route-by-route comparison is
            in our{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>.
            From Haneda, the Keikyu Line and the Tokyo Monorail both reach the Yamanote loop quickly
            enough that the choice matters much less.
          </p>
          <p className={styles.bodyText}>
            One more thing to settle before you fly, and it is not transport: data. Every timed ticket
            on this plan is a QR code in an inbox, every &ldquo;getting there&rdquo; column above
            assumes you can open a map, and the Kyoto bus network and the Hakone loop are the two
            places where that matters most.{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              See Klook eSIM options →
            </KlookLink>{" "}
            Our{" "}
            <Link href="/guides/esim/japan-esim-data-plans">Japan eSIM data plans guide</Link> works
            out how much data ten days of maps, tickets and messaging actually needs, and our{" "}
            <Link href="/guides/esim/best-esim-japan">best eSIM for Japan guide</Link> compares the
            providers in full; stretching the trip to a fortnight, the{" "}
            <Link href="/guides/esim/japan-esim-2-weeks">Japan eSIM for 2 weeks</Link> guide lists the
            plans that stay valid all 14 days. Travelling as a family or group with tablets and laptops? One router
            can be cheaper than an eSIM each — see{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan">best pocket WiFi in Japan</Link>.
          </p>
        </section>

        <EsimCtaBottom />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For data on this route, <Link href="/guides/esim/japan-esim-10-days" style={{ color: "var(--red)", fontWeight: 600 }}>how much data you need for 10 days in Japan</Link> works out at about 10 GB, with the cheapest plans that stay valid all ten days.
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>10 Days in Japan: Questions People Ask</h2>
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
            {/* Added 8 Nov 2026: Hiroshima and Miyajima as a two-day stop. */}
            <Link href="/guides/attractions/hiroshima-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hiroshima &amp; Miyajima 2-Day Itinerary 2026 (1 Night)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 7 Nov 2026: the inns for this route's Hakone day. */}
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
            {/* Added 6 Nov 2026: the Kii Mountains pilgrimage road, as a day from Osaka or a two-day walk. */}
            <Link href="/guides/attractions/kumano-kodo-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kumano Kodo Tour (2026): Day Trips, the Nakahechi and How Far You Walk</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 7 Nov 2026: five days in northern Kyushu, for a trip that continues west. */}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyushu 5 Day Itinerary (2026): Fukuoka, Beppu, Kumamoto and Takachiho</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: a day out of Fukuoka to Kyushu's hot spring towns. */}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Yufuin and Beppu Tour from Fukuoka (2026): Tours, Trains and Onsen Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the short version of this route. */}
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
            {/* Added 5 Nov 2026: for a trip with a flight south added. */}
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
            {/* Added 3 Nov 2026: the winter day trip a December–March trip can swap in. */}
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
            {/* Added 3 Nov 2026: the first Okinawa page — for a reader adding the islands to the trip. */}
            <Link href="/guides/attractions/okinawa-churaumi-aquarium-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Okinawa Churaumi Aquarium Tickets 2026: Price, Hours, Access</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* How much data this exact itinerary needs, and which plans stay valid for all
                ten days rather than expiring on day 7. */}
            <Link href="/guides/esim/japan-esim-10-days" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for 10 Days 2026: How Much Data (GB) You Need</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Hiroshima Shinkansen: Times, Fares, JR Pass</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka to Hiroshima Shinkansen (2026): Time and Price</p>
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
            <Link href="/guides/attractions/takayama-shirakawago-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M6 21V12l6-6 6 6v9" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shirakawa-go & Takayama Day Tour 2026: 3 Departures & Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-3-week-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 3 Week Itinerary (2026): 21 Days, JR Pass &amp; Bookings</p>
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
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Kyoto Osaka Itinerary (2026): 7 Days in Japan, Day by Day</p>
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
                <p className={styles.relatedTitle}>Tokyo 5-Day Itinerary (2026): 5 Days in Tokyo, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hakone Day Trip From Tokyo (2026): Timed Itinerary, Cost and Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nara-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V9l8-5 8 5v11" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="7" width="18" height="10" rx="2" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Price 2026: New Prices from Oct 1 (¥53,000 7-Day)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/shinkansen-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 15V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9" />
                  <path d="M4 15h16l-2 4H6z" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shinkansen Guide 2026: Tickets, Passes &amp; Tips for First-Timers</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 15V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9" />
                  <path d="M4 15h16l-2 4H6z" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kyoto (2026): Cheapest &amp; Fastest Ways to Get There</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V9l8-5 8 5v11" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Kyoto (2026): Temples, Timing and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V8l9-5 9 5v13" />
                  <path d="M3 13h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Osaka (2026): Where the Pass Pays and Where It Doesn&apos;t</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V9l8-5 8 5v11" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-illumination-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="10" r="4" />
                  <path d="M12 2v2M12 18v4M4 10H2M22 10h-2M5.6 3.6 7 5M18.4 3.6 17 5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Illuminations 2026: Dates, Hours and Which Ones Are Free</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Settle the five bookings first</h2>
            <p className={styles.ctaBannerDesc}>
              The three hotels, teamLab Planets, the SHIBUYA SKY sunset slot, the Day 5 Romancecar and
              shinkansen seats, and a theme-park date if you want one. Those are the only things in
              these ten days that can be gone when you want them &mdash; and Day 5 is the one with no
              spare afternoon behind it. Klook checks out in English, takes foreign cards the official
              sites sometimes reject, and keeps all three cities on one account.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Book the Tokyo → Kyoto shinkansen on Klook →
              </KlookLink>
              <GygCompareButton slug="japan-10-day-itinerary" listing={gygKyoto} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
