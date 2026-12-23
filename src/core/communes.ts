import { communeRows } from "../data/communes";
import { WilayaNotFoundError } from "../errors";
import type {
  Commune,
  CommuneFilter,
  CommuneId,
  DairaId,
  FindCommunesOptions,
  Locale,
  WilayaCode,
} from "../types";
import { normalizeName } from "../utils/normalize";
import { toWilayaCode } from "./wilayas";

const LOCALES: readonly Locale[] = ["ar", "fr", "en"];
const EMPTY: readonly Commune[] = Object.freeze([]);

interface CommuneIndexes {
  all: readonly Commune[];
  byId: Map<string, Commune>;
  byOns: Map<string, Commune>;
  byWilaya: Map<string, Commune[]>;
  byDaira: Map<string, Commune[]>;
  byName: Record<Locale, Map<string, Commune[]>>;
  byAlias: Map<string, Commune[]>;
}

// Rows are turned into objects and indexed on first use only.
let indexes: CommuneIndexes | undefined;

function push<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

function getIndexes(): CommuneIndexes {
  if (indexes) return indexes;
  const all: Commune[] = [];
  const built: CommuneIndexes = {
    all,
    byId: new Map(),
    byOns: new Map(),
    byWilaya: new Map(),
    byDaira: new Map(),
    byName: { ar: new Map(), fr: new Map(), en: new Map() },
    byAlias: new Map(),
  };

  for (const [dairaId, rows] of Object.entries(communeRows)) {
    const wilayaCode = dairaId.slice(0, 2) as WilayaCode;
    for (const [suffix, ar, fr, ons, aliases] of rows) {
      const commune: Commune = Object.freeze({
        id: `${wilayaCode}-${suffix}` as CommuneId,
        wilayaCode,
        dairaId: dairaId as DairaId,
        name: Object.freeze({ ar, fr, en: fr }),
        ...(ons ? { onsCode: String(ons).padStart(4, "0") } : {}),
        ...(aliases ? { aliases } : {}),
      });
      all.push(commune);
      built.byId.set(commune.id, commune);
      if (commune.onsCode) built.byOns.set(commune.onsCode, commune);
      push(built.byWilaya, wilayaCode, commune);
      push(built.byDaira, commune.dairaId, commune);
      for (const locale of LOCALES) {
        push(built.byName[locale], normalizeName(commune.name[locale]), commune);
      }
      for (const alias of aliases ?? []) {
        push(built.byAlias, normalizeName(alias), commune);
      }
    }
  }

  Object.freeze(all);
  indexes = built;
  return built;
}

function applyFilter(
  list: readonly Commune[],
  filter: CommuneFilter,
): readonly Commune[] {
  let result = list;
  if (filter.wilaya !== undefined) {
    const code = toWilayaCode(filter.wilaya);
    if (!code) return EMPTY;
    result = result.filter((c) => c.wilayaCode === code);
  }
  if (filter.daira !== undefined) {
    const daira = filter.daira.trim().toLowerCase();
    result = result.filter((c) => c.dairaId === daira);
  }
  return result;
}

/**
 * Returns all 1541 communes, or only those of a wilaya or a daira.
 * Returns an empty array when the filter matches nothing.
 *
 * @example
 * getCommunes().length;                     // 1541
 * getCommunes({ wilaya: 16 });              // the 57 communes of Alger
 * getCommunes({ daira: "16-sidi-mhamed" }); // 4 communes
 */
export function getCommunes(filter: CommuneFilter = {}): readonly Commune[] {
  const idx = getIndexes();
  if (filter.daira !== undefined) {
    const list = idx.byDaira.get(filter.daira.trim().toLowerCase()) ?? EMPTY;
    return filter.wilaya === undefined ? list : applyFilter(list, filter);
  }
  if (filter.wilaya !== undefined) {
    const code = toWilayaCode(filter.wilaya);
    return (code && idx.byWilaya.get(code)) || EMPTY;
  }
  return idx.all;
}

/** Finds a commune by id, for example `"16-alger-centre"`. Returns `undefined` if not found. */
export function getCommune(id: string): Commune | undefined {
  return getIndexes().byId.get(id.trim().toLowerCase());
}

/** Like {@link getCommune}, but throws {@link WilayaNotFoundError} if not found. */
export function getCommuneOrThrow(id: string): Commune {
  const commune = getCommune(id);
  if (!commune) {
    throw new WilayaNotFoundError(`Commune with id "${id}" not found`, id);
  }
  return commune;
}

/**
 * Finds a commune by its ONS code. Accepts `1601`, `"1601"` or `"101"` / `101`
 * (padded to four digits). Returns `undefined` if not found.
 */
export function getCommuneByOnsCode(code: string | number): Commune | undefined {
  const raw = typeof code === "number" ? String(code) : code.trim();
  if (!/^\d{3,4}$/.test(raw)) return undefined;
  return getIndexes().byOns.get(raw.padStart(4, "0"));
}

/**
 * Finds communes by name in Arabic, French or English.
 * Case, accents and Arabic letter variants are ignored, and
 * older spellings listed in `aliases` also match.
 *
 * Returns an array because some names exist in several wilayas
 * (for example "El Eulma" in Sétif and Annaba). Filter with `wilaya` or `daira`.
 */
export function findCommunesByName(
  name: string,
  options: FindCommunesOptions = {},
): readonly Commune[] {
  const key = normalizeName(name);
  if (!key) return EMPTY;

  const { byName, byAlias } = getIndexes();
  const locales = options.locale ? [options.locale] : LOCALES;
  const found = new Set<Commune>();
  for (const locale of locales) {
    for (const c of byName[locale].get(key) ?? []) found.add(c);
  }
  for (const c of byAlias.get(key) ?? []) found.add(c);

  return applyFilter([...found], options);
}
