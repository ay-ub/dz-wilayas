import { dairas as dairaRecords } from "../data/dairas";
import { WilayaNotFoundError } from "../errors";
import type {
  Daira,
  FindDairasOptions,
  Locale,
  WilayaCodeInput,
} from "../types";
import { normalizeName } from "../utils/normalize";
import { withMethods } from "../utils/methods";
import { getCommunes } from "./communes";
import { getWilayaOrThrow, toWilayaCode } from "./wilayas";

const LOCALES: readonly Locale[] = ["ar", "fr", "en"];
const EMPTY: readonly Daira[] = Object.freeze([]);

/**
 * The dairas of Algeria, grouped by wilaya and sorted by name.
 * Each one has `getCommunes()` and `getWilaya()`.
 */
export const dairas: readonly Daira[] = Object.freeze(
  dairaRecords.map(
    (d): Daira =>
      withMethods(d, {
        getCommunes: () => getCommunes({ daira: d.id }),
        getWilaya: () => getWilayaOrThrow(d.wilayaCode),
      }),
  ),
);

interface DairaIndexes {
  byId: Map<string, Daira>;
  byWilaya: Map<string, Daira[]>;
  byName: Record<Locale, Map<string, Daira[]>>;
  byAlias: Map<string, Daira[]>;
}

// Built on first use, so apps that only use wilayas never pay for it.
let indexes: DairaIndexes | undefined;

function push<K, V>(map: Map<K, V[]>, key: K, value: V): void {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

function getIndexes(): DairaIndexes {
  if (indexes) return indexes;
  const built: DairaIndexes = {
    byId: new Map(),
    byWilaya: new Map(),
    byName: { ar: new Map(), fr: new Map(), en: new Map() },
    byAlias: new Map(),
  };
  for (const d of dairas) {
    built.byId.set(d.id, d);
    push(built.byWilaya, d.wilayaCode, d);
    for (const locale of LOCALES) {
      push(built.byName[locale], normalizeName(d.name[locale]), d);
    }
    for (const alias of d.aliases ?? []) {
      push(built.byAlias, normalizeName(alias), d);
    }
  }
  indexes = built;
  return built;
}

/**
 * Returns all dairas, or only those of one wilaya.
 * Returns an empty array for an unknown wilaya code.
 *
 * @example
 * getDairas().length; // 552
 * getDairas(16);      // the 13 dairas of Alger
 */
export function getDairas(wilaya?: WilayaCodeInput): readonly Daira[] {
  if (wilaya === undefined) return dairas;
  const code = toWilayaCode(wilaya);
  return (code && getIndexes().byWilaya.get(code)) || EMPTY;
}

/** Finds a daira by id, for example `"16-cheraga"`. Returns `undefined` if not found. */
export function getDaira(id: string): Daira | undefined {
  return getIndexes().byId.get(id.trim().toLowerCase());
}

/** Like {@link getDaira}, but throws {@link WilayaNotFoundError} if not found. */
export function getDairaOrThrow(id: string): Daira {
  const daira = getDaira(id);
  if (!daira) {
    throw new WilayaNotFoundError(`Daira with id "${id}" not found`, id);
  }
  return daira;
}

/**
 * Finds dairas by name in Arabic, French or English.
 * Case, accents and Arabic letter variants are ignored, and
 * older spellings listed in `aliases` also match.
 *
 * Returns an array because some names exist in several wilayas
 * (for example "Mansoura" in Tlemcen, Bordj Bou Arreridj and Ghardaïa).
 * Pass `options.wilaya` to search one wilaya only.
 */
export function findDairasByName(
  name: string,
  options: FindDairasOptions = {},
): readonly Daira[] {
  const key = normalizeName(name);
  if (!key) return EMPTY;

  const { byName, byAlias } = getIndexes();
  const locales = options.locale ? [options.locale] : LOCALES;
  const found = new Set<Daira>();
  for (const locale of locales) {
    for (const d of byName[locale].get(key) ?? []) found.add(d);
  }
  // Aliases are old or alternative spellings, matched in every language.
  for (const d of byAlias.get(key) ?? []) found.add(d);

  if (options.wilaya === undefined) return [...found];
  const code = toWilayaCode(options.wilaya);
  return code ? [...found].filter((d) => d.wilayaCode === code) : EMPTY;
}
