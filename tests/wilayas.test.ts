import { describe, expect, it } from "vitest";
import {
  WilayaNotFoundError,
  findWilayaByName,
  findWilayaByNameOrThrow,
  getAllWilayas,
  getChildWilayas,
  getParentWilaya,
  getRegions,
  getWilaya,
  getWilayaByArName,
  getWilayaByCode,
  getWilayaByName,
  getWilayaByRegion,
  getWilayaOrThrow,
  getWilayas,
  getWilayasByRegion,
  isWilayaCode,
  normalizeName,
  toWilayaCode,
} from "../src";

describe("data integrity", () => {
  const all = getWilayas();

  it("has 69 wilayas with sequential codes", () => {
    expect(all).toHaveLength(69);
    all.forEach((w, i) => {
      expect(w.code).toBe(String(i + 1).padStart(2, "0"));
    });
  });

  it("has a name in every language", () => {
    for (const w of all) {
      expect(w.name.ar).toBeTruthy();
      expect(w.name.fr).toBeTruthy();
      expect(w.name.en).toBeTruthy();
    }
  });

  it("has postal codes for 01–58 only", () => {
    for (const w of all) {
      if (Number(w.code) <= 58) expect(w.postalCode).toBe(`${w.code}000`);
      else expect(w.postalCode).toBeUndefined();
    }
  });

  it("has a parent for every wilaya from 49, and only those", () => {
    for (const w of all) {
      if (Number(w.code) >= 49) {
        expect(w.parentCode).toBeDefined();
        expect(Number(w.parentCode)).toBeLessThanOrEqual(48);
      } else {
        expect(w.parentCode).toBeUndefined();
      }
    }
  });

  it("has unique normalized names and aliases", () => {
    const keys = all.flatMap((w) => [
      ...new Set([w.name.ar, w.name.fr, w.name.en].map(normalizeName)),
      ...(w.aliases ?? []).map(normalizeName),
    ]);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("wilayas 59–69 (law 26-06)", () => {
  it("are present with their parent wilaya", () => {
    expect(getWilaya(59)?.name.fr).toBe("Aflou");
    expect(getParentWilaya(59)?.name.fr).toBe("Laghouat");
    expect(getWilaya(69)?.name.ar).toBe("الأبيض سيدي الشيخ");
    expect(getParentWilaya("69")?.code).toBe("32");
  });

  it("lists child wilayas of a parent", () => {
    expect(getChildWilayas(17).map((w) => w.code)).toEqual(["65", "66"]);
    expect(getChildWilayas("01").map((w) => w.code)).toEqual(["49", "50"]);
    expect(getChildWilayas(16)).toEqual([]);
    expect(getParentWilaya(16)).toBeUndefined();
  });

  it("matches alternative spellings through aliases", () => {
    expect(findWilayaByName("Ain Oussera")?.code).toBe("65");
    expect(findWilayaByName("Ain Ouessara")?.code).toBe("65");
    expect(findWilayaByName("bousaada")?.code).toBe("68");
    expect(findWilayaByName("آفلو")?.code).toBe("59");
    expect(findWilayaByName("El Abiodh", { locale: "fr" })?.code).toBe("69");
  });
});

describe("getWilaya", () => {
  it("accepts numbers and strings, padded or not", () => {
    expect(getWilaya(16)?.name.fr).toBe("Alger");
    expect(getWilaya("16")?.name.en).toBe("Algiers");
    expect(getWilaya(6)?.code).toBe("06");
    expect(getWilaya("6")?.code).toBe("06");
    expect(getWilaya(" 06 ")?.code).toBe("06");
  });

  it("returns undefined for unknown codes", () => {
    expect(getWilaya(0)).toBeUndefined();
    expect(getWilaya(70)).toBeUndefined();
    expect(getWilaya("abc")).toBeUndefined();
    expect(getWilaya(1.5)).toBeUndefined();
    expect(getWilaya("")).toBeUndefined();
  });

  it("getWilayaOrThrow throws WilayaNotFoundError", () => {
    expect(() => getWilayaOrThrow(99)).toThrow(WilayaNotFoundError);
    expect(getWilayaOrThrow(31).name.fr).toBe("Oran");
  });
});

describe("findWilayaByName", () => {
  it("ignores case and accents", () => {
    expect(findWilayaByName("bejaia")?.code).toBe("06");
    expect(findWilayaByName("BÉJAÏA")?.code).toBe("06");
    expect(findWilayaByName("msila")?.code).toBe("28");
    expect(findWilayaByName("el m'ghair")?.code).toBe("57");
    expect(findWilayaByName("sidi-bel-abbes")?.code).toBe("22");
  });

  it("ignores Arabic letter variants and diacritics", () => {
    expect(findWilayaByName("الاغواط")?.code).toBe("03");
    expect(findWilayaByName("وَهْرَان")?.code).toBe("31");
    expect(findWilayaByName("ورقله")?.code).toBe("30");
  });

  it("matches English names", () => {
    expect(findWilayaByName("Algiers")?.code).toBe("16");
  });

  it("respects the locale option", () => {
    expect(findWilayaByName("Algiers", { locale: "fr" })).toBeUndefined();
    expect(findWilayaByName("Alger", { locale: "fr" })?.code).toBe("16");
  });

  it("returns undefined for unknown or empty names", () => {
    expect(findWilayaByName("Paris")).toBeUndefined();
    expect(findWilayaByName("   ")).toBeUndefined();
    expect(() => findWilayaByNameOrThrow("Paris")).toThrow(WilayaNotFoundError);
  });
});

describe("regions", () => {
  it("lists regions and filters case-insensitively", () => {
    expect(getRegions()).toContain("Sud");
    expect(getWilayasByRegion("sud").length).toBeGreaterThan(0);
    expect(getWilayasByRegion("Atlantis")).toEqual([]);
  });

  it("covers every wilaya exactly once", () => {
    const total = getRegions().reduce(
      (sum, r) => sum + getWilayasByRegion(r).length,
      0,
    );
    expect(total).toBe(69);
  });
});

describe("code helpers", () => {
  it("toWilayaCode and isWilayaCode", () => {
    expect(toWilayaCode(1)).toBe("01");
    expect(toWilayaCode("58")).toBe("58");
    expect(toWilayaCode(69)).toBe("69");
    expect(toWilayaCode(70)).toBeUndefined();
    expect(isWilayaCode("16")).toBe(true);
    expect(isWilayaCode("6")).toBe(false);
    expect(isWilayaCode(16)).toBe(false);
  });
});

describe("legacy v1 API", () => {
  it("still works and still throws", () => {
    expect(getAllWilayas()).toHaveLength(69);
    expect(getWilayaByCode("16").name.fr).toBe("Alger");
    expect(getWilayaByCode(16).name.fr).toBe("Alger");
    expect(getWilayaByName("oran").code).toBe("31");
    expect(getWilayaByArName("وهران").code).toBe("31");
    expect(getWilayaByRegion("Nord").length).toBeGreaterThan(0);
    expect(() => getWilayaByCode("99")).toThrow();
    expect(() => getWilayaByRegion("North")).toThrow();
  });
});
