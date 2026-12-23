/**
 * v1 API, kept so existing code keeps working.
 * These functions throw when nothing matches, as they did in v1.
 * They will be removed in the next major version.
 */
import { getWilayasByRegion } from "./core/regions";
import {
  findWilayaByNameOrThrow,
  getWilayaOrThrow,
  getWilayas,
} from "./core/wilayas";
import { WilayaNotFoundError } from "./errors";
import type { Wilaya, WilayaCodeInput } from "./types";

/** @deprecated Use {@link getWilayas}. */
export const getAllWilayas = (): readonly Wilaya[] => getWilayas();

/** @deprecated Use `getWilaya` (returns `undefined`) or `getWilayaOrThrow`. */
export const getWilayaByCode = (code: WilayaCodeInput): Wilaya =>
  getWilayaOrThrow(code);

/** @deprecated Use `findWilayaByName(name, { locale: "fr" })`. */
export const getWilayaByName = (name: string): Wilaya =>
  findWilayaByNameOrThrow(name, { locale: "fr" });

/** @deprecated Use `findWilayaByName(name, { locale: "ar" })`. */
export const getWilayaByArName = (arName: string): Wilaya =>
  findWilayaByNameOrThrow(arName, { locale: "ar" });

/** @deprecated Use {@link getWilayasByRegion} (returns `[]` when empty). */
export const getWilayaByRegion = (region: string): readonly Wilaya[] => {
  const list = getWilayasByRegion(region);
  if (list.length === 0) {
    throw new WilayaNotFoundError(`No wilayas found in region ${region}`, region);
  }
  return list;
};
