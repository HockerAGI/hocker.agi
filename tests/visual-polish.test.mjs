import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const hero = read("src/components/editorial/home-hero.tsx");
const products = read("src/components/products/product-gallery.tsx");
const home = read("src/app/page.tsx");
const company = read("src/app/empresa/page.tsx");
const cases = read("src/app/casos/page.tsx");
const styles = read("src/design-system/visual-polish.css");
const status = read("src/lib/public-status.ts");

test("hero preserves official branding while identifying services and direct contact", () => {
  assert.match(hero, /Ideas que funcionan/);
  assert.match(hero, /Diseñamos campañas de marketing, desarrollamos software/);
  assert.match(hero, /href="\/contacto"/);
  assert.match(hero, /href="#objetivos"/);
  assert.match(hero, /eventName="hero_solution_click"/);
  assert.match(hero, /eventName="contact_started"/);
});

test("product stages remain honest, localized, and distinct from services", () => {
  assert.match(home, /Productos propios\. Evolución transparente\./);
  assert.match(products, /publicReadiness\(/);
  assert.match(products, /publicStatusLabel\(/);
  assert.match(products, /product-feature/);
  assert.match(products, /product-compact-grid/);
  for (const name of ["VERIFIED", "DOCUMENTED", "IN_PROGRESS", "TARGET"]) {
    assert.ok(status.includes('case "' + name + '"'));
  }
  assert.match(status, /En desarrollo/);
});

test("cases present real documented contributions without fabricating media or KPIs", () => {
  assert.match(cases, /item\.contribution\.slice\(0, 3\)/);
  assert.match(cases, /No publicamos capturas ni cifras sin fuente/);
  assert.match(cases, /publicStatusLabel/);
});

test("light enterprise cards use WCAG text contrast and preserve direct contact", () => {
  assert.match(styles, /\.section-light \.route-card p\{color:#3f4855\}/);
  assert.match(company, /href="\/contacto"/);
  assert.match(company, /trabajo comprobable/);
});

test("mobile consent keeps three equally accessible actions in a compact layout", () => {
  assert.match(styles, /\.consent-actions \.button:nth-child\(1\)/);
  assert.match(styles, /\.consent-actions \.button:nth-child\(2\)/);
  assert.match(styles, /\.consent-banner \.consent-actions \.button:last-child/);
  assert.match(styles, /min-height:44px/);
});

test("all decorative motion respects prefers-reduced-motion", () => {
  assert.match(styles, /prefers-reduced-motion:reduce/);
});
