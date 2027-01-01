# dz-wilayas

[English](./README.md) · [العربية](./README.ar.md) · **Français**

Données et fonctions rapides et typées pour les 69 wilayas d'Algérie, avec les noms en arabe, en français et en anglais.

- Fonctionne en TypeScript et en JavaScript (`import` ESM et `require` CommonJS)
- Types complets, dont un type `WilayaCode` qui propose l'autocomplétion de `"01"` à `"69"`
- 552 daïras rattachées à leur wilaya
- 1541 communes rattachées à leur daïra et à leur wilaya, avec les codes ONS
- Les recherches passent par des index construits à l'avance, sans parcourir la liste
- La recherche par nom ignore la casse, les accents et les variantes d'écriture arabe (`Bejaia` = `Béjaïa`, `الاغواط` = `الأغواط`)
- Aucune dépendance

## Installation

```bash
npm install dz-wilayas
# ou
pnpm add dz-wilayas
# ou
yarn add dz-wilayas
```

## Utilisation

### TypeScript / modules ES

```ts
import { getWilaya, findWilayaByName, type Wilaya } from "dz-wilayas";

const alger = getWilaya(16);
console.log(alger?.name.ar); // "الجزائر"
console.log(alger?.name.fr); // "Alger"
console.log(alger?.name.en); // "Algiers"

findWilayaByName("bejaia")?.code;      // "06"
findWilayaByName("Sidi Bel Abbes")?.code; // "22"
```

### JavaScript / CommonJS

```js
const { getWilaya, getWilayas } = require("dz-wilayas");

console.log(getWilayas().length); // 69
console.log(getWilaya("31").name.fr); // "Oran"
```

## L'objet `Wilaya`

```ts
{
  code: "16",
  name:    { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  capital: { ar: "الجزائر", fr: "Alger", en: "Algiers" },
  region: "Nord",
  postalCode: "16000",
}
```

Les wilayas créées après 1984 ont aussi `parentCode`, la wilaya dont elles sont issues. Certaines ont des `aliases`, d'autres orthographes que la recherche par nom reconnaît aussi :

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

## Les 69 wilayas

| Codes | Base légale |
| --- | --- |
| 01–48 | Découpage territorial de 1984 (loi 84-09) |
| 49–58 | Loi 19-12 du 11 décembre 2019 |
| 59–69 | Loi 26-06 du 4 avril 2026 (Journal Officiel n° 25) et décret présidentiel 26-206 (Journal Officiel n° 40, juin 2026) |

Pour les wilayas 59 à 69 :

- `postalCode` n'est pas encore renseigné, car Algérie Poste n'a pas encore attribué leurs codes.
- `region` est celle de la wilaya d'origine.
- Les nouveaux codes d'immatriculation 59 à 69 entrent en vigueur le 1er janvier 2027.

## API

### Wilayas

| Fonction | Retourne | Description |
| --- | --- | --- |
| `getWilayas()` | `readonly Wilaya[]` | Les 69 wilayas, triées par code. |
| `getWilaya(code)` | `Wilaya \| undefined` | Recherche par code. Accepte `16`, `"16"`, `6` ou `"06"`. |
| `getWilayaOrThrow(code)` | `Wilaya` | Comme `getWilaya`, mais lève `WilayaNotFoundError`. |
| `getParentWilaya(code)` | `Wilaya | undefined` | La wilaya d'origine. `getParentWilaya(59)` retourne Laghouat. |
| `getChildWilayas(code)` | `readonly Wilaya[]` | Les wilayas issues de celle-ci. `getChildWilayas(17)` retourne Aïn Ouessara et Messaad. |
| `findWilayaByName(name, options?)` | `Wilaya \| undefined` | Recherche par nom dans toutes les langues. Mettez `options.locale` à `"ar"`, `"fr"` ou `"en"` pour une seule langue. |
| `findWilayaByNameOrThrow(name, options?)` | `Wilaya` | Comme `findWilayaByName`, mais lève `WilayaNotFoundError`. |

### Régions

| Fonction | Retourne | Description |
| --- | --- | --- |
| `getRegions()` | `readonly Region[]` | Toutes les régions qui contiennent des wilayas. |
| `getWilayasByRegion(region)` | `readonly Wilaya[]` | Les wilayas d'une région (insensible à la casse). Retourne `[]` s'il n'y en a aucune. |

### Daïras

Il y a 552 daïras. Chacune a un `id` formé du code de la wilaya et de son nom en français, par exemple `"16-cheraga"`. Certaines ont aussi des `aliases`, d'anciennes graphies que la recherche reconnaît toujours.

| Fonction | Retourne | Description |
| --- | --- | --- |
| `getDairas(wilaya?)` | `readonly Daira[]` | Toutes les daïras, ou celles d'une wilaya. Retourne `[]` pour une wilaya inconnue. |
| `getDaira(id)` | `Daira | undefined` | Recherche une daïra par id. |
| `getDairaOrThrow(id)` | `Daira` | Comme `getDaira`, mais lève `WilayaNotFoundError`. |
| `findDairasByName(name, options?)` | `readonly Daira[]` | Recherche par nom dans toutes les langues. Retourne un tableau car certains noms existent dans plusieurs wilayas. Options : `wilaya` et `locale`. |

```ts
import { getDairas, getDaira, findDairasByName } from "dz-wilayas";

getDairas(16).length;          // 13
getDaira("16-cheraga");
// { id: "16-cheraga", wilayaCode: "16",
//   name: { ar: "الشراقة", fr: "Chéraga", en: "Chéraga" }, communeCount: 5 }

findDairasByName("Mansourah");                // Tlemcen, Bordj Bou Arreridj, Ghardaïa, El Meniaa
findDairasByName("Mansourah", { wilaya: 34 }); // Bordj Bou Arreridj seulement
```

### D'une wilaya à ses daïras et communes

Chaque objet wilaya et daïra a des méthodes qui renvoient ce qu'il contient, sans avoir à passer de code ou d'id :

| Méthode | Renvoie | Équivaut à |
| --- | --- | --- |
| `wilaya.getDairas()` | `readonly Daira[]` | `getDairas(wilaya.code)` |
| `wilaya.getCommunes()` | `readonly Commune[]` | `getCommunes({ wilaya: wilaya.code })` |
| `daira.getCommunes()` | `readonly Commune[]` | `getCommunes({ daira: daira.id })` |
| `daira.getWilaya()` | `Wilaya` | `getWilaya(daira.wilayaCode)` |

```ts
import { getWilaya } from "dz-wilayas";

const alger = getWilaya(16);
const dairas = alger?.getDairas();          // les 13 daïras d'Alger
const communes = dairas?.[0].getCommunes(); // les communes de la première daïra

for (const daira of getWilaya(31)?.getDairas() ?? []) {
  console.log(daira.name.fr, daira.getCommunes().map((c) => c.name.fr));
}
```

Les méthodes ne sont pas énumérables : `JSON.stringify`, `Object.keys` et `{ ...wilaya }` les ignorent, les objets restent donc des données simples.

### Communes

Il y a 1541 communes. Chacune a un `id` formé du code de la wilaya et de son nom en français, le `dairaId` et le `wilayaCode` auxquels elle appartient, et son `onsCode`. Le code ONS est le code à quatre chiffres de la nomenclature à 48 wilayas : les communes rattachées à de nouvelles wilayas gardent leur ancien code, et 6 communes de l'ancienne wilaya d'El Bayadh n'en ont pas.

| Fonction | Retourne | Description |
| --- | --- | --- |
| `getCommunes(filter?)` | `readonly Commune[]` | Toutes les communes, ou celles de `{ wilaya }` et/ou `{ daira }`. Retourne `[]` si rien ne correspond. |
| `getCommune(id)` | `Commune \| undefined` | Recherche une commune par id. |
| `getCommuneOrThrow(id)` | `Commune` | Comme `getCommune`, mais lève `WilayaNotFoundError`. |
| `getCommuneByOnsCode(code)` | `Commune \| undefined` | Recherche une commune par code ONS. Accepte `1601`, `"1601"` ou `101`. |
| `findCommunesByName(name, options?)` | `readonly Commune[]` | Recherche par nom dans toutes les langues, y compris les anciennes graphies. Options : `wilaya`, `daira` et `locale`. |

```ts
import { getCommunes, getCommune, getCommuneByOnsCode, findCommunesByName } from "dz-wilayas";

getCommunes({ wilaya: 16 }).length;    // 57
getCommunes({ daira: "16-sidi-mhamed" }); // Alger-Centre, El Madania, El Mouradia, Sidi M'Hamed
getCommune("16-alger-centre");
// { id: "16-alger-centre", wilayaCode: "16", dairaId: "16-sidi-mhamed",
//   name: { ar: "الجزائر الوسطى", fr: "Alger-Centre", en: "Alger-Centre" }, onsCode: "1601" }

getCommuneByOnsCode(3101);              // Oran
findCommunesByName("Messerghin");       // Misserghin (ancienne graphie)
```

### Utilitaires

| Fonction | Retourne | Description |
| --- | --- | --- |
| `isWilayaCode(value)` | `boolean` | Type guard : `true` pour un code existant à deux chiffres comme `"16"`. |
| `toWilayaCode(input)` | `WilayaCode \| undefined` | Convertit `16` ou `"6"` en `"16"` ou `"06"`. |
| `normalizeName(text)` | `string` | La normalisation utilisée par la recherche par nom, utile pour vos propres filtres. |

### Types

`Wilaya`, `Daira`, `Commune`, `CommuneId`, `CommuneFilter`, `FindCommunesOptions`, `DairaId`, `FindDairasOptions`, `WilayaCode`, `WilayaCodeInput`, `Region`, `Locale`, `LocalizedName`, `FindByNameOptions`.

### Erreurs

Les fonctions `...OrThrow` lèvent `WilayaNotFoundError`. Sa propriété `query` contient la valeur recherchée.

```ts
import { getWilayaOrThrow, WilayaNotFoundError } from "dz-wilayas";

try {
  getWilayaOrThrow(99);
} catch (error) {
  if (error instanceof WilayaNotFoundError) console.log(error.query); // 99
}
```

## Migration depuis la v1

La v2 change la forme de l'objet wilaya :

| v1 | v2 |
| --- | --- |
| `name` | `name.fr` |
| `ar_name` | `name.ar` |
| (absent) | `name.en` |
| `capital` | `capital.fr` (aussi `capital.ar`, `capital.en`) |
| `codePostal` | `postalCode` |

Les fonctions de la v1 marchent toujours mais sont dépréciées, et elles lèvent toujours une erreur quand rien ne correspond :

| v1 (dépréciée) | Remplacement v2 |
| --- | --- |
| `getAllWilayas()` | `getWilayas()` |
| `getWilayaByCode(code)` | `getWilaya(code)` ou `getWilayaOrThrow(code)` |
| `getWilayaByName(name)` | `findWilayaByName(name, { locale: "fr" })` |
| `getWilayaByArName(name)` | `findWilayaByName(name, { locale: "ar" })` |
| `getWilayaByRegion(region)` | `getWilayasByRegion(region)` |

Corrigé aussi en v2 : `getWilayaByCode(16)` avec un nombre levait une erreur. Elle retourne maintenant Alger.

## Développement

```bash
pnpm install
pnpm test       # lancer les tests
pnpm typecheck  # vérifier les types
pnpm build      # construire dist/ (ESM, CJS et .d.ts)
pnpm check      # tout ce qui précède
```

## Sources des données

Les daïras proviennent de [othmanus/algeria-cities](https://github.com/othmanus/algeria-cities) (découpage à 58 wilayas), puis ont été rattachées aux wilayas 59 à 69 d'après les listes de communes de [MGhemri/DZ_cities_69_wilayas](https://github.com/MGhemri/DZ_cities_69_wilayas) et [islam-re/Algeria-wilayas](https://github.com/islam-re/Algeria-wilayas). Voir [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). Les communes viennent des mêmes sources, avec les codes ONS de [dzcode-io/leblad](https://github.com/dzcode-io/leblad). Les graphies françaises et les accents, ainsi que les daïras créées depuis 2018 (Aïn Smara, Bordj Omar Driss, Debdeb), viennent des pages Wikipédia « Daïras de la wilaya de … ». Les anciennes graphies sont gardées dans `aliases`, et la recherche les trouve toujours.

Si vous trouvez une erreur, ouvrez une issue avec la source officielle.

## Licence

MIT
