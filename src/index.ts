export {
  getWilayas,
  getWilaya,
  getWilayaOrThrow,
  findWilayaByName,
  findWilayaByNameOrThrow,
  getParentWilaya,
  getChildWilayas,
  isWilayaCode,
  toWilayaCode,
} from "./core/wilayas";
export { getRegions, getWilayasByRegion } from "./core/regions";
export {
  getDairas,
  getDaira,
  getDairaOrThrow,
  findDairasByName,
} from "./core/dairas";
export { dairas } from "./data/dairas";
export {
  getCommunes,
  getCommune,
  getCommuneOrThrow,
  getCommuneByOnsCode,
  findCommunesByName,
} from "./core/communes";
export { normalizeName } from "./utils/normalize";
export { WilayaNotFoundError } from "./errors";
export { wilayas } from "./data/wilayas";

export type {
  Commune,
  CommuneFilter,
  CommuneId,
  FindCommunesOptions,
  Daira,
  DairaId,
  FindDairasOptions,
  FindByNameOptions,
  Locale,
  LocalizedName,
  Region,
  Wilaya,
  WilayaCode,
  WilayaCodeInput,
} from "./types";

export {
  getAllWilayas,
  getWilayaByCode,
  getWilayaByName,
  getWilayaByArName,
  getWilayaByRegion,
} from "./legacy";
