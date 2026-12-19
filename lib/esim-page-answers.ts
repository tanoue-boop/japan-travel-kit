import {
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  plansFor,
  priceFrom,
  pricesCheckedLabel,
  siteCheapestFrom,
  type EsimPlan,
  type EsimProviderId,
} from "./esim-prices";
import { SIMBYE_DISCOUNT_CODE } from "./simbye";

/**
 * The one-line conclusion at the top of each eSIM page, keyed by route.
 *
 * Kept together so the conclusions can be read side by side, and written from the price
 * data so no figure here goes stale. Each line answers the page's own question first and
 * then names the Simbye plan the button below sells. Rendered by EsimPageAnswer.
 */
const simbyeDeal = (plan: EsimPlan | null) =>
  plan
    ? `Simbye's ${plan.name} is ${formatUsd(plan.priceUsd)}, or ${formatUsd(plan.discountedUsd ?? plan.priceUsd)} with code ${SIMBYE_DISCOUNT_CODE}`
    : "Simbye has the lowest list prices compared here";

const price = (plan: EsimPlan | null) => (plan ? formatUsd(plan.priceUsd) : "—");
const week = (id: EsimProviderId) => cheapestUnlimited(id, 7);
/** "$9 for 5 GB over 7 days ($1.80 per GB)" — Airalo's fixed-data 7-day plan of exactly `gb`. */
const airaloWeekGb = (gb: number) => {
  const p = plansFor("airalo").find((x) => !x.unlimited && x.days === 7 && x.gb === gb);
  return p ? `${formatUsd(p.priceUsd)} for ${gb} GB over 7 days (${formatUsd(p.priceUsd / gb)} per GB)` : `priced by data size for ${gb} GB`;
};

const S1 = cheapestPlan("simbye");
const S5 = cheapestAtLeastGb("simbye", 5);
const S10 = cheapestAtLeastGb("simbye", 10);
const S20 = cheapestAtLeastGb("simbye", 20);
/** A 3-month study term: the cheapest Simbye plan valid 90+ days with 40 GB or more. */
const STUDENT_TERM =
  plansFor("simbye").find((p) => p.days >= 90 && (p.unlimited || (p.gb ?? 0) >= 40)) ?? null;
const S_UNL = week("simbye");
const fortnight = (id: EsimProviderId) => plansFor(id).find((p) => p.unlimited && p.days === 15) ?? cheapestUnlimited(id, 15);
const holaflyPlans = plansFor("holafly");
const holaflyMin = holaflyPlans[0] ?? null;
const holaflyMax = holaflyPlans[holaflyPlans.length - 1] ?? null;

export const esimPageAnswers: Record<string, string> = {
  "/guides/esim": `Most trips need one data eSIM bought before you fly. ${simbyeDeal(S10)}.`,
  "/guides/esim/airalo-japan-review": `Airalo is worth paying for if you want its app and support: ${price(cheapestAtLeastGb("airalo", 5))} for 5 GB over 7 days. On price alone, ${simbyeDeal(S5)}.`,
  "/guides/esim/airalo-vs-holafly-japan": `Airalo vs Holafly for Japan: Airalo's Japan eSIM is ${airaloWeekGb(5)} and ${airaloWeekGb(10)}, or ${price(week("airalo"))} for 7 days unlimited, while Holafly's Japan eSIM is ${price(week("holafly"))} for 7 days unlimited with only 1 GB of hotspot data a day. Airalo is the better fit for most trips; Holafly suits one phone that streams all day. Cheaper than both: ${simbyeDeal(S_UNL)}, with 2 GB a day at full speed, and Klook's Japan eSIM is the other low-cost option below.`,
  "/guides/esim/best-pocket-wifi-japan": `Rent a router if several devices will share it; the rentals are compared below. For one phone an eSIM is simpler and cheaper: ${simbyeDeal(S10)}.`,
  "/guides/esim/does-esim-work-in-japan": `Yes. A travel eSIM works in Japan if your phone supports eSIM and is carrier-unlocked. Once that is checked, ${simbyeDeal(S10)}.`,
  "/guides/esim/esim-go-japan-review": `eSIM Go is a good budget eSIM at ${price(cheapestAtLeastGb("esimgo", 10))} for 10 GB, and it sells the largest allowances here. For that same 10 GB, ${simbyeDeal(S10)}.`,
  // Nov 30 R06: opens with the price for 3 and 5 days and the networks in one sentence.
  "/guides/esim/holafly-japan-review": `Holafly's Japan eSIM is unlimited data on KDDI (au) and SoftBank, not NTT docomo, sold for any 1 to 90 days: $3.90 for 1 day, ${price(holaflyMin)} for ${holaflyMin?.days ?? 3}, ${price(week("holafly"))} for 7 (${week("holafly") ? formatUsd(week("holafly")!.priceUsd / 7) : "—"} a day), ${price(fortnight("holafly"))} for 15 and ${price(holaflyMax)} for ${holaflyMax?.days ?? 30} days (USD, Holafly's Japan page, checked 8 Dec 2026), with hotspot limited to 1 GB per day purchased (7 GB on a 7-day plan) and a Fair Usage Policy that can slow it for no more than one day. It suits one phone that streams all day and wants no daily full-speed threshold, not a tethered laptop, anyone who needs a Japanese phone number, or a budget trip: for the same 7 days of unlimited, ${simbyeDeal(S_UNL)}.`,
  // Nov 29 I01: "how to get an eSIM for Japan" — buy, install, switch on with data roaming.
  "/guides/esim/how-to-set-up-esim-japan": `To get an eSIM for Japan, buy it online before you fly, install it from the QR code on Wi-Fi at home (about 2 minutes), then turn the line on and switch on data roaming for it when you land (about 30 seconds). Your phone must take an eSIM (iPhone XS or later, Pixel 3a or later) and be carrier-unlocked (Apple, Google and Simbye's install guide, checked 29 Nov 2026). If you have not bought one yet, ${simbyeDeal(S10)}.`,
  // Nov 29 C01: the cheapest 14-day price leads (the plan named must last 14 days or more).
  // Dec 6 C01: the data need for 14 days leads, then the cheapest plan that lasts it.
  "/guides/esim/japan-esim-2-weeks": `A Japan eSIM for 2 weeks (14 days) needs about 4–9 GB, so a 10 GB plan valid for 14 days or more is enough for most trips. The cheapest one is ${S10 && S10.days >= 14 ? `Simbye's ${S10.name} at ${formatUsd(S10.priceUsd)}` : "Simbye's 10 GB plan"}, and the cheapest unlimited plan that lasts 14 days is ${price(cheapestUnlimited("simbye", 14))} on Simbye (checked ${pricesCheckedLabel()}). ${S10 && S10.discountedUsd ? `With code ${SIMBYE_DISCOUNT_CODE}, the 10 GB plan drops to ${formatUsd(S10.discountedUsd)}.` : `${simbyeDeal(S10)}.`}`,
  "/guides/esim/japan-esim-android": `Any unlocked Android with an EID under About phone can take a Japan eSIM, and no plan is Android-only. ${simbyeDeal(S10)}.`,
  "/guides/esim/japan-esim-data-plans": `Buy about 1 GB a day — 3 GB for 3 days, 7 GB for a week, 14 GB for two weeks — as a data-only plan, and unlimited only for video, tethering or remote work. ${simbyeDeal(S10)} (checked ${pricesCheckedLabel()}).`,
  "/guides/esim/japan-esim-family-group": `A family of four on a 10-day Japan trip needs about 5 GB per phone, and four Simbye ${S5?.name ?? "5 GB"} eSIMs cost ${S5 ? formatUsd(S5.priceUsd * 4) : "—"} in total. Sharing is cheaper: one ${S20?.name ?? "20 GB"} plan shared from a parent's phone hotspot is ${price(S20)}, or a rented Pocket WiFi covers everyone, but either only works while the family stays together, so share if you move as one group and buy an eSIM each if teenagers will head off on their own (prices checked ${pricesCheckedLabel()}). ${simbyeDeal(S5)} per person.`,
  "/guides/esim/japan-esim-iphone": `An unlocked iPhone XS or later takes a Japan eSIM, and no plan is iPhone-only. ${simbyeDeal(S10)}.`,
  "/guides/esim/japan-esim-students": `Students studying abroad in Japan for up to 3 months need a short-term travel eSIM, not a SIM contract — a stay longer than that on a residence card belongs on the monthly SIM in our Japan SIM card for students guide. A Japan eSIM for students on a study trip, exchange or language course of up to 3 months needs about 10–20 GB a month with campus WiFi: Simbye's 20 GB / 30 days is ${price(S20)} for one month, and its ${STUDENT_TERM?.name ?? "50 GB"} plan is ${price(STUDENT_TERM)} for a whole 3-month term (checked ${pricesCheckedLabel()}). Neither has a Japanese phone number — if you need one, Sakura Mobile's Voice + Data eSIM includes one, and a stay longer than 3 months on a residence card moves to its monthly Voice + Data SIM at ¥3,278 a month (tax incl., checked 17 Nov 2026). With code ${SIMBYE_DISCOUNT_CODE}, Simbye's ${S20?.name ?? "20 GB"} month is ${S20?.discountedUsd ? formatUsd(S20.discountedUsd) : price(S20)}.`,
  "/guides/esim/japan-home-internet-for-foreigners": `Fibre can take weeks to install, so sort out mobile data for the wait. ${simbyeDeal(S20)}.`,
  "/guides/esim/japan-phone-number-for-foreigners": `A tourist in Japan can get a 070/080/090 number on Sakura Mobile's prepaid Voice + Data travel eSIM, ¥10,340 for 7 days (tax incl.), after a passport check in person at a Narita, Haneda, Kansai or Fukuoka airport counter or its Shinjuku office. A resident with a residence card showing their address signs a monthly Voice + Data plan instead, from ¥2,980 (¥3,278 tax incl.) plus a ¥5,500 activation fee (both checked 14 Nov 2026). Travel data eSIMs include no number; for data alone, ${simbyeDeal(S20)}.`,
  "/guides/esim/japan-sim-card-for-students": `An international student in Japan needs a residence card showing a registered address and an international credit or debit card, not a Japanese bank account, to get a monthly SIM. Sakura Mobile's resident plans cost from ¥2,480 a month for data only, or ¥2,980 (¥3,278 tax incl.) with a 070/080/090 number, plus a ¥5,500 activation fee that students cut by ¥1,100 (checked 14 Nov 2026). For data on arrival, before that plan starts, ${simbyeDeal(S20)}.`,
  "/guides/esim/japan-sim-card-long-term-stay": `A long term SIM in Japan is a monthly plan: Sakura Mobile's Voice + Data SIM is ¥2,980 a month (¥3,278 with tax) with a Japanese number and a one-month minimum, and can be collected on a passport at its airport counters (sakuramobile.jp, 19 Dec 2026). For data on arrival, before that plan starts, ${simbyeDeal(S20)}.`,
  "/guides/esim/japan-sim-card-vs-esim-2026": `A Japan eSIM is the cheaper option, from ${siteCheapestFrom()} against ${priceFrom("sakura")} for the cheapest physical travel SIM compared here (prices checked ${pricesCheckedLabel()}). An eSIM installs from a QR code before you fly, while a SIM card is collected at an airport counter or delivered inside Japan. Data-only plans, eSIM or card, include no Japanese phone number; only a voice plan such as Sakura Mobile's Voice + Data adds one. ${simbyeDeal(S10)}.`,
  "/guides/esim/japan-sim-card-working-holiday": `Working holiday visitors should get a resident voice plan once they have an address, as below. For data on arrival, ${simbyeDeal(S20)}.`,
  // Dec 2 R06: the conclusion is per head for a week of unlimited data (the table below works it out).
  "/guides/esim/pocket-wifi-vs-esim-japan": `An eSIM suits one or two phones: nothing to collect, carry or return. A router pays off per person when four people share it. For a week of unlimited data, ${simbyeDeal(S_UNL)}.`,
  "/guides/esim/simbye-japan-review": `Simbye discount code: ${SIMBYE_DISCOUNT_CODE} — 15% off every eSIM plan (not phone numbers or wallet top-ups). ${simbyeDeal(S10)}, and the cheapest plan is ${price(S1)} for ${S1?.name ?? "1 GB"} (prices checked ${pricesCheckedLabel()}), the lowest list prices compared here. It runs on ${getProvider("simbye").network}, allows tethering, and is data only with no Japanese number. You install it from the emailed QR code or link over Wi-Fi before you fly, and the plan starts counting when it first connects in Japan.`,
};
