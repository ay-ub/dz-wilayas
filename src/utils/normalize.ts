// Arabic diacritics (tashkeel), superscript alef and tatweel.
const ARABIC_MARKS = /[ً-ٰٟـ]/g;
// Latin combining accents left over after NFD decomposition.
const LATIN_MARKS = /[̀-ͯ]/g;
const APOSTROPHES = /['’‘`´]/g;
const SEPARATORS = /[\s\-_.]+/g;

const ARABIC_LETTERS: Readonly<Record<string, string>> = {
  "أ": "ا",
  "إ": "ا",
  "آ": "ا",
  "ٱ": "ا",
  "ة": "ه",
  "ى": "ي",
  "ؤ": "و",
  "ئ": "ي",
};
const ARABIC_LETTERS_RE = /[أإآٱةىؤئ]/g;

/**
 * Normalizes a name so that spelling variants compare equal.
 *
 * - Latin: lowercased, accents removed (`Béjaïa` → `bejaia`),
 *   apostrophes dropped (`M'Sila` → `msila`), hyphens become spaces.
 * - Arabic: diacritics and tatweel removed, letter variants unified
 *   (`أ إ آ` → `ا`, `ة` → `ه`, `ى` → `ي`).
 *
 * @example
 * normalizeName("Béjaïa") === normalizeName("bejaia"); // true
 * normalizeName("الأغواط") === normalizeName("الاغواط"); // true
 */
export function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(LATIN_MARKS, "")
    .replace(ARABIC_MARKS, "")
    .replace(ARABIC_LETTERS_RE, (ch) => ARABIC_LETTERS[ch] ?? ch)
    .replace(APOSTROPHES, "")
    .replace(SEPARATORS, " ")
    .trim()
    .toLowerCase();
}
