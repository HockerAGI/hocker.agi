import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import sharp from "sharp";

const read = p => readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("integrated corporate artwork has correct dimensions and format", async () => {
 for(const [name,width,height,format,alpha] of [
  ["showcase/hocker-agi-web-case.webp",1600,900,"webp",false],
  ["social/og-caso-hocker-agi.png",1200,630,"png",false],
  ["favicon-96.png",96,96,"png",true],
  ["icon-192.png",192,192,"png",true],
  ["icon-maskable.png",512,512,"png",false],
 ]) {
  const m=await sharp(new URL("../public/"+name,import.meta.url).pathname).metadata();
  assert.equal(m.width,width,name);
  assert.equal(m.height,height,name);
  assert.equal(m.format,format,name);
  assert.equal(m.hasAlpha,alpha,name);
 }
});
test("all four case surfaces use available covers and case metadata selects its own social image",()=>{
 const cases=read("src/content/portfolio/cases.ts");
 assert.match(cases,/hocker-agi-web-case\.webp/);
 assert.match(cases,/og-caso-hocker-agi\.png/);
 for(const p of ["src/app/page.tsx","src/app/casos/page.tsx","src/app/portafolio/page.tsx","src/app/portafolio/[slug]/page.tsx"])assert.match(read(p),/publicPortfolioCases\(\)/,p);
 assert.match(read("src/app/portafolio/[slug]/page.tsx"),/c\.socialImage/);
 assert.match(read("src/lib/asset-availability.ts"),/existsSync/);
});
test("browser and install icons reference the approved exports",()=>{
 const layout=read("src/app/layout.tsx"),manifest=read("src/app/manifest.ts");
 for(const p of ["favicon.ico","favicon-96.png","icon.png","apple-icon.png"])assert.ok(layout.includes("/"+p),p);
 assert.match(manifest,/icon-maskable\.png/);
 assert.match(manifest,/purpose: "maskable"/);
 assert.match(manifest,/icon-192\.png/);
});
