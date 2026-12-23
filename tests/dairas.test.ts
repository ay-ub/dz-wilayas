import { describe, expect, it } from "vitest";
import {
  WilayaNotFoundError,
  findDairasByName,
  getDaira,
  getDairaOrThrow,
  getDairas,
  getWilaya,
  getWilayas,
} from "../src";

describe("daira data integrity", () => {
  const all = getDairas();

  it("covers all 1541 communes", () => {
    expect(all).toHaveLength(552);
    expect(all.reduce((sum, d) => sum + d.communeCount, 0)).toBe(1541);
  });

  it("gives every wilaya at least one daira", () => {
    for (const w of getWilayas()) {
      expect(getDairas(w.code).length).toBeGreaterThan(0);
    }
  });

  it("has unique ids prefixed by an existing wilaya code", () => {
    expect(new Set(all.map((d) => d.id)).size).toBe(all.length);
    for (const d of all) {
      expect(getWilaya(d.wilayaCode)).toBeDefined();
      expect(d.id.startsWith(`${d.wilayaCode}-`)).toBe(true);
      expect(d.id).toMatch(/^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(d.communeCount).toBeGreaterThan(0);
    }
  });

  it("has a name in every language", () => {
    for (const d of all) {
      expect(d.name.ar).toBeTruthy();
      expect(d.name.fr).toBeTruthy();
      expect(d.name.en).toBeTruthy();
    }
  });
});

describe("known daira counts", () => {
  it.each([
    ["16", 13], // Alger
    ["31", 9], // Oran
    ["20", 6], // Saïda
    ["17", 6], // Djelfa after 65 and 66 were split off
    ["28", 7], // M'Sila after 68 was split off
    ["68", 8], // Bou Saâda
    ["37", 1], // Tindouf
  ])("wilaya %s has %i dairas", (code, count) => {
    expect(getDairas(code)).toHaveLength(count);
  });

  it("moved dairas to the new wilayas", () => {
    expect(getDaira("65-ain-ouessara")?.wilayaCode).toBe("65");
    expect(getDaira("17-ain-oussera")).toBeUndefined();
    expect(getDaira("60-djezzar")?.name.ar).toBe("الجزار");
  });

  it("includes dairas created after 2018", () => {
    expect(getDaira("25-ain-smara")?.communeCount).toBe(1);
    expect(getDaira("25-el-khroub")?.communeCount).toBe(2);
    expect(getDairas(33).map((d) => d.id)).toEqual([
      "33-bordj-omar-driss",
      "33-debdeb",
      "33-illizi",
      "33-in-amenas",
    ]);
  });

  it("split Sebdou between Tlemcen and El Aricha", () => {
    expect(getDaira("13-sebdou")?.communeCount).toBe(1);
    expect(getDaira("63-el-aricha")?.communeCount).toBe(2);
  });
});

describe("getDairas / getDaira", () => {
  it("accepts any wilaya code format", () => {
    expect(getDairas(16)).toEqual(getDairas("16"));
    expect(getDairas(1)).toEqual(getDairas("01"));
  });

  it("returns an empty array for unknown wilayas", () => {
    expect(getDairas(99)).toEqual([]);
    expect(getDairas("abc")).toEqual([]);
  });

  it("finds by id, ignoring case and spaces", () => {
    expect(getDaira("16-cheraga")?.name.fr).toBe("Chéraga");
    expect(getDaira(" 16-CHERAGA ")?.name.ar).toBe("الشراقة");
    expect(getDaira("16-nowhere")).toBeUndefined();
  });

  it("getDairaOrThrow throws WilayaNotFoundError", () => {
    expect(() => getDairaOrThrow("99-x")).toThrow(WilayaNotFoundError);
    expect(getDairaOrThrow("31-arzew").wilayaCode).toBe("31");
  });
});

describe("findDairasByName", () => {
  it("matches French and Arabic names loosely", () => {
    expect(findDairasByName("cheraga").map((d) => d.id)).toEqual(["16-cheraga"]);
    expect(findDairasByName("الشراقة").map((d) => d.id)).toEqual(["16-cheraga"]);
    expect(findDairasByName("Ain Turk")[0]?.wilayaCode).toBe("31");
  });

  it("uses accented French names", () => {
    expect(getDaira("19-setif")?.name.fr).toBe("Sétif");
    expect(getDaira("06-bejaia")?.name.fr).toBe("Béjaïa");
    expect(getDaira("31-ain-el-turk")?.name.fr).toBe("Aïn El Turk");
    for (const d of getDairas()) {
      expect(d.name.fr).not.toMatch(/\bAin\b/);
      expect(d.name.fr).not.toContain("’");
    }
  });

  it("still finds dairas by their older spelling", () => {
    expect(findDairasByName("Marsa Ben Mehdi")[0]?.id).toBe("13-marsa-ben-mhidi");
    expect(findDairasByName("Larbaa Nath Iraten")[0]?.id).toBe(
      "15-larbaa-nath-irathen",
    );
    expect(findDairasByName("Ain Turk", { locale: "fr" })[0]?.id).toBe(
      "31-ain-el-turk",
    );
  });

  it("has aliases that differ from the name", () => {
    for (const d of getDairas()) {
      for (const alias of d.aliases ?? []) {
        expect(alias).not.toBe(d.name.fr);
      }
    }
  });

  it("returns every wilaya that has a daira with that name", () => {
    const codes = findDairasByName("Mansourah").map((d) => d.wilayaCode);
    expect(codes).toEqual(expect.arrayContaining(["13", "34", "47"]));
  });

  it("filters by wilaya and locale", () => {
    expect(findDairasByName("Mansourah", { wilaya: 34 })).toHaveLength(1);
    expect(findDairasByName("Mansourah", { wilaya: 16 })).toEqual([]);
    expect(findDairasByName("Mansourah", { wilaya: 99 })).toEqual([]);
    expect(findDairasByName("الشراقة", { locale: "fr" })).toEqual([]);
  });

  it("returns an empty array for empty input", () => {
    expect(findDairasByName("  ")).toEqual([]);
  });
});
