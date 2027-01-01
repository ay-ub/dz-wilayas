import { wilayas as wilayaRecords } from "../data/wilayas";
import { WilayaNotFoundError } from "../errors";
import type {
  FindByNameOptions,
  Locale,
  Wilaya,
  WilayaCode,
  WilayaCodeInput,
} from "../types";
import { normalizeName } from "../utils/normalize";
import { withMethods } from "../utils/methods";
import { getCommunes } from "./communes";
import { getDairas } from "./dairas";

const LOCALES: readonly Locale[] = ["ar", "fr", "en"];

/**
 * The 69 wilayas, ordered by code. Each one has `getDairas()` and
 * `getCommunes()` to read its dairas and communes directly.
 */
export const wilayas: readonly Wilaya[] = Object.freeze(
  wilayaRecords.map(
    (w): Wilaya =>
      withMethods(w, {
        getDairas: () => getDairas(w.code),
        getCommunes: () => getCommunes({ wilaya: w.code }),
      }),
  ),
);

// Indexes are built once at load time so every lookup is O(1).
const byCode = new Map<string, Wilaya>(wilayas.map((w) => [w.code, w]));

const byName: Record<Locale, Map<string, Wilaya>> = {
  ar: new Map(),
  fr: new Map(),
  en: new Map(),
};
// Aliases are matched in every language, after the official names.
const byAlias = new Map<string, Wilaya>();
const byParent = new Map<string, Wilaya[]>();
for (const w of wilayas) {
  for (const locale of LOCALES) {
    byName[locale].set(normalizeName(w.name[locale]), w);
  }
  for (const alias of w.aliases ?? []) {
    byAlias.set(normalizeName(alias), w);
  }
  if (w.parentCode) {
    const children = byParent.get(w.parentCode);
    if (children) children.push(w);
    else byParent.set(w.parentCode, [w]);
  }
}

/**
 * Converts `16`, `"16"`, `6` or `"6"` to a two-digit {@link WilayaCode}.
 * Returns `undefined` if the input is not a valid wilaya code.
 */
export function toWilayaCode(input: WilayaCodeInput): WilayaCode | undefined {
  const raw = typeof input === "number" ? String(input) : input.trim();
  if (!/^\d{1,2}$/.test(raw)) return undefined;
  const code = raw.padStart(2, "0");
  return byCode.has(code) ? (code as WilayaCode) : undefined;
}

/** Type guard: `true` if `value` is an existing two-digit wilaya code. */
export function isWilayaCode(value: unknown): value is WilayaCode {
  return typeof value === "string" && value.length === 2 && byCode.has(value);
}

/** Returns all 69 wilayas, ordered by code. */
export function getWilayas(): readonly Wilaya[] {
  return wilayas;
}

/**
 * Finds a wilaya by code. Accepts `16`, `"16"`, `6` or `"06"`.
 * Returns `undefined` if not found.
 */
export function getWilaya(code: WilayaCodeInput): Wilaya | undefined {
  const normalized = toWilayaCode(code);
  return normalized ? byCode.get(normalized) : undefined;
}

/** Like {@link getWilaya}, but throws {@link WilayaNotFoundError} if not found. */
export function getWilayaOrThrow(code: WilayaCodeInput): Wilaya {
  const wilaya = getWilaya(code);
  if (!wilaya) {
    throw new WilayaNotFoundError(`Wilaya with code "${code}" not found`, code);
  }
  return wilaya;
}

/**
 * Finds a wilaya by name in Arabic, French or English.
 * Case, accents and Arabic letter variants are ignored,
 * so `"bejaia"`, `"Béjaïa"` and `"بجاية"` all match.
 */
export function findWilayaByName(
  name: string,
  options: FindByNameOptions = {},
): Wilaya | undefined {
  const key = normalizeName(name);
  if (!key) return undefined;
  if (options.locale) {
    return byName[options.locale].get(key) ?? byAlias.get(key);
  }
  for (const locale of LOCALES) {
    const match = byName[locale].get(key);
    if (match) return match;
  }
  return byAlias.get(key);
}

/** Returns the wilaya that `code` was split from, or `undefined`. */
export function getParentWilaya(code: WilayaCodeInput): Wilaya | undefined {
  const parentCode = getWilaya(code)?.parentCode;
  return parentCode ? byCode.get(parentCode) : undefined;
}

/**
 * Returns the wilayas that were split from `code`.
 * For example, Djelfa (17) returns Aïn Ouessara (65) and Messaad (66).
 */
export function getChildWilayas(code: WilayaCodeInput): readonly Wilaya[] {
  const normalized = toWilayaCode(code);
  return (normalized && byParent.get(normalized)) || [];
}

/** Like {@link findWilayaByName}, but throws {@link WilayaNotFoundError} if not found. */
export function findWilayaByNameOrThrow(
  name: string,
  options?: FindByNameOptions,
): Wilaya {
  const wilaya = findWilayaByName(name, options);
  if (!wilaya) {
    throw new WilayaNotFoundError(`Wilaya with name "${name}" not found`, name);
  }
  return wilaya;
}
