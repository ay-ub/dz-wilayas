# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [2.1.0] - 2027-01-01

### Added

- `wilaya.getDairas()` and `wilaya.getCommunes()`: read a wilaya's dairas and communes straight from the wilaya object.
- `daira.getCommunes()` and `daira.getWilaya()`: read a daira's communes and its wilaya straight from the daira object.

The methods are non-enumerable, so `JSON.stringify`, `Object.keys` and object spread still see plain data.

## [2.0.0] - 2026-12-27

A rewrite in TypeScript with the 2026 territorial division, dairas and communes.

### Breaking changes

- The wilaya object has a new shape:
  - `name` and `ar_name` are replaced by `name: { ar, fr, en }`.
  - `capital` is now `capital: { ar, fr, en }`.
  - `codePostal` is renamed to `postalCode`. It is optional, and not set for wilayas 59 to 69.
- The new lookup functions (`getWilaya`, `findWilayaByName`, `getWilayasByRegion`…) return `undefined` or `[]` when nothing matches, instead of throwing like the v1 functions. Use the `...OrThrow` variants to get an error.
- The package now requires Node.js 18 or later.

See "Migrating from v1" in the README.

### Added

- Wilayas 59 to 69 (law 26-06 of 4 April 2026), for 69 wilayas in total.
- `parentCode` on wilayas 49 to 69, with `getParentWilaya()` and `getChildWilayas()`.
- `aliases` on wilayas, dairas and communes: older or alternative spellings that name search also matches.
- 552 dairas: `getDairas()`, `getDaira()`, `getDairaOrThrow()`, `findDairasByName()`.
- 1541 communes with their daira and four-digit ONS code: `getCommunes()`, `getCommune()`, `getCommuneOrThrow()`, `getCommuneByOnsCode()`, `findCommunesByName()`.
- `getWilaya()`, `getWilayaOrThrow()`, `findWilayaByName()`, `findWilayaByNameOrThrow()`, `getWilayas()`, `getRegions()`.
- Name search that ignores case, accents and Arabic letter variants, with `normalizeName()` exported.
- `isWilayaCode()`, `toWilayaCode()` and the `WilayaNotFoundError` class.
- English names, and full TypeScript types including a `WilayaCode` literal type.
- ESM and CommonJS builds with type definitions for both.
- README in English, Arabic and French.

### Fixed

- `getWilayaByCode(16)` with a number threw an error. It now returns Alger.
- The README examples used the region `"North"`, which does not exist in the data.

### Deprecated

- `getAllWilayas`, `getWilayaByCode`, `getWilayaByName`, `getWilayaByArName` and `getWilayaByRegion`. They still work and still throw when nothing matches. They will be removed in the next major version.

## [1.0.2]

Last v1 release, published before this changelog existed.

[2.1.0]: https://github.com/ay-ub/dz-wilayas/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/ay-ub/dz-wilayas/compare/v1.0.2...v2.0.0
[1.0.2]: https://www.npmjs.com/package/dz-wilayas/v/1.0.2
