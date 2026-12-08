/**
 * The attraction price table (data/attraction-prices.json) read out in a translated edition.
 *
 * Added 2026-12-09 (task jtk-20261208-TR03) for the ko / zh-tw / zh-cn / th editions of
 * /guides/attractions/japan-attraction-ticket-prices, whose city tables print every record.
 *
 * data/attraction-prices-l10n/<locale>.json holds the translated wording of each record (name,
 * ticket, area, the price strings, child ages, booking note, hours, revision note, note, Klook
 * label), of the "unpriced" entries and of the single-ticket pages listed under each city.
 * data/attraction-prices-l10n/_source.json is the English those translations were made from.
 *
 * The English JSON stays the only source of figures. A translated field is used only while the
 * English field it was translated from is unchanged; once the monthly re-check edits a record,
 * that field prints the current English until the translation is redone. So a translated table
 * can fall behind in wording, but never in a price.
 */
import type { TranslatedLocale } from "./i18n";
import { pairFor, routeOf } from "./i18n";
import type { AttractionPrice, PriceGroup, UnpricedAttraction } from "./attraction-prices";
import source from "../data/attraction-prices-l10n/_source.json";
import ko from "../data/attraction-prices-l10n/ko.json";
import zhTw from "../data/attraction-prices-l10n/zh-tw.json";
import zhCn from "../data/attraction-prices-l10n/zh-cn.json";
import th from "../data/attraction-prices-l10n/th.json";

type RowText = {
  name: string;
  ticket: string;
  area: string;
  adult: string;
  child?: string;
  childAges?: string;
  atDoor?: string;
  bookingNote: string;
  hours?: string;
  revisedNote?: string;
  note?: string;
  klookLabel?: string;
  previousAdult?: string;
  source?: string;
};
type UnpricedText = { name: string; area: string; reason: string };
type PageText = { title: string; desc: string };
type Strings = {
  updatePolicy: string;
  groups: Record<PriceGroup, string>;
  rows: Record<string, RowText>;
  unpriced: Record<string, UnpricedText>;
  a35: Record<string, PageText>;
};

const SOURCE = source as unknown as Strings;
const BY_LOCALE: Record<TranslatedLocale, Strings> = {
  ko: ko as unknown as Strings,
  "zh-tw": zhTw as unknown as Strings,
  "zh-cn": zhCn as unknown as Strings,
  th: th as unknown as Strings,
};

/** The translation of `current` when it was made from exactly `current`; otherwise `current`. */
function pick(current: string | null | undefined, was: string | undefined, translated: string | undefined): string | undefined {
  if (current == null || current === "") return current ?? undefined;
  return was === current && translated ? translated : current;
}

/** A price record with its words in the edition's language; figures stay the English record's. */
export type LocalPrice = AttractionPrice & { localSource: string; previousAdultLocal: string | null };

export function localizePrice(p: AttractionPrice, locale: TranslatedLocale, previousAdult: string | null = null): LocalPrice {
  const was = SOURCE.rows[p.id];
  const tr = BY_LOCALE[locale].rows[p.id];
  const f = (key: keyof RowText, current: string | null | undefined) => pick(current, was?.[key], tr?.[key]);
  return {
    ...p,
    name: f("name", p.name)!,
    ticket: f("ticket", p.ticket)!,
    area: f("area", p.area)!,
    adult: f("adult", p.adult)!,
    child: f("child", p.child) ?? null,
    childAges: f("childAges", p.childAges) ?? null,
    ...(p.atDoor ? { atDoor: f("atDoor", p.atDoor) } : {}),
    bookingNote: f("bookingNote", p.bookingNote)!,
    hours: f("hours", p.hours) ?? null,
    revised: p.revised ? { ...p.revised, note: f("revisedNote", p.revised.note)! } : null,
    ...(p.note ? { note: f("note", p.note) } : {}),
    klook: p.klook ? { ...p.klook, label: f("klookLabel", p.klook.label)! } : null,
    localSource: (/\s/.test(p.source) ? f("source", p.source) : p.source) ?? p.source,
    previousAdultLocal: previousAdult ? pick(previousAdult, was?.previousAdult, tr?.previousAdult) ?? previousAdult : null,
  };
}

export function localizeUnpriced(u: UnpricedAttraction, locale: TranslatedLocale): UnpricedAttraction {
  const was = SOURCE.unpriced[u.id];
  const tr = BY_LOCALE[locale].unpriced[u.id];
  return {
    ...u,
    name: pick(u.name, was?.name, tr?.name)!,
    area: pick(u.area, was?.area, tr?.area)!,
    reason: pick(u.reason, was?.reason, tr?.reason)!,
  };
}

/** Title and one-line summary of a single-ticket page, in the edition's language. */
export function localPageText(href: string, title: string, desc: string, locale: TranslatedLocale): PageText {
  const was = SOURCE.a35[href];
  const tr = BY_LOCALE[locale].a35[href];
  return { title: pick(title, was?.title, tr?.title)!, desc: pick(desc, was?.desc, tr?.desc)! };
}

export function localGroupLabel(group: PriceGroup, english: string, locale: TranslatedLocale): string {
  return pick(english, SOURCE.groups[group], BY_LOCALE[locale].groups[group])!;
}

export function localUpdatePolicy(english: string, locale: TranslatedLocale): string {
  return pick(english, SOURCE.updatePolicy, BY_LOCALE[locale].updatePolicy)!;
}

/**
 * Where a link to an English guide should point in this edition: the same-language page when
 * the edition has it, the English page otherwise (and `english` says so, for the "(영어)" mark
 * and hrefLang="en").
 */
export function localGuide(enHref: string, locale: TranslatedLocale): { href: string; english: boolean } {
  const pair = pairFor(enHref);
  const local = pair ? routeOf(pair, locale) : null;
  return local ? { href: local, english: false } : { href: enHref, english: true };
}
