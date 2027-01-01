# dz-wilayas

**English** · [العربية](./README.ar.md) · [Français](./README.fr.md)

Fast, typed data and helpers for the 69 wilayas (provinces) of Algeria, with names in Arabic, French and English.

- Works in TypeScript and JavaScript (ESM `import` and CommonJS `require`)
- Full type definitions, including a `WilayaCode` type that autocompletes `"01"` to `"69"`
- 552 dairas (districts) linked to their wilaya
- 1541 communes linked to their daira and wilaya, with ONS codes
- Lookups use prebuilt indexes, so they don't scan the list
- Name search ignores case, accents and Arabic spelling variants (`Bejaia` = `Béjaïa`, `الاغواط` = `الأغواط`)
- No dependencies

## Installation

```bash
npm install dz-wilayas
# or
pnpm add dz-wilayas
# or
yarn add dz-wilayas
```

## Usage

### TypeScript / ES modules

```ts
import { getWilaya, findWilayaByName, type Wilaya } from "dz-wilayas";

const algiers = getWilaya(16);
console.log(algiers?.name.ar); // "الجزائر"
console.log(algiers?.name.fr); // "Alger"
console.log(algiers?.name.en); // "Algiers"

findWilayaByName("bejaia")?.code;  // "06"
findWilayaByName("الاغواط")?.code; // "03"
```

### JavaScript / CommonJS

```js
const { getWilaya, getWilayas } = require("dz-wilayas");

console.log(getWilayas().length); // 69
console.log(getWilaya("31").name.fr); // "Oran"
```

## The `Wilaya` object

```ts
{
  code: "16",
  name:    { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  capital: { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  region: "Nord",
  postalCode: "16000",
}
```

Wilayas created after 1984 also have `parentCode`, the wilaya they were split from. Some have `aliases`, other spellings that name search also matches:

```ts
{
  code: "65",
  name:    { ar: "عين وسارة", fr: "Aïn Ouessara", en: "Aïn Ouessara" },
  capital: { ar: "عين وسارة", fr: "Aïn Ouessara", en: "Aïn Ouessara" },
  region: "Centre-Sud",
  parentCode: "17",          // Djelfa
  aliases: ["Aïn Oussera"],
}
```

## The 69 wilayas

| Codes | Legal basis |
| --- | --- |
| 01–48 | 1984 territorial division (law 84-09) |
| 49–58 | Law 19-12 of 11 December 2019 |
| 59–69 | Law 26-06 of 4 April 2026 (Journal Officiel n° 25) and presidential decree 26-206 (Journal Officiel n° 40, June 2026) |

About wilayas 59–69:

- `postalCode` is not set yet, because Algérie Poste has not assigned their codes.
- `region` is the region of the parent wilaya.
- The new vehicle plate codes 59–69 take effect on 1 January 2027.

## API

### Wilayas

| Function | Returns | Description |
| --- | --- | --- |
| `getWilayas()` | `readonly Wilaya[]` | All 69 wilayas, ordered by code. |
| `getWilaya(code)` | `Wilaya \| undefined` | Finds by code. Accepts `16`, `"16"`, `6` or `"06"`. |
| `getWilayaOrThrow(code)` | `Wilaya` | Same as `getWilaya`, but throws `WilayaNotFoundError`. |
| `getParentWilaya(code)` | `Wilaya | undefined` | The wilaya this one was split from. `getParentWilaya(59)` returns Laghouat. |
| `getChildWilayas(code)` | `readonly Wilaya[]` | Wilayas split from this one. `getChildWilayas(17)` returns Aïn Ouessara and Messaad. |
| `findWilayaByName(name, options?)` | `Wilaya \| undefined` | Finds by name in any language. Set `options.locale` to `"ar"`, `"fr"` or `"en"` to search one language only. |
| `findWilayaByNameOrThrow(name, options?)` | `Wilaya` | Same as `findWilayaByName`, but throws `WilayaNotFoundError`. |

### Regions

| Function | Returns | Description |
| --- | --- | --- |
| `getRegions()` | `readonly Region[]` | Every region that has wilayas. |
| `getWilayasByRegion(region)` | `readonly Wilaya[]` | Wilayas in a region (case-insensitive). Returns `[]` if there are none. |

### Dairas

There are 552 dairas. Each one has an `id` made of the wilaya code and its French name, for example `"16-cheraga"`. Some also have `aliases`, older spellings that search still matches.

| Function | Returns | Description |
| --- | --- | --- |
| `getDairas(wilaya?)` | `readonly Daira[]` | All dairas, or only those of one wilaya. Returns `[]` for an unknown wilaya. |
| `getDaira(id)` | `Daira | undefined` | Finds a daira by id. |
| `getDairaOrThrow(id)` | `Daira` | Same as `getDaira`, but throws `WilayaNotFoundError`. |
| `findDairasByName(name, options?)` | `readonly Daira[]` | Finds dairas by name in any language. Returns an array because some names exist in several wilayas. Options: `wilaya` and `locale`. |

```ts
import { getDairas, getDaira, findDairasByName } from "dz-wilayas";

getDairas(16).length;          // 13
getDaira("16-cheraga");
// { id: "16-cheraga", wilayaCode: "16",
//   name: { ar: "الشراقة", fr: "Chéraga", en: "Chéraga" }, communeCount: 5 }

findDairasByName("Mansourah");                // Tlemcen, Bordj Bou Arreridj, Ghardaïa, El Meniaa
findDairasByName("Mansourah", { wilaya: 34 }); // Bordj Bou Arreridj only
```

### Going from a wilaya to its dairas and communes

Every wilaya and daira object has methods that return its children, so you don't need to pass codes or ids around:

| Method | Returns | Same as |
| --- | --- | --- |
| `wilaya.getDairas()` | `readonly Daira[]` | `getDairas(wilaya.code)` |
| `wilaya.getCommunes()` | `readonly Commune[]` | `getCommunes({ wilaya: wilaya.code })` |
| `daira.getCommunes()` | `readonly Commune[]` | `getCommunes({ daira: daira.id })` |
| `daira.getWilaya()` | `Wilaya` | `getWilaya(daira.wilayaCode)` |

```ts
import { getWilaya } from "dz-wilayas";

const alger = getWilaya(16);
const dairas = alger?.getDairas();          // the 13 dairas of Alger
const communes = dairas?.[0].getCommunes(); // the communes of the first daira

for (const daira of getWilaya(31)?.getDairas() ?? []) {
  console.log(daira.name.fr, daira.getCommunes().map((c) => c.name.fr));
}
```

The methods are not enumerable: `JSON.stringify`, `Object.keys` and `{ ...wilaya }` leave them out, so the objects still serialize as plain data.

### Communes

There are 1541 communes. Each one has an `id` made of the wilaya code and its French name, the `dairaId` and `wilayaCode` it belongs to, and its `onsCode`. The ONS code is the four-digit code from the 48-wilaya nomenclature: communes moved to newer wilayas keep their old code, and 6 communes of the former El Bayadh wilaya have none.

| Function | Returns | Description |
| --- | --- | --- |
| `getCommunes(filter?)` | `readonly Commune[]` | All communes, or only those of `{ wilaya }` and/or `{ daira }`. Returns `[]` when nothing matches. |
| `getCommune(id)` | `Commune \| undefined` | Finds a commune by id. |
| `getCommuneOrThrow(id)` | `Commune` | Same as `getCommune`, but throws `WilayaNotFoundError`. |
| `getCommuneByOnsCode(code)` | `Commune \| undefined` | Finds a commune by ONS code. Accepts `1601`, `"1601"` or `101`. |
| `findCommunesByName(name, options?)` | `readonly Commune[]` | Finds communes by name in any language, including older spellings. Options: `wilaya`, `daira` and `locale`. |

```ts
import { getCommunes, getCommune, getCommuneByOnsCode, findCommunesByName } from "dz-wilayas";

getCommunes({ wilaya: 16 }).length;    // 57
getCommunes({ daira: "16-sidi-mhamed" }); // Alger-Centre, El Madania, El Mouradia, Sidi M'Hamed
getCommune("16-alger-centre");
// { id: "16-alger-centre", wilayaCode: "16", dairaId: "16-sidi-mhamed",
//   name: { ar: "الجزائر الوسطى", fr: "Alger-Centre", en: "Alger-Centre" }, onsCode: "1601" }

getCommuneByOnsCode(3101);              // Oran
findCommunesByName("Messerghin");       // Misserghin (older spelling)
```

### Utilities

| Function | Returns | Description |
| --- | --- | --- |
| `isWilayaCode(value)` | `boolean` | Type guard: `true` for an existing two-digit code such as `"16"`. |
| `toWilayaCode(input)` | `WilayaCode \| undefined` | Converts `16` or `"6"` to `"16"` or `"06"`. |
| `normalizeName(text)` | `string` | The normalization used by name search. Useful for your own filtering. |

### Types

`Wilaya`, `Daira`, `Commune`, `CommuneId`, `CommuneFilter`, `FindCommunesOptions`, `DairaId`, `FindDairasOptions`, `WilayaCode`, `WilayaCodeInput`, `Region`, `Locale`, `LocalizedName`, `FindByNameOptions`.

### Errors

`WilayaNotFoundError` is thrown by the `...OrThrow` functions. Its `query` property holds the value that was looked up.

```ts
import { getWilayaOrThrow, WilayaNotFoundError } from "dz-wilayas";

try {
  getWilayaOrThrow(99);
} catch (error) {
  if (error instanceof WilayaNotFoundError) console.log(error.query); // 99
}
```

## Migrating from v1

v2 changes the shape of the wilaya object:

| v1 | v2 |
| --- | --- |
| `name` | `name.fr` |
| `ar_name` | `name.ar` |
| (none) | `name.en` |
| `capital` | `capital.fr` (also `capital.ar`, `capital.en`) |
| `codePostal` | `postalCode` |

The v1 functions still work but are deprecated, and they still throw when nothing matches:

| v1 (deprecated) | v2 replacement |
| --- | --- |
| `getAllWilayas()` | `getWilayas()` |
| `getWilayaByCode(code)` | `getWilaya(code)` or `getWilayaOrThrow(code)` |
| `getWilayaByName(name)` | `findWilayaByName(name, { locale: "fr" })` |
| `getWilayaByArName(name)` | `findWilayaByName(name, { locale: "ar" })` |
| `getWilayaByRegion(region)` | `getWilayasByRegion(region)` |

Also fixed in v2: `getWilayaByCode(16)` with a number used to throw. It now returns Alger.

## Development

```bash
pnpm install
pnpm test       # run tests
pnpm typecheck  # check types
pnpm build      # build dist/ (ESM, CJS and .d.ts)
pnpm check      # all of the above
```

## Data sources

The dairas come from [othmanus/algeria-cities](https://github.com/othmanus/algeria-cities) (58-wilaya division), moved to wilayas 59–69 using the commune lists of [MGhemri/DZ_cities_69_wilayas](https://github.com/MGhemri/DZ_cities_69_wilayas) and [islam-re/Algeria-wilayas](https://github.com/islam-re/Algeria-wilayas). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). Communes come from the same sources, with ONS codes from [dzcode-io/leblad](https://github.com/dzcode-io/leblad). French spellings and accents, and the dairas created since 2018 (Aïn Smara, Bordj Omar Driss, Debdeb), come from the French Wikipedia pages "Daïras de la wilaya de …". Older spellings are kept in `aliases`, so search still finds them.

If you find a mistake, please open an issue with the official source.

## License

MIT
