import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const publicPages = [
  "src/app/page.tsx",
  "src/app/apps/page.tsx",
  "src/app/agis/page.tsx",
  "src/app/ecosistema/page.tsx",
  "src/app/casos/page.tsx",
  "src/app/empresa/page.tsx",
  "src/app/contacto/page.tsx",
  "src/app/soluciones/page.tsx",
];
test("main public pages contain a clear customer-facing proposal", () => {
  assert.match(read("src/components/editorial/home-hero.tsx"), /Diseñamos campañas de marketing/);
  assert.match(read("src/app/page.tsx"), /Soluciones para hacer crecer tu negocio/);
  assert.match(read("src/app/contacto/page.tsx"), /Cuéntanos qué quieres crear, mejorar o automatizar/);
});
test("internal markers, unverified product readiness and reviewer notes are not public copy", () => {
  for (const name of publicPages) {
    const page = read(name);
    for (const marker of ["VISUAL_ONLY", "Owner Gate", "no depende en runtime", "no publicamos capturas", "niveles de madurez", "no conecta herramientas productivas"]) {
      assert.ok(!page.toLowerCase().includes(marker.toLowerCase()), name + " exposes " + marker);
    }
  }
  assert.match(read("src/lib/public-status.ts"), /En desarrollo/);
  assert.match(read("src/lib/public-status.ts"), /En diseño/);
  assert.match(read("src/components/products/product-gallery.tsx"), /productStatusLabel/);
});
test("real contact fallback and functional controls remain intact", () => {
  const contact = read("src/app/contacto/page.tsx");
  assert.match(read("src/lib/lead-config.ts"), /LEADS_WEBHOOK_URL/);
  assert.match(read("src/components/conversion/contact-panel.tsx"), /PUBLIC_SITE\.whatsapp/);
  assert.match(contact, /mailto:/);
  assert.match(read("src/components/analytics-consent.tsx"), /Solo necesarias/);
});
