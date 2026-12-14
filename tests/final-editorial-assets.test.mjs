import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import sharp from "sharp";
const read = p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("approved editorial WebP assets match dimensions and delivery budget",async()=>{
 for(const [name,w,h] of [["showcase/hocker-one-showcase.webp",1600,900],["showcase/hocker-ai-ecosystem.webp",1600,900],["showcase/pinocho-project.webp",1600,900],["people/armando-chavez.webp",1200,1500]]){
  const b=readFileSync(new URL("../public/"+name,import.meta.url)); const m=await sharp(b).metadata();
  assert.equal(m.format,"webp",name);assert.equal(m.width,w,name);assert.equal(m.height,h,name);assert.ok(b.length<=250000,name);
 }
});
test("private evidence is filtered on the server before serialization",()=>{
 assert.match(read("src/lib/asset-availability.ts"),/EVIDENCE\.filter\(item=>item\.visibility==="PUBLIC"\)/);
 assert.match(read("src/app/portafolio/page.tsx"),/evidence=\{publicEvidence\(\)\.map/);
 assert.doesNotMatch(read("src/components/evidence/evidence-wall.tsx"),/import\s*\{[^}]*\bEVIDENCE\b/);
});
test("editorial compositions have explicit non-operational context",()=>{
 assert.match(read("src/content/portfolio/evidence.ts"),/no acredita por sí misma/);
 assert.match(read("src/components/agi/nova-showcase.tsx"),/no es un mapa de infraestructura/);
 assert.match(read("src/components/products/product-gallery.tsx"),/no es un estado en tiempo real/);
});
