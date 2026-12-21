import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  fujikawaguchikoHotels,
  fujikawaguchikoResortHotel,
  kawaguchikoAsafuji,
  kawaguchikoFufu,
  kawaguchikoHotel,
  kawaguchikoKonansou,
  kawaguchikoLaVista,
  kawaguchikoMifujien,
  kawaguchikoRoyalHotel,
  kawaguchikoUbuya,
  kawaguchikoRyokanTripPrep,
  kawaguchikoYamanakakoBusTour,
  tokyoMtFujiHighwayBus,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";
import Stay22Button from "../../../components/Stay22Button";
import { agodaCityUrl } from "../../../lib/agoda-links";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

const AGODA_URL = agodaCityUrl("fujikawaguchiko", "en", "kawaguchiko-ryokan-mt-fuji-view");
const TRIPCOM_URL = tripcomHotelListUrl("fujikawaguchiko", "kawaguchiko-ryokan-mt-fuji-view");
const SMALL_BTN = { fontSize: "0.76rem", fontWeight: 600, color: "var(--accent)", whiteSpace: "nowrap" as const };

/**
 * The booking cell of each inn row, in the order of the A50 hotel blocks (23eb4f3): Stay22 first,
 * Klook hotels second (the inn's own Klook page, or Klook's Fujikawaguchiko hotel list when Klook
 * does not list it), then Agoda and Trip.com's Fujikawaguchiko lists.
 */
function BookCell({ inn }: { inn: Inn }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", minWidth: "9.5rem" }}>
      <Stay22Button address={inn.address} variant="card" />
      <KlookLink href={(inn.klook ?? fujikawaguchikoHotels).url} target="_blank" rel="sponsored nofollow noopener" style={SMALL_BTN}>
        {inn.klook ? "Klook →" : "Klook hotels →"}
      </KlookLink>
      <span style={{ display: "flex", gap: "0.6rem" }}>
        <a href={AGODA_URL} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" style={SMALL_BTN}>Agoda →</a>
        <a href={TRIPCOM_URL} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" style={SMALL_BTN}>Trip.com →</a>
      </span>
    </div>
  );
}

/**
 * A night at Lake Kawaguchi for the Mt Fuji view. Added 12 Nov 2026
 * (task-jtk-20261112-02), the same shape as hakone-ryokan-private-onsen.
 * kawaguchiko-day-trip-from-tokyo covers the day out; this page covers the room.
 *
 * Read on 12 November 2026:
 *
 *   en.asafuji.jp           every room faces Mt Fuji and the lake; hot spring hours;
 *                           shuttle on request; 15:00 / 10:00; cancellation fees
 *   mifujien.co.jp          every room type lists a Fuji and lake view; 7F hot spring;
 *                           shuttle by phone 15:00–19:00; 15:00 / 10:00; cancellation
 *   go-kpgluxuryhotels.reservation.jp (Fufu's operator)  all suites with a Fuji view and
 *                           an open-air hot spring bath; 15:00–20:00 / 11:00; cancellation
 *   dormy-hotels.com (La Vista)  views from all but one room type; 4 free private baths;
 *                           shuttle by reservation
 *   fuji-royalhotel.jp      some rooms have no Fuji view; hot spring; shuttle by phone
 *   kawaguchikohotel.com    lakeside, observation bath facing Fuji; shuttle by phone
 *   bus.fujikyu.co.jp, fujikyu-railway.jp   bus and Fuji Excursion times and fares
 *   fujisan.ne.jp (Fujikawaguchiko Town Tourism Federation), fujiyama-navi.jp (Fujikyu)
 *                           winter clarity, cold nights
 *
 * Gaps left open on purpose: no inn's site names which shore it is on, and none states a
 * tattoo rule, so the page claims neither. Fujikawaguchiko Resort Hotel's own site could
 * not be reached, so it is described only from its Klook listing. No Klook price appears.
 * Nothing here is first-hand.
 *
 * Re-read on 17 November 2026 (task-jtk-20261117-C01, "kawaguchiko ryokan with mt fuji view",
 * "private onsen"):
 *
 *   en.asafuji.jp           every room: Mt Fuji and Lake Kawaguchiko view; 6 min by car;
 *                           shuttle for guests with advance reservations
 *   go-kpgluxuryhotels.reservation.jp (Fufu)  all suites with a Fuji view; open-air natural hot
 *                           spring baths in the guest rooms; 15:00–20:00 / 11:00; 15 min by taxi
 *   dormy-hotels.com/.../la_kawaguchiko/hotspring/  4 private baths, no reservation, 24 hours
 *   bus.fujikyu.co.jp/highway/fujisan/shinjuku-kawaguchiko/  about 1 h 45 min; ¥2,200, ¥2,000 web
 *   fujikyu-railway.jp/fujikaiyuu/  fastest 1 h 53 min; ¥4,200 (¥2,580 + ¥1,620); 4 round trips
 *
 * mifujien.co.jp did not answer on 17 Nov, so its row keeps the 12 Nov reading.
 *
 * Task jtk-20261214-C01 (CTR: "kawaguchiko ryokan with mt fuji view", 8.0th, 0 clicks). Title and
 * meta changed once before (Nov 17), so this is the second and last change. Prices for two
 * adults, one room, dinner and breakfast, read on the inns' own booking engines on 14 Dec 2026
 * (Playwright render):
 *
 *   d-reserve.jp hotelCode=0000003487 (Mifujien)  "富士山一望！宿泊プラン ２食付き" ¥14,300 per person and up
 *                           (Japanese room 8 mats); "桔梗" modern Japanese-Western room ¥23,100 per person and up
 *   go-kpgluxuryhotels.reservation.jp (Fufu)  no date set: "【30日前限定】ご優待プラン" ¥99,000 per room
 *                           and up, "1泊2食付プラン" ¥110,000 and up (木漏れ日スタイリッシュスイート);
 *                           24 Feb 2027 (Wed): ¥150,700 / ¥161,700 (梢プレシャススイート, last room)
 *
 * reserve.489ban.net (Asafuji) answers automated browsers with 403, and dormy-hotels.com (La Vista)
 * did not finish loading, so those rows say the price is in the booking calendar.
 *
 * Task jtk-20261221-R01 (rank: "kawaguchiko ryokan with mt fuji view" 7.1th, 0 clicks; title and meta
 * already changed twice, so they stay). Five more inns, each read on its own site and booking engine on
 * 21 Dec 2026 (node fetch; engines rendered with Playwright):
 *
 *   konansou.com           Fuji-side and lake-side rooms (/room/?view=fuji-side); 13 rooms with an onsen
 *                          open-air bath + 5 special rooms; 3 private baths, ¥3,300 / 50 min, Fuji from each;
 *                          free shuttle, phone on arrival; 15:00–19:00 / 10:00; no day-use bathing (/spa).
 *                          hpdsp.net yadNo=386712: standard 2-meal plan ¥30,800 pp (lake-side 12 mats) and
 *                          ¥45,100 pp for the cheapest Fuji-side room (Type K), no date set, tax incl.
 *   ubuya.co.jp            "全客室から富士山をご覧いただけます" (/qa/); large bath faces Fuji (/onsen/);
 *                          7 room types with an open-air bath (not onsen); pick-up 15:00–18:00 by phone.
 *                          tripla engine needs a date: 16 Feb 2027 ¥77,000 for two (tax and service incl.)
 *   kukuna.jp              "全客室から雄大な富士山を望む" (/location/); open-air bath with Fuji and lake (/spa/);
 *                          private bath Lani Lanai ¥3,000 + tax / 50 min; terrace rooms with onsen open-air
 *                          bath; shuttle, call ahead. 489pro-x: ¥61,600 for two, 2 meals, no date set
 *   maruei55.com           most rooms face the lake with no Fuji view; one Fuji-side type (open-air bath,
 *                          10 mats); open-air bath "富士の湯"; private bath ¥1,650 / 30 min; 13 rooms with an
 *                          open-air bath; pick-up 14:00–19:00 by phone. 489pro (Japanese page, which cancels
 *                          bookings from overseas): ¥27,500 pp, lake-side, no date set
 *   ooike-hotel.co.jp      no-view rooms exist; Fuji-side 10 mats; 5F Fuji-view large bath; 2 private open-air
 *                          baths (not onsen); shuttle 14:30–19:00. hpdsp.net yadNo=337161: shabu-shabu plan,
 *                          3F Fuji-side 10 mats, ¥55,900 for two, no date set, tax incl.
 *
 * Left out: Rakuyu (its engine sells breakfast only and the site states a lake view, not Fuji) and
 * Kawaguchiko Lakeside Hotel (no booking engine; plans suspended for maintenance).
 * Mifujien (¥14,300 pp) and Fufu (¥99,000 / ¥110,000) re-read on 21 Dec, unchanged.
 * Day-use bathing (21 Dec): mifujien.co.jp/onsen/ ¥1,200, fuji-royalhotel.jp/onsen.php ¥1,000 (2 h),
 * sakuraan.net/price/ ¥1,600 / ¥2,000, fuji-yurari.jp/charge-plan.html ¥1,400 / ¥1,700 (from 1 Jan 2027
 * ¥1,600 / ¥1,900). Konansou takes no day visitors; Hotel Koryu has paused day-use.
 */

const PRICE_ISO = "2026-12-21";
const OWN = checkedLabel("2026-11-12");
const TODAY_ISO = "2026-11-17";
const TODAY = checkedLabel(TODAY_ISO);
const R01_ISO = "2026-12-21";
const R01 = checkedLabel(R01_ISO);

type Inn = {
  name: string;
  /** Klook hotel page, where Klook lists the inn. */
  klook?: { url: string };
  /** Stay22 Allez address: Stay22 opens the partners' hotel list around it. */
  address: string;
  everyRoom: string;
  fujiRoom: string;
  bathView: string;
  privateBath: string;
  station: string;
  source: string;
};

/** Eleven inns, the five with a Fuji view from every room first. */
const inns: Inn[] = [
  {
    name: "Fufu Kawaguchiko",
    klook: kawaguchikoFufu,
    address: "Fufu Kawaguchiko, Fujikawaguchiko, Japan",
    everyRoom: "Yes: all suites, each with a Mt Fuji view",
    fujiRoom: "Every suite; an open-air natural hot spring bath in each room",
    bathView: "The bath is in your room",
    privateBath: "In every room",
    station: "About 15 min by taxi. Shuttle not stated",
    source: "Operator's booking page",
  },
  {
    name: "Hotel Asafuji",
    klook: kawaguchikoAsafuji,
    address: "Hotel Asafuji, Fujikawaguchiko, Japan",
    everyRoom: "Yes: Mt Fuji and Lake Kawaguchi from every room",
    fujiRoom: "Every room (13 rooms on Klook). No bath in the rooms",
    bathView: "Shared hot spring; view not stated",
    privateBath: "Not stated",
    station: "About 6 min by car. Free shuttle, ask ahead",
    source: "en.asafuji.jp",
  },
  {
    name: "Hotel Mifujien",
    klook: kawaguchikoMifujien,
    address: "Hotel Mifujien, Fujikawaguchiko, Japan",
    everyRoom: "Yes: every room type (one type's view includes a roof)",
    fujiRoom: "“富士山一望！” Mt Fuji view plan, Japanese room 8 mats",
    bathView: "Yes: 7th-floor indoor and open-air baths",
    privateBath: "No rooms with an open-air bath",
    station: "Free: phone from the station, 15:00–19:00",
    source: "mifujien.co.jp",
  },
  {
    name: "Kozantei Ubuya",
    klook: kawaguchikoUbuya,
    address: "Kozantei Ubuya, Fujikawaguchiko, Japan",
    everyRoom: "Yes: “全客室から富士山” (Fuji from every room)",
    fujiRoom: "Every room; 7 room types have an open-air bath (not onsen water)",
    bathView: "Yes: Mt Fuji and the lake straight ahead",
    privateBath: "Private family bath not stated",
    station: "Pick-up 15:00–18:00: phone on arrival",
    source: "ubuya.co.jp",
  },
  {
    name: "THE KUKUNA",
    address: "The Kukuna, Fujikawaguchiko, Japan",
    everyRoom: "Yes: “全客室から雄大な富士山を望む”",
    fujiRoom: "Every room; terrace rooms in the view wing have an onsen open-air bath",
    bathView: "Yes: open-air bath over Mt Fuji and the lake",
    privateBath: "1 (Lani Lanai), ¥3,000 + tax per 50 min",
    station: "Shuttle: contact the hotel ahead",
    source: "kukuna.jp",
  },
  {
    name: "Fuji Kawaguchiko Onsen Konansou",
    klook: kawaguchikoKonansou,
    address: "Konansou, Fujikawaguchiko, Japan",
    everyRoom: "No: Fuji-side and lake-side rooms",
    fujiRoom: "Fuji-side types D, E, G, J, K, e.g. “露天風呂付客室(富士山側 12畳)”",
    bathView: "Yes: large bath faces Mt Fuji",
    privateBath: "3, ¥3,300 per 50 min, Mt Fuji from each",
    station: "Free: phone on arrival",
    source: "konansou.com",
  },
  {
    name: "Ooike Hotel",
    address: "Ooike Hotel, Fujikawaguchiko, Japan",
    everyRoom: "No: some rooms have no view",
    fujiRoom: "“富士山側 和室10畳” Fuji-side Japanese room; Fuji-view bath rooms",
    bathView: "Yes: 5th-floor Fuji-view large bath",
    privateBath: "2 open-air baths (not onsen water); fee not stated",
    station: "Shuttle bus 14:30–19:00",
    source: "ooike-hotel.co.jp",
  },
  {
    name: "Wakakusa no Yado Maruei",
    address: "Wakakusa no Yado Maruei, Fujikawaguchiko, Japan",
    everyRoom: "No: most rooms face the lake, with no Fuji view",
    fujiRoom: "One type only: Fuji-side Japanese room 10 mats with open-air bath (max 3)",
    bathView: "Yes: open-air bath “富士の湯”",
    privateBath: "1, ¥1,650 per 30 min, booked on the day",
    station: "Phone from the station, 14:00–19:00",
    source: "maruei55.com",
  },
  {
    name: "La Vista Fujikawaguchiko",
    klook: kawaguchikoLaVista,
    address: "La Vista Fujikawaguchiko, Fujikawaguchiko, Japan",
    everyRoom: "No: all room types but one",
    fujiRoom: "In-room view baths use heated water, not hot spring water",
    bathView: "Natural hot spring large bath",
    privateBath: "4, free when open, 24 hours",
    station: "About 11 min. Shuttle must be booked",
    source: "dormy-hotels.com",
  },
  {
    name: "Royal Hotel Kawaguchiko",
    klook: kawaguchikoRoyalHotel,
    address: "Royal Hotel Kawaguchiko, Fujikawaguchiko, Japan",
    everyRoom: "No: some rooms have no Mt Fuji view",
    fujiRoom: "Not named on its site",
    bathView: "Indoor and outdoor rock baths; view not stated",
    privateBath: "Not stated",
    station: "Free shuttle, book by phone",
    source: "fuji-royalhotel.jp",
  },
  {
    name: "Kawaguchiko Hotel",
    klook: kawaguchikoHotel,
    address: "Kawaguchiko Hotel, Fujikawaguchiko, Japan",
    everyRoom: "Not stated",
    fujiRoom: "Not named on its site",
    bathView: "Yes: large observation bath with sauna",
    privateBath: "Not stated",
    station: "Free: phone from the station, 15:00–20:00",
    source: "kawaguchikohotel.com",
  },
];

/** Day-use bathing, read on each site on 21 Dec 2026. */
const dayOnsenRows = [
  {
    name: "Hotel Mifujien (lakeside, Fujikawaguchiko)",
    price: "¥1,200 adult, ¥600 child, towel included",
    hours: "13:00–21:00 (reception to 20:00); open on some days only — not 23–24 Dec, 7–8 Jan, 11 Feb, 24 Feb",
    view: "Yes: Mt Fuji and the lake",
    note: "No shuttle for day visitors",
    source: "mifujien.co.jp/onsen/",
  },
  {
    name: "Royal Hotel Kawaguchiko (Funatsu)",
    price: "From ¥1,000 adult for 2 hours, ¥800 child; with a private rest room for 3 hours ¥5,000",
    hours: "Changes by day: phone 0555-73-2655",
    view: "Not stated",
    note: "Open every day apart from maintenance",
    source: "fuji-royalhotel.jp/onsen.php",
  },
  {
    name: "Sakuraan (Katsuyama, Fujikawaguchiko)",
    price: "From ¥1,600 weekdays, ¥2,000 weekends and holidays; from 19:00 ¥1,100 / ¥1,500",
    hours: "10:00–22:00 (last entry 21:00), early session 8:00–12:00",
    view: "Not stated",
    note: "Its site calls it a hot bath and sauna, not an onsen. Tattoos refused; no children of primary age or under",
    source: "sakuraan.net/price/",
  },
  {
    name: "Fuji Yurari (Narusawa, next town west)",
    price: "¥1,400 weekdays, ¥1,700 weekends to 31 Dec 2026; ¥1,600 / ¥1,900 from 1 Jan 2027",
    hours: "10:00–21:00 weekdays, 10:00–22:00 weekends and holidays; open every day",
    view: "Yes: open-air, panorama and indoor baths face Mt Fuji",
    note: "About 20 min by bus towards Lake Motosu. Tattoos refused",
    source: "fuji-yurari.jp",
  },
];

const accessRows = [
  {
    route: "Highway bus, Busta Shinjuku → Kawaguchiko Station",
    time: "About 1 hour 45 minutes",
    fare: "From ¥2,200 adult; ¥2,000 if booked and paid online",
    note: "All seats reserved. Booking opens one month ahead",
    source: "bus.fujikyu.co.jp",
  },
  {
    route: "Limited express Fuji Excursion, Shinjuku → Kawaguchiko",
    time: "Fastest 1 hour 53 minutes",
    fare: "¥4,200 (fare ¥2,580 + limited express ¥1,620)",
    note: "No unreserved seats. 4 round trips a day, 1 more on some dates",
    source: "fujikyu-railway.jp",
  },
];

const seasonRows = [
  {
    when: "Winter",
    says: "The air is clear and Mt Fuji's outline is clearly visible",
    who: "Fujikawaguchiko Town Tourism Federation (fujisan.ne.jp/feature/810/)",
  },
  {
    when: "Winter, once it turns properly cold",
    says: "The air turns crisp and clear",
    who: "FUJIYAMA NAVI, Fujikyu (fujiyama-navi.jp/entries/kQL7y)",
  },
  {
    when: "Summer",
    says: "Clouds sit on the summit",
    who: "FUJIYAMA NAVI, Fujikyu (fujiyama-navi.jp/entries/kQL7y)",
  },
  {
    when: "Early morning in winter",
    says: "Steam fog (kearashi) can rise from the lake as the water is warmer than the air",
    who: "Fujikawaguchiko Town Tourism Federation (fujisan.ne.jp/feature/810/)",
  },
  {
    when: "Winter nights",
    says: "Below −10°C is not unusual, and lakeside paths freeze",
    who: "Fujikawaguchiko Town Tourism Federation (fujisan.ne.jp/feature/44/)",
  },
];

const priceRows = [
  {
    inn: "Hotel Mifujien",
    price: "From ¥28,600",
    plan: "Mt Fuji view plan, Japanese room, ¥14,300 per person and up",
    source: "Mifujien's booking page (d-reserve.jp)",
  },
  {
    inn: "Hotel Mifujien, modern room",
    price: "From ¥46,200",
    plan: "Modern Japanese-Western room with a Fuji view, adults only, ¥23,100 per person and up",
    source: "Mifujien's booking page (d-reserve.jp)",
  },
  {
    inn: "Ooike Hotel",
    price: "From ¥55,900",
    plan: "Shabu-shabu plan, 3rd-floor Fuji-side Japanese room 10 mats, ¥27,950 per person",
    source: "Ooike Hotel's booking page (hpdsp.net)",
  },
  {
    inn: "THE KUKUNA",
    price: "From ¥61,600",
    plan: "Creative dinner + half buffet, superior room 35 m² (every room faces Mt Fuji)",
    source: "KUKUNA's booking page (489pro-x.com)",
  },
  {
    inn: "Fuji Kawaguchiko Onsen Konansou",
    price: "From ¥90,200 Fuji side (¥61,600 lake side)",
    plan: "Standard 2-meal plan: Fuji-side Type K ¥45,100 per person; lake-view 12 mats ¥30,800 per person. Onsen tax ¥150 paid at the desk",
    source: "Konansou's booking page (hpdsp.net)",
  },
  {
    inn: "Kozantei Ubuya",
    price: "¥77,000 on 16 Feb 2027",
    plan: "Standard 2-meal buffet plan, Japanese room with beds 56 m², tax and service included. The engine needs a date; 22 Dec, 12 Jan and 9 Mar were full",
    source: "Ubuya's booking page (tripla)",
  },
  {
    inn: "Wakakusa no Yado Maruei",
    price: "From ¥55,000, lake side",
    plan: "2-person kaiseki plan, ¥27,500 per person, lake-side room with no Fuji view. This is the Japanese booking page, which cancels bookings made from overseas; its English page shows its own prices",
    source: "Maruei's booking page (489pro.com)",
  },
  {
    inn: "Fufu Kawaguchiko",
    price: "From ¥99,000",
    plan: "Suite with a private open-air hot spring bath, booked 30 days ahead; ¥110,000 and up on the standard plan",
    source: "Fufu's booking page (reservation.jp)",
  },
  {
    inn: "Fufu Kawaguchiko, a winter weekday",
    price: "¥150,700 / ¥161,700",
    plan: "Wednesday 24 February 2027, 30-day plan / standard plan, the one suite left (read 14 Dec 2026)",
    source: "Fufu's booking page (reservation.jp)",
  },
  {
    inn: "Asafuji, La Vista, Royal Hotel, Kawaguchiko Hotel",
    price: "In the booking calendar",
    plan: "Prices are shown only for a chosen date",
    source: "Each inn's site",
  },
];

const faqItems = [
  {
    q: "Which Kawaguchiko ryokan have a Mt Fuji view from every room?",
    a: `Five of the 11 inns compared here, on their own sites: Fufu Kawaguchiko (all suites), Hotel Asafuji, Hotel Mifujien (every room type), Kozantei Ubuya and THE KUKUNA. At Konansou, Ooike Hotel and Maruei you need a Fuji-side room — Maruei has only one Fuji-side room type — and at La Vista and Royal Hotel Kawaguchiko some rooms have no view. Read ${R01}.`,
  },
  {
    q: "How much is a Kawaguchiko ryokan with a Mt Fuji view?",
    a: "For two adults with dinner and breakfast, from ¥28,600 a night at Hotel Mifujien (Mt Fuji view plan, Japanese room). A Fuji-side room is from ¥55,900 at Ooike Hotel and ¥90,200 at Konansou; THE KUKUNA, where every room faces the mountain, is from ¥61,600; and Fufu Kawaguchiko, a suite with its own open-air hot spring bath, from ¥99,000. Read on the inns' booking pages, 21 December 2026.",
  },
  {
    q: "Is there a Kawaguchiko ryokan with a private onsen in the room?",
    a: `Yes. Fufu Kawaguchiko has an open-air natural hot spring bath in every suite. Konansou has 13 rooms with an onsen open-air bath and THE KUKUNA has terrace rooms with one; Kozantei Ubuya, Maruei and Ooike Hotel sell rooms with an open-air bath filled with ordinary heated water. For a private bath without the room price, Konansou has 3 at ¥3,300 per 50 minutes and La Vista 4 that are free. Read ${R01}.`,
  },
  {
    q: "Which Kawaguchiko onsen can you use without staying?",
    a: "Hotel Mifujien's lakeside bath is ¥1,200 for adults, 13:00–21:00 on the days it opens, with Mt Fuji in view. Royal Hotel Kawaguchiko is from ¥1,000 for 2 hours, and the Sakuraan day spa from ¥1,600. Fuji Yurari in neighbouring Narusawa, with Fuji-view baths, is ¥1,400 on weekdays until 31 December 2026 and ¥1,600 from 1 January 2027. Konansou does not take day visitors. Read 21 December 2026.",
  },
  {
    q: "Can I use the onsen with tattoos at Kawaguchiko?",
    a: "The day spas Fuji Yurari and Sakuraan refuse tattoos on their own sites. The ryokan here do not state a rule on the pages compared, so ask before you book. A room with its own bath, as at Fufu Kawaguchiko, or a private bath, as at Konansou or La Vista, avoids the question.",
  },
  {
    q: "When is Mt Fuji most visible from Lake Kawaguchi?",
    a: "In winter. The Fujikawaguchiko Town Tourism Federation describes winter as the season when the air is clear and Mt Fuji's outline is clearly visible, and Fujikyu's FUJIYAMA NAVI notes that clouds sit on the summit in summer. No source guarantees a view on a given day, so a two-night stay doubles your chances.",
  },
  {
    q: "How do I get to Kawaguchiko from Tokyo?",
    a: `By highway bus from Busta Shinjuku, about 1 hour 45 minutes, from ¥2,200 (¥2,000 online). Or by the Fuji Excursion limited express from Shinjuku, fastest 1 hour 53 minutes, ¥4,200 including the limited express ticket. Both need a reserved seat. Read on bus.fujikyu.co.jp and fujikyu-railway.jp, ${TODAY}.`,
  },
  {
    q: "Do Kawaguchiko ryokan have a shuttle from the station?",
    a: `Most do, free, but you usually call or book ahead. Mifujien picks up 15:00–19:00 when you phone from the station, Kawaguchiko Hotel 15:00–20:00, and Royal Hotel Kawaguchiko asks you to book by phone. La Vista's shuttle must be reserved, and Asafuji asks you to contact it in advance. Read ${OWN}.`,
  },
  {
    q: "What is the cancellation policy at Kawaguchiko ryokan?",
    a: `It depends on the inn and on where you book. On their own sites, Asafuji charges 30% from 5 days before and 100% on the day; Mifujien 20% from 3 days before, up to 100% on the day; and Fufu 20% from 7 days before, 80% from the day before. A Klook booking follows the terms shown on Klook for your room. Read ${OWN}.`,
  },
];

const TITLE = "Kawaguchiko Ryokan with Mt Fuji View 2026: 6 Inns, ¥28,600+";
const H1_LINE = "Kawaguchiko Ryokan with Mt Fuji View 2026:";
const DESCRIPTION =
  "Kawaguchiko ryokan with Mt Fuji view: 3 of 6 inns face Fuji from every room. For two with dinner: Mifujien from ¥28,600, Fufu (private onsen) from ¥99,000.";

const ROUTE = "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "Mt Fuji 2-Day Itinerary 2026: Kawaguchiko & Lake View Ryokan" },
  { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "Tokyo to Kawaguchiko Day Trip (2026): Bus, Train or Tour?" },
  { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "Mt. Fuji Day Trip From Tokyo (2026): How to Get There Yourself" },
  { href: "/guides/attractions/hakone-ryokan-private-onsen", title: "Hakone Ryokan with Private Onsen 2026: 15 by Area & Budget" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary: 12 Days, Day by Day (2027)" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KawaguchikoRyokanMtFujiViewPage({ updated }: { updated: PageUpdated }) {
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
              mainEntity: faqItems.slice(0, 5).map((item) => ({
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
                { "@type": "ListItem", position: 4, name: "Kawaguchiko Ryokan with Mt Fuji View", item: URL },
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
          <span className={styles.breadCurrent}>Kawaguchiko Ryokan with Mt Fuji View</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />6 Inns, ¥28,600+ for Two With Dinner
          </h1>
          <p className={styles.heroSubtitle}>
            Six inns with a Klook listing, and five more, compared on what their own sites say about the view,
            the hot spring and the shuttle.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Views checked on official sites", "Bus and train fares", "Best season for the view"].map((t) => (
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

        {/* Lead paragraph: the whole answer, in the body rather than the hero. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Of the 11 <strong>Kawaguchiko ryokan with a Mt Fuji view</strong> compared here,{" "}
            <strong>5 face Mt Fuji from every room</strong>: Fufu, Asafuji, Mifujien, Kozantei Ubuya and THE
            KUKUNA. <strong>Two with dinner and breakfast pay from ¥28,600</strong> a night (Mifujien&apos;s Mt
            Fuji view plan), and a Fuji-side room elsewhere from ¥55,900 (Ooike Hotel). Only{" "}
            <strong>Fufu has a private onsen in every room</strong>, from ¥99,000; Konansou and KUKUNA sell
            some rooms with one. Prices read on the inns&apos; own booking pages on {R01}.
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
                <p className={styles.verdictStatLabel}>Fuji view from every room</p>
                <p className={styles.verdictStatValue}>5 of 11 inns</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Two people, dinner and breakfast</p>
                <p className={styles.verdictStatValue}>From ¥28,600</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Onsen bath in every room</p>
                <p className={styles.verdictStatValue}>Fufu Kawaguchiko</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Onsen without staying</p>
                <p className={styles.verdictStatValue}>From ¥1,000</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> Mifujien for the cheapest Fuji-facing room, KUKUNA or Ubuya for a Fuji
              view from every room with open-air-bath rooms to choose from, Fufu for a private hot spring with the view, and
              Konansou or La Vista for private baths without the suite price.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kawaguchikoAsafuji.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Asafuji on Klook →
              </KlookLink>
              <KlookLink href={kawaguchikoFufu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Fufu on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Stay22 hotel map and button right after the answer (task jtk-20261221-A50). */}
        <div className={styles.bodySection}>
          <Stay22Map place="lakeKawaguchi" withButton />
        </div>

        {/* Inns: the every-room answer first (task jtk-20261221-R01). */}
        <section className={styles.comparisonSection} data-product-type="hotel">
          <span className={styles.sectionLabel}>Mt Fuji view hotels, Kawaguchiko</span>
          <h2 className={styles.sectionTitle}>Which Kawaguchiko Ryokan Have a Mt Fuji View From Every Room?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Five: Fufu Kawaguchiko, Hotel Asafuji, Hotel Mifujien, Kozantei Ubuya and THE KUKUNA, each on its own
            site. At Konansou, Ooike Hotel and Maruei, book a Fuji-side room by name, because the lake-side rooms
            do not face the mountain.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "Mt Fuji from every room?", "Fuji-side room or plan", "Mt Fuji from the large bath?", "Private bath", "From Kawaguchiko Station", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Answer</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>5 of 11</strong>: Fufu, Asafuji, Mifujien, Ubuya, KUKUNA</td>
                    <td style={{ fontSize: "0.86rem" }}>Cheapest: Mifujien&apos;s Mt Fuji view plan, ¥28,600 for two with 2 meals</td>
                    <td style={{ fontSize: "0.86rem" }}>Yes at Mifujien, Ubuya, KUKUNA, Konansou, Ooike, Maruei</td>
                    <td style={{ fontSize: "0.86rem" }}>Onsen in every room: Fufu only. Some rooms: Konansou, KUKUNA</td>
                    <td style={{ fontSize: "0.86rem" }}>Most pick up if you phone or book</td>
                    <td style={{ fontSize: "0.82rem" }}>
                      <Stay22Button place="lakeKawaguchi" variant="card" />
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        {row.name}
                        <br />
                        <span style={{ fontSize: "0.74rem", color: "var(--text-muted)", fontWeight: 400 }}>{row.source}</span>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.everyRoom}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.fujiRoom}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bathView}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.privateBath}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.station}</td>
                      <td>
                        <BookCell inn={row} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {R01_ISO}</strong> (Ubuya, KUKUNA, Konansou, Ooike, Maruei), {TODAY_ISO} (Fufu,
            Asafuji, La Vista) and 2026-11-12 (other rows) · Sources: https://www.ubuya.co.jp/qa/,
            https://kukuna.jp/location/, https://www.konansou.com/room/, https://www.ooike-hotel.co.jp/room/,
            https://www.maruei55.com/, https://en.asafuji.jp/, https://mifujien.co.jp/,
            https://go-kpgluxuryhotels.reservation.jp/en/hotels/fufukawaguchiko,
            https://dormy-hotels.com/resort/hotels/la_kawaguchiko/hotspring/, https://fuji-royalhotel.jp/,
            https://kawaguchikohotel.com/. Fufu&apos;s row comes from its operator&apos;s booking page. The Stay22
            button opens the partners&apos; list of places to stay around the inn; Agoda and Trip.com open their
            Fujikawaguchiko hotel lists. Each pays us a commission at no extra cost to you.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>One more on Klook.</strong>{" "}
            <KlookLink href={fujikawaguchikoResortHotel.url} target="_blank" rel="sponsored nofollow noopener">
              Fujikawaguchiko Resort Hotel
            </KlookLink>{" "}
            is about 11 minutes on foot from the station on its Klook listing. Its own site did not load, so its
            view is not described here. Read the room type on Klook before you book.
          </p>
        </section>

        {/* Prices */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price per night</span>
          <h2 className={styles.sectionTitle}>How Much Is a Kawaguchiko Ryokan with a Mt Fuji View?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From ¥28,600 for two with dinner and breakfast at Hotel Mifujien, ¥55,900 for a Fuji-side room at
            Ooike Hotel, and ¥99,000 at Fufu Kawaguchiko for a suite with its own open-air hot spring bath. These
            are the lowest prices each inn shows before you pick a date; busy dates cost more.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "2 adults, 1 night, dinner and breakfast", "Plan and room", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Answer</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>¥28,600 – ¥99,000 and up</strong></td>
                    <td style={{ fontSize: "0.86rem" }}>Mifujien Fuji-view room to Fufu private-onsen suite</td>
                    <td style={{ fontSize: "0.82rem" }}>Inns&apos; booking pages</td>
                  </tr>
                  {priceRows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {PRICE_ISO}</strong> · Sources:
            https://d-reserve.jp/GSEA001F01300/GSEA001A01?hotelCode=0000003487,
            https://go-kpgluxuryhotels.reservation.jp/ja/hotels/fufukawaguchiko/plans,
            https://www.hpdsp.net/ooike/hw/hwp3100/hww3101.do?yadNo=337161,
            https://www.hpdsp.net/konansou/hw/hwp3100/hww3101.do?yadNo=386712,
            https://www.489pro-x.com/ja/s/kukuna/search/, https://www.489pro.com/asp/489/menu.asp?id=19020011,
            and Ubuya&apos;s tripla engine linked from https://www.ubuya.co.jp/. Prices include tax unless a row says
            otherwise; Fufu&apos;s and Ubuya&apos;s also include service. Klook shows its own price for your dates.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <Stay22Button place="lakeKawaguchi" />
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.6rem" }}>
            <KlookLink href={kawaguchikoMifujien.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Mifujien on Klook →
            </KlookLink>
            <KlookLink href={kawaguchikoFufu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Fufu on Klook →
            </KlookLink>
            <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              All Fujikawaguchiko hotels →
            </KlookLink>
            <a href={AGODA_URL} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.pickCta}>
              Fujikawaguchiko on Agoda →
            </a>
            <a href={TRIPCOM_URL} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              Compare on Trip.com →
            </a>
          </div>
        </section>

        {/* Day-use onsen (task jtk-20261221-R01: "kawaguchiko onsen"). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Kawaguchiko onsen</span>
          <h2 className={styles.sectionTitle}>Which Kawaguchiko Onsen Can You Use Without Staying?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Hotel Mifujien&apos;s Fuji-view bath, ¥1,200, is the one lakeside ryokan bath with a published day
            price and a stated view; Royal Hotel Kawaguchiko is from ¥1,000. Konansou does not take day visitors,
            and Hotel Koryu has paused day-use bathing.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Bath", "Adult price", "Hours", "Mt Fuji from the bath?", "Note", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Answer</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>From ¥1,000</strong> (Royal Hotel, 2 hours)</td>
                    <td style={{ fontSize: "0.86rem" }}>Afternoon and evening; check the day</td>
                    <td style={{ fontSize: "0.86rem" }}>Mifujien and Fuji Yurari</td>
                    <td style={{ fontSize: "0.86rem" }}>Konansou: no day visitors</td>
                    <td style={{ fontSize: "0.82rem" }}>Each bath&apos;s own site</td>
                  </tr>
                  {dayOnsenRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.name}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.view}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {R01_ISO}</strong> · Sources: https://www.mifujien.co.jp/onsen/,
            https://www.fuji-royalhotel.jp/onsen.php, https://sakuraan.net/price/,
            https://www.fuji-yurari.jp/charge-plan.html, https://www.konansou.com/spa,
            https://hotel-koryu.jp/hot_spring/. Asafuji, Kawaguchiko Hotel, Ooike Hotel and Kozantei Ubuya do not
            mention day-use bathing on their bath pages, so ask before you go.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kawaguchikoYamanakakoBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kawaguchiko &amp; Yamanakako day bus tour →
            </KlookLink>
          </div>
        </section>

        {/* Private onsen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Lake Kawaguchi onsen ryokan</span>
          <h2 className={styles.sectionTitle}>Is a Private Onsen Room Worth It at Lake Kawaguchi?</h2>
          <p className={styles.bodyText}>
            Yes, if you want to bathe as a couple or a family, or if you have tattoos. Only Fufu Kawaguchiko has an
            open-air natural hot spring bath in every room. Konansou has 13 rooms with an onsen open-air bath and
            THE KUKUNA has terrace rooms with one; at Ubuya, Maruei and Ooike the room baths use ordinary heated
            water. For less, Konansou&apos;s 3 private baths cost ¥3,300 per 50 minutes, each with Mt Fuji in view,
            and La Vista Fujikawaguchiko has four you can use free whenever one is open. If a bath in the room
            matters more than the Fuji view, Hakone has more choice: our{" "}
            <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen</Link>{" "}
            guide lists nine stays there with an open-air bath in every room, among 15 by area and budget.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kawaguchikoFufu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Fufu rooms →
            </KlookLink>
            <KlookLink href={kawaguchikoKonansou.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Konansou rooms →
            </KlookLink>
            <KlookLink href={kawaguchikoLaVista.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check La Vista rooms →
            </KlookLink>
          </div>
        </section>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do I Get to Kawaguchiko From Tokyo?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The highway bus from Busta Shinjuku is the cheaper and quicker option on paper. The Fuji Excursion
            train costs more but avoids road traffic. Both need a reserved seat. The same Shinjuku bus stops at
            Fuji-Q Highland one stop before Kawaguchiko Station, so a night at the lake can follow a park day:
            entry is free and the pass prices are in our{" "}
            <Link href="/guides/attractions/fuji-q-highland-tickets">Fuji-Q Highland tickets</Link> guide.
            If the coasters come first, Fuji-Q&apos;s official Highland Resort Hotel &amp; Spa is connected to the
            park and lets guests in before opening; that guide compares it with a night at the lake and covers the
            Toku-Q Pack (bus plus Free Pass) from Shinjuku.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Time", "Adult fare (one way)", "Seats", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {TODAY_ISO}</strong> · Sources: https://bus.fujikyu.co.jp/highway/fujisan/shinjuku-kawaguchiko/,
            https://www.fujikyu-railway.jp/fujikaiyuu/. Fujikyu shows no effective date for the train fare.
            From the station, use the inn&apos;s shuttle: most pick up only if you call or book.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoMtFujiHighwayBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the Fuji highway bus →
            </KlookLink>
          </div>
        </section>

        {/* Season */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Season</span>
          <h2 className={styles.sectionTitle}>When Is Mt Fuji Most Visible?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            In winter. The town&apos;s tourism federation says the air is clear and Mt Fuji&apos;s outline is
            clearly visible then, while clouds sit on the summit in summer. No source promises a view on a
            given day, so two nights give you two mornings.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["When", "What the source says", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.when + row.says}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.says}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {OWN}</strong> · Sources: https://fujisan.ne.jp/feature/810/,
            https://fujisan.ne.jp/feature/44/, https://fujiyama-navi.jp/entries/kQL7y. No official count of
            days with a visible Mt Fuji is given here for the lake, so treat the season as a likelihood.
          </p>
        </section>

        {/* What to wear */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Winter stay</span>
          <h2 className={styles.sectionTitle}>What Should I Wear at Lake Kawaguchi in Winter?</h2>
          <p className={styles.bodyText}>
            A thick down jacket, gloves and shoes with grip. The town&apos;s tourism federation says winter nights
            often drop below −10°C and lakeside paths and viewpoints freeze, and that public transport is limited
            at night, so it suggests booking your inn&apos;s shuttle. Read {OWN}.
          </p>
        </section>

        {/* Booking */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far Ahead Should I Book a Kawaguchiko Ryokan?</h2>
          <p className={styles.bodyText}>
            As soon as your dates are fixed, and first for the Fuji-facing and private-bath rooms, which are the
            reason to stay. Fufu is all suites, and Asafuji lists 13 rooms on Klook, so neither has many to sell.
            No inn publishes a sell-out date, so treat this as planning advice rather than a rule. For the
            New Year and the Lunar New Year weekend of 6 February 2027, the booking pages of four inns in our{" "}
            <Link href="/guides/attractions/hakone-ryokan-private-onsen">Hakone ryokan with private onsen</Link>{" "}
            guide, read on 19 December, show how early rooms with a bath go.
          </p>
          <p className={styles.bodyText}>
            Read the cancellation terms before you pay, because they change with where you book. On their own
            sites, Asafuji charges 30% from 5 days before, 50% from 3 days, 80% the day before and 100% on the
            day; Mifujien 20% from 3 days and 30% from 2 days, up to 100% on the day; and Fufu 20% from 7 days,
            50% from 5 days and 80% from the day before. On Klook, the terms shown for your room apply. Klook&apos;s
            listings for Asafuji, Fufu and Kawaguchiko Hotel show a hot spring tax of ¥150 per person per night.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kawaguchikoFufu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check your dates at Fufu →
            </KlookLink>
            <KlookLink href={kawaguchikoAsafuji.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check your dates at Asafuji →
            </KlookLink>
          </div>
        </section>

        {/* Night vs day */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Night or day trip</span>
          <h2 className={styles.sectionTitle}>Should I Stay the Night or Visit Kawaguchiko for the Day?</h2>
          <p className={styles.bodyText}>
            Stay if the view is the point. A night gives you the evening and the next morning at the lake, while
            a day trip gives you one try at the mountain between the bus times. For the day-out version, see our{" "}
            <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo">Tokyo to Kawaguchiko day trip guide</Link> (bus,
            train or tour) and
            our <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo">Mt Fuji day tour guide</Link>. For
            what to do around the night, hour by hour — the ropeway and Oishi Park on Day 1, the Chureito Pagoda
            and Oshino Hakkai on Day 2 — see the{" "}
            <Link href="/guides/attractions/mt-fuji-2-day-itinerary">Mt Fuji 2-day itinerary</Link>. The{" "}
            <Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets">Mt. Fuji Panoramic Ropeway</Link> by the
            lake is ¥1,200 return for adults; it is closed 7–17 December 2026, and from December to February the last
            ride up is 16:20.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kawaguchikoYamanakakoBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kawaguchiko day bus tour →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Same trip"
          heading="What Should You Book Around a Night at Lake Kawaguchi?"
          intro="Once the room is settled, these cover the rest of the trip. Open a listing for the price on your dates."
          items={kawaguchikoRyokanTripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For the day before or after, the <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kawaguchiko Music Forest Museum</Link> is ¥1,800 for adults on weekdays (¥2,100 at weekends), 10:00–17:30.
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
          heading="Kawaguchiko Ryokan on Klook"
          intro="The eight inns from the table that Klook lists. Open one for the current price and the room types on your dates."
          tours={[kawaguchikoFufu, kawaguchikoAsafuji, kawaguchikoMifujien, kawaguchikoUbuya, kawaguchikoKonansou, kawaguchikoLaVista, kawaguchikoRoyalHotel, kawaguchikoHotel]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{guide.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book the room that faces the mountain</h2>
            <p className={styles.ctaBannerDesc}>
              Fuji-facing and private-bath rooms are limited at every inn. Check your dates first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kawaguchikoFufu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Fufu Kawaguchiko →
              </KlookLink>
              <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                All Fujikawaguchiko Hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
