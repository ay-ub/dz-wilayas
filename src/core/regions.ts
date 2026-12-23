import { wilayas } from "../data/wilayas";
import type { Region, Wilaya } from "../types";

const byRegion = new Map<string, Wilaya[]>();
for (const w of wilayas) {
  const key = w.region.toLowerCase();
  const list = byRegion.get(key);
  if (list) list.push(w);
  else byRegion.set(key, [w]);
}

const regions: readonly Region[] = [...new Set(wilayas.map((w) => w.region))];

/** Returns every region that has at least one wilaya. */
export function getRegions(): readonly Region[] {
  return regions;
}

/**
 * Returns the wilayas of a region (case-insensitive).
 * Returns an empty array if the region has no wilayas.
 */
export function getWilayasByRegion(region: Region | string): readonly Wilaya[] {
  return byRegion.get(region.toLowerCase()) ?? [];
}
