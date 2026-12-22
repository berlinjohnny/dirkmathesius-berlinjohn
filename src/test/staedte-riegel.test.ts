import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { portfolio } from "@/lib/portfolio";

/**
 * Riegel für den Städte-Ausbau (Johns Auftrag 21.12.2026, Plan: docs/staedte-ausbau.md).
 * Prüft die DATEN und den Seitenbau (scripts/staedte-daten.mjs) — ohne Generatorlauf,
 * damit der Test auch auf dem eingecheckten Fanpage-Stand von public/ funktioniert.
 */
const ROOT = join(__dirname, "..", "..");
const SITE = "https://www.dirkmathesius.de";
const mod: any = await import(/* @vite-ignore */ join(ROOT, "scripts", "staedte-daten.mjs"));
const alle = portfolio.flatMap((c) => c.images);
const bild = (datei: string) => {
  const b = alle.find((i) => i.src.endsWith("/" + datei) || i.src.endsWith("/ " + datei));
  if (!b) throw new Error("Bild fehlt im Portfolio: " + datei);
  return b;
};
const seiten: { file: string; title: string; desc: string; headLd: any[]; body: string }[] =
  mod.baueSeiten({ SITE, E: (x: unknown) => String(x ?? ""), bild });
const text = (h: string) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const stadt = (p: { file: string }) => mod.STAEDTE.find((s: any) => p.file === mod.dateiName(s.slug));

describe("Städte-Seiten: Daten und Aufbau", () => {
  it("baut 5 Stadtseiten, 2 Berlin-Seiten und die Übersicht", () => {
    expect(seiten.map((s) => s.file).sort()).toEqual([...mod.ALLE_DATEIEN].sort());
  });

  for (const p of seiten) {
    it(`${p.file}: Titel ≤ 60, Beschreibung ≤ 155`, () => {
      expect(p.title.length).toBeLessThanOrEqual(60);
      expect(p.desc.length).toBeLessThanOrEqual(155);
    });
    it(`${p.file}: keine Preise, keine Nummern, kein Formular`, () => {
      const t = text(p.body);
      expect(t, "kein €").not.toMatch(/€|\beuro\b/i);
      expect(t, "keine Telefonnummer").not.toMatch(/\+?\d[\d\s/()-]{7,}\d/);
      expect(p.body).not.toMatch(/<form|<input/i);
      expect(t, "keine ab-Preise").not.toMatch(/\bab\s+\d/i);
    });
    it(`${p.file}: Strukturierte Daten ohne erfundenen Standort`, () => {
      const ld = JSON.stringify(p.headLd);
      expect(ld).not.toMatch(/LocalBusiness/);
      expect(ld).not.toMatch(/aggregateRating|review/i);
    });
    it(`${p.file}: führt zum Kontakt (/info.html#kontakt) und nutzt Eigen-Domain-Links`, () => {
      expect(p.body).toMatch(/href="\/info\.html#kontakt"/);
      expect(p.body).not.toMatch(/href="https?:\/\/(?!www\.dirkmathesius\.de)/);
    });
  }

  for (const p of seiten.filter((x) => stadt(x))) {
    const s = stadt(p);
    it(`${p.file}: Johns Anreise-Satz steht wörtlich da`, () => {
      expect(text(p.body)).toContain(`Dirk arbeitet von Berlin aus und reist zu dir nach ${s.ort}. Die Anreise wird im Angebot individuell und pauschal berechnet.`);
    });
    it(`${p.file}: ehrlich — Dirk sitzt in Berlin, kein Studio/Standort in ${s.ort}`, () => {
      const t = text(p.body);
      expect(t).toContain("Nein, Dirk sitzt in Berlin");
      expect(t).not.toMatch(/unser(e|em)? (Büro|Studio|Standort)|vor Ort in \w+ ansässig/i);
      expect(JSON.stringify(p.headLd)).toContain('"addressLocality":"Berlin"');
    });
    it(`${p.file}: Bildunterschriften nennen den echten Ort — kein Stadt-Bild ohne Beleg`, () => {
      // Jede Bildzeile, die die Stadt nennt, muss ein Bild mit Stadtbezug in den Portfolio-Metadaten haben.
      for (const [datei, unterschrift] of s.bilder as [string, string][]) {
        const kern = s.ort.replace(/ am Main$/, "");
        if (!unterschrift.includes(kern)) continue;
        const b = bild(datei);
        const meta = `${b.alt} ${b.title ?? ""} ${b.caption ?? ""}`;
        const muster = kern === "München" ? "München(er)?" : kern === "Hamburg" ? "Hamburg(er)?" : kern;
        expect(meta, `${datei} behauptet ${s.ort}, die Metadaten nicht`).toMatch(new RegExp(muster, "i"));
      }
    });
    it(`${p.file}: Nachbarn und Übersicht sind verlinkt`, () => {
      expect(p.body).toContain('href="/einsatzorte.html"');
      for (const n of s.nachbarn) expect(p.body).toContain(`href="/${mod.dateiName(n)}"`);
    });
  }

  it("Eigenanteil: mindestens ein Drittel der Wörter steht in Sätzen, die es nur auf dieser Stadtseite gibt", () => {
    const norm = (t: string, ort: string, km: number) => t.split(ort).join("{S}").split(String(km)).join("{K}");
    const stadtseiten = seiten.filter((x) => stadt(x)).map((x) => ({ x, s: stadt(x), t: norm(text(x.body), stadt(x).ort, stadt(x).km) }));
    const sents = (t: string) => t.split(/(?<=[.!?])\s+/).filter((q) => q.length > 20);
    for (const a of stadtseiten) {
      const andere = new Set(stadtseiten.filter((b) => b !== a).flatMap((b) => sents(b.t)));
      const eigen = sents(a.t).filter((q) => !andere.has(q)).join(" ").split(/\s+/).length;
      const gesamt = a.t.split(/\s+/).length;
      expect(eigen / gesamt, `${a.x.file}: Eigenanteil ${(100 * eigen / gesamt).toFixed(0)} %`).toBeGreaterThan(1 / 3);
    }
  });

  it("jede Stadt bringt eigene Branchen, Messen und Bilder mit (keine Austauschseite)", () => {
    const keys = ["branchen", "anlaesse", "fit", "fitSchluss", "lead"];
    for (const k of keys) {
      const werte = mod.STAEDTE.map((s: any) => JSON.stringify(s[k]));
      expect(new Set(werte).size, k).toBe(mod.STAEDTE.length);
    }
    for (const s of mod.STAEDTE) expect(s.bilder.length).toBeGreaterThanOrEqual(4);
  });
});

describe("Städte-Seiten im Generator-Lauf (nur wenn lokal als official generiert)", () => {
  const f = join(ROOT, "public", "businessfotograf-hamburg.html");
  const official = existsSync(f);
  it.skipIf(!official)("Canonical auf www und in der Sitemap", () => {
    const sm = readFileSync(join(ROOT, "public", "sitemap.xml"), "utf8");
    for (const file of mod.ALLE_DATEIEN) {
      expect(readFileSync(join(ROOT, "public", file), "utf8")).toContain(`<link rel="canonical" href="${SITE}/${file}"`);
      expect(sm).toContain(`<loc>${SITE}/${file}</loc>`);
    }
  });
  it.skipIf(official)("Fanpage-Stand: keine Stadtseite in der Sitemap", () => {
    const sm = readFileSync(join(ROOT, "public", "sitemap.xml"), "utf8");
    for (const file of mod.ALLE_DATEIEN) expect(sm).not.toContain(file);
  });
});
