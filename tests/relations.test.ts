import { describe, expect, it } from "vitest";
import {
  dairas,
  getCommunes,
  getDaira,
  getDairas,
  getWilaya,
  getWilayaOrThrow,
  getWilayas,
  wilayas,
} from "../src";

describe("wilaya.getDairas / wilaya.getCommunes", () => {
  it("returns the dairas of the wilaya", () => {
    const alger = getWilayaOrThrow(16);
    expect(alger.getDairas()).toHaveLength(13);
    expect(alger.getDairas()).toBe(getDairas(16));
    expect(alger.getDairas().every((d) => d.wilayaCode === "16")).toBe(true);
  });

  it("returns the communes of the wilaya", () => {
    const alger = getWilayaOrThrow("16");
    expect(alger.getCommunes()).toHaveLength(57);
    expect(alger.getCommunes()).toBe(getCommunes({ wilaya: 16 }));
  });

  it("works for every wilaya", () => {
    for (const w of getWilayas()) {
      expect(w.getDairas().length).toBeGreaterThan(0);
      expect(w.getCommunes().length).toBe(
        w.getDairas().reduce((sum, d) => sum + d.communeCount, 0),
      );
    }
  });

  it("works when the method is destructured", () => {
    const { getDairas: dairasOfOran } = getWilayaOrThrow(31);
    expect(dairasOfOran()).toHaveLength(9);
  });
});

describe("daira.getCommunes / daira.getWilaya", () => {
  it("chains from a wilaya down to its communes", () => {
    const cheraga = getWilaya(16)
      ?.getDairas()
      .find((d) => d.id === "16-cheraga");
    expect(cheraga?.getCommunes().map((c) => c.id)).toEqual(
      getCommunes({ daira: "16-cheraga" }).map((c) => c.id),
    );
  });

  it("returns as many communes as communeCount", () => {
    for (const d of getDairas()) {
      const communes = d.getCommunes();
      expect(communes).toHaveLength(d.communeCount);
      expect(communes.every((c) => c.dairaId === d.id)).toBe(true);
    }
  });

  it("returns the parent wilaya", () => {
    expect(getDaira("31-arzew")?.getWilaya()).toBe(getWilaya(31));
  });
});

describe("objects with methods", () => {
  it("keeps methods out of JSON, keys and spreads", () => {
    const w = getWilayaOrThrow(16);
    expect(Object.keys(w)).not.toContain("getDairas");
    expect(JSON.parse(JSON.stringify(w))).toEqual({ ...w });
    expect("getDairas" in { ...w }).toBe(false);

    const d = getDaira("16-cheraga")!;
    expect(Object.keys(d)).not.toContain("getCommunes");
    expect(JSON.stringify(d)).not.toContain("getWilaya");
  });

  it("is frozen", () => {
    expect(Object.isFrozen(getWilayaOrThrow(16))).toBe(true);
    expect(Object.isFrozen(getDaira("16-cheraga"))).toBe(true);
  });

  it("exports the same objects in the wilayas and dairas arrays", () => {
    expect(wilayas[15]).toBe(getWilaya(16));
    expect(dairas).toBe(getDairas());
  });
});
