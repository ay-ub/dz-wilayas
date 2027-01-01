// Checks the built package from plain JavaScript (ESM and CommonJS).
// Runs only after `pnpm build`.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const esmPath = fileURLToPath(new URL("../dist/index.js", import.meta.url));
const cjsPath = fileURLToPath(new URL("../dist/index.cjs", import.meta.url));

describe.skipIf(!existsSync(esmPath) || !existsSync(cjsPath))("dist", () => {
  it("works with require()", () => {
    const require = createRequire(import.meta.url);
    const lib = require(cjsPath);
    expect(lib.getWilaya(16).name.fr).toBe("Alger");
    expect(lib.getWilayaByCode("31").name.fr).toBe("Oran");
  });

  it("works with import", async () => {
    const lib = await import(esmPath);
    expect(lib.getWilaya("6").name.fr).toBe("Béjaïa");
    expect(lib.findWilayaByName("الاغواط").code).toBe("03");
  });

  it("chains wilaya → dairas → communes", async () => {
    const lib = await import(esmPath);
    const daira = lib.getWilaya(16).getDairas()[0];
    expect(daira.wilayaCode).toBe("16");
    expect(daira.getCommunes()).toHaveLength(daira.communeCount);
  });
});
