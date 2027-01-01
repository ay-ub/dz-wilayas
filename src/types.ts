/** Supported languages for names. */
export type Locale = "ar" | "fr" | "en";

/** A name available in every supported language. */
export type LocalizedName = Readonly<Record<Locale, string>>;

/** Official two-digit wilaya code, from "01" (Adrar) to "69" (El Abiodh Sidi Cheikh). */
export type WilayaCode =
  | "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10"
  | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19" | "20"
  | "21" | "22" | "23" | "24" | "25" | "26" | "27" | "28" | "29" | "30"
  | "31" | "32" | "33" | "34" | "35" | "36" | "37" | "38" | "39" | "40"
  | "41" | "42" | "43" | "44" | "45" | "46" | "47" | "48" | "49" | "50"
  | "51" | "52" | "53" | "54" | "55" | "56" | "57" | "58" | "59" | "60"
  | "61" | "62" | "63" | "64" | "65" | "66" | "67" | "68" | "69";

/**
 * Anything accepted where a wilaya code is expected:
 * `"16"`, `"6"`, `16` or `6` all work.
 */
export type WilayaCodeInput = WilayaCode | string | number;

/** Geographic region a wilaya belongs to. */
export type Region =
  | "Nord"
  | "Nord-Est"
  | "Nord-Ouest"
  | "Est"
  | "Est-Centre"
  | "Ouest"
  | "Ouest-Centre"
  | "Centre"
  | "Centre-Sud"
  | "Sud"
  | "Sud-Est"
  | "Sud-Ouest";

/** An Algerian wilaya (province). */
export interface Wilaya {
  /** Official two-digit code, also used on vehicle plates. */
  readonly code: WilayaCode;
  /** Wilaya name in Arabic, French and English. */
  readonly name: LocalizedName;
  /** Name of the capital city in Arabic, French and English. */
  readonly capital: LocalizedName;
  /** Geographic region. New wilayas take the region of their parent wilaya. */
  readonly region: Region;
  /**
   * Postal code of the wilaya's main post office.
   * Not set for wilayas 59–69 until Algérie Poste assigns them.
   */
  readonly postalCode?: string;
  /** Code of the wilaya this one was split from (wilayas 49–69). */
  readonly parentCode?: WilayaCode;
  /** Other spellings of the name, also matched by name search. */
  readonly aliases?: readonly string[];
  /**
   * Returns the dairas of this wilaya, sorted by name.
   * Same as `getDairas(wilaya.code)`.
   * @example getWilaya(16)?.getDairas(); // the 13 dairas of Alger
   */
  getDairas(): readonly Daira[];
  /**
   * Returns the communes of this wilaya.
   * Same as `getCommunes({ wilaya: wilaya.code })`.
   */
  getCommunes(): readonly Commune[];
}

/**
 * Daira identifier: the wilaya code, a dash, then the daira's French name
 * in lowercase with accents and apostrophes removed and spaces as dashes.
 * @example "16-cheraga", "28-msila", "63-el-aricha"
 */
export type DairaId = `${WilayaCode}-${string}`;

/** A daira (district), the level between the wilaya and the commune. */
export interface Daira {
  /** Unique identifier, for example `"16-cheraga"`. */
  readonly id: DairaId;
  /** Code of the wilaya the daira belongs to. */
  readonly wilayaCode: WilayaCode;
  /** Daira name in Arabic, French and English (also the name of its seat). */
  readonly name: LocalizedName;
  /** Number of communes in the daira. */
  readonly communeCount: number;
  /** Other spellings of the name, also matched by name search. */
  readonly aliases?: readonly string[];
  /**
   * Returns the communes of this daira.
   * Same as `getCommunes({ daira: daira.id })`.
   * @example getDaira("16-cheraga")?.getCommunes(); // 5 communes
   */
  getCommunes(): readonly Commune[];
  /** Returns the wilaya this daira belongs to. */
  getWilaya(): Wilaya;
}

/**
 * Commune identifier: the wilaya code, a dash, then the commune's French name
 * in lowercase with accents and apostrophes removed and spaces as dashes.
 * @example "16-alger-centre", "31-misserghin"
 */
export type CommuneId = `${WilayaCode}-${string}`;

/** A commune (baladiya), the smallest administrative unit. */
export interface Commune {
  /** Unique identifier, for example `"16-alger-centre"`. */
  readonly id: CommuneId;
  /** Code of the wilaya the commune belongs to. */
  readonly wilayaCode: WilayaCode;
  /** Id of the daira the commune belongs to. */
  readonly dairaId: DairaId;
  /** Commune name in Arabic, French and English. */
  readonly name: LocalizedName;
  /**
   * Four-digit ONS code from the 48-wilaya nomenclature, for example `"1601"`.
   * Communes moved to newer wilayas keep their old code here.
   * Missing for 6 communes of the former El Bayadh wilaya.
   */
  readonly onsCode?: string;
  /** Other spellings of the name, also matched by name search. */
  readonly aliases?: readonly string[];
}

/**
 * A wilaya as stored in the data file, without its methods.
 * @internal
 */
export type WilayaRecord = Omit<Wilaya, "getDairas" | "getCommunes">;

/**
 * A daira as stored in the data file, without its methods.
 * @internal
 */
export type DairaRecord = Omit<Daira, "getCommunes" | "getWilaya">;

/**
 * Compact storage format of a commune in the data file:
 * `[id suffix, Arabic name, French name, ONS code (0 if unknown), aliases?]`.
 * @internal
 */
export type CommuneRow =
  | readonly [string, string, string, number]
  | readonly [string, string, string, number, readonly string[]];

/** Filters for {@link getCommunes}. */
export interface CommuneFilter {
  /** Only communes of this wilaya. */
  readonly wilaya?: WilayaCodeInput;
  /** Only communes of this daira. */
  readonly daira?: string;
}

/** Options for {@link findCommunesByName}. */
export interface FindCommunesOptions extends CommuneFilter {
  /** Restrict matching to one language. Defaults to all languages. */
  readonly locale?: Locale;
}

/** Options for {@link findDairasByName}. */
export interface FindDairasOptions {
  /** Only search in this wilaya. */
  readonly wilaya?: WilayaCodeInput;
  /** Restrict matching to one language. Defaults to all languages. */
  readonly locale?: Locale;
}

/** Options for {@link findWilayaByName}. */
export interface FindByNameOptions {
  /** Restrict matching to one language. Defaults to all languages. */
  readonly locale?: Locale;
}
