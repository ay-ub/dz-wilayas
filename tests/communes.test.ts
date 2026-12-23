import { describe, expect, it } from "vitest";
import {
  WilayaNotFoundError,
  findCommunesByName,
  getCommune,
  getCommuneByOnsCode,
  getCommuneOrThrow,
  getCommunes,
  getDaira,
  getDairas,
  getWilaya,
  getWilayas,
} from "../src";

describe("commune data integrity", () => {
  const all = getCommunes();

  it("has 1541 communes with unique ids", () => {
    expect(all).toHaveLength(1541);
    expect(new Set(all.map((c) => c.id)).size).toBe(1541);
  });

  it("links every commune to an existing daira of the same wilaya", () => {
    for (const c of all) {
      const daira = getDaira(c.dairaId);
      expect(daira, c.id).toBeDefined();
      expect(daira?.wilayaCode).toBe(c.wilayaCode);
      expect(c.id.startsWith(`${c.wilayaCode}-`)).toBe(true);
      expect(c.id).toMatch(/^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("matches each daira's communeCount", () => {
    for (const d of getDairas()) {
      expect(getCommunes({ daira: d.id }), d.id).toHaveLength(d.communeCount);
    }
  });

  it("gives every wilaya communes", () => {
    for (const w of getWilayas()) {
      expect(getCommunes({ wilaya: w.code }).length).toBeGreaterThan(0);
    }
  });

  it("has names in every language, without curly apostrophes or 'Ain'", () => {
    for (const c of all) {
      expect(c.name.ar).toBeTruthy();
      expect(c.name.fr).toBeTruthy();
      expect(c.name.en).toBeTruthy();
      expect(c.name.fr).not.toMatch(/\bAin\b|’|\s{2}|[()]/);
      expect(c.name.ar).not.toMatch(/\s{2}|[()]/);
    }
  });

  it("has unique four-digit ONS codes", () => {
    const codes = all.flatMap((c) => (c.onsCode ? [c.onsCode] : []));
    expect(codes).toHaveLength(1535);
    expect(new Set(codes).size).toBe(codes.length);
    for (const code of codes) expect(code).toMatch(/^\d{4}$/);
  });

  it("has the capital of every wilaya as a commune", () => {
    for (const w of getWilayas()) {
      if (w.code === "16") continue; // Alger's capital commune is Alger-Centre
      const found = findCommunesByName(w.capital.fr, { wilaya: w.code });
      expect(found.length, w.capital.fr).toBe(1);
    }
  });
});

describe("getCommunes", () => {
  it("filters by wilaya in any code format", () => {
    expect(getCommunes({ wilaya: 16 })).toHaveLength(57);
    expect(getCommunes({ wilaya: "1" })).toEqual(getCommunes({ wilaya: "01" }));
  });

  it("filters by daira", () => {
    const names = getCommunes({ daira: "16-sidi-mhamed" }).map((c) => c.name.fr);
    expect(names).toEqual(["Alger-Centre", "El Madania", "El Mouradia", "Sidi M'Hamed"]);
  });

  it("combines wilaya and daira filters", () => {
    expect(getCommunes({ wilaya: 16, daira: "16-sidi-mhamed" })).toHaveLength(4);
    expect(getCommunes({ wilaya: 31, daira: "16-sidi-mhamed" })).toEqual([]);
  });

  it("returns an empty array for unknown filters", () => {
    expect(getCommunes({ wilaya: 99 })).toEqual([]);
    expect(getCommunes({ daira: "16-nowhere" })).toEqual([]);
  });

  it("puts communes of new wilayas in the new wilaya", () => {
    const boussaada = findCommunesByName("Bou Saâda")[0];
    expect(boussaada?.wilayaCode).toBe("68");
    expect(getWilaya(boussaada!.wilayaCode)?.parentCode).toBe("28");
    expect(getCommune("63-el-aricha")?.dairaId).toBe("63-el-aricha");
    expect(getCommune("13-sebdou")?.dairaId).toBe("13-sebdou");
  });
});

describe("getCommune / getCommuneByOnsCode", () => {
  it("finds by id", () => {
    expect(getCommune("16-alger-centre")?.name.ar).toBe("الجزائر الوسطى");
    expect(getCommune(" 16-ALGER-CENTRE ")?.onsCode).toBe("1601");
    expect(getCommune("16-nowhere")).toBeUndefined();
    expect(() => getCommuneOrThrow("16-nowhere")).toThrow(WilayaNotFoundError);
  });

  it("finds by ONS code, padded or not", () => {
    expect(getCommuneByOnsCode(1601)?.id).toBe("16-alger-centre");
    expect(getCommuneByOnsCode("0101")?.id).toBe("01-adrar");
    expect(getCommuneByOnsCode(101)?.id).toBe("01-adrar");
    expect(getCommuneByOnsCode("9999")).toBeUndefined();
    expect(getCommuneByOnsCode("abc")).toBeUndefined();
  });
});

describe("findCommunesByName", () => {
  it("matches accents, case and Arabic variants", () => {
    expect(findCommunesByName("misserghin")[0]?.id).toBe("31-misserghin");
    expect(findCommunesByName("بوسعادة")[0]?.id).toBe("68-bou-saada");
  });

  it("matches older spellings through aliases", () => {
    expect(findCommunesByName("Messerghin")[0]?.id).toBe("31-misserghin");
    expect(findCommunesByName("Ain Salah")[0]?.id).toBe("53-in-salah");
  });

  it("returns communes from every wilaya with that name", () => {
    const codes = findCommunesByName("El Eulma").map((c) => c.wilayaCode);
    expect(codes).toEqual(expect.arrayContaining(["19", "23"]));
    expect(findCommunesByName("El Eulma", { wilaya: 19 })).toHaveLength(1);
    expect(findCommunesByName("El Eulma", { wilaya: 99 })).toEqual([]);
  });

  it("respects the locale option and empty input", () => {
    expect(findCommunesByName("وهران", { locale: "fr" })).toEqual([]);
    expect(findCommunesByName("وهران", { locale: "ar" })[0]?.id).toBe("31-oran");
    expect(findCommunesByName("  ")).toEqual([]);
  });
});
